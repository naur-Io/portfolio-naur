import { i18n } from '../i18n'

export interface StudyNote {
  id: string
  isNew: boolean
  date: string
  tag: string
  readTime: string
  title: string
  summary: string
  sections: {
    heading: string
    paragraphs: string[]
    bullets?: string[]
  }[]
}

export const getStudyNotesData = (): StudyNote[] => {
  const isPt = i18n.global.locale.value === 'pt-BR'

  return [
    {
      id: 'mcp-architecture',
      isNew: true,
      date: isPt ? 'Nov 2026' : 'Nov 2026',
      tag: 'Agentic AI · MCP',
      readTime: '4 min',
      title: isPt
        ? 'MCP (Model Context Protocol) na Orquestração de LLMs e APIs REST'
        : 'Model Context Protocol (MCP) for Orchestrating LLMs and REST APIs',
      summary: isPt
        ? 'Como desacoplar agentes de IA de integrações frágeis expondo Tools, Resources e Prompts padronizados sobre APIs REST e bancos de dados existentes.'
        : 'How to decouple AI agents from brittle custom glue code by exposing standardized Tools, Resources, and Prompts on top of existing REST APIs and databases.',
      sections: isPt
        ? [
            {
              heading: 'O Problema do Acoplamento em Agentes de IA',
              paragraphs: [
                'Modelos de linguagem possuem forte capacidade de raciocínio, mas nascem isolados de bancos de dados, repositórios e APIs corporativas. Escrever funções sob medida dentro de cada aplicação gera fragmentação e reescrita constante.',
                'O Model Context Protocol (MCP) resolve essa lacuna criando um contrato aberto entre o cliente de IA (MCP Client) e servidores de contexto (MCP Servers).'
              ]
            },
            {
              heading: 'MCP não substitui APIs REST — ele as abstrai',
              paragraphs: [
                'Enquanto uma API REST atende código determinístico (endpoints e payloads fixos), um MCP Server consome essas mesmas APIs REST ou bancos SQL por trás e entrega descrições semânticas dinâmicas para o modelo decidir quando e como agir.'
              ],
              bullets: [
                'Tools: ações executáveis pelo modelo (queries parametrizadas, criação de recursos, disparo de workflows).',
                'Resources: leitura estruturada de contexto passivo (schemas, logs, documentação técnica).',
                'Prompts: templates reutilizáveis de engenharia de contexto padronizados pela equipe.'
              ]
            }
          ]
        : [
            {
              heading: 'The Coupling Problem in AI Agents',
              paragraphs: [
                'Large Language Models excel at reasoning, yet start isolated from production databases, repositories, and internal APIs. Hand-rolling custom tool adapters inside every app leads to tight coupling and duplicated logic.',
                'The Model Context Protocol (MCP) bridges this gap with an open contract between AI hosts (MCP Clients) and capability providers (MCP Servers).'
              ]
            },
            {
              heading: 'MCP Complements REST APIs Rather Than Replacing Them',
              paragraphs: [
                'Whereas a traditional REST API serves deterministic callers, an MCP Server wraps existing REST services and SQL drivers behind semantic discovery so the LLM can safely inspect schemas and invoke actions.'
              ],
              bullets: [
                'Tools: executable operations invoked by the model (parameterized queries, workflow triggers).',
                'Resources: read-only contextual sources (database schemas, application logs, specs).',
                'Prompts: reusable, versioned context templates shared across engineering teams.'
              ]
            }
          ]
    },
    {
      id: 'rag-system-design',
      isNew: true,
      date: isPt ? 'Nov 2026' : 'Nov 2026',
      tag: 'System Design · RAG',
      readTime: '5 min',
      title: isPt
        ? 'System Design: Arquitetura de Chatbot com RAG em Alta Escala (5k RPS)'
        : 'System Design: High-Throughput RAG Chatbot Architecture (5k RPS)',
      summary: isPt
        ? 'Separação de caminhos de leitura e ingestão assíncrona, Cache Semântico e LLM Gateway para sustentar picos de 5.000 requisições por segundo sem estourar latência nem custo.'
        : 'Splitting real-time query paths from async document ingestion, Semantic Caching, and LLM Gateways to sustain 5,000 RPS spikes without blowing up latency or token spend.',
      sections: isPt
        ? [
            {
              heading: 'As 3 Perguntas Antes de Desenhar a Arquitetura',
              paragraphs: [
                'Em um cenário de pico de 5.000 RPS com proporção 88:12 (4.400 consultas/s e 600 uploads/s), a peça mais cara, lenta e sujeita a rate-limit é o provedor de LLM.',
                'Para manter baixa latência e resiliência, o sistema precisa ser separado em dois fluxos independentes: leitura síncrona otimizada e ingestão assíncrona desacoplada.'
              ]
            },
            {
              heading: 'Decisões-Chave de Engenharia',
              paragraphs: [
                'Nenhuma API de IA suporta milhares de chamadas idênticas simultâneas sem degradação. Proteger o modelo exige camadas claras de contenção e resiliência:'
              ],
              bullets: [
                'WAF + API Gateway + Load Balancer na borda para rate limiting e distribuição horizontal.',
                'Cache Semântico / Memória antes do Vector DB para responder perguntas recorrentes em ~5ms.',
                'Message Queue + Workers dedicados para fatiamento (chunking) e geração de embeddings de PDFs em background.',
                'LLM Gateway gerenciando retries, fallback entre modelos, observabilidade de tokens e circuit breaking.'
              ]
            }
          ]
        : [
            {
              heading: 'Three Questions Before Drawing the System',
              paragraphs: [
                'Under a 5,000 RPS traffic spike with an 88:12 read/write split (4,400 queries/s and 600 document uploads/s), the slowest, priciest, and most rate-limited component is the LLM provider.',
                'Keeping tail latency low requires separating the architecture into two distinct pipelines: a fast synchronous read path and a decoupled asynchronous ingestion path.'
              ]
            },
            {
              heading: 'Core Architectural Decisions',
              paragraphs: [
                'Sending raw user traffic straight to an LLM endpoint guarantees throttling and runaway costs. Production resilience relies on four layers:'
              ],
              bullets: [
                'WAF + API Gateway + Load Balancer at the edge for rate limiting and horizontal scaling.',
                'Semantic / In-Memory Cache ahead of the Vector DB to serve recurring questions in ~5ms.',
                'Message Queue + Background Workers to chunk PDFs and compute embeddings asynchronously.',
                'LLM Gateway handling model fallbacks, token budgets, retries, and circuit breaking.'
              ]
            }
          ]
    },
    {
      id: 'modular-monolith-tradeoffs',
      isNew: true,
      date: isPt ? 'Out 2026' : 'Oct 2026',
      tag: 'Software Architecture',
      readTime: '4 min',
      title: isPt
        ? 'Trade-offs Reais: Monolito vs. Monolito Modular vs. Microsserviços'
        : 'Architectural Trade-offs: Monolith vs. Modular Monolith vs. Microservices',
      summary: isPt
        ? 'Por que o Monolito Modular entrega fronteiras claras de domínio e transações locais sem pagar cedo demais o imposto operacional de sistemas distribuídos.'
        : 'Why a Modular Monolith delivers clean domain boundaries and ACID transactions without prematurely paying the operational tax of distributed systems.',
      sections: isPt
        ? [
            {
              heading: 'O Custo Oculto de Distribuir Cedo Demais',
              paragraphs: [
                'No monolito acoplado tradicional, qualquer módulo altera tabelas alheias e uma mudança em estoque pode quebrar pagamentos. Porém, saltar direto para microsserviços introduz latência de rede, consistência eventual (Teorema CAP) e complexidade de observabilidade.',
                'O Monolito Modular preserva um único artefato de deploy e transações em memória, mas impõe fronteiras estritas de domínio comunicando módulos apenas por interfaces explícitas.'
              ]
            },
            {
              heading: 'Quando Evoluir para Microsserviços',
              paragraphs: [
                'A extração de um módulo para microsserviço independente deve responder a gargalos reais de escala ou autonomia de times, nunca a modismo:'
              ],
              bullets: [
                ' Monolito Modular: ideal quando a equipe busca velocidade de entrega, refatoração segura e consistência transacional.',
                'Microsserviços + Sagas / Filas: justificados quando domínios exigem escalabilidade elástica assimétrica, deploys independentes entre múltiplos squads ou isolamento estrito de falhas.'
              ]
            }
          ]
        : [
            {
              heading: 'The Hidden Tax of Premature Distribution',
              paragraphs: [
                'In a tightly coupled monolith, shared database mutations let an inventory tweak break checkout. Yet jumping straight to microservices introduces network latency, eventual consistency (CAP trade-offs), and distributed tracing overhead.',
                'A Modular Monolith keeps a single deployment unit and local transactions while enforcing strict domain ownership through explicit module interfaces.'
              ]
            },
            {
              heading: 'When to Extract Microservices',
              paragraphs: [
                'Splitting a module across the network should be driven by concrete scaling or organizational forces:'
              ],
              bullets: [
                'Modular Monolith: best fit when optimizing for delivery velocity, safe refactoring, and strong transactional guarantees.',
                'Microservices + Async Messaging: justified when specific domains require asymmetric elastic scaling, independent multi-team deployments, or strict fault isolation.'
              ]
            }
          ]
    }
  ]
}
