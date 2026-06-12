import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function ProgressPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: levelProgress } = await supabase
    .from("user_progress")
    .select("*")
    .eq("user_id", user.id)
    .order("level");

  const { data: tagProgress } = await supabase
    .from("user_tag_progress")
    .select("*")
    .eq("user_id", user.id)
    .order("accuracy_percent", { ascending: true });

  return (
    <main className="min-h-screen p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Your Progress</h1>

      <p className="text-gray-600 mb-8">
        Track your German learning progress by level and topic.
      </p>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">Progress by Level</h2>

        <div className="grid md:grid-cols-4 gap-4">
          {levelProgress?.map((item) => (
            <div key={item.level} className="border rounded-xl p-5">
              <h3 className="text-xl font-bold">{item.level}</h3>

              <p className="text-gray-600 mt-2">
                Attempts: {item.total_attempts}
              </p>

              <p className="text-gray-600">
                Correct: {item.correct_attempts}
              </p>

              <p className="font-bold mt-2">
                Accuracy: {item.accuracy_percent ?? 0}%
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Weak Topics</h2>

        <div className="space-y-3">
          {tagProgress?.map((item) => (
            <div
              key={item.tag}
              className="border rounded-xl p-4 flex justify-between"
            >
              <span>{item.tag}</span>

              <span>
                {item.correct_attempts}/{item.total_attempts} correct ·{" "}
                {item.accuracy_percent ?? 0}%
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}