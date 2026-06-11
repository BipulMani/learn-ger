export default function RegisterPage() {
  return (
    <div className="max-w-md mx-auto mt-20">
      <h1 className="text-3xl font-bold mb-6">
        Create Account
      </h1>

      <form className="space-y-4">
        <input
          placeholder="Full Name"
          className="w-full border p-3 rounded"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded"
        />

        <button
          className="w-full bg-black text-white p-3 rounded"
        >
          Register
        </button>
      </form>
    </div>
  );
}