<template>
  <!-- PRICING SECTION -->
  <section id="pricing" class="pricing-section">
    <div class="container">
      <div class="text-center">
        <h2 class="section-title">
          Commercial licensing.<br>
          <span style="color:var(--green-primary);">Deployed on your hardware.</span>
        </h2>
        <p class="section-sub">
          Kelan Enterprise is closed-source, commercially licensed software for organizations that
          require on-premise control, local-model triage, and explicit verification provenance.
        </p>
      </div>

      <div class="pricing-grid">
        <!-- STARTUP -->
        <div class="price-card glass-panel">
          <div class="price-tier-label">STARTUP</div>
          <div class="price-amount">Custom</div>
          <div class="price-inr">Commercial license</div>
          <div class="price-desc">
            On-premise deployment for growing security teams that need reachability-aware scanning
            and local-model triage without sending code to a vendor cloud.
          </div>
          <div class="price-features">
            <div class="price-feat">● On-premise self-hosted deployment</div>
            <div class="price-feat">● Reachability-aware scanning</div>
            <div class="price-feat">● Synced intelligence store (9 sources)</div>
            <div class="price-feat">● Model-agnostic local-model triage</div>
            <div class="price-feat">● Explicit verification provenance</div>
            <div class="price-feat">● Email support</div>
          </div>
          <a href="mailto:kelansecurity@gmail.com?subject=Startup plan inquiry"
             class="price-btn price-btn-outline">
            Request access →
          </a>
        </div>

        <!-- ENTERPRISE — featured -->
        <div class="price-card glass-panel price-card-featured">
          <div class="price-featured-badge">ENTERPRISE</div>
          <div class="price-tier-label" style="color:var(--green-primary);">ENTERPRISE + PRO</div>
          <div class="price-amount">Custom</div>
          <div class="price-inr">Annual license</div>
          <div class="price-desc">
            Full platform for regulated and fintech teams, including Kelan Pro's reviewed, signed
            eBPF/XDP rule library with simulation-first approval, kill switch, and audit log.
          </div>
          <div class="price-features">
            <div class="price-feat" style="color:var(--green-primary);">● Everything in Startup</div>
            <div class="price-feat" style="color:var(--green-primary);">● Kelan Pro signed eBPF/XDP rule library</div>
            <div class="price-feat" style="color:var(--green-primary);">● Simulation-first, human-approved promotion</div>
            <div class="price-feat" style="color:var(--green-primary);">● Kill switch &amp; audit logging</div>
            <div class="price-feat" style="color:var(--green-primary);">● Air-gapped deployment support</div>
            <div class="price-feat" style="color:var(--green-primary);">● Direct engineering onboarding</div>
          </div>
          <a href="mailto:kelansecurity@gmail.com?subject=Enterprise plan inquiry"
             class="price-btn price-btn-primary">
             Contact sales →
          </a>
        </div>

        <!-- DEFENSE -->
        <div class="price-card glass-panel">
          <div class="price-tier-label">REGULATED &amp; DEFENSE</div>
          <div class="price-amount">Custom</div>
          <div class="price-inr">Dedicated agreement</div>
          <div class="price-desc">
            Tailored on-premise and isolated-network deployments with formal review workflows,
            custom procurement terms, and direct support.
          </div>
          <div class="price-features">
            <div class="price-feat">● Full air-gapped operation</div>
            <div class="price-feat">● Hardware-isolated local inference</div>
            <div class="price-feat">● Custom governance &amp; audit requirements</div>
            <div class="price-feat">● Dedicated deployment engineering</div>
            <div class="price-feat">● Procurement &amp; licensing support</div>
          </div>
          <a href="mailto:kelansecurity@gmail.com?subject=Defense deployment inquiry"
             class="price-btn price-btn-outline">
            Talk to us →
          </a>
        </div>
      </div>

      <!-- Pilot offer -->
      <div class="pilot-strip glass-panel">
        <div>
          <div class="pilot-title">Evaluating Kelan for your organization?</div>
          <div class="pilot-sub">Contact us to scope an on-premise pilot deployment on your own hardware.</div>
        </div>
        <a href="mailto:kelansecurity@gmail.com?subject=On-premise pilot inquiry" class="price-btn price-btn-primary">
          Request pilot →
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pricing-section {
  padding: 120px 0;
  background: transparent;
  position: relative;
}

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  max-width: 1300px;
  margin: 0 auto;
}

.price-card {
  padding: 48px 32px;
  display: flex;
  flex-direction: column;
}

.price-card-featured {
  border: 1px solid var(--green-bright);
  box-shadow: var(--glow-md), var(--glass-shadow);
}

.price-featured-badge {
  position: absolute;
  top: -13px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--green-primary);
  color: var(--text-on-accent);
  font-family: monospace;
  font-size: 10px;
  font-weight: 700;
  padding: 3px 12px;
  letter-spacing: 0.1em;
  white-space: nowrap;
}

.price-tier-label {
  font-family: monospace;
  font-size: 11px;
  color: var(--text-muted);
  letter-spacing: 0.15em;
  margin-bottom: 16px;
}

.price-amount {
  font-size: 48px;
  font-weight: 900;
  color: var(--text-heading);
  line-height: 1;
  margin-bottom: 4px;
}

.price-inr {
  font-family: monospace;
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 24px;
}

.price-desc {
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.6;
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(var(--accent-rgb),0.1);
  flex-grow: 1;
}

.price-features {
  margin-bottom: 32px;
}

.price-feat {
  font-size: 13px;
  color: var(--text-muted);
  line-height: 2.2;
}

.price-btn {
  display: block;
  text-align: center;
  padding: 14px 16px;
  font-family: monospace;
  font-size: 13px;
  text-decoration: none;
  letter-spacing: 0.05em;
  transition: all 0.2s;
}

.price-btn-outline {
  border: 1px solid rgba(var(--accent-rgb),0.35);
  color: var(--green-primary);
  background: transparent;
}

.price-btn-outline:hover {
  background: rgba(var(--accent-rgb),0.08);
  border-color: var(--green-primary);
}

.price-btn-primary {
  background: var(--green-primary);
  color: var(--text-on-accent);
  font-weight: 700;
}

.price-btn-primary:hover {
  background: var(--accent-hover);
  transform: translateY(-1px);
}

.pilot-strip {
  max-width: 1300px;
  margin: 48px auto 0;
  padding: 32px 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.pilot-title { font-size: 18px; font-weight: 700; color: var(--text-heading); margin-bottom: 4px; }
.pilot-sub { font-size: 14px; color: var(--text-muted); }

@media (max-width: 1024px) {
  .pricing-grid { grid-template-columns: repeat(2, 1fr); }
  .pilot-strip { flex-direction: column; text-align: center; }
}

@media (max-width: 640px) {
  .pricing-grid { grid-template-columns: 1fr; }
}
</style>
