"use server";

import { revalidatePath } from "next/cache";
import { promises as fs } from "fs";
import path from "path";
import type { Database, CohortMember, Signature } from "@/lib/types";

// Use process.cwd() which in Next.js is the project root
const DB_PATH = path.join(process.cwd(), "data", "db.json");

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

async function readDb(): Promise<Database> {
  try {
    const data = await fs.readFile(DB_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading database from:", DB_PATH, error);
    return {
      organizations: [],
      cohorts: [],
      cohortMembers: [],
      photos: [],
      signatures: [],
    };
  }
}

async function writeDb(db: Database): Promise<void> {
  const dir = path.dirname(DB_PATH);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
}

interface SignYearbookInput {
  recipientId: string;
  authorName: string;
  message: string;
}

export async function signYearbook(input: SignYearbookInput): Promise<{ success?: boolean; error?: string }> {
  const { recipientId, authorName, message } = input;

  if (!authorName.trim()) {
    return { error: "Please enter your name" };
  }

  if (!message.trim()) {
    return { error: "Please enter a message" };
  }

  if (message.length > 500) {
    return { error: "Message is too long (max 500 characters)" };
  }

  const db = await readDb();

  // Find or create the author as a temporary member
  const nameParts = authorName.trim().split(" ");
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(" ") || "";

  // Find the recipient to get their cohort
  const recipient = db.cohortMembers.find(m => m.id === recipientId);
  if (!recipient) {
    return { error: "Recipient not found" };
  }

  // Check if author already exists in this cohort
  let author: CohortMember | undefined = db.cohortMembers.find(
    m => m.cohortId === recipient.cohortId && 
         m.firstName.toLowerCase() === firstName.toLowerCase() &&
         m.lastName.toLowerCase() === lastName.toLowerCase()
  );

  // Create author if they don't exist
  if (!author) {
    author = {
      id: generateId(),
      firstName,
      lastName,
      cohortId: recipient.cohortId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.cohortMembers.push(author);
  }

  // Check if this author already signed this recipient's yearbook
  const existingSignature = db.signatures.find(
    s => s.authorId === author!.id && s.recipientId === recipientId
  );

  if (existingSignature) {
    return { error: "You have already signed this yearbook!" };
  }

  // Create the signature
  const signature: Signature = {
    id: generateId(),
    message: message.trim(),
    authorId: author.id,
    recipientId,
    createdAt: new Date().toISOString(),
  };

  db.signatures.push(signature);
  
  try {
    await writeDb(db);
  } catch (error) {
    console.error("Error writing to database:", error);
    return { error: "Failed to save signature. Please try again." };
  }

  // Revalidate the page to show the new signature
  revalidatePath(`/`);

  return { success: true };
}
