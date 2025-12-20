import Link from "next/link";
import { notFound } from "next/navigation";
import { getCohortWithMembers } from "@/lib/db";

interface PageProps {
  params: Promise<{ orgSlug: string; cohortSlug: string }>;
}

export default async function CohortPage({ params }: PageProps) {
  const { orgSlug, cohortSlug } = await params;
  const cohort = await getCohortWithMembers(orgSlug, cohortSlug);

  if (!cohort) {
    notFound();
  }

  // Generate initials for avatar
  const getInitials = (first: string, last: string) => 
    `${first.charAt(0)}${last.charAt(0)}`;

  return (
    <div className="bg-ivory min-h-screen">
      {/* Hero section */}
      <section className="relative h-[60vh] flex items-end overflow-hidden">
        {/* Background */}
        <div 
          className="absolute inset-0 bg-forest"
          style={{
            backgroundImage: `
              radial-gradient(ellipse at 30% 100%, rgba(184, 115, 51, 0.2) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 40%)
            `
          }}
        />
        
        {/* Large year watermark */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[30vw] font-light text-cream/[0.03] display-text leading-none">
            {cohort.year || cohort.slug}
          </span>
        </div>
        
        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-8 pb-16">
          {/* Breadcrumb */}
          <nav className="text-sm text-cream/50 mb-8 reveal-up">
            <Link href="/" className="hover:text-cream transition-colors">Archive</Link>
            <span className="mx-3">·</span>
            <Link href={`/${orgSlug}`} className="hover:text-cream transition-colors">
              {cohort.organization?.name}
            </Link>
            <span className="mx-3">·</span>
            <span className="text-cream">{cohort.name}</span>
          </nav>
          
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="text-copper text-sm tracking-[0.3em] uppercase mb-4 reveal-up">
                {cohort.organization?.name}
              </p>
              <h1 className="display-text text-cream text-5xl md:text-6xl reveal-up delay-1">
                {cohort.name}
              </h1>
            </div>
            
            <div className="text-cream/60 text-sm reveal-up delay-2">
              <span className="text-cream text-3xl display-text">{cohort.members.length}</span>
              <span className="ml-2">{cohort.members.length === 1 ? 'Member' : 'Members'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Members grid */}
      <section className="py-24 px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="flex items-center justify-between mb-16">
            <div className="flex items-center gap-4">
              <div className="w-12 h-px bg-copper" />
              <p className="text-slate text-sm tracking-[0.2em] uppercase">
                Class Members
              </p>
            </div>
          </div>

          {cohort.members.length === 0 ? (
            <div className="card-elevated rounded-sm p-16 text-center max-w-xl">
              <p className="text-slate text-lg mb-2">No members yet.</p>
              <p className="text-slate/60 text-sm">
                This yearbook is awaiting its first entries.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {cohort.members.map((member, index) => (
                <Link
                  key={member.id}
                  href={`/${orgSlug}/${cohortSlug}/member/${member.id}`}
                  className={`
                    group reveal-up delay-${(index % 5) + 1}
                  `}
                >
                  {/* Portrait */}
                  <div className="portrait-frame aspect-[3/4] rounded-sm mb-4 flex items-center justify-center overflow-hidden">
                    {member.profilePhoto ? (
                      <img 
                        src={member.profilePhoto} 
                        alt={`${member.firstName} ${member.lastName}`}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <span className="text-3xl text-graphite/40 display-text">
                        {getInitials(member.firstName, member.lastName)}
                      </span>
                    )}
                  </div>
                  
                  {/* Name */}
                  <h3 className="display-text text-lg text-charcoal group-hover:text-copper transition-colors">
                    {member.firstName} {member.lastName}
                  </h3>
                  
                  {/* Quote preview */}
                  {member.quote && (
                    <p className="text-slate text-xs mt-1 line-clamp-2 italic">
                      "{member.quote}"
                    </p>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
