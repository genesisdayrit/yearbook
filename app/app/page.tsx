import Link from "next/link";
import { getOrganizations } from "@/lib/db";

export default async function HomePage() {
  const organizations = await getOrganizations();

  return (
    <div className="bg-ivory">
      {/* Hero with parallax */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax background */}
        <div 
          className="absolute inset-0 bg-midnight"
          style={{
            backgroundImage: `
              radial-gradient(ellipse at 30% 20%, rgba(184, 115, 51, 0.15) 0%, transparent 50%),
              radial-gradient(ellipse at 70% 80%, rgba(44, 62, 45, 0.2) 0%, transparent 50%)
            `
          }}
        />
        
        {/* Grain texture */}
        <div className="absolute inset-0 texture-overlay" />
        
        {/* Decorative lines */}
        <div className="absolute top-1/4 left-0 w-32 h-px bg-gradient-to-r from-transparent via-copper/40 to-transparent" />
        <div className="absolute bottom-1/4 right-0 w-48 h-px bg-gradient-to-r from-transparent via-copper/40 to-transparent" />
        
        {/* Content */}
        <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
          <p className="text-copper text-sm tracking-[0.3em] uppercase mb-8 reveal-up">
            Digital Archive
          </p>
          
          <h1 className="display-text text-cream text-5xl md:text-7xl lg:text-8xl mb-8 reveal-up delay-1">
            Moments That<br />
            <em className="font-normal">Define Us</em>
          </h1>
          
          <p className="text-cream/60 text-lg md:text-xl max-w-xl mx-auto mb-12 reveal-up delay-2 body-text">
            A curated collection of yearbooks, preserving the connections 
            and memories that shape our collective story.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center reveal-up delay-3">
            <Link href="#organizations" className="btn-primary">
              Explore Archive
            </Link>
            <Link href="/about" className="btn-secondary border-cream/30 text-cream hover:bg-cream hover:text-charcoal">
              Learn More
            </Link>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
          <div className="scroll-indicator" />
        </div>
      </section>

      {/* Organizations section */}
      <section id="organizations" className="py-32 px-8 bg-parchment texture-overlay">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-20">
            <p className="text-copper text-sm tracking-[0.3em] uppercase mb-4">
              The Collection
            </p>
            <h2 className="display-text text-charcoal text-4xl md:text-5xl mb-6">
              Organizations
            </h2>
            <div className="decorative-line w-24 mx-auto" />
          </div>

          {organizations.length === 0 ? (
            <div className="card-elevated rounded-sm p-16 text-center max-w-xl mx-auto">
              <p className="text-slate text-lg mb-2">No organizations yet.</p>
              <p className="text-slate/60 text-sm">
                The archive awaits its first entries.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {organizations.map((org, index) => (
                <Link
                  key={org.id}
                  href={`/${org.slug}`}
                  className={`
                    group card-elevated rounded-sm overflow-hidden
                    reveal-up delay-${(index % 4) + 1}
                  `}
                >
                  {/* Card header with gradient */}
                  <div 
                    className="h-48 relative"
                    style={{
                      background: index % 2 === 0 
                        ? 'linear-gradient(135deg, #1c1c1c 0%, #3d3d3d 100%)'
                        : 'linear-gradient(135deg, #2c3e2d 0%, #1c1c1c 100%)'
                    }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl font-light text-cream/20 display-text">
                        {org.name.charAt(0)}
                      </span>
                    </div>
                    
                    {/* Decorative corner */}
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-r border-b border-copper/40" />
                  </div>
                  
                  {/* Card content */}
                  <div className="p-8">
                    <h3 className="display-text text-2xl text-charcoal mb-3 group-hover:text-copper transition-colors duration-300">
                      {org.name}
                    </h3>
                    
                    {org.description && (
                      <p className="text-slate text-sm leading-relaxed mb-6">
                        {org.description}
                      </p>
                    )}
                    
                    <div className="flex items-center text-copper text-sm tracking-wide">
                      <span>View Yearbooks</span>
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

      {/* Philosophy section with parallax */}
      <section className="relative py-40 px-8 bg-midnight overflow-hidden">
        {/* Background decoration */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(184, 115, 51, 0.1) 0%, transparent 40%),
              radial-gradient(circle at 80% 50%, rgba(44, 62, 45, 0.15) 0%, transparent 40%)
            `
          }}
        />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="grid md:grid-cols-3 gap-16">
            <div className="reveal-up delay-1">
              <div className="text-copper text-4xl mb-6 display-text">01</div>
              <h3 className="text-cream text-lg mb-3 display-text">Preserve</h3>
              <p className="text-cream/50 text-sm leading-relaxed">
                Archive the moments and faces that defined each chapter of your journey.
              </p>
            </div>
            
            <div className="reveal-up delay-2">
              <div className="text-copper text-4xl mb-6 display-text">02</div>
              <h3 className="text-cream text-lg mb-3 display-text">Connect</h3>
              <p className="text-cream/50 text-sm leading-relaxed">
                Sign yearbooks with heartfelt messages that transcend time.
              </p>
            </div>
            
            <div className="reveal-up delay-3">
              <div className="text-copper text-4xl mb-6 display-text">03</div>
              <h3 className="text-cream text-lg mb-3 display-text">Remember</h3>
              <p className="text-cream/50 text-sm leading-relaxed">
                Revisit the bonds and memories that shaped who you've become.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
