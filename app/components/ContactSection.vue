<script setup lang="ts">
import { Send } from '@lucide/vue'
import { profiles } from '~/data/portfolio'

defineEmits<{ openSupport: [] }>()
const interactive = useInteractive()
const { recaptchaKey, formEndpoint } = useAppConfig()
const minMessageLength = 100
const emptyDraft = { name: '', _replyto: '', subject: '', message: '' }
const draft = ref({ ...emptyDraft })
const status = ref<'idle' | 'pending' | 'success' | 'error'>('idle')

async function submit() {
  if (status.value === 'pending') return
  status.value = 'pending'
  try {
    const { load } = await import('recaptcha-v3')
    const recaptcha = await load(recaptchaKey, { autoHideBadge: true })
    const token = await recaptcha.execute('contact')
    const response = await $fetch<{ ok: boolean }>(formEndpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: { ...draft.value, 'g-recaptcha-response': token }
    })
    if (response.ok) {
      draft.value = { ...emptyDraft }
      status.value = 'success'
    }
    else {
      status.value = 'error'
    }
  }
  catch {
    status.value = 'error'
  }
}
</script>

<template>
  <section
    id="contact"
    class="wrap section split"
    aria-labelledby="contact-title"
  >
    <div class="section-intro">
      <h2
        id="contact-title"
        v-entrance
      >
        {{ $t('contact.title') }}
      </h2>
      <p>{{ $t('contact.intro') }}</p>
      <ul
        class="profiles"
        :aria-label="$t('contact.profiles')"
      >
        <li
          v-for="profile in profiles"
          :key="profile.name"
        >
          <a :href="profile.url"><BrandIcon :path="profile.icon" /> {{ profile.name }}</a>
        </li>
      </ul>
      <SupportTrigger
        class="support inline-link"
        :size="15"
        @open="$emit('openSupport')"
      />
    </div>
    <form
      id="contact-form"
      v-entrance
      class="contact-form"
      @submit.prevent="submit"
      @input="status = 'idle'"
    >
      <noscript>{{ $t('contact.javascript') }}</noscript>
      <fieldset :disabled="!interactive || status === 'pending'">
        <div class="field-pair">
          <label>
            {{ $t('contact.name') }}
            <InputText
              v-model="draft.name"
              name="name"
              autocomplete="name"
              required
            />
          </label>
          <label>
            {{ $t('contact.email') }}
            <InputText
              v-model="draft._replyto"
              name="_replyto"
              type="email"
              autocomplete="email"
              required
            />
          </label>
        </div>
        <label>
          {{ $t('contact.subject') }}
          <InputText
            v-model="draft.subject"
            name="subject"
            required
          />
        </label>
        <div class="field">
          <label>
            {{ $t('contact.message') }}
            <Textarea
              v-model="draft.message"
              name="message"
              rows="5"
              :minlength="minMessageLength"
              aria-describedby="message-hint"
              required
            />
          </label>
          <small id="message-hint">{{ $t('contact.hint', { min: minMessageLength }) }}</small>
        </div>
        <Button
          class="action"
          type="submit"
          :aria-busy="status === 'pending'"
          :disabled="status === 'pending'"
        >
          <Send :size="16" />{{ $t(status === 'pending' ? 'contact.sending' : 'contact.submit') }}
        </Button>
      </fieldset>
      <Message
        v-if="status === 'success'"
        severity="success"
        class="form-feedback"
        role="status"
        aria-live="polite"
      >
        {{ $t('contact.success') }}
      </Message>
      <Message
        v-if="status === 'error'"
        severity="error"
        class="form-feedback feedback-error"
      >
        {{ $t('contact.error') }}
      </Message>
      <p class="recaptcha-note">
        {{ $t('contact.protection') }}
        <a href="https://policies.google.com/privacy">{{ $t('contact.privacy') }}</a>
        · <a href="https://policies.google.com/terms">{{ $t('contact.terms') }}</a>
      </p>
    </form>
  </section>
</template>

<style scoped lang="scss">
@use '~/assets/breakpoints' as *;
@use '~/assets/motion';

$plane-lift: motion.$outgoing-arrow rotate(5deg);

.profiles {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  max-width: 28rem;
  margin-top: var(--space-l);
  padding: 0;
  list-style: none;

  a {
    display: inline-flex;
    align-items: center;
    gap: var(--space-xs);
    min-height: var(--touch-target-min);
    padding-inline: var(--space-s) var(--space-m);
    border: 1px solid var(--rule);
    border-radius: var(--radius-pill);
    background: var(--card);
    font-size: var(--text-s);
    font-weight: var(--weight-strong);
    transition: background-color var(--motion-interaction), border-color var(--motion-interaction);

    @include motion.move-child('.brand-icon', motion.$lifted-icon);

    &:hover {
      border-color: var(--field-border);
      background: var(--sage);
    }
  }
}

.support {
  margin-top: var(--space-l);
}

.recaptcha-note a {
  text-decoration: underline;
  text-underline-offset: var(--underline-offset);
}

.contact-form {
  padding: clamp(1rem, 2.6vw, 2rem);
  border: 1px solid var(--rule);
  border-radius: var(--radius-m);
  background: var(--card);
}

fieldset {
  display: grid;
  gap: var(--space-m);
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.field-pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-m);
}

label, .field {
  display: grid;
  gap: var(--space-2xs);
}

label {
  font-size: var(--text-m);
  font-weight: var(--weight-strong);
}

input, textarea {
  width: 100%;
  min-width: 0;
  padding: var(--space-xs) var(--space-s);
  border: 1px solid var(--field-border);
  border-radius: var(--radius-s);
  background: var(--field);
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.45;
}

textarea {
  resize: vertical;
}

small {
  color: var(--muted);
  font-size: var(--text-xs);
}

.action {
  justify-self: start;
  margin-top: var(--space-3xs);

  &:enabled {
    @include motion.move-child('svg', $plane-lift);
  }

  @media (prefers-reduced-motion: no-preference) {
    &[aria-busy='true'] svg {
      animation: send-plane 380ms ease-out;
    }
  }
}

@keyframes send-plane {
  0% { transform: $plane-lift; }
  45% { opacity: 0; transform: translate(8px, -8px); }
  46% { opacity: 0; transform: translate(-4px, 4px); }
  100% { opacity: 1; transform: none; }
}

.recaptcha-note {
  margin-top: var(--space-s);
  font-size: var(--text-xs);
  color: var(--muted);
}

.form-feedback {
  margin-top: var(--space-m);
  color: var(--success);
}

.feedback-error {
  color: var(--danger);
}

@include below($phone) {
  .field-pair {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
