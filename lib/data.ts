export type Role = "admin" | "finance" | "customer";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  password: string;
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  description: string;
}

export interface Invoice {
  id: string;
  customerName: string;
  customerEmail: string;
  amount: string;
  status: "paid" | "pending" | "overdue";
  dueDate: string;
}

export const users: User[] = [
  {
    id: "user-1",
    name: "SaaS Admin",
    email: "admin@example.com",
    role: "admin",
    password: "password123",
  },
  {
    id: "user-2",
    name: "Finance Lead",
    email: "finance@example.com",
    role: "finance",
    password: "password123",
  },
  {
    id: "user-3",
    name: "Customer User",
    email: "user@example.com",
    role: "customer",
    password: "password123",
  },
];

export const plans: Plan[] = [
  {
    id: "plan-1",
    name: "Starter",
    price: "$29/mo",
    description: "Ideal for small teams and first subscriptions.",
  },
  {
    id: "plan-2",
    name: "Growth",
    price: "$99/mo",
    description: "For scaling teams with advanced billing needs.",
  },
  {
    id: "plan-3",
    name: "Enterprise",
    price: "$249/mo",
    description: "Custom pricing for larger enterprise customers.",
  },
];

export const invoices: Invoice[] = [
  {
    id: "inv-1001",
    customerName: "Acme Corp",
    customerEmail: "user@example.com",
    amount: "$99.00",
    status: "paid",
    dueDate: "2026-07-10",
  },
  {
    id: "inv-1002",
    customerName: "Acme Corp",
    customerEmail: "user@example.com",
    amount: "$249.00",
    status: "pending",
    dueDate: "2026-08-05",
  },
  {
    id: "inv-1003",
    customerName: "Brite LLC",
    customerEmail: "finance@example.com",
    amount: "$399.00",
    status: "overdue",
    dueDate: "2026-06-22",
  },
];
