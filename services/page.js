
const services = [
  "Project Management",
  "Task Management",
  "Progress Tracking",
  "Team Collaboration",
  "Analytics Dashboard",
  "Task Organization",
];

export default function Services() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900">
            Our Services
          </h1>

          <p className="text-gray-600 mt-4">
            Tools that help you manage your work efficiently.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12">
          {services.map((service) => (
            <div
              key={service}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-100"
            >
              <h2 className="text-xl font-semibold text-gray-900">
                {service}
              </h2>

              <p className="text-gray-600 mt-3">
                Organize your work and improve your productivity
                with Taskora.
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
