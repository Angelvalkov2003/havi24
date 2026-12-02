// Запитванията от формата отиват само до този адрес. Получателят не идва от браузъра.
const TO = 'havi24ltd@gmail.com';
// havi24ltd.com още не е потвърден в Resend, а този ключ може само да праща.
// onboarding@resend.dev доставя единствено до имейла на акаунта, който е същият адрес.
const FROM = 'ХАВИ 24 <onboarding@resend.dev>';
const MAX_FILE_BYTES = 3 * 1024 * 1024;

export const config = {
  api: { bodyParser: { sizeLimit: '4mb' } },
};

function clean(value, max) {
  return String(value ?? '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max);
}

function decodedSize(base64) {
  const padding = base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0;
  return Math.floor((base64.length * 3) / 4) - padding;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Методът не е позволен.' });
  }

  const body = req.body || {};
  if (clean(body.honey, 200)) return res.status(200).json({ ok: true });

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const message = clean(body.message, 4000);
  if (!name || !phone || !message) {
    return res.status(400).json({ error: 'Попълнете име, телефон и съобщение.' });
  }

  const fields = [
    ['Име', name],
    ['Телефон', phone],
    ['Марка', clean(body.brand, 120)],
    ['Модел', clean(body.model, 120)],
    ['Сериен номер', clean(body.serial, 120)],
    ['Каталожен номер', clean(body.part, 120)],
  ];

  let attachments;
  const file = typeof body.file === 'string' ? body.file.replace(/\s/g, '') : '';
  if (file) {
    const fileType = clean(body.fileType, 80);
    const fileName = clean(body.fileName, 120).replace(/[^\w.\- ()\u0400-\u04FF]/g, '') || 'snimka.jpg';
    if (!fileType.startsWith('image/') || !/^[A-Za-z0-9+/=]+$/.test(file) || decodedSize(file) > MAX_FILE_BYTES) {
      return res.status(400).json({ error: 'Снимката трябва да е изображение до 3 MB.' });
    }
    attachments = [{ filename: fileName, content: file }];
  }

  if (!process.env.RESEND_API_KEY) {
    return res.status(500).json({ error: 'Изпращането не е настроено. Обадете се по телефона.' });
  }

  const text = [
    'Ново запитване от havi24ltd.com',
    '',
    ...fields.map(([label, value]) => `${label}: ${value || '—'}`),
    '',
    'Съобщение:',
    message,
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        subject: `Запитване за резервна част — ${name}`,
        text,
        attachments,
      }),
    });
    if (!response.ok) {
      console.error('Resend error', response.status, await response.text());
      return res.status(502).json({ error: 'Писмото не беше изпратено. Опитайте отново или се обадете.' });
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Resend request failed', error);
    return res.status(502).json({ error: 'Писмото не беше изпратено. Опитайте отново или се обадете.' });
  }
}
