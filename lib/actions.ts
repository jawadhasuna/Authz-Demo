"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getUser } from "./data";

// ╔═══════════════════════════════════════════════════════════════════════╗
// ║  👇 YEH HAI AUTHENTICATION — "tum kaun ho?"                           ║
// ║     Presentation Slide: "Authentication vs Authorisation"             ║
// ╚═══════════════════════════════════════════════════════════════════════╝
//
// Yahan password check hota hai. Agar password ghalat hai -> andar nahi aa sakte.
// LEKIN -- aur yahi poori presentation ka point hai --
//
//    password sahi hona = AUTHENTICATION  ("tum Ali ho, maan liya")
//    kya dekh sakte ho  = AUTHORISATION   (bilkul alag cheez, alag check)
//
// Ali ka password sahi hai, phir bhi usay Sara ka order NAHI dikhna chahiye.
// Woh check yahan nahi, un do jagahon par hai:
//    app/orders/[id]/page.tsx   -> ownership check (IDOR)
//    app/admin/page.tsx         -> role check (RBAC)
//
// ⚠️ Asli app me: password ko hash kar ke rakho (bcrypt / argon2), aur
//    compare bhi constant-time function se karo. Yahan demo ke liye saada hai.
//
export async function loginAs(formData: FormData) {
  const userId = Number(formData.get("userId"));
  const password = String(formData.get("password") ?? "");
  const user = getUser(userId);

  if (!user || user.password !== password) {
    // Ghalat password -> wapas login page par, error ke saath.
    redirect(`/login?error=1&user=${userId}`);
  }

  const jar = await cookies();
  jar.set("userId", String(user.id));
  redirect("/orders");
}

export async function logout() {
  const jar = await cookies();
  jar.delete("userId");
  redirect("/");
}

export async function toggleMode() {
  const jar = await cookies();
  const current = jar.get("mode")?.value;
  jar.set("mode", current === "secure" ? "vulnerable" : "secure");
}
