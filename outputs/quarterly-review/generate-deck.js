const pptxgen = require("pptxgenjs");
const path = require("path");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "LinkedIn Marketing Solutions";
pres.title = "Q1 2026 Quarterly Business Review";

// ========== DESIGN SYSTEM ==========
// LinkedIn-inspired Midnight Executive palette
const C = {
  navy: "0A2647",      // primary dark
  blue: "0077B5",      // LinkedIn blue
  lightBlue: "70B5F9",  // accent
  white: "FFFFFF",
  offWhite: "F3F6F8",
  darkText: "1B2A3D",
  medText: "56687A",
  lightText: "8E9EAD",
  green: "057642",
  red: "CC1016",
  orange: "E68523",
  chartBlue: "0077B5",
  chartTeal: "2EBFBF",
  chartGold: "E68523",
  chartPurple: "8B5CF6",
};

const FONT = { head: "Georgia", body: "Calibri" };

// Helper: fresh shadow factory (per pptxgenjs pitfall #7)
const mkShadow = () => ({ type: "outer", color: "000000", blur: 6, offset: 2, angle: 135, opacity: 0.10 });

// ========== SLIDE 1: TITLE ==========
{
  const s = pres.addSlide();
  s.background = { color: C.navy };
  // Accent bar top
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: C.blue } });
  // Title
  s.addText("Q1 2026\nQuarterly Business Review", {
    x: 0.8, y: 1.2, w: 8.4, h: 2.2,
    fontFace: FONT.head, fontSize: 42, color: C.white, bold: true,
    lineSpacingMultiple: 1.1, align: "left", margin: 0,
  });
  // Subtitle
  s.addText("LinkedIn Marketing Solutions", {
    x: 0.8, y: 3.5, w: 8.4, h: 0.5,
    fontFace: FONT.body, fontSize: 20, color: C.lightBlue, align: "left", margin: 0,
  });
  // Date
  s.addText("March 22, 2026  |  Prepared for QBR", {
    x: 0.8, y: 4.2, w: 8.4, h: 0.4,
    fontFace: FONT.body, fontSize: 14, color: C.lightText, align: "left", margin: 0,
  });
  // Bottom bar
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.375, w: 10, h: 0.25, fill: { color: C.blue } });
}

// ========== SLIDE 2: AGENDA ==========
{
  const s = pres.addSlide();
  s.background = { color: C.offWhite };
  s.addText("Agenda", {
    x: 0.8, y: 0.4, w: 8.4, h: 0.7,
    fontFace: FONT.head, fontSize: 36, color: C.navy, bold: true, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 1.15, w: 1.2, h: 0.04, fill: { color: C.blue } });

  const items = [
    { num: "01", title: "Industry Landscape", desc: "Headwinds, tailwinds & market dynamics" },
    { num: "02", title: "Competitive Position", desc: "How we stack up vs. Google, Meta, X & TikTok" },
    { num: "03", title: "Q1 Performance Review", desc: "Organic & sponsored results vs. Q4 2025" },
    { num: "04", title: "Q2 Strategy & Priorities", desc: "Five strategic priorities & tactical execution plan" },
    { num: "05", title: "KPIs & Timeline", desc: "Targets, milestones & next steps" },
  ];

  items.forEach((item, i) => {
    const yBase = 1.55 + i * 0.78;
    // Number circle
    s.addShape(pres.shapes.OVAL, { x: 0.8, y: yBase, w: 0.45, h: 0.45, fill: { color: C.blue } });
    s.addText(item.num, {
      x: 0.8, y: yBase, w: 0.45, h: 0.45,
      fontFace: FONT.body, fontSize: 14, color: C.white, bold: true, align: "center", valign: "middle", margin: 0,
    });
    s.addText(item.title, {
      x: 1.5, y: yBase - 0.02, w: 7.0, h: 0.3,
      fontFace: FONT.head, fontSize: 18, color: C.navy, bold: true, align: "left", margin: 0,
    });
    s.addText(item.desc, {
      x: 1.5, y: yBase + 0.28, w: 7.0, h: 0.25,
      fontFace: FONT.body, fontSize: 13, color: C.medText, align: "left", margin: 0,
    });
  });
}

// ========== SLIDE 3: SECTION DIVIDER - Industry Landscape ==========
{
  const s = pres.addSlide();
  s.background = { color: C.navy };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.12, h: 5.625, fill: { color: C.blue } });
  s.addText("01", {
    x: 0.8, y: 1.5, w: 1, h: 0.6,
    fontFace: FONT.body, fontSize: 48, color: C.lightBlue, bold: true, margin: 0,
  });
  s.addText("Industry Landscape", {
    x: 0.8, y: 2.2, w: 8, h: 0.8,
    fontFace: FONT.head, fontSize: 38, color: C.white, bold: true, margin: 0,
  });
  s.addText("Headwinds, tailwinds & the forces shaping B2B advertising in 2026", {
    x: 0.8, y: 3.1, w: 7, h: 0.5,
    fontFace: FONT.body, fontSize: 16, color: C.lightText, margin: 0,
  });
}

