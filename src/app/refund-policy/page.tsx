import type { Metadata } from 'next';
import LegalLayout, { type LegalSection } from '@/src/components/legal/LegalLayout';
import { STUDIO_CONTACT } from '@/src/data/contact';

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy — Ather Labs',
  description:
    'Transparent cancellation, milestone billing, and refund guidelines for Ather Labs custom software engagements.',
};

const refundSections: LegalSection[] = [
  {
    id: 'transparency-before-kickoff',
    heading: '1. Transparency Before Kickoff',
    paragraphs: [
      'Before any payment is collected, Ather Labs provides a clear written breakdown of project deliverables, milestone stages, timelines, and total investment. Nothing is billed without prior written scope approval.',
    ],
  },
  {
    id: 'before-work-begins',
    heading: '2. Cancellation Before Work Begins',
    paragraphs: [
      'If you choose to cancel a project before discovery, design, or engineering work has commenced, you are eligible for a 100% refund of your kickoff payment, minus any non-reversible payment gateway or bank processing fees if applicable.',
    ],
  },
  {
    id: 'mid-project-cancellation',
    heading: '3. Mid-Project Cancellation',
    paragraphs: [
      'Because engineering and design hours are dedicated specifically to your build, kickoff advances and milestones that have already been delivered or approved are non-refundable.',
      'If a project is paused or cancelled mid-engagement, all completed work-in-progress up to the settled milestone is handed over cleanly, and any unworked prepaid balance beyond completed engineering hours is refunded fairly.',
    ],
  },
  {
    id: 'third-party-expenses',
    heading: '4. Third-Party Expenses',
    paragraphs: [
      'Direct third-party purchases made on your behalf—including domain name registrations, cloud hosting subscriptions, paid plugins or UI licenses, Google Play / Apple Developer account fees, and AI API credits—are governed by their respective providers and are non-refundable once provisioned.',
    ],
  },
  {
    id: 'dispute-resolution',
    heading: '5. Dispute Resolution & Contact',
    paragraphs: [
      `If something in a build does not match the agreed written specification, please notify us immediately so we can resolve it during our milestone review or post-launch support window. For cancellation or billing inquiries, email ${STUDIO_CONTACT.email} or message ${STUDIO_CONTACT.whatsappDisplay}.`,
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalLayout
      title="Refund & Cancellation Policy"
      subtitle="Fair, milestone-based refund and cancellation terms for custom product engineering projects."
      sections={refundSections}
    />
  );
}
