import crypto from "crypto";
import { NextResponse } from "next/server";

export function getAdminSessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET || process.env.NEXTAUTH_SECRET || process.env.ADMIN_PASSWORD;
  if (secret) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("FATAL: ADMIN_SESSION_SECRET or ADMIN_PASSWORD must be set in production.");
  }
  return "dev-admin-session-secret";
}

export function createAdminSessionToken() {
  const payload = `admin:${Date.now()}`;
  const sig = crypto.createHmac("sha256", getAdminSessionSecret()).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function isValidAdminSessionToken(token) {
  if (!token || typeof token !== "string") return false;
  const lastDot = token.lastIndexOf(".");
  if (lastDot <= 0) return false;
  const payload = token.slice(0, lastDot);
  const sig = token.slice(lastDot + 1);
  const expectedSig = crypto.createHmac("sha256", getAdminSessionSecret()).update(payload).digest("hex");
  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expectedBuf);
}

/**
 * Server-side security guard for admin API routes.
 * Verifies that the incoming request contains a valid HMAC-signed admin session cookie.
 */
export function verifyAdminAuth(req) {
  try {
    const adminCookie = req.cookies.get("cg_admin_session")?.value;

    if (!isValidAdminSessionToken(adminCookie)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access: Admin security clearance required." },
        { status: 401 }
      );
    }
    return null; // Authorization passed
  } catch (err) {
    return NextResponse.json(
      { success: false, error: "Authentication verification failed." },
      { status: 401 }
    );
  }
}
