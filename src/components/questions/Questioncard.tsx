"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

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
  course_level?: string;
};

export default function QuestionCard({
  question,
  index,
  userId,
}: {
  question: Question;
  index: number;
  userId: string;
}) {
  const supabase = createClient();

  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  async function submitAnswer() {
    const normalizedUserAnswer = answer.trim().toLowerCase();
    const normalizedCorrectAnswer =
      question.correct_answer?.trim().toLowerCase() ?? "";

    const correct = normalizedUserAnswer === normalizedCorrectAnswer;

    const { error } = await supabase.from("attempts").insert({
      user_id: userId,
      question_id: question.id,
      user_answer: answer,
      is_correct: correct,
    });

    if (error) {
      alert(error.message);
      return;
    }

    setIsCorrect(correct);
    setSubmitted(true);
  }

  return (
    <div className="border rounded-xl p-6">
      <p className="text-sm text-gray-500 mb-2">
        Question {index + 1} · {question.course_level ?? ""} · {question.type}
      </p>

      <h2 className="text-xl font-semibold mb-4">{question.question_text}</h2>

      {question.tags && question.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {question.tags.map((tag) => (
            <span key={tag} className="text-xs border rounded-full px-2 py-1">
              {tag}
            </span>
          ))}
        </div>
      )}

      {Array.isArray(question.options) && (
        <div className="space-y-2 mb-4">
          {question.options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setAnswer(option)}
              className={
                answer === option
                  ? "w-full text-left bg-black text-white rounded-lg p-3"
                  : "w-full text-left border rounded-lg p-3"
              }
            >
              {option}
            </button>
          ))}
        </div>
      )}

      {!Array.isArray(question.options) && question.type !== "short_answer" && (
        <input
          placeholder="Type your answer"
          className="border p-3 rounded w-full mb-4"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />
      )}

      {question.type === "short_answer" ||
      question.type === "professional_response" ? (
        <textarea
          placeholder="Write your answer"
          className="border p-3 rounded w-full mb-4"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />
      ) : null}

      <button
        onClick={submitAnswer}
        disabled={!answer || submitted}
        className="bg-black text-white px-5 py-2 rounded disabled:opacity-50"
      >
        {submitted ? "Submitted" : "Submit Answer"}
      </button>

      {submitted && (
        <div className="mt-4 border-t pt-4">
          <p className={isCorrect ? "text-green-700" : "text-red-700"}>
            {isCorrect ? "Correct!" : "Not quite."}
          </p>

          <p className="mt-2">
            <strong>Correct answer:</strong> {question.correct_answer}
          </p>

          {question.example_answer && (
            <p className="mt-2">
              <strong>Example:</strong> {question.example_answer}
            </p>
          )}

          {question.explanation && (
            <p className="text-gray-600 mt-2">{question.explanation}</p>
          )}

          {question.audio_url && (
            <div className="mt-4">
              <p className="font-medium mb-2">Listen to the answer:</p>
              <audio controls src={question.audio_url} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}