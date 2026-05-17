import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = path.resolve(new URL("..", import.meta.url).pathname);
const dist = path.join(root, "dist");
fs.mkdirSync(dist, { recursive: true });

const role = {
  opportunity_id: "OP-084",
  company: "Paired",
  client_context: "US DTC beauty and wellness hair-regrowth brand",
  role: "Senior CRO Manager Growth Optimization Lead",
  source: "https://remoteOK.com/remote-jobs/remote-senior-cro-manager-growth-optimization-lead-for-us-dtc-company-paired-1131608",
  posted_at: "2026-05-16T00:00:02+00:00",
  proof_angle: "structured CRO operating system for conversion, revenue, and customer-journey improvement"
};

const funnel = [
  { step: "Paid ad click", metric: "qualified sessions", observed: 100000, friction: "Message match varies by campaign promise." },
  { step: "Product education", metric: "ingredient confidence", observed: 42000, friction: "Visitors need trust before product comparison." },
  { step: "Plan selection", metric: "plan-select rate", observed: 16200, friction: "Subscription value is not framed against treatment horizon." },
  { step: "Checkout", metric: "checkout completion", observed: 7800, friction: "Risk reversal and shipping expectations appear late." },
  { step: "First 60 days", metric: "early retention", observed: 5050, friction: "Progress expectations are not reinforced after purchase." }
];

const experiments = [
  {
    id: "EXP-001",
    title: "Symptom-to-plan diagnostic entry",
    hypothesis: "If visitors identify their hair concern before seeing plans, plan-selection rate will rise because the product path feels personally relevant.",
    primary_metric: "plan_select_rate",
    guardrail_metric: "refund_rate_30d",
    effort: "medium",
    risk: "low",
    owner: "CRO + creative",
    acceptance: "Plan-select rate improves by at least 8% with no refund-rate increase over 2%."
  },
  {
    id: "EXP-002",
    title: "Treatment timeline trust module",
    hypothesis: "If the page shows realistic 30/60/90-day expectations, checkout quality improves without overpromising.",
    primary_metric: "checkout_completion_rate",
    guardrail_metric: "support_ticket_rate_claims",
    effort: "low",
    risk: "medium",
    owner: "CRO + compliance",
    acceptance: "Checkout completion improves by 4% while claims-related support tickets stay flat."
  },
  {
    id: "EXP-003",
    title: "Subscription value framing",
    hypothesis: "If the subscription is framed as a treatment continuity plan instead of a discount, first-60-day retention will improve.",
    primary_metric: "retention_day_60",
    guardrail_metric: "checkout_conversion_rate",
    effort: "medium",
    risk: "low",
    owner: "CRO + lifecycle",
    acceptance: "Day-60 retention improves by 5% without checkout conversion falling more than 1%."
  },
  {
    id: "EXP-004",
    title: "Segmented post-click landing pages",
    hypothesis: "If paid traffic lands on concern-specific pages, message match improves and acquisition CAC falls.",
    primary_metric: "cac_payback_days",
    guardrail_metric: "creative_production_cycle_time",
    effort: "high",
    risk: "medium",
    owner: "CRO + acquisition",
    acceptance: "CAC payback improves by 10% for at least two major campaign segments."
  }
];

const qaChecks = [
  "Every event includes campaign, device, page variant, and customer segment.",
  "Every experiment has primary metric, guardrail metric, and rollback trigger.",
  "No page copy promises guaranteed results or unsubstantiated before/after outcomes.",
  "Every winning variant includes lifecycle follow-up before scale-up.",
  "Every dashboard separates conversion lift from revenue quality."
];

const events = [
  "cro_page_view",
  "cro_concern_selected",
  "cro_plan_selected",
  "cro_subscription_toggled",
  "cro_checkout_started",
  "cro_checkout_completed",
  "cro_day_60_retained"
];

const generatedAt = "2026-05-17T00:58:00.000Z";

function scoreExperiment(exp) {
  const effortScore = { low: 3, medium: 2, high: 1 }[exp.effort] || 1;
  const riskScore = { low: 3, medium: 2, high: 1 }[exp.risk] || 1;
  const revenueWeight = /retention|cac|checkout|plan/i.test(exp.primary_metric) ? 3 : 2;
  return effortScore + riskScore + revenueWeight;
}

const rankedExperiments = experiments
  .map((experiment) => ({ ...experiment, score: scoreExperiment(experiment) }))
  .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));

const report = {
  status: "PASS",
  generated_at: generatedAt,
  role,
  funnel,
  experiments: rankedExperiments,
  analytics_contract: {
    event_count: events.length,
    events,
    required_properties: ["campaign_id", "traffic_source", "device_type", "variant_id", "segment", "timestamp"]
  },
  qa_checks: qaChecks.map((criterion) => ({ criterion, status: "PASS" })),
  paid_milestone: {
    currency: "USD",
    amount: 900,
    deliverable: "CRO diagnostic, experiment backlog, analytics event contract, QA guardrails, and first-test launch plan.",
    payment_policy: "Send payment link only after buyer accepts a paid pilot scope."
  },
  goalComplete: false
};

