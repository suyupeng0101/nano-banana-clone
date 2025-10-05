"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Upload, ImageIcon, Wand2 } from "lucide-react"
import { useState } from "react"

export function EditorSection() {
  const [prompt, setPrompt] = useState("")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <section id="editor" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-primary uppercase tracking-wide">Get Started</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-balance">Try The AI Editor</h2>
          <p className="mt-4 text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Experience the power of nano-banana's natural language image editing. Transform any photo with simple text
            commands.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Prompt Engine */}
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Wand2 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Prompt Engine</h3>
                <p className="text-sm text-muted-foreground">Transform your image with AI-powered editing</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  <div className="flex items-center justify-between">
                    <span>Image to Image</span>
                    <Button size="sm" variant="outline" className="h-7 bg-transparent">
                      <Upload className="h-3 w-3 mr-1" />
                      Upload
                    </Button>
                  </div>
                </label>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="image-upload" />
                <label
                  htmlFor="image-upload"
                  className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary/50 transition-colors bg-background"
                >
                  {uploadedImage ? (
                    <img
                      src={uploadedImage || "/placeholder.svg"}
                      alt="Uploaded"
                      className="h-full w-full object-cover rounded-lg"
                    />
                  ) : (
                    <>
                      <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                      <span className="text-sm text-muted-foreground">Add Image</span>
                      <span className="text-xs text-muted-foreground">Max 10MB</span>
                    </>
                  )}
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Batch Processing <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">NEW</span>
                </label>
                <p className="text-xs text-muted-foreground mb-2">
                  Enable batch mode to process multiple images at once
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Reference Image 0/9</label>
                <div className="flex items-center justify-center h-24 border-2 border-dashed border-border rounded-lg bg-background">
                  <div className="text-center">
                    <Upload className="h-6 w-6 text-muted-foreground mx-auto mb-1" />
                    <span className="text-xs text-muted-foreground">Add Image</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Main Prompt</label>
                <Textarea
                  placeholder="A futuristic city powered by nano-technology, golden hour lighting, ultra detailed..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[100px] resize-none"
                />
              </div>

              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
                <Wand2 className="h-4 w-4 mr-2" />
                Generate Now
              </Button>
            </div>
          </Card>

          {/* Output Gallery */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <ImageIcon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Output Gallery</h3>
                <p className="text-sm text-muted-foreground">Your edits will appear here instantly</p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center h-[400px] border-2 border-dashed border-border rounded-lg bg-muted/50">
              <ImageIcon className="h-16 w-16 text-muted-foreground mb-4" />
              <h4 className="font-semibold mb-2">Ready for instant generation</h4>
              <p className="text-sm text-muted-foreground text-center max-w-xs">
                Enter your prompt and unleash the power of nano-banana AI
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
