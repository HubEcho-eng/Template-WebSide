"use client"

import * as React from "react"
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { Section, Container, SectionHeader } from "@/components/section"
import { FadeUp, SlideInLeft, SlideInRight } from "@/components/motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

export function ContactSection() {
  const { contact } = siteConfig
  const { toast } = useToast()
  const [isLoading, setIsLoading] = React.useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)

    const formData = new FormData(e.currentTarget)
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const message = formData.get("message") as string

    // Validate
    if (!name || !email || !message) {
      toast({
        title: "Error",
        description: "Please fill in all fields.",
        variant: "destructive",
      })
      setIsLoading(false)
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      toast({
        title: "Error",
        description: "Please enter a valid email address.",
        variant: "destructive",
      })
      setIsLoading(false)
      return
    }

    // Simulate API call (replace with actual implementation)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    toast({
      title: "Message Sent!",
      description: "We'll get back to you as soon as possible.",
    })

    // Reset form
    e.currentTarget.reset()
    setIsLoading(false)
  }

  return (
    <Section id="contact" className="bg-secondary/30">
      <Container>
        <FadeUp>
          <SectionHeader
            title="Get in Touch"
            subtitle="Ready to start your project? Let's discuss how we can help bring your vision to life"
          />
        </FadeUp>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact Info */}
          <SlideInLeft>
            <div className="space-y-6">
              <div>
                <h3 className="mb-4 text-2xl font-semibold">
                  Let&apos;s Start a Conversation
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Have a project in mind? We&apos;d love to hear about it. Send us a 
                  message and we&apos;ll get back to you within 24 hours.
                </p>
              </div>

              <div className="space-y-4">
                <Card className="border-none bg-card/50">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Email</div>
                      <a
                        href={`mailto:${contact.email}`}
                        className="font-medium hover:text-accent transition-colors"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none bg-card/50">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Phone</div>
                      <a
                        href={`tel:${contact.phone}`}
                        className="font-medium hover:text-accent transition-colors"
                      >
                        {contact.phone}
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none bg-card/50">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Address</div>
                      <div className="font-medium">{contact.address}</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </SlideInLeft>

          {/* Contact Form */}
          <SlideInRight>
            <Card className="border border-border bg-card">
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Your name"
                      disabled={isLoading}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      disabled={isLoading}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your project..."
                      className="min-h-32 resize-none"
                      disabled={isLoading}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </SlideInRight>
        </div>
      </Container>
    </Section>
  )
}
