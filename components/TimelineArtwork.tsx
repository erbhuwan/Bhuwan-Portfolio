"use client";

import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * Full-width vertical editorial monoline illustration for the Journey timeline,
 * depicting Bhuwan standing at a workbench with a cat perched on his shoulder,
 * styled to match ContactDeskIllustration's Slate & Crimson palette.
 */
export function TimelineJourneyIllustration({
  scrollProgress,
}: {
  scrollProgress?: MotionValue<number>;
}) {
  const shouldReduceMotion = useReducedMotion();
  const fallbackProgress = useTransform(() => 0);
  const progress = scrollProgress ?? fallbackProgress;
  const shelfY = useTransform(progress, [0, 1], [6, -6]);
  const lampY = useTransform(progress, [0, 1], [4, -4]);

  return (
    <div className="mt-6 w-full">
      <svg
        viewBox="0 0 360 420"
        fill="none"
        aria-hidden="true"
        className="h-auto w-full select-none"
      >
        {/* Grounded floor shadow anchor spanning full scene */}
        <ellipse
          cx="180"
          cy="404"
          rx="156"
          ry="6"
          className="fill-muted/80"
        />

        {/* === FLOATING WALL SHELF WITH BOOKS & BOTANICAL JAR (TOP) === */}
        <motion.g style={shouldReduceMotion ? undefined : { y: shelfY }}>
          {/* Leaning & upright reference books */}
          <path
            d="M44 86L55 50L66 52L55 86H44Z"
            className="fill-brand/15 stroke-brand"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <rect
            x="68"
            y="44"
            width="13"
            height="42"
            rx="1.5"
            className="fill-brand stroke-brand"
            strokeWidth="1.3"
          />
          <rect
            x="83"
            y="51"
            width="12"
            height="35"
            rx="1.5"
            className="fill-card stroke-brand"
            strokeWidth="1.4"
          />
          <path
            d="M86 59H92M86 65H92"
            className="stroke-primary"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Botanical stems & glass jar */}
          <path
            d="M134 65C133 55 127 48 120 43M136 65C136 51 136 40 137 31M138 65C142 55 147 48 154 43"
            className="stroke-brand"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <ellipse
            cx="121"
            cy="45"
            rx="4.8"
            ry="2.5"
            transform="rotate(-30 121 45)"
            className="fill-card stroke-brand"
            strokeWidth="1.3"
          />
          <ellipse
            cx="137"
            cy="33"
            rx="3.2"
            ry="5"
            className="fill-primary/20 stroke-primary"
            strokeWidth="1.3"
          />
          <ellipse
            cx="152"
            cy="45"
            rx="4.8"
            ry="2.5"
            transform="rotate(28 152 45)"
            className="fill-card stroke-brand"
            strokeWidth="1.3"
          />
          <rect
            x="126"
            y="65"
            width="20"
            height="21"
            rx="4"
            className="fill-card stroke-brand"
            strokeWidth="1.4"
          />

          {/* Shelf slab */}
          <rect
            x="32"
            y="86"
            width="144"
            height="5"
            rx="2.5"
            className="fill-card stroke-brand"
            strokeWidth="1.4"
          />
        </motion.g>

        {/* === ARTICULATED WALL LAMP ABOVE STANDING DESK === */}
        <motion.g style={shouldReduceMotion ? undefined : { y: lampY }}>
          <path
            d="M28 118H58L82 133"
            className="stroke-brand"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="24"
            y="110"
            width="6"
            height="16"
            rx="2"
            className="fill-card stroke-brand"
            strokeWidth="1.4"
          />
          <path
            d="M73 136C77 127 90 126 94 136H73Z"
            className="fill-brand stroke-brand"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M77 140L70 155M89 140L96 155"
            className="stroke-primary/50"
            strokeWidth="1.2"
            strokeDasharray="2.5 2.5"
            strokeLinecap="round"
          />
        </motion.g>

        {/* === TALL STANDING WORKBENCH (LEFT) === */}
        {/* Tall legs & crossbar */}
        <path
          d="M44 234L32 402M192 234L200 402M38 332H196"
          className="stroke-brand"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Desk surface slab */}
        <rect
          x="22"
          y="226"
          width="192"
          height="8"
          rx="3"
          className="fill-brand"
        />

        {/* === UNDER DESK: PLANT & STACKED BOOKS === */}
        {/* Potted plant under desk left */}
        <g>
          <path
            d="M84 372C80 357 72 346 64 340M86 372C86 353 85 338 84 325M88 372C93 355 100 344 109 338"
            className="stroke-brand"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M84 319C75 325 73 338 83 346C92 338 93 325 84 319Z"
            className="fill-card stroke-brand"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M57 336C59 347 71 351 79 345C75 335 65 332 57 336Z"
            className="fill-card stroke-brand"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M114 334C104 333 95 341 96 351C106 352 114 343 114 334Z"
            className="fill-brand/15 stroke-brand"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M71 372H101L97 398C96 400 76 400 75 398L71 372Z"
            className="fill-card stroke-brand"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M73 385H99L97 398C96 400 76 400 75 398L73 385Z"
            className="fill-brand"
          />
        </g>

        {/* Stacked books on crossbar */}
        <g>
          <rect
            x="132"
            y="320"
            width="48"
            height="12"
            rx="2"
            className="fill-card stroke-brand"
            strokeWidth="1.35"
          />
          <rect
            x="138"
            y="309"
            width="38"
            height="11"
            rx="2"
            className="fill-brand/15 stroke-brand"
            strokeWidth="1.35"
          />
          <path d="M146 314.5H166" className="stroke-primary" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* === ITEMS ON STANDING DESK === */}
        {/* Warm coffee mug on left desk edge */}
        <g>
          <rect
            x="34"
            y="206"
            width="16"
            height="20"
            rx="3"
            className="fill-card stroke-brand"
            strokeWidth="1.4"
          />
          <path d="M34 210H50" className="stroke-brand" strokeWidth="1.1" />
          <path
            d="M34 211C30 211 30 218 34 218"
            className="stroke-brand"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <motion.g
            animate={
              shouldReduceMotion
                ? undefined
                : { y: [0, -3, 0], opacity: [0.4, 0.9, 0.4] }
            }
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M39 200C37 196 41 192 39 188M45 200C47 196 43 192 45 188"
              className="stroke-primary/70"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </motion.g>
        </g>

        {/* Open laptop angled toward standing developer */}
        <g>
          <path
            d="M64 174H110L120 221H74L64 174Z"
            className="fill-card stroke-brand"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M70 179H106L114 216H78L70 179Z"
            className="fill-background stroke-brand/45"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <rect x="78" y="185" width="22" height="5" rx="2.5" className="fill-primary/80" />
          <path
            d="M80 197H105M81 203H99M82 209H107"
            className="stroke-brand/60"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Laptop base */}
          <path
            d="M73 221H134L130 226H73Z"
            className="fill-card stroke-brand"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Open study notebook / textbook on desk */}
        <g>
          <rect
            x="140"
            y="218"
            width="40"
            height="8"
            rx="2"
            className="fill-card stroke-brand"
            strokeWidth="1.3"
          />
          <path
            d="M141 218C148 213 155 213 160 218C165 213 172 213 179 218"
            className="fill-card stroke-brand"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M168 215V229L170.5 226.5L173 229V216"
            className="fill-primary stroke-primary"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        </g>

        {/* Compact hardware board on right edge of desk */}
        <g>
          <rect
            x="186"
            y="216"
            width="22"
            height="10"
            rx="2.5"
            className="fill-card stroke-brand"
            strokeWidth="1.3"
          />
          <rect x="190" y="218.5" width="7" height="5" rx="1" className="fill-brand" />
          <circle cx="202" cy="221" r="1.8" className="fill-primary" />
        </g>

        {/* === STANDING DEVELOPER LEARNING & WORKING BESIDE DESK (RIGHT) === */}
        <g>
          {/* Rear arm reaching laptop keyboard */}
          <path
            d="M232 175L182 212L134 221"
            className="stroke-brand"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M232 175L182 212L134 221"
            className="stroke-card"
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Standing rear trouser leg */}
          <path
            d="M238 248L258 248L242 388L228 388Z"
            className="fill-brand stroke-brand"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Rear ankle cuff & sneaker */}
          <path d="M228 387L242 387" className="stroke-background" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M216 391L242 388C245 391 246 398 244 402H214C213 398 214 393 216 391Z"
            className="fill-card stroke-brand"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M214 399H244" className="stroke-brand" strokeWidth="1.5" strokeLinecap="round" />

          {/* Standing front trouser leg (natural relaxed stance) */}
          <path
            d="M248 248L276 248L290 388L274 388L255 288Z"
            className="fill-brand stroke-brand"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M262 264L269 284"
            className="stroke-background/55"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          {/* Front ankle cuff & sneaker */}
          <path d="M274 387L290 387" className="stroke-background" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M260 391L290 388C293 391 294 398 292 402H258C257 398 258 393 260 391Z"
            className="fill-card stroke-brand"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M258 399H292" className="stroke-brand" strokeWidth="1.5" strokeLinecap="round" />

          {/* Casual crewneck tee torso with natural desk-side shoulder cap */}
          <path
            d="M228 174C229 163 240 160 252 161C265 162 276 166 280 177C286 199 282 226 276 248H236C233 224 228 194 228 174Z"
            className="fill-card stroke-brand"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Crew collar & pocket line */}
          <path
            d="M248 161C254 167 262 167 268 162M246 188H254V195H246Z"
            className="stroke-brand"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Neck */}
          <path
            d="M252 146L250 162L265 163L265 146Z"
            className="fill-card stroke-brand"
            strokeWidth="1.4"
          />

          {/* === COZY SHOULDER CAT PERCHED NATURALLY ON DESK-SIDE SHOULDER === */}
          <g>
            {/* Tail draping smoothly down along front of shirt/sleeve */}
            <path
              d="M246 163C251 169 249 178 244 182"
              className="stroke-brand"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Compact body sitting flush along the shoulder ridge */}
            <path
              d="M229 164C229 155 238 152 246 156C249 158 249 163 245 165C239 166 232 166 229 164Z"
              className="fill-card stroke-brand"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Compact left-facing head perched over shoulder */}
            <path
              d="M226 144L228 138L232 142C233.5 141.5 235 141.5 236.5 142L238 138L240 144C242 147.5 241 152.5 237 155H229C225 153.5 223.5 148 226 144Z"
              className="fill-card stroke-brand"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Focused eye toward laptop, tiny crimson nose & whiskers */}
            <circle cx="228.5" cy="147.5" r="1.15" className="fill-brand" />
            <circle cx="225" cy="150" r="0.9" className="fill-primary" />
            <path
              d="M223.5 151L220 150.5M223.5 152.3L220.5 152.8"
              className="stroke-brand/70"
              strokeWidth="1.05"
              strokeLinecap="round"
            />
            {/* Crimson collar */}
            <path
              d="M229 155.5C232.5 156.8 236 156.8 238.5 155.5"
              className="stroke-primary"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            {/* Tucked front paws resting directly on top of shoulder */}
            <path
              d="M229 163.5C228 166 229.5 168 232 167.5C233.5 167 234 165 233 163.5"
              className="fill-card stroke-brand"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
          </g>

          {/* Foreground bent arm holding pen / resting on study book */}
          <path
            d="M266 178L240 215L176 218"
            className="stroke-brand"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M266 178L240 215L176 218"
            className="stroke-card"
            strokeWidth="5.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Short sleeve cuff */}
          <path d="M254 185L261 193" className="stroke-brand" strokeWidth="1.5" strokeLinecap="round" />
          {/* Stylus / pen in hand */}
          <path
            d="M176 218L166 212"
            className="stroke-primary"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Male 3/4 Profile Head, Short Textured Hair & Crisp Glasses */}
          <path
            d="M244 124C242 128 240 132 242 136C243 142 249 147 256 147C264 147 271 141 271 131C271 121 264 114 255 115C248 116 245 119 244 124Z"
            className="fill-card stroke-brand"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Short textured hair */}
          <path
            d="M242 124C240 115 247 107 260 108C271 109 277 118 273 130L268 128C269 121 263 118 253 119C248 120 245 122 242 124Z"
            className="fill-brand"
          />
          <path
            d="M251 113C258 111 264 112 269 116"
            className="stroke-background/75"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          {/* Ear */}
          <path
            d="M267 128C270 128 270 135 266 135"
            className="stroke-brand"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          {/* Glasses frame & calm expression */}
          <path
            d="M243 126.5H252.5V131.5C252.5 132.3 251.8 133 251 133H244.5C243.7 133 243 132.3 243 131.5Z"
            className="fill-background/40 stroke-brand"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M252.5 128.5L266 129.5M246 124C247.5 123 250 123 251.5 124M246 138.5C248.5 140 251.5 139.5 253 138"
            className="stroke-brand"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
