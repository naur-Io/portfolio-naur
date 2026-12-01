import me2 from "../assets/me-assets/me2.jpeg";
import me3 from "../assets/me-assets/me3.jpeg";

import maryinolinda from "../assets/visualGallery-assets/v1.png";
import valleyofthemoon from "../assets/visualGallery-assets/v2.jpg";
import UFPEGarden from "../assets/visualGallery-assets/v3.jpg";
import plantGeometry from "../assets/visualGallery-assets/v4.jpg";
import angeldoce from "../assets/visualGallery-assets/v6.jpg";
import bluecave from "../assets/visualGallery-assets/v5.png";
import cave from "../assets/visualGallery-assets/v7.png";

import me5 from "../assets/vd.gif";
import { i18n } from "../i18n";

export const getProjectsData = () => {
  const locale = i18n.global.locale.value;
  const isPt = locale === "pt-BR";

  return {
    about: {
      id: "about",
      type: "about-me",
      title: isPt ? "Sobre Mim" : "About Me",
      subtitle: isPt
        ? "Engenheiro de Software, IA Aplicada & Criativo Visual"
        : "Software Engineer, Applied AI & Visual Creative",
      story: isPt
        ? "Engenheiro de software, pesquisador em P&D e educador técnico com mais de 4 anos no ecossistema de tecnologia de Pernambuco (CIn/UFPE, Porto Digital, CESAR School e Softex). Simultaneamente, vivencio o nomadismo digital, criando tecnologia e arte em movimento."
        : "Software engineer, R&D researcher, and technical educator with 4+ years across Pernambuco's innovation ecosystem (CIn/UFPE, Porto Digital, CESAR School, and Softex). Simultaneously, I embrace digital nomadism, building technology and visual art on the move.",
      current: isPt
        ? "Atualmente desenvolvo arquiteturas backend resilientes, pipelines de Inteligência Artificial Generativa (RAG, MCP e sistemas agênticos) e automações de engenharia — tendo reduzido em 87% o ciclo de triagem de testes na residência CIn/UFPE × Motorola e avançando na linha de Engenharia Agêntica rumo ao Mestrado no CIn/UFPE."
        : "Currently building resilient backend services, Generative AI pipelines (RAG, MCP, and multi-agent architectures), and QA engineering automation — cutting test triage time by 87% during my CIn/UFPE × Motorola residency while advancing research in Agentic Software Engineering at CIn/UFPE.",
      experience: [
        {
          role: isPt
            ? "Pesquisador P&D & Eng. de Software/QA"
            : "R&D Researcher & Software/QA Engineer",
          company: "CIn/UFPE × Motorola",
          date: "2025 – 2026",
          isNew: true,
        },
        {
          role: isPt
            ? "Professor Frontend & Tech Lead"
            : "Frontend Instructor & Tech Lead",
          company: "Aponti / MCTI (BFD)",
          date: "2025 – 2026",
          isNew: true,
        },
        {
          role: isPt
            ? "Pesquisador Bolsista em P&D"
            : "R&D Research Fellow",
          company: "CESAR School",
          date: "2024 – 2026",
          isNew: true,
        },
        {
          role: isPt
            ? "Engenheiro Backend (IoT & Java)"
            : "Backend Engineer (IoT & Java)",
          company: "EMM / Softex Recife",
          date: "2024 – 2025",
        },
        {
          role: isPt
            ? "Professor Backend & Tech Lead"
            : "Backend Instructor & Tech Lead",
          company: "Softex Pernambuco (FAP)",
          date: "2023 – 2024",
        },
        {
          role: isPt
            ? "Desenvolvedor Full-Stack & Fotógrafo"
            : "Full-Stack Developer & Photographer",
          company: "Freelancer",
          date: "2022 – 2026",
        },
      ],
      certifications: [
        {
          title: "ServiceNow — Executive Micro-Certification: Agentic AI",
          issuer: "ServiceNow University · 2026",
          isNew: true,
        },
        {
          title: "Scrum Foundation Professional Certificate (SFPC™ & SFC™)",
          issuer: "CertiProf & SCRUMstudy · 2026",
          isNew: true,
        },
        {
          title: isPt
            ? "Pós-Graduação em Eng. de Software e Análise de Testes"
            : "Postgraduate Residency in Software Engineering & QA",
          issuer: "CIn/UFPE × Motorola Mobility · 2025–2026",
          isNew: true,
        },
        {
          title: isPt
            ? "Pesquisa em Engenharia Agêntica & Sistemas Multiagente (ESLP)"
            : "Agentic Software Engineering & Multi-Agent Research (ESLP)",
          issuer: "CIn/UFPE · 2026",
          isNew: true,
        },
      ],
      skills: [
        {
          title: isPt
            ? "IA Aplicada, RAG & Engenharia Agêntica"
            : "Applied AI, RAG & Agentic Engineering",
          desc: isPt
            ? "Projeto pipelines modernos de IA Generativa integrando LLMs (OpenAI, Claude, Gemini, Ollama), busca vetorial com RAG, Model Context Protocol (MCP) e automações em Python que eliminam gargalos operacionais reais."
            : "I architect production Generative AI pipelines combining LLMs (OpenAI, Claude, Gemini, Ollama), vector search with RAG, Model Context Protocol (MCP), and Python automations that eliminate operational bottlenecks.",
          isNew: true,
        },
        {
          title: isPt ? "Engenheiro de Software" : "Software Engineer",
          desc: isPt
            ? "Experiência prática em aplicações full-stack e APIs escaláveis nos ecossistemas Python, Java (Spring Boot) e TypeScript (Node.js, Vue e React), priorizando arquitetura limpa, testes automatizados e confiabilidade."
            : "Hands-on experience building full-stack web apps and scalable APIs across the Python, Java (Spring Boot), and TypeScript (Node.js, Vue, and React) ecosystems, prioritizing clean architecture, automated testing, and reliability.",
        },
        {
          title: isPt
            ? "Fotografia, Música e Direção Estética"
            : "Photography, Music & Aesthetic Direction",
          desc: isPt
            ? "A fotografia e a música eletrônica expandem minha criação visual e sonora. Colaboro com projetos culturais, ecoturismo e sessões autorais para transmitir atmosfera, textura analógica e identidade."
            : "Photography and electronic music expand my visual and sonic craft. I collaborate with cultural projects, ecotourism initiatives, and live DJ sessions to convey atmosphere, analog texture, and identity.",
        },
      ],
      stack: [
        {
          name: "Python",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
        },
        {
          name: "TypeScript",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
        },
        {
          name: "Java",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
        },
        {
          name: "Spring Boot",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
        },
        {
          name: "Vue 3",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
        },
        {
          name: "React",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        },
        {
          name: "Node.js",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
        },
        {
          name: "PostgreSQL",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
        },
        {
          name: "Docker",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
        },
        {
          name: "Kubernetes",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
        },
        {
          name: "Git",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
        },
        {
          name: "Figma",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
        },
        {
          name: "DaVinci Resolve",
          icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/DaVinci_Resolve_Studio.png/500px-DaVinci_Resolve_Studio.png",
        },
      ],
      gallery: [me2, me3],
    },
    mobile1: {
      id: "mobile1",
      type: "case-study",
      title: isPt ? "Criador de Conteúdo Digital" : "Digital Content Creator",
      subtitle: isPt
        ? "Edição de vídeos e criação de thumbnails para YouTube e redes sociais, com foco em conteúdo atraente e maior engajamento."
        : "Editing videos and creating thumbnails for YouTube and social networks, focusing on simple content, attractive visuals and greater engagement.",
      company: "NAUR",
      role: isPt
        ? "Designer de Thumbnails e Editor de Vídeo"
        : "YouTube Thumbnail Designer and Video Editor",
      tools: ["DaVinci Resolve, Adobe Photoshop"],
      timeline: "2026",
      description: isPt
        ? "Como Criador de Conteúdo Digital na NAUR, foco na edição de vídeos e criação de thumbnails para YouTube e redes sociais. Meu objetivo é produzir conteúdo envolvente com visual atraente."
        : "As a Digital Content Creator at NAUR, I focus on editing videos and creating thumbnails for YouTube and social networks. My goal is to produce simple yet engaging content with attractive visuals.",
      context: isPt
        ? "Colaboro com outros criadores e clientes para entender sua visão e entregar conteúdo de alta qualidade que atenda às suas necessidades."
        : "I collaborate with other creators and clients to understand their vision and deliver high-quality content that meets their needs.",
      image: me5,
      thumb:
        "https://images.unsplash.com/photo-1621111848501-8d3634f82336?q=80&w=1000&auto=format&fit=crop",
    },
    blogs: {
      id: "blogs",
      type: "blog-list",
      title: isPt ? "Artigos & Estudos de Tecnologia" : "Writing & Technology Studies",
      subtitle: isPt
        ? "Notas de Engenharia de Software, System Design, IA Agêntica e Artigos Publicados"
        : "Software Engineering Notes, System Design, Agentic AI, and Published Articles",
      thumb:
        "https://images.pexels.com/photos/5951544/pexels-photo-5951544.jpeg?_gl=1*8vy6cx*_ga*MTc1OTQzMDY0Ny4xNzQ3OTk5OTU1*_ga_8JE65Q40S6*czE3NzAxNDMyOTIkbzEwJGcxJHQxNzcwMTQzMzMwJGoyMiRsMCRoMA..",
    },
    laptop: {
      id: "laptop",
      type: "visual-gallery",
      title: isPt ? "Portfólio Visual" : "Visual Portfolio",
      subtitle: isPt
        ? "Direção de Fotografia e Design Audiovisual"
        : "Photography Direction and Audiovisual Design",
      scrollText: isPt
        ? [
            "Na fotografia, busco explorar narrativas visuais que se expressam por meio de sensações.",
            "Paisagens e lugares remotos são, para mim, espaços onde a imponência e o silêncio revelam presença e contemplação.",
          ]
        : [
            "In photography, I seek to explore visual narratives that speak through sensations.",
            "Landscapes, remote and isolated places, for me, are spaces where grandeur and silence reveal a sense of presence, immensity, and contemplation.",
          ],
      gallery: [
        {
          id: 1,
          src: maryinolinda,
          behanceUrl: "https://www.behance.net/gallery/244600657/Mary-in-Olinda",
        },
        {
          id: 2,
          src: valleyofthemoon,
          behanceUrl:
            "https://www.behance.net/gallery/245155443/Valley-of-the-Moon",
        },
        {
          id: 3,
          src: UFPEGarden,
          behanceUrl: "https://www.behance.net/gallery/246002465/UFPE-Garden",
        },
        {
          id: 4,
          src: plantGeometry,
          behanceUrl: "https://www.behance.net/gallery/254697595/Plants-Geometry",
        },
        {
          id: 5,
          src: angeldoce,
          behanceUrl:
            "https://www.behance.net/gallery/254754063/Anjo-da-Lapa-Doce",
        },
        {
          id: 6,
          src: bluecave,
          behanceUrl:
            "https://www.behance.net/gallery/254704425/Beneath-the-Blue",
        },
        {
          id: 7,
          src: cave,
          behanceUrl:
            "https://www.behance.net/gallery/254627671/Cave-Lapa-Doce",
        },
      ],
      thumb:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000&auto=format&fit=crop",
    },
  };
};

export const projectsData = new Proxy(
  {},
  {
    get(_target, prop) {
      const data = getProjectsData();
      return Reflect.get(data, prop);
    },
    ownKeys() {
      return Reflect.ownKeys(getProjectsData());
    },
    getOwnPropertyDescriptor(_target, prop) {
      return Reflect.getOwnPropertyDescriptor(getProjectsData(), prop);
    },
  }
);
