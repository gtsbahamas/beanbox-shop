import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Beanbox</h1>
      <p>Coffee beans, roasted this week.</p>
      <Link href="/checkout">Checkout</Link> · <Link href="/orders">My orders</Link>
    </main>
  );
}