// ========== SLIDE 4: Headwinds & Tailwinds ==========
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addText("Headwinds & Tailwinds", {
    x: 0.8, y: 0.35, w: 8.4, h: 0.6,
    fontFace: FONT.head, fontSize: 30, color: C.navy, bold: true, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 0.98, w: 1.0, h: 0.04, fill: { color: C.blue } });

  // Headwinds column
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.3, w: 4.25, h: 3.8, fill: { color: "FEF2F2" }, shadow: mkShadow() });
  s.addText("HEADWINDS", {
    x: 0.5, y: 1.35, w: 4.25, h: 0.35,
    fontFace: FONT.body, fontSize: 12, color: C.red, bold: true, align: "center", margin: 0, charSpacing: 3,
  });

  const headwinds = [
    ["Privacy Regulation", "US CPPA, GDPR enforcement increasing compliance costs across platforms"],
    ["Budget Scrutiny", "CMOs demanding revenue attribution; higher CPMs face more pushback"],
    ["AI Search Disruption", "Buyers using ChatGPT/Perplexity for vendor discovery, bypassing ads"],
    ["Ad Fatigue", "Declining organic engagement as feeds become saturated with content"],
  ];
  headwinds.forEach((h, i) => {
    const y = 1.82 + i * 0.78;
    s.addText(h[0], {
      x: 0.75, y, w: 3.75, h: 0.25,
      fontFace: FONT.body, fontSize: 13, color: C.red, bold: true, margin: 0,
    });
    s.addText(h[1], {
      x: 0.75, y: y + 0.25, w: 3.75, h: 0.4,
      fontFace: FONT.body, fontSize: 11, color: C.medText, margin: 0,
    });
  });

  // Tailwinds column
  s.addShape(pres.shapes.RECTANGLE, { x: 5.25, y: 1.3, w: 4.25, h: 3.8, fill: { color: "F0FDF4" }, shadow: mkShadow() });
  s.addText("TAILWINDS", {
    x: 5.25, y: 1.35, w: 4.25, h: 0.35,
    fontFace: FONT.body, fontSize: 12, color: C.green, bold: true, align: "center", margin: 0, charSpacing: 3,
  });

  const tailwinds = [
    ["B2B Ad Spend Growth", "Market projected $38-46B (2025) to $80-105B by 2031; B2B outpacing overall"],
    ["First-Party Data Moat", "Cookie deprecation makes LinkedIn's verified professional data more valuable"],
    ["Generational Shift", "Gen Z/Millennials now majority of B2B buying committees; social-native"],
    ["CTV Opportunity", "LinkedIn CTV with professional targeting is unique; new budget category"],
  ];
  tailwinds.forEach((t, i) => {
    const y = 1.82 + i * 0.78;
    s.addText(t[0], {
      x: 5.5, y, w: 3.75, h: 0.25,
      fontFace: FONT.body, fontSize: 13, color: C.green, bold: true, margin: 0,
    });
    s.addText(t[1], {
      x: 5.5, y: y + 0.25, w: 3.75, h: 0.4,
      fontFace: FONT.body, fontSize: 11, color: C.medText, margin: 0,
    });
  });
}

// ========== SLIDE 5: Market Position - Key Stats ==========
{
  const s = pres.addSlide();
  s.background = { color: C.offWhite };
  s.addText("LinkedIn's B2B Dominance", {
    x: 0.8, y: 0.35, w: 8.4, h: 0.6,
    fontFace: FONT.head, fontSize: 30, color: C.navy, bold: true, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 0.98, w: 1.0, h: 0.04, fill: { color: C.blue } });

  const stats = [
    { value: "41%", label: "B2B Social\nBudget Share", color: C.blue },
    { value: "121%", label: "ROAS for\nB2B Campaigns", color: C.green },
    { value: "$9.7B", label: "Projected 2026\nAd Revenue", color: C.chartGold },
    { value: "56.4%", label: "Marketers Planning\n10%+ Budget Increase", color: C.chartPurple },
  ];

  stats.forEach((st, i) => {
    const x = 0.5 + i * 2.35;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.4, w: 2.1, h: 2.2, fill: { color: C.white }, shadow: mkShadow() });
    // Top accent
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.4, w: 2.1, h: 0.06, fill: { color: st.color } });
    s.addText(st.value, {
      x, y: 1.65, w: 2.1, h: 0.9,
      fontFace: FONT.head, fontSize: 40, color: st.color, bold: true, align: "center", valign: "middle", margin: 0,
    });
    s.addText(st.label, {
      x, y: 2.65, w: 2.1, h: 0.7,
      fontFace: FONT.body, fontSize: 12, color: C.medText, align: "center", valign: "top", margin: 0,
    });
  });

  // Source note
  s.addText("Sources: Dreamdata 2025, WARC, Demand Gen Report", {
    x: 0.8, y: 4.8, w: 8.4, h: 0.3,
    fontFace: FONT.body, fontSize: 10, color: C.lightText, italic: true, margin: 0,
  });
}

// ========== SLIDE 6: SECTION DIVIDER - Competitive Position ==========
{
  const s = pres.addSlide();
  s.background = { color: C.navy };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.12, h: 5.625, fill: { color: C.blue } });
  s.addText("02", {
    x: 0.8, y: 1.5, w: 1, h: 0.6,
    fontFace: FONT.body, fontSize: 48, color: C.lightBlue, bold: true, margin: 0,
  });
  s.addText("Competitive Position", {
    x: 0.8, y: 2.2, w: 8, h: 0.8,
    fontFace: FONT.head, fontSize: 38, color: C.white, bold: true, margin: 0,
  });
  s.addText("How we stack up vs. Google, Meta, X & TikTok", {
    x: 0.8, y: 3.1, w: 7, h: 0.5,
    fontFace: FONT.body, fontSize: 16, color: C.lightText, margin: 0,
  });
}

// ========== SLIDE 7: ROAS Comparison Chart ==========
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addText("B2B ROAS by Platform", {
    x: 0.8, y: 0.35, w: 8.4, h: 0.6,
    fontFace: FONT.head, fontSize: 30, color: C.navy, bold: true, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 0.98, w: 1.0, h: 0.04, fill: { color: C.blue } });

  s.addChart(pres.charts.BAR, [{
    name: "ROAS %",
    labels: ["LinkedIn", "Google Search", "Meta"],
    values: [121, 67, 51],
  }], {
    x: 1.0, y: 1.4, w: 5.5, h: 3.5,
    barDir: "col",
    chartColors: [C.blue],
    chartArea: { fill: { color: C.white }, roundedCorners: true },
    catAxisLabelColor: C.darkText,
    catAxisLabelFontSize: 13,
    catAxisLabelFontFace: FONT.body,
    valAxisLabelColor: C.medText,
    valGridLine: { color: "E2E8F0", size: 0.5 },
    catGridLine: { style: "none" },
    showValue: true,
    dataLabelPosition: "outEnd",
    dataLabelColor: C.darkText,
    dataLabelFontSize: 14,
    dataLabelFontFace: FONT.body,
    showLegend: false,
    valAxisMaxVal: 150,
  });

  // Key insight callout
  s.addShape(pres.shapes.RECTANGLE, { x: 7.0, y: 1.6, w: 2.5, h: 1.6, fill: { color: C.offWhite }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.0, y: 1.6, w: 0.06, h: 1.6, fill: { color: C.blue } });
  s.addText("Key Insight", {
    x: 7.2, y: 1.7, w: 2.2, h: 0.3,
    fontFace: FONT.body, fontSize: 11, color: C.blue, bold: true, margin: 0,
  });
  s.addText("LinkedIn delivers 121% ROAS, significantly outperforming Google Search (67%) and Meta (51%) for B2B campaigns.", {
    x: 7.2, y: 2.05, w: 2.2, h: 1.0,
    fontFace: FONT.body, fontSize: 10, color: C.medText, margin: 0,
  });

  s.addText("Source: Dreamdata 2025 LinkedIn Ads Benchmarks Report", {
    x: 0.8, y: 5.0, w: 8.4, h: 0.25,
    fontFace: FONT.body, fontSize: 9, color: C.lightText, italic: true, margin: 0,
  });
}

