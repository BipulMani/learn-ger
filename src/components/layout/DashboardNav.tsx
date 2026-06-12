import AppLogo from "./AppLogo";
import ProfileMenu from "./ProfileMenu";

export default function DashboardNav() {
  return (
    <nav className="border-b bg-white px-6 py-3">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <AppLogo href="/dashboard" />

        <div className="flex items-center gap-4">
          <a href="/dashboard">Dashboard</a>
          <a href="/progress">Progress</a>
          <ProfileMenu />
        </div>
      </div>
    </nav>
  );
}