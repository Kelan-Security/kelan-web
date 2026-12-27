<template>
  <!-- DOCS SECTION -->
  <section id="docs" class="docs-section">
    <div class="container">
      <div class="text-center mb-xl">
        <SectionBadge text="Deployment &amp; Access">
          <template #icon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </template>
        </SectionBadge>
        <h2 class="section-title">How to deploy and evaluate Kelan</h2>
        <p class="section-sub">
          Closed-source, commercially licensed software deployed on your own hardware.
          Review the architecture or contact our team to request access.
        </p>
      </div>

      <!-- Three path cards -->
      <div v-if="currentView === 'paths'" class="docs-paths" id="docs-paths">
        <!-- Path 1: On-Premise Deployment -->
        <div class="docs-path-card glass-panel" @click="showDocsSection('deployment')">
          <div class="docs-path-icon">
            <svg class="docs-path-svg" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5">
              <rect x="2" y="2" width="20" height="8" rx="1.5" />
              <rect x="2" y="14" width="20" height="8" rx="1.5" />
              <line x1="6" y1="6" x2="6.01" y2="6" stroke-linecap="round" stroke-width="2.5" />
              <line x1="6" y1="18" x2="6.01" y2="18" stroke-linecap="round" stroke-width="2.5" />
              <path d="M12 6h6M12 18h6" stroke-linecap="round" />
              <path d="M7 10h10M7 14h10" stroke-opacity="0.3" stroke-dasharray="2 2" />
            </svg>
          </div>
          <div class="docs-path-tier">ON-PREMISE</div>
          <div class="docs-path-title">Self-hosted on your own hardware</div>
          <div class="docs-path-desc">
            Deploy Kelan Enterprise inside your own infrastructure or air-gapped environment.
            Your repositories, traffic metadata, and model inference stay local.
          </div>
          <div class="docs-path-features">
            <div class="docs-path-feat"><span class="docs-path-feat-tick">✓</span> Zero required external cloud</div>
            <div class="docs-path-feat"><span class="docs-path-feat-tick">✓</span> Model-agnostic local-model triage</div>
            <div class="docs-path-feat"><span class="docs-path-feat-tick">✓</span> Air-gapped network compatible</div>
            <div class="docs-path-feat"><span class="docs-path-feat-tick">✓</span> Guided commercial onboarding</div>
          </div>
          <div class="docs-path-tags">
            <span class="docs-tag">On-Premise</span>
            <span class="docs-tag">Air-Gap Ready</span>
            <span class="docs-tag">Local Models</span>
          </div>
          <div class="docs-path-cta">Review deployment →</div>
        </div>

        <!-- Path 2: Architecture & Provenance -->
        <div class="docs-path-card glass-panel" @click="showDocsSection('architecture')">
          <div class="docs-path-icon">
            <svg class="docs-path-svg" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
              <line x1="14" y1="4" x2="10" y2="20" />
            </svg>
          </div>
          <div class="docs-path-tier">ARCHITECTURE</div>
          <div class="docs-path-title">Auditable verdicts &amp; real intel</div>
          <div class="docs-path-desc">
            Understand how deterministic rules, call-graph reachability, the 9-source
            intelligence store, and explicit verification provenance work together.
          </div>
          <div class="docs-path-features">
            <div class="docs-path-feat"><span class="docs-path-feat-tick">✓</span> Deterministic rules + call-graph verdicts</div>
            <div class="docs-path-feat"><span class="docs-path-feat-tick">✓</span> 9 synced real threat intelligence sources</div>
            <div class="docs-path-feat"><span class="docs-path-feat-tick">✓</span> Rule engine / LLM / human provenance</div>
            <div class="docs-path-feat"><span class="docs-path-feat-tick">✓</span> Kelan Pro signed eBPF/XDP rule lifecycle</div>
          </div>
          <div class="docs-path-tags">
            <span class="docs-tag">Call Graph</span>
            <span class="docs-tag">9 Intel Sources</span>
            <span class="docs-tag">Provenance</span>
          </div>
          <div class="docs-path-cta">Inspect architecture →</div>
        </div>

        <!-- Path 3: Commercial Access -->
        <div class="docs-path-card glass-panel" @click="showDocsSection('enterprise')">
          <div class="docs-path-icon">
            <svg class="docs-path-svg" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 11 11 13 15 9" stroke-linecap="round" />
            </svg>
          </div>
          <div class="docs-path-tier">COMMERCIAL ACCESS</div>
          <div class="docs-path-title">Request a licensed evaluation</div>
          <div class="docs-path-desc">
            Kelan Enterprise is closed-source, commercially licensed software. Contact us
            to discuss licensing, security requirements, and a scoped on-premise pilot.
          </div>
          <div class="docs-path-features">
            <div class="docs-path-feat"><span class="docs-path-feat-tick">✓</span> Closed-source commercial license</div>
            <div class="docs-path-feat"><span class="docs-path-feat-tick">✓</span> Enterprise &amp; Kelan Pro options</div>
            <div class="docs-path-feat"><span class="docs-path-feat-tick">✓</span> Regulated &amp; fintech procurement</div>
            <div class="docs-path-feat"><span class="docs-path-feat-tick">✓</span> Direct contact at kelansecurity@gmail.com</div>
          </div>
          <div class="docs-path-tags">
            <span class="docs-tag">Commercial</span>
            <span class="docs-tag">Enterprise</span>
            <span class="docs-tag">Pilot</span>
          </div>
          <div class="docs-path-cta">Request access →</div>
        </div>
      </div>

      <!-- ── DEPLOYMENT & ARCHITECTURE DOCS ───────────────────────────────── -->
      <div v-else-if="currentView === 'deployment' || currentView === 'architecture'" class="docs-content">
        <div class="docs-back" @click="showDocsPaths">← Back to overview</div>
        <div class="docs-layout">
          <nav class="docs-nav">
            <div class="docs-nav-group">Deployment</div>
            <a class="docs-nav-item" :class="{ active: currentDoc === 'overview' }" @click="switchDoc('overview')">On-Premise Model</a>
            <a class="docs-nav-item" :class="{ active: currentDoc === 'models' }" @click="switchDoc('models')">Local-Model Triage</a>
            <div class="docs-nav-group">Architecture</div>
            <a class="docs-nav-item" :class="{ active: currentDoc === 'scanning' }" @click="switchDoc('scanning')">Reachability Scanning</a>
            <a class="docs-nav-item" :class="{ active: currentDoc === 'intel' }" @click="switchDoc('intel')">Intelligence Store</a>
            <a class="docs-nav-item" :class="{ active: currentDoc === 'provenance' }" @click="switchDoc('provenance')">Verification Provenance</a>
            <div class="docs-nav-group">Kelan Pro</div>
            <a class="docs-nav-item" :class="{ active: currentDoc === 'enforcement' }" @click="switchDoc('enforcement')">eBPF/XDP Rule Lifecycle</a>
          </nav>
          
          <div class="docs-body">
            <!-- On-Premise Model -->
            <div v-if="currentDoc === 'overview'" class="doc-page active">
              <div class="docs-breadcrumb">Deployment → On-Premise Model</div>
              <h1 class="docs-h1">On-Premise Deployment Model</h1>
              <p class="docs-p">
                Kelan Enterprise is closed-source, commercially licensed software designed to run entirely on customer-owned hardware. On-premise self-hosting is distinct from open-source: you control the deployment boundary, hardware, and data residency under a commercial license.
              </p>
              <div class="docs-callout">
                Deployment packages and onboarding documentation are provided directly to licensed customers and approved pilot evaluations. Contact <a href="mailto:kelansecurity@gmail.com" style="color:var(--green-primary);">kelansecurity@gmail.com</a> to request access.
              </div>
            </div>

            <!-- Local-Model Triage -->
            <div v-if="currentDoc === 'models'" class="doc-page active">
              <div class="docs-breadcrumb">Deployment → Local-Model Triage</div>
              <h1 class="docs-h1">Model-Agnostic Local Triage</h1>
              <p class="docs-p">
                Triage runs locally on your infrastructure and is model-agnostic — not locked to a single model vendor or cloud API. Sensitive source code and traffic metadata do not need to leave your perimeter.
              </p>
            </div>

            <!-- Reachability Scanning -->
            <div v-if="currentDoc === 'scanning'" class="doc-page active">
              <div class="docs-breadcrumb">Architecture → Reachability Scanning</div>
              <h1 class="docs-h1">Reachability-Aware Scanning</h1>
              <p class="docs-p">
                Instead of relying solely on dependency string matching or LLM guesses, Kelan combines deterministic rules with call-graph verdicts to establish whether a candidate issue is actually reachable from an entrypoint before model-assisted triage runs.
              </p>
            </div>

            <!-- Intelligence Store -->
            <div v-if="currentDoc === 'intel'" class="doc-page active">
              <div class="docs-breadcrumb">Architecture → Intelligence Store</div>
              <h1 class="docs-h1">Synced Threat Intelligence Store</h1>
              <p class="docs-p">
                Findings are grounded in an intelligence store synced from real, established vulnerability and weakness sources:
              </p>
              <pre class="docs-code">• CVE / NVD
