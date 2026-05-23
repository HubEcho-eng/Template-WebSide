// Site configuration - Easy to customize for different clients
export const siteConfig = {
  name: "HubEcho",
  description: "We craft innovative digital solutions that transform businesses and elevate brands to new heights.",
  tagline: "Digital Excellence, Delivered",
  url: "https://hubecho.com",
  
  // Contact Information
  contact: {
    email: "hello@hubecho.com",
    phone: "+1 (555) 123-4567",
    address: "123 Innovation Street, Tech City, TC 10001",
    whatsapp: "+15551234567", // Without formatting for WhatsApp API
  },
  
  // Social Links
  social: {
    twitter: "https://twitter.com/hubecho",
    linkedin: "https://linkedin.com/company/hubecho",
    github: "https://github.com/hubecho",
    instagram: "https://instagram.com/hubecho",
  },
  
  // Navigation Links
  navLinks: [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ],
  
  // Hero Section
  hero: {
    title: "Crafting Digital Experiences That Matter",
    subtitle: "We partner with ambitious brands to design, build, and scale exceptional digital products that drive growth and create lasting impact.",
    primaryCta: "Start Your Project",
    secondaryCta: "View Our Work",
  },
  
  // About Section
  about: {
    title: "About HubEcho",
    description: "We are a team of passionate designers, developers, and strategists dedicated to creating exceptional digital experiences. With over a decade of combined experience, we've helped businesses of all sizes achieve their digital transformation goals.",
    mission: {
      title: "Our Mission",
      description: "To empower businesses with innovative digital solutions that drive measurable results and create meaningful connections with their audiences.",
    },
    vision: {
      title: "Our Vision",
      description: "To be the catalyst for digital transformation, helping businesses thrive in an ever-evolving technological landscape.",
    },
    values: {
      title: "Our Values",
      description: "Innovation, integrity, collaboration, and excellence guide everything we do, ensuring we deliver exceptional value to our clients.",
    },
  },
  
  // Services
  services: [
    {
      id: 1,
      title: "Web Development",
      description: "Custom web applications built with modern technologies that scale with your business and deliver exceptional user experiences.",
      icon: "Globe",
    },
    {
      id: 2,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications that engage users and drive business growth on iOS and Android.",
      icon: "Smartphone",
    },
    {
      id: 3,
      title: "UI/UX Design",
      description: "User-centered design that combines aesthetics with functionality to create intuitive and memorable digital experiences.",
      icon: "Palette",
    },
    {
      id: 4,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and DevOps practices that ensure your applications are reliable, secure, and performant.",
      icon: "Cloud",
    },
    {
      id: 5,
      title: "Digital Strategy",
      description: "Data-driven strategies that align your digital initiatives with business objectives and maximize ROI.",
      icon: "LineChart",
    },
    {
      id: 6,
      title: "E-Commerce",
      description: "End-to-end e-commerce solutions that drive sales, streamline operations, and enhance customer experiences.",
      icon: "ShoppingCart",
    },
  ],
  
  // Portfolio Projects
  projects: [
    {
      id: 1,
      title: "FinFlow Dashboard",
      description: "A comprehensive financial analytics platform with real-time data visualization and AI-powered insights.",
      image: "/projects/project-1.jpg",
      tags: ["React", "TypeScript", "D3.js", "Node.js"],
      link: "#",
    },
    {
      id: 2,
      title: "HealthSync App",
      description: "A mobile health tracking application connecting patients with healthcare providers seamlessly.",
      image: "/projects/project-2.jpg",
      tags: ["React Native", "Firebase", "HealthKit"],
      link: "#",
    },
    {
      id: 3,
      title: "EcoMarket Platform",
      description: "A sustainable marketplace connecting eco-conscious consumers with environmentally responsible brands.",
      image: "/projects/project-3.jpg",
      tags: ["Next.js", "Stripe", "PostgreSQL"],
      link: "#",
    },
    {
      id: 4,
      title: "TravelMate AI",
      description: "An AI-powered travel planning assistant that creates personalized itineraries based on user preferences.",
      image: "/projects/project-4.jpg",
      tags: ["Python", "OpenAI", "React", "AWS"],
      link: "#",
    },
  ],
  
  // Testimonials
  testimonials: [
    {
      id: 1,
      name: "Sarah Chen",
      role: "CEO, TechStart Inc.",
      content: "HubEcho transformed our vision into reality. Their attention to detail and technical expertise exceeded our expectations. The results speak for themselves.",
      avatar: "/avatars/avatar-1.jpg",
    },
    {
      id: 2,
      name: "Michael Roberts",
      role: "Founder, GrowthLab",
      content: "Working with HubEcho was a game-changer for our business. They delivered a product that not only looks amazing but performs exceptionally well.",
      avatar: "/avatars/avatar-2.jpg",
    },
    {
      id: 3,
      name: "Emily Watson",
      role: "Marketing Director, Innovate Co.",
      content: "The team at HubEcho truly understands how to blend design with functionality. Our new platform has significantly increased user engagement.",
      avatar: "/avatars/avatar-3.jpg",
    },
    {
      id: 4,
      name: "David Park",
      role: "CTO, DataDriven",
      content: "Professional, responsive, and incredibly talented. HubEcho delivered our project on time and the quality was outstanding. Highly recommended!",
      avatar: "/avatars/avatar-4.jpg",
    },
  ],
  
  // Footer
  footer: {
    description: "Crafting digital excellence for businesses worldwide. Let's build something amazing together.",
    copyright: `© ${new Date().getFullYear()} HubEcho. All rights reserved.`,
  },
}

export type SiteConfig = typeof siteConfig
