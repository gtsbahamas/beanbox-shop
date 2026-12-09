# Beanbox: a deliberately flawed sample app

**This is not a real shop and holds no real data.** Beanbox is a tiny Next.js + Supabase order app, written the way an AI coding tool often writes one, kept public so anyone can watch [Seatrial](https://seatrial.io) scan it.

Its first version has three plain problems, on purpose:

1. A secret database key written into page code, where every visitor's browser can read it.
2. An order route where one signed-in customer can read another customer's order by changing the id.
3. An admin page that lists every customer's orders with no sign-in at all.

The key is made up: it belongs to no Supabase project and unlocks nothing.

The commit after that fixes all three, and Seatrial's re-scan comes back clean.
