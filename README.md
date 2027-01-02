# Mina.ai - AI 3D Packaging Design Studio

Real-time 3D packaging design, procedural CAD dieline generation, and AI-assisted packaging engineering suite.

## Features

- Real-Time 3D Studio: Interactive Three.js procedural packaging engine with live 3D viewing, camera controls, dynamic material shaders, and custom Three.js code execution sandbox.
- Multi-Category Structural Packaging: Support for folding cartons, rigid boxes, canisters, shopping bags with handles, slide drawer boxes, and custom structures.
- CorelDRAW Export (.cdr): Native binary PKZIP CorelDRAW dielines with 1:1 millimeter scale, Red (#FF0000) 0.076mm hairline cut rules, and Cyan (#00AEEF) crease rules.
- AutoCAD / Laser Die Export (.dxf): Industry-standard DXF R12 dielines for CNC laser cutters, steel-rule die makers, and CAD software.
- AI Packaging Partner: multi-provider AI with real tool calling and streaming. Supported providers: **Google Gemini**, **OpenAI** (Responses API), **Anthropic Claude** (Messages API, direct browser access) and **OpenRouter** (hundreds of tool-capable models). Pick the provider, key and model in Admin → AI Settings; every provider drives the same 19 validated design tools.
- Custom AI providers: add your own providers in Admin → AI Settings → **Add custom provider** — any OpenAI-compatible (Chat Completions), Anthropic Messages or Gemini-format API, with base URL, optional API key (none needed for local Ollama / LM Studio), Bearer / custom-header / no auth, extra headers, free-text model ID plus **Load models** and **Test**. Presets prefill verified base URLs for Groq, Together, Mistral, DeepSeek, xAI, Fireworks, Perplexity, Z.ai (GLM), Ollama Cloud, Ollama and LM Studio. Custom providers reuse the built-in adapters (real tool calling, streaming, abort, retries and timeouts), fall back to non-streaming or text-only when a server can't stream or take images, and explain CORS and missing tool support in plain words.
- Magic Build: describe a product in one sentence (e.g. "matte black luxury perfume box with gold foil logo") and the AI picks the shape, dimensions, materials, texture, colours, typography and artwork, building it live in the 3D studio. Start it from Home or from the Studio chat.
- Compact live AI status: a short animated status line ("Thinking…", "Applying edits…") while the AI works, then a one-line summary such as "Edited: colour · front text · texture" plus two watermarked screenshots of the result (click to enlarge and download). Raw tool calls stay out of the chat (console debug only).
- Production Templates: Built-in library of retail bags, folding cartons, luxury presentation boxes, and mailers.

## Project Structure

- `New/`: Vite + React + TypeScript 3D Packaging Studio application.
  - `New/src/pages/Studio.tsx`: Real-time studio workspace.
  - `New/src/components/ProductScene.tsx`: 3D procedural Three.js rendering engine and code sandbox.
  - `New/src/lib/gemini.ts`: AI assistant entry points (`chatWithAI`, `chatWithGemini`).
  - `New/src/lib/ai/`: provider-neutral agent loop, tool runner, prompt compaction and one lazy-loaded adapter per API format (`providers/gemini.ts`, `openai.ts`, `anthropic.ts`, `chat-completions.ts` shared by OpenRouter and OpenAI-compatible custom providers, `openrouter.ts`); `custom.ts` turns a saved custom provider into an endpoint (URL, auth, headers).
  - `New/src/lib/cdr-export.ts`: CorelDRAW export pipeline.
  - `New/src/lib/dxf-export.ts`: AutoCAD DXF packaging CAD exporter.
  - `New/scripts/generate-cdr.ps1`: CorelDRAW COM automation engine for native binary .cdr files.
  - `New/SKILL.md`: Technical reference for Three.js packaging modeling and custom code generation.
  - `New/templets.md`: Structural dieline formulas and dimensions guide.
- `src/`: Next.js packaging platform components and routes.

## Getting Started

### 3D Packaging Studio (New)

```bash
cd New
npm install
npm run dev
```

The studio will be available at `http://localhost:5173`.

### Main Platform

```bash
npm install
npm run dev
```

Available at `http://localhost:3000`.

## Roadmap: Next Upgrades

Planned work, in rough priority order. Items get checked off as they ship.

### 1. Performance and bug fixes (first)
- [ ] Fix lag in the 3D Studio (heavy re-renders, large 3D bundle ~725 kB, slow model switching)
  - [x] Shadows are only recalculated when the model or its animation changes, not on every orbit frame (smoother dragging and auto-rotate)
  - [x] Lint-clean render code: no state updates inside effects or impure calls during render (fewer cascading re-renders)
  - [x] The 3D scene is memoized so typing in chat no longer re-renders it
  - [x] Chat composer moved into its own memoized panel: typing no longer re-renders the whole Studio page
  - [x] Chat message list moved into its own memoized component: streaming replies and palette changes no longer re-render every past message
  - [x] Top bar and Export menu moved into their own memoized components (the menu owns its open state, closes on outside click / Escape)
  - [x] Tool dock moved into its own memoized component (one open drawer at a time, no re-render while typing or streaming)
  - [x] Type / Material / Artwork drawers moved into their own memoized component (no re-render while typing or streaming in chat)
  - [x] Specs and 3D-code drawers moved into their own memoized component (no re-render while typing or streaming in chat)
  - [x] Shot preview (lightbox) moved into its own memoized component with a global Escape-to-close
  - [x] 3D canvas toolbar (camera, lid, top, handles, auto-rotate, reset) moved into its own memoized component; Templates modal close handler is now stable
  - [x] Design spec strip and details panel moved into their own memoized component
  - [x] Chat reference palette and quick-suggestion chips moved into their own memoized components with stable handlers
  - [x] Left-panel empty state ("What are we making?" and starter ideas) moved into its own memoized component with a stable handler
  - [x] Magic Build card and the 2D view tabs moved into their own memoized components
  - [x] Preview tags and the bottom actions (Export / Order) moved into their own memoized components
  - [x] Chat header and the thinking bubble moved into their own memoized components (Studio.tsx now ~790 lines)
  - [x] Chat footer (reference-image input and keyboard hint) moved into its own memoized component
  - [x] Build overlay (live build screen) is memoized with stable handlers and owns its own refine-input text, so typing there no longer re-renders the Studio page
  - [ ] Keep splitting the Studio page into memoized panels (remaining: 2D/3D workspace wrapper)
  - [x] Lower the render resolution while orbiting and restore full sharpness when the model is still
  - [x] Load the 75 kB font manifest only when the first font is needed (already lazy)
- [x] Smooth, instant switching between pages, shapes and projects (no long loading): the Studio and its 3D engine are prefetched while the browser is idle and on link hover, and the page-exit animation is twice as fast
- [ ] Fix UI bugs across the website (layout glitches, broken states, mobile issues)
  - [x] Studio: the floating tool dock no longer covers Export / Order, and the design-details panel follows the theme (was white in dark mode)
  - [ ] Check Home, Projects, Admin and the editor drawers at mobile widths (390 px) and in light mode
- [x] Remove third-party session-recording / tracking scripts from `New/index.html` and fix the light `theme-color` (the browser bar now matches dark mode from the first paint)
- [x] Fix the build progress bar starting at 100% on a second build, and the `check:ai` test that still expected unknown texture names to fail
- [ ] Visual QA pass on Home, Projects, Studio, Admin and all editor drawers

### 2. Animations and colors
- [ ] Rework transition, loading and switching animations so they feel smooth and premium
- [ ] Refresh the color palette (better contrast, nicer gradients, consistent accents)
- [ ] Wire the animated AI cursor (`mina:build-step`) to the engine's `playBuild` / `onBuildProgress` so the cursor really builds the model

### 3. Texture library (100+ textures)
- [x] Built-in library of 156 textures and patterns (62 material finishes + 44 colourful patterns + 12 solid colours + 12 gradients)
- [x] Grow the library past 100+ with solid colours and gradients packs
- [x] Metallic foil gradients (8) and festive / kids gradients (Eid, Diwali, Christmas, winter, pastel, rainbow): library now 136
- [x] Festive and kids motif patterns: Eid crescents, diyas, snowmen, Christmas trees, fireworks, paw prints, shapes, clouds, rainbows, balloons, party dots, candy stripes (library now 148)
- [x] More motif packs: Ramadan lanterns, Halloween pumpkins and bats, birthday cupcakes, dino eggs, space planets, ocean fish, farm chicks (library now 156)
- [x] Valentine hearts, Easter eggs, floral bouquets, wedding florals, Islamic geometric tiles and school doodles (library now 162)
- [x] Sports balls, coffee doodles, baby shower, Holi colour splash, Lunar New Year and spice patterns (library now 168)
- [x] Parents day hearts, bakery doodles, Diwali rangoli, graduation, travel stamps and tropical leaves (library now 174)
- [x] Eid Mubarak gold, Navratri garba, pets, retro 70s, art deco gold fans and kawaii food patterns (library now 180)
- [x] Marble swirls, Memphis 80s, sushi, mandala, wedding lace and retro polka patterns (library now 186)
- [x] Batik waves, ikat diamonds, watercolor washes, vintage botanical and Hajj/Umrah gold patterns (library now 191)
- [x] Gingham, houndstooth, terrazzo, paisley, art nouveau and toile patterns (library now 197)
- [x] Argyle, highland tartan, leopard, zebra, tie-dye and chinoiserie patterns (library now 203)
- [x] Brocade, snakeskin, camouflage, polka stars, geometric kilim and blue ocean wave patterns (library now 209)
- [x] Herringbone, quatrefoil, mud-cloth, cheetah and bandana paisley patterns (library now 214)
- [x] Chevron, shibori, ogee, pinstripe and scallop patterns (library now 219)
- [x] Greek key, Moroccan tile, red plaid, gold starburst and bamboo patterns (library now 224)
- [x] Art deco scales, burgundy damask, polka grid, woven basket and floral chintz patterns (library now 229)
- [x] Quilted diamonds, seigaiha waves, pineapples, tiny ditsy florals and mosaic tiles (library now 234)
- [x] Polka hearts, geo triangles, retro diner checks, lotus blooms and peacock feathers (library now 239)
- [x] Aztec stripes, retro rainbows, holly and berries, sunflowers and cherry blossoms (library now 244)
- [x] Strawberries, stars and moons, western bandana, vintage map and polka dot ribbons (library now 249)
- [x] Persian rug medallions, mermaid scales, retro floral wallpaper, comic halftone dots and football pitch patterns (library now 254)
- [x] Zodiac constellations, Japanese koi pond, nautical rope and anchors, folk art birds and art deco skyline patterns (library now 259)
- [x] Scandinavian folk florals, Day of the Dead sugar skulls, safari giraffe spots, vintage postage stamps and mehndi henna patterns (library now 264)
- [x] Ankara wax print, Delft blue tiles, vintage playing cards, candy canes and retro diner jukebox patterns (library now 269)
- [x] Hawaiian hibiscus, circuit board, bees and honeycomb, mushrooms and ferns and Ramadan moon lanterns patterns (library now 274)
- [x] Desert cacti, vintage tea party, retro space age, vintage bicycles and travel-poster sunburst patterns (library now 279)
- [x] Vintage trains, seaside beach huts, retro cameras, garden herbs and art deco peacocks patterns (library now 284)
- [x] Vintage cars, lighthouses, retro radios, wildflower meadow and teal art deco fans patterns (library now 289)
- [x] Vintage typewriters, hot air balloons, retro telephones, seashell collection and sewing notions patterns (library now 294)
- [x] Ice cream cones, retro TVs, garden gnomes, paper kites and vintage sewing machines patterns (library now 299)
- [x] Night owls, teapots, retro lunchboxes, vintage record players and pixel hearts patterns (library now 304)
- [x] Vintage clocks, rubber ducks, pixel stars, birdhouses and vintage box cameras patterns (library now 309)
- [x] Retro arcade, wind chimes, vintage keys, paper boats and tiny cacti pots patterns (library now 314)
- [x] Origami cranes, pressed flowers, vintage lanterns, retro roller skates and mini bonsai patterns (library now 319)
- [x] Vintage sailboats, wooden toys, vintage umbrellas, tiny planets and retro bicycles pack 2 patterns (library now 324)
- [x] Origami crane motif is more bird-like (taller neck and tail)
- [ ] Next motif ideas: Japanese cherry koi pack 2, vintage kites pack 2, retro typewriter keys, tiny lighthouses pack 2, vintage hats, paper lanterns
- [ ] Import textures from free texture websites (CC0 sources such as Poly Haven, ambientCG) with search inside the Studio
- [ ] Upload your own texture or image and map it on any face
- [ ] Texture controls: scale, rotate, offset, tint, roughness, metallic

### 4. Full design editing + CorelDRAW editable export
- [ ] Every part of the design is editable: text, fonts, colors, logos, images, shapes, patterns, per-panel artwork
- [ ] Text stays real editable text in CorelDRAW (not flattened), with fonts embedded or listed
- [ ] Layers kept in the export: Cut, Crease, Bleed, Artwork, Text, so everything can be customized in CorelDRAW
- [ ] Also export editable SVG and PDF (vector) alongside .cdr and .dxf

### 5. New product categories
- [ ] 3 more box styles (e.g. magnetic closure gift box, cake/bakery box with window, shoulder-and-neck rigid box)
- [ ] Wedding cards and invitations (flat, folded, gatefold, with envelope and pocket)
- [ ] Business cards (standard, square, rounded corners, foil and emboss preview)
- [ ] Labels and stickers (round, rectangle, die-cut, bottle and jar wraps)
- [ ] More print items: hang tags, thank-you cards, flyers, box sleeves and belly bands

### 6. More features
- [x] AI design generator: describe a product and get full artwork, colors and texture picks (Magic Build)
- [x] Multi-provider AI: Gemini, OpenAI, Anthropic Claude and OpenRouter with per-provider keys, models and key tests
- [x] Custom AI providers: add any OpenAI-compatible, Anthropic- or Gemini-format endpoint (presets for Groq, Together, Mistral, DeepSeek, xAI, Fireworks, Perplexity, Z.ai, Ollama Cloud, Ollama, LM Studio) with custom auth, headers, model loading and a live test
- [ ] Optional small proxy for providers that block direct browser (CORS) calls
- [x] Compact live AI status line, change summaries and watermarked result screenshots instead of raw tool output
- [x] Faster AI: streaming replies, frame-batched UI updates, cancel-on-new-message, parallel read-only tools, compacted prompts and history, timeouts and retry with backoff
- [ ] Template marketplace with ready-made designs for every category
- [ ] Photo-real mockup renders (PNG / high-res) for sharing and marketing
- [ ] Undo/redo history and autosave for every edit
- [ ] Instant price quote based on size, material, quantity and finish

### Ongoing
This roadmap is updated daily with new features and enhancements as work continues.
