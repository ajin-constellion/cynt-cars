import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

const LAST_UPDATED = '1 December 2026';

const LEGAL_TABS = [
  { to: '/privacy-policy', label: 'Privacy Policy', icon: Lock },
  { to: '/terms', label: 'Terms & Conditions', icon: FileText },
];

const PRIVACY_SECTIONS = [
  {
    id: 'overview',
    title: 'Overview & scope',
    paragraphs: [
      'Mynt Cars Services Private Limited (“Mynt Cars”, “we”, “us”, “our”) respects your privacy. This Privacy Policy explains what personal information we collect through myntcars.com, the Mynt Cars app and our hubs, how we use it, who we share it with and the choices you have.',
      'This policy applies to all Mynt Cars services — buying and selling pre-owned cars, new car enquiries, vehicle checks and inspections, Mynt Capital loans, Mynt Insure policies, challan payments, RC transfer tracking and MyntVerse content. By using our services you agree to the practices described here.',
    ],
  },
  {
    id: 'information-we-collect',
    title: 'Information we collect',
    paragraphs: [
      'We collect only the information we need to deliver our services. Depending on how you interact with Mynt Cars, this may include:',
    ],
    bullets: [
      'Contact details such as your name, mobile number, email address, city and pin code.',
      'Vehicle details such as registration number, VIN, make, model, variant, year, kilometres driven and ownership history.',
      'KYC and financial details for loans and insurance — PAN, Aadhaar reference, income proofs, bank account and credit bureau information, where you apply for a product.',
      'Inspection, service and transaction records, including booking references, payment status, receipts and communications with our team.',
      'Device and usage data such as IP address, browser type, pages viewed and cookies that help us improve the website and keep it secure.',
    ],
  },
  {
    id: 'how-we-use',
    title: 'How we use your information',
    paragraphs: ['We use your personal information for the following purposes:'],
    bullets: [
      'To provide quotes, schedule inspections, test drives and service appointments, and fulfil bookings or orders.',
      'To verify vehicle and ownership details with RTOs, insurers, lenders and authorised data partners for checks, challans, insurance and RC transfer.',
      'To assess loan and insurance eligibility, generate offers, and service your policy or loan account.',
      'To send transactional updates by SMS, email, WhatsApp and phone, and — where you have opted in — offers, price-drop alerts and MyntVerse digests.',
      'To detect fraud, prevent misuse, comply with legal obligations and improve our products, pricing and customer support.',
    ],
  },
  {
    id: 'sharing',
    title: 'Sharing with partners',
    paragraphs: [
      'We do not sell your personal information to third parties. We share it only with service partners who help us deliver what you asked for, and only to the extent needed.',
      'These partners include RTO and government portals, IRDAI-registered insurers, Mynt Capital’s lending partners, credit bureaus, payment gateways, authorised vehicle inspection and scrapping partners, logistics providers and technology vendors who host or support our platform. We require them to protect your data and use it only for the agreed purpose.',
      'We may also disclose information where required by law, court order or a lawful request from a government authority, or to protect the rights, property and safety of Mynt Cars, our customers or the public.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies & analytics',
    paragraphs: [
      'We use essential cookies to keep you signed in and remember your city and preferences, and analytics cookies to understand how visitors use our pages so we can improve them.',
      'You can manage or disable cookies from your browser settings. Blocking essential cookies may affect parts of the website, such as keeping your shortlist or preferences across visits.',
    ],
  },
  {
    id: 'security',
    title: 'How we protect your data',
    paragraphs: [
      'Your data is encrypted in transit using industry-standard TLS and stored on access-controlled servers. We limit access to employees and partners who need it to do their jobs, and we regularly review our security practices.',
      'No method of transmission or storage is completely secure. If you believe your account or data has been compromised, write to us immediately at privacy@myntcars.com and we will investigate.',
    ],
  },
  {
    id: 'retention-rights',
    title: 'Retention & your rights',
    paragraphs: ['We keep personal information only as long as needed for the purposes described above or as required by law. You have the right to:'],
    bullets: [
      'Request access to the personal information we hold about you.',
      'Ask us to correct inaccurate or incomplete details.',
      'Request deletion of your data where we no longer need it — you can write to privacy@myntcars.com anytime.',
      'Withdraw consent for marketing messages by using the unsubscribe link or replying STOP.',
      'Nominate a representative to exercise your rights in the event of death or incapacity, as provided under Indian data protection law.',
    ],
  },
  {
    id: 'grievance',
    title: 'Grievance officer & contact',
    paragraphs: [
      'For privacy questions, data requests or complaints, please contact our Grievance Officer:',
      'Grievance Officer – Privacy, Mynt Cars Services Private Limited, Mynt Tower, 4th Floor, Andheri East, Mumbai, Maharashtra 400069. Email: privacy@myntcars.com. We acknowledge every request within 72 hours and aim to resolve it within 30 days.',
    ],
  },
  {
    id: 'updates',
    title: 'Updates to this policy',
    paragraphs: [
      'We may update this Privacy Policy from time to time to reflect changes in our services or the law. When we make material changes, we will update the “Last updated” date on this page and, where appropriate, notify you by email or SMS.',
      'Continued use of Mynt Cars services after an update means you accept the revised policy.',
    ],
  },
];

const TERMS_SECTIONS = [
  {
    id: 'acceptance',
    title: 'Acceptance of these terms',
    paragraphs: [
      'These Terms & Conditions (“Terms”) govern your use of myntcars.com, the Mynt Cars mobile application and all services offered by Mynt Cars Services Private Limited (“Mynt Cars”, “we”, “us”). By accessing our website, creating an account, booking an inspection, applying for a loan or using any Mynt service, you agree to these Terms.',
      'If you do not agree with any part of these Terms, please do not use our services. In case of a conflict between these Terms and a specific product agreement (such as a loan sanction letter or insurance policy), the specific agreement will prevail for that product.',
    ],
  },
  {
    id: 'eligibility',
    title: 'Eligibility & accounts',
    paragraphs: [
      'You must be at least 18 years old and legally competent to contract under the Indian Contract Act, 1872 to transact on Mynt Cars. Vehicle sellers must be the registered owner or an authorised representative of the owner.',
      'You are responsible for the accuracy of the information you provide and for keeping any account credentials confidential. You agree to notify us immediately of any unauthorised use of your account.',
    ],
  },
  {
    id: 'marketplace',
    title: 'Marketplace services',
    paragraphs: [
      'Mynt Cars operates a marketplace for buying and selling pre-owned cars and for discovering new cars. Unless expressly stated, Mynt Cars acts as a facilitator and, for Mynt Assured cars, as the seller of record.',
      'Prices, offers and availability are indicative until confirmed in a booking or sale agreement. Mynt Assured cars clear a 200-point inspection, come with a 12-month warranty and a 5-day money-back promise as described on the product page, subject to fair-use conditions and the exclusions in the warranty document.',
    ],
  },
  {
    id: 'bookings-payments',
    title: 'Bookings, payments & receipts',
    paragraphs: [
      'When you book a car, inspection, service or other paid service, you agree to pay the applicable charges shown at checkout. Payments are processed by authorised payment gateways; Mynt Cars does not store your full card or UPI credentials.',
      'Booking references, receipts and order confirmations are sent to the mobile number and email you provide. A booking is confirmed only after successful payment or written confirmation from Mynt Cars.',
    ],
  },
  {
    id: 'financing-insurance',
    title: 'Financing & insurance',
    paragraphs: [
      'Loan products shown on Mynt Cars are offered by Mynt Capital and its lending partners and are subject to eligibility, credit assessment and lender approval. Interest rates, processing fees and EMIs shown by the calculator are illustrative estimates and do not constitute a loan offer.',
      'Insurance quotes are provided through IRDAI-registered insurers. Coverage, exclusions, add-ons and claim settlement are governed by the policy wording issued by the insurer. Premiums and IDV are indicative until the policy is issued.',
    ],
  },
  {
    id: 'checks-reports',
    title: 'Vehicle checks, inspections & reports',
    paragraphs: [
      'Vehicle history reports, RTO checks and odometer checks rely on data available from public and partner sources at the time of the request. While we take care to ensure accuracy, reports are informational and may not capture every incident or repair.',
      'Pre-Delivery Inspections (PDI) and 200-point inspections reflect the condition of the vehicle on the date of inspection. A report is not a guarantee against future wear, damage or latent defects.',
    ],
  },
  {
    id: 'challan-government',
    title: 'Challan payments & government services',
    paragraphs: [
      'Mynt Cars facilitates challan checks and payments using state and national e-challan systems. Challan records are provided by government sources and may take up to 24 hours to update after payment.',
      'RC transfer is a statutory process carried out by the jurisdictional RTO. Timelines shown are estimates; final approval, fees and dispatch of the new RC rest on the concerned RTO. Mynt Cars will follow up on your behalf but cannot guarantee an RTO outcome.',
    ],
  },
  {
    id: 'cancellations',
    title: 'Cancellations & refunds',
    paragraphs: [
      'Refunds for inspections, services and car bookings are governed by the cancellation policy shared at the time of booking. Where a paid service cannot be delivered, we will reschedule it or refund the amount to the original payment method.',
      'Approved refunds are usually processed within 5 – 7 working days, depending on your bank. Mynt Assured car returns under the 5-day money-back promise are subject to the vehicle being returned within 300 km of additional running and in the same condition.',
    ],
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    paragraphs: [
      'To the maximum extent permitted by law, Mynt Cars is not liable for indirect, incidental or consequential losses, including loss of profits or data, arising from your use of the website or services.',
      'Our total aggregate liability for any claim relating to a paid service is limited to the amount paid by you for that service. Nothing in these Terms excludes liability that cannot be excluded under applicable law.',
    ],
  },
  {
    id: 'ip-conduct',
    title: 'Intellectual property & acceptable use',
    paragraphs: [
      'All content on Mynt Cars — logos, text, graphics, reports, software and the MyntVerse blog — is owned by or licensed to Mynt Cars and protected by applicable intellectual property laws. You may not copy, scrape, reproduce or commercially exploit it without our prior written consent.',
      'You agree not to misuse our services, including by submitting false vehicle or KYC information, attempting to interfere with our systems, posting unlawful content, or using automated tools to access the website in a way that burdens our infrastructure.',
    ],
  },
  {
    id: 'governing-law',
    title: 'Governing law & disputes',
    paragraphs: [
      'These Terms are governed by the laws of India. Any dispute arising out of or in connection with your use of Mynt Cars shall be subject to the exclusive jurisdiction of the courts at Mumbai, Maharashtra.',
      'Before approaching a court, we encourage you to write to grievances@myntcars.com so we can try to resolve the issue amicably within 48 hours of receiving your complaint.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact us',
    paragraphs: [
      'Mynt Cars Services Private Limited, Mynt Tower, 4th Floor, Andheri East, Mumbai, Maharashtra 400069. CIN: U74999MH2024PTC412345. Email: hello@myntcars.com. Phone: 1800-267-1111 (toll-free, 24×7).',
      'We may revise these Terms from time to time. The “Last updated” date at the top of this page shows when they were last changed.',
    ],
  },
];

const PAGE_CONTENT = {
  privacy: {
    eyebrow: 'Legal · Privacy',
    title: 'Privacy Policy',
    highlight: '',
    description:
      'Your privacy matters. This policy explains what information Mynt Cars Services Private Limited collects, how we use and protect it, and the choices you have.',
    crumb: 'Privacy Policy',
    sections: PRIVACY_SECTIONS,
    icon: Lock,
  },
  terms: {
    eyebrow: 'Legal · Terms of use',
    title: 'Terms &',
    highlight: 'Conditions',
    description:
      'The rules for using Mynt Cars — our marketplace, finance and insurance tools, vehicle checks, challan payments and RC transfer services.',
    crumb: 'Terms & Conditions',
    sections: TERMS_SECTIONS,
    icon: FileText,
  },
};

export default function LegalPage() {
  const { pathname } = useLocation();
  const type = pathname.startsWith('/terms') ? 'terms' : 'privacy';
  const content = PAGE_CONTENT[type];
  const [activeId, setActiveId] = useState(content.sections[0].id);
  const Icon = content.icon;

  useEffect(() => {
    setActiveId(content.sections[0].id);
  }, [type, content.sections]);

  const scrollToSection = (id) => {
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageHero
        eyebrow={content.eyebrow}
        title={content.title}
        highlight={content.highlight}
        description={content.description}
        breadcrumb={[{ label: content.crumb }]}
        aside={
          <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-lime">
              <ShieldCheck className="h-3.5 w-3.5" /> At a glance
            </p>
            <div className="mt-4 space-y-3 text-[12.5px] text-white/80">
              <p>
                <span className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-white/50">Entity</span>
                Mynt Cars Services Private Limited
              </p>
              <p>
                <span className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-white/50">Last updated</span>
                <span className="font-semibold text-lime">{LAST_UPDATED}</span>
              </p>
              <p>
                <span className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-white/50">Questions?</span>
                <a href="mailto:legal@myntcars.com" className="font-semibold text-white hover:text-lime">
                  legal@myntcars.com
                </a>
              </p>
            </div>
          </div>
        }
      />

      {/* Sub navigation */}
      <div className="border-b border-brand-100 bg-white">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <nav aria-label="Legal documents" className="flex gap-2">
            {LEGAL_TABS.map((tab) => {
              const TabIcon = tab.icon;
              const active = tab.to === `/${type === 'terms' ? 'terms' : 'privacy-policy'}`;
              return (
                <Link
                  key={tab.to}
                  to={tab.to}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold transition ${
                    active
                      ? 'bg-brand-300 text-white shadow-pill'
                      : 'bg-brand-25/70 text-brand-400 hover:bg-brand-25 hover:text-brand-300'
                  }`}
                >
                  <TabIcon className="h-4 w-4" />
                  {tab.label}
                </Link>
              );
            })}
          </nav>
          <p className="text-[12px] font-medium text-slate-500">
            Last updated: <span className="font-bold text-brand-900">{LAST_UPDATED}</span>
          </p>
        </div>
      </div>

      <section className="bg-[#F7F7FF] py-10 sm:py-14">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-[0.32fr_0.68fr]">
            {/* TOC */}
            <Reveal>
              <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-sm lg:sticky lg:top-44">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-400">
                  <Icon className="h-4 w-4" /> On this page
                </p>
                <ul className="mt-3 space-y-1">
                  {content.sections.map((section, index) => {
                    const active = activeId === section.id;
                    return (
                      <li key={section.id}>
                        <button
                          type="button"
                          onClick={() => scrollToSection(section.id)}
                          className={`flex w-full items-start gap-2 rounded-xl px-3 py-2 text-left text-[12.5px] font-semibold transition ${
                            active ? 'bg-brand-25 text-brand-400' : 'text-slate-500 hover:bg-brand-25/60 hover:text-brand-400'
                          }`}
                        >
                          <span className="w-5 shrink-0 text-[11px] font-bold text-slate-400">{String(index + 1).padStart(2, '0')}</span>
                          {section.title}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-4 rounded-2xl bg-brand-25/70 p-4">
                  <p className="text-[12px] font-semibold leading-relaxed text-brand-900">
                    Need clarification on anything here? Our legal team is happy to help.
                  </p>
                  <Link to="/contact" className="mt-2.5 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-brand-400 transition hover:text-brand-300">
                    Contact us <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Sections */}
            <div className="space-y-4">
              {content.sections.map((section, index) => (
                <Reveal key={section.id} delay={Math.min(index, 5) * 0.03}>
                  <article id={section.id} className="scroll-mt-32 rounded-3xl border border-brand-100 bg-white p-5 shadow-sm sm:p-7">
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-25 font-display text-[16px] font-bold text-brand-400">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h2 className="font-display text-[30px] font-bold leading-none text-brand-900 sm:text-[34px]">
                        {section.title}
                      </h2>
                    </div>
                    <div className="mt-4 space-y-3 pl-0 sm:pl-12">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph.slice(0, 48)} className="text-[13.5px] leading-[1.75] text-slate-600">
                          {paragraph}
                        </p>
                      ))}
                      {section.bullets && (
                        <ul className="space-y-2.5 rounded-2xl bg-brand-25/50 p-4">
                          {section.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-brand-900">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}

              {/* Footer note */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-brand-900 px-6 py-5 text-white">
                <div>
                  <p className="font-display text-[26px] font-bold leading-none">Questions about this {type === 'terms' ? 'agreement' : 'policy'}?</p>
                  <p className="mt-1 text-[12.5px] text-white/65">Email legal@myntcars.com or reach our team 24×7.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a href="mailto:legal@myntcars.com" className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-[12.5px] font-bold text-brand-900 transition hover:bg-white">
                    <Mail className="h-4 w-4" /> Email legal
                  </a>
                  <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-[12.5px] font-semibold text-white transition hover:bg-white/20">
                    Contact us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
