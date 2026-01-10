# Next.js 16 + Better Auth + Drizzle ORM Template

A comprehensive, production-ready template for building modern web applications with Next.js 16, Better Auth, Drizzle ORM, and PostgreSQL.

## 🚀 Features

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Database**: [PostgreSQL](https://www.postgresql.org/) with [Drizzle ORM](https://orm.drizzle.team/)
- **Authentication**: [Better Auth](https://www.better-auth.com/) with Email/Password, Magic Link, Google, and GitHub providers
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Email**: [React Email](https://react.email/) & [Nodemailer](https://nodemailer.com/)
- **Type Safety**: Full TypeScript support with strict environment variable validation
- **DB Migrations**: Automated migrations with Drizzle Kit
- **Components**: [Shadcn UI](https://ui.shadcn.com/) compatible structure

## 🛠️ Stack

- **Frontend**: React 19, Next.js 16, Tailwind CSS 4
- **Backend**: Next.js Server Actions
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Auth**: Better Auth (with Drizzle adapter)
- **Email**: Nodemailer (with React Email templates)

## 📂 Project Structure

```
├── app/                  # Next.js App Router
│   ├── actions/          # Server Actions (Auth, etc.)
│   ├── globals.css       # Global styles (Tailwind)
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/           # React Components
│   ├── auth/             # Auth forms (Login, Register, Magic Link)
│   ├── email-templates/  # React Email templates
│   └── ui/               # Reusable UI components
├── core/                 # Core business logic & configs
│   ├── db/               # Database setup & migrations
│   │   ├── migrations/   # SQL migration files
│   │   ├── schemas/      # DB Schemas (modularized)
│   │   └── setup.ts      # DB connection client
│   └── services/         # External services (Email, etc.)
├── lib/                  # Shared libraries & utilities
│   ├── auth.ts           # Better Auth configuration
│   ├── env.ts            # Environment variable validation
│   └── utils.ts          # Helper functions
└── public/               # Static assets
```

## ⚡ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Frusadev/nextjs-drizzleorm-better-auth-boilerplate
cd nextjs-better-auth-drizzle-template
```

### 2. Install dependencies

```bash
npm install
# or
pnpm install
# or
bun install
```

### 3. Environment Setup

Copy the example environment file:

```bash
cp .env.example .env.local
```

Fill in your environment variables in `.env.local`:

- **Database**: URL for your PostgreSQL database.
- **Better Auth**: Generate a secret (can use `openssl rand -base64 32`).
- **OAuth**: Google/GitHub credentials if you plan to use social login.
- **SMTP**: For Magic Links (use Mailpit or similar for local dev if needed).

### 4. Database Setup

This project uses Drizzle Kit for migrations.

**Generate migrations** (if you changed schemas):
```bash
npm run db:generate
```

**Run migrations**:
```bash
npm run db:migrate
```

**Start Drizzle Studio** (to view/edit DB data):
```bash
npm run db:studio
```

### 5. Run Development Server

```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see the app.

## 🔐 Authentication

Authentication is handled by **Better Auth**. The configuration is located in `lib/auth.ts`.

Supported methods:
- **Email & Password**: Traditional login/signup.
- **Magic Link**: Passwordless email login.
- **Social Login**: Google & GitHub (requires configured Client IDs/Secrets).

Database schemas for users, sessions, accounts, and verifications are defined in `core/db/schemas/auth/schemas.ts`.

## 📧 Email System

Emails are sent using `Nodemailer` with `React Email` templates.
- **Templates**: Located in `components/email-templates/`.
- **Service**: `core/services/email.ts`.
- **Debug Mode**: If `DEBUG=true`, emails are sent to `localhost:8025` (useful for testing with [MailHog](https://github.com/mailhog/MailHog)).

## 📦 Deployment

### Database
Ensure your production database URL is available (e.g., Neon, Supabase, Railway).

### Build & Start
```bash
npm run build
npm start
```

### Env Variables
Make sure all environment variables from `.env.example` are set in your production environment.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
