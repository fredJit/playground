<script setup lang="ts">
import { ref } from 'vue';

const count = ref(0);
</script>

<template>
  <main class="card">
    <p class="eyebrow">Vue · TypeScript</p>
    <h1>Your playground</h1>
    <p class="intro">A ready-to-edit Vue app. Try a component, a composable, or a UI idea and see it update instantly.</p>
    <button type="button" @click="count++">Clicks: {{ count }}</button>
    <p class="hint">Edit <code>apps/vue/src/App.vue</code> and save to see your changes.</p>
  </main>
</template>
