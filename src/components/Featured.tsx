import Link from 'next/link';

export default function Featured() {
  const projects = [
    {
      title: 'Interactive eLearning Platform (DigimaLabs)',
      description: 'Developed an interactive self-paced eLearning program and LMS features; integrated device data visualization with Grafana and stored telemetry in InfluxDB and AWS S3.',
      technologies: ['Java', 'React', 'InfluxDB', 'Grafana', 'AWS', 'Docker'],
    },
    {
      title: 'Health Insurance Marketplace (College Project)',
      description: 'Built a digital Health Insurance Marketplace with microservices (Spring Boot) and a Next.js frontend; handled deployment with Docker/Nginx and used MongoDB as a backend.',
      technologies: ['Spring Boot', 'Next.js', 'MongoDB', 'Docker', 'Nginx'],
    },
    {
      title: 'Trade Thrust App (Cross-Platform)',
      description: 'Implemented a survey mobile app with native iOS/Android clients and a shared Java backend; added secure auth, real-time submissions and visualization dashboards.',
      technologies: ['Swift', 'Kotlin', 'Spring Boot', 'Firebase', 'Docker'],
    },
  ];

  return (
    <section className="py-20 section-primary">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-bold">Featured Projects</h2>
          <Link href="/projects" className="text-blue-500 hover:text-blue-600 font-semibold">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition hover:shadow-lg"
            >
              <h3 className="text-xl font-bold mb-3">{project.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
