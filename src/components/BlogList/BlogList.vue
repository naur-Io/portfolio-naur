<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { getStudyNotesData } from "../../utils/studyNotesData";
import defaultStudyCover from "../../assets/default-study-cover.svg";
import UpdateBadge from "../UpdateBadge/UpdateBadge.vue";

interface DevtoPost {
  id: number;
  title: string;
  desc: string;
  date: string;
  image: string;
  url: string;
  isNew: boolean;
}

const { t, locale } = useI18n();

const posts = ref<DevtoPost[]>([]);
const loading = ref(true);
const error = ref(false);
const selectedNoteId = ref<string | null>(null);

const isPt = computed(() => locale.value === "pt-BR");

const studyNotes = computed(() => {
  void locale.value;
  return getStudyNotesData();
});

const activeStudyNote = computed(() =>
  selectedNoteId.value
    ? studyNotes.value.find((note) => note.id === selectedNoteId.value) || null
    : null
);

const username = "naur_io";

function normalizePosts(data: unknown): Record<string, any>[] {
  if (!data) return [];
  return Array.isArray(data) ? data : [data as Record<string, any>];
}

onMounted(async () => {
  try {
    const url = `https://dev.to/api/articles?username=${username}&_=${Date.now()}`;
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }

    const data = await res.json();
    const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;

    const fetchedPosts = normalizePosts(data)
      .filter((post) => post.user?.username === username)
      .filter((post) => post.id !== 2987761)
      .map((post) => {
        const publishedTime = new Date(post.published_at).getTime();
        const isRecent =
          post.id === 5162620 || Date.now() - publishedTime <= thirtyDaysMs;
        return {
          id: post.id,
          title: post.title,
          desc: post.description,
          date: new Date(post.published_at).toLocaleDateString("pt-BR"),
          image: post.cover_image || post.social_image || defaultStudyCover,
          url: post.url,
          isNew: isRecent,
        };
      });

    if (!fetchedPosts.some((p) => p.id === 5162620 || p.url.includes("1kgn"))) {
      fetchedPosts.unshift({
        id: 5162620,
        title: "Monolith Modular vs Microservices",
        desc: "A practical guide to organizing business domains, understanding CAP trade-offs, and why Modular Monolith First beats premature microservices.",
        date: new Date("2026-12-01T23:10:20Z").toLocaleDateString("pt-BR"),
        image:
          "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fbc307klly3fas4rzp5tc.png",
        url: "https://dev.to/naur_io/monolith-modular-vs-microservices-1kgn",
        isNew: true,
      });
    }

    posts.value = fetchedPosts;
  } catch (err) {
    console.error("Erro ao buscar artigos:", err);
    error.value = true;
    posts.value = [];
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="studies-wrapper">
    <!-- Leitura completa do Estudo Técnico com Gráficos Visuais -->
    <article v-if="activeStudyNote" class="study-reader-card">
      <div class="reader-top-actions">
        <button
          type="button"
          class="back-btn"
          @click="selectedNoteId = null"
        >
          <span>←</span>
          <span>{{ t("blogsModal.backToList") }}</span>
        </button>

        <a
          v-if="activeStudyNote.externalUrl"
          :href="activeStudyNote.externalUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="devto-link-btn"
        >
          <span>{{ t("blogsModal.viewOnDevto") }}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div class="reader-cover">
        <img
          :src="activeStudyNote.image || defaultStudyCover"
          :alt="activeStudyNote.title"
        />
      </div>

      <div class="reader-meta-row">
        <span class="note-tag">{{ activeStudyNote.tag }}</span>
        <span class="note-date">{{ activeStudyNote.date }} · {{ activeStudyNote.readTime }}</span>
        <UpdateBadge v-if="activeStudyNote.isNew" variant="inline" />
      </div>

      <h3 class="reader-title">{{ activeStudyNote.title }}</h3>
      <p class="reader-lead" v-html="activeStudyNote.summary"></p>

      <div
        v-for="(sec, idx) in activeStudyNote.sections"
        :key="idx"
        class="reader-section"
      >
        <h4>{{ sec.heading }}</h4>

        <p
          v-for="(p, pIdx) in sec.paragraphs"
          :key="pIdx"
          v-html="p"
        ></p>

        <blockquote
          v-if="sec.callout"
          class="reader-callout"
          v-html="sec.callout"
        ></blockquote>

        <!-- Gráfico Visual 1: Particionamento Técnico vs. Domínio -->
        <div
          v-if="sec.diagramType === 'partitioning'"
          class="visual-diagram-grid"
        >
          <div class="diagram-box">
            <span class="diagram-kicker">
              {{ isPt ? "Camadas Horizontais (Técnico)" : "Horizontal Layers (Technical)" }}
            </span>
            <div class="layer-stack">
              <div class="layer-bar">controllers/ (Pedidos, Pagto, Estoque)</div>
              <div class="layer-bar">services/ (Pedidos, Pagto, Estoque)</div>
              <div class="layer-bar">repositories/ (Pedidos, Pagto, Estoque)</div>
            </div>
            <p class="diagram-caption">
              {{
                isPt
                  ? "1 mudança de negócio exige editar todas as camadas."
                  : "1 business change touches every horizontal layer."
              }}
            </p>
          </div>

          <div class="diagram-box diagram-box--highlight">
            <span class="diagram-kicker highlight-text">
              {{ isPt ? "Fatias Verticais (Por Domínio)" : "Vertical Slices (By Domain)" }}
            </span>
            <div class="domain-slices">
              <div class="slice-col">
                <strong>pedidos/</strong>
                <span>service</span>
                <span>repo</span>
              </div>
              <div class="slice-col">
                <strong>pagto/</strong>
                <span>service</span>
                <span>repo</span>
              </div>
              <div class="slice-col">
                <strong>estoque/</strong>
                <span>service</span>
                <span>repo</span>
              </div>
            </div>
            <p class="diagram-caption">
              {{
                isPt
                  ? "Mudanças ficam isoladas dentro do próprio domínio."
                  : "Changes stay isolated inside their own domain."
              }}
            </p>
          </div>
        </div>

        <!-- Gráfico Visual 2: Barras Comparativas de Trade-offs -->
        <div v-if="sec.metricsChart" class="metrics-chart-card">
          <div class="metrics-chart-header">
            <span class="metrics-chart-title">{{ sec.metricsChart.title }}</span>
            <div class="metrics-legend">
              <span class="legend-item">
                <i class="legend-dot dot-mono"></i>{{ sec.metricsChart.legend[0] }}
              </span>
              <span class="legend-item">
                <i class="legend-dot dot-mod"></i>{{ sec.metricsChart.legend[1] }}
              </span>
              <span class="legend-item">
                <i class="legend-dot dot-micro"></i>{{ sec.metricsChart.legend[2] }}
              </span>
            </div>
          </div>

          <div class="metrics-rows">
            <div
              v-for="(mRow, mIdx) in sec.metricsChart.rows"
              :key="mIdx"
              class="metric-group"
            >
              <div class="metric-label">{{ mRow.metric }}</div>
              <div class="metric-bars">
                <div class="bar-line">
                  <div class="bar-track">
                    <div class="bar-fill fill-mono" :style="{ width: `${mRow.monolith}%` }"></div>
                  </div>
                  <span class="bar-val">{{ mRow.monolith }}%</span>
                </div>
                <div class="bar-line">
                  <div class="bar-track">
                    <div class="bar-fill fill-mod" :style="{ width: `${mRow.modular}%` }"></div>
                  </div>
                  <span class="bar-val highlight-text">{{ mRow.modular }}%</span>
                </div>
                <div class="bar-line">
                  <div class="bar-track">
                    <div class="bar-fill fill-micro" :style="{ width: `${mRow.microservices}%` }"></div>
                  </div>
                  <span class="bar-val">{{ mRow.microservices }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Gráfico Visual 3: Fluxo em Memória vs. Fluxo de Rede + Saga -->
        <div
          v-if="sec.diagramType === 'network-flow'"
          class="visual-diagram-grid"
        >
          <div class="diagram-box diagram-box--highlight">
            <span class="diagram-kicker highlight-text">
              {{ isPt ? "Monolito Modular (Mesmo Processo)" : "Modular Monolith (In-Process)" }}
            </span>
            <div class="flow-steps">
              <span class="flow-node">Pedidos</span>
              <span class="flow-arrow">→</span>
              <span class="flow-node">Estoque</span>
              <span class="flow-arrow">→</span>
              <span class="flow-node">Pagto</span>
            </div>
            <p class="diagram-caption">
              {{
                isPt
                  ? "0ms de rede · Transação ACID atômica sem falha parcial."
                  : "0ms network · Atomic ACID transaction with no partial failure."
              }}
            </p>
          </div>

          <div class="diagram-box">
            <span class="diagram-kicker">
              {{ isPt ? "Microsserviços (Rede + Saga)" : "Microservices (Network + Saga)" }}
            </span>
            <div class="flow-steps">
              <span class="flow-node">Svc Pedido</span>
              <span class="flow-arrow warn">⇄</span>
              <span class="flow-node">Svc Estoque</span>
              <span class="flow-arrow warn">⇄</span>
              <span class="flow-node">Svc Pagto</span>
            </div>
            <p class="diagram-caption">
              {{
                isPt
                  ? "Timeout parcial possível · Exige Saga compensatória e Idempotência."
                  : "Partial timeout possible · Requires compensating Saga & Idempotency."
              }}
            </p>
          </div>
        </div>

        <!-- Exemplos de código resumidos -->
        <div
          v-for="(cb, cbIdx) in sec.codeBlocks || []"
          :key="`cb-${cbIdx}`"
          class="code-block-wrapper"
        >
          <div class="code-block-header">{{ cb.label }}</div>
          <pre class="code-block-pre"><code>{{ cb.code }}</code></pre>
        </div>

        <div v-if="sec.table" class="table-scroll-wrapper">
          <table class="study-table">
            <thead>
              <tr>
                <th v-for="(h, hIdx) in sec.table.headers" :key="hIdx">
                  {{ h }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, rIdx) in sec.table.rows" :key="rIdx">
                <td v-for="(cell, cIdx) in row" :key="cIdx">
                  {{ cell }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <ul v-if="sec.bullets?.length" class="reader-bullets">
          <li
            v-for="(b, bIdx) in sec.bullets"
            :key="bIdx"
            v-html="b"
          ></li>
        </ul>
      </div>
    </article>

    <!-- Listagem padrão: Estudo Técnico em Destaque + Artigos Dev.to -->
    <template v-else>
      <section class="studies-section">
        <div class="section-heading-row">
          <h3 class="section-heading">{{ t("blogsModal.obsidianSection") }}</h3>
          <UpdateBadge variant="inline" />
        </div>

        <div class="featured-notes-list">
          <article
            v-for="note in studyNotes"
            :key="note.id"
            class="featured-note-card"
            @click="selectedNoteId = note.id"
          >
            <div class="featured-note-thumb">
              <img
                :src="note.image || defaultStudyCover"
                :alt="note.title"
              />
              <UpdateBadge v-if="note.isNew" variant="overlay" />
            </div>

            <div class="featured-note-body">
              <div class="note-card-top">
                <span class="note-tag">{{ note.tag }}</span>
                <span class="blog-date no-mb">{{ note.date }} · {{ note.readTime }}</span>
              </div>

              <h4>{{ note.title }}</h4>
              <p v-html="note.summary"></p>

              <div class="featured-actions-row">
                <button
                  type="button"
                  class="read-more featured-cta"
                  @click.stop="selectedNoteId = note.id"
                >
                  <span>{{ t("blogsModal.readNote") }}</span>
                  <span aria-hidden="true">→</span>
                </button>

                <a
                  v-if="note.externalUrl"
                  :href="note.externalUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="devto-link-btn"
                  @click.stop
                >
                  <span>{{ t("blogsModal.viewOnDevto") }}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section class="studies-section">
        <div class="section-heading-row">
          <h3 class="section-heading">{{ t("blogsModal.devtoSection") }}</h3>
        </div>

        <div v-if="loading" class="status-msg">
          {{ t("blogsModal.loading") }}
        </div>

        <div v-else-if="error" class="status-msg">
          {{ t("blogsModal.error") }}
        </div>

        <div v-else class="blog-grid">
          <article class="blog-card" v-for="post in posts" :key="post.id">
            <div class="blog-thumb">
              <img :src="post.image || defaultStudyCover" :alt="post.title" />
              <UpdateBadge v-if="post.isNew" variant="overlay" />
            </div>

            <div class="blog-content">
              <span class="blog-date">{{ post.date }}</span>
              <h4>{{ post.title }}</h4>
              <p>{{ post.desc }}</p>

              <a
                :href="post.url"
                target="_blank"
                rel="noopener noreferrer"
                class="read-more"
              >
                <span>{{ t("blogsModal.readArticle") }}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.studies-wrapper {
  max-width: 940px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 44px;
  padding-bottom: 48px;
}

.studies-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section-heading-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.section-heading {
  color: var(--text-primary);
  font-size: var(--font-size-title-md);
  font-weight: var(--font-weight-semibold);
  margin: 0;
}

/* Featured Study Card */
.featured-notes-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.featured-note-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: 26px;
  overflow: hidden;
  display: grid;
  grid-template-columns: 1.08fr 1.12fr;
  cursor: pointer;
  transition: transform 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;
}

.featured-note-card:hover {
  transform: translateY(-3px);
  border-color: var(--border-hover);
  background-color: var(--bg-card-hover);
}

.featured-note-thumb {
  position: relative;
  background-color: #0b0b0b;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
}

.featured-note-thumb img {
  width: 100%;
  height: auto;
  object-fit: contain;
  display: block;
  border-radius: 14px;
  transition: transform 0.45s ease;
}

.featured-note-card:hover .featured-note-thumb img {
  transform: scale(1.02);
}

.featured-note-body {
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}

.featured-note-body h4 {
  color: var(--text-primary);
  margin: 0;
  line-height: 1.3;
  font-size: var(--font-size-title-md);
  font-weight: var(--font-weight-semibold);
}

.featured-note-body p {
  color: var(--text-secondary);
  line-height: 1.62;
  margin: 0;
  font-size: var(--font-size-body-sm);
}

.featured-note-body :deep(strong),
.reader-lead :deep(strong),
.reader-section :deep(strong),
.reader-callout :deep(strong),
.reader-bullets :deep(strong) {
  color: var(--text-primary);
  font-weight: var(--font-weight-semibold);
}

.reader-section :deep(code) {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  font-size: 0.9em;
  color: var(--text-primary);
}

.featured-actions-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.featured-cta {
  width: fit-content;
}

.devto-link-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 12px;
  background: var(--btn-solid-bg);
  color: var(--btn-solid-text);
  text-decoration: none;
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-semibold);
  transition: all 0.2s ease;
}

.devto-link-btn:hover {
  background: var(--btn-solid-hover);
  transform: translateY(-1px);
}

/* Dev.to Grid */
.blog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(275px, 1fr));
  gap: 20px;
}

