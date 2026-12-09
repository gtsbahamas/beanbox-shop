import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';

// The signed-in customer's own client: row level security applies.
export async function supabaseForUser() {
  const store = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll: () => store.getAll(), setAll: () => {} } },
  );
}
