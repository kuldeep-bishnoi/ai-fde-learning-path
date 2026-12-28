window.MODULES = window.MODULES || [];
window.MODULES.push({
  id: "core-5",
  track: "core",
  num: "Core · 5",
  title: "Classic system design problems",
  time: "4–5 weeks",
  lede: `How to run a 45–60 minute design round, how to model data and APIs, how a system grows from one server to 10 million users, and how to talk and draw like a senior. Then <b>19 classic designs</b>, each with line-by-line estimates, an API, a data model, a diagram carrying those numbers, and a small piece that was actually run.`,
  tools: ["Interview time plan", "Line-by-line estimation", "Access patterns → keys", "Cursor pagination", "Idempotency keys", "Base62 IDs", "Conditional UPDATE / optimistic locking", "Fan-out on write vs read", "Sorted sets", "Trie with top-k", "Geohash cells", "Bloom filters", "Count-min sketch + top-K heap", "Content-defined chunking", "Cost at list prices", "Quorums + hinted handoff", "Merkle-tree anti-entropy", "OT and CRDTs", "Trade-off sentences"],
  why: `<p>Core 4 taught the building blocks one at a time: caches, queues, replication, sharding, rate limiting. A classic design round gives you none of that structure. You get one vague sentence, such as "design a URL shortener", and 45 minutes. What is scored is whether you can turn that sentence into a sized, working design, choose the hard part yourself, and say what breaks.</p>
<p>Senior AI engineer and AI platform loops still include this round, and the AI design round is graded the same way. A RAG service has the same estimates, the same idempotent APIs, the same hot keys and the same "what if the cache dies?" questions as a URL shortener. Being fluent here frees your attention for the AI-specific parts.</p>
<p>The four lessons teach the method on one fully worked example each. The 19 questions then apply it. Each answer's key mechanism was run as a small Python program, so when you say "a check-then-write booking flow double-sells seats", you can add how many seats it double-sold in the test, and why the fix makes that number zero.</p>`,
  lessons: [
    {
      t: "Running a 45–60 minute design interview",
      zero: `<p>Core 4 ended with the last building block, security. This module puts the blocks together against a clock. Here is a complete 45-minute answer to the classic warm-up, "Design a URL shortener", as it ends up on the whiteboard. The numbers come from line-by-line arithmetic (the full table is in the next section) and from a key-generation test that was actually run.</p>
<div class="tbl"><table><thead><tr><th>Minutes</th><th>Phase</th><th>What goes on the board</th></tr></thead><tbody>
<tr><td>0–5</td><td>Scope</td><td>Create a short link; redirect; optional expiry; click stats. Redirect p99 under 50 ms. A code must never point to the wrong page.</td></tr>
<tr><td>5–9</td><td>Size</td><td>100,000,000 new links a month → 38.6 writes/s, 116 at peak. 100 reads per write → <b>11,574 redirects/s</b> at peak. 9.0 TB after 5 years with 3 copies.</td></tr>
<tr><td>9–15</td><td>API + data</td><td><code>POST /v1/links</code> → 201 with the code. <code>GET /{code}</code> → 302. Table <code>links(code PK, long_url, owner_id, expires_at)</code>.</td></tr>
<tr><td>15–23</td><td>Design</td><td>CDN → redirect service → Redis (50.0 GB hot set) → key-value store. Clicks go to a log, never into the redirect path.</td></tr>
<tr><td>23–38</td><td>Deep dive</td><td>7 random base62 characters give 3,521,614,606,208 codes. Insert only if absent. With 6,000,000,000 links stored, a new code collides <b>0.17%</b> of the time: one retry.</td></tr>
<tr><td>38–45</td><td>Failures</td><td>Redis down: the store serves the misses. A phishing link: disable flag plus cache purge, dead within a minute.</td></tr>
</tbody></table></div>
<p>Two things to notice. Every phase ends in a <b>decision</b>, not a list of facts. And the biggest block of time, a third of the round, goes to one hard part chosen by the candidate.</p>
<div class="callout key">A design interview is scored on process: scope it, size it, design the simple version, then go deep on the part that is actually hard, and say what breaks. A fixed time plan is what makes that possible in 45 minutes.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 452" role="img" aria-label="Step-by-step 45-minute design round for a URL shortener, phase by phase, then the 60-minute plan"><text class="t-s" x="14" y="16">45-minute round, URL shortener: the clock (top) and what each phase puts on the board</text><text class="t-b" x="14" y="52">45 min</text><g data-s="1"><rect class="n" x="80" y="24" width="66.5556" height="46" rx="6"/><text class="t-b" x="113.278" y="43" text-anchor="middle">Scope</text><text class="t-s" x="113.278" y="60" text-anchor="middle">0–5</text><rect class="n" x="14" y="96" width="224" height="116" rx="8"/><text class="t-l" x="26" y="120">Scope</text><text class="t-s" x="226" y="118" text-anchor="end">min 0–5</text><text class="t-s" x="26" y="142">create, redirect, expiry, click stats</text><text class="t-n" x="26" y="160">redirect p99 under 50 ms</text><text class="t-s" x="26" y="178">a code never points to the wrong page</text></g><g data-s="2"><rect class="n" x="149.556" y="24" width="52.6444" height="46" rx="6"/><text class="t-b" x="175.878" y="43" text-anchor="middle">Size</text><text class="t-s" x="175.878" y="60" text-anchor="middle">5–9</text><rect class="n" x="248" y="96" width="224" height="116" rx="8"/><text class="t-l" x="260" y="120">Size</text><text class="t-s" x="460" y="118" text-anchor="end">min 5–9</text><text class="t-n" x="260" y="142">116 writes/s at peak</text><text class="t-n" x="260" y="160">11,574 redirects/s at peak</text><text class="t-s" x="260" y="178">9.0 TB after 5 years, 3 copies</text></g><g data-s="3"><rect class="n" x="205.2" y="24" width="80.4667" height="46" rx="6"/><text class="t-b" x="245.433" y="43" text-anchor="middle">API+data</text><text class="t-s" x="245.433" y="60" text-anchor="middle">9–15</text><rect class="n" x="482" y="96" width="224" height="116" rx="8"/><text class="t-l" x="494" y="120">API + data</text><text class="t-s" x="694" y="118" text-anchor="end">min 9–15</text><text class="t-n" x="494" y="142">POST /v1/links → 201</text><text class="t-n" x="494" y="160">GET /{code} → 302</text><text class="t-s" x="494" y="178">links(code PK, long_url, owner_id, …)</text></g><g data-s="4"><rect class="n" x="288.667" y="24" width="108.289" height="46" rx="6"/><text class="t-b" x="342.811" y="43" text-anchor="middle">Design</text><text class="t-s" x="342.811" y="60" text-anchor="middle">15–23</text><rect class="n" x="14" y="224" width="224" height="116" rx="8"/><text class="t-l" x="26" y="248">Design</text><text class="t-s" x="226" y="246" text-anchor="end">min 15–23</text><text class="t-s" x="26" y="270">CDN → redirect service → Redis → KV</text><text class="t-n" x="26" y="288">Redis hot set 50.0 GB</text><text class="t-s" x="26" y="306">clicks go to a log, off the path</text></g><g data-s="5"><rect class="n-ai" x="399.956" y="24" width="205.667" height="46" rx="6"/><text class="t-b" x="502.789" y="43" text-anchor="middle">Deep dive</text><text class="t-s" x="502.789" y="60" text-anchor="middle">23–38</text><rect class="n-ai" x="248" y="224" width="224" height="116" rx="8"/><text class="t-l" x="260" y="248">Deep dive: codes</text><text class="t-s" x="460" y="246" text-anchor="end">min 23–38</text><text class="t-s" x="260" y="270">7 random base62 characters</text><text class="t-n" x="260" y="288">3,521,614,606,208 codes</text><text class="t-n" x="260" y="306">0.17% collide: one retry</text><text class="t-s" x="260" y="324">test: 1,354 collisions, as predicted</text></g><g data-s="6"><rect class="n-warn" x="608.622" y="24" width="94.3778" height="46" rx="6"/><text class="t-b" x="655.811" y="43" text-anchor="middle">Failures</text><text class="t-s" x="655.811" y="60" text-anchor="middle">38–45</text><rect class="n-warn" x="482" y="224" width="224" height="116" rx="8"/><text class="t-l" x="494" y="248">Failures</text><text class="t-s" x="694" y="246" text-anchor="end">min 38–45</text><text class="t-s" x="494" y="270">Redis down: the store serves misses</text><text class="t-s" x="494" y="288">phishing link: disable flag + purge</text><text class="t-n" x="494" y="306">dead within a minute</text></g><g data-s="7"><text class="t-b" x="14" y="390">60 min</text><rect class="n" x="80" y="366" width="59.6" height="46" rx="6"/><text class="t-b" x="109.8" y="385" text-anchor="middle">Scope</text><text class="t-s" x="109.8" y="402" text-anchor="middle">0–6</text><rect class="n" x="142.6" y="366" width="49.1667" height="46" rx="6"/><text class="t-b" x="167.183" y="385" text-anchor="middle">Size</text><text class="t-s" x="167.183" y="402" text-anchor="middle">6–11</text><rect class="n" x="194.767" y="366" width="70.0333" height="46" rx="6"/><text class="t-b" x="229.783" y="385" text-anchor="middle">API+data</text><text class="t-s" x="229.783" y="402" text-anchor="middle">11–18</text><rect class="n" x="267.8" y="366" width="101.333" height="46" rx="6"/><text class="t-b" x="318.467" y="385" text-anchor="middle">Design</text><text class="t-s" x="318.467" y="402" text-anchor="middle">18–28</text><rect class="n-ai" x="372.133" y="366" width="205.667" height="46" rx="6"/><text class="t-b" x="474.967" y="385" text-anchor="middle">Two deep dives</text><text class="t-s" x="474.967" y="402" text-anchor="middle">28–48</text><rect class="n-warn" x="580.8" y="366" width="70.0333" height="46" rx="6"/><text class="t-b" x="615.817" y="385" text-anchor="middle">Failures</text><text class="t-s" x="615.817" y="402" text-anchor="middle">48–55</text><rect class="n" x="653.833" y="366" width="49.1667" height="46" rx="6"/><text class="t-b" x="678.417" y="385" text-anchor="middle">Wrap</text><text class="t-s" x="678.417" y="402" text-anchor="middle">55–60</text><text class="t-s" x="360" y="438" text-anchor="middle">Deep dives get the biggest block in both plans, about a third of the round; the extra 15 minutes buy a second one.</text></g></svg>`, steps: ["Minutes 0–5, scope: features (create, redirect, expiry, stats) and qualities (redirect p99 under 50 ms, never the wrong page).", "Minutes 5–9, size: only numbers that change a decision. 116 writes/s and 11,574 redirects/s at peak, 9.0 TB after 5 years with 3 copies.", "Minutes 9–15, API and data: POST /v1/links returns 201 with the code, GET /{code} returns 302, and one table keyed by code.", "Minutes 15–23, the simple design: CDN, redirect service, Redis with a 50.0 GB hot set, then the key-value store. Clicks go to a log, never into the redirect path.", "Minutes 23–38, the deep dive, the biggest block: 7 random base62 characters give 3,521,614,606,208 codes; at 6,000,000,000 links a new code collides 0.17% of the time, so one retry is enough. The collision test measured 1,354, exactly the estimate.", "Minutes 38–45, failures: Redis down means the store serves the misses; a phishing link gets a disable flag plus a cache purge and is dead within a minute.", "A 60-minute round keeps the same order. The extra 15 minutes go to a second deep dive (28–48), not to longer requirements."], cap: "The six phases of a 45-minute round on a clock, each with what the URL shortener answer writes on the board, then the 60-minute plan with two deep dives." },
      how: `<h4>Scope (5 minutes): features and qualities</h4>
<p>Ask until you can write two short lists. <b>Functional requirements</b> are features: create, redirect, expiry, stats. <b>Non-functional requirements</b> are qualities: latency (p99, the time 99% of requests beat), availability, consistency, region. Say what you will not build ("no user accounts beyond an owner id"). Qualities drive the architecture far more than features do.</p>
<h4>Size (4 minutes): only numbers that change a decision</h4>
<p>The method is Core 4, lesson 1. Here is the full arithmetic for the shortener; every line is one multiplication or division you can say out loud:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>New links per month</td><td><i>assumption</i></td><td>100,000,000</td></tr><tr><td>New links per day</td><td>100,000,000 ÷ 30</td><td><b>3,333,333</b></td></tr><tr><td>Average writes per second</td><td>3,333,333 ÷ 86,400 s</td><td><b>38.6</b></td></tr><tr><td>Peak-to-average factor</td><td><i>assumption</i></td><td>3×</td></tr><tr><td>Peak writes per second</td><td>38.6 × 3</td><td><b>116</b></td></tr><tr><td>Reads per write (redirects per new link)</td><td><i>assumption</i></td><td>100 : 1</td></tr><tr><td>Average redirects per second</td><td>38.6 × 100</td><td><b>3,858</b></td></tr><tr><td>Peak redirects per second</td><td>3,858 × 3</td><td><b>11,574</b></td></tr><tr><td>Bytes per stored link (code, long URL, owner, dates)</td><td><i>assumption</i></td><td>500 bytes</td></tr><tr><td>Links per year</td><td>100,000,000 × 12</td><td><b>1,200,000,000</b></td></tr><tr><td>Links after 5 years</td><td>1,200,000,000 × 5</td><td><b>6,000,000,000</b></td></tr><tr><td>Storage after 5 years</td><td>6,000,000,000 × 500 bytes</td><td><b>3.0 TB</b></td></tr><tr><td>… with 3 replicas</td><td>3.0 TB × 3</td><td><b>9.0 TB</b></td></tr><tr><td>Codes available with 7 base62 characters</td><td>62⁷</td><td><b>3,521,614,606,208</b></td></tr><tr><td>Years to use them all</td><td>3,521,614,606,208 ÷ 1,200,000,000 per year</td><td><b>2,935</b></td></tr><tr><td>Cache for last month&#x27;s links (the hot set)</td><td>100,000,000 × 500 bytes</td><td><b>50.0 GB</b></td></tr><tr><td>Click events, 100 bytes each, average</td><td>3,858/s × 100 bytes</td><td><b>386 KB/s</b></td></tr></tbody></table></div>
<p>Then say the conclusion: "Writes are trivial, reads are 100 times more and cache-friendly, 9.0 TB fits one horizontally scalable store, and codes will never run out. The interesting part is key generation and caching, not throughput."</p>
<h4>Size in money: the monthly bill, line by line</h4>
<p>Senior and forward deployed interviewers increasingly ask one more sizing question: "what does this cost per month, and what would you cut?". The method is the same arithmetic with one more column: take each byte estimate, multiply by a <b>list price</b> (the public, undiscounted price), and find the one or two lines that dominate. Prices below are from the AWS Price List API (public price files for US East; S3 file published 14 Dec 2026, CloudFront 18 Dec 2026), the cheapest way to get exact current numbers without guessing:</p>
<div class="tbl"><table><thead><tr><th>Item</th><th>List price</th></tr></thead><tbody><tr><td>S3 Standard storage</td><td>$0.023 per GB-month (first 50 TB), $0.022 (next 450 TB), $0.021 (over 500 TB)</td></tr><tr><td>S3 Standard-Infrequent Access</td><td>$0.0125 per GB-month, plus $0.01 per GB read back</td></tr><tr><td>S3 Glacier Instant Retrieval</td><td>$0.004 per GB-month, plus $0.03 per GB read back</td></tr><tr><td>CloudFront CDN to US viewers</td><td>$0.085 per GB (first 10 TB a month), falling in tiers to $0.020 (over 5 PB)</td></tr></tbody></table></div>
<p>A small example, computed by <code>cost.py</code>: a highlights site storing 40 TB and delivering 300 TB a month to fans in the US pays about <b>$920</b> a month for storage and <b>$16,147</b> for CDN delivery: egress is 18 times the storage bill. That ratio is typical of anything that serves media, and it tells you where to spend design effort.</p>
<p>Three habits make this credible. Say <b>"at list price"</b>: at large scale prices are negotiated, so the totals are an upper bound, but the comparison between two designs still holds. Price <b>a decision, not just a total</b>: "moving videos older than 30 days to Infrequent Access saves 37% of storage, but every read of them costs $0.01 per GB, so it only pays if old videos are rarely watched" (Question 13 does this). And name the <b>biggest line first</b>; nobody cares about a $1,320 metrics bill next to a $67,000,000 CDN bill.</p>
<p>Three to five endpoints with method, path, request, response and the errors a client must handle; then the main table, its key, and the query each endpoint runs. Lesson 2 teaches this step.</p>
<h4>High-level design (8 minutes)</h4>
<p>Draw the boring, correct path first and walk one request through it: a redirect hits the CDN, then the redirect service, then Redis, then the store on a miss. Only add a box when a requirement or a number needs it.</p>
<h4>Deep dive (15 minutes) and failures (7 minutes)</h4>
<p>Pick the hard part and go deep with alternatives, numbers and a choice (next section). Finish with what breaks: a dependency down, 10× load, a bad deploy, abuse. End on a 30-second summary.</p>`,
      flow: { title: "Running the clock: what you say at each transition", steps: [
        { t: "0:00 Plan", d: "\"I'll spend about 5 minutes on requirements, a few on scale, sketch the API and data, draw a simple design, then spend most of the time on the hardest part and finish with failures. Does that work for you?\"" },
        { t: "0:05 Size", d: "\"Let me size it. I'll assume 100,000,000 new links a month; tell me if that's off.\" Write assumptions first, then compute, so you can redo one line if the interviewer changes a number." },
        { t: "0:09 API", d: "\"Two endpoints matter: create and redirect.\" Write them with status codes. Name the query behind each: the redirect is a single key lookup by code." },
        { t: "0:15 Design", d: "\"Here is the simplest design that meets the numbers.\" Draw left to right and walk one redirect through it, saying where the 11,574 requests per second land." },
        { t: "0:23 Choose", d: "\"The hard part here is generating short unique codes without coordination, and caching hot links. I'd like to go deep on codes first.\" Say why it is hard before solving it." },
        { t: "0:38 Failures", d: "\"What breaks: Redis down, a viral link, a phishing link, a region outage.\" One sentence each with the mitigation." },
        { t: "0:43 Summary", d: "Thirty seconds: the design in one sentence, the two riskiest assumptions, and what you would build next." }
      ] },
      deep: `<h4>The deep dive, done with evidence</h4>
<p>Three ways to make a code. <b>Hash the URL</b> and keep 7 base62 characters: the same URL always gives the same code (<code>HeLIJU6</code> twice), but truncation can collide and two owners would share stats. <b>Random codes</b> with an insert-if-absent: simple and unguessable. <b>A counter</b> encoded in base62: no collisions at all, but guessable. The real run below measured random-code collisions in a deliberately tiny 4-character space so they are frequent enough to count:</p>
<div class="tbl"><table><thead><tr><th>Random 4-character codes inserted</th><th>Collisions measured</th><th>Birthday estimate n² ÷ 2N</th><th>Chance the next insert collides (n ÷ N)</th></tr></thead><tbody><tr><td>50,000</td><td><b>94</b></td><td>85</td><td>0.34%</td></tr><tr><td>100,000</td><td><b>346</b></td><td>338</td><td>0.68%</td></tr><tr><td>200,000</td><td><b>1,354</b></td><td>1,354</td><td>1.35%</td></tr></tbody></table></div>
<p>Measured and predicted agree. The chance that the next insert collides is simply "rows stored ÷ codes available". At 6,000,000,000 links in a 3,521,614,606,208-code space that is 0.17%, so a single retry on a failed conditional insert is enough. If the interviewer wants zero retries, hand each server a block of counter values and scramble them with a keyed permutation so they are not guessable:</p>
<div class="tbl"><table><thead><tr><th>Counter value</th><th>Plain base62</th><th>After the keyed permutation</th></tr></thead><tbody><tr><td>1,000,000</td><td><code>4c92</code></td><td><code>3nORqXa</code></td></tr><tr><td>1,000,001</td><td><code>4c93</code></td><td><code>sV59OdU</code></td></tr><tr><td>1,000,002</td><td><code>4c94</code></td><td><code>xILfdVB</code></td></tr><tr><td>1,000,003</td><td><code>4c95</code></td><td><code>HkZxSTk</code></td></tr><tr><td>1,000,004</td><td><code>4c96</code></td><td><code>JK2tt6Y</code></td></tr></tbody></table></div>
<h4>Driving, not being driven</h4>
<p>Mid-level candidates wait for questions. Seniors state the plan, make assumptions explicit, and choose the deep dive: "The hard part is avoiding double booking under contention, so I'd like to spend most of the remaining time there." Offering a choice is fine if you have a default.</p>
<h4>When the interviewer redirects you</h4>
<p>"Assume the cache is solved" or "what if writes are 100× higher?" is a steer toward what they want to score. Acknowledge it, redo the affected estimate line, and adapt. Defending the old design is a negative signal; changing your mind when a requirement changes is a positive one.</p>
<h4>When you are running late</h4>
<p>If minute 25 arrives before the deep dive starts, compress: one sentence for the remaining high-level boxes, then go deep. A round with depth on one part beats a complete diagram with depth nowhere.</p>`,
      code: [{ t: "Base62 codes and a keyed permutation for counter-based codes (from the file that was run)", lang: "Python", src: String.raw`ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"   # 62 symbols


def encode(n: int) -> str:
    """Integer -> base62 string. 0 -> '0'."""
    if n == 0:
        return ALPHABET[0]
    out = []
    while n:
        n, r = divmod(n, 62)
        out.append(ALPHABET[r])
    return "".join(reversed(out))


def decode(s: str) -> int:
    n = 0
    for ch in s:
        n = n * 62 + ALPHABET.index(ch)
    return n


def random_code(k: int, rng: random.Random) -> str:
    return "".join(rng.choice(ALPHABET) for _ in range(k))

SPACE7 = 62 ** 7
KEY = b"demo-secret-key"


def _round(x: int, i: int) -> int:
    h = hashlib.sha256(KEY + bytes([i]) + x.to_bytes(4, "big")).digest()
    return int.from_bytes(h[:4], "big") & ((1 << 21) - 1)


def permute(n: int) -> int:
    """Keyed bijection on [0, 62^7): a 4-round Feistel network on 42 bits,
    re-applied ('cycle walking') until the result falls inside the 7-character space."""
    x = n
    while True:
        left, right = x >> 21, x & ((1 << 21) - 1)
        for i in range(4):
            left, right = right, left ^ _round(right, i)
        x = (left << 21) | right
        if x < SPACE7:
            return x` }],
      prod: `<p>At work the same phases appear as the sections of a design document: requirements, estimates, API, data model, architecture, alternatives considered, rollout and failure modes. Interviewers who are senior engineers compare you with the best design doc they have read.</p>
<ul>
<li><b>Practise with a visible timer.</b> After each mock, write down the minute the deep dive started. If it was after 25, cut requirements and API time next time.</li>
<li><b>Keep the estimate visible.</b> Put requirements and numbers in a corner of the board and point at them when choosing a component.</li>
<li><b>Signals that sink candidates:</b> Kafka and microservices for 116 writes per second; no numbers at all; silent drawing for minutes; "it depends" without then deciding.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "Here is my plan: five minutes on requirements and scale, a quick API and schema, a simple end-to-end design, then most of the time on the hard part, which I think is code generation and caching, then failure modes. Does that work for you?"</div>
<p><b>Next:</b> the API and data-model step decides whether every arrow on your diagram can actually be served. The next lesson shows, with measured queries, how access patterns choose keys, pagination and IDs.</p>`,
      quiz: [
        { q: "It is minute 27 of a 45-minute round and you have not started a deep dive. What is the best move?", o: ["Finish drawing every component first so the design is complete", "Summarise the remaining boxes in one sentence and start the deep dive on the hardest part now", "Go back and add more requirements", "Ask the interviewer to extend the time"], a: 1, why: "Depth on the hard part is the main thing scored. A complete diagram with no depth anywhere is the most common way to fail; compress the rest." },
        { q: "A media site's estimate: 40 TB stored, 300 TB a month of CDN delivery. At AWS list prices, which line dominates the bill and by roughly how much?", o: ["Storage, by about 10×", "CDN egress, by about 18× ($16,147 vs $920 a month)", "They are about equal", "Neither: compute always dominates"], a: 1, why: "Storage is about $0.023 per GB-month; delivery is $0.085 per GB in the first tier and is paid every month for every byte watched. For media, egress and the CDN hit ratio are where cost is decided." },
        { q: "Random 7-character base62 codes, 6 billion already stored. Roughly how often does a new random code collide?", o: ["Never: 62⁷ is huge", "About 0.17% of inserts, so a conditional insert with one retry is enough", "About half the time, by the birthday paradox", "Exactly once per 62 inserts"], a: 1, why: "The next insert collides with probability stored ÷ space = 6×10⁹ ÷ 3.5×10¹² ≈ 0.17%. The birthday paradox is about whether any pair collides at all, which is certain at this size; what matters operationally is the per-insert retry rate." },
        { q: "Why is \"the redirect service handles 11,574 requests per second at peak\" worth saying out loud?", o: ["Interviewers check arithmetic speed", "It drives decisions: one cache layer and a few replicas handle it, so no exotic engineering is needed", "It proves you know Redis", "It is required by the rubric to state QPS"], a: 1, why: "An estimate only earns credit when it ends in a decision. Here it tells you reads need a cache, not a redesign." }
      ]
    },
    {
      t: "Building blocks and data/API modelling",
      zero: `<p>In the last lesson the API and data model got six minutes. Here is why those six minutes matter. The URL shortener has a "my links" page, newest first, 50 per page. A big club account owns 500,000 links. Two ways to ask the database for a page were timed in SQLite on 1,000,000 rows, with an index on <code>(owner_id, created_at, code)</code>:</p>
<div class="tbl"><table><thead><tr><th>Page starts at row</th><th>OFFSET … LIMIT 50</th><th>Cursor: WHERE (created_at, code) &lt; last seen</th><th>Offset ÷ cursor</th></tr></thead><tbody><tr><td>0</td><td>0.013 ms</td><td>0.012 ms</td><td>×1</td></tr><tr><td>10,000</td><td>0.157 ms</td><td>0.014 ms</td><td>×11</td></tr><tr><td>100,000</td><td>1.718 ms</td><td>0.014 ms</td><td>×122</td></tr><tr><td>400,000</td><td>7.253 ms</td><td>0.014 ms</td><td>×525</td></tr></tbody></table></div>
<p>Same index, same 50 rows returned. <code>OFFSET 400000</code> still walks past 400,000 index entries and throws them away, so it gets slower the deeper you go. A <b>cursor</b> (the last row the client saw, sent back as "give me rows after this") jumps straight to the right place, so every page costs the same.</p>
<p>The offset version has a second bug. Three new links were added between fetching page 1 and page 2. With offsets, page 2 started with <b>3</b> rows the user had already seen; with the cursor, <b>0</b>.</p>
<div class="callout key">The API is a promise ("any page in milliseconds") and the data model is how you keep it. Both are chosen from the <b>access patterns</b>: the exact queries the product runs and how often.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="Step-by-step: OFFSET pagination walks past skipped rows, a cursor jumps straight there; measured times and page drift"><g data-s="1"><use href="#i-person" x="16" y="48" width="44" height="44" class="ico"/><text class="t-s" x="38" y="108" text-anchor="middle">“my links”</text><text class="t-s" x="38" y="122" text-anchor="middle">50 per page</text><rect class="n" x="150" y="70" width="550" height="30" rx="6"/><text class="t" x="370" y="90" text-anchor="middle">index (owner_id, created_at, code): 500,000 links</text><text class="t-s" x="150" y="62">newest</text><text class="t-s" x="700" y="62" text-anchor="end">oldest</text></g><g data-s="2"><path class="ar" d="M76 85 L146 85"/><rect class="bar-warn" x="150" y="106" width="440" height="8" rx="3"/><text class="t-s" x="370" y="130" text-anchor="middle">LIMIT 50 OFFSET 400000: reads 400,000 entries and throws them away</text><rect class="n-ok" x="590" y="68" width="22" height="34" rx="4"/><text class="t-n" x="601" y="130">50 rows</text></g><g data-s="3"><path class="ar" d="M160 50 Q370.0 14 596.0 64"/><text class="t-n" x="370" y="26" text-anchor="middle">cursor: WHERE (created_at, code) &lt; last seen: jump straight there</text></g><g data-s="4"><text class="t-b" x="16" y="186">Measured (SQLite, 1,000,000 rows, median of 7): one page of 50</text><text class="t-s" x="700" y="186" text-anchor="end">offset ÷ cursor</text><text class="t-s" x="190" y="217" text-anchor="end">page at row 0</text><rect class="bar-warn" x="200" y="200" width="2.0" height="12" rx="3"/><text class="t-m" x="208" y="210">OFFSET 0.013 ms</text><rect class="bar-ok" x="200" y="214" width="2.0" height="12" rx="3"/><text class="t-m" x="208" y="224">cursor 0.012 ms</text><text class="t-n" x="700" y="218" text-anchor="end">×1</text><text class="t-s" x="190" y="251" text-anchor="end">page at row 10,000</text><rect class="bar-warn" x="200" y="234" width="6.9" height="12" rx="3"/><text class="t-m" x="212.927" y="244">OFFSET 0.157 ms</text><rect class="bar-ok" x="200" y="248" width="2.0" height="12" rx="3"/><text class="t-m" x="208" y="258">cursor 0.014 ms</text><text class="t-n" x="700" y="252" text-anchor="end">×11</text><text class="t-s" x="190" y="285" text-anchor="end">page at row 100,000</text><rect class="bar-warn" x="200" y="268" width="75.8" height="12" rx="3"/><text class="t-m" x="281.798" y="278">OFFSET 1.718 ms</text><rect class="bar-ok" x="200" y="282" width="2.0" height="12" rx="3"/><text class="t-m" x="208" y="292">cursor 0.014 ms</text><text class="t-n" x="700" y="286" text-anchor="end">×122</text><text class="t-s" x="190" y="319" text-anchor="end">page at row 400,000</text><rect class="bar-warn" x="200" y="302" width="320.0" height="12" rx="3"/><text class="t-m" x="526" y="312">OFFSET 7.253 ms</text><rect class="bar-ok" x="200" y="316" width="2.0" height="12" rx="3"/><text class="t-m" x="208" y="326">cursor 0.014 ms</text><text class="t-n" x="700" y="320" text-anchor="end">×525</text></g><g data-s="5"><rect class="n-warn" x="16" y="350" width="338" height="52" rx="8"/><text class="t-l" x="185" y="372" text-anchor="middle">OFFSET page 2</text><text class="t-s" x="185" y="392" text-anchor="middle">3 new links arrived: 3 rows seen twice</text><rect class="n-ok" x="366" y="350" width="338" height="52" rx="8"/><text class="t-l" x="535" y="372" text-anchor="middle">cursor page 2</text><text class="t-s" x="535" y="392" text-anchor="middle">0 rows seen twice</text></g><g data-s="6"><text class="t-s" x="16" y="428">access pattern → key:</text><rect class="n-ai" x="140" y="412" width="276" height="46" rx="8"/><text class="t-n" x="278" y="430" text-anchor="middle">redirect by code: 11,574/s</text><text class="t-s" x="278" y="448" text-anchor="middle">→ primary key code</text><rect class="n-ai" x="428" y="412" width="276" height="46" rx="8"/><text class="t-n" x="566" y="430" text-anchor="middle">my links, newest first</text><text class="t-s" x="566" y="448" text-anchor="middle">→ index (owner_id, created_at)</text></g></svg>`, steps: ["A “my links” page, newest first, 50 per page, for a club account that owns 500,000 links. The database has an index on (owner_id, created_at, code).", "LIMIT 50 OFFSET 400000 still walks past 400,000 index entries and throws them away before it returns 50 rows, so deeper pages get slower.", "A cursor sends back the last row the client saw: WHERE (created_at, code) < last seen. The index jumps straight to the right place, so every page costs the same.", "Measured on 1,000,000 rows: at row 0 OFFSET takes 0.013 ms and the cursor 0.012 ms; at row 400,000 OFFSET takes 7.253 ms and the cursor still 0.014 ms, 525 times faster.", "A second bug: 3 new links were added between page 1 and page 2. With OFFSET, page 2 started with 3 rows the user had already seen; with the cursor, 0.", "So the API and data model come from the access patterns: the hottest one (redirect by code, 11,574/s) gets the primary key, the next (my links, newest first) gets the secondary index."], cap: "Measured: OFFSET reads and discards every skipped row while a cursor jumps straight to the page, stays flat at any depth and never repeats rows." },
      how: `<h4>Building blocks: from a problem to a box</h4>
<p>Core 4 taught each block. In a design round you need the reverse map: you see a problem in your numbers, and reach for the block that solves it.</p>
<div class="tbl"><table><thead><tr><th>Problem in the numbers</th><th>Block</th><th>Taught in</th></tr></thead><tbody>
<tr><td>Same data read far more than written</td><td>Cache, read replicas</td><td>Core 4, lessons 4 and 7</td></tr>
<tr><td>Static or shared content, users far away</td><td>CDN</td><td>Core 4, lesson 4</td></tr>
<tr><td>Too many writes or too much data for one node</td><td>Sharding by a key</td><td>Core 4, lesson 8</td></tr>
<tr><td>Slow or flaky work inside a request</td><td>Queue or log plus workers</td><td>Core 4, lesson 10</td></tr>
<tr><td>Server must push to clients</td><td>SSE, WebSockets, mobile push</td><td>Core 4, lesson 2</td></tr>
<tr><td>Big files</td><td>Object storage, pre-signed URLs</td><td>Core 4, lesson 15</td></tr>
<tr><td>Text, geo or time-series queries</td><td>Search index, geo cells, TSDB</td><td>Core 4, lesson 15</td></tr>
<tr><td>Very high write rate, mostly appends</td><td>LSM-tree store (Cassandra, ScyllaDB, RocksDB)</td><td>Core 4, lesson 17</td></tr>
<tr><td>Counts per minute from events that arrive late</td><td>Stream processor: event-time windows, watermarks</td><td>Core 4, lesson 18</td></tr>
<tr><td>Top-K or counts over millions of distinct items</td><td>Count-min sketch plus a heap</td><td>This lesson (deep)</td></tr>
</tbody></table></div>
<p>Say the problem before the box: "Reads are 100 times writes, so a cache."</p>
<h4>Data model in four moves</h4>
<ol>
<li><b>Entities:</b> the nouns. Link, owner, click.</li>
<li><b>Access patterns with rates:</b> "redirect by code: 11,574/s"; "my links, newest first: a few per second"; "clicks per day for one link: rare".</li>
<li><b>Keys:</b> the primary key serves the hottest pattern (<code>code</code>); a secondary index serves the next (<code>owner_id, created_at</code>, which is exactly the index the timing above used).</li>
<li><b>Store:</b> say why in one sentence. Single-key lookups at high rate suit a key-value store; transactions and constraints suit Postgres.</li>
</ol>
<h4>API in five rules</h4>
<ol>
<li><b>Resources and verbs:</b> <code>POST /v1/links</code> creates, <code>GET /v1/links?cursor=…&amp;limit=50</code> lists.</li>
<li><b>Cursor pagination</b> for anything that grows, as measured above.</li>
<li><b>Idempotency keys</b> on writes a client may retry. In the run, a create retried after a lost response made <b>2</b> links without a key and <b>1</b> with one, because the second call returned the stored result. The mechanism is Core 4, lesson 12.</li>
<li><b>Errors clients can act on:</b> conflict, rate limited with a retry time, server error. Status codes are taught in FDE Stage 2, lesson 3.</li>
<li><b>Versioning:</b> <code>/v1/</code>, and only additive changes inside a version.</li>
</ol>`,
      deep: `<h4>IDs: who generates them and in what order</h4>
<p>A database auto-increment is simple but needs one writer and leaks your volume. A random UUIDv4 can be generated anywhere, but it lands at a random place in the primary-key B-tree. A <b>time-ordered ID</b> (UUIDv7, or a Snowflake-style 64-bit number: timestamp, machine number, sequence) is also generated anywhere and always lands at the right-hand edge. Measured on disk in SQLite with an 8 MB page cache, same 36-character key length:</p>
<div class="tbl"><table><thead><tr><th>Primary key (36 characters)</th><th>Insert 300,000 rows</th><th>Pages in the B-tree</th></tr></thead><tbody><tr><td>Time-ordered (timestamp first, like UUIDv7)</td><td><b>3.03 s</b></td><td>3,535</td></tr><tr><td>Random UUIDv4</td><td><b>7.35 s</b></td><td>3,447</td></tr></tbody></table></div>
<p>Random keys were 2.4× slower to insert because each insert touches a different, often uncached, page. At small scale it does not matter; for a write-heavy table it does.</p>
<h4>Why the cursor is fast: the query plan</h4>
<p>SQLite's plan for both queries is a search on the same covering index (an index holding every column the query needs, so the table is never read). The difference is the starting point. Offset: <code>SEARCH links USING COVERING INDEX links_by_owner (owner_id=?)</code>, then skip. Cursor: <code>SEARCH links USING COVERING INDEX links_by_owner (owner_id=? AND (created_at,code)&lt;(?,?))</code>. The cursor must be unique, so it pairs the timestamp with the code as a tie-breaker; a timestamp alone would skip or repeat rows that share a millisecond.</p>
<h4>Let the database enforce the invariant</h4>
<p>A <code>UNIQUE</code> constraint or a conditional update (<code>UPDATE … WHERE state = 'FREE'</code>, then check one row changed) is the cheapest correct way to stop races. Question 7 runs this against 60 concurrent fans and counts double bookings. Distributed locks are more fragile: they can expire while still held.</p>
<h4>Normalise the truth, denormalise the reads</h4>
<p>Keep the source of truth normalised (each fact stored once). Build read-optimised copies from it, such as precomputed feeds, search indexes and caches, fed by events. A copy can always be rebuilt; the truth cannot.</p>
<h4>Counting at stream scale: count-min sketch and a top-K heap</h4>
<p>Some designs must count how often each of millions of items appears: "top 10 clips this hour", "heaviest API callers", "trending searches". A <b>count-min sketch</b> counts every item in one small, fixed-size table instead of one counter per item, and it can only overcount, never undercount. Real run: 1,000,000 clicks on 100,000 possible highlight clips, with Zipf popularity (a power law, s = 1.1, the shape real popularity tends to have): the top clip got 13.44% of all clicks and the top 10 together 36.05%. 64,867 distinct clips were clicked, and an exact Python dict of their counts took 2,634,768 bytes. The same stream through a sketch of depth 4 at five widths:</p>
<div class="tbl"><table><thead><tr><th>Width (counters per row)</th><th>Sketch memory</th><th>Smaller than the dict</th><th>Mean overcount, all clips</th><th>Largest overcount</th><th>Mean error, top 10</th></tr></thead><tbody>
<tr><td>256</td><td>4 KB</td><td>643×</td><td>1,332.4</td><td>9,773</td><td>5.47%</td></tr>
<tr><td>1,024</td><td>16 KB</td><td>161×</td><td>238.1</td><td>3,772</td><td>1.19%</td></tr>
<tr><td>4,096</td><td>64 KB</td><td>40×</td><td>38.3</td><td>274</td><td><b>0.19%</b></td></tr>
<tr><td>16,384</td><td>256 KB</td><td>10×</td><td>4.5</td><td>63</td><td>0.02%</td></tr>
<tr><td>65,536</td><td>1 MB</td><td>2.5×</td><td>0.1</td><td>9</td><td>0.00%</td></tr></tbody></table></div>
<p><b>How it works.</b> The sketch is d rows of w counters (4 × 4,096 here, 32-bit counters), each row with its own hash function. Adding a clip increments one counter in each row. Other clips that hash to the same counter can only push it up, so the estimate is the <b>minimum</b> over the d rows: the least polluted one. No estimate in any run was below the true count. The guarantee: each estimate exceeds the truth by at most (e ÷ w) × N with probability 1 − e<sup>−d</sup>, where N is the total count. For w = 1,024 that is 2,655 clicks with 98.2% probability; measured, 1 of the 64,867 clips went over it (the largest overcount, 3,772).</p>
<p>The error is a share of <b>all</b> traffic, not of the item's own count. With the 16 KB sketch the average clip was overstated by 238 clicks, more than the whole count of 99.5% of clips (the median clip had 2 clicks), while in the top-K run below, at the same width, the top clip's 134,408 clicks were overstated by only 165 (0.12%). That makes the sketch poor for small counts and excellent for finding the big ones.</p>
<p><b>Top-K with a heap.</b> Keep the K best candidates in a min-heap ordered by estimate. For each click: add it to the sketch and read its estimate; if the clip is already a candidate, update it; otherwise, if its estimate beats the smallest candidate, replace that one. With K = 10 and the 16 KB sketch, the run returned exactly the same 10 clips as the exact counts, in the same order, each overstated by 153 to 430 clicks (top clip 134,573 vs 134,408). With 64 KB, by 19 to 58.</p>
<p><b>When to use it:</b> very many distinct keys and an approximate answer is fine: trending lists, heavy-hitter detection for hot keys or abusive clients, cache admission. Sketches built with the same hash functions <b>merge</b> by adding their tables, so per-partition or per-minute sketches combine into hourly ones. <b>When not to:</b> anything billed or audited, which needs exact counts, or when the keys fit comfortably in a hash map (64,867 keys here would). The sketch earns its place at hundreds of millions of keys, or when you keep one top-K per country per minute. Question 17 uses both: exact counts for billing, a sketch for trending.</p>`,
      prod: `<p>Most API incidents trace back to three gaps: retries without idempotency (double charges, duplicate links), unbounded queries (no limit, or offset pagination on a growing table), and missing timeouts. Name all three when you present an API and you sound like someone who has been on call.</p>
<p>Databases fail on access patterns nobody wrote down: a "recent activity" page that sorts the whole table, a missing index on a foreign key, a hot partition for "today". For every endpoint, say the query and the index that serves it.</p>
<div class="say"><b>Say it in an interview:</b> "Access patterns first: redirect by code is about 11,574 a second, so code is the primary key in a key-value store. 'My links' is newest first, served by an index on owner and created_at with cursor pagination, because offsets get slower with depth and repeat rows when new links arrive. Creates take an idempotency key because mobile clients retry."</div>
<p><b>Next:</b> a design that is correct for 1,000 users can collapse at 1,000,000. The next lesson simulates a server getting busier and shows, in order, what you change as traffic grows.</p>`,
      quiz: [
        { q: "Why does <code>LIMIT 50 OFFSET 400000</code> take milliseconds while the cursor query takes microseconds, even with the right index?", o: ["The offset query cannot use the index", "The database still reads and discards 400,000 index entries before returning 50; the cursor seeks directly to the start position", "OFFSET disables caching", "SQLite is slow at large numbers"], a: 1, why: "Both plans use the same covering index. The offset version still has to step over every skipped entry, so its cost grows with depth." },
        { q: "A mobile client's POST times out and it retries. Without an idempotency key, what happens?", o: ["Nothing: HTTP retries are always safe", "The server may perform the action twice, as the run did: two links created for one tap", "The second request fails with 409", "The load balancer removes the duplicate"], a: 1, why: "A timeout says nothing about whether the server did the work. Only a stored key → result lets the retry return the first result instead of acting again." },
        { q: "Which ID gives cheap inserts into a B-tree and can be generated on many servers without coordination?", o: ["Database auto-increment", "Random UUIDv4", "A time-ordered ID such as UUIDv7 or a Snowflake-style ID", "The SHA-256 of the row"], a: 2, why: "Time-ordered IDs land at the right edge of the index, like auto-increment, but need no single writer. UUIDv4 and hashes scatter inserts across the tree." },
        { q: "A count-min sketch reports 240 clicks for a clip. What do you know about its true count?", o: ["It is exactly 240", "It is at most 240: collisions only add to counters, so the sketch can overcount but never undercount", "It is at least 240", "Nothing at all"], a: 1, why: "The estimate is the minimum over rows, each of which is the true count plus collisions. In the run no estimate was ever below the truth; with a 16 KB sketch the average clip was overstated by 238." },
        { q: "Why does a 16 KB count-min sketch plus a 10-entry heap find the true top 10 of 1,000,000 clicks?", o: ["The sketch stores popular items exactly", "The collision error is a small share of all traffic, which is tiny next to the heavy hitters' counts, so their estimates stay in the right order", "It samples only popular items", "It uses more memory for popular items"], a: 1, why: "The error bound is (e ÷ w) × N for every item. The top clips had 10,659 to 134,408 clicks and were overstated by 153 to 430, so their ranking was unchanged; small items, by contrast, are swamped." }
      ]
    },
    {
      t: "Scaling from 1 server to 10M users",
      zero: `<p>In the last lesson you chose keys and APIs that stay fast as tables grow. Now the traffic grows. Here is what happens to one server as it gets busier. The simulation sends requests at random moments to one worker; each request needs 10 ms of work on average, so the worker can finish about 100 a second. Measured over 200,000 requests at each load:</p>
<div class="tbl"><table><thead><tr><th>Server busy (utilisation)</th><th>Arrivals per second</th><th>Median latency</th><th>p99 latency</th></tr></thead><tbody><tr><td>50%</td><td>50.0</td><td>13.9 ms</td><td><b>91.8 ms</b></td></tr><tr><td>70%</td><td>70.0</td><td>23.0 ms</td><td><b>151.7 ms</b></td></tr><tr><td>80%</td><td>80.0</td><td>34.1 ms</td><td><b>235.9 ms</b></td></tr><tr><td>90%</td><td>90.0</td><td>67.8 ms</td><td><b>485.7 ms</b></td></tr><tr><td>95%</td><td>95.0</td><td>135.7 ms</td><td><b>1,193.8 ms</b></td></tr></tbody></table></div>
<p>The work per request never changed. At 50% busy, the slowest 1% of requests (the <b>p99</b>) took about 92 ms. At 90% busy it was 486 ms, and at 95% over a second. Requests now wait in a queue behind each other, and the queue grows faster and faster as the server approaches 100%.</p>
<p>Past 100% it is worse: the queue never drains. If team edits arrive at 13,333 a second and the database can do 5,000, the backlog grows by 8,333 every second:</p>
<div class="tbl"><table><thead><tr><th>Seconds into the spike</th><th>Writes waiting</th><th>How long a new write waits</th></tr></thead><tbody><tr><td>1</td><td>8,333</td><td><b>1.7 s</b></td></tr><tr><td>2</td><td>16,666</td><td><b>3.3 s</b></td></tr><tr><td>3</td><td>24,999</td><td><b>5.0 s</b></td></tr><tr><td>10</td><td>83,330</td><td><b>16.7 s</b></td></tr></tbody></table></div>
<div class="callout key">Scaling is not "add machines". It is: keep every component well below full, notice which one gets close first, and fix that one. Then the next one.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 484" role="img" aria-label="Step-by-step: p99 latency explodes as one server nears full, queues pool capacity, then the toss-time numbers force sharding and a connection pooler"><g data-s="1"><text class="t-b" x="16" y="20">One worker, 10 ms of work per request</text><text class="t-s" x="470" y="44">requests at random moments</text><use href="#i-stack" x="470" y="54" width="40" height="40" class="ico"/><path class="ar" d="M516 74 L556 74"/><use href="#i-gear" x="560" y="54" width="40" height="40" class="ico-ai"/><text class="t-l" x="632" y="72">worker</text><text class="t-n" x="632" y="90">≈ 100 / s</text></g><g data-s="2"><path class="ln" d="M84.0 206 L414.0 206"/><path class="ln" d="M84.0 206 L84.0 40"/><text class="t-s" x="84" y="222" text-anchor="middle">50%</text><text class="t-s" x="226.222" y="222" text-anchor="middle">70%</text><text class="t-s" x="297.333" y="222" text-anchor="middle">80%</text><text class="t-s" x="368.444" y="222" text-anchor="middle">90%</text><text class="t-s" x="404" y="222" text-anchor="middle">95%</text><text class="t-s" x="240.444" y="236" text-anchor="middle">utilisation (how busy)</text><text class="t-s" x="78" y="210" text-anchor="end">0</text><text class="t-s" x="78" y="60" text-anchor="end">1200 ms</text><text class="t-s" x="78" y="160" text-anchor="end">400</text><text class="t-s" x="78" y="110" text-anchor="end">800</text><path class="ln ln-warn" d="M84.0 194.5 L226.2 187.0 L297.3 176.5"/><rect class="bar-warn" x="80.0" y="190.5" width="8" height="8" rx="3"/><text class="t-m" x="77" y="188.5" text-anchor="end">92</text><rect class="bar-warn" x="222.2" y="183.0" width="8" height="8" rx="3"/><text class="t-m" x="219.222" y="181" text-anchor="end">152</text><rect class="bar-warn" x="293.3" y="172.5" width="8" height="8" rx="3"/><text class="t-m" x="290.333" y="170.5" text-anchor="end">236</text></g><g data-s="3"><path class="ln ln-warn" d="M297.3 176.5 L368.4 145.2 L404.0 56.8"/><rect class="bar-warn" x="364.4" y="141.2" width="8" height="8" rx="3"/><text class="t-m" x="361.444" y="139.25" text-anchor="end">486</text><rect class="bar-warn" x="400.0" y="52.8" width="8" height="8" rx="3"/><text class="t-m" x="397" y="50.75" text-anchor="end">1,194</text><rect class="n-warn" x="470" y="130" width="234" height="48" rx="8"/><text class="t-l" x="587" y="152" text-anchor="middle">1 worker, 90% busy: 486 ms</text><text class="t-s" x="587" y="170" text-anchor="middle">same work, it is all queueing</text></g><g data-s="4"><path class="ln ln-ok" d="M84.0 200.1 L226.2 199.1 L297.3 197.2 L368.4 190.1 L404.0 168.0"/><rect class="bar-ok" x="80.0" y="196.1" width="8" height="8" rx="3"/><rect class="bar-ok" x="222.2" y="195.1" width="8" height="8" rx="3"/><rect class="bar-ok" x="293.3" y="193.2" width="8" height="8" rx="3"/><rect class="bar-ok" x="364.4" y="186.1" width="8" height="8" rx="3"/><rect class="bar-ok" x="400.0" y="164.0" width="8" height="8" rx="3"/><text class="t-s" x="76" y="250" text-anchor="end">4 workers:</text><text class="t-m" x="84" y="250" text-anchor="middle">47</text><text class="t-m" x="226.222" y="250" text-anchor="middle">55</text><text class="t-m" x="297.333" y="250" text-anchor="middle">70</text><text class="t-m" x="368.444" y="250" text-anchor="middle">127</text><text class="t-m" x="404" y="250" text-anchor="middle">304</text><rect class="n-ok" x="470" y="190" width="234" height="48" rx="8"/><text class="t-l" x="587" y="212" text-anchor="middle">4 workers, one queue</text><text class="t-s" x="587" y="230" text-anchor="middle">304 ms at 95% busy instead of 1,194</text></g><g data-s="5"><path class="ln" d="M16 268 L704 268"/><text class="t-s" x="16" y="290">Toss time, fantasy app with 10,000,000 users:</text><use href="#i-person" x="16" y="298" width="40" height="40" class="ico"/><text class="t-l" x="64" y="316">13,333 writes/s</text><text class="t-s" x="64" y="332">team edits, last 5 min</text><path class="ar" d="M196 320 L236 320"/><use href="#i-db" x="240" y="298" width="40" height="40" class="ico-warn"/><text class="t-l" x="288" y="316">1 primary</text><text class="t-s" x="288" y="332">trusted: 5,000/s</text><rect class="n-warn" x="400" y="296" width="304" height="46" rx="8"/><text class="t-n" x="552" y="314" text-anchor="middle">backlog +8,333 every second</text><text class="t-s" x="552" y="332" text-anchor="middle">after 10 s: 83,330 waiting, wait 16.7 s</text></g><g data-s="6"><text class="t-s" x="16" y="372">fix 1: shard user_teams by user_id</text><use href="#i-db" x="240" y="354" width="36" height="36" class="ico-ok"/><use href="#i-db" x="300" y="354" width="36" height="36" class="ico-ok"/><use href="#i-db" x="360" y="354" width="36" height="36" class="ico-ok"/><use href="#i-db" x="420" y="354" width="36" height="36" class="ico-ok"/><text class="t-l" x="486" y="372">4 shards</text><text class="t-s" x="486" y="388">≤ 5,000 writes/s each</text></g><g data-s="7"><text class="t-s" x="16" y="428">fix 2: connections</text><text class="t-l" x="140" y="428">60 pods × 20 = 1,200</text><rect class="n-warn" x="330" y="408" width="170" height="34" rx="8"/><text class="t-s" x="415" y="429" text-anchor="middle">default max_connections 100</text><path class="ar" d="M502 425 L540 425"/><rect class="n-ok" x="544" y="408" width="160" height="34" rx="8"/><text class="t-l" x="624" y="431" text-anchor="middle">PgBouncer</text><text class="t-s" x="360" y="470" text-anchor="middle">Keep every component well below full, find the one closest to full, fix it, then the next.</text></g></svg>`, steps: ["Simulation: requests arrive at random moments at one worker; each needs 10 ms of work on average, so the worker can finish about 100 a second.", "The p99 (the time 99% of requests beat) as the worker gets busier: 92 ms at 50% busy, 152 ms at 70%, 236 ms at 80%.", "Then it bends sharply: 486 ms at 90% and 1,194 ms at 95%. The work per request never changed; requests are waiting in the queue.", "Four workers taking from one shared queue, at the same utilisation each, keep the tail much lower: 304 ms at 95%. Pooling capacity behind one queue helps.", "Past 100% the queue never drains. At toss time, team edits arrive at 13,333 a second against the 5,000 we trust one Postgres primary with: the backlog grows by 8,333 every second, 83,330 after 10 s.", "Fix the component that is closest to full: shard user_teams by user_id into 4 shards, each at or below 5,000 writes a second.", "The next one: 60 API pods with 20 connections each would open 1,200 connections against Postgres's default limit of 100, so a pooler (PgBouncer) goes in front first."], cap: "Simulated p99 against utilisation (one worker vs four sharing a queue), then the toss-time arithmetic: a backlog past 100%, 4 shards for writes, and a connection pooler." },
      how: `<h4>The arithmetic first: a fantasy app at toss time</h4>
<p>A fantasy cricket app with 10 million registered users. On a big match day most team edits happen in the 30 minutes before the toss, and a large share in the last 5:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Registered users</td><td><i>assumption</i></td><td>10,000,000</td></tr><tr><td>Daily active on a match day (20%)</td><td><i>assumption</i></td><td>2,000,000</td></tr><tr><td>Team edits per active user before the toss</td><td><i>assumption</i></td><td>5</td></tr><tr><td>Team edits in the 30 minutes before the toss</td><td>2,000,000 × 5</td><td><b>10,000,000</b></td></tr><tr><td>Average writes per second over those 30 minutes</td><td>10,000,000 ÷ 1,800 s</td><td><b>5,556</b></td></tr><tr><td>Share of edits in the last 5 minutes</td><td><i>assumption</i></td><td>40%</td></tr><tr><td>Writes per second in the last 5 minutes</td><td>10,000,000 × 40% ÷ 300 s</td><td><b>13,333</b></td></tr><tr><td>Small writes per second we trust one Postgres primary with</td><td><i>assumption</i></td><td>5,000 (assumption: load-test it)</td></tr><tr><td>Shards for team writes (each at ≤ 5,000/s)</td><td>13,333 ÷ 5,000, rounded up to a power of 2</td><td><b>4</b></td></tr><tr><td>API pods at peak</td><td><i>assumption</i></td><td>60</td></tr><tr><td>Database connections per pod (default pool size)</td><td><i>assumption</i></td><td>20</td></tr><tr><td>Connections opened to the primary</td><td>60 × 20</td><td><b>1,200</b></td></tr><tr><td>Postgres default max_connections</td><td><i>public figure: PostgreSQL documentation (default setting)</i></td><td>100</td></tr></tbody></table></div>
<p>Two decisions come straight out of the table. Team edits peak at about 13,333 writes a second, above the 5,000 we trust one primary with, so <code>user_teams</code> is sharded by <code>user_id</code> into 4 shards. And 60 pods with 20 connections each would open 1,200 connections against a default limit of 100, so a connection pooler (PgBouncer) goes in front of the database before anything else breaks.</p>
<h4>The stages, and the signal for each</h4>
<p>Each stage happens because a specific measurement says so. User counts are only rough guides.</p>`,
      flow: { title: "From one server to 10 million users", steps: [
        { t: "1 server", d: "App and Postgres on one machine, with backups. Right for the first thousands of users. <b>Move on when</b> app and database fight for CPU or memory." },
        { t: "Separate DB", d: "Database on its own machine, scaled up (more RAM so the working set fits in memory). <b>Move on when</b> one app server is busy most of the time." },
        { t: "LB + stateless app", d: "A load balancer and 2→N identical app servers (Core 4, lesson 3). Sessions go to Redis or signed tokens so any server can serve any request. <b>Move on when</b> database reads or p99 latency climb." },
        { t: "Cache, CDN, replicas", d: "Cache-aside Redis for hot reads, a CDN for static files, read replicas for heavy reads (Core 4, lessons 4 and 7). <b>Move on when</b> writes saturate the primary or slow work blocks requests." },
        { t: "Queues", d: "Emails, image processing, notifications and analytics move to background workers (Core 4, lesson 10). The request path keeps only what the user waits for." },
        { t: "Shard", d: "Split the hottest, biggest table by a key that spreads load and keeps queries on one shard: user_teams by user_id, 4 shards at the numbers above (Core 4, lesson 8)." },
        { t: "Multi-region", d: "Active-passive for disaster recovery first; active-active only where latency or law demands it (Core 4, lesson 14)." }
      ] },
      deep: `<h4>Why the curve bends</h4>
<p>The share of time a worker is busy is its <b>utilisation</b>. When a request arrives at a busy worker it waits. At 50% that is rare and short; at 90% most arrivals find a queue, and each queued request also delays everyone behind it. Average waiting time grows roughly like utilisation ÷ (1 − utilisation): 1 at 50%, 9 at 90%, 19 at 95%. That is why capacity plans target 60–70% at peak, not 100%.</p>
<h4>Pooling beats splitting</h4>
<p>Four workers sharing one queue, each exactly as busy as the single worker, had a much lower tail:</p>
<div class="tbl"><table><thead><tr><th>Utilisation</th><th>1 worker: p99</th><th>4 workers sharing one queue: p99</th></tr></thead><tbody><tr><td>50%</td><td>91.8 ms</td><td><b>47.5 ms</b></td></tr><tr><td>70%</td><td>151.7 ms</td><td><b>55.1 ms</b></td></tr><tr><td>80%</td><td>235.9 ms</td><td><b>70.2 ms</b></td></tr><tr><td>90%</td><td>485.7 ms</td><td><b>127.0 ms</b></td></tr><tr><td>95%</td><td>1,193.8 ms</td><td><b>304.0 ms</b></td></tr></tbody></table></div>
<p>With a shared queue, a slow request delays only its own worker while the others keep draining. This is why one load balancer in front of many pods beats pinning users to servers, and why a small number of large pools often beats many small ones.</p>
<h4>Database scaling, in order of cost</h4>
<ol>
<li>Fix queries and indexes (often 10–100× for free).</li>
<li>Scale up the machine.</li>
<li>Pool connections: pods × pool size exhausts Postgres long before CPU, as the table showed.</li>
<li>Read replicas, accepting replication lag; send a user's reads to the primary just after they write.</li>
<li>Cache.</li>
<li>Move a group of tables to its own database.</li>
<li>Shard. Cross-shard joins and transactions become application problems, so it comes last.</li>
</ol>
<h4>Choosing the shard key</h4>
<p><code>user_id</code> spreads per-user data evenly. <code>match_id</code> would be a disaster for a contests table: one final is one shard. Name the hot-key risk and the fix (split the key, cache it, isolate the tenant).</p>`,
      prod: `<p>Real scaling decisions come from dashboards. For resources, watch utilisation, saturation (queue length) and errors; for services, request rate, errors and duration. The first thing to break in most web apps is the database: connections and slow queries, not CPU.</p>
<p>Sports traffic arrives in minutes, while autoscaling reacts in minutes too. Pre-scale before known events (toss, kick-off), load-test at twice last season's peak, and shed load gracefully: serve cached scores and turn off non-essential features before the core path fails. Above all, keep utilisation at peak well under the bend in the curve.</p>
<div class="say"><b>Say it in an interview:</b> "I'd start simple: stateless services behind a load balancer, Postgres with a replica, Redis for hot reads. At 10 million users the first thing to break is team edits at toss time: about 13,333 writes a second against roughly 5,000 per primary, so that one table is sharded by user_id into 4, with PgBouncer in front because 60 pods would otherwise open 1,200 connections. Everything else stays simple, and I keep peak utilisation around 70% because p99 explodes past 80."</div>
<p><b>Next:</b> every stage above trades something away: freshness for speed, simplicity for scale. The next lesson gives you the vocabulary to say those trade-offs precisely, and the diagram habits that make them visible.</p>`,
      quiz: [
        { q: "A service runs at 90% utilisation at peak and its p99 is too high. The work per request has not changed. What is the most direct fix?", o: ["Rewrite it in a faster language", "Add capacity so peak utilisation drops to about 60–70%: queueing delay, not work, is what grew", "Add a retry policy", "Increase the request timeout"], a: 1, why: "In the simulation the same 10 ms of work had a p99 of about 92 ms at 50% busy and about 486 ms at 90%. The extra time is waiting in a queue." },
        { q: "60 pods each open a pool of 20 database connections. Postgres's default max_connections is 100. What fails first?", o: ["CPU on the database", "New connections are refused long before CPU is busy; add a connection pooler such as PgBouncer", "The load balancer", "Disk space"], a: 1, why: "60 × 20 = 1,200 connections. Connection limits are usually the first database limit a growing fleet hits." },
        { q: "Why is <code>match_id</code> a poor shard key for a fantasy contests table?", o: ["It is not unique", "One big match puts most traffic on one shard: a hot key", "It is a string", "It changes over time"], a: 1, why: "A good shard key spreads load evenly. Traffic concentrates on the final, so its shard melts while others idle." }
      ]
    },
    {
      t: "Trade-off vocabulary, seniority signals and drawing clear diagrams",
      zero: `<p>In the last lesson each scaling step gave something up to get something. Interviewers grade how precisely you say that. Here is the same decision about a sports news feed, said two ways. The numbers come from a fan-out count on a synthetic follow graph of 50,000 users (Question 3):</p>
<div class="worked"><b>Mid-level:</b> "I'd use fan-out on write because it's faster for reads, and maybe handle celebrities differently."<br><br><b>Senior:</b> "I choose fan-out on write, because reads outnumber posts ten to one, so a feed open becomes one inbox read. The cost is the biggest account: one post from it is 49,718 inbox writes. I bound that by pulling authors with 10,000+ followers at read time: the worst single post drops to 9,936 writes and total writes fall 26%, but reads become 19× more lookups. If posting grew faster than reading, I'd lower the threshold."</div>
<p>Both chose the same design. The second answer names what is gained, what it costs in numbers, how the cost is limited, and what would change the decision. That four-part sentence is the skill this lesson teaches, along with the words to fill it and the diagram that shows it.</p>
<div class="formula">I choose A over B because [requirement or number]. The cost is [downside, quantified], which I limit with [mitigation]. If [condition] changes, I'd switch to B.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 458" role="img" aria-label="Step-by-step: the four-part trade-off sentence for a news feed, then the same URL shortener drawn badly and drawn clearly in layers"><text class="t-s" x="14" y="20">One decision, the senior way: fan-out on write for a sports news feed (50,000-user follow graph)</text><g data-s="1"><rect class="n-ai" x="14" y="34" width="164" height="128" rx="8"/><text class="t-l" x="26" y="58">1  Choose</text><text class="t-s" x="26" y="82">fan-out on write,</text><text class="t-s" x="26" y="100">because reads outnumber</text><text class="t-n" x="26" y="118">posts 10 to 1</text><text class="t-s" x="26" y="136">feed open: one inbox read</text></g><g data-s="2"><path class="ar" d="M179 98 L187 98"/><rect class="n-warn" x="190" y="34" width="164" height="128" rx="8"/><text class="t-l" x="202" y="58">2  Cost</text><text class="t-s" x="202" y="82">biggest account:</text><text class="t-n" x="202" y="100">1 post = 49,718</text><text class="t-n" x="202" y="118">inbox writes</text></g><g data-s="3"><path class="ar" d="M355 98 L363 98"/><rect class="n-ok" x="366" y="34" width="164" height="128" rx="8"/><text class="t-l" x="378" y="58">3  Limit</text><text class="t-s" x="378" y="82">pull authors with</text><text class="t-n" x="378" y="100">10,000+ followers</text><text class="t-n" x="378" y="118">worst post: 9,936</text><text class="t-s" x="378" y="136">total writes −26%,</text><text class="t-s" x="378" y="154">reads 19× more lookups</text></g><g data-s="4"><path class="ar" d="M531 98 L539 98"/><rect class="n" x="542" y="34" width="164" height="128" rx="8"/><text class="t-l" x="554" y="58">4  Switch if</text><text class="t-s" x="554" y="82">posting grows faster</text><text class="t-s" x="554" y="100">than reading:</text><text class="t-n" x="554" y="118">lower the threshold</text></g><g data-s="5"><rect class="zone" x="8" y="192" width="340" height="250" rx="8"/><text class="t-s" x="16" y="208">Hard to follow</text><rect class="n" x="30" y="232" width="80" height="46" rx="8"/><text class="t-b" x="70" y="260" text-anchor="middle">API</text><rect class="n" x="220" y="222" width="90" height="46" rx="8"/><text class="t-b" x="265" y="250" text-anchor="middle">Service</text><rect class="n" x="130" y="302" width="80" height="46" rx="8"/><text class="t-b" x="170" y="330" text-anchor="middle">Kafka</text><rect class="n" x="30" y="362" width="80" height="46" rx="8"/><text class="t-b" x="70" y="390" text-anchor="middle">DB</text><rect class="n" x="240" y="352" width="80" height="46" rx="8"/><text class="t-b" x="280" y="380" text-anchor="middle">Cache</text><path class="ar" d="M110 250 L216 242"/><path class="ar" d="M260 268 L190 298"/><path class="ar" d="M150 348 L90 358"/><path class="ar" d="M70 358 L70 282"/><path class="ar" d="M210 322 L276 348"/><path class="ar" d="M280 348 L280 272"/><text class="t-s" x="178" y="434" text-anchor="middle">no direction, no numbers, every arrow alike</text></g><g data-s="6"><rect class="zone" x="364" y="192" width="348" height="250" rx="8"/><text class="t-s" x="372" y="208">Easy to follow: drawn in layers</text><rect class="n" x="372" y="280" width="62" height="46" rx="8"/><text class="t-b" x="403" y="299" text-anchor="middle">Clients</text><text class="t-s" x="403" y="315" text-anchor="middle">1 GET</text><path class="ar" d="M434 303 L442 303"/><rect class="n" x="446" y="280" width="52" height="46" rx="8"/><text class="t-b" x="472" y="299" text-anchor="middle">CDN</text><text class="t-s" x="472" y="315" text-anchor="middle">60 s</text><path class="ar" d="M498 303 L506 303"/><rect class="n-ai" x="510" y="280" width="82" height="46" rx="8"/><text class="t-b" x="551" y="299" text-anchor="middle">Redirect</text><text class="t-s" x="551" y="315" text-anchor="middle">11,574/s</text></g><g data-s="7"><rect class="n-ok" x="618" y="224" width="86" height="46" rx="8"/><text class="t-b" x="661" y="243" text-anchor="middle">Cache</text><text class="t-s" x="661" y="259" text-anchor="middle">50 GB</text><path class="ar" d="M592 294 L614 257"/><text class="t-s" x="600" y="268" text-anchor="end">2 hit</text><rect class="n" x="618" y="332" width="86" height="46" rx="8"/><text class="t-b" x="661" y="351" text-anchor="middle">KV store</text><text class="t-s" x="661" y="367" text-anchor="middle">9 TB</text><path class="ar" d="M592 312 L614 347"/><text class="t-s" x="600" y="350" text-anchor="end">3 miss</text></g><g data-s="8"><path class="ar-d" d="M551 326 L551 360"/><rect class="n" x="510" y="364" width="82" height="46" rx="8"/><text class="t-b" x="551" y="383" text-anchor="middle">Click log</text><text class="t-s" x="551" y="399" text-anchor="middle">async</text><text class="t-s" x="538" y="434" text-anchor="middle">left to right · solid = user waits · dashed = async</text></g></svg>`, steps: ["The trade-off sentence, part 1: name the choice and the number behind it. Fan-out on write, because reads outnumber posts ten to one, so opening a feed is one inbox read.", "Part 2: the cost, quantified. One post from the biggest account is 49,718 inbox writes.", "Part 3: how the cost is limited. Authors with 10,000+ followers are pulled at read time: the worst post drops to 9,936 writes and total writes fall 26%, but reads become 19× more lookups.", "Part 4: what would change the decision. If posting grew faster than reading, lower the threshold. Mid-level answers usually stop after part 1.", "Diagrams are graded the same way. This URL shortener has boxes about ideas, arrows in every direction and no numbers: hard to follow.", "The clear version is drawn in layers. First the skeleton, left to right, with the peak numbers on the boxes: clients, the CDN (60 s), the redirect service at 11,574 requests a second.", "Then each box a requirement needs, with numbered steps: 2, a hit in the 50 GB cache; 3, on a miss, the 9 TB key-value store.", "Asynchronous work flows down with a dashed arrow: clicks go to a log, so the user never waits for it."], cap: "The four-part trade-off sentence (choice, cost, limit, switch) with the news feed's real fan-out numbers, then the URL shortener drawn badly and drawn clearly, layer by layer." },
      how: `<h4>The vocabulary, with where each idea is taught</h4>
<div class="tbl"><table><thead><tr><th>Term</th><th>Plain meaning</th><th>Use it like</th></tr></thead><tbody>
<tr><td>Strong consistency</td><td>Every read sees the latest committed write (Core 4, lesson 9)</td><td>"Seat state must be strongly consistent."</td></tr>
<tr><td>Eventual consistency</td><td>Copies agree once writes stop; reads may be stale for a while</td><td>"Like counts can lag a few seconds."</td></tr>
<tr><td>Read-your-writes</td><td>A user always sees their own changes</td><td>"The author's reads go to the primary for 5 s."</td></tr>
<tr><td>CAP / PACELC</td><td>During a network split, choose consistency or availability; otherwise, latency or consistency (Core 4, lesson 9)</td><td>"On a split, booking refuses; scores serve stale."</td></tr>
<tr><td>p50 / p99</td><td>Median and 99th-percentile latency</td><td>"p99 under 200 ms; the tail matters for fan-out."</td></tr>
<tr><td>SLO</td><td>Internal target for a measured indicator (Core 4, lesson 14)</td><td>"99.95% of redirects succeed over 30 days."</td></tr>
<tr><td>Delivery semantics</td><td>At-most-once, at-least-once, effectively-once (Core 4, lesson 10)</td><td>"At-least-once plus idempotent consumers."</td></tr>
<tr><td>Backpressure</td><td>Slowing producers when consumers fall behind</td><td>"Bounded queue; 429 when full."</td></tr>
<tr><td>Amplification</td><td>Extra work per logical operation</td><td>"One post becomes 49,718 inbox writes."</td></tr>
</tbody></table></div>
<h4>Availability is arithmetic</h4>
<p>"Nines" translate into minutes, and minutes are easier to argue about:</p>
<div class="tbl"><table><thead><tr><th>Availability</th><th>Downtime allowed per 30 days</th><th>Per year</th></tr></thead><tbody><tr><td>99%</td><td>432 min (7.2 h)</td><td>5,256 min (87.6 h)</td></tr><tr><td>99.9%</td><td>43.2 min</td><td>526 min (8.8 h)</td></tr><tr><td>99.95%</td><td>21.6 min</td><td>263 min (4.4 h)</td></tr><tr><td>99.99%</td><td>4.3 min</td><td>52.6 min</td></tr><tr><td>99.999%</td><td>0.4 min</td><td>5.3 min</td></tr></tbody></table></div>
<p>Dependencies multiply. A request that calls five services in a row, each at 99.9%, succeeds only 99.50% of the time: about 216 minutes of failure a month instead of 43. Two redundant copies at 99% each, where either can serve, reach 99.99%: about 4.3 minutes. That is the argument for fewer synchronous hops and for redundancy, in one line each.</p>
<h4>Seven rules for a clear diagram</h4>
<ol>
<li>Requests flow left to right; asynchronous work flows down.</li>
<li>Name the role, then the technology: "Cache (Redis)".</li>
<li>Solid arrows for what the user waits for, dashed for asynchronous.</li>
<li>Numbers from your estimate on boxes and arrows.</li>
<li>Number the steps of the main flow and walk them out loud.</li>
<li>Group with dashed zones (region, async pipeline); keep to 8–14 boxes.</li>
<li>Draw in layers: skeleton first, then add each box when a requirement demands it.</li>
</ol>`,
      deep: `<h4>How levels are judged</h4>
<p>Companies publish little about their rubrics, and wording varies. The pattern below is a synthesis of what interviewers commonly describe, not any one company's document.</p>
<div class="tbl"><table><thead><tr><th>Dimension</th><th>Mid-level</th><th>Senior</th><th>Staff</th></tr></thead><tbody>
<tr><td>Scoping</td><td>Answers questions when asked</td><td>Drives requirements, states assumptions, cuts scope</td><td>Reframes the problem around the business constraint</td></tr>
<tr><td>Estimates</td><td>Computes them when asked</td><td>Uses them to justify each choice</td><td>Spots the one number that changes the whole design</td></tr>
<tr><td>Depth</td><td>Goes deep when prompted</td><td>Picks the hard part and goes deep unprompted</td><td>Deep in several areas, knows internals and history</td></tr>
<tr><td>Trade-offs</td><td>Names some</td><td>Names, quantifies, chooses, mitigates</td><td>Adds cost, team and migration path</td></tr>
<tr><td>Operations</td><td>Mentions monitoring if asked</td><td>Raises failures, SLOs and rollout unprompted</td><td>Blast radius, multi-region, capacity planning</td></tr>
</tbody></table></div>
<p>Most senior signals are behaviours, not knowledge: driving, quantifying, choosing and raising failures first. You can show all four on a problem you have never seen.</p>
<h4>Precision traps</h4>
<ul>
<li>"CAP: pick two of three." Network splits are not optional, so the real choice is consistency or availability <i>during</i> a split.</li>
<li>"Exactly-once delivery." Not possible over an unreliable network in general; say "effectively-once processing" through idempotency or transactions, as Questions 5 and 9 show with real counts.</li>
<li>"NoSQL scales, SQL doesn't." Say which access pattern or write rate motivates the store.</li>
</ul>
<h4>Choosing the diagram type</h4>
<p>The architecture diagram is always needed. For the deep dive, pick the type that shows the risk: a <b>sequence diagram</b> for a protocol with a callback (payment plus webhook), a <b>state machine</b> for anything that must not be in two states at once (seat FREE → HELD → BOOKED), a <b>data-structure sketch</b> for a trie, a ring or a grid. Mark which transitions must be idempotent and what a duplicate event does.</p>`,
      prod: `<p>At work, trade-offs are recorded as "alternatives considered" in design docs and as short architecture decision records (decision, context, consequences). Writing a three-line record after each mock trains the four-part sentence.</p>
<p>Interviewers often probe one trade-off three levels down: "Why eventual consistency?" → "What does the user see during the lag?" → "How would you know the lag got bad?" Prepare the chain for each choice: the visible effect, the metric (replica lag in seconds, consumer lag in messages), and the alert.</p>
<p>Practise drawing on the tool you will be interviewed on (often Excalidraw or a shared whiteboard). Build a personal set of boxes you can recreate in three minutes, talk while you draw, and when the board gets messy, spend one minute on a clean final version: it is often what the hiring committee sees.</p>
<div class="say"><b>Say it in an interview:</b> "Solid arrows are what the user waits for, dashed ones are asynchronous, and the numbers are peak loads from my estimate. I chose push fan-out because reads dominate; the cost is write amplification on big accounts, which I cap by pulling them at read time. If that changes, the threshold moves."</div>
<p><b>Next:</b> the 16 classic designs below. Work through them in order with a 45-minute timer, using the phases from lesson 1, the modelling from lesson 2, the scaling steps from lesson 3 and the trade-off sentence from this lesson.</p>`,
      quiz: [
        { q: "Five services are called in sequence on every request, each 99.9% available. Roughly what availability does the request see?", o: ["99.9%", "About 99.5%, roughly five times the downtime of one service", "99.99%", "95%"], a: 1, why: "Serial availabilities multiply: 0.999⁵ ≈ 0.995. Each synchronous hop adds its failures to yours, which is a numeric argument for fewer hops or for making some of them asynchronous." },
        { q: "Which statement about CAP is precise?", o: ["Pick any two of consistency, availability and partition tolerance", "When the network splits, a system must choose between staying consistent and staying available", "SQL databases are CP and NoSQL databases are AP", "CAP means you cannot have low latency"], a: 1, why: "Partitions happen whether you like it or not, so the choice only exists during one. Product-level choices differ per feature: booking refuses, scores serve stale." },
        { q: "On a design diagram, what is the most useful meaning for solid vs dashed arrows?", o: ["Internal vs external services", "What the user waits for (synchronous) vs asynchronous work", "New vs existing components", "Reads vs writes"], a: 1, why: "It answers at a glance which components sit on the latency path and which can fail without the user noticing immediately." }
      ]
    }
  ],
  questions: [
    {
      q: "Design a URL shortener (like bit.ly)",
      l: "system design",
      src: "Classic · System design #1",
      a: `<h4>What they are testing</h4>
<p>The warm-up classic. Can you run the whole loop cleanly on a small problem: requirements, estimates that conclude "reads dominate", a crisp API, and one real deep dive (unique code generation), plus caching, hot links and abuse? Lesson 1 walks this exact answer minute by minute; seniors finish the basics in about 15 minutes and spend the rest on codes, caching and takedown.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Functional: create a short code for a long URL (optional custom alias and expiry), redirect, basic click stats. Non-functional: redirect p99 under 50 ms worldwide; 99.99% availability for redirects, because a dead link breaks someone's campaign; a code never points to the wrong URL; a new link works within a second; private codes are not guessable.</p>
<p><b>Estimates</b>, line by line:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>New links per month</td><td><i>assumption</i></td><td>100,000,000</td></tr><tr><td>New links per day</td><td>100,000,000 ÷ 30</td><td><b>3,333,333</b></td></tr><tr><td>Average writes per second</td><td>3,333,333 ÷ 86,400 s</td><td><b>38.6</b></td></tr><tr><td>Peak-to-average factor</td><td><i>assumption</i></td><td>3×</td></tr><tr><td>Peak writes per second</td><td>38.6 × 3</td><td><b>116</b></td></tr><tr><td>Reads per write (redirects per new link)</td><td><i>assumption</i></td><td>100 : 1</td></tr><tr><td>Average redirects per second</td><td>38.6 × 100</td><td><b>3,858</b></td></tr><tr><td>Peak redirects per second</td><td>3,858 × 3</td><td><b>11,574</b></td></tr><tr><td>Bytes per stored link (code, long URL, owner, dates)</td><td><i>assumption</i></td><td>500 bytes</td></tr><tr><td>Links per year</td><td>100,000,000 × 12</td><td><b>1,200,000,000</b></td></tr><tr><td>Links after 5 years</td><td>1,200,000,000 × 5</td><td><b>6,000,000,000</b></td></tr><tr><td>Storage after 5 years</td><td>6,000,000,000 × 500 bytes</td><td><b>3.0 TB</b></td></tr><tr><td>… with 3 replicas</td><td>3.0 TB × 3</td><td><b>9.0 TB</b></td></tr><tr><td>Codes available with 7 base62 characters</td><td>62⁷</td><td><b>3,521,614,606,208</b></td></tr><tr><td>Years to use them all</td><td>3,521,614,606,208 ÷ 1,200,000,000 per year</td><td><b>2,935</b></td></tr><tr><td>Cache for last month&#x27;s links (the hot set)</td><td>100,000,000 × 500 bytes</td><td><b>50.0 GB</b></td></tr><tr><td>Click events, 100 bytes each, average</td><td>3,858/s × 100 bytes</td><td><b>386 KB/s</b></td></tr></tbody></table></div>
<p>Conclusion: 116 writes a second is trivial; 11,574 redirects a second is cache-friendly because codes never change; 9.0 TB needs a horizontally scalable key-value store but nothing exotic; codes will not run out.</p>
<p><b>API.</b></p>
<ul>
<li><code>POST /v1/links</code> with <code>Idempotency-Key</code>, body <code>{long_url, alias?, expires_at?}</code> → 201 <code>{code, short_url}</code>; 409 if the alias is taken; 400 for an invalid or blocked URL; 429 over quota.</li>
<li><code>GET /{code}</code> → 302 with <code>Location</code>; 404 unknown; 410 expired. A 301 is cached by browsers forever, which saves load but kills accurate stats and slows takedown.</li>
<li><code>GET /v1/links?cursor=…</code> for "my links" (cursor pagination, lesson 2) and <code>GET /v1/links/{code}/stats</code>.</li>
</ul>
<p><b>Data model.</b> <code>links(code PK, long_url, owner_id, created_at, expires_at, disabled)</code>, read only by <code>code</code>: a key-value or wide-column store (DynamoDB, Cassandra) partitioned by code, or Postgres plus a cache. A secondary index <code>(owner_id, created_at, code)</code> serves "my links". Clicks are events, not columns on this row.</p>
<p><b>High-level design</b> (diagram below). Redirects: CDN edge → redirect service → Redis → links store on a miss. Creates: API → code generator → conditional insert. Every redirect emits a click event to a log; a stream job aggregates into an analytics store.</p>
<p><b>Deep dive 1: unique codes.</b> Hashing the URL dedupes for free but truncation collides. Random 7-character codes with insert-if-absent are simple and unguessable. The run in lesson 1 inserted 200,000 random codes into a deliberately tiny 4-character space and counted 1,354 collisions against a birthday-formula prediction of 1,354. The per-insert collision chance is stored ÷ space, so at 6,000,000,000 links in 62⁷ it is 0.17%: one retry. For zero retries, servers lease blocks of a counter and scramble each value with a keyed permutation before base62 encoding (the code below).</p>
<p><b>Deep dive 2: caching and hot links.</b> Codes are immutable, so caching is safe: cache-aside in Redis for last month's links (50.0 GB), plus a 60-second CDN cache on hot codes so a viral match-highlight link is served at the edge. Cache "not found" for 60 s too, so enumeration attempts never reach the store.</p>
<p><b>Failure handling.</b> Redis down: the store serves misses from replicas while the cache warms. The click pipeline is never on the redirect path: buffer locally and drop clicks before you drop redirects. A phishing report: set <code>disabled</code>, purge Redis and the CDN key; with 302 and a 60 s edge time, the link is dead within about a minute. Scan URLs against a malware list at create time and rate-limit creates per user and IP.</p>
<h4>Trade-offs</h4>
<ul>
<li>302 (stats, fast takedown) vs 301 (less load, browsers cache forever).</li>
<li>Hash vs random vs counter: dedup vs simplicity vs zero collisions; guessability matters for private links.</li>
<li>Key-value store (one access pattern, simple scaling) vs Postgres plus cache (one familiar database; fine at 9.0 TB).</li>
<li>Asynchronous click counting: redirects stay fast, stats arrive seconds late.</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li><code>UPDATE links SET clicks = clicks + 1</code> on every redirect: a locked hot row on the viral link.</li>
<li>Truncated hashes with no collision check.</li>
<li>Ten minutes of bandwidth maths for a system with 116 writes a second.</li>
<li>Forgetting expiry, abuse and takedown, which are the real operational problems.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 320" role="img" aria-label="URL shortener architecture with estimated loads"><rect class="n" x="10" y="120" width="96" height="50" rx="8"/><text class="t-b" x="58" y="141" text-anchor="middle">Clients</text><text class="t-s" x="58" y="157" text-anchor="middle">browsers, apps</text><rect class="n" x="128" y="120" width="112" height="50" rx="8"/><text class="t-b" x="184" y="141" text-anchor="middle">CDN edge</text><text class="t-s" x="184" y="157" text-anchor="middle">hot codes, 60 s</text><rect class="n" x="262" y="120" width="160" height="50" rx="8"/><text class="t-b" x="342" y="141" text-anchor="middle">Redirect service</text><text class="t-s" x="342" y="157" text-anchor="middle">11,574 req/s peak</text><rect class="n-ai" x="460" y="40" width="140" height="50" rx="8"/><text class="t-b" x="530" y="61" text-anchor="middle">Cache (Redis)</text><text class="t-s" x="530" y="77" text-anchor="middle">50 GB hot set</text><rect class="n-ok" x="460" y="130" width="140" height="50" rx="8"/><text class="t-b" x="530" y="151" text-anchor="middle">Links store (KV)</text><text class="t-s" x="530" y="167" text-anchor="middle">9 TB at 5 years</text><rect class="n" x="262" y="222" width="160" height="50" rx="8"/><text class="t-b" x="342" y="243" text-anchor="middle">Create API</text><text class="t-s" x="342" y="259" text-anchor="middle">116 writes/s peak</text><rect class="n-fde" x="262" y="30" width="140" height="50" rx="8"/><text class="t-b" x="332" y="51" text-anchor="middle">Click events</text><text class="t-s" x="332" y="67" text-anchor="middle">386 KB/s, Kafka</text><rect class="n" x="110" y="30" width="130" height="50" rx="8"/><text class="t-b" x="175" y="51" text-anchor="middle">Stats store</text><text class="t-s" x="175" y="67" text-anchor="middle">ClickHouse</text><path class="ar" d="M106 145 L124 145"/><path class="ar" d="M240 145 L258 145"/><path class="ar" d="M422 132 L456 72"/><path class="ar" d="M422 150 L456 155"/><path class="ar" d="M58 170 L58 247 L258 247"/><path class="ar" d="M422 247 L530 247 L530 184"/><path class="ar-d" d="M332 120 L332 84"/><path class="ar-d" d="M262 55 L244 55"/><text class="t-m" x="184" y="112" text-anchor="middle">GET /{code}</text><text class="t-m" x="128" y="240" text-anchor="middle">POST /v1/links</text><text class="t-s" x="446" y="116">1 cache</text><text class="t-s" x="452" y="188" text-anchor="end">2 on miss</text><text class="t-s" x="536" y="210">insert if absent</text><text class="t-s" x="360" y="306" text-anchor="middle">100,000,000 links/month · 3,858 redirects/s average · 62⁷ = 3.5 trillion codes</text></svg>`, cap: "Redirects (top row) go CDN → redirect service → cache → store; creates (bottom) insert a new code only if it is absent; click events leave asynchronously (dashed) so they never slow a redirect. Numbers are from the estimate table." },
      code: [{ t: "Base62 encoding and the keyed permutation for counter-based codes (run in lesson 1)", lang: "Python", src: String.raw`ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"   # 62 symbols


def encode(n: int) -> str:
    """Integer -> base62 string. 0 -> '0'."""
    if n == 0:
        return ALPHABET[0]
    out = []
    while n:
        n, r = divmod(n, 62)
        out.append(ALPHABET[r])
    return "".join(reversed(out))


def decode(s: str) -> int:
    n = 0
    for ch in s:
        n = n * 62 + ALPHABET.index(ch)
    return n


def random_code(k: int, rng: random.Random) -> str:
    return "".join(rng.choice(ALPHABET) for _ in range(k))

SPACE7 = 62 ** 7
KEY = b"demo-secret-key"


def _round(x: int, i: int) -> int:
    h = hashlib.sha256(KEY + bytes([i]) + x.to_bytes(4, "big")).digest()
    return int.from_bytes(h[:4], "big") & ((1 << 21) - 1)


def permute(n: int) -> int:
    """Keyed bijection on [0, 62^7): a 4-round Feistel network on 42 bits,
    re-applied ('cycle walking') until the result falls inside the 7-character space."""
    x = n
    while True:
        left, right = x >> 21, x & ((1 << 21) - 1)
        for i in range(4):
            left, right = right, left ^ _round(right, i)
        x = (left << 21) | right
        if x < SPACE7:
            return x` }],
      follow: ["How do you stop people enumerating private links? → Random or permuted codes of 8+ characters, negative caching, per-IP limits on 404s, and authentication for private links.", "A link is reported as phishing. How fast can you kill it? → Set the disabled flag, purge Redis and the CDN key; with 302 and a 60 s edge time it is dead within about a minute.", "How would you serve 1B redirects a day in 5 regions? → Replicate the store to every region, regional Redis, CDN in front; creates go to the home region and replicate asynchronously.", "Why not one Postgres instance? → It handles the writes easily; the real constraints are global read latency and availability, solved by replicas, cache and edge."]
    },
    {
      q: "Design a distributed rate limiter",
      l: "system design",
      src: "Classic · System design #2",
      a: `<h4>What they are testing</h4>
<p>Where the limiter lives, how many gateway nodes share one counter correctly without adding much latency, what happens when the counter store fails, and how clients learn they were limited. The algorithms themselves (fixed window, sliding window, token bucket, leaky bucket) are taught in Core 4, lesson 11; here you choose one in a sentence and spend the time on the distributed part.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Limit requests per key (API key, user, IP, or tenant plus route), e.g. free tier 100 a minute, paid 2,000 a minute with bursts. Rules change without deploys. Added latency under 2 ms at p99. Accurate within a few percent. The limiter must never take the API down.</p>
<p><b>Estimates</b>, line by line:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>API requests per second at peak</td><td><i>assumption</i></td><td>50,000</td></tr><tr><td>Gateway pods</td><td><i>assumption</i></td><td>40</td></tr><tr><td>Requests per pod</td><td>50,000 ÷ 40</td><td><b>1,250</b></td></tr><tr><td>Limiter checks per second (one per request)</td><td>same as requests</td><td><b>50,000</b></td></tr><tr><td>Simple operations per second one Redis shard handles</td><td><i>assumption</i></td><td>100,000 (assumption: load-test it)</td></tr><tr><td>Target utilisation per shard (room for hot keys)</td><td><i>assumption</i></td><td>30%</td></tr><tr><td>Shards needed</td><td>50,000 ÷ (100,000 × 30%)</td><td><b>2</b></td></tr><tr><td>Bytes per bucket (key, tokens, timestamp, overhead)</td><td><i>assumption</i></td><td>64 bytes</td></tr><tr><td>Active keys (users, API keys, IPs)</td><td><i>assumption</i></td><td>10,000,000</td></tr><tr><td>Memory for all buckets</td><td>10,000,000 × 64 bytes</td><td><b>640 MB</b></td></tr><tr><td>Tokens leased per Redis call (batching option)</td><td><i>assumption</i></td><td>100</td></tr><tr><td>Redis calls per second with leasing</td><td>50,000 ÷ 100</td><td><b>500</b></td></tr></tbody></table></div>
<p>Conclusion: the load and the memory are small. The hard parts are atomicity across 40 pods, hot keys and the failure policy.</p>
<p><b>API.</b> Internal: <code>allow(key, cost=1) → {allowed, remaining, reset_after_ms}</code>, called by gateway middleware. External: rejected requests get 429 with <code>Retry-After</code> and remaining-quota headers. Admin: <code>PUT /v1/limits/{tier}/{route} {rate, burst}</code>.</p>
<p><b>Data model.</b> One Redis hash per bucket, <code>rl:{tenant}:{route} → {tokens, ts}</code>, with a time-to-live so idle keys disappear. Rules live in Postgres or etcd, pushed to gateways and cached in memory.</p>
<p><b>High-level design.</b> A coarse per-IP limit at the edge (CDN or web application firewall), then a token bucket per user or tenant in the gateway, after authentication. Token bucket because it allows controlled bursts (bucket size) at a sustained rate (refill), with two numbers per key.</p>
<p><b>Deep dive 1: atomicity, measured.</b> Eight threads stood in for gateway pods, each sending 100 requests at once against one shared bucket of 100 tokens, with a 0.2 ms simulated network hop per store call:</p>
<div class="tbl"><table><thead><tr><th>How the pods take a token</th><th>Allowed (limit 100), 3 runs</th><th>Store calls, 3 runs</th></tr></thead><tbody><tr><td>GET, decide in the pod, SET (two round trips)</td><td><b>512</b>, <b>562</b>, <b>555</b></td><td>1,312, 1,362, 1,355</td></tr><tr><td>One atomic script per request</td><td><b>100</b>, <b>100</b>, <b>100</b></td><td>800, 800, 800</td></tr><tr><td>Atomic lease of 10 tokens, spend locally</td><td><b>100</b>, <b>100</b>, <b>100</b></td><td>18, 18, 18</td></tr></tbody></table></div>
<p>The naive version lets pods read the same token count before either writes, so it admitted 512, 562 and 555 requests in three runs against a limit of 100. Running read, refill, take and write as one Lua script inside Redis (which executes one script at a time) admitted exactly 100. Use the Redis server's clock inside the script, not each pod's clock, so clock skew cannot mint tokens.</p>
<p><b>Deep dive 2: latency and hot keys.</b> Every check is one round trip (assume about 0.5 ms in the same zone; measure it). One huge tenant on one key makes one Redis shard hot. Leasing fixes both: a pod atomically takes 10–100 tokens at a time and spends them locally. In the run, leases of 10 cut store calls from 800 to 18 with exactly 100 admitted; the cost is slight unfairness between pods near the limit.</p>
<p><b>Deep dive 3: multi-region.</b> A truly global counter would need a cross-region round trip (tens to over 100 ms) per request. Split the quota per region by traffic share and rebalance every few seconds asynchronously.</p>
<p><b>Failure handling.</b> Redis slow or down (5 ms timeout): <b>fail open</b> for ordinary API traffic, falling back to coarse per-pod limits; <b>fail closed</b> for limits that protect money or security (logins, OTP sends, payouts). Alert whenever fallback is active. Rules service down: gateways keep the last rules they loaded.</p>
<h4>Trade-offs</h4>
<ul>
<li>Central Redis (accurate, one round trip) vs local buckets (no latency, inaccurate with uneven traffic) vs leases (the middle).</li>
<li>Fail open (risk of overload) vs fail closed (risk of a self-inflicted outage), chosen per limit.</li>
<li>Edge limits (cheap, per IP) vs gateway limits (per user or tenant, needs authentication first): use both.</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>GET then SET from the pod: the run shows it admitting several hundred requests against a limit of 100.</li>
<li>Refilling with pod clocks.</li>
<li>Making the limiter a hard dependency, so a Redis blip becomes a full outage.</li>
<li>Rejecting without <code>Retry-After</code>, so clients retry instantly and add load.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 300" role="img" aria-label="Distributed rate limiter with estimated loads"><rect class="n" x="10" y="110" width="100" height="50" rx="8"/><text class="t-b" x="60" y="131" text-anchor="middle">Clients</text><text class="t-s" x="60" y="147" text-anchor="middle">API keys, IPs</text><rect class="n" x="130" y="110" width="110" height="50" rx="8"/><text class="t-b" x="185" y="131" text-anchor="middle">Edge / WAF</text><text class="t-s" x="185" y="147" text-anchor="middle">coarse per-IP</text><rect class="zone" x="258" y="30" width="172" height="220" rx="8"/><text class="t-s" x="266" y="44">40 gateway pods</text><rect class="n" x="272" y="60" width="150" height="50" rx="8"/><text class="t-b" x="347" y="81" text-anchor="middle">Gateway pod</text><text class="t-s" x="347" y="97" text-anchor="middle">1,250 req/s each</text><rect class="n-ai" x="272" y="160" width="150" height="50" rx="8"/><text class="t-b" x="347" y="181" text-anchor="middle">Limiter middleware</text><text class="t-s" x="347" y="197" text-anchor="middle">allow(key, cost)</text><rect class="n-ok" x="470" y="60" width="130" height="50" rx="8"/><text class="t-b" x="535" y="81" text-anchor="middle">Services</text><text class="t-s" x="535" y="97" text-anchor="middle">only allowed traffic</text><rect class="n-fde" x="470" y="160" width="130" height="50" rx="8"/><text class="t-b" x="535" y="181" text-anchor="middle">Redis cluster</text><text class="t-s" x="535" y="197" text-anchor="middle">2 shards, 640 MB</text><rect class="n" x="620" y="160" width="90" height="50" rx="8"/><text class="t-b" x="665" y="181" text-anchor="middle">Rules</text><text class="t-s" x="665" y="197" text-anchor="middle">etcd, cached</text><path class="ar" d="M110 135 L126 135"/><path class="ar" d="M240 120 L268 90"/><path class="ar" d="M347 110 L347 156"/><path class="ar" d="M422 185 L466 185"/><path class="ar" d="M422 85 L466 85"/><path class="ar-d" d="M620 185 L604 185"/><text class="t-s" x="535" y="228" text-anchor="middle">one atomic Lua call, ≈0.5 ms</text><text class="t-s" x="536" y="130" text-anchor="middle">429 + Retry-After if empty</text><text class="t-s" x="360" y="282" text-anchor="middle">50,000 checks/s · 10,000,000 active keys × 64 bytes · leasing 100 tokens cuts Redis calls to 500/s</text></svg>`, cap: "A coarse per-IP limit at the edge, then each of the gateway pods checks a token bucket in Redis with one atomic script before forwarding. Rules are pushed from etcd and cached. Numbers are from the estimate table." },
      code: [{ t: "Naive vs atomic vs leased token taking, with eight concurrent pods (the file that was run)", lang: "Python", src: String.raw`    def get(self):
        time.sleep(RTT)
        with self.lock:
            self.calls += 1
            return self.data["tokens"]

    def set(self, v):
        time.sleep(RTT)
        with self.lock:
            self.calls += 1
            self.data["tokens"] = v

    def take(self, n=1):
        """Atomic script: if tokens >= n, subtract and return n; else return what is left (0..n-1) as 0."""
        time.sleep(RTT)
        with self.lock:
            self.calls += 1
            if self.data["tokens"] >= n:
                self.data["tokens"] -= n
                return n
            got = self.data["tokens"]
            self.data["tokens"] = 0
            return got
    def pod(i):
        start.wait()
        local, empty = 0, False
        for _ in range(per_pod):
            if mode == "naive":
                t = s.get()
                if t > 0:
                    s.set(t - 1)
                    allowed[i] += 1
            elif mode == "atomic":
                if s.take(1):
                    allowed[i] += 1
            else:  # leased
                if local == 0 and not empty:
                    local = s.take(10)
                    empty = local == 0          # bucket drained: reject locally until the next refill
                if local > 0:
                    local -= 1
                    allowed[i] += 1` }],
      follow: ["How do you rate limit by cost, such as LLM tokens, rather than requests? → The same token bucket with cost = tokens; reserve an estimate up front and settle the difference after the response.", "Why not put limits only at the CDN or firewall? → Edge limits are per IP and coarse; per-user and per-tenant limits need authentication, which happens in the gateway. Use both layers.", "How do you test it? → Unit-test the bucket with a fake clock, a concurrency test like the one above, then a bursty load test asserting the admitted rate is within a few percent of the limit.", "Clients keep hammering after 429. What then? → Escalating Retry-After, block lists at the edge, and SDKs with exponential backoff and jitter."]
    },
    {
      q: "Design a news feed / timeline (fan-out on write vs fan-out on read)",
      l: "system design",
      src: "Classic · System design #3",
      a: `<h4>What they are testing</h4>
<p>The central trade-off of feeds: build each user's feed when someone posts (<b>fan-out on write</b>, "push") or assemble it when the user opens the app (<b>fan-out on read</b>, "pull"). They want both costs in numbers, a hybrid for very large accounts, and a read-heavy design with caching, ranking and pagination. Think of a sports app where fans follow clubs, players and journalists.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Follow accounts; post text and images; a home feed of followed accounts, newest or ranked; infinite scroll. Non-functional: feed load p99 under 300 ms; a new post visible to followers within about 5 seconds (eventual consistency is fine); 99.95% availability.</p>
<p><b>Estimates</b>, line by line:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Daily active users</td><td><i>assumption</i></td><td>100,000,000</td></tr><tr><td>Feed opens per user per day</td><td><i>assumption</i></td><td>10</td></tr><tr><td>Feed reads per day</td><td>100,000,000 × 10</td><td><b>1,000,000,000</b></td></tr><tr><td>Average feed reads per second</td><td>1,000,000,000 ÷ 86,400 s</td><td><b>11,574</b></td></tr><tr><td>Peak feed reads per second (3×)</td><td>11,574 × 3</td><td><b>34,722</b></td></tr><tr><td>Posts per day</td><td><i>assumption</i></td><td>10,000,000</td></tr><tr><td>Posts per second</td><td>10,000,000 ÷ 86,400 s</td><td><b>116</b></td></tr><tr><td>Average followers per poster</td><td><i>assumption</i></td><td>200</td></tr><tr><td>Fan-out on write: inbox inserts per day</td><td>10,000,000 × 200</td><td><b>2,000,000,000</b></td></tr><tr><td>… per second</td><td>2,000,000,000 ÷ 86,400 s</td><td><b>23,148</b></td></tr><tr><td>Accounts an average user follows</td><td><i>assumption</i></td><td>300</td></tr><tr><td>Fan-out on read: author lookups per second at peak</td><td>34,722 × 300</td><td><b>10,416,667</b></td></tr><tr><td>Followers of the biggest account (a star footballer)</td><td><i>assumption</i></td><td>50,000,000</td></tr><tr><td>Inbox writes per second the fan-out workers sustain</td><td><i>assumption</i></td><td>100,000</td></tr><tr><td>Time to fan out one celebrity post</td><td>50,000,000 ÷ 100,000/s</td><td><b>500 s ≈ 8.3 min</b></td></tr><tr><td>Feed cache: 500 post IDs × 8 bytes per user</td><td>100,000,000 × 500 × 8 bytes</td><td><b>400 GB</b></td></tr></tbody></table></div>
<p>Conclusion: pure push costs 23,148 inbox writes a second and one star's post takes minutes; pure pull costs 10,416,667 lookups a second at peak. Neither extreme works at this scale.</p>
<p><b>API.</b> <code>POST /v1/posts</code> with an idempotency key → 201. <code>GET /v1/feed?cursor=…&amp;limit=20</code> → items and the next cursor. <code>POST</code> and <code>DELETE /v1/follows/{account_id}</code>.</p>
<p><b>Data model.</b> <code>posts(post_id, author_id, body, media, created_at)</code> with time-ordered IDs (lesson 2); <code>posts_by_author(author_id, post_id DESC)</code>; <code>follows(follower_id, followee_id)</code> plus the reverse index <code>followers(followee_id, follower_id)</code>; inboxes in Redis: <code>feed:{user_id}</code> → the latest 500 post IDs.</p>
<p><b>High-level design.</b> Write: the post service stores the post and emits an event; fan-out workers page through the author's followers and push the post ID onto each inbox (append, trim to 500). Read: the feed service reads the inbox, merges recent posts from the few big accounts the user follows, ranks, turns IDs into full posts from a post cache, and returns a page with a cursor.</p>
<p><b>Deep dive: push vs pull vs hybrid, counted.</b> A synthetic follow graph was built: 50,000 users, each following 20–400 accounts chosen with Zipf-like popularity, so a few accounts collect most followers (the median account had 11 followers, the largest 49,718). Every account posts once a day and every user opens the feed 10 times:</p>
<div class="tbl"><table><thead><tr><th>Strategy</th><th>Inbox writes per day</th><th>Worst single post (writes)</th><th>Read lookups per day</th><th>Lookups per feed open (avg / max)</th></tr></thead><tbody><tr><td>push only</td><td>3,467,222</td><td><b>49,718</b></td><td>500,000</td><td>1.0 / 1</td></tr><tr><td>hybrid: pull authors with ≥ 10,000 followers</td><td>2,555,227</td><td><b>9,936</b></td><td>9,619,950</td><td>19.2 / 43</td></tr><tr><td>hybrid: pull authors with ≥ 3,000 followers</td><td>2,018,109</td><td><b>2,998</b></td><td>14,991,130</td><td>30.0 / 110</td></tr><tr><td>hybrid: pull authors with ≥ 1,000 followers</td><td>1,579,636</td><td><b>999</b></td><td>19,375,860</td><td>38.8 / 181</td></tr><tr><td>pull only</td><td>0</td><td><b>0</b></td><td>34,672,220</td><td>69.3 / 400</td></tr></tbody></table></div>
<p>Push keeps reads to one inbox read but one post from the biggest account costs 49,718 writes, which sets how late that post appears. Pull has no write cost but every feed open touches about 69 accounts. The hybrid bounds the worst post, at the price of more reads. The threshold is a tuning knob: set it so the slowest fan-out still finishes inside the freshness target at peak worker capacity. Also skip inboxes of users inactive for 30 days and rebuild theirs by pulling on next login.</p>
<p><b>Ranking.</b> Take about 500 candidates (inbox, pulled big accounts, recommendations), score them with a light model (recency, affinity to the author, predicted engagement), return the top 20, and cache the ranked page for a minute so scrolling is stable.</p>
<p><b>Failure handling.</b> Fan-out lag during a big match: scale workers on consumer lag, prioritise active users, and insert the author's post into their own feed synchronously (read-your-writes). A Redis node lost: inboxes are a cache, rebuilt by pulling. Deleted posts: filtered when IDs are turned into posts, so inboxes need no synchronous cleanup.</p>
<h4>Trade-offs</h4>
<ul>
<li>Push: cheap reads, write amplification. Pull: cheap writes, expensive reads. Hybrid: bounded worst case, extra complexity at the threshold.</li>
<li>IDs in inboxes (small, needs hydration) vs full posts (one read, huge memory, painful edits).</li>
<li>Ranked vs chronological: engagement vs predictability and lower compute.</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Pure push with no plan for a 50,000,000-follower account, or pure pull with no estimate of the merge cost.</li>
<li>Treating the inbox cache as the source of truth.</li>
<li>Offset pagination on a feed that changes every second.</li>
<li>Fanning out synchronously inside the post request.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 350" role="img" aria-label="News feed with hybrid fan-out and estimated loads"><rect class="n" x="10" y="40" width="110" height="50" rx="8"/><text class="t-b" x="65" y="61" text-anchor="middle">Authors</text><text class="t-s" x="65" y="77" text-anchor="middle">116 posts/s</text><rect class="n" x="150" y="40" width="130" height="50" rx="8"/><text class="t-b" x="215" y="61" text-anchor="middle">Post service</text><text class="t-s" x="215" y="77" text-anchor="middle">store, emit event</text><rect class="n-fde" x="310" y="40" width="110" height="50" rx="8"/><text class="t-b" x="365" y="61" text-anchor="middle">Post log</text><text class="t-s" x="365" y="77" text-anchor="middle">Kafka</text><rect class="n" x="450" y="40" width="150" height="50" rx="8"/><text class="t-b" x="525" y="61" text-anchor="middle">Fan-out workers</text><text class="t-s" x="525" y="77" text-anchor="middle">23K inbox writes/s</text><rect class="n-ok" x="150" y="150" width="130" height="50" rx="8"/><text class="t-b" x="215" y="171" text-anchor="middle">Posts DB</text><text class="t-s" x="215" y="187" text-anchor="middle">+ posts by author</text><rect class="n-ai" x="450" y="150" width="150" height="50" rx="8"/><text class="t-b" x="525" y="171" text-anchor="middle">Inbox cache</text><text class="t-s" x="525" y="187" text-anchor="middle">400 GB in Redis</text><rect class="n" x="10" y="260" width="110" height="50" rx="8"/><text class="t-b" x="65" y="281" text-anchor="middle">Readers</text><text class="t-s" x="65" y="297" text-anchor="middle">34,722/s peak</text><rect class="n" x="150" y="260" width="130" height="50" rx="8"/><text class="t-b" x="215" y="281" text-anchor="middle">Feed service</text><text class="t-s" x="215" y="297" text-anchor="middle">merge, rank, page</text><rect class="n" x="450" y="260" width="150" height="50" rx="8"/><text class="t-b" x="525" y="281" text-anchor="middle">Post cache</text><text class="t-s" x="525" y="297" text-anchor="middle">IDs → full posts</text><path class="ar" d="M120 65 L146 65"/><path class="ar-d" d="M280 65 L306 65"/><path class="ar-d" d="M420 65 L446 65"/><path class="ar" d="M200 90 L200 146"/><path class="ar" d="M525 90 L525 146"/><path class="ar" d="M120 285 L146 285"/><path class="ar" d="M280 275 L446 185"/><path class="ar" d="M250 260 L250 204"/><path class="ar" d="M280 285 L446 285"/><text class="t-s" x="532" y="122">normal authors only</text><text class="t-s" x="258" y="236">pull: big accounts</text><text class="t-s" x="392" y="242">1 inbox read</text><text class="t-s" x="364" y="300" text-anchor="middle">hydrate</text><text class="t-s" x="360" y="336" text-anchor="middle">push only: one 50,000,000-follower post takes 8.3 min · pull only: 10.4M lookups/s at peak</text></svg>`, cap: "Posts fan out asynchronously (dashed) through a log to followers' inboxes for normal authors only. The feed service reads one inbox, pulls recent posts of the few big accounts at read time, ranks and hydrates. Numbers are from the estimate table." },
      code: [{ t: "Counting push, pull and hybrid costs on the synthetic follow graph (the file that was run)", lang: "Python", src: String.raw`def cost(threshold):
    """Authors with >= threshold followers are not pushed; their posts are pulled at read time."""
    celeb = [f >= threshold for f in followers]
    push_writes = sum(f for f, c in zip(followers, celeb) if not c)        # 1 post each per day
    max_fanout = max((f for f, c in zip(followers, celeb) if not c), default=0)
    pulls_per_open = [sum(1 for a in fl if celeb[a]) for fl in following]
    read_lookups = sum(1 + p for p in pulls_per_open) * OPENS               # 1 inbox read + pulled authors
    return {"threshold": threshold, "celebs": sum(celeb), "push_writes": push_writes,
            "max_fanout": max_fanout, "read_lookups": read_lookups,
            "avg_pulls_per_open": sum(pulls_per_open) / N, "max_pulls_per_open": max(pulls_per_open)}` }],
      follow: ["A user follows 5,000 accounts and pull is slow for them. What do you do? → They mostly receive pushes anyway; cap the big-account merge to the top N by affinity and cache the merged page for a minute.", "How do you handle unfollow? → Filter at read time against the follow set and remove lazily from the inbox; no synchronous rewrite.", "How do you add ads or recommendations? → As extra candidate sources merged before ranking, with slot rules such as at most one ad in five items.", "Where does the threshold come from? → Measure it: the largest follower count whose fan-out finishes within the freshness target at peak worker capacity."]
    },
    {
      q: "Design a chat app like WhatsApp (1:1 and groups, delivery receipts, presence)",
      l: "system design",
      src: "Classic · System design #4",
      a: `<h4>What they are testing</h4>
<p>Long-lived connections at scale, routing a message to whichever server holds the recipient's connection, ordering within a conversation, no loss and no duplicates over flaky mobile networks, offline delivery, receipts, group fan-out and presence. Seniors also cover multi-device, end-to-end encryption's effect on the server, and reconnect storms.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> 1:1 and group chat (groups up to 1,000), text and media, sent/delivered/read ticks, online and last seen, offline users get messages on reconnect plus a push notification, history on a new device. Non-functional: send-to-deliver p99 under 500 ms when both are online; no message lost once the sender sees one tick; order preserved within a conversation; 99.99% availability.</p>
<p><b>Estimates</b>, line by line:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Daily active users</td><td><i>assumption</i></td><td>500,000,000</td></tr><tr><td>Messages sent per user per day</td><td><i>assumption</i></td><td>40</td></tr><tr><td>Messages per day</td><td>500,000,000 × 40</td><td><b>20,000,000,000</b></td></tr><tr><td>Average messages per second</td><td>20,000,000,000 ÷ 86,400 s</td><td><b>231,481</b></td></tr><tr><td>Peak messages per second (3×)</td><td>231,481 × 3</td><td><b>694,444</b></td></tr><tr><td>Connected at the peak (40% of daily users)</td><td><i>assumption</i></td><td>200,000,000</td></tr><tr><td>WebSocket connections per gateway node</td><td><i>assumption</i></td><td>100,000 (assumption: load-test it)</td></tr><tr><td>Gateway nodes</td><td>200,000,000 ÷ 100,000</td><td><b>2,000</b></td></tr><tr><td>Heartbeat interval</td><td><i>assumption</i></td><td>30 s</td></tr><tr><td>Heartbeats per second</td><td>200,000,000 ÷ 30 s</td><td><b>6,666,667</b></td></tr><tr><td>Bytes per stored message</td><td><i>assumption</i></td><td>200 bytes</td></tr><tr><td>Storage per day if history is kept</td><td>20,000,000,000 × 200 bytes</td><td><b>4.0 TB</b></td></tr><tr><td>… per year, 3 replicas</td><td>4.0 TB × 365 × 3</td><td><b>4.4 PB</b></td></tr><tr><td>Receipts per day (delivered + read, 1:1 chats)</td><td>20,000,000,000 × 2</td><td><b>40,000,000,000</b></td></tr></tbody></table></div>
<p>Conclusion: the numbers that shape the design are 200,000,000 open connections (2,000 gateway nodes) and 6,666,667 heartbeats a second, not storage. Presence alone is a bigger load than messages, so it must be cheap.</p>
<p><b>API.</b> Over a WebSocket: the client sends <code>{type: "msg", client_msg_id, conv_id, body}</code>; the server replies <code>{type: "ack", client_msg_id, seq}</code> (one tick); the server pushes <code>{type: "msg", conv_id, seq, …}</code>; the client sends <code>{type: "receipt", conv_id, seq, state}</code>. History over REST: <code>GET /v1/conversations/{id}/messages?before_seq=…&amp;limit=50</code>. Media goes to object storage via pre-signed URLs; messages carry a reference.</p>
<p><b>Data model.</b> <code>messages(conv_id, seq, sender_id, body, created_at)</code>, partitioned by <code>conv_id</code> and ordered by <code>seq</code>: a wide-column store (Cassandra, ScyllaDB) suits this append-heavy, range-read pattern. <code>members(conv_id, user_id, last_delivered_seq, last_read_seq)</code>. A session registry in Redis: <code>user_id → {gateway_id, device_id}</code> with a time-to-live.</p>
<p><b>High-level design.</b> Gateways only hold sockets. A stateless chat service assigns the next sequence number for the conversation, writes the message durably, acks the sender, looks up each recipient's gateway in the registry and forwards it. Offline recipients get a mobile push; the message waits in storage.</p>
<p><b>Deep dive: no loss, no duplicates, measured.</b> A simulation sent 1,000 messages over a network that lost 15% of server acks (so the client resent) and 10% of deliveries to the recipient:</p>
<div class="tbl"><table><thead><tr><th>Server dedup by client_msg_id</th><th>Recipient gap sync by seq</th><th>Messages stored</th><th>Duplicates on screen</th><th>Messages missing</th><th>Gap fetches</th></tr></thead><tbody><tr><td>no</td><td>no</td><td>1,166</td><td><b>140</b></td><td><b>88</b></td><td>0</td></tr><tr><td>yes</td><td>no</td><td>1,000</td><td><b>0</b></td><td><b>95</b></td><td>0</td></tr><tr><td>yes</td><td>yes</td><td>1,000</td><td><b>0</b></td><td><b>0</b></td><td>87</td></tr></tbody></table></div>
<p>Resends created 140 duplicates on screen until the server deduplicated by <code>client_msg_id</code>, returning the original <code>seq</code>. Lost deliveries left holes until the recipient noticed a jump in <code>seq</code> and fetched the gap (87 small fetches). The rules: ack only after the durable write; the server, not the client clock, orders messages; the client sends its last seen <code>seq</code> on reconnect.</p>
<p><b>Groups.</b> Up to 1,000 members: store one copy, fan out to members' gateways. Do not send N² receipts: store each member's <code>last_read_seq</code> and compute "read by all".</p>
<p><b>Presence.</b> Heartbeats update a last-seen value in Redis with a time-to-live. Push presence changes only to users who have that chat open, never to every contact.</p>
<p><b>Failure handling.</b> A gateway crash drops about 100,000 sockets: clients reconnect with exponential backoff and jitter, and catch up from their last <code>seq</code>. The chat service is stateless, so any instance can retry. Deploys drain gateways gradually to avoid reconnect storms. With end-to-end encryption, the server routes opaque ciphertext and multi-device means encrypting per device; the routing design is unchanged.</p>
<h4>Trade-offs</h4>
<ul>
<li>Keeping history on the server (multi-device, search) vs deleting after delivery (privacy, storage).</li>
<li>Per-conversation sequence numbers (cheap, enough) vs global ordering (expensive, unnecessary).</li>
<li>Direct gateway calls (lower latency) vs a queue per gateway (buffering and backpressure).</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Chat logic and storage on the socket servers, making them hard to scale and deploy.</li>
<li>Ordering by client timestamps.</li>
<li>Acking before the message is durable.</li>
<li>Broadcasting presence to every contact on every change.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 320" role="img" aria-label="Chat system with estimated loads"><rect class="n" x="10" y="60" width="100" height="50" rx="8"/><text class="t-b" x="60" y="81" text-anchor="middle">Sender app</text><text class="t-s" x="60" y="97" text-anchor="middle">WebSocket</text><rect class="n" x="10" y="200" width="100" height="50" rx="8"/><text class="t-b" x="60" y="221" text-anchor="middle">Recipient</text><text class="t-s" x="60" y="237" text-anchor="middle">WebSocket</text><rect class="zone" x="128" y="30" width="154" height="250" rx="8"/><text class="t-s" x="136" y="44">2,000 gateways</text><rect class="n" x="140" y="60" width="130" height="50" rx="8"/><text class="t-b" x="205" y="81" text-anchor="middle">Gateway A</text><text class="t-s" x="205" y="97" text-anchor="middle">100K sockets each</text><rect class="n" x="140" y="200" width="130" height="50" rx="8"/><text class="t-b" x="205" y="221" text-anchor="middle">Gateway B</text><text class="t-s" x="205" y="237" text-anchor="middle">holds sockets only</text><rect class="n-ai" x="310" y="60" width="140" height="50" rx="8"/><text class="t-b" x="380" y="81" text-anchor="middle">Chat service</text><text class="t-s" x="380" y="97" text-anchor="middle">694K msgs/s peak</text><rect class="n" x="490" y="40" width="120" height="50" rx="8"/><text class="t-b" x="550" y="61" text-anchor="middle">Sequencer</text><text class="t-s" x="550" y="77" text-anchor="middle">seq per chat</text><rect class="n-ok" x="490" y="110" width="220" height="50" rx="8"/><text class="t-b" x="600" y="131" text-anchor="middle">Message store (wide-column)</text><text class="t-s" x="600" y="147" text-anchor="middle">4 TB/day</text><rect class="n" x="310" y="195" width="140" height="60" rx="8"/><text class="t-b" x="380" y="213" text-anchor="middle">Session registry</text><text class="t-s" x="380" y="229" text-anchor="middle">user → gateway</text><text class="t-s" x="380" y="245" text-anchor="middle">6.7M heartbeats/s</text><rect class="n-fde" x="490" y="200" width="140" height="50" rx="8"/><text class="t-b" x="560" y="221" text-anchor="middle">Push (APNs/FCM)</text><text class="t-s" x="560" y="237" text-anchor="middle">if offline</text><path class="ar" d="M110 85 L136 85"/><path class="ar" d="M270 85 L306 85"/><path class="ar" d="M450 70 L486 65"/><path class="ar" d="M450 95 L486 128"/><path class="ar" d="M380 110 L380 196"/><path class="ar" d="M306 230 L274 230"/><path class="ar" d="M136 225 L114 225"/><path class="ar-d" d="M450 225 L486 225"/><text class="t-b" x="123" y="78" text-anchor="middle">1</text><text class="t-b" x="288" y="78" text-anchor="middle">2</text><text class="t-b" x="462" y="124" text-anchor="end">3</text><text class="t-s" x="392" y="160">4 find</text><text class="t-s" x="290" y="248" text-anchor="middle">5 push</text><text class="t-s" x="360" y="304" text-anchor="middle">20B messages/day · 200M connected at peak · one tick only after the durable write</text></svg>`, cap: "Gateways only hold sockets. The chat service (1) receives, (2) gets a sequence number and writes durably, (3) acks the sender, (4) finds the recipient's gateway in the registry and (5) delivers, or sends a mobile push if the recipient is offline. Numbers are from the estimate table." },
      code: [{ t: "Server dedup by client_msg_id and recipient gap sync by seq (the file that was run)", lang: "Python", src: String.raw`    def server_receive(cid, body):
        if dedup and cid in by_client_id:
            return by_client_id[cid]                # same seq as the first time: idempotent
        seq = len(store) + 1
        store.append((seq, cid, body))
        by_client_id[cid] = seq
        if rng.random() >= push_loss:               # push to the recipient's connection
            deliver(seq, body)
        return seq

    def deliver(seq, body):
        nonlocal last_seen, gap_fetches
        if gap_sync and seq > last_seen + 1:        # a hole: ask the server for everything after last_seen
            gap_fetches += 1
            for s, _, b in store[last_seen:seq - 1]:
                recv[s] = b
        recv[seq] = body
        last_seen = max(last_seen, seq)` }],
      follow: ["How do you support several devices per user? → The registry maps a user to a set of device sessions; deliver to each; each device tracks its own last seq; with end-to-end encryption, encrypt per device.", "A club's fan channel has 100,000 members. Same design? → No: treat it as a broadcast channel with fan-out on read and no per-member receipts.", "How do you search history? → A server-side index if messages are not end-to-end encrypted; otherwise only on-device search is possible.", "How do gateways find each other? → The chat service looks up the gateway ID and calls it directly, or publishes to that gateway's own topic."]
    },
    {
      q: "Design a notification system (push, SMS, email; priorities; dedup)",
      l: "system design",
      src: "Classic · System design #5",
      a: `<h4>What they are testing</h4>
<p>A shared platform used by many internal teams: a clean API, queues that decouple producers from slow vendors, priority isolation (an OTP must never wait behind a marketing blast), user preferences and quiet hours, deduplication, vendor failures and rate limits, and delivery tracking. It is a reliability and multi-tenancy question more than a raw-scale one.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Internal services send to users by push (APNs for iOS, FCM for Android), SMS and email; templates in English and Hindi; per-user preferences and opt-outs; three priorities: P0 transactional (OTP, payment receipts), P1 product (goal alerts, booking confirmed), P2 marketing. No duplicates; delivery status queryable. OTP end to end under 5 s at p99; marketing can take hours.</p>
<p><b>Estimates</b>, line by line:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Push notifications per day</td><td><i>assumption</i></td><td>200,000,000</td></tr><tr><td>SMS per day</td><td><i>assumption</i></td><td>5,000,000</td></tr><tr><td>Emails per day</td><td><i>assumption</i></td><td>30,000,000</td></tr><tr><td>All channels per day</td><td>200,000,000 + 5,000,000 + 30,000,000</td><td><b>235,000,000</b></td></tr><tr><td>Average per second</td><td>235,000,000 ÷ 86,400 s</td><td><b>2,720</b></td></tr><tr><td>Followers of one team who get a goal alert</td><td><i>assumption</i></td><td>8,000,000</td></tr><tr><td>Time allowed for the alert to reach all of them</td><td><i>assumption</i></td><td>30 s</td></tr><tr><td>Burst push rate</td><td>8,000,000 ÷ 30 s</td><td><b>266,667</b></td></tr><tr><td>Pushes per second one worker sends (batched)</td><td><i>assumption</i></td><td>1,500</td></tr><tr><td>Push workers for the burst</td><td>266,667 ÷ 1,500</td><td><b>178</b></td></tr><tr><td>SMS vendor throughput limit for our account</td><td><i>assumption</i></td><td>1,000/s</td></tr><tr><td>Time to send one day&#x27;s SMS at that limit</td><td>5,000,000 ÷ 1,000/s</td><td><b>5,000 s ≈ 83 min</b></td></tr><tr><td>Price per SMS (illustrative; check your vendor)</td><td><i>assumption</i></td><td>₹0.20</td></tr><tr><td>SMS cost per day</td><td>5,000,000 × ₹0.20</td><td><b>₹1,000,000</b></td></tr><tr><td>Cost of a bug that sends every SMS twice, per day</td><td>same again</td><td><b>₹1,000,000</b></td></tr></tbody></table></div>
<p>Conclusion: the average (2,720 a second) is easy. What shapes the design is the burst (266,667 pushes a second after a goal), the vendor's SMS limit, and the fact that every duplicate SMS costs money.</p>
<p><b>API.</b> <code>POST /v1/notifications</code> with <code>Idempotency-Key</code>: <code>{user_ids | segment_id, template_id, params, priority, channels?, dedup_key?, ttl_s, send_after?}</code> → 202 with a notification ID. <code>GET /v1/notifications/{id}</code> → per-recipient status. Users: <code>PUT /v1/users/me/preferences</code>.</p>
<p><b>Data model.</b> <code>notifications(id, producer, template_id, priority, created_at)</code>; <code>deliveries(notification_id, user_id, channel, status, vendor_msg_id, attempts)</code> in a write-heavy store with a 90-day time-to-live; <code>preferences(user_id, channel, category, enabled, quiet_hours, timezone)</code> in Postgres behind a cache; <code>devices(user_id, token, platform, last_seen)</code>; dedup keys in Redis with a time-to-live.</p>
<p><b>High-level design.</b> The API validates, records and publishes to a <b>separate topic per priority</b>. Orchestrator workers expand segments into users, apply opt-outs, quiet hours (not for P0), frequency caps and dedup, render the template and enqueue per-channel jobs. Channel workers call vendors with per-vendor rate limits, retries and failover; vendor callbacks update delivery status.</p>
<p><b>Deep dive 1: dedup, measured layer by layer.</b> One goal, 10,000 followers, three real sources of duplicates: the scores service retried after a timeout, the commentary tool announced the same goal, and a crashing worker re-ran 5% of jobs:</p>
<div class="tbl"><table><thead><tr><th>API idempotency key</th><th>Semantic dedup key per user</th><th>Worker idempotency</th><th>Pushes sent to 10,000 fans</th><th>Per fan</th></tr></thead><tbody><tr><td>no</td><td>no</td><td>no</td><td>31,529</td><td><b>3.15</b></td></tr><tr><td>yes</td><td>no</td><td>no</td><td>21,013</td><td><b>2.10</b></td></tr><tr><td>yes</td><td>yes</td><td>no</td><td>10,492</td><td><b>1.05</b></td></tr><tr><td>yes</td><td>yes</td><td>yes</td><td>10,000</td><td><b>1.00</b></td></tr></tbody></table></div>
<p>Each layer removes one cause and no single layer removes all three. (1) The API idempotency key stops a producer's retry. (2) A semantic key such as <code>goal:match123:min67</code>, stored per user with Redis <code>SET … NX EX 3600</code> (set only if absent, expire in an hour), stops two producers announcing the same event. (3) Worker idempotency on (notification, user, channel) stops queue redelivery. Vendors themselves deliver at least once, so a rare duplicate on the phone remains possible; we minimise, we do not promise exactly once.</p>
<p><b>Deep dive 2: priorities and bursts.</b> Separate topics and worker pools per priority, so a 30,000,000-email campaign cannot starve OTPs; P0 gets reserved capacity and its own SMS vendor account. For the goal burst, the orchestrator reads the segment in pages of 10,000 and emits batched push jobs: 178 workers at 1,500 a second clear 8,000,000 devices in 30 s. Provider-side topics ("all followers of team X") move that fan-out to FCM or APNs entirely, at the cost of per-user control.</p>
<p><b>Failure handling.</b> Vendor errors: exponential backoff with jitter, a maximum number of attempts per priority, a circuit breaker per vendor and failover to a second SMS vendor for P0. Permanent failures (invalid token, hard bounce) disable that address. Expired notifications are dropped: a "kick-off now" alert is useless at half-time. Poison messages go to a dead-letter queue with an alert.</p>
<h4>Trade-offs</h4>
<ul>
<li>One topic with a priority field (simple) vs a topic per priority (isolation): isolation wins for OTPs.</li>
<li>Provider topics (cheap fan-out) vs per-device sends (preferences and tracking per user).</li>
<li>A long dedup window (fewer duplicates) vs suppressing a legitimate repeat: key design matters.</li>
<li>Falling back from push to SMS increases reach and cost: P0 only.</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Calling vendors synchronously from the producer's request.</li>
<li>One shared queue where marketing delays OTPs.</li>
<li>Ignoring quiet hours, opt-outs and SMS consent rules (India has DND registration rules for commercial SMS).</li>
<li>Retrying forever and sending stale alerts.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 330" role="img" aria-label="Notification system with priority isolation and estimated loads"><rect class="n" x="10" y="130" width="110" height="50" rx="8"/><text class="t-b" x="65" y="151" text-anchor="middle">Producers</text><text class="t-s" x="65" y="167" text-anchor="middle">scores, payments</text><rect class="n" x="140" y="130" width="120" height="50" rx="8"/><text class="t-b" x="200" y="151" text-anchor="middle">Notify API</text><text class="t-s" x="200" y="167" text-anchor="middle">idempotency key</text><rect class="n-warn" x="290" y="40" width="120" height="46" rx="8"/><text class="t-b" x="350" y="59" text-anchor="middle">P0 topic</text><text class="t-s" x="350" y="75" text-anchor="middle">OTP, receipts</text><rect class="n-fde" x="290" y="132" width="120" height="46" rx="8"/><text class="t-b" x="350" y="151" text-anchor="middle">P1 topic</text><text class="t-s" x="350" y="167" text-anchor="middle">goal alerts</text><rect class="n" x="290" y="224" width="120" height="46" rx="8"/><text class="t-b" x="350" y="243" text-anchor="middle">P2 topic</text><text class="t-s" x="350" y="259" text-anchor="middle">marketing</text><rect class="n-ai" x="440" y="110" width="130" height="90" rx="8"/><text class="t-b" x="505" y="143" text-anchor="middle">Orchestrator</text><text class="t-s" x="505" y="159" text-anchor="middle">prefs, quiet hours</text><text class="t-s" x="505" y="175" text-anchor="middle">dedup, render</text><rect class="n" x="600" y="40" width="110" height="46" rx="8"/><text class="t-b" x="655" y="59" text-anchor="middle">Push workers</text><text class="t-s" x="655" y="75" text-anchor="middle">178 for a goal</text><rect class="n" x="600" y="132" width="110" height="46" rx="8"/><text class="t-b" x="655" y="151" text-anchor="middle">SMS workers</text><text class="t-s" x="655" y="167" text-anchor="middle">vendor 1,000/s</text><rect class="n" x="600" y="224" width="110" height="46" rx="8"/><text class="t-b" x="655" y="243" text-anchor="middle">Email workers</text><text class="t-s" x="655" y="259" text-anchor="middle">paced</text><path class="ar" d="M120 155 L136 155"/><path class="ar" d="M260 145 L286 66"/><path class="ar" d="M260 155 L286 155"/><path class="ar" d="M260 165 L286 245"/><path class="ar" d="M410 63 L436 125"/><path class="ar" d="M410 155 L436 155"/><path class="ar" d="M410 247 L436 185"/><path class="ar" d="M570 130 L596 66"/><path class="ar" d="M570 155 L596 155"/><path class="ar" d="M570 180 L596 245"/><text class="t-s" x="350" y="312" text-anchor="middle">2,720 sends/s average · goal alert: 8,000,000 fans in 30 s = 266,667 pushes/s · P0 has its own workers</text></svg>`, cap: "Producers publish to one topic per priority, so P0 never queues behind marketing. Orchestrators apply preferences, quiet hours and dedup, then per-channel workers pace each vendor. Numbers are from the estimate table." },
      code: [{ t: "The three dedup layers in the simulation (the file that was run)", lang: "Python", src: String.raw`    for n_id, (idem, dkey) in enumerate(requests):
        if api_idem and idem in seen_idem:
            continue
        seen_idem.add(idem)
        notification_id = idem                                 # one notification per accepted request
        for u in range(USERS):
            if dedup_key:
                k = (dkey, u)                                  # SET dedup:{key}:{user} NX EX 3600
                if k in seen_dedup:
                    continue
                seen_dedup.add(k)
            runs = 2 if rng.random() < 0.05 else 1             # at-least-once redelivery
            for _ in range(runs):
                job = (notification_id, u, "push")
                if worker_idem and job in seen_job:
                    continue
                seen_job.add(job)
                sent += 1` }],
      follow: ["How do you avoid notifying a user ten times an hour? → Frequency caps per user and category in Redis counters, and collapsing bursts into a digest ('3 goals in your fantasy team').", "The SMS vendor is down. What happens to OTPs? → The circuit breaker opens and P0 fails over to vendor B; if both fail, fall back to push or a voice OTP and page someone.", "How do you measure success? → Delivery rate per channel and vendor, end-to-end latency per priority, opt-out rate and cost per notification.", "How are device tokens kept clean? → Remove tokens on 'unregistered' responses, refresh them on app start."]
    },
    {
      q: "Design live sports scores for 10M concurrent fans (spikes at goals)",
      l: "system design",
      src: "Classic · System design #6",
      a: `<h4>What they are testing</h4>
<p>A tiny write rate with enormous read fan-out: push vs poll, SSE vs WebSockets (Core 4, lesson 2), the CDN, sizing the connection tier, coalescing updates, sequence numbers for gap recovery, and surviving the moment a goal makes millions open the app at once. This is home turf for a sports-tech engineer.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Live score, clock, events (goals, cards, wickets) and commentary for every live match; updates visible within 2 s of the official feed; 10 million concurrent viewers at a final; 99.95% availability during matches. Push notifications for followed teams reuse Question 5. Out of scope: video and betting.</p>
<p><b>Estimates</b>, line by line:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Fans watching one final at the same time</td><td><i>assumption</i></td><td>10,000,000</td></tr><tr><td>One update (coalesced delta) every</td><td><i>assumption</i></td><td>3 s</td></tr><tr><td>Messages pushed per second</td><td>10,000,000 ÷ 3 s</td><td><b>3,333,333</b></td></tr><tr><td>Bytes per delta on the wire</td><td><i>assumption</i></td><td>200 bytes</td></tr><tr><td>Egress</td><td>3,333,333 × 200 bytes × 8 bits</td><td><b>5.3 Gbit/s</b></td></tr><tr><td>SSE connections per gateway node</td><td><i>assumption</i></td><td>50,000 (assumption: load-test it)</td></tr><tr><td>Gateway nodes</td><td>10,000,000 ÷ 50,000</td><td><b>200</b></td></tr><tr><td>… with 50% headroom</td><td>200 × 1.5</td><td><b>300</b></td></tr><tr><td>New connections in the minute after a goal</td><td><i>assumption</i></td><td>2,000,000</td></tr><tr><td>Connection rate after a goal</td><td>2,000,000 ÷ 60 s</td><td><b>33,333</b></td></tr><tr><td>Polling alternative: refresh interval</td><td><i>assumption</i></td><td>5 s</td></tr><tr><td>Polling requests per second at the CDN</td><td>10,000,000 ÷ 5 s</td><td><b>2,000,000</b></td></tr><tr><td>CDN edge locations serving the audience</td><td><i>assumption</i></td><td>100</td></tr><tr><td>Requests reaching origin with a 1 s cache time</td><td>100 edges × 1 per second</td><td><b>100</b></td></tr></tbody></table></div>
<p>Conclusion: do not size this by events per second, which is about one. Size it by open connections (300 gateway nodes with headroom), by messages per second at the worst moment, and by the connection rate after a goal.</p>
<p><b>API.</b> <code>GET /v1/matches/{id}/snapshot</code> → full state with its <code>seq</code>, cacheable for 1 s at the CDN. <code>GET /v1/matches/{id}/stream?from_seq=…</code> → an SSE stream of deltas. Internal: <code>POST /internal/events</code> from the feed adapter, deduplicated by <code>(match_id, seq)</code>.</p>
<p><b>Data model.</b> <code>match_events(match_id, seq, type, payload, ts)</code>: a log topic partitioned by match plus a durable copy. <code>snapshot:{match_id}</code> in Redis: current score, clock, last 20 events and <code>seq</code>. Clients apply deltas in <code>seq</code> order; a jump means "refetch the snapshot".</p>
<p><b>High-level design.</b> Feed adapter → ingest (validate, dedupe by <code>seq</code>) → event log. A snapshot builder keeps Redis and the CDN origin current. A publisher coalesces events per match and publishes to one pub/sub subject per match; SSE gateways subscribe only to subjects their fans watch and write to each socket.</p>
<p><b>Deep dive 1: the worst second, measured.</b> A synthetic 90-minute match produced 465 events: background events about every 12 s plus three goals, each followed by 8 events within 2 s. Forwarding every event vs merging within a window:</p>
<div class="tbl"><table><thead><tr><th>Publisher</th><th>Deltas sent per fan (whole match)</th><th>Most deltas in any 1 s</th><th>Messages/s at that moment for 10M fans</th><th>Added delay</th></tr></thead><tbody><tr><td>every event</td><td>465</td><td>7</td><td><b>70,000,000</b></td><td>≤ 0 ms</td></tr><tr><td>coalesce 250 ms</td><td>443</td><td>4</td><td><b>40,000,000</b></td><td>≤ 250 ms</td></tr><tr><td>coalesce 1000 ms</td><td>406</td><td>1</td><td><b>10,000,000</b></td><td>≤ 1000 ms</td></tr></tbody></table></div>
<p>Coalescing barely changes the total, but it flattens the burst from 70,000,000 to 10,000,000 messages a second, inside the 2 s freshness target. The estimate above assumed one delta every 3 s; the measurement shows why that assumption only holds with coalescing.</p>
<p><b>Deep dive 2: SSE, WebSockets or polling.</b> Traffic is one-way, so SSE is enough: plain HTTP, automatic reconnect with <code>Last-Event-ID</code> (our <code>seq</code>). WebSockets are only needed if fans send data (live chat, predictions). Polling the CDN every 5 s costs 2,000,000 requests a second at the edge but only about 100 at origin with a 1 s cache time: a good fallback and the right choice for low-engagement screens.</p>
<p><b>Deep dive 3: the goal spike.</b> Pre-scale gateways before kick-off; autoscaling is too slow for a one-minute spike. New connections fetch the snapshot from the CDN first, so 33,333 connects a second never touch the database. Clients reconnect with exponential backoff and jitter. Under pressure, drop commentary deltas and keep score deltas, or move fans to polling.</p>
<p><b>Failure handling.</b> A gateway dies: its 50,000 fans reconnect elsewhere with their last <code>seq</code>. A goal is disallowed: it is just another event with a higher <code>seq</code>. The feed stops: show "data delayed" from a staleness check. A region fails: DNS steers to another and snapshots are rebuilt from the log.</p>
<h4>Trade-offs</h4>
<ul>
<li>Push (sub-second, a connection tier to run) vs CDN polling (simple, cheap, a few seconds stale): many apps use both.</li>
<li>Coalescing window: smaller bursts vs added delay.</li>
<li>A managed real-time service (fast to launch) vs own gateways (cost control at this scale).</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Sizing by write rate instead of connections and the worst second.</li>
<li>Every new connection querying the database.</li>
<li>No sequence numbers, so clients cannot detect missed updates.</li>
<li>Relying on reactive autoscaling for a spike that peaks within a minute.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 330" role="img" aria-label="Live scores architecture with estimated loads"><rect class="n" x="10" y="60" width="100" height="50" rx="8"/><text class="t-b" x="60" y="81" text-anchor="middle">Data feed</text><text class="t-s" x="60" y="97" text-anchor="middle">official events</text><rect class="n" x="130" y="60" width="110" height="50" rx="8"/><text class="t-b" x="185" y="81" text-anchor="middle">Ingest</text><text class="t-s" x="185" y="97" text-anchor="middle">dedupe by seq</text><rect class="n-fde" x="260" y="60" width="100" height="50" rx="8"/><text class="t-b" x="310" y="81" text-anchor="middle">Event log</text><text class="t-s" x="310" y="97" text-anchor="middle">Kafka</text><rect class="n-ai" x="380" y="60" width="130" height="50" rx="8"/><text class="t-b" x="445" y="81" text-anchor="middle">Publisher</text><text class="t-s" x="445" y="97" text-anchor="middle">coalesce 250 ms</text><rect class="n" x="530" y="60" width="180" height="50" rx="8"/><text class="t-b" x="620" y="81" text-anchor="middle">Pub/sub per match</text><text class="t-s" x="620" y="97" text-anchor="middle">NATS / Redis</text><rect class="n" x="380" y="170" width="130" height="50" rx="8"/><text class="t-b" x="445" y="191" text-anchor="middle">Snapshot store</text><text class="t-s" x="445" y="207" text-anchor="middle">Redis, seq</text><rect class="n" x="530" y="170" width="180" height="50" rx="8"/><text class="t-b" x="620" y="191" text-anchor="middle">SSE gateways ×300</text><text class="t-s" x="620" y="207" text-anchor="middle">50K sockets each</text><rect class="n-ok" x="530" y="262" width="180" height="50" rx="8"/><text class="t-b" x="620" y="283" text-anchor="middle">10M fans</text><text class="t-s" x="620" y="299" text-anchor="middle">3.3M msgs/s, 5.3 Gbit/s</text><rect class="n" x="260" y="262" width="150" height="50" rx="8"/><text class="t-b" x="335" y="283" text-anchor="middle">CDN</text><text class="t-s" x="335" y="299" text-anchor="middle">snapshot, 1 s TTL</text><path class="ar" d="M110 85 L126 85"/><path class="ar-d" d="M240 85 L256 85"/><path class="ar" d="M360 85 L376 85"/><path class="ar" d="M510 85 L526 85"/><path class="ar" d="M620 110 L620 166"/><path class="ar" d="M620 220 L620 258"/><path class="ar-d" d="M310 110 L310 140 L445 140 L445 166"/><path class="ar" d="M445 220 L445 240 L335 240 L335 258"/><path class="ar" d="M410 287 L526 287"/><text class="t-s" x="470" y="280" text-anchor="middle">on connect</text><text class="t-s" x="470" y="304" text-anchor="middle">33K connects/s</text><text class="t-s" x="470" y="320" text-anchor="middle">after a goal</text></svg>`, cap: "A tiny write path (top row) feeds a huge read fan-out: a coalescing publisher, pub/sub per match and SSE gateways. New connections first fetch the snapshot from the CDN, so a goal's connection spike never reaches the database. Numbers are from the estimate table and the coalescing run." },
      code: [{ t: "Coalescing events into one delta per window (the file that was run)", lang: "Python", src: String.raw`def coalesce(window):
    """Send a delta at the end of each window that contained events. Returns sends and the worst delay."""
    if window == 0:
        return {"window_ms": 0, "sends": len(events), "peak_sends_in_1s": peak(events), "max_delay_ms": 0}
    sends, worst, i = [], 0.0, 0
    while i < len(events):
        start = events[i]
        end = start + window
        while i < len(events) and events[i] <= end:
            i += 1
        sends.append(end)
        worst = max(worst, window)
    return {"window_ms": int(window * 1000), "sends": len(sends), "peak_sends_in_1s": peak(sends), "max_delay_ms": int(worst * 1000)}` }],
      follow: ["Why not just poll the CDN for everyone? → It works and is cheap; push gives sub-second updates for engaged viewers. Many apps push on the live screen and poll elsewhere.", "A client on slow 3G falls behind. What happens? → A bounded buffer per connection; when it fills, drop intermediate deltas and send a fresh snapshot.", "How would you load-test 10M connections? → Distributed generators holding idle SSE connections plus a replay of a real match's events; measure delivery lag at p99 and the connect rate.", "How do you keep cost down? → Coalescing, compact deltas, efficient Go gateways, the CDN for snapshots, and scaling down between match windows."]
    },
    {
      q: "Design ticket booking for a big match with seat holds and no double booking",
      l: "system design",
      src: "Classic · System design #7",
      a: `<h4>What they are testing</h4>
<p>Correctness under extreme contention. A seat state machine, temporary holds that expire, a concurrency control that makes double booking impossible (not just unlikely), a plan for 2 million fans arriving at once for 60,000 seats, and payment handling that cannot leave a seat both paid and free.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Browse the seat map; select up to 6 seats; hold them for 10 minutes while paying; confirm on payment; release on expiry or cancel; never sell a seat twice; be fair when demand exceeds supply; resist bots. Non-functional: seat map under 500 ms, hold response under 300 ms at p99, strictly consistent seat state, the site stays up during the rush.</p>
<p><b>Estimates</b>, line by line:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Seats in the stadium</td><td><i>assumption</i></td><td>60,000</td></tr><tr><td>Fans arriving in the first 5 minutes</td><td><i>assumption</i></td><td>2,000,000</td></tr><tr><td>Requests per fan in that time (seat maps, hold attempts)</td><td><i>assumption</i></td><td>5</td></tr><tr><td>Request rate without a waiting room</td><td>2,000,000 × 5 ÷ 300 s</td><td><b>33,333</b></td></tr><tr><td>Seats per buyer</td><td><i>assumption</i></td><td>3</td></tr><tr><td>Fans who can actually buy</td><td>60,000 ÷ 3</td><td><b>20,000</b></td></tr><tr><td>Waiting-room admission rate</td><td><i>assumption</i></td><td>5,000 per minute</td></tr><tr><td>Minutes until every seat is held</td><td>20,000 ÷ 5,000 per minute</td><td><b>4 min</b></td></tr><tr><td>Hold requests per second inside (one per admitted fan)</td><td>5,000 ÷ 60 s</td><td><b>83</b></td></tr><tr><td>Size of the seat table (200 bytes per seat)</td><td>60,000 × 200 bytes</td><td><b>12.0 MB</b></td></tr></tbody></table></div>
<p>Conclusion: the data is tiny (12.0 MB). The problem is 33,333 requests a second hitting a few thousand hot rows. A waiting room turns that wall into about 83.3 holds a second, and because only 20,000 fans can buy, the queue drains in minutes.</p>
<p><b>API.</b> <code>GET /v1/events/{id}/seats?section=…</code> → availability (cached 1–2 s). <code>POST /v1/holds {event_id, seat_ids}</code> with <code>Idempotency-Key</code> → 201 <code>{hold_id, expires_at}</code> or 409 listing the taken seats. <code>POST /v1/bookings {hold_id, payment_id}</code> → 201, or 410 if the hold expired. <code>DELETE /v1/holds/{id}</code>.</p>
<p><b>Data model.</b> <code>seats(event_id, seat_id, section, price, state FREE|HELD|BOOKED, hold_id, hold_expires_at, version)</code>, key <code>(event_id, seat_id)</code>; <code>holds(hold_id, user_id, seat_ids, expires_at, status)</code>; <code>bookings(booking_id, hold_id UNIQUE, user_id, amount, payment_ref)</code>. Postgres: strict consistency and transactions, and the data fits easily.</p>
<p><b>High-level design.</b> CDN and bot protection → a virtual waiting room that admits fans at a fixed rate with signed tokens → booking API → seats in Postgres, with the seat map cached. Payment confirmation arrives by webhook; an outbox row feeds ticket issuing and email.</p>
<p><b>Deep dive 1: no double booking, measured.</b> 60 concurrent fans (threads with their own SQLite connections) each tried to hold 2 of the same 20 front-row seats; a 1 ms pause between read and write stood in for a network round trip. Five runs per method:</p>
<div class="tbl"><table><thead><tr><th>Method</th><th>Fans told “you have the seats” (5 runs)</th><th>Seats promised to 2+ fans</th><th>Fans holding a seat they do not own</th></tr></thead><tbody><tr><td>SELECT, then UPDATE (two steps)</td><td>60, 60, 60, 60, 60</td><td><b>20, 20, 20, 20, 20</b></td><td>55, 56, 55, 55, 55</td></tr><tr><td>UPDATE … WHERE state = 'FREE'</td><td>9, 9, 8, 7, 9</td><td><b>0, 0, 0, 0, 0</b></td><td>0, 0, 0, 0, 0</td></tr><tr><td>UPDATE … WHERE version = read version</td><td>8, 8, 9, 8, 8</td><td><b>0, 0, 0, 0, 0</b></td><td>0, 0, 0, 0, 0</td></tr></tbody></table></div>
<p>Check-then-write told every fan they had succeeded: between one fan's read and write, others read "FREE" too. In run 1, seat A13 was promised to 5 fans. The <b>conditional update</b> makes the write itself the check: <code>UPDATE seats SET state='HELD' … WHERE seat_id = ? AND state = 'FREE'</code>, then require exactly one changed row per seat, all inside one transaction, rolling back if any seat fails. <b>Optimistic locking</b> does the same with a version number read earlier. Both gave zero double bookings in every run. Optimistic locking suits low contention; under a rush many attempts fail and retry, which is why the waiting room and "best available in this section" (the server picks seats) matter.</p>
<p><b>Deep dive 2: expiry and payment races.</b> Treat an expired hold as free in the same conditional update (<code>OR (state='HELD' AND hold_expires_at &lt; now())</code>); a sweeper only tidies up. When payment starts, move the hold to a state the sweeper will not reclaim. Confirm idempotently from the payment webhook, with <code>UNIQUE(hold_id)</code> on bookings. If a payment succeeds for a lost seat, refund automatically and alert: never silently double-sell.</p>
<p><b>Failure handling.</b> Booking pods are stateless. Postgres has a synchronous replica in another zone: brief unavailability is better than a lost booking. A Kafka outage delays ticket emails, not bookings, thanks to the outbox (Core 4, lesson 10). Per-account and per-card purchase limits stop bulk buying.</p>
<h4>Trade-offs</h4>
<ul>
<li>Conditional update vs optimistic version check vs a single writer per section: the same correctness, different throughput under contention.</li>
<li>Waiting room (fair, protects the backend, adds friction) vs open access (collapses at peak).</li>
<li>Longer holds (calmer checkout) vs shorter holds (seats return sooner).</li>
<li>Strong consistency for seat state; eventual for the displayed map.</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Check, then write, as two steps: the run shows how badly that fails.</li>
<li>A cache or Redis as the source of truth for seats.</li>
<li>Holds without expiry, or expiry enforced only by a background job.</li>
<li>No answer to "2 million people arrive at once".</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 320" role="img" aria-label="Ticket booking with a waiting room and estimated loads"><rect class="n-warn" x="10" y="120" width="100" height="56" rx="8"/><text class="t-b" x="60" y="144" text-anchor="middle">2M fans</text><text class="t-s" x="60" y="160" text-anchor="middle">33K req/s</text><rect class="n" x="130" y="120" width="120" height="56" rx="8"/><text class="t-b" x="190" y="144" text-anchor="middle">Waiting room</text><text class="t-s" x="190" y="160" text-anchor="middle">admit 5,000/min</text><rect class="n-ai" x="270" y="120" width="130" height="56" rx="8"/><text class="t-b" x="335" y="144" text-anchor="middle">Booking API</text><text class="t-s" x="335" y="160" text-anchor="middle">83 holds/s</text><rect class="n" x="440" y="40" width="130" height="50" rx="8"/><text class="t-b" x="505" y="61" text-anchor="middle">Seat-map cache</text><text class="t-s" x="505" y="77" text-anchor="middle">1–2 s stale</text><rect class="n-ok" x="440" y="125" width="130" height="66" rx="8"/><text class="t-b" x="505" y="146" text-anchor="middle">Postgres seats</text><text class="t-s" x="505" y="162" text-anchor="middle">60,000 rows, 12 MB</text><text class="t-s" x="505" y="178" text-anchor="middle">conditional UPDATE</text><rect class="n" x="600" y="130" width="110" height="56" rx="8"/><text class="t-b" x="655" y="154" text-anchor="middle">Payments</text><text class="t-s" x="655" y="170" text-anchor="middle">provider webhook</text><rect class="n-fde" x="440" y="230" width="130" height="50" rx="8"/><text class="t-b" x="505" y="251" text-anchor="middle">Outbox → Kafka</text><text class="t-s" x="505" y="267" text-anchor="middle">tickets, email</text><rect class="n" x="270" y="230" width="130" height="50" rx="8"/><text class="t-b" x="335" y="251" text-anchor="middle">Hold sweeper</text><text class="t-s" x="335" y="267" text-anchor="middle">expire after 10 min</text><path class="ar" d="M110 148 L126 148"/><path class="ar" d="M250 148 L266 148"/><path class="ar" d="M400 135 L436 70"/><path class="ar" d="M400 155 L436 158"/><path class="ar-d" d="M570 158 L596 158"/><path class="ar-d" d="M505 191 L505 226"/><path class="ar" d="M400 255 L420 255 L420 180 L436 175"/><text class="t-s" x="360" y="306" text-anchor="middle">only 20,000 fans can buy 60,000 seats, so the queue drains in about 4 minutes</text></svg>`, cap: "A waiting room meters the crowd; the booking API moves seats FREE → HELD → BOOKED with conditional updates in Postgres, so a seat can never be held twice; payments confirm by webhook and an outbox feeds ticketing. Numbers are from the estimate table." },
      code: [{ t: "Conditional-update and optimistic-version holds, all seats or none (the file that was run)", lang: "Python", src: String.raw`    if mode == "conditional":
        conn.execute("BEGIN IMMEDIATE")
        for s in seats:
            n = conn.execute("UPDATE seats SET state = 'HELD', hold_id = ?, version = version + 1 "
                             "WHERE seat_id = ? AND state = 'FREE'", (hold_id, s)).rowcount
            if n != 1:
                conn.execute("ROLLBACK")
                return False
        conn.execute("COMMIT")
        return True
    if mode == "optimistic":
        q = "SELECT seat_id, state, version FROM seats WHERE seat_id IN (%s)" % ",".join("?" * len(seats))
        read = conn.execute(q, seats).fetchall()
        if any(st != "FREE" for _, st, _ in read):
            return False
        time.sleep(0.001)
        conn.execute("BEGIN IMMEDIATE")
        for sid, _, ver in read:
            n = conn.execute("UPDATE seats SET state = 'HELD', hold_id = ?, version = version + 1 "
                             "WHERE seat_id = ? AND version = ?", (hold_id, sid, ver)).rowcount
            if n != 1:                       # someone changed it after I read it
                conn.execute("ROLLBACK")
                return False
        conn.execute("COMMIT")
        return True` }],
      follow: ["Why not a distributed lock per seat? → The conditional update is already atomic in the database; a lock adds a failure mode (it can expire while held) and needs fencing tokens.", "One event is too hot for one primary. Then what? → Partition by section, since each section is independent inventory, or use one single-writer actor per section.", "How do you stop scalper bots? → A waiting room with randomised positions, bot checks at the edge, account-age and card limits, and per-user ticket caps.", "How do you show 'X seats left'? → Approximate counts from the cache; accuracy is enforced only at hold time."]
    },
    {
      q: "Design a payment system / ledger (idempotency, double-entry, reconciliation)",
      l: "system design",
      src: "Classic · System design #8",
      a: `<h4>What they are testing</h4>
<p>Whether you treat money as a correctness problem first: idempotency end to end, a payment state machine that copes with unknown outcomes (timeouts), an append-only double-entry ledger that always balances, provider webhooks, the outbox pattern, and reconciliation against the provider's settlement report. Throughput is modest; correctness and auditability are everything.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Accept payments (cards, UPI, wallets) through an external payment service provider (PSP); refunds; merchant payouts; balances per account; a full audit trail. Non-functional: never double-charge, never lose a payment, every rupee traceable, 99.95% availability for checkout, and card numbers never touch our systems (the PSP tokenises them).</p>
<p><b>Estimates</b>, line by line:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Payments per day</td><td><i>assumption</i></td><td>5,000,000</td></tr><tr><td>Average payments per second</td><td>5,000,000 ÷ 86,400 s</td><td><b>58</b></td></tr><tr><td>Peak payments per second (a ticket drop, about 10×)</td><td><i>assumption</i></td><td>600</td></tr><tr><td>Ledger entries per payment (customer, merchant, fee)</td><td><i>assumption</i></td><td>3</td></tr><tr><td>Ledger rows written per second at peak</td><td>600 × 3</td><td><b>1,800</b></td></tr><tr><td>Bytes per ledger row with indexes</td><td><i>assumption</i></td><td>200 bytes</td></tr><tr><td>Ledger growth per day</td><td>5,000,000 × 3 × 200 bytes</td><td><b>3.0 GB</b></td></tr><tr><td>… kept 10 years for audit</td><td>3.0 GB × 3,650</td><td><b>10.9 TB</b></td></tr></tbody></table></div>
<p>Conclusion: 1,800 ledger rows a second at peak and 10.9 TB over ten years fit one Postgres primary with monthly partitions. No sharding; spend the time on correctness.</p>
<p><b>API.</b> <code>POST /v1/payments</code> with a required <code>Idempotency-Key</code>: <code>{order_id, amount_minor: 49900, currency: "INR", method_token}</code> → <code>{payment_id, status}</code>. <code>POST /v1/refunds {payment_id, amount_minor}</code>, also idempotent. <code>POST /webhooks/psp</code> with a verified signature. Amounts are integers in minor units (paise), never floats.</p>
<p><b>Data model.</b> <code>payments(payment_id, order_id, amount, refunded, currency, status, psp_ref, idempotency_key UNIQUE)</code>; <code>processed_events(event_id PK)</code> for webhook dedup; <code>entries(txn_id, account, debit, credit)</code>, append-only; <code>accounts(account, type, currency)</code>; an <code>outbox</code> table.</p>
<p><b>High-level design.</b> Checkout → payment service (state machine) → PSP adapter, which passes our idempotency key to the PSP too. The webhook carries the final outcome. On success, one database transaction writes the state change, the ledger entries and an outbox row; a relay publishes the outbox to Kafka for fulfilment. A daily job reconciles our ledger with the PSP's settlement file.</p>
<p><b>Deep dive 1: double entry, run in SQLite.</b> A ₹499 ticket with a ₹15 platform fee, the webhook delivered twice, a ₹200 refund and an over-refund attempt:</p>
<pre class="snip">webhook evt_001: payment pay_A12 recorded
webhook evt_001: duplicate, ignored
refund rf_1: 20000 paise refunded
refund rf_2: rejected, 60000 &gt; 49900 paid
unbalanced bad: debits 100 != credits 90</pre>
<div class="tbl"><table><thead><tr><th>Transaction</th><th>Account</th><th>Debit (paise)</th><th>Credit (paise)</th></tr></thead><tbody><tr><td>pay:pay_A12</td><td>psp_receivable</td><td>49,900</td><td></td></tr><tr><td>pay:pay_A12</td><td>merchant_payable</td><td></td><td>48,400</td></tr><tr><td>pay:pay_A12</td><td>fee_revenue</td><td></td><td>1,500</td></tr><tr><td>refund:rf_1</td><td>merchant_payable</td><td>20,000</td><td></td></tr><tr><td>refund:rf_1</td><td>psp_receivable</td><td></td><td>20,000</td></tr></tbody></table></div>
<p>Every transaction's debits equal its credits, so the sum over all accounts is always zero:</p>
<div class="tbl"><table><thead><tr><th>Account</th><th>Debits − credits (paise)</th></tr></thead><tbody><tr><td>fee_revenue</td><td>-1,500</td></tr><tr><td>merchant_payable</td><td>-28,400</td></tr><tr><td>psp_receivable</td><td>29,900</td></tr><tr><td><b>All accounts</b></td><td><b>0</b></td></tr></tbody></table></div>
<p>The duplicate webhook was ignored because its event ID was already recorded inside the same transaction. The over-refund was rejected by checking the remaining refundable amount. An unbalanced transaction is refused before it is written. Corrections are new reversing entries, never edits.</p>
<p><b>Deep dive 2: unknown outcomes.</b> The PSP call times out: we do not know whether the card was charged. Never mark it failed and never retry with a new key. Mark it UNKNOWN and resolve it from the webhook, by querying the PSP with our idempotency key, or at reconciliation.</p>
<p><b>Deep dive 3: reconciliation.</b> Daily, match each settlement line to our payment by PSP reference and amount. Breaks: in the PSP's file but not ours (missed webhook: fetch status), ours but not theirs (charge never happened: reverse), amount mismatch (fees, currency). Breaks go to automated repair or a finance queue.</p>
<p><b>Failure handling.</b> Webhooks arrive late, twice or out of order: handlers are idempotent and only allow forward state changes. Synchronous replica, so no committed payment is lost. If the PSP is down, route new payments to a second PSP; in-flight ones resolve later.</p>
<h4>Trade-offs</h4>
<ul>
<li>Synchronous confirmation (simple UX) vs webhook-driven (correct for UPI and 3-D Secure): optimistic UI, webhook as truth.</li>
<li>Balances derived from entries (always right, slower) vs stored balances updated in the same transaction (fast).</li>
<li>One PSP (simple) vs several (resilience, more reconciliation).</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Floats for money; no currency field.</li>
<li>Updating balances in place with no entries.</li>
<li>Treating a timeout as a failure and retrying with a new key: a double charge.</li>
<li>Writing the database and publishing to Kafka as two separate steps; use an outbox.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 330" role="img" aria-label="Payment system and ledger with estimated loads"><rect class="n" x="10" y="60" width="100" height="50" rx="8"/><text class="t-b" x="60" y="81" text-anchor="middle">Checkout</text><text class="t-s" x="60" y="97" text-anchor="middle">Idempotency-Key</text><rect class="n-ai" x="130" y="60" width="140" height="50" rx="8"/><text class="t-b" x="200" y="81" text-anchor="middle">Payment service</text><text class="t-s" x="200" y="97" text-anchor="middle">600/s peak</text><rect class="n" x="300" y="60" width="130" height="50" rx="8"/><text class="t-b" x="365" y="81" text-anchor="middle">PSP adapter</text><text class="t-s" x="365" y="97" text-anchor="middle">our key → PSP</text><rect class="n-warn" x="460" y="60" width="120" height="50" rx="8"/><text class="t-b" x="520" y="81" text-anchor="middle">Card / UPI PSP</text><text class="t-s" x="520" y="97" text-anchor="middle">external</text><rect class="n-ok" x="130" y="170" width="140" height="60" rx="8"/><text class="t-b" x="200" y="188" text-anchor="middle">Postgres (1 txn)</text><text class="t-s" x="200" y="204" text-anchor="middle">payment + entries</text><text class="t-s" x="200" y="220" text-anchor="middle">+ outbox row</text><rect class="n-ok" x="300" y="170" width="130" height="60" rx="8"/><text class="t-b" x="365" y="188" text-anchor="middle">Ledger</text><text class="t-s" x="365" y="204" text-anchor="middle">1,800 rows/s</text><text class="t-s" x="365" y="220" text-anchor="middle">3 GB/day</text><rect class="n-fde" x="460" y="170" width="120" height="60" rx="8"/><text class="t-b" x="520" y="196" text-anchor="middle">Outbox relay</text><text class="t-s" x="520" y="212" text-anchor="middle">→ Kafka</text><rect class="n" x="600" y="170" width="110" height="60" rx="8"/><text class="t-b" x="655" y="196" text-anchor="middle">Fulfilment</text><text class="t-s" x="655" y="212" text-anchor="middle">tickets, email</text><rect class="n" x="300" y="262" width="280" height="54" rx="8"/><text class="t-b" x="440" y="285" text-anchor="middle">Daily reconciliation</text><text class="t-s" x="440" y="301" text-anchor="middle">our ledger vs the PSP settlement file</text><path class="ar" d="M110 85 L126 85"/><path class="ar" d="M270 85 L296 85"/><path class="ar" d="M430 85 L456 85"/><path class="ar-d" d="M520 110 L520 140 L215 140 L215 166"/><path class="ar" d="M270 200 L296 200"/><path class="ar-d" d="M430 200 L456 200"/><path class="ar-d" d="M580 200 L596 200"/><path class="ln" d="M365 230 L365 258"/><path class="ar-d" d="M520 110 L640 110 L640 258 L584 280"/><text class="t-s" x="360" y="135" text-anchor="middle">webhook (truth)</text><text class="t-s" x="647" y="132">settlement</text></svg>`, cap: "Idempotency keys guard every hop; the PSP's webhook (dashed) is the truth. The payment state change, the ledger entries and the outbox row commit in one transaction; a daily job reconciles the ledger with the PSP's settlement file. Numbers are from the estimate table." },
      code: [{ t: "Posting balanced entries and handling a duplicate webhook (the file that was run)", lang: "Python", src: String.raw`def post(txn_id, lines):
    """lines: [(account, debit, credit)]. Refuses to write an unbalanced transaction."""
    d = sum(l[1] for l in lines); c = sum(l[2] for l in lines)
    if d != c:
        raise ValueError(f"unbalanced {txn_id}: debits {d} != credits {c}")
    db.executemany("INSERT INTO entries (txn_id, account, debit, credit) VALUES (?,?,?,?)", [(txn_id, *l) for l in lines])


def on_webhook(event_id, payment_id, amount, fee):
    db.execute("BEGIN")
    try:
        db.execute("INSERT INTO processed_events VALUES (?)", (event_id,))
    except sqlite3.IntegrityError:
        db.execute("ROLLBACK"); log.append(f"webhook {event_id}: duplicate, ignored"); return
    db.execute("INSERT INTO payments VALUES (?, ?, 0, 'SUCCEEDED')", (payment_id, amount))
    post("pay:" + payment_id, [("psp_receivable", amount, 0), ("merchant_payable", 0, amount - fee), ("fee_revenue", 0, fee)])
    db.execute("INSERT INTO outbox (topic, payload) VALUES ('payment.succeeded', ?)", (payment_id,))
    db.execute("COMMIT"); log.append(f"webhook {event_id}: payment {payment_id} recorded")` }],
      follow: ["How do you scale the ledger beyond one database? → Shard by account; cross-shard transfers become a saga through a clearing account so each shard's entries still balance.", "A refund is requested for more than was paid. What stops it? → The remaining refundable amount is checked in the same transaction, as in the run.", "How do you handle currency conversion? → Separate entries per currency with an FX account; never mix currencies in one balance.", "What do you alert on? → Any unbalanced transaction (should be zero), UNKNOWN payments older than N minutes, reconciliation breaks and webhook lag."]
    },
    {
      q: "Design a distributed job scheduler (cron at scale, exactly-once-ish execution)",
      l: "system design",
      src: "Classic · System design #9",
      a: `<h4>What they are testing</h4>
<p>Coordination without a single point of failure: finding due jobs efficiently, stopping several scheduler nodes from firing the same job twice, workers claiming jobs with leases, what happens when a worker dies mid-job, and why "exactly once" really means at-least-once execution plus idempotent jobs. Good answers also cover missed runs, time zones and noisy tenants.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Teams register jobs: one-off at a time, or recurring with a cron expression and a time zone; the job is an HTTP call or a container task; retries with backoff; timeouts; per-run history and logs; pause and resume. Non-functional: a due job starts within 5 s of its time, no job is silently skipped, no duplicate concurrent runs, 99.9% availability. Examples: match reminders an hour before kick-off, settling fantasy points after a match, nightly reconciliation.</p>
<p><b>Estimates</b>, line by line:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Registered schedules</td><td><i>assumption</i></td><td>10,000,000</td></tr><tr><td>Runs per day</td><td><i>assumption</i></td><td>100,000,000</td></tr><tr><td>Average runs per second</td><td>100,000,000 ÷ 86,400 s</td><td><b>1,157</b></td></tr><tr><td>Jobs scheduled at exactly minute :00 of every hour</td><td><i>assumption</i></td><td>2,000,000</td></tr><tr><td>Runs due in the first second of each hour</td><td>all of them at once</td><td><b>2,000,000</b></td></tr><tr><td>Spread with a per-job jitter over</td><td><i>assumption</i></td><td>60 s</td></tr><tr><td>Runs per second after jitter</td><td>2,000,000 ÷ 60 s</td><td><b>33,333</b></td></tr><tr><td>Bytes per run-history row</td><td><i>assumption</i></td><td>300 bytes</td></tr><tr><td>Run history per day</td><td>100,000,000 × 300 bytes</td><td><b>30.0 GB</b></td></tr><tr><td>… kept 30 days</td><td>30.0 GB × 30</td><td><b>900 GB</b></td></tr></tbody></table></div>
<p>Conclusion: the average (1,157 runs a second) is easy for a sharded database. The design problem is the top of the hour, when 2,000,000 jobs become due in the same second.</p>
<p><b>API.</b> <code>POST /v1/jobs {name, schedule: "0 18 * * *", tz: "Asia/Kolkata", target, payload, timeout_s, max_attempts, concurrency: "forbid"|"allow"|"replace"}</code> → <code>{job_id, next_run_at}</code>. <code>POST /v1/jobs/{id}:pause</code>, <code>POST /v1/jobs/{id}:trigger</code>, <code>GET /v1/jobs/{id}/runs?cursor=…</code>.</p>
<p><b>Data model.</b> <code>jobs(job_id, tenant_id, schedule, tz, next_run_at, status, shard)</code> with an index on <code>(shard, next_run_at)</code> for active jobs. <code>runs(run_id, job_id, scheduled_for, attempt, status, worker_id, lease_until)</code> with <b><code>UNIQUE(job_id, scheduled_for)</code></b>: that one constraint is what makes each slot fire once.</p>
<p><b>High-level design.</b> Scheduler nodes each own a set of shards, assigned through leases in etcd or ZooKeeper (Core 4, lesson 9). Every second a node selects due jobs from its shards, inserts a run per job and slot, computes the next <code>next_run_at</code>, and enqueues the run. Workers pull runs, take a lease, heartbeat while working and record the outcome.</p>
<p><b>Deep dive 1: firing once when nodes overlap, measured.</b> During a failover the old and new owner of a shard can both believe they own it for a few seconds. Two scheduler threads scanned the same 1,000 due jobs in SQLite and both tried to create every run:</p>
<div class="tbl"><table><thead><tr><th>Runs table</th><th>Runs enqueued</th><th>Jobs that would run twice</th></tr></thead><tbody>
<tr><td>No unique constraint</td><td>2,000</td><td><b>1,000</b></td></tr>
<tr><td><code>UNIQUE(job_id, scheduled_for)</code></td><td>1,000</td><td><b>0</b></td></tr>
</tbody></table></div>
<p>Without the constraint every job fired twice. With it, the second node's insert failed with a constraint error and it simply skipped that job. Lease ownership keeps nodes from overlapping most of the time; the constraint makes the rare overlap harmless. Within one node, <code>SELECT … FOR UPDATE SKIP LOCKED</code> in Postgres lets several threads take different due jobs without blocking each other.</p>
<p><b>Deep dive 2: leases and "exactly-once-ish".</b> A worker claims a run with a conditional update (status RUNNING, its ID, <code>lease_until = now + 30 s</code>) and heartbeats every 10 s. If it dies, the lease expires and a reaper re-queues the run with attempt + 1. A slow worker that lost its lease might still finish, so the target receives a fencing token (the attempt number) and handlers are idempotent, for example "settle points for match 123" keyed by <code>run_id</code>. Execution is at-least-once; effects are effectively once.</p>
<p><b>Deep dive 3: the top of the hour.</b> Give each job a fixed jitter, <code>hash(job_id) mod 60</code> seconds, unless it truly needs the exact time. In the run, 2,000,000 jobs spread to between 32,822 and 33,765 per second, and the same job always gets the same offset. Queues per tenant and per-tenant concurrency limits stop one team's million jobs starving others.</p>
<p><b>Failure handling.</b> A scheduler node dies: its lease expires within seconds and its shards move; due jobs start late but are not lost, because <code>next_run_at</code> is still in the past. After a long outage, a per-job policy decides: run every missed slot, run once, or skip. Time zones and daylight saving: compute <code>next_run_at</code> in the job's zone with a proper library.</p>
<h4>Trade-offs</h4>
<ul>
<li>Database polling (simple, transactional, fine with sharding) vs in-memory timing wheels (precise and fast, must be rebuilt from storage).</li>
<li>Workers pull (natural backpressure) vs push to workers (lower latency).</li>
<li>One leader scheduler (simplest, a failover gap) vs partitioned schedulers (scale, more coordination).</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Claiming exactly-once execution with no leases, fencing or idempotent handlers.</li>
<li>Running cron inside every pod of a service, so it fires once per pod.</li>
<li>Scanning all 10,000,000 jobs every second with no index on <code>next_run_at</code>.</li>
<li>Ignoring time zones and daylight saving.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 310" role="img" aria-label="Distributed job scheduler with estimated loads"><rect class="n" x="10" y="60" width="100" height="50" rx="8"/><text class="t-b" x="60" y="81" text-anchor="middle">Teams</text><text class="t-s" x="60" y="97" text-anchor="middle">register jobs</text><rect class="n" x="130" y="60" width="120" height="50" rx="8"/><text class="t-b" x="190" y="81" text-anchor="middle">Job API</text><text class="t-s" x="190" y="97" text-anchor="middle">10M schedules</text><rect class="n-ok" x="270" y="60" width="150" height="56" rx="8"/><text class="t-b" x="345" y="76" text-anchor="middle">Jobs table</text><text class="t-s" x="345" y="92" text-anchor="middle">index (shard,</text><text class="t-s" x="345" y="108" text-anchor="middle">next_run_at)</text><rect class="n-ai" x="270" y="170" width="150" height="56" rx="8"/><text class="t-b" x="345" y="186" text-anchor="middle">Schedulers</text><text class="t-s" x="345" y="202" text-anchor="middle">own shards (etcd)</text><text class="t-s" x="345" y="218" text-anchor="middle">SKIP LOCKED</text><rect class="n-ok" x="450" y="170" width="120" height="56" rx="8"/><text class="t-b" x="510" y="186" text-anchor="middle">Runs table</text><text class="t-s" x="510" y="202" text-anchor="middle">UNIQUE(job, slot)</text><text class="t-s" x="510" y="218" text-anchor="middle">30 GB/day</text><rect class="n-fde" x="450" y="60" width="120" height="50" rx="8"/><text class="t-b" x="510" y="81" text-anchor="middle">Run queue</text><text class="t-s" x="510" y="97" text-anchor="middle">per tenant</text><rect class="n" x="600" y="60" width="110" height="50" rx="8"/><text class="t-b" x="655" y="81" text-anchor="middle">Workers</text><text class="t-s" x="655" y="97" text-anchor="middle">lease + heartbeat</text><rect class="n" x="600" y="170" width="110" height="56" rx="8"/><text class="t-b" x="655" y="194" text-anchor="middle">Targets</text><text class="t-s" x="655" y="210" text-anchor="middle">dedupe by run_id</text><path class="ar" d="M110 85 L126 85"/><path class="ar" d="M250 85 L266 85"/><path class="ar" d="M345 166 L345 120"/><path class="ar" d="M420 198 L446 198"/><path class="ar-d" d="M510 166 L510 114"/><path class="ar" d="M570 85 L596 85"/><path class="ar" d="M655 110 L655 166"/><text class="t-s" x="352" y="146">due jobs</text><text class="t-s" x="515" y="142">enqueue</text><text class="t-s" x="360" y="268" text-anchor="middle">1,157 runs/s average · 2M due at :00 → 33,333/s after 60 s jitter</text><text class="t-s" x="360" y="288" text-anchor="middle">a run fires once per slot because the second insert hits the UNIQUE constraint</text></svg>`, cap: "Schedulers own shards through etcd leases, pick due jobs, and insert one run per (job, slot); the unique constraint turns a duplicate insert into a no-op. Workers lease runs and heartbeat; targets dedupe by run ID. Numbers are from the estimate table and the jitter run." },
      code: [{ t: "Two scheduler nodes racing to create the same runs (the file that was run)", lang: "Python", src: String.raw`    def node(name):
        conn = sqlite3.connect(path, timeout=30, isolation_level=None)
        barrier.wait()
        for job in range(1000):
            try:
                conn.execute("INSERT INTO runs (job_id, scheduled_for, node) VALUES (?,?,?)", (job, SLOT, name))
                with lock:
                    fired[name] += 1              # this node enqueues the run for a worker
            except sqlite3.IntegrityError:
                pass                              # the other node already created this run: skip
        conn.close()` }],
      follow: ["How is this different from Kubernetes CronJobs? → CronJobs suit a few hundred cluster jobs; they lack multi-tenant limits, run history at scale and sub-minute precision, though the concurrency policy idea is the same.", "Could you use a workflow engine instead? → Yes for multi-step jobs (Temporal, or Airflow for batch pipelines); the scheduler then just triggers workflows.", "How do you support 'run 1 hour before each kick-off'? → One-off jobs created by the fixtures service and keyed by match; when kick-off moves, update next_run_at idempotently by that key.", "What do you monitor? → Schedule lag (actual start minus scheduled time), queue depth per tenant, lease expiries, failure rate and dead-letter queue size."]
    },
    {
      q: "Design search autocomplete / typeahead",
      l: "system design",
      src: "Classic · System design #10",
      a: `<h4>What they are testing</h4>
<p>Very low latency at high request rates (every keystroke is a request), the right data structure (a trie, or prefix tree, with the top completions stored at each node), separating an offline build from online serving, freshness for trending queries, sharding and caching by prefix, and safety filtering. A data-structure question wrapped in a system design; tries are taught in Core 2, lesson 11.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> As the user types, return the top 5–10 completions for the prefix, ranked by popularity with some recency; Hindi and English; light typo tolerance; blocked phrases never shown. Non-functional: p99 under 100 ms end to end (the server's part under 20 ms); trending terms (a player who just scored a hat-trick) visible within about 10 minutes.</p>
<p><b>Estimates</b>, line by line:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Searches per day</td><td><i>assumption</i></td><td>50,000,000</td></tr><tr><td>Suggestion requests per search (150 ms debounce)</td><td><i>assumption</i></td><td>4</td></tr><tr><td>Suggestion requests per day</td><td>50,000,000 × 4</td><td><b>200,000,000</b></td></tr><tr><td>Average per second</td><td>200,000,000 ÷ 86,400 s</td><td><b>2,315</b></td></tr><tr><td>Peak during a big match (10×)</td><td>2,315 × 10</td><td><b>23,148</b></td></tr><tr><td>Distinct phrases kept</td><td><i>assumption</i></td><td>50,000,000</td></tr><tr><td>Trie nodes (shared prefixes: about 4 per phrase)</td><td><i>assumption</i></td><td>200,000,000</td></tr><tr><td>Bytes per node (children + top-5 phrase IDs of 4 bytes)</td><td><i>assumption</i></td><td>50 bytes</td></tr><tr><td>Trie memory</td><td>200,000,000 × 50 bytes</td><td><b>10.0 GB</b></td></tr></tbody></table></div>
<p>Conclusion: 23,148 requests a second is moderate; the strict per-request budget is what matters, so lookups must be in memory and must not depend on how many phrases share a prefix. The trie fits in memory on each serving replica.</p>
<p><b>API.</b> <code>GET /v1/suggest?q=vir&amp;lang=en&amp;limit=8</code> → <code>{suggestions: [{text, type}]}</code>. Responses for short popular prefixes contain no personal data, so the CDN and the browser can cache them for minutes.</p>
<p><b>Data model.</b> Offline: <code>query_counts(phrase, lang, count_7d, count_1h, last_seen)</code>. Serving: an immutable trie snapshot per shard, built offline and loaded into memory, where each node stores its top-k phrase IDs; a table maps IDs to text. A blocklist.</p>
<p><b>High-level design.</b> Online: debounced client → CDN → suggest API → the trie shard for that prefix → top-k, merged with a small trending overlay. Offline: search logs → hourly aggregation with time decay → trie builder → snapshot in object storage → servers swap to the new snapshot. A stream job computes 5-minute trends.</p>
<p><b>Deep dive 1: top-k at every node, measured.</b> A trie was built from a synthetic log of 340 cricket and football queries with Zipf-distributed counts (1,992 nodes, built in 4.6 ms). Each node stores the 5 most searched phrases below it, merged bottom-up during the build:</p>
<div class="tbl"><table><thead><tr><th>Prefix</th><th>Top completions (synthetic counts)</th><th>Nodes touched: precomputed top-k</th><th>Nodes touched: walk the subtree</th></tr></thead><tbody><tr><td><code>v</code></td><td>vinicius junior stats; virgil van dijk; viktor gyokeres live; …</td><td><b>1</b></td><td>350</td></tr><tr><td><code>vi</code></td><td>vinicius junior stats; virgil van dijk; viktor gyokeres live; …</td><td><b>2</b></td><td>350</td></tr><tr><td><code>vir</code></td><td>virgil van dijk; virat kohli century news; virat kohli century stats; …</td><td><b>3</b></td><td>169</td></tr><tr><td><code>ro</code></td><td>rodri highlights; rodri; rohit sharma wicket; …</td><td><b>2</b></td><td>300</td></tr><tr><td><code>man</code></td><td>manchester united age; manchester city news; manchester city goals; …</td><td><b>3</b></td><td>122</td></tr><tr><td><code>virat kohli s</code></td><td>virat kohli stats; virat kohli score</td><td><b>13</b></td><td>22</td></tr></tbody></table></div>
<p>With precomputed lists a lookup touches one node per typed character, about 0.26 µs here, however many phrases share the prefix. Walking the subtree touched every node below the prefix: 350 for "v" (about 57 µs), and on a real 50-million-phrase log the subtree under "v" is millions of nodes. Both versions were checked against sorting the whole log for all 6,368 prefixes. The expensive part, merging top-k lists, runs offline.</p>
<p><b>Deep dive 2: sharding and caching.</b> Sharding by first letter is uneven; shard by a hash of the first two characters, with replicas for hot shards. The few thousand 1–3 character prefixes carry a large share of traffic and are cached at the CDN and in process. The browser caches each prefix, so backspacing is free.</p>
<p><b>Deep dive 3: ranking and safety.</b> Score = decayed count (for example count × 0.5^(age ÷ half-life)), boosted for language and freshness; re-rank the cached top 20 per user (followed teams) on the server. Remove blocked phrases at build time and again at serve time, so a newly blocked term disappears at once.</p>
<p><b>Failure handling.</b> A build fails: keep serving the previous snapshot and alert if it is over 24 hours old. The suggest service is down: the box shows no suggestions and search still works. A bad snapshot (an offensive trend): versioned snapshots allow an instant rollback.</p>
<h4>Trade-offs</h4>
<ul>
<li>Precomputed top-k (fast reads, more memory, offline build) vs computing at query time (fresh, slow).</li>
<li>Own trie service vs a search engine's completion suggester (less control, less code).</li>
<li>Personalisation improves relevance but reduces caching: personalise after the cached global top-k.</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li><code>WHERE phrase LIKE 'vir%'</code> in SQL on every keystroke.</li>
<li>No debounce and no client cache.</li>
<li>Walking the subtree at query time.</li>
<li>No abuse filtering; an offensive suggestion is a public incident.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 320" role="img" aria-label="Autocomplete with online serving and offline build, estimated loads"><rect class="zone" x="8" y="30" width="704" height="120" rx="8"/><text class="t-s" x="16" y="44">online: every keystroke</text><rect class="n" x="20" y="60" width="110" height="56" rx="8"/><text class="t-b" x="75" y="76" text-anchor="middle">Search box</text><text class="t-s" x="75" y="92" text-anchor="middle">150 ms debounce</text><text class="t-s" x="75" y="108" text-anchor="middle">browser cache</text><rect class="n" x="150" y="60" width="110" height="56" rx="8"/><text class="t-b" x="205" y="76" text-anchor="middle">CDN</text><text class="t-s" x="205" y="92" text-anchor="middle">short prefixes</text><text class="t-s" x="205" y="108" text-anchor="middle">cached minutes</text><rect class="n-ai" x="280" y="60" width="140" height="56" rx="8"/><text class="t-b" x="350" y="76" text-anchor="middle">Suggest API</text><text class="t-s" x="350" y="92" text-anchor="middle">23,148/s peak</text><text class="t-s" x="350" y="108" text-anchor="middle">+ trending overlay</text><rect class="n-ok" x="450" y="60" width="250" height="56" rx="8"/><text class="t-b" x="575" y="76" text-anchor="middle">Trie shards in memory</text><text class="t-s" x="575" y="92" text-anchor="middle">10 GB, top-5 per node</text><text class="t-s" x="575" y="108" text-anchor="middle">hash of first 2 chars</text><rect class="zone" x="8" y="170" width="704" height="120" rx="8"/><text class="t-s" x="16" y="184">offline: hourly / daily</text><rect class="n-fde" x="20" y="200" width="110" height="56" rx="8"/><text class="t-b" x="75" y="224" text-anchor="middle">Search logs</text><text class="t-s" x="75" y="240" text-anchor="middle">50M/day</text><rect class="n" x="150" y="200" width="130" height="56" rx="8"/><text class="t-b" x="215" y="224" text-anchor="middle">Aggregate</text><text class="t-s" x="215" y="240" text-anchor="middle">counts with decay</text><rect class="n" x="300" y="200" width="120" height="56" rx="8"/><text class="t-b" x="360" y="224" text-anchor="middle">Trie builder</text><text class="t-s" x="360" y="240" text-anchor="middle">top-k per node</text><rect class="n" x="440" y="200" width="120" height="56" rx="8"/><text class="t-b" x="500" y="224" text-anchor="middle">Snapshot</text><text class="t-s" x="500" y="240" text-anchor="middle">object storage</text><rect class="n" x="580" y="200" width="120" height="56" rx="8"/><text class="t-b" x="640" y="224" text-anchor="middle">Stream job</text><text class="t-s" x="640" y="240" text-anchor="middle">5-min trends</text><path class="ar" d="M130 88 L146 88"/><path class="ar" d="M260 88 L276 88"/><path class="ar" d="M420 88 L446 88"/><path class="ar-d" d="M130 228 L146 228"/><path class="ar-d" d="M280 228 L296 228"/><path class="ar-d" d="M420 228 L436 228"/><path class="ar-d" d="M500 200 L540 120"/><path class="ar-d" d="M640 200 L380 120"/><text class="t-s" x="360" y="310" text-anchor="middle">200M suggestion requests/day · 50M phrases · lookup = walk the prefix, read the stored top-5</text></svg>`, cap: "Online (top): each keystroke hits the browser cache, the CDN or an in-memory trie shard whose nodes hold precomputed top-5 lists. Offline (bottom, dashed): logs are aggregated and built into versioned snapshots; a stream job overlays trending queries within minutes. Numbers are from the estimate table." },
      code: [{ t: "Building the trie with top-k per node, and the lookup (the file that was run)", lang: "Python", src: String.raw`def build(counts):
    root = Node()
    for p, c in counts.items():
        n = root
        for ch in p:
            n = n.kids.setdefault(ch, Node())
        n.count = c
    def fill(n, prefix):                                   # post-order: merge children's top-k
        cands = [(n.count, prefix)] if n.count else []
        for ch, kid in n.kids.items():
            fill(kid, prefix + ch)
            cands += kid.top
        n.top = heapq.nlargest(K, cands)
    fill(root, "")
    return root


def find(root, prefix):
    n, steps = root, 0
    for ch in prefix:
        n = n.kids.get(ch); steps += 1
        if n is None:
            return None, steps
    return n, steps


def suggest_fast(root, prefix):
    n, steps = find(root, prefix)
    return ([p for _, p in n.top] if n else []), steps` }],
      follow: ["How do you handle typos such as 'virta'? → Edit-distance-1 matching on short prefixes or a separate spelling-correction step, kept off the hot path for long prefixes.", "How do you personalise without killing caching? → Cache the global top 20 per prefix, then re-rank on the server with a small per-user feature set.", "How big is the trie really? → Measure it: storing phrase IDs and compact node arrays, or a finite-state transducer, shrinks a pointer-based trie many times.", "How do you A/B test ranking? → Version the scoring, split traffic by user hash, and measure suggestion click-through and search success."]
    },
    {
      q: "Design a real-time leaderboard (fantasy sports)",
      l: "system design",
      src: "Classic · System design #11",
      a: `<h4>What they are testing</h4>
<p>The sorted-set data structure and its costs, the write amplification hidden in fantasy scoring (one wicket changes millions of team scores), contests from 2 entries to 10 million, "show the top 100" vs "what is my rank", ties, exact results at contest close, and recovery if the in-memory store is lost.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Users build a team of 11 players per match and join contests, from private leagues to mega contests. Points update after each ball or event; users see the top 100 and their own rank; final ranks decide prizes. Non-functional: the board reflects an event within about 10 s; "my rank" under 200 ms; final standings exactly right and auditable.</p>
<p><b>Estimates</b>, line by line:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Fantasy teams for one big match</td><td><i>assumption</i></td><td>20,000,000</td></tr><tr><td>Share of teams that picked the most popular player</td><td><i>assumption</i></td><td>40%</td></tr><tr><td>Team scores changed by one event for that player</td><td>20,000,000 × 40%</td><td><b>8,000,000</b></td></tr><tr><td>Seconds between scoring events</td><td><i>assumption</i></td><td>30 s</td></tr><tr><td>Sorted-set updates per second, incremental</td><td>8,000,000 ÷ 30 s</td><td><b>266,667</b></td></tr><tr><td>Fans with the app open</td><td><i>assumption</i></td><td>5,000,000</td></tr><tr><td>Refresh interval</td><td><i>assumption</i></td><td>12 s</td></tr><tr><td>Leaderboard reads per second</td><td>5,000,000 ÷ 12 s</td><td><b>416,667</b></td></tr><tr><td>Bytes per sorted-set entry</td><td><i>assumption</i></td><td>100 bytes</td></tr><tr><td>Memory for all entries</td><td>20,000,000 × 100 bytes</td><td><b>2.0 GB</b></td></tr><tr><td>Rebuild alternative: multiply-adds per full recompute</td><td>20,000,000 × 11 players</td><td><b>220,000,000</b></td></tr></tbody></table></div>
<p>Conclusion: reads (416,667 a second) are cacheable. The real problem is writes: updating sorted sets per event means 266,667 random updates a second. A full recompute is only 220,000,000 multiply-adds.</p>
<p><b>API.</b> <code>GET /v1/contests/{id}/leaderboard?limit=100</code> → top N (cached 2 s, identical for everyone). <code>GET /v1/contests/{id}/rank?team_id=…</code> → rank, score, percentile. <code>GET …/leaderboard?around=team_id&amp;window=5</code> → neighbours.</p>
<p><b>Data model.</b> Durable: <code>teams(team_id, user_id, match_id, players[11], captain, vice_captain)</code>, <code>entries(contest_id, team_id)</code>, <code>player_points(match_id, player_id, points, version)</code>. Serving: one sorted set per contest, member = team ID, score = points with the tie-break encoded.</p>
<p><b>High-level design.</b> Match events → points engine (scoring rules, captain ×2) → versioned player points → a rebuild job recomputes team scores and bulk-loads the sorted sets → leaderboard API. At match end, final scores are recomputed from durable data before payouts.</p>
<p><b>Deep dive 1: what a sorted set costs, measured.</b> Redis sorted sets are a hash map plus a <b>skip list</b> (a linked list with extra "express lane" links, each recording how many elements it skips, so rank is the sum of skips: O(log n)). The same structure in Python, one contest of 1,000,000 teams:</p>
<div class="tbl"><table><thead><tr><th>Operation on a 1,000,000-team contest</th><th>Time per call (Python skip list)</th></tr></thead><tbody><tr><td>ZINCRBY (change one team's score)</td><td>50 µs</td></tr><tr><td>ZREVRANK (my rank)</td><td>24 µs</td></tr><tr><td>ZREVRANGE 0 99 (top 100)</td><td>299 µs</td></tr><tr><td>Count teams with a higher score (full scan)</td><td><b>56.6 ms</b></td></tr></tbody></table></div>
<p>Python is far slower than Redis's C, but the shape is the point: rank and update cost microseconds whatever the contest size, while counting "teams with a higher score" scans everything (56,647 µs here, and it gets worse linearly).</p>
<p><b>Deep dive 2: rebuild instead of 8 million updates.</b> A team's score is the sum of its 11 players' points with multipliers, so store the 22 player scores and recompute. Measured with NumPy on 2,000,000 teams: <b>0.48 s</b> to recompute and sort; 20 million teams would take roughly ten times that (an extrapolation, about 5 s), or less split across workers by contest. A rebuild every 10 s turns 266,667 random writes a second into a predictable batch, within the freshness target. Small private contests are ranked on read.</p>
<p><b>Deep dive 3: ties and the final result.</b> Encode the tie-break into the score: score = points × 1,000,000 + (1,000,000 − join order), so equal points rank the earlier entry first:</p>
<div class="tbl"><table><thead><tr><th>Team</th><th>Encoded score</th><th>Points shown</th></tr></thead><tbody><tr><td>team_b</td><td>412,999,999</td><td>412</td></tr><tr><td>team_a</td><td>412,999,997</td><td>412</td></tr><tr><td>team_c</td><td>405,999,998</td><td>405</td></tr></tbody></table></div>
<p>At match end, freeze: recompute from durable player points, write final ranks to the database, reconcile with the live view, then pay out through the ledger (Question 8). The in-memory board is never the record for prize money.</p>
<p><b>Failure handling.</b> A Redis node is lost: rebuild those contests from player points (the same job). A wicket is overturned: a new player-points version, picked up by the next rebuild. Rebuild lag is a monitored staleness metric.</p>
<h4>Trade-offs</h4>
<ul>
<li>Incremental updates per event (freshest, huge write amplification) vs periodic rebuild (bounded cost, up to 10 s stale).</li>
<li>Exact rank for everyone live vs approximate rank from a score histogram live and exact at close.</li>
<li>Sorted sets in memory vs <code>ORDER BY</code> on an index: fine for small contests, too slow for 10 million with constant changes.</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li><code>SELECT COUNT(*) WHERE score &gt; mine</code> on every refresh.</li>
<li>Missing the player → teams fan-out.</li>
<li>Using the in-memory store as the record for prizes.</li>
<li>Ignoring ties and score corrections.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 320" role="img" aria-label="Fantasy leaderboard with batch rebuild and estimated loads"><rect class="n" x="10" y="60" width="110" height="50" rx="8"/><text class="t-b" x="65" y="81" text-anchor="middle">Match events</text><text class="t-s" x="65" y="97" text-anchor="middle">ball by ball</text><rect class="n-ai" x="140" y="60" width="120" height="50" rx="8"/><text class="t-b" x="200" y="81" text-anchor="middle">Points engine</text><text class="t-s" x="200" y="97" text-anchor="middle">22 player scores</text><rect class="n-ok" x="280" y="60" width="140" height="50" rx="8"/><text class="t-b" x="350" y="81" text-anchor="middle">Player points</text><text class="t-s" x="350" y="97" text-anchor="middle">versioned, durable</text><rect class="n-fde" x="442" y="50" width="152" height="70" rx="8"/><text class="t-b" x="518" y="73" text-anchor="middle">Rebuild every 10 s</text><text class="t-s" x="518" y="89" text-anchor="middle">20M teams × 11</text><text class="t-s" x="518" y="105" text-anchor="middle">≈5 s (est.)</text><rect class="n-ai" x="450" y="170" width="130" height="56" rx="8"/><text class="t-b" x="515" y="186" text-anchor="middle">Sorted sets</text><text class="t-s" x="515" y="202" text-anchor="middle">one per contest</text><text class="t-s" x="515" y="218" text-anchor="middle">2 GB</text><rect class="n" x="280" y="170" width="140" height="56" rx="8"/><text class="t-b" x="350" y="186" text-anchor="middle">Leaderboard API</text><text class="t-s" x="350" y="202" text-anchor="middle">top 100: cached 2 s</text><text class="t-s" x="350" y="218" text-anchor="middle">my rank: ZREVRANK</text><rect class="n" x="10" y="170" width="110" height="56" rx="8"/><text class="t-b" x="65" y="194" text-anchor="middle">Fans</text><text class="t-s" x="65" y="210" text-anchor="middle">417K reads/s</text><rect class="n-ok" x="600" y="170" width="110" height="56" rx="8"/><text class="t-b" x="655" y="186" text-anchor="middle">Final ranks</text><text class="t-s" x="655" y="202" text-anchor="middle">recomputed in DB</text><text class="t-s" x="655" y="218" text-anchor="middle">→ payouts</text><path class="ar" d="M120 85 L136 85"/><path class="ar" d="M260 85 L276 85"/><path class="ar" d="M420 85 L438 85"/><path class="ar" d="M515 120 L515 166"/><path class="ar" d="M446 198 L424 198"/><path class="ar" d="M276 198 L124 198"/><path class="ar-d" d="M420 72 L430 72 L430 30 L655 30 L655 166"/><text class="t-s" x="560" y="24" text-anchor="middle">at match end</text><text class="t-s" x="360" y="268" text-anchor="middle">incremental: 8M team updates per event = 267K/s · rebuild: 220M multiply-adds</text><text class="t-s" x="360" y="288" text-anchor="middle">measured: rebuild of 2M teams in 0.48 s (NumPy) · rank lookup 24 µs on 1M entries</text></svg>`, cap: "Events update 22 player scores; a rebuild every 10 s recomputes team scores and loads one sorted set per contest, which serves top-N and my-rank. Final ranks are recomputed from durable data before payouts. Numbers are from the estimate table and the measured runs." },
      code: [{ t: "Sorted set on a skip list with spans: add, increment and rank (the file that was run)", lang: "Python", src: String.raw`    def zadd(self, member, score):
        if member in self.score:
            self._delete((self.score[member], member))
        self.score[member] = score
        self._insert((score, member))

    def zincrby(self, member, by):
        self.zadd(member, self.score.get(member, 0) + by)

    def zrank(self, member):
        """0-based rank in ascending order."""
        key, r, x = (self.score[member], member), 0, self.head
        for i in range(self.level - 1, -1, -1):
            while x.fwd[i] and x.fwd[i].key <= key:
                r += x.span[i]; x = x.fwd[i]
        return r - 1

    def zrevrank(self, member):
        return self.n - 1 - self.zrank(member)` }],
      follow: ["How would you show 'you moved up 1,200 places'? → Keep each team's previous rank at every rebuild and diff; push only to users with the app open.", "Can you avoid Redis entirely? → For small contests, yes: rank on read. For 10-million-entry contests you need an in-memory sorted structure, in Redis or your own service.", "How do you keep the rebuild under 10 s as teams grow? → Partition by contest across workers, use columnar arrays, and skip contests with no affected players.", "How do you stop team edits after the deadline? → Lock teams at the deadline with a server-side time check; later edits are rejected and logged."]
    },
    {
      q: "Design file storage and sync like Dropbox",
      l: "system design",
      src: "Classic · System design #12",
      a: `<h4>What they are testing</h4>
<p>Separating metadata from file bytes, chunking and content-addressed deduplication, efficient sync (only changed chunks move), resumable uploads straight to object storage, telling other devices about changes, and conflicts when two devices edit offline. Strong candidates notice that the metadata database, not the blob storage, is the hard part.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Upload, download and delete files and folders; automatic sync across a user's devices; shared folders; 30 days of version history; offline edits sync later. Non-functional: files up to 50 GB; no data loss; a change appears on other online devices within about 10 s; frugal with mobile bandwidth.</p>
<p><b>Estimates</b>, line by line:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Registered users</td><td><i>assumption</i></td><td>50,000,000</td></tr><tr><td>Average stored per user</td><td><i>assumption</i></td><td>10 GB</td></tr><tr><td>Logical storage</td><td>50,000,000 × 10 GB</td><td><b>500 PB</b></td></tr><tr><td>Daily active users</td><td><i>assumption</i></td><td>10,000,000</td></tr><tr><td>Changed files per active user per day</td><td><i>assumption</i></td><td>20</td></tr><tr><td>Changed bytes per file after chunking</td><td><i>assumption</i></td><td>1 MB</td></tr><tr><td>Uploaded per day</td><td>10,000,000 × 20 × 1 MB</td><td><b>200 TB</b></td></tr><tr><td>… per second</td><td>200 TB ÷ 86,400 s</td><td><b>2.3 GB/s</b></td></tr><tr><td>Files per user (with versions)</td><td><i>assumption</i></td><td>1,000</td></tr><tr><td>Metadata rows</td><td>50,000,000 × 1,000</td><td><b>50,000,000,000</b></td></tr><tr><td>Metadata size (300 bytes per row)</td><td>50,000,000,000 × 300 bytes</td><td><b>15.0 TB</b></td></tr></tbody></table></div>
<p>Conclusion: the bytes go to object storage, which is built for petabytes. The 50,000,000,000 metadata rows (15.0 TB) must be transactional and are what forces sharding. Uploads of 2.3 GB/s must never pass through our API servers.</p>
<p><b>API.</b> <code>POST /v1/chunks/missing {hashes}</code> → which hashes the server lacks, with pre-signed upload URLs. <code>POST /v1/files/commit {namespace_id, path, parent_rev, chunks: [sha256…], size}</code> → new revision, or 409 on conflict. <code>GET /v1/changes?namespace_id=…&amp;cursor=…</code> and a long-poll variant that returns when something changes.</p>
<p><b>Data model.</b> <code>namespaces(namespace_id, owner)</code> (a user's root or a shared folder); <code>file_versions(namespace_id, path, rev, chunk_list, size, deleted)</code>; <code>journal(namespace_id, seq, path, rev)</code>, an append-only change log whose <code>seq</code> is the sync cursor; <code>chunks(sha256, size, storage_key, refcount)</code>. Sharded by <code>namespace_id</code>, so a commit touches one shard.</p>
<p><b>High-level design.</b> The client watches the file system, cuts changed files into chunks, hashes each, asks which are missing, uploads only those straight to object storage, then commits the new version. The commit appends to the journal; a notifier wakes the namespace's other devices, which fetch changes since their cursor and download missing chunks.</p>
<p><b>Deep dive 1: chunking, measured.</b> An 8 MB file was cut into fixed 64 KB chunks and into <b>content-defined</b> chunks, where a rolling hash of the last bytes picks the boundaries (at least 16 KB, roughly every 64 KB, at most 256 KB). Chunk ID = SHA-256 of its bytes. Then three edits:</p>
<div class="tbl"><table><thead><tr><th>Edit to an 8 MB file</th><th>Fixed 64 KB chunks: new chunks / bytes to upload</th><th>Content-defined chunks: new chunks / bytes to upload</th></tr></thead><tbody><tr><td>Overwrite 10 bytes in place</td><td>1 / <b>64 KB</b></td><td>1 / <b>169 KB</b></td></tr><tr><td>Insert 10 bytes at 3 MB</td><td>81 / <b>5,120 KB</b></td><td>1 / <b>169 KB</b></td></tr><tr><td>Upload the same file again</td><td>0 / <b>0 KB</b></td><td>0 / <b>0 KB</b></td></tr></tbody></table></div>
<p>An in-place change re-uploads one chunk either way. But inserting 10 bytes shifts every later fixed boundary, so 81 of 129 fixed chunks changed; with content-defined chunking the boundaries move with the content and only 1 chunk changed. Uploading the same file again costs nothing: that is deduplication, and it works across users too (a file shared by 1,000 people is stored once). Cross-user dedup can leak "someone already has this file", so some systems dedupe only within a user or team.</p>
<p><b>Deep dive 2: conflicts.</b> A commit names its <code>parent_rev</code>. If another device committed first, the server rejects it and the client saves its copy as "file (conflicted copy, laptop)". This is optimistic concurrency, as in Question 7; it works because real conflicts are rare.</p>
<p><b>Deep dive 3: sync at scale.</b> Each device keeps a cursor per namespace; a long poll returns immediately if the journal has newer entries, otherwise waits up to about a minute. Idle devices are just open connections, and a change wakes only that namespace's subscribers.</p>
<p><b>Failure handling.</b> Uploads resume per chunk; a commit happens only after all chunks are present, so a crash leaves orphan chunks (collected later by reference count), never a broken file. A metadata shard's primary fails: promote a replica; commits are idempotent by (namespace, path, parent revision, content hash). Deletes are soft until retention ends.</p>
<p><b>Follow-up: the object store underneath (design S3).</b> The chunk store above is itself a classic question. Split it in two. A <b>metadata service</b> maps (bucket, key, version) to the list of chunk locations; it is small, transactional and sharded by bucket and key, like the metadata DB here. The <b>data service</b> stores immutable blobs on many disks and never updates in place: a new version is a new blob, and garbage collection removes unreferenced ones. Durability comes from how a blob is spread over disks:</p>
<ul>
<li><b>Replication:</b> three full copies on three disks in different failure domains (racks, buildings). Simple, fast to read and repair, 3× the storage.</li>
<li><b>Erasure coding:</b> cut the blob into k data shards, compute m parity shards, store all k + m on different disks; any k of them rebuild the blob. <code>erasure.py</code> did this for real: with a single XOR parity shard (4 + 1, overhead 1.25×) a deleted shard was rebuilt exactly; with a Reed–Solomon-style code (6 data + 3 parity, overhead 1.5×) all 84 ways of losing 3 of the 9 shards rebuilt the object, and losing 4 failed ("only 5 shards left, need 6"). Real systems do the arithmetic in GF(2<sup>8</sup>) so each symbol is one byte; the run used the prime field GF(257) because the algebra is easier to read.</li>
</ul>
<p><b>Durability arithmetic</b>, line by line, under stated <i>assumptions</i> (1.5% of disks fail per year, independently; a lost shard is rebuilt within 24 hours). One disk fails inside a given 24-hour window with probability 0.015 × 24 / 8,760 = 4.1 × 10<sup>−5</sup>. An object is lost only if more shards fail inside one repair window than the code tolerates:</p>
<div class="tbl"><table><thead><tr><th>Layout</th><th>Storage overhead</th><th>Survives</th><th>P(lose an object in a year), estimate</th></tr></thead><tbody><tr><td>3 replicas</td><td>3.0×</td><td>2 lost copies</td><td>7.6 × 10<sup>−11</sup> (about 10 nines)</td></tr><tr><td>RS(6, 3)</td><td>1.5×</td><td>3 lost shards</td><td>5.2 × 10<sup>−13</sup> (about 12 nines)</td></tr><tr><td>RS(10, 4)</td><td>1.4×</td><td>4 lost shards</td><td>4.3 × 10<sup>−16</sup> (about 15 nines)</td></tr></tbody></table></div>
<p>Erasure coding gives more nines for half the bytes; the price is CPU to encode, and a repair or a degraded read must fetch k shards over the network instead of one copy. So stores often keep new, hot objects replicated and erasure-code them once they cool. The independence assumption is the weak spot: real losses come from correlated failures (a rack's power, a bad firmware batch, a deploy bug), which is why shards are spread across failure domains and why AWS states S3 Standard is <i>designed</i> for 99.999999999% (eleven nines) durability with data stored across at least three Availability Zones, plus continuous checksum verification. Say "designed for" and name the assumptions; nobody measures eleven nines.</p>
<h4>Trade-offs</h4>
<ul>
<li>Fixed chunks (simple) vs content-defined (dedup survives inserts, as measured).</li>
<li>Global dedup (storage savings) vs per-user dedup (privacy).</li>
<li>Long polling (simple, firewall-friendly) vs WebSockets (lower overhead for chatty clients).</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Uploading whole files through the API servers.</li>
<li>Storing file bytes in the database.</li>
<li>No change journal or cursor, so clients rescan everything.</li>
<li>Last writer wins, silently discarding someone's edit.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 320" role="img" aria-label="File sync architecture with estimated loads"><rect class="n" x="10" y="60" width="124" height="60" rx="8"/><text class="t-b" x="72" y="78" text-anchor="middle">Laptop client</text><text class="t-s" x="72" y="94" text-anchor="middle">watch, chunk, hash</text><text class="t-s" x="72" y="110" text-anchor="middle">SHA-256 per chunk</text><rect class="n" x="150" y="60" width="140" height="50" rx="8"/><text class="t-b" x="220" y="81" text-anchor="middle">Block service</text><text class="t-s" x="220" y="97" text-anchor="middle">which hashes missing?</text><rect class="n-ok" x="320" y="60" width="160" height="50" rx="8"/><text class="t-b" x="400" y="81" text-anchor="middle">Object storage</text><text class="t-s" x="400" y="97" text-anchor="middle">500 PB logical</text><rect class="n-ai" x="150" y="180" width="140" height="60" rx="8"/><text class="t-b" x="220" y="198" text-anchor="middle">Metadata service</text><text class="t-s" x="220" y="214" text-anchor="middle">commit(parent_rev)</text><text class="t-s" x="220" y="230" text-anchor="middle">409 on conflict</text><rect class="n-ok" x="320" y="180" width="160" height="60" rx="8"/><text class="t-b" x="400" y="198" text-anchor="middle">Sharded metadata DB</text><text class="t-s" x="400" y="214" text-anchor="middle">50B rows, 15 TB</text><text class="t-s" x="400" y="230" text-anchor="middle">journal per namespace</text><rect class="n" x="510" y="180" width="132" height="60" rx="8"/><text class="t-b" x="576" y="206" text-anchor="middle">Notifier</text><text class="t-s" x="576" y="222" text-anchor="middle">long-poll per device</text><rect class="n" x="510" y="60" width="200" height="50" rx="8"/><text class="t-b" x="610" y="81" text-anchor="middle">Phone client</text><text class="t-s" x="610" y="97" text-anchor="middle">fetch changes since cursor</text><path class="ar" d="M134 80 L146 80"/><path class="ar" d="M134 108 L140 108 L140 140 L400 140 L400 114"/><path class="ar" d="M65 120 L65 210 L146 210"/><path class="ar" d="M290 210 L316 210"/><path class="ar-d" d="M480 210 L506 210"/><path class="ar-d" d="M570 180 L570 114"/><path class="ar" d="M510 98 L484 98"/><text class="t-s" x="265" y="134" text-anchor="middle">upload only missing chunks: 2.3 GB/s total</text><text class="t-s" x="80" y="200">then commit</text><text class="t-s" x="360" y="290" text-anchor="middle">200 TB uploaded per day · the metadata DB, not the bytes, is what must be sharded</text></svg>`, cap: "The client uploads only missing content-addressed chunks straight to object storage, then commits a new version to the sharded metadata store; the journal wakes the user's other devices, which fetch what changed. Numbers are from the estimate table." },
      code: [{ t: "Content-defined chunking with a gear rolling hash (the file that was run)", lang: "Python", src: String.raw`def cdc_chunks(data):
    out, start, h, i, n = [], 0, 0, 0, len(data)
    while i < n:
        h = ((h << 1) + GEAR[data[i]]) & M64
        size = i - start + 1
        if (size >= MIN and (h & AVG_MASK) == 0) or size >= MAX:
            out.append(data[start:i + 1]); start, h = i + 1, 0
        i += 1
    if start < n:
        out.append(data[start:])
    return out` }],
      follow: ["Design the blob store itself (S3)? → Metadata service (key → chunk list, transactional, sharded) plus an immutable data service; replicate hot objects, erasure-code cold ones (RS(6,3): 1.5× storage, survives any 3 lost shards); spread shards across racks and zones.", "How do you sync a 50 GB file over a flaky connection? → Resumable chunk uploads in parallel, a commit at the end, and progress that survives app restarts.", "How do shared folders work across users on different shards? → A shared folder is its own namespace on one shard; each member's tree mounts it by reference.", "How do you cut cost for rarely read files? → Lifecycle rules move cold chunks to cheaper storage tiers; metadata stays hot.", "How would you add search? → Index metadata (and extracted text) asynchronously from the journal, filtered by permissions at query time."]
    },
    {
      q: "Design video streaming like YouTube (upload, transcode, ABR, CDN)",
      l: "system design",
      src: "Classic · System design #13",
      a: `<h4>What they are testing</h4>
<p>Two very different halves. The write path is a heavy, parallel, failure-prone processing pipeline: resumable upload, transcoding into a ladder of bitrates, packaging. The read path is almost entirely a CDN problem: adaptive bitrate streaming, cache hit ratio and egress cost. They want you to see that application servers barely touch video bytes, and to size storage and bandwidth correctly.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Creators upload videos up to a few GB; viewers watch on any device and network with quick start and few stalls; metadata, thumbnails, captions, view counts. Out of scope: live streaming (mention the difference) and recommendations. Non-functional: playback starts in under 2 s, rebuffering under 1% of watch time, short videos watchable within minutes of upload, originals never lost.</p>
<p><b>Estimates</b>, line by line, for a sports-highlights platform a tenth the size of the largest:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Upload rate of the largest platform</td><td><i>public figure: publicly reported by YouTube (2019); we design for a tenth</i></td><td>500 hours per minute</td></tr><tr><td>Our upload rate (a sports-highlights platform)</td><td><i>assumption</i></td><td>50 hours per minute</td></tr><tr><td>Hours uploaded per day</td><td>50 × 1,440 minutes</td><td><b>72,000</b></td></tr><tr><td>Source bitrate (1080p upload)</td><td><i>assumption</i></td><td>8 Mbit/s</td></tr><tr><td>Rendition ladder bitrates</td><td><i>assumption</i></td><td>240p 0.4 + 360p 0.8 + 480p 1.4 + 720p 2.8 + 1080p 5.0 = 10.4 Mbit/s</td></tr><tr><td>Stored per hour of video (source + ladder)</td><td>(8 + 10.4) Mbit/s × 3,600 s ÷ 8</td><td><b>8.3 GB</b></td></tr><tr><td>New storage per day</td><td>72,000 h × 8.3 GB</td><td><b>596 TB</b></td></tr><tr><td>Hours watched per day</td><td><i>assumption</i></td><td>100,000,000</td></tr><tr><td>Average delivered bitrate</td><td><i>assumption</i></td><td>2.5 Mbit/s</td></tr><tr><td>Egress per day</td><td>100,000,000 h × 3,600 s × 2.5 Mbit/s ÷ 8</td><td><b>112 PB</b></td></tr><tr><td>Average egress rate</td><td>112 PB × 8 ÷ 86,400 s</td><td><b>10.4 Tbit/s</b></td></tr><tr><td>Reaching origin at a 95% CDN hit ratio</td><td>10.4 Tbit/s × 5%</td><td><b>521 Gbit/s</b></td></tr><tr><td>Encode tasks for one 1-hour video (10 s chunks × 5 renditions)</td><td>360 × 5</td><td><b>1,800</b></td></tr></tbody></table></div>
<p>Conclusion: 112 PB of egress a day is the biggest cost by far, so the CDN hit ratio is the most important number in the design; 596 TB of new storage a day makes storage tiering the second. Transcoding compute comes third.</p>
<p><b>The same estimates in dollars</b> (AWS list prices from lesson 1, US delivery; at this scale real contracts are far cheaper, so read the differences, not the totals):</p>
<div class="tbl"><table><thead><tr><th>Line</th><th>Arithmetic</th><th>Per month</th></tr></thead><tbody><tr><td>CDN egress</td><td>112 PB × 30 = 3,360 PB, tiered (almost all at $0.020/GB)</td><td><b>$67,240,724</b></td></tr><tr><td>… with average bitrate 2.5 → 2.0 Mbit/s</td><td>better encoder settings, mobile capped at 720p</td><td>$53,800,724 (saves $13,440,000)</td></tr><tr><td>Storage after 1 month</td><td>596 TB × 30 = 17.9 PB in S3 Standard</td><td>$376,043</td></tr><tr><td>Storage after 12 months, all Standard</td><td>214.6 PB</td><td>$4,506,323</td></tr><tr><td>… older than 30 days in Infrequent Access</td><td>17.9 PB Standard + 196.7 PB at $0.0125</td><td>$2,834,543</td></tr><tr><td>… and source files deleted after 30 days</td><td>keep only the 10.4 Mbit/s ladder (0.57 of the bytes): 129.0 PB</td><td>$1,765,630</td></tr><tr><td>Infrequent Access read fee</td><td><i>assumption</i>: 5% of egress misses the CDN, half of that hits old videos: 84 PB × $0.01/GB</td><td>$840,000</td></tr></tbody></table></div>
<p>Two decisions follow. Bitrate is the biggest lever: 0.5 Mbit/s less on average saves more per month than the entire storage bill. And the storage tier only pays if old videos are rarely watched: the read fee on cold objects ate half of the $1,671,780 that tiering saved, under that assumption. Measure the long tail before moving it.</p>
<p><b>API.</b> <code>POST /v1/uploads {filename, size}</code> → <code>{upload_id, part_urls[]}</code> (pre-signed multipart upload). <code>POST /v1/uploads/{id}:complete</code> → <code>{video_id, status: "PROCESSING"}</code>. <code>GET /v1/videos/{id}</code> → metadata and status. <code>GET /v1/videos/{id}/manifest.m3u8</code> → a signed manifest pointing at CDN URLs.</p>
<p><b>Data model.</b> <code>videos(video_id, owner_id, title, status UPLOADING|PROCESSING|READY|FAILED|BLOCKED, duration, renditions)</code>; <code>tasks(video_id, task, status, attempts)</code> for the pipeline; view counts as events aggregated into counters. Bytes live in object storage: <code>raw/{video_id}</code> and <code>hls/{video_id}/{rendition}/seg_{n}</code>.</p>
<p><b>High-level design.</b> Upload: parts go straight to object storage; completion emits an event. Processing: validate, split at keyframes into 10 s chunks, encode each chunk × rendition in parallel, reassemble, package into HLS or DASH segments with manifests, make thumbnails, captions and safety checks, then mark READY. Playback: the player fetches the manifest, then segments from the CDN, which fills from object storage through an origin shield (a cache tier that collapses duplicate misses).</p>
<p><b>Deep dive 1: adaptive bitrate, simulated.</b> Each rendition is cut into short segments with aligned boundaries, so the player can choose a bitrate per segment. A 5-minute video in 4 s segments was played over a simulated phone connection wandering around 4 Mbit/s with a 40-second dip to 0.6 Mbit/s (a tunnel):</p>
<div class="tbl"><table><thead><tr><th>Player</th><th>Start-up time</th><th>Stalled (rebuffering)</th><th>Average bitrate</th><th>Rendition switches</th></tr></thead><tbody><tr><td>Always 1080p</td><td>4.6 s</td><td><b>104 s</b></td><td>5.00 Mbit/s</td><td>0</td></tr><tr><td>Always 240p</td><td>0.4 s</td><td><b>0 s</b></td><td>0.40 Mbit/s</td><td>0</td></tr><tr><td>ABR</td><td>0.4 s</td><td><b>0 s</b></td><td>2.26 Mbit/s</td><td>17</td></tr></tbody></table></div>
<p>Always-1080p asks for more than the average connection delivers, so it stalled for 104 s. Always-240p never stalls but looks poor. ABR picks the highest rendition below 80% of recent throughput and drops to the lowest when the buffer runs under 8 s: no stalls, and an average of 2.26 Mbit/s. It also starts at the lowest rendition, so the first frame comes in 0.4 s instead of 4.6 s.</p>
<p><b>Deep dive 2: parallel transcoding.</b> One hour of video is 1,800 independent tasks (360 ten-second chunks × 5 renditions). Spread across hundreds of workers, it finishes in minutes. Tasks are idempotent per (video, chunk, rendition), so failures simply retry, and cheap preemptible machines work well. Popular videos are re-encoded later with a more efficient codec (AV1), because the bandwidth saved over millions of views outweighs the compute.</p>
<p><b>Deep dive 3: CDN economics.</b> Long-tail videos stay at origin and in colder storage; popular ones are cached at the edge. Every point of hit ratio matters: at 10.4 Tbit/s average, a 95% hit ratio still leaves about 521 Gbit/s at origin. Signed URLs with expiry stop hotlinking.</p>
<p><b>Failure handling.</b> Interrupted upload: resume by part. A task fails: retry with backoff, then mark FAILED and tell the creator. Corrupt source: rejected by validation early. A CDN location fails: DNS or anycast routes to the next. A video goes viral: the origin shield turns many misses into one fetch. Live streaming differs: ingest over RTMP or SRT, real-time transcoding, short segments and a few seconds of latency, which is what sports needs.</p>
<h4>Trade-offs</h4>
<ul>
<li>More renditions and better codecs (better quality, less egress) vs encode compute and storage.</li>
<li>Segment length: shorter adapts faster but costs more requests and compresses worse.</li>
<li>Commercial CDN (no capital cost) vs own or ISP-embedded caches (cheaper at huge scale).</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Streaming bytes through application servers.</li>
<li>One giant serial transcode per video.</li>
<li>Ignoring egress cost, the largest bill.</li>
<li>No processing state machine, so stuck uploads are invisible.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 330" role="img" aria-label="Video platform: upload pipeline and playback with estimated loads"><rect class="zone" x="8" y="30" width="704" height="130" rx="8"/><text class="t-s" x="16" y="44">write path: upload and process</text><rect class="n" x="20" y="62" width="100" height="56" rx="8"/><text class="t-b" x="70" y="86" text-anchor="middle">Creator</text><text class="t-s" x="70" y="102" text-anchor="middle">50 h/min total</text><rect class="n-ok" x="140" y="62" width="120" height="56" rx="8"/><text class="t-b" x="200" y="86" text-anchor="middle">Object storage</text><text class="t-s" x="200" y="102" text-anchor="middle">raw, multipart</text><rect class="n-ai" x="280" y="62" width="140" height="56" rx="8"/><text class="t-b" x="350" y="78" text-anchor="middle">Transcode DAG</text><text class="t-s" x="350" y="94" text-anchor="middle">1,800 tasks for</text><text class="t-s" x="350" y="110" text-anchor="middle">a 1-hour video</text><rect class="n" x="440" y="62" width="120" height="56" rx="8"/><text class="t-b" x="500" y="86" text-anchor="middle">Package</text><text class="t-s" x="500" y="102" text-anchor="middle">HLS/DASH ladder</text><rect class="n-ok" x="580" y="62" width="120" height="56" rx="8"/><text class="t-b" x="640" y="86" text-anchor="middle">Renditions</text><text class="t-s" x="640" y="102" text-anchor="middle">596 TB/day</text><rect class="zone" x="8" y="180" width="704" height="120" rx="8"/><text class="t-s" x="16" y="194">read path: playback</text><rect class="n-fde" x="20" y="212" width="110" height="56" rx="8"/><text class="t-b" x="75" y="236" text-anchor="middle">Viewers</text><text class="t-s" x="75" y="252" text-anchor="middle">112 PB/day</text><rect class="n" x="150" y="212" width="170" height="56" rx="8"/><text class="t-b" x="235" y="236" text-anchor="middle">CDN edges</text><text class="t-s" x="235" y="252" text-anchor="middle">10.4 Tbit/s average</text><rect class="n" x="340" y="212" width="140" height="56" rx="8"/><text class="t-b" x="410" y="236" text-anchor="middle">Origin shield</text><text class="t-s" x="410" y="252" text-anchor="middle">95% hit at edge</text><rect class="n-ok" x="500" y="212" width="200" height="56" rx="8"/><text class="t-b" x="600" y="228" text-anchor="middle">Manifest + segments</text><text class="t-s" x="600" y="244" text-anchor="middle">4 s each, 5 bitrates</text><text class="t-s" x="600" y="260" text-anchor="middle">origin ≈ 521 Gbit/s</text><path class="ar" d="M120 90 L136 90"/><path class="ar-d" d="M260 90 L276 90"/><path class="ar-d" d="M420 90 L436 90"/><path class="ar-d" d="M560 90 L576 90"/><path class="ar" d="M130 240 L146 240"/><path class="ar" d="M320 240 L336 240"/><path class="ar" d="M480 240 L496 240"/><path class="ln" d="M640 118 L640 208"/><text class="t-s" x="360" y="318" text-anchor="middle">egress is the biggest bill: application servers never touch video bytes</text></svg>`, cap: "Write path (top): uploads go straight to object storage and a DAG encodes chunks in parallel into a bitrate ladder (dashed: asynchronous). Read path (bottom): players fetch a manifest and pull segments from CDN edges, switching rendition per segment. Numbers are from the estimate table." },
      code: [{ t: "The three players in the ABR simulation (the file that was run)", lang: "Python", src: String.raw`def play(policy):
    t, buf, stall, startup = 0.0, 0.0, 0.0, None
    hist, picks = [], []
    for seg in range(int(VIDEO / SEG)):
        if policy == "1080p":
            r = 4
        elif policy == "240p":
            r = 0
        else:
            est = len(hist[-3:]) / sum(1 / x for x in hist[-3:]) if hist else 1.0   # harmonic mean
            r = max([i for i, (_, b) in enumerate(LADDER) if b <= 0.8 * est] or [0])
            if buf < 8:
                r = 0 if seg == 0 or buf < 4 else min(r, 1)
        mb = LADDER[r][1] * SEG
        dt = download(t, mb)
        hist.append(mb / dt)
        t += dt
        if startup is None:
            startup = dt
        else:
            if dt > buf:
                stall += dt - buf; buf = 0.0
            else:
                buf -= dt
        buf += SEG
        picks.append(r)
    switches = sum(1 for a, b in zip(picks, picks[1:]) if a != b)
    avg = sum(LADDER[r][1] for r in picks) / len(picks)
    return {"policy": policy, "startup_s": startup, "stall_s": stall, "avg_mbps": avg, "switches": switches,
            "share_1080p": picks.count(4) / len(picks), "share_240p": picks.count(0) / len(picks)}` }],
      follow: ["How do you count views at this scale? → Player heartbeats to a log, deduplicated per session, aggregated by stream jobs into sharded counters; the displayed count is eventually consistent.", "How would you cut CDN cost by 30%? → Better codecs for popular titles, per-title encoding ladders, higher hit ratios, and ISP-embedded caches at very large scale.", "A creator uploads copyrighted match footage. What happens? → Fingerprint matching against rights-holder references in the pipeline: block, monetise for the rights holder, or send for review.", "How do you make start-up fast? → A low first rendition, a small first segment, CDN pre-warming for predicted hits, and fetching the manifest and first segment in parallel."]
    },
    {
      q: "Design ride matching / nearby drivers (geo indexing)",
      l: "system design",
      src: "Classic · System design #14",
      a: `<h4>What they are testing</h4>
<p>A firehose of location updates, a spatial index that answers "drivers near this point" fast (geohash, S2, H3, quadtrees: Core 4, lesson 15), matching ranked by road ETA rather than straight-line distance, a trip state machine that never assigns one driver twice, and partitioning by geography. A strong answer keeps live locations in memory, not in database rows rewritten every few seconds.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Drivers report location; riders request a ride and see nearby cars; the system offers the ride to a good driver, who accepts within a timeout; the trip is tracked to completion. Non-functional: a match within a few seconds, locations at most about 5 s old, never two riders for one driver, each city keeps working if another region is down.</p>
<p><b>Estimates</b>, line by line:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Drivers online at peak</td><td><i>assumption</i></td><td>1,000,000</td></tr><tr><td>Location update every</td><td><i>assumption</i></td><td>4 s</td></tr><tr><td>Location updates per second</td><td>1,000,000 ÷ 4 s</td><td><b>250,000</b></td></tr><tr><td>Ingest bandwidth (100 bytes each)</td><td>250,000 × 100 bytes</td><td><b>25.0 MB/s</b></td></tr><tr><td>Ride requests per day</td><td><i>assumption</i></td><td>20,000,000</td></tr><tr><td>Average requests per second</td><td>20,000,000 ÷ 86,400 s</td><td><b>231</b></td></tr><tr><td>Peak requests per second (5×, office hours and rain)</td><td>231 × 5</td><td><b>1,157</b></td></tr><tr><td>Road-ETA calls per second (10 candidates each)</td><td>1,157 × 10</td><td><b>11,574</b></td></tr><tr><td>Live location state</td><td>1,000,000 × 100 bytes</td><td><b>100 MB</b></td></tr></tbody></table></div>
<p>Conclusion: 250,000 location updates a second would crush a relational database doing row updates, but the whole live state is only 100 MB: it belongs in memory, sharded by city. Ride requests (1,157 a second at peak) are modest; the routing service sees ten times that.</p>
<p><b>API.</b> Driver: <code>POST /v1/drivers/me/location {lat, lng, heading, ts}</code> every few seconds (or over a persistent connection); offers pushed to the app; <code>POST /v1/offers/{id}:accept</code>. Rider: <code>GET /v1/nearby?lat=…&amp;lng=…</code>; <code>POST /v1/rides {pickup, dropoff}</code> with an idempotency key → <code>{ride_id, status: "MATCHING"}</code>; status by push or SSE.</p>
<p><b>Data model.</b> In memory: <code>driver_id → (lat, lng, status AVAILABLE|OFFERED|ON_TRIP, updated_at)</code> plus a cell index <code>cell → set of driver IDs</code>. Durable: <code>rides(ride_id, rider_id, driver_id, state, pickup, dropoff, fare, timestamps)</code>. Location history goes to a log and a data lake, never to the trips database.</p>
<p><b>High-level design.</b> The location gateway writes each update to the city's geo shard and to the log. A ride request goes to matching, which queries the geo shard for available drivers near the pickup, asks the routing service for road ETAs, ranks, and offers the ride to the best driver by atomically setting that driver to OFFERED.</p>
<p><b>Deep dive 1: the cell search, measured.</b> 20,000 drivers were placed at random over a Mumbai-sized area and indexed by 6-character geohash (a string that encodes a cell; nearby points share a prefix; here each cell is about 1.15 km × 0.61 km, about 14 drivers per cell). 1,000 pickups asked for the 5 nearest drivers, checked against brute force:</p>
<div class="tbl"><table><thead><tr><th>Search</th><th>Wrong top-5 (of 1,000 pickups)</th><th>Drivers checked per query</th><th>Time per query</th></tr></thead><tbody><tr><td>Brute force over all 20,000 drivers</td><td>0 (it is the reference)</td><td>20,000</td><td>12.1 ms</td></tr><tr><td>Pickup cell only, stop when 5 found</td><td><b>705</b></td><td>15</td><td>0.04 ms</td></tr><tr><td>Cell + rings until the 5th is inside the searched area</td><td><b>0</b></td><td>131</td><td>0.21 ms</td></tr></tbody></table></div>
<p>Searching only the pickup's own cell was fast but wrong 705 times in 1,000: a pickup near a cell edge has close drivers in the next cell. The correct rule is to widen to the ring of neighbouring cells until the 5th driver found is closer than the edge of the area already searched. That needed one ring here and checked about 131 drivers instead of 20,000, about 0.21 ms vs 12.1 ms.</p>
<p><b>Deep dive 2: moving drivers.</b> At 30 km/h a driver moves about 33 m between updates. In the simulation only 5.3% of those moves crossed into a new cell, so most updates just overwrite a position; the cell sets change rarely. Redis GEO does the same with a geohash stored as a sorted-set score; H3 hexagons give every neighbour the same distance, which is why ride-hailing and surge pricing like them.</p>
<p><b>Deep dive 3: matching quality and no double assignment.</b> Straight-line nearest is wrong across a river or a one-way flyover, so rank the top ~10 by road ETA. The offer is a compare-and-set: AVAILABLE → OFFERED only if still AVAILABLE (a Redis script or a conditional write), with a 10 s expiry back to AVAILABLE. At peak, matching many riders and drivers together every 1–2 s beats greedy one-by-one matching on total waiting time.</p>
<p><b>Failure handling.</b> A geo shard dies: it is rebuilt within one update interval, because locations are soft state refreshed every 4 s. A driver loses signal mid-trip: the trip continues from its last state and the fare uses the route. Each city's matching is independent, so a bad deploy can be tried in one city first.</p>
<p><b>Variant: static places (design Yelp / "restaurants near me").</b> Places barely move, so there are no 250,000 updates a second; the problem becomes a read-heavy search where density varies wildly (thousands of cafés downtown, a handful in the suburbs) and results are ranked, not just listed. Build the geo index offline (nightly, or on each place edit through a queue), keep it in memory on read replicas, and cache popular areas. The index choice matters more than for drivers, so <code>proximity.py</code> measured it: 100,000 places, 85% of them in 12 dense districts of a 50 km × 50 km city, every answer checked against brute force.</p>
<div class="tbl"><table><thead><tr><th>Query</th><th>Fixed grid, 0.6 km cells</th><th>Fixed grid, 2.4 km cells</th><th>Quadtree, ≤ 64 places per leaf</th></tr></thead><tbody><tr><td>All places within 2 km, from where users are (2,829 found on average): places examined</td><td>4,055</td><td>5,971</td><td>3,349</td></tr><tr><td>20 nearest, downtown: places examined</td><td>599</td><td>2,725</td><td>111</td></tr><tr><td>20 nearest, quiet suburb: places examined (worst)</td><td>55 (231)</td><td>498 (8,107)</td><td>120 (231)</td></tr></tbody></table></div>
<p>Read it in two parts. A radius query in a dense area returns thousands of places, so every index does similar work; the fix is product, not data structure: ask for the top 20 by a ranking score and widen the radius only until you have enough. For "the 20 nearest", a fixed grid is good at one density and bad at the other: big cells examine 2,725 places downtown, small cells need many rings in the suburbs. The <b>quadtree</b> (split a square into four whenever it holds more than 64 places, built in 53 ms) adapts, examining about 110–120 places at both densities. Geohash prefixes of different lengths, Google's S2 cells or H3 give the same adaptivity in a form databases can index (Redis GEO, PostGIS, Elasticsearch <code>geo_point</code>). Then rank the candidates by distance, rating, open-now and personal signals, and paginate with a cursor (lesson 2).</p>
<h4>Trade-offs</h4>
<ul>
<li>Fixed cells (simple, uneven density) vs adaptive quadtrees (balanced, more complex).</li>
<li>Update frequency: fresher positions vs battery, bandwidth and write load.</li>
<li>Greedy matching (lowest latency) vs batched matching (better overall, 1–2 s delay).</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Live locations as Postgres rows updated 250,000 times a second.</li>
<li>Searching only the pickup cell (wrong 705 times in 1,000 in the run).</li>
<li>Ranking by straight-line distance.</li>
<li>No atomic status change, so two riders get one driver.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 320" role="img" aria-label="Ride matching with a geo cell index and estimated loads"><rect class="n" x="10" y="50" width="110" height="56" rx="8"/><text class="t-b" x="65" y="66" text-anchor="middle">Driver apps</text><text class="t-s" x="65" y="82" text-anchor="middle">every 4 s</text><text class="t-s" x="65" y="98" text-anchor="middle">1M online</text><rect class="n" x="140" y="50" width="140" height="56" rx="8"/><text class="t-b" x="210" y="74" text-anchor="middle">Location gateway</text><text class="t-s" x="210" y="90" text-anchor="middle">250K updates/s</text><rect class="n-ai" x="300" y="50" width="170" height="56" rx="8"/><text class="t-b" x="385" y="66" text-anchor="middle">Geo index (memory)</text><text class="t-s" x="385" y="82" text-anchor="middle">cell → drivers</text><text class="t-s" x="385" y="98" text-anchor="middle">100 MB, by city</text><rect class="n-fde" x="490" y="50" width="220" height="56" rx="8"/><text class="t-b" x="600" y="74" text-anchor="middle">Location stream</text><text class="t-s" x="600" y="90" text-anchor="middle">Kafka → data lake (25 MB/s)</text><rect class="n" x="10" y="180" width="110" height="56" rx="8"/><text class="t-b" x="65" y="204" text-anchor="middle">Rider app</text><text class="t-s" x="65" y="220" text-anchor="middle">request ride</text><rect class="n-ai" x="140" y="180" width="140" height="56" rx="8"/><text class="t-b" x="210" y="196" text-anchor="middle">Matching</text><text class="t-s" x="210" y="212" text-anchor="middle">1,157 requests/s</text><text class="t-s" x="210" y="228" text-anchor="middle">cell + rings</text><rect class="n" x="300" y="180" width="170" height="56" rx="8"/><text class="t-b" x="385" y="204" text-anchor="middle">Routing / ETA</text><text class="t-s" x="385" y="220" text-anchor="middle">12K calls/s</text><rect class="n-ok" x="490" y="180" width="220" height="56" rx="8"/><text class="t-b" x="600" y="204" text-anchor="middle">Trips DB</text><text class="t-s" x="600" y="220" text-anchor="middle">driver CAS: AVAILABLE→OFFERED</text><path class="ar" d="M120 78 L136 78"/><path class="ar" d="M280 78 L296 78"/><path class="ar-d" d="M470 78 L486 78"/><path class="ar" d="M120 208 L136 208"/><path class="ar" d="M230 180 L330 110"/><path class="ar" d="M280 208 L296 208"/><path class="ar" d="M470 208 L486 208"/><text class="t-s" x="320" y="150">nearby query</text><text class="t-s" x="360" y="272" text-anchor="middle">only 5.3% of updates move a driver to a new cell · cell + one ring checked 131 of 20,000 drivers (measured)</text></svg>`, cap: "Location updates land in an in-memory cell index sharded by city (and asynchronously in a log); matching searches the pickup cell and its ring, ranks by road ETA and offers to one driver with a compare-and-set. Numbers are from the estimate table and the measured search." },
      code: [{ t: "Ring search over geohash cells, stopping only when the answer is provably complete (the file that was run)", lang: "Python", src: String.raw`def ring_cells(lat, lng, k):
    """Cells at Chebyshev distance exactly k from the pickup's cell."""
    cells = set()
    for i in range(-k, k + 1):
        for j in range(-k, k + 1):
            if max(abs(i), abs(j)) == k:
                cells.add(geohash(lat + i * DLAT, lng + j * DLNG))
    return cells


def nearest(index, pos, lat, lng, n=5, safe=True):
    """Expand rings until n drivers are found AND (if safe) the n-th is closer than the area already covered."""
    cand, checked, k = [], 0, 0
    min_cell_km = min(DLAT * 111.2, DLNG * 111.2 * math.cos(math.radians(lat)))
    while True:
        for c in ring_cells(lat, lng, k):
            for d in index.get(c, ()):
                cand.append((km((lat, lng), pos[d]), d)); checked += 1
        cand.sort()
        covered = k * min_cell_km                     # every point within this distance has been searched
        if len(cand) >= n and (not safe or cand[n - 1][0] <= covered):
            return [d for _, d in cand[:n]], checked, k
        k += 1` }],
      follow: ["What changes for static places like Yelp? → No write storm: build a quadtree or multi-level geohash index offline, serve it from memory on read replicas, and rank the top ~20 candidates; the quadtree examined about 111 places downtown vs 2,725 for a 2.4 km fixed grid (measured).", "How do you show cars moving smoothly on the rider's map? → Push nearby drivers' positions every few seconds and interpolate along the road on the client.", "How do you shard cities that touch, such as an airport between two? → Shard by cell ranges rather than city names, and query neighbouring shards near borders.", "What changes for food delivery? → Matching adds restaurant preparation time and batching several orders per rider; the geo index stays the same.", "How do you test a matching change? → Replay historical requests and locations in a simulator, compare waiting times and acceptance, then try it in one city."]
    },
    {
      q: "Design a web crawler",
      l: "system design",
      src: "Classic · System design #15",
      a: `<h4>What they are testing</h4>
<p>A distributed pipeline around a very large work queue (the URL frontier), politeness toward websites (robots.txt, per-host rate limits), duplicate detection for URLs and near-duplicate pages at billions scale, prioritisation and recrawl freshness, and robustness against traps and hostile content. It also comes up in AI-company loops, because training-data and RAG ingestion crawlers face the same problems.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Start from seed URLs, fetch pages, extract links, crawl about a billion pages a month, store raw pages for indexing; respect robots.txt and crawl delays; prioritise important and frequently changing pages; recrawl by change rate; HTML only for version 1. Non-functional: horizontally scalable, no work lost when a worker crashes, never overloads a site, easy to extend.</p>
<p><b>Estimates</b>, line by line:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Pages per month</td><td><i>assumption</i></td><td>1,000,000,000</td></tr><tr><td>Average pages per second</td><td>1,000,000,000 ÷ (30 × 86,400 s)</td><td><b>386</b></td></tr><tr><td>Rate we plan for (headroom, retries)</td><td><i>assumption</i></td><td>1,000 pages/s</td></tr><tr><td>Average page size</td><td><i>assumption</i></td><td>100 KB</td></tr><tr><td>Raw HTML per month</td><td>1,000,000,000 × 100 KB</td><td><b>100 TB</b></td></tr><tr><td>Download bandwidth at the planned rate</td><td>1,000 × 100 KB × 8 bits</td><td><b>0.8 Gbit/s</b></td></tr><tr><td>Distinct URLs we must remember</td><td><i>assumption</i></td><td>10,000,000,000</td></tr><tr><td>Bloom filter bits per URL for 1% false positives</td><td>−ln(0.01) ÷ (ln 2)²</td><td><b>9.6 bits</b></td></tr><tr><td>Bloom filter memory</td><td>10,000,000,000 × 9.6 bits ÷ 8</td><td><b>12.0 GB</b></td></tr><tr><td>Polite rate per host</td><td><i>assumption</i></td><td>1 request/s</td></tr><tr><td>Hosts that must be in flight at once</td><td>1,000 pages/s ÷ 1 per host</td><td><b>1,000</b></td></tr></tbody></table></div>
<p>Conclusion: the bandwidth (0.8 Gbit/s) and storage are ordinary. The constraint is politeness: at one request per second per host, reaching 1,000 pages a second needs 1,000 different hosts in flight at once. And the "seen" set for 10,000,000,000 URLs only fits in memory as a Bloom filter.</p>
<p><b>API.</b> Mostly internal: <code>POST /v1/seeds {urls, priority}</code>, <code>GET /v1/hosts/{host}/status</code>, and a downstream event stream <code>page.fetched {url, fetched_at, status, content_hash, storage_key}</code>. Admin: block a host, change its rate.</p>
<p><b>Data model.</b> <code>urls(url_hash PK, url, host, priority, last_fetched, next_fetch, etag, content_hash)</code> in a wide-column store; raw pages in object storage as WARC files (the standard web-archive format); <code>hosts(host, robots_txt, fetched_at, crawl_delay, error_rate)</code>.</p>
<p><b>High-level design.</b> Frontier → fetchers (async HTTP, DNS cache, robots cache) → raw store → parser (links and text) → canonicalise → seen-filter → trap filter → back into the frontier.</p>
<p><b>Deep dive 1: canonical URLs, run.</b> The same page appears under many spellings. Lower-casing the host, dropping the default port, the fragment, tracking parameters and a trailing slash, and sorting the query turned 5 raw URLs into 2:</p>
<div class="tbl"><table><thead><tr><th>URL found in a page</th><th>Canonical form</th></tr></thead><tbody><tr><td><code>https://RiversideFC.example/News/Derby-Report/?utm_source=twitter</code></td><td><code>https://riversidefc.example/News/Derby-Report</code></td></tr><tr><td><code>https://riversidefc.example/News/Derby-Report#comments</code></td><td><code>https://riversidefc.example/News/Derby-Report</code></td></tr><tr><td><code>https://riversidefc.example:443/News/Derby-Report?ref=home</code></td><td><code>https://riversidefc.example/News/Derby-Report</code></td></tr><tr><td><code>https://riversidefc.example/News/Derby-Report?page=2&amp;lang=en</code></td><td><code>https://riversidefc.example/News/Derby-Report?lang=en&amp;page=2</code></td></tr><tr><td><code>https://riversidefc.example/News/Derby-Report?lang=en&amp;page=2&amp;fbclid=xyz</code></td><td><code>https://riversidefc.example/News/Derby-Report?lang=en&amp;page=2</code></td></tr></tbody></table></div>
<p>Note that the path keeps its case: on most servers <code>/News</code> and <code>/news</code> are different pages.</p>
<p><b>Deep dive 2: "have I seen this URL?", measured.</b> A <b>Bloom filter</b> is a bit array plus k hash functions: adding a URL sets k bits; a lookup says "maybe seen" if all k are set and "definitely new" otherwise. It can give false "seen" answers but never false "new" ones. Sized for 1% errors, 1,000,000 URLs used 9.6 bits each (1,198,133 bytes, k = 7). Probing it with 1,000,000 URLs never added gave 10,052 false "seen": <b>0.0101</b>, matching the design. A Python set of the same URLs needed 33,554,648 bytes for its hash table alone, before the strings. A false positive means a new page is occasionally skipped, which is acceptable; important URLs can be double-checked in the URL store.</p>
<p><b>Deep dive 3: politeness and priority.</b> Two levels of queues, as in the Mercator crawler design: front queues by priority, back queues per host, each with a next-allowed time; a heap over hosts picks the one whose time has come. Partition the frontier by hash of host across nodes, so exactly one node enforces each host's rate without coordination. Recrawl adaptively: halve the interval if the page changed, double it if not, and use conditional GET (<code>If-None-Match</code>) so unchanged pages cost a 304.</p>
<p><b>Failure handling and traps.</b> Fetchers are stateless; frontier entries are leased and return if a worker dies. Timeouts (5 s connect, 30 s total), a size cap and at most 5 redirects. Traps such as endless calendars: cap URLs per host and path depth, and lower priority for hosts that generate unbounded URLs. Back off hosts with rising 5xx or 429. Parse in a sandbox with memory and time limits: pages are untrusted input.</p>
<h4>Trade-offs</h4>
<ul>
<li>Breadth-first (coverage) vs priority-driven (quality and freshness).</li>
<li>Bloom filter (tiny memory, rare false skips) vs an exact set (exact, much more memory).</li>
<li>Partitioning by host (easy politeness, uneven for huge hosts) vs by URL hash (balanced, needs shared per-host limits).</li>
<li>Rendering JavaScript (complete pages, far more cost) vs HTML only: render only hosts that need it.</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>One global FIFO queue that hammers a single site with parallel requests.</li>
<li>Ignoring robots.txt and crawl delays.</li>
<li>No canonicalisation, so one page is crawled under many URLs.</li>
<li>No trap defences.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 320" role="img" aria-label="Web crawler pipeline with estimated loads"><rect class="n-ai" x="10" y="60" width="130" height="60" rx="8"/><text class="t-b" x="75" y="78" text-anchor="middle">URL frontier</text><text class="t-s" x="75" y="94" text-anchor="middle">priority queues</text><text class="t-s" x="75" y="110" text-anchor="middle">→ per-host queues</text><rect class="n" x="170" y="60" width="130" height="60" rx="8"/><text class="t-b" x="235" y="78" text-anchor="middle">Fetchers</text><text class="t-s" x="235" y="94" text-anchor="middle">1,000 pages/s</text><text class="t-s" x="235" y="110" text-anchor="middle">0.8 Gbit/s</text><rect class="n-ok" x="330" y="60" width="130" height="60" rx="8"/><text class="t-b" x="395" y="78" text-anchor="middle">Raw store</text><text class="t-s" x="395" y="94" text-anchor="middle">100 TB/month</text><text class="t-s" x="395" y="110" text-anchor="middle">WARC files</text><rect class="n" x="490" y="60" width="110" height="60" rx="8"/><text class="t-b" x="545" y="86" text-anchor="middle">Parser</text><text class="t-s" x="545" y="102" text-anchor="middle">sandboxed</text><rect class="n" x="490" y="180" width="110" height="60" rx="8"/><text class="t-b" x="545" y="206" text-anchor="middle">Canonicalise</text><text class="t-s" x="545" y="222" text-anchor="middle">strip tracking</text><rect class="n-fde" x="330" y="180" width="130" height="60" rx="8"/><text class="t-b" x="395" y="198" text-anchor="middle">Seen? (Bloom)</text><text class="t-s" x="395" y="214" text-anchor="middle">12 GB</text><text class="t-s" x="395" y="230" text-anchor="middle">1.01% false +</text><rect class="n" x="170" y="180" width="130" height="60" rx="8"/><text class="t-b" x="235" y="206" text-anchor="middle">Trap filter</text><text class="t-s" x="235" y="222" text-anchor="middle">depth, per-host cap</text><rect class="n" x="620" y="60" width="90" height="60" rx="8"/><text class="t-b" x="665" y="86" text-anchor="middle">Indexers</text><text class="t-s" x="665" y="102" text-anchor="middle">page.fetched</text><path class="ar" d="M140 90 L166 90"/><path class="ar" d="M300 90 L326 90"/><path class="ar" d="M460 90 L486 90"/><path class="ar" d="M545 120 L545 176"/><path class="ar" d="M490 210 L464 210"/><path class="ar" d="M330 210 L304 210"/><path class="ar" d="M170 210 L75 210 L75 124"/><path class="ar-d" d="M600 90 L616 90"/><text class="t-s" x="235" y="140" text-anchor="middle">each host ≤ 1 req/s</text><text class="t-s" x="120" y="236" text-anchor="middle">new URLs</text><text class="t-s" x="360" y="290" text-anchor="middle">1B pages/month = 386/s average · 1,000 hosts in flight at once to stay polite</text></svg>`, cap: "The frontier hands each host to one fetcher at a polite rate; pages go to object storage and the parser; new links are canonicalised, checked against the Bloom filter and trap rules, and only then re-enter the frontier. Numbers are from the estimate table and the measured Bloom filter." },
      code: [{ t: "A Bloom filter sized for a target false-positive rate (the file that was run)", lang: "Python", src: String.raw`class Bloom:
    def __init__(self, n, fpr):
        self.m = math.ceil(-n * math.log(fpr) / math.log(2) ** 2)    # bits
        self.k = round(self.m / n * math.log(2))                       # hash functions
        self.bits = bytearray((self.m + 7) // 8)

    def _idx(self, s):
        h = hashlib.blake2b(s.encode(), digest_size=16).digest()
        a, b = int.from_bytes(h[:8], "little"), int.from_bytes(h[8:], "little") | 1
        return [(a + i * b) % self.m for i in range(self.k)]          # double hashing

    def add(self, s):
        for i in self._idx(s):
            self.bits[i >> 3] |= 1 << (i & 7)

    def __contains__(self, s):
        return all(self.bits[i >> 3] >> (i & 7) & 1 for i in self._idx(s))` }],
      follow: ["How does crawling for an LLM training or RAG corpus differ? → The same core plus licence, robots and AI-specific opt-out handling, quality and PII filtering, and stronger near-duplicate removal.", "One host has 100 million pages. Does host partitioning still work? → Yes; its rate limit is the bottleneck, not the node. Give it several back queues within its allowed rate.", "How do you detect a change without downloading the page? → Conditional GET with ETag or Last-Modified, sitemap lastmod, and feeds.", "How do you catch near-duplicate pages? → SimHash fingerprints of the text; pages whose 64-bit fingerprints differ in only a few bits are treated as duplicates."]
    },
    {
      q: "Design a metrics and logging pipeline (ingest, storage, querying, retention)",
      l: "system design",
      src: "Classic · System design #16",
      a: `<h4>What they are testing</h4>
<p>A high-volume, bursty write path with a buffer; different storage engines for metrics (time series, compression, downsampling) and logs (inverted index vs columnar); the cardinality problem; tiered retention to control cost; per-team limits; and fast queries for dashboards and alerts. For a platform engineer this is daily life: describe it like someone who has run Prometheus and a log stack on Kubernetes.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Collect metrics (counters, gauges, histograms) and logs from all pods across clusters; dashboards and ad-hoc queries; alerts within a minute; metrics kept 15 days at full resolution then 13 months downsampled; logs 7 days hot and 90 days cold. Non-functional: ingestion never blocks applications; dashboard queries over 6 hours under 2 s at p95; per-team quotas; the monitoring system stays up when production is down.</p>
<p><b>Estimates</b>, line by line:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Pods across all clusters</td><td><i>assumption</i></td><td>20,000</td></tr><tr><td>Active metric series per pod</td><td><i>assumption</i></td><td>1,000</td></tr><tr><td>Active series</td><td>20,000 × 1,000</td><td><b>20,000,000</b></td></tr><tr><td>Scrape interval</td><td><i>assumption</i></td><td>15 s</td></tr><tr><td>Samples per second</td><td>20,000,000 ÷ 15 s</td><td><b>1,333,333</b></td></tr><tr><td>Compressed size per sample</td><td><i>public figure: Gorilla paper (Facebook, VLDB 2015)</i></td><td>1.37 bytes</td></tr><tr><td>Metrics storage per day</td><td>1,333,333 × 86,400 × 1.37 bytes</td><td><b>158 GB</b></td></tr><tr><td>Log lines per pod per second</td><td><i>assumption</i></td><td>50</td></tr><tr><td>Bytes per log line</td><td><i>assumption</i></td><td>300 bytes</td></tr><tr><td>Log ingest rate</td><td>20,000 × 50 × 300 bytes</td><td><b>300 MB/s</b></td></tr><tr><td>Raw logs per day</td><td>300 MB/s × 86,400 s</td><td><b>25.9 TB</b></td></tr><tr><td>Compression in a columnar store</td><td><i>assumption</i></td><td>10×</td></tr><tr><td>Stored logs per day</td><td>25.9 TB ÷ 10</td><td><b>2.6 TB</b></td></tr><tr><td>Series if someone adds user_id (1M users) to a 50-series metric</td><td>50 × 1,000,000</td><td><b>50,000,000</b></td></tr></tbody></table></div>
<p>In dollars (S3 list prices from lesson 1; the hot query tier on local disks is extra): 30 days of logs (78 TB) in S3 Standard cost <b>$1,767</b> a month; a year (949 TB) <b>$20,492</b>; a year with everything older than 30 days in Glacier Instant Retrieval <b>$5,251</b>. A year of metrics (57.7 TB) is $1,320. Retention policy, not the metrics system, sets this bill.</p>
<p>Conclusion: logs, at 25.9 TB a day raw, dominate storage cost by more than ten to one over metrics, so log retention and sampling policy matter most. For metrics, the danger is not volume but the number of series.</p>
<p><b>API.</b> Ingest: OTLP (the OpenTelemetry protocol) and Prometheus remote-write for metrics, OTLP or JSON batches for logs, each batch tagged with a tenant; 429 over quota. Query: PromQL-compatible <code>GET /api/v1/query_range?query=…&amp;start=…&amp;end=…&amp;step=…</code>; logs by time range and label filters. Alert rules as YAML in Git.</p>
<p><b>Data model.</b> A metric series is identified by its name plus its sorted labels, e.g. <code>http_requests_total{service="scores", route="/live", status="200"}</code>; samples are (series, timestamp, value) in 2-hour blocks with an inverted index from labels to series. Logs: rows (tenant, timestamp, service, pod, level, trace_id, message) in a columnar store, partitioned by day and sorted by (tenant, service, time), or label-indexed chunks (the Loki approach).</p>
<p><b>High-level design.</b> Agents on each node (OpenTelemetry Collector, Fluent Bit) batch and compress → ingest gateway (authentication, tenant limits, dropping bad labels) → Kafka, holding 24–72 hours to absorb spikes → a horizontally scalable Prometheus-compatible database (Mimir, Thanos or VictoriaMetrics) and a log store (ClickHouse or Loki) → blocks shipped to object storage → Grafana queries hot and cold. A rule evaluator runs alert queries every 15–30 s.</p>
<p><b>Deep dive 1: cardinality.</b> Every new combination of label values is a new series, with its own index entries and memory. Adding <code>user_id</code> to a 50-series metric for a million users makes 50,000,000 series: more than double the whole fleet's 20,000,000. Defences: per-tenant active-series limits at ingest, label allowlists, dropping or hashing high-cardinality labels, and keeping per-request detail in logs and traces where it belongs.</p>
<p><b>Deep dive 2: why a sample costs about a byte, measured.</b> The Gorilla paper's scheme stores each timestamp as the change in the gap from the previous one (usually zero: 1 bit) and each value as the XOR with the previous value (identical values: 1 bit; otherwise only the differing middle bits). Counted on three synthetic one-day series:</p>
<div class="tbl"><table><thead><tr><th>Series (1 day, 15 s scrapes)</th><th>Timestamp bits per sample</th><th>Value bits per sample</th><th>Bytes per sample (raw: 16)</th></tr></thead><tbody><tr><td>memory bytes (gauge, changes 10% of scrapes)</td><td>2.96</td><td>3.3</td><td><b>0.78</b></td></tr><tr><td>http_requests_total (counter)</td><td>2.96</td><td>20.2</td><td><b>2.89</b></td></tr><tr><td>cpu fraction, 3 decimals (noisy)</td><td>2.96</td><td>57.0</td><td><b>7.49</b></td></tr></tbody></table></div>
<p>A slowly changing gauge cost 0.78 bytes per sample, a steady counter 2.89, a noisy 3-decimal fraction 7.49, against 16 bytes raw. The estimate's 1.37 bytes is the paper's average over Facebook's production data; your own mix decides your number. Recent blocks stay in memory and on SSD, are compacted and uploaded to object storage, and are downsampled to 5-minute and 1-hour resolution for long ranges.</p>
<p><b>Deep dive 3: log storage and queries.</b> A full-text inverted index (Elasticsearch, OpenSearch) searches anything fast but costs a lot of storage and memory. Columnar storage compresses far better and is fast for filters and aggregations. Label-only indexing is cheapest but slow for needle-in-haystack searches. At 25.9 TB a day, columnar or label-indexed is the cost-sane choice, with <code>trace_id</code> as a column to jump from a trace to its logs. Cache dashboard queries by time bucket, precompute expensive ones as recording rules, and cap series and bytes per query.</p>
<p><b>Failure handling.</b> Storage slow: Kafka absorbs the backlog and agents buffer on local disk. Under extreme pressure, drop debug logs first. A small, separate meta-monitoring stack watches the main one, with a "dead man's switch" alert that fires if alerts stop arriving.</p>
<p><b>Follow-up: design the log itself (a Kafka-like queue).</b> The pipeline above leans on Kafka; interviewers sometimes ask you to design it. The pieces are in Core 4, lesson 10 (partitions, offsets, consumer groups, retention); the new part is the storage. Each partition is an <b>append-only log</b> split into <b>segment files</b> (a new file every N bytes, so retention deletes whole old files), plus a <b>sparse offset index</b> per segment: one (offset, byte position) entry every 4,096 bytes, the same interval as Kafka's default <code>log.index.interval.bytes</code>. To read offset x: binary-search the segment by its first offset, binary-search the index, scan forward a few kilobytes. <code>segment_log.py</code> wrote 200-byte messages on this machine (one NVMe SSD, ext4; numbers depend on the disk):</p>
<div class="tbl"><table><thead><tr><th>Write policy</th><th>Messages per second</th></tr></thead><tbody><tr><td>fsync after every message</td><td>565</td></tr><tr><td>fsync every 1,000 messages</td><td>394,296</td></tr><tr><td>No fsync (the OS page cache writes it out later)</td><td>1,267,678</td></tr></tbody></table></div>
<p>The log of 200,000 messages was 43 segments (42.4 MB) with a 10,007-entry index (120 KB), and every read by offset scanned at most 4,240 bytes. The fsync row is why Kafka's design does not fsync each message: it appends to the page cache and gets durability from <b>replication</b> instead. A write counts as committed when all in-sync replicas have it (<code>acks=all</code> with <code>min.insync.replicas=2</code>), so losing one broker's unflushed cache loses nothing committed. The rest of the design: a controller (KRaft, a Raft group) assigns partition leaders; producers batch and compress per partition; consumers fetch by offset and commit their position; reads of recent data come from the page cache, so consumers that keep up never touch the disk.</p>
<h4>Trade-offs</h4>
<ul>
<li>Pull scraping (target health for free) vs push (short-lived jobs, across networks).</li>
<li>Full-text index (search speed) vs columnar or label-only (cost).</li>
<li>Retention and resolution vs cost; sampling info and debug logs vs completeness.</li>
<li>Managed observability service (fast to adopt, expensive at volume) vs self-hosted (cheaper per GB, needs a team).</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Unbounded label cardinality.</li>
<li>Writing straight from applications to storage with no buffer.</li>
<li>The same retention for everything.</li>
<li>Alerting that depends on the cluster it monitors.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 320" role="img" aria-label="Metrics and logging pipeline with estimated loads"><rect class="n" x="10" y="120" width="110" height="56" rx="8"/><text class="t-b" x="65" y="136" text-anchor="middle">20K pods</text><text class="t-s" x="65" y="152" text-anchor="middle">OTel / Fluent Bit</text><text class="t-s" x="65" y="168" text-anchor="middle">agents batch</text><rect class="n-ai" x="140" y="120" width="120" height="56" rx="8"/><text class="t-b" x="200" y="136" text-anchor="middle">Ingest gateway</text><text class="t-s" x="200" y="152" text-anchor="middle">tenant limits</text><text class="t-s" x="200" y="168" text-anchor="middle">drop bad labels</text><rect class="n-fde" x="280" y="120" width="110" height="56" rx="8"/><text class="t-b" x="335" y="144" text-anchor="middle">Kafka buffer</text><text class="t-s" x="335" y="160" text-anchor="middle">24–72 h</text><rect class="n-ok" x="410" y="40" width="150" height="56" rx="8"/><text class="t-b" x="485" y="56" text-anchor="middle">TSDB (Mimir)</text><text class="t-s" x="485" y="72" text-anchor="middle">1.3M samples/s</text><text class="t-s" x="485" y="88" text-anchor="middle">158 GB/day</text><rect class="n-ok" x="410" y="200" width="150" height="56" rx="8"/><text class="t-b" x="485" y="216" text-anchor="middle">Log store</text><text class="t-s" x="485" y="232" text-anchor="middle">300 MB/s raw</text><text class="t-s" x="485" y="248" text-anchor="middle">2.6 TB/day stored</text><rect class="n" x="580" y="120" width="130" height="56" rx="8"/><text class="t-b" x="645" y="144" text-anchor="middle">Object storage</text><text class="t-s" x="645" y="160" text-anchor="middle">long retention</text><rect class="n-warn" x="580" y="40" width="130" height="56" rx="8"/><text class="t-b" x="645" y="64" text-anchor="middle">Rule evaluator</text><text class="t-s" x="645" y="80" text-anchor="middle">alerts every 30 s</text><rect class="n" x="580" y="220" width="130" height="56" rx="8"/><text class="t-b" x="645" y="244" text-anchor="middle">Query (Grafana)</text><text class="t-s" x="645" y="260" text-anchor="middle">cache, limits</text><path class="ar" d="M120 148 L136 148"/><path class="ar" d="M260 148 L276 148"/><path class="ar" d="M390 135 L406 75"/><path class="ar" d="M390 160 L406 222"/><path class="ar-d" d="M560 85 L576 135"/><path class="ar-d" d="M560 222 L576 165"/><path class="ar" d="M560 60 L576 60"/><path class="ar" d="M560 240 L576 245"/><text class="t-s" x="360" y="300" text-anchor="middle">20M active series · logs dominate storage: 25.9 TB/day raw before compression</text></svg>`, cap: "Agents batch telemetry to a gateway that enforces tenant limits; Kafka buffers spikes; metrics go to a time-series database and logs to a columnar or label-indexed store, both tiering to object storage. Numbers are from the estimate table." },
      code: [{ t: "Counting Gorilla-style bits for timestamps and values (the file that was run)", lang: "Python", src: String.raw`def ts_bits(ts):
    bits, prev_d = 64 + 14, ts[1] - ts[0]          # first timestamp in full, first delta in 14 bits
    for a, b in zip(ts[1:], ts[2:]):
        d = b - a; dod = d - prev_d; prev_d = d
        if dod == 0: bits += 1
        elif -63 <= dod <= 64: bits += 2 + 7
        elif -255 <= dod <= 256: bits += 3 + 9
        elif -2047 <= dod <= 2048: bits += 4 + 12
        else: bits += 4 + 32
    return bits


def f2i(x):
    return struct.unpack(">Q", struct.pack(">d", x))[0]


def val_bits(vals):
    bits, prev = 64, f2i(vals[0])
    lead_p, trail_p = None, None
    for v in vals[1:]:
        x = f2i(v) ^ prev; prev = f2i(v)
        if x == 0:
            bits += 1; continue
        lead = 64 - x.bit_length(); trail = (x & -x).bit_length() - 1
        lead = min(lead, 31)
        if lead_p is not None and lead >= lead_p and trail >= trail_p:
            bits += 2 + (64 - lead_p - trail_p)        # fits in the previous window
        else:
            bits += 2 + 5 + 6 + (64 - lead - trail); lead_p, trail_p = lead, trail
    return bits` }],
      follow: ["Design the queue itself (Kafka)? → Partitions as append-only segment files with a sparse offset index; batch writes and rely on replication (acks=all, min.insync.replicas=2) rather than fsync per message: 565 msgs/s with fsync each vs 394,296 with fsync per 1,000 (measured on one SSD).", "A team adds user_id as a label and the time-series database falls over. Immediate and long-term fix? → Immediately drop the label with relabelling at the gateway; long term, per-tenant series limits and CI checks on metric definitions.", "How do you follow one slow request across metrics, logs and traces? → Histogram exemplars link to trace IDs, logs carry trace_id, and Grafana jumps between them.", "How do you halve log cost? → Sample or drop debug and info at the agent, shorten hot retention, use columnar compression, and log structured fields instead of long text.", "How is the pipeline itself monitored? → A separate small monitoring stack with its own alert route and a dead man's switch."]
    },
    {
      q: "Design an ad-click aggregator with a real-time top-K (most-clicked ads, trending clips)",
      l: "system design",
      src: "Classic · System design #17",
      a: `<h4>What they are testing</h4>
<p>Stream processing under real conditions: event time and late events, duplicates from retries and replays, windows, a top-K over a huge key space (exact vs approximate counting: count-min sketch plus a heap), hot keys, and reconciling a fast streaming answer with a slow exact batch answer. The money angle (advertisers are billed per click) forces you to say which numbers must be exact.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Functional: record every ad click and redirect the user to the advertiser; clicks per ad per minute, queryable over any time range; the 100 most-clicked ads and the trending highlight clips over the last 1, 5 and 60 minutes, optionally per country. Non-functional: dashboards fresh within a minute; billing counts exact and auditable, with every raw click kept; late clicks from offline phones and duplicate clicks from retries handled; the redirect never waits on analytics; a bug in the aggregation can be fixed by reprocessing.</p>
<p><b>Estimates</b>, line by line:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Ad clicks per day</td><td><i>assumption</i></td><td>1,000,000,000</td></tr><tr><td>Average clicks per second</td><td>1,000,000,000 ÷ 86,400 s</td><td><b>11,574</b></td></tr><tr><td>Peak (big match, <i>5× assumption</i>)</td><td>11,574 × 5</td><td><b>57,870/s</b></td></tr><tr><td>Bytes per raw click event</td><td><i>assumption</i></td><td>200 bytes</td></tr><tr><td>Raw ingest at peak</td><td>57,870 × 200 bytes</td><td><b>11.6 MB/s</b></td></tr><tr><td>Raw clicks per day</td><td>1,000,000,000 × 200 bytes</td><td><b>200 GB</b></td></tr><tr><td>Raw kept 90 days for audit and recompute</td><td>200 GB × 90</td><td><b>18 TB</b></td></tr><tr><td>Active ads</td><td><i>assumption</i></td><td>2,000,000</td></tr><tr><td>Ads clicked in a given minute</td><td><i>assumption: 25%</i></td><td>500,000</td></tr><tr><td>Aggregate rows per day (ad, minute)</td><td>500,000 × 1,440</td><td><b>720,000,000</b></td></tr><tr><td>Exact counters for one minute in memory</td><td>500,000 × <i>~50 bytes</i> (key, count, hash-map overhead)</td><td><b>25 MB</b></td></tr><tr><td>Distinct clips and search terms for "trending"</td><td><i>assumption</i></td><td>300,000,000 per day</td></tr><tr><td>Exact counters for those</td><td>300,000,000 × 50 bytes</td><td><b>15 GB per window</b></td></tr><tr><td>Count-min sketch: error ≤ 0.1% of the window's clicks, 99.3% sure</td><td>w = e ÷ 0.001 = 2,719; d = 5 (1 − e<sup>−5</sup> = 99.3%); 2,719 × 5 × 4 bytes</td><td><b>54 KB per window</b></td></tr></tbody></table></div>
<p>Conclusion: per-ad counts are small enough to keep exactly (25 MB a minute), so billing never needs approximation. The hard parts are elsewhere: 57,870 clicks a second at peak that arrive late and duplicated, one hot ad that can dominate a partition, and a trending top-K over 300,000,000 keys where exact counters cost 15 GB per window and a sketch 54 KB.</p>
<p><b>API.</b> <code>GET /c/{click_token}</code>: the click tracker logs the click and answers <code>302</code> to the advertiser's URL. The signed token carries ad id, placement and an expiry, and the tracker adds a unique <code>click_id</code> and the event time. Queries: <code>GET /v1/ads/{ad_id}/clicks?from=…&amp;to=…&amp;granularity=minute</code> returns <code>[{bucket, count, final}]</code>, where <code>final</code> is true once the batch path has confirmed the bucket. <code>GET /v1/top?window=5m&amp;k=100&amp;country=IN</code> returns <code>[{item, count, approximate}]</code>.</p>
<p><b>Data model.</b> Raw clicks: a Kafka topic keyed by <code>ad_id</code> (7 days), copied to object storage as Parquet files partitioned by hour (90 days). Aggregates: <code>ad_clicks_minute(ad_id, minute, count, source, version)</code>, primary key (ad_id, minute), in an OLAP store built for time-bucketed aggregates (ClickHouse, Apache Druid or Apache Pinot). Writes are <b>upserts</b>, so replays and corrections replace rows. Top-K: <code>top_k(window_end, window, country, rank, item, est_count)</code>, with the latest lists in Redis.</p>
<p><b>High-level design.</b> Click tracker (stateless, behind the load balancer; writes the click to Kafka with <code>acks=all</code> and spools to local disk if Kafka is unreachable, then redirects) → Kafka, 64 partitions (<i>assumption</i>: about 900 clicks a second each at peak) → stream job A (Flink): deduplicate by <code>click_id</code>, one-minute tumbling event-time windows, 30 s watermark plus 10 minutes of allowed lateness, upsert per (ad, minute) → OLAP store. Stream job B: count-min sketch plus a top-K heap per window and country → Redis. A sink copies raw clicks to object storage; an hourly batch job (Spark) recomputes exact, deduplicated counts and <b>reconciles</b>: it overwrites the streaming rows with <code>source = batch, final = true</code> and alerts if the difference exceeds a threshold.</p>
<p><b>Deep dive 1: streaming vs batch, measured.</b> One simulated hour: 300,000 clicks on 2,000 ads (Zipf popularity), delays as in Core 4, lesson 18 (most under a second, 8% 2–20 s, 2% 30–300 s) and 0.5% client retries that resend the same <code>click_id</code>. Streaming path deliberately simple: one-minute windows, 30 s watermark, late clicks dropped, no deduplication. Batch path: every raw click, deduplicated:</p>
<div class="tbl"><table><thead><tr><th></th><th>Count</th></tr></thead><tbody><tr><td>Real clicks</td><td>300,000</td></tr><tr><td>Raw events received (with retries)</td><td>301,382 (1,382 duplicates)</td></tr><tr><td>Late clicks the stream dropped</td><td>5,230</td></tr><tr><td>Streaming total</td><td>296,152</td></tr><tr><td>Batch total</td><td><b>300,000</b></td></tr><tr><td>Ads whose hourly count differed</td><td><b>961 of 2,000</b></td></tr><tr><td>Top ad: streaming vs batch</td><td>50,099 vs 50,726 (627 short)</td></tr></tbody></table></div>
<p>The two errors point in opposite directions (duplicates add, dropped late clicks subtract), so the total looks only 1.3% off while almost half the ads are wrong, and the biggest advertiser by 627 clicks. That is why billing reads the batch rows. Deduplication and allowed lateness in the stream shrink the gap (in lesson 18, allowed lateness turned 756 drops into corrections), and the reconciliation difference becomes a data-quality metric with an alert.</p>
<p><b>Deep dive 2: top-K, measured.</b> Lesson 2's run (1,000,000 Zipf clicks, 64,867 distinct clips): a 16 KB count-min sketch with a 10-entry heap returned exactly the true top 10 in order, overstated by 153 to 430 clicks each; 64 KB cut that to 19 to 58. To distribute it, <b>partition by item</b>: each clip is counted on exactly one partition, so each partition's local top-K is right for its clips, and the global top-K is the best K of the P × K local candidates. If the stream must be partitioned another way, sketches built with the same hash functions add element-wise and candidate lists merge. For "last 60 minutes", keep 60 one-minute sketches and candidate lists and combine them at query time, or use 5-minute buckets for longer windows.</p>
<p><b>Deep dive 3: the hot ad.</b> Keyed by <code>ad_id</code>, one ad with a big share of clicks (the top item had 13.44% of clicks in the Zipf run) puts all its load on one partition and one Flink task. Fixes: pre-aggregate in the click tracker (count per ad per second locally and send partial counts, keeping raw clicks on a separate topic for the batch path), or salt the key (<code>ad_id#0</code> to <code>ad_id#7</code>) and sum the eight partial counts in a second, much smaller stage.</p>
<p><b>Failure handling.</b> Flink checkpoints every 30 s; after a crash it replays from the checkpointed Kafka offsets. Upsert sinks make that harmless (lesson 18: an increment sink ended 2,000 too high, an upsert sink exact). A bad deploy that miscounted for a day is fixed by reprocessing from Kafka (7 days) or from object storage (90 days) and overwriting the rows. If the OLAP store is down, Kafka buffers; the redirect path does not depend on any of this.</p>
<h4>Trade-offs</h4>
<ul>
<li>Exact counts (needed for billing, cheap per ad) vs a count-min sketch (needed for 300,000,000 trending keys, approximate).</li>
<li>Short watermark (fresh dashboards, more late clicks) vs long (complete, stale); allowed lateness and the batch path cover the gap.</li>
<li>One streaming path with careful exactly-once (simpler to run) vs streaming plus batch reconciliation (two code paths, but an exact, auditable answer).</li>
<li>Pre-aggregating at the edge (less load) vs raw events everywhere (simpler, easier to audit).</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Counting in processing time, or with <code>INCR</code> per click and no deduplication.</li>
<li>Using an approximate sketch for the numbers advertisers are billed on.</li>
<li>Making the redirect wait for analytics writes.</li>
<li>Merging per-partition top-K lists when items are spread over partitions: an item that is eleventh on every partition appears in no local list but can be first overall.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 340" role="img" aria-label="Ad-click aggregator with streaming and batch paths, estimated loads and measured reconciliation">
<rect class="n" x="10" y="60" width="110" height="60" rx="8"/><text class="t-b" x="65" y="80" text-anchor="middle">Click tracker</text><text class="t-s" x="65" y="96" text-anchor="middle">302 redirect</text><text class="t-s" x="65" y="112" text-anchor="middle">57,870/s peak</text>
<rect class="n-fde" x="145" y="60" width="110" height="60" rx="8"/><text class="t-b" x="200" y="80" text-anchor="middle">Kafka</text><text class="t-s" x="200" y="96" text-anchor="middle">64 partitions</text><text class="t-s" x="200" y="112" text-anchor="middle">11.6 MB/s, 7 days</text>
<rect class="n-ai" x="285" y="20" width="170" height="70" rx="8"/><text class="t-b" x="370" y="40" text-anchor="middle">Stream job A</text><text class="t-s" x="370" y="56" text-anchor="middle">dedup click_id, 1-min windows</text><text class="t-s" x="370" y="72" text-anchor="middle">watermark 30 s + 10 min late</text>
<rect class="n-ai" x="285" y="104" width="170" height="56" rx="8"/><text class="t-b" x="370" y="124" text-anchor="middle">Stream job B</text><text class="t-s" x="370" y="142" text-anchor="middle">count-min 54 KB + heap</text>
<rect class="n-ok" x="485" y="20" width="110" height="70" rx="8"/><text class="t-b" x="540" y="42" text-anchor="middle">OLAP store</text><text class="t-s" x="540" y="58" text-anchor="middle">upsert (ad, min)</text><text class="t-s" x="540" y="74" text-anchor="middle">720M rows/day</text>
<rect class="n-ok" x="485" y="104" width="110" height="56" rx="8"/><text class="t-b" x="540" y="128" text-anchor="middle">Redis</text><text class="t-s" x="540" y="144" text-anchor="middle">top-K lists</text>
<rect class="n" x="615" y="62" width="95" height="56" rx="8"/><text class="t-b" x="662" y="86" text-anchor="middle">Query API</text><text class="t-s" x="662" y="104" text-anchor="middle">dashboards</text>
<rect class="n" x="145" y="190" width="150" height="56" rx="8"/><text class="t-b" x="220" y="212" text-anchor="middle">Object storage</text><text class="t-s" x="220" y="230" text-anchor="middle">200 GB/day, 90 days</text>
<rect class="n-warn" x="325" y="190" width="170" height="56" rx="8"/><text class="t-b" x="410" y="212" text-anchor="middle">Hourly batch</text><text class="t-s" x="410" y="230" text-anchor="middle">exact, deduplicated</text>
<path class="ar" d="M120 90 L141 90"/><path class="ar" d="M255 80 L281 58"/><path class="ar" d="M255 100 L281 128"/><path class="ar" d="M455 55 L481 55"/><path class="ar" d="M455 132 L481 132"/><path class="ar" d="M595 60 L611 80"/><path class="ar" d="M595 130 L611 104"/><path class="ar-d" d="M200 120 L200 186"/><path class="ar-d" d="M295 218 L321 218"/><path class="ar-d" d="M410 190 L410 174 L469 174 L469 82 L481 82"/>
<text class="t-s" x="510" y="212">reconcile: overwrite</text><text class="t-s" x="510" y="228">OLAP rows, final = true</text>
<text class="t-s" x="20" y="284">Measured hour (300,000 clicks): stream 296,152 (5,230 late dropped, 1,382 retries counted) vs batch 300,000;</text>
<text class="t-s" x="20" y="302">961 of 2,000 ads differed. Top-K: a 16 KB sketch + heap found the exact top 10 of 1,000,000 Zipf clicks.</text>
<text class="t-s" x="20" y="326">Rates and sizes are from the estimate table; the two measured lines are from runs in this module.</text>
</svg>`, cap: "Clicks are redirected and logged once, then counted twice: a streaming path for fresh dashboards and trending top-K, and an hourly exact batch path that reconciles and becomes the billed number." },
      code: [{ t: "Count-min sketch and the top-K candidate heap (from cms.py, the file that was run)", lang: "Python", src: String.raw`import random

P = (1 << 61) - 1                       # a large prime for the hash family

class CountMin:
    def __init__(self, width, depth=4, seed=1):
        r = random.Random(seed)
        self.w, self.d = width, depth
        self.ab = [(r.randrange(1, P), r.randrange(P)) for _ in range(depth)]   # one hash per row
        self.rows = [[0] * width for _ in range(depth)]          # 32-bit counters in a real system
    def _idx(self, x):
        return [((a * x + b) % P) % self.w for a, b in self.ab]
    def add(self, x, c=1):                  # returns the estimate after adding
        est = None
        for row, i in zip(self.rows, self._idx(x)):
            row[i] += c; v = row[i]; est = v if est is None or v < est else est
        return est
    def estimate(self, x):
        return min(row[i] for row, i in zip(self.rows, self._idx(x)))

def top_k(stream, width=1024, k=10):
    cm, cand = CountMin(width, seed=3), {}      # cand: item -> latest estimate (the heap's contents)
    for x in stream:                            # x: an integer item id
        est = cm.add(x)
        if x in cand or len(cand) < k:
            cand[x] = est
        else:
            smallest = min(cand, key=cand.get)  # with k = 10 a scan is as fast as a heap
            if est > cand[smallest]:
                del cand[smallest]; cand[x] = est
    return sorted(cand.items(), key=lambda kv: -kv[1])` }],
      follow: ["How do you keep bot and fraud clicks out of billing? → A filtering stage before aggregation (known bot lists, rate per device and IP, click-to-impression timing), and the batch path applies the final, slower rules; billed counts exclude flagged clicks.", "Why not Redis INCR per click? → No deduplication, no event time, no replay or audit trail, and a hot ad becomes one hot key; fine for a prototype, not for billing.", "Is the streaming-plus-batch design still needed if Flink gives exactly-once? → Exactly-once covers replays inside the pipeline, not clicks later than the allowed lateness, bugs in the counting logic, or rules that change after the fact; the batch recompute from raw events covers all three.", "How would you show the top 100 per country for 200 countries? → One sketch and candidate heap per country per window: 200 × 54 KB is about 11 MB per window, merged over time buckets at query time."]
    },
    {
      q: "Design a distributed key-value store (Dynamo-style: always writable, highly available)",
      l: "system design",
      src: "Classic · System design #18",
      a: `<h4>What they are testing</h4>
<p>Whether you can assemble Core 4's pieces into one system and defend each choice: consistent hashing with virtual nodes (lesson 8), replication and quorums (lesson 7), what happens when a node fails and returns (sloppy quorum, hinted handoff, read repair, anti-entropy with Merkle trees), conflicting writes (version vectors or last-write-wins, lesson 9), and the storage engine on each node (LSM-tree, lesson 17). The design follows Amazon's Dynamo paper; Cassandra and Riak are open-source descendants.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Functional: <code>put(key, value)</code>, <code>get(key)</code>, delete; values up to about 1 MB; keys are opaque strings. Non-functional: writes always accepted even when nodes or a network link fail (availability over strict consistency); single-digit millisecond p99 latency; scale by adding nodes without downtime; consistency tunable per request; no single point of failure.</p>
<p><b>Estimates</b>, line by line (<code>estimates.py</code>):</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Keys</td><td><i>assumption</i></td><td>1,000,000,000</td></tr><tr><td>Bytes per item</td><td><i>assumption: 1,000-byte value + 50-byte key</i></td><td>1,050</td></tr><tr><td>Raw data</td><td>1,000,000,000 × 1,050 bytes</td><td><b>1.05 TB</b></td></tr><tr><td>With N = 3 replicas</td><td>1.05 TB × 3</td><td><b>3.15 TB</b></td></tr><tr><td>Nodes needed for storage</td><td>3.15 TB ÷ (<i>2 TB disk × 50% target fill</i>)</td><td>3.1</td></tr><tr><td>Peak operations</td><td><i>assumption: 300,000/s, 80% reads</i></td><td>240,000 reads, 60,000 writes</td></tr><tr><td>Replica operations (R = 2, N = 3)</td><td>240,000 × 2 + 60,000 × 3</td><td><b>660,000/s</b></td></tr><tr><td>Nodes needed for throughput</td><td>660,000 ÷ <i>25,000 per node</i></td><td><b>26.4</b></td></tr><tr><td>Replicated write bandwidth</td><td>60,000 × 3 × 1,050 bytes</td><td>189 MB/s</td></tr></tbody></table></div>
<p>Conclusion: the data would fit on 4 nodes, but throughput needs about 27; plan 30 for headroom and failures. So the design is about spreading load evenly and surviving node failures, not about capacity.</p>
<p><b>API.</b> <code>PUT /v1/kv/{key}</code> with optional <code>context</code> (the version the client last read) and per-request <code>w</code>; <code>GET /v1/kv/{key}?r=2</code> returns the value(s) and a context. If concurrent versions exist, GET returns all of them (siblings) and the client's next PUT with that context resolves them; or the store applies last-write-wins and returns one.</p>
<p><b>Data model.</b> On each node: an LSM-tree (Core 4, lesson 17) mapping key → (version vector, value or tombstone). A <b>version vector</b> is a small map from node to counter that shows whether one version descends from another or the two are concurrent. Cluster metadata (the ring: which node owns which token ranges) is spread by a gossip protocol, where each node periodically exchanges state with a few random peers.</p>
<p><b>High-level design.</b> Each node places 64 or more virtual nodes on a hash ring. A key's <b>preference list</b> is the next N = 3 distinct nodes clockwise. Any node can act as <b>coordinator</b> for a request: it forwards the put to all three replicas and replies once W = 2 have acknowledged; a get asks the replicas and replies once R = 2 have answered, returning the newest version. With R + W &gt; N, every read quorum overlaps every write quorum (Core 4, lesson 7).</p>
<p><b>Deep dive 1: a node fails and comes back, simulated.</b> <code>dynamo.py</code> runs five nodes in one process: 10,000 keys written, node C taken down, 3,000 updates, C restored, then 10,000 reads of random keys (C missed every update while down):</p>
<div class="tbl"><table><thead><tr><th>Configuration</th><th>Failed writes</th><th>Hints handed back</th><th>Stale reads</th><th>Read repairs</th><th>C's copies still stale</th></tr></thead><tbody><tr><td>R=1 W=1, no handoff, no repair</td><td>0</td><td>0</td><td><b>516</b></td><td>0</td><td>1,625</td></tr><tr><td>R=1 W=1, no handoff, read repair on</td><td>0</td><td>0</td><td>516</td><td>0</td><td>1,625</td></tr><tr><td>R=2 W=2, no handoff</td><td>0</td><td>0</td><td><b>0</b></td><td>0</td><td>1,625</td></tr><tr><td>R=2 W=2, read repair on</td><td>0</td><td>0</td><td>0</td><td>755</td><td><b>870</b></td></tr><tr><td>R=1 W=1, hinted handoff on</td><td>0</td><td>1,862</td><td><b>0</b></td><td>0</td><td>0</td></tr><tr><td>R=1 W=3 (strict)</td><td><b>1,862</b></td><td>0</td><td>0</td><td>0</td><td>0</td></tr></tbody></table></div>
<p>Read it row by row. With R = 1, about 5% of reads landed on C's stale copy. Read repair did nothing there, because a single reply has nothing to compare with. R = 2 with W = 2 removed stale reads entirely, but C stayed wrong underneath; with read repair on, each read that saw C's old version rewrote it, fixing 755 copies as a side effect. <b>Hinted handoff</b> (a stand-in node accepts C's writes with a note "this belongs to C" and hands them over when C returns) fixed all of them before any read. And W = 3 shows the price of strictness: every one of the 1,862 updates whose key had C as a replica was refused. That last row is why Dynamo-style stores use a <b>sloppy quorum</b>: count acknowledgements from the first N <i>healthy</i> nodes, so writes keep succeeding.</p>
<p><b>Deep dive 2: anti-entropy with Merkle trees.</b> Handoff fails if the stand-in also dies, and read repair only touches keys someone reads. A background job compares replicas. Sending every key would cost the whole data set; instead each node keeps a <b>Merkle tree</b>, a tree of hashes in which each leaf hashes one range of keys and each parent hashes its two children. Two nodes compare roots and descend only into subtrees whose hashes differ. Measured between C and B over their 3,466 shared keys: after 30 updates missed, 14 keys differed; the walk compared 187 hashes and exchanged 51 keys. After 3,000 missed updates, 904 differed and the walk exchanged 2,460 keys: Merkle trees pay off when replicas are mostly in sync, which is the normal case.</p>
<p><b>Deep dive 3: conflicting writes.</b> With W &lt; N and sloppy quorums, two clients can update the same key on different replicas. Last-write-wins by timestamp is simple and silently drops one write (and depends on clocks). Version vectors detect that two versions are concurrent and keep both as siblings for the application to merge, as Dynamo's shopping cart did (a merged cart can resurrect a deleted item). For counters and sets, CRDTs merge automatically (Question 19).</p>
<p><b>Failure handling.</b> A failed node: sloppy quorum plus hints; a permanently lost node: its ranges are re-replicated from the other replicas and the ring hands its virtual nodes to others (each new owner pulls only its share). Network partition: both sides keep accepting writes (AP); version vectors and anti-entropy reconcile afterwards. Hot keys: consistent hashing spreads keys, not traffic (Core 4, lesson 8); add a small cache in front, or split the key.</p>
<p><b>Variant: a distributed cache instead of a store (design Memcached or a Redis cluster).</b> Same partitioning, different promises: a cache may lose data, so there are no quorums, hints or Merkle trees. What matters is that adding or losing a node does not empty the cache (every miss lands on the database) and that one hot key does not melt one node. <code>cache_cluster.py</code> measured both, with clients choosing the node for each key:</p>
<ul>
<li><b>Keys moved when a fifth node joins:</b> <code>hash(key) % N</code> moved 79,978 of 100,000 keys (80%); a ring with 100 virtual nodes per server moved 19,017 (19%, close to the ideal 20%).</li>
<li><b>Hit rate</b> on a Zipf workload (1,000,000 clips, 400,000 requests, 20,000 keys per node's LRU), fifth node added halfway: mod N fell from 73.1% to 61.2% over the next 50,000 requests; the ring only to 71.7%. That 12-point drop is extra database load at exactly the moment you were adding capacity.</li>
<li><b>Hot keys:</b> the most popular clip alone was 6.9% of all requests, and the busiest node carried 26.0% of traffic (1.30× the average). Rebalancing cannot split one key; replicate hot keys to several nodes, or keep a tiny in-process cache in the app servers for the top few hundred keys.</li>
</ul>
<p>Redis Cluster uses a variant: 16,384 fixed <b>hash slots</b> (<code>CRC16(key) mod 16384</code>) assigned to nodes, and resharding moves whole slots, which has the same "only a share moves" property as a ring. Each primary can have replicas for failover; writes are asynchronous to replicas, so a failover can lose the last few writes, acceptable for a cache. Cache patterns (cache-aside, stampedes, invalidation) are Core 4, lesson 4.</p>
<h4>Trade-offs</h4>
<ul>
<li>R + W &gt; N (fresh reads while quorums hold) vs smaller R or W (lower latency, higher availability, stale reads possible): 516 stale reads in 10,000 at R = 1.</li>
<li>Strict quorum (writes fail when replicas are down: 1,862 refused) vs sloppy quorum with hinted handoff (always writable, needs repair machinery).</li>
<li>Last-write-wins (simple, loses writes) vs version vectors with siblings (no silent loss, merge logic in the client).</li>
<li>Leaderless (no failover, any node coordinates) vs leader per shard with consensus (Raft; linearisable, simpler reasoning, brief unavailability on leader loss).</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Saying "R + W &gt; N, so it is strongly consistent": sloppy quorums, concurrent writes and partial failures break that (Core 4, lesson 7).</li>
<li>Hashing with <code>hash(key) % n</code>: adding a node moves almost every key.</li>
<li>Forgetting that a returning node is stale, or relying on read repair alone (it only fixes keys that are read, and only when R ≥ 2).</li>
<li>Sizing by storage only; here throughput needed seven times more nodes.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 360" role="img" aria-label="Dynamo-style key-value store: five nodes on a hash ring, a coordinator writing to three replicas with W=2, hinted handoff for a down node, read repair and Merkle anti-entropy, with measured results">
<circle class="n" cx="170" cy="170" r="110"/>
<rect class="n-ai" x="140" y="40" width="60" height="34" rx="8"/><text class="t-b" x="170" y="62" text-anchor="middle">A</text>
<rect class="n-ai" x="255" y="110" width="60" height="34" rx="8"/><text class="t-b" x="285" y="132" text-anchor="middle">B</text>
<rect class="n-warn" x="235" y="225" width="60" height="34" rx="8"/><text class="t-b" x="265" y="247" text-anchor="middle">C down</text>
<rect class="n" x="45" y="225" width="60" height="34" rx="8"/><text class="t-b" x="75" y="247" text-anchor="middle">D</text>
<rect class="n" x="25" y="110" width="60" height="34" rx="8"/><text class="t-b" x="55" y="132" text-anchor="middle">E</text>
<text class="t-s" x="170" y="166" text-anchor="middle">64 virtual nodes each</text><text class="t-s" x="170" y="182" text-anchor="middle">key → next 3 distinct nodes</text>
<rect class="n" x="370" y="30" width="150" height="56" rx="8"/><text class="t-b" x="445" y="52" text-anchor="middle">Coordinator</text><text class="t-s" x="445" y="70" text-anchor="middle">put: N=3, wait W=2</text>
<path class="ar" d="M370 60 L204 58"/><path class="ar" d="M380 86 L318 120"/><path class="ar-w" d="M400 86 L298 228"/>
<rect class="n-fde" x="545" y="30" width="165" height="56" rx="8"/><text class="t-b" x="627" y="52" text-anchor="middle">Hinted handoff</text><text class="t-s" x="627" y="70" text-anchor="middle">stand-in keeps C's writes</text>
<rect class="n-ok" x="370" y="110" width="340" height="44" rx="8"/><text class="t" x="540" y="128" text-anchor="middle">C back: 1,862 hints handed back → 0 stale reads</text><text class="t-s" x="540" y="145" text-anchor="middle">without handoff, R=1: 516 of 10,000 reads stale</text>
<rect class="n-ok" x="370" y="166" width="340" height="44" rx="8"/><text class="t" x="540" y="184" text-anchor="middle">R=2, W=2 (R + W &gt; N): 0 stale reads</text><text class="t-s" x="540" y="201" text-anchor="middle">read repair fixed 755 of C's 1,625 stale copies on the way</text>
<rect class="n-ai" x="370" y="222" width="340" height="44" rx="8"/><text class="t" x="540" y="240" text-anchor="middle">Merkle anti-entropy, C vs B (3,466 shared keys)</text><text class="t-s" x="540" y="257" text-anchor="middle">14 differ → 187 hashes compared, 51 keys exchanged</text>
<text class="t-s" x="20" y="310">Estimate: 1 billion keys × 1 KB × 3 replicas = 3.15 TB; peak 300,000 ops/s → 660,000 replica ops/s → about 27 nodes.</text>
<text class="t-s" x="20" y="330">Throughput, not storage (4 nodes would hold the data), sets the cluster size.</text>
<text class="t-s" x="20" y="350">All measured numbers are from dynamo.py: 5 simulated nodes, 10,000 keys, node C down during 3,000 updates.</text>
</svg>`, cap: "Five nodes on a ring, three replicas per key, quorum reads and writes, and the three repair paths for a node that missed writes, with the simulation's measured results." },
      code: [{ t: "The simulated cluster: ring, quorums, hinted handoff, read repair and Merkle anti-entropy (dynamo.py, the exact file that was run)", lang: "Python", src: String.raw`"""A Dynamo-style key-value store, simulated in one process: 5 nodes on a consistent-hash ring
(virtual nodes), N=3 replicas per key, write quorum W and read quorum R, a node that goes down and comes back,
hinted handoff, read repair, and anti-entropy with a Merkle tree. Plain Python, no network."""
import bisect
import hashlib
import random

NODES = ["A", "B", "C", "D", "E"]
VNODES = 64
N = 3


def h(s):
    return int.from_bytes(hashlib.md5(s.encode()).digest()[:8], "big")


class Cluster:
    def __init__(self, hinted_handoff=True, read_repair=True, seed=1):
        self.ring = sorted((h(f"{n}#{v}"), n) for n in NODES for v in range(VNODES))
        self.points = [p for p, _ in self.ring]
        self.data = {n: {} for n in NODES}          # node -> key -> (version, value)
        self.hints = {n: [] for n in NODES}         # node -> [(owner, key, version, value)] held for a down owner
        self.up = {n: True for n in NODES}
        self.hh, self.rr = hinted_handoff, read_repair
        self.clock = 0
        self.rng = random.Random(seed)
        self.repairs = 0

    def preference(self, key):
        """The first N distinct nodes clockwise from the key's hash: its replicas."""
        i = bisect.bisect(self.points, h(key)) % len(self.ring)
        out = []
        while len(out) < N:
            n = self.ring[i][1]
            if n not in out:
                out.append(n)
            i = (i + 1) % len(self.ring)
        return out

    def _fallbacks(self, key, skip):
        i = bisect.bisect(self.points, h(key)) % len(self.ring)
        seen = []
        while len(seen) < len(NODES):
            n = self.ring[i][1]
            if n not in seen:
                seen.append(n)
            i = (i + 1) % len(self.ring)
        return [n for n in seen if n not in skip and self.up[n]]

    def put(self, key, value, W):
        self.clock += 1
        ver = self.clock                              # a real store uses vector clocks; one counter is enough here
        acks = 0
        prefs = self.preference(key)
        down = [n for n in prefs if not self.up[n]]
        for n in prefs:
            if self.up[n]:
                self.data[n][key] = (ver, value); acks += 1
        if self.hh:                                   # sloppy quorum: a stand-in node keeps a hint
            for owner, stand_in in zip(down, self._fallbacks(key, prefs)):
                self.hints[stand_in].append((owner, key, ver, value)); acks += 1
        return acks >= W

    def get(self, key, R):
        prefs = [n for n in self.preference(key) if self.up[n]]
        asked = self.rng.sample(prefs, min(R, len(prefs)))     # the R replicas that answer first
        replies = [(self.data[n].get(key, (0, None)), n) for n in asked]
        (ver, val), _ = max(replies, key=lambda r: r[0][0])
        if self.rr:                                   # read repair: push the newest version to stale repliers
            for (v, _), n in replies:
                if v < ver:
                    self.data[n][key] = (ver, val); self.repairs += 1
        return ver, val

    def fail(self, n):
        self.up[n] = False

    def recover(self, n):
        self.up[n] = True
        delivered = 0
        for holder in NODES:                           # stand-ins hand their hints back
            keep = []
            for owner, key, ver, val in self.hints[holder]:
                if owner == n:
                    if self.data[n].get(key, (0,))[0] < ver:
                        self.data[n][key] = (ver, val)
                    delivered += 1
                else:
                    keep.append((owner, key, ver, val))
            self.hints[holder] = keep
        return delivered


def merkle_levels(store, keys, leaves=1024):
    buckets = [hashlib.sha256() for _ in range(leaves)]
    for k in sorted(keys):
        ver = store.get(k, (0, None))[0]
        buckets[h(k) % leaves].update(f"{k}:{ver};".encode())
    level = [b.digest() for b in buckets]
    levels = [level]
    while len(level) > 1:
        level = [hashlib.sha256(level[i] + level[i + 1]).digest() for i in range(0, len(level), 2)]
        levels.append(level)
    return levels[::-1]                                 # root first


def merkle_diff(a, b):
    """Walk both trees from the root, descending only where hashes differ. Returns (nodes compared, differing leaves)."""
    compared, frontier = 0, [0]
    for depth in range(len(a)):
        nxt = []
        for i in frontier:
            compared += 1
            if a[depth][i] != b[depth][i]:
                nxt.extend([2 * i, 2 * i + 1] if depth + 1 < len(a) else [i])
        frontier = nxt
    return compared, frontier


def experiment(hh, rr, R, W, keys=10_000, updates=3_000, reads=10_000, seed=7):
    c = Cluster(hinted_handoff=hh, read_repair=rr, seed=seed)
    rng = random.Random(seed)
    names = [f"user:{i}" for i in range(keys)]
    truth = {}
    for k in names:
        c.put(k, "v0", W); truth[k] = c.clock
    c.fail("C")
    failed_writes = 0
    for _ in range(updates):
        k = rng.choice(names)
        if c.put(k, "v1", W):
            truth[k] = c.clock
        else:
            failed_writes += 1
    hints = c.recover("C")
    stale = 0
    for _ in range(reads):
        k = rng.choice(names)
        ver, _ = c.get(k, R)
        stale += ver < truth[k]
    c_stale = sum(1 for k in names if "C" in c.preference(k) and c.data["C"].get(k, (0,))[0] < truth[k])
    return dict(failed_writes=failed_writes, hints=hints, stale=stale, repairs=c.repairs, c_stale=c_stale,
                cluster=c, truth=truth, names=names)


if __name__ == "__main__":
    c = Cluster()
    print("preference list for user:42 ->", c.preference("user:42"))
    load = {n: 0 for n in NODES}
    for i in range(10_000):
        for n in c.preference(f"user:{i}"):
            load[n] += 1
    print("replicas held per node (10,000 keys x 3):", load)
    print()
    print("10,000 keys written, node C down, 3,000 updates, C back, then 10,000 reads of random keys:")
    print(f"{'config':<40}{'failed writes':>14}{'hints handed back':>19}{'stale reads':>13}{'read repairs':>14}{'C copies still stale':>22}")
    for hh, rr, R, W in [(False, False, 1, 1), (False, True, 1, 1), (False, False, 2, 2), (False, True, 2, 2), (True, False, 1, 1), (False, False, 1, 3)]:
        r = experiment(hh, rr, R, W)
        label = f"R={R} W={W} handoff={'on' if hh else 'off'} repair={'on' if rr else 'off'}"
        print(f"{label:<40}{r['failed_writes']:>14,}{r['hints']:>19,}{r['stale']:>13,}{r['repairs']:>14,}{r['c_stale']:>22,}")
    print()
    for upd in (3_000, 30):
        r = experiment(False, False, 2, 2, updates=upd, reads=0)
        cl, names = r["cluster"], r["names"]
        shared = [k for k in names if "C" in cl.preference(k) and "B" in cl.preference(k)]
        really_diff = sum(cl.data["C"].get(k, (0,))[0] != cl.data["B"].get(k, (0,))[0] for k in shared)
        ta, tb = merkle_levels(cl.data["C"], shared), merkle_levels(cl.data["B"], shared)
        compared, leaves = merkle_diff(ta, tb)
        lv = set(leaves)
        in_leaves = sum(1 for k in shared if h(k) % 1024 in lv)
        print(f"anti-entropy C vs B after {upd:,} updates while C was down: {len(shared):,} shared keys, {really_diff:,} differ;"
              f" Merkle (1,024 leaves) compared {compared:,} hashes, {len(leaves):,} leaves differ, {in_leaves:,} keys to exchange")

# Output of a real run:
# preference list for user:42 -> ['B', 'E', 'A']
# replicas held per node (10,000 keys x 3): {'A': 5404, 'B': 5979, 'C': 6263, 'D': 5992, 'E': 6362}
# 
# 10,000 keys written, node C down, 3,000 updates, C back, then 10,000 reads of random keys:
# config                                   failed writes  hints handed back  stale reads  read repairs  C copies still stale
# R=1 W=1 handoff=off repair=off                       0                  0          516             0                 1,625
# R=1 W=1 handoff=off repair=on                        0                  0          516             0                 1,625
# R=2 W=2 handoff=off repair=off                       0                  0            0             0                 1,625
# R=2 W=2 handoff=off repair=on                        0                  0            0           755                   870
# R=1 W=1 handoff=on repair=off                        0              1,862            0             0                     0
# R=1 W=3 handoff=off repair=off                   1,862                  0            0             0                     0
# 
# anti-entropy C vs B after 3,000 updates while C was down: 3,466 shared keys, 904 differ; Merkle (1,024 leaves) compared 1,875 hashes, 599 leaves differ, 2,460 keys to exchange
# anti-entropy C vs B after 30 updates while C was down: 3,466 shared keys, 14 differ; Merkle (1,024 leaves) compared 187 hashes, 14 leaves differ, 51 keys to exchange` }],
      follow: ["Design a distributed cache instead? → Drop quorums and repair; consistent hashing or hash slots so a new node moves about 1/N of keys (19% vs 80% for mod N, measured), replicas for failover, and special handling for hot keys (replicate them or cache in-process).", "How do you add a node without downtime? → it takes over some virtual nodes; for each, it streams that token range from the current replicas, then the ring update is gossiped; only about 1/n of the data moves.", "How is a delete propagated? → a tombstone with a version, kept for longer than the anti-entropy period (gc grace) so a returning replica cannot resurrect the value.", "When would you choose a leader-per-shard design (Raft) instead? → when you need linearisable reads, conditional writes or transactions, and can accept a short write outage on leader failover.", "How does the client find the right node? → a smart client that holds the ring, or any node as coordinator (one extra hop), or a proxy layer."]
    },
    {
      q: "Design collaborative document editing like Google Docs (real-time co-editing, cursors, offline edits)",
      l: "system design",
      src: "Classic · System design #19",
      a: `<h4>What they are testing</h4>
<p>Conflict resolution when several people change the same text at once: why sending raw positions fails, how <b>operational transformation</b> (OT) and <b>conflict-free replicated data types</b> (CRDTs) make every copy converge, plus real-time fan-out over WebSockets, presence, an operation log with snapshots, and offline editing.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Functional: several users edit one document at the same time and see each other's changes and cursors within a fraction of a second; edits made offline merge when the user reconnects; full version history; comments and sharing (out of scope here). Non-functional: every copy must end with the <b>same text</b> (convergence), and each user's intent must survive (Asha's "FC " lands before "win", wherever the document shifts); local typing never waits for the network; no edit is lost once acknowledged.</p>
<p><b>Estimates</b>, line by line (<code>estimates.py</code>):</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Arithmetic (assumptions in italics)</th><th>Result</th></tr></thead><tbody><tr><td>Documents open at peak</td><td><i>assumption</i></td><td>1,000,000</td></tr><tr><td>Active editors per open document</td><td><i>assumption</i></td><td>1.5</td></tr><tr><td>Operations per active editor</td><td><i>assumption: batched keystrokes</i></td><td>1 per second</td></tr><tr><td>Operations per second</td><td>1,000,000 × 1.5 × 1</td><td><b>1,500,000</b></td></tr><tr><td>Fan-out messages</td><td>1,500,000 × <i>2 other open sessions</i></td><td><b>3,000,000/s</b></td></tr><tr><td>Op-log ingest</td><td>1,500,000 × <i>100 bytes</i></td><td>150 MB/s</td></tr><tr><td>Op log per day</td><td>at <i>a third of peak on average</i>: 500,000 × 100 bytes × 86,400 s</td><td><b>4.3 TB</b></td></tr><tr><td>Collaboration servers</td><td>1,000,000 ÷ <i>10,000 open documents each</i></td><td><b>100</b></td></tr><tr><td>CRDT memory for a 50-page document</td><td>150,000 characters × <i>16 bytes of metadata each</i></td><td>2.4 MB (text alone 0.15 MB)</td></tr></tbody></table></div>
<p>Conclusion: the load is many small, independent documents, so the natural unit of scaling is the document: route all sessions of one document to one server. The hard part is correctness of concurrent edits, not volume; the op log needs compaction into snapshots.</p>
<p><b>API.</b> <code>GET /v1/docs/{id}</code> returns the latest snapshot and its version. A WebSocket <code>/v1/docs/{id}/live</code> carries client → server <code>{op, base_version, client_id, seq}</code> and server → clients <code>{op, version, author}</code>, plus presence messages <code>{user, cursor, selection}</code>. <code>GET /v1/docs/{id}/history?before=…</code> for versions.</p>
<p><b>Data model.</b> <code>documents(doc_id, owner, title, latest_snapshot_version)</code>; <code>ops(doc_id, version, author, op, ts)</code>, primary key (doc_id, version), append-only; <code>snapshots(doc_id, version, content)</code> in object storage every few hundred ops. Presence lives only in memory on the collaboration server.</p>
<p><b>High-level design.</b> Clients apply their own edits immediately (optimistic local apply) and send them. A <b>collaboration server</b> owns each open document (assigned by consistent hashing on doc_id, with a lease so only one server owns it at a time). It gives every op the next version number, makes it consistent with ops the client had not yet seen, appends it to the op log, acknowledges, and broadcasts it to the other sessions. Snapshots are written in the background; loading a document is "latest snapshot + ops since".</p>
<p><b>Deep dive 1: why positions alone fail, measured.</b> Start "Riverside win". At the same moment Asha inserts "FC " at position 10 and Ben appends "!" at position 13. If each side applies the other's operation as sent (<code>collab.py</code>, real output):</p>
<pre class="snip">naive indices: Asha sees 'Riverside FC !win'   Ben sees 'Riverside FC win!'   converged: False
OT: Asha sees 'Riverside FC win!'   Ben sees 'Riverside FC win!'   converged: True  (Ben's index 13 becomes 16 on Asha's side)</pre>
<p>Ben's position 13 was computed before Asha's insert existed. Over 1,000 random sessions of 12 concurrent edits per user, applying raw positions left the two copies different in <b>1,000 of 1,000</b>.</p>
<p><b>Deep dive 2: OT.</b> Operational transformation rewrites an incoming operation against the concurrent operations already applied: an insert before your position shifts you right by its length, and ties are broken by a fixed rule (client id). With a central server that orders all ops (the approach Google Docs is known for, descended from the Jupiter system), each client only transforms against the server's sequence, which keeps the rules manageable. The cost: transformation functions for every pair of operation types, which are notoriously easy to get subtly wrong, and a server in the loop for every edit.</p>
<p><b>Deep dive 3: a CRDT, measured.</b> A sequence CRDT gives each character a unique id, here (counter, replica), and an insert says "put this character after the character with id X" instead of "at position 13". Deletes leave a <b>tombstone</b> so later inserts can still find their anchor. Concurrent inserts after the same anchor are ordered by id, so every replica makes the same choice. On the wire, Ben's edit became <code>('ins', (14, 'B'), (13, 'S'), '!')</code>: insert "!" with id (14, B) after the character with id (13, S), the "n". Results:</p>
<pre class="snip">CRDT, same edits: Asha 'Riverside FC win!', Ben 'Riverside FC win!', converged: True
1000 random interleavings (3 replicas, 12 edits each), RGA CRDT: converged 1000, diverged 0
after 10,000 inserts and 9,900 deletes: visible 100 chars, stored 10000 items (tombstones kept)</pre>
<p>Any delivery order converges, with no server transforming anything, which makes CRDTs the natural choice for offline edits and peer-to-peer sync (Automerge and Yjs are production libraries). The last line is the cost: tombstones and ids mean metadata grows with the edit history, not the visible text, so real systems compact it (garbage-collect tombstones everyone has seen) and use compact encodings.</p>
<p><b>Offline edits.</b> The client keeps its unsent ops in local storage. On reconnect, with OT it sends them with their base version and the server transforms them through everything that happened since; with a CRDT it simply exchanges missing ops. Long offline sessions can produce surprising but consistent merges (both people retyped the same paragraph): show a "changes merged" notice and rely on version history.</p>
<p><b>Failure handling.</b> A client's op is acknowledged only after the op log append, so a server crash loses nothing acknowledged; clients resend unacknowledged ops with their sequence numbers, and the server deduplicates by (client_id, seq). If a collaboration server dies, its lease expires, another server loads snapshot + ops and clients reconnect. Presence is rebuilt from heartbeats.</p>
<h4>Trade-offs</h4>
<ul>
<li>OT with a central server (compact ops, simple storage, server required for every edit) vs CRDT (works offline and peer-to-peer, no transform functions, more metadata per character).</li>
<li>One owner server per document (simple ordering, a hot document is limited to one machine) vs ordering across servers (consensus or CRDT merges; rarely worth it for text).</li>
<li>Snapshot often (fast loads, more storage) vs rarely (long replays on open).</li>
<li>Send every keystroke (lowest latency, more messages) vs batch every 50–100 ms (fewer messages, still feels instant).</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Sending raw positions or whole-document saves with last-write-wins: one user's edits vanish.</li>
<li>Making local typing wait for a server round trip.</li>
<li>Locking paragraphs or the whole document: correct but not "real-time co-editing".</li>
<li>Storing presence (cursors) in the database: it changes many times a second and is worthless a minute later.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 340" role="img" aria-label="Collaborative editor: clients send operations to a collaboration server per document, which orders and broadcasts them; naive indexes diverge, OT and a CRDT converge; snapshots plus an op log">
<rect class="n" x="20" y="30" width="120" height="50" rx="8"/><use href="#i-person" x="26" y="36" width="34" height="34" class="ico"/><text class="t-b" x="98" y="60" text-anchor="middle">Asha</text>
<rect class="n" x="20" y="110" width="120" height="50" rx="8"/><use href="#i-person" x="26" y="116" width="34" height="34" class="ico"/><text class="t-b" x="98" y="140" text-anchor="middle">Ben</text>
<text class="t-s" x="80" y="190" text-anchor="middle">local edits apply at once</text>
<path class="ar" d="M144 55 L246 85"/><path class="ar" d="M144 135 L246 105"/>
<text class="t-n" x="200" y="46" text-anchor="middle">ins "FC " @10</text><text class="t-n" x="200" y="156" text-anchor="middle">ins "!" @13</text>
<rect class="n-ai" x="250" y="60" width="170" height="70" rx="8"/><text class="t-b" x="335" y="84" text-anchor="middle">Collab server</text><text class="t-s" x="335" y="102" text-anchor="middle">one owner per document</text><text class="t-s" x="335" y="118" text-anchor="middle">orders, transforms, broadcasts</text>
<path class="ar" d="M424 95 L456 95"/>
<rect class="n" x="460" y="60" width="120" height="70" rx="8"/><use href="#i-db" x="468" y="72" width="28" height="28" class="ico"/><text class="t-b" x="540" y="90" text-anchor="middle">Op log</text><text class="t-s" x="540" y="108" text-anchor="middle">+ snapshots</text>
<rect class="n" x="600" y="60" width="110" height="70" rx="8"/><text class="t-b" x="655" y="88" text-anchor="middle">Presence</text><text class="t-s" x="655" y="106" text-anchor="middle">cursors, not stored</text>
<rect class="n-warn" x="250" y="160" width="460" height="40" rx="8"/><text class="t" x="480" y="185" text-anchor="middle">naive: "Riverside FC !win" vs "Riverside FC win!"; 1,000 of 1,000 diverged</text>
<rect class="n-ok" x="250" y="210" width="460" height="40" rx="8"/><text class="t" x="480" y="235" text-anchor="middle">OT: Ben's 13 becomes 16 on Asha's side → both "Riverside FC win!"</text>
<rect class="n-ok" x="250" y="260" width="460" height="40" rx="8"/><text class="t" x="480" y="285" text-anchor="middle">RGA CRDT: 1,000 of 1,000 random 3-replica interleavings converged</text>
<text class="t-s" x="20" y="328">Estimate: 1,000,000 open docs × 1.5 editors × 1 op/s = 1,500,000 ops/s, 3,000,000 messages/s fanned out, about 100 collab servers.</text>
</svg>`, cap: "Clients apply edits locally and send operations; one collaboration server per document orders and broadcasts them over an op log with snapshots. Raw positions diverged in the run; OT and an RGA-style CRDT converged." },
      code: [{ t: "Naive positions vs OT vs an RGA-style sequence CRDT (collab.py, the exact file that was run)", lang: "Python", src: String.raw`"""Collaborative editing: two (or three) replicas edit the same text concurrently.
1) Naive: send "insert ch at index i" and apply it as is on the other replica -> replicas diverge.
2) OT (operational transformation) for inserts: shift the remote index past concurrent local inserts -> converge.
3) A sequence CRDT (RGA-style): every character has a unique id (counter, replica) and is inserted
   after a known id; any delivery order gives the same text. Checked over 1,000 random interleavings."""
import random


# ---------- 1) naive index-based edits, 2) OT for concurrent inserts ----------
BASE = "Riverside win"
OP_A = (10, "FC ", "A")      # Asha inserts "FC " before "win"
OP_B = (13, "!", "B")        # Ben, at the same moment, appends "!"


def apply_ins(text, op):
    i, chars, _ = op
    return text[:i] + chars + text[i:]


def transform(op, against):
    """OT: shift op right if a concurrent insert landed before it (ties broken by replica name)."""
    (i, chars, site), (j, other, site2) = op, against
    if j < i or (j == i and site2 < site):
        return (i + len(other), chars, site)
    return op


# ---------- 3) RGA-style sequence CRDT ----------
class RGA:
    """Characters form a list of (id, ch, deleted). id = (counter, replica). Insert after a reference id."""
    HEAD = (0, "")

    def __init__(self, replica):
        self.replica, self.counter = replica, 0
        self.items = []                      # [(id, ch, deleted)] in document order

    def text(self):
        return "".join(ch for _, ch, dead in self.items if not dead)

    def _visible_ids(self):
        return [i for i, _, dead in self.items if not dead]

    def local_insert(self, pos, ch):
        """Insert ch at visible position pos; returns the op to broadcast."""
        vis = self._visible_ids()
        after = vis[pos - 1] if pos > 0 else self.HEAD
        self.counter += 1
        op = ("ins", (self.counter, self.replica), after, ch)
        self.apply(op)
        return op

    def local_delete(self, pos):
        op = ("del", self._visible_ids()[pos])
        self.apply(op)
        return op

    def apply(self, op):
        if op[0] == "del":
            for k, (i, ch, dead) in enumerate(self.items):
                if i == op[1]:
                    self.items[k] = (i, ch, True)       # tombstone: keep the slot so later inserts can anchor
            return
        _, new_id, after, ch = op
        self.counter = max(self.counter, new_id[0])
        k = 0 if after == self.HEAD else 1 + next(n for n, it in enumerate(self.items) if it[0] == after)
        # skip over items inserted after the same anchor with a larger id (they were "later" and go first)
        while k < len(self.items) and self.items[k][0] > new_id:
            k += 1
        self.items.insert(k, (new_id, ch, False))


def crdt_trial(rng, n_replicas=3, n_ops=12, base=BASE):
    reps = [RGA(r) for r in "ABC"[:n_replicas]]
    seed = RGA("S")
    init_ops = [seed.local_insert(i, c) for i, c in enumerate(base)]
    for r in reps:
        for op in init_ops:
            r.apply(op)
    # each replica makes local edits without seeing the others (concurrent), and logs them
    logs = []
    for r in reps:
        ops = []
        for _ in range(n_ops):
            if r.text() and rng.random() < 0.3:
                ops.append(r.local_delete(rng.randrange(len(r.text()))))
            else:
                ops.append(r.local_insert(rng.randint(0, len(r.text())), rng.choice("xyz!")))
        logs.append(ops)
    # deliver every other replica's ops, interleaved in a random order (per-sender order kept)
    for k, r in enumerate(reps):
        queues = [list(l) for m, l in enumerate(logs) if m != k]
        while any(queues):
            q = rng.choice([q for q in queues if q])
            r.apply(q.pop(0))
    texts = {r.text() for r in reps}
    return len(texts) == 1, texts


def naive_trial(rng, n_ops=12, base=BASE):
    """The same random concurrent edits, but shipped as raw (index, char) and applied blindly."""
    a, b = base, base
    ops_a, ops_b = [], []
    for side in ("a", "b"):
        t = a if side == "a" else b
        log = []
        for _ in range(n_ops):
            if t and rng.random() < 0.3:
                i = rng.randrange(len(t)); t = t[:i] + t[i + 1:]; log.append(("del", i, ""))
            else:
                i = rng.randint(0, len(t)); ch = rng.choice("xyz!"); t = t[:i] + ch + t[i:]; log.append(("ins", i, ch))
        if side == "a":
            a, ops_a = t, log
        else:
            b, ops_b = t, log
    def replay(t, log):
        for kind, i, ch in log:
            i = min(i, len(t) - (kind == "del"))
            if kind == "ins":
                t = t[:i] + ch + t[i:]
            elif t:
                t = t[:i] + t[i + 1:]
        return t
    return replay(a, ops_b) == replay(b, ops_a)


if __name__ == "__main__":
    a = apply_ins(apply_ins(BASE, OP_A), OP_B)            # each side applies the other's raw index
    b = apply_ins(apply_ins(BASE, OP_B), OP_A)
    print(f'start {BASE!r}; Asha inserts "FC " at 10, Ben inserts "!" at 13, concurrently')
    print(f"naive indices: Asha sees {a!r}   Ben sees {b!r}   converged: {a == b}")
    a = apply_ins(apply_ins(BASE, OP_A), transform(OP_B, OP_A))
    b = apply_ins(apply_ins(BASE, OP_B), transform(OP_A, OP_B))
    print(f"OT: Asha sees {a!r}   Ben sees {b!r}   converged: {a == b}  (Ben's index 13 becomes {transform(OP_B, OP_A)[0]} on Asha's side)")
    A, B, S = RGA("A"), RGA("B"), RGA("S")
    for op in [S.local_insert(i, c) for i, c in enumerate(BASE)]:
        A.apply(op); B.apply(op)
    oa = [A.local_insert(10 + k, c) for k, c in enumerate("FC ")]
    ob = [B.local_insert(13, "!")]
    for op in ob: A.apply(op)
    for op in oa: B.apply(op)
    print(f"CRDT, same edits: Asha {A.text()!r}, Ben {B.text()!r}, converged: {A.text() == B.text()}")
    print("  Ben's op on the wire:", ob[0], " (insert '!' with id (14, 'B') after the character with id (13, 'S'), the 'n')")
    rng = random.Random(2026)
    naive_ok = sum(naive_trial(rng) for _ in range(1000))
    print(f"1000 random concurrent sessions (2 replicas, 12 edits each), naive indices: converged {naive_ok}, diverged {1000 - naive_ok}")
    ok = 0
    for _ in range(1000):
        same, texts = crdt_trial(rng)
        ok += same
    print(f"1000 random interleavings (3 replicas, 12 edits each), RGA CRDT: converged {ok}, diverged {1000 - ok}")
    same, texts = crdt_trial(random.Random(7))
    print("example final text (all three replicas):", texts)
    # tombstone growth
    r = RGA("A")
    for i in range(10000):
        r.local_insert(len(r.text()), "x")
        if len(r.text()) > 100:
            r.local_delete(0)
    print(f"after 10,000 inserts and 9,900 deletes: visible {len(r.text())} chars, stored {len(r.items)} items (tombstones kept)")

# Output of a real run:
# start 'Riverside win'; Asha inserts "FC " at 10, Ben inserts "!" at 13, concurrently
# naive indices: Asha sees 'Riverside FC !win'   Ben sees 'Riverside FC win!'   converged: False
# OT: Asha sees 'Riverside FC win!'   Ben sees 'Riverside FC win!'   converged: True  (Ben's index 13 becomes 16 on Asha's side)
# CRDT, same edits: Asha 'Riverside FC win!', Ben 'Riverside FC win!', converged: True
#   Ben's op on the wire: ('ins', (14, 'B'), (13, 'S'), '!')  (insert '!' with id (14, 'B') after the character with id (13, 'S'), the 'n')
# 1000 random concurrent sessions (2 replicas, 12 edits each), naive indices: converged 0, diverged 1000
# 1000 random interleavings (3 replicas, 12 edits each), RGA CRDT: converged 1000, diverged 0
# example final text (all three replicas): {'R!xyzxx!ezr!yx!yxixxyex xzzi!n'}
# after 10,000 inserts and 9,900 deletes: visible 100 chars, stored 10000 items (tombstones kept)` }],
      follow: ["How do you show other users' cursors correctly while text shifts? → send cursor positions as CRDT ids (or transform them like ops); render them from presence messages, never store them.", "How would you add rich text (bold, headings)? → formatting as marks over id ranges (as in the Peritext approach) or as attributes on characters; the same convergence rules apply.", "How does undo work with other people editing? → undo your own ops only, by generating inverse ops transformed against later ones, not by restoring an old snapshot.", "One document with 2,000 simultaneous editors (a live match thread)? → one owner still orders it; batch and coalesce broadcasts, cap active editors, and let most viewers receive a throttled stream."]
    },
    {
      q: "Design a stock exchange order-matching system (limit orders, price-time priority, market data)",
      l: "system design",
      src: "Classic · System design #20",
      a: `<h4>What they are testing</h4>
<p>Whether you can see that the hard part is <b>not</b> scale-out: matching must be strictly ordered and deterministic, so the core is one thread per symbol shard holding the order book in memory, with durability from a journal of sequenced inputs. It also tests a data structure (the order book) and fairness. It appears in ByteByteGo volume 2; for AI and forward deployed roles it is less common than the other designs here, but the "sequencer + deterministic single-threaded core + replay" pattern is worth knowing.</p>
<h4>Answer</h4>
<p><b>Requirements.</b> Functional: place a limit order (buy or sell, symbol, price, quantity), cancel, replace; match at the best price, and among equal prices the earliest order first (<b>price-time priority</b>); send execution reports to traders and a public market-data feed (best prices, trades). Non-functional: no lost or duplicated orders, the same input always gives the same trades, low and predictable latency (microseconds to low milliseconds), fairness, full audit trail.</p>
<p><b>Estimates</b>, line by line (<code>exchange_estimates.py</code>; all inputs are <i>assumptions</i>): 500,000 order messages a second at the open across 10,000 symbols; the busiest symbol gets 5%, so <b>25,000 messages a second</b> on one book. At 100 bytes per journalled message the journal writes <b>50 MB/s</b> at peak. An average of 100,000 messages a second over a 6.5-hour session is <b>2.34 billion messages and 234 GB of journal a day</b>. Conclusion: throughput per symbol is modest; what matters is ordering, latency and recovery.</p>
<p><b>API.</b> Traders use a session protocol over TCP (FIX or a binary equivalent): <code>NewOrder(client_order_id, symbol, side, price, qty)</code>, <code>Cancel(order_id)</code>, <code>Replace(order_id, price, qty)</code>; responses are execution reports (accepted, partially filled, filled, cancelled, rejected). <code>client_order_id</code> makes retries idempotent. Market data goes out as a UDP multicast feed with sequence numbers, so a receiver can detect a gap and request a replay.</p>
<p><b>Data model.</b> Prices are <b>integers in ticks</b> (cents), never floats. Order: id, account, symbol, side, price, remaining quantity, sequence number. The book per symbol: bids sorted highest price first, asks lowest first, and within a price, arrival order. Trades and the input journal are append-only.</p>
<p><b>High-level design.</b> Gateways authenticate and run <b>pre-trade risk checks</b> (enough cash or position, price bands, order-rate limits). A <b>sequencer</b> gives every accepted message a sequence number and writes it to the journal before it is processed. <b>Matching engines</b>, sharded by symbol, each consume their stream on a single thread with the book in memory, and emit fills and book changes. Outputs fan out to execution reports, market data and clearing (settlement and the ledger, as in Question 8).</p>
<p><b>Deep dive 1: the order book, measured.</b> Two heaps: bids keyed by (−price, sequence) and asks by (price, sequence), so the top of each heap is the best price and, among equals, the earliest order. A buy at limit L takes the top ask while its price ≤ L, trading at the <i>resting</i> order's price; leftovers rest on the bid heap. Cancels mark the order's quantity 0 in a dictionary in O(1), and dead heap entries are skipped when they reach the top (lazy deletion). <code>orderbook.py</code> checked it against a brute-force book that scans every resting order: on 20,000 random events with 20% cancels both produced the same 8,915 trades, in the same order, at the same prices (and on 20 more streams), in 11 ms vs 1,844 ms. One million events took 0.72 s on one Python thread, about 1.4 million events a second. Example: asks of 30 and 40 at 10.01 (arrived in that order) and 50 at 10.02; a buy of 100 at 10.02 fills 30 @ 10.01, then 40 @ 10.01, then 30 @ 10.02. Production engines use a sorted map of price levels, each a FIFO queue, plus a hash map from order id to its node, so cancels are O(1) without lazy deletion.</p>
<p><b>Deep dive 2: determinism and recovery.</b> The engine's only input is the sequenced journal, and it uses no clocks, randomness or threads inside, so replaying the journal rebuilds exactly the same book. That gives three things: recovery after a crash (load the last snapshot, replay the journal since), a <b>hot standby</b> that consumes the same sequence and can take over immediately, and an audit trail that reproduces any trade. LMAX described this design for its exchange: business logic on one thread with all state in memory, input journalled and replicated, about 6 million orders a second.</p>
<p><b>Deep dive 3: fairness and latency.</b> One sequencer per shard defines "first", so the network path before it must treat traders equally (equal cable lengths in co-location). Avoid anything that makes latency unpredictable on the hot path: no database call, no lock contention, no garbage-collection pauses (pre-allocated objects in Java engines, or C++/Rust). Cross-symbol orders do not exist, so shards never coordinate.</p>
<p><b>Failure handling.</b> The engine dies: the standby, already at the same sequence, takes over; anything after the last journalled message was never acknowledged, so traders retry with the same <code>client_order_id</code>. A market-data receiver misses packets: sequence gap → request replay or a snapshot. A runaway trading algorithm: per-account rate limits and price bands at the gateway, and circuit breakers that halt a symbol when the price moves too far too fast.</p>
<h4>Trade-offs</h4>
<ul>
<li>Single-threaded deterministic engine (simple, replayable, fast enough per symbol) vs parallel matching inside a symbol (no real benefit; breaks ordering).</li>
<li>Journal synchronously before acknowledging (safe, adds microseconds) vs acknowledge first (faster, can lose acknowledged orders).</li>
<li>Heaps with lazy deletion (short code, memory grows with cancels) vs price-level map with FIFO queues and an id index (O(1) cancel, more code).</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Prices as floats (rounding breaks equality at a price level).</li>
<li>A database transaction per order, or a distributed lock per symbol: orders of magnitude too slow and nondeterministic.</li>
<li>Trading at the incoming order's price instead of the resting order's.</li>
<li>No sequence numbers on the market-data feed, so receivers cannot detect gaps.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 330" role="img" aria-label="Stock exchange: traders connect to gateways, pre-trade risk checks, a sequencer that numbers and journals every message, single-threaded matching engines sharded by symbol, and outputs to execution reports, market data and clearing; with measured order-book results">
<rect class="n" x="15" y="40" width="100" height="60" rx="8"/><text class="t-b" x="65" y="66" text-anchor="middle">Traders</text><text class="t-s" x="65" y="84" text-anchor="middle">binary / FIX</text>
<path class="ar" d="M115 70 L140 70"/>
<rect class="n" x="144" y="40" width="110" height="60" rx="8"/><text class="t-b" x="199" y="64" text-anchor="middle">Gateways</text><text class="t-s" x="199" y="82" text-anchor="middle">auth, risk checks</text>
<path class="ar" d="M254 70 L280 70"/>
<rect class="n-ai" x="284" y="30" width="140" height="80" rx="8"/><text class="t-b" x="354" y="56" text-anchor="middle">Sequencer</text><text class="t-s" x="354" y="74" text-anchor="middle">numbers every message</text><text class="t-s" x="354" y="92" text-anchor="middle">journal: 50 MB/s at peak</text>
<path class="ar" d="M424 70 L452 70"/>
<rect class="n-ai" x="456" y="30" width="150" height="80" rx="8"/><text class="t-b" x="531" y="56" text-anchor="middle">Matching engine</text><text class="t-s" x="531" y="74" text-anchor="middle">one thread per shard</text><text class="t-s" x="531" y="92" text-anchor="middle">book in memory</text>
<path class="ar" d="M606 50 L628 50"/><path class="ar" d="M606 90 L628 90"/>
<rect class="n" x="632" y="30" width="80" height="36" rx="8"/><text class="t-s" x="672" y="53" text-anchor="middle">fills</text>
<rect class="n" x="632" y="74" width="80" height="36" rx="8"/><text class="t-s" x="672" y="97" text-anchor="middle">market data</text>
<rect class="n-fde" x="456" y="130" width="150" height="44" rx="8"/><text class="t-s" x="531" y="149" text-anchor="middle">hot standby replays</text><text class="t-s" x="531" y="165" text-anchor="middle">the same sequence</text>
<path class="ar" d="M354 110 L354 152 L452 152"/>
<rect class="n-ok" x="15" y="200" width="690" height="40" rx="8"/><text class="t" x="360" y="225" text-anchor="middle">Two heaps, price then time: same 8,915 trades as brute force on 20,000 events; 11 ms vs 1,844 ms</text>
<rect class="n-ok" x="15" y="250" width="690" height="40" rx="8"/><text class="t" x="360" y="275" text-anchor="middle">1,000,000 events on one Python thread: 0.72 s (about 1.4 million events/s)</text>
<text class="t-s" x="15" y="315">Estimate: 500,000 msgs/s at the open (assumption), hottest symbol 25,000/s, 2.34 billion msgs and 234 GB of journal per day.</text>
</svg>`, cap: "Gateways check risk; a sequencer numbers and journals every message; a single-threaded engine per symbol shard matches in memory and a hot standby replays the same sequence. Order-book numbers are from the real run of orderbook.py; volumes are stated assumptions." },
      code: [{ t: "Two-heap order book with price-time priority, checked against a brute-force matcher (orderbook.py, the exact file that was run)", lang: "Python", src: String.raw`"""A limit order book with price-time priority, built on two heaps, checked against a brute-force matcher.
Buy orders match the cheapest resting sell at or below their limit; sell orders the highest resting buy at or above.
Ties at one price go to the order that arrived first (its sequence number)."""
import heapq
import random
import time


class OrderBook:
    def __init__(self):
        self.bids, self.asks = [], []        # heaps of (-price, seq, id) and (price, seq, id)
        self.qty = {}                        # id -> remaining quantity (0 or missing = cancelled or filled)

    def submit(self, oid, seq, side, price, qty):
        trades = []
        book, sign = (self.asks, 1) if side == "buy" else (self.bids, -1)
        while qty and book:
            p, _, rid = book[0]
            if self.qty.get(rid, 0) == 0:    # lazily drop cancelled or filled orders
                heapq.heappop(book); continue
            best = p * sign
            if (side == "buy" and best > price) or (side == "sell" and best < price):
                break
            fill = min(qty, self.qty[rid])
            trades.append((oid, rid, best, fill))          # trade at the RESTING order's price
            qty -= fill; self.qty[rid] -= fill
            if self.qty[rid] == 0:
                heapq.heappop(book)
        if qty:                                            # rest the remainder on the book
            self.qty[oid] = qty
            if side == "buy":
                heapq.heappush(self.bids, (-price, seq, oid))
            else:
                heapq.heappush(self.asks, (price, seq, oid))
        return trades

    def cancel(self, oid):
        self.qty[oid] = 0                                  # O(1); the heap entry is skipped later


class BruteBook:
    """Reference: keep every resting order in a list and scan it for the best one each time."""
    def __init__(self):
        self.rest = []                                     # [id, seq, side, price, qty]

    def submit(self, oid, seq, side, price, qty):
        trades = []
        while qty:
            cands = [o for o in self.rest if o[2] != side and o[4] > 0 and
                     (o[3] <= price if side == "buy" else o[3] >= price)]
            if not cands:
                break
            best = min(cands, key=lambda o: (o[3] if side == "buy" else -o[3], o[1]))
            fill = min(qty, best[4])
            trades.append((oid, best[0], best[3], fill))
            qty -= fill; best[4] -= fill
            if best[4] == 0:
                self.rest.remove(best)
        if qty:
            self.rest.append([oid, seq, side, price, qty])
        return trades

    def cancel(self, oid):
        self.rest = [o for o in self.rest if o[0] != oid]


def stream(n, seed):
    rnd = random.Random(seed)
    live, out = [], []
    for seq in range(n):
        if live and rnd.random() < 0.2:
            out.append(("cancel", live.pop(rnd.randrange(len(live)))))
        else:
            side = rnd.choice(["buy", "sell"])
            price = 1000 + rnd.randint(-10, 10) + (-3 if side == "buy" else 3)   # cents around 10.00, a small spread
            out.append(("new", seq, seq, side, price, rnd.randint(1, 100)))
            live.append(seq)
    return out


def replay(book, events):
    trades = []
    for e in events:
        if e[0] == "cancel":
            book.cancel(e[1])
        else:
            trades += book.submit(*e[1:])
    return trades


def main():
    ev = stream(20_000, 1)
    t0 = time.perf_counter(); fast = replay(OrderBook(), ev); tf = time.perf_counter() - t0
    t0 = time.perf_counter(); slow = replay(BruteBook(), ev); ts = time.perf_counter() - t0
    assert fast == slow
    print(f"20,000 events (20% cancels): heap book and brute-force book produce the same {len(fast):,} trades,"
          f" in the same order, at the same prices")
    print(f"  heap book {tf * 1000:.0f} ms, brute force {ts * 1000:.0f} ms")
    for seed in range(2, 22):
        e = stream(2_000, seed)
        assert replay(OrderBook(), e) == replay(BruteBook(), e)
    print("  20 more random streams of 2,000 events: identical trades")
    ev = stream(1_000_000, 99)
    t0 = time.perf_counter(); n = len(replay(OrderBook(), ev)); tf = time.perf_counter() - t0
    print(f"1,000,000 events on one thread: {n:,} trades in {tf:.2f} s = {len(ev) / tf:,.0f} events/s (pure Python)")
    b = OrderBook()
    b.submit(1, 1, "sell", 1002, 50); b.submit(2, 2, "sell", 1001, 30); b.submit(3, 3, "sell", 1001, 40)
    print("example: asks 30 @ 10.01 (seq 2), 40 @ 10.01 (seq 3), 50 @ 10.02; buy 100 @ 10.02 ->",
          b.submit(4, 4, "buy", 1002, 100))


if __name__ == "__main__":
    main()

# Output of a real run:
# 20,000 events (20% cancels): heap book and brute-force book produce the same 8,915 trades, in the same order, at the same prices
#   heap book 11 ms, brute force 1844 ms
#   20 more random streams of 2,000 events: identical trades
# 1,000,000 events on one thread: 457,601 trades in 0.72 s = 1,397,867 events/s (pure Python)
# example: asks 30 @ 10.01 (seq 2), 40 @ 10.01 (seq 3), 50 @ 10.02; buy 100 @ 10.02 -> [(4, 2, 1001, 30), (4, 3, 1001, 40), (4, 1, 1002, 30)]` }],
      follow: ["How do market orders differ? → No limit price: match against the best prices until filled; protect with a price band so a thin book cannot fill at absurd prices.", "How do you add a new symbol shard or move one? → Stop accepting for that symbol, snapshot its book, start it on the new engine from the snapshot plus journal; symbols are independent.", "Why not Kafka plus stateless matchers? → Ordering per symbol is still needed (one partition per symbol), and broker hops add milliseconds; exchanges use an in-process sequencer and journal for microseconds.", "How do you test it? → Replay a recorded day's journal and compare every trade with production; plus brute-force matchers on random streams, as in the run."]
    }
  ],
  examples: [
    { tag: "Sports tech", t: "Seat A13: promised to 5 fans at once", b: `<p>The ticket-booking test (Question 7) ran 60 concurrent fans against 20 front-row seats in SQLite. The booking code read the seats, saw them free, paused 1 ms (standing in for a network round trip) and then wrote. In the first run every one of the 60 fans was told "you have your seats", and seat A13 alone was promised to 5 of them.</p>
<p>Changing one line, so the write itself checks <code>WHERE state = 'FREE'</code> and the code counts the changed rows, made the number of double-promised seats zero in all five runs. Fewer fans succeeded, which is correct: there were only 20 seats. The lesson for interviews: "check then write" is a race; let the database's conditional write be the arbiter.</p>` },
    { tag: "Sports tech", t: "One goal, three pushes per fan", b: `<p>A goal alert to 10,000 followers was simulated with three realistic sources of duplicates: the scores service retried after a timeout, the commentary tool announced the same goal, and a crashing worker re-ran 5% of jobs. With no dedup, 31,529 pushes went out: 3.15 per fan.</p>
<p>Each layer removed one cause. The API idempotency key removed the retry (2.10 per fan), a semantic key such as <code>goal:match123:min67</code> per user removed the second producer (1.05), and worker-level idempotency on (notification, user, channel) removed the redelivery (1.00). On SMS, each duplicate costs money; Question 5 shows the arithmetic.</p>` },
    { tag: "Sports tech", t: "Live scores: the spike is in messages per second, not events", b: `<p>A synthetic 90-minute match produced 465 events in total, a tiny write load. But after a goal, up to 7 events arrive within one second. Forwarded one by one to 10 million connected fans, that is 70,000,000 messages in that second.</p>
<p>Merging everything that arrives within a 1-second window into one update (406 updates for the whole match instead of 465) cut the peak to 10,000,000 messages per second, at the cost of at most one second of added delay. Sizing a live system means sizing its worst second, and coalescing is the cheapest lever on it (Question 6).</p>` }
  ],
  checklist: [
    "Run a full mock of the URL shortener with a visible timer and start the deep dive before minute 25",
    "Redo the estimate tables for Questions 1, 3 and 6 from memory, line by line, in under 4 minutes each",
    "For Questions 7 and 8, write the API (endpoints, idempotency, errors, cursor pagination) and the data model with keys on paper",
    "Run q_seats.py and explain why the check-then-write version double-books and the conditional UPDATE cannot",
    "Run the trie, sorted-set and geohash scripts; explain each one's lookup cost in one sentence",
    "Say the four-part trade-off sentence for fan-out on write vs read with the numbers from Question 3",
    "Write the double-entry lines for a ₹499 payment with a ₹15 fee and a ₹200 refund, and check debits equal credits",
    "Recreate your diagram template (client, CDN, gateway, service, cache, DB, queue, worker, object store) from memory in 3 minutes",
    "For all 19 designs, write the one-line hard part and the one number that drives the design",
    "Price Question 13 at list prices line by line, then name the one decision that saves the most per month",
    "Run dynamo.py and collab.py; explain why read repair did nothing at R = 1, and why raw positions diverge while the CRDT converges",
    "Complete the mock-interview project below"
  ],
  project: { t: "Six timed mock design rounds, scored", b: `<p>Pick six of the 19 designs, including at least one of Questions 7, 8 or 9 (correctness under concurrency) and one of 6, 11 or 14 (real-time scale). For each, run a 45-minute mock with a partner or alone on camera, using an online whiteboard.</p>
<p>After each, score yourself 1–4 on: scope, estimates (line by line, ending in a decision), API and data model, a clear diagram with numbers, depth on the hard part, trade-off sentences, and failure handling. Note the minute the deep dive started.</p>
<p>For one design, build the core mechanism yourself in Go or Python and measure it, as this module's scripts do: for example the seat hold with concurrent clients, or the geohash search against brute force.</p>
<p><b>Done when:</b> six scored rubrics exist, your last three mocks started the deep dive before minute 25 with no category below 3, and you have one measured mechanism you can describe with its real numbers.</p>` },
  resources: [
    { t: "The System Design Primer (GitHub)", n: "Free, broad reference of building blocks and worked problems; good for filling gaps quickly.", u: "https://github.com/donnemartin/system-design-primer" },
    { t: "Designing Data-Intensive Applications, 2nd edition (Martin Kleppmann and Chris Riccomini, O'Reilly, 2026)", n: "The book behind most senior-level depth: storage engines, replication, sharding, transactions, consistency, and batch and stream processing (Question 17's foundations).", u: "https://martin.kleppmann.com/2026/03/24/designing-data-intensive-applications-2e.html" },
    { t: "Cormode and Muthukrishnan: An improved data stream summary, the count-min sketch and its applications (Journal of Algorithms, 2005)", n: "The original count-min sketch paper: the (e ÷ w) × N error bound with probability 1 − e^−d used in lesson 2 and Question 17, and heavy-hitter queries.", u: "https://www.cs.ox.ac.uk/people/graham.cormode/pubs/html/CormodeMuthukrishnan04CMJalg.html" },
    { t: "Stripe: Designing robust and predictable APIs with idempotency", n: "Clear, practical explanation of idempotency keys and retries; supports Questions 2, 7 and 8.", u: "https://stripe.com/blog/idempotency" },
    { t: "Amazon Dynamo paper (SOSP 2007)", n: "Consistent hashing, virtual nodes, quorums and hinted handoff from the source.", u: "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf" },
    { t: "Gorilla: A Fast, Scalable, In-Memory Time Series Database (VLDB 2015)", n: "The compression scheme behind Question 16's bit counts, and the source of the 1.37 bytes per sample figure.", u: "https://www.vldb.org/pvldb/vol8/p1816-teller.pdf" },
    { t: "Discord: How Discord stores trillions of messages", n: "Real chat storage at scale, including hot partitions; grounding for Question 4.", u: "https://discord.com/blog/how-discord-stores-trillions-of-messages" },
    { t: "H3 hexagonal hierarchical geospatial index", n: "Documentation for a cell system used in ride-hailing; compare with the geohash cells in Question 14.", u: "https://h3geo.org/" },
    { t: "Google SRE book", n: "SLOs, error budgets and handling overload: the operations vocabulary from lesson 4.", u: "https://sre.google/sre-book/table-of-contents/" },
    { t: "The C4 model", n: "A simple way to choose diagram zoom levels (context, container, component).", u: "https://c4model.com/" },
    { t: "AWS Price List API (bulk offer files)", n: "Machine-readable public list prices per service and region; lesson 1's S3 and CloudFront prices were read from these files (S3 published 14 Dec 2026, CloudFront 18 Dec 2026).", u: "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/price-changes.html" },
    { t: "Amazon S3 pricing", n: "The human-readable page for storage classes, request and retrieval fees used in lesson 1, Question 13 and Question 16.", u: "https://aws.amazon.com/s3/pricing/" },
    { t: "Amazon CloudFront pricing", n: "CDN data-transfer tiers by region; the egress lines in lesson 1 and Question 13.", u: "https://aws.amazon.com/cloudfront/pricing/" },
    { t: "crdt.tech: Conflict-free Replicated Data Types", n: "Reading list and implementations (Automerge, Yjs) maintained by CRDT researchers; the starting point for Question 19's sequence CRDT and its tombstone costs.", u: "https://crdt.tech/" },
    { t: "Excalidraw", n: "A free virtual whiteboard used in many remote interviews; practise your diagram template here.", u: "https://excalidraw.com/" },
    { t: "Apache Kafka design: persistence and replication", n: "Why Kafka appends to the OS page cache instead of fsyncing each message, and how committed writes survive through in-sync replicas (Question 16's follow-up).", u: "https://kafka.apache.org/42/design/design/" },
    { t: "Amazon S3 User Guide: data durability", n: "S3 Standard is designed for 99.999999999% durability across at least three Availability Zones with checksum verification (Question 12's object-store follow-up).", u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html" },
    { t: "Redis cluster specification", n: "16,384 hash slots, CRC16(key) mod 16384, resharding by moving slots, asynchronous replicas (Question 18's distributed-cache variant).", u: "https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/" },
    { t: "Martin Fowler: The LMAX Architecture", n: "A real exchange's single-threaded in-memory matching core with journalled, replicated input and replay (Question 20).", u: "https://martinfowler.com/articles/lmax.html" }
  ]
});
