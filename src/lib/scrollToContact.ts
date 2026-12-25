'use client';

export type ContactServiceOption =
  | 'Android App'
  | 'AI Automation'
  | 'Website / SaaS'
  | 'Full MVP Build';

export type ContactBudgetOption =
  | 'Under ₹15k'
  | '₹15k – ₹35k'
  | '₹35k – ₹75k'
  | '₹75k+ / Custom';

export interface ContactPreset {
  service?: ContactServiceOption;
  services?: ContactServiceOption[];
  budget?: ContactBudgetOption;
  note?: string;
}

const STORAGE_KEY = 'ather_contact_preset';

export function saveContactPreset(preset: ContactPreset) {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(preset));
  } catch {
    // Ignore storage unavailability
  }
}

export function consumeStoredContactPreset(): ContactPreset | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(STORAGE_KEY);
    return JSON.parse(raw) as ContactPreset;
  } catch {
    return null;
  }
}

export function scrollToSection(sectionId: string): boolean {
  if (typeof window === 'undefined') return false;
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
  }
  return false;
}

export function scrollToContact(
  preset?: ContactPreset,
  navigateFallback?: (href: string) => void
) {
  if (typeof window === 'undefined') return;

  if (preset) {
    saveContactPreset(preset);
    window.dispatchEvent(
      new CustomEvent<ContactPreset>('ather:prefill-contact', { detail: preset })
    );
  }

  const contactEl = document.getElementById('contact');
  if (contactEl) {
    contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  if (navigateFallback) {
    navigateFallback('/#contact');
  }
}
