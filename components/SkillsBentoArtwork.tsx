"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Refined, detailed real-environment editorial developer illustrations
 * for each Skills Bento compartment. Styled exclusively with Slate & Crimson tokens.
 */

export function FrontendStageIllustration() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 464 132"
      fill="none"
      aria-hidden="true"
      className="h-auto w-full"
    >
      <rect x="4" y="4" width="456" height="124" rx="14" className="fill-muted/55" />

      {/* Floor & Desk Architecture */}
      <path d="M24 118H440" className="stroke-border" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M98 92H426" className="stroke-brand" strokeWidth="2" strokeLinecap="round" />
      <path d="M108 92V118M414 92V118" className="stroke-brand/70" strokeWidth="1.6" strokeLinecap="round" />

      {/* Minimal Architect Desk Lamp (Left) */}
      <path d="M116 92V56L134 38L146 43" className="stroke-brand/60" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M142 40L151 45L146 49L140 45Z" className="fill-primary/70 stroke-brand" strokeWidth="1.1" strokeLinejoin="round" />

      {/* Male Frontend Developer in Ergonomic Swivel Chair */}
      <g>
        {/* Swivel Chair Stem & Base */}
        <path d="M62 94V116M50 117H74" className="stroke-brand" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="51" cy="118" r="2" className="fill-brand" />
        <circle cx="73" cy="118" r="2" className="fill-brand" />
        {/* Chair Backrest & Cushion */}
        <path
          d="M42 54C42 50 45 48 48 48V82C45 82 42 80 42 76Z"
          className="fill-brand"
        />
        <rect x="46" y="84" width="34" height="7" rx="3" className="fill-brand" />

        {/* Trousers & Sneakers resting under desk */}
        <path
          d="M54 84L86 84L96 113H86L79 92H52Z"
          className="fill-brand stroke-brand"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M84 112H101C102 115 101 118 98 118H83Z" className="fill-card stroke-brand" strokeWidth="1.2" />

        {/* Crewneck Shirt Torso */}
        <path
          d="M50 48C60 46 72 48 77 57L80 84H50C47 72 47 58 50 48Z"
          className="fill-card stroke-brand"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M56 49C61 53 67 53 71 49" className="stroke-brand" strokeWidth="1.2" strokeLinecap="round" />

        {/* Typing Arm + Keyboard Deck */}
        <path d="M69 62L96 81L136 86" className="stroke-brand" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M69 62L96 81L136 86" className="stroke-card" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="130" y="87" width="32" height="4" rx="1.5" className="fill-brand/80" />

        {/* Male Head, Glasses & Short Hair */}
        <path
          d="M55 31C55 24 62 20 69 22C75 24 77 31 74 38C72 44 66 46 61 44C56 43 55 37 55 31Z"
          className="fill-card stroke-brand"
          strokeWidth="1.4"
        />
        <path
          d="M54 30C53 21 61 17 71 19C78 21 79 29 74 34C72 28 67 26 60 27C57 28 56 29 54 30Z"
          className="fill-brand"
        />
        <rect x="67" y="30" width="7.5" height="4.5" rx="1.2" className="fill-background/50 stroke-brand" strokeWidth="1.1" />
        <path d="M61 32H67M66 39C68 40 70.5 40 72 38.5" className="stroke-brand" strokeWidth="1.1" strokeLinecap="round" />
      </g>

      {/* Center Wide Studio Display on Stand */}
      <g>
        <path d="M250 76V92M232 92H268" className="stroke-brand" strokeWidth="1.8" strokeLinecap="round" />
        <rect
          x="168"
          y="16"
          width="164"
          height="64"
          rx="8"
          className="fill-card stroke-brand"
          strokeWidth="1.5"
        />
        <path d="M168 30H332" className="stroke-border" strokeWidth="1.1" />
        <circle cx="178" cy="23" r="2" className="fill-primary" />
        <circle cx="186" cy="23" r="2" className="fill-muted-foreground/40" />
        <rect x="200" y="20.5" width="76" height="5" rx="2.5" className="fill-muted" />

        {/* App Shell Inside Monitor */}
        <rect x="176" y="35" width="36" height="39" rx="4" className="fill-background stroke-border" strokeWidth="1" />
        <path d="M182 43H204M182 50H200M182 57H198" className="stroke-brand/55" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="219" y="35" width="104" height="21" rx="4" className="fill-background stroke-border" strokeWidth="1" />
        <path d="M226 42H268" className="stroke-brand" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="226" y="47" width="28" height="5.5" rx="2.75" className="fill-primary" />
        <rect x="219" y="60" width="49" height="14" rx="3.5" className="fill-muted/85 stroke-border" strokeWidth="1" />
        <rect x="274" y="60" width="49" height="14" rx="3.5" className="fill-muted/85 stroke-border" strokeWidth="1" />

        {/* Gliding UI Pointer Cursor */}
        <motion.g
          animate={shouldReduceMotion ? undefined : { x: [0, 5, 0], y: [0, -3, 0] }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <path
            d="M262 50L266 63L271 58L278 57L262 50Z"
            className="fill-brand stroke-card"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </motion.g>
      </g>

      {/* Desk Succulent & Steaming Coffee Mug */}
      <g>
        <rect x="178" y="81" width="12" height="11" rx="2" className="fill-brand" />
        <path d="M190 84C193 84 193 89 190 89" className="stroke-brand" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M342 82H356L354 92H344Z" className="fill-card stroke-brand" strokeWidth="1.2" />
        <path d="M349 82C347 75 344 73 343 70M350 82C352 75 355 74 356 71" className="stroke-brand" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* Live Responsive Sync Beam -> Standing Mobile Frame (Right) */}
      <path d="M332 48H364" className="stroke-brand/40" strokeWidth="1.3" strokeDasharray="3 4" strokeLinecap="round" />
      {!shouldReduceMotion ? (
        <motion.circle
          cy="48"
          r="2.4"
          className="fill-primary"
          animate={{ cx: [334, 362], opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : (
        <circle cx="348" cy="48" r="2.4" className="fill-primary" />
      )}

      <g>
        <path d="M378 86L392 92M406 86L392 92" className="stroke-brand" strokeWidth="1.3" strokeLinecap="round" />
        <rect
          x="364"
          y="22"
          width="56"
          height="64"
          rx="9"
          className="fill-card stroke-brand/85"
          strokeWidth="1.4"
        />
        <rect x="383" y="27" width="18" height="2.2" rx="1.1" className="fill-muted-foreground/40" />
        <rect x="371" y="34" width="42" height="17" rx="3.5" className="fill-background stroke-border" strokeWidth="1" />
        <path d="M376 40H406" className="stroke-brand/75" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="371" y="55" width="42" height="7" rx="2.5" className="fill-muted" />
        <rect x="371" y="66" width="42" height="10" rx="5" className="fill-primary/20 stroke-primary/65" strokeWidth="1" />
        <path d="M383 71H401" className="stroke-primary/75" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function BackendStageIllustration() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 320 132"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect x="4" y="4" width="312" height="124" rx="14" className="fill-muted/55" />

      {/* Floor Line */}
      <path d="M18 116H302" className="stroke-border" strokeWidth="1.2" strokeLinecap="round" />

      {/* Multi-blade Server Cabinet (Left) */}
      <g>
        <rect x="24" y="18" width="66" height="98" rx="7" className="fill-card stroke-brand" strokeWidth="1.5" />
        <path d="M34 25H80" className="stroke-border" strokeWidth="1.2" strokeLinecap="round" />

        <rect x="32" y="31" width="50" height="18" rx="4" className="fill-background stroke-border" strokeWidth="1" />
        <circle cx="40" cy="40" r="2.3" className="fill-primary" />
        <path d="M48 40H74" className="stroke-brand/60" strokeWidth="1.6" strokeLinecap="round" />

        <rect x="32" y="55" width="50" height="18" rx="4" className="fill-background stroke-border" strokeWidth="1" />
        <circle cx="40" cy="64" r="2.3" className="fill-brand" />
        <path d="M48 64H70" className="stroke-brand/60" strokeWidth="1.6" strokeLinecap="round" />

        <rect x="32" y="79" width="50" height="18" rx="4" className="fill-background stroke-border" strokeWidth="1" />
        <circle cx="40" cy="88" r="2.3" className="fill-primary" />
        <path d="M48 88H74" className="stroke-brand/60" strokeWidth="1.6" strokeLinecap="round" />

        {/* Louvered vent slots at base */}
        <path d="M36 104H48M54 104H66M72 104H78" className="stroke-muted-foreground/45" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* Network Conduit -> API Laptop */}
      <path
        d="M90 64H132"
        className="stroke-brand/45"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      {!shouldReduceMotion ? (
        <motion.circle
          cy="64"
          r="2.8"
          className="fill-primary"
          animate={{ cx: [92, 130], opacity: [0.25, 1, 0.25] }}
          transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : (
        <circle cx="111" cy="64" r="2.8" className="fill-primary" />
      )}

      {/* Backend Workstation Desk & Dual Display Setup */}
      <g>
        <path d="M120 90H210" className="stroke-brand" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M130 90V116M200 90V116" className="stroke-brand/75" strokeWidth="1.5" strokeLinecap="round" />
        {/* Laptop with JSON & Auth Check */}
        <path d="M134 52H176L182 86H140Z" className="fill-card stroke-brand" strokeWidth="1.4" strokeLinejoin="round" />
        <rect x="145" y="58" width="24" height="11" rx="3" className="fill-primary/14 stroke-primary" strokeWidth="1.1" />
        <path d="M153 63.5L156 66L162 60.5" className="stroke-primary" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M148 75H172M149 80H166" className="stroke-brand/55" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M140 86H190L188 90H140Z" className="fill-card stroke-brand" strokeWidth="1.3" />
        {/* Small Mug on Desk */}
        <rect x="194" y="80" width="9" height="10" rx="1.8" className="fill-brand" />
      </g>

      {/* Seated Male Backend Engineer in Ergonomic Chair */}
      <g>
        {/* Swivel Chair */}
        <path d="M254 96V116M243 116H265" className="stroke-brand" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M272 52C276 52 278 55 278 59V85C278 88 276 90 272 90V52Z" className="fill-brand" />
        <rect x="236" y="88" width="38" height="7" rx="3" className="fill-brand" />

        {/* Trousers */}
        <path
          d="M240 86L212 88L204 114H214L219 96H246Z"
          className="fill-brand stroke-brand"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M202 113H216V117H202Z" className="fill-card stroke-brand" strokeWidth="1.1" />

        {/* Crewneck Tee Torso */}
        <path
          d="M238 48C248 46 261 48 266 57L269 87H236C234 74 234 59 238 48Z"
          className="fill-card stroke-brand"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Reach Arm to Keyboard */}
        <path d="M244 62L218 82L186 84" className="stroke-brand" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M244 62L218 82L186 84" className="stroke-card" strokeWidth="4.3" strokeLinecap="round" strokeLinejoin="round" />

        {/* Male Head & Hair */}
        <path
          d="M236 31C236 24 243 20 250 22C256 24 258 31 255 38C253 43 247 45 242 44C237 42 236 37 236 31Z"
          className="fill-card stroke-brand"
          strokeWidth="1.4"
        />
        <path
          d="M235 29C235 21 243 17 253 19C260 21 262 29 256 34C254 28 249 26 240 27C238 28 237 28.5 235 29Z"
          className="fill-brand"
        />
        <rect x="235" y="30" width="7.5" height="4.5" rx="1.2" className="fill-background/50 stroke-brand" strokeWidth="1.1" />
        <path d="M242.5 32H250M238 39C240 40 242.5 40 244 38.5" className="stroke-brand" strokeWidth="1.1" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function DatabaseStageIllustration() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 220 176"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect x="4" y="4" width="212" height="168" rx="14" className="fill-muted/55" />

      {/* Floor Line */}
      <path d="M16 156H204" className="stroke-border" strokeWidth="1.2" strokeLinecap="round" />

      {/* Upper Left: Redis Cache + Relational Storage Stack */}
      <g>
        {/* Redis Cache Pill */}
        <rect x="22" y="18" width="84" height="24" rx="7" className="fill-card stroke-brand" strokeWidth="1.3" />
        <path d="M32 30L40 25.5L48 30L40 34.5Z" className="fill-primary/20 stroke-primary" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M56 27H94M56 33H82" className="stroke-brand/60" strokeWidth="1.4" strokeLinecap="round" />

        {/* Vertical Cache Beam */}
        <path d="M64 42V56" className="stroke-primary/65" strokeWidth="1.5" strokeDasharray="2.5 3" strokeLinecap="round" />

        {/* DB Cylinder */}
        <ellipse cx="64" cy="64" rx="28" ry="8" className="fill-card stroke-brand" strokeWidth="1.4" />
        <path d="M36 64V90C36 94.4 48.5 98 64 98C79.5 98 92 94.4 92 90V64" className="fill-card stroke-brand" strokeWidth="1.4" />
        <path d="M36 77C36 81.4 48.5 85 64 85C79.5 85 92 81.4 92 77" className="stroke-border" strokeWidth="1.2" />
        <ellipse cx="64" cy="64" rx="28" ry="8" className="fill-muted stroke-brand" strokeWidth="1.4" />
        <circle cx="80" cy="72" r="2.1" className="fill-primary" />
        <circle cx="80" cy="87" r="2.1" className="fill-muted-foreground/50" />
      </g>

      {/* Live Query Wire connecting Monitor -> Database Stack */}
      <path d="M92 78H116V102" className="stroke-brand/45" strokeWidth="1.4" strokeDasharray="3 3" strokeLinecap="round" strokeLinejoin="round" />
      {!shouldReduceMotion ? (
        <motion.circle
          cy="78"
          r="2.4"
          className="fill-primary"
          animate={{ cx: [94, 114], opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : (
        <circle cx="104" cy="78" r="2.4" className="fill-primary" />
      )}

      {/* Desk & Schema Dashboard Monitor */}
      <g>
        <path d="M22 126H126" className="stroke-brand" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M30 126V156M116 126V156" className="stroke-brand/75" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M74 120V126" className="stroke-brand" strokeWidth="1.7" />
        <rect x="46" y="88" width="56" height="34" rx="6" className="fill-card stroke-brand" strokeWidth="1.4" />
        <path d="M54 97H94M54 104H86M54 111H78" className="stroke-brand/55" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="92" cy="111" r="2.2" className="fill-primary" />
      </g>

      {/* Seated Engineer in Ergonomic Chair (Right) */}
      <g>
        <path d="M164 134V156M153 156H175" className="stroke-brand" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M180 86C184 86 186 89 186 93V122C186 125 184 127 180 127V86Z" className="fill-brand" />
        <rect x="144" y="127" width="38" height="7" rx="3" className="fill-brand" />

        <path
          d="M148 125L120 128L114 155H125L129 135H156Z"
          className="fill-brand stroke-brand"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        <path
          d="M149 82C158 80 170 83 175 92L177 125H145C143 110 144 94 149 82Z"
          className="fill-card stroke-brand"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        <path d="M151 96L127 115L104 120" className="stroke-brand" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M151 96L127 115L104 120" className="stroke-card" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />

        <path
          d="M144 64C144 57 151 52 158 54C164 56 166 64 163 70C161 76 154 78 149 76C145 74 144 69 144 64Z"
          className="fill-card stroke-brand"
          strokeWidth="1.4"
        />
        <path
          d="M143 62C143 54 151 49 161 51C168 53 170 62 164 67C162 61 156 59 148 60C146 61 144.5 61.5 143 62Z"
          className="fill-brand"
        />
        <rect x="143" y="63" width="7.5" height="4.5" rx="1.2" className="fill-background/50 stroke-brand" strokeWidth="1.1" />
        <path d="M150.5 65H158" className="stroke-brand" strokeWidth="1.1" />
      </g>
    </svg>
  );
}

export function EmbeddedStageIllustration() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 320 228"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect x="4" y="4" width="312" height="220" rx="16" className="fill-muted/55" />

      {/* Floor & Heavy Lab Workbench */}
      <path d="M18 202H302" className="stroke-border" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M112 146H294" className="stroke-brand" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M124 146V202M282 146V202" className="stroke-brand/80" strokeWidth="1.8" strokeLinecap="round" />
      {/* Lower Bench Utility Bar */}
      <path d="M124 186H282" className="stroke-border" strokeWidth="1.3" />

      {/* Wall Lab Shelf (Top Right) with Component Parts Box & Books */}
      <g>
        <path d="M196 52H286" className="stroke-brand/70" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="206" y="34" width="24" height="18" rx="3" className="fill-card stroke-brand" strokeWidth="1.2" />
        <path d="M210 40H226M210 45H222" className="stroke-primary/70" strokeWidth="1.3" strokeLinecap="round" />
        <rect x="236" y="30" width="9" height="22" rx="1.5" className="fill-brand" />
        <rect x="247" y="35" width="10" height="17" rx="1.5" className="fill-card stroke-brand" strokeWidth="1.2" />
      </g>

      {/* Benchtop Oscilloscope + Probes */}
      <g>
        <rect x="192" y="76" width="90" height="62" rx="8" className="fill-card stroke-brand" strokeWidth="1.5" />
        <rect x="200" y="84" width="54" height="34" rx="5" className="fill-background stroke-border" strokeWidth="1.1" />
        <path
          d="M206 101H215L220 89L227 112L234 95L239 101H249"
          className="stroke-primary"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Oscilloscope Rotary Dials */}
        <circle cx="268" cy="92" r="4.5" className="fill-background stroke-brand" strokeWidth="1.2" />
        <circle cx="268" cy="106" r="4.5" className="fill-background stroke-brand" strokeWidth="1.2" />
        <circle cx="206" cy="128" r="2.2" className="fill-primary" />
        <circle cx="216" cy="128" r="2.2" className="fill-brand" />
        <path d="M244 128H272" className="stroke-muted-foreground/55" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Pulsing ESP32 RF Wireless Telemetry Beacon */}
      <motion.circle
        cx="158"
        cy="60"
        r="3.2"
        className="fill-primary"
        animate={shouldReduceMotion ? undefined : { r: [3.2, 4.4, 3.2], opacity: [0.75, 1, 0.75] }}
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <path
        d="M148 51C154 45 162 45 168 51M142 44C151 35 165 35 174 44"
        className="stroke-primary/70"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Microcontroller Breadboard & Jumper Wiring */}
      <g>
        <rect x="132" y="130" width="48" height="16" rx="3.5" className="fill-card stroke-brand" strokeWidth="1.4" />
        <rect x="142" y="124" width="22" height="6" rx="1.5" className="fill-brand" />
        <path d="M168 130V123M174 130V125" className="stroke-primary" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M180 138C194 138 196 124 202 124" className="stroke-primary/70" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* Hardware Engineer Seated in Workshop Chair Holding Probe */}
      <g>
        {/* Lab Stool with Foot Ring */}
        <path d="M52 152L44 202M84 152L92 202M46 184H90" className="stroke-brand" strokeWidth="1.7" strokeLinecap="round" />
        <rect x="44" y="146" width="48" height="7" rx="3" className="fill-brand" />

        {/* Trousers & Sneakers */}
        <path
          d="M54 146L96 146L106 198H95L85 163H52Z"
          className="fill-brand stroke-brand"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M92 197H111C112 200 111 202 108 202H92Z" className="fill-card stroke-brand" strokeWidth="1.2" />

        {/* Crewneck Shirt + Rolled Sleeves */}
        <path
          d="M50 94C62 91 76 94 82 104L86 146H48C45 130 46 110 50 94Z"
          className="fill-card stroke-brand"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M58 95C64 100 71 100 75 95" className="stroke-brand" strokeWidth="1.2" strokeLinecap="round" />

        {/* Probe Arm reaching Microcontroller Pins */}
        <path d="M72 110L104 127L128 128" className="stroke-brand" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M72 110L104 127L128 128" className="stroke-card" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Precision Probe Tool */}
        <path d="M126 126L142 132" className="stroke-primary" strokeWidth="2.2" strokeLinecap="round" />

        {/* Male Engineer Head, Short Hair & Glasses */}
        <path
          d="M56 74C56 65 64 60 72 62C79 64 82 73 79 81C76 88 68 90 62 88C57 86 56 80 56 74Z"
          className="fill-card stroke-brand"
          strokeWidth="1.5"
        />
        <path
          d="M55 72C55 62 64 57 75 59C83 61 85 71 79 78C78 71 71 68 61 69C58 70 56 71 55 72Z"
          className="fill-brand"
        />
        <rect x="68" y="72" width="9" height="5.5" rx="1.3" className="fill-background/50 stroke-brand" strokeWidth="1.2" />
        <path d="M61 74H68M67 82C69.5 83.5 72.5 83 74 81.5" className="stroke-brand" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function ToolingStageIllustration() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 220 176"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect x="4" y="4" width="212" height="168" rx="14" className="fill-muted/55" />

      {/* Floor Line */}
      <path d="M18 156H202" className="stroke-border" strokeWidth="1.2" strokeLinecap="round" />

      {/* Git Merge Pipeline & Verified Production Deploy Cube */}
      <path
        d="M28 38H148M54 38C66 38 72 60 90 60H114C128 60 134 38 148 38"
        className="stroke-brand/55"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="28" cy="38" r="4.8" className="fill-card stroke-brand" strokeWidth="1.6" />
      <circle cx="54" cy="38" r="4.2" className="fill-brand" />
      <circle cx="100" cy="38" r="4.2" className="fill-card stroke-brand" strokeWidth="1.5" />
      <circle cx="100" cy="60" r="4.8" className="fill-card stroke-primary" strokeWidth="1.6" />

      <motion.g
        animate={shouldReduceMotion ? undefined : { y: [0, -3, 0] }}
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <rect x="150" y="21" width="38" height="34" rx="9" className="fill-card stroke-primary" strokeWidth="1.5" />
        <rect x="150" y="21" width="38" height="34" rx="9" className="fill-primary/12" />
        <path d="M161 38L166 43L178 31" className="stroke-primary" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>

      {/* Push Conduit from CLI Laptop to Git Branch */}
      <path d="M142 96V64" className="stroke-primary/65" strokeWidth="1.5" strokeDasharray="3 3" strokeLinecap="round" />

      {/* Desk, CLI Terminal Laptop & Desk Plant (Right) */}
      <g>
        <path d="M104 126H198" className="stroke-brand" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M114 126V156M188 126V156" className="stroke-brand/75" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M124 94H160L166 122H130Z" className="fill-card stroke-brand" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M135 104L140 108L135 112M145 110H156" className="stroke-primary" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M124 122H168L166 126H124Z" className="fill-card stroke-brand" strokeWidth="1.3" />
        {/* Small Plant */}
        <path d="M178 117H190L188 126H180Z" className="fill-card stroke-brand" strokeWidth="1.2" />
        <path d="M184 117C182 110 179 109 178 106M185 117C187 111 190 109 191 107" className="stroke-brand" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* Developer in Ergonomic Chair Pushing Deployment */}
      <g>
        <path d="M58 134V156M47 156H69" className="stroke-brand" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M38 88C34 88 32 91 32 95V122C32 125 34 127 38 127V88Z" className="fill-brand" />
        <rect x="38" y="127" width="38" height="7" rx="3" className="fill-brand" />

        <path
          d="M52 125L92 128L98 155H88L82 136H48Z"
          className="fill-brand stroke-brand"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        <path
          d="M44 84C54 82 66 85 70 93L73 126H42C39 112 40 96 44 84Z"
          className="fill-card stroke-brand"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        <path d="M64 97L92 117L120 120" className="stroke-brand" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M64 97L92 117L120 120" className="stroke-card" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />

        <path
          d="M48 66C48 59 55 55 62 57C68 59 70 66 67 72C65 78 58 80 53 78C49 76 48 71 48 66Z"
          className="fill-card stroke-brand"
          strokeWidth="1.4"
        />
        <path
          d="M47 64C47 56 55 51 65 53C72 55 74 64 68 69C66 63 60 61 52 62C50 63 48.5 63.5 47 64Z"
          className="fill-brand"
        />
        <rect x="59" y="65" width="7.5" height="4.5" rx="1.2" className="fill-background/50 stroke-brand" strokeWidth="1.1" />
        <path d="M53 67H59" className="stroke-brand" strokeWidth="1.1" />
      </g>
    </svg>
  );
}
