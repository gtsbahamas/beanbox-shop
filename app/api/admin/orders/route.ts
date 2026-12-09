import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { supabaseForUser } from '@/lib/supabase-server';

// GET /api/admin/orders - every order, for signed-in shop admins only.
export async function GET() {
  try {
    const { data: { user } } = await (await supabaseForUser()).auth.getUser();
    if (!user) return NextResponse.json({ error: 'sign in' }, { status: 401 });
    if (user.app_metadata?.role !== 'admin') return NextResponse.json({ error: 'admins only' }, { status: 403 });

    const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    const { data: orders } = await admin.from('orders').select('id, item, total_cents, customer_email, ship_to').limit(200);
    return NextResponse.json(orders ?? []);
  } catch {
    return NextResponse.json({ error: 'could not load orders' }, { status: 500 });
  }
}
