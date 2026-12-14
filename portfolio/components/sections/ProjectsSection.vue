<script setup lang="ts">
import { ref, computed, nextTick, onUnmounted } from 'vue';
import { projects, experiments } from '~/data';

const localePath = useLocalePath();
const showAll = ref(false);
const INITIAL_SHOW = 6;

const activeProjects = computed(() => projects.filter((p) => !p.hidden));

const visibleProjects = computed(() =>
  showAll.value
    ? activeProjects.value
    : activeProjects.value.slice(0, INITIAL_SHOW)
);
const hasMore = computed(() => activeProjects.value.length > INITIAL_SHOW);

const lightboxImage = ref<string | null>(null);
const lightboxTitle = ref<string>('');
const lightboxCloseBtn = ref<HTMLButtonElement | null>(null);
let previouslyFocusedEl: HTMLElement | null = null;

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') closeLightbox();
}

function openLightbox(image: string, title: string) {
  previouslyFocusedEl =
    typeof document !== 'undefined'
      ? (document.activeElement as HTMLElement | null)
      : null;
  lightboxImage.value = image;
  lightboxTitle.value = title;
  if (typeof document !== 'undefined') {
    document.body.style.overflow = 'hidden';
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', onKeydown);
  }
  nextTick(() => {
    lightboxCloseBtn.value?.focus();
  });
}

function closeLightbox() {
  lightboxImage.value = null;
  lightboxTitle.value = '';
  if (typeof document !== 'undefined') {
    document.body.style.overflow = '';
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onKeydown);
  }
  previouslyFocusedEl?.focus();
  previouslyFocusedEl = null;
}

onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = '';
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onKeydown);
  }
});
</script>

