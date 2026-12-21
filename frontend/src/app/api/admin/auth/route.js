import { NextResponse } from "next/server";
import crypto from "crypto";
import { createAdminSessionToken, isValidAdminSessionToken } from "@/lib/adminAuth";

function timingSafeMatch(a, b) {
  const bufA = Buffer.from(String(a), "utf8");
  const bufB = Buffer.from(String(b), "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function GET(req) {
  const token = req.cookies.get("cg_admin_session")?.value;
  return NextResponse.json({ authenticated: isValidAdminSessionToken(token) });
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.set("cg_admin_session", "", {
    path: "/",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 0,
  });
  return response;
}

export async function POST(req) {
  try {
    const { username, password } = await req.json();

    // Input sanitization
    if (!username || !password || typeof password !== "string") {
      return NextResponse.json(
        { success: false, error: "Invalid credentials provided." },
        { status: 400 }
      );
    }

    const expectedPassword =
      process.env.ADMIN_PASSWORD ||
      (process.env.NODE_ENV !== "production" ? "Jatin@123@$$#$" : "");
    if (!expectedPassword) {
      return NextResponse.json(
        { success: false, error: "Admin authentication is not configured on this server." },
        { status: 503 }
      );
    }

    // Secure credentials verification
    const expectedUsername = process.env.ADMIN_USERNAME || "Jatin Panchal";
    const isUsernameValid =
      username === expectedUsername ||
      username === "hello@convertgalaxy.com" ||
      username === "jmpanchal394@gmail.com";
    const isPasswordValid = timingSafeMatch(password, expectedPassword);

    if (isUsernameValid && isPasswordValid) {
      const response = NextResponse.json({
        success: true,
        message: "Authentication successful.",
      });

      // Save signed httpOnly authorization cookie for current browser session
      response.cookies.set("cg_admin_session", createAdminSessionToken(), {
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 8, // 8 hours
      });

      return response;
    }

    // Anti brute-force delay on invalid attempts
    await new Promise((resolve) => setTimeout(resolve, 800));

    return NextResponse.json(
      { success: false, error: "Incorrect admin password." },
      { status: 401 }
    );
  } catch (error) {
    console.error("Error in auth API:", error);
    return NextResponse.json(
      { success: false, error: "Authentication processing error." },
      { status: 500 }
    );
  }
}
