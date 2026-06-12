import { NextRequest, NextResponse } from "next/server";
import { signIn, SESSION_COOKIE } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const email = body?.email?.toString().trim() || "";
  const password = body?.password?.toString().trim() || "";

  const session = signIn(email, password);

  if (!session) {
    return NextResponse.json({ message: "Invalid credentials." }, { status: 401 });
  }

  const response = NextResponse.json({ user: session.user });
  response.cookies.set({
    name: SESSION_COOKIE,
    value: session.token,
    httpOnly: true,
    maxAge: 60 * 60 * 24,
    path: "/",
  });

  return response;
}
