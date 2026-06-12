"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function SecurityPage() {
  const supabase = createClient();
  const router = useRouter();

  const [confirmText, setConfirmText] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const canDeactivate = confirmText === "DEACTIVATE";

  async function deactivateAccount() {
    if (!canDeactivate) return;

    setLoading(true);
    setMessage("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    const { error } = await supabase
      .from("profiles")
      .update({
        is_deactivated: true,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (error) {
      setMessage("Could not deactivate your account.");
      setLoading(false);
      return;
    }

    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-bold">Account Security</h1>

      <div className="mt-6 rounded-lg border border-red-200 p-5">
        <h2 className="font-semibold text-red-700">Deactivate account</h2>

        <p className="mt-2 text-sm text-gray-600">
          This will disable your account. Your learning progress and attempts
          will remain stored, but you should not be able to continue using the
          platform.
        </p>

        <p className="mt-4 text-sm text-gray-700">
          Type <strong>DEACTIVATE</strong> to confirm.
        </p>

        <input
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
          className="mt-2 w-full rounded border px-3 py-2"
          placeholder="DEACTIVATE"
        />

        {message && <p className="mt-3 text-sm text-red-600">{message}</p>}

        <button
          onClick={deactivateAccount}
          disabled={!canDeactivate || loading}
          className="mt-4 rounded bg-red-600 px-4 py-2 text-white disabled:opacity-50"
        >
          {loading ? "Deactivating..." : "Deactivate Account"}
        </button>
      </div>
    </main>
  );
}