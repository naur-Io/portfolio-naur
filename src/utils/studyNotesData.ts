import architectureCover from '../assets/architecture-study-cover.svg'
import { i18n } from '../i18n'

export interface StudyTable {
  headers: string[]
  rows: string[][]
}

export interface StudyCodeBlock {
  label: string
  code: string
}

export interface StudyMetricRow {
  metric: string
  monolith: number
  modular: number
  microservices: number
}

export interface StudySection {
  heading: string
  paragraphs: string[]
  callout?: string
  diagramType?: 'partitioning' | 'network-flow'
  metricsChart?: {
    title: string
    legend: [string, string, string]
    rows: StudyMetricRow[]
  }
  codeBlocks?: StudyCodeBlock[]
  table?: StudyTable
  bullets?: string[]
}

export interface StudyNote {
  id: string
  isNew: boolean
  date: string
  tag: string
  readTime: string
  image: string
  externalUrl?: string
  title: string
  summary: string
  sections: StudySection[]
}

export const getStudyNotesData = (): StudyNote[] => {
  const isPt = i18n.global.locale.value === 'pt-BR'

  return [
    {
      id: 'modular-monolith-tradeoffs',
      isNew: true,
      date: isPt ? 'Dez 2026' : 'Dec 2026',
      tag: isPt ? 'Arquitetura de Software' : 'Software Architecture',
      readTime: isPt ? '10 min de leitura' : '10 min read',
      image: architectureCover,
      externalUrl: 'https://dev.to/naur_io/monolith-modular-vs-microservices-1kgn',
      title: isPt
        ? 'Monolito vs. Monolito Modular vs. Microsserviços: Trade-offs e Fronteiras de Domínio'
        : 'Monolith vs. Modular Monolith vs. Microservices: Trade-offs and Domain Boundaries',
      summary: isPt
        ? 'Estudo visual e prático sobre como organizar domínios de negócio (<strong>Pedidos, Pagamento e Estoque</strong>), por que toda decisão arquitetural cobra um preço e como evoluir sistemas com segurança.'
        : 'A visual, practical study on organizing business domains (<strong>Orders, Payments, and Inventory</strong>), why every architectural style carries a price tag, and how to evolve systems safely.',
      sections: isPt
        ? [
            {
              heading: '1. Arquitetura como Gestão Consciente de Trade-offs',
              paragraphs: [
                'Como destacam Mark Richards e Neal Ford em <strong>Fundamentos da Arquitetura de Software</strong>, arquitetar um sistema não consiste em desenhar caixas bonitas, mas em <strong>tomar decisões estruturais difíceis e caras de reverter</strong>: onde os dados vivem, como os módulos se comunicam e quais fronteiras protegem o negócio.',
                '<strong>Não existe arquitetura sem desvantagens.</strong> O papel de quem projeta software não é buscar uma solução perfeita, mas tornar os trade-offs visíveis para equilibrar <strong>simplicidade operacional, velocidade de entrega, acoplamento e escalabilidade</strong> de acordo com a realidade do time.'
              ],
              callout:
                '<strong>Regra de ouro para decisões técnicas:</strong> traduza escolhas de arquitetura em impacto real. Microsserviços adicionam saltos de rede e compensação de falhas em troca de permitir que <strong>múltiplos times façam deploy de forma independente</strong>.'
            },
            {
              heading: '2. Particionamento Técnico vs. Particionamento por Domínio',
              paragraphs: [
                'Antes de separar servidores ou contêineres, a decisão mais importante acontece dentro do próprio repositório. No <strong>particionamento técnico</strong>, agrupamos arquivos por camada tecnológica (<code>controllers/</code>, <code>services/</code>, <code>repositories/</code>), o que obriga qualquer mudança de negócio a atravessar todo o projeto.',
                'Já no <strong>particionamento por domínio</strong>, organizamos o código em <strong>fatias verticais de negócio</strong> (<code>pedidos/</code>, <code>pagamento/</code>, <code>estoque/</code>). Isso contém o impacto de alterações, reduz o <strong>acoplamento eferente (fan-out)</strong> e prepara o sistema tanto para um Monolito Modular sólido quanto para extrações futuras.'
              ],
              diagramType: 'partitioning'
            },
            {
              heading: '3. Comparativo Conciso no Código: As 3 Abordagens',
              paragraphs: [
                'No <strong>Monolito Tradicional</strong>, um único método mistura queries SQL de produtos, estoque e pedidos com rollback manual frágil. No <strong>Monolito Modular</strong>, cada domínio é dono exclusivo das suas tabelas e conversa apenas por contratos em memória. Já em <strong>Microsserviços</strong>, cada domínio roda em seu próprio processo e banco isolado, comunicando-se via rede:'
              ],
              codeBlocks: [
                {
                  label: '1. Monolito Acoplado: queries cruzadas sem fronteira',
                  code: `// Qualquer classe altera tabelas de outros domínios diretamente
db.query("UPDATE produtos SET estoque = estoque - 1");
if (!processarCartao(usuarioId)) {
  db.query("UPDATE produtos SET estoque = estoque + 1"); // rollback manual frágil
}`
                },
                {
                  label: '2. Monolito Modular: contratos explícitos em memória (1 deploy)',
                  code: `// Pedidos nunca toca na tabela de Estoque; usa a interface do módulo
await EstoqueService.reservar(itens);
await PagamentoService.cobrar(usuarioId, total); // chamada local rápida (ACID)`
                },
                {
                  label: '3. Microsserviços: processos e bancos isolados via rede (N deploys)',
                  code: `// Cada serviço tem seu próprio banco (pedidos_db, pagto_db, estoque_db)
await fetch("http://estoque-svc:3003/reservar", { method: "POST", body });
await fetch("http://pagto-svc:3002/cobrar", { method: "POST", body }); // sujeito a timeout`
                }
              ]
            },
            {
              heading: '4. Gráfico de Trade-offs e Comparativo Estrutural',
              paragraphs: [
                'Quando dois serviços separados compartilham as mesmas tabelas físicas, perde-se o deploy independente e surge o anti-padrão do <strong>monolito distribuído</strong>. Pela <strong>Lei de Conway</strong>, microsserviços reais exigem squads autônomos e alta maturidade de DevOps, CI/CD e observabilidade.'
              ],
              metricsChart: {
                title: 'Intensidade por Dimensão Arquitetural (0 a 100%)',
                legend: ['Monolito Acoplado', 'Monolito Modular', 'Microsserviços'],
                rows: [
                  { metric: 'Simplicidade Operacional e Deploy', monolith: 92, modular: 90, microservices: 28 },
                  { metric: 'Isolamento e Fronteiras de Domínio', monolith: 18, modular: 84, microservices: 96 },
                  { metric: 'Escala Elástica por Domínio', monolith: 22, modular: 30, microservices: 95 },
                  { metric: 'Custo de Rede, Observabilidade e Infra', monolith: 15, modular: 18, microservices: 92 }
                ]
              },
              table: {
                headers: ['Dimensão', 'Monolito Tradicional', 'Monolito Modular', 'Microsserviços'],
                rows: [
                  ['Unidades de Deploy', '1 (único)', '1 (único)', 'N (um por serviço)'],
                  ['Banco de Dados', 'Compartilhado sem regras', 'Donos claros por módulo', '1 banco exclusivo por serviço'],
                  ['Comunicação', 'Direta e acoplada', 'Em memória via interfaces', 'Rede (HTTP, gRPC, Filas)'],
                  ['Escala de Times', 'Difícil', 'Boa', 'Alta (squads independentes)'],
                  ['Sofre Trade-off CAP?', 'Não', 'Não', 'Sim (partições de rede)']
                ]
              }
            },
            {
              heading: '5. O Imposto da Rede: Teorema CAP, Sagas e Resiliência',
              paragraphs: [
                'Trocar uma chamada em memória por uma chamada de rede introduz <strong>falhas parciais</strong>: a requisição pode chegar ao serviço de pagamento, cobrar o cliente e perder a resposta antes de confirmar o pedido. Diante de falhas de rede, o <strong>Teorema CAP</strong> obriga a escolher entre <strong>Consistência imediata (C)</strong> ou <strong>Disponibilidade com consistência eventual (A)</strong>.'
              ],
              diagramType: 'network-flow',
              bullets: [
                '<strong>Saga Pattern:</strong> divide fluxos distribuídos em transações locais sequenciais acompanhadas de <strong>transações compensatórias</strong> caso uma etapa posterior falhe.',
                '<strong>Coreografia vs. Orquestração:</strong> na <strong>Coreografia</strong> (eventos em Kafka/RabbitMQ), serviços reagem de forma autônoma; na <strong>Orquestração</strong>, um coordenador central gerencia o estado e os rollbacks.',
                '<strong>Circuit Breaker e Idempotência:</strong> o Circuit Breaker interrompe chamadas para serviços degradados (<em>fail-fast</em>), enquanto chaves de <strong>idempotência</strong> evitam cobranças duplicadas em filas <em>at-least-once</em>.'
              ]
            },
            {
              heading: '6. Quando Escolher Cada Estilo?',
              paragraphs: [
                'Começar um sistema novo diretamente em microsserviços raramente compensa porque <strong>as fronteiras certas do domínio ainda não são conhecidas no início</strong>. Ajustar um módulo em um Monolito Modular é uma refatoração rápida; corrigir fronteiras erradas em Microsserviços exige migração de bancos e coordenação entre repositórios.'
              ],
              bullets: [
                '<strong>Monolito Tradicional:</strong> indicado apenas para protótipos rápidos, provas de conceito e MVPs descartáveis.',
                '<strong>Monolito Modular (Escolha Recomendada):</strong> melhor ponto de partida para a maioria dos produtos. Entrega <strong>fronteiras limpas de domínio</strong> e transações locais sem pagar cedo demais a complexidade distribuída.',
                '<strong>Microsserviços:</strong> ideais quando há necessidade comprovada de <strong>escalar times autônomos ou infraestrutura de forma assimétrica</strong>, apoiados por CI/CD maduro e tracing distribuído.'
              ]
            }
          ]
        : [
            {
              heading: '1. Architecture as Deliberate Trade-off Management',
              paragraphs: [
                'As Mark Richards and Neal Ford highlight in <strong>Fundamentals of Software Architecture</strong>, software architecture is not about drawing clean boxes, it is about <strong>making structural decisions that are expensive to reverse</strong>: where data lives, how modules communicate, and which boundaries protect business domains.',
                '<strong>Every architectural style carries trade-offs.</strong> Rather than chasing a silver bullet, effective engineering makes those trade-offs explicit across <strong>operational simplicity, delivery speed, coupling, and scalability</strong>.'
              ],
              callout:
                '<strong>Practical rule of thumb:</strong> frame architecture choices around real impact. Microservices add network hops and failure compensation in exchange for letting <strong>autonomous squads deploy on independent schedules</strong>.'
            },
            {
              heading: '2. Technical Partitioning vs. Domain Partitioning',
              paragraphs: [
                'Before splitting containers, the most impactful boundary decision happens inside the repository. <strong>Technical partitioning</strong> groups code by layer (<code>controllers/</code>, <code>services/</code>, <code>repositories/</code>), forcing every business change to touch all horizontal folders.',
                '<strong>Domain partitioning</strong> organizes code into <strong>vertical business slices</strong> (<code>orders/</code>, <code>payments/</code>, <code>inventory/</code>). Isolating capabilities lowers <strong>efferent coupling (fan-out)</strong> and creates clean seams for a Modular Monolith or future service extraction.'
              ],
              diagramType: 'partitioning'
            },
            {
              heading: '3. Concise Code Comparison Across the 3 Styles',
              paragraphs: [
                'In a <strong>Traditional Monolith</strong>, a single method mixes raw SQL across products, stock, and orders with fragile manual rollbacks. In a <strong>Modular Monolith</strong>, each domain owns its tables and communicates via in-memory contracts. In <strong>Microservices</strong>, each domain runs its own process and private database over the network:'
              ],
              codeBlocks: [
                {
                  label: '1. Coupled Monolith: cross-domain SQL without boundaries',
                  code: `// Any class mutates tables owned by other domains directly
db.query("UPDATE products SET stock = stock - 1");
if (!chargeCard(userId)) {
  db.query("UPDATE products SET stock = stock + 1"); // fragile manual rollback
}`
                },
                {
                  label: '2. Modular Monolith: explicit in-memory contracts (1 deploy)',
                  code: `// Orders never touches Inventory tables; calls public module contract
await InventoryService.reserve(items);
await PaymentService.charge(userId, total); // fast in-process ACID call`
                },
                {
                  label: '3. Microservices: isolated processes & private DBs (N deploys)',
                  code: `// Dedicated databases (orders_db, payments_db, inventory_db) over HTTP/Events
await fetch("http://inventory-svc:3003/reserve", { method: "POST", body });
await fetch("http://payment-svc:3002/charge", { method: "POST", body }); // network timeout risk`
                }
              ]
            },
            {
              heading: '4. Visual Trade-off Profile & Structural Matrix',
              paragraphs: [
                'When separate services share physical database tables, independent deployability disappears and creates a <strong>distributed monolith</strong>. Following <strong>Conway’s Law</strong>, true microservices require autonomous squads and strong DevOps, CI/CD, and observability maturity.'
              ],
              metricsChart: {
                title: 'Relative Score by Architectural Dimension (0 to 100%)',
                legend: ['Coupled Monolith', 'Modular Monolith', 'Microservices'],
                rows: [
                  { metric: 'Operational & Deployment Simplicity', monolith: 92, modular: 90, microservices: 28 },
                  { metric: 'Domain Isolation & Clear Ownership', monolith: 18, modular: 84, microservices: 96 },
                  { metric: 'Per-Domain Elastic Scaling', monolith: 22, modular: 30, microservices: 95 },
                  { metric: 'Network, Infra & Observability Cost', monolith: 15, modular: 18, microservices: 92 }
                ]
              },
              table: {
                headers: ['Dimension', 'Traditional Monolith', 'Modular Monolith', 'Microservices'],
                rows: [
                  ['Deployments', '1 (single)', '1 (single)', 'N (one per service)'],
                  ['Database', 'Shared without boundaries', 'Strict module ownership', 'Dedicated DB per service'],
                  ['Communication', 'Direct & coupled', 'In-memory contracts', 'Network (HTTP, gRPC, Queues)'],
                  ['Team Scaling', 'Hard', 'Good', 'High (autonomous squads)'],
                  ['CAP Trade-offs?', 'No', 'No', 'Yes (network partitions)']
                ]
              }
            },
            {
              heading: '5. Paying the Network Tax: CAP Theorem, Sagas, and Resilience',
              paragraphs: [
                'Replacing an in-memory call with a network call introduces <strong>partial failures</strong>: a payment service may charge a card while the HTTP response drops on the way back. Under network partitions, the <strong>CAP Theorem</strong> forces a choice between <strong>immediate Consistency (C)</strong> and <strong>Availability with eventual consistency (A)</strong>.'
              ],
              diagramType: 'network-flow',
              bullets: [
                '<strong>Saga Pattern:</strong> replaces distributed ACID transactions with local steps paired with <strong>compensating transactions</strong> when downstream steps fail.',
                '<strong>Choreography vs. Orchestration:</strong> <strong>Choreography</strong> reacts autonomously to broker events (Kafka/RabbitMQ), while <strong>Orchestration</strong> centralizes workflow state and rollbacks.',
                '<strong>Circuit Breaker & Idempotency:</strong> Circuit Breakers fail fast on degraded dependencies, while <strong>idempotency keys</strong> prevent double-charging on <em>at-least-once</em> message retries.'
              ]
            },
            {
              heading: '6. When to Choose Each Style',
              paragraphs: [
                'Starting greenfield products in microservices rarely pays off because <strong>true domain seams are still unknown early on</strong>. Adjusting module boundaries inside a Modular Monolith is a fast refactor; fixing wrong service boundaries across microservices demands cross-database migrations.'
              ],
              bullets: [
                '<strong>Traditional Monolith:</strong> best kept for quick prototypes, hackathons, and disposable MVPs.',
                '<strong>Modular Monolith (Recommended Default):</strong> ideal starting point for most systems, delivering <strong>strict domain boundaries</strong> and local ACID transactions without premature network tax.',
                '<strong>Microservices:</strong> earned when concrete forces appear, such as <strong>asymmetric scaling bottlenecks or large multi-squad autonomy</strong> backed by mature CI/CD and distributed tracing.'
              ]
            }
          ]
    }
  ]
}
