import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16 md:pt-20 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary via-background to-background" />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-48 h-48 rounded-full bg-primary/5 blur-3xl" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          {/* Decorative Line */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-12 h-px bg-primary/50" />
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="w-12 h-px bg-primary/50" />
          </div>
          
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-4 leading-tight text-balance">
            Glamour Touch
            <span className="block text-primary mt-2">Salon</span>
          </h1>
          
          {/* Tagline */}
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground font-light mb-8 text-pretty">
            Where Beauty Meets Elegance
          </p>
          
          {/* Subtitle */}
          <p className="text-sm sm:text-base text-foreground/70 max-w-xl mx-auto mb-10 leading-relaxed">
            Experience premium beauty services in the heart of Narela, Delhi. 
            Our expert stylists bring your vision to life with personalized care and attention to detail.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base">
              <a href="#contact">Book Appointment</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary px-8 py-6 text-base">
              <a href="#services">Our Services</a>
            </Button>
          </div>
          
          {/* Location Badge */}
          <div className="mt-12 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/50">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">Narela, Delhi</span>
          </div>
        </div>
      </div>
      
      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
