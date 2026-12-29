export const availableServices = [
  'SEO, GEO & AEO Services',
  'Full-Stack Web & Next.js 15',
  'Custom CRM & Cloud ERP',
  'Corporate Film Production',
  'Corporate World News & PR',
  'Performance Paid Ads & Media',
  'Technical Support & Retainer',
];

export function contactError(body: Record<string, unknown>) {
  const { name, email, phone, company = '', message, services, pageUrl, _gotcha = '' } = body;
  const singleLine = (v: unknown, max: number): v is string =>
    typeof v === 'string' && v.length <= max && !/[\x00-\x1f\x7f]/.test(v);
  if (_gotcha !== '') return 'Invalid submission.';
  if (!singleLine(name, 120) || name.trim().length < 2) return 'Please provide your full name.';
  if (!singleLine(email, 254) || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email.trim()))
    return 'Please provide a valid email address.';
  if (!singleLine(phone, 40) || !/^\+?[\d ().-]+$/.test(phone.trim()) ||
      !/^\d{7,15}$/.test(phone.replace(/\D/g, ''))) return 'Please provide a valid phone number.';
  if (!singleLine(company, 200)) return 'Please check your company name.';
  if (!Array.isArray(services) || !services.length || services.length > availableServices.length ||
      new Set(services).size !== services.length || !services.every(s => availableServices.includes(s)))
    return 'Please select at least one capability.';
  if (typeof message !== 'string' || !message.trim() || message.length > 5000 || /[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(message))
    return 'Please describe your project in up to 5000 characters.';
  if (!singleLine(pageUrl, 4096) || !/^https?:\/\//i.test(pageUrl) || !URL.canParse(pageUrl))
    return 'Invalid page URL.';
}
