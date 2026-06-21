export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['Java', 'Python', 'JavaScript', 'TypeScript', 'Swift', 'Kotlin'],
    },
    {
      title: 'Frameworks & Libraries',
      skills: ['Spring Boot', 'Hibernate', 'Django', 'FastAPI', 'React', 'SwiftUI', 'Jetpack Compose'],
    },
    {
      title: 'Cloud & DevOps',
      skills: ['AWS (EC2, Lambda, S3, SQS, SNS, CloudWatch)', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'CI/CD'],
    },
    {
      title: 'Databases & Storage',
      skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'InfluxDB', 'DynamoDB'],
    },
    {
      title: 'Tools & Practices',
      skills: ['Git', 'Unit Testing', 'Firebase', 'JIRA', 'Grafana', 'Prometheus', 'Requirements Analysis'],
    },
  ];

  return (
    <section className="py-20 section-primary">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-center">Skills & Expertise</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition"
            >
              <h3 className="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium"
                  >
                    {skill}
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
