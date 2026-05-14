"use server";

import { revalidatePath } from "next/cache";
import { serverOrigin } from "@/lib/server-origin";

export async function addProject(formData: FormData) {
  const name = formData.get("name") as string;
  const color = formData.get("color") as string;
  const origin = await serverOrigin();
  await fetch(`${origin}/api/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, color }),
  });
  revalidatePath("/dashboard");
}

export async function renameProject(formData: FormData) {
  const id = formData.get("id") as string;
  const newName = formData.get("newName") as string;
  const color = formData.get("color") as string;
  const origin = await serverOrigin();
  await fetch(`${origin}/api/projects/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: newName, color }),
  });
  revalidatePath("/dashboard");
  revalidatePath(`/projects/${id}`);
}

export async function deleteProject(formData: FormData) {
  const id = formData.get("id") as string;
  const origin = await serverOrigin();
  await fetch(`${origin}/api/projects/${id}`, { method: "DELETE" });
  revalidatePath("/dashboard");
}
