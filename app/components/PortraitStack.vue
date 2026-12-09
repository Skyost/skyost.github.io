<script setup lang="ts">
import { ArrowRightLeft } from '@lucide/vue'

defineProps<{ showPhoto: boolean }>()
const emit = defineEmits<{ switch: [] }>()
const photoSrc = '/images/hugo-delaunay.jpg'
const interactive = useInteractive()
const hasSwitched = ref(false)
const hasOpened = useState('portrait-stack-opened', () => false)
const opening = ref(!hasOpened.value)

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) finishOpening()
})

function finishOpening() {
  opening.value = false
  hasOpened.value = true
}

function switchPortrait() {
  finishOpening()
  hasSwitched.value = true
  emit('switch')
}
</script>

<template>
  <component
    :is="interactive ? 'button' : 'a'"
    v-bind="interactive ? { 'type': 'button', 'aria-controls': 'intro-name intro-motto' } : { href: photoSrc }"
    class="portrait-switch"
    @click="switchPortrait"
  >
    <span
      class="prints"
      :class="{ 'waiting': opening && !interactive, 'opening': opening && interactive, 'has-switched': hasSwitched }"
      aria-hidden="true"
    >
      <span
        class="print"
        :class="{ front: showPhoto }"
        @animationend.self="finishOpening"
        @animationcancel.self="finishOpening"
      >
        <img
          :src="photoSrc"
          width="640"
          height="640"
          alt=""
        >
        <span class="caption">{{ $t('hero.photoCaption') }}</span>
      </span>
      <span
        class="print"
        :class="{ front: !showPhoto }"
      >
        <img
          src="/images/skyost.webp"
          width="512"
          height="512"
          fetchpriority="high"
          alt=""
        >
        <span class="caption">Skyost</span>
      </span>
    </span>
    <span class="switch-label">
      <ArrowRightLeft
        :size="15"
        aria-hidden="true"
      />
      <span>{{ $t(showPhoto ? 'hero.showAvatar' : 'hero.showPhoto') }}</span>
    </span>
  </component>
</template>

<style scoped lang="scss">
@use '~/assets/breakpoints' as *;

$closed-sheet: rotate(-1deg);
$closed-back: translate(1%, 1%) rotate(.5deg);
$closed-front: translate(-1%, 2%) rotate(.5deg);

.portrait-switch {
  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
  justify-self: center;
  gap: var(--space-2xl);
  width: min(100%, 27rem);
  padding: var(--space-xl) var(--space-m) var(--space-xs);
  border: 0;
  background: transparent;
  text-align: center;

  &::before {
    --line: color-mix(in srgb, var(--muted) 19%, transparent);

    position: absolute;
    z-index: -1;
    inset: 0 -1% 5%;
    content: '';
    background-image: linear-gradient(var(--line) 1px, transparent 1px),
      linear-gradient(90deg, var(--line) 1px, transparent 1px);
    background-size: 18px 18px;
    mask-image: radial-gradient(ellipse, black 36%, transparent 73%);
  }

  &:hover .switch-label span, &:focus-visible .switch-label span {
    text-decoration: underline;
    text-underline-offset: var(--underline-offset);
  }
}

.prints {
  --front: translate(-5%, 2%) rotate(-2.2deg);
  --back: translate(12%, -3%) rotate(9deg);
  --sheet: translate(-8%, -1%) rotate(-8deg);

  position: relative;
  isolation: isolate;
  display: grid;
  align-items: start;
  width: min(74%, 16rem);

  &::before {
    position: absolute;
    inset: 0;
    content: '';
    background-color: var(--sand);
    background-image: repeating-linear-gradient(0deg, transparent 0 12px, color-mix(in srgb, var(--ink) 15%, transparent) 12px 13px);
    box-shadow: 0 2px 6px color-mix(in srgb, var(--ink) 10%, transparent);
    transform: var(--sheet);
  }
}

.print {
  position: relative;
  z-index: 1;
  display: grid;
  grid-area: 1 / 1;
  padding: var(--space-xs) var(--space-xs) 0;
  outline: 1px solid color-mix(in srgb, var(--ink) 20%, transparent);
  background: var(--card);
  box-shadow: 1px 5px 12px color-mix(in srgb, var(--ink) 14%, transparent);
  transform: var(--back);

  &.front {
    z-index: 2;
    transform: var(--front);
  }

  img {
    display: block;
    width: 100%;
    height: auto;
  }
}

.caption {
  padding: var(--space-xs) 0;
  font: 400 1.18rem/1.15 var(--serif);
  letter-spacing: -.043em;
  white-space: nowrap;
}

.switch-label {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2xs);
  min-height: 32px;
  color: var(--blue);
  font-size: var(--text-s);
  font-weight: var(--weight-strong);
}

@media (prefers-reduced-motion: no-preference) {
  .has-switched .print {
    animation: move-to-back 385ms ease-in-out;
  }

  .has-switched .front {
    animation-name: move-to-front;
  }

  .opening::before {
    animation: open-paper 430ms cubic-bezier(.16, .76, .22, 1);
  }

  .opening .print {
    animation: open-back 460ms cubic-bezier(.16, .76, .22, 1);
  }

  .opening .front {
    animation: open-front 360ms cubic-bezier(.18, .75, .23, 1);
  }

  // Hold the first frame while the static link is being hydrated into a button.
  @media (scripting: enabled) {
    .prints.waiting {
      --sheet: #{$closed-sheet};
      --back: #{$closed-back};
      --front: #{$closed-front};
    }
  }
}

@keyframes open-paper {
  from { transform: $closed-sheet; }
  to { transform: var(--sheet); }
}

@keyframes open-back {
  from { transform: $closed-back; }
  to { transform: var(--back); }
}

@keyframes open-front {
  from { transform: $closed-front; }
  to { transform: var(--front); }
}

@keyframes move-to-front {
  0% { z-index: 1; transform: var(--back); }
  45% { z-index: 2; transform: translate(18%, -5%) rotate(10deg); }
  100% { z-index: 2; transform: var(--front); }
}

@keyframes move-to-back {
  0% { z-index: 3; transform: var(--front); }
  44% { z-index: 3; transform: translate(-20%, 1%) rotate(-7deg); }
  46% { z-index: 1; transform: translate(-20%, 1%) rotate(-7deg); }
  100% { z-index: 1; transform: var(--back); }
}

@include below($tablet) {
  .prints {
    width: 78%;
  }
}

@include below($phone) {
  .portrait-switch {
    width: 100%;
    gap: var(--space-xs);
    padding: var(--space-xs) 0 0;
  }

  .prints {
    width: 79%;
  }

  .print {
    padding: 3px 3px 0;
  }

  .caption {
    padding: var(--space-3xs) 0;
    font-size: clamp(.65rem, 2.4vw, .9rem);
  }

  .switch-label {
    gap: 3px;
    font-size: .75rem;
    line-height: 1.2;

    svg {
      width: 12px;
    }
  }
}
</style>
