"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, MessageSquare } from "lucide-react";
import FileUpload from "@/components/FileUpload";
import { DocumentSkeleton } from "@/components/LoadingSkeleton";
import { KnowledgeDocument } from "@/types";

export default function DashboardPage() {
  const [documents, setDocuments] = useState<KnowledgeDocument[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadDocuments() {
    setLoading(true);
    const res = await fetch("/api/documents");
    const data = await res.json();
    setDocuments(data.documents || []);
    setLoading(false);
  }

  useEffect(() => {
    loadDocuments();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Your Knowledge Base</h1>
      <div className="mb-10">
        <FileUpload onUploaded={loadDocuments} />
      </div>
      {loading ? (
        <DocumentSkeleton />
      ) : documents.length === 0 ? (
        <p className="text-gray-400">No documents yet. Upload one to get started.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {documents.map((doc) => (
            <Link
              key={doc._id}
              href={`/chat/${doc._id}`}
              className="bg-panel border border-border rounded-xl p-5 hover:border-accent transition"
            >
              <FileText className="text-accent2 mb-3" size={22} />
              <h3 className="font-semibold truncate">{doc.filename}</h3>
              <p className="text-sm text-gray-400 mt-1">{doc.chunkCount} chunks</p>
              <div className="flex items-center gap-1 text-accent text-sm mt-4">
                <MessageSquare size={14} /> Chat with this document
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
