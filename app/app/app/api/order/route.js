import { NextResponse } from 'next/server';

export async function POST(req) {
  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

  if (!BOT_TOKEN || !CHAT_ID) {
    return NextResponse.json({ ok: false, error: 'Server not configured' }, { status: 500 });
  }

  let body;
  try {
    body = await req.json();
  } catch (e) {
    return NextResponse.json({ ok: false, error: 'Bad request' }, { status: 400 });
  }

  const { name, phone, address, item } = body || {};
  if (!name || !phone || !address || !item) {
    return NextResponse.json({ ok: false, error: 'Missing fields' }, { status: 400 });
  }

  const clean = (s) => String(s).slice(0, 500);

  const text =
    '🛒 নতুন অর্ডার\n\n' +
    '👤 নাম: ' + clean(name) + '\n' +
    '📞 ফোন: ' + clean(phone) + '\n' +
    '📍 ঠিকানা: ' + clean(address) + '\n' +
    '📦 অর্ডার: ' + clean(item);

  try {
    const tg = await fetch('https://api.telegram.org/bot' + BOT_TOKEN + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text }),
    });
    const result = await tg.json();
    if (!result.ok) {
      return NextResponse.json({ ok: false, error: 'Telegram error' }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 });
  }
}