• CWE 5.0
• OWASP Top 10:2025
• CISA KEV
• FIRST EPSS
• OSV
• GHSA
• Exploit-DB
• HackerOne disclosed reports</pre>
            </div>

            <!-- Verification Provenance -->
            <div v-if="currentDoc === 'provenance'" class="doc-page active">
              <div class="docs-breadcrumb">Architecture → Verification Provenance</div>
              <h1 class="docs-h1">Explicit Verification Provenance</h1>
              <p class="docs-p">
                Every finding in the dashboard explicitly identifies the source of its verification verdict so reviewers never have to guess how a conclusion was reached:
              </p>
              <pre class="docs-code">• Rule engine  — deterministic rule / call-graph verdict
• LLM          — local-model triage reasoning
• Human        — explicit operator review and sign-off</pre>
              <div class="docs-callout">
                These three verification sources are kept strictly separate and are never blurred in reporting or dashboards.
              </div>
            </div>

            <!-- eBPF/XDP Rule Lifecycle -->
            <div v-if="currentDoc === 'enforcement'" class="doc-page active">
              <div class="docs-breadcrumb">Kelan Pro → eBPF/XDP Rule Lifecycle</div>
              <h1 class="docs-h1">Kelan Pro Enforcement Layer</h1>
              <p class="docs-p">
                Kelan Pro ships a reviewed, signed library of kernel-level eBPF/XDP rules governed by four controls:
              </p>
              <pre class="docs-code">1. Simulation-first validation before promotion
