/**
 * Refined editorial technical SVG illustrations for Bhuwan's three specialties.
 * Styled exclusively with semantic theme tokens so light and dark modes stay crisp.
 */

export function FrontendArtwork() {
  return (
    <svg
      viewBox="0 0 300 164"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Subtle architectural canvas card */}
      <rect x="14" y="12" width="272" height="140" rx="14" className="fill-muted/55" />

      {/* Back UI layer (depth card) */}
      <rect
        x="48"
        y="22"
        width="206"
        height="112"
        rx="10"
        className="fill-muted/70 stroke-border"
        strokeWidth="1.2"
      />

      {/* Main interactive viewport */}
      <rect
        x="32"
        y="30"
        width="206"
        height="112"
        rx="11"
        className="fill-card stroke-brand/85"
        strokeWidth="1.5"
      />
      <path d="M32 50H238" className="stroke-border" strokeWidth="1.2" />
      <circle cx="46" cy="40" r="2.6" className="fill-primary" />
      <circle cx="56" cy="40" r="2.6" className="fill-muted-foreground/40" />
      <circle cx="66" cy="40" r="2.6" className="fill-muted-foreground/25" />
      <rect x="92" y="36" width="90" height="8" rx="4" className="fill-muted" />

      {/* Left navigation rail */}
      <rect
        x="44"
        y="61"
        width="44"
        height="68"
        rx="6"
        className="fill-background stroke-border"
        strokeWidth="1.1"
      />
      <path
        d="M52 74H78M52 84H72M52 94H76M52 104H68"
        className="stroke-muted-foreground/55"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Featured hero block inside UI */}
      <rect
        x="98"
        y="61"
        width="126"
        height="36"
        rx="7"
        className="fill-background stroke-border"
        strokeWidth="1.1"
      />
      <path d="M108 74H162" className="stroke-brand" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M108 84H148"
        className="stroke-muted-foreground/50"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect x="180" y="72" width="34" height="14" rx="7" className="fill-primary" />

      {/* Component metric tiles */}
      <rect
        x="98"
        y="105"
        width="59"
        height="24"
        rx="6"
        className="fill-muted/80 stroke-border"
        strokeWidth="1.1"
      />
      <rect
        x="165"
        y="105"
        width="59"
        height="24"
        rx="6"
        className="fill-muted/80 stroke-border"
        strokeWidth="1.1"
      />
      <path d="M108 117H138" className="stroke-brand/60" strokeWidth="2" strokeLinecap="round" />
      <path d="M175 117H205" className="stroke-primary/80" strokeWidth="2" strokeLinecap="round" />

      {/* Floating TSX token chip */}
      <rect
        x="212"
        y="78"
        width="58"
        height="36"
        rx="8"
        className="fill-card stroke-brand"
        strokeWidth="1.5"
      />
      <path
        d="M230 92L224 96L230 100M252 92L258 96L252 100M244 90L238 102"
        className="stroke-primary"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BackendArtwork() {
  return (
    <svg
      viewBox="0 0 300 164"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect x="14" y="12" width="272" height="140" rx="14" className="fill-muted/55" />

      {/* Pipeline edges */}
      <path
        d="M84 82H122M178 82H214M150 48V60M150 104V120"
        className="stroke-brand/55"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M150 120C150 130 184 130 212 130"
        className="stroke-primary"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />

      {/* API Gateway Card */}
      <rect
        x="28"
        y="54"
        width="56"
        height="56"
        rx="10"
        className="fill-card stroke-brand"
        strokeWidth="1.5"
      />
      <path
        d="M40 73H72M40 83H64M40 93H68"
        className="stroke-muted-foreground/70"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="72" cy="64" r="3" className="fill-primary" />

      {/* Core Engine / Auth Router */}
      <rect
        x="120"
        y="58"
        width="60"
        height="48"
        rx="11"
        className="fill-card stroke-brand"
        strokeWidth="1.6"
      />
      <rect
        x="132"
        y="70"
        width="36"
        height="24"
        rx="5"
        className="fill-primary/14 stroke-primary"
        strokeWidth="1.4"
      />
      <circle cx="150" cy="82" r="3.5" className="fill-primary" />

      {/* Verified Auth Badge */}
      <rect
        x="126"
        y="22"
        width="48"
        height="26"
        rx="7"
        className="fill-card stroke-border"
        strokeWidth="1.3"
      />
      <path
        d="M142 35L147 40L158 30"
        className="stroke-brand"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Primary Database Stack */}
      <ellipse
        cx="242"
        cy="56"
        rx="30"
        ry="10.5"
        className="fill-card stroke-brand"
        strokeWidth="1.5"
      />
      <path
        d="M212 56V104C212 109.8 225.4 114.5 242 114.5C258.6 114.5 272 109.8 272 104V56"
        className="fill-card stroke-brand"
        strokeWidth="1.5"
      />
      <path
        d="M212 80C212 85.8 225.4 90.5 242 90.5C258.6 90.5 272 85.8 272 80"
        className="stroke-border"
        strokeWidth="1.3"
      />
      <ellipse
        cx="242"
        cy="56"
        rx="30"
        ry="10.5"
        className="fill-muted stroke-brand"
        strokeWidth="1.5"
      />
      <circle cx="256" cy="70" r="2.6" className="fill-primary" />
      <circle cx="256" cy="96" r="2.6" className="fill-muted-foreground/50" />

      {/* Latency / Health Pill */}
      <rect
        x="216"
        y="121"
        width="52"
        height="18"
        rx="9"
        className="fill-card stroke-border"
        strokeWidth="1.2"
      />
      <path d="M228 130H256" className="stroke-primary" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function EmbeddedArtwork() {
  return (
    <svg
      viewBox="0 0 300 164"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect x="14" y="12" width="272" height="140" rx="14" className="fill-muted/55" />

      {/* PCB Signal Routing */}
      <path
        d="M44 54H78L94 68M38 82H92M46 110H78L94 96M206 68L228 50H256M206 96L228 114H256"
        className="stroke-border"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="42" cy="54" r="3.2" className="fill-card stroke-brand" strokeWidth="1.4" />
      <circle cx="36" cy="82" r="3.2" className="fill-primary" />
      <circle cx="44" cy="110" r="3.2" className="fill-card stroke-brand" strokeWidth="1.4" />
      <circle cx="258" cy="50" r="3.2" className="fill-card stroke-brand" strokeWidth="1.4" />
      <circle cx="258" cy="114" r="3.2" className="fill-primary" />

      {/* Microcontroller Package */}
      <rect
        x="108"
        y="40"
        width="84"
        height="84"
        rx="12"
        className="fill-card stroke-brand"
        strokeWidth="1.6"
      />
      {/* IC Pins */}
      <path
        d="M124 29V40M141 29V40M159 29V40M176 29V40M124 124V135M141 124V135M159 124V135M176 124V135"
        className="stroke-brand"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M97 58H108M97 74H108M97 90H108M97 106H108M192 58H203M192 74H203M192 90H203M192 106H203"
        className="stroke-brand"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Silicon Die */}
      <rect
        x="124"
        y="56"
        width="52"
        height="52"
        rx="7"
        className="fill-background stroke-border"
        strokeWidth="1.3"
      />
      {/* Live Telemetry Waveform */}
      <path
        d="M131 82H140L145 70L152 94L159 77L164 82H169"
        className="stroke-primary"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Wireless Connectivity Node */}
      <path
        d="M226 78C232 72 240 72 246 78M220 71C229 61 243 61 252 71"
        className="stroke-primary"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="236" cy="86" r="3.4" className="fill-brand" />
    </svg>
  );
}
