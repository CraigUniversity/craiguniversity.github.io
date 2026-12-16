# Craig University Image Log and Ready-to-Run Prompts

All prompts follow [`docs/CAMPUS.md`](docs/CAMPUS.md) and [`docs/CHARACTERS.md`](docs/CHARACTERS.md). Generate documentary editorial photography, late-autumn Ohio light, navy/gold accents, and no visible text beyond specified building signs. Do not generate in this pass; this is the prompt deliverable.

All images in `assets/` are original AI-generated assets created specifically for Craig University. No third-party university photography or real student likenesses are used.

| File | Description | Source | License / Rights |
| --- | --- | --- | --- |
| `assets/campus-quad.jpg` | Brick-and-ivy Midwest university campus quad in autumn | AI-generated (project asset) | Original project asset |
| `assets/hero-main-quad.jpg` | Generated homepage hero: Old Main clocktower from Pegasus Plaza | User-provided Gemini generation | Review/use approved |
| `assets/crest-reference.png` | Generated shield-and-winged-Pegasus crest reference | User-provided Gemini generation | Review/use approved |
| `assets/hero-student-library.jpg` | Editorial student portrait in wood-paneled university library | AI-generated (project asset) | Original project asset |
| `assets/hero-pegasus-1.jpg` | Damon and Elena beside Pegasus-1 in Robotics Bay B | Planned replacement | Original project asset |
| `assets/hero-pegasus.jpg` | Bronze Pegasus statue on brick university plaza | AI-generated (project asset) | Original project asset |
| `assets/hero-global-campus.jpg` | Ohio Global Innovation Center lobby | AI-generated (project asset) | Original project asset |
| `assets/pegasus-book.jpg` | Leather-bound *The Pegasus Book* with gold winged emblem | AI-generated (project asset) | Original project asset |
| `assets/lab-mrna.jpg` | Biocraigistry students examining mRNA samples in wet lab | AI-generated (project asset) | Original project asset |
| `assets/lab-ai-library.jpg` | Computer science students collaborating in AI innovation studio | AI-generated (project asset) | Original project asset |
| `assets/athletics-field.jpg` | Division III Pegasi stadium on an autumn afternoon | AI-generated (project asset) | Original project asset |
| `assets/commencement.jpeg` | Graduating Craig students in navy regalia on campus | AI-generated (project asset) | Original project asset |
| `assets/news-water-lab-2026-12.webp` | Maya Lin-Vance’s students at the Cuyahoga sensor station | Planned replacement | Original project asset |
| `assets/news-makerspace-2026-12.jpg` | Samira Patel’s hands assembling a wayfinding sign | User-provided Gemini generation | Original project asset |
| `assets/news-first-gen-2026-12.jpg` | Maya Alvarez at a first-generation dinner | User-provided Gemini generation | Original project asset |
| `assets/news-night-sky-2026-12.jpg` | Avery Chen adjusting the rooftop telescope at blue hour | User-provided Gemini generation | Original project asset |
| `assets/news-clinic-2026-12.jpg` | Health students’ hands preparing the clinic room | User-provided Gemini generation | Original project asset |
| `assets/news-lumbee-archive.jpg` | Ellis Carter and a language consultant examining labeled archive boxes | User-provided Gemini generation | Original project asset |
| `assets/news-archive-scan.jpg` | Ellis Carter examining historic photographs | User-provided Gemini generation | Original project asset |
| `assets/news-dubai-pavilion.jpg` | Craig Dubai passive-cooled brick pavilion | User-provided Gemini generation | Original project asset |
| `assets/news-palo-alto-demo.jpg` | Palo Alto Venture Lab demo day | User-provided Gemini generation | Original project asset |
| `assets/news-wii-exhibit.jpg` | Interactive Wii Art studio demonstration | User-provided Gemini generation | Original project asset |

## Aerial Campus Map Prompt (Generate Offline)

The generated asset is saved as `assets/campus-map.jpg`. The map on `campus.html` loads it automatically and aligns pins to the coordinates in `data.js`.

Prompt: editorial aerial photograph of a fictional 145-acre Midwestern university campus in Chagrin Falls, Ohio, viewed from a high oblique angle, historic red-brick clocktower at the center, tree-lined quad, visible library, science hall, athletic field, river and wooded hills beyond, early autumn, believable campus planning, subtle paths and rooftops, natural afternoon light, horizontal 16:9 composition, no logos, no readable text, no watermark.

All story assets in `data.js` have an asset-specific slot and alt description. The remaining water-lab and commencement slots are still marked as planned because no matching source image was present in `imagesforyou`.

## Copy/paste prompt catalog

### Replacement campus map prompt

