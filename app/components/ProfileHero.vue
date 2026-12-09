<script setup lang="ts">
import { ArrowDown } from '@lucide/vue'

const fullName = 'Hugo Delaunay'
const nickname = 'Skyost'
const showPhoto = useState('hero-show-photo', () => false)
const primaryName = computed(() => showPhoto.value ? nickname : fullName)
</script>

<template>
  <section
    id="me"
    class="hero wrap"
    aria-labelledby="name"
  >
    <div class="hero-intro">
      <div
        id="intro-name"
        v-entrance
        class="name-slot"
      >
        <div
          v-for="name in [fullName, nickname]"
          :key="name"
          class="intro-name"
          :aria-hidden="name !== primaryName"
        >
          <p class="hello">
            {{ $t('hero.hello') }}
          </p>
          <component
            :is="name === primaryName ? 'h1' : 'div'"
            :id="name === primaryName ? 'name' : undefined"
            class="display-name"
          >
            <span
              v-if="name === nickname"
              class="nickname"
            >{{ nickname }}</span>
            <template v-else>
              Hugo <span class="surname">Delaunay</span>
            </template>
          </component>
        </div>
      </div>
      <p
        id="intro-motto"
        class="motto"
        lang="en"
        translate="no"
      >
        <small>a.k.a.</small> {{ showPhoto ? fullName : nickname }},
        <br>Yet Another Developer<span>.</span>
      </p>
      <p class="intro-copy">
        {{ $t('hero.intro') }}
      </p>
      <a
        class="action"
        href="#projects"
      >{{ $t('hero.browse') }} <ArrowDown :size="16" /></a>
    </div>
    <PortraitStack
      :show-photo="showPhoto"
      class="hero-portraits"
      @switch="showPhoto = !showPhoto"
    />
    <span
      class="visually-hidden"
      role="status"
    >
      {{ $t(showPhoto ? 'hero.photoDescription' : 'hero.avatar') }}
    </span>
  </section>
</template>

<style scoped lang="scss">
@use '~/assets/breakpoints' as *;

.hero {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  align-items: center;
  gap: 5%;
  padding-block: clamp(2.5rem, 4vw, 4rem);
}

// Both names reserve their natural height so the rest of the hero stays put.
.name-slot {
  display: grid;
  align-items: end;
}

.intro-name {
  grid-area: 1 / 1;
  min-width: 0;
  container-type: inline-size;

  &[aria-hidden='true'] {
    visibility: hidden;
  }
}

.hello {
  font-size: clamp(1.05rem, 1.5vw, 1.35rem);
  color: var(--muted);
}

.display-name {
  margin: var(--space-xs) 0 var(--space-xs) -.045em;
  font: 400 clamp(4.2rem, 6.9vw, 6.9rem) / .96 var(--serif);
  letter-spacing: -.05em;
  text-wrap: balance;
}

.surname, .nickname {
  display: block;
}

.nickname {
  font-size: min(1.4em, 32cqi);
  letter-spacing: -.05em;
}

.motto {
  margin-bottom: var(--space-l);
  color: var(--blue);
  font-family: var(--serif);
  font-size: clamp(1.15rem, 1.65vw, 1.55rem);
  line-height: 1.3;
  letter-spacing: -.025em;

  > span {
    color: var(--ink);
  }
}

.intro-copy {
  max-width: 36ch;
  margin-bottom: var(--space-xl);
  color: var(--muted);
  font-size: clamp(1.05rem, 1.35vw, 1.22rem);
  line-height: 1.55;
}

@include below($phone) {
  .hero {
    grid-template-columns: minmax(0, 1fr) 32%;
    gap: 0 var(--space-2xs);
    padding-block: var(--space-xl);
  }

  .hero-intro {
    display: contents;
  }

  .name-slot {
    grid-area: 1 / 1;
    align-self: end;
  }

  .hero-portraits {
    grid-area: 1 / 2;
  }

  .motto, .intro-copy, .action {
    grid-column: 1 / -1;
  }

  .display-name {
    margin-block: var(--space-2xs) var(--space-xs);
    font-size: clamp(2.65rem, 9.6vw, 4rem);
    line-height: 1.06;
  }

  .surname {
    display: inline;
  }

  .intro-copy {
    font-size: 1rem;
    margin-bottom: var(--space-m);
  }

  .action {
    justify-self: start;
  }
}
</style>
