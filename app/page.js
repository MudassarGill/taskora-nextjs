
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
          Welcome to Taskora
        </h1>

        <p className="mt-5 text-lg text-gray-600">
          Manage your projects and tasks in one place.
        </p>

        <button className="mt-8 bg-blue-600 text-white px-7 py-3 rounded-lg hover:bg-blue-700 transition">
          Get Started
        </button>
      </div>
    </main>
  );
}
