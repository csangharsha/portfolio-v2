'use client';

import { useEffect, useRef, useState } from 'react';

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [openDetails, setOpenDetails] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpenDetails(false);
    }
    if (openDetails) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openDetails]);

  useEffect(() => {
    if (openDetails) {
      const prev = document.activeElement as HTMLElement | null;
      panelRef.current?.focus();
      return () => prev?.focus();
    }
  }, [openDetails]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget as HTMLFormElement);
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim();
    const message = String(form.get('message') || '').trim();

    const to = 'sangharsha.chaulagain@gmail.com';
    const subject = `Portfolio contact from ${name || 'visitor'}`;
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${encodeURIComponent(message)}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${body}`;

    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="max-w-xl">
        <div className="grid grid-cols-1 gap-4">
          <label className="flex flex-col">
            <span className="text-sm font-medium mb-1">Name</span>
            <input name="name" required className="px-3 py-2 border rounded-md focus:outline-none" />
          </label>

          <label className="flex flex-col">
            <span className="text-sm font-medium mb-1">Email</span>
            <input name="email" type="email" required className="px-3 py-2 border rounded-md focus:outline-none" />
          </label>

          <label className="flex flex-col">
            <span className="text-sm font-medium mb-1">Message</span>
            <textarea name="message" rows={6} required className="px-3 py-2 border rounded-md focus:outline-none" />
          </label>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md">Send message</button>
              {sent && <span className="text-sm text-green-600">Opening your mail client...</span>}
            </div>

            <div className="flex items-center">
              <button type="button" onClick={() => setOpenDetails(true)} className="px-4 py-2 border rounded-md bg-white dark:bg-slate-800 text-sm">
                Contact details &amp; tips
              </button>
            </div>
          </div>
        </div>
      </form>

      {openDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpenDetails(false)} />

          <div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            className="relative bg-white dark:bg-slate-900 rounded-lg shadow-lg max-w-lg w-full p-6 m-4 outline-none"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold">Contact details</h3>
              <button
                aria-label="Close"
                onClick={() => setOpenDetails(false)}
                className="text-slate-500 hover:text-slate-700 dark:text-slate-400"
              >
                ×
              </button>
            </div>

            <div className="text-sm text-slate-700 dark:text-slate-300 space-y-3">
              <p><strong>Email:</strong> sangharsha.chaulagain@gmail.com</p>
              <p><strong>Location:</strong> Sydney NSW</p>
              <p>
                <strong>LinkedIn:</strong>{' '}
                <a className="text-blue-600" href="https://www.linkedin.com/in/s-chaulagain">in/s-chaulagain</a>
              </p>

              <div>
                <h4 className="font-semibold">Tips</h4>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Include a short summary of your project or question.</li>
                  <li>Mention timelines and desired outcomes.</li>
                  <li>Attach links to repo or designs when available.</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button onClick={() => setOpenDetails(false)} className="px-4 py-2 bg-blue-600 text-white rounded-md">Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
