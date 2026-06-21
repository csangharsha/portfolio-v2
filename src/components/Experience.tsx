export default function Experience() {
  const experiences = [
    {
      company: 'GBST',
      role: 'Desktop Support Analyst',
      dates: 'Dec 2025 — Present',
      summary: 'Delivered first and second-level technical support for desktops, laptops, and mobile devices; managed IT service requests and asset lifecycle.',
      highlights: [
        'Provided hardware/software/network support and used ITSM tools for issue tracking',
        'Managed asset lifecycle and configured new user setups',
        'Used remote assistance tools for diagnosis and resolution',
      ],
    },
    {
      company: 'ktmbees',
      role: 'Product Architect Consultant',
      dates: 'Dec 2020 — Present',
      summary: 'Led end-to-end product architecture for web and digital applications, designing cloud-native and API-first systems.',
      highlights: [
        'Designed modular architectures and defined MVP scopes',
        'Collaborated with founders and development teams to prioritize features',
        'Reviewed architectures to improve deployment efficiency',
      ],
    },
    {
      company: 'DigimaLabs',
      role: 'Software Engineer',
      dates: 'Aug 2024 — Dec 2025',
      summary: 'Designed, developed, and maintained scalable software systems and cloud-native applications on AWS.',
      highlights: [
        'Developed LMS features and self-paced eLearning workflows',
        'Integrated InfluxDB and Grafana for telemetry visualization and backed up data to AWS S3',
        'Worked with Java, Spring Boot, React, Docker and AWS services',
      ],
    },
    {
      company: 'Fusemachines',
      role: 'Software Engineer - Level III',
      dates: 'Sep 2020 — Nov 2022',
      summary: 'Worked on client-facing applications, system integrations, and feature development across multiple products.',
      highlights: [
        'Collaborated on requirement specifications and design documents',
        'Provided technical guidance to junior team members',
        'Environment: Java, TypeScript, NodeJS, React, GraphQL, MongoDB, AWS',
      ],
    },
    {
      company: 'ITGlance Pvt. Ltd.',
      role: 'Software Developer',
      dates: 'Jun 2018 — Dec 2019',
      summary: 'Implemented and maintained workflows in an enterprise Project and Construction Management System.',
      highlights: [
        'Upgraded systems and used Liquibase for DB schema management',
        'Monitored app performance and mentored junior developers',
        'Environment: Java, Spring Boot, Hibernate, React, MySQL, MongoDB',
      ],
    },
    {
      company: 'Smart Data Solutions',
      role: 'Java Developer',
      dates: 'Oct 2017 — Jun 2018',
      summary: 'Implemented web interfaces and healthcare claim processing workflows.',
      highlights: [
        'Translated business requirements into application code and improved claim processing systems',
        'Environment: Java/J2EE, MySQL, GIT',
      ],
    },
    {
      company: 'Que Pay Private Ltd. (QPay)',
      role: 'Android Developer',
      dates: 'Jun 2016 — May 2017',
      summary: 'Designed and developed Android applications for digital payment solutions, focusing on performance and reliability.',
      highlights: [
        'Implemented advanced Android features and conducted unit testing',
        'Collaborated with cross-functional teams to deliver product features',
      ],
    },
    {
      company: 'K.System Pvt. Ltd.',
      role: 'Software Developer',
      dates: 'Oct 2014 — Feb 2016',
      summary: 'Developed Android modules and contributed to BI front-end development.',
      highlights: [
        'Worked on Android and iOS modules and front-end BI using jQuery/Kendo UI',
      ],
    },
    {
      company: 'Nepal Telecom',
      role: 'Intern',
      dates: 'Dec 2011 — Jan 2012',
      summary: 'Gained foundational exposure to telecommunications systems through observation and training.',
      highlights: [
        'Trained in GSM and CDMA operations',
      ],
    },
  ];

  return (
    <section className="py-20 section-secondary">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-bold">Experience</h2>
        </div>

        <div className="space-y-6">
          {experiences.map((exp) => (
            <div
              key={exp.company}
              className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="text-xl font-bold">{exp.role}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{exp.company}</p>
                </div>
                <div className="text-sm text-slate-500 dark:text-slate-300">{exp.dates}</div>
              </div>
              <p className="text-slate-700 dark:text-slate-300 mb-3">{exp.summary}</p>
              <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-1">
                {exp.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
