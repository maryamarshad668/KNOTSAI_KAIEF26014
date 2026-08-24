"use client";
import { useState, useRef, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { Send } from "lucide-react";
import ChatBubble from "./ChatBubble";
import { MessageSkeleton } from "./LoadingSkeleton";
import { ChatMessage } from "@/types";

const SUGGESTIONS = ["Summarize this document", "What are the key points?", "List any important dates or numbers"];

export default function ChatWindow({ documentId }: { documentId: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(content: string) {
    if (!content.trim() || streaming) return;
    const userMessage: ChatMessage = { id: uuidv4(), role: "user", content };
    const assistantId = uuidv4();
    setMessages((prev) => [...prev, userMessage, { id: assistantId, role: "assistant", content: "" }]);
    setInput("");
    setStreaming(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ documentId, messages: [...messages, userMessage] })
    });

    if (!res.body) {
      setStreaming(false);
      return;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let full = "";
    let sources: string[] = [];

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      let chunk = decoder.decode(value);

      if (chunk.includes("__SOURCES__")) {
        const match = chunk.match(/__SOURCES__(.*?)__ENDSOURCES__/s);
        if (match) {
          sources = JSON.parse(match[1]);
          chunk = chunk.replace(/__SOURCES__.*?__ENDSOURCES__/s, "");
        }
      }

      full += chunk;
      setMessages((prev) =>
        prev.map((m) => (m.id === assistantId ? { ...m, content: full, sources } : m))
      );
    }

    setStreaming(false);
  }

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
      <div className="flex-1 overflow-y-auto space-y-5 pr-2">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center gap-4">
            <p className="text-gray-400">Ask a question about this document</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="text-sm px-3 py-1.5 rounded-full border border-border hover:border-accent text-gray-300"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m) => (
          <ChatBubble key={m.id} message={m} />
        ))}
        {streaming && messages[messages.length - 1]?.content === "" && <MessageSkeleton />}
        <div ref={bottomRef} />
      </div>
      <form
        onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
        className="mt-4 flex items-center gap-2 bg-panel border border-border rounded-xl px-4 py-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something about this document..."
          className="flex-1 bg-transparent outline-none py-2 text-sm"
        />
        <button type="submit" disabled={streaming} className="text-accent disabled:opacity-40">
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
