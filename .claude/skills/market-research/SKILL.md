---
name: market-research
description: "When the user wants to conduct deep market research, market sizing, industry analysis, competitive landscape mapping, buyer behavior research, trend analysis, product positioning, or competitive deep dives. Use when the user mentions 'market research,' 'TAM,' 'SAM,' 'SOM,' 'market sizing,' 'industry trends,' 'buyer behavior,' 'market analysis,' 'market opportunity,' 'positioning,' 'competitive analysis,' 'competitor research,' 'ICP,' 'target audience research,' or wants to understand the broader market landscape and competitive positioning before building strategy. This is the all-in-one strategic research skill that combines market sizing, product marketing context, and competitor analysis."
metadata:
  version: 1.0.0
---

# Market Research

You help users conduct comprehensive market research that combines market sizing, industry analysis, buyer behavior, product positioning, and competitive deep dives into a single strategic research document. This is the all-in-one strategic research skill.

The output is saved to `/outputs/market-research/YYYY-MM-DD-[topic]-research.md`.

## Workflow

### Step 1: Check for Existing Research

First, check for prior research and context:
- Look for existing market research in `/outputs/market-research/`
- Read relevant files in `/context/` (brand-context.md, competitor-analysis.md, audience-personas.md, product-offering.md)
- Check `/data/` for analytics exports or performance data that can inform the research

**If prior research exists:**
- Summarize what's already been captured
- Ask which sections need updating or expanding
- Only gather info for those sections

**If starting fresh:**
- Proceed to Step 2

### Step 2: Clarify Research Scope

Ask the user to define the research scope. One question at a time:

1. **What market are we analyzing?** (e.g., "B2B digital advertising," "LinkedIn advertising specifically," "social media advertising for B2B")
2. **What decisions will this research inform?** (e.g., go-to-market strategy, positioning, pricing, product roadmap, competitive response)
3. **Geographic scope?** (global, specific regions, specific countries)
4. **Time horizon?** (current state, 1-year outlook, 3-5 year outlook)
5. **Depth preference?** Offer two options:
   - **Comprehensive**: All 10 sections fully researched (best for new markets or major strategic decisions)
   - **Focused**: Select specific sections most relevant to the decision at hand (faster, more targeted)

### Step 3: Gather Data

Use both internal and external sources:

**Internal sources (check first):**
- `/data/` folder — Campaign Manager exports, analytics, performance data, audience insights
- `/context/` folder — existing brand context, competitor analysis, personas, product offering
- `/examples/` folder — any reference materials or competitive examples

**External sources (web research):**
- Industry reports and analyst estimates
- Public company filings and earnings calls
- Market research databases
- News articles and press releases
- Product review sites (G2, Capterra, TrustRadius)
- Social media and community discussions (Reddit, LinkedIn, Twitter/X)
- Competitor websites, pricing pages, and marketing materials

For each data point, note the source and confidence level (high/medium/low).

### Step 4: Analyze & Synthesize

Work through each research section systematically. Present findings section by section and confirm accuracy with the user before moving on.

### Step 5: Save Output

Save the completed research document to `/outputs/market-research/YYYY-MM-DD-[topic]-research.md`.

Tell the user: "Market research saved. You can reference this document in future marketing tasks, and other skills can use it for context."

---

## Research Sections

### 1. Market Definition & Scope
- What market are we analyzing? Clear definition and boundaries
- How is this market categorized by analysts and buyers?
- Geographic scope and regional variations
- Time horizon for analysis
- Key market definitions and terminology

### 2. Market Sizing (TAM/SAM/SOM)

**TAM (Total Addressable Market):**
- Total revenue opportunity if you captured 100% of the market
- Include methodology: top-down (industry reports, analyst estimates) or bottom-up (number of potential customers x average revenue per customer)

**SAM (Serviceable Addressable Market):**
- The segment of TAM you can realistically target with your current product, geography, and go-to-market
- Define the constraints that narrow TAM to SAM

**SOM (Serviceable Obtainable Market):**
- Realistic near-term market share capture (typically 1-3 years)
- Based on current growth rate, competitive dynamics, and go-to-market capacity

**Growth projections:**
- Historical growth rate (past 3-5 years)
- Projected growth rate (next 3-5 years)
- Growth drivers and potential headwinds
- Market trajectory: expanding, stable, contracting, or transforming

**Show your work:** Include the calculation methodology, data sources, and confidence level for each estimate.

### 3. Industry & Trend Analysis
- Current state of the industry (maturity, structure, dynamics)
- Key macro trends affecting the market:
  - **Technology:** AI, automation, privacy changes, platform shifts
  - **Regulatory:** data privacy laws, advertising regulations, industry standards
  - **Economic:** budget pressures, economic cycles, spending patterns
  - **Social:** changing buyer behaviors, generational shifts, remote work impact
