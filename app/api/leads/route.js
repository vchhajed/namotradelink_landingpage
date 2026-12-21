import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

const TABLE = 'leads Namo Steel';

function getSupabase() {
  return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
}

// GET /api/leads — fetch all leads
export async function GET() {
  if (!process.env.SUPABASE_URL) return Response.json([]);
  try {
    const { data, error } = await getSupabase()
      .from(TABLE)
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return Response.json(data ?? []);
  } catch (err) {
    console.error('[leads GET]', err);
    return Response.json([]);
  }
}

// Sends every lead and click to the WishCow portal (PORTAL_LEADS_URL + PORTAL_LEADS_KEY).
async function forwardToPortal(payload) {
  const url = process.env.PORTAL_LEADS_URL;
  const key = process.env.PORTAL_LEADS_KEY;
  if (!url || !key) return false;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch (err) {
    console.error('[leads portal]', err);
    return false;
  }
}

// POST /api/leads — form leads go to the portal and Supabase; call/WhatsApp clicks go to the portal only
export async function POST(request) {
  try {
    const body = await request.json();

    if (body.kind === 'click') {
      await forwardToPortal(body);
      return Response.json({ ok: true });
    }

    if (!body.name || !String(body.phone || '').trim())
      return Response.json({ ok: false, error: 'NAME_AND_PHONE_REQUIRED' }, { status: 400 });

    const portalOk = await forwardToPortal({ ...body, kind: 'form' });

    let saved = null;
    if (process.env.SUPABASE_URL) {
      const a = body.attribution || {};
      const origin = [body.source && `Source: ${body.source}`, body.page && `Page: ${body.page}`, a.utm_campaign && `Campaign: ${a.utm_campaign}`]
        .filter(Boolean).join(' | ');
      const { data, error } = await getSupabase()
        .from(TABLE)
        .insert({
          name:            body.name            ?? '',
          phone:           body.phone           ?? '',
          email:           body.email           ?? null,
          company:         body.company         ?? null,
          company_website: body.company_website ?? null,
          requirement:     body.requirement     ?? null,
          notes:           [body.notes, origin].filter(Boolean).join(' || ') || null,
          status:          body.status          ?? 'new',
          type:            body.type            ?? 'inbound',
          date:            body.date            ?? new Date().toLocaleDateString('en-IN'),
          quality:         body.quality         ?? 'warm',
          ref_link:        body.ref_link        ?? null,
        })
        .select()
        .single();
      if (error) console.error('[leads POST supabase]', error);
      else saved = data;
    }

    if (!portalOk && !saved)
      return Response.json({ ok: false, error: 'NOT_SAVED' }, { status: 500 });
    return Response.json({ ok: true, ...(saved ?? {}) });
  } catch (err) {
    console.error('[leads POST]', err);
    return Response.json({ ok: false, error: String(err?.message ?? err) }, { status: 500 });
  }
}

// PATCH /api/leads — update a lead
export async function PATCH(request) {
  if (!process.env.SUPABASE_URL)
    return Response.json({ ok: false, error: 'DB_NOT_CONFIGURED' }, { status: 500 });
  try {
    const { id, ...fields } = await request.json();
    const allowed = ['name','phone','email','company','company_website','requirement','notes','status','type','quality','ref_link'];
    const update = Object.fromEntries(
      allowed.filter(k => fields[k] !== undefined).map(k => [k, fields[k]])
    );
    const { error } = await getSupabase()
      .from(TABLE)
      .update(update)
      .eq('id', id);
    if (error) throw error;
    return Response.json({ ok: true });
  } catch (err) {
    console.error('[leads PATCH]', err);
    return Response.json({ ok: false, error: String(err?.message ?? err) }, { status: 500 });
  }
}

// DELETE /api/leads?id=X — delete a lead
export async function DELETE(request) {
  if (!process.env.SUPABASE_URL)
    return Response.json({ ok: false, error: 'DB_NOT_CONFIGURED' }, { status: 500 });
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const { error } = await getSupabase()
      .from(TABLE)
      .delete()
      .eq('id', id);
    if (error) throw error;
    return Response.json({ ok: true });
  } catch (err) {
    console.error('[leads DELETE]', err);
    return Response.json({ ok: false, error: String(err?.message ?? err) }, { status: 500 });
  }
}
