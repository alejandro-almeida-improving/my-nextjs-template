"use client";

import { LogoutButton } from "@/components/logout-button";
import { authClient } from "@/lib/auth/auth-client";

export default function Page() {
  const { data: session } = authClient.useSession();

  return (
    <div className="flex h-svh w-full items-center justify-center gap-2">
      <p>
        Hello <span>{session?.user.email}</span>
      </p>
      <LogoutButton />
    </div>
  );
}
