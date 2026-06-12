"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function NotificationsPage() {
  const supabase = createClient();

  const [enabled, setEnabled] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadPreference() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const { data } = await supabase
        .from("profiles")
        .select("email_notifications")
        .eq("id", user.id)
        .single();

      setEnabled(data?.email_notifications ?? true);
      setLoading(false);
    }

    loadPreference();
  }, [supabase]);

  async function updatePreference(value: boolean) {
    setSaving(true);
    setMessage("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { error } = await supabase
      .from("profiles")
      .update({
        email_notifications: value,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (error) {
      setMessage("Could not update notification preference.");
    } else {
      setEnabled(value);
      setMessage(
        value
          ? "Email notifications enabled."
          : "Email notifications disabled."
      );
    }

    setSaving(false);
  }

  if (loading) {
    return <main className="p-6">Loading...</main>;
  }

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-bold">Email Notifications</h1>
      <p className="mt-2 text-gray-600">
        Choose whether you want to receive platform emails.
      </p>

      <div className="mt-6 rounded-lg border p-5">
        <div className="flex items-center justify-between gap-6">
          <div>
            <h2 className="font-semibold">Receive email notifications</h2>
            <p className="mt-1 text-sm text-gray-600">
              Includes course updates, progress reminders, and platform news.
            </p>
          </div>

          <input
            type="checkbox"
            checked={enabled}
            disabled={saving}
            onChange={(e) => updatePreference(e.target.checked)}
            className="h-5 w-5"
          />
        </div>

        {message && (
          <p className="mt-4 text-sm text-green-600">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}