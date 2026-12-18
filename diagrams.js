/**
 * Minimal Editorial Architectural Diagrams (Inline SVG)
 * -----------------------------------------------------
 * Theme-adaptive vector figures representing each paper's core mechanism
 * plus a refined geometric hero monogram emblem.
 */

window.SITE_DIAGRAMS = {
  heroEmblem(monogram = "YL") {
    return `
      <svg class="emblem-svg" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Geometric trajectory emblem">
        <defs>
          <linearGradient id="emblemFade" x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.16" />
            <stop offset="100%" stop-color="var(--teal)" stop-opacity="0.06" />
          </linearGradient>
        </defs>
        <rect x="8" y="8" width="204" height="204" rx="18" fill="url(#emblemFade)" stroke="var(--border)" stroke-width="1"/>
        <!-- Subtle coordinate grid -->
        <g stroke="var(--border)" stroke-width="0.75" opacity="0.7">
          <line x1="55" y1="20" x2="55" y2="200"/>
          <line x1="110" y1="20" x2="110" y2="200"/>
          <line x1="165" y1="20" x2="165" y2="200"/>
          <line x1="20" y1="55" x2="200" y2="55"/>
          <line x1="20" y1="110" x2="200" y2="110"/>
          <line x1="20" y1="165" x2="200" y2="165"/>
        </g>
        <!-- Flow-matching trajectory curves -->
        <path d="M 32 168 C 68 156, 86 82, 134 68 C 158 61, 174 58, 188 44" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" opacity="0.75"/>
        <path d="M 32 184 C 78 164, 98 112, 146 92 C 166 84, 178 78, 190 66" stroke="var(--teal)" stroke-width="1.2" stroke-dasharray="3 4" stroke-linecap="round" opacity="0.65"/>
        <path d="M 32 148 C 64 132, 78 68, 126 52 C 148 44, 168 42, 184 34" stroke="var(--ink-muted)" stroke-width="0.9" stroke-dasharray="2 4" opacity="0.45"/>
        <!-- Trajectory nodes -->
        <circle cx="32" cy="168" r="3.2" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
        <circle cx="92" cy="108" r="3" fill="var(--accent)" opacity="0.45"/>
        <circle cx="134" cy="68" r="3.4" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>
        <circle cx="188" cy="44" r="4" fill="var(--accent)"/>
        <!-- Architectural center frame -->
        <circle cx="110" cy="110" r="44" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1"/>
        <circle cx="110" cy="110" r="38" fill="none" stroke="var(--accent)" stroke-width="0.75" stroke-dasharray="2 3" opacity="0.5"/>
        <text x="110" y="121" text-anchor="middle" font-family="var(--font-serif)" font-size="34" font-weight="500" letter-spacing="0.06em" fill="var(--ink)">${monogram}</text>
        <!-- Corner ticks -->
        <text x="24" y="34" font-family="var(--font-mono)" font-size="8.5" fill="var(--ink-faint)">SJTU · SCALELAB</text>
        <text x="196" y="196" text-anchor="end" font-family="var(--font-mono)" font-size="8.5" fill="var(--ink-faint)">VLA · WAM · RL</text>
      </svg>
    `;
  },

  paper(key) {
    const svgs = {
      hmh: `
        <svg viewBox="0 0 260 156" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HMH schematic">
          <rect x="0.5" y="0.5" width="259" height="155" rx="10" fill="var(--figure-bg)" stroke="var(--border)"/>
          <text x="14" y="21" font-family="var(--font-mono)" font-size="8.5" fill="var(--ink-faint)" letter-spacing="0.06em">HMH · VIDEO TO HUMANOID</text>
          <!-- Stage 1: A4R -->
          <rect x="14" y="38" width="68" height="58" rx="6" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="48" y="55" text-anchor="middle" font-family="var(--font-mono)" font-size="8.2" font-weight="600" fill="var(--teal)">A4R</text>
          <text x="48" y="70" text-anchor="middle" font-family="var(--font-sans)" font-size="8" fill="var(--ink-muted)">Agent 4D</text>
          <text x="48" y="83" text-anchor="middle" font-family="var(--font-sans)" font-size="8" fill="var(--ink-muted)">Recon</text>
          <!-- Arrow 1->2 -->
          <line x1="82" y1="67" x2="95" y2="67" stroke="var(--teal)" stroke-width="1.3"/>
          <polygon points="97,67 92,64 92,70" fill="var(--teal)"/>
          <!-- Stage 2: CWBR -->
          <rect x="97" y="38" width="68" height="58" rx="6" fill="var(--surface)" stroke="var(--teal)"/>
          <text x="131" y="55" text-anchor="middle" font-family="var(--font-mono)" font-size="8.2" font-weight="600" fill="var(--ink)">CWBR</text>
          <text x="131" y="70" text-anchor="middle" font-family="var(--font-sans)" font-size="8" fill="var(--ink-muted)">Contact</text>
          <text x="131" y="83" text-anchor="middle" font-family="var(--font-sans)" font-size="8" fill="var(--ink-muted)">Retarget</text>
          <!-- Arrow 2->3 -->
          <line x1="165" y1="67" x2="178" y2="67" stroke="var(--accent)" stroke-width="1.3"/>
          <polygon points="180,67 175,64 175,70" fill="var(--accent)"/>
          <!-- Stage 3: DWMC -->
          <rect x="180" y="38" width="66" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)"/>
          <text x="213" y="55" text-anchor="middle" font-family="var(--font-mono)" font-size="8.2" font-weight="600" fill="var(--accent)">DWMC</text>
          <text x="213" y="70" text-anchor="middle" font-family="var(--font-sans)" font-size="8" fill="var(--ink)">Diff. World</text>
          <text x="213" y="83" text-anchor="middle" font-family="var(--font-sans)" font-size="8" fill="var(--ink)">Control</text>
          <!-- Bottom summary bar -->
          <rect x="14" y="112" width="232" height="26" rx="5" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="130" y="128" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" fill="var(--accent)">Human → Meta-Human → Humanoid (76.7%)</text>
        </svg>
      `,

      dsal: `
        <svg viewBox="0 0 260 156" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DSAL schematic">
          <rect x="0.5" y="0.5" width="259" height="155" rx="10" fill="var(--figure-bg)" stroke="var(--border)"/>
          <text x="14" y="21" font-family="var(--font-mono)" font-size="8.5" fill="var(--ink-faint)" letter-spacing="0.06em">DSAL · ODE SUPERVISION</text>
          <!-- Continuous ODE plot box -->
          <rect x="14" y="34" width="132" height="104" rx="6" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="24" y="50" font-family="var(--font-mono)" font-size="7.6" fill="var(--teal)" font-weight="600">ANALYTIC ODE a(t)</text>
          <!-- Axes -->
          <line x1="26" y1="118" x2="136" y2="118" stroke="var(--border-strong)" stroke-width="1"/>
          <line x1="26" y1="60" x2="26" y2="118" stroke="var(--border-strong)" stroke-width="1"/>
          <!-- Smooth continuous trajectory -->
          <path d="M 28 110 C 52 106, 66 68, 92 74 C 110 78, 120 96, 134 66" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round"/>
          <!-- Arbitrary query points -->
          <circle cx="48" cy="99" r="3" fill="var(--surface)" stroke="var(--teal)" stroke-width="1.4"/>
          <circle cx="74" cy="76" r="3" fill="var(--surface)" stroke="var(--teal)" stroke-width="1.4"/>
          <circle cx="104" cy="81" r="3" fill="var(--surface)" stroke="var(--teal)" stroke-width="1.4"/>
          <circle cx="128" cy="75" r="3" fill="var(--accent)"/>
          <text x="81" y="131" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink-muted)">arbitrary query t_i</text>
          <!-- Parallel batched forward output -->
          <path d="M 146 86 L 166 86" stroke="var(--accent)" stroke-width="1.4"/>
          <polygon points="168,86 163,83 163,89" fill="var(--accent)"/>
          <rect x="170" y="42" width="76" height="88" rx="6" fill="var(--accent-soft)" stroke="var(--accent)"/>
          <text x="208" y="61" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" font-weight="600" fill="var(--accent)">1-PASS</text>
          <text x="208" y="74" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" font-weight="600" fill="var(--accent)">PARALLEL</text>
          <rect x="180" y="84" width="56" height="14" rx="3" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="208" y="94" text-anchor="middle" font-family="var(--font-mono)" font-size="7.2" fill="var(--ink)">a(t_1..t_k)</text>
          <text x="208" y="116" text-anchor="middle" font-family="var(--font-mono)" font-size="7.4" fill="var(--teal)" font-weight="600">8.9–12.6× Speed</text>
        </svg>
      `,

      "dfm-wam": `
        <svg viewBox="0 0 260 156" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DFM-WAM schematic">
          <rect x="0.5" y="0.5" width="259" height="155" rx="10" fill="var(--figure-bg)" stroke="var(--border)"/>
          <text x="14" y="21" font-family="var(--font-mono)" font-size="8.5" fill="var(--ink-faint)" letter-spacing="0.06em">DFM-WAM · 2.3B</text>
          <!-- Video Expert Box -->
          <rect x="16" y="34" width="102" height="44" rx="6" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1"/>
          <text x="26" y="52" font-family="var(--font-mono)" font-size="8" fill="var(--accent)" font-weight="600">VIDEO EXPERT</text>
          <text x="26" y="66" font-family="var(--font-sans)" font-size="9" fill="var(--ink-muted)">1.7B Discrete Flow</text>
          <!-- Action Expert Box -->
          <rect x="16" y="88" width="102" height="44" rx="6" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1"/>
          <text x="26" y="106" font-family="var(--font-mono)" font-size="8" fill="var(--teal)" font-weight="600">ACTION EXPERT</text>
          <text x="26" y="120" font-family="var(--font-sans)" font-size="9" fill="var(--ink-muted)">0.6B Discrete Flow</text>
          <!-- Bidirectional coupling -->
          <line x1="67" y1="78" x2="67" y2="88" stroke="var(--ink-faint)" stroke-width="1.2" stroke-dasharray="2 2"/>
          <!-- Joint flow arrows to PPO -->
          <path d="M 118 56 C 142 56, 142 82, 162 82" stroke="var(--accent)" stroke-width="1.4"/>
          <path d="M 118 110 C 142 110, 142 82, 162 82" stroke="var(--teal)" stroke-width="1.4"/>
          <circle cx="164" cy="82" r="3" fill="var(--accent)"/>
          <!-- Online PPO Box -->
          <rect x="170" y="50" width="74" height="64" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1"/>
          <text x="207" y="71" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="var(--accent)">ONLINE PPO</text>
          <text x="207" y="86" text-anchor="middle" font-family="var(--font-sans)" font-size="8.5" fill="var(--ink)">Path Ratio</text>
          <text x="207" y="100" text-anchor="middle" font-family="var(--font-mono)" font-size="7.5" fill="var(--ink-muted)">R_vis + R_task</text>
          <!-- Return loop -->
          <path d="M 207 114 L 207 140 L 67 140 L 67 134" stroke="var(--accent)" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"/>
        </svg>
      `,

      "mm-act": `
        <svg viewBox="0 0 260 156" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MM-ACT schematic">
          <rect x="0.5" y="0.5" width="259" height="155" rx="10" fill="var(--figure-bg)" stroke="var(--border)"/>
          <text x="14" y="21" font-family="var(--font-mono)" font-size="8.5" fill="var(--ink-faint)" letter-spacing="0.06em">MM-ACT · CVPR 2026</text>
          <!-- Shared Token Space Lattice -->
          <rect x="16" y="34" width="112" height="104" rx="7" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="26" y="50" font-family="var(--font-mono)" font-size="7.8" fill="var(--ink-muted)">SHARED TOKEN SPACE</text>
          <!-- Row 1: Text tokens -->
          <rect x="26" y="60" width="16" height="14" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="0.9"/>
          <rect x="46" y="60" width="16" height="14" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="0.9"/>
          <rect x="66" y="60" width="16" height="14" rx="3" fill="var(--surface)" stroke="var(--accent)" stroke-dasharray="2 2"/>
          <text x="90" y="70" font-family="var(--font-mono)" font-size="7.5" fill="var(--ink-muted)">Text</text>
          <!-- Row 2: Image tokens -->
          <rect x="26" y="84" width="16" height="14" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="0.9"/>
          <rect x="46" y="84" width="16" height="14" rx="3" fill="var(--surface)" stroke="var(--teal)" stroke-dasharray="2 2"/>
          <rect x="66" y="84" width="16" height="14" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="0.9"/>
          <text x="90" y="94" font-family="var(--font-mono)" font-size="7.5" fill="var(--ink-muted)">Img</text>
          <!-- Row 3: Action tokens -->
          <rect x="26" y="108" width="16" height="14" rx="3" fill="var(--accent)" opacity="0.85"/>
          <rect x="46" y="108" width="16" height="14" rx="3" fill="var(--accent)" opacity="0.85"/>
          <rect x="66" y="108" width="16" height="14" rx="3" fill="var(--accent)" opacity="0.85"/>
          <text x="90" y="118" font-family="var(--font-mono)" font-size="7.5" fill="var(--ink)">Act</text>
          <!-- Parallel decode outputs -->
          <path d="M 128 76 L 154 60" stroke="var(--teal)" stroke-width="1.3"/>
          <path d="M 128 115 L 154 115" stroke="var(--accent)" stroke-width="1.5"/>
          <rect x="156" y="38" width="88" height="42" rx="6" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="166" y="55" font-family="var(--font-mono)" font-size="7.2" fill="var(--teal)" font-weight="600">RE-MASK PARALLEL</text>
          <text x="166" y="69" font-family="var(--font-sans)" font-size="8.5" fill="var(--ink-muted)">Plan + Future Img</text>
          <rect x="156" y="94" width="88" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent)"/>
          <text x="166" y="111" font-family="var(--font-mono)" font-size="7.8" fill="var(--accent)" font-weight="600">1-STEP PARALLEL</text>
          <text x="166" y="125" font-family="var(--font-sans)" font-size="8.5" fill="var(--ink)">Real-Time Actions</text>
        </svg>
      `,

      "dvla-rl": `
        <svg viewBox="0 0 260 156" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="dVLA-RL schematic">
          <rect x="0.5" y="0.5" width="259" height="155" rx="10" fill="var(--figure-bg)" stroke="var(--border)"/>
          <text x="14" y="21" font-family="var(--font-mono)" font-size="8.5" fill="var(--ink-faint)" letter-spacing="0.06em">dVLA-RL · DENOISING MDP</text>
          <!-- Denoising MDP chain -->
          <line x1="38" y1="78" x2="218" y2="78" stroke="var(--border-strong)" stroke-width="1.4"/>
          <circle cx="38" cy="78" r="14" fill="var(--surface)" stroke="var(--ink-faint)" stroke-dasharray="3 2"/>
          <text x="38" y="81" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--ink-muted)">x_T</text>
          <circle cx="98" cy="78" r="14" fill="var(--surface)" stroke="var(--teal)" stroke-width="1.2"/>
          <text x="98" y="81" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--ink)">x_t</text>
          <circle cx="158" cy="78" r="14" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.3"/>
          <text x="158" y="81" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--ink)">x_1</text>
          <circle cx="218" cy="78" r="15" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="218" y="81" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="var(--accent)">a_0</text>
          <!-- Transition arcs -->
          <path d="M 52 62 Q 68 44, 84 62" stroke="var(--teal)" stroke-width="1.2" fill="none"/>
          <path d="M 112 62 Q 128 44, 144 62" stroke="var(--accent)" stroke-width="1.2" fill="none"/>
          <path d="M 172 62 Q 188 44, 203 62" stroke="var(--accent)" stroke-width="1.4" fill="none"/>
          <text x="130" y="45" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--ink-muted)">Π p(x_{t-1} | x_t)</text>
          <!-- Reward & RL feedback bar -->
          <rect x="26" y="112" width="208" height="26" rx="5" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="130" y="128" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--accent)">Trajectory RL + Adaptive Step Schedule</text>
          <path d="M 218 93 L 218 112" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="2 2"/>
        </svg>
      `,

      qvgm: `
        <svg viewBox="0 0 260 156" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Q-VGM schematic">
          <rect x="0.5" y="0.5" width="259" height="155" rx="10" fill="var(--figure-bg)" stroke="var(--border)"/>
          <text x="14" y="21" font-family="var(--font-mono)" font-size="8.5" fill="var(--ink-faint)" letter-spacing="0.06em">Q-VGM · VALUE-GRADIENT FLOW</text>
          <!-- Vector field contour rings -->
          <ellipse cx="194" cy="70" rx="44" ry="30" stroke="var(--accent)" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.45"/>
          <ellipse cx="194" cy="70" rx="26" ry="18" stroke="var(--accent)" stroke-width="1" opacity="0.65"/>
          <circle cx="194" cy="70" r="6" fill="var(--accent)" opacity="0.22"/>
          <text x="194" y="73" text-anchor="middle" font-family="var(--font-mono)" font-size="8" font-weight="600" fill="var(--accent)">Q*</text>
          <!-- Base flow trajectory (dashed) -->
          <path d="M 26 118 Q 84 114, 146 112" stroke="var(--ink-faint)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="78" y="130" font-family="var(--font-mono)" font-size="7.5" fill="var(--ink-faint)">base v_θ</text>
          <!-- Q-guided deflected trajectory -->
          <path d="M 26 118 C 72 108, 122 86, 184 72" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round"/>
          <!-- Value gradient arrows nudging upward -->
          <line x1="76" y1="110" x2="76" y2="92" stroke="var(--teal)" stroke-width="1.4"/>
          <polygon points="76,88 73,94 79,94" fill="var(--teal)"/>
          <line x1="120" y1="98" x2="120" y2="78" stroke="var(--teal)" stroke-width="1.4"/>
          <polygon points="120,74 117,80 123,80" fill="var(--teal)"/>
          <text x="112" y="64" font-family="var(--font-mono)" font-size="8.2" font-weight="600" fill="var(--teal)">+∇_A Q</text>
          <!-- Label chip -->
          <rect x="16" y="34" width="112" height="24" rx="5" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="72" y="49" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" fill="var(--ink)">Residual Velocity Target</text>
        </svg>
      `,

      hivla: `
        <svg viewBox="0 0 260 156" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HiVLA schematic">
          <rect x="0.5" y="0.5" width="259" height="155" rx="10" fill="var(--figure-bg)" stroke="var(--border)"/>
          <text x="14" y="21" font-family="var(--font-mono)" font-size="8.5" fill="var(--ink-faint)" letter-spacing="0.06em">HiVLA · HIERARCHICAL</text>
          <!-- High-level Frozen VLM -->
          <rect x="16" y="32" width="228" height="38" rx="6" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="26" y="48" font-family="var(--font-mono)" font-size="8" font-weight="600" fill="var(--teal)">HIGH-LEVEL · FROZEN VLM</text>
          <text x="26" y="61" font-family="var(--font-sans)" font-size="8.5" fill="var(--ink-muted)">Subtask Plan + Visual Grounding BBox</text>
          <!-- Grounding bbox icon -->
          <rect x="206" y="40" width="28" height="22" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-dasharray="3 2"/>
          <circle cx="220" cy="51" r="3" fill="var(--accent)"/>
          <!-- Down arrows -->
          <line x1="76" y1="70" x2="76" y2="88" stroke="var(--ink-faint)" stroke-width="1.2"/>
          <line x1="130" y1="70" x2="130" y2="88" stroke="var(--accent)" stroke-width="1.3"/>
          <line x1="184" y1="70" x2="184" y2="88" stroke="var(--teal)" stroke-width="1.2"/>
          <!-- Low-level DiT with cascaded cross-attn -->
          <rect x="16" y="90" width="228" height="50" rx="6" fill="var(--accent-soft)" stroke="var(--accent)"/>
          <text x="26" y="106" font-family="var(--font-mono)" font-size="8" font-weight="600" fill="var(--accent)">LOW-LEVEL · FLOW-MATCHING DiT</text>
          <rect x="26" y="114" width="60" height="18" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="56" y="126" text-anchor="middle" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink)">Global</text>
          <rect x="96" y="114" width="68" height="18" rx="4" fill="var(--surface)" stroke="var(--accent)"/>
          <text x="130" y="126" text-anchor="middle" font-family="var(--font-mono)" font-size="7.4" fill="var(--accent)">Obj Crop</text>
          <rect x="174" y="114" width="60" height="18" rx="4" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="204" y="126" text-anchor="middle" font-family="var(--font-mono)" font-size="7.4" fill="var(--ink)">Skill</text>
        </svg>
      `,

      adamoe: `
        <svg viewBox="0 0 260 156" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AdaMoE-VLA schematic">
          <rect x="0.5" y="0.5" width="259" height="155" rx="10" fill="var(--figure-bg)" stroke="var(--border)"/>
          <text x="14" y="21" font-family="var(--font-mono)" font-size="8.5" fill="var(--ink-faint)" letter-spacing="0.06em">AdaMoE · DECOUPLED MoE</text>
          <!-- Router & Scale Adapter -->
          <rect x="16" y="38" width="76" height="34" rx="6" fill="var(--surface)" stroke="var(--teal)"/>
          <text x="54" y="53" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" font-weight="600" fill="var(--teal)">ROUTER</text>
          <text x="54" y="65" text-anchor="middle" font-family="var(--font-sans)" font-size="7.8" fill="var(--ink-muted)">Selection</text>
          <rect x="16" y="88" width="76" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)"/>
          <text x="54" y="103" text-anchor="middle" font-family="var(--font-mono)" font-size="7.8" font-weight="600" fill="var(--accent)">ADAPTER</text>
          <text x="54" y="115" text-anchor="middle" font-family="var(--font-sans)" font-size="7.8" fill="var(--ink)">Weighting</text>
          <!-- Decoupled lines -->
          <path d="M 92 55 L 136 46" stroke="var(--teal)" stroke-width="1.2"/>
          <path d="M 92 55 L 136 78" stroke="var(--teal)" stroke-width="1.2"/>
          <path d="M 92 105 L 136 78" stroke="var(--accent)" stroke-width="1.3"/>
          <path d="M 92 105 L 136 110" stroke="var(--accent)" stroke-width="1.3"/>
          <!-- Action Experts -->
          <rect x="138" y="34" width="54" height="24" rx="5" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="165" y="49" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--ink)">Expert 1</text>
          <rect x="138" y="66" width="54" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent)"/>
          <text x="165" y="81" text-anchor="middle" font-family="var(--font-mono)" font-size="8" font-weight="600" fill="var(--accent)">Expert 2</text>
          <rect x="138" y="98" width="54" height="24" rx="5" fill="var(--surface)" stroke="var(--teal)"/>
          <text x="165" y="113" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--ink)">Expert k</text>
          <!-- Summation node -->
          <path d="M 192 46 L 222 78" stroke="var(--ink-faint)" stroke-width="1.1"/>
          <path d="M 192 78 L 222 78" stroke="var(--accent)" stroke-width="1.5"/>
          <path d="M 192 110 L 222 78" stroke="var(--teal)" stroke-width="1.3"/>
          <circle cx="228" cy="78" r="14" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="228" y="82" text-anchor="middle" font-family="var(--font-serif)" font-size="15" fill="var(--ink)">Σ</text>
        </svg>
      `,
    };
    return svgs[key] || "";
  },
};
