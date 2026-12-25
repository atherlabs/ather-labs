import type { Metadata } from 'next';
import LegalLayout, { type LegalSection } from '@/src/components/legal/LegalLayout';
import { STUDIO_CONTACT } from '@/src/data/contact';

export const metadata: Metadata = {
  title: 'Terms & Conditions — Ather Labs',
  description:
    'Terms of engagement, milestone payments, intellectual property ownership, and governing law for Ather Labs digital product engineering services.',
};

const termsSections: LegalSection[] = [
  {
    id: 'scope-of-services',
    heading: '1. Scope of Services & Proposals',
    paragraphs: [
      'Ather Labs provides custom software engineering, Android mobile application development, AI workflow automation, UI/UX design, and web platform development services. Every engagement begins with a written project scope or proposal outlining deliverables, estimated timelines, and milestone fees.',
      'Work begins only after both parties confirm the written scope and the initial kickoff payment is received.',
    ],
  },
  {
    id: 'milestone-payments',
    heading: '2. Milestone-Based Payment Terms',
    paragraphs: [
      'Projects are structured into transparent milestones rather than opaque retainers unless a monthly care plan is agreed in writing. Standard engagements follow a milestone schedule:',
    ],
    bullets: [
      'Kickoff advance prior to architecture, design, and repository setup.',
      'Mid-build milestone sign-off upon delivery of interactive staging previews or Android test builds.',
      'Final balance payment prior to production deployment, app store release handover, and full repository transfer.',
    ],
  },
  {
    id: 'client-responsibilities',
    heading: '3. Client Responsibilities & Timelines',
    paragraphs: [
      'Timely delivery depends on clear communication and prompt feedback. Clients agree to provide required brand assets, copy, domain access, and third-party API credentials on schedule, and to review staging milestones within reasonable timeframes.',
      'Delays in client approvals or asset delivery may shift the projected launch date proportionally.',
    ],
  },
  {
    id: 'revisions-scope',
    heading: '4. Revisions & Scope Changes',
    paragraphs: [
      'Each proposal includes agreed revision rounds within the defined scope to refine layouts, copy, and interactions. Requests for brand-new screens, additional third-party integrations, or architectural changes outside the approved brief will be estimated transparently as a separate add-on milestone before work proceeds.',
    ],
  },
  {
    id: 'intellectual-property',
    heading: '5. Intellectual Property & Code Ownership',
    paragraphs: [
      'Upon receipt of 100% of all agreed project payments, full intellectual property rights and source-code ownership of custom deliverables built specifically for the project transfer cleanly to the client.',
      'Ather Labs retains ownership of pre-existing general utilities, internal boilerplate tooling, and open-source libraries used in the build, and reserves the right to showcase non-confidential finished work in our portfolio unless a separate Non-Disclosure Agreement (NDA) states otherwise.',
    ],
  },
  {
    id: 'third-party-services',
    heading: '6. Third-Party Services & API Costs',
    paragraphs: [
      'External infrastructure and platform charges—including domain registrations, cloud hosting, Google Play / Apple Developer accounts, WhatsApp Business API fees, payment gateway charges, and LLM / AI provider token usage—remain the property and direct billing responsibility of the client unless explicitly bundled in writing.',
    ],
  },
  {
    id: 'warranty-liability',
    heading: '7. Warranty Window & Limitation of Liability',
    paragraphs: [
      'Following production launch, Ather Labs provides the post-launch bug-fix support window specified in your package (typically 7 to 14 days) to resolve defects directly attributable to our delivered code.',
      'To the maximum extent permitted by law, Ather Labs shall not be liable for indirect, incidental, or consequential damages, third-party API outages, or issues caused by unauthorized post-handover code modifications, and total liability shall not exceed the total fees paid by the client for the specific engagement.',
    ],
  },
  {
    id: 'governing-law',
    heading: '8. Governing Law & Jurisdiction',
    paragraphs: [
      `These Terms & Conditions are governed by and construed in accordance with the laws of India. Any disputes arising out of or relating to services provided by Ather Labs shall be subject to the exclusive jurisdiction of the courts in Pune, Maharashtra, India. Questions regarding these terms may be sent to ${STUDIO_CONTACT.email}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      subtitle="Clear, plain-English terms governing custom web, Android app, and AI engineering engagements with Ather Labs."
      sections={termsSections}
    />
  );
}
