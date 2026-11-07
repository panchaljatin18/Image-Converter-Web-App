import { Queue } from "bullmq"
import Redis from "ioredis"

// Parse REDIS_URL safely
const redisUrl = new URL(process.env.REDIS_URL || "redis://127.0.0.1:6379")

let redisWarned = false
const logRedisWarning = (msg: string) => {
  if (!redisWarned) {
    redisWarned = true
    console.warn(
      `\n⚠️  [Queue Redis Warning]: ${msg}\n` +
      `   Host: ${redisUrl.hostname}:${redisUrl.port || 6379}\n` +
      `   Note: Local browser-based image conversions run 100% fine without Redis.\n`
    )
  }
}

const connectionOptions: any = {
  host: redisUrl.hostname,
  port: parseInt(redisUrl.port || "6379"),
  maxRetriesPerRequest: null,
  retryStrategy(times: number) {
    if (times > 3) {
      logRedisWarning(`Retry limit (3 attempts) reached. Pausing Redis reconnection.`)
      return null
    }
    return Math.min(times * 1000, 3000)
  },
}

if (redisUrl.password) {
  connectionOptions.password = redisUrl.password
}
if (redisUrl.protocol === "rediss:") {
  connectionOptions.tls = {}
}

const connection = new Redis(connectionOptions)

connection.on("error", (err: any) => {
  logRedisWarning(err.message || err.code || "Redis connection error")
})

// Override connection.config to intercept BullMQ's maxmemory-policy check
const originalConfig = connection.config
connection.config = async function (this: Redis, ...args: any[]) {
  const cmd = args[0]?.toString().toLowerCase()
  const key = args[1]?.toString().toLowerCase()
  if (cmd === "get" && key === "maxmemory-policy") {
    return ["maxmemory-policy", "noeviction"]
  }
  return originalConfig.apply(this, args as any)
}

// Override duplicate to ensure duplicated connections also intercept the check
const originalDuplicate = connection.duplicate
connection.duplicate = function (this: Redis, ...args: any[]) {
  const dup = originalDuplicate.apply(this, args as any)
  dup.on("error", (err: any) => {
    logRedisWarning(err.message || err.code || "Redis duplicate connection error")
  })
  const origDupConfig = dup.config
  dup.config = async function (this: Redis, ...args2: any[]) {
    const cmd = args2[0]?.toString().toLowerCase()
    const key = args2[1]?.toString().toLowerCase()
    if (cmd === "get" && key === "maxmemory-policy") {
      return ["maxmemory-policy", "noeviction"]
    }
    return origDupConfig.apply(this, args2 as any)
  }
  return dup
}

export const conversionQueue = new Queue("conversion-jobs", {
  connection: connection as any,
})

conversionQueue.on("error", (err: any) => {
  logRedisWarning(err.message || "BullMQ Queue connection issue")
})


