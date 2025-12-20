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

  const getInitials = (first: string, last: string) => 
    `${first.charAt(0)}${last.charAt(0)}`;

  return (
    <div className="bg-ivory min-h-screen">
      {/* Header with parallax */}
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        {/* Background */}
        <div 
          className="absolute inset-0 bg-charcoal"
          style={{
            backgroundImage: `
              radial-gradient(ellipse at 30% 80%, rgba(184, 115, 51, 0.15) 0%, transparent 50%),
              radial-gradient(ellipse at 70% 20%, rgba(44, 62, 45, 0.2) 0%, transparent 50%)
            `
          }}
        />
        
        {/* Content */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-8 pb-16">
          {/* Breadcrumb */}
          <nav className="text-sm text-cream/50 mb-8 reveal-up">
            <Link href="/" className="hover:text-cream transition-colors">Archive</Link>
            <span className="mx-3">·</span>
            <Link href={`/${orgSlug}`} className="hover:text-cream transition-colors">
              {member.organization.name}
            </Link>
            <span className="mx-3">·</span>
            <Link href={`/${orgSlug}/${cohortSlug}`} className="hover:text-cream transition-colors">
              {member.cohort.name}
            </Link>
          </nav>
          
          <h1 className="display-text text-cream text-4xl md:text-5xl lg:text-6xl reveal-up delay-1">
            {member.firstName} {member.lastName}
          </h1>
        </div>
      </section>

      {/* Profile section */}
      <section className="py-20 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-[280px_1fr] gap-12 md:gap-16">
            {/* Portrait column */}
            <div className="reveal-up">
              <div className="portrait-frame aspect-[3/4] rounded-sm flex items-center justify-center overflow-hidden">
                {member.profilePhoto ? (
                  <img 
                    src={member.profilePhoto} 
                    alt={`${member.firstName} ${member.lastName}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-5xl text-graphite/40 display-text">
                    {getInitials(member.firstName, member.lastName)}
                  </span>
                )}
              </div>
            </div>

            {/* Info column */}
            <div className="reveal-up delay-1">
              <div className="mb-8">
                <p className="text-copper text-sm tracking-[0.2em] uppercase mb-2">
                  {member.cohort.name}
                </p>
                <p className="text-slate text-sm">
                  {member.organization.name}
                </p>
              </div>

              {member.quote && (
                <blockquote className="pull-quote text-2xl md:text-3xl text-charcoal display-text leading-snug mb-8">
                  {member.quote}
                </blockquote>
              )}

              {member.bio && (
                <p className="text-graphite leading-relaxed text-lg">
                  {member.bio}
                </p>
              )}
              
              {/* Decorative divider */}
              <div className="my-12 flex items-center gap-4">
                <div className="flex-1 h-px bg-gradient-to-r from-copper/40 to-transparent" />
                <span className="text-copper text-xs">◆</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signatures section */}
      <section className="py-16 px-8 bg-parchment texture-overlay">
        <div className="max-w-5xl mx-auto">
          {/* Section header */}
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-px bg-copper" />
            <h2 className="display-text text-2xl text-charcoal">
              Yearbook Signatures
            </h2>
          </div>

          {/* Signature Form */}
          <SignatureForm recipientId={member.id} recipientName={member.firstName} />

          {/* Existing Signatures */}
          <div className="mt-12 space-y-6">
            {member.signatures.length === 0 ? (
              <div className="card-elevated rounded-sm p-12 text-center">
                <p className="text-slate">
                  No signatures yet. Be the first to sign {member.firstName}'s yearbook.
                </p>
              </div>
            ) : (
              member.signatures.map((sig, index) => (
                <div 
                  key={sig.id} 
                  className={`
                    card-elevated rounded-sm p-8
                    reveal-up delay-${(index % 4) + 1}
                  `}
                >
                  {/* Message in handwriting style */}
                  <p 
                    className="text-xl text-graphite leading-relaxed mb-6"
                    style={{ fontFamily: "var(--font-handwriting), cursive" }}
                  >
                    {sig.message}
                  </p>
                  
                  {/* Author info */}
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-charcoal/10 flex items-center justify-center">
                      <span className="text-sm text-charcoal/60">
                        {sig.author?.firstName?.charAt(0) || '?'}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-charcoal">
                        {sig.author ? `${sig.author.firstName} ${sig.author.lastName}` : 'Unknown'}
                      </p>
                      <p className="text-xs text-slate">
                        {new Date(sig.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
