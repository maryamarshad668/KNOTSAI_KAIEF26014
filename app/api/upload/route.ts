import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { v4 as uuidv4 } from "uuid";
import { authOptions } from "@/lib/auth";
import { parseDocument } from "@/lib/parseDocument";
import { chunkText } from "@/lib/chunk";
import { embedBatch } from "@/lib/gemini";
import { getChunksCollection, getDocumentsCollection } from "@/lib/astra";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const allowed = ["application/pdf", "text/plain"];
  if (!allowed.includes(file.type)) {
    return NextResponse.json({ error: "Unsupported file type" }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const text = await parseDocument(buffer, file.type);
  if (!text || text.trim().length === 0) {
    return NextResponse.json({ error: "Could not extract text" }, { status: 422 });
  }

  const chunks = await chunkText(text);
  const embeddings = await embedBatch(chunks);
  const documentId = uuidv4();
  const userId = (session.user as any).id;

  const chunksCollection = await getChunksCollection();
  const records = chunks.map((chunk, i) => ({
    documentId,
    userId,
    filename: file.name,
    text: chunk,
    $vector: embeddings[i]
  }));

  const batchSize = 20;
  for (let i = 0; i < records.length; i += batchSize) {
    await chunksCollection.insertMany(records.slice(i, i + batchSize));
  }

  const documentsCollection = await getDocumentsCollection();
  await documentsCollection.insertOne({
    _id: documentId,
    userId,
    filename: file.name,
    fileType: file.type,
    chunkCount: chunks.length,
    createdAt: new Date().toISOString()
  });

  return NextResponse.json({ documentId, chunkCount: chunks.length });
}
