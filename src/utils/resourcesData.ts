import carolPrintShopImg from "../assets/projects-assets/carol-print.gif";
import carolSportsImg from "../assets/projects-assets/carol-sports.gif";
import cantoAlegre from "../assets/projects-assets/canto-alegre.png";
import buscrapingImg from "../assets/projects-assets/buscraping.png";
import cyclePreviewImg from "../assets/projects-assets/cycle-preview.svg";
import { i18n } from "../i18n";

export const getResourcesData = () => {
  const locale = i18n.global.locale.value;
  const isPt = locale === "pt-BR";

  return [
    {
      id: 1,
      isNew: true,
      title: "Cycle Preview — Automação de Planos de Teste",
      subtitle: "Python / Google Sheets API / Firebird DB / CLI & HTML Reports",
      price: isPt ? "P&D CIn/UFPE × Motorola" : "R&D CIn/UFPE × Motorola",
      area: "Automation & QA",
      privateNote: isPt
        ? "Projeto interno privado desenvolvido na residência CIn/UFPE × Motorola"
        : "Private internal tool built during the CIn/UFPE × Motorola residency",
      descriptionParagraphs: isPt
        ? [
            "Em ambientes reais de validação de software mobile (ciclos do Android 16), informações essenciais para montar um plano de teste — como versões de software (Builds), versões de hardware e etiquetas (Labels) — costumam ficar espalhadas em várias fontes diferentes: planilhas de alocação, planilhas de controle e o banco de dados interno (ARAS). Cruzar tudo isso manualmente antes de cada bateria tomava tempo e abria margem para erros de preenchimento.",
            "O Cycle Preview nasceu em Python para resolver essa fragmentação de ponta a ponta. Iniciado de forma simples via linha de comando (.bat), ele valida a identidade do testador pelo Core ID e usa o SKU do aparelho junto com a semana do ciclo como chave única para buscar e cruzar automaticamente os dados entre o banco e a API do Google Sheets.",
            "No final da execução, a ferramenta entrega relatórios limpos em HTML, gera comentários padronizados prontos para copiar e colar em diferentes modalidades de teste (Exploratórios, Quick Validation, Wallet e 25 Horas) e salva logs de auditoria — reduzindo o preparo manual de 4m30s para 35s (-87%) e garantindo muito mais precisão na documentação.",
          ]
        : [
            "In real-world mobile validation environments (Android 16 test cycles), critical technical data needed to prepare a test plan — software builds, hardware versions, and software labels — was scattered across allocation spreadsheets, tracking sheets, and an internal Firebird database (ARAS). Manually cross-referencing every field before each test cycle was repetitive and error-prone.",
            "Cycle Preview was built in Python to unify that workflow. Launched through a lightweight CLI executable (.bat), it validates the tester's Core ID and uses the device SKU paired with the target test week as a single key to automatically query and cross-check hardware and software records across the database and the Google Sheets API.",
            "As output, the tool generates consolidated HTML reports, produces ready-to-paste standardized comment templates tailored for Exploratory, Quick Validation, Wallet, and 25-Hour test suites, and keeps diagnostic audit logs — cutting manual preparation from 4m30s down to 35s (-87%) while improving data accuracy across the team.",
          ],
      features: isPt
        ? [
            "Cruzamento automático de Builds, Hardware e Labels a partir do SKU e da semana de teste",
            "Integração direta em Python entre o banco de dados interno (ARAS) e a API do Google Sheets",
            "Geração de relatórios visuais em HTML e templates prontos para copiar e colar (Exploratório, Quick Validation, Wallet e 25h)",
            "Redução de 87% no tempo operacional (4m30s → 35s) com logs completos para rastreabilidade e diagnóstico",
          ]
        : [
            "Unified lookup of software builds, hardware versions, and labels keyed by device SKU and test week",
            "Automated Python integration bridging the internal ARAS database and Google Sheets API",
            "Consolidated HTML reports and copy-paste comment templates for Exploratory, Quick Validation, Wallet, and 25h suites",
            "87% faster test preparation (4m30s → 35s) backed by audit and diagnostic logs",
          ],
      previewUrl: "",
      getUrl: "",
      image: cyclePreviewImg,
      techStack: [
        "Python",
        "Google Sheets API",
        "Firebird SQL",
        "CLI (.bat)",
        "HTML Reports",
        "Audit Logs",
      ],
    },
    {
      id: 2,
      isNew: true,
      title: "buscraping — Radar ID Jovem",
      subtitle: "Python / Concurrent Scraping / BFF APIs / GitHub Actions",
      price: isPt ? "Automação & Web UI" : "Automation & Web UI",
      area: "Python & Frontend",
      privateNote: isPt
        ? "Repositório privado de automação e monitoramento contínuo"
        : "Private continuous monitoring & automation repository",
      descriptionParagraphs: isPt
        ? [
            "Encontrar passagens interestaduais com benefício do ID Jovem (100% gratuitas ou 50% de desconto) nos portais convencionais é difícil porque os filtros comuns misturam ônibus Leito/Semi-leito inelegíveis e viações que não liberam emissão online.",
            "O buscraping resolve isso consultando diretamente as APIs da ClickBus em Python com execução concorrente (sem precisar abrir navegadores pesados), filtrando apenas viagens convencionais elegíveis para 17 destinos interestaduais saindo de Recife (PE) ao longo de 60 dias.",
            "Os resultados alimentam automaticamente um painel web estático com tema claro/escuro, filtros por estado, viação e faixa de preço, visualização rápida de poltronas e exportação de resumos prontos para compartilhar no WhatsApp.",
          ]
        : [
            "Finding interstate bus tickets eligible for Brazil's ID Jovem youth benefit (100% free or 50% discount) on standard booking portals is notoriously frustrating because default filters mix ineligible luxury buses and carriers without online benefit checkout.",
            "buscraping solves this in Python by querying ClickBus BFF endpoints directly with concurrent workers — without spinning up heavy headless browsers — filtering strictly eligible conventional trips across 17 interstate routes departing from Recife over a 60-day window.",
            "Collected data automatically builds a clean static web dashboard featuring light/dark themes, state and carrier filters, seat availability counts, and one-click WhatsApp summary sharing, kept fresh via scheduled GitHub Actions.",
          ],
      features: isPt
        ? [
            "Scanner concorrente em Python direto nas APIs JSON (vagas 100% grátis e 50% de desconto)",
            "Filtragem inteligente apenas de ônibus convencionais com checkout online habilitado",
            "Painel web interativo com busca por estado, cidade, data, viação e tema claro/escuro",
            "Atualização programada via GitHub Actions e resumo formatado para WhatsApp",
          ]
        : [
            "Concurrent Python scanner querying JSON APIs directly for 100% free and 50% discounted seats",
            "Smart filtering isolating conventional buses with online benefit checkout enabled",
            "Interactive web dashboard with state, city, date, carrier filters, and light/dark themes",
            "Scheduled updates via GitHub Actions plus formatted WhatsApp trip summaries",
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
            "Aplicação web progressiva (PWA) offline-first e assistente botânico. Utiliza visão multimodal do Google Gemini AI para identificar espécies de plantas a partir de fotos das folhas, calcular cronogramas de rega e fornecer guias práticos de propagação.",
            "Conta com API REST em Java 21 e Spring Boot 3 integrada a banco relacional PostgreSQL (AWS RDS) com migrações Flyway, armazenamento de mídia em AWS S3 e testes de integração automatizados com Testcontainers.",
          ]
        : [
            "Offline-first Progressive Web App (PWA) and botanical assistant. Uses Google Gemini multimodal vision to identify plant species from leaf photos, calculate watering schedules, and provide step-by-step propagation guides.",
            "Backed by a Java 21 and Spring Boot 3 REST API integrated with Flyway-managed PostgreSQL (AWS RDS), AWS S3 media storage, and automated Testcontainers integration suites.",
          ],
      features: isPt
        ? [
            "Identificação botânica por foto com Google Gemini",
            "Persistência híbrida: PWA offline-first (IndexedDB) + PostgreSQL (AWS RDS) & S3",
            "Migrações versionadas com Flyway e testes automatizados via Testcontainers",
            "Guias de propagação, alertas de rega e suporte bilíngue (PT-BR / EN)",
          ]
        : [
            "Plant species photo identification with Google Gemini",
            "Hybrid persistence: offline-first PWA (IndexedDB) + PostgreSQL (AWS RDS) & S3",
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
      ],
    },
    {
      id: 4,
      title: "Carol Print Shop - Website",
      subtitle: "HTML/CSS/JS",
      price: isPt ? "Projeto Freelance" : "Freelance Project",
      area: "Frontend",
      descriptionParagraphs: isPt
        ? [
            "Desenvolvimento do site portfólio profissional para a Carol Print Shop. Construído com HTML, CSS, JavaScript e uma API RESTful para recuperar e exibir conteúdo dinamicamente, com foco na apresentação clara de serviços gráficos e produtos.",
          ]
        : [
            "Development of a professional portfolio website for Carol Print Shop. Built with HTML, CSS, JavaScript, and a RESTful API to dynamically retrieve and display content with a clean presentation of printing services and products.",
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
      title: "Carol Esportes - E-commerce",
      subtitle: "HTML/CSS/JavaScript",
      price: isPt ? "Projeto Freelance" : "Freelance Project",
      area: "Frontend",
      descriptionParagraphs: isPt
        ? [
            "Website de vendas da Carol Esportes, loja local de artigos esportivos. Desenvolvido para apresentar o catálogo por categorias e facilitar a experiência de compra com navegação rápida e responsiva.",
          ]
        : [
            "Sales website for Carol Esportes, a local sporting goods store. Designed to showcase products by category with fast, responsive navigation across desktop and mobile devices.",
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
