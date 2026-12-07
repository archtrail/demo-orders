// Notifications: a stub for the archtrail demo. See docs/architecture/context.md.
// Emails the customer when an order is placed, from the "order placed" events.
export async function onOrderPlaced(event, { orders, email }) {
  const order = await orders.get(event.id);
  await email.send(order.customerEmail, `Order ${order.id} confirmed`);
}
