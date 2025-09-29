export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
      <p className="text-gray-700 mb-6">
        Have questions or need to book an appointment? Get in touch with us.
      </p>

      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-2 rounded"
          required
        />
        <textarea
          placeholder="Your Message"
          className="w-full border p-2 rounded"
          rows={4}
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Send Message
        </button>
      </form>

      <div className="mt-6">
        <h3 className="font-semibold">📍 Address:</h3>
        <p>123 Health Street, City, Country</p>
        <h3 className="font-semibold mt-2">📞 Phone:</h3>
        <p>+92 300 1234567</p>
      </div>
    </div>
  );
}
