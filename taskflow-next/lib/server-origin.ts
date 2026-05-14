import { headers } from "next/headers";

/** Base URL du site pour les fetch serveur → routes /api (évite localhost figé en prod). */
export async function serverOrigin(): Promise<string> {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  if (!host) return "http://localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? "http";
  return `${proto}://${host}`;
}