<template>
  <section
    id="projects"
    class="py-20 sm:py-28 relative"
    aria-labelledby="projects-heading"
  >
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <!-- ── Section Header ── -->
      <div class="text-center mb-12 sm:mb-16">
        <h2
          id="projects-heading"
          class="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2"
          style="font-family: 'Space Grotesk', sans-serif"
        >
          {{ $t('projects.title') }}
          <span class="text-blue-500">{{ $t('projects.title_accent') }}</span>
        </h2>
      </div>

      <!-- ── Bento Grid ── -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article
          v-for="project in visibleProjects"
          :key="project.key"
          class="flex flex-col bg-[#0d1522] rounded-2xl border border-[#1e293b] p-6 hover:border-slate-600 transition-colors duration-300 group"
        >
          <!-- Top Row: Category & Status -->
          <div class="flex items-center justify-between gap-3 mb-4">
            <span
              class="text-xs font-bold tracking-wider uppercase text-slate-400 whitespace-nowrap truncate"
            >
              {{ $t(`projects.categories.${project.categoryKey}`) }}
            </span>

            <!-- Status Badge -->
            <div
              class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase border whitespace-nowrap shrink-0"
              :class="
                project.statusKey.includes('development')
                  ? 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                  : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
              "
            >
              <span
                class="w-1.5 h-1.5 rounded-full animate-pulse"
                :class="
                  project.statusKey.includes('development')
                    ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]'
                    : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]'
                "
              />
              {{ $t(project.statusKey) }}
            </div>
          </div>

          <!-- Title -->
          <h3
            class="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors"
          >
            {{ project.title }}
          </h3>

          <!-- Description -->
          <p
            class="text-sm text-slate-400 leading-relaxed line-clamp-3 mb-6"
          >
            {{ $t(`projects.items.${project.key}.description`) }}
          </p>

          <!-- Tech Stack Pills -->
          <div class="flex flex-wrap gap-2 mb-6">
            <span
              v-for="tech in project.technologies"
              :key="tech"
              class="bg-slate-800/70 text-slate-300 border border-slate-700/60 rounded-lg px-2.5 py-1 text-xs font-medium"
            >
              {{ tech }}
            </span>
          </div>

          <!-- Footer Actions -->
          <div class="flex items-center gap-2.5 mt-auto">
            <NuxtLink
              v-if="project.hasCaseStudy"
              :to="localePath(`/projects/${project.key}`)"
              class="flex-1 bg-blue-600 hover:bg-blue-500 text-white rounded-xl py-2.5 px-4 text-center text-sm font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
              <span>{{ $t('projects.actions.case_study') }}</span>
            </NuxtLink>
            <a
              v-if="project.link"
              :href="project.link"
              target="_blank"
              rel="noopener noreferrer"
              :class="[
                project.hasCaseStudy
                  ? 'px-3.5 py-2.5 bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl text-center text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 border border-slate-700/60'
                  : 'flex-1 bg-blue-600 hover:bg-blue-500 text-white rounded-xl py-2.5 px-4 text-center text-sm font-semibold transition-colors flex items-center justify-center gap-2',
              ]"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
                />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              <span>{{ $t('projects.actions.preview') }}</span>
            </a>
            <button
              v-else-if="project.image"
              class="flex-1 bg-blue-600 hover:bg-blue-500 text-white rounded-xl py-2.5 px-4 text-center text-sm font-semibold transition-colors flex items-center justify-center gap-2"
              @click="openLightbox(project.image as string, project.title)"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              {{ $t('projects.actions.screenshot') }}
            </button>
            <a
              v-if="project.github"
              :href="project.github"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3.5 py-2.5 bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl text-center text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 border border-slate-700/60"
              :aria-label="`${project.titleKey ? $t(project.titleKey) : project.title} GitHub ${$t('common.repository')}`"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              <span class="hidden sm:inline">{{
                $t('projects.actions.github')
              }}</span>
            </a>
          </div>
        </article>
      </div>

      <!-- ── View All / Show Less Toggle ── -->
      <div v-if="hasMore" class="flex justify-center mt-10">
        <button
          class="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-blue-400 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 rounded-full transition-all"
          @click="showAll = !showAll"
        >
          <span>{{
            showAll ? $t('projects.show_less') : $t('projects.view_all')
          }}</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="transition-transform duration-300"
            :class="{ 'rotate-180': showAll }"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>

      <!-- ── Experiments Sub-section ── -->
      <div class="mt-20 pt-16 border-t border-slate-800/80">
        <!-- Sub-section Header -->
        <div
          class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
        >
          <div>
            <h3
              class="text-2xl sm:text-3xl font-bold text-white tracking-tight"
              style="font-family: 'Space Grotesk', sans-serif"
            >
              {{ $t('projects.experiments.title') }}
              <span class="text-blue-500">{{
                $t('projects.experiments.title_accent')
              }}</span>
            </h3>
          </div>
          <p class="text-sm text-slate-400 max-w-md">
            {{ $t('projects.experiments.subtitle') }}
          </p>
        </div>

        <!-- Experiments Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <article
            v-for="item in experiments"
            :key="item.key"
            class="flex flex-col bg-[#0d1522] rounded-2xl border border-[#1e293b] p-6 hover:border-slate-600 transition-colors duration-300 group"
          >
            <!-- Top Row: Category & Status -->
            <div class="flex items-center justify-between gap-2 sm:gap-3 mb-4">
              <span
                class="text-xs font-bold tracking-wider uppercase text-slate-400 whitespace-nowrap truncate"
              >
                {{ $t(`projects.categories.${item.categoryKey}`) }}
              </span>

              <!-- Status Badge -->
              <div
                class="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase border bg-amber-500/10 text-amber-400 border-amber-500/20 whitespace-nowrap shrink-0"
              >
                <span
                  class="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.8)]"
                />
                {{ $t('projects.experiments.badge') }}
              </div>
            </div>

            <!-- Title -->
            <h4
              class="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors"
            >
              {{ item.titleKey ? $t(item.titleKey) : item.title }}
            </h4>

            <!-- Description -->
            <p
              class="text-sm text-slate-400 leading-relaxed line-clamp-3 mb-6"
            >
              {{ $t(`projects.items.${item.key}.description`) }}
            </p>

            <!-- Tech Stack Pills -->
            <div class="flex flex-wrap gap-2 mb-6">
              <span
                v-for="tech in item.technologies"
                :key="tech"
                class="bg-slate-800/70 text-slate-300 border border-slate-700/60 rounded-lg px-2.5 py-1 text-xs font-medium"
              >
                {{ tech }}
              </span>
            </div>

            <!-- Footer Actions -->
            <div class="flex items-center gap-2.5 mt-auto">
              <a
                v-if="item.link"
                :href="item.link"
                target="_blank"
                rel="noopener noreferrer"
                class="flex-1 bg-blue-600 hover:bg-blue-500 text-white rounded-xl py-2.5 px-4 text-center text-sm font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
                  />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                <span>{{ $t('projects.actions.preview') }}</span>
              </a>
              <button
                v-else-if="item.image"
                type="button"
                class="flex-1 bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white rounded-xl py-2.5 px-4 text-center text-sm font-semibold transition-colors flex items-center justify-center gap-2 border border-slate-700/60"
                @click="openLightbox(item.image as string, item.title)"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
                {{ $t('projects.actions.screenshot') }}
              </button>
              <a
                v-if="item.github"
                :href="item.github"
                target="_blank"
                rel="noopener noreferrer"
                :class="[
                  item.link
                    ? 'px-3.5 py-2.5 bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl text-center text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 border border-slate-700/60'
                    : 'flex-1 bg-blue-600 hover:bg-blue-500 text-white rounded-xl py-2.5 px-4 text-center text-sm font-semibold transition-colors flex items-center justify-center gap-2',
                ]"
                :aria-label="`${item.titleKey ? $t(item.titleKey) : item.title} GitHub ${$t('common.repository')}`"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                <span :class="{ 'hidden sm:inline': item.link }">{{
                  $t('projects.actions.github')
                }}</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>

    <!-- ── Lightbox Modal ── -->
    <Teleport to="body">
      <Transition name="lightbox">
        <div
          v-if="lightboxImage"
          class="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          :aria-label="`${lightboxTitle} ${$t('common.preview')}`"
          tabindex="-1"
          @click.self="closeLightbox"
        >
          <button
            ref="lightboxCloseBtn"
            type="button"
            class="lightbox-close"
            :aria-label="$t('common.close_preview')"
            @click="closeLightbox"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <div class="lightbox-inner" @click.stop>
            <p class="lightbox-title">{{ lightboxTitle }}</p>
            <img
              :src="lightboxImage"
              :alt="`${lightboxTitle} ${$t('common.full_preview')}`"
              class="lightbox-img"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
