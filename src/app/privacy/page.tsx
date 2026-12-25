import type { Metadata } from 'next';
import LegalLayout, { type LegalSection } from '@/src/components/legal/LegalLayout';
import { STUDIO_CONTACT } from '@/src/data/contact';

export const metadata: Metadata = {
  title: 'Privacy Policy — Ather Labs',
  description:
    'How Ather Labs collects, protects, and handles project inquiry data and client confidentiality.',
};

const privacySections: LegalSection[] = [
  {
    id: 'information-collected',
    heading: '1. Information We Collect',
    paragraphs: [
      'When you submit a project brief or reach out to Ather Labs, we collect only the details you voluntarily provide so we can scope and respond to your request:',
    ],
    bullets: [
      'Contact details: your name, email address, or WhatsApp phone number.',
      'Project brief details: selected service categories, estimated budget range, and project summary.',
      'Basic anonymized technical logs (such as browser type, device viewport, and page performance metrics) used solely to maintain site reliability.',
    ],
  },
  {
    id: 'how-we-use',
    heading: '2. How We Use Information',
    paragraphs: [
      'We use your submitted details strictly to review your project requirements, prepare scope and timeline estimates, communicate regarding active builds, and improve the performance of our website.',
      'Ather Labs never sells, rents, or trades client or prospect contact data to third-party marketers or data brokers.',
    ],
  },
  {
    id: 'confidentiality',
    heading: '3. Confidentiality of Client Ideas & Assets',
    paragraphs: [
      'Product concepts, business workflows, credentials, and brand assets shared during discovery calls or active development are treated as confidential. We are glad to execute a mutual Non-Disclosure Agreement (NDA) prior to detailed technical scoping upon request.',
    ],
  },
  {
    id: 'third-party-tools',
    heading: '4. Third-Party Tools & Infrastructure',
    paragraphs: [
      'Our website and communications rely on trusted infrastructure providers—such as Vercel for hosting, Formspree for inquiry delivery, and WhatsApp or email when you initiate direct chat. Each third-party service processes data under its own privacy and security safeguards.',
    ],
  },
  {
    id: 'retention-rights',
    heading: '5. Data Retention & Your Rights',
    paragraphs: [
      'We retain inquiry and project records only for as long as needed to respond to your brief, deliver contracted services, or comply with applicable legal and accounting obligations.',
      'You may request access to, correction of, or deletion of your personal contact data at any time by contacting us directly.',
    ],
  },
  {
    id: 'updates-contact',
    heading: '6. Policy Updates & Contact Details',
    paragraphs: [
      `We may update this Privacy Policy periodically as our tools or legal obligations evolve; the latest revision date is shown at the top of this page. For any privacy requests or questions, contact Ather Labs at ${STUDIO_CONTACT.email} or via WhatsApp at ${STUDIO_CONTACT.whatsappDisplay}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      subtitle="How Ather Labs handles inquiry details, client confidentiality, and project data."
      sections={privacySections}
    />
  );
}
