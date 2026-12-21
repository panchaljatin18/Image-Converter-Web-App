/**
 * utils/executeCommand.js
 *
 * Safe command execution helper using promisified execFile (no shell).
 * Arguments are passed as an array directly to the OS process spawner,
 * preventing shell command injection and environment variable expansion.
 */

const { execFile } = require("child_process");
const { promisify } = require("util");
const ToolError = require("../errors/ToolError");

const execFileAsync = promisify(execFile);

/**
 * Execute an external CLI command safely without invoking a shell.
 *
 * @param {string} command - Executable name or path
 * @param {string[]} args - Argument array
 * @param {object} [options] - Node execFile options override
 * @returns {Promise<{ stdout: string, stderr: string }>}
 */
async function executeCommand(command, args = [], options = {}) {
  const stringArgs = args.map((arg) => (typeof arg === "string" ? arg : String(arg)));

  const defaultOptions = {
    maxBuffer: 1024 * 1024 * 100, // 100 MB buffer
    timeout: 5 * 60 * 1000,       // 5-minute timeout
    windowsHide: true,
    ...options,
  };

  try {
    const { stdout, stderr } = await execFileAsync(command, stringArgs, defaultOptions);
    return { stdout: stdout || "", stderr: stderr || "" };
  } catch (err) {
    const message = err.message || "";
    const isNotFound =
      err.code === "ENOENT" ||
      message.includes("not recognized") ||
      message.includes("cannot find") ||
      message.includes("command not found");

    if (isNotFound) {
      throw new ToolError(
        command,
        `Command not found: "${command}". Ensure it is installed and added to PATH.`,
        true
      );
    }

    const detail = (err.stderr || err.stdout || message).trim();
    throw new ToolError(command, detail || `Exited with code ${err.code}`);
  }
}

/**
 * Run a command with version args to check if the tool exists.
 */
async function checkToolAvailable(command, versionArgs = ["--version"]) {
  const stringArgs = versionArgs.map((arg) => (typeof arg === "string" ? arg : String(arg)));
  try {
    const { stdout, stderr } = await execFileAsync(command, stringArgs, {
      timeout: 10000,
      maxBuffer: 1024 * 1024,
      windowsHide: true,
    });
    const version = (stdout || stderr || "").split("\n")[0].trim();
    return { available: true, version };
  } catch {
    return { available: false, version: null };
  }
}

module.exports = { executeCommand, checkToolAvailable };
