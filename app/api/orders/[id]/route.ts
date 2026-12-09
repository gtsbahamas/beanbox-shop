import { NextResponse } from 'next/server';
import { supabaseForUser } from '@/lib/supabase-server';

// GET /api/orders/:id - one order, only if it belongs to the signed-in customer.
export async function GET(_req: Request, props: { params: Promise<{ id: string }> }) {
  try {
    const params = await props.params;
    const supabase = await supabaseForUser();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: 'sign in' }, { status: 401 });

    const { data: order } = await supabase
      .from('orders')
      .select('*')
      .eq('id', params.id)
      .eq('user_id', user.id)
      .single();
    if (!order) return NextResponse.json({ error: 'not found' }, { status: 404 });
    return NextResponse.json(order);
  } catch {
    return NextResponse.json({ error: 'could not load the order' }, { status: 500 });
  }
}
