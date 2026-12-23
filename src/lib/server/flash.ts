import type { Cookies } from '@sveltejs/kit';

// A record save ends in a redirect, so the saved note cannot ride the
// form result back the way a same page save does. It travels in a
// one-shot cookie instead - the landing page reads it, shows the
// pop-up and clears the cookie, so a refresh never shows it twice.
const FLASH_COOKIE = 'jcar_flash';

const MESSAGES: Record<string, string> = {
  fuel: 'Fuel-Up saved successfully',
  service: 'Service saved successfully',
  expense: 'Expense saved successfully',
  note: 'Note saved successfully',
  reminder: 'Reminder saved successfully',
  reminders: 'Reminders saved successfully'
};

// The only detail a pop-up ever carries is the fuel economy line, and
// the server builds it at save time. This pattern is the whole shape
// it is allowed to take, checked on the way in and on the way out.
const DETAIL_RE = /^Last (MPG|L\/100km): \d+\.\d$/;

// A save can go through with important information missing - a blank
// odometer, no volume, no cost. That still saves, but the pop-up
// turns orange and names what is missing, so it never slips by
// looking like a clean save. Only these field names can ride along.
const WARN_FIELDS: Record<string, string> = {
  odometer: 'odometer reading',
  volume: 'volume',
  totalCost: 'total cost',
  notes: 'note text'
};
const KIND_LABEL: Record<string, string> = {
  fuel: 'Fuel-Up',
  service: 'Service',
  expense: 'Expense',
  note: 'Note'
};

function warningMessage(kind: string, fields: string[]): string | null {
  const label = KIND_LABEL[kind];
  const names = fields.filter((f) => f in WARN_FIELDS).map((f) => WARN_FIELDS[f]);
  if (!label || names.length === 0) return null;
  const list =
    names.length === 1
      ? names[0]
      : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
  return `Warning: ${label} saved with missing ${list}`;
}

export interface Flash {
  message: string;
  detail: string | null;
  warning: string | null;
}

export function setFlash(
  cookies: Cookies,
  kind: string,
  detail?: string | null,
  missing?: string[]
): void {
  const warn = (missing ?? []).filter((f) => f in WARN_FIELDS);
  const value =
    warn.length > 0
      ? `${kind}||warn:${warn.join(',')}`
      : detail && DETAIL_RE.test(detail)
        ? `${kind}|${detail}`
        : kind;
  cookies.set(FLASH_COOKIE, value, { path: '/', httpOnly: true, sameSite: 'lax', maxAge: 60 });
}

export function takeFlash(cookies: Cookies): Flash | null {
  const raw = cookies.get(FLASH_COOKIE);
  if (!raw) return null;
  cookies.delete(FLASH_COOKIE, { path: '/' });
  const [kind, detail, warn] = raw.split('|');
  const message = MESSAGES[kind];
  if (!message) return null;
  const warning = warn?.startsWith('warn:')
    ? warningMessage(kind, warn.slice(5).split(','))
    : null;
  return {
    message,
    detail: detail && DETAIL_RE.test(detail) ? detail : null,
    warning
  };
}
