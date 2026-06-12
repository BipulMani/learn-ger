// src/app/shuffled/ShuffledQuestions.tsx

"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import QuestionCard from "@/components/questions/Questioncard";


const AVAILABLE_TAGS = [
  "artikel",
  "prepositions",
  "akkusativ",
  "dativ",
  "nominativ",
  "verben",
  "wortschatz",
  "satzbau",
];

const LEVELS = ["", "A1", "A2", "B1", "B2"];

type Question = {
  id: string;
  type: string;
  question_text: string;
  options: string[] | null;
  correct_answer: string | null;
  explanation: string | null;
  tags: string[] | null;
  example_answer: string | null;
  audio_url: string | null;
  course_title: string;
  course_level: string;
};

export default function ShuffledQuestions({ userId }: { userId: string }) {
  const supabase = createClient();

  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedLevel, setSelectedLevel] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);

  function toggleTag(tag: string) {
    setSelectedTags((current) =>
      current.includes(tag)
        ? current.filter((item) => item !== tag)
        : [...current, tag]
    );
  }

  async function loadQuestions() {
    setLoading(true);

    const { data, error } = await supabase.rpc("get_shuffled_questions", {
      selected_tags: selectedTags,
      selected_level: selectedLevel,
      question_limit: 10,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    setQuestions(data ?? []);
  }

  return (
    <main className="min-h-screen p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Shuffled Questions</h1>

      <p className="text-gray-600 mb-8">
        Choose tags and level, then get random German practice questions.
      </p>

      <section className="border rounded-xl p-6 mb-8 space-y-6">
        <div>
          <h2 className="font-bold mb-3">Choose Level</h2>

          <select
            className="border p-3 rounded w-full max-w-xs"
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
          >
            {LEVELS.map((level) => (
              <option key={level} value={level}>
                {level === "" ? "All levels" : level}
              </option>
            ))}
          </select>
        </div>

        <div>
          <h2 className="font-bold mb-3">Choose Tags</h2>

          <div className="flex flex-wrap gap-2">
            {AVAILABLE_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={
                  selectedTags.includes(tag)
                    ? "bg-black text-white px-4 py-2 rounded-full"
                    : "border px-4 py-2 rounded-full"
                }
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={loadQuestions}
          className="bg-black text-white px-6 py-3 rounded"
        >
          {loading ? "Loading..." : "Shuffle Questions"}
        </button>
      </section>

      <section className="space-y-6">
        {questions.map((question, index) => (
            <QuestionCard
            key={question.id}
            question={question}
            index={index}
            userId={userId}
            />
        ))}
        </section>
    </main>
  );
}