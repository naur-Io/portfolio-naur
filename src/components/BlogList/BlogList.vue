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
}

const { t, locale } = useI18n();

const posts = ref<DevtoPost[]>([]);
const loading = ref(true);
const error = ref(false);
const selectedNoteId = ref<string | null>(null);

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

    posts.value = normalizePosts(data)
      .filter((post) => post.user?.username === username)
      .filter((post) => post.id !== 2987761)
      .filter((post) => {
        const lower = String(post.title || "").toLowerCase();
        return !lower.includes("modular monolith") && !lower.includes("monolito modular");
      })
      .map((post) => ({
        id: post.id,
        title: post.title,
        desc: post.description,
        date: new Date(post.published_at).toLocaleDateString("pt-BR"),
        image: post.cover_image || post.social_image || defaultStudyCover,
        url: post.url,
      }));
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
    <!-- Leitura completa do Artigo / Estudo Técnico -->
    <article v-if="activeStudyNote" class="study-reader-card">
      <button
        type="button"
        class="back-btn"
        @click="selectedNoteId = null"
      >
        <span>←</span>
        <span>{{ t("blogsModal.backToList") }}</span>
      </button>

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
      <p class="reader-lead">{{ activeStudyNote.summary }}</p>

      <div
        v-for="(sec, idx) in activeStudyNote.sections"
        :key="idx"
        class="reader-section"
      >
        <h4>{{ sec.heading }}</h4>

        <p v-for="(p, pIdx) in sec.paragraphs" :key="pIdx">
          {{ p }}
        </p>

        <blockquote v-if="sec.callout" class="reader-callout">
          {{ sec.callout }}
        </blockquote>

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
          <li v-for="(b, bIdx) in sec.bullets" :key="bIdx">{{ b }}</li>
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
              <p>{{ note.summary }}</p>

              <button
                type="button"
                class="read-more featured-cta"
                @click.stop="selectedNoteId = note.id"
              >
                <span>{{ t("blogsModal.readNote") }}</span>
                <span aria-hidden="true">→</span>
              </button>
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

/* Featured Technical Study Card (wide, rich, with cover image) */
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
  grid-template-columns: 1.05fr 1.15fr;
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
  min-height: 250px;
  background-color: #0b0b0b;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
}

.featured-note-thumb img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  transition: transform 0.45s ease;
}

.featured-note-card:hover .featured-note-thumb img {
  transform: scale(1.03);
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

.featured-cta {
  width: fit-content;
  min-width: 190px;
}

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

/* Long-Form Article Reader View */
.study-reader-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: 28px;
  padding: 36px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.back-btn {
  align-self: flex-start;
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
  max-height: 360px;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--border-card);
  background-color: #0b0b0b;
}

.reader-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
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
  max-width: 34ch;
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
  color: var(--text-primary);
  font-size: var(--font-size-body-sm);
  line-height: 1.65;
  max-width: 72ch;
}

.code-block-wrapper {
  margin: 6px 0;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #2b2b2b;
  background-color: #0e0e0e;
}

.code-block-header {
  padding: 10px 16px;
  background-color: #171717;
  border-bottom: 1px solid #292929;
  color: #a8b0b8;
  font-size: 12px;
  font-weight: 600;
}

.code-block-pre {
  margin: 0;
  padding: 18px;
  overflow-x: auto;
  color: #e6edf3;
  font-size: 13px;
  line-height: 1.6;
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
  .featured-note-card {
    grid-template-columns: 1fr;
  }
  .featured-note-thumb {
    min-height: 200px;
  }
  .blog-grid {
    grid-template-columns: 1fr;
  }
  .study-reader-card {
    padding: 22px 16px;
  }
}
</style>
