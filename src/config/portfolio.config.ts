import type { PortfolioConfig } from "../types/portfolio";

export const portfolioConfig: PortfolioConfig = {
  brandName: "Marina Ramiro Fernández",
  handle: "marinaramirofde_dev",
  role: "Ingeniera Informática · Desarrolladora de Realidad Extendida (XR)",
  domain: "marinaramirofde.github.io",
  defaultLocale: "es",
  supportedLocales: ["es", "en"],
  intro: {
    enabled: false,
    durationMs: 4200,
    sessionStorageKey: "marina-xr-intro-seen"
  },
  features: {
    animations: true,
    xrIntro: false,
    scrollProgress: true
  },
  form: {
    provider: "formspree",
    endpoint: ""
  },
  socialLinks: {
    instagram: "https://www.instagram.com/marinaramirofde_dev/",
    youtube: "https://www.youtube.com/@marinaramirofde",
    linkedin: "https://www.linkedin.com/in/marinaramirofde",
    github: "https://github.com/marinaramirofde",
    whatsapp: "",
    whatsappCommunity: "",
    email: "marinaramirofde@gmail.com",
    cv: ""
  },
  sections: [
    { id: "hero", enabled: false, order: 1, variant: "light" },
    { id: "dashboard", enabled: false, order: 2, variant: "dark" },
    { id: "technologies", enabled: false, order: 3, variant: "soft" },
    { id: "home-highlights", enabled: false, order: 4, variant: "light" },
    { id: "about", enabled: true, order: 5, variant: "soft" },
    { id: "projects", enabled: true, order: 6, variant: "light" },
    { id: "research", enabled: true, order: 7, variant: "dark" },
    { id: "events", enabled: true, order: 8, variant: "soft" },
    { id: "talks", enabled: true, order: 9, variant: "light" },
    { id: "services", enabled: true, order: 10, variant: "dark" },
    { id: "skills", enabled: true, order: 11, variant: "soft" },
    { id: "gallery", enabled: true, order: 12, variant: "light" },
    { id: "community", enabled: true, order: 13, variant: "accent" },
    { id: "contact", enabled: true, order: 14, variant: "dark" }
  ]
};
