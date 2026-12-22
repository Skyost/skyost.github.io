<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import type { Category, Project } from '~/data/portfolio'

const props = defineProps<{ projects: Project[], category: Category }>()
const list = useTemplateRef<HTMLElement>('list')
useGridReflow(list, () => props.category)
</script>

<template>
  <ul
    ref="list"
    class="project-list"
  >
    <li
      v-for="project in projects"
      :id="`${project.categories.includes('libraries') ? 'library' : 'project'}-${project.id}`"
      :key="project.id"
      v-entrance="category"
    >
      <a
        class="project-link"
        :href="project.url"
      >
        <ProjectArt
          :project="project"
          compact
        />
        <div>
          <h3 class="link-line">{{ project.name }}</h3>
          <p>{{ $t(`otherProjects.${project.id}`) }}</p>
        </div>
        <ArrowUpRight
          class="project-arrow"
          :size="17"
        />
      </a>
      <ProjectStores :project="project" />
    </li>
  </ul>
</template>

<style scoped lang="scss">
@use '~/assets/breakpoints' as *;
@use '~/assets/motion';

.project-list {
  --item-space: var(--space-l);

  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 19.75rem), 1fr));
  column-gap: clamp(1.6rem, 3vw, 2.7rem);
  margin-bottom: calc(-1 * var(--item-space));
  padding: 0;
  list-style: none;

  li {
    min-height: 7.6rem;
    border-top: 1px solid var(--rule);
  }

  .project-link {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    height: 100%;
    padding-block: var(--item-space);

    @include motion.move-child('.project-art::before', translate(2px, -1px) scale(1.1));
    @include motion.move-child(':deep(.project-art > *)', motion.$lifted-icon);
    @include motion.move-child('.project-arrow', motion.$outgoing-arrow);
  }

  // Keep the icon and arrow centred across the description and store links.
  li:has(.store-links) {
    display: grid;
    grid-template: auto auto / auto minmax(0, 1fr) auto;
    align-content: center;
    padding-block: var(--space-s);

    .project-link {
      grid-area: 1 / 1 / -1 / -1;
      grid-template: subgrid / subgrid;
      padding-block: 0;
    }

    .project-art {
      grid-area: 1 / 1 / -1 / 2;
    }

    .project-arrow {
      grid-area: 1 / 3 / -1 / 4;
    }

    .store-links {
      grid-area: 2 / 2 / -1 / -1;
      margin-top: 0;
    }
  }

  h3 {
    margin-bottom: var(--space-3xs);
    font-size: clamp(1.16rem, 1.53vw, 1.32rem);
    line-height: 1.18;
    letter-spacing: -.032em;
  }

  p {
    color: var(--muted);
    font-size: clamp(.88rem, 1.1vw, .94rem);
    line-height: 1.45;
    text-wrap: pretty;
  }
}

.project-art {
  width: clamp(3.2rem, 4.7vw, 4.25rem);
  margin-right: var(--space-m);
}

.project-arrow {
  margin-left: var(--space-xs);
}

@include below($tablet) {
  .project-list {
    --item-space: var(--space-m);

    li {
      min-height: 0;
    }

    h3 {
      font-size: clamp(1.08rem, 4.7vw, 1.14rem);
    }
  }

  .project-art {
    width: clamp(2.85rem, 14.4vw, 3.5rem);
    margin-right: var(--space-s);
  }
}
</style>
