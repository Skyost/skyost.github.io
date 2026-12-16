<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from '@lucide/vue'
import { categories, github, otherProjects, projects, pubDev, type Category, type Project } from '~/data/portfolio'

const interactive = useInteractive()
const category = ref<Category>('all')
const projectGrid = useTemplateRef<HTMLElement>('projectGrid')
useGridReflow(projectGrid, category)

const route = useRoute()
const router = useRouter()
const librariesOnly = computed(() => category.value === 'libraries')

// The header and existing bookmarks link directly to the library filter.
// Wait for hydration so both static locales start with the full catalogue.
onMounted(() => {
  watch(() => route.hash, (hash) => {
    if (hash === '#libraries') category.value = 'libraries'
    else if (hash === '#skills' || hash === '#other-projects' || (hash === '#projects' && librariesOnly.value)) {
      category.value = 'all'
    }
  }, { immediate: true })
})

function selectCategory(selected: Category) {
  category.value = selected
  if (selected === 'libraries' || route.hash === '#libraries') {
    router.replace({ query: route.query, hash: selected === 'libraries' ? '#libraries' : '#projects' })
  }
}

function matchingProjects(items: Project[]) {
  const selected = category.value
  return selected === 'all' ? items : items.filter(project => project.categories.includes(selected))
}

const visibleProjects = computed(() => matchingProjects(librariesOnly.value ? otherProjects : projects))
const visibleOthers = computed(() => librariesOnly.value ? [] : matchingProjects(otherProjects))
</script>

<template>
  <section
    id="projects"
    class="wrap catalog section"
    aria-labelledby="projects-title"
  >
    <div
      id="libraries"
      class="catalog-heading"
    >
      <h2
        id="projects-title"
        v-entrance
      >
        {{ $t('projects.title') }}
      </h2>
      <div
        class="filters"
        role="group"
        :aria-label="$t('projects.filters')"
      >
        <Button
          v-for="item in categories"
          :key="item"
          :aria-pressed="category === item"
          :disabled="!interactive"
          :label="$t(`projects.categories.${item}`)"
          type="button"
          class="filter"
          @click="selectCategory(item)"
        />
      </div>
    </div>
    <p
      class="visually-hidden"
      role="status"
    >
      {{ $t('projects.count', visibleProjects.length + visibleOthers.length) }}
    </p>
    <div
      ref="projectGrid"
      class="project-grid"
    >
      <article
        v-for="project in visibleProjects"
        :id="`project-${project.id}`"
        :key="project.id"
        v-entrance="category"
        class="project-card"
      >
        <a
          class="project-link"
          :class="{ 'library-link': librariesOnly }"
          :href="project.url"
        >
          <ProjectArt :project="project" />
          <h3 class="link-line">
            {{ project.name }} <ArrowUpRight :size="17" />
          </h3>
        </a>
        <p>{{ $t(`projects.${project.id}`) }}</p>
        <div
          v-if="project.stores"
          class="store-links"
        >
          <a
            v-for="store in project.stores"
            :key="store.name"
            class="inline-link link-line"
            :href="store.url"
          >{{ store.name }}</a>
        </div>
      </article>
      <a
        v-if="!librariesOnly"
        id="project-github"
        v-entrance="category"
        :href="`${github.url}?tab=repositories`"
        class="github-card"
      >
        <BrandIcon
          :path="github.icon"
          :size="34"
        />
        <h3>{{ $t('projects.githubTitle') }}</h3>
        <p>{{ $t('projects.githubIntro') }}</p>
        <span class="link-line">{{ $t('projects.githubLink') }} <ArrowRight :size="16" /></span>
      </a>
    </div>
    <a
      v-if="librariesOnly"
      class="pub-dev inline-link link-line"
      :href="pubDev.url"
    ><BrandIcon :path="pubDev.icon" /> {{ $t('projects.pubDev') }}</a>
  </section>
  <section
    v-if="visibleOthers.length"
    id="other-projects"
    class="other-projects"
    aria-labelledby="other-projects-title"
  >
    <!-- Keep the original skills section anchor working. -->
    <div
      id="skills"
      class="wrap section"
    >
      <div class="catalog-heading">
        <h2
          id="other-projects-title"
          v-entrance
        >
          {{ $t('otherProjects.title') }}
        </h2>
        <a
          v-if="category === 'all'"
          class="pub-dev inline-link link-line"
          :href="pubDev.url"
        ><BrandIcon :path="pubDev.icon" /> {{ $t('otherProjects.pubDev') }}</a>
      </div>
      <ProjectList
        :projects="visibleOthers"
        :category="category"
      />
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '~/assets/breakpoints' as *;
@use '~/assets/motion';

.catalog {
  border-top: 1px solid var(--rule);
}

#libraries {
  scroll-margin-top: var(--section-space);
}

.other-projects {
  background: var(--sage);
  border-block: 1px solid var(--rule);
}

.pub-dev {
  @include motion.move-child('.brand-icon', motion.$lifted-icon);
}

.catalog > .pub-dev {
  margin-top: var(--space-xl);
}

.catalog-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-m);
  margin-bottom: var(--space-xl);
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3xs);
}

.filter {
  padding: var(--space-xs) var(--space-s);
  border: 0;
  border-radius: var(--radius-pill);
  background: transparent;
  font-size: var(--text-m);

  &:hover {
    background: var(--sage);
  }

  &[aria-pressed='true'] {
    background: var(--ink);
    color: var(--on-dark);
  }
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1.6rem, 3vw, 2.75rem) clamp(1rem, 2vw, 1.65rem);
}

.project-link {
  display: block;

  @include motion.move-child('.project-art::before', translate(5px, -2px) scale(1.06));
  @include motion.move-child('h3 svg', motion.$outgoing-arrow);

  &.library-link {
    @include motion.move-child(':deep(.project-art > *)', motion.$lifted-icon);
  }

  h3 {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-xs);
    margin-block: var(--space-s) var(--space-2xs);
  }
}

.project-card p, .github-card p {
  color: var(--muted);
  max-width: 40ch;
  line-height: 1.55;
}

.store-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--space-l);
  margin-top: var(--space-3xs);

  a {
    padding-block: var(--space-2xs);
  }
}

.github-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  justify-content: center;
  padding: clamp(1.35rem, 2.5vw, 2.2rem);
  border-radius: var(--radius-m);
  background: var(--deep);
  color: var(--on-dark);

  &::before {
    position: absolute;
    z-index: -1;
    inset: 0;
    content: '';
    background: radial-gradient(color-mix(in srgb, var(--deep-muted) 34%, transparent) 1px, transparent 1px) 0 0 / 8px 8px;
    mask-image: linear-gradient(235deg, #0008, transparent 49%);
  }

  .brand-icon {
    margin-bottom: var(--space-l);
  }

  h3 {
    font-size: 1.85rem;
  }

  p {
    margin-block: var(--space-2xs) var(--space-l);
    color: var(--deep-muted);
    font-size: var(--text-m);
  }

  span {
    display: inline-flex;
    align-items: center;
    gap: var(--space-xs);
    font-size: var(--text-s);
    font-weight: var(--weight-strong);
  }
}

@include below($tablet) {
  .project-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .catalog-heading {
    align-items: flex-start;
  }
}

@include below($phone) {
  .catalog-heading {
    margin-bottom: var(--space-l);
  }

  .project-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .filters {
    max-width: 19rem;
  }

  .filter {
    font-size: var(--text-s);
    padding: var(--space-xs);
  }
}
</style>
