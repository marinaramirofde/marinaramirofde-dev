import { professionalProfile as profile } from "../data/professional-profile";
import { projects } from "../data/projects";
import { pageUrl, assetUrl, type PageMetadata } from "./metadata";

type Entity = Record<string, unknown> & { "@id": string };
const ref = (id: string) => ({ "@id": id });
export function buildStructuredData(route: string, metadata: PageMetadata) {
  const root = pageUrl();
  const id = (fragment: string) => `${root}#${fragment}`;
  const person = id("person");
  const website = id("website");
  const credential = id("software-engineering-degree");
  const university = id("university-of-seville");
  const fisabio = id("fisabio");
  const umib = id("umib-ia");
  const employment = id("fisabio-role");
  const unitRole = id("umib-ia-role");
  const url = pageUrl(route);
  const projectIds = projects.map(project => `${pageUrl(`proyectos/${project.slug}`)}#project`);
  const nodes: Entity[] = [
    { "@type": "Person", "@id": person, name: profile.name, alternateName: "Marina Ramiro",
      url: root, jobTitle: profile.role, description: profile.description,
      disambiguatingDescription: "Ingeniera informática del software y desarrolladora de realidad extendida aplicada a salud; participación en ARTEMISA y autoría del TFG VREHABILITAR.",
      workLocation: { "@type": "Place", name: "Valencia, España" },
      sameAs: profile.sameAs, knowsAbout: profile.expertise,
      alumniOf: ref(university), hasCredential: ref(credential),
      affiliation: [ref(employment), ref(unitRole)], subjectOf: projectIds.map(ref),
      mainEntityOfPage: [ref(`${root}#webpage`), ref(`${pageUrl("sobre-mi")}#webpage`)] },
    { "@type": "Organization", "@id": fisabio, name: "Fundación FISABIO", url: "https://fisabio.san.gva.es/", department: ref(umib) },
    { "@type": "Organization", "@id": umib, name: profile.experience.unit, alternateName: "UMIB-IA" },
    { "@type": "CollegeOrUniversity", "@id": university, name: profile.education.university },
    { "@type": "EducationalOccupationalCredential", "@id": credential, name: profile.education.degree,
      credentialCategory: "Grado universitario", educationalLevel: "Grado",
      recognizedBy: ref(university), description: `Formación universitaria en ${profile.education.university}, ${profile.education.period}.`,
      about: "Ingeniería informática del software" },
    { "@type": "OrganizationRole", "@id": employment, roleName: profile.role,
      startDate: profile.experience.startDate, endDate: profile.experience.endDate,
      affiliation: ref(fisabio), description: `${profile.role} en FISABIO, ${profile.experience.period}, en el proyecto ARTEMISA.` },
    { "@type": "OrganizationRole", "@id": unitRole, roleName: "Desarrollo XR en ARTEMISA",
      startDate: profile.experience.startDate, endDate: profile.experience.endDate,
      affiliation: ref(umib), description: `Experiencia en ${profile.experience.unit}, ${profile.experience.period}.` },
    { "@type": "WebSite", "@id": website, url: root, name: `${profile.name} · Portfolio profesional`,
      inLanguage: "es", publisher: ref(person), about: ref(person) }
  ];
  projects.forEach((project, index) => {
    const academic = project.slug === "vr-ehabilitar";
    nodes.push({
      "@type": academic ? "SoftwareApplication" : "CreativeWork", "@id": projectIds[index],
      name: academic ? "VREHABILITAR" : project.title,
      ...(academic ? { alternateName: project.title, creator: ref(person), applicationCategory: "HealthApplication",
        softwareRequirements: "Meta Quest 2; seguimiento de manos o controladores VR",
        award: "Matrícula de Honor en el Trabajo Fin de Grado" } : { contributor: ref(person), genre: "Investigación aplicada a la neurocirugía" }),
      url: pageUrl(`proyectos/${project.slug}`), inLanguage: "es",
      description: `${project.description} ${project.objective} Participación: ${project.role}.${academic ? " Trabajo Fin de Grado en la Universidad de Sevilla, calificado con Matrícula de Honor." : " Desarrollo en FISABIO · UMIB-IA durante mayo de 2025 – diciembre de 2026."}`,
      abstract: project.summary, keywords: project.technologies,
      about: [{ "@type": "Thing", name: academic ? "Rehabilitación postictus del miembro superior" : "Planificación neuroquirúrgica e imagen médica" }],
      mainEntityOfPage: ref(`${pageUrl(`proyectos/${project.slug}`)}#webpage`),
      ...(project.externalUrl ? { sameAs: project.externalUrl } : {})
    });
  });
  const projectIndex = projects.findIndex(project => route === `proyectos/${project.slug}`);
  nodes.push({ "@type": metadata.type || "WebPage", "@id": `${url}#webpage`, url,
    name: metadata.title, description: metadata.description, inLanguage: "es", isPartOf: ref(website),
    author: ref(person), about: ref(person),
    ...(metadata.type === "ProfilePage" ? { mainEntity: ref(person) } : projectIndex >= 0 ? { mainEntity: ref(projectIds[projectIndex]) } : {}),
    primaryImageOfPage: { "@type": "ImageObject", url: assetUrl(metadata.image || "social/professional-profile.png"), caption: metadata.imageAlt || `${profile.name} · Ingeniería de software, XR e innovación tecnológica` }
  });
  return { "@context": "https://schema.org", "@graph": nodes };
}

/** Escape HTML-sensitive characters so future content cannot close the script. */
export function serializeStructuredData(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}
