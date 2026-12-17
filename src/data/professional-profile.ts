import { portfolioConfig } from "../config/portfolio.config";

/** Public professional facts only. Keep these aligned with visible copy. */
export const professionalProfile = {
  name: portfolioConfig.brandName,
  role: "Ingeniera de Investigación y Desarrolladora XR",
  description: "Marina Ramiro Fernández es ingeniera informática del software y desarrolladora XR en Valencia, España, con experiencia en investigación aplicada, innovación tecnológica y soluciones HealthTech de visualización médica y rehabilitación.",
  expertise: [
    "Ingeniería de software", "Realidad extendida (XR)", "Realidad aumentada (AR)",
    "Realidad virtual (VR)", "Realidad mixta (MR)", "Imagen biomédica",
    "Visualización médica tridimensional", "HealthTech", "Investigación aplicada",
    "Desarrollo tecnológico", "Innovación tecnológica"
  ],
  growthAreas: ["Gestión de proyectos", "Innovación abierta", "Desarrollo de producto", "Transferencia tecnológica", "Transformación digital", "Tecnologías emergentes"],
  education: {
    degree: "Grado en Ingeniería Informática del Software",
    university: "Universidad de Sevilla",
    period: "2018–2024"
  },
  experience: {
    organization: "FISABIO",
    unit: "Unidad Mixta de Investigación en Imagen Biomédica e Inteligencia Artificial (UMIB-IA)",
    period: "mayo de 2025 – diciembre de 2026",
    // Month precision is intentional: no unverified day is inferred.
    startDate: "2025-05",
    endDate: "2026-12"
  },
  // Exact professional URLs from portfolio.config.ts; excludes email, shops and personal profiles.
  sameAs: [portfolioConfig.socialLinks.linkedin, portfolioConfig.socialLinks.github, portfolioConfig.socialLinks.instagram, portfolioConfig.socialLinks.youtube].filter(Boolean)
};
