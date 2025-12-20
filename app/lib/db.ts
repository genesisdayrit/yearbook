import { promises as fs } from "fs";
import path from "path";
import type {
  Database,
  Organization,
  Cohort,
  CohortMember,
  Photo,
  Signature,
} from "./types";

// ─────────────────────────────────────────────────────────────
// JSON File Database
// ─────────────────────────────────────────────────────────────

// Use process.cwd() which in Next.js is the project root (where package.json is)
const DB_PATH = path.join(process.cwd(), "data", "db.json");

// Generate a simple unique ID
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Get current timestamp
function now(): string {
  return new Date().toISOString();
}

// Read the database
async function readDb(): Promise<Database> {
  try {
    const data = await fs.readFile(DB_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading database from:", DB_PATH, error);
    // Return empty database if file doesn't exist
    return {
      organizations: [],
      cohorts: [],
      cohortMembers: [],
      photos: [],
      signatures: [],
    };
  }
}

// Write to the database
async function writeDb(db: Database): Promise<void> {
  const dir = path.dirname(DB_PATH);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
}

// ─────────────────────────────────────────────────────────────
// Organizations
// ─────────────────────────────────────────────────────────────

export async function getOrganizations(): Promise<Organization[]> {
  const db = await readDb();
  return db.organizations;
}

export async function getOrganization(
  slug: string
): Promise<Organization | undefined> {
  const db = await readDb();
  return db.organizations.find((o) => o.slug === slug);
}

export async function createOrganization(
  data: Omit<Organization, "id" | "createdAt" | "updatedAt">
): Promise<Organization> {
  const db = await readDb();
  const org: Organization = {
    ...data,
    id: generateId(),
    createdAt: now(),
    updatedAt: now(),
  };
  db.organizations.push(org);
  await writeDb(db);
  return org;
}

// ─────────────────────────────────────────────────────────────
// Cohorts
// ─────────────────────────────────────────────────────────────

export async function getCohorts(organizationId: string): Promise<Cohort[]> {
  const db = await readDb();
  return db.cohorts.filter((c) => c.organizationId === organizationId);
}

export async function getCohort(
  organizationSlug: string,
  cohortSlug: string
): Promise<Cohort | undefined> {
  const db = await readDb();
  const org = db.organizations.find((o) => o.slug === organizationSlug);
  if (!org) return undefined;
  return db.cohorts.find(
    (c) => c.organizationId === org.id && c.slug === cohortSlug
  );
}

export async function createCohort(
  data: Omit<Cohort, "id" | "createdAt" | "updatedAt">
): Promise<Cohort> {
  const db = await readDb();
  const cohort: Cohort = {
    ...data,
    id: generateId(),
    createdAt: now(),
    updatedAt: now(),
  };
  db.cohorts.push(cohort);
  await writeDb(db);
  return cohort;
}

// ─────────────────────────────────────────────────────────────
// Cohort Members
// ─────────────────────────────────────────────────────────────

export async function getCohortMembers(cohortId: string): Promise<CohortMember[]> {
  const db = await readDb();
  return db.cohortMembers.filter((m) => m.cohortId === cohortId);
}

export async function getCohortMember(id: string): Promise<CohortMember | undefined> {
  const db = await readDb();
  return db.cohortMembers.find((m) => m.id === id);
}

export async function createCohortMember(
  data: Omit<CohortMember, "id" | "createdAt" | "updatedAt">
): Promise<CohortMember> {
  const db = await readDb();
  const member: CohortMember = {
    ...data,
    id: generateId(),
    createdAt: now(),
    updatedAt: now(),
  };
  db.cohortMembers.push(member);
  await writeDb(db);
  return member;
}

// ─────────────────────────────────────────────────────────────
// Photos
// ─────────────────────────────────────────────────────────────

export async function getPhotos(memberId: string): Promise<Photo[]> {
  const db = await readDb();
  return db.photos.filter((p) => p.uploadedById === memberId);
}

export async function createPhoto(
  data: Omit<Photo, "id" | "uploadedAt">
): Promise<Photo> {
  const db = await readDb();
  const photo: Photo = {
    ...data,
    id: generateId(),
    uploadedAt: now(),
  };
  db.photos.push(photo);
  await writeDb(db);
  return photo;
}

// ─────────────────────────────────────────────────────────────
// Signatures
// ─────────────────────────────────────────────────────────────

export async function getSignaturesForMember(
  recipientId: string
): Promise<Signature[]> {
  const db = await readDb();
  return db.signatures.filter((s) => s.recipientId === recipientId);
}

export async function getSignaturesByMember(
  authorId: string
): Promise<Signature[]> {
  const db = await readDb();
  return db.signatures.filter((s) => s.authorId === authorId);
}

export async function createSignature(
  data: Omit<Signature, "id" | "createdAt">
): Promise<Signature> {
  const db = await readDb();
  
  // Check if signature already exists
  const existing = db.signatures.find(
    (s) => s.authorId === data.authorId && s.recipientId === data.recipientId
  );
  if (existing) {
    throw new Error("You have already signed this person's yearbook");
  }
  
  const signature: Signature = {
    ...data,
    id: generateId(),
    createdAt: now(),
  };
  db.signatures.push(signature);
  await writeDb(db);
  return signature;
}

// ─────────────────────────────────────────────────────────────
// Utility: Get full data with relations
// ─────────────────────────────────────────────────────────────

export async function getOrganizationWithCohorts(slug: string) {
  const db = await readDb();
  const org = db.organizations.find((o) => o.slug === slug);
  if (!org) return null;
  
  const cohorts = db.cohorts.filter((c) => c.organizationId === org.id);
  return { ...org, cohorts };
}

export async function getCohortWithMembers(
  organizationSlug: string,
  cohortSlug: string
) {
  const db = await readDb();
  const org = db.organizations.find((o) => o.slug === organizationSlug);
  if (!org) return null;
  
  const cohort = db.cohorts.find(
    (c) => c.organizationId === org.id && c.slug === cohortSlug
  );
  if (!cohort) return null;
  
  const members = db.cohortMembers.filter((m) => m.cohortId === cohort.id);
  return { ...cohort, organization: org, members };
}

export async function getMemberWithSignatures(memberId: string) {
  const db = await readDb();
  const member = db.cohortMembers.find((m) => m.id === memberId);
  if (!member) return null;
  
  const cohort = db.cohorts.find((c) => c.id === member.cohortId);
  const org = cohort
    ? db.organizations.find((o) => o.id === cohort.organizationId)
    : null;
  
  const signatures = db.signatures
    .filter((s) => s.recipientId === memberId)
    .map((s) => {
      const author = db.cohortMembers.find((m) => m.id === s.authorId);
      return { ...s, author };
    });
  
  const photos = db.photos.filter((p) => p.uploadedById === memberId);
  
  return { ...member, cohort, organization: org, signatures, photos };
}
