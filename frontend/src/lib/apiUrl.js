export const getApiUrl = () => {
  // Automatically connect to local Next.js API routes when developing on localhost, 127.0.0.1, or local Wi-Fi network IPs
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host.startsWith("192.168.") ||
      host.startsWith("10.") ||
      host.startsWith("172.") ||
      host.endsWith(".local")
    ) {
      return "";
    }
  }

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";
  return apiUrl.replace(/\/$/, "");
};