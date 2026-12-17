export interface ProjectGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectEntry {
  slug: string;
  code: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  role: string;
  stack: string;
  technologies: string[];
  useCase: string;
  objective: string;
  outcome: string;
  client: string;
  partners: string;
  status: string;
  accent: "blue" | "orange" | "rose";
  visual: "medical" | "research" | "education" | "hololens" | "quest";
  coverImage: string;
  externalUrl?: string;
  gallery: ProjectGalleryImage[];
}

export const projects: ProjectEntry[] = [
  {
    slug: "vr-ehabilitar",
    code: "VR-01",
    title: "VR·EHABILITAR",
    summary: "Aplicación de realidad virtual para la rehabilitación del miembro superior después de un ictus.",
    description: "VREHABILITAR (VR·EHABILITAR) es el Trabajo Fin de Grado de Marina Ramiro Fernández en la Universidad de Sevilla, calificado con Matrícula de Honor. Aplicación de rehabilitación postictus desarrollada en Unity para Meta Quest 2, con actividades adaptadas e interacción mediante seguimiento de manos o controladores.",
    category: "Realidad virtual · Salud",
    role: "Desarrollo de aplicación VR",
    stack: "Unity / Meta Quest 2 / Hand Tracking",
    technologies: ["Unity", "C#", "Meta Quest 2", "Hand Tracking", "Controladores VR"],
    useCase: "Rehabilitación del miembro superior mediante ejercicios inmersivos que permiten practicar movimientos y recibir feedback dentro de un entorno accesible y motivador.",
    objective: "Ofrecer una experiencia de rehabilitación personalizable que combine accesibilidad, autonomía y una interacción adecuada para diferentes capacidades motoras.",
    outcome: "Aplicación VR desarrollada con actividades específicas, feedback de aciertos y fallos y dos modalidades de interacción: seguimiento de manos y controladores.",
    client: "No indicado",
    partners: "No indicados",
    status: "Proyecto desarrollado",
    accent: "orange",
    visual: "quest",
    coverImage: "/projects/vr-ehabilitar/cover.png",
    gallery: [
      {
        src: "/projects/vr-ehabilitar/concept-clinic.png",
        alt: "Escena conceptual de una sesión de rehabilitación de miembro superior con realidad virtual",
        caption: "Escena de uso conceptual · Imagen temporal generada con IA"
      },
      {
        src: "/projects/vr-ehabilitar/cover.png",
        alt: "Composición de pantallas, ejercicios y modalidades de interacción de VR Ehabilitar",
        caption: "Recorrido, actividades y modalidades de interacción"
      },
      {
        src: "/projects/vr-ehabilitar/concept-exercise.png",
        alt: "Captura conceptual de un ejercicio de interacción manual dentro de un entorno de rehabilitación VR",
        caption: "Ejercicio inmersivo conceptual · Imagen temporal generada con IA"
      },
      {
        src: "/projects/vr-ehabilitar/concept-session.png",
        alt: "Escena conceptual de una sesión guiada de rehabilitación con visor de realidad virtual",
        caption: "Sesión clínica conceptual · Imagen temporal generada con IA"
      }
    ]
  },
  {
    slug: "artemisa",
    code: "AR-01",
    title: "ARTEMISA",
    summary: "Plataforma de realidad aumentada e imagen médica para apoyar la planificación neuroquirúrgica.",
    description: "Proyecto de investigación aplicada a la neurocirugía, con participación de Marina Ramiro Fernández en FISABIO, en la Unidad Mixta de Investigación en Imagen Biomédica e Inteligencia Artificial (UMIB-IA), durante mayo de 2025 – diciembre de 2026. Desarrollo y coordinación técnica de una plataforma de realidad extendida (XR) para visualizar información clínica y modelos cerebrales en HoloLens 2 durante la planificación neuroquirúrgica.",
    category: "Realidad aumentada · Salud",
    role: "Desarrollo y coordinación técnica",
    stack: "Unity / HoloLens 2 / Imagen médica",
    technologies: ["Unity", "C#", "HoloLens 2", "Holographic Remoting", "Imagen médica"],
    useCase: "Planificación neuroquirúrgica con visualización espacial de estudios médicos, cortes multiplanares y modelos cerebrales dentro de una interfaz aumentada.",
    objective: "Transformar datos de imagen médica en una herramienta espacial comprensible que facilite la exploración, la medición y la preparación de intervenciones.",
    outcome: "Participación en todo el ciclo del proyecto: diseño, desarrollo en Unity, coordinación técnica, pruebas y validación con neurocirujanos.",
    client: "Proyecto ARTEMISA",
    partners: "Neurocirujanos, equipo multidisciplinar y socios tecnológicos",
    status: "Plataforma desarrollada y validada",
    accent: "blue",
    visual: "medical",
    coverImage: "/projects/artemisa/cover.png",
    externalUrl: "https://artemisapro.com/",
    gallery: [
      {
        src: "/projects/artemisa/hololens-2-marina.png",
        alt: "Marina Ramiro utilizando HoloLens 2 para interactuar con un modelo cerebral holográfico",
        caption: "Interacción con modelo cerebral mediante HoloLens 2"
      },
      {
        src: "/projects/artemisa/cover.png",
        alt: "Composición del sistema ARTEMISA con interfaz clínica, visualización cerebral y uso en quirófano",
        caption: "Interfaz clínica, visualización cerebral y contexto de uso"
      },
      {
        src: "/projects/artemisa/concept-interface.png",
        alt: "Interfaz conceptual de planificación neuroquirúrgica con modelo cerebral y cortes de imagen médica",
        caption: "Interfaz espacial conceptual · Imagen temporal generada con IA"
      },
      {
        src: "/projects/artemisa/concept-headset.png",
        alt: "Visor de realidad mixta junto a un modelo cerebral holográfico en un entorno de imagen médica",
        caption: "Visualización espacial conceptual · Imagen temporal generada con IA"
      }
    ]
  }
];
