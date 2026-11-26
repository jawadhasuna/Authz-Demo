import { users } from "@/lib/data";
import { loginAs } from "@/lib/actions";

export default function LoginPage() {
  return (
    <div className="card center">
      <h1>Who are you?</h1>
      <p>(No password. This is a demo. Please don't do this in real life.)</p>
      <div className="row">
        {users.map((u) => (
          <form key={u.id} action={loginAs}>
            <input type="hidden" name="userId" value={u.id} />
            <button className="btn big">
              <span className="emoji">{u.emoji}</span>
              {u.name}
              <small>{u.role}</small>
            </button>
          </form>
        ))}
      </div>
    </div>
  );
}
