"use client"

import Image from "next/image"
import { Quote } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { Section, Container, SectionHeader } from "@/components/section"
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion"
import { Card, CardContent } from "@/components/ui/card"

export function TestimonialsSection() {
  const { testimonials } = siteConfig

  return (
    <Section id="testimonials">
      <Container>
        <FadeUp>
          <SectionHeader
            title="What Our Clients Say"
            subtitle="Hear from the businesses we've helped transform through innovative digital solutions"
          />
        </FadeUp>

        <StaggerContainer className="grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.id}>
              <Card className="h-full border border-border bg-card transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6 md:p-8">
                  {/* Quote icon */}
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Quote className="h-5 w-5" />
                  </div>

                  {/* Content */}
                  <p className="mb-6 text-lg leading-relaxed text-foreground/90">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full bg-muted">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </Section>
  )
}
