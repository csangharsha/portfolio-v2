import type { Metadata } from 'next';
import ContactForm from '../../components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact - Cloud Engineer Portfolio',
  description: 'Get in touch to discuss cloud engineering opportunities',
};

export default function Contact() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4 text-center">Let us Connect</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-12 text-center">
          Interested in discussing cloud engineering, DevOps, or infrastructure projects?
          I would love to hear from you.
        </p>
        {/* Contact form rendered below (single column) */}
        <div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
