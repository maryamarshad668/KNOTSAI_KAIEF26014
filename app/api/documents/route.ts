import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getDocumentsCollection } from "@/lib/astra";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const userId = (session.user as any).id;
  const documentsCollection = await getDocumentsCollection();
  const cursor = documentsCollection.find({ userId });
  const documents = await cursor.toArray();
  documents.sort((a: any, b: any) => (a.createdAt < b.createdAt ? 1 : -1));
  return NextResponse.json({ documents });
}
