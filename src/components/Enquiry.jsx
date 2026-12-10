import { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2, Mail, MapPin, Phone, AlertCircle } from 'lucide-react';
import { site } from '../data/site';
import { WhatsAppIcon, whatsappUrl } from './WhatsApp';
import { getLenis, scrollToTarget } from '../motion/engine';
import { url } from '../lib/base';

const projectTypes = ['Residential', 'Commercial', 'Office', 'Architecture', 'Other'];
const budgets = ['Under ₹25 lakh', '₹25 – 50 lakh', '₹50 lakh – 1 crore', '₹1 – 2 crore', 'Above ₹2 crore', 'Not sure yet'];

const initial = {
  name: '',
  phone: '',
  email: '',
  projectType: '',
  location: '',
  area: '',
  budget: '',
  date: '',
  message: '',
  website: '', // honeypot
};

const tomorrow = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
};

export function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  const digits = v.phone.replace(/[\s()+-]/g, '');
  if (!v.phone.trim()) e.phone = 'Please enter your phone number.';
  else if (!/^\+?[\d\s()-]+$/.test(v.phone.trim()) || digits.length < 10 || digits.length > 15)
    e.phone = 'Enter a valid phone number (10–15 digits, country code optional).';
  if (!v.email.trim()) e.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address.';
  if (!v.projectType) e.projectType = 'Please choose a project type.';
  if (v.location.trim().length < 2) e.location = 'Where is the property?';
  if (v.area && !/^\d[\d,.]*$/.test(v.area.trim())) e.area = 'Use numbers only (square feet).';
  if (v.date && v.date < tomorrow()) e.date = 'Choose a date from tomorrow onwards.';
  if (v.message.length > 2000) e.message = 'Please keep this under 2000 characters.';
  return e;
}

