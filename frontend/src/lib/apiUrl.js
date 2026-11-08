export const getApiUrl = () => {
  // Automatically connect to local Next.js API routes when developing on localhost, 127.0.0.1, local Wi-Fi, or tunnels (Cloudflare, ngrok)
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host.startsWith("192.168.") ||
      host.startsWith("10.") ||
      host.startsWith("172.") ||
      host.endsWith(".local") ||
      host.includes("trycloudflare.com") ||
      host.includes("ngrok") ||
      host.includes("loca.lt")
    ) {
      return "";
    }
  }

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";
  return apiUrl.replace(/\/$/, "");
};