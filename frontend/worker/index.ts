import { Worker, Job } from "bullmq"
import Redis from "ioredis"
try {
  process.loadEnvFile(".env.local")
} catch (e) {
  console.warn("Failed to load .env.local", e)
}

import mongoose from "mongoose"
import { Job as JobModel } from "../src/models/Job"
import path from "path"
import fs from "fs"
import { processImage } from "./processors/imageProcessor"
import { processDocument } from "./processors/documentProcessor"
import { processArchive } from "./processors/archiveProcessor"
import { processSpreadsheet } from "./processors/spreadsheetProcessor"
import { processPresentation } from "./processors/presentationProcessor"
import { validateOutput } from "./validators/outputValidator"
import {
  isConversionSupported,
  imageFormats,
  documentFormats,
  spreadsheetFormats,
  presentationFormats,
  archiveFormats,
} from "../src/lib/conversions"

// Connect DB
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/convertgalaxy"
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("Worker connected to MongoDB"))
  .catch((err) => {
    console.error("Worker MongoDB connection failed:", err);
    process.exit(1);
  });

// Connect Redis
const redisUrl = new URL(process.env.REDIS_URL || "redis://127.0.0.1:6379")

let redisWarned = false
const logRedisWarning = (msg: string) => {
  if (!redisWarned) {
    redisWarned = true
    console.warn(
      `\n⚠️  [Worker Redis Warning]: ${msg}\n` +
      `   Host: ${redisUrl.hostname}:${redisUrl.port || 6379}\n` +
      `   Note: Local browser-based image conversions run 100% fine without Redis.\n` +
      `   To enable background server jobs, ensure a valid REDIS_URL in .env.local or run Redis.\n`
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
      return null // Halts infinite reconnection spam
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

connection.on("connect", () => {
  console.log(`Worker successfully connected to Redis at ${redisUrl.hostname}`)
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


console.log("Worker waiting for jobs on 'conversion-jobs' queue...")


const worker = new Worker(
  "conversion-jobs",
  async (job: Job) => {
    const { jobId, inputFilePath, targetFormat, options } = job.data
    console.log(`Processing job ${jobId} to format ${targetFormat}`)

    const cleanFormat = targetFormat.startsWith(".")
      ? targetFormat.slice(1).toLowerCase()
      : targetFormat.toLowerCase()

    // Define output path
    const parsedInput = path.parse(inputFilePath)
    const outputFileName = `${parsedInput.name}_converted_${Date.now()}.${cleanFormat}`
    const outputPath = path.join(parsedInput.dir, outputFileName)

    try {
      // 1. Update status to processing
      await JobModel.findByIdAndUpdate(jobId, {
        status: "processing",
        progress: 10,
      })

      // 2. Route to specific processor
      if (imageFormats.includes(cleanFormat)) {
        await processImage(
          inputFilePath,
          outputPath,
          cleanFormat,
          options || {},
        )

      } else if (documentFormats.includes(cleanFormat)) {
        await processDocument(inputFilePath, outputPath, cleanFormat)
      } else if (spreadsheetFormats.includes(cleanFormat)) {
        await processSpreadsheet(inputFilePath, outputPath, cleanFormat)
      } else if (presentationFormats.includes(cleanFormat)) {
        await processPresentation(inputFilePath, outputPath, cleanFormat)
      } else if (archiveFormats.includes(cleanFormat)) {
        await processArchive(inputFilePath, outputPath, cleanFormat)
      } else {
        throw new Error(
          `Target format '${cleanFormat}' is not natively supported yet. Please verify your dependencies.`,
        )
      }

      await JobModel.findByIdAndUpdate(jobId, { progress: 95 })

      // 3. Strict Validation
      console.log(`[Job ${jobId}] Conversion finished. Running validation...`)
      await validateOutput(outputPath, cleanFormat)

      // 4. Mark complete
      const outputUrl = `/uploads/${outputFileName}`
      await JobModel.findByIdAndUpdate(jobId, {
        status: "completed",
        progress: 100,
        outputUrl,
      })

      console.log(`Job ${jobId} completed successfully!`)
    } catch (error: unknown) {
      const err = error instanceof Error ? error : new Error(String(error))
      console.error(`Job ${jobId} failed:`, err)

      // Cleanup broken output if exists
      if (fs.existsSync(outputPath)) {
        try {
          fs.unlinkSync(outputPath)
          console.log(`[Job ${jobId}] Cleaned up failed output file.`)
        } catch (cleanupErr) {
          console.error(
            `[Job ${jobId}] Failed to cleanup output file:`,
            cleanupErr,
          )
        }
      }

      await JobModel.findByIdAndUpdate(jobId, {
        status: "failed",
        errorMessage: err.message || "Unknown error",
      })
      throw err // Let BullMQ know it failed
    }
  },
  { connection: connection as any },
)

worker.on("failed", (job, err) => {
  console.error(`Job ${job?.id} failed with error ${err.message}`)
})

worker.on("error", (err: any) => {
  logRedisWarning(err.message || "BullMQ Worker connection issue")
})
