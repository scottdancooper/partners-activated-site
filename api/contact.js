// Vercel serverless function: emails contact form submissions via Resend.
// Env vars (set in Vercel, never committed):
//   RESEND_API_KEY  Resend API key
//   CONTACT_TO      inbox that receives enquiries (comma-separated for several)
//   CONTACT_FROM    optional, defaults to website@partnersactivated.com (domain must be verified in Resend)

const TOPICS = {
  review: 'A partner review',
  sprint: 'A foundation sprint',
  activation: 'Partner activation',
  toolkit: 'The AI toolkit',
  research: 'Partner marketing research',
  other: 'Something else',
};

const clean = (v, max) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

async function readBody(request) {
  const type = request.headers.get('content-type') || '';
  if (type.includes('application/json')) return await request.json();
  const form = await request.formData();
  return Object.fromEntries(form);
}

export async function POST(request) {
  const isJson = (request.headers.get('content-type') || '').includes('application/json');
  const reply = (status, body) =>
    isJson
      ? Response.json(body, { status })
      : Response.redirect(new URL(status === 200 ? '/contact?sent=1' : '/contact?error=1', request.url), 303);

  let data;
  try {
    data = await readBody(request);
  } catch {
    return reply(400, { error: 'Bad request' });
  }

  // Honeypot: bots fill the hidden field. Pretend success.
  if (data.website) return reply(200, { ok: true });

  const name = clean(data.name, 120);
  const email = clean(data.email, 200);
  const company = clean(data.company, 200);
  const topic = TOPICS[data.topic] || TOPICS.other;
  const message = String(data.message ?? '').trim().slice(0, 5000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply(422, { error: 'Please fill in your name, a valid email and a message.' });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) {
    console.error('Contact form not configured: RESEND_API_KEY or CONTACT_TO missing');
    return reply(500, { error: 'Not configured' });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || 'Partners Activated website <website@partnersactivated.com>',
      to: to.split(',').map((s) => s.trim()),
      reply_to: email,
      subject: `PA enquiry: ${topic} from ${name}${company ? ` (${company})` : ''}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || '-'}\nInterested in: ${topic}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text());
    return reply(502, { error: 'Send failed' });
  }
  return reply(200, { ok: true });
}
