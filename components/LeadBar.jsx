'use client';
import { useEffect } from 'react';
import { captureAttribution, trackClick } from '@/lib/attribution';

const PHONE = '+919860489490';
const WA = '919860489490';

// Sticky Call + WhatsApp bar on every page. Also records the visitor's source.
export default function LeadBar() {
  useEffect(() => {
    captureAttribution();
  }, []);

  const msg = encodeURIComponent('Hello Namo Steel, I need a steel quotation. Product: \nSize/Qty: \nLocation: ');

  return (
    <div className="lead-bar">
      <a href={`tel:${PHONE}`} onClick={() => trackClick('call')} className="lead-bar-call">
        Call now
      </a>
      <a
        href={`https://wa.me/${WA}?text=${msg}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackClick('whatsapp')}
        className="lead-bar-wa"
      >
        WhatsApp for rate
      </a>
      <style>{`
        .lead-bar{position:fixed;left:0;right:0;bottom:0;z-index:50;display:flex;gap:8px;padding:8px 10px;background:#fff;box-shadow:0 -4px 18px rgba(0,0,0,.15)}
        .lead-bar a{flex:1;text-align:center;padding:12px 8px;border-radius:8px;font-weight:700;font-size:15px;text-decoration:none;color:#fff}
        .lead-bar-call{background:#1b2a3b}
        .lead-bar-wa{background:#25d366}
        body{padding-bottom:64px}
        @media(min-width:900px){.lead-bar{left:auto;right:20px;bottom:20px;width:340px;border-radius:12px}body{padding-bottom:0}}
      `}</style>
    </div>
  );
}