.blog-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: 22px;
  overflow: hidden;
  transition: transform 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;
  display: flex;
  flex-direction: column;
}

.blog-card:hover {
  transform: translateY(-3px);
  border-color: var(--border-hover);
  background-color: var(--bg-card-hover);
}

.note-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.note-tag {
  display: inline-flex;
  padding: 5px 10px;
  border-radius: 7px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent-text);
  font-size: 11.5px;
  font-weight: 600;
}

.blog-thumb {
  position: relative;
  width: 100%;
  height: 165px;
  overflow: hidden;
  background-color: #111111;
}

.blog-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.blog-card:hover .blog-thumb img {
  transform: scale(1.05);
}

.blog-content {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.blog-date,
.note-date {
  color: var(--text-muted);
  text-transform: uppercase;
  margin-bottom: 8px;
  letter-spacing: 0.4px;
  font-size: var(--font-size-body-micro);
  font-weight: var(--font-weight-bold);
}

.blog-date.no-mb {
  margin-bottom: 0;
}

.blog-content h4 {
  color: var(--text-primary);
  margin: 0 0 10px 0;
  line-height: 1.38;
  font-size: var(--font-size-title-xs);
  font-weight: var(--font-weight-semibold);
}

.blog-content p {
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0 0 20px 0;
  flex: 1;
  font-size: var(--font-size-body-sm);
}

.read-more {
  color: var(--text-primary);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  transition: all 0.2s ease;
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-semibold);
  border: 1px solid var(--border-card);
  padding: 10px 16px;
  border-radius: 12px;
  background-color: var(--bg-subtle);
  cursor: pointer;
}

