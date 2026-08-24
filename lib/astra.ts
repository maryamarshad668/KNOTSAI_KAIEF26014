import { DataAPIClient, Db } from "@datastax/astra-db-ts";

const token = process.env.ASTRA_DB_APPLICATION_TOKEN as string;
const endpoint = process.env.ASTRA_DB_API_ENDPOINT as string;
const namespace = process.env.ASTRA_DB_NAMESPACE || "default_keyspace";

const client = new DataAPIClient(token);
export const db: Db = client.db(endpoint, { namespace });

async function getOrCreateCollection(name: string, options?: any) {
  try {
    return await db.createCollection(name, options);
  } catch {
    return db.collection(name);
  }
}

export async function getUsersCollection() {
  return getOrCreateCollection("users");
}

export async function getDocumentsCollection() {
  return getOrCreateCollection("documents");
}

export async function getChunksCollection() {
  return getOrCreateCollection("chunks", {
    vector: { dimension: 1536, metric: "cosine" }
  });
}
