import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "db.json");

type Project = { id: string; name: string; color: string };

type DbShape = {
  users: unknown[];
  projects: Project[];
  columns?: unknown[];
};

function readDB(): DbShape {
  return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
}

function writeDB(data: DbShape) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const db = readDB();
  const project = db.projects.find((p) => p.id === id);
  if (!project) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(project);
}

export async function PUT(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const body = (await request.json()) as { name?: string; color?: string };
  const db = readDB();
  const idx = db.projects.findIndex((p) => p.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const current = db.projects[idx];
  const updated: Project = {
    id: current.id,
    name: body.name ?? current.name,
    color: body.color ?? current.color,
  };
  db.projects[idx] = updated;
  writeDB(db);
  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const db = readDB();
  const idx = db.projects.findIndex((p) => p.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  db.projects.splice(idx, 1);
  writeDB(db);
  return new NextResponse(null, { status: 204 });
}
