# Building Blocks — 54 Snippets & 24 Templates

Insert from the editor: **Toolbar ▶ Insert** (`office.markdown.insertSlide`) → picker with two sections:
- **Slide layouts** (54 snippets — one slide each)
- **Presentation templates** (24 full decks — all slides)

---

## Slide layouts (54)

### Structure (8)
| ID | Title | Class | Preview |
|---|---|---|---|
| `cover` | Cover / title | `lead animate-in` | eyebrow + title + subtitle |
| `section` | Section divider | `section animate-in` | big heading + framing line |
| `agenda` | Agenda (auto) | `section agenda animate-in` | `{{agenda}}` placeholder |
| `outline` | Outline / roadmap | `section animate-in` | numbered `agenda-list` |
| `takeaways` | Key takeaways | `section animate-in` | short bolded list |
| `closing` | Closing / thanks | `closing animate-in` | thanks + links |
| `appendix` | Appendix divider | `section standout animate-in` | backup material |
| `quote` | Pull quote | `quote animate-in` | blockquote + cite |

### Text & lists (14)
| ID | Title | Class | Preview |
|---|---|---|---|
| `bullets` | Bullet list | `section` | `- item ^` |
| `stagger` | Animated bullet list | `section animate-in` | `stagger-list` ul |
| `steps` | Numbered steps | `section animate-in` | 1. 2. 3. |
| `checklist` | Task list | `section` | `- [ ] task` |
| `columns` | Two columns | `section animate-in` | `::: columns` |
| `columns3` | Three columns | `section animate-in` | `row-3` stacks |
| `split` | Split text + visual | `split animate-in` | text + placeholder |
| `split4060` | Split 40/60 | `split-40-60 animate-in` | narrow + wide |
| `centered` | Centred statement | `centered animate-in` | one big line |
| `definition` | Definition | `section animate-in` | term → meaning + callout |
| `callout` | Callout | `section animate-in` | `::: callout` |
| `alert` | Alert / warning | `section animate-in` | `callout info|ok` |
| `beamer` | Theorem blocks | `section` | `beamer-block|alert|example` |
| `exercise` | Exercise box | `section` | `exercise-box` + meta |

### Data & comparison (12)
| ID | Title | Class | Preview |
|---|---|---|---|
| `compare` | Before / after | `section animate-in` | `compare-grid` |
| `kpi` | KPI row | `section animate-in` | `kpi-grid` cards |
| `stat` | Big stat | `section animate-in` | `stat-hero` |
| `statrow` | Three big stats | `section animate-in` | `row-3` stat-hero |
| `table` | Data table | `section animate-in` | `table-wrap` |
| `matrix` | 2×2 matrix | `section animate-in` | `grid-2x2` cards |
| `swot` | SWOT grid | `section animate-in` | `swot-grid` |
| `risk` | Risks & mitigations | `section animate-in` | table |
| `pricing` | Pricing tiers | `section animate-in` | `pricing-grid` |
| `timeline` | Timeline | `section animate-in` | `timeline` steps |
| `roadmap` | Quarterly roadmap | `section animate-in` | `row-3` quarters |
| `bento` | Bento grid | `section animate-in` | `bento-grid` spans |

### Work & teams (6)
| ID | Title | Class | Preview |
|---|---|---|---|
| `status` | Status update | `section animate-in` | done/doing/blocked |
| `retro` | Retrospective | `section animate-in` | `retro-col` good/warn/act |
| `okr` | Goals / OKRs | `section animate-in` | table KRs |
| `team` | Team | `section animate-in` | `row-3` cards |
| `decision` | Decision / ask | `section animate-in` | callout + options table |
| `bibliography` | References | `section` | `bib-list` items |

### Technical (8)
| ID | Title | Class | Preview |
|---|---|---|---|
| `code` | Code with explanation | `section` | `code-window` |
| `formula` | Formula spotlight | `section` | `formula-box` |
| `inline-math` | Math-heavy | `section` | inline + display math |
| `theorem` | Theorem + proof | `section` | `beamer-block` |
| `flow` | Process flow | `section` | mermaid flowchart |
| `architecture` | Architecture diagram | `section` | mermaid graph |
| `mindmap` | Mind map | `section` | markmap fence |
| `api-table` | API reference | `section` | `table-wrap` endpoints |

