import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrganizationWithCohorts } from "@/lib/db";

interface PageProps {
  params: Promise<{ orgSlug: string }>;
}

export default async function OrganizationPage({ params }: PageProps) {
  const { orgSlug } = await params;
  const org = await getOrganizationWithCohorts(orgSlug);

  if (!org) {
    notFound();
  }

  const tilts = ['tilt-1', 'tilt-2', 'tilt-3', 'tilt-4', 'tilt-5'];
  const accents = ['bg-accent-1', 'bg-accent-2', 'bg-accent-3', 'bg-accent-4', 'bg-accent-5'];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-12 px-6 bg-paper/50 border-b-2 border-dashed border-ink/20 relative">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <nav 
            className="text-sm text-ink/50 mb-6"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            <Link href="/" className="hover:text-ink hover:underline decoration-wavy">home</Link>
            <span className="mx-2">/</span>
            <span className="text-ink">{org.name.toLowerCase()}</span>
          </nav>
          
          <div className="flex items-center gap-6">
            {/* Org logo polaroid */}
            <div className="polaroid tilt-1 hidden md:block">
              <div className="w-24 h-24 bg-mustard flex items-center justify-center">
                <span className="text-4xl text-white font-bold">{org.name.charAt(0)}</span>
              </div>
            </div>
            
            <div>
              <h1 
                className="text-4xl md:text-6xl text-ink tracking-wide"
                style={{ fontFamily: "var(--font-title)" }}
              >
                {org.name.toUpperCase()}
              </h1>
              
              {org.description && (
                <p 
                  className="text-ink/60 mt-2 text-lg"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {org.description}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Yearbooks grid */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section label */}
          <div className="mb-10">
            <h2 
              className="text-3xl text-ink tracking-wide"
              style={{ fontFamily: "var(--font-title)" }}
            >
              SELECT A YEAR
            </h2>
          </div>

          {org.cohorts.length === 0 ? (
            <div className="scrapbook-card p-12 text-center max-w-md tilt-1">
              <p 
                className="text-2xl mb-2"
                style={{ fontFamily: "var(--font-handwriting)" }}
              >
                no yearbooks yet
              </p>
              <p className="text-ink/60" style={{ fontFamily: "var(--font-mono)" }}>
                check back soon
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {org.cohorts.map((cohort, index) => (
                <Link
                  key={cohort.id}
                  href={`/${org.slug}/${cohort.slug}`}
                  className={`
                    group scrapbook-card overflow-hidden transition-all duration-200
                    ${tilts[index % tilts.length]}
                    animate-fade-up delay-${(index % 5) + 1}
                  `}
                >
                  {/* Year cover */}
                  <div className={`${accents[index % accents.length]} p-8 text-center relative`}>
                    <span 
                      className="text-7xl text-white/90 block tracking-wide"
                      style={{ fontFamily: "var(--font-title)" }}
                    >
                      {cohort.year || '??'}
                    </span>
                  </div>
                  
                  {/* Info */}
                  <div className="p-5 bg-aged-white">
                    <h3 
                      className="text-xl font-bold text-ink group-hover:text-coral transition-colors"
                      style={{ fontFamily: "var(--font-handwriting)" }}
                    >
                      {cohort.name}
                    </h3>
                    
                    {cohort.description && (
                      <p 
                        className="text-ink/60 text-sm mt-1 line-clamp-2"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {cohort.description}
                      </p>
                    )}
                    
                    <div 
                      className="mt-4 text-coral text-sm doodle-arrow"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      open yearbook
                    </div>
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
