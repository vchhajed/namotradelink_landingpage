'use client';

// Remembers where a visitor came from so every lead says which source produced it.
const KEY = 'ntl_attribution';

export function captureAttribution() {
  if (typeof window === 'undefined') return;
  try {
    if (sessionStorage.getItem(KEY)) return;
    const q = new URLSearchParams(window.location.search);
    const data = {
      landing: window.location.pathname,
      referrer: document.referrer || '',
      utm_source: q.get('utm_source') || '',
      utm_medium: q.get('utm_medium') || '',
      utm_campaign: q.get('utm_campaign') || '',
      utm_term: q.get('utm_term') || '',
      gclid: q.get('gclid') || '',
      fbclid: q.get('fbclid') || '',
    };
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {}
}

export function getAttribution() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
}

// Guess a readable source when there is no utm tag.
export function sourceLabel(a = getAttribution()) {
  if (a.utm_source) return a.utm_medium ? `${a.utm_source} / ${a.utm_medium}` : a.utm_source;
  if (a.gclid) return 'google ads';
  if (a.fbclid) return 'meta ads';
  const r = a.referrer || '';
  if (!r) return 'direct';
  try {
    const host = new URL(r).hostname.replace(/^www\./, '');
    if (/google\./.test(host)) return 'google organic';
    if (/bing\.|duckduckgo|yahoo\./.test(host)) return 'search organic';
    if (/chatgpt|openai|perplexity|gemini|claude|copilot/.test(host)) return 'ai answer';
    return host;
  } catch {
    return 'referral';
  }
}

export async function submitLead(fields) {
  const a = getAttribution();
  const res = await fetch('/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...fields,
      kind: 'form',
      source: sourceLabel(a),
      page: window.location.pathname,
      attribution: a,
    }),
  });
  if (!res.ok) throw new Error('lead failed');
  if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { method: 'form', page: window.location.pathname });
  return res.json();
}

// Call / WhatsApp clicks. Counted in the portal, not stored as full leads.
export function trackClick(channel, product) {
  try {
    const a = getAttribution();
    const body = JSON.stringify({
      kind: 'click',
      channel,
      product: product || null,
      source: sourceLabel(a),
      page: window.location.pathname,
      attribution: a,
    });
    if (navigator.sendBeacon) navigator.sendBeacon('/api/leads', new Blob([body], { type: 'application/json' }));
    else fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true });
    if (typeof window.gtag === 'function') window.gtag('event', 'contact', { method: channel, page: window.location.pathname });
  } catch {}
}
