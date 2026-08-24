import Link from "next/link";
import { Sparkles, FileText, MessageSquare, ShieldCheck } from "lucide-react";

export default function Home() {
  const features = [
    { icon: FileText, title: "Upload Anything", desc: "PDF and TXT documents parsed and chunked automatically." },
    { icon: Sparkles, title: "Semantic Search", desc: "Vector embeddings stored in AstraDB for accurate retrieval." },
    { icon: MessageSquare, title: "Streaming Chat", desc: "Natural language answers streamed in real time with citations." },
    { icon: ShieldCheck, title: "Secure by Default", desc: "Authenticated sessions and isolated per-user knowledge bases." }
  ];

  return (
    <main className="max-w-6xl mx-auto px-6">
      <nav className="flex items-center justify-between py-6">
        <span className="text-xl font-bold tracking-tight">Knots<span className="text-accent">AI</span></span>
        <div className="flex gap-4">
          <Link href="/login" className="px-4 py-2 rounded-lg text-sm hover:bg-panel">Log In</Link>
          <Link href="/register" className="px-4 py-2 rounded-lg text-sm bg-accent hover:opacity-90">Get Started</Link>
        </div>
      </nav>

      <section className="text-center py-24">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight">
          Chat with your documents,<br /> powered by <span className="text-accent2">RAG</span>.
        </h1>
        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
          Knots AI turns your PDFs and text files into a searchable knowledge base you can query in natural language, with streaming answers and source citations.
        </p>
        <Link href="/register" className="inline-block mt-8 px-8 py-3 rounded-lg bg-accent font-medium hover:opacity-90">
          Start Building
        </Link>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-24">
        {features.map((f) => (
          <div key={f.title} className="bg-panel border border-border rounded-xl p-6">
            <f.icon className="text-accent2 mb-3" size={28} />
            <h3 className="font-semibold mb-2">{f.title}</h3>
            <p className="text-sm text-gray-400">{f.desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
