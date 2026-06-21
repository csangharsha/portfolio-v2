import Link from 'next/link';
import { LinkedInIcon, MailIcon, GitHubIcon, GlobeIcon } from '@/components/Icons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="min-w-0">
            <h3 className="font-bold text-lg mb-4">Cloud Engineer</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Building scalable cloud infrastructure and DevOps solutions.
            </p>
          </div>

          <div className="min-w-0">
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 transition">Home</Link></li>
              <li><Link href="/projects" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 transition">Projects</Link></li>
              <li><Link href="/blog" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 transition">Blog</Link></li>
              <li><Link href="/contact" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 transition">Contact</Link></li>
            </ul>
          </div>

          <div className="min-w-0">
            <h4 className="font-semibold mb-4">Social</h4>
            <div className="flex flex-wrap items-center gap-3">
              <a href="mailto:sangharsha.chaulagain@gmail.com" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 transition inline-flex items-center justify-center rounded-full p-2 bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700" aria-label="Email">
                <MailIcon />
              </a>
              <a href="https://www.linkedin.com/in/s-chaulagain" target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 transition inline-flex items-center justify-center rounded-full p-2 bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
              <a href="https://github.com/csangharsha" target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 transition inline-flex items-center justify-center rounded-full p-2 bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700" aria-label="GitHub">
                <GitHubIcon />
              </a>
              <a href="https://csangharsha.github.io" target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 transition inline-flex items-center justify-center rounded-full p-2 bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700" aria-label="Website">
                <GlobeIcon />
              </a>
            </div>
          </div>

          <div className="min-w-0">
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 transition">Resume</a></li>
              <li><a href="#" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 transition">Certifications</a></li>
              <li><a href="#" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 transition">Case Studies</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-8">
          <p className="text-center text-slate-600 dark:text-slate-400 text-sm">
            © {currentYear} Cloud Engineer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
