import { withConn } from "./db.js";

// Checkout touches three tables in one short transaction. Under load this is
// the hottest path — every order holds a connection for the whole round-trip.
export async function checkout({ cartId, tender }) {
  return withConn(async (c) => {
    await c.query("BEGIN");
    const order = await c.query(
      "INSERT INTO orders(cart_id, status) VALUES($1,'pending') RETURNING id",
      [cartId],
    );
    await c.query("UPDATE inventory SET reserved = reserved + 1 WHERE cart_id=$1", [cartId]);
    await c.query("INSERT INTO tenders(order_id, kind) VALUES($1,$2)", [order.rows[0].id, tender]);
    await c.query("COMMIT");
    return { orderId: order.rows[0].id, status: "confirmed" };
  });
}
