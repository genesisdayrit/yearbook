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

  return (
    <div className="bg-ivory min-h-screen">
      {/* Hero section */}
      <section className="relative h-[70vh] flex items-end overflow-hidden">
        {/* Background */}
        <div 
          className="absolute inset-0 bg-charcoal"
          style={{
            backgroundImage: `
              radial-gradient(ellipse at 50% 100%, rgba(184, 115, 51, 0.2) 0%, transparent 60%),
              linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.4) 100%)
            `
          }}
        />
        
        {/* Large decorative letter */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
          <span className="text-[40vw] font-light text-cream display-text leading-none">
            {org.name.charAt(0)}
          </span>
        </div>
        
        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-8 pb-16">
          {/* Breadcrumb */}
          <nav className="text-sm text-cream/50 mb-8 reveal-up">
            <Link href="/" className="hover:text-cream transition-colors">Archive</Link>
            <span className="mx-3">·</span>
            <span className="text-cream">{org.name}</span>
          </nav>
          
          <h1 className="display-text text-cream text-5xl md:text-6xl lg:text-7xl mb-4 reveal-up delay-1">
            {org.name}
          </h1>
          
          {org.description && (
            <p className="text-cream/60 text-xl max-w-xl reveal-up delay-2">
              {org.description}
            </p>
          )}
        </div>
        
        {/* Decorative elements */}
        <div className="absolute bottom-0 left-8 w-px h-24 bg-gradient-to-t from-copper to-transparent" />
      </section>

      {/* Cohorts section */}
      <section className="py-24 px-8 bg-parchment texture-overlay">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="flex items-end justify-between mb-16">
            <div>
              <p className="text-copper text-sm tracking-[0.3em] uppercase mb-4">
                Yearbook Collection
              </p>
              <h2 className="display-text text-charcoal text-3xl md:text-4xl">
                Select a Year
              </h2>
            </div>
            <div className="decorative-line w-32 hidden md:block" />
          </div>

          {org.cohorts.length === 0 ? (
            <div className="card-elevated rounded-sm p-16 text-center max-w-xl">
              <p className="text-slate text-lg mb-2">No yearbooks yet.</p>
              <p className="text-slate/60 text-sm">
                This organization's archive is awaiting its first yearbook.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {org.cohorts.map((cohort, index) => (
                <Link
                  key={cohort.id}
                  href={`/${org.slug}/${cohort.slug}`}
                  className={`
                    group card-elevated rounded-sm overflow-hidden
                    reveal-up delay-${(index % 6) + 1}
                  `}
                >
                  {/* Year display */}
                  <div className="aspect-[4/3] bg-charcoal relative flex items-center justify-center">
                    <span className="text-7xl md:text-8xl font-light text-cream/10 display-text group-hover:text-copper/20 transition-colors duration-500">
                      {cohort.year || cohort.slug}
                    </span>
                    
                    {/* Corner accent */}
                    <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-copper/40" />
                    <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-copper/40" />
                  </div>
                  
                  {/* Info */}
                  <div className="p-6">
                    <h3 className="display-text text-xl text-charcoal mb-2 group-hover:text-copper transition-colors">
                      {cohort.name}
                    </h3>
                    
                    {cohort.description && (
                      <p className="text-slate text-sm line-clamp-2 mb-4">
                        {cohort.description}
                      </p>
                    )}
                    
                    <div className="flex items-center text-copper text-sm tracking-wide">
                      <span>Open Yearbook</span>
                      <svg 
                        className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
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
