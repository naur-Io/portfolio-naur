import carolPrintShopImg from "../assets/projects-assets/carol-print.gif";
import carolSportsImg from "../assets/projects-assets/carol-sports.gif";
import cantoAlegre from "../assets/projects-assets/canto-alegre.png";
import naurStudioImg from "../assets/projects-assets/naur-studio.gif";
import cyclePreviewImg from "../assets/projects-assets/cycle-preview.svg";
import { i18n } from "../i18n";

export const getResourcesData = () => {
  const locale = i18n.global.locale.value;
  const isPt = locale === "pt-BR";

  return [
    {
      id: 1,
      isNew: true,
      title: "naur. — Sets & Originals",
      subtitle: "Vue 3 / TypeScript / Mixcloud & SoundCloud APIs",
      price: isPt ? "Projeto Autoral" : "Creator Platform",
      area: "Frontend & Audio",
      description: isPt
        ? "Hub musical interativo em estética Bento/Linktree com granulado analógico dinâmico para divulgação de DJ sets ao vivo e faixas autorais. Conta com capas animadas em vinil, players integrados com reprodução instantânea via Mixcloud e SoundCloud e contador global de curtidas em tempo real."
        : "Interactive music showcase built in a film-grain Bento/Linktree aesthetic for live recorded DJ sets and original tracks. Features spinning vinyl video covers, instant embedded Mixcloud & SoundCloud playback, and a real-time global track like counter.",
      features: isPt
        ? [
            "Players embutidos com autoplay estilo Spotify (Mixcloud & SoundCloud)",
            "Sincronização automática de sets via API pública do Mixcloud",
            "Contador global de curtidas em tempo real com persistência local",
            "Layout Bento 2 colunas no desktop e Linktree responsivo no mobile",
            "Suporte bilíngue instantâneo (PT / EN) e textura de chiado analógico",
          ]
        : [
            "Spotify-style click-to-play embedded Mixcloud & SoundCloud players",
            "Automatic cloudcast URL synchronization via Mixcloud API",
            "Real-time global like counter backed by local state persistence",
            "Adaptive 2-column desktop Bento & mobile-first Linktree layout",
            "Instant bilingual toggle (PT / EN) and animated analog film grain",
          ],
      previewUrl: "https://naurstudio.vercel.app/",
      getUrl: "",
      image: naurStudioImg,
      techStack: [
        "Vue 3",
        "TypeScript",
        "Vite",
        "Mixcloud API",
        "SoundCloud Widget",
        "CSS Motion",
      ],
    },
    {
      id: 2,
      isNew: true,
      title: "Cycle Preview — QA & R&D Automation",
      subtitle: "Python / Google APIs / Node.js / Docker / CI-CD",
      price: isPt ? "P&D CIn/UFPE × Motorola" : "R&D CIn/UFPE × Motorola",
      area: "Automation & QA",
      description: isPt
        ? "Solução computacional desenvolvida no projeto de P&D&I entre o CIn/UFPE e a Motorola Mobility. Automatiza a triagem de impacto em monorepos Android, categorização de testes de regressão e geração determinística de relatórios de Change Request, reduzindo o ciclo operacional em 87% (de 4m30s para 35s)."
        : "Engineering automation tool built within the CIn/UFPE × Motorola Mobility R&D partnership. Automates change-request impact triage across Android monorepos, regression suite selection, and deterministic CI reporting, cutting manual validation prep by 87% (from 4m30s down to 35s).",
      features: isPt
        ? [
            "Redução de 87% no tempo de triagem operacional (4m30s → 35s por ciclo)",
            "Integração automatizada em Python com Google APIs e bancos de teste",
            "Seleção cirúrgica de casos de teste de regressão por análise de impacto",
            "Geração padronizada de relatórios técnicos de Change Request para CI/CD",
          ]
        : [
            "87% reduction in operational test triage time (4m30s → 35s per run)",
            "Automated Python pipelines integrated with Google APIs and QA datasets",
            "Targeted regression test selection driven by change impact analysis",
            "Deterministic Change Request quality reports for CI/CD workflows",
          ],
      previewUrl: "",
      getUrl: "https://github.com/naur-Io/software-testing-tools-python-java",
      image: cyclePreviewImg,
      techStack: [
        "Python",
        "Google APIs",
        "Node.js",
        "ShellScript",
        "Docker",
        "CI/CD",
      ],
    },
    {
      id: 3,
      isUpdated: true,
      title: "Canto Alegre",
      subtitle: "React 18 / Java 21 Spring Boot 3 / AWS (RDS & S3) / Gemini AI",
      price: isPt ? "Projeto Código Aberto" : "Open Source Project",
      area: "Full Stack & AI",
      description: isPt
        ? "Aplicação web progressiva (PWA) offline-first e assistente botânico inteligente. Combina visão multimodal do Google Gemini AI com arquitetura cloud em Java 21 / Spring Boot 3, banco relacional AWS RDS PostgreSQL versionado com Flyway, armazenamento de mídia em AWS S3 e testes de integração com Testcontainers."
        : "Offline-first Progressive Web App (PWA) and intelligent botanical assistant. Combines Google Gemini multimodal AI vision with a cloud-ready Java 21 / Spring Boot 3 backend, Flyway-managed AWS RDS PostgreSQL, AWS S3 media storage, and Testcontainers integration suites.",
      features: isPt
        ? [
            "Identificação botânica por IA multimodal com Google Gemini",
            "Persistência híbrida: PWA offline-first (IndexedDB) + AWS RDS PostgreSQL & S3",
            "Migrações versionadas com Flyway e testes automatizados via Testcontainers",
            "Guias de propagação, alertas de rega e suporte bilíngue (PT-BR / EN)",
          ]
        : [
            "Multimodal plant species identification powered by Google Gemini AI",
            "Hybrid persistence: offline-first PWA (IndexedDB) + AWS RDS PostgreSQL & S3",
            "Flyway database migrations and automated Testcontainers suites",
            "Propagation guides, watering alerts, and bilingual UI (PT-BR / EN)",
          ],
      previewUrl: "https://canto-alegre-nine.vercel.app/",
      getUrl: "https://github.com/naur-Io/Canto-Alegre.git",
      image: cantoAlegre,
      techStack: [
        "React 18",
        "PWA / IndexedDB",
        "Java 21",
        "Spring Boot 3",
        "AWS RDS & S3",
        "Testcontainers",
        "Google Gemini AI",
      ],
    },
    {
      id: 4,
      title: "Carol Print Shop - Website",
      subtitle: "HTML/CSS/JS",
      price: isPt ? "Projeto Freelance" : "Freelance Project",
      area: "Frontend",
      description: isPt
        ? "Desenvolvimento do site portfólio profissional para a Carol Print Shop. Construído com HTML, CSS, JavaScript e uma API RESTful para recuperar e exibir conteúdo dinamicamente. Um site simples, moderno e funcional focado na apresentação de serviços e produtos."
        : "Development of a professional portfolio website for Carol Print Shop. Built with HTML, CSS, JavaScript, and a RESTful API to dynamically retrieve and display content. A simple, modern, and functional website focused on showcasing services and products.",
      features: isPt
        ? ["Layout Responsivo", "Carregamento Dinâmico via API REST"]
        : ["Responsive Layout", "Dynamic Loading via REST API"],
      previewUrl: "https://carolgrafica.com.br/",
      getUrl: "https://github.com/naur-Io/CarolCopiadoraKM",
      image: carolPrintShopImg,
      techStack: ["HTML", "CSS", "JavaScript", "REST API"],
    },
    {
      id: 5,
      title: "Carol Esportes - E-commerce",
      subtitle: "HTML/CSS/JavaScript",
      price: isPt ? "Projeto Freelance" : "Freelance Project",
      area: "Frontend",
      description: isPt
        ? "Website de vendas da Carol Esportes, loja local de artigos esportivos. Desenvolvido para exibir e vender produtos esportivos de alta qualidade com experiência fluida e layout responsivo."
        : "Carol Esportes' sales website, a local sporting goods store. Designed to display and sell high-quality sporting goods with a fluid user experience and a responsive layout.",
      features: isPt
        ? [
            "Catálogo de produtos por categoria",
            "Design totalmente responsivo",
            "Carregamento rápido e navegação fluida",
          ]
        : [
            "Product catalog by category",
            "Fully responsive design",
            "Fast loading and smooth navigation",
          ],
      previewUrl: "https://carol-sports-km.vercel.app/",
      getUrl: "https://github.com/SrLuc/CarolSportsKM",
      image: carolSportsImg,
      techStack: ["HTML", "CSS", "JavaScript"],
    },
  ];
};

export const resourcesData = new Proxy([] as ReturnType<typeof getResourcesData>, {
  get(_target, prop) {
    const data = getResourcesData();
    return Reflect.get(data, prop);
  },
});