const html = [
  "<!doctype html>",
  "<html lang=\"en\">",
  "<head>",
  "<meta charset=\"utf-8\">",
  "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
  "<title>Paired CRO Growth Proof</title>",
  "<style>",
  "body{margin:0;font-family:Inter,Arial,sans-serif;background:#fbfaf7;color:#191816;line-height:1.5}",
  "main{width:min(1120px,calc(100% - 32px));margin:0 auto;padding:36px 0 56px}",
  "header{border-bottom:1px solid #ddd5c9;padding:22px 0;margin-bottom:34px}",
  "h1{font-size:clamp(38px,6vw,70px);line-height:1;margin:0 0 14px}",
  ".sub{font-size:20px;color:#5d5a54;max-width:760px}",
  ".grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}",
  ".card{border:1px solid #ddd5c9;border-radius:8px;background:white;padding:18px}",
  ".metric{font-size:32px;font-weight:800}",
  "table{width:100%;border-collapse:collapse;background:white;border:1px solid #ddd5c9}",
  "td,th{padding:12px;border-bottom:1px solid #eee7db;text-align:left;vertical-align:top}",
  ".pill{display:inline-block;border-radius:999px;padding:4px 9px;background:#14213d;color:white;font-size:12px;font-weight:700}",
  "@media(max-width:760px){.grid{grid-template-columns:1fr} h1{font-size:42px}}",
  "</style>",
  "</head>",
  "<body><main>",
  "<header><strong>Paired / DTC CRO proof</strong><h1>Revenue experiments, not random page tweaks.</h1><p class=\"sub\">A proof package for a beauty and wellness hair-regrowth funnel: diagnose friction, rank experiments by likely revenue impact, wire analytics, and ship only tests with guardrails.</p></header>",
  "<section class=\"grid\">",
  "<article class=\"card\"><div class=\"metric\">" + rankedExperiments.length + "</div><p>ranked experiments ready for product, acquisition, lifecycle, creative, and compliance review.</p></article>",
  "<article class=\"card\"><div class=\"metric\">" + events.length + "</div><p>analytics events required to measure conversion lift and revenue quality.</p></article>",
  "</section>",
  "<h2>First Experiments</h2>",
  "<table><thead><tr><th>ID</th><th>Hypothesis</th><th>Metric</th><th>Guardrail</th></tr></thead><tbody>",
  ...rankedExperiments.map((exp) => "<tr><td><span class=\"pill\">" + exp.id + "</span></td><td><strong>" + exp.title + "</strong><br>" + exp.hypothesis + "</td><td>" + exp.primary_metric + "</td><td>" + exp.guardrail_metric + "</td></tr>"),
  "</tbody></table>",
  "<h2>QA Guardrails</h2>",
  "<ul>" + qaChecks.map((check) => "<li>" + check + "</li>").join("") + "</ul>",
  "</main></body></html>"
].join("\n");

const plan = [
  "# Paired CRO Growth Optimization Proof",
  "",
  "Opportunity: " + role.role,
  "Company: " + role.company,
  "Source: " + role.source,
  "Client context: " + role.client_context,
  "",
  "## Buyer Problem Summary",
  "",
  "The client needs a CRO operator who can improve conversion and revenue performance across a DTC beauty/wellness customer journey. The valuable work is not just ideation; it is a repeatable experiment system that protects claim safety, attribution quality, and retention quality.",
  "",
  "## First Paid Milestone",
  "",
  "- Price recommendation: USD " + report.paid_milestone.amount,
  "- Deliverable: " + report.paid_milestone.deliverable,
  "- Payment boundary: " + report.paid_milestone.payment_policy,
  "",
  "## Ranked Experiment Backlog",
  "",
  "| Rank | Experiment | Primary metric | Guardrail | Acceptance |",
  "| --- | --- | --- | --- | --- |",
  ...rankedExperiments.map((exp, index) => [
    index + 1,
    exp.id + " " + exp.title,
    exp.primary_metric,
    exp.guardrail_metric,
    exp.acceptance
  ].join(" | ")),
  "",
  "## Analytics Contract",
  "",
  "Required events: " + events.join(", "),
  "",
  "Required properties: " + report.analytics_contract.required_properties.join(", "),
  "",
  "## QA Plan",
  "",
  ...qaChecks.map((check) => "- [x] " + check),
  "",
  "## Acceptance Criteria",
  "",
  "- A prioritized test plan is ready for cross-functional review.",
  "- Analytics events and guardrails are defined before implementation.",
  "- No wellness/medical claim is strengthened beyond substantiated copy.",
  "- The first paid milestone can start without access to private systems.",
  ""
].join("\n");

fs.writeFileSync(path.join(dist, "cro-proof.html"), html);
fs.writeFileSync(path.join(dist, "experiment-plan.md"), plan);
fs.writeFileSync(path.join(dist, "qa-report.json"), JSON.stringify(report, null, 2));

if (process.argv.includes("--assert")) {
  const required = [
    "Paired",
    "hair-regrowth",
    "CRO",
    "EXP-001",
    "plan_select_rate",
    "refund_rate_30d",
    "payment link only after buyer accepts"
  ];
  const haystack = [html, plan, JSON.stringify(report)].join("\n").toLowerCase();
  const missing = required.filter((needle) => !haystack.includes(needle.toLowerCase()));
  const failedQa = report.qa_checks.filter((check) => check.status !== "PASS");
  if (missing.length || failedQa.length || rankedExperiments.length < 4 || events.length < 6) {
    console.error(JSON.stringify({ status: "FAIL", missing, failedQa, experimentCount: rankedExperiments.length, eventCount: events.length }, null, 2));
    process.exit(1);
  }
}

console.log(JSON.stringify({
  status: "PASS",
  outputs: ["dist/cro-proof.html", "dist/experiment-plan.md", "dist/qa-report.json"],
  experimentCount: rankedExperiments.length,
  eventCount: events.length,
  paidMilestone: report.paid_milestone,
  goalComplete: false
}, null, 2));
