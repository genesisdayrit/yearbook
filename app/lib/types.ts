// ─────────────────────────────────────────────────────────────
// Yearbook Data Types
// ─────────────────────────────────────────────────────────────

export interface Organization {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Cohort {
  id: string;
  name: string;
  slug: string;
  year?: number;
  description?: string;
  coverImageUrl?: string;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CohortMember {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  bio?: string;
  quote?: string;
  profilePhoto?: string;
  cohortId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Photo {
  id: string;
  url: string;
  caption?: string;
  uploadedById: string;
  uploadedAt: string;
}

export interface Signature {
  id: string;
  message: string;
  authorId: string;
  recipientId: string;
  createdAt: string;
}

// ─────────────────────────────────────────────────────────────
// Database Schema
// ─────────────────────────────────────────────────────────────

export interface Database {
  organizations: Organization[];
  cohorts: Cohort[];
  cohortMembers: CohortMember[];
  photos: Photo[];
  signatures: Signature[];
}