Use case: photorealistic-natural / architectural site plan
Asset type: interactive campus-map background for a university website, 16:9 landscape
Primary request: Create a realistic oblique aerial campus photograph of the fictional Craig University campus in Chagrin Falls, Ohio, designed to function as the background for an interactive web map. The campus must feel like a complete, walkable 145-acre university rather than a tiny cluster of buildings. Show a broad historic central quad, multiple residential neighborhoods, academic buildings, athletic grounds, tree-lined pedestrian paths, service roads, and a wooded Ohio creek at the eastern edge. The image should read as one coherent campus seen from a high drone angle, with enough open space and surrounding context for building pins and labels to be placed over it.
Scene/backdrop: North-up orientation, late-autumn Ohio, red and gold deciduous trees, mature maples, brick paths, pale stone walls, ivy, lawns, and a believable mix of historic and contemporary university buildings. Old Main with its brick clocktower anchors the north edge; Pegasus Plaza and a bronze Pegasus statue sit at the center; Founders Library is west; Craig Hall is northeast; the low glass-and-navy Robotics Bay B is east; Pegasus Hall and Founders Loft residence halls occupy the south-central residential district; South Lawn is southwest; Pegasus Field and a modest brick fieldhouse are southeast; the glass-and-brick Global Innovation Center is northwest.
Composition/framing: Wide 16:9 oblique aerial view, enough breathing room around the campus perimeter, buildings large enough to be recognizable, clear pedestrian circulation, no extreme fisheye lens, no tiny dollhouse campus, no empty foreground swallowing the university. Keep the central quad and all ten named locations visible at once, with residential halls unmistakably present.
Lighting/mood: Natural late-afternoon Ohio light after a clear day, realistic shadows, warm brick and muted green lawns, calm documentary university communications photography.
Color palette: red brick, pale Ohio limestone, navy doors and accents, restrained gold details, cream paths, green lawns, rust and amber foliage, blue-gray creek.
Constraints: This is a fictional institution; do not copy a real university campus. Keep the geometry consistent with `docs/CAMPUS.md`. No readable text, no logos, no labels, no invented clocktowers besides Old Main, no tropical vegetation, no Dubai architecture in Ohio, no sports mega-stadium, no skyscrapers, no duplicated buildings, no contradictory seasons, no watermark. Leave clear visual space for overlay pins.

These are the actual generation prompts. The short table above is only the asset index; use the prompts below when creating replacements. Every prompt inherits: **documentary editorial photography, 16:9 landscape, late-autumn Ohio light unless another location is named, navy-and-gold accents, no watermark, no invented university logos, no readable text except the specified sign, no generic Ivy League tower, and no duplicated faces from another slot.**

### Campus and hero slots

**`assets/campus-map.jpg`** — North-up illustrated aerial map of the fictional 145-acre Craig University campus in Chagrin Falls, Ohio. Place red-brick Old Main and its brick clocktower at north, Pegasus Plaza at center, pale stone-and-ivy Founders Library west, Craig Hall northeast, low modern Robotics Bay B east, South Lawn southwest, Pegasus Field southeast, and the glass-and-brick Global Innovation Center northwest. Show paths and approximate walking relationships clearly. Must not show Dubai skyline, tropical plants, a second clocktower, or readable labels beyond the requested map pins.

**`assets/campus-quad.jpg`** — Camera standing at Pegasus Plaza facing north across brick pavers in late-November late-afternoon light. Old Main’s three-storey red-brick facade and brick clocktower are centered beyond the quad; the Mule Memorial is visible at the north steps; ivy and navy/gold wayfinding sit at the edges. Must not show a stone library in front, a modern skyscraper, or a horse statue other than the distant Plaza statue.

**`assets/hero-pegasus.jpg`** — Camera south of the bronze Pegasus statue on Pegasus Plaza, looking north-west at dusk. The statue is centered on brick pavers with Old Main’s brick clocktower behind it; the statue’s LEFT wing is visibly worn bright from student rubbing. Must not mirror the worn wing, add wings to students, or use a generic horse monument.

**`assets/hero-student-library.jpg`** — Over-the-shoulder documentary shot from behind Maya Alvarez inside Founders Library on a rainy November morning. Show pale Ohio stone arches, dark wood shelves, ivy through a tall window, her mustard cardigan and blue scholarship folder, and no posed smile. Must not show lab equipment, a robot, a commencement crowd, or a second person with the same face.

**`assets/hero-pegasus-1.jpg`** — Camera outside the open garage door of low modern Robotics Bay B in clear November morning light. Damon Brooks and Elena Rostova wear hard hats over hoodies and stand beside the electric autonomous shuttle Pegasus-1; Damon’s laptop has small transit stickers, Elena holds a diagnostic cable. Must not contain the word “Bro,” a library, a tall futuristic campus, or a professional auto showroom.

**`assets/hero-global-campus.jpg`** — Camera inside the Ohio Global Innovation Center lobby on a rainy late-autumn evening, facing the glass-and-brick facade and a wall exchange map. Show navy furnishings, a gold compass mark, and restrained institutional design. Must not show Dubai architecture, a donor envelope, a palm tree, or a Silicon Valley skyline.

