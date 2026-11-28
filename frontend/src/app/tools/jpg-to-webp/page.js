import ToolPageLayout from "@/components/ToolPageLayout";
import { constructMetadata } from "@/lib/metadata";
import dynamic from "next/dynamic";

const JpgToWebPTool = dynamic(() => import("@/components/tools/JpgToWebPTool"), {
  loading: () => (
    <div className="w-full max-w-4xl mx-auto p-12 text-center text-slate-400 bg-[#141424] rounded-2xl border border-slate-800/80 animate-pulse min-h-[300px] flex items-center justify-center">
      Loading Converter Tool...
    </div>
  ),
});

const TOOL_TITLE = "JPG to WebP Converter – Convert JPG to WebP Online Free";
const TOOL_DESCRIPTION =
  "Convert JPG to WebP online for free. WebP typically produces smaller file sizes than JPG at comparable visual quality, helping improve website loading speed and Google Core Web Vitals. 100% private browser processing.";

const baseMetadata = constructMetadata({
  title: "JPG to WebP Converter – Convert JPG to WebP Online Free | ConvertGalaxy",
  description: TOOL_DESCRIPTION,
  canonicalPath: "/tools/jpg-to-webp",
  ogImage: "https://www.convertgalaxy.com/jpg-to-webp.webp",
  keywords: [
    "jpg to webp",
    "jpg to webp converter",
    "convert jpg to webp",
    "jpeg to webp",
    "convert jpeg to webp online",
    "jpg to webp online free",
    "free image converter",
  ],
});

export const metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    title: TOOL_TITLE,
    description: TOOL_DESCRIPTION,
    images: [
      {
        url: "https://www.convertgalaxy.com/jpg-to-webp.webp",
        width: 1200,
        height: 630,
        alt: TOOL_TITLE,
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    card: "summary_large_image",
    title: TOOL_TITLE,
    description: TOOL_DESCRIPTION,
    images: ["https://www.convertgalaxy.com/jpg-to-webp.webp"],
  },
};

const relatedTools = [
  { name: "PNG to WebP", href: "/tools/png-to-webp", icon: "🖼️" },
  { name: "WebP to JPG", href: "/tools/webp-to-jpg", icon: "📸" },
  { name: "WebP Converter", href: "/tools/webp-converter", icon: "⚡" },
  { name: "JPG to PNG", href: "/tools/jpg-to-png", icon: "🔄" },
  { name: "PNG to JPG", href: "/tools/png-to-jpg", icon: "🖼️" },
  { name: "HEIC to JPG", href: "/tools/heic-to-jpg", icon: "📱" },
  { name: "PNG to AVIF", href: "/tools/png-to-avif", icon: "🚀" },
  { name: "Image Compressor", href: "/tools/image-compressor", icon: "🗜️" },
  { name: "Image Resizer", href: "/tools/image-resizer", icon: "📐" },
  { name: "Image to PDF", href: "/tools/image-to-pdf", icon: "📄" },
];

export default function JpgToWebPPage() {
  return (
    <ToolPageLayout
      title={TOOL_TITLE}
      description={TOOL_DESCRIPTION}
      uiDescription="Convert JPG/JPEG photographs to modern WebP format instantly. WebP files are typically smaller than JPG at the same visual quality, helping speed up your website. 100% private, client-side browser processing."
      icon="⚡"
      color="#06b6d4"
      gradient="linear-gradient(135deg, #06b6d4, #3b82f6)"
      relatedTools={relatedTools}
      toolPath="tools/jpg-to-webp"
      toolCategory="Image Conversion"
    >
      <JpgToWebPTool />
    </ToolPageLayout>
  );
}

