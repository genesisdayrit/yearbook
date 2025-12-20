import Link from "next/link";
import { getOrganizations } from "@/lib/db";

export default async function HomePage() {
  const organizations = await getOrganizations();

  const tilts = ['tilt-1', 'tilt-2', 'tilt-3', 'tilt-4', 'tilt-5'];
  const accents = ['bg-accent-1', 'bg-accent-2', 'bg-accent-3', 'bg-accent-4', 'bg-accent-5', 'bg-accent-6'];

  return (
    <div className="min-h-screen">
      {/* Hero section */}
      <section className="py-16 md:py-24 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative">
          {/* Main title */}
          <div className="mb-8 animate-fade-up">
            <span 
              className="inline-block text-7xl md:text-9xl text-ink tracking-wider"
              style={{ fontFamily: "var(--font-title)" }}
            >
              YEARBOOK
            </span>
          </div>
          
          {/* Subtitle */}
          <p 
            className="text-lg md:text-xl text-ink/70 mb-6 animate-fade-up delay-1"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            [ a place for memories & signatures ]
          </p>
          
          {/* Tagline */}
          <p 
            className="text-2xl md:text-3xl text-ink/80 mb-10 animate-fade-up delay-2"
            style={{ fontFamily: "var(--font-handwriting)" }}
          >
            don't forget to sign mine
          </p>
          
          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 justify-center animate-fade-up delay-3">
            <Link href="#orgs" className="btn-retro doodle-arrow">
              browse yearbooks
            </Link>
            <Link href="/about" className="btn-outline">
              what is this?
            </Link>
          </div>
        </div>
        
        {/* Decorative polaroids */}
        <div className="hidden lg:block absolute -bottom-10 -left-10 polaroid tilt-1 w-32 opacity-60">
          <div className="aspect-square bg-dusty-rose/30"></div>
        </div>
        <div className="hidden lg:block absolute top-1/3 -right-5 polaroid tilt-4 w-28 opacity-50">
          <div className="aspect-square bg-sky/30"></div>
        </div>
      </section>

      {/* Organizations section */}
      <section id="orgs" className="py-16 px-6 bg-paper/50">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-0.5 w-12 bg-ink/30"></div>
              <span 
                className="text-sm uppercase tracking-widest text-ink/60"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                select
              </span>
            </div>
            <h2 
              className="text-5xl md:text-6xl text-ink tracking-wide"
              style={{ fontFamily: "var(--font-title)" }}
            >
              ORGANIZATIONS
            </h2>
          </div>

          {organizations.length === 0 ? (
            <div className="scrapbook-card p-12 text-center max-w-md mx-auto tilt-1">
              <p className="text-2xl mb-2" style={{ fontFamily: "var(--font-handwriting)" }}>
                nothing here yet
              </p>
              <p className="text-ink/60" style={{ fontFamily: "var(--font-mono)" }}>
                add some orgs to get started
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {organizations.map((org, index) => (
                <Link
                  key={org.id}
                  href={`/${org.slug}`}
                  className={`
                    scrapbook-card p-6 transition-all duration-200
                    ${tilts[index % tilts.length]}
                    animate-fade-up delay-${(index % 5) + 1}
                  `}
                >
                  {/* Washi tape decoration */}
                  <div className={`washi-tape ${index % 2 === 0 ? 'washi-pink' : 'washi-blue'} w-20 -top-2 left-4`}></div>
                  
                  <div className="flex items-start gap-4 pt-4">
                    {/* Polaroid-style logo */}
                    <div className="polaroid w-20 flex-shrink-0">
                      <div className={`aspect-square ${accents[index % accents.length]} flex items-center justify-center`}>
                        <span className="text-3xl text-white/90 font-bold">
                          {org.name.charAt(0)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex-1 pt-2">
                      <h3 
                        className="text-2xl font-bold text-ink mb-1"
                        style={{ fontFamily: "var(--font-handwriting)" }}
                      >
                        {org.name}
                      </h3>
                      
                      {org.description && (
                        <p className="text-ink/60 text-sm" style={{ fontFamily: "var(--font-mono)" }}>
                          {org.description}
                        </p>
                      )}
                      
                      <div 
                        className="mt-4 text-coral text-sm doodle-arrow"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        view yearbooks
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="scrapbook-card p-6 tilt-2 tape animate-fade-up delay-1">
              <h3 
                className="text-xl font-bold text-ink mb-2"
                style={{ fontFamily: "var(--font-handwriting)" }}
              >
                sign yearbooks
              </h3>
              <p className="text-ink/60 text-sm" style={{ fontFamily: "var(--font-mono)" }}>
                leave messages for your friends like the old days
              </p>
            </div>
            
            <div className="scrapbook-card p-6 tilt-4 tape animate-fade-up delay-2">
              <h3 
                className="text-xl font-bold text-ink mb-2"
                style={{ fontFamily: "var(--font-handwriting)" }}
              >
                share photos
              </h3>
              <p className="text-ink/60 text-sm" style={{ fontFamily: "var(--font-mono)" }}>
                polaroids and memories from the year
              </p>
            </div>
            
            <div className="scrapbook-card p-6 tilt-1 tape animate-fade-up delay-3">
              <h3 
                className="text-xl font-bold text-ink mb-2"
                style={{ fontFamily: "var(--font-handwriting)" }}
              >
                keep forever
              </h3>
              <p className="text-ink/60 text-sm" style={{ fontFamily: "var(--font-mono)" }}>
                digital memories that last
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
