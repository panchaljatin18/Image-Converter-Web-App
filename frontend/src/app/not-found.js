import Link from "next/link";
import { ArrowLeft, RefreshCw, Zap, Home } from "lucide-react";
import Container from "@/components/Container";
import Button from "@/components/Button";

export default function NotFound() {
  const popularTools = [
    { name: "JPG to PNG", href: "/tools/jpg-to-png", icon: "🔄" },
    { name: "PNG to JPG", href: "/tools/png-to-jpg", icon: "🖼️" },
    { name: "PNG to WebP", href: "/tools/png-to-webp", icon: "⚡" },
    { name: "JPG to WebP", href: "/tools/jpg-to-webp", icon: "🚀" },
    { name: "Image Compressor", href: "/tools/image-compressor", icon: "🗜️" },
    { name: "Image Resizer", href: "/tools/image-resizer", icon: "📐" },
  ];

  return (
    <div className="pt-24 pb-20 min-h-[75vh] flex items-center justify-center bg-gradient-to-b from-[#0f0f1a] to-[#13131f]">
      <Container className="text-center max-w-[680px]">
        {/* 404 Badge */}
        <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full text-xs font-bold uppercase tracking-widest bg-indigo-500/15 text-[#818cf8] border border-indigo-500/30 mb-6">
          <Zap size={14} />
          Page Not Found
        </div>

        <h1 className="font-['Outfit'] font-black text-6xl sm:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 mb-4 tracking-tight">
          404
        </h1>

        <h2 className="font-['Outfit'] font-bold text-2xl sm:text-3xl text-[#f8fafc] mb-3">
          Lost in the Galaxy?
        </h2>

        <p className="text-[#94a3b8] text-base leading-relaxed mb-8 max-w-[500px] mx-auto">
          The image converter tool or page you are looking for may have moved or no longer exists. Jump right back into our free online tools below:
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-10">
          <Link href="/" className="no-underline w-full sm:w-auto">
            <Button variant="primary" size="lg" className="flex items-center justify-center gap-2 w-full sm:w-auto">
              <Home size={18} />
              Back to Home
            </Button>
          </Link>
          <Link href="/tools" className="no-underline w-full sm:w-auto">
            <Button variant="secondary" size="lg" className="flex items-center justify-center gap-2 w-full sm:w-auto">
              <Zap size={18} />
              Browse All 13 Tools
            </Button>
          </Link>
        </div>

        {/* Popular Tools Fast Navigation */}
        <div className="p-6 bg-[#1a1a2e]/60 border border-white/6 rounded-2xl text-left">
          <p className="text-xs font-bold text-[#818cf8] uppercase tracking-wider mb-4 text-center sm:text-left">
            Popular Image Converters
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {popularTools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="flex items-center gap-2 p-2.5 bg-white/3 hover:bg-indigo-500/10 border border-white/5 hover:border-indigo-500/25 rounded-xl no-underline text-xs text-[#cbd5e1] hover:text-white transition-all group"
              >
                <span>{tool.icon}</span>
                <span className="font-semibold truncate">{tool.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

