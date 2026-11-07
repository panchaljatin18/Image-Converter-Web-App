"use client";

import { useEffect, useRef } from "react";

interface AdSenseUnitProps {
  adSlot?: string;
  adFormat?: string;
  fullWidthResponsive?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

/**
 * High-Performance, Non-Blocking Google AdSense Ad Unit.
 * Defer-executes ad pushing to prevent blocking main thread / FCP / LCP.
 */
export default function AdSenseUnit({
  adSlot = "7641288079",
  adFormat = "auto",
  fullWidthResponsive = true,
  style = { display: "block" },
  className = "",
}: AdSenseUnitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pushedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined" || pushedRef.current) return;

    const el = containerRef.current;
    if (!el) return;

    const loadAdSenseScriptAndPush = () => {
      if (pushedRef.current) return;
      pushedRef.current = true;

      let script = document.querySelector<HTMLScriptElement>(
        'script[src*="pagead2.googlesyndication.com"]'
      );
      if (!script) {
        script = document.createElement("script");
        script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9811629021943003";
        script.async = true;
        script.crossOrigin = "anonymous";
        document.head.appendChild(script);
      }

      try {
        const adsbygoogle = (window as any).adsbygoogle || [];
        adsbygoogle.push({});
      } catch (err) {
        console.warn("AdSense push deferred warning:", err);
      }
    };

    const deferLoad = () => {
      if ("requestIdleCallback" in window) {
        (window as any).requestIdleCallback(() => loadAdSenseScriptAndPush(), { timeout: 2500 });
      } else {
        setTimeout(loadAdSenseScriptAndPush, 1000);
      }
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            deferLoad();
            observer.disconnect();
          }
        },
        { rootMargin: "100px" }
      );
      observer.observe(el);
      return () => observer.disconnect();
    } else {
      const timer = setTimeout(deferLoad, 4000);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className={`adsense-ad-container my-8 min-h-[90px] w-full flex flex-col justify-center items-center overflow-hidden transition-all duration-300 ${className}`}
    >
      <span className="text-[10px] tracking-wider uppercase text-slate-500 font-semibold mb-1.5 select-none">
        Advertisement
      </span>
      <ins
        className="adsbygoogle"
        style={style}
        data-ad-client="ca-pub-9811629021943003"
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
      />
    </div>
  );
}
