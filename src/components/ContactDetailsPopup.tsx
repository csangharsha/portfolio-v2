'use client';

import { useEffect, useRef, useState } from 'react';

export default function ContactDetailsPopup() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (open) {
      // simple focus management
      const prev = document.activeElement as HTMLElement | null;
      panelRef.current?.focus();
      return () => prev?.focus();
    }
  }, [open]);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="px-4 py-2 border rounded-md bg-white dark:bg-slate-800 text-sm"
      >
        Contact details & tips
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />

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
                onClick={() => setOpen(false)}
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
              <button onClick={() => setOpen(false)} className="px-4 py-2 bg-blue-600 text-white rounded-md">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
