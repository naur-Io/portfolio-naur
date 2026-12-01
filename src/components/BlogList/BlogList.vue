<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { getStudyNotesData } from "../../utils/studyNotesData";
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
      .map((post) => ({
        id: post.id,
        title: post.title,
        desc: post.description,
        date: new Date(post.published_at).toLocaleDateString("pt-BR"),
        image: post.cover_image || post.social_image,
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
    <!-- Leitura expandida de nota de estudo -->
    <article v-if="activeStudyNote" class="study-reader-card">
      <button
        type="button"
        class="back-btn"
        @click="selectedNoteId = null"
      >
        <span>←</span>
        <span>{{ t("blogsModal.backToList") }}</span>
      </button>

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
        <ul v-if="sec.bullets?.length" class="reader-bullets">
          <li v-for="(b, bIdx) in sec.bullets" :key="bIdx">{{ b }}</li>
        </ul>
      </div>
    </article>

    <!-- Listagem padrão: Notas de Estudo + Artigos Dev.to -->
    <template v-else>
      <section class="studies-section">
        <div class="section-heading-row">
          <h3 class="section-heading">{{ t("blogsModal.obsidianSection") }}</h3>
          <UpdateBadge variant="inline" />
        </div>

        <div class="notes-grid">
          <article
            v-for="note in studyNotes"
            :key="note.id"
            class="note-card"
            @click="selectedNoteId = note.id"
          >
            <div class="note-card-top">
              <span class="note-tag">{{ note.tag }}</span>
              <UpdateBadge v-if="note.isNew" variant="inline" />
            </div>

            <span class="blog-date">{{ note.date }} · {{ note.readTime }}</span>
            <h4>{{ note.title }}</h4>
            <p>{{ note.summary }}</p>

            <button
              type="button"
              class="read-more"
              @click.stop="selectedNoteId = note.id"
            >
              <span>{{ t("blogsModal.readNote") }}</span>
              <span aria-hidden="true">→</span>
            </button>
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
              <img :src="post.image" :alt="post.title" />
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
  max-width: 920px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding-bottom: 40px;
}

.studies-section {
  display: flex;
  flex-direction: column;
  gap: 18px;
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

.notes-grid,
.blog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(275px, 1fr));
  gap: 20px;
}

.note-card,
.blog-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: 22px;
  overflow: hidden;
  transition: transform 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;
  display: flex;
  flex-direction: column;
}

.note-card {
  padding: 22px;
  cursor: pointer;
}

.note-card:hover,
.blog-card:hover {
  transform: translateY(-3px);
  border-color: var(--border-hover);
  background-color: var(--bg-card-hover);
}

.note-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

.note-tag {
  display: inline-flex;
  padding: 4px 9px;
  border-radius: 6px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  font-size: 11px;
  font-weight: 600;
}

.blog-thumb {
  width: 100%;
  height: 160px;
  overflow: hidden;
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

.note-card h4,
.blog-content h4 {
  color: var(--text-primary);
  margin: 0 0 10px 0;
  line-height: 1.38;
  font-size: var(--font-size-title-xs);
  font-weight: var(--font-weight-semibold);
}

.note-card p,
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
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  transition: all 0.2s ease;
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-semibold);
  border: 1px solid var(--border-card);
  padding: 9px 14px;
  border-radius: 10px;
  background-color: var(--bg-subtle);
  cursor: pointer;
  width: 100%;
}

.read-more:hover {
  border-color: var(--border-hover);
  background-color: var(--bg-pill);
}

/* Reader View */
.study-reader-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: 26px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.back-btn {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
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

.reader-meta-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 6px;
}

.reader-title {
  color: var(--text-primary);
  font-size: var(--font-size-title-lg);
  font-weight: var(--font-weight-semibold);
  line-height: 1.25;
  margin: 0;
}

.reader-lead {
  color: var(--text-secondary);
  font-size: var(--font-size-body-lg);
  line-height: 1.6;
  max-width: 68ch;
  margin: 0;
}

.reader-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 16px;
  border-top: 1px solid var(--border-subtle);
}

.reader-section h4 {
  color: var(--text-primary);
  font-size: var(--font-size-title-sm);
  font-weight: var(--font-weight-semibold);
  margin: 0;
}

.reader-section p {
  color: var(--text-secondary);
  font-size: var(--font-size-body-md);
  line-height: 1.65;
  max-width: 70ch;
  margin: 0;
}

.reader-bullets {
  margin: 4px 0 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: var(--text-secondary);
  font-size: var(--font-size-body-sm);
  line-height: 1.6;
}

.status-msg {
  color: var(--text-muted);
  font-size: var(--font-size-body-sm);
  padding: 20px 0;
}

@media (max-width: 900px) {
  .notes-grid,
  .blog-grid {
    grid-template-columns: 1fr;
  }
  .study-reader-card {
    padding: 22px 18px;
  }
}
</style>