2. Human-approved promotion (no silent auto-enforcement)
3. Operational kill switch for immediate disable/rollback
4. Audit log covering rule load, simulation, approval, and changes</pre>
              <div class="docs-callout">
                <strong>Validation status:</strong> Kelan Pro enforcement is validated in software today. Real kernel-hardware validation is in progress, and no unverified kernel packet-drop benchmarks are claimed.
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ── ENTERPRISE ACCESS ────────────────────────────────────────────── -->
      <div v-else-if="currentView === 'enterprise'" class="docs-content">
        <div class="docs-back" @click="showDocsPaths">← Back to overview</div>
        <div class="enterprise-promo">
          <div class="docs-path-icon" style="font-size:48px;margin-bottom:24px;justify-content:center;">◆</div>
          <h2 style="font-size:32px;font-weight:900;color:var(--text-heading);margin-bottom:16px;">
            Request Commercial Access
          </h2>
          <p style="color:var(--text-muted);font-size:16px;line-height:1.7;margin-bottom:40px;">
            Kelan Enterprise is closed-source, commercially licensed software deployed on-premise on your own hardware. Reach out to discuss your environment, governance requirements, and a scoped evaluation.
          </p>
          <a href="mailto:kelansecurity@gmail.com?subject=Kelan Enterprise access inquiry"
             class="price-btn price-btn-primary"
             style="display:inline-block;max-width:300px;padding:14px 32px;font-size:14px;">
            Email kelansecurity@gmail.com →
          </a>
          <p style="color:var(--text-muted);font-size:13px;margin-top:20px;">
            Or <a @click="viewPricing" style="color:var(--green-primary);cursor:pointer;">review licensing tiers</a>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import SectionBadge from '@/components/ui/SectionBadge.vue'

const currentView = ref('paths')
const currentDoc = ref('overview')

const showDocsSection = (section: string) => {
  currentView.value = section
  if (section === 'deployment') currentDoc.value = 'overview'
  if (section === 'architecture') currentDoc.value = 'scanning'
  window.scrollTo({ top: document.getElementById('docs')?.offsetTop, behavior: 'smooth' })
}

const showDocsPaths = () => {
  currentView.value = 'paths'
}

const switchDoc = (id: string) => {
  currentDoc.value = id
}

const viewPricing = () => {
  showDocsPaths()
  setTimeout(() => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
  }, 100)
}

onMounted(() => {
  if (window.location.hash === '#docs') {
    setTimeout(() => document.getElementById('docs')?.scrollIntoView(), 100)
  }
})
</script>

<style scoped>
.docs-section { 
  padding: 80px 0; 
  background: transparent; 
}

.docs-paths {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto;
}

.docs-path-card {
  padding: 40px 32px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  height: 100%;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  border-radius: 12px;
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
}

.docs-path-card:hover {
  transform: translateY(-5px);
  border-color: rgba(var(--accent-rgb), 0.25);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4), 0 0 20px rgba(var(--accent-rgb), 0.05);
}

