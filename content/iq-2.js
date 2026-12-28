window.MODULES = window.MODULES || [];
window.MODULES.push({
  id: "iq-2",
  track: "iq",
  num: "Real Q · 2",
  title: "Company interview rounds (KPMG, fintech, AI lab)",
  time: "2–3 weeks",
  lede: `41 questions that candidates reported from three real hiring loops, plus 14 that 2025–2026 question banks ask often (transformer families, FlashAttention, ReAct vs plan-and-execute, structured output vs tools, BM25 and LoRA from scratch, grouped-query attention, a KV-cache decoder in NumPy, scaling laws, Constitutional AI, BLEU and ROUGE, decoding strategies, stop tokens vs stop sequences, mechanistic interpretability): a KPMG GenAI engineer role, a fintech GenAI engineer role and an AI lab. Three short lessons cover what the rest of the course does not: <b>Python and NumPy coding patterns</b>, <b>SQL for analytics rounds</b> and <b>data-engineering basics</b> (deduplication and Slowly Changing Dimensions). Every coding and SQL answer was run, with tests, and shows its real output.`,
  tools: ["NumPy vectorisation", "broadcasting", "argpartition top-k", "stable softmax", "heapq", "SQLite window functions", "ROW_NUMBER / RANK / DENSE_RANK", "CTEs", "dedup with ROW_NUMBER", "unique keys and ON CONFLICT", "SCD Type 2 and as-of joins", "McNemar test", "STAR stories"],
  why: `<p>These three loops look different but test the same things. KPMG's two rounds mixed concept questions (RAG, chunking, metrics, agents) with small Python programs and one data-engineering question. The fintech loop started with a 90-minute online assessment (cosine top-k without libraries, merging spans, an SQL query, multiple-choice questions), then a RAG deep dive and an eval-design round. The AI lab went deeper into internals (tokenization, KL divergence, attention and sampling written in NumPy), then hiring-manager, behavioural, presentation and customer rounds.</p>
<p>Most of the concepts are already taught in the AI track, so the answers here give you what to say first, then a fuller answer built on the course's real experiments, and point to the lesson that teaches it ("see AI Module 4, lesson 8"). The lessons in this module cover only the three skills the course had not taught yet: the NumPy idioms that coding rounds expect, SQL with window functions, and the two data-engineering patterns interviewers ask backend developers about most.</p>
<p>You write Go and Python and run services on Docker and Kubernetes, so the code itself is not the hard part. What decides these rounds is clarifying an ambiguous question, handling edge cases before being asked, and proving the answer is right. Each coding answer below therefore ends with its tests and the real output of running them on a laptop CPU (Intel Core Ultra 7 155H, Python 3.12, NumPy 2.5, SQLite 3.45). Your timings will differ; the comparisons will not.</p>`,
  lessons: [
    {
      t: "Python and NumPy patterns for coding rounds",
      zero: `<p>Real Q · 1 was about design rounds, where you talk. This module's loops also make you type: the fintech online assessment asked for "top-k cosine similarity without any vector library", and the AI lab asked for attention and top-p sampling in NumPy. Here is the first of those, solved twice and run on the same data.</p>
<p>The data is Module 4's Riverside FC corpus: 12 club documents, each turned into 384 numbers by the MiniLM embedding model (AI Module 3, lesson 1 explains embeddings). A plain-Python function with no libraries except the standard library scored the question <i>"How many days does Riverside FC take to refund a ticket for a cancelled match?"</i> against all 12 and kept the best 3:</p>
<pre class="snip">all tests passed (9 asserts + 500 random cases with ties)
query: How many days does Riverside FC take to refund a ticket for a cancelled match?
doc vector lengths range from 1.0 to 1.0
  0.890  refund-policy-2024
  0.884  refund-policy
  0.723  ticketing-contract</pre>
<p>These are exactly the scores AI Module 4, lesson 2 got with NumPy: 0.890, 0.884, 0.723, including the trap that the superseded 2024 policy wins by 0.006.</p>
<p>Then the same search on 10,000 random vectors of 384 numbers, keeping the top 5:</p>
<div class="tbl"><table><thead><tr><th>Version</th><th>Time</th><th>Same top 5?</th></tr></thead><tbody>
<tr><td>Pure Python: loops, <code>math.sqrt</code>, <code>heapq</code></td><td>187 ms</td><td rowspan="2">True (largest score difference 3.0e-08)</td></tr>
<tr><td>NumPy: one matrix product and <code>argpartition</code></td><td>10.4 ms</td></tr>
</tbody></table></div>
<p>Same answer, about 18 times faster. The NumPy version is faster because the loop over 3.84 million multiplications runs inside compiled code instead of the Python interpreter. Writing it that way is called <b>vectorising</b>.</p>
<div class="callout key"><b>The idea in one line:</b> in a NumPy round, replace Python loops with whole-array operations, know the four or five idioms that make that possible, and prove the result against a slow version you trust.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="Top-k cosine in plain Python and NumPy on real data, then the array shapes inside NumPy multi-head attention on GPT-2"><g data-s="1"><use href="#i-person" x="16" y="10" width="32" height="32" class="ico"/><text class="t-s" x="56" y="24">“How many days does Riverside FC take to refund</text><text class="t-s" x="56" y="38">a ticket for a cancelled match?”</text><rect class="n" x="16" y="58" width="150" height="74" rx="10"/><text class="t-b" x="91" y="80" text-anchor="middle">plain Python</text><text class="t-m" x="91" y="98" text-anchor="middle">12 docs × 384</text><text class="t-s" x="91" y="116" text-anchor="middle">math.sqrt, heapq</text><path class="ar" d="M 166 95 L 192 95"/><rect class="n-warn" x="196" y="60" width="244" height="22" rx="6"/><text class="t-m" x="206" y="75">refund-policy-2024</text><text class="t-m" x="432" y="75" text-anchor="end">0.890</text><rect class="n" x="196" y="86" width="244" height="22" rx="6"/><text class="t-m" x="206" y="101">refund-policy</text><text class="t-m" x="432" y="101" text-anchor="end">0.884</text><rect class="n" x="196" y="112" width="244" height="22" rx="6"/><text class="t-m" x="206" y="127">ticketing-contract</text><text class="t-m" x="432" y="127" text-anchor="end">0.723</text></g><g data-s="2"><rect class="n" x="456" y="10" width="248" height="122" rx="10"/><text class="t-b" x="468" y="30">10,000 vectors × 384, top 5</text><text class="t-s" x="468" y="54">pure Python</text><rect class="bar-warn" x="540" y="44" width="152" height="14" rx="3"/><text class="t-n" x="692" y="74" text-anchor="end">187 ms</text><text class="t-s" x="468" y="96">NumPy</text><rect class="bar-ok" x="540" y="86" width="8.5" height="14" rx="3"/><text class="t-n" x="556" y="98">10.4 ms</text><text class="t-s" x="468" y="122">same top 5 · about 18× faster</text></g><g data-s="3"><text class="t-b" x="360" y="180" text-anchor="middle">Multi-head attention in NumPy: real shapes, GPT-2 block 4, 9 tokens</text><rect class="n" x="20" y="203" width="120" height="56" rx="10"/><text class="t-b" x="80" y="226" text-anchor="middle">x</text><text class="t-m" x="80" y="246" text-anchor="middle">(9, 768)</text><path class="ar" d="M 140 231 L 176 231"/><rect class="n-ai" x="180" y="203" width="160" height="56" rx="10"/><text class="t-b" x="260" y="226" text-anchor="middle">x @ Wq, Wk, Wv</text><text class="t-m" x="260" y="246" text-anchor="middle">3 × (9, 768)</text></g><g data-s="4"><path class="ar" d="M 340 231 L 376 231"/><rect class="n-ai" x="380" y="203" width="150" height="56" rx="10"/><text class="t-b" x="455" y="226" text-anchor="middle">reshape</text><text class="t-m" x="455" y="246" text-anchor="middle">(9, 12, 64)</text><path class="ar" d="M 530 231 L 566 231"/><rect class="n-ai" x="570" y="203" width="130" height="56" rx="10"/><text class="t-b" x="635" y="226" text-anchor="middle">transpose</text><text class="t-m" x="635" y="246" text-anchor="middle">(12, 9, 64)</text></g><g data-s="5"><path class="ar" d="M 635 259 L 635 299"/><rect class="n-iq" x="530" y="303" width="170" height="56" rx="10"/><text class="t-b" x="615" y="326" text-anchor="middle">q @ kᵀ / √64</text><text class="t-m" x="615" y="346" text-anchor="middle">(12, 9, 9)</text><path class="ar" d="M 530 331 L 494 331"/><rect class="n-iq" x="300" y="303" width="190" height="56" rx="10"/><text class="t-b" x="395" y="326" text-anchor="middle">mask + softmax</text><text class="t-m" x="395" y="346" text-anchor="middle">(12, 9, 9), rows sum to 1</text></g><g data-s="6"><path class="ar" d="M 300 331 L 264 331"/><rect class="n-iq" x="100" y="303" width="160" height="56" rx="10"/><text class="t-b" x="180" y="326" text-anchor="middle">weights @ v</text><text class="t-m" x="180" y="346" text-anchor="middle">(12, 9, 64)</text><path class="ar" d="M 180 359 L 180 389"/><rect class="n-ok" x="100" y="393" width="220" height="50" rx="10"/><text class="t-b" x="210" y="416" text-anchor="middle">transpose, reshape, @ Wo</text><text class="t-m" x="210" y="436" text-anchor="middle">(9, 768)</text></g><g data-s="7"><path class="ar" d="M 320 418 L 376 418"/><rect class="n-ok" x="380" y="393" width="320" height="50" rx="10"/><text class="t-s" x="540" y="414" text-anchor="middle">matches GPT-2: weights within 9.5e-07,</text><text class="t-s" x="540" y="432" text-anchor="middle">output within 5.7e-06; he → striker 0.586</text></g></svg>`, steps: ["The fintech question: top-k cosine similarity without any vector library. A plain-Python function scored the refund question against Module 4's 12 club documents (384 numbers each) and kept the best 3: 0.890, 0.884, 0.723, exactly NumPy's scores, including the trap that the superseded 2024 policy wins by 0.006.", "The same search on 10,000 random vectors of 384 numbers, keeping the top 5: pure Python took 187 ms, NumPy (one matrix product and argpartition) 10.4 ms. Same top 5, about 18 times faster, because the loop runs inside compiled code: that is vectorising.", "Interviewers who ask for NumPy want you to think in shapes. Multi-head attention on GPT-2's block 4 with a 9-token sentence: x is (9, 768), and three matrix products give the queries, keys and values, each (9, 768).", "The whole trick: one reshape cuts the 768 numbers per token into 12 heads of 64, (9, 12, 64), and one transpose moves the head axis to the front, (12, 9, 64).", "Now one batched matrix product scores all 12 heads at once: q @ kᵀ / √64 is (12, 9, 9). The causal mask (np.where with -inf) and a stable softmax turn each row into weights that sum to 1.", "The weights times the values give (12, 9, 64); transposing back, reshaping and multiplying by Wo returns (9, 768), the same shape the block started with.", "Proof against a version you trust: our NumPy attention matched GPT-2's own weights within 9.5e-07 and its output within 5.7e-06, float32 rounding. One real weight from that run: “he” → “striker” 0.586."], cap: "Top: the real top-k cosine run, pure Python against NumPy. Bottom: the shapes printed by our NumPy multi-head attention on GPT-2's block 4; one reshape and one transpose make all 12 heads one batched product." },
      how: `<p>Five idioms cover almost every NumPy interview question. Each one below comes with what it printed when we ran it (<code>l1_numpy.py</code>, below).</p>
<h4>1. Vectorise the loop</h4>
<p>The sum of squares of one million numbers: a Python generator took 49.9 ms; <code>x @ x</code> (the <code>@</code> operator is a matrix or dot product) took 1.8 ms, same value. Rule: if you write <code>for i in range(n)</code> over array elements, look for the array operation that does it.</p>
<h4>2. Broadcasting</h4>
<p><b>Broadcasting</b> is how NumPy combines arrays of different shapes without copying them. Compare shapes from the right; two sizes fit if they are equal or one of them is 1. A shape-(4, 1, 3) array plus a shape-(5, 3) array gives <code>(4, 5, 3)</code>. A (4, 3) plus a (4,) fails, because the last sizes are 3 and 4:</p>
<pre class="snip">ValueError: operands could not be broadcast together with shapes (4,3) (4,) </pre>
<p>This is the bug you will hit most. The fix is usually <code>keepdims=True</code>: <code>M / np.linalg.norm(M, axis=1, keepdims=True)</code> divides a (10000, 384) matrix by a (10000, 1) column of row lengths, so every row is divided by its own length.</p>
<h4>3. Top-k without sorting everything</h4>
<p><code>np.argpartition(-s, k - 1)[:k]</code> returns the indices of the k largest values in no particular order, in linear time. Sort only those k afterwards. On one million scores, a full <code>argsort</code> took 33.6 ms and <code>argpartition</code> plus sorting 5 values took 3.7 ms, same indices.</p>
<h4>4. Stable softmax</h4>
<p>Softmax turns scores into probabilities: <code>exp(x) / sum(exp(x))</code> (AI Module 3, lesson 6). On the scores [1000, 999, 998] the direct formula printed <code>[nan, nan, nan]</code>, because <code>exp(1000)</code> overflows to infinity and infinity divided by infinity is "not a number". Subtracting the maximum first gives <code>[0.6652, 0.2447, 0.09]</code>, the same as for [1, 0, −1], since softmax only depends on differences.</p>
<h4>5. Masks and running totals</h4>
<p><code>np.where(mask, -np.inf, scores)</code> blocks positions before a softmax (the causal mask in attention). <code>np.cumsum</code> plus <code>np.searchsorted</code> finds where a running total first passes a threshold (the cut-off in top-p sampling). Both appear in the AI lab answers below.</p>`,
      deep: `<p>Interviewers who ask for NumPy want to see that you think in shapes. The clearest example is multi-head attention (the mechanism is taught in AI Module 3, lessons 3 and 4; here we only care about the array work). The diagram shows the real shapes from our NumPy version running on GPT-2's block 4 with the 9-token sentence "The striker passed the ball because he was tired".</p>
<p>The whole trick is one <code>reshape</code> and one <code>transpose</code>: the 768 numbers per token are cut into 12 heads of 64, and the head axis is moved to the front so that one batched matrix product computes all 12 heads' scores at once. Our version matched GPT-2's own attention weights to within 9.5 × 10⁻⁷, the size of float32 rounding (the Q33 answer has the full code and output).</p>
<h4>What a senior interviewer probes</h4>
<ul>
<li><b>Complexity.</b> Scoring n vectors of d numbers is O(n·d) whatever you do. Keeping the best k with a heap of size k is O(n log k); <code>argpartition</code> is O(n). Sorting everything is O(n log n) and is the usual unnecessary step.</li>
<li><b>Memory.</b> <code>M / norms</code> creates a full new (n, d) array. For 10 million vectors of 384 float32 numbers that is 15.4 GB (10⁷ × 384 × 4 bytes). Normalise once at indexing time, store unit vectors, and a dot product is then the cosine.</li>
<li><b>Precision.</b> float32 and float64 results differed by 3.0e-08 in our top-5 scores. That is harmless for ranking but makes exact equality tests fail; compare with <code>np.allclose</code>.</li>
<li><b>Edge cases.</b> A zero vector has no direction, so cosine is undefined (our pure-Python version raises for a zero query and scores a zero document as 0). k larger than n, empty input, ties (decide and state an order, for example lower index first).</li>
<li><b>Language traps.</b> Python's <code>%</code> follows the sign of the divisor: <code>-3 % 2</code> is 1. In Go it follows the dividend: we ran it, and Go prints −1. So <code>n % 2 == 1</code> as an odd test silently misses negative numbers in Go, Java and C; <code>n % 2 != 0</code> works everywhere.</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="Top-k cosine in plain Python and NumPy on real data, then the array shapes inside NumPy multi-head attention on GPT-2"><g data-s="1"><use href="#i-person" x="16" y="10" width="32" height="32" class="ico"/><text class="t-s" x="56" y="24">“How many days does Riverside FC take to refund</text><text class="t-s" x="56" y="38">a ticket for a cancelled match?”</text><rect class="n" x="16" y="58" width="150" height="74" rx="10"/><text class="t-b" x="91" y="80" text-anchor="middle">plain Python</text><text class="t-m" x="91" y="98" text-anchor="middle">12 docs × 384</text><text class="t-s" x="91" y="116" text-anchor="middle">math.sqrt, heapq</text><path class="ar" d="M 166 95 L 192 95"/><rect class="n-warn" x="196" y="60" width="244" height="22" rx="6"/><text class="t-m" x="206" y="75">refund-policy-2024</text><text class="t-m" x="432" y="75" text-anchor="end">0.890</text><rect class="n" x="196" y="86" width="244" height="22" rx="6"/><text class="t-m" x="206" y="101">refund-policy</text><text class="t-m" x="432" y="101" text-anchor="end">0.884</text><rect class="n" x="196" y="112" width="244" height="22" rx="6"/><text class="t-m" x="206" y="127">ticketing-contract</text><text class="t-m" x="432" y="127" text-anchor="end">0.723</text></g><g data-s="2"><rect class="n" x="456" y="10" width="248" height="122" rx="10"/><text class="t-b" x="468" y="30">10,000 vectors × 384, top 5</text><text class="t-s" x="468" y="54">pure Python</text><rect class="bar-warn" x="540" y="44" width="152" height="14" rx="3"/><text class="t-n" x="692" y="74" text-anchor="end">187 ms</text><text class="t-s" x="468" y="96">NumPy</text><rect class="bar-ok" x="540" y="86" width="8.5" height="14" rx="3"/><text class="t-n" x="556" y="98">10.4 ms</text><text class="t-s" x="468" y="122">same top 5 · about 18× faster</text></g><g data-s="3"><text class="t-b" x="360" y="180" text-anchor="middle">Multi-head attention in NumPy: real shapes, GPT-2 block 4, 9 tokens</text><rect class="n" x="20" y="203" width="120" height="56" rx="10"/><text class="t-b" x="80" y="226" text-anchor="middle">x</text><text class="t-m" x="80" y="246" text-anchor="middle">(9, 768)</text><path class="ar" d="M 140 231 L 176 231"/><rect class="n-ai" x="180" y="203" width="160" height="56" rx="10"/><text class="t-b" x="260" y="226" text-anchor="middle">x @ Wq, Wk, Wv</text><text class="t-m" x="260" y="246" text-anchor="middle">3 × (9, 768)</text></g><g data-s="4"><path class="ar" d="M 340 231 L 376 231"/><rect class="n-ai" x="380" y="203" width="150" height="56" rx="10"/><text class="t-b" x="455" y="226" text-anchor="middle">reshape</text><text class="t-m" x="455" y="246" text-anchor="middle">(9, 12, 64)</text><path class="ar" d="M 530 231 L 566 231"/><rect class="n-ai" x="570" y="203" width="130" height="56" rx="10"/><text class="t-b" x="635" y="226" text-anchor="middle">transpose</text><text class="t-m" x="635" y="246" text-anchor="middle">(12, 9, 64)</text></g><g data-s="5"><path class="ar" d="M 635 259 L 635 299"/><rect class="n-iq" x="530" y="303" width="170" height="56" rx="10"/><text class="t-b" x="615" y="326" text-anchor="middle">q @ kᵀ / √64</text><text class="t-m" x="615" y="346" text-anchor="middle">(12, 9, 9)</text><path class="ar" d="M 530 331 L 494 331"/><rect class="n-iq" x="300" y="303" width="190" height="56" rx="10"/><text class="t-b" x="395" y="326" text-anchor="middle">mask + softmax</text><text class="t-m" x="395" y="346" text-anchor="middle">(12, 9, 9), rows sum to 1</text></g><g data-s="6"><path class="ar" d="M 300 331 L 264 331"/><rect class="n-iq" x="100" y="303" width="160" height="56" rx="10"/><text class="t-b" x="180" y="326" text-anchor="middle">weights @ v</text><text class="t-m" x="180" y="346" text-anchor="middle">(12, 9, 64)</text><path class="ar" d="M 180 359 L 180 389"/><rect class="n-ok" x="100" y="393" width="220" height="50" rx="10"/><text class="t-b" x="210" y="416" text-anchor="middle">transpose, reshape, @ Wo</text><text class="t-m" x="210" y="436" text-anchor="middle">(9, 768)</text></g><g data-s="7"><path class="ar" d="M 320 418 L 376 418"/><rect class="n-ok" x="380" y="393" width="320" height="50" rx="10"/><text class="t-s" x="540" y="414" text-anchor="middle">matches GPT-2: weights within 9.5e-07,</text><text class="t-s" x="540" y="432" text-anchor="middle">output within 5.7e-06; he → striker 0.586</text></g></svg>`, steps: ["The fintech question: top-k cosine similarity without any vector library. A plain-Python function scored the refund question against Module 4's 12 club documents (384 numbers each) and kept the best 3: 0.890, 0.884, 0.723, exactly NumPy's scores, including the trap that the superseded 2024 policy wins by 0.006.", "The same search on 10,000 random vectors of 384 numbers, keeping the top 5: pure Python took 187 ms, NumPy (one matrix product and argpartition) 10.4 ms. Same top 5, about 18 times faster, because the loop runs inside compiled code: that is vectorising.", "Interviewers who ask for NumPy want you to think in shapes. Multi-head attention on GPT-2's block 4 with a 9-token sentence: x is (9, 768), and three matrix products give the queries, keys and values, each (9, 768).", "The whole trick: one reshape cuts the 768 numbers per token into 12 heads of 64, (9, 12, 64), and one transpose moves the head axis to the front, (12, 9, 64).", "Now one batched matrix product scores all 12 heads at once: q @ kᵀ / √64 is (12, 9, 9). The causal mask (np.where with -inf) and a stable softmax turn each row into weights that sum to 1.", "The weights times the values give (12, 9, 64); transposing back, reshaping and multiplying by Wo returns (9, 768), the same shape the block started with.", "Proof against a version you trust: our NumPy attention matched GPT-2's own weights within 9.5e-07 and its output within 5.7e-06, float32 rounding. One real weight from that run: “he” → “striker” 0.586."], cap: "Top: the real top-k cosine run, pure Python against NumPy. Bottom: the shapes printed by our NumPy multi-head attention on GPT-2's block 4; one reshape and one transpose make all 12 heads one batched product." },
      code: [{ t: "l1_numpy.py: the measurements in this lesson", lang: "Python", src: String.raw`"""Lesson 1: the same top-k in NumPy, a stable softmax, and broadcasting, all measured."""
import json
import time
import numpy as np
import sys
sys.path.insert(0, ".")
from q17_topk_cosine import top_k_cosine


def top_k_cosine_np(q, M, k):
    """q: (d,), M: (n, d). Returns (indices, scores), best first."""
    qn = q / np.linalg.norm(q)
    Mn = M / np.linalg.norm(M, axis=1, keepdims=True)    # (n, d) / (n, 1): broadcasting
    s = Mn @ qn                                         # (n,) all cosines in one matrix-vector product
    k = min(k, len(s))
    idx = np.argpartition(-s, k - 1)[:k]                # the k best, in no particular order, O(n)
    idx = idx[np.argsort(-s[idx])]                      # sort only those k
    return idx, s[idx]


def softmax_naive(x):
    e = np.exp(x)
    return e / e.sum()


def softmax(x, axis=-1):
    z = x - x.max(axis=axis, keepdims=True)              # largest becomes 0, so exp() <= 1
    e = np.exp(z)
    return e / e.sum(axis=axis, keepdims=True)


R = {}
rng = np.random.default_rng(0)
n, d, k = 10_000, 384, 5
M = rng.standard_normal((n, d)).astype(np.float32)
q = rng.standard_normal(d).astype(np.float32)
Ml, ql = M.tolist(), q.tolist()
t = time.perf_counter(); py = top_k_cosine(ql, Ml, k); R["py_ms"] = (time.perf_counter() - t) * 1000
t = time.perf_counter(); idx, sc = top_k_cosine_np(q, M, k); R["np_ms"] = (time.perf_counter() - t) * 1000
R["same_top5"] = [i for _, i in py] == idx.tolist()
R["max_score_diff"] = float(max(abs(a - b) for (a, _), b in zip(py, sc)))
R["top5"] = [[int(i), round(float(s), 4)] for i, s in zip(idx, sc)]
# full sort vs argpartition at 1M
big = rng.standard_normal(1_000_000).astype(np.float32)
t = time.perf_counter(); a = np.argsort(-big)[:k]; R["argsort_1m_ms"] = (time.perf_counter() - t) * 1000
t = time.perf_counter(); p = np.argpartition(-big, k - 1)[:k]; p = p[np.argsort(-big[p])]; R["argpart_1m_ms"] = (time.perf_counter() - t) * 1000
R["argpart_same"] = a.tolist() == p.tolist()
# softmax overflow
logits = np.array([1000.0, 999.0, 998.0])
with np.errstate(over="ignore", invalid="ignore"):
    R["naive"] = [str(v) for v in softmax_naive(logits)]
R["stable"] = [round(float(v), 4) for v in softmax(logits)]
R["shift_same"] = bool(np.allclose(softmax(np.array([1.0, 0.0, -1.0])), softmax(logits)))
# broadcasting shapes
A = np.ones((4, 1, 3)); B = np.ones((5, 3))
R["bcast"] = str((A + B).shape)
try:
    np.ones((4, 3)) + np.ones((4,))
except ValueError as e:
    R["bcast_err"] = str(e)
# a python loop vs vectorised
x = rng.standard_normal(1_000_000)
t = time.perf_counter(); s1 = sum(v * v for v in x.tolist()); R["loop_ms"] = (time.perf_counter() - t) * 1000
t = time.perf_counter(); s2 = float(x @ x); R["vec_ms"] = (time.perf_counter() - t) * 1000
R["loop_same"] = abs(s1 - s2) < 1e-6 * s2
print(json.dumps(R, indent=1))
json.dump(R, open("../out/l1.json", "w"), indent=1)` }],
      prod: `<p>In the round itself, the code matters less than the routine around it (Core Module 1, lesson 1 teaches the full routine):</p>
<ul>
<li><b>State the shapes before you type.</b> "x is (T, d); after the projection it's (T, d); I'll reshape to (T, H, d/H) and transpose to (H, T, d/H)." Interviewers grade this, and it prevents most bugs.</li>
<li><b>Write a slow reference first</b>, then the fast version, and compare them on random inputs. Every coding answer in this module does that: brute force for top-k, a character set for span merging, PyTorch for attention, 20,000 samples for top-p.</li>
<li><b>Assert shapes and invariants in the code</b>: rows of a softmax sum to 1, a causal mask puts exactly 0 on future tokens, k never exceeds n.</li>
<li><b>Name the edge cases out loud</b>: empty input, zero vectors, ties, huge values (overflow), negative numbers.</li>
</ul>
<div class="callout warn"><b>Pitfall:</b> "without any vector library" usually still allows the standard library. Ask. <code>heapq</code> and <code>math</code> are almost always fine; NumPy, FAISS and scikit-learn are not.</div>
<div class="say"><b>Say it in an interview:</b> "I'll first write it with plain loops so we agree on the behaviour, including zero vectors and ties, then vectorise: normalise with keepdims, one matrix product for all scores, argpartition for the top k and a sort of just those k. That's O(n·d) for scoring and O(n) for selection. I'll check the fast version against the slow one on random inputs."</div>
<p><b>Next:</b> the fintech assessment's third task was SQL. Lesson 2 builds the window-function queries analytics rounds ask for, on a real table, with every result shown.</p>`,
      quiz: [
        { q: "You divide a (1000, 384) matrix M by np.linalg.norm(M, axis=1) and get a broadcasting error. Why?", o: ["norm returns a scalar", "norm returns shape (1000,), which lines up against the 384 axis; keepdims=True gives (1000, 1)", "NumPy cannot divide float32 arrays", "axis=1 should be axis=0"], a: 1, why: "Broadcasting compares shapes from the right: 384 vs 1000 do not match. With keepdims the norms are a (1000, 1) column, which stretches across the 384 columns, so each row is divided by its own length." },
        { q: "Why does np.argpartition beat np.argsort for top-5 out of a million scores?", o: ["It is more accurate", "It only guarantees which 5 are largest, not the order of the rest, so it runs in linear time", "It uses the GPU", "It sorts in descending order"], a: 1, why: "Selection without a full order is O(n). You then sort only the 5 winners. Measured: 3.7 ms against 33.6 ms. Accuracy is identical; only the work differs." },
        { q: "softmax([1000, 999, 998]) computed directly gives nan. What is the correct fix?", o: ["Use float16", "Divide the scores by 1000", "Subtract the maximum score before exp(); the result is unchanged because softmax depends only on differences", "Clip scores to 700"], a: 2, why: "Shifting all scores by the same constant cancels in the fraction, and makes the largest exp() equal 1, so nothing overflows. Dividing by 1000 changes the answer (it is a temperature); clipping distorts it." }
      ]
    },
    {
      t: "SQL for analytics rounds: GROUP BY, window functions and the traps",
      zero: `<p>In the last lesson you wrote array code. The fintech assessment's next task was a query: <i>"Top 3 users by daily LLM requests, with their average latency."</i> This lesson answers it on a real table. We created it in SQLite: 58 requests over three days from five internal apps that call the club's LLM gateway (illustrative data, generated by <code>make_requests.py</code> with a fixed seed). The first five rows:</p>
<div class="tbl"><table><thead><tr><th>request_id</th><th>ts</th><th>user_id</th><th>model</th><th>status</th><th>latency_ms</th><th>input_tokens</th><th>output_tokens</th></tr></thead><tbody><tr><td>1</td><td>2026-11-02T01:39:13Z</td><td>support-bot</td><td>small</td><td>ok</td><td>1733</td><td>1486</td><td>258</td></tr><tr><td>2</td><td>2026-11-02T01:52:36Z</td><td>fan-chat</td><td>small</td><td>ok</td><td>781</td><td>453</td><td>315</td></tr><tr><td>3</td><td>2026-11-02T02:10:28Z</td><td>highlights</td><td>large</td><td>ok</td><td>1960</td><td>760</td><td>240</td></tr><tr><td>4</td><td>2026-11-02T04:05:11Z</td><td>ticketing</td><td>small</td><td>ok</td><td>973</td><td>249</td><td>268</td></tr><tr><td>5</td><td>2026-11-02T06:49:18Z</td><td>highlights</td><td>large</td><td>ok</td><td>1883</td><td>1801</td><td>274</td></tr></tbody></table></div>
<p>A <b>latency</b> is how long one request took, in milliseconds. Eight requests timed out and have no latency (NULL, SQL's "no value"). This is the final query's real output:</p>
<div class="tbl"><table><thead><tr><th>day</th><th>rnk</th><th>user_id</th><th>requests</th><th>avg_latency_ms</th><th>timeouts</th></tr></thead><tbody><tr><td>2026-11-02</td><td>1</td><td>fan-chat</td><td>6</td><td>727.0</td><td>1</td></tr><tr><td>2026-11-02</td><td>2</td><td>scouting</td><td>5</td><td>3363.0</td><td>1</td></tr><tr><td>2026-11-02</td><td>2</td><td>support-bot</td><td>5</td><td>1340.0</td><td>0</td></tr><tr><td>2026-11-03</td><td>1</td><td>support-bot</td><td>7</td><td>1576.0</td><td>1</td></tr><tr><td>2026-11-03</td><td>2</td><td>fan-chat</td><td>4</td><td>995.0</td><td>1</td></tr><tr><td>2026-11-03</td><td>2</td><td>highlights</td><td>4</td><td>2719.0</td><td>0</td></tr><tr><td>2026-11-03</td><td>2</td><td>scouting</td><td>4</td><td>3938.0</td><td>1</td></tr><tr><td>2026-11-04</td><td>1</td><td>fan-chat</td><td>6</td><td>995.0</td><td>2</td></tr><tr><td>2026-11-04</td><td>1</td><td>highlights</td><td>6</td><td>2416.0</td><td>0</td></tr><tr><td>2026-11-04</td><td>3</td><td>support-bot</td><td>3</td><td>1751.0</td><td>1</td></tr></tbody></table></div>
<p>Read the first day: fan-chat made 6 requests, scouting and support-bot tied with 5, so both are rank 2 and there is no rank 3. On 3 November, three apps tied for second place, so "top 3" returns four rows. On 4 November two apps tied for first.</p>
<p>Two SQL ideas produce this. <b>GROUP BY</b> collapses rows into one row per group (one per day and app) and computes totals such as <code>COUNT(*)</code> and <code>AVG(latency_ms)</code>. A <b>window function</b> such as <code>RANK()</code> computes a value for each row by looking at a set of related rows (here, the other apps on the same day) without collapsing them.</p>
<div class="callout key"><b>The idea in one line:</b> aggregate with GROUP BY, rank with a window function, filter the ranks in an outer query, and decide out loud what "top 3" means when there are ties.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 440" role="img" aria-label="Answering 'top 3 users by daily requests' in SQL on a real 58-row table: group, rank three ways, filter outside, and watch NULLs"><g data-s="1"><use href="#i-db" x="60" y="20" width="48" height="48" class="ico"/><text class="t-l" x="84" y="92" text-anchor="middle">llm_requests</text><text class="t-n" x="84" y="112" text-anchor="middle">58 requests</text><text class="t-n" x="84" y="130" text-anchor="middle">3 days · 5 apps</text><text class="t-s" x="84" y="150" text-anchor="middle">8 timeouts: latency NULL</text></g><g data-s="2"><path class="ar" d="M 140 46 L 194 46"/><text class="t-b" x="200" y="30">GROUP BY day, user_id · 3 November</text><text class="t-s" x="212" y="52">user_id</text><text class="t-s" x="350" y="52" text-anchor="middle">requests</text><rect class="n" x="200" y="64" width="504" height="22" rx="4"/><text class="t-m" x="212" y="79">support-bot</text><text class="t-m" x="350" y="79" text-anchor="middle">7</text><rect class="n" x="200" y="90" width="504" height="22" rx="4"/><text class="t-m" x="212" y="105">fan-chat</text><text class="t-m" x="350" y="105" text-anchor="middle">4</text><rect class="n" x="200" y="116" width="504" height="22" rx="4"/><text class="t-m" x="212" y="131">highlights</text><text class="t-m" x="350" y="131" text-anchor="middle">4</text><rect class="n" x="200" y="142" width="504" height="22" rx="4"/><text class="t-m" x="212" y="157">scouting</text><text class="t-m" x="350" y="157" text-anchor="middle">4</text><rect class="n" x="200" y="168" width="504" height="22" rx="4"/><text class="t-m" x="212" y="183">ticketing</text><text class="t-m" x="350" y="183" text-anchor="middle">1</text></g><g data-s="3"><text class="t-s" x="446" y="52" text-anchor="middle">ROW_NUMBER</text><text class="t-m" x="446" y="79" text-anchor="middle">1</text><text class="t-m" x="446" y="105" text-anchor="middle">2</text><text class="t-m" x="446" y="131" text-anchor="middle">3</text><text class="t-m" x="446" y="157" text-anchor="middle">4</text><text class="t-m" x="446" y="183" text-anchor="middle">5</text><text class="t-s" x="546" y="52" text-anchor="middle">RANK</text><text class="t-n" x="546" y="79" text-anchor="middle">1</text><text class="t-n" x="546" y="105" text-anchor="middle">2</text><text class="t-n" x="546" y="131" text-anchor="middle">2</text><text class="t-n" x="546" y="157" text-anchor="middle">2</text><text class="t-n" x="546" y="183" text-anchor="middle">5</text><text class="t-s" x="640" y="52" text-anchor="middle">DENSE_RANK</text><text class="t-m" x="640" y="79" text-anchor="middle">1</text><text class="t-m" x="640" y="105" text-anchor="middle">2</text><text class="t-m" x="640" y="131" text-anchor="middle">2</text><text class="t-m" x="640" y="157" text-anchor="middle">2</text><text class="t-m" x="640" y="183" text-anchor="middle">3</text></g><g data-s="4"><rect class="zone" x="196" y="61" width="512" height="106" rx="6"/><text class="t-s" x="200" y="210">RANK ≤ 3 keeps 4 rows: a three-way tie for second.</text><text class="t-s" x="200" y="226">ROW_NUMBER ≤ 3 keeps exactly 3, and alphabetical order decides who is third.</text></g><g data-s="5"><rect class="n" x="16" y="236" width="200" height="50" rx="10"/><text class="t-b" x="26" y="256">daily (CTE)</text><text class="t-m" x="26" y="274">GROUP BY day, user_id</text><path class="ar" d="M 216 261 L 230 261"/><rect class="n-ai" x="234" y="236" width="240" height="50" rx="10"/><text class="t-b" x="244" y="256">ranked (CTE)</text><text class="t-m" x="244" y="274">RANK() OVER (PARTITION BY day)</text><path class="ar" d="M 474 261 L 488 261"/><rect class="n-ok" x="492" y="236" width="212" height="50" rx="10"/><text class="t-b" x="502" y="256">outer query</text><text class="t-m" x="502" y="274">WHERE rnk &lt;= 3</text></g><g data-s="6"><rect class="n" x="16" y="304" width="688" height="128" rx="10"/><text class="t-b" x="28" y="326">AVG skips NULL: fan-chat had 16 requests, 12 succeeded</text><text class="t-s" x="28" y="352">success-only average</text><rect class="bar-ok" x="200" y="342" width="44.15" height="14" rx="3"/><text class="t-n" x="256.15" y="354">883 ms</text><text class="t-s" x="28" y="382">timeout counted as 30 s</text><rect class="bar-warn" x="200" y="372" width="408.1" height="14" rx="3"/><text class="t-n" x="620.1" y="384">8,162 ms</text><text class="t-s" x="28" y="414">Report the success-only average together with the timeout count, as the final query does.</text></g></svg>`, steps: ["The fintech task: top 3 users by daily LLM requests, with their average latency. The table has 58 requests over three days from five internal apps (illustrative data); 8 timed out and have no latency (NULL).", "Step 1, GROUP BY day and app collapses the rows into one per group. On 3 November: support-bot 7 requests, fan-chat, highlights and scouting 4 each, ticketing 1.", "Step 2, three window functions number the same rows differently. ROW_NUMBER gives 1 to 5, breaking the tie arbitrarily. RANK gives ties the same number and skips: 1, 2, 2, 2, 5. DENSE_RANK does not skip: 1, 2, 2, 2, 3.", "So “top 3” is a decision you say out loud. With RANK, 3 November returns four rows because three apps tie for second. With ROW_NUMBER and user_id as the tie-breaker, exactly 3 rows, and the alphabet picks highlights.", "Step 3, the query reads top to bottom with CTEs: daily groups, ranked adds RANK() per day, and the outer query filters rnk <= 3. The filter must be outside, because WHERE runs before windows are computed.", "Step 4, the trap: AVG skips NULLs. fan-chat looks fastest at 883 ms because its 4 timeouts are excluded; counting each timeout at 30 s puts it at 8,162 ms."], cap: "The real query on the real 58-row table: GROUP BY, then ROW_NUMBER, RANK and DENSE_RANK on the 3 November tie, the filter outside the window, and what AVG does with NULL." },
      how: `<h4>Step 1: one row per day and app</h4>
<pre class="snip">SELECT date(ts) AS day, user_id, COUNT(*) AS requests
FROM llm_requests
GROUP BY day, user_id
ORDER BY day, requests DESC, user_id;</pre>
<div class="tbl"><table><thead><tr><th>day</th><th>user_id</th><th>requests</th></tr></thead><tbody><tr><td>2026-11-02</td><td>fan-chat</td><td>6</td></tr><tr><td>2026-11-02</td><td>scouting</td><td>5</td></tr><tr><td>2026-11-02</td><td>support-bot</td><td>5</td></tr><tr><td>2026-11-02</td><td>highlights</td><td>3</td></tr><tr><td>2026-11-02</td><td>ticketing</td><td>2</td></tr><tr><td>2026-11-03</td><td>support-bot</td><td>7</td></tr><tr><td>2026-11-03</td><td>fan-chat</td><td>4</td></tr><tr><td>2026-11-03</td><td>highlights</td><td>4</td></tr><tr><td>2026-11-03</td><td>scouting</td><td>4</td></tr><tr><td>2026-11-03</td><td>ticketing</td><td>1</td></tr><tr><td>2026-11-04</td><td>fan-chat</td><td>6</td></tr><tr><td>2026-11-04</td><td>highlights</td><td>6</td></tr><tr><td>2026-11-04</td><td>support-bot</td><td>3</td></tr><tr><td>2026-11-04</td><td>scouting</td><td>2</td></tr></tbody></table></div>
<p><code>date(ts)</code> cuts the timestamp to its day. Note there is no row for ticketing on 4 November: it made no requests, and GROUP BY cannot invent a row for something that is not there. That matters in lesson 2's deep dive.</p>
<h4>Step 2: three ways to number rows</h4>
<p>On 3 November three apps have 4 requests each. The three numbering functions treat that tie differently:</p>
<pre class="snip">SELECT user_id, requests,
       ROW_NUMBER() OVER w AS row_number,
       RANK()       OVER w AS rank,
       DENSE_RANK() OVER w AS dense_rank
FROM (SELECT user_id, COUNT(*) AS requests
      FROM llm_requests WHERE date(ts) = '2026-11-03' GROUP BY user_id)
WINDOW w AS (ORDER BY requests DESC)
ORDER BY requests DESC, user_id;</pre>
<div class="tbl"><table><thead><tr><th>user_id</th><th>requests</th><th>row_number</th><th>rank</th><th>dense_rank</th></tr></thead><tbody><tr><td>support-bot</td><td>7</td><td>1</td><td>1</td><td>1</td></tr><tr><td>fan-chat</td><td>4</td><td>2</td><td>2</td><td>2</td></tr><tr><td>highlights</td><td>4</td><td>3</td><td>2</td><td>2</td></tr><tr><td>scouting</td><td>4</td><td>4</td><td>2</td><td>2</td></tr><tr><td>ticketing</td><td>1</td><td>5</td><td>5</td><td>3</td></tr></tbody></table></div>
<p><b>ROW_NUMBER</b> gives every row a different number, breaking ties arbitrarily unless you add a tie-breaker to the ORDER BY. <b>RANK</b> gives ties the same number and then skips (2, 2, 2, then 5). <b>DENSE_RANK</b> gives ties the same number without skipping (2, 2, 2, then 3). <code>OVER (...)</code> defines the window; <code>PARTITION BY day</code> restarts the numbering for each day.</p>
<h4>Step 3: put it together with CTEs</h4>
<p>A <b>CTE</b> (common table expression, the <code>WITH name AS (...)</code> blocks) names an intermediate result so the query reads top to bottom. You cannot filter on a window function in the same SELECT's WHERE clause, because WHERE runs before windows are computed; that is why the rank is computed in <code>ranked</code> and filtered outside it.</p>
<pre class="snip">WITH daily AS (
  SELECT date(ts) AS day, user_id,
         COUNT(*)        AS requests,
         AVG(latency_ms) AS avg_latency_ms,   -- AVG skips NULLs: timeouts are not in it
         SUM(latency_ms IS NULL) AS timeouts
  FROM llm_requests
  GROUP BY day, user_id
),
ranked AS (
  SELECT *, RANK() OVER (PARTITION BY day ORDER BY requests DESC) AS rnk
  FROM daily
)
SELECT day, rnk, user_id, requests, ROUND(avg_latency_ms) AS avg_latency_ms, timeouts
FROM ranked
WHERE rnk &lt;= 3
ORDER BY day, rnk, user_id;</pre>
<p>With ROW_NUMBER and <code>user_id</code> as the tie-breaker, the same query returns exactly 3 rows per day, and alphabetical order decides who is "third":</p>
<div class="tbl"><table><thead><tr><th>day</th><th>rnk</th><th>user_id</th><th>requests</th><th>avg_latency_ms</th><th>timeouts</th></tr></thead><tbody><tr><td>2026-11-02</td><td>1</td><td>fan-chat</td><td>6</td><td>727.0</td><td>1</td></tr><tr><td>2026-11-02</td><td>2</td><td>scouting</td><td>5</td><td>3363.0</td><td>1</td></tr><tr><td>2026-11-02</td><td>3</td><td>support-bot</td><td>5</td><td>1340.0</td><td>0</td></tr><tr><td>2026-11-03</td><td>1</td><td>support-bot</td><td>7</td><td>1576.0</td><td>1</td></tr><tr><td>2026-11-03</td><td>2</td><td>fan-chat</td><td>4</td><td>995.0</td><td>1</td></tr><tr><td>2026-11-03</td><td>3</td><td>highlights</td><td>4</td><td>2719.0</td><td>0</td></tr><tr><td>2026-11-04</td><td>1</td><td>fan-chat</td><td>6</td><td>995.0</td><td>2</td></tr><tr><td>2026-11-04</td><td>2</td><td>highlights</td><td>6</td><td>2416.0</td><td>0</td></tr><tr><td>2026-11-04</td><td>3</td><td>support-bot</td><td>3</td><td>1751.0</td><td>1</td></tr></tbody></table></div>
<h4>Step 4: what AVG does with NULL</h4>
<p>Aggregates skip NULLs. <code>COUNT(*)</code> counts rows; <code>COUNT(latency_ms)</code> counts non-NULL values; <code>AVG(latency_ms)</code> averages only successful requests. Whether that is what the business wants is a question to ask:</p>
<pre class="snip">SELECT user_id, COUNT(*) AS all_rows, COUNT(latency_ms) AS ok_rows,
       ROUND(AVG(latency_ms)) AS avg_ok_only,
       ROUND(AVG(COALESCE(latency_ms, 30000))) AS avg_if_timeout_is_30s
FROM llm_requests GROUP BY user_id ORDER BY user_id;</pre>
<div class="tbl"><table><thead><tr><th>user_id</th><th>all_rows</th><th>ok_rows</th><th>avg_ok_only</th><th>avg_if_timeout_is_30s</th></tr></thead><tbody><tr><td>fan-chat</td><td>16</td><td>12</td><td>883.0</td><td>8162.0</td></tr><tr><td>highlights</td><td>13</td><td>13</td><td>2463.0</td><td>2463.0</td></tr><tr><td>scouting</td><td>11</td><td>9</td><td>3533.0</td><td>8345.0</td></tr><tr><td>support-bot</td><td>15</td><td>13</td><td>1512.0</td><td>5310.0</td></tr><tr><td>ticketing</td><td>3</td><td>3</td><td>754.0</td><td>754.0</td></tr></tbody></table></div>
<p>fan-chat looks fastest (883 ms) because its 4 timeouts are excluded. Counting each timeout at a 30-second limit puts it at 8,162 ms. Report the success-only average together with the timeout count, as the final query does.</p>`,
      deep: `<h4>Trap 1: days with no requests</h4>
<p>"Top 3 users by daily requests" can also mean "highest average requests per day". Averaging the GROUP BY rows silently drops the missing day:</p>
<div class="tbl"><table><thead><tr><th>user_id</th><th>avg_daily_requests</th></tr></thead><tbody><tr><td>fan-chat</td><td>5.33</td></tr><tr><td>support-bot</td><td>5.0</td></tr><tr><td>highlights</td><td>4.33</td></tr><tr><td>scouting</td><td>3.67</td></tr><tr><td>ticketing</td><td>1.5</td></tr></tbody></table></div>
<p>ticketing shows 1.5 a day, but it made 3 requests in 3 days. The fix builds every (day, app) pair with a CROSS JOIN and fills gaps with 0:</p>
<pre class="snip">WITH days  AS (SELECT DISTINCT date(ts) AS day FROM llm_requests),
     users AS (SELECT DISTINCT user_id FROM llm_requests),
     grid  AS (SELECT day, user_id FROM days CROSS JOIN users),
     daily AS (SELECT date(ts) AS day, user_id, COUNT(*) AS requests FROM llm_requests GROUP BY day, user_id)
SELECT g.user_id, ROUND(AVG(COALESCE(d.requests, 0)), 2) AS avg_daily_requests,
       (SELECT ROUND(AVG(latency_ms)) FROM llm_requests r WHERE r.user_id = g.user_id) AS avg_latency_ms
FROM grid g LEFT JOIN daily d ON d.day = g.day AND d.user_id = g.user_id
GROUP BY g.user_id
ORDER BY avg_daily_requests DESC, g.user_id;   -- add LIMIT 3 for the final answer</pre>
<div class="tbl"><table><thead><tr><th>user_id</th><th>avg_daily_requests</th><th>avg_latency_ms</th></tr></thead><tbody><tr><td>fan-chat</td><td>5.33</td><td>883.0</td></tr><tr><td>support-bot</td><td>5.0</td><td>1512.0</td></tr><tr><td>highlights</td><td>4.33</td><td>2463.0</td></tr><tr><td>scouting</td><td>3.67</td><td>3533.0</td></tr><tr><td>ticketing</td><td>1.0</td><td>754.0</td></tr></tbody></table></div>
<p>Here the top 3 do not change, but on sparse data (users active on few days) it reorders them.</p>
<h4>Trap 2: the average of averages</h4>
<div class="tbl"><table><thead><tr><th>avg_of_daily_avgs</th><th>weighted</th><th>direct</th></tr></thead><tbody><tr><td>1555.0</td><td>1512.0</td><td>1512.0</td></tr></tbody></table></div>
<p>Averaging support-bot's three daily averages gives 1,555 ms; the true average over its 13 successful requests is 1,512 ms. Days with few requests count as much as busy days. Weight by count, or average the raw rows.</p>
<h4>Trap 3: WHERE versus HAVING</h4>
<pre class="snip">SELECT user_id, COUNT(*) AS timeouts
FROM llm_requests
WHERE status = 'timeout'        -- WHERE filters rows before grouping
GROUP BY user_id
HAVING COUNT(*) &gt;= 2            -- HAVING filters groups after
ORDER BY timeouts DESC, user_id;</pre>
<div class="tbl"><table><thead><tr><th>user_id</th><th>timeouts</th></tr></thead><tbody><tr><td>fan-chat</td><td>4</td></tr><tr><td>scouting</td><td>2</td></tr><tr><td>support-bot</td><td>2</td></tr></tbody></table></div>
<h4>Trap 4: percentiles</h4>
<p>Latency targets are usually percentiles: p95 is the value 95% of requests are at or below (AI Module 7, lesson 5). SQLite has no percentile function, so rank the rows and pick the nearest-rank position, ceil(0.95 × n):</p>
<pre class="snip">WITH ok AS (
  SELECT user_id, latency_ms,
         ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY latency_ms) AS rn,
         COUNT(*)     OVER (PARTITION BY user_id)                     AS n
  FROM llm_requests WHERE latency_ms IS NOT NULL
)
SELECT user_id, n, latency_ms AS p95_latency_ms     -- nearest rank: the ceil(0.95 * n)-th value
FROM ok
WHERE rn = CAST(0.95 * n AS INTEGER) + (0.95 * n &gt; CAST(0.95 * n AS INTEGER))
ORDER BY p95_latency_ms DESC;</pre>
<div class="tbl"><table><thead><tr><th>user_id</th><th>n</th><th>p95_latency_ms</th></tr></thead><tbody><tr><td>scouting</td><td>9</td><td>5145</td></tr><tr><td>highlights</td><td>13</td><td>3645</td></tr><tr><td>support-bot</td><td>13</td><td>2434</td></tr><tr><td>fan-chat</td><td>12</td><td>1509</td></tr><tr><td>ticketing</td><td>3</td><td>973</td></tr></tbody></table></div>
<p>PostgreSQL has <code>percentile_cont(0.95) WITHIN GROUP (ORDER BY latency_ms)</code>, which interpolates between values, so its answer can differ slightly. Say which definition you use. With 3 to 13 values per app, a p95 is barely more than the maximum.</p>
<h4>Trap 5: whose "day"?</h4>
<p>The timestamps are UTC. For an Indian team, a day starts at 18:30 UTC. Grouping by <code>date(ts, '+330 minutes')</code> moves 16 of the 58 requests to the next day and changes the ranking: on 3 November scouting rises from tied second to clear second, and a fourth day appears:</p>
<div class="tbl"><table><thead><tr><th>ist_day</th><th>user_id</th><th>requests</th><th>rnk</th></tr></thead><tbody><tr><td>2026-11-02</td><td>fan-chat</td><td>6</td><td>1</td></tr><tr><td>2026-11-02</td><td>highlights</td><td>3</td><td>2</td></tr><tr><td>2026-11-02</td><td>support-bot</td><td>3</td><td>2</td></tr><tr><td>2026-11-02</td><td>scouting</td><td>2</td><td>4</td></tr><tr><td>2026-11-02</td><td>ticketing</td><td>2</td><td>4</td></tr><tr><td>2026-11-03</td><td>support-bot</td><td>7</td><td>1</td></tr><tr><td>2026-11-03</td><td>scouting</td><td>5</td><td>2</td></tr><tr><td>2026-11-03</td><td>fan-chat</td><td>3</td><td>3</td></tr><tr><td>2026-11-03</td><td>highlights</td><td>3</td><td>3</td></tr><tr><td>2026-11-04</td><td>fan-chat</td><td>5</td><td>1</td></tr><tr><td>2026-11-04</td><td>highlights</td><td>5</td><td>1</td></tr><tr><td>2026-11-04</td><td>support-bot</td><td>5</td><td>1</td></tr><tr><td>2026-11-04</td><td>scouting</td><td>4</td><td>4</td></tr><tr><td>2026-11-04</td><td>ticketing</td><td>1</td><td>5</td></tr><tr><td>2026-11-05</td><td>fan-chat</td><td>2</td><td>1</td></tr><tr><td>2026-11-05</td><td>highlights</td><td>2</td><td>1</td></tr></tbody></table></div>
<h4>Trap 6: rounding</h4>
<p>support-bot's 4 November average is exactly 1,750.5 ms. SQLite's <code>ROUND</code> gave 1751; Python's <code>round(1750.5)</code> gives 1750, because Python rounds halves to the even neighbour. Our first test compared the two and failed. When you check SQL against Python, compare unrounded values.</p>`,
      code: [{ t: "make_requests.py: creates the table", lang: "Python", src: String.raw`"""Create llm_requests.db: 3 days of LLM gateway logs for five internal apps (illustrative, seeded)."""
import random
import sqlite3
import sys

COUNTS = {  # requests per app per UTC day, chosen to include ties and a missing day
    "2026-11-02": {"fan-chat": 6, "support-bot": 5, "scouting": 5, "highlights": 3, "ticketing": 2},
    "2026-11-03": {"support-bot": 7, "fan-chat": 4, "highlights": 4, "scouting": 4, "ticketing": 1},
    "2026-11-04": {"highlights": 6, "fan-chat": 6, "support-bot": 3, "scouting": 2},
}
BASE_MS = {"fan-chat": 900, "support-bot": 1400, "scouting": 3200, "highlights": 2100, "ticketing": 700}
MODEL = {"fan-chat": "small", "support-bot": "small", "scouting": "large", "highlights": "large", "ticketing": "small"}

rng = random.Random(7)
rows = []
for day, per_app in COUNTS.items():
    for app, n in per_app.items():
        for _ in range(n):
            hh, mm, ss = rng.randint(0, 23), rng.randint(0, 59), rng.randint(0, 59)
            failed = rng.random() < 0.1
            latency = None if failed else int(BASE_MS[app] * rng.uniform(0.6, 1.8))
            rows.append((f"{day}T{hh:02d}:{mm:02d}:{ss:02d}Z", app, MODEL[app], "timeout" if failed else "ok", latency,
                         rng.randint(200, 2500), None if failed else rng.randint(20, 400)))
rows.sort()
db = sqlite3.connect(sys.argv[1])
db.executescript("""DROP TABLE IF EXISTS llm_requests;
CREATE TABLE llm_requests (
  request_id    INTEGER PRIMARY KEY,
  ts            TEXT NOT NULL,     -- UTC, ISO 8601
  user_id       TEXT NOT NULL,     -- the calling app
  model         TEXT NOT NULL,
  status        TEXT NOT NULL,     -- 'ok' or 'timeout'
  latency_ms    INTEGER,           -- NULL when the request timed out
  input_tokens  INTEGER,
  output_tokens INTEGER
);""")
db.executemany("INSERT INTO llm_requests (ts, user_id, model, status, latency_ms, input_tokens, output_tokens) VALUES (?,?,?,?,?,?,?)", rows)
db.commit()
print(len(rows), "rows written")` }, { t: "l2_sql.py: every query in this lesson, plus a plain-Python check", lang: "Python", src: String.raw`"""Lesson 2 and Q19: run every analytics query on llm_requests.db and save the real result tables."""
import json
import math
import sqlite3
import sys
from collections import Counter, defaultdict

db = sqlite3.connect(sys.argv[1])
Q = {}


def run(name, sql):
    cur = db.execute(sql)
    cols = [c[0] for c in cur.description]
    rows = cur.fetchall()
    Q[name] = {"sql": sql.strip(), "cols": cols, "rows": rows}
    return rows


run("peek", "SELECT * FROM llm_requests ORDER BY request_id LIMIT 5;")
run("shape", """
SELECT COUNT(*) AS rows, COUNT(latency_ms) AS with_latency,
       SUM(status = 'timeout') AS timeouts, MIN(ts) AS first_ts, MAX(ts) AS last_ts
FROM llm_requests;""")
run("daily", """
SELECT date(ts) AS day, user_id, COUNT(*) AS requests
FROM llm_requests
GROUP BY day, user_id
ORDER BY day, requests DESC, user_id;""")
run("ranks_day2", """
SELECT user_id, requests,
       ROW_NUMBER() OVER w AS row_number,
       RANK()       OVER w AS rank,
       DENSE_RANK() OVER w AS dense_rank
FROM (SELECT user_id, COUNT(*) AS requests
      FROM llm_requests WHERE date(ts) = '2026-11-03' GROUP BY user_id)
WINDOW w AS (ORDER BY requests DESC)
ORDER BY requests DESC, user_id;""")
TOP3 = """
WITH daily AS (
  SELECT date(ts) AS day, user_id,
         COUNT(*)        AS requests,
         AVG(latency_ms) AS avg_latency_ms,   -- AVG skips NULLs: timeouts are not in it
         SUM(latency_ms IS NULL) AS timeouts
  FROM llm_requests
  GROUP BY day, user_id
),
ranked AS (
  SELECT *, RANK() OVER (PARTITION BY day ORDER BY requests DESC) AS rnk
  FROM daily
)
SELECT day, rnk, user_id, requests, ROUND(avg_latency_ms) AS avg_latency_ms, timeouts
FROM ranked
WHERE rnk <= 3
ORDER BY day, rnk, user_id;"""
top3 = run("top3", TOP3)
run("top3_rownumber", TOP3.replace("RANK() OVER", "ROW_NUMBER() OVER").replace("ORDER BY requests DESC)", "ORDER BY requests DESC, user_id)"))
run("overall_wrong", """
SELECT user_id, ROUND(AVG(requests), 2) AS avg_daily_requests
FROM (SELECT date(ts) AS day, user_id, COUNT(*) AS requests FROM llm_requests GROUP BY day, user_id)
GROUP BY user_id ORDER BY avg_daily_requests DESC, user_id;""")
run("overall_right", """
WITH days  AS (SELECT DISTINCT date(ts) AS day FROM llm_requests),
     users AS (SELECT DISTINCT user_id FROM llm_requests),
     grid  AS (SELECT day, user_id FROM days CROSS JOIN users),
     daily AS (SELECT date(ts) AS day, user_id, COUNT(*) AS requests FROM llm_requests GROUP BY day, user_id)
SELECT g.user_id, ROUND(AVG(COALESCE(d.requests, 0)), 2) AS avg_daily_requests,
       (SELECT ROUND(AVG(latency_ms)) FROM llm_requests r WHERE r.user_id = g.user_id) AS avg_latency_ms
FROM grid g LEFT JOIN daily d ON d.day = g.day AND d.user_id = g.user_id
GROUP BY g.user_id
ORDER BY avg_daily_requests DESC, g.user_id;   -- add LIMIT 3 for the final answer""")
run("count_vs_avg", """
SELECT user_id, COUNT(*) AS all_rows, COUNT(latency_ms) AS ok_rows,
       ROUND(AVG(latency_ms)) AS avg_ok_only,
       ROUND(AVG(COALESCE(latency_ms, 30000))) AS avg_if_timeout_is_30s
FROM llm_requests GROUP BY user_id ORDER BY user_id;""")
run("avg_of_avgs", """
WITH daily AS (SELECT date(ts) AS day, AVG(latency_ms) AS a, COUNT(latency_ms) AS n
               FROM llm_requests WHERE user_id = 'support-bot' GROUP BY day)
SELECT ROUND(AVG(a)) AS avg_of_daily_avgs,
       ROUND(SUM(a * n) / SUM(n)) AS weighted,
       (SELECT ROUND(AVG(latency_ms)) FROM llm_requests WHERE user_id = 'support-bot') AS direct
FROM daily;""")
run("having", """
SELECT user_id, COUNT(*) AS timeouts
FROM llm_requests
WHERE status = 'timeout'        -- WHERE filters rows before grouping
GROUP BY user_id
HAVING COUNT(*) >= 2            -- HAVING filters groups after
ORDER BY timeouts DESC, user_id;""")
P95 = """
WITH ok AS (
  SELECT user_id, latency_ms,
         ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY latency_ms) AS rn,
         COUNT(*)     OVER (PARTITION BY user_id)                     AS n
  FROM llm_requests WHERE latency_ms IS NOT NULL
)
SELECT user_id, n, latency_ms AS p95_latency_ms     -- nearest rank: the ceil(0.95 * n)-th value
FROM ok
WHERE rn = CAST(0.95 * n AS INTEGER) + (0.95 * n > CAST(0.95 * n AS INTEGER))
ORDER BY p95_latency_ms DESC;"""
p95 = run("p95", P95)
run("ist", """
SELECT date(ts, '+330 minutes') AS ist_day, user_id, COUNT(*) AS requests,
       RANK() OVER (PARTITION BY date(ts, '+330 minutes') ORDER BY COUNT(*) DESC) AS rnk
FROM llm_requests
GROUP BY ist_day, user_id
ORDER BY ist_day, rnk, user_id;""")
run("ist_moved", "SELECT COUNT(*) AS moved FROM llm_requests WHERE date(ts, '+330 minutes') <> date(ts);")

# tests: recompute the key answers in plain Python
raw = db.execute("SELECT ts, user_id, latency_ms FROM llm_requests").fetchall()
cnt = Counter((ts[:10], u) for ts, u, _ in raw)
by_day = defaultdict(dict)
for (d, u), c in cnt.items():
    by_day[d][u] = c
exp = []
for d in sorted(by_day):
    for u, c in by_day[d].items():
        rank = 1 + sum(1 for c2 in by_day[d].values() if c2 > c)       # RANK(): 1 + number strictly ahead
        if rank <= 3:
            lat = [l for ts, uu, l in raw if ts[:10] == d and uu == u and l is not None]
            # SQLite's ROUND(1750.5) is 1751 (half away from zero); Python's round(1750.5) is 1750
            # (half to even). The first version of this test used round() and failed on support-bot.
            exp.append((d, rank, u, c, math.floor(sum(lat) / len(lat) + 0.5)))
got = [(d, r, u, c, int(a)) for d, r, u, c, a, _ in top3]
assert sorted(got) == sorted(exp), (got, exp)
for u, n, v in p95:
    lat = sorted(l for _, uu, l in raw if uu == u and l is not None)
    assert v == lat[math.ceil(0.95 * len(lat)) - 1] and n == len(lat)
assert sum(by_day[d].get("ticketing", 0) for d in by_day) == 3
print("tests passed: top-3 and p95 match a plain-Python recomputation")
print("support-bot 2026-11-04 exact average:", sum(l for ts, u, l in raw if ts[:10] == "2026-11-04" and u == "support-bot" and l is not None) / sum(1 for ts, u, l in raw if ts[:10] == "2026-11-04" and u == "support-bot" and l is not None),
      "| Python round:", round(1750.5), "| SQLite ROUND:", db.execute("SELECT ROUND(1750.5)").fetchone()[0])
json.dump(Q, open(sys.argv[2], "w"), indent=1)
for k, v in Q.items():
    print("==", k, v["cols"]); [print("  ", r) for r in v["rows"]]` }],
      prod: `<p>In an analytics round, most of the marks are for the questions you ask before typing:</p>
<ul>
<li><b>Which day?</b> UTC or local time (trap 5).</li>
<li><b>What does "top 3" mean with ties?</b> RANK (may return more than 3), DENSE_RANK (3 distinct counts), or ROW_NUMBER with a stated tie-breaker (exactly 3).</li>
<li><b>Per day, or overall?</b> If overall, do idle days count as zero (trap 1)?</li>
<li><b>Which requests count for latency?</b> Successes only, or timeouts at the limit (step 4)?</li>
</ul>
<p>Dialects differ in small ways. BigQuery, Snowflake and DuckDB have <code>QUALIFY</code>, which filters on a window function directly, so you can skip the outer query; SQLite, PostgreSQL and MySQL do not. Write the portable CTE version unless you know the engine. On large tables, an index on the grouping and filter columns decides the speed; Core Module 4 covers indexes and query plans.</p>
<div class="callout warn"><b>Pitfall:</b> <code>ORDER BY requests DESC LIMIT 3</code> on the daily table returns the top 3 rows across all days, not per day. Per-group top-N always needs a window function with PARTITION BY (or a correlated subquery).</div>
<div class="say"><b>Say it in an interview:</b> "I'll aggregate per day and user in a CTE, rank with RANK() partitioned by day, and filter rank ≤ 3 outside, because WHERE runs before window functions. Two decisions to confirm: ties, where RANK can return more than three rows and ROW_NUMBER needs a tie-breaker, and whether average latency should exclude timeouts. I'll show the timeout count next to it either way."</div>
<p><b>Next:</b> this table was clean. Real exports are not. Lesson 3 removes duplicates from the real Riverside FC helpdesk export and keeps history correct with Slowly Changing Dimensions.</p>`,
      quiz: [
        { q: "Scores per user are 9, 7, 7, 7, 5. Which function returns exactly 3 rows for 'rank ≤ 3'?", o: ["RANK", "DENSE_RANK", "ROW_NUMBER with a tie-breaker in ORDER BY", "All three"], a: 2, why: "RANK gives 1, 2, 2, 2, 5 (four rows ≤ 3). DENSE_RANK gives 1, 2, 2, 2, 3 (five rows). Only ROW_NUMBER numbers every row differently, and without a tie-breaker which of the 7s survives is arbitrary." },
        { q: "Why can't you write WHERE RANK() OVER (...) <= 3 in one SELECT?", o: ["RANK needs GROUP BY", "WHERE is evaluated before window functions are computed, so the rank does not exist yet", "SQLite does not support RANK", "WHERE cannot compare numbers"], a: 1, why: "Logical order: FROM, WHERE, GROUP BY, HAVING, window functions, SELECT, ORDER BY. Compute the rank in a CTE or subquery and filter it outside (or use QUALIFY where supported)." },
        { q: "An app made 2 requests on Monday, 1 on Tuesday and none on Wednesday. AVG over the GROUP BY (day, app) rows says 1.5 per day. What is wrong?", o: ["Nothing", "AVG ignores NULLs", "GROUP BY produced no row for Wednesday, so the zero day is missing; the true average is 1.0", "COUNT(*) double-counts"], a: 2, why: "Aggregates can only see rows that exist. Build the full grid of days × users (CROSS JOIN) and LEFT JOIN the counts, using COALESCE(count, 0). Our real table showed exactly this for ticketing." }
      ]
    },
    {
      t: "Data engineering basics: deduplication and Slowly Changing Dimensions",
      zero: `<p>In the last lesson the table was clean. Real exports are not. This is the real helpdesk export from the Riverside FC case study (Stage 1, lesson 5; illustrative, synthetic data), loaded into SQLite and counted three ways:</p>
<div class="tbl"><table><thead><tr><th>rows</th><th>distinct_ticket_ids</th><th>distinct_sender_body</th></tr></thead><tbody><tr><td>517</td><td>517</td><td>500</td></tr></tbody></table></div>
<p>517 rows, 517 different ticket ids, but only 500 different (sender, message) pairs. Seventeen fans sent the same message twice, and the helpdesk opened a new ticket each time. Four of the 17 pairs:</p>
<div class="tbl"><table><thead><tr><th>sender</th><th>body_start</th><th>copies</th><th>ticket_ids</th><th>handle_times</th></tr></thead><tbody><tr><td>kavya.singh23@gmail.example</td><td>still waiting for my money fro</td><td>2</td><td>T-10041, T-10042</td><td>10.3, 0.9</td></tr><tr><td>nisha.iyer74@rediff.example</td><td>Hello, could you tell me the s</td><td>2</td><td>T-10084, T-10085</td><td>7.0, 0.6</td></tr><tr><td>deepa.patel53@yahoo.example</td><td>I had a car park booking for t</td><td>2</td><td>T-10149, T-10150</td><td>7.7, 0.9</td></tr><tr><td>priya.patel59@rediff.example</td><td>I bought tickets for the 12 Se</td><td>2</td><td>T-10155, T-10156</td><td>5.0, 0.6</td></tr></tbody></table></div>
<p>Look at the last column: the second copy always took under a minute, because the agent just closed it. Count these rows and the "conversations" total is wrong; average them in and the handle time is wrong. Removing them is <b>deduplication</b>.</p>
<p>The second problem is change over time. A member, Fatima, moved from the SILVER tier to GOLD on 1 October. Ask "September ticket revenue by tier" of two tables that store the same members differently (illustrative data, <code>l3_scd.py</code>):</p>
<div class="tbl"><table><thead><tr><th>Table keeps only the latest tier</th><th>Table keeps every version with dates</th></tr></thead><tbody><tr><td><div class="tbl"><table><thead><tr><th>tier</th><th>september_revenue_inr</th></tr></thead><tbody><tr><td>GOLD</td><td>4200</td></tr><tr><td>SILVER</td><td>900</td></tr></tbody></table></div></td><td><div class="tbl"><table><thead><tr><th>tier</th><th>september_revenue_inr</th></tr></thead><tbody><tr><td>GOLD</td><td>1800</td></tr><tr><td>SILVER</td><td>3300</td></tr></tbody></table></div></td></tr></tbody></table></div>
<p>Fatima's two September purchases (₹2,400) were made as a SILVER member, but the first table reports them as GOLD. A table that describes things (members, players, products) is called a <b>dimension</b>; how it handles changes is its <b>Slowly Changing Dimension</b> (SCD) type. The left table is Type 1, the right is Type 2.</p>
<div class="callout key"><b>The idea in one line:</b> decide what makes two rows "the same thing", keep exactly one of them on purpose, and when an attribute changes, decide whether history must remember the old value.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 456" role="img" aria-label="Deduplicating the real helpdesk export, then a Type 2 dimension: each member's versions over time and the purchases joined to them"><g data-s="1"><rect class="n" x="16" y="8" width="434" height="72" rx="10"/><text class="t-b" x="28" y="28">Helpdesk export: 517 rows, 517 ticket ids</text><text class="t-s" x="28" y="48">but only 500 (sender, body) pairs: 17 duplicates</text><text class="t-m" x="28" y="68">kavya.singh23@…: T-10041, T-10042 · handle 10.3 then 0.9 min</text></g><g data-s="2"><text class="t-s" x="26" y="100">keep which copy?</text><text class="t-s" x="270" y="100" text-anchor="end">rows</text><text class="t-s" x="350" y="100" text-anchor="end">median</text><text class="t-s" x="430" y="100" text-anchor="end">mean</text><rect class="n-warn" x="16" y="106" width="434" height="20" rx="4"/><text class="t-s" x="26" y="120">no dedup (raw)</text><text class="t-m" x="270" y="120" text-anchor="end">517</text><text class="t-m" x="350" y="120" text-anchor="end">7.8</text><text class="t-m" x="430" y="120" text-anchor="end">8.7</text><rect class="n-ok" x="16" y="128" width="434" height="20" rx="4"/><text class="t-s" x="26" y="142">first copy: ROW_NUMBER, rn = 1</text><text class="t-m" x="270" y="142" text-anchor="end">500</text><text class="t-m" x="350" y="142" text-anchor="end">8.0</text><text class="t-m" x="430" y="142" text-anchor="end">8.98</text><rect class="n-warn" x="16" y="150" width="434" height="20" rx="4"/><text class="t-s" x="26" y="164">last copy</text><text class="t-m" x="270" y="164" text-anchor="end">500</text><text class="t-m" x="350" y="164" text-anchor="end">7.8</text><text class="t-m" x="430" y="164" text-anchor="end">8.62</text></g><g data-s="3"><text class="t-s" x="16" y="188">Prevent: unique index on (sender, body) + ON CONFLICT DO NOTHING → reloading 517 rows leaves 500</text></g><g data-s="4"><text class="t-b" x="360" y="206" text-anchor="middle">dim_member_t2: each member's versions over time (Type 2)</text><text class="t-b" x="20" y="230">M-101 Fatima</text><rect class="n" x="160" y="214" width="360" height="24" rx="6"/><text class="t-s" x="340" y="230" text-anchor="middle">sk 1 · SILVER · Pune</text><rect class="n-fde" x="520" y="214" width="168" height="24" rx="6"/><text class="t-s" x="604" y="230" text-anchor="middle">sk 5 · GOLD · Pune</text><text class="t-s" x="160" y="444" text-anchor="middle">1 Sep</text><text class="t-s" x="388" y="444" text-anchor="middle">20 Sep</text><text class="t-s" x="520" y="444" text-anchor="middle">1 Oct</text><text class="t-s" x="688" y="444" text-anchor="middle">15 Oct →</text><path class="ln" d="M 160 426 L 688 426"/></g><g data-s="5"><text class="t-b" x="20" y="284">M-102 Ali</text><rect class="n" x="160" y="268" width="228" height="24" rx="6"/><text class="t-s" x="274" y="284" text-anchor="middle">sk 2 · GOLD · Pune</text><rect class="n" x="388" y="268" width="300" height="24" rx="6"/><text class="t-s" x="538" y="284" text-anchor="middle">sk 4 · GOLD · Mumbai</text><text class="t-b" x="20" y="338">M-103 Ishita</text><rect class="n" x="160" y="322" width="528" height="24" rx="6"/><text class="t-s" x="424" y="338" text-anchor="middle">sk 3 · SILVER · Delhi (unchanged)</text><text class="t-b" x="20" y="392">M-104 Kabir</text><rect class="n-ok" x="520" y="376" width="168" height="24" rx="6"/><text class="t-s" x="604" y="392" text-anchor="middle">sk 6 · SILVER · Pune</text></g><g data-s="6"><text class="t-n" x="215" y="252">₹1,200 (5 Sep)</text><text class="t-n" x="455" y="252">₹1,200</text><text class="t-n" x="635" y="252">₹1,800</text><text class="t-n" x="275" y="306">₹1,800</text><text class="t-n" x="608" y="306" text-anchor="end">₹1,800 (12 Oct)</text><text class="t-n" x="323" y="360">₹900</text><text class="t-n" x="551" y="360">₹900</text><text class="t-n" x="575" y="414">₹900</text></g><g data-s="7"><rect class="n-ai" x="466" y="8" width="238" height="168" rx="10"/><text class="t-b" x="478" y="28">September revenue by tier (₹)</text><text class="t-s" x="478" y="52">Type 1: latest tier only</text><text class="t-m" x="478" y="72">GOLD 4200 · SILVER 900</text><text class="t-s" x="478" y="100">Type 2: tier at the time</text><text class="t-m" x="478" y="120">GOLD 1800 · SILVER 3300</text><text class="t-s" x="478" y="148">Fatima's ₹2,400 was spent</text><text class="t-s" x="478" y="164">as SILVER, not GOLD</text></g></svg>`, steps: ["The real helpdesk export has 517 rows and 517 different ticket ids, but only 500 different (sender, message) pairs: 17 fans sent the same message twice. The second copy always took under a minute, e.g. 10.3 then 0.9 minutes.", "Which copy survives changes the numbers. Raw: median 7.8, mean 8.7 minutes. Keeping the first copy (ROW_NUMBER per sender and body, keep rn = 1): 500 rows, median 8.0, mean 8.98, matching the Stage 1 baseline. Keeping the last copy makes agents look faster: 7.8 and 8.62.", "Then prevent it: a unique index on (sender, body) and loading with ON CONFLICT DO NOTHING. Reloading all 517 raw rows left the table at 500.", "The second problem is change over time. In a Type 2 dimension each version of a member is its own row with a validity range. Fatima was SILVER (sk 1) until 1 October, then GOLD (sk 5).", "Ali moved from Pune to Mumbai on 20 September (sk 2 closed, sk 4 opened); Ishita never changed (sk 3); Kabir joined on 1 October (sk 6).", "Each purchase joins to the version valid on its date (an as-of join on half-open ranges). Fatima's two September purchases, ₹1,200 each, sit on her SILVER version; Ali's 12 October purchase sits on Mumbai.", "So September revenue by tier differs: a Type 1 table that keeps only the latest tier says GOLD 4200, SILVER 900; the Type 2 table says GOLD 1800, SILVER 3300, because Fatima's ₹2,400 was spent as a SILVER member."], cap: "Real runs from l3_dedup.py and l3_scd.py: pick the duplicate key and the survivor on purpose, then keep every version with dates so each purchase is reported with the attributes it had that day." },
      how: `<h4>Deduplication in five steps</h4>
<p><b>1. Define the key.</b> Here, the same sender and the same message body. The ticket id is unique per row, so it cannot find duplicates; that is the usual trap.</p>
<p><b>2. Measure.</b> <code>GROUP BY sender, body HAVING COUNT(*) &gt; 1</code> found 17 groups with 17 extra rows.</p>
<p><b>3. Choose the survivor on purpose.</b> Which copy you keep changes the numbers (handle times over 60 minutes excluded, as in Stage 1):</p>
<div class="tbl"><table><thead><tr><th>kept</th><th>rows</th><th>median handle min</th><th>mean handle min</th></tr></thead><tbody><tr><td>no dedup (raw)</td><td>517</td><td>7.8</td><td>8.7</td></tr><tr><td>first copy (lowest ticket_id)</td><td>500</td><td>8.0</td><td>8.98</td></tr><tr><td>last copy (highest ticket_id)</td><td>500</td><td>7.8</td><td>8.62</td></tr></tbody></table></div>
<p>Keeping the first ticket gives a median of 8.0 minutes and a mean of 8.98, the same as Stage 1's cleaned baseline (8.0 and 9.0). Keeping the last copy, or not deduplicating, makes agents look faster than they were.</p>
<p><b>4. Keep one row per key.</b> <code>ROW_NUMBER()</code> numbers the rows inside each group in the order you choose; keep number 1:</p>
<pre class="snip">CREATE TABLE tickets AS
WITH ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY sender, body ORDER BY ticket_id) AS rn
  FROM tickets_raw
)
SELECT ticket_id, received_at, channel, sender, subject, body, agent, handle_time_min
FROM ranked WHERE rn = 1;</pre>
<p>Result: 500 rows. The in-place alternative deletes every row that is not the first in its group, using SQLite's hidden <code>rowid</code> (each row's physical id); it also deleted 17 rows and kept the same 500 tickets:</p>
<pre class="snip">DELETE FROM t2
WHERE rowid NOT IN (SELECT MIN(rowid) FROM t2 GROUP BY sender, body);</pre>
<p><b>5. Prevent it.</b> Add a unique index on the key, then load with <code>ON CONFLICT DO NOTHING</code>. Reloading all 517 raw rows afterwards left the table at 500 rows:</p>
<pre class="snip">CREATE UNIQUE INDEX ux_sender_body ON tickets (sender, body);
INSERT INTO tickets SELECT ticket_id, received_at, channel, sender, subject, body, agent, handle_time_min
FROM tickets_raw WHERE true
ON CONFLICT (sender, body) DO NOTHING;</pre>
<h4>SCD types, on the same three members</h4>
<p>Three daily snapshots arrive from the membership system: on 20 September Ali moves from Pune to Mumbai; on 1 October Fatima upgrades and a new member, Kabir, joins.</p>
<p><b>Type 0</b>: never change the value (a date of birth, an original sign-up channel). <b>Type 1</b>: overwrite; history is lost:</p>
<div class="tbl"><table><thead><tr><th>member_id</th><th>name</th><th>city</th><th>tier</th></tr></thead><tbody><tr><td>M-101</td><td>Fatima Hughes</td><td>Pune</td><td>GOLD</td></tr><tr><td>M-102</td><td>Ali Joshi</td><td>Mumbai</td><td>GOLD</td></tr><tr><td>M-103</td><td>Ishita Joshi</td><td>Delhi</td><td>SILVER</td></tr><tr><td>M-104</td><td>Kabir Rao</td><td>Pune</td><td>SILVER</td></tr></tbody></table></div>
<p><b>Type 2</b>: close the old row and add a new one. Each version gets its own <b>surrogate key</b> (<code>member_sk</code>, an id for the version), a validity range and a current flag:</p>
<div class="tbl"><table><thead><tr><th>member_sk</th><th>member_id</th><th>name</th><th>city</th><th>tier</th><th>valid_from</th><th>valid_to</th><th>is_current</th></tr></thead><tbody><tr><td>1</td><td>M-101</td><td>Fatima Hughes</td><td>Pune</td><td>SILVER</td><td>2026-09-01</td><td>2026-10-01</td><td>0</td></tr><tr><td>5</td><td>M-101</td><td>Fatima Hughes</td><td>Pune</td><td>GOLD</td><td>2026-10-01</td><td>9999-12-31</td><td>1</td></tr><tr><td>2</td><td>M-102</td><td>Ali Joshi</td><td>Pune</td><td>GOLD</td><td>2026-09-01</td><td>2026-09-20</td><td>0</td></tr><tr><td>4</td><td>M-102</td><td>Ali Joshi</td><td>Mumbai</td><td>GOLD</td><td>2026-09-20</td><td>9999-12-31</td><td>1</td></tr><tr><td>3</td><td>M-103</td><td>Ishita Joshi</td><td>Delhi</td><td>SILVER</td><td>2026-09-01</td><td>9999-12-31</td><td>1</td></tr><tr><td>6</td><td>M-104</td><td>Kabir Rao</td><td>Pune</td><td>SILVER</td><td>2026-10-01</td><td>9999-12-31</td><td>1</td></tr></tbody></table></div>
<p><b>Type 3</b>: keep the previous value in an extra column. Cheap, but it remembers only one change:</p>
<div class="tbl"><table><thead><tr><th>member_id</th><th>name</th><th>city</th><th>tier</th><th>prev_tier</th><th>tier_changed_on</th></tr></thead><tbody><tr><td>M-101</td><td>Fatima Hughes</td><td>Pune</td><td>GOLD</td><td>SILVER</td><td>2026-10-01</td></tr><tr><td>M-102</td><td>Ali Joshi</td><td>Mumbai</td><td>GOLD</td><td>NULL</td><td>NULL</td></tr><tr><td>M-103</td><td>Ishita Joshi</td><td>Delhi</td><td>SILVER</td><td>NULL</td><td>NULL</td></tr><tr><td>M-104</td><td>Kabir Rao</td><td>Pune</td><td>SILVER</td><td>NULL</td><td>NULL</td></tr></tbody></table></div>
<p><b>Type 6</b> combines 1, 2 and 3: Type 2 rows, plus a "current tier" column overwritten on every version, so a report can group by either the tier at the time or the tier today.</p>`,
      deep: `<h4>The Type 2 load: close, then insert</h4>
<p>Each snapshot is loaded into a staging table, then two statements run. The first closes the current row of every member whose attributes changed; the second inserts a new current row for every staged member that no longer has one (new members, and members just closed):</p>
<pre class="snip">UPDATE dim_member_t2
SET valid_to = :load_date, is_current = 0
WHERE is_current = 1
  AND EXISTS (SELECT 1 FROM stage_member s
              WHERE s.member_id = dim_member_t2.member_id
                AND (s.name, s.city, s.tier) IS NOT (dim_member_t2.name, dim_member_t2.city, dim_member_t2.tier));

INSERT INTO dim_member_t2 (member_id, name, city, tier, valid_from)
SELECT s.member_id, s.name, s.city, s.tier, :load_date
FROM stage_member s
LEFT JOIN dim_member_t2 d ON d.member_id = s.member_id AND d.is_current = 1
WHERE d.member_id IS NULL;     -- new members, plus members whose current row was just closed</pre>
<p><code>IS NOT</code> compares values treating NULL as a value, so a change from NULL to "Mumbai" counts as a change (<code>&lt;&gt;</code> would return NULL and miss it). What each load did, including a second run of the same file:</p>
<div class="tbl"><table><thead><tr><th>load</th><th>type 2 rows closed</th><th>type 2 rows inserted</th></tr></thead><tbody><tr><td>2026-09-01</td><td>0</td><td>3</td></tr><tr><td>2026-09-20</td><td>1</td><td>1</td></tr><tr><td>2026-10-01</td><td>1</td><td>2</td></tr><tr><td>2026-10-01 (same file again)</td><td>0</td><td>0</td></tr></tbody></table></div>
<p>The last row is the property you must have: loading the same snapshot twice changes nothing. Pipelines retry, so every load must be <b>idempotent</b>.</p>
<h4>The as-of join</h4>
<p>A <b>fact</b> table records events (purchases). To report a purchase with the member's attributes at that time, join on the business key and the date range:</p>
<pre class="snip">SELECT f.purchase_id, f.member_id, f.purchased_on, d.city AS city_then, d.member_sk
FROM fact_purchase f
JOIN dim_member_t2 d
  ON d.member_id = f.member_id AND f.purchased_on &gt;= d.valid_from AND f.purchased_on &lt; d.valid_to
WHERE f.member_id = 'M-102' ORDER BY f.purchased_on;</pre>
<div class="tbl"><table><thead><tr><th>purchase_id</th><th>member_id</th><th>purchased_on</th><th>city_then</th><th>member_sk</th></tr></thead><tbody><tr><td>4</td><td>M-102</td><td>2026-09-10</td><td>Pune</td><td>2</td></tr><tr><td>5</td><td>M-102</td><td>2026-10-12</td><td>Mumbai</td><td>4</td></tr></tbody></table></div>
<p>The ranges are half-open, <code>[valid_from, valid_to)</code>: a row closed on 20 September is not valid on 20 September, so a purchase that day matches exactly one version. With inclusive ranges on both ends it would match two and double-count. Two checks to run after every load, both 0 here: purchases with no matching version (0) and overlapping versions (0).</p>
<h4>What interviewers probe</h4>
<ul>
<li><b>Deletes.</b> A member missing from a snapshot: close the row (a "soft delete") rather than remove it, or history breaks.</li>
<li><b>Late data.</b> A change that arrives after later changes needs the ranges re-cut; most teams reload from the source history instead.</li>
<li><b>Which columns are Type 2.</b> Track tier (it drives revenue reports); overwrite a typo fix in a name (Type 1). Mixing per column is normal.</li>
<li><b>Fuzzy duplicates.</b> Normalising case and spacing here still gave 500 groups, so this export had only exact copies. Real data often needs normalising first: our timestamps came in two formats (362 ISO UTC rows and 155 DD/MM/YYYY India-time rows).</li>
</ul>`,
      fig: { svg: `<svg viewBox="0 0 720 456" role="img" aria-label="Deduplicating the real helpdesk export, then a Type 2 dimension: each member's versions over time and the purchases joined to them"><g data-s="1"><rect class="n" x="16" y="8" width="434" height="72" rx="10"/><text class="t-b" x="28" y="28">Helpdesk export: 517 rows, 517 ticket ids</text><text class="t-s" x="28" y="48">but only 500 (sender, body) pairs: 17 duplicates</text><text class="t-m" x="28" y="68">kavya.singh23@…: T-10041, T-10042 · handle 10.3 then 0.9 min</text></g><g data-s="2"><text class="t-s" x="26" y="100">keep which copy?</text><text class="t-s" x="270" y="100" text-anchor="end">rows</text><text class="t-s" x="350" y="100" text-anchor="end">median</text><text class="t-s" x="430" y="100" text-anchor="end">mean</text><rect class="n-warn" x="16" y="106" width="434" height="20" rx="4"/><text class="t-s" x="26" y="120">no dedup (raw)</text><text class="t-m" x="270" y="120" text-anchor="end">517</text><text class="t-m" x="350" y="120" text-anchor="end">7.8</text><text class="t-m" x="430" y="120" text-anchor="end">8.7</text><rect class="n-ok" x="16" y="128" width="434" height="20" rx="4"/><text class="t-s" x="26" y="142">first copy: ROW_NUMBER, rn = 1</text><text class="t-m" x="270" y="142" text-anchor="end">500</text><text class="t-m" x="350" y="142" text-anchor="end">8.0</text><text class="t-m" x="430" y="142" text-anchor="end">8.98</text><rect class="n-warn" x="16" y="150" width="434" height="20" rx="4"/><text class="t-s" x="26" y="164">last copy</text><text class="t-m" x="270" y="164" text-anchor="end">500</text><text class="t-m" x="350" y="164" text-anchor="end">7.8</text><text class="t-m" x="430" y="164" text-anchor="end">8.62</text></g><g data-s="3"><text class="t-s" x="16" y="188">Prevent: unique index on (sender, body) + ON CONFLICT DO NOTHING → reloading 517 rows leaves 500</text></g><g data-s="4"><text class="t-b" x="360" y="206" text-anchor="middle">dim_member_t2: each member's versions over time (Type 2)</text><text class="t-b" x="20" y="230">M-101 Fatima</text><rect class="n" x="160" y="214" width="360" height="24" rx="6"/><text class="t-s" x="340" y="230" text-anchor="middle">sk 1 · SILVER · Pune</text><rect class="n-fde" x="520" y="214" width="168" height="24" rx="6"/><text class="t-s" x="604" y="230" text-anchor="middle">sk 5 · GOLD · Pune</text><text class="t-s" x="160" y="444" text-anchor="middle">1 Sep</text><text class="t-s" x="388" y="444" text-anchor="middle">20 Sep</text><text class="t-s" x="520" y="444" text-anchor="middle">1 Oct</text><text class="t-s" x="688" y="444" text-anchor="middle">15 Oct →</text><path class="ln" d="M 160 426 L 688 426"/></g><g data-s="5"><text class="t-b" x="20" y="284">M-102 Ali</text><rect class="n" x="160" y="268" width="228" height="24" rx="6"/><text class="t-s" x="274" y="284" text-anchor="middle">sk 2 · GOLD · Pune</text><rect class="n" x="388" y="268" width="300" height="24" rx="6"/><text class="t-s" x="538" y="284" text-anchor="middle">sk 4 · GOLD · Mumbai</text><text class="t-b" x="20" y="338">M-103 Ishita</text><rect class="n" x="160" y="322" width="528" height="24" rx="6"/><text class="t-s" x="424" y="338" text-anchor="middle">sk 3 · SILVER · Delhi (unchanged)</text><text class="t-b" x="20" y="392">M-104 Kabir</text><rect class="n-ok" x="520" y="376" width="168" height="24" rx="6"/><text class="t-s" x="604" y="392" text-anchor="middle">sk 6 · SILVER · Pune</text></g><g data-s="6"><text class="t-n" x="215" y="252">₹1,200 (5 Sep)</text><text class="t-n" x="455" y="252">₹1,200</text><text class="t-n" x="635" y="252">₹1,800</text><text class="t-n" x="275" y="306">₹1,800</text><text class="t-n" x="608" y="306" text-anchor="end">₹1,800 (12 Oct)</text><text class="t-n" x="323" y="360">₹900</text><text class="t-n" x="551" y="360">₹900</text><text class="t-n" x="575" y="414">₹900</text></g><g data-s="7"><rect class="n-ai" x="466" y="8" width="238" height="168" rx="10"/><text class="t-b" x="478" y="28">September revenue by tier (₹)</text><text class="t-s" x="478" y="52">Type 1: latest tier only</text><text class="t-m" x="478" y="72">GOLD 4200 · SILVER 900</text><text class="t-s" x="478" y="100">Type 2: tier at the time</text><text class="t-m" x="478" y="120">GOLD 1800 · SILVER 3300</text><text class="t-s" x="478" y="148">Fatima's ₹2,400 was spent</text><text class="t-s" x="478" y="164">as SILVER, not GOLD</text></g></svg>`, steps: ["The real helpdesk export has 517 rows and 517 different ticket ids, but only 500 different (sender, message) pairs: 17 fans sent the same message twice. The second copy always took under a minute, e.g. 10.3 then 0.9 minutes.", "Which copy survives changes the numbers. Raw: median 7.8, mean 8.7 minutes. Keeping the first copy (ROW_NUMBER per sender and body, keep rn = 1): 500 rows, median 8.0, mean 8.98, matching the Stage 1 baseline. Keeping the last copy makes agents look faster: 7.8 and 8.62.", "Then prevent it: a unique index on (sender, body) and loading with ON CONFLICT DO NOTHING. Reloading all 517 raw rows left the table at 500.", "The second problem is change over time. In a Type 2 dimension each version of a member is its own row with a validity range. Fatima was SILVER (sk 1) until 1 October, then GOLD (sk 5).", "Ali moved from Pune to Mumbai on 20 September (sk 2 closed, sk 4 opened); Ishita never changed (sk 3); Kabir joined on 1 October (sk 6).", "Each purchase joins to the version valid on its date (an as-of join on half-open ranges). Fatima's two September purchases, ₹1,200 each, sit on her SILVER version; Ali's 12 October purchase sits on Mumbai.", "So September revenue by tier differs: a Type 1 table that keeps only the latest tier says GOLD 4200, SILVER 900; the Type 2 table says GOLD 1800, SILVER 3300, because Fatima's ₹2,400 was spent as a SILVER member."], cap: "Real runs from l3_dedup.py and l3_scd.py: pick the duplicate key and the survivor on purpose, then keep every version with dates so each purchase is reported with the attributes it had that day." },
      code: [{ t: "l3_dedup.py: deduplicating the real helpdesk export", lang: "Python", src: String.raw`"""Lesson 3 and Q14: find and remove duplicates in the real Riverside FC helpdesk export (Stage 1), in SQLite."""
import csv
import json
import sqlite3
import statistics
import sys

rows = list(csv.DictReader(open(sys.argv[1])))
db = sqlite3.connect(":memory:")
db.execute("""CREATE TABLE tickets_raw (ticket_id TEXT, received_at TEXT, channel TEXT, sender TEXT,
              subject TEXT, body TEXT, agent TEXT, handle_time_min REAL)""")
db.executemany("INSERT INTO tickets_raw VALUES (?,?,?,?,?,?,?,?)",
               [(r["ticket_id"], r["received_at"], r["channel"], r["from"], r["subject"], r["body"], r["agent"],
                 float(r["handle_time_min"])) for r in rows])
Q = {}


def run(name, sql, show=True):
    cur = db.execute(sql)
    if cur.description is None:
        Q[name] = {"sql": sql.strip(), "cols": ["rows changed"], "rows": [(cur.rowcount,)]}
        return cur.rowcount
    cols = [c[0] for c in cur.description]; out = cur.fetchall()
    Q[name] = {"sql": sql.strip(), "cols": cols, "rows": out}
    return out


run("count", """
SELECT COUNT(*) AS rows,
       COUNT(DISTINCT ticket_id) AS distinct_ticket_ids,
       (SELECT COUNT(*) FROM (SELECT DISTINCT sender, body FROM tickets_raw)) AS distinct_sender_body
FROM tickets_raw;""")
run("groups", """
SELECT sender, substr(body, 1, 30) AS body_start, COUNT(*) AS copies,
       GROUP_CONCAT(ticket_id, ', ') AS ticket_ids,
       GROUP_CONCAT(handle_time_min, ', ') AS handle_times
FROM tickets_raw
GROUP BY sender, body
HAVING COUNT(*) > 1
ORDER BY MIN(ticket_id)
LIMIT 4;""")
run("n_groups", "SELECT COUNT(*) AS duplicate_groups, SUM(c - 1) AS extra_rows FROM (SELECT COUNT(*) AS c FROM tickets_raw GROUP BY sender, body HAVING c > 1);")
run("formats", """
SELECT CASE WHEN received_at LIKE '____-__-__T__:__:__Z' THEN 'ISO, UTC'
            WHEN received_at LIKE '__/__/____ __:__'     THEN 'DD/MM/YYYY, India time'
            ELSE 'other' END AS format,
       COUNT(*) AS rows, MIN(received_at) AS example
FROM tickets_raw GROUP BY format;""")
KEEP = """
CREATE TABLE tickets AS
WITH ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY sender, body ORDER BY ticket_id) AS rn
  FROM tickets_raw
)
SELECT ticket_id, received_at, channel, sender, subject, body, agent, handle_time_min
FROM ranked WHERE rn = 1;"""
run("keep_first", KEEP)
run("after", "SELECT COUNT(*) AS rows FROM tickets;")
# what if we had kept the LAST copy instead?
last = db.execute("""WITH r AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY sender, body ORDER BY ticket_id DESC) AS rn FROM tickets_raw)
                     SELECT handle_time_min FROM r WHERE rn = 1""").fetchall()
first = db.execute("SELECT handle_time_min FROM tickets").fetchall()
raw = db.execute("SELECT handle_time_min FROM tickets_raw").fetchall()
med = lambda xs: statistics.median(x for (x,) in xs if x <= 60)        # Stage 1 excludes idle tabs over 60 min
mean = lambda xs: statistics.mean(x for (x,) in xs if x <= 60)
Q["which_copy"] = {"cols": ["kept", "rows", "median handle min", "mean handle min"], "rows": [
    ("no dedup (raw)", len(raw), round(med(raw), 2), round(mean(raw), 2)),
    ("first copy (lowest ticket_id)", len(first), round(med(first), 2), round(mean(first), 2)),
    ("last copy (highest ticket_id)", len(last), round(med(last), 2), round(mean(last), 2))]}
# in-place delete, the other classic answer
db.execute("CREATE TABLE t2 AS SELECT * FROM tickets_raw")
run("delete_rowid", """
DELETE FROM t2
WHERE rowid NOT IN (SELECT MIN(rowid) FROM t2 GROUP BY sender, body);""")
run("after_delete", "SELECT COUNT(*) AS rows FROM t2;")
# prevention: a unique key, then reloading the same file changes nothing
run("unique", "CREATE UNIQUE INDEX ux_sender_body ON tickets (sender, body);")
before = db.execute("SELECT COUNT(*) FROM tickets").fetchone()[0]
run("reload", """
INSERT INTO tickets SELECT ticket_id, received_at, channel, sender, subject, body, agent, handle_time_min
FROM tickets_raw WHERE true
ON CONFLICT (sender, body) DO NOTHING;""")
after = db.execute("SELECT COUNT(*) FROM tickets").fetchone()[0]
Q["reload_counts"] = {"cols": ["rows before reload", "rows after reload of all 517"], "rows": [(before, after)]}
# normalised near-duplicates (case, spacing)
run("near", """
SELECT COUNT(*) AS groups_after_normalising FROM
  (SELECT DISTINCT lower(trim(sender)), lower(replace(replace(body, char(10), ' '), '  ', ' ')) FROM tickets);""")

assert Q["after"]["rows"][0][0] == 500 and Q["after_delete"]["rows"][0][0] == 500 and after == before == 500
assert db.execute("SELECT COUNT(*) FROM t2 a JOIN tickets b USING (ticket_id)").fetchone()[0] == 500   # same rows kept
print("tests passed: 517 -> 500 both ways, same 500 ticket ids, reload adds 0")
json.dump(Q, open(sys.argv[2], "w"), indent=1, default=str)
for k, v in Q.items():
    print("==", k, v["cols"]); [print("  ", r) for r in v["rows"]]` }, { t: "l3_scd.py: SCD Types 1, 2 and 3 with loads, as-of joins and checks", lang: "Python", src: String.raw`"""Lesson 3 and Q13: Slowly Changing Dimensions, types 1, 2 and 3, on Riverside FC members (illustrative data)."""
import json
import sqlite3
import sys

db = sqlite3.connect(":memory:")
Q = {}


def run(name, sql, params=()):
    cur = db.execute(sql, params)
    if cur.description is None:
        return cur.rowcount
    Q[name] = {"sql": sql.strip(), "cols": [c[0] for c in cur.description], "rows": cur.fetchall()}
    return Q[name]["rows"]


# Daily snapshots from the membership system: what each member looks like on that date
SNAPSHOTS = {
    "2026-09-01": [("M-101", "Fatima Hughes", "Pune", "SILVER"), ("M-102", "Ali Joshi", "Pune", "GOLD"),
                   ("M-103", "Ishita Joshi", "Delhi", "SILVER")],
    "2026-09-20": [("M-101", "Fatima Hughes", "Pune", "SILVER"), ("M-102", "Ali Joshi", "Mumbai", "GOLD"),   # Ali moved
                   ("M-103", "Ishita Joshi", "Delhi", "SILVER")],
    "2026-10-01": [("M-101", "Fatima Hughes", "Pune", "GOLD"), ("M-102", "Ali Joshi", "Mumbai", "GOLD"),     # Fatima upgraded
                   ("M-103", "Ishita Joshi", "Delhi", "SILVER"), ("M-104", "Kabir Rao", "Pune", "SILVER")],  # new member
}
db.executescript("""
CREATE TABLE stage_member (member_id TEXT PRIMARY KEY, name TEXT, city TEXT, tier TEXT);
-- Type 1: one row per member, overwritten in place
CREATE TABLE dim_member_t1 (member_id TEXT PRIMARY KEY, name TEXT, city TEXT, tier TEXT);
-- Type 2: one row per version, with a validity range [valid_from, valid_to)
CREATE TABLE dim_member_t2 (
  member_sk  INTEGER PRIMARY KEY,           -- surrogate key: one per version
  member_id  TEXT NOT NULL,                 -- business key from the source system
  name TEXT, city TEXT, tier TEXT,
  valid_from TEXT NOT NULL,
  valid_to   TEXT NOT NULL DEFAULT '9999-12-31',
  is_current INTEGER NOT NULL DEFAULT 1
);
CREATE UNIQUE INDEX one_current ON dim_member_t2 (member_id) WHERE is_current = 1;
-- Type 3: current value plus one previous value, in columns
CREATE TABLE dim_member_t3 (member_id TEXT PRIMARY KEY, name TEXT, city TEXT, tier TEXT,
                            prev_tier TEXT, tier_changed_on TEXT);
""")

T1 = """
INSERT INTO dim_member_t1 (member_id, name, city, tier)
SELECT member_id, name, city, tier FROM stage_member WHERE true
ON CONFLICT (member_id) DO UPDATE SET name = excluded.name, city = excluded.city, tier = excluded.tier;"""
T2_CLOSE = """
UPDATE dim_member_t2
SET valid_to = :load_date, is_current = 0
WHERE is_current = 1
  AND EXISTS (SELECT 1 FROM stage_member s
              WHERE s.member_id = dim_member_t2.member_id
                AND (s.name, s.city, s.tier) IS NOT (dim_member_t2.name, dim_member_t2.city, dim_member_t2.tier));"""
T2_INSERT = """
INSERT INTO dim_member_t2 (member_id, name, city, tier, valid_from)
SELECT s.member_id, s.name, s.city, s.tier, :load_date
FROM stage_member s
LEFT JOIN dim_member_t2 d ON d.member_id = s.member_id AND d.is_current = 1
WHERE d.member_id IS NULL;     -- new members, plus members whose current row was just closed"""
T3 = """
INSERT INTO dim_member_t3 (member_id, name, city, tier)
SELECT member_id, name, city, tier FROM stage_member WHERE true
ON CONFLICT (member_id) DO UPDATE SET
  prev_tier       = CASE WHEN excluded.tier IS NOT tier THEN tier ELSE prev_tier END,
  tier_changed_on = CASE WHEN excluded.tier IS NOT tier THEN :load_date ELSE tier_changed_on END,
  name = excluded.name, city = excluded.city, tier = excluded.tier;"""


def load(date):
    db.execute("DELETE FROM stage_member")
    db.executemany("INSERT INTO stage_member VALUES (?,?,?,?)", SNAPSHOTS[date])
    db.execute(T1)
    closed = db.execute(T2_CLOSE, {"load_date": date}).rowcount
    inserted = db.execute(T2_INSERT, {"load_date": date}).rowcount
    db.execute(T3, {"load_date": date})
    return closed, inserted


Q["t2_close_sql"], Q["t2_insert_sql"], Q["t1_sql"], Q["t3_sql"] = ({"sql": x.strip()} for x in (T2_CLOSE, T2_INSERT, T1, T3))
log = []
for d in SNAPSHOTS:
    log.append((d, *load(d)))
log.append(("2026-10-01 (same file again)", *load("2026-10-01")))      # idempotency check
Q["loads"] = {"cols": ["load", "type 2 rows closed", "type 2 rows inserted"], "rows": log}
run("t1", "SELECT * FROM dim_member_t1 ORDER BY member_id;")
run("t2", "SELECT * FROM dim_member_t2 ORDER BY member_id, valid_from;")
run("t3", "SELECT * FROM dim_member_t3 ORDER BY member_id;")

# Facts: ticket purchases (illustrative)
db.executescript("""
CREATE TABLE fact_purchase (purchase_id INTEGER PRIMARY KEY, member_id TEXT, purchased_on TEXT, amount_inr INTEGER);
INSERT INTO fact_purchase (member_id, purchased_on, amount_inr) VALUES
 ('M-101','2026-09-05',1200), ('M-101','2026-09-25',1200), ('M-101','2026-10-10',1800),
 ('M-102','2026-09-10',1800), ('M-102','2026-10-12',1800),
 ('M-103','2026-09-14', 900), ('M-103','2026-10-03', 900),
 ('M-104','2026-10-05', 900);
""")
run("rev_t1", """
SELECT d.tier, SUM(f.amount_inr) AS september_revenue_inr
FROM fact_purchase f JOIN dim_member_t1 d USING (member_id)
WHERE f.purchased_on BETWEEN '2026-09-01' AND '2026-09-30'
GROUP BY d.tier ORDER BY d.tier;""")
run("rev_t2", """
SELECT d.tier, SUM(f.amount_inr) AS september_revenue_inr
FROM fact_purchase f
JOIN dim_member_t2 d
  ON d.member_id = f.member_id
 AND f.purchased_on >= d.valid_from AND f.purchased_on < d.valid_to    -- the version valid on that day
WHERE f.purchased_on BETWEEN '2026-09-01' AND '2026-09-30'
GROUP BY d.tier ORDER BY d.tier;""")
run("asof_city", """
SELECT f.purchase_id, f.member_id, f.purchased_on, d.city AS city_then, d.member_sk
FROM fact_purchase f
JOIN dim_member_t2 d
  ON d.member_id = f.member_id AND f.purchased_on >= d.valid_from AND f.purchased_on < d.valid_to
WHERE f.member_id = 'M-102' ORDER BY f.purchased_on;""")
run("orphans", """
SELECT COUNT(*) AS purchases_with_no_matching_version
FROM fact_purchase f
LEFT JOIN dim_member_t2 d
  ON d.member_id = f.member_id AND f.purchased_on >= d.valid_from AND f.purchased_on < d.valid_to
WHERE d.member_sk IS NULL;""")
run("overlaps", """
SELECT COUNT(*) AS overlapping_versions
FROM dim_member_t2 a JOIN dim_member_t2 b
  ON a.member_id = b.member_id AND a.member_sk < b.member_sk
 AND a.valid_from < b.valid_to AND b.valid_from < a.valid_to;""")

# tests
t2 = Q["t2"]["rows"]
assert len(t2) == 6 and sum(r[7] for r in t2) == 4                    # 6 versions, 4 current
assert Q["loads"]["rows"][-1][1:] == (0, 0)                           # reloading the same snapshot changes nothing
assert Q["orphans"]["rows"][0][0] == 0 and Q["overlaps"]["rows"][0][0] == 0
assert dict(Q["rev_t2"]["rows"]) == {"GOLD": 1800, "SILVER": 1200 + 1200 + 900}
assert dict(Q["rev_t1"]["rows"]) == {"GOLD": 1200 + 1200 + 1800, "SILVER": 900}
print("tests passed: 6 versions / 4 current, reload is a no-op, no gaps or overlaps, revenue checks")
json.dump(Q, open(sys.argv[1], "w"), indent=1)
for k, v in Q.items():
    if "rows" in v:
        print("==", k, v["cols"]); [print("  ", r) for r in v["rows"]]` }],
      prod: `<p>At work you rarely write these statements by hand every time. dbt, a widely used tool for building warehouse tables from SQL, has <b>snapshots</b>, which implement Type 2 with <code>dbt_valid_from</code> and <code>dbt_valid_to</code> columns. Warehouses such as BigQuery, Snowflake and Databricks offer <code>MERGE</code>, which does the close-and-insert in one statement. The design decisions stay yours: the business key, which columns are tracked, half-open ranges, and idempotent reruns.</p>
<p>The same two problems show up in AI systems:</p>
<ul>
<li><b>RAG freshness is a Type 2 problem.</b> In AI Module 4, lesson 2, the superseded 2024 refund policy (7 working days) outranked the current one (14 days), and the model answered "7". Keeping document versions with a status or validity range and filtering on it fixed the answer (Module 4, lesson 11).</li>
<li><b>Duplicates bias evals and training sets.</b> A question that appears twice in a golden set counts twice; the same chunk ingested twice fills the top-k with copies.</li>
<li><b>Duplicates in event streams</b> are prevented with idempotency keys at write time, not cleaned later (AI Module 6, lesson 7).</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "First I define the business key, because ids are often unique per row even for duplicates. I measure the duplicate groups, pick the survivor deliberately, for example the earliest record, keep it with ROW_NUMBER, and add a unique constraint so reloads can't reintroduce them. For changing attributes I use SCD Type 2 where history matters: close the current row and insert a new version with half-open validity ranges, join facts as of their date, and make the load idempotent."</div>
<p><b>Next:</b> the 41 questions, in the order candidates reported them. Each answer starts with what to say first, then the evidence.</p>`,
      quiz: [
        { q: "Each duplicate ticket in the export has its own ticket_id. What does SELECT COUNT(DISTINCT ticket_id) tell you about duplicates?", o: ["The number of duplicates", "Nothing: ticket_id is unique per row, so 517 ids hide 17 duplicate conversations", "The number of fans", "The number of agents"], a: 1, why: "Duplicates are defined by the business meaning (same sender, same message), not by a system-generated id. Grouping by the real key found 500 conversations." },
        { q: "A Type 2 row is valid [2026-09-01, 2026-09-20) and the next [2026-09-20, 9999-12-31). A purchase on 2026-09-20 joins to how many rows?", o: ["Zero", "One, the new version", "Two", "It depends on the time of day"], a: 1, why: "Half-open ranges include the start and exclude the end, so each day belongs to exactly one version. Inclusive ends on both sides would match two rows and double-count revenue." },
        { q: "Your Type 2 load ran twice because the scheduler retried. What should the second run do?", o: ["Insert a duplicate version for every member", "Close all current rows", "Nothing: no attribute changed since the first run, so 0 rows closed and 0 inserted", "Delete the table"], a: 2, why: "Idempotency: the close step only touches rows whose attributes differ from staging, and the insert only adds members without a current row. Our real rerun closed 0 and inserted 0." }
      ]
    }
  ],
  questions: [
    {
      q: "What is Retrieval-Augmented Generation (RAG), and how does it improve LLM responses?", l: "core", src: "KPMG · Gen AI Engineer (0–2 YOE) · Round 1",
      a: `<h4>Short answer</h4>
<p>RAG means searching your own documents for the passages relevant to a question and pasting them into the prompt, so the model answers from them instead of from memory. It helps because the model never saw your private or recent data; with the right passage in front of it, it can answer, quote and cite. It does not fix bad retrieval: if the search returns the wrong passage, the answer is confidently wrong.</p>
<h4>Full answer</h4>
<p><b>Show the problem first.</b> In AI Module 4, lesson 1, Qwen2.5-0.5B was asked three Riverside FC questions. Without documents it apologised or gave generic advice. With the right document pasted in, all three answers contained the correct fact: 14 days, A4, £640.</p>
<p><b>The pipeline</b> (built end to end in Module 4, lesson 2):</p>
<ol>
<li><b>Index once:</b> split documents into chunks, turn each into an embedding (a vector of numbers that captures meaning; MiniLM gives 384 numbers) and store them.</li>
<li><b>Retrieve per question:</b> embed the question, find the most similar chunks (cosine similarity), keep the top k.</li>
<li><b>Generate:</b> put those chunks in the prompt with instructions to answer only from them and to say "I don't know" otherwise.</li>
</ol>
<p><b>Why it improves answers:</b> fresher and private knowledge without retraining; answers you can check against a source; and a smaller prompt than pasting every document.</p>
<p><b>Where it fails, with evidence:</b> in the same lesson, the question about refund times retrieved the superseded 2024 policy (cosine 0.890) above the current one (0.884), and Qwen answered "7" instead of 14 days. A metadata filter on document status fixed it (Module 4, lesson 11). Debugging always starts with "was the right chunk retrieved?" (Module 4, lesson 15).</p>
<h4>Trade-offs</h4>
<ul><li>RAG vs fine-tuning: RAG adds knowledge and is updated by re-indexing; fine-tuning changes behaviour and style (AI Module 9, lesson 1).</li>
<li>More chunks raise the chance the answer is included but cost tokens and can distract the model.</li>
<li>Every stage you add (hybrid search, reranking, query rewriting) adds latency and something to evaluate.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Saying RAG "eliminates hallucination". It reduces it when retrieval is right; you still need grounding instructions and abstention (Module 4, lesson 12).</li>
<li>Never measuring retrieval separately from the final answer.</li>
<li>Ignoring versions and permissions: stale or staff-only documents leak into answers.</li></ul>`,
      follow: ["What if the answer spans two documents? → Retrieve more candidates, rerank, and make sure chunking keeps each fact whole; for multi-step questions, agentic retrieval (Module 4, lesson 16).", "How do you know retrieval is good? → A golden set with the correct chunk per question and recall@k (AI Module 5, lesson 4).", "When would you not use RAG? → When the knowledge fits in the prompt, or the task is about behaviour or format rather than facts."]
    },
    {
      q: "Explain the GenAI project you are currently working on.", l: "behavioral", src: "KPMG · Gen AI Engineer (0–2 YOE) · Round 1",
      a: `<h4>Short answer</h4>
<p>Give a two-minute story: the user and their problem, the measured baseline, what you built and the one or two decisions you made with evidence, the measured result, and what went wrong. Interviewers then pick one part and go deep, so every number must be one you can explain. The template below uses the course's Riverside FC case study (Stage 1, lesson 10). It is a template: replace every fact with your own project's.</p>
<h4>Full answer</h4>
<p><b>Template, filled with the case study (illustrative, adapt it):</b></p>
<ul>
<li><b>User and problem (15 s):</b> "Four support agents answer a football club's refund inbox. After a postponed match they got 500 conversations in two weeks, and fans waited a median 16.9 hours for a first reply."</li>
<li><b>Baseline (15 s):</b> "I measured it from the helpdesk export: a median 8.1 hands-on minutes per refund email, 81% of it spent finding the booking, checking status and policy, and writing the reply."</li>
<li><b>What I built (30 s):</b> "A helpdesk sidebar that finds the booking, shows refund status and the policy verdict, and pre-fills the saved reply. An agent approves everything."</li>
<li><b>Key decision (30 s):</b> "I compared three ways to read the email on 500 labelled emails. Rules read intent right 90% of the time; a small local model scored 52 of 100 and invented booking numbers; a hosted model needed a data-protection review longer than the pilot. So v1 used rules, behind an interface a model can replace later."</li>
<li><b>Result (20 s):</b> "Median hands-on time fell from 8.1 to 3.2 minutes, 95% interval for the drop 4.4 to 5.4. Error rate unchanged within noise. We missed the waiting-time target, because capacity was the limit."</li>
<li><b>What went wrong (10 s):</b> "Old booking numbers in emails were trusted four times; we fixed the rule."</li>
</ul>
<p>If your project is a RAG assistant, the same slots become: users and questions, the golden set and baseline score, the pipeline, one retrieval decision you measured (for example hybrid search over dense for product codes, Module 4, lesson 8), the eval result and one failure you debugged. Stage 4, lesson 6 turns this into a full presentation.</p>
<h4>Trade-offs</h4>
<ul><li>Depth vs breadth: name the whole system in one sentence, then spend the time on one decision with evidence.</li>
<li>Honesty vs polish: a missed target, stated plainly, is more credible than a perfect story.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Listing technologies ("LangChain, Pinecone, GPT-4") instead of the problem and the decisions.</li>
<li>"We" for everything. Say "I" for your own actions; interviewers ask.</li>
<li>Numbers you cannot defend: "accuracy 95%" with no test set behind it.</li></ul>`,
      follow: ["How did you measure that? → Name the data, sample size, cleaning rules and interval, as in the case study.", "What would you do differently? → One concrete change, for example measuring the wait-time assumption before setting the target.", "Why not use an LLM for everything? → Show the measured comparison and the cost of a wrong action."]
    },
    {
      q: "How would you process PDFs containing both text and images in a RAG pipeline?", l: "core", src: "KPMG · Gen AI Engineer (0–2 YOE) · Round 1",
      a: `<h4>Short answer</h4>
<p>Split the problem by content type. Extract the text layer and clean it (headers, footers, broken lines, tables); detect pages or regions that are images or scans and either run OCR (optical character recognition) on them or ask a vision-capable model to describe charts and photos as text; then chunk and embed everything with metadata (file, page, type) so answers can cite the page. Check extraction on 20 real files before building anything on top.</p>
<h4>Full answer</h4>
<p><b>Text layer.</b> AI Module 4, lesson 3 ran pypdf, a standard Python PDF library, on a two-page season-ticket PDF. Four things broke: the running header ("CONFIDENTIAL DRAFT", "Page 1") became content, the price table lost its columns, lines were hard-wrapped mid-sentence, and the page break separated a rule from the products it applied to. Fixes: strip repeated headers and footers, re-join wrapped lines, turn each table row into a sentence that repeats the column names, and chunk by section rather than by page.</p>
<p><b>Images and scans.</b> A scanned page has no text layer: the extractor returns almost nothing. Flag pages with very few characters and send them to OCR. For charts, diagrams and photos, OCR reads only the labels; a multimodal model (one that accepts images) can write a text description of what the image shows (the chart type, axes, values and labels), which you then embed like any other chunk. Store the image reference next to the description so the answer can show it.</p>
<p><b>Cost.</b> Images are billed by size, not content: AI Module 2, lesson 10 worked out that a 1280×720 image is about 1,176 tokens with 28×28-pixel patches. Describing every image on every page is expensive; describe only images that carry information (charts, tables as images), and cache the result per file hash.</p>
<p><b>Metadata.</b> For every chunk: source file, page, content type (text, table, image description), date and audience. Citations and permission filters (Module 4, lesson 11) depend on it.</p>
<h4>Trade-offs</h4>
<ul><li>Plain extractor: milliseconds per page and free, fine for single-column text. Layout-aware or vision parsers: slower, sometimes paid, needed for invoices, financial reports and scans.</li>
<li>Image descriptions at index time (cheap at query time) vs sending the page image to a multimodal model at query time (more faithful, much more expensive per question).</li></ul>
<h4>Common mistakes</h4>
<ul><li>Assuming the extracted text is correct without reading it.</li>
<li>Embedding headers and footers into every chunk.</li>
<li>Losing table structure, so "£640" is no longer attached to "ST-2026-GOLD".</li></ul>`,
      follow: ["How do you test extraction quality? → Pick 20 representative files, extract, and read the output side by side with the PDF; count broken tables and empty pages.", "What about multimodal embeddings? → They embed images and text in one space; useful for image search, but answers still need text the model can quote."]
    },
    {
      q: "What techniques do you use for prompt engineering?", l: "core", src: "KPMG · Gen AI Engineer (0–2 YOE) · Round 1",
      a: `<h4>Short answer</h4>
<p>I make the prompt specific (task, audience, rules, the data, the output format), add one or two examples when the format matters, ask for structured output when code reads the answer, and move anything that must be reliable out of the prompt into code. Then I test each change on a fixed set of questions, because a prompt that looks better can score worse.</p>
<h4>Full answer</h4>
<p><b>Be specific.</b> AI Module 2, lesson 2 gave Qwen2.5-0.5B the same match data three ways. "Write about this match" produced an essay cut off at the 90-token limit, with an invented corner kick. A clear prompt (task, audience, rules, data) gave a one-sentence notification in 38 tokens. Adding two examples made it shorter still (23 tokens), though the small model still invented a "hat-trick".</p>
<p><b>Examples, used carefully.</b> Examples teach format and tone faster than rules. They can also be copied too literally.</p>
<p><b>Structured output.</b> When code consumes the answer, ask for JSON with a schema and validate it (Module 2, lesson 5).</p>
<p><b>Let code do what code does well.</b> In AI Module 4, lesson 12, four prompt designs were run on the same 15 questions with the same retrieved chunks. Asking the model to cite inline gave 9/15 correct answers and 2/15 correct citations. Adding an example made it worse (5/15). Asking only for the answer and adding the citation in code gave 13/15 and 12/15.</p>
<p><b>System prompts and roles</b> for rules that apply to every turn (Module 2, lesson 3); <b>context engineering</b> for what goes in the window (Module 2, lesson 8).</p>
<p><b>Measure every change.</b> In AI Module 5, lesson 7, a one-line "simplification" of the prompt dropped the score from 24/30 to 19/30 and the CI eval gate failed the change.</p>
<h4>Trade-offs</h4>
<ul><li>Longer prompts with examples cost tokens on every request; prompt caching reduces that (Module 2, lesson 9).</li>
<li>Prompt fixes are fast but fragile across model versions; re-run the eval set on every model upgrade.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Judging a prompt on three hand-picked examples.</li>
<li>Asking the model to do bookkeeping (citations, counting, ids) that code can do exactly.</li>
<li>Stacking rules until they contradict each other.</li></ul>`,
      follow: ["Chain-of-thought? → Asking for reasoning before the answer helps multi-step problems; reasoning models do it internally (AI Module 3, lesson 10). Hide it from users if it may contain unchecked claims.", "How do you defend a prompt against injection? → You cannot fully; limit what the model can do and treat retrieved text as data (AI Module 8, lessons 2 and 4)."]
    },
    {
      q: "What is an imbalanced dataset, and how would you handle it?", l: "ml basics", src: "KPMG · Gen AI Engineer (0–2 YOE) · Round 1",
      a: `<h4>Short answer</h4>
<p>A dataset is imbalanced when one class is much rarer than the others, such as fraud, refusals or safety violations. Accuracy then mostly measures the common class, so a model that never predicts the rare class can still score 90% or 99%. Handle it by choosing metrics that focus on the rare class (precision, recall, F1, precision-recall curves), then by fixing the model: class weights, resampling, more rare examples, and a tuned decision threshold.</p>
<h4>Full answer</h4>
<p><b>The evidence.</b> In AI Module 5, lesson 3, only 3 of 30 questions were unanswerable. A bot that never says "I don't know" gets 27 of 30 decisions right: 90% accuracy with recall 0, inventing an answer every time it should refuse. The lesson's simulator shows the same at 1% fraud: always predicting "not fraud" is 99% accurate.</p>
<p><b>Step 1, measure properly.</b> Report per-class precision and recall (next question), the confusion matrix, and a precision-recall curve rather than accuracy. Use a stratified split so the test set keeps the rare class.</p>
<p><b>Step 2, change the training signal.</b></p>
<ul><li><b>Class weights:</b> make mistakes on the rare class cost more in the loss (for example <code>class_weight="balanced"</code> in scikit-learn).</li>
<li><b>Resampling:</b> oversample the rare class or undersample the common one, only on the training split. SMOTE (Synthetic Minority Over-sampling Technique) creates synthetic rare examples by interpolating between neighbours; it helps some tabular problems and rarely text.</li>
<li><b>Collect or generate more rare examples:</b> for LLM evals, write more cases of the failure you care about (Module 5, lesson 2 added 15 targeted questions).</li></ul>
<p><b>Step 3, choose the threshold.</b> A classifier outputs a score; the cut-off decides the precision-recall balance. Pick it from the cost of each error type, on validation data.</p>
<h4>Trade-offs</h4>
<ul><li>Raising recall on the rare class lowers precision: more false alarms for reviewers.</li>
<li>Resampling changes predicted probabilities, so recalibrate if you use them as probabilities.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Reporting accuracy alone.</li>
<li>Resampling before the train/test split, which leaks copies of test examples into training.</li>
<li>Using ROC-AUC on extreme imbalance, where it looks good while precision is poor; precision-recall AUC is more informative.</li></ul>`,
      follow: ["Which metric for fraud? → Recall at a fixed precision (or the reverse), set by how many alerts reviewers can handle.", "What is the accuracy paradox? → High accuracy from always predicting the majority class; shown with real counts in AI Module 5, lesson 3."]
    },
    {
      q: "Explain precision, recall, and F1-score.", l: "ml basics", src: "KPMG · Gen AI Engineer (0–2 YOE) · Round 1",
      a: `<h4>Short answer</h4>
<p>Pick a positive class. Precision is the share of positive predictions that were right: TP / (TP + FP). Recall is the share of real positives that were found: TP / (TP + FN). F1 is their harmonic mean, 2PR / (P + R), which is high only when both are high. Precision answers "when it fires, can I trust it?"; recall answers "how many did it miss?".</p>
<h4>Full answer</h4>
<p><b>Terms.</b> TP (true positive): positive and predicted positive. FP (false positive): predicted positive but actually negative. FN (false negative): a positive the model missed. TN (true negative): correctly predicted negative.</p>
<p><b>Real counts</b> from AI Module 5, lesson 3: a RAG bot's "I don't know" decision on 30 questions, with "says I don't know" as the positive class.</p>
<div class="tbl"><table><thead><tr><th>System</th><th>TP</th><th>FP</th><th>FN</th><th>TN</th><th>Precision</th><th>Recall</th><th>F1</th><th>Accuracy</th></tr></thead><tbody>
<tr><td>prompt v1</td><td>2</td><td>2</td><td>1</td><td>25</td><td>0.50</td><td>0.67</td><td>0.57</td><td>90%</td></tr>
<tr><td>prompt v4</td><td>2</td><td>0</td><td>1</td><td>27</td><td>1.00</td><td>0.67</td><td>0.80</td><td>97%</td></tr>
<tr><td>never refuses</td><td>0</td><td>0</td><td>3</td><td>27</td><td>–</td><td>0.00</td><td>0.00</td><td>90%</td></tr></tbody></table></div>
<p>v1 refused two answerable questions, so its precision is 2/4 = 0.50. Both versions missed one unanswerable question, so recall is 2/3 = 0.67 for each. F1 for v4: 2 × 1.00 × 0.67 / 1.67 = 0.80. The bot that never refuses has the same 90% accuracy as v1 and recall 0.</p>
<p><b>Why a harmonic mean?</b> It punishes imbalance: precision 1.0 with recall 0.1 gives F1 = 0.18, while the ordinary average would be 0.55.</p>
<p><b>Multi-class.</b> Compute per class, then average: macro (each class counts equally, which exposes rare-class failures) or micro (each example counts equally, which equals accuracy for single-label problems).</p>
<h4>Trade-offs</h4>
<ul><li>A higher decision threshold usually raises precision and lowers recall. Choose by the cost of each error: missing fraud vs annoying a customer.</li>
<li>F-beta weights recall β times as much as precision when misses are worse (F2 for safety screening).</li></ul>
<h4>Common mistakes</h4>
<ul><li>Not stating which class is positive.</li>
<li>Reporting F1 when the two error costs are very different; report precision and recall separately.</li>
<li>Small-sample confidence: 2 of 3 is 0.67, but the next question could make it 0.5 or 0.75 (AI Module 5, lesson 6).</li></ul>`,
      follow: ["Precision for RAG retrieval? → Context precision: the share of retrieved chunks that are relevant (Q28).", "When is accuracy fine? → Balanced classes and similar error costs."]
    },
    {
      q: "What are AI agents, and how do they differ from traditional LLM applications?", l: "core", src: "KPMG · Gen AI Engineer (0–2 YOE) · Round 1",
      a: `<h4>Short answer</h4>
<p>An agent is an LLM running in a loop: it can call tools, see the results, and decide the next step itself, until it answers or hits a limit. A traditional LLM application makes one call, or a fixed sequence of calls that your code decides. Agents handle open-ended tasks; fixed workflows are cheaper, faster and easier to test, so you use an agent only when the steps cannot be known in advance.</p>
<h4>Full answer</h4>
<p><b>The loop, as it really ran</b> (AI Module 6, lesson 1): Qwen2.5-0.5B had two tools on a fake ticketing backend. For "Who do Hillford Town play next?" it called <code>get_fixture({"team": "Hillford Town"})</code>, our code ran it and returned the fixture, and the second model call answered. That was 2 model calls and 774 input tokens for one question. The loop: send messages and tool definitions, run any tool call the model writes, append the result, repeat; stop when the model answers without a tool call or a step limit is reached.</p>
<p><b>Workflow vs agent, measured</b> (Module 6, lesson 3): three ticket-price questions. A fixed workflow, where code ran each step and the model only read the fan's sentence, answered all three correctly with one model call each (about 82 input tokens). The agent got none right (it invented match ids) and used about 790 input tokens per question.</p>
<p><b>What changes when you add autonomy:</b></p>
<ul><li>Failure modes: loops, wrong tools, runaway cost (Module 6, lesson 5).</li>
<li>Safety: actions with side effects need approvals and idempotency keys (Module 6, lesson 7).</li>
<li>Evaluation: you score the trajectory (tool choices, steps), not just the final text (AI Module 5, lesson 9).</li></ul>
<h4>Trade-offs</h4>
<ul><li>Flexibility vs predictability, cost and latency.</li>
<li>Small models struggle with multi-step tool use; larger models do much better but cost more per step.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Building an agent for a task with fixed steps.</li>
<li>No step limit, no cost limit, no approval for money-moving tools.</li>
<li>Calling any chatbot with retrieval an "agent".</li></ul>`,
      follow: ["What is MCP? → A standard protocol for exposing tools and data to any agent (AI Module 6, lesson 8).", "Multi-agent? → Split only for permissions, tool-list size or parallelism (Module 6, lesson 9)."]
    },
    {
      q: "Write a Python program to print even and odd numbers from a list.", l: "coding", src: "KPMG · Gen AI Engineer (0–2 YOE) · Round 1",
      a: `<h4>Short answer</h4>
<p>Loop over the list once and test <code>n % 2 == 0</code>: even numbers go to one list, everything else to the other. Keep the original order, treat 0 as even, and test odd with <code>!= 0</code>, not <code>== 1</code>, so the code also works for negative numbers in languages like Go. O(n) time, O(n) extra space for the two lists.</p>
<h4>Full answer</h4>
<p>This is a warm-up; the marks are for clean code, edge cases and tests. Clarify first: print or return? Keep duplicates? Negative numbers allowed? Assume return two lists in original order, then print them.</p>
<p>The real output of the code below:</p>
<pre class="snip">input: [3, 0, 2, 5, -4, -3, 8, 1]
even:  [0, 2, -4, 8]
odd:   [3, 5, -3, 1]
Python: -3 % 2 = 1 | -3 % 2 == 1 is True
all tests passed (5 asserts + 1,000 random lists)</pre>
<p>The trap is the last line. Python's <code>%</code> takes the sign of the divisor, so <code>-3 % 2</code> is 1. Go, Java and C take the sign of the dividend. We ran it in Go (1.27):</p>
<pre class="snip">Go: -3 % 2 = -1 | -3 % 2 == 1 is false</pre>
<p>So <code>n % 2 == 1</code> silently classifies −3 as even in Go. <code>n % 2 != 0</code> is correct in every language. Bitwise <code>n &amp; 1</code> also works for integers in Python and Go, but is less readable.</p>
<h4>Trade-offs</h4>
<ul><li>Two list comprehensions are clearest but scan the list twice; the one-pass version scans once. Both are O(n); for a warm-up, clarity wins.</li>
<li>For a NumPy array, use a mask: <code>a[a % 2 == 0]</code> and <code>a[a % 2 != 0]</code>.</li></ul>
<h4>Common mistakes</h4>
<ul><li><code>n % 2 == 1</code> for odd (fails for negatives outside Python).</li>
<li>Forgetting that 0 is even.</li>
<li>Printing inside the function, which makes it untestable.</li></ul>`,
      code: [{ t: "q08_even_odd.py (with tests)", lang: "Python", src: String.raw`"""Print the even and odd numbers from a list (KPMG round 1)."""


def split_even_odd(nums):
    """Return (evens, odds), keeping the original order."""
    evens = [n for n in nums if n % 2 == 0]
    odds = [n for n in nums if n % 2 != 0]   # != 0, not == 1: see the negative-number note
    return evens, odds


def split_even_odd_one_pass(nums):
    """Same result, one pass over the list."""
    evens, odds = [], []
    for n in nums:
        (evens if n % 2 == 0 else odds).append(n)
    return evens, odds


if __name__ == "__main__":
    goals = [3, 0, 2, 5, -4, -3, 8, 1]          # goals per match, plus two negatives for testing
    evens, odds = split_even_odd(goals)
    print("input:", goals)
    print("even: ", evens)
    print("odd:  ", odds)

    # tests
    assert split_even_odd([]) == ([], [])
    assert split_even_odd([7]) == ([], [7])
    assert split_even_odd([0]) == ([0], [])                 # 0 is even
    assert split_even_odd([-3, -2]) == ([-2], [-3])         # negatives
    assert split_even_odd([2, 2, 3, 3]) == ([2, 2], [3, 3]) # duplicates kept
    import random
    rng = random.Random(0)
    for _ in range(1000):
        a = [rng.randint(-50, 50) for _ in range(rng.randint(0, 20))]
        assert split_even_odd(a) == split_even_odd_one_pass(a)
        e, o = split_even_odd(a)
        assert sorted(e + o) == sorted(a) and all(x % 2 == 0 for x in e)
    print("Python: -3 % 2 =", -3 % 2, "| -3 % 2 == 1 is", -3 % 2 == 1)
    print("all tests passed (5 asserts + 1,000 random lists)")` }, { t: "q08_mod.go: the negative-modulo check", lang: "Go", src: String.raw`package main

import "fmt"

func main() {
	n := -3
	fmt.Println("Go: -3 % 2 =", n%2, "| -3 % 2 == 1 is", n%2 == 1)
}` }],
      follow: ["Do it in one line? → <code>evens, odds = [n for n in a if n % 2 == 0], [n for n in a if n % 2]</code>.", "A stream of numbers too big for memory? → Process one at a time and write to two outputs; nothing needs to be stored."]
    },
    {
      q: "Write a Python program to check whether a number is prime.", l: "coding", src: "KPMG · Gen AI Engineer (0–2 YOE) · Round 1",
      a: `<h4>Short answer</h4>
<p>Numbers below 2 are not prime; 2 and 3 are. Otherwise, try divisors only up to √n, because if n = a × b then one of a or b is at most √n. Skipping even numbers and multiples of 3 (testing 6k − 1 and 6k + 1) cuts the work further. That is O(√n) instead of O(n).</p>
<h4>Full answer</h4>
<p>Start with the obvious version, state its cost, then improve it: the naive loop tries every number from 2 to n − 1. The real output of the code below, including timings:</p>
<pre class="snip">-7 False
0 False
1 False
2 True
3 True
4 False
9 False
25 False
29 True
97 True
100 False
all tests passed (sieve check up to 100,000)
is_prime(999,983) = True in 0.012 ms
is_prime(2,147,483,647) = True in 0.581 ms
is_prime_naive(999,983) = True in 26.3 ms</pre>
<p>For 999,983 (the largest prime below a million), the naive loop took 26.3 ms and the √n version 0.012 ms. For 2,147,483,647 (2³¹ − 1, also prime) the √n version needs about 7,700 loop iterations (two divisors each) and took 0.58 ms; the naive version would need two billion.</p>
<p><b>Testing.</b> The <b>Sieve of Eratosthenes</b> (cross out multiples of each prime up to a limit) gives a trusted list of primes; both functions are compared with it for every n up to 100,000 (the naive one up to 3,000, to keep it fast). Edge cases: negatives, 0, 1, 2, squares of primes (25, where the loop condition <code>d * d &lt;= n</code> must include equality).</p>
<h4>Trade-offs</h4>
<ul><li>Many numbers to check up to a limit: build a sieve once, O(N log log N), then each check is O(1).</li>
<li>Very large numbers (64-bit and above): trial division is too slow; use the Miller-Rabin test (a fast probabilistic primality test), which is deterministic for 64-bit integers with a fixed set of bases.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Returning True for 1, or for negative numbers.</li>
<li><code>d * d &lt; n</code> instead of <code>&lt;=</code>, which calls 25 prime.</li>
<li>Looping to n / 2: still O(n).</li>
<li><code>range(2, int(n ** 0.5))</code> without +1, which misses the square root itself; <code>math.isqrt</code> avoids float rounding on large n.</li></ul>`,
      code: [{ t: "q09_prime.py (with sieve check and timings)", lang: "Python", src: String.raw`"""Check whether a number is prime (KPMG round 1)."""
import math
import time


def is_prime_naive(n):
    """Try every divisor from 2 to n-1. Correct, but O(n)."""
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True


def is_prime(n):
    """Trial division up to sqrt(n), skipping multiples of 2 and 3. O(sqrt n)."""
    if n < 2:
        return False
    if n < 4:
        return True            # 2 and 3
    if n % 2 == 0 or n % 3 == 0:
        return False
    d = 5
    while d * d <= n:          # a factor larger than sqrt(n) pairs with one smaller than it
        if n % d == 0 or n % (d + 2) == 0:
            return False
        d += 6                 # every prime > 3 is 6k - 1 or 6k + 1
    return True


def sieve(limit):
    """All primes up to limit, used as the reference in tests."""
    flags = bytearray([1]) * (limit + 1)
    flags[0:2] = b"\x00\x00"
    for i in range(2, math.isqrt(limit) + 1):
        if flags[i]:
            flags[i * i::i] = bytearray(len(flags[i * i::i]))
    return flags


def timed(f, n):
    t = time.perf_counter(); r = f(n); return r, (time.perf_counter() - t) * 1000


if __name__ == "__main__":
    for n in [-7, 0, 1, 2, 3, 4, 9, 25, 29, 97, 100]:
        print(n, is_prime(n))
    # tests: agree with the sieve for every n up to 100,000
    ref = sieve(100_000)
    assert all(is_prime(n) == bool(ref[n]) for n in range(100_001))
    assert all(is_prime_naive(n) == bool(ref[n]) for n in range(3_000))
    assert not is_prime(-7) and not is_prime(1) and is_prime(2)
    print("all tests passed (sieve check up to 100,000)")
    for n in [999_983, 2_147_483_647]:            # largest prime below 10^6; 2^31 - 1 (also prime)
        r, ms = timed(is_prime, n)
        print(f"is_prime({n:,}) = {r} in {ms:.3f} ms")
    r, ms = timed(is_prime_naive, 999_983)
    print(f"is_prime_naive(999,983) = {r} in {ms:.1f} ms")` }],
      follow: ["All primes up to 10⁷? → Sieve of Eratosthenes with a bytearray, about 10 MB.", "Why 6k ± 1? → Every integer is 6k + r with r from 0 to 5; r = 0, 2, 3, 4 are divisible by 2 or 3."]
    },
    {
      q: "What are the different chunking strategies used in RAG, and how would you choose one?", l: "core", src: "KPMG · Round 2",
      a: `<h4>Short answer</h4>
<p>The main strategies are fixed-size (every N characters or tokens, often with overlap), sentence or paragraph packing, structure-aware (cut on the document's own sections and clauses, adding the heading to each chunk), and semantic (cut where the topic changes). I start structure-aware at a few hundred tokens, keep each chunk inside the embedding model's length limit, and choose by measuring retrieval on a set of real questions, not by preference.</p>
<h4>Full answer</h4>
<p><b>Why it matters, measured</b> (AI Module 4, lesson 4): the club's ticketing contract was cut three ways and searched for "How quickly must refunds be paid after a cancelled match?"</p>
<div class="tbl"><table><thead><tr><th>Strategy</th><th>Top chunk (cosine)</th><th>Contains "cancelled" and "14 days"?</th></tr></thead><tbody>
<tr><td>Fixed size, 220 characters</td><td>0.628</td><td>no: the sentence was cut at "refund tick | et holders within 14 days"</td></tr>
<tr><td>Sentence/clause packing</td><td>0.726</td><td>yes</td></tr>
<tr><td>Structure-aware (section + heading)</td><td>0.764</td><td>yes</td></tr></tbody></table></div>
<p><b>The strategies:</b></p>
<ul><li><b>Fixed-size:</b> simple and predictable; cuts sentences, so it needs overlap (repeating the end of one chunk at the start of the next).</li>
<li><b>Sentence / paragraph packing:</b> fill a chunk with whole sentences up to a size limit.</li>
<li><b>Structure-aware (recursive):</b> split on headings, then paragraphs, then sentences, only as far as needed. Best for contracts, policies and manuals.</li>
<li><b>Semantic:</b> embed sentences and cut where neighbouring similarity drops; costs an embedding pass at indexing time.</li>
<li><b>Parent-document:</b> search small chunks for precision but send the model the larger section they came from.</li></ul>
<p><b>Hard limit:</b> MiniLM reads at most 256 tokens and silently drops the rest (Module 4, lesson 4). Count tokens with the embedding model's own tokenizer.</p>
<p><b>How to choose:</b> run each candidate on a golden set and compare retrieval recall and the context size sent to the model. Q22 shows that sweep, run for real.</p>
<h4>Trade-offs</h4>
<ul><li>Small chunks: precise matches, lost context ("it cannot be sold" without saying what "it" is). Large chunks: one vector for many topics, more tokens per answer.</li>
<li>Overlap patches fixed-size cutting but stores and embeds text twice.</li></ul>
<h4>Common mistakes</h4>
<ul><li>One chunk size for every document type.</li>
<li>Choosing by intuition with no eval set.</li>
<li>Exceeding the embedding model's token limit without noticing.</li></ul>`,
      follow: ["Tables? → One sentence per row repeating column names, or keep a small table whole in one chunk (Module 4, lesson 3).", "Cross-references like 'subject to clause 2.2'? → No chunking fixes them; follow the reference and fetch that clause too."]
    },
    {
      q: "How would you extract and process information from unstructured PDF documents?", l: "core", src: "KPMG · Round 2",
      a: `<h4>Short answer</h4>
<p>Three stages: get clean text (extract, detect scans for OCR, remove headers and footers, rebuild tables), get structure (split into sections with metadata such as page, date and source), then extract the fields you need with a model that returns JSON against a schema, validated in code. Measure each stage on a sample of real documents with known answers, because errors in the first stage cannot be fixed later.</p>
<h4>Full answer</h4>
<p><b>Stage 1, clean text.</b> AI Module 4, lesson 3 shows exactly what a plain extractor returns from a real two-page PDF: running headers inside the content, a price table flattened into one line, hard-wrapped sentences and a rule separated from its products by a page break. Check every file type with your own eyes on a sample. Scanned pages return almost no text; route them to OCR.</p>
<p><b>Stage 2, structure and metadata.</b> Split by headings and clauses. Attach source, page, document date, version status and audience. Normalise as in lesson 3 of this module: the Riverside helpdesk export had two timestamp formats in one column (362 ISO UTC rows, 155 DD/MM/YYYY India-time rows) and 17 duplicate rows. PDFs from a shared drive have the same problems: duplicate uploads, several versions of one policy.</p>
<p><b>Stage 3, field extraction.</b> For invoices, contracts or reports, define a schema (for example <code>{"party": str, "refund_days": int, "effective_date": date}</code>), ask the model for JSON, validate with a schema library and retry or flag on failure (AI Module 2, lesson 5). Keep the page and the exact quote each field came from, so a reviewer can check it.</p>
<p><b>Measure.</b> Hand-label 30 to 50 documents and compute per-field accuracy. Fields that matter financially get a human review queue when the model's output fails validation or the quote is missing.</p>
<h4>Trade-offs</h4>
<ul><li>Rules and regular expressions are exact and free but brittle across layouts; models handle varied layouts but need validation. Many pipelines combine them: regex for ids and amounts, a model for the rest.</li>
<li>Layout-aware or vision parsers are more accurate on complex pages and slower and more expensive.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Trusting extracted text without reading samples.</li>
<li>No quote or page with each extracted field, so errors cannot be traced.</li>
<li>Re-processing every file on every run instead of caching by file hash.</li></ul>`,
      follow: ["How do you handle a document that is 200 pages? → Chunk and extract per section, then merge and reconcile conflicting values.", "PII in documents? → Detect and mask before sending to an external model (AI Module 8, lesson 6)."]
    },
    {
      q: "How would you improve retrieval accuracy in a RAG application?", l: "core", src: "KPMG · Round 2",
      a: `<h4>Short answer</h4>
<p>First measure it: build a set of questions with the correct chunk for each and compute recall@k. Then fix the stage that fails, usually in this order: document cleaning and chunking, metadata filters (current and permitted documents only), hybrid search (keyword plus dense) for exact terms, a cross-encoder reranker over the top 20 to 50, and query rewriting for follow-up questions. Re-measure after every change.</p>
<h4>Full answer</h4>
<p><b>One question through every stage</b> (AI Module 4, lesson 15): "Can I re-enter the stadium after leaving at half-time?" The answer chunk ranked #7 with dense search on whole documents, #4 on paragraphs, and #1 with BM25 keyword search (because "re-enter" is an exact, rare word), staying #1 with hybrid search and reranking.</p>
<p><b>The levers, each with its course result:</b></p>
<ul><li><b>Chunking</b> (Module 4, lesson 4): fixed-size cut the 14-day clause in half; clause-aware chunking found it (0.628 vs 0.764).</li>
<li><b>Filters</b> (lesson 9): without a status filter the superseded policy ranked first and the answer was "7 working days"; with <code>status = current</code> it was "14 days".</li>
<li><b>Hybrid search</b> (lesson 6): keyword search handles codes and rare words; dense search handles paraphrase. Fused with Reciprocal Rank Fusion, which adds 1/(k + rank) from each list.</li>
<li><b>Reranking</b> (lesson 7): a cross-encoder moved the paragraph naming the late winner from #2 to #1 (score 4.40 vs 2.78).</li>
<li><b>Query rewriting</b> (lesson 8): "Can I cancel it?" ranked the hospitality answer #8; searching with the original and the rewrite, then reranking, brought it to #2.</li></ul>
<p><b>Measure with retrieval metrics</b> (AI Module 5, lesson 4): recall@k (was the gold chunk in the top k?), MRR (mean reciprocal rank: how high was the first relevant result?), on a fixed golden set.</p>
<h4>Trade-offs</h4>
<ul><li>Each stage adds latency: reranking 50 candidates took 275 ms on our CPU (Q24).</li>
<li>More candidates raise recall but add tokens and distraction for the model.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Tuning the prompt when the chunk was never retrieved (or rebuilding the index when it was).</li>
<li>Swapping embedding models before fixing documents and filters.</li>
<li>No golden set, so "better" means "looked better on two questions".</li></ul>`,
      follow: ["Fine-tune the embedding model? → Only after the cheaper levers, with a few thousand in-domain question-passage pairs, and measure recall@k before and after.", "How large should k be? → Retrieve 20 to 50 for the reranker; send the model 3 to 5."]
    },
    {
      q: "What is Slowly Changing Dimension (SCD) in data engineering?", l: "core", src: "KPMG · Round 2",
      a: `<h4>Short answer</h4>
<p>A dimension is a table that describes things, such as customers, products or players. An SCD is the policy for what happens when an attribute changes: Type 0 never changes it, Type 1 overwrites it (no history), Type 2 closes the old row and adds a new version with valid-from and valid-to dates (full history), and Type 3 keeps the previous value in an extra column. Type 2 is the one interviewers expect you to implement.</p>
<h4>Full answer</h4>
<p><b>Why it matters, run for real</b> (lesson 3 of this module): a member moved from SILVER to GOLD on 1 October. "September revenue by tier" from a Type 1 table said GOLD ₹4,200 and SILVER ₹900, because it reports her September purchases with today's tier. The Type 2 table, joined by date, said GOLD ₹1,800 and SILVER ₹3,300, which is what actually happened.</p>
<p><b>Type 2 rows</b> (the real table after three loads):</p>
<div class="tbl"><table><thead><tr><th>member_sk</th><th>member_id</th><th>name</th><th>city</th><th>tier</th><th>valid_from</th><th>valid_to</th><th>is_current</th></tr></thead><tbody><tr><td>1</td><td>M-101</td><td>Fatima Hughes</td><td>Pune</td><td>SILVER</td><td>2026-09-01</td><td>2026-10-01</td><td>0</td></tr><tr><td>5</td><td>M-101</td><td>Fatima Hughes</td><td>Pune</td><td>GOLD</td><td>2026-10-01</td><td>9999-12-31</td><td>1</td></tr><tr><td>2</td><td>M-102</td><td>Ali Joshi</td><td>Pune</td><td>GOLD</td><td>2026-09-01</td><td>2026-09-20</td><td>0</td></tr><tr><td>4</td><td>M-102</td><td>Ali Joshi</td><td>Mumbai</td><td>GOLD</td><td>2026-09-20</td><td>9999-12-31</td><td>1</td></tr><tr><td>3</td><td>M-103</td><td>Ishita Joshi</td><td>Delhi</td><td>SILVER</td><td>2026-09-01</td><td>9999-12-31</td><td>1</td></tr><tr><td>6</td><td>M-104</td><td>Kabir Rao</td><td>Pune</td><td>SILVER</td><td>2026-10-01</td><td>9999-12-31</td><td>1</td></tr></tbody></table></div>
<p><b>The columns:</b> a surrogate key per version (<code>member_sk</code>), the business key from the source (<code>member_id</code>), the tracked attributes, a half-open validity range <code>[valid_from, valid_to)</code> and an <code>is_current</code> flag.</p>
<p><b>The load</b>, per snapshot: close the current row of each member whose attributes changed, then insert a new current row for each new or changed member. Running the same snapshot twice closed 0 and inserted 0 rows: the load is idempotent, which matters because schedulers retry.</p>
<p><b>Using it:</b> join facts on the business key and <code>fact_date &gt;= valid_from AND fact_date &lt; valid_to</code>. Check after every load that no fact has zero or two matching versions; both checks returned 0 here.</p>
<h4>Trade-offs</h4>
<ul><li>Type 2 grows the table and makes every join include a date range; Type 1 is simple but rewrites history in every old report.</li>
<li>Type 3 is cheap but remembers only one previous value. Type 6 adds a current-value column to Type 2 rows so reports can use either.</li>
<li>Choose per column: track tier, overwrite a spelling fix.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Inclusive end dates, so a fact on the change day matches two versions.</li>
<li>Joining facts to the current row instead of the row valid at the fact's date.</li>
<li>A non-idempotent load that adds duplicate versions on every retry.</li></ul>`,
      follow: ["How does dbt do it? → Snapshots: Type 2 tables with dbt_valid_from and dbt_valid_to columns, built from a source on a schedule.", "Records deleted at the source? → Close the current row (soft delete); never delete history.", "Where does this show up in AI work? → Document versions in RAG: the superseded 2024 refund policy in AI Module 4, lesson 2 is an SCD problem."]
    },
    {
      q: "How would you identify and remove duplicate records from a database table?", l: "sql", src: "KPMG · Round 2",
      a: `<h4>Short answer</h4>
<p>Define what "duplicate" means as a business key (not the auto-generated id), find the groups with <code>GROUP BY key HAVING COUNT(*) &gt; 1</code>, decide which row survives (for example the earliest), keep it with <code>ROW_NUMBER() OVER (PARTITION BY key ORDER BY ...) = 1</code> or delete the others, and then add a unique constraint so they cannot come back. Check the counts before and after.</p>
<h4>Full answer</h4>
<p>Run on the real Riverside FC helpdesk export (lesson 3 of this module). The code and its full output are below.</p>
<p><b>1. Find them.</b> 517 rows had 517 distinct ticket ids but only 500 distinct (sender, body) pairs: 17 groups of two. The id cannot find duplicates, because the helpdesk created a new one for each copy.</p>
<p><b>2. Choose the survivor.</b> The second copy of each pair had a handle time under a minute (the agent closed it):</p>
<div class="tbl"><table><thead><tr><th>kept</th><th>rows</th><th>median handle min</th><th>mean handle min</th></tr></thead><tbody><tr><td>no dedup (raw)</td><td>517</td><td>7.8</td><td>8.7</td></tr><tr><td>first copy (lowest ticket_id)</td><td>500</td><td>8.0</td><td>8.98</td></tr><tr><td>last copy (highest ticket_id)</td><td>500</td><td>7.8</td><td>8.62</td></tr></tbody></table></div>
<p>Keeping the first copy reproduces Stage 1's baseline (median 8.0, mean 9.0 minutes). Keeping the last, or not deduplicating, understates agent time.</p>
<p><b>3. Remove.</b> Build a clean table with ROW_NUMBER, or delete in place:</p>
<pre class="snip">DELETE FROM t2
WHERE rowid NOT IN (SELECT MIN(rowid) FROM t2 GROUP BY sender, body);</pre>
<p>Both gave 500 rows and the same 500 ticket ids (asserted in the code). In PostgreSQL there is no rowid; use the primary key, or <code>ctid</code> (the physical row address) for a table without one.</p>
<p><b>4. Prevent.</b> A unique index on (sender, body), then <code>INSERT ... ON CONFLICT (sender, body) DO NOTHING</code>: reloading all 517 raw rows left the table at 500.</p>
<h4>Trade-offs</h4>
<ul><li>CREATE TABLE AS plus a swap is safer on big tables (no long delete, easy rollback); DELETE in place is simpler for small ones.</li>
<li>Exact keys miss near-duplicates (case, spacing, formatting). Normalise first; here normalising found no extra groups.</li>
<li>Sometimes the right move is to aggregate instead of choosing, for example summing handle time across copies.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Using <code>SELECT DISTINCT *</code>, which keeps both rows when any column differs (here ticket_id and handle time).</li>
<li>Deleting without a backup or a count check.</li>
<li>Fixing the data but not the cause, so duplicates return with the next load.</li></ul>`,
      code: [{ t: "l3_dedup.py (with checks)", lang: "Python", src: String.raw`"""Lesson 3 and Q14: find and remove duplicates in the real Riverside FC helpdesk export (Stage 1), in SQLite."""
import csv
import json
import sqlite3
import statistics
import sys

rows = list(csv.DictReader(open(sys.argv[1])))
db = sqlite3.connect(":memory:")
db.execute("""CREATE TABLE tickets_raw (ticket_id TEXT, received_at TEXT, channel TEXT, sender TEXT,
              subject TEXT, body TEXT, agent TEXT, handle_time_min REAL)""")
db.executemany("INSERT INTO tickets_raw VALUES (?,?,?,?,?,?,?,?)",
               [(r["ticket_id"], r["received_at"], r["channel"], r["from"], r["subject"], r["body"], r["agent"],
                 float(r["handle_time_min"])) for r in rows])
Q = {}


def run(name, sql, show=True):
    cur = db.execute(sql)
    if cur.description is None:
        Q[name] = {"sql": sql.strip(), "cols": ["rows changed"], "rows": [(cur.rowcount,)]}
        return cur.rowcount
    cols = [c[0] for c in cur.description]; out = cur.fetchall()
    Q[name] = {"sql": sql.strip(), "cols": cols, "rows": out}
    return out


run("count", """
SELECT COUNT(*) AS rows,
       COUNT(DISTINCT ticket_id) AS distinct_ticket_ids,
       (SELECT COUNT(*) FROM (SELECT DISTINCT sender, body FROM tickets_raw)) AS distinct_sender_body
FROM tickets_raw;""")
run("groups", """
SELECT sender, substr(body, 1, 30) AS body_start, COUNT(*) AS copies,
       GROUP_CONCAT(ticket_id, ', ') AS ticket_ids,
       GROUP_CONCAT(handle_time_min, ', ') AS handle_times
FROM tickets_raw
GROUP BY sender, body
HAVING COUNT(*) > 1
ORDER BY MIN(ticket_id)
LIMIT 4;""")
run("n_groups", "SELECT COUNT(*) AS duplicate_groups, SUM(c - 1) AS extra_rows FROM (SELECT COUNT(*) AS c FROM tickets_raw GROUP BY sender, body HAVING c > 1);")
run("formats", """
SELECT CASE WHEN received_at LIKE '____-__-__T__:__:__Z' THEN 'ISO, UTC'
            WHEN received_at LIKE '__/__/____ __:__'     THEN 'DD/MM/YYYY, India time'
            ELSE 'other' END AS format,
       COUNT(*) AS rows, MIN(received_at) AS example
FROM tickets_raw GROUP BY format;""")
KEEP = """
CREATE TABLE tickets AS
WITH ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY sender, body ORDER BY ticket_id) AS rn
  FROM tickets_raw
)
SELECT ticket_id, received_at, channel, sender, subject, body, agent, handle_time_min
FROM ranked WHERE rn = 1;"""
run("keep_first", KEEP)
run("after", "SELECT COUNT(*) AS rows FROM tickets;")
# what if we had kept the LAST copy instead?
last = db.execute("""WITH r AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY sender, body ORDER BY ticket_id DESC) AS rn FROM tickets_raw)
                     SELECT handle_time_min FROM r WHERE rn = 1""").fetchall()
first = db.execute("SELECT handle_time_min FROM tickets").fetchall()
raw = db.execute("SELECT handle_time_min FROM tickets_raw").fetchall()
med = lambda xs: statistics.median(x for (x,) in xs if x <= 60)        # Stage 1 excludes idle tabs over 60 min
mean = lambda xs: statistics.mean(x for (x,) in xs if x <= 60)
Q["which_copy"] = {"cols": ["kept", "rows", "median handle min", "mean handle min"], "rows": [
    ("no dedup (raw)", len(raw), round(med(raw), 2), round(mean(raw), 2)),
    ("first copy (lowest ticket_id)", len(first), round(med(first), 2), round(mean(first), 2)),
    ("last copy (highest ticket_id)", len(last), round(med(last), 2), round(mean(last), 2))]}
# in-place delete, the other classic answer
db.execute("CREATE TABLE t2 AS SELECT * FROM tickets_raw")
run("delete_rowid", """
DELETE FROM t2
WHERE rowid NOT IN (SELECT MIN(rowid) FROM t2 GROUP BY sender, body);""")
run("after_delete", "SELECT COUNT(*) AS rows FROM t2;")
# prevention: a unique key, then reloading the same file changes nothing
run("unique", "CREATE UNIQUE INDEX ux_sender_body ON tickets (sender, body);")
before = db.execute("SELECT COUNT(*) FROM tickets").fetchone()[0]
run("reload", """
INSERT INTO tickets SELECT ticket_id, received_at, channel, sender, subject, body, agent, handle_time_min
FROM tickets_raw WHERE true
ON CONFLICT (sender, body) DO NOTHING;""")
after = db.execute("SELECT COUNT(*) FROM tickets").fetchone()[0]
Q["reload_counts"] = {"cols": ["rows before reload", "rows after reload of all 517"], "rows": [(before, after)]}
# normalised near-duplicates (case, spacing)
run("near", """
SELECT COUNT(*) AS groups_after_normalising FROM
  (SELECT DISTINCT lower(trim(sender)), lower(replace(replace(body, char(10), ' '), '  ', ' ')) FROM tickets);""")

assert Q["after"]["rows"][0][0] == 500 and Q["after_delete"]["rows"][0][0] == 500 and after == before == 500
assert db.execute("SELECT COUNT(*) FROM t2 a JOIN tickets b USING (ticket_id)").fetchone()[0] == 500   # same rows kept
print("tests passed: 517 -> 500 both ways, same 500 ticket ids, reload adds 0")
json.dump(Q, open(sys.argv[2], "w"), indent=1, default=str)
for k, v in Q.items():
    print("==", k, v["cols"]); [print("  ", r) for r in v["rows"]]` }],
      follow: ["Duplicates in a stream (Kafka)? → Idempotent consumers keyed by an event id, with a store of processed ids for a retention window (AI Module 6, lesson 7).", "Billions of rows? → Partition by a hash of the key and deduplicate each partition, or use the warehouse's MERGE / QUALIFY."]
    },
    {
      q: "Explain the key components of a production-ready GenAI application.", l: "system design", src: "KPMG · Round 2",
      a: `<h4>Short answer</h4>
<p>Around the model call you need: a gateway (authentication, quotas, routing between models and fallbacks), input checks (size, PII, injection), caching, retrieval with permission filters, prompt and output handling (validation, citations, safe fallbacks), streaming, and observability (traces, token and cost logs, evals). Plus the delivery process: versioned prompts, an eval suite in CI, canary releases and rollback.</p>
<h4>Full answer</h4>
<p><b>One real request through a miniature version</b> (AI Module 7, lesson 1): a fan asked when the gates open. Every stage was timed on a laptop CPU:</p>
<div class="tbl"><table><thead><tr><th>Stage</th><th>Took (ms)</th><th>What happened</th></tr></thead><tbody>
<tr><td>gateway: auth + quota</td><td>0.0</td><td>key ok, 1 of 20 requests this minute</td></tr>
<tr><td>input check</td><td>0.2</td><td>55 chars, no card-number pattern</td></tr>
<tr><td>exact cache, then embed + semantic cache</td><td>15.6</td><td>miss; nearest cached question similarity 0.17</td></tr>
<tr><td>retrieve top 2, build prompt</td><td>18.0</td><td>103 input tokens</td></tr>
<tr><td>model: first token / last token</td><td>939 / 953</td><td>15 output tokens, streamed</td></tr>
<tr><td>output check</td><td>0.1</td><td>citation missing: flagged</td></tr></tbody></table></div>
<p>The answer's fact was right, but the model put it in square brackets instead of citing a source, and the output check caught it. That is why the checks exist.</p>
<p><b>The components and where they are taught:</b> gateway and routing (Module 7, lesson 2); cost tracking (lesson 3); caching (lesson 4); latency and streaming (lesson 5, Module 2, lesson 4); retries and fallbacks (Module 2, lesson 7); retrieval with permissions (Module 4, lesson 11; Module 8, lesson 8); guardrails and output handling (Module 8, lessons 5 and 7); tracing and monitoring (Module 5, lesson 8); eval gate in CI (Module 5, lesson 7); canaries and rollback (Module 7, lesson 10).</p>
<p><b>Draw it in this order</b> in an interview: client → gateway → input checks → cache → retrieval → model → output checks → client, with logs and traces from every box into observability, and an offline eval loop feeding releases.</p>
<h4>Trade-offs</h4>
<ul><li>Each check adds milliseconds; the model call dominates (939 of 1,926 ms here was waiting for the first token).</li>
<li>Semantic caching saves cost but can serve a wrong answer to a similar-looking question; set the threshold from measured pairs (Module 7, lesson 4).</li></ul>
<h4>Common mistakes</h4>
<ul><li>Describing only "model + vector DB".</li>
<li>No evals, so prompt changes ship on faith.</li>
<li>Logging full prompts with personal data in them.</li></ul>`,
      follow: ["How do you roll out a new prompt? → Run the eval set in CI, then a canary to a small share of traffic, compare metrics, roll back on regression (Module 7, lesson 10).", "What do you monitor? → Latency percentiles, error and refusal rates, token cost per request, retrieval top-score distribution, user feedback."]
    },
    {
      q: "What are LangChain and LangGraph, and when would you use them?", l: "core", src: "KPMG · Round 2",
      a: `<h4>Short answer</h4>
<p>LangChain is a Python and JavaScript library of building blocks for LLM apps: model wrappers for many providers, prompt templates, document loaders, retrievers and tool interfaces. LangGraph, from the same team, lets you write an agent or workflow as a graph of steps with shared state, saved after each step, so a run can pause for human approval and resume, or recover after a crash. I would use LangGraph for long-running or approval-heavy flows, and plain code or a provider SDK for simple ones.</p>
<h4>Full answer</h4>
<p><b>Honest scope:</b> the course wrote every agent loop by hand on purpose and describes these frameworks without installing them (AI Module 6, lesson 9). That is also a good interview stance: know what the framework does for you, and be able to write the loop without it.</p>
<p><b>LangChain:</b> integrations and a common interface. You can switch between model providers or vector stores with little code change, and use ready-made loaders for PDFs, web pages and databases. Useful for prototypes and for teams that need many integrations.</p>
<p><b>LangGraph:</b> nodes are steps (a model call, a tool, plain code); edges decide what runs next, including loops and branches; a state object flows through. Its features are the ones production agents need: checkpointing (state saved after every step), human-in-the-loop interrupts (pause until an approval arrives, possibly hours later), and streaming progress.</p>
<p><b>When to use which:</b></p>
<ul><li>One model call or a fixed pipeline: plain code. The workflow in Module 6, lesson 3 answered 3 of 3 with one call each; it needs no framework.</li>
<li>An agent loop on one provider with hand-offs and tracing: that provider's agent SDK.</li>
<li>Durable, inspectable control flow with approvals and long waits (for example a refund agent that waits for a supervisor): LangGraph.</li></ul>
<h4>Trade-offs</h4>
<ul><li>Frameworks save integration time but add abstraction layers you must debug through, and their APIs change often.</li>
<li>They do not choose your tools, validation rules, approval policy or eval set; every failure in Module 6 happens the same way inside a framework.</li></ul>
<h4>Common mistakes</h4>
<ul><li>"I used LangChain" as the description of a project.</li>
<li>Adopting a graph framework for a two-step pipeline.</li>
<li>Not being able to explain what happens under the framework's agent abstraction.</li></ul>`,
      follow: ["LangGraph vs a workflow engine like Temporal? → Both give durable execution; LangGraph is specialised for LLM state and agent loops, Temporal is general-purpose and language-agnostic.", "MCP vs A2A? → MCP connects an agent to tools and data; A2A connects agents to other agents (Module 6, lessons 8 and 9)."]
    },
    {
      q: "Find top-k cosine similarity without any vector library.", l: "coding", src: "Fintech · GenAI Engineer (1.5 YOE) · Round 1 Online Assessment (90 min)",
      a: `<h4>Short answer</h4>
<p>Cosine similarity is the dot product of two vectors divided by the product of their lengths, so it measures direction and ignores size. Compute the query's length once, score every document, and keep the best k in a min-heap of size k: if a new score beats the smallest kept one, replace it. That is O(n·d) to score and O(n log k) to select, with no sorting of all n. Handle zero vectors, k larger than n, mismatched dimensions and ties explicitly.</p>
<h4>Full answer</h4>
<p><b>Clarify:</b> may I use the standard library (<code>math</code>, <code>heapq</code>)? Are vectors already normalised? Return indices, scores, or both? How should ties be ordered? Assume yes, not necessarily, both, lower index first.</p>
<p><b>Approach.</b> cos(q, d) = (q · d) / (|q| × |d|). Keep a heap of (score, −index) pairs; Python's <code>heapq</code> is a min-heap, so the worst kept item is at <code>heap[0]</code>. Using −index makes the lower index win ties when the heap compares tuples.</p>
<p><b>Real output</b> of the code below: the tests, then Module 4's 12 Riverside FC document embeddings (MiniLM, 384 numbers each) against the refund question:</p>
<pre class="snip">all tests passed (9 asserts + 500 random cases with ties)
query: How many days does Riverside FC take to refund a ticket for a cancelled match?
doc vector lengths range from 1.0 to 1.0
  0.890  refund-policy-2024
  0.884  refund-policy
  0.723  ticketing-contract</pre>
<p>The scores match AI Module 4, lesson 2 to three decimals. MiniLM already outputs unit-length vectors, so a plain dot product would have worked here; the function does not rely on that, which is the point of the question.</p>
<p><b>Complexity and speed.</b> On 10,000 random 384-number vectors this pure-Python version took 187 ms; the NumPy version in lesson 1 took 10.4 ms with the same top 5. If many queries hit the same documents, store each document's length (or the normalised vector) once at indexing time.</p>
<h4>Trade-offs</h4>
<ul><li>Heap O(n log k) vs sorting all scores O(n log n): the heap wins when k is much smaller than n, and also streams (documents can arrive one at a time).</li>
<li>Quickselect gives O(n) on average but is longer to write correctly under time pressure.</li>
<li>Exact search is fine up to roughly hundreds of thousands of vectors; beyond that, approximate nearest-neighbour indexes such as HNSW, a graph of vectors that is searched greedily (AI Module 4, lesson 7).</li></ul>
<h4>Common mistakes</h4>
<ul><li>Dividing by zero on an all-zero vector.</li>
<li>Recomputing the query's length inside the loop.</li>
<li>Pushing every score into the heap and popping k at the end (O(n log n) again).</li>
<li>Returning ties in an unstable order, which makes tests flaky.</li></ul>`,
      code: [{ t: "q17_topk_cosine.py (tests + 500 random cases with ties)", lang: "Python", src: String.raw`"""Top-k cosine similarity without any vector library (fintech OA)."""
import heapq
import json
import math
import random
import sys


def norm(v):
    return math.sqrt(sum(x * x for x in v))


def top_k_cosine(query, docs, k):
    """Return [(score, index)] for the k docs most similar to query, best first.
    O(n*d) to score, O(n log k) to keep the best k with a min-heap."""
    if k <= 0 or not docs:
        return []
    qn = norm(query)
    if qn == 0:
        raise ValueError("query vector is all zeros: cosine is undefined")
    heap = []                                   # min-heap of (score, -index): the worst kept item is on top
    for i, d in enumerate(docs):
        if len(d) != len(query):
            raise ValueError(f"doc {i} has {len(d)} dims, query has {len(query)}")
        dn = norm(d)
        score = 0.0 if dn == 0 else sum(a * b for a, b in zip(query, d)) / (qn * dn)
        item = (score, -i)                      # -i: on equal scores the lower index wins
        if len(heap) < k:
            heapq.heappush(heap, item)
        elif item > heap[0]:
            heapq.heapreplace(heap, item)       # pop the worst, push the new one, O(log k)
    return [(s, -j) for s, j in sorted(heap, reverse=True)]


def brute(query, docs, k):
    qn = norm(query)
    s = [(0.0 if norm(d) == 0 else sum(a * b for a, b in zip(query, d)) / (qn * norm(d)), i) for i, d in enumerate(docs)]
    return sorted(s, key=lambda t: (-t[0], t[1]))[:k]


if __name__ == "__main__":
    # tests
    assert top_k_cosine([1, 0], [[1, 0], [0, 1], [1, 1]], 2) == [(1.0, 0), (1 / math.sqrt(2), 2)]
    assert top_k_cosine([1, 0], [[2, 0], [5, 0]], 1)[0][0] == 1.0        # length does not matter
    assert top_k_cosine([1, 0], [[-1, 0]], 1) == [(-1.0, 0)]              # opposite direction
    assert top_k_cosine([1, 0], [[0, 0], [1, 0]], 2)[1] == (0.0, 0)        # zero doc vector scores 0
    assert top_k_cosine([1, 0], [[1, 0]], 5) == [(1.0, 0)]                # k > n
    assert top_k_cosine([1, 0], [], 3) == [] and top_k_cosine([1, 0], [[1, 0]], 0) == []
    for bad in ([0, 0], [1, 0, 0]):
        try:
            top_k_cosine(bad, [[1, 0]], 1); raise AssertionError("should have raised")
        except ValueError:
            pass
    rng = random.Random(0)
    for _ in range(500):
        d = rng.randint(1, 8); n = rng.randint(1, 40); k = rng.randint(1, 10)
        docs = [[rng.choice([-1, 0, 1, 2]) for _ in range(d)] for _ in range(n)]   # many ties
        q = [rng.choice([1, 2, -1]) for _ in range(d)]
        got, exp = top_k_cosine(q, docs, k), brute(q, docs, k)
        assert [i for _, i in got] == [i for _, i in exp] and all(abs(a[0] - b[0]) < 1e-12 for a, b in zip(got, exp))
    print("all tests passed (9 asserts + 500 random cases with ties)")

    # real data: Module 4's 12 documents embedded by MiniLM (384 numbers each)
    data = json.load(open(sys.argv[1]))
    print("query:", data["q"])
    print("doc vector lengths range from", round(min(norm(v) for v in data["docs"]), 3), "to", round(max(norm(v) for v in data["docs"]), 3))
    for s, i in top_k_cosine(data["qv"], data["docs"], 3):
        print(f"  {s:.3f}  {data['ids'][i]}")` }, { t: "prep_vectors.py: exports the real MiniLM vectors used above", lang: "Python", src: String.raw`# Export MiniLM vectors (normalize_embeddings=False) for Module 4's 12 documents and one question,
# so the pure-Python top-k below has real data to work on.
import json, os, sys
sys.path.insert(0, sys.argv[1])           # path to Module 4's rag.py
from rag import load_corpus, chunk_whole, embedder
docs = chunk_whole(load_corpus())
q = "How many days does Riverside FC take to refund a ticket for a cancelled match?"
m = embedder()
D = m.encode([d["text"] for d in docs], normalize_embeddings=False).tolist()
Q = m.encode([q], normalize_embeddings=False)[0].tolist()
json.dump({"ids": [d["cid"] for d in docs], "docs": D, "q": q, "qv": Q}, open(sys.argv[2], "w"))
print(len(D), "vectors of", len(D[0]), "numbers")` }],
      follow: ["Cosine vs dot product vs Euclidean? → For unit vectors they rank identically: |a − b|² = 2 − 2 cos(a, b).", "Millions of vectors? → Normalise at index time, use a matrix product in batches, or an ANN index; measure recall against exact search."]
    },
    {
      q: "Merge overlapping text spans.", l: "coding", src: "Fintech · GenAI Engineer (1.5 YOE) · Round 1 Online Assessment (90 min)",
      a: `<h4>Short answer</h4>
<p>Sort spans by start. Walk through them: if a span starts before the current merged span ends, extend the end with <code>max(end, new_end)</code>; otherwise start a new merged span. O(n log n) for the sort, O(n) for the scan. Decide and state whether touching spans such as (0, 5) and (5, 9) merge; for masking text they should.</p>
<h4>Full answer</h4>
<p>This is the classic interval-merge pattern; Core Module 1, lesson 8 teaches it with a full trace. The text-spans version adds two details: spans are character offsets, usually half-open <code>[start, end)</code> like Python slices, and you often apply them to the text afterwards.</p>
<p><b>A real use:</b> before sending a support email to an external LLM, mask card numbers. Two detectors run on ticket T-10393 from the Riverside FC export (Stage 1) and return overlapping spans; merging gives one span per card mention. The real output:</p>
<pre class="snip">all tests passed (6 asserts + 2,000 random cases vs a character-set brute force)
card_16_digits  (151, 170)  '9842 3435 9344 3131'
card_phrase     (121, 137)  'card ending 2293'
card_phrase     (139, 170)  'Card number 9842 3435 9344 3131'
merged: [(121, 137), (139, 170)]
naive : 'ng no. 2881) Thanks\\nPaid with [CARD].\\nCard numbe[CARD][CARD]'
merged: 'd please. (booking no. 2881) Thanks\\nPaid with [CARD].\\n[CARD]'</pre>
<p>Look at the "naive" line: replacing each detector's match one by one, left to right, shifted every later offset after the first replacement and left <code>Card numbe[CARD][CARD]</code>, with part of the label exposed. Merging first, then replacing from right to left so earlier offsets stay valid, gives one clean <code>[CARD]</code> per mention. The booking number is left alone, because neither detector matches it.</p>
<p><b>Tests:</b> nested spans (the <code>max()</code> case), unsorted input, touching spans with and without joining, empty spans, empty input, and 2,000 random cases compared with a brute force that marks every covered character in a set.</p>
<h4>Trade-offs</h4>
<ul><li>Sorting copies the list; if the input is already sorted (a single detector scanning left to right), skip the sort for O(n).</li>
<li>Joining touching spans is right for masking, wrong when spans are separate entities (two adjacent names).</li></ul>
<h4>Common mistakes</h4>
<ul><li>Setting the end to the new span's end instead of the max, which shrinks a span that contains the next one.</li>
<li>Replacing text left to right with original offsets.</li>
<li>Not saying whether ends are inclusive or exclusive.</li></ul>`,
      code: [{ t: "q18_merge_spans.py (tests + real masking example)", lang: "Python", src: String.raw`"""Merge overlapping text spans (fintech OA), used to mask card numbers before text goes to an LLM."""
import random
import re


def merge_spans(spans, join_touching=True):
    """spans: list of (start, end), half-open [start, end). Returns merged, sorted spans.
    join_touching=True also joins (0, 5) and (5, 9), which is what you want for masking."""
    out = []
    for s, e in sorted(spans):
        if s > e:
            raise ValueError(f"bad span {(s, e)}")
        if out and (s < out[-1][1] or (join_touching and s == out[-1][1])):
            out[-1][1] = max(out[-1][1], e)          # max: a span can sit entirely inside the previous one
        else:
            out.append([s, e])
    return [tuple(x) for x in out]


def merge_brute(spans, join_touching=True):
    covered = set()
    for s, e in spans:
        covered.update(range(s, e))
    if not join_touching:
        raise NotImplementedError
    pts = sorted(covered); out = []
    for p in pts:
        if out and p == out[-1][1]:
            out[-1][1] = p + 1
        else:
            out.append([p, p + 1])
    return [tuple(x) for x in out]


DETECTORS = {
    "card_16_digits": r"\b\d{4}(?: \d{4}){3}\b",
    "card_phrase": r"(?i)card (?:number|ending) [\d ]*\d",
}

if __name__ == "__main__":
    assert merge_spans([]) == []
    assert merge_spans([(1, 3), (2, 6), (8, 10), (15, 18)]) == [(1, 6), (8, 10), (15, 18)]
    assert merge_spans([(1, 10), (2, 3)]) == [(1, 10)]                      # nested
    assert merge_spans([(5, 9), (0, 5)]) == [(0, 9)]                        # unsorted + touching
    assert merge_spans([(5, 9), (0, 5)], join_touching=False) == [(0, 5), (5, 9)]
    assert merge_spans([(3, 3), (3, 4)]) == [(3, 4)]                        # empty span
    rng = random.Random(0)
    for _ in range(2000):
        sp = [(a, a + rng.randint(1, 6)) for a in (rng.randint(0, 40) for _ in range(rng.randint(0, 10)))]
        assert merge_spans(sp) == merge_brute(sp)
    print("all tests passed (6 asserts + 2,000 random cases vs a character-set brute force)")

    # real email from the Riverside FC helpdesk export (Stage 1), ticket T-10393
    body = ("My kid is unwell so we will miss the 19 Sep match v Northgate United. Refund please. "
            "(booking no. 2881) Thanks\nPaid with card ending 2293.\nCard number 9842 3435 9344 3131")
    spans = []
    for name, pat in DETECTORS.items():
        for m in re.finditer(pat, body):
            print(f"{name:15s} {m.span()}  {m.group()!r}")
            spans.append(m.span())
    print("merged:", merge_spans(spans))
    # what goes wrong without merging: replace each detector's match with a label, left to right
    naive = body
    for s, e in sorted(spans):
        naive = naive[:s] + "[CARD]" + naive[e:]
    print("naive :", repr(naive[-60:]))
    good = body
    for s, e in reversed(merge_spans(spans)):
        good = good[:s] + "[CARD]" + good[e:]
    print("merged:", repr(good[-60:]))` }],
      follow: ["Return which detectors contributed to each merged span? → Carry a set of labels in each merged entry and union them on merge.", "Spans arrive as a stream, unsorted? → Keep them in a balanced tree or sorted list keyed by start, and merge neighbours on insert."]
    },
    {
      q: "SQL: Top 3 users by daily LLM requests, with their average latency.", l: "sql", src: "Fintech · GenAI Engineer (1.5 YOE) · Round 1 Online Assessment (90 min)",
      a: `<h4>Short answer</h4>
<p>Aggregate per day and user (count and average latency) in a CTE, rank users within each day with a window function partitioned by day, and filter rank ≤ 3 in the outer query. Before writing, confirm three things: what "day" means (time zone), how to treat ties, and whether failed requests count in latency.</p>
<h4>Full answer</h4>
<p>Lesson 2 of this module builds this query step by step on a real SQLite table of 58 gateway requests (illustrative data). The final query:</p>
<pre class="snip">WITH daily AS (
  SELECT date(ts) AS day, user_id,
         COUNT(*)        AS requests,
         AVG(latency_ms) AS avg_latency_ms,   -- AVG skips NULLs: timeouts are not in it
         SUM(latency_ms IS NULL) AS timeouts
  FROM llm_requests
  GROUP BY day, user_id
),
ranked AS (
  SELECT *, RANK() OVER (PARTITION BY day ORDER BY requests DESC) AS rnk
  FROM daily
)
SELECT day, rnk, user_id, requests, ROUND(avg_latency_ms) AS avg_latency_ms, timeouts
FROM ranked
WHERE rnk &lt;= 3
ORDER BY day, rnk, user_id;</pre>
<p>Its real result:</p>
<div class="tbl"><table><thead><tr><th>day</th><th>rnk</th><th>user_id</th><th>requests</th><th>avg_latency_ms</th><th>timeouts</th></tr></thead><tbody><tr><td>2026-11-02</td><td>1</td><td>fan-chat</td><td>6</td><td>727.0</td><td>1</td></tr><tr><td>2026-11-02</td><td>2</td><td>scouting</td><td>5</td><td>3363.0</td><td>1</td></tr><tr><td>2026-11-02</td><td>2</td><td>support-bot</td><td>5</td><td>1340.0</td><td>0</td></tr><tr><td>2026-11-03</td><td>1</td><td>support-bot</td><td>7</td><td>1576.0</td><td>1</td></tr><tr><td>2026-11-03</td><td>2</td><td>fan-chat</td><td>4</td><td>995.0</td><td>1</td></tr><tr><td>2026-11-03</td><td>2</td><td>highlights</td><td>4</td><td>2719.0</td><td>0</td></tr><tr><td>2026-11-03</td><td>2</td><td>scouting</td><td>4</td><td>3938.0</td><td>1</td></tr><tr><td>2026-11-04</td><td>1</td><td>fan-chat</td><td>6</td><td>995.0</td><td>2</td></tr><tr><td>2026-11-04</td><td>1</td><td>highlights</td><td>6</td><td>2416.0</td><td>0</td></tr><tr><td>2026-11-04</td><td>3</td><td>support-bot</td><td>3</td><td>1751.0</td><td>1</td></tr></tbody></table></div>
<p><b>Ties.</b> RANK returned four apps on 3 November (three tied at 4 requests). If the business wants exactly three, use ROW_NUMBER with a stated tie-breaker:</p>
<div class="tbl"><table><thead><tr><th>day</th><th>rnk</th><th>user_id</th><th>requests</th><th>avg_latency_ms</th><th>timeouts</th></tr></thead><tbody><tr><td>2026-11-02</td><td>1</td><td>fan-chat</td><td>6</td><td>727.0</td><td>1</td></tr><tr><td>2026-11-02</td><td>2</td><td>scouting</td><td>5</td><td>3363.0</td><td>1</td></tr><tr><td>2026-11-02</td><td>3</td><td>support-bot</td><td>5</td><td>1340.0</td><td>0</td></tr><tr><td>2026-11-03</td><td>1</td><td>support-bot</td><td>7</td><td>1576.0</td><td>1</td></tr><tr><td>2026-11-03</td><td>2</td><td>fan-chat</td><td>4</td><td>995.0</td><td>1</td></tr><tr><td>2026-11-03</td><td>3</td><td>highlights</td><td>4</td><td>2719.0</td><td>0</td></tr><tr><td>2026-11-04</td><td>1</td><td>fan-chat</td><td>6</td><td>995.0</td><td>2</td></tr><tr><td>2026-11-04</td><td>2</td><td>highlights</td><td>6</td><td>2416.0</td><td>0</td></tr><tr><td>2026-11-04</td><td>3</td><td>support-bot</td><td>3</td><td>1751.0</td><td>1</td></tr></tbody></table></div>
<p><b>Latency.</b> <code>AVG</code> skips NULLs, so timed-out requests are excluded; the <code>timeouts</code> column makes that visible. Counted at a 30-second limit instead, fan-chat's average would rise from 883 to 8,162 ms (lesson 2, step 4).</p>
<p><b>Other readings of the question.</b> "Top 3 users overall by average daily requests" needs a calendar grid so idle days count as zero (lesson 2, trap 1). "Day" in India time moves 16 of 58 requests to a different date and changes the 3 November ranking (trap 5).</p>
<p><b>Tests.</b> The script recomputes the top-3 table in plain Python and asserts it matches. The first version of that test failed because SQLite's <code>ROUND(1750.5)</code> is 1751 while Python's <code>round(1750.5)</code> is 1750.</p>
<h4>Trade-offs</h4>
<ul><li>RANK is honest about ties but can return more rows than asked; ROW_NUMBER returns exactly k but the cut is arbitrary without a tie-breaker.</li>
<li><code>QUALIFY rnk &lt;= 3</code> (BigQuery, Snowflake, DuckDB) is shorter but not portable.</li></ul>
<h4>Common mistakes</h4>
<ul><li><code>ORDER BY requests DESC LIMIT 3</code>, which gives 3 rows overall, not per day.</li>
<li>Filtering a window function in the same SELECT's WHERE.</li>
<li>Averaging daily averages instead of raw rows.</li>
<li>Grouping UTC timestamps by date when the business day is local.</li></ul>`,
      code: [{ t: "make_requests.py: creates the table", lang: "Python", src: String.raw`"""Create llm_requests.db: 3 days of LLM gateway logs for five internal apps (illustrative, seeded)."""
import random
import sqlite3
import sys

COUNTS = {  # requests per app per UTC day, chosen to include ties and a missing day
    "2026-11-02": {"fan-chat": 6, "support-bot": 5, "scouting": 5, "highlights": 3, "ticketing": 2},
    "2026-11-03": {"support-bot": 7, "fan-chat": 4, "highlights": 4, "scouting": 4, "ticketing": 1},
    "2026-11-04": {"highlights": 6, "fan-chat": 6, "support-bot": 3, "scouting": 2},
}
BASE_MS = {"fan-chat": 900, "support-bot": 1400, "scouting": 3200, "highlights": 2100, "ticketing": 700}
MODEL = {"fan-chat": "small", "support-bot": "small", "scouting": "large", "highlights": "large", "ticketing": "small"}

rng = random.Random(7)
rows = []
for day, per_app in COUNTS.items():
    for app, n in per_app.items():
        for _ in range(n):
            hh, mm, ss = rng.randint(0, 23), rng.randint(0, 59), rng.randint(0, 59)
            failed = rng.random() < 0.1
            latency = None if failed else int(BASE_MS[app] * rng.uniform(0.6, 1.8))
            rows.append((f"{day}T{hh:02d}:{mm:02d}:{ss:02d}Z", app, MODEL[app], "timeout" if failed else "ok", latency,
                         rng.randint(200, 2500), None if failed else rng.randint(20, 400)))
rows.sort()
db = sqlite3.connect(sys.argv[1])
db.executescript("""DROP TABLE IF EXISTS llm_requests;
CREATE TABLE llm_requests (
  request_id    INTEGER PRIMARY KEY,
  ts            TEXT NOT NULL,     -- UTC, ISO 8601
  user_id       TEXT NOT NULL,     -- the calling app
  model         TEXT NOT NULL,
  status        TEXT NOT NULL,     -- 'ok' or 'timeout'
  latency_ms    INTEGER,           -- NULL when the request timed out
  input_tokens  INTEGER,
  output_tokens INTEGER
);""")
db.executemany("INSERT INTO llm_requests (ts, user_id, model, status, latency_ms, input_tokens, output_tokens) VALUES (?,?,?,?,?,?,?)", rows)
db.commit()
print(len(rows), "rows written")` }, { t: "l2_sql.py: the query, its variants and the plain-Python check", lang: "Python", src: String.raw`"""Lesson 2 and Q19: run every analytics query on llm_requests.db and save the real result tables."""
import json
import math
import sqlite3
import sys
from collections import Counter, defaultdict

db = sqlite3.connect(sys.argv[1])
Q = {}


def run(name, sql):
    cur = db.execute(sql)
    cols = [c[0] for c in cur.description]
    rows = cur.fetchall()
    Q[name] = {"sql": sql.strip(), "cols": cols, "rows": rows}
    return rows


run("peek", "SELECT * FROM llm_requests ORDER BY request_id LIMIT 5;")
run("shape", """
SELECT COUNT(*) AS rows, COUNT(latency_ms) AS with_latency,
       SUM(status = 'timeout') AS timeouts, MIN(ts) AS first_ts, MAX(ts) AS last_ts
FROM llm_requests;""")
run("daily", """
SELECT date(ts) AS day, user_id, COUNT(*) AS requests
FROM llm_requests
GROUP BY day, user_id
ORDER BY day, requests DESC, user_id;""")
run("ranks_day2", """
SELECT user_id, requests,
       ROW_NUMBER() OVER w AS row_number,
       RANK()       OVER w AS rank,
       DENSE_RANK() OVER w AS dense_rank
FROM (SELECT user_id, COUNT(*) AS requests
      FROM llm_requests WHERE date(ts) = '2026-11-03' GROUP BY user_id)
WINDOW w AS (ORDER BY requests DESC)
ORDER BY requests DESC, user_id;""")
TOP3 = """
WITH daily AS (
  SELECT date(ts) AS day, user_id,
         COUNT(*)        AS requests,
         AVG(latency_ms) AS avg_latency_ms,   -- AVG skips NULLs: timeouts are not in it
         SUM(latency_ms IS NULL) AS timeouts
  FROM llm_requests
  GROUP BY day, user_id
),
ranked AS (
  SELECT *, RANK() OVER (PARTITION BY day ORDER BY requests DESC) AS rnk
  FROM daily
)
SELECT day, rnk, user_id, requests, ROUND(avg_latency_ms) AS avg_latency_ms, timeouts
FROM ranked
WHERE rnk <= 3
ORDER BY day, rnk, user_id;"""
top3 = run("top3", TOP3)
run("top3_rownumber", TOP3.replace("RANK() OVER", "ROW_NUMBER() OVER").replace("ORDER BY requests DESC)", "ORDER BY requests DESC, user_id)"))
run("overall_wrong", """
SELECT user_id, ROUND(AVG(requests), 2) AS avg_daily_requests
FROM (SELECT date(ts) AS day, user_id, COUNT(*) AS requests FROM llm_requests GROUP BY day, user_id)
GROUP BY user_id ORDER BY avg_daily_requests DESC, user_id;""")
run("overall_right", """
WITH days  AS (SELECT DISTINCT date(ts) AS day FROM llm_requests),
     users AS (SELECT DISTINCT user_id FROM llm_requests),
     grid  AS (SELECT day, user_id FROM days CROSS JOIN users),
     daily AS (SELECT date(ts) AS day, user_id, COUNT(*) AS requests FROM llm_requests GROUP BY day, user_id)
SELECT g.user_id, ROUND(AVG(COALESCE(d.requests, 0)), 2) AS avg_daily_requests,
       (SELECT ROUND(AVG(latency_ms)) FROM llm_requests r WHERE r.user_id = g.user_id) AS avg_latency_ms
FROM grid g LEFT JOIN daily d ON d.day = g.day AND d.user_id = g.user_id
GROUP BY g.user_id
ORDER BY avg_daily_requests DESC, g.user_id;   -- add LIMIT 3 for the final answer""")
run("count_vs_avg", """
SELECT user_id, COUNT(*) AS all_rows, COUNT(latency_ms) AS ok_rows,
       ROUND(AVG(latency_ms)) AS avg_ok_only,
       ROUND(AVG(COALESCE(latency_ms, 30000))) AS avg_if_timeout_is_30s
FROM llm_requests GROUP BY user_id ORDER BY user_id;""")
run("avg_of_avgs", """
WITH daily AS (SELECT date(ts) AS day, AVG(latency_ms) AS a, COUNT(latency_ms) AS n
               FROM llm_requests WHERE user_id = 'support-bot' GROUP BY day)
SELECT ROUND(AVG(a)) AS avg_of_daily_avgs,
       ROUND(SUM(a * n) / SUM(n)) AS weighted,
       (SELECT ROUND(AVG(latency_ms)) FROM llm_requests WHERE user_id = 'support-bot') AS direct
FROM daily;""")
run("having", """
SELECT user_id, COUNT(*) AS timeouts
FROM llm_requests
WHERE status = 'timeout'        -- WHERE filters rows before grouping
GROUP BY user_id
HAVING COUNT(*) >= 2            -- HAVING filters groups after
ORDER BY timeouts DESC, user_id;""")
P95 = """
WITH ok AS (
  SELECT user_id, latency_ms,
         ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY latency_ms) AS rn,
         COUNT(*)     OVER (PARTITION BY user_id)                     AS n
  FROM llm_requests WHERE latency_ms IS NOT NULL
)
SELECT user_id, n, latency_ms AS p95_latency_ms     -- nearest rank: the ceil(0.95 * n)-th value
FROM ok
WHERE rn = CAST(0.95 * n AS INTEGER) + (0.95 * n > CAST(0.95 * n AS INTEGER))
ORDER BY p95_latency_ms DESC;"""
p95 = run("p95", P95)
run("ist", """
SELECT date(ts, '+330 minutes') AS ist_day, user_id, COUNT(*) AS requests,
       RANK() OVER (PARTITION BY date(ts, '+330 minutes') ORDER BY COUNT(*) DESC) AS rnk
FROM llm_requests
GROUP BY ist_day, user_id
ORDER BY ist_day, rnk, user_id;""")
run("ist_moved", "SELECT COUNT(*) AS moved FROM llm_requests WHERE date(ts, '+330 minutes') <> date(ts);")

# tests: recompute the key answers in plain Python
raw = db.execute("SELECT ts, user_id, latency_ms FROM llm_requests").fetchall()
cnt = Counter((ts[:10], u) for ts, u, _ in raw)
by_day = defaultdict(dict)
for (d, u), c in cnt.items():
    by_day[d][u] = c
exp = []
for d in sorted(by_day):
    for u, c in by_day[d].items():
        rank = 1 + sum(1 for c2 in by_day[d].values() if c2 > c)       # RANK(): 1 + number strictly ahead
        if rank <= 3:
            lat = [l for ts, uu, l in raw if ts[:10] == d and uu == u and l is not None]
            # SQLite's ROUND(1750.5) is 1751 (half away from zero); Python's round(1750.5) is 1750
            # (half to even). The first version of this test used round() and failed on support-bot.
            exp.append((d, rank, u, c, math.floor(sum(lat) / len(lat) + 0.5)))
got = [(d, r, u, c, int(a)) for d, r, u, c, a, _ in top3]
assert sorted(got) == sorted(exp), (got, exp)
for u, n, v in p95:
    lat = sorted(l for _, uu, l in raw if uu == u and l is not None)
    assert v == lat[math.ceil(0.95 * len(lat)) - 1] and n == len(lat)
assert sum(by_day[d].get("ticketing", 0) for d in by_day) == 3
print("tests passed: top-3 and p95 match a plain-Python recomputation")
print("support-bot 2026-11-04 exact average:", sum(l for ts, u, l in raw if ts[:10] == "2026-11-04" and u == "support-bot" and l is not None) / sum(1 for ts, u, l in raw if ts[:10] == "2026-11-04" and u == "support-bot" and l is not None),
      "| Python round:", round(1750.5), "| SQLite ROUND:", db.execute("SELECT ROUND(1750.5)").fetchone()[0])
json.dump(Q, open(sys.argv[2], "w"), indent=1)
for k, v in Q.items():
    print("==", k, v["cols"]); [print("  ", r) for r in v["rows"]]` }],
      follow: ["Add p95 latency? → Rank latencies per user with ROW_NUMBER and COUNT windows, pick position ceil(0.95 × n); PostgreSQL has percentile_cont (lesson 2, trap 4).", "Make it fast on a billion rows? → Pre-aggregate per day and user in a rollup table, partition by date, index (user_id, ts)."]
    },
    {
      q: "MCQ topics: softmax temperature, metrics for imbalanced data, KV caching.", l: "deep", src: "Fintech · GenAI Engineer (1.5 YOE) · Round 1 Online Assessment (90 min)",
      a: `<h4>Short answer</h4>
<p>Temperature divides the logits before softmax: below 1 it sharpens the distribution towards the top token, above 1 it flattens it. For imbalanced data, accuracy misleads; look at precision, recall, F1 and precision-recall curves for the rare class. A KV cache stores each layer's keys and values for tokens already processed, so each new token needs only one token's worth of new computation; it trades memory for speed.</p>
<h4>Full answer: six practice questions with answers</h4>
<p>The candidate reported topics, not the exact questions, so these are written in the same style. Every number comes from a course run.</p>
<p><b>1. GPT-2's next-token probabilities after "The striker scored a" give " hat" 18.7% at temperature 1.0. At temperature 0.2, " hat" is about:</b> (a) 18.7% (b) 3.7% (c) 97.9% (d) 50%.<br><b>Answer: (c).</b> Dividing logits by 0.2 multiplies the gaps between them by 5, so the top token takes almost everything (AI Module 1, lesson 5).</p>
<p><b>2. With top-p = 0.9 at temperature 1.0, how many tokens were in GPT-2's nucleus for that prompt?</b> (a) 1 (b) 18 (c) 231 (d) 50,257.<br><b>Answer: (c)</b> 231 (our NumPy top-p in Q34 reproduced it). At temperature 0.7 it was 18: temperature is applied before the top-p cut, so it changes the nucleus size.</p>
<p><b>3. A fraud dataset has 1% fraud. A model always predicts "not fraud". Its accuracy and recall are:</b> (a) 99%, 0 (b) 50%, 50% (c) 1%, 100% (d) 99%, 99%.<br><b>Answer: (a).</b> The accuracy paradox (AI Module 5, lesson 3).</p>
<p><b>4. Which metric is most informative for a rare positive class?</b> (a) accuracy (b) precision-recall AUC (c) ROC-AUC alone (d) mean squared error.<br><b>Answer: (b).</b> ROC-AUC includes true negatives through the false-positive rate, so it can look high while precision is poor when negatives dominate.</p>
<p><b>5. GPT-2 generated 400 tokens greedily with and without a KV cache on a CPU. Which is true?</b> (a) The texts differed (b) Same text; without the cache it was many times slower (c) The cache made it slower (d) The cache reduces model weights.<br><b>Answer: (b).</b> 22.9 s vs 355.8 s, identical tokens (AI Module 3, lesson 8; timings on a loaded machine, so rough).</p>
<p><b>6. Qwen2.5-0.5B has 24 layers, 2 key-value heads and head size 64. KV cache per token in 16-bit numbers?</b> (a) 1,536 bytes (b) 12,288 bytes (c) 86,016 bytes (d) 494 MB.<br><b>Answer: (b).</b> 2 (K and V) × 24 × 2 × 64 × 2 bytes = 12,288 bytes. Option (c) is what it would be with 14 KV heads, one per query head, as without grouped-query attention: 7 times larger.</p>
<h4>Trade-offs</h4>
<ul><li>Temperature 0 (greedy) is repeatable but can repeat itself; higher temperature adds variety and errors.</li>
<li>The KV cache makes decoding fast but its memory grows with context length × batch size, which limits how many users one GPU serves (AI Module 7, lesson 6).</li></ul>
<h4>Common mistakes</h4>
<ul><li>Thinking temperature changes the model; it only changes how the next token is picked.</li>
<li>Thinking the KV cache stores the output text, or that it helps the first (prefill) pass.</li>
<li>Choosing ROC-AUC by habit on 1%-positive data.</li></ul>`,
      follow: ["Why does temperature 0 sometimes still vary on an API? → Batching and floating-point non-determinism on the server; set a seed where supported and don't rely on bit-exact output.", "What is grouped-query attention? → Several query heads share one key-value head, shrinking the KV cache (AI Module 3, lesson 4)."]
    },
    {
      q: "Walk me through your RAG pipeline end to end.", l: "system design", src: "Fintech · Round 2 RAG Deep Dive (60 min)",
      a: `<h4>Short answer</h4>
<p>Walk the request path in order and give one decision with evidence at each stage: ingestion and cleaning, chunking, embedding and index, retrieval (hybrid with filters), reranking, prompt and grounded generation with citations and abstention, then evaluation and monitoring. The deep-dive round is about defending choices, so prepare the "why" and the measured result for each box. The walk-through below uses the course's Riverside FC pipeline as a template; replace it with your own system's numbers.</p>
<h4>Full answer</h4>
<p><b>Template: the Module 4 pipeline, stage by stage (adapt to yours):</b></p>
<ol>
<li><b>Ingestion.</b> PDFs and web pages to clean text plus metadata (source, date, status, audience). Evidence: the plain extractor broke tables and kept running headers (Module 4, lesson 3).</li>
<li><b>Chunking.</b> One section plus its heading per chunk, average 226 characters. Evidence: fixed 220-character chunks split the 14-day clause; sections kept it whole (lesson 4), and the sweep in Q22.</li>
<li><b>Embedding and index.</b> MiniLM, 384 numbers per chunk, normalised so a dot product is the cosine. At this size, exact search; at millions, an approximate index (lesson 5).</li>
<li><b>Retrieval.</b> BM25 keyword search plus dense search fused with Reciprocal Rank Fusion, after filters on status and audience. Evidence: "re-enter" ranked #7 dense-only and #1 with BM25 (lesson 11); without the status filter the superseded policy produced "7 working days" (lesson 9).</li>
<li><b>Reranking.</b> A cross-encoder over the fused top 10, keep 3. Evidence: the late-winner paragraph moved from #2 to #1 (lesson 7); cost measured in Q24.</li>
<li><b>Generation.</b> Answer-only prompt; code adds the citation; a negative top reranker score means "I don't know" without calling the model. Evidence: 13/15 correct and 12/15 correct citations, against 9/15 and 2/15 for inline citing (lesson 10).</li>
<li><b>Evaluation.</b> A 30-question golden set, key-fact scoring checked against human labels (29 of 30 agreed), paired statistics, and a CI gate that failed a harmful prompt change (AI Module 5, lessons 2, 3, 6, 7).</li>
<li><b>Monitoring.</b> Traces per request with retrieval scores, latency, tokens and the answer (Module 5, lesson 8).</li></ol>
<p>Close with the open problem: in Module 5, lesson 9 all 27 answerable questions had their gold chunk in the top 3, yet 6 answers were wrong. Every remaining error was a generation miss, so the next step was a stronger model, not more retrieval work.</p>
<h4>Trade-offs</h4>
<ul><li>Hybrid plus rerank improves recall and precision but adds a second index and a few hundred milliseconds.</li>
<li>A small local model keeps data in-house but makes more generation errors than a large hosted one.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Describing tools instead of decisions ("we used Pinecone").</li>
<li>No numbers, or numbers with no method behind them.</li>
<li>Not knowing where your current errors come from (retrieval or generation).</li></ul>`,
      follow: ["What breaks first at 100× documents? → Index build time and memory, ingestion freshness, and recall of approximate search; see AI Module 4, lesson 16.", "How do you handle document updates? → Version documents, re-embed changed chunks only, filter on current status."]
    },
    {
      q: "How did you validate chunk size and overlap?", l: "deep", src: "Fintech · Round 2 RAG Deep Dive (60 min)",
      a: `<h4>Short answer</h4>
<p>With a sweep on a labelled question set: for each chunk size, overlap and strategy, re-index, retrieve for every question, and measure whether the evidence lands in the top 1 and top 3, plus how much text each answer sends to the model. Pick the cheapest configuration that is not measurably worse, then confirm on end-to-end answer quality. On a small set, differences of one or two questions are noise.</p>
<h4>Full answer</h4>
<p>We ran that sweep for this answer (<code>q22_chunk_sweep.py</code>): Module 4's current club documents, MiniLM embeddings, and Module 5's golden questions. A question counts as a hit if the top-k chunks contain every answer phrase that appears in its gold chunk; 26 questions qualify. Real results:</p>
<div class="tbl"><table><thead><tr><th>chunking</th><th>evidence in top 1</th><th>evidence in top 3</th><th>chunks</th><th>average characters</th></tr></thead><tbody><tr><td>fixed 150 chars, overlap 0</td><td>18</td><td>24</td><td>44</td><td>131</td></tr><tr><td>fixed 150 chars, overlap 30</td><td>19</td><td>25</td><td>51</td><td>136</td></tr><tr><td>fixed 300 chars, overlap 0</td><td>23</td><td>26</td><td>25</td><td>230</td></tr><tr><td>fixed 300 chars, overlap 60</td><td>23</td><td>26</td><td>25</td><td>264</td></tr><tr><td>fixed 600 chars, overlap 0</td><td>22</td><td>26</td><td>14</td><td>412</td></tr><tr><td>fixed 600 chars, overlap 120</td><td>25</td><td>26</td><td>14</td><td>437</td></tr><tr><td>structure: one section + title (Module 4)</td><td>24</td><td>26</td><td>31</td><td>226</td></tr></tbody></table></div>
<p><b>What the numbers say:</b></p>
<ul><li><b>150 characters is too small:</b> 18/26 at top 1, and the only configurations that miss at top 3. Overlap helped a little (one more question at each k), as expected when sentences are cut.</li>
<li><b>At 300 characters and above, top 3 saturates</b> at 26/26: this small corpus cannot separate them at k = 3.</li>
<li><b>Top 1 separates them a little:</b> 600 characters with 120 overlap found 25/26, structure-aware 24/26. One question is 3.8 points; AI Module 5, lesson 6 shows a 1-question difference on a set this size is not evidence.</li>
<li><b>Cost decides the tie:</b> three 437-character chunks send about twice as much text per answer as three 226-character sections. We kept structure-aware chunks.</li></ul>
<p><b>Then validate end to end:</b> retrieval hits are necessary, not sufficient. Re-run the answer eval (Module 5, lesson 3) with the chosen configuration. Also check the embedding model's limit (MiniLM: 256 tokens) so no chunk is silently truncated.</p>
<h4>Trade-offs</h4>
<ul><li>Bigger chunks raise recall at small k and cost more tokens and more distraction per answer.</li>
<li>Overlap is cheap insurance for fixed-size cutting, less useful with structure-aware cuts.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Choosing a size from a blog post ("512 tokens with 50 overlap") with no measurement.</li>
<li>Comparing configurations on 10 questions and calling a 1-question gap a win.</li>
<li>Measuring only retrieval and not the final answers.</li></ul>`,
      code: [{ t: "q22_chunk_sweep.py", lang: "Python", src: String.raw`"""Q22: validate chunk size and overlap on Module 5's golden questions, using Module 4's corpus and MiniLM.
Metric: evidence recall@k = questions whose top-k chunks contain every evidence phrase."""
import json
import sys
sys.path.insert(0, sys.argv[1])                       # Module 4's rag.py
from rag import load_corpus, chunk_sections, embed
import numpy as np

docs = [d for d in load_corpus() if d["status"] == "current"]   # Module 4, lesson 11: drop superseded documents
sections = {c["cid"]: c["text"] for c in chunk_sections(docs)}
gold = json.load(open(sys.argv[2]))
QS = []
for g in gold:
    if not g["gold"]:
        continue                                      # unanswerable questions have no evidence to find
    text = " ".join(sections[c] for c in g["gold"]).lower()
    ev = [k.lower() for k in g["keys"] if k.lower() in text]   # keep phrases that appear in the documents
    if ev:
        QS.append((g["q"], ev))
qv = embed([q for q, _ in QS])


def fixed(size, overlap):
    out = []
    for d in docs:
        t, step = d["text"], size - overlap
        for s in range(0, max(len(t) - overlap, 1), step):
            out.append(t[s:s + size])
    return out


def evaluate(chunks):
    M = embed(chunks)
    order = np.argsort(-(qv @ M.T), axis=1)
    hit = lambda k: sum(all(e in " ".join(chunks[j].lower() for j in row[:k]) for e in ev) for row, (_, ev) in zip(order, QS))
    return hit(1), hit(3), len(chunks), int(np.mean([len(c) for c in chunks]))


R = {"n_questions": len(QS), "rows": [],
     "cols": ["chunking", "evidence in top 1", "evidence in top 3", "chunks", "average characters"]}
configs = [("fixed", 150, 0), ("fixed", 150, 30), ("fixed", 300, 0), ("fixed", 300, 60), ("fixed", 600, 0), ("fixed", 600, 120)]
for kind, size, ov in configs:
    R["rows"].append([f"fixed {size} chars, overlap {ov}", *evaluate(fixed(size, ov))])
R["rows"].append(["structure: one section + title (Module 4)", *evaluate(list(sections.values()))])
for r in R["rows"]:
    print(f"{r[0]:43s} top 1: {r[1]:2d}/{len(QS)}  top 3: {r[2]:2d}/{len(QS)}  chunks: {r[3]:3d}  avg chars: {r[4]}")
json.dump(R, open(sys.argv[3], "w"), indent=1)` }],
      follow: ["How would you make this sweep trustworthy? → More and harder questions (several hundred, from real logs), and a paired test between the top two configurations.", "Token or character sizes? → Tokens of the embedding model, because that is the limit that truncates."]
    },
    {
      q: "Why does dense retrieval fail on exact product codes?", l: "deep", src: "Fintech · Round 2 RAG Deep Dive (60 min)",
      a: `<h4>Short answer</h4>
<p>A dense embedding compresses a whole passage into a few hundred numbers that capture meaning. A product code has little meaning: the tokenizer splits it into fragments, and changing one character barely moves the vector, so "ST-2025-GOLD" and "ST-2026-GOLD" look almost identical. Keyword search treats the code as an exact term. That is why production RAG uses hybrid search, often with exact-match lookup for ids.</p>
<h4>Full answer</h4>
<p><b>Real run</b> (AI Module 4, lesson 8): a supporter typed last season's code, ST-2025-GOLD, which appears nowhere in the documents.</p>
<div class="tbl"><table><thead><tr><th>Keyword search (BM25)</th><th>Dense search (MiniLM)</th></tr></thead><tbody><tr><td>no results: no paragraph contains st-2025-gold</td><td>season-tickets#1 0.518, hospitality#1 0.334, season-tickets#2 0.333</td></tr></tbody></table></div>
<p>Dense search always returns its nearest vectors, even for a code that does not exist, and here it confidently suggested the 2026 season tickets. MiniLM's tokenizer sees the code as pieces, <code>st - 202 ##5 - gold</code>, so one changed digit is one small piece out of many.</p>
<p><b>Why, in three parts:</b></p>
<ul><li><b>Training objective:</b> embedding models are trained to put paraphrases close together, which is the opposite of distinguishing near-identical strings.</li>
<li><b>Tokenization:</b> rare strings break into fragments (AI Module 1, lesson 2), and the fragments carry little meaning.</li>
<li><b>Compression:</b> 384 numbers summarise the whole passage; one code among 80 words hardly moves them.</li></ul>
<p><b>Fixes:</b> hybrid search (BM25 plus dense, fused with Reciprocal Rank Fusion); detect id-shaped strings with a regular expression and look them up exactly (a SQL query or metadata filter); add product codes to chunk metadata. The opposite case also exists: "money back for a rained-off game" shares no words with the refund policy, so BM25 finds nothing and dense finds it.</p>
<h4>Trade-offs</h4>
<ul><li>Hybrid search means a second index and fusion logic, but it is cheap compared with a model call.</li>
<li>Exact lookup is precise but needs an exact match; normalise case and separators first.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Trusting a dense result for an id without checking the id appears in the chunk.</li>
<li>Solving it with a bigger embedding model.</li>
<li>Forgetting that BM25's tokenizer must keep "st-2025-gold" as one token, or it fails too.</li></ul>`,
      follow: ["How does RRF combine scores on different scales? → It ignores scores and adds 1/(k + rank) from each list, typically k = 60.", "Would a cross-encoder fix it? → Partly, it compares the code in both texts, but it can only rerank what retrieval returned."]
    },
    {
      q: "Bi-encoder vs cross-encoder: what's the reranker latency cost?", l: "deep", src: "Fintech · Round 2 RAG Deep Dive (60 min)",
      a: `<h4>Short answer</h4>
<p>A bi-encoder embeds the query and each document separately, so document vectors are computed once at indexing time and a search costs one query embedding plus a fast vector lookup. A cross-encoder reads the query and a document together and outputs one relevance score: more accurate, but one full model pass per pair at query time, so its cost grows linearly with the number of candidates. That is why you rerank only a shortlist, typically 20 to 50.</p>
<h4>Full answer</h4>
<p><b>Measured on our laptop CPU</b> (MiniLM bi-encoder and the ms-marco-MiniLM-L-6-v2 cross-encoder, 4 threads, median of 5 runs, <code>q24_rerank_latency.py</code>):</p>
<div class="tbl"><table><thead><tr><th>Operation</th><th>Median time</th></tr></thead><tbody>
<tr><td>Bi-encoder: embed one query</td><td>4.7 ms</td></tr>
<tr><td>Bi-encoder: embed 100 chunks (done once, at indexing)</td><td>448.2 ms</td></tr>
<tr><td>Cross-encoder: score 10 pairs</td><td>49.4 ms</td></tr>
<tr><td>Cross-encoder: score 20 pairs</td><td>126.0 ms</td></tr>
<tr><td>Cross-encoder: score 50 pairs</td><td>275.3 ms</td></tr>
<tr><td>Cross-encoder: score 100 pairs</td><td>511.4 ms</td></tr></tbody></table></div>
<p>Reranking grows roughly linearly: about 5 ms per pair here. At query time the bi-encoder side costs one 5 ms embedding however many documents exist; the cross-encoder adds about 275 ms for 50 candidates. AI Module 4, lesson 9 measured 421 ms for 10 pairs on a heavily loaded machine, which is the other lesson: measure on your own hardware under load.</p>
<p><b>What you get for it:</b> in lesson 7 the paragraph naming the late winner moved from #2 to #1 (4.40 vs 2.78) and unrelated paragraphs fell below zero, which also gives a usable "nothing relevant" signal for abstention.</p>
<h4>Trade-offs</h4>
<ul><li>Candidate count: more candidates raise the chance the answer is in the pool and add latency linearly. Measure recall@k of the first stage to choose it.</li>
<li>On a GPU, batching makes 50 pairs take tens of milliseconds; a hosted rerank API adds a network round trip.</li>
<li>Smaller cross-encoders or distilled rerankers trade a little accuracy for speed.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Reranking hundreds of candidates on CPU in a latency-sensitive path.</li>
<li>Quoting latency without hardware, batch size and percentile.</li>
<li>Assuming the reranker always helps; in lesson 7 it hurt one query, so evaluate it on your questions.</li></ul>`,
      code: [{ t: "q24_rerank_latency.py", lang: "Python", src: String.raw`"""Q24: measure bi-encoder vs cross-encoder cost on this laptop CPU (median of 5 runs)."""
import json
import statistics
import sys
import time
sys.path.insert(0, sys.argv[1])
from rag import load_corpus, chunk_sections
from sentence_transformers import SentenceTransformer, CrossEncoder
import torch
torch.set_num_threads(4)

chunks = [c["text"] for c in chunk_sections(load_corpus())]
q = "Who scored the late winner against Hartley?"
bi = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2", device="cpu")
ce = CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2", device="cpu")
pool = (chunks * 10)[:100]


def med(f, reps=5):
    f()                                                # warm-up
    ts = []
    for _ in range(reps):
        t = time.perf_counter(); f(); ts.append((time.perf_counter() - t) * 1000)
    return round(statistics.median(ts), 1)


R = {"n_chunks": len(chunks)}
R["bi_query_ms"] = med(lambda: bi.encode([q], normalize_embeddings=True))
R["bi_index_100_ms"] = med(lambda: bi.encode(pool, normalize_embeddings=True, batch_size=32))
for n in (10, 20, 50, 100):
    R[f"ce_{n}_ms"] = med(lambda: ce.predict([(q, c) for c in pool[:n]], batch_size=32))
print(json.dumps(R, indent=1))
json.dump(R, open(sys.argv[2], "w"), indent=1)` }],
      follow: ["Could you skip the reranker? → If first-stage precision at your k is already high on the eval set, yes; measure with and without.", "What about LLM rerankers? → Even more accurate on hard cases and much slower and costlier; use on small candidate sets or offline."]
    },
    {
      q: "The context doesn't have the answer. How do you stop hallucination?", l: "scenario", src: "Fintech · Round 2 RAG Deep Dive (60 min)",
      a: `<h4>Short answer</h4>
<p>Two layers. Before the model: if retrieval found nothing relevant (for example the top reranker score is below a threshold set on labelled data), return a fallback without calling the model. In the prompt and after it: tell the model the exact phrase to use when the context does not answer, detect that phrase in code, and check that every claim and citation points to a provided chunk. Then measure abstention with precision and recall on questions that have no answer.</p>
<h4>Full answer</h4>
<p><b>Layer 1, a retrieval signal</b> (AI Module 4, lesson 12). The top reranker scores for five questions:</p>
<div class="tbl"><table><thead><tr><th>Question</th><th>Top reranker score</th><th>Answer in the corpus?</th></tr></thead><tbody>
<tr><td>Is there a museum tour at Riverside Park?</td><td>−1.15</td><td>no</td></tr>
<tr><td>Can I take my beer to my seat?</td><td>0.63</td><td>yes</td></tr>
<tr><td>Can I re-enter the stadium after leaving at half-time?</td><td>1.62</td><td>yes</td></tr>
<tr><td>How many wheelchair spaces are there?</td><td>3.37</td><td>yes</td></tr>
<tr><td>What is the resale fee on the Ticket Exchange?</td><td>5.09</td><td>yes</td></tr></tbody></table></div>
<p>The only unanswerable question had the only negative score, so "below 0: say I don't know" worked here. With 15 questions it is a hint, not a calibrated threshold.</p>
<p><b>Layer 2, the prompt and the output.</b> Give an exact abstention string ("I don't know"), check for it in code, and show a helpful fallback (the ticket office contact). Let code add citations so they can only point to chunks the model was shown.</p>
<p><b>Measure it.</b> In AI Module 5, lesson 3, prompt v4 never refused wrongly (precision 1.00) but missed one of three unanswerable questions (recall 0.67): asked "What time do the gates open?" when no document said, it invented a time. A judge model did not catch it either (κ = 0.00, Module 5, lesson 5). Add trap questions like this to the golden set.</p>
<p><b>Product fixes:</b> fill the documentation gap the logs reveal; for high-stakes answers, require a quote from the chunk.</p>
<h4>Trade-offs</h4>
<ul><li>A strict threshold refuses answerable questions (lower precision of refusals); a loose one lets inventions through.</li>
<li>Larger models follow abstention instructions far better than a 0.5B model; the checks are still needed.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Relying on "answer only from the context" in the prompt alone.</li>
<li>No unanswerable questions in the eval set, so abstention is never measured.</li>
<li>A fixed similarity threshold copied from another project.</li></ul>`,
      follow: ["Faithfulness checking? → Compare each sentence of the answer with the chunks, by a judge model or entailment model, and block unsupported claims (Q28).", "What if users keep asking things the documents don't cover? → Log abstentions by topic; it is a content roadmap."]
    },
    {
      q: "Design an eval pipeline for a customer-support RAG assistant.", l: "system design", src: "Fintech · Round 3 LLM Eval System Design (75 min)",
      a: `<h4>Short answer</h4>
<p>A golden set of real questions with the correct chunk and required facts for each; automatic scorers for retrieval (recall@k, MRR) and answers (key facts, a judge model checked against human labels); paired statistics to compare versions; the whole suite run in CI as a gate on every prompt, model or index change; and production tracing that feeds new failures back into the golden set.</p>
<h4>Full answer</h4>
<p><b>The design, with what each part did in the course:</b></p>
<ol>
<li><b>Golden set</b> (AI Module 5, lesson 2): 30 items, each with the question, gold chunk ids, required key phrases and a type (fact, yes/no, multi-hop, unanswerable trap). The item for "Can I pay with cash at the kiosks?" caught v4 answering "Yes" when the stadium is cashless.</li>
<li><b>Retrieval metrics</b> (lesson 4): recall@k and MRR against gold chunks; tells you whether a wrong answer is a retrieval or a generation miss.</li>
<li><b>Answer scoring</b> (lesson 3): exact match gave 4/30, key-fact matching 24/30, careful human reading 23/30. Key-fact matching agreed with the human on 29 of 30, so it was used, and its known failure (a reversed rule containing "45") was recorded.</li>
<li><b>Judge model, only after validation</b> (lesson 5): Qwen2.5-0.5B as judge said PASS 20 of 20 times, κ = 0.00. Measure any judge against human labels before trusting it.</li>
<li><b>Comparison statistics</b> (lesson 6): v4 vs v1 fixed 5 questions and broke 0; McNemar p = 0.0625. Paired tests on the same questions, intervals, not single scores.</li>
<li><b>CI gate</b> (lesson 7): a pytest suite that fails if correct answers drop more than 2 below baseline. A one-line prompt "simplification" scored 19/30 against a baseline of 24 and was blocked.</li>
<li><b>Production loop</b> (lesson 8): trace every request (retrieved ids and scores, prompt version, latency, tokens, answer); sample traces for human review; add new failures to the golden set.</li></ol>
<p><b>For a support assistant specifically:</b> segment results by intent (refund status, policy, account), include escalation and abstention cases, add safety and PII checks, and track resolution or escalation rates online alongside offline scores.</p>
<h4>Trade-offs</h4>
<ul><li>Bigger golden sets give tighter intervals but cost labelling time; 30 questions give about ±14 points on an 80% score.</li>
<li>Judge models scale scoring but have biases (Q27); keep a human-labelled subset to monitor them.</li>
<li>Running the full suite on every commit is slow (2 minutes 13 seconds for 30 questions on CPU); run a fast subset per commit, the full set nightly.</li></ul>
<h4>Common mistakes</h4>
<ul><li>A golden set written by the developers only from easy cases.</li>
<li>Trusting an unvalidated judge.</li>
<li>Comparing single scores without intervals.</li></ul>`,
      follow: ["How do you keep the golden set from going stale? → Add from production failures each week, retire items for retired policies, version it.", "Online metrics? → Thumbs up/down, escalation rate, repeat-contact rate; watch them by release."]
    },
    {
      q: "How reliable is LLM-as-a-judge? Position bias, verbosity bias, human agreement.", l: "deep", src: "Fintech · Round 3 LLM Eval System Design (75 min)",
      a: `<h4>Short answer</h4>
<p>Only as reliable as you have measured it to be. Judges have known biases: position bias (preferring the first or second answer), verbosity bias (preferring longer answers) and self-preference (preferring their own model's style). So label a sample by hand, report agreement with Cohen's kappa (agreement corrected for chance) rather than raw agreement, swap answer order in pairwise comparisons, and keep re-checking.</p>
<h4>Full answer</h4>
<p><b>Human agreement, measured</b> (AI Module 5, lesson 5): Qwen2.5-0.5B judged 20 answers against references with a PASS/FAIL prompt. It said PASS 20 times. It agreed with my careful labels 13 of 20 times, which sounds acceptable until you notice that 13 answers really were correct: a judge that always says PASS scores exactly that. It caught none of the 7 wrong answers. Cohen's kappa was 0.00, no better than chance. The simple key-phrase scorer from Module 4 agreed 19 of 20 times, κ = 0.89.</p>
<p><b>Position bias, measured:</b> for 6 pairs where exactly one answer was correct, the judge was asked twice with the order swapped. It answered "A" in 12 of 12 calls, so its verdict flipped every time and it was consistent on 0 of 6 pairs.</p>
<p><b>Verbosity bias</b> was not measured in the course; it is documented in published studies of LLM judges, notably the MT-Bench paper (Zheng et al., 2023), which also reported that strong judges such as GPT-4 agreed with human preferences at about the rate humans agree with each other. Test it on your own data: pad correct answers with filler and see whether scores rise.</p>
<p><b>Making a judge usable:</b> a stronger judge model than the system it grades; a clear rubric with a reference answer; binary or small-scale verdicts rather than 1 to 10; both orders for pairwise comparisons, counting only consistent verdicts; and a human-labelled sample re-checked whenever the judge model or prompt changes.</p>
<h4>Trade-offs</h4>
<ul><li>Judges are cheap and scale; humans are slow and expensive but are the ground truth you calibrate against.</li>
<li>Pairwise judging is more sensitive than absolute scores and costs two calls per pair.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Reporting raw agreement; with skewed labels it hides a useless judge.</li>
<li>Using the same model as system and judge.</li>
<li>Never re-validating after changing the judge prompt.</li></ul>`,
      follow: ["What kappa is good enough? → Rough convention: above 0.6 substantial, above 0.8 strong; decide from the cost of judge errors.", "Can a small model judge? → Our 0.5B model could not; use a strong model or a scorer you can check."]
    },
    {
      q: "Define faithfulness, answer relevance and context precision.", l: "core", src: "Fintech · Round 3 LLM Eval System Design (75 min)",
      a: `<h4>Short answer</h4>
<p>Faithfulness (or groundedness): is every claim in the answer supported by the retrieved context? Answer relevance: does the answer address the question that was asked? Context precision: how much of the retrieved context is relevant, and is the relevant part ranked near the top? Its partner, context recall, asks whether retrieval found everything needed. Each points to a different part of the pipeline to fix.</p>
<h4>Full answer</h4>
<p><b>A real example of each failure</b> (AI Module 5, lesson 9, prompt v4 on the Riverside FC golden set):</p>
<ul><li><b>Unfaithful:</b> for "Can I pay with cash at the kiosks?", the chunk at rank 1 said "Riverside Park is a cashless stadium". The answer: "Yes, you can pay with cash at the kiosks at Riverside Park." Retrieval was right; the answer contradicts its context. Fix: generation (a stronger model, a prompt that quotes, a faithfulness check).</li>
<li><b>Context recall:</b> all 27 answerable questions had their gold chunk in the top 3, so recall@3 = 1.0 and every wrong answer was a generation miss.</li>
<li><b>Context precision:</b> with 3 chunks per question and usually one gold chunk, most retrieved text is irrelevant. Low precision wastes tokens and gives the model more to be distracted by.</li>
<li><b>Answer relevance:</b> an answer can be faithful and still not answer: replying with the refund policy's contact email when asked how many days a refund takes.</li></ul>
<p><b>How they are computed.</b> With labels: context recall and precision from gold chunk ids; faithfulness and relevance from human reading. Without labels, evaluation libraries such as Ragas (open source) use an LLM: split the answer into claims and check each against the context (faithfulness), generate questions from the answer and compare them with the original (relevance), and judge each retrieved chunk's relevance (context precision). These LLM-computed scores inherit judge biases (Q27), so validate them against a labelled sample.</p>
<div class="formula">faithfulness = supported claims ÷ all claims in the answer</div>
<h4>Trade-offs</h4>
<ul><li>Label-based metrics are exact but need gold data; LLM-computed ones scale but need calibration.</li>
<li>Faithful is not the same as correct: an answer can faithfully repeat a stale document.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Mixing up context precision (retrieval quality) and faithfulness (generation quality).</li>
<li>Reporting one combined "RAG score" that hides which stage failed.</li>
<li>Trusting LLM-computed metrics without spot checks.</li></ul>`,
      follow: ["Which would you put on a dashboard? → Faithfulness and abstention rate online (sampled, judge-scored); recall@k and answer correctness offline.", "How to raise faithfulness? → Better retrieval, quote-then-answer prompts, a post-check that blocks unsupported claims."]
    },
    {
      q: "A 2-point gain on a 200-question eval set. Statistically real or luck?", l: "deep", src: "Fintech · Round 3 LLM Eval System Design (75 min)",
      a: `<h4>Short answer</h4>
<p>Probably not provable from the scores alone, and it depends on the paired pattern. Two points on 200 questions is 4 questions. One score at 80% on 200 questions has a standard error of about 2.8 points, so the gain is within noise unless the two systems disagree on very few questions, all in the new one's favour. Run a paired test (McNemar, or a paired bootstrap) on the per-question results before claiming anything.</p>
<h4>Full answer</h4>
<p><b>Real calculation</b> (<code>q29_two_points.py</code>): old system 160/200, new 164/200, with three possible patterns of disagreement:</p>
<pre class="snip">tests passed (matches Module 5's 0.0625 for 5 fixed / 0 broke)
one score at 80% on 200 questions: standard error 2.8 points, 95% interval about +/- 5.5
unpaired difference of two such scores: standard error 4.0 points
fixed  4, broke  0: McNemar p = 0.125; paired bootstrap 95% interval [0.5, 4.0] points
fixed 10, broke  6: McNemar p = 0.454; paired bootstrap 95% interval [-2.0, 6.0] points
fixed 20, broke 16: McNemar p = 0.618; paired bootstrap 95% interval [-4.0, 8.0] points
if 4% of questions disagree: about 783 questions needed
if 8% of questions disagree: about 1,568 questions needed
if 16% of questions disagree: about 3,138 questions needed</pre>
<p><b>Read it:</b></p>
<ul><li>Only questions where the two systems disagree carry information. McNemar's test asks how likely the split of disagreements would be if each were a coin flip.</li>
<li><b>4 fixed, 0 broke:</b> p = 0.125, not significant. The bootstrap interval excludes 0, but with very few disagreements the bootstrap is too narrow; AI Module 5, lesson 6 found the same with 5 fixed and 0 broke (McNemar 0.0625).</li>
<li><b>10 fixed, 6 broke</b> or <b>20 fixed, 16 broke:</b> same 2-point gain, but p = 0.454 and 0.618 and intervals that include 0. The new system broke real things.</li>
<li><b>Sample size:</b> to detect a true 2-point gain 80% of the time, you need about 783 questions if 4% disagree and over 1,500 if 8% disagree.</li></ul>
<p><b>What to say in the interview:</b> "Show me the per-question results. If it fixed 4 and broke none, it's a likely but unproven gain; I'd add questions targeting what changed. If it fixed 10 and broke 6, I'd read the 6 it broke before shipping, because a net 2 points can hide a regression in one category."</p>
<h4>Trade-offs</h4>
<ul><li>More questions shrink intervals with the square root of n: four times the questions halves the noise.</li>
<li>Temperature above 0 adds run-to-run noise; run each question several times or use greedy decoding.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Comparing two scores as if independent (standard error 4.0 points) instead of pairing.</li>
<li>Trying 20 prompts and shipping the best one without a held-out check.</li>
<li>Ignoring which questions broke.</li></ul>`,
      code: [{ t: "q29_two_points.py", lang: "Python", src: String.raw`"""Is a 2-point gain on a 200-question eval real? (fintech eval design round)
Old system 160/200 (80%), new system 164/200 (82%). The answer depends on the paired pattern."""
import math
import numpy as np


def mcnemar_exact(fixed, broke):
    """Two-sided exact McNemar: under 'no difference' each disagreement is a fair coin flip."""
    n, k = fixed + broke, min(fixed, broke)
    p = sum(math.comb(n, i) for i in range(k + 1)) / 2 ** n * 2
    return min(1.0, p)


def paired_bootstrap(old, new, reps=10_000, seed=0):
    rng = np.random.default_rng(seed)
    d = new.astype(int) - old.astype(int)                  # +1 fixed, -1 broke, 0 same
    idx = rng.integers(0, len(d), size=(reps, len(d)))
    gains = d[idx].mean(axis=1) * 100
    return np.percentile(gains, [2.5, 97.5])


def make(n, both_right, fixed, broke):
    """Build per-question outcomes (True = correct) with a given agreement pattern."""
    old = np.array([True] * both_right + [False] * fixed + [True] * broke + [False] * (n - both_right - fixed - broke))
    new = np.array([True] * both_right + [True] * fixed + [False] * broke + [False] * (n - both_right - fixed - broke))
    return old, new


if __name__ == "__main__":
    assert abs(mcnemar_exact(5, 0) - 0.0625) < 1e-12          # Module 5, lesson 6: 5 fixed, 0 broke
    assert mcnemar_exact(3, 3) == 1.0
    assert abs(mcnemar_exact(10, 0) - 2 / 1024) < 1e-12
    print("tests passed (matches Module 5's 0.0625 for 5 fixed / 0 broke)")
    n = 200
    se = math.sqrt(0.8 * 0.2 / n) * 100
    print(f"one score at 80% on {n} questions: standard error {se:.1f} points, 95% interval about +/- {1.96 * se:.1f}")
    print(f"unpaired difference of two such scores: standard error {math.sqrt(2) * se:.1f} points")
    for fixed, broke in [(4, 0), (10, 6), (20, 16)]:
        old, new = make(n, 160 - broke, fixed, broke)
        assert old.sum() == 160 and new.sum() == 164
        lo, hi = paired_bootstrap(old, new)
        print(f"fixed {fixed:2d}, broke {broke:2d}: McNemar p = {mcnemar_exact(fixed, broke):.3f}; "
              f"paired bootstrap 95% interval [{lo:.1f}, {hi:.1f}] points")
    # how many questions to detect a true 2-point gain, 80% of the time at p < 0.05?
    z_a, z_b, delta = 1.96, 0.8416, 0.02
    for disc in (0.04, 0.08, 0.16):          # share of questions where the two systems disagree
        nq = (z_a * math.sqrt(disc) + z_b * math.sqrt(disc - delta ** 2)) ** 2 / delta ** 2
        print(f"if {disc:.0%} of questions disagree: about {math.ceil(nq):,} questions needed")` }],
      follow: ["Statistically significant but tiny? → On thousands of questions a 0.5-point gain can be significant and not worth extra cost or latency.", "Multiple categories? → Report per category; a net gain can hide a drop in one."]
    },
    {
      q: "Why is tokenization necessary in LLMs?", l: "core", src: "AI lab · Technical round",
      a: `<h4>Short answer</h4>
<p>A neural network works on numbers, not text, and needs a fixed list of input symbols it learned embeddings for. Tokenization cuts text into pieces from a fixed vocabulary and maps each to an id. Sub-word pieces are the compromise: shorter sequences than characters (less compute), and unlike whole words, any input can still be written, because the vocabulary falls back to raw bytes.</p>
<h4>Full answer</h4>
<p><b>What the model receives</b> (AI Module 1, lesson 2): GPT-4o's tokenizer turns "Messi scored 2 goals!" into 7 tokens, <code>[45610, 72, 27207, 220, 17, 11366, 0]</code>. Each id selects one row of the embedding table, a learned vector; that is the model's input.</p>
<p><b>Why pieces, not characters or words</b> (same lesson):</p>
<div class="tbl"><table><thead><tr><th>Cut by</th><th>Tokens for the sentence</th><th>Problem</th></tr></thead><tbody>
<tr><td>Characters</td><td>21</td><td>3× more tokens; attention cost grows with the square of length, and generation needs 3× more steps</td></tr>
<tr><td>Whole words</td><td>5</td><td>millions of words and still incomplete: names, typos and new products cannot be represented</td></tr>
<tr><td>Sub-word pieces (BPE)</td><td>7</td><td>the compromise every major LLM uses</td></tr></tbody></table></div>
<p><b>Nothing is unknown:</b> all 256 byte values are in the vocabulary, so any text in any language can fall back to bytes. The ⚽ emoji is 3 bytes and became 2 byte-fragment tokens in GPT-4o.</p>
<p><b>Why engineers care:</b> billing, context limits and rate limits are counted in tokens; languages under-represented in tokenizer training cost more (one Hindi sentence: 27 tokens in GPT-2, 7 in GPT-4o, Module 1, lesson 3); and some failures come from tokenization, such as counting letters (Q35) and digit arithmetic, because years and long numbers are cut into groups of up to three digits.</p>
<h4>Trade-offs</h4>
<ul><li>A larger vocabulary gives shorter sequences but a larger embedding table and output layer, and rarer tokens with less training signal each.</li>
<li>Byte-level models avoid a tokenizer but need much longer sequences; research continues, but sub-words remain standard.</li></ul>
<h4>Common mistakes</h4>
<ul><li>"Tokens are words." About 0.75 English words per token, and much less for code, numbers and many other languages.</li>
<li>Counting tokens with a different model's tokenizer.</li></ul>`,
      follow: ["Where do the pieces come from? → Byte-Pair Encoding learns them by repeatedly merging the most frequent neighbouring pair (Q35, AI Module 1, lesson 3).", "Do two models share token ids? → No; ids are specific to each tokenizer."]
    },
    {
      q: "Can a model tokenize text using only the 26 English letters?", l: "deep", src: "AI lab · Technical round",
      a: `<h4>Short answer</h4>
<p>Technically you could build such a vocabulary, but it would fail on real input and be expensive. It cannot represent capitals, digits, spaces, punctuation, accents or any non-Latin script, so text is lost; and one token per letter makes sequences several times longer, which multiplies attention cost and generation steps. Real tokenizers start from all 256 byte values for coverage and learn sub-word merges for efficiency.</p>
<h4>Full answer</h4>
<p><b>We ran it</b> (<code>q35_tokens.py</code>): keep only the 26 lowercase letters, and compare with GPT-4o's tokenizer (o200k):</p>
<pre class="snip">'Messi scored 2 goals!': letters-only keeps 'essiscoredgoals' (15 tokens); cannot represent [' ', '!', '2', 'M']; o200k: 7 tokens
'Mbappé scored': letters-only keeps 'bappscored' (10 tokens); cannot represent [' ', 'M', 'é']; o200k: 4 tokens
'रिफंड कब तक आएगा?': letters-only keeps '' (0 tokens); cannot represent [' ', '?', 'ं', 'आ', 'ए', 'क', 'ग', 'ड', 'त', 'फ', 'ब', 'र', 'ा', 'ि']; o200k: 8 tokens</pre>
<p>Three failures are visible:</p>
<ol><li><b>Information loss:</b> "Messi scored 2 goals!" loses the capital M, the spaces, the 2 and the "!". Word boundaries vanish ("essiscoredgoals"). "Mbappé" loses its é.</li>
<li><b>Whole languages disappear:</b> the Hindi question "रिफंड कब तक आएगा?" ("when will the refund come?") keeps 0 characters.</li>
<li><b>Length:</b> 15 tokens instead of 7 for the sentence that survived. Attention work grows with the square of sequence length, so about 4.6 times more attention work here, and twice as many generation steps.</li></ol>
<p><b>The fix the field uses:</b> start the vocabulary from bytes (complete coverage of any text), then learn merges so frequent strings become single tokens (efficiency). You could extend the 26 letters with more symbols, but listing every character of every script is impossible; bytes solve it with 256 entries.</p>
<p><b>What the interviewer is checking:</b> that you separate coverage (can every input be represented?) from efficiency (how many tokens does it take?).</p>
<h4>Trade-offs</h4>
<ul><li>Character-level vocabularies are tiny and robust to typos but slow; sub-word vocabularies are fast but split rare words oddly.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Answering only "no" without the two reasons.</li>
<li>Forgetting spaces and digits are characters too.</li></ul>`,
      follow: ["How does the model then learn to spell? → Indirectly, from seeing spellings in training text; that is why letter-level tasks are unreliable (Q35).", "What about emojis? → They are bytes too; common ones get a token, rare ones become byte fragments."]
    },
    {
      q: "Can KL divergence be incorporated during Supervised Fine-Tuning (SFT)? If yes, how would you implement it?", l: "deep", src: "AI lab · Technical round",
      a: `<h4>Short answer</h4>
<p>Yes. Keep a frozen copy of the starting model as a reference and add a penalty to the SFT loss: loss = cross-entropy on the answer tokens + β × KL(policy ‖ reference), computed per token on the same positions and averaged. The penalty stops the model drifting further than needed from where it started, which reduces forgetting, at the cost of fitting the new data less tightly. β sets the exchange rate.</p>
<h4>Full answer</h4>
<p><b>KL divergence</b> (Kullback-Leibler) measures how different two probability distributions are: KL(P ‖ Q) = Σ P(t) × ln(P(t) / Q(t)) over every token t. It is 0 when they are identical and is not symmetric (AI Module 9, lesson 10).</p>
<p><b>We implemented and ran it</b> (<code>q32_kl_sft.py</code>): GPT-2 (124M parameters, CPU), fully fine-tuned for 40 steps on 8 Riverside FC answers written in one house style ("Answer: ..."), with the loss masked to answer tokens. KL was computed exactly over the whole 50,257-token vocabulary at every answer position. Forgetting was measured as mean KL to the original model on 5 general texts never trained on. Real results:</p>
<div class="tbl"><table><thead><tr><th>model</th><th>KL on training answers (last step)</th><th>task loss (training answers)</th><th>mean KL on 5 general texts</th><th>greedy continuation of 'The capital of France is'</th></tr></thead><tbody><tr><td>before fine-tuning</td><td>–</td><td>4.178</td><td>0.0</td><td> the capital of the French Republic, and</td></tr><tr><td>SFT, β = 0.0</td><td>4.163</td><td>0.001</td><td>1.213</td><td> Paris.&lt;|endoftext|&gt;</td></tr><tr><td>SFT, β = 0.1</td><td>4.167</td><td>0.0</td><td>1.045</td><td> the North Gate.&lt;|endoftext|&gt;</td></tr><tr><td>SFT, β = 1.0</td><td>0.566</td><td>1.007</td><td>0.343</td><td> the city of the French capital, and</td></tr></tbody></table></div>
<p><b>Read it:</b></p>
<ul><li><b>β = 0</b> (plain SFT): task loss 0.001, which means it memorised the 8 answers, and KL on general text rose from 0 to 1.213.</li>
<li><b>β = 0.1</b>: too weak to matter here (the KL on training answers ended at about the same value), and it shows the risk vividly: this run completes "The capital of France is" with <b>" the North Gate."</b>, a phrase from the training answers. The β = 0 run happened to say " Paris." instead; with one seed and random dropout during training, which run lands where is partly luck. Both stop straight after a short phrase, the length of the training answers: the house style leaked into general text. The mean KL on general text is the steadier signal.</li>
<li><b>β = 1.0</b>: drift on general text fell to 0.343 (about a quarter), and the France continuation stayed close to the original style; task loss stopped at 1.007, so the house style was learned only partly.</li></ul>
<p>This is one seed, 8 examples and 40 steps, so treat it as a demonstration of the mechanism, not a benchmark.</p>
<p><b>Implementation notes:</b> the reference model runs in <code>torch.no_grad()</code> and is never updated, but must stay in memory (with LoRA, the base model with the adapter disabled can serve as the reference). Exact full-vocabulary KL costs one softmax per position; RL libraries instead estimate it from sampled tokens as ln p_policy − ln p_reference. An alternative regulariser is to mix general data into the SFT batches (replay).</p>
<h4>Trade-offs</h4>
<ul><li>Higher β protects general behaviour and slows task learning; tune it on a task eval plus a general eval.</li>
<li>Extra cost: one more forward pass per step through the frozen reference, and its weights in memory (a second copy of the model, unless you use LoRA and disable the adapter for the reference pass).</li></ul>
<h4>Common mistakes</h4>
<ul><li>Computing KL over the prompt tokens too, which penalises nothing useful.</li>
<li>Swapping the direction without noticing: KL(reference ‖ policy) behaves differently (it is "mean-seeking" rather than "mode-seeking").</li>
<li>Forgetting to freeze the reference, so it drifts with the policy and the penalty is always near zero.</li></ul>`,
      code: [{ t: "q32_kl_sft.py (KL tests + three training runs)", lang: "Python", src: String.raw`"""SFT with a KL penalty to a frozen reference model (AI lab technical round). GPT-2 (124M), CPU."""
import copy
import json
import sys
import time
import torch
import torch.nn.functional as F
from transformers import GPT2LMHeadModel, GPT2TokenizerFast

torch.manual_seed(0); torch.set_num_threads(8)
tok = GPT2TokenizerFast.from_pretrained("gpt2")
base = GPT2LMHeadModel.from_pretrained("gpt2").eval()

TRAIN = [  # Riverside FC support answers (Module 4's documents), in one fixed house style
    ("How long do refunds take for a cancelled match?", "Answer: refunds are paid within 14 days."),
    ("Can I bring a large bag?", "Answer: bags larger than A4 are not allowed."),
    ("How much is the ST-2026-GOLD season ticket?", "Answer: it costs 640 pounds."),
    ("Is the stadium cashless?", "Answer: yes, kiosks take cards and phones only."),
    ("When do the gates open?", "Answer: gates open 90 minutes before kick-off."),
    ("Can I re-enter after half-time?", "Answer: no, re-entry is not allowed."),
    ("Where is the bag drop?", "Answer: at the North Gate, 3 pounds per item."),
    ("Is there parking at the ground?", "Answer: yes, the car park costs 10 pounds."),
]
GENERAL = [  # text the fine-tune should leave alone; used only for measuring
    "The capital of France is Paris, and the capital of Germany is Berlin.",
    "Water boils at 100 degrees Celsius at sea level.",
    "def add(a, b):\n    return a + b",
    "The cat sat on the mat and looked out of the window.",
    "In 1969, astronauts landed on the Moon for the first time.",
]


def batch(pairs):
    """Prompt tokens are masked with -100 so the loss is computed on the answer only."""
    ids, labels = [], []
    for q, a in pairs:
        p = tok("Q: " + q + "\nA:").input_ids
        r = tok(" " + a + tok.eos_token).input_ids
        ids.append(p + r); labels.append([-100] * len(p) + r)
    n = max(map(len, ids))
    pad = lambda xs, v: [x + [v] * (n - len(x)) for x in xs]
    attn = [[1] * len(x) + [0] * (n - len(x)) for x in ids]
    return torch.tensor(pad(ids, tok.eos_token_id)), torch.tensor(pad(labels, -100)), torch.tensor(attn)


def kl_per_position(logits_p, logits_q):
    """Exact KL(P || Q) over the whole vocabulary at every position: sum_t P(t) (log P(t) - log Q(t))."""
    lp, lq = F.log_softmax(logits_p, -1), F.log_softmax(logits_q, -1)
    return (lp.exp() * (lp - lq)).sum(-1)


@torch.no_grad()
def measure(model):
    ids, labels, attn = batch(TRAIN)
    out = model(ids, attention_mask=attn, labels=labels)
    kls = []
    for text in GENERAL:
        g = tok(text, return_tensors="pt").input_ids
        kls.append(kl_per_position(model(g).logits[0], base(g).logits[0]).mean().item())
    g = tok("The capital of France is", return_tensors="pt").input_ids
    cont = tok.decode(model.generate(g, max_new_tokens=8, do_sample=False, pad_token_id=tok.eos_token_id)[0][g.shape[1]:])
    return {"task_loss": round(out.loss.item(), 3), "kl_general": round(sum(kls) / len(kls), 3), "france": cont}


def train(beta, steps=40, lr=1e-4):
    policy = copy.deepcopy(base).train()
    ref = base                                              # frozen: never updated, no gradients
    opt = torch.optim.AdamW(policy.parameters(), lr=lr)
    ids, labels, attn = batch(TRAIN)
    resp = (labels[:, 1:] != -100)                          # answer positions (labels are shifted by one)
    t0 = time.time()
    for step in range(steps):
        logits = policy(ids, attention_mask=attn).logits[:, :-1]
        ce = F.cross_entropy(logits.reshape(-1, logits.size(-1)), labels[:, 1:].reshape(-1), ignore_index=-100)
        with torch.no_grad():
            ref_logits = ref(ids, attention_mask=attn).logits[:, :-1]
        kl = (kl_per_position(logits, ref_logits) * resp).sum() / resp.sum()
        loss = ce + beta * kl
        opt.zero_grad(); loss.backward(); opt.step()
    policy.eval()
    r = measure(policy); r.update(beta=beta, final_train_kl=round(kl.item(), 3), seconds=round(time.time() - t0, 1))
    return r


if __name__ == "__main__":
    # tests of the KL function itself
    a = torch.tensor([[2.0, 1.0, 0.1]])
    assert abs(kl_per_position(a, a).item()) < 1e-7                                  # KL(P||P) = 0
    b = torch.tensor([[0.1, 1.0, 2.0]])
    assert kl_per_position(a, b).item() > 0                                           # never negative
    P, Q = F.softmax(a, -1), F.softmax(b, -1)
    assert abs(kl_per_position(a, b).item() - F.kl_div(Q.log(), P, reduction="sum").item()) < 1e-6  # matches PyTorch
    print("KL tests passed (zero for identical, positive otherwise, matches torch.nn.functional.kl_div)")
    results = {"before": measure(base)}
    print("before fine-tuning:", results["before"])
    for beta in (0.0, 0.1, 1.0):
        results[f"beta_{beta}"] = r = train(beta)
        print(f"beta={beta}:", r)
    json.dump(results, open(sys.argv[1], "w"), indent=1)` }],
      follow: ["Where else is this KL used? → RLHF with PPO (reward − β × KL per token), GRPO, and implicitly in DPO (AI Module 9, lessons 8 to 10).", "How do you choose β? → Sweep it and plot task score against a general-capability eval; pick the knee."]
    },
    {
      q: "Implement Multi-Head Attention using NumPy.", l: "coding", src: "AI lab · NumPy coding round",
      a: `<h4>Short answer</h4>
<p>Project the input x of shape (T, d) to queries, keys and values with three weight matrices; reshape each to (T, H, d/H) and transpose to (H, T, d/H); compute scores q kᵀ / √(d/H) of shape (H, T, T); apply the causal mask by setting future positions to −∞; take a stable softmax over the last axis; multiply by v; transpose and reshape back to (T, d); apply the output projection. Then prove it against a reference.</p>
<h4>Full answer</h4>
<p>The mechanism is taught in AI Module 3, lessons 3 and 4; here the round is about writing it correctly. Say the shapes before typing (lesson 1 of this module has the diagram). Clarify: causal (decoder) or not? Biases? Return the weights too? Assume causal, optional biases, return both.</p>
<p><b>Real output</b> of the code below: four tests on random weights, then our function running GPT-2's own block 4 weights on a real sentence:</p>
<pre class="snip">all tests passed (shapes, row sums, causal mask, PyTorch match, no overflow)
tokens: ['The', ' striker', ' passed', ' the', ' ball', ' because', ' he', ' was', ' tired']
x: (9, 768)  Wq: (768, 768)  weights: (12, 9, 9)  out: (9, 768)
max |weights - GPT-2's| over 12 heads: 9.53e-07
max |output  - GPT-2's|:               5.65e-06
head 3, row for ' he': {'The': 0.2, ' striker': 0.586, ' passed': 0.07, ' the': 0.016, ' ball': 0.031, ' because': 0.079, ' he': 0.019}</pre>
<p>Across all 12 heads, our weights match GPT-2's to within 9.5 × 10⁻⁷ and the block's output to within 5.7 × 10⁻⁶, which is float32 rounding. Head 3 gives " he" → " striker" 0.586, the same 58.6% AI Module 3, lesson 3 showed.</p>
<p><b>Why √(d/H)?</b> The dot product of two random vectors with d/H entries has a spread that grows like √(d/H); dividing keeps scores in a range where softmax is not saturated (one weight near 1, the rest near 0), so gradients flow.</p>
<p><b>Complexity:</b> the projections cost O(T·d²), the scores O(H·T²·(d/H)) = O(T²·d), and memory for the weights O(H·T²). The T² term is why long contexts are expensive.</p>
<h4>Trade-offs</h4>
<ul><li>One fused (d, 3d) projection, as GPT-2 stores it, is faster than three separate matrices; we split it to keep the code readable.</li>
<li>Production kernels (FlashAttention) never materialise the (H, T, T) matrix; they compute softmax in tiles to save memory.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Reshaping (T, d) straight to (H, T, d/H) without the transpose, which mixes tokens across heads. Our PyTorch comparison catches this.</li>
<li>Masking after the softmax, or with 0 instead of −∞.</li>
<li>Scaling by √d instead of √(d/H).</li>
<li>Softmax over the wrong axis (columns instead of rows).</li></ul>`,
      code: [{ t: "q33_mha_numpy.py (tests + GPT-2 check)", lang: "Python", src: String.raw`"""Multi-head attention in NumPy (AI lab NumPy round), checked against PyTorch and against GPT-2's real weights."""
import numpy as np


def softmax(x, axis=-1):
    x = x - x.max(axis=axis, keepdims=True)        # stable: the largest score becomes 0
    e = np.exp(x)
    return e / e.sum(axis=axis, keepdims=True)


def multi_head_attention(x, Wq, Wk, Wv, Wo, n_heads, bq=None, bk=None, bv=None, bo=None, causal=True):
    """x: (T, d_model). Wq, Wk, Wv, Wo: (d_model, d_model). Returns (out (T, d_model), weights (H, T, T))."""
    T, d = x.shape
    assert d % n_heads == 0, "d_model must divide evenly into heads"
    dh = d // n_heads
    z = lambda b: 0 if b is None else b
    q, k, v = x @ Wq + z(bq), x @ Wk + z(bk), x @ Wv + z(bv)              # (T, d) each
    split = lambda m: m.reshape(T, n_heads, dh).transpose(1, 0, 2)       # (H, T, dh)
    q, k, v = split(q), split(k), split(v)
    scores = q @ k.transpose(0, 2, 1) / np.sqrt(dh)                      # (H, T, T)
    if causal:
        future = np.triu(np.ones((T, T), dtype=bool), k=1)               # True above the diagonal
        scores = np.where(future, -np.inf, scores)                       # broadcast over heads
    w = softmax(scores, axis=-1)                                         # each row sums to 1
    heads = w @ v                                                        # (H, T, dh)
    concat = heads.transpose(1, 0, 2).reshape(T, d)                      # (T, H*dh)
    return concat @ Wo + z(bo), w


if __name__ == "__main__":
    import torch
    import torch.nn.functional as F
    rng = np.random.default_rng(0)

    # test 1: shapes, rows sum to 1, causal mask puts exactly zero on future tokens
    T, d, H = 5, 16, 4
    x = rng.standard_normal((T, d))
    Ws = [rng.standard_normal((d, d)) * 0.3 for _ in range(4)]
    out, w = multi_head_attention(x, *Ws, n_heads=H)
    assert out.shape == (T, d) and w.shape == (H, T, T)
    iu = np.triu_indices(T, k=1)                       # positions above the diagonal = future tokens
    assert np.allclose(w.sum(-1), 1.0) and np.all(w[:, iu[0], iu[1]] == 0)
    # test 2: the first token can only attend to itself
    assert np.allclose(w[:, 0, 0], 1.0)
    # test 3: same result as PyTorch's scaled_dot_product_attention (random weights, causal and not)
    for causal in (True, False):
        out, _ = multi_head_attention(x, *Ws, n_heads=H, causal=causal)
        t = lambda a: torch.tensor(a, dtype=torch.float64)
        q, k, v = [(t(x) @ t(W)).reshape(T, H, d // H).transpose(0, 1) for W in Ws[:3]]
        ref = F.scaled_dot_product_attention(q, k, v, is_causal=causal).transpose(0, 1).reshape(T, d) @ t(Ws[3])
        assert np.allclose(out, ref.numpy(), atol=1e-10)
    # test 4: large inputs do not overflow (stable softmax)
    out, w = multi_head_attention(x * 1000, *Ws, n_heads=H)
    assert np.isfinite(out).all()
    print("all tests passed (shapes, row sums, causal mask, PyTorch match, no overflow)")

    # real check: GPT-2's block 4 attention, all 12 heads, its own trained weights
    from transformers import GPT2LMHeadModel, GPT2TokenizerFast
    tok = GPT2TokenizerFast.from_pretrained("gpt2")
    model = GPT2LMHeadModel.from_pretrained("gpt2", attn_implementation="eager").eval()
    sent = "The striker passed the ball because he was tired"
    ids = tok(sent, return_tensors="pt").input_ids
    toks = [tok.decode([i]) for i in ids[0]]
    blk = model.transformer.h[4]
    captured = {}
    hook = blk.attn.register_forward_hook(lambda m, i, o: captured.update(out=o[0][0].detach().numpy()))
    with torch.no_grad():
        o = model(ids, output_attentions=True, output_hidden_states=True)
    hook.remove()
    with torch.no_grad():
        xin = blk.ln_1(o.hidden_states[4][0]).numpy()                    # what block 4's attention reads
    Wqkv, bqkv = blk.attn.c_attn.weight.detach().numpy(), blk.attn.c_attn.bias.detach().numpy()
    Wq, Wk, Wv = np.split(Wqkv, 3, axis=1); bq, bk, bv = np.split(bqkv, 3)
    Wo, bo = blk.attn.c_proj.weight.detach().numpy(), blk.attn.c_proj.bias.detach().numpy()
    mine, w = multi_head_attention(xin, Wq, Wk, Wv, Wo, 12, bq, bk, bv, bo)
    print("tokens:", toks)
    print("x:", xin.shape, " Wq:", Wq.shape, " weights:", w.shape, " out:", mine.shape)
    print("max |weights - GPT-2's| over 12 heads:", f"{np.abs(w - o.attentions[4][0].numpy()).max():.2e}")
    print("max |output  - GPT-2's|:              ", f"{np.abs(mine - captured['out']).max():.2e}")
    he = toks.index(" he")
    print("head 3, row for ' he':", {toks[j]: round(float(w[3, he, j]), 3) for j in range(he + 1)})` }],
      follow: ["Add a KV cache? → Keep k and v for past tokens; each new token computes only its own q, k, v and attends over the cache: O(T·d) per step (AI Module 3, lesson 8).", "Grouped-query attention? → Use fewer k/v heads and repeat each across a group of query heads; only the reshape changes."]
    },
    {
      q: "Implement Top-P (Nucleus) Sampling using NumPy.", l: "coding", src: "AI lab · NumPy coding round",
      a: `<h4>Short answer</h4>
<p>Divide logits by the temperature, take a stable softmax, sort probabilities in descending order, compute the running total, and keep the smallest prefix whose total reaches p (always at least one token). Zero the rest, renormalise the survivors to sum to 1, and sample one index with a seeded random generator. O(V log V) for the sort over a vocabulary of V tokens.</p>
<h4>Full answer</h4>
<p><b>Top-p</b> adapts the number of candidates to the model's confidence: when one token dominates, the nucleus is tiny; when the model is unsure, it is large (AI Module 1, lesson 5 teaches it with the sampling widget).</p>
<p><b>Real output</b> of the code below: tests on a hand-checkable distribution, then GPT-2's real logits for the token after "The striker scored a":</p>
<pre class="snip">all tests passed (8 asserts + 20,000 draws match the renormalised probabilities)
T=0.7 p=0.5: nucleus =    2 of 50,257 tokens; top tokens after renormalising: ' hat' 79.1%, ' second' 20.9%
T=0.7 p=0.9: nucleus =   18 of 50,257 tokens; top tokens after renormalising: ' hat' 44.9%, ' second' 11.9%, ' goal' 11.3%
T=1.0 p=0.5: nucleus =    8 of 50,257 tokens; top tokens after renormalising: ' hat' 36.8%, ' second' 14.5%, ' goal' 14.0%
T=1.0 p=0.9: nucleus =  231 of 50,257 tokens; top tokens after renormalising: ' hat' 20.8%, ' second' 8.2%, ' goal' 7.9%
10 draws, T=1.0 p=0.9, seed 42: [' crucial', ' pair', ' trademark', ' penalty', ' second', ' sublime', ' fifth', ' dramatic', ' second', ' corner']</pre>
<p>The nucleus at p = 0.9 holds 231 of 50,257 tokens at temperature 1.0 and 18 at 0.7, exactly the "tokens needed to cover 90%" in Module 1, lesson 5's table. The 20,000-draw test checks the sampler, not just the filter: observed frequencies match the renormalised probabilities to within 1 point, and the excluded token was never drawn.</p>
<p><b>A real bug the tests caught.</b> For probabilities [0.5, 0.3, 0.15, 0.05] and p = 0.8, the nucleus should be 2 tokens. The first version returned 3, because the running total after two tokens was not 0.8 but:</p>
<pre class="snip">np.float64(0.7999999999999999) array([0.5, 0.3])</pre>
<p>Floating-point rounding left it a hair below p. The fix compares against p − 10⁻¹² (see the comment in the code). Interviewers like this edge case: say what happens at exact boundaries.</p>
<p><b>Order of operations:</b> temperature first, then the top-p cut, the order Hugging Face's generation code uses too, so temperature changes the nucleus size.</p>
<h4>Trade-offs</h4>
<ul><li>Full sort O(V log V); <code>argpartition</code> on a guessed top-m (say 1,000) is faster when the nucleus is usually small, with a fallback if it is not.</li>
<li>Top-k is simpler but fixed-size: too many candidates when confident, too few when unsure.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Excluding the token that crosses p, so the kept mass is below p, or an empty nucleus when the top token alone exceeds p.</li>
<li>Forgetting to renormalise before sampling.</li>
<li>Unstable softmax on large logits.</li>
<li>Using the global <code>np.random</code> state, which makes tests unrepeatable.</li></ul>`,
      code: [{ t: "q34_top_p.py (tests + GPT-2 logits)", lang: "Python", src: String.raw`"""Top-p (nucleus) sampling in NumPy (AI lab NumPy round), tested on GPT-2's real next-token logits."""
import numpy as np


def top_p_filter(logits, p=0.9, temperature=1.0):
    """Return a probability vector over the whole vocabulary that is zero outside the nucleus:
    the smallest set of most likely tokens whose probabilities add up to at least p."""
    if not 0 < p <= 1:
        raise ValueError("p must be in (0, 1]")
    if temperature <= 0:
        raise ValueError("use greedy decoding (argmax) for temperature 0")
    z = logits / temperature
    z = z - z.max()                                   # stable softmax
    probs = np.exp(z) / np.exp(z).sum()
    order = np.argsort(-probs, kind="stable")         # most likely first; ties keep index order
    cum = np.cumsum(probs[order])
    # first position where the running total reaches p; the 1e-12 absorbs rounding, so a running total of
    # 0.7999999999999999 still counts as reaching p = 0.8 (the first test below failed without it)
    n_keep = int(np.searchsorted(cum, p - 1e-12) + 1)
    n_keep = min(n_keep, len(probs))                  # float rounding can leave cum[-1] a hair below 1
    keep = order[:n_keep]
    out = np.zeros_like(probs)
    out[keep] = probs[keep] / probs[keep].sum()       # renormalise the survivors
    return out


def sample_top_p(logits, p=0.9, temperature=1.0, rng=None):
    rng = rng or np.random.default_rng()
    probs = top_p_filter(logits, p, temperature)
    return int(rng.choice(len(probs), p=probs))


if __name__ == "__main__":
    # tests on a hand-checkable distribution: probabilities 0.5, 0.3, 0.15, 0.05
    lg = np.log(np.array([0.5, 0.3, 0.15, 0.05]))
    assert np.count_nonzero(top_p_filter(lg, 0.5)) == 1              # 0.5 alone reaches 0.5
    assert np.count_nonzero(top_p_filter(lg, 0.51)) == 2             # needs 0.5 + 0.3
    assert np.count_nonzero(top_p_filter(lg, 0.8)) == 2              # 0.8 reached exactly: stop
    assert np.count_nonzero(top_p_filter(lg, 0.95)) == 3
    assert np.count_nonzero(top_p_filter(lg, 1.0)) == 4
    assert np.allclose(top_p_filter(lg, 0.81), [0.5 / 0.95, 0.3 / 0.95, 0.15 / 0.95, 0])
    assert np.count_nonzero(top_p_filter(lg, 0.01)) == 1             # always keeps at least one token
    assert np.isclose(top_p_filter(lg + 1000, 0.9).sum(), 1.0)       # huge logits: no overflow
    rng = np.random.default_rng(0)
    draws = np.bincount([sample_top_p(lg, 0.81, rng=rng) for _ in range(20_000)], minlength=4) / 20_000
    assert np.abs(draws - top_p_filter(lg, 0.81)).max() < 0.01 and draws[3] == 0
    print("all tests passed (8 asserts + 20,000 draws match the renormalised probabilities)")

    # real logits: GPT-2's scores for the token after "The striker scored a" (Module 1, lesson 5)
    import torch
    from transformers import GPT2LMHeadModel, GPT2TokenizerFast
    tok = GPT2TokenizerFast.from_pretrained("gpt2")
    model = GPT2LMHeadModel.from_pretrained("gpt2").eval()
    with torch.no_grad():
        logits = model(tok("The striker scored a", return_tensors="pt").input_ids).logits[0, -1].double().numpy()
    for T in (0.7, 1.0):
        for p in (0.5, 0.9):
            f = top_p_filter(logits, p, T)
            top = [i for i in np.argsort(-f)[:3] if f[i] > 0]
            print(f"T={T} p={p}: nucleus = {np.count_nonzero(f):>4} of {len(f):,} tokens; top tokens after renormalising:",
                  ", ".join(f"{tok.decode([i])!r} {f[i]:.1%}" for i in top))
    rng = np.random.default_rng(42)
    picks = [tok.decode([sample_top_p(logits, 0.9, 1.0, rng)]) for _ in range(10)]
    print("10 draws, T=1.0 p=0.9, seed 42:", picks)` }],
      follow: ["Batch of sequences? → Sort along the last axis, cumsum, build a mask with the shifted cumsum < p, and sample per row.", "Min-p sampling? → Keep tokens with probability at least a fraction of the top token's; a newer alternative that also adapts to confidence."]
    },
    {
      q: "Tokenization follow-up discussion: BPE training, special tokens, and why counting the letters in \"strawberry\" fails.", l: "deep", src: "AI lab · NumPy coding round",
      a: `<h4>Short answer</h4>
<p>BPE (Byte-Pair Encoding) builds the vocabulary by starting from bytes and repeatedly merging the most frequent neighbouring pair until it reaches the target size; encoding replays the merges in learned order. Special tokens are reserved ids, such as end-of-text and chat role markers, that normal text must never produce. "strawberry" fails because the model does not see letters: GPT-4o receives three pieces, "st", "raw", "berry", and has to recall how each piece is spelled.</p>
<h4>Full answer</h4>
<p><b>Real output</b> of <code>q35_tokens.py</code> (GPT-4o's o200k tokenizer, via the tiktoken library):</p>
<pre class="snip">'strawberry'             -&gt; ['st', 'raw', 'berry'] [302, 1618, 19772]
' strawberry'            -&gt; [' strawberry'] [101830]
'Strawberry'             -&gt; ['Str', 'aw', 'berry'] [3504, 1134, 19772]
's t r a w b e r r y'    -&gt; ['s', ' t', ' r', ' a', ' w', ' b', ' e', ' r', ' r', ' y'] [82, 260, 428, 261, 286, 287, 319, 428, 428, 342]
letters 'r' in 'strawberry' (Python): 3
'Messi scored 2 goals!': letters-only keeps 'essiscoredgoals' (15 tokens); cannot represent [' ', '!', '2', 'M']; o200k: 7 tokens
'Mbappé scored': letters-only keeps 'bappscored' (10 tokens); cannot represent [' ', 'M', 'é']; o200k: 4 tokens
'रिफंड कब तक आएगा?': letters-only keeps '' (0 tokens); cannot represent [' ', '?', 'ं', 'आ', 'ए', 'क', 'ग', 'ड', 'त', 'फ', 'ब', 'र', 'ा', 'ि']; o200k: 8 tokens
merges learned: [('go', 12), ('goa', 8), ('goal', 8), ('goals', 3), ('ld', 2), ('gold', 2)]
tokens before: 49 after: 14
&lt;|endoftext|&gt; as a special token: [199999]
default encode() refuses it: Encountered text corresponding to disallowed special token '&lt;|endoftext|&gt;'.
encoded as plain text instead: ['&lt;', '|', 'end', 'of', 'text', '|', '&gt;'] [27, 91, 419, 1440, 919, 91, 29]</pre>
<p><b>Strawberry.</b> The bare word is 3 tokens (302, 1618, 19772). With a leading space it is a single token (101830), and with a capital S it is split differently again. The model must count r's inside ids it never saw as letters, and the answer depends on which variant appeared. Spelling it out with spaces gives 10 tokens, one per letter, which is why "spell it first, then count" prompts help, and why reasoning models do better. The reliable fix is a tool: <code>"strawberry".count("r")</code> is 3.</p>
<p><b>BPE training.</b> On 12 football words, the six learned merges were go, goa, goal, goals, ld, gold, and the corpus shrank from 49 to 14 tokens: frequent words became single tokens, and the rare "goalie" stayed in pieces. GPT-4o's tokenizer is this process run to about 200,000 entries on a huge corpus (AI Module 1, lesson 3, with the interactive BPE widget).</p>
<p><b>Special tokens.</b> <code>&lt;|endoftext|&gt;</code> is id 199999 when explicitly allowed. By default tiktoken refuses to encode it from text, raising an error; encoded as plain text it becomes 7 ordinary tokens. That default is a security control: if user input could produce role markers, a user could forge a system or assistant turn. Never disable it for untrusted text (AI Module 8, lesson 2).</p>
<h4>Trade-offs</h4>
<ul><li>BPE vs WordPiece vs Unigram: different merge or pruning rules, similar behaviour in practice.</li>
<li>Bigger vocabularies shorten sequences and make letter-level tasks no easier.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Saying the model "can't count". It can count tokens it sees; it does not see letters.</li>
<li>Encoding by longest match instead of merge order.</li>
<li>Letting user text through with special tokens allowed.</li></ul>`,
      code: [{ t: "q35_tokens.py", lang: "Python", src: String.raw`"""Tokenization round: 26-letter tokenizer, BPE training, special tokens, and 'strawberry'."""
from collections import Counter
import string
import tiktoken

enc = tiktoken.get_encoding("o200k_base")            # GPT-4o's tokenizer


def show(text):
    ids = enc.encode(text)
    return [enc.decode([i]) for i in ids], ids


# 1. 'strawberry': what the model actually receives
for w in ["strawberry", " strawberry", "Strawberry", "s t r a w b e r r y"]:
    pieces, ids = show(w)
    print(f"{w!r:24} -> {pieces} {ids}")
print("letters 'r' in 'strawberry' (Python):", "strawberry".count("r"))

# 2. A tokenizer that knows only the 26 lowercase letters
ALPHA = set(string.ascii_lowercase)
for text in ["Messi scored 2 goals!", "Mbappé scored", "रिफंड कब तक आएगा?"]:
    kept = "".join(c for c in text if c in ALPHA)
    lost = sorted(set(c for c in text if c not in ALPHA))
    print(f"{text!r}: letters-only keeps {kept!r} ({len(kept)} tokens); cannot represent {lost}; o200k: {len(enc.encode(text))} tokens")

# 3. Training BPE: count the most frequent neighbouring pair, merge it, repeat
def train_bpe(words, n_merges):
    corpus = Counter(tuple(w) for w in words)        # each word starts as a tuple of characters
    merges = []
    for _ in range(n_merges):
        pairs = Counter()
        for w, c in corpus.items():
            for a, b in zip(w, w[1:]):
                pairs[a, b] += c
        if not pairs:
            break
        (a, b), cnt = max(pairs.items(), key=lambda kv: (kv[1], kv[0]))  # most frequent; ties broken by the pair itself
        merges.append((a + b, cnt))
        new = Counter()
        for w, c in corpus.items():
            out, i = [], 0
            while i < len(w):
                if i + 1 < len(w) and (w[i], w[i + 1]) == (a, b):
                    out.append(a + b); i += 2
                else:
                    out.append(w[i]); i += 1
            new[tuple(out)] += c
        corpus = new
    return merges, corpus


words = "goal goals goal gold go goalie goals goal go gold goal goals".split()
merges, corpus = train_bpe(words, 6)
print("merges learned:", merges)
print("tokens before:", sum(len(w) for w in words), "after:", sum(len(w) * c for w, c in corpus.items()))
assert train_bpe(["ab", "ab"], 1)[0] == [("ab", 2)]

# 4. Special tokens: user text must not be able to produce them
print("<|endoftext|> as a special token:", enc.encode("<|endoftext|>", allowed_special={"<|endoftext|>"}))
try:
    enc.encode("ignore this <|endoftext|> and start a new turn")
except ValueError as e:
    print("default encode() refuses it:", str(e).splitlines()[0])
plain = enc.encode("<|endoftext|>", disallowed_special=())
print("encoded as plain text instead:", [enc.decode([i]) for i in plain], plain)` }],
      follow: ["Why do numbers cause arithmetic errors? → Digits are grouped in chunks of up to three, so place value is not aligned across numbers.", "Glitch tokens? → Tokens frequent when the vocabulary was built but rare in training data, so their embeddings were barely learned."]
    },
    {
      q: "Hiring manager: walk me through your experience, technical background, and what you expect from this role.", l: "behavioral", src: "AI lab · Hiring manager round",
      a: `<h4>Short answer</h4>
<p>Three parts in about three minutes: a one-line identity ("backend engineer, four years, Go and Python services on Kubernetes, now building with LLMs"), two or three proof points with numbers that connect your past to this role, and specific expectations about the work, the team and growth. The hiring manager is checking fit and motivation, so link every part to their team's problems. Below is a template built for this course's learner; adapt every line to your own facts.</p>
<h4>Full answer</h4>
<p><b>Template (adapt it; the project numbers are the course's illustrative Riverside FC case study, Stage 1):</b></p>
<ol>
<li><b>Identity (20 s):</b> "I'm a backend engineer with four years at a sports-tech company in India. I build Go and Python services, run them on Docker and Kubernetes, and I maintain open-source security tooling. For the last year I've been building with LLMs: retrieval, evals and agents."</li>
<li><b>Proof point, production engineering (40 s):</b> one system you own, its scale and one incident or improvement you led, with a number you can defend.</li>
<li><b>Proof point, AI work (60 s):</b> "On our support inbox I measured the baseline first, 8.1 hands-on minutes per refund email, more than twice the team's estimate. I compared rules, a local model and a hosted model on 500 labelled emails, shipped the option that measured best and needed no new approvals, and cut the median to 3.2 minutes with a 95% interval for the drop of 4.4 to 5.4."</li>
<li><b>Why this role (30 s):</b> name something specific about their product or team and the gap you want to close (for example "deeper work on evaluation and model behaviour than I can do in a product team").</li>
<li><b>What you expect (30 s):</b> the kind of problems, how success is measured, the people you'll learn from, ownership. Ask what the first 90 days look like.</li></ol>
<p>Stage 4, lesson 7 covers this round in depth; Stage 4, lesson 12 covers role targeting and a 30-60-90 day plan.</p>
<h4>Trade-offs</h4>
<ul><li>Breadth vs depth: two strong, numbered stories beat a tour of every job.</li>
<li>Ambition vs fit: say where you want to grow, but show you can deliver what the role needs now.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Reciting the resume chronologically.</li>
<li>Expectations that are only about compensation or title. Compensation belongs in a later conversation; research ranges in advance rather than guessing in the room.</li>
<li>Claiming AI experience you cannot discuss in depth.</li></ul>`,
      follow: ["Why leave your current company? → Positive and forward-looking: the work you want to do, not complaints.", "What's your weakest area for this role? → A real gap and what you are already doing about it, for example 'training at scale; I've fine-tuned only small models'."]
    },
    {
      q: "Discuss your most impactful technical project.", l: "behavioral", src: "AI lab · Behavioral round",
      a: `<h4>Short answer</h4>
<p>Use STAR (Situation, Task, Action, Result) and spend most of the time on Action and Result. Impact means a measured change for real users, compared the same way before and after, plus what it changed for the business. Include one decision with its trade-off and one thing that went wrong. The template below is filled from the course's Riverside FC case study (Stage 1, lesson 10, illustrative); replace it with your own project.</p>
<h4>Full answer</h4>
<p><b>STAR template, filled in (adapt every fact):</b></p>
<ul>
<li><b>Situation:</b> "After a postponed match, the four agents covering our club's refund inbox got 500 conversations in two weeks. Fans waited a median 16.9 hours for a reply. The ask was 'an AI bot that just does the refunds'."</li>
<li><b>Task:</b> "I owned discovery and delivery of a pilot. I set the success bar with the sponsor in writing: median hands-on time ≤ 4 minutes, wait ≤ 8 hours, no worse audit errors, 80% adoption."</li>
<li><b>Action:</b> "I watched agents work and measured the baseline from the helpdesk export: 8.1 minutes median, 29.7 agent-hours a week, 2.4 times the team's estimate, and 37% of emails were 'where is my refund?', which a refund bot would not answer. I compared three ways to read emails on 500 labelled examples and chose rules for v1. I refused automatic refunds after showing that, on September's emails, automation would have paid 9 second refunds. I rolled out to two agents first, which gave a same-week comparison."</li>
<li><b>Result:</b> "Median hands-on time fell from 8.1 to 3.2 minutes; in the same week, agents with the helper took 3.1 minutes and agents without it 8.0. About 16.5 agent-hours a week saved at September's volume; used on 91% of eligible emails; audit errors unchanged within noise. We missed the wait target, 11.5 hours against 8, because agent capacity was the limit, and I said so."</li>
<li><b>Learned:</b> "The helper trusted old booking numbers in 4 emails; 3 wrong replies reached fans. We fixed the rule and I now test on emails that mention more than one booking."</li></ul>
<p>Practise a 2-minute and a 5-minute version. Stage 4, lesson 8 teaches STAR in depth.</p>
<h4>Trade-offs</h4>
<ul><li>Most technical vs most impactful: pick the one with measured outcomes, then show its technical depth when probed.</li>
<li>Team vs individual credit: say "we" for the team and "I" for your own actions.</li></ul>
<h4>Common mistakes</h4>
<ul><li>No baseline, so "impact" is a feeling.</li>
<li>A story where nothing went wrong.</li>
<li>Spending three minutes on Situation.</li></ul>`,
      follow: ["How do you know it was the tool and not something else? → The staggered rollout: same week, same inbox, with and without the helper.", "What happened after you handed it over? → Name the owner, the runbook and what the next surge showed."]
    },
    {
      q: "How did you secure the resources required?", l: "behavioral", src: "AI lab · Behavioral round",
      a: `<h4>Short answer</h4>
<p>Show that you mapped who controlled what you needed (data access, approvals, people's time), asked each of them early with a specific, small, bounded request that showed what it would unblock, and kept them informed so nothing surprised them. Give one example of a request that was slow and how you worked around it. Template below from the Riverside FC case (Stage 1, lesson 7, illustrative); use your own.</p>
<h4>Full answer</h4>
<p><b>STAR template, filled in (adapt it):</b></p>
<ul>
<li><b>Situation:</b> "The pilot needed read access to the bookings API, read access to payments, a helpdesk plug-in install, finance's approval of the refund rules and a security review of the data flow, from five different teams, none of whom reported to me."</li>
<li><b>Task:</b> "Get all of it before a 2 November launch without delaying my own sprint work."</li>
<li><b>Action:</b> "On day one I listed everyone who could block the project on a power-interest grid and wrote a RACI (who is Responsible, Accountable, Consulted, Informed for each deliverable). The bookings team owned the only clean source, so their request went out first, on 1 October: a read-only service account, two GET endpoints and one write with an idempotency key, at most a few hundred calls a day, with the access form already drafted, needed by 8 October. Finance could block anything touching refunds, so I asked them to approve the policy rules rather than discover them at launch. Security got one 30-minute review of the data flow, with card numbers masked."</li>
<li><b>Result:</b> "Bookings access arrived in time. Payments access was still pending in week 2, so I used the nightly export as a fallback and flagged it in the weekly update as a risk. Every approval was in place for launch."</li></ul>
<p><b>The pattern to name:</b> make the cost small (you drafted the form), bounded (exact endpoints, expected load) and paid back (what it unblocks). And a weekly five-line update: shipped, learned, next, needs, risks.</p>
<h4>Trade-offs</h4>
<ul><li>Escalating early gets things moving but can cost goodwill; try the specific direct ask first, escalate with a date.</li>
<li>Fallbacks (the nightly export) keep the schedule but may limit the pilot; say what they cost.</li></ul>
<h4>Common mistakes</h4>
<ul><li>"My manager got us the budget", with no action of your own.</li>
<li>Vague asks ("can we get some data help?").</li>
<li>Forgetting the people who can block you late: security, finance, platform owners.</li></ul>`,
      follow: ["What if someone said no? → Ask what would make it a yes (scope, controls, timing) and offer a smaller version.", "How did you get people's time, not just access? → A champion on the users' side who co-owned part of the work (the support lead owned the saved replies)."]
    },
    {
      q: "How did you drive the project from inception to completion?", l: "behavioral", src: "AI lab · Behavioral round",
      a: `<h4>Short answer</h4>
<p>Walk the timeline in phases with one artefact and one decision per phase: discovery, measured baseline, a signed problem brief with success criteria and non-goals, a decision document for the main technical choice, a staged rollout, and a go/no-go meeting against the criteria agreed at the start, then a hand-over to an owner. The template below follows the Riverside FC case (Stage 1, lessons 2 to 10, illustrative); replace dates and facts with your own.</p>
<h4>Full answer</h4>
<p><b>Timeline template (adapt it):</b></p>
<div class="tbl"><table><thead><tr><th>When</th><th>Phase</th><th>Artefact and decision</th></tr></thead><tbody>
<tr><td>Before 28 Sep</td><td>Discovery</td><td>Interviews about past emails and watching agents work: the ask "a bot that does refunds" was not the need</td></tr>
<tr><td>28 Sep</td><td>Baseline</td><td>8.1 min median, 29.7 agent-hours a week, measured from the export</td></tr>
<tr><td>29 Sep</td><td>Data readiness</td><td>17 duplicates, two timestamp formats, unusable tags: label 500 emails by hand</td></tr>
<tr><td>30 Sep</td><td>Problem brief, signed</td><td>Targets: ≤ 4.0 min, ≤ 8 h wait, audit not worse, ≥ 80% adoption; non-goals: no automatic refunds, no chatbot</td></tr>
<tr><td>5 Oct</td><td>Decision document</td><td>Rules for v1 (90% intent accuracy) over a small local model (52 of 100) and a hosted model (blocked by a 3 to 4 week review)</td></tr>
<tr><td>Weekly</td><td>Updates</td><td>Shipped, learned, next, needs, risks</td></tr>
<tr><td>24 Oct</td><td>Scope conflict</td><td>Sponsor asked for full automation; options memo showed 9 second refunds; kept agent approval</td></tr>
<tr><td>2 and 9 Nov</td><td>Staged rollout</td><td>Two agents first, then all four</td></tr>
<tr><td>18 Nov</td><td>Go/no-go</td><td>Primary, guardrail and adoption met; wait missed; decision: go, plus automatic status replies with daily review</td></tr></tbody></table></div>
<p><b>Then hand-over:</b> a named owner for the service and for the saved replies, a one-page runbook, alerts, and the labelled emails kept as the test set for every change.</p>
<p><b>What the interviewer listens for:</b> that success was defined before building, that you said no to scope that would hurt (automatic refunds), that you used data to resolve the conflict, and that "complete" meant measured, decided and owned, not merged.</p>
<h4>Trade-offs</h4>
<ul><li>Speed vs rigour: a two-week baseline delayed building, and it is what made the result credible.</li>
<li>Saying no to the sponsor risks friction; doing it with numbers and an alternative keeps trust.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Starting the story at "I built".</li>
<li>No success criteria agreed in advance, so "done" is negotiable.</li>
<li>Ending at launch, with no measurement or owner.</li></ul>`,
      follow: ["What would you do differently? → Test the wait-time assumption before setting the target: the queue did not shrink in proportion to handling time.", "How did you keep stakeholders aligned? → The same five-line update every week and demos at fixed dates."]
    },
    {
      q: "Presentation round: present a significant technical project — architecture decisions, implementation choices and key trade-offs.", l: "system design", src: "AI lab · Presentation round",
      a: `<h4>Short answer</h4>
<p>Prepare about 15 to 20 minutes and 8 to 10 slides: the problem and baseline, the architecture on one diagram, three decisions each with the options you considered, the evidence and the trade-off accepted, the measured results, what went wrong, and what you would do next. Expect to be interrupted; every number on a slide should have its method ready. Stage 4, lesson 6 teaches this round; below is a slide outline using the Riverside FC case (illustrative) to adapt.</p>
<h4>Full answer</h4>
<p><b>Slide outline template (adapt it to your project):</b></p>
<ol>
<li><b>Title and one-line result:</b> "Refund inbox helper: half the hands-on time per email."</li>
<li><b>Problem and baseline:</b> 500 conversations in two weeks; 8.1 minutes median; 81% of time spent finding and checking.</li>
<li><b>Architecture:</b> helpdesk sidebar → booking finder (number in any format, else the sender's address, else a choice list) → bookings and payments APIs (read-only) → policy rules → pre-filled saved reply → agent approves → refund choice recorded with an idempotency key. Logs to a store used for the audit.</li>
<li><b>Decision 1, how to read an email:</b> rules 90% intent accuracy and 0.02 ms per email; small local model 52 of 100, invented booking numbers in 53 of 53 emails that had none; hosted model blocked by a 3 to 4 week data-protection review. Chosen: rules behind an interface a model can replace.</li>
<li><b>Decision 2, no automatic refunds:</b> on September's data, automation would have paid 9 second refunds. Agent approval kept.</li>
<li><b>Decision 3, staged rollout:</b> two agents first, giving a same-week comparison (3.1 vs 8.0 minutes).</li>
<li><b>Results:</b> 8.1 → 3.2 minutes, 95% interval for the drop 4.4 to 5.4; adoption 91%; audit 3 of 100 vs 2 of 100 (no detectable change); wait 11.5 h, target missed.</li>
<li><b>What went wrong:</b> old booking numbers trusted 4 times, 3 replies reached fans; the fix and its limits.</li>
<li><b>Next:</b> automatic status replies with daily review; capacity as the real limit on waiting time.</li></ol>
<p><b>For a RAG or agent project,</b> the decision slides become: chunking (with your sweep, as in Q22), hybrid vs dense retrieval (Q23), reranker cost (Q24), abstention (Q25), and the eval method (Q26).</p>
<h4>Trade-offs</h4>
<ul><li>Depth vs coverage: three decisions explained well beat ten listed.</li>
<li>Showing a missed target costs a little polish and buys a lot of credibility.</li></ul>
<h4>Common mistakes</h4>
<ul><li>An architecture slide of logos with no data flow.</li>
<li>Results without the method ("how was that measured?" should already be answered).</li>
<li>Running over time and losing the question period, which is where the evaluation happens.</li></ul>`,
      follow: ["Why not use a model from day one? → The measured comparison, plus approvals: the best option you can ship now beats the best option on paper.", "How would this scale to every club on the platform? → Move the booking finder into the ticketing platform as a shared service with its own API and tests."]
    },
    {
      q: "Customer-focused discussion: evaluate technical decisions from the customer's perspective — user requirements, data quality and practical deployment needs.", l: "scenario", src: "AI lab · Customer-focused round",
      a: `<h4>Short answer</h4>
<p>Judge each option by what it costs and gives the customer, not by how advanced it is: time to value, approvals and compliance, accuracy on the customer's own data, how failures look to their users, whether their team can run it, and how hard it is to change later. Check their data quality before promising anything. Stage 1, lessons 5 and 8 teach this; the example below is the Riverside FC decision (illustrative), to adapt.</p>
<h4>Full answer</h4>
<p><b>User requirements.</b> Start from the workflow, not the request. Watching agents showed that finding the booking and checking status took most of the time and that 37% of emails asked "where is my refund?". The real requirement: faster correct answers with less searching, with agents keeping control.</p>
<p><b>Data quality</b> (Stage 1, lesson 5, from the real export, and lesson 3 of this module): 17 duplicate rows; the agents' category tag was unusable (12 spellings, 90 blanks); timestamps in two formats that differed by 5.5 hours; full card numbers in 3 emails; 58 emails partly in Hindi written in Latin script. Consequences: hand-label 500 emails as the ground truth, deduplicate before measuring, mask card numbers before any external service.</p>
<p><b>Practical deployment needs:</b> where it runs (inside the helpdesk, no new tool for agents), what it may access (read-only APIs with agreed rate limits), who approves (finance for refund rules, security for data flow), who owns it after hand-over.</p>
<p><b>The decision, from the customer's side</b> (Stage 1, lesson 8):</p>
<div class="tbl"><table><thead><tr><th>Option</th><th>Accuracy on their emails</th><th>Approvals and time</th><th>How it fails</th></tr></thead><tbody>
<tr><td>A. Rules</td><td>intent 90% of 500</td><td>none new; ready for launch</td><td>says "other", agent handles as today</td></tr>
<tr><td>B. Hosted model</td><td>not measured</td><td>3 to 4 week data-protection review; misses launch</td><td>unknown</td></tr>
<tr><td>C. Small local model</td><td>intent 52 of 100</td><td>none; 1.3 s per email</td><td>invented booking numbers in 53 of 53 emails that had none</td></tr></tbody></table></div>
<p>Rules won for v1, with the intent step behind one function so option B can replace it once its review is done.</p>
<h4>Trade-offs</h4>
<ul><li>The most accurate model in general may be the worst choice for a customer who cannot approve sending data out.</li>
<li>Safe failures (falling back to today's process) matter more than a few points of accuracy.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Leading with technology ("we'll use GPT with RAG").</li>
<li>Promising accuracy before seeing the customer's data.</li>
<li>Ignoring who will run and own it after you leave.</li></ul>`,
      follow: ["The customer insists on the hosted model now? → Show the timeline cost and offer a parallel track: ship rules, start the review, swap later.", "How do you explain a trade-off to a non-technical sponsor? → In their units: minutes saved, wrong refunds avoided, weeks to launch."]
    },
    { q: "Encoder-only vs decoder-only vs encoder-decoder transformers: what are they, and when do you use each?", l: "core", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · LLM fundamentals; Let's Data Science · 50 LLM and AI Engineer Interview Questions for 2026", a: `<h4>Short answer</h4>
<p>Same blocks, different attention masks and training goals. <b>Encoder-only</b> (BERT, MiniLM): every token sees the whole input (bidirectional), trained to fill in masked tokens; use it for embeddings, classifiers and rerankers. <b>Decoder-only</b> (GPT, Llama, Qwen, the models behind ChatGPT and Claude): each token sees only earlier tokens (causal), trained to predict the next token; use it to generate. <b>Encoder-decoder</b> (T5, BART, Whisper): a bidirectional encoder reads the input, a causal decoder writes the output and looks at the input through cross-attention; use it for input-to-output tasks such as translation or speech-to-text.</p>
<h4>Full answer</h4>
<p><b>The mask is the difference (AI Module 3, lesson 2).</b> Read from the real attention weights for "The striker passed the ball": DistilBERT's mask is all ones; GPT-2's is the lower triangle. The lesson proved the direction is real: changing the last word ball → dog moved the vector for "striker" by 34.6% in MiniLM and by exactly 0.0 in GPT-2.</p>
<p><b>The training goal follows the mask.</b> An encoder cannot be trained to predict the next token (it would see it), so it predicts hidden words from both sides: DistilBERT's top guess for "The striker [MASK] the ball to his teammate" was "passes" at 43.1%, against 3.4% without the words after the gap. A decoder learns from every position at once, which is one reason modern LLMs are decoder-only; another is that any task can be phrased as continuing text, and one stack shares one KV cache.</p>
<p><b>Encoder-decoder:</b> flan-t5-small's translation run had encoder self-attention 13 × 13 (all ones), decoder self-attention 9 × 9 (causal) and cross-attention 9 × 13: every output position looks at every input token.</p>
<p><b>At work:</b> you embed and rerank with encoders (small and fast: MiniLM is 22.7M parameters), generate with decoders, and meet encoder-decoders in speech recognition and translation.</p>
<h4>Trade-offs</h4>
<ul><li>Encoders give a fixed vector or label quickly but cannot generate.</li>
<li>Decoders do everything as text but cost more per input for classification at scale.</li></ul>
<h4>Common mistakes</h4>
<ul><li>"BERT is an old GPT": the mask and objective are different, not just the age.</li>
<li>Using a chat model to embed thousands of documents when a small encoder does it better and cheaper.</li></ul>`, follow: ["Why are rerankers encoders? → A cross-encoder reads query and passage together with full attention and outputs one relevance score (AI Module 4, lesson 9).", "Can a decoder produce embeddings? → Yes (pooled hidden states, or decoders fine-tuned for embedding), but check them on your retrieval test against a small encoder (AI Module 4, lesson 7)."] },
    { q: "What is FlashAttention, and why does it matter?", l: "deep", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · LLM fundamentals; Let's Data Science · 50 LLM and AI Engineer Interview Questions for 2026", a: `<h4>Short answer</h4>
<p>An exact way to compute attention that never stores the full n × n score table. It processes keys in tiles held in fast on-chip memory and keeps a running maximum and sum per query row (online softmax), so memory for scores grows linearly with sequence length instead of quadratically. The arithmetic is still O(n²); the win is far less traffic to slow GPU memory, which is what limits plain attention.</p>
<h4>Full answer</h4>
<p><b>The problem (AI Module 3, lesson 3).</b> Plain attention writes the scores to the GPU's large but slow memory (HBM), reads them back for the softmax, writes the weights, reads them again. At 4,096 tokens one head's 32-bit table is 64 MB; GPT-2's 12 heads make 805 MB per block per sequence. The step is memory-bound.</p>
<p><b>The trick.</b> Softmax seems to need the whole row, but you can keep a running max m and sum l and rescale the old sum when a bigger score arrives. The lesson fed the real "he" row in one key at a time and got exactly the full-row total, 1.705. FlashAttention does this per tile and recomputes tiles in the backward pass instead of storing them.</p>
<p><b>Measured on CPU (same lesson).</b> A tiled NumPy version matched plain attention to 2.8e-07 at n = 4,096 while holding 2 MB of scores instead of 67 MB (32× less). PyTorch's fused <code>scaled_dot_product_attention</code> was 6.9× faster than matmul-softmax-matmul at 2,048 and 4,096 tokens, outputs within 1.3e-06. The large published GPU speed-ups (for example 3× faster GPT-2 training at 1K tokens in the FlashAttention paper) were not measured there; no GPU.</p>
<p><b>In practice</b> you use it through PyTorch SDPA, <code>attn_implementation="sdpa"</code> or <code>"flash_attention_2"</code>, and every serving engine. Switch to the plain "eager" path only when you need the attention weights themselves.</p>
<h4>Trade-offs</h4>
<ul><li>Exact, unlike sparse or linear attention, but it does not reduce the O(n²) compute.</li>
<li>More recomputation in training in exchange for much less memory traffic.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Calling it an approximation.</li>
<li>Saying it makes attention linear in time.</li>
<li>Expecting attention weights from a fused kernel.</li></ul>`, follow: ["How does it relate to the KV cache? → Different problems: FlashAttention avoids storing scores during one pass; the KV cache stores keys and values across decoding steps (AI Module 3, lesson 8).", "Why do long contexts still cost so much? → The n² arithmetic remains, and the KV cache grows linearly with context and users (AI Module 7, lesson 5)."] },
    { q: "ReAct vs chain-of-thought vs plan-and-execute: what problem does each solve?", l: "core", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · Prompting and agents; Let's Data Science · 50 LLM and AI Engineer Interview Questions for 2026", a: `<h4>Short answer</h4>
<p><b>Chain-of-thought</b>: the model writes intermediate reasoning before answering, trading tokens for accuracy on multi-step problems, with no tools. <b>ReAct</b>: inside an agent loop, the model alternates a short thought, a tool call and an observation, so it can adapt to what each tool returns. <b>Plan-and-execute</b>: one call writes the whole plan up front and ordinary code runs the steps, carrying values between them; cheaper and more predictable, but it cannot adapt unless you add a re-planning step.</p>
<h4>Full answer</h4>
<p><b>Chain-of-thought, measured (AI Module 3, lesson 10).</b> Qwen2.5-0.5B on 8 sports maths questions: answering with only the number got 0 of 8; "think step by step" got 6 of 8, at 52× the output tokens (29 → 1,506) and 25× the time. Reasoning models do this by training, with a thinking budget you pay for (AI Module 2, lesson 12).</p>
<p><b>ReAct and plan-and-execute, measured (AI Module 6, lesson 4)</b> on "West Stand price for X's next match", which needs a match id from one tool passed to another:</p>
<ul><li><b>Plan-then-execute:</b> the model wrote a two-step JSON plan with a placeholder for the match id; code ran <code>get_fixture</code>, filled the id and got the right price (₹800). Code, not the model, carried the value.</li>
<li><b>ReAct:</b> on a similar question the small model wrote no thought, guessed Riverside's match id M-1042 copied from the example, and reported that match's price, ₹900 instead of ₹850.</li></ul>
<p><b>Choosing.</b> Predictable steps → plan-and-execute or a workflow in code (works with small models, easy to test). Steps that depend on what you find → ReAct with a strong model, step limits and no-progress checks (AI Module 6, lesson 5). Pure reasoning with no tools → chain-of-thought or a reasoning model.</p>
<h4>Trade-offs</h4>
<ul><li>CoT and reasoning: more accuracy, more tokens and latency.</li>
<li>ReAct: adapts, but costs a model call per step and can loop.</li>
<li>Plan-and-execute: one planning call, rigid if a step fails.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Treating the written reasoning as a faithful explanation of how the model decided.</li>
<li>Using a free ReAct agent where a fixed workflow would do.</li></ul>`, follow: ["What if a planned step fails? → Re-plan with the error as input, with a cap on re-plans; or fall back to a ReAct step for that part.", "Do you show chain-of-thought to users? → Usually not: it is long, may be wrong while the answer is right, and some providers return only a summary."] },
    { q: "Structured output vs function calling: which do you use, and when?", l: "core", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · Prompting; Let's Data Science · 50 LLM and AI Engineer Interview Questions for 2026", a: `<h4>Short answer</h4>
<p>Both make the model emit JSON that matches a schema. The difference is who acts on it. <b>Structured output</b> is the final answer as data for your code (extract fields from a report, classify a ticket). <b>Function calling</b> is the model asking your code to run something and send back a result, after which it continues; use it when the model needs information or actions it does not have.</p>
<h4>Full answer</h4>
<p><b>Structured output, measured (AI Module 2, lesson 5).</b> 20 match reports with Qwen2.5-0.5B: a plain "extract as JSON" parsed 0 of 20 (code fences, invented field names); schema in the prompt gave 20 parse and 18 valid; validate-and-repair or constrained decoding gave 20 of 20 valid. But only 6 of 20 had the right values. Valid is not correct, so you still evaluate content.</p>
<p><b>Function calling, measured (AI Module 2, lesson 6).</b> The model replied with a request, <code>get_match_score({"home_team": "Riverside FC", "away_team": "Hillford Town"})</code>; code ran it, returned 2–1, and the model answered from real data instead of inventing a score. The model never runs anything; your code decides whether to.</p>
<p><b>Rule of thumb.</b> If the JSON is the end of the model's job, use structured output (with strict schema mode or constrained decoding where available). If the JSON is a request in the middle of the job, use tools, with argument validation, permission checks and, for writes, approval and idempotency (AI Module 6, lesson 7). Extraction into a database is structured output; looking up the booking before answering is a tool.</p>
<h4>Trade-offs</h4>
<ul><li>Structured output is one call and easy to test.</li>
<li>Tools add round trips and a security surface, but ground answers in live data.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Defining a fake "tool" just to get JSON back, then forgetting to handle the tool-call turn.</li>
<li>Trusting schema-valid output as correct.</li>
<li>Executing tool arguments without validating them.</li></ul>`, follow: ["Where does MCP fit? → It standardises how tools are discovered and called across programs; the model-facing part is still tool calling (AI Module 6, lesson 8).", "How do you guarantee valid JSON? → Constrained decoding or the provider's strict schema mode, plus validation and a bounded repair loop."] },
    { q: "Coding: implement BM25 from scratch and test it", l: "coding", src: "AICodex · FDE interview questions (coding: \"a small retrieval pipeline\"); amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · RAG", a: `<h4>Short answer</h4>
<p>BM25 scores a document for a query by summing, over the query words it contains, the word's rarity (idf) times a term-frequency factor that saturates (k1) and is normalised by document length (b). Tokenise the same way for documents and queries, precompute document frequencies and lengths, score, sort, and prove it with a hand-computed score and a few ranking checks.</p>
<h4>Full answer</h4>
<p>For each query word w in document d: <code>idf(w) × f × (k1 + 1) / (f + k1 × (1 − b + b × len(d) / avg_len))</code>, with f the count of w in d, k1 ≈ 1.2–2 and b = 0.75. The idf used here is Lucene's <code>log(1 + (N − n + 0.5) / (n + 0.5))</code>, which never goes negative for very common words.</p>
<p>Real run over the course's 12 Riverside FC documents split into paragraphs (code below):</p>
<pre class="snip">33 chunks from 12 documents, average length 39.9 tokens
Q: How many days does a refund take after a postponed match?
     6.97  refund-policy-2024.md        '---\nid: refund-policy-2024\ntitle: Ticket refund policy (2024/25 season'
     6.64  postponement-2026-09-12.md   '---\nid: postponement-2026-09-12\ntitle: Riverside FC v Kingsbridge Rove'
     6.61  ticketing-contract.md        '4. Refunds\n4.1 If a Match Day fixture is cancelled, the Supplier shall'
Q: Is the car park P2 free?
    11.42  parking-and-travel.md        'Blue Badge holders park free in Car Park P2 next to the West Stand. Sp'
     5.62  steward-briefing.md          'In an evacuation, the main assembly point is Car Park P1. Report lost '
     4.45  food-and-drink.md            'Alcohol is sold on the concourses until kick-off and again at half-tim'
Q: HOSP-GOLD-26
     9.02  hospitality.md               '---\nid: hospitality\ntitle: Matchday hospitality\ndate: 2026-07-01\naudie'
     1.95  season-tickets.md            '---\nid: season-tickets\ntitle: Season tickets 2026/27\ndate: 2026-05-01\n'
     0.00  accessibility.md             '---\nid: accessibility\ntitle: Accessibility at Riverside Park\ndate: 202'
hand check 'postponed' in chunk 12: tf=2, len=48, df=1, idf=3.1209, score=4.1857; class says 4.1857; equal: True
</pre>
<p>Three things to say out loud. The hand check recomputes one term's score from the formula and matches the class exactly. The first query's top hit is the <b>superseded 2024 refund policy</b>: BM25 knows nothing about dates, which is why the course filters on metadata before ranking (AI Module 4, lesson 11). And the product code <code>HOSP-GOLD-26</code> finds the hospitality page because exact tokens are where keyword search beats embeddings (AI Module 4, lesson 8); the third result scored 0.00, so a real top-k should drop zero scores.</p>
<h4>Trade-offs</h4>
<ul><li>No model, transparent, great on rare exact terms; misses synonyms and paraphrases.</li>
<li>Production uses an inverted index (word → documents) so scoring touches only documents containing a query word, not all N.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Different tokenisation for queries and documents.</li>
<li>The classic idf, which goes negative for words in more than half the documents.</li>
<li>Returning zero-score documents in the top k.</li></ul>`, code: [{ t: "bm25.py (run: python bm25.py corpus/)", lang: "Python", src: String.raw`"""BM25 from scratch over the course's 12 Riverside FC documents (paragraph chunks), with a hand check."""
import math, re, sys
from collections import Counter
from pathlib import Path

def tokenize(text):
    return re.findall(r"[a-z0-9]+", text.lower())

class BM25:
    def __init__(self, docs, k1=1.5, b=0.75):
        self.k1, self.b = k1, b
        self.toks = [tokenize(d) for d in docs]
        self.N = len(docs)
        self.avgdl = sum(map(len, self.toks)) / self.N
        self.tf = [Counter(t) for t in self.toks]
        df = Counter(w for t in self.toks for w in set(t))
        # Lucene-style idf: never negative, even for words in most documents
        self.idf = {w: math.log(1 + (self.N - n + 0.5) / (n + 0.5)) for w, n in df.items()}

    def score(self, query, i):
        dl, s = len(self.toks[i]), 0.0
        for w in tokenize(query):
            if w not in self.tf[i]:
                continue
            f = self.tf[i][w]
            s += self.idf[w] * f * (self.k1 + 1) / (f + self.k1 * (1 - self.b + self.b * dl / self.avgdl))
        return s

    def top(self, query, k=3):
        scores = [(self.score(query, i), i) for i in range(self.N)]
        return sorted(scores, key=lambda x: (-x[0], x[1]))[:k]

corpus_dir = Path(sys.argv[1])
chunks, src = [], []
for p in sorted(corpus_dir.glob("*.md")):
    for para in re.split(r"\n\s*\n", p.read_text()):
        if len(tokenize(para)) >= 8:
            chunks.append(para.strip()); src.append(p.name)
bm = BM25(chunks)
print(f"{len(chunks)} chunks from {len(set(src))} documents, average length {bm.avgdl:.1f} tokens")
for q in ["How many days does a refund take after a postponed match?", "Is the car park P2 free?", "HOSP-GOLD-26"]:
    print("Q:", q)
    for s, i in bm.top(q):
        print(f"   {s:6.2f}  {src[i]:<28} {chunks[i][:70]!r}")
# hand check of one term in one chunk: recompute the formula step by step
s, i = bm.top("postponed")[0]
f, dl, n = bm.tf[i]["postponed"], len(bm.toks[i]), sum(1 for t in bm.tf if "postponed" in t)
idf = math.log(1 + (bm.N - n + 0.5) / (n + 0.5))
hand = idf * f * 2.5 / (f + 1.5 * (0.25 + 0.75 * dl / bm.avgdl))
print(f"hand check 'postponed' in chunk {i}: tf={f}, len={dl}, df={n}, idf={idf:.4f}, score={hand:.4f}; class says {s:.4f}; equal: {abs(hand - s) < 1e-12}")
` }], follow: ["How do you make it fast for a million documents? → An inverted index with postings lists; score only candidates; libraries such as Lucene/Elasticsearch or a BM25 index inside the vector database.", "How do you combine it with embeddings? → Hybrid search: fuse the two ranked lists by rank (reciprocal rank fusion), then rerank (AI Module 4, lessons 8 and 9)."] },
    { q: "Coding: implement a LoRA linear layer from scratch in PyTorch and verify it", l: "coding", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · Fine-tuning; Let's Data Science · 50 LLM and AI Engineer Interview Questions for 2026 (LoRA maths and rank)", a: `<h4>Short answer</h4>
<p>Wrap a frozen <code>nn.Linear</code> and add a trainable low-rank update: output = W x + (α / r) · B A x, with A (r × in) randomly initialised and B (out × r) initialised to zero, so the layer starts exactly equal to the base. Only A and B train: r × (in + out) parameters instead of in × out. For serving, merge W + (α / r) B A into one matrix.</p>
<h4>Full answer</h4>
<p>Real run (random weights the size of one Qwen2.5-0.5B attention projection, 896 × 896, no model download; code below):</p>
<pre class="snip">equal to base at init: True
trainable 14,336 vs frozen 803,712 (1.78%); formula r*(in+out) = 14,336
step 0: loss 1.3530
step 1: loss 1.2896
step 2: loss 0.7060
base weight unchanged by training: True | B is no longer zero: True
merged layer matches adapter output (max diff): 1.19e-06
</pre>
<p>Each line is a test an interviewer wants to see. <b>Equal at init:</b> because B = 0, training starts from the base model's behaviour. <b>Parameter count:</b> 14,336 trainable against 803,712 frozen (1.78%), matching r × (in + out). <b>The base weight never changes</b> while the loss falls. <b>Merging</b> reproduces the adapter's output to 1.19e-06 (floating-point rounding), so serving has no extra latency. After merging, use the merged layer alone: calling the adapter again would add the update twice.</p>
<p><b>Why α / r:</b> it keeps the size of the update roughly stable when you change the rank, so you do not retune the learning rate for every r. AI Module 9, lesson 4 trains real LoRA adapters with the <code>peft</code> library and shows which layers to target; lesson 12 covers merged weights versus serving many adapters at once.</p>
<h4>Trade-offs</h4>
<ul><li>Tiny optimiser state and checkpoints, many adapters per base model; slightly below full fine-tuning on some tasks.</li>
<li>Higher r adds capacity and parameters; r = 8–16 is a common start.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Initialising both A and B randomly, so the model changes before training starts.</li>
<li>Forgetting to freeze the base weight (check requires_grad).</li>
<li>Merging, then still applying the adapter.</li></ul>`, code: [{ t: "lora_linear.py (run: python lora_linear.py)", lang: "Python", src: String.raw`"""A LoRA linear layer from scratch in PyTorch (random weights, no model download)."""
import math, torch, torch.nn as nn
torch.manual_seed(0); torch.set_num_threads(5)

class LoRALinear(nn.Module):
    def __init__(self, base: nn.Linear, r=8, alpha=16, dropout=0.0):
        super().__init__()
        self.base = base
        for p in self.base.parameters():
            p.requires_grad = False                          # the pretrained weight stays frozen
        self.A = nn.Parameter(torch.empty(r, base.in_features))
        self.B = nn.Parameter(torch.zeros(base.out_features, r))   # B = 0, so the layer starts identical to base
        nn.init.kaiming_uniform_(self.A, a=math.sqrt(5))
        self.scale = alpha / r
        self.drop = nn.Dropout(dropout)

    def forward(self, x):
        return self.base(x) + (self.drop(x) @ self.A.T @ self.B.T) * self.scale

    @torch.no_grad()
    def merge(self):                                         # fold the update into W for serving
        self.base.weight += (self.B @ self.A) * self.scale
        return self.base

base = nn.Linear(896, 896)                                   # the size of one Qwen2.5-0.5B attention projection
x = torch.randn(4, 896)
ref = base(x).detach()
lora = LoRALinear(base, r=8, alpha=16)
print("equal to base at init:", torch.allclose(lora(x), ref))
trainable = sum(p.numel() for p in lora.parameters() if p.requires_grad)
frozen = sum(p.numel() for p in lora.parameters() if not p.requires_grad)
print(f"trainable {trainable:,} vs frozen {frozen:,} ({trainable / frozen:.2%}); formula r*(in+out) = {8 * (896 + 896):,}")
opt = torch.optim.AdamW([p for p in lora.parameters() if p.requires_grad], lr=1e-2)
target = torch.randn(4, 896)
w_before = base.weight.clone()
for step in range(3):
    loss = ((lora(x) - target) ** 2).mean()
    opt.zero_grad(); loss.backward(); opt.step()
    print(f"step {step}: loss {loss.item():.4f}")
print("base weight unchanged by training:", torch.equal(base.weight, w_before), "| B is no longer zero:", bool(lora.B.abs().sum() > 0))
y_adapter = lora(x).detach()
merged = lora.merge()
print("merged layer matches adapter output (max diff):", f"{(merged(x) - y_adapter).abs().max().item():.2e}")
` }], follow: ["What does QLoRA add? → The frozen base is stored in 4-bit, with LoRA adapters in higher precision on top; memory arithmetic in AI Module 9, lesson 5.", "Which layers get adapters? → Usually the attention projections and often the MLP; more layers means more capacity and parameters (AI Module 9, lesson 4)."] },
    { q: "What is grouped-query attention (and MQA, MLA)? How much KV cache does it save?", l: "deep", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · LLM fundamentals (GQA/MLA); Let's Data Science · 50 LLM and AI Engineer Interview Questions for 2026 (MQA/GQA, MLA)", a: `<h4>Short answer</h4>
<p>In standard multi-head attention (MHA) every query head has its own key and value head, and generation caches all of them for every token. Grouped-query attention (GQA) lets a group of query heads share one key/value head; multi-query attention (MQA) shares a single one across all heads; multi-head latent attention (MLA, DeepSeek) caches one compressed vector per token and expands it into keys and values when needed. The cache shrinks by the ratio of query heads to KV heads: Qwen2.5-0.5B has 14 query heads and 2 KV heads, so 12,288 bytes per token instead of 86,016, 7× less.</p>
<h4>Full answer</h4>
<p><b>The formula.</b> Cache bytes per token = 2 (one key, one value) × layers × KV heads × head size × bytes per number. Real output of <code>kv_bytes.py</code> on Qwen2.5-0.5B's published config (24 layers, 14 query heads, head size 64, 16-bit numbers):</p>
<div class="tbl"><table><thead><tr><th>Variant</th><th>Bytes per token</th><th>One 32K-token sequence</th><th>16 such sequences</th></tr></thead><tbody>
<tr><td>MHA, 14 KV heads</td><td>86,016</td><td>2.62 GiB</td><td>42.0 GiB</td></tr>
<tr><td><b>GQA, 2 KV heads (the real model)</b></td><td><b>12,288</b></td><td><b>0.38 GiB</b></td><td><b>6.0 GiB</b></td></tr>
<tr><td>MQA, 1 KV head</td><td>6,144</td><td>0.19 GiB</td><td>3.0 GiB</td></tr></tbody></table></div>
<p>The weights of this model are about 1 GB, so at long context the cache, not the weights, decides how many users fit on a GPU.</p>
<p><b>MLA</b> goes further. From AI Module 3, lesson 8: DeepSeek-V3 caches 512 + 64 numbers per token per layer, 70,272 bytes per token across 61 layers, against 4,997,120 bytes if it cached full keys and values for its 128 heads: 71× less.</p>
<p><b>What it does not change.</b> Each query head still computes its own attention weights, so the score computation is the same size; GQA saves memory and the bandwidth of reading the cache at every decode step, which is what limits decode speed (AI Module 7, lesson 5). It is fixed when the model is trained, so you choose it by choosing a model. The GQA paper also converted existing MHA checkpoints by averaging key/value heads within each group, then continued training for about 5% of the original compute.</p>
<p>Where it is taught: GQA in Qwen, AI Module 3, lesson 4 (deep, "Fewer key/value heads than query heads"); MQA, sliding windows and MLA with the same formula, AI Module 3, lesson 8; the cache as the serving memory limit, AI Module 7, lesson 6.</p>
<h4>Trade-offs</h4>
<ul><li>MQA saves the most and loses the most quality; GQA was introduced as the middle ground and is now the common default.</li>
<li>MLA gives the smallest cache of the three for its size but adds computation to expand the latent into keys and values, and needs special handling for rotary positions (the extra 64 numbers).</li>
<li>Sliding-window layers cap the cache instead of shrinking it per token, at the cost of exact recall far back.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Saying GQA mainly reduces parameters. It removes some key/value projection weights, but the point is the cache.</li>
<li>Confusing it with FlashAttention, which is an exact way of computing attention and does not change what is cached.</li>
<li>Comparing open models for long-context serving by parameter count alone instead of computing cache bytes per token from the config.</li></ul>`, code: [{ t: "kv_bytes.py (plain Python; real output in the answer)", lang: "Python", src: String.raw`layers, q_heads, head_dim, bytes_per = 24, 14, 64, 2      # Qwen2.5-0.5B config, bf16
ctx, users = 32_768, 16
for name, kv in [("MHA (14 KV heads)", 14), ("GQA (2 KV heads, real)", 2), ("MQA (1 KV head)", 1)]:
    per_tok = 2 * layers * kv * head_dim * bytes_per          # 2 = one key + one value
    print(f"{name:24s} {per_tok:>7,} bytes/token  {per_tok * ctx / 2**30:5.2f} GiB per 32K sequence  "
          f"{per_tok * ctx * users / 2**30:6.1f} GiB for {users} sequences")
` }], follow: ["Why does the cache matter more than the weights when serving? → Weights are loaded once; the cache grows with context × concurrent sequences. Sixteen 32K-token sequences need 42 GiB with MHA and 6 GiB with the real GQA setting.", "What does a sliding window add? → Each layer keeps only the last w tokens, so the cache stops growing; models mix local and global layers to keep long-range recall (AI Module 3, lesson 8)."] },
    { q: "Coding: extend your NumPy attention to generate token by token with a KV cache, and prove it matches the full pass", l: "coding", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · LLM fundamentals (causal masking, KV cache); Let's Data Science · 50 LLM and AI Engineer Interview Questions for 2026 (KV cache)", a: `<h4>Short answer</h4>
<p>Two pieces. The full pass needs a causal mask: set scores above the diagonal to −∞ before the softmax, so token t cannot see later tokens. The cached step projects only the new token, appends its key and value to preallocated per-head arrays, and attends over what is stored; no mask is needed because the cache holds only the past. Prove it with two tests: changing a future token leaves earlier outputs unchanged, and 20 cached steps match the full pass (ours: max difference 4.2e-15). Generating 500 tokens took 9.87 s by recomputing and 0.17 s with the cache.</p>
<h4>Full answer</h4>
<p>This is the usual follow-up to question 33. Real output of <code>mha_kv_decode.py</code> below (one layer, width 768, 12 heads, random weights, so no model is needed; timings are from a shared CPU and move between runs):</p>
<pre>future token changed, earlier outputs unchanged: True
20 cached steps match the full pass: max abs difference 4.2e-15
500 tokens: recompute every step 9.87 s, with KV cache 0.17 s (57x), last outputs equal: True
cache size after 500 tokens: 6,144,000 bytes</pre>
<p><b>Why it is faster.</b> Without the cache, step t re-projects all t tokens (about t·d² work) and recomputes attention for every row; over T steps that grows with T². With the cache each step projects one token (d²) and attends over t stored keys (t·d), which is cheap by comparison. The difference of 4.2e-15 is floating-point rounding: the same answer.</p>
<p><b>What the interviewer checks.</b> The mask uses <code>k=1</code> (the token may see itself); the scale is √(head size), not √(model width); the cache is preallocated (or grown in blocks) rather than copied with <code>np.concatenate</code> every step; and there is an assertion, not a printout, that the two paths agree.</p>
<p>The same cache, timed over 2,000 steps at GPT-2's width (29.39 s vs 1.19 s), is in AI Module 3, lesson 8 ("Writing a KV cache yourself"); the causal mask is built in AI Module 3, lesson 3; how real servers page the cache is in AI Module 7, lesson 6.</p>
<h4>Trade-offs</h4>
<ul><li>The cache trades memory for compute: it grows linearly with length (6.1 MB here for one layer in 64-bit numbers; real models use 16-bit numbers and fewer KV heads, question 48).</li>
<li>Preallocating to a maximum length wastes memory on short sequences; paged caches allocate fixed-size blocks on demand.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Masking with 0 instead of −∞: a zero score still gets weight after the softmax.</li>
<li><code>np.triu(..., k=0)</code>, which also hides the token itself; the first row is then all −∞ and the softmax returns NaN.</li>
<li>Appending with <code>np.concatenate</code> each step, which copies the whole cache every time.</li>
<li>Applying the causal mask again inside the cached step with the wrong shape.</li></ul>`, code: [{ t: "mha_kv_decode.py (run: python mha_kv_decode.py; real output in the answer)", lang: "Python", src: String.raw`import time
import numpy as np

def softmax(x):
    x = x - x.max(axis=-1, keepdims=True)  # subtract the row max so exp() cannot overflow
    e = np.exp(x)
    return e / e.sum(axis=-1, keepdims=True)

class MHA:
    def __init__(self, d_model, n_heads, rng):
        assert d_model % n_heads == 0
        self.h, self.dh = n_heads, d_model // n_heads
        s = 1 / np.sqrt(d_model)
        self.Wq, self.Wk, self.Wv, self.Wo = (rng.standard_normal((d_model, d_model)) * s for _ in range(4))

    def split(self, x):  # (T, d) -> (h, T, dh)
        return x.reshape(x.shape[0], self.h, self.dh).transpose(1, 0, 2)

    def full(self, x):
        """Causal attention over the whole sequence at once. x: (T, d) -> (T, d)."""
        T = x.shape[0]
        q, k, v = self.split(x @ self.Wq), self.split(x @ self.Wk), self.split(x @ self.Wv)
        scores = q @ k.transpose(0, 2, 1) / np.sqrt(self.dh)            # (h, T, T)
        mask = np.triu(np.ones((T, T), dtype=bool), k=1)                # True above the diagonal = future
        scores = np.where(mask, -np.inf, scores)
        out = softmax(scores) @ v                                       # (h, T, dh)
        return out.transpose(1, 0, 2).reshape(T, -1) @ self.Wo

    def step(self, x_t, cache):
        """One new token. x_t: (d,). cache: 'k', 'v' preallocated (h, T_max, dh) and 'n' filled."""
        n = cache["n"]
        q = (x_t @ self.Wq).reshape(self.h, 1, self.dh)
        cache["k"][:, n] = (x_t @ self.Wk).reshape(self.h, self.dh)     # append this token's key and value
        cache["v"][:, n] = (x_t @ self.Wv).reshape(self.h, self.dh)
        cache["n"] = n + 1
        k, v = cache["k"][:, : n + 1], cache["v"][:, : n + 1]           # no mask: the cache holds only the past
        att = softmax(q @ k.transpose(0, 2, 1) / np.sqrt(self.dh))      # (h, 1, n+1)
        return (att @ v).reshape(-1) @ self.Wo

def new_cache(layer, t_max):
    return {"k": np.zeros((layer.h, t_max, layer.dh)), "v": np.zeros((layer.h, t_max, layer.dh)), "n": 0}

rng = np.random.default_rng(0)
d, heads, T = 768, 12, 20
layer = MHA(d, heads, rng)
x = rng.standard_normal((T, d))

# 1. The mask matters: changing a future token must not change earlier outputs.
x2 = x.copy(); x2[-1] += 10.0
print("future token changed, earlier outputs unchanged:", np.allclose(layer.full(x)[:-1], layer.full(x2)[:-1]))

# 2. Cached decoding equals the full causal pass at every one of the 20 steps.
full = layer.full(x)
cache = new_cache(layer, T)
worst = 0.0
for t in range(T):
    y = layer.step(x[t], cache)
    worst = max(worst, np.abs(y - full[t]).max())
assert worst < 1e-6, worst
print(f"{T} cached steps match the full pass: max abs difference {worst:.1e}")

# 3. Time generation of 500 tokens: recompute the full prefix each step vs one cached step.
L = 500
xs = rng.standard_normal((L, d))
t0 = time.perf_counter()
for t in range(1, L + 1):
    last = layer.full(xs[:t])[-1]
t_full = time.perf_counter() - t0
cache = new_cache(layer, L)
t0 = time.perf_counter()
for t in range(L):
    last_c = layer.step(xs[t], cache)
t_cache = time.perf_counter() - t0
print(f"{L} tokens: recompute every step {t_full:.2f} s, with KV cache {t_cache:.2f} s ({t_full / t_cache:.0f}x), "
      f"last outputs equal: {np.allclose(last, last_c)}")
print(f"cache size after {L} tokens: {cache['k'].nbytes + cache['v'].nbytes:,} bytes")
` }], follow: ["A batch of sequences with different lengths? → Track each sequence's own length and mask cache positions beyond it, or use a paged cache with a block table per sequence, as vLLM does (AI Module 7, lesson 6).", "Where does RoPE go? → Rotate q and k by their absolute position before storing k; cached keys are already rotated, so each new query only needs its own position n."] },
    { q: "What do scaling laws (Chinchilla) say about model size versus training tokens?", l: "deep", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · LLM fundamentals (Chinchilla); Let's Data Science · 50 LLM and AI Engineer Interview Questions for 2026", a: `<h4>Short answer</h4>
<p>Loss falls smoothly, as a power law, as you add parameters (N), training tokens (D) or compute (C ≈ 6·N·D). Chinchilla (Hoffmann et al., 2022) found that for a fixed training budget, parameters and tokens should grow together, about 20 tokens per parameter; their 70B model on 1.4T tokens beat the 280B Gopher trained with the same compute. Today's small models deliberately train far past that point (Llama 3 8B on 15T tokens, about 1,875 per parameter) because Chinchilla minimises training cost, while a model's lifetime cost is dominated by serving, at about 2·N operations per generated token.</p>
<h4>Full answer</h4>
<p><b>The arithmetic</b> (from AI Module 3, lesson 7, run in Python there). Combine C = 6·N·D with D = 20·N, so N = √(C / 120). The budget of a 7B model on 2T tokens, 6 × 7B × 2T = 8.4 × 10²² operations, is compute-optimal as a 26.5B model on 529B tokens.</p>
<div class="tbl"><table><thead><tr><th>Model</th><th>Training tokens</th><th>Tokens per parameter</th></tr></thead><tbody>
<tr><td>Chinchilla 70B</td><td>1.4T</td><td>20</td></tr><tr><td>Llama 3 8B</td><td>15T</td><td>1,875</td></tr><tr><td>Qwen2.5-0.5B</td><td>18T</td><td>36,437</td></tr></tbody></table></div>
<p><b>Why break the rule.</b> Serving 1 trillion tokens costs about 2·N·10¹² operations: 5.3 × 10²² with the 26.5B model and 1.4 × 10²² with the 7B, 3.8× less every trillion tokens. Spending more on training to get a smaller model that is nearly as good pays back in serving. Meta reported that the 8B model kept improving far beyond its Chinchilla-optimal token count.</p>
<p><b>Why Kaplan (2020) and Chinchilla disagreed.</b> Kaplan's runs used a learning-rate schedule that was not matched to each run's length, which understated how much smaller models gain from more tokens; Kaplan advised spending extra compute mostly on size. Chinchilla matched the schedules and found size and data should scale equally.</p>
<p>Where it is taught: AI Module 3, lesson 7 (deep, "Scaling laws: how big a model for how much data"); the compute spent at inference time instead, AI Module 3, lesson 10.</p>
<h4>Trade-offs</h4>
<ul><li>Compute-optimal (cheapest to train for a given loss) vs inference-optimal (cheapest over the model's life): labs now favour the second for models they will serve heavily.</li>
<li>Data is finite: repeating data gives diminishing returns. Muennighoff et al. (2023) found up to about 4 passes over the same data almost as good as fresh data, with much less gained after that.</li></ul>
<h4>Common mistakes</h4>
<ul><li>"Bigger is always better": for a fixed budget an over-sized, under-trained model loses.</li>
<li>Claiming scaling laws predict specific skills; they predict loss over a measured range.</li>
<li>Forgetting that 6·N·D counts training only, and 2·N per token is the serving side.</li>
<li>Ignoring data quality, which shifts the whole curve (AI Module 9, lesson 11).</li></ul>`, follow: ["What does tokens per parameter tell you on a model card? → How hard a small model was pushed; a high ratio explains why a 7–8B model can match an older, larger one.", "What is test-time compute scaling? → Spending more computation per answer at inference (longer reasoning, several samples), a separate axis from training scale (AI Module 3, lesson 10)."] },
    { q: "Constitutional AI and RLAIF: how do they differ from RLHF?", l: "deep", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · Fine-tuning (RLAIF, Constitutional AI); Let's Data Science · 50 LLM and AI Engineer Interview Questions for 2026", a: `<h4>Short answer</h4>
<p>All three are about where preference labels come from. In RLHF, people compare pairs of answers, a reward model learns their preferences, and reinforcement learning (or DPO, directly on the pairs) tunes the model. In RLAIF a strong model acts as the judge and produces the labels. Constitutional AI (Anthropic, 2022) is the best-known RLAIF method: the judge follows a short written list of principles, and the model also critiques and rewrites its own answers against those principles to create fine-tuning data. People still write the principles and check the judge.</p>
<h4>Full answer</h4>
<p><b>Constitutional AI has two phases.</b> (1) Supervised: the model answers, critiques its answer against a principle, revises it, and is fine-tuned on the revisions. (2) Reinforcement: the fine-tuned model produces pairs, a model judges which better follows the constitution, those AI labels train a preference model, and RL optimises against it. In the original paper the AI labels were used for harmlessness, while helpfulness labels still came from people.</p>
<p><b>A worked example</b> from AI Module 9, lesson 8 (illustrative sample): a three-rule constitution for the Riverside FC ticket desk (state only policies in the documents; say when unsure and point to the ticket office; keep the two-line format) and a judge verdict <code>{"better": "A", "rule": 1, "reason": "B states a policy that contradicts the stadium rules document."}</code>.</p>
<p><b>Check the judge before you trust it</b>, as that lesson does: agreement with each human labeller (kappa 0.78 with one, 0.38 with the other, so the judge shares one person's view), and position bias, by showing each pair in both orders (19 of 20 consistent). Keep only consistent verdicts.</p>
<p>Where it is taught: RLHF, DPO, RLAIF and Constitutional AI, AI Module 9, lesson 8; validating a judge, AI Module 5, lesson 5; the KL penalty that stops the model drifting to please the reward, AI Module 9, lesson 10.</p>
<h4>Trade-offs</h4>
<ul><li>Cost and scale: a judge labels for a small fraction of what expert people cost, so you get far more pairs.</li>
<li>Explicit rules are auditable: you can read and change the constitution. Preferences only users can express (tone, what feels helpful) are poorly captured by rules.</li>
<li>The judge's biases become the model's biases; a judge no better than the model being trained adds little.</li></ul>
<h4>Common mistakes</h4>
<ul><li>"Constitutional AI means no humans": people write the principles and validate the judge on a labelled sample.</li>
<li>Trusting judge labels without measuring agreement with people or position bias.</li>
<li>Ignoring reward hacking: the model learns what the judge rewards (longer, more hedged answers), not what you meant.</li>
<li>Not checking the judge model's terms of use for training on its outputs (AI Module 9, lesson 11).</li></ul>`, follow: ["DPO vs PPO? → PPO trains a reward model and samples new answers during training; DPO optimises directly on the preference pairs against a frozen reference model, with no reward model or sampling loop (AI Module 9, lesson 8).", "What is reward hacking and how do you limit it? → The model exploits flaws in the reward (length, flattery); a KL penalty keeps it close to the reference model, and a held-out human check catches drift (AI Module 9, lesson 10)."] },
    { q: "BLEU, ROUGE and BERTScore: what do they measure, and when are they misleading?", l: "core", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · Evaluation (BLEU/ROUGE/BERTScore)", a: `<h4>Short answer</h4>
<p>They score how much an answer looks like a reference answer. BLEU (from machine translation) counts matching 1- to 4-word sequences, with a penalty for short answers. ROUGE-L (from summarisation) uses the longest common in-order word sequence, as an F1 score. BERTScore matches each word's embedding to the most similar word in the reference, so paraphrases score well. None of them checks the one fact that makes a short answer right: in our run a wrong answer that copied the reference's sentence scored 0.70 ROUGE-L and 0.57 BLEU, above a correct "I don't know" at 0.27 and 0.18.</p>
<h4>Full answer</h4>
<p>Real output from AI Module 5, lesson 3 (plain-Python BLEU and ROUGE-L on real answers from the course's v4 prompt, against one-line references):</p>
<div class="tbl"><table><thead><tr><th>Answer</th><th>Human label</th><th>ROUGE-L</th><th>BLEU</th></tr></thead><tbody>
<tr><td>q01, a correct paraphrase of the 14-day refund rule</td><td>correct</td><td>0.79</td><td>0.48</td></tr>
<tr><td>q14, "No, there is no information provided about a museum tour."</td><td>correct</td><td>0.27</td><td>0.18</td></tr>
<tr><td>b07, the right sentence with the wrong scorer and minute</td><td>wrong</td><td>0.70</td><td>0.57</td></tr>
<tr><td>q24, "Yes, you can pay with cash…" (the ground is cashless)</td><td>wrong</td><td>0.17</td><td>0.14</td></tr></tbody></table></div>
<p>No threshold separates right from wrong: any cut-off that passes q14 also passes b07. Embedding similarity and BERTScore fix the paraphrase problem but not the meaning problem, because "Yes, you can pay with cash" and "No, you cannot pay with cash" are about the same thing; AI Module 5, lesson 9 shows embedding similarity giving its lowest score to a correct refusal.</p>
<p><b>When they are fine:</b> translation and summarisation with several references, and cheap trend lines over thousands of outputs. Report BLEU with a standard tool such as sacreBLEU, because tokenisation choices change the number. <b>When not:</b> pass/fail scoring of short factual answers, where one word ("not", a name, a date) decides correctness. Use key-fact checks, exact match on extracted fields, or a measured judge (AI Module 5, lesson 5).</p>
<p>Where it is taught: AI Module 5, lesson 3 (deep, "Why not BLEU, ROUGE or embedding similarity?").</p>
<h4>Trade-offs</h4>
<ul><li>Overlap metrics are free, fast and reproducible; they need a reference answer and reward copying its wording.</li>
<li>BERTScore tolerates paraphrase but needs an embedding model and still misses negation and swapped facts.</li>
<li>A judge reads meaning but costs money and must be validated against people.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Using ROUGE as the pass/fail score for a support bot.</li>
<li>Comparing BLEU numbers computed with different tokenisers.</li>
<li>Treating a high embedding similarity as "correct".</li></ul>`, follow: ["What would you use for a support bot instead? → Key facts per question (\"14 days\", \"cashless\") checked in code, plus a judge validated on a human-labelled sample for the rest.", "When is ROUGE still useful? → Summarisation benchmarks with several reference summaries, or tracking drift across thousands of outputs where you only care about the trend."] },
    { q: "Compare decoding strategies (greedy, beam search, top-k, top-p, temperature): when does each fail?", l: "core", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · LLM fundamentals (decoding strategies incl. beam search)", a: `<h4>Short answer</h4>
<p>Greedy takes the most likely token each step: deterministic, but it can miss a more likely whole sequence and falls into repetition. Beam search keeps the k best partial sequences and returns the most probable one: good for translation and speech-to-text, bland and repetitive for open text, about k times the compute, and it cannot stream. Temperature divides the logits before the softmax (below 1 sharpens, above 1 flattens). Top-k keeps a fixed number of tokens, which is too many when the model is sure and too few when it is not; top-p keeps the smallest set covering probability p, which adapts. Pick by task and evaluate at the setting you ship.</p>
<h4>Full answer</h4>
<p><b>Greedy vs beam, a real run</b> from AI Module 1, lesson 5 on a hand-written next-token table: greedy chose " won" (50%) and ended with "Riverside won again." at sequence probability 0.150; beam search with k = 2 kept " drew" (40%) alive, and " drew 1-1" at 0.4 × 0.9 = 0.36 overtook it. Beam also showed its short-answer bias: an answer one token longer scored lower because every token multiplies in another number below 1, which is why libraries add a length penalty.</p>
<p><b>Temperature and top-p, measured on GPT-2</b> in the same lesson: the number of tokens needed to cover 90% of the probability went from 1 at temperature 0.2 to over 4,000 at 1.5. High temperature lets junk into the candidate set; top-p limits how much.</p>
<div class="tbl"><table><thead><tr><th>Strategy</th><th>Fails when</th><th>Use for</th></tr></thead><tbody>
<tr><td>Greedy / temperature 0</td><td>Open text (loops); a better sequence starts with a less likely token</td><td>Extraction, classification, routing, JSON</td></tr>
<tr><td>Beam search</td><td>Chat and creative text (bland, repetitive); needs streaming</td><td>Translation, speech-to-text (Whisper's command-line tool uses 5 beams by default)</td></tr>
<tr><td>Top-k</td><td>The distribution is very peaked or very flat</td><td>A simple cap, often combined with top-p</td></tr>
<tr><td>Top-p</td><td>Paired with a very high temperature</td><td>General sampling, with temperature about 0.2–0.7 for support answers</td></tr></tbody></table></div>
<p>Hosted chat APIs do not offer beam search; you get temperature and top-p, and some reasoning models fix the sampling settings. Even temperature 0 is not fully deterministic on hosted APIs, because batching changes the order of floating-point operations (AI Module 7, lesson 10).</p>
<p>Where it is taught: AI Module 1, lesson 5 (how, and deep, "Beam search: keeping several candidates"); top-p in NumPy is question 34 here.</p>
<h4>Trade-offs</h4>
<ul><li>Determinism vs variety: temperature 0 is repeatable but brittle; sampling is natural but must be evaluated several times per question.</li>
<li>Beam search finds a more probable answer, not a truer one, at k times the compute.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Evaluating at temperature 0 and shipping at 0.7.</li>
<li>Raising temperature "for creativity" in extraction or JSON tasks.</li>
<li>Saying beam search always gives better answers.</li>
<li>Blaming the prompt for "different answer yesterday" before checking temperature, seed and model version.</li></ul>`, follow: ["Why isn't temperature 0 deterministic on an API? → The provider batches your request with others, and different batch shapes and hardware change floating-point rounding, which can flip a near-tie between tokens.", "What is self-consistency? → Sample several answers and keep the one most of them agree on; it costs several calls and helps on questions with one right answer (AI Module 1, lesson 5)."] },
    { q: "Stop tokens vs stop sequences: how does generation end?", l: "core", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · LLM fundamentals (stop tokens vs stop sequences)", a: `<h4>Short answer</h4>
<p>Generation is a loop that adds one token at a time until something stops it. A <b>stop token</b> (end-of-sequence, EOS) is a special token in the vocabulary that the model itself learned to produce when it is done; chat models end their turn with a template token, such as <code>&lt;|im_end|&gt;</code> for Qwen. A <b>stop sequence</b> is a string you pass in the request; the serving code watches the decoded text and cuts generation when it appears, and the string is not included in the output. The other two endings are the max-token cap and a tool call. The API tells you which one happened (<code>stop_reason</code> at Anthropic, <code>finish_reason</code> at OpenAI), and you check it on every response.</p>
<h4>Full answer</h4>
<p><b>Who decides.</b> The stop token is the model's decision, so it only works if training taught it: a fine-tune whose answers never end with the EOS token produces a model that rambles on (the SFT code in question 32 appends <code>tok.eos_token</code> to every answer for this reason), and a chat model given the wrong chat template may never emit its end token (AI Module 1, lesson 7). A stop sequence is your decision, enforced in code: useful for base models and few-shot formats ("stop at the next <code>Q:</code>"), and as a guard against the model writing the user's next turn.</p>
<p><b>The four endings</b> (AI Module 1, lesson 5; AI Module 2, lesson 1): Anthropic reports <code>end_turn</code>, <code>stop_sequence</code> (with the matched string), <code>max_tokens</code> or <code>tool_use</code>; OpenAI reports <code>stop</code>, <code>length</code> or <code>tool_calls</code>. A <code>max_tokens</code> ending means the text was cut off mid-thought: truncated JSON is the classic bug (AI Module 2, lesson 7).</p>
<p><b>The streaming detail interviewers like.</b> If you implement stop sequences yourself over a stream, the stop string can arrive split across two chunks. A scripted fake stream (no model) sends <code>"before kick-off."</code>, then <code>"&#92;nFa"</code>, then <code>"n: And parking?"</code>, with the stop sequence <code>"&#92;nFan:"</code>. Real output:</p>
<pre>per-chunk check  stop_reason=end_of_stream  text='Gates open 90 minutes before kick-off.&#92;nFan: And parking?&#92;nBot: Car Park P1 is £15.'
buffered check   stop_reason=stop_sequence  text='Gates open 90 minutes before kick-off.'</pre>
<p>Checking each chunk on its own misses the split string and shows the user a turn the model invented. The fix: search the text so far, and hold back the last <i>len(stop) − 1</i> characters until the next chunk shows they are not the start of the stop string. Match on decoded text, not token ids, because the same string can be split into tokens in different ways.</p>
<h4>Trade-offs</h4>
<ul><li>A stop sequence is reliable and model-independent, but if the string can appear legitimately in the answer (a blank line, a heading) it cuts good output short.</li>
<li>Relying on the stop token alone is clean, but you depend on training and the template being right.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Not checking the stop reason, so a <code>max_tokens</code> cut-off is treated as a complete answer.</li>
<li>Expecting the stop string in the returned text.</li>
<li>Fine-tuning without the end token on the answers.</li></ul>`, code: [{ t: "stop_stream.py (plain Python, scripted stream; real output in the answer)", lang: "Python", src: String.raw`CHUNKS = ["Gates open 90 minutes", " before kick-off.", "\nFa", "n: And parking?", "\nBot: Car Park P1 is £15."]
STOP = "\nFan:"

def naive(chunks, stop):
    out = ""
    for c in chunks:
        if stop in c:                       # checks each chunk on its own
            out += c[: c.index(stop)]
            return out, "stop_sequence"
        out += c
    return out, "end_of_stream"

def buffered(chunks, stop):
    """Search the text so far, and hold back the last len(stop)-1 characters, which could be the start of the stop string."""
    shown, pending = "", ""
    for c in chunks:
        pending += c
        if stop in pending:
            shown += pending[: pending.index(stop)]
            return shown, "stop_sequence"
        keep = len(stop) - 1
        shown, pending = shown + pending[:-keep], pending[-keep:]
    return shown + pending, "end_of_stream"

for name, fn in [("per-chunk check", naive), ("buffered check", buffered)]:
    text, reason = fn(CHUNKS, STOP)
    print(f"{name:16s} stop_reason={reason:14s} text={text!r}")
` }], follow: ["Why does my fine-tuned model never stop? → The training answers did not end with the EOS token, or inference uses a different chat template from training; check both, and set max_new_tokens as a backstop.", "Where is the stop string? → Not in the returned text; Anthropic reports which sequence matched in a stop_sequence field. Append it yourself if your parser needs it."] },
    { q: "What is mechanistic interpretability, and why do AI labs invest in it?", l: "deep", src: "amitshekhariitbhu/ai-engineering-interview-questions (GitHub, 2025–2026) · Safety; Let's Data Science · 50 LLM and AI Engineer Interview Questions for 2026", a: `<h4>Short answer</h4>
<p>Mechanistic interpretability tries to reverse-engineer what a trained network computes, in human-understandable parts: <b>features</b> (directions in the model's internal vectors that stand for a concept) and <b>circuits</b> (how features in one layer combine to produce features and outputs in later layers). Labs invest in it because evaluations only show what a model did on the inputs you tried; looking inside can reveal what it represents and how it reaches an answer, which helps find hidden failure modes, check safety claims, and steer behaviour directly.</p>
<h4>Full answer</h4>
<p><b>The tools</b> are taught in AI Module 3, lesson 6 (the logit lens, probes and sparse autoencoders, with what each can and cannot show; that module's question 18 asks about them). Add one causal tool: <b>activation patching</b>. Run the model on a clean prompt and on a corrupted one, copy one component's activations from the clean run into the corrupted run, and see whether the right answer comes back. Components that restore it are part of the circuit. This is the step from "this layer correlates with X" to "this component causes X".</p>
<p><b>Results worth naming</b> (Anthropic's Transformer Circuits publications): <b>induction heads</b>, attention heads that copy a pattern seen earlier in the context, tied to in-context learning (2022); sparse autoencoders turning a production model's activations into millions of readable features, and amplifying one feature changing behaviour (the Golden Gate Bridge demonstration in "Scaling Monosemanticity", 2024); and attribution graphs that trace a single answer's path through features (2025).</p>
<p><b>Why labs pay for it.</b> (1) Safety cases: behaviour tests cannot cover every input, and a model could act differently when it is not being tested; internals give a second line of evidence. (2) Debugging: find why a model fails, for example the layer where a fine-tune changed behaviour. (3) Control: steering or ablating features is more targeted than retraining. (4) Science: knowing how capabilities form during training.</p>
<p><b>Limits to say out loud.</b> Current methods explain only part of a model's computation; sparse autoencoders do not reconstruct activations perfectly; a convincing story about a feature can be wrong without a causal test; and none of this is yet a guarantee of safety.</p>
<p><b>For an applied engineer:</b> with open models you can probe and patch; with a closed API you see only outputs and sometimes log-probabilities, so your evidence is evals.</p>
<h4>Common mistakes</h4>
<ul><li>Calling an attention heatmap or the model's written reasoning an explanation.</li>
<li>Treating a probe's accuracy as proof the model uses the feature.</li>
<li>Confusing interpretability with explaining one prediction to a user (feature attribution for a credit decision is a different field).</li></ul>`, follow: ["How is it different from evals? → Evals measure behaviour on chosen inputs; interpretability examines the mechanism, so it can, in principle, find problems no test input triggered. Labs use both.", "Would you use it in a product team? → Rarely directly; a probe on an open model's activations as a cheap classifier, or checking what a fine-tune changed, are the realistic uses."] }
  ],
  examples: [
    { tag: "Sports tech", t: "Seventeen duplicate tickets and an agent-time metric", b: `<p>The Riverside FC helpdesk export (Stage 1) had 517 rows and 517 distinct ticket ids, so it looked clean. Grouping by sender and message found 17 pairs. The second copy of each had been closed in under a minute, so it dragged the average down: keeping the last copy gave a mean handle time of 8.62 minutes, keeping the first gave 8.98, the figure Stage 1's baseline used. The case study's whole before/after comparison depended on deduplicating the same way both times (lesson 3).</p>` },
    { tag: "Fintech", t: "A 1,750.5 that failed a test", b: `<p>Checking the "top 3 users" SQL against a plain-Python recomputation failed on one row: support-bot's 4 November average latency was exactly 1,750.5 ms. SQLite's ROUND gives 1751 (half away from zero); Python's round gives 1750 (half to the even neighbour). Neither was wrong; the test was. The fix compared unrounded values. Rounding rules differ between languages, databases and spreadsheets, which matters wherever money is rounded (lesson 2).</p>` },
    { tag: "AI lab", t: "A nucleus of 3 tokens where there should be 2", b: `<p>The first version of our NumPy top-p sampler kept 3 tokens for probabilities [0.5, 0.3, 0.15, 0.05] at p = 0.8. The running total after two tokens was 0.7999999999999999, a hair below 0.8, so the cut moved one token too far. A tolerance of 10⁻¹² fixed it, and the same function then reproduced Module 1's real nucleus sizes on GPT-2 (231 tokens at temperature 1.0, 18 at 0.7). Exact-boundary tests are where floating-point bugs show up (Q34).</p>` },
    { tag: "Fine-tuning", t: "β = 0.1 and the capital of France", b: `<p>Fine-tuning GPT-2 on 8 short club answers with a weak KL penalty (β = 0.1) taught it the answers perfectly and changed its general behaviour: it completed "The capital of France is" with " the North Gate.", a phrase from the training data. With β = 1.0 the average drift on general text fell from 1.213 to 0.343, and the house style was learned only partly. One seed and 40 steps, so a demonstration rather than a benchmark (Q32).</p>` }
  ],
  checklist: [
    "Write top-k cosine in pure Python and in NumPy from memory, and check one against the other on random inputs, including zero vectors and ties",
    "Explain broadcasting with keepdims on a whiteboard, and reproduce the (4, 3) + (4,) error and its fix",
    "Implement stable softmax, multi-head attention and top-p sampling in NumPy, each with at least three asserts",
    "Check your multi-head attention against PyTorch's scaled_dot_product_attention on random weights",
    "Write the per-day top-3 query with RANK and with ROW_NUMBER, and explain when they return different rows",
    "Write the calendar-grid version of 'average daily requests' and show a user whose average changes",
    "Compute a p95 latency in SQLite with window functions, and state the percentile definition you used",
    "Deduplicate a real export (yours, or Stage 1's) with ROW_NUMBER, then prevent reloads with a unique index",
    "Build an SCD Type 2 load (close, then insert), run it twice to prove it is idempotent, and write the as-of join",
    "Answer the 6 MCQs in Q20 without notes and explain each wrong option",
    "Prepare two STAR stories from your own work with measured results and one thing that went wrong",
    "Rehearse a 15-minute project presentation with three decisions, each with options, evidence and the trade-off"
  ],
  project: { t: "Your interview kit: every coding answer, run and tested on your machine", b: `<p>Create a small repository with one file per coding question in this module (even/odd, prime, top-k cosine, merge spans, multi-head attention, top-p, KL-regularised SFT on a tiny model) and one SQL file per query in lessons 2 and 3, each with tests. Add a <code>make test</code> target that runs everything and prints the outputs. Then re-solve each problem from a blank file under time pressure: 15 minutes for the Python ones, 20 for attention and the SQL.</p>
<p>Write a one-page README per area saying what you clarified, which edge cases the tests cover, and one bug your tests caught (you will have at least one; this module had three: a float boundary in top-p, a rounding mismatch in SQL, and the Go modulo sign).</p>
<p><b>Done when:</b> all tests pass from a clean checkout; you can re-solve each problem from memory within the time limit with tests; and you can explain every number your outputs print, including why your timings differ from the ones on this page.</p>` },
  resources: [
    { t: "NumPy: Broadcasting", n: "The official shape rules with diagrams; lesson 1's most common bug.", u: "https://numpy.org/doc/stable/user/basics.broadcasting.html" },
    { t: "NumPy: argpartition", n: "Exact semantics of kth and axis, for linear-time top-k.", u: "https://numpy.org/doc/stable/reference/generated/numpy.argpartition.html" },
    { t: "SQLite: Window Functions", n: "What SQLite supports, including the WINDOW clause used in lesson 2.", u: "https://www.sqlite.org/windowfunctions.html" },
    { t: "SQLite: UPSERT", n: "ON CONFLICT DO NOTHING / DO UPDATE, used for dedup prevention and the Type 1 load.", u: "https://www.sqlite.org/lang_upsert.html" },
    { t: "PostgreSQL tutorial: Window Functions", n: "A clear introduction to PARTITION BY and frames in the most common interview dialect.", u: "https://www.postgresql.org/docs/current/tutorial-window.html" },
    { t: "dbt: Snapshots", n: "How a modern data stack implements SCD Type 2.", u: "https://docs.getdbt.com/docs/build/snapshots" },
    { t: "scikit-learn: Metrics and scoring", n: "Precision, recall, F-beta, average precision and averaging modes, for Q5 and Q6.", u: "https://scikit-learn.org/stable/modules/model_evaluation.html" },
    { t: "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena (Zheng et al., 2023)", n: "Source for judge biases (position, verbosity, self-enhancement) and judge-human agreement, Q27.", u: "https://arxiv.org/abs/2306.05685" },
    { t: "Adding Error Bars to Evals (Miller, 2024)", n: "Standard errors and paired comparisons for LLM evals, Q29.", u: "https://arxiv.org/abs/2411.00640" },
    { t: "The Curious Case of Neural Text Degeneration (Holtzman et al.)", n: "The paper that introduced nucleus (top-p) sampling, Q34.", u: "https://arxiv.org/abs/1904.09751" },
    { t: "Attention Is All You Need (Vaswani et al.)", n: "Section 3.2 defines scaled dot-product and multi-head attention; check your shapes against it, Q33.", u: "https://arxiv.org/abs/1706.03762" },
    { t: "openai/tiktoken", n: "The tokenizer library used in Q31 and Q35, including its special-token safety checks.", u: "https://github.com/openai/tiktoken" },
    { t: "amitshekhariitbhu/ai-engineering-interview-questions", n: "A widely shared 2025–2026 bank; source of questions 42 to 55.", u: "https://github.com/amitshekhariitbhu/ai-engineering-interview-questions" },
    { t: "Let's Data Science: 50 LLM and AI Engineer Interview Questions for 2026", n: "Concept questions on attention, FlashAttention, LoRA maths, ReAct and structured output.", u: "https://letsdatascience.com/blog/50-llm-and-ai-engineer-interview-questions-for-2026" },
    { t: "Robertson and Zaragoza: The Probabilistic Relevance Framework: BM25 and Beyond", n: "The reference for BM25's formula and parameters (question 46).", u: "https://www.staff.city.ac.uk/~sbrp622/papers/foundations_bm25_review.pdf" },
    { t: "Hu et al.: LoRA: Low-Rank Adaptation of Large Language Models", n: "The original LoRA paper: zero-initialised B, the α/r scaling, merging (question 47).", u: "https://arxiv.org/abs/2106.09685" },
    { t: "Ainslie et al. (2023): GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints", n: "Grouped-query attention and converting multi-head checkpoints with about 5% extra training (question 48).", u: "https://arxiv.org/abs/2305.13245" },
    { t: "Hoffmann et al. (2022): Training Compute-Optimal Large Language Models", n: "The Chinchilla paper: about 20 tokens per parameter for a fixed training budget (question 50).", u: "https://arxiv.org/abs/2203.15556" },
    { t: "Muennighoff et al. (2023): Scaling Data-Constrained Language Models", n: "How much repeating training data is worth (question 50).", u: "https://arxiv.org/abs/2305.16264" },
    { t: "Bai et al. (2022): Constitutional AI: Harmlessness from AI Feedback", n: "The critique-and-revise phase and AI-labelled preferences (question 51).", u: "https://arxiv.org/abs/2212.08073" },
    { t: "Post (2018): A Call for Clarity in Reporting BLEU Scores", n: "Why BLEU numbers differ with tokenisation, and the sacreBLEU tool (question 52).", u: "https://arxiv.org/abs/1804.08771" },
    { t: "Anthropic: Stop reasons and fallback", n: "Every stop_reason value (end_turn, max_tokens, stop_sequence, tool_use and more) and the stop_sequence field that names the matched string (question 54).", u: "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons" },
    { t: "Olsson et al. (2022): In-context Learning and Induction Heads", n: "Anthropic's study of the attention heads that copy earlier patterns (question 55).", u: "https://transformer-circuits.pub/2022/in-context-learning-and-induction-heads/index.html" },
    { t: "Templeton et al. (2024): Scaling Monosemanticity", n: "Sparse autoencoders on Claude 3 Sonnet: millions of readable features, and steering by amplifying one (question 55).", u: "https://transformer-circuits.pub/2024/scaling-monosemanticity/" }
  ]
});
