<template>
  <nav class="navbar">
    <!-- Logo -->
    <div class="logo">
      <img src="@/assets/logo.png" alt="Kelan Security Logo" class="logo-img" />
      <span class="logo-text">KELAN SECURITY</span>
    </div>

    <!-- Right side: nav links + always-visible theme toggle -->
    <div class="nav-right">
      <div class="nav-actions glass-nav">
        <a href="#product" class="nav-link mono" @click.prevent="scrollTo('product')">Platform</a>
        <a href="#enforcement" class="nav-link mono" @click.prevent="scrollTo('enforcement')">Kelan Pro</a>
        <a href="#pricing" class="nav-link mono" @click.prevent="scrollTo('pricing')">Licensing</a>
        <a href="#docs" class="nav-link mono" @click.prevent="scrollTo('docs')">Deployment</a>
        <GlowButton label="Request access" variant="pill" @click="scrollTo('contact')" class="nav-contact-btn" />
      </div>

      <button
        type="button"
        class="theme-toggle-pill mono"
        :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
        @click="toggleTheme"
      >
        <span class="toggle-dot"></span>
        <span>{{ theme === 'dark' ? 'Light' : 'Dark' }}</span>
      </button>
    </div>
  </nav>
</template>

<script setup lang="ts">
import GlowButton from '@/components/ui/GlowButton.vue'
import { useTheme } from '@/composables/useTheme'

const { theme, toggleTheme } = useTheme()

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
.navbar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 24px 48px;
  background: var(--nav-top-grad);
}

.logo {
  display: flex; align-items: center; gap: 14px;
  font-family: var(--font-display);
  cursor: pointer;
}

.logo-img {
  /* USER: Adjust logo size here */
  width: 48px;
  height: 48px;
  object-fit: contain;
}

.logo-text {
  font-size: 18px; font-weight: 600; letter-spacing: 0.15em;
  color: var(--text-primary);
  display: inline-block;
  white-space: nowrap;
  overflow: hidden;
  border-right: 2px solid transparent; /* Defaults to transparent so it disappears when done */
  padding-right: 6px; /* Separates the blinking cursor from the last letter (Y) */

  /* --- TYPEWRITER CONFIGURATION --- */
  /* USER: Adjust width to match the size of the word (e.g. 16.5ch or 180px) */
  width: 16.5ch;
  /* USER: Adjust typewriter speed/duration here (e.g. 1.5s is faster, 3s is slower) */
  /* Note: To stop blinking when typing is done, ensure blink-caret duration * iterations = typing duration */
  animation: 
    typing 1.5s steps(14, end) forwards,
    blink-caret 0.75s step-end 2;
}

.logo-text::after {
  content: '';
  display: inline-block; width: 6px; height: 6px;
  background: var(--green-primary); border-radius: 50%;
  margin-left: 6px; vertical-align: middle;
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.nav-actions { 
  display: flex; align-items: center; gap: 40px; 
}

.glass-nav {
  background: var(--bg-nav);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--border-accent);
  padding: 8px 8px 8px 32px;
  border-radius: 100px;
  box-shadow: inset 0 0 10px rgba(var(--accent-rgb), 0.05);
}

.theme-toggle-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--bg-nav);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--border-card);
  color: var(--text-primary);
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 10px 18px;
  border-radius: 100px;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: var(--shadow-soft);
}

.theme-toggle-pill:hover {
  border-color: var(--green-primary);
  color: var(--green-bright);
  transform: translateY(-1px);
}

.toggle-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--green-primary);
}

.nav-link {
  font-size: 13px; color: var(--text-secondary);
  text-decoration: none; letter-spacing: 0.1em;
  text-transform: uppercase;
  transition: all 0.3s;
  position: relative;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px; left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 1px;
  background: var(--text-primary);
  transition: width 0.3s ease;
}

.nav-link:hover { 
  color: var(--text-primary); 
}

.nav-link:hover::after {
  width: 100%;
}

.nav-contact-btn {
  transform: scale(0.9);
}

@media (max-width: 960px), (max-height: 860px) {
  .nav-actions {
    display: none;
  }
}

@media (max-width: 768px) {
  .navbar {
    padding: 16px 24px;
  }
}

/* --- TYPEWRITER KEYFRAMES --- */
@keyframes typing {
  from { width: 0 }
  to { width: 16.5ch } /* Matches the logo-text width config */
}

@keyframes blink-caret {
  from, to { border-color: var(--green-primary) }
  50% { border-color: transparent; }
}
</style>
