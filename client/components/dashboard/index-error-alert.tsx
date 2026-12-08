"use client";

import { useState } from "react";
import { CaretDown, WarningCircle } from "@phosphor-icons/react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

const SUMMARY_LIMIT = 100;

function getErrorSummary(message: string) {
  const line =
    message
      .split("\n")
      .find((part) => part.trim())
      ?.trim() ?? message;
  if (line.length <= SUMMARY_LIMIT) return line;
  return `${line.slice(0, SUMMARY_LIMIT - 1)}…`;
}

export function IndexErrorAlert({ message }: { message: string }) {
  const [open, setOpen] = useState(false);
  const summary = getErrorSummary(message);
  const isExpandable = message.trim().length > summary.length;

  return (
    <Alert
      variant="destructive"
      className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2.5"
    >
      <WarningCircle className="size-4" />
      <AlertTitle className="caption-3">Indexing failed</AlertTitle>
      <AlertDescription className="caption-5 text-destructive/90">
        {!isExpandable ? (
          <p className="wrap-break-word leading-relaxed">{message}</p>
        ) : (
          <Collapsible open={open} onOpenChange={setOpen}>
            {!open && (
              <p className="wrap-break-word leading-relaxed">{summary}</p>
            )}
            <CollapsibleTrigger
              className={cn(
                "inline-flex items-center gap-1 caption-3 text-destructive hover:underline",
                !open ? "mt-1.5" : "mt-0"
              )}
            >
              {open ? "Hide details" : "Show details"}
              <CaretDown
                className={cn(
                  "size-3 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  open && "rotate-180"
                )}
              />
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-2">
              <div className="max-h-28 overflow-y-auto rounded-sm border border-destructive/20 bg-destructive/10 p-2.5">
                <p className="wrap-break-word whitespace-pre-wrap font-mono leading-relaxed">
                  {message}
                </p>
              </div>
            </CollapsibleContent>
          </Collapsible>
        )}
      </AlertDescription>
    </Alert>
  );
}
