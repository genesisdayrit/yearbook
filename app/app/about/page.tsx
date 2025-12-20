export default function AboutPage() {
  return (
    <div className="bg-ivory min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <div 
          className="absolute inset-0 bg-midnight"
          style={{
            backgroundImage: `
              radial-gradient(ellipse at 50% 100%, rgba(184, 115, 51, 0.15) 0%, transparent 60%)
            `
          }}
        />
        
        <div className="relative z-10 w-full max-w-4xl mx-auto px-8 pb-16">
          <p className="text-copper text-sm tracking-[0.3em] uppercase mb-6 reveal-up">
            About
          </p>
          <h1 className="display-text text-cream text-5xl md:text-6xl lg:text-7xl reveal-up delay-1">
            The Art of<br />
            <em className="font-normal">Remembering</em>
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 px-8">
        <div className="max-w-3xl mx-auto">
          <div className="prose prose-lg">
            <p className="text-xl text-graphite leading-relaxed mb-8 reveal-up">
              <span className="display-text text-charcoal">Yearbook</span> is a digital platform 
              dedicated to preserving the connections and moments that define our shared experiences.
            </p>

            <p className="text-graphite leading-relaxed mb-8 reveal-up delay-1">
              We believe that the simple act of signing a yearbook—leaving a personal message 
              for a friend, a classmate, a colleague—carries profound meaning. These messages 
              become time capsules, capturing the essence of relationships at a specific moment 
              in our lives.
            </p>

            <div className="my-16 flex items-center gap-6 reveal-up delay-2">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-copper/40 to-transparent" />
              <span className="text-copper text-sm">◆</span>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-copper/40 to-transparent" />
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-2 gap-12 my-16">
            <div className="reveal-up delay-1">
              <div className="text-copper text-3xl mb-4 display-text">01</div>
              <h3 className="display-text text-xl text-charcoal mb-3">Organizations</h3>
              <p className="text-slate leading-relaxed">
                Schools, bootcamps, companies, and communities can create their own 
                yearbook collections, organized by cohort or graduating class.
              </p>
            </div>
            
            <div className="reveal-up delay-2">
              <div className="text-copper text-3xl mb-4 display-text">02</div>
              <h3 className="display-text text-xl text-charcoal mb-3">Member Profiles</h3>
              <p className="text-slate leading-relaxed">
                Each person receives a dedicated page featuring their photo, biography, 
                and a memorable quote that captures their essence.
              </p>
            </div>
            
            <div className="reveal-up delay-3">
              <div className="text-copper text-3xl mb-4 display-text">03</div>
              <h3 className="display-text text-xl text-charcoal mb-3">Digital Signatures</h3>
              <p className="text-slate leading-relaxed">
                Just like passing around a physical yearbook, leave heartfelt messages 
                on your friends' pages that they'll treasure forever.
              </p>
            </div>
            
            <div className="reveal-up delay-4">
              <div className="text-copper text-3xl mb-4 display-text">04</div>
              <h3 className="display-text text-xl text-charcoal mb-3">Eternal Archive</h3>
              <p className="text-slate leading-relaxed">
                Unlike physical yearbooks that fade or get lost, digital yearbooks 
                remain accessible and pristine for years to come.
              </p>
            </div>
          </div>

          {/* Tech note */}
          <div className="card-elevated rounded-sm p-8 reveal-up delay-5">
            <p className="text-slate text-sm">
              <span className="text-charcoal font-medium">Built with care</span> using 
              Next.js 15, React 19, and Tailwind CSS. Data is persisted in a 
              simple JSON file for portability and ease of development.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
