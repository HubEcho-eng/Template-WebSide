"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { Section, Container, SectionHeader } from "@/components/section"
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function PortfolioSection() {
  const { projects } = siteConfig

  return (
    <Section id="portfolio" className="bg-secondary/30">
      <Container>
        <FadeUp>
          <SectionHeader
            title="Our Portfolio"
            subtitle="Explore our latest projects and see how we've helped businesses achieve their goals"
          />
        </FadeUp>

        <StaggerContainer className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <StaggerItem key={project.id}>
              <Link href={project.link} className="block group">
                <Card className="h-full overflow-hidden border border-border bg-card transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  {/* Image */}
                  <div className="relative aspect-video overflow-hidden bg-muted">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="absolute bottom-4 right-4 opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
                        <ArrowUpRight className="h-5 w-5" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <CardContent className="p-6">
                    <h3 className="mb-2 text-xl font-semibold group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="mb-4 text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </Section>
  )
}
