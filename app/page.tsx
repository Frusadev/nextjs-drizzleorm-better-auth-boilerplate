import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50 font-[family-name:var(--font-geist-mono)]">
      <main className="flex w-full max-w-4xl flex-col items-center justify-center px-4 text-center">
        <div className="space-y-4">
          <div className="inline-block rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 text-xs font-medium dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 mt-10">
            v0.1.0-alpha
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Next.js / Better Auth / Drizzle
          </h1>
          <p className="mx-auto max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
            A minimal, high-performance starter template for modern web
            applications. Authentication, Database, and UI components
            pre-configured.
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link href="/login">
            <Button size="lg" className="rounded-full px-8 h-12">
              Start Building
            </Button>
          </Link>
          <Link
            href="https://github.com/Frusadev/nextjs-drizzleorm-better-auth-boilerplate"
            target="_blank"
          >
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-8 h-12"
            >
              View on GitHub
            </Button>
          </Link>
        </div>

        <div className="mt-20 w-full max-w-2xl rounded-xl border border-zinc-200 bg-white/50 p-4 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/50 mb-10">
          <div className="flex items-center gap-2 border-b border-zinc-200 pb-2 dark:border-zinc-800">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <div className="h-3 w-3 rounded-full bg-green-500" />
          </div>
          <div className="mt-4 space-y-2 text-left text-sm font-normal text-zinc-600 dark:text-zinc-300">
            <div className="flex">
              <span className="mr-2 text-blue-500">➜</span>
              <span>
                git clone
                https://github.com/Frusadev/nextjs-drizzleorm-better-auth-boilerplate.git
              </span>
            </div>
            <div className="flex">
              <span className="mr-2 text-blue-500">➜</span>
              <span>bun install</span>
            </div>
            <div className="flex">
              <span className="mr-2 text-blue-500">➜</span>
              <span>bun run db:migrate</span>
            </div>
            <div className="flex">
              <span className="mr-2 text-blue-500">➜</span>
              <span>bun dev</span>
            </div>
            <div className="flex">
              <span className="mr-2 text-green-500">√</span>
              <span>Ready on http://localhost:3000</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
