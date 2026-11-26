import Link from "next/link";
import { getCurrentUser, isSecureMode } from "@/lib/auth";
import { logout, toggleMode } from "@/lib/actions";

export default async function Header() {
  const user = await getCurrentUser();
  const secure = await isSecureMode();

  return (
    <header className="header">
      <Link href="/" className="logo">🍕 Pizza Palace</Link>

      <nav>
        <Link href="/orders">My Orders</Link>
        <Link href="/admin">Admin</Link>
      </nav>

      <form action={toggleMode}>
        <button className={secure ? "mode secure" : "mode vulnerable"}>
          {secure ? "🔒 SECURE MODE" : "🔓 VULNERABLE MODE"}
        </button>
      </form>

      {user ? (
        <form action={logout} className="who">
          <span>{user.emoji} {user.name} <small>({user.role})</small></span>
          <button className="ghost">Logout</button>
        </form>
      ) : (
        <Link href="/login" className="who">Login</Link>
      )}
    </header>
  );
}
