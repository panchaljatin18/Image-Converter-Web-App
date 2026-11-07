import dynamic from "next/dynamic";
import ToolsHeader from "@/sections/ToolsPage/ToolsHeader";
import { constructMetadata } from "@/lib/metadata";

const MegaMenu = dynamic(() => import("@/components/MegaMenu"));

export const metadata = constructMetadata({
  title: "All Free Image Tools & Online Converters | ConvertGalaxy",
  description: "Browse all free online image converters, compressors, resizers, croppers, and PDF tools. Convert JPG, PNG, WebP, HEIC & AVIF with 100% private browser processing.",
  canonicalPath: "/tools",
  keywords: [
    "all image tools",
    "free image converter",
    "online image converters",
    "free image utilities",
    "batch image compressor",
    "jpg to png converter",
    "png to webp converter",
    "heic to jpg converter",
  ],
});

export default function ToolsPage() {
  return (
    <div style={{ paddingTop: "80px" }}>
      <ToolsHeader />
      <MegaMenu />
    </div>
  );
}
