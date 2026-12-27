'use client';
import { useState } from 'react';

const box = {
  width: '100%', padding: 12, marginTop: 6, marginBottom: 14,
  borderRadius: 8, border: '1px solid #8a6d1d', background: '#151515',
  color: '#f5e6b3', fontSize: 15, boxSizing: 'border-box',
};

export default function Home() {
  const [form, setForm] = useState({ name: '', phone: '', address: '', item: '' });
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setStatus('পাঠানো হচ্ছে...');
    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const out = await res.json();
      if (res.ok && out.ok) {
        setStatus('অর্ডার পাঠানো হয়েছে, ধন্যবাদ!');
        setForm({ name: '', phone: '', address: '', item: '' });
      } else {
        setStatus('কিছু একটা সমস্যা হয়েছে, আবার চেষ্টা করুন।');
      }
    } catch (err) {
      setStatus('নেটওয়ার্ক সমস্যা, আবার চেষ্টা করুন।');
    }
    setBusy(false);
  };

  return (
    <main style={{ display: 'flex', justifyContent: 'center', padding: 30 }}>
      <form onSubmit={submit} style={{ width: '100%', maxWidth: 440, background: '#111', padding: 24, borderRadius: 14, border: '1px solid #d4af37' }}>
        <h1 style={{ color: '#d4af37', marginTop: 0 }}>BARAKAH Wholesale</h1>
        <p>অর্ডার করতে নিচের ফর্ম পূরণ করুন।</p>

        <label>আপনার নাম</label>
        <input style={box} name="name" value={form.name} onChange={change} required />

        <label>ফোন নম্বর</label>
        <input style={box} name="phone" type="tel" value={form.phone} onChange={change} required />

        <label>ঠিকানা</label>
        <textarea style={box} name="address" rows={2} value={form.address} onChange={change} required />

        <label>কী অর্ডার করতে চান</label>
        <textarea style={box} name="item" rows={3} value={form.item} onChange={change} required />

        <button type="submit" disabled={busy}
          style={{ width: '100%', padding: 14, background: '#d4af37', color: '#000', border: 0, borderRadius: 8, fontSize: 16, fontWeight: 'bold', cursor: 'pointer' }}>
          অর্ডার পাঠান
        </button>
        <div style={{ marginTop: 14, textAlign: 'center' }}>{status}</div>
      </form>
    </main>
  );
}
