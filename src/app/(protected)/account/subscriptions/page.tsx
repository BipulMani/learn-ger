import Link from "next/link";

export default function SubscriptionsPage() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-bold">Subscriptions</h1>

      <div className="mt-6 rounded-lg border p-5">
        <h2 className="font-semibold">Premium features coming soon</h2>

        <p className="mt-2 text-sm text-gray-600">
          Subscriptions are not available yet. Later, this page will let users
          manage premium tests, payments, and access.
        </p>

        <div className="mt-4 rounded bg-gray-50 p-4 text-sm text-gray-600">
          Planned payment methods:
          <ul className="mt-2 list-inside list-disc">
            <li>Khalti</li>
            <li>eSewa</li>
          </ul>
        </div>

        <Link
          href="/account"
          className="mt-4 inline-block text-sm font-medium hover:underline"
        >
          Back to account settings
        </Link>
      </div>
    </main>
  );
}