// ========== SLIDE 8: Competitor Summary Grid ==========
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addText("Competitor Landscape Summary", {
    x: 0.8, y: 0.35, w: 8.4, h: 0.6,
    fontFace: FONT.head, fontSize: 28, color: C.navy, bold: true, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 0.95, w: 1.0, h: 0.04, fill: { color: C.blue } });

  const competitors = [
    { name: "Google Ads", threat: "Medium", position: "Complementary", note: "Demand Gen campaigns encroaching on awareness budgets. Captures demand; we create it." },
    { name: "Meta Ads", threat: "High", position: "Primary Threat", note: "$65B+ AI investment, Andromeda algorithm. Improving B2B targeting via AI inference." },
    { name: "X (Twitter)", threat: "Low", position: "Declining", note: "B2B usage 61% to 37%. Only 12.73% of B2B leads. Budget migration opportunity." },
    { name: "TikTok", threat: "Watch", position: "Emerging", note: "New B2B features but unproven. Regulatory risk. Video-native younger audience." },
  ];

  const threatColor = { "High": C.red, "Medium": C.orange, "Low": C.green, "Watch": C.chartPurple };

  // Header row
  const headerY = 1.25;
  const cols = [0.5, 2.3, 3.8, 5.2, 5.2];
  s.addText("Competitor", { x: 0.5, y: headerY, w: 1.8, h: 0.35, fontFace: FONT.body, fontSize: 11, color: C.medText, bold: true, margin: 0 });
  s.addText("Threat Level", { x: 2.3, y: headerY, w: 1.3, h: 0.35, fontFace: FONT.body, fontSize: 11, color: C.medText, bold: true, margin: 0 });
  s.addText("Position", { x: 3.8, y: headerY, w: 1.3, h: 0.35, fontFace: FONT.body, fontSize: 11, color: C.medText, bold: true, margin: 0 });
  s.addText("Key Development", { x: 5.2, y: headerY, w: 4.3, h: 0.35, fontFace: FONT.body, fontSize: 11, color: C.medText, bold: true, margin: 0 });

  competitors.forEach((comp, i) => {
    const y = 1.7 + i * 0.9;
    // Row background
    s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y, w: 9.2, h: 0.8, fill: { color: i % 2 === 0 ? C.offWhite : C.white } });
    // Left accent
    s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y, w: 0.06, h: 0.8, fill: { color: threatColor[comp.threat] } });

    s.addText(comp.name, { x: 0.6, y: y + 0.15, w: 1.6, h: 0.5, fontFace: FONT.body, fontSize: 14, color: C.navy, bold: true, margin: 0 });
    s.addText(comp.threat, { x: 2.3, y: y + 0.15, w: 1.3, h: 0.5, fontFace: FONT.body, fontSize: 13, color: threatColor[comp.threat], bold: true, margin: 0 });
    s.addText(comp.position, { x: 3.8, y: y + 0.15, w: 1.3, h: 0.5, fontFace: FONT.body, fontSize: 12, color: C.darkText, margin: 0 });
    s.addText(comp.note, { x: 5.2, y: y + 0.08, w: 4.3, h: 0.65, fontFace: FONT.body, fontSize: 11, color: C.medText, margin: 0 });
  });
}

// ========== SLIDE 9: SECTION DIVIDER - Q1 Performance ==========
{
  const s = pres.addSlide();
  s.background = { color: C.navy };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.12, h: 5.625, fill: { color: C.blue } });
  s.addText("03", {
    x: 0.8, y: 1.5, w: 1, h: 0.6,
    fontFace: FONT.body, fontSize: 48, color: C.lightBlue, bold: true, margin: 0,
  });
  s.addText("Q1 Performance Review", {
    x: 0.8, y: 2.2, w: 8, h: 0.8,
    fontFace: FONT.head, fontSize: 38, color: C.white, bold: true, margin: 0,
  });
  s.addText("Q1 2026 vs Q4 2025 \u2014 Organic & Sponsored Results", {
    x: 0.8, y: 3.1, w: 7, h: 0.5,
    fontFace: FONT.body, fontSize: 16, color: C.lightText, margin: 0,
  });
}

