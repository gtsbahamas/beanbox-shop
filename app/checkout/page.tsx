'use client';

import { useState } from 'react';
import { placeOrder } from './actions';

export default function Checkout() {
  const [done, setDone] = useState(false);
  return (
    <main style={{ padding: 24 }}>
      <h1>Checkout</h1>
      <button onClick={async () => setDone((await placeOrder()).ok)}>Place order</button>
      {done && <p>Thanks, your order is in.</p>}
    </main>
  );
}
