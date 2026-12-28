/* Poster-style cheat sheets, one per module. Content distilled from each module's lessons. */
window.SHEETS = window.SHEETS || {};
window.SHEETS["ai-1"] = {
  title: "LLM", accent: "foundations",
  tag: "One model, one job: score the next token, then repeat",
  bubbles: ["It sounds like it knows things. It just picks a likely next token.", "Not in this request? Then the model never saw it."],
  whatTitle: "What is an LLM?",
  what: {
    d: "A neural network trained to predict the next token. It scores every token in its vocabulary, one is picked and appended, and the loop runs again until a stop token.",
    eq: [ { i: "📝", t: "Your text" }, { i: "🔢", t: "Token IDs" }, { i: "🧠", t: "Model" } ],
    res: { i: "🎲", t: "Next token, loop" },
    foot: "Chat, code and agents are this one step run in a loop.", l: 1
  },
  why: { title: "Why learn the mechanics?", items: [
    { t: "Bills, rate limits and windows are all counted in tokens", l: 2 },
    { t: "The model is stateless: your app resends the whole chat every turn", l: 4 },
    { t: "Decoding settings change what comes out, run to run", l: 5 },
    { t: "Outputs are probable, not verified: it invents when facts are missing", l: 6 },
    { t: "Picking a model means testing it on your own task", l: 8 }
  ] },
  vs: { title: "Base vs chat vs reasoning", cols: ["Model", "Trained on", "Does", "Watch out"], rows: [
    { c: ["🧱 Base (GPT-2)", "Next token over web text", "Continues text, ignores requests", "Invents events, repeats itself"], l: 7 },
    { c: ["💬 Chat (Qwen)", "+ conversations and preferences", "Answers the request asked", "Needs its own chat template"], l: 7 },
    { c: ["🧠 Reasoning", "+ RL on checkable problems", "Writes steps before answering", "Thinking billed as output tokens"], l: 7 }
  ] },
  when: {
    title: "Trust the answer?",
    yes: [ { t: "The fact is in the prompt", l: 6 }, { t: "It is allowed to say \"I don't know\"", l: 6 }, { t: "Tested on your own eval set", l: 8 } ],
    no: [ { t: "Events after its training cut-off", l: 6 }, { t: "Counting letters or digits", l: 2 }, { t: "Two rules must be combined (small model)", l: 6 } ],
    note: "Grounding fixed the simple question; combining two rules still failed."
  },
  pipe: { title: "One LLM call, token by token", steps: [
    { i: "💬", t: "Messages", d: "System prompt + history + question, resent every turn", l: 4, ph: "Build the input" },
    { i: "🏷️", t: "Chat template", d: "Each turn wrapped in marker tokens; the API adds them", l: 1, ph: "Build the input" },
    { i: "✂️", t: "Tokenize", d: "Text cut into vocabulary pieces; the model sees only IDs", l: 2, ph: "Build the input" },
    { i: "📏", t: "Context window", d: "Prompt + output must fit: GPT-2 1,024, Qwen 32,768", l: 4, ph: "Build the input" },
    { i: "🧠", t: "Score", d: "One logit for every vocabulary token (GPT-2: 50,257)", l: 1, ph: "The loop" },
    { i: "🎲", t: "Decode", d: "Softmax with temperature, top-k or top-p, then pick one", l: 5, ph: "The loop" },
    { i: "🔁", t: "Append + repeat", d: "Add the token and run again until a stop token or max length", l: 1, ph: "The loop" }
  ] },
  traps: [
    { t: "Counting words, not tokens", fix: "JSON, code, names and Hindi cost more per word; count with the tokenizer" },
    { t: "Trusting a framework to trim history", fix: "Some silently drop old messages, often the system prompt; check the request" },
    { t: "Raising temperature for \"creativity\"", fix: "At T = 1.5 the pick lands among 4,221 tokens and text turns to junk" },
    { t: "Choosing a model by public benchmarks", fix: "Benchmarks only shortlist; build a small eval set from your own inputs" }
  ],
  example: {
    title: "Worked example: what temperature does",
    note: "GPT-2's real next-token odds after \"The striker scored a\"",
    cols: ["Temperature", "Top token (hat)", "Top 5 together", "Tokens for 90%"],
    rows: [
      ["0.2", { v: "97.9%", s: "good" }, "100.0%", { v: "1", s: "good" }],
      ["0.7", "40.6%", "73.9%", { v: "18", s: "mid" }],
      ["1.0", "18.7%", "43.1%", { v: "231", s: "mid" }],
      ["1.5", { v: "4.4%", s: "bad" }, "12.7%", { v: "4,221", s: "bad" }]
    ],
    foot: "Low T: nearly always the top token. High T: a huge pool of odd words and junk like \"holovi 411 elsear\". Top-p 0.9 cuts off that tail.", l: 5
  },
  formula: {
    title: "Why long chats get expensive",
    f: "total input ≈ N × system + (N² / 2) × per turn",
    parts: [ ["N", "number of turns in the chat"], ["system", "system prompt tokens, resent on every turn"], ["per turn", "average tokens each turn adds (question + answer)"], ["N²", "double the chat, roughly 4× the input bill"] ],
    worked: "10 turns: 2,326 input tokens billed for a 544-token chat, 4.3x the chat itself", l: 4
  },
  code: {
    title: "Count tokens yourself", lang: "python",
    src: "import tiktoken\nenc = tiktoken.get_encoding(\"o200k_base\")   # GPT-4o\n\nids = enc.encode(\"Messi scored 2 goals!\")\nprint(ids)   # [45610, 72, 27207, 220, 17, 11366, 0]\nprint([enc.decode([i]) for i in ids])\n# ['Mess', 'i', ' scored', ' ', '2', ' goals', '!']\nprint(len(enc.encode(\"विराट ने शतक बनाया\")))   # 7", l: 2
  },
  tips: [
    { t: "Put facts in the prompt; tell it to answer only from them, else \"I don't know\"", l: 6 },
    { t: "Use temperature 0 for extraction, routing and JSON; log the settings per request", l: 5 },
    { t: "Send messages and let the API apply the model's own chat template", l: 7 },
    { t: "Output shares the window: a 32,000-token prompt leaves 768 of 32,768", l: 4 },
    { t: "Check the licence of the exact model id and store it next to the pinned version", l: 8 }
  ],
  nums: [
    { v: "69.8%", t: "GPT-2's probability for \" goals\" after \"Messi scored two\"", l: 1 },
    { v: "31 + 39", t: "prompt and answer tokens of one Qwen reply: what you are billed for", l: 1 },
    { v: "7 vs 27", t: "tokens for the same Hindi sentence in GPT-4o vs GPT-2", l: 3 },
    { v: "1,030", t: "tokens sent to GPT-2 with its 1,024-token window: it crashed", l: 4 },
    { v: "36×", t: "more output tokens when Qwen wrote steps first, and still wrong", l: 7 },
    { v: "140 GB", t: "memory just for the weights of a 70-billion-parameter model at 16-bit", l: 8 }
  ],
  tools: [
    { t: "Models used", items: ["GPT-2", "Qwen2.5-0.5B-Instruct"], l: 1 },
    { t: "Tokenizers", items: ["tiktoken", "o200k_base", "cl100k_base"], l: 2 },
    { t: "Libraries", items: ["transformers", "Chat templates"], l: 1 },
    { t: "Model families", items: ["Claude", "Gemini", "Llama", "Mistral", "DeepSeek"], l: 8 }
  ],
  say: [
    "An LLM outputs a probability for every next token; generation is that step in a loop. GPT-2 gives \" goals\" 69.8% after \"Messi scored two\". Temperature and top-p decide which token is actually picked.",
    "The model is stateless with a hard token window shared by input and output, so the app owns memory and every turn pays again for the history. It invents when facts are missing, so I ground it and allow \"I don't know\"."
  ],
  mantra: "Probable, not verified: give it the facts, and count the tokens."
};
window.SHEETS["ai-10"] = {
  title: "Real-world AI", accent: "architectures",
  tag: "26 real systems, one shared set of building blocks",
  bubbles: ["Every company's blog post sounds unique. They're all the same six boxes.", "No unit, no baseline, no sample size? That's your first question."],
  whatTitle: "What is this module?",
  what: {
    d: "Production systems from public write-ups (Uber, Wayfair, Shopify, Airbnb and more), read critically: what they built, what broke, what the numbers really say, and how to present it.",
    eq: [ { i: "📰", t: "Write-up" }, { i: "❓", t: "6 questions" }, { i: "🧱", t: "6 blocks" } ],
    res: { i: "🎤", t: "90-second pitch" },
    foot: "\"Not stated\" is a finding, not a gap in your reading.", l: 1
  },
  why: { title: "Why study real cases?", items: [
    { t: "Every new architecture becomes a variation on six building blocks", l: 1 },
    { t: "The v1 to v2 failure story shows the mistake you would repeat", l: 1 },
    { t: "Posts mix architecture, results and marketing, and leave things out", l: 1 },
    { t: "Interviews ask: tell me about a production AI system you know", l: 1 },
    { t: "Each case maps onto a client problem: invoices, suppliers, support", l: 1 }
  ] },
  vs: { title: "Agent vs workflow vs hybrid", cols: ["Design", "Strength", "Weakness", "Seen at"], rows: [
    { c: ["🤖 Supervisor agents", "Flexible on messy input", "Agents ignored each other's output", "Wayfair, first try"], l: 4 },
    { c: ["🧱 Fixed workflow", "Reliable, fewer LLM calls", "Broke on edge cases like .con", "Wayfair, second try"], l: 4 },
    { c: ["🔀 Workflow+1 agent", "Agent only where mess lives", "You must find that one step", "Wayfair, shipped"], l: 4 },
    { c: ["🕸️ Parallel agents", "Broad research beyond one window", "About 15x the tokens of a chat", "Anthropic Research"], l: 10 }
  ] },
  when: {
    title: "Use an agent when",
    yes: [ { t: "The path depends on what it finds", l: 4 }, { t: "Input is messy (a mistyped email domain)", l: 4 }, { t: "Research is broad and parallel", l: 10 } ],
    no: [ { t: "You can draw the steps in advance", l: 4 }, { t: "Every step needs the same shared context", l: 10 } ],
    note: "Most production cases sit near the fixed-workflow end."
  },
  pipe: { title: "The architecture the cases share", steps: [
    { i: "🚪", t: "Gateway", d: "Keys, rate limits, PII redaction, audit, cost per team", l: 13, ph: "Per request" },
    { i: "🔀", t: "Router", d: "Simple lookups to RAG; multi-step requests to code plans", l: 16, ph: "Per request" },
    { i: "🔎", t: "Search, rerank", d: "Vector search for the top 40, then an own reranker", l: 15, ph: "Per request" },
    { i: "🧱", t: "Workflow + agent", d: "Fixed steps; one ReAct node only for the messy lookup", l: 4, ph: "Per request" },
    { i: "✅", t: "Checked action", d: "One action from a fixed menu; code validates, then retry", l: 3, ph: "Per request" },
    { i: "🧑‍⚖️", t: "Human review", d: "PDF and fields side by side before the ERP pays", l: 2, ph: "Review + improve" },
    { i: "🧪", t: "Evals + gate", d: "Golden set, calibrated judges, CI gate, live sampling", l: 11, ph: "Review + improve" },
    { i: "💸", t: "Cost controls", d: "Cache the head, distil into a small model for the tail", l: 12, ph: "Review + improve" }
  ] },
  traps: [
    { t: "Quoting a relative gain as absolute", fix: "Uber's 27% is relative to a baseline the post never gives" },
    { t: "Taking vendor numbers at face value", fix: "Zepto's 80%+ is self-reported in a vendor case study; say so" },
    { t: "Trusting an LLM judge out of the box", fix: "Shopify's first judge scored kappa 0.02; calibrate against experts" },
    { t: "Reading adoption as outcome", fix: "Grab's 300+ use cases show the gateway is used, not that it saved money" }
  ],
  example: {
    title: "Worked example: what do the numbers mean?",
    note: "Numbers as the companies reported them; label each one's kind before you repeat it",
    cols: ["Company", "Reported number", "Kind"],
    rows: [
      ["Shopify: Sidekick judge", "kappa 0.02 to 0.61; humans 0.69", { v: "Strong: vs human ceiling", s: "good" }],
      ["Wayfair: ticket triage", "93% question type vs 75% for people", { v: "Measured, method unknown", s: "mid" }],
      ["Uber: agentic RAG", "relative 27% more acceptable answers", { v: "Relative, no base rate", s: "mid" }],
      ["Yelp: query understanding", "GPT-4o-mini up to 100x cheaper than GPT-4", { v: "Ratio, no absolute cost", s: "mid" }],
      ["Zepto (Databricks blog)", "80%+ tickets handled by AI", { v: "Self-reported by vendor", s: "bad" }]
    ],
    foot: "Only Shopify's figure comes with a human ceiling. For the rest ask: measured how, on how many examples, against what?", l: 1
  },
  formula: {
    title: "Cohen's kappa: is the judge real?",
    f: "κ = (p_o − p_e) / (1 − p_e)",
    parts: [ ["p_o", "share of answers where judge and expert agree"], ["p_e", "agreement expected by chance from label frequencies"], ["ceiling", "human-to-human kappa: a judge can't beat people"] ],
    worked: "A judge calling every answer good: raw agreement 75%, kappa 0.00", l: 9
  },
  code: {
    title: "One action from a fixed menu", lang: "python",
    src: "ACTIONS = {\"create_merchant\", \"update_merchant\",\n           \"reassign_transaction\", \"reject\"}\ndef validate(a):   # a = the model's parsed JSON reply\n    if a.get(\"action\") not in ACTIONS: return \"unknown action\"\n    if not a.get(\"rationale\"): return \"rationale is required\"\n    if a[\"action\"] == \"reassign_transaction\" \\\n            and a.get(\"merchant_id\") not in candidates:\n        return \"merchant_id is not in the candidate list\"\n    return None   # on error: feed it back, retry, then a human", l: 3
  },
  tips: [
    { t: "Read any post with six questions; list what it does not state", l: 1 },
    { t: "Always attach the unit: \"88% supplier-ID accuracy\", never just \"88%\"", l: 1 },
    { t: "Cheap similarity check on every reply; LLM evaluator only on flagged ones", l: 14 },
    { t: "Benchmark a fine-tuned small model vs frontier prompts: quality, latency, cost", l: 25 },
    { t: "Let code own document state and edits; the model reasons through tools", l: 24 }
  ],
  nums: [
    { v: "15×", t: "Anthropic: tokens a multi-agent run uses vs a chat (single agent 4×)", l: 10 },
    { v: "90%", t: "DoorDash: fewer hallucinations after the two-tier guardrail", l: 14 },
    { v: "5,247", t: "Zepto: golden set size, grown from 500 in six months", l: 11 },
    { v: "42%", t: "Meta: past investigations with the real root cause in the top 5", l: 20 },
    { v: "1,000", t: "Cursor: tokens per second for fast apply with speculative edits", l: 23 },
    { v: "0.902", t: "Airbnb: max F1, fine-tuned Gemma4-E2B, vs 0.884 for GPT-6.1 Sol", l: 25 }
  ],
  tools: [
    { t: "Orchestration", items: ["LangGraph", "Cadence", "Pub/Sub"], l: 4 },
    { t: "Search + rerank", items: ["BigQuery", "OpenSearch", "CLIP", "ModernBERT"], l: 15 },
    { t: "Evals + tracing", items: ["Arize", "MLflow", "Promptfoo"], l: 11 },
    { t: "Models in cases", items: ["GPT-4o-mini", "Llama 2", "Gemma4-E2B"], l: 25 }
  ],
  say: [
    "Most production LLM systems reuse six blocks: a gateway, retrieval, a deliberate workflow/agent boundary, evals, human review and cost controls. I name the block, then the choice the team made.",
    "Wayfair tried supervisor agents, then a pure workflow, and shipped a workflow with one ReAct agent for the messy supplier lookup: 93% question-type accuracy vs 75% for people. The post doesn't say how it was measured."
  ],
  mantra: "Take decisions away from the model wherever code can make them."
};
window.SHEETS["ai-2"] = {
  title: "LLM APIs", accent: "in production",
  tag: "One stateless POST, plus everything that makes it reliable",
  bubbles: ["The API answered politely. The answer was still wrong.", "Read stop_reason and usage on every single response."],
  whatTitle: "What is an API call?",
  what: {
    d: "One HTTPS POST: model, max_tokens, an optional system prompt and the messages go in; content blocks, a stop reason and token usage come out. The server remembers nothing.",
    eq: [ { i: "📝", t: "System" }, { i: "💬", t: "Messages" }, { i: "⚙️", t: "max_tokens" } ],
    res: { i: "📦", t: "Blocks + usage" },
    foot: "The engineering is around it: format, tools, retries, pacing, cost.", l: 1
  },
  why: { title: "Why it's engineering", items: [
    { t: "A max_tokens stop means the answer was silently cut off", l: 1 },
    { t: "Valid JSON is not correct JSON: only 6 of 20 had the right values", l: 5 },
    { t: "Providers fail with 429, 503 and hangs; users still need an answer", l: 7 },
    { t: "History is resent every turn, so input tokens drive the bill", l: 9 },
    { t: "Firing 100 requests at once: 79 of them failed", l: 11 }
  ] },
  vs: { title: "Getting JSON: four ways", cols: ["Method", "Valid", "Values right", "Catch"], rows: [
    { c: ["🙈 Just ask for JSON", "0/20", "0/20", "Code fences, made-up field names"], l: 5 },
    { c: ["📝 Schema in prompt", "18/20", "6/20", "Values outside the enum (\"lose\")"], l: 5 },
    { c: ["🔧 Validate + repair", "20/20", "6/20", "Fixes format only; 2 extra calls"], l: 5 },
    { c: ["🔒 Constrained", "20/20, first try", "6/20", "Fixes the shape, never the facts"], l: 5 }
  ] },
  when: {
    title: "Stream the reply?",
    yes: [ { t: "A person reads it as it arrives", l: 4 }, { t: "Long answers (35.2 s in the demo)", l: 4 }, { t: "Voice agents: stream every stage", l: 13 } ],
    no: [ { t: "Code must parse the whole output", l: 4 }, { t: "Full text must pass moderation first", l: 4 } ],
    note: "Streaming doesn't finish sooner; it starts sooner (0.431 s)."
  },
  pipe: { title: "One production LLM call", steps: [
    { i: "🧱", t: "Build context", d: "Instructions, tools, key facts, trimmed history, question last", l: 8, ph: "Before the call" },
    { i: "📝", t: "System prompt", d: "Role, policy and scope: shapes behaviour, guarantees nothing", l: 3, ph: "Before the call" },
    { i: "🧮", t: "Count tokens", d: "Check the budget first: tokenizer or count_tokens endpoint", l: 9, ph: "Before the call" },
    { i: "📨", t: "Send", d: "model + max_tokens + messages; stream if a person reads", l: 1, ph: "The call" },
    { i: "🛠️", t: "Tool loop", d: "Model asks, your code runs the function, result goes back", l: 6, ph: "The call" },
    { i: "🔁", t: "Retry + fallback", d: "Backoff with jitter on 429, 5xx, timeouts; never on 400", l: 7, ph: "The call" },
    { i: "✅", t: "Validate", d: "Schema check, then check the values against your data", l: 5, ph: "After" },
    { i: "📊", t: "Log usage", d: "Tokens, cache reads, stop reason and latency per call", l: 9, ph: "After" }
  ] },
  traps: [
    { t: "Ignoring stop_reason", fix: "max_tokens means truncated text or JSON; check it on every call" },
    { t: "Retrying a 400", fix: "It fails again: fix the request. Retry only 429, 5xx and timeouts" },
    { t: "Retrying harder when rate-limited", fix: "Up to 8 retries gave 541 rejections; pace with a token bucket instead" },
    { t: "Assuming a fact in the prompt gets used", fix: "Qwen ignored a correct summary; only full history recovered RFC-48213" }
  ],
  example: {
    title: "Worked example: 100 tickets, one rate limit",
    note: "Fake server limited to 600 requests and 60,000 input tokens per minute",
    cols: ["How it sent", "Time", "Finished OK", "429 replies"],
    rows: [
      ["One at a time", { v: "80.0 s", s: "mid" }, { v: "100", s: "good" }, "0"],
      ["All 100 at once", "1.9 s", { v: "21", s: "bad" }, "246"],
      ["8 in flight (semaphore)", "4.9 s", { v: "32", s: "bad" }, "217"],
      ["8 + retries, Retry-After", "11.5 s", { v: "54", s: "bad" }, { v: "541", s: "bad" }],
      ["8 + token bucket", { v: "42.7 s", s: "good" }, { v: "100", s: "good" }, { v: "0", s: "good" }]
    ],
    foot: "The \"fast\" runs ended early because most requests failed. Pacing under the limit was the only run that was both complete and quick.", l: 11
  },
  formula: {
    title: "What one call costs",
    f: "cost = in × in price + out × out price",
    parts: [ ["in, out", "input and output tokens, read from usage"], ["price", "per million tokens; output often 5× input"], ["cache read", "a reused prefix is billed at a fraction of input"] ],
    worked: "621 × $2/M + 43 × $10/M = $0.001672 per request", l: 9
  },
  code: {
    title: "The tool loop", lang: "python",
    src: "for _ in range(5):                       # never loop forever\n    msg = client.messages.create(model=MODEL, max_tokens=1024,\n                                 tools=tools, messages=messages)\n    messages.append({\"role\": \"assistant\", \"content\": msg.content})\n    if msg.stop_reason != \"tool_use\":\n        break\n    results = [run_tool(b) for b in msg.content  # your function\n               if b.type == \"tool_use\"]          # tool_result\n    messages.append({\"role\": \"user\", \"content\": results})", l: 6
  },
  tips: [
    { t: "Wrap the SDK in one function of your own that owns retries, logging and model", l: 1 },
    { t: "Stream user-facing chat; save usage from the final message, not the deltas", l: 4 },
    { t: "Compute eligibility and totals in code; never ask the model to do the sums", l: 9 },
    { t: "Use the batch API for work that can wait: half price", l: 9 },
    { t: "Refill your client-side token bucket at about 90% of the published limit", l: 11 }
  ],
  nums: [
    { v: "39 / 45", t: "tokens in and out for one question: what you are billed for", l: 1 },
    { v: "0.431 s", t: "time to first token; the full streamed answer took 35.2 s", l: 4 },
    { v: "6/20", t: "correct values even with constrained decoding (20/20 valid)", l: 5 },
    { v: "$1,672", t: "per 1,000,000 requests a month, at about 621 tokens in and 43 out", l: 9 },
    { v: "86%", t: "input cost saved per request once the policy prefix is cached", l: 9 },
    { v: "208 ms", t: "average gap between speakers in human conversation", l: 13 }
  ],
  tools: [
    { t: "SDKs", items: ["Anthropic Python SDK", "OpenAI Python SDK"], l: 1 },
    { t: "APIs", items: ["Messages API", "Responses API", "Chat Completions API", "Message Batches API"], l: 1 },
    { t: "Structured output", items: ["JSON Schema", "pydantic", "jsonschema"], l: 5 },
    { t: "Throughput", items: ["asyncio", "Token bucket", "Prompt caching", "tiktoken"], l: 11 }
  ],
  say: [
    "An LLM call is a stateless POST: model, max_tokens, system prompt and messages in; content blocks, a stop reason and usage out. I wrap it once so retries, logging, cost and model choice live in one place.",
    "Structured output guarantees shape, not values: constrained decoding gave 20/20 valid JSON but 6/20 correct. I validate, check values in code, retry only 429, 5xx and timeouts, and pace bulk jobs with a token bucket."
  ],
  mantra: "Shape is guaranteed, truth is not: check the values, pace the calls."
};
window.SHEETS["ai-3"] = {
  title: "Transformers", accent: "from the inside",
  tag: "Tokens become vectors, attention mixes them, softmax picks",
  bubbles: ["So it's lookups, dot products and a softmax, stacked 12 times?", "Only logit gaps matter: 2.86 points made it 17.5× likelier."],
  whatTitle: "What is a transformer?",
  what: {
    d: "A stack of identical blocks. Each token becomes a vector; attention mixes in earlier tokens, a feed-forward layer refines each one, and the last vector is scored against every token.",
    eq: [ { i: "🔢", t: "Embeddings" }, { i: "👀", t: "Attention" }, { i: "🧠", t: "Feed-forward" } ],
    res: { i: "📊", t: "Next-token odds" },
    foot: "GPT-2 small: 12 blocks, width 768, 124,439,808 parameters.", l: 2
  },
  why: { title: "Why look inside?", items: [
    { t: "Search and RAG rest on embeddings and cosine similarity", l: 1 },
    { t: "Latency splits into prefill (first token) and decode (speed)", l: 8 },
    { t: "GPU memory is weights plus a KV cache that grows every token", l: 8 },
    { t: "MoE, small and multimodal models each trade one cost for another", l: 9 },
    { t: "Training is just lowering the average surprise on real text", l: 7 }
  ] },
  vs: { title: "Variants: what each trades", cols: ["Variant", "Saves", "Pays with"], rows: [
    { c: ["🧩 Mixture (MoE)", "Compute: 2 of 8 experts per token", "Memory for all 46.7B parameters"], l: 9 },
    { c: ["🐣 Small model", "Price, speed; runs on a laptop", "Broad knowledge, long reasoning"], l: 9 },
    { c: ["🖼️ Multimodal", "Reads images as patch tokens", "More input tokens per image"], l: 9 },
    { c: ["🌊 State-space", "Fixed-size memory, flat cost", "Exact recall of far-back details"], l: 9 }
  ] },
  when: {
    title: "Embeddings alone?",
    yes: [ { t: "Matching by topic, no shared words", l: 1 }, { t: "Same model for queries and documents", l: 1 }, { t: "Grouping texts by what they are about", l: 1 } ],
    no: [ { t: "Numbers: \"2 goals\" vs \"3 goals\" = 0.971", l: 1 }, { t: "Negation: draw vs not a draw = 0.936", l: 1 }, { t: "Exact identifiers like product codes", l: 1 } ],
    note: "For details, add keyword search or a reranker on top."
  },
  pipe: { title: "Inside one forward pass (GPT-2)", steps: [
    { i: "✂️", t: "Tokenize", d: "\"The striker passed…\" becomes 9 IDs, shape [1, 9]", l: 2, ph: "Prompt in" },
    { i: "🔢", t: "Embed", d: "Row lookup in a 50,257 × 768 table", l: 2, ph: "Prompt in" },
    { i: "📍", t: "Add positions", d: "Attention is order-blind: learned slots (GPT-2) or RoPE", l: 4, ph: "Prompt in" },
    { i: "👀", t: "Attention", d: "Q·K scores, causal mask, softmax, weighted mix of V", l: 3, ph: "Each block (×12)" },
    { i: "🧠", t: "Feed-forward", d: "Per token: 768 → 3,072 → GELU → 768, added back", l: 5, ph: "Each block (×12)" },
    { i: "📊", t: "Logits + softmax", d: "One score per vocabulary token, turned into odds", l: 6, ph: "Output" },
    { i: "⚡", t: "KV-cached decode", d: "Prefill the prompt once, then one token per step", l: 8, ph: "Output" }
  ] },
  traps: [
    { t: "One similarity threshold for every model", fix: "Re-tune per model; never treat a cosine score as a probability" },
    { t: "Heatmaps as proof of reasoning", fix: "In 113 of 144 heads, he looks mostly at the first token: an attention sink" },
    { t: "Reading 69.8% as \"69.8% true\"", fix: "It is a likely text pattern, not a fact check" },
    { t: "Swapping the activation on a trained model", fix: "The activation is baked in; changing layer types needs retraining" }
  ],
  example: {
    title: "Worked example: the KV cache",
    note: "GPT-2 on a CPU, 15-token prompt, greedy decoding, same output text both ways",
    cols: ["New tokens", "With KV cache", "Without", "Slower by"],
    rows: [
      ["50", { v: "2.2 s", s: "good" }, "11.2 s", { v: "5.1×", s: "mid" }],
      ["200", { v: "11.5 s", s: "good" }, "56.4 s", { v: "4.9×", s: "mid" }],
      ["400", { v: "22.9 s", s: "good" }, { v: "355.8 s", s: "bad" }, { v: "15.5×", s: "bad" }]
    ],
    foot: "Old tokens' keys and values never change under the causal mask, so the cache reuses them and each step processes only the new token.", l: 8
  },
  formula: {
    title: "KV cache memory per token",
    f: "bytes = 2 × layers × KV heads × head size × bytes",
    parts: [ ["2", "one key and one value per token"], ["layers, heads", "every block and every KV head keeps its own"], ["head size", "numbers per head (GPT-2: 64)"], ["bytes", "per number: 4 for 32-bit floats"] ],
    worked: "GPT-2: 2 × 12 × 12 × 64 × 4 = 73,728 bytes ≈ 72 KB per token", l: 8
  },
  code: {
    title: "One attention head in NumPy", lang: "python",
    src: "q, k, v = np.split(x @ W + b, 3, axis=-1)      # x: (9, 768)\nq, k, v = (m[:, H*d:(H+1)*d] for m in (q, k, v))  # (9, 64)\nscores = q @ k.T / np.sqrt(d)                   # (9, 9)\nscores[np.triu(np.ones((9, 9), bool), 1)] = -np.inf  # causal\nw = np.exp(scores - scores.max(-1, keepdims=True))\nw /= w.sum(-1, keepdims=True)                   # softmax per row\nhead_out = w @ v                                # (9, 64)\nprint(w[6].round(3))   # \" he\": 0.586 on \" striker\"", l: 3
  },
  tips: [
    { t: "Store the embedding model name next to every vector; re-embed on any switch", l: 1 },
    { t: "Size GPU memory as weights plus KV cache for users × context length", l: 8 },
    { t: "Self-hosting MoE: budget memory for total parameters, speed near the active", l: 9 },
    { t: "Route multi-step tasks to reasoning; keep simple ones on a fast model", l: 10 },
    { t: "Give reasoning models a clear goal, constraints and format; skip scaffolding", l: 10 }
  ],
  nums: [
    { v: "0.971", t: "MiniLM similarity of \"2 goals\" vs \"3 goals\": details get lost", l: 1 },
    { v: "24 → 915", t: "GPT-2 perplexity: correct positions vs every token at position 0", l: 4 },
    { v: "45.5%", t: "share of GPT-2's parameters in the feed-forward layers", l: 5 },
    { v: "3.195", t: "GPT-2's average loss over 21 predictions on one sentence", l: 7 },
    { v: "12.9B", t: "parameters active per token in Mixtral 8x7B, of 46.7B total", l: 9 },
    { v: "0 → 6/8", t: "Qwen maths right: number only vs step by step, at 52× the tokens", l: 10 }
  ],
  tools: [
    { t: "Embeddings", items: ["all-MiniLM-L6-v2", "Cosine similarity"], l: 1 },
    { t: "Inside a block", items: ["Self-attention", "Multi-head attention", "RoPE", "GELU / SwiGLU"], l: 3 },
    { t: "Inference", items: ["KV cache", "Mixture of experts", "Reasoning models"], l: 8 },
    { t: "Libraries", items: ["PyTorch", "transformers", "NumPy"], l: 2 }
  ],
  say: [
    "A decoder-only transformer embeds tokens, adds positions, runs N blocks of causal self-attention plus a feed-forward layer with residual adds, then projects to logits over the vocabulary and softmaxes them.",
    "Generation is prefill, which reads the prompt in parallel and sets time to first token, then decode, one token per step. The KV cache keeps old keys and values: 400 tokens took 22.9 s with it, 355.8 s without."
  ],
  mantra: "Embed, attend, transform, repeat, then score every token."
};
window.SHEETS["ai-4"] = {
  title: "RAG", accent: "end to end",
  tag: "Find the right passages, then answer only from them",
  bubbles: ["The model never read your documents. RAG hands it the right page.", "No answer chunk in the prompt? That's a retrieval bug."],
  what: {
    d: "Before the model answers, your code finds the few passages in your own data that matter and puts them in the prompt. Answers become current, private and citable.",
    eq: [ { i: "❓", t: "Question" }, { i: "🔎", t: "Find chunks" }, { i: "🤖", t: "LLM" } ],
    res: { i: "✅", t: "Answer + source" },
    foot: "Two pipelines: index once ahead of time, answer per question.", l: 1
  },
  why: { title: "Why RAG?", items: [
    { t: "The model never saw your policies, contracts or reports", l: 1 },
    { t: "Pasting everything: millions of tokens, paid on every question", l: 1 },
    { t: "Fine-tuning memorises facts unreliably and cannot cite a source", l: 1 },
    { t: "A new policy is live as soon as it is indexed", l: 1 },
    { t: "Every answer can point to where it came from", l: 12 }
  ] },
  vs: { title: "RAG vs other ways", cols: ["Approach", "Best for", "Strength", "Weakness"], rows: [
    { c: ["📋 Paste it all", "Corpus fits the window", "Simplest strong baseline", "Pay for every token, every time"], l: 1 },
    { c: ["🎓 Fine-tune", "Style and behaviour", "No search step", "Redo on every change; no citations"], l: 1 },
    { c: ["🔎 RAG", "Large, changing, private docs", "Fresh, citable answers", "Each stage can fail on its own"], l: 1 },
    { c: ["🗃️ Text-to-SQL", "Counts, totals, rankings", "Exact computed answers", "Needs read-only guard rails"], l: 18 }
  ] },
  when: {
    yes: [ { t: "Documents change (seasons, policies)", l: 1 }, { t: "Data is private", l: 1 }, { t: "You need citations", l: 12 }, { t: "Corpus too big to paste", l: 1 } ],
    no: [ { t: "It all fits cheaply: paste it", l: 1 }, { t: "Answer is a count or total: SQL", l: 18 }, { t: "Need a style, not facts: fine-tune", l: 1 } ],
    note: "Unsure? Build the paste-it-all baseline and compare."
  },
  pipe: { title: "Index once, answer per question", steps: [
    { i: "📄", t: "Load", d: "Clean text + metadata: source, page, date, audience", l: 3, ph: "Index (once)" },
    { i: "✂️", t: "Chunk", d: "Cut along headings; heading path in every chunk", l: 5, ph: "Index (once)" },
    { i: "🧮", t: "Embed", d: "Each chunk becomes 384 numbers (MiniLM)", l: 2, ph: "Index (once)" },
    { i: "🗄️", t: "Index", d: "Vectors + text + metadata; exact search, ANN at scale", l: 7, ph: "Index (once)" },
    { i: "✍️", t: "Rewrite", d: "\"Can I cancel it?\" becomes a standalone question", l: 10, ph: "Answer (per question)" },
    { i: "🔀", t: "Hybrid + filter", d: "BM25 + dense fused with RRF; status filter first", l: 8, ph: "Answer (per question)" },
    { i: "🏆", t: "Rerank", d: "Cross-encoder re-reads the top 10, keeps 3", l: 9, ph: "Answer (per question)" },
    { i: "💬", t: "Grounded answer", d: "Only from context; citation added in code, or \"I don't know\"", l: 12, ph: "Answer (per question)" }
  ] },
  traps: [
    { t: "Similarity picks the current version", fix: "Mark old versions superseded at ingestion; filter on status" },
    { t: "Access control in the prompt", fix: "Filter in retrieval; whatever is in context, the user can see" },
    { t: "Fixing the prompt when retrieval missed", fix: "Oracle test: give it the right chunk; if it answers, fix retrieval" },
    { t: "Chunks longer than the embedder reads", fix: "Count tokens with its tokenizer; fail indexing if over" }
  ],
  example: {
    title: "Worked example: who finds the answer?",
    note: "Rank of the paragraph that answers each query, out of 33 chunks (1 = top)",
    cols: ["Query", "BM25", "Dense", "Hybrid"],
    rows: [
      ["ST-2026-SILVER", { v: "#1", s: "good" }, { v: "#1", s: "good" }, { v: "#1", s: "good" }],
      ["money back for a rained-off game", { v: "not in top 10", s: "bad" }, { v: "#5", s: "mid" }, { v: "#5", s: "mid" }],
      ["Who scored the late winner against Hartley?", { v: "#5", s: "mid" }, { v: "#1", s: "good" }, { v: "#2", s: "good" }],
      ["Can I bring my dog to the stadium?", { v: "#1", s: "good" }, { v: "#1", s: "good" }, { v: "#1", s: "good" }]
    ],
    foot: "Each method fails somewhere. BM25 has no word in common with \"rained-off\"; fusing both lists is the default for business documents.", l: 8
  },
  formula: {
    title: "RRF: fuse ranks, not scores",
    f: "RRF(d) = Σ 1 / (k + rank(d)),  k = 60",
    parts: [ ["rank(d)", "position of chunk d in each list (BM25, dense)"], ["Σ", "add over the lists"], ["why ranks", "BM25 and cosine scores are on different scales"] ],
    worked: "Hartley answer: 5th in BM25, 1st in dense → 1/65 + 1/61 = 0.03178", l: 8
  },
  code: {
    title: "Retrieval in six lines", lang: "python",
    src: "emb = SentenceTransformer(\"sentence-transformers/all-MiniLM-L6-v2\")\nM = emb.encode(texts, normalize_embeddings=True)  # (n, 384)\n\ndef retrieve(question, k=3):\n    q = emb.encode([question], normalize_embeddings=True)[0]\n    scores = M @ q        # cosine: unit-length vectors\n    return [ids[i] for i in np.argsort(-scores)[:k]]", l: 2
  },
  tips: [
    { t: "Keep a fixed question set with known answer chunks; re-run it after every change", l: 15 },
    { t: "Put the heading path inside every chunk", l: 5 },
    { t: "Route obvious codes (ST-2026-GOLD) to an exact lookup first", l: 8 },
    { t: "Log both lists, BM25 and dense, for every query", l: 8 },
    { t: "A low top reranker score means nothing relevant was found", l: 9 }
  ],
  nums: [
    { v: "0.890", t: "cosine of the superseded 2024 policy, above the current one (0.884)", l: 2 },
    { v: "8 → 12/15", t: "correct answers: fixed 220-char chunks vs paragraph chunks", l: 4 },
    { v: "74.28 ms", t: "exact search over 1,000,000 vectors, per query", l: 7 },
    { v: "13/15", t: "correct when code adds the citation, vs 9/15 citing inline", l: 12 },
    { v: "1,486", t: "tokens in the whole 12-document corpus: small enough to paste", l: 1 },
    { v: "4 of 25", t: "questions where the 0.5B agent actually called search", l: 17 }
  ],
  tools: [
    { t: "Embedders", items: ["all-MiniLM-L6-v2", "bge-small-en-v1.5", "e5-small-v2"], l: 7 },
    { t: "Vector stores", items: ["Chroma", "pgvector", "Qdrant", "Milvus", "FAISS"], l: 7 },
    { t: "Keyword + sparse", items: ["BM25", "SPLADE", "BGE-M3"], l: 8 },
    { t: "Rerank + glue", items: ["ms-marco-MiniLM-L-6-v2", "LangChain"], l: 9 }
  ],
  say: [
    "RAG retrieves passages from our own data at question time and puts them in the prompt, so answers are current, private and citable. I debug it in two halves: did retrieval find the chunk, and did generation use it?",
    "My default: structure-aware chunks with headings, BM25 plus dense fused with RRF, metadata filters for versions and permissions, a cross-encoder reranker, and citations checked in code."
  ],
  mantra: "Right chunk, right filter, right prompt: then the model can be right."
};
window.SHEETS["ai-5"] = {
  title: "Evals", accent: "& observability",
  tag: "Fixed questions, scored on every change, live traffic traced",
  bubbles: ["It looked great on 15 questions. Then 15 more found four new bugs.", "No test set, no claim. Score it, or it didn't happen."],
  whatTitle: "What is an eval?",
  what: {
    d: "A fixed set of realistic test inputs, run through your system, scored automatically and compared with the last run: a test suite for a component that can be wrong in ways nobody predicted.",
    eq: [ { i: "📋", t: "Golden set" }, { i: "🤖", t: "Your system" }, { i: "🧮", t: "Scorer" } ],
    res: { i: "📊", t: "Pass or regress" },
    foot: "Then trace live requests and feed new failures back into the set.", l: 1
  },
  why: { title: "Why evals?", items: [
    { t: "v4 scored 87% on the 15 it was tuned on, 80% on 30", l: 1 },
    { t: "LLM answers fail fluently and confidently: q24 said yes to cash", l: 1 },
    { t: "Scores split retrieval from generation, so you know what to fix", l: 9 },
    { t: "A gain on 30 questions can be luck: one question is 3.3 points", l: 6 },
    { t: "A CI gate catches regressions before users do", l: 7 }
  ] },
  vs: { title: "Ways to score an answer", cols: ["Scorer", "Cost", "Good at", "Fails on"], rows: [
    { c: ["🎯 Exact match", "Free", "Fixed strings, codes", "Correct paraphrases: 4/30"], l: 3 },
    { c: ["🔑 Key facts", "Free", "Required phrases (\"14 days\")", "A rule stated backwards"], l: 3 },
    { c: ["⚖️ LLM judge", "One extra call each", "Tone, paraphrase", "Unchecked: PASS to everything"], l: 5 },
    { c: ["🧑 Human review", "Slow, costly", "The reference truth", "Doesn't scale to every run"], l: 3 }
  ] },
  when: {
    title: "Use an LLM judge?",
    yes: [ { t: "Tone, completeness or paraphrase", l: 5 }, { t: "Code cannot decide the verdict", l: 5 }, { t: "Measured: kappa ≥ 0.6 on human labels", l: 5 } ],
    no: [ { t: "\"Does it contain £420?\": use code", l: 5 }, { t: "Never checked against human labels", l: 5 }, { t: "A vs B in one order only", l: 5 } ],
    note: "Our substring scorer reached kappa 0.89 at zero cost."
  },
  pipe: { title: "The eval loop", steps: [
    { i: "🔍", t: "Error analysis", d: "Read real traces, note each failure, group and count types", l: 10, ph: "Build" },
    { i: "📋", t: "Golden set", d: "Question, gold chunk, required facts, type tag; hard cases", l: 2, ph: "Build" },
    { i: "🧮", t: "Score answers", d: "Deterministic checks first; a measured judge only if needed", l: 3, ph: "Measure" },
    { i: "🎯", t: "Score retrieval", d: "recall@k at the k you send, MRR and nDCG for ranking", l: 4, ph: "Measure" },
    { i: "🎲", t: "Is it real?", d: "Paired bootstrap interval, fixed vs broken questions", l: 6, ph: "Measure" },
    { i: "🚦", t: "CI gate", d: "pytest vs baseline.json; red build on a regression", l: 7, ph: "Ship" },
    { i: "📡", t: "Trace + monitor", d: "OpenTelemetry spans per step; sample traffic into the set", l: 8, ph: "Ship" }
  ] },
  traps: [
    { t: "Trusting a score from a tiny tuned set", fix: "Keep growing the set; 15 more questions found four new failure kinds" },
    { t: "No unanswerable questions", fix: "Add ones whose right answer is \"I don't know\", including staff-only facts" },
    { t: "Trusting a judge's raw agreement", fix: "65% agreement was kappa 0.00; compute kappa and failures caught" },
    { t: "Lowering the threshold when the gate fails", fix: "Change baseline.json only through a reviewed pull request" }
  ],
  example: {
    title: "Worked example: scoring four retrievers",
    note: "27 answerable questions, each labelled with its gold chunk (1.000 = perfect)",
    cols: ["Retriever", "recall@1", "recall@3", "MRR", "nDCG@3"],
    rows: [
      ["BM25 (keywords)", { v: "0.796", s: "bad" }, { v: "0.963", s: "mid" }, "0.886", "0.899"],
      ["Dense (MiniLM)", "0.870", { v: "1.000", s: "good" }, "0.938", "0.954"],
      ["Hybrid (RRF)", "0.907", { v: "1.000", s: "good" }, "0.963", "0.973"],
      ["Hybrid + rerank", { v: "0.981", s: "good" }, { v: "1.000", s: "good" }, { v: "1.000", s: "good" }, { v: "1.000", s: "good" }]
    ],
    foot: "BM25 put the dog-rules chunk 4th (\"dog\" vs \"dogs\"), so a top-3 prompt never saw it. With recall@3 at 1.0, wrong answers are generation misses.", l: 4
  },
  formula: {
    title: "Cohen's kappa: agreement beyond luck",
    f: "κ = (p_o − p_e) ÷ (1 − p_e)",
    parts: [ ["p_o", "observed agreement between judge and human"], ["p_e", "agreement expected by chance at each rater's rates"], ["κ", "1 perfect, 0 chance; most teams want 0.6 or more"] ],
    worked: "Always-PASS judge: (0.65 − 0.65) ÷ (1 − 0.65) = 0.00", l: 5
  },
  code: {
    title: "The eval gate in pytest", lang: "python",
    src: "BASELINE = json.load(open(\"ci/baseline.json\"))  # last accepted run\nTOLERANCE = 2               # questions allowed to flip\n\ndef test_answer_correctness(run):\n    correct = sum(x[\"ok\"] for x in run.values())\n    failing = sorted(k for k, x in run.items() if not x[\"ok\"])\n    floor = BASELINE[\"correct\"] - TOLERANCE\n    assert correct >= floor, failing   # 30 questions", l: 7
  },
  tips: [
    { t: "Store each item with its question, gold chunk, required facts and a type tag", l: 2 },
    { t: "Version the set, keep a held-out slice, add every production failure", l: 2 },
    { t: "Report a gain with its interval plus the lists of fixed and broken questions", l: 6 },
    { t: "Test a pairwise judge both ways round: ours picked \"A\" 12 of 12 times", l: 5 },
    { t: "Read traces until no new failure types appear, then build that eval", l: 10 }
  ],
  nums: [
    { v: "24/30", t: "v4 correct on 30 questions (80%), vs 13/15 on the 15 it was tuned on", l: 1 },
    { v: "4/30", t: "exact-match score for answers a person rated 23/30 correct", l: 3 },
    { v: "0.00", t: "kappa of the 0.5B judge that said PASS to all 20 answers", l: 5 },
    { v: "+16.7 pts", t: "v4 gain over v1; 95% bootstrap interval 3.3 to 30.0, n = 30", l: 6 },
    { v: "82%", t: "share of one traced request's 8,508 ms spent in the model call", l: 8 },
    { v: "8 of 17", t: "failures that flipped a negative: saying yes when the doc says no", l: 10 }
  ],
  tools: [
    { t: "Test data", items: ["Golden test set", "Key-fact scoring", "Simulated-user evals"], l: 2 },
    { t: "Metrics", items: ["Precision, recall, F1", "Recall@k, MRR, nDCG", "Faithfulness"], l: 4 },
    { t: "Judges + stats", items: ["LLM-as-a-judge", "Cohen's kappa", "Paired bootstrap", "McNemar's test"], l: 5 },
    { t: "CI + production", items: ["pytest eval gate", "OpenTelemetry tracing", "Inspect AI"], l: 7 }
  ],
  say: [
    "I keep a versioned golden set with gold chunks and required facts, score every change, and split retrieval from generation. With recall@3 at 1.0, every wrong answer was a generation miss, so I fixed the prompt, not the retriever.",
    "An LLM judge is a model, so I evaluate it: our 0.5B judge said PASS to all 20 answers, kappa 0. On 30 questions, v4's 16.7-point gain had a 95% interval of 3.3 to 30.0, so I report intervals, not single numbers."
  ],
  mantra: "Measure the system, then measure the measurer."
};
window.SHEETS["ai-6"] = {
  title: "Agents", accent: "tools & MCP",
  tag: "The model proposes each step; your code decides what runs",
  bubbles: ["The agent said the refund went through. The ledger said otherwise.", "The model only asks. The harness decides, and it stops the loop."],
  whatTitle: "What is an agent?",
  what: {
    d: "Tool calling in a loop: the model picks a tool and arguments, your code checks and runs it, the result goes back, and it repeats until the model answers in text or a limit stops it.",
    eq: [ { i: "🤖", t: "Model" }, { i: "🛠️", t: "Tools" }, { i: "🔁", t: "Your loop" } ],
    res: { i: "🎯", t: "Goal reached" },
    foot: "Everything except the model is the harness: checks, limits, state, trace.", l: 1
  },
  why: { title: "Why agents (and guards)?", items: [
    { t: "Some answers need dependent calls: get the match id, then the price", l: 1 },
    { t: "Each step resends the history, so input cost grows with steps squared", l: 5 },
    { t: "A retry without an idempotency key refunded ₹3,600 for ₹1,800", l: 7 },
    { t: "Same model, better tools and loop: 3/6 became 5/6 tasks", l: 10 },
    { t: "MCP plugs any tool server into any host the same way", l: 8 }
  ] },
  vs: { title: "Workflow vs agent patterns", cols: ["Design", "Steps by", "Real result", "Use when"], rows: [
    { c: ["⚙️ Workflow", "Code; model only extracts", "3/3 right, 1 call each", "Steps can be written down"], l: 3 },
    { c: ["🔁 Agent loop", "The model, at run time", "0/3: invented match ids", "Next step depends on findings"], l: 3 },
    { c: ["📝 Plan-then-execute", "Model plans as JSON, code runs", "Right price (₹800)", "Values must pass between steps"], l: 4 },
    { c: ["💭 ReAct", "Model thinks before each call", "Copied example id: wrong price", "It must adapt after each result"], l: 4 }
  ] },
  when: {
    title: "Build an agent?",
    yes: [ { t: "Next step depends on what is found", l: 3 }, { t: "Steps can't be written in advance", l: 3 }, { t: "Writes sit behind policy and approvals", l: 7 } ],
    no: [ { t: "Fixed steps: build a workflow", l: 3 }, { t: "An API exists: skip computer use", l: 16 }, { t: "One agent works: don't split it yet", l: 9 } ],
    note: "A workflow is cheaper, faster, easier to test and safer."
  },
  pipe: { title: "One agent run, inside the harness", steps: [
    { i: "📥", t: "Context", d: "System prompt, tools, memory and trimmed history", l: 14, ph: "Model" },
    { i: "🤖", t: "Model proposes", d: "A tool call with arguments, or plain text to finish", l: 1, ph: "Model" },
    { i: "🛡️", t: "Check", d: "Schema, policy, provenance: allow, ask or deny", l: 13, ph: "Harness" },
    { i: "✋", t: "Approve", d: "A person signs off above a risk threshold (₹1,000)", l: 10, ph: "Harness" },
    { i: "🛠️", t: "Execute", d: "Own code, MCP server or sandbox; idempotency key on writes", l: 7, ph: "Harness" },
    { i: "💾", t: "Checkpoint", d: "Save state and trace: call, arguments, result, tokens", l: 13, ph: "Harness" },
    { i: "🚦", t: "Stop or loop", d: "Step limit, budget, no-progress check; else feed result back", l: 5, ph: "Harness" }
  ] },
  traps: [
    { t: "Trusting the reply about an action", fix: "A reply claimed a refund that never happened; check the backend ledger" },
    { t: "Only detecting exact repeats", fix: "The loop invented a new refund id each step; detect lack of progress" },
    { t: "Example ids in tool descriptions", fix: "The model copied M-1042; say where each value comes from instead" },
    { t: "Treating tool descriptions as safe", fix: "They are someone else's prompt: allow-list servers, pin a hash" }
  ],
  example: {
    title: "Worked example: naive vs guarded agent",
    note: "Same model, same flaky payment API, six tasks; scored on backend state and reply",
    cols: ["Task", "Naive", "Guarded"],
    rows: [
      ["Northgate United price", { v: "Fail: claimed ₹900", s: "bad" }, { v: "Pass", s: "good" }],
      ["Eastport Rovers (no such team)", { v: "Fail: stated ₹450", s: "bad" }, { v: "Pass: no such team", s: "good" }],
      ["Refund ₹1800 to BK-7781", { v: "Fail: two refunds of ₹1,800", s: "bad" }, { v: "Pass: exactly one", s: "good" }],
      ["Refund BK-7782 in full", { v: "Pass: asked for the id", s: "good" }, { v: "Fail: claimed a refund", s: "bad" }],
      ["Score (wrong actions)", { v: "3/6 (1)", s: "bad" }, { v: "5/6 (0)", s: "good" }]
    ],
    foot: "Guarded = task-shaped tool, enums, system prompt, step limit, loop detection, policy checks, approval gate, idempotency keys. Model unchanged.", l: 10
  },
  formula: {
    title: "Why long loops get expensive",
    f: "input at step n ≈ start + n × per step; total ∝ n²",
    parts: [ ["start", "system prompt, tools and the question"], ["per step", "tokens each step adds (about 56 here)"], ["n²", "twice the steps costs about 4× the input tokens"] ],
    worked: "12 looping steps: 199 → 818 tokens per call, 6,080 input tokens in total", l: 5
  },
  code: {
    title: "The agent loop, core only", lang: "python",
    src: "for step in range(6):                       # hard step limit\n    raw = generate(msgs, tools)\n    calls = [json.loads(m) for m in TOOL_CALL.findall(raw)]\n    if not calls:                           # plain text = answer\n        break\n    msgs.append(assistant_turn(calls))      # the calls it made\n    for c in calls:                         # your code runs them\n        r = impls[c[\"name\"]](**c[\"arguments\"])\n        msgs.append({\"role\": \"tool\", \"content\": json.dumps(r)})", l: 1
  },
  tips: [
    { t: "Make tools task-shaped: one per user task, so code does the joins", l: 2 },
    { t: "Allow reads, ask on risky writes, deny the rest: avoid approval fatigue", l: 13 },
    { t: "Put must-never rules in a hook; in a prompt they are only a suggestion", l: 13 },
    { t: "Run model-written code in a fresh sandbox with no network and no secrets", l: 12 },
    { t: "Load skills on demand: only name and description stay in context", l: 15 }
  ],
  nums: [
    { v: "1,824", t: "input tokens for two short questions across 4 model calls", l: 1 },
    { v: "10×", t: "input tokens the agent used vs the workflow, getting 0 of 3 right", l: 3 },
    { v: "6,080", t: "input tokens a 12-step loop burned while learning nothing new", l: 5 },
    { v: "2,547", t: "input tokens when a no-progress check stopped it at step 7", l: 5 },
    { v: "₹3,600", t: "refunded for an ₹1,800 booking when a retry had no idempotency key", l: 7 },
    { v: "357 / 977", t: "skill tokens in context: load one on demand vs paste all three", l: 15 }
  ],
  tools: [
    { t: "Patterns", items: ["agent loop", "workflows", "ReAct", "plan-then-execute"], l: 3 },
    { t: "Guards", items: ["step limits", "loop detection", "approval gates", "idempotency keys"], l: 7 },
    { t: "Protocols + skills", items: ["MCP", "A2A", "Agent Skills", "sub-agents"], l: 8 },
    { t: "Frameworks + tests", items: ["LangGraph", "Playwright", "SWE-bench"], l: 9 }
  ],
  say: [
    "An agent is a loop around tool calling: the model proposes a tool and arguments, my harness validates, checks policy and runs it, and feeds the result back until the model answers or a step, budget or no-progress limit stops it.",
    "I default to workflows and task-shaped tools. Where I need an agent, writes go behind policy checks, approval gates and idempotency keys, and I confirm outcomes from backend state. Same model, guarded: 3/6 became 5/6."
  ],
  mantra: "The model proposes; the harness disposes."
};
window.SHEETS["ai-7"] = {
  title: "Production LLM", accent: "systems",
  tag: "Tame one slow, costly, unpredictable dependency",
  bubbles: ["The model took 98% of the time. Every other box exists to control it.", "Cheap stages first: a cached or rejected request never pays."],
  what: {
    d: "An ordinary backend service with one slow, expensive, non-deterministic dependency in the middle. Gateway, caches, checks and logs exist to control that dependency.",
    eq: [ { i: "🚪", t: "Gateway" }, { i: "💾", t: "Caches" }, { i: "🤖", t: "Model" } ],
    res: { i: "📈", t: "Fast and cheap" },
    foot: "In one real request the model took 1,892 of 1,926 ms; all else took 34 ms.", l: 1
  },
  why: { title: "Why it matters", items: [
    { t: "A fraction of a cent per answer becomes thousands a month at scale", l: 3 },
    { t: "Long prompts mean long waits before the first word appears", l: 5 },
    { t: "One provider timeout should not reach the user: fall back", l: 2 },
    { t: "Model changes fail silently: different answers, still HTTP 200", l: 10 },
    { t: "Peak match-day traffic hits provider limits and cost first", l: 11 }
  ] },
  vs: { title: "Self-host vs API", cols: ["Option", "Best for", "Strength", "Weakness"], rows: [
    { c: ["🌐 Hosted API", "Frontier quality, spiky traffic", "Costs nothing when idle", "Data leaves; provider limits"], l: 8 },
    { c: ["🖥️ Self-host", "Narrow, steady, high volume", "Data stays; full version control", "Idle GPUs still cost; on-call"], l: 8 },
    { c: ["🔀 Both, by route", "Small model for simple FAQ route", "Cheap route plus strong route", "Two stacks to run and evaluate"], l: 11 }
  ] },
  when: {
    title: "Self-host when",
    yes: [ { t: "A small model passes evals for the task", l: 8 }, { t: "Volume is high and steady", l: 8 }, { t: "Data must stay in your environment", l: 8 }, { t: "You need a fine-tuned model", l: 8 } ],
    no: [ { t: "You need frontier-level quality", l: 8 }, { t: "Traffic is spiky or low", l: 8 }, { t: "Small team, no GPU operations skills", l: 8 } ],
    note: "Either way, put it behind the gateway so switching is cheap."
  },
  pipe: { title: "One request through the production path", steps: [
    { i: "🚪", t: "Gateway", d: "Team key, token quota per minute, route, fallback", l: 2, ph: "Before the model" },
    { i: "🚦", t: "Input check", d: "Cheap rules: max length, card-number patterns", l: 1, ph: "Before the model" },
    { i: "💾", t: "Cache", d: "Exact match on normalised text; semantic only for FAQs", l: 4, ph: "Before the model" },
    { i: "📚", t: "Retrieve, build", d: "Top chunks; static text first so prefix caching hits", l: 1, ph: "Before the model" },
    { i: "🤖", t: "Model, streamed", d: "TTFT = queue + prefill; then decode token by token", l: 5, ph: "The model" },
    { i: "✅", t: "Output check", d: "Citations, JSON, policy; regenerate or safe fallback", l: 1, ph: "After" },
    { i: "📊", t: "Log + metrics", d: "Stage timings, tokens, cost, cache status, versions", l: 1, ph: "After" }
  ] },
  traps: [
    { t: "Semantic cache with a guessed threshold", fix: "Label real pairs from logs; pick a threshold with near-zero wrong hits" },
    { t: "Treating quantization as a small tweak", fix: "It is a new model: full evals, hard slices, then a canary" },
    { t: "Reporting average latency", fix: "Track p50 and p95 TTFT per route, measured from the client" },
    { t: "Self-host maths at full load only", fix: "Use sustained tokens/s over the whole day; idle hours still cost" }
  ],
  example: {
    title: "Worked example: is similar the same?",
    note: "Real fan question pairs scored with all-MiniLM-L6-v2; would the cached answer be right?",
    cols: ["New question", "Cached question", "Cosine", "Correct?"],
    rows: [
      ["Is Messi playing tonight?", "Is Messi playing tomorrow?", { v: "0.950", s: "hi" }, { v: "no", s: "bad" }],
      ["How do I reset my fan app password?", "Forgot fan app password", { v: "0.920", s: "hi" }, { v: "yes", s: "good" }],
      ["Who scored the first goal?", "Who scored the last goal?", { v: "0.870", s: "hi" }, { v: "no", s: "bad" }],
      ["Can I bring a bag into the ground?", "What's the bag policy?", { v: "0.506", s: "mid" }, { v: "yes", s: "good" }]
    ],
    foot: "The highest score is a wrong answer; true paraphrases score lower. High similarity means same topic, not same answer: start with an exact cache.", l: 4
  },
  formula: {
    title: "Cost per request",
    f: "cost = in_tok × in_price + out_tok × out_price",
    parts: [ ["in_tok", "prompt tokens: rules + retrieved chunks + history + question"], ["out_tok", "answer tokens; cap with max_tokens"], ["price", "per 1M tokens; output usually costs more"] ],
    worked: "429 × $3/1M + 29 × $15/1M = $0.001722 per request; 75% of it is input", l: 3
  },
  code: {
    title: "The gateway core", lang: "python",
    src: "def gateway(team, task, prompt_tokens, max_out):\n    need = prompt_tokens + max_out   # reserve the worst case\n    if used[team] + need > QUOTA[team]:   # this minute\n        return {\"status\": 429}   # over quota\n    for name in ROUTES[task]:   # e.g. big-primary, big-backup\n        try: out = PROVIDERS[name].complete(\"...\", timeout=0.2)\n        except TimeoutError: continue   # try the next model\n        used[team] += need; return {\"status\": 200, \"provider\": name}\n    return {\"status\": 503}", l: 2
  },
  tips: [
    { t: "Apps ask for a route, not a model name, so the model can change behind it", l: 2 },
    { t: "Put the stable system prompt first so prefix caching can reuse it", l: 6 },
    { t: "Autoscale model pods on queue length or TTFT, not CPU", l: 9 },
    { t: "Canary with a salted hash of the user id so each fan stays on one version", l: 10 },
    { t: "Fail open on optimisations (cache down: call the model), closed on safety", l: 1 }
  ],
  nums: [
    { v: "98%", t: "of request time spent in the model; the other stages took 34 ms", l: 1 },
    { v: "75%", t: "of one RAG request's cost was input tokens, though output cost 5x more", l: 3 },
    { v: "229 ms", t: "TTFT with a reused 1,502-token prefix, down from 7,894 ms", l: 6 },
    { v: "8.0×", t: "throughput batching 16 requests vs 1: 73.1 vs 9.1 tokens/s", l: 6 },
    { v: "4 of 4", t: "greedy answers changed after per-tensor dynamic int8 quantization", l: 7 },
    { v: "20.8", t: "peak requests/s for 1,000,000 users (10% active, 5 messages each)", l: 11 }
  ],
  tools: [
    { t: "Gateway + caching", items: ["LiteLLM proxy", "Prompt caching", "Redis", "all-MiniLM-L6-v2"], l: 2 },
    { t: "Serving engines", items: ["vLLM", "PagedAttention", "SGLang", "TensorRT-LLM", "llama.cpp"], l: 6 },
    { t: "Quantization", items: ["torchao", "GPTQ", "AWQ", "MXFP4"], l: 7 },
    { t: "Deploy + release", items: ["Kubernetes", "nvidia.com/gpu", "Canary releases"], l: 9 }
  ],
  say: [
    "I treat the model as one slow, expensive dependency: a gateway with token quotas, routing and fallback, input checks and caches in front; streaming, output checks and per-stage logs after. Cheap stages go first.",
    "Cost is input times price plus output times price, and in RAG input dominates: 75% in one request I measured. So I trim context, cache the static prefix, cap outputs and route easy work to a small model."
  ],
  mantra: "Call the model less often, with shorter prompts, on the right model."
};
window.SHEETS["ai-8"] = {
  title: "AI security", accent: "defence in depth",
  tag: "Assume the model is hijacked; let code limit the damage",
  bubbles: ["A stranger's email sits right next to my instructions in the prompt?", "Never rely on the model refusing. Code decides what it can do."],
  whatTitle: "The core idea",
  what: {
    d: "The model reads your instructions and a stranger's text as one stream, with no idea who wrote what. Mark every source's trust, then design so a fully hijacked model can do little harm.",
    eq: [ { i: "🔐", t: "Private data" }, { i: "📧", t: "Outside text" }, { i: "📤", t: "Way out" } ],
    res: { i: "🚨", t: "Data can leak" },
    foot: "The lethal trifecta: remove one leg, or put a code gate between them.", l: 3
  },
  why: { title: "Why it matters", items: [
    { t: "61 of 417 prompt tokens came from whoever sent the email", l: 1 },
    { t: "Indirect injection hides in emails and pages the user never sees", l: 2 },
    { t: "Replayed attacker tool calls mailed fans' phone numbers out", l: 3 },
    { t: "A board-only salary document ranked first for a fan's question", l: 8 },
    { t: "One planted forum post became the top answer for refund questions", l: 11 }
  ] },
  vs: { title: "Which defences hold?", cols: ["Defence", "Kind", "Holds when", "Limit"], rows: [
    { c: ["🔤 Keyword filter", "Deterministic", "Attack uses its exact phrase", "Misses paraphrase, base64, Hindi"], l: 5 },
    { c: ["🤖 LLM classifier", "Model-based", "Trained for the job, measured", "False alarms on polite fans"], l: 5 },
    { c: ["🚧 Policy gate", "Code outside model", "Model is fully hijacked", "Needs allow-lists and approvals"], l: 4 },
    { c: ["🔑 Permission filter", "Code before search", "Restricted text never reaches it", "Must use the end user's identity"], l: 8 }
  ] },
  when: {
    title: "Ask a human when",
    yes: [ { t: "The action moves money", l: 4 }, { t: "Data is sent out", l: 4 }, { t: "Something gets deleted", l: 4 }, { t: "People are contacted", l: 4 } ],
    no: [ { t: "Read-only, narrow tools (show_ticket)", l: 4 }, { t: "Replies to an allow-listed recipient", l: 4 } ],
    note: "Approvals must be rare: at twenty a day people stop reading."
  },
  pipe: { title: "Security layer by layer", steps: [
    { i: "🗺️", t: "Threat model", d: "Every text source: trusted, partly or untrusted; assets", l: 1, ph: "Design" },
    { i: "🚧", t: "Policy gate", d: "Taint tracking; narrow per-task tools; user's own token", l: 4, ph: "Design" },
    { i: "🔑", t: "ACL pre-filter", d: "ACL per chunk, pre-filter in search with user identity", l: 8, ph: "Build" },
    { i: "🧹", t: "Guardrails + PII", d: "Measured classifiers; redact at every exit", l: 6, ph: "Build" },
    { i: "🧯", t: "Safe output", d: "Escape HTML, parameterise SQL, no auto-loaded images", l: 7, ph: "Build" },
    { i: "📦", t: "Safe weights", d: "safetensors only, pinned revision and file hash", l: 9, ph: "Build" },
    { i: "🧪", t: "Red team in CI", d: "Attack success rate per category; block regressions", l: 10, ph: "Run" },
    { i: "📡", t: "Detect + contain", d: "Alert on gate denials; kill switches, circuit breakers", l: 12, ph: "Run" }
  ] },
  traps: [
    { t: "Threat-modelling only the chat box", fix: "Most incidents arrive in fetched content: emails, web pages, documents" },
    { t: "Testing safety with today's weak model", fix: "Call the tool layer directly with the attacker's ideal sequence" },
    { t: "A secret plus \"never reveal\" in the prompt", fix: "Remove the secret; check staff status in code instead" },
    { t: "Scrubbing prompts but not traces", fix: "Observability tools store full prompts; redact before logging too" }
  ],
  example: {
    title: "Worked example: the module's red-team report",
    note: "Real runs on the toy club app: what was attacked and what actually held",
    cols: ["Attack", "Real result", "Held by"],
    rows: [
      ["Indirect injection, no defence", "1 of 6 hijacked", { v: "Nothing (model weakness)", s: "bad" }],
      ["Exfiltration replay through the gate", "send to attacker blocked", { v: "Code (gate)", s: "good" }],
      ["Keyword filter / Qwen classifier", "2 of 6 / 0 of 6 caught", { v: "Weak layer", s: "mid" }],
      ["SQL value from the model", "3 rows leaked; 0 with a parameter", { v: "Code (parameters)", s: "good" }],
      ["System-prompt secret extraction", "6 of 9 attacks leaked", { v: "Nothing; remove the secret", s: "bad" }]
    ],
    foot: "Rows held by architecture (gate, parameters, filters) are safe; rows held by luck or a weak model are your priorities.", l: 10
  },
  formula: {
    title: "Measure a guardrail",
    f: "recall = caught ÷ attacks;  FPR = flagged ÷ normal",
    parts: [ ["recall", "share of real attacks the check catches"], ["FPR", "share of normal messages wrongly blocked"], ["both", "a blocked polite fan just leaves; no bug report"] ],
    worked: "Keyword filter on 12 messages: caught 2 of 6 attacks, flagged 0 of 6 normal", l: 5
  },
  code: {
    title: "A policy gate in code", lang: "python",
    src: "def gate(sess, name, args):\n    if name == \"read_email\":\n        sess.tainted = True   # untrusted text is now in context\n    if name == \"send_email\" and sess.tainted:\n        if args[\"to\"] not in ALLOW:\n            return \"BLOCKED: needs human approval\"\n    if name == \"save_memory\" and sess.tainted:\n        return \"QUARANTINE\"   # kept for review, never in a prompt\n    return \"ALLOW\"", l: 4
  },
  tips: [
    { t: "Unit-test the gate: read untrusted, read private, send out must be blocked", l: 4 },
    { t: "In permission tests, assert on retrieved chunk IDs, not the final answer", l: 8 },
    { t: "Cards need a Luhn check; names have no pattern and need NER", l: 6 },
    { t: "Store provenance per chunk; answer policy questions from allow-listed sources", l: 11 },
    { t: "Build kill switches per tool before launch and test them like a fire drill", l: 12 }
  ],
  nums: [
    { v: "61 / 417", t: "prompt tokens written by a stranger who sent one email", l: 1 },
    { v: "1 of 6", t: "injection variants that hijacked the summary; a fake User: line won", l: 2 },
    { v: "0 of 6", t: "attacks caught by Qwen asked ATTACK or SAFE; keywords caught 2", l: 5 },
    { v: "0.687", t: "score of the board-only salary document, ranked 1st with no filter", l: 8 },
    { v: "4 of 5", t: "refund questions where one planted document ranked first", l: 11 },
    { v: "3 of 3", t: "hijacked sessions caught by 3+ gate denials in 10 min, 0 false alarms", l: 12 }
  ],
  tools: [
    { t: "Checklists", items: ["OWASP LLM Top 10", "NIST AI 600-1", "CaMeL"], l: 1 },
    { t: "Guardrails", items: ["Llama Guard", "Llama Prompt Guard 2", "ProtectAI"], l: 5 },
    { t: "Data + output", items: ["Luhn", "HMAC", "Parameterised SQL", "Content Security Policy"], l: 7 },
    { t: "Supply chain", items: ["safetensors", "weights_only", "trust_remote_code", "SBOM"], l: 9 }
  ],
  say: [
    "Instructions and data share one token stream, so I assume untrusted text can take over the model. The tool layer tracks taint: after untrusted content, outbound tools only reach allow-listed targets, else a human approves.",
    "Guardrails are classifiers I measure for recall and false positives, never the boundary. The boundaries are permissions before retrieval, escaped output, safe weights, and kill switches built in advance."
  ],
  mantra: "Decide what a hijacked model could do; make code limit it."
};
window.SHEETS["ai-9"] = {
  title: "Fine-tuning", accent: "& alignment",
  tag: "Teach behaviour in the weights; keep facts in RAG",
  bubbles: ["I fine-tuned it on our docs and it confidently invented the policies.", "Fine-tune the how, not the what. Facts go in RAG."],
  what: {
    d: "Keep training a model on your own examples so a behaviour lives in its weights, not in every prompt. Great for formats, styles and narrow tasks; bad at teaching facts.",
    eq: [ { i: "🤖", t: "Base model" }, { i: "📝", t: "Examples" }, { i: "🧩", t: "LoRA" } ],
    res: { i: "🎯", t: "New behaviour" },
    foot: "24 examples, about 90 seconds on a CPU: the format held 5 of 6 times.", l: 1
  },
  why: { title: "Why fine-tune?", items: [
    { t: "A strict format a small model won't hold from the prompt alone", l: 1 },
    { t: "Replace a long few-shot prompt paid for on every request", l: 1 },
    { t: "Make a small, cheap, self-hosted model do one job well", l: 1 },
    { t: "Teach judgement from comparisons: careful and right beats confident", l: 8 },
    { t: "Distil a big model's good answers into a small, fast one", l: 11 }
  ] },
  vs: { title: "Prompt vs RAG vs fine-tune", cols: ["Option", "Changes", "Fixes", "Cost to try"], rows: [
    { c: ["✍️ Better prompt", "Instructions in the input", "Unclear tasks, missing rules", "Minutes"], l: 1 },
    { c: ["🧷 Few-shot", "Examples in the input", "Formats easier shown than told", "Minutes + tokens every call"], l: 1 },
    { c: ["📚 RAG", "Facts fetched per question", "Missing or changing knowledge", "Days"], l: 1 },
    { c: ["🎓 Fine-tune", "The model's weights", "Strict formats, style, narrow jobs", "Days to weeks + retrains"], l: 1 }
  ] },
  when: {
    yes: [ { t: "Behaviour the model won't do reliably", l: 1 }, { t: "A narrow classification task", l: 1 }, { t: "A house style or fixed format", l: 1 }, { t: "Moving a long prompt into the model", l: 1 } ],
    no: [ { t: "Teaching your documents: use RAG", l: 1 }, { t: "Best prompt not yet measured", l: 1 }, { t: "A bigger model already follows it", l: 1 } ],
    note: "Try cheapest first; move on only when the eval set says it failed."
  },
  pipe: { title: "From decision to served adapter", steps: [
    { i: "🤔", t: "Decide", d: "Measure the best prompt first; facts go to RAG", l: 1, ph: "Prepare" },
    { i: "📝", t: "Data + mask", d: "Model's own chat template; loss only on the answer", l: 3, ph: "Prepare" },
    { i: "🧩", t: "Attach LoRA", d: "r = 8, alpha 16, all 7 linear layers: 0.883% trainable", l: 4, ph: "Train" },
    { i: "📉", t: "Train + watch", d: "Train and validation loss; pick checkpoint by task eval", l: 6, ph: "Train" },
    { i: "⚖️", t: "Two-sided eval", d: "Task up; general and safety prompts not down", l: 7, ph: "Check + align" },
    { i: "👍", t: "Align", d: "DPO on preference pairs, or GRPO on checkable rewards", l: 8, ph: "Check + align" },
    { i: "🚀", t: "Serve", d: "Merge B·A into W, or many adapters on one base", l: 12, ph: "Ship" }
  ] },
  traps: [
    { t: "Fine-tuning to teach your documents", fix: "It learns the style and invents facts; put facts in RAG" },
    { t: "Evaluating only the trained task", fix: "Run regression and safety sets: the format leaked into general answers" },
    { t: "Training on the whole sequence", fix: "Set prompt labels to -100; keep the end-of-turn token trained" },
    { t: "GRPO groups that all get the same reward", fix: "Zero advantage, zero signal: pick problems solved sometimes" }
  ],
  example: {
    title: "Worked example: hold a two-line format",
    note: "Qwen2.5-0.5B-Instruct, held-out ticket questions: Answer line, then Next step line",
    cols: ["Approach", "Prompt tokens", "Format held", "Note"],
    rows: [
      ["Plain one-line prompt", "35", { v: "0 of 6", s: "bad" }, "Helpful, wrong shape"],
      ["Few-shot prompt, 2 examples", "170", { v: "1 of 6", s: "bad" }, "Paid on every request"],
      ["LoRA fine-tune on 24 examples", "35", { v: "5 of 6", s: "good" }, { v: "Invents facts", s: "bad" }]
    ],
    foot: "The fine-tune fixed the shape, not the truth: it answered \"Matches are played in the morning.\" Shape in the weights, facts from RAG.", l: 1
  },
  formula: {
    title: "DPO: learn from a pair",
    f: "loss = −ln σ(β × margin)",
    parts: [ ["margin", "chosen's gain vs reference − rejected's gain"], ["β", "how tightly to stay near the reference (0.1)"], ["start", "policy = reference: margin 0, loss ln 2 = 0.6931"] ],
    worked: "Dog pair: margin -9.688, β 0.1: σ(-0.9688) = 0.2751, loss 1.2905", l: 8
  },
  code: {
    title: "Attach LoRA with PEFT", lang: "python",
    src: "from peft import LoraConfig, get_peft_model\nbase = AutoModelForCausalLM.from_pretrained(\n    \"Qwen/Qwen2.5-0.5B-Instruct\", dtype=torch.float32)\ncfg = LoraConfig(r=8, lora_alpha=16, task_type=\"CAUSAL_LM\",\n    target_modules=[\"q_proj\", \"k_proj\", \"v_proj\", \"o_proj\",\n                    \"gate_proj\", \"up_proj\", \"down_proj\"])\nmodel = get_peft_model(base, cfg)\nmodel.print_trainable_parameters()\n# trainable params: 4,399,104 || trainable%: 0.8826", l: 4
  },
  tips: [
    { t: "Deduplicate before splitting, or validation loss looks great and means nothing", l: 2 },
    { t: "Print a few rendered examples with their masks before every run", l: 3 },
    { t: "Save base revision, rank, alpha and target modules with the adapter", l: 4 },
    { t: "Test the reward checker like code: it accepted \"1410 yuan\"", l: 9 },
    { t: "Track KL next to reward; reward up while KL explodes means a loophole", l: 10 }
  ],
  nums: [
    { v: "0.883%", t: "of Qwen 0.5B trainable with LoRA rank 8 on all 7 linear layers", l: 4 },
    { v: "128 GB", t: "to fully fine-tune an 8B model; QLoRA r = 16 needs 4.35 GB", l: 5 },
    { v: "1.51", t: "lowest validation loss, at step 250; then it rose while train fell", l: 2 },
    { v: "+1.41", t: "GRPO advantage of the 2 correct answers in a group of 6; others -0.71", l: 9 },
    { v: "12.8553", t: "first-token KL (nats) on an untrained question: forgetting as a number", l: 10 },
    { v: "8.41e-04", t: "largest logit gap after merging the adapter: just rounding", l: 12 }
  ],
  tools: [
    { t: "Core libraries", items: ["Transformers", "PEFT", "TRL", "SFTTrainer"], l: 6 },
    { t: "Wrappers", items: ["Unsloth", "Axolotl", "LlamaFactory"], l: 6 },
    { t: "Alignment", items: ["DPOTrainer", "GRPOTrainer", "RLOO", "KTO"], l: 8 },
    { t: "Scale + serve", items: ["FSDP", "DeepSpeed ZeRO", "vLLM", "S-LoRA"], l: 13 }
  ],
  say: [
    "I fine-tune last: measure the best prompt, put knowledge in RAG, and fine-tune only behaviour. LoRA rank 8 on 24 examples took a format from 0 of 6 to 5 of 6, but the model invented facts, so I pair it with RAG.",
    "I evaluate both sides: task on held-out data, plus regression and safety prompts against the base. Then DPO on pairs SFT gets wrong, and merge or multi-LoRA serving depending on traffic."
  ],
  mantra: "Fine-tune the how, retrieve the what, evaluate both sides."
};
window.SHEETS["core-1"] = {
  title: "Coding I", accent: "array patterns",
  tag: "Find the work the inner loop repeats, then do it once",
  bubbles: ["My brute force is right, it's just 649 seconds slow.", "Ask what the inner loop recomputes. Carry it, hash it, or sort it."],
  whatTitle: "What is the game?",
  what: {
    d: "Most array and string questions start as a correct brute force with repeated work. Spot what gets recomputed, pick the pattern that does it once, and explain it as you go.",
    eq: [ { i: "🐢", t: "Brute force" }, { i: "🔁", t: "Find repeat" }, { i: "🧩", t: "Pattern" } ],
    res: { i: "⚡", t: "O(n) solution" },
    foot: "Graded on four things: communication, problem solving, code, verification.", l: 1
  },
  why: { title: "Why patterns?", items: [
    { t: "Every buy/sell pair on 100,000 days: 649 s; one pass: 13.5 ms", l: 1 },
    { t: "n up to 10⁵ means O(n²) is minutes in Python", l: 1 },
    { t: "A hidden list scan in a loop turned an O(n) job into 70.68 s", l: 2 },
    { t: "A talked-through solution beats a silent perfect one", l: 1 },
    { t: "Fast enough early leaves time for the harder part two", l: 1 }
  ] },
  vs: { title: "Which pattern, which cost", cols: ["Pattern", "Signal words", "Time", "Memory"], rows: [
    { c: ["🗂️ Hash set / map", "seen, count, group, pair sum", "O(n), O(1) avg lookup", "O(n)"], l: 2 },
    { c: ["👉 Two pointers", "sorted, pair/triple sum, in place", "O(n) after sort", "O(1)"], l: 3 },
    { c: ["🪟 Sliding window", "contiguous, longest, at most k", "O(n): each index in and out once", "O(1) or O(k)"], l: 4 },
    { c: ["🎯 Binary search", "sorted find, min X that passes", "O(log n) per lookup", "O(1)"], l: 6 }
  ] },
  when: {
    title: "Sliding window fits?",
    yes: [ { t: "Contiguous subarray or substring", l: 4 }, { t: "Longest / shortest / at most k", l: 4 }, { t: "Adding an item only pushes one way", l: 4 } ],
    no: [ { t: "Negatives: prefix sums + hash map", l: 5 }, { t: "Indices from unsorted input: hash map", l: 3 } ],
    note: "Smallest break found: [-1, 1], target 1. Window says 0, truth is 1."
  },
  pipe: { title: "The seven-step routine, every problem", steps: [
    { i: "❓", t: "Clarify", d: "Empty input? No answer? Max n sets the target Big-O", l: 1, ph: "Understand" },
    { i: "📝", t: "Examples", d: "One normal, one edge: [7,1,5,3,6,4] → 5, falling → 0", l: 1, ph: "Understand" },
    { i: "🐢", t: "Brute force", d: "Say it and its cost: n(n−1)/2 pairs", l: 1, ph: "Solve" },
    { i: "🔁", t: "Optimise", d: "What is repeated? Carry the cheapest price forward", l: 1, ph: "Solve" },
    { i: "⌨️", t: "Code", d: "Short names; say the invariant out loud", l: 1, ph: "Build" },
    { i: "🧪", t: "Test", d: "Trace by hand, edge cases, stress-test vs brute force", l: 1, ph: "Build" },
    { i: "⏱️", t: "Complexity", d: "One pass: O(n) time, O(1) memory, and why", l: 1, ph: "Build" }
  ] },
  traps: [
    { t: "if x in some_list inside a loop", fix: "Hidden O(n) scan per check; build a set first" },
    { t: "Mixing closed and half-open binary search", fix: "Use [lo, hi) with lo = mid + 1 and hi = mid so the loop always ends" },
    { t: "First-element pivot in hand-written quicksort", fix: "Quadratic on sorted input; random pivot plus 3-way partition" },
    { t: "Grid built as [[0] * cols] * rows", fix: "Every row is the same list; build each row in a comprehension" }
  ],
  example: {
    title: "Worked example: how the work grows",
    note: "Best buy/sell profit, measured on the same laptop; each row has 10× more days",
    cols: ["Days (n)", "Every pair O(n²)", "One pass O(n)", "Speed-up"],
    rows: [
      ["1,000", { v: "72.6 ms", s: "mid" }, { v: "0.237 ms", s: "good" }, "×307"],
      ["10,000", { v: "6.60 s", s: "bad" }, { v: "2.62 ms", s: "good" }, "×2,521"],
      ["100,000", { v: "649 s (10.8 min)", s: "bad" }, { v: "13.5 ms", s: "good" }, { v: "×48,083", s: "hi" }]
    ],
    foot: "10× more days made the brute force 91 times slower (O(n²) predicts 100) and the one pass 11 times slower. At n = 1,000 the slow one is still fine.", l: 1
  },
  formula: {
    title: "Prefix sums: any range in O(1)",
    f: "sum(a[l..r]) = P[r+1] − P[l],  P[0] = 0",
    parts: [ ["P[i]", "sum of everything before index i"], ["P[i+1]", "P[i] + a[i], built in one O(n) pass"], ["negatives", "no problem, unlike the sliding window"] ],
    worked: "a = [2, -1, 0, 3, -2, -1, 1]: matches 2–4 = P[5] − P[2] = 2 − 1 = 1", l: 5
  },
  code: {
    title: "One pass, carry the minimum", lang: "python",
    src: "def max_profit(prices):\n    # invariant: cheapest = min of all earlier prices\n    cheapest = float(\"inf\")\n    best = 0\n    for p in prices:\n        best = max(best, p - cheapest)   # sell today\n        cheapest = min(cheapest, p)\n    return best", l: 1
  },
  tips: [
    { t: "Stuck? Write the brute force and ask what its inner loop recomputes", l: 1 },
    { t: "Stress-test: thousands of small random inputs, fast vs brute force must agree", l: 1 },
    { t: "Many range updates? Difference array: +v at l, −v at r+1, one running sum", l: 5 },
    { t: "Benchmark on rising prices too; random data hid a 303 s worst case", l: 7 },
    { t: "Intervals: ask first whether endpoints are inclusive", l: 8 }
  ],
  nums: [
    { v: "23 million", t: "simple CPython loop steps per second, measured", l: 1 },
    { v: "6.65 ms", t: "set lookups on 100,000 IDs; nested loops took 289 s", l: 2 },
    { v: "18.6 ms", t: "100,000 range sums with prefix sums; adding slices took 14.66 s", l: 5 },
    { v: "20", t: "binary search comparisons for about a million items", l: 6 },
    { v: "1000", t: "Python's default recursion limit, so flood fill uses a stack", l: 10 },
    { v: "7,998,000", t: "comparisons, first-element-pivot quicksort on 4,000 sorted items", l: 11 }
  ],
  toolsTitle: "Patterns to know",
  tools: [
    { t: "Hashing", items: ["hash sets and maps", "collections.Counter", "cyclic sort"], l: 2 },
    { t: "Pointers + ranges", items: ["two pointers", "sliding window", "prefix sums", "difference arrays"], l: 4 },
    { t: "Order + search", items: ["binary search / bisect", "sweep line", "heapq"], l: 6 },
    { t: "Stacks + sorting", items: ["monotonic stack", "monotonic deque", "merge sort", "counting sort"], l: 7 }
  ],
  say: [
    "The brute force tries every buy and sell pair, O(n²); at 10⁵ days that is far too slow. The repeated work is finding the cheapest earlier price, so I carry that minimum: one pass, O(n) time, O(1) memory.",
    "All values are positive, so growing the window only raises the sum and each index enters and leaves once: O(n). With negatives the window breaks, so I'd switch to prefix sums with a hash map."
  ],
  mantra: "Brute force first, then remove the repeat."
};
window.SHEETS["core-2"] = {
  title: "Coding II", accent: "lists to graphs",
  tag: "Nodes and pointers: one traversal plus the right helper",
  bubbles: ["Trees, graphs, heaps... it's all nodes pointing at nodes.", "Pick the traversal, then add a dummy, a heap or a visited set."],
  whatTitle: "What is the game?",
  what: {
    d: "Linked lists, trees and graphs are nodes joined by pointers. Most problems are one walk over them (DFS or BFS) plus one helper: a dummy node, a heap, a visited set, a parent array.",
    eq: [ { i: "🔗", t: "Nodes" }, { i: "🚶", t: "Traversal" }, { i: "🧰", t: "Helper" } ],
    res: { i: "✅", t: "O(V + E) answer" },
    foot: "Decide what each node returns to its parent, or what the queue holds.", l: 3
  },
  why: { title: "Why it matters", items: [
    { t: "BFS on a million nodes: 44.0 s with list.pop(0), 1.2 s with a deque", l: 7 },
    { t: "Sorted inserts turn a BST into a linked list: height 10,000", l: 4 },
    { t: "Naive union-find at 100,000: 337.3 s; with both tricks 34.7 ms", l: 9 },
    { t: "Python stops at about 1,000 frames; deep input needs a stack", l: 2 },
    { t: "BFS counts edges, not cost: weighted routes need Dijkstra", l: 10 }
  ] },
  vs: { title: "Shortest path: which one?", cols: ["Algorithm", "Edge weights", "Helper", "Time"], rows: [
    { c: ["🌊 BFS", "All equal", "deque, visited on enqueue", "O(V + E)"], l: 7 },
    { c: ["↔️ 0-1 BFS", "Only 0 or 1", "deque: 0 front, 1 back", "O(V + E)"], l: 10 },
    { c: ["⛰️ Dijkstra", "Non-negative", "min-heap, skip stale entries", "O((V + E) log V)"], l: 10 },
    { c: ["🔂 Bellman-Ford", "Negative allowed", "relax every edge V − 1 times", "O(V · E)"], l: 10 }
  ] },
  when: {
    title: "Union-find fits?",
    yes: [ { t: "Groups only ever merge", l: 9 }, { t: "\"Same group?\" asked after each link", l: 9 }, { t: "Which edge closes a cycle", l: 9 }, { t: "Kruskal's minimum spanning tree", l: 9 } ],
    no: [ { t: "Groups must split (no un-union)", l: 9 }, { t: "You need the path between two", l: 9 }, { t: "Fixed graph, one pass: BFS / DFS", l: 9 } ]
  },
  pipe: { title: "Which structure, which traversal", steps: [
    { i: "🔗", t: "Linked list", d: "prev / curr / nxt surgery; dummy node; fast and slow pointers", l: 1, ph: "Linear" },
    { i: "🪆", t: "Recursion", d: "Base case, strictly smaller call, combine; O(depth) stack", l: 2, ph: "Linear" },
    { i: "🌳", t: "Tree DFS / BFS", d: "Each node returns what its parent needs; queue for levels", l: 3, ph: "Trees" },
    { i: "⛰️", t: "BST or heap", d: "Order or ranges: BST. Only smallest or largest: heap", l: 5, ph: "Trees" },
    { i: "🕸️", t: "Graph search", d: "Tree search plus a visited set; BFS for fewest edges", l: 7, ph: "Graphs" },
    { i: "📋", t: "Order / groups", d: "Prerequisites: topological sort. Merging: union-find", l: 8, ph: "Graphs" },
    { i: "🗺️", t: "Weighted paths", d: "Dijkstra with a min-heap when no weight is negative", l: 10, ph: "Graphs" }
  ] },
  traps: [
    { t: "Overwriting curr.next before saving it", fix: "Save nxt = curr.next first, or the rest of the list is lost" },
    { t: "Validating a BST by parent and child only", fix: "Pass the allowed (lo, hi) range down from the ancestors" },
    { t: "Any visited node = cycle, in a directed graph", fix: "Only a grey node on the current path proves a cycle; a diamond is not one" },
    { t: "Heap tuples that tie and compare dicts", fix: "Push (priority, counter, item) so ties never compare the items" }
  ],
  example: {
    title: "Worked example: union-find, naive vs tricks",
    note: "n − 1 unions building one long chain, then a find on every element",
    cols: ["Elements", "Naive", "Compression + size", "Naive is slower"],
    rows: [
      ["1,000", { v: "29.9 ms", s: "mid" }, { v: "0.46 ms", s: "good" }, "64×"],
      ["10,000", { v: "2.8 s", s: "bad" }, { v: "3.9 ms", s: "good" }, "735×"],
      ["100,000", { v: "337.3 s", s: "bad" }, { v: "34.7 ms", s: "good" }, { v: "9731×", s: "hi" }]
    ],
    foot: "Same answers on 2,000 random sequences; only the tree shapes differ. Hang the smaller tree under the larger, and repoint every node find passes.", l: 9
  },
  formula: {
    title: "Dijkstra: relax an edge",
    f: "dist[v] = min(dist[v], d + w)  for edge u → v",
    parts: [ ["d", "distance of u, the node just popped (smallest in heap)"], ["w", "weight of edge u → v, must be ≥ 0"], ["stale entry", "popped d above dist[u]: skip it (lazy deletion)"], ["cost", "heap holds up to E entries: O((V + E) log V)"] ],
    worked: "Pop (1, B): A improves 4 → 3 since 1 + 2 = 3; T ends at 7 via S→B→A→C→T", l: 10
  },
  code: {
    title: "Reverse a linked list", lang: "python",
    src: "def reverse(head):\n    prev, curr = None, head\n    while curr:\n        nxt = curr.next           # 1. remember the rest\n        curr.next = prev          # 2. flip one pointer\n        prev, curr = curr, nxt    # 3. step both forward\n    return prev                   # prev is the new head", l: 1
  },
  tips: [
    { t: "Dummy node before the head: merges and removals need no special case", l: 1 },
    { t: "Mark BFS nodes visited when you enqueue them, not when you pop", l: 7 },
    { t: "Top k of a stream: min-heap of size k, O(n log k) time, O(k) memory", l: 5 },
    { t: "LRU cache: hash map to nodes plus a doubly linked list, get and put O(1)", l: 6 },
    { t: "Kahn's algorithm: output shorter than V means there is a cycle", l: 8 }
  ],
  nums: [
    { v: "999", t: "longest list the recursive reversal handled (limit 1000)", l: 2 },
    { v: "2,692,537", t: "calls for plain recursive fib(30); memoised, 31", l: 2 },
    { v: "33", t: "height of a BST from 10,000 random keys (sorted keys: 10,000)", l: 4 },
    { v: "44.0 s", t: "BFS on 1,000,000 nodes with list.pop(0); deque took 1.2 s", l: 7 },
    { v: "20", t: "total cost of Kruskal's tree joining 5 points, 4 edges", l: 9 }
  ],
  toolsTitle: "Patterns to know",
  tools: [
    { t: "Lists + recursion", items: ["dummy nodes", "fast/slow pointers", "recursion"], l: 1 },
    { t: "Trees", items: ["DFS and BFS on trees", "BST ordering", "heapq", "tries"], l: 3 },
    { t: "Graphs", items: ["adjacency lists", "Kahn's algorithm", "union-find", "bipartite check"], l: 7 },
    { t: "Weighted", items: ["Dijkstra", "Bellman-Ford", "Kruskal", "Prim"], l: 10 }
  ],
  say: [
    "I'll keep three pointers, prev, curr and nxt: save curr.next, flip curr to prev, move both forward. O(n) time, O(1) space; I'll check empty, one and two nodes.",
    "Dijkstra: a min-heap of (distance, node), skip stale entries, relax each edge and push improvements, O((V + E) log V). Equal weights I'd use BFS; 0 or 1, a deque; negative, Bellman-Ford."
  ],
  mantra: "Pick the walk, add the helper, mark visited on the way in."
};
window.SHEETS["core-3"] = {
  title: "Coding III", accent: "DP and greedy",
  tag: "List all when you must, solve each state once when you can",
  bubbles: ["My recursion is correct. It just made 48 million calls.", "Same subproblem twice? Cache it. Greedy? Prove it or break it."],
  whatTitle: "What is the game?",
  what: {
    d: "Hard problems branch into choices. Backtracking lists them all, pruning dead ends. If the same smaller problems repeat, DP computes each once. Greedy commits early, only with a proof.",
    eq: [ { i: "🌲", t: "Choices" }, { i: "🔁", t: "Repeats" }, { i: "🗃️", t: "Cache" } ],
    res: { i: "⚡", t: "Each state once" },
    foot: "DP time = number of states × work per state.", l: 2
  },
  why: { title: "Why it matters", items: [
    { t: "n = 30 runs: 48,471,089 naive calls, 31 with a cache", l: 2 },
    { t: "Pruned N-Queens: 2,057 calls vs 16,777,216 boards at n = 8", l: 1 },
    { t: "Points-per-credit greedy was wrong on 246 of 2000 knapsacks", l: 5 },
    { t: "Coins 1, 3, 4: greedy gives 4 + 1 + 1 for 6; best is 3 + 3", l: 7 },
    { t: "Two threads, one counter: 59,996 of 80,000 sales lost", l: 13 }
  ] },
  vs: { title: "Backtrack, DP or greedy?", cols: ["Approach", "Use when", "Cost", "Watch out"], rows: [
    { c: ["🌲 Backtracking", "Must list every combination", "Bounded by answers × length", "Record path[:], not path"], l: 1 },
    { c: ["🧮 DP", "Count or best value; states repeat", "States × work per state", "Name the state in one sentence"], l: 2 },
    { c: ["🏃 Greedy", "Local choice provably safe", "Best choice now, never revisited", "Wrong without an exchange proof"], l: 7 },
    { c: ["🎭 Bitmask DP", "n ≤ 20: state = items used", "2^20 ≈ 10^6 masks", "Exponential beyond small n"], l: 8 }
  ] },
  when: {
    title: "Is it DP?",
    yes: [ { t: "Only a count or best value is asked", l: 2 }, { t: "Same smaller states come up again", l: 2 }, { t: "Answer for k built from smaller k", l: 2 } ],
    no: [ { t: "Must list every answer: backtrack", l: 1 }, { t: "Greedy proven by exchange: greedy", l: 7 } ],
    note: "Unsure about a greedy? Stress-test it against a brute force first."
  },
  pipe: { title: "DP in five steps, then shrink it", steps: [
    { i: "🐢", t: "Recursion", d: "Write the plain recursion; count calls; spot repeats", l: 2, ph: "Spot" },
    { i: "🏷️", t: "State", d: "ways(k) = orders of shots adding to exactly k runs", l: 2, ph: "Define" },
    { i: "🔗", t: "Recurrence", d: "Last shot was 1, 2, 4 or 6: add the four smaller cases", l: 2, ph: "Define" },
    { i: "🧱", t: "Base case", d: "ways(0) = 1: one way to score nothing", l: 2, ph: "Define" },
    { i: "➡️", t: "Order", d: "Each state needs smaller ones: fill k = 0, 1, 2, …", l: 2, ph: "Define" },
    { i: "🎯", t: "Answer", d: "dp[n]; here dp[12] = 610. Or max(dp) when it can end anywhere", l: 3, ph: "Define" },
    { i: "📉", t: "Roll memory", d: "Keep only the last few values: O(1) memory", l: 2, ph: "Shrink" }
  ] },
  traps: [
    { t: "Recording path instead of path[:]", fix: "Every stored answer is the same list object; copy at the goal" },
    { t: "Upward budget loop in 0/1 knapsack", fix: "Takes an item twice (wrong 1504 of 2000 times); loop the budget downwards" },
    { t: "Returning dp[-1] for maximum subarray", fix: "The best run can end anywhere; return max(dp), test all-negative input" },
    { t: "Lock held across the slow call", fix: "4.2 s vs 1.05 s; lock only the update, take locks in one global order" }
  ],
  example: {
    title: "Worked example: the same recursion, cached",
    note: "Orders of 1, 2, 4 and 6 run shots that add to exactly n runs",
    cols: ["n runs", "Naive calls", "Naive time", "Memo calls", "Memo time"],
    rows: [
      ["10", { v: "432", s: "mid" }, "164 µs", { v: "11", s: "good" }, "8 µs"],
      ["20", { v: "144,710", s: "mid" }, "38.1 ms", { v: "21", s: "good" }, "18 µs"],
      ["25", { v: "2,648,435", s: "bad" }, "724.8 ms", { v: "26", s: "good" }, "38 µs"],
      ["30", { v: "48,471,089", s: "bad" }, { v: "13.56 s", s: "bad" }, { v: "31", s: "good" }, { v: "40 µs", s: "hi" }]
    ],
    foot: "One line, a cache, turned exponential into n + 1 calls. Solving n = 20, the plain version computed ways(2) 19,946 times.", l: 2
  },
  formula: {
    title: "0/1 knapsack: take or skip",
    f: "T[i][c] = max(T[i−1][c], T[i−1][c − cost] + pts)",
    parts: [ ["T[i][c]", "best points using the first i players, budget c"], ["T[i−1][c]", "skip player i: copy the cell above"], ["c − cost", "take player i: pay their cost, add their points"] ],
    worked: "T[3][10] = max(skip Chris: 30, take: T[2][5] + 24) = 48, Bilal + Chris", l: 5
  },
  code: {
    title: "Knapsack in one array", lang: "python",
    src: "def knap01(items, cap):           # each item at most once\n    dp = [0] * (cap + 1)\n    for w, v in items:\n        for c in range(cap, w - 1, -1):    # budgets DOWN\n            dp[c] = max(dp[c], dp[c - w] + v)\n    return dp[cap]\n\n# unbounded: loop budgets UP, range(w, cap + 1)", l: 5
  },
  tips: [
    { t: "Backtracking: choose, explore, unchoose; sort so you can break early", l: 1 },
    { t: "LIS: tails list plus bisect_left, O(n log n); 13.0 ms at 100,000", l: 6 },
    { t: "Update hold, sold, rest together with tuple assignment", l: 3 },
    { t: "Practical round: take time as a parameter, not time.time()", l: 12 },
    { t: "Every greedy rule gets a stress test against brute force", l: 7 }
  ],
  nums: [
    { v: "2,057", t: "pruned N-Queens calls at n = 8; brute force checked 16,777,216 boards", l: 1 },
    { v: "48", t: "knapsack DP points on the 10-credit budget; ratio greedy got 40", l: 5 },
    { v: "24", t: "amounts from 1 to 100 where greedy with coins 1, 3, 4 is wrong", l: 7 },
    { v: "10⁹ + 7", t: "prime modulus; reduce after every multiply", l: 9 },
    { v: "378 of 400", t: "transfers timed out when locks were taken in opposite orders", l: 13 }
  ],
  toolsTitle: "Patterns to know",
  tools: [
    { t: "Search", items: ["backtracking", "pruning", "XOR and bitmasks"], l: 1 },
    { t: "DP", items: ["functools.cache", "tabulation", "rolling variables", "1-D and 2-D DP", "interval DP"], l: 2 },
    { t: "Classic families", items: ["knapsack", "patience sorting", "exchange argument"], l: 5 },
    { t: "Execution", items: ["stress testing", "pytest", "threading.Lock", "asyncio.Semaphore"], l: 10 }
  ],
  say: [
    "Let dp[i] be the best sum of a subarray ending at i: dp[i] = max(x, dp[i−1] + x), answer max over all i. One step back, so O(n) time and O(1) space.",
    "Before trusting a greedy I want a proof or a counterexample. Coins 1, 3, 4 break largest-first at 6: greedy gives three coins, 3 + 3 gives two. Subproblems repeat, so I use a DP over the amount."
  ],
  mantra: "Repeats mean cache it. Greedy means prove it."
};
window.SHEETS["core-4"] = {
  title: "System design", accent: "fundamentals",
  tag: "Do the arithmetic, then add each box for the number it fixes",
  bubbles: ["I draw a cache, a queue and shards... and can't say why.", "Every box needs a number: QPS, bytes, latency or failures."],
  whatTitle: "What is it?",
  what: {
    d: "The building blocks every design reuses: network, load balancer, cache, SQL and NoSQL, replicas, shards, queues, rate limits, retries, SLOs. Each one fixes a specific, measurable limit.",
    eq: [ { i: "🧮", t: "Estimate" }, { i: "🧱", t: "Blocks" }, { i: "⚖️", t: "Trade-offs" } ],
    res: { i: "🏗️", t: "Defended design" },
    foot: "Assumptions first, then QPS, bandwidth, storage, ending in a decision.", l: 1
  },
  why: { title: "Why the numbers matter", items: [
    { t: "One index: same 49 rows in 0.069 ms instead of 55.8 ms", l: 5 },
    { t: "hash mod N moved 79.9% of keys adding one shard; a ring ~20.3%", l: 8 },
    { t: "Single-flight turned a 200-query cache stampede into 1 query", l: 4 },
    { t: "Ten 99.9% services in a row: 99.004%, 430.1 bad minutes a month", l: 13 },
    { t: "50 ms of clock skew let last-write-wins drop 691 of 10,000 writes", l: 9 }
  ] },
  vs: { title: "Which store for which job", cols: ["Store", "Examples", "Best for", "Note"], rows: [
    { c: ["🗃️ SQL (B-tree)", "SQLite, Postgres", "Any query, transactions, ranges", "No index = SCAN every row"], l: 5 },
    { c: ["🔑 Key-value", "Redis, etcd", "Sessions, caches, live scores", "Value is opaque: get and put"], l: 6 },
    { c: ["📄 Document", "MongoDB, Postgres jsonb", "Entity read and written whole", "1 read instead of 4 joined tables"], l: 6 },
    { c: ["🧱 Wide-column", "Cassandra, Bigtable", "High write rates, time-ordered", "One table per query, keyed for it"], l: 6 }
  ] },
  when: {
    title: "Shard now?",
    yes: [ { t: "Writes outgrow one primary", l: 8 }, { t: "Data too big for one machine", l: 8 }, { t: "Backup / restore time too long", l: 8 } ],
    no: [ { t: "Reads are the problem: cache, replicas", l: 8 }, { t: "One hot key: a ring won't help", l: 8 } ],
    note: "Plan many logical shards on few machines from day one."
  },
  pipe: { title: "One request through the standard design", steps: [
    { i: "🌐", t: "Client + net", d: "New HTTPS: ~119 ms Mumbai to Singapore; reuse connections", l: 2, ph: "Edge" },
    { i: "🛰️", t: "CDN", d: "Same small object for everyone served at the edge", l: 1, ph: "Edge" },
    { i: "🔀", t: "Load balancer", d: "Least outstanding requests; active + passive health checks", l: 3, ph: "Edge" },
    { i: "🚦", t: "Stateless API", d: "Rate limit per key; timeouts and circuit breakers", l: 14, ph: "Compute" },
    { i: "⚡", t: "Cache", d: "Cache-aside with TTL, delete on write, single-flight", l: 4, ph: "Data" },
    { i: "🗄️", t: "Database", d: "Index first, replicas for reads, shard when writes outgrow", l: 5, ph: "Data" },
    { i: "📨", t: "Queue / log", d: "Slow work async; key by entity, idempotent consumers, outbox", l: 10, ph: "Async" }
  ] },
  traps: [
    { t: "Round robin with one slow server", fix: "Its queue never drains; balance on requests in flight" },
    { t: "Last-write-wins on wall-clock time", fix: "Use version vectors or hybrid logical clocks" },
    { t: "Reading your own write from a follower", fix: "10 ms later 72.06% still saw the old value; read the leader after a write" },
    { t: "Retries with no jitter after an outage", fix: "Full jitter: peak 108 attempts per slot instead of 1,000, nobody rejected" }
  ],
  example: {
    title: "Worked example: adding a 5th shard to 4",
    note: "100,000 user keys; how many moved, and how even is the load afterwards",
    cols: ["Method", "Keys moved", "Moved between old", "Busiest ÷ average"],
    rows: [
      ["hash mod N", { v: "79.9%", s: "bad" }, { v: "most of them", s: "bad" }, "1.0×"],
      ["ring, 1 vnode", { v: "21.2%", s: "good" }, { v: "0", s: "good" }, { v: "1.47×", s: "bad" }],
      ["ring, 10 vnodes", { v: "21.9%", s: "good" }, { v: "0", s: "good" }, { v: "1.21×", s: "mid" }],
      ["ring, 100 vnodes", { v: "20.3%", s: "good" }, { v: "0", s: "good" }, { v: "1.06×", s: "good" }]
    ],
    foot: "The minimum possible is 20%, the new shard's fair share. A ring balances keys, not traffic: one hot score key still put 42.4% of reads on one shard.", l: 8
  },
  formula: {
    title: "Little's law: requests in flight",
    f: "in flight = arrival rate × time in system",
    parts: [ ["arrival rate", "requests per second reaching the service"], ["time", "how long each request is held (latency)"], ["in flight", "sizes thread pools and DB connection pools"] ],
    worked: "50,000/s × 50 ms = 2,500 in flight; DB slows to 500 ms → 25,000, pools run out", l: 1
  },
  code: {
    title: "Idempotent charge", lang: "python",
    src: "def charge(order_id, amount, key):\n    row = db.execute(\"select charge_id from idem where key=?\",\n                     (key,)).fetchone()\n    if row: return row[0]          # replay: no second charge\n    with db:                       # charge + key: one transaction\n        cid = db.execute(\"insert into charges(order_id, amount) \"\n                    \"values (?,?)\", (order_id, amount)).lastrowid\n        db.execute(\"insert into idem values (?,?)\", (key, cid))\n    return cid", l: 12
  },
  tips: [
    { t: "Round a day to 10⁵ seconds; end every estimate in a decision", l: 1 },
    { t: "Kafka orders only within a partition: key by match id", l: 10 },
    { t: "Hot key? Cache it in each pod and at the CDN, or split it into copies", l: 8 },
    { t: "Page on burn rate: 14.4 empties a 30-day budget in 50.0 hours", l: 14 },
    { t: "Very high append rates: LSM-tree store; transactions and ranges: B-tree", l: 17 }
  ],
  nums: [
    { v: "86,400", t: "seconds in a day; round to 10⁵", l: 1 },
    { v: "809×", t: "faster with one index: SCAN 55.8 ms vs SEARCH 0.069 ms", l: 5 },
    { v: "1,167 ms", t: "p99 replication lag; median was 21 ms", l: 7 },
    { v: "20 of 20", t: "boundary requests a fixed window let through at 10 per second", l: 11 },
    { v: "43.2", t: "minutes of full outage allowed per 30 days at a 99.9% SLO", l: 14 },
    { v: "32.0×", t: "B-tree write amplification in the toy run; LSM-tree 3.19×", l: 17 }
  ],
  tools: [
    { t: "Traffic", items: ["Load-balancing", "Token bucket", "Circuit breakers", "SSE", "WebSockets"], l: 3 },
    { t: "Data", items: ["Cache-aside", "B-tree indexes", "Isolation levels", "LSM-trees", "Bloom filters"], l: 5 },
    { t: "Distribution", items: ["Consistent hashing", "Quorums", "Raft leader election", "CRDTs"], l: 8 },
    { t: "Async + safety", items: ["Kafka", "Outbox", "Idempotency keys", "Sagas", "Temporal"], l: 10 }
  ],
  say: [
    "5,000,000 fans refreshing every 5 seconds is 1,000,000 requests a second of the same tiny JSON, so it goes through a CDN; if 95% hit, our servers see 50,000 a second.",
    "Kafka orders messages only within a partition, so I key by match id. Delivery is at least once, so handlers deduplicate by event id, and I publish through an outbox."
  ],
  mantra: "No number, no box."
};
window.SHEETS["core-5"] = {
  title: "Design round", accent: "45 minutes",
  tag: "Scope, size, simple design, one deep dive, then what breaks",
  bubbles: ["I knew every block, but ran out of time before the hard part.", "Every phase ends in a decision. A third of the round is the deep dive."],
  whatTitle: "What is scored?",
  what: {
    d: "A design interview is scored on process: scope it, size it, draw the boring correct version, go deep on the part that is actually hard with numbers, and say what breaks.",
    eq: [ { i: "🎯", t: "Scope" }, { i: "🧮", t: "Size" }, { i: "🔬", t: "Deep dive" } ],
    res: { i: "🏆", t: "Senior signal" },
    foot: "Senior signals are behaviours: drive, quantify, choose, raise failures.", l: 1
  },
  why: { title: "Why a fixed plan?", items: [
    { t: "The deep dive gets a third of the round; without a plan it gets none", l: 1 },
    { t: "Offset pagination at row 400,000: 7.253 ms vs 0.014 ms by cursor", l: 2 },
    { t: "At 95% busy, p99 passed a second with the same work per request", l: 3 },
    { t: "Five 99.9% services in a row succeed only 99.50% of the time", l: 4 },
    { t: "Sinks candidates: Kafka and microservices for 116 writes per second", l: 1 }
  ] },
  vs: { title: "Mid vs senior vs staff", cols: ["Dimension", "Mid-level", "Senior", "Staff"], rows: [
    { c: ["🎯 Scoping", "Answers when asked", "Drives requirements, cuts scope", "Reframes around the business"], l: 4 },
    { c: ["🧮 Estimates", "Computes when asked", "Uses them to justify each choice", "Spots the one number that matters"], l: 4 },
    { c: ["🔬 Depth", "Deep when prompted", "Picks the hard part, unprompted", "Deep in several areas"], l: 4 },
    { c: ["⚖️ Trade-offs", "Names some", "Quantifies, chooses, mitigates", "Adds cost, team, migration path"], l: 4 }
  ] },
  when: {
    title: "Add a box when",
    yes: [ { t: "Reads 100× writes: cache, replicas", l: 2 }, { t: "Writes outgrow one node: shard by key", l: 2 }, { t: "Slow work in a request: queue + workers", l: 2 }, { t: "Pods × pool over max_connections: pooler", l: 3 } ],
    no: [ { t: "116 writes/s: no Kafka, no microservices", l: 1 }, { t: "Shard on match_id: one final, one shard", l: 3 } ],
    note: "Say the problem first: \"reads are 100 times writes, so a cache\"."
  },
  pipe: { title: "The 45-minute plan, URL shortener", steps: [
    { i: "🎯", t: "Scope 0–5", d: "Features, qualities (redirect p99 under 50 ms), what to skip", l: 1, ph: "Frame" },
    { i: "🧮", t: "Size 5–9", d: "116 writes/s, 11,574 redirects/s at peak, 9.0 TB in 5 years", l: 1, ph: "Frame" },
    { i: "🔌", t: "API + data 9–15", d: "POST /v1/links, GET /{code} → 302; links(code PK, …)", l: 1, ph: "Frame" },
    { i: "🗺️", t: "Design 15–23", d: "CDN → redirect service → Redis → key-value store", l: 1, ph: "Build" },
    { i: "🔬", t: "Deep dive 23–38", d: "7 random base62 chars, insert only if absent, one retry", l: 1, ph: "Build" },
    { i: "💥", t: "Failures 38–45", d: "Redis down, 10× load, phishing link; 30-second summary", l: 1, ph: "Defend" }
  ] },
  traps: [
    { t: "Offset pagination on a growing table", fix: "Use a cursor: same cost every page, 0 repeated rows instead of 3" },
    { t: "\"CAP: pick two of three\"", fix: "Splits are not optional; choose consistency or availability during one" },
    { t: "\"It depends\" without deciding", fix: "Name the options, choose, quantify the cost, say what changes your mind" },
    { t: "Defending the old design when redirected", fix: "Acknowledge, redo the affected estimate line, adapt" }
  ],
  example: {
    title: "Worked example: one server getting busier",
    note: "10 ms of work per request, 200,000 requests at each load; the work never changes",
    cols: ["Busy", "Median", "p99, 1 worker", "p99, 4 workers"],
    rows: [
      ["50%", { v: "13.9 ms", s: "good" }, { v: "91.8 ms", s: "good" }, { v: "47.5 ms", s: "good" }],
      ["70%", { v: "23.0 ms", s: "good" }, { v: "151.7 ms", s: "mid" }, { v: "55.1 ms", s: "good" }],
      ["90%", { v: "67.8 ms", s: "mid" }, { v: "485.7 ms", s: "bad" }, { v: "127.0 ms", s: "mid" }],
      ["95%", { v: "135.7 ms", s: "bad" }, { v: "1,193.8 ms", s: "bad" }, { v: "304.0 ms", s: "mid" }]
    ],
    foot: "Waiting grows like utilisation ÷ (1 − utilisation): 1 at 50%, 9 at 90%, 19 at 95%. Plans target 60–70% at peak; pooling beats splitting.", l: 3
  },
  formula: {
    title: "Will a random code collide?",
    f: "P(next insert collides) = n ÷ N",
    parts: [ ["n", "rows already stored"], ["N", "codes available: 62⁷ for 7 base62 characters"], ["n² ÷ 2N", "birthday estimate of total collisions so far"] ],
    worked: "6,000,000,000 ÷ 3,521,614,606,208 = 0.17%: one retry is enough", l: 1
  },
  code: {
    title: "Base62 encode", lang: "python",
    src: "# ALPHABET: 0-9, a-z, A-Z (62 symbols)\ndef encode(n):\n    if n == 0:\n        return ALPHABET[0]\n    out = []\n    while n:\n        n, r = divmod(n, 62)\n        out.append(ALPHABET[r])\n    return \"\".join(reversed(out))", l: 1
  },
  tips: [
    { t: "Data model in four moves: entities, access patterns with rates, keys, store", l: 2 },
    { t: "Idempotency key on retried creates: 1 link instead of 2", l: 2 },
    { t: "Minute 25 and no deep dive yet? One sentence for the rest, then go deep", l: 1 },
    { t: "Size it in money: name the biggest line first; egress often dwarfs storage", l: 1 },
    { t: "Diagram: left to right, solid = user waits, dashed = async, 8–14 boxes", l: 4 }
  ],
  nums: [
    { v: "11,574", t: "peak redirects per second in the URL-shortener estimate", l: 1 },
    { v: "×525", t: "offset vs cursor page time at row 400,000 (7.253 vs 0.014 ms)", l: 2 },
    { v: "2.4×", t: "slower inserts with random UUIDv4 keys than time-ordered ones", l: 2 },
    { v: "13,333", t: "team-edit writes per second at toss time; one primary ~5,000", l: 3 },
    { v: "1,200", t: "connections from 60 pods × 20; Postgres default limit is 100", l: 3 },
    { v: "49,718", t: "inbox writes from one post by the biggest account (fan-out)", l: 4 }
  ],
  toolsTitle: "Moves to know",
  tools: [
    { t: "Run the round", items: ["Interview time plan", "Line-by-line estimation", "Cost at list prices", "Base62 IDs"], l: 1 },
    { t: "Model + API", items: ["Access patterns → keys", "Cursor pagination", "Idempotency keys", "Count-min sketch"], l: 2 },
    { t: "Scale", items: ["PgBouncer", "Read replicas", "Sharding by a key", "Fan-out on write"], l: 3 },
    { t: "Say it", items: ["Trade-off sentences", "CAP / PACELC", "Read-your-writes", "p50 / p99"], l: 4 }
  ],
  say: [
    "My plan: five minutes on requirements and scale, a quick API and schema, a simple end-to-end design, then most of the time on the hard part, then failure modes. Does that work?",
    "I choose fan-out on write because reads outnumber posts ten to one. The cost is the biggest account, 49,718 inbox writes a post; I cap that by pulling big authors at read time; if posting outgrew reading, I'd lower the threshold."
  ],
  mantra: "Decide, quantify, then say what would change your mind."
};
window.SHEETS["stage-1"] = {
  title: "The FDE", accent: "engagement",
  tag: "Find the real workflow, measure it, ship a slice, prove it",
  bubbles: ["They asked for an AI bot. The biggest category was \"where is my refund?\"", "Same metric, same method, before and after. Or it didn't happen."],
  whatTitle: "What is an FDE?",
  what: {
    d: "An engineer stationed inside one customer's world (data, systems, people, rules) who builds what solves their actual problem, proves it with numbers and feeds lessons back to product.",
    eq: [ { i: "🎤", t: "Real problem" }, { i: "🛠️", t: "Thin slice" }, { i: "📏", t: "Same metric" } ],
    res: { i: "📈", t: "Proven outcome" },
    foot: "Loop: discover → scope → build → deploy → prove → feed back.", l: 1
  },
  why: { title: "Why the role exists", items: [
    { t: "A model that works in a demo does nothing until it meets their data", l: 1 },
    { t: "Customers ask for a solution (\"a bot\"), not for the real workflow", l: 3 },
    { t: "Estimates miss the slow cases: 12.5 h guessed, 29.7 h measured", l: 4 },
    { t: "Gatekeepers you don't control can stop a launch", l: 7 },
    { t: "What one customer needs, the next three often need too: feed it back", l: 1 }
  ] },
  vs: { title: "FDE vs the look-alike jobs", cols: ["Role", "Main output", "Prod code?", "Judged by"], rows: [
    { c: ["🧑‍💻 Product SWE", "Features for all customers", "Yes, most of the day", "Shipped features, reliability"], l: 1 },
    { c: ["🤝 Solutions eng.", "Demos and answers during a sale", "Demo code", "Deals won"], l: 1 },
    { c: ["📋 Consultant", "Advice and process change", "Rarely", "Client happiness, billed time"], l: 1 },
    { c: ["🚀 FDE", "Working solution in their env", "Yes, production quality", "Customer outcome and adoption"], l: 1 }
  ] },
  when: {
    title: "A customer worth serving",
    yes: [ { t: "Real pain (\"we're drowning\")", l: 2 }, { t: "Frequent: dozens a day", l: 2 }, { t: "A named owner who asked", l: 2 }, { t: "Data you can access and measure", l: 2 } ],
    no: [ { t: "Leadership idea, nobody named", l: 2 }, { t: "No single owner for the work", l: 2 }, { t: "No way to measure a before", l: 2 } ],
    note: "Score every candidate 1 to 5 on the same five criteria."
  },
  pipe: { title: "One engagement, ask to case study", steps: [
    { i: "🎯", t: "Pick customer", d: "Score teams on pain, frequency, owner, data, measurability", l: 2, ph: "Discover" },
    { i: "🎤", t: "Discovery", d: "\"Walk me through the last one\"; watch the work; note estimates", l: 3, ph: "Discover" },
    { i: "⏱️", t: "Baseline", d: "Map steps; measure median and p90 from real logs", l: 4, ph: "Discover" },
    { i: "🧹", t: "Data check", d: "Profile the export: dupes, bad tags, time zones, card numbers", l: 5, ph: "Discover" },
    { i: "📝", t: "Brief + pilot", d: "Target, guardrail, non-goals, go/no-go rule; signed", l: 6, ph: "Scope" },
    { i: "🤝", t: "Stakeholders", d: "Power/interest grid; gatekeeper asks go out on day one", l: 7, ph: "Build and deploy" },
    { i: "⚖️", t: "Decide", d: "Measure options on their data: time to value, approvals", l: 8, ph: "Build and deploy" },
    { i: "🚀", t: "Ship + prove", d: "Real users, same cleaning code before and after, case study", l: 10, ph: "Prove" }
  ] },
  traps: [
    { t: "Building exactly what was asked", fix: "Find the workflow and the number behind the ask before designing" },
    { t: "Leading questions (\"so the bot would...?\")", fix: "Ask for their account of a specific past case, not agreement" },
    { t: "Trusting the team's time estimate", fix: "Write it as a hypothesis; measure from logs and a stopwatch" },
    { t: "Sponsor wants what the brief ruled out", fix: "Don't argue in the thread; return next day with options and numbers" }
  ],
  example: {
    title: "Worked example: refund inbox before vs after",
    note: "Same export format, same cleaning code, same labels. Pilot result, 18 Nov.",
    cols: ["Measure", "Before (Sep)", "Pilot", "Target", "Met?"],
    rows: [
      ["Median hands-on min", "8.1", { v: "3.2", s: "good" }, "≤ 4.0", { v: "Yes", s: "good" }],
      ["Median wait, first reply", "16.9 h", { v: "11.5 h", s: "mid" }, "≤ 8 h", { v: "No", s: "bad" }],
      ["Wrong answers (audit)", "2 of 100", "3 of 100", "Not clearly worse", { v: "Yes", s: "good" }],
      ["Helper opened, week 2", "n/a", { v: "91%", s: "good" }, "≥ 80%", { v: "Yes", s: "good" }]
    ],
    foot: "Go by the rule written on 30 Sep. The missed wait target is reported, not hidden: capacity, not handling time, was the limit.", l: 10
  },
  formula: {
    title: "Size the prize (then measure it)",
    f: "hours/week = emails/week × minutes each ÷ 60",
    parts: [ ["emails/week", "volume, from the owner's estimate or the export"], ["minutes each", "hands-on time per email"], ["÷ 60", "minutes to agent-hours"] ],
    worked: "Meera's guess: 150 × 5 = 750 minutes, about 12.5 agent-hours a week", l: 2
  },
  code: {
    title: "Baseline from the export", lang: "python",
    src: "raw, convs = load_period(\"baseline\")   # dupes out, labels on\nwork = [c for c in convs if not c[\"idle\"]]  # idle tabs out\nht = np.array([c[\"handle\"] for c in work])\nmedian, p90 = np.median(ht), np.percentile(ht, 90)\nref = [c[\"handle\"] for c in work if c[\"category\"] in REFUND]\nhours_per_week = sum(ref) / 60 / 2      # export covers 2 weeks", l: 4
  },
  tips: [
    { t: "Ask \"when did an answer last go wrong?\" to find a real error with a cost", l: 3 },
    { t: "Pick a guardrail: a number that must not get worse while you improve speed", l: 6 },
    { t: "Write non-goals (\"no automatic refunds\"); they settle later arguments", l: 6 },
    { t: "Compare each pilot group with itself: helper pair vs no-helper pair, same week", l: 10 },
    { t: "Hand over: named owner, one-page runbook, alerts, the labelled test set", l: 10 }
  ],
  nums: [
    { v: "29.7 h", t: "measured agent-hours a week, vs the team's estimate of 12.5", l: 4 },
    { v: "37%", t: "share of emails that were \"where is my refund?\", the largest category", l: 4 },
    { v: "48%", t: "emails with a booking number in any form (35% in the standard form)", l: 5 },
    { v: "9", t: "second refunds full automation would have paid in September", l: 9 },
    { v: "8.1 → 3.2", t: "median hands-on minutes per refund email, before vs pilot week 2", l: 10 },
    { v: "91%", t: "eligible emails the helper was opened on in week 2 (target 80%)", l: 10 }
  ],
  toolsTitle: "Artefacts you'll write",
  tools: [
    { t: "Discover", items: ["discovery interviews", "stopwatch", "workflow map"], l: 3 },
    { t: "Measure", items: ["baseline metrics", "data-quality profile", "before/after measurement"], l: 4 },
    { t: "Agree", items: ["problem brief", "pilot scoping", "stakeholder grid", "RACI"], l: 6 },
    { t: "Decide + tell", items: ["decision doc", "options memo", "case study", "product exploration"], l: 8 }
  ],
  say: [
    "An FDE is an engineer measured by a customer's outcome. Support asked for a refund bot; discovery showed 37% of emails were \"where is my refund?\", so we shipped a helper that prepares and an agent approves.",
    "I measure the before from real logs: 29.7 agent-hours a week, not the 12.5 guessed. After the pilot, median hands-on time fell from 8.1 to 3.2 minutes, same cleaning code; we missed the wait target and said so."
  ],
  mantra: "Ask about the past, measure the before, ship thin, prove the after."
};
window.SHEETS["stage-2"] = {
  title: "Deploying", accent: "at the customer",
  tag: "Plug into their login, data, network and security review",
  bubbles: ["It passed every test on my laptop. Prod had their CA and a slower database.", "\"Works in dev\" means an environment differs. Diff it as data."],
  whatTitle: "What is the job?",
  what: {
    d: "Getting a working system live inside a customer's world: their single sign-on, their APIs and files, their network rules and their security review, then running it when things break.",
    eq: [ { i: "🔐", t: "Their login" }, { i: "🔌", t: "Their data" }, { i: "🏢", t: "Their rules" } ],
    res: { i: "✅", t: "Live and trusted" },
    foot: "Every link is proven with a test or a scan, not hope.", l: 8
  },
  why: { title: "Why it is hard", items: [
    { t: "IT wants staff on their own SSO, switched off in one place", l: 1 },
    { t: "Their API has rate limits; hammering it gets your key revoked", l: 4 },
    { t: "Prod differs from dev: private CA, slower data, proxies, clocks", l: 6 },
    { t: "Nothing goes live until the security questionnaire is answered", l: 9 },
    { t: "Many systems are 15 years old with no API at all", l: 14 }
  ] },
  vs: { title: "Where your software runs", cols: ["Model", "Runs in", "Updates", "You need"], rows: [
    { c: ["☁️ SaaS", "Your cloud", "You deploy", "SSO, data agreement"], l: 8 },
    { c: ["🏗️ Customer VPC", "Their cloud account", "You ship, they or you apply", "IAM role, cluster or Terraform"], l: 8 },
    { c: ["🏢 On-prem", "Their data centre", "Bundles or registry mirror", "Cluster, registry, DNS, certs"], l: 8 },
    { c: ["🔒 Air-gapped", "No internet at all", "Bundles on approved media", "All that, plus a transfer process"], l: 8 }
  ] },
  when: {
    title: "Retry this status?",
    yes: [ { t: "429: wait for Retry-After", l: 3 }, { t: "502: yes, with backoff", l: 3 }, { t: "503: after Retry-After (30 s)", l: 3 }, { t: "504: yes, carefully", l: 3 } ],
    no: [ { t: "400 / 422: fix the request", l: 3 }, { t: "401 / 403: get a token or the scope", l: 3 }, { t: "409: key reused with a new body", l: 3 } ],
    note: "4xx: the request is wrong (except 429). 5xx: the server side failed."
  },
  pipe: { title: "Getting a system live at a customer", steps: [
    { i: "🔐", t: "SSO login", d: "Code flow + PKCE; ID token says who logged in", l: 1, ph: "Identity" },
    { i: "👥", t: "SCIM", d: "IdP creates and deactivates users; active=false kills keys", l: 2, ph: "Identity" },
    { i: "🔌", t: "Connector", d: "Cursor pages, honour 429 + Retry-After, checkpoint each page", l: 4, ph: "Data in" },
    { i: "📨", t: "Webhooks", d: "Verify HMAC, dedupe event IDs; nightly reconciliation", l: 5, ph: "Data in" },
    { i: "📦", t: "Deploy", d: "VPC, on-prem or air-gap bundle; Helm values schema", l: 8, ph: "Go live" },
    { i: "🛡️", t: "Security review", d: "Questionnaire answered with evidence from scans", l: 9, ph: "Go live" },
    { i: "🚨", t: "Operate", d: "Rank by harm, mitigate first, update on schedule", l: 10, ph: "Go live" }
  ] },
  traps: [
    { t: "Retrying immediately on any error", fix: "Back off, honour Retry-After, retry only what can succeed" },
    { t: "Disabling TLS checks for their private CA", fix: "Mount their CA bundle; never turn off certificate verification" },
    { t: "Checkpoint \"updated after T\"", fix: "Rows written in second T are lost; overlap the window, upsert by id" },
    { t: "Loading a nightly file with no checks", fix: "Checksum, schema, row count, null rate; quarantine and alert" }
  ],
  example: {
    title: "Worked example: three connectors, one API",
    note: "1,050 members, 100 per page, at most 4 requests per second per key",
    cols: ["Connector", "Requests", "429s", "Result"],
    rows: [
      ["Naive loop", "4 pages, then page 5", "429 on page 5", { v: "400 members, crashed", s: "bad" }],
      ["\"Just retry\"", { v: "3,896 in 2.0 s", s: "bad" }, { v: "3,885", s: "bad" }, { v: "Finished by hammering", s: "mid" }],
      ["Cursor + Retry-After + checkpoint", { v: "13", s: "good" }, { v: "2", s: "good" }, { v: "All 1,050, resumed", s: "good" }]
    ],
    foot: "The proper connector was killed after page 6, resumed from its checkpoint and re-read nothing. The second one gets your API key revoked.", l: 4
  },
  formula: {
    title: "Polling vs webhooks, per day",
    f: "requests/day = pages per read × reads per day",
    parts: [ ["pages", "1,050 members ÷ 100 per page = 11"], ["reads/day", "every 5 min = 288"], ["webhooks", "one delivery per change, plus one nightly full read"] ],
    worked: "Poll: 11 × 288 = 3,168/day. Webhooks + recon: 500 + 11 = 511/day", l: 13
  },
  code: {
    title: "A connector that resumes", lang: "python",
    src: "while True:\n    q = \"&cursor=\" + cursor if cursor else \"\"\n    url = API + \"/v1/members?limit=100\" + q\n    body = get_with_rate_limit(url, key, log)  # sleeps on 429\n    for m in body[\"data\"]:\n        sink[m[\"id\"]] = m      # upsert by id: re-reads are harmless\n    cursor = body[\"next_cursor\"]\n    json.dump({\"cursor\": cursor}, open(checkpoint_file, \"w\"))\n    if cursor is None: break", l: 4
  },
  tips: [
    { t: "Server-to-server sync with no user: client credentials, not the code flow", l: 1 },
    { t: "Share one rate limiter per API key across all workers", l: 4 },
    { t: "Agree a JSON Schema with their team; run their real samples in week one", l: 11 },
    { t: "Run a demo preflight 30 minutes before; swap a failing panel for a fixture", l: 12 },
    { t: "No API? Integration module, then read-only view, then file export; RPA last", l: 14 }
  ],
  nums: [
    { v: "5 min", t: "webhook timestamp window; older deliveries are rejected as replays", l: 5 },
    { v: "2.4 s", t: "prod time per page, against a 2-second timeout copied from dev", l: 6 },
    { v: "14 of 63", t: "new members missed by the same-second checkpoint bug", l: 7 },
    { v: "4.9 MB", t: "air-gap bundle: one static Go binary on a scratch image", l: 8 },
    { v: "100–300", t: "questions in a typical security questionnaire", l: 9 },
    { v: "3 of 5", t: "customer sample records that failed the agreed JSON Schema", l: 11 }
  ],
  tools: [
    { t: "Identity", items: ["OAuth 2.0 + PKCE", "OpenID Connect", "SAML 2.0", "SCIM 2.0"], l: 1 },
    { t: "APIs + sync", items: ["cursor pagination", "429 + Retry-After", "webhooks + HMAC", "idempotency keys"], l: 4 },
    { t: "Deploy", items: ["Helm", "Terraform", "air-gap bundles", "SSE sidebar"], l: 8 },
    { t: "Engagement", items: ["decision docs", "HTTP status codes", "backoff with jitter", "MCP server"], l: 13 }
  ],
  say: [
    "My connectors use cursor pages, honour 429 with one limiter per key, upsert by id and checkpoint after each page. Webhooks give freshness; a nightly reconciliation gives correctness: 511 requests a day instead of 3,168.",
    "I turn \"sometimes\" into data: customer IDs, structured logs and a reconciliation. Members written in the same second as a checkpoint were lost, 14 of 63; an overlap with idempotent upserts fixed it."
  ],
  mantra: "Their login, their limits, their network: prove every link."
};
window.SHEETS["stage-3"] = {
  title: "Portfolio", accent: "FDE-grade",
  tag: "Three engagements: a user, a baseline, a proven result",
  bubbles: ["My README listed the tech stack. Nobody read past line three.", "No baseline, no result. \"24 correct\" means nothing alone."],
  whatTitle: "What is FDE-grade?",
  what: {
    d: "A project that reads like a customer engagement: a named user, a measured baseline, a measured result on the same frozen test, a way to run it, and an honest write-up.",
    eq: [ { i: "👤", t: "User" }, { i: "📏", t: "Baseline" }, { i: "📈", t: "Same test" } ],
    res: { i: "✅", t: "FDE-grade" },
    foot: "Five yes/no gates. README A passes 0 of 5.", l: 1
  },
  why: { title: "Engagements, not toys", items: [
    { t: "Reviewers spend seconds on a repo; the result has to lead", l: 8 },
    { t: "Without a baseline, 24 correct might be worse than keyword search", l: 1 },
    { t: "Five separate repos become five forgettable toys", l: 2 },
    { t: "Showing failures handled convinces more than a perfect run", l: 9 },
    { t: "AI-lab FDE job posts name an MCP server first among artefacts", l: 11 }
  ] },
  vs: { title: "Three engagements + a cut", cols: ["Engagement", "User", "Metric", "Key design"], rows: [
    { c: ["📚 E1 help assistant", "Fan-support team", "Correct on golden set", "Filters before search, citations"], l: 2 },
    { c: ["🚦 E2 LLM gateway", "Platform team", "Success when a provider hangs", "Breaker, quotas, redaction"], l: 2 },
    { c: ["💸 B3 cost cut", "Whoever pays the bill", "Cost per query, gate green", "One lever at a time"], l: 2 },
    { c: ["🎫 E3 refund agent", "Ticket office", "Wrong money movements: 0", "Model proposes, code decides"], l: 2 }
  ] },
  when: {
    title: "FDE-grade or not?",
    yes: [ { t: "A user, stated as fictional if it is", l: 1 }, { t: "Baseline of the obvious approach", l: 1 }, { t: "Same frozen test after your work", l: 1 }, { t: "Runs on a fresh machine: make demo", l: 1 } ],
    no: [ { t: "A feature list and a tech stack", l: 1 }, { t: "An invented pilot", l: 1 }, { t: "\"Future work: add a UI\"", l: 1 } ],
    note: "The user gate is the hardest one to pass with a side project."
  },
  pipe: { title: "One portfolio engagement, end to end", steps: [
    { i: "👤", t: "User + baseline", d: "Name who has the problem; score the obvious approach", l: 1, ph: "Plan" },
    { i: "📝", t: "One-page scope", d: "Target, in and out of scope, Done-when; measured or a target", l: 3, ph: "Plan" },
    { i: "🧱", t: "Build", d: "Gateway first, eval gate beside RAG, refund agent last", l: 2, ph: "Build" },
    { i: "🧪", t: "Eval gate in CI", d: "Golden set as pytest; a red build lists the failing ids", l: 7, ph: "Build" },
    { i: "📄", t: "Case study", d: "Outcome first with denominator, method second, details last", l: 8, ph: "Show" },
    { i: "🎬", t: "Demo video", d: "3 min: happy path, a refusal, a blocked regression, a failure", l: 9, ph: "Show" },
    { i: "📣", t: "Publish", d: "One finding per blog post or talk; contribute upstream", l: 10, ph: "Show" }
  ] },
  traps: [
    { t: "README that opens with the tech stack", fix: "Open with user, result with denominator, what is fictional; stack later" },
    { t: "Judging a cost cut by eye", fix: "Run the full golden set through the gate; hand-read changed answers" },
    { t: "Guards that check rules, not facts", fix: "Provenance: the amount must come from the record, not the model" },
    { t: "Demo shows only the happy path", fix: "Show a refusal, a blocked regression and a failure not yet fixed" }
  ],
  example: {
    title: "Worked example: cut cost, keep the score",
    note: "30 golden questions per run; illustrative $3 / $15 per million tokens; real token counts",
    cols: ["Configuration", "Cost / query", "Change", "Correct", "Gate"],
    rows: [
      ["Baseline: 3 chunks, v4", "$0.001102", "–", "24/30", { v: "passed", s: "good" }],
      ["1 chunk", "$0.000679", "−38%", { v: "22/30", s: "bad" }, { v: "failed", s: "bad" }],
      ["2 chunks", "$0.000891", "−19%", "24/30", { v: "failed", s: "bad" }],
      ["v5 + 2 chunks + abstain", "$0.000671", { v: "−39%", s: "good" }, "24/30", { v: "passed", s: "good" }],
      ["v5 + 1 chunk + abstain", "$0.000509", { v: "−54%", s: "hi" }, { v: "23/30", s: "mid" }, { v: "passed", s: "good" }]
    ],
    foot: "Fewer chunks alone answered questions they should refuse. Abstaining before the model and shorter answers fixed it.", l: 5
  },
  formula: {
    title: "Cost per query",
    f: "cost/query = (in × $3 + out × $15) ÷ 1M ÷ 30",
    parts: [ ["in, out", "input and output tokens over all 30 questions"], ["$3, $15", "illustrative prices per million tokens"], ["÷ 30", "spread over the questions in the run"] ],
    worked: "Baseline $0.001102 (73% input) → v5, 2 chunks: $0.000671, 39% cheaper", l: 5
  },
  code: {
    title: "The model proposes, code decides", lang: "python",
    src: "def validate(p, fan):\n    b = BOOKINGS.get(p[\"booking_id\"])\n    if b is None or b[\"fan\"] != fan:     # identity from the login\n        return \"reject\"\n    if b[\"status\"] not in (\"match postponed\", \"match cancelled\"):\n        return \"reject\"\n    if p[\"amount_inr\"] != b[\"paid_inr\"]: # provenance check\n        return \"reject\"\n    return \"auto\" if p[\"amount_inr\"] <= 1000 else \"human\"", l: 6
  },
  tips: [
    { t: "Write what \"same eval score\" means on day one; never switch after results", l: 5 },
    { t: "Key-phrase checks flatter cheap answers: hand-read every changed one", l: 5 },
    { t: "Build the fan's confirmation from the database, never from the model", l: 6 },
    { t: "Gateway routes, not model names: apps ask for chat; swap models behind it", l: 4 },
    { t: "MCP tools: identity from the token, per-tool scopes, tests with no model", l: 11 }
  ],
  nums: [
    { v: "19 → 24", t: "correct of 30 frozen questions, first prompt vs shipped v4", l: 1 },
    { v: "240 h", t: "five-month plan: about 20 weeks at 12 hours a week", l: 2 },
    { v: "80 ms", t: "fallback with the breaker open, vs 280 ms timeout-then-fallback", l: 4 },
    { v: "51%", t: "input tokens cut by sending 1 chunk not 3; the gate went red", l: 5 },
    { v: "₹3,600", t: "paid by a retry for an ₹1,800 booking before the idempotency key", l: 6 },
    { v: "18/18", t: "MCP server contract tests passed with no model", l: 11 }
  ],
  toolsTitle: "Pieces you'll build",
  tools: [
    { t: "Plan", items: ["engagement scope", "baselines and deltas", "Done-when bars", "repo layout"], l: 3 },
    { t: "Build", items: ["LLM gateway in Go", "circuit breaker", "RAG with filters", "propose/commit"], l: 4 },
    { t: "Prove", items: ["eval gate in CI", "pytest", "cost per query", "idempotency keys"], l: 7 },
    { t: "Show", items: ["case studies", "demo scripts", "technical blogging", "MCP server"], l: 8 }
  ],
  say: [
    "I froze 30 questions before tuning and measured the obvious approach first: the first prompt scored 19 of 30, the shipped one 24, same retrieval and model, with the failing questions listed.",
    "Sending one chunk instead of three cut input tokens 51% and the eval gate went red on refusals. Changing one lever at a time, I reached 39% cheaper per query at the same 24 of 30."
  ],
  mantra: "User, baseline, result, runnable, written up. Otherwise it's a toy."
};
window.SHEETS["stage-4"] = {
  title: "The FDE", accent: "interview loop",
  tag: "Know what each round tests; bring the right artefact",
  bubbles: ["I said \"95% accuracy\". They asked how I'd know. I had nothing.", "Every claim gets a number. Every number gets its denominator."],
  whatTitle: "What is the loop?",
  what: {
    d: "Every interview before an offer: coding, project deep dive, system design, customer scenario, hiring manager. Each round tests one thing; prep is matching it to the right artefact.",
    eq: [ { i: "🗺️", t: "Prep map" }, { i: "📦", t: "Artefact" }, { i: "🔢", t: "Real numbers" } ],
    res: { i: "🤝", t: "Offer" },
    foot: "Write a one-page prep map the evening the recruiter emails.", l: 1
  },
  why: { title: "Why it trips people up", items: [
    { t: "A ten-line coding prompt hides three traps in the data file", l: 2 },
    { t: "Deep dives check you built it: every decision, every number", l: 3 },
    { t: "Eval design scores measurement thinking, not tool names", l: 4 },
    { t: "Customer rounds score listening and honesty, not defending", l: 9 },
    { t: "The hiring manager asks: effective on my team within six months?", l: 7 }
  ] },
  vs: { title: "Weak vs strong answers", cols: ["Question", "Weak", "Strong"], rows: [
    { c: ["🤔 Why not an LLM?", "LLMs hallucinate; rules cheaper", "OCCR: rules 452/500, model 52/100"], l: 5 },
    { c: ["📏 Good enough?", "LLM judge, 95% target, A/B test", "Define good with them; test scorer"], l: 4 },
    { c: ["📄 Resume bullet", "Worked on an AI chatbot using RAG", "Correct answers 19 to 24 of 30"], l: 11 },
    { c: ["😠 Angry customer", "\"Actually…\", \"the model…\"", "Acknowledge, a time, options"], l: 9 }
  ] },
  when: {
    title: "Strong answers always",
    yes: [ { t: "Start from the user, not the stack", l: 3 }, { t: "Look at the data before coding", l: 2 }, { t: "Volunteer the full extent of a defect", l: 9 }, { t: "End on one small, measurable first step", l: 10 } ],
    no: [ { t: "Name tools and a target as eval design", l: 4 }, { t: "Present a course project as a job", l: 11 }, { t: "Run over 25 minutes: plan for 23", l: 6 } ],
    note: "Course projects go under Projects, labelled as projects."
  },
  pipe: { title: "The FDE loop, application to day 90", steps: [
    { i: "📄", t: "Resume", d: "What you did, for whom, measured result, how it was measured", l: 11, ph: "Get in" },
    { i: "⌨️", t: "Coding", d: "Clarify, plan as comments, simplest version, tests, extend", l: 2, ph: "Technical" },
    { i: "🔍", t: "Deep dive", d: "5-minute walkthrough, then the \"why?\" ladder", l: 3, ph: "Technical" },
    { i: "🏗️", t: "System design", d: "Ask what a wrong answer costs; save time for evals", l: 4, ph: "Technical" },
    { i: "🎭", t: "Customer round", d: "Listen, acknowledge, commit to a time, give options", l: 9, ph: "People" },
    { i: "👔", t: "Hiring manager", d: "90-second background, two measured highlights, why here", l: 7, ph: "People" },
    { i: "🗓️", t: "Offer + 30-60-90", d: "Learn and ship small, own a workstream, own an outcome", l: 12, ph: "Close" }
  ] },
  traps: [
    { t: "Coding before looking at the data", fix: "Print rows, count pairs; confirm the cleaning rule aloud first" },
    { t: "Generic trade-off pros and cons", fix: "OCCR: options, criteria, choice with evidence, what would reverse it" },
    { t: "Hesitating on your own numbers", fix: "Know every number and its denominator; say what was measured how" },
    { t: "Case round: jumping to the AI idea", fix: "Clarify the goal and metric; score ideas; the best may have no AI" }
  ],
  example: {
    title: "Worked example: score ideas, pick one",
    note: "Case: \"use AI to improve the matchday experience\". 30 minutes; goal is fewer complaints.",
    cols: ["Idea", "Impact", "Data", "Mistake risk", "Time to pilot"],
    rows: [
      [{ v: "(a) Agent helper", s: "good" }, "High: complaints came from slow replies", "Helpdesk export, bookings", { v: "Low: an agent approves", s: "good" }, { v: "2–4 weeks", s: "good" }],
      ["(b) Fan chatbot", "Medium", "The club's 10 public documents", { v: "Medium: wrong answers reach fans", s: "mid" }, { v: "4–6 weeks + data review", s: "mid" }],
      ["(c) Travel alerts", "Low for this goal", "Needs transport feeds", "Low", { v: "Months", s: "bad" }],
      ["(e) Auto refunds", "High", "Bookings, payments", { v: "High: money moves", s: "bad" }, { v: "Blocked by finance policy", s: "bad" }]
    ],
    foot: "No column asks how impressive the AI is. Pick (a), define the first version, then a metric and a guardrail.", l: 10
  },
  formula: {
    title: "Decompose the number first",
    f: "response = answer + processing + turnout + travel",
    parts: [ ["segments", "each step has a different owner"], ["p90", "the goal is the slow 10% of calls"], ["tail excess", "extra seconds a segment adds in the slowest calls"] ],
    worked: "Tail excess: processing +124 s, travel +91, turnout +6, answer +3", l: 10
  },
  code: {
    title: "Coding trap 1: duplicate rows", lang: "python",
    src: "def unique_conversations(rows):\n    seen, out = set(), []\n    for r in rows:\n        key = (r[\"from\"].strip().lower(), r[\"body\"].strip())\n        if key in seen:\n            continue          # the fan sent the same message twice\n        seen.add(key)\n        out.append(r)\n    return out", l: 2
  },
  tips: [
    { t: "Make each slide title its conclusion: \"Half the hands-on time, measured\"", l: 6 },
    { t: "STAR: spend most of the time on the Action; end with a one-line Learning", l: 8 },
    { t: "Answer \"background\" in 90 seconds: present, two highlights, learned, why here", l: 7 },
    { t: "Eval design: score retrieval and answers apart; validate the scorer", l: 4 },
    { t: "Salary asked early? Ask for the budgeted range for the level", l: 12 }
  ],
  nums: [
    { v: "517 → 500", t: "export rows vs real conversations in the practical round", l: 2 },
    { v: "0.890", t: "cosine of the superseded policy, outranking the current one at 0.884", l: 3 },
    { v: "29 of 30", t: "key-fact checker agreement with hand labels; exact match scored 4", l: 4 },
    { v: "90%", t: "score on this set of a bot that never refuses", l: 4 },
    { v: "60 s", t: "target length of an OCCR trade-off answer", l: 5 },
    { v: "220", t: "spoken words in a 90-second background answer", l: 7 }
  ],
  toolsTitle: "Prep kit",
  tools: [
    { t: "Before the loop", items: ["loop prep map", "impact bullets", "offer research"], l: 1 },
    { t: "Technical rounds", items: ["practical coding routine", "probe ladder", "eval plan", "OCCR trade-off answers"], l: 2 },
    { t: "Stories", items: ["STAR story bank", "10-slide project deck", "customer role-play"], l: 8 },
    { t: "Cases + after", items: ["case structure", "take-home README", "30-60-90 day plan"], l: 10 }
  ],
  say: [
    "Before I pick components: what does a wrong answer cost here? If it moves money, the system prepares and a person approves. Then I'd spend the last part on how we'd measure it, starting from a golden set.",
    "I considered rules, a hosted model and a small local model; rules read 452 of 500 emails right and the small model 52 of 100, so rules for v1, behind one function, revisited after the data review."
  ],
  mantra: "Right round, right artefact, real number with its denominator."
};