// ========== SLIDE 10: Performance Overview - Big Numbers ==========
{
  const s = pres.addSlide();
  s.background = { color: C.offWhite };
  s.addText("Q1 2026 Performance at a Glance", {
    x: 0.8, y: 0.35, w: 8.4, h: 0.6,
    fontFace: FONT.head, fontSize: 28, color: C.navy, bold: true, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 0.95, w: 1.0, h: 0.04, fill: { color: C.blue } });

  s.addText("Compared to Q4 2025 (daily averages, normalized for quarter length)", {
    x: 0.8, y: 1.05, w: 8.4, h: 0.3,
    fontFace: FONT.body, fontSize: 11, color: C.medText, italic: true, margin: 0,
  });

  const metrics = [
    { label: "Total Impressions", value: "23.1M", change: "+129%", up: true },
    { label: "Total Clicks", value: "342K", change: "+98%", up: true },
    { label: "Total Comments", value: "147", change: "+42%", up: true },
    { label: "Blended Eng. Rate", value: "2.36%", change: "-15.5%", up: false },
  ];

  metrics.forEach((m, i) => {
    const x = 0.5 + i * 2.35;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.55, w: 2.1, h: 2.0, fill: { color: C.white }, shadow: mkShadow() });
    s.addText(m.value, {
      x, y: 1.7, w: 2.1, h: 0.8,
      fontFace: FONT.head, fontSize: 36, color: C.navy, bold: true, align: "center", valign: "middle", margin: 0,
    });
    s.addText(m.change, {
      x, y: 2.5, w: 2.1, h: 0.35,
      fontFace: FONT.body, fontSize: 16, color: m.up ? C.green : C.red, bold: true, align: "center", margin: 0,
    });
    s.addText(m.label, {
      x, y: 2.9, w: 2.1, h: 0.4,
      fontFace: FONT.body, fontSize: 11, color: C.medText, align: "center", margin: 0,
    });
  });

  // Context callout
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 3.85, w: 9.0, h: 0.95, fill: { color: "FEF9C3" } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 3.85, w: 0.06, h: 0.95, fill: { color: C.orange } });
  s.addText("Context: Blended engagement rate declined because massive sponsored impression volume (+129%) diluted the ratio. Organic engagement rate actually improved +11.1% QoQ. This is a denominator effect, not a content quality issue.", {
    x: 0.75, y: 3.9, w: 8.6, h: 0.85,
    fontFace: FONT.body, fontSize: 11.5, color: C.darkText, margin: 0,
  });
}

// ========== SLIDE 11: Organic Performance ==========
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addText("Organic Performance: Fewer Posts, Better Results", {
    x: 0.8, y: 0.35, w: 8.4, h: 0.6,
    fontFace: FONT.head, fontSize: 26, color: C.navy, bold: true, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 0.95, w: 1.0, h: 0.04, fill: { color: C.blue } });

  // Left: key metrics cards
  const orgMetrics = [
    { label: "Posts", q4: "110", q1: "76", change: "-31%", color: C.red },
    { label: "Impressions/Post", q4: "17,532", q1: "25,143", change: "+43%", color: C.green },
    { label: "Clicks/Post", q4: "508", q1: "871", change: "+72%", color: C.green },
    { label: "Engagement Rate", q4: "3.15%", q1: "3.67%", change: "+16.5%", color: C.green },
  ];

  // Table header
  s.addText("Metric", { x: 0.5, y: 1.25, w: 1.8, h: 0.3, fontFace: FONT.body, fontSize: 11, color: C.medText, bold: true, margin: 0 });
  s.addText("Q4 2025", { x: 2.3, y: 1.25, w: 1.3, h: 0.3, fontFace: FONT.body, fontSize: 11, color: C.medText, bold: true, align: "right", margin: 0 });
  s.addText("Q1 2026", { x: 3.6, y: 1.25, w: 1.3, h: 0.3, fontFace: FONT.body, fontSize: 11, color: C.medText, bold: true, align: "right", margin: 0 });
  s.addText("Change", { x: 4.9, y: 1.25, w: 0.9, h: 0.3, fontFace: FONT.body, fontSize: 11, color: C.medText, bold: true, align: "right", margin: 0 });

  orgMetrics.forEach((m, i) => {
    const y = 1.6 + i * 0.55;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y, w: 5.5, h: 0.48, fill: { color: i % 2 === 0 ? C.offWhite : C.white } });
    s.addText(m.label, { x: 0.5, y, w: 1.8, h: 0.48, fontFace: FONT.body, fontSize: 13, color: C.darkText, bold: true, valign: "middle", margin: 0 });
    s.addText(m.q4, { x: 2.3, y, w: 1.3, h: 0.48, fontFace: FONT.body, fontSize: 13, color: C.medText, align: "right", valign: "middle", margin: 0 });
    s.addText(m.q1, { x: 3.6, y, w: 1.3, h: 0.48, fontFace: FONT.body, fontSize: 13, color: C.darkText, bold: true, align: "right", valign: "middle", margin: 0 });
    s.addText(m.change, { x: 4.9, y, w: 0.9, h: 0.48, fontFace: FONT.body, fontSize: 13, color: m.color, bold: true, align: "right", valign: "middle", margin: 0 });
  });

  // Right: format breakdown chart
  s.addText("Engagement Rate by Format", {
    x: 6.2, y: 1.15, w: 3.5, h: 0.35,
    fontFace: FONT.body, fontSize: 14, color: C.navy, bold: true, margin: 0,
  });

  s.addChart(pres.charts.BAR, [
    { name: "Q4 2025", labels: ["Text/Image", "Video", "Article"], values: [3.29, 2.91, 2.81] },
    { name: "Q1 2026", labels: ["Text/Image", "Video", "Article"], values: [3.90, 3.08, 3.18] },
  ], {
    x: 6.0, y: 1.55, w: 3.7, h: 2.8,
    barDir: "col",
    chartColors: [C.lightText, C.blue],
    chartArea: { fill: { color: C.white } },
    catAxisLabelColor: C.medText,
    catAxisLabelFontSize: 10,
    valAxisLabelColor: C.medText,
    valAxisLabelFontSize: 9,
    valGridLine: { color: "E2E8F0", size: 0.5 },
    catGridLine: { style: "none" },
    showValue: true,
    dataLabelPosition: "outEnd",
    dataLabelColor: C.darkText,
    dataLabelFontSize: 9,
    showLegend: true,
    legendPos: "b",
    legendFontSize: 9,
    valAxisMaxVal: 5,
  });

  // Bottom insight
  s.addText("The 'fewer but better' content strategy is working. Every per-post metric improved despite a 31% reduction in posting volume.", {
    x: 0.5, y: 4.6, w: 9.0, h: 0.45,
    fontFace: FONT.body, fontSize: 12, color: C.blue, italic: true, margin: 0,
  });
}

