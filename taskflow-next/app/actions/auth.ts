"use server";

import fs from "fs";
import path from "path";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

function getDbPath(): string {
  const candidates = [
    path.join(process.cwd(), "db.json"),
    path.join(process.cwd(), "taskflow-next", "db.json"),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return candidates[0];
}

export type LoginState =
  | { error: string }
  | { success: true }
  | null;

export async function login(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email et mot de passe requis" };
  }

  let data: { users: { email: string; password: string; name: string }[] };
  try {
    const raw = fs.readFileSync(getDbPath(), "utf-8");
    data = JSON.parse(raw);
  } catch {
    return { error: "Impossible de lire la base utilisateurs" };
  }

  const user = data.users?.find(
    (u) => u.email.trim().toLowerCase() === email,
  );
  if (!user || user.password !== password) {
    return { error: "Email ou mot de passe incorrect" };
  }

  const cookieStore = await cookies();
  cookieStore.set(
    "session",
    JSON.stringify({
      email: user.email,
      name: user.name,
      role: "user",
    }),
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 3600,
      path: "/",
    },
  );

  // Ne pas utiliser redirect() ici : avec useActionState, la redirection
  // est souvent ignorée et le cookie peut ne pas être pris en compte.
  return { success: true };
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
  redirect("/login");
}
