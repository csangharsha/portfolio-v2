import ProjectsList from '@/components/ProjectsList';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects - Cloud Engineer Portfolio',
  description: 'Featured cloud infrastructure and DevOps projects',
};

export default function ProjectsPage() {
  return (
    <main className="py-20 section-primary min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-4xl font-bold">Projects</h1>
          <p className="text-slate-600 dark:text-slate-400">Selected work, case studies and demos.</p>
        </div>

        <ProjectsList />
      </div>
    </main>
  );
}
