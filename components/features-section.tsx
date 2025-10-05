import { Card } from "@/components/ui/card"
import { Sparkles, Layers, Zap, ImageIcon, Globe, Palette } from "lucide-react"

const features = [
  {
    icon: Globe,
    title: "Natural Language Editing",
    description:
      "Edit images using simple, conversational prompts. Nano-banana AI understands complex instructions like GPT for images.",
  },
  {
    icon: Layers,
    title: "Character Consistency",
    description:
      "This model excels at preserving character details across edits. Maintain identity, style, and features effortlessly.",
  },
  {
    icon: Palette,
    title: "Scene Preservation",
    description:
      "Keep your original backgrounds and scene elements intact. Superior scene fidelity compared to Flux Kontext.",
  },
  {
    icon: Sparkles,
    title: "One-Shot Editing",
    description:
      "Perfect results in a single attempt. Nano-banana delivers one-shot image editing challenges effortlessly.",
  },
  {
    icon: ImageIcon,
    title: "Multi-Image Context",
    description: "Process multiple images simultaneously. Support for advanced multi-image editing workflows.",
  },
  {
    icon: Zap,
    title: "AI UGC Creation",
    description: "Create consistent AI influencers and UGC content. Perfect for social media and marketing campaigns.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-primary uppercase tracking-wide">Core Features</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-balance">Why Choose Nano Banana?</h2>
          <p className="mt-4 text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Nano-banana is the most advanced AI image editor on LMArena. Revolutionize your photo editing with natural
            language understanding.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
