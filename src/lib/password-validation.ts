// Allowed character sets
const LATIN_RE = /[a-zA-Z]/;
const DIGITS_RE = /\d/;
const SYMBOLS_RE = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/;

// Characters we accept: letters (Latin, Cyrillic, German), digits, symbols on a standard keyboard, spaces
const ALLOWED_CHAR_RE = /^[a-zA-Zа-яА-ЯёЁäöüÄÖÜß\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~ ]*$/;

export interface PasswordValidation {
  tooShort: boolean;
  missingLatin: boolean; // no Latin letters
  missingDigit: boolean; // no digits
  invalidChars: string[]; // list of disallowed characters found
}

export function validatePassword(password: string): PasswordValidation {
  const tooShort = password.length < 8;

  // Find invalid characters
  const invalidChars: string[] = [];
  for (const ch of password) {
    if (!ALLOWED_CHAR_RE.test(ch) && !invalidChars.includes(ch)) {
      invalidChars.push(ch);
    }
  }

  const hasLatin = LATIN_RE.test(password);
  const hasDigit = DIGITS_RE.test(password);

  const missingLatin = !tooShort && !hasLatin;
  const missingDigit = !tooShort && !hasDigit;

  return { tooShort, missingLatin, missingDigit, invalidChars };
}

export function isPasswordValid(password: string): boolean {
  const v = validatePassword(password);
  return !v.tooShort && !v.missingLatin && !v.missingDigit && v.invalidChars.length === 0;
}

// Keep backward-compatible exports used by Auth.tsx
export interface PasswordError {
  minLength?: string;
  uppercase?: string;
  lowercase?: string;
  digit?: string;
}

export function validatePasswordRules(password: string): PasswordError {
  // Not used anymore but kept so old imports don't break during transition
  return {};
}
