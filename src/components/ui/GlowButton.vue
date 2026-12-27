<template>
  <button class="glass-btn" :class="variant" @click="$emit('click')">
    <span class="btn-text">{{ label }}</span>
    <div v-if="variant === 'pill'" class="btn-dot"></div>
    <svg v-else width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5"
            stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </button>
</template>

<script setup lang="ts">
defineProps<{ label: string; variant?: 'pill' | 'outline' | 'solid' }>()
defineEmits(['click'])
</script>

<style scoped>
.glass-btn {
  display: inline-flex; align-items: center; gap: 10px;
  border-radius: 100px; cursor: pointer;
  font-family: var(--font-mono); font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em;
  font-weight: 500;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  /* Default: frosted glass */
  background: var(--btn-glass-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--btn-glass-border);
  color: var(--text-primary);
  box-shadow: var(--shadow-soft);
  position: relative;
  overflow: hidden;
}

.glass-btn:hover {
  background: var(--btn-glass-hover);
  border-color: var(--btn-glass-border-hover);
  box-shadow: var(--glass-shadow), var(--glass-highlight);
  transform: translateY(-2px);
}

.glass-btn.pill, .glass-btn:not(.outline):not(.solid) {
  padding: 14px 28px 14px 32px;
}

.glass-btn.solid {
  padding: 16px 36px;
  background: var(--btn-solid-bg);
  color: var(--btn-solid-fg);
  border: none;
  box-shadow: var(--shadow-soft);
}
.glass-btn.solid:hover {
  background: var(--btn-solid-hover);
  box-shadow: var(--glass-shadow);
}

.glass-btn.outline {
  padding: 14px 32px;
  background: transparent;
  border: 1px solid var(--border-active);
  color: var(--text-primary);
  box-shadow: none;
}
.glass-btn.outline:hover {
  background: var(--btn-glass-bg);
  border-color: var(--btn-glass-border-hover);
}

.btn-dot {
  width: 16px; height: 16px; border-radius: 50%;
  background: var(--btn-dot-bg);
  transition: all 0.3s;
}
.glass-btn:hover .btn-dot {
  background: var(--btn-dot-hover);
  transform: scale(1.1);
}
</style>
