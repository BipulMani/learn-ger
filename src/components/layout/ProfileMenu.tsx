"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((value) => !value)}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 text-sm font-semibold hover:bg-gray-300"
        aria-label="Open profile menu"
      >
        👤
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-44 rounded-lg border bg-white p-2 shadow-lg">
          <Link
            href="/account"
            className="block rounded px-3 py-2 text-sm hover:bg-gray-100"
            onClick={() => setOpen(false)}
          >
            Account
          </Link>

          <button
            onClick={handleLogout}
            className="w-full rounded px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}