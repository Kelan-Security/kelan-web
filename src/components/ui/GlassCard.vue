<template>
  <div class="glass-card glass-panel" :class="{ 'card-elevate': withGlow }">
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{ withGlow?: boolean }>()
</script>

<style scoped>
.glass-card {
  padding: 32px;
}

.glass-card::before {
  content: '';
  position: absolute; 
  top: 0; left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--card-top-sheen), transparent);
  opacity: 0.2;
  transition: opacity 0.4s;
  pointer-events: none;
}

.glass-card:hover::before {
  opacity: 0.6;
}

.glass-card.card-elevate:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover), var(--glass-highlight);
}
</style>
