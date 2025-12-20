export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 px-6 bg-paper/50 border-b-2 border-dashed border-ink/20 relative overflow-hidden">
        <div className="max-w-3xl mx-auto text-center">
          <h1 
            className="text-6xl md:text-7xl text-ink tracking-wide mb-4"
            style={{ fontFamily: "var(--font-title)" }}
          >
            ABOUT
          </h1>
          <p 
            className="text-ink/60"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            [ what this is ]
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Main card */}
          <div className="scrapbook-card p-8 mb-8 tilt-1 animate-fade-up">
            <p 
              className="text-2xl text-ink leading-relaxed mb-6"
              style={{ fontFamily: "var(--font-handwriting)" }}
            >
              remember passing around yearbooks at the end of the year? 
              getting people to sign them with messages and inside jokes? 
            </p>
            
            <p 
              className="text-ink/70 leading-relaxed"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              this is that, but online. a digital scrapbook for schools, 
              bootcamps, groups, whatever. sign each other's pages,
              leave memories, keep them forever.
            </p>
          </div>

          {/* Feature cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="scrapbook-card p-6 tilt-2 tape animate-fade-up delay-1">
              <h3 
                className="text-xl font-bold text-ink mb-2"
                style={{ fontFamily: "var(--font-handwriting)" }}
              >
                organizations
              </h3>
              <p 
                className="text-ink/60 text-sm"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                schools, bootcamps, clubs — 
                anywhere people graduate together
              </p>
            </div>
            
            <div className="scrapbook-card p-6 tilt-4 tape animate-fade-up delay-2">
              <h3 
                className="text-xl font-bold text-ink mb-2"
                style={{ fontFamily: "var(--font-handwriting)" }}
              >
                cohorts
              </h3>
              <p 
                className="text-ink/60 text-sm"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                class of 2024, spring batch, 
                group 7... you get it
              </p>
            </div>
            
            <div className="scrapbook-card p-6 tilt-1 tape animate-fade-up delay-3">
              <h3 
                className="text-xl font-bold text-ink mb-2"
                style={{ fontFamily: "var(--font-handwriting)" }}
              >
                profiles
              </h3>
              <p 
                className="text-ink/60 text-sm"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                everyone gets a page with 
                their photo, bio, and quote
              </p>
            </div>
            
            <div className="scrapbook-card p-6 tilt-3 tape animate-fade-up delay-4">
              <h3 
                className="text-xl font-bold text-ink mb-2"
                style={{ fontFamily: "var(--font-handwriting)" }}
              >
                signatures
              </h3>
              <p 
                className="text-ink/60 text-sm"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                sign your friends' yearbooks 
                with messages they'll keep
              </p>
            </div>
          </div>

          {/* Tech note */}
          <div className="scrapbook-card p-6 tilt-2 animate-fade-up delay-5">
            <p 
              className="text-ink/60 text-sm"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <span className="text-ink">built with:</span> next.js 15, react 19, 
              tailwind css. data saved in a json file for simplicity.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
