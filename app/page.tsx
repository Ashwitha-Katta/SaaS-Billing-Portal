"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    setLoading(false);

    if (response.ok) {
      router.push("/dashboard");
      return;
    }

    const body = await response.json();
    setError(body?.message || "Login failed. Try one of the sample users.");
  }

  return (
    <main>
      <section className="hero">
        <h1>Role-based SaaS Billing Portal</h1>
        <p>
          Simple billing, user roles, and secure account dashboards for Admin,
          Finance, and Customer users.
        </p>
      </section>

      <section className="panel grid grid-3">
        <div className="card">
          <h2>Admin</h2>
          <p>Manage plans, users, invoices, and billing settings.</p>
        </div>
        <div className="card">
          <h2>Finance</h2>
          <p>Review invoices, payments, and monthly revenue details.</p>
        </div>
        <div className="card">
          <h2>Customer</h2>
          <p>View subscription status, invoices, and billing details.</p>
        </div>
      </section>

      <section className="panel">
        <h2>Login</h2>
        <form onSubmit={handleSubmit} className="input-group">
          <label>
            Email
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              required
            />
          </label>
          <label>
            Password
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              required
            />
          </label>
          <div className="button-group">
            <button className="button-primary" type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </div>
          {error && <div className="alert">{error}</div>}
        </form>
        <p>
          Sample users:
          <strong> admin@example.com </strong>(Admin),
          <strong> finance@example.com </strong>(Finance),
          <strong> user@example.com </strong>(Customer)
        </p>
      </section>
    </main>
  );
}
