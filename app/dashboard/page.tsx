import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getUserBySessionToken } from "@/lib/auth";
import DashboardClient from "@/app/dashboard/dashboard-client";

export default function DashboardPage() {
  const sessionToken = cookies().get("saas-session")?.value;

  if (!sessionToken) {
    redirect("/");
  }

  const user = getUserBySessionToken(sessionToken);

  if (!user) {
    redirect("/");
  }

  return (
    <main>
      <section className="hero">
        <h1>Billing Dashboard</h1>
        <p>Welcome back, {user.name}. Your role is {user.role}.</p>
      </section>

      <DashboardClient user={user} />
    </main>
  );
}
