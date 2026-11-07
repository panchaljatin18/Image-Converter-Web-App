import ToolPageLayout from "@/components/ToolPageLayout";
import { constructMetadata } from "@/lib/metadata";
import dynamic from "next/dynamic";

const PngToJpgTool = dynamic(() => import("@/components/tools/PngToJpgTool"), {
  loading: () => (
    <div className="w-full max-w-4xl mx-auto p-12 text-center text-slate-400 bg-[#141424] rounded-2xl border border-slate-800/80 animate-pulse min-h-[300px] flex items-center justify-center">
      Loading Converter Tool...
    </div>
  ),
});

export const metadata = constructMetadata({
  title: "PNG to JPG Converter – Convert PNG to JPG Online Free | ConvertGalaxy",
  description: "Convert PNG to JPG online for free. Adjust compression quality, fill transparent backgrounds cleanly, and reduce file size up to 90% with 100% private browser processing.",
  canonicalPath: "/tools/png-to-jpg",
  ogImage: "https://www.convertgalaxy.com/png-to-jpg.webp",
  keywords: [
    "png to jpg",
    "png to jpg converter",
    "convert png to jpg",
    "png to jpg free",
    "png to jpg online",
    "png to jpeg",
    "transparent png to jpg",
    "free image converter",
  ]
});

const relatedTools = [
  { name: "JPG to PNG", href: "/tools/jpg-to-png", icon: "🔄" },
  { name: "PNG to WebP", href: "/tools/png-to-webp", icon: "⚡" },
  { name: "JPG to WebP", href: "/tools/jpg-to-webp", icon: "🚀" },
  { name: "HEIC to JPG", href: "/tools/heic-to-jpg", icon: "📱" },
  { name: "PNG to AVIF", href: "/tools/png-to-avif", icon: "✨" },
  { name: "WebP to JPG", href: "/tools/webp-to-jpg", icon: "📸" },
  { name: "Image Compressor", href: "/tools/image-compressor", icon: "🗜️" },
  { name: "Image Resizer", href: "/tools/image-resizer", icon: "📐" },
  { name: "Image to PDF", href: "/tools/image-to-pdf", icon: "📄" },
  { name: "PDF to Image", href: "/tools/pdf-to-image", icon: "📑" },
];

export default function PngToJpgPage() {
  return (
    <ToolPageLayout
      title="PNG to JPG Converter – Convert PNG to JPG Online Free"
      description="Convert PNG images to high-quality JPG format in seconds. Adjust quality, replace transparent backgrounds with solid colors, and batch process images 100% privately in your browser."
      uiDescription={
        <span>
          Convert PNG images to universal JPG format in seconds. Adjust quality, replace transparent backgrounds with custom colors, and batch process files 100% privately in your browser.
        </span>
      }
      icon="🖼️"
      color="#06b6d4"
      gradient="linear-gradient(135deg, #06b6d4, #67e8f9)"
      relatedTools={relatedTools}
      toolPath="tools/png-to-jpg"
      toolCategory="Image Conversion"
    >
      <PngToJpgTool />
    </ToolPageLayout>
  );
}
