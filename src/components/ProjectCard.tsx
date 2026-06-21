import Link from 'next/link';

export default function ProjectCard({ project }: { project: { title: string; description: string; technologies: string[]; repo?: string } }) {
  return (
    <article className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-slate-200 dark:border-slate-700 hover:shadow-lg transition relative">
      <h3 className="text-xl font-bold mb-2">{project.title}</h3>
      <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm">{project.description}</p>

      <div className="relative">
        <div className="overflow-x-auto flex gap-2 mb-4 flex-nowrap px-1 pr-4 max-w-full">
          {project.technologies.map((t) => (
            <span key={t} className="px-2 py-0.5 bg-transparent border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-sm text-xs font-medium flex-shrink-0 whitespace-nowrap">
              {t}
            </span>
          ))}
        </div>

        <span className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-r from-transparent to-white dark:to-slate-900"></span>
      </div>

      <div className="flex items-center justify-between">
        <Link href={project.repo || '#'} className="text-blue-600 hover:underline text-sm" target="_blank" rel="noreferrer">
          View repo
        </Link>
        <Link href="/projects" className="text-slate-500 dark:text-slate-400 text-sm">Read case study →</Link>
      </div>
    </article>
  );
}
