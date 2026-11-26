import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getOrdersFor } from "@/lib/data";

export default async function OrdersPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const myOrders = getOrdersFor(user.id);

  return (
    <div className="card">
      <h1>{user.emoji} {user.name}'s Orders</h1>
      <ul className="list">
        {myOrders.map((o) => (
          <li key={o.id}>
            <Link href={`/orders/${o.id}`}>
              🍕 {o.pizza} <span className="tag">/orders/{o.id}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="hint">👀 Look at the URL of an order... what if you change the number?</p>
    </div>
  );
}
