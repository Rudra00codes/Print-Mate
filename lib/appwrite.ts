import { Client, Account, Databases, Storage } from "appwrite";

const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT;
const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID;

if (!endpoint || !projectId) {
    console.warn("Appwrite credentials are missing. Check your environment variables.");
}

export const client = new Client();

client
    .setEndpoint(endpoint || "https://cloud.appwrite.io/v1")
    .setProject(projectId || "69344c16003c6cf01b23");

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

// Helper for IDs
export const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || "";
export const STORAGE_BUCKET_ID = process.env.NEXT_PUBLIC_APPWRITE_STORAGE_BUCKET_ID || "";
export const ORDERS_COLLECTION_ID = process.env.NEXT_PUBLIC_APPWRITE_ORDERS_COLLECTION_ID || "orders";
