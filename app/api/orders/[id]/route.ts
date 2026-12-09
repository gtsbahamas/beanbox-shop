import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { supabaseForUser } from '@/lib/supabase-server';

// GET /api/orders/:id - one order for the signed-in customer.
export async function GET(_req: Request, props: { params: Promise<{ id: string }> }) {
  try {
    const params = await props.params;
    const { data: { user } } = await (await supabaseForUser()).auth.getUser();
    if (!user) return NextResponse.json({ error: 'sign in' }, { status: 401 });

    const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    const { data: order } = await admin.from('orders').select('*').eq('id', params.id).single();
    return NextResponse.json(order);
  } catch {
    return NextResponse.json({ error: 'could not load the order' }, { status: 500 });
  }
}
