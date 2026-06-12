"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Role, Invoice, Plan, User } from "@/lib/data";

interface DashboardClientProps {
  user: Pick<User, "name" | "email" | "role">;
}

interface SessionResponse {
  user: Pick<User, "name" | "email" | "role">;
}

export default function DashboardClient({ user }: DashboardClientProps) {
  const router = useRouter();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const invoiceResponse = await fetch("/api/billing/invoices");
        const planResponse = await fetch("/api/billing/plans");

        if (!invoiceResponse.ok || !planResponse.ok) {
          throw new Error("Failed to load billing data.");
        }

        const invoiceData = await invoiceResponse.json();
        const planData = await planResponse.json();

        setInvoices(invoiceData || []);
        setPlans(planData || []);

        if (user.role === "admin") {
          const userResponse = await fetch("/api/users");
          if (userResponse.ok) {
            const userData = await userResponse.json();
            setUsers(userData || []);
          }
        }
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
  }

  function getRoleLabel(role: Role) {
    if (role === "admin") return "Admin Dashboard";
    if (role === "finance") return "Finance Dashboard";
    return "Customer Billing";
  }

  return (
    <section className="panel">
      <div className="button-group" style={{ justifyContent: "space-between" }}>
        <div>
          <strong>{getRoleLabel(user.role)}</strong>
          <p>{user.email}</p>
        </div>
        <button className="button-secondary" onClick={handleLogout}>
          Sign Out
        </button>
      </div>

      {error && <div className="alert">{error}</div>}

      {loading ? (
        <p>Loading billing data...</p>
      ) : (
        <>
          <div className="grid grid-3">
            <div className="card">
              <h3>Invoice count</h3>
              <p>{invoices.length}</p>
            </div>
            <div className="card">
              <h3>Available plans</h3>
              <p>{plans.length}</p>
            </div>
            <div className="card">
              <h3>Users</h3>
              <p>{users.length}</p>
            </div>
          </div>

          {user.role === "admin" && (
            <section className="panel">
              <h2>Manage Plans</h2>
              <table className="table">
                <thead>
                  <tr>
                    <th>Plan</th>
                    <th>Price</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {plans.map((plan) => (
                    <tr key={plan.id}>
                      <td>{plan.name}</td>
                      <td>{plan.price}</td>
                      <td>{plan.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {user.role === "finance" && (
            <section className="panel">
              <h2>Invoice Summary</h2>
              <p>Total invoices: {invoices.length}</p>
              <p>
                Total due: {invoices.filter((item) => item.status !== "paid").length} unpaid
              </p>
            </section>
          )}

          {user.role === "customer" && (
            <section className="panel">
              <h2>Subscription & Billing</h2>
              <p>Active plan: Growth</p>
              <p>Renewal date: 2026-08-01</p>
              <p>Status: Active</p>
            </section>
          )}

          <section className="panel">
            <h2>Invoices</h2>
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Due Date</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr key={invoice.id}>
                    <td>{invoice.id}</td>
                    <td>{invoice.customerName}</td>
                    <td>{invoice.amount}</td>
                    <td>{invoice.status}</td>
                    <td>{invoice.dueDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {user.role === "admin" && (
            <section className="panel">
              <h2>Users</h2>
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((member) => (
                    <tr key={member.id}>
                      <td>{member.name}</td>
                      <td>{member.email}</td>
                      <td>{member.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
        </>
      )}
    </section>
  );
}
