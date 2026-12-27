<template>
  <!-- ENFORCEMENT LAYER SECTION (KELAN PRO) -->
  <section id="enforcement" class="product-section section">
    <div class="container">
      <!-- Section label -->
      <div class="label-wrapper">
        <span class="section-label">[ KELAN PRO — ENFORCEMENT LAYER ]</span>
      </div>
      
      <h2 class="display-lg text-center reveal">
        Reviewed rules.<br>
        <span class="text-green">Simulation-first.</span> Human-approved.
      </h2>
      
      <p class="section-desc text-center reveal">
        A reviewed, signed library of kernel-level eBPF/XDP rules with a kill switch and audit log.
        Validated in software today — real kernel-hardware validation is in progress.
      </p>

      <!-- ── Rule Lifecycle flow -->
      <div class="kill-chain-wrapper reveal">
        <!-- Stage cards -->
        <div id="kill-chain" class="kill-chain-grid">
          <div 
            v-for="stage in stages" 
            :key="stage.id"
            class="kc-stage glass-panel" 
            :class="{ active: selectedStage === stage.id }"
            @click="selectStage(stage.id)"
          >
            <div class="stage-id mono">0{{ stage.id }} / {{ stage.label }}</div>
            <div class="stage-icon">{{ stage.icon }}</div>
            <div class="stage-title">{{ stage.title }}</div>
            <div class="stage-desc">{{ stage.desc }}</div>
          </div>
        </div>

        <!-- Detail panel -->
        <transition name="slide-down">
          <div v-if="selectedStageData" id="stage-detail" class="detail-panel">
            <div class="detail-content">
              <div class="detail-info">
                <div class="stage-header mono">STAGE 0{{ selectedStage }}</div>
                <div class="detail-title">{{ selectedStageData.detailTitle }}</div>
                <div class="detail-note">{{ selectedStageData.note }}</div>
              </div>
              <div class="detail-code-wrapper">
                <pre class="detail-code"><code>{{ selectedStageData.code }}</code></pre>
              </div>
            </div>
          </div>
        </transition>
      </div>

      <!-- ── Rule promotion log preview -->
      <div class="terminal-container reveal">
        <div class="terminal-header mono"> ● LIFECYCLE LOG — kelan pro (software validation mode) </div>
        <div class="terminal-ticker mono">
          <div v-for="(line, i) in tickerLines" :key="i" class="ticker-line">
            <span class="ticker-time">{{ line.time }}</span> 
            <span v-html="line.content"></span>
          </div>
        </div>
      </div>

      <!-- ── Capability cards -->
      <div class="capability-grid reveal">
        <div v-for="cap in capabilities" :key="cap.label" class="cap-card glass-panel">
          <div class="cap-label mono">{{ cap.label }}</div>
          <div class="cap-value display-md">
            {{ cap.value }}<span class="cap-unit text-green">{{ cap.unit }}</span>
          </div>
          <div class="cap-desc">{{ cap.desc }}</div>
          <div class="cap-footer mono">{{ cap.footer }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const selectedStage = ref<number | null>(null)

const stages = [
  { id: 1, label: 'SIGNED RULES', icon: '🔐', title: 'Signed library', desc: 'Reviewed, cryptographically signed eBPF/XDP rule library shipped with Kelan Pro.' },
  { id: 2, label: 'SIMULATION', icon: '🧪', title: 'Simulate first', desc: 'Every rule runs in simulation before it can ever be promoted toward enforcement.' },
  { id: 3, label: 'APPROVAL', icon: '👤', title: 'Human-approved', desc: 'No blind auto-promotion. An operator reviews findings and approves promotion explicitly.' },
  { id: 4, label: 'KILL SWITCH', icon: '🛑', title: 'Kill switch', desc: 'Immediate rule rollback and disable path when operators need to halt enforcement.' },
  { id: 5, label: 'AUDIT LOG', icon: '📋', title: 'Audit log', desc: 'Every simulation, approval, promotion, and rollback is recorded for review.' },
]

const stageDetails: Record<number, any> = {
  1: { 
    detailTitle: "Reviewed, Signed eBPF/XDP Rule Library", 
    code: `// Rule artifact verification (conceptual)\nrule_id:   "xdp-policy-001"\nsigned_by: "kelan-release-key"\nstatus:    "reviewed"\ntarget:    "eBPF / XDP"`, 
    note: "Rules are authored, reviewed, and signed before distribution. Unsigned rules are never accepted into the library." 
  },
  2: { 
    detailTitle: "Simulation-First Validation", 
    code: `// Validation workflow\n1. Load signed rule into software simulation\n2. Evaluate behavior without dropping live traffic\n3. Inspect match summary and false-positive risk\n4. Hold in staging until operator sign-off`, 
    note: "Kelan Pro enforcement is validated in software today. Real kernel-hardware validation is currently in progress." 
  },
  3: { 
    detailTitle: "Human-Approved Promotion", 
    code: `// Promotion gate\nmode:         "simulation"\npromoted_by:  null   // requires human approval\nnext_action:  "review_and_approve"`, 
    note: "An LLM never silently promotes a kernel rule to enforcement. A human operator signs off on every promotion." 
  },
  4: { 
    detailTitle: "Operational Kill Switch", 
    code: `// Emergency control\naction: "disable_rule" | "halt_enforcement"\neffect: "immediate withdrawal from active policy"\nlogged: true`, 
    note: "Operators retain a direct kill switch to stop or roll back any rule without tearing down the host." 
  },
  5: { 
    detailTitle: "Complete Audit Trail", 
    code: `// Recorded lifecycle events\n- rule_loaded (signature verified)\n- simulation_completed\n- human_approved (actor recorded)\n- kill_switch_triggered (reason recorded)`, 
    note: "Security and compliance teams can trace exactly which rule changed, when it changed, and who approved it." 
  }
}

const selectedStageData = computed(() => selectedStage.value ? stageDetails[selectedStage.value] : null)

const selectStage = (n: number) => {
  if (selectedStage.value === n) {
    selectedStage.value = null
  } else {
    selectedStage.value = n
  }
}

// Terminal Ticker (sample lifecycle events — no latency metrics)
const tickerLines = ref<{time: string, content: string}[]>([])
const tickerRaw = [
  '<span style="color:var(--green-primary)">VERIFY</span>  signed rule signature checked — library intact',
  '<span style="color:var(--green-primary)">SIM   </span>  software validation run completed — staging only',
  '<span style="color:var(--status-warn)">GATE  </span>  promotion awaiting human operator approval',
  '<span style="color:var(--green-primary)">AUDIT </span>  operator decision recorded to audit log',
  '<span style="color:var(--green-primary)">STATE </span>  kill switch armed — rollback path available',
  '<span style="color:var(--status-warn)">NOTE  </span>  hardware kernel validation in progress',
]
let tickerIdx = 0
let tickerInterval: any = null

const addTickerLine = () => {
  const line = {
    time: new Date().toISOString().slice(11, 19),
    content: tickerRaw[tickerIdx % tickerRaw.length]
  }
  tickerLines.value.push(line)
  if (tickerLines.value.length > 6) tickerLines.value.shift()
  tickerIdx++
}

// Capability cards (no unverified latency claims)
const capabilities = [
  { label: 'VALIDATION STATUS', value: 'SW', unit: '', desc: 'Validated in software today. Real kernel-hardware validation is in progress and will not be claimed until verified.', footer: 'Honest maturity · No unverified benchmarks' },
  { label: 'PROMOTION MODEL', value: 'HUMAN', unit: '', desc: 'Simulation-first workflow. Every rule requires explicit human review and approval before promotion.', footer: 'Signed library · Reviewed eBPF/XDP rules' },
  { label: 'CONTROL PLANE', value: 'AUDIT', unit: '', desc: 'Built-in kill switch and full audit logging across rule load, simulation, approval, and rollback events.', footer: 'Reversible by design · Built for regulated teams' },
]

onMounted(() => {
  addTickerLine()
  tickerInterval = setInterval(addTickerLine, 1800)
})

onUnmounted(() => {
  if (tickerInterval) clearInterval(tickerInterval)
})
</script>

<style scoped>
.pricing-section {
  padding: 80px 0;
  background: var(--bg-code); /* Slightly darker to differentiate from product */
  position: relative;
  border-top: 1px solid rgba(var(--accent-rgb), 0.1);
  overflow: hidden;
}
.product-section {
  padding: 120px 0;
  background: transparent;
  position: relative;
  overflow: hidden;
}

.label-wrapper { text-align: center; margin-bottom: 24px; }
.section-label {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.2em;
  color: var(--green-primary);
  border: 1px solid var(--border-subtle);
  padding: 6px 16px;
  border-radius: 4px;
}

.text-center { text-align: center; }
.section-desc {
  color: var(--text-secondary);
  max-width: 520px;
  margin: 0 auto 80px;
  font-size: 16px;
  line-height: 1.6;
}

.kill-chain-wrapper {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
}

.kill-chain-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
  position: relative;
  z-index: 2;
}

