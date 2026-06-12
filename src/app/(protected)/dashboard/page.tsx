import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("full_name, email, role")
    .eq("id", user.id)
    .single();

  if (error || !profile) {
    return (
      <div className="p-10">
        <h1 className="text-2xl font-bold">Profile not found</h1>
        <p>Please check your Supabase profiles table.</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen p-10">
      <h1 className="text-3xl font-bold mb-2">
        Welcome, {profile.full_name || profile.email}
      </h1>

      <p className="text-gray-600 mb-8">
        Your role: <strong>{profile.role}</strong>
      </p>

      {profile.role === "user" && (
        <section className="grid md:grid-cols-3 gap-6">
          <DashboardCard
            title="A1 German"
            description="Start with basic vocabulary and grammar."
          />
          <DashboardCard
            title="Practice Questions"
            description="Try fill-in-the-blank and multiple-choice exercises."
            href="/practice"
          />
          <DashboardCard
            title="Progress"
            description="See your accuracy by level and weak grammar topics."
            href="/progress"
          />
          <DashboardCard
            title="Shuffled Questions"
            description="Practice random questions by level and topic."
            href="/shuffled"
          />
        </section>
      )}

      {profile.role === "instructor" && (
        <section className="grid md:grid-cols-3 gap-6">
          <DashboardCard
            title="Create Questions"
            description="Add grammar, vocabulary and writing exercises."
            href="/instructor/questions/new"
          />
          <DashboardCard
            title="Review Students"
            description="Check student answers and progress."
          />
          <DashboardCard
            title="Instructor Tools"
            description="Manage your learning materials."
          />
        </section>
      )}

      {profile.role === "admin" && (
        <section className="grid md:grid-cols-3 gap-6">
          <DashboardCard
            title="Manage Users"
            description="Promote users to instructor or admin."
          />
          <DashboardCard
            title="Manage Courses"
            description="Create and organize A1 to B2 content."
          />
          <DashboardCard
            title="Payments"
            description="View paid test unlocks and transactions."
          />
        </section>
      )}
    </main>
  );
}

function DashboardCard({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href?: string;
}) {
  const content = (
    <div className="border rounded-xl p-6 hover:bg-gray-50 transition">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="text-gray-600">{description}</p>
    </div>
  );

  if (href) {
    return <a href={href}>{content}</a>;
  }

  return content;
}