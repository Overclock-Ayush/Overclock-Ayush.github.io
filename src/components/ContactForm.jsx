import { useState } from 'react';
import { Loader2, Send } from 'lucide-react';
import { WEB3FORMS_ACCESS_KEY } from '../config.js';
import { personal } from '../data/profile.js';

const initialForm = { name: '', email: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!WEB3FORMS_ACCESS_KEY) {
      // No form endpoint configured yet — fall back to a mailto link so the
      // form never silently "succeeds" without actually delivering anything.
      const subject = encodeURIComponent(`Portfolio contact from ${form.name || 'website visitor'}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus('loading');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: form.name,
          email: form.email,
          message: form.message,
          subject: `Portfolio contact from ${form.name || 'website visitor'}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setForm(initialForm);
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card-surface p-6 sm:p-7" noValidate>
      {!WEB3FORMS_ACCESS_KEY && (
        <p className="mb-5 rounded-lg border border-amber/30 bg-amber/10 px-3.5 py-2.5 font-mono text-[11.5px] leading-relaxed text-amber-deep dark:text-amber">
          This form currently opens your email client. Add a Web3Forms access key in{' '}
          <code>src/config.js</code> to send messages directly.
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-ink-600 dark:text-paper-300">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full rounded-lg border border-ink-200 bg-white px-3.5 py-2.5 text-sm text-ink-900
              placeholder:text-ink-400 focus:border-amber-deep dark:border-ink-600 dark:bg-ink-700/50 dark:text-paper-50 dark:placeholder:text-paper-500 dark:focus:border-amber"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-ink-600 dark:text-paper-300">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-ink-200 bg-white px-3.5 py-2.5 text-sm text-ink-900
              placeholder:text-ink-400 focus:border-amber-deep dark:border-ink-600 dark:bg-ink-700/50 dark:text-paper-50 dark:placeholder:text-paper-500 dark:focus:border-amber"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-ink-600 dark:text-paper-300">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="What would you like to talk about?"
          className="w-full resize-none rounded-lg border border-ink-200 bg-white px-3.5 py-2.5 text-sm text-ink-900
            placeholder:text-ink-400 focus:border-amber-deep dark:border-ink-600 dark:bg-ink-700/50 dark:text-paper-50 dark:placeholder:text-paper-500 dark:focus:border-amber"
        />
      </div>

      <button type="submit" disabled={status === 'loading'} className="btn-primary mt-5 w-full sm:w-auto">
        {status === 'loading' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        Send Message
      </button>

      {status === 'success' && (
        <p className="mt-3 font-mono text-[12.5px] text-emerald-600 dark:text-emerald-400">
          Message sent — thanks for reaching out. I&rsquo;ll get back to you soon.
        </p>
      )}
      {status === 'error' && (
        <p className="mt-3 font-mono text-[12.5px] text-red-500">
          Something went wrong sending that. Please email me directly at {personal.email}.
        </p>
      )}
    </form>
  );
}
