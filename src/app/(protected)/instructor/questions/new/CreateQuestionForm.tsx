"use client";

import { useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Course = {
  id: string;
  title: string;
  level: string;
};

export default function CreateQuestionForm({
  courses,
  userId,
}: {
  courses: Course[];
  userId: string;
}) {
  const supabase = createClient();

  const [courseId, setCourseId] = useState(courses[0]?.id ?? "");
  const [type, setType] = useState("multiple_choice");
  const [questionText, setQuestionText] = useState("");
  const [options, setOptions] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [exampleAnswer, setExampleAnswer] = useState("");
  const [explanation, setExplanation] = useState("");
  const [tags, setTags] = useState("");
  const [isPremium, setIsPremium] = useState(false);

  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioPreviewUrl, setAudioPreviewUrl] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  async function startRecording() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const recorder = new MediaRecorder(stream);
    recorderRef.current = recorder;
    chunksRef.current = [];

    recorder.ondataavailable = (event) => {
      chunksRef.current.push(event.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "audio/webm" });
      setAudioBlob(blob);
      setAudioPreviewUrl(URL.createObjectURL(blob));
      stream.getTracks().forEach((track) => track.stop());
    };

    recorder.start();
  }

  function stopRecording() {
    recorderRef.current?.stop();
  }

  async function uploadAudio(questionId: string) {
    if (!audioBlob) return null;

    const path = `${userId}/${questionId}.webm`;

    const { error } = await supabase.storage
      .from("question-audio")
      .upload(path, audioBlob, {
        contentType: "audio/webm",
        upsert: true,
      });

    if (error) throw error;

    const { data } = supabase.storage
      .from("question-audio")
      .getPublicUrl(path);

    return data.publicUrl;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const parsedOptions =
      type === "multiple_choice" || type === "true_false"
        ? options
            .split("\n")
            .map((option) => option.trim())
            .filter(Boolean)
        : null;

    const tagList = tags
      .split(",")
      .map((tag) => tag.trim().toLowerCase())
      .filter(Boolean);

    const { data: question, error } = await supabase
      .from("questions")
      .insert({
        course_id: courseId,
        type,
        question_text: questionText,
        options: parsedOptions,
        correct_answer: correctAnswer,
        example_answer: exampleAnswer,
        explanation,
        tags: tagList,
        is_premium: isPremium,
        created_by: userId,
      })
      .select("id")
      .single();

    if (error || !question) {
      alert(error?.message ?? "Could not create question");
      return;
    }

    if (audioBlob) {
      const audioUrl = await uploadAudio(question.id);

      await supabase
        .from("questions")
        .update({ audio_url: audioUrl })
        .eq("id", question.id);
    }

    alert("Question created successfully!");
    window.location.href = "/dashboard";
  }

  return (
    <main className="max-w-3xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6">Create New Task</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <select
          className="w-full border p-3 rounded"
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
        >
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.level} · {course.title}
            </option>
          ))}
        </select>

        <select
          className="w-full border p-3 rounded"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="multiple_choice">Multiple choice</option>
          <option value="fill_blank">Fill in the blank</option>
          <option value="true_false">True / False</option>
          <option value="short_answer">Short answer</option>
          <option value="professional_response">
            Professional communication
          </option>
        </select>

        <textarea
          className="w-full border p-3 rounded"
          placeholder="Question text"
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
        />

        {(type === "multiple_choice" || type === "true_false") && (
          <textarea
            className="w-full border p-3 rounded"
            placeholder="Options, one per line"
            value={options}
            onChange={(e) => setOptions(e.target.value)}
          />
        )}

        <input
          className="w-full border p-3 rounded"
          placeholder="Correct answer"
          value={correctAnswer}
          onChange={(e) => setCorrectAnswer(e.target.value)}
        />

        <textarea
          className="w-full border p-3 rounded"
          placeholder="Example answer or sentence"
          value={exampleAnswer}
          onChange={(e) => setExampleAnswer(e.target.value)}
        />

        <textarea
          className="w-full border p-3 rounded"
          placeholder="Explanation"
          value={explanation}
          onChange={(e) => setExplanation(e.target.value)}
        />

        <input
          className="w-full border p-3 rounded"
          placeholder="Tags: artikel, prepositions, akkusativ"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />

        <label className="flex gap-2 items-center">
          <input
            type="checkbox"
            checked={isPremium}
            onChange={(e) => setIsPremium(e.target.checked)}
          />
          Premium question
        </label>

        <div className="border rounded-xl p-4 space-y-3">
          <h2 className="font-bold">Record answer audio</h2>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={startRecording}
              className="border px-4 py-2 rounded"
            >
              Start recording
            </button>

            <button
              type="button"
              onClick={stopRecording}
              className="border px-4 py-2 rounded"
            >
              Stop recording
            </button>
          </div>

          {audioPreviewUrl && <audio controls src={audioPreviewUrl} />}
        </div>

        <button className="bg-black text-white px-6 py-3 rounded">
          Create Question
        </button>
      </form>
    </main>
  );
}