import { COUNTRY_DIAL_CODES } from './countries';

// Web3Forms access keys are public by design (they only allow sending to the owner's inbox).
const WEB3FORMS_KEY = '37fb5e11-8c5d-424e-9afe-23596a89adb3';

export interface Lead {
  name: string;
  email: string;
  phone: string;
  countryIso: string;
  service?: string;
  notes?: string;
  source: string;
}

/** Sends a consultation request to info@imgbr.co.uk via Web3Forms. Resolves true on success. */
export async function submitLead(lead: Lead): Promise<boolean> {
  const dial = COUNTRY_DIAL_CODES.find((c) => c.iso === lead.countryIso)?.dialCode ?? '';
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: `New consultation request — ${lead.name.trim()}`,
        from_name: 'imgbr.co.uk website',
        replyto: lead.email.trim(),
        name: lead.name.trim(),
        email: lead.email.trim(),
        phone: `${dial} ${lead.phone.trim()}`.trim(),
        service: lead.service || '-',
        notes: lead.notes?.trim() || '-',
        form: lead.source,
        botcheck: '',
      }),
    });
    const data = await res.json().catch(() => null);
    return res.ok && data?.success === true;
  } catch {
    return false;
  }
}
