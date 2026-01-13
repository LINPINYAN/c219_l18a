// src/components/FAQ.jsx
import { useState } from 'react';

const items = [
  { q: 'How do I register my interest?', a: 'Go to the Register page, fill in your details, select a diploma and optional module, then submit.' },
  { q: 'Can I change my submission later?', a: 'Yes—submit another form with updated details. We’ll use your latest submission.' },
  { q: 'What happens after I submit?', a: 'You’ll receive a confirmation on-screen. Our admissions team will contact you via email.' },
];

function AccordionItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card" style={{ padding: 16 }}>
      <button
        className="secondary"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={q}
        style={{ width: '100%', textAlign: 'left' }}
      >
        {open ? '▾' : '▸'} {q}
      </button>
      {open && <p id={q} style={{ marginTop: 12 }}>{a}</p>}
    </div>
  );
}

export default function FAQ() {
  return (
    <div>
      <h2>Frequently Asked Questions</h2>
      <div className="grid grid-2" style={{ marginTop: 12 }}>
        {items.map((it) => <AccordionItem key={it.q} {...it} />)}
      </div>
    </div>
  );
}