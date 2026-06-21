export default function Contact() {
  return (
    <section className="py-20 section-secondary">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-4 text-center">Let us Connect</h2>
          <p className="text-slate-600 dark:text-slate-400 text-center mb-2">
            Interested in discussing cloud engineering, infrastructure, or DevOps solutions? I would love to hear from you.
          </p>

          <div className="text-center text-sm text-slate-600 dark:text-slate-400 mb-8">
            <div>Greater Sydney Area</div>
            <div>
              <a href="mailto:sangharsha.chaulagain@gmail.com" className="underline hover:text-blue-600">sangharsha.chaulagain@gmail.com</a> • <a href="https://www.linkedin.com/in/s-chaulagain" target="_blank" rel="noreferrer" className="underline hover:text-blue-600">LinkedIn</a>
            </div>
          </div>

        <form className="bg-white dark:bg-slate-900 p-8 rounded-lg border border-slate-200 dark:border-slate-700">
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">Name</label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">Email</label>
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">Message</label>
            <textarea
              placeholder="Tell me about your project..."
              rows={5}
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
