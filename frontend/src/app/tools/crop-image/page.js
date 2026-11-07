import ToolPageLayout from "@/components/ToolPageLayout";
import { constructMetadata } from "@/lib/metadata";
import dynamic from "next/dynamic";

const CropImageTool = dynamic(() => import("@/components/tools/CropImageTool"), {
  loading: () => (
    <div className="w-full max-w-4xl mx-auto p-12 text-center text-slate-400 bg-[#141424] rounded-2xl border border-slate-800/80 animate-pulse min-h-[300px] flex items-center justify-center">
      Loading Cropper Tool...
    </div>
  ),
});

export const metadata = constructMetadata({
  title: "Image Cropper – Free Online Image Crop Tool (Preset Ratios) | ConvertGalaxy",
  description: "Crop images online for free with exact aspect ratio presets for Instagram, YouTube, LinkedIn, and passport photos. Interactive rule-of-thirds grid with 100% private browser processing.",
  canonicalPath: "/tools/crop-image",
  ogImage: "https://www.convertgalaxy.com/crop-image.webp",
  keywords: [
    "crop image",
    "image cropper",
    "crop image online free",
    "crop photo online",
    "online photo cropper",
    "free image cropper",
    "free image converter",
  ]
});

const relatedTools = [
  { name: "Image Resizer", href: "/tools/image-resizer", icon: "📐" },
  { name: "Image Compressor", href: "/tools/image-compressor", icon: "🗜️" },
  { name: "HEIC to JPG", href: "/tools/heic-to-jpg", icon: "📱" },
  { name: "JPG to PNG", href: "/tools/jpg-to-png", icon: "🔄" },
  { name: "PNG to JPG", href: "/tools/png-to-jpg", icon: "🖼️" },
  { name: "JPG to WebP", href: "/tools/jpg-to-webp", icon: "🚀" },
  { name: "PNG to WebP", href: "/tools/png-to-webp", icon: "⚡" },
  { name: "WebP to JPG", href: "/tools/webp-to-jpg", icon: "📸" },
  { name: "Image to PDF", href: "/tools/image-to-pdf", icon: "📄" },
  { name: "PDF to Image", href: "/tools/pdf-to-image", icon: "📑" },
];

export default function CropImagePage() {
  return (
    <ToolPageLayout
      title="Image Cropper – Free Online Image Crop Tool (Preset Ratios)"
      description="Drag to crop images with precise aspect ratio presets (1:1 square, 16:9 banner, passport). Preview with a rule-of-thirds grid overlay and download instantly."
      uiDescription={
        <span>
          Drag to crop images with precise aspect ratio presets (1:1 square, 16:9 banner, passport). Preview with a rule-of-thirds grid overlay and download instantly.
        </span>
      }
      icon="✂️"
      color="#ef4444"
      gradient="linear-gradient(135deg, #ef4444, #f87171)"
      relatedTools={relatedTools}
      toolPath="tools/crop-image"
      toolCategory="Image Optimization"
    >
      <CropImageTool />
    </ToolPageLayout>
  );
}
