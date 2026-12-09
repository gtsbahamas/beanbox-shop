import { supabaseForUser } from '@/lib/supabase-server';

export default async function MyOrders() {
  const supabase = await supabaseForUser();
  const { data: orders } = await supabase.from('orders').select('id, item, total_cents');
  return (
    <main style={{ padding: 24 }}>
      <h1>My orders</h1>
      <ul>{(orders ?? []).map((o) => <li key={o.id}>{o.item}</li>)}</ul>
    </main>
  );
}
