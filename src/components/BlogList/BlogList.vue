<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useI18n } from "vue-i18n";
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

const { t } = useI18n();

const posts = ref<DevtoPost[]>([]);
const loading = ref(true);
const error = ref(false);

const username = "naur_io";

function normalizePosts(data: unknown): Record<string, any>[] {
  if (!data) return [];
  return Array.isArray(data) ? data : [data as Record<string, any>];
}

onMounted(async () => {
  try {
    const url = `https://dev.to/api/articles/latest?username=${username}&_=${Date.now()}`;
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }

    const data = await res.json();
    const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;

    posts.value = normalizePosts(data)
      .filter((post) => post.user?.username === username)
      .filter((post) => post.id !== 2987761)
      .map((post) => {
        const publishedTime = new Date(post.published_at).getTime();
        return {
          id: post.id,
          title: post.title,
          desc: post.description,
          date: new Date(post.published_at).toLocaleDateString("pt-BR"),
          image: post.cover_image || post.social_image || defaultStudyCover,
          url: post.url,
          isNew: Date.now() - publishedTime <= thirtyDaysMs,
        };
      });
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
  <div class="blog-wrapper">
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
          <h3>{{ post.title }}</h3>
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
  </div>
</template>

<style scoped>
.blog-wrapper {
  max-width: 920px;
  margin: 0 auto;
  padding-bottom: 40px;
}

.blog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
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
  transform: translateY(-4px);
  border-color: var(--border-hover);
  background-color: var(--bg-card-hover);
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

.blog-date {
  color: var(--text-muted);
  text-transform: uppercase;
  margin-bottom: 8px;
  letter-spacing: 0.4px;
  font-size: var(--font-size-body-micro);
  font-weight: var(--font-weight-bold);
}

.blog-content h3 {
  color: var(--text-primary);
  margin: 0 0 10px 0;
  line-height: 1.38;
  font-size: var(--font-size-title-sm);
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
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  transition: all 0.2s ease;
  font-size: var(--font-size-body-xs);
  font-weight: var(--font-weight-semibold);
  border: 1px solid var(--border-card);
  padding: 10px 14px;
  border-radius: 10px;
  background-color: var(--bg-subtle);
}

.read-more:hover {
  border-color: var(--border-hover);
  background-color: var(--bg-pill);
}

.status-msg {
  color: var(--text-muted);
  font-size: var(--font-size-body-sm);
  padding: 20px 0;
}

@media (max-width: 900px) {
  .blog-grid {
    grid-template-columns: 1fr;
  }
}
</style>
