import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function PracticePage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: questions, error } = await supabase
    .from("questions")
    .select(`
      id,
      type,
      question_text,
      options,
      correct_answer,
      explanation,
      audio_url,
      tags,
      example_answer,
      is_premium,
      courses (
        title,
        level
      )
    `)
    .eq("is_premium", false)
    .order("created_at", { ascending: false });

  if (error) {
    return <p className="p-10">Error loading questions.</p>;
  }

  return (
    <main className="min-h-screen p-10">
      <h1 className="text-3xl font-bold mb-2">Practice German</h1>

      <p className="text-gray-600 mb-8">
        Start with free A1–B2 German practice questions.
      </p>

      <div className="space-y-6">
        {questions?.map((question, index) => (
          <div key={question.id} className="border rounded-xl p-6">
            <p className="text-sm text-gray-500 mb-2">
              Question {index + 1} · {question.type}
            </p>

            <h2 className="text-xl font-semibold mb-4">
              {question.question_text}
            </h2>

            {Array.isArray(question.options) && (
              <div className="space-y-2">
                {question.options.map((option: string) => (
                  <div key={option} className="border rounded-lg p-3">
                    {option}
                  </div>
                ))}
              </div>
            )}

            {question.type === "fill_blank" && (
              <input
                placeholder="Type your answer"
                className="border p-3 rounded w-full"
              />
            )}

            {question.type === "short_answer" && (
              <textarea
                placeholder="Write your answer"
                className="border p-3 rounded w-full"
              />
            )}
            
            {question.tags?.length > 0 && (
              <div className="flex gap-2 mb-3">
                {question.tags.map((tag: string) => (
                  <span key={tag} className="text-xs border rounded-full px-2 py-1">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {question.audio_url && (
              <div className="mt-4">
                <p className="font-medium mb-2">Listen to the answer:</p>
                <audio controls src={question.audio_url} />
              </div>
            )}

            <details className="mt-4">
              <summary className="cursor-pointer font-medium">
                Show answer
              </summary>

              <p className="mt-2">
                <strong>Correct answer:</strong> {question.correct_answer}
              </p>

              <p className="text-gray-600">{question.explanation}</p>
            </details>
          </div>
        ))}
      </div>
    </main>
  );
}