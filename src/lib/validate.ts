const JUNK_DOMAINS = new Set([
  "example.com", "example.org", "example.net", "test.com", "test.ca", "mailinator.com", "guerrillamail.com",
  "10minutemail.com", "tempmail.com", "temp-mail.org", "yopmail.com", "trashmail.com", "sharklasers.com",
  "getnada.com", "dispostable.com", "fakeinbox.com", "throwawaymail.com", "maildrop.cc", "localhost",
]);
const JUNK_LOCAL = /^(test|testing|asdf|qwerty|abc|aaa+|foo|bar|fake|noreply|no-reply|null|admin)\d*$/i;

export function cleanEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const email = raw.trim().toLowerCase();
  if (email.length > 254) return null;
  const m = /^([a-z0-9._%+-]+)@([a-z0-9.-]+\.[a-z]{2,})$/.exec(email);
  if (!m) return null;
  const [, local, domain] = m;
  if (JUNK_DOMAINS.has(domain) || domain.endsWith(".test") || domain.endsWith(".invalid") || domain.endsWith(".example")) return null;
  if (JUNK_LOCAL.test(local)) return null;
  return email;
}

export function cleanText(raw: unknown, max = 2000): string {
  return typeof raw === "string" ? raw.trim().slice(0, max) : "";
}

export function cleanUrl(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    return u.toString().slice(0, 1000);
  } catch {
    return null;
  }
}
