const { spawn } = require('child_process');

console.log("Starting Next.js and BullMQ Worker concurrently...");

const isWin = process.platform === 'win32';

const next = isWin
  ? spawn('cmd.exe', ['/c', 'npm run next-dev'], { stdio: 'inherit' })
  : spawn('npm', ['run', 'next-dev'], { stdio: 'inherit' });

const worker = isWin
  ? spawn('cmd.exe', ['/c', 'npm run worker'], { stdio: 'inherit' })
  : spawn('npm', ['run', 'worker'], { stdio: 'inherit' });

const cleanup = () => {
  try { next.kill(); } catch (e) {}
  try { worker.kill(); } catch (e) {}
  process.exit();
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
process.on('exit', cleanup);
