function slide(body, cls) {
    const header = cls ? `<!-- _class: ${cls} -->\n\n` : '';
    return `${header}${body.trim()}\n`;
}

const SLIDE_SNIPPETS = [
    {
        id: 'cover',
        category: 'Structure',
        title: 'Cover / title',
        description: 'Hero title slide with eyebrow, title and subtitle',
        preview: 'lead · eyebrow + title + subtitle',
        themeId: 'nordic',
        markdown: slide(
            `<span class="eyebrow">Team · Quarter</span>

# Deck title

Subtitle — the one-line promise of this deck.

Presenter Name · Date`,
            'lead animate-in',
        ),
    },
    {
        id: 'section',
        category: 'Structure',
        title: 'Section divider',
        description: 'Chapter break that introduces the next block',
        preview: 'section · big heading + framing line',
        markdown: slide(
            `## Section name

One sentence framing what follows.`,
            'section animate-in',
        ),
    },
    {
        id: 'agenda',
        category: 'Structure',
        title: 'Agenda (auto)',
        description: 'Two-column agenda built from every slide heading',
        preview: 'section · {{agenda}} placeholder',
        markdown: slide(
            `# Agenda

{{agenda}}`,
            'section agenda animate-in',
        ),
    },
    {
        id: 'outline',
        category: 'Structure',
        title: 'Outline / roadmap of the talk',
        description: 'Numbered agenda with hand-written descriptions',
        preview: 'agenda-list · numbered items',
        markdown: slide(
            `# Outline

::: agenda-list
::: agenda-item
<span class="agenda-num">01</span>
**Context** — why this matters now
:::
::: agenda-item
<span class="agenda-num">02</span>
**Approach** — what we are building
:::
::: agenda-item
<span class="agenda-num">03</span>
**Evidence** — what the numbers say
:::
::: agenda-item
<span class="agenda-num">04</span>
**Ask** — what we need from you
:::
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'takeaways',
        category: 'Structure',
        title: 'Key takeaways',
        description: 'Three or four summary points to land the message',
        preview: 'section · short bolded list',
        markdown: slide(
            `# Key takeaways

- **Speed wins.** Deploys dropped from 45m to 8m.
- **Reliability follows.** Zero Sev-1s for six straight weeks.
- **Cost compounds.** 42% lower cost per request.`,
            'section animate-in',
        ),
    },
    {
        id: 'closing',
        category: 'Structure',
        title: 'Closing / thanks',
        description: 'Final slide with contact details and next step',
        preview: 'closing · thanks + links',
        themeId: 'keynote',
        markdown: slide(
            `<span class="eyebrow">Next steps</span>

# Thanks — questions?

- Repo: \`github.com/your-org/your-repo\`
- Contact: you@example.com`,
            'closing animate-in',
        ),
    },
    {
        id: 'appendix',
        category: 'Structure',
        title: 'Appendix divider',
        description: 'Marks supporting / backup material after the talk',
        preview: 'section · backup material',
        markdown: slide(
            `<span class="eyebrow">Backup</span>

# Appendix

Extra detail for the questions you already know are coming.`,
            'section standout animate-in',
        ),
    },
    {
        id: 'quote',
        category: 'Structure',
        title: 'Pull quote',
        description: 'Large centred statement with attribution',
        preview: 'quote · blockquote + cite',
        markdown: slide(
            `> The best architecture is the one your team can explain in one minute.

<cite>Engineering principle</cite>`,
            'quote animate-in',
        ),
    },

    {
        id: 'bullets',
        category: 'Text & lists',
        title: 'Bullet list',
        description: 'Simple unordered points, optionally revealed on click',
        preview: 'section · - item ^',
        markdown: slide(
            `## What we heard

- Latency spikes during peak hours ^
- Onboarding takes too long ^
- Nobody trusts the dashboard ^`,
            'section',
        ),
    },
    {
        id: 'stagger',
        category: 'Text & lists',
        title: 'Animated bullet list',
        description: 'Bullets that stagger in as the slide appears',
        preview: 'stagger-list · animated ul',
        markdown: slide(
            `## How it works

::: stagger-list
- Ingest the event stream
- Normalise into a common schema
- Serve from the read model
- Alert on SLO breach
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'steps',
        category: 'Text & lists',
        title: 'Numbered steps',
        description: 'Ordered sequence for a process or procedure',
        preview: 'section · 1. 2. 3.',
        markdown: slide(
            `## Migration in three steps

1. **Freeze** — stop new schema changes for one week.
2. **Dual-write** — mirror traffic to the new store.
3. **Cut over** — flip reads, then decommission.`,
            'section animate-in',
        ),
    },
    {
        id: 'checklist',
        category: 'Text & lists',
        title: 'Checklist',
        description: 'Task-list checkboxes for readiness or scope',
        preview: 'section · - [ ] task',
        markdown: slide(
            `## Launch readiness

- [x] Load test at 3x peak
- [x] Runbook written and reviewed
- [ ] Rollback drill scheduled
- [ ] Status page draft approved`,
            'section',
        ),
    },
    {
        id: 'columns',
        category: 'Text & lists',
        title: 'Two columns',
        description: 'Side-by-side comparison or split explanation',
        preview: 'section · ::: columns',
        markdown: slide(
            `## Two perspectives

::: columns
::: col
### The problem

- Manual releases
- No shared metrics
- Ad-hoc reviews
:::
::: col
### The fix

- Automated pipeline
- Unified dashboards
- Standard review gates
:::
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'columns3',
        category: 'Text & lists',
        title: 'Three columns',
        description: 'Three parallel points or pillars',
        preview: 'section · row-3 of stacks',
        markdown: slide(
            `## Three pillars

::: row-3
::: stack
### Speed

Ship changes in minutes, not days.
:::
::: stack
### Reliability

Guardrails that keep systems healthy.
:::
::: stack
### Clarity

One source of truth for every team.
:::
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'split',
        category: 'Text & lists',
        title: 'Split text + visual',
        description: 'Text on one side, figure or code on the other',
        preview: 'split · text + placeholder',
        markdown: slide(
            `<div class="stack">

### The idea

Explain the concept in two short paragraphs, then point at the
visual so the audience has somewhere to look while you talk.

- Keep it to one idea
- Let the visual carry the detail

</div>

<div class="stack">

<div class="figure-caption">Diagram placeholder</div>

<div class="formula-box" style="min-height:180px;display:flex;align-items:center;justify-content:center;">
Replace with your figure
</div>

</div>`,
            'split animate-in',
        ),
    },
    {
        id: 'split4060',
        category: 'Text & lists',
        title: 'Split 40/60 (narrow + wide)',
        description: 'Narrow text column beside a wide visual',
        preview: 'split-40-60',
        markdown: slide(
            `<div class="stack">

### Why 40/60

Give the visual more room when the chart, screenshot or code is the point.

</div>

<div class="stack">

::: card
**Wide panel** — charts, screenshots and long code belong here.
:::

</div>`,
            'split-40-60 animate-in',
        ),
    },
    {
        id: 'centered',
        category: 'Text & lists',
        title: 'Centred statement',
        description: 'Single centred message for emphasis',
        preview: 'centered · one big line',
        markdown: slide(
            `# One sentence.

Everything else on this slide is optional.`,
            'centered animate-in',
        ),
    },
    {
        id: 'definition',
        category: 'Text & lists',
        title: 'Definition',
        description: 'Term plus plain-language explanation',
        preview: 'section · term → meaning',
        markdown: slide(
            `## Definition

**Event sourcing** — persist every state change as an immutable
sequence of events, then derive current state by replaying them.

::: callout info
Trade-off: reads become a projection problem, writes stay simple.
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'callout',
        category: 'Text & lists',
        title: 'Callout',
        description: 'Highlighted box for the one idea that matters',
        preview: 'section · ::: callout',
        markdown: slide(
            `## Key idea

::: callout
**Design for failure.** Systems that surface errors quickly stay
healthy longer than systems that hide them.
:::

Add one line of supporting context underneath.`,
            'section animate-in',
        ),
    },
    {
        id: 'alert',
        category: 'Text & lists',
        title: 'Alert / warning',
        description: 'Accent-tinted warning or confirmation box',
        preview: 'callout info|ok',
        markdown: slide(
            `## Before you proceed

::: callout info
**Heads up:** schema changes require a dual-write window of at least 48 hours.
:::

::: callout ok
**Confirmed:** rollback is a single config flag, tested weekly.
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'beamer',
        category: 'Text & lists',
        title: 'Theorem / note blocks (Beamer style)',
        description: 'Titled blocks for definitions, alerts and examples',
        preview: 'beamer-block|alert|example',
        markdown: slide(
            `::: beamer-block
::: beamer-block-title
Lemma
:::
::: beamer-block-body
Every finite integral domain is a field.
:::
:::

::: beamer-alert
::: beamer-block-title
Warning
:::
::: beamer-block-body
This proof assumes commutativity.
:::
:::

::: beamer-example
::: beamer-block-title
Example
:::
::: beamer-block-body
\`ℤ\` is not a field, \`ℤ/nℤ\` is when \`n\` is prime.
:::
:::`,
            'section',
        ),
    },
    {
        id: 'exercise',
        category: 'Text & lists',
        title: 'Exercise / try-it box',
        description: 'Practice problem with a metadata label',
        preview: 'exercise-box · exercise-meta',
        markdown: slide(
            `## Your turn

::: exercise-box
::: exercise-meta
Exercise · 5 minutes
:::
Compute the reduced Gröbner basis of \`⟨x² − y, x³ − z⟩\` with
lexicographic order. Compare with your neighbour's answer.
:::`,
            'section',
        ),
    },

    {
        id: 'compare',
        category: 'Data & comparison',
        title: 'Before / after',
        description: 'Two labelled states side by side',
        preview: 'compare-grid · before|after',
        markdown: slide(
            `## Before and after

::: compare-grid
::: compare-card
<span class="compare-label before">Before</span>

- Manual releases
- No shared metrics
- Ad-hoc reviews
:::
::: compare-card
<span class="compare-label after">After</span>

- Automated pipeline
- Unified dashboards
- Standard review gates
:::
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'kpi',
        category: 'Data & comparison',
        title: 'KPI row',
        description: 'Headline metrics with deltas and progress meters',
        preview: 'kpi-grid · kpi-card',
        markdown: slide(
            `## By the numbers

::: kpi-grid
::: kpi-card
<span class="kpi-label">Latency</span>
<span class="kpi-value" data-count-to="120" data-suffix="ms">120ms</span>
<span class="kpi-delta up">Down 38% QoQ</span>
<div class="meter"><div class="meter-fill" style="width:78%"></div></div>
:::
::: kpi-card
<span class="kpi-label">Availability</span>
<span class="kpi-value" data-count-to="99.95" data-suffix="%">99.95%</span>
<span class="kpi-delta up">Above SLO</span>
<div class="meter"><div class="meter-fill" style="width:92%"></div></div>
:::
::: kpi-card
<span class="kpi-label">Error budget</span>
<span class="kpi-value" data-count-to="64" data-suffix="%">64%</span>
<span class="kpi-delta down">Burned this month</span>
<div class="meter"><div class="meter-fill" style="width:64%"></div></div>
:::
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'stat',
        category: 'Data & comparison',
        title: 'Big stat',
        description: 'One dominant number with a caption',
        preview: 'stat-hero · stat-num',
        markdown: slide(
            `## The headline

::: stat-hero
<span class="stat-num" data-count-to="8" data-suffix="m">8m</span>
<span class="stat-caption">Median deploy time, down from 45 minutes</span>
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'statrow',
        category: 'Data & comparison',
        title: 'Three big stats',
        description: 'Row of hero numbers for a results slide',
        preview: 'row-3 · stat-hero ×3',
        markdown: slide(
            `## Results at a glance

::: row-3
::: stat-hero
<span class="stat-num">-75%</span>
<span class="stat-caption">P95 latency</span>
:::
::: stat-hero
<span class="stat-num">-82%</span>
<span class="stat-caption">Deploy time</span>
:::
::: stat-hero
<span class="stat-num">0</span>
<span class="stat-caption">Sev-1 incidents</span>
:::
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'table',
        category: 'Data & comparison',
        title: 'Data table',
        description: 'Bordered, striped table in a framed card',
        preview: 'table-wrap · markdown table',
        markdown: slide(
            `## Results

::: table-wrap

| Metric | Before | After | Change |
|---|---|---|---|
| P95 latency | 480ms | 120ms | -75% |
| Deploy time | 45m | 8m | -82% |
| Sev-1s | 4 | 0 | -100% |
| Cost / 1k req | $0.42 | $0.24 | -43% |

:::`,
            'section animate-in',
        ),
    },
    {
        id: 'matrix',
        category: 'Data & comparison',
        title: '2×2 matrix',
        description: 'Four quadrants for prioritisation or positioning',
        preview: 'grid-2x2 · four cards',
        markdown: slide(
            `## Prioritisation

::: grid-2x2
::: card
### Do now

High impact · low effort
- Fix onboarding email
- Cache the hot path
:::
::: card card-accent
### Schedule

High impact · high effort
- Sharded read model
:::
::: card
### Automate

Low impact · low effort
- Log rotation
- Stale issue sweep
:::
::: card
### Drop

Low impact · high effort
- Custom dashboard themes
:::
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'swot',
        category: 'Data & comparison',
        title: 'SWOT grid',
        description: 'Strengths, weaknesses, opportunities, threats',
        preview: 'swot-grid · swot-card ×4',
        markdown: slide(
            `## SWOT

::: swot-grid
::: swot-card
<span class="eyebrow">Strengths</span>

- Strong runtime
- Clear ownership
:::
::: swot-card
<span class="eyebrow">Weaknesses</span>

- Mixed tooling
- Uneven docs
:::
::: swot-card
<span class="eyebrow">Opportunities</span>

- Shared platform
- Fewer handoffs
:::
::: swot-card
<span class="eyebrow">Threats</span>

- Scope creep
- Transition risk
:::
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'risk',
        category: 'Data & comparison',
        title: 'Risks & mitigations',
        description: 'Table of what could go wrong and the response',
        preview: 'table-wrap · risk → mitigation',
        markdown: slide(
            `## Risks

::: table-wrap

| Risk | Likelihood | Mitigation |
|---|---|---|
| Dual-write drift | Medium | Checksum job every 5 min |
| Read-model lag | High | Backfill + shadow reads |
| Rollback window | Low | Config flag, tested weekly |

:::`,
            'section animate-in',
        ),
    },
    {
        id: 'pricing',
        category: 'Data & comparison',
        title: 'Pricing tiers',
        description: 'Three plans with the middle one featured',
        preview: 'pricing-grid · pricing-card',
        markdown: slide(
            `## Plans

::: pricing-grid
::: pricing-card
<span class="pricing-tier">Starter</span>
<span class="pricing-price">$0</span>

- Community support
- 1 project

:::
::: pricing-card featured
<span class="pricing-tier">Team</span>
<span class="pricing-price">$19</span>

- SSO and audit logs
- Unlimited projects

:::
::: pricing-card
<span class="pricing-tier">Enterprise</span>
<span class="pricing-price">Custom</span>

- Dedicated support
- On-prem option

:::
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'timeline',
        category: 'Data & comparison',
        title: 'Timeline',
        description: 'Numbered phases for a rollout or history',
        preview: 'timeline · timeline-step',
        markdown: slide(
            `## Rollout plan

::: timeline
::: timeline-step
<span class="timeline-num">01</span>

### Pilot

Two teams, one service.
:::
::: timeline-step
<span class="timeline-num">02</span>

### Expand

Ten teams, shared platform.
:::
::: timeline-step
<span class="timeline-num">03</span>

### Default

On by default everywhere.
:::
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'roadmap',
        category: 'Data & comparison',
        title: 'Quarterly roadmap',
        description: 'Three quarters of committed work',
        preview: 'row-3 · quarter cards',
        markdown: slide(
            `## Roadmap

::: row-3
::: card
### Q1 · Foundation

- Schema migration
- Shadow reads
:::
::: card card-accent
### Q2 · Scale

- Sharded read model
- Auto-scaling
:::
::: card
### Q3 · Polish

- Self-serve onboarding
- Cost controls
:::
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'bento',
        category: 'Data & comparison',
        title: 'Bento grid',
        description: 'Mixed-size cards for a rich overview',
        preview: 'bento-grid · span-2 cells',
        markdown: slide(
            `## What changed

::: bento-grid
::: card span-2
### Platform

Unified gateway and shared observability across every service.
:::
::: card
### 3x
Faster deploys
:::
::: card card-accent
### 0
Sev-1 incidents this quarter
:::
::: card
### 42%
Lower cost per request
:::
::: card span-2
### One dashboard

Latency, errors and saturation in a single view.
:::
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'status',
        category: 'Work & teams',
        title: 'Status update',
        description: 'Weekly health, progress and blockers',
        preview: 'row · done / doing / blocked',
        markdown: slide(
            `## Week 12 status

::: row
::: stack
### ✅ Done

- Migration script shipped
- Dashboards v2 live
:::
::: stack
### 🚧 In progress

- Shadow read validation
- Cost attribution tags
:::
::: stack
### ⛔ Blocked

- Waiting on security review
:::
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'retro',
        category: 'Work & teams',
        title: 'Retrospective',
        description: 'What went well, what did not, what to try',
        preview: 'retro-col good|warn|act',
        markdown: slide(
            `## Sprint retrospective

::: row-3
::: retro-col good
### Went well

- On-call handover was clean
- Feature flags made rollback trivial
:::
::: retro-col warn
### To improve

- Spec review started too late
- Flaky test blocked two merges
:::
::: retro-col act
### Try next

- Spec review on day two
- Quarantine flaky tests automatically
:::
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'okr',
        category: 'Work & teams',
        title: 'Goals / OKRs',
        description: 'Objective with measurable key results',
        preview: 'section · objective + key results',
        markdown: slide(
            `## Objective

Make onboarding self-serve for every new workspace.

::: table-wrap

| Key result | Start | Target |
|---|---|---|
| Time to first value | 3 days | 4 hours |
| Activation rate | 38% | 70% |
| Support tickets / wk | 22 | 8 |

:::`,
            'section animate-in',
        ),
    },
    {
        id: 'team',
        category: 'Work & teams',
        title: 'Team',
        description: 'People and their roles',
        preview: 'row-3 · card per person',
        markdown: slide(
            `## Who is on this

::: row-3
::: card
### Alex Rivera

**Lead** — architecture and delivery
:::
::: card
### Sam Okonkwo

**Engineer** — data platform
:::
::: card
### Priya Nair

**Engineer** — reliability
:::
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'decision',
        category: 'Work & teams',
        title: 'Decision / ask',
        description: 'The decision you need, with options and recommendation',
        preview: 'section · options + recommendation',
        markdown: slide(
            `## The ask

::: callout
**Approve the sharded read model** — it is the only option that
hits the 120ms target before the Q2 launch.
:::

::: table-wrap

| Option | Cost | Meets target |
|---|---|---|
| Cache-only tuning | Low | No |
| Sharded read model | Medium | Yes |
| Full re-architecture | High | Yes |

:::`,
            'section animate-in',
        ),
    },
    {
        id: 'bibliography',
        category: 'Work & teams',
        title: 'References',
        description: 'Numbered citation list for academic decks',
        preview: 'bib-list · bib-item',
        markdown: slide(
            `## References

::: bib-list
::: bib-item
<span class="bib-key">[1]</span>
Groebner bases — Buchberger, 1965.
:::
::: bib-item
<span class="bib-key">[2]</span>
Event sourcing — Young, 2010.
:::
::: bib-item
<span class="bib-key">[3]</span>
SRE book — Beyer et al., 2016.
:::
:::`,
            'section',
        ),
    },

    {
        id: 'code',
        category: 'Technical',
        title: 'Code with explanation',
        description: 'Framed code window beside commentary',
        preview: 'code-window · language fence',
        markdown: slide(
            `## In practice

::: code-window
::: code-bar
groebner.py
:::

\`\`\`python
def reduce(poly, basis, order):
    while poly:
        lt = leading_term(poly, order)
        if not divisible(lt, [leading_term(g, order) for g in basis]):
            return poly
        poly = subtract(poly, reduce_term(poly, basis, order))
    return poly
\`\`\`
:::

Use \`grevlex\` unless you need elimination order.`,
            'section',
        ),
    },
    {
        id: 'formula',
        category: 'Technical',
        title: 'Formula spotlight',
        description: 'Typeset display math in a framed box',
        preview: 'formula-box · $$ … $$',
        markdown: slide(
            `## The objective

::: formula-box

$$\\mathcal{L}(\\theta) = -\\sum_{i=1}^{N} \\log p_\\theta(y_i \\mid x_i)$$

:::

Say what each symbol means in one sentence.`,
            'section',
        ),
    },
    {
        id: 'inline-math',
        category: 'Technical',
        title: 'Math-heavy explanation',
        description: 'Paragraphs mixed with inline and display math',
        preview: 'section · $inline$ + $$display$$',
        markdown: slide(
            `## Why the ideal is radical

Let $I = \\langle x^2 + y^2 - 1 \\rangle$. Then $V(I)$ is the unit circle
and $\\sqrt{I} = I$ because $I$ is already radical.

::: formula-box

$$\\sqrt{I} = \\{ f : f^{2k} \\in I \\text{ for some } k \\ge 0 \\}$$

:::`,
            'section',
        ),
    },
    {
        id: 'theorem',
        category: 'Technical',
        title: 'Theorem and proof',
        description: 'Statement, proof sketch and a remark',
        preview: 'beamer-block · theorem',
        markdown: slide(
            `::: beamer-block
::: beamer-block-title
Theorem (Nullstellensatz)
:::
::: beamer-block-body
If $k$ is algebraically closed, then $I(V(J)) = \\sqrt{J}$ for every
ideal $J \\subseteq k[x_1, \\dots, x_n]$.
:::
:::

::: beamer-example
::: beamer-block-title
Proof sketch
:::
::: beamer-block-body
Reduce to the affine case, apply Noether normalisation, then use
the weak Nullstellensatz on the coordinate ring.
:::
:::`,
            'section',
        ),
    },
    {
        id: 'flow',
        category: 'Technical',
        title: 'Process flow (Mermaid)',
        description: 'Directional flowchart rendered from a mermaid fence',
        preview: 'mermaid flowchart',
        markdown: slide(
            `## Request path

\`\`\`mermaid
flowchart LR
  A[Client] --> B[Gateway]
  B --> C{Auth}
  C -->|ok| D[Service]
  C -->|deny| E[401]
  D --> F[(Read model)]
  F --> A
\`\`\``,
            'section',
        ),
    },
    {
        id: 'architecture',
        category: 'Technical',
        title: 'Architecture diagram (Mermaid)',
        description: 'Component diagram with data stores',
        preview: 'mermaid graph',
        markdown: slide(
            `## Target architecture

\`\`\`mermaid
flowchart TB
  subgraph edge[Edge]
    CDN[CDN] --> GW[API gateway]
  end
  subgraph core[Core]
    GW --> SVC[Order service]
    SVC --> BUS[(Event bus)]
  end
  subgraph data[Data]
    BUS --> PROJ[Projector]
    PROJ --> RO[(Read store)]
  end
  RO --> GW
\`\`\``,
            'section',
        ),
    },
    {
        id: 'mindmap',
        category: 'Technical',
        title: 'Mind map (Markmap)',
        description: 'Hierarchical mind map from a markmap fence',
        preview: 'markmap · nested list',
        markdown: slide(
            `## Topic map

\`\`\`markmap
# Platform
## Reliability
### SLOs
### Error budgets
## Delivery
### Trunk based
### Feature flags
## Observability
### Traces
### Metrics
\`\`\``,
            'section',
        ),
    },
    {
        id: 'api-table',
        category: 'Technical',
        title: 'API reference',
        description: 'Endpoints, methods and payloads',
        preview: 'table-wrap · endpoint list',
        markdown: slide(
            `## Endpoints

::: table-wrap

| Method | Path | Purpose |
|---|---|---|
| \`POST\` | \`/v1/orders\` | Create an order |
| \`GET\` | \`/v1/orders/:id\` | Fetch one order |
| \`GET\` | \`/v1/orders\` | List (cursor paged) |

:::`,
            'section',
        ),
    },

    {
        id: 'media',
        category: 'Media',
        title: 'Image + caption',
        description: 'Figure on one side, text on the other',
        preview: 'media · figure + text',
        markdown: slide(
            `## What users see

::: media
<figure>
<img src="https://placehold.co/640x360" alt="Screenshot" />
<div class="figure-caption">Figure 1 — the new dashboard</div>
</figure>

The new dashboard puts latency, errors and saturation in one view,
so on-call engineers stop tab-hopping during an incident.
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'image-reverse',
        category: 'Media',
        title: 'Image + caption (reversed)',
        description: 'Text on the left, figure on the right',
        preview: 'media reverse',
        markdown: slide(
            `## Under the hood

::: media reverse
<figure>
<img src="https://placehold.co/640x360" alt="Diagram" />
<div class="figure-caption">Figure 2 — projection pipeline</div>
</figure>

Events land in the bus, the projector folds them into a read model,
and queries never touch the write path.
:::`,
            'section animate-in',
        ),
    },
    {
        id: 'fullimage',
        category: 'Media',
        title: 'Full-bleed figure',
        description: 'Large figure with a short caption underneath',
        preview: 'section · wide figure',
        markdown: slide(
            `## The trace

<figure>
<img src="https://placehold.co/1200x480" alt="Trace waterfall" />
<div class="figure-caption">Figure 3 — one request, 14 spans, 118ms total</div>
</figure>`,
            'section',
        ),
    },
    {
        id: 'fragments',
        category: 'Interactive',
        title: 'Click-to-reveal list',
        description: 'Advance the deck to reveal each bullet',
        preview: 'section · - item ^',
        markdown: slide(
            `## Reveal as you speak

- Problem context ^
- Design choice ^
- Measured outcome ^`,
            'section',
        ),
    },
    {
        id: 'fragment-cards',
        category: 'Interactive',
        title: 'Click-to-reveal cards',
        description: 'Staggered cards revealed one press at a time',
        preview: 'row-3 · data-fragment',
        markdown: slide(
            `## Three surprises

::: row-3
::: card data-fragment="1"
### One

The cache hit rate doubled.
:::
::: card data-fragment="2"
### Two

Costs fell 42%.
:::
::: card data-fragment="3"
### Three

Nobody asked for it.
:::
:::`,
            'section',
        ),
    },
    {
        id: 'demo',
        category: 'Interactive',
        title: 'Demo / link',
        description: 'Big link plus talking points for a live demo',
        preview: 'centered · url + bullets',
        markdown: slide(
            `<span class="eyebrow">Live demo</span>

# Try it yourself

**demo.example.com** · password \`demo\`

- Create a workspace
- Paste a Markdown file
- Export to PDF`,
            'centered animate-in',
        ),
    },
];

const SNIPPET_MAP = new Map(SLIDE_SNIPPETS.map((snippet) => [snippet.id, snippet]));

const SNIPPET_CATEGORIES = [...new Set(SLIDE_SNIPPETS.map((snippet) => snippet.category))];

module.exports = {
    SLIDE_SNIPPETS,
    SNIPPET_MAP,
    SNIPPET_CATEGORIES,
};