.kc-stage {
  padding: 32px 20px;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
}

.kc-stage.active {
  border-color: var(--green-bright);
  box-shadow: var(--glow-md), inset 0 0 20px var(--green-ghost);
  z-index: 3;
}

.stage-id {
  font-size: 11px;
  color: var(--green-primary);
  letter-spacing: 0.1em;
  margin-bottom: 12px;
}

.stage-icon { font-size: 28px; margin-bottom: 12px; }
.stage-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}
.stage-desc {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
}

/* Detail Panel */
.detail-panel {
  margin-top: 16px;
  border-top: 2px solid var(--green-bright);
}

.detail-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 32px;
  padding: 32px;
  flex-wrap: wrap;
}

.detail-info { flex: 1; min-width: 280px; }
.stage-header {
  font-size: 11px;
  color: var(--green-primary);
  letter-spacing: 0.1em;
  margin-bottom: 8px;
}
.detail-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 16px;
}
.detail-note {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
  padding: 16px;
  background: var(--bg-void);
  border-left: 2px solid var(--green-primary);
}

.detail-code-wrapper { flex: 1.5; min-width: 300px; width: 100%; }
.detail-code {
  background: var(--bg-void);
  padding: 24px;
  font-size: 12px;
  color: var(--green-primary);
  overflow-x: auto;
  line-height: 1.7;
  margin: 0;
  border-radius: 4px;
}