.read-more:hover {
  border-color: var(--border-hover);
  background-color: var(--bg-pill);
}

/* Reader View (Proportional Cover + Visual Charts) */
.study-reader-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: 28px;
  padding: 36px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.reader-top-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 16px;
  border-radius: 999px;
  border: 1px solid var(--border-card);
  background: var(--bg-subtle);
  color: var(--text-primary);
  font-size: var(--font-size-body-xs);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.back-btn:hover {
  border-color: var(--border-hover);
  background: var(--bg-pill);
}

.reader-cover {
  width: 100%;
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid var(--border-card);
  background-color: #0b0b0b;
}

.reader-cover img {
  width: 100%;
  height: auto;
  display: block;
}

.reader-meta-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.reader-title {
  color: var(--text-primary);
  font-size: var(--font-size-title-lg);
  font-weight: var(--font-weight-semibold);
  line-height: 1.24;
  margin: 0;
  max-width: 36ch;
}

.reader-lead {
  color: var(--text-secondary);
  font-size: var(--font-size-body-lg);
  line-height: 1.65;
  max-width: 70ch;
  margin: 0;
}

.reader-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-top: 24px;
  border-top: 1px solid var(--border-subtle);
}

.reader-section h4 {
  color: var(--text-primary);
  font-size: var(--font-size-title-md);
  font-weight: var(--font-weight-semibold);
  margin: 0 0 2px 0;
}

