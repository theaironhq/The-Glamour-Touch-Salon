import { Award, Users, Clock, ThumbsUp } from "lucide-react"

const stats = [
  { icon: Award, value: "10+", label: "Years Experience" },
  { icon: Users, value: "5000+", label: "Happy Clients" },
  { icon: Clock, value: "7 Days", label: "Open Weekly" },
  { icon: ThumbsUp, value: "100%", label: "Satisfaction" },
]

export function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-primary text-sm font-medium tracking-wider uppercase mb-3 block">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
              Your Trusted Beauty Destination
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Welcome to <span className="text-primary font-medium">Glamour Touch Salon</span>, 
                your premier beauty destination in Narela, Delhi. For over a decade, we have been 
                transforming looks and boosting confidence with our exceptional beauty services.
              </p>
              <p>
                Our team of skilled professionals is dedicated to providing personalized care 
                and attention to each client. We use only premium quality products and stay 
                updated with the latest trends and techniques in the beauty industry.
              </p>
              <p>
                Whether you&apos;re preparing for a special occasion or simply want to pamper 
                yourself, we&apos;re here to make you look and feel your absolute best.
              </p>
            </div>

            {/* Features List */}
            <div className="mt-8 space-y-3">
              {[
                "Premium quality products & equipment",
                "Experienced & certified professionals",
                "Hygienic & comfortable environment",
                "Affordable pricing for all services",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-foreground/90">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats & Image Area */}
          <div className="space-y-8">
            {/* Decorative Card */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary border border-border">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
                    <Award className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-2">
                    Excellence in Beauty
                  </h3>
                  <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                    Committed to delivering the highest quality beauty services since 2014
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-xl bg-card border border-border text-center group hover:border-primary/50 transition-colors"
                >
                  <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
