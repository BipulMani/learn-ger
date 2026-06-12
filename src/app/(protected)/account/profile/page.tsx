"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ProfileSettingsPage() {
  const supabase = createClient();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadProfile() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const { data } = await supabase
        .from("profiles")
        .select("full_name, email, role")
        .eq("id", user.id)
        .single();

      setFullName(data?.full_name ?? "");
      setEmail(data?.email ?? user.email ?? "");
      setRole(data?.role ?? "user");
      setLoading(false);
    }

    loadProfile();
  }, [supabase]);

  async function updateProfile(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: fullName,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (error) {
      setMessage("Could not update profile.");
    } else {
      setMessage("Profile updated successfully.");
    }

    setSaving(false);
  }

  if (loading) {
    return <main className="p-6">Loading...</main>;
  }

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-bold">Profile Settings</h1>
      <p className="mt-2 text-gray-600">
        Manage your personal account information.
      </p>

      <form onSubmit={updateProfile} className="mt-6 space-y-5">
        <div>
          <label className="block text-sm font-medium">Full name</label>
          <input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
            placeholder="Your full name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            value={email}
            disabled
            className="mt-1 w-full rounded border bg-gray-100 px-3 py-2 text-gray-600"
          />
          <p className="mt-1 text-xs text-gray-500">
            Email changes are not available yet.
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium">Role</label>
          <input
            value={role}
            disabled
            className="mt-1 w-full rounded border bg-gray-100 px-3 py-2 text-gray-600"
          />
        </div>

        {message && <p className="text-sm text-green-600">{message}</p>}

        <button
          type="submit"
          disabled={saving}
          className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </main>
  );
}