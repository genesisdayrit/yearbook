import Link from "next/link";
import { notFound } from "next/navigation";
import { getMemberWithSignatures } from "@/lib/db";
import SignatureForm from "./SignatureForm";

interface PageProps {
  params: Promise<{ orgSlug: string; cohortSlug: string; memberId: string }>;
}

export default async function MemberPage({ params }: PageProps) {
  const { orgSlug, cohortSlug, memberId } = await params;
  const member = await getMemberWithSignatures(memberId);

  if (!member || !member.cohort || !member.organization) {
    notFound();
  }

  const accents = ['bg-accent-1', 'bg-accent-2', 'bg-accent-3', 'bg-accent-4', 'bg-accent-5'];
  const accentIndex = member.id.charCodeAt(member.id.length - 1) % accents.length;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-8 px-6 bg-paper/50 border-b-2 border-dashed border-ink/20">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav 
            className="text-sm text-ink/50 mb-4"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            <Link href="/" className="hover:text-ink hover:underline decoration-wavy">home</Link>
            <span className="mx-2">/</span>
            <Link href={`/${orgSlug}`} className="hover:text-ink hover:underline decoration-wavy">
              {member.organization.name.toLowerCase()}
            </Link>
            <span className="mx-2">/</span>
            <Link href={`/${orgSlug}/${cohortSlug}`} className="hover:text-ink hover:underline decoration-wavy">
              {member.cohort.name.toLowerCase()}
            </Link>
          </nav>
        </div>
      </section>

      {/* Profile section */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8 md:gap-12">
            {/* Polaroid portrait */}
            <div className="flex-shrink-0 mx-auto md:mx-0">
              <div className="polaroid tilt-1 tape animate-fade-up">
                <div className={`w-56 h-56 ${accents[accentIndex]} flex items-center justify-center`}>
                  {member.profilePhoto ? (
                    <img 
                      src={member.profilePhoto} 
                      alt={`${member.firstName} ${member.lastName}`}
                      className="w-full h-full object-cover photo-fade"
                    />
                  ) : (
                    <span 
                      className="text-6xl text-white/80 font-bold"
                      style={{ fontFamily: "var(--font-handwriting)" }}
                    >
                      {member.firstName.charAt(0)}{member.lastName.charAt(0)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 animate-fade-up delay-1">
              {/* Stamp */}
              <div 
                className="inline-block stamp text-xs text-coral mb-4"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {member.cohort.name}
              </div>
              
              {/* Name */}
              <h1 
                className="text-4xl md:text-6xl text-ink tracking-wide mb-4"
                style={{ fontFamily: "var(--font-title)" }}
              >
                {member.firstName.toUpperCase()} {member.lastName.toUpperCase()}
              </h1>

              {/* Quote */}
              {member.quote && (
                <div className="retro-quote mb-6">
                  <p 
                    className="text-xl text-ink/80"
                    style={{ fontFamily: "var(--font-handwriting)" }}
                  >
                    {member.quote}
                  </p>
                </div>
              )}

              {/* Bio */}
              {member.bio && (
                <p 
                  className="text-ink/70 leading-relaxed"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {member.bio}
                </p>
              )}
              
              {/* Divider */}
              <div className="my-8 flex items-center gap-4">
                <div className="h-0.5 flex-1 bg-ink/10"></div>
                <div className="w-2 h-2 bg-ink/20 rotate-45"></div>
                <div className="h-0.5 flex-1 bg-ink/10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signatures section */}
      <section className="py-12 px-6 bg-paper/30 notebook-lines">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="mb-8">
            <h2 
              className="text-3xl text-ink tracking-wide"
              style={{ fontFamily: "var(--font-title)" }}
            >
              SIGNATURES
            </h2>
          </div>

          {/* Signature Form */}
          <SignatureForm recipientId={member.id} recipientName={member.firstName} />

          {/* Existing Signatures */}
          <div className="mt-10 space-y-6">
            {member.signatures.length === 0 ? (
              <div className="scrapbook-card p-8 text-center tilt-1">
                <p 
                  className="text-xl text-ink/60"
                  style={{ fontFamily: "var(--font-handwriting)" }}
                >
                  no signatures yet — be the first
                </p>
              </div>
            ) : (
              <>
                <p 
                  className="text-ink/60 text-sm"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  [ {member.signatures.length} signature{member.signatures.length !== 1 ? 's' : ''} ]
                </p>
                
                {member.signatures.map((sig, index) => (
                  <div 
                    key={sig.id} 
                    className={`
                      scrapbook-card p-6 
                      ${index % 2 === 0 ? 'tilt-1' : 'tilt-2'}
                      animate-fade-up delay-${(index % 5) + 1}
                    `}
                  >
                    {/* Message */}
                    <p 
                      className="text-xl text-ink leading-relaxed mb-4"
                      style={{ fontFamily: "var(--font-handwriting)" }}
                    >
                      {sig.message}
                    </p>
                    
                    {/* Author */}
                    <div className="flex items-center gap-3 pt-4 border-t border-dashed border-ink/20">
                      <div className={`w-8 h-8 rounded-full ${accents[(index + 2) % accents.length]} flex items-center justify-center`}>
                        <span className="text-sm text-white font-bold">
                          {sig.author?.firstName?.charAt(0) || '?'}
                        </span>
                      </div>
                      <div>
                        <p 
                          className="text-sm font-medium text-ink"
                          style={{ fontFamily: "var(--font-handwriting)" }}
                        >
                          — {sig.author ? `${sig.author.firstName} ${sig.author.lastName}` : 'anonymous'}
                        </p>
                        <p 
                          className="text-xs text-ink/50"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {new Date(sig.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
