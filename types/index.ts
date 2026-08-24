export interface AppUser {
  id: string;
  email: string;
  name: string;
}

export interface KnowledgeDocument {
  _id: string;
  userId: string;
  filename: string;
  fileType: string;
  chunkCount: number;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
}

export interface ChunkRecord {
  documentId: string;
  userId: string;
  filename: string;
  text: string;
  $vector: number[];
}
