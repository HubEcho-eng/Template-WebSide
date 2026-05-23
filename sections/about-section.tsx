"use client"

import { Target, Eye, Heart } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { Section, Container, SectionHeader } from "@/components/section"
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion"
import { Card, CardContent } from "@/components/ui/card"

const iconMap = {
  mission: Target,
  vision: Eye,
  values: Heart,
}

export function AboutSection() {
  const { about } = siteConfig

  const cards = [
    { key: "mission" as const, ...about.mission },
    { key: "vision" as const, ...about.vision },
    { key: "values" as const, ...about.values },
  ]

  return (
    <Section id="about" className="bg-secondary/30">
      <Container>
        <FadeUp>
          <SectionHeader
            title={about.title}
            subtitle={about.description}
          />
        </FadeUp>

        <StaggerContainer className="grid gap-6 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = iconMap[card.key]
            return (
              <StaggerItem key={card.key}>
                <Card className="h-full border-none bg-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <CardContent className="p-6 md:p-8">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-3 text-xl font-semibold">{card.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {card.description}
                    </p>
                  </CardContent>
                </Card>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        {/* Additional info */}
        <FadeUp delay={0.3} className="mt-16 text-center">
          <div className="mx-auto max-w-3xl rounded-2xl bg-card p-8 md:p-12 shadow-sm border border-border">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Since our founding, we have been dedicated to pushing the boundaries of what&apos;s possible 
              in digital innovation. Our team combines creativity with technical expertise to deliver 
              solutions that not only meet but exceed expectations.
            </p>
          </div>
        </FadeUp>
      </Container>
    </Section>
  )
}
