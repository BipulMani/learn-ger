import AppLogo from "./AppLogo";
import Link from "next/link";

export default function PublicNav() {
  return (
    <nav className="border-b bg-white px-6 py-3">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <AppLogo href="/" />

        <div className="flex items-center gap-4 text-sm">
          <Link href="/about">About</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
        </div>
      </div>
    </nav>
  );
}