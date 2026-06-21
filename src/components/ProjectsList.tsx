'use client';

import { useMemo, useState } from 'react';
import ProjectCard from './ProjectCard';

const PROJECTS = [
  {
    title: 'Interactive eLearning Platform (DigimaLabs)',
    description:
      'Developed an interactive self-paced eLearning program and LMS features; integrated device data visualization with Grafana and stored telemetry in InfluxDB and AWS S3.',
    technologies: ['Java', 'React', 'InfluxDB', 'Grafana', 'AWS', 'Docker'],
    repo: '#',
  },
  {
    title: 'Health Insurance Marketplace',
    description:
      'Built a digital Health Insurance Marketplace with microservices (Spring Boot) and a Next.js frontend; deployed with Docker/Nginx and MongoDB backend.',
    technologies: ['Spring Boot', 'Next.js', 'MongoDB', 'Docker', 'Nginx'],
    repo: '#',
  },
  {
    title: 'Trade Thrust App (Cross-Platform)',
    description:
      'Survey mobile app with native iOS/Android clients and a shared Java backend; secure auth, real-time submissions and dashboards.',
    technologies: ['Swift', 'Kotlin', 'Spring Boot', 'Firebase', 'Docker'],
    repo: '#',
  },
  {
    title: 'Kubernetes Microservices Platform',
    description:
      'Designed and deployed a multi-environment Kubernetes platform with EKS, Helm charts and auto-scaling for stateless microservices.',
    technologies: ['Kubernetes', 'Helm', 'EKS', 'Docker'],
    repo: '#',
  },
  {
    title: 'Infrastructure as Code Suite',
    description:
      'Built reusable Terraform modules and CI workflows to provision multi-account AWS infrastructure with secure state management.',
    technologies: ['Terraform', 'AWS', 'GitHub Actions', 'Terragrunt'],
    repo: '#',
  },
  {
    title: 'Serverless Data Ingestion Pipeline',
    description:
      'Implemented a serverless pipeline using AWS Lambda, Kinesis and S3 to ingest, process and store telemetry at scale with built-in retries and monitoring.',
    technologies: ['AWS Lambda', 'Kinesis', 'S3', 'CloudWatch'],
    repo: '#',
  },
  {
    title: 'Multi-region High-Availability Architecture',
    description:
      'Architected a multi-region deployment for low-latency failover using Route 53, global load balancing and replicated data stores.',
    technologies: ['AWS Route 53', 'ALB', 'RDS', 'CloudFront'],
    repo: '#',
  },
  {
    title: 'Observability & Cost Optimization',
    description:
      'Integrated Prometheus, Grafana and ELK for metrics/logging, and implemented cost monitoring with budgets and automated right-sizing.',
    technologies: ['Prometheus', 'Grafana', 'ELK', 'AWS Cost Explorer'],
    repo: '#',
  },
];

export default function ProjectsList() {
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState<string | null>(null);

  const tags = useMemo(() => {
    const s = new Set<string>();
    PROJECTS.forEach((p) => p.technologies.forEach((t) => s.add(t)));
    return Array.from(s).sort();
  }, []);

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchesQuery =
        query.trim() === '' || p.title.toLowerCase().includes(query.toLowerCase()) || p.description.toLowerCase().includes(query.toLowerCase());
      const matchesTag = !tag || p.technologies.includes(tag);
      return matchesQuery && matchesTag;
    });
  }, [query, tag]);

  return (
    <section>
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="min-w-0">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full md:w-64 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 focus:outline-none"
            />
          </div>

          <div className="relative flex-1 min-w-0">
            <div className="overflow-x-auto flex gap-2 flex-nowrap px-1 pr-4">
              <button
                onClick={() => setTag(null)}
                className={`px-3 py-0.5 rounded-sm border flex-shrink-0 whitespace-nowrap ${!tag ? 'bg-blue-600 text-white border-blue-600' : 'bg-transparent border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'}`}
              >
                All
              </button>
              {tags.map((t) => (
                <button
                  key={t}
                  onClick={() => setTag(t)}
                  className={`px-3 py-0.5 rounded-sm border flex-shrink-0 whitespace-nowrap ${tag === t ? 'bg-blue-600 text-white border-blue-600' : 'bg-transparent border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'}`}
                >
                  {t}
                </button>
              ))}
            </div>

            <span className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-r from-transparent to-white dark:to-slate-900"></span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-8 text-slate-600 dark:text-slate-400">No projects match your search.</p>
      )}
    </section>
  );
}
