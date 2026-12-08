"use client";

import { Moon, SignOut, Sun, User } from "@phosphor-icons/react";
import { useTheme } from "next-themes";

import { GitHubIcon } from "@/components/icons/github-icon";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useCurrentUser, useLogout } from "@/hooks/use-auth";

export function SettingsDashboard() {
  const { data: user } = useCurrentUser();
  const logout = useLogout();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 p-4 md:p-6">
      <Card className="rounded-2xl border bg-card">
        <CardHeader>
          <CardTitle className="title-2">Profile</CardTitle>
          <CardDescription className="body-6">
            Your GitHub account connected to RepoLens.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Avatar className="size-14 rounded-xl">
              <AvatarImage
                src={user?.avatarUrl ?? undefined}
                alt={user?.displayName ?? "User avatar"}
              />
              <AvatarFallback className="rounded-xl title-4">
                {(user?.displayName ?? "RL").slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate title-3">{user?.displayName}</p>
              <p className="truncate caption-2 text-muted-foreground">
                @{user?.githubUsername}
              </p>
            </div>
          </div>

          <Separator />

          <div className="grid gap-3 body-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">Display name</span>
              <span className="body-5">{user?.displayName ?? "—"}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">GitHub username</span>
              <span className="font-mono body-5">
                @{user?.githubUsername ?? "—"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">Authentication</span>
              <span className="inline-flex items-center gap-2 body-5">
                <GitHubIcon className="size-4" />
                GitHub OAuth
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border bg-card">
        <CardHeader>
          <CardTitle className="title-2">Appearance</CardTitle>
          <CardDescription className="body-6">
            Customize how RepoLens looks on your device.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <Label htmlFor="dark-mode" className="title-4">
                Dark mode
              </Label>
              <p className="body-6 text-muted-foreground">
                Switch between light and dark themes.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Sun className="size-4 text-muted-foreground" />
              <Switch
                id="dark-mode"
                checked={isDark}
                onCheckedChange={(checked) =>
                  setTheme(checked ? "dark" : "light")
                }
              />
              <Moon className="size-4 text-muted-foreground" />
            </div>
          </div>

          <Separator />

          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <Label className="title-4">Theme selector</Label>
              <p className="body-6 text-muted-foreground">
                Current theme: {theme ?? "system"}
              </p>
            </div>
            <ModeToggle />
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border bg-card">
        <CardHeader>
          <CardTitle className="title-2">Account actions</CardTitle>
          <CardDescription className="body-6">
            Manage your session and connected workspace.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row">
          <Button variant="outline" className="justify-start gap-2" disabled>
            <User className="size-4" />
            Manage on GitHub
          </Button>
          <Button
            variant="destructive"
            className="justify-start gap-2 transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
            onClick={() => logout.mutate()}
            disabled={logout.isPending}
          >
            <SignOut className="size-4" />
            Log out
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
