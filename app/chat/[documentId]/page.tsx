import Navbar from "@/components/Navbar";
import ChatWindow from "@/components/ChatWindow";

export default function ChatPage({ params }: { params: { documentId: string } }) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <ChatWindow documentId={params.documentId} />
      </main>
    </div>
  );
}
