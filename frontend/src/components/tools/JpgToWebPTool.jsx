"use client";

import { useState, useCallback, useEffect, useMemo } from "react";
import ToolUploader from "@/components/ToolUploader";
import { Download, RefreshCw, CheckCircle, Sliders, AlertCircle, Sparkles } from "lucide-react";
import Button from "@/components/Button";
import { useConversionLimit } from "@/context/ConversionLimitContext";
import { downloadFile } from "@/lib/downloadFile";

const MAX_FILE_SIZE_MB = 50;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

export default function JpgToWebPTool() {
  const { checkConversionLimit, incrementConversionCount } = useConversionLimit();
  const [file, setFile] = useState(null);
  const [quality, setQuality] = useState(85);
  const [converting, setConverting] = useState(false);
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState(0);
  const [downloading, setDownloading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const collapseUploadAfterSelection = true;

  // Clean up object URL when result changes or component unmounts
  useEffect(() => {
    return () => {
      if (result?.url) {
        URL.revokeObjectURL(result.url);
      }
    };
  }, [result?.url]);

  const handleFileSelect = useCallback((selectedFile) => {
    setErrorMessage("");
    if (!selectedFile) return;

    const lowerName = selectedFile.name.toLowerCase();
    const isJpgType =
      selectedFile.type === "image/jpeg" ||
      selectedFile.type === "image/jpg" ||
      lowerName.endsWith(".jpg") ||
      lowerName.endsWith(".jpeg") ||
      lowerName.endsWith(".jfif");

    if (!isJpgType) {
      setErrorMessage("Please upload a valid JPG or JPEG (.jpg, .jpeg, .jfif) image.");
      setFile(null);
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE_BYTES) {
      setErrorMessage(`File size exceeds ${MAX_FILE_SIZE_MB}MB limit. Please upload a smaller file.`);
      setFile(null);
      return;
    }

    setFile(selectedFile);
  }, []);

  const uploaderActivity = useMemo(() => {
    if (converting) {
      return {
        state: "processing",
        label: "Encoding JPG to WebP",
        detail: "Compressing image stream with Google WebP macroblock technology",
        progress,
      };
    }
    if (file) {
      return {
        state: "ready",
        label: "JPG Image selected",
        detail: `${(file.size / (1024 * 1024)).toFixed(2)} MB · Ready to convert`,
      };
    }
    return null;
  }, [converting, progress, file]);

  const handleConvert = useCallback(async () => {
    if (!file) return;
    if (!checkConversionLimit()) return;
    setConverting(true);
    setProgress(20);
    setErrorMessage("");

    try {
      const testCanvas = document.createElement("canvas");
      testCanvas.width = 1;
      testCanvas.height = 1;
      const testUrl = testCanvas.toDataURL("image/webp");
      if (!testUrl.startsWith("data:image/webp")) {
        throw new Error("Your browser doesn't support WebP export. Please use Chrome, Firefox, Edge, or Safari 14+.");
      }

      setProgress(40);

      if (result?.url) {
        URL.revokeObjectURL(result.url);
      }

      const img = new window.Image();
      const objectUrl = URL.createObjectURL(file);

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(new Error("Corrupt or invalid JPG file. Please try another image."));
        img.src = objectUrl;
      });

      if ("decode" in img) {
        await img.decode().catch(() => {});
      }

      URL.revokeObjectURL(objectUrl);
      setProgress(70);

      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;

      const ctx = canvas.getContext("2d", { willReadFrequently: false });
      ctx.drawImage(img, 0, 0);

      const qualityValue = quality / 100;

      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob(
          (b) => {
            if (b) resolve(b);
            else reject(new Error("WebP conversion failed. Please try again."));
          },
          "image/webp",
          qualityValue
        );
      });

      setProgress(95);

      const outputUrl = URL.createObjectURL(blob);
      const baseName = file.name.replace(/\.(jpg|jpeg|jfif)$/i, "");
      const outputName = `${baseName}-converted.webp`;

      const originalSizeKB = file.size / 1024;
      const convertedSizeKB = blob.size / 1024;
      const savings = originalSizeKB > 0
        ? Math.round(((originalSizeKB - convertedSizeKB) / originalSizeKB) * 100)
        : 0;

      const formattedOriginalSize = originalSizeKB >= 1024
        ? `${(originalSizeKB / 1024).toFixed(2)} MB`
        : `${originalSizeKB.toFixed(1)} KB`;

      const formattedConvertedSize = convertedSizeKB >= 1024
        ? `${(convertedSizeKB / 1024).toFixed(2)} MB`
        : `${convertedSizeKB.toFixed(1)} KB`;

      setResult({
        url: outputUrl,
        name: outputName,
        size: formattedConvertedSize,
        originalSize: formattedOriginalSize,
        savings: savings > 0 ? savings : 0,
        width: canvas.width,
        height: canvas.height,
      });

      incrementConversionCount();
      setProgress(100);
    } catch (err) {
      console.error("JPG to WebP Conversion Error:", err);
      setErrorMessage(err.message || "Failed to convert JPG to WebP. Please retry.");
    } finally {
      setConverting(false);
    }
  }, [file, quality, result, checkConversionLimit, incrementConversionCount]);

  const reset = () => {
    if (result?.url) {
      URL.revokeObjectURL(result.url);
    }
    setFile(null);
    setResult(null);
    setProgress(0);
    setErrorMessage("");
  };

  return (
    <div className="max-w-[800px] mx-auto">
      {errorMessage && (
        <div className="p-4 mb-6 bg-rose-500/10 border border-rose-500/30 text-rose-300 rounded-2xl flex items-center gap-3 text-sm font-medium">
          <AlertCircle size={20} className="text-rose-400 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {!result ? (
        <>
          <ToolUploader
            accept=".jpg,.jpeg,.jfif,image/jpeg"
            supportedFormats={["JPG", "JPEG", "JFIF"]}
            title="Drop your JPG image here"
            subtitle="or click to browse — max 50MB files"
            onFilesSelected={handleFileSelect}
            activity={uploaderActivity}
            collapseOnSelect={collapseUploadAfterSelection}
            primaryAction={{
              label: "Convert to WebP",
              loadingLabel: "Converting...",
              icon: RefreshCw,
              onClick: handleConvert,
              disabled: converting || !file,
            }}
          />

          {file && (
            <div className="mt-6">
              {/* Settings Box */}
              <div className="p-6 bg-[#1a1a2e] border border-white/8 rounded-2xl mb-5">
                <h3 className="flex items-center gap-2 font-bold text-[1rem] mb-5 text-[#f8fafc]">
                  <Sliders size={16} className="text-[#06b6d4]" />
                  WebP Compression & Quality Settings
                </h3>

                <div className="mb-4">
                  <div className="flex justify-between mb-2.5">
                    <label className="block text-[0.875rem] font-semibold text-[#94a3b8] tracking-wide">
                      WebP Encoding Quality
                    </label>
                    <span className="font-bold text-[#38bdf8] text-[0.9rem]">
                      {quality}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={quality}
                    onChange={(e) => setQuality(Number(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#06b6d4]"
                    aria-label="WebP quality setting"
                  />
                  <div className="flex justify-between text-[0.75rem] text-[#64748b] mt-1.5 font-mono">
                    <span>10% (Smallest file)</span>
                    <span>85% (Recommended)</span>
                    <span>100% (Maximum fidelity)</span>
                  </div>
                </div>

                <div className="p-3.5 bg-cyan-500/8 border border-cyan-500/20 rounded-xl flex items-center gap-2.5 text-xs text-[#94a3b8]">
                  <Sparkles size={16} className="text-cyan-400 shrink-0" />
                  <span>
                    Google WebP delivers ~30% smaller file size than JPEG at identical visual quality, accelerating website load times.
                  </span>
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        /* Results View */
        <div className="p-8 bg-[#1a1a2e] border border-white/8 rounded-3xl text-center">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto mb-5 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
            <CheckCircle size={32} />
          </div>

          <h2 className="font-['Outfit'] font-bold text-2xl text-[#f8fafc] mb-2">
            Conversion Complete!
          </h2>
          <p className="text-[#94a3b8] text-sm mb-6 max-w-[420px] mx-auto">
            Your JPEG photograph was encoded into lightweight Google WebP format with zero server uploads.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-[560px] mx-auto mb-8">
            <div className="p-3.5 bg-white/[0.03] border border-white/6 rounded-xl">
              <span className="text-[0.7rem] uppercase tracking-wider text-[#64748b] block mb-1">
                Original Size
              </span>
              <span className="font-semibold text-sm text-[#cbd5e1]">
                {result.originalSize}
              </span>
            </div>

            <div className="p-3.5 bg-white/[0.03] border border-white/6 rounded-xl">
              <span className="text-[0.7rem] uppercase tracking-wider text-[#64748b] block mb-1">
                WebP Size
              </span>
              <span className="font-bold text-sm text-cyan-400">
                {result.size}
              </span>
            </div>

            <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
              <span className="text-[0.7rem] uppercase tracking-wider text-emerald-400/80 block mb-1">
                Savings
              </span>
              <span className="font-extrabold text-sm text-emerald-400">
                {result.savings > 0 ? `-${result.savings}%` : "Optimized"}
              </span>
            </div>

            <div className="p-3.5 bg-white/[0.03] border border-white/6 rounded-xl">
              <span className="text-[0.7rem] uppercase tracking-wider text-[#64748b] block mb-1">
                Dimensions
              </span>
              <span className="font-semibold text-sm text-[#cbd5e1]">
                {result.width} × {result.height}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              variant="primary"
              size="lg"
              className="w-full sm:w-auto min-w-[200px]"
              disabled={downloading}
              onClick={async () => {
                setDownloading(true);
                try {
                  await downloadFile(result.url, result.name);
                } finally {
                  setDownloading(false);
                }
              }}
            >
              <Download size={18} />
              {downloading ? "Downloading..." : "Download WebP Image"}
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={reset}
              className="w-full sm:w-auto"
            >
              <RefreshCw size={18} />
              Convert Another Image
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

