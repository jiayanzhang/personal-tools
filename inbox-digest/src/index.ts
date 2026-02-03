/**
 * inbox-digest
 * Core logic to summarize a list of emails into a daily digest.
 */

export interface EmailItem {
  id: string;
  from: string;
  subject: string;
  receivedAt: string; // ISO timestamp
  preview?: string;
}

export interface DigestResult {
  mustRead: EmailItem[];
  actionNeeded: EmailItem[];
  ignorable: EmailItem[];
}

/**
 * Naive rules-based digest (v0).
 * This will be replaced with smarter heuristics/LLM later.
 */
export function generateDigest(emails: EmailItem[]): DigestResult {
  const mustRead: EmailItem[] = [];
  const actionNeeded: EmailItem[] = [];
  const ignorable: EmailItem[] = [];

  for (const email of emails) {
    const subject = email.subject.toLowerCase();

    if (subject.includes('action') || subject.includes('required')) {
      actionNeeded.push(email);
    } else if (subject.includes('invoice') || subject.includes('important')) {
      mustRead.push(email);
    } else {
      ignorable.push(email);
    }
  }

  return { mustRead, actionNeeded, ignorable };
}
