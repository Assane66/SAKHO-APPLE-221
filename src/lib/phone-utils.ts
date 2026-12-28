export function splitPhoneNumbers(value?: string): string[] {
  return (value || '')
    .split('/')
    .map(phone => phone.trim())
    .filter(Boolean);
}

export function normalizeDigits(value?: string): string {
  return (value || '').replace(/\D/g, '');
}

export function normalizePhoneNumber(value?: string): string {
  const digits = normalizeDigits(value);
  if (!digits) return '';
  // Numéro sénégalais local (9 chiffres) : ajouter l'indicatif 221.
  if (digits.length === 9) return '221' + digits;
  return digits;
}
