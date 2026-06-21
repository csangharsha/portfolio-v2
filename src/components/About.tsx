export default function About() {
  return (
    <section className="py-20 section-secondary">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">Professional Summary</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
              I am an aspiring Cloud and DevOps Engineer with a background in software development and a strong passion for building scalable, reliable, and automated systems. My current focus is on AWS cloud architecture, networking, containerization, Kubernetes, Infrastructure as Code, CI/CD pipelines, and modern DevOps practices.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              I enjoy understanding how systems work behind the scenes and transforming complex infrastructure concepts into practical solutions. I am actively building hands-on projects involving Linux, Docker, Kubernetes, AWS, automation, and cloud-native technologies to strengthen real-world experience and problem-solving skills.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-4">Certifications</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-slate-800 rounded-lg">
                <span className="text-2xl">📄</span>
                <span className="font-semibold">Windows 11 for IT Support: Troubleshooting Basics</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-slate-800 rounded-lg">
                <span className="text-2xl">📘</span>
                <span className="font-semibold">Information Technology Fundamentals</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-slate-800 rounded-lg">
                <span className="text-2xl">🧾</span>
                <span className="font-semibold">Microsoft 365 Certified: Fundamentals</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