.reader-section p {
  color: var(--text-secondary);
  font-size: var(--font-size-body-md);
  line-height: 1.72;
  max-width: 72ch;
  margin: 0;
}

.reader-callout {
  margin: 4px 0;
  padding: 16px 20px;
  border-radius: 16px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--text-secondary);
  font-size: var(--font-size-body-sm);
  line-height: 1.65;
  max-width: 72ch;
}

/* Visual Diagrams */
.visual-diagram-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin: 6px 0;
}

.diagram-box {
  background: var(--bg-elevated-subtle);
  border: 1px solid var(--border-card);
  border-radius: 18px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}

.diagram-box--highlight {
  border-color: var(--accent-border);
  background: var(--accent-soft);
}

.diagram-kicker {
  font-size: 11.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--text-muted);
}

.highlight-text {
  color: var(--accent-text);
}

.layer-stack {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.layer-bar {
  padding: 8px 12px;
  border-radius: 8px;
  background: var(--bg-card);
  border: 1px dashed var(--border-card);
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 500;
}

.domain-slices {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.slice-col {
  background: var(--bg-card);
  border: 1px solid var(--accent-border);
  border-radius: 10px;
  padding: 10px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  font-size: 11.5px;
  color: var(--text-secondary);
}

.slice-col strong {
  color: var(--text-primary);
  font-size: 12px;
}

.flow-steps {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 0;
}

.flow-node {
  padding: 8px 12px;
  border-radius: 10px;
  background: var(--bg-card);
  border: 1px solid var(--border-card);
  color: var(--text-primary);
  font-size: 12px;
  font-weight: 600;
}

.flow-arrow {
  color: var(--accent-text);
  font-weight: 700;
}

.flow-arrow.warn {
  color: var(--text-muted);
}

.diagram-caption {
  font-size: 12.5px !important;
  line-height: 1.45 !important;
  color: var(--text-muted) !important;
}

/* Metrics Comparative Bar Chart */
.metrics-chart-card {
  background: var(--bg-elevated-subtle);
  border: 1px solid var(--border-card);
  border-radius: 20px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin: 6px 0;
}

.metrics-chart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.metrics-chart-title {
  color: var(--text-primary);
  font-size: var(--font-size-body-sm);
  font-weight: 700;
}

.metrics-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--text-secondary);
}

