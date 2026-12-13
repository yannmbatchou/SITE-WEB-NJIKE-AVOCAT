export const FIRM_CONTACTS = {
  primaryPhoneDisplay: '699 67 86 77',
  primaryPhoneIntl: '+237 699 67 86 77',
  primaryTelHref: 'tel:+237699678677',
  primaryWaNumber: '237699678677',
  secondaryPhoneDisplay: '676 00 71 01',
  secondaryPhoneIntl: '+237 676 00 71 01',
  secondaryTelHref: 'tel:+237676007101',
  secondaryWaNumber: '237676007101',
  logoPath: '/assets/aistudio/LOGO_PAPA_6039d1f8.png',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Efoulan+Pont+face+ELECAM+Efoulan+Yaounde+Cameroun',
  videoPresentationPath: '/assets/processed/cabinet_presentation.mp4',
  videoConferencePath: '/assets/processed/conference_njike.mp4',
};

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}