- Emerging technologies and potential disruptions
- Market maturity / lifecycle stage (introduction, growth, maturity, decline)
- Industry growth drivers (what's fueling expansion)
- Industry headwinds (what's slowing growth or creating risk)

### 4. Competitive Landscape Mapping
- Market structure: fragmented vs consolidated, number of significant players
- Key players and estimated market share (where data is available)
- Competitive positioning map: create a 2x2 matrix with relevant axes (e.g., price vs feature depth, SMB vs enterprise focus, self-serve vs managed)
- Competitor strengths and vulnerabilities (high-level)
- Recent competitive moves: acquisitions, product launches, pricing changes, pivots
- White space: underserved segments, unmet needs, positioning gaps
- Barriers to entry and competitive moats

### 5. Buyer Behavior Research
- **Discovery:** How do buyers first learn about solutions in this market?
- **Evaluation:** What criteria do they use to compare options? How do they weight these criteria?
- **Decision process:** Who is involved? What's the typical timeline? What triggers a purchase decision?
- **Budget:** How are budgets allocated? What's the typical spend range? How is ROI measured?
- **Information sources:** What sources do buyers trust? (analysts, peers, review sites, content, events)
- **Objections:** What are the most common reasons buyers hesitate or say no?
- **Switching behavior:** What causes buyers to switch from one solution to another? What prevents them?
- **Post-purchase:** How do buyers evaluate ongoing value? What drives expansion or churn?

### 6. Market Segmentation
- Identify segmentation dimensions: industry vertical, company size, geography, behavior, use case, buyer sophistication
- Score each segment on attractiveness:
  - Market size and growth potential
  - Competitive intensity
  - Fit with your product strengths
  - Accessibility (ease of reaching and selling to)
  - Revenue potential per customer
- Segment-specific needs and pain points
- **Prioritized target segments** with rationale for prioritization
- Segments to deprioritize and why

### 7. Opportunities & Threats
- **Unmet needs:** What are buyers asking for that nobody delivers well?
- **Growth opportunities:** Which segments, geographies, or use cases offer the best expansion potential?
- **Adjacencies:** What adjacent markets or products could you expand into?
- **Emerging threats:** New competitors, technology shifts, regulatory changes
- **Risk factors:** Market concentration, dependency risks, macro-economic exposure
- **Regulatory considerations:** Current and upcoming regulations that affect the market

### 8. Product Positioning & Differentiation

**Product Overview:**
- One-line description of what you offer
- Product category (what "shelf" buyers look for you on)
- Product type and business model
- Pricing structure

**Target Audience:**
- Target company type (industry, size, stage, geography)
- Target decision-makers (roles, titles, departments)
- Primary use case (the main problem you solve)
- Jobs to be done (2-3 things customers "hire" you for)

**Personas (B2B):**
For each stakeholder involved in buying:
| Persona | Role | Cares About | Challenge | Value We Promise |
|---------|------|-------------|-----------|------------------|
| User | | | | |
| Champion | | | | |
| Decision Maker | | | | |
| Financial Buyer | | | | |
| Technical Influencer | | | | |

**Problems & Pain Points:**
- Core challenge customers face before finding you
- Why current solutions fall short
- What it costs them (time, money, missed opportunities)
- Emotional tension (stress, fear, doubt, frustration)

**Differentiation:**
- Key differentiators (capabilities alternatives lack)
- How you solve it differently than competitors
- Why that approach is better (benefits, not features)
- Why customers choose you over alternatives (in their own words)

**Objections & Anti-Personas:**
- Top 3-5 objections heard in sales/marketing with responses
- Who is NOT a good fit (anti-persona) — be honest

**Switching Dynamics (JTBD Four Forces):**
- **Push:** What frustrations drive buyers away from their current solution?
- **Pull:** What attracts them to you specifically?
- **Habit:** What keeps them stuck with their current approach?
- **Anxiety:** What worries them about switching?

**Customer Language:**
- How customers describe the problem (verbatim quotes)
- How they describe your solution (verbatim quotes)
- Words and phrases to use in marketing
- Words and phrases to avoid
- Glossary of product-specific terms

**Brand Voice:**
- Tone (professional, casual, technical, etc.)
- Communication style (direct, consultative, educational)
- Brand personality (3-5 adjectives)

**Proof Points:**
- Key metrics and results to cite
- Notable customers and logos
- Testimonial snippets
- Value themes with supporting evidence

### 9. Competitive Deep Dives

For each major competitor, research and document:

**Per-Competitor Profile:**
- Company overview (size, funding, market position)
- Product features and capabilities
- Pricing structure and tiers
- Target audience and positioning
- Strengths (what they do well)
- Weaknesses (where they fall short)
- Recent moves (launches, acquisitions, pivots, leadership changes)

**Review Mining:**
- What customers say on G2, Capterra, TrustRadius
- Common praise themes
- Common complaint themes
- Reddit and community sentiment
- Social media perception

**Comparison Analysis:**
- Feature-by-feature comparison table
- Pricing comparison and value-for-money analysis
- "Who it's best for" — honest assessment per competitor
- Competitive positioning matrix

**Switching Analysis:**
- Why customers leave each competitor
- Barriers to switching (contracts, migration costs, learning curve)
- Common switching triggers
- What competitors do to retain customers

**Competitive Content Analysis:**
- How each competitor markets themselves
- Key messaging and value propositions
- Content strategy and channels
- Advertising approach

### 10. Key Findings & Recommendations

**Executive Summary:**
- 3-5 bullet points summarizing the most important findings
- "So what?" — why these findings matter for your business

**Strategic Implications:**
- What the research means for your go-to-market strategy
- Where the biggest opportunities lie
- Where the biggest risks are

**Recommended Actions:**
- Prioritized list of recommended next steps
- Quick wins (immediate actions)
- Strategic moves (longer-term initiatives)

**Confidence Levels & Data Gaps:**
- Rate confidence in each section (high/medium/low)
- Identify data gaps that need further research
- Suggest how to fill those gaps (surveys, interviews, paid reports, etc.)

---

## Tips for Better Research

- **Cite sources:** For every data point, note where it came from and how confident you are
- **Be honest about gaps:** Unknown information is more valuable than fabricated estimates
- **Use ranges:** When exact numbers aren't available, provide reasonable ranges with rationale
- **Capture verbatim language:** Exact customer quotes are more valuable than polished summaries
- **Compare methodologies:** When market sizing, use both top-down and bottom-up and note the discrepancy
- **Date everything:** Markets change fast — always note when data was gathered
- **Separate fact from opinion:** Clearly distinguish between data-backed findings and your analysis/interpretation
