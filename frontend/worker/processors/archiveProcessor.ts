import archiver from "archiver";
import fs from "fs";
import path from "path";

export async function processArchive(inputPath: string, outputPath: string, targetFormat: string, options: any = {}): Promise<void> {
  const cleanFormat = targetFormat.toLowerCase();
  
  return new Promise((resolve, reject) => {
    const output = fs.createWriteStream(outputPath);
    let format: "zip" | "tar";
    
    // archiver natively supports zip and tar.
    // GZ target is implemented by using tar format with gzip compression option enabled.
    if (cleanFormat === "gz" || cleanFormat === "tar") {
      format = "tar";
    } else if (cleanFormat === "zip") {
      format = "zip";
    } else {
      reject(new Error(`Unsupported archive format: ${cleanFormat}`));
      return;
    }
    
    const archiveOptions = cleanFormat === "gz"
      ? { gzip: true, gzipOptions: { level: 9 } }
      : { zlib: { level: 9 } };

    const archive = archiver(format, archiveOptions);

    output.on("close", () => {
      console.log(`Archiving finished. Total bytes: ${archive.pointer()}`);
      resolve();
    });

    output.on("error", (err: any) => {
      reject(err);
    });

    archive.on("error", (err: any) => {
      reject(err);
    });

    archive.pipe(output);

    const baseName = path.basename(inputPath);
    archive.file(inputPath, { name: baseName });

    archive.finalize();
  });
}

