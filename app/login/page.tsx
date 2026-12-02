import { users } from "@/lib/data";
import { loginAs } from "@/lib/actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const failedId = sp.error ? Number(sp.user) : null;

  return (
    <div className="card center">
      <h1>Who are you?</h1>
      <p>Password daal kar login karo — yeh <strong>Authentication</strong> hai.</p>

      <div className="row">
        {users.map((u) => (
          <form key={u.id} className={failedId === u.id ? "login failed" : "login"} action={loginAs}>
            <input type="hidden" name="userId" value={u.id} />
            <span className="emoji">{u.emoji}</span>
            <span className="name">{u.name}</span>
            <small>{u.role}</small>
            <input
              type="password"
              name="password"
              placeholder="Password"
              autoComplete="off"
              required
            />
            <button>Log in</button>
            {failedId === u.id && <span className="pw-error">❌ Ghalat password</span>}
            <span className="pw-hint">demo password: {u.password}</span>
          </form>
        ))}
      </div>

      <div className="hint">
        <strong>Dhyan se:</strong> password sahi hona sirf itna kehta hai ke{" "}
        <em>tum kaun ho</em>. Yeh <strong>nahi</strong> kehta ke tumhein{" "}
        <em>kya dekhne ki ijazat hai</em> — woh <strong>Authorisation</strong> hai,
        aur uska check alag se lagana parta hai. Login ke baad hi yeh demo shuru
        hoti hai: Ali ka password bilkul sahi hoga, phir bhi woh Sara ka order
        khol lega.
      </div>
    </div>
  );
}
