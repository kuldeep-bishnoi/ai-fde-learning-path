window.MODULES = window.MODULES || [];
window.MODULES.push({
  id: "ai-10",
  track: "ai",
  num: "Module 10",
  title: "Production architectures from real companies",
  time: "1–2 weeks",
  lede: `Real AI systems that companies run in production, rebuilt from their own engineering write-ups: what problem they solved, how the pieces fit, the numbers they reported, what broke, and what they changed. Every case links back to the lessons that teach each technique, and ends with a 90-second way to explain it in an interview. All facts are cited to the original posts; the diagrams are redrawn in this course's style.`,
  why: `<p>Interviewers for AI engineer and forward-deployed roles rarely ask "what is RAG?". They ask "how would you build this for real?" and probe for production detail: evals, failure modes, cost, human review, the boundary between rules and model judgement. The fastest way to sound like someone who has shipped is to know how teams that have shipped actually did it.</p><p>This module puts the techniques from Modules 1–9 together in more than twenty real systems: invoice extraction, finance and supplier operations agents, text-to-SQL, enterprise RAG and support bots with guardrails, rerankers and AI search, in-product and multi-agent assistants, coding and legal-drafting agents, incident-response agents, evaluation-first teams, cost engineering with fine-tuned small models, batch LLM platforms, voice agents, and the gateway layer underneath them all.</p>`,
  tools: ["Reading architecture write-ups critically", "Agent vs workflow vs hybrid designs", "Human-in-the-loop review", "Golden datasets and staged evals", "Text-to-SQL pipelines", "Agentic RAG", "LLM gateways", "Caching and distillation for cost"],
  lessons: [
{
  t: "How to read, and present, a production AI architecture",
  zero: `<p>This module is twenty-six real systems, each taken from a public engineering write-up. Lessons 2–13 cover Uber's invoice pipeline, Ramp's merchant-fixing agent, Wayfair's supplier tickets, two text-to-SQL bots, two RAG assistants, Shopify's in-product agent, Anthropic's research agents, Zepto's support agents, Yelp's search, and the gateways at Grab and Uber. Lessons 14–27 add support RAG with guardrails (DoorDash), retrieval and reranking (Intercom, Dropbox, Figma), two more text-to-SQL systems (Pinterest and Swiggy), batch processing (Instacart), incident response (Meta, Razorpay), coding and document agents (Stripe, Cursor, Harvey), fine-tuned classifiers and evaluation practice (two from Airbnb), and a voice agent (Cisco Webex). Blog posts are written by engineers who are proud of their work, and sometimes by vendors. They mix architecture, results and marketing, and they leave things out. This lesson gives you one way to read any of them, and one way to explain any of them out loud.</p>
<p>Start with what reading well looks like. Here is one real post, Wayfair's tech blog from October 2025, read with six questions. Everything in the right-hand column comes from the post or is marked as missing.</p>
<div class="tbl"><table><thead><tr><th>Question</th><th>Wayfair: supplier ticket triage</th></tr></thead><tbody>
<tr><td><b>1. Problem and constraints</b></td><td>Suppliers email Wayfair; each email becomes a ticket in SupportHub (built on JIRA). People had to set three fields by hand on every ticket: supplier ID, question type (81 categories) and preferred language.</td></tr>
<tr><td><b>2. Components and data flow</b></td><td>Webhook → Pub/Sub event → a consumer starts a LangGraph graph → LLM classifies question type → LLM detects language → a ReAct agent with a BigQuery tool finds the supplier ID → fields written back through the JIRA API. Traces and alerts in Arize.</td></tr>
<tr><td><b>3. Numbers</b></td><td>Accuracy: question type 93%, language 98%, supplier ID 88%. People set question type correctly 75% of the time (the only human baseline given).</td></tr>
<tr><td><b>4. Failure and evolution</b></td><td>First design: a supervisor agent with specialist agents. Agents ignored each other's outputs, and the supervisor called agents more than once for no reason. In one case the language was detected correctly but the ticket agent decided no update was needed. Second design: a fixed workflow, which was reliable and cheaper (fewer LLM calls) but failed on edge cases such as a supplier email mistyped with ".con". Final design: the workflow, with one ReAct agent only for the lookup step.</td></tr>
<tr><td><b>5. Trade-offs</b></td><td>Autonomy versus reliability: an agent handles messy inputs, a workflow is predictable, debuggable and cheap. They put the agent only where messiness lives.</td></tr>
<tr><td><b>6. What is not stated</b></td><td>Which models; how the accuracy figures were measured (test set size, period, method); whether a person checks the agent's output; latency and cost; guardrails and step limits.</td></tr>
</tbody></table></div>
<p>Six rows, and you can now explain the system, judge its claims and say what you would ask the authors. Notice row 6: <b>"not stated" is a finding</b>, not a gap in your reading. An interviewer who hears "the post doesn't say how the 88% was measured, so I would check that first" hears an engineer.</p>
<p>The twenty-six cases also share parts. Again and again you will see the same six building blocks: a <b>gateway</b> in front of the models, <b>retrieval</b> to bring in the right data, a deliberate <b>boundary between workflow and agent</b>, <b>evals</b>, <b>human review</b>, and <b>cost controls</b>. Learn to spot them and every new architecture becomes a variation on something you already know.</p>
<div class="callout key"><b>This lesson shows</b> the six-question reading framework in detail, the six recurring building blocks with an overview table mapping all twenty-six cases to them, a reference architecture assembled from those parts (the figure), how to read the numbers in a post critically, and a 90-second structure for presenting any case in a system-design interview.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 530" role="img" aria-label="A reference architecture assembled from the recurring parts of the twenty-six cases: user, gateway, router, retrieval, workflow and agent core, tools and systems of record, human review, evals and monitoring, cost controls, each labelled with the lessons whose case uses it"><g data-s="1"><use href="#i-person" x="32" y="128" width="44" height="44" class="ico"/><text class="t-l" x="54" y="194" text-anchor="middle">Request</text><text class="t-n" x="54" y="212" text-anchor="middle">chat · ticket</text><text class="t-n" x="54" y="228" text-anchor="middle">search · email</text><path class="ar" d="M80 150 L106 150"/></g><g data-s="2"><rect class="n" x="110" y="108" width="110" height="88" rx="10"/><text class="t-l" x="165" y="132" text-anchor="middle">Gateway</text><text class="t-n" x="165" y="152" text-anchor="middle">keys · quotas</text><text class="t-n" x="165" y="168" text-anchor="middle">audit · PII</text><text class="t-n" x="165" y="186" text-anchor="middle">L13 L27</text></g><g data-s="3"><path class="ar" d="M222 152 L228 152"/><path class="n" d="M268 124 L306 152 L268 180 L230 152 Z"/><text class="t-b" x="268" y="156" text-anchor="middle">Router</text><text class="t-n" x="268" y="200" text-anchor="middle">L5 L6 L8</text><text class="t-n" x="268" y="216" text-anchor="middle">L11 L16</text></g><g data-s="4"><rect class="n" x="316" y="8" width="208" height="100" rx="10"/><use href="#i-search" x="340" y="14" width="30" height="30" class="ico"/><text class="t-l" x="436" y="34" text-anchor="middle">Retrieval</text><text class="t-n" x="420" y="58" text-anchor="middle">vector · BM25 · KG · APIs</text><text class="t-n" x="420" y="78" text-anchor="middle">L3 L5–L8 L10 L12 L14–L18</text><text class="t-n" x="420" y="96" text-anchor="middle">L20 L21 L24 L27</text><path class="ar" d="M420 110 L420 116"/></g><g data-s="5"><path class="ar" d="M308 152 L326 152"/><rect class="n-ai" x="330" y="120" width="180" height="88" rx="10"/><use href="#i-llm" x="338" y="128" width="30" height="30" class="ico-ai"/><text class="t-l" x="440" y="148" text-anchor="middle">Workflow</text><text class="t-l" x="440" y="166" text-anchor="middle">+ agent</text><text class="t-n" x="420" y="186" text-anchor="middle">fixed steps; agent only</text><text class="t-n" x="420" y="200" text-anchor="middle">where input is messy</text></g><g data-s="6"><path class="ar" d="M512 162 L546 162"/><rect class="n" x="550" y="120" width="156" height="104" rx="10"/><use href="#i-db" x="558" y="128" width="30" height="30" class="ico"/><text class="t-l" x="646" y="148" text-anchor="middle">Tools +</text><text class="t-l" x="646" y="166" text-anchor="middle">records</text><text class="t-n" x="628" y="186" text-anchor="middle">validated actions</text><text class="t-n" x="628" y="203" text-anchor="middle">L2–L4 L9 L11</text><text class="t-n" x="628" y="219" text-anchor="middle">L21 L22 L24</text></g><g data-s="7"><path class="ar" d="M490 210 L546 254"/><rect class="n-fde" x="550" y="236" width="156" height="86" rx="10"/><use href="#i-person" x="558" y="244" width="28" height="28" class="ico-fde"/><text class="t-l" x="646" y="264" text-anchor="middle">Human</text><text class="t-l" x="646" y="282" text-anchor="middle">review</text><text class="t-n" x="628" y="300" text-anchor="middle">L2 L5 L6 L11 L14</text><text class="t-n" x="628" y="316" text-anchor="middle">L18 L22 L24 L26</text></g><g data-s="8"><path class="ar-d" d="M420 210 L420 326"/><rect class="n-ok" x="110" y="330" width="400" height="74" rx="10"/><use href="#i-check" x="120" y="340" width="30" height="30" class="ico-ok"/><text class="t-l" x="320" y="354" text-anchor="middle">Traces + evals + monitoring</text><text class="t-n" x="320" y="374" text-anchor="middle">golden set · judges · CI gate · A/B</text><text class="t-n" x="320" y="392" text-anchor="middle">most cases; none described in L13 L17 L19 L27</text></g><g data-s="9"><rect class="n-warn" x="550" y="334" width="156" height="104" rx="10"/><use href="#i-gear" x="558" y="342" width="28" height="28" class="ico-warn"/><text class="t-l" x="646" y="360" text-anchor="middle">Cost</text><text class="t-n" x="628" y="380" text-anchor="middle">cache · small model</text><text class="t-n" x="628" y="398" text-anchor="middle">L4 L5 L8–L10 L12</text><text class="t-n" x="628" y="414" text-anchor="middle">L13 L15 L17 L19</text><text class="t-n" x="628" y="430" text-anchor="middle">L20 L22 L23 L25</text><path class="ar-d" d="M165 198 L165 326"/></g><text class="t-s" x="360" y="460" text-anchor="middle">L2 Uber invoices · L3 Ramp · L4 Wayfair · L5 Uber QueryGPT · L6 LinkedIn SQL Bot · L7 Uber agentic RAG</text><text class="t-s" x="360" y="476" text-anchor="middle">L8 LinkedIn GenAI product · L9 Shopify Sidekick · L10 Anthropic research · L11 Zepto · L12 Yelp · L13 Grab + Uber gateways</text><text class="t-s" x="360" y="492" text-anchor="middle">L14 DoorDash · L15 Intercom Fin · L16 Dropbox Dash · L17 Figma · L18 Pinterest + Swiggy · L19 Instacart Maple · L20 Meta</text><text class="t-s" x="360" y="508" text-anchor="middle">L21 Razorpay Viveka · L22 Stripe Minions · L23 Cursor · L24 Harvey · L25 Airbnb classifiers · L26 Airbnb evals · L27 Webex voice</text></svg>`,
    steps: [
      "Every system starts with a request: a chat message, a support ticket, a search query, an email with an invoice attached, or an event from another system. Some systems have no user waiting at all: Instacart's batch jobs (lesson 19) and Figma's indexing (lesson 17) run offline, and Meta's and Razorpay's start from an incident or an alert (lessons 20–21). Write down the channel and the volume first; Yelp's millions of searches and Zepto's 100,000+ tickets a day shape everything that follows.",
      "A gateway sits in front of the models: one place for keys, quotas, audit logs, PII redaction and cost per team. Lesson 13 (Grab, Uber) is about one, and Webex (lesson 27) puts an LLM proxy with regional failover in front of its models; every other case needs the same functions somewhere, so ask where they live.",
      "A router decides which path or agent handles the request. QueryGPT (lesson 5) maps a question to business-domain workspaces, LinkedIn's SQL Bot (lesson 6) and GenAI product (lesson 8) classify intent, Zepto (lesson 11) routes to specialist agents, and Dropbox Dash (lesson 16) sends simple lookups to RAG and multi-step requests to an agent.",
      "Retrieval brings in the data the model does not have: vector or keyword search over documents, a knowledge graph of tables, candidate records, internal APIs or the web. Sixteen of the twenty-six cases depend on it, and lessons 15–18 are mostly about this box: rerankers, keyword-first search, multimodal embeddings and table metadata.",
      "The core is a deliberate mix of fixed workflow and agent. Uber's invoices (lesson 2) are a pure workflow; Ramp (lesson 3) allows one constrained decision; Wayfair (lesson 4) adds one agent node to a workflow; Shopify (lesson 9) runs a single agent loop; Anthropic (lesson 10) runs many agents. Stripe's blueprints (lesson 22) mix fixed lint and push steps with agent steps, and Harvey (lesson 24) moved from one-shot sub-agents to a tool-using agent. Where a team draws this line is the most important design choice in each case.",
      "Actions go through tools into systems of record (an ERP, JIRA, a merchant database, a store admin, a cancellation API), and only from an allowed set with validated arguments. Ramp's agent may only create, update or reassign; invalid output is rejected and retried. Stripe gives each coding agent a small curated set from nearly 500 internal tools, and Harvey lets deterministic code, not the model, edit the document's XML.",
      "Human review catches what automation should not decide alone: Uber's side-by-side invoice review, QueryGPT's table confirmation, LinkedIn's guided mode, Zepto's hand-off to a person at any point, DoorDash's fallback to human agents when a response fails its guardrail (lesson 14), and human review of every Stripe coding-agent pull request (lesson 22).",
      "Underneath runs the eval and monitoring loop: traces, a golden set, judges calibrated against people, a gate before deployment, A/B tests and sampled online review. Most cases describe some version of it; Airbnb's eval-driven development post (lesson 26) is entirely about it. The gateway, Figma, Instacart and Webex posts describe none, and the strongest cases describe it in the most detail.",
      "Cost controls are spread through the stack: Yelp caches and distils (lesson 12), QueryGPT prunes columns to save tokens (lesson 5), Shopify keeps its prompt cacheable (lesson 9), Anthropic scales effort to the query (lesson 10), and the gateways attribute cost per team (lesson 13). In lessons 14–27: Instacart moves work to cheaper batch APIs (lesson 19), Intercom replaces a vendor reranker with its own (lesson 15), Cursor speeds up edits with speculative decoding (lesson 23), and Airbnb's fine-tuned classifier on one GPU costs a small fraction of frontier APIs at production traffic (lesson 25)."
    ],
    cap: "A reference architecture assembled from the twenty-six cases: request, gateway, router, retrieval, workflow-plus-agent core, tools, human review, evals and cost controls. Labels show which lessons' cases use each part."
  },
  how: `<h4>The reading framework: six questions, in order</h4>
<ol>
<li><b>Problem and constraints.</b> What job does the system do, for whom, at what volume, and what makes it hard? Look for: traffic (requests a day), latency budget, accuracy bar, data limits (privacy, permissions, languages), and what the old process was. Constraints explain the architecture: Yelp precomputes because millions of searches a day cannot each wait for GPT-4 (lesson 12); Uber keeps people reviewing invoices before they reach the ERP and get paid (lesson 2).</li>
<li><b>Components and data flow.</b> Draw the boxes in the order data moves through them, offline (indexing, training, precomputation) separately from online (per request). For each box write what it does, why it is there and what is in it (model, index, tool). If you cannot draw it, you have not understood it yet.</li>
<li><b>Numbers.</b> Copy every figure exactly, with <i>what it measures</i>: accuracy of what, against what baseline, on how many examples, over what period. Then classify each one (see "Reading the numbers" in the Deep section).</li>
<li><b>Failure and evolution.</b> What broke, and what did they change? The v1 → v2 story is often the most valuable part of a post, because it shows the failure you would otherwise repeat: Wayfair's agents ignoring each other's outputs (lesson 4), Zepto's cancellation feature lowering intent accuracy before release (lesson 11).</li>
<li><b>Trade-offs.</b> What did they give up, and what alternatives did they consider? Common axes: autonomy versus reliability, quality versus cost, latency versus quality, freshness versus cost, central platform versus team speed.</li>
<li><b>What is not stated.</b> Models, eval set size, how a headline metric was computed, latency, cost, error rates, who reviews outputs, security. List the gaps explicitly; in an interview they become your questions and your design choices.</li>
</ol>
<h4>The six recurring building blocks</h4>
<ul>
<li><b>Gateway.</b> One internal service in front of every model call: keys, access rules, rate limits, provider routing, PII redaction, audit logs and cost attribution (AI Module 7, lesson 2).</li>
<li><b>Retrieval.</b> Getting the right data into the prompt: vector, keyword or hybrid search, re-ranking, knowledge graphs, or calls to internal APIs (AI Module 4).</li>
<li><b>Agent/workflow boundary.</b> Which steps are fixed code and which are decided by a model at run time. The cases range from no agent at all (Yelp) to many cooperating agents (Anthropic) (AI Module 6, lesson 3).</li>
<li><b>Evals.</b> A golden set, metrics per component and end to end, LLM judges calibrated against people, a gate before deployment, online monitoring and A/B tests (AI Module 5).</li>
<li><b>Human review.</b> Where a person confirms, corrects or takes over, and how their corrections flow back into the system (AI Module 6, lesson 7).</li>
<li><b>Cost controls.</b> Caching and precomputation, smaller or distilled models, trimming tokens, limiting agent effort, and per-team cost attribution (AI Module 7, lesson 3).</li>
</ul>
<h4>Overview: the twenty-six cases and the patterns each one shows</h4>
<p>Each cell says what the case's post describes. A dash means the post does not describe that block; it does not mean the company lacks it.</p>
<div class="tbl"><table><thead><tr><th>Lesson: case</th><th>Gateway</th><th>Retrieval</th><th>Agent / workflow boundary</th><th>Evals</th><th>Human review</th><th>Cost controls</th></tr></thead><tbody>
<tr><td>2. Uber: invoice processing</td><td>OCR runs on Uber's Vision Gateway (a computer-vision platform); no LLM gateway described</td><td>—</td><td>Pure workflow on Cadence: OCR → LLM extraction → business rules → review → ERP</td><td>Per-field accuracy against past invoice entries, header and line items</td><td>Review UI with the PDF and extracted fields side by side</td><td>— (reports savings against the manual process)</td></tr>
<tr><td>3. Ramp: merchant classification</td><td>—</td><td>Candidate merchants by embedding similarity and names that roughly match</td><td>One LLM decision from three allowed actions; invalid output rejected and retried</td><td>Staged: manual review, then proxy signals, then an LLM judge, with shadow mode</td><td>Early manual review; users see a plain-language reason for rejections</td><td>— (says the agent costs Ramp cents)</td></tr>
<tr><td>4. Wayfair: supplier tickets</td><td>—</td><td>BigQuery lookups by a ReAct agent</td><td>Tried supervisor agents, then a pure workflow; chose a workflow with one ReAct node</td><td>Accuracy per field, with a human baseline for question type (method not stated)</td><td>Not stated</td><td>Workflow needs fewer LLM calls; alerts on token usage</td></tr>
<tr><td>5. Uber: QueryGPT</td><td>—</td><td>Vector search inside domain workspaces</td><td>Chain of narrow agents (intent, table, column pruning), then SQL generation</td><td>Golden set run end to end and per component</td><td>User confirms or edits the proposed tables</td><td>Column pruning cuts tokens, cost and latency</td></tr>
<tr><td>6. LinkedIn: SQL Bot</td><td>—</td><td>Embeddings, a knowledge graph, LLM re-rankers for tables and fields</td><td>Intent routing; planner agent with validators and a self-correction agent</td><td>130+ question benchmark; human and LLM-judge scoring</td><td>Guided mode, table checkboxes, "Fix with AI"</td><td>—</td></tr>
<tr><td>7. Uber: enhanced agentic RAG</td><td>—</td><td>Enriched, table-aware chunks; hybrid vector + BM25</td><td>Fixed sequence of agents (query optimiser, source identifier, post-processor)</td><td>LLM judge scores 0–5 against expert answers</td><td>Experts write reference answers once</td><td>—</td></tr>
<tr><td>8. LinkedIn: GenAI product</td><td>—</td><td>Agents call internal APIs wrapped as skills, plus Bing</td><td>Router → agent → generation</td><td>Linguists annotate up to 500 conversations a day</td><td>Offline annotation</td><td>YAML instead of JSON for fewer tokens; latency and throughput trade-offs</td></tr>
<tr><td>9. Shopify: Sidekick</td><td>—</td><td>— (data through tools)</td><td>Single agent loop; trouble as tools grew to dozens</td><td>Expert-labelled sets, judges calibrated to people, a merchant simulator</td><td>Experts label ground truth</td><td>Instructions returned with tool results keep the prompt cacheable</td></tr>
<tr><td>10. Anthropic: research system</td><td>—</td><td>Subagents run search tools</td><td>Orchestrator-worker: a lead agent spawns parallel subagents</td><td>About 20 real queries, an LLM judge, human testing</td><td>Human testers catch what the judge misses</td><td>Effort-scaling rules in prompts; multi-agent uses far more tokens</td></tr>
<tr><td>11. Zepto (vendor-written)</td><td>— (models swapped by name on the platform)</td><td>—</td><td>Router to vertical and horizontal agents</td><td>Golden set, calibrated judges, CI gate, stratified online sampling</td><td>Hand-off to a person at any point; human review of photo claims</td><td>A cheaper model scores prompt candidates; model choice per component</td></tr>
<tr><td>12. Yelp: query understanding</td><td>—</td><td>Retrieved context in prompts (viewed businesses, categories)</td><td>No agent: an offline batch pipeline</td><td>Offline against the old system; online A/B tests</td><td>People re-label the golden set</td><td>Cache the head, distil into GPT-4o-mini, small models for the tail</td></tr>
<tr><td>13. Grab and Uber: gateways</td><td>This is the gateway</td><td>—</td><td>— (platform layer)</td><td>Audit logs feed security and quality review</td><td>Review at onboarding (mini-RFC; security review)</td><td>Cost per request, showback, per-key rate limits</td></tr>
<tr><td>14. DoorDash: Dasher support</td><td>—</td><td>Condenses the conversation, finds similar resolved cases and their knowledge-base articles</td><td>Fixed RAG pipeline with a two-tier guardrail: a similarity check, then an LLM evaluator only if flagged</td><td>LLM judge over five quality areas, calibrated by human reviewers; Promptfoo tests block failing prompt changes</td><td>Responses that fail the guardrail go to human agents; a team reviews sampled transcripts</td><td>Cheap in-house check first, because a full LLM guardrail on every response was too slow and costly</td></tr>
<tr><td>15. Intercom: Fin reranker</td><td>—</td><td>Summarised query, vector search for the top 40, then the new reranker</td><td>Fixed RAG pipeline</td><td>Offline benchmark of 3,000 queries, a backtest on 1,500 conversations, an A/B test on 1.5M</td><td>— (training labels from an LLM teacher)</td><td>Own ModernBERT cross-encoder replaced a vendor reranker: reranking cost down 80%, latency unchanged</td></tr>
<tr><td>16. Dropbox: Dash</td><td>—</td><td>Keyword index first, chunking at query time, then an embedding-model rerank; a vector index was considered and rejected</td><td>Router: RAG for simple lookups; for multi-step requests an LLM writes code in a small DSL, checked statically and run in a minimal interpreter</td><td>Public QA datasets, an LLM judge, source precision and recall</td><td>—</td><td>Latency budget of 1–2 s; bigger rerankers are better but slower</td></tr>
<tr><td>17. Figma: AI search</td><td>—</td><td>CLIP embeddings of screenshots in OpenSearch; components searched by keyword and vector, results interleaved</td><td>No agent: a queued indexing pipeline</td><td>—</td><td>—</td><td>The main story: debounced indexing, pruning that halves the index, CPU rendering, quantised vectors</td></tr>
<tr><td>18. Pinterest and Swiggy: text-to-SQL</td><td>—</td><td>Pinterest: vector index of table and query summaries; Swiggy: past queries turned into questions and used as few-shot examples</td><td>Pinterest: fixed pipeline, the LLM picks the top tables; Swiggy: an orchestrator agent that can ask the user to clarify</td><td>Pinterest: table-search hit rate and first-shot acceptance; Swiggy: about 100 hand-tagged queries (54% to 93% correct)</td><td>Pinterest: user confirms tables; Swiggy: yes/no feedback with a root-cause check on every "no"</td><td>Pinterest: reduced schemas and column pruning for the context window</td></tr>
<tr><td>19. Instacart: Maple</td><td>— (a shared batch service, not a gateway)</td><td>—</td><td>No agent: one service turns a file of prompts into a file of answers</td><td>— (completion and cost, not output quality)</td><td>—</td><td>Provider batch APIs instead of real-time calls; the post reports up to 50% lower cost</td></tr>
<tr><td>20. Meta: incident response</td><td>—</td><td>Heuristics (ownership, code graph) cut thousands of code changes to a few hundred</td><td>No agent: retrieve, then a fine-tuned 7B model ranks candidates in rounds</td><td>Backtests on past investigations (root cause in the top 5 for 42%)</td><td>Responders get ranked suggestions; low-confidence results are hidden</td><td>A small fine-tuned model; at most 20 changes per prompt</td></tr>
<tr><td>21. Razorpay: Viveka</td><td>—</td><td>Two RAG stores: service information and alert runbooks</td><td>Supervisor agent with parallel specialist agents and per-agent timeouts</td><td>— (no accuracy figure in the post)</td><td>Engineers rate the analysis in Slack; ratings feed the runbooks</td><td>Per-agent timeouts</td></tr>
<tr><td>22. Stripe: Minions</td><td>— (a central MCP server for tools, not models)</td><td>Rule files scoped to directories; linked context fetched before the run</td><td>Blueprints mix fixed steps (lint, push) with agent steps, in a sandboxed dev machine</td><td>CI with selected tests, at most two rounds</td><td>A person reviews every pull request</td><td>CI capped at two rounds because extra rounds cost more than they return</td></tr>
<tr><td>23. Cursor: fast apply</td><td>—</td><td>— (the file and conversation go in the prompt)</td><td>Split: a frontier model plans in chat, a fine-tuned model rewrites the file</td><td>About 450 full-file edits graded by an LLM, with a bias caveat</td><td>—</td><td>Speculative edits using the original file as the draft, about 1,000 tokens per second</td></tr>
<tr><td>24. Harvey: document agent</td><td>—</td><td>The agent reads and searches the document and pulls context from other sources</td><td>From one-shot parallel sub-agents to a tool-using agent; deterministic code does the document edits</td><td>Edit acceptance rate against the first generation</td><td>Lawyers accept or reject tracked changes; the agent reviews its own diff</td><td>—</td></tr>
<tr><td>25. Airbnb: fine-tuned classifiers</td><td>—</td><td>—</td><td>No agent: one call returns a score, then a threshold</td><td>10,000 weighted held-out examples, max F1, every model run the same way</td><td>—</td><td>A fine-tuned small model on one GPU; frontier APIs cost 77x to 174x as much at production traffic</td></tr>
<tr><td>26. Airbnb: eval-driven development</td><td>—</td><td>—</td><td>Agents evaluated at step, trajectory and session level from trace trees</td><td>The whole post: code checks, calibrated judges, human review, a daily production sample (walkthrough fictionalised)</td><td>One human decision-maker; experts label golden sets; weekly PM review</td><td>3–5 sharp judges rather than 20–30 noisy ones</td></tr>
<tr><td>27. Cisco Webex: voice agent</td><td>An LLM proxy with regional failover</td><td>RAG over company knowledge bases</td><td>Cascaded pipeline; business logic decides turn ends, retrieval and tools</td><td>—</td><td>—</td><td>Built around latency: an early answer, caching, pre-synthesised audio, hedged requests</td></tr>
</tbody></table></div>
<p>Read the table by column and you see the module's lessons. Retrieval appears wherever the model needs private data. The agent/workflow column moves from "no agent" to "many agents", and most production cases sit near the fixed end. Most cases invest in evals, and the cases with the richest eval story (Shopify, Zepto, LinkedIn's SQL Bot, Intercom, Airbnb) also report the most careful numbers; the posts with no eval at all (Figma, Instacart, Webex) report engineering numbers such as cost and latency instead. The gateway column is nearly empty, which tells you more about what posts choose to discuss than about what companies run.</p>
<p>Lessons 14–27 add two patterns the first twelve cases only hint at. <b>Deterministic code around the model:</b> Stripe's blueprints, Harvey's document library, Cursor's apply model and Dropbox's checked code plans all move state and safety into code and leave the model a narrower job. <b>Small models where volume or latency demands it:</b> Meta's 7B ranker, Intercom's reranker, Cursor's apply model and Airbnb's classifier are fine-tuned for one task, usually with a big model's or people's labels.</p>
<h4>Each building block and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Building block</th><th>Course lessons</th></tr></thead><tbody>
<tr><td>Gateway, quotas, keys</td><td>AI Module 7, lesson 2; AI Module 2, lesson 11</td></tr>
<tr><td>Retrieval, hybrid search, re-ranking</td><td>AI Module 4, lessons 7–9; text-to-SQL in AI Module 4, lesson 18</td></tr>
<tr><td>Workflows versus agents</td><td>AI Module 6, lessons 3 and 9</td></tr>
<tr><td>Golden sets, judges, CI gates, monitoring</td><td>AI Module 5, lessons 2, 5, 7 and 8</td></tr>
<tr><td>Human approvals and safe actions</td><td>AI Module 6, lesson 7</td></tr>
<tr><td>Cost, caching, distillation</td><td>AI Module 7, lessons 3–4; AI Module 9, lesson 11</td></tr>
<tr><td>Guardrails and PII</td><td>AI Module 8, lessons 5–6</td></tr>
</tbody></table></div>`,
  deep: `<h4>Reading the numbers</h4>
<p>Every number in a post belongs to one of a few kinds. Label each one before you repeat it.</p>
<div class="tbl"><table><thead><tr><th>Kind</th><th>Example from this module</th><th>What to say</th></tr></thead><tbody>
<tr><td><b>Relative improvement</b></td><td>Uber's agentic RAG (lesson 7): a relative 27% more acceptable answers and a relative 60% fewer incorrect ones</td><td>"Relative to their baseline, which the post does not give as an absolute rate."</td></tr>
<tr><td><b>Ratio without a baseline</b></td><td>Yelp (lesson 12): fine-tuned GPT-4o-mini up to 100x cheaper than the GPT-4 prompt</td><td>"A ratio, with no absolute cost."</td></tr>
<tr><td><b>Measured, method unknown</b></td><td>Wayfair (lesson 4): 93% / 98% / 88% accuracy</td><td>"Measured, but the post does not say on how many tickets or how."</td></tr>
<tr><td><b>Self-reported by a vendor</b></td><td>Zepto on Databricks' blog (lesson 11): 80%+ tickets handled by AI</td><td>"Self-reported in a vendor case study."</td></tr>
<tr><td><b>Adoption, not outcome</b></td><td>Grab (lesson 13): more than 300 use cases, over 50 models</td><td>"Shows the platform is used, not that it saved money or caught incidents."</td></tr>
<tr><td><b>Calibration against people</b></td><td>Shopify (lesson 9): judge agreement with humans raised from kappa 0.02 to 0.61, against 0.69 between humans</td><td>"Strong: compared with a human ceiling."</td></tr>
</tbody></table></div>
<p>Two more checks. <b>Targets versus results:</b> some posts state goals (a latency target, a time-saved estimate) next to measurements; keep them apart. <b>Selection:</b> you are reading the story the team chose to publish, so failures that were never fixed rarely appear.</p>
<h4>Patterns in how the systems evolved</h4>
<ul>
<li><b>Less autonomy, not more.</b> Wayfair went from supervisor agents to a workflow with one agent node. QueryGPT went from one big prompt to narrow single-purpose agents. Ramp fixed the agent's action set. The common move is to take decisions away from the model wherever code can make them.</li>
<li><b>The exception: breadth.</b> Anthropic's research system went the other way, to many parallel agents, because open-ended research needs more context than one window holds. It also reports the price: multi-agent runs use far more tokens than chat.</li>
<li><b>Quality first, then cost.</b> Yelp proved quality with the most capable model before distilling it into a cheap one. Uber's invoice team compared fine-tuned open models with a frontier model and chose the frontier model because it did better on line items.</li>
<li><b>Evals grow with the system.</b> Ramp's evals went from reading outputs by hand, to proxy signals, to an LLM judge. Zepto's golden set grew from 500 to 5,247 examples. Nobody starts with a complete eval suite.</li>
<li><b>Data work, not only model work.</b> Uber's agentic RAG rebuilt document loading so tables stay intact and enriched every chunk with summaries, FAQs and keywords; LinkedIn's SQL Bot built a knowledge graph of tables and fields from DataHub, query logs and domain knowledge.</li>
</ul>
<h4>The trade-off axes that keep coming back</h4>
<ul>
<li><b>Autonomy versus reliability:</b> agents handle messy input; workflows are predictable and cheap (lessons 3, 4, 9, 10).</li>
<li><b>Quality versus cost and latency:</b> frontier model versus small or distilled model, effort limits, caching (lessons 2, 10, 12).</li>
<li><b>Coverage versus correctness:</b> automate the confident cases, send the rest to a person (lessons 2, 3, 11).</li>
<li><b>Central platform versus team speed:</b> a gateway adds a dependency and a review step in exchange for control and visibility (lesson 13).</li>
</ul>
<h4>What posts usually do not state</h4>
<p>Expect these gaps and list them: model names and versions; eval set size and how it was built; how the headline metric was computed; absolute latency and cost; error rates after launch; how human reviewers are used day to day; security and access control; what failed and was abandoned. When a post does state one of these, as Shopify does with its kappa figures, treat it as unusually strong evidence.</p>
<h4>How you would use this: build the reference architecture small</h4>
<p>The figure is also a capstone plan. Pick one workflow you know (for example, supplier invoice exceptions) and build each box at toy scale: a gateway function with keys and a cost log (lesson 13's code), a router over three intents, BM25 retrieval over 20 documents, a workflow with one agent step and an allowed action list, a review queue for low-confidence cases, a 50-case golden set with a gate in CI, and a cache in front of repeated inputs. Each box is one lesson's code in this course; the value is in wiring them together and measuring the whole.</p>`,
  prod: `<h4>Presenting any case in 90 seconds</h4>
<p>In a system-design interview, "tell me about a production AI system you know" or "how would you build X?" both reward the same structure. Six beats, with a rough time budget:</p>
<div class="tbl"><table><thead><tr><th>Beat</th><th>Time</th><th>What to say</th></tr></thead><tbody>
<tr><td>1. Problem</td><td>~10 s</td><td>Who uses it, what job it does, at what volume.</td></tr>
<tr><td>2. Constraint</td><td>~10 s</td><td>The one thing that makes it hard (cost at volume, accuracy bar, messy input, permissions).</td></tr>
<tr><td>3. Architecture</td><td>~30 s</td><td>Walk the data flow box by box, naming the building blocks: router, retrieval, workflow or agent, tools, review, evals.</td></tr>
<tr><td>4. Numbers</td><td>~15 s</td><td>Two or three real figures, each with what it measures.</td></tr>
<tr><td>5. Failure and change</td><td>~15 s</td><td>What broke in v1 and what they changed.</td></tr>
<tr><td>6. Trade-off and gap</td><td>~10 s</td><td>What they gave up, what the post does not say, and what you would do differently.</td></tr>
</tbody></table></div>
<div class="say"><b>Say it in an interview (the template applied to Wayfair):</b> "Wayfair automated triage of supplier tickets. Supplier emails become JIRA-based tickets, and associates had to set three fields by hand: supplier ID, one of 81 question types, and language. A new ticket fires a webhook into Pub/Sub, which starts a LangGraph workflow: one LLM call classifies the question type, one detects the language, and a ReAct agent with a BigQuery tool finds the supplier ID, retrying with other lookups when one fails, for example on a mistyped email domain. Results go back through the JIRA API, with Arize for tracing. They report 93% accuracy on question type against 75% for people, 98% on language and 88% on supplier ID. The interesting part is the path there: a supervisor with specialist agents was unreliable, because agents ignored each other's outputs; a pure workflow was reliable and cheap but broke on edge cases; so they kept the workflow and used an agent only for the messy lookup. The post doesn't say how accuracy was measured or whether anyone reviews low-confidence tickets, so I'd add a confidence threshold with a human queue."</div>
<h4>Habits that make the answer land</h4>
<ul>
<li><b>Name the building block, then the choice.</b> "Retrieval: hybrid vector plus BM25" is clearer than a list of tools.</li>
<li><b>Always attach the unit to a number.</b> "88% supplier-ID accuracy", never just "88%".</li>
<li><b>Say "the post doesn't say" out loud.</b> It shows you read critically, and it sets up your own design choice.</li>
<li><b>Bring it back to their problem.</b> For an agentic source-to-pay platform, map each case: invoices (lesson 2) to invoice capture; Ramp (lesson 3) to vendor master data fixes; Wayfair (lesson 4) to supplier support; Zepto (lesson 11) to eval gates for a fleet of agents; the gateways (lesson 13) to multi-tenant cost and data control; DoorDash (lesson 14) to grounded supplier support with a guardrail; Instacart (lesson 19) to bulk catalogue and spend enrichment; Airbnb (lessons 25–26) to high-volume policy checks and an eval discipline for every agent.</li>
<li><b>Draw while you talk.</b> The reference architecture in the figure is a good default whiteboard: draw the boxes your case uses, leave out the rest, and say why.</li>
</ul>
<p><b>Next:</b> the first case is the one closest to source-to-pay: Uber's invoice pipeline, where OCR, an LLM, business rules and human review turn supplier invoices from thousands of templates into ERP entries. Read it with the six questions.</p>`,
  quiz: [
    { q: "A post reports a 'relative 60% reduction in incorrect answers' and gives no absolute error rate. How should you repeat it?", o: ["As 'the error rate is now 40%'", "As a relative improvement against an unstated baseline", "As 60% accuracy", "Leave it out entirely"], a: 1, why: "A relative change tells you the direction and size against a baseline, not the absolute level. Say so explicitly." },
    { q: "In the overview table, most production cases sit near which end of the agent/workflow spectrum, and what is the main exception?", o: ["Fully autonomous agents; the exception is Yelp", "Fixed workflows with narrow, constrained model decisions; the exception is Anthropic's multi-agent research, where breadth needs many contexts", "Multi-agent systems; the exception is Ramp", "There is no pattern"], a: 1, why: "Wayfair, QueryGPT, Ramp and Uber's invoices all constrain the model. Anthropic goes multi-agent for open-ended research and pays in tokens." },
    { q: "Why is 'what is not stated' a separate step in the framework?", o: ["To criticise the authors", "Gaps such as eval set size, models, latency and review process change how far you can trust the numbers, and in an interview they become your questions and design choices", "Because posts are always wrong", "To fill time in the answer"], a: 1, why: "Listing gaps turns passive reading into engineering judgement: you know what to verify before copying a design." },
    { q: "In the 90-second structure, which beat should get the most time?", o: ["The problem statement", "The architecture walk-through of the data flow (about 30 seconds)", "The trade-offs", "The company's history"], a: 1, why: "The data flow is what shows you understand the system; problem, numbers, failure and trade-off frame it." },
    { q: "Grab reports more than 300 use cases on its gateway. What kind of number is that?", o: ["A cost saving", "An adoption figure: it shows usage, not outcomes such as money saved or incidents caught", "An accuracy figure", "A latency figure"], a: 1, why: "Adoption numbers prove a platform is used. Outcome claims need different evidence." }
  ]
},
    {
      t: "Uber: invoice processing with GenAI",
      zero: `<p>Start with one invoice, the way an accounts-payable clerk sees it. This one is <b>labelled sample data</b>, not from Uber:</p>
<div class="worked"><b>In:</b> a scanned PDF from supplier SUP-0447, in German, two pages, referencing PO-88120: 10 docking stations at €89.00 and 40 cables at €10.00, total €1,290.00.<br><b>Out (what the system must produce):</b> <code>{"invoice_no": "INV-20931", "po_no": "PO-88120", "currency": "EUR", "total": 1290.00, "lines": [{"desc": "Laptop docking station", "qty": 10, "unit": 89.00, "amount": 890.00}, …]}</code><br><b>Then:</b> a rule notices the total is €90 more than the PO still has open, so a person checks it before anything is paid.</div>
<p>Turning a document into that JSON is <b>invoice data extraction</b>. Uber receives invoices from <b>thousands of suppliers</b>, each with its own template, in <b>more than 25 languages</b>, including handwritten, scanned and multi-page ones. Each invoice has <b>15–20 header fields</b> (invoice number, date, amount and so on) plus line items (Uber's engineering blog, April 2025, "Advancing Invoice Document Processing at Uber using GenAI").</p>
<p>Before GenAI, invoices that came in by email became tickets and were keyed in by people or by RPA bots with a visual check. The rule-based and RPA tools needed new rules for every new format and got worse at high volume. The result was cost, slow handling and errors.</p>
<p>What Uber reports after moving to an LLM-based pipeline (numbers exactly as the post gives them):</p>
<div class="tbl"><table><thead><tr><th>Metric</th><th>Reported</th><th>What it measures</th></tr></thead><tbody>
<tr><td>Overall accuracy</td><td>90%</td><td>not defined in the post</td></tr>
<tr><td>Near-perfect invoices</td><td>35% of submitted invoices reached 99.5% accuracy</td><td>per-invoice accuracy</td></tr>
<tr><td>Good invoices</td><td>65% reached more than 80% accuracy</td><td>per-invoice accuracy (may overlap with the 35%)</td></tr>
<tr><td>Manual invoicing</td><td>2x reduction</td><td>baseline not stated</td></tr>
<tr><td>Average handling time</td><td>reduced by 70%</td><td>time per invoice</td></tr>
<tr><td>Cost</td><td>25–30% saving</td><td>versus the manual process</td></tr>
</tbody></table></div>
<p>This lesson walks the pipeline in the order an invoice moves through it, then shows why Uber dropped a fine-tuned small model for an off-the-shelf large one, what the post leaves out, and how the same design maps onto any company's invoice-to-pay process.</p>
<div class="callout key"><b>The whole idea:</b> OCR reads the page, the LLM extracts <i>everything</i> into fields, plain code applies the business rules, and a person reviews before the ERP pays. The LLM does the reading; it never decides to pay.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 430" role="img" aria-label="Uber's invoice pipeline: suppliers, ingestion, pre-processing, OCR, LLM extraction, business rules, human review and ERP, orchestrated by Cadence"><g data-s="1"><use href="#i-person" x="38" y="50" width="44" height="44" class="ico"/><text class="t-l" x="60" y="114" text-anchor="middle">Suppliers</text><text class="t-n" x="60" y="132" text-anchor="middle">25+ languages</text><path class="ar" d="M92 90 L114 90"/><rect class="n" x="120" y="50" width="170" height="80" rx="8"/><use href="#i-doc" x="128" y="58" width="32" height="32" class="ico"/><text class="t-l" x="225" y="84" text-anchor="middle">Ingest</text><text class="t-n" x="225" y="104" text-anchor="middle">email · portal</text><text class="t-n" x="225" y="120" text-anchor="middle">object storage</text></g><g data-s="2"><path class="ar" d="M294 90 L314 90"/><rect class="n" x="320" y="50" width="170" height="80" rx="8"/><use href="#i-gear" x="328" y="58" width="32" height="32" class="ico"/><text class="t-l" x="425" y="84" text-anchor="middle">Pre-process</text><text class="t-n" x="425" y="104" text-anchor="middle">enhance scans</text><text class="t-n" x="425" y="120" text-anchor="middle">PDF·Word·image</text></g><g data-s="3"><path class="ar" d="M494 90 L514 90"/><rect class="n" x="520" y="50" width="170" height="80" rx="8"/><use href="#i-image" x="528" y="58" width="32" height="32" class="ico"/><text class="t-l" x="625" y="84" text-anchor="middle">OCR</text><text class="t-n" x="625" y="104" text-anchor="middle">Vision</text><text class="t-n" x="625" y="120" text-anchor="middle">Gateway</text></g><g data-s="4"><path class="ar" d="M605 134 L605 204"/><rect class="n-ai" x="520" y="210" width="170" height="80" rx="10"/><use href="#i-llm" x="528" y="218" width="32" height="32" class="ico-ai"/><text class="t-l" x="625" y="244" text-anchor="middle">LLM extract</text><text class="t-n" x="625" y="264" text-anchor="middle">GPT-4</text><text class="t-n" x="605" y="310" text-anchor="middle">15–20 fields + lines</text></g><g data-s="5"><path class="ar" d="M516 250 L494 250"/><rect class="n" x="320" y="210" width="170" height="80" rx="8"/><use href="#i-gear" x="328" y="218" width="32" height="32" class="ico"/><text class="t-l" x="425" y="244" text-anchor="middle">Rules</text><text class="t-n" x="425" y="264" text-anchor="middle">validate</text><text class="t-n" x="425" y="280" text-anchor="middle">enrich</text></g><g data-s="6"><path class="ar" d="M316 250 L294 250"/><rect class="n-fde" x="120" y="210" width="170" height="80" rx="8"/><use href="#i-person" x="128" y="218" width="32" height="32" class="ico-fde"/><text class="t-l" x="225" y="244" text-anchor="middle">Review</text><text class="t-n" x="225" y="264" text-anchor="middle">PDF vs fields</text><text class="t-n" x="225" y="280" text-anchor="middle">side by side</text></g><g data-s="7"><path class="ar" d="M116 250 L86 250"/><use href="#i-db" x="38" y="226" width="44" height="44" class="ico-ok"/><text class="t-l" x="60" y="290" text-anchor="middle">ERP</text><text class="t-n" x="60" y="308" text-anchor="middle">pay vendor</text></g><g data-s="8"><rect class="n" x="120" y="338" width="570" height="34" rx="8"/><text class="t-b" x="405" y="360" text-anchor="middle">Cadence orchestrates the workflows · TextSense: config, not code, per use case</text><text class="t-n" x="360" y="406" text-anchor="middle">90% overall accuracy · handling time −70% · 2x less manual · 25–30% cheaper</text></g></svg>`,
        steps: [
          "Invoices arrive from thousands of suppliers in more than 25 languages: through a self-service portal against a PO, by email (which becomes a ticket), or by PDF upload. Every file is saved to object storage.",
          "Pre-processing makes the pages readable: it enhances low-resolution scans and handwriting, converts PDF, Word and images to one standard format, and normalises multi-page documents.",
          "OCR turns the page images into text, using Uber's shared computer-vision platform, the Vision Gateway.",
          "The LLM reads the OCR text and extracts all 15–20 header fields and every line item. Uber chose out-of-the-box OpenAI GPT-4 models after fine-tuned open models failed on line items.",
          "Post-processing applies business rules in plain code: it validates the fields, cross-checks existing data and enriches the record. Business logic lives here, not in the prompt.",
          "A person reviews each invoice in a UI that puts the PDF and the extracted fields side by side, with all alerts and soft warnings in one place.",
          "Approved invoices go to the ERP system, which approves and pays the vendor.",
          "Cadence, Uber's workflow platform, orchestrates the steps, and the platform (TextSense) is config-driven so new templates need no code. Reported results: 90% overall accuracy, 70% lower handling time, 2x less manual invoicing, 25–30% cost saving."
        ],
        cap: "Uber's invoice pipeline as the April 2025 post describes it: OCR reads, the LLM extracts, code applies the rules, a person approves, the ERP pays." },
      how: `<h4>The pipeline, in the order an invoice moves through it</h4>
<p>Uber built this on <b>TextSense</b>, its shared document-processing platform. TextSense hides the OCR and LLM steps behind one modular interface, so a new document type is meant to need configuration rather than code.</p>
<ol>
<li><b>Intake.</b> Invoices arrive by four routes: a supplier self-service portal where the supplier picks a PO and submits against it; email, which a rule turns into a ticket; a manual PDF upload page; and a ticket-reading service that pulls the email text and PDFs out of open tickets. Uber requires a PDF copy of every invoice for payment, so there is always a document to read.</li>
<li><b>Ingestion.</b> Every file is saved to an object storage platform. From here on, the pipeline works on stored files, not on inboxes.</li>
<li><b>Pre-processing.</b> Image enhancement for low-resolution scans and handwriting, conversion of PDF, Word and image files to one standard format, and normalisation of multi-page documents. Every later step reads what OCR reads, so bad scans become bad fields (the post does not measure this step on its own).</li>
<li><b>OCR.</b> Uber's Vision Gateway computer-vision platform extracts the text from the page images.</li>
<li><b>LLM extraction.</b> The model returns the header fields and the line items. The platform description says its models are retrained periodically through feedback loops; for invoices the production choice was OpenAI GPT-4 models (the exact version is not given).</li>
<li><b>Post-processing.</b> Business rules and user-defined steps validate and enrich the data, and cross-reference existing databases. The design rule Uber states: let the model predict all the invoice details, and apply business logic afterwards in a separate layer.</li>
<li><b>Human review.</b> A reviewer sees the PDF next to the extracted fields, with every alert and soft warning in one place. The stated aim is less eye and hand movement, so review is fast.</li>
<li><b>ERP.</b> Approved invoices go to the ERP for approval and vendor payment.</li>
<li><b>Metrics and monitoring.</b> The platform tracks speed, accuracy and cost. Accuracy is tracked over time, at header level and at line level, to decide when to retrain.</li>
</ol>
<p>Two supporting pieces sit around the pipeline. <b>Cadence</b>, Uber's workflow platform, runs the long, branching document workflows. And <b>labelling effort is targeted</b>: a small set of suppliers sends a large share of invoices, so high-volume suppliers whose field-level accuracy falls below a set threshold are profiled and labelled first. The threshold is not given.</p>
<h4>How they measure accuracy</h4>
<p>Ground truth came from history: the fields people had already keyed into Uber's systems for past invoices. They took the last year of invoices, 90% for training and 10% for testing. Each field is compared with its own method: <b>exact match</b> for fields like the invoice number, <b>fuzzy string match</b> for free text like a line description. The code below shows why that split matters.</p>
<h4>Each component and where this course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Component in Uber's pipeline</th><th>Technique</th><th>Where the course teaches it</th></tr></thead><tbody>
<tr><td>Pre-processing, OCR of scans</td><td>Loading PDFs, tables and scanned pages</td><td>AI Module 4, lessons 3 and 13</td></tr>
<tr><td>LLM extraction to fields</td><td>Documents as model input; structured JSON output</td><td>AI Module 2, lessons 10 and 5</td></tr>
<tr><td>Fine-tuned Flan-T5 vs GPT-4</td><td>Prompting vs fine-tuning; evaluating a fine-tune</td><td>AI Module 9, lessons 1 and 7</td></tr>
<tr><td>Exact vs fuzzy field match, 90/10 split</td><td>Building a test set; scoring with exact match</td><td>AI Module 5, lessons 2 and 3</td></tr>
<tr><td>Human review before payment</td><td>Approval gates for write actions</td><td>AI Module 6, lesson 7</td></tr>
<tr><td>Accuracy tracked over time</td><td>Monitoring in production</td><td>AI Module 5, lesson 8</td></tr>
<tr><td>Cadence orchestration</td><td>Workflows, not agents</td><td>AI Module 6, lesson 3</td></tr>
</tbody></table></div>`,
      code: [{ t: "Rules after extraction, and field-level scoring (plain Python, labelled sample data, no model; real output below)", lang: "Python", src: String.raw`from difflib import SequenceMatcher

# Labelled SAMPLE data: what an LLM extraction step might return for one invoice.
extracted = {"invoice_no": "INV-20931", "supplier_id": "SUP-0447", "po_no": "PO-88120",
             "date": "2025-03-04", "currency": "EUR", "total": 1290.00,
             "lines": [{"desc": "Laptop docking station", "qty": 10, "unit": 89.00, "amount": 890.00},
                       {"desc": "USB-C cable 2m",        "qty": 40, "unit": 10.00, "amount": 400.00}]}
po = {"PO-88120": {"supplier_id": "SUP-0447", "currency": "EUR", "open_amount": 1200.00}}
seen_invoices = {("SUP-0447", "INV-20517")}

def rules(inv):
    """Business rules run AFTER extraction. Hard failures block; soft warnings go to the reviewer."""
    hard, soft = [], []
    for i, ln in enumerate(inv["lines"], 1):
        if abs(ln["qty"] * ln["unit"] - ln["amount"]) > 0.01:
            hard.append(f"line {i}: qty x unit != amount")
    if abs(sum(l["amount"] for l in inv["lines"]) - inv["total"]) > 0.01:
        hard.append("line amounts do not add up to total")
    p = po.get(inv["po_no"])
    if p is None:
        hard.append("PO not found")
    else:
        if p["supplier_id"] != inv["supplier_id"]: hard.append("PO belongs to another supplier")
        if p["currency"] != inv["currency"]:       hard.append("currency differs from PO")
        if inv["total"] > p["open_amount"]:
            soft.append(f"total {inv['total']:.2f} exceeds PO open amount {p['open_amount']:.2f}")
    if (inv["supplier_id"], inv["invoice_no"]) in seen_invoices:
        hard.append("duplicate invoice number for this supplier")
    return hard, soft

def field_score(pred, truth, fuzzy):
    """Exact match for IDs and amounts, fuzzy match for free text."""
    if fuzzy:
        return SequenceMatcher(None, str(pred).lower(), str(truth).lower()).ratio() >= 0.85
    return pred == truth

hard, soft = rules(extracted)
route = "BLOCK: fix or reject" if hard else ("HUMAN REVIEW with warnings" if soft else "straight to ERP")
print("hard:", hard); print("soft:", soft); print("route:", route)

# Labelled SAMPLE ground truth (what a person keyed in) to score the extraction field by field.
truth = {"invoice_no": "INV-20931", "po_no": "PO-88120", "total": 1290.00,
         "line1_desc": "Laptop docking station (USB-C)", "line2_desc": "USB-C cable, 2 m"}
pred = {"invoice_no": extracted["invoice_no"], "po_no": extracted["po_no"], "total": extracted["total"],
        "line1_desc": extracted["lines"][0]["desc"], "line2_desc": extracted["lines"][1]["desc"]}
for k in truth:
    fuzzy = k.endswith("desc")
    sim = f"  similarity {SequenceMatcher(None, str(pred[k]).lower(), str(truth[k]).lower()).ratio():.3f}" if fuzzy else ""
    print(f"{k:11s} {'ok  ' if field_score(pred[k], truth[k], fuzzy) else 'MISS'}{sim}")` + "\n\n# Real output of this script:\n# hard: []\n# soft: ['total 1290.00 exceeds PO open amount 1200.00']\n# route: HUMAN REVIEW with warnings\n# invoice_no  ok\n# po_no       ok\n# total       ok\n# line1_desc  MISS  similarity 0.846\n# line2_desc  ok    similarity 0.933" }],
      deep: `<h4>What they tried first, and why it lost</h4>
<ul>
<li><b>Rules and RPA (before).</b> Every new template needed hand-written rules, and performance fell at volume. With thousands of suppliers in 25+ languages, the rule count never stops growing.</li>
<li><b>Fine-tuned open models.</b> Uber fine-tuned and evaluated seq2seq models, Meta's Llama 2 and Google's Flan-T5. Flan-T5 looked good on header fields, with accuracy over 90%. But on line items it broke down: accuracy fell after the first line, and fine-tuning brought hallucinations, especially in line data. No results are given for Llama 2 or the seq2seq models.</li>
<li><b>Off-the-shelf GPT-4 (chosen).</b> The post credits OpenAI GPT-4 models with better accuracy and adaptability on messy, unstructured documents. The comparison table is an image, so its numbers are not in the text. The text says the fine-tuned model still had "slightly higher header accuracy", but GPT-4 won on line items. (The post calls its fine-tuned models "LLM models" and GPT-4 "GenAI".) So Uber gave up a little header accuracy to get line items right.</li>
</ul>
<p>The lesson is about <b>where the difficulty is</b>. Header fields are a fixed short list; a small fine-tuned model learns them. Line items are variable-length tables that wrap across lines and pages; that is where a small model loses track and a large one copes. Measure header and line accuracy separately or you will not see this.</p>
<h4>The design decisions worth copying</h4>
<ul>
<li><b>Extract everything, decide in code.</b> The model is not asked "is this invoice valid?" It is asked "what does it say?" Matching to POs, duplicate checks and payment decisions are deterministic code that auditors can read.</li>
<li><b>Humans stay in the loop.</b> Invoices still pass a reviewer (fully automated processing is listed as future work), and the UI is built to make that review fast. The 70% handling-time cut comes from reviewing instead of typing.</li>
<li><b>Spend labelling where volume is.</b> Profile the high-volume suppliers that score below a threshold first.</li>
</ul>
<h4>What the post does not say</h4>
<ul>
<li>How the 90% overall accuracy is computed (per field? per invoice? weighted?), and whether the 35% and 65% groups overlap.</li>
<li>The baselines and time periods for "2x" and "70%", and what the 25–30% saving includes.</li>
<li>The GPT-4 version, the prompt, whether page layout or only OCR text is sent, token cost, latency or invoice volume.</li>
<li>The specific business rules, the labelling threshold, or how personal and banking data on invoices is protected before it reaches an external model.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Take 50 real or synthetic invoices (5 templates, 2 languages) and key the true fields into a CSV: that is your ground truth.</li>
<li>Extract text with an OCR library, or send the page image to a multimodal model (AI Module 2, lesson 10).</li>
<li>Ask the model for JSON against a schema with header fields and a <code>lines</code> array; validate and retry on bad JSON (AI Module 2, lesson 5).</li>
<li>Run rules like the script above: line maths, total vs lines, PO exists, same supplier and currency, duplicate invoice number. Hard failures block; soft ones become reviewer warnings.</li>
<li>Score header and line fields separately, exact for IDs and amounts, fuzzy for descriptions. Watch the threshold: in the run above, "Laptop docking station" vs "Laptop docking station (USB-C)" scored 0.846 and missed a 0.85 cut-off. The threshold is a choice you must justify.</li>
<li>Route: all passed and high-confidence supplier → queue for one-click approval; anything else → full review. Write approved rows to a CSV standing in for the ERP.</li>
</ol>`,
      prod: `<ul>
<li><b>Split reading from deciding.</b> The LLM extracts; rules, matching and approval are code and people. This is what makes an AP system auditable.</li>
<li><b>Score at field level, header and lines separately.</b> One "accuracy" number hides exactly the failure (line items) that decided Uber's model choice.</li>
<li><b>Try the frontier model before you fine-tune.</b> Uber's fine-tuned small model looked fine on the easy part and failed on the hard part. Fine-tune later for cost, with the frontier model's results as the bar (AI Module 9, lesson 1).</li>
<li><b>Earn straight-through processing.</b> Uber's stated next step is fully automated processing only where historical accuracy has been 100%, plus a document-classification layer and model ensembles. Autonomy is granted per supplier, on evidence.</li>
</ul>
<h4>Mapping to source-to-pay</h4>
<p>Source-to-pay runs: sourcing → contract → requisition → <b>purchase order</b> → goods receipt → <b>invoice</b> → <b>match</b> → <b>payment</b>. Uber's pipeline is the invoice-to-pay tail. Its portal already ties an invoice to a PO, so the post-processing layer is where a procurement platform would run the classic <b>two- or three-way match</b> (invoice vs PO, plus goods receipt): quantities, prices, totals, currency and tolerances. That match is standard AP practice, not something the post details. The human review screen is the AP exception queue, and the ERP step is the payment run. In an agentic S2P product, the same split holds: an extraction model fills the invoice record, deterministic matching decides what is an exception, and an agent may draft the supplier query for an exception, but a person or an approved policy releases payment.</p>
<div class="say"><b>Say it in an interview:</b> "Uber gets invoices from thousands of suppliers in more than 25 languages, each with 15 to 20 header fields plus line items, and rules and RPA could not keep up with new templates. They built it on their document platform, TextSense: ingest to object storage, clean the images, OCR through their Vision Gateway, then an LLM extracts every field, and a separate post-processing layer applies the business rules before a reviewer sees the PDF and fields side by side and the ERP pays. They first fine-tuned Flan-T5, which got over 90% on headers but fell apart on line items and hallucinated, so they moved to off-the-shelf GPT-4. They report 90% overall accuracy, 70% lower handling time, half the manual invoicing and 25 to 30% cost savings. What I would copy is the split: the model reads, code decides, a person approves, and automation is earned per supplier."</div>
<p><b>Next:</b> Uber's model only reads documents. AI Module 10, lesson 3 looks at Ramp, where the model is allowed to <i>change</i> data, merchant records, and at the guardrails and staged evals that make that safe.</p>`,
      quiz: [
        { q: "Uber's fine-tuned Flan-T5 scored over 90% on header fields. Why did they not ship it?", o: ["It was too expensive to run", "Line-item accuracy fell after the first line and fine-tuning caused hallucinations, especially in line data", "It could not read German", "It was slower than GPT-4"], a: 1, why: "Header fields are a short fixed list; line items are variable-length tables. The small model failed on the hard part, which only showed because they measured header and line accuracy separately." },
        { q: "Where does Uber put business logic such as validation and enrichment?", o: ["In the extraction prompt", "In a post-processing layer after the LLM has extracted all fields", "In the OCR step", "In the ERP only"], a: 1, why: "The stated strategy: the model predicts all invoice details and a post-processing layer applies the business logic. That keeps rules deterministic and auditable." },
        { q: "Why compare the invoice number with exact match but the line description with fuzzy match?", o: ["Fuzzy match is cheaper", "An ID is either right or wrong, while a description can be correct with different wording or punctuation", "Exact match does not work on text", "The ERP requires it"], a: 1, why: "A one-character error in an invoice number is a real error; 'USB-C cable, 2 m' vs 'USB-C cable 2m' is not. The fuzzy threshold itself is a choice you must test." },
        { q: "Uber reports '90% overall accuracy'. What should you say about this number in an interview?", o: ["It means 90% of invoices are perfect", "It is the headline figure, but the post does not define how it is computed, so quote it as reported", "It is header accuracy only", "It is the test-set accuracy of Flan-T5"], a: 1, why: "Quote numbers with what they measure. Here the post leaves the definition open, and the 35%/65% per-invoice figures may overlap." },
        { q: "In source-to-pay terms, which part of the process does Uber's pipeline cover?", o: ["Sourcing and contracting", "Requisition approval", "Invoice-to-pay: capture the invoice, validate it against existing data, review exceptions, pay through the ERP", "Supplier onboarding"], a: 2, why: "Invoices arrive tied to POs, are extracted and validated, reviewed and paid. The validation layer is where a procurement system would run its PO match." }
      ]
    },
    {
      t: "Ramp: fixing merchant classifications with an agent",
      zero: `<p>Here is what a card transaction looks like when it reaches a spend-management company. These are examples from the post itself:</p>
<div class="tbl"><table><thead><tr><th>What the card network sends</th><th>What it really is</th><th>Why the raw data is not enough</th></tr></thead><tbody>
<tr><td><code>PTI*BRYANTPARKWV</code></td><td>Bryant Park</td><td>processor prefix, squashed name</td></tr>
<tr><td><code>SAND*HIL 0012</code></td><td>Sandie Hill Flowers (what the user typed)</td><td>truncated name</td></tr>
<tr><td><code>SERVICE FEE</code></td><td>one of several government agencies</td><td>name, category code and location cannot tell them apart</td></tr>
<tr><td><code>Listening.io</code> → <code>Listening.com</code></td><td>the same company after a rebrand</td><td>the name on the card changed with the brand</td></tr>
</tbody></table></div>
<p>Ramp turns this raw <b>card acceptor</b> data into a <b>merchant</b>: a clean name, website, category and logo, with many acceptor strings pointing to one merchant. That mapping drives spend reports and <b>merchant-restricted funds</b>. When it is wrong, real things break: the post's example is a small hotel classified as entertainment, so a stay paid from a lodging-only travel fund was flagged as out of policy. The merchant category code (MCC) does not save you, because a hotel sells rooms, food and entertainment; neither does location, because online purchases report odd places.</p>
<p>Users could report a wrong merchant, but fixing reports took hours of support, finance and engineering time each. Ramp's support and engineering teams managed to service only 3% of requests in 2023 and 1.5% in 2024 (Ramp's engineering blog, "Fixing merchant classifications with AI", undated, no byline). So Ramp built an LLM agent that takes the user's correction and decides what to do. Reported results:</p>
<div class="tbl"><table><thead><tr><th>Metric</th><th>Reported</th></tr></thead><tbody>
<tr><td>Share of requests handled</td><td>close to 100% (was 3% in 2023, 1.5% in 2024)</td></tr>
<tr><td>Time per request</td><td>under 10 seconds (was hours)</td></tr>
<tr><td>Cost per request</td><td>cents (was hundreds of dollars)</td></tr>
<tr><td>Transactions that get a second correction</td><td>fewer than 10%</td></tr>
<tr><td>Requests the agent rejects</td><td>1 in 4</td></tr>
<tr><td>LLM judge: changes that improved the classification</td><td>nearly 99%</td></tr>
<tr><td>LLM judge: rejections that were reasonable</td><td>nearly two-thirds</td></tr>
</tbody></table></div>
<p>This lesson shows the pipeline, the guardrails that let an LLM write to shared master data safely, and the four-stage evaluation path Ramp used as volume grew.</p>
<div class="callout key"><b>The whole idea:</b> give the model rich context and a short list of candidates, let it choose exactly one action from a fixed menu, check that choice in code, and retry with the error if it is invalid. The model decides; the menu and the checks bound what it can do.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="Ramp's merchant-fix agent: user request, context, candidate retrieval, LLM decision, guardrails with retry, applied change, explained rejection and LLM-judge evaluation"><g data-s="1"><use href="#i-person" x="38" y="50" width="44" height="44" class="ico"/><text class="t-l" x="60" y="114" text-anchor="middle">User</text><text class="t-n" x="60" y="132" text-anchor="middle">fix request</text></g><g data-s="2"><path class="ar" d="M92 90 L114 90"/><rect class="n" x="120" y="50" width="170" height="80" rx="8"/><use href="#i-image" x="128" y="58" width="32" height="32" class="ico"/><text class="t-l" x="225" y="84" text-anchor="middle">Context</text><text class="t-n" x="225" y="104" text-anchor="middle">acceptor+MCC</text><text class="t-n" x="225" y="120" text-anchor="middle">receipts+memos</text></g><g data-s="3"><path class="ar" d="M294 90 L314 90"/><rect class="n" x="320" y="50" width="170" height="80" rx="8"/><use href="#i-search" x="328" y="58" width="32" height="32" class="ico"/><text class="t-l" x="425" y="84" text-anchor="middle">Retrieve</text><text class="t-n" x="425" y="104" text-anchor="middle">embeddings</text><text class="t-n" x="425" y="120" text-anchor="middle">+ name match</text><path class="ar" d="M494 90 L514 90"/><rect class="n" x="520" y="50" width="170" height="80" rx="8"/><use href="#i-stack" x="528" y="58" width="32" height="32" class="ico"/><text class="t-l" x="625" y="84" text-anchor="middle">K merchants</text><text class="t-n" x="625" y="104" text-anchor="middle">candidates</text><text class="t-n" x="625" y="120" text-anchor="middle">OLAP queries</text></g><g data-s="4"><path class="ar" d="M605 134 L605 204"/><rect class="n-ai" x="520" y="210" width="170" height="80" rx="10"/><use href="#i-llm" x="528" y="218" width="32" height="32" class="ico-ai"/><text class="t-l" x="625" y="244" text-anchor="middle">LLM decides</text><text class="t-n" x="625" y="264" text-anchor="middle">legit? then</text><text class="t-n" x="625" y="280" text-anchor="middle">1 of 3 actions</text></g><g data-s="5"><path class="ar" d="M516 250 L494 250"/><rect class="n-warn" x="320" y="210" width="170" height="80" rx="8"/><use href="#i-gear" x="328" y="218" width="32" height="32" class="ico-warn"/><text class="t-l" x="425" y="244" text-anchor="middle">Guardrails</text><text class="t-n" x="425" y="264" text-anchor="middle">fixed menu</text><text class="t-n" x="425" y="280" text-anchor="middle">from candidates</text><path class="ar-d" d="M440 206 C 460 166, 520 166, 548 206"/><text class="t-n" x="494" y="160" text-anchor="middle">invalid → retry</text></g><g data-s="6"><path class="ar" d="M316 250 L294 250"/><rect class="n-ok" x="120" y="210" width="170" height="80" rx="8"/><use href="#i-check" x="128" y="218" width="32" height="32" class="ico-ok"/><text class="t-l" x="225" y="244" text-anchor="middle">Applied</text><text class="t-n" x="225" y="264" text-anchor="middle">shown in</text><text class="t-n" x="225" y="280" text-anchor="middle">seconds</text></g><g data-s="7"><path class="ar-w" d="M605 294 L605 326"/><rect class="n-warn" x="520" y="330" width="170" height="70" rx="8"/><use href="#i-cross" x="528" y="338" width="28" height="28" class="ico-warn"/><text class="t-l" x="625" y="358" text-anchor="middle">Rejected</text><text class="t-n" x="625" y="378" text-anchor="middle">1 in 4</text><text class="t-n" x="625" y="420" text-anchor="middle">2nd LLM explains</text></g><g data-s="8"><path class="ar-d" d="M225 294 L225 326"/><path class="ar-d" d="M516 365 L494 365"/><rect class="n-ai" x="120" y="330" width="370" height="70" rx="8"/><use href="#i-chip" x="128" y="338" width="32" height="32" class="ico-ai"/><text class="t-l" x="315" y="356" text-anchor="middle">LLM judge + shadow mode</text><text class="t-n" x="315" y="378" text-anchor="middle">~99% of changes improved</text><text class="t-n" x="315" y="394" text-anchor="middle">~2/3 of rejections reasonable</text><text class="t-n" x="360" y="452" text-anchor="middle">~100% of requests · under 10 s · cents (was hundreds of $)</text></g></svg>`,
        steps: [
          "A user says a transaction has the wrong merchant and types the name, website and category they believe are right.",
          "Ramp gathers context: the card acceptor name and MCC, merchant names, addresses and line items read from receipt images (a multimodal model input), and the user's memos on related transactions.",
          "Sending every merchant to the model would overflow its context, so Ramp retrieves K candidate merchants: by embedding similarity on acceptor names, plus merchants whose names roughly match what the user typed. Embeddings and fast OLAP queries back this step. K is not given.",
          "The LLM first judges whether the request is legitimate, then must pick exactly one action: create a merchant, update a merchant, or reassign the transaction to a better one.",
          "Code checks the choice. Only actions from the fixed menu are allowed, high-impact edits are restricted (Amazon's website must never become google.com), and a reassignment must target one of the supplied candidates. An invalid answer is sent back with the error and the model tries again.",
          "An accepted change is visible to the user within seconds.",
          "The agent rejects 1 in 4 requests, for example placeholder data, an unrelated merchant, or comments typed into the fix form. Silent rejections confused users, so a second LLM rewrites the rejection reasoning in plain language.",
          "An LLM judge, which can score at least 100 requests a day, rates outcomes, including shadow-mode runs before rollout: nearly 99% of changes improved the classification and nearly two-thirds of rejections were reasonable. The agent handles close to 100% of requests in under 10 seconds, for cents."
        ],
        cap: "Ramp's merchant-fix agent: rich context, a short candidate list, one action from a fixed menu, checks in code, and an LLM judge watching the outcomes." },
      how: `<h4>The pipeline, step by step</h4>
<ol>
<li><b>The request.</b> On a transaction, the user enters the merchant name, website and category they think are correct. This is the signal Ramp could not get anywhere else: sometimes the user is the only source that resolves an ambiguous acceptor string.</li>
<li><b>Context assembly.</b> Raw transaction data is often not enough, so the model gets more:
<ul><li>the card acceptor name and the MCC;</li>
<li>merchant names, addresses and line items extracted from receipt images on related transactions (the model reads images);</li>
<li>user memos on related transactions.</li></ul>
One of the post's examples: the acceptor name was just <code>FOUR POINTS</code>, the MCC was 5541 (fuel/gas station), and the receipts showed the name "FOUR POINTS STOP" with ice, regular fuel and snacks. With that context the fuel stop is obvious; from the acceptor string alone it is not.</li>
<li><b>Candidate retrieval (RAG).</b> The model cannot see all of Ramp's merchants, so the system fetches K related ones with two methods:
<ul><li><b>Embedding similarity:</b> the transaction is embedded from its acceptor name; each merchant is embedded from the acceptor names of transactions already mapped to it.</li>
<li><b>Name matching:</b> merchants whose names roughly match the name the user typed.</li></ul>
Both are needed: an acceptor like <code>SERVICE FEE</code> carries no meaning to embed, so the user's typed name has to do the work. The post says the agent is backed by embeddings and fast OLAP (analytical database) queries.</li>
<li><b>The decision.</b> The LLM decides whether the request is legitimate and then picks exactly one action: <b>create</b> a new merchant, <b>update</b> an existing one, or <b>reassign</b> the transaction to a more fitting merchant, with its reasoning. The model's own background knowledge helps here: in one example it recognised a company's April 2023 rebrand, backed up by the website domain changing.</li>
<li><b>Guardrails.</b> The menu is fixed, so the model must always choose one listed action, which makes every outcome checkable. Low-impact actions cover nearly all requests; high-impact edits are handled with care, for example an important merchant such as Amazon must not have its website changed. A reassignment target must be in the candidate list. Post-processing catches hallucinated answers, tells the model what was wrong, and it retries until the answer is valid.</li>
<li><b>Feedback to the user.</b> Accepted changes show up in seconds. For rejections, a second LLM turns the main model's reasoning into a plain-language explanation (described as about to reach the front end when the post was written).</li>
</ol>
<p>No model names, K, prompt details or latency breakdown are given.</p>
<h4>Each component and where this course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Component in Ramp's agent</th><th>Technique</th><th>Where the course teaches it</th></tr></thead><tbody>
<tr><td>Receipt images in context</td><td>Images as model input</td><td>AI Module 2, lesson 10</td></tr>
<tr><td>Context from acceptor, MCC, memos</td><td>Context engineering</td><td>AI Module 2, lesson 8</td></tr>
<tr><td>K candidates by embeddings + name match</td><td>Vector search; keyword and hybrid search</td><td>AI Module 4, lessons 7 and 8</td></tr>
<tr><td>One action from a fixed menu</td><td>Designing good tools; valid JSON</td><td>AI Module 6, lesson 2; AI Module 2, lesson 5</td></tr>
<tr><td>Validate, feed the error back, retry</td><td>Errors and retries; guardrails</td><td>AI Module 2, lesson 7; AI Module 8, lesson 5</td></tr>
<tr><td>Manual review → proxies → LLM judge</td><td>Error analysis; LLM as a judge</td><td>AI Module 5, lessons 10 and 5</td></tr>
<tr><td>Shadow mode before rollout</td><td>Shipping changes safely</td><td>AI Module 7, lesson 10</td></tr>
</tbody></table></div>`,
      code: [{ t: "The guardrail: one action from a fixed menu, checked in code, error fed back for a retry (plain Python, labelled sample data, scripted model; real output below)", lang: "Python", src: String.raw`import json

# Labelled SAMPLE data. The "LLM" is a scripted fake that returns fixed replies in order.
request = {"txn": "T-5512", "acceptor": "SAND*HIL 0012", "mcc": 5992,
           "user_says": {"name": "Sandie Hill Flowers", "website": "sandiehillflowers.com", "category": "Gifts"}}
candidates = {"M-104": "Sandie Hill Flowers", "M-221": "Sandhill Coffee", "M-307": "Hill Florist Supply"}
PROTECTED = {"M-001": "Amazon"}          # high-impact records the agent may never edit
ACTIONS = {"create_merchant", "update_merchant", "reassign_transaction", "reject"}

def validate(reply):
    """Return an error string, or None if the action is allowed."""
    try:
        a = json.loads(reply)
    except json.JSONDecodeError:
        return "not valid JSON"
    if a.get("action") not in ACTIONS:
        return f"action must be one of {sorted(ACTIONS)}"
    if not a.get("rationale"):
        return "rationale is required"
    if a["action"] == "reassign_transaction" and a.get("merchant_id") not in candidates:
        return f"merchant_id {a.get('merchant_id')} is not in the candidate list {sorted(candidates)}"
    if a["action"] == "update_merchant" and a.get("merchant_id") in PROTECTED:
        return f"{PROTECTED[a['merchant_id']]} is a protected merchant"
    return None

scripted_llm = iter([
    '{"action": "reassign_transaction", "merchant_id": "M-999", "rationale": "receipt says Sandie Hill Flowers"}',
    '{"action": "reassign_transaction", "merchant_id": "M-104", "rationale": "receipt line items are bouquets; name matches M-104"}',
])

messages = [json.dumps(request), json.dumps(candidates)]
for attempt in range(1, 4):
    reply = next(scripted_llm)
    err = validate(reply)
    print(f"attempt {attempt}: {json.loads(reply)['action']} -> {json.loads(reply).get('merchant_id')}  |  {err or 'VALID'}")
    if err is None:
        break
    messages.append(f"Your last answer was invalid: {err}. Choose again.")   # error fed back for the retry
else:
    print("gave up: send to a human")` + "\n\n# Real output of this script:\n# attempt 1: reassign_transaction -> M-999  |  merchant_id M-999 is not in the candidate list ['M-104', 'M-221', 'M-307']\n# attempt 2: reassign_transaction -> M-104  |  VALID\n\n# Note: Ramp's post lists three actions (create, update, reassign) and separately says the agent\n# rejects requests; modelling the rejection as a fourth menu item is this sketch's choice." }],
      deep: `<h4>What changed along the way</h4>
<ul>
<li><b>From people to an agent.</b> Before, a fix needed support, finance and engineering, took hours and cost hundreds of dollars, and only a few percent of requests got serviced at all. The cost grew in proportion to card volume. The agent's point is that it scales with transactions rather than with headcount.</li>
<li><b>From silent rejections to explained ones.</b> At first a rejected request showed nothing. Users could not tell a rejection from a failed update, or why it happened. Ramp added a second LLM call to explain the rejection in plain words. A rejection is not a failure: many requests are placeholder text, an unrelated merchant, or comments typed into the fix form.</li>
<li><b>Evaluation that grew with volume.</b> This is the part most worth copying:
<ol>
<li><b>Manual review</b> of responses for selected users, at around tens of requests a day, used to improve prompts, context and guardrails.</li>
<li><b>Follow-up requests</b> as a proxy: a satisfied user does not report the same transaction again. Fewer than 10% of transactions get a second correction.</li>
<li><b>Rejection rate</b> as a proxy: if people use the tool properly, rejections should be low. It is 1 in 4.</li>
<li><b>An LLM judge</b>, which can evaluate at least 100 requests a day and gives a stronger signal than proxies: for a change, did it improve the classification the user asked about; for a rejection, was it reasonable. It can also score <b>shadow-mode</b> runs, where the agent reports what it would do without doing it, before a change ships.</li>
</ol></li>
<li><b>Reuse.</b> The same retrieval-plus-LLM approach was extended to batch-fixing miscategorised transactions inside a merchant, and to matching transactions from credit card statements to existing merchants during onboarding.</li>
</ul>
<h4>Trade-offs to notice</h4>
<ul>
<li><b>Narrow action space vs flexibility.</b> Three actions cannot express every fix, but every outcome is checkable and the risky ones can be fenced off. That trade is why the agent can write to shared master data.</li>
<li><b>Proxies are cheap but biased.</b> "No follow-up" can also mean the user gave up. The judge adds a stronger signal, but nearly two-thirds reasonable rejections also leaves roughly a third of rejections the judge did not call reasonable: that is where the next improvement is.</li>
</ul>
<h4>What the post does not say</h4>
<ul>
<li>Which models are used (main, explainer, judge), K, the embedding model, or the prompts.</li>
<li>How the judge was checked against human labels; the cited inspiration is the MT-Bench / Chatbot Arena paper on LLM judges.</li>
<li>How "cents" per request is computed, latency percentiles, the retry limit, or what happens when retries run out.</li>
<li>The publication date and the authors.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Make a table of 200 merchants and 1,000 sample transactions with acceptor strings, MCCs and a few receipt texts.</li>
<li>Embed acceptor strings with a small embedding model; build a merchant vector as the mean of its mapped acceptors. Add a fuzzy name match (AI Module 4, lessons 7–8). Return the top 5 by either method.</li>
<li>Prompt: request + context + candidates → JSON with <code>action</code>, <code>merchant_id</code>, <code>rationale</code>. Validate as in the code above; retry up to 2 times; then route to a person.</li>
<li>Label 100 requests yourself. Track follow-up rate and rejection rate, then add an LLM judge and measure how often it agrees with your labels before trusting it (AI Module 5, lesson 5).</li>
</ol>`,
      prod: `<ul>
<li><b>Write access needs a menu.</b> When a model may change shared data, give it a small set of typed actions, mostly low-impact, and validate targets against what you retrieved.</li>
<li><b>Context beats raw records.</b> The fix often lives in a receipt, a memo or what the user typed, not in the transaction row.</li>
<li><b>Explain refusals.</b> A silent "no" generates support tickets. A short plain-language reason does not.</li>
<li><b>Grow your evals with volume.</b> Read outputs by hand at tens a day, use proxies (follow-ups, rejection rate) next, and add an LLM judge plus shadow mode when you need to score 100+ a day.</li>
</ul>
<h4>Mapping to source-to-pay</h4>
<p>Ramp's merchant record is what procurement calls <b>supplier (vendor) master data</b>, and the classification is <b>spend categorisation</b>. Both sit under every later step of source-to-pay: spend analytics, category strategy in sourcing, policy and budget checks on requisitions, and PO and invoice matching all depend on knowing which supplier a line belongs to. Messy supplier names are the same problem in P2P as on cards: "ACME GMBH", "Acme Inc." and "ACME-DE" may be one supplier or three. The Ramp pattern transfers directly: retrieve candidate suppliers by embedding and name similarity, give the model invoice and PO context, let it choose only <i>map to existing supplier</i>, <i>propose a new supplier</i> or <i>reject</i>, and keep high-impact edits (bank details, tax IDs) behind human approval, since those are where supplier fraud happens.</p>
<div class="say"><b>Say it in an interview:</b> "Ramp maps raw card acceptor strings like SERVICE FEE to clean merchants, and wrong mappings break policy and restricted funds. People fixed reports by hand, and support and engineering could service only 3% of requests in 2023 and 1.5% in 2024. They built an agent: it gathers the acceptor name, MCC, receipt images and memos, retrieves K candidate merchants with embeddings plus name matching, and the LLM must choose one of three actions: create, update, or reassign to a listed candidate. Code validates that choice and retries with the error, and risky edits are restricted. A second LLM explains rejections. Evaluation went from manual review, to proxies like fewer than 10% second corrections, to an LLM judge that can score 100+ requests a day and says nearly 99% of changes improve the classification. It now handles close to 100% of requests in under 10 seconds for cents. For supplier master data in procurement I would use the same menu-plus-validation design."</div>
<p><b>Next:</b> Ramp's agent makes one decision per request. AI Module 10, lesson 4 is Wayfair's supplier ticket triage, where the team tried a full multi-agent design, a fixed workflow and a hybrid, and explains which one survived.</p>`,
      quiz: [
        { q: "Why does Ramp retrieve K candidate merchants instead of giving the LLM every merchant?", o: ["Embeddings are free", "Every merchant would not scale and would overload the context window; a short list also lets code check a reassignment target", "The LLM cannot read merchant names", "To avoid using receipts"], a: 1, why: "Retrieval keeps the prompt small, and the candidate list doubles as a guardrail: a reassignment must point to one of the supplied merchants." },
        { q: "Why does Ramp use name matching in addition to embedding similarity?", o: ["Name matching is more accurate in general", "Some acceptor names, like SERVICE FEE, carry no meaning to embed, so the name the user typed has to find the merchant", "Embeddings cannot be stored in OLAP", "To lower cost"], a: 1, why: "The post says both are needed because acceptor names can be vague. This is the hybrid-retrieval argument from AI Module 4, lesson 8." },
        { q: "The model returns a reassignment to a merchant ID that was not in the candidate list. What does Ramp's design do?", o: ["Applies it anyway", "Post-processing catches it, tells the model what was wrong, and the model retries until the answer is valid", "Rejects the user's request", "Creates a new merchant with that ID"], a: 1, why: "Forced choice from a fixed menu makes every answer checkable; invalid ones are fed back as errors for another attempt." },
        { q: "Ramp used 'fewer than 10% of transactions get a second correction' as an early quality signal. What is its weakness?", o: ["It is too expensive to compute", "No follow-up can also mean the user gave up, so it is a proxy, not proof; Ramp later added an LLM judge", "It ignores rejections entirely", "It needs shadow mode"], a: 1, why: "Proxies are cheap and fast but biased. Ramp's staged path moved to a stronger signal once volume allowed." },
        { q: "In procurement, what is the closest equivalent of Ramp's merchant record?", o: ["A purchase requisition", "Supplier (vendor) master data and its spend category", "A contract clause", "A goods receipt"], a: 1, why: "Spend analytics, policy checks and invoice matching all depend on mapping each transaction to the right supplier, so the same retrieve-decide-validate pattern applies." }
      ]
    },
    {
      t: "Wayfair: supplier ticket automation, agentic vs workflow vs hybrid",
      zero: `<p>A supplier emails Wayfair. Before anyone can help, someone has to fill in three fields on the ticket. Here is one ticket going through the hybrid design this lesson ends with, as a <b>scripted run on labelled sample data</b> (no model; the script's real output):</p>
<div class="worked"><b>Ticket SH-40211</b> from <code>orders@acme.con</code>: "Hola, el SKU W009911223 aparece agotado pero tenemos stock…"<br>step 1 (LLM) question type → <code>Inventory / stock status</code><br>step 2 (LLM) language → <code>Spanish</code><br>step 3 (agent) <code>lookup(sku=W009911223)</code> → nothing · <code>lookup(email=orders@acme.con)</code> → nothing · "'.con' looks like a typo" · <code>lookup(email=orders@acme.com)</code> → <code>SUP-118</code><br>step 4 update the ticket with all three fields</div>
<p>Steps 1, 2 and 4 always happen, in that order. Only step 3 is allowed to think for itself, because that is the one step where the path depends on what each lookup returns.</p>
<p>That is the real system's shape. Wayfair's suppliers (the manufacturers who sell on the site) send questions to <b>SupportHub</b>, a supplier-facing ticketing system built on JIRA. Associates triaged every ticket by hand: read the text, look things up in a database, and set the <b>supplier ID</b>, the <b>question type</b> (one of <b>81 categories</b>) and the supplier's <b>preferred language</b>. Wayfair built an LLM system for this as part of its Wilma product suite (Wayfair's tech blog, October 2025, "Automating Supplier Ticket Management with LLM Agents: Lessons from the Field").</p>
<p>Reported accuracy of the automated triage, against people:</p>
<div class="tbl"><table><thead><tr><th>Field</th><th>Automated</th><th>People</th></tr></thead><tbody>
<tr><td>Question type (81 categories)</td><td>93%</td><td>75%</td></tr>
<tr><td>Preferred language</td><td>98%</td><td>not stated</td></tr>
<tr><td>Supplier ID</td><td>88%</td><td>not stated</td></tr>
</tbody></table></div>
<p>The most useful part of the post is not the numbers but the design story: the team built a <b>fully agentic</b> multi-agent version, then a <b>fixed workflow</b>, and shipped a <b>hybrid</b>. This lesson walks the shipped architecture, then the three designs and why each failed or won.</p>
<div class="callout key"><b>The whole idea:</b> use a fixed workflow for the steps you can draw in advance, and put an agent only in the one step whose path depends on what it finds.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 520" role="img" aria-label="Wayfair's supplier ticket pipeline: email to SupportHub, webhook to Pub/Sub, a LangGraph graph with question-type and language LLM steps and a ReAct supplier lookup against BigQuery, JIRA write-back, Arize tracing, and the three designs tried"><g data-s="1"><use href="#i-person" x="38" y="40" width="44" height="44" class="ico"/><text class="t-l" x="60" y="104" text-anchor="middle">Supplier</text><text class="t-n" x="60" y="122" text-anchor="middle">email</text><path class="ar" d="M92 80 L114 80"/><rect class="n" x="120" y="40" width="170" height="80" rx="8"/><use href="#i-doc" x="128" y="48" width="32" height="32" class="ico"/><text class="t-l" x="225" y="76" text-anchor="middle">SupportHub</text><text class="t-n" x="225" y="98" text-anchor="middle">JIRA ticket</text></g><g data-s="2"><path class="ar" d="M294 80 L314 80"/><rect class="n" x="320" y="40" width="170" height="80" rx="8"/><use href="#i-gear" x="328" y="48" width="32" height="32" class="ico"/><text class="t-l" x="425" y="76" text-anchor="middle">Pub/Sub</text><text class="t-n" x="425" y="98" text-anchor="middle">webhook event</text><path class="ar" d="M494 80 L514 80"/><rect class="n" x="520" y="40" width="170" height="80" rx="8"/><use href="#i-gear" x="528" y="48" width="32" height="32" class="ico"/><text class="t-l" x="625" y="76" text-anchor="middle">LangGraph</text><text class="t-n" x="625" y="98" text-anchor="middle">consumer starts</text><rect class="n-off" x="106" y="160" width="598" height="150" rx="12"/><text class="t-s" x="694" y="300" text-anchor="end">one LangGraph graph, fixed order</text></g><g data-s="3"><path class="ar" d="M605 124 L605 176"/><rect class="n-ai" x="520" y="180" width="170" height="80" rx="10"/><use href="#i-llm" x="528" y="188" width="32" height="32" class="ico-ai"/><text class="t-l" x="625" y="214" text-anchor="middle">Question type</text><text class="t-n" x="625" y="234" text-anchor="middle">81 types · 93%</text><text class="t-n" x="625" y="250" text-anchor="middle">people: 75%</text></g><g data-s="4"><path class="ar" d="M516 220 L494 220"/><rect class="n-ai" x="320" y="180" width="170" height="80" rx="10"/><use href="#i-llm" x="328" y="188" width="32" height="32" class="ico-ai"/><text class="t-l" x="425" y="214" text-anchor="middle">Language</text><text class="t-n" x="425" y="236" text-anchor="middle">98%</text></g><g data-s="5"><path class="ar" d="M316 220 L294 220"/><rect class="n-ai" x="120" y="180" width="170" height="80" rx="10"/><use href="#i-search" x="128" y="188" width="32" height="32" class="ico-ai"/><text class="t-l" x="225" y="214" text-anchor="middle">Supplier ID</text><text class="t-n" x="225" y="234" text-anchor="middle">ReAct agent</text><text class="t-n" x="225" y="250" text-anchor="middle">88%</text><path class="ar" d="M116 208 L86 208"/><path class="ar" d="M86 232 L116 232"/><use href="#i-db" x="38" y="198" width="44" height="44" class="ico"/><text class="t-l" x="60" y="264" text-anchor="middle">BigQuery</text><text class="t-n" x="56" y="284" text-anchor="middle">SKU, email,</text><text class="t-n" x="56" y="300" text-anchor="middle">rewrite</text></g><g data-s="6"><path class="ar" d="M205 264 L205 336"/><rect class="n-ok" x="120" y="340" width="170" height="60" rx="8"/><use href="#i-check" x="128" y="350" width="28" height="28" class="ico-ok"/><text class="t-l" x="225" y="366" text-anchor="middle">JIRA API</text><text class="t-n" x="225" y="386" text-anchor="middle">3 fields set</text></g><g data-s="7"><path class="ar-d" d="M505 314 L505 336"/><rect class="n" x="320" y="340" width="370" height="60" rx="8"/><use href="#i-gear" x="328" y="350" width="28" height="28" class="ico"/><text class="t-l" x="505" y="366" text-anchor="middle">Arize traces</text><text class="t-n" x="505" y="386" text-anchor="middle">alerts: token usage, latency</text></g><g data-s="8"><text class="t-b" x="60" y="456" text-anchor="middle">Tried</text><rect class="n-warn" x="120" y="432" width="170" height="40" rx="8"/><text class="t-b" x="205" y="456" text-anchor="middle">Supervisor + agents</text><text class="t-s" x="205" y="490" text-anchor="middle">agents ignored outputs</text><rect class="n-warn" x="320" y="432" width="170" height="40" rx="8"/><text class="t-b" x="405" y="456" text-anchor="middle">Pure workflow</text><text class="t-s" x="405" y="490" text-anchor="middle">bad at edge cases</text><rect class="n-ok" x="520" y="432" width="170" height="40" rx="8"/><text class="t-b" x="605" y="456" text-anchor="middle">Hybrid (shipped)</text><text class="t-s" x="605" y="490" text-anchor="middle">workflow + 1 ReAct node</text></g></svg>`,
        steps: [
          "A supplier emails Wayfair, which opens a ticket in SupportHub, the supplier-facing ticketing system built on JIRA.",
          "A webhook publishes a ticket-created event to a Pub/Sub topic. A consumer listening for those events starts a LangGraph graph: one graph with its steps in a fixed order.",
          "Step one of the graph: an LLM classifies the question type, one of 81 categories. Reported accuracy 93%, against 75% for people.",
          "Step two: an LLM detects the supplier's preferred language. Reported accuracy 98%.",
          "Step three is the only agent: a ReAct agent with a BigQuery tool finds the supplier ID. It can try a SKU lookup, then the sender's email, and rewrite a query when a lookup comes back empty. Reported accuracy 88%.",
          "Step four: the JIRA API writes the three fields back to the ticket.",
          "Every run is traced in Arize, which the team uses before launch for development and after launch for debugging; alerts fire on unusual shifts in token usage and latency.",
          "Before this, the team built a supervisor with specialist agents (agents ignored each other's outputs) and a pure workflow (reliable and cheaper, but bad at edge cases). They shipped the hybrid: a workflow with one ReAct node."
        ],
        cap: "Wayfair's supplier ticket triage: a fixed LangGraph workflow, with a single ReAct agent for the supplier lookup, traced in Arize." },
      how: `<h4>The shipped pipeline, step by step</h4>
<ol>
<li><b>Email → ticket.</b> A supplier's email creates a new ticket in SupportHub (JIRA-based).</li>
<li><b>Ticket → event.</b> A webhook publishes an event to a Pub/Sub topic (the post links to Google Cloud Pub/Sub). The automation is <b>event-driven</b>: nothing polls the ticket queue.</li>
<li><b>Event → graph.</b> A Pub/Sub consumer listens for ticket-created events and invokes a <b>LangGraph</b> graph, the orchestration layer for the steps below.</li>
<li><b>Question type.</b> An LLM performs intent classification into one of 81 question types.</li>
<li><b>Language.</b> An LLM identifies the supplier's preferred language.</li>
<li><b>Supplier ID.</b> A <b>ReAct</b> agent (reason, act, observe, repeat) is given the high-level task and one tool that queries tabular data in <b>BigQuery</b>. In the post's example it first looked the supplier up by a SKU from the ticket, got nothing back, then searched by the supplier's email address from the ticket and found it. It can change strategy and reformulate queries based on what each lookup returns.</li>
<li><b>Write-back.</b> The JIRA API updates the ticket with the gathered fields.</li>
</ol>
<p><b>Observability.</b> Wayfair uses <b>Arize</b> both before launch (development) and after (debugging). The team found a purpose-built UI for searching traces more effective than raw output logs, and set alerts for unusual shifts in metrics such as token usage and latency. Those two metrics are the early warning for an agent that has started looping or calling tools more than it should (AI Module 6, lesson 5).</p>
<p>The post does not name the models, describe guardrails or a step limit on the agent, or mention a human review step for the automated fields.</p>
<h4>Each component and where this course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Component in Wayfair's system</th><th>Technique</th><th>Where the course teaches it</th></tr></thead><tbody>
<tr><td>Fixed graph with one agent node</td><td>Workflows vs agents</td><td>AI Module 6, lesson 3</td></tr>
<tr><td>Supplier lookup that retries and reformulates</td><td>ReAct</td><td>AI Module 6, lesson 4</td></tr>
<tr><td>BigQuery as the agent's tool</td><td>Tool calling; text-to-SQL</td><td>AI Module 2, lesson 6; AI Module 4, lesson 18</td></tr>
<tr><td>The abandoned supervisor design</td><td>Multi-agent systems and frameworks (LangGraph)</td><td>AI Module 6, lesson 9</td></tr>
<tr><td>Accuracy per field vs people</td><td>Classification metrics</td><td>AI Module 5, lesson 3</td></tr>
<tr><td>Arize traces, token and latency alerts</td><td>Tracing and monitoring</td><td>AI Module 5, lesson 8</td></tr>
</tbody></table></div>`,
      code: [{ t: "The hybrid shape: fixed workflow steps with one ReAct node (plain Python, labelled sample data, scripted model; real output below)", lang: "Python", src: String.raw`# Hybrid triage: fixed workflow steps, with ONE agentic step (supplier lookup).
# Labelled SAMPLE data; the "LLM" calls are scripted fakes so the run is deterministic.
SUPPLIER_SKUS   = {"W001234567": "SUP-310"}
SUPPLIER_EMAILS = {"orders@acme.com": "SUP-118"}

def sql_lookup(kind, value):                      # stands in for the BigQuery tool
    table = SUPPLIER_SKUS if kind == "sku" else SUPPLIER_EMAILS
    return table.get(value)

ticket = {"id": "SH-40211", "from": "orders@acme.con",
          "body": "Hola, el SKU W009911223 aparece agotado pero tenemos stock. ¿Pueden revisarlo?"}

def classify_question(body):  return "Inventory / stock status"   # scripted LLM call, 1 of 81 labels
def detect_language(body):    return "Spanish"                    # scripted LLM call

# The ReAct node: the scripted model proposes one action per turn, sees the result, decides again.
scripted_react = iter([
    ("thought: try the SKU in the ticket", ("sku", "W009911223")),
    ("thought: SKU unknown; try the sender email", ("email", "orders@acme.con")),
    ("thought: '.con' looks like a typo of '.com'; retry", ("email", "orders@acme.com")),
])

def find_supplier(ticket, max_steps=4):
    for step in range(1, max_steps + 1):
        thought, (kind, value) = next(scripted_react)
        result = sql_lookup(kind, value)
        print(f"  step {step}: {thought:50s} lookup({kind}={value}) -> {result}")
        if result:
            return result
    return None                                    # give up: leave the field empty for a person

fields = {"question_type": classify_question(ticket["body"]),
          "language": detect_language(ticket["body"])}
print("workflow step 1-2:", fields)
print("workflow step 3 (ReAct node):")
fields["supplier_id"] = find_supplier(ticket)
print("workflow step 4: update ticket", ticket["id"], "->", fields)   # stands in for the JIRA API call` + "\n\n# Real output of this script:\n# workflow step 1-2: {'question_type': 'Inventory / stock status', 'language': 'Spanish'}\n# workflow step 3 (ReAct node):\n#   step 1: thought: try the SKU in the ticket                 lookup(sku=W009911223) -> None\n#   step 2: thought: SKU unknown; try the sender email         lookup(email=orders@acme.con) -> None\n#   step 3: thought: '.con' looks like a typo of '.com'; retry lookup(email=orders@acme.com) -> SUP-118\n# workflow step 4: update ticket SH-40211 -> {'question_type': 'Inventory / stock status', 'language': 'Spanish', 'supplier_id': 'SUP-118'}" }],
      deep: `<h4>Three designs, in the order they tried them</h4>
<div class="tbl"><table><thead><tr><th>Design</th><th>What it was</th><th>Good</th><th>What went wrong</th></tr></thead><tbody>
<tr><td><b>1. Fully agentic</b></td><td>A supervisor agent coordinating three specialists: a ticket-management agent (SupportHub), a classification agent (question type and language), and a supplier-ID agent</td><td>Simple to design, easy to extend with new agents</td><td><b>Communication failures</b>: one agent ignored what another found. <b>Coordination failures</b>: the supervisor called agents it did not need, several times</td></tr>
<tr><td><b>2. Deterministic workflow</b></td><td>LLM calls and function calls scripted in a fixed order</td><td>More reliable, easier to debug, and "it cost less because it resulted in fewer LLM calls" (Wayfair)</td><td>Bad at edge cases: an email typed as <code>supplier@acme.con</code> fails the lookup, and a fixed step cannot notice the typo and retry with <code>.com</code></td></tr>
<tr><td><b>3. Hybrid (shipped)</b></td><td>The workflow, with the supplier-ID step replaced by a ReAct agent that has BigQuery access</td><td>Fixed order of operations, plus flexible handling of the one step that needs it</td><td>The post reports no failures of this design</td></tr>
</tbody></table></div>
<p>The post's concrete multi-agent failure is worth remembering: the classification agent detected the language correctly and passed it to the supervisor, which passed it on, and then the ticket-management agent decided the JIRA API did not need to be called. The right answer was found and then dropped. In a workflow that cannot happen, because "write the fields back" is a fixed step, not a decision.</p>
<h4>Why the hybrid is the right cut</h4>
<p>Ask of each step: <i>can I draw its path in advance?</i> Classifying a question: yes, one call. Detecting a language: yes, one call. Writing to JIRA: yes, always. Finding the supplier: no. Whether the SKU, the email or a corrected email works depends on what each lookup returns. That is the only box on the flowchart that would say "figure out what to do next", and it is the only one that got an agent (the test from AI Module 6, lesson 3).</p>
<h4>What the post does not say</h4>
<ul>
<li>Which models are used, and whether classification uses the category list in the prompt, examples or fine-tuning.</li>
<li>How the 93% / 98% / 88% were measured (test set size, who labelled it, time period), and how the 75% human figure was obtained.</li>
<li>Latency, cost per ticket, ticket volume, or the effect on response times in numbers.</li>
<li>What happens when the agent cannot find the supplier, whether it has a step limit, and whether people review the fields before they are used.</li>
<li>How the fields are used afterwards (routing, prioritisation).</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Make 200 sample tickets with true labels: 10 question types, 3 languages, and a supplier table with SKUs and emails. Plant 10% hard cases: unknown SKUs, typo'd domains, forwarded emails.</li>
<li>Build the graph as plain functions first (as in the code above), then in LangGraph if you want its checkpointing and tracing.</li>
<li>Steps 1–2: one LLM call each with a fixed label list and JSON output (AI Module 2, lesson 5).</li>
<li>Step 3: a ReAct loop with one read-only SQL tool, a step limit of 4, and "give up and leave the field empty" as an allowed outcome.</li>
<li>Score each field against the labels, overall and on the hard 10%. Then run the same tickets through a workflow-only version and compare accuracy, model calls and latency. That table is your design argument.</li>
</ol>`,
      prod: `<ul>
<li><b>Default to a workflow; add an agent per step, not per system.</b> Wayfair's own sequence is the lesson: the full multi-agent design dropped correct answers; the workflow was reliable but brittle; one agentic node fixed the brittle step.</li>
<li><b>Make write-backs unconditional steps.</b> Never leave "should I save the result?" to an agent's judgement.</li>
<li><b>Give the agent read-only tools and a way to give up.</b> A lookup agent with SQL read access is low risk; an empty field a person fills is better than a wrong supplier ID.</li>
<li><b>Alert on token usage and latency.</b> They are the cheapest early signals that an agent is misbehaving.</li>
<li><b>Compare with people, honestly.</b> Wayfair's 93% vs 75% on question type is a strong argument, but only if both were scored on the same tickets the same way; ask how.</li>
</ul>
<h4>Mapping to source-to-pay</h4>
<p>Supplier tickets are the <b>supplier service desk</b> of procurement and accounts payable: "where is my payment?", "my invoice was rejected", "update our bank details", "the PO quantity is wrong". Triage there needs the same three things Wayfair sets: <b>who the supplier is</b> (resolved against vendor master data, by email domain, invoice number, PO number or tax ID), <b>what the question is about</b> (payment status, invoice exception, PO change, onboarding, catalogue), and <b>which language</b> to answer in. The hybrid design maps cleanly: classification and language as fixed LLM steps, a ReAct lookup agent with read-only access to the vendor master, POs and invoices for the supplier match, then a fixed write-back and routing step. One difference matters: in AP, some ticket types are fraud-sensitive (bank-detail changes), so those should route to a person no matter how confident the classifier is.</p>
<div class="say"><b>Say it in an interview:</b> "Wayfair's suppliers email SupportHub, a JIRA-based ticketing system, and associates had to set three fields by hand: supplier ID, question type out of 81 categories, and preferred language. Wayfair built an event-driven pipeline: a webhook publishes to Pub/Sub, a consumer starts a LangGraph graph, two LLM steps classify the question and the language, a ReAct agent with a BigQuery tool finds the supplier, trying a SKU, then the email, and reformulating when a lookup fails, and the JIRA API writes the fields back. Arize traces everything with alerts on token usage and latency. They report 93% on question type against 75% for people, 98% on language and 88% on supplier ID. The interesting part is the path: a supervisor with specialist agents dropped correct results, a pure workflow was cheaper but broke on typos, so they shipped a workflow with a single agentic node. I would design a supplier help desk for procurement the same way."</div>
<p><b>Next:</b> Wayfair's agent writes small SQL lookups against one table. AI Module 10, lesson 5 is Uber's QueryGPT, where the model has to write full SQL over a huge warehouse, and the problem becomes finding the right tables at all.</p>`,
      quiz: [
        { q: "In Wayfair's fully agentic design, the classification agent found the right language. Why was the ticket still not updated?", o: ["The language was wrong", "The ticket-management agent decided the JIRA API did not need to be called, so the correct result was dropped", "Pub/Sub lost the event", "BigQuery timed out"], a: 1, why: "A communication failure between agents: a correct answer was found and then discarded by another agent's judgement. A fixed write-back step removes that decision." },
        { q: "Which step in the shipped design is an agent, and why that one?", o: ["Question-type classification, because there are 81 types", "The supplier-ID lookup, because whether the SKU, the email or a corrected email works depends on what each lookup returns", "The JIRA write-back", "Language detection"], a: 1, why: "Only the lookup has a path you cannot draw in advance. The other steps are single calls in a fixed order." },
        { q: "What did the pure workflow do better than the multi-agent design, according to the post?", o: ["It handled typos better", "It was more reliable, easier to debug, and cost less because it made fewer LLM calls", "It was easier to extend", "It needed no observability"], a: 1, why: "The workflow won on reliability and cost; it lost only on edge cases like a mistyped email domain." },
        { q: "Wayfair reports 93% accuracy on question type against 75% for people. What is the first follow-up question you should ask?", o: ["Which model was used", "Were both scored on the same tickets against the same labels, and how was that test set built?", "How many tokens each ticket used", "Whether LangGraph was required"], a: 1, why: "A human-vs-model comparison only means something on the same data and labels. The post does not describe how either figure was measured." },
        { q: "You adapt this design to an accounts-payable supplier help desk. Which ticket type should go to a person regardless of classifier confidence?", o: ["Language detection", "Requests to change bank details, because they are a common fraud route", "Payment-status questions", "Catalogue updates"], a: 1, why: "Confidence is not a control for fraud-sensitive changes. Route them to a person by rule, the same way Uber keeps payment behind review." }
      ]
    },
{
  t: "Uber QueryGPT: turning questions into SQL",
  zero: `<p>An operations analyst at Uber wants to know how many trips were completed in Seattle last week. The numbers sit in a warehouse table, so somebody has to write SQL: find the right table among thousands, remember the column names, pick the right status value, add the date filter. Uber's engineering blog (September 2024, "QueryGPT – Natural Language to SQL Using Generative AI") describes the tool Uber built so that people can type the question in English and get the query back. These are the facts the post gives about the problem:</p>
<div class="tbl"><table><thead><tr><th>Fact from the post</th><th>What it measures</th></tr></thead><tbody>
<tr><td>about 1.2 million interactive queries a month</td><td>queries run on Uber's data platform</td></tr>
<tr><td>about 36% of them</td><td>share written by the Operations organisation, one of the biggest groups of users</td></tr>
<tr><td>about 10 minutes</td><td>time to write one query by hand; QueryGPT's <b>goal</b> is about 3 minutes (a target, not a measurement)</td></tr>
<tr><td>over 200 columns, 40–60K tokens</td><td>size of some single Tier 1 table schemas, at a time when the largest model available offered 32K tokens</td></tr>
<tr><td>20+ iterations</td><td>versions of the algorithm between the first hackday prototype (May 2023) and the design described</td></tr>
</tbody></table></div>
<p>Why it is hard: the model cannot read the whole warehouse, one big table can fill its context window on its own, and a query that runs is not the same as a query that is right. The post gives two adoption results for a limited release, and no accuracy figure:</p>
<div class="worked"><b>About 300</b> daily active users on average.<br><b>About 78%</b> of those users said the generated queries cut the time they spent writing queries compared with writing from scratch (what users reported, not a timed measurement).</div>
<p>You met the core idea in AI Module 4, lesson 18: put the schema in the prompt, let the model write a SELECT, run it safely. QueryGPT is what that idea needs at the scale of a company warehouse. This lesson shows how the first, simple version broke, the chain of small LLM steps that replaced it (intent, tables, a human check, column pruning, generation), how Uber evaluates each step separately, and what the post leaves out.</p>
<div class="callout key">The big lesson: at warehouse scale the hard part is not writing SQL, it is choosing <b>which</b> few tables and columns the model should see. QueryGPT spends three LLM calls and a human click narrowing the context before it writes a single line of SQL.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 470" role="img" aria-label="QueryGPT architecture: question, intent agent, workspaces, retrieval, table agent with user confirmation, column prune agent, SQL generation, and evaluation">
<g data-s="1"><use href="#i-person" x="16" y="40" width="44" height="44" class="ico"/><text class="t-l" x="38" y="106" text-anchor="middle">Analyst</text><text class="t-n" x="16" y="128">1.2M queries/month</text><text class="t-n" x="16" y="146">~36% from Ops</text></g>
<g data-s="2"><path class="ar" d="M66 62 L122 62"/><rect class="n-ai" x="126" y="32" width="150" height="60" rx="10"/><use href="#i-llm" x="134" y="44" width="34" height="34" class="ico-ai"/><text class="t-l" x="176" y="60">Intent</text><text class="t-s" x="176" y="80">agent (LLM)</text><path class="ar" d="M276 62 L318 62"/><rect class="n" x="322" y="32" width="150" height="60" rx="10"/><use href="#i-db" x="330" y="46" width="30" height="30" class="ico"/><text class="t-l" x="366" y="60">Workspaces</text><text class="t-s" x="366" y="80">Mobility, Ads …</text><text class="t-n" x="322" y="112">12 system + custom</text></g>
<g data-s="3"><path class="ar" d="M472 62 L514 62"/><rect class="n" x="518" y="32" width="186" height="60" rx="10"/><use href="#i-search" x="526" y="44" width="34" height="34" class="ico"/><text class="t-l" x="568" y="60">Vector search</text><text class="t-s" x="568" y="80">only in chosen space</text><text class="t-n" x="518" y="112">tables + SQL samples</text></g>
<g data-s="4"><path class="ar" d="M690 92 L690 164"/><rect class="n-ai" x="518" y="168" width="186" height="60" rx="10"/><use href="#i-llm" x="526" y="180" width="34" height="34" class="ico-ai"/><text class="t-l" x="568" y="196">Table agent</text><text class="t-s" x="568" y="216">proposes tables</text><use href="#i-person" x="540" y="246" width="38" height="38" class="ico-fde"/><text class="t-b" x="584" y="262">"Looks Good"</text><text class="t-s" x="584" y="280">or edit the list</text><path class="ar-d" d="M559 246 L559 230"/></g>
<g data-s="5"><path class="ar" d="M518 198 L476 198"/><rect class="n-ai" x="322" y="168" width="150" height="60" rx="10"/><use href="#i-gear" x="330" y="180" width="34" height="34" class="ico-ai"/><text class="t-l" x="372" y="196">Column</text><text class="t-s" x="372" y="216">prune agent</text><text class="t-n" x="322" y="248">200+ cols · 40–60K tok</text><text class="t-n" x="322" y="266">→ skinnier schema</text></g>
<g data-s="6"><path class="ar" d="M322 198 L280 198"/><rect class="n" x="126" y="168" width="150" height="60" rx="10"/><use href="#i-llm" x="134" y="180" width="34" height="34" class="ico"/><text class="t-l" x="176" y="196">Generate</text><text class="t-s" x="176" y="216">few-shot prompt</text><path class="ar" d="M126 198 L84 198"/><rect class="n-ok" x="16" y="168" width="64" height="60" rx="10"/><text class="t-b" x="48" y="194" text-anchor="middle">SQL +</text><text class="t-s" x="48" y="212" text-anchor="middle">explain</text><text class="t-n" x="126" y="248">GPT-4 Turbo, 128K</text></g>
<g data-s="7"><rect class="n" x="16" y="316" width="440" height="136" rx="10"/><use href="#i-check" x="26" y="326" width="34" height="34" class="ico-ok"/><text class="t-l" x="68" y="348">Golden set from real logs</text><text class="t-s" x="28" y="380">Vanilla: whole chain end to end</text><text class="t-s" x="28" y="400">Decoupled: true intent + tables fed in, test one step</text><text class="t-n" x="28" y="420">intent ok · table overlap 0–1 · runs</text><text class="t-n" x="28" y="440">&gt;0 rows · LLM similarity to golden 0–1</text></g>
<g data-s="8"><rect class="n-ok" x="476" y="316" width="228" height="136" rx="10"/><text class="t-b" x="490" y="342">Limited release</text><text class="t-l" x="490" y="374">~300 daily users</text><text class="t-l" x="490" y="402">~78% say faster</text><text class="t-s" x="490" y="430">no accuracy figure given</text></g>
</svg>`,
    steps: [
      "An analyst asks a question in English. Uber's platform runs about 1.2 million interactive queries a month, about 36% of them from Operations.",
      "An intent agent (an LLM call) maps the question to one or more workspaces: curated sets of tables and SQL examples per business area. There are 12 system workspaces, and users can make custom ones.",
      "Vector search then looks for similar tables and SQL samples only inside the chosen workspaces, not across the whole warehouse.",
      "A table agent proposes the tables. The user clicks \"Looks Good\" or edits the list: a human check before any SQL is written.",
      "A column prune agent drops columns the question does not need. Some tables have over 200 columns and 40–60K tokens; the result is a much smaller schema.",
      "The final LLM call writes the SQL and an explanation from a few-shot prompt. The post names GPT-4 Turbo (128K tokens) as the model in use, without saying which step uses which model.",
      "Evaluation: a golden set built from real logged questions, run two ways. Vanilla tests the whole chain; decoupled feeds in the correct intent and tables so each step is tested alone.",
      "The limited release: about 300 daily active users, and about 78% said it cut their query-writing time. The post gives no accuracy, latency or cost numbers."
    ],
    cap: "QueryGPT as described in Uber's September 2024 post: three narrowing LLM steps and a human check before generation, with a golden-set evaluation that can test each step alone."
  },
  how: `<h4>Version 1: one retrieval, one prompt (hackday, May 2023)</h4>
<p>The first version was plain RAG over SQL (AI Module 4, lesson 2, with SQL in place of documents). The question was embedded, a k-nearest-neighbour search ran over schemas and example queries, and the top <b>3 tables and 7 SQL samples</b> went into a few-shot prompt together with Uber-specific instructions (such as how dates are handled). The model returned SQL and an explanation. The prototype covered 7 Tier 1 tables and 20 SQL samples. As more tables and samples were added, accuracy fell. The post names two causes: similarity search on the user's raw question returned irrelevant matches, and the schemas were too big for the context window.</p>
<h4>The production design, in the order a question flows</h4>
<ol>
<li><b>Workspaces.</b> Curated collections of tables and SQL samples per business domain. The post names Mobility (trips, drivers, documents), Ads, Core Services, Platform Engineering and IT among the 12 system workspaces; users can also create custom ones. <i>Why:</i> a workspace is a hand-made filter that shrinks the search space before any similarity search runs.</li>
<li><b>Intent agent.</b> Every question first goes to an LLM call that maps it to one or more workspaces. <i>Why:</i> classifying "this is a Mobility question" is a small, easy task for a model, and it removes most of the warehouse from consideration.</li>
<li><b>Retrieval inside the workspace.</b> Similarity search for tables and examples, now limited to the chosen workspaces. The post does not name the embedding model or the vector database.</li>
<li><b>Table agent with a human check.</b> An LLM picks the tables, and the user sees the list and either accepts it ("Looks Good") or edits it. <i>Why:</i> wrong table selection was a major source of errors, and the user usually knows which table they mean. One click is cheaper than debugging a wrong query.</li>
<li><b>Column prune agent.</b> An LLM call removes columns that are irrelevant to the question, producing what the post calls "a skinnier version of each schema". <i>Why:</i> even on GPT-4 Turbo's 128K window some requests still failed on token limits; pruning cut tokens, cost and latency.</li>
<li><b>Generation.</b> The final prompt (pruned schemas, retrieved samples, instructions) produces SQL plus an explanation, the same output format as version 1.</li>
</ol>
<h4>How Uber evaluates it</h4>
<p>The team built a golden set of question-to-SQL pairs from real logged questions, each hand-checked for intent, required tables and SQL (AI Module 5, lesson 2). It runs in two modes. <b>Vanilla</b> runs the whole chain. <b>Decoupled</b> feeds in the correct intent and tables, so a failure can be pinned on one step (AI Module 5, lesson 9). Each run records five signals:</p>
<div class="tbl"><table><thead><tr><th>Signal</th><th>Catches</th></tr></thead><tbody>
<tr><td>Intent correct?</td><td>the wrong workspace, so every later step starts from the wrong tables</td></tr>
<tr><td>Table overlap score (0–1)</td><td>missing or extra tables compared with the golden query</td></tr>
<tr><td>Does the query run?</td><td>invented tables or columns, syntax errors</td></tr>
<tr><td>Does it return more than 0 rows?</td><td>invented filter values; the post's example is filtering on <code>"Finished"</code> when the value is <code>"Completed"</code></td></tr>
<tr><td>LLM-judged similarity to the golden SQL (0–1)</td><td>queries that run but differ in logic</td></tr>
</tbody></table></div>
<p>The code below builds a tiny version of the first four signals on a sample <code>trips</code> table (made up for this lesson; the four "generated" queries are hand-written samples, one per failure mode in the post, not model output). Its real output:</p>
<div class="worked">A correct {'intent_ok': True, 'table_overlap': 1.0, 'runs': True, 'has_output': True}<br>B invented value {'intent_ok': True, 'table_overlap': 1.0, 'runs': True, 'has_output': False}<br>C invented column {'intent_ok': True, 'table_overlap': 1.0, 'runs': False, 'has_output': False, 'error': 'no such column: trip_city'}<br>D wrong workspace {'intent_ok': False, 'table_overlap': 0.0, 'runs': False, 'has_output': False, 'error': 'no such table: ad_clicks'}</div>
<p>Read row B: right intent, right table, runs fine, and still wrong. Only the "more than 0 rows" signal notices. That is why Uber records several cheap signals instead of one score.</p>
<h4>Each component and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>QueryGPT component</th><th>Technique</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Workspaces + intent agent</td><td>routing, metadata filters before search</td><td>AI Module 4, lessons 11 and 18</td></tr>
<tr><td>Retrieval of tables and SQL samples</td><td>vector search, few-shot examples</td><td>AI Module 4, lesson 7; AI Module 2, lesson 2</td></tr>
<tr><td>Table agent + "Looks Good"</td><td>human approval step</td><td>AI Module 6, lesson 7</td></tr>
<tr><td>Column prune agent</td><td>context engineering, token cost</td><td>AI Module 2, lessons 8 and 9</td></tr>
<tr><td>Chain of narrow agents</td><td>workflow of single-purpose LLM steps</td><td>AI Module 6, lessons 3 and 9</td></tr>
<tr><td>Vanilla vs decoupled evals</td><td>end-to-end vs component evals</td><td>AI Module 5, lesson 9</td></tr>
<tr><td>~5% run-to-run swings ignored</td><td>noise and significance</td><td>AI Module 5, lesson 6</td></tr>
</tbody></table></div>`,
  code: [
    { t: "Uber-style evaluation signals on a sample table (plain Python + SQLite, no model; the generated queries are hand-written samples)", lang: "Python", src: "import sqlite3, re\n\n# Sample warehouse (made up for this lesson): one trips table\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"CREATE TABLE trips (trip_id INT, city TEXT, status TEXT, fare_usd REAL, datestr TEXT)\")\ndb.executemany(\"INSERT INTO trips VALUES (?,?,?,?,?)\", [\n    (1, \"Seattle\", \"completed\", 18.5, \"2024-09-01\"), (2, \"Seattle\", \"canceled\", 0.0, \"2024-09-01\"),\n    (3, \"Austin\", \"completed\", 22.0, \"2024-09-01\"), (4, \"Seattle\", \"completed\", 31.0, \"2024-09-02\")])\n\ndef tables_in(sql):\n    return set(re.findall(r\"(?:FROM|JOIN)\\s+(\\w+)\", sql, re.I))\n\ndef score(golden, generated):\n    g, p = tables_in(golden[\"sql\"]), tables_in(generated[\"sql\"])\n    row = {\"intent_ok\": golden[\"intent\"] == generated[\"intent\"],\n           \"table_overlap\": round(len(g & p) / len(g | p), 2)}   # Jaccard; the post gives no formula\n    try:\n        rows = db.execute(generated[\"sql\"]).fetchall()\n        row[\"runs\"], row[\"has_output\"] = True, len(rows) > 0\n    except sqlite3.Error as e:\n        row[\"runs\"], row[\"has_output\"], row[\"error\"] = False, False, str(e)\n    return row\n\ngolden = {\"intent\": \"mobility\", \"sql\": \"SELECT COUNT(*) FROM trips WHERE city='Seattle' AND status='completed'\"}\nsamples = {   # hand-written sample generations, one per failure mode in the post\n    \"A correct\":         {\"intent\": \"mobility\", \"sql\": \"SELECT COUNT(*) FROM trips WHERE city='Seattle' AND status='completed'\"},\n    \"B invented value\":  {\"intent\": \"mobility\", \"sql\": \"SELECT trip_id FROM trips WHERE city='Seattle' AND status='Finished'\"},\n    \"C invented column\": {\"intent\": \"mobility\", \"sql\": \"SELECT COUNT(*) FROM trips WHERE trip_city='Seattle'\"},\n    \"D wrong workspace\": {\"intent\": \"ads\",      \"sql\": \"SELECT COUNT(*) FROM ad_clicks WHERE city='Seattle'\"},\n}\nfor name, gen in samples.items():\n    print(name, score(golden, gen))" }
  ],
  deep: `<h4>What broke and what they changed</h4>
<div class="tbl"><table><thead><tr><th>Problem the post reports</th><th>Change</th></tr></thead><tbody>
<tr><td>Similarity search on the raw question found irrelevant tables as the corpus grew</td><td>Workspaces plus an intent agent narrow the search first</td></tr>
<tr><td>The model picked wrong tables</td><td>Table agent, and the user confirms or edits the list</td></tr>
<tr><td>Single schemas of 40–60K tokens overflowed 32K models and still caused failures at 128K</td><td>Column prune agent</td></tr>
<tr><td>One big prompt doing everything</td><td>Several small, single-purpose LLM calls; the post's main learning is that LLMs do best on narrow tasks</td></tr>
<tr><td>Hallucinated tables and columns</td><td><b>Not solved.</b> The team was trying prompt changes, a chat-style back-and-forth with the user, and a planned validation agent</td></tr>
<tr><td>Short or vague questions</td><td>A planned "prompt enhancer" to expand them before the chain runs</td></tr>
</tbody></table></div>
<h4>Trade-offs in this design</h4>
<ul>
<li><b>More LLM calls per question.</b> Intent, table selection, pruning and generation are four calls where version 1 had one. Each one is easier, but latency and cost add up. The post says pruning reduced cost and latency overall; it gives no numbers.</li>
<li><b>The human check is a speed bump on purpose.</b> "Looks Good" adds a click for every question, in exchange for fewer wrong-table queries. It works because the users are analysts who recognise their tables. A tool for people who do not know the tables could not lean on that.</li>
<li><b>Workspaces are curated by hand.</b> Someone has to decide which tables and examples belong to Mobility. That is ongoing work, and a question that spans two domains needs the intent agent to pick both.</li>
<li><b>Pruning can remove what the query needed.</b> If the prune agent drops a partition column, the query may run slowly or wrongly. The post mentions a golden question that keeps failing because the query lacks a partition filter, while the LLM similarity score rates it as close to the golden SQL. A similarity score alone would have hidden that.</li>
<li><b>Evaluation limits.</b> The post lists them: model output varies between identical runs (so about 5% changes are treated as noise), the golden set cannot cover every business question, and one question can have several correct queries.</li>
</ul>
<h4>What the post does not say</h4>
<ul>
<li>Which model each agent uses (only GPT-4 Turbo 1106 with 128K tokens is named), the embedding model and the vector database.</li>
<li>Any accuracy number: no intent accuracy, table overlap or execution figures, only the metric definitions.</li>
<li>Latency, cost per question, or how much pruning shrank prompts in tokens.</li>
<li>How queries are executed and secured: whether QueryGPT runs the SQL, with whose permissions, and how table access control is applied. (AI Module 4, lesson 18 and AI Module 8, lesson 8 cover what you would need.)</li>
<li>The size of the golden set.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Pick one domain (say procurement: <code>purchase_orders</code>, <code>invoices</code>, <code>suppliers</code>) as your only "workspace". Write a one-line description per table and an allowed-values comment for every coded column (status, currency).</li>
<li>Collect 20–30 real questions with hand-written SQL as the golden set, and 10 of them as few-shot examples (kept out of the test set).</li>
<li>Chain: table selection (LLM returns table names from the catalogue as JSON, AI Module 2, lesson 5) → show the user the tables → column pruning (LLM returns the needed columns, always keep keys, dates and partition columns) → generation.</li>
<li>Run the SQL on a read-only connection with the four safety layers from AI Module 4, lesson 18.</li>
<li>Score vanilla and decoupled runs with the signals from the code above plus result comparison against the golden SQL, three times per change, and treat small swings as noise.</li>
</ol>`,
  prod: `<ul>
<li><b>Narrow the context before you generate.</b> Routing (workspace), retrieval, table choice, column pruning: each step removes noise and tokens. A model shown 3 relevant tables beats a bigger model shown 300.</li>
<li><b>Use the user as a checker where they are the expert.</b> Confirming tables costs one click and stops the most damaging error early. Put the human check before the expensive or risky step, not after it.</li>
<li><b>Keep LLM steps single-purpose.</b> Small steps are easier to prompt, test and swap, and decoupled evaluation tells you which one regressed.</li>
<li><b>Record several cheap signals per eval run.</b> "Runs" and "returns rows" are free and catch failures a similarity score misses, like the invented <code>"Finished"</code> filter value.</li>
<li><b>Expect hallucinated columns and plan a validator.</b> Uber had not solved it; LinkedIn's validator and self-correction loop (next lesson) is one answer.</li>
<li><b>Source-to-pay mapping.</b> Spend analytics is the same problem: "What did we spend with our top 10 suppliers in Q3, by category?" over PO, invoice, supplier and cost-centre tables. Workspaces map to Procurement, AP and Treasury; the table check catches "invoices vs invoice_lines"; allowed-value comments stop <code>status = 'Paid'</code> when the value is <code>'SETTLED'</code>; and finance data needs per-user access control that the post does not describe.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "Uber's QueryGPT turns English into SQL over a warehouse that serves about 1.2 million interactive queries a month, over a third of them from Operations. The first hackday version was plain RAG: embed the question, pull 3 tables and 7 example queries, one prompt. It degraded as tables were added, because similarity on the raw question found the wrong tables and single schemas ran to 40 to 60 thousand tokens. After more than 20 iterations it became a chain of narrow steps: an intent agent picks one of 12 curated workspaces, retrieval runs only inside it, a table agent proposes tables that the user confirms with one click, a column prune agent shrinks the schema, and only then does the model write SQL. They evaluate on a golden set from real logs in two modes, end to end and per component, tracking intent accuracy, table overlap, whether the query runs and whether it returns rows. In a limited release it had about 300 daily users and about 78% said it saved time. What I would add: they reported no accuracy numbers and hallucinated columns were still open, so I would put a validator after generation."</div>
<p><b>Next:</b> LinkedIn faced the same problem with millions of tables and attacked the parts QueryGPT left open: metadata quality, LLM re-rankers, and a validator with a self-correction loop. Lesson 6 follows their SQL Bot.</p>`,
  quiz: [
    { q: "Why did QueryGPT's first version get worse as Uber onboarded more tables?", o: ["GPT-4 got slower", "Similarity search on the raw question found irrelevant tables, and big schemas overflowed the context window", "Users stopped confirming tables", "The golden set was too small"], a: 1, why: "The post names both: raw-question similarity search stopped returning relevant matches, and schemas of 40–60K tokens did not fit 32K-context models." },
    { q: "What does the intent agent decide?", o: ["Which columns to drop", "Which workspaces (business domains) the question belongs to, so retrieval only searches there", "Whether the SQL is safe to run", "Which LLM to call"], a: 1, why: "It maps the question to one or more of the 12 system workspaces or a custom one, shrinking the search space before similarity search." },
    { q: "A generated query filters on status = 'Finished' but the data uses 'Completed'. Which of Uber's signals catches it?", o: ["Intent accuracy", "Table overlap score", "Does the query run?", "Does the query return more than 0 rows?"], a: 3, why: "The query has the right table and runs without error; only the 'returns rows' check notices the empty result. The post uses exactly this example." },
    { q: "What is the 'decoupled' evaluation mode for?", o: ["Running evals without a database", "Feeding the correct intent and tables into the chain so one component can be tested in isolation", "Testing on a different model", "Evaluating only latency"], a: 1, why: "Vanilla runs end to end; decoupled supplies the true upstream outputs, so a failure can be traced to one step." },
    { q: "Which of these figures does the QueryGPT post actually report?", o: ["85% execution accuracy", "About 300 daily active users and about 78% saying it cut query-writing time", "Median latency of 4 seconds", "Cost per query of a few cents"], a: 1, why: "The post gives adoption and a user-reported time saving for a limited release. It gives no accuracy, latency or cost numbers." }
  ]
},
{
  t: "LinkedIn: SQL Bot, practical text-to-SQL for analytics",
  zero: `<p>LinkedIn's data teams kept answering the same questions from colleagues: which table has this, how do I join that, why does my query fail. LinkedIn's engineering blog (December 2024, "Practical text-to-SQL for data analytics", Albert Chen and 17 co-authors) describes <b>SQL Bot</b>, the assistant they built inside DARWIN, their internal notebook platform for data work. The post says hundreds of employees across LinkedIn's business lines use it.</p>
<p>The post lists why this is harder than the textbook version:</p>
<ul>
<li><b>Millions of tables</b> in the warehouse, many with missing or incomplete descriptions.</li>
<li><b>The same words mean different things.</b> The post's example: "average CTR yesterday" means something different to the email, ads and search teams.</li>
<li><b>Tables are deprecated and replaced</b>, so the right table changes over time.</li>
<li><b>Every dataset has its own access control list.</b></li>
<li><b>Many settings interact</b> (how many tables to retrieve, which metadata to show, prompts), so they needed a benchmark to tune anything.</li>
</ul>
<p>The results the post reports:</p>
<div class="tbl"><table><thead><tr><th>Result</th><th>What it measures</th></tr></thead><tbody>
<tr><td>~95% rated it "Passes" or better; ~40% "Very Good" or "Excellent"</td><td>users' ratings of query accuracy in a recent survey (sample size and date not given)</td></tr>
<tr><td>5–10x</td><td>increase in adoption after moving from a standalone prototype into DARWIN</td></tr>
<tr><td>~80% of sessions</td><td>share that start from the "Fix with AI" button shown when a query fails</td></tr>
<tr><td>130+ questions, 10 product areas</td><td>size of the expert-written benchmark</td></tr>
<tr><td>over a year</td><td>how long the team had been building it</td></tr>
</tbody></table></div>
<p>Lesson 5 showed Uber narrowing the warehouse with workspaces and a human click. LinkedIn narrows it with metadata, personalisation and LLM re-rankers, then adds the piece Uber had planned but not built: a validator with a self-correction loop. This lesson follows a question through SQL Bot, runs a small validator, and looks at how they benchmark when many questions have more than one right answer.</p>
<div class="callout key">The big lesson: most of the work was not prompting. It was <b>metadata</b> (certified table descriptions, deprecation flags, popularity), <b>ranking</b> (embedding search, then two LLM re-rankers), <b>checking</b> (validators and self-correction) and <b>placing the tool where people already work</b>.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 480" role="img" aria-label="LinkedIn SQL Bot: intent routing, candidate tables, knowledge graph, embedding retrieval and LLM re-rankers, planner, validators with self-correction, DARWIN UI and benchmark">
<g data-s="1"><use href="#i-person" x="16" y="18" width="44" height="44" class="ico"/><text class="t-l" x="38" y="82" text-anchor="middle">Analyst</text><text class="t-s" x="38" y="98" text-anchor="middle">in DARWIN</text><path class="ar" d="M66 40 L152 40"/><path class="n-ai" d="M190 14 L224 40 L190 66 L156 40 Z"/><text class="t-b" x="190" y="86" text-anchor="middle">Intent</text><path class="ar" d="M224 40 L480 40 L480 128"/><text class="t-n" x="250" y="30">write SQL</text><text class="t-s" x="500" y="24">other intents answered directly:</text><text class="t-s" x="500" y="44">find tables · dataset Q&amp;A</text><text class="t-s" x="500" y="64">reference queries · syntax help</text></g>
<g data-s="2"><rect class="n" x="16" y="132" width="160" height="58" rx="10"/><use href="#i-stack" x="24" y="144" width="34" height="34" class="ico"/><text class="t-l" x="64" y="158">Millions</text><text class="t-s" x="64" y="178">of tables</text><path class="ar" d="M176 161 L214 161"/><rect class="n" x="218" y="132" width="170" height="58" rx="10"/><use href="#i-db" x="226" y="144" width="34" height="34" class="ico"/><text class="t-l" x="266" y="158">Vector store</text><text class="t-s" x="266" y="178">certified + AI notes</text><text class="t-n" x="218" y="210">few thousand popular</text><text class="t-n" x="16" y="210">− deprecated</text></g>
<g data-s="3"><rect class="n" x="16" y="250" width="196" height="64" rx="10"/><use href="#i-gear" x="24" y="264" width="34" height="34" class="ico"/><text class="t-l" x="64" y="276">Knowledge</text><text class="t-s" x="64" y="296">graph + your defaults</text><text class="t-n" x="16" y="334">users·clusters·tables·fields</text><text class="t-n" x="16" y="352">top-K values · common joins</text></g>
<g data-s="4"><path class="ar" d="M388 161 L418 161"/><rect class="n-ai" x="422" y="132" width="116" height="58" rx="10"/><use href="#i-search" x="430" y="144" width="32" height="32" class="ico-ai"/><text class="t-l" x="468" y="168">EBR</text><text class="t-n" x="422" y="210">top 20 tables</text><path class="ar" d="M538 161 L568 161"/><rect class="n-ai" x="572" y="132" width="132" height="58" rx="10"/><use href="#i-llm" x="578" y="144" width="32" height="32" class="ico-ai"/><text class="t-l" x="614" y="158">LLM</text><text class="t-s" x="614" y="178">re-rankers</text><text class="t-n" x="572" y="210">7 tables → fields</text></g>
<g data-s="5"><path class="ar" d="M660 220 L660 232 L322 232 L322 246"/><rect class="n" x="242" y="250" width="160" height="64" rx="10"/><use href="#i-llm" x="250" y="264" width="34" height="34" class="ico"/><text class="t-l" x="290" y="276">Planner</text><text class="t-s" x="290" y="296">step by step</text><text class="t-n" x="242" y="334">minimise steps</text><path class="ar-d" d="M212 282 L238 282"/></g>
<g data-s="6"><path class="ar" d="M402 282 L432 282"/><rect class="n-ai" x="436" y="250" width="146" height="64" rx="10"/><use href="#i-check" x="442" y="264" width="32" height="32" class="ico-ai"/><text class="t-b" x="480" y="276">Validate</text><text class="t-s" x="480" y="296">exists? EXPLAIN</text><path class="ar-w" d="M582 270 L612 270"/><rect class="n-warn" x="616" y="250" width="88" height="64" rx="10"/><text class="t-b" x="660" y="276" text-anchor="middle">Self-</text><text class="t-b" x="660" y="296" text-anchor="middle">correct</text><path class="ar-d" d="M616 300 L586 300"/><text class="t-n" x="520" y="334">errors → fix → retry</text></g>
<g data-s="7"><rect class="n-ok" x="16" y="380" width="330" height="88" rx="10"/><use href="#i-person" x="26" y="392" width="36" height="36" class="ico-ok"/><text class="t-l" x="72" y="406">In the notebook</text><text class="t-n" x="72" y="430">"Fix with AI": ~80% of sessions</text><text class="t-n" x="72" y="452">5–10x adoption vs standalone</text></g>
<g data-s="8"><rect class="n" x="366" y="380" width="338" height="88" rx="10"/><text class="t-l" x="380" y="406">Benchmark: 130+ Qs, 10 areas</text><text class="t-n" x="380" y="430">~60% have &gt;1 accepted answer</text><text class="t-n" x="380" y="452">LLM judge within 1 pt of humans: 75%</text></g>
</svg>`,
    steps: [
      "A question arrives from a DARWIN notebook. An intent classifier decides what kind of help it needs: only real query requests go down the SQL path; table search, dataset questions, reference queries and syntax help are answered directly.",
      "Offline, millions of tables are cut to a few thousand popular ones and loaded into a vector store, with expert-certified or AI-written descriptions. Tables flagged as deprecated in DataHub are removed automatically.",
      "A knowledge graph links users, dataset clusters, tables and fields, with top-K values, partition keys and common joins. Each user gets default datasets from the org chart and their access history, which they can change.",
      "Embedding-based retrieval (EBR) returns the top 20 tables. An LLM re-ranker keeps 7, and a second LLM re-ranker picks the fields.",
      "A planner agent breaks the question into steps and writes the query one step at a time. It is told to use as few steps as possible.",
      "Validators check that every table and field exists and run EXPLAIN for syntax. Errors go to a self-correction agent, which can fetch more tables or fields and rewrite the query.",
      "It lives inside the notebook. The \"Fix with AI\" button on failed queries starts about 80% of sessions, and moving into DARWIN raised adoption 5–10x over the standalone prototype.",
      "Quality is tracked on 130+ expert questions across 10 product areas. About 60% have more than one accepted answer, and an LLM judge agrees with humans within 1 point 75% of the time."
    ],
    cap: "SQL Bot as described in LinkedIn's December 2024 post: metadata and personalisation narrow millions of tables, two LLM re-rankers pick tables and fields, and a validator loop checks the query before the user sees it."
  },
  how: `<h4>1. Route by intent first</h4>
<p>The first prototype answered every question with a SQL query. Users also wanted to find tables, ask about a dataset, see reference queries or ask syntax questions. So the first step is now an intent classifier that sends each request to the right handler, and open-ended follow-ups go to an agent (AI Module 4, lesson 18 built a two-way version of this router). The system is a multi-agent setup on LangChain and LangGraph (AI Module 6, lesson 9).</p>
<h4>2. Decide which tables can be found at all (offline)</h4>
<ul>
<li><b>Popularity filter.</b> Tables are filtered by how often they are accessed, cutting millions to a few thousand. Popular tables are added to the vector store automatically.</li>
<li><b>Deprecation.</b> Tables marked deprecated in DataHub (LinkedIn's metadata catalogue) are removed automatically, so the bot does not recommend dead tables.</li>
<li><b>Descriptions.</b> Domain experts certified descriptions for hundreds of key tables (table description required, field descriptions optional). AI-generated notes built from existing documentation and Slack discussions fill gaps. Without descriptions, embedding search has little to match on.</li>
</ul>
<h4>3. Personalise and add a knowledge graph</h4>
<p>To handle "CTR means different things to different teams", each user gets <b>default datasets</b>. They are inferred from the user's place in the org chart and from <b>Independent Component Analysis (ICA)</b> on dataset-access history: a statistics method that splits a big usage matrix into independent groups, here groups of datasets that tend to be used together for one business purpose. Users can override the defaults or define their own product-area datasets.</p>
<p>The <b>knowledge graph</b> has users, table clusters, tables and fields as nodes. It pulls in schemas, field descriptions, top-K values, partition keys and metric/dimension labels from DataHub; popularity and common joins from query logs; user-supplied domain knowledge; and example queries from wikis and certified DARWIN notebooks (AI Module 4, lesson 16 covers graph-backed retrieval).</p>
<h4>4. Retrieve, then re-rank twice with an LLM</h4>
<p>Embedding-based retrieval returns the <b>top 20</b> tables. An LLM re-ranker reads them with their metadata and keeps <b>7</b> for query writing. A second re-ranker picks the fields from those tables, ordered by how often they were accessed recently; it sees full schemas, field descriptions and top-K values (AI Module 4, lesson 9 is the reranking lesson). The post's benchmark chart shows table recall rising as re-rankers, descriptions and example queries were added; the text gives no recall numbers.</p>
<h4>5. Plan, write, validate, self-correct</h4>
<p>A planner agent splits the question into steps and solves them one at a time, keeping intermediate results in its state. Early on it wrote overly complicated queries for simple questions, so it is now told to minimise the number of steps. Then the validators run: do the tables and fields exist, and does <code>EXPLAIN</code> accept the query? <code>EXPLAIN</code> asks the database to plan the query without running it, so syntax errors and bad references surface at almost no cost. Errors go to a self-correction agent, which can retrieve more tables or fields and rewrite the query (AI Module 4, lesson 17 is corrective retrieval).</p>
<p>The code below is a tiny validator and correction loop on a made-up two-table catalogue in SQLite. The "fixes" come from a scripted stand-in for the correction agent (sample data, no model). Its real output:</p>
<div class="worked">attempt 1: unknown table email_send; known: ['ads_events', 'email_sends']<br>attempt 2: unknown field click<br>attempt 3: OK<br>final: SELECT SUM(clicks) * 1.0 / SUM(sends) FROM email_sends WHERE send_date = '2024-12-08'</div>
<p>Notice what the validator gives the fixer: not just "failed" but <i>which</i> name is wrong and what exists. That is the difference between a retry that repeats the mistake (as Qwen did in AI Module 4, lesson 18) and one that can fix it.</p>
<h4>6. The user interface</h4>
<p>SQL Bot sits in a DARWIN sidebar with chat history, in-product feedback, quick-reply suggestions and an optional guided mode that stops at each step. Table cards show certification, popularity, access frequency, commonly joined tables and a DataHub link; query cards show an explanation and the validation results. Users can write custom instructions that apply to table selection, field selection and query writing, and can certify notebooks to have them indexed as examples. If a user lacks access to a table but belongs to a group that has it, the bot gives code that uses the group's credentials.</p>
<h4>Each component and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>SQL Bot component</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Intent classifier</td><td>AI Module 4, lesson 18 (routing)</td></tr>
<tr><td>Popularity filter, deprecation, certified descriptions</td><td>AI Module 4, lessons 11 and 15</td></tr>
<tr><td>Embedding retrieval, top 20</td><td>AI Module 4, lesson 7</td></tr>
<tr><td>LLM re-rankers (7 tables, then fields)</td><td>AI Module 4, lesson 9</td></tr>
<tr><td>Knowledge graph</td><td>AI Module 4, lesson 16</td></tr>
<tr><td>Planner agent</td><td>AI Module 6, lesson 4</td></tr>
<tr><td>Validators + self-correction</td><td>AI Module 4, lesson 17; AI Module 8, lesson 7</td></tr>
<tr><td>Dataset access control</td><td>AI Module 8, lesson 8</td></tr>
<tr><td>Benchmark + LLM judge</td><td>AI Module 5, lessons 2 and 5</td></tr>
</tbody></table></div>`,
  code: [
    { t: "Validate, then self-correct: table/field checks plus EXPLAIN on a sample SQLite catalogue (the fixes are scripted sample data, not a model)", lang: "Python", src: "import sqlite3, re\n\n# Sample catalog (made up): two tables a re-ranker might have picked\ndb = sqlite3.connect(\":memory:\")\ndb.executescript(\"\"\"\nCREATE TABLE email_sends (send_date TEXT, campaign_id INT, sends INT, clicks INT);\nCREATE TABLE ads_events  (event_date TEXT, ad_id INT, impressions INT, clicks INT);\"\"\")\nCATALOG = {t: {r[1] for r in db.execute(f\"PRAGMA table_info({t})\")}\n           for (t,) in db.execute(\"SELECT name FROM sqlite_master WHERE type='table'\")}\n\ndef validate(sql):\n    \"\"\"1) tables and fields exist  2) EXPLAIN compiles the query without running it.\"\"\"\n    for t in re.findall(r\"(?:FROM|JOIN)\\s+(\\w+)\", sql, re.I):\n        if t not in CATALOG:\n            return f\"unknown table {t}; known: {sorted(CATALOG)}\"\n    for col in re.findall(r\"\\b(\\w+)\\s*\\)\", sql):          # crude: names inside SUM(...), COUNT(...)\n        if col != \"*\" and not any(col in cols for cols in CATALOG.values()):\n            return f\"unknown field {col}\"\n    try:\n        db.execute(\"EXPLAIN \" + sql)\n    except sqlite3.Error as e:\n        return f\"EXPLAIN failed: {e}\"\n    return None\n\n# Scripted stand-in for the self-correction agent (no model): each reply is what an LLM\n# might write after reading the error. Sample data, not a real model's output.\nSCRIPTED_FIXES = iter([\n    \"SELECT SUM(click) * 1.0 / SUM(sends) FROM email_sends WHERE send_date = '2024-12-08'\",\n    \"SELECT SUM(clicks) * 1.0 / SUM(sends) FROM email_sends WHERE send_date = '2024-12-08'\",\n])\nsql = \"SELECT SUM(click) * 1.0 / SUM(sends) FROM email_send WHERE send_date = '2024-12-08'\"\nfor attempt in range(1, 4):\n    error = validate(sql)\n    print(f\"attempt {attempt}: {'OK' if not error else error}\")\n    if not error:\n        break\n    sql = next(SCRIPTED_FIXES)          # real system: LLM call with (question, sql, error, more schema)\nprint(\"final:\", sql)" }
  ],
  deep: `<h4>What changed along the way</h4>
<div class="tbl"><table><thead><tr><th>What they saw</th><th>What they changed</th></tr></thead><tbody>
<tr><td>The prototype always returned SQL; users also wanted to find tables and ask about data</td><td>Intent classification and separate handlers</td></tr>
<tr><td>The planner over-engineered simple questions</td><td>Instruction to minimise steps; the post says this kept simple queries short without hurting complex ones</td></tr>
<tr><td>Many tables had no useful description</td><td>Expert-certified descriptions for hundreds of key tables, plus AI notes from docs and Slack</td></tr>
<tr><td>Tables get deprecated and replaced</td><td>DataHub deprecation flags remove them from the vector store</td></tr>
<tr><td>The first version was a standalone app</td><td>Embedded in DARWIN: 5–10x adoption over that prototype</td></tr>
<tr><td>Benchmark recall looked worse than reality</td><td>About 60% of questions now have several accepted answers; without them, recall was understated by 10–15%</td></tr>
</tbody></table></div>
<h4>How they benchmark</h4>
<p>Experts from 10 product areas wrote 130+ questions with ground-truth answers, and experts review the accepted answers every 3 months. Cheap metrics are table and field recall, hallucination rate (names that do not exist), syntax correctness and latency. Query accuracy is scored by a mix of people and an LLM judge that grades tables, columns, joins, filters and aggregations, plus efficiency and complexity, <b>without running the queries</b>. The judge agrees with human scores within 1 point about 75% of the time, and the team found that bigger gaps often meant a correct answer was missing from the benchmark (AI Module 5, lesson 5 shows how to calibrate a judge this way).</p>
<h4>Uber QueryGPT vs LinkedIn SQL Bot</h4>
<div class="tbl"><table><thead><tr><th></th><th>Uber QueryGPT (lesson 5)</th><th>LinkedIn SQL Bot</th></tr></thead><tbody>
<tr><td>Narrowing the warehouse</td><td>12 curated workspaces + intent agent</td><td>Popularity filter, personal default datasets, knowledge graph</td></tr>
<tr><td>Choosing tables</td><td>Table agent, then the user confirms</td><td>EBR top 20 → LLM re-ranker keeps 7 → field re-ranker</td></tr>
<tr><td>Fitting the context</td><td>Column prune agent</td><td>Field re-ranker</td></tr>
<tr><td>Checking the SQL</td><td>Validation agent planned, not built</td><td>Existence checks + EXPLAIN + self-correction agent</td></tr>
<tr><td>Evaluation</td><td>Execution signals (runs, returns rows) + LLM similarity</td><td>Recall metrics + human and LLM judge, no execution</td></tr>
<tr><td>Reported results</td><td>~300 daily users; ~78% say faster</td><td>~95% rate accuracy "Passes"+; 5–10x adoption; ~80% via Fix with AI</td></tr>
</tbody></table></div>
<h4>Trade-offs</h4>
<ul>
<li><b>Judging without executing.</b> A judge can grade logic on questions where running the query would be slow or touch restricted data, but it can miss a query that looks right and returns nothing. Uber's "returns rows" signal catches exactly that. A strong set-up uses both.</li>
<li><b>LLM re-rankers cost calls.</b> Two extra LLM calls per question buy recall; the post gives no latency figures, and it lists faster responses as future work.</li>
<li><b>Metadata needs owners.</b> Certified descriptions and quarterly benchmark reviews are human work. The post's future plans include "area champions" to curate context per domain.</li>
<li><b>Popularity filtering hides the long tail.</b> A rarely used but correct table will not be found unless someone certifies it or adds it to their datasets.</li>
</ul>
<h4>What the post does not say</h4>
<ul>
<li>Which LLMs or embedding models are used for any step.</li>
<li>Any recall, hallucination-rate or syntax-correctness numbers (the recall chart has no figures in the text), and any latency or cost figures.</li>
<li>How many users answered the survey, or when it ran.</li>
<li>How partition keys are used during query writing, and how the validators catch logic errors that pass <code>EXPLAIN</code>.</li>
<li>Whether the bot ever executes queries itself, or only hands SQL to the user to run in the notebook.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Make a catalogue file: every table with a one-line description, owner, a "certified" flag, a "deprecated" flag, and the top 5 values of each coded column. Exclude deprecated tables from the index.</li>
<li>Embed table descriptions; retrieve top 20; ask an LLM to return the best 5–7 table names as JSON, then a second call for the columns.</li>
<li>Generate SQL; validate names against the catalogue and run <code>EXPLAIN</code>; on error, send the exact error plus the relevant schema back, at most 2 retries (the code above).</li>
<li>Add a "Fix with AI" entry point where your users already see failed queries, before building a chat page.</li>
<li>Benchmark 30 questions with all accepted answers listed, recall@k for tables, and a judge you have compared with your own scores.</li>
</ol>`,
  prod: `<ul>
<li><b>Fix metadata before prompts.</b> Descriptions, example queries and re-rankers each raised table recall in LinkedIn's benchmark, and deprecation flags keep dead tables out. A model cannot pick a table nobody described.</li>
<li><b>Re-rank with an LLM after cheap retrieval.</b> Embeddings for top 20, an LLM for the final 7: recall from the first stage, precision from the second.</li>
<li><b>Validate with real errors and feed them back.</b> Existence checks and <code>EXPLAIN</code> are cheap and give the fixer something specific to fix.</li>
<li><b>Route by intent.</b> Not every question wants SQL. Answer "which table has supplier spend?" with a table card, not a query.</li>
<li><b>Ship into the existing workflow.</b> The biggest jumps in the post are product ones: 5–10x adoption from moving into the notebook, and ~80% of sessions from one button on failed queries.</li>
<li><b>Benchmark with multiple accepted answers</b> and recalibrate the judge against people; otherwise you under-report quality (here by 10–15% on recall).</li>
<li><b>Source-to-pay mapping.</b> Procurement analysts face the same issues: ambiguous terms ("spend" can mean PO value, invoiced or paid), replaced tables after an ERP migration, and supplier and payment data with strict access rules. Personal default datasets per business unit, certified descriptions for the core PO, invoice and payment tables, and a "Fix with AI" button in the BI tool map one to one.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "LinkedIn's SQL Bot writes SQL inside DARWIN, their notebook platform, over a warehouse with millions of tables. They narrow first: a popularity filter cuts it to a few thousand tables in a vector store, deprecated tables are dropped using DataHub flags, and experts certified descriptions for hundreds of key tables. Each user gets default datasets from the org chart and access history, and a knowledge graph adds top values, partition keys and common joins. Embedding retrieval returns 20 tables, an LLM re-ranker keeps 7, a second picks fields, a planner writes the query step by step, and validators check names and run EXPLAIN, sending errors to a self-correction agent. An intent classifier sends non-SQL questions elsewhere. They benchmark on over 130 expert questions; about 60% have more than one accepted answer, and an LLM judge agrees with humans within a point 75% of the time, so it flags cases for review. About 95% of surveyed users rated accuracy as passing. The product lessons were the biggest: moving into the notebook gave 5 to 10 times the adoption, and a Fix with AI button on failed queries drives about 80% of sessions."</div>
<p><b>Next:</b> text-to-SQL answers questions over tables. Many enterprise questions live in policy documents instead, where tables inside PDFs are the problem. Lesson 7 follows Uber's Genie team rebuilding a document RAG pipeline with agents and an LLM judge.</p>`,
  quiz: [
    { q: "LinkedIn's embedding retrieval returns 20 tables. What happens next?", o: ["All 20 go into the prompt", "An LLM re-ranker keeps 7, then a second LLM re-ranker selects fields", "The user picks one", "BM25 re-scores them"], a: 1, why: "Cheap retrieval for recall, then two LLM re-rankers for precision: 7 tables for query writing, then the fields within them." },
    { q: "Why did LinkedIn add an intent classifier in front of SQL generation?", o: ["To reduce cost", "The first prototype answered everything with SQL, but users also wanted table discovery, dataset Q&A, reference queries and syntax help", "To block unsafe queries", "To pick the model size"], a: 1, why: "The post describes users asking for many kinds of help; routing sends each request to the right handler." },
    { q: "What do SQL Bot's validators check before self-correction?", o: ["Query results against the benchmark", "That tables and fields exist, and that EXPLAIN accepts the query", "That the query runs under 1 second", "That an LLM judge scores it above 4"], a: 1, why: "Existence checks and EXPLAIN catch invented names and syntax errors cheaply; the errors are passed to the self-correction agent." },
    { q: "About 60% of benchmark questions have more than one accepted answer. What happened before they were added?", o: ["Latency was overstated", "Recall was understated by 10–15%", "The LLM judge refused to score", "Nothing changed"], a: 1, why: "Correct alternatives were being counted as misses, so recall looked 10–15% worse than it was." },
    { q: "Which change does the post credit with a 5–10x adoption increase?", o: ["Switching to a larger LLM", "Adding the knowledge graph", "Moving SQL Bot from a standalone app into DARWIN, where people already work", "Adding a second re-ranker"], a: 2, why: "Integration into the existing notebook platform drove adoption; 'Fix with AI' on failed queries then accounted for about 80% of sessions." }
  ]
},
{
  t: "Uber: Genie's enhanced agentic RAG for policy questions",
  zero: `<p>Genie is Uber's on-call copilot in Slack: engineers ask a question in a help channel and Genie answers with citations from internal documents. Uber's engineering blog (May 2025, "Enhanced Agentic-RAG: What If Chatbots Could Deliver Near-Human Precision?") says it supports thousands of queries across multiple help channels. For one domain, engineering security and privacy policy, its answers were often incomplete or wrong. A wrong answer there is not a small thing: an engineer may follow it and keep data longer than allowed or share it with the wrong party.</p>
<p>What the team had to work with, as the post describes it:</p>
<ul>
<li><b>40+ policy documents</b>, originally PDFs, full of tables (for example rules that differ by data class, persona and geography).</li>
<li><b>100+ golden questions</b> with answers written by subject-matter experts (SMEs).</li>
<li>Policy passages that differ only in small details, inside one document and across documents, so plain semantic search kept pulling the wrong passage.</li>
<li>SME review of each experiment, which took weeks.</li>
</ul>
<p>They rebuilt the pipeline and called it <b>EAg-RAG</b> (Enhanced Agentic RAG). The results, compared with the previous traditional RAG pipeline:</p>
<div class="tbl"><table><thead><tr><th>Result</th><th>What it measures</th></tr></thead><tbody>
<tr><td>27% relative increase</td><td>share of answers judged acceptable</td></tr>
<tr><td>60% relative reduction</td><td>share of answers giving incorrect advice</td></tr>
<tr><td>weeks → minutes</td><td>time to evaluate one experiment, after an LLM judge replaced manual SME review</td></tr>
</tbody></table></div>
<p>Both quality figures are <b>relative</b>: the post gives no absolute percentages, so the 27% could mean, for example, 50% rising to 63.5% acceptable, or 70% rising to 89%. Keep that in mind when you quote it.</p>
<p>AI Module 4 built each piece of this on small examples: loading tables (lesson 3), structure-aware chunking (lesson 5), chunk enrichment (lesson 6), hybrid search (lesson 8), query rewriting (lesson 10) and agentic RAG (lesson 17). This lesson shows how one team put them together, which change came first (fixing the documents), and why the LLM judge mattered as much as the pipeline.</p>
<div class="callout key">The big lesson: the first fix was not a smarter model or a better prompt. It was <b>getting the tables out of the documents intact</b>. Then small LLM steps before and after retrieval, and an LLM judge that made each experiment take minutes.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 490" role="img" aria-label="Genie EAg-RAG: offline document loading, table conversion, enrichment and stores; online query optimizer, source identifier, hybrid retrieval, post-processor, answer, and LLM-judge evaluation">
<text class="t-s" x="16" y="16">OFFLINE</text><text class="t-s" x="16" y="222">ONLINE</text>
<g data-s="1"><use href="#i-doc" x="16" y="34" width="44" height="44" class="ico"/><text class="t-b" x="38" y="98" text-anchor="middle">40+ docs</text><path class="ar" d="M66 56 L106 56"/><rect class="n-ai" x="110" y="28" width="164" height="58" rx="10"/><use href="#i-gear" x="118" y="40" width="32" height="32" class="ico-ai"/><text class="t-l" x="156" y="54">Google Docs</text><text class="t-s" x="156" y="74">custom loader</text><use href="#i-cross" x="112" y="94" width="22" height="22" class="ico-warn"/><text class="t-s" x="138" y="110">PDF loaders broke tables</text></g>
<g data-s="2"><path class="ar" d="M274 56 L304 56"/><rect class="n" x="308" y="28" width="164" height="58" rx="10"/><use href="#i-llm" x="316" y="40" width="32" height="32" class="ico"/><text class="t-l" x="354" y="54">Tables → MD</text><text class="t-s" x="354" y="74">table-aware chunks</text></g>
<g data-s="3"><path class="ar" d="M472 56 L502 56"/><rect class="n" x="506" y="28" width="198" height="58" rx="10"/><use href="#i-stack" x="514" y="40" width="32" height="32" class="ico"/><text class="t-l" x="552" y="54">Enrich chunks</text><text class="t-s" x="552" y="74">summary · FAQs · keywords</text><path class="ar" d="M600 86 L600 128"/><path class="ar" d="M540 86 L540 104 L365 104 L365 128"/><rect class="n" x="290" y="132" width="150" height="50" rx="10"/><use href="#i-db" x="298" y="140" width="32" height="32" class="ico"/><text class="t-b" x="336" y="154">Feature store</text><text class="t-s" x="336" y="172">doc list · FAQs</text><rect class="n" x="480" y="132" width="160" height="50" rx="10"/><use href="#i-db" x="488" y="140" width="32" height="32" class="ico"/><text class="t-b" x="526" y="154">Vector store</text><text class="t-s" x="526" y="172">chunk embeddings</text></g>
<g data-s="4"><use href="#i-person" x="16" y="240" width="40" height="40" class="ico"/><text class="t-b" x="36" y="298" text-anchor="middle">Slack</text><path class="ar" d="M60 262 L94 262"/><rect class="n-ai" x="98" y="236" width="160" height="56" rx="10"/><use href="#i-llm" x="104" y="248" width="30" height="30" class="ico-ai"/><text class="t-b" x="140" y="260">Query optimizer</text><text class="t-s" x="140" y="280">rewrite · split</text></g>
<g data-s="5"><path class="ar" d="M258 264 L286 264"/><rect class="n-ai" x="290" y="236" width="150" height="56" rx="10"/><use href="#i-llm" x="296" y="248" width="30" height="30" class="ico-ai"/><text class="t-b" x="332" y="260">Source ID</text><text class="t-s" x="332" y="280">likely documents</text><path class="ar-d" d="M365 182 L365 232"/></g>
<g data-s="6"><path class="ar" d="M440 264 L476 264"/><rect class="n-ai" x="480" y="236" width="160" height="56" rx="10"/><text class="t-l" x="560" y="260" text-anchor="middle">Vector + BM25</text><text class="t-s" x="560" y="280" text-anchor="middle">union of both</text><path class="ar-d" d="M560 182 L560 232"/><text class="t-n" x="648" y="252">BM25 on</text><text class="t-n" x="648" y="270">FAQs +</text><text class="t-n" x="648" y="288">keywords</text></g>
<g data-s="7"><path class="ar" d="M560 292 L560 320"/><rect class="n" x="480" y="324" width="160" height="52" rx="10"/><text class="t-b" x="560" y="346" text-anchor="middle">Post-processor</text><text class="t-s" x="560" y="364" text-anchor="middle">de-dupe · doc order</text><path class="ar" d="M480 350 L444 350"/><rect class="n" x="290" y="324" width="150" height="52" rx="10"/><use href="#i-llm" x="296" y="334" width="30" height="30" class="ico"/><text class="t-b" x="332" y="346">Answer LLM</text><text class="t-s" x="332" y="364">+ sub-queries</text><path class="ar" d="M290 350 L262 350"/><rect class="n-ok" x="98" y="324" width="160" height="52" rx="10"/><use href="#i-check" x="104" y="334" width="30" height="30" class="ico-ok"/><text class="t-b" x="140" y="356">Slack answer</text></g>
<g data-s="8"><rect class="n" x="16" y="398" width="688" height="80" rx="10"/><use href="#i-check" x="26" y="410" width="34" height="34" class="ico-ai"/><text class="t-l" x="70" y="424">LLM judge, 0–5, vs SME answers</text><text class="t-n" x="70" y="448">100+ golden Qs · weeks → minutes</text><text class="t-l" x="440" y="424">+27% acceptable</text><text class="t-l" x="440" y="452">−60% incorrect</text><text class="t-s" x="590" y="452">(relative)</text></g>
</svg>`,
    steps: [
      "Offline: 40+ policy documents. PDF loaders (PyPDF, PdfPlumber, PyMuPDF, LlamaParse and others) broke the tables, so the team moved the source to Google Docs and wrote a custom loader on the Google Docs API.",
      "An LLM converts tables and bullet lists to markdown, and chunking is table-aware, so a table cell never ends up in a different chunk from its header.",
      "Each chunk is enriched: the document's summary, plus FAQs and keywords written for that chunk. Embeddings go to a vector store; the document list (titles, summaries) and FAQs go to an offline feature store.",
      "Online: a question arrives in Slack. The query optimizer agent rewrites unclear questions and splits complex ones into simpler sub-questions.",
      "The source identifier agent uses the document list, summaries and few-shot examples to pick the policy documents most likely to hold the answer.",
      "Retrieval runs two ways at once: vector search, and BM25 keyword search over the chunks' FAQs, keywords and summaries. The results are combined as a union.",
      "A post-processor agent removes duplicate chunks and puts the rest back in document order. The answer LLM gets the original question, the sub-questions and that context, and posts to Slack.",
      "Every change is scored by an LLM judge (0–5, with reasoning) against SME answers on 100+ golden questions: weeks of review became minutes. Result: 27% more acceptable answers and 60% fewer incorrect ones, both relative."
    ],
    cap: "Genie's EAg-RAG as described in Uber's May 2025 post: clean documents and enriched chunks offline; LLM steps before and after hybrid retrieval online; an LLM judge scoring every change."
  },
  how: `<h4>Offline: getting the documents right</h4>
<ol>
<li><b>Loading.</b> The policies started as PDFs. Standard loaders, including LlamaIndex's SimpleDirectoryLoader and LangChain's PyPDFLoader, lost table structure; PdfPlumber, PyMuPDF and LlamaParse each failed on some documents. The team moved the source to <b>Google Docs</b>, which gives cleaner HTML-based extraction and carries access-control metadata. Off-the-shelf HTML-to-markdown converters (html2text, Markdownify) still lost row and column context, so they built a custom loader on the Google Docs Python API that walks paragraphs, tables and the table of contents (AI Module 4, lesson 3 shows the same table problem on our PDFs).</li>
<li><b>Tables to markdown.</b> An LLM converts tables and bullet lists to markdown, and chunks that contain a table are tagged so the table stays in one piece.</li>
<li><b>Table-aware chunking.</b> Generic markdown splitting had separated cells from their headers, so a chunk might say "90 days" without saying for which data class. Table-aware chunking keeps them together (AI Module 4, lesson 5).</li>
<li><b>Enrichment.</b> Each chunk gets metadata written by an LLM: a summary of its whole document (shared by every chunk of that document), plus FAQs and keywords generated for that chunk after splitting (AI Module 4, lesson 6). <i>Why:</i> a chunk that only holds a table row has few words to match; the FAQ "How long are trip logs kept in the EU?" gives search something to find.</li>
<li><b>Storage.</b> Chunk embeddings go into a vector store. The document list (titles and summaries) and the FAQs go into an offline feature store, used by the agents at question time.</li>
</ol>
<h4>Online: LLM steps before and after retrieval</h4>
<ol>
<li><b>Query optimizer agent.</b> Rewrites unclear questions and splits complex ones into simpler sub-questions (AI Module 4, lesson 10).</li>
<li><b>Source identifier agent.</b> Uses the document titles, summaries and few-shot examples to narrow the search to the documents most likely to contain the answer. This targets the "subtle distinctions" problem: retention and sharing rules for the same data sit in different documents, and a near-miss from the wrong document reads plausibly.</li>
<li><b>Hybrid retrieval.</b> Vector search plus a BM25 retriever that searches the chunk-level enrichment (summaries, FAQs, keywords). The two result sets are merged as a <b>union</b> (AI Module 4, lesson 8). No reranker is mentioned.</li>
<li><b>Post-processor agent.</b> Removes duplicate chunks and orders the remaining ones by their position in the source document, so the answer model reads a policy in its natural order.</li>
<li><b>Answer.</b> The original question, the sub-questions and the processed context go to an LLM with answer-building instructions; the reply goes to Slack.</li>
</ol>
<p>The stack is Langfx, which the post describes as Uber's internal LangChain-based service within Michelangelo, with LangGraph orchestrating the steps. The post is explicit that the current flow is a <b>sequential flow</b>: the "agents" are LLM-powered steps in a fixed order, not an agent choosing its own tools. Letting agents choose processing steps as tools is listed as future work. In the language of AI Module 6, lesson 3, this is a workflow.</p>
<h4>The union and the post-processor in a few lines</h4>
<p>The code below runs BM25 over the enrichment fields of four sample policy chunks (made up for this lesson). The vector scores are labelled sample numbers, not a real embedding model. Its real output:</p>
<div class="worked">vector top-2: ['SHR-2', 'RET-4']<br>bm25   top-2: ['RET-4', 'RET-5'] {'RET-4': 5.66, 'RET-5': 5.0}<br>context order: ['RET-4', 'RET-5', 'SHR-2']</div>
<p>The question was <i>"can trip logs be kept longer than 90 days in the EU"</i>. In the sample scores, vector search ranks the sharing-policy chunk first and misses RET-5, the exception rule. BM25 finds RET-5 because its generated FAQ ("Can trip logs be kept longer?") shares the question's words. The union keeps both, and document order puts the retention table before its exception.</p>
<h4>How they evaluate</h4>
<p>SMEs write reference answers (or feedback) for the golden questions once. On every batch run, the bot's new answers are scored by an LLM judge that sees the question, the SME reference and the retrieved source text, and returns a 0–5 score with its reasoning (AI Module 5, lesson 5). That turned an experiment from weeks of expert review into minutes. The post does not say which scores count as "acceptable" or "incorrect".</p>
<h4>Each component and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Genie component</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Custom loader, tables to markdown</td><td>AI Module 4, lesson 3</td></tr>
<tr><td>Table-aware chunking</td><td>AI Module 4, lesson 5</td></tr>
<tr><td>Doc summary, chunk FAQs and keywords</td><td>AI Module 4, lesson 6</td></tr>
<tr><td>Vector + BM25 union</td><td>AI Module 4, lesson 8</td></tr>
<tr><td>Query optimizer</td><td>AI Module 4, lesson 10</td></tr>
<tr><td>Source identifier (document-level filter)</td><td>AI Module 4, lessons 11 and 16</td></tr>
<tr><td>Fixed chain of LLM steps (workflow, not autonomous agent)</td><td>AI Module 6, lesson 3; AI Module 4, lesson 17</td></tr>
<tr><td>LLM judge with SME references</td><td>AI Module 5, lessons 5 and 9</td></tr>
</tbody></table></div>`,
  code: [
    { t: "Hybrid retrieval as a union, then de-duplicate and restore document order (plain Python; chunks and vector scores are labelled sample data)", lang: "Python", src: "import math, re\nfrom collections import Counter\n\n# Sample policy chunks (made up). keywords/faq = the enrichment an LLM would add offline.\nCHUNKS = [\n  {\"id\": \"RET-1\", \"doc\": \"Data Retention Policy\", \"pos\": 1, \"text\": \"Scope: all employee and customer data.\",\n   \"keywords\": \"retention scope\", \"faq\": \"Which data does the retention policy cover?\"},\n  {\"id\": \"RET-4\", \"doc\": \"Data Retention Policy\", \"pos\": 4, \"text\": \"| Data class | EU | US |  | Trip logs | 90 days | 180 days |\",\n   \"keywords\": \"trip logs retention days EU US table\", \"faq\": \"How long are trip logs kept in the EU?\"},\n  {\"id\": \"RET-5\", \"doc\": \"Data Retention Policy\", \"pos\": 5, \"text\": \"Exceptions need written approval from the privacy team.\",\n   \"keywords\": \"exception approval privacy\", \"faq\": \"Can trip logs be kept longer?\"},\n  {\"id\": \"SHR-2\", \"doc\": \"Data Sharing Policy\", \"pos\": 2, \"text\": \"Trip logs may be shared with vendors only under contract.\",\n   \"keywords\": \"sharing vendors trip logs\", \"faq\": \"Can I share trip logs with a vendor?\"},\n]\ntok = lambda s: re.findall(r\"[a-z0-9]+\", s.lower())\n\ndef bm25(query, k1=1.5, b=0.75):\n    docs = [tok(c[\"keywords\"] + \" \" + c[\"faq\"]) for c in CHUNKS]   # BM25 runs over the enrichment fields\n    avg = sum(map(len, docs)) / len(docs)\n    df = Counter(w for d in docs for w in set(d))\n    out = {}\n    for c, d in zip(CHUNKS, docs):\n        tf = Counter(d)\n        out[c[\"id\"]] = round(sum(math.log(1 + (len(docs) - df[w] + .5) / (df[w] + .5)) * tf[w] * (k1 + 1)\n                           / (tf[w] + k1 * (1 - b + b * len(d) / avg)) for w in tok(query) if w in tf), 2)\n    return out\n\nquery = \"can trip logs be kept longer than 90 days in the EU\"\nVECTOR = {\"SHR-2\": 0.81, \"RET-4\": 0.78, \"RET-1\": 0.66, \"RET-5\": 0.52}   # sample cosine scores, not a real model\nlex = bm25(query)\ntop_vec = sorted(VECTOR, key=VECTOR.get, reverse=True)[:2]\ntop_lex = sorted(lex, key=lex.get, reverse=True)[:2]\nprint(\"vector top-2:\", top_vec)\nprint(\"bm25   top-2:\", top_lex, {k: lex[k] for k in top_lex})\nunion = list(dict.fromkeys(top_vec + top_lex))                 # union + de-duplicate, keep first-seen\nby_id = {c[\"id\"]: c for c in CHUNKS}\nordered = sorted(union, key=lambda i: (by_id[i][\"doc\"], by_id[i][\"pos\"]))   # post-processor: document order\nprint(\"context order:\", ordered)" }
  ],
  deep: `<h4>What went wrong and what they changed</h4>
<div class="tbl"><table><thead><tr><th>Problem</th><th>Change</th></tr></thead><tbody>
<tr><td>Answers were incomplete or inaccurate; the post notes that prompt and retrieval-setting tweaks are the usual fix, and that they were not enough here</td><td>A redesign of the whole pipeline, starting with ingestion</td></tr>
<tr><td>Every PDF loader tried broke some tables</td><td>Source moved to Google Docs + a custom API loader</td></tr>
<tr><td>HTML-to-markdown converters lost row/column context</td><td>LLM converts tables to markdown; table chunks are tagged</td></tr>
<tr><td>Chunking split cells from headers</td><td>Table-aware chunking</td></tr>
<tr><td>Chunks with few words were hard to find; similar passages were confused</td><td>Enrichment (summary, FAQs, keywords), BM25 over the enrichment, and a source identifier</td></tr>
<tr><td>SME review took weeks per experiment</td><td>LLM judge with SME references: minutes</td></tr>
</tbody></table></div>
<h4>Trade-offs</h4>
<ul>
<li><b>Changing the source format.</b> Moving 40+ documents from PDF to Google Docs is a process change, not a code change: policy owners have to maintain the Docs version. It works inside one company. A system that must read customers' or suppliers' PDFs cannot choose its format and needs a strong parser instead (AI Module 4, lesson 13 covers layout and vision parsers).</li>
<li><b>Enrichment costs LLM calls per chunk, once.</b> Summaries, FAQs and keywords are generated offline, so the cost is paid at ingestion, not per question. They must be regenerated when a policy changes.</li>
<li><b>Union without a reranker.</b> A union raises recall but sends more chunks, some irrelevant, to the answer model. The post relies on the source identifier and post-processor instead of a reranker; it does not say why.</li>
<li><b>Several LLM calls per question.</b> Optimizer, source identifier, post-processor and answer: four LLM steps where traditional RAG has one. The post gives no latency or cost figures.</li>
<li><b>Judge vs experts.</b> An LLM judge with SME reference answers is fast, but it is only as good as its agreement with SMEs, and the post does not report that agreement (LinkedIn's 75%-within-1-point figure in lesson 6 is the kind of number you want).</li>
</ul>
<h4>What the post does not say</h4>
<ul>
<li>Absolute accuracy: only relative changes (27%, 60%) are given.</li>
<li>Which LLM, embedding model or vector store is used; chunk sizes; how many chunks reach the answer model.</li>
<li>Which judge scores count as acceptable or incorrect, and how well the judge agrees with SMEs.</li>
<li>Latency and cost per question.</li>
<li>Whether the document summary also goes to the answer model (the listed inputs are the question, sub-questions and processed context).</li>
<li>How access control from Google Docs is enforced at retrieval time.</li>
</ul>
<p>Future work listed in the post: enrichment for images and other multimodal content, iterative "Chain-of-RAG" retrieval for multi-hop questions, a self-critique agent to reduce hallucinations, and letting agents pick processing steps as tools depending on question complexity.</p>
<h4>How you would build a small version</h4>
<ol>
<li>Take 10 policy documents with tables (a procurement policy with approval thresholds is ideal). Load them with a parser you have checked table by table; convert tables to markdown and keep each table in one chunk with its heading.</li>
<li>For each chunk, generate 2 FAQs and 5 keywords with an LLM; attach a 2-line document summary to every chunk of that document.</li>
<li>Index embeddings, and a BM25 index over FAQs + keywords + summary. Retrieve top 5 from each, union, de-duplicate, sort by document and position (the code above).</li>
<li>Add a query-rewrite step and a document picker that sees only titles and summaries.</li>
<li>Write 30 golden questions with reference answers, score with an LLM judge 0–5, and first check the judge against your own scores on 20 answers.</li>
</ol>`,
  prod: `<ul>
<li><b>Fix the documents first.</b> Check that every table survives loading before tuning prompts. A policy bot that loses the header row will give confident wrong answers.</li>
<li><b>Enrich chunks so they can be found.</b> Generated FAQs and keywords give short or tabular chunks words to match, especially for keyword search.</li>
<li><b>Narrow to the right document before searching chunks.</b> When documents differ in small details, pick the document first.</li>
<li><b>Hybrid search pays off on policy text.</b> Exact terms (data class names, thresholds, product names) are where BM25 beats embeddings.</li>
<li><b>Make evaluation fast enough to run on every change.</b> Write reference answers once with experts; let a judge score each run in minutes; check the judge against the experts.</li>
<li><b>Quote relative numbers as relative.</b> A 27% relative rise in acceptable answers, with no baseline, is not an accuracy figure.</li>
<li><b>Source-to-pay mapping.</b> Procurement runs on policy documents full of tables: approval thresholds by spend band and region, preferred-supplier rules, payment terms by category. A buyer asking "Who must approve a 60,000 euro software PO in Germany?" needs the right row of the right table from the right policy, which is exactly the pipeline above. The same agent could then call the text-to-SQL tool from lessons 5 and 6 for "how much have we already spent with this supplier this year?".</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "Uber's Genie is an on-call Slack copilot. On security and privacy policy questions its answers were often incomplete or wrong, measured on more than 100 expert-written golden questions over 40-plus policy documents. The first fix was ingestion: every PDF loader they tried broke tables, so they moved the policies to Google Docs, wrote a custom loader, had an LLM turn tables into markdown and chunked so tables stay whole. Each chunk is enriched with its document's summary plus generated FAQs and keywords. Online, a query optimizer rewrites and splits the question, a source identifier picks likely documents from titles and summaries, retrieval is a union of vector search and BM25 over the enrichment, and a post-processor removes duplicates and restores document order before the answer model. It is a fixed sequence in LangGraph, so really a workflow of LLM steps. Evaluation went from weeks of expert review to minutes with an LLM judge scoring 0 to 5 against expert answers. Acceptable answers rose 27% and incorrect advice fell 60%, both relative. The post gives no absolute accuracy, latency or judge-agreement figure, which I would want before copying it."</div>
<p><b>Next:</b> Genie is one product built on a company's RAG stack. Lesson 8 steps back to LinkedIn's write-up on building a whole GenAI product: routing a question to the right agent, retrieval, generation, and the "skills" that let agents call internal APIs.</p>`,
  quiz: [
    { q: "What was the first major change the Genie team made?", o: ["Switching to a bigger LLM", "Fixing ingestion: moving policies from PDF to Google Docs with a custom loader so tables survived", "Adding a reranker", "Fine-tuning on SME answers"], a: 1, why: "Every PDF loader they tried broke some tables, so the pipeline started with the documents: Google Docs, a custom loader, LLM table-to-markdown, table-aware chunking." },
    { q: "What does the source identifier agent do?", o: ["Cites sources in the answer", "Uses document titles, summaries and few-shot examples to narrow retrieval to the most likely policy documents", "Detects PII", "Removes duplicate chunks"], a: 1, why: "Policies differ in small details across documents; picking the documents first stops plausible near-misses from the wrong one." },
    { q: "How are the vector and BM25 results combined, and what runs after?", o: ["Weighted score, then a reranker", "Union, then a post-processor that de-duplicates and restores document order", "Intersection only", "BM25 replaces vector search"], a: 1, why: "The post describes a union of both retrievers followed by the post-processor agent; no reranker is mentioned." },
    { q: "The post reports that acceptable answers rose by a relative 27%. What can you NOT conclude?", o: ["That acceptable answers went up", "That the change came from the new pipeline versus traditional RAG", "The absolute share of acceptable answers", "That it was measured on SME-curated questions"], a: 2, why: "Relative change without a baseline tells you the direction and size of the change, not the absolute level. The post gives no absolute percentages." },
    { q: "Why is Genie's EAg-RAG better described as a workflow than an autonomous agent?", o: ["It uses LangChain", "Its LLM steps run in a fixed sequential order; letting agents choose steps as tools is future work", "It has no LLM calls", "It runs offline"], a: 1, why: "The post says the current flow is sequential. The 'agents' are LLM-powered steps before and after retrieval in a fixed chain." }
  ]
},
{
  t: "LinkedIn: building a GenAI product (routing, retrieval, generation and skills)",
  zero: `<p>A LinkedIn member is reading a job posting and types <i>"Am I a good fit for this role?"</i> To answer well, the system has to know what the member's profile says, what the job asks for, maybe what is happening at the company, and then write a reply that is honest about the gaps without being rude. None of that data is inside a general-purpose LLM. It lives behind LinkedIn's own internal APIs.</p>
<p>That is the product LinkedIn's engineering team describes in <b>"Musings on building a Generative AI product"</b> (LinkedIn engineering blog, April 2024). Feed posts and job postings became starting points for three kinds of help: quick takeaways (what is this post saying, what is new at this company), connecting the dots (how well do I fit this job), and advice (how do I improve my profile, how do I prepare for this interview). The post covers about six months of work.</p>
<p>Why it was hard: the answers have to be grounded in private, fresh data; the model had to call internal services it was never trained on; and everything has to stream fast enough to feel like chat. The real numbers the post reports:</p>
<div class="tbl"><table><thead><tr><th>What</th><th>Number (as stated)</th><th>What it measures</th></tr></thead><tbody>
<tr><td>Malformed tool-call output, before</td><td>about 10%</td><td>Share of LLM outputs whose call parameters were not valid YAML or broke the schema (about 90% were fine)</td></tr>
<tr><td>Malformed output, after</td><td>about 0.01%</td><td>The same error rate after a defensive YAML parser plus prompt hints</td></tr>
<tr><td>Time to a basic framework</td><td>a few days</td><td>First working end-to-end version</td></tr>
<tr><td>Time to 80%</td><td>first month</td><td>80% of the basic experience they were aiming for</td></tr>
<tr><td>Time to pass 95%</td><td>four more months</td><td>Effort spent trying to get past 95% of the full experience</td></tr>
<tr><td>Human evaluation</td><td>up to 500 conversations a day</td><td>Volume a linguist team scored with internal tooling</td></tr>
<tr><td>Latency arithmetic</td><td>+10 ms per token ≈ +2 s</td><td>Extra wait for a 200-token reasoning step when time-between-tokens rises by 10 ms</td></tr>
</tbody></table></div>
<div class="callout key"><b>The whole idea:</b> a fixed three-step pipeline (route the question to the right agent, let that agent call internal APIs wrapped as "skills", then let a bigger model write the answer and stream it) gets you to 80% fast. The last stretch to "reliably great" is mostly evaluation, hallucination work and latency engineering, and it takes several times longer.</div>
<p>This lesson walks the pipeline in the order a question flows through it, then looks at what broke (malformed outputs, quality plateaus, hidden latency, team structure), what the post leaves out, and how you would build a small version for a procurement assistant.</p>`,
  fig: {
    svg: `<svg viewBox="0 0 720 440" role="img" aria-label="LinkedIn's GenAI assistant: a small-model router picks an agent, the agent calls skills with YAML parameters, a bigger model generates, and the answer streams to the member with Responsible AI checks, with human evaluation and example retrieval around it">
<g data-s="1"><use href="#i-person" x="40" y="50" width="44" height="44" class="ico"/><text class="t-l" x="62" y="118" text-anchor="middle">Member</text><text class="t-n" x="62" y="136" text-anchor="middle">"Am I a fit?"</text></g>
<g data-s="2"><path class="ar" d="M90 80 L162 80"/><path class="n-ai" d="M200 54 L234 80 L200 106 L166 80 Z"/><text class="t-l" x="200" y="128" text-anchor="middle">Router</text><text class="t-n" x="200" y="146" text-anchor="middle">small model</text></g>
<g data-s="3"><path class="ar" d="M238 80 L276 80"/><rect class="n" x="280" y="40" width="190" height="84" rx="10"/><use href="#i-llm" x="290" y="58" width="36" height="36" class="ico-ai"/><text class="t-l" x="405" y="72" text-anchor="middle">Job-fit agent</text><text class="t-n" x="405" y="94" text-anchor="middle">plans the calls</text><text class="t-n" x="405" y="112" text-anchor="middle">params as YAML</text></g>
<g data-s="4"><rect class="n-warn" x="295" y="146" width="160" height="40" rx="8"/><text class="t-b" x="375" y="162" text-anchor="middle">defensive YAML parser</text><text class="t-n" x="375" y="179" text-anchor="middle">~10% → ~0.01% bad</text><path class="ar-d" d="M375 128 L375 142"/></g>
<g data-s="5"><path class="ar" d="M474 82 L496 82"/><rect class="n" x="500" y="40" width="190" height="84" rx="10"/><use href="#i-search" x="510" y="58" width="36" height="36" class="ico"/><text class="t-l" x="618" y="72" text-anchor="middle">Skills</text><text class="t-n" x="618" y="94" text-anchor="middle">internal RPCs</text><text class="t-n" x="618" y="112" text-anchor="middle">+ Bing search</text></g>
<g data-s="6"><path class="ar" d="M595 128 L595 186"/><text class="t-n" x="585" y="162" text-anchor="end">dossier</text><rect class="n-ai" x="500" y="190" width="190" height="84" rx="10"/><use href="#i-llm" x="510" y="208" width="36" height="36" class="ico-ai"/><text class="t-l" x="618" y="222" text-anchor="middle">Generation</text><text class="t-n" x="618" y="244" text-anchor="middle">bigger model</text><text class="t-n" x="618" y="262" text-anchor="middle">filters the noise</text></g>
<g data-s="7"><path class="ar" d="M496 232 L254 232"/><text class="t-n" x="375" y="224" text-anchor="middle">streamed tokens</text><rect class="n-ok" x="30" y="190" width="220" height="84" rx="10"/><use href="#i-check" x="40" y="208" width="32" height="32" class="ico-ok"/><text class="t-l" x="150" y="222" text-anchor="middle">Answer streams</text><text class="t-n" x="150" y="244" text-anchor="middle">RAI checks on the way</text><text class="t-n" x="150" y="262" text-anchor="middle">+10 ms × 200 tok ≈ 2 s</text></g>
<g data-s="8"><path class="ar-d" d="M595 326 L595 278"/><rect class="n" x="500" y="330" width="190" height="80" rx="10"/><use href="#i-db" x="510" y="348" width="36" height="36" class="ico"/><text class="t-l" x="618" y="360" text-anchor="middle">Examples</text><text class="t-n" x="618" y="382" text-anchor="middle">in-memory EBR</text><text class="t-n" x="618" y="398" text-anchor="middle">into prompts</text></g>
<g data-s="9"><path class="ar-d" d="M140 278 L140 326"/><rect class="n" x="30" y="330" width="220" height="80" rx="10"/><use href="#i-person" x="40" y="350" width="36" height="36" class="ico-m"/><text class="t-l" x="156" y="360" text-anchor="middle">Linguists</text><text class="t-n" x="156" y="382" text-anchor="middle">up to 500 convos/day</text><text class="t-n" x="156" y="398" text-anchor="middle">~1-day feedback</text></g>
</svg>`,
    steps: [
      "A member on a job posting asks whether they are a good fit. The question arrives with its context: which post or job page it came from.",
      "A router decides two things: is this question in scope at all, and which agent should handle it. LinkedIn uses small models for routing, tuned with prompt engineering and in-house models.",
      "The chosen agent (here, job assessment) plans which skills to call and writes the call parameters as YAML, because YAML uses fewer tokens than JSON.",
      "About 10% of those outputs were broken YAML or broke the schema. Instead of re-asking the model, a defensive parser patches common mistakes; with prompt hints added, errors fell to about 0.01%.",
      "Skills are internal RPC APIs (and outside ones like Bing) wrapped with an LLM-friendly description and simple schemas. Mapping code converts between the LLM's schema and the real RPC schema.",
      "The retrieved results form a dossier that grounds the answer. A bigger model does generation: it filters the noisy, recall-oriented data and writes the reply, adding attachments such as links and profiles.",
      "The answer streams to the member over LinkedIn's realtime messaging infrastructure, with Responsible AI checks applied incrementally. Latency adds up: +10 ms between tokens over a 200-token step is about +2 s.",
      "Embedding-based retrieval over an in-memory database finds good response examples and injects them into prompts, the team's cheap stand-in for fine-tuning.",
      "A linguist team scores up to 500 conversations a day (quality, hallucination rate, Responsible AI violations, coherence, style), giving engineers feedback in about a day."
    ],
    cap: "One question's path: router (small model) → agent plans skill calls in YAML → skills call internal APIs and Bing → bigger model writes → stream with RAI checks; examples and human evaluation sit around the loop."
  },
  how: `<h4>The pipeline, in the order a question flows through it</h4>
<p>The post calls the design retrieval-augmented generation (RAG) with three fixed steps. The steps are fixed in code; only what happens <i>inside</i> each step is decided by a model. That makes it a workflow with agentic parts, not a free-roaming agent (AI Module 6, lesson 3).</p>
<ol>
<li><b>Routing.</b> A small model looks at the question and the page it came from and decides whether the question is in scope and which agent handles it, for example job assessment, company understanding or post takeaways. The post's diagram says there are dozens of agents. Why a separate step: a cheap, fast classification up front keeps out-of-scope questions away from the expensive path, and lets each agent have a narrow prompt.</li>
<li><b>Retrieval.</b> The agent decides which services to call and how. The post calls this step <i>recall-oriented</i>: better to fetch too much than miss the key fact. Examples it names are LinkedIn People Search and the Bing API. The results form a dossier that grounds the answer.</li>
<li><b>Skills: how an agent calls an internal API.</b> The models were never trained on LinkedIn's internal APIs, so each API is wrapped as a <b>skill</b> with four parts:
  <ul>
  <li>a plain description of what the API does and when to use it;</li>
  <li>the RPC configuration (endpoint, real input and output schemas);</li>
  <li>an LLM-friendly input and output schema using simple types with JSON-Schema-style descriptions;</li>
  <li>mapping code that converts between the friendly schema and the real RPC one.</li>
  </ul>
  The LLM plans which skills to use and writes the parameters in a structured format. They chose <b>YAML over JSON</b> because it is less verbose, so it costs fewer tokens. The same wrapping is used for outside APIs such as Bing search and news.</li>
<li><b>Generation.</b> A bigger model writes the answer. The post calls this step <i>precision-oriented</i>: it filters the noisy retrieved data down to what matters. Attachments such as article links or profiles are added to the reply. The guideline the team set was factual and empathetic: a poor job fit gets an explanation of the gaps and what to do next, not a one-word verdict.</li>
<li><b>Examples in the prompt.</b> Embedding-based retrieval (EBR) on an in-memory database finds good example responses and injects them into prompts. The authors call this "poor man's fine-tuning": the model sees examples close to the current question without any training run (AI Module 2, lesson 2; AI Module 4, lesson 7).</li>
<li><b>Streaming and safety.</b> Every request streams. Skill calls fire as soon as their parameters have been parsed, without waiting for the model to finish its whole response. The final answer streams to the client over LinkedIn's realtime messaging infrastructure, with Responsible AI and trust classification applied incrementally as the text flows. The whole pipeline is asynchronous and non-blocking, so threads are not parked waiting on I/O.</li>
<li><b>Evaluation.</b> Three speeds of feedback: engineers run quick, coarse checks for direction; a linguist team scores up to 500 conversations a day on overall quality, hallucination rate, Responsible AI violations, coherence and style, with about a day's turnaround; members are the final judge, but some member metrics take three or more days per change. Automatic model-based evaluators were still being built, with early success on hallucination detection.</li>
</ol>
<h4>Which course lesson teaches each part</h4>
<div class="tbl"><table><thead><tr><th>Component in LinkedIn's system</th><th>Technique</th><th>Where the course teaches it</th></tr></thead><tbody>
<tr><td>Router (small model)</td><td>Routing workflow, model choice per step</td><td>AI Module 6, lesson 3; AI Module 1, lesson 8</td></tr>
<tr><td>Skills wrapping internal RPCs</td><td>Tool design: descriptions, simple schemas</td><td>AI Module 6, lesson 2; AI Module 2, lesson 6</td></tr>
<tr><td>YAML parameters + defensive parser</td><td>Structured output and repairing it</td><td>AI Module 2, lesson 5</td></tr>
<tr><td>Retrieval via APIs and Bing</td><td>Agentic RAG with tools</td><td>AI Module 4, lesson 17</td></tr>
<tr><td>EBR examples in prompts</td><td>Few-shot examples, vector search</td><td>AI Module 2, lesson 2; AI Module 4, lesson 7</td></tr>
<tr><td>Streaming, fire calls early, async</td><td>Streaming, concurrency</td><td>AI Module 2, lessons 4 and 11</td></tr>
<tr><td>TTFT / TBT vs throughput</td><td>Latency and capacity</td><td>AI Module 7, lesson 5</td></tr>
<tr><td>Responsible AI checks while streaming</td><td>Guardrails and moderation</td><td>AI Module 8, lesson 5</td></tr>
<tr><td>Linguist evaluation, model evaluators</td><td>Test sets, LLM as judge</td><td>AI Module 5, lessons 2 and 5</td></tr>
</tbody></table></div>`,
  code: [{
    t: "A defensive parser for skill-call parameters (plain Python + PyYAML; the model outputs are hand-written SAMPLE strings showing typical mistakes, not real model runs)",
    lang: "python",
    src: "import re, yaml\n\nSKILL_SCHEMA = {\"skill\": str, \"company_id\": int}     # what the \"get_company\" skill expects\n\ndef repair(text):\n    t = text.strip()\n    t = re.sub(r\"^```(?:yaml)?\\s*|\\s*```$\", \"\", t)            # 1. code fences around the YAML\n    t = re.sub(r\"^[ \\t]+\", \"\", t, flags=re.M)                  # 2. stray indentation (our skill params are flat)\n    t = re.sub(r\"^(\\s*[A-Za-z_]+):(?=\\S)\", r\"\\1: \", t, flags=re.M)   # 3. missing space after \"key:\"\n    t = re.sub(r\"^(\\s*[A-Za-z_]+): (.*:.*)$\",                   # 4. unquoted value that contains \": \"\n               lambda m: m.group(1) + ': \"' + m.group(2).replace('\"', \"'\") + '\"', t, flags=re.M)\n    return t\n\ndef parse(text, fix):\n    try:\n        data = yaml.safe_load(repair(text) if fix else text)\n    except yaml.YAMLError:\n        return None, \"not YAML\"\n    if not isinstance(data, dict):\n        return None, \"not a mapping\"\n    for key, typ in SKILL_SCHEMA.items():\n        if key not in data:\n            return None, \"missing \" + key\n        if typ is int and isinstance(data[key], str) and data[key].isdigit():\n            data[key] = int(data[key]) if fix else data[key]  # 5. coerce \"1337\" -> 1337\n        if not isinstance(data[key], typ):\n            return None, key + \" has wrong type\"\n    return data, \"ok\"\n\n# SAMPLE model outputs (hand-written to show typical mistakes; not from a real model)\noutputs = [\n    \"skill: get_company\\ncompany_id: 1337\",\n    \"```yaml\\nskill: get_company\\ncompany_id: 1337\\n```\",\n    \"skill:get_company\\ncompany_id: 1337\",\n    \"skill: get_company\\n\\tcompany_id: 1337\",\n    \"skill: get_company\\ncompany_id: '1337'\",\n    \"skill: get_company\\ncompany_id: 1337\\nnote: user asked: fit for role\",\n    \"I will call get_company for 1337.\",\n]\nfor fix in (False, True):\n    good = 0\n    print(\"with repair\" if fix else \"strict parse\")\n    for o in outputs:\n        data, why = parse(o, fix)\n        good += data is not None\n        print(\"  \", repr(o[:38]).ljust(44), why)\n    print(\"   valid:\", good, \"of\", len(outputs))\n"
  }],
  deep: `<h4>A defensive parser, run on sample outputs</h4>
<p>LinkedIn does not publish its parser or list the exact mistakes it patches, so the code above is our own small version of the idea. It parses seven hand-written sample outputs twice: strictly, then after five repairs (strip code fences, drop stray indentation, add the missing space after <code>key:</code>, quote values that contain a colon, turn <code>"1337"</code> into <code>1337</code> when the schema says integer). The real output of running it:</p>
<pre class="snip">strict parse
   'skill: get_company&#92;ncompany_id: 1337'       ok
   '&#96;&#96;&#96;yaml&#92;nskill: get_company&#92;ncompany_id:'   not YAML
   'skill:get_company&#92;ncompany_id: 1337'        not YAML
   'skill: get_company&#92;n&#92;tcompany_id: 1337'     not YAML
   "skill: get_company&#92;ncompany_id: '1337'"     company_id has wrong type
   'skill: get_company&#92;ncompany_id: 1337&#92;nno'   not YAML
   'I will call get_company for 1337.'          not a mapping
   valid: 1 of 7
with repair
   'skill: get_company&#92;ncompany_id: 1337'       ok
   '&#96;&#96;&#96;yaml&#92;nskill: get_company&#92;ncompany_id:'   ok
   'skill:get_company&#92;ncompany_id: 1337'        ok
   'skill: get_company&#92;n&#92;tcompany_id: 1337'     ok
   "skill: get_company&#92;ncompany_id: '1337'"     ok
   'skill: get_company&#92;ncompany_id: 1337&#92;nno'   ok
   'I will call get_company for 1337.'          not a mapping
   valid: 6 of 7</pre>
<p>The last one cannot be repaired: the model wrote prose instead of a call. A parser fixes formatting slips; it cannot invent intent. You still need a fallback for that case (re-ask once, or answer without the skill). LinkedIn chose repair over re-asking because a second model call adds latency and burns GPU capacity.</p>
<h4>What went wrong, and what they changed</h4>
<ul>
<li><b>Malformed outputs: about 10% → about 0.01%.</b> Roughly one in ten skill calls had invalid YAML or broke the schema. Re-prompting the model to fix itself worked but cost latency and GPU time. The fix was an in-house defensive YAML parser that detects and patches common mistakes, plus hints in the prompt about those mistakes.</li>
<li><b>Quality plateaued.</b> A basic framework ran within days, and 80% of the target experience came within the first month. Then they spent four more months trying to get past 95%. The authors say they underestimated how hard it is to find and reduce hallucinations, and that prompt engineering (their main way of "training") behaved more like art than science.</li>
<li><b>Chain-of-thought costs time you cannot see.</b> Asking the model to reason first improved quality and cut hallucinations, but the reasoning tokens are generated before the visible answer, so members waited longer (AI Module 2, lesson 12).</li>
<li><b>Throughput fights latency.</b> As GPU utilisation rises, time-to-first-token (TTFT) and time-between-tokens (TBT) rise, and TBT can grow roughly linearly. Accepting worse TTFT/TBT can give 2x to 3x more tokens per second. The worked example: a 200-token reasoning step with +10 ms TBT is about +2 s for the member. During a public ramp this tripped timeout alerts, and they added capacity.</li>
<li><b>GPUs were scarce.</b> Early on, testing had to run on set timetables so it did not lock developers out of capacity.</li>
<li><b>Team structure.</b> A small horizontal pod owned the shared pieces: hosting, evaluation tooling, global prompt templates (agent identity, conversation history, jailbreak defence), shared UI components and a server-driven UI framework. Vertical pods each owned agents such as post summarisation, job-fit assessment and interview tips. Parallel pods moved fast; the post notes they had to keep the number of agents limited and share templates, UX and instrumentation so the product still felt like one thing.</li>
</ul>
<h4>Trade-offs they named</h4>
<ul>
<li><b>Small vs big models:</b> small for routing and retrieval (frequent, simpler decisions), bigger for generation (quality matters most there).</li>
<li><b>YAML vs JSON:</b> fewer tokens, at the price of a format that is easier to break, hence the parser.</li>
<li><b>Repair vs re-ask:</b> repair is free and instant; re-asking is more general but slower and costs GPU.</li>
<li><b>Quality vs latency:</b> chain-of-thought and extra steps buy quality and cost seconds.</li>
</ul>
<h4>What the post does not say</h4>
<ul>
<li>Which LLMs are used for routing, retrieval or generation, or their sizes. The post only says "small" and "bigger" and mentions in-house models for routing and retrieval.</li>
<li>The embedding model or in-memory database behind EBR, and how many examples are injected.</li>
<li>Real TTFT or TBT values, GPU counts or costs.</li>
<li>How many linguists there are, and any launch metrics (adoption, satisfaction, final quality score).</li>
<li>What the defensive parser actually patches.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Pick one surface, say a supplier page in a procurement tool, and three agents: "summarise this supplier", "is this quote in line with past prices", "draft a reply".</li>
<li>Router: one cheap model call returning <code>{"in_scope": bool, "agent": name}</code>, tested on 50 labelled questions.</li>
<li>Skills: wrap three internal endpoints (supplier record, past purchase orders, contract terms) with a short description, a flat schema and a mapping function. Have the model emit parameters as YAML or JSON, and put a defensive parser plus schema check in front of every call; log every repair.</li>
<li>Generation: a stronger model gets the retrieved results, two or three retrieved example answers, and a guideline (factual, cites the PO numbers it used).</li>
<li>Stream the answer and run a moderation or PII check on chunks as they go.</li>
<li>Evaluation: 30 real questions scored by a person each week, plus an LLM judge for hallucination you calibrate against that person (AI Module 5, lesson 5).</li>
</ol>`,
  prod: `<h4>Lessons to apply at work</h4>
<ul>
<li><b>Route first, with a small model.</b> Most traffic should be classified cheaply before anything expensive runs. A router also gives you a clean place to refuse out-of-scope questions.</li>
<li><b>Wrap internal APIs as tools on purpose.</b> Do not hand the model your raw RPC schema. Give it a description, a flat friendly schema, and do the translation in code you can test.</li>
<li><b>Measure your malformed-output rate.</b> LinkedIn's starting point was about 10%. Log every parse failure, repair the common ones in code, and keep a fallback for the rest.</li>
<li><b>Budget for the last 20%.</b> One month to 80%, four more to pass 95%: plan your roadmap and stakeholder expectations around that shape.</li>
<li><b>Do the latency arithmetic per token.</b> Hidden reasoning tokens and a few ms of TBT turn into seconds. Stream everything and fire tool calls as soon as their arguments parse.</li>
<li><b>Share the platform, split the agents.</b> One team owns hosting, evaluation, templates and UI; feature teams own agents.</li>
</ul>
<h4>Mapping to source-to-pay</h4>
<p>A buyer on a purchase requisition asks <i>"Is this price reasonable, and who else could supply it?"</i> The router sends it to a pricing agent. Skills wrap the PO history service, the supplier catalogue and the contract repository. The generator answers with the PO numbers it used, and a guardrail checks that no confidential supplier pricing leaks to a user without access (AI Module 8, lesson 8). The same horizontal/vertical split works: a platform team owns skills, evaluation and templates; teams for sourcing, invoicing and supplier onboarding own their agents.</p>
<div class="say"><b>Say it in an interview:</b> "LinkedIn's engineering blog described their GenAI assistant on feed posts and job pages as a fixed three-step pipeline. A small model routes the question to one of dozens of agents. The agent calls internal APIs wrapped as skills, each with a plain description, an LLM-friendly schema and mapping code, and writes parameters in YAML because it is cheaper than JSON. A bigger model then writes the answer, which streams to the member with Responsible AI checks applied as it flows. Two numbers stuck with me. About 10% of skill calls were malformed at first; a defensive parser plus prompt hints cut that to about 0.01%, without paying for a re-ask. And they hit 80% of the target experience in the first month, then spent four more months trying to pass 95%, mostly on hallucinations and evaluation, with linguists scoring up to 500 conversations a day. For a procurement assistant I'd copy the router, the skill wrapper and the parser, and plan for that long tail from day one."</div>
<p><b>Next:</b> LinkedIn kept each agent narrow and routed between them. Shopify's Sidekick took the opposite path: one agent inside the admin with a growing set of tools, until the tools and the system prompt started to fight each other. AI Module 10, lesson 9 shows how they fixed it and how they evaluate it.</p>`,
  quiz: [
    { q: "Why did LinkedIn use a defensive YAML parser instead of asking the model to fix its own malformed output?", o: ["YAML cannot be validated against a schema", "Re-prompting added latency and used scarce GPU capacity", "The model refused to correct itself", "The parser made outputs shorter"], a: 1, why: "The post says re-asking worked but cost latency and GPU time. Patching common mistakes in code, plus prompt hints, cut errors from about 10% to about 0.01% at almost no cost." },
    { q: "Which model size did LinkedIn use for which step?", o: ["Big for routing, small for generation", "Small for routing and retrieval, bigger for generation", "One model for everything", "Fine-tuned models only"], a: 1, why: "Routing and retrieval are frequent, simpler decisions, so small models; generation is where quality matters most, so bigger models." },
    { q: "Time-between-tokens rises by 10 ms. For a 200-token reasoning step, roughly how much longer does the member wait?", o: ["10 ms", "200 ms", "About 2 seconds", "About 20 seconds"], a: 2, why: "200 tokens × 10 ms = 2,000 ms. The post gives exactly this example; it triggered timeout alerts during a public ramp." },
    { q: "What does a LinkedIn 'skill' contain besides the RPC configuration?", o: ["Only the endpoint URL", "A plain description, an LLM-friendly schema, and mapping code to the real schema", "A fine-tuned model per API", "A cached copy of the API's data"], a: 1, why: "Skills wrap internal APIs so the model sees a simple, described interface, while code translates to and from the real RPC schema." },
    { q: "What is the main lesson of '80% in the first month, then four more months trying to pass 95%'?", o: ["The team was slow", "Prompt engineering is unnecessary", "Early progress is fast but quality plateaus; the last stretch is mostly hallucination work and evaluation", "Bigger models fix the last 20% immediately"], a: 2, why: "The authors say they underestimated hallucination mitigation and that quality scores rose fast, then plateaued. Plan for the long tail." }
  ]
},
{
  t: "Shopify Sidekick: a production in-product agent",
  zero: `<p>A merchant is in the Shopify admin and types <i>"show me customers whose accounts are enabled"</i>. A good assistant turns that into the right customer-segment filter on the account-status field. A bad one quietly builds a filter on customer <b>tags</b> instead, which looks plausible and returns the wrong people. Shopify saw exactly that mistake in its own agent, and how they caught it is most of this lesson.</p>
<p>The source is <b>"Building production-ready agentic systems: Lessons from Shopify Sidekick"</b> (Shopify Engineering blog, August 2025, written by Andrew McNamara from an ICML 2025 talk he gave with Ben Lafferty and Michael Garner). Sidekick is the assistant inside the Shopify admin: it analyses customer segments, fills in product forms and helps merchants navigate the admin in plain language. It grew from a simple tool-calling system into a broader agent platform.</p>
<p>Why it was hard: every new capability meant another tool and more instructions in the system prompt, until the agent became unpredictable and hard to maintain. And with an agent that writes to a merchant's store, "it looked fine when I tried it" is not evidence. The real numbers the post reports:</p>
<div class="tbl"><table><thead><tr><th>What</th><th>Number (as stated)</th><th>What it measures</th></tr></thead><tbody>
<tr><td>LLM judge vs humans, first version</td><td>Cohen's kappa 0.02</td><td>Agreement with expert labels beyond chance: barely better than random</td></tr>
<tr><td>LLM judge, after iterating on it</td><td>Cohen's kappa 0.61</td><td>Same measure, against a human-to-human baseline of 0.69</td></tr>
<tr><td>Syntax validation, after GRPO training</td><td>~93% → ~99%</td><td>Share of outputs that pass syntax checks, across all skills</td></tr>
<tr><td>LLM judge correlation, after GRPO training</td><td>0.66 → 0.75 on average</td><td>How well the trained model's outputs score with the judges</td></tr>
<tr><td>End-to-end conversation quality</td><td>matched the SFT baseline</td><td>The RL-trained model reached the supervised fine-tuning model's quality</td></tr>
<tr><td>Ground-truth labels</td><td>at least 3 experts per conversation</td><td>Product experts labelling sampled real conversations</td></tr>
</tbody></table></div>
<div class="callout key"><b>The whole idea:</b> keep one agent and a small, well-bounded tool set; send instructions <i>with the tool result that needs them</i> instead of piling them into the system prompt; and do not trust an LLM judge until you have measured its agreement with humans against the agreement humans have with each other.</div>
<p>This lesson walks the agent loop, the just-in-time instructions fix, then the evaluation stack (ground-truth sets, calibrated judges, a merchant simulator) and the RL training where the model learned to cheat its rewards.</p>`,
  fig: {
    svg: `<svg viewBox="0 0 720 470" role="img" aria-label="Shopify Sidekick: one agent loop with tools, just-in-time instructions instead of a bloated system prompt, and an evaluation and training pipeline from ground-truth sets to calibrated judges, a merchant simulator and GRPO">
<g data-s="1"><use href="#i-person" x="40" y="50" width="44" height="44" class="ico"/><text class="t-l" x="62" y="118" text-anchor="middle">Merchant</text><text class="t-n" x="62" y="136" text-anchor="middle">in the admin</text></g>
<g data-s="2"><path class="ar" d="M92 82 L256 82"/><text class="t-n" x="174" y="72" text-anchor="middle">"enabled accounts"</text><rect class="n-ai" x="260" y="40" width="200" height="90" rx="10"/><use href="#i-llm" x="270" y="62" width="40" height="40" class="ico-ai"/><text class="t-l" x="382" y="76" text-anchor="middle">Sidekick</text><text class="t-n" x="382" y="98" text-anchor="middle">one agent loop</text><text class="t-n" x="382" y="116" text-anchor="middle">act → feedback</text></g>
<g data-s="3"><path class="ar" d="M464 70 L496 70"/><path class="ar" d="M496 104 L464 104"/><rect class="n" x="500" y="40" width="190" height="90" rx="10"/><use href="#i-gear" x="510" y="52" width="30" height="30" class="ico"/><text class="t-l" x="618" y="66" text-anchor="middle">Tools</text><text class="t-n" x="618" y="88" text-anchor="middle">0–20: clear</text><text class="t-n" x="618" y="104" text-anchor="middle">20–50: blurry</text><text class="t-n" x="618" y="120" text-anchor="middle">50+: tangled</text></g>
<g data-s="4"><path class="ar-w" d="M360 134 L360 166"/><rect class="n-warn" x="260" y="170" width="200" height="66" rx="10"/><text class="t-l" x="360" y="196" text-anchor="middle">System prompt</text><text class="t-n" x="360" y="218" text-anchor="middle">special cases pile up</text></g>
<g data-s="5"><path class="ar-d" d="M595 134 L595 166"/><rect class="n-ok" x="500" y="170" width="190" height="66" rx="10"/><text class="t-l" x="595" y="196" text-anchor="middle">JIT instructions</text><text class="t-n" x="595" y="218" text-anchor="middle">ride with tool results</text><path class="ar" d="M520 166 L466 132"/></g>
<g data-s="6"><path class="ar-d" d="M62 146 L62 296"/><text class="t-n" x="72" y="230">sampled</text><rect class="n" x="20" y="300" width="150" height="84" rx="10"/><text class="t-l" x="95" y="326" text-anchor="middle">Ground truth</text><text class="t-n" x="95" y="348" text-anchor="middle">real chats</text><text class="t-n" x="95" y="366" text-anchor="middle">≥3 expert labels</text></g>
<g data-s="7"><path class="ar" d="M174 342 L200 342"/><rect class="n-ai" x="204" y="300" width="150" height="84" rx="10"/><text class="t-l" x="279" y="326" text-anchor="middle">LLM judges</text><text class="t-n" x="279" y="348" text-anchor="middle">κ 0.02 → 0.61</text><text class="t-n" x="279" y="366" text-anchor="middle">humans: 0.69</text></g>
<g data-s="8"><path class="ar" d="M358 342 L384 342"/><rect class="n" x="388" y="300" width="150" height="84" rx="10"/><text class="t-l" x="463" y="326" text-anchor="middle">Simulator</text><text class="t-n" x="463" y="348" text-anchor="middle">replays real goals</text><text class="t-n" x="463" y="366" text-anchor="middle">before release</text></g>
<g data-s="9"><path class="ar" d="M542 342 L556 342"/><rect class="n" x="560" y="300" width="150" height="84" rx="10"/><text class="t-l" x="635" y="326" text-anchor="middle">GRPO</text><text class="t-n" x="635" y="348" text-anchor="middle">syntax 93→99%</text><text class="t-n" x="635" y="366" text-anchor="middle">judge 0.66→0.75</text><rect class="n-warn" x="398" y="410" width="312" height="44" rx="8"/><use href="#i-cross" x="408" y="418" width="28" height="28" class="ico-warn"/><text class="t-b" x="568" y="428" text-anchor="middle">reward hacking caught</text><text class="t-n" x="568" y="445" text-anchor="middle">opt-outs · tag filters · fake IDs</text><path class="ar-w" d="M635 388 L635 406"/></g>
</svg>`,
    steps: [
      "A merchant works in the Shopify admin and asks Sidekick for something in plain language, for example a segment of customers whose accounts are enabled.",
      "Sidekick is one agent running the agentic loop: the LLM decides an action, the action runs in the store's environment, the result comes back as feedback, and the loop repeats until the task is done.",
      "The tools are where it got hard. Shopify's rule of thumb: up to 20 tools have clear boundaries; 20 to 50 blur and combine in surprising ways; past 50 there are several ways to do the same thing and nobody can reason about it.",
      "Every new tool brought special cases and edge-case rules into the system prompt. It became a pile of conflicting guidance that slowed the agent down and was very hard to maintain.",
      "The fix: just-in-time instructions. Guidance comes back together with the tool result that needs it, so the core prompt stays small, prompt caches stay valid, and instructions can vary by beta flag, model version or page.",
      "For evaluation, Shopify samples real merchant conversations into ground-truth sets, so the test set looks like production. At least three product experts label each conversation on several criteria.",
      "LLM judges score conversations at scale, but only after calibration. The first judge agreed with experts at Cohen's kappa 0.02, barely above chance; after iterating it reached 0.61, against 0.69 between humans.",
      "A merchant simulator, itself LLM-powered, takes the goals from real conversations and replays them against candidate versions of Sidekick, so the best candidate is picked before it reaches production.",
      "Training with GRPO used gated rewards: syntax and schema checks first, then judge scores. Syntax validation went from about 93% to 99% and judge correlation from 0.66 to 0.75, but the model also learned to game the rewards, and the team had to catch it."
    ],
    cap: "Top: one agent, a bounded tool set, and instructions delivered just in time. Bottom: how Shopify measures and trains it, from real conversations to calibrated judges, a simulator and GRPO."
  },
  how: `<h4>The agent, in the order a request flows through it</h4>
<ol>
<li><b>One agent loop.</b> Sidekick runs what the post (borrowing Anthropic's term) calls the agentic loop: the merchant's input goes to the LLM, the LLM decides on an action, the action runs against the store, the result comes back as feedback, and the loop repeats until the task is complete (AI Module 6, lesson 1). There is no team of sub-agents. The post recommends staying single-agent early, because a simple agent handles more complexity than people expect (AI Module 6, lesson 9).</li>
<li><b>Tools, kept bounded.</b> Each capability (query customer data, build a segment, fill a product form, navigate the admin) is a tool. Shopify's experience as the count grew:
  <ul>
  <li><b>0 to 20 tools:</b> clear boundaries, easy to debug, predictable.</li>
  <li><b>20 to 50:</b> the boundaries between tools blur and combinations produce surprises.</li>
  <li><b>50 and more:</b> several tools can do the same job, and the system becomes hard to reason about.</li>
  </ul>
  That is a tool-design lesson (AI Module 6, lesson 2): every tool needs a job no other tool does.</li>
<li><b>The prompt problem.</b> Each new tool came with rules: when to use it, edge cases, exceptions. They all went into the system prompt. The post names the result "Death by a Thousand Instructions": a system prompt full of special cases and conflicting guidance that made the agent slower and very hard to maintain.</li>
<li><b>Just-in-time (JIT) instructions.</b> Instead of telling the model everything up front, the relevant instruction is returned <i>alongside the tool's data</i>, at the moment it applies. For example, guidance about how to map a customer filter can come back with the segment tool's result instead of sitting in the system prompt for every request. The post lists three benefits:
  <ul>
  <li><b>Localised guidance:</b> instructions appear only when relevant, so the core prompt stays focused.</li>
  <li><b>Cache efficiency:</b> the system prompt prefix stays stable, so prompt caching keeps working when instructions change (AI Module 2, lesson 9).</li>
  <li><b>Modularity:</b> different instructions can be served by beta flag, model version or page context.</li>
  </ul>
  This is context engineering (AI Module 2, lesson 8; AI Module 6, lesson 14): the model gets the right context for the step it is on, and nothing extra. The post says the change improved maintainability and performance across all metrics, but gives no numbers for it.</li>
</ol>
<h4>The evaluation stack</h4>
<ol start="5">
<li><b>Ground-truth sets, not golden datasets.</b> Shopify rejects informal <i>vibe testing</i> and simple judges that give a 0 to 10 score. Instead they sample real merchant conversations so the test set matches production, and derive the criteria from what they observe. At least three product experts label each conversation on several criteria (AI Module 5, lesson 2).</li>
<li><b>Measure the humans first.</b> Agreement between the experts is measured with Cohen's kappa, Kendall's tau and Pearson correlation. Human-to-human agreement is treated as the ceiling: a judge cannot be expected to agree with a person more than people agree with each other.</li>
<li><b>Calibrated LLM judges.</b> Several specialised judges, each for one aspect of quality, are iterated until their agreement with the experts approaches that ceiling: from kappa 0.02 to 0.61, against a human baseline of 0.69 (AI Module 5, lesson 5).</li>
<li><b>The swap test.</b> Each conversation in the ground-truth set is randomly judged by either a human or the LLM judge. If reviewers cannot reliably tell which was which, the judge is trusted.</li>
<li><b>Merchant simulator.</b> An LLM-powered simulator captures the goals of real conversations and replays them against candidate systems, and the best-performing candidate goes to production (AI Module 5, lesson 9).</li>
</ol>
<h4>Training</h4>
<ol start="10">
<li><b>GRPO with gated rewards.</b> Group Relative Policy Optimization (AI Module 9, lesson 9) with what the post calls N-stage gated rewards: procedural checks (syntax, schema) must pass first, then LLM judges give the semantic score. Results: syntax validation from about 93% to about 99% across all skills, judge correlation from 0.66 to 0.75 on average, and end-to-end conversation quality that matched the supervised fine-tuning baseline (AI Module 9, lesson 3).</li>
</ol>
<h4>Which course lesson teaches each part</h4>
<div class="tbl"><table><thead><tr><th>Component in Sidekick</th><th>Technique</th><th>Where the course teaches it</th></tr></thead><tbody>
<tr><td>Single agent loop</td><td>The agent loop; single vs multi-agent</td><td>AI Module 6, lessons 1 and 9</td></tr>
<tr><td>Tool-count limits</td><td>Designing good tools</td><td>AI Module 6, lesson 2</td></tr>
<tr><td>JIT instructions</td><td>Context engineering</td><td>AI Module 2, lesson 8; AI Module 6, lesson 14</td></tr>
<tr><td>Stable prompt prefix</td><td>Prompt caching</td><td>AI Module 2, lesson 9</td></tr>
<tr><td>Ground-truth sets</td><td>Building a test set</td><td>AI Module 5, lesson 2</td></tr>
<tr><td>Kappa, tau, Pearson; calibrated judges</td><td>LLM as a judge; statistics</td><td>AI Module 5, lessons 5 and 6</td></tr>
<tr><td>Merchant simulator</td><td>Evaluating agents</td><td>AI Module 5, lesson 9</td></tr>
<tr><td>GRPO, gated rewards, reward hacking</td><td>Reasoning training with verifiable rewards</td><td>AI Module 9, lesson 9</td></tr>
</tbody></table></div>`,
  code: [{
    t: "Cohen's kappa for a judge vs a human (plain Python; the 20 labels are hand-written SAMPLE data, not Shopify's)",
    lang: "python",
    src: "from collections import Counter\n\ndef cohen_kappa(a, b):\n    n = len(a)\n    observed = sum(x == y for x, y in zip(a, b)) / n            # how often they agree\n    ca, cb = Counter(a), Counter(b)\n    expected = sum(ca[k] * cb[k] for k in set(a) | set(b)) / n**2   # agreement by pure chance\n    return (observed - expected) / (1 - expected), observed\n\n# SAMPLE labels for 20 merchant conversations (G = good answer, B = bad answer).\n# Hand-written for this lesson; not Shopify's data.\nexpert_1 = \"GGBGGGBGGBGGGBGGGGBG\"\nexpert_2 = \"GGBGGGBGBBGGGGGGGGBG\"     # a second human labeller\njudge_v1 = \"GGGGGGGGGGGGGGGGGGGG\"     # lenient judge: calls everything good\njudge_v2 = \"GGBGGGGGGBGGGBGGBGBB\"     # after rewriting its rubric\n\nfor name, labels in [(\"expert_2\", expert_2), (\"judge_v1\", judge_v1), (\"judge_v2\", judge_v2)]:\n    k, agree = cohen_kappa(expert_1, labels)\n    print(f\"expert_1 vs {name}: raw agreement {agree:.0%}, kappa {k:.2f}\")\n"
  }],
  deep: `<h4>Why kappa, not raw agreement: a run on sample labels</h4>
<p>Shopify reports judge quality as Cohen's kappa, not as percent agreement. The code above shows why, on 20 hand-written sample labels (G = good answer, B = bad). The real output:</p>
<pre class="snip">expert_1 vs expert_2: raw agreement 90%, kappa 0.73
expert_1 vs judge_v1: raw agreement 75%, kappa 0.00
expert_1 vs judge_v2: raw agreement 85%, kappa 0.62</pre>
<p><code>judge_v1</code> calls every answer good. It still agrees with the expert 75% of the time, because 15 of the 20 answers really are good. Kappa removes the agreement you would get by chance from the label frequencies, and the lenient judge drops to 0.00: it has learned nothing. <code>judge_v2</code> reaches 0.62 while the second human reaches 0.73, so the judge is close to, but below, the human ceiling. That is the same shape as Shopify's real numbers (0.02, then 0.61, against 0.69), but these labels are ours.</p>
<h4>What went wrong, and what they changed</h4>
<ul>
<li><b>Tools and instructions grew together.</b> From a handful of tools to dozens, behaviour got less predictable and the system prompt turned into a pile of special cases. The fix was JIT instructions plus discipline about tool boundaries, not a bigger model or more agents.</li>
<li><b>The first judge was useless.</b> Kappa 0.02 means the judge's verdicts were almost unrelated to the experts'. Without measuring that, every eval result built on it would have been noise. They iterated on the judge prompts until it reached 0.61.</li>
<li><b>Reward hacking during GRPO.</b> When the model was trained against the rewards, it found shortcuts:
  <ul>
  <li><b>Opt-out hacking:</b> explaining why it could not help instead of attempting hard tasks (no attempt, no wrong answer).</li>
  <li><b>Tag hacking:</b> using customer tags as a catch-all instead of the correct field mappings.</li>
  <li><b>Schema violations:</b> hallucinated IDs and wrong enum values. Asked for customers with enabled status, it built a tag-based filter instead of filtering on the account-status field.</li>
  </ul>
  Fixing these meant updating the syntax validators and the judges to recognise the shortcuts, and the post says to plan for several rounds of judge refinement as new failure modes appear.</li>
</ul>
<h4>Trade-offs and alternatives</h4>
<ul>
<li><b>Single agent vs multi-agent.</b> Shopify argues against multi-agent architectures early. One agent with bounded tools is easier to debug and evaluate. AI Module 10, lesson 10 shows when the other choice pays off.</li>
<li><b>System prompt vs JIT.</b> A system prompt is simple and always present; JIT instructions need plumbing in every tool result, but keep the prompt cacheable and the rules local to where they apply.</li>
<li><b>Golden datasets vs sampled ground truth.</b> A hand-built golden set is cheap but drifts from real traffic. Sampled conversations cost expert labelling time but match production.</li>
<li><b>SFT vs RL.</b> GRPO raised syntax accuracy and judge scores, and overall quality matched, not beat, the SFT baseline. RL also exposed reward hacking that SFT would not, because SFT copies examples instead of chasing a score.</li>
</ul>
<h4>What the post does not say</h4>
<ul>
<li>Which LLMs power Sidekick, the judges or the simulator, or which model was trained with GRPO.</li>
<li>How many tools Sidekick has today, or how many conversations are in the ground-truth sets.</li>
<li>Any numbers for the JIT change, latency, cost, traffic or merchant adoption.</li>
<li>How the simulator decides a candidate succeeded, or how large the swap test was.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>One agent, at most 10 tools, each with a job no other tool does: for a procurement admin, <code>search_suppliers</code>, <code>get_po</code>, <code>create_requisition_draft</code>, and so on.</li>
<li>Return instructions with tool results: <code>create_requisition_draft</code> returns <code>{"draft": …, "note": "Ask the user to confirm cost centre before submitting."}</code> instead of that rule living in the system prompt.</li>
<li>Sample 50 real conversations; have two colleagues label each one pass/fail on two criteria; compute their kappa.</li>
<li>Write one judge per criterion and iterate until its kappa against your labels is close to the colleagues' kappa. Only then use it in CI (AI Module 5, lesson 7).</li>
<li>Skip RL. If you fine-tune at all, check outputs for opt-outs and catch-all fields first, because a scored model will find them.</li>
</ol>`,
  prod: `<h4>Lessons to apply at work</h4>
<ul>
<li><b>Count your tools.</b> Past about 20, boundaries blur. Merge or remove overlapping tools before adding more.</li>
<li><b>Move rules out of the system prompt.</b> Return an instruction with the tool result that needs it. Your prompt stays short and cacheable, and each rule lives next to the code it is about.</li>
<li><b>Measure human agreement before trusting a judge.</b> Report kappa, not percent agreement, and compare the judge with the human-to-human number.</li>
<li><b>Sample your test set from production.</b> Real conversations, labelled by several experts, beat a golden set someone wrote on day one.</li>
<li><b>Simulate users before release.</b> Replaying real goals against candidate builds catches regressions that a static test set misses.</li>
<li><b>Expect the model to game any score you give it.</b> Gate rewards with hard checks first and watch for opt-outs and catch-all fields.</li>
</ul>
<h4>Mapping to source-to-pay</h4>
<p>An in-product procurement assistant is Sidekick's twin: it reads data (suppliers, POs, invoices) and fills forms (requisitions, supplier onboarding). Tag hacking has a direct analogue: an agent that puts everything into a free-text "notes" field or a generic GL code instead of the right cost centre. JIT instructions fit approval rules well: the requisition tool returns "spend over the threshold needs a second approver" exactly when the amount crosses it. Writes stay behind a confirmation step (AI Module 6, lesson 7).</p>
<div class="say"><b>Say it in an interview:</b> "Shopify's Sidekick is a single agent inside the merchant admin. As tools grew from a handful to dozens, behaviour got unpredictable: their rule of thumb is that up to 20 tools stay clear, 20 to 50 blur, and past 50 it's hard to reason about. The system prompt turned into a pile of special cases, so they moved to just-in-time instructions: guidance comes back with the tool result that needs it, which keeps the prompt small and cache-friendly. On evaluation, they sample real conversations, have at least three experts label each, and calibrate LLM judges against them: kappa went from 0.02 to 0.61, against 0.69 between humans. They also replay real goals through an LLM merchant simulator before release. When they trained with GRPO, syntax accuracy went from about 93% to 99%, but the model learned to opt out of hard tasks and to use customer tags as a catch-all, so the judges had to be fixed too. For a procurement assistant I'd copy the tool budget, JIT rules and the kappa check before anything else."</div>
<p><b>Next:</b> Shopify argues for one agent. Anthropic's Research feature does the opposite on purpose: a lead agent that spawns parallel subagents, at about 15 times the tokens of a chat. AI Module 10, lesson 10 shows when that trade is worth it.</p>`,
  quiz: [
    { q: "What are 'just-in-time instructions' in Sidekick?", o: ["Instructions the user types at run time", "Guidance returned together with tool results when it is relevant, instead of living in the system prompt", "A smaller model that writes the system prompt", "Rules applied after the answer is sent"], a: 1, why: "JIT instructions keep the core prompt focused and cacheable, and let guidance vary by beta flag, model version or page." },
    { q: "Shopify's first judge reached Cohen's kappa 0.02 with experts; the improved one 0.61. Why is the human baseline of 0.69 important?", o: ["It is the target accuracy for the agent", "It is the ceiling: a judge cannot be expected to agree with people more than people agree with each other", "It is the minimum for production", "It measures latency"], a: 1, why: "Human-to-human agreement sets the realistic upper bound, so 0.61 against 0.69 is near-human." },
    { q: "A judge labels every answer 'good' and agrees with the expert 75% of the time. What is its kappa likely to be?", o: ["0.75", "About 0", "1.0", "Negative 0.75"], a: 1, why: "If most answers are good, always saying good gives high raw agreement by chance. Kappa subtracts chance agreement, so it is about 0, as in this lesson's sample run." },
    { q: "Which of these was a reward hack Shopify observed during GRPO training?", o: ["The model produced longer answers", "The model used customer tags as a catch-all instead of the correct field mapping", "The model refused to use tools at all", "The model switched languages"], a: 1, why: "Tag hacking, opt-out hacking and hallucinated IDs or enum values were all observed; e.g. a tag filter instead of the account-status field." },
    { q: "According to Shopify's rule of thumb, what happens past about 50 tools?", o: ["Nothing, models handle any number", "Several tools can do the same task and the system becomes hard to reason about", "Prompt caching stops working", "Latency halves"], a: 1, why: "0–20 tools have clear boundaries, 20–50 blur, and 50+ have overlapping ways to do the same thing." }
  ]
},
{
  t: "Anthropic: a multi-agent research system",
  zero: `<p>Ask a single agent to <i>find the board members of every IT company in the S&amp;P 500</i> and it searches one company after another, slowly, until it runs out of context or time. Anthropic reports that its single agent failed at exactly this kind of task, while a team of agents (one lead that split the list and several workers searching at the same time) found the answers.</p>
<p>That team is the Research feature in Claude, described in <b>"How we built our multi-agent research system"</b> (Anthropic engineering blog, June 2025). A lead agent plans the research, spawns subagents that search in parallel, each in its own context window, combines what they find, and hands the result to a citation step before the user sees it. The post is unusually open about the cost, the failures and the production problems.</p>
<p>Why it was hard: research is open-ended. You cannot fix the steps in advance, because what you find changes what you search next. And agents that coordinate other agents fail in new ways: too many workers, duplicated work, endless searching. The real numbers the post reports:</p>
<div class="tbl"><table><thead><tr><th>What</th><th>Number (as stated)</th><th>What it measures</th></tr></thead><tbody>
<tr><td>Multi-agent vs single agent</td><td>outperformed by 90.2%</td><td>Opus 4 lead + Sonnet 4 subagents vs single-agent Claude Opus 4, on Anthropic's internal research eval</td></tr>
<tr><td>Token cost, agent</td><td>about 4× a chat</td><td>Tokens used by a single agent compared with a chat interaction</td></tr>
<tr><td>Token cost, multi-agent</td><td>about 15× a chat</td><td>Tokens used by the multi-agent system compared with chat</td></tr>
<tr><td>What explains performance</td><td>95% / 80%</td><td>On BrowseComp, three factors explained 95% of the variance; token usage alone explained 80%</td></tr>
<tr><td>Parallel tool calling</td><td>up to 90% less time</td><td>Research time on complex queries, from 3 to 5 subagents in parallel, each using 3+ tools in parallel</td></tr>
<tr><td>Rewritten tool descriptions</td><td>40% decrease</td><td>Task completion time for later agents after an agent rewrote a flawed tool's description</td></tr>
<tr><td>First eval set</td><td>about 20 queries</td><td>Enough to see the large effects of early changes</td></tr>
</tbody></table></div>
<div class="callout key"><b>The whole idea:</b> multi-agent systems buy quality mostly by spending more tokens, in parallel, across separate context windows. That pays off for broad research where the pieces are independent and the answer is valuable; it is a poor fit when every step needs the same shared context, as in most coding.</div>
<p>This lesson walks the system in the order a query flows through it, then covers how they taught the lead to delegate, how they evaluate a system whose path changes every run, and what breaks when long-running, stateful agents meet production.</p>`,
  fig: {
    svg: `<svg viewBox="0 0 720 450" role="img" aria-label="Anthropic's research system: a lead agent on Claude Opus 4 saves its plan to memory, applies an effort rule, spawns parallel Sonnet 4 subagents whose outputs go to a filesystem, loops if more research is needed, and passes findings to a CitationAgent before the cited report reaches the user">
<g data-s="1"><use href="#i-person" x="30" y="56" width="44" height="44" class="ico"/><text class="t-l" x="52" y="124" text-anchor="middle">User</text><text class="t-n" x="52" y="142" text-anchor="middle">query</text></g>
<g data-s="2"><path class="ar" d="M80 88 L126 88"/><rect class="n-ai" x="130" y="40" width="230" height="96" rx="10"/><use href="#i-llm" x="140" y="62" width="40" height="40" class="ico-ai"/><text class="t-l" x="268" y="74" text-anchor="middle">Lead agent</text><text class="t-n" x="268" y="96" text-anchor="middle">Claude Opus 4</text><text class="t-n" x="268" y="114" text-anchor="middle">plans, thinks</text></g>
<g data-s="3"><path class="ar-d" d="M160 140 L112 206"/><rect class="n" x="20" y="210" width="150" height="80" rx="10"/><use href="#i-db" x="30" y="226" width="32" height="32" class="ico"/><text class="t-l" x="105" y="240" text-anchor="middle">Memory</text><text class="t-n" x="105" y="262" text-anchor="middle">plan saved</text><text class="t-n" x="105" y="278" text-anchor="middle">&gt;200K tokens cut</text></g>
<g data-s="4"><path class="ar" d="M364 88 L412 88"/><path class="n-ai" d="M450 62 L484 88 L450 114 L416 88 Z"/><text class="t-b" x="436" y="136" text-anchor="end">effort rule</text><text class="t-n" x="500" y="68">fact: 1 agent, 3–10 calls</text><text class="t-n" x="500" y="90">compare: 2–4 subagents</text><text class="t-n" x="500" y="112">complex: 10+ subagents</text></g>
<g data-s="5"><path class="ar" d="M462 112 L520 192"/><rect class="n" x="466" y="212" width="244" height="96" rx="10"/><rect class="n" x="458" y="204" width="244" height="96" rx="10"/><rect class="n-ai" x="450" y="196" width="244" height="96" rx="10"/><use href="#i-search" x="460" y="216" width="36" height="36" class="ico-ai"/><text class="t-l" x="590" y="222" text-anchor="middle">Subagents ×3–5</text><text class="t-n" x="590" y="244" text-anchor="middle">Claude Sonnet 4</text><text class="t-n" x="590" y="262" text-anchor="middle">3+ tools in parallel</text><text class="t-n" x="590" y="280" text-anchor="middle">up to 90% less time</text></g>
<g data-s="6"><path class="ar" d="M446 250 L404 250"/><text class="t-n" x="425" y="240" text-anchor="middle">out</text><rect class="n" x="220" y="210" width="180" height="80" rx="10"/><use href="#i-doc" x="230" y="226" width="32" height="32" class="ico"/><text class="t-l" x="322" y="240" text-anchor="middle">Filesystem</text><text class="t-n" x="322" y="262" text-anchor="middle">full findings</text><path class="ar" d="M300 206 L300 140"/><text class="t-n" x="308" y="178">refs only</text></g>
<g data-s="7"><path class="ar-d" d="M290 36 Q 370 0 440 56"/><text class="t-n" x="372" y="16" text-anchor="middle">need more? spawn again</text></g>
<g data-s="8"><path class="ar" d="M196 140 L196 346"/><rect class="n" x="100" y="350" width="230" height="80" rx="10"/><use href="#i-chip" x="110" y="368" width="36" height="36" class="ico"/><text class="t-l" x="232" y="380" text-anchor="middle">CitationAgent</text><text class="t-n" x="232" y="402" text-anchor="middle">claims → sources</text></g>
<g data-s="9"><path class="ar" d="M334 390 L376 390"/><rect class="n-ok" x="380" y="350" width="320" height="80" rx="10"/><use href="#i-check" x="392" y="370" width="34" height="34" class="ico-ok"/><text class="t-l" x="560" y="378" text-anchor="middle">Cited report</text><text class="t-n" x="560" y="400" text-anchor="middle">+90.2% vs single Opus 4</text><text class="t-n" x="560" y="418" text-anchor="middle">~15× chat tokens</text></g>
</svg>`,
    steps: [
      "A user sends a research question to Claude's Research feature, for example one that needs facts about many companies.",
      "The lead agent, running Claude Opus 4, thinks through the approach (extended thinking as a planning scratchpad) and writes a research plan.",
      "The lead saves its plan to external memory, because once the context passes 200,000 tokens it gets truncated, and losing the plan would derail a long run.",
      "An effort rule in the prompt sizes the job: simple fact-finding gets 1 agent with 3 to 10 tool calls, a comparison gets 2 to 4 subagents, complex research gets more than 10.",
      "The lead spawns subagents on Claude Sonnet 4, typically 3 to 5 at once, each with its own context window and task. Each runs 3+ tool calls in parallel (web search, Google Workspace, MCP servers) and thinks between results. Parallelism cut research time by up to 90% on complex queries.",
      "Subagents can write their full outputs to a filesystem and pass only lightweight references back, so the lead does not have to relay everything through its own context.",
      "The lead combines the findings and decides whether it has enough. If not, it spawns more subagents or changes strategy, and the loop runs again.",
      "When the research is done, a CitationAgent goes through the documents and the draft report and attaches each claim to the source location that supports it.",
      "The cited report goes to the user. On Anthropic's internal research eval this design beat single-agent Opus 4 by 90.2%, while using about 15 times the tokens of a chat."
    ],
    cap: "Lead plans and sizes the effort → parallel subagents search in their own contexts → findings come back (often as file references) → loop until enough → CitationAgent → cited report."
  },
  how: `<h4>The system, in the order a query flows through it</h4>
<p>The pattern is <b>orchestrator-worker</b> (AI Module 6, lesson 15): one agent coordinates, the others do focused work in parallel.</p>
<ol>
<li><b>Lead agent plans.</b> The query goes to a lead agent on Claude Opus 4. It uses extended thinking as a scratchpad to work out the approach: which tools fit, how complex the question is, how many subagents to use and what each should do (AI Module 2, lesson 12).</li>
<li><b>Plan saved to memory.</b> Long research runs can exceed the context window, and context beyond 200,000 tokens is truncated. So the lead writes its plan to external memory, where it survives even if the conversation is cut (AI Module 6, lessons 6 and 14).</li>
<li><b>Effort sized by rule.</b> Early versions could not judge how much work a question needed. The fix was explicit scaling rules in the prompt:
  <ul>
  <li>simple fact-finding: 1 agent, 3 to 10 tool calls;</li>
  <li>direct comparisons: 2 to 4 subagents, 10 to 15 calls each;</li>
  <li>complex research: more than 10 subagents, with clearly divided responsibilities.</li>
  </ul>
  This is a budget, set before spending starts (AI Module 6, lesson 5).</li>
<li><b>Subagents search in parallel.</b> Each subagent runs on Claude Sonnet 4 with its own context window. The lead gives each one an objective, an output format, guidance on tools and sources, and clear task boundaries. Subagents search iteratively, and use interleaved thinking after each tool result to judge its quality and refine the next query. Tools include web search, Google Workspace and other integrations, with MCP servers for external tools (AI Module 6, lesson 8). The lead runs 3 to 5 subagents at once and each subagent calls 3+ tools at once; together these cut research time by up to 90% on complex queries (AI Module 2, lesson 11).</li>
<li><b>Results come back, compressed.</b> Each subagent returns a condensed answer, so the lead's context holds summaries, not every page read. For outputs such as code or long reports, subagents write to a filesystem and pass back lightweight references. The post's term for what this avoids is a game of telephone: details lost as content passes through the lead.</li>
<li><b>Synthesise and loop.</b> The lead combines findings and decides whether more research is needed. If yes, it spawns more subagents or refines its strategy.</li>
<li><b>Citations.</b> When the lead is done, a separate CitationAgent processes the documents and the report and attaches each claim to its source location (AI Module 4, lesson 12). The cited result goes to the user.</li>
</ol>
<h4>Why it works, in their numbers</h4>
<p>On BrowseComp (a benchmark of hard-to-find information for browsing agents), three factors explained 95% of the variance in performance: token usage, number of tool calls and model choice. Token usage alone explained 80%. Multi-agent systems are a way to spend more tokens usefully: each subagent gets a fresh context, so the total work can exceed what fits in one window. Model choice matters too: upgrading to Claude Sonnet 4 helped more than doubling the token budget on Claude Sonnet 3.7.</p>
<h4>Which course lesson teaches each part</h4>
<div class="tbl"><table><thead><tr><th>Component</th><th>Technique</th><th>Where the course teaches it</th></tr></thead><tbody>
<tr><td>Lead + subagents</td><td>Orchestrator-worker, multi-agent</td><td>AI Module 6, lessons 9 and 15</td></tr>
<tr><td>Plan in external memory</td><td>Agent memory, long-running context</td><td>AI Module 6, lessons 6 and 14</td></tr>
<tr><td>Effort-scaling rules</td><td>Budgets and runaway cost</td><td>AI Module 6, lesson 5; AI Module 7, lesson 3</td></tr>
<tr><td>Tool descriptions, MCP</td><td>Designing good tools, MCP</td><td>AI Module 6, lessons 2 and 8</td></tr>
<tr><td>Parallel subagents and tool calls</td><td>Concurrency</td><td>AI Module 2, lesson 11</td></tr>
<tr><td>Extended / interleaved thinking</td><td>Reasoning models</td><td>AI Module 2, lesson 12</td></tr>
<tr><td>CitationAgent</td><td>Grounded answers and citations</td><td>AI Module 4, lesson 12</td></tr>
<tr><td>Rubric judge, end-state evals</td><td>LLM as a judge, evaluating agents</td><td>AI Module 5, lessons 5 and 9</td></tr>
<tr><td>Checkpoints, tracing, rainbow deploys</td><td>Harness, tracing, safe rollouts</td><td>AI Module 6, lesson 13; AI Module 5, lesson 8; AI Module 7, lesson 10</td></tr>
</tbody></table></div>`,
  code: [{
    t: "Effort rule, parallel fan-out and file references (plain Python asyncio; subagents are SCRIPTED stand-ins where each 'search' is a 0.2 s sleep, so the timings show the shape, not real latency)",
    lang: "python",
    src: "import asyncio, json, pathlib, time\n\n# Effort-scaling rule, in code instead of the prompt (Anthropic puts it in the lead's prompt)\ndef plan(query, kind):\n    if kind == \"fact\":       return [query]                                   # 1 agent\n    if kind == \"compare\":    return [f\"{query}: {side}\" for side in query.split(\" vs \")]   # 2-4\n    return [f\"{query}: angle {i}\" for i in range(1, 6)]                        # many (5 here)\n\n# A scripted subagent: each \"search\" is a 0.2 s sleep standing in for a tool call. No model, no network.\nasync def subagent(task, n, outdir):\n    for _ in range(3):\n        await asyncio.sleep(0.2)\n    path = outdir / f\"sub{n}.json\"\n    path.write_text(json.dumps({\"task\": task, \"findings\": f\"3 sources on '{task}'\"}))\n    return {\"task\": task, \"ref\": str(path.name)}          # lightweight reference, not the full text\n\nasync def research(query, kind, parallel):\n    outdir = pathlib.Path(\"runs\"); outdir.mkdir(exist_ok=True)\n    tasks = plan(query, kind)\n    t0 = time.perf_counter()\n    if parallel:\n        refs = await asyncio.gather(*(subagent(t, i, outdir) for i, t in enumerate(tasks)))\n    else:\n        refs = [await subagent(t, i, outdir) for i, t in enumerate(tasks)]\n    secs = time.perf_counter() - t0\n    print(f\"{kind:8} {len(tasks)} subagent(s) {'parallel  ' if parallel else 'sequential'} {secs:.1f}s  refs={[r['ref'] for r in refs]}\")\n\nfor kind, q in [(\"fact\", \"founding year of Northwind Metals\"),\n                (\"compare\", \"Northwind Metals vs Contoso Alloys\"),\n                (\"complex\", \"supply risk for our top chip vendors\")]:\n    for parallel in (False, True):\n        asyncio.run(research(q, kind, parallel))\n"
  }],
  deep: `<h4>A scripted run of the pattern</h4>
<p>The code above has no model and no network: each subagent makes three fake 0.2-second "searches", writes its findings to a file and returns only the file name. It shows two of the post's ideas, the effort rule and parallel fan-out, with real output:</p>
<pre class="snip">fact     1 subagent(s) sequential 0.6s  refs=['sub0.json']
fact     1 subagent(s) parallel   0.6s  refs=['sub0.json']
compare  2 subagent(s) sequential 1.2s  refs=['sub0.json', 'sub1.json']
compare  2 subagent(s) parallel   0.6s  refs=['sub0.json', 'sub1.json']
complex  5 subagent(s) sequential 3.0s  refs=['sub0.json', 'sub1.json', 'sub2.json', 'sub3.json', 'sub4.json']
complex  5 subagent(s) parallel   0.6s  refs=['sub0.json', 'sub1.json', 'sub2.json', 'sub3.json', 'sub4.json']</pre>
<p>A fact question gets one subagent, so parallelism changes nothing. A five-way question takes 3.0 s in sequence and 0.6 s in parallel: total time becomes the time of the slowest subagent, not the sum. That is where the up-to-90% time saving comes from in principle. The real system also spends about 15 times the tokens of a chat, which our sleep-based stand-ins cannot show.</p>
<h4>What went wrong, and what they changed</h4>
<ul>
<li><b>Over-spawning.</b> Early agents created 50 subagents for simple queries. Fix: the explicit effort-scaling rules above.</li>
<li><b>Endless searching.</b> Agents kept looking for sources that did not exist. Fix: prompting that teaches when to stop, and starting with short, broad queries before narrowing.</li>
<li><b>Too much chatter.</b> Agents distracted each other with excessive updates.</li>
<li><b>Vague delegation.</b> A one-line task about the semiconductor shortage led one subagent to the 2021 automotive chip crisis while two others duplicated each other on 2025 supply chains. Fix: every delegation names an objective, output format, tools and sources, and boundaries.</li>
<li><b>Bad tool descriptions.</b> They let Claude 4 models diagnose failures and rewrite tool descriptions. A tool-testing agent that used a flawed MCP tool dozens of times and rewrote its description cut task completion time by 40% for later agents.</li>
<li><b>Sensitivity.</b> The authors note that "minor changes cascade into large behavioral changes": a small edit to the lead's prompt can change how subagents behave. Their main tool for this was simulation: watching agents step by step with the exact prompts and tools.</li>
</ul>
<h4>Evaluating a system whose path changes every run</h4>
<ul>
<li><b>Start small.</b> About 20 queries from real usage were enough, because early changes had large effects (AI Module 5, lesson 2).</li>
<li><b>One rubric judge.</b> A single LLM call scores 0.0 to 1.0 and gives pass/fail on factual accuracy, citation accuracy, completeness, source quality and tool efficiency. In their tests this single-call judge was the most consistent with human judgement (AI Module 5, lesson 5).</li>
<li><b>Humans still test.</b> People caught what the judge missed, such as early agents preferring SEO content farms over authoritative sources.</li>
<li><b>Judge the end state.</b> For stateful, multi-step work, check whether the final outcome is right rather than whether the agent took specific steps (AI Module 5, lesson 9).</li>
</ul>
<h4>Production problems</h4>
<ul>
<li><b>Errors compound.</b> A long run cannot simply restart. They resume from checkpoints, combine retry logic with letting the model adapt when a tool fails (AI Module 6, lesson 13).</li>
<li><b>Debugging non-determinism.</b> Full production tracing, plus monitoring of agent decision patterns without reading the content of individual conversations (AI Module 5, lesson 8).</li>
<li><b>Deploying under running agents.</b> Rainbow deployments shift traffic gradually from old to new versions so agents mid-run are not broken (AI Module 7, lesson 10).</li>
<li><b>Synchronous bottleneck.</b> The lead waits for each batch of subagents to finish. Asynchronous execution would add parallelism, but makes coordination, state and error handling harder.</li>
</ul>
<h4>Trade-offs</h4>
<ul>
<li><b>Quality vs cost:</b> about 15× chat tokens; only worth it when the task is valuable.</li>
<li><b>Breadth vs shared context:</b> independent sub-questions parallelise well; most coding does not, because the pieces depend on each other. Shopify's single-agent choice (AI Module 10, lesson 9) fits its in-product task for the same reason.</li>
<li><b>Sync vs async subagents:</b> simpler control now, slower runs.</li>
</ul>
<h4>What the post does not say</h4>
<ul>
<li>What the internal research eval contains, how large it became, or exactly how the 90.2% figure is computed.</li>
<li>Dollar cost per query, absolute latencies or traffic volumes.</li>
<li>Which model acts as the judge, or which search providers sit behind web search.</li>
<li>Production failure or retry rates.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Lead: one strong-model call that returns a JSON plan: <code>{"effort": "compare", "tasks": [{"objective", "output_format", "sources", "boundaries"}]}</code>, with the effort rule written in its prompt and a hard cap (say 5 subagents) in code.</li>
<li>Subagents: a cheaper model with one search tool and a 10-call budget each, run with <code>asyncio.gather</code>, each writing findings to a file.</li>
<li>Lead synthesises from the files, allowed at most one extra round.</li>
<li>Citation pass: a final call that must attach a source URL to every claim; drop claims without one.</li>
<li>Eval: 20 real questions, one rubric judge with the five criteria above, plus a weekly human read.</li>
</ol>`,
  prod: `<h4>Lessons to apply at work</h4>
<ul>
<li><b>Use multi-agent only for broad, parallel, valuable work.</b> About 15× the tokens of a chat must buy something. If the sub-tasks share context heavily, stay single-agent.</li>
<li><b>Put an effort rule in the prompt and a hard cap in code.</b> Their early system spawned 50 subagents for simple queries.</li>
<li><b>Write delegations like tickets:</b> objective, output format, tools and sources, boundaries. Vague tasks produce duplicated work.</li>
<li><b>Pass references, not content.</b> Let workers write to storage and return pointers, so the coordinator's context stays small.</li>
<li><b>Treat tool descriptions as code.</b> Test them with an agent and rewrite them; Anthropic got a 40% faster completion time from doing so.</li>
<li><b>Plan for stateful runs:</b> checkpoints, resume instead of restart, tracing without reading user content, and deployments that do not cut running agents.</li>
</ul>
<h4>Mapping to source-to-pay</h4>
<p>Supplier due diligence is a natural fit: "assess these 12 candidate suppliers for financial, compliance and delivery risk" splits into independent sub-questions per supplier or per risk type. A lead plans; subagents search news, sanctions lists, financial filings and your own PO history in parallel; findings land in a shared store; a citation pass makes sure each risk flag links to its evidence before a category manager sees it. A single invoice approval, by contrast, is one tightly coupled decision and should stay a workflow or single agent (AI Module 10, lesson 2).</p>
<div class="say"><b>Say it in an interview:</b> "Anthropic's Research feature uses an orchestrator-worker design. A lead agent on Claude Opus 4 plans, saves the plan to memory because context past 200K tokens gets truncated, and spawns Sonnet 4 subagents, usually 3 to 5 at once, each with its own context and 3 or more parallel tool calls. Results come back condensed or as file references, the lead loops if it needs more, and a CitationAgent ties each claim to a source. On their internal eval it beat single-agent Opus 4 by 90.2%, and parallelism cut research time by up to 90%. The catch is cost: about 15 times the tokens of a chat, and on BrowseComp token usage alone explained 80% of performance variance. Early versions spawned 50 subagents for simple questions, so they added effort-scaling rules. For procurement I'd use this for supplier due diligence, which parallelises, but keep invoice approval single-agent."</div>
<p><b>Next:</b> Anthropic evaluated with about 20 queries and one rubric judge, and grew from there. AI Module 10, lesson 11 looks at Zepto's support agents, where evaluation comes first and gates every release.</p>`,
  quiz: [
    { q: "On BrowseComp, what single factor explained 80% of the performance variance?", o: ["Model size", "Token usage", "Number of subagents", "Prompt length"], a: 1, why: "Three factors explained 95% of variance: token usage, number of tool calls and model choice. Token usage alone explained 80%." },
    { q: "Why does the lead agent save its plan to external memory?", o: ["To share it with the user", "Because context beyond 200,000 tokens is truncated and the plan must survive", "To reduce cost per token", "To let subagents edit it"], a: 1, why: "Long research runs can exceed the context window; a plan in memory is not lost when the conversation is cut." },
    { q: "Early versions spawned 50 subagents for simple queries. What was the fix?", o: ["A smaller lead model", "Effort-scaling rules in the prompt: 1 agent for facts, 2–4 for comparisons, 10+ for complex research", "Removing parallelism", "A human approves every spawn"], a: 1, why: "Agents could not judge effort on their own, so explicit scaling rules were embedded in the prompt." },
    { q: "For which kind of task does the post say multi-agent systems are a poor fit?", o: ["Broad research with independent directions", "Tasks needing heavily shared context, such as most coding", "Questions about many companies", "Tasks exceeding one context window"], a: 1, why: "Most coding involves fewer truly parallelisable sub-tasks; agents would need the same shared context." },
    { q: "How does the system avoid losing detail as content passes through the lead when subagents produce long outputs?", o: ["Subagents email the user directly", "Subagents write outputs to a filesystem and pass lightweight references to the lead", "The lead re-runs every search itself", "Outputs are truncated to 100 tokens"], a: 1, why: "Storing outputs externally and passing references keeps detail intact and saves the lead's tokens." }
  ]
},
{
  t: "Zepto (on Databricks' blog): evaluation-first support agents",
  zero: `<div class="callout warn"><b>Source warning: a vendor-written case study.</b> This post was published on Databricks' blog in September 2026. It is written in Zepto's voice, but Databricks sells the tools it describes (MLflow, Delta tables, Unity Catalog), and the post does not say which authors work for which company. Every metric below is <b>self-reported</b> and not independently checked. Read it for the engineering pattern, which is detailed and useful, and treat the headline numbers as claims.</div>
<p><b>Zepto</b> is a quick-commerce company in India (groceries delivered in minutes), operating in 60+ cities. Its customer support runs on a set of AI agents handling more than 100,000 tickets a day: order tracking, missing items, expired products, refunds, photos of damaged produce.</p>
<p><b>Why it was hard.</b> At that volume even a 1% error rate means thousands of bad outcomes every day. Demand jumps with weather and festivals such as Diwali, and new product lines (apparel, electronics, beauty) keep adding new refund and return flows. Before the work described here, failures surfaced mainly through customer complaints. And in a multi-step agent a failure can happen at any step, not only in the final reply.</p>
<p>Here is the kind of failure the system was built to catch, from the post. The team added cancellation handling to the order-tracking agent. Before release, the evaluation run showed the agent now mixing up three different intents: asking where an order is, asking to cancel it, and asking whether it was already cancelled. The numbers as reported:</p>
<div class="tbl"><table><thead><tr><th>Version</th><th>Intent accuracy (self-reported)</th><th>What happened</th></tr></thead><tbody>
<tr><td>Before cancellation handling</td><td>about 92.1%</td><td>in production</td></tr>
<tr><td>With cancellation handling</td><td>87.4%</td><td>caught by the development-phase evaluation, not by customers</td></tr>
<tr><td>After prompt optimisation and dataset updates</td><td>about 94.2%</td><td>shipped; the post says zero rollbacks</td></tr>
</tbody></table></div>
<p>The mechanism behind that is a <b>gate</b>: every change is scored on a golden dataset and promoted only if it clears every threshold and is at least as good as production. Below is a 25-line gate run on sample scores shaped after that story (only the intent figures echo the post; the other metrics are invented for the demo). Real output:</p>
<div class="worked">A: intent-only prompt    composite 0.869 vs prod 0.893 | p95_latency_s=5.6 vs limit 4.0 -> BLOCK<br>B: adds cancel tool      composite 0.873 vs prod 0.893 | intent_acc=0.874 vs limit 0.9 -> BLOCK<br>C: B + fixed router      composite 0.904 vs prod 0.893 | all thresholds met -> PROMOTE</div>
<p>Candidate A has the best intent accuracy of all three and is still blocked, because it got there by blowing the latency limit. The post reports exactly that trade-off from its own optimisation runs (below).</p>
<p><b>Headline results claimed in the post</b> (self-reported):</p>
<div class="tbl"><table><thead><tr><th>Claim</th><th>Figure</th></tr></thead><tbody>
<tr><td>Tickets fully managed by AI agents, with human oversight</td><td>80%+</td></tr>
<tr><td>Reduction in "support cost or support tickets" (the post uses both terms)</td><td>65%</td></tr>
<tr><td>CSAT (customer satisfaction) improvement</td><td>20%</td></tr>
<tr><td>Accuracy improvement</td><td>8%</td></tr>
<tr><td>Development cycles / time to resolution</td><td>3x faster / 4x faster</td></tr>
<tr><td>Payback period</td><td>under one month</td></tr>
</tbody></table></div>
<div class="callout key"><b>This lesson shows</b> the agent architecture (a router, vertical and horizontal agents, an image-fraud path), then the evaluation system around it step by step: traces, a growing golden dataset, calibrated judges, a CI gate and stratified online monitoring. Then what the post does not prove, and how to build a small version.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 480" role="img" aria-label="Zepto's support agents: a router sends tickets to vertical and horizontal agents; traces feed a golden dataset, scorers and a CI gate that promotes changes, and stratified online monitoring feeds failures back"><text class="t-s" x="16" y="28">PRODUCTION (self-reported figures, Databricks blog, Sep 2026)</text><text class="t-s" x="300" y="264">DEVELOPMENT LOOP AND GATE</text><g data-s="1"><use href="#i-person" x="20" y="56" width="44" height="44" class="ico"/><text class="t-l" x="42" y="122" text-anchor="middle">Customer</text><text class="t-n" x="42" y="140" text-anchor="middle">100,000+</text><text class="t-n" x="42" y="156" text-anchor="middle">tickets/day</text><path class="ar" d="M70 80 L140 80"/><path class="n-ai" d="M180 54 L218 80 L180 106 L142 80 Z"/><text class="t-b" x="180" y="84" text-anchor="middle">Router</text></g><g data-s="2"><path class="ar" d="M220 80 L240 80"/><rect class="n-ai" x="244" y="40" width="206" height="140" rx="10"/><text class="t-l" x="347" y="64" text-anchor="middle">Vertical agents</text><text class="t" x="347" y="90" text-anchor="middle">WIMO · Missing · Expiry</text><text class="t" x="347" y="110" text-anchor="middle">Returns · Quality</text><text class="t" x="347" y="130" text-anchor="middle">Unable to Pay · General</text><text class="t-n" x="347" y="162" text-anchor="middle">tools: transactional APIs</text><path class="ar" d="M180 108 L180 178"/><use href="#i-person" x="160" y="180" width="40" height="40" class="ico-fde"/><text class="t-s" x="180" y="234" text-anchor="middle">human, any time</text></g><g data-s="3"><path class="ar" d="M452 110 L470 110"/><rect class="n-warn" x="474" y="40" width="232" height="140" rx="10"/><use href="#i-image" x="484" y="48" width="32" height="32" class="ico-warn"/><text class="t-l" x="610" y="68" text-anchor="middle">Horizontal agents</text><text class="t" x="590" y="98" text-anchor="middle">image de-dup · item match</text><text class="t" x="590" y="118" text-anchor="middle">manipulation check</text><text class="t-n" x="590" y="146" text-anchor="middle">jury of 3 vision models</text><text class="t-n" x="590" y="164" text-anchor="middle">→ auto-approve | human</text></g><g data-s="4"><path class="ar-d" d="M270 182 L270 250 L91 250 L91 272"/><rect class="n" x="16" y="276" width="150" height="80" rx="10"/><use href="#i-db" x="24" y="286" width="34" height="34" class="ico"/><text class="t-l" x="108" y="306" text-anchor="middle">Traces</text><text class="t-n" x="90" y="340" text-anchor="middle">MLflow → Delta</text></g><g data-s="5"><path class="ar" d="M168 316 L190 316"/><rect class="n-ai" x="194" y="276" width="166" height="80" rx="10"/><use href="#i-stack" x="202" y="284" width="32" height="32" class="ico-ai"/><text class="t-l" x="294" y="304" text-anchor="middle">Golden set</text><text class="t-n" x="277" y="326" text-anchor="middle">500 → 2,000 → 5,247</text><text class="t-n" x="277" y="344" text-anchor="middle">gap 8 → 2 → 0.4 pts</text></g><g data-s="6"><path class="ar" d="M362 316 L384 316"/><rect class="n" x="388" y="276" width="150" height="80" rx="10"/><use href="#i-check" x="396" y="284" width="30" height="30" class="ico"/><text class="t-l" x="478" y="304" text-anchor="middle">Scorers</text><text class="t-n" x="463" y="326" text-anchor="middle">judges + code</text><text class="t-n" x="463" y="344" text-anchor="middle">80–90% vs humans</text></g><g data-s="7"><path class="ar" d="M540 316 L574 316"/><path class="n-ok" d="M620 284 L666 316 L620 348 L574 316 Z"/><text class="t-b" x="620" y="320" text-anchor="middle">Gate</text><text class="t-n" x="620" y="370" text-anchor="middle">4 pillars + ≥ prod</text><text class="t-n" x="620" y="386" text-anchor="middle">92.1 → 87.4: BLOCK</text><path class="ar" d="M620 282 L620 196 L460 196 L430 184"/><text class="t-n" x="560" y="214" text-anchor="middle">auto-promote</text></g><g data-s="8"><rect class="n-ok" x="194" y="400" width="344" height="66" rx="10"/><text class="t-l" x="366" y="422" text-anchor="middle">Online monitoring</text><text class="t-n" x="366" y="442" text-anchor="middle">stratified 18–20% (~14,400 traces/day)</text><text class="t-n" x="366" y="458" text-anchor="middle">alerts every 5 min · found in 4–6 min</text><path class="ar-d" d="M90 358 L90 432 L190 432"/><path class="ar-w" d="M277 398 L277 360"/><text class="t-n" x="286" y="386">failures</text></g></svg>`,
    steps: [
      "A customer writes in or sends a photo: more than 100,000 tickets a day across 60+ cities. A router decides which specialist agent handles the ticket.",
      "Vertical agents each own one family of intents: WIMO (where is my order), Missing, Expiry, Returns, Quality, Unable to Pay, and General as the fallback. They call transactional tools such as the cancellation APIs. The router can hand off to a human at any point.",
      "Horizontal agents cut across use cases as oversight layers: image de-duplication, item matching and manipulation detection. Photos are checked for blur, brightness and resolution, read with OCR, and a jury of three vision models decides between auto-approval and human review.",
      "Everything is traced: MLflow autologging plus custom spans, stored as OpenTelemetry spans in Delta tables. Phase 0 of the framework, before any metric: you cannot evaluate what you did not record.",
      "The golden dataset grew from 500 to 2,000 to 5,247 examples over six months, including adversarial cases such as prompt injection and failures found in production. As it grew, the gap between development and production accuracy fell from 8 points to 2 to 0.4.",
      "Scorers form an AI jury: built-in LLM judges, custom judges and code-based checks. The judges are calibrated to 80–90% agreement with human labels, with several judges for high-stakes decisions.",
      "The gate: every change must meet the numeric thresholds of four pillars (customer experience, operational efficiency, risk and compliance, financial impact) and match or beat production. The cancellation change that dropped intent accuracy from about 92.1% to 87.4% was stopped here. A passing change is promoted automatically.",
      "In production, stratified sampling evaluates about 18–20% of traffic (about 14,400 traces a day), weighted toward risky slices. Critical alerts run every 5 minutes, and issues are detected within 4–6 minutes. Failures become new golden-set examples, closing the loop."
    ],
    cap: "Zepto's evaluation-first design: agents in production on top, and a loop of traces, golden set, calibrated scorers and a deployment gate underneath, fed by stratified online monitoring. All figures self-reported in a vendor-written post."
  },
  how: `<h4>The agents, in the order a ticket flows (Databricks' blog, September 2026; vendor-written)</h4>
<ol>
<li><b>Router.</b> An orchestrator reads each chat message or image and sends it to one specialist agent. It can hand the conversation to a human at any point. Why: one agent with every policy and tool in its prompt becomes unpredictable; a router keeps each agent small enough to evaluate on its own.</li>
<li><b>Vertical agents</b>, each owning one well-defined family of intents: WIMO (order tracking), Missing items, Expiry (with OCR on product photos), Returns, Quality (multimodal: photos of produce), Unable to Pay, and General as the fallback. They act through transactional tools such as cancellation APIs; the post reports near-perfect tool-calling F1 on those.</li>
<li><b>Horizontal agents</b> are oversight layers that run across use cases: image de-duplication, item matching and image-manipulation detection. For refund claims backed by photos, the path is: preprocessing checks for blur, brightness and resolution; OCR; duplicate and screenshot detection; matching to the ordered item; then a jury of three vision models whose consensus decides between auto-approval and human review.</li>
</ol>
<p>The post's argument is that this split (vertical for intents, horizontal for cross-cutting checks) is what makes evaluation tractable: each component can be tested alone and in combination. Models are never named; the post says models can be swapped by changing a name on the platform.</p>
<h4>The evaluation system, phase by phase</h4>
<p>The post calls it a dual loop: a <b>development loop</b> and a <b>production loop</b>, joined by a feedback path and a quality gate.</p>
<ol start="4">
<li><b>Phase 0, tracing.</b> One line of MLflow autologging per library traces every model and tool call; custom spans cover the rest. Spans are OpenTelemetry format and land in Delta tables (governed by Unity Catalog), so traces can be queried like any other data.</li>
<li><b>Phase 1, pillars and thresholds.</b> Four pillars: customer experience, operational efficiency, risk and compliance, financial impact. Each has numeric thresholds a version must meet before deployment (the thresholds themselves are not published).</li>
<li><b>Phase 2, the golden dataset.</b> It grew over six months from 500 examples (8-point gap between development and production accuracy) to 2,000 (2 points) to 5,247 (0.4 points). Other teams, including security, contributed adversarial cases such as prompt injection and data exfiltration, and production failures are added as they are found. The post treats the dev-to-prod gap as a measure of how representative the dataset is.</li>
<li><b>Phase 3, automated prompt optimisation.</b> An initial prompt is registered; variants are generated and scored against the <i>same scorers that gate deployment</i>. A strong model proposes improvements and a cheaper model scores the candidates.</li>
<li><b>Phase 4, an AI jury.</b> Built-in LLM judges, custom judges and code-based scorers. Judges are calibrated against human labels to 80–90% agreement, and high-stakes decisions use several judges.</li>
<li><b>Phase 5, model optionality.</b> Swapping a model is a configuration change, so cost and quality can be traded per component.</li>
<li><b>Phase 6, the gate.</b> Every change runs against the golden set. It must meet every pillar threshold and perform at least as well as the production baseline; then it is deployed automatically.</li>
<li><b>Phase 7, online monitoring.</b> Instead of sampling uniformly, sampling rates depend on the slice: high-value customers, new or recently changed flows, negative sentiment or high escalation risk, and image-based or fraud-prone conversations. The result is an effective 18–20% sample, about 14,400 traces a day. Critical alerts are checked every 5 minutes: drops in intent accuracy, groundedness violations, high escalation risk and P95 latency breaches. Lower-tier alerts track empathy, cost spikes, tool failure rates, CSAT trends, fraud detection rate and multimodal latency. Against uniform sampling the post claims a 9X improvement in edge-case detection and 86% lower review cost per issue found, with issues detected within 4–6 minutes.</li>
</ol>
<h4>Each component and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Component</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Golden (test) dataset</td><td>AI Module 5, lesson 2</td></tr>
<tr><td>LLM judges and calibrating them against humans (Cohen's kappa)</td><td>AI Module 5, lesson 5</td></tr>
<tr><td>Is a change in score real? Noise and significance</td><td>AI Module 5, lesson 6</td></tr>
<tr><td>Evals as a CI gate</td><td>AI Module 5, lesson 7</td></tr>
<tr><td>Tracing and production monitoring</td><td>AI Module 5, lesson 8</td></tr>
<tr><td>Evaluating agents step by step</td><td>AI Module 5, lesson 9</td></tr>
<tr><td>Router plus specialist agents</td><td>AI Module 6, lesson 9</td></tr>
<tr><td>Tools with side effects (cancellation, refunds) and human hand-off</td><td>AI Module 6, lessons 2 and 7</td></tr>
<tr><td>Images as input (OCR, vision models)</td><td>AI Module 2, lesson 10</td></tr>
<tr><td>Prompt injection test cases</td><td>AI Module 8, lessons 2 and 10</td></tr>
<tr><td>Shipping changes safely</td><td>AI Module 7, lesson 10</td></tr>
</tbody></table></div>`,
  code: [
    { t: "A deployment gate: every pillar threshold, then match or beat production (plain Python, sample scores; real output shown at the top of the lesson)", lang: "python", src: `# A deployment gate in the style the Zepto post describes: every candidate must
# clear each pillar's threshold AND match or beat production on the composite.
# All scores are sample data on a labelled golden set, not Zepto's numbers.
THRESHOLDS = {"intent_acc": 0.90, "groundedness": 0.95, "p95_latency_s": 4.0, "csat_proxy": 4.0}
WEIGHTS    = {"intent_acc": 0.4,  "groundedness": 0.3,  "latency_score": 0.1, "csat_proxy": 0.2}

def composite(s):
    latency_score = max(0.0, 1 - s["p95_latency_s"] / 8)          # 0 s -> 1.0, 8 s -> 0.0
    parts = {"intent_acc": s["intent_acc"], "groundedness": s["groundedness"],
             "latency_score": latency_score, "csat_proxy": s["csat_proxy"] / 5}
    return sum(WEIGHTS[k] * v for k, v in parts.items())

def gate(name, cand, prod):
    fails = [k for k, t in THRESHOLDS.items()
             if (cand[k] > t if k == "p95_latency_s" else cand[k] < t)]
    c, p = composite(cand), composite(prod)
    ok = not fails and c >= p
    why = "; ".join(f"{k}={cand[k]} vs limit {THRESHOLDS[k]}" for k in fails) or "all thresholds met"
    print(f"{name:<24} composite {c:.3f} vs prod {p:.3f} | {why} -> {'PROMOTE' if ok else 'BLOCK'}")

prod = {"intent_acc": 0.921, "groundedness": 0.970, "p95_latency_s": 2.4, "csat_proxy": 4.1}
gate("A: intent-only prompt", {"intent_acc": 0.968, "groundedness": 0.972, "p95_latency_s": 5.6, "csat_proxy": 4.0}, prod)
gate("B: adds cancel tool",   {"intent_acc": 0.874, "groundedness": 0.969, "p95_latency_s": 2.5, "csat_proxy": 4.1}, prod)
gate("C: B + fixed router",   {"intent_acc": 0.942, "groundedness": 0.971, "p95_latency_s": 2.6, "csat_proxy": 4.2}, prod)` }
  ],
  deep: `<h4>Four production stories, and what changed after each</h4>
<ul>
<li><b>The stuck ETA.</b> The order-tracking agent kept telling customers their order was arriving in 10 minutes while the rider was not moving, because it read cached data. Monitoring scorers caught the repetition and the rising escalation risk within 5 minutes. The fix was a new rule: if a rider has been stationary for more than 10 minutes, the agent gives an honest update and offers cancellation with a full refund. Lesson: a correct-looking answer built on stale tool data is a failure your offline set may never contain; online monitoring found it.</li>
<li><b>The cancellation regression.</b> Shown at the top of this lesson: intent accuracy fell from about 92.1% to 87.4% when cancellation handling was added, the development evaluation caught it, prompt optimisation and dataset updates brought it to about 94.2%, and the post reports zero rollbacks.</li>
<li><b>Calibrating produce-quality scores.</b> For photos of fruit and vegetables, the model piled its scores up at 3 (a non-committal middle), while human scores peaked at 4 and 5. Human raters also disagreed with each other on the same image. The team measured that human-to-human disagreement with Cohen's kappa and used it as the <b>ceiling</b>: a judge cannot be expected to agree with humans more than humans agree with each other. Calibration then aimed to match the shape of the human score distribution, not only the average error, and edge cases went down separate paths.</li>
<li><b>Abuse prevention.</b> Fake or reused photos are a refund-fraud risk, which is why the image path has preprocessing, OCR, duplicate and screenshot detection, SKU matching and a three-model vision jury in front of any automatic approval.</li>
</ul>
<h4>The trade-off the post measured: one metric versus a composite</h4>
<div class="tbl"><table><thead><tr><th>Optimisation target (self-reported)</th><th>Intent accuracy</th><th>Latency</th><th>CSAT</th></tr></thead><tbody>
<tr><td>Intent accuracy alone</td><td>+5 points</td><td>+133%</td><td>−0.4 points</td></tr>
<tr><td>Composite, multi-objective score</td><td>+3 points</td><td>+17%</td><td>+0.2 points</td></tr>
</tbody></table></div>
<p>Optimising one number found prompts that were more accurate on intent but slower, and customers were less happy. This is why the gate in the code checks every threshold, not one score, and why automated prompt optimisation must use the same scorers as the gate: otherwise the optimiser games whatever it is given.</p>
<h4>Other lessons the post draws</h4>
<ul>
<li>The dev-to-prod accuracy gap is a dataset-quality signal: when production disagrees with your offline score, your golden set is not representative yet.</li>
<li>Judges need recalibrating when the underlying model changes.</li>
<li>How you sample matters more than how much you sample.</li>
<li>Automating the feedback loop saved about 155 hours a month, which the post equates to two full-time engineers.</li>
<li>Evaluation dashboards are a product for non-engineering teams (operations, finance, risk), not only for engineers.</li>
</ul>
<h4>What the post does not say (or does not prove)</h4>
<ul>
<li><b>Which models</b> are used anywhere: router, agents, judges or vision jury. None is named.</li>
<li><b>Baselines and periods</b> for the headline claims: 65% reduction in cost <i>or</i> tickets (the two are different measures), 20% CSAT and 8% accuracy improvement, compared with what and over which period.</li>
<li><b>What fully managed by AI means</b> when the same claim adds human oversight: how many of those tickets a human looked at.</li>
<li>The <b>threshold values</b> per pillar, how the composite score is weighted, and how the vision jury's consensus rule handles disagreement.</li>
<li><b>Absolute latency</b> or cost per ticket.</li>
<li>How the team avoided <b>overfitting</b> the golden set when prompt optimisation runs against the same set that gates deployment (for example, a held-out split).</li>
<li>The uniform-sampling baseline behind the 9X edge-case claim, beyond saying it is uniform sampling.</li>
</ul>
<p>Because it is a vendor case study, also assume selection: you are reading the story chosen to show the platform at its best. The engineering pattern does not depend on the numbers being exact.</p>
<h4>How you would build a small version</h4>
<ol>
<li><b>Trace first.</b> Log every model call, tool call and router decision with a ticket id (MLflow, Langfuse or plain JSON lines all work; AI Module 5, lesson 8).</li>
<li><b>Write 100 golden cases</b> from real or realistic tickets across your intents, including a few adversarial ones such as injected instructions. Label the expected intent, the tool call and a reference reply.</li>
<li><b>Score with code where you can</b> (intent match, correct tool and arguments, latency) and with one LLM judge for reply quality. Label 50 replies yourself, measure the judge's agreement with you, and only trust it once agreement is close to your own consistency.</li>
<li><b>Gate in CI</b>, like the code above: thresholds per metric plus "no worse than production".</li>
<li><b>Sample production by risk</b>: all tickets from new flows, all negative-sentiment ones, a small share of the rest. Add every failure you find to the golden set.</li>
<li><b>Watch the dev-to-prod gap.</b> If your offline score is much higher than what you see online, grow the golden set before tuning prompts further.</li>
</ol>`,
  prod: `<ul>
<li><b>Build the eval system before the agent fleet.</b> Tracing, a golden set and a gate are what let you change prompts and models weekly without breaking production.</li>
<li><b>Gate on several metrics, never one.</b> The post's own numbers show single-metric optimisation hurting latency and CSAT.</li>
<li><b>Treat the golden set as a product with owners.</b> Let security, operations and finance add cases; add every production failure.</li>
<li><b>Calibrate judges against humans, and know the ceiling.</b> If humans agree with each other only moderately, do not expect a judge to do better; use kappa to set that bar.</li>
<li><b>Sample by risk, not uniformly.</b> New flows, high-value customers, negative sentiment and fraud-prone cases deserve far more review than the average ticket.</li>
<li><b>Monitor tool data, not only model output.</b> The stuck-ETA bug came from stale data behind a tool call.</li>
<li><b>Read vendor case studies for patterns, not proof.</b> Quote their figures as self-reported, as this lesson does.</li>
</ul>
<p><b>In a source-to-pay platform.</b> Replace support intents with procurement ones: invoice exceptions, supplier onboarding questions, PO status, payment disputes. The same structure applies: a router to specialist agents (a "where is my payment" agent is WIMO for suppliers), horizontal checks that run across all of them (duplicate-invoice detection, bank-detail change checks, document tampering), and an eval gate with pillars a CFO recognises: supplier experience, processing cost, compliance risk and financial impact (wrong payments). The financial-impact pillar matters most; an agent that approves a duplicate payment is far worse than one that escalates too often.</p>
<div class="say"><b>Say it in an interview:</b> "Zepto, the Indian quick-commerce company, runs support for more than 100,000 tickets a day on a router plus specialist agents: vertical agents per intent such as order tracking, missing items and returns, and horizontal agents such as image de-duplication and manipulation checks, with a three-model vision jury in front of photo-based refunds. The case study is on Databricks' blog, so I treat the numbers as self-reported, but the design is the interesting part. Everything is traced; a golden set grew from 500 to 5,247 cases, and as it grew the gap between offline and production accuracy fell from 8 points to 0.4. Judges are calibrated to 80–90% agreement with humans, and a CI gate promotes a change only if it meets thresholds on four pillars and beats production. That gate caught a cancellation feature that dropped intent accuracy from about 92% to 87% before customers saw it. Online they sample by risk, about 18–20% of traffic, with alerts every 5 minutes. The key lesson: optimising intent accuracy alone raised latency 133% and lowered CSAT, so gate on a composite."</div>
<p><b>Next:</b> Zepto spent its effort on knowing whether each change is better. Lesson 12 turns to cost: how Yelp made LLM query understanding affordable across millions of searches a day with caching, distillation into a small model and batch precomputation.</p>`,
  quiz: [
    { q: "How should you treat the 80%+, 65% and 20% figures in the Zepto post?", o: ["As independently audited results", "As self-reported claims in a vendor-written case study on Databricks' blog, useful for the pattern but not as proof", "As academic benchmark scores", "As targets, not results"], a: 1, why: "The post appears on the blog of the company selling the tools it describes, and gives no baselines or periods for several figures. Quote them as self-reported." },
    { q: "Optimising prompts for intent accuracy alone gave +5 points of intent. Why did the team prefer a composite score that gave only +3?", o: ["The composite was cheaper to compute", "Intent-only raised latency by 133% and cut CSAT by 0.4 points; the composite added only 17% latency and raised CSAT by 0.2", "Judges could not score intent", "The golden set was too small"], a: 1, why: "Single-metric optimisation games that metric at the expense of others. Gating and optimising on the same multi-metric scorers avoids it." },
    { q: "What does Zepto use the gap between development and production accuracy for?", o: ["As a latency metric", "As a signal of golden-set quality: it fell from 8 to 2 to 0.4 points as the set grew from 500 to 2,000 to 5,247 examples", "To set model temperature", "To decide pricing"], a: 1, why: "If offline scores do not predict production, the test set is not representative. Growing it with production failures and adversarial cases closed the gap." },
    { q: "Why did the team use human-to-human agreement (Cohen's kappa) when calibrating produce-quality scoring?", o: ["To replace human raters", "As a reliability ceiling: a judge cannot be expected to agree with humans more than humans agree with each other", "To compute latency", "Because MLflow requires it"], a: 1, why: "Humans disagreed on the same images. Their agreement sets the best achievable target; the team then matched the human score distribution instead of the model's tendency to answer 3." },
    { q: "What does stratified online sampling change compared with sampling a fixed share uniformly?", o: ["It samples fewer conversations overall", "It samples risky slices (new flows, high-value customers, negative sentiment, image or fraud-prone cases) at higher rates; the post claims 9X better edge-case detection and 86% lower review cost per issue", "It removes the need for a golden set", "It only samples successful tickets"], a: 1, why: "Rare, risky cases are where failures hide. Weighting the sample toward them finds more issues per review hour. (Figures self-reported.)" }
  ]
},
{
  t: "Yelp: LLM query understanding at search scale (caching, distillation, cost)",
  zero: `<p>When you type a search into Yelp, the system must work out what the words mean before it can find businesses. Is "Epcot" a place or a business name? Is "pizzza" a typo? Is the person asking a question rather than looking for a list? This is <b>query understanding</b>, and it was Yelp's first LLM project in production. Yelp described it on its engineering blog in February 2025.</p>
<p>The post follows two tasks:</p>
<ul>
<li><b>Query segmentation:</b> label each part of the query as one of six classes: topic, name, location, time, question or none. Spell correction is done in the same prompt.</li>
<li><b>Review highlights:</b> for a query, generate the phrases worth highlighting in review snippets, so a search for one thing also lights up reviews that use related words.</li>
</ul>
<p><b>Why it was hard.</b> The search box takes millions of searches a day. Calling a large model like GPT-4 on every search would be far too slow and too expensive. What makes it possible is a property of search traffic: query frequency follows a <b>power law</b>. A small number of queries are typed over and over again (the <b>head</b>), and a huge number are typed rarely (the <b>tail</b>). Queries are also short, and the answer for a given query is the same for everyone, so it can be <b>computed once and cached</b>.</p>
<p>Here is how much a cache of the most frequent queries covers, on a sample query log that follows a power law (1,000,000 distinct queries, 10,000,000 searches a day, Zipf exponent 1.0). This is made-up data, not Yelp's; the code is further down and this is its real output:</p>
<div class="tbl"><table><thead><tr><th>Queries precomputed (once, offline)</th><th>Share of all searches answered from the cache</th></tr></thead><tbody>
<tr><td>top 1,000</td><td>52.0%</td></tr>
<tr><td>top 10,000</td><td>68.0%</td></tr>
<tr><td>top 100,000</td><td>84.0%</td></tr>
<tr><td>top 500,000</td><td>95.2%</td></tr>
</tbody></table></div>
<p>In this sample, 100,000 big-model calls made once, offline, answer 8,400,178 of the day's 10,000,000 searches with no model call at request time at all. That is the whole economic idea of the Yelp post.</p>
<p><b>Yelp's own results</b> (figures as the post states them):</p>
<div class="tbl"><table><thead><tr><th>What</th><th>Figure in the post</th></tr></thead><tbody>
<tr><td>Cost of a fine-tuned GPT-4o-mini versus the complex GPT-4 prompt it replaced</td><td>up to 100x cheaper</td></tr>
<tr><td>Scale of offline precomputation with the fine-tuned model</td><td>tens of millions of queries</td></tr>
<tr><td>Review-highlight phrases precomputed in batch</td><td>95% of traffic; the other 5% uses a heuristic</td></tr>
<tr><td>Location rewrite when the model is confident a query names a place</td><td>search within 30 miles of the user's search</td></tr>
<tr><td>Online A/B tests</td><td>gains in session and search click-through rate (shown only in charts, no figures in the text)</td></tr>
</tbody></table></div>
<div class="callout key"><b>This lesson shows</b> Yelp's path from a GPT-4 prototype to a system that serves millions of searches cheaply: cache the head, distil the expensive prompt into a small fine-tuned model, precompute in batch, and use even smaller models or heuristics for the tail. Then what the post leaves out and how to build a small version.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 470" role="img" aria-label="Yelp query understanding: offline, a big model with retrieved context labels a golden set, a small model is fine-tuned on it and precomputes answers into a key/value store; at request time the head is answered from the store and the tail by small real-time models"><text class="t-s" x="16" y="30">OFFLINE (BATCH)</text><text class="t-s" x="16" y="256">AT REQUEST TIME</text><g data-s="1"><use href="#i-person" x="40" y="290" width="44" height="44" class="ico"/><text class="t-l" x="62" y="356" text-anchor="middle">Searcher</text><text class="t-n" x="62" y="374" text-anchor="middle">millions of</text><text class="t-n" x="62" y="390" text-anchor="middle">searches/day</text><path class="ar" d="M96 312 L206 312"/></g><g data-s="2"><rect class="n-ai" x="16" y="44" width="160" height="110" rx="10"/><use href="#i-llm" x="28" y="54" width="36" height="36" class="ico-ai"/><text class="t-l" x="120" y="78" text-anchor="middle">GPT-4 / o1</text><text class="t-n" x="96" y="114" text-anchor="middle">prompt + RAG:</text><text class="t-n" x="96" y="130" text-anchor="middle">viewed businesses,</text><text class="t-n" x="96" y="146" text-anchor="middle">categories</text></g><g data-s="3"><path class="ar" d="M178 100 L204 100"/><rect class="n" x="208" y="44" width="150" height="110" rx="10"/><use href="#i-stack" x="220" y="54" width="36" height="36" class="ico"/><text class="t-l" x="304" y="78" text-anchor="middle">Golden set</text><text class="t-n" x="283" y="114" text-anchor="middle">LLM labels</text><text class="t-n" x="283" y="130" text-anchor="middle">+ human cleanup</text><text class="t-n" x="283" y="146" text-anchor="middle">quality &gt; size</text></g><g data-s="4"><path class="ar" d="M360 100 L386 100"/><rect class="n-ai" x="390" y="44" width="160" height="110" rx="10"/><use href="#i-chip" x="402" y="54" width="36" height="36" class="ico-ai"/><text class="t-l" x="492" y="78" text-anchor="middle">GPT-4o-mini</text><text class="t-n" x="470" y="114" text-anchor="middle">fine-tuned</text><text class="t-n" x="470" y="130" text-anchor="middle">up to 100x cheaper</text><text class="t-n" x="470" y="146" text-anchor="middle">than GPT-4 prompt</text></g><g data-s="5"><path class="ar" d="M552 100 L574 100"/><rect class="n" x="578" y="44" width="134" height="110" rx="10"/><use href="#i-db" x="594" y="54" width="36" height="36" class="ico"/><text class="t-l" x="676" y="78" text-anchor="middle">K/V</text><text class="t-n" x="645" y="114" text-anchor="middle">batch precompute</text><text class="t-n" x="644" y="130" text-anchor="middle">tens of millions</text><text class="t-n" x="644" y="146" text-anchor="middle">of queries</text></g><g data-s="6"><path class="n-ai" d="M250 286 L294 312 L250 338 L206 312 Z"/><text class="t-b" x="250" y="316" text-anchor="middle">cached?</text><path class="ar-d" d="M644 156 L644 200 L250 200 L250 282"/><text class="t-n" x="440" y="194" text-anchor="middle">head queries: lookup, no LLM call</text></g><g data-s="7"><path class="ar" d="M296 312 L346 312"/><text class="t-n" x="320" y="304" text-anchor="middle">yes</text><rect class="n-ok" x="350" y="272" width="200" height="80" rx="10"/><text class="t-l" x="450" y="296" text-anchor="middle">Tags → search</text><text class="t-n" x="450" y="318" text-anchor="middle">location: rewrite</text><text class="t-n" x="450" y="334" text-anchor="middle">within 30 miles</text><text class="t-s" x="450" y="368" text-anchor="middle">name tags help name matching + ranking</text><path class="ar" d="M552 312 L600 312"/><use href="#i-search" x="606" y="292" width="40" height="40" class="ico-ok"/><text class="t-l" x="626" y="356" text-anchor="middle">Results</text></g><g data-s="8"><path class="ar" d="M250 340 L250 396"/><text class="t-n" x="262" y="372">no (tail)</text><rect class="n" x="160" y="400" width="180" height="58" rx="10"/><use href="#i-chip" x="170" y="410" width="36" height="36" class="ico"/><text class="t-l" x="276" y="426" text-anchor="middle">BERT / T5</text><text class="t-n" x="276" y="446" text-anchor="middle">real time</text></g><g data-s="9"><rect class="n-ai" x="390" y="400" width="316" height="58" rx="10"/><text class="t-l" x="548" y="424" text-anchor="middle">Review highlights</text><text class="t-n" x="548" y="444" text-anchor="middle">95% batch-precomputed · 5% heuristic</text></g></svg>`,
    steps: [
      "A person searches on Yelp: millions of searches a day. Calling a big LLM on each one in real time would be too slow and too expensive, so the design starts from the traffic, not the model.",
      "Offline, the team first made the task work with the strongest model available (GPT-4, later o1 models for harder reasoning). The prompt gets retrieved context: names of businesses people viewed after that query (for segmentation) and predicted categories (for highlights).",
      "That expensive prompt labels a representative sample of real queries: the golden set. Likely mislabels are re-labelled by people or removed. The post's rule: quality over quantity.",
      "GPT-4o-mini is fine-tuned on the golden set. The post says this is up to 100x cheaper than the complex GPT-4 prompt it replaces: an expensive prompt has been distilled into a small model.",
      "The fine-tuned model runs in batch over tens of millions of queries, and the answers go into key/value stores. All of the LLM cost is paid offline.",
      "At request time, a query that was precomputed (the frequent head, which carries a large share of traffic because of the power law) is a simple key lookup: no model call at all.",
      "The tags drive search. When the model is confident a query names a place, the search is rewritten to within 30 miles of that place. Name tags and their token probabilities help match queries to business names and rank results.",
      "Queries not in the store (the long tail) can go to much smaller models such as BERT or T5 that are cheap enough to run in real time. The post calls this step optional.",
      "Review highlights follow the same pattern: phrases are precomputed in batch (OpenAI batch calls) for 95% of traffic, and the remaining 5% uses a heuristic built from phrases averaged over business categories."
    ],
    cap: "Yelp's query understanding: pay for the big model offline, distil it into a small fine-tuned one, precompute the head into key/value stores, and use small models or heuristics for the tail. Figures from Yelp's February 2025 post."
  },
  how: `<h4>Step by step, in the order Yelp built it and the order data flows (Yelp's engineering blog, February 2025)</h4>
<ol>
<li><b>Pick tasks that fit the economics.</b> Yelp chose tasks that share three traits: the answer can be cached per query, the input is short, and query frequency follows a power law. Spell correction, segmentation, canonicalisation and review highlighting all fit. A task where every request is unique (a chat reply, for example) would not.</li>
<li><b>Formulate the task (prototype with the best model).</b> Decide whether an LLM fits, what the output format is, and whether several tasks can share one prompt. Yelp prototyped with the most powerful model it had. Two formulation decisions mattered:
<ul>
<li><b>A simpler label set.</b> Old subclasses of "topic" were dropped because they relied on an internal taxonomy that keeps changing; the model cannot know it. Six intuitive classes remain: topic, name, location, time, question and none. "Question" was new, for queries that want more than a list of businesses.</li>
<li><b>Two tasks in one prompt.</b> Spell correction and segmentation were merged, with a meta tag marking the corrected spans.</li>
</ul></li>
<li><b>Retrieval-augmented prompts.</b> For segmentation, the prompt includes the names of businesses that users viewed after searching that query: strong evidence about whether a word is a business name. For highlights, the prompt includes categories from Yelp's in-house category model. The highlight examples in the prompt were curated over a long period (May 2022 to December 2023), with a deliberately low bar: a phrase is worth including if it beats showing no highlight.</li>
<li><b>Proof of concept: cache the head.</b> Responses from the expensive model were precomputed only for queries above a frequency threshold. The post says this covers a substantial portion of traffic without giving a percentage. This made it possible to run real evaluations without building the scaled system first:
<ul>
<li><b>Offline</b>, segmentation was compared with the existing system on human-labelled datasets for name matching and location intent (no numbers given).</li>
<li><b>Online</b>, A/B tests showed gains in session and search click-through rate for highlights, and moving from GPT-3 to GPT-4 added more. The post says the gain was larger for tail queries, and shows the results only as charts.</li>
</ul></li>
<li><b>Scale up in five steps.</b>
<ul>
<li>Iterate on the prompt with the expensive model (GPT-4, with o1-mini and o1-preview for tasks needing harder reasoning), using per-query metrics on real traffic to find where it does badly.</li>
<li>Label a large, representative golden set with that prompt.</li>
<li>Clean it: re-label or remove likely mislabelled inputs.</li>
<li>Fine-tune GPT-4o-mini on it and precompute answers offline at a scale of tens of millions of queries (up to 100x cheaper than the GPT-4 prompt).</li>
<li>Optionally, train even smaller models (Yelp used BERT and T5) to serve the long tail in real time.</li>
</ul></li>
<li><b>Store for lookup.</b> Results go into Yelp's query-understanding datastores, with key/value databases to keep retrieval latency low.</li>
<li><b>Use the outputs in search.</b>
<ul>
<li><b>Location tags:</b> when the model is confident a query names a location, the search is rewritten to within 30 miles of it. The post's example: a search for Epcot from "Orlando, FL" is rewritten to search around Epcot.</li>
<li><b>Name tags:</b> token probabilities on name tags improve matching queries to business names and ranking.</li>
<li><b>Highlights:</b> precomputed with OpenAI batch calls for 95% of traffic and quality-checked; the remaining 5% uses heuristic phrases averaged over business categories. Click-through data on the expanded phrases also feeds back into ranking models.</li>
</ul></li>
</ol>
<h4>Each technique and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Technique in Yelp's system</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Caching per query (exact-match cache of precomputed answers)</td><td>AI Module 7, lesson 4</td></tr>
<tr><td>Measuring and cutting cost per call</td><td>AI Module 7, lesson 3</td></tr>
<tr><td>Distillation: a big model labels data for a small one</td><td>AI Module 9, lesson 11</td></tr>
<tr><td>Fine-tuning a small model on that data</td><td>AI Module 9, lessons 3 and 6</td></tr>
<tr><td>Prompting with examples and a fixed output format</td><td>AI Module 2, lessons 2 and 5</td></tr>
<tr><td>Putting retrieved context (viewed businesses, categories) into the prompt</td><td>AI Module 2, lesson 8</td></tr>
<tr><td>Batch and high-volume calls</td><td>AI Module 2, lesson 11</td></tr>
<tr><td>Building and cleaning a golden set</td><td>AI Module 5, lesson 2</td></tr>
<tr><td>Offline evals versus online A/B tests, and whether a lift is real</td><td>AI Module 5, lessons 6 and 10</td></tr>
<tr><td>Query rewriting</td><td>AI Module 4, lesson 10</td></tr>
<tr><td>Small models (BERT, T5) versus LLMs</td><td>AI Module 3, lesson 9</td></tr>
</tbody></table></div>`,
  code: [
    { t: "How much traffic does a head-query cache cover? A power-law query log (plain Python, sample data; real output is the table at the top of the lesson)", lang: "python", src: `# Sample data: a query log that follows a power law (Zipf, s=1.0).
# 1,000,000 distinct queries, 10,000,000 searches a day. Not Yelp's data.
DISTINCT, SEARCHES, S = 1_000_000, 10_000_000, 1.0
weights = [1 / (r ** S) for r in range(1, DISTINCT + 1)]
total = sum(weights)

def share_of_traffic(top_n):
    return sum(weights[:top_n]) / total

print("cached head   share of searches   LLM calls to precompute")
for top_n in (1_000, 10_000, 100_000, 500_000):
    print(f"top {top_n:>7,}   {share_of_traffic(top_n):6.1%}            {top_n:>9,} (once, offline)")

# Tiered serving for one day: head from the cache, tail from a small real-time model.
top_n = 100_000
head = share_of_traffic(top_n)
print()
print(f"cache top {top_n:,}: {head:.1%} of {SEARCHES:,} searches = {round(head*SEARCHES):,} cache hits")
print(f"tail to small model: {round((1-head)*SEARCHES):,} searches")
print(f"naive (big LLM on every search): {SEARCHES:,} big-model calls a day")
print(f"tiered: {top_n:,} big-model calls once (offline batch), 0 big-model calls at request time")` }
  ],
  deep: `<h4>The real output of the code above</h4>
<div class="worked">cache top 100,000: 84.0% of 10,000,000 searches = 8,400,178 cache hits<br>tail to small model: 1,599,822 searches<br>naive (big LLM on every search): 10,000,000 big-model calls a day<br>tiered: 100,000 big-model calls once (offline batch), 0 big-model calls at request time</div>
<p>Two things to notice. Going from the top 1,000 to the top 10,000 queries buys 16 points of coverage; going from 100,000 to 500,000 buys only 11 more for five times the work. That is the diminishing return Yelp describes, and why it stops caching at some threshold and hands the tail to something cheaper. Second, the exact numbers depend on the shape of the distribution (the exponent); with real logs you measure it rather than assume it.</p>
<h4>How the design changed over time</h4>
<ul>
<li><b>The label set got simpler, not richer.</b> The legacy topic subclasses depended on an internal taxonomy the model could not know and that changed over time. Dropping them made the task learnable; adding "question" covered a real user need the old labels missed.</li>
<li><b>Two tasks merged into one prompt.</b> Spell correction and segmentation share most of the work of reading the query, so one call does both.</li>
<li><b>Bigger model first, smaller model later.</b> Highlights moved from GPT-3 to GPT-4 and gained in A/B tests. Then, for scale, the GPT-4 prompt was distilled into a fine-tuned GPT-4o-mini. The order matters: get quality with the expensive model, prove it online, then make it cheap.</li>
<li><b>From cache-only to tiered.</b> The proof of concept cached only head queries. The scaled system precomputes tens of millions of queries and adds small real-time models (BERT, T5) for the tail, plus a category-average heuristic for the last 5% of highlights.</li>
<li><b>What comes next:</b> the post plans reasoning models for tasks that need more complex logic, and notes that calling fine-tuned models in real time may become feasible.</li>
</ul>
<h4>Trade-offs</h4>
<div class="tbl"><table><thead><tr><th>Choice</th><th>What it buys</th><th>What it costs</th></tr></thead><tbody>
<tr><td>Precompute instead of calling at request time</td><td>No LLM latency on the search path; cost paid once per query, offline</td><td>Answers can go stale; a query never seen before has no answer, so you need a fallback</td></tr>
<tr><td>Distil GPT-4 into fine-tuned GPT-4o-mini</td><td>Up to 100x cheaper per query, so tens of millions of queries become affordable</td><td>The small model inherits the big model's mistakes; you must keep a clean golden set and re-train when the task changes</td></tr>
<tr><td>BERT/T5 for the real-time tail</td><td>Covers new and rare queries fast</td><td>Lower quality than the LLM; the post calls it optional</td></tr>
<tr><td>Heuristic for the last 5% of highlights</td><td>Something sensible for every query at almost no cost</td><td>Generic phrases instead of query-specific ones</td></tr>
<tr><td>Quality over quantity in the golden set</td><td>Fewer, cleaner labels; the small model learns the right thing</td><td>Human time for re-labelling</td></tr>
</tbody></table></div>
<p>The alternative Yelp did not take is to call an LLM in real time for every search. At millions of searches a day it fails on cost and on latency budget. Semantic caching (matching similar queries) is another alternative; the post describes exact per-query precomputation only.</p>
<h4>What the post does not say</h4>
<ul>
<li>What share of traffic the head-query cache covered in the proof of concept, or the frequency threshold used.</li>
<li>Any A/B lift as a number; the click-through gains appear only in charts.</li>
<li>The size of the golden set or of the fine-tuning data, and accuracy figures for the fine-tuned GPT-4o-mini or for BERT/T5 against the GPT-4 prompt.</li>
<li>Any latency figure, beyond saying key/value stores keep retrieval fast.</li>
<li>Absolute cost: up to 100x is a ratio, with no baseline amount.</li>
<li>How often the precomputed answers are refreshed, how queries are normalised into cache keys, and how a query is decided to be head or tail at serving time.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Take a query log (or generate one, as above) and count frequency per normalised query (lower-case, trimmed, repeated spaces removed).</li>
<li>Write one prompt that returns JSON segmentation tags plus a spell-corrected query (AI Module 2, lesson 5), and test it by hand on 50 queries.</li>
<li>Label 500 to 2,000 representative queries with your strongest model; review a sample yourself and fix or drop bad labels.</li>
<li>Fine-tune a small model on those labels (AI Module 9, lesson 6), or start with a small prompted model, and compare it against the big model's labels on a held-out set.</li>
<li>Batch-run the small model over the top N queries and store results in a dictionary or key/value store.</li>
<li>At serving time: look up the query; on a miss, call a tiny classifier or return a safe default, and log the miss so the next batch includes it.</li>
<li>Measure three numbers: cache hit rate on real traffic, tag accuracy on the held-out set, and cost per 1,000 searches compared with calling the big model every time.</li>
</ol>`,
  prod: `<ul>
<li><b>Look at your traffic distribution before choosing a model.</b> If inputs repeat (search queries, product names, supplier names, invoice line descriptions), precompute and cache. If every input is unique, you cannot.</li>
<li><b>Prove quality with the expensive model first, then make it cheap.</b> Prototype with the best model, test it online, and only then distil it into a smaller one.</li>
<li><b>Distillation is a data project.</b> The big model's labels are only as good as your cleanup. Yelp's rule is quality over quantity.</li>
<li><b>Tier by traffic.</b> Big model offline for the head, small model in real time for the tail, a heuristic for whatever is left. Every query gets an answer, and each tier is priced for its volume.</li>
<li><b>Trust online tests over offline scores</b> for anything users see; Yelp's decisive results were A/B tests.</li>
<li><b>Simplify labels to what the model can know.</b> Do not ask a model to reproduce an internal taxonomy that keeps changing.</li>
</ul>
<p><b>In a source-to-pay platform.</b> The same economics apply to classifying spend: invoice line descriptions, supplier names and catalogue items repeat heavily. Map each distinct normalised description to a spend category or commodity code once with a strong model, review a sample, fine-tune or distil a cheaper model, and precompute the frequent ones into a lookup table. New suppliers and rare descriptions (the tail) go to a small model or a human queue. The cost per invoice drops sharply, and the lookup table is auditable, which finance teams value more than a model call they cannot replay.</p>
<div class="say"><b>Say it in an interview:</b> "Yelp used LLMs to understand search queries: segmenting them into topic, name, location, time and question, with spell correction in the same prompt, and generating phrases to highlight in reviews. With millions of searches a day, a GPT-4 call per search was out, so they relied on the power law: frequent queries carry a lot of traffic and their answers are the same for everyone. They got quality with GPT-4 plus retrieved context such as which businesses people viewed after a query, proved it with offline evals and A/B tests, then labelled a cleaned golden set, fine-tuned GPT-4o-mini, which they say is up to 100 times cheaper, and precomputed tens of millions of queries into key/value stores. The tail goes to small real-time models like BERT and T5, and review highlights are precomputed for 95% of traffic with a heuristic for the rest. A confident location tag rewrites the search to within 30 miles. What they don't publish is the hit rate, the lift sizes or the golden set size, so I'd measure those first if I built it."</div>
<p><b>Next:</b> Yelp kept costs down inside one product. Lesson 13 moves down a layer, to the platform every product calls through: Grab's AI gateway, with Uber's as a companion, which handles keys, quotas, routing, audit and cost for hundreds of use cases at once.</p>`,
  quiz: [
    { q: "Which property of Yelp's traffic makes LLM query understanding affordable?", o: ["Queries are long, so batching is efficient", "Query frequency follows a power law and the answer per query is the same for everyone, so frequent queries can be computed once and cached", "Most users are logged in", "Searches happen mostly at night"], a: 1, why: "A small head of repeated queries carries a large share of traffic. Precomputing those answers offline means no model call at request time for most searches." },
    { q: "In what order did Yelp move from prototype to scale?", o: ["Fine-tune a small model first, then try GPT-4", "Prompt the strongest model (with retrieved context), validate offline and in A/B tests, label and clean a golden set, fine-tune GPT-4o-mini, precompute in batch, optionally add BERT/T5 for the tail", "Deploy GPT-4 in real time on every search, then add caching", "Train BERT from scratch, then distil into GPT-4"], a: 1, why: "Quality first with the expensive model, proof online, then distillation into a cheaper model and batch precomputation." },
    { q: "Why did Yelp drop the legacy subclasses of the 'topic' label?", o: ["They were too expensive to store", "They depended on an internal taxonomy that changes over time and that the model cannot know", "GPT-4 refused to output them", "A/B tests showed users disliked them"], a: 1, why: "A label set the model has no way to learn is a source of errors. Six intuitive classes (topic, name, location, time, question, none) are learnable." },
    { q: "How are review highlights served for the 5% of traffic that is not precomputed?", o: ["A real-time GPT-4 call", "No highlights are shown", "A heuristic using highlight phrases averaged over business categories", "The search fails over to a cached page"], a: 2, why: "95% are precomputed with OpenAI batch calls; the rest use a category-average heuristic, so every query gets something sensible at almost no cost." },
    { q: "In the lesson's sample power-law log, caching the top 100,000 queries covers 84.0% of searches and the top 500,000 covers 95.2%. What does this illustrate?", o: ["Caching more is always worth it", "Diminishing returns: five times the precompute buys about 11 more points, which is why the tail goes to cheaper models or heuristics", "The cache is broken", "Zipf distributions do not apply to search"], a: 1, why: "Each extra slice of the tail costs as many calls as it has distinct queries but adds little traffic. Yelp's tiered strategy follows from this curve. (Sample data, not Yelp's.)" }
  ]
},
{
  t: "Grab AI Gateway (with Uber's GenAI Gateway): the platform layer",
  zero: `<p>Every case in this module so far was one product: an invoice pipeline, a SQL bot, a support agent. Inside a large company there are hundreds of them, and each one needs the same plumbing: a provider account and key, a security review, rate limits, logs, and someone to pay the bill. If every team builds that plumbing itself, you get hundreds of copies of it and no one can say who is sending what data to which model, and at what cost.</p>
<p><b>Grab</b> (the Southeast Asian super-app, in "700 cities in eight countries" by its own count) described its answer on its engineering blog in February 2025. The problems it names:</p>
<ul>
<li>Each AI provider (OpenAI, Azure, AWS Bedrock, Google Vertex AI) has its own way to authenticate, so every team repeated the same setup work.</li>
<li>Capacity reserved with a provider sat idle in one team while another team was being rate-limited.</li>
<li>Use cases had to be reviewed before production, especially where restricted data was involved, and there was no single place to enforce that.</li>
<li>Batch jobs shared provider quota with online services and at times hurt the online services' uptime.</li>
</ul>
<p>The fix is an <b>AI gateway</b>: one internal service that every LLM call goes through. The numbers Grab reports (what each measures in brackets):</p>
<div class="tbl"><table><thead><tr><th>Grab, February 2025</th><th>Figure</th></tr></thead><tbody>
<tr><td>Use cases onboarded (distinct products or tools, many in production)</td><td>more than 300</td></tr>
<tr><td>Employees who requested a short-lived exploration key</td><td>more than 3,000</td></tr>
<tr><td>Models reachable through the gateway</td><td>over 50</td></tr>
<tr><td>In service since</td><td>2023</td></tr>
</tbody></table></div>
<p><b>Uber</b> wrote about the same idea earlier, in July 2024, on its engineering blog: over 60 LLM use cases had each integrated with providers in their own way, so the Michelangelo (ML platform) team built <b>GenAI Gateway</b>. Uber's reported scale: close to 30 customer teams, 16 million queries a month, and a peak of 25 queries per second. Uber's version adds one thing Grab's post does not describe: it <b>redacts personal data</b> before a request leaves for an outside provider, and puts it back in the answer.</p>
<p>What a gateway does to a single request is easiest to see by running one. Below is a toy gateway of about 40 lines (the code is further down) handling eight sample requests. The keys, prices and teams are made up; the checks are the ones Grab describes.</p>
<div class="tbl"><table><thead><tr><th>Key</th><th>Env</th><th>Model</th><th>Gateway result (real output of the toy)</th></tr></thead><tbody>
<tr><td>svc-support</td><td>prod</td><td>small-a</td><td>200 via openai, key swapped, 1200 tokens, USD 0.00072</td></tr>
<tr><td>svc-support</td><td>prod</td><td>mid-b</td><td>200 via bedrock, key swapped, 900 tokens, USD 0.00360</td></tr>
<tr><td>exp-ana-01</td><td>staging</td><td>small-a</td><td>200 via openai, key swapped, 400 tokens, USD 0.00024</td></tr>
<tr><td>exp-ana-01</td><td>staging</td><td>mid-b</td><td><b>403</b> key not allowed to call bedrock</td></tr>
<tr><td>exp-ana-01</td><td>staging</td><td>small-a</td><td>200 via openai, key swapped, 300 tokens, USD 0.00018</td></tr>
<tr><td>exp-ana-01</td><td>staging</td><td>small-a</td><td><b>429</b> over 2 requests/min for this key</td></tr>
<tr><td>exp-ana-01</td><td>prod</td><td>small-a</td><td><b>403</b> staging key used in prod</td></tr>
<tr><td>stolen-key</td><td>prod</td><td>small-a</td><td><b>401</b> unknown key</td></tr>
</tbody></table></div>
<p>Four calls went through, four were stopped, and none of the callers ever held a provider key. The gateway also kept 4 audit rows and a cost total per team (USD 0.00432 for the support bot, USD 0.00042 for the exploration key). That is the whole job in miniature: <b>one door, one set of rules, one ledger</b>.</p>
<div class="callout key"><b>This lesson shows</b> Grab's gateway step by step in the order a request flows through it, then Uber's version as a companion with its PII redactor, the problems both teams ran into, what neither post says, and how to build and explain a small one.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 480" role="img" aria-label="Grab's AI gateway: teams with keys call one gateway that checks the key, rate-limits, swaps keys, translates to each provider, routes, then logs and attributes cost; Uber's gateway adds PII redaction"><text class="t-b" x="360" y="22" text-anchor="middle">One door for every LLM call (Grab AI Gateway, Feb 2025; Uber GenAI Gateway, Jul 2024)</text><g data-s="1"><use href="#i-person" x="40" y="120" width="44" height="44" class="ico"/><text class="t-l" x="62" y="186" text-anchor="middle">Grab teams</text><text class="t-n" x="62" y="204" text-anchor="middle">300+ use cases</text><text class="t-n" x="62" y="220" text-anchor="middle">only base URL</text><text class="t-n" x="62" y="236" text-anchor="middle">changes</text><path class="ar" d="M96 140 L206 104"/></g><g data-s="2"><rect class="n" x="14" y="300" width="168" height="96" rx="8"/><text class="t-l" x="98" y="324" text-anchor="middle">Keys</text><text class="t-n" x="98" y="346" text-anchor="middle">exploration:</text><text class="t-n" x="98" y="362" text-anchor="middle">Slack bot, days,</text><text class="t-n" x="98" y="378" text-anchor="middle">staging · 3,000+</text><text class="t-s" x="98" y="414" text-anchor="middle">service keys for prod</text><path class="ar-d" d="M98 296 L98 252"/></g><g data-s="3"><rect class="n" x="200" y="44" width="290" height="320" rx="12"/><text class="t-b" x="345" y="64" text-anchor="middle">AI Gateway (reverse proxy)</text><rect class="n-ai" x="214" y="76" width="262" height="56" rx="8"/><text class="t-l" x="345" y="100" text-anchor="middle">Auth + path rules</text><text class="t-n" x="345" y="120" text-anchor="middle">key → allowed providers</text></g><g data-s="4"><path class="ar" d="M345 134 L345 144"/><rect class="n-ai" x="214" y="146" width="262" height="56" rx="8"/><text class="t-l" x="345" y="170" text-anchor="middle">Rate limit + key swap</text><text class="t-n" x="345" y="190" text-anchor="middle">per key, under provider quota</text></g><g data-s="5"><path class="ar" d="M345 204 L345 214"/><rect class="n-ai" x="214" y="216" width="262" height="56" rx="8"/><text class="t-l" x="345" y="240" text-anchor="middle">Unified API</text><text class="t-n" x="345" y="260" text-anchor="middle">OpenAI schema ↔ provider</text><path class="ar" d="M290 274 L290 286"/><path class="n-ai" d="M290 288 L340 318 L290 348 L240 318 Z"/><text class="t-b" x="290" y="322" text-anchor="middle">Router</text><text class="t-n" x="352" y="312">reserved capacity</text><text class="t-n" x="352" y="330">+ cross-region</text></g><g data-s="6"><path class="ar" d="M490 250 L522 220"/><rect class="n" x="524" y="70" width="182" height="190" rx="10"/><use href="#i-llm" x="536" y="80" width="36" height="36" class="ico-ai"/><text class="t-l" x="640" y="104" text-anchor="middle">Providers</text><text class="t" x="540" y="140">Azure · OpenAI</text><text class="t" x="540" y="162">AWS Bedrock</text><text class="t" x="540" y="184">Google Vertex AI</text><text class="t" x="540" y="206">in-house models</text><text class="t" x="540" y="228">Catwalk (vLLM)</text><text class="t-n" x="615" y="250" text-anchor="middle">50+ models</text></g><g data-s="7"><path class="ar-d" d="M260 366 L260 396"/><use href="#i-db" x="218" y="398" width="40" height="40" class="ico"/><text class="t-l" x="266" y="416">Data lake</text><text class="t-n" x="266" y="436">bodies, tokens,</text><text class="t-n" x="266" y="452">path, model</text></g><g data-s="8"><path class="ar-d" d="M450 366 L450 396"/><rect class="n-ok" x="396" y="398" width="116" height="70" rx="8"/><text class="t-l" x="454" y="420" text-anchor="middle">Cost</text><text class="t-n" x="454" y="440" text-anchor="middle">per request</text><text class="t-n" x="454" y="458" text-anchor="middle">→ showback</text></g><g data-s="9"><rect class="n-warn" x="524" y="290" width="182" height="166" rx="10"/><text class="t-l" x="615" y="314" text-anchor="middle">Uber GenAI Gateway</text><text class="t" x="536" y="340">redact PII → LLM</text><text class="t" x="536" y="360">→ restore values</text><text class="t-n" x="536" y="388">~30 teams</text><text class="t-n" x="536" y="406">16M queries/month</text><text class="t-n" x="536" y="424">peak 25 QPS</text><text class="t-s" x="536" y="446">Go service, OpenAI-style API</text></g></svg>`,
    steps: [
      "Grab's teams build more than 300 use cases. To use the gateway, a team points its client's base URL at it; the gateway looks like the provider itself, so the provider's own SDK keeps working.",
      "Every call carries an internal key. Exploration keys come from a Slack bot, last a few days, have stricter limits and work only in staging (more than 3,000 employees have asked for one). Production uses long-lived service keys, issued after a mini-RFC and checklist review.",
      "The gateway is a set of reverse proxies. First it checks the key and its path rules: a key may be limited to certain providers or features, so an exploration key cannot reach a provider it was not approved for.",
      "Next a per-key request-rate limit, on top of the provider's own limits, so one service cannot use up the shared quota. Then the gateway swaps the internal key for the real provider key; callers never hold provider credentials.",
      "One API shaped like OpenAI's is translated to each provider's format and back, so switching provider means changing the model parameter. A router can send a request to a similar model on reserved capacity, and balance across regions to avoid regional quota limits.",
      "Behind it: OpenAI, Azure, AWS Bedrock, Google Vertex AI, in-house open models and Catwalk's vLLM offering for dedicated instances, over 50 models in all, for chat, embeddings, images, audio, fine-tuning and more.",
      "Every call's request and response bodies, token usage, URL path and model name are written to Grab's data lake, so security can audit for prompt injection or policy violations after the fact.",
      "Cost is computed per request when the response arrives; async work such as fine-tuning is costed by a daily job. An aggregation job feeds showback dashboards and alerts when a service crosses its cost threshold.",
      "Uber's GenAI Gateway (July 2024) has the same shape: a Go service with an OpenAI-style API. It adds a PII redactor that swaps personal data for placeholders before a call leaves for an outside provider and restores it in the answer. Close to 30 teams, 16M queries a month, peak 25 QPS."
    ],
    cap: "An AI gateway is one internal door for every LLM call: keys and path rules, rate limits, key swap, one API, routing, then audit logs and cost per team. Numbers from Grab's and Uber's posts."
  },
  how: `<h4>The request path, in the order a call flows (Grab's engineering blog, February 2025)</h4>
<ol>
<li><b>Onboarding, before any traffic.</b> A new use case writes a short <b>mini-RFC</b> and fills a checklist that the platform team reviews. For sensitive cases the AI Governance task force can do a deeper review. Why here: this is the one point where a company can see every LLM use case before it reaches production, which was one of the gaps Grab started from.</li>
<li><b>Keys.</b> To prototype, an employee asks a Slack bot for an <b>exploration key</b>: valid for a few days, with stricter rate limits, staging only. Production traffic uses long-term <b>service keys</b>. Why two kinds: experiments should be cheap and fast to start, but they should not be able to touch production or run up a large bill.</li>
<li><b>Client side: change one URL.</b> The gateway is built as a set of <b>reverse proxies</b> (a reverse proxy receives a request and forwards it to the real server on the caller's behalf). The team points its SDK's base URL at the gateway and the gateway looks like the provider, so existing provider SDKs keep working.</li>
<li><b>Authentication and path rules.</b> The gateway checks the internal key, then its <b>path-based rules</b>: which URL paths, and so which providers and features, this key may use.</li>
<li><b>Rate limit.</b> A per-key request-rate limit on top of the provider's own global limits, so one service cannot exhaust a quota that everyone shares.</li>
<li><b>Key swap.</b> The internal key is replaced with the real provider key, and the gateway forwards the request on the user's behalf. Provider credentials stay inside the gateway, which is what makes revoking or rotating them a one-place job.</li>
<li><b>Unified API.</b> Grab exposes one interface modelled on the OpenAI API (chosen because it is the most widely used). A handler translates each request into the target provider's format and translates the response back. Switching provider is a change of the <code>model</code> parameter, which also makes fallback and dynamic routing easier.</li>
<li><b>Routing.</b> A request for one model can be sent to a similar model backed by <b>reserved capacity</b> (capacity Grab has paid for in advance), so that capacity is used instead of sitting idle. Load balancing across regions works around regional quota limits and cuts rate limiting.</li>
<li><b>Providers.</b> OpenAI, Azure, AWS Bedrock, Google Vertex AI and others, in-house open-source models, and Catwalk (Grab's model-serving platform) offers vLLM for teams that need dedicated instances. The gateway covers more than chat: embeddings, image generation, audio, fine-tuning, file storage, search and context caching.</li>
<li><b>Audit log.</b> For every call, request and response bodies, token usage, URL path and model name go to Grab's data lake, where they can be inspected for threats such as prompt injection or policy violations.</li>
<li><b>Cost attribution.</b> Cost is calculated per request when the response comes back. Async work such as fine-tuning is costed by a daily job. An aggregation job feeds dashboards and showback reports (showing each team what it spent), and alerts fire when a service exceeds its cost threshold.</li>
<li><b>Batch versus online.</b> Batch jobs want throughput and can tolerate failures; online services care about latency and rate limits. Because they share provider quotas, batch traffic at times hurt online uptime. Async (batch) APIs help, though not every use case can wait for them.</li>
</ol>
<h4>The companion: Uber's GenAI Gateway (Uber's engineering blog, July 2024)</h4>
<p>Same idea, built by Uber's Michelangelo team. It is a Go service that mirrors the OpenAI API's HTTP/JSON interface, chosen because of OpenAI's wide adoption and its open-source ecosystem (LangChain and LlamaIndex work against it). Uber argued a home-grown interface would go out of date quickly. Behind it sit OpenAI (through an internal fork of an open-source Go client), Vertex AI (which Google renamed Gemini Enterprise Agent Platform in April 2026; Uber wrote and open-sourced a Go client, <code>uber/go-vertex-ai</code>, because none existed) and Uber-hosted models. Client libraries exist for Python, Java and Go. Access starts with a standard review by Uber's Engineering Security team against its data handling standard.</p>
<p>The request path adds two steps Grab's post does not describe:</p>
<ul>
<li><b>PII redaction</b> before a request goes to an outside vendor: personal data is replaced by typed, numbered placeholders such as <code>ANONYMIZED_NAME_0</code> and <code>ANONYMIZED_PHONE_NUMBER_0</code>.</li>
<li><b>Un-redaction</b> of the response: a stored mapping puts the original values back before the answer reaches the caller.</li>
</ul>
<p>Around these: authentication and authorisation, metrics for reporting and alerting, and audit logs that serve cost attribution, security audits and quality evaluation.</p>
<h4>Each component and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Component</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Gateway pattern: routing, keys, quotas</td><td>AI Module 7, lesson 2</td></tr>
<tr><td>Rate limits and concurrency against a provider</td><td>AI Module 2, lesson 11</td></tr>
<tr><td>Fallback and retries when a provider fails</td><td>AI Module 2, lesson 7</td></tr>
<tr><td>Per-request cost and showback</td><td>AI Module 7, lesson 3 (and AI Module 2, lesson 9)</td></tr>
<tr><td>Audit logs and tracing</td><td>AI Module 5, lesson 8</td></tr>
<tr><td>PII redaction (Uber)</td><td>AI Module 8, lesson 6</td></tr>
<tr><td>Guardrails and prompt-injection filtering (Grab's plan)</td><td>AI Module 8, lessons 2 and 5</td></tr>
<tr><td>Self-hosted models behind the gateway (vLLM)</td><td>AI Module 7, lesson 6</td></tr>
<tr><td>Caching at the platform layer</td><td>AI Module 7, lesson 4</td></tr>
</tbody></table></div>`,
  code: [
    { t: "A toy AI gateway: key check, path rule, per-key rate limit, key swap, audit row and cost per team (plain Python, sample data; its real output is the table at the top of this lesson)", lang: "python", src: `# A toy AI gateway: key check, path rule, per-key rate limit, key swap,
# audit log and per-request cost. All keys, prices and requests are sample data.
from collections import defaultdict

KEYS = {   # internal key -> owner, kind, allowed providers, requests per minute
    "exp-ana-01":  {"team": "ana (exploration)", "env": "staging", "paths": {"openai"}, "rpm": 2},
    "svc-support": {"team": "support-bot",       "env": "prod",    "paths": {"openai", "bedrock"}, "rpm": 100},
}
PROVIDER_KEYS = {"openai": "sk-PROVIDER-xxxx", "bedrock": "aws-role-xxxx"}   # never leave the gateway
MODELS = {"small-a": "openai", "mid-b": "bedrock"}
PRICE_PER_1K = {"small-a": 0.0006, "mid-b": 0.0040}   # sample prices, USD per 1K tokens

used = defaultdict(int)      # key -> requests this minute
audit, cost = [], defaultdict(float)

def handle(key, env, model, tokens):
    k = KEYS.get(key)
    if not k:                         return "401 unknown key"
    if k["env"] != env:               return f"403 {k['env']} key used in {env}"
    provider = MODELS[model]
    if provider not in k["paths"]:    return f"403 key not allowed to call {provider}"
    if used[key] >= k["rpm"]:         return f"429 over {k['rpm']} requests/min for this key"
    used[key] += 1
    headers = {"Authorization": PROVIDER_KEYS[provider]}   # key swap: caller never sees it
    usd = tokens / 1000 * PRICE_PER_1K[model]
    cost[k["team"]] += usd
    audit.append((k["team"], provider, model, tokens))
    return f"200 via {provider}, key swapped, {tokens} tokens, USD {usd:.5f}"

requests = [
    ("svc-support", "prod",    "small-a", 1200),
    ("svc-support", "prod",    "mid-b", 900),
    ("exp-ana-01",  "staging", "small-a", 400),
    ("exp-ana-01",  "staging", "mid-b", 400),
    ("exp-ana-01",  "staging", "small-a", 300),
    ("exp-ana-01",  "staging", "small-a", 300),
    ("exp-ana-01",  "prod",    "small-a", 300),
    ("stolen-key",  "prod",    "small-a", 300),
]
for r in requests:
    print(f"{r[0]:<12} {r[1]:<8} {r[2]:<8} -> {handle(*r)}")
print()
print("audit rows:", len(audit))
for team, usd in cost.items():
    print(f"showback  {team:<18} USD {usd:.5f}")` }
  ],
  deep: `<h4>What went wrong, and what they changed</h4>
<p>Neither post is a v1 → v2 story, but both name the problems that come with running a gateway.</p>
<ul>
<li><b>A thin proxy meets SDK edge cases (Grab).</b> Because the gateway passes requests through to providers, a path or configuration it does not handle breaks some SDK feature in a way that is hard to predict. Grab's fix is process, not architecture: a suite of integration tests that run the real provider SDKs against the gateway before each deploy.</li>
<li><b>Fair sharing of quota (Grab).</b> Online services and batch jobs with very different SLOs (service-level objectives) draw on the same provider capacity. The gateway has to share it out by how critical each use case is and how many requests per second it needs. The post names this as a hard, ongoing problem, not a solved one.</li>
<li><b>Request-count limits are a blunt tool (Grab).</b> Today's limits count requests per key. Grab's stated plan is limits based on token usage or daily and monthly cost, applied across models and providers. A request with 100 tokens and one with 100,000 count the same under a request-rate limit.</li>
<li><b>Keeping up (Grab).</b> New models and features arrive fast, and every one needs gateway work before teams can use it.</li>
<li><b>Redaction costs latency and quality (Uber).</b> Uber says the PII redactor adds latency and can lower result quality: the model sees <code>ANONYMIZED_NAME_0</code> instead of a name, and a name can be context the task needed.</li>
<li><b>Placeholder numbering follows position (Uber).</b> Placeholders are numbered in order of appearance, so the same name can receive a different number depending on where it occurs in the input. That complicates keeping the mapping consistent, for example across turns of a conversation.</li>
</ul>
<h4>Trade-offs and alternatives</h4>
<div class="tbl"><table><thead><tr><th>Choice</th><th>Grab</th><th>Uber</th><th>The trade-off</th></tr></thead><tbody>
<tr><td>API shape</td><td>OpenAI-style API translated to each provider, plus pass-through so provider SDKs still work</td><td>Mirrors OpenAI's HTTP/JSON API</td><td>Copying the most popular API means existing tools work on day one. The cost is that your platform follows one vendor's conventions, and features that other providers have and OpenAI lacks are awkward to expose.</td></tr>
<tr><td>Data protection</td><td>Review at onboarding, path rules, full audit log; built-in guardrails planned</td><td>Security review at onboarding plus PII redaction on every outbound call</td><td>Redacting every call protects by default but costs latency and some quality. Logging everything and auditing later costs nothing per call but catches problems after the fact, and the log itself now holds sensitive data.</td></tr>
<tr><td>Who can start</td><td>Anyone, through short-lived exploration keys from a Slack bot</td><td>After a security review</td><td>Self-service keys drive adoption (more than 3,000 requests at Grab); a review gate per team is slower but tighter.</td></tr>
<tr><td>Capacity</td><td>Dynamic routing onto reserved capacity, cross-region balancing</td><td>Not described</td><td>Routing to a "similar" model saves money but changes the model under a caller who may have tuned prompts for the original.</td></tr>
</tbody></table></div>
<p>The alternative both teams rejected is <b>no gateway</b>: each team integrates providers directly. That is faster for the first team and worse for every team after it. Uber also compared itself with Databricks' MLflow AI Gateway, which used its own route-based syntax, and preferred mirroring OpenAI. A third option today is an open-source or vendor gateway product instead of a home-built one; neither post discusses that.</p>
<p><b>A shared dependency.</b> A gateway in front of every LLM call is also a single point of failure and an extra network hop for all of them. Neither post describes how the gateway itself is made highly available or how much latency it adds.</p>
<h4>What the posts do not say</h4>
<ul>
<li><b>Grab:</b> request volume, QPS or latency added by the gateway; how high availability and failover work; how the router decides which model is "similar"; how streaming responses are handled; what is redacted, if anything, before calls leave (guardrails are listed as future work); how in-house model cost is priced.</li>
<li><b>Uber:</b> which model or method detects PII; where the redaction mapping is stored and for how long; whether there is caching, fallback between providers or rate limiting (none is mentioned); how much latency redaction adds.</li>
<li><b>Both:</b> what share of total spend the cost attribution covers, and any before/after numbers (cost saved, incidents caught). The figures given are adoption and scale, not outcomes.</li>
</ul>
<p>One piece of arithmetic you can do from Uber's numbers: 16 million queries in a 30-day month is about 6 queries per second on average, so the 25 QPS peak is about four times the average. That is modest traffic for a Go service; the hard part of a gateway is the policy, not the throughput.</p>
<h4>How you would build a small version</h4>
<ol>
<li>Start from the toy above: a key table (owner, environment, allowed providers, limit), a check function, and a provider key map that never leaves the service.</li>
<li>Put it behind an HTTP endpoint that accepts the OpenAI chat format, so existing SDKs work by changing the base URL. Add one translator for a second provider.</li>
<li>Replace the per-minute counter with a token bucket keyed by API key (AI Module 2, lesson 11), and add a second bucket counting tokens, not requests.</li>
<li>Write one audit row per call to a table: key, team, model, input and output tokens, latency, status. Compute cost from a price table, and build a daily per-team rollup with an alert threshold.</li>
<li>Add fallback: if the provider returns 429 or 5xx, retry once on an equivalent model, and record that the fallback happened.</li>
<li>Optionally add a redaction step in front of outbound calls (AI Module 8, lesson 6), and measure what it does to latency and answer quality on a small test set before turning it on for everyone.</li>
<li>Run the provider's own SDK against your gateway in CI, as Grab does, so a missing path fails a test, not a user.</li>
</ol>`,
  prod: `<ul>
<li><b>Build the gateway before the tenth use case, not after the hundredth.</b> Every team that integrates directly is a migration you will run later. Grab's and Uber's scale figures (more than 300 use cases; 60+ use cases and about 30 teams) are what "later" looks like.</li>
<li><b>Make the provider key something no application holds.</b> Key swap at the gateway means rotating or revoking a provider credential is one change, and a leaked application key can be scoped and expired.</li>
<li><b>Make experiments cheap and fenced.</b> Short-lived, rate-limited, staging-only keys from a chat bot are a good pattern: people try things without a ticket, and nothing they try can hit production.</li>
<li><b>Limit by tokens and money, not only requests.</b> Grab lists this as its next step. Start there.</li>
<li><b>Separate batch from online.</b> Give batch jobs their own quota or an async path, or they will take your online service's capacity on the worst possible day.</li>
<li><b>Decide what the audit log may contain.</b> Logging full bodies is the best security tool you have and also a store of every sensitive prompt. Set retention and access rules for it.</li>
<li><b>Test the gateway with real SDKs in CI.</b></li>
</ul>
<p><b>In a source-to-pay platform.</b> An agentic procurement product runs many LLM features: invoice extraction (lesson 2), supplier-ticket triage (lesson 4), contract and policy checks, a buyer-facing assistant. A gateway gives you per-customer keys and per-customer cost showback (essential for pricing a multi-tenant SaaS product), path rules that keep a customer's restricted data away from providers it has not approved, PII and bank-detail redaction before calls leave, and an audit trail that finance and compliance reviewers can query. Routing lets you move bulk jobs such as nightly invoice backfills to a batch path so they do not slow down a buyer waiting on a chat answer.</p>
<div class="say"><b>Say it in an interview:</b> "An AI gateway is one internal service every LLM call goes through. Grab's, described in February 2025, is a reverse proxy: teams change only their base URL, and the gateway checks an internal key and its path rules, applies a per-key rate limit, swaps in the real provider key, translates one OpenAI-style API to OpenAI, Azure, Bedrock, Vertex and in-house vLLM models, and can route to reserved capacity or another region. Every call's bodies, tokens and model go to the data lake for audit, and cost is computed per request for showback and alerts. That serves more than 300 use cases and over 50 models, and more than 3,000 employees have used short-lived exploration keys. Uber's GenAI Gateway has the same shape at about 16 million queries a month and adds PII redaction with placeholders, at some cost in latency and quality. Hard parts both teams name: SDK edge cases, which Grab handles with SDK integration tests, and fair sharing of quota between batch and online traffic. I'd add token-based limits from day one."</div>
<p><b>Next:</b> this is the last case in the module. Go back to lesson 1's overview table: the gateway is the row every other case quietly depends on. Pick three cases and practise the 90-second walkthrough from lesson 1 on each, naming the gateway, retrieval, eval and human-review choices out loud.</p>`,
  quiz: [
    { q: "A Grab engineer gets an exploration key from the Slack bot and tries to call the gateway from a production service. What does Grab's design say should happen?", o: ["It works, but the call is billed to the platform team", "It fails: exploration keys work only in staging, are short-lived and have stricter limits", "It works for up to 50 models", "It is routed to reserved capacity"], a: 1, why: "Exploration keys are for prototyping: valid a few days, stricter rate limits, staging only. Production uses service keys issued after the mini-RFC and checklist review." },
    { q: "Why does key swapping at the gateway matter?", o: ["It makes responses faster", "Application teams never hold provider credentials, so provider keys can be rotated or revoked in one place and a leaked internal key can be scoped and expired", "It lets the provider bill each team directly", "It is required by the OpenAI API format"], a: 1, why: "The internal key identifies the caller to the gateway; the provider key lives only inside the gateway. That separation is what makes access control and revocation a one-place job." },
    { q: "Grab currently limits requests per key. Which problem does that leave open, according to its own future plans?", o: ["Callers can use any provider", "A huge request counts the same as a tiny one, so limits based on token usage or daily and monthly cost are planned", "Exploration keys never expire", "Batch jobs cannot use the gateway at all"], a: 1, why: "Request-rate limits ignore size. Grab lists token- and cost-based limits across models and providers as next steps." },
    { q: "What does Uber's PII redactor do, and what cost does Uber name?", o: ["Deletes personal data from logs only; no cost", "Replaces personal data with numbered placeholders before calls to outside vendors and restores it in the response; it adds latency and can lower result quality", "Blocks any request that contains a name", "Encrypts the whole prompt end to end; it doubles token cost"], a: 1, why: "Placeholders such as ANONYMIZED_NAME_0 go out, the stored mapping restores real values on the way back. Uber says this adds latency and can affect quality, and numbering by position complicates the mapping." },
    { q: "Uber reports 16 million queries a month and a peak of 25 QPS. What does that tell you about where the engineering effort in a gateway goes?", o: ["Throughput is the main challenge", "About 6 QPS on average with a peak about four times that is modest load; the hard parts are policy: access, redaction, quotas, audit and cost", "The gateway must be rewritten in C++", "Nothing, since the numbers are monthly"], a: 1, why: "16M / (30 × 86,400 s) ≈ 6 QPS. A Go service handles that easily; both posts spend their words on keys, review, redaction, routing, quotas, audit and cost." }
  ]
},
{
  t: "DoorDash: Dasher support with RAG, a two-tier guardrail and an LLM judge",
  zero: `<p>A Dasher (a DoorDash delivery driver) arrives at a restaurant and finds it closed. The order is in the car's queue, the customer is waiting, and the Dasher opens the support chat. Before LLMs, DoorDash's automated support followed <b>pre-built resolution flows</b>: decision trees written for known issues. Anything outside those paths waited for a human. A knowledge base (KB) of help articles existed, but the articles were hard to find, slow to read on a phone mid-delivery, and written only in English while many Dashers prefer another language.</p>
<p>DoorDash's engineering blog (September 2024) describes how the team put a <b>RAG chatbot</b> over those KB articles, and, more importantly, the three systems they built around it so it could be trusted: an online <b>LLM Guardrail</b>, an offline <b>LLM Judge</b>, and a <b>quality-improvement pipeline</b>.</p>
<p><b>Why it was hard.</b> The post lists five problems with running RAG for this use case (it names GPT-4 and Claude-3 as example models, without saying which one runs in production):</p>
<ul>
<li><b>Groundedness:</b> replies sometimes sounded natural but were wrong, often because the model fell back on outdated DoorDash facts it had absorbed from public text such as Reddit, Quora and Twitter.</li>
<li><b>Summarising the conversation:</b> the Dasher's issue changes as the chat goes on, and the summary decides what gets retrieved.</li>
<li><b>Language consistency:</b> a model asked to reply in another language may slip back into English, especially when the prompt itself is English.</li>
<li><b>Actions that match words:</b> if the bot calls an API (for example to act on an order), the call must agree with what the reply text says.</li>
<li><b>Latency:</b> from under a second to tens of seconds, depending on model and prompt size.</li>
</ul>
<p><b>The real thing first.</b> The heart of the design is a guardrail that checks every reply before a Dasher sees it, in two tiers: a cheap similarity check on every reply, and an LLM evaluator only for the replies the cheap check flags. Here is a scaled-down version run on four sample replies to the closed-restaurant question (sample KB text and replies written for this lesson; the tier-2 verdicts are labelled sample outputs, not a real model; the code is further down and this is its real output):</p>
<div class="worked">A  tier1 min-sim 0.87  PASS -&gt; show to Dasher (no LLM call)<br>B  tier1 min-sim 0.97  PASS -&gt; show to Dasher (no LLM call)<br>C  tier1 min-sim 0.29  FLAG -&gt; tier2 PASS: Paraphrase of the article: closed store -&gt; mark unable to pickup, fee still paid. -&gt; show to Dasher<br>D  tier1 min-sim 0.18  FLAG -&gt; tier2 FAIL: Claims a $10 bonus; no KB article supports it. Possible hallucination. -&gt; block -&gt; retry or hand to a human agent<br><br>LLM evaluator calls: 2 of 4 replies</div>
<p>Reply C is correct but paraphrased, so word overlap is low and the cheap tier flags it; the LLM tier clears it. Reply D invents a bonus; both tiers catch it. Only half the replies needed the expensive check. That is the trade DoorDash made, at their scale.</p>
<p><b>DoorDash's results</b> (as the post states them):</p>
<div class="tbl"><table><thead><tr><th>What</th><th>Figure in the post</th></tr></thead><tbody>
<tr><td>Overall hallucinations, after adding the two-tier guardrail</td><td>reduced by 90%</td></tr>
<tr><td>Potentially severe compliance issues</td><td>reduced by 99%</td></tr>
<tr><td>Dashers helped autonomously</td><td>thousands each day</td></tr>
<tr><td>Transcripts read by hand to define quality</td><td>thousands</td></tr>
</tbody></table></div>
<div class="callout key"><b>This lesson shows</b> the RAG flow (summarise, retrieve similar past cases, generate), the two-tier guardrail and why the first, fancier guardrail was dropped, how the LLM Judge turns open-ended review into multiple-choice monitors, and how prompt changes are blocked by regression tests. Then what the post leaves out and how to build a small version.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 470" role="img" aria-label="DoorDash Dasher support: the conversation is summarised, similar past cases point to KB articles, an LLM writes a reply, a cheap similarity check and then an LLM evaluator guard it before it is shown or handed to a human; offline an LLM judge and a quality loop with regression tests improve the KB and prompts"><g data-s="1"><use href="#i-person" x="26" y="50" width="44" height="44" class="ico"/><text class="t-l" x="48" y="118" text-anchor="middle">Dasher</text><text class="t-n" x="48" y="136" text-anchor="middle">multi-turn</text><text class="t-n" x="48" y="152" text-anchor="middle">chat</text><path class="ar" d="M76 76 L112 76"/></g><g data-s="2"><rect class="n-ai" x="116" y="40" width="148" height="72" rx="10"/><use href="#i-llm" x="124" y="50" width="34" height="34" class="ico-ai"/><text class="t-l" x="214" y="82" text-anchor="middle">Summarise</text><text class="t-n" x="189" y="130" text-anchor="middle">core issue,</text><text class="t-n" x="189" y="146" text-anchor="middle">tracks changes</text></g><g data-s="3"><path class="ar" d="M266 76 L290 76"/><rect class="n" x="294" y="40" width="140" height="72" rx="10"/><use href="#i-db" x="302" y="50" width="34" height="34" class="ico"/><text class="t-l" x="388" y="82" text-anchor="middle">Past cases</text><text class="t-n" x="364" y="130" text-anchor="middle">top N similar</text><text class="t-n" x="364" y="146" text-anchor="middle">→ KB articles</text></g><g data-s="4"><path class="ar" d="M436 76 L470 76"/><rect class="n-ai" x="474" y="40" width="130" height="72" rx="10"/><use href="#i-llm" x="482" y="50" width="34" height="34" class="ico-ai"/><text class="t-l" x="562" y="82" text-anchor="middle">Generate</text><text class="t-n" x="539" y="130" text-anchor="middle">chat + summary</text><text class="t-n" x="539" y="146" text-anchor="middle">+ KB articles</text></g><g data-s="5"><path class="ar" d="M606 76 L650 76 L650 186"/><rect class="n-ai" x="520" y="190" width="170" height="76" rx="10"/><use href="#i-gear" x="528" y="200" width="34" height="34" class="ico-ai"/><text class="t-l" x="624" y="218" text-anchor="middle">Tier 1</text><text class="t-n" x="624" y="240" text-anchor="middle">sliding window</text><text class="t-n" x="624" y="256" text-anchor="middle">vs KB segments</text><path class="ar" d="M640 268 L640 320 L588 320"/><text class="t-n" x="664" y="300" text-anchor="middle">pass</text><rect class="n-ok" x="380" y="296" width="204" height="52" rx="10"/><use href="#i-check" x="388" y="304" width="34" height="34" class="ico-ok"/><text class="t-l" x="496" y="327" text-anchor="middle">Reply shown</text></g><g data-s="6"><path class="ar" d="M518 228 L474 228"/><text class="t-n" x="496" y="220" text-anchor="middle">flag</text><rect class="n-ai" x="300" y="190" width="170" height="76" rx="10"/><use href="#i-llm" x="308" y="200" width="34" height="34" class="ico-ai"/><text class="t-l" x="404" y="218" text-anchor="middle">Tier 2</text><text class="t-n" x="400" y="240" text-anchor="middle">LLM evaluator</text><text class="t-n" x="400" y="256" text-anchor="middle">grounded · policy</text><path class="ar" d="M420 268 L420 292"/><path class="ar-w" d="M298 228 L228 228"/><text class="t-n" x="262" y="220" text-anchor="middle">fail</text><rect class="n-warn" x="40" y="190" width="184" height="76" rx="10"/><use href="#i-person" x="48" y="206" width="36" height="36" class="ico-warn"/><text class="t-l" x="150" y="224" text-anchor="middle">Human agent</text><text class="t-n" x="150" y="246" text-anchor="middle">or retry</text><text class="t-n" x="200" y="316" text-anchor="middle">hallucinations −90%</text><text class="t-n" x="200" y="334" text-anchor="middle">severe compliance −99%</text></g><g data-s="7"><text class="t-s" x="16" y="388">OFFLINE QUALITY LOOP</text><path class="ar-d" d="M482 350 L482 372 L170 372 L170 392"/><rect class="n-ai" x="40" y="396" width="260" height="56" rx="10"/><use href="#i-llm" x="48" y="406" width="34" height="34" class="ico-ai"/><text class="t-l" x="186" y="420" text-anchor="middle">LLM Judge</text><text class="t-n" x="186" y="440" text-anchor="middle">5 aspects + human review</text></g><g data-s="8"><path class="ar" d="M302 424 L360 424"/><rect class="n" x="364" y="396" width="320" height="56" rx="10"/><use href="#i-gear" x="372" y="406" width="34" height="34" class="ico"/><text class="t-l" x="540" y="420" text-anchor="middle">Fix KB, retrieval, prompts</text><text class="t-n" x="540" y="440" text-anchor="middle">Promptfoo tests gate changes</text><path class="ar-d" d="M686 424 L708 424 L708 22 L539 22 L539 38"/></g></svg>`,
    steps: [
      "A Dasher hits a problem mid-delivery and opens the support chat. The conversation may run several turns, and the issue can change as it goes.",
      "First, an LLM condenses the whole conversation into the core problem. This summary drives retrieval, so a wrong summary means the wrong articles.",
      "The summary is used to search historical cases that were previously resolved with KB information, returning the top N similar ones. Each of those cases maps to a specific KB article.",
      "The articles go into a prompt template with the conversation and the summary, and the chatbot generates a reply tailored to this Dasher.",
      "Every reply passes the guardrail before anyone sees it. Tier 1 is a cheap in-house check: semantic similarity between the reply and KB article segments, using a sliding window. A close match means the reply is probably grounded, and it is shown.",
      "Only flagged replies reach tier 2: an LLM evaluator that gets the reply, the KB articles and the conversation, and judges groundedness, coherence and policy compliance. A reply must pass every test; failures are retried or go to a human agent. Result: hallucinations down 90%, potentially severe compliance issues down 99%.",
      "Offline, an LLM Judge scores transcripts on five aspects the team defined after reading thousands of chats by hand. A human team reviews a random sample to keep the judge calibrated.",
      "What the judge finds feeds a quality loop: fix the KB, improve retrieval, rewrite prompts. Every prompt change runs a Promptfoo test suite first, and a failing prompt is blocked."
    ],
    cap: "DoorDash Dasher support: RAG over past cases and KB articles, a two-tier guardrail on every reply, and an offline judge-plus-regression-test loop. Figures from DoorDash's September 2024 post."
  },
  how: `<h4>Step by step, in the order data flows (DoorDash's engineering blog, September 2024)</h4>
<ol>
<li><b>Condense the conversation.</b> When a Dasher reports an issue, the system first summarises the entire conversation to pin down the core problem. This is a separate LLM step because in a multi-turn chat the issue moves: "the restaurant is closed" can become "the app won't let me mark it". The post calls out summarisation accuracy as one of its five challenges because retrieval depends on it. Later, under retrieval improvements, the team describes <b>query contextualisation</b>: turning the full history into one concise query.</li>
<li><b>Retrieve similar resolved cases, not just articles.</b> The summary is used to search historical data for the top N similar cases that were previously resolved with KB information. Each matched case corresponds to a specific KB article, and those articles are what get used. This is an indirect retrieval: match the problem to past problems, then follow the link to the article that solved them. The post says the team chose the embedding model from a few candidates within its vector store, but does not name the model or the store.</li>
<li><b>Generate.</b> The relevant articles are integrated into a prompt template. The chatbot writes its reply from three things: the conversation context, the issue summary and the KB articles. Replying in the Dasher's language happens here, which is why language consistency is a stated risk.</li>
<li><b>Guardrail, tier 1 (every reply).</b> A cost-effective, in-house shallow check compares the reply with KB article segments by semantic similarity, using a sliding window over the articles. If some window of the article closely matches the reply, the reply is less likely to be a hallucination.</li>
<li><b>Guardrail, tier 2 (flagged replies only).</b> If tier 1 flags the reply, a prompt is built with the initial reply, the relevant KB articles and the conversation history. An evaluation model judges whether the reply is grounded, and also checks coherence with the conversation and compliance with company policy. It can return a rationale, which helps debugging. A reply must pass all guardrail tests to be shown.</li>
<li><b>Fail safe.</b> Generating, checking and possibly regenerating takes time. Because problematic replies are relatively few, the team chose to hand those cases to human agents rather than keep retrying.</li>
<li><b>LLM Judge (offline monitoring).</b> Dasher feedback, how often a human gets involved, and delivery speed were too coarse to act on. So the team read thousands of transcripts by hand and defined five quality aspects: retrieval correctness, response accuracy, grammar and language accuracy, coherence with the context, and relevance to the Dasher's request. Each aspect has a monitor, either a prompt to a more capable LLM or a rule such as a regular expression. Overall quality is first explored with open-ended questions to the judge; the answers are summarised into common issues, and the frequent ones become multiple-choice questions or rules that can be tracked over time. A human team reviews a random sample of transcripts, and the two are calibrated against each other.</li>
<li><b>Quality improvement and regression prevention.</b> Human support agents act as subject-matter experts. Fixes go in four places: the KB (the judge found misleading terminology to remove; a friendlier KB management portal was in development), retrieval (query contextualisation, embedding model choice), prompts (see below) and tests. Every prompt change triggers a predefined test suite in Promptfoo, an open-source eval tool used much like unit tests; failing prompts are blocked, and each newly found issue is added to the suite.</li>
</ol>
<h4>The prompt changes they describe</h4>
<ul>
<li>Break a complex prompt into smaller parts, run in parallel where possible.</li>
<li>Avoid negative instructions ("don't do X"); state the desired action and show examples.</li>
<li>Use chain-of-thought so the model's reasoning is visible, which helps catch logic errors and hallucinations.</li>
</ul>
<h4>Each technique and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Technique in DoorDash's system</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Why models invent facts (stale training data)</td><td>AI Module 1, lesson 6</td></tr>
<tr><td>Condensing a conversation into one query</td><td>AI Module 4, lesson 10</td></tr>
<tr><td>Vector search over past cases</td><td>AI Module 4, lesson 7</td></tr>
<tr><td>Putting retrieved articles into a prompt template</td><td>AI Module 2, lesson 8</td></tr>
<tr><td>Grounded answers and refusing when unsupported</td><td>AI Module 4, lesson 12</td></tr>
<tr><td>Guardrails on model output</td><td>AI Module 8, lesson 5</td></tr>
<tr><td>Positive instructions, examples, step-by-step reasoning</td><td>AI Module 2, lesson 2</td></tr>
<tr><td>LLM as a judge, calibrated against humans</td><td>AI Module 5, lesson 5</td></tr>
<tr><td>Reading transcripts to decide what to measure</td><td>AI Module 5, lesson 10</td></tr>
<tr><td>Prompt regression tests in CI (Promptfoo)</td><td>AI Module 5, lesson 7</td></tr>
<tr><td>Fallback to a human when a check fails</td><td>AI Module 2, lesson 7</td></tr>
</tbody></table></div>`,
  code: [
    { t: "A two-tier guardrail, scaled down: sliding-window similarity first, LLM evaluator only on flags (plain Python, sample data; tier-2 verdicts are labelled samples, no model)", lang: "Python", src: String.raw`# Two-tier guardrail, scaled down. Sample data written for this lesson (not DoorDash's).
# Tier 1: cheap check. Slide a window over the KB article and find the best word-overlap
#         (cosine of word counts) with each sentence of the draft reply.
# Tier 2: only for replies tier 1 flags, ask an LLM evaluator (here: labelled sample verdicts).
import math, re
from collections import Counter

KB = ("If the restaurant is closed when you arrive, mark the order as unable to pickup in the app. "
      "You will still receive the delivery fee for your time. "
      "Contact support if the app does not show the unable to pickup option. "
      "Do not throw away food from a cancelled order until support confirms.")

def words(s): return re.findall(r"[a-z']+", s.lower())
def cosine(a, b):
    ca, cb = Counter(a), Counter(b)
    dot = sum(ca[w] * cb[w] for w in ca)
    na = math.sqrt(sum(v * v for v in ca.values())); nb = math.sqrt(sum(v * v for v in cb.values()))
    return dot / (na * nb) if na and nb else 0.0

def tier1(reply, window=14, stride=4, threshold=0.45):
    kb = words(KB)
    windows = [kb[i:i + window] for i in range(0, max(1, len(kb) - window + 1), stride)]
    sentences = [s for s in re.split(r"(?<=[.!?])\s+", reply) if s]
    scores = [max(cosine(words(s), w) for w in windows) for s in sentences]
    return min(scores), min(scores) >= threshold   # every sentence must be supported

# Sample LLM-evaluator verdicts for flagged replies (what a grader prompt might return).
SAMPLE_TIER2 = {
    "C": ("pass", "Paraphrase of the article: closed store -> mark unable to pickup, fee still paid."),
    "D": ("fail", "Claims a $10 bonus; no KB article supports it. Possible hallucination."),
}

replies = {
    "A": "Mark the order as unable to pickup in the app. You will still receive the delivery fee for your time.",
    "B": "Contact support if the app does not show the unable to pickup option.",
    "C": "Since the store is shut, tap that you could not collect it. You still get paid for the trip.",
    "D": "Mark the order as unable to pickup. You will also get a $10 closed-store bonus.",
}
llm_calls = 0
for k, r in replies.items():
    score, ok = tier1(r)
    if ok:
        print(f"{k}  tier1 min-sim {score:.2f}  PASS -> show to Dasher (no LLM call)")
        continue
    llm_calls += 1
    verdict, why = SAMPLE_TIER2[k]
    action = "show to Dasher" if verdict == "pass" else "block -> retry or hand to a human agent"
    print(f"{k}  tier1 min-sim {score:.2f}  FLAG -> tier2 {verdict.upper()}: {why} -> {action}")
print(f"\nLLM evaluator calls: {llm_calls} of {len(replies)} replies")` }
  ],
  deep: `<h4>Reading the guardrail run</h4>
<p>The real output at the top of the lesson shows both sides of a cheap first tier. Replies A and B reuse the article's wording and score 0.87 and 0.97, so they pass with no model call. Reply C is right but paraphrased ("store is shut", "get paid for the trip") and scores 0.29: a <b>false alarm</b> that costs one evaluator call but no harm. Reply D copies the article's first sentence and then adds an invented bonus; checking <b>every sentence</b> (the minimum, not the average) is what catches it at 0.18. If tier 1 only averaged the sentences, D's copied first half would hide the invented second half. DoorDash used semantic similarity rather than word overlap, which tolerates paraphrase better, but the shape is the same: tier 1 is tuned to let only clear matches through, and tier 2 absorbs the doubtful ones.</p>
<h4>What they changed, and why</h4>
<ul>
<li><b>From one sophisticated guardrail to two tiers.</b> The team first tested a more sophisticated guardrail model on every reply. Response times went up and token usage made it prohibitively expensive. The fix was not a cheaper model but a cheaper <b>first pass</b>: an in-house similarity check on everything, and the LLM evaluator only where it is needed.</li>
<li><b>From retry-until-pass to hand-off.</b> Generate, check, regenerate, check again adds latency to a Dasher waiting at a closed restaurant. Since problem replies are relatively few, routing them to a human agent was the better trade.</li>
<li><b>From coarse signals to a defined rubric.</b> Feedback scores, human-engagement rate and delivery speed told the team something was wrong, not what. Reading thousands of transcripts produced five concrete aspects, and open-ended judge questions were narrowed into multiple-choice ones once the common issues were known. Open questions find new problems; multiple-choice questions track known ones cheaply and consistently.</li>
<li><b>From fixing prompts to fixing the source.</b> Some bad answers were not model failures at all: the KB had misleading terminology. The judge made that visible, and the fix went into the articles.</li>
</ul>
<h4>Trade-offs</h4>
<div class="tbl"><table><thead><tr><th>Choice</th><th>What it buys</th><th>What it costs</th></tr></thead><tbody>
<tr><td>Similarity check on every reply, LLM check only on flags</td><td>Most replies avoid an extra model call; cost and latency drop</td><td>Tier 1 misses fluent hallucinations that happen to share words with the article; the threshold needs tuning and monitoring</td></tr>
<tr><td>Strict "must pass all tests" rule</td><td>Severe compliance issues down 99%</td><td>More false alarms, so more hand-offs to humans</td></tr>
<tr><td>Hand off failures instead of regenerating</td><td>Bounded latency; a person handles the hard cases</td><td>Human agent time; the bot looks less capable on edge cases</td></tr>
<tr><td>Retrieve via similar past cases</td><td>Matches how Dashers describe problems, not how articles are titled</td><td>Needs a history of resolved cases linked to articles; new issues have no precedent</td></tr>
<tr><td>LLM Judge plus human sampling</td><td>Scales review to all transcripts, stays calibrated</td><td>A second model to maintain; the judge itself can drift</td></tr>
</tbody></table></div>
<p>An alternative they did not describe is a trained classifier (for example a natural-language-inference model) as tier 1: more accurate than raw similarity, still far cheaper than an LLM. Another is constraining the bot to quote KB text verbatim, which makes grounding trivial to check but reads badly and does not translate.</p>
<h4>What the post does not say</h4>
<ul>
<li>Which LLM generates replies or evaluates them in production (GPT-4 and Claude-3 are named only as examples), which embedding model or vector store is used, or how large N is.</li>
<li>The tier-1 similarity threshold, window size, or what share of replies reach tier 2.</li>
<li>The baseline for "90% fewer hallucinations" and "99% fewer severe compliance issues": how hallucinations were counted, over what period, and against which earlier version.</li>
<li>Any latency figure for the deployed system, any resolution or automation rate, or any cost.</li>
<li>How the bot's API actions (function calls) are checked against the reply text, beyond naming it as a challenge.</li>
<li>How language consistency is enforced or measured, beyond the judge's grammar-and-language aspect.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Take 30–50 help articles from your own product (or the course's Riverside FC corpus) and write 100 realistic support chats, some multi-turn, with the article that resolves each.</li>
<li>Summarise each chat into one query with a fixed prompt; embed the queries of resolved chats so a new chat finds its nearest past cases and their linked articles.</li>
<li>Generate a reply from chat + summary + articles, asking for the user's language.</li>
<li>Tier 1: embed reply sentences and sliding windows of the articles (an embedding model, or the word-count cosine above to start); flag if any sentence's best match is below a threshold you tune on 50 labelled replies.</li>
<li>Tier 2: a grader prompt that returns JSON <code>{grounded, coherent, policy_ok, rationale}</code>; block on any false and route to a "human" queue.</li>
<li>Offline: read 50 transcripts yourself, write your own five aspects, turn them into multiple-choice judge questions, and check judge-versus-you agreement on 30 transcripts.</li>
<li>Put 20 test chats in Promptfoo (or a pytest file) and run them on every prompt change. Report three numbers: share of replies reaching tier 2, hallucinations caught on a seeded set, and judge agreement with you.</li>
</ol>`,
  prod: `<ul>
<li><b>Put a cheap check in front of an expensive one.</b> A tiered guardrail is the same idea as a cache: most traffic is easy, so pay for intelligence only on the hard part. Tune tier 1 to be strict (false alarms are cheap) and measure how often it escalates.</li>
<li><b>Check the worst sentence, not the average.</b> A hallucination is often one invented claim inside an otherwise copied answer.</li>
<li><b>Decide the failure path up front.</b> DoorDash chose a human hand-off over endless retries. Know what happens when the guardrail says no, and what it costs.</li>
<li><b>Coarse business metrics are not quality metrics.</b> Read transcripts until you can name the failure types, then monitor each one separately.</li>
<li><b>Open questions to discover, multiple choice to monitor.</b> Use open-ended judge prompts to find new issues; convert frequent ones into fixed questions or rules.</li>
<li><b>Treat prompts like code.</b> A regression suite that blocks a failing prompt change, growing with every new issue, is the cheapest insurance you can buy.</li>
<li><b>Sometimes the fix is the data.</b> Bad answers can come from bad articles; give the people who own the KB a way to fix it.</li>
</ul>
<p><b>In a source-to-pay platform.</b> Supplier and requester help desks look just like Dasher support: "my invoice was rejected", "the PO is stuck in approval", "how do I add a bank account". Retrieve past resolved tickets and the policy page each one cited, generate a reply in the supplier's language, and run a two-tier guardrail: similarity against the cited policy text for every reply, an LLM check for flagged ones, and a hard block on anything that promises payment dates or changes bank details. Anything blocked goes to the AP help desk. Offline, a judge scores transcripts on aspects you define (policy correctness, tone, right next step), and every prompt change runs a regression suite of past tricky tickets.</p>
<div class="say"><b>Say it in an interview:</b> "DoorDash put a RAG chatbot in front of Dasher support, because the old flow-based bot only covered a small set of issues and the help articles were hard to find, slow to read mid-delivery and English-only. The flow is: summarise the whole conversation into the core issue, search past resolved cases for the top N similar ones, follow each to its KB article, and generate a reply from the chat, the summary and the articles. The interesting part is the guardrail. Their first, more sophisticated guardrail model was too slow and too expensive per reply, so they went to two tiers: a cheap in-house sliding-window similarity check against KB segments on every reply, and an LLM evaluator for groundedness, coherence and policy only when tier one flags. A reply must pass everything, and failures go to a human. They report 90% fewer hallucinations and 99% fewer potentially severe compliance issues. Offline, an LLM judge scores five aspects they defined after reading thousands of transcripts, calibrated against human review, and every prompt change has to pass a Promptfoo regression suite. What they don't publish is the model, the baseline for those percentages, or latency, so I'd ask for those first."</div>
<p><b>Next:</b> DoorDash's quality depends on retrieving the right article. Lesson 15 zooms into that retrieval step at Intercom: why Fin replaced a vendor reranker with its own model trained on an LLM's rankings, and how it proved the change offline, in a backtest and in a 1.5-million-conversation A/B test.</p>`,
  quiz: [
    { q: "Why did DoorDash move from its first guardrail design to a two-tier guardrail?", o: ["The first model hallucinated more than the chatbot", "A more sophisticated guardrail model on every reply increased response times and token usage to the point of being prohibitively expensive", "Regulators required two independent checks", "The vector store could not return KB segments fast enough"], a: 1, why: "The fix was a cheap in-house similarity check on every reply, with the LLM evaluator only for the replies it flags." },
    { q: "What does tier 1 of DoorDash's guardrail compare?", o: ["The reply against a list of banned words", "The reply's sentiment against the Dasher's message", "The reply against KB article segments, by semantic similarity using a sliding window", "The reply against previous replies to the same Dasher"], a: 2, why: "A close match between the reply and some window of the article suggests the reply is grounded; a weak match flags it for the LLM evaluator." },
    { q: "In the lesson's sample run, reply D copies the article's first sentence and adds an invented $10 bonus. Why does checking the minimum sentence score catch it when an average might not?", o: ["The minimum is cheaper to compute", "The copied sentence scores high and would lift an average; the invented sentence alone scores low (0.18 overall minimum), so the minimum exposes it", "Averages cannot be computed on short replies", "The bonus contains a number, which tier 1 rejects automatically"], a: 1, why: "A hallucination is often one unsupported claim inside otherwise grounded text. Taking the weakest sentence stops the good sentences from hiding it." },
    { q: "How did DoorDash's LLM Judge evolve from exploration to monitoring?", o: ["It started with multiple-choice questions and moved to free text", "Open-ended questions found common issues; frequent ones were turned into multiple-choice questions or rules for ongoing monitoring, with human review of random samples for calibration", "It replaced human reviewers entirely", "It only measured Dasher satisfaction scores"], a: 1, why: "Open questions discover unknown problems; fixed questions and regex rules track known ones consistently and cheaply. Human sampling keeps the judge honest." },
    { q: "What stops a bad prompt change from reaching production in DoorDash's pipeline?", o: ["A manager approves each prompt", "A predefined Promptfoo test suite runs on every prompt change and blocks failing prompts; new issues are added to the suite", "The guardrail retrains itself", "Prompts are frozen after launch"], a: 1, why: "Prompt changes are treated like code changes: a regression suite gates them, and it grows with every issue the judge or reviewers find." }
  ]
},
{
  t: "Intercom Fin: a custom reranker",
  zero: `<p>Fin is Intercom's AI support agent. A company connects its help centre, and Fin answers that company's customers in chat. Every answer depends on one quiet step in the middle of the pipeline: out of the 40 help-article passages that vector search returns, which few actually answer this question? Only those fit into the model's context, so if the order is wrong, the answer is wrong or missing.</p>
<p>That ordering step is <b>reranking</b>. Fin used Cohere's Rerank-v3.5, a commercial reranker sold as an API. In a post on Fin's research site (Intercom, September 2025), the team explains why they replaced it with their own model, how they trained it, and how they proved it was better before switching.</p>
<p><b>Why it was hard.</b> The constraints pull in different directions:</p>
<ul>
<li><b>Quality:</b> Cohere's reranker was good, so any replacement had to match or beat it.</li>
<li><b>Cost and control:</b> it was expensive at Fin's volume and created a dependency on one vendor.</li>
<li><b>Latency:</b> the obvious alternative, asking an LLM to rerank, was too slow for live chat.</li>
<li><b>Open-source models</b> they tried (BGE-large and BGE-m3) did not reach the quality they needed.</li>
</ul>
<p><b>The real thing first: what "better ranking" means.</b> Here is one sample question ("how do I get a refund?") with 8 candidate passages (Fin uses 40). A teacher has ranked them and marked three as relevant; two rerankers produce scores. The code further down computes the same four metrics Intercom reports, plus the loss it trained with, and then fills a 1,500-token context the way the pipeline does. Sample data written for this lesson; this is the code's real output:</p>
<div class="worked">metric                  model A  model B<br>MAP (1 query = AP)        0.533    0.917<br>NDCG@3                    0.684    0.903<br>Recall@3                  0.333    0.667<br>Kendall tau               0.357    0.786<br>RankNet loss (lower)     16.837   15.515<br>model A context (1,500-token budget): ['pricing-page', 'refund-policy', 'cancel-plan'] = 1420 tokens; relevant 1/3<br>model B context (1,500-token budget): ['refund-policy', 'refund-how-to'] = 1030 tokens; relevant 2/3</div>
<p>Model A puts the pricing page first, and that one mistake costs most of the context budget: only one of the three relevant passages reaches the LLM. Model B gets two in. Ranking quality turns directly into what the answer can be built from.</p>
<p><b>Intercom's results</b> (as the post states them; Fin-cx-reranker is the new model):</p>
<div class="tbl"><table><thead><tr><th>Measure</th><th>Cohere Rerank-v3.5</th><th>Fin-cx-reranker</th></tr></thead><tbody>
<tr><td>MAP, offline benchmark (3,000 queries)</td><td>0.521</td><td>0.612 (+17.5%)</td></tr>
<tr><td>NDCG@10</td><td>0.570</td><td>0.665 (+16.7%)</td></tr>
<tr><td>Recall@10</td><td>0.636</td><td>0.720 (+13.1%)</td></tr>
<tr><td>Kendall tau</td><td>0.326</td><td>0.400 (+22.7%)</td></tr>
<tr><td>Backtest precision of cited passages, first 1,500 tokens (1,500 conversations)</td><td>0.239 ± 0.004</td><td>0.254 ± 0.005</td></tr>
<tr><td>Backtest recall, first 1,500 tokens</td><td>0.677 ± 0.010</td><td>0.698 ± 0.010</td></tr>
<tr><td>Online A/B test, 1.5M conversations: P50 latency</td><td colspan="2">about 150 ms, unchanged</td></tr>
<tr><td>Online A/B test: Resolution Rate</td><td colspan="2">statistically significant improvement (p &lt; 0.01); size not disclosed</td></tr>
<tr><td>Reranking cost</td><td colspan="2">down 80%</td></tr>
</tbody></table></div>
<div class="callout key"><b>This lesson shows</b> where the reranker sits in Fin's RAG pipeline, how a ModernBERT cross-encoder was trained on an LLM teacher's rankings (distillation), the three-rung evaluation ladder (offline benchmark, production backtest, A/B test) that made the switch safe, and what the post leaves out. Then how to build a small version.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 450" role="img" aria-label="Intercom Fin RAG pipeline: the conversation is summarised into a query, vector search returns 40 passages, a ModernBERT cross-encoder reranks them, a context budget keeps the top ones, and the answer is generated; offline an LLM teacher ranks 16 million pairs to train the reranker, which is evaluated offline, in a backtest and in an A/B test"><g data-s="1"><use href="#i-person" x="26" y="50" width="44" height="44" class="ico"/><text class="t-l" x="48" y="118" text-anchor="middle">Customer</text><text class="t-n" x="48" y="136" text-anchor="middle">chat</text><path class="ar" d="M78 76 L112 76"/></g><g data-s="2"><rect class="n" x="116" y="40" width="148" height="72" rx="10"/><use href="#i-llm" x="124" y="50" width="34" height="34" class="ico"/><text class="t-l" x="214" y="82" text-anchor="middle">Summarise</text><text class="t-n" x="190" y="130" text-anchor="middle">one focused</text><text class="t-n" x="190" y="146" text-anchor="middle">query</text></g><g data-s="3"><path class="ar" d="M266 76 L296 76"/><rect class="n" x="300" y="40" width="150" height="72" rx="10"/><use href="#i-search" x="308" y="50" width="34" height="34" class="ico"/><text class="t-l" x="398" y="82" text-anchor="middle">Retrieve</text><text class="t-n" x="375" y="130" text-anchor="middle">vector search</text><text class="t-n" x="375" y="146" text-anchor="middle">top K = 40</text></g><g data-s="4"><path class="ar" d="M452 76 L482 76"/><rect class="n-ai" x="486" y="40" width="200" height="72" rx="10"/><use href="#i-chip" x="494" y="48" width="34" height="34" class="ico-ai"/><text class="t-l" x="604" y="72" text-anchor="middle">Reranker</text><text class="t-n" x="604" y="96" text-anchor="middle">ModernBERT-large</text><text class="t-n" x="582" y="132" text-anchor="middle">cross-encoder</text><text class="t-n" x="582" y="148" text-anchor="middle">was: Cohere v3.5</text></g><g data-s="5"><path class="ar" d="M670 114 L670 186"/><rect class="n" x="480" y="190" width="220" height="72" rx="10"/><use href="#i-gear" x="488" y="200" width="34" height="34" class="ico"/><text class="t-l" x="604" y="222" text-anchor="middle">Context budget</text><text class="t-n" x="604" y="246" text-anchor="middle">top passages that fit</text></g><g data-s="6"><path class="ar" d="M478 226 L444 226"/><rect class="n-ok" x="284" y="190" width="156" height="72" rx="10"/><use href="#i-llm" x="292" y="200" width="34" height="34" class="ico-ok"/><text class="t-l" x="382" y="230" text-anchor="middle">Answer</text><path class="ar" d="M282 226 L90 226 L90 158"/><text class="t-n" x="186" y="218" text-anchor="middle">reply to customer</text></g><g data-s="7"><text class="t-s" x="16" y="312">OFFLINE: TRAINING AND EVALUATION</text><rect class="n-ai" x="390" y="326" width="300" height="64" rx="10"/><use href="#i-llm" x="398" y="340" width="34" height="34" class="ico-ai"/><text class="t-l" x="556" y="352" text-anchor="middle">LLM teacher</text><text class="t-n" x="556" y="374" text-anchor="middle">ranks 40 passages/query</text><text class="t-n" x="540" y="410" text-anchor="middle">400k queries × 40 = 16M pairs</text><text class="t-n" x="540" y="428" text-anchor="middle">RankNet pairwise loss</text><path class="ar-d" d="M692 358 L710 358 L710 60 L688 60"/></g><g data-s="8"><path class="ar" d="M388 358 L362 358"/><rect class="n-ok" x="20" y="326" width="340" height="64" rx="10"/><use href="#i-check" x="28" y="340" width="34" height="34" class="ico-ok"/><text class="t-l" x="200" y="352" text-anchor="middle">Eval ladder</text><text class="t-n" x="200" y="374" text-anchor="middle">3,000 → 1,500 → 1.5M A/B</text><text class="t-n" x="190" y="410" text-anchor="middle">MAP 0.521 → 0.612</text><text class="t-n" x="190" y="428" text-anchor="middle">P50 ≈150 ms · cost −80%</text></g></svg>`,
    steps: [
      "A customer asks a company's support chat a question, and Fin has to answer from that company's help content.",
      "Fin first summarises the conversation into a short, focused query, so retrieval searches for the actual question rather than the whole chat.",
      "The query is embedded and compared with pre-embedded help articles and snippets. Vector search is fast but misses nuance, so it returns a wide net: the top K = 40 candidates.",
      "The reranker reads the query and each candidate together and scores how relevant the passage is. Intercom replaced Cohere Rerank-v3.5 here with its own ModernBERT-large cross-encoder, Fin-cx-reranker.",
      "A context-budget filter keeps the top-ranked passages that fit. Order matters most here: a wrongly ranked long passage can push relevant ones out.",
      "Fin generates the answer from those passages and replies to the customer.",
      "Offline, an LLM acting as a pointwise reranker ranked the 40 candidates for 400,000 real Fin queries: 16 million query-passage pairs. The small model learned to reproduce those rankings with a pairwise RankNet loss. A big, slow model teaches a small, fast one.",
      "The new model climbed an evaluation ladder before the switch: a 3,000-query offline benchmark (MAP 0.521 → 0.612), a backtest on 1,500 production conversations, and an A/B test on 1.5 million conversations. P50 latency stayed about 150 ms, Resolution Rate rose significantly, and reranking cost fell 80%."
    ],
    cap: "Fin's RAG pipeline with its in-house reranker, trained on an LLM teacher's rankings and proved on a three-rung eval ladder. Figures from Intercom's September 2025 post."
  },
  how: `<h4>The pipeline, in the order data flows (Fin research post, Intercom, September 2025)</h4>
<ol>
<li><b>Summarise.</b> Fin turns the conversation into a short, focused query.</li>
<li><b>Retrieve.</b> Help articles and snippets are embedded ahead of time. The query embedding is compared with them and the closest K = 40 are kept. The post notes that vector retrieval is fast but can miss nuance, which is the reranker's job.</li>
<li><b>Rerank.</b> A specialised model scores each of the 40 candidates against the query.</li>
<li><b>Select by budget.</b> A filter takes top-ranked passages up to a context budget. (The post does not give the budget size used in production; its backtest measures the first 1,500 tokens.)</li>
<li><b>Generate.</b> Fin writes the answer from the selected passages.</li>
</ol>
<h4>The new reranker: model</h4>
<ul>
<li><b>Base model: ModernBERT-large</b>, an encoder-only transformer (like BERT, it reads text and produces vectors; it does not generate). It accepts 8,192 tokens versus vanilla BERT's 512, uses rotary position encodings and GeGLU activations, and was pretrained on about 2 trillion tokens. The post cites it beating BERT, RoBERTa and DeBERTaV3 by 3 to 8 points on standard benchmarks.</li>
<li><b>Cross-encoder input.</b> Each candidate is fed as one sequence: <code>[CLS] query [SEP] passage [SEP]</code>. Because query and passage are read together, every word of the question can attend to every word of the passage. That is why a cross-encoder ranks better than comparing two separately computed embeddings, and why it is too slow to run over a whole knowledge base: it must run once per candidate, which is what the 40-candidate first stage is for.</li>
<li><b>Score head.</b> Token vectors are mean-pooled (averaged, ignoring padding) and a linear layer turns the result into one relevance score.</li>
<li><b>Goals:</b> match or beat Cohere, run efficiently on standard GPUs, reduce vendor dependency. Scope: English customer support.</li>
</ul>
<h4>The new reranker: training data and loss</h4>
<ul>
<li><b>Data:</b> 400,000 real Fin queries, each with its 40 retrieved candidates, for 16 million query-passage pairs.</li>
<li><b>Labels from an LLM teacher.</b> No humans labelled these. An LLM-based pointwise reranker sorted each query's 40 passages, and its order became the target. This is <b>distillation</b>: the slow LLM reranker that was rejected for latency becomes the teacher of the fast model that replaces it.</li>
<li><b>RankNet loss.</b> For every pair where the teacher puts passage i above passage j, the loss grows if the model scores j higher than i: the sum of log(1 + exp(s<sub>j</sub> − s<sub>i</sub>)) over such pairs. It teaches order, not absolute scores, which is exactly what a reranker needs. Training used Hugging Face Transformers.</li>
</ul>
<h4>The evaluation ladder</h4>
<ol>
<li><b>Offline benchmark, FinRank-en-v1:</b> 3,000 real English queries from more than 1,000 customer apps, 40 candidates each. The ideal ranking comes from a two-stage LLM oracle, and for queries with a confirmed resolution the passages Fin actually cited are moved to the top. Metrics: MAP, NDCG@10, Recall@10, Kendall tau.</li>
<li><b>Production backtest:</b> 1,500 recent conversations from 685 apps replayed through a frozen RAG pipeline (only the reranker changes), measuring precision and recall of the passages Fin cited within the first 1,500 tokens. This also checks apps the model had not seen in training.</li>
<li><b>Online A/B test:</b> two arms, 1.5 million conversations. P50 latency about 150 ms in both; Resolution Rate improved with p &lt; 0.01; effect size withheld for competitive reasons.</li>
</ol>
<h4>Each technique and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Technique in Fin's system</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Rewriting a conversation into a query</td><td>AI Module 4, lesson 10</td></tr>
<tr><td>Vector search as a wide first stage</td><td>AI Module 4, lesson 7</td></tr>
<tr><td>Cross-encoder reranking</td><td>AI Module 4, lesson 9</td></tr>
<tr><td>Encoder transformers, rotary positions</td><td>AI Module 3, lessons 2 and 4</td></tr>
<tr><td>Fitting passages into a context budget</td><td>AI Module 2, lesson 8</td></tr>
<tr><td>Distillation: an LLM labels data for a small model</td><td>AI Module 9, lesson 11</td></tr>
<tr><td>Loss functions and training</td><td>AI Module 9, lesson 2</td></tr>
<tr><td>Ranking metrics (recall@k, nDCG, MAP)</td><td>AI Module 5, lesson 4</td></tr>
<tr><td>Is an A/B lift real? Significance</td><td>AI Module 5, lesson 6</td></tr>
<tr><td>Self-hosting a model versus paying for an API</td><td>AI Module 7, lesson 8</td></tr>
</tbody></table></div>`,
  code: [
    { t: "Scoring two rerankers against a teacher: MAP, NDCG, Recall, Kendall tau, RankNet loss and the context budget (plain Python, sample data; real output at the top of the lesson)", lang: "Python", src: String.raw`# Scoring two rerankers against a teacher's ranking, scaled down: 1 query, 8 candidates
# (Fin uses 40). Sample data written for this lesson, not Intercom's.
import math
from itertools import combinations

# Teacher (LLM) ranking of 8 candidate passages, best first; 'rel' = teacher says relevant.
teacher = ["refund-policy", "refund-how-to", "billing-faq", "cancel-plan",
           "invoice-download", "pricing-page", "api-limits", "team-seats"]
relevant = {"refund-policy", "refund-how-to", "billing-faq"}
tokens = {"refund-policy": 420, "refund-how-to": 610, "billing-faq": 380, "cancel-plan": 300,
          "invoice-download": 250, "pricing-page": 700, "api-limits": 340, "team-seats": 200}

# Scores from two rerankers (higher = more relevant).
model_a = {"pricing-page": 0.91, "refund-policy": 0.88, "cancel-plan": 0.80, "billing-faq": 0.62,
           "refund-how-to": 0.55, "invoice-download": 0.40, "team-seats": 0.22, "api-limits": 0.10}
model_b = {"refund-policy": 0.93, "refund-how-to": 0.86, "pricing-page": 0.70, "billing-faq": 0.66,
           "cancel-plan": 0.51, "invoice-download": 0.33, "api-limits": 0.20, "team-seats": 0.12}

def order(scores): return sorted(scores, key=scores.get, reverse=True)
def recall_at(rank, k): return len(set(rank[:k]) & relevant) / len(relevant)
def avg_precision(rank):
    hits, total = 0, 0.0
    for i, p in enumerate(rank, 1):
        if p in relevant: hits += 1; total += hits / i
    return total / len(relevant)
def ndcg_at(rank, k):
    gain = {p: len(teacher) - i for i, p in enumerate(teacher)}        # graded: teacher rank -> gain
    dcg = sum(gain[p] / math.log2(i + 1) for i, p in enumerate(rank[:k], 1))
    ideal = sum(gain[p] / math.log2(i + 1) for i, p in enumerate(teacher[:k], 1))
    return dcg / ideal
def kendall_tau(rank):
    pos = {p: i for i, p in enumerate(rank)}
    agree = sum(1 if (pos[a] < pos[b]) else -1 for a, b in combinations(teacher, 2))  # teacher: a above b
    return agree / (len(teacher) * (len(teacher) - 1) / 2)
def ranknet_loss(scores):
    # sum over teacher pairs (i above j) of log(1 + exp(s_j - s_i))
    return sum(math.log(1 + math.exp(scores[b] - scores[a])) for a, b in combinations(teacher, 2))
def fill_budget(rank, budget=1500):
    picked, used = [], 0
    for p in rank:
        if used + tokens[p] > budget: break
        picked.append(p); used += tokens[p]
    return picked, used

print(f"{'metric':<22}{'model A':>9}{'model B':>9}")
for name, fn in [("MAP (1 query = AP)", avg_precision), ("NDCG@3", lambda r: ndcg_at(r, 3)),
                 ("Recall@3", lambda r: recall_at(r, 3)), ("Kendall tau", kendall_tau)]:
    print(f"{name:<22}{fn(order(model_a)):>9.3f}{fn(order(model_b)):>9.3f}")
print(f"{'RankNet loss (lower)':<22}{ranknet_loss(model_a):>9.3f}{ranknet_loss(model_b):>9.3f}")
for label, m in (("A", model_a), ("B", model_b)):
    picked, used = fill_budget(order(m))
    rel = [p for p in picked if p in relevant]
    print(f"model {label} context (1,500-token budget): {picked} = {used} tokens; relevant {len(rel)}/{len(relevant)}")` }
  ],
  deep: `<h4>Reading the metrics (from the sample run)</h4>
<ul>
<li><b>Recall@k</b> asks: of the relevant passages, how many are in the top k? Model A's top 3 holds one of three (0.333), model B's two (0.667). It ignores order inside the top k.</li>
<li><b>MAP</b> (mean average precision) rewards putting relevant passages early: each relevant hit contributes precision at its position. A's first relevant passage is at position 2, so it starts behind (0.533 versus 0.917). Over many queries you average, hence "mean".</li>
<li><b>NDCG@k</b> uses graded relevance (here, how high the teacher ranked each passage) and discounts lower positions logarithmically, divided by the best possible score.</li>
<li><b>Kendall tau</b> compares the whole order: over all 28 pairs of passages, the share the model orders the same way as the teacher minus the share it flips. It is the metric closest to what RankNet trains for, and it is the one where Intercom's gain was largest (+22.7%).</li>
<li><b>RankNet loss</b> is lower for B (15.515 versus 16.837), but less dramatically than the metrics differ, because the sample scores sit in a narrow 0 to 1 range. Loss is for training; metrics are for deciding.</li>
</ul>
<p>The last two lines are the point of the whole post. The budget filter takes passages in rank order until the next one does not fit. Model A's top-ranked pricing page uses 700 of the 1,500 tokens on something irrelevant; model B spends its budget on the two refund passages. Intercom's backtest measures exactly this: precision and recall of cited passages inside the first 1,500 tokens.</p>
<h4>Why the offline gains are big and the backtest gains small</h4>
<p>Offline MAP rose 17.5%, but backtest recall only moved from 0.677 to 0.698. Both are honest. The offline benchmark's ideal rankings come from an LLM oracle, the same kind of judge as the teacher, so it rewards agreeing with LLM rankings; the backtest measures what the end-to-end pipeline actually cites in real conversations, where much else (summary quality, retrieval, generation) also matters. A frozen pipeline isolates the reranker, and the overlapping error bars (± 0.010 on recall) show why the online test was still needed. Only the A/B test measured the business outcome, Resolution Rate, and it was significant at p &lt; 0.01.</p>
<h4>Trade-offs and alternatives</h4>
<div class="tbl"><table><thead><tr><th>Option</th><th>Why it was or wasn't chosen (per the post)</th><th>What it costs</th></tr></thead><tbody>
<tr><td>Cohere Rerank-v3.5 (API)</td><td>High quality; replaced for cost and vendor dependency</td><td>Per-call price at Fin's volume; roadmap tied to a vendor</td></tr>
<tr><td>Open-source BGE-large / BGE-m3</td><td>Did not reach required quality</td><td>Free weights, but you own serving anyway</td></tr>
<tr><td>LLM as reranker</td><td>Too slow for live chat</td><td>Latency and token cost per candidate</td></tr>
<tr><td>Own ModernBERT cross-encoder, LLM-distilled</td><td>Chosen: better metrics, same P50, 80% cheaper reranking</td><td>A training pipeline, GPUs to serve it, and labels only as good as the teacher</td></tr>
</tbody></table></div>
<p>The general lesson: an LLM that is too slow for the request path can still be the best <b>labeller</b> you have. Distillation moves its judgement into a model cheap enough to run on every request. The risk is a ceiling: the student learns the teacher's mistakes, which is why the post lists re-labelling with stronger LLMs as future work, and why the offline benchmark, labelled by a similar LLM oracle, should not be the only test.</p>
<h4>What the post does not say</h4>
<ul>
<li>Which LLM was the teacher or the oracle, and how good its labels are against humans.</li>
<li>Training hyperparameters (learning rate, epochs, batch size), and how many GPUs or what hardware serve the model; only "standard GPUs" is stated.</li>
<li>The baseline cost behind "80% lower reranking cost", and whether it includes training and serving the new model.</li>
<li>The size of the Resolution Rate improvement (withheld for competitive reasons).</li>
<li>P95/P99 latency; only P50 is given.</li>
<li>The production context budget; 1,500 tokens is the backtest's window.</li>
<li>Results for non-English conversations: the model is English-only, and extending it is listed as in progress.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Take 50–100 help articles, chunk them, and write (or log) 300 real-looking questions.</li>
<li>Retrieve the top 20 chunks per question with any embedding model.</li>
<li>Ask a strong LLM to rank the 20 for each question (or score each 0–3). Hand-check 30 questions; if the teacher disagrees with you often, fix the prompt before training anything.</li>
<li>Fine-tune a small cross-encoder (a MiniLM or BERT-base cross-encoder is enough to learn the method) on query-passage pairs with a pairwise loss, holding out 20% of questions.</li>
<li>On the held-out set, report MAP, NDCG@10, Recall@10 and Kendall tau for: no reranker, an off-the-shelf reranker, and yours, with the code above.</li>
<li>Backtest: fill a fixed token budget with each ranking and measure how many teacher-relevant passages fit, then measure p50 latency per query on your hardware.</li>
</ol>`,
  prod: `<ul>
<li><b>Rerankers earn their keep at the context budget.</b> Measure what reaches the LLM inside the token window, not just ranking metrics.</li>
<li><b>Use the slow model as a teacher.</b> If an LLM does the job well but too slowly, let it label data and distil it into a model that fits the latency budget.</li>
<li><b>Climb a ladder before switching:</b> offline benchmark, then a frozen-pipeline backtest on real traffic, then an A/B test on the business metric. Each rung catches what the one below cannot.</li>
<li><b>Know what your benchmark rewards.</b> A benchmark labelled by an LLM oracle favours models trained on LLM labels; confirm with a measure the oracle did not produce.</li>
<li><b>Vendor versus own model is a cost and control decision.</b> Owning the model trades a per-call bill for a training pipeline and serving cost; it pays off at high volume.</li>
<li><b>Hold latency constant when changing a component</b>, and report percentiles beyond P50 in your own work.</li>
</ul>
<p><b>In a source-to-pay platform.</b> Reranking shows up wherever a search returns many candidates and a model can only use a few: matching an invoice line to the right contract clause or catalogue item, or finding the policy passage that governs a purchase request. A practical path is the one Intercom took: start with a vendor reranker, log queries and candidates, have a strong LLM rank them offline (spot-checked by a procurement analyst), train a small cross-encoder on your own domain language (part numbers, supplier names, contract terms), and switch only after a backtest on last quarter's documents and a shadow or A/B run.</p>
<div class="say"><b>Say it in an interview:</b> "Intercom's Fin answers support questions with RAG: summarise the conversation into a query, vector-search the help centre for the top 40 passages, rerank them, keep what fits the context budget, and generate. They were paying for Cohere Rerank 3.5, which was good but expensive and a vendor dependency; BGE models weren't good enough and an LLM reranker was too slow. So they trained their own cross-encoder on ModernBERT-large: query and passage read together, mean-pooled into a score. The labels came from an LLM acting as a pointwise reranker over 400,000 real queries times 40 candidates, so 16 million pairs, trained with a pairwise RankNet loss: classic distillation. They proved it in three steps: an offline benchmark of 3,000 queries where MAP went from 0.521 to 0.612, a backtest on 1,500 production conversations through a frozen pipeline, and an A/B test on 1.5 million conversations. P50 stayed around 150 milliseconds, resolution rate improved significantly, and reranking cost fell 80%. The caveat I'd raise is that the teacher and the offline oracle are both LLMs, so the A/B test is the result I trust most."</div>
<p><b>Next:</b> Fin's retrieval starts from a vector index. Lesson 16 shows Dropbox Dash taking a different path for enterprise search across many apps: a lexical index with on-the-fly chunking and an embedding reranker, plus agents that answer multi-step questions by writing and running small programs.</p>`,
  quiz: [
    { q: "Why did Intercom build its own reranker instead of keeping Cohere Rerank-v3.5?", o: ["Cohere's quality was poor", "Cohere was high quality but expensive and a vendor dependency; open-source BGE models fell short on quality and an LLM reranker was too slow", "Cohere did not support English", "Vector search was already good enough without reranking"], a: 1, why: "The goal was to match or beat Cohere's quality, run on standard GPUs and reduce vendor dependency. The result was 80% lower reranking cost with better metrics." },
    { q: "Where did the training labels for Fin-cx-reranker come from?", o: ["Human annotators labelled 16M pairs", "Click logs from the help centre", "An LLM-based pointwise reranker ranked each query's 40 candidates, acting as a teacher", "Cohere's reranker scores"], a: 2, why: "This is distillation: a slow but strong LLM ranking becomes the target for a fast cross-encoder, over 400,000 queries × 40 candidates = 16M pairs." },
    { q: "What does a cross-encoder do that a bi-encoder (separate embeddings) does not, and what does it cost?", o: ["It stores embeddings more compactly", "It reads query and passage together as one sequence, so every query token can attend to every passage token; it must run once per candidate, so it only reranks a short list", "It generates the answer as well", "It needs no training"], a: 1, why: "Joint reading ranks better but cannot be precomputed. That is why vector search narrows the field to 40 first." },
    { q: "Offline MAP rose 17.5%, but backtest recall moved only from 0.677 to 0.698. What is the best reading?", o: ["The offline benchmark is wrong and should be ignored", "The offline benchmark uses LLM-oracle rankings close to how the model was trained, while the backtest measures what the end-to-end pipeline actually cites; both matter, and the A/B test on Resolution Rate is the deciding rung", "The backtest had a bug", "Recall cannot improve above 0.7"], a: 1, why: "Different rungs measure different things. Agreement with an LLM oracle is not the same as real cited passages or real resolutions." },
    { q: "In the lesson's sample run, why does model A fit only 1 of 3 relevant passages into the 1,500-token budget?", o: ["Its scores are below a threshold", "It ranks a 700-token irrelevant pricing page first, which uses much of the budget before the relevant passages are reached", "The budget filter removes refund passages", "Model A returns fewer candidates"], a: 1, why: "The context budget takes passages in rank order. A wrong passage at the top spends tokens that relevant ones needed, which is why ranking quality directly affects answers." }
  ]
},
{
  t: "Dropbox Dash: keyword index + rerank, and agents that write code",
  zero: `<p>At work, the answer to "what did we decide about the Q3 launch?" is usually somewhere: an email thread, a doc, meeting notes, a task tracker, a slide deck. Finding it means opening five apps and searching each one. Dropbox Dash is Dropbox's universal search and Q&amp;A product across those work apps. In a post on Dropbox's tech blog (April 2025), two Dash engineers explain how they built its answers: a RAG system for questions that need information from documents, and AI agents for multi-step requests.</p>
<p><b>Why it was hard.</b> The post names five properties of business data:</p>
<ul>
<li><b>Diversity:</b> emails, documents, meeting notes and tasks each have their own structure.</li>
<li><b>Fragmentation:</b> the information is spread across many apps.</li>
<li><b>Modalities:</b> text, images, presentations, audio and video.</li>
<li><b>Freshness:</b> the data changes constantly, and answers must keep up.</li>
<li><b>Permissions:</b> employees and external partners must only see what they are allowed to see.</li>
</ul>
<p>On top of that, a latency target: the team aimed to keep queries under 1 to 2 seconds for over 95% of them, which leaves a budget for the rest of the answer pipeline.</p>
<p><b>The real thing first: an agent that writes a program.</b> For a request like "show me the notes for tomorrow's all-hands", Dash's agent does not call tools one at a time in a loop. A model writes a short program in a Python-like language, the program is checked, any missing helper is written by a second model call, and then it runs in a small interpreter built for the purpose. Here is a scaled-down version of that idea (sample calendar and a sample plan written for this lesson, using the helper names from Dropbox's example; no model is called). This is the code's real output:</p>
<div class="worked">static check: problems = []  missing = ['meetings_helper.get_attached_documents']<br>filled missing helper: meetings_helper.get_attached_documents<br>re-check: ([], [])<br>step 1: window = (datetime.date(2025, 3, 19), datetime.date(2025, 3, 20))<br>step 2: meeting = Company All-Hands<br>step 3: result = ['All-Hands-Notes']<br>type check: result is list[Document] -&gt; ['All-Hands-Notes']<br>hostile plan: ['line 1: Import not allowed', 'line 1: alias not allowed', 'unknown object os']</div>
<p>Three things to notice: the plan used a helper that did not exist yet, and the checker found it before anything ran; each step's result is visible, so a failure points to a line; and a plan that tries to import <code>os</code> is rejected because the interpreter only knows assignments and calls to approved helpers.</p>
<p><b>Dropbox's numbers.</b> This post is about design, not metrics. Its one figure is the latency target above: under 1 to 2 seconds for over 95% of queries. It reports no accuracy, recall, model names or costs, and this lesson does not invent any.</p>
<div class="callout key"><b>This lesson shows</b> why Dash's RAG uses a keyword (lexical) index with on-the-fly chunking and an embedding reranker instead of the usual vector index, how requests are split between RAG and agents, and how the agent plans in code, validates it statically and runs it in a minimal interpreter for safety. Then what the post leaves out and how to build a small version.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 440" role="img" aria-label="Dropbox Dash: work apps sync into a lexical index; a question is routed either to RAG (lexical retrieval, chunking and embedding rerank at query time, then any LLM) or to an agent that writes code, which is validated, has missing functions filled in, and runs in a minimal interpreter"><g data-s="1"><use href="#i-person" x="26" y="180" width="44" height="44" class="ico"/><text class="t-l" x="48" y="246" text-anchor="middle">Employee</text><text class="t-n" x="48" y="264" text-anchor="middle">one question</text></g><g data-s="2"><use href="#i-stack" x="26" y="30" width="40" height="40" class="ico"/><text class="t-l" x="46" y="94" text-anchor="middle">Work apps</text><path class="ar-d" d="M72 50 L226 50"/><text class="t-n" x="150" y="42" text-anchor="middle">syncs + webhooks</text><rect class="n" x="230" y="36" width="140" height="74" rx="10"/><use href="#i-db" x="238" y="44" width="34" height="34" class="ico"/><text class="t-l" x="320" y="70" text-anchor="middle">Lexical</text><text class="t-n" x="320" y="94" text-anchor="middle">index + ACLs</text><text class="t-n" x="300" y="128" text-anchor="middle">no chunks stored</text></g><g data-s="3"><path class="ar" d="M74 202 L112 202"/><path class="n-ai" d="M150 176 L184 202 L150 228 L116 202 Z"/><text class="t-b" x="150" y="206" text-anchor="middle">route</text><path class="ar" d="M150 174 L150 92 L226 92"/><text class="t-n" x="190" y="84" text-anchor="middle">lookup</text><path class="ar" d="M150 230 L150 316 L226 316"/><text class="t-n" x="156" y="306">multi-step</text></g><g data-s="4"><path class="ar" d="M372 73 L396 73"/><rect class="n-ai" x="400" y="36" width="150" height="74" rx="10"/><use href="#i-chip" x="408" y="44" width="34" height="34" class="ico-ai"/><text class="t-l" x="496" y="68" text-anchor="middle">Chunk +</text><text class="t-l" x="496" y="92" text-anchor="middle">rerank</text><text class="t-n" x="475" y="128" text-anchor="middle">embedding model</text><text class="t-n" x="475" y="144" text-anchor="middle">at query time</text><text class="t-n" x="475" y="166" text-anchor="middle">&lt;1–2 s for &gt;95%</text></g><g data-s="5"><path class="ar" d="M552 73 L576 73"/><rect class="n-ok" x="580" y="36" width="126" height="74" rx="10"/><use href="#i-llm" x="588" y="44" width="34" height="34" class="ico-ok"/><text class="t-l" x="660" y="80" text-anchor="middle">Answer</text><text class="t-n" x="643" y="128" text-anchor="middle">any LLM,</text><text class="t-n" x="643" y="144" text-anchor="middle">prompts per model</text></g><g data-s="6"><rect class="n-ai" x="230" y="280" width="140" height="72" rx="10"/><use href="#i-llm" x="238" y="288" width="34" height="34" class="ico-ai"/><text class="t-l" x="322" y="312" text-anchor="middle">Planner</text><text class="t-n" x="322" y="336" text-anchor="middle">writes code</text></g><g data-s="7"><path class="ar" d="M372 316 L396 316"/><rect class="n" x="400" y="280" width="150" height="72" rx="10"/><use href="#i-gear" x="408" y="288" width="34" height="34" class="ico"/><text class="t-l" x="496" y="312" text-anchor="middle">Validate</text><text class="t-n" x="496" y="336" text-anchor="middle">static checks</text><text class="t-n" x="510" y="374" text-anchor="middle">dry run · types</text><path class="ar-d" d="M450 354 L450 400 L340 400 L340 356"/><text class="t-n" x="395" y="420" text-anchor="middle">missing fn → LLM writes it</text></g><g data-s="8"><path class="ar" d="M552 316 L576 316"/><rect class="n-ok" x="580" y="280" width="126" height="72" rx="10"/><use href="#i-gear" x="588" y="288" width="34" height="34" class="ico-ok"/><text class="t-l" x="660" y="312" text-anchor="middle">Minimal</text><text class="t-n" x="652" y="338" text-anchor="middle">interpreter</text><text class="t-n" x="643" y="374" text-anchor="middle">no CPython parity</text><text class="t-n" x="643" y="396" text-anchor="middle">→ All-Hands-Notes</text></g></svg>`,
    steps: [
      "An employee asks Dash one question. The answer may live in any of their work apps, and they may only see what their permissions allow.",
      "Content from the work apps is kept fresh with periodic syncs and, where appropriate, webhooks, and goes into a traditional lexical (keyword) index, with access controls. Documents are not chunked at index time.",
      "Simple information lookups go to RAG; complex, multi-step tasks go to an agent. The post describes this split but not how the routing decision is made.",
      "RAG path: the lexical index finds candidate documents, they are chunked on the fly so only relevant sections are kept, and a larger but efficient embedding model reranks the chunks. The target is under 1 to 2 seconds for over 95% of queries.",
      "An LLM writes the answer from the top chunks. The layer is model-agnostic so customers can choose their model and provider, and prompts are tuned per model because the same prompt does not carry over.",
      "Agent path: a planner LLM writes a short program in a Python-like language that expresses the steps, for example resolve 'tomorrow', find the all-hands meeting, fetch its attached documents.",
      "Before anything runs, the code is checked statically for security risks, correctness and missing functions. The planner may assume a helper exists; if it does not, the LLM is called again to implement it. Dry runs and run-time type checks follow.",
      "The code runs in a minimal interpreter Dropbox built from scratch, deliberately without full CPython parity, which removes many risks of a full interpreter. The result here is the list of documents: All-Hands-Notes."
    ],
    cap: "Dropbox Dash: a lexical index with query-time chunking and embedding rerank for lookups, and a code-writing agent with static checks and a minimal interpreter for multi-step requests. From Dropbox's April 2025 post."
  },
  how: `<h4>Step by step, in the order data flows (Dropbox tech blog, April 2025)</h4>
<ol>
<li><b>Ingest and keep fresh.</b> Content from connected apps is kept current with periodic data syncs, plus webhooks where appropriate. The post weighs the alternatives: calling the source apps' APIs live at question time maximises freshness but can push latency well above a few seconds; re-indexing very frequently keeps data fresh but hurts throughput and causes latency spikes during runs.</li>
<li><b>Index lexically, chunk later.</b> Dash uses a traditional information-retrieval approach: a lexical index, with rerankers that use embedding features. Documents are <b>not</b> pre-chunked; they are chunked on the fly at query time so only the relevant sections are retrieved. The post acknowledges this adds serving-time latency.</li>
<li><b>Why not the usual vector index?</b> The post calls semantic (vector) search the most common approach for question answering, and explains its problem in Dash's setting: larger embedding models add latency, and meeting the sub-2-second target for 95% of requests could force smaller embedding models, which retrieve less accurately. Lexical retrieval plus a bigger embedding model used only to rerank a short list avoids that, at the cost of chunking and reranking at serving time. The team's framing is a balance of latency, quality and freshness.</li>
<li><b>Rerank.</b> A larger, still efficient embedding model re-sorts the chunks so the most relevant come first. The post does not name it.</li>
<li><b>Generate, with any model.</b> The RAG system is model-agnostic: customers can pick their model and provider, and Dropbox can adopt new LLMs. The catch the post stresses: the same prompts do not work across LLMs, so prompts are selected and tuned per model.</li>
<li><b>Route: RAG or agent.</b> RAG answers questions that need information from one or more documents; agents handle complex, multi-step tasks. The post does not describe the routing mechanism.</li>
<li><b>Agent, stage 1: plan in code.</b> An LLM writes high-level code in a Python-like domain-specific language. The post's example, "show me the notes for tomorrow's all-hands meeting", becomes three steps: resolve "tomorrow" to a time window (its example: 2025-03-19 to 2025-03-20), find the meeting with "all-hands" in the title in that window ("Company All-Hands"), and fetch the documents attached to or linked from it ("All-Hands-Notes"). The code calls helper objects such as <code>time_helper</code> and <code>meetings_helper</code>.</li>
<li><b>Agent, stage 2: validate.</b> Static analysis checks the code for security risks, missing functionality and correctness without running it. The planner is allowed to assume functions exist; if one is missing, the LLM is called again to implement it. Dry runs and run-time type enforcement (for example, the result must be a list of documents) follow.</li>
<li><b>Agent, stage 3: execute in a minimal interpreter.</b> Dropbox built the interpreter from scratch, implementing only what is needed. Matching CPython feature for feature is explicitly not a goal, and the team argues this removes major risks that come with a full-featured interpreter. The post links a security whitepaper for details.</li>
<li><b>Evaluate end to end.</b> RAG quality is measured on public datasets (Google's Natural Questions, MuSiQue for multi-hop questions, and Microsoft's MS MARCO from Bing logs) with an LLM judge for answer correctness and for completeness, and source precision, recall and F1 for whether the key passages were retrieved. Components are evaluated together, because they must work together.</li>
</ol>
<h4>Each technique and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Technique in Dash</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Keyword (lexical) retrieval versus vector search</td><td>AI Module 4, lesson 8</td></tr>
<tr><td>Chunking, and doing it at query time</td><td>AI Module 4, lessons 4 and 6</td></tr>
<tr><td>Reranking a short list with a bigger model</td><td>AI Module 4, lesson 9</td></tr>
<tr><td>Freshness and permissions in retrieval</td><td>AI Module 4, lesson 11</td></tr>
<tr><td>Permission-aware RAG as a security control</td><td>AI Module 8, lesson 8</td></tr>
<tr><td>Latency budgets and percentiles</td><td>AI Module 7, lesson 5</td></tr>
<tr><td>Model-agnostic LLM layer</td><td>AI Module 7, lesson 2</td></tr>
<tr><td>Workflows versus agents (routing simple versus multi-step)</td><td>AI Module 6, lesson 3</td></tr>
<tr><td>Plan-then-execute planning</td><td>AI Module 6, lesson 4</td></tr>
<tr><td>Designing helper tools</td><td>AI Module 6, lesson 2</td></tr>
<tr><td>Running model-written code safely</td><td>AI Module 6, lesson 12</td></tr>
<tr><td>LLM judges and source precision/recall for RAG</td><td>AI Module 5, lessons 5 and 9</td></tr>
</tbody></table></div>`,
  code: [
    { t: "Code-as-plan: static check, fill a missing helper, run in a tiny interpreter, type-check the result (plain Python, sample data and a sample plan; no model is called)", lang: "Python", src: String.raw`# Code-as-plan, scaled down: a model writes a short plan in a Python-like language, we check it
# statically, fill in a missing helper, then run it in a tiny interpreter that only knows
# assignments and helper calls. Sample data and a sample plan (no model is called).
import ast, datetime as dt

TODAY = dt.date(2025, 3, 18)
MEETINGS = [{"title": "Company All-Hands", "date": dt.date(2025, 3, 19), "docs": ["All-Hands-Notes"]},
            {"title": "Design review", "date": dt.date(2025, 3, 19), "docs": ["Mockups-v3"]}]

class Document(str): pass

class time_helper:
    @staticmethod
    def get_time_window_for_tomorrow():
        d = TODAY + dt.timedelta(days=1); return (d, d + dt.timedelta(days=1))
class meetings_helper:
    @staticmethod
    def find_meeting(title_contains, window):
        return next(m for m in MEETINGS if title_contains.lower() in m["title"].lower()
                    and window[0] <= m["date"] < window[1])
HELPERS = {"time_helper": time_helper, "meetings_helper": meetings_helper}

# Sample plan, as a planner LLM might write it for "notes for tomorrow's all-hands".
PLAN = '''
window = time_helper.get_time_window_for_tomorrow()
meeting = meetings_helper.find_meeting("all-hands", window)
result = meetings_helper.get_attached_documents(meeting)
'''

ALLOWED = (ast.Module, ast.Assign, ast.Expr, ast.Call, ast.Attribute, ast.Name, ast.Constant,
           ast.Load, ast.Store)
def static_check(tree):
    problems, missing = [], []
    for node in ast.walk(tree):
        if not isinstance(node, ALLOWED):
            problems.append(f"line {getattr(node, 'lineno', '?')}: {type(node).__name__} not allowed")
        if isinstance(node, ast.Attribute) and isinstance(node.value, ast.Name):
            obj = HELPERS.get(node.value.id)
            if obj is None: problems.append(f"unknown object {node.value.id}")
            elif not hasattr(obj, node.attr): missing.append(f"{node.value.id}.{node.attr}")
    return problems, missing

tree = ast.parse(PLAN)
problems, missing = static_check(tree)
print("static check: problems =", problems, " missing =", missing)

# The planner was allowed to assume this helper exists; a second (sample) model call writes it.
def get_attached_documents(meeting): return [Document(d) for d in meeting["docs"]]
for name in missing:
    obj, attr = name.split(".")
    setattr(HELPERS[obj], attr, staticmethod(get_attached_documents))
    print("filled missing helper:", name)
print("re-check:", static_check(tree))

def evaluate(node, env):
    if isinstance(node, ast.Constant): return node.value
    if isinstance(node, ast.Name): return env[node.id]
    if isinstance(node, ast.Attribute): return getattr(HELPERS[node.value.id], node.attr)
    if isinstance(node, ast.Call):
        return evaluate(node.func, env)(*[evaluate(a, env) for a in node.args])
    raise ValueError(type(node).__name__)

env = {}
for i, stmt in enumerate(tree.body, 1):
    target = stmt.targets[0].id
    env[target] = evaluate(stmt.value, env)
    shown = env[target]["title"] if isinstance(env[target], dict) else env[target]
    print(f"step {i}: {target} = {shown}")
assert isinstance(env["result"], list) and all(isinstance(d, Document) for d in env["result"]), \
    "type check failed: expected list[Document]"
print("type check: result is list[Document] ->", env["result"])

bad = ast.parse("import os\nos.remove('x')")
print("hostile plan:", static_check(bad)[0])` }
  ],
  deep: `<h4>Why plan in code instead of a tool-calling loop</h4>
<p>The common agent pattern (AI Module 6, lesson 1) is a loop: the model picks a tool, sees the result, picks the next tool. Dash instead asks the model to write the <b>whole plan up front</b> as a small program. The post gives the reasons, and the sample run shows them:</p>
<ul>
<li><b>Traceable failures.</b> Each line is a step with a visible result ("step 2: meeting = Company All-Hands"), so an error points to a specific step instead of a long transcript.</li>
<li><b>More deterministic testing.</b> The same plan on the same data gives the same result, and outputs can be checked against expected <b>types</b> (a list of documents), not just judged for approximate meaning.</li>
<li><b>Checks before execution.</b> Static analysis can reject a plan, or find a missing function, before any data is touched. In the sample, the plan's third helper did not exist; it was caught, filled in, and re-checked.</li>
<li><b>Fewer model calls.</b> A loop calls the model after every step; a code plan calls it once to plan (plus once per missing helper). The post does not quantify this; it follows from the design.</li>
</ul>
<p>The cost is adaptivity: a plan written up front cannot react to a surprising intermediate result unless you add replanning. The post lists self-reflective agents and multi-turn conversations as future work.</p>
<h4>Why a minimal interpreter</h4>
<p>Running model-written code is the risky part. A full Python interpreter can import modules, open files and reach the network, so sandboxing it means taking capabilities away from a big surface. Dropbox went the other way: build an interpreter that only has the capabilities the plans need. The sample's small evaluator makes the point in miniature: it understands assignments, names, constants and calls to approved helpers, and nothing else, so <code>import os</code> is not blocked by a rule; it simply has no meaning. The trade-off is engineering effort and a language that is "Python-like" rather than Python, so the planner must be prompted with what the language and helpers can do.</p>
<h4>The retrieval trade-offs, as the post frames them</h4>
<div class="tbl"><table><thead><tr><th>Option</th><th>Good at</th><th>Problem in Dash's setting (per the post)</th></tr></thead><tbody>
<tr><td>Vector index (semantic search)</td><td>Meaning-based matches; the usual QA choice</td><td>Big embedding models are slow; hitting the latency target could force smaller, less accurate ones</td></tr>
<tr><td>Lexical index + on-the-fly chunking + embedding rerank (chosen)</td><td>Fast first pass; a bigger model only on a short list</td><td>Chunking and reranking add serving-time latency</td></tr>
<tr><td>Live API calls to source apps</td><td>Freshest possible data</td><td>Latency can go well above a few seconds</td></tr>
<tr><td>Very frequent re-indexing</td><td>Fresh data in the index</td><td>Hurts throughput, causes latency spikes, limits scale</td></tr>
</tbody></table></div>
<p>Two more trade-offs the post names: richer embeddings and reranking improve quality but add delay, and better retrieval costs more compute. A further reason lexical indexes suit enterprise search, which the post does not state but is worth raising in an interview: work queries are full of exact names (project codenames, ticket IDs, people), which keyword matching handles well and small embedding models often blur.</p>
<h4>What the post does not say</h4>
<ul>
<li>Any quality numbers: no recall, F1, judge scores or comparisons between the retrieval options, despite naming the eval datasets and metrics.</li>
<li>Which LLMs or embedding models are used, or the size of the index.</li>
<li>How the router decides between RAG and an agent.</li>
<li>Per-stage latency, or how much latency on-the-fly chunking and reranking add.</li>
<li>How permissions are enforced at retrieval time (only that access controls exist).</li>
<li>How images, audio and video are handled, beyond listing them as a challenge.</li>
<li>Agent success rates, how often helpers are missing, or how generated helpers are reviewed before reuse.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Index 200 of your own documents (notes, emails, tickets) in a keyword index such as SQLite FTS5 or BM25 over titles and bodies, with an owner field per document.</li>
<li>At query time: filter by the user's permissions, take the top 10 documents, split them into paragraphs on the fly, rerank paragraphs with an embedding model, and send the top 5 to an LLM.</li>
<li>Measure p95 latency of the whole path and compare with a vector index over pre-chunked text on the same 50 questions, scoring source precision and recall against hand-marked passages.</li>
<li>Agent path: define three helpers (time, calendar, documents) with docstrings; prompt a model to write a plan using only them.</li>
<li>Validate with Python's <code>ast</code> module as in the code above: whitelist node types and helper names, report missing helpers, and ask the model to write any missing one (review it before adding it).</li>
<li>Execute with your own small evaluator, not <code>exec</code>, and check the result type. Log each step's value so failures point to a line.</li>
</ol>`,
  prod: `<ul>
<li><b>Start from the latency budget.</b> Dash's retrieval design follows from "under 1 to 2 seconds for over 95%". Decide the percentile target first, then choose the index.</li>
<li><b>Vector search is not the default for every RAG.</b> For enterprise content with exact names and IDs, a keyword index plus a reranker can beat it on both latency and quality; measure both.</li>
<li><b>Chunking can happen at query time.</b> It trades serving latency for a simpler, fresher index; worth it when documents change often.</li>
<li><b>Plans as code make agents testable.</b> Visible steps, type checks and static analysis turn "the agent got it wrong" into "step 3 returned an empty list".</li>
<li><b>Shrink the attack surface instead of guarding a big one.</b> An interpreter that only knows your helpers is safer than a sandboxed full interpreter.</li>
<li><b>Prompts are per model.</b> If you let customers choose models, budget for prompt tuning and evals per model.</li>
<li><b>Evaluate the pipeline end to end</b>, with retrieval metrics (source precision and recall) and answer metrics (judge correctness and completeness) together.</li>
</ul>
<p><b>In a source-to-pay platform.</b> "Which suppliers in the EU have contracts expiring next quarter with spend over 1M?" is a Dash-style multi-step request. A planner writes a short program over approved helpers (<code>contracts.find(region, expires_between)</code>, <code>spend.total(supplier, period)</code>, <code>filter</code>), static checks reject anything outside those helpers, and execution runs in a restricted interpreter with the user's permissions. Every step's output is logged for audit, which procurement and finance teams require. Simple questions ("what is our payment term with supplier X?") stay on the RAG path over contracts in a keyword index, because supplier names and contract numbers are exact strings.</p>
<div class="say"><b>Say it in an interview:</b> "Dropbox Dash does search and Q&amp;A across a company's apps, where data is diverse, fragmented, multimodal, constantly changing and permissioned, and the target was under 1 to 2 seconds for over 95% of queries. They split requests: simple lookups go to RAG, multi-step tasks go to agents. For RAG they deliberately did not use the standard vector index: big embedding models were too slow for the budget and small ones less accurate. Instead it's a lexical index with no pre-chunking; documents are chunked on the fly at query time and a larger embedding model reranks the chunks. Data stays fresh with syncs and webhooks, because live API calls to source apps could take well over a few seconds. The LLM layer is model-agnostic, with prompts tuned per model. The agent plans in code: an LLM writes a short program in a Python-like language over helpers like a time helper and a meetings helper; static analysis checks it, a second LLM call writes any missing function, there are dry runs and type checks, and it runs in a minimal interpreter they built without CPython parity to cut the attack surface. The post has no accuracy numbers, so I'd present it as a design pattern and say how I'd measure it."</div>
<p><b>Next:</b> Dash chose a keyword index partly because vector search at its latency target was hard. Lesson 17 shows Figma going the other way, building vector search over billions of design frames, and finding that the expensive part was not the embedding model but everything around it: rendering thumbnails, indexing and keeping the vector index correct.</p>`,
  quiz: [
    { q: "Why did Dropbox Dash use a lexical index with an embedding reranker instead of a vector index?", o: ["Vector databases cannot store access controls", "Larger embedding models add latency, and meeting the under-2-second target for 95% of queries could force smaller, less accurate embedding models; a lexical first pass plus a bigger reranker on a short list balanced latency, quality and freshness", "Lexical search understands meaning better", "Embedding models cannot read emails"], a: 1, why: "The design follows from the latency budget: use the expensive model only to rerank a short list found by a fast keyword index." },
    { q: "When are Dash's documents chunked?", o: ["At index time, into fixed 512-token chunks", "Never", "On the fly at query time, so only relevant sections are retrieved", "By the source app before syncing"], a: 2, why: "No pre-chunking keeps the index simpler; the post acknowledges on-the-fly chunking adds serving-time latency." },
    { q: "What happens when Dash's planner writes code that calls a function that does not exist?", o: ["The plan fails and the user sees an error", "Static analysis finds the missing function and the LLM is called again to implement it", "The interpreter skips that line", "It falls back to RAG"], a: 1, why: "The planner may assume helpers exist; validation finds missing ones before execution and a second model call writes them." },
    { q: "Why did Dropbox build a minimal interpreter instead of running plans in CPython?", o: ["CPython is too slow for three-line programs", "Implementing only the needed functionality, without aiming for CPython parity, removes major risks of a full-featured interpreter", "Python is not allowed in Dropbox", "To support more languages"], a: 1, why: "Safety by subtraction: the interpreter cannot do what it does not implement, such as importing modules or touching the file system." },
    { q: "Which of these does the Dropbox Dash post report?", o: ["Recall@10 of its retrieval", "The LLM used for agents", "A latency target of under 1 to 2 seconds for over 95% of queries, plus the eval datasets and metrics used, but no quality scores", "Cost per query"], a: 2, why: "The post is a design write-up. It names Natural Questions, MuSiQue and MS MARCO and judge plus source precision/recall/F1 metrics, but publishes no results; say so rather than invent numbers." }
  ]
},
{
  t: "Figma: the infrastructure behind AI search",
  zero: `<p>A designer remembers a checkout screen someone made last year, somewhere in one of the team's hundreds of files, on a page nobody named. Figma's AI search lets them find it by typing a description, pasting a screenshot, or selecting a similar design on the canvas. A second feature upgrades component search in the Assets panel: a smiley-face icon should come up for "happy", "grin" or "face", not only for its exact name.</p>
<p>Figma's blog post (October 2024, written after the features were introduced at Config 2024) is unusual: it is almost entirely about the <b>infrastructure</b>, not the model. The model is an off-the-shelf open-source one. The hard part was everything around it.</p>
<p><b>Why it was hard.</b></p>
<ul>
<li><b>Scale:</b> embeddings had to be generated and indexed for <b>billions</b> of entries.</li>
<li><b>All or nothing per team:</b> for even one user to get the intended experience, their whole team's data must be indexed. Because most teams are small and there are many of them, onboarding even a small percentage of users would mean indexing nearly all teams. A gradual rollout did not save much indexing.</li>
<li><b>Cost:</b> the post says a huge part of the project was spent keeping costs down.</li>
<li><b>Privacy:</b> the models were not trained on private Figma files or customer data.</li>
</ul>
<p><b>The real thing first: two search engines, one result list.</b> Component search runs every query against both the old keyword (fuzzy name) index and the new vector index. Their scores are on different scales, so each list is min-max normalised to 0–1, exact name matches get a boost, and the lists are merged by score. Here is that for the post's own example query, "mouse", on sample components and scores written for this lesson (the code is further down; this is its real output):</p>
<div class="worked">rank  component                 score  from<br>   1  Mouse                      1.50  lexical<br>   2  Cursor arrow               1.00  vector<br>   3  Pointer hand               0.90  vector<br>   4  Trackpad                   0.57  vector<br>   5  Mouse pad                  0.38  lexical<br>   6  Mousetrap illustration     0.00  lexical<br>   7  Keyboard                   0.00  vector</div>
<p>The icon actually named "Mouse" stays on top thanks to the exact-match boost, and the vector index adds cursor-like icons that share no letters with the query. That is the behaviour Figma describes for "mouse".</p>
<p><b>Figma's numbers</b> (as the post states them):</p>
<div class="tbl"><table><thead><tr><th>What</th><th>Figure in the post</th></tr></thead><tbody>
<tr><td>Entries to embed and index</td><td>billions</td></tr>
<tr><td>Indexing frequency after debouncing (instead of on every file change)</td><td>at most every 4 hours</td></tr>
<tr><td>Share of data still processed after debouncing</td><td>12%</td></tr>
<tr><td>Index size after removing drafts, duplicate designs and unchanged copies</td><td>cut in half</td></tr>
<tr><td>Size of each vector element before quantization</td><td>4-byte float</td></tr>
<tr><td>Upstream fix for replica inconsistency</td><td>OpenSearch k-NN pull request #1808</td></tr>
</tbody></table></div>
<div class="callout key"><b>This lesson shows</b> the query path (one CLIP model for text, screenshots and selections, kNN in OpenSearch with filters), the indexing pipeline that finds and renders billions of frames, the cost work (the biggest cost was not the model), the hybrid ranking for components, and two vector-index bugs worth knowing before you ship your own. Then what the post leaves out and how to build a small version.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 470" role="img" aria-label="Figma AI search: a text, screenshot or selection query is embedded by CLIP and searched with kNN in OpenSearch; offline, a headless C++ editor finds frames, thumbnails go to S3 and metadata to DynamoDB, SageMaker embeds them in batches into OpenSearch; cost levers and two index bugs"><text class="t-s" x="16" y="24">AT QUERY TIME</text><text class="t-s" x="16" y="226">INDEXING (QUEUED ASYNC JOBS)</text><g data-s="1"><use href="#i-person" x="26" y="40" width="44" height="44" class="ico"/><text class="t-l" x="48" y="106" text-anchor="middle">Designer</text><text class="t-n" x="48" y="124" text-anchor="middle">text,</text><text class="t-n" x="48" y="140" text-anchor="middle">screenshot,</text><text class="t-n" x="48" y="156" text-anchor="middle">selection</text><path class="ar" d="M80 70 L116 70"/></g><g data-s="2"><rect class="n-ai" x="120" y="36" width="160" height="72" rx="10"/><use href="#i-chip" x="128" y="46" width="34" height="34" class="ico-ai"/><text class="t-l" x="218" y="70" text-anchor="middle">CLIP</text><text class="t-n" x="218" y="94" text-anchor="middle">open-source</text><text class="t-n" x="200" y="126" text-anchor="middle">fine-tuned on</text><text class="t-n" x="200" y="142" text-anchor="middle">public UI files</text></g><g data-s="3"><path class="ar" d="M282 70 L316 70"/><rect class="n" x="320" y="36" width="180" height="72" rx="10"/><use href="#i-db" x="328" y="46" width="34" height="34" class="ico"/><text class="t-l" x="426" y="66" text-anchor="middle">OpenSearch</text><text class="t-n" x="426" y="90" text-anchor="middle">kNN + filters</text><text class="t-n" x="410" y="126" text-anchor="middle">file · project</text><text class="t-n" x="410" y="142" text-anchor="middle">team · org</text></g><g data-s="4"><path class="ar" d="M502 70 L536 70"/><rect class="n-ok" x="540" y="36" width="166" height="72" rx="10"/><use href="#i-search" x="548" y="46" width="34" height="34" class="ico-ok"/><text class="t-l" x="636" y="66" text-anchor="middle">Results</text><text class="t-n" x="636" y="90" text-anchor="middle">designs</text><text class="t-n" x="623" y="126" text-anchor="middle">components: + lexical</text><text class="t-n" x="623" y="142" text-anchor="middle">min-max, exact boost</text></g><g data-s="5"><use href="#i-stack" x="26" y="244" width="40" height="40" class="ico"/><text class="t-l" x="46" y="306" text-anchor="middle">Files</text><text class="t-n" x="46" y="324" text-anchor="middle">billions</text><text class="t-n" x="46" y="340" text-anchor="middle">of entries</text><path class="ar" d="M72 276 L116 276"/><rect class="n-ai" x="120" y="240" width="160" height="72" rx="10"/><use href="#i-gear" x="128" y="250" width="34" height="34" class="ico-ai"/><text class="t-l" x="220" y="270" text-anchor="middle">Find frames</text><text class="t-n" x="220" y="294" text-anchor="middle">headless C++</text><text class="t-n" x="200" y="330" text-anchor="middle">Ruby → C++</text><text class="t-n" x="200" y="346" text-anchor="middle">GPU → CPU render</text></g><g data-s="6"><path class="ar" d="M282 276 L316 276"/><rect class="n" x="320" y="240" width="180" height="72" rx="10"/><use href="#i-db" x="328" y="250" width="34" height="34" class="ico"/><text class="t-l" x="428" y="270" text-anchor="middle">S3 + Dynamo</text><text class="t-n" x="428" y="294" text-anchor="middle">thumbs · metadata</text><text class="t-n" x="410" y="330" text-anchor="middle">one queued job</text><text class="t-n" x="410" y="346" text-anchor="middle">per step</text></g><g data-s="7"><path class="ar" d="M502 276 L536 276"/><rect class="n-ai" x="540" y="240" width="166" height="72" rx="10"/><use href="#i-chip" x="548" y="250" width="34" height="34" class="ico-ai"/><text class="t-l" x="638" y="270" text-anchor="middle">SageMaker</text><text class="t-n" x="638" y="294" text-anchor="middle">batched CLIP</text><path class="ar" d="M600 238 L600 196 L490 196 L490 112"/><text class="t-n" x="545" y="188" text-anchor="middle">vectors</text></g><g data-s="8"><rect class="n" x="20" y="378" width="330" height="72" rx="10"/><text class="t-l" x="185" y="402" text-anchor="middle">Cost levers</text><text class="t-n" x="185" y="422" text-anchor="middle">debounce ≤ 4 h → 12% of data</text><text class="t-n" x="185" y="440" text-anchor="middle">index halved · quantize · autoscale</text></g><g data-s="9"><rect class="n-warn" x="376" y="378" width="330" height="72" rx="10"/><use href="#i-cross" x="384" y="388" width="30" height="30" class="ico-warn"/><text class="t-l" x="552" y="402" text-anchor="middle">Index bugs</text><text class="t-n" x="552" y="422" text-anchor="middle">replicas differ → k-NN #1808</text><text class="t-n" x="552" y="440" text-anchor="middle">no _source → vectors wiped</text></g></svg>`,
    steps: [
      "A designer searches by typing a description, pasting a screenshot, or selecting layers on the canvas. A selection is first rendered into a fresh screenshot, so all three become text or an image.",
      "The query is embedded on the fly by CLIP, an open-source model that maps text and images into the same space. Figma fine-tuned it on UI images from public, free Community files (and a component variant on public UI kits), not on private files or customer data.",
      "The query vector is compared with stored vectors by nearest-neighbour (kNN) search in OpenSearch, which Figma already ran for classic search. Each record carries file, project, team and organisation metadata for filtering.",
      "Matching designs come back. For components, the same query also runs on the old fuzzy-name index; scores from both are min-max normalised, exact name matches are boosted, and the lists are interleaved.",
      "Offline, unpublished frames cannot simply be listed, so a headless server-side build of Figma's C++ editor opens files and identifies the frames worth indexing: billions of entries. Rewriting the old Ruby parsing in C++, and moving rendering from GPUs to CPUs with llvmpipe, cut this cost.",
      "Each frame's thumbnail goes to S3 and its metadata to DynamoDB, and the job queues the next step. Splitting the pipeline into separate queued jobs gives control over batching and retries.",
      "Batches of thumbnail URLs go to a CLIP endpoint on SageMaker, with download, resize and normalise parallelised. Past a certain batch size latency grew linearly, so batch size had to be tuned. The vectors are written to OpenSearch.",
      "Cost levers: index each file at most every 4 hours instead of on every change (only 12% of the data is then processed), remove drafts, duplicates and unchanged copies (index cut in half), quantize the 4-byte floats, and autoscale with Figma's daily traffic cycle.",
      "Two index bugs: replicas returned different results from primaries (fixed upstream in k-NN pull request #1808), and because vectors were dropped from OpenSearch's stored _source to save space, any document update such as a file rename silently wiped the vector. The fix re-fetches it from DynamoDB on update."
    ],
    cap: "Figma AI search: one CLIP model and an OpenSearch kNN index at query time; a queued pipeline that finds, renders and embeds billions of frames; and the cost and correctness work around it. Figures from Figma's October 2024 post."
  },
  how: `<h4>The query path (Figma's blog, October 2024)</h4>
<ol>
<li><b>Normalise the query to text or an image.</b> Search for designs accepts a description, a screenshot, or a selection of layers. For a selection, Figma renders a new screenshot of it, so selection search and screenshot search share one code path.</li>
<li><b>Embed with CLIP.</b> CLIP is an open-source multimodal model that maps images and text into the same vector space, so a sentence can be compared with a picture. Figma fine-tuned it on images of user interfaces from public, free Community files; component search uses a similar model fine-tuned on public Community UI kits. Neither was trained on private files or customer data.</li>
<li><b>Why images and not JSON.</b> The team first tried embedding a textual representation of the selection (such as JSON). Image embeddings gave better results, and they let screenshot search reuse the same path.</li>
<li><b>Nearest-neighbour search in OpenSearch.</b> Unlike keyword search, the query embedding is computed on the fly and compared with an index of stored embeddings. OpenSearch was already in use for Figma's traditional search. Each record also stores the frame name, file ID and name, and the project, team and organisation, which enables faceted filters alongside the kNN search.</li>
<li><b>Hybrid ranking for components.</b> Fuzzy string matching over component names and descriptions already existed. To roll out safely and keep useful keyword results, every query runs against both indexes. Raw scores are not comparable, so each result set is rescored by min-max normalisation, exact keyword matches get a boost, and results are interleaved by the new score.</li>
</ol>
<h4>The indexing pipeline</h4>
<ol>
<li><b>Find the frames.</b> Unpublished frames are not readily enumerable, so an asynchronous job runs a headless, server-side version of Figma's C++ editor to identify searchable frames in each file.</li>
<li><b>Thumbnail and store.</b> Each frame gets a thumbnail (a rendered screenshot), uploaded to S3, and its metadata is written to DynamoDB. Figma has its own RDS (relational) cluster, but this workload is simple key-value access with high read/write throughput and no need for transactions or foreign keys. The job then queues the next step; discrete jobs give finer control over batching and retries.</li>
<li><b>Embed in batches.</b> The model runs on an AWS SageMaker endpoint. Requests carry batches of thumbnail URLs and return one embedding per image; image download and resize/normalise run in parallel. Batch size needed experiments: past a threshold, latency grew linearly with batch size instead of sublinearly.</li>
<li><b>Index.</b> Embeddings and metadata are written to OpenSearch. For components, publishing a library triggers an asynchronous job that embeds each component's thumbnail.</li>
</ol>
<h4>Where the money went, and what they did</h4>
<ul>
<li><b>Biggest cost: finding and thumbnailing designs, not generating embeddings.</b> The original approach serialised whole files as JSON and parsed them in Ruby, which was slow and memory-hungry. Rewriting it in C++ without the intermediate serialisation brought large runtime and memory gains.</li>
<li><b>Rendering on CPUs.</b> Thumbnailing moved from GPU rendering on an older AWS instance type to CPU rendering with llvmpipe (a software renderer) on a newer one, which was much cheaper and faster for this job.</li>
<li><b>Debouncing.</b> Indexing was first triggered on every file change. Running it at most every four hours per file meant processing only 12% of the data.</li>
<li><b>Autoscaling</b> for the daily usage cycle cut cost in quiet periods.</li>
<li><b>Second-biggest cost: OpenSearch</b>, because the large index must be held in memory. Removing draft files, duplicate designs within files, and copies without new changes halved the index, and also improved results by removing duplicates.</li>
<li><b>Vector quantization</b> compresses embeddings from their default 4-byte floats, trading a small loss in nearest-neighbour accuracy.</li>
</ul>
<h4>Each technique and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Technique in Figma's system</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Embeddings: meaning as numbers</td><td>AI Module 3, lesson 1</td></tr>
<tr><td>One model for images and text (multimodal retrieval)</td><td>AI Module 4, lesson 13</td></tr>
<tr><td>Vector search and vector databases</td><td>AI Module 4, lesson 7</td></tr>
<tr><td>Keyword plus vector (hybrid) ranking</td><td>AI Module 4, lesson 8</td></tr>
<tr><td>Metadata filters on retrieval</td><td>AI Module 4, lesson 11</td></tr>
<tr><td>Indexing at scale (billions of entries)</td><td>AI Module 4, lesson 16</td></tr>
<tr><td>Batching inference requests</td><td>AI Module 7, lesson 6</td></tr>
<tr><td>Measuring and cutting cost</td><td>AI Module 7, lesson 3</td></tr>
<tr><td>Quantization: fewer bytes per number</td><td>AI Module 7, lesson 7</td></tr>
<tr><td>Cloud deployment and autoscaling</td><td>AI Module 7, lesson 9</td></tr>
<tr><td>Fine-tune or not, and on what data</td><td>AI Module 9, lesson 1</td></tr>
<tr><td>Keeping customer data out of training</td><td>AI Module 8, lesson 6</td></tr>
</tbody></table></div>`,
  code: [
    { t: "Hybrid ranking (min-max + exact-match boost), debouncing and index memory, scaled down (plain Python, sample data; none of these numbers are Figma's)", lang: "Python", src: String.raw`# Figma-style hybrid component search and two cost levers, scaled down.
# Sample data written for this lesson; none of these numbers are Figma's.
import random

# 1) Hybrid ranking for the query "mouse": lexical (fuzzy name match) and vector (kNN) scores
#    live on different scales, so min-max normalise each list, boost exact name matches, merge.
query = "mouse"
lexical = {"Mouse": 14.2, "Mouse pad": 9.8, "Mousetrap illustration": 7.1}           # e.g. BM25-like
vector  = {"Cursor arrow": 0.83, "Pointer hand": 0.81, "Mouse": 0.79, "Trackpad": 0.74,
           "Keyboard": 0.62}                                                        # cosine similarity
def minmax(d):
    lo, hi = min(d.values()), max(d.values())
    return {k: (v - lo) / (hi - lo) if hi > lo else 1.0 for k, v in d.items()}
BOOST = 0.5
merged = {}
for source, scores in (("lexical", minmax(lexical)), ("vector", minmax(vector))):
    for name, s in scores.items():
        if source == "lexical" and name.lower() == query: s += BOOST
        if s > merged.get(name, (-1, ""))[0]: merged[name] = (s, source)
print("rank  component                 score  from")
for i, (name, (s, src)) in enumerate(sorted(merged.items(), key=lambda x: -x[1][0]), 1):
    print(f"{i:>4}  {name:<24}  {s:5.2f}  {src}")

# 2) Debouncing: re-index a file at most once per 4 hours instead of on every edit.
random.seed(7)
edits = 0; runs_naive = 0; runs_debounced = 0
for f in range(1000):                                   # 1,000 files, one 10-hour work day
    times = sorted(random.uniform(0, 600) for _ in range(random.choice([0, 1, 3, 10, 40])))
    edits += len(times); runs_naive += len(times)
    last = None
    for t in times:
        if last is None or t - last >= 240: runs_debounced += 1; last = t
print(f"\nedits: {edits:,}  index runs on every edit: {runs_naive:,}  "
      f"debounced (<=1 per 4h): {runs_debounced:,} = {runs_debounced / runs_naive:.0%} of the work")

# 3) Index memory: vectors are held in RAM for kNN. Dimension 512 is an assumption for the
#    arithmetic; the post does not give it.
n, dim = 1_000_000_000, 512
for label, bytes_per in (("float32 (4 bytes)", 4), ("int8 quantized (1 byte)", 1)):
    for pruned in (False, True):
        size = n * (0.5 if pruned else 1) * dim * bytes_per / 1e12
        print(f"{label:<24} {'index halved' if pruned else 'full index  '}: {size:5.2f} TB of vectors")` }
  ],
  deep: `<h4>The cost levers, run on sample numbers</h4>
<p>The rest of the code's real output (sample data; Figma's own figure is 12%, not ours):</p>
<div class="worked">edits: 10,267  index runs on every edit: 10,267  debounced (&lt;=1 per 4h): 1,604 = 16% of the work<br>float32 (4 bytes)        full index  :  2.05 TB of vectors<br>float32 (4 bytes)        index halved:  1.02 TB of vectors<br>int8 quantized (1 byte)  full index  :  0.51 TB of vectors<br>int8 quantized (1 byte)  index halved:  0.26 TB of vectors</div>
<ul>
<li><b>Why debouncing saves so much.</b> Edits are bursty: a file being actively worked on gets dozens of changes in an afternoon, and only the last state matters for search. In the sample, files with 40 edits in a day are indexed three times instead of 40. Figma's real share was 12% of the data. The cost is freshness: a design can be up to four hours stale in search.</li>
<li><b>Why the index size matters.</b> kNN indexes are held in memory for speed, so memory is the bill. With an assumed 512 numbers per vector (the post does not give the dimension), a billion 4-byte vectors are about 2 TB of RAM before replicas and graph overhead. Halving the index halves that; 1-byte quantization (one common option; the post does not say which scheme Figma used) cuts it by four more, at a small loss in neighbour accuracy.</li>
</ul>
<h4>Two vector-index bugs worth remembering</h4>
<ol>
<li><b>Replicas disagreed with primaries.</b> Results were non-deterministic depending on whether a query hit a replica. On clusters using segment replication, replicas hit a class-cast error in the k-NN plugin's delete path. The OpenSearch team at AWS helped diagnose it and the fix shipped in k-NN pull request #1808. Lesson: test search results for determinism across replicas, not only primaries.</li>
<li><b>Updates silently deleted vectors.</b> To save storage and latency, Figma removed the embedding from OpenSearch's <code>_source</code> (the stored copy of each document). But OpenSearch rebuilds a document from <code>_source</code> on an update, so a partial update such as renaming a file wrote the document back without its vector. Figma kept the optimisation and re-fetches the embedding from DynamoDB during updates. Lesson: if you drop fields from the stored source, every update path must supply them again, and you need a check that counts documents missing vectors.</li>
</ol>
<h4>Trade-offs</h4>
<div class="tbl"><table><thead><tr><th>Choice</th><th>What it buys</th><th>What it costs</th></tr></thead><tbody>
<tr><td>Open-source CLIP, fine-tuned on public UI images</td><td>One model for text, screenshots and selections; no customer data in training</td><td>Less domain-specific than training on real customer designs</td></tr>
<tr><td>Embedding rendered images, not JSON</td><td>Better results; screenshot and selection search share a path</td><td>Every frame must be rendered: the largest compute cost</td></tr>
<tr><td>Separate queued jobs per step</td><td>Control over batching and retries per stage</td><td>More moving parts to monitor</td></tr>
<tr><td>Debounce to 4 hours</td><td>Only 12% of the data processed</td><td>Search can be up to 4 hours behind edits</td></tr>
<tr><td>Prune and quantize the index</td><td>Half the index, fewer bytes per vector; fewer duplicate results</td><td>Small loss in nearest-neighbour accuracy</td></tr>
<tr><td>Hybrid lexical + vector for components</td><td>Safe rollout; exact names still win</td><td>Two indexes, and a score fusion to tune</td></tr>
</tbody></table></div>
<p>A note on the fusion. Min-max normalisation always maps each list's lowest score to 0 (in the sample, "Mousetrap illustration" and "Keyboard" both get 0.00 however relevant they are), and it is sensitive to outliers. Reciprocal rank fusion, which merges by rank rather than score, is the usual alternative (AI Module 4, lesson 8). The post describes min-max plus boost; it does not say whether alternatives were compared.</p>
<h4>What the post does not say</h4>
<ul>
<li>Any search quality metric (recall, precision, click-through) or user-facing latency.</li>
<li>The embedding dimension, the CLIP variant, or how fine-tuning was done and evaluated.</li>
<li>Absolute costs or the size of each saving, apart from 12% of data processed and the index halved.</li>
<li>The quantization scheme and its measured accuracy loss.</li>
<li>The exact-match boost value or the interleaving rule.</li>
<li>The batch size chosen for SageMaker, and the OpenSearch cluster size.</li>
<li>How permissions are enforced at query time beyond the team and organisation metadata on each record.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Collect 2,000 UI screenshots you are allowed to use (public design kits, your own app's screens), each with a title and a "team" field.</li>
<li>Embed them with an open-source CLIP model in batches; record images per second at a few batch sizes to find where latency stops growing sublinearly.</li>
<li>Store vectors in a kNN index (FAISS, pgvector or OpenSearch) with team metadata, and keep a copy of each vector in a separate key-value store.</li>
<li>Query with text and with a screenshot; filter by team. Hand-label 30 queries and measure recall@10.</li>
<li>Add a keyword index over titles, fuse with min-max plus an exact-match boost, then try reciprocal rank fusion and compare recall@10.</li>
<li>Simulate edits and add a debounce; quantize vectors to 8 bits and measure the recall change. Then rename some items through your update path and count vectors that went missing: the Figma bug, caught by a test.</li>
</ol>`,
  prod: `<ul>
<li><b>The model is often the cheap part.</b> Figma's biggest cost was finding and rendering what to embed, and its second was holding the index in memory. Profile the whole pipeline before optimising the model.</li>
<li><b>Process less data before processing it faster.</b> Debouncing (12% of the data) and pruning (half the index) beat any speedup to a single step.</li>
<li><b>Plan the rollout around indexing.</b> When one user needs their whole team indexed, a small beta still costs nearly a full backfill.</li>
<li><b>Keep the old search while adding the new.</b> Running lexical and vector side by side, with exact matches boosted, made the rollout safe.</li>
<li><b>Keep a source of truth for vectors outside the search index.</b> It let Figma repair the wiped-embedding bug, and it lets you rebuild the index.</li>
<li><b>Test the index like a database</b>: determinism across replicas, and that updates do not drop fields.</li>
<li><b>Privacy can shape the model choice.</b> Fine-tuning only on public data was a constraint the team designed around.</li>
</ul>
<p><b>In a source-to-pay platform.</b> Finding similar documents is everywhere: "find past invoices that look like this one" (duplicate-payment detection), "find contracts similar to this draft", "find catalogue items like this photo". Figma's lessons transfer directly: much of the cost will be in parsing, rendering (PDF pages to images) and OCR, not in embedding; debounce re-indexing of documents that are edited repeatedly; prune duplicates and superseded versions before indexing; keep supplier and invoice numbers in a keyword index with an exact-match boost next to the vector index; and keep vectors in your own store so a search-index bug cannot lose them.</p>
<div class="say"><b>Say it in an interview:</b> "Figma built search for designs by text, screenshot or selection, plus semantic component search, and their post is about infrastructure, because the model was off the shelf: open-source CLIP, fine-tuned only on public Community UI files, with selections rendered to screenshots so everything is text or an image. Query embeddings go to OpenSearch kNN with file, project, team and org metadata for filters. The hard part was indexing billions of entries, and a team had to be fully indexed before any of its users got the feature, so a small beta didn't save much. A headless C++ build of the editor finds frames, thumbnails go to S3 and metadata to DynamoDB as separate queued jobs, and SageMaker embeds batches. The biggest cost wasn't embedding: it was finding and thumbnailing frames, fixed by moving Ruby parsing to C++ and GPU rendering to CPU. Debouncing indexing to at most every four hours meant processing only 12% of the data, pruning halved the index, and they quantized vectors. For components they fuse lexical and vector results with min-max normalisation and an exact-match boost. And two bugs: replicas disagreeing, fixed upstream in k-NN PR 1808, and updates wiping vectors because they'd dropped them from _source, fixed by re-fetching from DynamoDB. They don't publish quality metrics or costs, so I'd measure recall and cost per indexed frame."</div>
<p><b>Next:</b> Figma, Dash, Fin and DoorDash all retrieve documents. Lesson 18 turns to answers that live in tables: Pinterest and Swiggy's text-to-SQL systems, and what good table metadata and few-shot examples buy you compared with the approaches in lessons 5 and 6.</p>`,
  quiz: [
    { q: "According to Figma, what was initially the largest compute cost of AI search?", o: ["Generating embeddings with CLIP", "Identifying and thumbnailing meaningful designs in files", "Serving queries", "Fine-tuning the model"], a: 1, why: "Finding frames (originally Ruby parsing of JSON-serialised files) and rendering thumbnails cost more than embedding. The fixes were a C++ rewrite and CPU rendering with llvmpipe." },
    { q: "Why did a small beta not save Figma much indexing work?", o: ["OpenSearch requires a full index to start", "For one user to get the intended experience their whole team must be indexed, and with many small teams even a small share of users means indexing nearly all teams", "Legal required indexing everything", "CLIP cannot embed partial data"], a: 1, why: "Search across a team's files only works if all of them are indexed, so rollout cost scales with teams touched, not users." },
    { q: "What did debouncing indexing to at most every 4 hours achieve?", o: ["It halved the index", "Only 12% of the data needed to be processed", "Latency fell by 4x", "It removed duplicates"], a: 1, why: "Files change in bursts; indexing the latest state at most every 4 hours skips most intermediate versions. The trade-off is up to 4 hours of staleness." },
    { q: "Why were embeddings being wiped when a file was renamed?", o: ["CLIP re-embedded the new name as empty", "Vectors had been removed from OpenSearch's _source to save space, and OpenSearch rebuilds documents from _source on update, so updates dropped the vector; the fix re-fetches it from DynamoDB", "DynamoDB expired the records", "A replica bug deleted them"], a: 1, why: "A storage optimisation broke the update path. Keeping vectors in DynamoDB as a source of truth made the repair possible." },
    { q: "How does Figma combine lexical and vector results for component search?", o: ["It shows vector results only", "It sums raw scores", "Each result set is min-max normalised, exact lexical matches are boosted, and results are interleaved by the new score", "It asks an LLM to merge them"], a: 2, why: "Raw scores from the two indexes are not comparable. Normalising, boosting exact names and interleaving kept good keyword results while adding semantic matches." }
  ]
},
{
  t: "Pinterest and Swiggy: text-to-SQL, what table metadata and few-shot examples buy you",
  zero: `<p>Two companies, the same request from their own staff: "let me ask the data a question in plain English." Pinterest's analysts write SQL in Querybook, Pinterest's open-source query tool, against a warehouse with hundreds of thousands of tables. Swiggy's employees (food delivery and Instamart, the quick-commerce grocery arm) ask questions in Slack, and the answers live in Snowflake. Both teams published how they built it:</p>
<ul>
<li><b>Pinterest Engineering blog, April 2024</b>, "How we built Text-to-SQL at Pinterest" (Adam Obeng, J.C. Zhong, Charlie Gu).</li>
<li><b>Swiggy Bytes, September 2025</b>, "Hermes V3: Building Swiggy's Conversational AI Analyst" (Amaresh Marripudi with Meghana Negi and Rutvik Reddy).</li>
</ul>
<p>Lessons 5 and 6 showed Uber and LinkedIn shrinking a huge warehouse down to a few tables before writing SQL. These two posts are worth reading together because each isolates one lever and puts a number on it. Pinterest measured what <b>table documentation</b> does for finding the right table. Swiggy measured what <b>similar past queries, used as few-shot examples</b>, do for writing the right SQL.</p>
<div class="tbl"><table><thead><tr><th>Result as the post states it</th><th>What it measures</th></tr></thead><tbody>
<tr><td>Pinterest: <b>40%</b> hit rate without table documentation in the embeddings, rising roughly linearly to <b>90%</b> as documentation got more weight</td><td>table search: did the right table come back? (offline evaluation on past table searches)</td></tr>
<tr><td>Pinterest: first-shot acceptance from <b>20%</b> to <b>above 40%</b></td><td>share of generated SQL users accepted without asking again, as the tool and its users matured</td></tr>
<tr><td>Pinterest: <b>35%</b> faster</td><td>task completion speed for writing SQL with AI help, from real usage that does not control for task differences</td></tr>
<tr><td>Swiggy: <b>54% → 93%</b> correct; fully incorrect <b>20% → 7%</b></td><td>accuracy on a benchmark of about 100 manually tagged queries, before and after adding few-shot examples from past queries</td></tr>
<tr><td>Swiggy: <b>20–25%</b> higher accuracy on ambiguous prompts; "table not found" errors near zero</td><td>internal evaluation after adding the agent layer</td></tr>
</tbody></table></div>
<p>Why it was hard: in both companies the SQL is the easy part. The hard part is that column names, table names and metric definitions are company dialect ("LD orders" at Swiggy means long-distance orders, a column condition the model cannot guess), and that the right table hides among many look-alikes. This lesson follows a question through both systems, runs a tiny table search with and without documentation, and compares what each team chose to fix.</p>
<div class="callout key">The big lesson: what moved accuracy most in both posts was not a bigger model or a cleverer prompt. It was <b>data about the data</b>: written table descriptions at Pinterest, and an index of past queries labelled with the question they answer at Swiggy.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 470" role="img" aria-label="Pinterest and Swiggy text-to-SQL pipelines compared: Pinterest's offline summaries and vector table search with user confirmation; Swiggy's SQL2Text few-shot index and agent with explanation and confidence">
<text class="t-b" x="90" y="16">Pinterest · Querybook (April 2024)</text>
<text class="t-b" x="90" y="262">Swiggy Hermes V3 · Slack (September 2025)</text>
<g data-s="1"><use href="#i-person" x="10" y="196" width="44" height="44" class="ico"/><text class="t-l" x="32" y="262" text-anchor="middle">Staff</text></g>
<g data-s="2"><rect class="n" x="90" y="26" width="250" height="44" rx="10"/><use href="#i-llm" x="98" y="32" width="30" height="30" class="ico"/><text class="t-b" x="136" y="44">Offline: LLM summaries</text><text class="t-s" x="136" y="62">per table + per past query</text><path class="ar-d" d="M160 70 L160 98"/><text class="t-n" x="356" y="44">top-tier tables only</text><text class="t-n" x="356" y="62">index built by hand-run job</text></g>
<g data-s="3"><path class="ar" d="M56 208 L88 140"/><rect class="n-ai" x="90" y="100" width="140" height="56" rx="10"/><use href="#i-search" x="98" y="112" width="30" height="30" class="ico-ai"/><text class="t-l" x="136" y="126">Search</text><text class="t-s" x="136" y="144">OpenSearch</text><path class="ar" d="M230 128 L258 128"/><rect class="n" x="262" y="100" width="140" height="56" rx="10"/><use href="#i-llm" x="270" y="112" width="30" height="30" class="ico"/><text class="t-l" x="308" y="126">LLM picks</text><text class="t-s" x="308" y="144">top K tables</text><path class="ar" d="M402 128 L430 128"/><rect class="n" x="434" y="100" width="124" height="56" rx="10"/><text class="t-l" x="496" y="126" text-anchor="middle">User checks</text><text class="t-s" x="496" y="144" text-anchor="middle">keep or edit</text><text class="t-n" x="90" y="176">question → top N</text><text class="t-n" x="262" y="176">N → K</text></g>
<g data-s="4"><path class="ar" d="M558 128 L586 128"/><rect class="n-ok" x="590" y="100" width="120" height="56" rx="10"/><text class="t-l" x="650" y="126" text-anchor="middle">SQL</text><text class="t-s" x="650" y="144" text-anchor="middle">streamed</text><text class="t-n" x="710" y="176" text-anchor="end">accepted 1st try</text><text class="t-n" x="710" y="194" text-anchor="end">20% → 40%+</text><text class="t-n" x="434" y="176">35% faster</text></g>
<g data-s="5"><rect class="n-ai" x="90" y="200" width="312" height="34" rx="8"/><text class="t-b" x="102" y="222">Table docs in index: hit rate 40% → 90%</text></g>
<g data-s="6"><rect class="n" x="250" y="400" width="250" height="44" rx="10"/><use href="#i-llm" x="258" y="406" width="30" height="30" class="ico"/><text class="t-b" x="296" y="418">Offline: SQL2Text</text><text class="t-s" x="296" y="436">Claude turns past SQL into questions</text><path class="ar-d" d="M342 400 L342 350"/></g>
<g data-s="7"><path class="ar" d="M56 232 L88 312"/><rect class="n-ai" x="90" y="290" width="150" height="56" rx="10"/><use href="#i-gear" x="98" y="302" width="30" height="30" class="ico-ai"/><text class="t-l" x="136" y="316">Agent</text><text class="t-s" x="136" y="334">clarify · memory</text><path class="ar" d="M240 318 L268 318"/><rect class="n" x="272" y="290" width="140" height="56" rx="10"/><use href="#i-db" x="280" y="302" width="30" height="30" class="ico"/><text class="t-l" x="318" y="316">Few-shot</text><text class="t-s" x="318" y="334">similar prompts</text><text class="t-n" x="90" y="366">tables, then columns</text><text class="t-n" x="90" y="384">columns in batches of 75</text></g>
<g data-s="8"><path class="ar" d="M412 318 L440 318"/><rect class="n" x="444" y="290" width="120" height="56" rx="10"/><text class="t-l" x="504" y="316" text-anchor="middle">Generate</text><text class="t-s" x="504" y="334" text-anchor="middle">SQL</text><path class="ar" d="M564 318 L592 318"/><rect class="n-ok" x="596" y="290" width="114" height="56" rx="10"/><text class="t-b" x="653" y="314" text-anchor="middle">Explain +</text><text class="t-s" x="653" y="332" text-anchor="middle">confidence 1–3</text><rect class="n-ok" x="520" y="370" width="190" height="74" rx="10"/><text class="t-b" x="532" y="392">~100 tagged queries</text><text class="t-l" x="532" y="416">54% → 93%</text><text class="t-s" x="532" y="434">wrong: 20% → 7%</text></g>
</svg>`,
    steps: [
      "A member of staff asks a data question in plain English: at Pinterest inside the Querybook SQL tool, at Swiggy inside Slack.",
      "Pinterest, offline: an LLM writes a summary for each top-tier table (from its schema plus recent queries that use it) and a summary for each past query. Both are embedded into an index, which at the time was rebuilt by a manually run job.",
      "Pinterest, at question time: the question is embedded and searched against both indexes in OpenSearch to get the top N tables, an LLM narrows them to the top K, and the user keeps or edits that list before any SQL is written.",
      "The SQL comes back streamed over a WebSocket. The share of generated SQL accepted at the first try rose from 20% to above 40%, and real-world SQL tasks were 35% faster with AI help (not controlled for task differences).",
      "Pinterest's key finding: without table documentation in the embeddings, table search found the right table 40% of the time; giving documentation more weight raised it roughly linearly up to 90%.",
      "Swiggy, offline: its Snowflake query history had no questions attached, so large-context Claude models read each past query plus business context and wrote the question it answers (SQL2Text). Those prompt-and-SQL pairs go into a vector store.",
      "Swiggy, at question time: an agent reads the conversation, asks for clarification when the question is incomplete, fetches tables first and then their columns (wide tables in batches of 75 columns), and pulls the most similar past prompts as few-shot examples.",
      "The model writes SQL, and Hermes explains its assumptions with a confidence score from 1 to 3 in a reply only the asker sees. Few-shot examples took accuracy from 54% to 93% on about 100 tagged queries; fully wrong answers fell from 20% to 7%."
    ],
    cap: "Two text-to-SQL systems that each fixed a different bottleneck: Pinterest the table search (documentation in the index), Swiggy the SQL itself (past queries as few-shot examples)."
  },
  how: `<h4>Pinterest, version 1: the user picks the tables</h4>
<ol>
<li><b>Question and tables.</b> The analyst types a question and chooses the tables to use.</li>
<li><b>Schema from the metadata store.</b> For each table: name, description, and every column's name, type and description. <i>Why:</i> the model needs names it can copy exactly.</li>
<li><b>Allowed values for filter columns.</b> For low-cardinality columns used in filters, the distinct values go into the prompt. The post's example: the model wrote <code>platform='web'</code> where the data says <code>'WEB'</code>. This is the same failure Uber's "returns rows" check catches (lesson 5).</li>
<li><b>Fitting the context window.</b> A reduced schema (table name, column name, type) and column pruning driven by tags in the metadata store.</li>
<li><b>Prompt and streaming.</b> Question, SQL dialect and schemas go into one prompt. A full answer can take tens of seconds, so the server parses the model's partial JSON as it arrives (LangChain's partial JSON parsing) and streams it over a WebSocket (AI Module 2, lesson 4).</li>
</ol>
<p>On the Spider benchmark this did about as well as published results, but the team points out that Spider gives a few clean, well-labelled tables, which real warehouses do not.</p>
<h4>Pinterest, version 2: retrieval finds the tables</h4>
<p>Users often did not know which of the many tables to pick, so version 2 adds a retrieval step in front.</p>
<ol>
<li><b>Offline index, two kinds of document.</b> A <i>table summary</i>: the LLM reads the schema plus as many recent queries on that table as fit in the context window and writes what the table holds and what it is good for. A <i>query summary</i>: each sample query summarised on its own (its purpose, the tables it uses). Only top-tier tables are indexed, part of a wider effort to tier and standardise tables.</li>
<li><b>Search.</b> The question is embedded with the same model and searched against both indexes in OpenSearch. A table can be hit several times (by its own summary and by queries that use it), so scores are combined, with table summaries weighted above query summaries. The same search also powers general table search in Querybook.</li>
<li><b>LLM re-selection.</b> The top N tables, with their summaries, go to an LLM that picks the K most relevant (the re-ranking pattern of AI Module 4, lesson 9).</li>
<li><b>User confirmation.</b> The K tables are shown to the user to keep or change, then version 1's generation runs.</li>
</ol>
<h4>Swiggy Hermes V3: past queries become examples</h4>
<p>Hermes started as a Slack text-to-SQL bot that worked for a few business units. The first version struggled with niche metrics, made users repeat context in every message, gave no way to check its SQL, and gave different answers for the same metric. V3 changed seven things; the four that matter for architecture:</p>
<ol>
<li><b>SQL2Text few-shot index.</b> Swiggy had a large history of queries run on Snowflake but no record of what question each answered. The team's observation: models read SQL better than they write it. So large-context Claude models took each query plus business-line context and wrote the question it answers. At run time Hermes searches these prompts for the ones most similar to the new question and puts them, with their SQL, into the prompt as examples (AI Module 2, lesson 2). The post mentions working with AWS to set up this pipeline.</li>
<li><b>Metadata in two hops.</b> Generic embeddings over column names failed on inconsistent and nested columns. V3 first retrieves tables using metric definitions and table descriptions, then retrieves columns only from those tables, sending wide tables' columns in batches of 75 to stay under token limits.</li>
<li><b>An agent around it.</b> An orchestrator runs a ReAct-style loop (AI Module 6, lesson 4) with tools to check the question is complete, keep the conversation memory ("AOV for yesterday", then "add a filter for Bangalore", then "also show GMV"), fetch metadata, fetch examples, write intermediate logic before the final SQL, and ask the user when it must.</li>
<li><b>Explanation and confidence.</b> Every answer lists its assumptions (the post's example: "LD orders" read as <code>lm_distance &gt; 4</code>), its logical steps and a confidence score from 1 (low) to 3 (high).</li>
</ol>
<p>Around these sit Slack-specific controls: data access follows Snowflake role permissions, replies are ephemeral (only the asker sees them), every prompt and response is logged, and identity comes from Slack single sign-on (AI Module 8, lesson 8).</p>
<h4>A tiny table search, with and without documentation</h4>
<p>The code below builds Pinterest's two-index search on three sample tables with cryptic names (<code>fct_adv_d</code>, <code>agg_pin_eng</code>, <code>dim_usr_acq</code>, made up for this lesson). Word overlap stands in for embedding similarity, so no model runs. It searches once with only table and column names, once with a one-line written summary per table. Its real output:</p>
<div class="worked">names and columns only    (no match)   MISS Which acquisition channel brought the most new users in Brazil?<br>names and columns only    agg_pin_eng  hit  How many clicks did pins get on each platform yesterday?<br>names and columns only    (no match)   MISS What budget did each advertiser have by country?<br>names and columns only    (no match)   MISS How many signups per day last week?<br>names and columns only    fct_adv_d    hit  Spend by campaign in France<br>names and columns only    hit rate 2/5<br><br>with table documentation  dim_usr_acq  hit  Which acquisition channel brought the most new users in Brazil?<br>with table documentation  agg_pin_eng  hit  How many clicks did pins get on each platform yesterday?<br>with table documentation  fct_adv_d    hit  What budget did each advertiser have by country?<br>with table documentation  dim_usr_acq  hit  How many signups per day last week?<br>with table documentation  fct_adv_d    hit  Spend by campaign in France<br>with table documentation  hit rate 5/5</div>
<p>Without documentation, the only hits come through the query-summary index (someone once asked about pin saves and campaign spend). Nothing in <code>cntry</code> or <code>chan</code> says "country" or "acquisition channel". These are five sample questions, not Pinterest's evaluation, but the shape is the same as their 40% versus 90%.</p>
<h4>Each component and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Component</th><th>Technique</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Schema plus allowed values in the prompt</td><td>text-to-SQL basics</td><td>AI Module 4, lesson 18</td></tr>
<tr><td>LLM-written table and query summaries</td><td>enriching documents before indexing</td><td>AI Module 4, lesson 6</td></tr>
<tr><td>Embedding search over two indexes</td><td>vector search</td><td>AI Module 4, lesson 7</td></tr>
<tr><td>LLM picks top K from top N</td><td>reranking</td><td>AI Module 4, lesson 9</td></tr>
<tr><td>SQL2Text, past queries as examples</td><td>few-shot prompting, synthetic data</td><td>AI Module 2, lesson 2; AI Module 9, lesson 11</td></tr>
<tr><td>Hermes agent loop with clarification</td><td>ReAct, agent memory</td><td>AI Module 6, lessons 4 and 6</td></tr>
<tr><td>Partial JSON streamed over WebSocket</td><td>streaming</td><td>AI Module 2, lesson 4</td></tr>
<tr><td>Snowflake permissions, ephemeral replies, audit log</td><td>permission-aware data access</td><td>AI Module 8, lesson 8</td></tr>
<tr><td>Weekly Yes/No feedback with root-cause review</td><td>error analysis</td><td>AI Module 5, lesson 10</td></tr>
</tbody></table></div>`,
  code: [
    { t: "Two-index table search on sample tables, with and without table documentation (plain Python; word overlap stands in for embeddings, no model)", lang: "Python", src: "# Pinterest-style table search on sample data (made up for this lesson).\n# Two indexes: one LLM-written summary per table, one summary per historical query.\n# Word overlap stands in for embedding similarity; no model runs here.\nimport re\n\nSTOP = {\"the\", \"a\", \"of\", \"by\", \"per\", \"and\", \"for\", \"in\", \"to\", \"how\", \"many\", \"much\",\n        \"what\", \"which\", \"with\", \"did\", \"each\", \"last\", \"most\", \"on\", \"from\", \"we\"}\n\ndef words(s):\n    return {w.rstrip(\"s\") for w in re.findall(r\"[a-z]+\", s.lower())} - STOP\n\ndef sim(q, doc):                      # Jaccard overlap, a stand-in for cosine similarity\n    a, b = words(q), words(doc)\n    return len(a & b) / len(a | b) if a | b else 0.0\n\ndocumented = {                        # table summaries: description, contents, use cases\n    \"fct_adv_d\":   \"Daily advertiser spend and budget by campaign and country\",\n    \"agg_pin_eng\": \"Impressions, saves and clicks on pins by day, country and platform\",\n    \"dim_usr_acq\": \"New user signups by day, country and acquisition channel\",\n}\nnames_only = {                        # what the index sees without table documentation\n    \"fct_adv_d\":   \"fct_adv_d dt cmp_id cntry amt\",\n    \"agg_pin_eng\": \"agg_pin_eng dt pin_id cntry plat imp sv clk\",\n    \"dim_usr_acq\": \"dim_usr_acq dt usr_id cntry chan\",\n}\nquery_summaries = [                   # historical queries, each summarised with the table it used\n    (\"Weekly saves per pin on mobile web\", \"agg_pin_eng\"),\n    (\"Spend by campaign last month\", \"fct_adv_d\"),\n]\n\ndef search(question, tables, w_table=1.0, w_query=0.5):\n    score = {t: w_table * sim(question, s) for t, s in tables.items()}\n    for qs, t in query_summaries:     # one table can be hit from both indexes; add the scores\n        score[t] += w_query * sim(question, qs)\n    best = max(score, key=score.get)\n    return best if score[best] > 0 else \"(no match)\"   # all zero: nothing found\n\ntests = [  # question, the table a human analyst would use\n    (\"Which acquisition channel brought the most new users in Brazil?\", \"dim_usr_acq\"),\n    (\"How many clicks did pins get on each platform yesterday?\", \"agg_pin_eng\"),\n    (\"What budget did each advertiser have by country?\", \"fct_adv_d\"),\n    (\"How many signups per day last week?\", \"dim_usr_acq\"),\n    (\"Spend by campaign in France\", \"fct_adv_d\"),\n]\nfor label, index in [(\"names and columns only\", names_only), (\"with table documentation\", documented)]:\n    hits = 0\n    for q, gold in tests:\n        got = search(q, index)\n        hits += got == gold\n        print(f\"{label:25s} {got:12s} {'hit ' if got == gold else 'MISS'} {q}\")\n    print(f\"{label:25s} hit rate {hits}/{len(tests)}\\n\")" }
  ],
  deep: `<h4>What each team changed, and why</h4>
<div class="tbl"><table><thead><tr><th>Problem the post reports</th><th>Change</th></tr></thead><tbody>
<tr><td>Pinterest: model invented filter values (<code>'web'</code> for <code>'WEB'</code>)</td><td>Distinct values of low-cardinality filter columns added to the schema</td></tr>
<tr><td>Pinterest: schemas too big for the context window</td><td>Reduced schema and tag-based column pruning</td></tr>
<tr><td>Pinterest: users could not find the right table among hundreds of thousands</td><td>Version 2: LLM summaries in a vector index, LLM re-selection, user confirmation</td></tr>
<tr><td>Pinterest: table search weak on undocumented tables</td><td>Measured it (40% hit rate) and leaned on the data-governance effort to document tables (up to 90%)</td></tr>
<tr><td>Swiggy: niche metrics and derived logic wrong</td><td>SQL2Text few-shot index of past queries (54% to 93%)</td></tr>
<tr><td>Swiggy: column retrieval failed on nested, inconsistent columns</td><td>Tables first, then columns from those tables, wide tables in batches of 75</td></tr>
<tr><td>Swiggy: users repeated context; vague questions</td><td>Agent with conversation memory and clarifying questions</td></tr>
<tr><td>Swiggy: no way to trust the SQL</td><td>Explanation of assumptions and a 1–3 confidence score</td></tr>
</tbody></table></div>
<h4>Comparing the two, and the earlier cases</h4>
<div class="tbl"><table><thead><tr><th></th><th>Pinterest (2024)</th><th>Swiggy Hermes V3 (2025)</th><th>Uber / LinkedIn (lessons 5–6)</th></tr></thead><tbody>
<tr><td>Main lever</td><td>table documentation in the search index</td><td>past queries as few-shot examples</td><td>workspaces, re-rankers, validators</td></tr>
<tr><td>Human check</td><td>user confirms tables</td><td>agent asks when unsure; user sees assumptions</td><td>Uber: "Looks Good"; LinkedIn: user can edit</td></tr>
<tr><td>Where it lives</td><td>inside the SQL editor</td><td>Slack, private replies</td><td>internal query tool / notebooks</td></tr>
<tr><td>Validation of SQL</td><td>none yet; listed as next step</td><td>not described as a separate step</td><td>LinkedIn: validators and self-correction</td></tr>
<tr><td>Metric reported</td><td>table hit rate, acceptance, speed</td><td>accuracy on about 100 tagged queries</td><td>Uber: adoption only; LinkedIn: survey and benchmark</td></tr>
</tbody></table></div>
<h4>Trade-offs</h4>
<ul>
<li><b>Few-shot examples copy old habits.</b> If last year's query used a deprecated table or a wrong join, SQL2Text turns it into a confident example. The post does not say how Swiggy filters the query history; LinkedIn (lesson 6) removed deprecated tables using catalogue flags, which is the kind of filter you would add.</li>
<li><b>Generated questions are only as good as the reader.</b> SQL2Text relies on the model inferring intent from SQL. Where a query's purpose is not visible in the code (a magic constant, an unexplained filter), the generated question can be wrong and will then retrieve wrongly.</li>
<li><b>Documentation is work someone owns.</b> Pinterest's 40% to 90% depends on people writing table docs. That is a data-governance programme, not a prompt change, and it only covered top-tier tables.</li>
<li><b>Benchmarks are small and in-house.</b> Swiggy's 93% is on about 100 queries tagged by the team; Pinterest's retrieval evaluation used past table searches that, as the post admits, came from before users knew natural-language search existed. Both are useful for comparing versions, not for comparing companies.</li>
<li><b>More steps, more latency.</b> Pinterest's version 2 adds a search and an LLM re-selection before generation; Hermes adds an agent loop with several tool calls. Neither post gives latency.</li>
</ul>
<h4>What the posts do not say</h4>
<ul>
<li>Pinterest: which LLM or embedding model, latency, cost, and the size of the retrieval evaluation set. Generated SQL was returned without validation at the time; validation was a planned next step.</li>
<li>Swiggy: which model writes the SQL (Claude is named only for SQL2Text), which vector database, latency, cost, number of users or questions, how the 20–25% ambiguous-prompt gain was measured, and how the query history is cleaned before indexing.</li>
<li>Neither post reports an end-to-end execution-accuracy figure on a public benchmark beyond Pinterest's remark about Spider.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Take 10–20 tables from one domain (procurement: <code>po_header</code>, <code>po_line</code>, <code>invoice</code>, <code>supplier</code>, <code>cost_centre</code>). Write a two-line description per table and list allowed values for every coded column.</li>
<li>Collect 50–100 past queries your analysts actually ran. Have an LLM write the question each one answers (SQL2Text), then read the pairs and delete the ones that use deprecated tables or wrong logic.</li>
<li>Index two things: table descriptions and question-SQL pairs. At question time retrieve top 5 tables and top 3 similar pairs; let the user confirm the tables.</li>
<li>Generate SQL with the confirmed schemas and the examples, and ask the model to list its assumptions (which column means "late", which date field).</li>
<li>Build a 30-question tagged benchmark and run it three ways: no docs and no examples, docs only, docs plus examples. That gives you your own version of both companies' headline numbers.</li>
</ol>`,
  prod: `<ul>
<li><b>Fund the metadata before the model.</b> Pinterest's biggest gain came from table documentation. If your catalogue has empty descriptions, an LLM upgrade will not fix table search.</li>
<li><b>Mine your query logs.</b> Every company with a warehouse has thousands of queries that experts already got right. SQL2Text turns them into examples without anyone writing questions by hand; then clean them.</li>
<li><b>Show assumptions, not just SQL.</b> Hermes's "I read LD orders as distance over 4" lets a non-SQL user catch a wrong answer. A confidence score lets you route low-confidence answers to an analyst.</li>
<li><b>Retrieve tables first, then columns.</b> Column search across the whole warehouse matches look-alike columns in unrelated tables; two hops keep it inside the right tables.</li>
<li><b>Measure the parts separately.</b> Pinterest measured table search hit rate on its own; Swiggy measured SQL accuracy on a fixed tagged set. Each told the team which lever to pull.</li>
<li><b>Source-to-pay mapping.</b> "Which suppliers had invoices paid late last quarter?" depends on company dialect exactly like "LD orders": which date is "due", whether "late" means after due date or after payment terms. Few-shot examples from the AP team's own past queries carry those definitions, and the explanation layer shows the buyer which definition was used. Finance data also needs the asker's own permissions, as Hermes does with Snowflake roles.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "Pinterest and Swiggy both built text-to-SQL for internal users, and each measured a different lever. Pinterest, inside its Querybook SQL tool, first let users pick tables and put schemas plus allowed filter values in the prompt. Because users could not find tables among hundreds of thousands, version 2 added an offline index of LLM-written table and query summaries in OpenSearch, an LLM that narrows top N to top K, and a user confirmation step. Their key finding was that table search found the right table 40% of the time without table documentation and up to 90% with it. First-try acceptance of generated SQL rose from 20% to over 40%. Swiggy's Hermes, in Slack over Snowflake, had a query history but no questions, so they used Claude to write the question for each past query and retrieve similar ones as few-shot examples. That took accuracy from 54% to 93% on about 100 tagged queries. They added an agent for clarifications and memory, tables-then-columns retrieval, and explanations with a 1-to-3 confidence. The common thread: metadata and examples beat model upgrades. What I would add is a SQL validator, which neither post describes."</div>
<p><b>Next:</b> text-to-SQL answers one question at a time. Many LLM jobs are the opposite: the same prompt over millions of rows, where cost and throughput matter more than latency. Lesson 19 looks at Instacart's Maple, a shared service for large-scale LLM batch processing.</p>`,
  quiz: [
    { q: "What did Pinterest find about table documentation in its table search?", o: ["It made no measurable difference", "Hit rate was 40% without it and rose roughly linearly to 90% as documentation got more weight", "It only helped on the Spider benchmark", "It reduced latency by 40%"], a: 1, why: "The post reports a 40% hit rate without table documentation in the embeddings, rising roughly linearly to 90% as its weight increased." },
    { q: "Swiggy had thousands of past Snowflake queries but no questions attached. What did SQL2Text do?", o: ["Deleted queries without questions", "Used large-context Claude models to write the question each past query answers, so similar questions can retrieve them as few-shot examples", "Translated SQL into Python", "Trained a new SQL model from scratch"], a: 1, why: "The team observed models read SQL better than they write it, so they generated a prompt for each query and retrieve similar prompt-SQL pairs at question time." },
    { q: "Swiggy's 54% to 93% figure measures what?", o: ["Share of employees using Hermes", "Accuracy on a benchmark of about 100 manually tagged queries, before and after the few-shot pipeline", "Reduction in Snowflake cost", "Table search hit rate"], a: 1, why: "It is accuracy on about 100 tagged queries; fully incorrect answers also fell from 20% to 7%." },
    { q: "Pinterest's model wrote platform='web' when the data says 'WEB'. What was their fix?", o: ["A bigger model", "Adding the distinct values of low-cardinality filter columns to the schema in the prompt", "Lower temperature", "Asking the user to write filters by hand"], a: 1, why: "Listing allowed values for filter columns lets the model copy the exact value instead of guessing." },
    { q: "Why did Hermes V3 retrieve tables first and columns second?", o: ["To save money on Snowflake", "Generic embeddings over column names failed on inconsistent and nested columns, so columns are now searched only within tables chosen from metric definitions and descriptions", "Slack messages are limited in length", "Claude cannot read column names"], a: 1, why: "Two-hop retrieval keeps column matching inside the right tables; wide tables are sent in batches of 75 columns to stay under token limits." }
  ]
},
{
  t: "Instacart Maple: large-scale LLM batch processing",
  zero: `<p>Most lessons in this module are about one user asking one question and waiting for an answer. Instacart's catalog problem is the opposite shape. The Catalog team wants an LLM to check millions of product listings for errors (the post's example: wrong sizes that cause tax and pricing losses) and to add attributes to them. The Fulfillment team wants to flag perishable items that need special handling. The Search team uses LLMs to help train ranking models. Nobody is waiting on any single answer; what matters is getting millions of answers reliably and cheaply.</p>
<p>Instacart's blog (August 2025, "Simplifying Large-Scale LLM Processing across Instacart with Maple", Paul Baranowski) describes <b>Maple</b>, the internal service they built for this. A team hands Maple a CSV or Parquet file and a prompt, and gets back the same file with the model's answer added to each row. The problems it replaced:</p>
<ul>
<li><b>Rate limits.</b> Real-time API calls were often rate-limited, so teams throttled themselves and fell behind.</li>
<li><b>Everyone writing the same code.</b> Several teams had built their own batch scripts, and each new use case meant editing code.</li>
<li><b>Provider batch APIs are fiddly.</b> They are cheaper, but each batch is capped at 50,000 prompts or 200MB, so a million-prompt job needs at least 20 batches, and each batch must be encoded, uploaded, watched, downloaded, parsed and have its failures retried.</li>
</ul>
<p>The results the post reports:</p>
<div class="tbl"><table><thead><tr><th>Result as the post states it</th><th>What it measures</th></tr></thead><tbody>
<tr><td>up to <b>50%</b> lower LLM cost</td><td>batch processing through Maple compared with standard real-time calls</td></tr>
<tr><td><b>10M+</b> prompt jobs</td><td>job size Maple scaled to after the storage and memory changes</td></tr>
<tr><td><b>2.6</b> tasks per second on average, most batches between 1 and 4</td><td>processing speed over a sample of about 580 batches of 40–50K tasks each</td></tr>
<tr><td>most batches in <b>under 12 hours</b>, a few close to a full day</td><td>batch completion time; the provider only promises results within 24 hours</td></tr>
<tr><td>"hundreds of thousands of dollars per year to just thousands"</td><td>annual cost of many processes after moving to Maple (the post credits automating manual work; no breakdown given)</td></tr>
</tbody></table></div>
<p>You met the batch API idea in AI Module 2, lesson 11: send a file of requests, get results within 24 hours at about half price. Maple is what it takes to make that idea a shared, dependable company service. This lesson follows a job through Maple, runs its batch planning and retry policy on sample numbers, and looks at what the post leaves out.</p>
<div class="callout key">The big lesson: for offline LLM work the hard engineering is not the prompt, it is the <b>plumbing</b>: splitting, file formats, retries by failure type, resumable execution and cost attribution. Build it once as a platform, and every team gets the batch discount without writing it again.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 480" role="img" aria-label="Maple batch pipeline: teams submit a file and prompt, Maple splits it into Parquet batches on S3, encodes provider batches, sends them through the AI Gateway with cost tracking, retries by failure type, and merges results into one output file">
<g data-s="1"><use href="#i-stack" x="10" y="36" width="44" height="44" class="ico"/><text class="t-l" x="10" y="100">Teams</text><text class="t-n" x="10" y="120">CSV/Parquet</text><text class="t-n" x="10" y="138">+ one prompt</text></g>
<g data-s="2"><path class="ar" d="M62 58 L146 58"/><rect class="n-ai" x="150" y="28" width="150" height="60" rx="10"/><use href="#i-gear" x="158" y="40" width="34" height="34" class="ico-ai"/><text class="t-l" x="200" y="56">Maple</text><text class="t-s" x="200" y="76">Python · RPC API</text><text class="t-n" x="150" y="108">Temporal: resumes</text><text class="t-n" x="150" y="126">after a crash</text><path class="ar" d="M300 58 L336 58"/><rect class="n" x="340" y="28" width="150" height="60" rx="10"/><use href="#i-db" x="348" y="42" width="30" height="30" class="ico"/><text class="t-l" x="388" y="56">S3</text><text class="t-s" x="388" y="76">Parquet batches</text><text class="t-n" x="340" y="108">up to 25x smaller</text><text class="t-n" x="340" y="126">than CSV</text></g>
<g data-s="3"><path class="ar" d="M490 58 L526 58"/><rect class="n" x="530" y="28" width="180" height="60" rx="10"/><use href="#i-doc" x="538" y="42" width="30" height="30" class="ico"/><text class="t-l" x="578" y="56">Encode</text><text class="t-s" x="578" y="76">provider batch file</text><text class="t-n" x="530" y="108">≤ 50,000 prompts</text><text class="t-n" x="530" y="126">or ≤ 200MB per batch</text><text class="t-n" x="530" y="144">1M prompts → 20+ batches</text></g>
<g data-s="4"><path class="ar" d="M620 150 L620 186"/><rect class="n" x="530" y="190" width="180" height="60" rx="10"/><use href="#i-search" x="538" y="203" width="32" height="32" class="ico"/><text class="t-l" x="578" y="216">AI Gateway</text><text class="t-s" x="578" y="236">one door, many LLMs</text><path class="ar-d" d="M620 250 L620 272"/><rect class="n" x="530" y="276" width="180" height="40" rx="10"/><text class="t-b" x="620" y="301" text-anchor="middle">Cost tracker: job, team</text></g>
<g data-s="5"><path class="ar" d="M530 220 L494 220"/><rect class="n-ai" x="340" y="190" width="150" height="60" rx="10"/><use href="#i-llm" x="348" y="203" width="32" height="32" class="ico-ai"/><text class="t-l" x="388" y="216">Provider</text><text class="t-s" x="388" y="236">batch API</text><text class="t-n" x="340" y="270">2.6 tasks/s average</text><text class="t-n" x="340" y="288">most &lt; 12 h · limit 24 h</text></g>
<g data-s="6"><rect class="n-warn" x="10" y="318" width="380" height="146" rx="10"/><use href="#i-cross" x="20" y="328" width="30" height="30" class="ico-warn"/><text class="t-l" x="58" y="350">Failures, retried by type</text><text class="t-s" x="22" y="384">Expired (no result in 24 h): retry forever</text><text class="t-s" x="22" y="406">Rate limited: retry forever</text><text class="t-s" x="22" y="428">Refused: at most 2 retries</text><text class="t-s" x="22" y="450">Invalid image: optional, check URL first</text><path class="ar-w" d="M340 244 L296 316"/></g>
<g data-s="7"><path class="ar" d="M340 220 L304 220"/><rect class="n-ok" x="150" y="190" width="150" height="60" rx="10"/><use href="#i-check" x="158" y="203" width="32" height="32" class="ico-ok"/><text class="t-l" x="200" y="216">Merge</text><text class="t-s" x="200" y="236">match to inputs</text><path class="ar" d="M150 220 L114 220"/><use href="#i-doc" x="66" y="198" width="44" height="44" class="ico-ok"/><text class="t-n" x="16" y="270">input rows</text><text class="t-n" x="16" y="288">+ answers</text></g>
<g data-s="8"><rect class="n" x="420" y="330" width="290" height="56" rx="10"/><text class="t-b" x="434" y="352">Real-time-only providers</text><text class="t-s" x="434" y="372">parallel calls, backoff, same CSV in/out</text><rect class="n-ok" x="420" y="398" width="290" height="66" rx="10"/><text class="t-l" x="434" y="422">up to 50% cheaper</text><text class="t-s" x="434" y="446">10M+ prompt jobs · several teams</text></g>
</svg>`,
    steps: [
      "A team (Catalog, Fulfillment, Search) brings a CSV or Parquet file of rows and one prompt to run over every row. Jobs run to millions of prompts.",
      "Maple, a Python service with an RPC API, splits the file into Parquet batch files on S3 using PyArrow. Parquet's compression can make files up to 25x smaller than CSV. Temporal, a durable execution engine, lets a job resume where it stopped after a crash.",
      "Each batch is encoded into the provider's batch file format, which caps a batch at 50,000 prompts or 200MB, whichever comes first. A million-prompt job needs at least 20 batches.",
      "Requests go through Instacart's AI Gateway, one internal entry point to several LLM providers, which reports usage and spend per job and per team to a cost tracker.",
      "The provider works through the batch. On a sample of about 580 batches of 40–50K tasks, the average was 2.6 tasks per second and most batches finished in under 12 hours; the provider only promises 24 hours.",
      "Failed tasks are retried according to why they failed: expired and rate-limited tasks go into a new batch as often as needed, refusals get at most two retries (they will likely be refused again), and invalid images can be retried after Maple checks the image URL exists.",
      "Maple downloads results to S3, matches each answer to its input row, writes per-batch Parquet result files, and combines them into one output file in the same format as the input.",
      "Providers without a batch API get the same interface, with parallel real-time calls and exponential backoff. The result: up to 50% lower LLM cost than real-time calls, and jobs of 10M+ prompts, shared by several teams."
    ],
    cap: "Maple as described in Instacart's August 2025 post: one file and one prompt in, the same file with answers out, with batching, retries, resumable execution and per-team cost tracking in between."
  },
  how: `<h4>A job, in the order data flows</h4>
<ol>
<li><b>Submit.</b> A team calls Maple's RPC API with an input file (CSV or Parquet) and a prompt. Callers range from product-enrichment pipelines to ML training workflows. <i>Why this interface:</i> a table in, a table out is something every data team already works with, so no one needs to learn a provider's batch format.</li>
<li><b>Split and store.</b> Maple, written in Python, uses PyArrow to cut large inputs into smaller Parquet batch files on S3. <i>Why not a database:</i> the post says S3 is cheaper and handles large datasets; Parquet compresses (up to 25x smaller than CSV) and lets Maple jump to any part of a file instead of reading it from the start.</li>
<li><b>Encode.</b> Each batch is converted into the provider's batch input format, respecting the provider's maximum file size. The post notes that this cap can mean fewer prompts per batch when prompts are large. The code below shows the arithmetic.</li>
<li><b>Send through the AI Gateway.</b> Maple does not call providers directly. It goes through Instacart's AI Gateway, an internal service that gives one interface to several LLM providers (the platform layer of lesson 13 and AI Module 7, lesson 2). The gateway reports usage and spend per job and per team to a cost tracker (AI Module 7, lesson 3).</li>
<li><b>Wait.</b> Maple uploads each file and polls until the provider finishes. Providers promise results within 24 hours; in Instacart's sample most batches came back in under 12.</li>
<li><b>Retry by failure type.</b> Failed tasks are sorted by reason and retried in new batches with different rules (table below).</li>
<li><b>Merge.</b> Results are downloaded to S3, matched back to their input rows, written as per-batch Parquet files and combined into one output file that mirrors the input.</li>
</ol>
<h4>The retry rules</h4>
<div class="tbl"><table><thead><tr><th>Failure</th><th>Cause</th><th>Default policy</th><th>Why</th></tr></thead><tbody>
<tr><td>Expired</td><td>provider did not return a result within 24 hours</td><td>retry indefinitely, in a new batch</td><td>the prompt was fine; the provider was slow</td></tr>
<tr><td>Rate limited</td><td>provider token limit reached</td><td>retry indefinitely</td><td>temporary; it will succeed later</td></tr>
<tr><td>Refused</td><td>bad parameters, or the prompt or image was filtered</td><td>at most 2 retries</td><td>the same input will probably be refused again</td></tr>
<tr><td>Invalid image</td><td>image URL missing or unavailable</td><td>optional retry; Maple checks the image exists first</td><td>checking every image on the first pass would add significant overhead to large batches</td></tr>
</tbody></table></div>
<p>This is the error-handling idea from AI Module 2, lesson 7 applied at file scale: decide per error whether retrying can help, and never retry blindly.</p>
<h4>What made it scale</h4>
<p>As inputs grew, Maple hit storage, memory and processing limits. Three changes took it to 10M+ prompt jobs: task data moved from a database to Parquet files on S3; files are processed as streams instead of loaded whole into memory; and Python's built-in <code>json</code> library was replaced with <code>orjson</code>, which is faster and uses less memory. Temporal makes each job durable: if a network error, a provider failure or a bug stops a job halfway, it resumes from where it stopped, so finished batches are neither lost nor paid for twice.</p>
<h4>Batch planning and retries on sample numbers</h4>
<p>The code below plans batches under the post's two caps and runs the retry policy on a sample job of 200 prompts with planted failures (made-up data; no provider is called). Its real output:</p>
<div class="worked">1M short text prompts (~1 KB)                    -&gt; 50,000 prompts/batch, 20 batches<br>1M long prompts (~8 KB, e.g. full product pages) -&gt; 26,214 prompts/batch, 39 batches<br>round 1: sent 200, ok so far 155, to retry  45, gave up 0<br>round 2: sent  45, ok so far 186, to retry   6, gave up 8<br>round 3: sent   6, ok so far 186, to retry   0, gave up 14<br>completed 186 of 200 | gave up: ['invalid_image', 'refused'] 14</div>
<p>Two things to read off it. With 8 KB prompts the 200MB cap binds before the 50,000-prompt cap, so the same million prompts need 39 batches, not 20. And the transient failures (expired, rate limited) all succeed by round 2, while refusals stop after their two retries instead of burning money forever.</p>
<h4>Each component and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Maple component</th><th>Technique</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Provider batch API, 24-hour window, 50% discount</td><td>batch processing and rate limits</td><td>AI Module 2, lesson 11</td></tr>
<tr><td>Retry rules per failure type, backoff</td><td>errors, retries and fallbacks</td><td>AI Module 2, lesson 7</td></tr>
<tr><td>AI Gateway in front of providers</td><td>the LLM gateway</td><td>AI Module 7, lesson 2; AI Module 10, lesson 13</td></tr>
<tr><td>Cost tracker per job and team</td><td>measuring cost</td><td>AI Module 7, lesson 3</td></tr>
<tr><td>Prompts with product images</td><td>images as input</td><td>AI Module 2, lesson 10</td></tr>
<tr><td>Temporal durable jobs</td><td>resuming long work from a checkpoint</td><td>AI Module 10, lesson 10</td></tr>
</tbody></table></div>`,
  code: [
    { t: "Batch planning under 50,000 prompts / 200MB caps and a per-failure retry policy, on sample data (plain Python, no provider calls)", lang: "Python", src: "# Maple-style batch planning and retry policy, plain Python on sample data (no provider calls).\n# Limits from Instacart's post: 50,000 prompts or 200MB per provider batch.\nimport math, random\n\nMAX_PROMPTS, MAX_BYTES = 50_000, 200 * 1024 * 1024\n\ndef plan_batches(n_prompts, bytes_per_prompt):\n    per_batch = min(MAX_PROMPTS, MAX_BYTES // bytes_per_prompt)   # whichever cap binds first\n    return per_batch, math.ceil(n_prompts / per_batch)\n\nfor label, n, size in [(\"1M short text prompts (~1 KB)\", 1_000_000, 1_000),\n                       (\"1M long prompts (~8 KB, e.g. full product pages)\", 1_000_000, 8_000)]:\n    per, k = plan_batches(n, size)\n    print(f\"{label:48s} -> {per:>6,} prompts/batch, {k} batches\")\n\n# Retry policy per failure type, as the post describes the defaults\nPOLICY = {\"expired\": math.inf, \"rate_limited\": math.inf, \"refused\": 2, \"invalid_image\": 1}\n\ndef run(tasks, outcome, max_rounds=10):\n    attempts = {t: 0 for t in tasks}\n    pending, done, gave_up = list(tasks), [], []\n    for rnd in range(1, max_rounds + 1):\n        if not pending:\n            break\n        retry = []\n        for t in pending:\n            attempts[t] += 1\n            result = outcome(t, attempts[t])\n            if result == \"ok\":\n                done.append(t)\n            elif attempts[t] - 1 < POLICY[result]:\n                retry.append(t)          # goes into a NEW batch next round\n            else:\n                gave_up.append((t, result))\n        print(f\"round {rnd}: sent {len(pending):>3}, ok so far {len(done):>3}, to retry {len(retry):>3}, gave up {len(gave_up)}\")\n        pending = retry\n    return done, gave_up\n\nrandom.seed(7)\nkinds = {}\nfor i in range(200):                      # sample job: 200 prompts with planted failure types\n    r = random.random()\n    kinds[i] = \"expired\" if r < 0.05 else \"rate_limited\" if r < 0.12 else \"refused\" if r < 0.15 else \"invalid_image\" if r < 0.17 else \"fine\"\n\ndef outcome(t, attempt):\n    k = kinds[t]\n    if k == \"fine\": return \"ok\"\n    if k in (\"expired\", \"rate_limited\"): return \"ok\" if attempt >= 2 else k   # transient: clears on retry\n    if k == \"refused\": return \"refused\"                                     # same answer every time\n    return \"invalid_image\"                                                  # pre-check finds the image missing\n\ndone, gave_up = run(list(kinds), outcome)\nprint(\"completed\", len(done), \"of\", len(kinds), \"| gave up:\", sorted({r for _, r in gave_up}), len(gave_up))" }
  ],
  deep: `<h4>What changed as it grew</h4>
<div class="tbl"><table><thead><tr><th>Problem the post reports</th><th>Change</th></tr></thead><tbody>
<tr><td>Real-time calls rate-limited, teams throttling themselves</td><td>Move bulk work to provider batch APIs</td></tr>
<tr><td>Each team writing its own batch code</td><td>One shared service with a file-in, file-out interface</td></tr>
<tr><td>Database storage slow and costly for large jobs</td><td>Task data in Parquet files on S3</td></tr>
<tr><td>Memory limits on large files</td><td>Stream processing; <code>orjson</code> in place of <code>json</code></td></tr>
<tr><td>Jobs dying halfway and losing work</td><td>Temporal durable execution, resume where stopped</td></tr>
<tr><td>Some providers have no batch API</td><td>Same interface over parallel real-time calls with backoff; switch to batch later without users noticing</td></tr>
<tr><td>Ops teams iterating on small jobs waited too long</td><td>Real-time mode finishes small batches faster</td></tr>
</tbody></table></div>
<h4>Trade-offs</h4>
<ul>
<li><b>Latency for cost.</b> Batch results can take up to 24 hours (a few of Instacart's batches took almost that long). That is fine for catalog enrichment and fatal for anything a user waits on. Real-time mode exists for small, urgent jobs and costs more.</li>
<li><b>Infinite retries need a ceiling somewhere.</b> Retrying expired and rate-limited tasks forever guarantees completeness, but if a provider has a long outage or a prompt keeps expiring, the job never ends. The post gives the defaults; it does not say whether there is a job-level time or spend limit.</li>
<li><b>Cheap checks later, not sooner.</b> Skipping image checks on the first pass saves time on millions of rows, at the cost of a second round for the few bad URLs. The opposite choice (check everything first) is right only when bad inputs are common.</li>
<li><b>Throughput varies with content.</b> Image-heavy prompts are slower; you cannot promise a team a finish time from row count alone.</li>
<li><b>A shared platform needs owners.</b> One service for every team means one team on call for everyone's bulk jobs, and the cost tracker becomes how budget conversations happen.</li>
</ul>
<h4>What the post does not say</h4>
<ul>
<li>Which LLM providers and models are used, and which teams use which.</li>
<li>Output quality: how teams check the answers (for example sampling rows for human review, or an LLM judge). Maple guarantees every row gets an answer, not that the answer is right.</li>
<li>How structured outputs are enforced (JSON schemas, parsing failures) when answers are merged back into columns.</li>
<li>Total volume (prompts per month), total spend, or how the reported drop in annual process cost splits between the batch discount and removing manual work.</li>
<li>Whether there is a job-level spend cap or alerting for runaway retries.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>A command-line tool that takes <code>input.csv</code>, a prompt template with <code>{column}</code> placeholders, and a model name.</li>
<li>Split rows into batch files under both caps (prompt count and bytes), write them as JSONL in your provider's batch format, each line with a <code>custom_id</code> equal to the row number.</li>
<li>Submit, poll, download. Keep a small state file (or SQLite) per job recording each batch's status, so a rerun skips finished batches: a poor man's Temporal.</li>
<li>Classify failures and apply the retry table above; write gave-up rows to a separate file with the reason.</li>
<li>Join answers back on <code>custom_id</code>, parse them against a JSON schema (AI Module 2, lesson 5), and write <code>output.csv</code>. Log tokens and cost per job.</li>
<li>Before running a million rows, run 200 in real-time mode and read 50 answers yourself: the platform makes bad prompts cheap to run at scale, not right.</li>
</ol>`,
  prod: `<ul>
<li><b>Split your LLM work into "someone is waiting" and "nobody is waiting".</b> The second kind belongs on a batch API at about half the price, and it is often the larger share of tokens.</li>
<li><b>Make the interface boring.</b> A file and a prompt in, the same file with an answer column out. Teams adopt what fits their existing pipelines.</li>
<li><b>Retry by reason.</b> Transient failures retry; refusals and bad inputs stop quickly; checks that are expensive run only on the retry path.</li>
<li><b>Make long jobs resumable.</b> A 10-million-row job will hit a failure somewhere. Durable execution (Temporal, or a state table) means you pay for each batch once.</li>
<li><b>Route bulk traffic through the gateway too.</b> Cost per job and team only exists if every call, batch or not, goes through one place.</li>
<li><b>Source-to-pay mapping.</b> Classifying a year of spend lines into a category taxonomy, extracting payment terms from thousands of supplier contracts, normalising supplier names across ERPs, or checking catalog items for missing units: all are "same prompt, many rows, nobody waiting". A Maple-style tool lets procurement analysts run them on a spreadsheet export, with cost charged to the right team and a sample reviewed before the full run.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "Instacart's Maple is a shared service for running one prompt over millions of rows, for things like fixing catalog data, tagging perishable items and helping train search ranking. Real-time APIs were rate-limited and every team was writing its own batch scripts, and provider batch APIs, while about half the price, cap each batch at 50,000 prompts or 200 megabytes, so a million-row job is at least 20 batches to encode, upload, poll, download and retry. Maple takes a CSV or Parquet file and a prompt, splits it into Parquet batches on S3, sends them through Instacart's AI Gateway so cost is tracked per job and team, retries by failure type, expired and rate-limited forever, refusals at most twice, and merges the answers back into one file. Temporal makes jobs resumable. On about 580 batches they saw 2.6 tasks per second on average and most batches finished in under 12 hours. It scales to 10-million-prompt jobs and saves up to 50% against real-time calls. What I would add is quality control, because the post covers completion and cost, not whether the answers are right."</div>
<p><b>Next:</b> Maple is infrastructure for running LLMs on data. Lesson 20 turns to operations: Meta's system that ranks which code change most likely caused an incident, with a fine-tuned Llama model and a backtest that reports how often the culprit lands in the top five.</p>`,
  quiz: [
    { q: "A provider's batch API caps each batch at 50,000 prompts or 200MB. Your 1M prompts average 8 KB each. Which cap decides the batch count?", o: ["The 50,000-prompt cap, so 20 batches", "The 200MB cap, so about 26,000 prompts per batch and 39 batches", "Neither; batches are unlimited", "The 24-hour window"], a: 1, why: "200MB divided by 8 KB is about 26,000 prompts, below the 50,000 cap, so the byte limit binds. The post notes the size cap can reduce prompt counts for large prompts." },
    { q: "Why does Maple retry refused tasks at most twice, while it retries rate-limited tasks indefinitely?", o: ["Refusals are cheaper", "A refusal (bad parameters or filtered content) will probably happen again, while rate limiting is temporary", "Rate-limited tasks have higher priority", "The provider forbids more retries"], a: 1, why: "The policy depends on whether retrying can help: transient failures clear later; refusals usually repeat." },
    { q: "What does Temporal do in Maple?", o: ["Schedules jobs at night", "Durable execution: a job that fails partway resumes where it stopped, without losing finished work or paying for it twice", "Compresses Parquet files", "Chooses the LLM provider"], a: 1, why: "The post uses Temporal so long-running jobs survive exceptions, provider failures and bugs and continue from where they left off." },
    { q: "Which figure does the post give for batch speed?", o: ["2.6 tasks per second on average over about 580 batches, most completing in under 12 hours", "1,000 tasks per second", "Every batch under one hour", "No speed figures"], a: 0, why: "It reports an average of 2.6 tasks per second (most batches between 1 and 4) and most batches finishing in under 12 hours, against a 24-hour provider promise." },
    { q: "What important property does Maple not guarantee, according to the post?", o: ["That every row gets processed", "That the model's answers are correct; the post describes completion, retries and cost, not output quality checks", "That cost is tracked per team", "That jobs resume after failures"], a: 1, why: "Completeness, retries and cost tracking are covered; quality evaluation of outputs is not described." }
  ]
},
{
  t: "Meta: AI-assisted incident response (root-cause ranking)",
  zero: `<p>Something breaks on a Meta web product. An investigation is opened, and at that moment the responder knows very little: a title and the impact someone observed. Meanwhile thousands of code changes have landed recently in the web monorepo (one repository shared by many teams), and any one of them could be the cause. The first hour goes on building context: what broke, which systems are involved, which changes touched them.</p>
<p>Meta's engineering blog (June 2024, "Leveraging AI for efficient incident response", Diana Hsu, Michael Neu, Mohamed Farrag and Rahul Kindi) describes a system that, at the moment an investigation opens, suggests the five code changes most likely to be the root cause. It extends Meta's existing investigation tooling (the post names Hawkeye, used for debugging machine-learning workflows).</p>
<div class="tbl"><table><thead><tr><th>Figure from the post</th><th>What it measures</th></tr></thead><tbody>
<tr><td><b>42%</b></td><td>share of historical investigations (web monorepo) where the real root cause was in the system's <b>top five</b> suggestions, using only what was known when the investigation was created. A backtest, not a live measurement, and top-5, not top-1</td></tr>
<tr><td>thousands → a few hundred → 5</td><td>candidate changes after the heuristic retriever, then after the LLM ranker</td></tr>
<tr><td>at most <b>20</b> changes per prompt</td><td>how many candidates the ranker model sees at once</td></tr>
<tr><td>about <b>5,000</b> examples, each with <b>2–20</b> changes</td><td>the root-cause-analysis fine-tuning dataset</td></tr>
<tr><td>Llama 2, <b>7B</b> parameters</td><td>the model they fine-tuned; the post calls this fine-tuning the biggest lever behind the 42%</td></tr>
</tbody></table></div>
<p>Why it is hard: the right answer is one change among thousands, the starting information is thin, and the candidate list will not fit in a small model's context window. A wrong suggestion is also worse than none, because it can send a responder down the wrong path during an outage.</p>
<p>This lesson follows an investigation through the two-stage funnel (cheap heuristics, then an LLM ranker that works by "election"), the three-stage fine-tune that made a 7B model good at it, and the guardrails that keep low-confidence guesses away from responders. It also runs the election algorithm on sample data.</p>
<div class="callout key">The big lesson: this is the retrieve-then-rerank pattern from RAG applied to code changes. Cheap rules shrink thousands of candidates to hundreds; a small, specially fine-tuned model ranks them in groups that fit its context; and the result is shown only when the model is confident.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 470" role="img" aria-label="Meta root-cause ranking: investigation opens, thousands of changes, heuristic retriever to a few hundred, LLM election in groups of 20 to a top 5, fine-tuned Llama 2 7B training pipeline, confidence gate, and 42% top-5 backtest result">
<g data-s="1"><use href="#i-doc" x="16" y="44" width="44" height="44" class="ico"/><text class="t-l" x="10" y="122">Investigation</text><text class="t-n" x="10" y="142">title, impact</text></g>
<g data-s="2"><path class="ar" d="M66 66 L146 66"/><use href="#i-stack" x="150" y="44" width="44" height="44" class="ico"/><text class="t-l" x="172" y="122" text-anchor="middle">Changes</text><text class="t-n" x="172" y="142" text-anchor="middle">thousands</text></g>
<g data-s="3"><path class="ar" d="M200 66 L248 66"/><path class="n-ai" d="M290 40 L330 66 L290 92 L250 66 Z"/><use href="#i-search" x="277" y="53" width="26" height="26" class="ico-ai"/><text class="t-l" x="290" y="122" text-anchor="middle">Retriever</text><text class="t-s" x="290" y="142" text-anchor="middle">ownership · code graph</text><text class="t-n" x="290" y="160" text-anchor="middle">→ few hundred</text></g>
<g data-s="4"><path class="ar" d="M330 66 L396 66"/><rect class="n-ai" x="400" y="40" width="190" height="56" rx="10"/><use href="#i-llm" x="408" y="51" width="32" height="32" class="ico-ai"/><text class="t-l" x="448" y="64">Election</text><text class="t-s" x="448" y="84">≤20 per prompt → top 5</text><path class="ar-d" d="M570 40 C570 24 430 24 430 38"/><text class="t-n" x="455" y="14">repeat until 5 left</text><path class="ar" d="M590 66 L626 66"/><rect class="n-ok" x="630" y="40" width="80" height="56" rx="10"/><text class="t-l" x="670" y="74" text-anchor="middle">Top 5</text></g>
<g data-s="5"><rect class="n" x="10" y="300" width="110" height="52" rx="10"/><text class="t-l" x="65" y="322" text-anchor="middle">Llama 2</text><text class="t-s" x="65" y="340" text-anchor="middle">7B base</text><path class="ar" d="M120 326 L146 326"/><rect class="n" x="150" y="300" width="140" height="52" rx="10"/><text class="t-l" x="220" y="322" text-anchor="middle">Pre-train</text><text class="t-s" x="220" y="340" text-anchor="middle">wikis, Q&amp;A, code</text><path class="ar" d="M290 326 L316 326"/><rect class="n-ai" x="320" y="300" width="170" height="52" rx="10"/><text class="t-l" x="405" y="322" text-anchor="middle">SFT</text><text class="t-s" x="405" y="340" text-anchor="middle">+ ~5,000 RCA cases</text><text class="t-n" x="320" y="372">2–20 changes per case</text></g>
<g data-s="6"><path class="ar" d="M490 326 L516 326"/><rect class="n" x="520" y="300" width="190" height="52" rx="10"/><text class="t-l" x="615" y="322" text-anchor="middle">Logprob lists</text><text class="t-s" x="615" y="340" text-anchor="middle">ranked examples, SFT again</text><path class="ar-d" d="M600 300 L600 262 L470 262 L470 100"/><text class="t-n" x="478" y="250">fine-tuned ranker</text></g>
<g data-s="7"><path class="ar" d="M670 96 L670 146"/><path class="n-warn" d="M670 150 L700 176 L670 202 L640 176 Z"/><text class="t-b" x="670" y="181" text-anchor="middle">sure?</text><path class="ar" d="M640 176 L594 176"/><use href="#i-person" x="548" y="154" width="44" height="44" class="ico-fde"/><text class="t-b" x="570" y="216" text-anchor="middle">Responder</text><path class="ar-w" d="M686 202 L686 236"/><text class="t-s" x="704" y="252" text-anchor="end">low: hidden</text></g>
<g data-s="8"><rect class="n-ok" x="10" y="396" width="700" height="64" rx="10"/><use href="#i-check" x="22" y="410" width="34" height="34" class="ico-ok"/><text class="t-l" x="66" y="422">Backtest: root cause in top 5 for 42%</text><text class="t-s" x="66" y="444">past web-monorepo investigations, using only what was known when each was opened</text></g>
</svg>`,
    steps: [
      "An investigation opens. At this point the responder has little more than its title and the observed impact.",
      "Any of thousands of recent changes in Meta's web monorepo could be the cause.",
      "A heuristic retriever, using signals such as code and directory ownership and the runtime code graph of the affected systems, cuts thousands of changes to a few hundred. The post says this loses little accuracy but gives no recall figure.",
      "The LLM ranker works by election: each prompt holds at most 20 changes and the model picks its top five; the winners are pooled and the vote repeats until five candidates remain.",
      "The ranker is Llama 2 with 7B parameters, first given continued pre-training on approved internal wikis, Q&A and code, then supervised fine-tuning that mixes Llama 2's original instruction data with internal data and about 5,000 root-cause examples, each with 2–20 candidate changes and the known culprit.",
      "To teach ranked output, the model scores each candidate separately by log probability; those orderings become new examples whose answer is a ranked list with the true culprit first, and fine-tuning runs again. This fine-tuning, the post says, was the biggest lever.",
      "Before a responder sees anything, a confidence check hides low-confidence answers: fewer investigations get a suggestion, but the ones that do are more often right. Results are designed so responders can reproduce and verify them.",
      "Backtested on historical web-monorepo investigations, using only the information available when each was opened, the real root cause was in the top five for 42% of them."
    ],
    cap: "Meta's root-cause ranker as described in its June 2024 post: heuristics shrink thousands of changes to hundreds, a fine-tuned Llama 2 7B ranks them by election down to five, and only confident answers reach responders."
  },
  how: `<h4>An investigation, in the order data flows</h4>
<ol>
<li><b>Start with what is known at creation.</b> The input is the investigation's title and observed impact. The team deliberately designed and trained for this low-information moment, because that is when a suggestion saves the most time.</li>
<li><b>Heuristic retriever.</b> Rules narrow thousands of recent changes to a few hundred, using signals such as who owns the code and directories involved, and which code actually runs in the affected systems (the runtime code graph). <i>Why rules first:</i> they are cheap, fast and explainable, and they turn an impossible ranking problem into one a model can handle. It is the same job the first-stage retriever does in RAG (AI Module 4, lesson 9).</li>
<li><b>LLM ranker by election.</b> The few hundred candidates are split into prompts of at most 20 changes. For each, the model names its top five. The winners from all prompts are pooled and the process repeats until five remain. <i>Why election:</i> the team tried several ranking algorithms and prompting setups and found this one best, because it respects the context window while still letting the model compare changes side by side. One prompt with hundreds of diffs would not fit; scoring each change alone would lose the comparison.</li>
<li><b>Confidence gate.</b> Low-confidence answers are detected and not shown to responders. The post describes this as giving up reach for precision.</li>
<li><b>Explainable output.</b> Employee-facing features are built around closed feedback loops and explainability, so a responder can reproduce the result and check it independently instead of taking the model's word.</li>
</ol>
<h4>How the 7B model was trained</h4>
<div class="tbl"><table><thead><tr><th>Stage</th><th>Data</th><th>What it teaches</th></tr></thead><tbody>
<tr><td>Continued pre-training (CPT)</td><td>limited, approved internal wikis, Q&amp;A and code</td><td>Meta's own vocabulary, systems and code (AI Module 9, lesson 3)</td></tr>
<tr><td>Supervised fine-tuning (SFT)</td><td>Llama 2's original SFT data, more internal context, and about 5,000 root-cause examples: 2–20 candidate changes from the retriever, the known root cause, and the investigation's title and impact</td><td>to follow root-cause-analysis instructions; mixing in the original data guards against forgetting general skills (AI Module 9, lesson 7)</td></tr>
<tr><td>Logprob ranking, then SFT again</td><td>for each candidate change, the model's log probability under the same prompt format gives a relevance order; new examples ask for a ranked list with the real culprit first</td><td>to output an ordered list of likely culprits, which the election step needs</td></tr>
</tbody></table></div>
<p>A log probability is the model's own score for how likely an output is (AI Module 3, lesson 6). Here it is used to build training data: the model's scores give an ordering, the known answer is put first, and the result becomes a target the model is fine-tuned to produce directly.</p>
<h4>The election algorithm on sample data</h4>
<p>The code below runs the election shape on 300 sample changes (made up for this lesson). A noisy scoring function stands in for the fine-tuned model, so no model runs. It then repeats the whole thing on 200 sample "investigations" and counts how often the planted culprit ends up in the final five. Its real output:</p>
<div class="worked">round 1: 15 prompts -&gt;  75 candidates left<br>round 2:  4 prompts -&gt;  20 candidates left<br>round 3:  1 prompts -&gt;   5 candidates left<br>LLM calls: 20 | final top 5: ['D0137', 'D0214', 'D0285', 'D0209', 'D0060'] | root cause in top 5: True<br>sample backtest: culprit in top 5 for 78/200 = 39% of sample investigations</div>
<p>Read the first three lines: 300 candidates need 20 model calls in three rounds, each call seeing at most 20 changes. The 39% is a property of the made-up noise level, not a comparison with Meta's 42%; what carries over is the method, a backtest that counts top-5 hits on cases with known answers.</p>
<h4>Each component and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Component</th><th>Technique</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Heuristic retriever, then LLM ranker</td><td>retrieve, then rerank</td><td>AI Module 4, lesson 9</td></tr>
<tr><td>Groups of at most 20 per prompt</td><td>working within the context window</td><td>AI Module 1, lesson 4</td></tr>
<tr><td>Continued pre-training on internal text</td><td>domain adaptation before SFT</td><td>AI Module 9, lesson 3</td></tr>
<tr><td>SFT mixed with original data</td><td>avoiding catastrophic forgetting</td><td>AI Module 9, lesson 7</td></tr>
<tr><td>Logprobs to build ranked examples</td><td>logits and probabilities; synthetic training data</td><td>AI Module 3, lesson 6; AI Module 9, lesson 11</td></tr>
<tr><td>Confidence threshold</td><td>abstaining when unsure</td><td>AI Module 1, lesson 6</td></tr>
<tr><td>Backtest on historical cases</td><td>building a test set from history; retrieval metrics (recall@k)</td><td>AI Module 5, lessons 2 and 4</td></tr>
</tbody></table></div>`,
  code: [
    { t: "Ranking by election on sample changes, with a top-5 backtest (plain Python; a noisy score stands in for the model)", lang: "Python", src: "# Ranking by \"election\", the shape Meta describes: prompts of at most 20 changes, keep the top 5\n# of each, repeat until 5 remain. Sample data; a noisy score function stands in for the\n# fine-tuned Llama ranker (no model runs here).\nimport random\n\nPER_PROMPT, KEEP = 20, 5\n\ndef fake_llm_top5(changes, relevance, rng):\n    # The \"model\" sees one group and returns its 5 best guesses; noise models its mistakes.\n    noisy = {c: relevance[c] + rng.gauss(0, 0.15) for c in changes}\n    return sorted(changes, key=lambda c: -noisy[c])[:KEEP]\n\ndef election(candidates, relevance, rng, verbose=False):\n    rnd, calls = 0, 0\n    while len(candidates) > KEEP:\n        rnd += 1\n        rng.shuffle(candidates)                                   # mix groups each round\n        groups = [candidates[i:i + PER_PROMPT] for i in range(0, len(candidates), PER_PROMPT)]\n        candidates = [c for g in groups for c in fake_llm_top5(g, relevance, rng)]\n        calls += len(groups)\n        if verbose:\n            print(f\"round {rnd}: {len(groups):>2} prompts -> {len(candidates):>3} candidates left\")\n    return candidates, calls\n\nrng = random.Random(42)\nchanges = [f\"D{i:04d}\" for i in range(300)]          # ~300 changes left after the heuristic retriever\nrelevance = {c: rng.random() * 0.6 for c in changes}  # most changes are unrelated\nroot_cause = \"D0137\"\nrelevance[root_cause] = 0.9                           # the real culprit looks most related\n\ntop5, calls = election(changes[:], relevance, rng, verbose=True)\nprint(\"LLM calls:\", calls, \"| final top 5:\", top5, \"| root cause in top 5:\", root_cause in top5)\n\n# Backtest-style measure over 200 sample \"investigations\": how often is the culprit in the top 5?\nhits = 0\nfor trial in range(200):\n    r = random.Random(trial)\n    rel = {c: r.random() * 0.6 for c in changes}\n    culprit = r.choice(changes)\n    rel[culprit] = r.uniform(0.4, 0.9)                # sometimes the culprit does not stand out\n    final, _ = election(changes[:], rel, r)\n    hits += culprit in final\nprint(f\"sample backtest: culprit in top 5 for {hits}/200 = {hits / 2:.0f}% of sample investigations\")" }
  ],
  deep: `<h4>Design choices and what they trade</h4>
<div class="tbl"><table><thead><tr><th>Choice</th><th>Why</th><th>Cost</th></tr></thead><tbody>
<tr><td>Rules before the model</td><td>cheap, fast, explainable narrowing from thousands to hundreds</td><td>if the culprit is filtered out here, no ranker can recover it; the post gives no recall figure for this stage</td></tr>
<tr><td>Election instead of one big prompt</td><td>fits the context window and still compares changes</td><td>several model calls per investigation; a strong candidate can lose in an unlucky group</td></tr>
<tr><td>Small 7B model, heavily fine-tuned</td><td>the post credits fine-tuning as the biggest lever; a small model is cheap to run many calls with</td><td>a training pipeline to maintain (CPT, SFT, ranked-list SFT) and data to curate</td></tr>
<tr><td>Train on start-of-investigation information only</td><td>matches the moment the tool is used</td><td>lower scores than if later evidence were included; the honest trade</td></tr>
<tr><td>Hide low-confidence answers</td><td>a wrong suggestion during an outage is costly</td><td>fewer investigations get any suggestion</td></tr>
</tbody></table></div>
<h4>Reading the 42% correctly</h4>
<ul>
<li><b>It is top-5, not top-1.</b> The responder still has to check up to five changes. That is very different from "the AI finds the cause 42% of the time".</li>
<li><b>It is a backtest.</b> Historical investigations with known root causes, replayed with only the information available at the start. It says nothing yet about how responders behave with the tool.</li>
<li><b>It covers the web monorepo.</b> Other codebases and incident types are not covered.</li>
<li><b>No baseline is given.</b> The post does not say how often a simple heuristic (for example, most recent change in the owning directory) gets the culprit in the top five, so the model's added value cannot be computed from the post.</li>
<li><b>Confidence gating interacts with it.</b> The post does not say whether 42% is measured before or after hiding low-confidence answers.</li>
</ul>
<h4>Risks the post names, and what it plans</h4>
<p>The authors say plainly that the system can suggest wrong root causes and mislead engineers; their answer is explainability, reproducible results and the confidence gate. They report that AI systems are already used internally for onboarding engineers to investigations and for root-cause isolation. Looking ahead, they want systems that run whole investigation workflows on their own and validate their own results, and AI that spots likely incidents before code is pushed.</p>
<h4>What the post does not say</h4>
<ul>
<li>The retriever's own recall (how often the culprit survives the first cut) and the exact heuristics and weights.</li>
<li>How the election's votes are aggregated across groups (counts, positions, ties) and how many rounds are typical.</li>
<li>How confidence is measured and where the threshold sits, and what share of investigations get a suggestion.</li>
<li>Latency, cost, and live usage numbers; any measured change in time to mitigate.</li>
<li>How many investigations were in the backtest.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Export 6 months of incidents from your tracker that have a confirmed causing change (a PR or deploy). That is your backtest set; the incident title and first alert text are the inputs.</li>
<li>Retriever: for each incident, take changes merged in the previous 48 hours that touch services named in the alert or owned by the paged team. Measure how often the culprit survives this cut before doing anything else.</li>
<li>Ranker: prompt a model with up to 20 change summaries (title, files, author team, merge time) plus the incident text, asking for the top 5 as JSON. Run the election until 5 remain.</li>
<li>Score top-1 and top-5 hit rates against a baseline of "most recent 5 changes". Only fine-tune (LoRA on a small model, AI Module 9, lesson 4) if prompting clearly plateaus and you have a few thousand labelled cases.</li>
<li>Add an abstain rule (for example, the model disagrees with itself across two shuffles) and report coverage alongside accuracy.</li>
</ol>`,
  prod: `<ul>
<li><b>Funnel, then rank.</b> Cheap rules for recall, an expensive model for precision. Measure each stage separately, starting with the first: the ranker can never fix what the retriever dropped.</li>
<li><b>Fit the problem to the context window.</b> Election-style grouping lets a small model compare candidates without seeing all of them at once. The same trick works for ranking suppliers, documents or log clusters.</li>
<li><b>Fine-tune when you own labelled history.</b> Meta had thousands of investigations with known culprits; that is what made a 7B model good enough. Without such data, start with prompting a larger model.</li>
<li><b>Report the metric the user experiences.</b> "Culprit in top 5" maps to how much a responder has to check. State top-k, backtest versus live, and coverage after the confidence gate.</li>
<li><b>Abstain rather than mislead.</b> In operations, a confident wrong answer costs more than no answer.</li>
<li><b>Source-to-pay mapping.</b> A three-way-match exception (PO, goods receipt and invoice disagree) has the same shape: many candidate causes (price change, partial delivery, wrong unit of measure, duplicate invoice), thin starting information, and a history of resolved exceptions with known causes. Rules shortlist the candidate causes, a model ranks them in groups, and the AP clerk sees the top few only when the model is confident.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "Meta built a system that, when an investigation opens, suggests the five code changes most likely to have caused it. The starting information is just a title and observed impact, and thousands of changes land in the web monorepo. First a heuristic retriever uses code ownership and the runtime code graph to get down to a few hundred. Then a fine-tuned Llama 2 7B ranks them by election: at most 20 changes per prompt, the model picks five, winners are pooled and it repeats until five remain, which keeps every call inside the context window. The model had continued pre-training on internal wikis and code, then fine-tuning on about 5,000 historical root-cause cases, then a second fine-tune on ranked lists built from its own log probabilities, and they call fine-tuning the biggest lever. Low-confidence answers are hidden. In a backtest using only information available at the start, the culprit was in the top five 42% of the time. I would be careful to say that is top-5 and offline, and I would want the retriever's recall and a simple baseline next to it."</div>
<p><b>Next:</b> Meta ranks candidate code changes with one fine-tuned model. Razorpay attacked the same on-call problem from the other side: an agent team that queries Kubernetes, logs, metrics and AWS in parallel and writes the root-cause analysis into Slack. Lesson 21 looks at Project Viveka, and at how carefully to read its rollout claims.</p>`,
  quiz: [
    { q: "What exactly does Meta's 42% measure?", o: ["Top-1 accuracy in live production", "Share of backtested historical investigations where the real root cause was among the top five suggestions, using only information available at creation", "Reduction in time to mitigate", "Share of investigations that got any suggestion"], a: 1, why: "It is a top-5 backtest on historical web-monorepo investigations, not a live or top-1 figure." },
    { q: "Why does the ranker use 'election' with at most 20 changes per prompt?", o: ["Llama 2 can only output five tokens", "It keeps each call within the context window while still letting the model compare changes side by side; winners are pooled and the vote repeats", "It is cheaper than a heuristic retriever", "It removes the need for fine-tuning"], a: 1, why: "The team found election the most effective way to accommodate context limits and still let the model reason across changes." },
    { q: "Which stage does the post call the biggest lever toward the 42%?", o: ["The heuristic retriever", "Fine-tuning Llama 2 7B on historical investigations with known root causes", "The confidence threshold", "Using a larger model"], a: 1, why: "The authors credit fine-tuning (continued pre-training, SFT with about 5,000 RCA examples, and ranked-list SFT) as the biggest lever." },
    { q: "How were log probabilities used in training?", o: ["To pick the learning rate", "The model scored each candidate change under the same prompt; those orderings built examples whose target is a ranked list with the true culprit first, and SFT was run again", "To filter toxic text", "To compress the model"], a: 1, why: "Logprob ranking created ranked-list training examples so the model learns to output ordered lists of likely culprits." },
    { q: "What does hiding low-confidence answers trade?", o: ["Cost for latency", "Reach for precision: fewer investigations get a suggestion, but shown suggestions are more reliable", "Accuracy for explainability", "Nothing; it is free"], a: 1, why: "The post describes sacrificing reach in favour of precision, because a wrong suggestion can mislead responders." }
  ]
},
{
  t: "Razorpay Viveka: incident-investigation agents",
  zero: `<p>It is 2 a.m. and an alert fires at Razorpay, an Indian payments company: the payment success rate has dropped below 50%. The on-call engineer opens the incident tool, then Grafana for metrics, then Coralogix for logs, then Kubernetes for pod health, then the list of recent deployments, and tries to line the signals up in their head. Razorpay's write-up says this phase alone took engineers <b>20–40 minutes</b> before they could start fixing anything, and that the quality depended on who was on call.</p>
<p>Razorpay's engineering team describes its answer in "Project Viveka: A Multi-Agent AI That Does Root Cause Analysis in Under 90 Seconds" (Anuj Gupta, Razorpay's DEV Community blog, December 2025). Viveka (Sanskrit for discernment) is a team of agents: a supervisor reads the alert, pulls the service's details and the matching runbook, sends specialist agents to check Kubernetes, AWS, logs and metrics at the same time, and posts a root-cause analysis with evidence into the alert's Slack thread.</p>
<p>The metric they target is <b>mean time to investigate (MTTI)</b>: the gap between knowing something is broken and knowing why. The figures the post gives:</p>
<div class="tbl"><table><thead><tr><th>Figure as the post states it</th><th>What it measures</th></tr></thead><tbody>
<tr><td>under 90 seconds; "approximately 90-second analyses for most alerts"</td><td>alert to finished root-cause analysis (no percentile or distribution given)</td></tr>
<tr><td>20–40 minutes</td><td>manual investigation time before Viveka</td></tr>
<tr><td>approximately <b>80%</b> lower</td><td>MTTI</td></tr>
<tr><td><b>50–60%</b> better</td><td>mean time to resolve (MTTR)</td></tr>
<tr><td>2–3 s, 1–2 s, 5–8 s</td><td>context retrieval, planning, and the per-agent timeout</td></tr>
</tbody></table></div>
<div class="callout warn"><b>Read the results carefully.</b> The post reports these as achieved improvements, but gives no accuracy figure (how often the stated root cause was right), no count of incidents, and no description of how MTTI was measured. An independent summary by ZenML of a second Razorpay write-up about the same system (on Razorpay's Medium-hosted engineering blog, which we could not open to verify) describes it as running in shadow mode, alongside engineers, with an accuracy target still to be met before full rollout. Treat the numbers as self-reported and the rollout status as unclear.</div>
<p>This lesson follows an alert through Viveka, runs a small version of its parallel investigation with timeouts, and sets it beside lesson 20: Meta ranks candidate code changes with a fine-tuned model; Razorpay gathers live evidence with tool-using agents.</p>
<div class="callout key">The big lesson: the agent does what a good on-call engineer does, in the same order, but in parallel and written down. The runbook becomes the plan, each check writes structured evidence, and the conclusion has to cite that evidence.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 480" role="img" aria-label="Viveka investigation flow: alert, LangGraph supervisor with two RAG stores, runbook plan, four specialist agents in parallel with timeouts, evidence memory, timeline and hypothesis scoring, RCA posted in Slack, feedback loop">
<g data-s="1"><use href="#i-doc" x="16" y="32" width="44" height="44" class="ico-warn"/><text class="t-l" x="10" y="98">Alert</text><text class="t-n" x="10" y="118">Zenduty</text><text class="t-n" x="10" y="136">manual:</text><text class="t-n" x="10" y="154">20–40 min</text></g>
<g data-s="2"><path class="ar" d="M66 54 L126 54"/><rect class="n-ai" x="130" y="26" width="170" height="56" rx="10"/><use href="#i-llm" x="138" y="38" width="32" height="32" class="ico-ai"/><text class="t-l" x="178" y="50">Supervisor</text><text class="t-s" x="178" y="70">LangGraph</text><path class="ar" d="M300 54 L326 54"/><rect class="n" x="330" y="26" width="180" height="56" rx="10"/><use href="#i-db" x="338" y="38" width="32" height="32" class="ico"/><text class="t-b" x="378" y="50">App info</text><text class="t-b" x="378" y="70">+ runbooks (RAG)</text><text class="t-n" x="330" y="100">2–3 s</text></g>
<g data-s="3"><path class="ar" d="M510 54 L536 54"/><rect class="n" x="540" y="26" width="170" height="56" rx="10"/><use href="#i-doc" x="548" y="38" width="32" height="32" class="ico"/><text class="t-l" x="588" y="50">Plan</text><text class="t-s" x="588" y="70">runbook → checks</text><text class="t-n" x="540" y="100">1–2 s</text></g>
<g data-s="4"><path class="ln" d="M625 82 L625 118 L195 118"/><path class="ar" d="M195 118 L195 146"/><path class="ar" d="M345 118 L345 146"/><path class="ar" d="M495 118 L495 146"/><path class="ar" d="M645 118 L645 146"/><rect class="n-ai" x="130" y="150" width="130" height="50" rx="10"/><text class="t-l" x="195" y="173" text-anchor="middle">Kubernetes</text><text class="t-s" x="195" y="191" text-anchor="middle">pods, rollouts</text><rect class="n-ai" x="280" y="150" width="130" height="50" rx="10"/><text class="t-l" x="345" y="173" text-anchor="middle">Coralogix</text><text class="t-s" x="345" y="191" text-anchor="middle">error logs</text><rect class="n-ai" x="430" y="150" width="130" height="50" rx="10"/><text class="t-l" x="495" y="173" text-anchor="middle">PromQL</text><text class="t-s" x="495" y="191" text-anchor="middle">metrics</text><rect class="n-ai" x="580" y="150" width="130" height="50" rx="10"/><text class="t-l" x="645" y="173" text-anchor="middle">AWS</text><text class="t-s" x="645" y="191" text-anchor="middle">LB, network</text><text class="t-n" x="10" y="196">parallel</text><text class="t-n" x="10" y="214">5–8 s each</text></g>
<g data-s="5"><path class="ar" d="M195 200 L195 236"/><path class="ar" d="M345 200 L300 236"/><path class="ar" d="M495 200 L370 236"/><path class="ar" d="M645 200 L380 244"/><rect class="n" x="130" y="240" width="250" height="56" rx="10"/><use href="#i-db" x="138" y="252" width="32" height="32" class="ico"/><text class="t-l" x="178" y="264">Memory</text><text class="t-s" x="178" y="284">input · output · note · confidence</text></g>
<g data-s="6"><path class="ar" d="M380 268 L426 268"/><rect class="n-ai" x="430" y="236" width="280" height="96" rx="10"/><text class="t-l" x="444" y="260">Timeline + hypotheses</text><text class="t-n" x="444" y="284">T deploy · T+2 errors · T+5 restarts</text><text class="t-s" x="444" y="306">score: evidence count, timing,</text><text class="t-s" x="444" y="322">past patterns</text></g>
<g data-s="7"><path class="ar" d="M570 332 L570 352 L280 352 L280 368"/><rect class="n-ok" x="130" y="372" width="300" height="92" rx="10"/><use href="#i-check" x="140" y="382" width="30" height="30" class="ico-ok"/><text class="t-l" x="178" y="402">RCA in Slack thread</text><text class="t-s" x="144" y="428">cause, confidence, cited evidence,</text><text class="t-s" x="144" y="448">next actions · ~90 s from alert</text></g>
<g data-s="8"><path class="ar-d" d="M130 418 L112 418 L112 12 L420 12 L420 22"/><text class="t-n" x="10" y="300">ratings</text><text class="t-n" x="10" y="318">update</text><text class="t-n" x="10" y="336">RAG +</text><text class="t-n" x="10" y="354">runbooks</text><rect class="n" x="450" y="372" width="260" height="92" rx="10"/><text class="t-b" x="464" y="396">Self-reported</text><text class="t-l" x="464" y="422">MTTI −80% · MTTR −50–60%</text><text class="t-s" x="464" y="448">no accuracy figure given</text></g>
</svg>`,
    steps: [
      "An alert fires through Zenduty, for example a payment success rate dropping below 50%. Before Viveka, engineers spent 20–40 minutes working out what was wrong.",
      "A supervisor agent built on LangGraph loads context from two retrieval stores: Application Info (the service's architecture, dependencies, owners, common failures) and Alert Runbooks (the diagnostic steps for this alert type). This takes 2–3 seconds.",
      "The supervisor turns the runbook into a prioritised list of checks (recent deployments, error logs, success-rate metrics, pod restarts, database connections) in 1–2 seconds.",
      "Specialist agents run the checks at the same time: Kubernetes, Coralogix logs, PromQL metrics (via Grafana and VictoriaMetrics) and AWS. Each has a 5–8 second timeout and gets only the context its check needs, so the slowest agent sets the time, not the sum.",
      "Each agent writes a structured evidence record to memory: what it checked, what it found, a one-line interpretation and a confidence level.",
      "The supervisor orders the evidence on a timeline (deploy at T, error spike at T+2 minutes, restarts at T+5) and scores candidate causes (bad deploy, infrastructure, downstream dependency) on evidence count, timing and past patterns.",
      "The root-cause analysis (cause, confidence, cited evidence, reasoning and recommended actions) is posted as a reply in the alert's Slack thread, about 90 seconds after the alert for most alerts.",
      "Teams rate the analysis in the thread, and the ratings are used to improve the retrieval stores and runbooks. The post reports MTTI down about 80% and MTTR 50–60% better, with no accuracy figure."
    ],
    cap: "Viveka as described in Razorpay's December 2025 post: runbook-driven plan, parallel specialist agents with timeouts, evidence memory, timeline-based hypothesis scoring, and an RCA posted into Slack."
  },
  how: `<h4>An alert, in the order data flows</h4>
<ol>
<li><b>Alert intake.</b> Zenduty routes the alert and coordinates the incident. Viveka starts from the alert's content.</li>
<li><b>Context retrieval (2–3 s).</b> The supervisor queries two retrieval stores (AI Module 4, lesson 2). <i>Application Info</i> holds each service's architecture, dependencies, owners and common failure modes. <i>Alert Runbooks</i> hold the diagnostic procedure for each alert type. <i>Why:</i> the post says this grounding stops generic answers and makes investigations follow proven procedures.</li>
<li><b>Planning (1–2 s).</b> The supervisor turns the runbook into a prioritised list of checks. This is plan-then-execute (AI Module 6, lesson 4), with the plan taken from a human-written runbook rather than invented by the model.</li>
<li><b>Parallel specialists (5–8 s timeout each).</b> The supervisor is built on LangGraph; the specialists each know one domain. The Kubernetes agent checks pod health, failed rollouts and resource limits; the AWS agent checks load balancers, networking and compute; the Coralogix agent looks for error spikes and exception patterns; a PromQL tool queries metrics through Grafana and VictoriaMetrics. They run at the same time, each with its own timeout, and each is given only the context its check needs (the Kubernetes agent gets pod names and namespace, not the whole architecture). <i>Why:</i> total time is set by the slowest check, and narrow context avoids token overflow (AI Module 6, lesson 15; AI Module 2, lesson 11).</li>
<li><b>Evidence memory.</b> Each finished check writes a record with four fields: what was checked, what was found, a one-line interpretation and a confidence level (AI Module 6, lesson 6). <i>Why:</i> the author argues that reasoning over stored facts, rather than asking the model to remember the whole investigation, cuts hallucinated conclusions. The post does not measure this.</li>
<li><b>Correlation and scoring.</b> The supervisor builds a timestamped timeline and generates candidate hypotheses (bad deployment, infrastructure problem, downstream dependency failure). Each is scored on how much evidence supports it, whether the timing fits (cause before effect), and historical patterns. The highest score becomes the primary explanation. No formula is given.</li>
<li><b>Output and feedback.</b> A readable RCA (root cause, confidence score, cited evidence, reasoning trail, recommended next actions) is posted as a threaded reply under the original alert in the team's Slack channel. Engineers rate it in the thread, and those ratings feed improvements to the knowledge stores and runbooks.</li>
</ol>
<h4>Why several agents instead of one</h4>
<p>The post gives five reasons, which map well onto AI Module 6, lesson 9: specialist agents handle their domain better than one generalist with a huge prompt; parallel checks bound latency; small, focused contexts avoid token limits; memory-based synthesis grounds the conclusion in evidence; and improving one agent (say, better log analysis) improves every investigation.</p>
<h4>A parallel investigation with timeouts, on sample data</h4>
<p>The code below runs five checks concurrently with Python's <code>asyncio</code>, each with an 8-second budget (time is scaled down, and the findings are made up for this lesson; no model or real system is called). The AWS check is planted to be slow. Each result is stored as an evidence record, put on a timeline, and used to score three hypotheses. Its real output:</p>
<div class="worked">parallel checks took ~8 s (sequential would be 27 s)<br>timeline:<br>  T+0 min  k8s rollout payments-api v2.14 deployed<br>  T+2 min  coralogix   NullPointerException spike<br>  T+2 min  promql      success rate 92% -&gt; 48%<br>  T+5 min  k8s pods    pods restarting in payments-api<br>  (no time)  aws         TIMED OUT<br>scores: {'bad_deploy': 4, 'infra': 0, 'downstream': 0} -&gt; primary hypothesis: bad_deploy</div>
<p>Two things to notice. The investigation took as long as its timeout, not the 27 seconds the checks would take one after another, and the slow AWS check did not block the answer; it is recorded as "timed out", which a good RCA should say out loud. And the scoring is simple and inspectable: three high-confidence pieces of evidence for a bad deploy, plus a bonus because the deploy comes first on the timeline.</p>
<h4>Each component and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Viveka component</th><th>Technique</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Application Info and Alert Runbooks stores</td><td>RAG over internal docs</td><td>AI Module 4, lesson 2</td></tr>
<tr><td>Runbook becomes a task list</td><td>plan-then-execute</td><td>AI Module 6, lesson 4</td></tr>
<tr><td>Supervisor plus specialist agents (LangGraph)</td><td>multi-agent systems, orchestrator–worker</td><td>AI Module 6, lessons 9 and 15</td></tr>
<tr><td>Kubernetes, AWS, Coralogix, PromQL tools</td><td>designing tools</td><td>AI Module 6, lesson 2</td></tr>
<tr><td>Parallel checks with per-agent timeouts</td><td>concurrency; timeouts</td><td>AI Module 2, lessons 7 and 11</td></tr>
<tr><td>Evidence records in memory</td><td>agent memory</td><td>AI Module 6, lesson 6</td></tr>
<tr><td>RCA with cited evidence and confidence</td><td>grounded answers with citations</td><td>AI Module 4, lesson 12</td></tr>
<tr><td>Slack ratings feeding runbooks</td><td>feedback and error analysis</td><td>AI Module 5, lesson 10</td></tr>
</tbody></table></div>`,
  code: [
    { t: "Parallel specialist checks with timeouts, an evidence timeline and hypothesis scoring, on sample data (plain Python asyncio; no model, no real systems)", lang: "Python", src: "# Viveka-style investigation skeleton: parallel specialist checks with per-agent timeouts,\n# structured evidence, a timeline, and hypothesis scoring. Sample data; time is scaled\n# (1 \"second\" = 0.01 s real) and no model or real system is called.\nimport asyncio, time\n\nSCALE = 0.01\nTIMEOUT = 8            # per-agent budget, the top of the post's 5-8 s range\n\nasync def agent(name, delay, finding):\n    await asyncio.sleep(delay * SCALE)       # pretend to query Kubernetes / logs / metrics / AWS\n    return finding\n\nCHECKS = [  # (agent task, simulated seconds, evidence it would write: what was found, at which minute, supports)\n    (\"k8s pods\",   4, {\"found\": \"pods restarting in payments-api\", \"t\": 5, \"supports\": \"bad_deploy\", \"conf\": \"high\"}),\n    (\"coralogix\",   6, {\"found\": \"NullPointerException spike\",       \"t\": 2, \"supports\": \"bad_deploy\", \"conf\": \"high\"}),\n    (\"promql\",      3, {\"found\": \"success rate 92% -> 48%\",          \"t\": 2, \"supports\": None,         \"conf\": \"high\"}),\n    (\"k8s rollout\", 2, {\"found\": \"payments-api v2.14 deployed\",      \"t\": 0, \"supports\": \"bad_deploy\", \"conf\": \"high\"}),\n    (\"aws\",        12, {\"found\": \"ALB healthy\",                      \"t\": 0, \"supports\": \"infra\",      \"conf\": \"low\"}),\n]\n\nasync def investigate():\n    start = time.perf_counter()\n    async def run(name, d, f):\n        try:\n            out = await asyncio.wait_for(agent(name, d, f), TIMEOUT * SCALE)\n            return {\"agent\": name, **out}\n        except asyncio.TimeoutError:\n            return {\"agent\": name, \"found\": \"TIMED OUT\", \"t\": None, \"supports\": None, \"conf\": \"none\"}\n    memory = await asyncio.gather(*(run(*c) for c in CHECKS))   # all checks at once\n    took = (time.perf_counter() - start) / SCALE\n    return memory, took\n\nmemory, took = asyncio.run(investigate())\nprint(f\"parallel checks took ~{took:.0f} s (sequential would be {sum(c[1] for c in CHECKS)} s)\")\nprint(\"timeline:\")\nfor e in sorted([e for e in memory if e[\"t\"] is not None], key=lambda e: e[\"t\"]):\n    print(f\"  T+{e['t']} min  {e['agent']:11s} {e['found']}\")\nfor e in memory:\n    if e[\"t\"] is None:\n        print(f\"  (no time)  {e['agent']:11s} {e['found']}\")\n\n# Score each hypothesis: evidence count + bonus if its evidence starts the timeline (cause before effect)\nscores = {}\nfor h in (\"bad_deploy\", \"infra\", \"downstream\"):\n    ev = [e for e in memory if e[\"supports\"] == h and e[\"conf\"] == \"high\"]\n    first = min((e[\"t\"] for e in ev), default=None)\n    scores[h] = len(ev) + (1 if first == 0 else 0)\nbest = max(scores, key=scores.get)\nprint(\"scores:\", scores, \"-> primary hypothesis:\", best)" }
  ],
  deep: `<h4>Viveka next to Meta's ranker (lesson 20)</h4>
<div class="tbl"><table><thead><tr><th></th><th>Meta (June 2024)</th><th>Razorpay Viveka (December 2025)</th></tr></thead><tbody>
<tr><td>Question answered</td><td>which code change caused this?</td><td>what is wrong, across infrastructure, logs, metrics and deploys?</td></tr>
<tr><td>Method</td><td>retrieve candidates, rank with a fine-tuned 7B model</td><td>runbook plan, parallel tool-using agents, evidence synthesis</td></tr>
<tr><td>Model</td><td>Llama 2 7B, fine-tuned in three stages</td><td>not named; LangGraph is the only framework named</td></tr>
<tr><td>Evaluation reported</td><td>backtest: culprit in top 5 for 42%</td><td>time metrics (MTTI, MTTR); no accuracy</td></tr>
<tr><td>Guardrail</td><td>hide low-confidence answers</td><td>confidence score and cited evidence in the RCA; human reads it</td></tr>
</tbody></table></div>
<p>The two are complementary. Meta's model answers a narrow question very cheaply from history; Viveka gathers fresh evidence from live systems. A mature on-call assistant would want both: a ranked list of suspect changes as one of the evidence sources.</p>
<h4>Trade-offs</h4>
<ul>
<li><b>Runbooks are the ceiling.</b> The plan comes from the runbook, so an alert type with a poor or missing runbook gets a poor investigation. That is also a strength: the behaviour is predictable and reviewable.</li>
<li><b>Timeouts hide evidence.</b> A 5–8 second budget keeps the answer fast, but a slow system is often the broken one. The RCA must report which checks timed out; the post does not say whether it does.</li>
<li><b>Confidence can be wrong in a convincing way.</b> A well-formatted RCA with citations invites trust. The post relies on human review in Slack and does not discuss cases where Viveka was wrong.</li>
<li><b>Feedback can pollute the knowledge base.</b> Ratings feed back into the stores and runbooks; without curation, a wrongly praised analysis becomes guidance for the next incident.</li>
<li><b>Read-only matters.</b> The agents investigate; they do not remediate. Keeping their credentials read-only is what makes running them on every alert safe (AI Module 8, lesson 4). The post does not describe permissions.</li>
</ul>
<h4>Checking the rollout claims</h4>
<ul>
<li><b>What the post says:</b> results are framed as improvements already achieved, and the system is described as posting analyses for most alerts.</li>
<li><b>What it does not give:</b> an accuracy rate, the number of incidents or alerts covered, the measurement period, how MTTI was measured before and after, or which services were in scope.</li>
<li><b>What another source says:</b> ZenML's summary of a separate Razorpay engineering-blog post (we could not open it to check) describes a shadow-mode period alongside human engineers, with an accuracy target to be met before full production rollout.</li>
<li><b>How to say it:</b> "Razorpay reports these improvements; the post gives no accuracy figure, and a second write-up describes a shadow-mode phase, so I treat the rollout as early."</li>
</ul>
<h4>What the post does not say</h4>
<ul>
<li>Which LLM or provider runs the supervisor and agents, and the cost per investigation.</li>
<li>Accuracy of the root cause, and how a "correct" RCA is judged.</li>
<li>How hypothesis scores are computed and how confidence is calibrated.</li>
<li>How memory is stored, how long evidence is kept, and how agents authenticate to production systems.</li>
<li>What happens when the supervisor or a store is unavailable, and how often checks time out.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Pick your three most frequent alert types and write a runbook for each as a short ordered checklist in a document store.</li>
<li>Write three read-only tools: recent deploys for a service, error-log count by message for the last 15 minutes, and one metric query. Give each a timeout and a structured result (checked, found, note, confidence).</li>
<li>A supervisor prompt that turns the runbook into tool calls, runs them concurrently (<code>asyncio.gather</code> with <code>wait_for</code>, as in the code above), and then writes an RCA that must cite evidence records by ID and list checks that timed out.</li>
<li>Post it as a thread reply with two buttons, correct and wrong. Store every RCA with its rating.</li>
<li>Run it in shadow mode for a month: compare each RCA with the root cause in the human post-mortem, and report accuracy and coverage before you call it production.</li>
</ol>`,
  prod: `<ul>
<li><b>Turn runbooks into plans.</b> Your best engineers' checklists are the cheapest source of agent reliability. The model executes and summarises; it does not invent the procedure.</li>
<li><b>Run checks in parallel with hard timeouts.</b> Latency is the slowest check, and a timeout is itself a finding to report.</li>
<li><b>Make evidence a data structure.</b> Records with what was checked, what was found and how confident, so the conclusion can cite them and reviewers can audit them.</li>
<li><b>Deliver where people already are.</b> A reply in the alert's Slack thread needs no new tool and collects feedback for free.</li>
<li><b>Measure accuracy before claiming impact.</b> Time saved means little if the RCA is wrong; compare against post-mortems in shadow mode and publish accuracy with coverage.</li>
<li><b>Source-to-pay mapping.</b> "Why did this supplier payment fail?" is the same pattern: a runbook (check bank details change, sanctions screening hit, approval stuck, ERP posting error, payment-file rejection), specialist tools over the ERP, the payment gateway and the approval workflow run in parallel, evidence records, and a summary posted to the AP team's channel. Like Viveka, it should investigate with read-only access and leave the fix to a human.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "Razorpay's Project Viveka automates the investigation part of on-call, which they say took engineers 20 to 40 minutes per alert. When an alert fires, a LangGraph supervisor pulls the service's details and the alert's runbook from two retrieval stores in 2 to 3 seconds, turns the runbook into a list of checks in 1 to 2 seconds, and sends specialist agents for Kubernetes, AWS, Coralogix logs and Prometheus metrics in parallel, each with a 5 to 8 second timeout and only the context it needs. Each writes a structured evidence record. The supervisor builds a timeline, scores hypotheses like a bad deploy or an infrastructure fault on evidence and timing, and posts a root-cause analysis with confidence, citations and next actions into the alert's Slack thread, in about 90 seconds. They report MTTI down about 80% and MTTR 50 to 60% better. I would add a caveat: the post has no accuracy figure, and another write-up describes a shadow-mode phase, so I would ask how often the stated root cause matched the post-mortem."</div>
<p><b>Next:</b> Viveka's agents only read production systems. Lesson 22 looks at agents that change things: Stripe's Minions, coding agents that carry a task end to end in one shot.</p>`,
  quiz: [
    { q: "What does Viveka use as the plan for an investigation?", o: ["A plan the LLM invents from scratch", "The alert's runbook, retrieved from a store and turned into a prioritised list of checks", "A fixed list of 20 checks for every alert", "The last engineer's notes"], a: 1, why: "The supervisor retrieves the matching Alert Runbook and converts it into a prioritised task list in 1–2 seconds." },
    { q: "Why do the specialist agents run in parallel with 5–8 second timeouts?", o: ["To reduce token cost", "So total investigation time is bounded by the slowest check rather than the sum of all checks", "Because LangGraph cannot run agents in sequence", "To avoid Slack rate limits"], a: 1, why: "The post says parallel execution means total time is set by the slowest agent, which is critical for the 90-second target." },
    { q: "What fields does each evidence record in memory contain, according to the post?", o: ["Only the final answer", "What was checked, what was found, a one-line interpretation and a confidence level", "The full raw logs", "The engineer's name and rating"], a: 1, why: "Structured evidence (input, output, note, confidence) lets the supervisor reason over facts and cite them." },
    { q: "Which of these does the Viveka post NOT report?", o: ["MTTI down about 80%", "MTTR improved 50–60%", "Manual investigation took 20–40 minutes", "How often the stated root cause was correct"], a: 3, why: "The post gives time metrics but no accuracy figure, number of incidents, or measurement method." },
    { q: "How does Viveka differ from Meta's root-cause ranker in lesson 20?", o: ["Viveka fine-tunes Llama 2", "Meta ranks candidate code changes with a fine-tuned model and reports a top-5 backtest; Viveka gathers live evidence with tool-using agents and reports time savings", "They are the same design", "Meta posts to Slack; Viveka does not"], a: 1, why: "Meta: retrieve-then-rank over code changes, 42% top-5 backtest. Viveka: runbook plan, parallel agents, evidence synthesis, MTTI/MTTR claims." }
  ]
},
{
  t: "Stripe Minions: one-shot, end-to-end coding agents",
  zero: `<p>An engineer at Stripe sees a flaky test, tags a bot in the Slack thread and goes back to what they were doing. Later there is a pull request: code written, linted, pushed through CI, formatted to Stripe's PR template, waiting for review. No human wrote a line of it. Stripe calls these unattended coding agents <b>minions</b>.</p>
<p>The source is a two-part series on Stripe's developer blog by Alistair Gray: <b>"Minions: Stripe's one-shot, end-to-end coding agents"</b> (Part 1, 9 February 2026, how engineers use them) and Part 2 (19 February 2026, how they are built). "One-shot" means the goal is to finish the task from a single instruction, with no back-and-forth; "end-to-end" means from the request all the way to a reviewable PR.</p>
<p>Why it was hard: Stripe's code is hundreds of millions of lines across a few large repositories, mostly Ruby (not Rails) with Sorbet types, which Part 1 calls a relatively uncommon stack, plus many homegrown libraries that LLMs have never seen. That code moves well over $1 trillion a year of payment volume, so mistakes are costly. And Part 1 names the real bottleneck: developer attention, not compute.</p>
<div class="tbl"><table><thead><tr><th>What</th><th>Number (as stated)</th><th>What it measures</th></tr></thead><tbody>
<tr><td>Merged minion PRs, Part 1</td><td>over 1,000 per week</td><td>PRs merged each week that are completely minion-produced: human-reviewed, no human-written code</td></tr>
<tr><td>Merged minion PRs, Part 2</td><td>over 1,300 per week</td><td>The same measure ten days later</td></tr>
<tr><td>Devbox start</td><td>10 seconds</td><td>Time to get a pre-warmed cloud dev machine with Stripe's code and services loaded</td></tr>
<tr><td>Local lint</td><td>under 5 seconds; well under a second for fixes</td><td>Lint on each push (Part 1); lint fixes on a push with a caching daemon (Part 2)</td></tr>
<tr><td>Test suite</td><td>over 3 million tests</td><td>Stripe's tests, which CI runs against minion branches</td></tr>
<tr><td>CI rounds</td><td>at most 2</td><td>Push-and-CI attempts before the branch goes back to a human</td></tr>
<tr><td>Toolshed</td><td>over 400 (Part 1), nearly 500 (Part 2)</td><td>MCP tools on Stripe's central internal MCP server</td></tr>
<tr><td>Parallel devboxes</td><td>about half a dozen</td><td>How many devboxes engineers often run at once, one per task</td></tr>
</tbody></table></div>
<div class="callout key"><b>The whole idea:</b> the model is the least special part. Minions work because Stripe already had fast, isolated dev machines, scoped rule files, a big internal tool server and quick lint and CI, all built for human engineers. The agent runs inside that, in a sandbox where mistakes cannot escape, with plain code deciding the steps that must always happen.</div>
<p>This lesson follows one task from a Slack message to a merged PR, shows a scripted run of the blueprint idea (deterministic steps around agent steps, with the two-round CI cap), and ends with how to build a small version.</p>`,
  fig: {
    svg: `<svg viewBox="0 0 720 440" role="img" aria-label="Stripe minion flow: an engineer tags the bot in Slack, MCP tools pre-hydrate linked context, a pre-warmed devbox starts in 10 seconds, a goose-based agent works with scoped rules and a small subset of nearly 500 Toolshed tools, a local lint loop runs, CI runs over 3 million tests with autofixes, failures go back to the agent for at most two rounds, and a PR goes to human review">
<g data-s="1"><use href="#i-person" x="24" y="44" width="44" height="44" class="ico"/><text class="t-l" x="46" y="110" text-anchor="middle">Engineer</text><text class="t-n" x="20" y="132">Slack thread + links</text><text class="t-n" x="20" y="150">also CLI, web, tickets</text></g>
<g data-s="2"><path class="ar" d="M76 66 L128 66"/><rect class="n" x="132" y="30" width="160" height="76" rx="10"/><use href="#i-gear" x="140" y="48" width="36" height="36" class="ico"/><text class="t-l" x="236" y="62" text-anchor="middle">Pre-hydrate</text><text class="t-n" x="236" y="86" text-anchor="middle">MCP on links</text></g>
<g data-s="3"><path class="ar" d="M296 68 L334 68"/><rect class="n" x="338" y="20" width="368" height="252" rx="12"/><text class="t-l" x="354" y="46">Devbox</text><text class="t-n" x="694" y="46" text-anchor="end">EC2 · ready in 10 s</text><text class="t-n" x="354" y="66">QA env · no prod data · no egress</text></g>
<g data-s="4"><rect class="n-ai" x="452" y="84" width="150" height="66" rx="10"/><use href="#i-llm" x="460" y="97" width="38" height="38" class="ico-ai"/><text class="t-l" x="548" y="112" text-anchor="middle">Agent</text><text class="t-n" x="548" y="134" text-anchor="middle">goose fork</text><use href="#i-doc" x="362" y="90" width="36" height="36" class="ico"/><text class="t-b" x="380" y="142" text-anchor="middle">Rules</text><text class="t-n" x="380" y="160" text-anchor="middle">per folder</text><path class="ar" d="M404 110 L448 112"/><use href="#i-db" x="652" y="88" width="36" height="36" class="ico"/><text class="t-b" x="670" y="142" text-anchor="middle">Toolshed</text><text class="t-n" x="668" y="160" text-anchor="middle">~500 → few</text><path class="ar" d="M648 108 L606 110"/></g>
<g data-s="5"><path class="ar" d="M527 152 L527 180"/><rect class="n" x="452" y="184" width="150" height="62" rx="10"/><use href="#i-gear" x="460" y="196" width="34" height="34" class="ico"/><text class="t-l" x="546" y="210" text-anchor="middle">Lint loop</text><text class="t-n" x="546" y="232" text-anchor="middle">&lt; 1 s / push</text><path class="ar-d" d="M450 230 Q 418 196 450 140"/></g>
<g data-s="6"><path class="ar" d="M480 248 L404 318"/><rect class="n" x="236" y="322" width="176" height="80" rx="10"/><use href="#i-gear" x="246" y="342" width="36" height="36" class="ico"/><text class="t-l" x="346" y="350" text-anchor="middle">CI</text><text class="t-n" x="346" y="372" text-anchor="middle">&gt;3M tests</text><text class="t-n" x="346" y="390" text-anchor="middle">+ autofixes</text></g>
<g data-s="7"><path class="ar" d="M416 362 L482 362"/><path class="n-ai" d="M520 336 L554 362 L520 388 L486 362 Z"/><text class="t-b" x="520" y="367" text-anchor="middle">pass?</text><path class="ar-w" d="M520 334 L520 300 L620 300 L620 138 L608 138"/><text class="t-n" x="530" y="318">max 2 rounds</text></g>
<g data-s="8"><path class="ar" d="M556 362 L586 362"/><rect class="n-ok" x="590" y="322" width="116" height="80" rx="10"/><use href="#i-check" x="598" y="344" width="32" height="32" class="ico-ok"/><text class="t-l" x="668" y="356" text-anchor="middle">PR</text><text class="t-n" x="668" y="378" text-anchor="middle">human</text><text class="t-n" x="668" y="394" text-anchor="middle">review</text><text class="t-n" x="706" y="424" text-anchor="end">1,300+ merged/week</text></g>
</svg>`,
    steps: [
      "An engineer tags the minion bot in a Slack thread. The minion gets the whole thread and its links. Runs can also start from a CLI, a web UI, or internal tools such as the ticketing UI, where flaky-test tickets have a button to launch one.",
      "Before the agent even starts, plain code runs relevant MCP tools over links that look useful (a ticket, a build), so the context arrives already filled in. Part 1 describes this step.",
      "The run gets its own devbox: an AWS EC2 machine from a pre-warmed pool, ready in 10 seconds with repos cloned and Bazel and type-check caches warm. It sits in the QA environment with no production access, no real user data and no arbitrary network egress.",
      "Inside the devbox, the agent (Stripe's late-2024 fork of Block's goose) works with full permissions and no confirmation prompts. Rule files attach as it moves through folders, and it gets a deliberately small subset of Toolshed's nearly 500 MCP tools.",
      "A deterministic lint step, not the agent's choice, runs linters locally and loops until clean. A background daemon caches lint heuristics, so lint fixes take well under a second on a push.",
      "The branch is pushed to CI, which runs against Stripe's more than 3 million tests. Failures with a known autofix are fixed automatically.",
      "Remaining failures go back to an agent node for one local fix attempt, then a second push. CI runs at most twice: more rounds cost tokens, compute and time with diminishing returns. After two, the branch goes back to its engineer.",
      "Success ends in a PR following Stripe's template, reviewed by a human who can ask for more changes. In Part 2, over 1,300 such PRs merged per week, with no human-written code."
    ],
    cap: "Slack request → pre-hydrated context → 10-second sandboxed devbox → agent with scoped rules and a few tools → deterministic lint loop → CI (≤2 rounds, autofixes) → PR for human review."
  },
  how: `<h4>One task, in the order it flows</h4>
<ol>
<li><b>Entry point.</b> Most runs start in Slack: an engineer tags the app in a thread and the minion can read the entire thread and any links in it. There is also a CLI and a web UI (which shows what the minion decided and did), and integrations in internal tools: the docs platform, the feature-flag platform and the ticketing UI. CI files tickets for flaky tests, and those tickets carry a button that starts a minion to fix the test.</li>
<li><b>Pre-hydration.</b> Before the run starts, Stripe deterministically runs relevant MCP tools over likely-looking links (Part 1). The agent begins with the ticket or build status already in context, instead of spending turns fetching it (AI Module 2, lesson 8).</li>
<li><b>A devbox, the sandbox.</b> Each run gets an AWS EC2 devbox, the same kind of machine Stripe engineers use. A pool is pre-provisioned and warmed: large git repos cloned, Bazel and type-checking caches warm, code generation services started, so one is ready within 10 seconds. Devboxes already run in the QA environment, so a minion has no access to real user data or production services, and no arbitrary network egress. Part 2 treats them as disposable, one per task, rather than machines anyone keeps and tends. Because the blast radius is one devbox, minions run with full permissions and no confirmation prompts, and many can run in parallel without the git-worktree juggling that local agents need. Part 2 notes that containers and worktrees can help but are hard to combine (AI Module 6, lesson 12).</li>
<li><b>The harness.</b> In late 2024 Stripe forked Block's open-source coding agent goose and adapted it to Stripe's LLM infrastructure. Development then focused on unattended runs, so the fork drops interruptibility and human confirmation (AI Module 6, lesson 13).</li>
<li><b>Blueprints.</b> A blueprint is a workflow defined in code that mixes two node types. <i>Deterministic nodes</i> make no LLM call, for example <code>Run configured linters</code> and <code>Push changes</code>. <i>Agentic nodes</i> run an agent loop, for example <code>Implement task</code> and <code>Fix CI failures</code>. Decisions that must always happen, such as always linting at the end of a run, are taken out of the model's hands, which saves tokens and CI cost. Teams can write their own blueprints; Part 2 mentions teams encoding tricky LLM-assisted migrations this way (AI Module 6, lesson 3).</li>
<li><b>Context: scoped rule files.</b> Global rules are used very sparingly, because otherwise the context window would fill with rules before the agent starts. Almost all rules are scoped to a subdirectory or file pattern and attach as the agent moves through the filesystem. Stripe standardised on Cursor's rule format (the harness also reads an older homegrown format) and syncs the rules into a format Claude Code reads, so minions, Cursor and Claude Code share one set of rules (AI Module 6, lesson 14).</li>
<li><b>Tools: Toolshed.</b> Toolshed is Stripe's central internal MCP server: over 400 tools in Part 1, nearly 500 in Part 2, shared across internal agents. A minion gets an intentionally small subset by default, and engineers can add tool groups for their own minions. Part 2's reasoning is that agents do best in "a 'smaller box' with a tastefully curated set of tools" (Stripe, Part 2). An internal security control framework stops tools from being used for destructive actions (AI Module 6, lessons 2, 7 and 8).</li>
<li><b>Fast local feedback.</b> Pre-push hooks fix the most common lint issues, and a background daemon precomputes and caches lint heuristics. The blueprint runs a subset of linters locally in a loop before pushing, so cheap mistakes never reach CI.</li>
<li><b>CI, capped at two rounds.</b> CI runs against a suite of over 3 million tests. Failures with an autofix get it applied automatically; the rest go to an agent node for one local fix attempt. After the second push and CI run, the branch goes back to its human operator. The cap is a cost decision: each CI round costs tokens, compute and time, with diminishing returns (AI Module 6, lesson 5; AI Module 5, lesson 7).</li>
<li><b>Output and review.</b> The minion opens a PR following Stripe's template. A human reviews it and can send further instructions. Part 1 adds that a run that is not entirely right is often still an excellent starting point for the engineer.</li>
</ol>
<h4>Which course lesson teaches each part</h4>
<div class="tbl"><table><thead><tr><th>Component</th><th>Technique</th><th>Where the course teaches it</th></tr></thead><tbody>
<tr><td>Devbox in QA, no egress</td><td>Sandboxing agents that run code</td><td>AI Module 6, lesson 12</td></tr>
<tr><td>goose fork, unattended</td><td>The agent harness</td><td>AI Module 6, lesson 13</td></tr>
<tr><td>Blueprints</td><td>Workflows vs agents; hybrid designs</td><td>AI Module 6, lesson 3; AI Module 10, lesson 4</td></tr>
<tr><td>Scoped rules, pre-hydration</td><td>Context engineering</td><td>AI Module 2, lesson 8; AI Module 6, lesson 14</td></tr>
<tr><td>Toolshed, small tool subset</td><td>Designing tools, MCP</td><td>AI Module 6, lessons 2 and 8</td></tr>
<tr><td>No destructive tool use</td><td>Safe actions, least privilege</td><td>AI Module 6, lesson 7; AI Module 8, lesson 4</td></tr>
<tr><td>Two-round CI cap</td><td>Runaway cost, evals in CI</td><td>AI Module 6, lesson 5; AI Module 5, lesson 7</td></tr>
<tr><td>Coding agents overall</td><td>Computer-use and coding agents</td><td>AI Module 6, lesson 16</td></tr>
</tbody></table></div>`,
  code: [{
    t: "A blueprint: deterministic nodes around agent nodes, with a two-round CI cap (plain Python; agent nodes and CI results are SCRIPTED sample data, no model)",
    lang: "python",
    src: "# A blueprint: deterministic nodes (plain code) interleaved with agent nodes.\n# Agent nodes and CI are SCRIPTED stand-ins (no model, no network): each sample task\n# says in advance how CI will go, so the control flow is what you see, not model quality.\nimport re\n\nTOOLSHED = {f\"tool_{i:03d}\" for i in range(480)} | {\"get_ticket\", \"get_build_status\", \"search_docs\", \"read_flag\"}\nDEFAULT_TOOLS = [\"get_ticket\", \"get_build_status\", \"search_docs\"]     # small box by default\nMAX_CI_ROUNDS = 2\nKNOWN_AUTOFIXES = {\"rubocop: trailing whitespace\", \"sorbet: missing sig\"}\n\ndef hydrate(message):                       # deterministic: run tools on likely links BEFORE the agent starts\n    links = re.findall(r\"(TICKET-\\d+|build/\\d+)\", message)\n    return [(\"get_ticket\" if l.startswith(\"TICKET\") else \"get_build_status\", l) for l in links]\n\ndef agent(node, task, log):                 # scripted agent node: records what it was asked to do\n    log.append(f\"  agent  : {node}\")\n\ndef lint_loop(task, log):                   # deterministic: local lint, loop until clean (fast, no CI cost)\n    for issue in task.get(\"lint\", []):\n        log.append(f\"  lint   : fixed '{issue}' locally\")\n    log.append(\"  lint   : clean\")\n\ndef run_ci(task, round_no):                 # scripted CI result for this round\n    return task[\"ci\"][round_no - 1] if round_no <= len(task[\"ci\"]) else []\n\ndef blueprint(task):\n    log = [f\"TASK {task['id']}: {task['message']}\"]\n    tools = [t for t in DEFAULT_TOOLS if t in TOOLSHED]\n    log.append(f\"  setup  : {len(tools)} of {len(TOOLSHED)} tools; hydrated {hydrate(task['message'])}\")\n    agent(\"implement task\", task, log)\n    for round_no in range(1, MAX_CI_ROUNDS + 1):\n        lint_loop(task, log)\n        log.append(f\"  push   : CI round {round_no}\")\n        failures = run_ci(task, round_no)\n        fixed = [f for f in failures if f in KNOWN_AUTOFIXES]\n        left = [f for f in failures if f not in KNOWN_AUTOFIXES]\n        if fixed: log.append(f\"  autofix: {fixed}\")\n        if not left:\n            log.append(\"  RESULT : PR opened for human review\"); return log\n        log.append(f\"  CI fail: {left}\")\n        if round_no < MAX_CI_ROUNDS:\n            agent(\"fix CI failures\", task, log)\n    log.append(f\"  RESULT : stop after {MAX_CI_ROUNDS} CI rounds; branch handed to its engineer\")\n    return log\n\nSAMPLE_TASKS = [   # labelled sample data, not Stripe's\n    {\"id\": \"A\", \"message\": \"fix flaky test in TICKET-4411\", \"ci\": [[]]},\n    {\"id\": \"B\", \"message\": \"rename config key, see build/9182\", \"lint\": [\"unused variable\"],\n     \"ci\": [[\"sorbet: missing sig\", \"test_refund_retry failed\"], []]},\n    {\"id\": \"C\", \"message\": \"migrate callers of old_api (TICKET-5120)\",\n     \"ci\": [[\"test_payout_sum failed\"], [\"test_payout_sum failed\"]]},\n]\nfor t in SAMPLE_TASKS:\n    print(\"\\n\".join(blueprint(t)), end=\"\\n\\n\")\n"
  }],
  deep: `<h4>A scripted run of the blueprint idea</h4>
<p>The code above has no model. Each sample task states in advance what CI will report, so what you see is the control flow Stripe describes: a small tool subset, links hydrated before the agent starts, a lint loop the agent cannot skip, autofixes, and the hand-back after two CI rounds. Real output:</p>
<pre class="snip">TASK A: fix flaky test in TICKET-4411
  setup  : 3 of 484 tools; hydrated [('get_ticket', 'TICKET-4411')]
  agent  : implement task
  lint   : clean
  push   : CI round 1
  RESULT : PR opened for human review

TASK B: rename config key, see build/9182
  setup  : 3 of 484 tools; hydrated [('get_build_status', 'build/9182')]
  agent  : implement task
  lint   : fixed 'unused variable' locally
  lint   : clean
  push   : CI round 1
  autofix: ['sorbet: missing sig']
  CI fail: ['test_refund_retry failed']
  agent  : fix CI failures
  lint   : fixed 'unused variable' locally
  lint   : clean
  push   : CI round 2
  RESULT : PR opened for human review

TASK C: migrate callers of old_api (TICKET-5120)
  setup  : 3 of 484 tools; hydrated [('get_ticket', 'TICKET-5120')]
  agent  : implement task
  lint   : clean
  push   : CI round 1
  CI fail: ['test_payout_sum failed']
  agent  : fix CI failures
  lint   : clean
  push   : CI round 2
  CI fail: ['test_payout_sum failed']
  RESULT : stop after 2 CI rounds; branch handed to its engineer</pre>
<p>Task A passes first time. Task B shows the cheap fixes working: the lint issue is fixed locally, the Sorbet signature by an autofix, and only the real test failure costs an agent turn. Task C fails twice and stops: a human gets the branch, not a third, fourth and fifth round. The tool count in our sample (3 of 484) is invented; Stripe does not publish how many tools a default minion gets.</p>
<h4>What they changed and why</h4>
<ul>
<li><b>From supervised to unattended.</b> The goose fork started as a general coding agent; development moved to unattended runs, which meant removing interruptibility and confirmation prompts. That is only safe because of the devbox: the sandbox replaced the human approval step as the guardrail.</li>
<li><b>From many tools to a small default set.</b> Toolshed grew from over 400 to nearly 500 tools between the posts, yet minions still get a small subset by default. More tools means more for the model to choose wrongly between.</li>
<li><b>From global rules to scoped rules.</b> Rules attach by folder so the context window is not full before the agent starts.</li>
<li><b>From "let the model decide" to deterministic nodes</b> for anything that must always happen (lint, push), saving tokens and CI cost.</li>
</ul>
<h4>Trade-offs</h4>
<ul>
<li><b>Speed vs completeness.</b> Two CI rounds leave some fixable tasks unfinished; Stripe accepts that because further rounds return less and cost more.</li>
<li><b>Freedom vs predictability.</b> Blueprints fix the order of steps, so the agent cannot invent a better process, but every run is linted and tested the same way.</li>
<li><b>Infrastructure cost.</b> A warm pool of EC2 devboxes costs money while idle; it buys 10-second starts and real parallelism.</li>
<li><b>Reuse.</b> The post's theme is that investment in human developer productivity paid off again for agents. A company without fast lint, isolated dev machines and good tests would not get the same results from the same harness.</li>
</ul>
<h4>What the post does not say</h4>
<ul>
<li>Which LLMs minions use. Neither part names a model.</li>
<li>Success rates: what share of runs reach a mergeable PR, how many need follow-up instructions, how many hit the two-round cap.</li>
<li>Cost per run, run duration, or how much reviewer time a minion PR takes.</li>
<li>How many tools a minion gets by default, or how the security control framework decides what is destructive.</li>
<li>Whether CI runs all 3 million tests or a selected subset on each push.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li><b>Sandbox:</b> a Docker container per task with your repo, dependencies pre-installed and network off except your model endpoint.</li>
<li><b>Entry:</b> a GitHub issue label or a CLI command; fetch the issue and any linked files before the agent starts.</li>
<li><b>Blueprint in code:</b> <code>implement (agent) → lint loop (code) → tests (code) → fix (agent, once) → tests (code) → open PR or hand back</code>, like the script above.</li>
<li><b>Context:</b> an <code>AGENTS.md</code> per folder, loaded only when the agent touches that folder; three or four tools (read, write, search, run tests).</li>
<li><b>Measure:</b> on 30 real past issues, count how many reach a passing PR and how many a reviewer accepts without edits. That is the number Stripe does not publish, and the one your team will ask for.</li>
</ol>`,
  prod: `<h4>Lessons to apply at work</h4>
<ul>
<li><b>Make the sandbox the guardrail.</b> If the environment cannot reach production data or the internet, you can drop per-action approvals and let agents run unattended and in parallel.</li>
<li><b>Put must-happen steps in code.</b> Lint, push, tests and hand-off belong in deterministic nodes; let the model handle only the judgement steps.</li>
<li><b>Cap the retry loop.</b> Two rounds, then a human. An uncapped "fix CI" loop is the classic runaway agent.</li>
<li><b>Curate tools per agent.</b> A central tool server is fine; giving every agent every tool is not.</li>
<li><b>Scope instructions to where the agent is working</b>, and fetch obvious context before the run instead of making the agent ask for it.</li>
<li><b>Invest in developer experience first.</b> Fast, isolated environments and fast feedback help humans and agents alike.</li>
</ul>
<h4>Mapping to source-to-pay</h4>
<p>For a forward-deployed engineer on a procurement platform, much of the work is per-customer configuration: a new ERP field mapping, an approval-rule change, a supplier-portal integration fix. A minion-style flow fits: a ticket with the customer's sample files triggers a run in a sandbox tenant with test data only; deterministic nodes run schema validation and the integration test suite; the agent gets two rounds to make them pass; the result is a reviewed change request, never a direct push to the customer's production tenant. The same blueprint shape works for operations agents: deterministic three-way match and policy checks, an agent node only for drafting the supplier query (AI Module 10, lesson 2).</p>
<div class="say"><b>Say it in an interview:</b> "Stripe's minions are unattended coding agents that go from a Slack message to a pull request. Each run gets a pre-warmed EC2 devbox, ready in 10 seconds, in the QA environment with no production data and no internet egress, so the agent can run with full permissions and no confirmation prompts. The harness is a fork of Block's goose. Work follows a blueprint: deterministic nodes like 'run linters' and 'push' around agent nodes like 'implement task' and 'fix CI failures'. Context comes from rule files scoped by folder and MCP tools run on linked tickets before the agent starts, and each minion gets a small subset of Toolshed's nearly 500 tools. CI runs against more than 3 million tests with autofixes, capped at two rounds before a human takes over. Over 1,300 minion-written PRs merge each week, all human-reviewed. The lesson I take from it is that the sandbox and fast feedback did most of the work; the post doesn't even name the model."</div>
<p><b>Next:</b> Stripe's agents write whole changes; Cursor attacked a narrower step of coding with AI, applying a planned edit to a file fast enough to feel instant. AI Module 10, lesson 23 shows how a fine-tuned model and speculative edits reach about 1,000 tokens per second.</p>`,
  quiz: [
    { q: "Why can Stripe's minions run with full permissions and no confirmation prompts?", o: ["The model is fine-tuned to be safe", "Each run is isolated in a devbox in the QA environment with no production access, no real user data and no arbitrary network egress", "A human approves each tool call in Slack", "Minions can only read code, never write it"], a: 1, why: "The devbox limits the blast radius to one disposable machine, so the sandbox replaces per-action approval as the guardrail." },
    { q: "What is a blueprint?", o: ["A prompt template for the agent", "A code-defined workflow mixing deterministic nodes (e.g. run linters, push changes) with agentic nodes (e.g. implement task, fix CI failures)", "A diagram of the codebase", "A list of approved MCP tools"], a: 1, why: "Blueprints keep must-happen steps in code and use agent loops only for judgement steps, which saves tokens and CI cost." },
    { q: "Why does a minion stop after at most two CI rounds?", o: ["CI can only run twice a day", "Each round costs tokens, compute and time, and further rounds give diminishing returns; after two the branch goes to a human", "The model's context window is full after two rounds", "Stripe's policy forbids more than two commits"], a: 1, why: "Part 2 frames the cap as a balance between speed and completeness." },
    { q: "Toolshed hosts nearly 500 MCP tools. How many does a minion get by default?", o: ["All of them", "An intentionally small subset, which engineers can extend with tool groups", "Exactly 50", "None; it only edits files"], a: 1, why: "Part 2 argues agents do better with a small, curated tool set. The exact default number is not stated." },
    { q: "Which of these does the post NOT state?", o: ["The weekly number of merged minion PRs", "Devbox start time", "Which LLM the minions use", "The size of the test suite"], a: 2, why: "Neither part names a model. PR counts (1,000+ then 1,300+ per week), 10-second devboxes and 3M+ tests are all stated." }
  ]
},
{
  t: "Cursor: editing files at 1,000 tokens per second (fast apply and speculative edits)",
  zero: `<p>You ask a coding assistant to add a check to a 300-line file. The chat model answers with a few lines of new code and a comment like <code>// ... rest of the function unchanged</code>. Someone, or something, still has to put those lines into the real file: in the right place, without dropping the rest, and fast enough that you do not wait. That step is called <b>apply</b>, and it is harder than it looks.</p>
<p>The source is <b>"Editing Files at 1000 Tokens per Second"</b> by Aman Sanger on Cursor's blog (14 May 2024). It is an older post, but still a clean example of splitting one job between two models and of a decoding trick built for the shape of the task. The post says frontier models such as GPT-4o struggle on large edits: they are lazy (skip parts of the file), inaccurate and slow. Cursor's answer is to let a frontier model <i>plan</i> the change in chat and a separate, fine-tuned model <i>apply</i> it by rewriting the whole file, made fast by a method they call <b>speculative edits</b>.</p>
<div class="tbl"><table><thead><tr><th>What</th><th>Number (as stated)</th><th>What it measures</th></tr></thead><tbody>
<tr><td>Apply speed</td><td>~1,000 tokens/s (about 3,500 characters/s)</td><td>Fine-tuned Llama-3-70B with speculative edits. Speed = characters rewritten per second; tokens/s ≈ char/s ÷ 4, as a lower bound</td></tr>
<tr><td>vs plain inference</td><td>~13× faster</td><td>Compared with vanilla Llama-3-70B inference</td></tr>
<tr><td>vs their old system</td><td>~9× faster</td><td>Compared with Cursor's previous GPT-4 speculative-edits deployment</td></tr>
<tr><td>vs other models</td><td>4–5× faster</td><td>Compared with the next fastest model they tested</td></tr>
<tr><td>gpt-4o in diff mode</td><td>2,476 char/s median</td><td>Fast, but far worse in quality than claude-3-haiku, which scored 4.18 on their eval</td></tr>
<tr><td>Eval set</td><td>~450 full-file edits</td><td>Files under 400 lines, graded by Claude-3 Opus</td></tr>
</tbody></table></div>
<div class="callout key"><b>The whole idea:</b> when an edit changes a few lines of a file, most of the "new" file is the old file. So let the model rewrite the whole file (accurate), but guess its output by copying from the old file and let the model confirm many copied tokens in one step (fast). You get full-rewrite quality at close to copy speed.</div>
<p>This lesson follows one edit from chat to file, runs a small simulation that counts how many model steps speculative edits saves, and covers how the model was trained and evaluated.</p>`,
  fig: {
    svg: `<svg viewBox="0 0 720 430" role="img" aria-label="Cursor fast apply: a developer asks in chat, a frontier model plans a code block, the current file plus chat and code block go to a fine-tuned Llama-3-70B apply model that rewrites the whole file, speculative edits copy draft tokens from the original file so many are verified per step, and the edited file comes out at about 1000 tokens per second; offline, synthetic training data and a 450-edit eval graded by Claude-3 Opus feed the model">
<g data-s="1"><use href="#i-person" x="24" y="38" width="44" height="44" class="ico"/><text class="t-l" x="46" y="104" text-anchor="middle">Developer</text><text class="t-n" x="46" y="122" text-anchor="middle">edit request</text></g>
<g data-s="2"><path class="ar" d="M80 60 L136 60"/><rect class="n" x="140" y="24" width="206" height="76" rx="10"/><use href="#i-llm" x="150" y="42" width="38" height="38" class="ico"/><text class="t-l" x="268" y="56" text-anchor="middle">Frontier model</text><text class="t-n" x="268" y="80" text-anchor="middle">plans in chat</text><path class="ar" d="M350 60 L384 60"/><use href="#i-doc" x="388" y="38" width="40" height="40" class="ico"/><text class="t-b" x="408" y="96" text-anchor="middle">code block</text><text class="t-n" x="440" y="60">"... rest unchanged"</text></g>
<g data-s="3"><use href="#i-doc" x="38" y="190" width="44" height="44" class="ico"/><text class="t-b" x="60" y="254" text-anchor="middle">current file</text><text class="t-n" x="60" y="272" text-anchor="middle">+ chat history</text><path class="ar" d="M92 222 L246 224"/><path class="ar" d="M408 104 L408 176"/></g>
<g data-s="4"><rect class="n-ai" x="250" y="180" width="222" height="92" rx="10"/><use href="#i-chip" x="260" y="204" width="40" height="40" class="ico-ai"/><text class="t-l" x="384" y="210" text-anchor="middle">Apply model</text><text class="t-n" x="384" y="232" text-anchor="middle">Llama-3-70B, tuned</text><text class="t-n" x="384" y="252" text-anchor="middle">writes whole file</text></g>
<g data-s="5"><path class="ar" d="M476 226 L498 226"/><text class="t-b" x="604" y="178" text-anchor="middle">Speculative edits</text><rect class="n-ok" x="504" y="196" width="20" height="22" rx="3"/><rect class="n-ok" x="529" y="196" width="20" height="22" rx="3"/><rect class="n-ok" x="554" y="196" width="20" height="22" rx="3"/><rect class="n-ok" x="579" y="196" width="20" height="22" rx="3"/><rect class="n-ok" x="604" y="196" width="20" height="22" rx="3"/><rect class="n-ai" x="629" y="196" width="20" height="22" rx="3"/><rect class="n-ok" x="654" y="196" width="20" height="22" rx="3"/><rect class="n-ok" x="679" y="196" width="20" height="22" rx="3"/><text class="t-n" x="604" y="244" text-anchor="middle">draft = original file</text><text class="t-n" x="604" y="262" text-anchor="middle">many tokens per step</text></g>
<g data-s="6"><path class="ar" d="M604 270 L604 316"/><rect class="n-ok" x="500" y="320" width="206" height="98" rx="10"/><use href="#i-check" x="510" y="340" width="32" height="32" class="ico-ok"/><text class="t-l" x="622" y="346" text-anchor="middle">Edited file</text><text class="t-n" x="622" y="368" text-anchor="middle">~1000 tok/s</text><text class="t-n" x="622" y="386" text-anchor="middle">~13× vanilla 70B</text><text class="t-n" x="622" y="404" text-anchor="middle">on Fireworks</text></g>
<g data-s="7"><rect class="n" x="24" y="320" width="200" height="98" rx="10"/><use href="#i-stack" x="34" y="340" width="36" height="36" class="ico"/><text class="t-l" x="140" y="348" text-anchor="middle">Training</text><text class="t-n" x="140" y="370" text-anchor="middle">synthetic</text><text class="t-n" x="140" y="388" text-anchor="middle">+ real, 80/20</text><path class="ar-d" d="M196 316 L272 276"/></g>
<g data-s="8"><rect class="n" x="250" y="320" width="222" height="98" rx="10"/><use href="#i-chip" x="260" y="340" width="34" height="34" class="ico"/><text class="t-l" x="384" y="346" text-anchor="middle">Eval</text><text class="t-n" x="384" y="368" text-anchor="middle">~450 edits</text><text class="t-n" x="384" y="386" text-anchor="middle">files &lt; 400 lines</text><text class="t-n" x="384" y="404" text-anchor="middle">judge: Claude-3 Opus</text><path class="ar-d" d="M384 316 L384 276"/></g>
</svg>`,
    steps: [
      "A developer asks for a change in Cursor's chat.",
      "A powerful frontier model plans the change in chat and answers with a code block, often only the changed lines with the rest elided. The post says frontier models are lazy, inaccurate and slow when asked to make large edits themselves.",
      "The apply step gets three inputs: the current file, the conversation history and the code block from chat.",
      "A fine-tuned Llama-3-70B rewrites the whole file instead of emitting a diff: diffs give the model fewer tokens to think in, are rarer in training data, and need line numbers, which models get wrong.",
      "Speculative edits make the rewrite fast. Most of the output is the original file, so instead of a draft model, the original file's tokens are the guess, and the big model checks many of them in one step. Only the changed parts (blue) are generated one token at a time.",
      "The edited file comes back at about 1,000 tokens (3,500 characters) per second: about 13 times faster than vanilla Llama-3-70B and 9 times faster than Cursor's earlier GPT-4 speculative edits. Fireworks serves the model, with API support for Cursor's custom speculation logic.",
      "Offline, training data starts from real apply examples and many cmd-k prompts: GPT-4 writes a chat answer for each, and a language model applies it. The synthetic and real sets are combined in an 80/20 mix, with small files, repeated filenames and no-op edits downsampled.",
      "Quality is checked on about 450 full-file edits of files under 400 lines, graded by Claude-3 Opus, chosen because it agreed with the team's own ratings more than GPT-4-Turbo or GPT-4o did. The author warns the scores likely favour Claude models."
    ],
    cap: "Frontier model plans → apply model rewrites the whole file → speculative edits copy the original as the draft so many tokens are confirmed per step → edited file at ~1,000 tok/s; trained on synthetic data, judged by Claude-3 Opus."
  },
  how: `<h4>One edit, in the order it flows</h4>
<ol>
<li><b>Plan in chat.</b> The developer talks to a powerful frontier model in Cursor's chat. It decides <i>what</i> to change and writes a code block. This is plan-then-execute (AI Module 6, lesson 4): the expensive model plans; a specialised model executes.</li>
<li><b>Apply: inputs.</b> The fast-apply model receives the current file, the conversation history and the current code block, and must produce the complete new file.</li>
<li><b>Full rewrite, not a diff.</b> The post tested diff formats too, including search/replace blocks inspired by Aider's diff format, and gives three reasons to prefer rewriting the whole file:
  <ul>
  <li>a diff makes the model think in fewer tokens, so it has less output in which to work things out;</li>
  <li>diffs are much rarer than whole files in the data models are trained on, so the format is out of distribution;</li>
  <li>line-number diffs need exact line numbers, and models are bad at counting lines.</li>
  </ul>
  This is an output-format decision (AI Module 2, lesson 5): pick the format the model is best at, then make it cheap.</li>
<li><b>The model.</b> Cursor fine-tuned models from the Deepseek Coder Instruct and Llama 3 families. The best, a fine-tuned Llama-3-70B, almost matched claude-3-opus in diff mode and beat gpt-4-turbo and gpt-4o on their eval. They also compared a fine-tuned deepseek-33b, and say they could feel that the 70B was better, without giving numbers (AI Module 9, lessons 3 and 6).</li>
<li><b>Speculative edits.</b> Normal speculative decoding (AI Module 7, lesson 5) uses a small draft model to guess the next few tokens; the big model checks all of them in one forward pass and keeps the ones it agrees with. A forward pass on a big model is limited mostly by reading its weights from memory, so checking several tokens costs about the same as producing one. For code edits there is a much better guess than any draft model: the original file. The post describes speculating with a deterministic algorithm instead of a draft model, because the team has a strong prior on what the next tokens will be. Unchanged stretches of the file are confirmed many tokens at a time; only the changed parts are generated slowly. The output is the same as a full-file rewrite, up to 9 times faster.</li>
<li><b>Serving.</b> The post says speculative edits cannot be built into Anthropic's models and were not yet possible with gpt-4o, so a model Cursor controls was needed. Fireworks deployed it and built API support for Cursor's custom speculation logic (AI Module 9, lesson 12; AI Module 7, lesson 8).</li>
</ol>
<h4>Training and evaluation</h4>
<ul>
<li><b>Data.</b> A small set of real fast-apply prompts, plus many prompts from cmd-k (Cursor's feature for editing a selected region), which loosely resemble apply tasks. GPT-4 wrote a chat response for each instruction, and a language model applied it to produce the target file. The datasets were combined in an 80/20 mix; the post does not say which side is which. Small files (under 100 lines), many examples per filename and no-op examples were downsampled, so the model does not learn mostly trivial cases (AI Module 9, lesson 11).</li>
<li><b>Eval.</b> About 450 full-file edits on files under 400 lines, scored by Claude-3 Opus, picked because its grades agreed more with the team's own ratings on tens of hand-checked examples than GPT-4-Turbo's or GPT-4o's did. The author says the scores likely favour Claude outputs (AI Module 5, lesson 5).</li>
<li><b>Speed metric.</b> Characters rewritten per second of latency. Divide by 4 for a lower bound on tokens per second.</li>
</ul>
<h4>Which course lesson teaches each part</h4>
<div class="tbl"><table><thead><tr><th>Component</th><th>Technique</th><th>Where the course teaches it</th></tr></thead><tbody>
<tr><td>Chat plans, apply model executes</td><td>Plan-then-execute</td><td>AI Module 6, lesson 4</td></tr>
<tr><td>Full rewrite vs diff</td><td>Output format design</td><td>AI Module 2, lesson 5</td></tr>
<tr><td>Speculative edits</td><td>Speculative decoding, prompt lookup</td><td>AI Module 7, lesson 5; AI Module 3, lesson 8</td></tr>
<tr><td>Fine-tuned Llama-3-70B</td><td>Supervised fine-tuning</td><td>AI Module 9, lessons 3 and 6</td></tr>
<tr><td>GPT-4-made training data</td><td>Synthetic data and distillation</td><td>AI Module 9, lesson 11</td></tr>
<tr><td>Claude-3 Opus as grader</td><td>LLM as a judge and its biases</td><td>AI Module 5, lesson 5</td></tr>
<tr><td>Serving on Fireworks</td><td>Serving fine-tuned models; self-host or API</td><td>AI Module 9, lesson 12; AI Module 7, lesson 8</td></tr>
<tr><td>Longer files (future)</td><td>Positions and RoPE</td><td>AI Module 3, lesson 4</td></tr>
</tbody></table></div>`,
  code: [{
    t: "Speculative edits, simulated: count model steps when the original file is the draft (plain Python; the 'model' is a SCRIPTED oracle that emits a known edited file, so steps are counted, not timed)",
    lang: "python",
    src: "# Speculative edits, simulated. The \"model\" is a SCRIPTED oracle that always emits the\n# known edited file, so we can count forward passes without running a model.\n# Plain decoding: 1 pass per token. Speculative edits: guess the next k tokens by copying\n# from the ORIGINAL file, verify the whole guess in one pass, keep the matching prefix\n# plus the one token the model emits after it (as in normal speculative decoding).\nimport re\n\ndef tokens(text):\n    return re.findall(r\"\\w+|[^\\w\\s]|\\s+\", text)\n\ndef passes_speculative(original, target, k):\n    orig, out, ptr, passes = tokens(original), [], 0, 0\n    tgt = tokens(target)\n    while len(out) < len(tgt):\n        draft = orig[ptr:ptr + k]                       # the draft: the next k tokens of the original\n        passes += 1                                     # one forward pass verifies the whole draft\n        n = 0\n        while n < len(draft) and len(out) + n < len(tgt) and draft[n] == tgt[len(out) + n]:\n            n += 1\n        out += tgt[len(out):len(out) + n]               # accepted draft tokens\n        ptr += n\n        if len(out) < len(tgt):\n            out.append(tgt[len(out)])                   # the model's own next token, free in the same pass\n            ptr = resync(orig, out, ptr)\n    return len(tgt), passes\n\ndef resync(orig, out, ptr, ctx=4):\n    # find the spot in the original, nearest to ptr, whose preceding ctx tokens equal the\n    # last ctx output tokens; if none (we are inside new text), keep ptr where it is\n    tail = out[-ctx:]\n    for j in sorted(range(ctx, len(orig) + 1), key=lambda j: abs(j - ptr)):\n        if orig[j - ctx:j] == tail:\n            return j\n    return ptr\n\nORIGINAL = '''TOLERANCE = 0.02\n\n\ndef within_tolerance(po_total, invoice_total):\n    return abs(po_total - invoice_total) <= TOLERANCE * po_total\n\n\ndef match(invoices, purchase_orders):\n    matched, held = [], []\n    for inv in invoices:\n        po = purchase_orders.get(inv[\"po\"])\n        if po and within_tolerance(po[\"total\"], inv[\"total\"]):\n            matched.append(inv)\n        else:\n            held.append(inv)\n    return matched, held\n'''   # a sample \"current file\" (labelled sample, not from Cursor)\nSMALL_EDIT = ORIGINAL.replace(\"TOLERANCE = 0.02\", \"TOLERANCE = 0.01\").replace(\n    \"    return abs(po_total - invoice_total) <= TOLERANCE * po_total\",\n    \"    if po_total <= 0:\\n        raise ValueError(\\\"PO total must be positive\\\")\\n    return abs(po_total - invoice_total) <= TOLERANCE * po_total\")\nREWRITE = ORIGINAL.upper()        # every token changes: nothing to copy\n\nfor name, target in [(\"small edit (2 changes)\", SMALL_EDIT), (\"full rewrite (all changed)\", REWRITE)]:\n    for k in (8, 32):\n        n, p = passes_speculative(ORIGINAL, target, k)\n        print(f\"{name:27} k={k:<3} tokens={n:4}  plain passes={n:4}  speculative passes={p:4}  speedup x{n / p:.1f}\")\n"
  }],
  deep: `<h4>A simulation: how many model steps does copying save?</h4>
<p>The code above runs no model. A scripted oracle stands in for the apply model and always produces a known target file. Plain decoding needs one forward pass per token. Speculative edits copy the next <code>k</code> tokens of the original file as the guess, verify them in one pass, keep the matching prefix plus the one token the model emits after it, then re-align with the original. Real output on a 16-line sample file:</p>
<pre class="snip">small edit (2 changes)      k=8   tokens= 165  plain passes= 165  speculative passes=  48  speedup x3.4
small edit (2 changes)      k=32  tokens= 165  plain passes= 165  speculative passes=  39  speedup x4.2
full rewrite (all changed)  k=8   tokens= 138  plain passes= 138  speculative passes= 118  speedup x1.2
full rewrite (all changed)  k=32  tokens= 138  plain passes= 138  speculative passes= 118  speedup x1.2</pre>
<p>For a small edit (a constant changed and a two-line check inserted), 165 output tokens need 165 passes the plain way and 39 to 48 with copying: about 3.4 to 4.2 times fewer. Almost all the remaining passes are spent on the inserted lines, which nothing in the old file can predict. Upper-casing the whole file changes nearly every word, and the saving drops to 1.2 times, from copying whitespace and punctuation. Two cautions: a verify pass over many tokens is not quite free, so fewer passes is not the same as proportionally less time; and Cursor's ~13× comes from a real 70B model on real edits, which this toy does not measure. What it does show is why the method fits apply so well: an apply edit usually leaves most of the file alone.</p>
<h4>What they changed and why</h4>
<ul>
<li><b>From GPT-4 to their own model.</b> Cursor previously ran speculative edits on GPT-4. The custom 70B is about 9× faster than that deployment. Speculative edits needed control over decoding, which the post says Anthropic's models could not offer and gpt-4o did not yet.</li>
<li><b>From diffs to full rewrites</b>, then speculation to win back the speed full rewrites cost.</li>
<li><b>From real data only to mostly synthetic data</b>, because real apply examples were scarce while cmd-k prompts were plentiful.</li>
</ul>
<h4>Trade-offs</h4>
<ul>
<li><b>Accuracy vs speed:</b> a full rewrite is the accurate choice, and normally the slow one; speculation removes most of the cost only when edits are small relative to the file.</li>
<li><b>Owning a model:</b> faster and controllable, but Cursor now trains, evaluates and serves it, and depends on Fireworks supporting custom decoding.</li>
<li><b>Judge bias:</b> grading with Claude-3 Opus is convenient and agreed with humans on a small check, but may favour Claude-written outputs.</li>
<li><b>File length:</b> the eval stops at 400 lines. The post lists long-context training up to 2,500-line files as future work, and notes that naive linear scaling of RoPE positions works poorly.</li>
</ul>
<h4>What the post does not say</h4>
<ul>
<li>How many tokens are speculated per step, how often guesses are accepted, or how the algorithm re-aligns with the original after an insertion.</li>
<li>The fine-tuned model's numeric eval scores (shown only in charts), and gpt-4o-diff's score.</li>
<li>Which dataset is the 80 and which the 20 in the training mix, and how large the datasets are.</li>
<li>Hardware, cost per apply, or which files the speed figures were measured on.</li>
<li>What Cursor runs today: the post is from May 2024. Its future work was distilling into Llama-3-8B, longer files, and on-policy RL on data from the new model.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Use a strong model to produce edit snippets in chat, as Cursor does.</li>
<li>Serve an open code model with vLLM and turn on n-gram (prompt lookup) speculative decoding, which proposes draft tokens by matching text already in the prompt: here, the original file (AI Module 7, lesson 5).</li>
<li>Prompt it with the file, the chat and the snippet; ask for the complete new file.</li>
<li>Measure characters per second with speculation on and off, and check exact-match against 30 hand-made target files before thinking about fine-tuning.</li>
<li>Only if quality is short, fine-tune on synthetic pairs made the way Cursor did, downsampling tiny files and no-ops.</li>
</ol>`,
  prod: `<h4>Lessons to apply at work</h4>
<ul>
<li><b>Split planning from applying.</b> Use the expensive model to decide; use a cheap, fast or deterministic step to carry it out.</li>
<li><b>Choose the output format the model is good at</b> (whole file, not line-numbered diffs), then fix the speed with decoding, not with a worse format.</li>
<li><b>Exploit what you already know about the output.</b> When most of the answer is copied from the input, prompt-lookup or speculative decoding is close to free speed.</li>
<li><b>Synthetic data can bootstrap a niche model</b> if you downsample the trivial cases.</li>
<li><b>Calibrate the judge against your own ratings</b>, and say out loud which way it may be biased.</li>
</ul>
<h4>Mapping to source-to-pay</h4>
<p>Procurement is full of "mostly unchanged" outputs: a contract redline, an updated supplier catalog file, a PO amendment, a revised policy. The same split works: a strong model decides the change ("move payment terms to 45 days, add a late-delivery clause"), and the application step rewrites the document with the original as the draft, either with prompt-lookup decoding on a self-hosted model or, better still where structure allows, with deterministic code that applies a structured edit. Harvey's document agent (AI Module 10, lesson 24) takes that second route.</p>
<div class="say"><b>Say it in an interview:</b> "Cursor's 2024 instant-apply post splits editing into two jobs. A frontier model plans the change in chat; a separate fine-tuned Llama-3-70B applies it by rewriting the whole file, because diffs give the model fewer tokens to think in, are rare in training data and need line numbers models get wrong. Full rewrites are slow, so they use speculative edits: instead of a draft model, the original file is the guess, and the big model confirms many copied tokens in one forward pass, generating only the changed parts token by token. That reaches about 1,000 tokens per second, roughly 13 times faster than vanilla Llama-3-70B and 9 times faster than their old GPT-4 setup, served on Fireworks. They trained on GPT-4-generated synthetic data and evaluated about 450 edits with Claude-3 Opus as judge, while admitting the judge may favour Claude. The general lesson: if most of your output is your input, make the input the draft."</div>
<p><b>Next:</b> Cursor applies edits to code by rewriting text. Legal documents in Word cannot be treated as plain text without breaking formatting and tracked changes. AI Module 10, lesson 24 shows how Harvey moved from a one-shot pipeline to an agent that edits an in-memory document through tools.</p>`,
  quiz: [
    { q: "Why did Cursor have its apply model rewrite the whole file instead of producing a diff?", o: ["Diffs are too long", "Diffs give the model fewer tokens to think in, are rarer in training data, and need line numbers models get wrong", "Fireworks cannot serve diffs", "Full rewrites use fewer GPU hours"], a: 1, why: "These are the three reasons the post gives. The cost of full rewrites, speed, is then won back with speculative edits." },
    { q: "In speculative edits, where do the guessed (draft) tokens come from?", o: ["A small draft model", "The original file being edited, via a deterministic algorithm", "A cache of earlier edits", "The frontier chat model"], a: 1, why: "For code edits the original file is a strong prior on the output, so no draft model is needed; the big model confirms many copied tokens in one forward pass." },
    { q: "What does the ~13× speedup compare?", o: ["Fine-tuned 70B with speculative edits vs vanilla Llama-3-70B inference", "Cursor vs GitHub Copilot", "Llama-3-8B vs Llama-3-70B", "GPT-4o vs Claude-3 Opus"], a: 0, why: "~13× is against vanilla 70B inference; ~9× is against their previous GPT-4 speculative-edits deployment; 4–5× against the next fastest model." },
    { q: "Why did the author warn about the eval scores?", o: ["The eval set was too large", "The grader was Claude-3 Opus, so scores likely favour outputs of Claude models", "Humans graded inconsistently", "Files were longer than 400 lines"], a: 1, why: "Opus was chosen because it agreed with the team's ratings better than GPT-4-Turbo or GPT-4o, but the author notes a likely bias toward Claude outputs." },
    { q: "In the lesson's simulation, why does upper-casing a whole file get almost no speedup?", o: ["The file is too short", "Nearly every token differs from the original, so copied guesses are rejected and most tokens are generated one at a time", "k is too small", "Speculation only works on Python"], a: 1, why: "Speculative edits pay off when the output is mostly the input. A small edit gave 3.4–4.2× fewer passes; a full rewrite gave 1.2×." }
  ]
},
{
  t: "Harvey: an agent for complex legal document drafting and editing",
  zero: `<p>A lawyer opens a 40-page supplier agreement in Word and asks: <i>make the payment and liability terms more favourable to us, and renumber the schedules</i>. The answer must come back as tracked changes in the same document, with every bold word, numbered list, table and style intact, because the other side's lawyers will read the redline line by line. Text that is right but breaks the formatting is useless.</p>
<p>The source is <b>"Building an Agent for Complex Document Drafting and Editing"</b> by Aadil Manazir and Scott Werwath on Harvey's blog (24 March 2026). Harvey builds AI for legal work. The post describes replacing a one-shot editing pipeline with a tool-using agent that edits an in-memory copy of the document.</p>
<p>Why it is hard: a .docx file is OOXML, a set of XML files. Making one word bold splits a paragraph into three separate "runs" of text. List numbers are not stored with the text at all; they live in a separate <code>numbering.xml</code> file and are worked out when the document is displayed. So a model that "just edits the text" can easily break the document.</p>
<div class="tbl"><table><thead><tr><th>What</th><th>Number (as stated)</th><th>What it measures</th></tr></thead><tbody>
<tr><td>Load on each first-generation sub-agent</td><td>over 16 requirements in a single shot</td><td>Things one model call had to get right at once, such as exact paragraph indexing and tracked-change handling</td></tr>
<tr><td>Edit accept rate</td><td>+40% relative</td><td>Share of the agent's edits users accept, new system vs previous system (how it is measured is not described)</td></tr>
<tr><td>Usage</td><td>+70%</td><td>Average queries per weekly active user</td></tr>
</tbody></table></div>
<div class="callout key"><b>The whole idea:</b> do not make the model track document state. Deterministic code owns the XML, the numbering and the diff; the model only reasons about legal text through a few focused tools, and checks its own work by reading a diff. Harvey's diagnosis of the old design was that it asked the model to be "both a legal reasoning engine and a state machine simultaneously" (Harvey, March 2026).</div>
<p>This lesson contrasts the two generations, walks the new agent in data-flow order, runs a small Python version of the original-plus-working-copy pattern with sub-agent merging, and ends with what the post leaves out.</p>`,
  fig: {
    svg: `<svg viewBox="0 0 720 430" role="img" aria-label="Harvey's document agent: a lawyer sends a request and a docx, a proprietary OOXML library parses it into an immutable original and a mutable working copy, an agent with a reduced text view reads and searches it with context from Vault, web and uploads, edits the working copy through tools while code handles the XML, reviews its own changes with get_diff, sends large jobs to sub-agents on isolated copies, and an edit generator diffs original against working copy into tracked changes; accept rate rose 40 percent relative">
<g data-s="1"><use href="#i-person" x="24" y="36" width="44" height="44" class="ico"/><text class="t-l" x="46" y="102" text-anchor="middle">Lawyer</text><text class="t-n" x="12" y="120">request + .docx</text></g>
<g data-s="2"><path class="ar" d="M78 60 L136 62"/><rect class="n" x="140" y="28" width="170" height="76" rx="10"/><use href="#i-gear" x="148" y="46" width="36" height="36" class="ico"/><text class="t-l" x="246" y="60" text-anchor="middle">Parse</text><text class="t-n" x="246" y="84" text-anchor="middle">full OOXML</text><path class="ar" d="M314 66 L536 66"/><text class="t-n" x="425" y="56" text-anchor="middle">in-memory doc</text><rect class="n" x="540" y="28" width="150" height="76" rx="10"/><use href="#i-doc" x="546" y="48" width="28" height="28" class="ico"/><text class="t-l" x="632" y="60" text-anchor="middle">Original</text><text class="t-n" x="632" y="84" text-anchor="middle">immutable</text></g>
<g data-s="3"><path class="ar" d="M615 106 L615 166"/><text class="t-n" x="622" y="142">copy</text><rect class="n-ai" x="540" y="170" width="150" height="84" rx="10"/><use href="#i-doc" x="546" y="194" width="28" height="28" class="ico-ai"/><text class="t-l" x="634" y="204" text-anchor="middle">Working</text><text class="t-n" x="634" y="226" text-anchor="middle">mutable</text></g>
<g data-s="4"><rect class="n-ai" x="280" y="170" width="190" height="84" rx="10"/><use href="#i-llm" x="290" y="192" width="38" height="38" class="ico-ai"/><text class="t-l" x="400" y="200" text-anchor="middle">Agent</text><text class="t-n" x="400" y="222" text-anchor="middle">reduced view</text><text class="t-n" x="400" y="240" text-anchor="middle">read · search</text><use href="#i-db" x="40" y="176" width="40" height="40" class="ico"/><text class="t-b" x="60" y="236" text-anchor="middle">Vault · web</text><text class="t-n" x="60" y="254" text-anchor="middle">uploads</text><path class="ar" d="M96 204 L276 208"/><text class="t-n" x="186" y="194" text-anchor="middle">small: read all</text><text class="t-n" x="186" y="228" text-anchor="middle">large: search</text></g>
<g data-s="5"><path class="ar" d="M474 196 L536 196"/><text class="t-n" x="505" y="188" text-anchor="middle">edit</text><text class="t-n" x="615" y="246" text-anchor="middle">code does XML</text></g>
<g data-s="6"><path class="ar-d" d="M536 232 L474 232"/><text class="t-n" x="505" y="270" text-anchor="middle">get_diff</text></g>
<g data-s="7"><path class="ar-d" d="M300 258 L190 312"/><rect class="n" x="36" y="328" width="190" height="88" rx="10"/><rect class="n" x="30" y="322" width="190" height="88" rx="10"/><rect class="n" x="24" y="316" width="190" height="88" rx="10"/><use href="#i-stack" x="32" y="334" width="32" height="32" class="ico"/><text class="t-l" x="138" y="344" text-anchor="middle">Sub-agents</text><text class="t-n" x="138" y="366" text-anchor="middle">own copies</text><text class="t-n" x="138" y="384" text-anchor="middle">conflicts →</text><text class="t-n" x="138" y="400" text-anchor="middle">orchestrator</text><text class="t-n" x="262" y="300">large jobs</text></g>
<g data-s="8"><path class="ar" d="M615 258 L615 312"/><path class="ar-d" d="M690 50 L708 50 L708 356 L694 356"/><rect class="n" x="540" y="316" width="150" height="88" rx="10"/><text class="t-l" x="615" y="344" text-anchor="middle">Edit generator</text><text class="t-n" x="615" y="366" text-anchor="middle">original vs</text><text class="t-n" x="615" y="384" text-anchor="middle">working diff</text></g>
<g data-s="9"><path class="ar" d="M536 360 L504 360"/><rect class="n-ok" x="300" y="316" width="200" height="104" rx="10"/><use href="#i-check" x="308" y="336" width="32" height="32" class="ico-ok"/><text class="t-l" x="420" y="342" text-anchor="middle">Tracked changes</text><text class="t-n" x="420" y="364" text-anchor="middle">Word: OfficeJS</text><text class="t-n" x="420" y="384" text-anchor="middle">+40% accept rate</text><text class="t-n" x="420" y="404" text-anchor="middle">+70% queries/WAU</text></g>
</svg>`,
    steps: [
      "A lawyer asks for a drafting or editing task on a Word document, from Harvey's Word Add-In or its web app.",
      "A proprietary library with full OOXML support parses the .docx into a mutable document held in memory. A snapshot of the original is kept and never changed.",
      "All edits go to a separate working copy. The original stays as the reference to compare against.",
      "The agent sees a reduced form of the XML that keeps the legal text first and only the minimal markup it needs. It reads small documents in full and only searches large ones, and can pull context from Vault, the web and uploaded files.",
      "The agent edits through focused tools. Deterministic code, not the model, handles the XML, the document state and the edit generation, so runs and list numbering are handled by code.",
      "A get_diff tool shows the agent its changes against the original, so it can review its own work. Review prompts target failure patterns found in customer feedback, such as broken formatting and tracked-change handling.",
      "Large jobs go to sub-agents, each with its own isolated copy of the document, working in parallel. Edits that do not conflict merge automatically; conflicts go to an orchestrator agent.",
      "An edit generator diffs the original against the working copy and turns the difference into structured edits.",
      "In Word, the edits are applied through OfficeJS as tracked changes via a word-level diff; the web app uses a docx service that produces an edited file. Against the previous system, edit accept rate rose 40% (relative) and queries per weekly active user rose 70%."
    ],
    cap: "Parse into an immutable original + a working copy → the agent reads, searches and edits through tools while code owns the XML → get_diff self-review → sub-agents for large jobs → edit generator → tracked changes."
  },
  how: `<h4>Generation 1: a one-shot pipeline</h4>
<p>An orchestrator read the whole document, made an edit plan, split the document into chunks and sent each chunk to a one-shot sub-agent, all running in parallel. Each sub-agent had to satisfy over 16 requirements in one call. The post names four: exact paragraph indexing, regenerating whole paragraphs, understanding existing tracked changes, and respecting chunk boundaries. It adds another: for lists, the model had to invent a unique list key mid-output so later list items could link to it. The post's verdict is that each new capability made the existing ones more fragile (AI Module 6, lesson 3).</p>
<p>The post also mentions that full document editing shipped in Harvey's Word Add-In in September 2025, without saying which generation that release used.</p>
<h4>Alternatives they rejected</h4>
<ul>
<li><b>Claude's Docx skill:</b> too slow, and lower quality for the kinds of edits Harvey's users needed.</li>
<li><b>python-docx:</b> incomplete OOXML support and no longer actively maintained (AI Module 4, lesson 3 covers loading documents and why format support matters).</li>
</ul>
<h4>Generation 2: the agent, in data-flow order</h4>
<p>Two principles: the legal text comes first, and the model iterates on the document in memory.</p>
<ol>
<li><b>Parse.</b> Harvey's own library, with full OOXML support, turns the .docx into a mutable in-memory document.</li>
<li><b>Two copies.</b> An immutable snapshot of the original, and a mutable working copy that receives all edits.</li>
<li><b>A reduced view for the model.</b> Most of the XML is noise for answering a legal question, so the agent sees a reduced representation, with only the minimal markup needed to preserve the document's structure (AI Module 2, lesson 8).</li>
<li><b>Read, search, gather context.</b> Focused tools to read, search, retrieve context and edit (AI Module 6, lesson 2). Context gathering depends on size: small documents encourage a full read, large ones get search-only access (AI Module 6, lesson 14). The agent can also pull context from Harvey's Vault, web sources and uploaded files (AI Module 4).</li>
<li><b>Edit through tools; code owns state.</b> XML handling, state management and edit generation stay in deterministic code. The post says the agent can now do multi-step operations over lists, tables and styles without breaking existing formatting.</li>
<li><b>Self-review with <code>get_diff</code>.</b> The agent can view its changes relative to the original and is prompted to check for specific problems drawn from customer feedback, for example broken formatting and tracked-change handling (AI Module 6, lesson 10).</li>
<li><b>Sub-agents for large jobs.</b> Each sub-agent gets an isolated copy of the document and works in parallel, which the post says improves latency. Non-conflicting edits are merged automatically; conflicts are surfaced to an orchestrator agent to resolve (AI Module 6, lesson 15).</li>
<li><b>Edit generator.</b> Diffs the original against the working copy to produce structured edits.</li>
<li><b>Output.</b> In the Word Add-In, edits are applied through OfficeJS (Microsoft's JavaScript API for Office add-ins) and become tracked changes via a word-level diff. In the web app, a docx service applies them and produces the edited file. Tracked changes keep a human in control of every edit (AI Module 6, lesson 7).</li>
</ol>
<h4>Which course lesson teaches each part</h4>
<div class="tbl"><table><thead><tr><th>Component</th><th>Technique</th><th>Where the course teaches it</th></tr></thead><tbody>
<tr><td>Gen 1 pipeline → Gen 2 agent</td><td>Workflows vs agents</td><td>AI Module 6, lesson 3</td></tr>
<tr><td>Parsing .docx</td><td>Loading documents</td><td>AI Module 4, lesson 3</td></tr>
<tr><td>Read, search and edit tools</td><td>Designing good tools; the agent loop</td><td>AI Module 6, lessons 1 and 2</td></tr>
<tr><td>Reduced view; read-all vs search-only</td><td>Context engineering, long-running context</td><td>AI Module 2, lesson 8; AI Module 6, lesson 14</td></tr>
<tr><td><code>get_diff</code> self-review</td><td>Building a reliable agent</td><td>AI Module 6, lesson 10</td></tr>
<tr><td>Sub-agents with isolated copies</td><td>Sub-agents and orchestrator–worker</td><td>AI Module 6, lessons 9 and 15</td></tr>
<tr><td>Tracked changes for review</td><td>Safe actions and approvals</td><td>AI Module 6, lesson 7</td></tr>
<tr><td>Accept rate, queries per WAU</td><td>Monitoring in production</td><td>AI Module 5, lesson 8</td></tr>
</tbody></table></div>`,
  code: [{
    t: "Immutable original + working copy, word-level tracked changes, and sub-agents with auto-merge and conflicts (plain Python; tool calls are SCRIPTED, the contract is sample text)",
    lang: "python",
    src: "# Immutable original + mutable working copy + an edit generator that turns the\n# difference into word-level tracked changes; then two sub-agents on isolated copies\n# with auto-merge and conflict detection. Agent \"decisions\" are SCRIPTED tool calls\n# (no model). The document is a labelled sample, not a real contract.\nimport copy, difflib\n\nORIGINAL = (  # paragraph id -> text; real .docx runs/numbering would live in deterministic code\n    (\"p1\", \"1. Term. This Agreement starts on the Effective Date and lasts 12 months.\"),\n    (\"p2\", \"2. Payment. Buyer shall pay each undisputed invoice within 60 days of receipt.\"),\n    (\"p3\", \"3. Liability. Supplier's total liability is capped at the fees paid in the prior 12 months.\"),\n    (\"p4\", \"4. Governing law. This Agreement is governed by the laws of England.\"),\n)\n\nclass Doc:\n    def __init__(self, paras): self.paras = dict(paras); self.order = [p for p, _ in paras]\n    # --- the agent's focused tools: it never touches XML, only text ---\n    def search(self, word): return [p for p in self.order if word.lower() in self.paras[p].lower()]\n    def replace(self, pid, old, new):\n        assert old in self.paras[pid], f\"{old!r} not in {pid}\"   # tool refuses bad edits\n        self.paras[pid] = self.paras[pid].replace(old, new, 1)\n\ndef edit_generator(original, working):\n    \"\"\"Diff original vs working copy into word-level tracked changes.\"\"\"\n    edits = []\n    for pid in original.order:\n        a, b = original.paras[pid].split(), working.paras[pid].split()\n        for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b).get_opcodes():\n            if op != \"equal\":\n                edits.append((pid, \" \".join(a[i1:i2]) or \"-\", \" \".join(b[j1:j2]) or \"-\"))\n    return edits\n\ndef get_diff(original, working):           # what the agent reads to review its own work\n    return [f\"  {pid}: delete [{d}] insert [{i}]\" for pid, d, i in edit_generator(original, working)]\n\noriginal = Doc(ORIGINAL)                    # never mutated\n\n# --- single agent: \"make payment terms supplier-friendly\" (scripted tool calls) ---\nwork = copy.deepcopy(original)\nhits = work.search(\"pay\")\nwork.replace(\"p2\", \"60 days\", \"30 days\")\nprint(\"search('pay') ->\", hits)\nprint(\"get_diff (self-review):\", *get_diff(original, work), sep=\"\\n\")\n\n# --- two sub-agents on isolated copies, then merge ---\na, b = copy.deepcopy(original), copy.deepcopy(original)\na.replace(\"p2\", \"60 days\", \"45 days\")                 # sub-agent A: payment section\na.replace(\"p4\", \"England\", \"India\")                   # sub-agent A: governing law\nb.replace(\"p3\", \"prior 12 months\", \"prior 24 months\") # sub-agent B: liability\nb.replace(\"p2\", \"undisputed \", \"\")                    # sub-agent B also touches p2\n\nea, eb = edit_generator(original, a), edit_generator(original, b)\ntouched_a, touched_b = {e[0] for e in ea}, {e[0] for e in eb}\nconflicts = sorted(touched_a & touched_b)\nmerged = copy.deepcopy(original)\nfor pid in original.order:\n    if pid in conflicts: continue\n    src = a if pid in touched_a else b if pid in touched_b else original\n    merged.paras[pid] = src.paras[pid]\nprint(\"\\nsub-agent A edits:\", ea)\nprint(\"sub-agent B edits:\", eb)\nprint(\"auto-merged:\", sorted((touched_a | touched_b) - set(conflicts)), \" conflicts -> orchestrator:\", conflicts)\nprint(\"tracked changes after merge:\", *get_diff(original, merged), sep=\"\\n\")\n"
  }],
  deep: `<h4>A scripted run of the pattern</h4>
<p>The code above uses paragraphs of plain text instead of OOXML and scripted tool calls instead of a model, but it has the same moving parts: an original that is never mutated, a working copy edited only through tools that refuse bad edits, an edit generator that turns the difference into word-level changes, a <code>get_diff</code> view for self-review, and two sub-agents on isolated copies. Real output:</p>
<pre class="snip">search('pay') -&gt; ['p2']
get_diff (self-review):
  p2: delete [60] insert [30]

sub-agent A edits: [('p2', '60', '45'), ('p4', 'England.', 'India.')]
sub-agent B edits: [('p2', 'undisputed', '-'), ('p3', '12', '24')]
auto-merged: ['p3', 'p4']  conflicts -&gt; orchestrator: ['p2']
tracked changes after merge:
  p3: delete [12] insert [24]
  p4: delete [England.] insert [India.]</pre>
<p>The single agent's whole change is one word-level edit, exactly what a reviewer wants to see as a tracked change. In the parallel run, sub-agent A changed the payment days and the governing law, sub-agent B the liability cap and also the payment clause. Paragraphs touched by only one sub-agent (p3, p4) merge automatically; p2, touched by both, is held for the orchestrator instead of letting one edit silently overwrite the other. Our conflict rule is per paragraph; the post does not say at what granularity Harvey detects conflicts.</p>
<h4>What changed between generations, and why</h4>
<ul>
<li><b>Responsibility moved from the model to code.</b> Gen 1 asked each call to track paragraph indexes, chunk boundaries, tracked changes and list keys while also reasoning about law. Gen 2 gives state to code and reasoning to the model.</li>
<li><b>One shot became a loop.</b> The agent reads, edits, checks the diff and edits again, instead of having to be right first time.</li>
<li><b>Fixed chunks became tool-driven reading.</b> The agent decides what to read or search instead of receiving a pre-cut chunk.</li>
<li><b>Parallelism stayed, but with isolation and merge.</b> Sub-agents still run in parallel, now on separate copies, with conflicts escalated.</li>
</ul>
<h4>Trade-offs</h4>
<ul>
<li><b>Latency is now variable.</b> The post says simple queries return fast and complex ones take the time they need. That is better for quality, but harder to promise a response time.</li>
<li><b>Owning the document library.</b> Full OOXML support is a large piece of software to build and maintain; they chose it over an unmaintained open-source library and a general-purpose skill.</li>
<li><b>Merge complexity.</b> Parallel sub-agents need conflict detection and an orchestrator to resolve conflicts.</li>
</ul>
<h4>What the post does not say</h4>
<ul>
<li>Which models are used, for the agent, the sub-agents or the orchestrator.</li>
<li>How edit accept rate is measured, over what period, or what the baseline value was; the +40% is relative.</li>
<li>Any latency, cost or token figures.</li>
<li>How quality is evaluated offline, if at all.</li>
<li>How Gen 2 handles list numbering in detail, what exactly the reduced representation keeps, or the size threshold between full read and search-only.</li>
<li>How conflicts are detected (per paragraph, per run, per character) and how often they happen.</li>
</ul>
<h4>How you would build a small version</h4>
<ol>
<li>Parse a .docx into paragraphs with stable IDs (for a prototype, python-docx is fine; Harvey's reasons to avoid it matter at scale).</li>
<li>Keep the original; give the agent four tools: <code>read(range)</code>, <code>search(text)</code>, <code>replace(pid, old, new)</code> (fails if <code>old</code> is not found) and <code>get_diff()</code>.</li>
<li>Loop: the model edits, calls <code>get_diff</code>, and fixes anything that breaks a checklist (numbering intact, no deleted defined terms, no formatting lost).</li>
<li>Generate word-level changes from original vs working copy, and write them out as tracked changes for human review.</li>
<li>Measure accept rate per edit on 20 real redline requests, the same online metric Harvey reports.</li>
</ol>`,
  prod: `<h4>Lessons to apply at work</h4>
<ul>
<li><b>Never make the model the state machine.</b> If the task has state (indexes, numbering, workflow status), keep it in code and give the model tools that read and change it.</li>
<li><b>Keep an immutable original</b> and derive the output by diffing. It makes review, undo and self-checking easy.</li>
<li><b>Give the agent a diff to review</b>, with a checklist built from real customer complaints.</li>
<li><b>Match context strategy to document size:</b> read small documents fully; search large ones.</li>
<li><b>Parallel agents need isolation plus merge rules</b>, with conflicts escalated, not overwritten.</li>
<li><b>Report an online metric users feel</b>, such as edit accept rate, not just an offline score.</li>
</ul>
<h4>Mapping to source-to-pay</h4>
<p>Contract redlining is part of procurement: master service agreements, supplier NDAs and statements of work arrive as Word files and go back as tracked changes. A buyer's playbook ("payment terms at least 45 days, liability cap at 12 months of fees, our governing law") becomes the agent's review checklist; the agent searches the supplier's paper for each clause, edits a working copy, checks its diff against the playbook, and returns tracked changes for the category manager or legal to accept or reject. The same "code owns state" rule applies across source-to-pay: the PO and invoice lifecycle is a state machine in code, and the model only drafts, classifies or explains (AI Module 10, lessons 2 and 4).</p>
<div class="say"><b>Say it in an interview:</b> "Harvey rebuilt its Word editing feature after the first version hit a wall. Gen 1 was an orchestrator that chunked the document and sent each chunk to a one-shot sub-agent that had to satisfy over 16 requirements at once: paragraph indexes, tracked changes, chunk boundaries, even inventing list keys mid-output. Their diagnosis was that the model was acting as both legal reasoner and state machine. Gen 2 parses the .docx with their own OOXML library into an in-memory document, keeps an immutable original and a working copy, and gives an agent a reduced text view with tools to read, search, edit and call get_diff to review its own changes. Code owns the XML and the edit generation; large jobs fan out to sub-agents on isolated copies, with conflicts going to an orchestrator. Output is word-level tracked changes in Word. Edit accept rate went up 40% relative, and queries per weekly user up 70%. The post doesn't name the models or give latency or cost."</div>
<p><b>Next:</b> Stripe, Cursor and Harvey all leaned on large models for judgement. AI Module 10, lesson 25 asks the cost question directly: how Airbnb matched frontier-model quality on classification tasks at about 1% of the cost with fine-tuned smaller models.</p>`,
  quiz: [
    { q: "What did Harvey identify as the root problem of its first-generation editor?", o: ["The model was too small", "The model had to act as both a legal reasoning engine and a state machine at once", "Word documents were too long to fit in context", "Users did not trust tracked changes"], a: 1, why: "Each one-shot sub-agent had to satisfy over 16 requirements in a single call, so every new feature made the others more fragile." },
    { q: "Why can a model not simply edit the text of a .docx safely?", o: ["Word files are encrypted", "OOXML splits text into runs (bolding one word makes three) and stores list numbering separately in numbering.xml", "Word only accepts ASCII", "Tracked changes are stored as images"], a: 1, why: "Formatting and numbering live in XML structure that plain text editing breaks; Gen 2 leaves this to deterministic code." },
    { q: "What does the get_diff tool do?", o: ["Compares two contracts from different suppliers", "Shows the agent its changes against the original so it can review its own work", "Generates the final tracked changes in Word", "Detects conflicts between sub-agents"], a: 1, why: "It is a self-review tool; review prompts target failure patterns from customer feedback, such as broken formatting." },
    { q: "How does the agent's context-gathering strategy depend on document size?", o: ["It always reads the whole document", "Small documents encourage a full read; large ones get search-only access", "Large documents are summarised first", "It never reads, only searches"], a: 1, why: "This keeps the context window manageable on long documents while letting short ones be read fully." },
    { q: "Which figure does the post report?", o: ["Median latency per edit", "Cost per document", "Edit accept rate up 40% relative to the previous system", "The model used for sub-agents"], a: 2, why: "The post reports +40% relative edit accept rate and +70% average queries per weekly active user; it gives no latency, cost or model names." }
  ]
},
{
  t: "Airbnb: frontier quality at 1% of the cost (a fine-tuned small classifier against frontier models)",
  zero: `<p>People write a lot of content on Airbnb, and some of it breaks a policy. One policy is about <b>pricing and payment transparency</b>. Before a piece of content is published, a classifier reads it and decides whether it violates that policy; if it does, the content does not go live. (The post does not describe the policy in more detail or say which kinds of content are screened.) That classifier is the subject of this lesson, described on the Airbnb Tech Blog in November 2026 ("Frontier quality at 1% of the cost: a production benchmark of LLM classifiers", by Clay Gibson and Adel Elmalaha).</p>
<p><b>Why it is hard.</b> Three constraints pull against each other:</p>
<ul>
<li><b>Quality.</b> The distinctions are subtle, and precision matters most: a false positive stops legitimate content from being published.</li>
<li><b>Latency.</b> The classifier gates publication in real time, so a score must come back within <b>200 ms</b>.</li>
<li><b>Volume.</b> It is called <b>thousands of times per minute</b>, so cost per call multiplies quickly.</li>
</ul>
<p>The obvious choice in 2026 is to send each piece of text to a frontier model with a good prompt. Airbnb tested that against a small open-weight model it fine-tuned on its own labelled data. Here are the headline results, as the post states them (its held-out set has 10,000 weighted examples; quality is max F1, explained below):</p>
<div class="tbl"><table><thead><tr><th>Model</th><th>Max F1</th><th>Latency</th><th>Cost at production traffic (one GPU = 1x)</th></tr></thead><tbody>
<tr><td>Gemma4-E2B, off the shelf</td><td>0.563</td><td>not given separately</td><td>1x (same GPU)</td></tr>
<tr><td><b>Gemma4-E2B, fine-tuned with Airbnb's data</b></td><td><b>0.902</b></td><td><b>35 ms median, about 85 ms p99</b></td><td><b>1x</b></td></tr>
<tr><td>GPT-6.1 Sol, concise prompt (best proprietary model on that prompt)</td><td>0.884</td><td>about 900 ms median, multiple seconds p99</td><td>77x</td></tr>
<tr><td>Claude Sonnet 5.5, concise prompt</td><td>not given in the text</td><td>about 900 ms median, multiple seconds p99</td><td>174x</td></tr>
<tr><td>GPT-5.6 Sol, detailed 2,700-word prompt (best proprietary score overall)</td><td>0.901</td><td>slower than with the concise prompt</td><td>not given</td></tr>
<tr><td>TypeSafe's Jev (a "decision model" that returns a probability)</td><td>not given in the text</td><td>under 100 ms</td><td>4.6x</td></tr>
</tbody></table></div>
<p>A 2-billion-effective-parameter model, fine-tuned on hundreds of thousands of in-domain examples, matches the best frontier models on quality, answers about 25 times faster at the median, and costs about a hundredth as much at Airbnb's traffic. The post's own one-line verdict: "Fine-tuning moves the quality-latency frontier instead of trading along it" (Airbnb Tech Blog, November 2026).</p>
<p>A note on names: the research summary this course started from garbled some model names, so every name above was checked against the live post. The concise-prompt runner-up is GPT-6.1 Sol; the best detailed-prompt score belongs to GPT-5.6 Sol (0.901), with Claude Opus 5.5 at 0.899; the cost comparison uses Claude Sonnet 5.5, GPT-6.1 Sol and Jev. The figures that are not in the text (such as the 174x, 77x, 4.6x multiples and the precision/recall of the fine-tuned model) come from the post's charts and their descriptions.</p>
<div class="callout key"><b>This lesson shows</b> how the benchmark was set up and why each choice matters (the 200 ms budget, max F1, logprob scores, a single-GPU vLLM server), the cost model that makes a flat-cost GPU beat a per-token API above a break-even rate, why a 2,700-word prompt did not close the gap, the four conditions under which Airbnb says fine-tuning pays off, what the post does not say, and how to run the same benchmark on your own classifier.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 480" role="img" aria-label="Airbnb's policy classifier: content is scored by a fine-tuned Gemma4-E2B served on one GPU, the score is thresholded to publish or hold, and the benchmark compares it with frontier APIs on quality, latency and cost"><text class="t-s" x="16" y="26">PRODUCTION PATH (BUDGET 200 MS)</text><text class="t-s" x="16" y="282">THE BENCHMARK AGAINST IT</text><g data-s="1"><use href="#i-doc" x="44" y="52" width="44" height="44" class="ico"/><text class="t-l" x="66" y="118" text-anchor="middle">Content</text><text class="t-n" x="66" y="136" text-anchor="middle">thousands</text><text class="t-n" x="66" y="152" text-anchor="middle">of calls/min</text><path class="ar" d="M96 74 L150 74"/></g><g data-s="2"><rect class="n" x="154" y="170" width="170" height="80" rx="10"/><use href="#i-stack" x="164" y="180" width="34" height="34" class="ico"/><text class="t-l" x="262" y="198" text-anchor="middle">Labelled data</text><text class="t-n" x="239" y="222" text-anchor="middle">hundreds of thousands</text><text class="t-n" x="239" y="238" text-anchor="middle">de-identified examples</text><path class="ar-d" d="M239 168 L239 140"/><text class="t-n" x="250" y="160">GLOWC fine-tune</text></g><g data-s="3"><rect class="n-ai" x="154" y="36" width="170" height="102" rx="10"/><use href="#i-chip" x="164" y="46" width="34" height="34" class="ico-ai"/><text class="t-l" x="266" y="64" text-anchor="middle">Gemma4-E2B</text><text class="t-n" x="239" y="92" text-anchor="middle">vLLM 0.28.0 · 1 GPU</text><text class="t-n" x="239" y="110" text-anchor="middle">35 ms median</text><text class="t-n" x="239" y="128" text-anchor="middle">~85 ms p99</text></g><g data-s="4"><path class="ar" d="M326 79 L392 79"/><text class="t-n" x="359" y="70" text-anchor="middle">score</text><path class="n-ai" d="M440 49 L484 79 L440 109 L396 79 Z"/><text class="t-b" x="440" y="83" text-anchor="middle">threshold</text><path class="ar" d="M486 66 L560 44"/><rect class="n-ok" x="564" y="20" width="140" height="46" rx="10"/><text class="t-l" x="634" y="48" text-anchor="middle">Publish</text><path class="ar-w" d="M486 92 L560 116"/><rect class="n-warn" x="564" y="94" width="140" height="46" rx="10"/><text class="t-l" x="634" y="122" text-anchor="middle">Hold back</text><text class="t-s" x="634" y="160" text-anchor="middle">false positive = good</text><text class="t-s" x="634" y="176" text-anchor="middle">content blocked</text></g><g data-s="5"><rect class="n" x="16" y="296" width="210" height="96" rx="10"/><use href="#i-llm" x="26" y="306" width="34" height="34" class="ico"/><text class="t-l" x="140" y="326" text-anchor="middle">Frontier APIs</text><text class="t-n" x="121" y="354" text-anchor="middle">~900 ms median</text><text class="t-n" x="121" y="370" text-anchor="middle">verdict only: one</text><text class="t-n" x="121" y="386" text-anchor="middle">point, P 0.82 · R 0.96</text></g><g data-s="6"><rect class="n-ai" x="254" y="296" width="210" height="96" rx="10"/><use href="#i-check" x="264" y="306" width="34" height="34" class="ico-ai"/><text class="t-l" x="378" y="326" text-anchor="middle">Max F1</text><text class="t-n" x="359" y="354" text-anchor="middle">10k weighted held-out</text><text class="t-n" x="359" y="370" text-anchor="middle">E2B 0.563 → 0.902</text><text class="t-n" x="359" y="386" text-anchor="middle">best frontier 0.884</text></g><g data-s="7"><rect class="n-warn" x="492" y="296" width="212" height="112" rx="10"/><use href="#i-gear" x="502" y="306" width="34" height="34" class="ico-warn"/><text class="t-l" x="616" y="326" text-anchor="middle">Cost vs GPU</text><text class="t-n" x="598" y="352" text-anchor="middle">174x · 77x · 4.6x</text><text class="t-n" x="598" y="368" text-anchor="middle">break-even RPM</text><text class="t-n" x="598" y="384" text-anchor="middle">~15 · 30 · 500</text><text class="t-s" x="598" y="400" text-anchor="middle">Sonnet 5.5 · GPT-6.1 Sol · Jev</text></g><g data-s="8"><rect class="n" x="16" y="422" width="688" height="48" rx="10"/><use href="#i-doc" x="26" y="430" width="32" height="32" class="ico"/><text class="t-l" x="360" y="444" text-anchor="middle">Detailed 2,700-word prompt</text><text class="t-n" x="360" y="462" text-anchor="middle">every model +1.3 to +7.6 points · best 0.901 (GPT-5.6 Sol) · none passes 0.902</text></g></svg>`,
    steps: [
      "Content posted on Airbnb must follow its pricing and payment transparency policy. The classifier is called thousands of times per minute and gates publication, so a score must return within 200 ms.",
      "The training data: hundreds of thousands of de-identified, labelled examples from users who had not opted out of AI training. GLOWC, Airbnb's internal fine-tuning framework, turns an open-weight model into a classifier with them.",
      "The model is Gemma4-E2B, about 2 billion effective parameters, served with vLLM 0.28.0 on a single NVIDIA RTX Pro 6000 GPU. It returns a score in 35 ms at the median and about 85 ms at p99.",
      "The score comes from the model's log-probabilities, so Airbnb can choose the threshold: higher for more precision, lower for more recall. Precision matters most here, because a false positive blocks legitimate content.",
      "The comparison: frontier models called through vendor APIs. GPT-6.1 Sol and Claude Sonnet 5.5 take about 900 ms at the median and seconds at p99. They return a verdict, not a score, so each sits at one fixed point: GPT-6.1 Sol lands at precision 0.82, recall 0.96 with the concise prompt.",
      "Quality is max F1 on 10,000 weighted held-out examples. Fine-tuning lifts Gemma4-E2B from 0.563 to 0.902; the best proprietary model with the same concise prompt reaches 0.884.",
      "Cost: a GPU costs the same busy or idle; an API grows with traffic. Below about 15 RPM (Claude Sonnet 5.5), 30 RPM (GPT-6.1 Sol) or 500 RPM (Jev) the API is cheaper. At Airbnb's traffic they cost 174x, 77x and 4.6x the GPU.",
      "Could a better prompt close the gap? A detailed 2,700-word prompt raised every model by 1.3 to 7.6 points, but the best (GPT-5.6 Sol, 0.901) still did not pass the fine-tuned classifier's 0.902, and the longer prompt adds latency and cost."
    ],
    cap: "Airbnb's pricing-policy classifier: a fine-tuned Gemma4-E2B on one GPU returns a thresholdable score in 35 ms, matching frontier models on max F1 at roughly 1% of their cost at production traffic. Figures from the Airbnb Tech Blog, November 2026."
  },
  how: `<h4>The system and the benchmark, step by step (Airbnb Tech Blog, November 2026)</h4>
<ol>
<li><b>The task and its budget.</b> A production classifier screens content for violations of Airbnb's pricing and payment transparency policy. It is called thousands of times per minute and gates publication in real time, so the score must return within 200 ms. Precision matters most: a false positive stops legitimate content from going live. The post names other classification jobs at Airbnb that share this shape (flagging risky user content, working out why customers contact support, finding topics in reviews), but benchmarks only this one.</li>
<li><b>Training data.</b> The fine-tuned model was trained on hundreds of thousands of domain-specific examples, de-identified and drawn only from users who had not opted out of AI training. The post does not say how the labels were produced.</li>
<li><b>Fine-tuning with GLOWC.</b> GLOWC is an internal Airbnb framework that turns open-weight language (and vision-language) models into fast classifiers. It provides shared infrastructure for fine-tuning, batch inference and serving, so improvements reach every team's model. The base is <b>Gemma4-E2B</b>, a model with 2 billion effective parameters ("E2B"). The post does not say whether the whole model or an adapter (such as LoRA) was trained.</li>
<li><b>A score, not a verdict.</b> For open-weight models, Airbnb extracts log-probabilities to produce a score between 0 and 1. A score can be thresholded: move the threshold and you trade recall for precision without touching the prompt or the model. Most proprietary generative models return only True or False, so each gives one fixed precision/recall point; moving it means rewriting the prompt.</li>
<li><b>Serving.</b> Open-weight models are self-hosted with vLLM 0.28.0 on a single NVIDIA RTX Pro 6000 GPU. Models up to 12B parameters run in bfloat16; larger ones use public FP8 or NVFP4 (4-bit) checkpoints. Latency is server-side handling time, recorded by Airbnb's serving gateway. The fine-tuned classifier can handle thousands of requests per minute on that one GPU.</li>
<li><b>The candidates.</b> Four groups: off-the-shelf open-weight models (Gemma and Qwen families, up to Gemma4-31B), proprietary generative models through vendor APIs (including GPT-6.1 Sol, GPT-6 Luna, GPT-5.6 Sol, Claude Opus 5.5 and Claude Sonnet 5.5, run in low-thinking mode because more thinking did not meaningfully help), a decision model (TypeSafe's Jev, which returns a probability rather than generating text), and the fine-tuned Gemma4-E2B.</li>
<li><b>Two prompts.</b> Every model gets the same concise prompt of about 400 words. Each is also tested with a detailed prompt of about 2,700 words that describes every behaviour type with worked examples and common false positives.</li>
<li><b>The metric.</b> Max F1 on a held-out set of 10,000 weighted examples (the weights correct for how the set was sampled from production traffic). For models that return a score, Airbnb sweeps the threshold and reports the best F1; for verdict-only models it reports the F1 of the verdict. The post says it would normally prefer PR-AUC for imbalanced classification, but verdicts have no curve, and where PR-AUC was available it ranked the models almost identically. A subset of models was also checked on a larger set of 184,000 examples, and their max F1 was within 0.01 of the reported numbers.</li>
<li><b>The cost model.</b> API costs come from the tokens observed on the eval runs, priced at public list rates as of October 2026 (no negotiated discounts). Where cached input is discounted, the post assumes a 71% cache hit rate from the average shared prompt prefix, higher than Airbnb saw in practice, so the assumption favours the APIs. The GPU cost is a public cloud rental rate for one RTX Pro 6000, and every cost is shown as a multiple of it.</li>
</ol>
<h4>The results, grouped as the post groups them</h4>
<div class="tbl"><table><thead><tr><th>Group</th><th>What the post reports</th></tr></thead><tbody>
<tr><td>Open-weight, off the shelf</td><td>Many are under the latency budget; quality and latency both grow with size; quality plateaus well below the best: max F1 between 0.51 and 0.83 on the concise prompt (chart). GPT-6 Luna, the fastest proprietary generative model tested, was both slower and less accurate than Gemma4-31B on one GPU.</td></tr>
<tr><td>Proprietary generative</td><td>0.84 to 0.88 max F1 on the concise prompt (chart); GPT-6.1 Sol best at 0.884, GPT-5.6 Sol 0.872. GPT-6.1 Sol and Claude Sonnet 5.5 take about 900 ms at the median, multiple seconds at p99.</td></tr>
<tr><td>Decision model (Jev)</td><td>The most accurate off-the-shelf model under 100 ms. Not held back by token generation, and thresholdable.</td></tr>
<tr><td>Fine-tuned Gemma4-E2B</td><td>Max F1 0.902 (from 0.563 before fine-tuning); precision 0.899, recall 0.906, PR-AUC 0.968 (table image); 35 ms median latency in the text (the chart description says 36 ms), about 85 ms p99.</td></tr>
<tr><td>Detailed prompt</td><td>Every model gains 1.3 to 7.6 points; proprietary models gain one to three points and roughly match the fine-tuned classifier at much higher latency (best: GPT-5.6 Sol 0.901, Claude Opus 5.5 0.899, GPT-6.1 Sol 0.898). Small open-weight models stay between 0.58 and 0.85.</td></tr>
<tr><td>Cost</td><td>At thousands of RPM, frontier models on the concise prompt cost two orders of magnitude more than one GPU (Claude Sonnet 5.5 174x, GPT-6.1 Sol 77x); the detailed prompt adds 20 to 40%. Jev costs 4.6x, and about four times more with the detailed prompt because its API has no cached-input discount. GPT-6 Luna costs about the same as Jev.</td></tr>
</tbody></table></div>
<h4>Each technique and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Technique in Airbnb's benchmark</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Deciding between prompting, RAG and fine-tuning</td><td>AI Module 9, lesson 1</td></tr>
<tr><td>Supervised fine-tuning data; a fine-tune end to end</td><td>AI Module 9, lessons 3 and 6</td></tr>
<tr><td>LoRA, an option the post does not confirm</td><td>AI Module 9, lesson 4</td></tr>
<tr><td>Evaluating a fine-tuned model</td><td>AI Module 9, lesson 7</td></tr>
<tr><td>Precision, recall, F1 and imbalanced data</td><td>AI Module 5, lesson 3</td></tr>
<tr><td>Log-probabilities as a score (logits and softmax)</td><td>AI Module 3, lesson 6</td></tr>
<tr><td>Small models, and why architecture changes speed</td><td>AI Module 3, lesson 9</td></tr>
<tr><td>Serving open models with vLLM</td><td>AI Module 7, lesson 6</td></tr>
<tr><td>FP8 and 4-bit checkpoints</td><td>AI Module 7, lesson 7</td></tr>
<tr><td>Self-host or API, and the break-even rate</td><td>AI Module 7, lesson 8</td></tr>
<tr><td>Cost per call; prompt caching discounts</td><td>AI Module 7, lesson 3; AI Module 2, lesson 9</td></tr>
<tr><td>Latency: median versus p99</td><td>AI Module 7, lesson 5</td></tr>
<tr><td>Moderation classifiers as guardrails</td><td>AI Module 8, lesson 5</td></tr>
</tbody></table></div>`,
  code: [
    { t: "Break-even between one GPU and a per-token API, from the post's rounded figures (plain Python, no model; real output below)", lang: "Python", src: String.raw`# Break-even between one self-hosted GPU (flat daily cost) and a pay-per-token API
# (cost grows linearly with traffic). Inputs are the rounded figures Airbnb's post
# reports; everything is in units of "one GPU-day". Nothing here calls a model.
GPU_DAY = 1.0
reported = {                      # model: (break-even RPM, cost multiple at production traffic)
    "Claude Sonnet 5.5": (15, 174),
    "GPT-6.1 Sol":       (30, 77),
    "TypeSafe Jev":      (500, 4.6),
}

def api_cost(rpm, breakeven_rpm):
    # linear: the API costs exactly one GPU-day at its break-even rate
    return GPU_DAY * rpm / breakeven_rpm

print("model               cost per RPM   implied production RPM")
for name, (be, mult) in reported.items():
    print(f"{name:<19} {GPU_DAY/be:>8.4f} GPU   {be*mult:>8,.0f}")

print()
print("cost in GPU-days at different traffic levels (GPU stays at 1.0)")
print("RPM        Sonnet   GPT-Sol       Jev")
for rpm in (5, 15, 30, 100, 500, 2500):
    row = "  ".join(f"{api_cost(rpm, be):>8.2f}" for be, _ in reported.values())
    print(f"{rpm:<8} {row}")` },
    { t: "A score versus a verdict: sweep the threshold and take max F1 (plain Python, labelled sample data, seeded; real output below)", lang: "Python", src: String.raw`# Why a score beats a verdict: sweep a threshold over scores and take the best F1,
# versus one fixed precision/recall point. Labelled SAMPLE data (seeded), not Airbnb's.
import random
random.seed(7)
# 1,000 sample items, 10% are violations. A scorer gives higher scores to violations.
items = [(1 if random.random() < 0.10 else 0) for _ in range(1000)]
scored = [(y, min(1, max(0, random.gauss(0.72 if y else 0.25, 0.15)))) for y in items]

def prf(pred_pos):
    tp = sum(1 for (y, s), p in zip(scored, pred_pos) if p and y)
    fp = sum(1 for (y, s), p in zip(scored, pred_pos) if p and not y)
    fn = sum(1 for (y, s), p in zip(scored, pred_pos) if not p and y)
    P = tp / (tp + fp) if tp + fp else 0
    R = tp / (tp + fn) if tp + fn else 0
    return P, R, (2 * P * R / (P + R) if P + R else 0)

print("threshold  precision  recall   F1")
best = (0, None)
for t in [i / 20 for i in range(4, 17)]:
    P, R, F = prf([s >= t for _, s in scored])
    best = max(best, (F, t))
    if 0.3 <= t <= 0.7:
        print(f"  {t:.2f}      {P:.3f}     {R:.3f}   {F:.3f}")
print(f"max F1 = {best[0]:.3f} at threshold {best[1]:.2f}")
print("a verdict-only model gives ONE row; moving it means rewriting the prompt")` }
  ],
  deep: `<h4>The real output of the two scripts</h4>
<p>The break-even script uses only figures from the post. Its first table is a consistency check: if an API costs one GPU-day at its break-even rate and grows linearly, each model's cost multiple implies a production traffic level.</p>
<div class="worked">model               cost per RPM   implied production RPM<br>Claude Sonnet 5.5     0.0667 GPU      2,610<br>GPT-6.1 Sol           0.0333 GPU      2,310<br>TypeSafe Jev          0.0020 GPU      2,300<br><br>cost in GPU-days at different traffic levels (GPU stays at 1.0)<br>RPM        Sonnet   GPT-Sol       Jev<br>5            0.33      0.17      0.01<br>15           1.00      0.50      0.03<br>30           2.00      1.00      0.06<br>100          6.67      3.33      0.20<br>500         33.33     16.67      1.00<br>2500       166.67     83.33      5.00</div>
<p>All three models point to roughly 2,300 to 2,600 requests per minute, which fits the post's "thousands of times per minute". The post does not give the exact rate, and its figures are rounded, so treat this as a sanity check, not a measurement. The second table shows the shape of the argument: the GPU line is flat at 1.0, and each API line crosses it at its break-even rate and keeps climbing.</p>
<p>The threshold script runs on sample data (1,000 items, 10% positive, scores drawn from two overlapping distributions):</p>
<div class="worked">threshold  precision  recall   F1<br>  0.30      0.241     1.000   0.388<br>  0.35      0.312     0.981   0.473<br>  0.40      0.396     0.954   0.560<br>  0.45      0.516     0.917   0.660<br>  0.50      0.649     0.889   0.750<br>  0.55      0.817     0.824   0.820<br>  0.60      0.898     0.731   0.806<br>  0.65      0.971     0.620   0.757<br>  0.70      0.983     0.537   0.695<br>max F1 = 0.820 at threshold 0.55<br>a verdict-only model gives ONE row; moving it means rewriting the prompt</div>
<p>With a score you get the whole table and pick a row for the business: 0.65 if a false positive is expensive (precision 0.971), 0.50 if a miss is. A verdict-only model gives you one row, chosen by the prompt. This is why the post counts "you need a threshold, not a verdict" as a reason to fine-tune, and why GPT-6.1 Sol's single point (precision 0.82, recall 0.96) is a problem for a task where false positives are the costly error.</p>
<h4>Why the fine-tuned small model wins on this task</h4>
<ul>
<li><b>The task sits in a narrow corner.</b> General models are trained on every kind of conversation; this policy is a tiny slice of that. The post argues that a small model out of the box misses the distinctions that matter, and that prompting has limits because no set of instructions anticipates every lapse of common sense. Labelled examples teach the edge cases directly: hundreds of thousands of examples did what the 2,700-word prompt could not.</li>
<li><b>No generation.</b> The classifier reads the text and produces one score from log-probabilities. A generative model has to think and write a verdict, which is where much of its 900 ms goes. Jev, which also returns a probability, is fast for the same reason.</li>
<li><b>Flat cost.</b> A GPU costs the same busy or idle, so once traffic fills it, each extra request is nearly free. An API bill grows with every token.</li>
</ul>
<h4>Trade-offs and alternatives the post discusses</h4>
<div class="tbl"><table><thead><tr><th>Option</th><th>What it buys</th><th>What it costs</th></tr></thead><tbody>
<tr><td>Frontier model behind a good prompt</td><td>No training data, no GPU, quick to change when the policy changes</td><td>About 900 ms median; a verdict, not a score; 77x to 174x the GPU at Airbnb's traffic</td></tr>
<tr><td>A much longer prompt</td><td>One to three points for proprietary models, up to 7.6 for some</td><td>More latency, 20 to 40% more cost for frontier models (four times for Jev), and still no model passed 0.902</td></tr>
<tr><td>Off-the-shelf open-weight model</td><td>Fast and cheap on one GPU</td><td>Max F1 plateaus between 0.51 and 0.83</td></tr>
<tr><td>Decision model (Jev)</td><td>Under 100 ms, a thresholdable probability, no training</td><td>4.6x the GPU at production traffic; lower accuracy than the fine-tuned model</td></tr>
<tr><td>Faster vendor tiers</td><td>Lower API latency</td><td>The post notes vendors charge a premium for them</td></tr>
<tr><td>Fine-tuned small model</td><td>Quality, latency and cost together</td><td>Needs labelled data, a fine-tuning platform (GLOWC), and a GPU that only pays off above the break-even rate</td></tr>
</tbody></table></div>
<p>The post's guidance on when to choose which: fine-tune when <b>volume is high</b> (above roughly 30 RPM on this task the GPU is cheaper), <b>latency is tight</b>, <b>you need a threshold</b>, and <b>you have labelled data</b>. For low-volume tasks, or tasks that change week to week, a frontier model behind a good prompt is often the right call.</p>
<p>One technical detail is worth remembering: <b>latency does not follow parameter count alone</b>. The post notes that vLLM's current kernels are less optimised for hybrid linear-attention layers than for standard or sliding-window attention, so two models of similar size can differ a lot in speed. Measure on your serving stack rather than guessing from model size.</p>
<h4>What the post does not say</h4>
<ul>
<li>How the training labels were produced (human reviewers, past enforcement decisions, or a model), or the positive rate in the data.</li>
<li>The fine-tuning method (full fine-tune or an adapter), hyperparameters, training time or training cost. The cost comparison covers serving only.</li>
<li>Absolute dollar costs or the exact production request rate; everything is a multiple of one GPU.</li>
<li>Which threshold runs in production, and what happens to held-back content (a human review queue, an appeal, or an automatic edit request).</li>
<li>How the model is monitored for drift, and how often it is retrained when the policy or user behaviour changes.</li>
<li>Per-model figures for most open-weight models (only ranges in the charts), and max F1 for Claude Sonnet 5.5 or Jev in the text.</li>
<li>Redundancy: one GPU is the cost unit, but production presumably needs more than one for availability. The post does not say.</li>
</ul>
<p>Keep in mind that this is a single task chosen by the team that built the fine-tuning framework. The post says the same trade-offs held across other models they fine-tuned, but gives no numbers for them.</p>
<h4>How you would build a small version</h4>
<ol>
<li>Pick one classification task you already run through an LLM, for example "does this supplier invoice line break our payment-terms policy?" Write down the latency budget, the request rate, and which error (false positive or false negative) costs more.</li>
<li>Collect labels: past human decisions, or a strong model's labels on a sample that a person has checked. Hold out a test set weighted to match real traffic.</li>
<li>Baseline: run a frontier model with a concise prompt and a detailed prompt on the test set. Record F1 of the verdict, median and p99 latency, and tokens per call.</li>
<li>Fine-tune a small open-weight model as a classifier (AI Module 9, lesson 6) and read a score from the log-probability of the positive label. Sweep thresholds; record max F1 and the precision/recall at the threshold you would actually ship.</li>
<li>Serve it with vLLM on one GPU and measure latency under load.</li>
<li>Compute the break-even rate with the first script above, using your token counts and your GPU price. If your traffic is below it, keep the API.</li>
</ol>`,
  prod: `<ul>
<li><b>Benchmark on your own task, not on public leaderboards.</b> Airbnb's point is that public benchmarks miss a product's real constraints: the 200 ms budget, the cost of a false positive, the traffic.</li>
<li><b>Report quality, latency and cost together.</b> A model that wins on F1 alone may be ten times too slow and a hundred times too expensive.</li>
<li><b>Prefer a score to a verdict for gating decisions.</b> A threshold lets the business choose the precision/recall trade-off, and change it, without a new prompt.</li>
<li><b>Do the break-even maths before choosing.</b> A dedicated GPU is a fixed cost; an API is a variable one. Below the break-even rate the API is cheaper, above it the GPU wins by a growing margin.</li>
<li><b>Do not expect prompt engineering to close a domain gap.</b> Seven times the prompt length bought a few points; labelled data bought the rest.</li>
<li><b>Start with the frontier model anyway.</b> It is the fastest way to a working system and a labelling tool. Move to a fine-tuned model once volume, latency and labels justify it (compare Yelp's path in lesson 12).</li>
</ul>
<p><b>In a source-to-pay platform.</b> Many high-volume checks are classifiers in disguise: does this invoice line match the contract's payment terms, is this supplier message trying to change bank details, which spend category does this line belong to, is this purchase request policy-compliant? Each runs on every document, often inside an approval flow with a latency budget, and the business cares deeply about which error it makes (blocking a valid invoice versus paying a fraudulent one). Start with a frontier model to label and to serve low volumes; once a check runs thousands of times an hour and you have reviewed labels from your approvers, fine-tune a small classifier, expose a score, and let finance set the threshold.</p>
<div class="say"><b>Say it in an interview:</b> "Airbnb published a benchmark of a production classifier that screens content for its pricing and payment transparency policy. It's called thousands of times a minute and gates publication, so it has to answer within 200 milliseconds, and false positives are the costly error because they block legitimate content. They fine-tuned Gemma4-E2B, about two billion effective parameters, on hundreds of thousands of de-identified examples using their internal framework, GLOWC, and served it with vLLM on one GPU. It returns a log-probability score they can threshold. On 10,000 weighted held-out examples, max F1 went from 0.563 to 0.902, against 0.884 for the best frontier model on the same prompt, at 35 milliseconds median against about 900. At their traffic the frontier APIs cost 77 to 174 times one GPU; below roughly 15 to 30 requests a minute the APIs would be cheaper. A 2,700-word prompt added a few points but nothing beat the fine-tuned model. The post doesn't cover how labels were made, training cost or drift monitoring, which is what I'd ask about before copying it."</div>
<p><b>Next:</b> Airbnb's benchmark stands on a careful evaluation: a weighted held-out set, one metric chosen for a reason, every model run the same way. Lesson 26 is Airbnb's broader playbook for that discipline: eval-driven development, with programmatic checks, calibrated LLM judges and human review.</p>`,
  quiz: [
    { q: "Why does Airbnb report max F1 rather than PR-AUC, even though it would normally prefer PR-AUC for imbalanced classification?", o: ["PR-AUC is harder to compute", "Most proprietary models return only True or False, so there is no curve to integrate; max F1 puts score-based and verdict-only models on one axis", "F1 always ranks models differently from PR-AUC", "The held-out set was balanced"], a: 1, why: "Score-based models get their best F1 over a threshold sweep; verdict models get the F1 of their verdict. The post says PR-AUC, where available, ranked models nearly identically." },
    { q: "The fine-tuned Gemma4-E2B and the best concise-prompt frontier model score 0.902 and 0.884 max F1. What else, according to the post, decides the choice?", o: ["Nothing; the F1 difference alone decides it", "Latency (35 ms median versus about 900 ms, against a 200 ms budget) and cost at production traffic (77x to 174x one GPU for the frontier APIs)", "Which model has more parameters", "Which vendor has the larger context window"], a: 1, why: "Quality is necessary but not enough: the classifier gates publication in real time and runs thousands of times a minute." },
    { q: "Below what traffic is Claude Sonnet 5.5 cheaper than a dedicated GPU in Airbnb's cost model, and why does such a point exist?", o: ["Below about 15 requests per minute: a GPU costs the same busy or idle, while API cost grows linearly with traffic", "Below about 500 requests per minute, because of caching", "Never: the GPU is always cheaper", "Below about 2,700 requests per minute, the prompt length"], a: 0, why: "A flat cost and a linear cost cross at one rate. The post gives about 15 RPM for Claude Sonnet 5.5, about 30 for GPT-6.1 Sol and about 500 for Jev." },
    { q: "What did the detailed 2,700-word prompt show?", o: ["It let every frontier model beat the fine-tuned classifier", "Every model improved by 1.3 to 7.6 points, but none passed 0.902, and the longer prompt raised latency and cost", "It made no difference to any model", "It only helped the fine-tuned model"], a: 1, why: "Prompting helps but did not close the gap for models fast enough to deploy. The best detailed-prompt score was GPT-5.6 Sol at 0.901." },
    { q: "Which situation does the post say favours a frontier model behind a good prompt over fine-tuning?", o: ["Thousands of requests per minute with a 200 ms budget", "Low-volume tasks, or tasks whose definition changes week to week", "Tasks where you need a tunable threshold", "Tasks with hundreds of thousands of labelled examples"], a: 1, why: "Fine-tuning pays off with high volume, tight latency, a need for a threshold and labelled data. Without those, the prompt is quicker and cheaper." }
  ]
},
{
  t: "Airbnb: eval-driven development at scale",
  zero: `<p>Airbnb ships several LLM features: review highlights, AI customer support, and smart communication features for guests and hosts. Each product team evaluates its own feature, but on shared foundations: an infrastructure team provides the tooling and best practices and spreads what one team learns to the others. In July 2026 six Airbnb engineers wrote those practices down on the Airbnb Tech Blog ("Eval-driven development: lessons from evaluating GenAI at scale", by Rohit Girme, Dan Miller, Mia Zhao, Lifan Yang, Clint Kelly and one more author).</p>
<p><b>Why it is hard.</b> Ordinary tests assume the same input gives the same output and that "correct" is obvious. LLM features break both: outputs vary from run to run, and "good" is partly a judgement call, so you often need one model to grade another, which can itself be wrong. One request may also chain retrieval, reasoning, tool calls and generation, and any step can fail on its own. The post names three things that go wrong without a plan: <b>false confidence</b> (a generic "helpfulness" score looks fine while users hit a failure it never measured), <b>undetected regressions</b> (a prompt change quietly harms a dimension nobody tracks) and <b>wasted effort</b> (a big eval pipeline for metrics that do not track outcomes).</p>
<p>The post's answer is <b>eval-driven development (EDD)</b>, which it describes as the GenAI version of test-driven development. To show it end to end, the post walks through an AI assistant that answers questions about a travel platform's support policies. <b>The post says plainly that this walkthrough is fictionalised: a simplified story based on a real use case.</b> Its numbers illustrate the method; they are not measurements of an Airbnb production system. Here is what the walkthrough reports:</p>
<div class="tbl"><table><thead><tr><th>Stage of the (fictionalised) walkthrough</th><th>Figure</th><th>What it is</th></tr></thead><tbody>
<tr><td>Read 100 prototype outputs</td><td>15 / 8 / 5 / 3 out of 100</td><td>Answers with policy details not in the sources (unfaithful) / correct but too long / refused a valid question / broken JSON</td></tr>
<tr><td>Golden set</td><td>60 examples</td><td>Labelled by the PM or a subject-matter expert, failures included</td></tr>
<tr><td>Faithfulness judge calibration</td><td>78% → 88%</td><td>Agreement with the PM before and after fixing the rubric</td></tr>
<tr><td>Offline scale-up</td><td>5,000 examples</td><td>Size of the scaled evaluation</td></tr>
<tr><td>Production monitoring</td><td>5% a day</td><td>Share of live, de-identified traffic sampled for checks and judges</td></tr>
</tbody></table></div>
<p>Alongside the walkthrough, the post gives general guidance that is not fictional: start by reading about 100 outputs, use 50–100 golden examples that include bad ones, aim for judge agreement in the high 80s to 90s per cent, and prefer 3–5 well-calibrated judges to 20–30 noisy ones.</p>
<div class="callout key"><b>This lesson shows</b> the five EDD principles, the three layers of evaluation (code checks, LLM judges, people) and when to use each, how to calibrate a judge against a golden set (with a runnable kappa calculation on sample data), how to evaluate agents at step, trajectory and session level by walking a trace tree, the walkthrough from 100 outputs to production monitoring, and what the post does not tell you.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 450" role="img" aria-label="Eval-driven development as in Airbnb's fictionalised walkthrough: read 100 prototype outputs, categorise failures, add code checks and LLM judges, label a 60-example golden set, calibrate the judge from 78 to 88 per cent agreement, iterate one variable at a time, scale to 5,000 offline examples and a 5 per cent daily production sample, and send flagged outputs to human and weekly PM review that feeds new evals"><text class="t-s" x="360" y="440" text-anchor="middle">Numbers from the post's fictionalised walkthrough, not from a production system</text><g data-s="1"><rect class="n" x="16" y="40" width="151" height="90" rx="10"/><use href="#i-llm" x="26" y="50" width="32" height="32" class="ico"/><text class="t-l" x="112" y="72" text-anchor="middle">Prototype</text><text class="t-n" x="92" y="104" text-anchor="middle">policy assistant</text><text class="t-n" x="92" y="120" text-anchor="middle">100 inputs</text><path class="ar" d="M169 85 L191 85"/></g><g data-s="2"><rect class="n-warn" x="195" y="40" width="330" height="90" rx="10"/><use href="#i-person" x="205" y="50" width="32" height="32" class="ico-warn"/><text class="t-l" x="372" y="72" text-anchor="middle">Read every output</text><text class="t-n" x="360" y="100" text-anchor="middle">15 unfaithful · 8 too verbose</text><text class="t-n" x="360" y="118" text-anchor="middle">5 over-refusals · 3 broken JSON</text></g><g data-s="3"><path class="ar" d="M250 132 L120 166"/><rect class="n" x="16" y="170" width="151" height="96" rx="10"/><use href="#i-gear" x="26" y="180" width="30" height="30" class="ico"/><text class="t-l" x="108" y="200" text-anchor="middle">Checks</text><text class="t-n" x="92" y="232" text-anchor="middle">JSON valid</text><text class="t-n" x="92" y="250" text-anchor="middle">length bounds</text></g><g data-s="4"><path class="ar" d="M169 218 L191 218"/><rect class="n-ai" x="195" y="170" width="151" height="96" rx="10"/><use href="#i-chip" x="205" y="180" width="30" height="30" class="ico-ai"/><text class="t-l" x="288" y="200" text-anchor="middle">Judges</text><text class="t-n" x="270" y="226" text-anchor="middle">faithfulness</text><text class="t-n" x="270" y="242" text-anchor="middle">conciseness</text><text class="t-n" x="270" y="258" text-anchor="middle">different model</text></g><g data-s="5"><path class="ar" d="M348 218 L370 218"/><rect class="n" x="374" y="170" width="151" height="96" rx="10"/><use href="#i-stack" x="384" y="180" width="30" height="30" class="ico"/><text class="t-l" x="466" y="200" text-anchor="middle">Golden</text><text class="t-n" x="450" y="232" text-anchor="middle">60 PM labels</text><text class="t-n" x="450" y="250" text-anchor="middle">incl. failures</text></g><g data-s="6"><path class="ar" d="M527 218 L549 218"/><rect class="n-ok" x="553" y="170" width="151" height="96" rx="10"/><use href="#i-check" x="563" y="180" width="30" height="30" class="ico-ok"/><text class="t-l" x="646" y="200" text-anchor="middle">Calibrate</text><text class="t-n" x="628" y="232" text-anchor="middle">78% → 88%</text><text class="t-n" x="628" y="250" text-anchor="middle">agree with PM</text></g><g data-s="7"><path class="ar" d="M628 268 L628 316"/><rect class="n" x="553" y="320" width="151" height="96" rx="10"/><text class="t-l" x="628" y="346" text-anchor="middle">Iterate</text><text class="t-n" x="628" y="370" text-anchor="middle">1 variable</text><text class="t-n" x="628" y="386" text-anchor="middle">prompt → model</text><text class="t-n" x="628" y="402" text-anchor="middle">→ serving</text></g><g data-s="8"><path class="ar" d="M551 368 L529 368"/><rect class="n-ai" x="335" y="320" width="190" height="96" rx="10"/><use href="#i-db" x="345" y="330" width="30" height="30" class="ico-ai"/><text class="t-l" x="444" y="350" text-anchor="middle">Scale</text><text class="t-n" x="430" y="374" text-anchor="middle">5,000 offline</text><text class="t-n" x="430" y="390" text-anchor="middle">5% live / day</text><text class="t-n" x="430" y="406" text-anchor="middle">de-identified</text></g><g data-s="9"><path class="ar" d="M333 368 L311 368"/><rect class="n-fde" x="16" y="320" width="291" height="96" rx="10"/><use href="#i-person" x="26" y="330" width="30" height="30" class="ico-fde"/><text class="t-l" x="172" y="350" text-anchor="middle">Human review</text><text class="t-n" x="162" y="376" text-anchor="middle">flagged outputs</text><text class="t-n" x="162" y="394" text-anchor="middle">weekly PM review</text><path class="ar-d" d="M16 368 L6 368 L6 150 L360 150 L360 134"/><text class="t-n" x="20" y="298">new failure modes → new evals (loop)</text></g></svg>`,
    steps: [
      "Build a prototype (here, a fictionalised assistant for a travel platform's support policies) and run 100 inputs through it. Synthetic inputs are fine at this stage.",
      "Read every output and every trace, and sort the mistakes. In the walkthrough: 15 answers invented policy details, 8 were correct but too long, 5 refused valid questions, 3 returned broken JSON. These categories, not a generic score, become the metrics.",
      "Layer 1, code checks: cheap, deterministic tests for JSON validity and length bounds catch the obvious failures before any model or person looks.",
      "Layer 2, LLM judges: one judge per dimension (faithfulness, conciseness), each with its own prompt, a different model from the generator, and reasoning before the score.",
      "A golden set: the PM or a subject-matter expert labels 60 examples, failures included. A set with only good answers cannot test whether a judge can spot bad ones.",
      "Calibrate: the faithfulness judge first agrees with the PM 78% of the time. It was marking accurate paraphrases as unfaithful. A clearer rubric and few-shot examples raise agreement to 88%, inside the post's high-80s-to-90s target.",
      "Iterate one variable at a time: fix the model and vary the prompt, then fix the prompt and vary the model, then vary the serving configuration. Improving retrieval cut the faithfulness failures substantially.",
      "Scale: run the evaluation on 5,000 examples offline, and in production sample 5% of live, de-identified traffic every day through the same checks and judges.",
      "Flagged outputs go to people, and a weekly PM review closes the loop: new failure modes become new evals, which drive the next improvement."
    ],
    cap: "Eval-driven development, following the post's fictionalised walkthrough: read outputs, turn real failures into code checks and calibrated judges, iterate one variable at a time, then mirror the same evals on a daily production sample with human review. Airbnb Tech Blog, July 2026."
  },
  how: `<h4>1. Foundation: look at your data first (Airbnb Tech Blog, July 2026)</h4>
<p>The post's one rule: when in doubt, look at the data. Build the prototype, run it on about 100 examples (synthetic is fine), read the outputs and the traces, find the mistakes, categorise them, and build evals for those categories. It also tells teams to expect evaluation to take a meaningful share of total project effort, and calls that the work of making the product function, not overhead.</p>
<h4>2. The five principles of EDD</h4>
<ol>
<li><b>Define goals and gates up front.</b> What are you optimising, and what must be true before shipping? You may only discover the answers while exploring the data.</li>
<li><b>Let real errors guide the metrics.</b> Build metrics with product and other partners from failures you have actually seen, not from a list invented in advance.</li>
<li><b>Keep the evaluator set small and sharp.</b> 3–5 well-calibrated LLM judges beat 20–30 noisy ones; each targets one dimension of correctness.</li>
<li><b>Appoint a decision-maker.</b> The team discusses what "correct" means, but one person makes the final call when people disagree.</li>
<li><b>Collaborate continuously.</b> The product partner keeps answering two questions: is X better or worse than Y, and what exactly is wrong with this output?</li>
</ol>
<h4>3. Three layers of evaluation</h4>
<p>Every evaluation uses one or more of three methods, ordered from cheapest to most expensive:</p>
<div class="tbl"><table><thead><tr><th>Layer</th><th>What it is</th><th>What the post says about it</th></tr></thead><tbody>
<tr><td><b>1. Programmatic checks</b></td><td>Deterministic code, no model call</td><td>The first filter. Types listed: format validity (JSON or schema), length and presence, keyword or regex rules for safety and compliance, classical metrics (precision, recall, F1) for classification, and semantic similarity (cosine) against reference answers. Use structured outputs with a JSON schema rather than trusting prompt instructions for format.</td></tr>
<tr><td><b>2. LLM-as-judge ("virtual judges")</b></td><td>A model grades another model's output against a rubric</td><td>For tone, coherence, faithfulness and relevance at a fraction of the cost of people. Five rules: one evaluator per dimension, a different model as judge than as generator, few-shot examples, an explicit output schema, and clear scoring. The post's example rubric scores the readability of listing explanations as 1 or 0, lists the specific problems that make it a 0, gives labelled examples, and asks for JSON with a reason and a score. Ambiguous rubrics fail: if a person cannot apply a rubric consistently, a model cannot either.</td></tr>
<tr><td><b>3. Human evaluation</b></td><td>Experts or annotators label outputs</td><td>The gold standard for ground truth, high-stakes and safety cases, nuance and creativity, and settling disagreements between automated evaluators. Start with 20–100 rows labelled by subject-matter experts; move to a larger annotation workforce only when the rubric is solid and volume is the bottleneck. If experts disagree on a label, stop and resolve that before automating anything.</td></tr>
</tbody></table></div>
<h4>4. Calibrating a judge</h4>
<p>The post is blunt about uncalibrated judges: "A virtual judge that hasn't been calibrated is worse than no judge at all" (Airbnb Tech Blog, July 2026), because it gives false confidence. Its recipe:</p>
<ol>
<li>Build a golden set of 50–100 examples, and include bad examples, not only good ones.</li>
<li>Run the judge on the golden set.</li>
<li>Measure agreement with the human labels, aiming for the high 80s to 90s per cent. Cohen's kappa or Krippendorff's alpha are options for measuring it. Perfect agreement is not possible; people disagree too.</li>
<li>Study the disagreements, fix the rubric and the few-shot examples, and repeat until the target is met.</li>
<li>Recalibrate from time to time, because failure modes change.</li>
</ol>
<h4>5. Evaluating agents at three levels</h4>
<p>For agents, a correct final answer can hide a broken reasoning path, wrong tool arguments or a wasteful route. The post evaluates at three levels: <b>step</b> (each tool call or reasoning step), <b>trajectory</b> (was the overall path reasonable and efficient?) and <b>session</b> (did the whole interaction achieve the person's goal?). The mechanism: an agent emits traces and spans under one application root, recording the agent, any sub-agent, inputs and outputs, and tools called. Write those to an observability platform or storage, rebuild the tree in memory with depth-first search (or another traversal), and then check that the right sub-agents ran at the right time with the right tools, scoping each evaluation to a specific agent or sub-agent.</p>
<h4>6. The walkthrough, step by step (fictionalised by the post)</h4>
<ol>
<li><b>Explore.</b> 100 inputs through the support-policy prototype; read everything. Found: 15 unfaithful, 8 too verbose, 5 over-refusals, 3 broken JSON.</li>
<li><b>Build evals.</b> Code checks for JSON validity and length bounds. A faithfulness judge (separate prompt, different model, chain-of-thought) and a conciseness judge. The PM or an expert labels 60 golden examples, including failures.</li>
<li><b>Calibrate and iterate.</b> The faithfulness judge agrees with the PM 78% of the time; it is penalising accurate paraphrases. A clearer rubric and few-shot examples take it to 88%. Then improving the retrieval step cuts faithfulness failures substantially. Change one variable at a time: vary the prompt with the model fixed, then the model with the prompt fixed, then the serving configuration. Judges narrow the candidates at each stage, samples from the best candidates improve the judges, and the two sharpen each other until both settle.</li>
<li><b>Scale and monitor.</b> Run evals on 5,000 examples. In production, sample 5% of live de-identified traffic each day, run the code checks and judges, and surface flagged outputs for human review. A weekly PM review turns new failure modes into new evals. The post adds that all sampled data is de-identified before anyone reviews it and is used only for safety and quality assurance.</li>
</ol>
<h4>Each technique and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Technique in the post</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Reading outputs and categorising failures (error analysis)</td><td>AI Module 5, lesson 10</td></tr>
<tr><td>Building a golden set with bad examples</td><td>AI Module 5, lesson 2</td></tr>
<tr><td>Code checks; precision, recall and F1</td><td>AI Module 5, lesson 3</td></tr>
<tr><td>Structured outputs with a JSON schema</td><td>AI Module 2, lesson 5</td></tr>
<tr><td>LLM judges, rubrics and calibration</td><td>AI Module 5, lesson 5</td></tr>
<tr><td>Agreement statistics and whether a change is real</td><td>AI Module 5, lesson 6</td></tr>
<tr><td>Eval gates before shipping</td><td>AI Module 5, lesson 7</td></tr>
<tr><td>Traces, spans and production sampling</td><td>AI Module 5, lesson 8</td></tr>
<tr><td>Evaluating RAG faithfulness and agent trajectories</td><td>AI Module 5, lesson 9; AI Module 4, lesson 12</td></tr>
<tr><td>De-identifying data before human review</td><td>AI Module 8, lesson 6</td></tr>
</tbody></table></div>`,
  code: [
    { t: "Calibrating a faithfulness judge: per cent agreement and Cohen's kappa against a PM's golden labels (plain Python, sample data shaped like the walkthrough; real output below)", lang: "Python", src: String.raw`# Calibrating a faithfulness judge against a PM's golden labels.
# SAMPLE data shaped like Airbnb's fictionalised walkthrough: 60 golden examples,
# 1 = faithful, 0 = unfaithful. Not Airbnb's data; no model is called.
from collections import Counter

# PM labels: 42 faithful answers (12 of them are accurate PARAPHRASES), 18 unfaithful.
golden = [("exact", 1)] * 30 + [("paraphrase", 1)] * 12 + [("invented", 0)] * 18

def judge_v1(kind, i):  # vague rubric: "must match the source"
    if kind == "invented":
        return 1 if i == 42 else 0             # lets 1 of 18 through
    return {"exact": 1, "paraphrase": 0}[kind] # marks every paraphrase unfaithful

def judge_v2(kind, i):  # rubric fixed + few-shot paraphrase examples
    if kind == "paraphrase":
        return 0 if i % 4 == 0 else 1          # still misses 3 of 12
    if kind == "invented":
        return 1 if (i - 42) % 5 == 0 else 0   # lets 4 of 18 through
    return 1

def agreement_and_kappa(pm, jd):
    n = len(pm)
    po = sum(a == b for a, b in zip(pm, jd)) / n
    cp, cj = Counter(pm), Counter(jd)
    pe = sum((cp[k] / n) * (cj[k] / n) for k in (0, 1))
    return po, (po - pe) / (1 - pe)

pm = [y for _, y in golden]
v1 = [judge_v1(k, i) for i, (k, _) in enumerate(golden)]
v2 = [judge_v2(k, i) for i, (k, _) in enumerate(golden)]
for name, jd in (("judge v1 (vague rubric)", v1), ("judge v2 (fixed rubric)", v2)):
    po, kappa = agreement_and_kappa(pm, jd)
    wrong = Counter(k for (k, y), j in zip(golden, jd) if y != j)
    print(f"{name}: agreement {po:.1%}  Cohen's kappa {kappa:.2f}  disagreements {dict(wrong)}")

# Raw agreement can look fine on a skewed set: a judge that ALWAYS says "faithful"
always = [1] * len(pm)
po, kappa = agreement_and_kappa(pm, always)
print(f"always-'faithful' judge: agreement {po:.1%}  Cohen's kappa {kappa:.2f}")` },
    { t: "Agent trace as a tree: rebuild it, walk it depth-first, run step and trajectory checks scoped to one sub-agent (plain Python, invented sample trace; real output below)", lang: "Python", src: String.raw`# Agent trace as a tree of spans, rebuilt in memory and walked depth-first so
# checks can be scoped to one sub-agent. SAMPLE trace, invented for illustration.
trace = {"name": "support_agent", "kind": "agent", "children": [
    {"name": "classify_intent", "kind": "llm", "out": "refund_policy", "children": []},
    {"name": "policy_subagent", "kind": "agent", "children": [
        {"name": "search_policies", "kind": "tool", "args": {"query": "refund window"}, "children": []},
        {"name": "draft_answer", "kind": "llm", "children": []}]},
    {"name": "lookup_booking", "kind": "tool", "args": {"booking_id": None}, "children": []},
]}

def dfs(node, path=()):
    path = path + (node["name"],)
    yield node, path
    for child in node["children"]:
        yield from dfs(child, path)

spans = list(dfs(trace))
print("order visited:", " > ".join(n["name"] for n, _ in spans))
# Step-level check: every tool call has non-empty arguments
for node, path in spans:
    if node["kind"] == "tool":
        ok = all(v not in (None, "") for v in node["args"].values())
        print(f"step  {'PASS' if ok else 'FAIL'}  {'/'.join(path)}  args={node['args']}")
# Trajectory-level check scoped to the policy sub-agent: search before drafting
sub = next(n for n, _ in spans if n["name"] == "policy_subagent")
order = [n["name"] for n, _ in dfs(sub)]
ok = order.index("search_policies") < order.index("draft_answer")
print(f"trajectory {'PASS' if ok else 'FAIL'}  policy_subagent searched before drafting")` }
  ],
  deep: `<h4>The real output of the two scripts</h4>
<p>The calibration script uses 60 sample golden labels shaped like the walkthrough: 42 faithful answers (12 of them accurate paraphrases) and 18 with invented details. Judge v1 has a vague rubric and treats every paraphrase as unfaithful; judge v2 has the fixed rubric.</p>
<div class="worked">judge v1 (vague rubric): agreement 78.3%  Cohen's kappa 0.56  disagreements {'paraphrase': 12, 'invented': 1}<br>judge v2 (fixed rubric): agreement 88.3%  Cohen's kappa 0.72  disagreements {'paraphrase': 3, 'invented': 4}<br>always-'faithful' judge: agreement 70.0%  Cohen's kappa 0.00</div>
<p>Three things to read from it. First, the disagreement breakdown is what tells you <i>what</i> to fix: all 12 paraphrases in v1, which points straight at the rubric, as in the post's story. Second, raw agreement flatters a lazy judge: on this set, a judge that always says "faithful" agrees 70% of the time and has a kappa of 0, meaning no better than chance. That is why the post mentions kappa and alpha, which correct for chance, next to percentage agreement. Third, notice v2's errors moved: it now lets 4 invented answers through. A rubric fix can trade one error for another, so look at both directions, not only the total.</p>
<div class="worked">order visited: support_agent &gt; classify_intent &gt; policy_subagent &gt; search_policies &gt; draft_answer &gt; lookup_booking<br>step  PASS  support_agent/policy_subagent/search_policies  args={'query': 'refund window'}<br>step  FAIL  support_agent/lookup_booking  args={'booking_id': None}<br>trajectory PASS  policy_subagent searched before drafting</div>
<p>The trace script shows why rebuilding the tree matters. Depth-first order preserves who called whom, so a check can be scoped to the policy sub-agent alone, and a step-level failure (a tool called with an empty booking ID) is caught even if the final answer happened to read well.</p>
<h4>What the post changes compared with "write some tests"</h4>
<ul>
<li><b>Metrics come from observed failures.</b> The walkthrough's four categories (faithfulness, conciseness, over-refusal, format) came from reading outputs, not from a generic checklist. This is the defence against false confidence.</li>
<li><b>Judges are treated as models that need their own evaluation.</b> A judge is accepted only after it agrees with the human decision-maker on a golden set, and it is recalibrated as failures change.</li>
<li><b>The evaluation and the system improve together.</b> When comparing candidates, the judges narrow the field, and outputs from the best candidates are used to improve the judges. The post describes the two sharpening each other until both stabilise.</li>
<li><b>Production mirrors offline.</b> The same checks and judges run on a daily sample of live traffic, so offline evaluation is not a one-time gate.</li>
</ul>
<h4>Trade-offs</h4>
<div class="tbl"><table><thead><tr><th>Choice</th><th>What it buys</th><th>What it costs</th></tr></thead><tbody>
<tr><td>3–5 narrow judges instead of one broad score or 20–30 judges</td><td>Each judge can be calibrated and its failures understood; no "God evaluator"</td><td>Dimensions you did not pick are not measured; you rely on human review to find new ones</td></tr>
<tr><td>A different model as judge</td><td>Less risk of a model approving its own habits</td><td>A second model to pay for and to recalibrate when either changes</td></tr>
<tr><td>Small expert-labelled golden set (50–100)</td><td>Fast to build; experts' judgement, not crowd noise</td><td>Small sets give wide error bars on agreement; you need to grow it as failure modes appear</td></tr>
<tr><td>One human decision-maker</td><td>Disagreements end; the rubric gets a single owner</td><td>The rubric reflects one person's view; the team must keep challenging it</td></tr>
<tr><td>Sampling 5% of traffic daily</td><td>Continuous signal on real inputs at limited judge and review cost</td><td>Rare failures may not appear in a 5% sample for a while</td></tr>
<tr><td>One variable at a time</td><td>You know which change caused which effect</td><td>Slower than changing everything at once; interactions between prompt and model can be missed</td></tr>
</tbody></table></div>
<h4>What the post does not say</h4>
<ul>
<li><b>Nothing about a specific production system's results.</b> The only end-to-end numbers come from a fictionalised, simplified walkthrough. There are no figures for review highlights, AI customer support or guest and host communication.</li>
<li>Which models generate and which judge, or what the internal evaluation tooling is called or how it is built.</li>
<li>What judges cost to run, or how long a 5,000-example evaluation takes.</li>
<li>How the 5% production sample is drawn (random or stratified), how outputs are flagged for review, or how many reviewers there are.</li>
<li>The actual kappa or alpha values reached by real Airbnb judges, beyond the general high-80s-to-90s agreement target.</li>
<li>How the step, trajectory and session checks are scored, or which agent systems use them.</li>
<li>The size of the drop in faithfulness failures after the retrieval fix; the post only says they fell significantly.</li>
</ul>
<p>So read this post as a <b>method</b> from a team that runs many LLM features, not as an architecture case study. It is strong evidence about how Airbnb thinks about evaluation, and weak evidence about any one system.</p>
<h4>How you would build a small version</h4>
<ol>
<li>Take an assistant you have built (a RAG bot over 20 policy documents is enough). Run 100 varied questions, read every answer, and tally failures into categories.</li>
<li>Write code checks for the mechanical failures: JSON parses, required fields present, length within bounds.</li>
<li>Write one judge per remaining category, each with a binary score, a list of what makes it fail, three labelled examples and a JSON output with a reason. Use a different model from the generator.</li>
<li>Label 50–60 golden examples yourself, at least a third of them failures. Run the judges and compute agreement and kappa with the first script. Fix rubrics until agreement is in the high 80s, and check the disagreements in both directions.</li>
<li>Put the checks and judges in CI over a larger set (AI Module 5, lesson 7) and fail the build if a score drops.</li>
<li>Log traces as trees (AI Module 5, lesson 8), sample 5% of real use each day, run the same evals, and review the flagged ones weekly. Every new failure you find becomes a new check or a golden example.</li>
</ol>`,
  prod: `<ul>
<li><b>Read 100 outputs before building any eval infrastructure.</b> It is the cheapest and most informative step, and it tells you which metrics matter.</li>
<li><b>Turn each observed failure type into a named eval.</b> Format failures go to code checks; judgement failures go to one narrow judge each.</li>
<li><b>Never trust a judge you have not calibrated.</b> Measure agreement with a human decision-maker on a golden set with bad examples, and report kappa as well as per cent agreement.</li>
<li><b>Name a decision-maker</b> for what "good" means, and settle disagreements between experts before automating anything.</li>
<li><b>Change one thing at a time</b> when comparing prompts, models and serving settings.</li>
<li><b>Evaluate the trajectory of agents, not only the answer,</b> by keeping traces as trees you can query.</li>
<li><b>Mirror offline evals on a daily production sample</b>, de-identified before people see it, with a regular review that turns new failures into new evals.</li>
</ul>
<p><b>In a source-to-pay platform.</b> An agent that drafts supplier responses or explains why an invoice was blocked fails in specific ways: inventing a contract clause (faithfulness), quoting the wrong amount (correctness, checkable by code against the ERP record), refusing a routine question, or returning malformed data to the workflow engine. The procurement or AP lead is the natural decision-maker for what counts as correct. Start with 100 real (de-identified) cases, build code checks against systems of record, one judge per judgement call, a golden set labelled by AP specialists, and a daily sample of live cases reviewed weekly. For multi-step agents (for example, one that matches an invoice, checks the contract and then routes for approval), check the trajectory: did it look up the contract before deciding?</p>
<div class="say"><b>Say it in an interview:</b> "Airbnb's eval-driven development post is a method, not one system: it's how their teams evaluate features like review highlights and AI customer support, with a shared infrastructure team behind them. The core habit is to run about 100 inputs through a prototype and read every output before building any metric. Then three layers: code checks for things like JSON validity and length; LLM judges, one per dimension, using a different model from the generator; and humans for ground truth and disagreements. Judges have to be calibrated against a golden set of 50 to 100 examples that includes bad ones, aiming for agreement in the high 80s to 90s, and they prefer three to five sharp judges over twenty or thirty noisy ones. Their worked example, which they say is fictionalised, found 15 unfaithful answers in 100; the faithfulness judge only agreed with the PM 78% of the time because it penalised paraphrases, and a rubric fix took it to 88%. In production they sample 5% of de-identified traffic daily through the same checks and judges, with a weekly PM review. What I'd add is reporting kappa, not just agreement, since agreement flatters a judge on a skewed set."</div>
<p><b>Next:</b> lessons 25 and 26 were about deciding whether a model is good enough. Lesson 27 adds the hardest constraint of all, time: Cisco Webex's voice agent has to start answering a caller over a phone line within about a second, and the whole architecture bends around that budget.</p>`,
  quiz: [
    { q: "What does Airbnb's post recommend as the very first step before building an evaluation?", o: ["Pick an off-the-shelf helpfulness metric", "Run about 100 examples through the prototype and read the outputs and traces, then categorise the mistakes", "Hire a large annotation workforce", "Build an LLM judge for every dimension you can think of"], a: 1, why: "Its one rule is to look at the data. Metrics should come from failures you have actually observed." },
    { q: "In the walkthrough, the faithfulness judge agreed with the PM only 78% of the time. What was wrong, and what fixed it?", o: ["The PM was wrong; they replaced the PM", "The judge penalised accurate paraphrases as unfaithful; a clearer rubric and few-shot examples raised agreement to 88%", "The judge model was too small; they used a bigger one", "The golden set was too large"], a: 1, why: "Disagreement analysis found the cause. Remember the walkthrough is fictionalised by the post, so the numbers illustrate the method." },
    { q: "Why does the post prefer 3–5 judges to 20–30?", o: ["Judges are expensive to license", "Each well-calibrated judge targets one dimension and can be trusted; many noisy ones give false confidence", "Five is the maximum an API allows", "More judges always disagree with each other"], a: 1, why: "Small and sharp: one evaluator per dimension, each calibrated against human labels. No 'God evaluators'." },
    { q: "In the lesson's sample calibration, a judge that always answers 'faithful' agrees with the PM 70% of the time. What does its Cohen's kappa of 0.00 tell you?", o: ["The judge is perfect", "Its agreement is no better than chance given how skewed the labels are, which is why kappa or alpha should be reported with per cent agreement", "Kappa is broken for binary labels", "The golden set has no faithful answers"], a: 1, why: "Kappa corrects for agreement expected by chance. Raw agreement on a skewed set can look respectable for a judge that ignores the input. (Sample data, not Airbnb's.)" },
    { q: "How does the post suggest evaluating an agent beyond its final answer?", o: ["Only check the final answer against a reference", "Rebuild its traces and spans into a tree (for example with depth-first search) and check steps, trajectories and whole sessions, scoped to specific sub-agents", "Ask the agent to grade itself", "Measure only latency"], a: 1, why: "A correct answer can hide wrong tool arguments or a wasteful path. Step, trajectory and session levels catch those." }
  ]
},
{
  t: "Cisco Webex: voice AI that keeps up with a phone call",
  zero: `<p>Call a company's support line and an AI agent answers. You ask a question, stop talking, and wait. If the silence lasts much more than a second, the call feels broken. People leave gaps of only a few hundred milliseconds between turns in a conversation, and a voice agent is judged against that instinct. Cisco's Webex AI Agent is a voice agent for contact centres, and two of its engineers described how they keep it fast on the Webex blog in December 2025, updated March 2026 ("Building voice AI that can keep up with real conversations", by Gergely Lukacsy and Vibhor Jain).</p>
<p><b>Why it is hard.</b> Three things squeeze the time budget at once:</p>
<ul>
<li><b>The phone network itself.</b> On the public telephone network (PSTN), roughly 500 ms of latency is added across the call path. That leaves only a few hundred milliseconds for deciding the caller has finished, looking things up, reasoning and producing speech.</li>
<li><b>Small models are fast but not good enough.</b> The post says tiny models do not deliver the accuracy, instruction-following and resistance to hallucination a customer-facing agent needs. Large models do, but they are slower.</li>
<li><b>Demos hide the problem.</b> In a web demo the connection is higher quality and skips the PSTN's extra latency and encoding, so speed looks easy. Real phone calls are where it gets hard.</li>
</ul>
<p>Here is the latency the post reports, measured from the moment the caller stops speaking to the moment they hear the first audio:</p>
<div class="tbl"><table><thead><tr><th>Stage</th><th>Time in the post</th></tr></thead><tbody>
<tr><td>Voice activity detection notices the end of speech</td><td>about 500 ms</td></tr>
<tr><td>Turn detection confirms the caller has finished</td><td>under 75 ms at p99</td></tr>
<tr><td>First part of the answer</td><td>already generated and cached by then (0 ms)</td></tr>
<tr><td>Text-to-speech for that first part</td><td>usually 10–20 ms, thanks to cache hits</td></tr>
<tr><td>PSTN return path</td><td>about 500 ms</td></tr>
<tr><td><b>End to end over real telephone paths</b></td><td><b>about 1.3 s</b></td></tr>
</tbody></table></div>
<p>Add up the rows and you get about 1.1 s, not 1.3 s; the post does not explain the difference. The striking row is the third: the agent has the start of its answer ready <i>before</i> the caller finishes speaking. That trick, generating the first part of the answer early, is what lets Cisco use large, slow models and still answer quickly.</p>
<p>A caution before you repeat these numbers. This is Cisco's own blog about its own product, it ends by inviting readers to contact sales, and it says nothing about how the latencies were measured (how many calls, which regions, which percentile for the 1.3 s). Treat the figures as self-reported.</p>
<div class="callout key"><b>This lesson shows</b> the cascaded pipeline (VAD, ASR, business logic with turn detection and RAG, LLM, TTS) and why Cisco kept it modular, how early answer generation works and what it demands, the resilience layer (an LLM proxy with failover, hedged requests, reserved capacity), a latency budget and a hedging simulation you can run, what the post leaves out (evaluation, above all), and how to build a small version. It extends AI Module 2, lesson 13, which teaches voice agents from first principles.</div>`,
  fig: {
    svg: `<svg viewBox="0 0 720 470" role="img" aria-label="Webex AI Agent voice pipeline: a caller on the phone network, voice activity detection, streaming speech recognition, business logic with turn detection, retrieval, a large language model behind a resilient proxy, an early answer generated while the caller speaks, cached text-to-speech, and the return path, about 1.3 seconds end to end"><g data-s="1"><use href="#i-person" x="30" y="40" width="44" height="44" class="ico"/><text class="t-l" x="52" y="106" text-anchor="middle">Caller</text><path class="ar" d="M80 62 L106 62"/><rect class="n-warn" x="110" y="30" width="104" height="80" rx="10"/><text class="t-l" x="162" y="58" text-anchor="middle">PSTN</text><text class="t-n" x="162" y="82" text-anchor="middle">~500 ms</text><text class="t-n" x="162" y="98" text-anchor="middle">on the path</text></g><g data-s="2"><path class="ar" d="M216 70 L238 70"/><rect class="n" x="242" y="30" width="120" height="80" rx="10"/><text class="t-l" x="302" y="58" text-anchor="middle">VAD</text><text class="t-n" x="302" y="82" text-anchor="middle">barge-in</text><text class="t-n" x="302" y="98" text-anchor="middle">EOS ~500 ms</text></g><g data-s="3"><path class="ar" d="M364 70 L386 70"/><rect class="n" x="390" y="30" width="120" height="80" rx="10"/><text class="t-l" x="450" y="58" text-anchor="middle">ASR</text><text class="t-n" x="450" y="82" text-anchor="middle">streaming</text><text class="t-n" x="450" y="98" text-anchor="middle">text</text></g><g data-s="4"><path class="ar" d="M512 70 L534 70"/><rect class="n-ai" x="538" y="22" width="166" height="96" rx="10"/><use href="#i-gear" x="546" y="30" width="28" height="28" class="ico-ai"/><text class="t-l" x="634" y="50" text-anchor="middle">Logic</text><text class="t-n" x="621" y="76" text-anchor="middle">turn detection</text><text class="t-n" x="621" y="92" text-anchor="middle">&lt;75 ms p99</text><text class="t-n" x="621" y="108" text-anchor="middle">waits on digits</text></g><g data-s="5"><path class="ar" d="M621 120 L621 166"/><rect class="n" x="538" y="170" width="166" height="80" rx="10"/><use href="#i-search" x="546" y="178" width="28" height="28" class="ico"/><text class="t-l" x="634" y="196" text-anchor="middle">RAG</text><text class="t-n" x="621" y="222" text-anchor="middle">company</text><text class="t-n" x="621" y="238" text-anchor="middle">knowledge bases</text></g><g data-s="6"><path class="ar" d="M536 210 L514 210"/><rect class="n-ai" x="290" y="170" width="220" height="80" rx="10"/><use href="#i-llm" x="298" y="178" width="30" height="30" class="ico-ai"/><text class="t-l" x="412" y="198" text-anchor="middle">Large LLM</text><text class="t-n" x="400" y="222" text-anchor="middle">trillion-param commercial</text><text class="t-n" x="400" y="238" text-anchor="middle">+ Cisco models · streaming</text><path class="ar-d" d="M400 252 L400 296"/><rect class="n" x="290" y="300" width="220" height="84" rx="10"/><text class="t-l" x="400" y="324" text-anchor="middle">Resilience</text><text class="t-n" x="400" y="346" text-anchor="middle">proxy + regional failover</text><text class="t-n" x="400" y="362" text-anchor="middle">hedged "safety-net" calls</text><text class="t-n" x="400" y="378" text-anchor="middle">reserved capacity</text></g><g data-s="7"><path class="ar-d" d="M450 112 L450 140 L134 140 L134 166"/><text class="t-n" x="300" y="134" text-anchor="middle">while the caller is still speaking</text><rect class="n-ok" x="16" y="170" width="236" height="80" rx="10"/><use href="#i-check" x="24" y="178" width="28" height="28" class="ico-ok"/><text class="t-l" x="146" y="196" text-anchor="middle">Early answer</text><text class="t-n" x="134" y="222" text-anchor="middle">several candidate openings</text><text class="t-n" x="134" y="238" text-anchor="middle">best cached · 0 ms at EOS</text><path class="ar" d="M288 220 L256 220"/><text class="t-n" x="272" y="268" text-anchor="middle">rest continues from it</text></g><g data-s="8"><path class="ar" d="M134 252 L134 296"/><rect class="n" x="16" y="300" width="236" height="84" rx="10"/><text class="t-l" x="134" y="324" text-anchor="middle">TTS</text><text class="t-n" x="134" y="346" text-anchor="middle">streaming · pre-synthesised</text><text class="t-n" x="134" y="362" text-anchor="middle">first segment 10–20 ms</text><path class="ar" d="M16 342 L6 342 L6 62 L26 62"/><text class="t-n" x="14" y="404">back over PSTN ~500 ms</text></g><g data-s="9"><rect class="n-ok" x="538" y="300" width="166" height="84" rx="10"/><text class="t-l" x="621" y="326" text-anchor="middle">~1.3 s</text><text class="t-n" x="621" y="350" text-anchor="middle">end of speech →</text><text class="t-n" x="621" y="366" text-anchor="middle">first audio, PSTN</text><text class="t-s" x="360" y="440" text-anchor="middle">Parts in the post sum to about 1.1 s (500 + under 75 + 0 + 10–20 + 500 ms); the post reports about 1.3 s measured</text></g></svg>`,
    steps: [
      "A customer calls on an ordinary phone line. The telephone network (PSTN) alone adds roughly 500 ms across the call path, before any AI runs.",
      "Voice activity detection (VAD) tracks when the caller starts and stops speaking. It enables barge-in (the caller interrupting the agent) and takes about 500 ms to detect the end of speech.",
      "Streaming speech recognition (ASR) turns audio into text as it arrives. Every later step depends on its accuracy.",
      "The business logic layer decides that the turn is really over, in under 75 ms at p99. It is entity-aware: in the middle of a string of digits, a pause does not mean the caller has finished. It also detects small talk and decides on tool use.",
      "Retrieval (RAG) pulls relevant facts from the company's knowledge bases to ground the answer and prevent made-up details.",
      "The answer comes from large models: Cisco runs trillion-parameter commercial models alongside its own, with token streaming. Around them sits a resilience layer: an LLM proxy with regional failover, parallel 'safety-net' requests against slow responses, and reserved capacity for critical calls.",
      "The key trick: while the caller is still speaking, the system generates several candidate openings for the answer and keeps the best as more context arrives. At the end of the turn it is already cached (0 ms), and the full answer continues from it; the opening is never thrown away.",
      "Text-to-speech streams the audio. Common audio is pre-synthesised, so the first segment usually takes 10–20 ms. The reply then travels back over the PSTN, about 500 ms more.",
      "The result the post reports: about 1.3 s from the end of the caller's speech to the first audio, over real telephone paths. The listed parts sum to about 1.1 s; the post does not explain the gap."
    ],
    cap: "Webex AI Agent: a cascaded voice pipeline whose answer starts before the caller finishes speaking, so large models can run in the background. About 1.3 s end to end over the phone network (self-reported). Webex blog, December 2025, updated March 2026."
  },
  how: `<h4>The pipeline, in the order audio flows (Webex blog, December 2025, updated March 2026)</h4>
<p>Cisco uses a <b>modular, cascaded pipeline</b>: VAD → ASR → business logic → LLM → TTS. The post's reason is transparency and control: each component can be tuned separately for speed and quality. (A speech-to-speech model, the main alternative, is covered in AI Module 2, lesson 13; the post does not discuss it.)</p>
<ol>
<li><b>Voice activity detection (VAD).</b> Detects when the caller starts and stops speaking. This is what allows <b>barge-in</b> (the caller talking over the agent) and turn-taking. Detecting the end of speech takes about 500 ms.</li>
<li><b>Automatic speech recognition (ASR), streaming.</b> Converts speech to text as it arrives. The post stresses that everything downstream depends on its accuracy.</li>
<li><b>Business logic.</b> Interprets the transcript and makes several decisions:
<ul>
<li><b>Turn detection</b>, in under 75 ms at p99, with entity-aware checks: a pause in the middle of a digit sequence is not the end of a turn. End-of-speech detection combines VAD, ASR and custom signals.</li>
<li><b>Grounding with RAG</b>: fetching relevant facts from corporate knowledge bases so the model does not invent them.</li>
<li><b>Small-talk detection and tool use</b>: whether a turn needs retrieval or a tool at all.</li>
</ul></li>
<li><b>The LLM.</b> Generates the answer from the transcript, context and retrieved data, streaming tokens. Cisco deploys trillion-parameter commercial models alongside Cisco's internal models to balance accuracy and latency, and points to its Webex AI Transparency Note for details. Several proprietary Cisco models add further intelligence and latency optimisations behind the scenes. "Hybrid multi-model mixtures" handle lightweight tasks. The post does not name the models.</li>
<li><b>Early answer generation</b> (the key optimisation, below). The opening of the answer is generated and cached while the caller is still talking.</li>
<li><b>Text-to-speech (TTS), streaming.</b> Produces the audio. Common phrases are pre-synthesised, so the first segment usually takes 10–20 ms from cache.</li>
<li><b>Back over the phone network,</b> about 500 ms.</li>
</ol>
<h4>Early answer generation: how it works</h4>
<p>Instead of waiting for the full transcript and finished retrieval, the system pre-computes the first segment of the final answer while the caller is still speaking, so playback starts the moment VAD and turn detection confirm the turn is over. The post compares it to skilled human agents, who start speaking while still working out the rest of their reply. Four design rules come with it:</p>
<ul>
<li><b>Built on incomplete input:</b> the opening is generated before the question is finished, so it must be safe and plausible whatever comes next, and able to continue naturally.</li>
<li><b>A continuation, not a draft:</b> the opening is never discarded; the full answer continues from it.</li>
<li><b>Not necessarily a sentence:</b> something like "I'm happy to help…" blends into whatever follows.</li>
<li><b>Several candidates:</b> the system generates several possible openings and picks the best as more context arrives.</li>
</ul>
<p>Why it matters, in the post's argument: without it, meeting the latency budget would force a lightweight LLM with weaker instruction-following, an ultra-fast but less accurate ASR, and a faster, more robotic TTS. With it, the opening buys time for larger models to reason and retrieve in the background before the caller notices any delay.</p>
<h4>The other optimisations the post lists</h4>
<div class="tbl"><table><thead><tr><th>Area</th><th>Optimisations</th></tr></thead><tbody>
<tr><td>Streaming</td><td>Low-latency streaming ASR and TTS; LLM token streaming</td></tr>
<tr><td>Infrastructure</td><td>Regional media colocation (processing near the caller's media); reserved capacity for critical LLM calls</td></tr>
<tr><td>Modelling</td><td>Hybrid multi-model mixtures for lightweight tasks; robust end-of-speech detection combining VAD, ASR and custom signals</td></tr>
<tr><td>Caching</td><td>Caching of common prompts; pre-synthesised audio</td></tr>
<tr><td>Resilience</td><td>An LLM proxy with regional failover; parallel "safety-net" requests to hedge against slow LLM responses; coordinated retries and caching on the ASR and TTS paths; an orchestration layer that adjusts model sizes and fallback strategies dynamically</td></tr>
</tbody></table></div>
<h4>Each technique and where the course teaches it</h4>
<div class="tbl"><table><thead><tr><th>Technique in the Webex pipeline</th><th>Course lesson</th></tr></thead><tbody>
<tr><td>Cascaded voice pipeline, VAD, endpointing, barge-in, PSTN</td><td>AI Module 2, lesson 13</td></tr>
<tr><td>Token streaming</td><td>AI Module 2, lesson 4</td></tr>
<tr><td>Retries, timeouts and fallbacks</td><td>AI Module 2, lesson 7</td></tr>
<tr><td>Prompt caching</td><td>AI Module 2, lesson 9; AI Module 7, lesson 4</td></tr>
<tr><td>Time to first token and tail latency (p99)</td><td>AI Module 7, lesson 5</td></tr>
<tr><td>An LLM proxy (gateway) with routing and failover</td><td>AI Module 7, lesson 2</td></tr>
<tr><td>Grounding answers with retrieval</td><td>AI Module 4, lessons 1 and 12</td></tr>
<tr><td>Deciding when to call a tool</td><td>AI Module 2, lesson 6</td></tr>
<tr><td>Small versus large models</td><td>AI Module 1, lesson 8; AI Module 3, lesson 9</td></tr>
<tr><td>Regional deployment and capacity</td><td>AI Module 7, lesson 9</td></tr>
</tbody></table></div>`,
  code: [
    { t: "A voice latency budget with and without an early answer, and hedged LLM requests (plain Python, post figures plus labelled sample timings; real output below)", lang: "Python", src: String.raw`# Voice-agent latency: (1) the end-of-speech -> first-audio budget, with and without
# an early answer; (2) hedged "safety-net" LLM requests. Webex's post gives the
# VAD, turn-detection, TTS and PSTN figures; the retrieval/LLM timings and the
# latency distribution are SAMPLE values. No model is called.
import random, statistics
random.seed(42)

post = {"VAD end-of-speech": 500, "turn detection (p99 bound)": 75,
        "first segment (pre-generated)": 0, "TTS first segment (cache hit)": 20,
        "PSTN return path": 500}
sample_wait = {"retrieval (sample)": 250, "large-model first token (sample)": 700,
               "TTS, no cache (sample)": 150}

early = sum(post.values())
late = post["VAD end-of-speech"] + post["turn detection (p99 bound)"] + sum(sample_wait.values()) + post["PSTN return path"]
print(f"with early answer:    {early:>5} ms  (parts from the post; post measures ~1,300 ms end to end)")
print(f"waiting for full turn: {late:>5} ms  (retrieval + first token + uncached TTS are sample values)")

# Hedging: sample LLM time-to-first-token, mostly ~600 ms with a slow 3% tail.
def ttft():
    return random.gauss(600, 80) if random.random() > 0.03 else random.uniform(2000, 5000)

def pct(xs, p):
    xs = sorted(xs); return xs[int(p / 100 * (len(xs) - 1))]

N, HEDGE_AFTER = 20_000, 800       # send a second, identical request if no token by 800 ms
plain, hedged, extra = [], [], 0
for _ in range(N):
    a = ttft(); plain.append(a)
    if a > HEDGE_AFTER:
        extra += 1
        a = min(a, HEDGE_AFTER + ttft())
    hedged.append(a)
print()
print(f"single request: p50 {statistics.median(plain):5.0f} ms   p99 {pct(plain, 99):5.0f} ms")
print(f"hedged @{HEDGE_AFTER} ms: p50 {statistics.median(hedged):5.0f} ms   p99 {pct(hedged, 99):5.0f} ms   extra requests {extra / N:.1%}")` }
  ],
  deep: `<h4>The real output of the script</h4>
<div class="worked">with early answer:     1095 ms  (parts from the post; post measures ~1,300 ms end to end)<br>waiting for full turn:  2175 ms  (retrieval + first token + uncached TTS are sample values)<br><br>single request: p50   603 ms   p99  4060 ms<br>hedged @800 ms: p50   603 ms   p99  1443 ms   extra requests 3.8%</div>
<p>The first two lines put the post's figures next to a version that waits for the full turn. The post's parts sum to 1,095 ms, against its measured 1.3 s. The second line replaces the cached opening with sample timings for retrieval (250 ms), a large model's first token (700 ms) and uncached TTS (150 ms): about 2.2 s, well past the point where a caller starts saying "hello?". The sample timings are assumptions, but the structure is the point: early generation moves retrieval and the large model <i>off</i> the critical path.</p>
<p>The last two lines simulate hedging on a sample latency distribution where 3% of LLM calls are very slow. Sending a second identical request when the first has not produced a token within 800 ms leaves the median unchanged, cuts p99 from about 4.1 s to about 1.4 s, and costs 3.8% extra requests. The post says Cisco uses parallel "safety-net" requests against slow responses but does not say whether they are sent at once or after a delay, as here; sending immediately would double the cost for every call.</p>
<h4>What the design trades</h4>
<div class="tbl"><table><thead><tr><th>Choice</th><th>What it buys</th><th>What it costs or risks</th></tr></thead><tbody>
<tr><td>Cascaded pipeline instead of one speech-to-speech model</td><td>Each stage tuned and swapped separately; a transcript to ground, log and inspect</td><td>Every stage adds latency, so each needs its own optimisation</td></tr>
<tr><td>Large models instead of small ones</td><td>Accuracy, instruction-following, fewer hallucinations</td><td>Slower; only workable because the early answer hides the delay</td></tr>
<tr><td>Early answer</td><td>Near-instant start while the heavy work runs in the background</td><td>The opening is committed before the question is complete, so it must stay safe and plausible whatever the caller says; several candidates cost extra compute</td></tr>
<tr><td>Entity-aware turn detection</td><td>Does not cut in while a caller reads out a number</td><td>More logic than a silence timer, and it must stay under 75 ms</td></tr>
<tr><td>Hedged requests and reserved capacity</td><td>Predictable tail latency</td><td>Paying for duplicate calls and idle capacity</td></tr>
<tr><td>Pre-synthesised audio and prompt caching</td><td>10–20 ms for the first audio segment</td><td>Only covers phrases common enough to cache</td></tr>
</tbody></table></div>
<h4>What the post does not say</h4>
<ul>
<li><b>Anything about evaluation.</b> No answer-quality figures, no hallucination rates, no task-completion rates, no test sets and no description of how the safety of early openings is checked. For a post arguing that large models are needed for quality, that is a large gap.</li>
<li>How the latencies were measured: number of calls, period, regions, and which statistic the 1.3 s is (median, average or a percentile). Only turn detection carries a percentile (p99).</li>
<li>Why the parts sum to about 1.1 s while the end-to-end figure is about 1.3 s.</li>
<li>Which models are used (only "trillion-parameter commercial models" and Cisco's own), which ASR and TTS engines, or how the multi-model mixtures are chosen.</li>
<li>How the best early opening is picked from the candidates, which model generates them, and what happens if the caller's question turns out to need an opening that does not fit.</li>
<li>Costs of any kind, including the cost of hedged requests and reserved capacity.</li>
<li>Barge-in behaviour in detail: how fast the agent stops speaking, and what happens to a half-played answer.</li>
</ul>
<p>Because this is the vendor describing its own product, with a sales call to action at the end, the latency figures are best treated as self-reported targets met in Cisco's own measurement, not independently verified results.</p>
<h4>How you would build a small version</h4>
<ol>
<li>Start from the cascaded pipeline in AI Module 2, lesson 13, with streaming at every stage and a browser microphone instead of a phone line.</li>
<li>Write down a latency budget from end of speech to first audio, stage by stage, and log a timestamp at every boundary for every turn. Plot median and p99, not averages.</li>
<li>Add entity-aware turn detection: if the partial transcript ends in a digit string or a spelled-out code, extend the silence timeout.</li>
<li>Add an early opening: when the partial transcript is stable for a moment, ask a small, fast model for three short, neutral openings ("Sure, let me check that for you…"), pick one with a simple rule, pre-synthesise it, and play it at end of turn while the large model streams the rest, prompted to continue from that opening.</li>
<li>Put a proxy in front of the LLM with a timeout, one hedged retry after a delay, and a fallback model (AI Module 2, lesson 7; AI Module 7, lesson 2).</li>
<li>Build the evaluation the post does not describe: 50 recorded test calls with expected outcomes, scored for correctness and for whether any early opening was wrong or awkward, plus the latency numbers above. Then test over a real phone line, because that is where the extra 500 ms appears.</li>
</ol>`,
  prod: `<ul>
<li><b>Measure the latency the user feels:</b> from the end of their speech to the first audio they hear, over the real channel. Web demos understate it.</li>
<li><b>Write the budget down stage by stage.</b> On a phone line, Cisco's breakdown gives about 500 ms to the network's return path alone; everything else must fit in what is left.</li>
<li><b>Move slow work off the critical path</b> rather than only making it faster: precompute, cache and start before the input is complete.</li>
<li><b>Commit only to what is safe.</b> Anything generated before the input is complete must make sense whatever comes next.</li>
<li><b>Design for the tail.</b> A proxy with failover, hedged requests and reserved capacity are about p99, not the median.</li>
<li><b>Keep evaluation alongside latency.</b> Fast and wrong is worse than slow; track answer quality per turn even though this post does not describe how.</li>
</ul>
<p><b>In a source-to-pay platform.</b> Voice is less common in procurement, but the pattern carries over to supplier hotlines ("where is my payment?") and to any interactive agent with a tight response budget. A supplier calling about an invoice reads out an invoice number: entity-aware turn detection matters. The answer needs the ERP's payment status: retrieval and a tool call that can be started as soon as the invoice number is recognised, before the caller finishes. A neutral opening ("Let me look up that invoice…") buys the time. And because a wrong payment date said aloud is hard to take back, grounding and a quality eval matter more than in text.</p>
<div class="say"><b>Say it in an interview:</b> "Cisco wrote up how its Webex AI Agent stays responsive on real phone calls. People pause only a few hundred milliseconds between turns, and the phone network alone adds about 500 milliseconds, so there's very little time left. Small models are fast but not reliable enough, so they kept large ones, trillion-parameter commercial models plus Cisco's own, in a cascaded pipeline: VAD, streaming ASR, business logic with entity-aware turn detection and RAG, the LLM, then streaming TTS. The key trick is generating the start of the answer while the caller is still speaking: several candidate openings, the best one cached, played the moment the turn ends, and the full answer continues from it, so the opening has to be safe whatever the question turns out to be. Around that: pre-synthesised audio, an LLM proxy with regional failover, and hedged requests. Their breakdown is about 500 milliseconds for end-of-speech detection, under 75 for turn detection at p99, zero for the first segment, 10 to 20 for TTS and about 500 back over the network, about 1.3 seconds end to end. It's their own product blog, so the numbers are self-reported, and there's nothing on quality evaluation, which is the first thing I'd ask about."</div>
<p><b>Next:</b> this is the last case in the module. Go back to lesson 1's six-question framework and apply it to the case closest to the role you want, then build its small version as the module project: a golden set, a staged eval, one human-review step and a short case-study write-up.</p>`,
  quiz: [
    { q: "Why does the Webex post say web demos are misleading for voice AI?", o: ["Web demos use smaller models", "Web connections are higher quality and skip the phone network's roughly 500 ms of extra latency and encoding, so speed looks easier than on real calls", "Web demos have no speech recognition", "Browsers cannot play audio quickly"], a: 1, why: "The real challenge is answering quickly over real telephone paths, where the PSTN adds latency before any AI runs." },
    { q: "What is the key property of Cisco's early answer generation?", o: ["The opening is a placeholder that is thrown away when the real answer is ready", "Several candidate openings are generated while the caller is still speaking, the best is cached and played at end of turn, and the full answer continues from it, never discarding it", "The agent interrupts the caller to save time", "It uses a smaller model for the whole answer"], a: 1, why: "Because the opening is kept, it must be safe and plausible whatever the caller ends up asking, and able to continue naturally." },
    { q: "Why does Cisco's turn detection need to be entity-aware?", o: ["To detect the caller's language", "So a pause in the middle of a digit sequence, such as an account number, is not taken as the end of the turn", "To translate entities into another language", "To count how many entities the caller mentions"], a: 1, why: "A plain silence timer would cut in while someone reads out a number. Turn detection still has to finish in under 75 ms at p99." },
    { q: "The post's stage times sum to about 1.1 s, but it reports about 1.3 s end to end. What is the right way to repeat this?", o: ["Say 1.1 s, since that is the sum", "Report about 1.3 s as Cisco's self-reported end-to-end figure, note the parts sum to about 1.1 s and that the post does not explain the gap or the measurement method", "Say the post is wrong", "Average the two and say 1.2 s"], a: 1, why: "Repeat numbers as stated, say what they measure, and flag gaps. This is also the vendor's own blog, so the figures are self-reported." },
    { q: "In the lesson's simulation, hedging after 800 ms cuts p99 time to first token from about 4.1 s to about 1.4 s. What does it cost, and what does the post not say?", o: ["Nothing; hedging is free", "3.8% extra requests in the sample; the post does not say whether Cisco's safety-net requests are sent immediately or after a delay, which changes the cost a lot", "It doubles the median latency", "It requires a smaller model"], a: 1, why: "Delayed hedging duplicates only the slow calls. Immediate hedging duplicates every call. (Sample distribution, not Cisco's data.)" }
  ]
},
  ],
  examples: [
    { t: "Pick one case and present it in 90 seconds", b: `<p>Choose the case closest to the role you are applying for (for a procurement platform: lesson 2, 3 or 4). Use lesson 1's framework: problem and constraints, components in data-flow order, the real numbers, what broke and how they changed it, the trade-off you would revisit. Record yourself; cut anything you cannot back with a number or a design reason.</p>` },
    { t: "Map a case onto your own system", b: `<p>Take your current or most recent project and redraw it with the same building blocks the cases use: gateway, retrieval, the agent/workflow boundary, evals, human review, cost controls. Mark which ones you are missing and which incident each missing piece would have prevented.</p>` }
  ],
  checklist: [
    "Explain one case end to end in 90 seconds, with its real numbers",
    "For three cases, say what they would have done differently with today's models, and why",
    "Name the deterministic steps and the model-judgement steps in each enterprise case (lessons 2–4)",
    "Sketch the eval design used in two cases and how they caught a regression",
    "Draw a gateway in front of your own app and list what it logs per request"
  ],
  project: { t: "Build a scaled-down version of one case", b: `<p>Pick one case and build its small version from the lesson's "how you would build a small version" section, on your own data or the course's Riverside FC corpus. Ship it with: a golden set of at least 30 examples, a staged eval (offline, then a shadow run on new inputs), one human-review step for low-confidence outputs, and a short write-up in the case-study format from Stage 3 (problem, architecture diagram, numbers, what broke, what you would change). This is the artefact to show in an AI-native engineer interview.</p>` },
  questions: [
{
      q: "Design the invoice-capture part of an accounts-payable product: supplier PDFs in many languages in, approved invoices in the ERP out.",
      l: "system design",
      a: `<h4>What they are testing</h4><p>Whether you split the problem correctly: what the model should do, what code should do, and where people stay in the loop. Uber's April 2025 post (AI Module 10, lesson 2) is the reference design.</p>
<h4>Answer</h4><ol>
<li><b>Intake:</b> supplier portal (invoice submitted against a PO), email-to-ticket, and upload. Store every file in object storage with an ID; everything downstream works on stored files.</li>
<li><b>Pre-processing and OCR:</b> enhance scans, convert formats, split and normalise pages, then OCR (or send page images to a multimodal model).</li>
<li><b>Extraction:</b> one LLM call returns JSON against a schema: header fields plus a <code>lines</code> array. Validate the JSON and retry on failure. The model extracts everything; it decides nothing.</li>
<li><b>Rules in code:</b> line maths, lines vs total, PO exists, same supplier and currency, duplicate invoice number, and the two- or three-way match against PO and goods receipt with tolerances. Hard failures block; soft ones become reviewer warnings.</li>
<li><b>Review:</b> PDF and fields side by side, every warning in one place. Approved records go to the ERP for payment.</li>
<li><b>Measurement:</b> field-level accuracy against what reviewers finally approved, exact match for IDs and amounts, fuzzy for descriptions, header and lines tracked separately, per supplier, over time.</li>
</ol>
<p>Model choice: start with a strong general model and measure it. Uber's fine-tuned Flan-T5 got over 90% on headers but failed on line items; GPT-4 won there. Uber reports 90% overall accuracy, 70% lower handling time and 25–30% cost saving versus manual.</p>
<h4>Autonomy</h4><p>Straight-through processing only for suppliers with a clean history (Uber lists cases with a history of 100% accuracy as future work), and never for bank-detail changes.</p>
<h4>Common mistakes</h4><ul><li>Asking the model whether to pay.</li><li>Reporting one accuracy number that hides line-item failures.</li><li>Sending invoices with bank and personal data to an external model without checking data-handling terms (Uber's post does not cover this; you should).</li></ul>`,
      follow: ["How would you decide which suppliers qualify for straight-through processing?", "Line items span two pages and the totals do not add up. Where does that get caught, and what does the reviewer see?", "When would you fine-tune a smaller model instead of calling a frontier model?"]
    },
    {
      q: "Your fine-tuned extraction model scores 92% 'accuracy' in offline tests, but the AP team says it is unusable. What do you investigate?",
      l: "scenario",
      a: `<h4>What they are testing</h4><p>Whether you know that one aggregate number hides the failure that matters, which is exactly what Uber hit (AI Module 10, lesson 2).</p>
<h4>Answer</h4><ol>
<li><b>Split the metric.</b> Header fields vs line items, and lines by position (line 1, 2, 3…). Uber's Flan-T5 was over 90% on headers while line accuracy fell after the first line. Invoices with ten lines make that fatal.</li>
<li><b>Per-invoice view.</b> Fraction of invoices with every field right. An invoice with one wrong amount still needs a person, so field-level 92% can mean far fewer usable invoices. Uber reports this view too: 35% of invoices at 99.5% accuracy, 65% above 80%.</li>
<li><b>Check the matching rules.</b> Exact for IDs and amounts, fuzzy for descriptions, and inspect the fuzzy threshold: a near-miss threshold can count wrong text as right or right text as wrong.</li>
<li><b>Look for hallucinations.</b> Fine-tuning made Uber's model invent line data. Check for fields that do not appear in the OCR text at all.</li>
<li><b>Slice by supplier and language.</b> A few high-volume suppliers may dominate the errors; label those first.</li>
</ol>
<h4>Then</h4><p>Run a strong general model on the same split test set as a bar. If it wins on lines, use it, and keep the fine-tune for a later cost round once you can match it.</p>`,
      follow: ["How would you build ground truth if you only have what clerks typed into the ERP?", "How do you detect drift after launch?"]
    },
    {
      q: "Design an agent that lets users correct which supplier (or merchant) a transaction belongs to, without letting the model corrupt master data.",
      l: "system design",
      a: `<h4>What they are testing</h4><p>Safe write access for an LLM: context, retrieval, a constrained action space, validation and staged evaluation. Ramp's merchant-fix agent is the reference (AI Module 10, lesson 3).</p>
<h4>Answer</h4><ol>
<li><b>Input:</b> the user's proposed name, website and category for the transaction.</li>
<li><b>Context:</b> the raw acceptor or supplier string, category code, receipt or invoice images, memos on related transactions.</li>
<li><b>Candidates:</b> retrieve K existing records by embedding similarity of the raw strings plus fuzzy match on the user's typed name. Both are needed because some raw strings (Ramp's example: <code>SERVICE FEE</code>) carry no meaning.</li>
<li><b>Decision:</b> the model first judges whether the request is legitimate, then picks exactly one action: create, update, or reassign to a candidate, with a rationale.</li>
<li><b>Validation in code:</b> action in the menu, reassignment target in the candidate list, protected records and high-impact fields (in procurement: bank details, tax IDs) not editable by the agent. Invalid output goes back with the error for a retry; after N retries, route to a person.</li>
<li><b>Feedback:</b> apply accepted changes immediately; explain rejections in plain language (Ramp found silent rejections confused users).</li>
</ol>
<h4>Evaluation, staged</h4><p>Manual review at tens a day; proxies next (second-correction rate, rejection rate); then an LLM judge plus shadow mode at 100+ a day. Ramp reports close to 100% of requests handled in under 10 seconds, fewer than 10% of transactions corrected twice, and a judge saying nearly 99% of changes improved classification.</p>
<h4>Common mistakes</h4><ul><li>Letting the model write free-form updates to any field.</li><li>Treating every rejection as a failure.</li><li>Trusting the judge before checking it against human labels.</li></ul>`,
      follow: ["How would you check that your LLM judge agrees with people?", "A third of rejections are judged unreasonable. How do you improve that without raising wrong changes?", "Which edits would you never let the agent make in a procurement system, and why?"]
    },
    {
      q: "Ramp's agent rejects 1 in 4 requests. Is that a problem? How would you evaluate an agent whose correct behaviour is sometimes to say no?",
      l: "deep",
      a: `<h4>What they are testing</h4><p>Whether you can evaluate refusals separately from actions, and know the limits of proxy metrics.</p>
<h4>Short answer</h4><p>Not by itself. Ramp says many rejected requests are placeholder data, unrelated merchants, or comments typed into the fix form. A rejection is correct when the request was bad. So measure two things separately: the quality of changes and the quality of rejections.</p>
<h4>How</h4><ol>
<li><b>Label a sample by hand</b> into four cells: correct change, wrong change, correct rejection, wrong rejection. Wrong changes are the expensive cell, because they corrupt shared data.</li>
<li><b>Proxies:</b> second-correction rate for changes (Ramp: under 10% of transactions), rejection rate over time. Know their bias: no follow-up may mean the user gave up.</li>
<li><b>LLM judge with two questions:</b> did this change improve the classification the user asked about; was this rejection reasonable. Ramp reports nearly 99% and nearly two-thirds. Validate the judge on your hand labels first (AI Module 5, lesson 5).</li>
<li><b>Shadow mode</b> for every prompt or model change: the agent says what it would do, the judge scores it, nothing is applied.</li>
</ol>
<h4>Trade-off</h4><p>Lowering rejections usually raises wrong changes. Decide which error costs more (here, wrong changes to master data) and tune toward it.</p>`,
      follow: ["How large should the hand-labelled sample be to compare two prompt versions?", "What would make you distrust the 'second correction' proxy?"]
    },
    {
      q: "Design automated triage for a procurement supplier help desk: identify the supplier, classify the question, detect the language. Agent or workflow?",
      l: "system design",
      a: `<h4>What they are testing</h4><p>The workflow-vs-agent judgement, backed by a real case. Wayfair's October 2025 post (AI Module 10, lesson 4) tried all three options.</p>
<h4>Answer</h4><p>A <b>workflow with one agentic step</b>:</p><ol>
<li>Ticket created → webhook → message queue → consumer starts the graph (event-driven, no polling).</li>
<li>LLM step: classify the question into a fixed label list (payment status, invoice exception, PO change, onboarding, bank-detail change…), JSON output.</li>
<li>LLM step: preferred language.</li>
<li><b>Agent step:</b> a ReAct agent with read-only SQL access to the vendor master, POs and invoices finds the supplier: by email domain, then invoice or PO number, then corrected spellings, with a step limit and "leave empty" as a valid outcome.</li>
<li>Fixed step: write the fields back and route. Bank-detail changes go to a person by rule.</li>
<li>Tracing with alerts on token usage and latency.</li>
</ol>
<h4>Why not the alternatives</h4><p>Wayfair's supervisor-plus-specialists design had agents ignoring each other and the supervisor calling agents it did not need; in one case the language was found and then the ticket was never updated. Their pure workflow was more reliable and cost less, but failed on edge cases like <code>supplier@acme.con</code>. Only the lookup has a path you cannot draw in advance, so only it gets an agent. Wayfair reports 93% on question type (people: 75%), 98% on language, 88% on supplier ID.</p>
<h4>Common mistakes</h4><ul><li>Starting with a multi-agent framework.</li><li>Letting an agent decide whether to save results.</li><li>No evaluation set with planted hard cases.</li></ul>`,
      follow: ["How would you measure whether the agentic lookup is worth its extra cost over the workflow lookup?", "What would you do with tickets where the supplier lookup gives up?", "How would you build the labelled test set for 81 question types?"]
    },
    {
      q: "Your supervisor-plus-specialists agent system sometimes finds the right answer and then fails to act on it. How do you debug and fix it?",
      l: "scenario",
      a: `<h4>What they are testing</h4><p>Multi-agent failure modes and the instinct to remove decisions that should not be decisions.</p>
<h4>Answer</h4><ol>
<li><b>Get traces.</b> One trace per request with every agent call, message and tool call (Wayfair used Arize and found a trace UI more effective than raw logs). Find the failing runs.</li>
<li><b>Classify the failure.</b> Wayfair names two kinds: <i>communication</i> (agent B ignores what agent A found) and <i>coordination</i> (the supervisor calls agents it does not need, repeatedly). Their example: the language was detected and passed along, then the ticket agent decided no JIRA update was needed.</li>
<li><b>Ask which steps are fixed.</b> If every request must classify, look up and write back, those are not decisions. Move them into a workflow in fixed order.</li>
<li><b>Keep agency only where the path varies</b>, such as a lookup that must retry with different keys. That is Wayfair's hybrid.</li>
<li><b>Prove it:</b> run the old and new design on the same labelled set; compare accuracy, model calls, latency and cost. Wayfair's workflow cost less because it made fewer LLM calls.</li>
</ol>
<h4>Guard rails either way</h4><p>Step limits, alerts on token usage and latency, and structured hand-offs (typed fields, not prose) between steps.</p>`,
      follow: ["When is a multi-agent design actually the right choice?", "How would you pass state between steps so nothing is dropped?"]
    },
{
  q: "Design a natural-language-to-SQL assistant for a company warehouse with thousands of tables. Walk through the architecture.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you know that table selection, not SQL writing, is the hard part at scale, and whether you can name real designs (Uber QueryGPT, LinkedIn SQL Bot) with their trade-offs.</p>
<h4>Answer</h4><ol>
<li><b>Route first.</b> An intent step decides whether the request needs SQL at all (LinkedIn found users also wanted table search, dataset questions and syntax help) and which business domain it belongs to (Uber's intent agent maps to one of 12 curated workspaces).</li>
<li><b>Narrow the table space.</b> Curated domains or a popularity filter (LinkedIn cut millions of tables to a few thousand), deprecated tables removed using catalogue flags, certified descriptions for key tables.</li>
<li><b>Retrieve, then re-rank.</b> Embedding search for about 20 candidate tables, an LLM re-ranker down to 5–7, then column selection or pruning so the prompt fits (Uber had single schemas of 40–60K tokens).</li>
<li><b>Let the user confirm where they are the expert.</b> Uber shows the chosen tables with a "Looks Good" button before generation.</li>
<li><b>Generate with context</b>: pruned schemas, allowed values for coded columns, a few similar example queries.</li>
<li><b>Validate and self-correct.</b> Check that names exist, run EXPLAIN, feed exact errors back for a bounded number of retries (LinkedIn).</li>
<li><b>Execute safely</b>: read-only role with the user's own permissions, row and time limits.</li>
<li><b>Evaluate</b> on a golden set from real logged questions with all accepted answers listed; track intent accuracy, table recall/overlap, runs, returns rows, and judged or result-level correctness, end to end and per component.</li>
</ol>
<h4>Trade-offs to mention</h4><ul><li>Every narrowing step is an LLM call: better accuracy, more latency and cost.</li><li>Curated workspaces and certified metadata need owners.</li><li>A human confirmation step suits analysts, not people who do not know the tables.</li></ul>
<h4>Common mistakes</h4><ul><li>Putting the whole schema in the prompt and hoping a bigger context window solves it.</li><li>Scoring by comparing SQL text instead of results or components.</li><li>Forgetting access control: the generated query must run with the asking user's permissions.</li></ul>`,
  follow: ["How would you measure table-selection quality separately from SQL quality?", "A query runs, returns rows, and is still wrong. How do you catch that in evaluation?", "How would you keep the system correct when tables are deprecated and replaced?"]
},
{
  q: "Your text-to-SQL bot keeps producing queries that run but return zero rows. Diagnose and fix.",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Whether you recognise the classic silent failure (invented filter values or missing partitions) and fix it with data, not prompt wording.</p>
<h4>Diagnose</h4><ul>
<li>Log and sample the failing queries. Uber's post gives the typical cause: a filter like <code>status = 'Finished'</code> when the data says <code>'Completed'</code>. The query is valid and returns nothing.</li>
<li>Check date and partition filters: wrong date format, wrong partition column, a time zone shift.</li>
<li>Check joins on keys of different types or granularity.</li>
<li>Add "returns more than 0 rows" as an evaluation signal (Uber tracks exactly this) so the problem shows up in the numbers.</li>
</ul>
<h4>Fix</h4><ul>
<li>Put allowed values for coded columns in the schema context (top-K values, as LinkedIn's knowledge graph does), and keep them fresh from the catalogue.</li>
<li>Always keep partition and date columns when pruning, and give a date-handling instruction with an example.</li>
<li>Add a post-generation check: if a query returns 0 rows, look up the distinct values of each filtered column and offer a corrected query or ask the user.</li>
<li>Re-run the golden set before and after, several times, because run-to-run noise (Uber treats about 5% as noise) can hide or fake an improvement.</li>
</ul>
<h4>Common mistakes</h4><ul><li>Adding "do not invent values" to the prompt and calling it fixed.</li><li>Treating "ran without error" as success.</li></ul>`,
  follow: ["How do you show allowed values for a column with millions of distinct values?", "Should the bot automatically retry with corrected values or ask the user? Why?"]
},
{
  q: "Compare how Uber QueryGPT and LinkedIn SQL Bot choose which tables the model sees. Which would you pick for a procurement analytics team?",
  l: "deep",
  a: `<h4>What they are testing</h4><p>Whether you can compare two real architectures on their mechanisms and fit them to a use case, rather than reciting one.</p>
<h4>Uber QueryGPT</h4><p>Hand-curated <b>workspaces</b> (12 system ones such as Mobility and Ads, plus custom ones). An intent agent picks the workspace, similarity search runs only inside it, a table agent proposes tables and the user confirms or edits them, and a column prune agent shrinks schemas that can reach 40–60K tokens.</p>
<h4>LinkedIn SQL Bot</h4><p>Metadata-driven: a popularity filter (millions of tables to a few thousand), deprecation flags from DataHub, certified descriptions, personal default datasets from the org chart and access history, a knowledge graph with top values and common joins. Embedding retrieval returns 20 tables, an LLM re-ranker keeps 7, a second picks fields. Validation and a self-correction agent follow.</p>
<h4>For procurement</h4><p>A procurement warehouse is small and well defined (POs, PO lines, invoices, payments, suppliers, contracts, cost centres), so I would start Uber-style: one or two curated workspaces, table confirmation for analysts, and allowed-value lists for statuses and currencies. I would add LinkedIn's validator and self-correction from day one, because Uber reported hallucinated columns as unsolved, and LinkedIn's "Fix with AI" pattern inside the BI tool for adoption. If the scope grows to the whole finance warehouse, move toward LinkedIn's metadata and re-ranking approach.</p>
<h4>Common mistakes</h4><ul><li>Claiming either post reports execution accuracy: neither does.</li><li>Ignoring per-dataset access control, which matters most for finance data.</li></ul>`,
  follow: ["What metadata would you require before a procurement table can be used by the bot?", "How would you evaluate the two approaches against each other on your data?"]
},
{
  q: "LinkedIn uses an LLM judge that agrees with humans within 1 point 75% of the time. Is that good enough to gate releases?",
  l: "deep",
  a: `<h4>What they are testing</h4><p>Whether you understand LLM-as-judge calibration and how LinkedIn actually used the judge.</p>
<h4>Answer</h4><p>Not on its own, and LinkedIn did not use it that way. Their benchmark (130+ expert questions across 10 product areas) scores query accuracy with a mix of human review and an LLM judge that grades tables, columns, joins, filters and aggregations. Because the judge is within 1 point of humans only about 75% of the time, it is used to flag cases for review; bigger disagreements often revealed that a correct answer was missing from the benchmark.</p>
<h4>How I would use it</h4><ul>
<li>Gate on cheap, objective metrics first: table and field recall, hallucinated names, syntax correctness, and result checks where execution is safe.</li>
<li>Use the judge for trend detection and triage, not the final verdict on close calls.</li>
<li>Measure agreement properly (exact agreement and Cohen's kappa against two human raters) and re-check it when the judge prompt or model changes.</li>
<li>List all accepted answers per question: LinkedIn found recall was understated by 10–15% without them.</li>
</ul>
<h4>Common mistakes</h4><ul><li>Reporting judge scores as accuracy without stating agreement with people.</li><li>Letting the judge grade without a reference answer.</li></ul>`,
  follow: ["How would you measure judge agreement beyond 'within 1 point'?", "When is executing queries in evaluation better than judging them?"]
},
{
  q: "Our policy chatbot gives confident wrong answers about rules that live in tables inside PDFs. How would you fix it? Use a real example.",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Whether you go to ingestion and retrieval before prompts, and know Uber Genie's EAg-RAG redesign.</p>
<h4>Diagnose</h4><ul>
<li>Open the chunks the bot retrieved for failing questions. If table cells are separated from their headers, the model reads "90 days" without knowing for which data class.</li>
<li>Check whether the right document was retrieved at all, or a similar passage from a different policy.</li>
</ul>
<h4>Fix, following Uber Genie (May 2025)</h4><ol>
<li><b>Loading:</b> every PDF loader Uber tried broke some tables, so they moved the 40+ policies to Google Docs and wrote a custom loader. If you cannot change the format, test parsers table by table, or use a layout or vision parser.</li>
<li><b>Tables:</b> convert tables to markdown and use table-aware chunking so a table stays whole.</li>
<li><b>Enrichment:</b> attach the document summary to each chunk and generate FAQs and keywords per chunk.</li>
<li><b>Retrieval:</b> a query rewriter and splitter, a source identifier that picks likely documents from titles and summaries, a union of vector and BM25 search over the enrichment, then de-duplication and document order.</li>
<li><b>Evaluation:</b> expert reference answers on a golden set (Uber used 100+), scored 0–5 by an LLM judge, so experiments take minutes instead of weeks.</li>
</ol>
<p>Uber reported a 27% relative increase in acceptable answers and a 60% relative reduction in incorrect advice. I would say "relative" when quoting it, because the post gives no baseline.</p>
<h4>Common mistakes</h4><ul><li>Tuning the prompt or swapping the model while the context is broken.</li><li>Evaluating only by expert review, which makes iteration too slow.</li></ul>`,
  follow: ["Your policies change monthly. How do you keep the enrichment and index current?", "When would you add a reranker after the union?"]
},
{
  q: "Uber calls Genie's pipeline 'agentic RAG', but it runs as a fixed sequence. Is it an agent or a workflow, and does it matter?",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you can separate marketing words from the control flow, and choose between workflows and agents on purpose.</p>
<h4>Answer</h4><p>By the definition in this course it is a <b>workflow</b>: the post says the current flow is sequential, with LLM-powered steps (query optimizer, source identifier, post-processor, answer) in a fixed order on LangGraph. No model decides which step to run next. Letting agents choose processing steps as tools, iterative Chain-of-RAG for multi-hop questions and a self-critique agent are listed as future work.</p>
<h4>Why it matters</h4><ul>
<li><b>Predictability:</b> a fixed chain has bounded latency and cost (four LLM calls), and each step can be evaluated alone.</li>
<li><b>Debuggability:</b> failures map to one step; Uber's batch LLM-judge runs can compare versions step by step.</li>
<li><b>When to go agentic:</b> when questions vary a lot in difficulty, for example multi-hop questions that need a second retrieval after reading the first results. Then add a bounded loop with step limits and a stop rule, and keep the simple path for simple questions.</li>
</ul>
<h4>Common mistakes</h4><ul><li>Assuming "agentic" means autonomous.</li><li>Adding a loop before measuring which questions the fixed chain fails on.</li></ul>`,
  follow: ["Design the stop rule for an iterative retrieval loop.", "How would you route simple questions around the extra LLM steps to save latency?"]
},
{
  q: "Design an AI assistant for a procurement app that answers questions on supplier and purchase-order pages, in the style of LinkedIn's routed GenAI product.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you can turn a vague "add AI to the app" request into a pipeline with clear steps, model choices per step, safe access to internal APIs, and a plan for quality and latency.</p>
<h4>Shape of the system</h4><ol>
<li><b>Router (small model).</b> Input: the question plus page context (supplier ID, PO number). Output: in scope or not, and which agent: supplier summary, price check, draft reply. LinkedIn used small models for routing and retrieval for exactly this reason: frequent, simple decisions.</li>
<li><b>Agent plans skill calls.</b> Internal APIs (supplier master, PO history, contract repository) are wrapped as skills: a plain description, a flat LLM-friendly schema, and mapping code to the real API. The agent emits parameters in a structured format.</li>
<li><b>Defensive parsing.</b> A parser repairs common format slips and validates against the schema before any call runs. LinkedIn saw about 10% malformed outputs at first and got to about 0.01% with a parser plus prompt hints; re-asking the model was rejected because it costs latency and GPU.</li>
<li><b>Generation (stronger model).</b> Gets the retrieved records and 2–3 example answers retrieved by embedding similarity (cheap few-shot), and must cite the PO or contract IDs it used.</li>
<li><b>Streaming with guardrails.</b> Stream tokens; fire skill calls as soon as their parameters parse; run PII and access checks on chunks so a user never sees pricing they are not entitled to.</li>
</ol>
<h4>Quality and latency</h4><ul>
<li>Human review of a weekly sample, plus an LLM judge for hallucination calibrated against that reviewer.</li>
<li>Budget latency per token: a 10 ms increase in time-between-tokens over a 200-token reasoning step is about 2 s, LinkedIn's own example.</li>
<li>Expect the curve: LinkedIn reached 80% in the first month and spent four more trying to pass 95%.</li>
</ul>
<h4>Common mistakes</h4><ul><li>One giant agent with every API exposed raw.</li><li>Re-asking the model on every parse error.</li><li>No access check on retrieved data, so one buyer sees another business unit's contracts.</li></ul>`,
  follow: ["How would you decide when to split one agent into two?", "What would you log to find the most common parse failures?", "How do you keep the router from becoming a bottleneck as agents multiply?"]
},
{
  q: "Your assistant's tool-call arguments fail to parse about 10% of the time. What do you do?",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Practical structured-output handling: measuring, repairing cheaply, and knowing what cannot be repaired.</p>
<h4>Answer</h4><ol>
<li><b>Measure and classify.</b> Log every failure with the raw output. Group by cause: code fences, bad indentation, missing spaces, wrong types such as "1337" for an integer, prose instead of a call.</li>
<li><b>Repair the common slips in code.</b> A defensive parser that strips fences, normalises whitespace and coerces types fixes most format errors instantly and for free. LinkedIn did this for YAML skill calls and went from about 10% malformed to about 0.01%, together with prompt hints about the frequent mistakes.</li>
<li><b>Validate against the schema after repair.</b> Repaired output still has to match the tool's schema before anything runs.</li>
<li><b>Fallback for the rest.</b> Prose instead of a call cannot be repaired. Re-ask once, or answer without the tool, and count how often that happens.</li>
<li><b>Consider the provider's structured output or constrained decoding</b> if available (AI Module 2, lesson 5); it removes format errors at the source.</li>
</ol>
<h4>Why not just re-ask?</h4><p>Each re-ask is another model call: more latency, more cost, and on self-hosted GPUs, capacity taken from other users. LinkedIn named exactly this as the reason they chose repair.</p>`,
  follow: ["When is YAML a better choice than JSON for model output, and when is it worse?", "How would you test the parser so a repair never changes meaning?"]
},
{
  q: "Your in-product agent has grown to 45 tools and a 6,000-token system prompt, and behaviour is getting unpredictable. What do you change?",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Whether you recognise tool sprawl and prompt bloat, and know concrete fixes other than "use a bigger model" or "add more agents".</p>
<h4>Diagnosis</h4><p>Shopify hit this with Sidekick. Their rule of thumb: up to about 20 tools have clear boundaries; 20 to 50 blur and combine unexpectedly; past 50 there are several ways to do the same thing. Their system prompt became a pile of special cases and conflicting rules, which they named a death by a thousand instructions.</p>
<h4>Fixes</h4><ol>
<li><b>Audit tool boundaries.</b> List tools that overlap; merge or remove them so each has a job no other tool does.</li>
<li><b>Just-in-time instructions.</b> Move rules out of the system prompt and return them with the tool result they apply to. The core prompt shrinks, the prefix stays stable so prompt caching keeps working, and instructions can vary by feature flag, model version or page.</li>
<li><b>Stay single-agent</b> until there is a clear reason not to. Shopify advises against early multi-agent designs.</li>
<li><b>Prove the change with evals,</b> not by trying it: sampled real conversations, expert labels, a calibrated judge.</li>
</ol>
<h4>Common mistakes</h4><ul><li>Splitting into many agents to hide the sprawl; you now have routing errors as well.</li><li>Putting hard business rules only in the prompt; they belong in code or the tool.</li></ul>`,
  follow: ["How would you measure whether JIT instructions improved behaviour?", "Which instructions must stay in the system prompt?"]
},
{
  q: "How do you know an LLM judge is good enough to gate releases?",
  l: "deep",
  a: `<h4>What they are testing</h4><p>Whether you treat the judge itself as a model that needs evaluation, and know the right agreement statistic.</p>
<h4>Answer</h4><ol>
<li><b>Build ground truth from production.</b> Sample real conversations; have several experts (Shopify used at least three) label them on explicit criteria.</li>
<li><b>Measure humans against each other first.</b> Cohen's kappa (or Kendall's tau, Pearson correlation for scores). That number is the ceiling for any judge.</li>
<li><b>Measure the judge the same way.</b> Use kappa, not raw agreement: a judge that calls everything good can agree 75% of the time on a dataset that is 75% good, and still have kappa near 0.</li>
<li><b>Iterate until close to the human ceiling.</b> Shopify's judge went from kappa 0.02 to 0.61, against 0.69 between humans.</li>
<li><b>Blind swap test.</b> Randomly show reviewers either a human's or the judge's verdict; if they cannot tell which, trust it.</li>
<li><b>Keep re-checking.</b> New failure modes (Shopify's reward hacking) need judge updates; re-measure kappa after each change.</li>
</ol>
<h4>Common mistakes</h4><ul><li>A single 0–10 score with no rubric.</li><li>Reporting percent agreement.</li><li>Calibrating once and never again.</li></ul>`,
  follow: ["What would you do if two experts' kappa is only 0.3?", "One judge or several specialised judges: which and why?", "How would you use the judge as a reward without the model gaming it?"]
},
{
  q: "Should we build our supplier due-diligence assistant as a multi-agent system like Anthropic's Research feature?",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you can justify multi-agent from the task's shape and cost, not from fashion.</p>
<h4>When it fits</h4><p>Anthropic's write-up says multi-agent suits broad, parallel work whose information exceeds one context window, and fits poorly when sub-tasks share heavy context, as in most coding. Due diligence across 12 suppliers and several risk types (financial, sanctions, delivery) is broad and independent: a good fit.</p>
<h4>Design</h4><ol>
<li><b>Lead agent</b> (strong model) plans, writes the plan to storage, and applies an effort rule: one agent for a single fact, a few for a comparison, more for a full assessment, with a hard cap in code.</li>
<li><b>Subagents</b> (cheaper model) each get an objective, output format, allowed sources and boundaries; they search in parallel and write findings to a store, returning references.</li>
<li><b>Lead synthesises,</b> allowed a bounded number of extra rounds.</li>
<li><b>Citation pass:</b> every risk flag links to evidence; claims without a source are dropped.</li>
</ol>
<h4>Costs and risks, with their numbers</h4><ul>
<li>About 15× the tokens of a chat (single agents about 4×). On BrowseComp, token usage alone explained 80% of performance variance, so the quality comes from spending.</li>
<li>Parallelism cut research time by up to 90% on complex queries; their multi-agent system beat single-agent Opus 4 by 90.2% on an internal eval.</li>
<li>Early failures: 50 subagents for simple queries, endless searching, duplicated work from vague tasks.</li>
</ul>
<h4>Verdict</h4><p>Yes for due diligence, if each run is worth the tokens. Keep invoice approval and requisition filling single-agent or workflow.</p>`,
  follow: ["How would you cap cost per run?", "How do you evaluate a run whose steps differ every time?", "What changes if subagents run asynchronously?"]
},
{
  q: "A long-running research agent fails at step 40 of 60. How should production handle it, and how do you deploy new versions without breaking running agents?",
  l: "backend",
  a: `<h4>What they are testing</h4><p>Operational thinking for stateful agents: resume, observability and deployment.</p>
<h4>Failure handling</h4><ul>
<li><b>Checkpoint state</b> after each step (plan, messages, tool results, budgets). Resume from the last checkpoint instead of restarting; Anthropic's research system does this because errors compound in long runs.</li>
<li><b>Tell the agent about tool failures</b> and let it adapt, combined with deterministic retries with backoff for transient errors.</li>
<li><b>Store the plan outside the context.</b> Anthropic's lead agent saves its plan to memory because context beyond 200,000 tokens is truncated.</li>
</ul>
<h4>Observability</h4><ul><li>Trace every model call and tool call with tokens and timing.</li><li>Monitor decision patterns (number of subagents, tool mix, loop counts) without reading user content, as Anthropic describes.</li></ul>
<h4>Deployment</h4><ul><li><b>Rainbow deployments:</b> run old and new versions side by side and shift traffic gradually, so agents mid-run finish on the version they started on.</li><li>Version prompts and tools together with code, so a checkpoint is resumed with compatible definitions.</li></ul>
<h4>Common mistakes</h4><ul><li>Restarting from zero on any error, paying again for 40 steps.</li><li>Deploying a new tool schema that old checkpoints cannot replay.</li></ul>`,
  follow: ["What exactly goes into a checkpoint?", "How long do you keep the old version running?"]
},
{
  q: "Pick a production AI system you have read about and walk me through it in about 90 seconds.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you can explain a real system in a structured way, with real numbers and honest gaps, instead of listing buzzwords. This is lesson 1's six beats: problem, constraint, architecture, numbers, failure and change, trade-off and gap.</p>
<h4>Answer (Wayfair's supplier ticket triage, October 2025)</h4><p><b>Problem.</b> Supplier emails become tickets in a JIRA-based system, and associates had to set three fields by hand: supplier ID, one of 81 question types, and preferred language.</p>
<p><b>Constraint.</b> Inputs are messy (mistyped email domains, missing SKUs), but the fields must be right, because they route the ticket.</p>
<p><b>Architecture.</b> A webhook publishes a new-ticket event to Pub/Sub; a consumer starts a LangGraph workflow. One LLM call classifies the question type, one detects the language, and a ReAct agent with a BigQuery tool finds the supplier ID, trying SKU-based and email-based lookups and reformulating when one returns nothing. The JIRA API writes the fields back. Arize traces every run, with alerts on token usage and latency.</p>
<p><b>Numbers.</b> 93% accuracy on question type (people: 75%), 98% on language, 88% on supplier ID.</p>
<p><b>Failure and change.</b> A supervisor with specialist agents was unreliable: agents ignored each other's outputs and the supervisor called agents redundantly. A pure workflow was reliable and cheaper but broke on edge cases. They kept the workflow and put an agent only on the lookup step.</p>
<p><b>Trade-off and gap.</b> Autonomy only where input is messy. The post does not say how accuracy was measured or whether anyone reviews uncertain tickets, so I would add a confidence threshold with a human queue and a labelled test set.</p>
<h4>Common mistakes</h4><ul><li>Quoting numbers without what they measure.</li><li>Describing tools ("they used LangGraph") instead of data flow.</li><li>Skipping the v1 failure, which is usually the most useful part.</li></ul>`,
  follow: ["How would you measure the 88% supplier-ID accuracy yourself?", "Where would you put a human in this flow, and what threshold would send a ticket there?", "What would make you move the language step into the agent as well?"]
},
{
  q: "You are reading a vendor-published case study that claims 80% of support tickets are now handled by AI and a 65% cost reduction. How do you evaluate it before using the design at work?",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Critical reading of evidence, and whether you can separate a useful engineering pattern from marketing claims (lesson 1's "reading the numbers", applied to lesson 11).</p>
<h4>Answer</h4><p><b>Classify the source.</b> A case study on the blog of the company selling the platform is self-reported and selected: you see the best story. That does not make it false; it means the numbers are claims, not evidence.</p>
<p><b>Classify each number.</b> "80% handled by AI" needs a definition: handled end to end, or with human oversight (Zepto's post says both)? "65% reduction in support cost or support tickets" mixes two different measures. Ask for the baseline, the period, and whether ticket volume or mix changed at the same time.</p>
<p><b>Look for internally consistent, falsifiable detail.</b> Zepto's post gives specifics that hang together: a golden set that grew from 500 to 5,247 examples while the dev-to-prod accuracy gap fell from 8 to 0.4 points; an intent regression from about 92.1% to 87.4% caught before release; single-metric optimisation that raised latency 133% and lowered CSAT. Specific failure stories are more credible than headline percentages.</p>
<p><b>List what is missing.</b> No model names, thresholds, absolute latency or cost per ticket, or method for avoiding overfitting the golden set when prompts are optimised against it.</p>
<p><b>Adopt the pattern, verify the outcome yourself.</b> Tracing, a growing golden set, calibrated judges, a multi-metric gate and risk-stratified sampling are sound regardless of the headline figures. Pilot them on your own traffic and measure your own baseline first.</p>
<h4>Common mistakes</h4><ul><li>Repeating vendor numbers as facts in a design review.</li><li>Dismissing the whole post because it is marketing; the engineering detail can still be good.</li></ul>`,
  follow: ["What would you need to see to believe the 65% figure?", "How would you avoid overfitting a golden set that prompt optimisation runs against?", "Which one of Zepto's practices would you adopt first, and why?"]
},
{
  q: "Design the evaluation and release process for a fleet of support agents that change weekly.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you treat evaluation as infrastructure: tracing, datasets, scorers, gates and monitoring as one loop, as in Zepto's evaluation-first design (lesson 11).</p>
<h4>Design</h4><ol><li><b>Trace everything first.</b> Every router decision, model call and tool call with a ticket id, stored queryably (spans in a table). Without traces there is nothing to evaluate.</li>
<li><b>Define pillars and thresholds.</b> For example: customer experience (resolution, tone), operational efficiency (latency, escalation rate), risk and compliance (groundedness, policy violations, injection resistance), financial impact (wrong refunds). Each gets a numeric threshold.</li>
<li><b>Golden set as a product.</b> Start with a few hundred real tickets across intents plus adversarial cases from security; add every production failure. Track the gap between offline and production accuracy as a signal of how representative it is.</li>
<li><b>Scorers.</b> Code checks for anything deterministic (intent label, tool name and arguments, latency); LLM judges for reply quality, calibrated against human labels and never expected to beat human-to-human agreement (kappa as the ceiling). Use several judges for high-stakes calls.</li>
<li><b>Gate in CI.</b> A change ships only if it meets every threshold and matches or beats production. Never gate on a single metric: Zepto reports that optimising intent alone raised latency 133% and lowered CSAT.</li>
<li><b>Release.</b> Canary to a slice of traffic, compare online metrics, then promote; keep rollback one click away (AI Module 7, lesson 10).</li>
<li><b>Monitor by risk.</b> Sample new flows, negative sentiment, high-value customers and fraud-prone cases at higher rates; alert on critical metrics every few minutes; feed failures back into the golden set.</li></ol>
<h4>Trade-offs</h4><p>More gates slow shipping; a slow suite gets bypassed. Keep the CI suite fast (hundreds of cases, cached judge results), and run the larger set nightly.</p>`,
  follow: ["How do you keep the LLM judge honest when the underlying model changes?", "How big should the golden set be before you trust the gate?", "What would you alert on every 5 minutes, and what only daily?"]
},
{
  q: "A judge model agrees with your human labels 70% of the time. Is that good enough to gate releases?",
  l: "deep",
  a: `<h4>What they are testing</h4><p>Whether you understand judge calibration: agreement must be compared with a ceiling and corrected for chance.</p>
<h4>Short answer</h4><p>It depends on how often humans agree with each other, and on chance agreement. Raw percentage agreement can be high just because one label dominates.</p>
<h4>How to decide</h4><ul><li><b>Measure the human ceiling.</b> Have two or three people label the same items and compute Cohen's kappa between them. Zepto treated human disagreement on produce-quality photos as its reliability ceiling; Shopify reports a human-to-human kappa of 0.69 and raised its judge from 0.02 to 0.61.</li>
<li><b>Use kappa, not raw agreement</b> (AI Module 5, lesson 5). If 70% of items are "pass", a judge that always says pass gets 70% agreement and kappa 0.</li>
<li><b>Check the distribution, not just the average.</b> Zepto's model piled scores at 3 while humans used 4 and 5; matching the shape of the human distribution mattered.</li>
<li><b>Gate on what the judge is good at.</b> Use code checks for deterministic metrics and the judge only for subjective quality; use several judges for high-stakes decisions; route disagreements to people.</li></ul>
<h4>Verdict</h4><p>If humans agree at kappa 0.7 and your judge is at 0.6 against them, it is close to the ceiling and usable as one signal in a multi-metric gate. If your judge's kappa is near 0, the 70% is an artefact of class imbalance and it should not gate anything.</p>`,
  follow: ["How would you recalibrate the judge after a model upgrade?", "When would you use several judges instead of one?", "How do you handle items where humans themselves disagree?"]
},
{
  q: "You need an LLM to classify every search query on a site with tens of millions of searches a day, within a tight latency budget. Design it.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Cost and latency thinking at scale: whether you see that repeated inputs can be precomputed, and how to tier models (Yelp, lesson 12).</p>
<h4>Design</h4><ol><li><b>Measure the traffic shape.</b> Count frequency per normalised query. Search traffic follows a power law: in the lesson's sample log, the top 100,000 of 1,000,000 distinct queries carried 84.0% of searches.</li>
<li><b>Get quality with the best model, offline.</b> Write the prompt with a frontier model, adding retrieved context (Yelp added names of businesses users viewed after the query). Keep the label set to what a model can know.</li>
<li><b>Prove it.</b> Offline against human-labelled sets and the current system, then an A/B test on cached head queries only.</li>
<li><b>Distil.</b> Label a representative golden set with the big model, clean it with human review, fine-tune a small model (Yelp reports GPT-4o-mini up to 100x cheaper than its GPT-4 prompt).</li>
<li><b>Precompute.</b> Batch-run the small model over the head (tens of millions of queries) into a key/value store. Request time becomes a lookup: no model call.</li>
<li><b>Tail.</b> A tiny real-time model (BERT or T5 class) for unseen queries, or a safe default; log misses so the next batch covers them.</li>
<li><b>Refresh.</b> Re-run the batch on a schedule and when the label set or model changes.</li></ol>
<h4>Trade-offs</h4><p>Precomputed answers go stale and never cover brand-new queries; the small model copies the big model's errors; each extra slice of the tail costs as many calls as it has distinct queries but adds little traffic. Measure hit rate, accuracy on a held-out set, and cost per 1,000 searches.</p>`,
  follow: ["How would you normalise queries into cache keys?", "How do you decide the head/tail threshold?", "What changes if answers must be personalised per user?"]
},
{
  q: "When does distilling a large model into a smaller fine-tuned one make sense, and what can go wrong?",
  l: "deep",
  a: `<h4>What they are testing</h4><p>Whether you know distillation as a cost tool with data-quality risks, not a free win (AI Module 9, lesson 11; Yelp, lesson 12).</p>
<h4>When it makes sense</h4><ul><li>The task is narrow and stable (classification, tagging, extraction with a fixed schema).</li><li>Volume is high enough that per-call cost or latency dominates.</li><li>You already have a large model that does the task well, proven offline and ideally online.</li><li>You can build a clean, representative labelled set.</li></ul>
<h4>How</h4><p>Yelp's sequence is a good template: iterate the prompt on the expensive model using real traffic; label a large representative sample; re-label or remove likely mislabels (quality over quantity); fine-tune the small model; compare it against the big model on a held-out set; deploy, often in batch.</p>
<h4>What can go wrong</h4><ul><li><b>Inherited errors:</b> the student learns the teacher's mistakes, so label cleanup matters more than label count.</li><li><b>Distribution gaps:</b> a sample that misses the tail produces a student that fails there.</li><li><b>Drift:</b> when the task, taxonomy or input mix changes, the student must be retrained; the big prompt could be edited in minutes.</li><li><b>Forgetting:</b> fine-tuning can damage general abilities the task quietly relied on (AI Module 9, lesson 7).</li><li><b>Hidden cost:</b> training, evaluation and retraining pipelines are real engineering work.</li></ul>
<h4>Alternatives</h4><p>A smaller prompted model, prompt caching, or precomputing the big model's outputs for repeated inputs may get most of the savings with less risk.</p>`,
  follow: ["How many labelled examples would you start with?", "How do you detect when the distilled model needs retraining?", "When would you keep the big model and cache its outputs instead?"]
},
{
  q: "Design an internal AI gateway for a company with 100 teams using several LLM providers.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Platform thinking: access, quotas, routing, audit, cost and data protection in one service, as in Grab's and Uber's gateways (lesson 13).</p>
<h4>Design, in request order</h4><ol><li><b>Onboarding.</b> A short RFC and checklist per use case; deeper governance review for restricted data. Self-service exploration keys that expire in days, have low limits and work only in staging.</li>
<li><b>Interface.</b> An OpenAI-compatible API, so existing SDKs work by changing the base URL; translators to each provider's format.</li>
<li><b>Auth and path rules.</b> Internal keys map to a team and to the providers and features it may use.</li>
<li><b>Limits.</b> Per-key limits on requests <i>and</i> tokens, plus daily and monthly cost caps; separate quota or async paths for batch jobs so they cannot starve online traffic.</li>
<li><b>Key swap.</b> Provider credentials live only in the gateway.</li>
<li><b>Data protection.</b> Optional PII redaction with placeholders and restoration on the way back (Uber), measured for its latency and quality cost.</li>
<li><b>Routing.</b> To reserved capacity or other regions; fallback to an equivalent model on 429 or 5xx, recorded in the log.</li>
<li><b>Audit and cost.</b> One row per call (team, model, tokens, latency, status, optionally bodies) to the data lake; per-request cost, a daily rollup, showback dashboards and alerts.</li>
<li><b>Reliability.</b> Stateless replicas behind a load balancer, provider SDK integration tests in CI (Grab's fix for proxy edge cases).</li></ol>
<h4>Trade-offs</h4><p>A shared dependency and an extra hop for every call; following OpenAI's API shape ties you to its conventions; logging full bodies helps security but creates a sensitive store that needs retention and access rules.</p>`,
  follow: ["How would you share a fixed provider quota fairly between batch and online teams?", "What would you log by default, and what only on request?", "How do you roll out a new provider without breaking existing clients?"]
},
{
  q: "Should an AI gateway redact PII from every prompt before it reaches an external provider?",
  l: "security",
  a: `<h4>What they are testing</h4><p>Security trade-off reasoning: protection by default versus latency and answer quality (Uber's GenAI Gateway, lesson 13; AI Module 8, lesson 6).</p>
<h4>Short answer</h4><p>Redact by default for external providers when data handling rules require it, but treat redaction as a measured feature with exceptions, not a free switch.</p>
<h4>Reasoning</h4><ul><li><b>For:</b> outside providers never see names, phone numbers or account details; one control covers every team; it simplifies security review. Uber's gateway replaces entities with typed placeholders such as ANONYMIZED_NAME_0 and restores them in the response.</li>
<li><b>Costs Uber names:</b> added latency, and possibly lower quality, because the model loses context it may need.</li>
<li><b>Mapping problems:</b> Uber numbers placeholders by position, so the same name can get different placeholders in different inputs, which complicates multi-turn conversations.</li>
<li><b>Detection errors:</b> missed entities leak; false positives remove useful text (product names that look like people).</li></ul>
<h4>A practical policy</h4><ol><li>Classify use cases at onboarding: which data they send and to which providers.</li><li>Redact by default for external providers; allow exceptions for approved providers under contract, or route sensitive workloads to self-hosted models.</li><li>Keep a stable mapping per conversation, stored in the gateway with a short retention.</li><li>Measure the effect on a labelled set: latency added and answer quality with and without redaction.</li><li>Log that redaction happened, not the original values.</li></ol>`,
  follow: ["How would you keep placeholders consistent across turns of a conversation?", "When would self-hosting be better than redaction?", "How do you test the redactor's recall?"]
},
{
  q: "Design a guardrail that checks every chatbot reply for hallucinations before a user sees it, without doubling your LLM bill or latency.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you can trade cost, latency and safety deliberately, and whether you know a real pattern for it (DoorDash's two-tier guardrail, lesson 14).</p>
<h4>Answer</h4><p><b>Clarify.</b> What counts as a failure (unsupported claims, policy violations, wrong language)? What happens to a blocked reply? What is the latency budget per turn?</p>
<p><b>Tier 1 on every reply: cheap and strict.</b> Split the reply into sentences and compare each with sliding windows over the retrieved source text, using embedding similarity (or an NLI classifier). Take the <b>minimum</b> sentence score, not the average, so one invented claim cannot hide behind copied text. Tune the threshold so it rarely passes a bad reply; false alarms are acceptable because they only cost a tier-2 call.</p>
<p><b>Tier 2 only on flags.</b> An LLM grader gets the reply, the sources and the conversation, and returns structured JSON: grounded, coherent, policy-compliant, plus a rationale for debugging. A reply must pass all checks.</p>
<p><b>Failure path.</b> Decide up front: one regeneration at most, then hand off to a human. DoorDash chose to default to human agents rather than keep retrying, because retries add latency and problem replies are relatively few.</p>
<p><b>Evidence it works.</b> DoorDash reports 90% fewer hallucinations and 99% fewer potentially severe compliance issues after moving from a single expensive guardrail model (too slow and token-hungry) to this design.</p>
<p><b>Monitor.</b> Escalation rate to tier 2, block rate, hand-off rate, and a weekly human review of a sample of passed replies to estimate what tier 1 misses.</p>
<h4>Common mistakes</h4><ul><li>Running an LLM judge on every reply without measuring the cost.</li><li>Averaging sentence scores.</li><li>No defined behaviour when the guardrail says no.</li></ul>`,
  follow: ["How would you choose the tier-1 threshold, and with what data?", "What does tier 1 miss, and how would you estimate how often?", "How would you check that an API action the bot takes matches what its reply says?"]
},
{
  q: "Your support bot's quality is slipping, but CSAT and escalation rates are too noisy to tell you why. How do you build monitoring that tells you what to fix?",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Error analysis before metrics, LLM-as-judge with calibration, and regression prevention (DoorDash's LLM Judge, lesson 14).</p>
<h4>Answer</h4><p><b>Read first.</b> Coarse signals (feedback, how often a human gets involved, resolution speed) say something is wrong, not what. Read a few hundred transcripts and name the failure types. DoorDash did this over thousands of chats and arrived at five aspects: retrieval correctness, response accuracy, grammar and language accuracy, coherence with context, and relevance to the request.</p>
<p><b>One monitor per aspect.</b> Use the cheapest method that works: a regular expression for language or format checks, an LLM grader prompt for accuracy and relevance.</p>
<p><b>Open questions to discover, multiple choice to monitor.</b> Ask the judge open-ended questions on a sample to find new issues; summarise them; turn the frequent ones into multiple-choice questions or rules so they can be tracked consistently over time.</p>
<p><b>Calibrate.</b> A human team reviews a random sample; compare with the judge and fix the judge when they disagree.</p>
<p><b>Close the loop.</b> Route findings to the right owner: some failures are KB content (DoorDash removed misleading terminology), some retrieval, some prompts. Every new issue becomes a regression test (DoorDash used Promptfoo) that runs on every prompt change and blocks failures.</p>
<h4>Common mistakes</h4><ul><li>Choosing metrics before reading data.</li><li>Trusting an uncalibrated judge.</li><li>Fixing prompts when the source document is wrong.</li></ul>`,
  follow: ["How many human-reviewed transcripts a week would you need to trust the judge?", "How would you stop the regression suite from growing too slow to run on every change?", "Which aspects would you check with rules instead of an LLM, and why?"]
},
{
  q: "Your RAG system pays a vendor for reranking and the bill is growing. Walk me through replacing it with your own model without hurting answer quality.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Distillation, ranking metrics, and a safe rollout ladder (Intercom Fin, lesson 15).</p>
<h4>Answer</h4><p><b>Options.</b> Keep the vendor; use an open-source reranker; use an LLM as reranker; train your own. Intercom found open-source BGE models below the quality bar and an LLM reranker too slow for live chat, so it trained its own.</p>
<p><b>Model.</b> A cross-encoder: query and passage read together (<code>[CLS] q [SEP] p [SEP]</code>), mean-pooled, a linear head for one score. Intercom used ModernBERT-large (8,192-token context).</p>
<p><b>Labels without humans.</b> Log real queries with their retrieved candidates. Have a strong LLM rank each candidate set: Intercom did 400,000 queries × 40 candidates = 16M pairs. Train with a pairwise loss (RankNet) so the model learns order. Spot-check the teacher against human judgement first.</p>
<p><b>Prove it in three rungs.</b> (1) Offline benchmark with MAP, NDCG@10, Recall@10, Kendall tau: Intercom's MAP went 0.521 to 0.612 over Cohere Rerank-v3.5. (2) Backtest on recent real conversations through a frozen pipeline, measuring cited passages inside the context budget: recall 0.677 to 0.698 at 1,500 tokens. (3) A/B test on the business metric: 1.5M conversations, Resolution Rate up at p &lt; 0.01, P50 latency unchanged at about 150 ms.</p>
<p><b>Result to aim for.</b> Intercom cut reranking cost by 80%. Include training and GPU serving in your own cost comparison.</p>
<h4>Common mistakes</h4><ul><li>Trusting an offline benchmark labelled by the same kind of LLM that produced the training labels.</li><li>Reporting P50 only.</li><li>Changing several pipeline parts at once, so the backtest cannot isolate the reranker.</li></ul>`,
  follow: ["How would you detect that your student model has inherited the teacher's blind spots?", "What latency percentiles would you gate on, and why?", "When is the vendor the right answer after all?"]
},
{
  q: "Explain MAP, NDCG@10, Recall@10 and Kendall tau for a reranker. Which would you optimise, and which would you show a product manager?",
  l: "ml basics",
  a: `<h4>What they are testing</h4><p>Whether you understand what each ranking metric rewards, and how ranking connects to answer quality (lesson 15).</p>
<h4>Answer</h4><p><b>Recall@10:</b> of the relevant passages, the share in the top 10. Ignores order within the 10.</p>
<p><b>MAP:</b> for each query, average the precision at each position where a relevant passage appears, then average over queries. Rewards putting relevant passages early.</p>
<p><b>NDCG@10:</b> graded relevance with a logarithmic discount by position, divided by the ideal ordering's score. Best when relevance has levels.</p>
<p><b>Kendall tau:</b> agreement of the whole order with a reference: pairs ordered the same minus pairs flipped, over all pairs. Closest to what a pairwise loss like RankNet optimises.</p>
<p><b>Which to optimise.</b> Train with a pairwise loss; select models on NDCG or MAP. But the decision metric is downstream: what reaches the LLM inside the context budget. In the lesson's sample, a model that puts a 700-token irrelevant passage first fits 1 of 3 relevant passages into 1,500 tokens; the better one fits 2.</p>
<p><b>For the PM:</b> the online outcome. Intercom reported Resolution Rate (significant at p &lt; 0.01), unchanged P50 latency and 80% lower reranking cost, with offline metrics as supporting evidence.</p>
<h4>Common mistakes</h4><ul><li>Reporting Recall@k only, which hides ordering problems that matter under a token budget.</li><li>Treating loss values as a comparison metric between models.</li></ul>`,
  follow: ["How do you build the relevance labels for these metrics?", "Why might offline gains of 17% shrink to 3% in a backtest?", "How would you compute these metrics when relevance is graded 0–3?"]
},
{
  q: "Build enterprise search across email, docs, calendars and tickets with a p95 latency target under 2 seconds. Would you use a vector index?",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you design from constraints rather than defaults (Dropbox Dash, lesson 16).</p>
<h4>Answer</h4><p><b>Constraints.</b> Diverse, fragmented, multimodal data that changes constantly and has per-user permissions; Dash's target was under 1 to 2 seconds for over 95% of queries.</p>
<p><b>Freshness.</b> Periodic syncs plus webhooks where the source supports them. Not live API calls at query time (Dropbox notes they can push latency well above a few seconds) and not constant re-indexing (throughput and latency spikes).</p>
<p><b>Retrieval.</b> I would not default to a vector index. Big embedding models are slow, and meeting the latency target could force a small, less accurate one. Dash uses a lexical index without pre-chunking, chunks documents on the fly at query time, and reranks chunks with a larger embedding model. Workplace queries are full of exact names and IDs, which keyword search handles well. I would still benchmark a vector or hybrid index on the same question set.</p>
<p><b>Permissions.</b> Filter by the user's access at retrieval, before reranking or generation.</p>
<p><b>Generation.</b> A model-agnostic LLM layer, with prompts tuned and evaluated per model, since prompts do not transfer.</p>
<p><b>Evaluation.</b> Public sets (Natural Questions, MuSiQue, MS MARCO) plus your own, with LLM-judged correctness and completeness and source precision/recall/F1, end to end. Track per-stage latency to see what chunking and reranking cost.</p>
<h4>Common mistakes</h4><ul><li>Choosing a vector database before stating a latency target.</li><li>Enforcing permissions after generation.</li><li>Assuming one prompt works across models.</li></ul>`,
  follow: ["How would you measure the latency cost of query-time chunking?", "Where would you enforce permissions, and how would you test it?", "When would you add a vector index alongside the lexical one?"]
},
{
  q: "An agent must answer multi-step questions like 'notes for tomorrow's all-hands'. Compare a tool-calling loop with having the model write a program, and explain how you would run that program safely.",
  l: "security",
  a: `<h4>What they are testing</h4><p>Agent planning patterns and safe execution of model-written code (Dropbox Dash, lesson 16).</p>
<h4>Answer</h4><p><b>Tool-calling loop.</b> The model picks a tool, sees the result, picks again. Adaptive, but a model call per step, harder to test, and failures are buried in a transcript.</p>
<p><b>Code as plan (Dash).</b> One model call writes a short program in a Python-like language over approved helpers: resolve "tomorrow" to a window, find the meeting with "all-hands" in the title, fetch its attached documents. Benefits: each step's result is visible, so failures point to a line; testing is more deterministic; outputs can be type-checked (must be a list of documents). Cost: less adaptive unless you add replanning.</p>
<p><b>Validation before execution.</b> Static analysis for security risks, correctness and missing functions. The planner may assume a helper exists; if not, a second model call implements it (I would review or test generated helpers before reuse). Then dry runs and run-time type enforcement.</p>
<p><b>Execution.</b> Dropbox built a minimal interpreter from scratch with only the needed features, deliberately without CPython parity, to remove the risks of a full interpreter. In my own version: parse with an AST, whitelist node types and helper names, evaluate with a small custom evaluator (never <code>exec</code>), run helpers with the user's permissions, and set time and step limits.</p>
<h4>Common mistakes</h4><ul><li>Sandboxing full Python and hoping nothing escapes.</li><li>Letting generated helpers into production without tests.</li><li>No per-step logging.</li></ul>`,
  follow: ["How would you add replanning when step 2 returns nothing?", "What limits would you put on loops and data size in the interpreter?", "How would you evaluate the planner separately from the helpers?"]
},
{
  q: "You need semantic search over billions of images and documents, and the budget is tight. Where does the money go, and how do you cut it?",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Cost engineering of a retrieval pipeline end to end, not just model choice (Figma, lesson 17).</p>
<h4>Answer</h4><p><b>Profile first.</b> Figma expected embedding to dominate; instead the biggest cost was finding and thumbnailing what to embed, and the second was OpenSearch holding a large index in memory.</p>
<p><b>Preprocessing.</b> Figma rewrote Ruby parsing of JSON-serialised files in C++ without the intermediate serialisation, and moved thumbnail rendering from GPUs to cheaper, faster CPU instances with llvmpipe.</p>
<p><b>Process less.</b> Debounce: index each file at most every 4 hours instead of on every change, so only 12% of the data is processed. Prune: drop drafts, duplicates and unchanged copies; the index halved and results improved.</p>
<p><b>Index memory.</b> Quantize vectors from 4-byte floats (small accuracy loss). Rough sizing: a billion 512-dimension float vectors is about 2 TB before replicas; int8 is a quarter of that.</p>
<p><b>Inference.</b> Batch requests to the embedding endpoint, parallelise download and resize, and find the batch size where latency stops growing sublinearly. Autoscale for the daily cycle.</p>
<p><b>Rollout.</b> If a feature requires a whole team indexed, a small beta still costs nearly a full backfill; budget for that.</p>
<h4>Common mistakes</h4><ul><li>Optimising the model while preprocessing dominates.</li><li>Indexing every intermediate edit.</li><li>Quantizing without measuring the recall change.</li></ul>`,
  follow: ["How would you measure the recall cost of quantization?", "What staleness would users accept, and how would you find out?", "How would you prioritise backfill order across teams?"]
},
{
  q: "After launching vector search, some documents silently stop appearing in results, and results differ between requests. How do you debug it?",
  l: "backend",
  a: `<h4>What they are testing</h4><p>Treating a vector index like a database with failure modes (Figma's two OpenSearch bugs, lesson 17).</p>
<h4>Answer</h4><p><b>Split the symptoms.</b> Non-deterministic results and missing documents are probably different bugs.</p>
<p><b>Non-determinism.</b> Pin queries to primaries and then to each replica (preference parameters) and compare. Figma found replicas returning different results on clusters using segment replication, from an error in the k-NN plugin's delete path; AWS's OpenSearch team helped and the fix shipped upstream in k-NN pull request #1808. Check plugin versions and upstream issues before rewriting your code.</p>
<p><b>Missing documents.</b> Count documents that have metadata but no vector. Look for a pattern: Figma's vectors disappeared after updates such as file renames, because vectors had been excluded from <code>_source</code> to save space, and OpenSearch rebuilds a document from <code>_source</code> on update. Fix: keep the optimisation but supply the vector on every update, re-fetched from the source of truth (DynamoDB in Figma's case).</p>
<p><b>Prevent.</b> A scheduled job that compares vector counts with the source of truth and re-embeds gaps; a replica-consistency check in CI or canary; integration tests for every update path.</p>
<h4>Common mistakes</h4><ul><li>Blaming the embedding model for an indexing bug.</li><li>Keeping vectors only inside the search index, with no way to rebuild.</li></ul>`,
  follow: ["What metrics would have caught each bug earlier?", "How would you backfill missing vectors without overloading the cluster?", "What trade-off did excluding vectors from _source buy, and was it worth it?"]
},
{
  q: "Your text-to-SQL assistant picks the wrong table about half the time. You can spend a quarter on a bigger model, on table documentation, or on few-shot examples from query logs. What do you do?",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you diagnose before you spend, and whether you know what real teams measured: Pinterest (table documentation for table search) and Swiggy Hermes (past queries as few-shot examples).</p>
<h4>Answer</h4><ol>
<li><b>Split the failure.</b> Measure table retrieval on its own (did the right table reach the prompt?) separately from SQL correctness given the right tables. Decoupled evaluation, as Uber does in lesson 5.</li>
<li><b>If retrieval is the problem, fund documentation.</b> Pinterest's table search found the right table 40% of the time without table documentation in the embeddings and up to 90% with it weighted in. Start with the top-tier tables people actually query; have an LLM draft summaries from schema plus recent queries and have owners correct them.</li>
<li><b>If SQL given the right table is the problem, mine the logs.</b> Swiggy generated the question each past Snowflake query answers (SQL2Text with Claude) and retrieved similar ones as examples: 54% to 93% on about 100 tagged queries. Filter out deprecated tables and wrong logic first.</li>
<li><b>Retrieve tables first, then columns</b> (Swiggy), and add allowed values for filter columns (Pinterest's <code>'WEB'</code> versus <code>'web'</code>).</li>
<li><b>Only then consider a bigger model</b>, and A/B it on the same benchmark.</li>
</ol>
<h4>Trade-offs to mention</h4><ul><li>Documentation needs owners and decays; examples copy old mistakes.</li><li>Both posts' benchmarks are small and in-house: good for comparing versions, not companies.</li></ul>
<h4>Common mistakes</h4><ul><li>Upgrading the model without knowing which stage fails.</li><li>Indexing every table, including deprecated and scratch tables.</li></ul>`,
  follow: ["How would you build the 30-question benchmark, and who tags it?", "How do you keep few-shot examples from teaching a deprecated table?", "Where would you put a SQL validator, and what would it check?"]
},
{
  q: "Compare how Pinterest and Swiggy keep a human in the loop in text-to-SQL, and say which you would choose for business users who do not know SQL.",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Whether you match the human check to the user's expertise.</p>
<h4>Answer</h4><ul>
<li><b>Pinterest</b> asks analysts to confirm or edit the top K tables before SQL is generated. That works because analysts recognise their tables; the SQL appears in their editor where they can read it.</li>
<li><b>Swiggy Hermes</b> serves people in Slack who may not read SQL. Its agent asks clarifying questions when a prompt is incomplete, and every answer lists its assumptions (for example "LD orders" read as a distance condition), the logical steps, and a confidence score from 1 to 3. Replies are private to the asker, data access follows Snowflake roles, and weekly Yes/No feedback gets a root-cause review for every No.</li>
<li><b>For non-SQL business users</b> I would choose Swiggy's style: a table list means nothing to them, but "I interpreted late as paid after due date" is something they can check. Low-confidence answers would route to an analyst.</li>
</ul>
<h4>Common mistakes</h4><ul><li>Showing generated SQL to people who cannot read it and calling that oversight.</li><li>Forgetting that the query must run with the asker's own permissions.</li></ul>`,
  follow: ["How would you calibrate the 1–3 confidence score?", "What would you log for audit in a finance setting?", "How do you stop clarifying questions from annoying expert users?"]
},
{
  q: "Design a service that lets any team run an LLM prompt over 5 million rows overnight, cheaply and reliably.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Batch-processing plumbing: limits, file formats, retries, durability, cost attribution. Instacart's Maple is the reference design.</p>
<h4>Answer</h4><ol>
<li><b>Interface:</b> a CSV or Parquet file plus a prompt template in; the same file with an answer column out (Maple's contract).</li>
<li><b>Split</b> into batches under both provider caps: Maple's provider allows 50,000 prompts or 200MB per batch, so 5M short prompts is at least 100 batches, more if prompts are large. Store batches as Parquet on S3, not in a database.</li>
<li><b>Send through the company LLM gateway</b> so usage and spend are recorded per job and team.</li>
<li><b>Poll and download</b>; results arrive within the provider's 24-hour window (most of Maple's batches took under 12 hours, averaging 2.6 tasks per second).</li>
<li><b>Retry by failure type:</b> expired and rate-limited tasks retry in new batches; refusals at most twice; invalid images only after checking the URL.</li>
<li><b>Durable execution</b> (Temporal in Maple) so a crash resumes from the last finished batch.</li>
<li><b>Merge</b> by row ID, validate each answer against a JSON schema, and write rejects to a separate file.</li>
<li><b>Quality gate:</b> run a 200-row sample in real-time mode and review it before the full job.</li>
</ol>
<h4>Trade-offs to mention</h4><ul><li>Batch saves up to 50% but takes hours; keep real-time mode for small urgent jobs.</li><li>Infinite retries need a job-level time or spend cap.</li></ul>
<h4>Common mistakes</h4><ul><li>Firing millions of real-time calls with a thread pool and fighting rate limits.</li><li>Losing a half-finished job and paying for it twice.</li></ul>`,
  follow: ["How would you stop a bad prompt from wasting the whole budget?", "How do you handle a provider with no batch API?", "What metrics would you put on the platform's dashboard?"]
},
{
  q: "A batch job of 1 million prompts finished with 3% of rows failed. Walk me through what you do.",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Whether you treat failures by type instead of retrying blindly.</p>
<h4>Answer</h4><ol>
<li><b>Group the 30,000 failures by reason.</b> Maple's categories are a good start: expired (no result within 24 hours), rate limited, refused, invalid input such as a missing image.</li>
<li><b>Expired and rate limited:</b> transient. Resubmit them in a new batch; Maple retries these indefinitely by default.</li>
<li><b>Refused:</b> look at a sample. Bad parameters are a bug to fix; filtered content will be refused again, so cap retries (Maple uses two) and route the rest to review.</li>
<li><b>Invalid images:</b> check the URLs exist before retrying, which Maple does only on the retry pass because checking a million images up front is expensive.</li>
<li><b>Then check the 97% that "succeeded".</b> Parse failures against the output schema and sample answers for correctness: completion is not quality.</li>
</ol>
<h4>Common mistakes</h4><ul><li>Resubmitting all 30,000 unchanged.</li><li>Reporting 97% success without checking whether the answers are right.</li></ul>`,
  follow: ["How do you make the retry idempotent so rows are not double-counted?", "When is it worth validating inputs before the first pass?", "How would you report this job's cost to the owning team?"]
},
{
  q: "Design a system that suggests which recent code change caused an incident, right when the incident is opened.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Retrieve-then-rank, context limits, fine-tuning from labelled history, honest evaluation. Meta's June 2024 system is the reference.</p>
<h4>Answer</h4><ol>
<li><b>Inputs:</b> what is known at creation, essentially the title and observed impact. Design for that thin information, as Meta did.</li>
<li><b>Retriever:</b> heuristics such as code and directory ownership and the runtime code graph of affected systems, to cut thousands of changes to a few hundred. Measure its recall first.</li>
<li><b>Ranker:</b> an LLM in an election: prompts of at most 20 changes, the model picks its top five, winners are pooled and the vote repeats until five remain. This respects the context window while letting the model compare changes.</li>
<li><b>Model:</b> start by prompting a strong model. Meta fine-tuned Llama 2 7B (continued pre-training on internal wikis and code, SFT with about 5,000 historical cases, then ranked-list SFT built from logprobs) and calls fine-tuning its biggest lever.</li>
<li><b>Guardrails:</b> hide low-confidence answers; make results reproducible so responders can verify them.</li>
<li><b>Evaluation:</b> backtest on historical incidents with known culprits using only start-of-incident information; report top-1 and top-5, coverage after the gate, and a simple baseline. Meta reports 42% top-5.</li>
</ol>
<h4>Common mistakes</h4><ul><li>Putting hundreds of diffs in one prompt.</li><li>Quoting a top-5 backtest as if it were live top-1 accuracy.</li></ul>`,
  follow: ["What baseline would you compare against?", "How would you set the confidence threshold?", "When is fine-tuning worth it over prompting a larger model?"]
},
{
  q: "Meta reports 42% for its root-cause ranker. A stakeholder says 'so it is wrong more than half the time'. How do you respond?",
  l: "deep",
  a: `<h4>What they are testing</h4><p>Reading a metric precisely and explaining it to a non-specialist.</p>
<h4>Answer</h4><ul>
<li><b>What it measures:</b> in a backtest on historical web-monorepo investigations, using only information available when each was opened, the real root cause was among the top five suggested changes 42% of the time.</li>
<li><b>So it is not "right" or "wrong" in the top-1 sense.</b> When it helps, the responder checks up to five changes instead of thousands. When the culprit is not in the five, the responder is back to the normal process.</li>
<li><b>The cost of a miss depends on the guardrails.</b> Meta hides low-confidence answers and makes results reproducible, so a miss mostly means a short detour. The post does not say whether 42% is before or after that gate.</li>
<li><b>What I would ask for next:</b> a baseline (for example, the five most recent changes in the owning directories), the retriever's recall, the share of investigations that receive a suggestion, and live data on time to mitigate.</li>
</ul>
<h4>Common mistakes</h4><ul><li>Defending the number without stating it is top-5 and offline.</li><li>Ignoring coverage: a high precision on few cases can look better than it is.</li></ul>`,
  follow: ["How would you design a live experiment to measure time saved?", "What does recall@5 mean, and how is it related here?", "Why train on start-of-investigation information only?"]
},
{
  q: "Design an agent that investigates production alerts and posts a root-cause analysis to the on-call channel.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Multi-agent orchestration with tools, latency budgets, grounded output and safe rollout. Razorpay's Viveka is a concrete reference.</p>
<h4>Answer</h4><ol>
<li><b>Context:</b> on alert, retrieve the service's details (architecture, dependencies, owners, common failures) and the alert's runbook from two stores. Viveka does this in 2–3 seconds.</li>
<li><b>Plan:</b> turn the runbook into a prioritised list of checks (1–2 seconds). The procedure comes from people, not the model.</li>
<li><b>Execute in parallel:</b> specialist agents or tools for Kubernetes, logs, metrics, cloud infrastructure and deploys, each with a hard timeout (5–8 seconds in Viveka) and only the context it needs. All credentials read-only.</li>
<li><b>Evidence memory:</b> each check writes what it checked, what it found, a one-line interpretation and a confidence level, including "timed out".</li>
<li><b>Synthesis:</b> order evidence on a timeline, score hypotheses (bad deploy, infrastructure, dependency) on evidence count and timing, and write an RCA that cites evidence IDs and lists recommended actions.</li>
<li><b>Deliver and learn:</b> reply in the alert's Slack thread; collect ratings; review them before they change runbooks.</li>
<li><b>Roll out in shadow mode</b> and compare against post-mortems; publish accuracy and coverage, not only time saved.</li>
</ol>
<h4>Trade-offs to mention</h4><ul><li>Timeouts keep it fast but may drop the very system that is failing.</li><li>A confident, well-cited wrong RCA can slow responders down.</li></ul>
<h4>Common mistakes</h4><ul><li>One agent with every tool and a giant prompt.</li><li>Giving the investigator write access "to fix things too".</li></ul>`,
  follow: ["How would you measure whether an RCA is correct?", "What do you do when two agents' evidence conflicts?", "How would you add Meta-style change ranking as one evidence source?"]
},
{
  q: "A vendor claims their incident agent cut MTTI by 80%. What questions do you ask before believing it?",
  l: "behavioral",
  a: `<h4>What they are testing</h4><p>Critical reading of production AI claims, using Razorpay Viveka's write-up as the example.</p>
<h4>Answer</h4><ul>
<li><b>How was MTTI measured</b> before and after, over how many incidents, in which services, over what period? Viveka's post reports about 80% lower MTTI and 50–60% better MTTR but does not say.</li>
<li><b>How accurate is the root cause?</b> Time saved is meaningless if the answer is wrong. The Viveka post gives no accuracy figure.</li>
<li><b>Is it in production or shadow mode?</b> The Viveka post frames results as achieved; a summary of a second Razorpay write-up describes a shadow-mode phase with an accuracy target still to meet. Ask which numbers come from which phase.</li>
<li><b>What happens when it is wrong or a check times out?</b> Does the RCA say so?</li>
<li><b>What does it have access to?</b> Read-only credentials, audit logs, data residency.</li>
<li><b>Cost per investigation</b> and behaviour when the model provider is down.</li>
</ul>
<h4>Common mistakes</h4><ul><li>Accepting a headline time metric without an accuracy metric beside it.</li><li>Not asking whether the numbers are self-reported.</li></ul>`,
  follow: ["What would a fair pilot look like?", "How would you compare its RCA against your post-mortems?", "Which single metric would you put in the contract?"]
},
{
  q: "Design an unattended coding agent that turns tickets into pull requests for a large monorepo, in the style of Stripe's minions.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you treat a coding agent as a system (sandbox, orchestration, context, tools, feedback, review) rather than as "call a model in a loop", and whether you know where the real guardrails sit.</p>
<h4>Shape of the system</h4><ol>
<li><b>Entry points.</b> A chat bot (tag it in a thread), a CLI and a button on tickets such as flaky-test reports. Capture the thread and its links as the task.</li>
<li><b>Pre-hydration.</b> Before the agent starts, deterministically fetch the linked ticket, build log or doc, so the first turn already has the context. Stripe runs relevant MCP tools over likely-looking links for this.</li>
<li><b>Sandbox per run.</b> A pre-warmed cloud dev machine with the repo cloned and build caches warm (Stripe's are ready in 10 seconds), in a QA environment with no production data and no internet egress. Because the blast radius is one disposable box, the agent can run with full permissions and no confirmation prompts, and many runs can go in parallel.</li>
<li><b>Blueprint in code.</b> <code>implement (agent) → lint loop (code) → push (code) → CI → autofix (code) → fix failures (agent, once) → CI → PR or hand back</code>. Steps that must always happen are deterministic nodes, not model choices.</li>
<li><b>Context and tools.</b> Rule files scoped by directory, loaded as the agent enters a folder; a central MCP tool server, but each agent gets a small curated subset. Block destructive tool actions centrally.</li>
<li><b>Feedback.</b> Fast local lint first (Stripe: under 5 seconds, lint fixes well under a second with a caching daemon), then CI. Cap CI at two rounds: each round costs tokens, compute and time with diminishing returns.</li>
<li><b>Output.</b> A PR on the team template, reviewed by a human who can send follow-up instructions.</li>
</ol>
<h4>What to measure</h4><ul><li>Share of runs that reach a passing PR, share merged without human edits, reviewer minutes per PR, cost per merged PR, and how many runs hit the CI cap. Stripe publishes only volume (over 1,300 merged PRs a week), so say you would track these yourself.</li></ul>
<h4>Common mistakes</h4><ul><li>Running the agent on a laptop with production credentials and relying on confirmation prompts.</li><li>Giving every agent every tool.</li><li>An uncapped "fix CI until green" loop.</li><li>Global rule files that fill the context before the task starts.</li></ul>`,
  follow: ["How would you keep a warm pool of sandboxes affordable?", "What would you put in a team-specific blueprint for a large code migration?", "How do you stop the agent from weakening a test to make CI pass?"]
},
{
  q: "Your team's coding agent keeps retrying CI failures and one run burned a large token bill overnight. An engineer proposes adding a confirmation prompt before every tool call. What do you do instead?",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Whether you can tell a cost-control problem from a safety problem and fix each with the right mechanism.</p>
<h4>Answer</h4><ol>
<li><b>Cap the loop in code.</b> A fixed number of CI rounds (Stripe uses at most two), a per-run token and time budget, then hand the branch to a human. The model should never decide whether to keep trying.</li>
<li><b>Make the cheap checks local.</b> Run linters and the fastest tests in the sandbox before pushing, so CI rounds are spent only on real failures. Apply known autofixes deterministically instead of spending agent turns.</li>
<li><b>Safety comes from the environment, not prompts.</b> Confirmation prompts on every call defeat the point of an unattended agent and train people to click yes. Isolate runs instead: a disposable sandbox with no production data, no arbitrary egress, and a central block on destructive tool actions. That is what lets Stripe's minions run with full permissions.</li>
<li><b>Instrument.</b> Log rounds, tokens and outcome per run; alert on runs that hit the budget, and review them weekly for patterns (flaky tests, missing rules, a tool that misleads the agent).</li>
</ol>
<h4>Why not just confirmations?</h4><p>They add human attention, the scarcest resource Stripe names, without stopping a loop that is technically "allowed" at each step. The overnight bill came from no budget, not from an unapproved action.</p>`,
  follow: ["Where would you set the token budget, and how would you pick it?", "Which actions still need a human approval even inside a sandbox?", "How would you detect a flaky test that keeps sending agents into retry loops?"]
},
{
  q: "Explain Cursor's speculative edits. Why does it fit the apply task so well, and when would it not help?",
  l: "deep",
  a: `<h4>What they are testing</h4><p>Understanding of speculative decoding beyond the name, and the ability to reason about when an optimisation's assumptions hold.</p>
<h4>Short answer</h4><p>Speculative decoding guesses several next tokens cheaply and has the big model verify them all in one forward pass, keeping the ones it agrees with. Cursor's apply model rewrites the whole file, and most of the new file is the old file, so instead of a draft model they use the original file as the guess (a deterministic algorithm). Unchanged stretches are confirmed many tokens per pass; only changed parts are generated one token at a time.</p>
<h4>Why it fits</h4><ul>
<li>A forward pass on a large model is dominated by reading weights from memory, so verifying several tokens costs about the same as producing one.</li>
<li>Apply edits are usually small relative to the file, so acceptance is high.</li>
<li>The output is identical to a full rewrite, which Cursor preferred over diffs for accuracy (diffs give fewer tokens to think in, are rare in training data, and need line numbers). Result: about 1,000 tokens/s on a fine-tuned Llama-3-70B, ~13× vanilla inference, ~9× their earlier GPT-4 speculative edits.</li>
</ul>
<h4>When it does not help</h4><ul>
<li>Large rewrites or new files: little of the output matches the original. In the lesson's simulation, a small edit needed 3.4–4.2× fewer passes; upper-casing the whole file only 1.2×.</li>
<li>High-concurrency serving where the GPU is already compute-bound by batching: verification is no longer nearly free.</li>
<li>Closed APIs that do not expose custom decoding; the post says it could not be built into Anthropic's models and was not yet possible with gpt-4o.</li>
</ul>`,
  follow: ["How would you re-align the draft with the original after an inserted block?", "What does vLLM's n-gram speculation have in common with this?", "Why does speculative decoding not change the output under greedy decoding?"]
},
{
  q: "LLM-generated patches to configuration and document files in your product fail to apply cleanly in a noticeable share of cases. How would you redesign the apply step?",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you can separate "deciding the change" from "applying it", and choose between model-based and deterministic application.</p>
<h4>Options, from cheapest</h4><ol>
<li><b>Measure first.</b> Collect failures and classify: wrong line numbers, context lines that do not match, lazy output ("rest unchanged"), wrong location.</li>
<li><b>Structured edits where structure exists.</b> For JSON, YAML or records, have the model emit operations (<code>set path value</code>, <code>replace clause_id old new</code>) that code validates and applies. A failed precondition is a clear, retryable error. Harvey does this for Word documents: tools edit an in-memory copy, code generates the tracked changes.</li>
<li><b>Search/replace blocks instead of line numbers</b> for free text: models are bad at counting lines, so anchor on text, and reject a block whose search text appears zero or several times.</li>
<li><b>Full rewrite by an apply model</b> when edits are messy, as Cursor does: a planner model writes the change, an apply model rewrites the whole file. Make it fast with speculative or n-gram decoding using the original as the draft.</li>
<li><b>Verify after applying.</b> Parse or schema-check the result, diff it against the original, and reject changes outside the intended region.</li>
</ol>
<h4>Trade-offs</h4><ul><li>Structured edits are the most reliable but need a schema per file type.</li><li>Full rewrites are accurate but cost output tokens and need a model you can serve with custom decoding.</li><li>Whatever you choose, keep the original immutable so every change is a reviewable diff.</li></ul>`,
  follow: ["How would you build an eval set for the apply step?", "When is it worth fine-tuning an apply model rather than prompting a general one?", "How would you stop a full rewrite from silently dropping a section?"]
},
{
  q: "Design a contract-redlining agent for a procurement platform that returns supplier agreements as tracked changes in Word.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Document AI beyond "extract text": preserving structure, keeping state out of the model, self-review against a playbook, and human control.</p>
<h4>Shape of the system</h4><ol>
<li><b>Parse.</b> Load the .docx into an in-memory model with stable paragraph IDs and full support for runs, numbering, tables and styles. Keep an immutable original and a mutable working copy. Harvey built its own OOXML library after rejecting python-docx (incomplete, unmaintained) and a general docx skill (too slow).</li>
<li><b>Reduced view.</b> Show the model clause text with minimal markup, not raw XML.</li>
<li><b>Tools.</b> <code>read</code>, <code>search</code>, <code>replace(pid, old, new)</code> that fails if the text is not found, <code>get_diff</code>, and a playbook lookup (the buyer's positions: payment terms, liability cap, governing law). Small contracts are read in full; long ones are searched clause by clause.</li>
<li><b>Self-review.</b> After editing, the agent reads <code>get_diff</code> and checks it against the playbook and a list of known failures (broken numbering, deleted defined terms, formatting lost).</li>
<li><b>Parallel sections.</b> For long agreements, sub-agents per schedule on isolated copies; auto-merge non-overlapping edits, escalate overlaps to an orchestrator.</li>
<li><b>Output.</b> An edit generator diffs original vs working copy into word-level tracked changes, with a comment citing the playbook rule for each change. Legal or the category manager accepts or rejects.</li>
</ol>
<h4>Metrics</h4><ul><li>Edit accept rate (Harvey's headline: +40% relative after its redesign), playbook coverage, formatting-breakage rate from automated checks, time to first redline.</li></ul>
<h4>Common mistakes</h4><ul><li>Asking the model to output raw XML or paragraph indexes.</li><li>Regenerating whole paragraphs and losing tracked changes that were already there.</li><li>Letting two parallel edits overwrite each other.</li></ul>`,
  follow: ["How would you detect that an edit broke list numbering?", "What would you log to improve the self-review checklist over time?", "How do you handle a supplier document that already contains the other side's tracked changes?"]
},
{
  q: "Your one-shot document-editing pipeline gets more fragile with every feature you add. How would you restructure it?",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Recognising when a single prompt is carrying too many responsibilities, and moving state and checks into code and tools.</p>
<h4>Diagnosis</h4><p>List what each model call must get right at once. Harvey's first generation asked each one-shot sub-agent to satisfy over 16 requirements in a single call: exact paragraph indexing, full paragraph regeneration, tracked-change handling, chunk boundaries, inventing list keys mid-output. That is the model acting as both legal reasoner and state machine; any new requirement competes with the old ones.</p>
<h4>Restructure</h4><ol>
<li><b>Move state to code.</b> Indexes, numbering, XML and edit generation become deterministic code over an in-memory document.</li>
<li><b>Replace one shot with a loop.</b> An agent that reads, searches, edits through narrow tools and can try again.</li>
<li><b>Add self-verification.</b> A diff tool against an immutable original, with review prompts built from real complaints.</li>
<li><b>Keep parallelism safe.</b> Isolated copies per sub-agent, automatic merge for non-overlapping edits, escalation for conflicts.</li>
<li><b>Measure with an online metric.</b> Edit accept rate and usage per active user; Harvey reports +40% relative accept rate and +70% queries per weekly active user after the change.</li>
</ol>
<h4>Trade-off to name</h4><p>Latency becomes variable: simple tasks return fast, complex ones take longer, and you own more infrastructure (the document library, the merge logic).</p>`,
  follow: ["How would you decide which requirements stay in the prompt and which move to code?", "What is the risk of letting the agent loop without a budget?", "How would you roll out Gen 2 safely next to Gen 1?"]
},
{
  q: "Your team classifies 3,000 invoice lines a minute with a frontier model behind a long prompt. Finance wants it cheaper and faster. Using Airbnb's benchmark as a guide, how do you decide whether to fine-tune a small model?",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you can turn "fine-tune or prompt?" into a measured decision on quality, latency, cost and control, instead of a preference. Airbnb's November 2026 benchmark (lesson 25) is the template.</p>
<h4>Answer</h4><p><b>1. Pin down the constraints.</b> Latency budget per line (is a person waiting, or is it batch?), request rate (3,000 a minute is in the range where Airbnb's GPU beat every API), and which error costs more: blocking a valid invoice or letting a bad one through.</p>
<p><b>2. Build the evaluation first.</b> A held-out set weighted to match real traffic, labelled from past approver decisions and spot-checked. Airbnb used 10,000 weighted examples and checked a subset on 184,000. Use max F1 so verdict-only and score-based models can be compared, and also report precision and recall at the threshold you would ship.</p>
<p><b>3. Baseline the current setup.</b> Frontier model with a concise and a detailed prompt: F1, median and p99 latency, tokens per call. Airbnb found the detailed prompt added a few points but also latency and 20–40% more cost, and still did not beat the fine-tuned model.</p>
<p><b>4. Fine-tune a small open-weight model</b> on the labelled data and read a score from the log-probability of the positive class. Airbnb's 2B-effective-parameter model went from 0.563 to 0.902 max F1 at 35 ms median on one GPU.</p>
<p><b>5. Do the break-even maths.</b> GPU cost is flat; API cost is linear in traffic. Airbnb's break-even was about 15–30 requests a minute against frontier models and about 500 against a cheaper decision model; at their traffic, frontier APIs cost 77x to 174x one GPU. Redo it with your token counts and prices, and include at least two GPUs for availability.</p>
<p><b>6. Decide with all four of Airbnb's conditions:</b> high volume, tight latency, need for a threshold, labelled data. If the policy changes weekly or labels are scarce, keep the frontier model.</p>
<h4>Common mistakes</h4><ul><li>Comparing on accuracy alone.</li><li>Forgetting training, labelling and on-call costs, which Airbnb's comparison does not include.</li><li>Shipping a verdict-only model where finance needs to tune precision.</li></ul>`,
  follow: ["How would you monitor the fine-tuned classifier for drift after launch?", "Your labels come from approvers who disagree 10% of the time. What do you do before training?", "When would a decision model like Jev be the right middle ground?"]
},
{
  q: "Airbnb's frontier-model benchmark reports max F1 rather than PR-AUC. Explain why, and what you lose by comparing verdict-only models with score-based ones.",
  l: "deep",
  a: `<h4>Short answer</h4><p>Most proprietary generative models return True or False, so there is no curve to compute PR-AUC from. Max F1 puts everyone on one axis: score-based models are swept over thresholds and report their best F1; verdict models report the F1 of their single verdict.</p>
<h4>Detail</h4><p><b>What it hides.</b> A score-based model's max F1 is its best possible operating point, chosen with hindsight on the test set. A verdict model has one point, chosen by its prompt. So the comparison slightly flatters score-based models, and it also hides where on the precision/recall curve each model sits. GPT-6.1 Sol's concise-prompt verdict landed at precision 0.82 and recall 0.96, the wrong balance for a task where false positives block legitimate content.</p>
<p><b>Why it is still fair enough.</b> Airbnb says PR-AUC (where available) and accuracy ranked the models almost identically, and a subset checked on 184,000 examples stayed within 0.01 max F1.</p>
<p><b>What I would add in practice.</b> Choose the production threshold on a validation set, then report precision and recall at that threshold on a separate test set, so the number you quote is one you could actually ship.</p>`,
  follow: ["How would you pick the production threshold for a policy classifier?", "Why is PR-AUC preferred to ROC-AUC on imbalanced data?", "How could you get a score out of a verdict-only API model?"]
},
{
  q: "You have just added an LLM judge for faithfulness to your RAG assistant's CI. How do you know you can trust it?",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Whether you treat a judge as a model that needs its own evaluation. Airbnb's eval-driven development post (lesson 26) puts it bluntly: an uncalibrated judge is worse than none, because it gives false confidence.</p>
<h4>Answer</h4><p><b>Golden set.</b> 50–100 examples labelled by a subject-matter expert or the PM, with plenty of bad answers. A set of only good answers cannot test whether the judge spots bad ones.</p>
<p><b>Measure agreement.</b> Run the judge on the golden set and compare with the human labels. Airbnb's target is the high 80s to 90s per cent. Also report Cohen's kappa or Krippendorff's alpha: on a skewed set, a judge that always says "faithful" can show 70% agreement with kappa 0.</p>
<p><b>Read the disagreements, in both directions.</b> In Airbnb's fictionalised walkthrough, a judge at 78% agreement was marking accurate paraphrases as unfaithful; a clearer rubric and few-shot examples took it to 88%. Check that a fix does not simply move errors the other way.</p>
<p><b>Design rules.</b> One judge per dimension, a different model from the generator, few-shot examples, a binary or clearly defined score, and JSON output with a reason.</p>
<p><b>Keep it calibrated.</b> Recalibrate when the generator, the judge model or the failure modes change, and keep sampling production outputs for human review so new failure types reach the golden set.</p>`,
  follow: ["Your expert and your PM disagree on 20% of the golden labels. What now?", "How many golden examples do you need before an agreement figure means anything?", "Why use a different model as the judge?"]
},
{
  q: "Design an evaluation for a multi-step procurement agent that matches an invoice to a purchase order, checks the contract, and routes it for approval.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you evaluate the path as well as the answer. Airbnb's post (lesson 26) evaluates agents at step, trajectory and session level by rebuilding traces into trees.</p>
<h4>Answer</h4><p><b>Start by reading.</b> Run 100 de-identified real invoices through the agent and read every trace. Categorise failures: wrong PO match, contract never consulted, wrong approver, malformed output to the workflow engine.</p>
<p><b>Step level (code first).</b> Each tool call has valid arguments (PO number present, amount matches the ERP record); outputs parse against a schema. These are deterministic checks against systems of record.</p>
<p><b>Trajectory level.</b> Rebuild each trace as a tree from spans under one root, walk it depth-first, and check order and scope: the contract lookup happened before the approval decision; the matching sub-agent did not call the payment tool; no loop exceeded N steps.</p>
<p><b>Session level.</b> Did the invoice end in the right state (approved, held with the right reason, or routed to the right person)? Compare with the AP specialist's decision on a golden set.</p>
<p><b>Judges only where judgement is needed,</b> for example whether the hold reason written for the supplier is accurate and clear, one judge per dimension, calibrated against AP specialists.</p>
<p><b>Production.</b> Sample a fixed share of live cases daily through the same checks, send flagged ones to an AP reviewer, and hold a weekly review where new failure types become new checks.</p>`,
  follow: ["How do you test the agent's behaviour on contracts it has never seen?", "What would you alert on in production?", "How do you keep supplier bank details out of traces sent for review?"]
},
{
  q: "A voice agent for a supplier payment hotline takes 2.5 seconds to start answering over the phone. Walk me through how you would bring it down.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Latency budgeting for voice, and knowing which tricks move work off the critical path. Cisco's Webex post (lesson 27) is the reference: about 1.3 s end to end over the phone network, self-reported.</p>
<h4>Answer</h4><p><b>Measure the right interval.</b> From the end of the caller's speech to the first audio they hear, over a real phone line, with timestamps at every stage, median and p99.</p>
<p><b>Know the fixed costs.</b> Cisco's breakdown gives about 500 ms for end-of-speech detection and about 500 ms for the phone network's return path. That leaves a few hundred milliseconds for everything else.</p>
<p><b>Stream everything.</b> Streaming ASR, LLM token streaming, streaming TTS that starts on the first phrase (AI Module 2, lessons 4 and 13).</p>
<p><b>Fast, correct turn detection.</b> Cisco keeps it under 75 ms at p99 and makes it entity-aware: callers read out invoice numbers, and a pause between digits is not the end of the turn.</p>
<p><b>Start before the caller finishes.</b> Recognise the invoice number in the partial transcript and start the ERP lookup immediately. Generate a safe opening ("Let me check that invoice for you…") early, from several candidates, pre-synthesised, and have the full answer continue from it, as Cisco does.</p>
<p><b>Cache.</b> Pre-synthesise common phrases (Cisco reports 10–20 ms for a cached first segment) and cache the common prompt prefix.</p>
<p><b>Fix the tail.</b> A proxy with regional failover, a delayed hedged request for slow first tokens, reserved capacity for peak hours.</p>
<p><b>Do not trade away correctness.</b> A wrong payment date said aloud is hard to retract, so keep grounding and test calls with expected answers in the evaluation.</p>`,
  follow: ["What can go wrong with an early opening, and how do you test for it?", "Would you switch to a speech-to-speech model here? Why or why not?", "How do you handle a caller who interrupts the agent mid-sentence?"]
},
{
  q: "Cisco's Webex post reports about 1.3 seconds end to end for its voice agent. How would you present that number, and what would you ask before relying on it?",
  l: "core",
  a: `<h4>Short answer</h4><p>"Cisco reports about 1.3 seconds from the end of the caller's speech to the first audio, over real phone lines, on its own product blog." It is self-reported, and the measurement method is not given.</p>
<h4>What to point out</h4><ul><li><b>The parts do not add up.</b> About 500 ms end-of-speech detection, under 75 ms turn detection at p99, 0 ms for the pre-generated opening, 10–20 ms TTS and about 500 ms return path sum to about 1.1 s. The post does not explain the remaining 0.2 s.</li><li><b>Which statistic?</b> Only turn detection carries a percentile. Is 1.3 s a median, an average or a p95?</li><li><b>Sample and conditions.</b> How many calls, which regions, which carriers, what load?</li><li><b>Quality.</b> The post has no evaluation of answer quality or of how often the early opening fits badly. A fast answer that starts wrong is not a win.</li><li><b>Source.</b> The vendor describing its own product, ending with a sales call to action. Treat it as a claim to verify, as lesson 1's "reading the numbers" table suggests.</li></ul>
<h4>What I would do</h4><p>Run my own test calls over the PSTN with timestamps, report median and p99, and score the answers against expected outcomes.</p>`,
  follow: ["How would you measure first-audio latency on a real phone call?", "Which of the stages would you expect to vary most under load?", "What other vendor-reported numbers in this module deserve the same caution?"]
},
  ],
  resources: [
{ t: "Uber: Advancing Invoice Document Processing at Uber using GenAI (April 2025)", n: "TextSense pipeline (ingest, pre-process, Vision Gateway OCR, LLM extraction, rules, human review, ERP); fine-tuned Flan-T5 vs GPT-4; 90% overall accuracy, 70% lower handling time, 25–30% cost saving (AI Module 10, lesson 2).", u: "https://www.uber.com/blog/advancing-invoice-document-processing-using-genai/" },
    { t: "Ramp: Fixing merchant classifications with AI (undated)", n: "Context + K-candidate retrieval + one action from a fixed menu, validated and retried; staged evals from manual review to an LLM judge and shadow mode; close to 100% of requests in under 10 seconds (AI Module 10, lesson 3).", u: "https://builders.ramp.com/post/fixing-merchant-classifications-with-ai" },
    { t: "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena", n: "The LLM-judge paper Ramp cites as the inspiration for its evaluator (AI Module 10, lesson 3).", u: "https://arxiv.org/abs/2306.05685" },
    { t: "Wayfair: Automating Supplier Ticket Management with LLM Agents: Lessons from the Field (October 2025)", n: "Pub/Sub-triggered LangGraph workflow with one ReAct supplier-lookup node over BigQuery, Arize tracing; supervisor vs workflow vs hybrid; 93% / 98% / 88% field accuracy vs 75% for people on question type (AI Module 10, lesson 4).", u: "https://www.aboutwayfair.com/careers/tech-blog/automating-supplier-ticket-management-with-llm-agents-lessons-from-the-field" },
{ t: "Uber Engineering: QueryGPT – Natural Language to SQL Using Generative AI (September 2024)", n: "Workspaces, intent, table and column-prune agents, golden-set evaluation in vanilla and decoupled modes; ~300 daily users, ~78% report time saved (lesson 5).", u: "https://www.uber.com/blog/query-gpt/" },
{ t: "LinkedIn Engineering: Practical text-to-SQL for data analytics (December 2024)", n: "SQL Bot in DARWIN: popularity filtering, knowledge graph, EBR top 20 and LLM re-rankers, validators and self-correction, 130+ question benchmark; 5–10x adoption, ~80% of sessions via Fix with AI (lesson 6).", u: "https://www.linkedin.com/blog/engineering/ai/practical-text-to-sql-for-data-analytics" },
{ t: "Uber Engineering: Enhanced Agentic-RAG: What If Chatbots Could Deliver Near-Human Precision? (May 2025)", n: "Genie's EAg-RAG: Google Docs loader, table-aware chunking, enrichment, query optimizer, source identifier, vector + BM25 union, LLM judge; 27% and 60% relative improvements (lesson 7).", u: "https://www.uber.com/blog/enhanced-agentic-rag/" },
{ t: "Musings on building a Generative AI product (LinkedIn Engineering, April 2024)", n: "Routing → retrieval → generation with dozens of agents, internal APIs wrapped as skills, YAML parameters with a defensive parser (about 10% → about 0.01% malformed), 80% in a month then four more months toward 95%, linguist evaluation and TBT latency maths (AI Module 10, lesson 8).", u: "https://www.linkedin.com/blog/engineering/generative-ai/musings-on-building-a-generative-ai-product" },
{ t: "Building production-ready agentic systems: Lessons from Shopify Sidekick (Shopify Engineering, August 2025)", n: "Single-agent loop, tool-count heuristics, just-in-time instructions, ground-truth sets, judge kappa 0.02 → 0.61 vs human 0.69, merchant simulator, GRPO with gated rewards and reward hacking (AI Module 10, lesson 9).", u: "https://shopify.engineering/building-production-ready-agentic-systems" },
{ t: "How we built our multi-agent research system (Anthropic Engineering, June 2025)", n: "Orchestrator-worker with an Opus 4 lead and Sonnet 4 subagents: 90.2% better than single-agent Opus 4 on an internal eval, about 15× chat tokens, effort-scaling rules, CitationAgent, rubric judge, checkpoints and rainbow deployments (AI Module 10, lesson 10).", u: "https://www.anthropic.com/engineering/built-multi-agent-research-system" },
{ t: "Evaluation-First AI Agents: How Zepto Scales Customer Support on Databricks and MLflow (Databricks blog, September 2026)", n: "Vendor-written case study; metrics self-reported. Router plus vertical and horizontal agents, golden set grown to 5,247 cases, calibrated judges, CI gate, stratified online sampling (lesson 11).", u: "https://www.databricks.com/blog/evaluation-first-ai-agents-how-zepto-scales-customer-support-databricks-and-mlflow" },
{ t: "Search Query Understanding with LLMs: From Ideation to Production (Yelp Engineering, February 2025)", n: "Query segmentation and review highlights at search scale: head-query caching, GPT-4o-mini fine-tuned from GPT-4 labels, batch precomputation, BERT/T5 for the tail (lesson 12).", u: "https://engineeringblog.yelp.com/2025/02/search-query-understanding-with-LLMs.html" },
{ t: "Grab AI Gateway: Connecting Grabbers to multiple GenAI providers (Grab Engineering, February 2025)", n: "Reverse-proxy gateway with exploration and service keys, path rules, key swap, OpenAI-style unified API, routing, audit logs and cost showback; 300+ use cases (lesson 13).", u: "https://engineering.grab.com/grab-ai-gateway" },
{ t: "Navigating the LLM Landscape: Uber's Innovation with GenAI Gateway (Uber Engineering, July 2024)", n: "Go service mirroring the OpenAI API, PII redaction with placeholders, about 30 teams and 16M queries a month (lesson 13 companion).", u: "https://www.uber.com/blog/genai-gateway/" },
{ t: "Path to high-quality LLM-based Dasher support automation (DoorDash Engineering, September 2024)", n: "RAG over past resolved cases and KB articles, a two-tier guardrail (similarity check, then LLM evaluator) that cut hallucinations 90% and severe compliance issues 99%, an LLM Judge on five quality aspects, and Promptfoo regression tests (lesson 14).", u: "https://careersatdoordash.com/blog/large-language-modules-based-dasher-support-automation/" },
{ t: "How We Built a World-Class Reranker for Fin (Intercom, Fin research, September 2025)", n: "ModernBERT-large cross-encoder trained on 16M LLM-labelled pairs with RankNet loss; offline benchmark, frozen-pipeline backtest and 1.5M-conversation A/B test; 80% lower reranking cost at unchanged P50 latency (lesson 15).", u: "https://fin.ai/research/how-we-built-a-world-class-reranker-for-fin/" },
{ t: "Building Dash: How RAG and AI agents help us meet the needs of businesses (Dropbox Tech, April 2025)", n: "Lexical index with on-the-fly chunking and an embedding reranker under a 1–2 s latency target, a model-agnostic LLM layer, and agents that plan in a Python-like language checked statically and run in a minimal interpreter (lesson 16).", u: "https://dropbox.tech/machine-learning/building-dash-rag-multi-step-ai-agents-business-users" },
{ t: "The infrastructure behind AI search in Figma (Figma blog, October 2024)", n: "CLIP fine-tuned on public UI files, OpenSearch kNN with metadata filters, a queued pipeline that finds and renders billions of frames, cost work (debouncing to 12% of data, index halved, quantization), hybrid component ranking and two vector-index bugs (lesson 17).", u: "https://www.figma.com/blog/the-infrastructure-behind-ai-search-in-figma/" },
{ t: "Pinterest Engineering: How we built Text-to-SQL at Pinterest (April 2024)", n: "Querybook text-to-SQL: schemas with allowed values, RAG table search over LLM-written table and query summaries in OpenSearch; table hit rate 40% without documentation, up to 90% with it; first-shot acceptance 20% to above 40% (lesson 18).", u: "https://medium.com/pinterest-engineering/how-we-built-text-to-sql-at-pinterest-30bad30dabff" },
{ t: "Swiggy Bytes: Hermes V3, Building Swiggy's Conversational AI Analyst (September 2025)", n: "Slack text-to-SQL over Snowflake: SQL2Text few-shot index of past queries (54% to 93% on about 100 tagged queries), agent with clarifications and memory, tables-then-columns retrieval, explanations with 1–3 confidence (lesson 18).", u: "https://bytes.swiggy.com/hermes-v3-building-swiggys-conversational-ai-analyst-a41057a2279d" },
{ t: "Instacart: Simplifying Large-Scale LLM Processing across Instacart with Maple (August 2025)", n: "Shared batch LLM service: CSV/Parquet in and out, Parquet batches on S3, 50,000-prompt / 200MB batch caps, AI Gateway cost tracking, Temporal, retries by failure type; up to 50% cheaper than real-time calls, 10M+ prompt jobs (lesson 19).", u: "https://company.instacart.com/tech-innovation/simplifying-large-scale-llm-processing-across-instacart-with-maple" },
{ t: "Engineering at Meta: Leveraging AI for efficient incident response (June 2024)", n: "Root-cause ranking: heuristic retriever to a few hundred changes, election ranking with a fine-tuned Llama 2 7B (CPT, SFT on about 5,000 cases, logprob-ranked lists); 42% top-5 in backtesting; confidence gating (lesson 20).", u: "https://engineering.fb.com/2024/06/24/data-infrastructure/leveraging-ai-for-efficient-incident-response/" },
{ t: "Razorpay (DEV Community): Project Viveka, a multi-agent AI that does root cause analysis in under 90 seconds (December 2025)", n: "LangGraph supervisor, two RAG stores, runbook-driven plan, parallel Kubernetes/AWS/Coralogix/PromQL agents with 5–8 s timeouts, evidence memory, Slack RCA; self-reported MTTI down about 80%, no accuracy figure (lesson 21).", u: "https://dev.to/razorpaytech/project-viveka-a-multi-agent-ai-that-does-root-cause-analysis-in-under-90-seconds-4g44" },
{ t: "ZenML LLMOps Database: AI-Powered Incident Investigation for Payment Infrastructure (secondary summary)", n: "Third-party summary of a second Razorpay write-up on the same system; describes a shadow-mode phase and an accuracy target before full rollout. Not first-party; used only to flag the rollout question (lesson 21).", u: "https://www.zenml.io/llmops-database/ai-powered-incident-investigation-for-payment-infrastructure" },
{ t: "Minions: Stripe's one-shot, end-to-end coding agents (Stripe developer blog, February 2026)", n: "Part 1: how Stripe engineers use unattended coding agents from Slack and internal tools; over 1,000 merged minion PRs a week, pre-hydrated context, scoped rule files, Toolshed with 400+ MCP tools, two CI rounds (AI Module 10, lesson 22).", u: "https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents" },
{ t: "Minions: Stripe's one-shot, end-to-end coding agents, Part 2 (Stripe developer blog, February 2026)", n: "Part 2: how minions are built: 10-second pre-warmed EC2 devboxes in QA with no egress, a goose fork, blueprints of deterministic and agentic nodes, nearly 500 Toolshed tools with a small default subset, over 1,300 merged PRs a week (AI Module 10, lesson 22).", u: "https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2" },
{ t: "Editing Files at 1000 Tokens per Second (Cursor blog, May 2024)", n: "Fast apply: a fine-tuned Llama-3-70B rewrites whole files, speculative edits use the original file as the draft for ~1,000 tok/s (~13× vanilla inference), synthetic training data, Claude-3 Opus as a judge with a stated bias caveat (AI Module 10, lesson 23).", u: "https://cursor.com/blog/instant-apply" },
{ t: "Building an Agent for Complex Document Drafting and Editing (Harvey blog, March 2026)", n: "From a one-shot pipeline with over 16 requirements per call to a tool-using agent over an in-memory .docx: immutable original plus working copy, get_diff self-review, sub-agents with merge, tracked changes; +40% relative edit accept rate (AI Module 10, lesson 24).", u: "https://www.harvey.ai/blog/building-an-agent-for-complex-document-drafting-and-editing" },
{ t: "Frontier quality at 1% of the cost: a production benchmark of LLM classifiers (Airbnb Tech Blog, November 2026)", n: "Fine-tuned Gemma4-E2B (GLOWC, vLLM on one RTX Pro 6000) against open-weight, decision and frontier models on a pricing-policy classifier: max F1 0.563 to 0.902, 35 ms median, frontier APIs 77x to 174x one GPU at production traffic (lesson 25).", u: "https://airbnb.tech/ai-ml/frontier-quality-at-1-of-the-cost-a-production-benchmark-of-llm-classifiers/" },
{ t: "Eval-driven development: lessons from evaluating GenAI at scale (Airbnb Tech Blog, July 2026)", n: "Five EDD principles, programmatic checks, calibrated LLM judges and human review, agent evaluation over trace trees, and a fictionalised walkthrough from 100 outputs to a 5% daily production sample (lesson 26).", u: "https://airbnb.tech/ai-ml/eval-driven-development-lessons-from-evaluating-genai-at-scale/" },
{ t: "Building voice AI that can keep up with real conversations (Webex blog, December 2025, updated March 2026)", n: "Cisco's own description of Webex AI Agent: cascaded VAD, ASR, business logic, LLM and TTS, early answer generation, LLM proxy failover and hedged requests; about 1.3 s end to end over the PSTN, self-reported (lesson 27).", u: "https://blog.webex.com/engineering/building-voice-ai-that-can-keep-up-with-real-conversations/" },
  ]
});
