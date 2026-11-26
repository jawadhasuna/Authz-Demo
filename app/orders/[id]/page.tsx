import { redirect } from "next/navigation";
import { getCurrentUser, isSecureMode } from "@/lib/auth";
import { getOrder, getUser } from "@/lib/data";
import Forbidden from "@/components/Forbidden";

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const order = getOrder(Number(id));
  if (!order) return <div className="card"><h1>🤷 Order not found</h1></div>;

  // ---------------- THE IMPORTANT PART ----------------
  // VULNERABLE: we trust the number in the URL and show the order.
  // SECURE:     we check that the order BELONGS to the logged-in user.
  const secure = await isSecureMode();
  if (secure && order.userId !== user.id) {
    return <Forbidden reason={`Order #${order.id} is not yours, ${user.name}.`} />;
  }
  // ----------------------------------------------------

  const owner = getUser(order.userId);
  const stolen = order.userId !== user.id;

  return (
    <div className={stolen ? "card stolen" : "card"}>
      {stolen && <div className="banner">😱 You are looking at {owner?.name}'s order! This is IDOR.</div>}
      <h1>🍕 {order.pizza}</h1>
      <p><b>Order #</b> {order.id}</p>
      <p><b>Owner:</b> {owner?.emoji} {owner?.name}</p>
      <p><b>Price:</b> Rs. {order.price}</p>
      <p><b>Secret note:</b> "{order.secretNote}"</p>
    </div>
  );
}
