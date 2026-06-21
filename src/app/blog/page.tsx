import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog - Cloud Engineering Insights',
  description: 'Articles and tutorials on cloud architecture, DevOps, and cloud migrations',
};

export default function Blog() {
  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">Blog</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-12">
          Technical insights, tutorials, and lessons learned from building cloud infrastructure
          and transitioning into cloud engineering.
        </p>
        {/* Blog posts will be rendered here */}
        <div className="text-center py-12 text-slate-500">
          Blog posts coming soon...
        </div>
      </div>
    </div>
  );
}