function Field({ id, label, required, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label} {required ? <span className="text-clay" aria-hidden="true">*</span> : <span className="font-normal text-stone">(optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-[0.8rem] text-[#b4472f]">
          <AlertCircle className="size-3.5" aria-hidden="true" /> {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.78rem] text-stone">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export default function Enquiry() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [serverMsg, setServerMsg] = useState('');
  const startedAt = useRef(Date.now());
  const formRef = useRef(null);

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(values));
  };

  const a11y = (k, hint) => ({
    id: k,
    name: k,
    value: values[k],
    onChange: set(k),
    onBlur: blur(k),
    'aria-invalid': errors[k] && touched[k] ? 'true' : undefined,
    'aria-describedby': errors[k] && touched[k] ? `${k}-error` : hint ? `${k}-hint` : undefined,
  });

  async function onSubmit(e) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched(Object.fromEntries(Object.keys(initial).map((k) => [k, true])));
    if (Object.keys(errs).length) {
      const first = Object.keys(initial).find((k) => errs[k]);
      const el = formRef.current?.querySelector(`#${first}`);
      el?.focus({ preventScroll: true });
      const lenis = getLenis();
      if (lenis && el) lenis.scrollTo(el, { offset: -window.innerHeight / 3 });
      else el?.scrollIntoView({ block: 'center' });
      return;
    }
    setStatus('sending');
    setServerMsg('');
    try {
      const res = await fetch(site.enquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, elapsed: Date.now() - startedAt.current, page: window.location.href }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok === false) throw new Error(data.message || 'Something went wrong.');
      setStatus('success');
      setValues(initial);
      setTouched({});
      requestAnimationFrame(() => scrollToTarget('#contact'));
    } catch (err) {
      setServerMsg(err.message);
      setStatus('error');
    }
  }

  const show = (k) => (touched[k] ? errors[k] : undefined);
  const wa = whatsappUrl();

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 sm:py-32">
      <div className="container-x">
        <div className="grid overflow-hidden rounded-[2rem] border border-line bg-shell lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left: pitch + direct contact */}
          <div className="relative flex flex-col bg-sand p-7 sm:p-10 lg:p-12" data-reveal>
            <p className="eyebrow">Free consultation</p>
            <h2 id="contact-title" data-split className="mt-5 text-[clamp(2.1rem,4vw,3.3rem)] font-light leading-[1.04]">
              Let's create a space you'll love.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-charcoal/80">
              Have a project in mind? Tell us about your vision. Our design team will connect with you to discuss your
              requirements and offer a personalised consultation — free, and with no obligation.
            </p>

            <ol className="mt-9 space-y-4 text-[0.92rem]">
              {['We review your brief within one working day', 'A designer calls to understand your needs', 'You receive a consultation & indicative quote'].map(
                (t, i) => (
                  <li key={t} className="flex items-start gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-[0.72rem] font-semibold text-paper">{i + 1}</span>
                    <span className="pt-0.5 text-charcoal">{t}</span>
                  </li>
                ),
              )}
            </ol>

            <div className="mt-10 grid gap-3 border-t border-ink/10 pt-8 lg:mt-auto">
              <a href={site.phoneHref} className="group flex items-center gap-3 text-charcoal hover:text-ink">
                <span className="grid size-10 place-items-center rounded-full bg-paper"><Phone className="size-4" aria-hidden="true" /></span>
                <span><span className="block text-xs text-stone">Call the studio</span>{site.phone}</span>
              </a>
              <a href={`mailto:${site.email}`} className="group flex items-center gap-3 text-charcoal hover:text-ink">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper"><Mail className="size-4" aria-hidden="true" /></span>
                <span className="min-w-0"><span className="block text-xs text-stone">Email us</span>{site.email.split('@')[0]}@<wbr />{site.email.split('@')[1]}</span>
              </a>
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-charcoal hover:text-ink">
                  <span className="grid size-10 place-items-center rounded-full bg-[#25d366] text-white"><WhatsAppIcon className="size-4" /></span>
                  <span><span className="block text-xs text-stone">Prefer WhatsApp?</span>Chat with us</span>
                </a>
              )}
              <p className="flex items-center gap-3 text-charcoal">
                <span className="grid size-10 place-items-center rounded-full bg-paper"><MapPin className="size-4" aria-hidden="true" /></span>
                <span><span className="block text-xs text-stone">Studio</span>{site.address}</span>
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="p-7 sm:p-10 lg:p-12">
            {status === 'success' ? (
              <div className="flex h-full flex-col items-start justify-center py-10" role="status" aria-live="polite">
                <span className="grid size-16 place-items-center rounded-full bg-moss/10 text-moss">
                  <CheckCircle2 className="size-8" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-[2rem] font-light leading-tight">Thank you — your enquiry is with us.</h3>
                <p className="mt-4 max-w-md leading-relaxed text-stone">
                  A member of our design team will contact you within one working day to arrange your free consultation. For
                  anything urgent, call us on{' '}
                  <a className="font-semibold text-ink underline underline-offset-4" href={site.phoneHref}>
                    {site.phone}
                  </a>
                  .
                </p>
                <button type="button" onClick={() => { setStatus('idle'); startedAt.current = Date.now(); }} className="btn btn-ghost mt-8 text-ink">
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby="form-note">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Field id="name" label="Full name" required error={show('name')}>
                      <input className="field" type="text" autoComplete="name" required {...a11y('name')} />
                    </Field>
                  </div>
                  <Field id="phone" label="Phone number" required error={show('phone')}>
                    <input className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98xxx xxxxx" required {...a11y('phone')} />
                  </Field>
                  <Field id="email" label="Email address" required error={show('email')}>
                    <input className="field" type="email" autoComplete="email" placeholder="you@example.com" required {...a11y('email')} />
                  </Field>
                  <Field id="projectType" label="Project type" required error={show('projectType')}>
                    <select className="field" required {...a11y('projectType')}>
                      <option value="" disabled>Select a type</option>
                      {projectTypes.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </Field>
                  <Field id="location" label="Property location" required error={show('location')}>
                    <input className="field" type="text" autoComplete="address-level2" placeholder="e.g. Manjeri, Malappuram" required {...a11y('location')} />
                  </Field>
                  <Field id="area" label="Approx. project area" error={show('area')} hint="In square feet">
                    <input className="field" type="text" inputMode="numeric" placeholder="e.g. 2,500" {...a11y('area', true)} />
                  </Field>
                  <Field id="budget" label="Estimated budget" error={show('budget')}>
                    <select className="field" {...a11y('budget')}>
                      <option value="">Select a range</option>
                      {budgets.map((b) => <option key={b}>{b}</option>)}
                    </select>
                  </Field>
                  <div className="sm:col-span-2">
                    <Field id="date" label="Preferred consultation date" error={show('date')}>
                      <input className="field" type="date" min={tomorrow()} {...a11y('date')} />
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field id="message" label="Project description / requirements" error={show('message')}>
                      <textarea className="field min-h-32 resize-y" rows={4} placeholder="Tell us about the site, the rooms you need, styles you love…" maxLength={2000} {...a11y('message')} />
                    </Field>
                  </div>

                  {/* Honeypot: hidden from people, tempting for bots */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor="website">Website</label>
                    <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
                  </div>
                </div>

                {status === 'error' && (
                  <div role="alert" className="mt-6 flex gap-3 rounded-2xl border border-[#b4472f]/25 bg-[#b4472f]/5 p-4 text-sm text-[#8a3523]">
                    <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <p>
                      We couldn't send your enquiry{serverMsg ? ` (${serverMsg})` : ''}. Please try again, or call{' '}
                      <a href={site.phoneHref} className="font-semibold underline">{site.phone}</a> /{' '}
                      <a href={`mailto:${site.email}`} className="font-semibold underline">email us</a>.
                    </p>
                  </div>
                )}

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p id="form-note" className="max-w-xs text-xs leading-relaxed text-stone">
                    Fields marked <span className="text-clay">*</span> are required. We use your details only to respond to this
                    enquiry. See our <a href={url('privacy-policy')} className="underline underline-offset-2">privacy policy</a>.
                  </p>
                  <button type="submit" className="btn btn-dark w-full shrink-0 sm:w-auto" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
                      </>
                    ) : (
                      <>
                        Request My Free Consultation <ArrowRight className="size-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
