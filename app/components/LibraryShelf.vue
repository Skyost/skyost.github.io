<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { libraries, pubDev } from '~/data/portfolio'
</script>

<template>
  <section
    id="libraries"
    class="library-section"
    aria-labelledby="libraries-title"
  >
    <!-- id="skills" keeps links to the old site's skills section working. -->
    <div
      id="skills"
      class="wrap section split"
    >
      <div class="section-intro">
        <h2
          id="libraries-title"
          v-entrance
        >
          {{ $t('libraries.title') }}
        </h2>
        <p>{{ $t('libraries.intro') }}</p>
        <a
          class="pub-dev inline-link link-line"
          :href="pubDev.url"
        ><BrandIcon :path="pubDev.icon" /> {{ $t('libraries.all') }}</a>
      </div>
      <ul class="library-list">
        <li
          v-for="library in libraries"
          :id="`library-${library.id}`"
          :key="library.id"
          v-entrance
        >
          <a :href="`https://pub.dev/packages/${library.package}`">
            <span class="library-symbol"><component
              :is="library.icon"
              :size="23"
            /></span>
            <div>
              <h3 class="link-line">{{ library.name }}</h3>
              <p>{{ $t(`libraries.${library.id}`) }}</p>
            </div>
            <ArrowUpRight
              class="library-arrow"
              :size="17"
            />
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '~/assets/breakpoints' as *;
@use '~/assets/motion';

.pub-dev {
  margin-top: var(--space-l);

  @include motion.move-child('.brand-icon', motion.$lifted-icon);
}

.library-section {
  background: var(--sage);
  border-block: 1px solid var(--rule);
}

.library-list {
  list-style: none;
  padding: 0;

  li + li {
    border-top: 1px solid var(--rule);
  }

  a {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: var(--space-l);
    padding: var(--space-l) var(--space-3xs);

    @include motion.move-child('.library-symbol svg', motion.$lifted-icon);
    @include motion.move-child('.library-arrow', motion.$outgoing-arrow);
  }

  li:first-child a {
    padding-top: var(--space-3xs);
  }

  h3 {
    font-size: 1.4rem;
    margin-bottom: var(--space-3xs);
  }

  p {
    color: var(--muted);
    font-size: var(--text-m);
  }
}

.library-symbol {
  width: 2.8rem;
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  border: 1px solid var(--field-border);
  color: var(--muted);
  border-radius: var(--radius-s);
}

@include below($phone) {
  .library-list a {
    gap: var(--space-s);
  }

  .library-symbol {
    width: 2.35rem;
  }
}
</style>
