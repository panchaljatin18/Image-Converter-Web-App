"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import {
  Image as ImageIcon,
  Menu,
  X,
  ChevronDown,
  Zap,
  FileImage,
  Minimize2,
  Crop,
  RefreshCw,
  FileText,
  Sparkles,
} from "lucide-react";
import Container from "./Container";
import Button from "./Button";

const tools = [
  {
    name: "JPG to PNG",
    desc: "Convert JPG to transparent PNG",
    href: "/tools/jpg-to-png",
    icon: <RefreshCw size={16} />,
    color: "#6366f1",
  },
  {
    name: "PNG to JPG",
    desc: "Convert PNG to compressed JPG",
    href: "/tools/png-to-jpg",
    icon: <RefreshCw size={16} />,
    color: "#06b6d4",
  },
  {
    name: "PNG to WebP",
    desc: "Shrink PNG images up to 80%",
    href: "/tools/png-to-webp",
    icon: <Zap size={16} />,
    color: "#3b82f6",
  },
  {
    name: "JPG to WebP",
    desc: "Convert JPG to fast WebP format",
    href: "/tools/jpg-to-webp",
    icon: <Zap size={16} />,
    color: "#06b6d4",
  },
  {
    name: "WebP to JPG",
    desc: "Convert WebP web images to JPG",
    href: "/tools/webp-to-jpg",
    icon: <RefreshCw size={16} />,
    color: "#ea580c",
  },
  {
    name: "HEIC to JPG",
    desc: "Convert Apple iPhone HEIC to JPG",
    href: "/tools/heic-to-jpg",
    icon: <FileImage size={16} />,
    color: "#06b6d4",
  },
  {
    name: "PNG to AVIF",
    desc: "Convert to next-gen AVIF format",
    href: "/tools/png-to-avif",
    icon: <Sparkles size={16} />,
    color: "#8b5cf6",
  },
  {
    name: "WebP Converter",
    desc: "Convert to & from WebP format",
    href: "/tools/webp-converter",
    icon: <FileImage size={16} />,
    color: "#f59e0b",
  },
  {
    name: "Image Compressor",
    desc: "Reduce size without quality loss",
    href: "/tools/image-compressor",
    icon: <Minimize2 size={16} />,
    color: "#10b981",
  },
  {
    name: "Image Resizer",
    desc: "Change pixel dimensions easily",
    href: "/tools/image-resizer",
    icon: <Zap size={16} />,
    color: "#8b5cf6",
  },
  {
    name: "Crop Image",
    desc: "Crop & trim image boundaries",
    href: "/tools/crop-image",
    icon: <Crop size={16} />,
    color: "#ef4444",
  },
  {
    name: "Image to PDF",
    desc: "Combine images into a PDF document",
    href: "/tools/image-to-pdf",
    icon: <FileText size={16} />,
    color: "#f97316",
  },
  {
    name: "PDF to Image",
    desc: "Extract PDF pages as high-res images",
    href: "/tools/pdf-to-image",
    icon: <FileText size={16} />,
    color: "#ec4899",
  },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Tools", href: "/tools", hasDropdown: true },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const authRoutes = new Set(["/login", "/forgot-password", "/reset-password"]);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const desktopDropdownRef = useRef(null);
  const hoverTimeoutRef = useRef(null);
  const openTimeRef = useRef(0);
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const isAuthRoute = authRoutes.has(pathname);

  const toggleMobileMenu = (e) => {
    if (e) {
      e.stopPropagation?.();
    }
    const now = Date.now();
    if (now - openTimeRef.current < 300) return;
    openTimeRef.current = now;
    setMobileOpen((prev) => !prev);
  };

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 150);
  };

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const closeMenus = setTimeout(() => {
      setMobileOpen(false);
      setMobileToolsOpen(false);
      setDropdownOpen(false);
    }, 0);
    return () => clearTimeout(closeMenus);
  }, [pathname]);

  // Close desktop dropdown on click outside
  useEffect(() => {
    if (!dropdownOpen) return;
    const handleOutsideClick = (e) => {
      if (desktopDropdownRef.current && !desktopDropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    if (!mobileOpen) {
      setMobileToolsOpen(false);
    }
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  if (isAuthRoute || pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[1000] backdrop-blur-[20px] transition-all duration-300 ${scrolled
            ? "py-1.5 bg-[#0f0f1a]/95 border-b border-indigo-500/15"
            : "py-2.5 bg-[#0f0f1a]/70 border-b border-white/5"
          }`}
      >
        <Container className="flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center no-underline -ml-2 md:-ml-4">
            <Image
              src="/CG.webp"
              alt="Converter Galaxy Logo"
              width={240}
              height={66}
              priority
              unoptimized
              className="h-[34px] md:h-[45px] w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-2 flex-1 justify-center">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.name}
                  ref={desktopDropdownRef}
                  className="relative"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-label="Tools navigation menu"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className={`flex items-center gap-1 py-1.5 px-3.5 bg-transparent border-none font-medium text-[0.9rem] cursor-pointer rounded-lg font-['Inter'] transition-all duration-200 hover:text-white hover:bg-white/5 no-underline outline-none ${
                      pathname.startsWith("/tools") || dropdownOpen ? "text-[#818cf8]" : "text-[#cbd5e1]"
                    }`}
                  >
                    {link.name}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : "rotate-0"
                      }`}
                    />
                  </button>

                  {/* Dropdown */}
                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[580px] xl:w-[620px] z-[9999] transition-all duration-200 origin-top ${
                      dropdownOpen
                        ? "opacity-100 visible translate-y-0 scale-100 pointer-events-auto"
                        : "opacity-0 invisible translate-y-2 scale-95 pointer-events-none"
                    }`}
                  >
                    <div className="bg-[#121220] border border-indigo-500/30 rounded-2xl p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.95),0_0_0_1px_rgba(99,102,241,0.2)] max-h-[75vh] overflow-y-auto">
                      <div className="flex items-center justify-between px-2 pb-2.5 mb-2 border-b border-white/6 text-[0.7rem] text-[#94a3b8] font-bold tracking-wider uppercase">
                        <span>Online Image Tools (13)</span>
                        <Link
                          href="/tools"
                          onClick={() => setDropdownOpen(false)}
                          className="text-indigo-400 hover:text-indigo-300 transition-colors normal-case font-medium text-[0.75rem] no-underline"
                        >
                          View all →
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {tools.map((tool) => (
                          <Link
                            key={tool.href}
                            href={tool.href}
                            onClick={() => setDropdownOpen(false)}
                            aria-label={`Open ${tool.name}`}
                            className="flex items-center gap-3 p-2.5 rounded-xl no-underline text-[#cbd5e1] border border-transparent hover:border-indigo-500/20 hover:bg-indigo-500/10 hover:text-white transition-all duration-150 group"
                          >
                            <span
                              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-transform duration-200 group-hover:scale-105"
                              style={{
                                background: `${tool.color}18`,
                                borderColor: `${tool.color}35`,
                                color: tool.color,
                              }}
                            >
                              {tool.icon}
                            </span>
                            <div className="flex flex-col min-w-0">
                              <span className="font-bold text-[0.85rem] text-[#f8fafc] group-hover:text-indigo-300 transition-colors truncate">
                                {tool.name}
                              </span>
                              <span className="text-[0.725rem] text-[#94a3b8] truncate">
                                {tool.desc}
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`py-1.5 px-3.5 rounded-lg no-underline font-medium text-[0.9rem] transition-all duration-200 ${pathname === link.href
                      ? "text-[#818cf8] bg-indigo-500/10"
                      : "text-[#cbd5e1] hover:text-white hover:bg-white/5"
                    }`}
                >
                  {link.name}
                </Link>
              )
            )}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link href="/tools" className="no-underline hidden lg:inline-block">
              <Button variant="primary" size="sm" className="flex items-center gap-1.5 py-1.5 px-3.5 text-[0.85rem]">
                <Zap size={14} />
                All Tools
              </Button>
            </Link>

            {user ? (
              <Button
                variant="secondary"
                size="sm"
                onClick={logout}
                className="py-1.5 px-3.5 text-[0.85rem] border border-red-500/30 bg-red-500/15 rounded-[10px] text-white cursor-pointer hover:bg-red-500/25 hidden lg:inline-block"
              >
                Sign Out
              </Button>
            ) : (
              <Link href="/login" className="no-underline hidden lg:inline-block">
                <Button variant="secondary" size="sm" className="py-1.5 px-3.5 text-[0.85rem] border border-white/15 bg-white/5 rounded-[10px] text-[#94a3b8]">
                  Sign In
                </Button>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={toggleMobileMenu}
              onTouchEnd={(e) => {
                e.preventDefault();
                toggleMobileMenu(e);
              }}
              className="flex lg:hidden w-11 h-11 rounded-xl bg-white/10 hover:bg-white/15 active:scale-95 border border-white/20 items-center justify-center cursor-pointer text-white transition-all shadow-sm select-none"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            if (Date.now() - openTimeRef.current < 400) return;
            setMobileOpen(false);
          }}
          onTouchEnd={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (Date.now() - openTimeRef.current < 400) return;
            setMobileOpen(false);
          }}
          className="fixed inset-0 bg-black/75 backdrop-blur-[4px] transition-opacity duration-300"
          style={{ position: "fixed", inset: 0, zIndex: 99998 }}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer */}
      <div
        className="fixed top-0 right-0 bottom-0 w-[310px] max-w-[85vw] bg-[#121220] border-l border-indigo-500/30 shadow-[-12px_0_40px_rgba(0,0,0,0.85)] overflow-y-auto p-5 flex flex-col"
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "min(320px, 85vw)",
          zIndex: 99999,
          transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
          visibility: mobileOpen ? "visible" : "hidden",
          pointerEvents: mobileOpen ? "auto" : "none",
          transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.3s ease",
        }}
      >
        {/* Drawer Header with Title and Close X */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10 shrink-0">
          <span className="font-['Outfit'] font-bold text-lg text-white">Navigation</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMobileOpen(false);
            }}
            onTouchEnd={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setMobileOpen(false);
            }}
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 flex items-center justify-center text-white cursor-pointer border border-white/15 transition-all select-none"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          {navLinks.map((link) => (
            <div key={link.name}>
              {link.hasDropdown ? (
                <button
                  type="button"
                  onClick={() => setMobileToolsOpen((prev) => !prev)}
                  className={`w-full flex items-center justify-between py-3 px-4 rounded-lg bg-transparent border-none font-semibold text-[1rem] transition-all duration-200 border-l-[3px] cursor-pointer text-left ${
                    pathname.startsWith("/tools")
                      ? "text-white bg-indigo-500/15 border-[#6366f1]"
                      : "text-[#94a3b8] border-transparent"
                  }`}
                >
                  <span>{link.name} (13)</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 text-[#94a3b8] ${mobileToolsOpen ? "rotate-180" : ""}`}
                  />
                </button>
              ) : (
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-3 px-4 rounded-lg no-underline font-semibold text-[1rem] transition-all duration-200 border-l-[3px] ${
                    pathname === link.href
                      ? "text-white bg-indigo-500/15 border-[#6366f1]"
                      : "text-[#94a3b8] border-transparent"
                  }`}
                >
                  {link.name}
                </Link>
              )}
              {link.hasDropdown && (
                <div
                  className={`pl-3 mt-1 flex flex-col gap-0.5 overflow-hidden transition-all duration-300 ease-in-out ${
                    mobileToolsOpen ? "max-h-[500px] overflow-y-auto pr-1 opacity-100 py-1" : "max-h-0 opacity-0 pointer-events-none"
                  }`}
                >
                  {tools.map((tool) => (
                    <Link
                      key={tool.href}
                      href={tool.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2.5 p-2 rounded-lg no-underline text-[#94a3b8] hover:text-white hover:bg-white/5 text-[0.85rem] transition-all duration-150"
                    >
                      <span style={{ color: tool.color }} className="shrink-0">{tool.icon}</span>
                      <span className="truncate">{tool.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="mt-6 flex flex-col gap-2.5">
            <Link href="/tools" onClick={() => setMobileOpen(false)} className="no-underline">
              <Button variant="primary" className="w-full justify-center">
                <Zap size={16} />
                All Tools
              </Button>
            </Link>

            {user ? (
              <button
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="w-full justify-center inline-flex items-center gap-2 font-semibold transition-all duration-250 cursor-pointer text-white border border-red-500/30 bg-red-500/10 py-3 px-6 rounded-xl text-[0.875rem] text-center"
              >
                Sign Out
              </button>
            ) : (
              <Link href="/login" onClick={() => setMobileOpen(false)} className="no-underline">
                <button
                  className="w-full justify-center inline-flex items-center gap-2 font-semibold transition-all duration-250 cursor-pointer text-white border border-white/15 bg-white/5 py-3 px-6 rounded-xl text-[0.875rem] text-center"
                >
                  Sign In
                </button>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </>
  );
}
