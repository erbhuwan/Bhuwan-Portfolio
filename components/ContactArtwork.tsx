"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Editorial monoline workspace illustration for the Contact section,
 * rendered strictly using Slate & Crimson semantic theme classes.
 */
export function ContactDeskIllustration() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 420 390"
      fill="none"
      aria-hidden="true"
      className="mx-auto h-auto w-full max-w-[430px] select-none"
    >
      {/* Subtle floor shadow anchor */}
      <ellipse
        cx="228"
        cy="360"
        rx="168"
        ry="7"
        className="fill-muted/80"
      />

      {/* === FLOATING BOOKSHELF & BOTANICAL JAR (TOP LEFT) === */}
      {/* Books leaning & upright on shelf (y bottom = 114) */}
      <g>
        {/* Leaning dark-spined book */}
        <path
          d="M52 114L67 74L77 78L62 114H52Z"
          className="fill-card stroke-brand"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M64 81L74 85M56 104L66 108"
          className="stroke-brand"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Second leaning book */}
        <path
          d="M66 114L75 76L86 78L77 114H66Z"
          className="fill-brand/15 stroke-brand"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Tall upright solid book */}
        <rect
          x="87"
          y="66"
          width="11"
          height="48"
          rx="1.5"
          className="fill-brand stroke-brand"
          strokeWidth="1.4"
        />
        <path
          d="M90 76H95M90 103H95"
          className="stroke-background"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        {/* Medium upright book */}
        <rect
          x="99"
          y="74"
          width="12"
          height="40"
          rx="1.5"
          className="fill-card stroke-brand"
          strokeWidth="1.5"
        />
        <path
          d="M102 82H108M102 88H108"
          className="stroke-primary"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>

      {/* Botanical stems & glass jar */}
      <g>
        <path
          d="M140 82C139 68 134 56 126 47M142 82C142 64 143 50 144 38M144 82C147 68 152 57 159 49"
          className="stroke-brand"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Small leaves */}
        <ellipse
          cx="127"
          cy="50"
          rx="4.5"
          ry="2.5"
          transform="rotate(-35 127 50)"
          className="fill-card stroke-brand"
          strokeWidth="1.3"
        />
        <ellipse
          cx="135"
          cy="60"
          rx="4.2"
          ry="2.3"
          transform="rotate(28 135 60)"
          className="fill-brand/20 stroke-brand"
          strokeWidth="1.3"
        />
        <ellipse
          cx="144"
          cy="41"
          rx="3.2"
          ry="5"
          className="fill-primary/20 stroke-primary"
          strokeWidth="1.3"
        />
        <ellipse
          cx="155"
          cy="54"
          rx="4.5"
          ry="2.4"
          transform="rotate(32 155 54)"
          className="fill-card stroke-brand"
          strokeWidth="1.3"
        />
        <ellipse
          cx="151"
          cy="66"
          rx="3.8"
          ry="2.2"
          transform="rotate(-25 151 66)"
          className="fill-brand/20 stroke-brand"
          strokeWidth="1.3"
        />

        {/* Glass jar vessel */}
        <rect
          x="130"
          y="83"
          width="24"
          height="31"
          rx="5"
          className="fill-card stroke-brand"
          strokeWidth="1.5"
        />
        <rect
          x="134"
          y="78"
          width="16"
          height="5"
          rx="2"
          className="fill-card stroke-brand"
          strokeWidth="1.4"
        />
        <path d="M131 99H153" className="stroke-brand/40" strokeWidth="1.2" />
      </g>

      {/* Shelf ledge */}
      <rect
        x="38"
        y="114"
        width="136"
        height="5"
        rx="2.5"
        className="fill-card stroke-brand"
        strokeWidth="1.4"
      />

      {/* === RUBBER PLANT UNDER DESK === */}
      <g>
        {/* Leaf stems */}
        <path
          d="M140 315C136 296 124 282 114 274M142 315C141 290 140 270 138 250M143 315C148 294 157 279 169 270M141 315C135 301 128 293 119 294M144 315C150 302 159 296 170 295"
          className="stroke-brand"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Large expressive leaves */}
        <path
          d="M138 242C127 248 124 265 135 276C146 266 148 249 138 242Z"
          className="fill-card stroke-brand"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M137 245L136 273" className="stroke-brand/60" strokeWidth="1.2" strokeLinecap="round" />

        <path
          d="M104 266C106 280 121 286 131 278C127 265 114 261 104 266Z"
          className="fill-card stroke-brand"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M107 268L128 277" className="stroke-brand/60" strokeWidth="1.2" strokeLinecap="round" />

        <path
          d="M174 263C161 262 150 272 151 284C164 285 174 275 174 263Z"
          className="fill-card stroke-brand"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M171 266L153 282" className="stroke-brand/60" strokeWidth="1.2" strokeLinecap="round" />

        <path
          d="M96 294C102 306 119 306 126 297C119 287 104 287 96 294Z"
          className="fill-brand/15 stroke-brand"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M178 292C167 288 155 294 154 304C165 308 176 301 178 292Z"
          className="fill-brand/15 stroke-brand"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        {/* Two-tone ceramic pot */}
        <path
          d="M121 315H161L155 352C154 356 128 356 127 352L121 315Z"
          className="fill-card stroke-brand"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M124 333H158L155 352C154 356 128 356 127 352L124 333Z"
          className="fill-brand"
        />
      </g>

      {/* === TALL COUNTER DESK & LAPTOP === */}
      {/* Desk legs */}
      <path
        d="M84 214L64 358M190 214L202 358"
        className="stroke-brand"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Desk surface slab */}
      <rect
        x="62"
        y="207"
        width="148"
        height="7"
        rx="3"
        className="fill-brand"
      />

      {/* === SLEEPING CAT ON LEFT DESK EDGE === */}
      <g>
        {/* Curled tail dangling softly */}
        <path
          d="M104 214C106 226 101 235 107 238"
          className="stroke-brand"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Cat curled body */}
        <path
          d="M72 207C71 196 81 189 94 191C105 193 111 200 110 207Z"
          className="fill-card stroke-brand"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Cat head + ears */}
        <path
          d="M66 207C64 201 66 196 69 195L70 190L75 194C77 194 79 194 81 194L85 190L87 195C90 197 90 203 87 207Z"
          className="fill-card stroke-brand"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Closed peaceful eyes */}
        <path
          d="M72 201C73 202.5 75 202.5 76 201M80 201C81 202.5 83 202.5 84 201"
          className="stroke-brand"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Front paw draped on edge */}
        <path
          d="M68 207C65 211 66 216 70 216C73 216 74 212 73 207"
          className="fill-card stroke-brand"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </g>

      {/* === OPEN LAPTOP ON DESK === */}
      <g>
        <path
          d="M118 158H168L178 202H128L118 158Z"
          className="fill-card stroke-brand"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M123 163H164L172 197H131L123 163Z"
          className="fill-background stroke-brand/45"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        {/* Minimal UI preview lines on screen */}
        <rect x="131" y="169" width="24" height="5" rx="2.5" className="fill-primary/80" />
        <path
          d="M133 180H160M135 186H154M136 192H162"
          className="stroke-brand/60"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Keyboard base plate */}
        <path
          d="M126 202H189L186 207H126Z"
          className="fill-card stroke-brand"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </g>

      {/* === BARSTOOL (RIGHT) === */}
      <g>
        <path
          d="M312 282L292 358M368 282L386 358M298 330H379"
          className="stroke-brand"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <rect
          x="294"
          y="274"
          width="90"
          height="8"
          rx="3.5"
          className="fill-brand"
        />
      </g>

      {/* === MALE DEVELOPER WORKING AT DESK === */}
      <g>
        {/* Back/typing arm reaching laptop keyboard */}
        <path
          d="M303 176L246 205L189 203"
          className="stroke-brand"
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M303 176L246 205L189 203"
          className="stroke-card"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Rear trouser leg extending to floor */}
        <path
          d="M302 232L326 234L262 257L242 340L231 339L252 246Z"
          className="fill-brand stroke-brand"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Ankle cuff & floor sneaker */}
        <path d="M231 339L242 340" className="stroke-background" strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M222 343L243 340C246 343 247 351 245 356H220C219 351 220 346 222 343Z"
          className="fill-card stroke-brand"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M220 353H245" className="stroke-brand" strokeWidth="1.6" strokeLinecap="round" />

        {/* Front trouser leg resting comfortably on barstool crossbar */}
        <path
          d="M304 228L343 227C351 243 352 264 342 273L282 273L298 320L287 322L269 266C267 259 271 253 279 253L312 253Z"
          className="fill-brand stroke-brand"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Trouser pocket crease highlight */}
        <path
          d="M322 238C327 244 333 250 338 256"
          className="stroke-background/55"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        {/* Ankle cuff & crossbar sneaker */}
        <path d="M287 320L298 318" className="stroke-background" strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M277 324L299 320C302 323 303 328 300 331H274C273 328 274 325 277 324Z"
          className="fill-card stroke-brand"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M275 329H300" className="stroke-brand" strokeWidth="1.5" strokeLinecap="round" />

        {/* Casual crewneck tee torso */}
        <path
          d="M305 162C316 159 331 162 338 172C345 189 345 210 342 228H302C299 208 299 182 305 162Z"
          className="fill-card stroke-brand"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Crew collar + chest pocket line */}
        <path
          d="M309 162C315 168 323 168 328 162M310 183H318V190H310Z"
          className="stroke-brand"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Neck */}
        <path
          d="M312 146L310 163L325 164L325 146Z"
          className="fill-card stroke-brand"
          strokeWidth="1.4"
        />

        {/* Foreground bent arm cradling coffee mug */}
        <path
          d="M324 175L300 202L268 153"
          className="stroke-brand"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M324 175L300 202L268 153"
          className="stroke-card"
          strokeWidth="5.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Short sleeve cuff */}
        <path d="M311 182L318 190" className="stroke-brand" strokeWidth="1.5" strokeLinecap="round" />

        {/* Warm Coffee Mug */}
        <path
          d="M251 135H268L266 155C266 157 253 157 253 155L251 135Z"
          className="fill-brand stroke-brand"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M251 135H268V139H251Z"
          className="fill-card stroke-brand"
          strokeWidth="1.2"
        />
        <path
          d="M268 140C273 140 273 148 267 148"
          className="stroke-brand"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Animated gentle steam wisps above mug */}
        <motion.g
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [0, -3.5, 0], opacity: [0.45, 0.9, 0.45] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <path
            d="M256 128C254 123 258 119 256 114M263 127C265 122 261 118 263 113"
            className="stroke-primary/70"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Male 3/4 Profile Head, Short Textured Hair & Clean Glasses */}
        <path
          d="M304 124C302 128 300 132 302 136C303 142 309 147 316 147C324 147 331 141 331 131C331 121 324 114 315 115C308 116 305 119 304 124Z"
          className="fill-card stroke-brand"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Short textured men's hair */}
        <path
          d="M302 124C300 115 307 107 320 108C331 109 337 118 333 130L328 128C329 121 323 118 313 119C308 120 305 122 302 124Z"
          className="fill-brand"
        />
        <path
          d="M311 113C318 111 324 112 329 116"
          className="stroke-background/75"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Ear */}
        <path
          d="M327 128C330 128 330 135 326 135"
          className="stroke-brand"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        {/* Crisp glasses frame & brow/smile */}
        <path
          d="M303 126.5H312.5V131.5C312.5 132.3 311.8 133 311 133H304.5C303.7 133 303 132.3 303 131.5Z"
          className="fill-background/40 stroke-brand"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M312.5 128.5L326 129.5M306 124C307.5 123 310 123 311.5 124M306 138.5C308.5 140 311.5 139.5 313 138"
          className="stroke-brand"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
