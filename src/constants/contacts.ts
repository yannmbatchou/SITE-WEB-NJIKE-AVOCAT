export const FIRM_CONTACTS = {
  primaryPhoneDisplay: '698 00 98 81',
  primaryPhoneIntl: '+237 698 00 98 81',
  primaryTelHref: 'tel:+237698009881',
  primaryWaNumber: '237698009881',
  secondaryPhoneDisplay: '620 57 46 44',
  secondaryPhoneIntl: '+237 620 57 46 44',
  secondaryTelHref: 'tel:+237620574644',
  logoPath: '/assets/aistudio/LOGO_PAPA_0da23d1d.png',
  videoPresentationPath: '/assets/processed/cabinet_presentation.mp4',
  videoConferencePath: '/assets/processed/conference_njike.mp4',
};

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}
