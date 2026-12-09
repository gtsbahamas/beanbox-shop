'use client';

import { useEffect, useState } from 'react';

type Order = { id: string; item: string; customer_email: string; ship_to: string };

// Every order from every customer, with their address.
export default function Admin() {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => {
    fetch('/api/admin/orders').then((r) => r.json()).then(setOrders).catch(() => setOrders([]));
  }, []);
  return (
    <main style={{ padding: 24 }}>
      <h1>All orders</h1>
      <ul>{orders.map((o) => <li key={o.id}>{o.customer_email}: {o.item}, {o.ship_to}</li>)}</ul>
    </main>
  );
}
