
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-white">

      {/* Hero Section */}
      <section className="min-h-[600px] flex items-center bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <span className="text-blue-600 font-semibold">
              Welcome to Taskora
            </span>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mt-4 leading-tight">
              Manage Your Work.
              <span className="text-blue-600"> Achieve More.</span>
            </h1>

            <p className="text-gray-600 text-lg mt-6 leading-8">
              Organize your projects, manage daily tasks, and
              track your progress with one simple platform.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/login"
                className="bg-blue-600 text-white px-7 py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Get Started
              </Link>

              <Link
                href="/services"
                className="border border-gray-300 text-gray-800 px-7 py-3 rounded-lg hover:bg-gray-100 transition"
              >
                Explore Features
              </Link>
            </div>
          </div>

          {/* Hero Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900">
              Your Workspace
            </h2>

            <p className="text-gray-500 mt-2">
              Everything organized in one place.
            </p>

            <div className="mt-8 space-y-5">
              <div className="bg-blue-50 p-5 rounded-xl">
                <p className="text-gray-600">Total Projects</p>
                <h3 className="text-3xl font-bold text-blue-600 mt-2">
                  12
                </h3>
              </div>

              <div className="bg-green-50 p-5 rounded-xl">
                <p className="text-gray-600">Completed Tasks</p>
                <h3 className="text-3xl font-bold text-green-600 mt-2">
                  48
                </h3>
              </div>

              <div className="bg-purple-50 p-5 rounded-xl">
                <p className="text-gray-600">Team Members</p>
                <h3 className="text-3xl font-bold text-purple-600 mt-2">
                  06
                </h3>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Everything You Need
          </h2>

          <p className="text-gray-600 mt-4">
            Simple tools to make your work easier.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {[
            {
              title: "Project Management",
              description: "Create and organize all your projects easily.",
            },
            {
              title: "Task Tracking",
              description: "Keep track of your daily tasks and progress.",
            },
            {
              title: "Team Collaboration",
              description: "Work together and manage your team efficiently.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="p-8 rounded-xl border border-gray-200 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-bold text-gray-900">
                {feature.title}
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
