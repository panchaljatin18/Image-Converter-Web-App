import ToolPageLayout from "@/components/ToolPageLayout";
import { constructMetadata } from "@/lib/metadata";
import dynamic from "next/dynamic";

const ImageCompressorTool = dynamic(() => import("@/components/tools/ImageCompressorTool"), {
  loading: () => (
    <div className="w-full max-w-4xl mx-auto p-12 text-center text-slate-400 bg-[#141424] rounded-2xl border border-slate-800/80 animate-pulse min-h-[300px] flex items-center justify-center">
      Loading Compressor Tool...
    </div>
  ),
});

export const metadata = constructMetadata({
  title: "Image Compressor – Compress JPG, PNG & WebP Online Free | ConvertGalaxy",
  description: "Compress JPG, PNG, and WebP images online for free. Reduce file size significantly with adjustable quality settings for faster page loads and email attachments. 100% private browser processing.",
  canonicalPath: "/tools/image-compressor",
  ogImage: "https://www.convertgalaxy.com/image-compressor.webp",
  keywords: [
    "image compressor",
    "compress image",
    "compress image online free",
    "compress jpg online",
    "compress png online free",
    "reduce image file size",
    "free image compressor",
  ]
});

const relatedTools = [
  { name: "HEIC to JPG", href: "/tools/heic-to-jpg", icon: "📱" },
  { name: "Image Resizer", href: "/tools/image-resizer", icon: "📐" },
  { name: "WebP Converter", href: "/tools/webp-converter", icon: "⚡" },
  { name: "WebP to JPG", href: "/tools/webp-to-jpg", icon: "📸" },
  { name: "JPG to PNG", href: "/tools/jpg-to-png", icon: "🔄" },
  { name: "PNG to JPG", href: "/tools/png-to-jpg", icon: "🖼️" },
  { name: "PNG to AVIF", href: "/tools/png-to-avif", icon: "🚀" },
  { name: "Crop Image", href: "/tools/crop-image", icon: "✂️" },
  { name: "Image to PDF", href: "/tools/image-to-pdf", icon: "📄" },
  { name: "PDF to Image", href: "/tools/pdf-to-image", icon: "📑" },
];

export default function ImageCompressorPage() {
  return (
    <ToolPageLayout
      title="Image Compressor – Reduce Image File Size Online Free"
      description="Compress PNG, JPG and WebP images online with adjustable quality settings. Reduce file sizes for faster page loads, email attachments, and web uploads. 100% private in your browser."
      uiDescription={
        <span>
          Compress PNG, JPG and WebP images with adjustable quality settings. Significantly reduce file sizes for faster page loads, email attachments, and web uploads. 100% private in your browser.
        </span>
      }
      icon="🗜️"
      color="#10b981"
      gradient="linear-gradient(135deg, #10b981, #34d399)"
      relatedTools={relatedTools}
      toolPath="tools/image-compressor"
      toolCategory="Image Optimization"
    >
      <ImageCompressorTool />
    </ToolPageLayout>
  );
}
