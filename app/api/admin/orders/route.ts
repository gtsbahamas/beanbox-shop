import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

// GET /api/admin/orders - every order from every customer, for the admin page.
export async function GET() {
  try {
    const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    const { data: orders } = await admin.from('orders').select('id, item, total_cents, customer_email, ship_to').limit(200);
    return NextResponse.json(orders ?? []);
  } catch {
    return NextResponse.json({ error: 'could not load orders' }, { status: 500 });
  }
}