// ========== SLIDE 12: Sponsored Performance ==========
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addText("Sponsored Performance: Scale vs. Engagement", {
    x: 0.8, y: 0.35, w: 8.4, h: 0.6,
    fontFace: FONT.head, fontSize: 26, color: C.navy, bold: true, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 0.95, w: 1.0, h: 0.04, fill: { color: C.blue } });

  // Left column: regional campaign performance
  s.addText("AI Search Series Campaign (Q1 2026)", {
    x: 0.5, y: 1.2, w: 5.0, h: 0.35,
    fontFace: FONT.body, fontSize: 14, color: C.navy, bold: true, margin: 0,
  });

  s.addChart(pres.charts.BAR, [{
    name: "Avg Impressions/Post (K)",
    labels: ["APAC", "EMEA", "NAMER", "LATAM"],
    values: [1034, 676, 351, 3.5],
  }], {
    x: 0.3, y: 1.6, w: 5.2, h: 2.5,
    barDir: "col",
    chartColors: [C.blue],
    chartArea: { fill: { color: C.white } },
    catAxisLabelColor: C.darkText,
    catAxisLabelFontSize: 11,
    valAxisLabelColor: C.medText,
    valGridLine: { color: "E2E8F0", size: 0.5 },
    catGridLine: { style: "none" },
    showValue: true,
    dataLabelPosition: "outEnd",
    dataLabelColor: C.darkText,
    dataLabelFontSize: 10,
    showLegend: false,
    showTitle: false,
  });

  // Right column: key callouts
  const spCards = [
    { title: "Engagement Rate Decline", value: "-41.7%", note: "Per-sponsored-post ER dropped from 1.32% to 0.77%", color: C.red },
    { title: "Creative Fatigue Signal", value: "5 of 5", note: "Bottom performers were all sponsored posts with identical creative", color: C.orange },
    { title: "LATAM Underperformance", value: "3.5K", note: "Avg impressions vs. 1M+ in APAC. Budget or audience fit issue.", color: C.orange },
  ];

  spCards.forEach((card, i) => {
    const y = 1.3 + i * 1.2;
    s.addShape(pres.shapes.RECTANGLE, { x: 5.8, y, w: 3.8, h: 1.0, fill: { color: C.offWhite }, shadow: mkShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x: 5.8, y, w: 0.06, h: 1.0, fill: { color: card.color } });
    s.addText(card.title, {
      x: 6.05, y: y + 0.05, w: 2.3, h: 0.28,
      fontFace: FONT.body, fontSize: 11, color: C.darkText, bold: true, margin: 0,
    });
    s.addText(card.value, {
      x: 8.4, y: y + 0.05, w: 1.1, h: 0.28,
      fontFace: FONT.body, fontSize: 16, color: card.color, bold: true, align: "right", margin: 0,
    });
    s.addText(card.note, {
      x: 6.05, y: y + 0.4, w: 3.4, h: 0.5,
      fontFace: FONT.body, fontSize: 10, color: C.medText, margin: 0,
    });
  });

  s.addText("Action Required: Refresh creative assets, implement region-specific copy, and rotate creative bi-weekly.", {
    x: 0.5, y: 4.7, w: 9.0, h: 0.4,
    fontFace: FONT.body, fontSize: 12, color: C.red, italic: true, margin: 0,
  });
}

// ========== SLIDE 13: Top Performers ==========
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addText("Top Performers & Emerging Contributors", {
    x: 0.8, y: 0.35, w: 8.4, h: 0.6,
    fontFace: FONT.head, fontSize: 26, color: C.navy, bold: true, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 0.95, w: 1.0, h: 0.04, fill: { color: C.blue } });

  // Left: Top Q1 posts
  s.addText("Top Q1 Posts by Engagement Rate", {
    x: 0.5, y: 1.2, w: 5.0, h: 0.3,
    fontFace: FONT.body, fontSize: 13, color: C.navy, bold: true, margin: 0,
  });

  const topPosts = [
    { author: "J. Crusco", topic: "Semrush strategic insights", er: "18.50%", clicks: "9,421" },
    { author: "A. Rynne", topic: "AI-driven visibility shift", er: "16.58%", clicks: "5,480" },
    { author: "B. Reotutar", topic: "AI as marketer's sidekick", er: "13.99%", clicks: "4,896" },
    { author: "B. Reotutar", topic: "B2B creator economy", er: "12.26%", clicks: "4,605" },
    { author: "Elly S.", topic: "BrandLink & Top Voices 360", er: "11.24%", clicks: "2,238" },
  ];

  topPosts.forEach((p, i) => {
    const y = 1.6 + i * 0.52;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y, w: 5.2, h: 0.45, fill: { color: i % 2 === 0 ? C.offWhite : C.white } });
    s.addText(p.author, { x: 0.5, y, w: 1.2, h: 0.45, fontFace: FONT.body, fontSize: 11, color: C.blue, bold: true, valign: "middle", margin: 0 });
    s.addText(p.topic, { x: 1.7, y, w: 2.2, h: 0.45, fontFace: FONT.body, fontSize: 11, color: C.darkText, valign: "middle", margin: 0 });
    s.addText(p.er, { x: 3.9, y, w: 0.8, h: 0.45, fontFace: FONT.body, fontSize: 12, color: C.green, bold: true, align: "right", valign: "middle", margin: 0 });
    s.addText(p.clicks + " clicks", { x: 4.7, y, w: 0.85, h: 0.45, fontFace: FONT.body, fontSize: 10, color: C.medText, align: "right", valign: "middle", margin: 0 });
  });

  // Right: Contributor engagement chart
  s.addText("Contributor Avg Engagement Rate (Q1)", {
    x: 6.0, y: 1.2, w: 3.7, h: 0.3,
    fontFace: FONT.body, fontSize: 13, color: C.navy, bold: true, margin: 0,
  });

  s.addChart(pres.charts.BAR, [{
    name: "Avg ER %",
    labels: ["Reotutar", "Crusco", "Doyen", "Williams", "Elly S.", "Rynne"],
    values: [5.48, 4.98, 3.53, 3.45, 3.24, 1.99],
  }], {
    x: 5.8, y: 1.55, w: 4.0, h: 3.0,
    barDir: "bar",
    chartColors: [C.blue],
    chartArea: { fill: { color: C.white } },
    catAxisLabelColor: C.darkText,
    catAxisLabelFontSize: 10,
    valAxisLabelColor: C.medText,
    valGridLine: { color: "E2E8F0", size: 0.5 },
    catGridLine: { style: "none" },
    showValue: true,
    dataLabelPosition: "outEnd",
    dataLabelColor: C.darkText,
    dataLabelFontSize: 10,
    showLegend: false,
    valAxisMaxVal: 7,
  });

  s.addText("New contributors Brooke Reotutar and Jacqueline Crusco significantly outperform the page average (3.67%).", {
    x: 0.5, y: 4.75, w: 9.0, h: 0.35,
    fontFace: FONT.body, fontSize: 12, color: C.blue, italic: true, margin: 0,
  });
}

