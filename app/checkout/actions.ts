'use server';

import { supabaseForUser } from '@/lib/supabase-server';

// Runs on the server as the signed-in customer: row level security decides.
export async function placeOrder() {
  const supabase = await supabaseForUser();
  const { error } = await supabase.from('orders').insert({ item: 'Beans 1kg', total_cents: 2400 });
  return { ok: !error };
}
