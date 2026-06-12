import Link from "next/link";

const items = [
  {
    title: "Profile Settings",
    description: "Update your name and view account information.",
    href: "/account/profile",
  },
  {
    title: "Email Notifications",
    description: "Subscribe or unsubscribe from platform emails.",
    href: "/account/notifications",
  },
  {
    title: "Account Security",
    description: "Deactivate your account.",
    href: "/account/security",
  },
  {
    title: "Subscriptions",
    description: "Premium subscriptions are coming soon.",
    href: "/account/subscriptions",
  },
];

export default function AccountPage() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold">Account Settings</h1>

      <div className="mt-6 grid gap-4">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-lg border p-4 hover:bg-gray-50"
          >
            <h2 className="font-semibold">{item.title}</h2>
            <p className="text-sm text-gray-600">{item.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}