### Media (3)
| ID | Title | Class | Preview |
|---|---|---|---|
| `media` | Image + caption | `section animate-in` | `media` figure |
| `image-reverse` | Image + caption (rev) | `section animate-in` | `media reverse` |
| `fullimage` | Full-bleed figure | `section` | wide figure |

### Interactive (3)
| ID | Title | Class | Preview |
|---|---|---|---|
| `fragments` | Click-to-reveal list | `section` | `- item ^` |
| `fragment-cards` | Reveal cards | `section` | `data-fragment` on cards |
| `demo` | Demo / link | `centered animate-in` | URL + bullets |

---

## Full-deck templates (24)

Use **New Presentation from Template** for a new file, or **Insert → Presentation templates** to append into the current document.

| ID | Title | Field | Theme | Slides | Summary |
|---|---|---|---|---|---|
| `basic-clean-deck` | Clean Minimal Starter | Basic & Starter | nordic | 5 | Cover, agenda, two-col, takeaways, closing |
| `basic-project-update` | Weekly Project Status | Basic & Starter | executive | 5 | Status, metrics, risks, decisions, next |
| `basic-lecture-notes` | Classroom & Seminar Notes | Basic & Starter | theorem | 5 | Title, objectives, content, exercises, refs |
| `basic-lightning-talk` | 5-Minute Lightning Talk | Basic & Starter | swiss | 5 | Hook, problem, solution, demo, CTA |
| `algebraic-geometry-showcase` | Anime Slides: Motion & Geometry | STEM & Math | anime | 18 | Full feature showcase |
| `quantum-mechanics-lecture` | Quantum Harmonic Oscillator | STEM & Math | theorem | 7 | Math-heavy lecture |
| `ml-transformer-paper` | Sparse Mixture-of-Experts Scaling | STEM & Math | obsidian | 7 | ML paper presentation |
| `distributed-systems-rfc` | Event-Sourced Ledger RFC | Engineering & Systems | obsidian | 7 | Technical RFC |
| `clinical-biotech-trial` | Phase II Biomarker Efficacy Readout | STEM & Math | swiss | 6 | Clinical trial results |
| `q4-executive-strategy` | FY27 Platform Growth & Unit Economics | Business & Strategy | executive | 7 | Strategy review |
| `product-launch-keynote` | Spatial Canvas 2.0 Product Launch | Design & Product | swiss | 6 | Product keynote |
| `urban-history-colloquium` | Civic Cartography & Rail Networks | Editorial & Humanities | monograph | 6 | Humanities talk |
| `startup-seed-pitch` | Series A Venture Pitch Deck | Business & Strategy | atelier | 7 | Investor pitch |
| `keynote-product-reveal` | Midnight Product Keynote | Design & Product | keynote | 7 | Big reveal |
| `cloud-architecture-blueprint` | Cloud Systems Blueprint | Engineering & Systems | blueprint | 7 | Architecture |
| `design-system-guidelines` | Design System & Token Audit | Design & Product | nordic | 6 | Design system |
| `beamer-cambridge-defense` | Academic Paper Defense (Beamer) | Academic & Research | beamer-madrid | 7 | Beamer-style defense |
| `metropolis-thesis-talk` | Dissertation Seminar (Metropolis) | Academic & Research | metropolis | 7 | Thesis talk |
| `strategy-swot-competitive` | SWOT & Competitive Matrix | Business & Strategy | executive | 6 | SWOT deep-dive |
| `agency-case-study` | Client Case Study & ROI | Creative & Portfolio | editorial-split | 6 | Case study |
| `workshop-sprint-retro` | Team Workshop & Sprint Retro | Workshops & Teams | nordic | 6 | Retrospective |
| `saas-pricing-packaging` | SaaS Pricing & Rollout | Design & Product | keynote | 6 | Pricing |
| `annual-impact-report` | Annual Impact & ESG Report | Editorial & Humanities | botanical-esg | 6 | ESG report |
| `engineering-postmortem` | Incident Postmortem & SRE Review | Engineering & Systems | obsidian | 6 | Postmortem |

---

## Inserting templates into an existing deck

When you choose a template from the **Insert** picker:
- **Empty document** → full template markdown (with front matter) is inserted
- **Document has content** → template front matter is stripped; slides are appended with `---` separators

This preserves your document's theme and front matter.

---

Next: [`reference.md`](./reference.md)