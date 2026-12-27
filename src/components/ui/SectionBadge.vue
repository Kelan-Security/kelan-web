<template>
  <div class="section-badge mono">
    <slot name="icon">
      <div class="badge-dot"></div>
    </slot>
    <span class="badge-text">{{ text }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{ text: string }>()
</script>

<style scoped>
.section-badge {
  display: inline-flex; align-items: center; gap: 10px;
  font-size: 11px; letter-spacing: 0.15em;
  color: var(--text-secondary);
  text-transform: uppercase;
  margin-bottom: 24px;
  
  /* Glassmorphism Pill */
  background: var(--badge-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--badge-border);
  padding: 6px 16px;
  border-radius: 100px;
  box-shadow: var(--shadow-soft);
}

.section-badge :deep(svg) {
  color: var(--green-primary);
  width: 12px;
  height: 12px;
  flex-shrink: 0;
}

.badge-dot {
  width: 6px; 
  height: 6px; 
  border-radius: 50%;
  background: var(--green-primary);
  animation: pulse-soft 3s ease-in-out infinite;
}

@keyframes pulse-soft {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}
</style>

