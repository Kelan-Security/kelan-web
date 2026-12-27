<template>
  <section class="stats-section section" id="proof" ref="sectionRef">
    <ParticleCanvas />
    <div class="container">
      <div class="stats-grid">
        <div v-for="stat in stats" :key="stat.label" class="stat-card">
          <BracketNum :num="stat.bracket" />
          <div class="stat-value display-md">
            <span class="count">{{ stat.displayValue }}</span>
            <span class="text-green">{{ stat.suffix }}</span>
          </div>
          <div class="stat-label mono">{{ stat.label }}</div>
          <p class="stat-desc">{{ stat.desc }}</p>
        </div>
      </div>
      <p class="proof-note mono">
        No customer logos, testimonials, or kernel-hardware benchmarks are published here yet — only verifiable facts about what Kelan ships today.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import ParticleCanvas from '@/components/ui/ParticleCanvas.vue'
import BracketNum from '@/components/ui/BracketNum.vue'

const stats = reactive([
  { bracket: '01', value: 9,    displayValue: '9',    suffix: '',  label: 'INTEL SOURCES',      desc: 'CVE/NVD, CWE 5.0, OWASP Top 10:2025, CISA KEV, FIRST EPSS, OSV, GHSA, Exploit-DB, HackerOne' },
  { bracket: '02', value: 3,    displayValue: '3',    suffix: '',  label: 'PROVENANCE LABELS',  desc: 'Explicit per-finding source: rule engine, LLM, or human' },
  { bracket: '03', value: 0,    displayValue: '0',    suffix: '',  label: 'REQUIRED CLOUD',     desc: 'On-premise on your hardware with local, model-agnostic triage' },
  { bracket: '04', value: 0,    displayValue: 'SW',   suffix: '',  label: 'PRO VALIDATION',     desc: 'Kelan Pro eBPF/XDP validated in software; kernel-hardware validation in progress' },
])
</script>

<style scoped>
.stats-section {
  padding: 80px 6vw;
  background: linear-gradient(to bottom, transparent, rgba(13,21,13,0.3), transparent);
  position: relative; overflow: hidden;
}
.stats-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px;
  position: relative; z-index: 2;
}
.stat-card {
  padding: 40px 32px;
  border-right: 1px solid var(--border-subtle);
  transition: background 0.3s;
}
.stat-card:last-child { border-right: none; }
.stat-card:hover { background: var(--green-ghost); }
.stat-value {
  margin: 12px 0 8px;
  font-size: 3.5rem; font-weight: 800;
  font-family: var(--font-display);
}
.stat-label {
  font-size: 10px; letter-spacing: 0.2em;
  color: var(--text-secondary); margin-bottom: 8px;
}
.stat-desc { font-size: 13px; color: var(--text-dim); line-height: 1.5; }
.proof-note {
  margin-top: 28px;
  text-align: center;
  font-size: 11px;
  letter-spacing: 0.06em;
  color: var(--text-dim);
  position: relative;
  z-index: 2;
}

@media (max-width: 1024px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .stat-card:nth-child(2) { border-right: none; }
}
@media (max-width: 640px) {
  .stats-grid { grid-template-columns: 1fr; }
  .stat-card { border-right: none; border-bottom: 1px solid var(--border-subtle); }
  .stat-card:last-child { border-bottom: none; }
}
</style>
