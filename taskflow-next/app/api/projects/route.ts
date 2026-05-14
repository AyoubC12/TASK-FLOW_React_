import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "db.json");

type DbShape = {
  users: unknown[];
  projects: { id: string; name: string; color: string }[];
  columns?: unknown[];
};

function readDB(): DbShape {
  const data = JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
  return data;
}

function writeDB(data: DbShape) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export async function GET() {
  const db = readDB();
  return NextResponse.json(db.projects);
}

export async function POST(request: Request) {
  const body = (await request.json()) as { name?: string; color?: string };
  const db = readDB();
  const newProject = {
    id: String(Date.now()),
    name: body.name ?? "",
    color: body.color ?? "#3498db",
  };
  db.projects.push(newProject);
  writeDB(db);
  return NextResponse.json(newProject, { status: 201 });
}
