import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <section className="text-center py-24 px-6">
          <h1 className="text-6xl font-bold mb-6">
            Learn German from Nepal
          </h1>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master German from A1 to B2 with exercises,
            mock exams, professional communication
            training and instructor feedback.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <a
              href="/register"
              className="bg-black text-white px-6 py-3 rounded-lg"
            >
              Start Learning
            </a>

            <a
              href="/login"
              className="border px-6 py-3 rounded-lg"
            >
              Login
            </a>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-6 p-10">
          <div className="border rounded-xl p-6">
            <h2 className="font-bold text-xl mb-2">
              A1–B2 Courses
            </h2>

            <p>
              Structured lessons for every level.
            </p>
          </div>

          <div className="border rounded-xl p-6">
            <h2 className="font-bold text-xl mb-2">
              Practice Tests
            </h2>

            <p>
              Real exam-style questions.
            </p>
          </div>

          <div className="border rounded-xl p-6">
            <h2 className="font-bold text-xl mb-2">
              Instructor Support
            </h2>

            <p>
              Learn from experienced teachers.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}