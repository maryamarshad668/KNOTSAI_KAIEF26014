import { Bot, User } from "lucide-react";
import MarkdownRenderer from "./MarkdownRenderer";
import { ChatMessage } from "@/types";

export default function ChatBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  return (
    <div className={`flex gap-3 items-start ${isUser ? "flex-row-reverse" : ""}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isUser ? "bg-accent" : "bg-accent2"}`}>
        {isUser ? <User size={16} /> : <Bot size={16} />}
      </div>
      <div className={`max-w-[75%] rounded-xl px-4 py-3 ${isUser ? "bg-accent/20 border border-accent/40" : "bg-panel border border-border"}`}>
        <MarkdownRenderer content={message.content} />
        {message.sources && message.sources.length > 0 && (
          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-xs text-gray-500 mb-1">Sources</p>
            <ul className="space-y-1">
              {message.sources.map((s, i) => (
                <li key={i} className="text-xs text-gray-400 truncate">{s}...</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
