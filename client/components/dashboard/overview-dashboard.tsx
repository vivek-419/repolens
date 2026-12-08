"use client";

import Link from "next/link";
import {
  CheckCircle,
  CircleNotch,
  Code,
  Folder,
  WarningCircle,
} from "@phosphor-icons/react";

import { RepoCard } from "@/components/dashboard/repo-card";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useRepos } from "@/hooks/use-repos";

function StatCard({
  label,
  value,
  hint,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon: typeof Folder;
}) {
  return (
    <Card size="sm" className="rounded-2xl border bg-card">
      <CardHeader className="pb-0">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardDescription className="caption-4">{label}</CardDescription>
            <CardTitle className="heading-5 mt-1 font-mono">{value}</CardTitle>
          </div>
          <div className="rounded-lg border bg-background p-2 text-muted-foreground">
            <Icon className="size-4" />
          </div>
        </div>
      </CardHeader>
      {hint ? (
        <CardContent className="pt-0 caption-5 text-muted-foreground">
          {hint}
        </CardContent>
      ) : null}
    </Card>
  );
}

export function OverviewDashboard() {
  const reposQuery = useRepos();
  const repos = reposQuery.data ?? [];

  const readyCount = repos.filter((repo) => repo.indexStatus === "READY").length;
  const indexingCount = repos.filter(
    (repo) => repo.indexStatus === "INDEXING"
  ).length;
  const failedCount = repos.filter((repo) => repo.indexStatus === "FAILED").length;
  const totalChunks = repos.reduce((sum, repo) => sum + repo.chunkCount, 0);
  const recentRepos = [...repos]
    .sort((a, b) => {
      const aTime = a.indexedAt ? new Date(a.indexedAt).getTime() : 0;
      const bTime = b.indexedAt ? new Date(b.indexedAt).getTime() : 0;
      return bTime - aTime;
    })
    .slice(0, 3);

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {reposQuery.isLoading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-28 rounded-2xl" />
          ))
        ) : (
          <>
            <StatCard
              label="Repositories"
              value={repos.length}
              hint="Connected from GitHub"
              icon={Folder}
            />
            <StatCard
              label="Ready to chat"
              value={readyCount}
              hint={`${indexingCount} currently indexing`}
              icon={CheckCircle}
            />
            <StatCard
              label="Indexed chunks"
              value={totalChunks.toLocaleString()}
              hint="Searchable code segments"
              icon={Code}
            />
            <StatCard
              label="Needs attention"
              value={failedCount}
              hint={
                failedCount > 0 ? "Review failed indexing jobs" : "All repos healthy"
              }
              icon={failedCount > 0 ? WarningCircle : CircleNotch}
            />
          </>
        )}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="title-2">Recent repositories</h2>
              <p className="caption-2 text-muted-foreground">
                Jump back into a repository you indexed recently.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="button-sm text-foreground hover:underline"
            >
              View all
            </Link>
          </div>

          {reposQuery.isLoading ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
              {Array.from({ length: 2 }).map((_, index) => (
                <Skeleton key={index} className="h-44 rounded-2xl" />
              ))}
            </div>
          ) : recentRepos.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
              {recentRepos.map((repo) => (
                <RepoCard key={repo.id} repo={repo} />
              ))}
            </div>
          ) : (
            <Card className="rounded-2xl border bg-card">
              <CardHeader>
                <CardTitle className="title-3">No repositories yet</CardTitle>
                <CardDescription className="body-6">
                  Sync your GitHub repositories to start indexing and chatting
                  with your code.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link
                  href="/dashboard"
                  className="button-sm text-foreground hover:underline"
                >
                  Go to repositories
                </Link>
              </CardContent>
            </Card>
          )}
        </section>

        <section className="space-y-4">
          <div>
            <h2 className="title-2">Workspace status</h2>
            <p className="caption-2 text-muted-foreground">
              Quick snapshot of indexing across your connected repositories.
            </p>
          </div>

          <Card className="rounded-2xl border bg-card">
            <CardContent className="space-y-3 pt-6">
              {reposQuery.isLoading ? (
                Array.from({ length: 4 }).map((_, index) => (
                  <Skeleton key={index} className="h-8 rounded-lg" />
                ))
              ) : (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <span className="body-6 text-muted-foreground">Ready</span>
                    <Badge variant="secondary" className="font-mono">
                      {readyCount}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="body-6 text-muted-foreground">
                      Indexing
                    </span>
                    <Badge variant="secondary" className="font-mono">
                      {indexingCount}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="body-6 text-muted-foreground">Pending</span>
                    <Badge variant="secondary" className="font-mono">
                      {repos.filter((repo) => repo.indexStatus === "PENDING").length}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="body-6 text-muted-foreground">Failed</span>
                    <Badge
                      variant={failedCount > 0 ? "destructive" : "secondary"}
                      className="font-mono"
                    >
                      {failedCount}
                    </Badge>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
