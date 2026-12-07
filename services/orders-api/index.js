// Orders API: a stub for the archtrail demo. See docs/architecture/checkout.md.
export async function placeOrder(order, { db, payments, events }) {
  const saved = await db.insert({ ...order, status: 'pending' });
  await payments.charge(saved.id, saved.total);
  await db.update(saved.id, { status: 'paid' });
  await events.publish('order placed', { id: saved.id });
  return saved.id;
}
