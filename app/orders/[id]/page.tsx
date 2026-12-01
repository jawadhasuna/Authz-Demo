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

  // ╔═══════════════════════════════════════════════════════════════════════╗
  // ║  👇 YEH HAI WOH JAGAH — IDOR ka check (Insecure Direct Object Ref.)   ║
  // ║     Presentation Slide: "IDOR — vulnerable code vs fix"               ║
  // ╚═══════════════════════════════════════════════════════════════════════╝
  //
  // ❌ BEFORE (vulnerable) — server ne poocha hi nahi "yeh order tumhara hai?"
  //
  //    return <OrderDetails order={order} />;   // ID URL se aayi, aur de di
  //
  // ✅ AFTER (fixed) — sirf aik `if`. Ownership check.
  //
  //    if (order.userId !== user.id) return <Forbidden />;
  //
  // 🧪 Is demo me dono ek saath hain, taake button se switch kar sakein:
  //    isSecureMode() == false  ->  BEFORE wala behaviour (hack chalta hai)
  //    isSecureMode() == true   ->  AFTER wala behaviour (403 Forbidden)
  //
  // ✏️ KHUD TRY KARO: neeche se `secure &&` hata do (yani `if (order.userId !== user.id)`)
  //    to check hamesha chalega — website permanently secure ho jayegi.
  //    Ya pora `if` block comment kar do -> website permanently vulnerable ho jayegi.
  //
  const secure = await isSecureMode();
  if (secure && order.userId !== user.id) {
    return <Forbidden reason={`Order #${order.id} is not yours, ${user.name}.`} />;
  }
  // ╚══════════════════════ IDOR check khatam ═══════════════════════════════╝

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
