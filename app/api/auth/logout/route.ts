import { NextRequest, NextResponse } from "next/server";
import { getSessionTokenFromCookie, signOut, SESSION_COOKIE } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const cookieHeader = request.headers.get("cookie") || "";
  const token = getSessionTokenFromCookie(cookieHeader);
  const response = NextResponse.json({ success: true });

  response.cookies.set({
    name: SESSION_COOKIE,
    value: "",
    httpOnly: true,
    maxAge: 0,
    path: "/",
  });

  if (token) {
    signOut(token);
  }

  return response;
}