/* Terminal */
.terminal-container {
  margin-top: 48px;
  background: var(--bg-void);
  border: 1px solid var(--border-subtle);
  padding: 24px;
  max-width: 1100px;
  margin-left: auto;
  margin-right: auto;
}

.terminal-header {
  color: var(--green-primary);
  margin-bottom: 16px;
  font-size: 13px;
}

.terminal-ticker {
  color: var(--text-secondary);
  line-height: 2;
  font-size: 13px;
}

.ticker-time {
  color: rgba(var(--accent-rgb), 0.3);
  margin-right: 12px;
}

/* Capabilities */
.capability-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 64px;
  max-width: 1100px;
  margin-left: auto;
  margin-right: auto;
}

.cap-card {
  padding: 40px 32px;
}

.cap-label {
  font-size: 11px;
  color: var(--green-primary);
  letter-spacing: 0.1em;
  margin-bottom: 20px;
}

.cap-value {
  font-weight: 900;
  color: var(--text-primary);
  line-height: 1;
  margin-bottom: 8px;
}

.cap-unit { font-size: inherit; vertical-align: baseline; }

.cap-desc {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 20px;
}

.cap-footer {
  font-size: 11px;
  color: var(--text-dim);
  border-top: 1px solid var(--border-subtle);
  padding-top: 16px;
}

/* Animations */
.slide-down-enter-active, .slide-down-leave-active {
  transition: all 0.4s ease-out;
  max-height: 1000px;
  opacity: 1;
}
.slide-down-enter-from, .slide-down-leave-to {
  max-height: 0;
  opacity: 0;
  overflow: hidden;
}

@media (max-width: 768px) {
  .kill-chain-grid { grid-template-columns: 1fr; }
  .capability-grid { grid-template-columns: 1fr; }
  .detail-content { padding: 20px; }
  .kc-stage { border-right-width: 1px; }
}
</style>