**`assets/pegasus-book.jpg`** — Close tabletop still life in Founders Library, late afternoon: a leather-bound copy of *The Pegasus Book of Traditions*, gold winged emblem, brick-and-ivy campus visible softly through the window, one navy bookmark. Must not show a person’s face, a real university seal, or unrelated lab tools.

**`assets/lab-mrna.jpg`** — Camera over Devon Brooks’s shoulder in Craig Hall’s basement wet lab on a cold November afternoon. He wears a green lab coat and works beside a salamander terrarium, pipette, and yellow legal pad marked “humidity”; show hands and equipment more prominently than a portrait. Must not show Damon, Pegasus-1, library shelves, or a smiling stock scientist.

**`assets/lab-ai-library.jpg`** — Wide over-the-shoulder scene in the Craigputer Science AI studio, December afternoon: two students review a campus advising model on monitors, Founders Library stone and ivy visible through the window, restrained navy equipment and a warm pretzel on the table. Must not show a humanoid robot, a lab coat, or readable private data.

**`assets/athletics-field.jpg`** — West sideline of Pegasus Field at late-autumn golden hour. Jordan Vance, a tall Black athletics director with shaved head, warm-up jacket, whistle, and clipboard marked “honestly, fine,” speaks with a mixed Division III team; modest brick fieldhouse and navy/gold bleachers behind them. Must not look like a professional stadium.

**`assets/commencement.jpeg`** — Wide South Lawn commencement scene in late spring, navy regalia, Old Main’s brick clocktower in the distance, families standing behind a simple platform. Must not show archive boxes, language-study props, or a Dubai pavilion.

### News slots

**`assets/news-water-lab-2026-12.jpg`** — Low camera beside the Cuyahoga field station in cold December light. Maya Lin-Vance’s students collect a water sample beside a modest sensor mast and labeled case; show gloved hands, river texture, and practical field clothing. Must not show the Main Quad, ocean, or a posed group portrait.

**`assets/news-makerspace-2026-12.jpg`** — Camera close on Samira Patel’s hands assembling a wooden South Quad wayfinding sign inside Pegasus Workshop on a gray November afternoon; include clamps, sawdust, screen-printing tools, and one carefully repaired lamp. Must not show a finished campus sign with invented words or a library scene.

**`assets/news-first-gen-2026-12.jpg`** — Warm December evening in a Craig Hall dining room: Maya Alvarez in a mustard cardigan sits beside two students and Ellis Carter at a first-generation advising dinner, blue scholarship folder on the table, candid conversation rather than a smile-at-camera pose. Must not say Welcome Week or show summer decorations.

**`assets/news-night-sky-2026-12.jpg`** — Rooftop observatory at blue hour in December, Avery Chen in a red windbreaker adjusts a telescope while another student checks a star chart, frost on the railing and Chagrin Falls lights below. Must not show autumn leaves, a telescope pointed indoors, or astrology symbols.

**`assets/news-clinic-2026-12.jpg`** — Evening documentary close-up of health students’ hands preparing a supervised Craig Community Health Clinic room, instruments arranged neatly, warm practical light, no patient faces or identifying paperwork. Must not look like a hospital advertisement.

**`assets/news-archive-scan.jpg`** — Founders Library archive table in soft November light: Ellis “Mule” Carter in brown cardigan and thick spectacles uses cotton gloves while a community visitor examines labeled historic campus photographs. Must not use commencement imagery, caricature a language community, or invent names on documents.

**`assets/news-lumbee-archive.jpg`** — Respectful collaborative archive scene in Founders Library: Ellis Carter and a Lumbee community language consultant review labeled oral-history recordings and transcripts, hands and listening equipment in focus, neutral documentary posture. Must not use a joke framing, commencement photo, invented ceremonial clothing, or claim ownership over community knowledge.

**`assets/news-pegasus-1.jpg`** — Same canonical Robotics Bay B architecture as the Pegasus-1 hero but a distinct camera position from the south-east approach; Damon Brooks and Elena Rostova inspect a wheel sensor while the open garage frames brick campus beyond. Must not reuse the hero composition or show “Bro.”

**`assets/news-dubai-pavilion.jpg`** — Craig Dubai architecture cohort in shade beside a passive-cooled porous-brick pavilion under Gulf afternoon light; show students measuring airflow and the pavilion’s wind-tower geometry. Must not show Ohio autumn foliage or Old Main’s clocktower.

**`assets/news-palo-alto-demo.jpg`** — Craig Palo Alto demo day, over Samira Patel’s shoulder as she presents a restrained one-slide prototype pitch to a small audience; Leo Grant holds a foam case containing a butter-knife prototype, clean innovation-hub interior, no hype-wall slogans. Must not show Ohio ivy or a recognizable real company logo.

**`assets/news-wii-exhibit.jpg`** — School of Architecture studio in December: Avery Chen demonstrates an interactive Wii Art installation with a properly secured wrist strap, audience behind a safety line, motion blur and floor plan visible. Must not show an unrestrained controller, a broken screen, or a generic gaming lounge.
