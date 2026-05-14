"use server";

import fs from "fs";
import path from "path";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const DB_PATH = path.join(process.cwd(), "db.json");

export type LoginState = { error: string } | null;

export async function login(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const raw = fs.readFileSync(DB_PATH, "utf-8");
  const data = JSON.parse(raw) as {
    users: { email: string; password: string; name: string }[];
  };
  const user = data.users?.find((u) => u.email === email);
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
      maxAge: 3600,
      path: "/",
    },
  );
  redirect("/dashboard");
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
  redirect("/login");
}
