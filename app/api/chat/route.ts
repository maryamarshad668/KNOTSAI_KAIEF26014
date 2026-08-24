import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { embedText, chatModel } from "@/lib/gemini";
import { getChunksCollection } from "@/lib/astra";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { documentId, messages } = await req.json();
  const userId = (session.user as any).id;
  const lastMessage = messages[messages.length - 1];

  const queryVector = await embedText(lastMessage.content);
  const chunksCollection = await getChunksCollection();
  const cursor = chunksCollection.find(
    { documentId, userId },
    { sort: { $vector: queryVector }, limit: 6, includeSimilarity: true }
  );
  const results = await cursor.toArray();

  const context = results.map((r: any) => r.text).join("\n---\n");
  const sources = results.map((r: any) => r.text.slice(0, 120));

  const systemPrompt = `You are Knots AI, a knowledgeable assistant answering questions strictly using the provided context from the user's uploaded document. If the answer is not contained in the context, say you don't have enough information. Always respond in clear markdown.\n\nCONTEXT:\n${context}`;

  const history = messages.slice(0, -1).map((m: any) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }]
  }));

  const chat = chatModel.startChat({
    history,
    systemInstruction: { role: "system", parts: [{ text: systemPrompt }] }
  } as any);

  const streamResult = await chat.sendMessageStream(lastMessage.content);

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      controller.enqueue(encoder.encode(`__SOURCES__${JSON.stringify(sources)}__ENDSOURCES__`));
      for await (const chunk of streamResult.stream) {
        const text = chunk.text();
        if (text) controller.enqueue(encoder.encode(text));
      }
      controller.close();
    }
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
