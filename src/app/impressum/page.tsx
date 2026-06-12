export default function ImpressumPage() {
  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-3xl font-bold">Impressum</h1>

      <div className="mt-6 space-y-3 text-gray-600">
        <p>This platform is currently under development.</p>

        <p>
          Full legal information will be provided before public or commercial launch.
        </p>

        <div className="mt-6 rounded-lg border p-4">
          <p><strong>Responsible person:</strong> Your Name</p>
          <p><strong>Email:</strong> support@yourdomain.com</p>
          <p><strong>Address:</strong> To be added before launch</p>
        </div>
      </div>
    </main>
  );
}