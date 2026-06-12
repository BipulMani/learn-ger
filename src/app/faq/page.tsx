export default function FAQPage() {
  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-3xl font-bold">Frequently Asked Questions</h1>

      <div className="mt-8 space-y-6">
        <section>
          <h2 className="font-semibold">What levels are available?</h2>
          <p className="mt-1 text-gray-600">We support German learning from A1 to B2.</p>
        </section>

        <section>
          <h2 className="font-semibold">Who is this platform for?</h2>
          <p className="mt-1 text-gray-600">
            It is mainly for Nepali learners preparing to study, work, or live in German-speaking countries.
          </p>
        </section>

        <section>
          <h2 className="font-semibold">Are premium tests available?</h2>
          <p className="mt-1 text-gray-600">
            Not yet. Premium tests and subscriptions will be added later.
          </p>
        </section>
      </div>
    </main>
  );
}