import { ArrowLeft } from 'lucide-react';
import { site } from '../data/site';
import { url } from '../lib/base';

// NOTE: starter wording — have it reviewed for the studio before launch.
const pages = {
  '/privacy-policy': {
    title: 'Privacy Policy',
    sections: [
      ['What we collect', 'When you send an enquiry we collect the details you enter: your name, phone number, email address, project type, property location, approximate area, budget range, preferred consultation date and project description.'],
      ['How we use it', 'We use these details only to respond to your enquiry, arrange a consultation and prepare a quotation. We do not sell or rent your personal information, and we do not use it for unrelated marketing without your consent.'],
      ['Storage & retention', 'Enquiries are delivered to our studio email and kept in a secure record on our web host. We keep enquiry details only as long as needed to handle your request and any resulting project, and then delete them.'],
      ['Third parties', 'If you choose to contact us on WhatsApp, Facebook or another platform, that platform’s own privacy policy applies to those conversations.'],
      ['Your rights', `You may ask us to access, correct or delete your personal information at any time by emailing ${site.email}.`],
    ],
  },
  '/terms': {
    title: 'Terms & Conditions',
    sections: [
      ['Use of this website', 'This website presents the work and services of Kaleido Architects for general information. Content may change without notice.'],
      ['Intellectual property', 'All photographs, drawings, text and design on this site belong to Kaleido Architects or its clients and may not be reproduced without written permission.'],
      ['Consultations & quotes', 'A free consultation or indicative quote is not a binding offer. Scope, fees and timelines are confirmed only in a signed agreement.'],
      ['Liability', 'We take care to keep this information accurate but make no warranty that it is complete or current, and accept no liability for decisions made on it alone.'],
      ['Contact', `Questions about these terms: ${site.email} or ${site.phone}.`],
    ],
  },
};

export function isLegalPath(path) {
  return Boolean(pages[path.replace(/\/$/, '') || '/']);
}

export default function LegalPage({ path }) {
  const page = pages[path.replace(/\/$/, '')];
  return (
    <main className="container-x max-w-3xl pb-24 pt-36">
      <a href={url()} className="inline-flex items-center gap-2 text-sm text-stone hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden="true" /> Back to home
      </a>
      <h1 className="mt-8 text-[clamp(2.4rem,5vw,3.6rem)] font-light">{page.title}</h1>
      <p className="mt-3 text-sm text-stone">Kaleido Architects, {site.address}</p>
      <div className="mt-12 space-y-10">
        {page.sections.map(([h, t]) => (
          <section key={h}>
            <h2 className="text-2xl font-normal">{h}</h2>
            <p className="mt-3 leading-relaxed text-stone">{t}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
