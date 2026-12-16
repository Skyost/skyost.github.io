<script setup lang="ts">
import type { Project } from '~/data/portfolio'

defineProps<{ project: Project, compact?: boolean }>()
</script>

<template>
  <div
    class="project-art"
    :class="[`art-${project.pattern}`, { compact }]"
    :style="{ '--accent': project.accent }"
    aria-hidden="true"
  >
    <img
      v-if="'logo' in project"
      :src="`/images/logos/${project.logo}`"
      alt=""
      width="96"
      height="96"
    >
    <component
      :is="project.icon"
      v-else
    />
  </div>
</template>

<style scoped lang="scss">
@use '~/assets/breakpoints' as *;

@function line-pattern($angle, $color: var(--mark), $position: 50%) {
  $start: calc($position - .5px);
  $end: calc($position + .5px);

  @return linear-gradient($angle, transparent $start, $color $start $end, transparent $end);
}

@function grid-pattern($color) {
  @return line-pattern(0deg, $color), line-pattern(90deg, $color);
}

.project-art {
  --mark: color-mix(in srgb, var(--accent) 24%, transparent);

  position: relative;
  isolation: isolate;
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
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
    background-position: center;
  }

  img, svg {
    display: block;
    width: auto;
    height: 55%;
    max-width: 48%;
    object-fit: contain;
    filter: drop-shadow(0 3px 3px color-mix(in srgb, var(--ink) 9%, transparent));
  }

  svg {
    height: 50%;
    color: var(--accent);
    stroke-width: 1.55;
  }

  @include below($phone) {
    aspect-ratio: 2.25;
  }
}

.compact {
  aspect-ratio: 1;
  border-radius: var(--radius-s);

  img, svg {
    height: 58%;
    max-width: 76%;
    filter: drop-shadow(0 2px 2px color-mix(in srgb, var(--ink) 9%, transparent));
  }

  svg {
    height: 55%;
    stroke-width: 1.9;
    filter: drop-shadow(0 1px 1px color-mix(in srgb, var(--card) 75%, transparent));
  }
}

.art-rings {
  --pattern: repeating-radial-gradient(circle at 5% 110%, transparent 0 20px, var(--mark) 20px 21px);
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

.art-nodes {
  --tile: 22px 22px;
  --pattern: radial-gradient(circle, transparent 2px, var(--mark) 2px 3px, transparent 3px),
    #{line-pattern(45deg, color-mix(in srgb, var(--mark) 52%, transparent))};
}

.art-waves img, .art-bubbles img {
  height: 61%;
  filter: drop-shadow(0 1px 1px color-mix(in srgb, var(--ink) 35%, transparent));
}

.art-dots img {
  height: 61%;
  filter: drop-shadow(0 1px 1.5px color-mix(in srgb, var(--ink) 24%, transparent));
}

.compact:is(.art-waves, .art-dots, .art-bubbles) img {
  height: 68%;
}

.art-bubbles, .art-space {
  background-color: color-mix(in srgb, var(--accent) 24%, var(--card));
}

.art-bubbles {
  --tile: 46px 39px;
  --pattern: radial-gradient(circle at 25% 51%, transparent 4px, var(--mark) 4.3px 5.2px, transparent 5.4px),
    radial-gradient(circle at 76% 21%, transparent 2px, var(--mark) 2.25px 3.05px, transparent 3.35px),
    radial-gradient(circle at 85% 87%, var(--mark) 1.4px, transparent 1.8px);
}

.art-trails {
  --pattern: repeating-linear-gradient(153deg, transparent 0 14px, var(--mark) 14px 15px,
    transparent 15px 19px, var(--mark) 19px 20px, transparent 20px 34px);
}

.art-waves {
  --step: 19px;
  --mark: color-mix(in srgb, var(--accent) 17%, transparent);
  --pattern: repeating-radial-gradient(circle, transparent 0 calc(var(--step) - 1px),
    var(--mark) calc(var(--step) - 1px) var(--step));

  &.compact {
    --step: 8px;
    --mark: color-mix(in srgb, var(--accent) 15%, transparent);
  }
}

.art-diamonds {
  --tile: 26px 26px;
  --pattern: #{line-pattern(45deg)}, #{line-pattern(-45deg)};

  img {
    image-rendering: pixelated;
    scale: 1.13;
  }
}

.art-space {
  --tile: 31px 31px;
  --pattern: #{grid-pattern(var(--mark))},
    radial-gradient(circle at 16% 12%, var(--mark) 1.15px, transparent 1.45px);

  &::before {
    mask-image: radial-gradient(circle, black 3.8px, transparent 4px),
      radial-gradient(circle at 16% 12%, black 2px, transparent 2.5px);
    mask-size: var(--tile);
    mask-position: center;
  }

  img {
    height: 64%;
    image-rendering: pixelated;
    filter: drop-shadow(0 1px 0 color-mix(in srgb, var(--ink) 45%, transparent))
      drop-shadow(0 0 1px color-mix(in srgb, var(--ink) 48%, transparent));
  }
}

.art-dots {
  --tile: 20px 20px;
  --pattern: radial-gradient(circle, var(--mark) 1px, transparent 1.4px);

  &.compact {
    --tile: 14px 14px;
  }
}

.art-grid {
  --tile: 26px 26px;
  --pattern: #{grid-pattern(color-mix(in srgb, var(--accent) 16%, transparent))};

  &.compact {
    --tile: 18px 18px;
  }
}

.art-paper {
  --pattern: #{line-pattern(90deg, color-mix(in srgb, #b25d35 22%, transparent), 15%)},
    repeating-linear-gradient(0deg, transparent 0 17px, var(--mark) 17px 18px);
}
</style>
