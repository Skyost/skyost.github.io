<script setup lang="ts">
const supportVisible = ref(false)
</script>

<template>
  <div id="top">
    <SiteHeader />
    <main id="content">
      <ProfileHero />
      <ProjectGallery />
      <LibraryShelf />
      <ContactSection @open-support="supportVisible = true" />
    </main>
    <SiteFooter @open-support="supportVisible = true" />
    <SupportDialog v-model:visible="supportVisible" />
  </div>
</template>
