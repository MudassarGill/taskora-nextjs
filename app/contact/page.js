
export default function Contact() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-20">
      <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900">
          Contact Us
        </h1>

        <p className="text-gray-600 mt-3">
          Have a question? Send us a message.
        </p>

        <form className="mt-8 space-y-5">
          <div>
            <label className="block text-gray-700 mb-2">
              Your Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg p-3 text-gray-900"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg p-3 text-gray-900"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">
              Message
            </label>
            <textarea
              rows="5"
              placeholder="Write your message"
              className="w-full border border-gray-300 rounded-lg p-3 text-gray-900"
            />
          </div>

          <button
            type="button"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
}
