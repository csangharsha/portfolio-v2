export default function Hero() {
  return (
    <section className="min-h-screen section-primary pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="animate-slideInLeft">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Sangharsha Chaulagain —{' '}
              <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                Cloud Engineer
              </span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-6">
              Aspiring Cloud and DevOps Engineer with a software development background.
              Focused on AWS cloud architecture, containerization, Kubernetes, Infrastructure as Code, CI/CD pipelines, and automation.
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Greater Sydney Area • <a href="mailto:sangharsha.chaulagain@gmail.com" className="underline hover:text-blue-600">sangharsha.chaulagain@gmail.com</a> • <a href="https://www.linkedin.com/in/s-chaulagain" target="_blank" rel="noreferrer" className="underline hover:text-blue-600">LinkedIn</a></p>
            <div className="flex gap-4">
              <a href="/contact" className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition font-semibold">
                Get in Touch
              </a>
              <a href="/projects" className="px-8 py-3 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition font-semibold">
                View Projects
              </a>
            </div>
          </div>

          <div className="animate-slideUp flex justify-center items-center">
            {/* Light theme container: image fills area and shows top */}
            <div className="w-[28rem] h-[28rem] rounded-lg overflow-hidden bg-slate-100 shadow-lg mx-auto block dark:hidden">
              <img src="/images/profile.jpeg" alt="Profile" className="w-full h-full object-cover object-top filter brightness-75" />
            </div>

            {/* Dark theme container */}
            <div className="w-[28rem] h-[28rem] rounded-lg overflow-hidden bg-slate-800 shadow-lg mx-auto hidden dark:block">
              <img src="/images/profile-dark.png" alt="Profile dark" className="w-full h-full object-cover object-top" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
