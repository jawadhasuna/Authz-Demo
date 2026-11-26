import { cookies } from "next/headers";
import { getUser } from "./data";

// AUTHENTICATION: who is logged in? (read from a cookie)
export async function getCurrentUser() {
  const jar = await cookies();
  const id = Number(jar.get("userId")?.value);
  return getUser(id) ?? null;
}

// Demo switch: "vulnerable" (default) or "secure"
export async function isSecureMode() {
  const jar = await cookies();
  return jar.get("mode")?.value === "secure";
}
