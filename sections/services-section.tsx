"use client"

import {
  Globe,
  Smartphone,
  Palette,
  Cloud,
  LineChart,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { Section, Container, SectionHeader } from "@/components/section"
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion"
import { Card, CardContent } from "@/components/ui/card"

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Smartphone,
  Palette,
  Cloud,
  LineChart,
  ShoppingCart,
}

export function ServicesSection() {
  const { services } = siteConfig

  return (
    <Section id="services">
      <Container>
        <FadeUp>
          <SectionHeader
            title="Our Services"
            subtitle="Comprehensive digital solutions tailored to your unique business needs"
          />
        </FadeUp>

        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Globe
            return (
              <StaggerItem key={service.id}>
                <Card className="group h-full border border-border bg-card transition-all duration-300 hover:shadow-lg hover:border-accent/50 hover:-translate-y-1">
                  <CardContent className="p-6 md:p-8">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-foreground transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-3 text-xl font-semibold">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </Container>
    </Section>
  )
}
