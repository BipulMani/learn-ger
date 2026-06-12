import Link from "next/link";
import ProfileMenu from "./ProfileMenu";

export default function DashboardNav() {
  return (
    <nav className="border-b bg-white px-6 py-3">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link href="/dashboard" className="font-bold">
          German Learning
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/progress">Progress</Link>
          <ProfileMenu />
        </div>
      </div>
    </nav>
  );
}