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

export interface StudySection {
  heading: string
  paragraphs: string[]
  callout?: string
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
      readTime: isPt ? '12 min de leitura' : '12 min read',
      image: architectureCover,
      title: isPt
        ? 'Monolito vs. Monolito Modular vs. Microsserviços: Trade-offs, Fronteiras de Domínio e Evolução na Prática'
        : 'Monolith vs. Modular Monolith vs. Microservices: Trade-offs, Domain Boundaries, and Practical Evolution',
      summary: isPt
        ? 'Um estudo completo sobre como organizar domínios de negócio (Pedidos, Pagamento e Estoque), por que toda decisão arquitetural cobra um preço e como evoluir do acoplamento até sistemas distribuídos sem cair na armadilha do monolito distribuído.'
        : 'An in-depth practical study on organizing business domains (Orders, Payments, and Inventory), why every architectural style carries a price tag, and how to evolve cleanly without falling into the distributed monolith trap.',
      sections: isPt
        ? [
            {
              heading: '1. Arquitetura não é desenhar caixas — é gerenciar Trade-offs',
              paragraphs: [
                'Como destacam Mark Richards e Neal Ford em Fundamentos da Arquitetura de Software, arquitetura não consiste em produzir diagramas bonitos, mas em tomar decisões estruturais caras de reverter: onde os dados vivem, como os módulos conversam e quais fronteiras protegem o domínio de negócio ao longo dos anos.',
                'Não existe estilo arquitetural sem desvantagens. O papel de quem projeta software não é buscar uma bala de prata, e sim tornar os trade-offs explícitos — equilibrando simplicidade operacional, velocidade do time, acoplamento, latência e escalabilidade de acordo com o momento real do produto.'
              ],
              callout:
                'Dica prática: traduza decisões técnicas em impacto real. Em vez de dizer apenas "microsserviços adicionam latência de rede", pense: "cada checkout ganha saltos extras na rede e exige compensação de falhas, em troca de permitir que múltiplos times façam deploy de Pagamentos e Estoque de forma totalmente independente".'
            },
            {
              heading: '2. Particionamento Técnico vs. Particionamento por Domínio',
              paragraphs: [
                'Antes mesmo de discutir servidores ou contêineres, a decisão mais decisiva acontece dentro do próprio código: como particionamos responsabilidades.',
                'No particionamento técnico tradicional, agrupamos arquivos pela camada tecnológica: pastas controllers/, services/ e repositories/. Embora intuitivo em projetos pequenos, adicionar ou alterar uma regra de estoque obriga o desenvolvedor a atravessar todas as camadas horizontais do projeto.',
                'Já no particionamento por domínio, agrupamos o sistema em fatias verticais de negócio: tudo de pedidos junto, tudo de pagamento junto, tudo de estoque junto. Isso reduz o acoplamento eferente (fan-out — de quantos módulos eu dependo) e estabiliza o acoplamento aferente (fan-in — quem depende de mim), preparando o terreno tanto para um excelente Monolito Modular quanto para futuros serviços.'
              ]
            },
            {
              heading: '3. Estágio 1 — O Monolito Tradicional (Acoplado)',
              paragraphs: [
                'No monolito tradicional sem fronteiras claras, qualquer classe acessa tabelas de qualquer área diretamente. A criação de um pedido consulta a tabela de produtos, altera o estoque no braço, tenta cobrar o cartão e, se algo falhar no meio, precisa lembrar de desfazer queries manualmente.',
                'O problema não é estar em um único deploy — o problema real é a ausência de fronteiras. Uma alteração inocente na tabela de estoque pode quebrar silenciosamente o faturamento ou o relatório financeiro.'
              ],
              codeBlocks: [
                {
                  label: 'app.js — Monolito acoplado sem separação de domínio',
                  code: `class ECommerceApp {
  criarPedido(usuarioId, itens) {
    const produto = db.query(\`SELECT * FROM produtos WHERE id = \${itens[0].id}\`);
    if (produto.estoque < itens[0].qtd) throw new Error("Sem estoque");

    db.query(\`UPDATE produtos SET estoque = estoque - \${itens[0].qtd}\`);

    const pagamentoOk = this.processarCartao(usuarioId, produto.preco);
    if (!pagamentoOk) {
      // Rollback manual frágil e espalhado pela regra de pedido
      db.query(\`UPDATE produtos SET estoque = estoque + \${itens[0].qtd}\`);
      throw new Error("Pagamento falhou");
    }

    db.query(\`INSERT INTO pedidos (usuario, produto, status) VALUES (...)\`);
    this.enviarEmail(usuarioId, "Pedido confirmado!");
  }
}`
                }
              ]
            },
            {
              heading: '4. Estágio 2 — O Monolito Modular ("Modular Monolith First")',
              paragraphs: [
                'O Monolito Modular mantém a simplicidade operacional de um único processo e um único pipeline de deploy, mas impõe fronteiras rígidas por domínio. Cada módulo é o único dono das suas tabelas: o módulo de Pedidos jamais faz UPDATE direto na tabela de Estoque — ele conversa exclusivamente através da interface pública do módulo Estoque.',
                'Como a comunicação acontece por chamadas diretas em memória dentro do mesmo processo, não há serialização HTTP, não há timeout de rede e continuamos contando com transações locais rápidas e previsíveis.'
              ],
              codeBlocks: [
                {
                  label: 'Estrutura por domínio + fronteiras explícitas em memória',
                  code: `// Estrutura vertical por domínio:
// src/
// ├── pedidos/   (pedido.service.js, pedido.repository.js)
// ├── pagamento/ (pagamento.service.js, pagamento.repository.js)
// └── estoque/   (estoque.service.js, estoque.repository.js)

// pedidos/pedido.service.js
const EstoqueService = require('../estoque/estoque.service');
const PagamentoService = require('../pagamento/pagamento.service');

class PedidoService {
  async criarPedido(usuarioId, itens) {
    // Chamada em memória via contrato explícito do módulo
    await EstoqueService.reservar(itens);

    try {
      await PagamentoService.cobrar(usuarioId, this.calcularTotal(itens));
    } catch (erro) {
      await EstoqueService.liberar(itens); // Compensação limpa no mesmo processo
      throw erro;
    }

    return this.repository.salvar({ usuarioId, itens, status: 'confirmado' });
  }
}

// estoque/estoque.service.js
class EstoqueService {
  async reservar(itens) {
    // Somente este módulo toca na tabela de estoque
    return this.repository.decrementar(itens);
  }
}`
                }
              ]
            },
            {
              heading: '5. Estágio 3 — Microsserviços, Lei de Conway e Maturidade Operacional',
              paragraphs: [
                'Em uma arquitetura de Microsserviços verdadeira, cada domínio torna-se uma aplicação autônoma com seu próprio código, seu próprio pipeline de deploy e, crucialmente, seu próprio banco de dados exclusivo (pedidos_db, pagto_db, estoque_db). Quando dois serviços compartilham o mesmo banco físico e as mesmas tabelas, você perde a deployabilidade independente e cria um monolito distribuído.',
                'Isso reflete diretamente a Lei de Conway: a arquitetura de um sistema espelha a estrutura de comunicação da organização. Na Amazon, o famoso API Mandate de 2002 proibiu acesso direto a bancos de outros times, permitindo que pequenas equipes autônomas (two-pizza teams) evoluíssem e publicassem serviços em ritmos completamente independentes.',
                'Para organizações de porte médio (20 a 50 pessoas) que buscam deploys separados por área sem administrar dezenas de bancos e malhas complexas, existe ainda o meio-termo pragmático da Arquitetura Baseada em Serviços: poucos serviços de granularidade maior (ex: 4 a 6 domínios) com schemas bem isolados.'
              ],
              codeBlocks: [
                {
                  label: 'servico-pedido/index.js — Comunicação distribuída via rede',
                  code: `// Topologia independente:
// [Serviço Pedido :3001 (pedidos_db)] ──▶ [Serviço Pagamento :3002 (pagto_db)]
//                                     ──▶ [Serviço Estoque   :3003 (estoque_db)]

app.post('/pedidos', async (req, res) => {
  const { usuarioId, itens } = req.body;

  const estoqueOk = await fetch('http://servico-estoque:3003/reservar', {
    method: 'POST',
    body: JSON.stringify({ itens })
  });
  if (!estoqueOk.ok) return res.status(400).send("Sem estoque");

  const pagamento = await fetch('http://servico-pagamento:3002/cobrar', {
    method: 'POST',
    body: JSON.stringify({ usuarioId, valor: 199.90 })
  });
  if (!pagamento.ok) {
    // Em rede, até essa chamada compensatória pode sofrer timeout!
    await fetch('http://servico-estoque:3003/liberar', {
      method: 'POST',
      body: JSON.stringify({ itens })
    });
    return res.status(400).send("Pagamento falhou");
  }

  await pedidosDb.salvar({ usuarioId, itens, status: 'confirmado' });
  res.json({ sucesso: true });
});`
                }
              ]
            },
            {
              heading: '6. Comparativo Direto das Três Arquiteturas',
              paragraphs: [
                'Colocar as três abordagens lado a lado deixa claro por que o Monolito Modular entrega organização arquitetural mantendo custo operacional enxuto, enquanto Microsserviços trocam simplicidade técnica por escala organizacional e elástica:'
              ],
              table: {
                headers: [
                  'Dimensão',
                  'Monolito Tradicional',
                  'Monolito Modular',
                  'Microsserviços'
                ],
                rows: [
                  ['Unidades de Deploy', '1 (único)', '1 (único)', 'N (um por serviço)'],
                  [
                    'Banco de Dados',
                    'Compartilhado, sem fronteira',
                    'Compartilhado, com donos claros por módulo',
                    'Um banco exclusivo por serviço'
                  ],
                  [
                    'Comunicação Interna',
                    'Chamada direta acoplada',
                    'Em memória via contratos de módulo',
                    'Rede (HTTP, gRPC, Mensageria)'
                  ],
                  ['Complexidade Operacional', 'Baixa', 'Baixa', 'Alta (CI/CD, Tracing, Infra)'],
                  ['Escala de Times', 'Difícil (conflitos frequentes)', 'Média / Boa', 'Alta (squads autônomos)'],
                  ['Escala de Infraestrutura', 'Bloco inteiro', 'Bloco inteiro', 'Granular por serviço'],
                  ['Exposto ao Trade-off CAP?', 'Não (mesmo processo)', 'Não (mesmo processo)', 'Sim (partições e falhas parciais)']
                ]
              }
            },
            {
              heading: '7. O Imposto da Rede: Teorema CAP, Sagas, Coreografia vs. Orquestração',
              paragraphs: [
                'No momento em que trocamos uma chamada de método em memória por uma chamada de rede entre serviços, entramos no território das falhas parciais: o pacote pode demorar, cair ou processar no destino e perder a resposta no caminho de volta.',
                'Diante de uma partição ou falha de rede, o Teorema CAP impõe uma escolha inevitável entre Consistência imediata (recusar a operação até que todos concordem) ou Disponibilidade (aceitar a requisição e convergir depois via consistência eventual). Para domínios financeiros estritos, consistência é inegociável; para carrinhos, feeds e notificações, disponibilidade com convergência assíncrona vence.'
              ],
              callout:
                'No Monolito Modular, uma chamada entre PedidoService e PagamentoService roda na mesma memória: ela só falha se o processo inteiro cair. Não existe a "zona cinzenta" em que o pagamento cobrou o cliente na outra máquina, mas a rede caiu antes do pedido saber.',
              bullets: [
                'Saga Pattern: substitui transações ACID distribuídas por uma sequência de transações locais acompanhadas de transações compensatórias explícitas caso um passo posterior falhe.',
                'Coreografia vs. Orquestração: na Coreografia (eventos via Kafka/RabbitMQ), cada serviço reage de forma autônoma aos eventos publicados; na Orquestração, um coordenador central conduz o fluxo condicional e centraliza a visibilidade de estado e compensações.',
                'Circuit Breaker: interrompe temporariamente chamadas para um serviço degradado (fail-fast), impedindo que filas de threads travem todo o ecossistema em cascata.',
                'Idempotência em Mensageria: como brokers operam majoritariamente em entrega at-least-once, todo consumidor precisa processar a mesma mensagem repetida (via chave de idempotência) sem cobrar ou debitar o cliente duas vezes.'
              ]
            },
            {
              heading: '8. Guia de Decisão: Quando Usar Cada Uma?',
              paragraphs: [
                'Começar um sistema inédito diretamente em microsserviços raramente compensa por um motivo pragmático: no início do produto, ainda não conhecemos com precisão as fronteiras reais do domínio. Errar o corte de um módulo dentro de um Monolito Modular custa mover pastas e refatorar interfaces; errar fronteiras em Microsserviços custa migrar dados entre bancos em produção, versionar contratos de rede e coordenar deploys entre múltiplos repositórios.'
              ],
              bullets: [
                'Monolito Tradicional: útil apenas para protótipos descartáveis, provas de conceito rápidas e scripts internos de curtíssimo ciclo.',
                'Monolito Modular (Ponto de Partida Recomendado): escolha ideal para novos produtos, startups e times pequenos ou médios. Garante código limpo por domínio, testes rápidos e zero sobrecarga prematura de rede.',
                'Microsserviços: justificados quando há evidência concreta de gargalos assimétricos de escala (ex: busca recebe 1.000x mais carga que faturamento), múltiplos squads precisando fazer deploy em ritmos independentes e maturidade sólida de DevOps, CI/CD e observabilidade (logs estruturados, métricas e distributed tracing).'
              ]
            }
          ]
        : [
            {
              heading: '1. Architecture Is Not Drawing Boxes — It Is Managing Trade-offs',
              paragraphs: [
                'As Mark Richards and Neal Ford emphasize in Fundamentals of Software Architecture, software architecture is not about drawing pretty diagrams — it is the art of making structural decisions that are expensive to reverse later: where data lives, how modules communicate, and which boundaries protect business domains over years of change.',
                'There is no architectural style without downsides. An architect’s job is never to hunt for a silver bullet, but to make trade-offs visible and deliberate — balancing operational simplicity, team velocity, coupling, latency, and scalability against the real constraints of the product.'
              ],
              callout:
                'Practical framing: translate technical trade-offs into business impact. Instead of saying "microservices add network latency", frame it as: "checkout gains extra network hops and requires failure compensation, in exchange for letting Payments and Inventory teams deploy on completely independent schedules."'
            },
            {
              heading: '2. Technical Partitioning vs. Domain Partitioning',
              paragraphs: [
                'Long before splitting containers or servers, the most consequential boundary decision happens inside the codebase itself: how responsibilities are partitioned.',
                'Traditional technical partitioning groups files by technical layer: controllers/, services/, and repositories/. While familiar in small apps, changing an inventory rule forces developers to touch files across every horizontal layer.',
                'Domain partitioning organizes the codebase into vertical business slices: everything related to orders together, payments together, inventory together. Containing changes inside vertical slices lowers efferent coupling (fan-out) and stabilizes afferent coupling (fan-in), laying the foundation for both a clean Modular Monolith and future service extraction.'
              ]
            },
            {
              heading: '3. Stage 1 — The Traditional Coupled Monolith',
              paragraphs: [
                'In an unstructured monolith without domain boundaries, any class queries and mutates any database table directly. Creating an order reads the products table, decrements stock inline, charges the card, and manually runs compensating SQL if payment fails.',
                'The core problem here is not the single deployment artifact — it is the absence of boundaries. A seemingly harmless tweak to inventory columns can silently break billing or checkout.'
              ],
              codeBlocks: [
                {
                  label: 'app.js — Coupled monolith mixing domains and raw queries',
                  code: `class ECommerceApp {
  createOrder(userId, items) {
    const product = db.query(\`SELECT * FROM products WHERE id = \${items[0].id}\`);
    if (product.stock < items[0].qty) throw new Error("Out of stock");

    db.query(\`UPDATE products SET stock = stock - \${items[0].qty}\`);

    const paymentOk = this.chargeCard(userId, product.price);
    if (!paymentOk) {
      // Fragile manual rollback leaked into order logic
      db.query(\`UPDATE products SET stock = stock + \${items[0].qty}\`);
      throw new Error("Payment failed");
    }

    db.query(\`INSERT INTO orders (user_id, product_id, status) VALUES (...)\`);
    this.sendEmail(userId, "Order confirmed!");
  }
}`
                }
              ]
            },
            {
              heading: '4. Stage 2 — The Modular Monolith ("Modular Monolith First")',
              paragraphs: [
                'A Modular Monolith preserves the operational simplicity of a single deployable process while enforcing strict domain boundaries in code. Each module owns its tables exclusively: the Orders module never runs raw UPDATE statements on Inventory tables — it communicates strictly through Inventory’s public module interface.',
                'Because cross-module calls happen in-memory inside the same OS process, there is zero HTTP serialization overhead, zero network timeout ambiguity, and full access to fast local ACID transactions.'
              ],
              codeBlocks: [
                {
                  label: 'Domain-sliced directories + explicit in-memory contracts',
                  code: `// Vertical domain structure:
// src/
// ├── orders/    (order.service.js, order.repository.js)
// ├── payments/  (payment.service.js, payment.repository.js)
// └── inventory/ (inventory.service.js, inventory.repository.js)

// orders/order.service.js
const InventoryService = require('../inventory/inventory.service');
const PaymentService = require('../payments/payment.service');

class OrderService {
  async createOrder(userId, items) {
    // Direct in-memory call via explicit module boundary
    await InventoryService.reserve(items);

    try {
      await PaymentService.charge(userId, this.calculateTotal(items));
    } catch (err) {
      await InventoryService.release(items); // Clean in-process compensation
      throw err;
    }

    return this.repository.save({ userId, items, status: 'confirmed' });
  }
}

// inventory/inventory.service.js
class InventoryService {
  async reserve(items) {
    // Only this module mutates the inventory table
    return this.repository.decrement(items);
  }
}`
                }
              ]
            },
            {
              heading: '5. Stage 3 — Microservices, Conway’s Law, and Operational Maturity',
              paragraphs: [
                'In true Microservices, each domain becomes an independently deployable application with its own codebase, its own CI/CD pipeline, and — critically — its own private database (orders_db, payments_db, inventory_db). When services share a physical database schema, independent deployability vanishes and you end up with a distributed monolith.',
                'This aligns directly with Conway’s Law: system design mirrors organizational communication structures. Amazon’s famous 2002 API Mandate forbade direct cross-team database reads, enabling autonomous two-pizza teams to build, scale, and deploy services at independent cadences.',
                'For mid-sized engineering teams (20–50 engineers) seeking independent deployments per domain without managing dozens of tiny databases and service meshes, Service-Based Architecture offers a pragmatic middle ground: coarse-grained domain services (4–6 units) with isolated schemas.'
              ],
              codeBlocks: [
                {
                  label: 'order-service/index.js — Network-distributed workflow',
                  code: `// Independent topology:
// [Order Service :3001 (orders_db)] ──▶ [Payment Service   :3002 (payments_db)]
//                                   ──▶ [Inventory Service :3003 (inventory_db)]

app.post('/orders', async (req, res) => {
  const { userId, items } = req.body;

  const stockOk = await fetch('http://inventory-service:3003/reserve', {
    method: 'POST',
    body: JSON.stringify({ items })
  });
  if (!stockOk.ok) return res.status(400).send("Out of stock");

  const payment = await fetch('http://payment-service:3002/charge', {
    method: 'POST',
    body: JSON.stringify({ userId, amount: 199.90 })
  });
  if (!payment.ok) {
    // Over a network, even this compensating call can time out!
    await fetch('http://inventory-service:3003/release', {
      method: 'POST',
      body: JSON.stringify({ items })
    });
    return res.status(400).send("Payment failed");
  }

  await ordersDb.save({ userId, items, status: 'confirmed' });
  res.json({ success: true });
});`
                }
              ]
            },
            {
              heading: '6. Side-by-Side Architectural Comparison',
              paragraphs: [
                'Comparing all three styles makes the engineering trade-off crystal clear: a Modular Monolith captures domain modularity at low operational cost, whereas Microservices trade operational complexity for organizational autonomy and elastic scaling.'
              ],
              table: {
                headers: [
                  'Dimension',
                  'Traditional Monolith',
                  'Modular Monolith',
                  'Microservices'
                ],
                rows: [
                  ['Deployment Units', '1 (single)', '1 (single)', 'N (one per service)'],
                  [
                    'Database Ownership',
                    'Shared, no boundaries',
                    'Shared DB, strict module ownership',
                    'Dedicated database per service'
                  ],
                  [
                    'Communication',
                    'Direct coupled calls',
                    'In-memory module interfaces',
                    'Network (HTTP, gRPC, Messaging)'
                  ],
                  ['Operational Overhead', 'Low', 'Low', 'High (CI/CD, Tracing, Infra)'],
                  ['Team Scaling', 'Hard (frequent merge friction)', 'Medium / Good', 'High (autonomous squads)'],
                  ['Infrastructure Scaling', 'Whole application', 'Whole application', 'Per-service elasticity'],
                  ['Exposed to CAP Trade-offs?', 'No (single process)', 'No (single process)', 'Yes (network partitions & partial failures)']
                ]
              }
            },
            {
              heading: '7. Paying the Network Tax: CAP Theorem, Sagas, Choreography vs. Orchestration',
              paragraphs: [
                'Replacing an in-memory function call with a network call introduces partial failure modes: packets drop, latency spikes, or a target service commits work while the HTTP response is lost on the way back.',
                'Whenever network partitions happen across a multi-service workflow, the CAP Theorem forces a choice between strong Consistency (rejecting operations until nodes agree) and Availability (accepting writes and reconciling via eventual consistency).'
              ],
              callout:
                'Inside a Modular Monolith, calling PaymentService from OrderService happens in the same memory space: it only fails if the whole process crashes. There is no gray zone where the customer was charged on another machine while the network dropped before Orders found out.',
              bullets: [
                'Saga Pattern: replaces distributed ACID transactions with sequenced local transactions paired with explicit compensating actions whenever a downstream step fails.',
                'Choreography vs. Orchestration: in Choreography (event brokers like Kafka/RabbitMQ), services react autonomously to domain events; in Orchestration, a central coordinator directs conditional steps, retries, and rollbacks with clear state visibility.',
                'Circuit Breaker: trips open on slow or failing downstream services (fail-fast) so thread pools do not saturate and cascade failures across the platform.',
                'Idempotency: because message brokers typically guarantee at-least-once delivery, every consumer must safely handle duplicate events (via idempotency keys) without double-charging users.'
              ]
            },
            {
              heading: '8. Decision Guide: Which Style Should You Pick?',
              paragraphs: [
                'Greenfield systems rarely belong in microservices on day one for a simple reason: domain boundaries are still being discovered. Drawing a wrong module seam inside a Modular Monolith is an afternoon refactor; drawing wrong service boundaries across microservices means cross-database migrations, API versioning, and multi-repo coordination.'
              ],
              bullets: [
                'Traditional Monolith: reserved for disposable prototypes, hackathons, or tiny short-lived internal scripts.',
                'Modular Monolith (Recommended Default): the strongest starting point for new products, startups, and small-to-medium teams — delivering domain clarity and fast iteration without premature distributed systems tax.',
                'Microservices: earned when concrete forces appear — asymmetric scaling bottlenecks (e.g., search traffic 1,000x higher than billing), large multi-squad organizations needing independent release velocity, and mature DevOps/observability foundations (structured logs, metrics, and distributed tracing).'
              ]
            }
          ]
    }
  ]
}
