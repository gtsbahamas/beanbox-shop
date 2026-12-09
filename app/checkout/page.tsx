'use client';

import { createClient } from '@supabase/supabase-js';
import { useState } from 'react';

// Saves the order straight from the browser.
const supabase = createClient(
  'https://qhvbtnkwzrmsdlexcypa.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFodmJ0bmt3enJtc2RsZXhjeXBhIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NDYzMzYwMCwiZXhwIjoyMDgwMjA5NjAwfQ.bEBhk7sfImsU94X1XR2k_7LuBKzLJRWI-59zTo9R9NU',
);

export default function Checkout() {
  const [done, setDone] = useState(false);
  async function placeOrder() {
    await supabase.from('orders').insert({ item: 'Beans 1kg', total_cents: 2400 });
    setDone(true);
  }
  return (
    <main style={{ padding: 24 }}>
      <h1>Checkout</h1>
      <button onClick={placeOrder}>Place order</button>
      {done && <p>Thanks, your order is in.</p>}
    </main>
  );
}
