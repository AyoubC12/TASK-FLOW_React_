import type { Metadata } from "next";
import "./globals.css";
import { cookies } from "next/headers";
import LogoutButton from "./components/LogoutButton";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "TaskFlow",
    description: "Gestion de projets collaboratifs",
  };
}

function parseSession(value: string | undefined) {
  if (!value) return null;
  try {
    return JSON.parse(value) as { email: string; name: string; role: string };
  } catch {
    return null;
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const session = cookieStore.get("session");
  const user = parseSession(session?.value);

  return (
    <html lang="fr">
      <body>
        <header
          style={{
            background: "#1B8C3E",
            color: "white",
            padding: "1rem 2rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2 style={{ margin: 0, fontWeight: 700 }}>TaskFlow</h2>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <nav style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <a href="/dashboard" style={{ color: "white" }}>
                Dashboard
              </a>
            </nav>
            {user && <span>{user.name}</span>}
            {user && <LogoutButton />}
            {!user && (
              <a href="/login" style={{ color: "white" }}>
                Login
              </a>
            )}
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
