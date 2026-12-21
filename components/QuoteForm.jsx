'use client';
import { useState } from 'react';
import { submitLead } from '@/lib/attribution';

// Short quote form for product and area pages. Fewer fields = more leads.
export default function QuoteForm({ product = '', area = '' }) {
  const [state, setState] = useState('idle'); // idle | sending | done | error

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const phone = String(f.get('phone') || '').replace(/\D/g, '').slice(-10);
    if (phone.length !== 10) {
      setState('badphone');
      return;
    }
    setState('sending');
    try {
      await submitLead({
        name: f.get('name'),
        phone,
        requirement: [f.get('product'), f.get('qty')].filter(Boolean).join(' – ') || null,
        notes: [f.get('city') && `City: ${f.get('city')}`, area && `Page area: ${area}`].filter(Boolean).join(' | ') || null,
        type: 'inbound',
        status: 'new',
        date: new Date().toLocaleDateString('en-IN'),
      });
      setState('done');
      e.target.reset();
    } catch {
      setState('error');
    }
  }

  const input = { padding: '12px', borderRadius: 8, border: '1.5px solid #dde4ee', fontSize: 15, width: '100%' };

  if (state === 'done')
    return (
      <div style={{ padding: 20, borderRadius: 12, background: '#e8f7ee', color: '#14532d', fontWeight: 600 }}>
        Thank you. We will call you shortly with the rate.
      </div>
    );

  return (
    <form onSubmit={onSubmit} style={{ display: 'grid', gap: 10, maxWidth: 480 }}>
      <input name="name" required placeholder="Your name" style={input} autoComplete="name" />
      <input name="phone" required placeholder="Mobile number" inputMode="tel" style={input} autoComplete="tel" />
      <input name="product" defaultValue={product} placeholder="Product and size (e.g. TMT 12mm)" style={input} />
      <input name="qty" placeholder="Quantity (kg / tonnes / pieces)" style={input} />
      <input name="city" defaultValue={area} placeholder="Delivery location" style={input} />
      <button
        type="submit"
        disabled={state === 'sending'}
        style={{ padding: '14px', borderRadius: 8, border: 'none', background: '#e87722', color: '#fff', fontWeight: 800, fontSize: 16, cursor: 'pointer' }}
      >
        {state === 'sending' ? 'Sending…' : 'Get today’s rate'}
      </button>
      {state === 'badphone' && <p style={{ color: '#b91c1c', margin: 0 }}>Enter a 10-digit mobile number.</p>}
      {state === 'error' && <p style={{ color: '#b91c1c', margin: 0 }}>Could not send. Please call or WhatsApp us.</p>}
    </form>
  );
}