.legend-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  display: inline-block;
}

.dot-mono,
.fill-mono {
  background-color: #6e7681;
}

.dot-mod,
.fill-mod {
  background-color: #f28705;
}

.dot-micro,
.fill-micro {
  background-color: #3b82f6;
}

.metrics-rows {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.metric-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.metric-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.metric-bars {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.bar-line {
  display: flex;
  align-items: center;
  gap: 10px;
}

.bar-track {
  flex: 1;
  height: 9px;
  border-radius: 999px;
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 999px;
}

.bar-val {
  width: 38px;
  text-align: right;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

/* Concise Code Blocks */
.code-block-wrapper {
  margin: 4px 0;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid #2b2b2b;
  background-color: #0e0e0e;
}

.code-block-header {
  padding: 8px 14px;
  background-color: #171717;
  border-bottom: 1px solid #292929;
  color: #a8b0b8;
  font-size: 12px;
  font-weight: 600;
}

.code-block-pre {
  margin: 0;
  padding: 14px 16px;
  overflow-x: auto;
  color: #e6edf3;
  font-size: 12.5px;
  line-height: 1.55;
}

.code-block-pre code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

.table-scroll-wrapper {
  width: 100%;
  overflow-x: auto;
  border-radius: 16px;
  border: 1px solid var(--border-card);
  margin: 6px 0;
}

.study-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: var(--font-size-body-xs);
}

.study-table th {
  background: var(--bg-elevated-subtle);
  color: var(--text-primary);
  font-weight: var(--font-weight-semibold);
  padding: 12px 14px;
  border-bottom: 1px solid var(--border-card);
  white-space: nowrap;
}

.study-table td {
  padding: 12px 14px;
  color: var(--text-secondary);
  border-bottom: 1px solid var(--border-subtle);
  vertical-align: top;
}

.study-table tbody tr:last-child td {
  border-bottom: none;
}

.reader-bullets {
  margin: 4px 0 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  color: var(--text-secondary);
  font-size: var(--font-size-body-md);
  line-height: 1.68;
  max-width: 72ch;
}

.status-msg {
  color: var(--text-muted);
  font-size: var(--font-size-body-sm);
  padding: 20px 0;
}

@media (max-width: 900px) {
  .featured-note-card,
  .visual-diagram-grid {
    grid-template-columns: 1fr;
  }
  .blog-grid {
    grid-template-columns: 1fr;
  }
  .study-reader-card {
    padding: 22px 16px;
  }
}
</style>
