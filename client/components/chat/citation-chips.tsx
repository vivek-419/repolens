"use client";

import { ArrowSquareOut } from "@phosphor-icons/react";

import { Badge } from "@/components/ui/badge";
import type { Citation, Repository } from "@/lib/api";

export function citationHref(repo: Repository, citation: Citation) {
  const line =
    citation.startLine != null
      ? `#L${citation.startLine}${
          citation.endLine && citation.endLine !== citation.startLine
            ? `-L${citation.endLine}`
            : ""
        }`
      : "";
  return `https://github.com/${repo.fullName}/blob/${repo.defaultBranch}/${citation.filePath}${line}`;
}

export function CitationChips({
  repo,
  citations,
}: {
  repo: Repository;
  citations: Citation[];
}) {
  if (!citations.length) return null;

  return (
    <div className="flex flex-wrap gap-1.5 pt-1">
      {citations.map((citation, index) => (
        <Badge
          key={`${citation.filePath}-${index}`}
          variant="outline"
          render={
            <a
              href={citationHref(repo, citation)}
              target="_blank"
              rel="noreferrer"
            />
          }
          className="max-w-full gap-1.5 rounded-md font-mono caption-5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#0D9488]/40 hover:bg-muted dark:hover:border-[#2DD4BF]/40"
        >
          <span className="truncate">
            {citation.filePath}
            {citation.startLine != null ? `:${citation.startLine}` : ""}
          </span>
          <ArrowSquareOut className="size-3 text-[#0D9488] opacity-80 dark:text-[#2DD4BF]" />
        </Badge>
      ))}
    </div>
  );
}
