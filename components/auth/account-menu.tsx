
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

type AccountMenuProps = {
  name: string;
  email: string;
};

export function AccountMenu({ name, email }: AccountMenuProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  async function handleLogout() {
    setLoading(true);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        console.error("Sign out failed:", error.message);
        return;
      }

      router.replace("/login");
    } finally {
      setLoading(false);
    }
  }

  return (
    <DropdownMenu>
        <DropdownMenuTrigger
        render={
            <Button variant="ghost" className="flex items-center gap-3" />
        }
        >
        <Avatar className="size-9">
            <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>

        <span className="hidden text-sm font-medium sm:block">
            {name}
        </span>
        </DropdownMenuTrigger>

<DropdownMenuContent align="end" className="w-64">
  <DropdownMenuGroup>
    <DropdownMenuLabel>
      <div className="flex flex-col gap-1">
        <span className="font-medium">{name}</span>
        <span className="text-xs font-normal text-muted-foreground">
          {email}
        </span>
      </div>
    </DropdownMenuLabel>
  </DropdownMenuGroup>

  <DropdownMenuSeparator />

  <DropdownMenuItem disabled>
    Account settings
  </DropdownMenuItem>

  <DropdownMenuSeparator />

    <DropdownMenuItem
      variant="destructive"
      disabled={loading}
      onClick={() => void handleLogout()}
    >
      {loading ? "Signing out..." : "Sign out"}
    </DropdownMenuItem>
  </DropdownMenuContent>
    </DropdownMenu>
  );
}
