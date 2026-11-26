import Link from "next/link";

export default function Home() {
  return (
    <div className="card center">
      <h1>🍕 Welcome to Pizza Palace</h1>
      <p>The tastiest pizza shop with the <em>worst</em> security.</p>
      <p>Log in, order pizza, and then... try changing the URL. 😈</p>
      <Link href="/login" className="btn">Login →</Link>
    </div>
  );
}
