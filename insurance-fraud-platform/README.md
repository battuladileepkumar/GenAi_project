# FraudGuard AI - Insurance Fraud Detection Platform

A modern SaaS web application simulating an AI-powered insurance fraud detection platform. Built with React, TypeScript, TailwindCSS, Framer Motion, and Recharts.

## Features

- **Landing Page** - Hero, video feature cards, animated stats, testimonials, CTA
- **Authentication** - 3-level flow (Login → OTP Verification → 2FA for investigators/admin)
- **Fraud Detection Dashboard** - Summary cards, line/bar/pie charts, regional comparison
- **Claim Submission** - Multi-step form with progress indicator and file upload
- **AI Result Screen** - Fraud score gauge, risk category, explanation cards
- **Investigation Workspace** - Searchable claims table, filters, detail panel
- **Analytics Center** - Hotspot map, fraud trends, claim patterns
- **Notification System** - Toast + dropdown panel
- **Admin Panel** - User management, role assignment, fraud threshold, system monitoring
- **User Settings** - Profile, password, notifications, security

## Tech Stack

- React 18 + TypeScript
- Vite
- TailwindCSS
- Framer Motion
- Recharts
- React Router v6
- React Hot Toast

## Getting Started

```bash
cd insurance-fraud-platform
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Auth Demo Credentials

- **Admin**: admin@test.com / password
- **User**: user@test.com / password
- **Investigator** (triggers 2FA): investigator@test.com / password

## Project Structure

```
src/
├── components/     # Reusable UI components
├── contexts/       # Auth, Notifications
├── api/            # Mock API
├── pages/          # Route pages
└── main.tsx
```
