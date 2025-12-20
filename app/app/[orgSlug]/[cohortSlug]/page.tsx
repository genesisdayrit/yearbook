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

  const tilts = ['tilt-1', 'tilt-2', 'tilt-3', 'tilt-4', 'tilt-5'];
  const accents = ['bg-accent-1', 'bg-accent-2', 'bg-accent-3', 'bg-accent-4', 'bg-accent-5', 'bg-accent-6'];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-12 px-6 bg-paper/50 border-b-2 border-dashed border-ink/20 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative">
          {/* Breadcrumb */}
          <nav 
            className="text-sm text-ink/50 mb-6"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            <Link href="/" className="hover:text-ink hover:underline decoration-wavy">home</Link>
            <span className="mx-2">/</span>
            <Link href={`/${orgSlug}`} className="hover:text-ink hover:underline decoration-wavy">
              {cohort.organization?.name?.toLowerCase()}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink">{cohort.name.toLowerCase()}</span>
          </nav>
          
          <div className="flex flex-col md:flex-row md:items-end gap-6 justify-between">
            <div>
              <div 
                className="inline-block stamp text-sm text-coral mb-4"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {cohort.organization?.name}
              </div>
              
              <h1 
                className="text-5xl md:text-7xl text-ink tracking-wide"
                style={{ fontFamily: "var(--font-title)" }}
              >
                {cohort.name.toUpperCase()}
              </h1>
            </div>
            
            <div 
              className="text-ink/60"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <span className="text-3xl text-ink font-bold">{cohort.members.length}</span>
              <span className="ml-2">
                {cohort.members.length === 1 ? 'person' : 'people'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Members polaroid wall */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="mb-10">
            <h2 
              className="text-2xl text-ink tracking-wide"
              style={{ fontFamily: "var(--font-title)" }}
            >
              THE CLASS
            </h2>
          </div>

          {cohort.members.length === 0 ? (
            <div className="scrapbook-card p-12 text-center max-w-md tilt-1">
              <p 
                className="text-2xl mb-2"
                style={{ fontFamily: "var(--font-handwriting)" }}
              >
                no one here yet
              </p>
              <p className="text-ink/60" style={{ fontFamily: "var(--font-mono)" }}>
                the yearbook is empty
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8">
              {cohort.members.map((member, index) => (
                <Link
                  key={member.id}
                  href={`/${orgSlug}/${cohortSlug}/member/${member.id}`}
                  className={`
                    group polaroid transition-all duration-200 hover:scale-105 hover:z-10
                    ${tilts[index % tilts.length]}
                    animate-fade-up delay-${(index % 5) + 1}
                  `}
                >
                  {/* Photo area */}
                  <div className={`aspect-square ${accents[index % accents.length]} flex items-center justify-center relative overflow-hidden photo-fade`}>
                    {member.profilePhoto ? (
                      <img 
                        src={member.profilePhoto} 
                        alt={`${member.firstName} ${member.lastName}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span 
                        className="text-3xl text-white/80 font-bold"
                        style={{ fontFamily: "var(--font-handwriting)" }}
                      >
                        {member.firstName.charAt(0)}{member.lastName.charAt(0)}
                      </span>
                    )}
                  </div>
                  
                  {/* Name */}
                  <div className="pt-3 text-center">
                    <p 
                      className="text-lg text-ink group-hover:text-coral transition-colors"
                      style={{ fontFamily: "var(--font-handwriting)" }}
                    >
                      {member.firstName} {member.lastName}
                    </p>
                    
                    {member.quote && (
                      <p 
                        className="text-xs text-ink/50 mt-1 line-clamp-2 px-1"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        "{member.quote}"
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
