import { google } from 'googleapis';
import { EmailItem } from '../../src/index';

export async function fetchTodayEmails(auth: any): Promise<EmailItem[]> {
  const gmail = google.gmail({ version: 'v1', auth });
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const q = `after:${Math.floor(today.getTime() / 1000)}`;

  const list = await gmail.users.messages.list({ userId: 'me', q });
  const messages = list.data.messages || [];

  const results: EmailItem[] = [];
  for (const m of messages.slice(0, 20)) {
    const msg = await gmail.users.messages.get({ userId: 'me', id: m.id! });
    const headers = msg.data.payload?.headers || [];
    const from = headers.find(h => h.name === 'From')?.value || '';
    const subject = headers.find(h => h.name === 'Subject')?.value || '';
    results.push({
      id: m.id!,
      from,
      subject,
      receivedAt: new Date(Number(msg.data.internalDate)).toISOString(),
      preview: msg.data.snippet || undefined,
    });
  }
  return results;
}