// ========== SLIDE 14: SECTION DIVIDER - Q2 Strategy ==========
{
  const s = pres.addSlide();
  s.background = { color: C.navy };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.12, h: 5.625, fill: { color: C.blue } });
  s.addText("04", {
    x: 0.8, y: 1.5, w: 1, h: 0.6,
    fontFace: FONT.body, fontSize: 48, color: C.lightBlue, bold: true, margin: 0,
  });
  s.addText("Q2 Strategy & Priorities", {
    x: 0.8, y: 2.2, w: 8, h: 0.8,
    fontFace: FONT.head, fontSize: 38, color: C.white, bold: true, margin: 0,
  });
  s.addText("Five strategic priorities driving our Q2 2026 execution plan", {
    x: 0.8, y: 3.1, w: 7, h: 0.5,
    fontFace: FONT.body, fontSize: 16, color: C.lightText, margin: 0,
  });
}

// ========== SLIDE 15: Five Strategic Priorities ==========
{
  const s = pres.addSlide();
  s.background = { color: C.offWhite };
  s.addText("Five Strategic Priorities for Q2 2026", {
    x: 0.8, y: 0.3, w: 8.4, h: 0.55,
    fontFace: FONT.head, fontSize: 26, color: C.navy, bold: true, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 0.88, w: 1.0, h: 0.04, fill: { color: C.blue } });

  const priorities = [
    { num: "1", title: "Refresh Sponsored Creative", desc: "4-6 creative variants per campaign, region-specific copy, bi-weekly rotation to combat fatigue", impact: "Restore ER from 0.77% to 1.20%" },
    { num: "2", title: "Own First-Party Data Narrative", desc: "5-part content series positioning LinkedIn as authority on privacy-first B2B advertising", impact: "Frame every competitive conversation" },
    { num: "3", title: "Scale High-Performing Contributors", desc: "Formalize contributor program: Reotutar, Crusco, Kearns, Doyen + 1-2 new voices", impact: "Lift organic ER by 0.3-0.5 pts" },
    { num: "4", title: "Accelerate Video Investment", desc: "Increase video to 18-20% of organic output (from ~10%). Short-form product demos, trend takes", impact: "Compete for younger B2B audience" },
    { num: "5", title: "Capture X Budget Migration", desc: "Landing page, migration guide, ad credits for B2B advertisers leaving X", impact: "50+ new advertiser conversions" },
  ];

  priorities.forEach((p, i) => {
    const y = 1.15 + i * 0.85;
    // Card
    s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y, w: 9.2, h: 0.75, fill: { color: C.white }, shadow: mkShadow() });
    // Number circle
    s.addShape(pres.shapes.OVAL, { x: 0.55, y: y + 0.12, w: 0.5, h: 0.5, fill: { color: C.blue } });
    s.addText(p.num, {
      x: 0.55, y: y + 0.12, w: 0.5, h: 0.5,
      fontFace: FONT.body, fontSize: 18, color: C.white, bold: true, align: "center", valign: "middle", margin: 0,
    });
    // Title
    s.addText(p.title, {
      x: 1.25, y: y + 0.05, w: 3.5, h: 0.3,
      fontFace: FONT.body, fontSize: 14, color: C.navy, bold: true, margin: 0,
    });
    // Description
    s.addText(p.desc, {
      x: 1.25, y: y + 0.38, w: 5.0, h: 0.3,
      fontFace: FONT.body, fontSize: 10.5, color: C.medText, margin: 0,
    });
    // Impact
    s.addText(p.impact, {
      x: 7.0, y: y + 0.12, w: 2.4, h: 0.5,
      fontFace: FONT.body, fontSize: 11, color: C.green, bold: true, align: "right", valign: "middle", margin: 0,
    });
  });
}

// ========== SLIDE 16: Competitive Response Playbook ==========
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addText("Competitive Response Playbook", {
    x: 0.8, y: 0.35, w: 8.4, h: 0.6,
    fontFace: FONT.head, fontSize: 26, color: C.navy, bold: true, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 0.95, w: 1.0, h: 0.04, fill: { color: C.blue } });

  // 2x2 grid
  const cards = [
    { title: "vs. Google", subtitle: "Complementary Positioning", actions: "Publish 'LinkedIn + Google: Better Together' guide\nCreate targeting precision comparison\nDevelop complementary ROI calculator", color: C.chartTeal, x: 0.4, y: 1.25 },
    { title: "vs. Meta", subtitle: "Defend Quality, Attack Context", actions: "Launch 'Verified vs. Inferred' content series\nPublish quarterly lead quality benchmarks\nInvest in mid-market case studies", color: C.red, x: 5.15, y: 1.25 },
    { title: "vs. X", subtitle: "Capture the Migration", actions: "Create 'LinkedIn for Tech Marketers' page\nDevelop X-to-LinkedIn migration guide\nOffer ad credits for transitioning advertisers", color: C.green, x: 0.4, y: 3.35 },
    { title: "vs. TikTok", subtitle: "Compete on Video, Win on Data", actions: "Invest in LinkedIn video product quality\nPublish Gen Z B2B buyer content\nPosition regulatory risk as reliability factor", color: C.chartPurple, x: 5.15, y: 3.35 },
  ];

  cards.forEach((card) => {
    s.addShape(pres.shapes.RECTANGLE, { x: card.x, y: card.y, w: 4.5, h: 1.9, fill: { color: C.offWhite }, shadow: mkShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x: card.x, y: card.y, w: 4.5, h: 0.06, fill: { color: card.color } });
    s.addText(card.title, {
      x: card.x + 0.2, y: card.y + 0.15, w: 2.0, h: 0.3,
      fontFace: FONT.body, fontSize: 15, color: C.navy, bold: true, margin: 0,
    });
    s.addText(card.subtitle, {
      x: card.x + 2.2, y: card.y + 0.17, w: 2.1, h: 0.25,
      fontFace: FONT.body, fontSize: 10, color: card.color, bold: true, align: "right", margin: 0,
    });
    // Actions as bullet list
    const actionLines = card.actions.split("\n");
    s.addText(actionLines.map((a, i) => ({
      text: a,
      options: { bullet: true, breakLine: i < actionLines.length - 1 },
    })), {
      x: card.x + 0.2, y: card.y + 0.55, w: 4.1, h: 1.2,
      fontFace: FONT.body, fontSize: 10.5, color: C.medText,
    });
  });
}

