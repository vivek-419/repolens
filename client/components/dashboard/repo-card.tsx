"use client";

import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowSquareOut,
  ArrowsClockwise,
  ChatCircleText,
  GitBranch,
  Lock,
  Sparkle,
} from "@phosphor-icons/react";

import { IndexErrorAlert } from "@/components/dashboard/index-error-alert";
import { LanguageBadge } from "@/components/dashboard/language-badge";
import { IndexStatusBadge } from "@/components/dashboard/repo-status";
import { LanguageIcon } from "@/components/icons/language-icon";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import { getRepoProgress, useStartIndexing } from "@/hooks/use-repos";
import type { Repository } from "@/lib/api";
import { cn } from "@/lib/utils";

export function RepoCard({ repo }: { repo: Repository }) {
  const router = useRouter();
  const indexMutation = useStartIndexing();
  const isIndexing = repo.indexStatus === "INDEXING" || indexMutation.isPending;
  const isFailed = repo.indexStatus === "FAILED";
  const progress = getRepoProgress(repo);

  function openChat() {
    router.push(`/chat/${repo.id}`);
  }

  function handlePrimary() {
    if (repo.indexStatus === "READY") {
      openChat();
      return;
    }
    indexMutation.mutate(repo.id, {
      onSuccess: () => router.push(`/chat/${repo.id}`),
    });
  }

  return (
    <article
      className={cn(
        "group flex flex-col justify-between gap-4 rounded-2xl border bg-card p-4 transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        isFailed
          ? "border-destructive/40 hover:border-destructive/60"
          : "border-border hover:-translate-y-0.5 hover:border-foreground/25"
      )}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <LanguageBadge language={repo.language} showLabel={false} />
            <div className="min-w-0">
              <p className="truncate caption-5 text-muted-foreground">
                {repo.owner}
              </p>
              <h3 className="truncate title-3">{repo.name}</h3>
            </div>
          </div>
          <IndexStatusBadge status={repo.indexStatus} />
        </div>

        {!isFailed && (
          <p className="line-clamp-2 min-h-10 body-6 text-muted-foreground">
            {repo.description || "No description provided."}
          </p>
        )}

        {isFailed && repo.description && (
          <p className="line-clamp-1 body-6 text-muted-foreground">
            {repo.description}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2">
          {repo.isPrivate && (
            <span className="inline-flex items-center gap-1 rounded-md border bg-background px-2 py-0.5 caption-5 text-muted-foreground">
              <Lock className="size-3" />
              Private
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-md border bg-background px-2 py-0.5 font-mono caption-5 text-muted-foreground">
            <GitBranch className="size-3" />
            {repo.defaultBranch}
          </span>
          {repo.language && (
            <span className="inline-flex items-center gap-1.5 rounded-md border bg-background px-2 py-0.5 caption-5">
              <LanguageIcon language={repo.language} size="sm" />
              {repo.language}
            </span>
          )}
          {repo.chunkCount > 0 && (
            <span
              className={cn(
                "rounded-md border bg-background px-2 py-0.5 font-mono caption-5",
                isFailed ? "border-destructive/30 text-destructive" : "text-muted-foreground"
              )}
            >
              {repo.chunkCount.toLocaleString()} chunks
            </span>
          )}
        </div>

        {isIndexing && (
          <div className="space-y-2 rounded-lg border bg-muted/40 p-3">
            <div className="flex items-center justify-between caption-5 text-muted-foreground">
              <span>Indexing…</span>
              <span className="font-mono">
                {repo.filesProcessed}/{repo.filesTotal || "?"}
              </span>
            </div>
            <Progress value={progress || 8} />
          </div>
        )}

        {isFailed && repo.errorMessage && (
          <IndexErrorAlert message={repo.errorMessage} />
        )}
      </div>

      <div className="flex items-center justify-between gap-2 pt-2">
        {repo.htmlUrl ? (
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            className="gap-1.5 px-2.5 py-2 button-sm transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            render={<a href={repo.htmlUrl} target="_blank" rel="noreferrer" />}
          >
            <ArrowSquareOut className="size-4" />
            GitHub
          </Button>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-2">
          {repo.indexStatus === "READY" && (
            <Button
              variant="secondary"
              size="sm"
              onClick={openChat}
              className="gap-1.5 px-3 py-2 button-sm transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
            >
              <ChatCircleText className="size-4" />
              Chat
            </Button>
          )}
          <Button
            size="sm"
            variant={isFailed ? "outline" : "default"}
            className={cn(
              "gap-1.5 px-3 py-2 button-sm transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
              isFailed && "border-destructive/40 text-destructive hover:bg-destructive/10"
            )}
            disabled={isIndexing}
            onClick={handlePrimary}
          >
            {isIndexing ? (
              <>
                <Spinner />
                Indexing
              </>
            ) : repo.indexStatus === "READY" ? (
              <>
                Open
                <ArrowRight className="size-4" />
              </>
            ) : isFailed ? (
              <>
                <ArrowsClockwise className="size-4" />
                Retry
              </>
            ) : (
              <>
                <Sparkle className="size-4" />
                Index
              </>
            )}
          </Button>
        </div>
      </div>
    </article>
  );
}
