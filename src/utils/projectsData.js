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
        ? "Engenheiro de Software, Educador, Pesquisador & Criativo Visual"
        : "Software Engineer, Educator, Researcher & Visual Creative",
      storyParagraphs: isPt
        ? [
            "Sou natural de Recife (PE), graduado em Análise e Desenvolvimento de Sistemas pelo SENAC Pernambuco e pós-graduado em Engenharia de Software e Análise de Testes pelo Centro de Informática da UFPE (CIn/UFPE), em residência tecnológica realizada em parceria com a Motorola.",
            "Minha caminhada conecta educação, pesquisa, tecnologia e arte. Ao longo dos últimos anos no ecossistema de inovação de Pernambuco — passando por iniciativas no Porto Digital, Softex, Aponti/MCTI e CESAR School — atuei construindo aplicações web, automações de engenharia e também lecionando e mentorando novos desenvolvedores em sala de aula.",
            "Simultaneamente, vivencio o nomadismo digital e encontro na fotografia, na música e na narrativa audiovisual formas de explorar novos lugares, pessoas e atmosferas, unindo rigor técnico, impacto educacional e sensibilidade estética.",
          ]
        : [
            "Born and raised in Recife, Brazil, I hold a degree in Systems Analysis and Development from SENAC Pernambuco and a postgraduate specialization in Software Engineering and Testing Analysis from the Federal University of Pernambuco (CIn/UFPE), completed through an R&D residency with Motorola.",
            "My journey bridges education, research, technology, and art. Across Pernambuco's innovation ecosystem — including initiatives with Porto Digital, Softex, Aponti/MCTI, and CESAR School — I have built full-stack software and engineering automations while also teaching and mentoring aspiring developers.",
            "Simultaneously, I embrace digital nomadism and turn to photography, music, and audiovisual storytelling as ways to explore new places, people, and atmospheres — uniting technical craft, educational impact, and visual expression.",
          ],
      contactSubtitle: isPt
        ? "Aberto a novos projetos, colaborações criativas, pesquisa e conversas sobre tecnologia, educação e audiovisual."
        : "Open to new software projects, creative collaborations, research, and conversations around technology, education, and visual art.",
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
          title: isPt
            ? "Pós-Graduação em Eng. de Software e Análise de Testes"
            : "Postgraduate Residency in Software Engineering & QA",
          issuer: "CIn/UFPE × Motorola Mobility · 2025–2026",
          isNew: true,
        },
        {
          title: "Scrum Foundation Professional Certificate (SFPC™ & SFC™)",
          issuer: "CertiProf & SCRUMstudy · 2026",
          isNew: true,
        },
        {
          title: "ServiceNow — Executive Micro-Certification",
          issuer: "ServiceNow University · 2026",
          isNew: true,
        },
        {
          title: isPt
            ? "Tecnólogo em Análise e Desenvolvimento de Sistemas"
            : "B.Tech in Systems Analysis and Development",
          issuer: "SENAC Pernambuco · 2022–2024",
          isNew: false,
        },
      ],
      skills: [
        {
          title: isPt ? "Engenheiro de Software" : "Software Engineer",
          desc: isPt
            ? "Tenho experiência prática no desenvolvimento de software, com foco em aplicações web full-stack e automação. Trabalho principalmente com os ecossistemas Python, Java e TypeScript, priorizando arquitetura bem definida, performance e testes de software como pilares centrais de cada projeto."
            : "I have hands-on experience in software development, focusing on full-stack web applications and automation. I primarily work across the Python, Java, and TypeScript ecosystems, prioritizing clean architecture, performance, and software testing as core pillars of every project.",
        },
        {
          title: isPt
            ? "Fotografia e Direção Estética"
            : "Photography and Aesthetic Direction",
          desc: isPt
            ? "A fotografia é parte integrante de como crio narrativas visuais. Além de colaborar com projetos culturais, iniciativas de ecoturismo e espaços criativos por meio da fotografia e presença digital, busco trabalhar com pessoas e atmosferas para transmitir identidade e significado."
            : "Photography is integral to how I craft visual narratives. Alongside collaborating with cultural projects, ecotourism initiatives, and creative spaces through photography and digital presence, I work with people and atmosphere to convey identity and meaning.",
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
        ? "Estudos aprofundados de Arquitetura de Software e artigos publicados na comunidade"
        : "In-depth Software Architecture studies and published community articles",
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