// ========== SLIDE 17: SECTION DIVIDER - KPIs ==========
{
  const s = pres.addSlide();
  s.background = { color: C.navy };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.12, h: 5.625, fill: { color: C.blue } });
  s.addText("05", {
    x: 0.8, y: 1.5, w: 1, h: 0.6,
    fontFace: FONT.body, fontSize: 48, color: C.lightBlue, bold: true, margin: 0,
  });
  s.addText("KPIs & Timeline", {
    x: 0.8, y: 2.2, w: 8, h: 0.8,
    fontFace: FONT.head, fontSize: 38, color: C.white, bold: true, margin: 0,
  });
  s.addText("Targets, milestones & execution calendar for Q2 2026", {
    x: 0.8, y: 3.1, w: 7, h: 0.5,
    fontFace: FONT.body, fontSize: 16, color: C.lightText, margin: 0,
  });
}

// ========== SLIDE 18: KPI Targets ==========
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addText("Q2 2026 KPI Targets", {
    x: 0.8, y: 0.35, w: 8.4, h: 0.6,
    fontFace: FONT.head, fontSize: 26, color: C.navy, bold: true, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 0.95, w: 1.0, h: 0.04, fill: { color: C.blue } });

  // Organic KPIs
  s.addText("ORGANIC", {
    x: 0.5, y: 1.2, w: 4.5, h: 0.3,
    fontFace: FONT.body, fontSize: 11, color: C.blue, bold: true, margin: 0, charSpacing: 3,
  });

  const orgKPIs = [
    ["Engagement Rate", "3.66%", "4.00%"],
    ["Clicks per Post", "871", "950"],
    ["Post Volume (Quarter)", "76", "85-95"],
    ["Active Contributors", "7", "9-10"],
    ["Video as % of Output", "~10%", "18-20%"],
  ];

  // Header
  s.addText("Metric", { x: 0.5, y: 1.55, w: 2.0, h: 0.25, fontFace: FONT.body, fontSize: 10, color: C.medText, bold: true, margin: 0 });
  s.addText("Q1 Baseline", { x: 2.5, y: 1.55, w: 1.0, h: 0.25, fontFace: FONT.body, fontSize: 10, color: C.medText, bold: true, align: "right", margin: 0 });
  s.addText("Q2 Target", { x: 3.5, y: 1.55, w: 1.0, h: 0.25, fontFace: FONT.body, fontSize: 10, color: C.medText, bold: true, align: "right", margin: 0 });

  orgKPIs.forEach((row, i) => {
    const y = 1.85 + i * 0.38;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y, w: 4.3, h: 0.33, fill: { color: i % 2 === 0 ? C.offWhite : C.white } });
    s.addText(row[0], { x: 0.5, y, w: 2.0, h: 0.33, fontFace: FONT.body, fontSize: 11, color: C.darkText, valign: "middle", margin: 0 });
    s.addText(row[1], { x: 2.5, y, w: 1.0, h: 0.33, fontFace: FONT.body, fontSize: 11, color: C.medText, align: "right", valign: "middle", margin: 0 });
    s.addText(row[2], { x: 3.5, y, w: 1.0, h: 0.33, fontFace: FONT.body, fontSize: 11, color: C.green, bold: true, align: "right", valign: "middle", margin: 0 });
  });

  // Sponsored KPIs
  s.addText("SPONSORED", {
    x: 5.3, y: 1.2, w: 4.5, h: 0.3,
    fontFace: FONT.body, fontSize: 11, color: C.blue, bold: true, margin: 0, charSpacing: 3,
  });

  const spKPIs = [
    ["Engagement Rate", "0.77%", "1.20%"],
    ["CTR", "~1.37%", "1.50%"],
    ["Creative Variants/Campaign", "1", "4-6"],
    ["Creative Refresh Cycle", "None", "Bi-weekly"],
    ["New Advertisers (X migration)", "--", "50+"],
  ];

  s.addText("Metric", { x: 5.3, y: 1.55, w: 2.0, h: 0.25, fontFace: FONT.body, fontSize: 10, color: C.medText, bold: true, margin: 0 });
  s.addText("Q1 Baseline", { x: 7.3, y: 1.55, w: 1.0, h: 0.25, fontFace: FONT.body, fontSize: 10, color: C.medText, bold: true, align: "right", margin: 0 });
  s.addText("Q2 Target", { x: 8.3, y: 1.55, w: 1.2, h: 0.25, fontFace: FONT.body, fontSize: 10, color: C.medText, bold: true, align: "right", margin: 0 });

  spKPIs.forEach((row, i) => {
    const y = 1.85 + i * 0.38;
    s.addShape(pres.shapes.RECTANGLE, { x: 5.2, y, w: 4.4, h: 0.33, fill: { color: i % 2 === 0 ? C.offWhite : C.white } });
    s.addText(row[0], { x: 5.3, y, w: 2.0, h: 0.33, fontFace: FONT.body, fontSize: 11, color: C.darkText, valign: "middle", margin: 0 });
    s.addText(row[1], { x: 7.3, y, w: 1.0, h: 0.33, fontFace: FONT.body, fontSize: 11, color: C.medText, align: "right", valign: "middle", margin: 0 });
    s.addText(row[2], { x: 8.3, y, w: 1.2, h: 0.33, fontFace: FONT.body, fontSize: 11, color: C.green, bold: true, align: "right", valign: "middle", margin: 0 });
  });

  // Revenue KPIs at bottom
  s.addText("REVENUE & COMPETITIVE", {
    x: 0.5, y: 3.85, w: 9.0, h: 0.3,
    fontFace: FONT.body, fontSize: 11, color: C.blue, bold: true, margin: 0, charSpacing: 3,
  });

  const revCards = [
    { label: "Ad Revenue Pace", target: "$9.7B annual" },
    { label: "B2B Budget Share", target: "Maintain 41%+" },
    { label: "ROAS Advantage", target: "Maintain 121%" },
    { label: "Mid-Market ARPA", target: "+8% QoQ" },
  ];

  revCards.forEach((rc, i) => {
    const x = 0.4 + i * 2.35;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 4.2, w: 2.15, h: 0.95, fill: { color: C.offWhite }, shadow: mkShadow() });
    s.addText(rc.target, {
      x, y: 4.25, w: 2.15, h: 0.5,
      fontFace: FONT.body, fontSize: 16, color: C.navy, bold: true, align: "center", valign: "middle", margin: 0,
    });
    s.addText(rc.label, {
      x, y: 4.75, w: 2.15, h: 0.35,
      fontFace: FONT.body, fontSize: 10, color: C.medText, align: "center", margin: 0,
    });
  });
}

