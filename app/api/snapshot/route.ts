import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

// Stores the whole working data set (documents, users, offices) as one JSON record.
// Replace with the normalized tables in prisma/schema.prisma as the next step.
export async function GET() {
  const row = await prisma.appSnapshot.findUnique({ where: { id: 1 } });
  return NextResponse.json(row ? row.data : null);
}

export async function PUT(req: Request) {
  const data = await req.json();
  if (!data || !Array.isArray(data.docs) || !Array.isArray(data.users)) {
    return NextResponse.json({ error: "Invalid snapshot" }, { status: 400 });
  }
  await prisma.appSnapshot.upsert({
    where: { id: 1 },
    create: { id: 1, data },
    update: { data },
  });
  return NextResponse.json({ ok: true });
}
