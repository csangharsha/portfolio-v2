import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ThemeProvider } from '@/components/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Cloud Engineer Portfolio',
  description: 'Software Engineer transitioning to Cloud Architecture - showcasing cloud infrastructure, DevOps, and Kubernetes expertise.',
  keywords: ['Cloud Engineer', 'AWS', 'Kubernetes', 'DevOps', 'Terraform', 'Portfolio'],
  openGraph: {
    title: 'Cloud Engineer Portfolio',
    description: 'Showcase of cloud engineering projects and infrastructure expertise',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Header />
          <main className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