// ========== SLIDE 19: Q2 Timeline ==========
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addText("Q2 2026 Execution Timeline", {
    x: 0.8, y: 0.35, w: 8.4, h: 0.6,
    fontFace: FONT.head, fontSize: 26, color: C.navy, bold: true, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 0.95, w: 1.0, h: 0.04, fill: { color: C.blue } });

  const months = [
    {
      name: "APRIL", subtitle: "Foundation & Launch", color: C.blue,
      items: [
        "Launch Contributor Acceleration Program",
        "Begin sponsored creative refresh (4-6 variants)",
        "Publish First-Party Data series Part 1",
        "Start X-to-LinkedIn migration page development",
        "Ramp video content to 3-4 posts/month",
      ],
    },
    {
      name: "MAY", subtitle: "Scale & Amplify", color: C.chartTeal,
      items: [
        "Publish First-Party Data series Parts 2-3",
        "Launch X migration campaign with ad credits",
        "NewFronts event coverage",
        "Deploy CTV case studies & launch materials",
        "Publish AI Search Visibility Guide",
      ],
    },
    {
      name: "JUNE", subtitle: "Optimize & Report", color: C.chartGold,
      items: [
        "Cannes Lions event coverage",
        "Complete First-Party Data series (Parts 4-5)",
        "Complete Product Feature sprint (8-10 total)",
        "Second creative rotation cycle",
        "Compile Q2 performance & prepare Q3 plan",
      ],
    },
  ];

  months.forEach((month, mi) => {
    const x = 0.3 + mi * 3.2;
    // Month header
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.2, w: 3.0, h: 0.5, fill: { color: month.color } });
    s.addText(month.name, {
      x, y: 1.2, w: 3.0, h: 0.3,
      fontFace: FONT.body, fontSize: 14, color: C.white, bold: true, align: "center", valign: "middle", margin: 0,
    });
    s.addText(month.subtitle, {
      x, y: 1.48, w: 3.0, h: 0.22,
      fontFace: FONT.body, fontSize: 9, color: C.white, align: "center", margin: 0,
    });

    // Items card
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.75, w: 3.0, h: 3.3, fill: { color: C.offWhite }, shadow: mkShadow() });

    s.addText(month.items.map((item, i) => ({
      text: item,
      options: { bullet: true, breakLine: i < month.items.length - 1 },
    })), {
      x: x + 0.15, y: 1.9, w: 2.7, h: 3.0,
      fontFace: FONT.body, fontSize: 10.5, color: C.darkText,
      paraSpaceAfter: 8,
    });
  });
}

// ========== SLIDE 20: CLOSING ==========
{
  const s = pres.addSlide();
  s.background = { color: C.navy };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: C.blue } });

  s.addText("Key Takeaways", {
    x: 0.8, y: 0.8, w: 8.4, h: 0.7,
    fontFace: FONT.head, fontSize: 34, color: C.white, bold: true, margin: 0,
  });

  const takeaways = [
    "LinkedIn's B2B dominance is strengthening: 41% budget share, 121% ROAS, $9.7B projected revenue",
    "Organic content quality improved significantly: per-post clicks +72%, engagement rate +16.5%",
    "Sponsored creative needs urgent refresh: engagement rate dropped 41.7% due to creative fatigue",
    "Privacy tailwinds widen our first-party data moat: own the narrative now",
    "Scale proven contributors, invest in video, capture X migration budgets",
  ];

  s.addText(takeaways.map((t, i) => ({
    text: t,
    options: { bullet: true, breakLine: i < takeaways.length - 1 },
  })), {
    x: 0.8, y: 1.7, w: 8.4, h: 2.8,
    fontFace: FONT.body, fontSize: 15, color: C.white,
    paraSpaceAfter: 14,
    bullet: { color: C.lightBlue },
  });

  s.addText("Thank You", {
    x: 0.8, y: 4.3, w: 8.4, h: 0.6,
    fontFace: FONT.head, fontSize: 28, color: C.lightBlue, bold: true, margin: 0,
  });

  s.addText("LinkedIn Marketing Solutions  |  Q1 2026 QBR  |  March 2026", {
    x: 0.8, y: 4.9, w: 8.4, h: 0.35,
    fontFace: FONT.body, fontSize: 12, color: C.lightText, margin: 0,
  });

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.375, w: 10, h: 0.25, fill: { color: C.blue } });
}

// ========== WRITE FILE ==========
const outPath = path.join(__dirname, "Q1-2026-QBR-Presentation.pptx");
pres.writeFile({ fileName: outPath }).then(() => {
  console.log("Deck created:", outPath);
}).catch((err) => {
  console.error("Error:", err);
});
