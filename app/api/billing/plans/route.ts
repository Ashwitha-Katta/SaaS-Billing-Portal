import { NextRequest, NextResponse } from "next/server";
import { getSessionFromCookie } from "@/lib/auth";
import { plans } from "@/lib/data";

export async function GET() {
  return NextResponse.json(plans);
}

export async function POST(request: NextRequest) {
  const cookieHeader = request.headers.get("cookie") || "";
  const user = getSessionFromCookie(cookieHeader);

  if (!user || user.role !== "admin") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }

  const body = await request.json();
  const plan = {
    id: `plan-${Math.floor(100 + Math.random() * 900)}`,
    name: body.name || "New Plan",
    price: body.price || "$0/mo",
    description: body.description || "Custom billing plan",
  };

  plans.unshift(plan);
  return NextResponse.json(plan, { status: 201 });
}
