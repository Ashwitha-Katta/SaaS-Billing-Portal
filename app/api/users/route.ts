import { NextRequest, NextResponse } from "next/server";
import { getSessionFromCookie } from "@/lib/auth";
import { users } from "@/lib/data";

export async function GET(request: NextRequest) {
  const cookieHeader = request.headers.get("cookie") || "";
  const user = getSessionFromCookie(cookieHeader);

  if (!user || user.role !== "admin") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }

  return NextResponse.json(users.map(({ password, ...rest }) => rest));
}
