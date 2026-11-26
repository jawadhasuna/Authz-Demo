"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAs(formData: FormData) {
  const jar = await cookies();
  jar.set("userId", String(formData.get("userId")));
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
