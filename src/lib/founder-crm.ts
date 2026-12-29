export type FounderEnquiry = {
  name: string;
  email: string;
  phone: string;
  company: string;
  services: string[];
  message: string;
  pageUrl: string;
  campaign: string;
  source: 'website';
  formVersion: 2;
  submissionId: string;
  _gotcha: string;
};

export async function forwardEnquiryToFounderCRM(enquiry: FounderEnquiry) {
  const endpoint = process.env.FOUNDER_CRM_ENQUIRY_URL;
  const key = process.env.FOUNDER_CRM_WEBSITE_KEY;
  if (!endpoint || !key || new URL(endpoint).protocol !== 'https:') {
    throw new Error('CRM configuration missing or invalid');
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Website-Key': key },
      body: JSON.stringify(enquiry),
      credentials: 'omit',
      signal: controller.signal,
      cache: 'no-store',
      redirect: 'error',
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || result?.data?.received !== true) {
      console.warn('[contact] CRM receipt unconfirmed', response.status);
      throw new Error('CRM receipt unconfirmed');
    }
  } finally {
    clearTimeout(timeout);
  }
}
