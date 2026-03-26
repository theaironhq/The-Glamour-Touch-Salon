import { Scissors, Sparkles, Heart, Droplets } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    icon: Scissors,
    title: "Haircut & Styling",
    description: "Trendy cuts and professional styling tailored to your face shape and personality. From classic to contemporary looks.",
    features: ["Women's Haircut", "Men's Haircut", "Kids' Haircut", "Hair Styling"],
  },
  {
    icon: Sparkles,
    title: "Facial Treatments",
    description: "Rejuvenating facials that cleanse, exfoliate, and nourish your skin for a radiant, youthful glow.",
    features: ["Gold Facial", "Diamond Facial", "Fruit Facial", "Clean-up"],
  },
  {
    icon: Heart,
    title: "Bridal Services",
    description: "Complete bridal packages to make your special day unforgettable. Look stunning on your wedding day.",
    features: ["Bridal Makeup", "Pre-Bridal Package", "Mehendi", "Hair Styling"],
  },
  {
    icon: Droplets,
    title: "Waxing Services",
    description: "Smooth, hair-free skin with our gentle and effective waxing treatments using premium quality products.",
    features: ["Full Body Wax", "Arms & Legs", "Face Waxing", "Bikini Wax"],
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-3 block">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 text-balance">
            Our Services
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Discover our range of premium beauty services designed to enhance your natural beauty 
            and leave you feeling refreshed and confident.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service) => (
            <Card
              key={service.title}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-serif text-foreground mb-2">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="grid grid-cols-2 gap-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-foreground/80"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
