import { redirect } from "next/navigation";
import { getCurrentUser, isSecureMode } from "@/lib/auth";
import { orders, users, getUser } from "@/lib/data";
import Forbidden from "@/components/Forbidden";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  // ---------------- THE IMPORTANT PART ----------------
  // VULNERABLE: anyone who knows the URL /admin can open it.
  // SECURE:     only users with role === "admin" may enter.
  const secure = await isSecureMode();
  if (secure && user.role !== "admin") {
    return <Forbidden reason={`${user.name}, you are a "${user.role}", not an admin.`} />;
  }
  // ----------------------------------------------------

  const intruder = user.role !== "admin";

  return (
    <div className={intruder ? "card stolen" : "card"}>
      {intruder && <div className="banner">😱 A normal user is inside the admin panel! Broken access control.</div>}
      <h1>🕴️ Admin Panel</h1>
      <h2>All customers</h2>
      <ul className="list">
        {users.map((u) => <li key={u.id}>{u.emoji} {u.name} — {u.role}</li>)}
      </ul>
      <h2>All orders (with secret notes)</h2>
      <table>
        <thead><tr><th>#</th><th>Pizza</th><th>Owner</th><th>Secret note</th><th></th></tr></thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.pizza}</td>
              <td>{getUser(o.userId)?.name}</td>
              <td>{o.secretNote}</td>
              <td><button className="danger" disabled>🗑 Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
