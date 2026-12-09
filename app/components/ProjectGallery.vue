<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from '@lucide/vue'
import { useGridReflow } from '~/composables/useGridReflow'
import { categories, github, projects, type Category } from '~/data/portfolio'

const interactive = useInteractive()
const category = ref<Category>('all')
const projectGrid = useTemplateRef<HTMLElement>('projectGrid')
useGridReflow(projectGrid, category)

const visibleProjects = computed(() => {
  const selected = category.value
  return selected === 'all' ? projects : projects.filter(project => project.categories.includes(selected))
})
</script>

<template>
  <section
    id="projects"
    class="wrap catalog section"
    aria-labelledby="projects-title"
  >
    <div class="catalog-heading">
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
          @click="category = item"
        />
      </div>
    </div>
    <p
      class="visually-hidden"
      role="status"
    >
      {{ $t('projects.count', visibleProjects.length) }}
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
          :href="project.url"
        >
          <div
            class="project-art"
            :class="`art-${project.pattern}`"
            :style="{ '--accent': project.accent }"
          >
            <img
              :src="`/images/logos/${project.logo}`"
              alt=""
              width="96"
              height="96"
            >
          </div>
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
  </section>
</template>

<style scoped lang="scss">
@use '~/assets/breakpoints' as *;
@use '~/assets/motion';

@function grid-pattern($color) {
  $start: calc(50% - .5px);
  $end: calc(50% + .5px);
  $line: transparent $start, $color $start $end, transparent $end;

  @return linear-gradient($line), linear-gradient(90deg, $line);
}

.catalog {
  border-top: 1px solid var(--rule);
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

.project-art {
  --mark: color-mix(in srgb, var(--accent) 24%, transparent);

  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
  overflow: hidden;
  aspect-ratio: 2.1;
  border-radius: var(--radius-m);
  background-color: color-mix(in srgb, var(--accent) 12%, var(--card));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 16%, transparent);

  &::before {
    position: absolute;
    z-index: -1;
    inset: 0;
    content: '';
    background-image: var(--pattern);
    background-size: var(--tile, auto);
  }

  img {
    width: auto;
    height: 55%;
    max-width: 48%;
    object-fit: contain;
    filter: drop-shadow(0 3px 3px color-mix(in srgb, var(--ink) 9%, transparent));
  }
}

.art-rings {
  --pattern: repeating-radial-gradient(circle at 5% 110%, transparent 0 20px, var(--mark) 20px 21px);
}

.art-checks::before, .art-stars::before, .art-graph::before {
  background-position: center;
}

.art-checks {
  --pattern: #{grid-pattern(var(--mark))};
  --tile: 16px 16px;
}

.art-stars {
  --pattern: radial-gradient(ellipse, var(--mark) 1.3px, transparent 1.7px),
    radial-gradient(ellipse, var(--mark) .8px, transparent 1.2px);
  --tile: 23px 23px, 33px 33px;
}

.art-stripes {
  --pattern: repeating-linear-gradient(125deg,
    var(--mark) calc(50% - .5px) calc(50% + .5px),
    transparent calc(50% + .5px) calc(50% + 23.5px));
}

.art-graph {
  --pattern: #{grid-pattern(var(--mark))},
    #{grid-pattern(color-mix(in srgb, var(--accent) 8%, transparent))};
  --tile: 32px 32px, 32px 32px, 8px 8px, 8px 8px;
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

  .project-art {
    aspect-ratio: 2.25;
  }

  .filter {
    font-size: var(--text-s);
    padding: var(--space-xs);
  }
}
</style>
