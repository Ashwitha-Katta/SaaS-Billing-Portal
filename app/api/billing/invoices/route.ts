import { NextRequest, NextResponse } from "next/server";
import { getSessionFromCookie } from "@/lib/auth";
import { invoices } from "@/lib/data";

export async function GET(request: NextRequest) {
  const cookieHeader = request.headers.get("cookie") || "";
  const user = getSessionFromCookie(cookieHeader);

  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  if (user.role === "customer") {
    return NextResponse.json(invoices.filter((invoice) => invoice.customerEmail === user.email));
  }

  return NextResponse.json(invoices);
}

export async function POST(request: NextRequest) {
  const cookieHeader = request.headers.get("cookie") || "";
  const user = getSessionFromCookie(cookieHeader);

  if (!user || (user.role !== "admin" && user.role !== "finance")) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }

  const body = await request.json();
  const invoice = {
    id: `inv-${Math.floor(1000 + Math.random() * 9000)}`,
    customerName: body.customerName || "Unknown",
    customerEmail: body.customerEmail || "unknown@example.com",
    amount: body.amount || "$0.00",
    status: body.status || "pending",
    dueDate: body.dueDate || new Date().toISOString().slice(0, 10),
  };

  invoices.unshift(invoice);
  return NextResponse.json(invoice, { status: 201 });
}
