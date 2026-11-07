import ToolPageLayout from "@/components/ToolPageLayout"
import { constructMetadata } from "@/lib/metadata"
import dynamic from "next/dynamic"

const JpgToPngTool = dynamic(() => import("@/components/tools/JpgToPngTool"), {
  loading: () => (
    <div className="w-full max-w-4xl mx-auto p-12 text-center text-slate-400 bg-[#141424] rounded-2xl border border-slate-800/80 animate-pulse min-h-[300px] flex items-center justify-center">
      Loading Converter Tool...
    </div>
  ),
})

export const metadata = constructMetadata({
  title: "JPG to PNG Converter – Convert JPG to PNG Online Free | ConvertGalaxy",
  description:
    "Convert JPG to PNG online for free in high quality. Transform JPEG photos to lossless transparent-ready PNG format with zero compression decay and 100% private browser processing.",
  canonicalPath: "/tools/jpg-to-png",
  ogImage: "https://www.convertgalaxy.com/jpg-to-png.webp",
  keywords: [
    "jpg to png",
    "jpg to png converter",
    "convert jpg to png",
    "jpeg to png",
    "convert jpeg to png online",
    "jpg to png converter free",
    "jpg to transparent png",
    "free image converter",
  ],
})

const relatedTools = [
  { name: "PNG to JPG", href: "/tools/png-to-jpg", icon: "🖼️" },
  { name: "JPG to WebP", href: "/tools/jpg-to-webp", icon: "🚀" },
  { name: "PNG to WebP", href: "/tools/png-to-webp", icon: "⚡" },
  { name: "HEIC to JPG", href: "/tools/heic-to-jpg", icon: "📱" },
  { name: "PNG to AVIF", href: "/tools/png-to-avif", icon: "✨" },
  { name: "WebP to JPG", href: "/tools/webp-to-jpg", icon: "📸" },
  { name: "Image Compressor", href: "/tools/image-compressor", icon: "🗜️" },
  { name: "Image Resizer", href: "/tools/image-resizer", icon: "📐" },
  { name: "Image to PDF", href: "/tools/image-to-pdf", icon: "📄" },
  { name: "PDF to Image", href: "/tools/pdf-to-image", icon: "📑" },
]

export default function JpgToPngPage() {
  return (
    <ToolPageLayout
      title="JPG to PNG Converter – Convert JPG to PNG Online Free"
      description="Convert JPG graphics to lossless PNG format instantly. Ideal for graphic editing, removing compression artifacts around text, and preparing images for transparent backgrounds. 100% browser-based."
      uiDescription={
        <span>
          Convert JPG graphics to lossless PNG format instantly. Ideal for
          graphic editing, removing compression artifacts around text, and
          preparing images for transparent backgrounds. 100% browser-based.
        </span>
      }
      icon="🔄"
      color="#6366f1"
      gradient="linear-gradient(135deg, #6366f1, #818cf8)"
      relatedTools={relatedTools}
      toolPath="tools/jpg-to-png"
      toolCategory="Image Conversion">
      <JpgToPngTool />
    </ToolPageLayout>
  )
}
