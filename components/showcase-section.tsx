import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const showcaseItems = [
  {
    image: "/majestic-mountain-range-at-golden-hour-with-vibran.jpg",
    title: "Ultra-Fast Mountain Generation",
    description: "Created in 0.8 seconds with Nano Banana's optimized neural engine",
    badge: "Lightning Speed",
  },
  {
    image: "/serene-japanese-garden-with-cherry-blossoms-and-tr.jpg",
    title: "Instant Garden Creation",
    description: "Complex scene rendered in milliseconds using Nano Banana technology",
    badge: "Scene Mastery",
  },
  {
    image: "/tropical-beach-paradise-with-palm-trees-and-crysta.jpg",
    title: "Paradise Beach Scene",
    description: "Natural lighting and textures generated with advanced AI",
    badge: "Photo Realistic",
  },
  {
    image: "/mystical-aurora-borealis-over-snowy-landscape-with.jpg",
    title: "Aurora Borealis Magic",
    description: "Stunning atmospheric effects with perfect color harmony",
    badge: "Color Perfect",
  },
]

export function ShowcaseSection() {
  return (
    <section id="showcase" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-primary uppercase tracking-wide">Showcase</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-balance">Lightning-Fast AI Creations</h2>
          <p className="mt-4 text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            See what Nano Banana generates in milliseconds
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {showcaseItems.map((item, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-xl transition-shadow">
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">{item.badge}</Badge>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
