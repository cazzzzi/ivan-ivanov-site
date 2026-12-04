import type { APIRoute } from 'astro';

export const prerender = false;

const TO_EMAIL = 'hello@example.com'; // TODO: заменить на реальный адрес

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.formData();

    if (data.get('website')?.toString()) {
      return json({ ok: true }, 200);
    }

    const name = data.get('name')?.toString().trim() ?? '';
    const contact = data.get('contact')?.toString().trim() ?? '';
    const email = data.get('email')?.toString().trim() ?? '';
    const message = data.get('message')?.toString().trim() ?? '';
    const consent = data.get('consent');

    if (!name || !contact || !consent) {
      return json({ ok: false, error: 'Заполните обязательные поля' }, 400);
    }

    // Здесь — реальная отправка письма (Resend / SendGrid / Nodemailer / SMTP).
    // Для демо логируем; в продакшене замените блок на отправку.
    console.log('[contact]', { to: TO_EMAIL, name, contact, email, message });

    return json({ ok: true }, 200);
  } catch {
    return json({ ok: false, error: 'Server error' }, 500);
  }
};

function json(body: unknown, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
