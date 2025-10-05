import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Digital Artist",
    content:
      "Nano Banana has completely transformed my workflow. The character consistency is unmatched - I can finally create cohesive series without worrying about style drift.",
    rating: 5,
    avatar: "/professional-woman-portrait.png",
  },
  {
    name: "Marcus Rodriguez",
    role: "Content Creator",
    content:
      "The natural language editing is a game-changer. I can describe exactly what I want and Nano Banana delivers every time. It's like having a professional editor on demand.",
    rating: 5,
    avatar: "/professional-man-portrait.png",
  },
  {
    name: "Emily Watson",
    role: "Marketing Director",
    content:
      "We use Nano Banana for all our UGC campaigns now. The multi-image context feature lets us maintain brand consistency across hundreds of assets. Absolutely incredible.",
    rating: 5,
    avatar: "/confident-businesswoman.png",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-primary uppercase tracking-wide">Testimonials</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-balance">Loved by Creators</h2>
          <p className="mt-4 text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            See what professionals are saying about Nano Banana
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">{testimonial.content}</p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