@keyframes glow {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.6;
  }
}
.bg-amber-500 {
  animation: glow 2s ease-in-out infinite;
}

/* ── Lightbox ── */
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(7, 12, 30, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
.lightbox-close {
  position: fixed;
  top: 1.25rem;
  right: 1.25rem;
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  min-width: 44px;
  min-height: 44px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #cbd5e1;
  cursor: pointer;
  transition:
    background 0.2s,
    color 0.2s,
    border-color 0.2s;
}
.lightbox-close:hover {
  background: rgba(255, 255, 255, 0.16);
  color: #fff;
  border-color: rgba(255, 255, 255, 0.25);
}
.lightbox-close:focus-visible {
  outline: 2px solid #60a5fa;
  outline-offset: 2px;
}
.lightbox-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.875rem;
  max-width: min(90vw, 1100px);
  max-height: 90vh;
}
.lightbox-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #94a3b8;
  letter-spacing: 0.04em;
}
.lightbox-img {
  display: block;
  max-width: 100%;
  max-height: calc(90vh - 3rem);
  width: auto;
  height: auto;
  border-radius: 0.875rem;
  box-shadow:
    0 25px 60px rgba(0, 0, 0, 0.7),
    0 0 0 1px rgba(255, 255, 255, 0.06);
  object-fit: contain;
}
.lightbox-enter-active,
.lightbox-leave-active {
  transition:
    opacity 0.22s ease,
    transform 0.22s ease;
}
.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
  transform: scale(0.96);
}
</style>
