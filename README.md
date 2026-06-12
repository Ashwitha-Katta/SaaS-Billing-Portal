# SaaS Billing Portal

A role-based billing portal built with Next.js and TypeScript.

## Features

- Admin / Finance / Customer role separation
- Login with sample credentials
- Role-specific dashboard views
- Billing and invoice APIs
- In-memory demo data store for quick prototyping

## Sample users

- Admin: `admin@example.com` / `password123`
- Finance: `finance@example.com` / `password123`
- Customer: `user@example.com` / `password123`

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open `http://localhost:3000`

## Notes

This project uses an in-memory session store for demonstration only. For production, replace authentication with a secure database and persistent storage.
