import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What makes Nano Banana different from other AI image editors?",
    answer:
      "Nano Banana uses advanced natural language processing to understand complex editing instructions. Unlike traditional tools, it maintains character consistency and scene preservation better than competitors like Flux Kontext, making it ideal for professional workflows.",
  },
  {
    question: "How does the image upload feature work?",
    answer:
      "Simply drag and drop your images or click the upload button. Nano Banana supports JPG, PNG, and WebP formats up to 10MB. You can upload reference images and batch process multiple files simultaneously for efficient editing.",
  },
  {
    question: "Can I use Nano Banana for commercial projects?",
    answer:
      "Yes! All images generated with Nano Banana can be used for commercial purposes. Our Pro and Enterprise plans include full commercial licensing with no attribution required.",
  },
  {
    question: "What is character consistency and why does it matter?",
    answer:
      "Character consistency means maintaining the same facial features, style, and identity across multiple edits. This is crucial for creating AI influencers, brand mascots, or any series of images featuring the same subject. Nano Banana excels at this compared to other tools.",
  },
  {
    question: "How fast is the image generation?",
    answer:
      "Nano Banana generates images in milliseconds, typically under 1 second. Our optimized neural engine ensures lightning-fast results without compromising quality, making it perfect for real-time creative workflows.",
  },
  {
    question: "Do you offer API access?",
    answer:
      "Yes! Our Enterprise plan includes full API access with comprehensive documentation. Integrate Nano Banana's powerful AI editing capabilities directly into your applications and workflows.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-primary uppercase tracking-wide">FAQ</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-balance">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Everything you need to know about Nano Banana
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