.docs-path-icon {
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  color: var(--green-primary);
}

.docs-path-svg {
  filter: drop-shadow(0 0 8px rgba(var(--accent-rgb), 0.25));
}

.docs-path-tier {
  font-family: monospace;
  font-size: 10px;
  letter-spacing: 0.15em;
  color: var(--green-primary);
  margin-bottom: 8px;
}
.docs-path-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-heading);
  margin-bottom: 12px;
  line-height: 1.3;
}
.docs-path-desc {
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.6;
  margin-bottom: 24px;
}
.docs-path-features {
  margin-top: auto;
  margin-bottom: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-top: 1px solid var(--border-card);
  padding-top: 20px;
}
.docs-path-feat {
  font-size: 11.5px;
  color: var(--text-muted);
  font-family: var(--font-mono);
  display: flex;
  align-items: center;
  gap: 8px;
  line-height: 1.4;
  text-align: left;
}
.docs-path-feat-tick {
  color: var(--green-primary);
  font-weight: bold;
}
.docs-path-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 24px;
}
.docs-tag {
  font-family: var(--font-mono);
  font-size: 10px;
  padding: 4px 10px;
  background: var(--bg-card-hover);
  border: 1px solid var(--border-card);
  border-radius: 4px;
  color: var(--text-secondary);
}
.docs-path-cta {
  font-family: monospace;
  font-size: 13px;
  color: var(--green-primary);
}

.docs-content { max-width: 1100px; margin: 0 auto; }
.docs-back {
  font-family: monospace;
  font-size: 12px;
  color: var(--green-primary);
  cursor: pointer;
  padding: 16px 0;
  border-bottom: 1px solid rgba(var(--accent-rgb),0.1);
  margin-bottom: 32px;
}

.docs-layout {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 48px;
}
.docs-nav { position: sticky; top: 100px; height: fit-content; }
.docs-nav-group {
  font-family: monospace;
  font-size: 10px;
  color: rgba(var(--accent-rgb),0.4);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin: 24px 0 12px;
}
.docs-nav-item {
  display: block;
  font-size: 13px;
  color: var(--text-muted);
  cursor: pointer;
  padding: 6px 0 6px 12px;
  border-left: 2px solid transparent;
  transition: all 0.15s;
}
.docs-nav-item:hover { color: var(--text-heading); }
.docs-nav-item.active { color: var(--green-primary); border-left-color: var(--green-primary); padding-left: 16px; }

.docs-body { min-width: 0; padding-bottom: 100px; }
.docs-breadcrumb {
  font-family: monospace;
  font-size: 11px;
  color: var(--text-muted);
  margin-bottom: 16px;
}
.docs-h1 {
  font-size: 40px;
  font-weight: 900;
  color: var(--text-heading);
  margin-bottom: 20px;
  line-height: 1.1;
}
.docs-h3 {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-heading);
  margin: 32px 0 12px;
  padding-left: 12px;
  border-left: 2px solid var(--green-primary);
}
.docs-p {
  color: var(--text-muted);
  font-size: 15px;
  line-height: 1.7;
  margin-bottom: 24px;
}
.docs-code {
  background: var(--bg-code);
  border: 1px solid rgba(var(--accent-rgb),0.12);
  padding: 20px 24px;
  font-family: monospace;
  font-size: 12px;
  color: var(--text-code);
  overflow-x: auto;
  line-height: 1.8;
  margin-bottom: 24px;
  white-space: pre;
}
.docs-callout {
  background: rgba(var(--accent-rgb),0.03);
  border-left: 2px solid rgba(var(--accent-rgb),0.3);
  padding: 16px 20px;
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.6;
  margin: 24px 0;
}

.enterprise-promo {
  max-width: 700px;
  margin: 0 auto;
  padding: 80px 24px;
  text-align: center;
}

.price-btn-primary {
  background: var(--green-primary);
  color: var(--text-on-accent);
  font-family: monospace;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  padding: 14px 32px;
  transition: all 0.2s;
}
.price-btn-primary:hover { background: var(--accent-hover); transform: translateY(-1px); }

@media (max-width: 1024px) {
  .docs-paths { grid-template-columns: 1fr; }
  .docs-layout { grid-template-columns: 1fr; }
  .docs-nav { position: static; display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 32px; border-bottom: 1px solid rgba(var(--accent-rgb),0.1); padding-bottom: 20px; }
  .docs-nav-group { display: none; }
  .docs-nav-item { border: 1px solid rgba(var(--accent-rgb),0.2); padding: 6px 12px; border-left: 1px solid rgba(var(--accent-rgb),0.2); }
}
</style>
