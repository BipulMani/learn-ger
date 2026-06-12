import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import ProfileMenu from "./ProfileMenu";

export default async function SmartNavbar() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isLoggedIn = !!user;

  return (
    <nav className="border-b bg-white px-6 py-3">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link
          href={isLoggedIn ? "/dashboard" : "/"}
          className="flex items-center gap-2 text-lg font-bold"
        >
          <span className="text-2xl">🇩🇪</span>
          <span>German Learning</span>
        </Link>

        <div className="flex items-center gap-4 text-sm">
          {isLoggedIn ? (
            <>
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/progress">Progress</Link>
              <ProfileMenu />
            </>
          ) : (
            <>
              <Link href="/about">About</Link>
              <Link href="/faq">FAQ</Link>
              <Link href="/login">Login</Link>
              <Link href="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}