import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

import { BrandMark } from "@/components/layout/app-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <header className="mx-auto flex h-16 w-full max-w-5xl items-center px-4">
        <Link href="/">
          <BrandMark />
        </Link>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <p className="font-mono caption-3 text-muted-foreground">404</p>
        <h1 className="heading-4 mt-2">Page not found</h1>
        <p className="body-6 mt-2 max-w-md text-muted-foreground">
          The page you requested does not exist or has been moved.
        </p>
        <div className="mt-6 flex items-center gap-3">
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "inline-flex items-center gap-2"
            )}
          >
            <ArrowLeft className="size-4" />
            Back to home
          </Link>
          <Link
            href="/dashboard"
            className={cn(buttonVariants({ size: "sm" }))}
          >
            Open dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}
