import { siteConfig } from "../../site.config.mjs";
import { portfolioConfig } from "../config/portfolio.config";
import { professionalProfile } from "../data/professional-profile";
import { projects } from "../data/projects";
import { eventProfiles } from "../data/events";
import { es } from "../i18n/es";

export interface PageMetadata {
  title: string;
  description: string;
  type?: "ProfilePage" | "CollectionPage" | "ContactPage" | "WebPage";
  noindex?: boolean;
  image?: string;
  imageAlt?: string;
}
const name = portfolioConfig.brandName;
export const pageMetadata: Record<string, PageMetadata> = {
  "": { title: `${name} · Ingeniera informática, XR e innovación`, description: "Marina Ramiro Fernández, ingeniera informática y XR Developer en Valencia. Experiencia en HealthTech, innovación tecnológica, ARTEMISA y VREHABILITAR.", type: "ProfilePage" },
  "sobre-mi": { title: `${name} · Perfil profesional e innovación`, description: "Conoce el perfil de Marina Ramiro Fernández: ingeniería de software, realidad extendida e investigación aplicada a salud, con orientación a innovación y producto.", type: "ProfilePage" },
  "formacion-experiencia": { title: `${name} · Trayectoria en FISABIO y formación`, description: "Trayectoria de Marina Ramiro Fernández: desarrollo XR en FISABIO · UMIB-IA para ARTEMISA y Grado en Ingeniería Informática del Software por la Universidad de Sevilla.", type: "ProfilePage" },
  "proyectos": { title: `ARTEMISA y VREHABILITAR · Proyectos de ${name}`, description: "Proyectos de Marina Ramiro Fernández: ARTEMISA, investigación XR para neurocirugía, y VREHABILITAR, realidad virtual para rehabilitación postictus.", type: "CollectionPage" },
  "servicios": { title: `XR, software e imagen médica · Habilidades de ${name}`, description: "Competencias de Marina Ramiro Fernández en Unity, C#, XR, imagen médica, integración clínica, prototipado y colaboración con profesionales sanitarios." },
  "investigacion": { title: `Investigación en XR y salud · ${name}`, description: es.research.text },
  "eventos": { title: `Noticias y eventos tecnológicos · ${name}`, description: es.events.text, type: "CollectionPage" },
  "charlas": { title: `Charlas y talleres sobre XR · ${name}`, description: es.talks.text },
  "youtube": { title: `Vídeos de XR y visualización médica · ${name}`, description: es.youtubeShowcase.intro, type: "CollectionPage" },
  "galeria": { title: `Galería de proyectos XR · ${name}`, description: es.gallery.text, type: "CollectionPage" },
  "contenido": { title: `Vídeos, eventos y contenido · ${name}`, description: "Contenido de Marina Ramiro Fernández sobre tecnología y XR: canal de YouTube, galería multimedia, noticias, eventos y recursos seleccionados.", type: "CollectionPage" },
  "recomendados": { title: `Herramientas y accesorios recomendados · ${name}`, description: es.recommendations.text, type: "CollectionPage" },
  "contacto": { title: `Contacto profesional · ${name}`, description: "Contacta con Marina Ramiro Fernández para oportunidades profesionales, colaboraciones en XR, proyectos tecnológicos, charlas y propuestas de innovación.", type: "ContactPage" },
  "privacidad": { title: `Política de privacidad · ${name}`, description: "Información sobre los datos enviados mediante el formulario de contacto del portfolio profesional de Marina Ramiro Fernández." },
  "secciones-ejemplo": { title: `Secciones de ejemplo · ${name}`, description: "Biblioteca interna de componentes visuales del portfolio.", noindex: true }
};
for (const project of projects) {
  pageMetadata[`proyectos/${project.slug}`] = {
    title: `${project.title} · ${project.slug === "artemisa" ? "XR para neurocirugía" : "VR para rehabilitación postictus"} · ${name}`,
    description: project.summary,
    image: project.coverImage,
    imageAlt: `Presentación del proyecto ${project.title}: ${project.summary}`
  };
}
eventProfiles.forEach((event, index) => {
  pageMetadata[`eventos/${event.slug}`] = { title: `${es.events.items[index][1]} · ${name}`, description: es.events.items[index][2] };
});

export function pageUrl(route = ""): string {
  return new URL(route ? `${route.replace(/^\/+|\/+$/g, "")}/` : "", siteConfig.url).href;
}
export function assetUrl(path: string): string {
  return new URL(path.replace(/^\//, ""), siteConfig.url).href;
}
export function routeFromPath(pathname: string): string {
  const base = siteConfig.base === "/" ? "" : siteConfig.base;
  const local = pathname === base || pathname.startsWith(`${base}/`) ? pathname.slice(base.length) : pathname;
  return local.replace(/^\/+|\/+$/g, "");
}
export function getPageMetadata(route: string, fallback: Partial<PageMetadata> = {}): PageMetadata {
  const known = pageMetadata[route];
  return { ...fallback, ...known, title: known?.title ?? fallback.title ?? name, description: known?.description ?? fallback.description ?? professionalProfile.description };
}
