import carolPrintShopImg from "../assets/projects-assets/carol-print.gif";
import carolSportsImg from "../assets/projects-assets/carol-sports.gif";
import cantoAlegre from "../assets/projects-assets/canto-alegre.png";
import buscrapingImg from "../assets/projects-assets/buscraping-preview.svg";
import cyclePreviewImg from "../assets/projects-assets/cycle-preview.svg";
import { i18n } from "../i18n";

export const getResourcesData = () => {
  const locale = i18n.global.locale.value;
  const isPt = locale === "pt-BR";

  return [
    {
      id: 1,
      isNew: true,
      title: isPt
        ? "Cycle Preview: Automação de Planos de Teste"
        : "Cycle Preview: Test Plan Automation",
      subtitle: "Python / Google Sheets API / SQL Database / CLI & HTML Reports",
      price: isPt ? "P&D CIn/UFPE × Motorola" : "R&D CIn/UFPE × Motorola",
      area: "Automation & QA",
      privateNote: isPt
        ? "Projeto interno privado desenvolvido na residência CIn/UFPE × Motorola"
        : "Private internal tool built during the CIn/UFPE × Motorola residency",
      descriptionParagraphs: isPt
        ? [
            "Em ciclos reais de validação de software mobile, informações críticas como <strong>versões de software (Builds), versões de hardware e etiquetas (Labels)</strong> ficavam distribuídas em diferentes planilhas de alocação e em um <strong>banco de dados corporativo interno</strong>. Reunir esses dados manualmente antes de cada bateria consumia tempo e gerava risco de inconsistências.",
            "O <strong>Cycle Preview</strong> foi construído em <strong>Python</strong> com interface de linha de comando (<code>.bat</code>) para unificar essa coleta. A ferramenta valida o <strong>ID do usuário</strong> no banco de dados e utiliza o <strong>SKU do dispositivo</strong> junto à <strong>semana de execução</strong> para triangular automaticamente os registros de hardware e software via <strong>API do Google Sheets</strong>.",
            "Como resultado, o sistema consolida os dados em <strong>relatórios HTML</strong>, gera templates de comentários padronizados prontos para copiar e colar em diferentes <strong>tipos de testes (exploratórios, funcionais, de regressão e de longa duração)</strong> e mantém logs para auditoria, alcançando <strong>87% de redução no tempo operacional (de 4m30s para 35s)</strong>.",
          ]
        : [
            "In real-world mobile validation cycles, critical information such as <strong>software builds, hardware versions, and software labels</strong> was scattered across multiple allocation spreadsheets and an <strong>internal corporate database</strong>. Gathering everything manually before each cycle was slow and prone to inconsistencies.",
            "<strong>Cycle Preview</strong> was built in <strong>Python</strong> as a lightweight CLI tool (<code>.bat</code>) to unify that lookup. It validates the tester's <strong>user ID</strong> against the database and uses the <strong>device SKU</strong> paired with the <strong>target test week</strong> to automatically cross-reference hardware and software data via the <strong>Google Sheets API</strong>.",
            "As output, the tool consolidates everything into clean <strong>HTML reports</strong>, generates ready-to-paste standardized comment templates across multiple <strong>test types (exploratory, functional, regression, and endurance testing)</strong>, and keeps diagnostic audit logs, achieving an <strong>87% reduction in manual prep time (from 4m30s down to 35s)</strong>.",
          ],
      features: isPt
        ? [
            "Triangulação automática de <strong>Builds, Hardware e Labels</strong> a partir do <strong>SKU, ID e semana de teste</strong>",
            "Integração direta em <strong>Python</strong> entre o banco de dados interno e a <strong>API do Google Sheets</strong>",
            "Geração de <strong>relatórios em HTML</strong> e templates padronizados para testes exploratórios, funcionais, de regressão e longa duração",
            "<strong>Redução de 87% no esforço manual (4m30s → 35s)</strong> com arquivos de log para auditoria e rastreabilidade",
          ]
        : [
            "Automated cross-referencing of <strong>Builds, Hardware, and Labels</strong> keyed by <strong>SKU, user ID, and test week</strong>",
            "Direct <strong>Python</strong> integration bridging the internal database and the <strong>Google Sheets API</strong>",
            "Consolidated <strong>HTML reports</strong> and copy-paste templates for exploratory, functional, regression, and endurance test types",
            "<strong>87% faster preparation (4m30s → 35s)</strong> backed by audit and diagnostic log files",
          ],
      previewUrl: "",
      getUrl: "",
      image: cyclePreviewImg,
      techStack: [
        "Python",
        "Google Sheets API",
        "SQL Database",
        "CLI (.bat)",
        "HTML Reports",
        "Audit Logs",
      ],
    },
    {
      id: 2,
      isNew: true,
      title: isPt
        ? "BuScraping: Radar ID Jovem"
        : "BuScraping: ID Jovem Ticket Radar",
      subtitle: "Python / Concurrent Scraping / BFF APIs / GitHub Actions",
      price: isPt ? "Automação & Web UI" : "Automation & Web UI",
      area: "Python & Frontend",
      privateNote: isPt
        ? "Repositório privado de automação e monitoramento contínuo"
        : "Private continuous monitoring & automation repository",
      descriptionParagraphs: isPt
        ? [
            "Localizar passagens interestaduais com benefício do <strong>ID Jovem (100% gratuitas ou 50% de desconto)</strong> nos buscadores tradicionais é difícil porque os filtros comuns misturam categorias executivas inelegíveis e viações sem emissão online.",
            "O <strong>BuScraping</strong> resolve esse problema em <strong>Python</strong> consultando diretamente os endpoints BFF com <strong>workers concorrentes</strong>, sem depender de navegadores pesados. Ele filtra exclusivamente <strong>ônibus convencionais elegíveis</strong> em <strong>17 rotas interestaduais</strong> saindo de Recife (PE) em uma janela de 60 dias.",
            "Os dados alimentam automaticamente um <strong>painel web estático</strong> com tema claro e escuro, filtros por estado, viação e preço, mapa rápido de disponibilidade e resumos prontos para envio no WhatsApp via <strong>GitHub Actions</strong>.",
          ]
        : [
            "Finding interstate bus tickets eligible for Brazil's <strong>ID Jovem benefit (100% free or 50% discount)</strong> on standard portals is frustrating because default filters mix ineligible luxury classes and carriers without online benefit checkout.",
            "<strong>BuScraping</strong> solves this in <strong>Python</strong> by querying BFF endpoints directly with <strong>concurrent workers</strong> and zero headless browser overhead, isolating strictly eligible <strong>conventional buses across 17 interstate routes</strong> from Recife over a 60-day window.",
            "Collected data automatically generates a <strong>static web dashboard</strong> with light and dark themes, state and carrier filters, seat availability counts, and one-click WhatsApp trip summaries powered by <strong>GitHub Actions</strong>.",
          ],
      features: isPt
        ? [
            "Scanner concorrente em <strong>Python</strong> direto nas APIs JSON mapeando vagas <strong>100% gratuitas e 50% de desconto</strong>",
            "Filtragem automática apenas de <strong>ônibus convencionais</strong> com emissão online habilitada",
            "Painel web interativo com busca por <strong>estado, cidade, data, viação</strong> e suporte a tema claro e escuro",
            "Atualização programada via <strong>GitHub Actions</strong> e geração de resumo pronto para WhatsApp",
          ]
        : [
            "Concurrent <strong>Python</strong> scanner querying JSON APIs directly for <strong>100% free and 50% discounted</strong> seats",
            "Automated filtering isolating <strong>conventional buses</strong> with online benefit checkout enabled",
            "Interactive web dashboard with <strong>state, city, date, carrier filters</strong>, and light/dark themes",
            "Scheduled updates via <strong>GitHub Actions</strong> plus formatted WhatsApp trip summaries",
          ],
      previewUrl: "",
      getUrl: "",
      image: buscrapingImg,
      techStack: [
        "Python 3",
        "ThreadPoolExecutor",
        "REST / BFF APIs",
        "HTML / CSS / JS",
        "GitHub Actions",
      ],
    },
    {
      id: 3,
      isUpdated: true,
      title: "Canto Alegre",
      subtitle: "React 18 / Java 21 Spring Boot 3 / AWS (RDS & S3) / Gemini AI",
      price: isPt ? "Projeto Código Aberto" : "Open Source Project",
      area: "Full Stack",
      descriptionParagraphs: isPt
        ? [
            "Aplicação web progressiva (<strong>PWA offline-first</strong>) e assistente botânico. Utiliza visão multimodal do <strong>Google Gemini AI</strong> para identificar espécies de plantas a partir de fotos das folhas, calcular cronogramas de rega e fornecer guias práticos de propagação.",
            "Conta com API REST em <strong>Java 21 e Spring Boot 3</strong> integrada a banco relacional <strong>PostgreSQL (AWS RDS)</strong> com migrações Flyway, armazenamento de mídia em <strong>AWS S3</strong> e testes de integração automatizados com <strong>Testcontainers</strong>.",
          ]
        : [
            "<strong>Offline-first Progressive Web App (PWA)</strong> and botanical assistant. Uses <strong>Google Gemini multimodal vision</strong> to identify plant species from leaf photos, calculate watering schedules, and provide step-by-step propagation guides.",
            "Backed by a <strong>Java 21 and Spring Boot 3</strong> REST API integrated with Flyway-managed <strong>PostgreSQL (AWS RDS)</strong>, <strong>AWS S3</strong> media storage, and automated <strong>Testcontainers</strong> integration suites.",
          ],
      features: isPt
        ? [
            "Identificação botânica por foto com <strong>Google Gemini</strong>",
            "Persistência híbrida: <strong>PWA offline-first (IndexedDB) + PostgreSQL (AWS RDS) & S3</strong>",
            "Migrações versionadas com <strong>Flyway</strong> e testes automatizados via <strong>Testcontainers</strong>",
            "Guias de propagação, alertas de rega e suporte bilíngue (PT-BR / EN)",
          ]
        : [
            "Plant species photo identification with <strong>Google Gemini</strong>",
            "Hybrid persistence: <strong>offline-first PWA (IndexedDB) + PostgreSQL (AWS RDS) & S3</strong>",
            "<strong>Flyway</strong> database migrations and automated <strong>Testcontainers</strong> suites",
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
      ],
    },
    {
      id: 4,
      title: "Carol Print Shop: Website",
      subtitle: "HTML/CSS/JS",
      price: isPt ? "Projeto Freelance" : "Freelance Project",
      area: "Frontend",
      descriptionParagraphs: isPt
        ? [
            "Desenvolvimento do site portfólio profissional para a <strong>Carol Print Shop</strong>. Construído com HTML, CSS, JavaScript e uma <strong>API RESTful</strong> para recuperar e exibir conteúdo dinamicamente, com foco na apresentação clara de serviços gráficos e produtos.",
          ]
        : [
            "Development of a professional portfolio website for <strong>Carol Print Shop</strong>. Built with HTML, CSS, JavaScript, and a <strong>RESTful API</strong> to dynamically retrieve and display content with a clean presentation of printing services and products.",
          ],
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
      title: "Carol Esportes: E-commerce",
      subtitle: "HTML/CSS/JavaScript",
      price: isPt ? "Projeto Freelance" : "Freelance Project",
      area: "Frontend",
      descriptionParagraphs: isPt
        ? [
            "Website de vendas da <strong>Carol Esportes</strong>, loja local de artigos esportivos. Desenvolvido para apresentar o catálogo por categorias e facilitar a experiência de compra com <strong>navegação rápida e responsiva</strong>.",
          ]
        : [
            "Sales website for <strong>Carol Esportes</strong>, a local sporting goods store. Designed to showcase products by category with <strong>fast, responsive navigation</strong> across desktop and mobile devices.",
          ],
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
