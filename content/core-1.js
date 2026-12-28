window.MODULES = window.MODULES || [];
window.MODULES.push({
  id: "core-1",
  track: "core",
  num: "Core · 1",
  title: "Coding patterns I: arrays, strings, hashing, pointers, binary search, stacks",
  time: "3–4 weeks",
  lede: `Ten patterns behind most array and string interview problems, plus the three sorting algorithms you may have to write by hand, each shown first as a <b>real execution trace</b>, then as a template you can type from memory, with <b>measured</b> brute-force vs optimal timings. Then 25 classic problems, every solution run against asserts and a randomised brute-force check.`,
  tools: ["Big-O analysis", "hash sets and maps", "cyclic sort (array as its own hash)", "reservoir sampling and Fisher-Yates", "collections.Counter / defaultdict", "two pointers", "sliding window", "prefix sums", "difference arrays", "binary search / bisect", "binary search on the answer", "time-based key-value store", "monotonic stack", "monotonic deque", "Min Stack and two-stack queue", "expression evaluation with a stack", "sweep line", "rolling hash (Rabin-Karp)", "interval scheduling (earliest end first)", "merge sort and inversion counting", "3-way partition / quicksort", "counting sort", "heapq", "stress testing against brute force"],
  why: `<p>Most companies hiring AI engineers, AI platform engineers and forward deployed engineers still run at least one data-structures-and-algorithms coding round. It is usually an early filter: you can have shipped RAG systems and Kubernetes operators and still fail it by freezing on "longest substring without repeating characters".</p>
<p>The round is narrow and learnable. Most medium array and string problems are one of about ten patterns in disguise. Once you can spot the pattern from the wording ("contiguous", "sorted", "next greater", "minimum capacity such that"), the shape of the solution is mostly decided, and you spend the interview on details and communication, which is where the score is earned.</p>
<p>You already write Python and Go every day, so syntax is not the gap. The usual gaps are speed of recognition, off-by-one discipline and talking while thinking. Every lesson here opens with one problem and the real trace of its solution: the actual pointer moves, set contents or stack states the code printed when we ran it. Every timing was measured on a laptop (Intel(R) Core(TM) Ultra 7 155H, Python 3.12.3). Your numbers will differ; the growth pattern will not.</p>`,
  lessons: [
    {
      t: "How coding rounds are scored, and a routine for any problem",
      zero: `<p>This module starts the coding track. Before any pattern, here is one small problem solved the way an interviewer wants to see it, with the real run of the code.</p>
<p><b>The problem.</b> A ticket's resale price is listed for each day: <code>[7, 1, 5, 3, 6, 4]</code>. You may buy on one day and sell on a later day. What is the most profit you can make? (0 if no trade makes money.)</p>
<p>The obvious way is to try every buy day with every later sell day. For 6 days that is 15 pairs. The better way walks through the days once and remembers one number: the cheapest price seen so far. This is what that one pass printed, day by day:</p>
<div class="tbl"><table><thead><tr><th>day</th><th>price</th><th>cheapest before today</th><th>profit if we sell today</th><th>best so far</th></tr></thead><tbody><tr><td>0</td><td>7</td><td>none yet</td><td>n/a</td><td><b>0</b></td></tr><tr><td>1</td><td>1</td><td>7</td><td>1 − 7 = −6</td><td><b>0</b></td></tr><tr><td>2</td><td>5</td><td>1</td><td>5 − 1 = 4</td><td><b>4</b></td></tr><tr><td>3</td><td>3</td><td>1</td><td>3 − 1 = 2</td><td><b>4</b></td></tr><tr><td>4</td><td>6</td><td>1</td><td>6 − 1 = 5</td><td><b>5</b></td></tr><tr><td>5</td><td>4</td><td>1</td><td>4 − 1 = 3</td><td><b>5</b></td></tr></tbody></table></div>
<p>Read one row: on day 4 the price is 6, the cheapest earlier price was 1, so selling today would earn 5, the best so far. After the last day the answer is <b>5</b> (buy at 1 on day 1, sell at 6 on day 4).</p>
<p>Both versions give the same answer. The difference is how the work grows. On 100,000 random days, the pair-checking version took <b>649 s (10.8 min)</b> and the one-pass version took <b>13.5 ms</b> on the same laptop.</p>
<div class="callout key"><b>The idea in one line:</b> a coding round checks that you can find a correct idea, find the repeated work in it, remove that work, write clean code and prove it works, while explaining as you go. This lesson gives you a routine that does exactly that, and a way to measure "how the work grows", called Big-O.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 440" role="img" aria-label="One pass over the prices 7 1 5 3 6 4, remembering the cheapest price so far"><g data-s="1"><text class="t-s" x="20" y="40">day</text><text class="t-l" x="20" y="76">price</text><text class="t-s" x="216.0" y="40" text-anchor="middle">0</text><rect class="n" x="176" y="50" width="80" height="40" rx="6"/><text class="t-l" x="216.0" y="76.0" text-anchor="middle">7</text><text class="t-s" x="304.0" y="40" text-anchor="middle">1</text><rect class="n" x="264" y="50" width="80" height="40" rx="6"/><text class="t-l" x="304.0" y="76.0" text-anchor="middle">1</text><text class="t-s" x="392.0" y="40" text-anchor="middle">2</text><rect class="n" x="352" y="50" width="80" height="40" rx="6"/><text class="t-l" x="392.0" y="76.0" text-anchor="middle">5</text><text class="t-s" x="480.0" y="40" text-anchor="middle">3</text><rect class="n" x="440" y="50" width="80" height="40" rx="6"/><text class="t-l" x="480.0" y="76.0" text-anchor="middle">3</text><text class="t-s" x="568.0" y="40" text-anchor="middle">4</text><rect class="n" x="528" y="50" width="80" height="40" rx="6"/><text class="t-l" x="568.0" y="76.0" text-anchor="middle">6</text><text class="t-s" x="656.0" y="40" text-anchor="middle">5</text><rect class="n" x="616" y="50" width="80" height="40" rx="6"/><text class="t-l" x="656.0" y="76.0" text-anchor="middle">4</text><text class="t-b" x="20" y="152">cheapest before</text><text class="t-b" x="20" y="196">sell today</text><text class="t-b" x="20" y="240">best so far</text></g><g data-s="2"><path class="ar" d="M216.0 96 L216.0 118"/><text class="t-n" x="216.0" y="152" text-anchor="middle">none yet</text><text class="t-m" x="216.0" y="196" text-anchor="middle">n/a</text><rect class="n" x="188" y="220" width="56" height="28" rx="6"/><text class="t-l" x="216.0" y="240" text-anchor="middle">0</text></g><g data-s="3"><path class="ar" d="M304.0 96 L304.0 118"/><text class="t-n" x="304.0" y="152" text-anchor="middle">7</text><text class="t-m" x="304.0" y="196" text-anchor="middle">1 − 7 = −6</text><rect class="n" x="276" y="220" width="56" height="28" rx="6"/><text class="t-l" x="304.0" y="240" text-anchor="middle">0</text><rect class="n-ai" x="264" y="50" width="80" height="40" rx="6"/><text class="t-l" x="304.0" y="76.0" text-anchor="middle">1</text></g><g data-s="4"><path class="ar" d="M392.0 96 L392.0 118"/><text class="t-n" x="392.0" y="152" text-anchor="middle">1</text><text class="t-m" x="392.0" y="196" text-anchor="middle">5 − 1 = 4</text><rect class="n-ai" x="364" y="220" width="56" height="28" rx="6"/><text class="t-l" x="392.0" y="240" text-anchor="middle">4</text></g><g data-s="5"><path class="ar" d="M480.0 96 L480.0 118"/><text class="t-n" x="480.0" y="152" text-anchor="middle">1</text><text class="t-m" x="480.0" y="196" text-anchor="middle">3 − 1 = 2</text><rect class="n" x="452" y="220" width="56" height="28" rx="6"/><text class="t-l" x="480.0" y="240" text-anchor="middle">4</text></g><g data-s="6"><path class="ar" d="M568.0 96 L568.0 118"/><text class="t-n" x="568.0" y="152" text-anchor="middle">1</text><text class="t-m" x="568.0" y="196" text-anchor="middle">6 − 1 = 5</text><rect class="n-ok" x="540" y="220" width="56" height="28" rx="6"/><text class="t-l" x="568.0" y="240" text-anchor="middle">5</text></g><g data-s="7"><path class="ar" d="M656.0 96 L656.0 118"/><text class="t-n" x="656.0" y="152" text-anchor="middle">1</text><text class="t-m" x="656.0" y="196" text-anchor="middle">4 − 1 = 3</text><rect class="n" x="628" y="220" width="56" height="28" rx="6"/><text class="t-l" x="656.0" y="240" text-anchor="middle">5</text><rect class="n-ok" x="176" y="280" width="528" height="44" rx="10"/><text class="t-b" x="440" y="308" text-anchor="middle">answer 5: buy at 1 on day 1, sell at 6 on day 4</text></g><g data-s="8"><text class="t-b" x="20" y="368">100,000 random days</text><rect class="n-warn" x="176" y="350" width="250" height="56" rx="10"/><text class="t-l" x="301" y="374" text-anchor="middle">every pair</text><text class="t-n" x="301" y="394" text-anchor="middle">649 s (10.8 min)</text><rect class="n-ok" x="454" y="350" width="250" height="56" rx="10"/><text class="t-l" x="579" y="374" text-anchor="middle">one pass</text><text class="t-n" x="579" y="394" text-anchor="middle">13.5 ms</text><text class="t-s" x="301" y="424" text-anchor="middle">6 days = 15 pairs</text><text class="t-s" x="579" y="424" text-anchor="middle">remember one number</text></g></svg>`, steps: ["The resale price for each of 6 days: 7, 1, 5, 3, 6, 4. Buy on one day, sell on a later day. Below each day we will fill in what the one pass knows.", "Day 0, price 7: there is no earlier day to buy on, so no sale is possible. Best so far is 0.", "Day 1, price 1: the cheapest earlier price is 7, so selling today gives 1 − 7 = −6, worse than 0. Price 1 is the new cheapest (blue).", "Day 2, price 5: cheapest before is 1, so selling today earns 5 − 1 = 4. Best so far becomes 4.", "Day 3, price 3: 3 − 1 = 2, less than 4, so the best stays 4.", "Day 4, price 6: 6 − 1 = 5, a new best (green).", "Day 5, price 4: 4 − 1 = 3, best stays 5. After the last day the answer is 5: buy at 1 on day 1, sell at 6 on day 4.", "Why it matters: on 100,000 random days, checking every pair (15 pairs for just 6 days) took 649 s (10.8 min); the one pass took 13.5 ms."], cap: "The one-pass solution as a trace: each column is one day, filled left to right, carrying only the cheapest price seen so far." },
      how: `<h4>What the interviewer scores</h4>
<p>Companies use different rubrics, but they almost always grade four things. <b>Understanding and communication</b>: did you clarify the problem and explain your thinking? <b>Problem solving</b>: did you find a correct approach and improve it? <b>Code</b>: is it correct, readable, with sensible names? <b>Verification</b>: did you test it yourself and find your own bugs? A silent, perfect solution scores lower than a talked-through one that catches its own off-by-one.</p>
<h4>The routine: seven steps, every time</h4>
<ol>
<li><b>Clarify.</b> "Can the list be empty? Must I sell after buying? If no profit is possible, return 0? How many days at most?" Suppose: up to 10⁵ days, return 0.</li>
<li><b>Examples.</b> Agree on one normal case and one edge case: <code>[7, 1, 5, 3, 6, 4]</code> → 5, <code>[7, 6, 4, 3, 1]</code> → 0.</li>
<li><b>Brute force.</b> Say it even if you will not code it: every buy day i, every later sell day j. That is n(n−1)/2 pairs.</li>
<li><b>Optimise.</b> Ask "what work is repeated?" For each sell day, the brute force rescans every earlier day to find the cheapest. Carry that minimum forward instead.</li>
<li><b>Code.</b> Short, named variables; say the <b>invariant</b> (a statement that is true at every step of the loop): "<code>cheapest</code> is the lowest price before today".</li>
<li><b>Test.</b> Trace one example by hand (like the table above), then edge cases: empty, one day, falling prices, flat prices.</li>
<li><b>Complexity.</b> State time and memory and why: one pass, O(n) time, O(1) extra memory.</li>
</ol>
<h4>Reading the constraint tells you the target</h4>
<p>On this laptop, a plain Python loop of 10 million additions took 428.3 ms, so CPython does roughly 23 million simple steps per second. With a typical limit of a second or two:</p>
<div class="tbl"><table><thead><tr><th>input size n</th><th>steps of O(n²)</th><th>at ~23 million steps/s</th><th>what you need</th></tr></thead><tbody><tr><td>10³</td><td>10⁶</td><td>42.8 ms</td><td>anything up to O(n²) is fine</td></tr><tr><td>10⁴</td><td>10⁸</td><td>4.28 s</td><td>O(n²) is borderline in Python</td></tr><tr><td>10⁵</td><td>10¹⁰</td><td>428 s (7.1 min)</td><td>O(n log n) or O(n)</td></tr><tr><td>10⁹</td><td>10¹⁸</td><td>about 1,400 years</td><td>O(log n) or O(1): binary search or maths</td></tr></tbody></table></div>
<p>A compiled language moves the line but does not remove it. The same pair-checking brute force written in Go took 1.98 s at n = 10⁵, against 649 s (10.8 min) in Python: about 329 times faster, and still over a one-second limit. The Go one-pass version took 0.181 ms.</p>
<p>The table values are estimates from one measured loop, not guarantees, but the order of magnitude is what matters: the size limit in the problem statement is a strong hint about the intended solution. Try it in the widget below: move n and watch O(n²) cross the time limit while O(n log n) stays comfortable.</p>`,
      deep: `<h4>Big-O, defined properly</h4>
<p><b>Big-O</b> describes how the number of steps grows as the input size n grows, ignoring constant factors and small terms. O(n) means "at most some constant times n". O(n²) means doubling n roughly quadruples the work. O(log n) means doubling n adds one step. We usually quote the <b>worst case</b> (the slowest input of size n). <b>Space complexity</b> is the same idea for extra memory.</p>
<p>The measured timings show the definition at work. Each row has 10 times more days than the one before:</p>
<div class="tbl"><table><thead><tr><th>n</th><th>pairs, O(n²)</th><th>one pass, O(n)</th><th>brute ÷ fast</th></tr></thead><tbody><tr><td><b>1,000</b></td><td>72.6 ms</td><td>0.237 ms</td><td>×307</td></tr><tr><td><b>10,000</b></td><td>6.60 s</td><td>2.62 ms</td><td>×2,521</td></tr><tr><td><b>100,000</b></td><td>649 s (10.8 min)</td><td>13.5 ms</td><td>×48,083</td></tr></tbody></table></div>
<p>From 1,000 to 10,000 days the brute force got 91 times slower (10² = 100, as O(n²) predicts) and the one pass got 11 times slower (10, as O(n) predicts). Note also what Big-O hides: at n = 1,000 the "slow" version took only 72.6 ms. If n is always small, the simple version is fine, and saying so is a good senior answer.</p>
<h4>How every solution in this module is checked</h4>
<p>Hand-picked asserts only test the cases you thought of. Every solution here is also run against a <b>randomised brute-force check</b> (often called a stress test): generate thousands of small random inputs, run the slow-but-obviously-correct version and the fast one, and assert they agree. Small inputs (0 to 15 elements) are enough to hit empty lists, duplicates and ties. The real output of this lesson's file:</p>
<div class="worked"><b>Real run of the code below:</b><br><code>6 examples and 3000 random arrays: fast == brute force</code></div>
<p>If a stress test fails, the assert prints the failing input, which is small because the inputs are small. That is the fastest way to find a bug. In an interview where you can run code, writing a brute force plus a ten-line random check is a strong signal.</p>
<h4>Amortised cost</h4>
<p>Some operations are usually cheap and occasionally expensive. Appending to a Python list is O(1) <b>amortised</b>: when the list is full it is copied into a bigger block, but that happens rarely enough that the average over many appends is constant. Lesson 2 shows a real example of this with dictionary resizes.</p>`,
      prod: `<h4>In the real round</h4>
<ul>
<li><b>Budget the time.</b> A reasonable split for a 45-minute round: about 5 minutes clarifying and on examples, 5 on the approach, 15–20 coding, 5–10 testing, the rest for a follow-up. Interviewers often have a harder second part ready, and reaching it is good.</li>
<li><b>When stuck, go back to the brute force.</b> Write it, then ask "what does the inner loop recompute?" Most optimisations in this module come from that question.</li>
<li><b>Take hints well.</b> A hint is not a failure. Repeat it in your words, then use it.</li>
<li><b>Language.</b> Use the language you are fastest in. Python is shorter for most of these problems; if you choose Go, know <code>sort.Slice</code>, maps and slices as stacks well.</li>
</ul>
<div class="callout warn"><b>Pitfall:</b> starting to type before agreeing on the examples. Many failed rounds are correct solutions to a slightly different problem.</div>
<div class="say"><b>Say it in an interview:</b> "The brute force tries every buy and sell pair, which is O(n²); at 10⁵ days that is about 5 × 10⁹ pairs, too slow. The repeated work is finding the cheapest earlier price, so I carry that minimum as I go. One pass, O(n) time, O(1) memory. Let me trace it on the example, then check empty input, one day and falling prices."</div>
<p><b>Next:</b> here we remembered one number. Often you need to remember many things and ask "have I seen this before?" in constant time. That is what hashing does.</p>`,
      widget: "bigo",
      code: [{ t: "Best time to buy and sell: brute force, one pass, and the stress test (the exact file that was run)", lang: "Python", src: String.raw`import random
from typing import List


def max_profit_brute(prices: List[int]) -> int:
    """Try every buy day i and every later sell day j: O(n^2) time."""
    best = 0
    for i in range(len(prices)):
        for j in range(i + 1, len(prices)):
            best = max(best, prices[j] - prices[i])
    return best


def max_profit(prices: List[int]) -> int:
    """One pass, O(n) time, O(1) memory.
    Invariant: before looking at day j, cheapest = min(prices[0..j-1])."""
    cheapest = float("inf")
    best = 0
    for p in prices:
        best = max(best, p - cheapest)   # profit if we sell today
        cheapest = min(cheapest, p)      # today may be the cheapest day to have bought
    return best


if __name__ == "__main__":
    examples = [
        ([7, 1, 5, 3, 6, 4], 5),   # buy at 1, sell at 6
        ([7, 6, 4, 3, 1], 0),      # prices only fall: no profitable trade
        ([], 0),                   # no days
        ([5], 0),                  # one day: cannot buy and sell
        ([2, 2, 2], 0),            # flat prices
        ([1, 2], 1),
    ]
    for prices, want in examples:
        assert max_profit(prices) == want, prices
        assert max_profit_brute(prices) == want, prices
    rng = random.Random(1)
    trials = 3000
    for _ in range(trials):
        a = [rng.randint(1, 50) for _ in range(rng.randint(0, 15))]
        assert max_profit(a) == max_profit_brute(a), a
    print(len(examples), "examples and", trials, "random arrays: fast == brute force")` }],
      quiz: [
        { q: "A problem says n ≤ 10⁵. Your idea is O(n²). What should you do?", o: ["Code it; Python is fast enough", "Say it is the brute force, then look for O(n log n) or O(n), because 10¹⁰ steps is far too slow", "Ask for a smaller n", "Switch to Go, which makes O(n²) fine"], a: 1, why: "At roughly 23 million simple steps per second in CPython, 10¹⁰ steps takes minutes. In our run even Go needed 1.98 s for the O(n²) version at 10⁵; a faster language cannot rescue an algorithm that does 10⁵ times too much work." },
        { q: "From n = 1,000 to n = 10,000 the brute force went from 72.6 ms to 6.60 s. What does that tell you?", o: ["The laptop was busy", "The work grows about 100× when n grows 10×, which is what O(n²) means", "The brute force is O(n)", "Python is slow"], a: 1, why: "10× more input → 10² = 100× more work for a quadratic algorithm. The measured ratio matched almost exactly." },
        { q: "Why compare your solution against a brute force on thousands of small random inputs?", o: ["To measure speed", "Because hand-written asserts only cover cases you thought of; random small inputs find the empty, duplicate and tie cases you missed", "Because interviewers require it", "To make the code longer"], a: 1, why: "A slow but obviously correct version is a reliable oracle. Small random inputs reach odd cases quickly and give you a tiny failing example when something breaks." }
      ]
    },
    {
      t: "Arrays and hashing: sets, maps and counting",
      zero: `<p>In the last lesson the fast solution remembered one number, the cheapest price so far. Often you need to remember many things and ask "have I seen this before?" without rescanning everything. That is the job of a hash set.</p>
<p><b>The problem.</b> A stadium gate scanner logs ticket IDs in order: <code>T-104, T-221, T-087, T-221, T-104</code>. A ticket scanned twice may be a copy. Return the first ID that repeats.</p>
<p>The solution keeps a set called <code>seen</code>. For each scan it asks "is this ID in <code>seen</code>?"; if not, it adds it. The real run:</p>
<div class="tbl"><table><thead><tr><th>i</th><th>scanned ID</th><th>already in <code>seen</code>?</th><th><code>seen</code> after this step</th></tr></thead><tbody><tr><td>0</td><td><code>T-104</code></td><td>no, add it</td><td>{T-104}</td></tr><tr><td>1</td><td><code>T-221</code></td><td>no, add it</td><td>{T-104, T-221}</td></tr><tr><td>2</td><td><code>T-087</code></td><td>no, add it</td><td>{T-104, T-221, T-087}</td></tr><tr><td>3</td><td><code>T-221</code></td><td><b>yes: repeat found</b></td><td>{T-104, T-221, T-087}</td></tr></tbody></table></div>
<p>At step 3 the ID <code>T-221</code> is already in the set, so it is the answer. Each "is it in the set?" question took about the same tiny time, however many IDs were stored. That is the whole trick.</p>
<p>Compare three ways on 100,000 different IDs (the worst case: every method must look at everything). Checking every earlier scan with a nested loop took <b>289 s (4.8 min)</b>. Keeping a <i>list</i> of seen IDs and writing <code>if t in seen_list</code> took <b>70.68 s</b>. Keeping a <i>set</i> took <b>6.65 ms</b>.</p>
<div class="callout key"><b>The idea in one line:</b> when the brute force's inner loop is a search ("is X somewhere earlier?", "how many times have I seen X?"), replace the search with a hash set or hash map lookup, which takes constant time on average.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 430" role="img" aria-label="Gate scanner trace: each ID is checked against the seen set until T-221 repeats"><g data-s="1"><text class="t-l" x="20" y="48">scan log</text><text class="t-s" x="193" y="24" text-anchor="middle">i = 0</text><rect class="n" x="150" y="30" width="86" height="32" rx="6"/><text class="t-b" x="193.0" y="52.0" text-anchor="middle">T-104</text><text class="t-s" x="289" y="24" text-anchor="middle">i = 1</text><rect class="n" x="246" y="30" width="86" height="32" rx="6"/><text class="t-b" x="289.0" y="52.0" text-anchor="middle">T-221</text><text class="t-s" x="385" y="24" text-anchor="middle">i = 2</text><rect class="n" x="342" y="30" width="86" height="32" rx="6"/><text class="t-b" x="385.0" y="52.0" text-anchor="middle">T-087</text><text class="t-s" x="481" y="24" text-anchor="middle">i = 3</text><rect class="n" x="438" y="30" width="86" height="32" rx="6"/><text class="t-b" x="481.0" y="52.0" text-anchor="middle">T-221</text><text class="t-s" x="577" y="24" text-anchor="middle">i = 4</text><rect class="n" x="534" y="30" width="86" height="32" rx="6"/><text class="t-b" x="577.0" y="52.0" text-anchor="middle">T-104</text><text class="t-s" x="20" y="112">scanned</text><text class="t-s" x="420" y="112">seen after this step</text></g><g data-s="2"><text class="t-s" x="20" y="145">i = 0</text><rect class="n" x="70" y="124" width="86" height="32" rx="6"/><text class="t-b" x="113.0" y="146.0" text-anchor="middle">T-104</text><path class="ar" d="M160 140 L252 140"/><path class="n-ai" d="M300 122 L344 140 L300 158 L256 140 Z"/><text class="t-s" x="300" y="145" text-anchor="middle">in seen?</text><path class="ar" d="M346 140 L412 140"/><text class="t-n" x="379" y="134" text-anchor="middle">no, add</text><rect class="n-ai" x="420" y="124" width="86" height="32" rx="6"/><text class="t-b" x="463.0" y="146.0" text-anchor="middle">T-104</text></g><g data-s="3"><text class="t-s" x="20" y="195">i = 1</text><rect class="n" x="70" y="174" width="86" height="32" rx="6"/><text class="t-b" x="113.0" y="196.0" text-anchor="middle">T-221</text><path class="ar" d="M160 190 L252 190"/><path class="n-ai" d="M300 172 L344 190 L300 208 L256 190 Z"/><text class="t-s" x="300" y="195" text-anchor="middle">in seen?</text><path class="ar" d="M346 190 L412 190"/><text class="t-n" x="379" y="184" text-anchor="middle">no, add</text><rect class="n" x="420" y="174" width="86" height="32" rx="6"/><text class="t-b" x="463.0" y="196.0" text-anchor="middle">T-104</text><rect class="n-ai" x="516" y="174" width="86" height="32" rx="6"/><text class="t-b" x="559.0" y="196.0" text-anchor="middle">T-221</text></g><g data-s="4"><text class="t-s" x="20" y="245">i = 2</text><rect class="n" x="70" y="224" width="86" height="32" rx="6"/><text class="t-b" x="113.0" y="246.0" text-anchor="middle">T-087</text><path class="ar" d="M160 240 L252 240"/><path class="n-ai" d="M300 222 L344 240 L300 258 L256 240 Z"/><text class="t-s" x="300" y="245" text-anchor="middle">in seen?</text><path class="ar" d="M346 240 L412 240"/><text class="t-n" x="379" y="234" text-anchor="middle">no, add</text><rect class="n" x="420" y="224" width="86" height="32" rx="6"/><text class="t-b" x="463.0" y="246.0" text-anchor="middle">T-104</text><rect class="n" x="516" y="224" width="86" height="32" rx="6"/><text class="t-b" x="559.0" y="246.0" text-anchor="middle">T-221</text><rect class="n-ai" x="612" y="224" width="86" height="32" rx="6"/><text class="t-b" x="655.0" y="246.0" text-anchor="middle">T-087</text></g><g data-s="5"><text class="t-s" x="20" y="295">i = 3</text><rect class="n-ok" x="70" y="274" width="86" height="32" rx="6"/><text class="t-b" x="113.0" y="296.0" text-anchor="middle">T-221</text><path class="ar" d="M160 290 L252 290"/><path class="n-ai" d="M300 272 L344 290 L300 308 L256 290 Z"/><text class="t-s" x="300" y="295" text-anchor="middle">in seen?</text><path class="ar" d="M346 290 L412 290"/><text class="t-n" x="379" y="284" text-anchor="middle">yes</text><rect class="n" x="420" y="274" width="86" height="32" rx="6"/><text class="t-b" x="463.0" y="296.0" text-anchor="middle">T-104</text><rect class="n-ok" x="516" y="274" width="86" height="32" rx="6"/><text class="t-b" x="559.0" y="296.0" text-anchor="middle">T-221</text><rect class="n" x="612" y="274" width="86" height="32" rx="6"/><text class="t-b" x="655.0" y="296.0" text-anchor="middle">T-087</text><text class="t-b" x="560" y="328" text-anchor="middle">repeat found: T-221</text></g><g data-s="6"><text class="t-b" x="20" y="386">100,000 IDs</text><rect class="n-warn" x="130" y="356" width="180" height="56" rx="10"/><text class="t-l" x="220" y="380" text-anchor="middle">nested loop</text><text class="t-n" x="220" y="400" text-anchor="middle">289 s (4.8 min)</text><rect class="n-warn" x="326" y="356" width="180" height="56" rx="10"/><text class="t-l" x="416" y="380" text-anchor="middle">list of seen</text><text class="t-n" x="416" y="400" text-anchor="middle">70.68 s</text><rect class="n-ok" x="522" y="356" width="180" height="56" rx="10"/><text class="t-l" x="612" y="380" text-anchor="middle">set of seen</text><text class="t-n" x="612" y="400" text-anchor="middle">6.65 ms</text></g></svg>`, steps: ["The gate scanner's log: five ticket IDs in the order they were scanned. We want the first ID that appears twice.", "i = 0, T-104: is it in the set seen? No, so add it. seen = {T-104}.", "i = 1, T-221: not in seen, add it. seen = {T-104, T-221}.", "i = 2, T-087: not in seen, add it. seen now holds 3 IDs.", "i = 3, T-221: yes, it is already in seen. That is the answer, T-221. Each 'in seen?' check costs about the same tiny time however many IDs are stored.", "Why it matters on 100,000 different IDs: checking every earlier scan took 289 s (4.8 min), searching a list of seen IDs took 70.68 s, and a set took 6.65 ms."], cap: "A hash set answers 'seen before?' in constant time on average, so one pass finds the first repeat." },
      how: `<h4>What a hash table does</h4>
<p>A <b>hash function</b> turns a key (a string, a number, a tuple) into a large integer. The table uses that integer to pick one <b>bucket</b> out of an array of buckets, and stores the key there. To look a key up later, it hashes the key again and goes straight to that bucket, instead of scanning everything. A Python <code>set</code> stores keys only; a <code>dict</code> (a <b>hash map</b>) stores a value next to each key. Go has <code>map[K]V</code>, and <code>map[K]struct{}</code> as a set.</p>
<h4>Three jobs cover most problems</h4>
<p><b>1. Membership</b>: "seen before?" The gate scanner above. Also "is target − x seen?" in Two Sum (Q1).</p>
<p><b>2. Counting</b>: a map from key to count. <code>collections.Counter</code> does it in one call. Real output for the goal scorers <code>Kane, Saka, Kane, Palmer, Kane, Saka</code>:</p>
<div class="worked"><code>Counter(scorers)</code> → <code>{'Kane': 3, 'Saka': 2, 'Palmer': 1}</code><br><code>.most_common(2)</code> → <code>[('Kane', 3), ('Saka', 2)]</code></div>
<p><b>3. Grouping</b>: a map from a key to a list. <code>defaultdict(list)</code> creates the empty list the first time a key appears. Grouping five players by team gave <code>{'ENG': ['Kane', 'Saka', 'Palmer'], 'FRA': ['Mbappe', 'Dembele']}</code>. Group Anagrams (Q2) is the same idea with a cleverer key: the letter counts of the word.</p>
<h4>When to recognise it</h4>
<p>Reach for a set or map when the problem says <i>duplicate, unique, seen, count, frequency, most common, pair that sums to, group by</i>, or when your brute force has an inner loop that only searches for something. The cost is memory: one entry per distinct key.</p>
<h4>The template</h4>
<p>The code below has all three jobs plus the brute force and the stress test. Its real run:</p>
<div class="worked"><b>Real run of the code below:</b><br><code>6 examples and 3000 random lists: set version == brute force</code></div>`,
      deep: `<h4>Average O(1), worst case O(n)</h4>
<p>Two different keys can land in the same bucket; this is a <b>collision</b>. The table then checks the few keys in that bucket one by one. With a good hash function and a table that is not too full, a bucket holds about one key, so lookups are O(1) on average. If many keys collide (a bad hash, or an attacker choosing keys on purpose), lookups degrade towards O(n). Interviewers like to hear "O(1) average, O(n) worst case".</p>
<h4>Resizing makes inserts amortised O(1)</h4>
<p>When the table gets too full, Python allocates a bigger one and re-inserts every key. You can see it happen by watching the dict's memory size as keys are added one at a time (real output of <code>sys.getsizeof</code>):</p>
<div class="tbl"><table><thead><tr><th>keys in the dict</th><th>sys.getsizeof(d) jumps to</th></tr></thead><tbody><tr><td>0</td><td>64 bytes</td></tr><tr><td>1</td><td>224 bytes</td></tr><tr><td>6</td><td>352 bytes</td></tr><tr><td>11</td><td>632 bytes</td></tr><tr><td>22</td><td>1168 bytes</td></tr><tr><td>43</td><td>2264 bytes</td></tr><tr><td>86</td><td>4688 bytes</td></tr><tr><td>171</td><td>9304 bytes</td></tr></tbody></table></div>
<p>The size jumps only at 7 points up to 200 keys, roughly doubling each time. Each jump copies everything, but the jumps get rarer, so the average cost per insert stays constant: <b>amortised O(1)</b>.</p>
<h4>Hash values are randomised for strings</h4>
<p>Running <code>print(hash('T-104'))</code> in two fresh Python processes gave <code>-8630705786345150010</code> and then <code>3926065372032721192</code>. Python randomises string hashing per process to make collision attacks hard. Small integers hash to themselves (<code>hash(42)</code> = 42), with one oddity: <code>hash(-1)</code> = -2, because −1 is reserved as an error code inside CPython. Never rely on set iteration order; dicts, by contrast, keep insertion order (guaranteed since Python 3.7).</p>
<h4>Keys must be hashable</h4>
<p>Using a list as a key fails: <code>TypeError: unhashable type: 'list'</code>. A list can change after insertion, which would change its hash and lose it in the table. Use a tuple (or <code>frozenset</code>) instead; that is why Group Anagrams uses <code>tuple(count)</code> as its key. In Go, arrays like <code>[26]int</code> are comparable and can be map keys; slices cannot.</p>
<h4>The measured cost of the three approaches</h4>
<div class="tbl"><table><thead><tr><th>n</th><th>nested loops</th><th><code>in</code> on a list</th><th><code>in</code> on a set</th></tr></thead><tbody><tr><td><b>1,000</b></td><td>14.3 ms</td><td>4.46 ms</td><td>0.032 ms</td></tr><tr><td><b>10,000</b></td><td>1.57 s</td><td>770.2 ms</td><td>0.642 ms</td></tr><tr><td><b>100,000</b></td><td>289 s (4.8 min)</td><td>70.68 s</td><td>6.65 ms</td></tr></tbody></table></div>
<p>The list version is faster than the nested loops because the scan inside <code>in</code> runs in C, but both are O(n²): 10× more IDs, about 100× more time. The set version grows about 10× per row: O(n).</p>
<h4>When extra memory is not allowed: the array is its own hash table</h4>
<p>A set costs one entry per key. When the values are known to lie in <code>1..n</code> (n is the length of the array), you can use the array itself as the table: <b>index v − 1 is the bucket for value v</b>. Two forms of this trick exist. <b>Cyclic sort</b> swaps each value to its home index. <b>Sign marking</b> flips the sign at index v − 1 to record "I have seen v".</p>
<p><b>The problem.</b> First Missing Positive: the smallest positive integer that is not in <code>[3, 4, -1, 1]</code>, in O(n) time and O(1) extra memory. The answer is at most n + 1, so only the values 1..n matter. Real run of cyclic sort:</p>
<div class="tbl"><table><thead><tr><th>i</th><th>swap</th><th>array after</th></tr></thead><tbody><tr><td>0</td><td>value 3 to index 2</td><td>[-1, 4, 3, 1]</td></tr><tr><td>1</td><td>value 4 to index 3</td><td>[-1, 1, 3, 4]</td></tr><tr><td>1</td><td>value 1 to index 0</td><td>[1, -1, 3, 4]</td></tr></tbody></table></div>
<p>Then one scan: index 1 should hold 2 but holds −1, so the answer is <b>2</b>. Values outside 1..n (here −1) are simply left wherever they end up. There is a <code>while</code> inside the <code>for</code>, but every swap puts one value at its home index for good, so there are at most n swaps in total: O(n).</p>
<p>Sign marking solves Find All Duplicates (values in 1..n, each once or twice): for each x, look at index |x| − 1; if it is already negative you have seen |x| before, otherwise make it negative. Real run: <code>[4, 3, 2, 7, 8, 2, 3, 1]</code> → <code>[2, 3]</code>, and the code restores the signs afterwards.</p>
<p><b>Measured</b> (peak extra memory with <code>tracemalloc</code>, a missing value somewhere in a shuffled 1..n):</p>
<div class="tbl"><table><thead><tr><th>n</th><th>cyclic sort: time</th><th>cyclic sort: extra memory</th><th>set: time</th><th>set: extra memory</th></tr></thead><tbody><tr><td><b>100,000</b></td><td>14.7 ms</td><td>212 bytes</td><td>4.8 ms</td><td>6.3 MB</td></tr><tr><td><b>1,000,000</b></td><td>261.3 ms</td><td>212 bytes</td><td>56.5 ms</td><td>50.3 MB</td></tr></tbody></table></div>
<p>In Python the set is about 4× faster, because building it runs in C. Cyclic sort wins on memory: 212 bytes against 50.3 MB. That is the trade the interviewer is asking about when they say "O(1) extra space".</p>
<p><b>Use it when</b> the values are in a known range like 1..n or 0..n, the problem asks for O(1) extra memory, and you may modify the input (say that you are doing so, and offer to restore it). <b>Do not use it when</b> the values are arbitrary (IDs, large numbers), the input is read-only or shared, or memory is not a constraint: then a set is simpler and, in Python, faster. Missing Number also has an XOR solution (see Core 3, lesson 8). Question 23 is First Missing Positive in interview form.</p>
<h4>Randomised designs: pick at random in O(1), sample a stream, shuffle fairly</h4>
<p><b>Insert, delete and get-random, all O(1).</b> A set deletes in O(1) but cannot pick a random element without walking it, because it has no positions. A list picks <code>items[random index]</code> in O(1) but deletes in O(n). Use both: a list of values plus a dict from value to its index in the list. To delete, move the <b>last</b> item into the hole and pop the end, so nothing shifts. Real run: insert 10, 20, 30, 40, then remove 20 → <code>items = [10, 40, 30]</code>, <code>pos = {10: 0, 30: 2, 40: 1}</code> (40 moved into slot 1). Calling get-random 300,000 times returned 10: 99,769, 30: 99,798, 40: 100,433 times. 2,000 random operation sequences matched a plain Python set.</p>
<p><b>Reservoir sampling</b> picks k items uniformly at random from a stream whose length you do not know, in one pass and O(k) memory. Keep the first k items. Item number i (counting from 0, i ≥ k) replaces a random slot with probability k / (i + 1). Real run, k = 3 from a stream of 10 items, repeated 100,000 times: each item should be picked 30,000 times; the counts were</p>
<div class="worked"><code>[29883, 29836, 29882, 30105, 30215, 30015, 29947, 30048, 29968, 30101]</code><br>chi-square = 4.28 (9 degrees of freedom; above 16.92 would be suspicious at the 5% level)</div>
<p>The <b>chi-square statistic</b> adds up (observed − expected)² / expected over the items. A value this small means the counts are as close to equal as random noise allows. One pass over a 1,000,000-item stream with k = 5 took 189 ms. At work this is how you keep a fixed-size random sample of production traffic, for example 200 real user questions per day for an evaluation set, without storing the whole day.</p>
<p><b>Fisher-Yates shuffle.</b> For i from n − 1 down to 1, swap <code>a[i]</code> with <code>a[j]</code>, j random in 0..i. Every order is equally likely. The tempting version, "swap each position with <i>any</i> position", is biased: with 3 items it has 3 × 3 × 3 = 27 equally likely paths, which cannot spread evenly over 6 orders. Real counts from 600,000 shuffles of <code>[a, b, c]</code> (100,000 expected each):</p>
<div class="tbl"><table><thead><tr><th>order</th><th>abc</th><th>acb</th><th>bac</th><th>bca</th><th>cab</th><th>cba</th></tr></thead><tbody><tr><td>Fisher-Yates</td><td>100,110</td><td>99,789</td><td>99,953</td><td>99,970</td><td>100,053</td><td>100,125</td></tr><tr><td>naive</td><td>89,200</td><td>111,120</td><td>111,267</td><td>110,519</td><td>88,610</td><td>89,284</td></tr></tbody></table></div>
<p>The naive orders come out near 4/27 and 5/27 of the runs, exactly as the counting argument predicts. <b>In real code</b> use <code>random.shuffle</code> (it is Fisher-Yates) and <code>random.sample</code>; write them by hand only when asked. The bias matters wherever fairness does: A/B test assignment, train/test splits, picking which examples a model is evaluated on.</p>
<h4>Majority element in O(1) memory: the Boyer-Moore vote</h4>
<p>The <b>majority element</b> is the value that appears more than n/2 times. A <code>Counter</code> finds it but stores one entry per distinct value. The <b>Boyer-Moore majority vote</b> needs two variables: a candidate and a count. An item equal to the candidate adds 1, any other item subtracts 1, and when the count is 0 the next item becomes the new candidate. Think of it as cancelling each vote against one vote for somebody else: a value with more than half of all votes cannot be cancelled completely. Real run on seven fans' player-of-the-match votes:</p>
<div class="tbl"><table><thead><tr><th>vote</th><th>Ade</th><th>Ade</th><th>Bo</th><th>Bo</th><th>Bo</th><th>Ade</th><th>Ade</th></tr></thead><tbody><tr><td>candidate</td><td>Ade</td><td>Ade</td><td>Ade</td><td>Ade</td><td>Bo</td><td>Bo</td><td>Ade</td></tr><tr><td>count</td><td>1</td><td>2</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td></tr></tbody></table></div>
<p>Ade wins with 4 of 7. <b>The catch:</b> the vote only promises "if a majority exists, it is the candidate". For <code>[Ade, Bo, Cruz]</code> the candidate ends as Cruz, who has one vote in three. LeetCode 169 guarantees a majority; when the problem does not, count the candidate in a second pass. 20,000 random lists, with and without a majority, matched <code>Counter</code>. On 1,000,000 votes with about 500,000 distinct values, peak extra memory was <b>112 bytes</b> against <b>31.5 MB</b> for <code>Counter</code>.</p>
<p><b>Use it when</b> memory is the constraint or the data is a stream you may read at most twice. The same idea with two candidates finds every value above n/3 (LeetCode 229). In everyday code, <code>Counter</code> is clearer.</p>`,
      prod: `<ul>
<li><b>Deduplicating events</b> (webhook retries, double-submitted payments, repeated scans) is this pattern at work: keep the IDs you have processed. At scale the set lives in Redis or a database unique index, and you give it an expiry. AI Module 6, lesson 7 uses the same idea as an <b>idempotency key</b> (a unique ID per action, so a repeated request is recognised and not executed twice) for agent tool calls.</li>
<li><b>Memory is the price.</b> Measured with <code>tracemalloc</code>: 100,000 IDs like <code>T-12345</code> took 5.6 MB as strings, and the set holding them added another 4.2 MB. For hundreds of millions of keys you need a different structure (a database, or a probabilistic filter that accepts a small false-positive rate).</li>
<li><b>Counter is a dict.</b> Missing keys read as 0, and <code>most_common(k)</code> is O(n log k).</li>
</ul>
<div class="callout warn"><b>Pitfall:</b> <code>if x in some_list</code> inside a loop looks like one line but is a hidden O(n) scan. In our run it turned an O(n) job into 70.68 s.</div>
<div class="say"><b>Say it in an interview:</b> "The brute force's inner loop is a search, so I'll replace it with a hash set: O(1) average per lookup, O(n) total, at the cost of O(n) memory. Worst case is O(n) per lookup with heavy collisions, but Python randomises string hashes so that is not a practical concern here."</div>
<p><b>Next:</b> hashing buys speed with memory. When the array is sorted, two pointers often give the same speed with no extra memory at all.</p>`,
      code: [
        { t: "Membership, counting and grouping, with brute force and stress test (the exact file that was run)", lang: "Python", src: String.raw`import random
from collections import Counter, defaultdict
from typing import Dict, List, Optional


def first_repeat_brute(ids: List[str]) -> Optional[str]:
    """For each scan, look back at every earlier scan: O(n^2)."""
    for j in range(len(ids)):
        for i in range(j):
            if ids[i] == ids[j]:
                return ids[j]
    return None


def first_repeat(ids: List[str]) -> Optional[str]:
    """Set of IDs seen so far: O(n) time, O(n) memory."""
    seen = set()
    for t in ids:
        if t in seen:          # average O(1): hash t, look in one bucket
            return t
        seen.add(t)
    return None


def goals_per_player(scorers: List[str]) -> Dict[str, int]:
    """Counting: a dict from key to count. Counter does exactly this."""
    return Counter(scorers)


def group_by_team(players: List[tuple]) -> Dict[str, List[str]]:
    """Grouping: a dict from key to a list. defaultdict(list) creates the list on first use."""
    groups = defaultdict(list)
    for name, team in players:
        groups[team].append(name)
    return dict(groups)


if __name__ == "__main__":
    assert first_repeat(["T-104", "T-221", "T-087", "T-221", "T-104"]) == "T-221"
    assert first_repeat(["A", "B", "C"]) is None
    assert first_repeat([]) is None
    assert first_repeat(["A", "A"]) == "A"
    assert goals_per_player(["Kane", "Saka", "Kane"]) == {"Kane": 2, "Saka": 1}
    assert group_by_team([("Kane", "ENG"), ("Mbappe", "FRA"), ("Saka", "ENG")]) == {
        "ENG": ["Kane", "Saka"], "FRA": ["Mbappe"]}
    rng = random.Random(2)
    trials = 3000
    for _ in range(trials):
        ids = [rng.choice("ABCDEFGHIJ") for _ in range(rng.randint(0, 8))]
        assert first_repeat(ids) == first_repeat_brute(ids), ids
    print("6 examples and", trials, "random lists: set version == brute force")` },
        { t: "Go: map as counter, map[string]struct{} as a set, an array as a map key (ran: all tests passed)", lang: "Go", src: String.raw`package main

import "fmt"

// countWords: map[string]int is Go's counter; a missing key reads as 0.
func countWords(words []string) map[string]int {
	count := make(map[string]int, len(words))
	for _, w := range words {
		count[w]++
	}
	return count
}

// firstRepeat: map[T]struct{} is the idiomatic set (struct{} takes zero bytes).
func firstRepeat(ids []string) (string, bool) {
	seen := make(map[string]struct{})
	for _, id := range ids {
		if _, ok := seen[id]; ok {
			return id, true
		}
		seen[id] = struct{}{}
	}
	return "", false
}

// anagramKey: arrays are comparable in Go, so [26]int can be a map key (slices cannot).
func anagramKey(s string) [26]int {
	var k [26]int
	for _, ch := range s {
		k[ch-'a']++
	}
	return k
}

func main() {
	c := countWords([]string{"goal", "foul", "goal"})
	if c["goal"] != 2 || c["offside"] != 0 {
		panic("countWords")
	}
	if id, ok := firstRepeat([]string{"P7", "P3", "P3"}); !ok || id != "P3" {
		panic("firstRepeat")
	}
	groups := map[[26]int][]string{}
	for _, w := range []string{"eat", "tea", "bat"} {
		k := anagramKey(w)
		groups[k] = append(groups[k], w)
	}
	if len(groups) != 2 {
		panic("groups")
	}
	fmt.Println("all tests passed")
}` },
        { t: "Cyclic sort and sign marking: First Missing Positive and Find All Duplicates, with set-based checks, timings and tracemalloc (the exact file that was run)", lang: "Python", src: String.raw`import random
import time
import tracemalloc
from typing import List


def first_missing_positive(nums: List[int], trace: bool = False) -> int:
    """Cyclic sort: put every value v in 1..n at index v-1, then the first index i
    with nums[i] != i+1 gives the answer i+1. O(n) time, O(1) extra memory (modifies nums)."""
    n = len(nums)
    for i in range(n):
        # keep swapping until nums[i] is out of range or already where it belongs
        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:
            j = nums[i] - 1
            nums[i], nums[j] = nums[j], nums[i]
            if trace:
                print(f"i={i}: swap value {nums[j]} into index {j} -> {nums}")
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1


def first_missing_positive_set(nums: List[int]) -> int:
    """Brute force with a set: O(n) time, O(n) extra memory."""
    seen = set(nums)
    k = 1
    while k in seen:
        k += 1
    return k


def find_duplicates(nums: List[int]) -> List[int]:
    """Values are in 1..n, each appears once or twice. Use the sign of nums[v-1]
    as a 'seen v' flag: index-as-hash. O(n) time, O(1) extra (besides the output)."""
    out = []
    for x in nums:
        v = abs(x)
        if nums[v - 1] < 0:
            out.append(v)
        else:
            nums[v - 1] = -nums[v - 1]
    for i in range(len(nums)):          # restore the input
        nums[i] = abs(nums[i])
    return out


def find_duplicates_brute(nums: List[int]) -> List[int]:
    seen, out = set(), []
    for x in nums:
        if x in seen:
            out.append(x)
        seen.add(x)
    return out


def peak_bytes(f, data):
    tracemalloc.start()
    f(data)
    peak = tracemalloc.get_traced_memory()[1]
    tracemalloc.stop()
    return peak


if __name__ == "__main__":
    print("trace of first_missing_positive([3, 4, -1, 1]):")
    a = [3, 4, -1, 1]
    print("answer:", first_missing_positive(a, trace=True), "final array:", a)

    assert first_missing_positive([1, 2, 0]) == 3
    assert first_missing_positive([7, 8, 9, 11, 12]) == 1
    assert first_missing_positive([]) == 1
    assert first_missing_positive([1, 1]) == 2
    assert find_duplicates([4, 3, 2, 7, 8, 2, 3, 1]) == [2, 3]
    rng = random.Random(11)
    trials = 2000
    for _ in range(trials):
        n = rng.randint(0, 12)
        a = [rng.randint(-3, n + 2) for _ in range(n)]
        assert first_missing_positive(a[:]) == first_missing_positive_set(a)
        vals = list(range(1, n + 1)); rng.shuffle(vals)
        d = rng.randint(0, n // 2)
        b = vals[:n - d] + vals[:d]          # vals[:d] appear twice, length n, values in 1..n
        rng.shuffle(b)
        assert find_duplicates(b[:]) == find_duplicates_brute(b)
    print("4 + 1 example asserts passed;", trials, "random arrays match the set versions")

    for n in (100_000, 1_000_000):
        base = list(range(1, n + 1))
        rng.shuffle(base)
        base[rng.randrange(n)] = -5            # one value is missing
        expect = first_missing_positive_set(base)
        m_set = peak_bytes(first_missing_positive_set, base)
        work = base[:]
        m_cyc = peak_bytes(first_missing_positive, work)
        work = base[:]
        t = time.perf_counter(); r1 = first_missing_positive(work); t1 = time.perf_counter() - t
        t = time.perf_counter(); r2 = first_missing_positive_set(base); t2 = time.perf_counter() - t
        assert r1 == r2 == expect
        print(f"n = {n:,}: cyclic sort {t1*1e3:.1f} ms, peak extra {m_cyc:,} bytes | "
              f"set {t2*1e3:.1f} ms, peak extra {m_set/1e6:.1f} MB")` },
        { t: "Insert/delete/get-random in O(1), reservoir sampling and Fisher-Yates vs the naive shuffle, with frequency tables (the exact file that was run)", lang: "Python", src: String.raw`import random
import time
from collections import Counter
from itertools import permutations
from typing import Iterable, List


class RandomizedSet:
    """insert, remove and get_random, all O(1) average.
    items holds the values (so random.choice is O(1)); pos maps value -> index in items.
    remove swaps the victim with the last item, then pops the end."""

    def __init__(self, rng: random.Random):
        self.items: List[int] = []
        self.pos = {}
        self.rng = rng

    def insert(self, x: int) -> bool:
        if x in self.pos:
            return False
        self.pos[x] = len(self.items)
        self.items.append(x)
        return True

    def remove(self, x: int) -> bool:
        if x not in self.pos:
            return False
        i, last = self.pos[x], self.items[-1]
        self.items[i] = last            # move the last item into the hole
        self.pos[last] = i
        self.items.pop()
        del self.pos[x]
        return True

    def get_random(self) -> int:
        return self.items[self.rng.randrange(len(self.items))]


def reservoir_sample(stream: Iterable[int], k: int, rng: random.Random) -> List[int]:
    """Algorithm R: keep the first k items; item number i (0-based, i >= k) replaces a
    random slot with probability k/(i+1). One pass, O(k) memory, stream length unknown."""
    sample = []
    for i, x in enumerate(stream):
        if i < k:
            sample.append(x)
        else:
            j = rng.randrange(i + 1)     # 0..i inclusive
            if j < k:
                sample[j] = x
    return sample


def fisher_yates(a: List, rng: random.Random) -> None:
    """Unbiased in-place shuffle: position i swaps with a random position in 0..i."""
    for i in range(len(a) - 1, 0, -1):
        j = rng.randrange(i + 1)
        a[i], a[j] = a[j], a[i]


def naive_shuffle(a: List, rng: random.Random) -> None:
    """Looks right, is biased: every position swaps with ANY position. n^n equally likely
    paths onto n! orders; 27 is not divisible by 6, so some orders must be more common."""
    n = len(a)
    for i in range(n):
        j = rng.randrange(n)
        a[i], a[j] = a[j], a[i]


if __name__ == "__main__":
    rng = random.Random(5)
    # 1. RandomizedSet vs a plain Python set as the brute force
    trials = 2000
    for _ in range(trials):
        rs, ref = RandomizedSet(rng), set()
        for _ in range(rng.randint(1, 40)):
            op, x = rng.random(), rng.randint(0, 9)
            if op < 0.45:
                assert rs.insert(x) == (x not in ref); ref.add(x)
            elif op < 0.9:
                assert rs.remove(x) == (x in ref); ref.discard(x)
            elif ref:
                assert rs.get_random() in ref
            assert sorted(rs.items) == sorted(ref)
            assert all(rs.items[i] == v for v, i in rs.pos.items())
    print(trials, "random operation sequences: RandomizedSet == set")
    rs = RandomizedSet(rng)
    for x in (10, 20, 30, 40):
        rs.insert(x)
    rs.remove(20)
    print("after insert 10,20,30,40 and remove 20: items =", rs.items, "pos =", rs.pos)
    c = Counter(rs.get_random() for _ in range(300_000))
    print("get_random x 300,000:", dict(sorted(c.items())))

    # 2. Reservoir sampling: k = 3 from a stream of 10 items, 100,000 runs
    runs = 100_000
    c = Counter()
    for _ in range(runs):
        c.update(reservoir_sample(range(10), 3, rng))
    print(f"reservoir k=3 from 10 items, {runs:,} runs (expected 30,000 each):",
          [c[i] for i in range(10)])
    chi2 = sum((c[i] - 30_000) ** 2 / 30_000 for i in range(10))
    print(f"chi-square = {chi2:.2f} (9 degrees of freedom; above 16.92 would be suspicious at the 5% level)")
    t = time.perf_counter()
    s = reservoir_sample(iter(range(1_000_000)), 5, rng)
    print(f"one pass over a 1,000,000-item stream, k=5: {s} in {(time.perf_counter()-t)*1e3:.0f} ms")

    # 3. Fisher-Yates vs naive shuffle on [a, b, c], 600,000 shuffles each
    runs = 600_000
    for name, f in (("fisher_yates", fisher_yates), ("naive", naive_shuffle)):
        c = Counter()
        for _ in range(runs):
            a = ["a", "b", "c"]
            f(a, rng)
            c["".join(a)] += 1
        row = {"".join(p): c["".join(p)] for p in permutations("abc")}
        print(f"{name:13s} (expected 100,000 each):", row)` },
        { t: "Boyer-Moore majority vote with a verification pass, checked against Counter on 20,000 random lists (real output at the end)", lang: "Python", src: String.raw`import random
import tracemalloc
from collections import Counter


def majority(nums):
    """Boyer-Moore vote: returns the value that appears more than n/2 times, or None."""
    cand, count = None, 0
    for x in nums:
        if count == 0:
            cand = x
        count += 1 if x == cand else -1
    # the vote only guarantees: IF a majority exists, it is cand. Check it.
    return cand if nums.count(cand) * 2 > len(nums) else None


if __name__ == "__main__":
    votes = ["Ade", "Ade", "Bo", "Bo", "Bo", "Ade", "Ade"]   # player of the match, 7 fans
    cand, count = None, 0
    for x in votes:
        if count == 0:
            cand = x
        count += 1 if x == cand else -1
        print(f"  {x:4} -> candidate {cand}, count {count}")
    print("winner:", majority(votes))
    print("['Ade', 'Bo', 'Cruz'] -> candidate after the vote: Cruz; verified:", majority(["Ade", "Bo", "Cruz"]))
    rng = random.Random(6)
    for _ in range(20_000):
        nums = [rng.randint(0, 3) for _ in range(rng.randint(1, 15))]
        v, c = Counter(nums).most_common(1)[0]
        assert majority(nums) == (v if 2 * c > len(nums) else None), nums
    print("20000 random lists match Counter (with and without a majority)")
    n = 1_000_000
    big = [7] * (n // 2 + 1) + [rng.randrange(10**9) for _ in range(n // 2 - 1)]
    rng.shuffle(big)
    tracemalloc.start(); majority(big); _, p1 = tracemalloc.get_traced_memory(); tracemalloc.stop()
    tracemalloc.start(); Counter(big).most_common(1); _, p2 = tracemalloc.get_traced_memory(); tracemalloc.stop()
    print(f"1,000,000 votes, ~500,000 distinct: Boyer-Moore peak extra memory {p1:,} bytes | Counter {p2/1e6:.1f} MB")` }
      ],
      quiz: [
        { q: "Why was <code>if t in seen_list</code> so much slower than <code>if t in seen_set</code> on 100,000 IDs?", o: ["Lists use more memory", "A list membership test scans the list, O(n) each time, so the whole loop is O(n²); a set jumps to one bucket, O(1) on average", "Sets are written in C and lists are not", "The list version had a bug"], a: 1, why: "Both are implemented in C. The difference is the algorithm: a scan versus a hash lookup. That is why the list version grew about 100× per 10× more input." },
        { q: "You want to use a list of letter counts as a dictionary key. What happens and what do you do?", o: ["It works", "TypeError: unhashable type: 'list'; convert it with tuple(...)", "It works but is slow", "Use str(list) always"], a: 1, why: "Mutable objects cannot be keys because their hash could change after insertion. A tuple holds the same values and is hashable." },
        { q: "An interviewer asks: \"Is a hash lookup always O(1)?\" The best answer is:", o: ["Yes", "O(1) on average; O(n) in the worst case when many keys collide; inserts are amortised O(1) because of occasional resizes", "No, it is O(log n)", "Only for integers"], a: 1, why: "Collisions and resizing are the two details behind the O(1) claim. Our run showed the resize points directly." },
        { q: "First Missing Positive by cyclic sort has a <code>while</code> loop inside a <code>for</code> loop. Why is it still O(n)?", o: ["The while loop runs at most once per i", "Every swap puts one value at its home index for good, so there are at most n swaps in the whole run", "Because the answer is at most n + 1", "It is O(n log n), like sorting"], a: 1, why: "Count the total work, not the work per step: a value that is home is never moved again, so all the while iterations together are at most n swaps. The same amortised argument as the monotonic stack." },
        { q: "In the O(1) insert/delete/get-random design, how do you delete a value from the middle of the list in O(1)?", o: ["list.remove(x)", "Move the last item into the deleted slot, update its index in the dict, then pop the end", "Mark it as deleted and skip it in get-random", "Keep the list sorted and binary-search it"], a: 1, why: "list.remove shifts everything after the hole (O(n)). Swapping in the last item needs no shifting; the dict lookup tells you where the hole is. Tombstones break get-random's uniformity or make it loop." },
        { q: "\"For each position i, swap it with a random position anywhere in the array.\" Why is this shuffle biased?", o: ["It is not biased", "It has nⁿ equally likely swap sequences, and nⁿ is not divisible by n! (27 paths over 6 orders for n = 3), so some orders must come up more often", "Because Python's random is not truly random", "Because it swaps an element with itself sometimes"], a: 1, why: "The measured counts were near 4/27 and 5/27 of the runs. Fisher-Yates draws j from 0..i, giving exactly n! equally likely paths, one per order." },
        { q: "After a Boyer-Moore vote over [Ade, Bo, Cruz] the candidate is Cruz. What should the code do?", o: ["Return Cruz", "Count Cruz in a second pass; with 1 of 3 votes there is no majority", "Restart the vote from the end", "Return the first item"], a: 1, why: "The vote only guarantees that a majority, if one exists, ends as the candidate. Without that guarantee, verify with one more pass: 1 × 2 is not more than 3, so the answer is 'no majority'." }
      ]
    },
    {
      t: "Two pointers",
      zero: `<p>In the last lesson a hash set made "have I seen this?" instant, at the cost of memory for every element. When the array is <b>sorted</b>, you can often get the same speed with no extra memory, using two indices that walk through it.</p>
<p><b>The problem.</b> Player ratings, sorted: <code>[12, 18, 25, 31, 40, 47, 55, 63]</code>. A fantasy-team budget is exactly 80. Find two players whose ratings add up to 80.</p>
<p>Put one pointer <code>lo</code> at the smallest rating and one pointer <code>hi</code> at the largest. Add them. Too small? Move <code>lo</code> right to get a bigger number. Too big? Move <code>hi</code> left. The real run:</p>
<div class="tbl"><table><thead><tr><th>step</th><th>lo</th><th>hi</th><th>a[lo] + a[hi]</th><th>move</th></tr></thead><tbody><tr><td>1</td><td>0 (a=12)</td><td>7 (a=63)</td><td>75 &lt; 80</td><td><b>lo += 1</b></td></tr><tr><td>2</td><td>1 (a=18)</td><td>7 (a=63)</td><td>81 &gt; 80</td><td><b>hi -= 1</b></td></tr><tr><td>3</td><td>1 (a=18)</td><td>6 (a=55)</td><td>73 &lt; 80</td><td><b>lo += 1</b></td></tr><tr><td>4</td><td>2 (a=25)</td><td>6 (a=55)</td><td>80 = 80</td><td><b>found</b></td></tr></tbody></table></div>
<p>Four sums instead of checking all 28 pairs. The answer is indices 2 and 6: ratings 25 + 55 = 80. The figure shows the same four steps: blue is <code>lo</code>, amber is <code>hi</code>, and grey numbers are positions already ruled out.</p>
<div class="callout key"><b>The idea in one line:</b> two pointers work when, at every step, the sorted order lets you prove that one end can never be part of the answer, so you throw it away and move on. Each step discards one element, so the whole scan is O(n).</div>`,
      fig: { svg: `<svg viewBox="0 0 720 440" role="img" aria-label="Two pointers moving inward on the sorted ratings array until 25 + 55 = 80"><g data-s="1"><text class="t-b" x="20" y="74">ratings</text><text class="t-s" x="122.0" y="36" text-anchor="middle">i=0</text><text class="t-s" x="180.0" y="36" text-anchor="middle">i=1</text><text class="t-s" x="238.0" y="36" text-anchor="middle">i=2</text><text class="t-s" x="296.0" y="36" text-anchor="middle">i=3</text><text class="t-s" x="354.0" y="36" text-anchor="middle">i=4</text><text class="t-s" x="412.0" y="36" text-anchor="middle">i=5</text><text class="t-s" x="470.0" y="36" text-anchor="middle">i=6</text><text class="t-s" x="528.0" y="36" text-anchor="middle">i=7</text><rect class="n" x="96" y="50" width="52" height="34" rx="6"/><text class="t-l" x="122.0" y="73.0" text-anchor="middle">12</text><rect class="n" x="154" y="50" width="52" height="34" rx="6"/><text class="t-l" x="180.0" y="73.0" text-anchor="middle">18</text><rect class="n" x="212" y="50" width="52" height="34" rx="6"/><text class="t-l" x="238.0" y="73.0" text-anchor="middle">25</text><rect class="n" x="270" y="50" width="52" height="34" rx="6"/><text class="t-l" x="296.0" y="73.0" text-anchor="middle">31</text><rect class="n" x="328" y="50" width="52" height="34" rx="6"/><text class="t-l" x="354.0" y="73.0" text-anchor="middle">40</text><rect class="n" x="386" y="50" width="52" height="34" rx="6"/><text class="t-l" x="412.0" y="73.0" text-anchor="middle">47</text><rect class="n" x="444" y="50" width="52" height="34" rx="6"/><text class="t-l" x="470.0" y="73.0" text-anchor="middle">55</text><rect class="n" x="502" y="50" width="52" height="34" rx="6"/><text class="t-l" x="528.0" y="73.0" text-anchor="middle">63</text><text class="t-s" x="570" y="64">target</text><text class="t-l" x="570" y="84">80</text></g><g data-s="2"><text class="t-s" x="20" y="140">step 1</text><rect class="n-ai" x="96" y="118" width="52" height="34" rx="6"/><text class="t-l" x="122.0" y="141.0" text-anchor="middle">12</text><rect class="n" x="154" y="118" width="52" height="34" rx="6"/><text class="t-l" x="180.0" y="141.0" text-anchor="middle">18</text><rect class="n" x="212" y="118" width="52" height="34" rx="6"/><text class="t-l" x="238.0" y="141.0" text-anchor="middle">25</text><rect class="n" x="270" y="118" width="52" height="34" rx="6"/><text class="t-l" x="296.0" y="141.0" text-anchor="middle">31</text><rect class="n" x="328" y="118" width="52" height="34" rx="6"/><text class="t-l" x="354.0" y="141.0" text-anchor="middle">40</text><rect class="n" x="386" y="118" width="52" height="34" rx="6"/><text class="t-l" x="412.0" y="141.0" text-anchor="middle">47</text><rect class="n" x="444" y="118" width="52" height="34" rx="6"/><text class="t-l" x="470.0" y="141.0" text-anchor="middle">55</text><rect class="n-fde" x="502" y="118" width="52" height="34" rx="6"/><text class="t-l" x="528.0" y="141.0" text-anchor="middle">63</text><text class="t-n" x="122.0" y="166" text-anchor="middle">lo</text><text class="t-n" x="528.0" y="166" text-anchor="middle">hi</text><text class="t-m" x="570" y="134">12 + 63 = 75 &lt; 80</text><text class="t-n" x="570" y="152">→ lo += 1</text></g><g data-s="3"><text class="t-s" x="20" y="204">step 2</text><rect class="n-off" x="96" y="182" width="52" height="34" rx="6"/><text class="t-l" x="122.0" y="205.0" text-anchor="middle" opacity=".4">12</text><rect class="n-ai" x="154" y="182" width="52" height="34" rx="6"/><text class="t-l" x="180.0" y="205.0" text-anchor="middle">18</text><rect class="n" x="212" y="182" width="52" height="34" rx="6"/><text class="t-l" x="238.0" y="205.0" text-anchor="middle">25</text><rect class="n" x="270" y="182" width="52" height="34" rx="6"/><text class="t-l" x="296.0" y="205.0" text-anchor="middle">31</text><rect class="n" x="328" y="182" width="52" height="34" rx="6"/><text class="t-l" x="354.0" y="205.0" text-anchor="middle">40</text><rect class="n" x="386" y="182" width="52" height="34" rx="6"/><text class="t-l" x="412.0" y="205.0" text-anchor="middle">47</text><rect class="n" x="444" y="182" width="52" height="34" rx="6"/><text class="t-l" x="470.0" y="205.0" text-anchor="middle">55</text><rect class="n-fde" x="502" y="182" width="52" height="34" rx="6"/><text class="t-l" x="528.0" y="205.0" text-anchor="middle">63</text><text class="t-n" x="180.0" y="230" text-anchor="middle">lo</text><text class="t-n" x="528.0" y="230" text-anchor="middle">hi</text><text class="t-m" x="570" y="198">18 + 63 = 81 &gt; 80</text><text class="t-n" x="570" y="216">→ hi -= 1</text></g><g data-s="4"><text class="t-s" x="20" y="268">step 3</text><rect class="n-off" x="96" y="246" width="52" height="34" rx="6"/><text class="t-l" x="122.0" y="269.0" text-anchor="middle" opacity=".4">12</text><rect class="n-ai" x="154" y="246" width="52" height="34" rx="6"/><text class="t-l" x="180.0" y="269.0" text-anchor="middle">18</text><rect class="n" x="212" y="246" width="52" height="34" rx="6"/><text class="t-l" x="238.0" y="269.0" text-anchor="middle">25</text><rect class="n" x="270" y="246" width="52" height="34" rx="6"/><text class="t-l" x="296.0" y="269.0" text-anchor="middle">31</text><rect class="n" x="328" y="246" width="52" height="34" rx="6"/><text class="t-l" x="354.0" y="269.0" text-anchor="middle">40</text><rect class="n" x="386" y="246" width="52" height="34" rx="6"/><text class="t-l" x="412.0" y="269.0" text-anchor="middle">47</text><rect class="n-fde" x="444" y="246" width="52" height="34" rx="6"/><text class="t-l" x="470.0" y="269.0" text-anchor="middle">55</text><rect class="n-off" x="502" y="246" width="52" height="34" rx="6"/><text class="t-l" x="528.0" y="269.0" text-anchor="middle" opacity=".4">63</text><text class="t-n" x="180.0" y="294" text-anchor="middle">lo</text><text class="t-n" x="470.0" y="294" text-anchor="middle">hi</text><text class="t-m" x="570" y="262">18 + 55 = 73 &lt; 80</text><text class="t-n" x="570" y="280">→ lo += 1</text></g><g data-s="5"><text class="t-s" x="20" y="332">step 4</text><rect class="n-off" x="96" y="310" width="52" height="34" rx="6"/><text class="t-l" x="122.0" y="333.0" text-anchor="middle" opacity=".4">12</text><rect class="n-off" x="154" y="310" width="52" height="34" rx="6"/><text class="t-l" x="180.0" y="333.0" text-anchor="middle" opacity=".4">18</text><rect class="n-ok" x="212" y="310" width="52" height="34" rx="6"/><text class="t-l" x="238.0" y="333.0" text-anchor="middle">25</text><rect class="n" x="270" y="310" width="52" height="34" rx="6"/><text class="t-l" x="296.0" y="333.0" text-anchor="middle">31</text><rect class="n" x="328" y="310" width="52" height="34" rx="6"/><text class="t-l" x="354.0" y="333.0" text-anchor="middle">40</text><rect class="n" x="386" y="310" width="52" height="34" rx="6"/><text class="t-l" x="412.0" y="333.0" text-anchor="middle">47</text><rect class="n-ok" x="444" y="310" width="52" height="34" rx="6"/><text class="t-l" x="470.0" y="333.0" text-anchor="middle">55</text><rect class="n-off" x="502" y="310" width="52" height="34" rx="6"/><text class="t-l" x="528.0" y="333.0" text-anchor="middle" opacity=".4">63</text><text class="t-n" x="238.0" y="358" text-anchor="middle">lo</text><text class="t-n" x="470.0" y="358" text-anchor="middle">hi</text><text class="t-m" x="570" y="326">25 + 55 = 80 = 80</text><text class="t-n" x="570" y="344">→ found</text></g><g data-s="6"><rect class="n-ok" x="96" y="384" width="466" height="40" rx="10"/><text class="t-b" x="329" y="409" text-anchor="middle">answer: indices 2 and 6, 25 + 55 = 80</text><text class="t-s" x="570" y="400">4 sums, not</text><text class="t-s" x="570" y="416">all 28 pairs</text></g></svg>`, steps: ["Eight player ratings, already sorted, and a budget of exactly 80. We want two ratings that add up to 80.", "Step 1: lo (blue) at 12, hi (amber) at 63. 12 + 63 = 75 is too small, and 63 is the biggest partner 12 could ever get, so 12 is ruled out: lo += 1.", "Step 2: 18 + 63 = 81 is too big, and 18 is the smallest partner 63 could get, so 63 is ruled out (grey): hi -= 1.", "Step 3: 18 + 55 = 73 is too small, so 18 is ruled out: lo += 1.", "Step 4: 25 + 55 = 80. Found.", "The answer is indices 2 and 6. It took 4 sums instead of checking all 28 pairs, because each step throws one element away."], cap: "The real run of opposite-end two pointers on the sorted ratings with target 80: blue is lo, amber is hi, grey is ruled out." },
      how: `<h4>Why moving a pointer is safe</h4>
<p>Look at step 1: 12 + 63 = 75, less than 80. Could 12 be part of any answer? Its biggest possible partner is 63, the largest value, and even that is too small. So 12 is useless: move <code>lo</code> past it. At step 2, 18 + 63 = 81 is too big. 63's smallest possible partner is 18, and even that is too big, so 63 is useless: move <code>hi</code>. This argument is the <b>invariant</b>: no answer uses an index left of <code>lo</code> or right of <code>hi</code>. Saying this sentence in an interview is what makes the solution convincing.</p>
<h4>The second form: both pointers move the same way</h4>
<p>A <b>read</b> pointer scans every element; a <b>write</b> pointer marks where the next kept element goes. Everything before <code>write</code> is the finished part. Removing duplicates in place from <code>[3, 3, 5, 5, 5, 8, 9, 9]</code>, real run:</p>
<div class="tbl"><table><thead><tr><th>read</th><th>a[read]</th><th>action</th><th>write after</th><th>array (bold = a[:write], the kept part)</th></tr></thead><tbody><tr><td>0</td><td>3</td><td>keep, write it at 0</td><td>1</td><td>[<b>3</b>, 3, 5, 5, 5, 8, 9, 9]</td></tr><tr><td>1</td><td>3</td><td>duplicate, skip</td><td>1</td><td>[<b>3</b>, 3, 5, 5, 5, 8, 9, 9]</td></tr><tr><td>2</td><td>5</td><td>keep, write it at 1</td><td>2</td><td>[<b>3</b>, <b>5</b>, 5, 5, 5, 8, 9, 9]</td></tr><tr><td>3</td><td>5</td><td>duplicate, skip</td><td>2</td><td>[<b>3</b>, <b>5</b>, 5, 5, 5, 8, 9, 9]</td></tr><tr><td>4</td><td>5</td><td>duplicate, skip</td><td>2</td><td>[<b>3</b>, <b>5</b>, 5, 5, 5, 8, 9, 9]</td></tr><tr><td>5</td><td>8</td><td>keep, write it at 2</td><td>3</td><td>[<b>3</b>, <b>5</b>, <b>8</b>, 5, 5, 8, 9, 9]</td></tr><tr><td>6</td><td>9</td><td>keep, write it at 3</td><td>4</td><td>[<b>3</b>, <b>5</b>, <b>8</b>, <b>9</b>, 5, 8, 9, 9]</td></tr><tr><td>7</td><td>9</td><td>duplicate, skip</td><td>4</td><td>[<b>3</b>, <b>5</b>, <b>8</b>, <b>9</b>, 5, 8, 9, 9]</td></tr></tbody></table></div>
<p>The kept values <code>[3, 5, 8, 9]</code> end up at the front; the tail is leftovers you ignore. No second array was allocated, which is what "in place" means.</p>
<h4>When to recognise it</h4>
<ul>
<li>The input is <b>sorted</b> (or you can afford to sort it) and you need a pair or triple with some sum: Two Sum II, 3Sum (Q6).</li>
<li>Two ends that compete: Container With Most Water (Q7), Trapping Rain Water (Q8), checking a palindrome.</li>
<li>"In place", "O(1) extra memory", "remove", "partition", "move zeros to the end": read/write pointers.</li>
</ul>
<h4>The template</h4>
<p>Both forms, with the brute force and the stress test, are in the code below. Its real run:</p>
<div class="worked"><b>Real run of the code below:</b><br><code>6 examples and 3000 random sorted arrays: two pointers == brute force</code></div>`,
      deep: `<h4>The measured gap</h4>
<p>Timed on sorted even numbers with an odd target, so no pair exists and both versions must do all their work:</p>
<div class="tbl"><table><thead><tr><th>n</th><th>all pairs, O(n²)</th><th>two pointers, O(n)</th><th>brute ÷ fast</th></tr></thead><tbody><tr><td><b>1,000</b></td><td>26.8 ms</td><td>0.077 ms</td><td>×347</td></tr><tr><td><b>10,000</b></td><td>3.07 s</td><td>0.748 ms</td><td>×4,104</td></tr><tr><td><b>100,000</b></td><td>317 s (5.3 min)</td><td>7.08 ms</td><td>×44,801</td></tr></tbody></table></div>
<h4>What interviewers probe</h4>
<ul>
<li><b>Unsorted input.</b> Sorting first costs O(n log n) and loses the original indices. If the question wants indices from an unsorted array (classic Two Sum, Q1), a hash map is better: O(n) time, O(n) memory. If memory must be O(1), sort plus two pointers is the trade-off. Say both.</li>
<li><b>Duplicates.</b> When you must return all <i>unique</i> pairs or triples, skip equal neighbours after a match, or you report the same answer twice. 3Sum (Q6) shows exactly where the skip goes.</li>
<li><b>The loop condition.</b> <code>while lo &lt; hi</code>, not <code>&lt;=</code>: with <code>lo == hi</code> you would pair an element with itself. The test <code>pair_with_sum([5], 10)</code> checks this.</li>
<li><b>Proving "greedy" moves.</b> In Container With Most Water the rule is "move the shorter wall". The proof is the same elimination argument: every container using the shorter wall with a narrower partner is no better, so that wall can be discarded.</li>
</ul>
<h4>A third form you will meet later</h4>
<p><b>Fast and slow pointers</b> move at different speeds through a linked list, for example to find its middle or detect a cycle. That belongs to linked lists (Core 2, lesson 1).</p>`,
      prod: `<ul>
<li><b>Merging two sorted streams</b> (two sorted files, two sorted API pages, the merge step of merge sort) is two pointers, one per input, always advancing the smaller. It is how databases do a merge join.</li>
<li><b>In-place compaction</b> (read/write) is how you filter a large buffer without allocating a second one, common in Go when you reuse a slice: <code>s = s[:write]</code>.</li>
</ul>
<div class="callout warn"><b>Pitfall:</b> using two pointers on unsorted data. The elimination argument depends on order; without it the moves are just guesses, and random tests will fail quickly.</div>
<div class="say"><b>Say it in an interview:</b> "Because the array is sorted, I start with pointers at both ends. If the sum is too small, the left value can't work with any partner, since its biggest partner is already on the right, so I move left forward; if too big, I move right back. Each step discards one element, so it's O(n) time and O(1) memory."</div>
<p><b>Next:</b> here the pointers cared about two elements. When everything <i>between</i> them matters, such as a sum or a set of characters in a range, the pattern becomes the sliding window.</p>`,
      code: [{ t: "Opposite-end and read/write pointers, with brute force and stress test (the exact file that was run)", lang: "Python", src: String.raw`import random
from typing import List, Optional, Tuple


def pair_brute(a: List[int], target: int) -> Optional[Tuple[int, int]]:
    """Every pair i < j: O(n^2)."""
    for i in range(len(a)):
        for j in range(i + 1, len(a)):
            if a[i] + a[j] == target:
                return (i, j)
    return None


def pair_with_sum(a: List[int], target: int) -> Optional[Tuple[int, int]]:
    """a is sorted ascending. Opposite-end pointers: O(n) time, O(1) memory.
    Invariant: no answer uses an index left of lo or right of hi."""
    lo, hi = 0, len(a) - 1
    while lo < hi:
        s = a[lo] + a[hi]
        if s == target:
            return (lo, hi)
        if s < target:
            lo += 1      # a[lo] is too small even with the largest partner a[hi]
        else:
            hi -= 1      # a[hi] is too big even with the smallest partner a[lo]
    return None


def dedupe_sorted(a: List[int]) -> int:
    """Same-direction pointers: remove duplicates in place, return the new length.
    a[:write] always holds the distinct values seen so far."""
    write = 0
    for read in range(len(a)):
        if write == 0 or a[read] != a[write - 1]:
            a[write] = a[read]
            write += 1
    return write


if __name__ == "__main__":
    assert pair_with_sum([12, 18, 25, 31, 40, 47, 55, 63], 80) == (2, 6)
    assert pair_with_sum([1, 2, 3], 7) is None
    assert pair_with_sum([], 1) is None
    assert pair_with_sum([5], 10) is None          # one element cannot pair with itself
    assert pair_with_sum([5, 5], 10) == (0, 1)
    b = [3, 3, 5, 5, 5, 8, 9, 9]
    k = dedupe_sorted(b)
    assert b[:k] == [3, 5, 8, 9]
    rng = random.Random(3)
    trials = 3000
    for _ in range(trials):
        a = sorted(rng.randint(-20, 20) for _ in range(rng.randint(0, 10)))
        t = rng.randint(-40, 40)
        got, want = pair_with_sum(a, t), pair_brute(a, t)
        assert (got is None) == (want is None), (a, t)
        if got:
            assert got[0] < got[1] and a[got[0]] + a[got[1]] == t
        c = a[:]
        assert c[:dedupe_sorted(c)] == sorted(set(a))
    print("6 examples and", trials, "random sorted arrays: two pointers == brute force")` }],
      quiz: [
        { q: "Sorted array, target 80, current sum a[lo] + a[hi] = 75. Why is it safe to move lo right?", o: ["Because 75 is close to 80", "Because a[lo]'s largest possible partner is a[hi], and even that is too small, so a[lo] cannot be in any answer", "Because hi has already been checked", "It is not safe; you should move hi"], a: 1, why: "The array is sorted, so a[hi] is the biggest value left. If a[lo] + a[hi] is too small, a[lo] plus anything else is smaller still." },
        { q: "The input is unsorted and the problem asks for the indices of a pair. Which is usually the best choice?", o: ["Sort and use two pointers", "A hash map from value to index: one pass, O(n) time, O(n) memory, and the original indices are kept", "Binary search for each element", "Two nested loops"], a: 1, why: "Sorting costs O(n log n) and scrambles indices (you'd need to carry them along). Mention the sort-based option only if O(1) memory is required." },
        { q: "Why does the loop use <code>while lo &lt; hi</code> and not <code>&lt;=</code>?", o: ["Style", "With lo == hi both pointers are on the same element, which would pair an element with itself", "To make it faster", "Because Python indices start at 0"], a: 1, why: "A pair needs two different positions. The assert pair_with_sum([5], 10) is None catches the &lt;= version." }
      ]
    },
    {
      t: "Sliding window: fixed and variable",
      zero: `<p>In the last lesson two pointers looked at two elements. Now everything <i>between</i> the pointers matters: a sum, a count, a set of characters. That range is called a <b>window</b>, and the pattern is the <b>sliding window</b>.</p>
<p><b>The problem.</b> Daily fan-shop sales (in thousands of units): <code>[2, 3, 1, 2, 4, 3]</code>. What is the shortest run of consecutive days whose total reaches at least 7? (0 if none.)</p>
<p>The window is <code>a[l..r]</code>. Move <code>r</code> right to <b>grow</b> it. While the sum is at least 7, the window is <b>valid</b>: record its length, then move <code>l</code> right to <b>shrink</b> it and look for a shorter one. The real run, every move:</p>
<div class="tbl"><table><thead><tr><th>move</th><th>event</th><th>pointers after</th><th>window after</th><th>sum</th><th>best length</th></tr></thead><tbody><tr><td>1</td><td>add a[0]=2</td><td>l=0, r=0</td><td>[2]</td><td>2</td><td>none yet</td></tr><tr><td>2</td><td>add a[1]=3</td><td>l=0, r=1</td><td>[2, 3]</td><td>5</td><td>none yet</td></tr><tr><td>3</td><td>add a[2]=1</td><td>l=0, r=2</td><td>[2, 3, 1]</td><td>6</td><td>none yet</td></tr><tr><td>4</td><td>add a[3]=2</td><td>l=0, r=3</td><td>[2, 3, 1, 2]</td><td>8</td><td>none yet</td></tr><tr><td>5</td><td>sum ≥ 7, so length 4 is valid; shrink: drop a[0]=2</td><td>l=1, r=3</td><td>[3, 1, 2]</td><td>6</td><td>4</td></tr><tr><td>6</td><td>add a[4]=4</td><td>l=1, r=4</td><td>[3, 1, 2, 4]</td><td>10</td><td>4</td></tr><tr><td>7</td><td>sum ≥ 7, so length 4 is valid; shrink: drop a[1]=3</td><td>l=2, r=4</td><td>[1, 2, 4]</td><td>7</td><td>4</td></tr><tr><td>8</td><td>sum ≥ 7, so length 3 is valid; shrink: drop a[2]=1</td><td>l=3, r=4</td><td>[2, 4]</td><td>6</td><td>3</td></tr><tr><td>9</td><td>add a[5]=3</td><td>l=3, r=5</td><td>[2, 4, 3]</td><td>9</td><td>3</td></tr><tr><td>10</td><td>sum ≥ 7, so length 3 is valid; shrink: drop a[3]=2</td><td>l=4, r=5</td><td>[4, 3]</td><td>7</td><td>3</td></tr><tr><td>11</td><td>sum ≥ 7, so length 2 is valid; shrink: drop a[4]=4</td><td>l=5, r=5</td><td>[3]</td><td>3</td><td>2</td></tr></tbody></table></div>
<p>The answer is <b>2</b> (the last two days, 4 + 3). The code made 11 moves, and each index entered the window once and left it at most once. The brute force tries every start and extends it, up to 21 windows for 6 days. On 100,000 days that difference was <b>201 s (3.4 min)</b> against <b>10.9 ms</b>.</p>
<div class="callout key"><b>The idea in one line:</b> if growing a window can only make it "more valid" and shrinking can only make it "less valid", you never need to restart from scratch; two pointers that only move forward visit every useful window in O(n).</div>`,
      fig: { svg: `<svg viewBox="0 0 720 480" role="img" aria-label="Variable sliding window on sales 2 3 1 2 4 3 finding the shortest run with total at least 7"><g data-s="1"><text class="t-b" x="20" y="46">sales</text><text class="t-s" x="117.0" y="22" text-anchor="middle">0</text><text class="t-s" x="163.0" y="22" text-anchor="middle">1</text><text class="t-s" x="209.0" y="22" text-anchor="middle">2</text><text class="t-s" x="255.0" y="22" text-anchor="middle">3</text><text class="t-s" x="301.0" y="22" text-anchor="middle">4</text><text class="t-s" x="347.0" y="22" text-anchor="middle">5</text><rect class="n" x="96" y="28" width="42" height="30" rx="6"/><text class="t-b" x="117.0" y="49.0" text-anchor="middle">2</text><rect class="n" x="142" y="28" width="42" height="30" rx="6"/><text class="t-b" x="163.0" y="49.0" text-anchor="middle">3</text><rect class="n" x="188" y="28" width="42" height="30" rx="6"/><text class="t-b" x="209.0" y="49.0" text-anchor="middle">1</text><rect class="n" x="234" y="28" width="42" height="30" rx="6"/><text class="t-b" x="255.0" y="49.0" text-anchor="middle">2</text><rect class="n" x="280" y="28" width="42" height="30" rx="6"/><text class="t-b" x="301.0" y="49.0" text-anchor="middle">4</text><rect class="n" x="326" y="28" width="42" height="30" rx="6"/><text class="t-b" x="347.0" y="49.0" text-anchor="middle">3</text><text class="t-l" x="380" y="48">shortest run with total ≥ 7</text><text class="t-s" x="20" y="90">move</text><text class="t-s" x="394" y="90" text-anchor="middle">sum</text><text class="t-s" x="430" y="90">event</text><text class="t-s" x="670" y="90" text-anchor="middle">best</text></g><g data-s="2"><text class="t-s" x="20" y="120">1–4</text><rect class="n-ai" x="96" y="100" width="42" height="30" rx="6"/><text class="t-b" x="117.0" y="121.0" text-anchor="middle">2</text><rect class="n-ai" x="142" y="100" width="42" height="30" rx="6"/><text class="t-b" x="163.0" y="121.0" text-anchor="middle">3</text><rect class="n-ai" x="188" y="100" width="42" height="30" rx="6"/><text class="t-b" x="209.0" y="121.0" text-anchor="middle">1</text><rect class="n-ai" x="234" y="100" width="42" height="30" rx="6"/><text class="t-b" x="255.0" y="121.0" text-anchor="middle">2</text><rect class="n-off" x="280" y="100" width="42" height="30" rx="6"/><text class="t-b" x="301.0" y="121.0" text-anchor="middle" opacity=".4">4</text><rect class="n-off" x="326" y="100" width="42" height="30" rx="6"/><text class="t-b" x="347.0" y="121.0" text-anchor="middle" opacity=".4">3</text><text class="t-n" x="394" y="120" text-anchor="middle">8</text><text class="t" x="430" y="120">add 2, 3, 1, 2</text><rect class="n" x="626" y="100" width="88" height="30" rx="6"/><text class="t-b" x="670" y="120" text-anchor="middle">none yet</text></g><g data-s="3"><text class="t-s" x="20" y="160">5</text><rect class="n-warn" x="96" y="140" width="42" height="30" rx="6"/><text class="t-b" x="117.0" y="161.0" text-anchor="middle">2</text><rect class="n-ai" x="142" y="140" width="42" height="30" rx="6"/><text class="t-b" x="163.0" y="161.0" text-anchor="middle">3</text><rect class="n-ai" x="188" y="140" width="42" height="30" rx="6"/><text class="t-b" x="209.0" y="161.0" text-anchor="middle">1</text><rect class="n-ai" x="234" y="140" width="42" height="30" rx="6"/><text class="t-b" x="255.0" y="161.0" text-anchor="middle">2</text><rect class="n-off" x="280" y="140" width="42" height="30" rx="6"/><text class="t-b" x="301.0" y="161.0" text-anchor="middle" opacity=".4">4</text><rect class="n-off" x="326" y="140" width="42" height="30" rx="6"/><text class="t-b" x="347.0" y="161.0" text-anchor="middle" opacity=".4">3</text><text class="t-n" x="394" y="160" text-anchor="middle">6</text><text class="t" x="430" y="160">length 4 valid; drop 2</text><rect class="n-ai" x="626" y="140" width="88" height="30" rx="6"/><text class="t-b" x="670" y="160" text-anchor="middle">4</text></g><g data-s="4"><text class="t-s" x="20" y="200">6</text><rect class="n-off" x="96" y="180" width="42" height="30" rx="6"/><text class="t-b" x="117.0" y="201.0" text-anchor="middle" opacity=".4">2</text><rect class="n-ai" x="142" y="180" width="42" height="30" rx="6"/><text class="t-b" x="163.0" y="201.0" text-anchor="middle">3</text><rect class="n-ai" x="188" y="180" width="42" height="30" rx="6"/><text class="t-b" x="209.0" y="201.0" text-anchor="middle">1</text><rect class="n-ai" x="234" y="180" width="42" height="30" rx="6"/><text class="t-b" x="255.0" y="201.0" text-anchor="middle">2</text><rect class="n-ai" x="280" y="180" width="42" height="30" rx="6"/><text class="t-b" x="301.0" y="201.0" text-anchor="middle">4</text><rect class="n-off" x="326" y="180" width="42" height="30" rx="6"/><text class="t-b" x="347.0" y="201.0" text-anchor="middle" opacity=".4">3</text><text class="t-n" x="394" y="200" text-anchor="middle">10</text><text class="t" x="430" y="200">add 4</text><rect class="n" x="626" y="180" width="88" height="30" rx="6"/><text class="t-b" x="670" y="200" text-anchor="middle">4</text></g><g data-s="5"><text class="t-s" x="20" y="240">7</text><rect class="n-off" x="96" y="220" width="42" height="30" rx="6"/><text class="t-b" x="117.0" y="241.0" text-anchor="middle" opacity=".4">2</text><rect class="n-warn" x="142" y="220" width="42" height="30" rx="6"/><text class="t-b" x="163.0" y="241.0" text-anchor="middle">3</text><rect class="n-ai" x="188" y="220" width="42" height="30" rx="6"/><text class="t-b" x="209.0" y="241.0" text-anchor="middle">1</text><rect class="n-ai" x="234" y="220" width="42" height="30" rx="6"/><text class="t-b" x="255.0" y="241.0" text-anchor="middle">2</text><rect class="n-ai" x="280" y="220" width="42" height="30" rx="6"/><text class="t-b" x="301.0" y="241.0" text-anchor="middle">4</text><rect class="n-off" x="326" y="220" width="42" height="30" rx="6"/><text class="t-b" x="347.0" y="241.0" text-anchor="middle" opacity=".4">3</text><text class="t-n" x="394" y="240" text-anchor="middle">7</text><text class="t" x="430" y="240">length 4 valid; drop 3</text><rect class="n" x="626" y="220" width="88" height="30" rx="6"/><text class="t-b" x="670" y="240" text-anchor="middle">4</text></g><g data-s="6"><text class="t-s" x="20" y="280">8</text><rect class="n-off" x="96" y="260" width="42" height="30" rx="6"/><text class="t-b" x="117.0" y="281.0" text-anchor="middle" opacity=".4">2</text><rect class="n-off" x="142" y="260" width="42" height="30" rx="6"/><text class="t-b" x="163.0" y="281.0" text-anchor="middle" opacity=".4">3</text><rect class="n-warn" x="188" y="260" width="42" height="30" rx="6"/><text class="t-b" x="209.0" y="281.0" text-anchor="middle">1</text><rect class="n-ai" x="234" y="260" width="42" height="30" rx="6"/><text class="t-b" x="255.0" y="281.0" text-anchor="middle">2</text><rect class="n-ai" x="280" y="260" width="42" height="30" rx="6"/><text class="t-b" x="301.0" y="281.0" text-anchor="middle">4</text><rect class="n-off" x="326" y="260" width="42" height="30" rx="6"/><text class="t-b" x="347.0" y="281.0" text-anchor="middle" opacity=".4">3</text><text class="t-n" x="394" y="280" text-anchor="middle">6</text><text class="t" x="430" y="280">length 3 valid; drop 1</text><rect class="n-ai" x="626" y="260" width="88" height="30" rx="6"/><text class="t-b" x="670" y="280" text-anchor="middle">3</text></g><g data-s="7"><text class="t-s" x="20" y="320">9</text><rect class="n-off" x="96" y="300" width="42" height="30" rx="6"/><text class="t-b" x="117.0" y="321.0" text-anchor="middle" opacity=".4">2</text><rect class="n-off" x="142" y="300" width="42" height="30" rx="6"/><text class="t-b" x="163.0" y="321.0" text-anchor="middle" opacity=".4">3</text><rect class="n-off" x="188" y="300" width="42" height="30" rx="6"/><text class="t-b" x="209.0" y="321.0" text-anchor="middle" opacity=".4">1</text><rect class="n-ai" x="234" y="300" width="42" height="30" rx="6"/><text class="t-b" x="255.0" y="321.0" text-anchor="middle">2</text><rect class="n-ai" x="280" y="300" width="42" height="30" rx="6"/><text class="t-b" x="301.0" y="321.0" text-anchor="middle">4</text><rect class="n-ai" x="326" y="300" width="42" height="30" rx="6"/><text class="t-b" x="347.0" y="321.0" text-anchor="middle">3</text><text class="t-n" x="394" y="320" text-anchor="middle">9</text><text class="t" x="430" y="320">add 3</text><rect class="n" x="626" y="300" width="88" height="30" rx="6"/><text class="t-b" x="670" y="320" text-anchor="middle">3</text></g><g data-s="8"><text class="t-s" x="20" y="360">10</text><rect class="n-off" x="96" y="340" width="42" height="30" rx="6"/><text class="t-b" x="117.0" y="361.0" text-anchor="middle" opacity=".4">2</text><rect class="n-off" x="142" y="340" width="42" height="30" rx="6"/><text class="t-b" x="163.0" y="361.0" text-anchor="middle" opacity=".4">3</text><rect class="n-off" x="188" y="340" width="42" height="30" rx="6"/><text class="t-b" x="209.0" y="361.0" text-anchor="middle" opacity=".4">1</text><rect class="n-warn" x="234" y="340" width="42" height="30" rx="6"/><text class="t-b" x="255.0" y="361.0" text-anchor="middle">2</text><rect class="n-ai" x="280" y="340" width="42" height="30" rx="6"/><text class="t-b" x="301.0" y="361.0" text-anchor="middle">4</text><rect class="n-ai" x="326" y="340" width="42" height="30" rx="6"/><text class="t-b" x="347.0" y="361.0" text-anchor="middle">3</text><text class="t-n" x="394" y="360" text-anchor="middle">7</text><text class="t" x="430" y="360">length 3 valid; drop 2</text><rect class="n" x="626" y="340" width="88" height="30" rx="6"/><text class="t-b" x="670" y="360" text-anchor="middle">3</text><text class="t-s" x="20" y="400">11</text><rect class="n-off" x="96" y="380" width="42" height="30" rx="6"/><text class="t-b" x="117.0" y="401.0" text-anchor="middle" opacity=".4">2</text><rect class="n-off" x="142" y="380" width="42" height="30" rx="6"/><text class="t-b" x="163.0" y="401.0" text-anchor="middle" opacity=".4">3</text><rect class="n-off" x="188" y="380" width="42" height="30" rx="6"/><text class="t-b" x="209.0" y="401.0" text-anchor="middle" opacity=".4">1</text><rect class="n-off" x="234" y="380" width="42" height="30" rx="6"/><text class="t-b" x="255.0" y="401.0" text-anchor="middle" opacity=".4">2</text><rect class="n-warn" x="280" y="380" width="42" height="30" rx="6"/><text class="t-b" x="301.0" y="401.0" text-anchor="middle">4</text><rect class="n-ai" x="326" y="380" width="42" height="30" rx="6"/><text class="t-b" x="347.0" y="401.0" text-anchor="middle">3</text><text class="t-n" x="394" y="400" text-anchor="middle">3</text><text class="t" x="430" y="400">length 2 valid; drop 4</text><rect class="n-ok" x="626" y="380" width="88" height="30" rx="6"/><text class="t-b" x="670" y="400" text-anchor="middle">2</text></g><g data-s="9"><rect class="n-ok" x="96" y="428" width="272" height="40" rx="10"/><text class="t-b" x="232" y="453" text-anchor="middle">answer 2: the last two days, 4 + 3</text><text class="t-s" x="388" y="440">brute force: up to 21 windows, 201 s on 100,000 days</text><text class="t-s" x="388" y="458">window: 11 moves here, 10.9 ms on 100,000 days</text></g></svg>`, steps: ["Six days of fan-shop sales. We want the shortest run of consecutive days whose total is at least 7. Each row below is the window a[l..r] after a move: blue cells are inside, red is the day just dropped.", "Moves 1 to 4: r grows the window to [2, 3, 1, 2]. The sum 8 is at least 7, so the window is valid.", "Move 5: length 4 is valid, so record best = 4, then shrink by dropping a[0] = 2. The sum falls to 6.", "Move 6: the sum is below 7, so grow: add a[4] = 4. Window [3, 1, 2, 4], sum 10.", "Move 7: length 4 is valid again; drop 3. Window [1, 2, 4], sum 7, still valid.", "Move 8: length 3 is valid, so best becomes 3; drop 1. Window [2, 4], sum 6.", "Move 9: grow, add a[5] = 3. Window [2, 4, 3], sum 9.", "Moves 10 and 11: length 3 is valid, drop 2 (sum 7); length 2 is valid, best becomes 2; drop 4 (sum 3). r is at the end, so we stop.", "The answer is 2, the last two days (4 + 3). Every index entered the window once and left at most once: 11 moves. The brute force tries up to 21 windows; on 100,000 days it took 201 s against 10.9 ms."], cap: "The real run of the variable sliding window: grow with r until the sum reaches 7, then shrink with l while it stays valid." },
      how: `<h4>Why it is O(n) even with a loop inside a loop</h4>
<p>The inner <code>while</code> looks like it makes this O(n²). It doesn't, because <code>l</code> never moves backwards. Over the whole run, <code>r</code> moves n times and <code>l</code> moves at most n times, so the total work is at most 2n moves. Counting total pointer moves like this is how you justify the complexity out loud.</p>
<h4>Two shapes of window</h4>
<p><b>Fixed size k</b> ("maximum sum of any 3 consecutive matches"): add <code>a[r]</code>, subtract <code>a[r − k]</code>, one O(1) update per step. <code>max_sum_of_k</code> in the code does this.</p>
<p><b>Variable size</b>, in two flavours:</p>
<ul>
<li><b>Shortest valid</b> (this lesson's problem): grow until valid, then shrink <i>while still valid</i>, recording each time.</li>
<li><b>Longest valid</b> ("longest substring without repeating characters", Q9; "longest run with at most k distinct"): grow, and shrink <i>while invalid</i>; after the shrink loop the window is valid, so record it.</li>
</ul>
<h4>What the window remembers</h4>
<p>The window needs a small summary that can be updated in O(1) when one element enters or leaves: a running sum here, a <code>Counter</code> of characters in Minimum Window Substring (Q10), a last-seen index map in Q9, a deque in Sliding Window Maximum (Q19, lesson 7).</p>
<h4>When to recognise it</h4>
<p>The words <i>contiguous subarray</i> or <i>substring</i>, plus <i>longest / shortest / at most / at least / exactly k</i>. Check the monotonic condition before using it: does adding an element only ever push the window towards valid (or invalid)?</p>
<h4>The template</h4>
<div class="worked"><b>Real run of the code below:</b><br><code>6 examples and 3000 random arrays: window == brute force</code></div>
<p>Step through the classic string version in the widget below: watch <code>left</code> jump and the set change as characters repeat.</p>`,
      deep: `<h4>When the sliding window breaks: negative numbers</h4>
<p>The shrink step assumes that removing an element makes the sum smaller. With negative numbers that is false. We searched random small arrays containing a negative and kept the smallest case where the window gives a different answer from the brute force. The real result:</p>
<div class="worked"><b>Counterexample found:</b> <code>a = [-1, 1]</code>, target 1. Window answer: <b>0</b>. Brute force: <b>1</b>.</div>
<p>Why: after reading -1 the sum is below the target, and the window never shrinks, so it never lets go of the -1. When 1 arrives the sum is 0, still below the target, although the single element 1 on its own is a valid window of length 1. The window cannot tell that dropping an element would <i>raise</i> the sum. For sums with negatives, use prefix sums with a hash map (next lesson).</p>
<h4>The measured gap</h4>
<p>Target set to half the total, so windows are long and the brute force has to extend each start a long way:</p>
<div class="tbl"><table><thead><tr><th>n</th><th>every start, O(n²)</th><th>sliding window, O(n)</th><th>brute ÷ fast</th></tr></thead><tbody><tr><td><b>1,000</b></td><td>19.1 ms</td><td>0.124 ms</td><td>×154</td></tr><tr><td><b>10,000</b></td><td>2.20 s</td><td>1.23 ms</td><td>×1,795</td></tr><tr><td><b>100,000</b></td><td>201 s (3.4 min)</td><td>10.9 ms</td><td>×18,495</td></tr></tbody></table></div>
<h4>What interviewers probe</h4>
<ul>
<li><b>Exactly k</b> is usually not monotonic. The trick: exactly(k) = atMost(k) − atMost(k − 1), two windows.</li>
<li><b>Where to record the answer.</b> Shortest: inside the shrink loop. Longest: after it. Mixing these up is the most common bug.</li>
<li><b>Empty input and impossible targets.</b> Initialise "best" so that "never found" is distinguishable (0 here, <code>float("inf")</code> in Q10).</li>
</ul>`,
      prod: `<ul>
<li><b>Rolling metrics</b> (requests in the last 60 seconds, error rate over the last 100 calls, average latency over a time window) are sliding windows. The sliding-window-log rate limiter in Core 4, lesson 11 keeps a window of timestamps and drops the old ones from the left.</li>
<li><b>Streaming:</b> a window only needs the elements inside it, so it works on data you see once, in order, without storing the whole stream.</li>
</ul>
<div class="callout warn"><b>Pitfall:</b> using a sliding window on data with negative values (profits and losses, goal differences, temperature changes). It runs without error and returns wrong answers, as the counterexample shows. A random test against a brute force catches it in seconds.</div>
<div class="say"><b>Say it in an interview:</b> "All values are positive, so growing the window only increases the sum and shrinking only decreases it. I move right to grow and, while the sum is at least the target, record the length and move left to shrink. Each index enters and leaves once, so it's O(n) time and O(1) memory. With negatives this breaks, and I'd switch to prefix sums with a hash map."</div>
<p><b>Next:</b> prefix sums, which handle negative numbers and answer any range-sum question in O(1).</p>`,
      widget: "window",
      code: [{ t: "Variable and fixed windows, with brute force and stress test (the exact file that was run)", lang: "Python", src: String.raw`import random
from typing import List


def shortest_brute(a: List[int], target: int) -> int:
    """Every start l, extend r until the sum reaches target: O(n^2). 0 if impossible."""
    best = 0
    for l in range(len(a)):
        s = 0
        for r in range(l, len(a)):
            s += a[r]
            if s >= target:
                if best == 0 or r - l + 1 < best:
                    best = r - l + 1
                break
    return best


def shortest_at_least(a: List[int], target: int) -> int:
    """Variable window. Needs a[i] > 0, so adding grows the sum and removing shrinks it.
    Each index enters once (r) and leaves at most once (l): O(n)."""
    best, s, l = 0, 0, 0
    for r, x in enumerate(a):
        s += x                          # grow: window is now a[l..r]
        while s >= target:              # valid: record, then try a shorter one
            if best == 0 or r - l + 1 < best:
                best = r - l + 1
            s -= a[l]
            l += 1
    return best


def max_sum_of_k(a: List[int], k: int) -> int:
    """Fixed window of size k: add the new right element, drop the old left one. O(n)."""
    s = sum(a[:k])
    best = s
    for r in range(k, len(a)):
        s += a[r] - a[r - k]
        best = max(best, s)
    return best


if __name__ == "__main__":
    assert shortest_at_least([2, 3, 1, 2, 4, 3], 7) == 2      # [4, 3]
    assert shortest_at_least([1, 4, 4], 4) == 1
    assert shortest_at_least([1, 1, 1], 10) == 0               # impossible
    assert shortest_at_least([], 1) == 0
    assert max_sum_of_k([2, 0, 3, 1, 4, 1], 3) == 8            # 3 + 1 + 4
    assert max_sum_of_k([5], 1) == 5
    rng = random.Random(4)
    trials = 3000
    for _ in range(trials):
        a = [rng.randint(1, 9) for _ in range(rng.randint(0, 12))]
        t = rng.randint(1, 40)
        assert shortest_at_least(a, t) == shortest_brute(a, t), (a, t)
        if a:
            k = rng.randint(1, len(a))
            assert max_sum_of_k(a, k) == max(sum(a[i:i + k]) for i in range(len(a) - k + 1))
    print("6 examples and", trials, "random arrays: window == brute force")` }],
      quiz: [
        { q: "The shrink loop is a <code>while</code> inside a <code>for</code>. Why is the algorithm still O(n)?", o: ["Python optimises it", "l only moves forward, so across the whole run it moves at most n times; together with r's n moves, total work is at most 2n", "The inner loop runs at most once", "It isn't; it's O(n²)"], a: 1, why: "Count total pointer moves, not loop nesting. Each element enters once and leaves at most once." },
        { q: "Why does the window give the wrong answer on <code>[-1, 1]</code> with target 1?", o: ["Off-by-one in the loop", "With a negative value, removing an element can increase the sum, so 'shrink while valid' and 'grow while invalid' no longer find every answer", "The target is too small", "Python integer overflow"], a: 1, why: "The window relies on sums moving in one direction as it grows or shrinks. Negatives break that; prefix sums with a hash map do not need it." },
        { q: "For \"longest substring with at most k distinct characters\", where do you record the best length?", o: ["Inside the shrink loop", "After the shrink loop, when the window is valid again", "Before adding the new character", "Only at the end"], a: 1, why: "For longest-valid problems you shrink while invalid; once the loop ends the window is valid and as long as it can be for this r." }
      ]
    },
    {
      t: "Prefix sums and difference arrays",
      zero: `<p>The last lesson ended with a sliding window giving a wrong answer because of a negative number. Prefix sums do not care about signs, and they answer "what is the sum of this range?" in one subtraction.</p>
<p><b>The problem.</b> A team's goal difference in each of its last 7 matches: <code>+2, −1, 0, +3, −2, −1, +1</code>. An analyst asks many questions like "what was the total goal difference from match 2 to match 4?". Adding up the range each time costs O(n) per question.</p>
<p>Instead, build once an array <code>P</code> where <code>P[i]</code> is the sum of everything <i>before</i> index i. The real result:</p>
<div class="worked"><code>a = [2, -1, 0, 3, -2, -1, 1]</code><br><code>P = [0, 2, 1, 1, 4, 2, 1, 2]</code></div>
<p>Now any range is one subtraction: sum of <code>a[l..r]</code> = <code>P[r+1] − P[l]</code>. The three questions, answered by the real code and checked against adding up the slice:</p>
<div class="tbl"><table><thead><tr><th>range</th><th>P[r+1] − P[l]</th><th>answer</th><th>sum of the slice (check)</th></tr></thead><tbody><tr><td>matches 2–4</td><td>P[5] − P[2] = 2 − 1</td><td><b>1</b></td><td>1</td></tr><tr><td>matches 0–6</td><td>P[7] − P[0] = 2 − 0</td><td><b>2</b></td><td>2</td></tr><tr><td>matches 1–5</td><td>P[6] − P[1] = 1 − 2</td><td><b>-1</b></td><td>-1</td></tr></tbody></table></div>
<p>On 100,000 matches and 100,000 random range questions, adding up each slice took <b>14.66 s</b>; building <code>P</code> and subtracting took <b>18.6 ms</b>, including the build.</p>
<div class="callout key"><b>The idea in one line:</b> pay O(n) once to store running totals; afterwards every range sum is O(1), negatives included.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 460" role="img" aria-label="Goal-difference array a, its prefix-sum array P built step by step, and three range questions answered by one subtraction"><g data-s="1"><text class="t-l" x="20" y="80">a</text><text class="t-s" x="20" y="30">goal difference</text><text class="t-s" x="150" y="46" text-anchor="middle">a[0]</text><rect class="n" x="122" y="56" width="56" height="36" rx="6"/><text class="t-l" x="150.0" y="80.0" text-anchor="middle">+2</text><text class="t-s" x="226" y="46" text-anchor="middle">a[1]</text><rect class="n" x="198" y="56" width="56" height="36" rx="6"/><text class="t-l" x="226.0" y="80.0" text-anchor="middle">-1</text><text class="t-s" x="302" y="46" text-anchor="middle">a[2]</text><rect class="n" x="274" y="56" width="56" height="36" rx="6"/><text class="t-l" x="302.0" y="80.0" text-anchor="middle">0</text><text class="t-s" x="378" y="46" text-anchor="middle">a[3]</text><rect class="n" x="350" y="56" width="56" height="36" rx="6"/><text class="t-l" x="378.0" y="80.0" text-anchor="middle">+3</text><text class="t-s" x="454" y="46" text-anchor="middle">a[4]</text><rect class="n" x="426" y="56" width="56" height="36" rx="6"/><text class="t-l" x="454.0" y="80.0" text-anchor="middle">-2</text><text class="t-s" x="530" y="46" text-anchor="middle">a[5]</text><rect class="n" x="502" y="56" width="56" height="36" rx="6"/><text class="t-l" x="530.0" y="80.0" text-anchor="middle">-1</text><text class="t-s" x="606" y="46" text-anchor="middle">a[6]</text><rect class="n" x="578" y="56" width="56" height="36" rx="6"/><text class="t-l" x="606.0" y="80.0" text-anchor="middle">+1</text></g><g data-s="2"><text class="t-l" x="20" y="184">P</text><text class="t-s" x="20" y="210">sum before i</text><rect class="n" x="90" y="160" width="44" height="36" rx="6"/><text class="t-l" x="112.0" y="184.0" text-anchor="middle">0</text><text class="t-s" x="112" y="214" text-anchor="middle">P[0]</text></g><g data-s="3"><path class="ar" d="M150 96 L184 154"/><rect class="n" x="166" y="160" width="44" height="36" rx="6"/><text class="t-l" x="188.0" y="184.0" text-anchor="middle">2</text><text class="t-s" x="188" y="214" text-anchor="middle">P[1]</text><path class="ar" d="M226 96 L260 154"/><rect class="n" x="242" y="160" width="44" height="36" rx="6"/><text class="t-l" x="264.0" y="184.0" text-anchor="middle">1</text><text class="t-s" x="264" y="214" text-anchor="middle">P[2]</text><path class="ar" d="M302 96 L336 154"/><rect class="n" x="318" y="160" width="44" height="36" rx="6"/><text class="t-l" x="340.0" y="184.0" text-anchor="middle">1</text><text class="t-s" x="340" y="214" text-anchor="middle">P[3]</text><path class="ar" d="M378 96 L412 154"/><rect class="n" x="394" y="160" width="44" height="36" rx="6"/><text class="t-l" x="416.0" y="184.0" text-anchor="middle">4</text><text class="t-s" x="416" y="214" text-anchor="middle">P[4]</text><path class="ar" d="M454 96 L488 154"/><rect class="n" x="470" y="160" width="44" height="36" rx="6"/><text class="t-l" x="492.0" y="184.0" text-anchor="middle">2</text><text class="t-s" x="492" y="214" text-anchor="middle">P[5]</text><path class="ar" d="M530 96 L564 154"/><rect class="n" x="546" y="160" width="44" height="36" rx="6"/><text class="t-l" x="568.0" y="184.0" text-anchor="middle">1</text><text class="t-s" x="568" y="214" text-anchor="middle">P[6]</text><path class="ar" d="M606 96 L640 154"/><rect class="n" x="622" y="160" width="44" height="36" rx="6"/><text class="t-l" x="644.0" y="184.0" text-anchor="middle">2</text><text class="t-s" x="644" y="214" text-anchor="middle">P[7]</text><path class="ar" d="M136 178 L162 178"/><path class="ar" d="M212 178 L238 178"/><path class="ar" d="M288 178 L314 178"/><path class="ar" d="M364 178 L390 178"/><path class="ar" d="M440 178 L466 178"/><path class="ar" d="M516 178 L542 178"/><path class="ar" d="M592 178 L618 178"/></g><g data-s="4"><rect class="n-ai" x="274" y="56" width="56" height="36" rx="6"/><text class="t-l" x="302.0" y="80.0" text-anchor="middle">0</text><rect class="n-ai" x="350" y="56" width="56" height="36" rx="6"/><text class="t-l" x="378.0" y="80.0" text-anchor="middle">+3</text><rect class="n-ai" x="426" y="56" width="56" height="36" rx="6"/><text class="t-l" x="454.0" y="80.0" text-anchor="middle">-2</text><rect class="n-ok" x="242" y="160" width="44" height="36" rx="6"/><text class="t-l" x="264.0" y="184.0" text-anchor="middle">1</text><rect class="n-ok" x="470" y="160" width="44" height="36" rx="6"/><text class="t-l" x="492.0" y="184.0" text-anchor="middle">2</text><text class="t-b" x="20" y="264">matches 2–4</text><text class="t-m" x="150" y="264">P[5] − P[2] = 2 − 1 =</text><text class="t-l" x="330" y="264">1</text></g><g data-s="5"><text class="t-b" x="20" y="294">matches 0–6</text><text class="t-m" x="150" y="294">P[7] − P[0] = 2 − 0 =</text><text class="t-l" x="330" y="294">2</text></g><g data-s="6"><text class="t-b" x="20" y="324">matches 1–5</text><text class="t-m" x="150" y="324">P[6] − P[1] = 1 − 2 =</text><text class="t-l" x="330" y="324">-1</text><text class="t-s" x="400" y="294">each answer checked against</text><text class="t-s" x="400" y="310">adding up the slice: same</text></g><g data-s="7"><text class="t-b" x="20" y="382">100,000 matches, 100,000 questions</text><rect class="n-warn" x="20" y="394" width="250" height="52" rx="10"/><text class="t-l" x="145" y="416" text-anchor="middle">add up each slice</text><text class="t-n" x="145" y="436" text-anchor="middle">14.66 s</text><rect class="n-ok" x="300" y="394" width="250" height="52" rx="10"/><text class="t-l" x="425" y="416" text-anchor="middle">build P, subtract</text><text class="t-n" x="425" y="436" text-anchor="middle">18.6 ms</text></g></svg>`, steps: ["The goal difference in each of the last 7 matches. The analyst will ask for the total over many ranges, like matches 2 to 4.", "Build a second array P, one entry longer. P[i] is the sum of everything before index i, so P[0] = 0, the sum of nothing.", "Each entry is the previous one plus the next match: P[i + 1] = P[i] + a[i]. One pass gives P = [0, 2, 1, 1, 4, 2, 1, 2].", "Matches 2–4 (blue) sit between P[2] and P[5] (green), so their total is P[5] − P[2] = 2 − 1 = 1. One subtraction, however long the range.", "Matches 0–6, the whole list: P[7] − P[0] = 2 − 0 = 2.", "Matches 1–5: P[6] − P[1] = 1 − 2 = -1. Negatives are no problem. All three answers match adding up the slice.", "On 100,000 matches and 100,000 random range questions, adding up each slice took 14.66 s; building P once and subtracting took 18.6 ms."], cap: "The real goal-difference array a and its prefix array P: build P once, then every range sum a[l..r] is P[r+1] − P[l]." },
      how: `<h4>Building P without off-by-one errors</h4>
<p>Give <code>P</code> one more entry than <code>a</code>, and set <code>P[0] = 0</code> (the sum of nothing). Then <code>P[i + 1] = P[i] + a[i]</code>. With this convention the range formula has no special case for ranges that start at index 0: the sum of <code>a[0..6]</code> is <code>P[7] − P[0]</code> = 2 − 0.</p>
<h4>Difference arrays: the reverse trick for range updates</h4>
<p>Sometimes the question is the other way round: many updates of the form "add v to every day from l to r", and you want the final totals. Example: stadium-tour bookings over 7 days, (days 1–3, +40 visitors), (days 2–5, +25), (day 4, +10). Instead of touching every day of every booking, write +v at <code>diff[l]</code> and −v at <code>diff[r+1]</code>. The real steps:</p>
<div class="tbl"><table><thead><tr><th>booking</th><th>two writes</th><th>diff after</th></tr></thead><tbody><tr><td>days 1–3, +40</td><td>diff[1] += 40, diff[4] −= 40</td><td>[0, 40, 0, 0, -40, 0, 0, 0]</td></tr><tr><td>days 2–5, +25</td><td>diff[2] += 25, diff[6] −= 25</td><td>[0, 40, 25, 0, -40, 0, -25, 0]</td></tr><tr><td>days 4–4, +10</td><td>diff[4] += 10, diff[5] −= 10</td><td>[0, 40, 25, 0, -30, -10, -25, 0]</td></tr></tbody></table></div>
<p>Then one running sum over <code>diff</code> gives the totals: <code>[0, 40, 65, 65, 35, 25, 0]</code>. Each booking costs O(1) instead of O(length). A difference array is the inverse of a prefix sum: the running sum of the differences gives back the values.</p>
<h4>When to recognise it</h4>
<ul>
<li>Many range-sum queries on an array that does not change.</li>
<li>"Subarray sum equals k", "number of subarrays with sum …", especially when values can be negative (where the sliding window fails).</li>
<li>Many range updates followed by reads: difference array.</li>
<li>"Product of array except self" (Q4) is the same idea with products from the left and from the right.</li>
</ul>
<h4>The template</h4>
<div class="worked"><b>Real run of the code below:</b><br><code>5 examples and 2000 random arrays: prefix sums == brute force</code></div>`,
      deep: `<h4>Prefix sums plus a hash map: counting spans with a given sum</h4>
<p>"How many runs of consecutive matches had a total goal difference of exactly 0?" A span <code>a[l..r]</code> has sum <code>P[r+1] − P[l]</code>. It is 0 exactly when <code>P[l] = P[r+1]</code>: two equal prefix values. So walk once, keep a count of every prefix value seen so far (lesson 2's counting map), and at each step add how many earlier prefixes equal the current one. Real run on the same 7 matches:</p>
<div class="tbl"><table><thead><tr><th>i</th><th>a[i]</th><th>running sum P</th><th>spans ending here with sum 0</th><th>total</th><th>count of each prefix (after)</th></tr></thead><tbody><tr><td>0</td><td>+2</td><td>2</td><td>0 earlier prefixes equal 2</td><td><b>0</b></td><td>{0: 1, 2: 1}</td></tr><tr><td>1</td><td>-1</td><td>1</td><td>0 earlier prefixes equal 1</td><td><b>0</b></td><td>{0: 1, 1: 1, 2: 1}</td></tr><tr><td>2</td><td>0</td><td>1</td><td>1 earlier prefix equal 1</td><td><b>1</b></td><td>{0: 1, 1: 2, 2: 1}</td></tr><tr><td>3</td><td>+3</td><td>4</td><td>0 earlier prefixes equal 4</td><td><b>1</b></td><td>{0: 1, 1: 2, 2: 1, 4: 1}</td></tr><tr><td>4</td><td>-2</td><td>2</td><td>1 earlier prefix equal 2</td><td><b>2</b></td><td>{0: 1, 1: 2, 2: 2, 4: 1}</td></tr><tr><td>5</td><td>-1</td><td>1</td><td>2 earlier prefixes equal 1</td><td><b>4</b></td><td>{0: 1, 1: 3, 2: 2, 4: 1}</td></tr><tr><td>6</td><td>+1</td><td>2</td><td>2 earlier prefixes equal 2</td><td><b>6</b></td><td>{0: 1, 1: 3, 2: 3, 4: 1}</td></tr></tbody></table></div>
<p>Total <b>6</b>, and the brute force over all spans found the same 6: <code>a[1..4], a[1..6], a[2..2], a[2..5], a[3..5], a[5..6]</code>. For a general target k, look up <code>P − k</code> instead of <code>P</code>; that is Subarray Sum Equals K (Q11).</p>
<p>Two details interviewers check. First, the map starts with <code>{0: 1}</code>, the empty prefix, so spans starting at index 0 are counted. Second, look up <i>before</i> inserting the current prefix, or with k = 0 you count an empty span.</p>
<h4>The measured gap</h4>
<p>n numbers and n random range queries, so the naive version is O(n²) in total and the prefix version O(n):</p>
<div class="tbl"><table><thead><tr><th>n</th><th>sum(a[l:r+1]) per query</th><th>prefix sums</th><th>brute ÷ fast</th></tr></thead><tbody><tr><td><b>1,000</b></td><td>1.22 ms</td><td>0.109 ms</td><td>×11</td></tr><tr><td><b>10,000</b></td><td>112.8 ms</td><td>0.880 ms</td><td>×128</td></tr><tr><td><b>100,000</b></td><td>14.66 s</td><td>18.6 ms</td><td>×788</td></tr></tbody></table></div>
<p>The naive version uses Python's built-in <code>sum</code> on a slice, which runs in C, and it still lost by 788× at n = 100,000.</p>
<h4>Two dimensions</h4>
<p>For a grid, <code>P[r][c]</code> is the sum of the rectangle above and left of (r, c). A sub-rectangle sum is then <code>P[r2][c2] − P[r1][c2] − P[r2][c1] + P[r1][c1]</code>: subtract the two strips and add back the corner you subtracted twice (this is called inclusion–exclusion).</p>
<h4>Limits</h4>
<p>If the array changes between queries, each change forces an O(n) rebuild of <code>P</code>. For many updates and queries mixed together, you need a <b>Fenwick tree</b> or <b>segment tree</b> (structures that do both in O(log n)); naming them is usually enough in this round, and the next section builds the shorter one. In Go or Java, large running sums can overflow a 32-bit integer; use <code>int64</code>.</p>
<h4>Updates and queries mixed: a Fenwick tree</h4>
<p>A <b>Fenwick tree</b> (also called a binary indexed tree) is an array <code>t</code> in which each cell holds the sum of one block of the original array. Block sizes are powers of two, read off the binary form of the index. A prefix sum adds up about log₂ n blocks, and an update changes about log₂ n blocks, so both are O(log n).</p>
<p><b>Which block does cell j cover?</b> <code>j &amp; -j</code> is the lowest set bit of j (for 6, binary 110, it is 2). Cell j (counting from 1) holds the sum of the <code>j &amp; -j</code> items that end at position j. Real run on the seven goal differences from the start of this lesson, <code>a = [2, -1, 0, 3, -2, -1, 1]</code>:</p>
<div class="tbl"><table><thead><tr><th>j</th><th>binary</th><th>covers</th><th>t[j]</th></tr></thead><tbody><tr><td>1</td><td>001</td><td>a[0..0]</td><td>2</td></tr><tr><td>2</td><td>010</td><td>a[0..1]</td><td>1</td></tr><tr><td>3</td><td>011</td><td>a[2..2]</td><td>0</td></tr><tr><td>4</td><td>100</td><td>a[0..3]</td><td>4</td></tr><tr><td>5</td><td>101</td><td>a[4..4]</td><td>-2</td></tr><tr><td>6</td><td>110</td><td>a[4..5]</td><td>-3</td></tr><tr><td>7</td><td>111</td><td>a[6..6]</td><td>1</td></tr></tbody></table></div>
<p><b>Query.</b> The sum of all 7 walks 7 → 6 → 4, dropping the lowest set bit each time: t[7] + t[6] + t[4] = 1 − 3 + 4 = <b>2</b>. A range is two prefixes, as with <code>P</code>: matches 2–4 = prefix(5) − prefix(2) = <b>1</b>. <b>Update.</b> Match 2 is corrected from 0 to +3. <code>add(2, +3)</code> walks upwards 3 → 4 by adding the lowest set bit, and touches only those two cells, the two blocks that contain position 2. Matches 2–4 now sum to <b>4</b>. 2,000 random sequences of mixed updates and range queries matched a plain list.</p>
<p><b>Measured</b>, 20,000 operations, half updates and half range sums:</p>
<div class="tbl"><table><thead><tr><th>n</th><th>list + sum of slice (O(1) update, O(n) query)</th><th>prefix array, rebuilt after each update (O(n) update, O(1) query)</th><th>Fenwick tree (O(log n) both)</th></tr></thead><tbody><tr><td><b>10,000</b></td><td>151 ms</td><td>2,604 ms</td><td>19 ms</td></tr><tr><td><b>100,000</b></td><td>1,192 ms</td><td>28,366 ms</td><td>34 ms</td></tr></tbody></table></div>
<p>The slice sum runs in C and is fast per item, yet it still loses 35× at n = 100,000. The rebuilt prefix array is the worst of the three: every update pays O(n) in a Python loop.</p>
<p><b>A segment tree</b> is the general version: a binary tree over the array in which every node stores the answer for its range. It is also O(log n) per operation, about twice the code, and it works for any operation that combines two ranges, such as range minimum or maximum, which a Fenwick tree cannot do easily because a minimum cannot be "subtracted out". With <i>lazy propagation</i> (postponing updates to child nodes until needed) it also adds a value to a whole range in O(log n).</p>
<p><b>Use it when</b> updates and range queries are interleaved and both are numerous: Range Sum Query – Mutable (LeetCode 307), Count of Smaller Numbers After Self (LeetCode 315), a live league table where results get corrected. <b>Do not use it when</b> the array never changes (plain prefix sums, O(1) per query) or every update comes before every query (a difference array, above). In AI-engineer loops naming it is usually enough; harder online assessments sometimes need the 25 lines.</p>`,
      prod: `<ul>
<li><b>Analytics:</b> cumulative sums are SQL window functions (<code>SUM(x) OVER (ORDER BY day)</code>). Dashboards that show "total since date X" for many X precompute exactly this.</li>
<li><b>Capacity planning:</b> bookings, reservations and on-call rotas that add load over date ranges are difference arrays; the running sum shows the peak day.</li>
<li><b>Time series:</b> storing cumulative counters (as Prometheus, a widely used metrics system, does) lets you compute the count over any window by subtracting two samples.</li>
</ul>
<div class="callout warn"><b>Pitfall:</b> mixing up <code>P[r] − P[l]</code> and <code>P[r+1] − P[l]</code>. Decide once that <code>P</code> has n + 1 entries and <code>P[i]</code> means "sum before i", and test the range that starts at 0 and the range that ends at n − 1.</div>
<div class="say"><b>Say it in an interview:</b> "I precompute prefix sums with P[0] = 0, so any range sum is P[r+1] − P[l] in O(1). To count subarrays with sum k, I walk once with a hash map of prefix-sum counts, seeded with {0: 1}, and add the count of P − k at each step. That works with negatives, where a sliding window doesn't."</div>
<p><b>Next:</b> prefix sums answer range questions fast after preparation. Binary search answers "where would x go?" on sorted data in O(log n), and also finds the smallest value that makes a condition true.</p>`,
      code: [{ t: "Prefix sums, difference array and span counting, with brute-force checks (the exact file that was run)", lang: "Python", src: String.raw`import random
from collections import defaultdict
from typing import List, Tuple


def build_prefix(a: List[int]) -> List[int]:
    """P[i] = a[0] + ... + a[i-1]; P has n + 1 entries and P[0] = 0."""
    P = [0] * (len(a) + 1)
    for i, x in enumerate(a):
        P[i + 1] = P[i] + x
    return P


def range_sum(P: List[int], l: int, r: int) -> int:
    """Sum of a[l..r] inclusive in O(1): everything up to r, minus everything before l."""
    return P[r + 1] - P[l]


def apply_range_adds(n: int, updates: List[Tuple[int, int, int]]) -> List[int]:
    """Difference array: add v to every day in [l, r] for each update, in O(n + updates)."""
    diff = [0] * (n + 1)
    for l, r, v in updates:
        diff[l] += v          # from day l on, v more
        diff[r + 1] -= v      # from day r + 1 on, v less again
    out, running = [], 0
    for i in range(n):
        running += diff[i]
        out.append(running)
    return out


def count_spans_with_sum(a: List[int], k: int) -> int:
    """Number of contiguous spans summing to k (negatives allowed). O(n).
    A span (l, r] has sum P[r] - P[l]; so count earlier prefixes equal to P[r] - k."""
    seen = defaultdict(int)
    seen[0] = 1               # the empty prefix, so spans starting at index 0 are counted
    total = running = 0
    for x in a:
        running += x
        total += seen[running - k]
        seen[running] += 1
    return total


if __name__ == "__main__":
    gd = [2, -1, 0, 3, -2, -1, 1]
    P = build_prefix(gd)
    assert P == [0, 2, 1, 1, 4, 2, 1, 2]
    assert range_sum(P, 2, 4) == 1 and range_sum(P, 0, 6) == 2
    assert apply_range_adds(7, [(1, 3, 40), (2, 5, 25), (4, 4, 10)]) == [0, 40, 65, 65, 35, 25, 0]
    assert count_spans_with_sum(gd, 0) == 6
    assert count_spans_with_sum([], 0) == 0
    rng = random.Random(5)
    trials = 2000
    for _ in range(trials):
        a = [rng.randint(-4, 4) for _ in range(rng.randint(0, 12))]
        P = build_prefix(a)
        for l in range(len(a)):
            for r in range(l, len(a)):
                assert range_sum(P, l, r) == sum(a[l:r + 1])
        k = rng.randint(-5, 5)
        brute = sum(1 for l in range(len(a)) for r in range(l, len(a)) if sum(a[l:r + 1]) == k)
        assert count_spans_with_sum(a, k) == brute
        n = rng.randint(1, 10)
        ups = [(l, rng.randint(l, n - 1), rng.randint(-5, 5)) for l in (rng.randrange(n) for _ in range(4))]
        naive = [0] * n
        for l, r, v in ups:
            for i in range(l, r + 1):
                naive[i] += v
        assert apply_range_adds(n, ups) == naive
    print("5 examples and", trials, "random arrays: prefix sums == brute force")` },
        { t: "Fenwick tree: trace, stress test against a plain list, and timing against two simpler designs (real output at the end)", lang: "Python", src: String.raw`import random
import time


class Fenwick:
    """Point update and prefix sum, both O(log n). Index i is 0-based outside, 1-based inside."""
    def __init__(self, a):
        self.n = len(a)
        self.t = [0] * (self.n + 1)
        for i, x in enumerate(a):          # O(n) build: push each value to its parent once
            j = i + 1
            self.t[j] += x
            p = j + (j & -j)
            if p <= self.n:
                self.t[p] += self.t[j]

    def add(self, i, delta):              # a[i] += delta
        i += 1
        while i <= self.n:
            self.t[i] += delta
            i += i & -i                   # jump to the next node that covers i

    def prefix(self, i):                  # sum of a[0..i-1]
        s = 0
        while i > 0:
            s += self.t[i]
            i -= i & -i                   # drop the lowest set bit
        return s

    def range_sum(self, l, r):            # sum of a[l..r], inclusive
        return self.prefix(r + 1) - self.prefix(l)


if __name__ == "__main__":
    a = [2, -1, 0, 3, -2, -1, 1]          # goal difference, last 7 matches
    f = Fenwick(a)
    print("tree t[1..7]:", f.t[1:])
    for j in range(1, 8):
        print(f"  t[{j}] covers a[{j - (j & -j)}..{j - 1}]")
    i, path = 7, []
    while i > 0:
        path.append(i)
        i -= i & -i
    print("prefix(7) adds t at", path, "=", f.prefix(7))
    print("sum of matches 2-4:", f.range_sum(2, 4))
    i, path = 2 + 1, []
    while i <= 7:
        path.append(i)
        i += i & -i
    f.add(2, 3)                           # match 2 corrected from 0 to +3
    print("add(2, +3) touches t at", path, "-> sum of matches 2-4:", f.range_sum(2, 4))

    # stress test against a plain list
    rng = random.Random(1)
    for trial in range(2000):
        n = rng.randint(1, 30)
        arr = [rng.randint(-9, 9) for _ in range(n)]
        fw = Fenwick(arr)
        for _ in range(30):
            if rng.random() < 0.5:
                i, d = rng.randrange(n), rng.randint(-9, 9)
                arr[i] += d
                fw.add(i, d)
            else:
                l = rng.randrange(n); r = rng.randrange(l, n)
                assert fw.range_sum(l, r) == sum(arr[l:r + 1])
    print("2000 random sequences of 30 mixed updates/queries match a plain list")

    # timing: m mixed operations, half updates, half range queries
    for n in (10_000, 100_000):
        m = 20_000
        rng = random.Random(2)
        arr = [rng.randint(-5, 5) for _ in range(n)]
        ops = [(rng.random() < 0.5, rng.randrange(n), rng.randrange(n), rng.randint(-5, 5)) for _ in range(m)]
        lst = arr[:]
        t0 = time.perf_counter(); out1 = []
        for upd, i, j, d in ops:
            if upd: lst[i] += d
            else:
                l, r = min(i, j), max(i, j); out1.append(sum(lst[l:r + 1]))
        t1 = time.perf_counter()
        # rebuild-prefix: O(1) query, O(n) update (rebuild from i onward)
        P = [0]
        for x in arr: P.append(P[-1] + x)
        lst = arr[:]; out2 = []
        for upd, i, j, d in ops:
            if upd:
                lst[i] += d
                for k in range(i + 1, n + 1): P[k] += d
            else:
                l, r = min(i, j), max(i, j); out2.append(P[r + 1] - P[l])
        t2 = time.perf_counter()
        fw = Fenwick(arr); out3 = []
        for upd, i, j, d in ops:
            if upd: fw.add(i, d)
            else:
                l, r = min(i, j), max(i, j); out3.append(fw.range_sum(l, r))
        t3 = time.perf_counter()
        assert out1 == out2 == out3
        print(f"n={n:,}, {m:,} ops: slice sum {1000*(t1-t0):.0f} ms | prefix array, rebuild on update {1000*(t2-t1):.0f} ms | Fenwick {1000*(t3-t2):.0f} ms")` }],
      quiz: [
        { q: "With P[0] = 0 and P[i+1] = P[i] + a[i], what is the sum of a[2..4]?", o: ["P[4] − P[2]", "P[5] − P[2]", "P[5] − P[1]", "P[4] − P[1]"], a: 1, why: "P[5] is the sum of a[0..4] and P[2] is the sum of a[0..1]. Their difference is a[2] + a[3] + a[4]. In our run: 2 − 1 = 1." },
        { q: "Why does the span-counting map start as {0: 1}?", o: ["To avoid a KeyError", "It represents the empty prefix, so a span starting at index 0 (sum P[r+1] − 0) is counted", "Because k is usually 0", "It is a performance trick"], a: 1, why: "Without it, any span that begins at the very first element is missed, because there is no 'earlier prefix' equal to P − k for it." },
        { q: "You get 10⁵ updates \"add v to days l..r\" and then one request for all totals. What do you use?", o: ["Loop over each range: O(total length)", "A difference array: two writes per update, then one running sum, O(n + updates)", "Binary search", "A sliding window"], a: 1, why: "Writing +v at l and −v at r+1 marks where the change starts and stops; the running sum spreads it over the range." },
        { q: "In a Fenwick tree over 7 items, which cells does prefix(7) add up?", o: ["t[1] to t[7], all seven", "t[7], t[6], t[4]: drop the lowest set bit each step", "t[4] and t[7]", "Only t[7]"], a: 1, why: "7 = 111 → 110 (6) → 100 (4) → 0. Each cell covers a block whose length is its lowest set bit, so the three blocks a[6..6], a[4..5], a[0..3] tile the whole prefix." },
        { q: "You need range minimum queries while values keep changing. Which structure?", o: ["Prefix-sum array", "Fenwick tree", "Segment tree", "Difference array"], a: 2, why: "A segment tree stores the answer for each node's range and combines two ranges with any associative operation, including min. A Fenwick tree relies on subtracting prefixes, which does not work for min." }
      ]
    },
    {
      t: "Binary search: bounds, and binary search on the answer",
      zero: `<p>Prefix sums answered range questions in O(1) after some preparation. Binary search answers a different question, "where in this sorted list would x go?", in O(log n) with no preparation at all, and the same idea later finds the smallest value that makes a condition true.</p>
<p><b>The problem.</b> Ticket prices on sale, sorted: <code>[5, 8, 8, 8, 12, 15, 20, 31]</code>. Find the first position whose price is at least 8. The real run keeps a range <code>[lo, hi)</code> that always contains the answer and halves it each step:</p>
<div class="tbl"><table><thead><tr><th>step</th><th>range [lo, hi)</th><th>mid</th><th>a[mid]</th><th>decision</th></tr></thead><tbody><tr><td>1</td><td>[0, 8)</td><td>4</td><td>12</td><td>hi = mid</td></tr><tr><td>2</td><td>[0, 4)</td><td>2</td><td>8</td><td>hi = mid</td></tr><tr><td>3</td><td>[0, 2)</td><td>1</td><td>8</td><td>hi = mid</td></tr><tr><td>4</td><td>[0, 1)</td><td>0</td><td>5</td><td>lo = mid + 1</td></tr><tr><td>5</td><td>[1, 1)</td><td></td><td></td><td><b>stop: lo == hi == 1</b></td></tr></tbody></table></div>
<p>The answer is index <b>1</b>, the first of the three 8s. Each step looked at the middle element and threw away half of the remaining range: 8 → 4 → 2 → 1 → 0 candidates. That is 4 comparisons for 8 elements, and it would be about 20 for a million (2²⁰ ≈ 10⁶).</p>
<p>Measured: 1,000 lookups in a sorted list of 1,000,000 prices took <b>43.96 s</b> scanning from the left and <b>1.97 ms</b> with this binary search.</p>
<div class="callout key"><b>The idea in one line:</b> if you can look at one position and know which half the answer is in, you can find it in O(log n). The array being sorted is one way to know; a "yes/no" condition that flips only once is another.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 540" role="img" aria-label="Lower-bound binary search for 8 in 5 8 8 8 12 15 20 31, halving the range [lo, hi) each step"><g data-s="1"><text class="t-b" x="20" y="62">prices</text><text class="t-s" x="118.0" y="30" text-anchor="middle">0</text><text class="t-s" x="168.0" y="30" text-anchor="middle">1</text><text class="t-s" x="218.0" y="30" text-anchor="middle">2</text><text class="t-s" x="268.0" y="30" text-anchor="middle">3</text><text class="t-s" x="318.0" y="30" text-anchor="middle">4</text><text class="t-s" x="368.0" y="30" text-anchor="middle">5</text><text class="t-s" x="418.0" y="30" text-anchor="middle">6</text><text class="t-s" x="468.0" y="30" text-anchor="middle">7</text><rect class="n" x="96" y="40" width="44" height="32" rx="6"/><text class="t-l" x="118.0" y="62.0" text-anchor="middle">5</text><rect class="n" x="146" y="40" width="44" height="32" rx="6"/><text class="t-l" x="168.0" y="62.0" text-anchor="middle">8</text><rect class="n" x="196" y="40" width="44" height="32" rx="6"/><text class="t-l" x="218.0" y="62.0" text-anchor="middle">8</text><rect class="n" x="246" y="40" width="44" height="32" rx="6"/><text class="t-l" x="268.0" y="62.0" text-anchor="middle">8</text><rect class="n" x="296" y="40" width="44" height="32" rx="6"/><text class="t-l" x="318.0" y="62.0" text-anchor="middle">12</text><rect class="n" x="346" y="40" width="44" height="32" rx="6"/><text class="t-l" x="368.0" y="62.0" text-anchor="middle">15</text><rect class="n" x="396" y="40" width="44" height="32" rx="6"/><text class="t-l" x="418.0" y="62.0" text-anchor="middle">20</text><rect class="n" x="446" y="40" width="44" height="32" rx="6"/><text class="t-l" x="468.0" y="62.0" text-anchor="middle">31</text><text class="t-l" x="510" y="52">first position</text><text class="t-l" x="510" y="72">with price ≥ 8</text></g><g data-s="2"><text class="t-s" x="20" y="129">step 1</text><rect class="n" x="96" y="108" width="44" height="32" rx="6"/><text class="t-l" x="118.0" y="130.0" text-anchor="middle">5</text><rect class="n" x="146" y="108" width="44" height="32" rx="6"/><text class="t-l" x="168.0" y="130.0" text-anchor="middle">8</text><rect class="n" x="196" y="108" width="44" height="32" rx="6"/><text class="t-l" x="218.0" y="130.0" text-anchor="middle">8</text><rect class="n" x="246" y="108" width="44" height="32" rx="6"/><text class="t-l" x="268.0" y="130.0" text-anchor="middle">8</text><rect class="n-ai" x="296" y="108" width="44" height="32" rx="6"/><text class="t-l" x="318.0" y="130.0" text-anchor="middle">12</text><rect class="n" x="346" y="108" width="44" height="32" rx="6"/><text class="t-l" x="368.0" y="130.0" text-anchor="middle">15</text><rect class="n" x="396" y="108" width="44" height="32" rx="6"/><text class="t-l" x="418.0" y="130.0" text-anchor="middle">20</text><rect class="n" x="446" y="108" width="44" height="32" rx="6"/><text class="t-l" x="468.0" y="130.0" text-anchor="middle">31</text><path class="zone" d="M493 102 L493 146"/><path class="zone" d="M93 102 L93 146"/><text class="t-n" x="93" y="158" text-anchor="middle">lo</text><text class="t-n" x="493" y="158" text-anchor="middle">hi</text><text class="t-m" x="510" y="120">[0, 8)  mid 4</text><text class="t-n" x="510" y="138">a[mid] = 12 → hi = mid</text></g><g data-s="3"><text class="t-s" x="20" y="195">step 2</text><rect class="n" x="96" y="174" width="44" height="32" rx="6"/><text class="t-l" x="118.0" y="196.0" text-anchor="middle">5</text><rect class="n" x="146" y="174" width="44" height="32" rx="6"/><text class="t-l" x="168.0" y="196.0" text-anchor="middle">8</text><rect class="n-ai" x="196" y="174" width="44" height="32" rx="6"/><text class="t-l" x="218.0" y="196.0" text-anchor="middle">8</text><rect class="n" x="246" y="174" width="44" height="32" rx="6"/><text class="t-l" x="268.0" y="196.0" text-anchor="middle">8</text><rect class="n-off" x="296" y="174" width="44" height="32" rx="6"/><text class="t-l" x="318.0" y="196.0" text-anchor="middle" opacity=".4">12</text><rect class="n-off" x="346" y="174" width="44" height="32" rx="6"/><text class="t-l" x="368.0" y="196.0" text-anchor="middle" opacity=".4">15</text><rect class="n-off" x="396" y="174" width="44" height="32" rx="6"/><text class="t-l" x="418.0" y="196.0" text-anchor="middle" opacity=".4">20</text><rect class="n-off" x="446" y="174" width="44" height="32" rx="6"/><text class="t-l" x="468.0" y="196.0" text-anchor="middle" opacity=".4">31</text><path class="zone" d="M293 168 L293 212"/><path class="zone" d="M93 168 L93 212"/><text class="t-n" x="93" y="224" text-anchor="middle">lo</text><text class="t-n" x="293" y="224" text-anchor="middle">hi</text><text class="t-m" x="510" y="186">[0, 4)  mid 2</text><text class="t-n" x="510" y="204">a[mid] = 8 → hi = mid</text></g><g data-s="4"><text class="t-s" x="20" y="261">step 3</text><rect class="n" x="96" y="240" width="44" height="32" rx="6"/><text class="t-l" x="118.0" y="262.0" text-anchor="middle">5</text><rect class="n-ai" x="146" y="240" width="44" height="32" rx="6"/><text class="t-l" x="168.0" y="262.0" text-anchor="middle">8</text><rect class="n-off" x="196" y="240" width="44" height="32" rx="6"/><text class="t-l" x="218.0" y="262.0" text-anchor="middle" opacity=".4">8</text><rect class="n-off" x="246" y="240" width="44" height="32" rx="6"/><text class="t-l" x="268.0" y="262.0" text-anchor="middle" opacity=".4">8</text><rect class="n-off" x="296" y="240" width="44" height="32" rx="6"/><text class="t-l" x="318.0" y="262.0" text-anchor="middle" opacity=".4">12</text><rect class="n-off" x="346" y="240" width="44" height="32" rx="6"/><text class="t-l" x="368.0" y="262.0" text-anchor="middle" opacity=".4">15</text><rect class="n-off" x="396" y="240" width="44" height="32" rx="6"/><text class="t-l" x="418.0" y="262.0" text-anchor="middle" opacity=".4">20</text><rect class="n-off" x="446" y="240" width="44" height="32" rx="6"/><text class="t-l" x="468.0" y="262.0" text-anchor="middle" opacity=".4">31</text><path class="zone" d="M193 234 L193 278"/><path class="zone" d="M93 234 L93 278"/><text class="t-n" x="93" y="290" text-anchor="middle">lo</text><text class="t-n" x="193" y="290" text-anchor="middle">hi</text><text class="t-m" x="510" y="252">[0, 2)  mid 1</text><text class="t-n" x="510" y="270">a[mid] = 8 → hi = mid</text></g><g data-s="5"><text class="t-s" x="20" y="327">step 4</text><rect class="n-ai" x="96" y="306" width="44" height="32" rx="6"/><text class="t-l" x="118.0" y="328.0" text-anchor="middle">5</text><rect class="n-off" x="146" y="306" width="44" height="32" rx="6"/><text class="t-l" x="168.0" y="328.0" text-anchor="middle" opacity=".4">8</text><rect class="n-off" x="196" y="306" width="44" height="32" rx="6"/><text class="t-l" x="218.0" y="328.0" text-anchor="middle" opacity=".4">8</text><rect class="n-off" x="246" y="306" width="44" height="32" rx="6"/><text class="t-l" x="268.0" y="328.0" text-anchor="middle" opacity=".4">8</text><rect class="n-off" x="296" y="306" width="44" height="32" rx="6"/><text class="t-l" x="318.0" y="328.0" text-anchor="middle" opacity=".4">12</text><rect class="n-off" x="346" y="306" width="44" height="32" rx="6"/><text class="t-l" x="368.0" y="328.0" text-anchor="middle" opacity=".4">15</text><rect class="n-off" x="396" y="306" width="44" height="32" rx="6"/><text class="t-l" x="418.0" y="328.0" text-anchor="middle" opacity=".4">20</text><rect class="n-off" x="446" y="306" width="44" height="32" rx="6"/><text class="t-l" x="468.0" y="328.0" text-anchor="middle" opacity=".4">31</text><path class="zone" d="M143 300 L143 344"/><path class="zone" d="M93 300 L93 344"/><text class="t-n" x="93" y="356" text-anchor="middle">lo</text><text class="t-n" x="143" y="356" text-anchor="middle">hi</text><text class="t-m" x="510" y="318">[0, 1)  mid 0</text><text class="t-n" x="510" y="336">a[mid] = 5 → lo = mid + 1</text></g><g data-s="6"><text class="t-s" x="20" y="393">step 5</text><rect class="n-off" x="96" y="372" width="44" height="32" rx="6"/><text class="t-l" x="118.0" y="394.0" text-anchor="middle" opacity=".4">5</text><rect class="n-ok" x="146" y="372" width="44" height="32" rx="6"/><text class="t-l" x="168.0" y="394.0" text-anchor="middle">8</text><rect class="n-off" x="196" y="372" width="44" height="32" rx="6"/><text class="t-l" x="218.0" y="394.0" text-anchor="middle" opacity=".4">8</text><rect class="n-off" x="246" y="372" width="44" height="32" rx="6"/><text class="t-l" x="268.0" y="394.0" text-anchor="middle" opacity=".4">8</text><rect class="n-off" x="296" y="372" width="44" height="32" rx="6"/><text class="t-l" x="318.0" y="394.0" text-anchor="middle" opacity=".4">12</text><rect class="n-off" x="346" y="372" width="44" height="32" rx="6"/><text class="t-l" x="368.0" y="394.0" text-anchor="middle" opacity=".4">15</text><rect class="n-off" x="396" y="372" width="44" height="32" rx="6"/><text class="t-l" x="418.0" y="394.0" text-anchor="middle" opacity=".4">20</text><rect class="n-off" x="446" y="372" width="44" height="32" rx="6"/><text class="t-l" x="468.0" y="394.0" text-anchor="middle" opacity=".4">31</text><path class="zone" d="M143 366 L143 410"/><text class="t-n" x="143" y="422" text-anchor="middle">lo = hi</text><text class="t-m" x="510" y="384">[1, 1)  stop</text><text class="t-n" x="510" y="402">lo == hi == 1</text><text class="t-b" x="96" y="452">answer: index 1, the first of the three 8s.  Candidates 8 → 4 → 2 → 1 → 0: 4 comparisons.</text></g><g data-s="7"><text class="t-b" x="20" y="496">1,000 lookups in 1,000,000 prices</text><rect class="n-warn" x="260" y="474" width="200" height="50" rx="10"/><text class="t-l" x="360" y="494" text-anchor="middle">scan from the left</text><text class="t-n" x="360" y="514" text-anchor="middle">43.96 s</text><rect class="n-ok" x="480" y="474" width="200" height="50" rx="10"/><text class="t-l" x="580" y="494" text-anchor="middle">binary search</text><text class="t-n" x="580" y="514" text-anchor="middle">1.97 ms</text></g></svg>`, steps: ["Eight ticket prices, sorted. We want the first position whose price is at least 8. The range [lo, hi) always contains the answer; the dashed lines mark lo and hi, and hi is just past the range. Blue is mid, the element we look at.", "Step 1: range [0, 8), mid = 4. a[4] = 12 is at least 8, so the answer is 4 or to its left: hi = mid. Grey cells are thrown away.", "Step 2: range [0, 4), mid = 2. a[2] = 8 is at least 8, so keep it as a candidate: hi = mid.", "Step 3: range [0, 2), mid = 1. a[1] = 8 again: hi = mid.", "Step 4: range [0, 1), mid = 0. a[0] = 5 is too small, so the answer is right of it: lo = mid + 1.", "Step 5: lo == hi == 1, the range is empty, so stop. The answer is index 1, the first of the three 8s. The candidates went 8 → 4 → 2 → 1 → 0: 4 comparisons for 8 elements.", "Measured: 1,000 lookups in a sorted list of 1,000,000 prices took 43.96 s scanning from the left and 1.97 ms with binary search."], cap: "The real run of lower bound for 8: each step looks at the middle of [lo, hi) and throws half of the range away." },
      how: `<h4>The invariant: the answer is always in [lo, hi)</h4>
<p>Start with <code>lo = 0, hi = len(a)</code>. <code>hi = len(a)</code> is allowed because "no element is big enough" is a legal answer. At each step, <code>mid = (lo + hi) // 2</code>. If <code>a[mid] &lt; x</code>, mid and everything left of it is too small: <code>lo = mid + 1</code>. Otherwise mid might be the answer: <code>hi = mid</code> (keep it). Stop when <code>lo == hi</code>; that position is the answer. Searching for 13, which is not in the list, real run:</p>
<div class="tbl"><table><thead><tr><th>step</th><th>range [lo, hi)</th><th>mid</th><th>a[mid]</th><th>decision</th></tr></thead><tbody><tr><td>1</td><td>[0, 8)</td><td>4</td><td>12</td><td>lo = mid + 1</td></tr><tr><td>2</td><td>[5, 8)</td><td>6</td><td>20</td><td>hi = mid</td></tr><tr><td>3</td><td>[5, 6)</td><td>5</td><td>15</td><td>hi = mid</td></tr><tr><td>4</td><td>[5, 5)</td><td></td><td></td><td><b>stop: lo == hi == 5</b></td></tr></tbody></table></div>
<p>It returns 5, the position where 13 would be inserted. This function is called <b>lower bound</b>; Python ships it as <code>bisect.bisect_left</code>. Its twin <b>upper bound</b> (<code>bisect_right</code>) finds the first element <i>greater than</i> x; for 8 it returned 4. So the number of 8s is 4 − 1 = 3, found in O(log n).</p>
<h4>Binary search on the answer</h4>
<p>Many problems do not mention a sorted array at all. <b>Problem:</b> highlight clips of sizes <code>[8, 3, 5, 9, 2, 7, 4]</code> GB must be uploaded in this order within 3 days. What is the smallest daily upload capacity that makes it?</p>
<p>Think about the answer itself. For any capacity you can simulate the upload greedily and count the days. A bigger capacity never needs more days, so "fits in 3 days?" is <i>no, no, …, no, yes, yes, …</i> as capacity grows. Real days needed per capacity: 9→5, 10→5, 11→4, 12→4, 13→4, 14→3, 15→3, 16→3, 17→3, 18→3, 19→3, 20→3, 21→3, 22→2, 23→2, 24→2, … , 38→1. The answer is the first "yes". Capacity is at least the biggest clip (9) and at most the total (38). Real run:</p>
<div class="tbl"><table><thead><tr><th>step</th><th>capacity range</th><th>try mid</th><th>days needed</th><th>fits in 3 days?</th></tr></thead><tbody><tr><td>1</td><td>[9, 38]</td><td>23</td><td>2</td><td>yes (≤ 3): hi = 23</td></tr><tr><td>2</td><td>[9, 23]</td><td>16</td><td>3</td><td>yes (≤ 3): hi = 16</td></tr><tr><td>3</td><td>[9, 16]</td><td>12</td><td>4</td><td>no (&gt; 3): lo = 13</td></tr><tr><td>4</td><td>[13, 16]</td><td>14</td><td>3</td><td>yes (≤ 3): hi = 14</td></tr><tr><td>5</td><td>[13, 14]</td><td>13</td><td>4</td><td>no (&gt; 3): lo = 14</td></tr></tbody></table></div>
<p>Answer <b>14</b>: the days are <code>[8, 3] | [5, 9] | [2, 7, 4]</code>. With 13 it takes 4 days. The search tested 5 capacities; trying each from 9 upwards would have tested 6 here, and the gap grows with the range: for a range of 10⁹ values binary search needs about 30 tests.</p>
<h4>When to recognise it</h4>
<ul>
<li>Sorted input and "find", "first", "last", "count of", "insert position".</li>
<li>"Minimum X such that …" or "maximum X such that …" where a bigger X makes the condition easier (or harder). Koko Eating Bananas (Q13) is exactly this.</li>
<li>Huge ranges (values up to 10⁹) with a cheap feasibility check.</li>
</ul>
<p>Step through lower bound and exact match in the widget below, and watch the step count stay near log₂(n).</p>
<div class="worked"><b>Real run of the code below:</b><br><code>5 examples and 3000 random cases: binary search == bisect / linear scan</code></div>`,
      deep: `<h4>The classic bug: a loop that never ends</h4>
<p>Mixing two conventions is the usual mistake: a closed range <code>while lo &lt;= hi</code> with <code>hi = len(a) − 1</code>, but the half-open update <code>hi = mid</code>. Real run on the same prices searching for 8, stopped after 8 iterations:</p>
<div class="tbl"><table><thead><tr><th>iteration</th><th>lo</th><th>hi</th><th>mid</th></tr></thead><tbody><tr><td>1</td><td>0</td><td>7</td><td>3</td></tr><tr><td>2</td><td>0</td><td>3</td><td>1</td></tr><tr><td>3</td><td>0</td><td>1</td><td>0</td></tr><tr><td>4</td><td>1</td><td>1</td><td>1</td></tr><tr><td>5</td><td>1</td><td>1</td><td>1</td></tr><tr><td>6</td><td>1</td><td>1</td><td>1</td></tr><tr><td>7</td><td>1</td><td>1</td><td>1</td></tr><tr><td>8</td><td>1</td><td>1</td><td>1</td></tr></tbody></table></div>
<p>Once <code>lo == hi == 1</code>, <code>a[1] = 8</code> is not less than 8, so <code>hi = mid = 1</code> again, and nothing changes. Pick one convention and use it everywhere: half-open <code>[lo, hi)</code> with <code>while lo &lt; hi</code>, <code>lo = mid + 1</code>, <code>hi = mid</code>. Then the range shrinks every step and the loop always ends.</p>
<h4>Overflow in the middle</h4>
<p>In Python integers never overflow. In Go, Java or C++, <code>(lo + hi) / 2</code> can overflow when both are near the maximum integer; write <code>lo + (hi − lo) / 2</code>. Go's standard library has the "first true" search built in as <code>sort.Search(n, f)</code> (see the Go code).</p>
<h4>The measured gap</h4>
<p>1,000 lookups each time, in sorted lists of growing size:</p>
<div class="tbl"><table><thead><tr><th>n</th><th>scan from the left</th><th>our lower_bound</th><th>bisect.bisect_left</th></tr></thead><tbody><tr><td><b>1,000</b></td><td>24.6 ms</td><td>0.763 ms</td><td>0.164 ms</td></tr><tr><td><b>10,000</b></td><td>274.6 ms</td><td>1.08 ms</td><td>0.237 ms</td></tr><tr><td><b>100,000</b></td><td>2.90 s</td><td>1.37 ms</td><td>0.353 ms</td></tr><tr><td><b>1,000,000</b></td><td>43.96 s</td><td>1.97 ms</td><td>0.630 ms</td></tr></tbody></table></div>
<p>The scan grows 10× per row: O(n) per lookup. Both binary searches barely move: O(log n). <code>bisect</code> is about 3.1× faster than our identical algorithm because it runs in C; in Python, use it, and write your own only when the interviewer asks or the condition is not a simple comparison.</p>
<h4>What interviewers probe</h4>
<ul>
<li><b>Why is the condition monotonic?</b> Say it explicitly ("more capacity never needs more days"); without monotonicity binary search on the answer is wrong.</li>
<li><b>Bounds of the answer space</b>: the smallest value that could work and one that certainly works.</li>
<li><b>Rotated sorted arrays</b> (Q12): one half around mid is always sorted, so you can still decide which half to keep.</li>
<li><b>Real numbers</b>: loop a fixed number of times (say 100) or until <code>hi − lo</code> is below a tolerance, instead of <code>lo &lt; hi</code>.</li>
</ul>
<h4>Versioned lookups: the time-based key-value store</h4>
<p>A <b>time-based key-value store</b> keeps every version of a value with the time it was set, and answers "what was the value at time t?" with the latest version at or before t. This is LeetCode 981 (Time Based Key-Value Store) and a common shape for practical rounds: "the ticket price as of the moment of purchase", "the config that was live when the error happened".</p>
<p>Per key, keep two parallel lists: the times (sorted, because sets arrive in time order) and the values. A lookup is one <code>bisect_right(times, t)</code>: the index of the first time <i>after</i> t, so the answer sits just before it. Real run for the North Stand ticket price, set to 45 at 09:00, 55 at 13:00 and 70 at 17:00 (times as 900, 1300, 1700):</p>
<div class="tbl"><table><thead><tr><th>get at</th><th>bisect_right(times, t)</th><th>answer</th></tr></thead><tbody><tr><td>850</td><td>0</td><td>"" (nothing yet)</td></tr><tr><td>900</td><td>1</td><td>"45"</td></tr><tr><td>1200</td><td>1</td><td>"45"</td></tr><tr><td>1300</td><td>2</td><td>"55"</td></tr><tr><td>2359</td><td>3</td><td>"70"</td></tr></tbody></table></div>
<p><code>bisect_right</code>, not <code>bisect_left</code>: a get at exactly 900 must see the version set at 900. 2,000 random set/get sequences matched a linear scan over every version. Measured, 1,000 gets against one key:</p>
<div class="tbl"><table><thead><tr><th>versions of the key</th><th>bisect</th><th>linear scan</th><th>scan ÷ bisect</th></tr></thead><tbody><tr><td><b>1,000</b></td><td>0.20 ms</td><td>19 ms</td><td>×99</td></tr><tr><td><b>10,000</b></td><td>0.25 ms</td><td>192 ms</td><td>×766</td></tr><tr><td><b>100,000</b></td><td>0.68 ms</td><td>2,024 ms</td><td>×2,965</td></tr></tbody></table></div>
<p><b>When it fits and when not.</b> Appending keeps each list sorted only because timestamps per key increase; ask about that. If they can arrive out of order, <code>bisect.insort</code> keeps the list sorted at O(n) per insert, which is fine for small histories; for large ones use a balanced tree or a database index on (key, time). In production this is what databases do with multi-version rows and what time-series stores do with "as of" queries; you rarely build it yourself, but you will be asked to.</p>
<h4>Two more shapes: a sorted matrix, and the median of two sorted arrays</h4>
<p><b>Search a 2D Matrix</b> (LeetCode 74). Each row is sorted and each row starts above the previous row's last value. Read row by row, the matrix is one sorted list of R × C items, so run the normal template on indices 0 .. R·C − 1 and turn index k into cell <code>(k // C, k % C)</code>. Real run looking for 16 in a 3 × 4 matrix:</p>
<div class="worked"><code>m = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]]</code><br><code>lo=0 hi=12 mid=6 -&gt; cell (1,2) = 16</code><br><code>lo=0 hi=6  mid=3 -&gt; cell (0,3) = 7</code><br><code>lo=4 hi=6  mid=5 -&gt; cell (1,1) = 11</code><br><code>found at index 6 = cell (1, 2)</code></div>
<p>On a 1,000 × 1,000 matrix, checking every row took 4.70 ms per query and the flattened binary search 2.4 µs. <b>A different problem with a similar name:</b> in LeetCode 240 rows and columns are sorted separately and rows overlap, so the flattened list is not sorted. Start at the top-right corner instead: too big, move left; too small, move down. Each step removes a row or a column, O(R + C). Real walk for 9 in <code>[[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]]</code>: 11 → 7 → 8 → 9. Both searches matched "is it among all values?" on 2,000 random matrices. Ask which of the two you have.</p>
<p><b>Median of Two Sorted Arrays</b> (LeetCode 4, a well-known hard problem) is binary search on a <i>split</i>, not on a value. Take i items from the shorter array A and j = half − i from B for the left half; the split is right when every left item ≤ every right item, that is A[i−1] ≤ B[j] and B[j−1] ≤ A[i]. If A's left side is too big, take fewer from A; if B's is, take more. Real run, A = [1, 3, 8, 9, 15], B = [7, 11, 18, 19, 21, 25]:</p>
<div class="worked"><code>i=2 j=4: B left max 19 &gt; A right min 8 -&gt; more from A</code><br><code>i=4 j=2: left [1, 3, 8, 9]+[7, 11] | right [15]+[18, 19, 21, 25] -&gt; valid split</code><br><code>median = max(9, 11) = 11</code></div>
<p>O(log(min(m, n))) instead of O(m + n) for merging: on two lists of a million items, 21 µs against 47 ms. Question 26 works through it with the edge cases. <b>When it matters:</b> mostly in interviews; in real code, merging (or <code>statistics.median</code> on the combined data) is clearer unless the arrays are huge and you query many times.</p>`,
      prod: `<ul>
<li><b><code>git bisect</code></b> is binary search on the answer: given a good commit and a bad one, it checks out the middle commit and you mark it good or bad. A regression in 1,000 commits is found in about 10 tests.</li>
<li><b>Capacity and load testing:</b> "the highest request rate where p99 latency stays under 300 ms" is found by binary search over the rate, if latency only gets worse as load grows.</li>
<li><b>Sorted data in production</b> is usually found through a database index, typically a <b>B-tree</b>: a shallow tree of sorted blocks that narrows the search block by block, the same halving idea with many branches per step (Core 4).</li>
</ul>
<div class="callout warn"><b>Pitfall:</b> using binary search on the answer when the condition is not monotonic. It returns a value without error, just not the right one. Test it against a linear scan over the whole answer range on small inputs, as the code below does.</div>
<div class="say"><b>Say it in an interview:</b> "Capacity between the largest clip and the total always works, and more capacity never needs more days, so feasibility is false-then-true. I binary-search the smallest feasible capacity with a half-open range: O(n log S) where S is the total size. I keep lo &lt; hi, lo = mid + 1 and hi = mid so the loop always terminates."</div>
<p><b>Next:</b> binary search needs order. Many problems ask about the nearest bigger or smaller element in data that is not sorted. A stack answers those in one pass.</p>`,
      widget: "bsearch",
      code: [
        { t: "Lower bound, upper bound, first_true and min capacity, checked against bisect and a linear scan (the exact file that was run)", lang: "Python", src: String.raw`import bisect
import random
from typing import Callable, List


def lower_bound(a: List[int], x: int) -> int:
    """First index i with a[i] >= x, or len(a) if none. Same as bisect.bisect_left.
    Half-open range [lo, hi): the answer is always inside it."""
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < x:
            lo = mid + 1      # mid and everything left of it is too small
        else:
            hi = mid          # mid might be the answer: keep it
    return lo


def upper_bound(a: List[int], x: int) -> int:
    """First index i with a[i] > x. Same as bisect.bisect_right."""
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] <= x:
            lo = mid + 1
        else:
            hi = mid
    return lo


def first_true(lo: int, hi: int, ok: Callable[[int], bool]) -> int:
    """Binary search on the answer: smallest v in [lo, hi] with ok(v) True.
    Requires ok to be monotonic (False ... False True ... True) and ok(hi) True."""
    while lo < hi:
        mid = (lo + hi) // 2
        if ok(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo


def days_needed(sizes: List[int], cap: int) -> int:
    """Upload clips in order, at most cap GB per day. How many days does it take?"""
    days, today = 1, 0
    for s in sizes:
        if today + s > cap:
            days, today = days + 1, 0
        today += s
    return days


def min_capacity(sizes: List[int], d: int) -> int:
    """Smallest daily capacity that uploads every clip within d days.
    Answer is between max(sizes) (each clip must fit in a day) and sum(sizes) (one day)."""
    return first_true(max(sizes), sum(sizes), lambda cap: days_needed(sizes, cap) <= d)


if __name__ == "__main__":
    prices = [5, 8, 8, 8, 12, 15, 20, 31]
    assert lower_bound(prices, 8) == 1 and upper_bound(prices, 8) == 4    # three 8s: indices 1..3
    assert lower_bound(prices, 13) == 5 and lower_bound(prices, 99) == 8
    assert lower_bound([], 3) == 0
    assert min_capacity([8, 3, 5, 9, 2, 7, 4], 3) == 14
    assert first_true(0, 10 ** 6, lambda v: v * v >= 10 ** 6) == 1000
    rng = random.Random(6)
    trials = 3000
    for _ in range(trials):
        a = sorted(rng.randint(0, 20) for _ in range(rng.randint(0, 12)))
        x = rng.randint(-2, 22)
        assert lower_bound(a, x) == bisect.bisect_left(a, x)
        assert upper_bound(a, x) == bisect.bisect_right(a, x)
        sizes = [rng.randint(1, 9) for _ in range(rng.randint(1, 8))]
        d = rng.randint(1, len(sizes))
        brute = next(c for c in range(max(sizes), sum(sizes) + 1) if days_needed(sizes, c) <= d)
        assert min_capacity(sizes, d) == brute
    print("5 examples and", trials, "random cases: binary search == bisect / linear scan")` },
        { t: "Go: sort.Search is the 'first true' template (ran: all tests passed)", lang: "Go", src: String.raw`package main

import (
	"fmt"
	"sort"
)

// lowerBound: first index with a[i] >= x. sort.Search returns the smallest i in [0, n)
// for which f(i) is true (n if none), assuming f is false...false true...true.
func lowerBound(a []int, x int) int {
	return sort.Search(len(a), func(i int) bool { return a[i] >= x })
}

func upperBound(a []int, x int) int {
	return sort.Search(len(a), func(i int) bool { return a[i] > x })
}

func main() {
	a := []int{10, 20, 20, 20, 30, 40}
	if lowerBound(a, 20) != 1 || upperBound(a, 20) != 4 || lowerBound(a, 99) != 6 {
		panic("bounds")
	}
	// binary search on the answer: smallest v with v*v >= 1e6
	v := sort.Search(1_000_001, func(v int) bool { return v*v >= 1_000_000 })
	if v != 1000 {
		panic("sqrt")
	}
	fmt.Println("all tests passed")
}` },
        { t: "Time-based key-value store with bisect_right, checked against a linear scan and timed (the exact file that was run)", lang: "Python", src: String.raw`import bisect
import random
import time
from collections import defaultdict
from typing import Dict, List


class TimeMap:
    """Versioned key-value store. set(key, value, t); get(key, t) returns the value with the
    largest timestamp <= t, or "" if none. Timestamps per key arrive increasing (LeetCode 981),
    so each key's list stays sorted by plain append; get is one binary search."""

    def __init__(self):
        self.times: Dict[str, List[int]] = defaultdict(list)
        self.vals: Dict[str, List[str]] = defaultdict(list)

    def set(self, key: str, value: str, t: int) -> None:
        self.times[key].append(t)
        self.vals[key].append(value)

    def get(self, key: str, t: int) -> str:
        ts = self.times.get(key, [])
        i = bisect.bisect_right(ts, t)       # first index with time > t
        return self.vals[key][i - 1] if i else ""


class TimeMapBrute:
    """Linear scan over every version: O(versions) per get."""

    def __init__(self):
        self.rows = []

    def set(self, key, value, t):
        self.rows.append((key, t, value))

    def get(self, key, t):
        best, ans = None, ""
        for k, tt, v in self.rows:
            if k == key and tt <= t and (best is None or tt >= best):
                best, ans = tt, v
        return ans


if __name__ == "__main__":
    tm = TimeMap()
    for t, v in ((900, "45"), (1300, "55"), (1700, "70")):
        tm.set("north-stand", v, t)
    print("times:", tm.times["north-stand"], "vals:", tm.vals["north-stand"])
    for q in (850, 900, 1200, 1300, 2359):
        i = bisect.bisect_right(tm.times["north-stand"], q)
        print(f"get(north-stand, {q}): bisect_right -> {i}, answer {tm.get('north-stand', q)!r}")
    assert tm.get("north-stand", 850) == ""
    assert tm.get("south-stand", 1000) == ""

    rng = random.Random(3)
    trials = 2000
    for _ in range(trials):
        a, b = TimeMap(), TimeMapBrute()
        clock = {"x": 0, "y": 0}
        for _ in range(rng.randint(1, 30)):
            key = rng.choice("xy")
            if rng.random() < 0.5:
                clock[key] += rng.randint(1, 5)
                v = str(rng.randint(0, 99))
                a.set(key, v, clock[key]); b.set(key, v, clock[key])
            else:
                q = rng.randint(0, 60)
                assert a.get(key, q) == b.get(key, q)
    print(trials, "random set/get sequences: bisect version == linear scan")

    for n in (1_000, 10_000, 100_000):
        a, b = TimeMap(), TimeMapBrute()
        for t in range(n):
            a.set("price", str(t), 2 * t); b.set("price", str(t), 2 * t)
        qs = [rng.randint(0, 2 * n) for _ in range(1000)]
        t0 = time.perf_counter(); r1 = [a.get("price", q) for q in qs]; t1 = time.perf_counter() - t0
        t0 = time.perf_counter(); r2 = [b.get("price", q) for q in qs]; t2 = time.perf_counter() - t0
        assert r1 == r2
        print(f"{n:,} versions, 1,000 gets: bisect {t1*1e3:.2f} ms, linear scan {t2*1e3:.0f} ms, x{t2/t1:,.0f}")` },
        { t: "Search a 2D Matrix (flattened index) and the sorted-rows-and-columns staircase, checked on 2,000 random matrices (real output at the end)", lang: "Python", src: String.raw`import bisect
import random
import time


def search_matrix(m, target):
    """LeetCode 74: rows sorted, each row starts above the previous row's end.
    Treat the matrix as one sorted list of R*C items; index k is cell (k // C, k % C)."""
    if not m or not m[0]:
        return False
    R, C = len(m), len(m[0])
    lo, hi = 0, R * C                     # answer in [lo, hi), lesson template
    while lo < hi:
        mid = (lo + hi) // 2
        if m[mid // C][mid % C] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo < R * C and m[lo // C][lo % C] == target


def search_staircase(m, target):
    """LeetCode 240: rows sorted and columns sorted, but rows may overlap.
    Start top-right: too big -> move left, too small -> move down. O(R + C)."""
    if not m or not m[0]:
        return False
    r, c = 0, len(m[0]) - 1
    while r < len(m) and c >= 0:
        v = m[r][c]
        if v == target:
            return True
        if v > target:
            c -= 1
        else:
            r += 1
    return False


if __name__ == "__main__":
    m = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]]
    R, C = 3, 4
    lo, hi, target = 0, R * C, 16
    print("search 16 in a 3x4 matrix, as one list of 12:")
    while lo < hi:
        mid = (lo + hi) // 2
        v = m[mid // C][mid % C]
        print(f"  lo={lo} hi={hi} mid={mid} -> cell ({mid // C},{mid % C}) = {v}")
        if v < target: lo = mid + 1
        else: hi = mid
    print("  found at index", lo, "= cell", (lo // C, lo % C))
    print("search_matrix(m, 13):", search_matrix(m, 13))

    s = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]]
    r, c, path = 0, 3, []
    while r < 4 and c >= 0 and s[r][c] != 9:
        path.append(s[r][c])
        if s[r][c] > 9: c -= 1
        else: r += 1
    print("staircase walk for 9 visits", path, "then finds", s[r][c])

    rng = random.Random(3)
    for _ in range(2000):
        R, C = rng.randint(0, 6), rng.randint(1, 6)
        flat = sorted(rng.sample(range(100), R * C))
        mm = [flat[i * C:(i + 1) * C] for i in range(R)]
        for t in range(-1, 101, 7):
            assert search_matrix(mm, t) == (t in flat)
        if R:
            g = [[rng.randint(0, 3) for _ in range(C)] for _ in range(R)]
            for i in range(R):                  # make rows and columns sorted by prefix-maxing
                for j in range(C):
                    g[i][j] += max(g[i - 1][j] if i else 0, g[i][j - 1] if j else 0)
            vals = {v for row in g for v in row}
            for t in range(0, max(vals) + 2):
                assert search_staircase(g, t) == (t in vals)
    print("2000 random matrices: both searches agree with 'target in all values'")

    R = C = 1000
    flat = list(range(0, 2 * R * C, 2))
    mm = [flat[i * C:(i + 1) * C] for i in range(R)]
    qs = [rng.randrange(2 * R * C) for _ in range(10_000)]
    t0 = time.perf_counter(); a = [any(q in row for row in mm) for q in qs[:100]]; t1 = time.perf_counter()
    b = [search_matrix(mm, q) for q in qs]; t2 = time.perf_counter()
    assert a == b[:100]
    print(f"1000x1000 matrix: scan every cell {1000*(t1-t0)/100:.2f} ms per query | flattened binary search {1000*(t2-t1)/10000*1000:.1f} µs per query")` }
      ],
      quiz: [
        { q: "You use <code>while lo &lt;= hi</code> with <code>hi = mid</code>. What can happen?", o: ["Nothing; it works", "An infinite loop: when lo == hi and the condition keeps hi = mid, the range never shrinks", "It returns the last match instead of the first", "An IndexError always"], a: 1, why: "Our run got stuck at lo = hi = 1 forever. With half-open ranges use while lo &lt; hi; each step either moves lo past mid or moves hi down to mid &lt; old hi." },
        { q: "What makes \"smallest capacity that uploads all clips in D days\" solvable by binary search?", o: ["The clips are sorted", "Feasibility is monotonic: if capacity c works, every capacity above c works too", "The answer is an integer", "D is small"], a: 1, why: "Binary search needs a yes/no question that flips once. The clips here are not sorted at all; the answer space is." },
        { q: "How do you count how many times 8 appears in a sorted list in O(log n)?", o: ["list.count(8)", "upper_bound(8) − lower_bound(8)", "Binary search for 8, then scan left and right", "lower_bound(9) − 1"], a: 1, why: "The two bounds are the first index ≥ 8 and the first index &gt; 8, so their difference is the number of 8s: 4 − 1 = 3 in our run. Scanning left and right is O(n) when there are many duplicates." },
        { q: "In the time-based store, prices were set at 900, 1300 and 1700. Why does get(t) use <code>bisect_right(times, t) − 1</code> rather than <code>bisect_left</code>?", o: ["bisect_left is slower", "A get at exactly 1300 must return the version set at 1300; bisect_right returns the index after any equal time, so index − 1 is that version", "bisect_right handles missing keys", "They give the same answer"], a: 1, why: "bisect_left(times, 1300) = 1, so index − 1 would return the 900 version: off by one exactly on the boundary. 'Latest at or before t' means the last time ≤ t, which is bisect_right − 1." },
        { q: "A 3 × 4 matrix is searched as one sorted list of 12. Which cell is index 7?", o: ["(2, 1)", "(1, 3)", "(1, 2)", "(3, 1)"], a: 1, why: "Row = 7 // 4 = 1, column = 7 % 4 = 3. Divide by the number of columns, not rows." },
        { q: "Rows and columns are each sorted, but row 2 starts below the end of row 1 (LeetCode 240). Why can you not flatten it?", o: ["It is too big", "Read row by row it is not one sorted list, so binary search over the flat index is wrong", "Flattening needs extra memory", "You can; it works the same"], a: 1, why: "Flattening only works when each row starts above the previous row's last value. Otherwise use the staircase walk from the top-right corner, O(R + C)." }
      ]
    },
    {
      t: "Stacks, monotonic stacks and monotonic queues",
      zero: `<p>Binary search needs sorted data. Many problems ask instead about the <i>nearest</i> bigger or smaller element in data that is not sorted: "the next warmer day", "the previous higher price". A stack answers all of these in one pass.</p>
<p><b>The problem.</b> A ticket's resale price over 7 days: <code>[100, 80, 60, 70, 60, 75, 85]</code>. For each day, its <b>span</b> is the number of consecutive days up to and including today on which the price was at most today's price. Day 5 (price 75) looks back over 60, 70 and 60 before hitting 80, so its span is 4.</p>
<p>A <b>stack</b> is a list where you only add to and remove from the top (last in, first out). We keep pairs (price, span) on it, and before pushing today we <b>pop</b> every day whose price is at most today's, adding up their spans. The real run:</p>
<div class="tbl"><table><thead><tr><th>day</th><th>price</th><th>popped (price, span)</th><th>stack after, bottom → top</th><th>span</th></tr></thead><tbody><tr><td>0</td><td>100</td><td>nothing</td><td>(100, 1)</td><td><b>1</b></td></tr><tr><td>1</td><td>80</td><td>nothing</td><td>(100, 1) (80, 1)</td><td><b>1</b></td></tr><tr><td>2</td><td>60</td><td>nothing</td><td>(100, 1) (80, 1) (60, 1)</td><td><b>1</b></td></tr><tr><td>3</td><td>70</td><td>(60, 1)</td><td>(100, 1) (80, 1) (70, 2)</td><td><b>2</b></td></tr><tr><td>4</td><td>60</td><td>nothing</td><td>(100, 1) (80, 1) (70, 2) (60, 1)</td><td><b>1</b></td></tr><tr><td>5</td><td>75</td><td>(60, 1), (70, 2)</td><td>(100, 1) (80, 1) (75, 4)</td><td><b>4</b></td></tr><tr><td>6</td><td>85</td><td>(75, 4), (80, 1)</td><td>(100, 1) (85, 6)</td><td><b>6</b></td></tr></tbody></table></div>
<p>Spans: <b>[1, 1, 1, 2, 1, 4, 6]</b>. A popped day is never needed again, because today is at least as high and more recent, and its span is already counted inside today's. That is why the stack always holds prices that strictly <i>decrease</i> from bottom to top; it is called a <b>monotonic stack</b>.</p>
<div class="callout key"><b>The idea in one line:</b> keep only the candidates that could still be an answer, in sorted order on a stack; each new element pops the ones it beats. Every element is pushed once and popped at most once, so the whole pass is O(n).</div>`,
      fig: { svg: `<svg viewBox="0 0 720 440" role="img" aria-label="Stack contents after each day of the stock span run on prices 100 80 60 70 60 75 85"><g data-s="1"><text class="t-s" x="60" y="26" text-anchor="middle">day 0</text><rect class="n" x="24" y="34" width="72" height="32" rx="6"/><text class="t-l" x="60.0" y="56.0" text-anchor="middle">100</text><text class="t-s" x="160" y="26" text-anchor="middle">day 1</text><rect class="n" x="124" y="34" width="72" height="32" rx="6"/><text class="t-l" x="160.0" y="56.0" text-anchor="middle">80</text><text class="t-s" x="260" y="26" text-anchor="middle">day 2</text><rect class="n" x="224" y="34" width="72" height="32" rx="6"/><text class="t-l" x="260.0" y="56.0" text-anchor="middle">60</text><text class="t-s" x="360" y="26" text-anchor="middle">day 3</text><rect class="n" x="324" y="34" width="72" height="32" rx="6"/><text class="t-l" x="360.0" y="56.0" text-anchor="middle">70</text><text class="t-s" x="460" y="26" text-anchor="middle">day 4</text><rect class="n" x="424" y="34" width="72" height="32" rx="6"/><text class="t-l" x="460.0" y="56.0" text-anchor="middle">60</text><text class="t-s" x="560" y="26" text-anchor="middle">day 5</text><rect class="n" x="524" y="34" width="72" height="32" rx="6"/><text class="t-l" x="560.0" y="56.0" text-anchor="middle">75</text><text class="t-s" x="660" y="26" text-anchor="middle">day 6</text><rect class="n" x="624" y="34" width="72" height="32" rx="6"/><text class="t-l" x="660.0" y="56.0" text-anchor="middle">85</text><text class="t-s" x="14" y="150">stack after each day (price, span), bottom → top</text></g><g data-s="2"><path class="ln" d="M16 300 L104 300"/><rect class="n-ok" x="20" y="268" width="80" height="30" rx="6"/><text class="t-b" x="60" y="288" text-anchor="middle">100 · 1</text><text class="t-l" x="60" y="324" text-anchor="middle">span 1</text></g><g data-s="3"><path class="ln" d="M116 300 L204 300"/><rect class="n" x="120" y="268" width="80" height="30" rx="6"/><text class="t-b" x="160" y="288" text-anchor="middle">100 · 1</text><rect class="n-ok" x="120" y="234" width="80" height="30" rx="6"/><text class="t-b" x="160" y="254" text-anchor="middle">80 · 1</text><text class="t-l" x="160" y="324" text-anchor="middle">span 1</text></g><g data-s="4"><path class="ln" d="M216 300 L304 300"/><rect class="n" x="220" y="268" width="80" height="30" rx="6"/><text class="t-b" x="260" y="288" text-anchor="middle">100 · 1</text><rect class="n" x="220" y="234" width="80" height="30" rx="6"/><text class="t-b" x="260" y="254" text-anchor="middle">80 · 1</text><rect class="n-ok" x="220" y="200" width="80" height="30" rx="6"/><text class="t-b" x="260" y="220" text-anchor="middle">60 · 1</text><text class="t-l" x="260" y="324" text-anchor="middle">span 1</text></g><g data-s="5"><path class="ln" d="M316 300 L404 300"/><rect class="n" x="320" y="268" width="80" height="30" rx="6"/><text class="t-b" x="360" y="288" text-anchor="middle">100 · 1</text><rect class="n" x="320" y="234" width="80" height="30" rx="6"/><text class="t-b" x="360" y="254" text-anchor="middle">80 · 1</text><rect class="n-ok" x="320" y="200" width="80" height="30" rx="6"/><text class="t-b" x="360" y="220" text-anchor="middle">70 · 2</text><text class="t-l" x="360" y="324" text-anchor="middle">span 2</text><text class="t-s" x="360" y="344" text-anchor="middle">popped (60, 1)</text></g><g data-s="6"><path class="ln" d="M416 300 L504 300"/><rect class="n" x="420" y="268" width="80" height="30" rx="6"/><text class="t-b" x="460" y="288" text-anchor="middle">100 · 1</text><rect class="n" x="420" y="234" width="80" height="30" rx="6"/><text class="t-b" x="460" y="254" text-anchor="middle">80 · 1</text><rect class="n" x="420" y="200" width="80" height="30" rx="6"/><text class="t-b" x="460" y="220" text-anchor="middle">70 · 2</text><rect class="n-ok" x="420" y="166" width="80" height="30" rx="6"/><text class="t-b" x="460" y="186" text-anchor="middle">60 · 1</text><text class="t-l" x="460" y="324" text-anchor="middle">span 1</text></g><g data-s="7"><path class="ln" d="M516 300 L604 300"/><rect class="n" x="520" y="268" width="80" height="30" rx="6"/><text class="t-b" x="560" y="288" text-anchor="middle">100 · 1</text><rect class="n" x="520" y="234" width="80" height="30" rx="6"/><text class="t-b" x="560" y="254" text-anchor="middle">80 · 1</text><rect class="n-ok" x="520" y="200" width="80" height="30" rx="6"/><text class="t-b" x="560" y="220" text-anchor="middle">75 · 4</text><text class="t-l" x="560" y="324" text-anchor="middle">span 4</text><text class="t-s" x="560" y="344" text-anchor="middle">popped (60, 1)</text><text class="t-s" x="560" y="360" text-anchor="middle">popped (70, 2)</text></g><g data-s="8"><path class="ln" d="M616 300 L704 300"/><rect class="n" x="620" y="268" width="80" height="30" rx="6"/><text class="t-b" x="660" y="288" text-anchor="middle">100 · 1</text><rect class="n-ok" x="620" y="234" width="80" height="30" rx="6"/><text class="t-b" x="660" y="254" text-anchor="middle">85 · 6</text><text class="t-l" x="660" y="324" text-anchor="middle">span 6</text><text class="t-s" x="660" y="344" text-anchor="middle">popped (75, 4)</text><text class="t-s" x="660" y="360" text-anchor="middle">popped (80, 1)</text></g><g data-s="9"><rect class="n-ok" x="14" y="388" width="692" height="40" rx="10"/><text class="t-b" x="360" y="413" text-anchor="middle">spans [1, 1, 1, 2, 1, 4, 6]   ·   7 days, only 5 pops in total</text></g></svg>`, steps: ["A ticket's resale price over 7 days. For each day we want its span: how many consecutive days up to today had a price at most today's. Below each day we draw the stack after that day, holding (price, span) pairs; green is the top.", "Day 0, price 100: the stack is empty, nothing to pop. Push (100, 1). Span 1.", "Day 1, price 80: the top, 100, is higher, so pop nothing. Push (80, 1). Span 1.", "Day 2, price 60: 80 is higher, pop nothing. Push (60, 1). The stack decreases from bottom to top.", "Day 3, price 70: pop (60, 1) because 60 ≤ 70, and add its span: 1 + 1 = 2. Push (70, 2).", "Day 4, price 60: 70 is higher, pop nothing. Push (60, 1). Span 1.", "Day 5, price 75: pop (60, 1) and (70, 2), so the span is 1 + 1 + 2 = 4. 80 stops it. Push (75, 4).", "Day 6, price 85: pop (75, 4) and (80, 1): span 1 + 4 + 1 = 6. 100 stops it. Push (85, 6).", "The spans are [1, 1, 1, 2, 1, 4, 6]. Each day is pushed once and popped at most once (5 pops for 7 days), so the pass is O(n)."], cap: "Stack contents (price · span, bottom to top) after each day of the real run; each new price pops the days it beats and adds up their spans." },
      how: `<h4>A plain stack first</h4>
<p>In Python a list is a stack: <code>append</code> pushes and <code>pop()</code> removes the top, both O(1). The simplest stack problem is Valid Parentheses (Q14): push every opening bracket; on a closing bracket, the top must be its matching opener. The stack remembers "what is still open", in the order it must be closed.</p>
<h4>Stack designs: Min Stack and a queue from two stacks</h4>
<p><b>Min Stack</b> (Grind 75, LeetCode 155): a stack that also returns its minimum in O(1). Scanning for the minimum is O(n), and one variable for "the minimum" breaks when that element is popped. The fix is to <b>store extra state per element</b>: push the pair (value, minimum of the stack up to and including this value). Real run:</p>
<div class="tbl"><table><thead><tr><th>operation</th><th>stack after, (value, min so far), bottom → top</th><th>get_min</th></tr></thead><tbody><tr><td>push 5</td><td>(5, 5)</td><td>5</td></tr><tr><td>push 3</td><td>(5, 5) (3, 3)</td><td>3</td></tr><tr><td>push 7</td><td>(5, 5) (3, 3) (7, 3)</td><td>3</td></tr><tr><td>push 3</td><td>(5, 5) (3, 3) (7, 3) (3, 3)</td><td>3</td></tr><tr><td>push 1</td><td>… (3, 3) (1, 1)</td><td>1</td></tr><tr><td>pop → 1</td><td>(5, 5) (3, 3) (7, 3) (3, 3)</td><td>3</td></tr><tr><td>pop → 3</td><td>(5, 5) (3, 3) (7, 3)</td><td>3</td></tr><tr><td>pop → 7</td><td>(5, 5) (3, 3)</td><td>3</td></tr></tbody></table></div>
<p>After popping, the minimum is simply read from the new top: each entry remembers the answer for the stack as it was then. The duplicate 3 is why a "second stack of minimums" variant must push on ≤, not &lt; (question 24).</p>
<p><b>A queue from two stacks.</b> Push onto an <code>inbox</code> stack. To pop, take from an <code>outbox</code> stack; only when the outbox is empty, move everything from the inbox to it, which reverses the order so the oldest item is on top. One pop can move many items, but each item is moved at most once in its life, so pops are <b>amortised O(1)</b>. Real counts from random operation sequences:</p>
<div class="worked"><code>10,000 random ops (4,985 pops): 4,992 element moves in total, 0.50 per op; the most moved by a single pop: 142</code><br><code>1,000,000 random ops (499,278 pops): 500,604 element moves in total, 0.50 per op; the most moved by a single pop: 1,734</code><br><code>100,000 pushes, then pop #1 moved 100,000 elements in 2.87 ms; pop #2 took 0.3 us</code></div>
<p>The last line is the catch: the average is constant, but a single pop can take O(n). Say so if the interviewer asks about latency guarantees. In Python you would just use <code>collections.deque</code>; the question tests whether you understand amortised cost.</p>
<h4>The monotonic stack, step by step</h4>
<ol>
<li>For each new element x, while the top of the stack is "beaten" by x (here: price ≤ x), pop it and use it (here: add its span).</li>
<li>Whatever is left on top, if anything, is the nearest earlier element that x does not beat. That is often the answer itself ("previous greater").</li>
<li>Push x.</li>
</ol>
<p>In the run, the 7 days caused only 5 pops in total. The <code>while</code> inside the <code>for</code> looks quadratic, but each element is popped at most once overall, so the total is at most n pushes plus n pops. This is <b>amortised O(1)</b> per element.</p>
<p>Variants: pop while the top is <i>smaller</i> to answer "next greater" (the popped element has just found its next greater: x). Daily Temperatures (Q15) is next greater with distances. Largest Rectangle in Histogram (Q16) uses an increasing stack.</p>
<h4>The monotonic deque: maximum of every window</h4>
<p>A <b>deque</b> (double-ended queue, <code>collections.deque</code>) can add and remove at both ends in O(1). For "maximum of every window of size 3" over <code>[3, 1, 4, 1, 5, 9, 2, 6]</code>, keep values in decreasing order: pop from the back anything ≤ the new value (it can never be a maximum again), and drop the front when it slides out of the window. The front is always the window maximum. Real run:</p>
<div class="tbl"><table><thead><tr><th>i</th><th>a[i]</th><th>deque work</th><th>deque values, front → back</th><th>window</th><th>max = front</th></tr></thead><tbody><tr><td>0</td><td>3</td><td>just push</td><td>[3]</td><td>[3]</td><td>window not full</td></tr><tr><td>1</td><td>1</td><td>just push</td><td>[3, 1]</td><td>[3, 1]</td><td>window not full</td></tr><tr><td>2</td><td>4</td><td>pop back 1, 3 (≤ 4)</td><td>[4]</td><td>[3, 1, 4]</td><td><b>4</b></td></tr><tr><td>3</td><td>1</td><td>just push</td><td>[4, 1]</td><td>[1, 4, 1]</td><td><b>4</b></td></tr><tr><td>4</td><td>5</td><td>pop back 1, 4 (≤ 5)</td><td>[5]</td><td>[4, 1, 5]</td><td><b>5</b></td></tr><tr><td>5</td><td>9</td><td>pop back 5 (≤ 9)</td><td>[9]</td><td>[1, 5, 9]</td><td><b>9</b></td></tr><tr><td>6</td><td>2</td><td>just push</td><td>[9, 2]</td><td>[5, 9, 2]</td><td><b>9</b></td></tr><tr><td>7</td><td>6</td><td>pop back 2 (≤ 6)</td><td>[9, 6]</td><td>[9, 2, 6]</td><td><b>9</b></td></tr></tbody></table></div>
<p>Window maxima: <code>[4, 4, 5, 9, 9, 9]</code>, O(n) in total instead of O(n·k). This is Sliding Window Maximum (Q19).</p>
<h4>When to recognise it</h4>
<p><i>Next / previous greater or smaller</i>, <i>span</i>, <i>days until</i>, <i>largest rectangle</i>, <i>visible</i> (who can see over whom), and window min/max. Also anything with nesting: brackets, tags, undo.</p>
<div class="worked"><b>Real run of the code below:</b><br><code>5 examples and 3000 random arrays: stack/deque == brute force</code></div>`,
      deep: `<h4>The measured gap, and why input shape matters</h4>
<p>The brute force walks back from each day while prices are ≤ today's. On prices that keep rising (the worst case), day i walks back i days:</p>
<div class="tbl"><table><thead><tr><th>n</th><th>walk back, O(n²) worst case</th><th>monotonic stack, O(n)</th><th>brute ÷ fast</th></tr></thead><tbody><tr><td><b>1,000</b></td><td>17.2 ms</td><td>0.145 ms</td><td>×119</td></tr><tr><td><b>10,000</b></td><td>2.41 s</td><td>0.938 ms</td><td>×2,564</td></tr><tr><td><b>100,000</b></td><td>303 s (5.1 min)</td><td>13.3 ms</td><td>×22,771</td></tr></tbody></table></div>
<p>On random prices the brute force usually hits a higher price after a few steps, so it is much faster:</p>
<div class="tbl"><table><thead><tr><th>n</th><th>walk back (random prices)</th><th>monotonic stack</th><th>brute ÷ fast</th></tr></thead><tbody><tr><td><b>1,000</b></td><td>0.442 ms</td><td>0.145 ms</td><td>×3.1</td></tr><tr><td><b>10,000</b></td><td>6.87 ms</td><td>1.41 ms</td><td>×4.9</td></tr><tr><td><b>100,000</b></td><td>316.7 ms</td><td>14.8 ms</td><td>×21</td></tr></tbody></table></div>
<p>At n = 100,000 the same brute force took 303 s (5.1 min) on rising prices and 316.7 ms on random ones. Interview limits are set by the worst case, and test suites include sorted inputs for exactly this reason. Saying "random data hides this; sorted input is the bad case" shows you understand the analysis.</p>
<h4>Strict or not: duplicates decide</h4>
<p>Span uses "≤" when popping, so equal prices are absorbed (a day with the same price counts towards the span). Daily Temperatures pops only on strictly warmer days, because an equal temperature is not "warmer". Swapping &lt; and ≤ is the most common monotonic-stack bug, and the test with all-equal values catches it.</p>
<h4>Store indices, not values</h4>
<p>Push indices when you need distances (Q15) or widths (Q16); you can always read the value as <code>a[i]</code>. For the deque, indices are required to know when the front has left the window.</p>
<h4>Do not use a list as a queue</h4>
<p><code>list.pop(0)</code> shifts every remaining element: O(n). Use <code>collections.deque.popleft()</code>, which is O(1).</p>
<h4>Evaluating expressions with a stack</h4>
<p>Calculators, formula fields and query filters all have to turn text like <code>3+2*2-8/3</code> into a number, respecting that <code>*</code> and <code>/</code> bind tighter than <code>+</code> and <code>-</code>. A stack does it in one pass.</p>
<p><b>Reverse Polish notation</b> (RPN, LeetCode 150) writes the operator after its operands: <code>2 1 + 3 *</code> means (2 + 1) × 3. Push numbers; an operator pops two, applies, and pushes the result. Real trace:</p>
<div class="worked"><code>  2  stack = [2]</code><br><code>  1  stack = [2, 1]</code><br><code>  +  stack = [3]</code><br><code>  3  stack = [3, 3]</code><br><code>  *  stack = [9]</code></div>
<p>The second value popped is the <i>left</i> operand: for <code>-</code> and <code>/</code>, getting the order wrong is the usual bug.</p>
<p><b>Basic Calculator II</b> (LeetCode 227, infix with <code>+ - * /</code>, no brackets): remember the operator that came <i>before</i> the current number. When the number ends, <code>+</code> pushes it, <code>-</code> pushes its negative, and <code>*</code> or <code>/</code> combines it with the top of the stack straight away. The answer is the sum of the stack. Real trace for <code>3+2*2-8/3</code>:</p>
<div class="worked"><code>term 3 with pending op '+' -> stack [3]</code><br><code>term 2 with pending op '+' -> stack [3, 2]</code><br><code>term 2 with pending op '*' -> stack [3, 4]</code><br><code>term 8 with pending op '-' -> stack [3, 4, -8]</code><br><code>term 3 with pending op '/' -> stack [3, 4, -2]</code><br><code>answer = sum(stack) = 5</code></div>
<p>Division truncates toward zero, as the problem demands (−8 / 3 → −2). Python's <code>//</code> rounds down instead (<code>-8 // 3</code> is −3), so the code uses its own <code>trunc_div</code>.</p>
<p><b>Parentheses</b> (Basic Calculator I and III) add one idea: on <code>(</code>, call the same function recursively; it returns the value of the bracket and the position after <code>)</code>. Each level of brackets gets its own stack. The code checks this <code>calculate</code> against Python's own parser (<code>ast</code>, with truncating division) on 2,000 random expressions with brackets and spaces: all equal. <b>Decode String</b> (<code>3[a2[c]]</code> → <code>accaccacc</code>) is the same shape: on <code>[</code> push (text so far, repeat count), on <code>]</code> pop and expand; checked against repeated regex expansion on 2,000 random inputs.</p>
<p><b>When to use it:</b> interview calculators and small formula languages. <b>When not:</b> never call <code>eval()</code> on user input in real code (it runs arbitrary Python); for anything bigger than four operators and brackets, use a parser library or a proper grammar. Question 25 is Basic Calculator in interview form.</p>`,
      prod: `<ul>
<li><b>Parsers and validators</b> (brackets in config files, nested JSON, HTML tags) are stacks. So are undo/redo histories and the call stack itself (recursion, Core 2 lesson 2).</li>
<li><b>Monitoring:</b> "max latency over the last 5 minutes", updated every second, is a monotonic deque over timestamps; it avoids re-scanning the window on every tick.</li>
<li><b>Finance and sports data:</b> spans and "days since last higher value" are standard derived features in price and performance series.</li>
</ul>
<div class="callout warn"><b>Pitfall:</b> benchmarking on random data only. Our brute force looked fine on random prices and took minutes on rising ones.</div>
<div class="say"><b>Say it in an interview:</b> "I keep a stack of days whose prices strictly decrease. For each new price I pop every day it beats and add their spans to its own, because those days can never be the blocker for a later day. Each day is pushed once and popped at most once, so it's O(n) amortised, O(n) memory in the worst case."</div>
<p><b>Next:</b> stacks process items in arrival order. Interval problems, such as bookings and meetings, usually start by putting things in a better order: sorting.</p>`,
      code: [
        { t: "Span, next greater and window max, with brute force and stress test (the exact file that was run)", lang: "Python", src: String.raw`import random
from collections import deque
from typing import List


def span_brute(prices: List[int]) -> List[int]:
    """Walk back from each day while the price is <= today's: O(n^2) when prices keep rising."""
    out = []
    for i, p in enumerate(prices):
        j = i
        while j > 0 and prices[j - 1] <= p:
            j -= 1
        out.append(i - j + 1)
    return out


def span(prices: List[int]) -> List[int]:
    """Monotonic stack of (price, span), prices strictly decreasing from bottom to top.
    A day that is beaten is popped and its span absorbed, so it is never looked at again: O(n)."""
    stack, out = [], []
    for p in prices:
        s = 1
        while stack and stack[-1][0] <= p:
            s += stack.pop()[1]
        stack.append((p, s))
        out.append(s)
    return out


def next_greater(a: List[int]) -> List[int]:
    """For each i, the next value to the right that is strictly greater, else -1.
    Stack holds indices still waiting for their answer (their values are decreasing)."""
    out = [-1] * len(a)
    stack = []
    for i, x in enumerate(a):
        while stack and a[stack[-1]] < x:
            out[stack.pop()] = x
        stack.append(i)
    return out


def window_max(a: List[int], k: int) -> List[int]:
    """Monotonic deque of indices, values decreasing front to back; the front is the window max."""
    dq, out = deque(), []
    for i, x in enumerate(a):
        while dq and a[dq[-1]] <= x:     # smaller values behind x can never be a max again
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:               # front has slid out of the window
            dq.popleft()
        if i >= k - 1:
            out.append(a[dq[0]])
    return out


if __name__ == "__main__":
    assert span([100, 80, 60, 70, 60, 75, 85]) == [1, 1, 1, 2, 1, 4, 6]
    assert span([]) == []
    assert next_greater([2, 1, 2, 4, 3]) == [4, 2, 4, -1, -1]
    assert window_max([3, 1, 4, 1, 5, 9, 2, 6], 3) == [4, 4, 5, 9, 9, 9]
    assert window_max([7], 1) == [7]
    rng = random.Random(7)
    trials = 3000
    for _ in range(trials):
        a = [rng.randint(0, 9) for _ in range(rng.randint(0, 12))]
        assert span(a) == span_brute(a)
        assert next_greater(a) == [next((y for y in a[i + 1:] if y > a[i]), -1) for i in range(len(a))]
        if a:
            k = rng.randint(1, len(a))
            assert window_max(a, k) == [max(a[i:i + k]) for i in range(len(a) - k + 1)]
    print("5 examples and", trials, "random arrays: stack/deque == brute force")` },
        { t: "Go: a slice as a stack (ran: all tests passed)", lang: "Go", src: String.raw`package main

import (
	"fmt"
	"slices"
)

// nextGreater uses a slice as a stack: append to push, a[:len(a)-1] to pop.
func nextGreater(a []int) []int {
	out := make([]int, len(a))
	for i := range out {
		out[i] = -1
	}
	stack := []int{} // indices, values decreasing
	for i, x := range a {
		for len(stack) > 0 && a[stack[len(stack)-1]] < x {
			top := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			out[top] = x
		}
		stack = append(stack, i)
	}
	return out
}

func main() {
	got := nextGreater([]int{2, 1, 2, 4, 3})
	if !slices.Equal(got, []int{4, 2, 4, -1, -1}) {
		panic(fmt.Sprint(got))
	}
	fmt.Println("all tests passed")
}` },
        { t: "Min Stack and a queue from two stacks, with move counting and random checks (the exact file that was run)", lang: "Python", src: String.raw`import random
import time
from typing import List, Tuple


class MinStack:
    """Each entry stores (value, minimum of the stack up to and including this entry).
    push, pop, top and get_min are all O(1) worst case."""

    def __init__(self):
        self.s: List[Tuple[int, int]] = []

    def push(self, x: int) -> None:
        m = x if not self.s else min(x, self.s[-1][1])
        self.s.append((x, m))

    def pop(self) -> int:
        return self.s.pop()[0]

    def top(self) -> int:
        return self.s[-1][0]

    def get_min(self) -> int:
        return self.s[-1][1]


class QueueTwoStacks:
    """Queue from two stacks. push onto inbox; pop from outbox, refilling it from the
    inbox only when it is empty. Each element is moved inbox -> outbox at most once,
    so pop is amortised O(1) even though one pop can move many elements."""

    def __init__(self):
        self.inbox: List[int] = []
        self.outbox: List[int] = []
        self.moves = 0
        self.worst = 0

    def push(self, x: int) -> None:
        self.inbox.append(x)

    def pop(self) -> int:
        if not self.outbox:
            moved = len(self.inbox)
            while self.inbox:
                self.outbox.append(self.inbox.pop())
            self.moves += moved
            self.worst = max(self.worst, moved)
        return self.outbox.pop()

    def __len__(self):
        return len(self.inbox) + len(self.outbox)


if __name__ == "__main__":
    ms = MinStack()
    print("MinStack trace (stack shown as (value, min so far), bottom -> top):")
    for op, x in (("push", 5), ("push", 3), ("push", 7), ("push", 3), ("push", 1),
                  ("pop", None), ("pop", None), ("pop", None)):
        if op == "push":
            ms.push(x)
            print(f"push {x}: {ms.s}  get_min = {ms.get_min()}")
        else:
            v = ms.pop()
            print(f"pop -> {v}: {ms.s}  get_min = {ms.get_min()}")

    rng = random.Random(9)
    trials = 2000
    for _ in range(trials):
        ms, ref = MinStack(), []
        q, qref = QueueTwoStacks(), []
        for _ in range(rng.randint(1, 40)):
            if rng.random() < 0.6 or not ref:
                x = rng.randint(-5, 5)
                ms.push(x); ref.append(x)
                q.push(x); qref.append(x)
            else:
                assert ms.pop() == ref.pop()
                assert q.pop() == qref.pop(0)
            if ref:
                assert ms.get_min() == min(ref) and ms.top() == ref[-1]
            assert len(q) == len(qref)
    print(trials, "random operation sequences: MinStack == min(list), two-stack queue == list.pop(0)")

    for ops in (10_000, 1_000_000):
        q = QueueTwoStacks()
        pops = 0
        for i in range(ops):
            if rng.random() < 0.5 or not len(q):
                q.push(i)
            else:
                q.pop(); pops += 1
        print(f"{ops:,} random ops ({pops:,} pops): {q.moves:,} element moves in total, "
              f"{q.moves/ops:.2f} per op; the most moved by a single pop: {q.worst:,}")
    # worst single pop: push n then pop once
    q = QueueTwoStacks()
    for i in range(100_000):
        q.push(i)
    t = time.perf_counter(); q.pop(); t1 = time.perf_counter() - t
    t = time.perf_counter(); q.pop(); t2 = time.perf_counter() - t
    print(f"100,000 pushes, then pop #1 moved {q.moves:,} elements in {t1*1e3:.2f} ms; pop #2 took {t2*1e6:.1f} us")` },
        { t: "RPN, Basic Calculator I-III and Decode String, checked against Python's ast parser and regex expansion (the exact file that was run)", lang: "Python", src: String.raw`import ast
import random
import re
from typing import List


def trunc_div(a: int, b: int) -> int:
    """Integer division that truncates toward zero (LeetCode's rule), unlike Python's //."""
    q = abs(a) // abs(b)
    return q if (a >= 0) == (b >= 0) else -q


def eval_rpn(tokens: List[str], trace: bool = False) -> int:
    """Reverse Polish notation: numbers are pushed; an operator pops two, applies, pushes."""
    st: List[int] = []
    for tok in tokens:
        if tok in "+-*/" and len(tok) == 1:
            b, a = st.pop(), st.pop()          # order matters: a is the LEFT operand
            st.append(a + b if tok == "+" else a - b if tok == "-" else
                      a * b if tok == "*" else trunc_div(a, b))
        else:
            st.append(int(tok))
        if trace:
            print(f"{tok:>3}  stack = {st}")
    return st[0]


def calculate(s: str) -> int:
    """Basic Calculator I-III in one function: + - * /, parentheses, spaces, unary minus.
    One stack per parenthesis level. A finished term is pushed with its sign;
    * and / combine with the top of the stack right away (higher precedence);
    at the end, or at ')', the level's value is the sum of its stack."""
    i = 0

    def level() -> int:
        nonlocal i
        st: List[int] = []
        num, op = 0, "+"
        while i < len(s):
            ch = s[i]
            i += 1
            if ch.isdigit():
                num = num * 10 + int(ch)
            elif ch == "(":
                num = level()                  # recurse; i now points after ')'
            if ch in "+-*/)" or i == len(s):
                if op == "+":
                    st.append(num)
                elif op == "-":
                    st.append(-num)
                elif op == "*":
                    st.append(st.pop() * num)
                else:
                    st.append(trunc_div(st.pop(), num))
                num, op = 0, ch
                if ch == ")":
                    break
        return sum(st)

    return level()


def calc_trace(s: str) -> None:
    """Basic Calculator II (no parentheses) with the stack printed after each term."""
    st, num, op = [], 0, "+"
    for k, ch in enumerate(s + "+"):
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch in "+-*/":
            before = op
            if op == "+": st.append(num)
            elif op == "-": st.append(-num)
            elif op == "*": st.append(st.pop() * num)
            else: st.append(trunc_div(st.pop(), num))
            print(f"term {num} with pending op '{before}' -> stack {st}")
            num, op = 0, ch
    print("answer = sum(stack) =", sum(st))


def decode_string(s: str) -> str:
    """'3[a2[c]]' -> 'accaccacc'. On '[' push (text so far, repeat count); on ']' pop and expand."""
    st, cur, k = [], "", 0
    for ch in s:
        if ch.isdigit():
            k = k * 10 + int(ch)
        elif ch == "[":
            st.append((cur, k)); cur, k = "", 0
        elif ch == "]":
            prev, times = st.pop()
            cur = prev + cur * times
        else:
            cur += ch
    return cur


def decode_brute(s: str) -> str:
    """Expand the innermost k[...] repeatedly with a regex."""
    pat = re.compile(r"(\d+)\[([a-z]*)\]")
    while "[" in s:
        s = pat.sub(lambda m: m.group(2) * int(m.group(1)), s)
    return s


def oracle(expr: str) -> int:
    """Reference answer from Python's own parser: walk the AST, truncating division."""
    def ev(n):
        if isinstance(n, ast.Expression): return ev(n.body)
        if isinstance(n, ast.Constant): return n.value
        if isinstance(n, ast.UnaryOp) and isinstance(n.op, ast.USub): return -ev(n.operand)
        a, b = ev(n.left), ev(n.right)
        if isinstance(n.op, ast.Add): return a + b
        if isinstance(n.op, ast.Sub): return a - b
        if isinstance(n.op, ast.Mult): return a * b
        return trunc_div(a, b)
    return ev(ast.parse(expr, mode="eval"))


def rand_expr(rng: random.Random, depth: int = 0) -> str:
    if depth > 2 or rng.random() < 0.35:
        return str(rng.randint(0, 20))
    left, right = rand_expr(rng, depth + 1), rand_expr(rng, depth + 1)
    e = f"{left}{rng.choice('+-*/')}{right}"
    return f"({e})" if rng.random() < 0.4 else e


if __name__ == "__main__":
    print("eval_rpn trace for 2 1 + 3 *:")
    assert eval_rpn(["2", "1", "+", "3", "*"], trace=True) == 9
    assert eval_rpn(["4", "13", "5", "/", "+"]) == 6
    assert eval_rpn(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]) == 22
    print("calculator II trace for 3+2*2-8/3:")
    calc_trace("3+2*2-8/3")
    assert calculate("3+2*2") == 7
    assert calculate(" 3/2 ") == 1
    assert calculate("(1+(4+5+2)-3)+(6+8)") == 23
    assert calculate("2*(5+5*2)/3+(6/2+8)") == 21
    assert calculate("-2+ 1") == -1
    assert calculate("7-8/3") == 5 and calculate("0-7/2") == -3
    assert decode_string("3[a2[c]]") == "accaccacc"
    assert decode_string("2[abc]3[cd]ef") == "abcabccdcdcdef"

    rng = random.Random(21)
    trials, checked = 2000, 0
    while checked < trials:
        e = rand_expr(rng)
        try:
            want = oracle(e)
        except ZeroDivisionError:
            continue
        # a third of the time, put spaces around every symbol
        spaced = re.sub(r"([()+\-*/])", r" \1 ", e) if rng.random() < 0.3 else e
        assert calculate(spaced) == want, (e, calculate(spaced), want)
        checked += 1
    print(trials, "random expressions with ( ) + - * /: calculate == Python's ast parser with truncating division")
    for _ in range(trials):
        def gen(d):
            parts = []
            for _ in range(rng.randint(1, 3)):
                if d < 3 and rng.random() < 0.4:
                    parts.append(f"{rng.randint(1, 3)}[{gen(d + 1)}]")
                else:
                    parts.append(rng.choice("abc") * rng.randint(1, 2))
            return "".join(parts)
        s = gen(0)
        assert decode_string(s) == decode_brute(s)
    print(trials, "random encoded strings: decode_string == regex expansion")` }
      ],
      quiz: [
        { q: "Why is the span algorithm O(n) even though it has a while loop inside a for loop?", o: ["The while loop runs at most twice", "Each day is pushed once and popped at most once, so all the while iterations together are at most n", "Python lists are fast", "It is O(n log n)"], a: 1, why: "Amortised analysis: count total pops, not pops per step. In our run 7 days caused 5 pops in total." },
        { q: "The brute-force span took a fraction of a second on random prices and minutes on rising prices. Which number matters for an interview time limit?", o: ["The random one; it is the typical case", "The rising one: limits are about the worst case, and test suites include sorted inputs", "Neither", "The average of the two"], a: 1, why: "Big-O is normally quoted for the worst case. Sorted and reverse-sorted inputs are standard tests because they break naive algorithms." },
        { q: "In the window-max deque, why pop values from the back that are ≤ the new value?", o: ["To save memory only", "They are older and not larger, so the new value will outlive them in every future window: they can never be a maximum again", "To keep the deque sorted ascending", "Because deques only support popping from the back"], a: 1, why: "An older, smaller element is dominated by a newer, larger one. Removing dominated elements keeps the deque decreasing, so the front is the max." },
        { q: "Min Stack: why store (value, minimum so far) on every entry instead of one variable holding the current minimum?", o: ["To use less memory", "When the minimum is popped, one variable cannot tell you the previous minimum; each entry remembers the minimum of the stack as it was when it was pushed", "Because Python lists cannot hold one extra variable", "So that push becomes O(log n)"], a: 1, why: "In the run, popping 1 left (3, 3) on top, so get_min was immediately 3 again. A single variable would need an O(n) rescan after popping the minimum." },
        { q: "In the two-stack queue, 100,000 pushes followed by one pop moved 100,000 elements. Why is pop still called O(1)?", o: ["It isn't; it is O(n)", "Amortised: each element moves from inbox to outbox at most once in its life, so total moves never exceed total pushes (0.50 moves per operation in the random run)", "Because moving elements is free in Python", "Because the second pop was fast"], a: 1, why: "Amortised O(1) bounds the average over any sequence of operations, not each single operation. That single pop really is O(n), which matters if you need a per-operation latency guarantee." },
        { q: "Evaluating <code>3+2*2-8/3</code> with one stack, what happens when the term after a <code>*</code> ends?", o: ["It is pushed and multiplied at the end", "It is multiplied with the top of the stack immediately, because * binds tighter than + and -", "The whole stack is summed first", "It is pushed as a negative number"], a: 1, why: "In the trace, 2 after '*' turned the top 2 into 4 at once. + and - only push signed terms, and the final sum adds them, which gives * and / their higher precedence." }
      ]
    },
    {
      t: "Intervals and sorting: merging, the sweep line and interval scheduling",
      zero: `<p>Stacks process items in the order they arrive. Interval problems (bookings, meetings, broadcast slots) are easier if you first put the items in a better order. Sort them, and one pass is usually enough.</p>
<p><b>The problem.</b> Seven bookings of the stadium's media room, as (start hour, end hour): <code>(14, 16), (9, 11), (10, 12), (15, 17), (12, 13), (19, 20), (10, 11)</code>. When is the room busy? Merge the overlapping bookings into blocks.</p>
<p>Sort by start time, then walk once. If the next booking starts before (or exactly when) the current block ends, it overlaps: extend the block. Otherwise there is a gap: start a new block. The real run on the sorted list <code>(9, 11), (10, 11), (10, 12), (12, 13), (14, 16), (15, 17), (19, 20)</code>:</p>
<div class="tbl"><table><thead><tr><th>next booking (sorted)</th><th>decision</th><th>merged so far</th></tr></thead><tbody><tr><td>(9, 11)</td><td>new block</td><td>(9, 11)</td></tr><tr><td>(10, 11)</td><td>overlaps (10 &lt;= 11): already covered, block stays (9, 11)</td><td>(9, 11)</td></tr><tr><td>(10, 12)</td><td>overlaps (10 &lt;= 11): extend to (9, 12)</td><td>(9, 12)</td></tr><tr><td>(12, 13)</td><td>overlaps (12 &lt;= 12): extend to (9, 13)</td><td>(9, 13)</td></tr><tr><td>(14, 16)</td><td>gap (14 &gt; 13): new block</td><td>(9, 13), (14, 16)</td></tr><tr><td>(15, 17)</td><td>overlaps (15 &lt;= 16): extend to (14, 17)</td><td>(9, 13), (14, 17)</td></tr><tr><td>(19, 20)</td><td>gap (19 &gt; 17): new block</td><td>(9, 13), (14, 17), (19, 20)</td></tr></tbody></table></div>
<p>Busy blocks: <b>(9, 13), (14, 17), (19, 20)</b>. The figure shows the same data on a timeline, plus how many bookings are in use at each moment, which is this lesson's second problem. The third problem, keeping the most bookings that do not overlap, needs a different sort order (by end), and the lesson shows why with real counterexamples.</p>
<div class="callout key"><b>The idea in one line:</b> after sorting by start, an interval can only overlap the block you are building right now, never an earlier one, so a single scan merges everything. Sorting costs O(n log n) and dominates.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 416" role="img" aria-label="The seven bookings sorted on a timeline, merged one by one into three blocks, and the number in use over time"><g data-s="1"><text class="t-s" x="100" y="24" text-anchor="middle">8:00</text><path class="grid" d="M100 30 L100 228"/><text class="t-s" x="170" y="24" text-anchor="middle">10:00</text><path class="grid" d="M170 30 L170 228"/><text class="t-s" x="240" y="24" text-anchor="middle">12:00</text><path class="grid" d="M240 30 L240 228"/><text class="t-s" x="310" y="24" text-anchor="middle">14:00</text><path class="grid" d="M310 30 L310 228"/><text class="t-s" x="380" y="24" text-anchor="middle">16:00</text><path class="grid" d="M380 30 L380 228"/><text class="t-s" x="450" y="24" text-anchor="middle">18:00</text><path class="grid" d="M450 30 L450 228"/><text class="t-s" x="520" y="24" text-anchor="middle">20:00</text><path class="grid" d="M520 30 L520 228"/><text class="t-m" x="20" y="53">(9, 11)</text><rect class="n" x="135" y="38" width="70" height="20" rx="4"/><text class="t-m" x="20" y="79">(10, 11)</text><rect class="n" x="170" y="64" width="35" height="20" rx="4"/><text class="t-m" x="20" y="105">(10, 12)</text><rect class="n" x="170" y="90" width="70" height="20" rx="4"/><text class="t-m" x="20" y="131">(12, 13)</text><rect class="n" x="240" y="116" width="35" height="20" rx="4"/><text class="t-m" x="20" y="157">(14, 16)</text><rect class="n" x="310" y="142" width="70" height="20" rx="4"/><text class="t-m" x="20" y="183">(15, 17)</text><rect class="n" x="345" y="168" width="70" height="20" rx="4"/><text class="t-m" x="20" y="209">(19, 20)</text><rect class="n" x="485" y="194" width="35" height="20" rx="4"/><text class="t-b" x="20" y="254">merged</text></g><g data-s="2"><rect class="n-ai" x="135" y="38" width="70" height="20" rx="4"/><text class="t" x="540" y="53">new block</text><rect class="n-ok" x="135" y="238" width="70" height="24" rx="4"/></g><g data-s="3"><rect class="n-ai" x="170" y="64" width="35" height="20" rx="4"/><text class="t" x="540" y="79">inside (9, 11)</text><rect class="n-ok" x="135" y="238" width="70" height="24" rx="4"/></g><g data-s="4"><rect class="n-ai" x="170" y="90" width="70" height="20" rx="4"/><text class="t" x="540" y="105">extend to (9, 12)</text><rect class="n-ok" x="135" y="238" width="105" height="24" rx="4"/></g><g data-s="5"><rect class="n-ai" x="240" y="116" width="35" height="20" rx="4"/><text class="t" x="540" y="131">12 ≤ 12: extend to (9, 13)</text><rect class="n-ok" x="135" y="238" width="140" height="24" rx="4"/></g><g data-s="6"><rect class="n-ai" x="310" y="142" width="70" height="20" rx="4"/><text class="t" x="540" y="157">14 &gt; 13: new block</text><rect class="n-ok" x="310" y="238" width="70" height="24" rx="4"/></g><g data-s="7"><rect class="n-ai" x="345" y="168" width="70" height="20" rx="4"/><text class="t" x="540" y="183">extend to (14, 17)</text><rect class="n-ok" x="310" y="238" width="105" height="24" rx="4"/></g><g data-s="8"><rect class="n-ai" x="485" y="194" width="35" height="20" rx="4"/><text class="t" x="540" y="209">19 &gt; 17: new block</text><rect class="n-ok" x="485" y="238" width="35" height="24" rx="4"/><text class="t-n" x="205" y="288" text-anchor="middle">9:00–13:00</text><text class="t-n" x="362.5" y="288" text-anchor="middle">14:00–17:00</text><text class="t-n" x="508.5" y="288" text-anchor="middle">19:00–20:00</text></g><g data-s="9"><text class="t-b" x="20" y="371.0">in use</text><path class="ln" d="M100 400 L520 400"/><text class="t-s" x="92" y="404" text-anchor="end">0</text><text class="t-s" x="92" y="382" text-anchor="end">1</text><text class="t-s" x="92" y="360" text-anchor="end">2</text><text class="t-s" x="92" y="338" text-anchor="end">3</text><path class="curve" d="M100 400 L135 400 L135 378 L170 378 L170 334 L205 334 L205 378 L275 378 L275 400 L310 400 L310 378 L345 378 L345 356 L380 356 L380 378 L415 378 L415 400 L485 400 L485 378 L520 378 L520 400"/><text class="t-n" x="187.5" y="326" text-anchor="middle">peak 3 at 10:00</text><text class="t-s" x="540" y="356">sweep line: +1 at a start,</text><text class="t-s" x="540" y="372">−1 at an end</text></g></svg>`, steps: ["The seven media-room bookings, already sorted by start hour, drawn on a timeline from 8:00 to 20:00. We walk them once, top to bottom, building merged blocks on the bottom row.", "(9, 11): nothing to merge with yet, so it starts a new block (green).", "(10, 11) starts at 10, before the block ends at 11, and sits entirely inside (9, 11). The block stays (9, 11).", "(10, 12) starts at 10 ≤ 11: it overlaps, so extend the block to (9, 12).", "(12, 13) starts at 12 ≤ 12: touching counts as overlapping here, so extend to (9, 13).", "(14, 16) starts at 14 > 13: there is a gap, so the first block is final and a new block starts.", "(15, 17) starts at 15 ≤ 16: extend the second block to (14, 17).", "(19, 20) starts at 19 > 17: a gap, so a third block. The room is busy 9:00–13:00, 14:00–17:00 and 19:00–20:00.", "The second question, how many bookings at once: a sweep line adds 1 at each start and subtracts 1 at each end. The count peaks at 3 at 10:00, when (9, 11), (10, 11) and (10, 12) overlap."], cap: "The seven real bookings sorted by start, merged in one pass into three busy blocks (green), and the number in use over time from the sweep line (peak 3 at 10:00)." },
      how: `<h4>Why sorting makes one pass enough</h4>
<p>Once intervals are sorted by start, every later interval starts at or after the current one. If the next interval starts after the current block's end, nothing later can reach back into that block either, so the block is final. Two details matter. Keep the <b>maximum</b> end, because an interval can sit entirely inside another, as (10, 11) sits inside (9, 11). And decide whether touching intervals merge: here "start ≤ end" merges (12, 13) into (9, 12), which is the usual convention for Merge Intervals (Q17).</p>
<h4>The sweep line: how many at the same time?</h4>
<p>A different question: what is the largest number of bookings in use at once (the number of rooms needed, as in Meeting Rooms II, Q18)? Turn each booking into two <b>events</b>, +1 at its start and −1 at its end, sort the events by time, and walk them keeping a running count. This is a <b>sweep line</b>: imagine a vertical line moving left to right across the timeline. Real run:</p>
<div class="tbl"><table><thead><tr><th>time</th><th>event</th><th>in use</th><th>max so far</th></tr></thead><tbody><tr><td>9:00</td><td>start (+1)</td><td>1</td><td><b>1</b></td></tr><tr><td>10:00</td><td>start (+1)</td><td>2</td><td><b>2</b></td></tr><tr><td>10:00</td><td>start (+1)</td><td>3</td><td><b>3</b></td></tr><tr><td>11:00</td><td>end (−1)</td><td>2</td><td><b>3</b></td></tr><tr><td>11:00</td><td>end (−1)</td><td>1</td><td><b>3</b></td></tr><tr><td>12:00</td><td>end (−1)</td><td>0</td><td><b>3</b></td></tr><tr><td>12:00</td><td>start (+1)</td><td>1</td><td><b>3</b></td></tr><tr><td>13:00</td><td>end (−1)</td><td>0</td><td><b>3</b></td></tr><tr><td>14:00</td><td>start (+1)</td><td>1</td><td><b>3</b></td></tr><tr><td>15:00</td><td>start (+1)</td><td>2</td><td><b>3</b></td></tr><tr><td>16:00</td><td>end (−1)</td><td>1</td><td><b>3</b></td></tr><tr><td>17:00</td><td>end (−1)</td><td>0</td><td><b>3</b></td></tr><tr><td>19:00</td><td>start (+1)</td><td>1</td><td><b>3</b></td></tr><tr><td>20:00</td><td>end (−1)</td><td>0</td><td><b>3</b></td></tr></tbody></table></div>
<p>Maximum <b>3</b>, reached at 10:00 when (9, 11), (10, 11) and (10, 12) are all in use.</p>
<h4>The tie-break decides the answer</h4>
<p>Here bookings are <b>half-open</b>: (9, 12) uses the room from 9 up to but not including 12, so a booking ending at 12 and one starting at 12 do not clash. The events must then process an end before a start at the same time. Python's tuple sort does it for free, because (12, −1) sorts before (12, 1). For <code>(9, 12), (12, 13)</code> the correct order gives 1 room; sorting starts first gives 2, a real wrong answer from the same code with only the tie-break changed.</p>
<h4>A third question: accept the most requests (earliest end first)</h4>
<p>Now the media room can host one press conference at a time, and seven requests arrive for one day: <code>(10, 14), (11, 12), (15, 17), (16, 20), (13, 16), (12, 13), (15, 18)</code>. Accept as many as possible. This is <b>interval scheduling</b>. LeetCode 435 Non-overlapping Intervals (Q21) asks the same thing the other way round: the fewest requests to remove, which is n minus the most you can keep.</p>
<p>The rule: sort by <b>end</b> time, then keep each request that starts at or after the end of the last one kept (half-open again, so back-to-back is fine). Real trace:</p>
<div class="tbl"><table><thead><tr><th>request (sorted by end)</th><th>check against last kept end</th><th>decision</th></tr></thead><tbody><tr><td>(11, 12)</td><td>nothing kept yet</td><td>keep</td></tr><tr><td>(12, 13)</td><td>12 &gt;= 12</td><td>keep</td></tr><tr><td>(10, 14)</td><td>10 &lt; 13</td><td>skip</td></tr><tr><td>(13, 16)</td><td>13 &gt;= 13</td><td>keep</td></tr><tr><td>(15, 17)</td><td>15 &lt; 16</td><td>skip</td></tr><tr><td>(15, 18)</td><td>15 &lt; 16</td><td>skip</td></tr><tr><td>(16, 20)</td><td>16 &gt;= 16</td><td>keep</td></tr></tbody></table></div>
<p>Kept <b>4</b>: (11, 12), (12, 13), (13, 16), (16, 20), so the LeetCode answer is 3 removals. A brute force that tries every subset also says 4.</p>
<p>The two rules people try first, run on the same seven requests: <b>earliest start first</b> keeps (10, 14), (15, 17), only <b>2</b>, because (10, 14) starts first but blocks three short requests. <b>Shortest first</b> keeps (11, 12), (12, 13), (15, 17), <b>3</b>, because the short (15, 17) blocks both (13, 16) and (16, 20). Why ending first is always right is in "deep".</p>
<h4>When to recognise it</h4>
<p><i>Overlap, merge, conflict, free slots, minimum rooms, at the same time, maximum concurrent, insert into a schedule, most non-overlapping, fewest to remove.</i> First question to ask: "are the endpoints inclusive?"</p>
<div class="worked"><b>Real runs of the code below:</b><br><code>5 examples and 3000 random booking sets: merge and sweep == brute force</code><br><code>2000 random sets (n &lt;= 12): earliest end == brute force every time; earliest start wrong 222 times, shortest first wrong 46 times</code></div>`,
      deep: `<h4>Sorting in Python, properly</h4>
<p>Python's <code>sorted</code> uses <b>Timsort</b>: O(n log n) in the worst case, close to O(n) on data that is already mostly sorted, and <b>stable</b>, meaning items with equal keys keep their original order. Real outputs on the bookings:</p>
<ul>
<li><code>sorted(b, key=lambda iv: iv[0])</code> → <code>(9, 11), (10, 12), (10, 11), (12, 13), (14, 16), (15, 17), (19, 20)</code>. The two bookings starting at 10 stay in input order, (10, 12) before (10, 11), because only the start was compared.</li>
<li>Longest first, then by start: <code>key=lambda iv: (-(iv[1] - iv[0]), iv[0])</code> → <code>(9, 11), (10, 12), (14, 16), (15, 17), (10, 11), (12, 13), (19, 20)</code>. Negating a number reverses its order inside a tuple key.</li>
<li>When a key is awkward, write a comparator and wrap it: <code>sorted(b, key=cmp_to_key(cmp))</code> with start ascending, end descending → <code>(9, 11), (10, 12), (10, 11), (12, 13), (14, 16), (15, 17), (19, 20)</code>.</li>
</ul>
<p>Any sort that only compares items needs about n log₂ n comparisons in the worst case; this is a proven lower bound, so "sort first" problems cannot beat O(n log n) unless the values have special structure (small integers, for example, allow counting sort).</p>
<h4>The measured gap</h4>
<p>Maximum concurrency on random bookings. The brute force counts, for each booking's start, how many bookings cover that moment:</p>
<div class="tbl"><table><thead><tr><th>n</th><th>count at every start, O(n²)</th><th>sweep line, O(n log n)</th><th>brute ÷ fast</th></tr></thead><tbody><tr><td><b>1,000</b></td><td>26.8 ms</td><td>0.539 ms</td><td>×50</td></tr><tr><td><b>10,000</b></td><td>2.72 s</td><td>6.74 ms</td><td>×403</td></tr><tr><td><b>100,000</b></td><td>333 s (5.5 min)</td><td>96.1 ms</td><td>×3,461</td></tr></tbody></table></div>
<h4>Why earliest end is always right: the exchange argument</h4>
<p>Let g be the request that ends first. Take any best schedule, and let o be its earliest request. g ends no later than o, because g ends first of all. Swap o for g: every other request in the schedule started after o ended, so also after g ended, and nothing new overlaps. The count is unchanged, so some best schedule starts with g. Remove g and everything that overlaps it; what is left is the same problem, smaller, and the same argument applies again. So the greedy keeps as many as the best schedule. This is the <b>exchange argument</b> from Core 3, lesson 7, where it proves shortest job first. In one sentence for the interview: "ending earliest leaves the most room for everything after it."</p>
<h4>Breaking the other rules with tiny counterexamples</h4>
<ul>
<li><b>Earliest start</b> on <code>(1, 10), (2, 3), (4, 5)</code>: takes (1, 10) and keeps 1. Earliest end keeps (2, 3), (4, 5): 2.</li>
<li><b>Shortest first</b> on <code>(1, 5), (4, 7), (6, 10)</code>: takes (4, 7) (length 3), which overlaps both others: 1. Earliest end keeps (1, 5), (6, 10): 2.</li>
</ul>
<p>On 2,000 random sets of up to 12 requests, compared with the brute force: earliest end matched every time; earliest start was wrong 222 times and shortest first 46 times. A rule that is wrong in only about 2% of cases (shortest first) passes most hand-made examples, which is exactly why you stress-test a greedy.</p>
<div class="tbl"><table><thead><tr><th>n requests</th><th>brute force over subsets</th><th>earliest end first</th></tr></thead><tbody><tr><td><b>12</b></td><td>0.6 ms</td><td>3.4 µs</td></tr><tr><td><b>16</b></td><td>10.5 ms</td><td>5.1 µs</td></tr><tr><td><b>20</b></td><td>94.1 ms</td><td>17.1 µs</td></tr><tr><td><b>22</b></td><td>367.0 ms</td><td>21.8 µs</td></tr><tr><td><b>100,000</b></td><td>(about 2¹⁰⁰⁰⁰⁰ subsets)</td><td>25.5 ms</td></tr><tr><td><b>1,000,000</b></td><td>-</td><td>418.2 ms</td></tr></tbody></table></div>
<h4>Sort by start or by end? It depends on the question</h4>
<p>Merging and counting rooms sort by <b>start</b>: they need to know what is already open when the next interval begins (and the heap version of Meeting Rooms breaks if you sort by end). Keeping the most non-overlapping intervals sorts by <b>end</b>. Same data, different question, different key. Two relatives: <b>Minimum Number of Arrows to Burst Balloons</b> (LeetCode 452) is the same greedy on closed intervals, so touching balloons share an arrow and a new arrow is needed only when start &gt; last end. If each request has a value and you want the most total value (<b>weighted interval scheduling</b>, LeetCode 1235), no greedy works: one long, valuable booking can beat three short ones, and the solution is dynamic programming with binary search over the requests sorted by end.</p>
<h4>What interviewers probe</h4>
<ul>
<li><b>Heap version of rooms.</b> A <b>min-heap</b> is a structure that always hands you its smallest item in O(1) and adds or removes items in O(log n) (Python's <code>heapq</code>; heaps are taught in Core 2, lesson 5). Keep a min-heap of end times of rooms in use; for each meeting by start, reuse the room that frees earliest if it is free. Same O(n log n), and it can also tell you <i>which</i> room each meeting gets (Q18).</li>
<li><b>Insert one interval</b> (Insert Interval, LeetCode 57) into an already merged, sorted list: O(n) without re-sorting, in three phases. Copy the intervals that end before the new one starts; absorb every interval that starts at or before the new one's end, widening it; copy the rest. Real run: inserting [4, 8] into [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]] absorbs [3, 5], [6, 7] and [8, 10] and gives <b>[[1, 2], [3, 10], [12, 16]]</b>. 5,000 random cases matched "append and re-merge". On 200,000 intervals the three-phase insert took 6 ms and append-and-re-merge 134 ms, most of it the sort.</li>
<li><b>Free time across many calendars</b>: merge all busy intervals, then the gaps between blocks are the free slots.</li>
</ul>`,
      prod: `<ul>
<li><b>Scheduling:</b> calendar availability, broadcast slot planning, stadium bookings, on-call rotas. Booking systems store intervals as half-open [start, end) timestamps precisely so back-to-back bookings do not clash.</li>
<li><b>Capacity:</b> "peak concurrent streams" or "peak concurrent users" from session logs is a sweep line over login/logout events.</li>
<li><b>Admission:</b> accepting the most bookings for one resource (a studio, a GPU reserved by the hour) when not all fit is earliest end first. If bookings carry different values, it stops being a greedy problem.</li>
<li><b>Time zones:</b> convert everything to UTC before comparing intervals.</li>
</ul>
<div class="callout warn"><b>Pitfall:</b> forgetting <code>max()</code> when extending a block. On <code>[(1, 10), (2, 3)]</code> setting the end to 3 shrinks the block. The test in the code checks this nested case.</div>
<div class="say"><b>Say it in an interview:</b> "I sort by start; then each interval either overlaps the block I'm building, so I extend it with max of the ends, or it starts a new block. O(n log n) for the sort, O(n) scan. For the number of rooms I sweep over +1/−1 events sorted by time with ends before starts at equal times, because the bookings are half-open. To keep the most non-overlapping ones I sort by end instead and keep each that starts after the last kept end; swapping any optimal schedule's first booking for the earliest-ending one never makes it worse, so the greedy is optimal."</div>
<p><b>Next:</b> strings. They combine what you already have: counting (lesson 2), two pointers (lesson 3) and windows (lesson 4), plus a few traps of their own.</p>`,
      code: [
        { t: "Merge and sweep line, with brute force and stress test (the exact file that was run)", lang: "Python", src: String.raw`import random
from typing import List, Tuple

Interval = Tuple[int, int]


def merge(intervals: List[Interval]) -> List[Interval]:
    """Merge overlapping or touching intervals [start, end]. O(n log n) for the sort, O(n) scan."""
    out: List[List[int]] = []
    for s, e in sorted(intervals):                 # sort by start (then end)
        if out and s <= out[-1][1]:                # overlaps or touches the last merged block
            out[-1][1] = max(out[-1][1], e)        # extend it; max() handles a block inside another
        else:
            out.append([s, e])
    return [tuple(x) for x in out]


def max_concurrent(intervals: List[Interval]) -> int:
    """Most bookings in use at the same moment, half-open [start, end): a booking that ends at 12
    frees the room for one that starts at 12. Sweep line over +1/-1 events. O(n log n)."""
    events = []
    for s, e in intervals:
        events.append((s, 1))
        events.append((e, -1))
    events.sort()          # at equal times (t, -1) sorts before (t, 1): end before start
    cur = best = 0
    for _, delta in events:
        cur += delta
        best = max(best, cur)
    return best


def max_concurrent_brute(intervals: List[Interval]) -> int:
    """The maximum is always reached at some start time: count bookings covering each start. O(n^2)."""
    best = 0
    for s, _ in intervals:
        best = max(best, sum(1 for a, b in intervals if a <= s < b))
    return best


if __name__ == "__main__":
    bookings = [(14, 16), (9, 11), (10, 12), (15, 17), (12, 13), (19, 20), (10, 11)]
    assert merge(bookings) == [(9, 13), (14, 17), (19, 20)]
    assert merge([]) == []
    assert merge([(1, 10), (2, 3)]) == [(1, 10)]          # one inside another
    assert max_concurrent(bookings) == 3
    assert max_concurrent([(9, 12), (12, 13)]) == 1       # back to back is not a clash
    rng = random.Random(8)
    trials = 3000
    for _ in range(trials):
        iv = []
        for _ in range(rng.randint(0, 8)):
            s = rng.randint(0, 20); iv.append((s, s + rng.randint(1, 6)))
        assert max_concurrent(iv) == max_concurrent_brute(iv)
        covered = {x for s, e in iv for x in range(2 * s, 2 * e + 1)}   # doubled points, closed ends
        m = merge(iv)
        assert {x for s, e in m for x in range(2 * s, 2 * e + 1)} == covered
        assert all(m[i][1] < m[i + 1][0] for i in range(len(m) - 1))  # blocks separated by real gaps
    print("5 examples and", trials, "random booking sets: merge and sweep == brute force")` },
        { t: "Interval scheduling: earliest end first, the two wrong rules, brute force, stress test and timings (the exact file that was run)", lang: "Python", src: String.raw`"""Interval scheduling: keep the most non-overlapping requests (LeetCode 435 Non-overlapping Intervals
asks for the fewest removals = n - kept). Half-open [start, end): back-to-back is allowed."""
import random
import time
from itertools import combinations
from typing import List, Tuple

Interval = Tuple[int, int]


def max_non_overlapping(intervals: List[Interval], trace: bool = False) -> List[Interval]:
    """Greedy: sort by END, keep a request if it starts at or after the last kept end. O(n log n)."""
    kept: List[Interval] = []
    last_end = float("-inf")
    for s, e in sorted(intervals, key=lambda iv: iv[1]):
        if trace:
            print(f"({s}, {e})  start {s} {'>=' if s >= last_end else '< '} last end {last_end}: "
                  + ("keep" if s >= last_end else "skip"))
        if s >= last_end:                      # fits after everything kept so far
            kept.append((s, e))
            last_end = e
    return kept


def erase_overlap_intervals(intervals: List[Interval]) -> int:
    """LeetCode 435: fewest intervals to remove so the rest do not overlap."""
    return len(intervals) - len(max_non_overlapping(intervals))


def greedy_by(intervals: List[Interval], key) -> List[Interval]:
    """The tempting wrong rules: take requests in some other order, keep each one that fits."""
    kept: List[Interval] = []
    for s, e in sorted(intervals, key=key):
        if all(e <= a or s >= b for a, b in kept):
            kept.append((s, e))
    return kept


def brute(intervals: List[Interval]) -> int:
    """Largest subset with no overlap, by trying every subset from biggest to smallest. O(2^n * n)."""
    iv = sorted(intervals)
    for k in range(len(iv), 0, -1):
        for c in combinations(iv, k):
            if all(c[i][1] <= c[i + 1][0] for i in range(k - 1)):
                return k
    return 0


if __name__ == "__main__":
    requests = [(10, 14), (11, 12), (15, 17), (16, 20), (13, 16), (12, 13), (15, 18)]
    print("sorted by end:", sorted(requests, key=lambda iv: iv[1]))
    kept = max_non_overlapping(requests, trace=True)
    print("earliest end :", len(kept), kept)
    by_start = greedy_by(requests, key=lambda iv: iv)
    by_len = greedy_by(requests, key=lambda iv: (iv[1] - iv[0], iv[0]))
    print("earliest start:", len(by_start), by_start)
    print("shortest first:", len(by_len), by_len)
    print("brute force   :", brute(requests))
    print("LeetCode 435 removals:", erase_overlap_intervals(requests))

    # minimal counterexamples
    print("start-first on [(1,10),(2,3),(4,5)]:", greedy_by([(1, 10), (2, 3), (4, 5)], key=lambda iv: iv),
          "vs end-first", max_non_overlapping([(1, 10), (2, 3), (4, 5)]))
    print("shortest on [(1,5),(4,7),(6,10)]:", greedy_by([(1, 5), (4, 7), (6, 10)], key=lambda iv: (iv[1] - iv[0], iv[0])),
          "vs end-first", max_non_overlapping([(1, 5), (4, 7), (6, 10)]))

    # asserts
    assert erase_overlap_intervals([(1, 2), (2, 3), (3, 4), (1, 3)]) == 1     # LeetCode 435 example 1
    assert erase_overlap_intervals([(1, 2), (1, 2), (1, 2)]) == 2             # example 2
    assert erase_overlap_intervals([(1, 2), (2, 3)]) == 0                     # example 3: touching is fine
    assert erase_overlap_intervals([]) == 0
    assert len(kept) == 4

    # stress test vs brute force
    rng = random.Random(435)
    trials, wrong_start, wrong_len = 2000, 0, 0
    for _ in range(trials):
        iv = []
        for _ in range(rng.randint(0, 12)):
            s = rng.randint(0, 30); iv.append((s, s + rng.randint(1, 8)))
        best = brute(iv)
        assert len(max_non_overlapping(iv)) == best
        wrong_start += len(greedy_by(iv, key=lambda x: x)) != best
        wrong_len += len(greedy_by(iv, key=lambda x: (x[1] - x[0], x[0]))) != best
    print(f"{trials} random sets (n <= 12): earliest end == brute force every time; "
          f"earliest start wrong {wrong_start} times, shortest first wrong {wrong_len} times")

    # timings
    for n in (12, 16, 20, 22):
        iv = [(s, s + rng.randint(1, 8)) for s in (rng.randint(0, 3 * n) for _ in range(n))]
        t = time.perf_counter(); b = brute(iv); tb = time.perf_counter() - t
        t = time.perf_counter(); g = len(max_non_overlapping(iv)); tg = time.perf_counter() - t
        assert b == g
        print(f"n={n}: brute {tb*1e3:.1f} ms, greedy {tg*1e6:.1f} us, answer {g}")
    for n in (10**5, 10**6):
        iv = [(s, s + rng.randint(1, 100)) for s in (rng.randint(0, 10 * n) for _ in range(n))]
        t = time.perf_counter(); g = len(max_non_overlapping(iv)); tg = time.perf_counter() - t
        print(f"n={n:,}: greedy {tg*1e3:.1f} ms, kept {g:,}")` },
        { t: "Insert Interval in three phases, checked against append-and-re-merge on 5,000 random cases (real output at the end)", lang: "Python", src: String.raw`import random
import time


def insert_interval(intervals, new):
    """LeetCode 57. intervals: sorted by start, non-overlapping. O(n), no sort needed."""
    out, i, n = [], 0, len(intervals)
    s, e = new
    while i < n and intervals[i][1] < s:        # 1. ends before the new one starts: copy
        out.append(intervals[i]); i += 1
    while i < n and intervals[i][0] <= e:       # 2. overlaps (touching counts): absorb
        s = min(s, intervals[i][0]); e = max(e, intervals[i][1]); i += 1
    out.append([s, e])
    out.extend(intervals[i:])                   # 3. starts after the new one ends: copy
    return out


def merge(intervals):                           # lesson 8 merge, used as the reference
    out = []
    for s, e in sorted(intervals):
        if out and s <= out[-1][1]:
            out[-1][1] = max(out[-1][1], e)
        else:
            out.append([s, e])
    return out


if __name__ == "__main__":
    booked = [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]]
    print("insert [4, 8] into", booked, "->", insert_interval(booked, [4, 8]))
    print("insert [17, 18]:", insert_interval(booked, [17, 18]), "| insert [0, 0]:", insert_interval(booked, [0, 0]))
    rng = random.Random(5)
    for _ in range(5000):
        base = merge([[a, a + rng.randint(0, 5)] for a in (rng.randint(0, 40) for _ in range(rng.randint(0, 8)))])
        a = rng.randint(-2, 45); new = [a, a + rng.randint(0, 10)]
        assert insert_interval([x[:] for x in base], new) == merge(base + [new]), (base, new)
    print("5000 random cases match 'append and re-merge'")
    base = [[4 * k, 4 * k + 2] for k in range(200_000)]
    t0 = time.perf_counter(); a = insert_interval(base, [400_001, 400_009]); t1 = time.perf_counter()
    b = merge([x[:] for x in base] + [[400_001, 400_009]]); t2 = time.perf_counter()
    assert a == b
    print(f"200,000 intervals: three-phase insert {1000*(t1-t0):.0f} ms | append and re-merge {1000*(t2-t1):.0f} ms")` }
      ],
      quiz: [
        { q: "After sorting by start, the next interval starts after the current block's end. Why can you finalise the block?", o: ["Because the list is short", "Every later interval starts even later, so none can overlap the finished block", "Because ends are sorted too", "You can't; you must check all pairs"], a: 1, why: "Sorting by start guarantees later starts are ≥ this one, which is already past the block's end." },
        { q: "Bookings are half-open [start, end). In the sweep line, what must happen at a time t where one booking ends and another starts?", o: ["Process the start first", "Process the end first, so the room is freed before it is reused", "It doesn't matter", "Count both as in use"], a: 1, why: "In our run the wrong order reported 2 rooms for (9, 12), (12, 13), where 1 is correct." },
        { q: "You sort bookings by start only. Two bookings start at 10. In what order do they come out?", o: ["Random", "In their original input order, because Python's sort is stable", "Shorter first", "Longer first"], a: 1, why: "Stability keeps equal-key items in input order. If you need a tie-break, put it in the key, e.g. key=lambda iv: (iv[0], iv[1])." },
        { q: "You must keep the most non-overlapping meetings in one room. In what order do you consider them?", o: ["By start time", "By end time, keeping each one that starts after the last kept end", "Shortest first", "Longest first, since they are hardest to fit"], a: 1, why: "Ending earliest leaves the most room for the rest (exchange argument). On the lesson's seven requests: end first kept 4, start first 2, shortest first 3." },
        { q: "Shortest-first was wrong in only 46 of 2,000 random tests. What does that tell you?", o: ["It is good enough for interviews", "It is wrong; rare failures are exactly what hand-made examples miss, and (1, 5), (4, 7), (6, 10) is a 3-interval counterexample", "The brute force must be buggy", "It is right for n ≤ 12"], a: 1, why: "One counterexample disproves a greedy. A stress test against brute force finds rare failures that a few hand-written cases never hit." }
      ]
    },
    {
      t: "Strings: counting, windows, palindromes and the cost of building strings",
      zero: `<p>The last lesson sorted intervals. Strings need no new pattern: they combine counting (lesson 2), two pointers (lesson 3) and windows (lesson 4). What they add is a few traps about cost and characters.</p>
<p><b>The problem.</b> Find every position in <code>"cbaebabacd"</code> where some rearrangement of <code>"abc"</code> starts. A rearrangement (an <b>anagram</b>) has exactly the same letters with the same counts, so the question is: which windows of length 3 have the letter counts <code>{'a': 1, 'b': 1, 'c': 1}</code>?</p>
<p>Slide a window of length 3 and compare counts. The real run, every window:</p>
<div class="tbl"><table><thead><tr><th>start i</th><th>window s[i:i+3]</th><th>letter counts</th><th>same as p's counts?</th></tr></thead><tbody><tr><td>0</td><td><code>cba</code></td><td>{a:1, b:1, c:1}</td><td><b>yes, record 0</b></td></tr><tr><td>1</td><td><code>bae</code></td><td>{a:1, b:1, e:1}</td><td>no</td></tr><tr><td>2</td><td><code>aeb</code></td><td>{a:1, b:1, e:1}</td><td>no</td></tr><tr><td>3</td><td><code>eba</code></td><td>{a:1, b:1, e:1}</td><td>no</td></tr><tr><td>4</td><td><code>bab</code></td><td>{a:1, b:2}</td><td>no</td></tr><tr><td>5</td><td><code>aba</code></td><td>{a:2, b:1}</td><td>no</td></tr><tr><td>6</td><td><code>bac</code></td><td>{a:1, b:1, c:1}</td><td><b>yes, record 6</b></td></tr><tr><td>7</td><td><code>acd</code></td><td>{a:1, c:1, d:1}</td><td>no</td></tr></tbody></table></div>
<p>Answer: <b>[0, 6]</b> (<code>"cba"</code> and <code>"bac"</code>). The fast version does not rebuild the counts for every window. When the window moves one step, one letter enters and one leaves, so it adjusts two counts and keeps a running number of letters whose counts already match. Each step is O(1), the whole scan O(n).</p>
<div class="callout key"><b>The idea in one line:</b> most string problems are array problems over characters; describe each window or word by its letter counts, and update those counts in O(1) as you move.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="Sliding a window of length 3 over cbaebabacd and comparing letter counts with abc"><g data-s="1"><text class="t-l" x="20" y="62">s</text><text class="t-s" x="117.0" y="28" text-anchor="middle">0</text><text class="t-s" x="155.0" y="28" text-anchor="middle">1</text><text class="t-s" x="193.0" y="28" text-anchor="middle">2</text><text class="t-s" x="231.0" y="28" text-anchor="middle">3</text><text class="t-s" x="269.0" y="28" text-anchor="middle">4</text><text class="t-s" x="307.0" y="28" text-anchor="middle">5</text><text class="t-s" x="345.0" y="28" text-anchor="middle">6</text><text class="t-s" x="383.0" y="28" text-anchor="middle">7</text><text class="t-s" x="421.0" y="28" text-anchor="middle">8</text><text class="t-s" x="459.0" y="28" text-anchor="middle">9</text><rect class="n" x="100" y="36" width="34" height="34" rx="6"/><text class="t-l" x="117.0" y="59.0" text-anchor="middle">c</text><rect class="n" x="138" y="36" width="34" height="34" rx="6"/><text class="t-l" x="155.0" y="59.0" text-anchor="middle">b</text><rect class="n" x="176" y="36" width="34" height="34" rx="6"/><text class="t-l" x="193.0" y="59.0" text-anchor="middle">a</text><rect class="n" x="214" y="36" width="34" height="34" rx="6"/><text class="t-l" x="231.0" y="59.0" text-anchor="middle">e</text><rect class="n" x="252" y="36" width="34" height="34" rx="6"/><text class="t-l" x="269.0" y="59.0" text-anchor="middle">b</text><rect class="n" x="290" y="36" width="34" height="34" rx="6"/><text class="t-l" x="307.0" y="59.0" text-anchor="middle">a</text><rect class="n" x="328" y="36" width="34" height="34" rx="6"/><text class="t-l" x="345.0" y="59.0" text-anchor="middle">b</text><rect class="n" x="366" y="36" width="34" height="34" rx="6"/><text class="t-l" x="383.0" y="59.0" text-anchor="middle">a</text><rect class="n" x="404" y="36" width="34" height="34" rx="6"/><text class="t-l" x="421.0" y="59.0" text-anchor="middle">c</text><rect class="n" x="442" y="36" width="34" height="34" rx="6"/><text class="t-l" x="459.0" y="59.0" text-anchor="middle">d</text><text class="t-l" x="492" y="50">p = "abc"</text><text class="t-n" x="492" y="70">{a:1, b:1, c:1}</text><text class="t-s" x="20" y="104">window</text><text class="t-s" x="492" y="104">letter counts</text><text class="t-s" x="604" y="104">match?</text></g><g data-s="2"><text class="t-s" x="20" y="130">i = 0</text><rect class="n-ok" x="100" y="114" width="110" height="24" rx="6"/><text class="t-b" x="155.0" y="131" text-anchor="middle">cba</text><text class="t-m" x="492" y="131">{a:1, b:1, c:1}</text><text class="t-n" x="604" y="131">yes, record 0</text></g><g data-s="3"><text class="t-s" x="20" y="160">i = 1</text><rect class="n" x="138" y="144" width="110" height="24" rx="6"/><text class="t-b" x="193.0" y="161" text-anchor="middle">bae</text><text class="t-m" x="492" y="161">{a:1, b:1, e:1}</text><text class="t-s" x="604" y="161">no</text><text class="t-s" x="20" y="190">i = 2</text><rect class="n" x="176" y="174" width="110" height="24" rx="6"/><text class="t-b" x="231.0" y="191" text-anchor="middle">aeb</text><text class="t-m" x="492" y="191">{a:1, b:1, e:1}</text><text class="t-s" x="604" y="191">no</text><text class="t-s" x="20" y="220">i = 3</text><rect class="n" x="214" y="204" width="110" height="24" rx="6"/><text class="t-b" x="269.0" y="221" text-anchor="middle">eba</text><text class="t-m" x="492" y="221">{a:1, b:1, e:1}</text><text class="t-s" x="604" y="221">no</text></g><g data-s="4"><text class="t-s" x="20" y="250">i = 4</text><rect class="n" x="252" y="234" width="110" height="24" rx="6"/><text class="t-b" x="307.0" y="251" text-anchor="middle">bab</text><text class="t-m" x="492" y="251">{a:1, b:2}</text><text class="t-s" x="604" y="251">no</text><text class="t-s" x="20" y="280">i = 5</text><rect class="n" x="290" y="264" width="110" height="24" rx="6"/><text class="t-b" x="345.0" y="281" text-anchor="middle">aba</text><text class="t-m" x="492" y="281">{a:2, b:1}</text><text class="t-s" x="604" y="281">no</text></g><g data-s="5"><text class="t-s" x="20" y="310">i = 6</text><rect class="n-ok" x="328" y="294" width="110" height="24" rx="6"/><text class="t-b" x="383.0" y="311" text-anchor="middle">bac</text><text class="t-m" x="492" y="311">{a:1, b:1, c:1}</text><text class="t-n" x="604" y="311">yes, record 6</text></g><g data-s="6"><text class="t-s" x="20" y="340">i = 7</text><rect class="n" x="366" y="324" width="110" height="24" rx="6"/><text class="t-b" x="421.0" y="341" text-anchor="middle">acd</text><text class="t-m" x="492" y="341">{a:1, c:1, d:1}</text><text class="t-s" x="604" y="341">no</text><rect class="n-ok" x="100" y="362" width="250" height="36" rx="10"/><text class="t-b" x="225" y="385" text-anchor="middle">answer [0, 6]: cba and bac</text></g><g data-s="7"><text class="t-b" x="20" y="442">fast slide</text><rect class="n-warn" x="110" y="420" width="34" height="34" rx="6"/><text class="t-l" x="127.0" y="443.0" text-anchor="middle">c</text><rect class="n" x="148" y="420" width="34" height="34" rx="6"/><text class="t-l" x="165.0" y="443.0" text-anchor="middle">b</text><rect class="n" x="186" y="420" width="34" height="34" rx="6"/><text class="t-l" x="203.0" y="443.0" text-anchor="middle">a</text><path class="ar" d="M228 437 L282 437"/><text class="t-s" x="255" y="414" text-anchor="middle">slide</text><rect class="n" x="290" y="420" width="34" height="34" rx="6"/><text class="t-l" x="307.0" y="443.0" text-anchor="middle">b</text><rect class="n" x="328" y="420" width="34" height="34" rx="6"/><text class="t-l" x="345.0" y="443.0" text-anchor="middle">a</text><rect class="n-ok" x="366" y="420" width="34" height="34" rx="6"/><text class="t-l" x="383.0" y="443.0" text-anchor="middle">e</text><text class="t" x="420" y="432">c leaves, e enters:</text><text class="t-n" x="420" y="450">adjust 2 counts, O(1) per step</text></g></svg>`, steps: ["The string s = \"cbaebabacd\" and the pattern p = \"abc\". An anagram of abc has exactly the counts {a:1, b:1, c:1}, so we check every window of length 3.", "Window at i = 0 is \"cba\": counts {a:1, b:1, c:1}, the same as p. Record 0.", "Windows at 1, 2 and 3 (bae, aeb, eba) all contain an e, so their counts differ. No.", "Windows at 4 and 5 (bab, aba) have a letter twice. No.", "Window at 6 is \"bac\": {a:1, b:1, c:1}. Record 6.", "The last window, \"acd\", has a d. No. The answer is [0, 6]: \"cba\" and \"bac\".", "The fast version never rebuilds the counts. Moving one step, one letter leaves and one enters (c out, e in), so it adjusts two counts: O(1) per step, O(n) in total."], cap: "All 8 windows of length 3 over cbaebabacd with their real letter counts; the two that match abc's counts start at 0 and 6." },
      how: `<h4>Letter counts as an array of 26</h4>
<p>For lowercase English letters, <code>ord(ch) − 97</code> maps <code>'a'..'z'</code> to 0..25, so the counts fit in a list of 26 integers. The fast version keeps <code>need</code> (counts of p), <code>have</code> (counts of the window) and <code>matches</code>, the number of letters c with <code>have[c] == need[c]</code>. When a letter's count changes, only that letter's match status can change, so <code>matches</code> is updated in O(1). The window is an anagram exactly when <code>matches == 26</code>.</p>
<h4>Palindromes: two pointers from both ends</h4>
<p>"Is this a palindrome, ignoring case and punctuation?" Move <code>i</code> from the left and <code>j</code> from the right, skipping characters that are not letters or digits, and compare. <code>is_palindrome("Was it a car or a cat I saw?")</code> returns <code>True</code> in the code below. It works in place: no cleaned-up copy of the string is built.</p>
<h4>Building strings: collect, then join once</h4>
<p>Strings in Python and Go are <b>immutable</b>: they cannot be changed after creation. <code>s += "x"</code> therefore means "make a new string with the old contents plus x". Done in a loop, that can copy the whole string every time. The safe habit is to append pieces to a list and call <code>"".join(parts)</code> once at the end, which is O(total length). In Go the equivalent is <code>strings.Builder</code>.</p>
<h4>When to recognise each tool</h4>
<ul>
<li><i>Anagram, permutation of, same letters</i>: count array or <code>Counter</code>; as a dictionary key, use <code>tuple(counts)</code> (Q2).</li>
<li><i>Substring with a property</i>: sliding window (Q9, Q10).</li>
<li><i>Palindrome, reverse, compare from both ends</i>: two pointers.</li>
<li><i>Serialise a list of strings</i>: length prefixes (Q20).</li>
</ul>
<div class="worked"><b>Real run of the code below:</b><br><code>7 examples and 3000 random strings: fast == brute force</code></div>`,
      deep: `<h4>Is <code>s += "x"</code> really quadratic? Measured</h4>
<div class="tbl"><table><thead><tr><th>n appends</th><th><code>s += 'x'</code></th><th><code>s += 'x'</code> with a second reference</th><th>list + <code>join</code></th></tr></thead><tbody><tr><td><b>10,000</b></td><td>0.320 ms</td><td>1.18 ms</td><td>0.239 ms</td></tr><tr><td><b>100,000</b></td><td>3.33 ms</td><td>131.5 ms</td><td>2.37 ms</td></tr><tr><td><b>1,000,000</b></td><td>33.9 ms</td><td>23.63 s</td><td>28.7 ms</td></tr></tbody></table></div>
<p>The first column is surprising: plain <code>+=</code> grew only about 10× per 10× more appends, as fast as <code>join</code>. CPython has an optimisation: when nothing else refers to the string, it grows it in place instead of copying. The second column adds one line inside the loop, <code>keep = out</code>, so a second reference exists and the optimisation is off. Then each append copies the whole string, and 1,000,000 appends took <b>23.63 s</b>: quadratic. You cannot see from the code whether the optimisation applies, other Python implementations do not have it, and Go has nothing like it:</p>
<div class="tbl"><table><thead><tr><th>n appends (Go)</th><th><code>s += "x"</code></th><th><code>strings.Builder</code></th></tr></thead><tbody><tr><td><b>10,000</b></td><td>12.6 ms</td><td>0.069 ms</td></tr><tr><td><b>100,000</b></td><td>742.2 ms</td><td>0.523 ms</td></tr><tr><td><b>1,000,000</b></td><td>138 s (2.3 min)</td><td>5.74 ms</td></tr></tbody></table></div>
<p>So say "+= in a loop is O(n²) in general; I'll join once", and use <code>join</code> or a builder.</p>
<h4>Characters are not bytes</h4>
<p>Unicode gives every character a number called a <b>code point</b>; Python's <code>len</code> counts code points. <b>UTF-8</b>, the usual encoding on disk and on the wire, stores each code point in 1 to 4 bytes. Real outputs from Python:</p>
<ul>
<li><code>len("é")</code> is 1 when é is one code point, but 2 when it is stored as "e" plus a combining accent. The two look identical and compare <b>not equal</b>, until you normalise both to the composed form (NFC) with <code>unicodedata.normalize("NFC", ...)</code> (then equal).</li>
<li><code>"नमस्ते"</code> has 6 code points but 18 bytes in UTF-8. Go's <code>len()</code> counts bytes; convert to <code>[]rune</code> for characters (see the Go code).</li>
<li><code>"straße".upper()</code> is <code>"STRASSE"</code>. For case-insensitive comparison use <code>casefold()</code>: <code>"STRASSE".lower() == "straße".lower()</code> is False, with <code>casefold()</code> it is True.</li>
<li>A thumbs-up emoji with a skin tone has <code>len</code> 2: one visible symbol, two code points.</li>
</ul>
<p>Interview problems usually say "lowercase English letters" so a 26-array works; ask, because the answer changes the data structure (a <code>Counter</code> handles any character).</p>
<h4>The measured gap for anagram search</h4>
<p>Pattern of length 100, text of growing length. Rebuilding the counts for each window is O(n·m); the sliding counts are O(n):</p>
<div class="tbl"><table><thead><tr><th>n</th><th>Counter per window, O(n·m)</th><th>sliding counts, O(n)</th><th>brute ÷ fast</th></tr></thead><tbody><tr><td><b>1,000</b></td><td>3.95 ms</td><td>0.222 ms</td><td>×18</td></tr><tr><td><b>10,000</b></td><td>43.5 ms</td><td>2.22 ms</td><td>×20</td></tr><tr><td><b>100,000</b></td><td>441.9 ms</td><td>29.3 ms</td><td>×15</td></tr></tbody></table></div>
<p>Both grow linearly in n here because m is fixed; the brute force pays an extra factor of m. With m = n/2 it would be quadratic.</p>
<h4>Rolling hash (Rabin-Karp): compare a window in O(1)</h4>
<p>Finding a pattern of length m in a text of length n by comparing every window character by character costs O(n·m) in the worst case. A <b>rolling hash</b> turns each window into one number and updates that number in O(1) as the window slides; only windows whose number equals the pattern's number are compared character by character. Searching this way is the <b>Rabin-Karp</b> algorithm.</p>
<p>The hash treats the window as a number in base 256 (one digit per character code), taken modulo a large prime so it stays small. For three letters there is no reduction yet: <code>'red'</code> = 114 × 65,536 + 101 × 256 + 100 = 7,497,060. Sliding one step removes the left character's contribution, multiplies by 256 and adds the new character. Real trace, finding <code>red</code> in <code>the reds fred</code>:</p>
<div class="worked"><code>i=0 window='the' hash=7628901</code><br><code>i=1 window='he ' hash=6841632</code><br><code>i=2 window='e r' hash=6627442</code><br><code>i=3 window=' re' hash=2126437</code><br><code>i=4 window='red' hash=7497060  &lt;- equals pattern hash</code><br><code>…</code><br><code>i=10 window='red' hash=7497060  &lt;- equals pattern hash</code><br><code>[4, 10]</code></div>
<p><b>Why you must verify.</b> Different windows can share a hash (a <b>collision</b>). Searching a 10-letter piece of a random 100,000-letter DNA-like string (letters a, c, g, t) with three moduli:</p>
<div class="tbl"><table><thead><tr><th>modulus</th><th>hash matches</th><th>false matches (collisions)</th><th>real matches</th></tr></thead><tbody><tr><td>101</td><td>997</td><td>996</td><td>1</td></tr><tr><td>1,000,003</td><td>1</td><td>0</td><td>1</td></tr><tr><td>2⁶¹ − 1</td><td>1</td><td>0</td><td>1</td></tr></tbody></table></div>
<p>With a tiny modulus almost every hash match is false; the string comparison catches them, so the answer is still right, just slower. With a large prime, collisions practically vanish. The test suite even runs the search with modulus 7 and gets correct answers.</p>
<p><b>Measured</b>, against a character-by-character loop and Python's <code>str.find</code> (C code: a Boyer-Moore-Horspool style scan, plus the Two-Way algorithm for long patterns since Python 3.10):</p>
<div class="tbl"><table><thead><tr><th>text</th><th>naive loop</th><th>Rabin-Karp</th><th>str.find</th></tr></thead><tbody><tr><td>100,000 random letters, m = 10</td><td>6.4 ms</td><td>18.4 ms</td><td>0.2 ms</td></tr><tr><td>100,000 × "a", pattern 99 × "a" + "b"</td><td>383.3 ms</td><td>21.1 ms</td><td>0.3 ms</td></tr><tr><td>1,000,000 random letters, m = 10</td><td>61.7 ms</td><td>180.0 ms</td><td>1.6 ms</td></tr><tr><td>1,000,000 × "a", pattern 99 × "a" + "b"</td><td>3,851.3 ms</td><td>202.9 ms</td><td>2.6 ms</td></tr></tbody></table></div>
<p>On random text the naive loop gives up after a character or two, so it beats Rabin-Karp. On the adversarial text it is O(n·m) and 19× slower, while Rabin-Karp stays O(n + m). <code>str.find</code> beats both: in Python, use it for plain search.</p>
<p><b>Where the rolling hash earns its place</b> is comparing many windows with each other, which <code>find</code> cannot do: "is there a substring of length L that occurs twice?" (put every window's hash in a dict; the code's <code>repeated_substring("banana", 3)</code> returns <code>"ana"</code>), Longest Duplicate Substring (binary search on L plus this check), plagiarism and near-duplicate detection, and content-defined chunking in file sync, where a rolling hash of the last bytes decides chunk boundaries (Core 5, the Dropbox design question). <b>KMP</b> (Knuth-Morris-Pratt) is the other classic: it precomputes, for each prefix of the pattern, the longest part that is both a prefix and a suffix, so the scan never moves backwards and is O(n + m) with no hashing. Knowing its name and that idea is usually enough; it is rarely asked to be coded.</p>`,
      prod: `<ul>
<li><b>Building output</b> (CSV lines, log messages, HTML, prompts for an LLM): collect parts and join, or use <code>io.StringIO</code>; in Go, <code>strings.Builder</code>. Better still, use a proper library for CSV and JSON so escaping is handled.</li>
<li><b>User-facing search</b> over names (players such as "Müller" or "Đoković"): normalise with NFC and compare with <code>casefold()</code>, or matches silently fail.</li>
<li><b>Text for models</b> is split into tokens, not characters (AI Module 1, lesson 2). Character counts and token counts differ, especially for Hindi.</li>
</ul>
<div class="callout warn"><b>Pitfall:</b> trusting that <code>+=</code> is fast because it was fast once. One extra reference made it go from 33.9 ms to 23.63 s on the same 1,000,000 appends.</div>
<div class="say"><b>Say it in an interview:</b> "Anagrams have equal letter counts, so I slide a window of length m and keep a 26-entry count array plus a counter of how many letters currently match; each step updates two counts in O(1), so the scan is O(n). If the alphabet isn't limited to a–z I'd use a Counter. And I build the output with a list and join, not += in a loop."</div>
<p><b>Next:</b> so far the data has been a single line. A grid is a list of rows; walking it cleanly is the last pattern in this module.</p>`,
      code: [
        { t: "Anagram positions, palindrome check and join, with brute force and stress test (the exact file that was run)", lang: "Python", src: String.raw`import random
from collections import Counter
from typing import List


def find_anagrams_brute(s: str, p: str) -> List[int]:
    """Count the letters of every window of length m from scratch: O(n * m)."""
    m, need = len(p), Counter(p)
    return [i for i in range(len(s) - m + 1) if Counter(s[i:i + m]) == need]


def find_anagrams(s: str, p: str) -> List[int]:
    """Start positions of every rearrangement of p inside s (lowercase a-z). O(n).
    Fixed window of length m; 'matches' = how many of the 26 letters have equal counts."""
    m = len(p)
    if m == 0 or m > len(s):
        return []
    need, have = [0] * 26, [0] * 26
    for ch in p:
        need[ord(ch) - 97] += 1
    matches = sum(1 for c in range(26) if need[c] == have[c])
    out = []
    for r, ch in enumerate(s):
        c = ord(ch) - 97                          # letter entering on the right
        if have[c] == need[c]: matches -= 1
        have[c] += 1
        if have[c] == need[c]: matches += 1
        if r >= m:
            c = ord(s[r - m]) - 97                # letter leaving on the left
            if have[c] == need[c]: matches -= 1
            have[c] -= 1
            if have[c] == need[c]: matches += 1
        if r >= m - 1 and matches == 26:
            out.append(r - m + 1)
    return out


def is_palindrome(text: str) -> bool:
    """Ignore case and anything that is not a letter or digit. Two pointers, O(n), no copy."""
    i, j = 0, len(text) - 1
    while i < j:
        if not text[i].isalnum():
            i += 1
        elif not text[j].isalnum():
            j -= 1
        elif text[i].casefold() != text[j].casefold():
            return False
        else:
            i, j = i + 1, j - 1
    return True


def build_report(names: List[str]) -> str:
    """Collect pieces in a list and join once: O(total length)."""
    parts = []
    for i, name in enumerate(names, 1):
        parts.append(str(i) + ". " + name)
    return "\n".join(parts)


if __name__ == "__main__":
    assert find_anagrams("cbaebabacd", "abc") == [0, 6]
    assert find_anagrams("abab", "ab") == [0, 1, 2]
    assert find_anagrams("a", "ab") == []
    assert is_palindrome("Was it a car or a cat I saw?")
    assert not is_palindrome("Arsenal")
    assert is_palindrome("") and is_palindrome("!!")
    assert build_report(["Smriti", "Harmanpreet"]) == "1. Smriti\n2. Harmanpreet"
    rng = random.Random(9)
    trials = 3000
    for _ in range(trials):
        s = "".join(rng.choice("abc") for _ in range(rng.randint(0, 12)))
        p = "".join(rng.choice("abc") for _ in range(rng.randint(1, 4)))
        assert find_anagrams(s, p) == find_anagrams_brute(s, p), (s, p)
        t = "".join(rng.choice("aB, b") for _ in range(rng.randint(0, 8)))
        clean = [ch.casefold() for ch in t if ch.isalnum()]
        assert is_palindrome(t) == (clean == clean[::-1])
    print("7 examples and", trials, "random strings: fast == brute force")` },
        { t: "Go: strings.Builder and bytes vs runes (ran: all tests passed)", lang: "Go", src: String.raw`package main

import (
	"fmt"
	"strconv"
	"strings"
)

// buildReport: strings.Builder appends into a growing byte buffer, like Python's list + join.
// s += piece in a loop copies the whole string every time: O(n^2) total.
func buildReport(names []string) string {
	var b strings.Builder
	for i, n := range names {
		if i > 0 {
			b.WriteByte('\n')
		}
		b.WriteString(strconv.Itoa(i + 1))
		b.WriteString(". ")
		b.WriteString(n)
	}
	return b.String()
}

// reverseRunes: index a string and you get BYTES; convert to []rune for characters.
func reverseRunes(s string) string {
	r := []rune(s)
	for i, j := 0, len(r)-1; i < j; i, j = i+1, j-1 {
		r[i], r[j] = r[j], r[i]
	}
	return string(r)
}

func main() {
	if buildReport([]string{"Smriti", "Harmanpreet"}) != "1. Smriti\n2. Harmanpreet" {
		panic("report")
	}
	if len("नमस्ते") != 18 || len([]rune("नमस्ते")) != 6 {
		panic("bytes vs runes")
	}
	if reverseRunes("héllo") != "olléh" {
		panic("reverse")
	}
	fmt.Println("all tests passed")
}` },
        { t: "Rabin-Karp search and repeated-substring check, verified against a naive loop and str.find, collisions counted, timed (the exact file that was run)", lang: "Python", src: String.raw`import random
import time
from typing import List, Optional

B = 256                 # base: one "digit" per character code (fine for ASCII text)
MOD = (1 << 61) - 1     # large prime modulus: collisions are very rare


def rabin_karp(text: str, pat: str, mod: int = MOD, stats: Optional[dict] = None,
               trace: bool = False) -> List[int]:
    """All start positions of pat in text. The window hash is updated in O(1) per step:
    remove the leftmost char's contribution, shift by B, add the new char.
    Equal hashes are VERIFIED by comparing the strings, so a collision never gives a wrong answer."""
    n, m = len(text), len(pat)
    if m == 0 or m > n:
        return list(range(n + 1)) if m == 0 else []
    high = pow(B, m - 1, mod)                 # weight of the leftmost char in the window
    hp = hw = 0
    for i in range(m):
        hp = (hp * B + ord(pat[i])) % mod
        hw = (hw * B + ord(text[i])) % mod
    out = []
    for i in range(n - m + 1):
        if trace:
            print(f"i={i} window={text[i:i+m]!r} hash={hw}" + ("  <- equals pattern hash" if hw == hp else ""))
        if hw == hp:
            if stats is not None:
                stats["hash_hits"] = stats.get("hash_hits", 0) + 1
            if text[i:i + m] == pat:
                out.append(i)
            elif stats is not None:
                stats["false"] = stats.get("false", 0) + 1
        if i + m < n:
            hw = ((hw - ord(text[i]) * high) * B + ord(text[i + m])) % mod
    return out


def naive_chars(text: str, pat: str) -> List[int]:
    """Textbook brute force, one character comparison at a time: O(n*m) worst case."""
    n, m, out = len(text), len(pat), []
    for i in range(n - m + 1):
        j = 0
        while j < m and text[i + j] == pat[j]:
            j += 1
        if j == m:
            out.append(i)
    return out


def with_find(text: str, pat: str) -> List[int]:
    """Python's built-in str.find in a loop (C code, a tuned two-way/'fastsearch' algorithm)."""
    out, i = [], text.find(pat)
    while i != -1:
        out.append(i)
        i = text.find(pat, i + 1)
    return out


def repeated_substring(s: str, L: int) -> Optional[str]:
    """Some substring of length L that occurs at least twice, else None.
    Rolling hashes of all windows go into a dict hash -> start; verify on a hit."""
    if L == 0 or L > len(s):
        return "" if L == 0 else None
    high, h = pow(B, L - 1, MOD), 0
    for i in range(L):
        h = (h * B + ord(s[i])) % MOD
    seen = {h: [0]}
    for i in range(1, len(s) - L + 1):
        h = ((h - ord(s[i - 1]) * high) * B + ord(s[i - 1 + L])) % MOD
        for j in seen.get(h, []):
            if s[j:j + L] == s[i:i + L]:
                return s[i:i + L]
        seen.setdefault(h, []).append(i)
    return None


def repeated_brute(s: str, L: int) -> bool:
    subs = [s[i:i + L] for i in range(len(s) - L + 1)]
    return len(subs) != len(set(subs))


if __name__ == "__main__":
    print("trace: find 'red' in 'the reds fred'")
    print(rabin_karp("the reds fred", "red", trace=True))

    assert rabin_karp("aaaaa", "aa") == [0, 1, 2, 3]
    assert rabin_karp("abc", "d") == [] and rabin_karp("ab", "abc") == []
    assert repeated_substring("banana", 3) == "ana" and repeated_substring("abcd", 2) is None
    rng = random.Random(4)
    trials = 2000
    for _ in range(trials):
        t = "".join(rng.choice("ab") for _ in range(rng.randint(0, 30)))
        p = "".join(rng.choice("ab") for _ in range(rng.randint(1, 4)))
        assert rabin_karp(t, p) == naive_chars(t, p) == with_find(t, p)
        assert rabin_karp(t, p, mod=7) == naive_chars(t, p)   # tiny modulus: still correct
        L = rng.randint(1, 6)
        r = repeated_substring(t, L)
        assert (r is not None) == repeated_brute(t, L)
        if r is not None:
            assert sum(t.startswith(r, k) for k in range(len(t))) >= 2   # really occurs twice
    print("3 example asserts passed;", trials, "random texts: rabin_karp == naive == str.find, repeated_substring == set of slices")

    # Why verify: count false hash matches with a small modulus
    text = "".join(rng.choice("acgt") for _ in range(100_000))
    pat = text[5000:5010]
    for mod in (101, 1_000_003, MOD):
        st = {}
        res = rabin_karp(text, pat, mod=mod, stats=st)
        print(f"mod {mod:>21,}: {st.get('hash_hits', 0):,} hash matches, {st.get('false', 0):,} false (collisions), {len(res)} real")

    # Timings: random text, and the worst case for the naive scan
    for n in (100_000, 1_000_000):
        cases = {
            "random text, m=10": ("".join(rng.choice("acgt") for _ in range(n)), None),
            "worst case 'aaa..a', pattern 'a'*99+'b'": ("a" * n, "a" * 99 + "b"),
        }
        for label, (t, p) in cases.items():
            if p is None:
                p = t[n // 2: n // 2 + 10]
            row = []
            for name, f in (("naive", naive_chars), ("rabin_karp", rabin_karp), ("str.find", with_find)):
                t0 = time.perf_counter(); r = f(t, p); dt = time.perf_counter() - t0
                row.append((name, dt, len(r)))
            assert len({c for _, _, c in row}) == 1
            print(f"n = {n:,}, {label}: " + ", ".join(f"{nm} {dt*1e3:.1f} ms" for nm, dt, _ in row) + f" ({row[0][2]} matches)")` }
      ],
      quiz: [
        { q: "In the timing run, plain <code>s += 'x'</code> was as fast as join, but adding <code>keep = out</code> inside the loop made it take 23.63 s at 10⁶. Why?", o: ["keep = out copies the string", "CPython grows a string in place only when nothing else refers to it; the second reference forces a full copy on every +=, which is O(n²) overall", "The garbage collector ran", "It is a measurement error"], a: 1, why: "Assignment does not copy; it adds a reference. With two references CPython must leave the old string intact, so += builds a new one each time." },
        { q: "Two names look identical on screen but <code>==</code> says False. What is the most likely cause?", o: ["A bug in Python", "Different Unicode forms: one uses a single é code point, the other e + a combining accent; normalise both to NFC before comparing", "Trailing newline only", "Different fonts"], a: 1, why: "Our run showed len('é') = 1 in one form and 2 in the other, and they compare unequal until normalised." },
        { q: "Why can the anagram window check a match in O(1) per step instead of comparing all 26 counts?", o: ["Because there are only 3 letters", "It keeps a running count of letters whose counts match; moving the window changes only two letters, so only their match status can change", "Python compares lists in O(1)", "It uses hashing"], a: 1, why: "Track a summary that changes only where the data changes. Comparing 26 counts per step would still be O(26n) = O(n), but the counter is cleaner and works for larger alphabets too." },
        { q: "Rabin-Karp with modulus 101 found 997 hash matches for a pattern that occurs once. Why was the answer still correct?", o: ["Because 101 is prime", "Every hash match is verified with a real string comparison, so collisions only cost time, never correctness", "Because the false matches cancel out", "It was not correct"], a: 1, why: "Equal hashes are necessary but not sufficient for equal strings. Verifying makes the algorithm exact; a large prime modulus (2⁶¹ − 1 gave 0 false matches) keeps the verification rare." },
        { q: "On 1,000,000 random letters the naive loop (61.7 ms) beat Rabin-Karp (180.0 ms). When is the rolling hash worth it?", o: ["Never in Python", "When the naive scan hits its O(n·m) worst case (3,851 ms vs 203 ms on 'aaa…ab'), and when you must compare many windows with each other, such as finding a repeated substring", "Only for patterns of length 1", "Whenever the text is longer than the pattern"], a: 1, why: "Random text lets the naive loop stop after a character or two. Adversarial text and window-to-window comparisons (duplicates, chunking) are where O(1) window hashes pay off; for plain search in Python, str.find wins." }
      ]
    },
    {
      t: "Matrix traversal: indices, boundaries, directions",
      zero: `<p>Up to now the data has been one line: an array or a string. A <b>matrix</b> (grid) is a list of rows, and most grid bugs are index bugs. This lesson is about walking a grid cleanly.</p>
<p><b>The problem.</b> A block of seats, 3 rows by 4 columns, numbered <code>[1, 2, 3, 4] / [5, 6, 7, 8] / [9, 10, 11, 12]</code>. An usher checks them in a clockwise spiral from the top-left corner. In what order?</p>
<p>Keep four <b>boundaries</b>: the top row, bottom row, left column and right column not yet visited. Walk the top row left to right, then move <code>top</code> down; walk the right column downwards, then move <code>right</code> in; and so on, until the boundaries cross. The real run:</p>
<div class="tbl"><table><thead><tr><th>side walked</th><th>boundaries before walking it</th><th>cells collected</th></tr></thead><tbody><tr><td>top row 0, left to right</td><td>top=0, bottom=2, left=0, right=3</td><td>[1, 2, 3, 4]</td></tr><tr><td>right column 3, downwards</td><td>top=1, bottom=2, left=0, right=3</td><td>[8, 12]</td></tr><tr><td>bottom row 2, right to left</td><td>top=1, bottom=2, left=0, right=2</td><td>[11, 10, 9]</td></tr><tr><td>left column 0, upwards</td><td>top=1, bottom=1, left=0, right=2</td><td>[5]</td></tr><tr><td>top row 1, left to right</td><td>top=1, bottom=1, left=1, right=2</td><td>[6, 7]</td></tr><tr><td>right column 2, downwards</td><td>top=2, bottom=1, left=1, right=2</td><td>nothing (range is empty)</td></tr><tr><td>left column 1, upwards</td><td>top=2, bottom=1, left=1, right=1</td><td>nothing (range is empty)</td></tr><tr><td>loop ends (top &gt; bottom)</td><td>top=2, bottom=1, left=2, right=1</td><td></td></tr></tbody></table></div>
<p>Order: <b>[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]</b>. Every seat is visited exactly once, so the cost is O(rows × cols). The figure shows the same order on the grid.</p>
<div class="callout key"><b>The idea in one line:</b> a grid cell is a pair (row, column); write down what your loop variables mean (boundaries, directions, visited cells) and check every index against the grid's bounds before you use it.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 404" role="img" aria-label="A 3 by 4 block of seats walked in a clockwise spiral by shrinking four boundaries"><g data-s="1"><text class="t-s" x="56" y="92.0" text-anchor="end">row 0</text><rect class="n" x="70" y="56" width="72" height="64" rx="6"/><text class="t-l" x="106.0" y="94.0" text-anchor="middle">1</text><rect class="n" x="148" y="56" width="72" height="64" rx="6"/><text class="t-l" x="184.0" y="94.0" text-anchor="middle">2</text><rect class="n" x="226" y="56" width="72" height="64" rx="6"/><text class="t-l" x="262.0" y="94.0" text-anchor="middle">3</text><rect class="n" x="304" y="56" width="72" height="64" rx="6"/><text class="t-l" x="340.0" y="94.0" text-anchor="middle">4</text><text class="t-s" x="56" y="162.0" text-anchor="end">row 1</text><rect class="n" x="70" y="126" width="72" height="64" rx="6"/><text class="t-l" x="106.0" y="164.0" text-anchor="middle">5</text><rect class="n" x="148" y="126" width="72" height="64" rx="6"/><text class="t-l" x="184.0" y="164.0" text-anchor="middle">6</text><rect class="n" x="226" y="126" width="72" height="64" rx="6"/><text class="t-l" x="262.0" y="164.0" text-anchor="middle">7</text><rect class="n" x="304" y="126" width="72" height="64" rx="6"/><text class="t-l" x="340.0" y="164.0" text-anchor="middle">8</text><text class="t-s" x="56" y="232.0" text-anchor="end">row 2</text><rect class="n" x="70" y="196" width="72" height="64" rx="6"/><text class="t-l" x="106.0" y="234.0" text-anchor="middle">9</text><rect class="n" x="148" y="196" width="72" height="64" rx="6"/><text class="t-l" x="184.0" y="234.0" text-anchor="middle">10</text><rect class="n" x="226" y="196" width="72" height="64" rx="6"/><text class="t-l" x="262.0" y="234.0" text-anchor="middle">11</text><rect class="n" x="304" y="196" width="72" height="64" rx="6"/><text class="t-l" x="340.0" y="234.0" text-anchor="middle">12</text><text class="t-s" x="106.0" y="46" text-anchor="middle">col 0</text><text class="t-s" x="184.0" y="46" text-anchor="middle">col 1</text><text class="t-s" x="262.0" y="46" text-anchor="middle">col 2</text><text class="t-s" x="340.0" y="46" text-anchor="middle">col 3</text></g><g data-s="2"><rect class="n-ai" x="70" y="56" width="72" height="64" rx="6"/><text class="t-l" x="106.0" y="94.0" text-anchor="middle">1</text><text class="t-n" x="76" y="71">#1</text><rect class="n-ai" x="148" y="56" width="72" height="64" rx="6"/><text class="t-l" x="184.0" y="94.0" text-anchor="middle">2</text><text class="t-n" x="154" y="71">#2</text><path class="ar" d="M124.0 88.0 L166.0 88.0"/><rect class="n-ai" x="226" y="56" width="72" height="64" rx="6"/><text class="t-l" x="262.0" y="94.0" text-anchor="middle">3</text><text class="t-n" x="232" y="71">#3</text><path class="ar" d="M202.0 88.0 L244.0 88.0"/><rect class="n-ai" x="304" y="56" width="72" height="64" rx="6"/><text class="t-l" x="340.0" y="94.0" text-anchor="middle">4</text><text class="t-n" x="310" y="71">#4</text><path class="ar" d="M280.0 88.0 L322.0 88.0"/><text class="t-b" x="420" y="28">top row 0, left to right</text><text class="t-n" x="420" y="45">[1, 2, 3, 4]</text><text class="t-s" x="420" y="59">before: top=0, bottom=2, left=0, right=3</text></g><g data-s="3"><rect class="n-ai" x="304" y="126" width="72" height="64" rx="6"/><text class="t-l" x="340.0" y="164.0" text-anchor="middle">8</text><text class="t-n" x="310" y="141">#5</text><path class="ar" d="M340.0 104.0 L340.0 142.0"/><rect class="n-ai" x="304" y="196" width="72" height="64" rx="6"/><text class="t-l" x="340.0" y="234.0" text-anchor="middle">12</text><text class="t-n" x="310" y="211">#6</text><path class="ar" d="M340.0 174.0 L340.0 212.0"/><text class="t-b" x="420" y="80">right column 3, downwards</text><text class="t-n" x="420" y="97">[8, 12]</text><text class="t-s" x="420" y="111">before: top=1, bottom=2, left=0, right=3</text></g><g data-s="4"><rect class="n-ai" x="226" y="196" width="72" height="64" rx="6"/><text class="t-l" x="262.0" y="234.0" text-anchor="middle">11</text><text class="t-n" x="232" y="211">#7</text><path class="ar" d="M322.0 228.0 L280.0 228.0"/><rect class="n-ai" x="148" y="196" width="72" height="64" rx="6"/><text class="t-l" x="184.0" y="234.0" text-anchor="middle">10</text><text class="t-n" x="154" y="211">#8</text><path class="ar" d="M244.0 228.0 L202.0 228.0"/><rect class="n-ai" x="70" y="196" width="72" height="64" rx="6"/><text class="t-l" x="106.0" y="234.0" text-anchor="middle">9</text><text class="t-n" x="76" y="211">#9</text><path class="ar" d="M166.0 228.0 L124.0 228.0"/><text class="t-b" x="420" y="132">bottom row 2, right to left</text><text class="t-n" x="420" y="149">[11, 10, 9]</text><text class="t-s" x="420" y="163">before: top=1, bottom=2, left=0, right=2</text></g><g data-s="5"><rect class="n-ai" x="70" y="126" width="72" height="64" rx="6"/><text class="t-l" x="106.0" y="164.0" text-anchor="middle">5</text><text class="t-n" x="76" y="141">#10</text><path class="ar" d="M106.0 212.0 L106.0 174.0"/><text class="t-b" x="420" y="184">left column 0, upwards</text><text class="t-n" x="420" y="201">[5]</text><text class="t-s" x="420" y="215">before: top=1, bottom=1, left=0, right=2</text></g><g data-s="6"><rect class="n-ai" x="148" y="126" width="72" height="64" rx="6"/><text class="t-l" x="184.0" y="164.0" text-anchor="middle">6</text><text class="t-n" x="154" y="141">#11</text><path class="ar" d="M124.0 158.0 L166.0 158.0"/><rect class="n-ai" x="226" y="126" width="72" height="64" rx="6"/><text class="t-l" x="262.0" y="164.0" text-anchor="middle">7</text><text class="t-n" x="232" y="141">#12</text><path class="ar" d="M202.0 158.0 L244.0 158.0"/><text class="t-b" x="420" y="236">top row 1, left to right</text><text class="t-n" x="420" y="253">[6, 7]</text><text class="t-s" x="420" y="267">before: top=1, bottom=1, left=1, right=2</text></g><g data-s="7"><text class="t-b" x="420" y="288">right col 2, left col 1: nothing</text><text class="t-n" x="420" y="305">top=2 &gt; bottom=1: loop ends</text></g><g data-s="8"><rect class="n-ok" x="20" y="326" width="690" height="40" rx="10"/><text class="t-b" x="365" y="351" text-anchor="middle">order: [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]</text><text class="t-s" x="365" y="388" text-anchor="middle">every seat visited exactly once: O(rows × cols)</text></g></svg>`, steps: ["A block of seats, 3 rows by 4 columns, numbered 1 to 12. The usher walks them in a clockwise spiral. Four boundaries track the rows and columns not yet visited: top=0, bottom=2, left=0, right=3.", "Walk the top row 0 left to right: 1, 2, 3, 4. Then move top down to 1.", "Walk the right column 3 downwards, from top=1 to bottom=2: 8, 12. Then move right in to 2.", "Walk the bottom row 2 right to left: 11, 10, 9. Then move bottom up to 1.", "Walk the left column 0 upwards: only 5, since top=1 and bottom=1. Then move left in to 1.", "The next lap: top row 1, left to right from column 1 to 2: 6, 7. Then top becomes 2.", "Right column 2 and left column 1 now have empty ranges, so nothing is added. top=2 > bottom=1, so the loop ends.", "The order is [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]. Every seat is visited exactly once, so the cost is O(rows × cols)."], cap: "The 3 × 4 seat block from the real run: four boundaries shrink after each side is walked, giving the spiral order (#1 to #12)." },
      how: `<h4>Indexing basics</h4>
<p><code>m[r][c]</code> is row r, column c. <code>rows = len(m)</code>, <code>cols = len(m[0])</code> (check <code>m</code> is not empty first). Rows go down, columns go right. A cell can also be stored as a single number <code>r * cols + c</code>, and recovered with <code>divmod(i, cols)</code>; useful for visited arrays or union-find later.</p>
<h4>Why the spiral needs two extra checks</h4>
<p>After walking the top row and right column, the code checks <code>top &lt;= bottom</code> before walking the bottom row, and <code>left &lt;= right</code> before walking the left column. On a single row or column, without these checks, the same cells would be walked twice in reverse. The test <code>spiral([[1], [2], [3]])</code> covers it.</p>
<h4>Directions and bounds</h4>
<p>For "neighbours" problems, list the moves once, <code>DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]</code> (up, down, left, right; add the four diagonals for 8 directions), and test <code>0 &lt;= nr &lt; rows and 0 &lt;= nc &lt; cols</code> before reading a neighbour. Real run of <code>region_size</code> on a seat map where 1 means sold, <code>[1, 1, 0, 0] / [0, 1, 0, 1] / [1, 1, 0, 1]</code>, starting from the top-left seat with an explicit stack:</p>
<div class="tbl"><table><thead><tr><th>pop cell</th><th>new same-value neighbours pushed</th><th>stack after</th></tr></thead><tbody><tr><td>(0, 0)</td><td>(0, 1)</td><td>(0, 1)</td></tr><tr><td>(0, 1)</td><td>(1, 1)</td><td>(1, 1)</td></tr><tr><td>(1, 1)</td><td>(2, 1)</td><td>(2, 1)</td></tr><tr><td>(2, 1)</td><td>(2, 0)</td><td>(2, 0)</td></tr><tr><td>(2, 0)</td><td>none</td><td>empty</td></tr></tbody></table></div>
<p>The connected block of sold seats has <b>5</b> cells. Graph traversal in general (BFS, DFS, shortest paths on grids) is Core 2, lesson 7; here the point is the bounds check and the <code>seen</code> set that stops cells being visited twice.</p>
<h4>Rotating a square matrix in place</h4>
<p>Rotate 90° clockwise = <b>transpose</b> (swap <code>m[r][c]</code> with <code>m[c][r]</code>, which mirrors across the diagonal) then reverse each row. Real intermediate states:</p>
<div class="worked"><b>start</b><br>[1, 2, 3]<br>[4, 5, 6]<br>[7, 8, 9]<br><b>after transpose</b><br>[1, 4, 7]<br>[2, 5, 8]<br>[3, 6, 9]<br><b>after reversing each row</b><br>[7, 4, 1]<br>[8, 5, 2]<br>[9, 6, 3]</div>
<h4>When to recognise it</h4>
<p><i>Grid, board, image, seats, pixels, islands, spiral, rotate, neighbours, flood fill.</i> Decide first: 4 or 8 directions? Can you modify the input to mark visited cells, or do you need a <code>seen</code> set?</p>
<div class="worked"><b>Real run of the code below:</b><br><code>6 examples and 2000 random grids: fast == brute force</code></div>`,
      deep: `<h4>The aliasing trap</h4>
<p><code>[[0] * 3] * 2</code> looks like a 2 × 3 grid of zeros, but both rows are the <i>same</i> list. Real output after setting <code>g[0][0] = 1</code>: <code>[[1, 0, 0], [1, 0, 0]]</code>. Both rows changed. The correct form builds a new row each time: <code>[[0] * 3 for _ in range(2)]</code> gives <code>[[1, 0, 0], [0, 0, 0]]</code>.</p>
<h4>Recursion depth</h4>
<p>A recursive flood fill on a 1,000 × 1,000 grid can recurse a million levels deep, but Python's default limit here is <code>sys.getrecursionlimit()</code> = 1000. That is why <code>region_size</code> uses an explicit stack. Raising the limit is possible but can crash the interpreter on a deep enough grid; an explicit stack or queue is the safe answer.</p>
<h4>Row order vs column order, measured</h4>
<p>Summing every cell of an N × N grid, row by row versus column by column:</p>
<div class="tbl"><table><thead><tr><th>N</th><th>Python lists, by rows</th><th>Python lists, by columns</th><th>NumPy, by rows</th><th>NumPy, by columns</th></tr></thead><tbody><tr><td><b>500</b></td><td>6.01 ms</td><td>7.29 ms</td><td>0.331 ms</td><td>0.396 ms</td></tr><tr><td><b>1,000</b></td><td>25.7 ms</td><td>37.6 ms</td><td>0.629 ms</td><td>0.973 ms</td></tr><tr><td><b>2,000</b></td><td>96.9 ms</td><td>171.4 ms</td><td>2.23 ms</td><td>5.38 ms</td></tr></tbody></table></div>
<p>Same O(N²) work, different constants. Each row's data sits together in memory, so walking along a row reads memory in order; in pure Python an even bigger part of the gap is that the row loop looks up <code>g[r]</code> once per row instead of once per cell. Rows were 1.8× faster than columns at N = 2,000. NumPy was much faster either way because each row or column sum runs in compiled code. In an interview, mention it only if asked about performance; correctness and clear indices come first.</p>
<h4>What interviewers probe</h4>
<ul>
<li><b>Empty and degenerate grids:</b> <code>[]</code>, <code>[[]]</code>, one row, one column.</li>
<li><b>Non-square</b> grids for spiral; rotation in place only works for square ones.</li>
<li><b>Space:</b> marking visited cells in the input saves memory but destroys it; say so and ask if allowed.</li>
</ul>
<h4>Updating a grid in place: keep the old state next to the new</h4>
<p>The aliasing trap above has a cheap fix when you may not allocate a second grid: store both states inside the grid. Two common problems use it.</p>
<p><b>Set Matrix Zeroes</b> (LeetCode 73): if a cell is 0, set its whole row and column to 0. Zeroing at once is wrong, because the new zeros then trigger more rows and columns. A copy, or a set of rows and a set of columns, costs extra memory. The O(1) version uses <b>row 0 and column 0 as the marker lists</b>: a zero at (i, j) sets m[i][0] and m[0][j] to 0. Row 0 and column 0 are overwritten by these marks, so first remember in two booleans whether they held a zero themselves. Real run: <code>[[1,1,1,1],[1,0,1,1],[1,1,1,0]]</code> → <code>[[1,0,1,0],[0,0,0,0],[0,0,0,0]]</code>.</p>
<p><b>Game of Life</b> (LeetCode 289): every cell's next state depends on its 8 neighbours' current states. Writing new values directly means later cells read a mix of old and new. Use <b>bit 0 for "now" and bit 1 for "next"</b>: pass 1 reads only <code>cell &amp; 1</code> and sets bit 1 where the cell will live; pass 2 shifts every cell right by one. Real run on a "blinker", a horizontal bar of three live cells that should turn vertical:</p>
<div class="worked"><code>start          ... / ### / ...</code><br><code>after pass 1   [[0,2,0],[1,3,1],[0,2,0]]   (2 = dead now, alive next; 3 = alive now and next; 1 = alive now, dead next)</code><br><code>after pass 2   .#. / .#. / .#.             (matches the copy-based version)</code><br><code>naive in place .## / #.# / ...             (wrong: later cells saw already-updated neighbours)</code></div>
<p>Both in-place versions matched copy-based versions on 2,000 random grids. <b>Use it when</b> the interviewer asks for O(1) extra memory or the grid is huge. Otherwise the copy is clearer and harder to get wrong; say that first. It is the same idea as the sign marking in lesson 2: hide one extra bit of information in a value you already have.</p>`,
      prod: `<ul>
<li><b>Images</b> are grids of pixels: flood fill is the paint-bucket tool, and rotations are transposes plus reversals. In practice you use NumPy or an image library.</li>
<li><b>Seat maps, pitch heatmaps, game boards</b> are grids; neighbour checks with a <code>DIRS</code> list keep the code short.</li>
<li><b>Large grids</b>: prefer NumPy arrays over lists of lists, and avoid Python-level loops over every cell.</li>
</ul>
<div class="callout warn"><b>Pitfall:</b> <code>[[0] * cols] * rows</code>. Every row is the same list, as the real output above shows. Use a list comprehension.</div>
<div class="say"><b>Say it in an interview:</b> "I keep four boundaries and walk top row, right column, bottom row, left column, shrinking after each; the two extra checks stop a single row or column being walked twice. Every cell is visited once, so O(rows × cols) time and O(1) extra space apart from the output."</div>
<p><b>Next:</b> every "sort first" in this module called <code>sorted()</code>. The last lesson opens that box: the three sorting algorithms an interviewer may ask you to write by hand.</p>`,
      code: [{ t: "Spiral, rotate and region size, with a brute-force spiral and stress test (the exact file that was run)", lang: "Python", src: String.raw`import random
from typing import List

Grid = List[List[int]]
DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]        # up, down, left, right


def spiral(m: Grid) -> List[int]:
    """Clockwise spiral. Four boundaries shrink inward after each side is walked. O(rows * cols)."""
    out = []
    if not m:
        return out
    top, bottom, left, right = 0, len(m) - 1, 0, len(m[0]) - 1
    while top <= bottom and left <= right:
        for c in range(left, right + 1):        # top row, left to right
            out.append(m[top][c])
        top += 1
        for r in range(top, bottom + 1):        # right column, downwards
            out.append(m[r][right])
        right -= 1
        if top <= bottom:                       # a bottom row is left
            for c in range(right, left - 1, -1):
                out.append(m[bottom][c])
            bottom -= 1
        if left <= right:                       # a left column is left
            for r in range(bottom, top - 1, -1):
                out.append(m[r][left])
            left += 1
    return out


def rotate(m: Grid) -> None:
    """Rotate a square matrix 90 degrees clockwise in place: transpose, then reverse each row."""
    n = len(m)
    for r in range(n):
        for c in range(r + 1, n):
            m[r][c], m[c][r] = m[c][r], m[r][c]
    for row in m:
        row.reverse()


def region_size(g: Grid, r0: int, c0: int) -> int:
    """Cells connected to (r0, c0) with the same value, moving up/down/left/right.
    Iterative with an explicit stack, so a big grid cannot hit Python's recursion limit."""
    rows, cols, want = len(g), len(g[0]), g[r0][c0]
    seen, stack = {(r0, c0)}, [(r0, c0)]
    while stack:
        r, c = stack.pop()
        for dr, dc in DIRS:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen and g[nr][nc] == want:
                seen.add((nr, nc))
                stack.append((nr, nc))
    return len(seen)


def spiral_brute(m: Grid) -> List[int]:
    """Walk like a robot: go straight, turn right when the next cell is outside or already visited."""
    if not m:
        return []
    rows, cols = len(m), len(m[0])
    turn = [(0, 1), (1, 0), (0, -1), (-1, 0)]
    seen, out, r, c, d = set(), [], 0, 0, 0
    for _ in range(rows * cols):
        out.append(m[r][c]); seen.add((r, c))
        nr, nc = r + turn[d][0], c + turn[d][1]
        if not (0 <= nr < rows and 0 <= nc < cols) or (nr, nc) in seen:
            d = (d + 1) % 4
            nr, nc = r + turn[d][0], c + turn[d][1]
        r, c = nr, nc
    return out


if __name__ == "__main__":
    seats = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]
    assert spiral(seats) == [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]
    assert spiral([[1], [2], [3]]) == [1, 2, 3]            # single column
    assert spiral([]) == []
    sq = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
    rotate(sq)
    assert sq == [[7, 4, 1], [8, 5, 2], [9, 6, 3]]
    sold = [[1, 1, 0, 0], [0, 1, 0, 1], [1, 1, 0, 1]]
    assert region_size(sold, 0, 0) == 5 and region_size(sold, 1, 3) == 2
    rng = random.Random(10)
    trials = 2000
    for _ in range(trials):
        R, C = rng.randint(1, 6), rng.randint(1, 6)
        m = [[rng.randint(0, 9) for _ in range(C)] for _ in range(R)]
        assert spiral(m) == spiral_brute(m)
        n = rng.randint(1, 5)
        sqm = [[rng.randint(0, 9) for _ in range(n)] for _ in range(n)]
        want = [list(row) for row in zip(*sqm[::-1])]       # the well-known one-liner
        rotate(sqm)
        assert sqm == want
    print("6 examples and", trials, "random grids: fast == brute force")` },
        { t: "Set Matrix Zeroes and Game of Life in place, checked against copy-based versions on 2,000 random grids (real output at the end)", lang: "Python", src: String.raw`import copy
import random


def set_zeroes(m):
    """LeetCode 73 in O(1) extra memory: row 0 and column 0 store the 'zero this' marks."""
    R, C = len(m), len(m[0])
    row0 = any(m[0][j] == 0 for j in range(C))   # row 0 and col 0 are about to be overwritten,
    col0 = any(m[i][0] == 0 for i in range(R))   # so remember their own state first
    for i in range(1, R):
        for j in range(1, C):
            if m[i][j] == 0:
                m[i][0] = 0; m[0][j] = 0
    for i in range(1, R):
        for j in range(1, C):
            if m[i][0] == 0 or m[0][j] == 0:
                m[i][j] = 0
    if row0:
        for j in range(C): m[0][j] = 0
    if col0:
        for i in range(R): m[i][0] = 0


def set_zeroes_copy(m):                          # reference: read a copy, write the original
    R, C = len(m), len(m[0])
    rows = {i for i in range(R) for j in range(C) if m[i][j] == 0}
    cols = {j for i in range(R) for j in range(C) if m[i][j] == 0}
    return [[0 if i in rows or j in cols else m[i][j] for j in range(C)] for i in range(R)]


def live_neighbours(g, i, j, mask):
    R, C = len(g), len(g[0])
    return sum(g[x][y] & mask for x in range(max(0, i - 1), min(R, i + 2))
               for y in range(max(0, j - 1), min(C, j + 2)) if (x, y) != (i, j))


def life_inplace(g):
    """LeetCode 289. Bit 0 = state now, bit 1 = state next. Neighbours read bit 0 only."""
    R, C = len(g), len(g[0])
    for i in range(R):
        for j in range(C):
            n = live_neighbours(g, i, j, 1)
            if n == 3 or (g[i][j] & 1 and n == 2):
                g[i][j] |= 2                      # alive next round
    for i in range(R):
        for j in range(C):
            g[i][j] >>= 1                         # next becomes now


def life_copy(g):
    old = copy.deepcopy(g)
    return [[1 if (n := live_neighbours(old, i, j, 1)) == 3 or (old[i][j] and n == 2) else 0
             for j in range(len(g[0]))] for i in range(len(g))]


def life_naive_inplace(g):                        # the aliasing bug: writes over cells still to be read
    for i in range(len(g)):
        for j in range(len(g[0])):
            n = live_neighbours(g, i, j, 1)
            g[i][j] = 1 if n == 3 or (g[i][j] and n == 2) else 0


def show(g):
    return " / ".join("".join("#" if v & 1 else "." for v in row) for row in g)


if __name__ == "__main__":
    m = [[1, 1, 1, 1], [1, 0, 1, 1], [1, 1, 1, 0]]
    set_zeroes(m)
    print("set zeroes:", m)
    blinker = [[0, 0, 0], [1, 1, 1], [0, 0, 0]]
    g = copy.deepcopy(blinker)
    R, C = 3, 3
    for i in range(R):
        for j in range(C):
            n = live_neighbours(g, i, j, 1)
            if n == 3 or (g[i][j] & 1 and n == 2): g[i][j] |= 2
    print("after pass 1 (now | next<<1):", g)
    for row in g:
        for j in range(C): row[j] >>= 1
    print("blinker", show(blinker), "-> in place with 2 bits:", show(g), "| copy-based:", show(life_copy(blinker)))
    b = copy.deepcopy(blinker); life_naive_inplace(b)
    print("naive in place (no extra bit):", show(b))
    rng = random.Random(7)
    for _ in range(2000):
        R, C = rng.randint(1, 7), rng.randint(1, 7)
        m = [[rng.choice([0, 1, 1, 2, 3]) for _ in range(C)] for _ in range(R)]
        want = set_zeroes_copy(m); set_zeroes(m); assert m == want
        g = [[rng.randint(0, 1) for _ in range(C)] for _ in range(R)]
        want = life_copy(g); life_inplace(g); assert g == want
    print("2000 random grids: both in-place versions match the copy-based versions")` }],
      quiz: [
        { q: "<code>g = [[0] * 3] * 2; g[0][0] = 1</code>. What is g?", o: ["[[1, 0, 0], [0, 0, 0]]", "[[1, 0, 0], [1, 0, 0]], because both rows are the same list object", "An error", "[[1, 1, 1], [0, 0, 0]]"], a: 1, why: "Multiplying a list of lists copies references, not rows. Our run printed [[1, 0, 0], [1, 0, 0]]." },
        { q: "Why does the spiral check <code>top &lt;= bottom</code> before walking the bottom row?", o: ["Style", "On a grid with a single remaining row, the bottom row is the row just walked; without the check it would be added again in reverse", "To avoid negative indices", "It is not needed"], a: 1, why: "After top += 1, the remaining rows may be empty. The single-column test spiral([[1], [2], [3]]) fails without these checks." },
        { q: "Why use an explicit stack instead of recursion for flood fill on a large grid?", o: ["It is faster to type", "Python's recursion limit here is 1000 frames, and a fill can go one level deeper per cell; a stack on the heap has no such limit", "Recursion is not allowed in interviews", "Stacks use less time per step"], a: 1, why: "A snake-shaped region of a million cells would need a million nested calls. An explicit stack holds the same information as data." },
        { q: "In-place Game of Life stores 'now' in bit 0 and 'next' in bit 1. What does a cell value of 2 mean after the first pass?", o: ["Alive now and next", "Dead now, alive next", "Alive now, dead next", "Two live neighbours"], a: 1, why: "2 is binary 10: bit 0 (now) is 0, bit 1 (next) is 1. Neighbours read only cell & 1, so the mark does not disturb the counts; pass 2 shifts it into place." }
      ]
    },
    {
      t: "Sorting algorithms by hand: merge sort, quicksort and counting sort",
      zero: `<p>Every "sort first" in this module so far called <code>sorted()</code>. Some interviewers take it away: "sort this without the built-in", "count how many pairs are out of order", "sort an array of 0s, 1s and 2s in one pass". Here is the real output of this lesson's merge sort on a small problem. Two judges rank the same six players. Judge A's order is simply players 1 to 6; judge B's ranks for those players, in the same order, are <code>[3, 1, 5, 2, 6, 4]</code>. On how many pairs of players do the judges disagree?</p>
<pre class="snip">    merge [1] + [5] -&gt; [1, 5]   cross inversions 0
  merge [3] + [1, 5] -&gt; [1, 3, 5]   cross inversions 1
    merge [6] + [4] -&gt; [4, 6]   cross inversions 1
  merge [2] + [4, 6] -&gt; [2, 4, 6]   cross inversions 0
merge [1, 3, 5] + [2, 4, 6] -&gt; [1, 2, 3, 4, 5, 6]   cross inversions 3
sorted [1, 2, 3, 4, 5, 6] inversions 5 brute 5</pre>
<p><b>Merge sort</b> splits the list in half until every piece has one item, then <b>merges</b> sorted pieces back together, always taking the smaller front item. When it takes an item from the right piece while items are still waiting on the left, that item jumps ahead of all of them. Each jump is one <b>inversion</b>: a pair that was in the wrong order. The jumps add up to <b>5</b>, and a brute force that checks all 15 pairs agrees: the judges disagree on 5 of 15 pairs.</p>
<p>This lesson builds three sorts by hand, with traces, tests against <code>sorted()</code> and real timings: merge sort (and inversion counting), quicksort with a 3-way partition (which is also LeetCode 75 Sort Colors), and counting sort.</p>
<div class="callout key"><b>The idea in one line:</b> merge sort is "split, sort each half, merge" in O(n log n), and the merge can count out-of-order pairs for free; quicksort is "partition around a pivot, recurse", fast if the pivot is random; counting sort skips comparisons entirely when keys are small integers.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="Merge sort on [3, 1, 5, 2, 6, 4], splitting down to single items and merging back up while counting inversions"><g data-s="1"><rect class="n" x="277" y="26" width="166" height="28" rx="8"/><text class="t-m" x="360" y="45" text-anchor="middle">[3, 1, 5, 2, 6, 4]</text><text class="t-s" x="360" y="16" text-anchor="middle">judge B's rank for judge A's players 1 to 6</text></g><g data-s="2"><path class="ar-d" d="M330 54 L215 86"/><path class="ar-d" d="M390 54 L505 86"/><rect class="n" x="154" y="86" width="92" height="28" rx="8"/><text class="t-m" x="200" y="105" text-anchor="middle">[3, 1, 5]</text><rect class="n" x="474" y="86" width="92" height="28" rx="8"/><text class="t-m" x="520" y="105" text-anchor="middle">[2, 6, 4]</text><text class="t-s" x="360" y="105" text-anchor="middle">split in half</text></g><g data-s="3"><path class="ar-d" d="M180 114 L115 146"/><path class="ar-d" d="M200 114 L190 146"/><path class="ar-d" d="M220 114 L265 146"/><path class="ar-d" d="M500 114 L455 146"/><path class="ar-d" d="M520 114 L530 146"/><path class="ar-d" d="M540 114 L605 146"/><rect class="n" x="89" y="146" width="43" height="28" rx="8"/><text class="t-m" x="110" y="165" text-anchor="middle">[3]</text><rect class="n" x="169" y="146" width="43" height="28" rx="8"/><text class="t-m" x="190" y="165" text-anchor="middle">[1]</text><rect class="n" x="249" y="146" width="43" height="28" rx="8"/><text class="t-m" x="270" y="165" text-anchor="middle">[5]</text><rect class="n" x="429" y="146" width="43" height="28" rx="8"/><text class="t-m" x="450" y="165" text-anchor="middle">[2]</text><rect class="n" x="509" y="146" width="43" height="28" rx="8"/><text class="t-m" x="530" y="165" text-anchor="middle">[6]</text><rect class="n" x="589" y="146" width="43" height="28" rx="8"/><text class="t-m" x="610" y="165" text-anchor="middle">[4]</text><text class="t-s" x="360" y="165" text-anchor="middle">until 1 item each</text></g><g data-s="4"><path class="ar" d="M190 174 L225 216"/><path class="ar" d="M270 174 L235 216"/><path class="ar" d="M530 174 L565 216"/><path class="ar" d="M610 174 L575 216"/><rect class="n-ai" x="196" y="216" width="67" height="28" rx="8"/><text class="t-m" x="230" y="235" text-anchor="middle">[1, 5]</text><rect class="n-ai" x="536" y="216" width="67" height="28" rx="8"/><text class="t-m" x="570" y="235" text-anchor="middle">[4, 6]</text><text class="t-n" x="300" y="235" text-anchor="start">+0</text><text class="t-n" x="625" y="235" text-anchor="start">+1</text></g><g data-s="5"><path class="ar" d="M110 174 L160 286"/><path class="ar" d="M230 244 L180 286"/><path class="ar" d="M450 174 L500 286"/><path class="ar" d="M570 244 L520 286"/><rect class="n-ai" x="124" y="286" width="92" height="28" rx="8"/><text class="t-m" x="170" y="305" text-anchor="middle">[1, 3, 5]</text><rect class="n-ai" x="464" y="286" width="92" height="28" rx="8"/><text class="t-m" x="510" y="305" text-anchor="middle">[2, 4, 6]</text><text class="t-n" x="230" y="305" text-anchor="start">+1</text><text class="t-n" x="570" y="305" text-anchor="start">+0</text></g><g data-s="6"><path class="ar" d="M170 314 L340 356"/><path class="ar" d="M510 314 L380 356"/><rect class="n-ok" x="277" y="356" width="166" height="28" rx="8"/><text class="t-m" x="360" y="375" text-anchor="middle">[1, 2, 3, 4, 5, 6]</text><text class="t-n" x="360" y="406" text-anchor="middle">+3: 2 passes 3 and 5 (+2), 4 passes 5 (+1)</text></g><g data-s="7"><rect class="n-ok" x="150" y="422" width="420" height="34" rx="8"/><text class="t-b" x="360" y="444" text-anchor="middle">0 + 1 + 1 + 0 + 3 = 5 inversions · brute force over 15 pairs: 5</text></g></svg>`, steps: ["Judge B's ranks for players 1 to 6 (judge A's order): [3, 1, 5, 2, 6, 4]. Sorting them and counting how many pairs are out of order tells us how much the judges disagree.", "Merge sort first splits the list in half: [3, 1, 5] and [2, 6, 4].", "It keeps splitting until every piece has one item. A one-item list is already sorted.", "Now merge back up. [1] + [5] gives [1, 5] with no jumps. [6] + [4] gives [4, 6]: 4 jumps ahead of 6, one inversion.", "[3] + [1, 5]: 1 jumps ahead of 3 (+1), giving [1, 3, 5]. [2] + [4, 6] needs no jumps: [2, 4, 6].", "The last merge: 2 jumps ahead of the two waiting items 3 and 5 (+2), then 4 jumps ahead of 5 (+1). Result [1, 2, 3, 4, 5, 6], 3 cross inversions.", "Total 0 + 1 + 1 + 0 + 3 = 5 inversions, the same as a brute force over all 15 pairs, but in O(n log n) instead of O(n²)."], cap: "Merge sort on the judges' real ranking: split down to single items, merge back up, and count every jump of a right-hand item past waiting left-hand items: 5 inversions." },
      how: `<h4>Merge sort, step by step</h4>
<p>The whole idea: a list of 0 or 1 items is sorted; otherwise sort the left half and the right half (by the same function), then merge them. The merge walks two pointers (lesson 3), one per half, and appends the smaller front item. On a tie it takes the left item (<code>&lt;=</code>), so equal items keep their original order: merge sort is <b>stable</b>.</p>
<p>Cost: the list is halved about log₂ n times, and each level of merges touches all n items once, so O(n log n) in the best and the worst case. It needs O(n) extra memory for the merged lists.</p>
<h4>Counting inversions inside the merge</h4>
<p>When the merge takes <code>right[j]</code> while <code>left[i:]</code> is still waiting, every waiting item is bigger than right[j] and stood before it in the original list. That is <code>len(left) - i</code> inversions in one step. Pairs inside each half were already counted by the recursive calls, so nothing is missed or double-counted. In the final merge of the trace, 2 overtakes 3 and 5 (+2) and 4 overtakes 5 (+1).</p>
<h4>Partitioning: the Dutch national flag</h4>
<p>Quicksort's core is a <b>partition</b>: pick a value, the <b>pivot</b>, and rearrange the list so smaller items come first and bigger items last. A <b>3-way</b> partition also gathers the items equal to the pivot in the middle. With pivot 1 it solves Sort Colors (0s, 1s and 2s), known as the Dutch national flag problem after the flag's three bands. Three pointers keep four zones: before <code>lt</code> smaller, from <code>lt</code> up to <code>i</code> equal, from <code>i</code> to <code>gt</code> not yet seen, after <code>gt</code> bigger. Real trace on <code>[2, 0, 2, 1, 1, 0]</code>:</p>
<div class="tbl"><table><thead><tr><th>lt</th><th>i</th><th>gt</th><th>list before the step</th><th>item</th><th>action</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>5</td><td>[2, 0, 2, 1, 1, 0]</td><td>2</td><td>&gt; 1: swap with position gt, gt − 1</td></tr><tr><td>0</td><td>0</td><td>4</td><td>[0, 0, 2, 1, 1, 2]</td><td>0</td><td>&lt; 1: swap with position lt, lt + 1, i + 1</td></tr><tr><td>1</td><td>1</td><td>4</td><td>[0, 0, 2, 1, 1, 2]</td><td>0</td><td>&lt; 1: swap to the front</td></tr><tr><td>2</td><td>2</td><td>4</td><td>[0, 0, 2, 1, 1, 2]</td><td>2</td><td>&gt; 1: swap to the back</td></tr><tr><td>2</td><td>2</td><td>3</td><td>[0, 0, 1, 1, 2, 2]</td><td>1</td><td>equal: i + 1</td></tr><tr><td>2</td><td>3</td><td>3</td><td>[0, 0, 1, 1, 2, 2]</td><td>1</td><td>equal: i + 1, done</td></tr></tbody></table></div>
<p>One pass, no extra memory. The subtle line: after swapping a big item to the back, do <b>not</b> advance <code>i</code>, because the item that came from the back has not been looked at yet (row 1: the 0 that arrives is handled in row 2).</p>
<h4>Quicksort = partition, then recurse</h4>
<p>Partition around a pivot, then sort the "smaller" zone and the "bigger" zone the same way; the "equal" zone is already in its final place. With a <b>random</b> pivot the zones are balanced on average, giving expected O(n log n). The code sorts in place and always pushes the larger zone for later while working on the smaller one, so the list of pending zones stays O(log n) long.</p>
<h4>Counting sort: no comparisons at all</h4>
<p>If every key is a small integer in 0..k−1, count how often each key appears, turn the counts into start positions with a running total (the prefix sums of lesson 5), then place each record at its key's next free position. Six players sorted by yellow cards (0 to 3): Ali 3, Ben 1, Cy 3, Dev 0, Eli 1, Fay 2. Real output:</p>
<pre class="snip">count [1, 2, 1, 2]
start position [0, 1, 3, 4]
[('Dev', 0), ('Ben', 1), ('Eli', 1), ('Fay', 2), ('Ali', 3), ('Cy', 3)]</pre>
<p>One player has 0 cards, two have 1, one has 2, two have 3, so key 1 starts at index 1, key 2 at 3 and key 3 at 4. Ben stays before Eli and Ali before Cy, as in the input: placing records left to right makes counting sort stable. Cost O(n + k): ideal for ratings, ages or HTTP status codes, useless for arbitrary 64-bit numbers, where k would be astronomical. <b>Radix sort</b> builds on it: a stable counting sort on the last digit, then the next digit, and so on, O(d·(n + base)) for d digits.</p>
<div class="worked"><b>Real run of the code below:</b><br><code>2000 random arrays (0-40 items, values 0-9): all three == sorted(), inversions == brute force, counting sort stable</code></div>`,
      deep: `<h4>How quicksort goes quadratic</h4>
<p>The textbook version takes the <b>first</b> element as the pivot with a 2-way partition. On already-sorted input the first element is the smallest, so every partition leaves one side empty and the other with all the rest: about n²/2 comparisons. Real counts:</p>
<div class="tbl"><table><thead><tr><th>n</th><th>random input</th><th>already sorted input</th></tr></thead><tbody><tr><td><b>1,000</b></td><td>11,990 comparisons, 840 µs</td><td>499,500 comparisons, 19.7 ms</td></tr><tr><td><b>2,000</b></td><td>25,978 comparisons, 1.7 ms</td><td>1,999,000 comparisons, 80.0 ms</td></tr><tr><td><b>4,000</b></td><td>54,337 comparisons, 3.8 ms</td><td>7,998,000 comparisons, 310.2 ms</td></tr></tbody></table></div>
<p>Doubling n quadruples the comparisons on sorted input (499,500 → 1,999,000 → 7,998,000): the signature of O(n²). The recursion also goes n levels deep: with Python's default limit of 1,000 frames, 5,000 sorted items stopped with <code>RecursionError: maximum recursion depth exceeded</code>. Sorted input is not exotic; it is what you get when you re-sort data that is already in order.</p>
<p>Both fixes are in <code>quicksort3</code>. A <b>random pivot</b> makes sorted input just another input: 100,000 sorted items took 149.2 ms. The <b>3-way partition</b> handles duplicates: 100,000 copies of one value took 3.3 ms, a single pass, whereas a 2-way partition puts all equal items on one side and goes quadratic again.</p>
<h4>Measured against sorted()</h4>
<div class="tbl"><table><thead><tr><th>n (random ints 0–999)</th><th>merge sort</th><th>quicksort3</th><th>counting sort</th><th>sorted()</th><th>sorted() on sorted input</th></tr></thead><tbody><tr><td><b>1,000</b></td><td>1.1 ms</td><td>812 µs</td><td>95 µs</td><td>59 µs</td><td>3 µs</td></tr><tr><td><b>10,000</b></td><td>14.6 ms</td><td>7.2 ms</td><td>316 µs</td><td>871 µs</td><td>31 µs</td></tr><tr><td><b>100,000</b></td><td>171.2 ms</td><td>69.9 ms</td><td>2.2 ms</td><td>9.2 ms</td><td>619 µs</td></tr><tr><td><b>1,000,000</b></td><td>2.36 s</td><td>801.8 ms</td><td>30.0 ms</td><td>103.8 ms</td><td>23.1 ms</td></tr></tbody></table></div>
<p>Three things to read from it. Hand-written comparison sorts in Python are about 8 to 23 times slower than <code>sorted()</code> at a million items (801.8 ms and 2.36 s against 103.8 ms), because sorted() runs in C. Counting sort beats sorted() (30.0 ms against 103.8 ms) because it does no comparisons and the keys fit in 0..999. And sorted() on input that is already sorted is about 4.5 times faster (23.1 ms), because it is <b>adaptive</b>.</p>
<h4>What Python's sort actually does</h4>
<p>CPython's <code>list.sort</code> and <code>sorted</code> are <b>Timsort</b>: find runs that are already ascending (or strictly descending, which it reverses), extend short runs with insertion sort, then merge runs pairwise. Sorted input is one long run, so it costs about n comparisons. Since Python 3.11 the rule that decides <i>which</i> runs to merge next is <b>Powersort</b>, which replaced Timsort's original merge-ordering rules; run detection and merging work as before, and the sort is still stable and O(n log n) in the worst case. (The runs here used Python 3.12.3.)</p>
<h4>Choosing, and what interviewers probe</h4>
<div class="tbl"><table><thead><tr><th>algorithm</th><th>time</th><th>extra memory</th><th>stable</th><th>use it for</th></tr></thead><tbody><tr><td>merge sort</td><td>O(n log n) always</td><td>O(n)</td><td>yes</td><td>linked lists, data bigger than memory, counting inversions</td></tr><tr><td>quicksort (random pivot, 3-way)</td><td>O(n log n) expected, O(n²) worst</td><td>O(log n)</td><td>no</td><td>in-place arrays; its partition alone gives quickselect (k-th smallest in expected O(n))</td></tr><tr><td>heapsort</td><td>O(n log n) always</td><td>O(1)</td><td>no</td><td>a guaranteed bound with no extra memory (heaps: Core 2, lesson 5)</td></tr><tr><td>counting sort</td><td>O(n + k)</td><td>O(n + k)</td><td>yes</td><td>small integer keys</td></tr></tbody></table></div>
<ul>
<li><b>"Can any sort beat O(n log n)?"</b> No sort that only compares items can (lesson 8). Counting and radix sort are faster because they read the keys as numbers instead of comparing them.</li>
<li><b>"Why does stability matter?"</b> To sort by two keys, sort by the secondary key, then stably by the primary one; ties on the primary key keep the secondary order.</li>
<li><b>"Merge sort on a linked list?"</b> Split with fast and slow pointers, merge by relinking nodes: O(n log n) time and no extra list memory.</li>
</ul>`,
      prod: `<ul>
<li><b>At work, call the library.</b> <code>sorted</code> or <code>list.sort</code> with a <code>key</code> in Python; <code>slices.Sort</code> or <code>slices.SortFunc</code> in Go (not stable; use <code>slices.SortStableFunc</code> when ties must keep their order). Write your own only when keys allow counting sort or the data does not fit in memory.</li>
<li><b>Data bigger than memory: external merge sort.</b> Sort chunks that fit in memory, write each to disk, then merge the sorted files with a heap (k-way merge, Core 2, lesson 5). Databases fall back to this when an ORDER BY does not fit in their sort memory.</li>
<li><b>Inversions measure ranking disagreement.</b> Comparing a reranker's order with human labels, or two judges, is counting inversions; Kendall's tau is (agreeing pairs − disagreeing pairs) / all pairs. For the judges: (10 − 5) / 15 = 0.33. Merge sort computes it in O(n log n) for a million items.</li>
</ul>
<div class="callout warn"><b>Pitfall:</b> a hand-written quicksort with a fixed first-element pivot. It passes small random tests and then takes 7,998,000 comparisons on 4,000 sorted items, or crashes with RecursionError. Random pivot, 3-way partition.</div>
<div class="say"><b>Say it in an interview:</b> "Merge sort: split, sort both halves, merge with two pointers; O(n log n) always, O(n) extra memory, stable. While merging, each time I take from the right half, len(left) − i waiting items form inversions with it, so I count inversions in the same pass. For quicksort I pick a random pivot and partition three ways, so sorted input and duplicates don't make it quadratic. If the keys are small integers I'd use counting sort, O(n + k). In production I'd call sorted()."</div>
<p><b>Next:</b> this completes Core 1. Core 2 starts with linked lists, where the data is no longer in one block of memory and you move by following pointers.</p>`,
      code: [
        { t: "Merge sort with inversion count, 3-way partition and quicksort, counting sort: traces, tests against sorted(), timings (the exact file that was run)", lang: "Python", src: String.raw`"""Sorting algorithms you may be asked to write by hand: merge sort (with inversion count),
quicksort with a 3-way (Dutch national flag) partition, and counting sort. Tested against sorted()."""
import random
import sys
import time
from typing import List, Tuple


# ---------- merge sort, counting inversions on the way ----------
def sort_count(a: List[int], trace: bool = False, depth: int = 0) -> Tuple[List[int], int]:
    """Return (sorted copy, number of inversions). An inversion is a pair i < j with a[i] > a[j]."""
    if len(a) <= 1:
        return a[:], 0
    mid = len(a) // 2
    left, inv_l = sort_count(a[:mid], trace, depth + 1)
    right, inv_r = sort_count(a[mid:], trace, depth + 1)
    out, i, j, cross = [], 0, 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:            # <= keeps equal items in order (stable) and is not an inversion
            out.append(left[i]); i += 1
        else:                              # right[j] jumps ahead of every item still waiting on the left
            out.append(right[j]); j += 1
            cross += len(left) - i
    out += left[i:] + right[j:]
    if trace:
        print("  " * depth + f"merge {left} + {right} -> {out}   cross inversions {cross}")
    return out, inv_l + inv_r + cross


def inversions_brute(a: List[int]) -> int:
    return sum(1 for i in range(len(a)) for j in range(i + 1, len(a)) if a[i] > a[j])


# ---------- 3-way partition (Dutch national flag) and quicksort ----------
def partition3(a: List[int], lo: int, hi: int, pivot: int, trace: bool = False) -> Tuple[int, int]:
    """Rearrange a[lo..hi] into  < pivot | == pivot | > pivot  in one pass.
    Invariant: a[lo:lt] < p, a[lt:i] == p, a[i:gt+1] unknown, a[gt+1:hi+1] > p."""
    lt, i, gt = lo, lo, hi
    while i <= gt:
        if trace: print(f"  lt={lt} i={i} gt={gt}  {a[lo:hi+1]}  look at {a[i]}", end="")
        if a[i] < pivot:
            a[lt], a[i] = a[i], a[lt]; lt += 1; i += 1
            if trace: print(f" < {pivot}: swap to the front")
        elif a[i] > pivot:
            a[i], a[gt] = a[gt], a[i]; gt -= 1      # do not advance i: the swapped-in item is unseen
            if trace: print(f" > {pivot}: swap to the back")
        else:
            i += 1
            if trace: print(f" == {pivot}: leave it")
    if trace: print(f"  done          {a[lo:hi+1]}")
    return lt, gt


def quicksort3(a: List[int], rng=random.Random(0)) -> None:
    """In place. Random pivot + 3-way partition: expected O(n log n), O(n) when all keys are equal.
    Recurse on the smaller side and loop on the larger, so the stack stays O(log n)."""
    lo, hi = 0, len(a) - 1
    stack = [(lo, hi)]
    while stack:
        lo, hi = stack.pop()
        while lo < hi:
            lt, gt = partition3(a, lo, hi, a[rng.randint(lo, hi)])
            if lt - lo < hi - gt:
                stack.append((gt + 1, hi)); hi = lt - 1
            else:
                stack.append((lo, lt - 1)); lo = gt + 1


COMPARISONS = 0


def quicksort_naive(a: List[int], lo: int = 0, hi: int = None) -> None:
    """Textbook 2-way (Lomuto) partition with the FIRST element as pivot. Shown to break, not to use."""
    global COMPARISONS
    if hi is None:
        hi = len(a) - 1
    if lo >= hi:
        return
    p, m = a[lo], lo
    for k in range(lo + 1, hi + 1):
        COMPARISONS += 1
        if a[k] < p:
            m += 1; a[m], a[k] = a[k], a[m]
    a[lo], a[m] = a[m], a[lo]
    quicksort_naive(a, lo, m - 1)
    quicksort_naive(a, m + 1, hi)


# ---------- counting sort ----------
def counting_sort(records, key, k: int):
    """Stable sort of records whose key(record) is an integer in 0..k-1. O(n + k)."""
    count = [0] * k
    for r in records:
        count[key(r)] += 1
    pos, total = [0] * k, 0
    for v in range(k):                     # pos[v] = where the first record with key v goes
        pos[v], total = total, total + count[v]
    out = [None] * len(records)
    for r in records:                      # left to right keeps equal keys in input order: stable
        out[pos[key(r)]] = r; pos[key(r)] += 1
    return out


def counting_sort_ints(a: List[int], k: int) -> List[int]:
    count = [0] * k
    for x in a:
        count[x] += 1
    out = []
    for v, c in enumerate(count):
        out.extend([v] * c)
    return out


def merge_sort(a):
    return sort_count(a)[0]


def bench(f, a, reps=1):
    best = float("inf")
    for _ in range(reps):
        b = a[:]
        t = time.perf_counter(); f(b); best = min(best, time.perf_counter() - t)
    return best


def fmt(s):
    if s < 1e-3:
        return f"{s*1e6:.0f} µs"
    return f"{s*1e3:.1f} ms" if s < 1 else f"{s:.2f} s"


if __name__ == "__main__":
    print("== merge sort with inversion count: judge B's ranking of judge A's players 1..6 ==")
    ranks = [3, 1, 5, 2, 6, 4]
    s, inv = sort_count(ranks, trace=True)
    print("sorted", s, "inversions", inv, "brute", inversions_brute(ranks))

    print("\n== Dutch national flag: Sort Colors [2, 0, 2, 1, 1, 0], pivot 1 ==")
    colours = [2, 0, 2, 1, 1, 0]
    print("result", partition3(colours, 0, 5, 1, trace=True), colours)

    print("\n== tests ==")
    assert sort_count([])[1] == 0 and sort_count([1, 2, 3])[1] == 0 and sort_count([3, 2, 1])[1] == 3
    assert sort_count([2, 2, 1])[1] == 2                      # equal items are not inversions
    rng = random.Random(2026)
    trials = 2000
    for _ in range(trials):
        a = [rng.randint(0, 9) for _ in range(rng.randint(0, 40))]   # small range: many duplicates
        s, inv = sort_count(a)
        assert s == sorted(a) and inv == inversions_brute(a)
        b = a[:]; quicksort3(b); assert b == sorted(a)
        assert counting_sort_ints(a, 10) == sorted(a)
        recs = [(x, i) for i, x in enumerate(a)]
        assert counting_sort(recs, key=lambda r: r[0], k=10) == sorted(recs, key=lambda r: r[0])  # stable
    print(f"{trials} random arrays (0-40 items, values 0-9): all three == sorted(), inversions == brute force, counting sort stable")

    print("\n== naive quicksort (first element as pivot) ==")
    sys.setrecursionlimit(10_000)
    for n in (1000, 2000, 4000):
        for name, arr in (("random", rng.sample(range(n), n)), ("already sorted", list(range(n)))):
            COMPARISONS = 0
            t = time.perf_counter(); quicksort_naive(arr); dt = time.perf_counter() - t
            print(f"n={n} {name:15s}: {COMPARISONS:>9,} comparisons, {fmt(dt)}")
    sys.setrecursionlimit(1000)
    try:
        quicksort_naive(list(range(5000)))
    except RecursionError as e:
        print("n=5000 already sorted, default recursion limit:", type(e).__name__, e)
    for name, arr in (("already sorted", list(range(100_000))), ("all equal", [7] * 100_000)):
        print(f"quicksort3 n=100,000 {name}: {fmt(bench(quicksort3, arr, 3))}")

    print("\n== timings, best of 3, random ints ==")
    for n in (10**3, 10**4, 10**5, 10**6):
        a = [rng.randrange(1000) for _ in range(n)]
        reps = 3 if n < 10**6 else 1
        row = {
            "merge sort": bench(merge_sort, a, reps),
            "quicksort3": bench(quicksort3, a, reps),
            "counting (k=1000)": bench(lambda b: counting_sort_ints(b, 1000), a, reps),
            "sorted()": bench(sorted, a, reps),
            "sorted() on sorted input": bench(sorted, sorted(a), reps),
        }
        print(f"n={n:>9,}: " + " | ".join(f"{k} {fmt(v)}" for k, v in row.items()))` },
        { t: "The counting-sort walk-through above (imports the file above as sorting.py)", lang: "Python", src: String.raw`from sorting import counting_sort
players = [("Ali", 3), ("Ben", 1), ("Cy", 3), ("Dev", 0), ("Eli", 1), ("Fay", 2)]   # (name, yellow cards 0..3)
k = 4
count = [0] * k
for _, c in players: count[c] += 1
pos, total = [0] * k, 0
for v in range(k): pos[v], total = total, total + count[v]
print("count", count)
print("start position", pos)
print(counting_sort(players, key=lambda r: r[1], k=k))` }
      ],
      quiz: [
        { q: "During a merge, you take right[j] while left[i:] still has items waiting. How many inversions does that step add?", o: ["1", "len(left) − i", "j", "len(right) − j"], a: 1, why: "Every waiting left item is bigger than right[j] and stood before it, so each forms one inversion with it. In the trace, 2 overtook 3 and 5: +2." },
        { q: "In the Dutch national flag partition, after swapping a[i] with a[gt], why do you not advance i?", o: ["To save a step", "The item that arrived from position gt has not been examined yet", "Because gt moved instead", "It is a bug; you should advance it"], a: 1, why: "In the real trace the first swap brought a 0 from the back to position 0; it was then moved to the front in the next step. Advancing i would have left it in the middle." },
        { q: "First-element-pivot quicksort made 7,998,000 comparisons on 4,000 sorted items but 54,337 on random ones. Why?", o: ["Sorted data has more duplicates", "The pivot is always the smallest item, so each partition removes just one item: about n²/2 comparisons", "Python is slow on sorted lists", "The recursion limit was hit"], a: 1, why: "4,000 × 3,999 / 2 = 7,998,000 exactly. A random pivot avoids this; the 3-way partition also handles all-equal input." },
        { q: "Which input suits counting sort best?", o: ["A million 64-bit user IDs", "A million product ratings from 1 to 5", "Ten thousand article titles", "Floating-point scores between 0 and 1"], a: 1, why: "Counting sort costs O(n + k) where keys are integers in 0..k−1. Ratings have k = 5; 64-bit IDs would need an array of 2⁶⁴ counters." },
        { q: "sorted() took 23.1 ms on a million already-sorted items and 103.8 ms on random ones. What explains it?", o: ["It caches previous results", "Timsort detects existing runs; a sorted list is one run, so it needs about n comparisons", "Powersort skips sorted lists in O(1)", "The measurement is noise"], a: 1, why: "Timsort is adaptive: it finds runs that are already ordered and merges them. Since 3.11, Powersort only decides the merge order; it does not skip work." }
      ]
    },
  ],
  examples: [
    { tag: "Live round", t: "Two Sum, talked through in about 18 minutes (illustrative)", b: `<p>An illustrative walk-through of a strong performance. The candidate spent the first 90 seconds clarifying: "Exactly one answer, or possibly none? Can I use the same element twice? Negatives? Sorted?" The interviewer said: maybe none (return empty), no reuse, negatives allowed, unsorted, n up to 10⁵.</p>
<p>They wrote two examples, including <code>[3, 3]</code> with target 6, then said: "Brute force checks all pairs, O(n²), about 5 × 10⁹ at this size. The inner loop only asks whether target minus x appeared earlier, which a hash map answers in O(1). Sorting with two pointers would cost O(n log n) and lose the indices." They coded eight lines and pointed at the one subtle line: "I look up before inserting, so 3 doesn't pair with itself." Then they traced <code>[3, 3]</code> by hand and stated O(n) time and memory.</p>
<p><b>Why it scores well:</b> every rubric item from lesson 1 has evidence: clarification, a brute force with its cost, a justified optimisation, clean code, a self-test on the tricky case. The remaining time goes to a harder follow-up, which is where strong candidates are separated.</p>` },
    { tag: "Debugging", t: "A stress test catching a real bug: the sliding window on negative numbers", b: `<p>This one is real, from lesson 4's run. The shortest-window solution passed every hand-written example. A random test that allowed negative values compared it with the brute force and failed on <code>a = [-1, 1]</code>, target 1: the window said 0, the brute force said 1.</p>
<p>A tiny failing input is easy to reason about: the window never shrinks past -1 because the sum is below the target, so it never notices that dropping -1 would make the remaining window valid. The conclusion is not a patch but a change of pattern: shrinking only helps when values are positive, so for this input domain use prefix sums with a hash map (lesson 5).</p>
<p><b>Interview takeaway:</b> saying "let me check this against a brute force on small random inputs" and then explaining a counterexample shows more skill than never having written the bug.</p>` },
    { tag: "Getting unstuck", t: "Koko Eating Bananas: from \"no idea\" to binary search on the answer with one hint (illustrative)", b: `<p>An illustrative example of using a hint well. The candidate first tried to work out the speed directly from the piles and got stuck. The interviewer asked: "If I give you a speed, can you check whether it works?"</p>
<p>The candidate answered: "Yes, sum of ceil(pile / k) hours, O(n)." Then the key step, out loud: "And if speed k works, any faster speed works too, so the answer is the first speed where the check flips from no to yes. That is binary search over speeds from 1 to the biggest pile: about 30 checks for 10⁹."</p>
<p>They wrote the half-open template from lesson 6, ran the example (the real trace in Q13 gives 4 for piles [3, 6, 7, 11] and h = 8), and stated O(n log M). Taking a hint, restating it and building on it is scored as problem solving, not as failure.</p>` }
  ],
  checklist: [
    "Say the seven-step routine from lesson 1 out loud on every practice problem for two weeks",
    "Write lower_bound, upper_bound and first_true from memory and pass a random check against bisect",
    "Write the variable sliding window from memory and solve 'longest substring with at most k distinct characters' in under 10 minutes",
    "Explain in two sentences why the sliding window fails with negative numbers, using the [-1, 1] counterexample, and what replaces it",
    "Solve stock span, Daily Temperatures and Largest Rectangle with a monotonic stack without looking anything up",
    "Write merge intervals and meeting rooms (heap and sweep line) and explain the end-before-start tie-break",
    "Solve Non-overlapping Intervals by earliest end first, prove it with an exchange argument, and break 'earliest start' and 'shortest first' with 3-interval counterexamples",
    "Write merge sort with inversion counting, 3-way quicksort and counting sort from memory, and test all three against sorted() on random arrays",
    "Write a randomised stress test (brute force vs fast) for at least five problems and find at least one bug with one",
    "Make a one-page recognition sheet: wording in the problem → pattern → template signature",
    "Time one brute force vs optimal pair yourself at n = 10³, 10⁴, 10⁵ and check the growth matches the Big-O",
    "Know the cost of dict, set, list, deque, heapq, bisect and str operations in Python, and of maps, slices and strings.Builder in Go"
  ],
  project: { t: "Timed pattern drill: 20 problems, then a cold re-solve", b: `<p>Solve all 20 questions in this module in a plain editor with no autocomplete, timing each one from reading the statement to passing your own tests. Use the seven-step routine and say it out loud (record audio if practising alone). For each problem log: date, minutes, the pattern you recognised, hints needed, bugs found by your own tests, and whether your first version passed the asserts and the random check from this module.</p>
<p>One week later, pick the 5 problems with the worst times or most bugs and re-solve them <b>without notes</b>, again timed. Compare the two logs.</p>
<p><b>Done when:</b> (1) all 20 are solved with tests, and with a brute-force stress test for at least 8 of them; (2) the log is complete for every problem; (3) the 5 re-solves need no hints and are faster than the first attempt; (4) you can name the pattern for each of the 20 within a minute of reading the statement.</p>` },
  questions: [
    {
      q: "Two Sum: return the indices of two numbers that add up to target.", l: "coding", src: "Classic · LeetCode 1 Two Sum",
      a: `<h4>Clarify</h4><p>Is there always exactly one answer, or possibly none? Can an element pair with itself? Is the array sorted? Negatives? Assume: return the pair of indices or an empty list, no reuse of one element, unsorted, negatives and duplicates allowed, n up to 10⁵.</p>
<h4>Brute force</h4><p>Check every pair i &lt; j: O(n²) time, O(1) memory. At n = 10⁵ that is about 5 × 10⁹ pairs.</p>
<h4>Key insight → optimal</h4><p>For each x, the inner loop of the brute force only asks "is <code>target − x</code> somewhere earlier?". That is a membership question, so use a hash map from value to index (lesson 2). Scan once; look up <code>target − x</code> <i>before</i> storing x, so an element never pairs with itself and <code>[3, 3]</code> works. Real trace on <code>[2, 7, 11, 15]</code>, target 9:</p>
<div class="tbl"><table><thead><tr><th>j</th><th>x</th><th>need = target − x</th><th>map before lookup</th><th>found?</th></tr></thead><tbody><tr><td>0</td><td>2</td><td>7</td><td>{}</td><td>no, store 2 → 0</td></tr><tr><td>1</td><td>7</td><td>2</td><td>{2: 0}</td><td><b>yes → [0, 1]</b></td></tr></tbody></table></div>
<h4>Complexity</h4><p>O(n) time (one pass, O(1) average per lookup), O(n) memory for the map.</p>
<p><b>Measured</b> on random inputs: n = 1,000: brute force 37.7 ms, optimal 0.139 ms; n = 10,000: brute force 3.77 s, optimal 1.84 ms.</p>
<h4>Edge cases and tests</h4><p>Duplicates <code>[3, 3]</code>; zeros with target 0; negatives; one element (must not pair with itself); empty input; no solution. The random check compares with the brute force and verifies every returned pair.</p>
<div class="worked"><b>Real run of the code below:</b> <code>7 example asserts passed; 2,000 random cases match the brute force</code></div>
<h4>Common mistakes</h4><ul><li>Storing x before looking up, so <code>[5]</code> with target 10 returns <code>[0, 0]</code>.</li><li>Sorting and using two pointers, then returning indices of the sorted array instead of the original.</li><li>Building the whole map first and forgetting to exclude the same index.</li></ul>`,
      code: [{ t: "Hash map, one pass, with brute force and stress test", lang: "Python", src: String.raw`from typing import List


def two_sum(nums: List[int], target: int) -> List[int]:
    """Return indices [i, j] (i < j) with nums[i] + nums[j] == target, or []."""
    seen = {}  # value -> index where we saw it
    for j, x in enumerate(nums):
        need = target - x
        if need in seen:          # check BEFORE inserting x, so x never pairs with itself
            return [seen[need], j]
        seen[x] = j
    return []


def two_sum_brute(nums: List[int], target: int) -> List[int]:
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []


if __name__ == "__main__":
    assert two_sum([2, 7, 11, 15], 9) == [0, 1]
    assert two_sum([3, 2, 4], 6) == [1, 2]
    assert two_sum([3, 3], 6) == [0, 1]            # duplicates
    assert two_sum([-1, -2, -3, -4, -5], -8) == [2, 4]
    assert two_sum([0, 4, 3, 0], 0) == [0, 3]      # zeros
    assert two_sum([5], 10) == []                  # single element must not pair with itself
    assert two_sum([], 1) == []
    # randomised check against brute force: both must find a valid pair or both none
    import random
    rng = random.Random(1)
    for _ in range(2000):
        a = [rng.randint(-20, 20) for _ in range(rng.randint(0, 12))]
        t = rng.randint(-30, 30)
        fast, slow = two_sum(a, t), two_sum_brute(a, t)
        assert (fast == []) == (slow == [])
        if fast:
            i, j = fast
            assert i < j and a[i] + a[j] == t
    print("7 example asserts passed; 2,000 random cases match the brute force")` }, { t: "Go version (ran: all tests passed)", lang: "Go", src: String.raw`package main

import "fmt"

func twoSum(nums []int, target int) []int {
	seen := make(map[int]int, len(nums)) // value -> index
	for j, x := range nums {
		if i, ok := seen[target-x]; ok {
			return []int{i, j}
		}
		seen[x] = j
	}
	return nil
}

func main() {
	if r := twoSum([]int{2, 7, 11, 15}, 9); len(r) != 2 || r[0] != 0 || r[1] != 1 {
		panic(fmt.Sprint(r))
	}
	if r := twoSum([]int{3, 3}, 6); r[0] != 0 || r[1] != 1 {
		panic(fmt.Sprint(r))
	}
	if r := twoSum([]int{5}, 10); r != nil {
		panic(fmt.Sprint(r))
	}
	fmt.Println("all tests passed")
}` }],
      follow: ["Input is sorted, O(1) space? → opposite-end two pointers (Two Sum II).", "Return all unique value pairs? → sort and two pointers with duplicate skipping, or a Counter.", "Data streams in (add/find API)? → keep a Counter; find is O(n) over distinct keys, or precompute sums if finds dominate."]
    },
    {
      q: "Group Anagrams: group words that are anagrams of each other.", l: "coding", src: "Classic · LeetCode 49 Group Anagrams",
      a: `<h4>Clarify</h4><p>Lowercase a–z only? Output order? Empty strings allowed? Assume lowercase, any order, empty strings allowed.</p>
<h4>Brute force</h4><p>For each word, compare it with the first word of every existing group by sorting both: O(n² · k log k) for n words of length k.</p>
<h4>Key insight → optimal</h4><p>Anagrams share a <b>signature</b>. Use it as a dictionary key and group in one pass (lesson 2, grouping). Two signatures work: the sorted string (O(k log k) per word) or the 26 letter counts as a tuple (O(k)). A list cannot be a key, a tuple can. Real trace:</p>
<div class="tbl"><table><thead><tr><th>word</th><th>letter counts (the key, non-zero entries)</th><th>its group so far</th></tr></thead><tbody><tr><td><code>eat</code></td><td>{a: 1, e: 1, t: 1}</td><td>[eat]</td></tr><tr><td><code>tea</code></td><td>{a: 1, e: 1, t: 1}</td><td>[eat, tea]</td></tr><tr><td><code>tan</code></td><td>{a: 1, n: 1, t: 1}</td><td>[tan]</td></tr><tr><td><code>ate</code></td><td>{a: 1, e: 1, t: 1}</td><td>[eat, tea, ate]</td></tr><tr><td><code>nat</code></td><td>{a: 1, n: 1, t: 1}</td><td>[tan, nat]</td></tr><tr><td><code>bat</code></td><td>{a: 1, b: 1, t: 1}</td><td>[bat]</td></tr></tbody></table></div>
<h4>Complexity</h4><p>O(n · k) time with the count key, O(n · k) memory for the output and keys.</p>
<p><b>Measured</b> on random inputs: n = 1,000: brute force 206.4 ms, optimal 1.29 ms; n = 10,000: brute force 4.63 s, optimal 11.2 ms.</p>
<h4>Edge cases and tests</h4><p>Empty string (its key is all zeros); a single word; <code>"aab"</code> vs <code>"abb"</code> (same letters, different counts: different groups); empty input. Random lists of short words over "abc" are checked against the brute force and the sorted-key version.</p>
<div class="worked"><b>Real run of the code below:</b> <code>7 example asserts passed; 1,000 random cases match the brute force</code></div>
<h4>Common mistakes</h4><ul><li>Using a set of letters as the key, which merges "aab" and "abb".</li><li>Using the count list itself as a key: <code>TypeError: unhashable type: 'list'</code>.</li><li>Assuming lowercase without asking; for Unicode use a <code>Counter</code> turned into a sorted tuple, or the sorted string.</li></ul>`,
      code: [{ t: "Count-tuple signature, with brute force and stress test", lang: "Python", src: String.raw`from collections import defaultdict
from typing import List


def group_anagrams(words: List[str]) -> List[List[str]]:
    groups = defaultdict(list)  # signature -> words with that signature
    for w in words:
        count = [0] * 26
        for ch in w:
            count[ord(ch) - ord("a")] += 1
        groups[tuple(count)].append(w)   # lists are unhashable; tuples are fine
    return list(groups.values())


def group_anagrams_sorted_key(words: List[str]) -> List[List[str]]:
    groups = defaultdict(list)
    for w in words:
        groups["".join(sorted(w))].append(w)
    return list(groups.values())


def brute(words):
    """Compare every word with the first word of every existing group: O(n^2 * k log k)."""
    groups = []
    for w in words:
        for g in groups:
            if sorted(g[0]) == sorted(w):
                g.append(w)
                break
        else:
            groups.append([w])
    return groups


def normalise(groups):
    return sorted(sorted(g) for g in groups)


if __name__ == "__main__":
    words = ["eat", "tea", "tan", "ate", "nat", "bat"]
    expected = [["ate", "eat", "tea"], ["bat"], ["nat", "tan"]]
    assert normalise(group_anagrams(words)) == expected
    assert normalise(group_anagrams_sorted_key(words)) == expected
    assert normalise(group_anagrams([""])) == [[""]]
    assert normalise(group_anagrams(["a"])) == [["a"]]
    assert normalise(group_anagrams(["ab", "ba", "abc"])) == [["ab", "ba"], ["abc"]]
    assert normalise(group_anagrams(["aab", "abb"])) == [["aab"], ["abb"]]  # same letters, different counts
    assert group_anagrams([]) == []
    import random
    rng = random.Random(2)
    for _ in range(1000):
        ws = ["".join(rng.choice("abc") for _ in range(rng.randint(0, 3))) for _ in range(rng.randint(0, 8))]
        assert normalise(group_anagrams(ws)) == normalise(brute(ws)) == normalise(group_anagrams_sorted_key(ws))
    print("7 example asserts passed; 1,000 random cases match the brute force")` }],
      follow: ["Unicode input? → use the sorted-string key or a Counter frozen into a sorted tuple of items; a 26-array no longer fits.", "Billions of words on disk? → map-reduce: emit (signature, word), shuffle by signature, group in reducers.", "Check only if two words are anagrams? → Counter(a) == Counter(b), O(k)."]
    },
    {
      q: "Top K Frequent Elements: return the k most frequent values, better than O(n log n).", l: "coding", src: "Classic · LeetCode 347 Top K Frequent Elements",
      a: `<h4>Clarify</h4><p>Is the answer unique (no ties at the cut-off)? Any order? 1 ≤ k ≤ number of distinct values? Assume yes, and say how you would break ties if asked.</p>
<h4>Brute force</h4><p>Count with a <code>Counter</code>, sort the d distinct values by count, take k: O(n + d log d). Correct, but the question asks for better than O(n log n).</p>
<h4>Key insight → optimal</h4><p>A frequency is at most n. So make n + 1 <b>buckets</b>, where bucket f holds the values that appear exactly f times, and walk the buckets from the top until you have k values: <b>bucket sort</b>, O(n). Alternatively keep a min-heap of size k: O(n + d log k), better for streams and small k. Real trace on <code>[1, 1, 1, 2, 2, 3]</code>, k = 2:</p>
<div class="worked">counts: <code>{1: 3, 2: 2, 3: 1}</code><br>buckets by frequency (index = count): <code>[[], [3], [2], [1], [], [], []]</code><br>walk from the highest bucket down → <b>[1, 2]</b></div>
<h4>Complexity</h4><p>Bucket: O(n) time, O(n) memory. Heap: O(n + d log k) time, O(d + k) memory.</p>
<h4>Edge cases and tests</h4><p>One element; k equal to the number of distinct values; negative numbers. Because ties make several answers valid, the random check tests a property instead of an exact list: every returned value is at least as frequent as every value left out.</p>
<div class="worked"><b>Real run of the code below:</b> <code>5 example asserts passed; 500 random cases satisfy the top-k property</code></div>
<h4>Common mistakes</h4><ul><li>Sizing buckets by the largest <i>value</i> instead of n + 1 (counts are bounded by n, values are not).</li><li>Pushing all d items into a heap and calling it O(n log k).</li><li>Returning the counts instead of the values.</li></ul>`,
      code: [{ t: "Bucket sort and heap versions, with a property-based random check", lang: "Python", src: String.raw`from collections import Counter
import heapq
from typing import List


def top_k_frequent(nums: List[int], k: int) -> List[int]:
    """Bucket sort by frequency: O(n) time, O(n) space."""
    freq = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]  # index = frequency (max possible is n)
    for value, f in freq.items():
        buckets[f].append(value)
    out = []
    for f in range(len(buckets) - 1, 0, -1):      # highest frequency first
        for value in buckets[f]:
            out.append(value)
            if len(out) == k:
                return out
    return out


def top_k_frequent_heap(nums: List[int], k: int) -> List[int]:
    """O(n log k): keep a min-heap of size k keyed by frequency."""
    freq = Counter(nums)
    return [v for v, _ in heapq.nlargest(k, freq.items(), key=lambda kv: kv[1])]


if __name__ == "__main__":
    assert sorted(top_k_frequent([1, 1, 1, 2, 2, 3], 2)) == [1, 2]
    assert top_k_frequent([1], 1) == [1]
    assert sorted(top_k_frequent([4, 4, -1, -1, -1, 7], 2)) == [-1, 4]
    assert sorted(top_k_frequent([5, 6, 7], 3)) == [5, 6, 7]       # k == number of distinct values
    assert sorted(top_k_frequent_heap([1, 1, 1, 2, 2, 3], 2)) == [1, 2]
    import random
    rng = random.Random(3)
    for _ in range(500):
        a = [rng.randint(0, 6) for _ in range(rng.randint(1, 30))]
        freq = Counter(a)
        k = rng.randint(1, len(freq))
        got = top_k_frequent(a, k)
        assert len(got) == k == len(set(got))
        # every returned value must be at least as frequent as every value left out
        worst_in = min(freq[v] for v in got)
        best_out = max([freq[v] for v in freq if v not in got], default=0)
        assert worst_in >= best_out
    print("5 example asserts passed; 500 random cases satisfy the top-k property")` }],
      follow: ["Stream of events, top-k at any time? → maintain counts plus a size-k min-heap with lazy updates, or Count-Min sketch + heap for bounded memory.", "Top-k across 100 servers? → each sends its local counts (not local top-k, which can be wrong) or use a mergeable sketch.", "Quickselect alternative? → O(d) average on the count array, O(d²) worst case."]
    },
    {
      q: "Product of Array Except Self: without division, in O(n).", l: "coding", src: "Classic · LeetCode 238 Product of Array Except Self",
      a: `<h4>Clarify</h4><p>Division is not allowed (and would fail with zeros anyway). Is the output array excluded from "extra space"? Usually yes.</p>
<h4>Brute force</h4><p>For each i, multiply all other elements: O(n²).</p>
<h4>Key insight → optimal</h4><p>The answer at i is (product of everything left of i) × (product of everything right of i). That is a prefix product and a suffix product (lesson 5, with multiplication instead of addition). Store the left products in the output array, then sweep from the right with one running variable. Real trace on <code>[1, 2, 3, 4]</code>:</p>
<div class="worked">after the left pass (product of everything left of i): <code>[1, 1, 2, 6]</code><br>right pass, i = 3: multiply by the product to its right → <code>[1, 1, 2, 6]</code><br>right pass, i = 2: multiply by the product to its right → <code>[1, 1, 8, 6]</code><br>right pass, i = 1: multiply by the product to its right → <code>[1, 12, 8, 6]</code><br>right pass, i = 0: multiply by the product to its right → <code>[24, 12, 8, 6]</code><br>answer: <b>[24, 12, 8, 6]</b></div>
<h4>Complexity</h4><p>O(n) time, O(1) extra memory besides the output.</p>
<p><b>Measured</b> on random inputs: n = 1,000: brute force 92.7 ms, optimal 0.421 ms; n = 10,000: brute force 24.29 s, optimal 149.8 ms.</p>
<p>(The brute force is slower than its pair count suggests here because Python multiplies ever-larger integers.)</p>
<h4>Edge cases and tests</h4><p>One zero (only that position is non-zero); two zeros (all zero); negatives; two elements. Random arrays with values −3..3 (many zeros) are checked against the brute force.</p>
<div class="worked"><b>Real run of the code below:</b> <code>4 example asserts passed; 1,000 random cases match the brute force</code></div>
<h4>Common mistakes</h4><ul><li>Using division and special-casing zeros: forbidden, and easy to get wrong with two zeros.</li><li>Off-by-one: writing <code>out[i]</code> after multiplying in <code>nums[i]</code>, which includes the element itself.</li><li>Allocating separate left and right arrays when asked for O(1) extra space.</li></ul>`,
      code: [{ t: "Two passes, O(1) extra space, with brute force and stress test", lang: "Python", src: String.raw`from typing import List


def product_except_self(nums: List[int]) -> List[int]:
    """No division, O(n) time, O(1) extra space (output array not counted)."""
    n = len(nums)
    out = [1] * n
    left = 1
    for i in range(n):            # out[i] = product of everything left of i
        out[i] = left
        left *= nums[i]
    right = 1
    for i in range(n - 1, -1, -1):  # multiply in product of everything right of i
        out[i] *= right
        right *= nums[i]
    return out


def brute(nums):
    res = []
    for i in range(len(nums)):
        p = 1
        for j, x in enumerate(nums):
            if j != i:
                p *= x
        res.append(p)
    return res


if __name__ == "__main__":
    assert product_except_self([1, 2, 3, 4]) == [24, 12, 8, 6]
    assert product_except_self([-1, 1, 0, -3, 3]) == [0, 0, 9, 0, 0]  # one zero
    assert product_except_self([0, 0, 2]) == [0, 0, 0]                # two zeros
    assert product_except_self([5, 7]) == [7, 5]
    import random
    rng = random.Random(4)
    for _ in range(1000):
        a = [rng.randint(-3, 3) for _ in range(rng.randint(2, 8))]
        assert product_except_self(a) == brute(a)
    print("4 example asserts passed; 1,000 random cases match the brute force")` }],
      follow: ["Values can be huge? → in Python fine; in Go use big.Int or work modulo a prime if asked.", "Range products with updates? → segment tree.", "Why not logs and exp? → floating error and zeros/negatives."]
    },
    {
      q: "Longest Consecutive Sequence: length of the longest run of consecutive integers, in O(n).", l: "coding", src: "Classic · LeetCode 128 Longest Consecutive Sequence",
      a: `<h4>Clarify</h4><p>Unsorted, duplicates possible, negatives allowed; return the length. Must be O(n), so sorting (O(n log n)) is the baseline to beat.</p>
<h4>Brute force</h4><p>Sort the distinct values and count the longest run of +1 steps: O(n log n). A truly naive version (for each x, count upwards with list scans) is O(n²) or worse.</p>
<h4>Key insight → optimal</h4><p>Put everything in a set (lesson 2). Only start counting from a value x whose predecessor x − 1 is <i>not</i> in the set: x is the start of a run. Count upwards from there. Every value is visited at most twice (once in the outer loop, once while counting its run), so the total is O(n). Real trace on <code>[100, 4, 200, 1, 3, 2]</code> (values shown in sorted order for readability):</p>
<div class="tbl"><table><thead><tr><th>x</th><th>x − 1 in set?</th><th>run counted from x</th></tr></thead><tbody><tr><td>1</td><td>no: start</td><td>[1, 2, 3, 4] (length 4)</td></tr><tr><td>2</td><td>yes: skip</td><td></td></tr><tr><td>3</td><td>yes: skip</td><td></td></tr><tr><td>4</td><td>yes: skip</td><td></td></tr><tr><td>100</td><td>no: start</td><td>[100] (length 1)</td></tr><tr><td>200</td><td>no: start</td><td>[200] (length 1)</td></tr></tbody></table></div>
<p>Longest run: <b>4</b>.</p>
<h4>Complexity</h4><p>O(n) time on average, O(n) memory.</p>
<p><b>Measured</b> on random inputs: n = 10,000: sort-based 2.29 ms, set-based 2.08 ms; n = 100,000: sort-based 29.2 ms, set-based 35.5 ms; n = 1,000,000: sort-based 677.9 ms, set-based 418.7 ms.</p>
<p>An honest note: in CPython the O(n log n) sort-based version was about as fast as the O(n) set version at these sizes, because <code>sorted</code> runs in C and set lookups have a larger constant. The interviewer still wants the O(n) idea; mention the constant factor if you are asked about real performance.</p>
<h4>Edge cases and tests</h4><p>Empty input; duplicates (<code>[1, 2, 0, 1]</code> → 3); negatives; one element. Random arrays are compared with the sort-based version.</p>
<div class="worked"><b>Real run of the code below:</b> <code>5 example asserts passed; 1,000 random cases match the brute force</code></div>
<h4>Common mistakes</h4><ul><li>Counting up from every x, not just run starts: O(n²) on one long run.</li><li>Iterating over the input list instead of the set, which repeats work for duplicates.</li><li>Sorting and claiming O(n).</li></ul>`,
      code: [{ t: "Set with run-start check, with sort-based check", lang: "Python", src: String.raw`from typing import List


def longest_consecutive(nums: List[int]) -> int:
    s = set(nums)
    best = 0
    for x in s:                      # iterate the set, not nums, so duplicates cost nothing
        if x - 1 in s:               # not the start of a run: some other x will count it
            continue
        y = x
        while y + 1 in s:
            y += 1
        best = max(best, y - x + 1)
    return best


def brute(nums):
    if not nums:
        return 0
    a = sorted(set(nums))
    best = run = 1
    for i in range(1, len(a)):
        run = run + 1 if a[i] == a[i - 1] + 1 else 1
        best = max(best, run)
    return best


if __name__ == "__main__":
    assert longest_consecutive([100, 4, 200, 1, 3, 2]) == 4
    assert longest_consecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]) == 9
    assert longest_consecutive([]) == 0
    assert longest_consecutive([1, 2, 0, 1]) == 3          # duplicates
    assert longest_consecutive([-3, -2, -1, 5]) == 3       # negatives
    import random
    rng = random.Random(5)
    for _ in range(1000):
        a = [rng.randint(-15, 15) for _ in range(rng.randint(0, 20))]
        assert longest_consecutive(a) == brute(a)
    print("5 example asserts passed; 1,000 random cases match the brute force")` }],
      follow: ["Return the run itself? → track the best start and length.", "Streaming insertions? → union-find over values, or a dict mapping run endpoints to lengths (merge on insert).", "Memory-tight with 10⁹ values? → sort in place: O(n log n) time, O(1) extra."]
    },
    {
      q: "3Sum: find all unique triplets that sum to zero.", l: "coding", src: "Classic · LeetCode 15 3Sum",
      a: `<h4>Clarify</h4><p>Unique triplets by value, not by index; any order; values inside a triplet may repeat if the input has duplicates (<code>[−1, −1, 2]</code> is fine).</p>
<h4>Brute force</h4><p>All triples, deduplicated with a set of sorted tuples: O(n³).</p>
<h4>Key insight → optimal</h4><p>Sort. Fix the first element <code>a[i]</code> (the <b>anchor</b>); the rest is Two Sum on the sorted suffix with target −a[i], solved with two pointers (lesson 3). Sorting also makes deduplication simple: skip an anchor equal to the previous anchor, and after recording a triplet skip equal values at <code>lo</code>. Stop when the anchor is positive. Real trace on the sorted input <code>[-4, -1, -1, 0, 1, 2]</code>:</p>
<div class="tbl"><table><thead><tr><th>anchor (i)</th><th>lo, hi</th><th>triplet</th><th>sum</th><th>action</th></tr></thead><tbody><tr><td>-4 (i=0)</td><td>1, 5</td><td>[-4, -1, 2]</td><td>-3</td><td>lo += 1</td></tr><tr><td>-4 (i=0)</td><td>2, 5</td><td>[-4, -1, 2]</td><td>-3</td><td>lo += 1</td></tr><tr><td>-4 (i=0)</td><td>3, 5</td><td>[-4, 0, 2]</td><td>-2</td><td>lo += 1</td></tr><tr><td>-4 (i=0)</td><td>4, 5</td><td>[-4, 1, 2]</td><td>-1</td><td>lo += 1</td></tr><tr><td>-1 (i=1)</td><td>2, 5</td><td>[-1, -1, 2]</td><td>0</td><td><b>record</b></td></tr><tr><td>-1 (i=1)</td><td>3, 4</td><td>[-1, 0, 1]</td><td>0</td><td><b>record</b></td></tr><tr><td>-1 (i=2)</td><td></td><td></td><td></td><td>skip duplicate anchor</td></tr><tr><td>0 (i=3)</td><td>4, 5</td><td>[0, 1, 2]</td><td>3</td><td>hi −= 1</td></tr></tbody></table></div>
<p>Result: <b>[[-1, -1, 2], [-1, 0, 1]]</b>.</p>
<h4>Complexity</h4><p>O(n²) time (n anchors × O(n) scan; the sort is dominated), O(1) extra memory besides the output and the sort.</p>
<p><b>Measured</b> on random inputs: n = 100: O(n³) brute force 23.4 ms, sort + two pointers 0.364 ms; n = 300: O(n³) brute force 660.0 ms, sort + two pointers 3.76 ms.</p>
<h4>Edge cases and tests</h4><p>Fewer than 3 elements; <code>[0, 0, 0, 0]</code> → one triplet; no solution; many duplicates. Random arrays are compared with the brute-force set of triples.</p>
<div class="worked"><b>Real run of the code below:</b> <code>4 example asserts passed; 1,000 random cases match the brute force</code></div>
<h4>Common mistakes</h4><ul><li>Not skipping duplicate anchors or duplicate second values: repeated triplets.</li><li>Skipping duplicates <i>before</i> using the first occurrence, which loses <code>[−1, −1, 2]</code> (see how anchor −1 at i=1 is used and only i=2 is skipped).</li><li>A hash set per anchor: also O(n²), but deduplication is messier.</li></ul>`,
      code: [{ t: "Sort + two pointers with duplicate skipping, with brute force and stress test", lang: "Python", src: String.raw`from itertools import combinations
from typing import List


def three_sum(nums: List[int]) -> List[List[int]]:
    a = sorted(nums)
    n = len(a)
    res = []
    for i in range(n - 2):
        if a[i] > 0:                       # smallest of the three is positive: no zero sum possible
            break
        if i > 0 and a[i] == a[i - 1]:     # skip duplicate anchors
            continue
        lo, hi = i + 1, n - 1
        while lo < hi:
            s = a[i] + a[lo] + a[hi]
            if s < 0:
                lo += 1
            elif s > 0:
                hi -= 1
            else:
                res.append([a[i], a[lo], a[hi]])
                lo += 1
                hi -= 1
                while lo < hi and a[lo] == a[lo - 1]:   # skip duplicate second values
                    lo += 1
    return res


def brute(nums):
    return sorted({tuple(sorted(c)) for c in combinations(nums, 3) if sum(c) == 0})


if __name__ == "__main__":
    assert three_sum([-1, 0, 1, 2, -1, -4]) == [[-1, -1, 2], [-1, 0, 1]]
    assert three_sum([0, 1, 1]) == []
    assert three_sum([0, 0, 0, 0]) == [[0, 0, 0]]
    assert three_sum([]) == []
    import random
    rng = random.Random(6)
    for _ in range(1000):
        a = [rng.randint(-6, 6) for _ in range(rng.randint(0, 12))]
        assert sorted(map(tuple, three_sum(a))) == brute(a)
    print("4 example asserts passed; 1,000 random cases match the brute force")` }],
      follow: ["3Sum Closest? → same loop, track the sum with minimal |sum − target|.", "4Sum / k-Sum? → recursive reduction to 2Sum, O(n^(k−1)).", "Can it be better than O(n²)? → no known strongly subquadratic algorithm in general; 3SUM is a classic hardness assumption."]
    },
    {
      q: "Container With Most Water: choose two lines that hold the most water.", l: "coding", src: "Classic · LeetCode 11 Container With Most Water",
      a: `<h4>Clarify</h4><p>Area between lines i and j is <code>min(h[i], h[j]) × (j − i)</code>; lines have no width; at least two lines.</p>
<h4>Brute force</h4><p>Every pair: O(n²).</p>
<h4>Key insight → optimal</h4><p>Start with the widest container (both ends) and move inward (lesson 3). The area is limited by the <b>shorter</b> wall. Any narrower container that keeps the shorter wall has less width and a height no larger than that wall, so it cannot be better: discard the shorter wall. Real trace on <code>[1, 8, 6, 2, 5, 4, 8, 3, 7]</code>:</p>
<div class="tbl"><table><thead><tr><th>lo (h)</th><th>hi (h)</th><th>area = min × width</th><th>best</th><th>move</th></tr></thead><tbody><tr><td>0 (1)</td><td>8 (7)</td><td>1 × 8 = 8</td><td>8</td><td>lo += 1</td></tr><tr><td>1 (8)</td><td>8 (7)</td><td>7 × 7 = 49</td><td>49</td><td>hi −= 1</td></tr><tr><td>1 (8)</td><td>7 (3)</td><td>3 × 6 = 18</td><td>49</td><td>hi −= 1</td></tr><tr><td>1 (8)</td><td>6 (8)</td><td>8 × 5 = 40</td><td>49</td><td>hi −= 1</td></tr><tr><td>1 (8)</td><td>5 (4)</td><td>4 × 4 = 16</td><td>49</td><td>hi −= 1</td></tr><tr><td>1 (8)</td><td>4 (5)</td><td>5 × 3 = 15</td><td>49</td><td>hi −= 1</td></tr><tr><td>1 (8)</td><td>3 (2)</td><td>2 × 2 = 4</td><td>49</td><td>hi −= 1</td></tr><tr><td>1 (8)</td><td>2 (6)</td><td>6 × 1 = 6</td><td>49</td><td>hi −= 1</td></tr></tbody></table></div>
<p>Best: <b>49</b>, in 8 steps instead of 36 pairs.</p>
<h4>Complexity</h4><p>O(n) time, O(1) memory.</p>
<p><b>Measured</b> on random inputs: n = 1,000: brute force 136.2 ms, optimal 0.366 ms; n = 10,000: brute force 13.36 s, optimal 3.58 ms.</p>
<h4>Edge cases and tests</h4><p>Two lines; equal heights (moving either is fine); zeros; <code>[4, 3, 2, 1, 4]</code> where the best uses both ends. Random arrays are compared with the brute force.</p>
<div class="worked"><b>Real run of the code below:</b> <code>4 example asserts passed; 1,000 random cases match the brute force</code></div>
<h4>Common mistakes</h4><ul><li>Moving the taller wall: that can only lose area.</li><li>Not being able to justify the move. The one-sentence proof above is what the interviewer is waiting for.</li><li>Confusing this with Trapping Rain Water (Q8), which sums water over all columns.</li></ul>`,
      code: [{ t: "Opposite-end pointers, with brute force and stress test", lang: "Python", src: String.raw`from typing import List


def max_area(height: List[int]) -> int:
    lo, hi = 0, len(height) - 1
    best = 0
    while lo < hi:
        h = min(height[lo], height[hi])
        best = max(best, h * (hi - lo))
        # The shorter wall limits every container that uses it with a narrower partner,
        # so it can never be part of a better answer: discard it.
        if height[lo] < height[hi]:
            lo += 1
        else:
            hi -= 1
    return best


def brute(height):
    n = len(height)
    return max((min(height[i], height[j]) * (j - i) for i in range(n) for j in range(i + 1, n)), default=0)


if __name__ == "__main__":
    assert max_area([1, 8, 6, 2, 5, 4, 8, 3, 7]) == 49
    assert max_area([1, 1]) == 1
    assert max_area([4, 3, 2, 1, 4]) == 16
    assert max_area([0, 0]) == 0
    import random
    rng = random.Random(7)
    for _ in range(1000):
        a = [rng.randint(0, 10) for _ in range(rng.randint(2, 15))]
        assert max_area(a) == brute(a)
    print("4 example asserts passed; 1,000 random cases match the brute force")` }],
      follow: ["Prove it formally? → exchange argument: the discarded wall is in no container better than the current one.", "Equal heights, which to move? → either; both are bounded by the current area for any narrower container.", "3-D version (Trapping Rain Water II)? → min-heap over the boundary, BFS inward."]
    },
    {
      q: "Trapping Rain Water: how much water is trapped between the bars?", l: "coding", src: "Classic · LeetCode 42 Trapping Rain Water",
      a: `<h4>Clarify</h4><p>Bars of width 1, non-negative heights. Water above column i is limited by the tallest bar on its left and the tallest on its right.</p>
<h4>Brute force</h4><p>For each column, scan both sides for the maxima: water[i] = min(max left, max right) − height[i]. O(n²).</p>
<h4>Key insight → optimal</h4><p><b>Step 1, O(n) memory:</b> precompute the running max from the left and from the right (prefix maxima, lesson 5), then sum. <b>Step 2, O(1) memory:</b> two pointers (lesson 3) with <code>left_max</code> and <code>right_max</code>. If <code>height[lo] &lt; height[hi]</code>, there is a wall on the right at least as tall as height[hi] &gt; height[lo], so the water at lo depends only on <code>left_max</code>: settle lo and move it. Otherwise settle hi. Each step settles one column for good. Real trace on <code>[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]</code>:</p>
<div class="tbl"><table><thead><tr><th>side</th><th>column</th><th>running max on that side</th><th>water added</th><th>total</th></tr></thead><tbody><tr><td>lo</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>hi</td><td>11</td><td>1</td><td>0</td><td>0</td></tr><tr><td>lo</td><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr><td>lo</td><td>2</td><td>1</td><td>1</td><td>1</td></tr><tr><td>hi</td><td>10</td><td>2</td><td>0</td><td>1</td></tr><tr><td>hi</td><td>9</td><td>2</td><td>1</td><td>2</td></tr><tr><td>hi</td><td>8</td><td>2</td><td>0</td><td>2</td></tr><tr><td>lo</td><td>3</td><td>2</td><td>0</td><td>2</td></tr><tr><td>lo</td><td>4</td><td>2</td><td>1</td><td>3</td></tr><tr><td>lo</td><td>5</td><td>2</td><td>2</td><td>5</td></tr><tr><td>lo</td><td>6</td><td>2</td><td>1</td><td>6</td></tr></tbody></table></div>
<p>Water per column: <code>[0, 0, 1, 0, 1, 2, 1, 0, 0, 1, 0, 0]</code>, total <b>6</b>.</p>
<h4>Complexity</h4><p>O(n) time, O(1) memory for the two-pointer version.</p>
<p><b>Measured</b> on random inputs: n = 1,000: brute force 20.0 ms, optimal 0.255 ms; n = 10,000: brute force 2.39 s, optimal 2.55 ms.</p>
<h4>Edge cases and tests</h4><p>Empty; one or two bars; increasing heights (no water); <code>[5, 0, 5]</code> → 5. Random arrays are checked against both the prefix-max version and the O(n²) brute force.</p>
<div class="worked"><b>Real run of the code below:</b> <code>6 example asserts passed; 1,000 random cases match the brute force</code></div>
<h4>Common mistakes</h4><ul><li>Adding water before updating the side's max, which can give negative water.</li><li>Moving the pointer on the taller side.</li><li>Attempting the monotonic-stack version live without practice; it is valid (O(n)) but its widths are easy to get wrong.</li></ul>`,
      code: [{ t: "Two pointers and prefix-max versions, with brute force and stress test", lang: "Python", src: String.raw`from typing import List


def trap(height: List[int]) -> int:
    """Two pointers, O(n) time, O(1) space."""
    lo, hi = 0, len(height) - 1
    left_max = right_max = 0
    water = 0
    while lo < hi:
        if height[lo] < height[hi]:
            # the right side has a wall at least height[hi] > height[lo],
            # so water at lo is decided by left_max alone
            left_max = max(left_max, height[lo])
            water += left_max - height[lo]
            lo += 1
        else:
            right_max = max(right_max, height[hi])
            water += right_max - height[hi]
            hi -= 1
    return water


def trap_prefix(height: List[int]) -> int:
    """O(n) space version: water[i] = min(max left of i, max right of i) - height[i]."""
    n = len(height)
    if n == 0:
        return 0
    lmax, rmax = [0] * n, [0] * n
    lmax[0] = height[0]
    for i in range(1, n):
        lmax[i] = max(lmax[i - 1], height[i])
    rmax[-1] = height[-1]
    for i in range(n - 2, -1, -1):
        rmax[i] = max(rmax[i + 1], height[i])
    return sum(min(lmax[i], rmax[i]) - height[i] for i in range(n))


def brute(height):
    """For every bar, scan left and right for the tallest walls: O(n^2)."""
    return sum(max(0, min(max(height[:i + 1]), max(height[i:])) - height[i]) for i in range(len(height)))


if __name__ == "__main__":
    assert trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]) == 6
    assert trap([4, 2, 0, 3, 2, 5]) == 9
    assert trap([]) == 0
    assert trap([3]) == 0
    assert trap([1, 2, 3, 4]) == 0          # monotonic: nothing trapped
    assert trap([5, 0, 5]) == 5
    import random
    rng = random.Random(8)
    for _ in range(1000):
        a = [rng.randint(0, 6) for _ in range(rng.randint(0, 15))]
        assert trap(a) == trap_prefix(a) == brute(a)
    print("6 example asserts passed; 1,000 random cases match the brute force")` }],
      follow: ["Explain why the lower side is safe to settle? → its opposite side already has a wall at least as tall, so the min is its own running max.", "Stack-based solution? → decreasing stack; on a taller bar, pop and add water for the basin between new top and current.", "2-D grid? → Trapping Rain Water II: min-heap from the border inward, O(RC log RC)."]
    },
    {
      q: "Longest Substring Without Repeating Characters.", l: "coding", src: "Classic · LeetCode 3 Longest Substring Without Repeating Characters",
      a: `<h4>Clarify</h4><p>Substring means contiguous. Which characters (ASCII, Unicode)? Empty string returns 0.</p>
<h4>Brute force</h4><p>Every substring, check that its characters are distinct: O(n³), or O(n²) by extending each start with a set.</p>
<h4>Key insight → optimal</h4><p>Longest-valid sliding window (lesson 4). The window <code>s[left..right]</code> has no repeats. Keep the last index of each character. When <code>s[right]</code> was last seen <i>inside</i> the window, jump <code>left</code> just past that copy. The check "inside the window" (<code>last[ch] &gt;= left</code>) matters; <code>"abba"</code> shows why. Real trace:</p>
<div class="tbl"><table><thead><tr><th>right</th><th>char</th><th>repeat inside window?</th><th>left</th><th>window</th><th>best</th></tr></thead><tbody><tr><td>0</td><td><code>a</code></td><td>no</td><td>0</td><td><code>a</code></td><td>1</td></tr><tr><td>1</td><td><code>b</code></td><td>no</td><td>0</td><td><code>ab</code></td><td>2</td></tr><tr><td>2</td><td><code>b</code></td><td>yes: jump left</td><td>2</td><td><code>b</code></td><td>2</td></tr><tr><td>3</td><td><code>a</code></td><td>seen before, but left of the window: ignore</td><td>2</td><td><code>ba</code></td><td>2</td></tr></tbody></table></div>
<p>At right = 3, <code>'a'</code> was last seen at index 0, which is already outside the window (left = 2). Jumping to 1 would move left <i>backwards</i> and give the wrong answer 3. Answer: <b>2</b>. (For <code>"pwwkew"</code> the code returns 3.)</p>
<h4>Complexity</h4><p>O(n) time, O(min(n, alphabet)) memory.</p>
<p><b>Measured</b> on random inputs: n = 300: brute force 62.9 ms, optimal 0.072 ms; n = 1,000: brute force 1.73 s, optimal 0.261 ms.</p>
<h4>Edge cases and tests</h4><p>Empty; one space <code>" "</code> → 1; all the same <code>"bbbbb"</code> → 1; <code>"abba"</code> (stale index); <code>"dvdf"</code>. Random strings over "abcd" are compared with the brute force.</p>
<div class="worked"><b>Real run of the code below:</b> <code>7 example asserts passed; 1,000 random cases match the brute force</code></div>
<h4>Common mistakes</h4><ul><li>Jumping left without the <code>last[ch] &gt;= left</code> check (fails on "abba").</li><li>Using a set and removing one character at a time is fine (still O(n)), but forgetting to remove before adding is not.</li><li>Recording the best before moving left.</li></ul>`,
      code: [{ t: "Last-seen-index window, with brute force and stress test", lang: "Python", src: String.raw`def length_of_longest_substring(s: str) -> int:
    last = {}        # char -> last index where it appeared
    left = 0         # window is s[left : right + 1], all distinct
    best = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:   # repeat INSIDE the current window
            left = last[ch] + 1               # jump past the earlier copy
        last[ch] = right
        best = max(best, right - left + 1)
    return best


def brute(s):
    best = 0
    for i in range(len(s)):
        for j in range(i, len(s)):
            if len(set(s[i:j + 1])) == j - i + 1:
                best = max(best, j - i + 1)
    return best


if __name__ == "__main__":
    assert length_of_longest_substring("abcabcbb") == 3
    assert length_of_longest_substring("bbbbb") == 1
    assert length_of_longest_substring("pwwkew") == 3
    assert length_of_longest_substring("") == 0
    assert length_of_longest_substring(" ") == 1
    assert length_of_longest_substring("abba") == 2     # the stale-index trap
    assert length_of_longest_substring("dvdf") == 3
    import random
    rng = random.Random(9)
    for _ in range(1000):
        s = "".join(rng.choice("abcd") for _ in range(rng.randint(0, 12)))
        assert length_of_longest_substring(s) == brute(s)
    print("7 example asserts passed; 1,000 random cases match the brute force")` }],
      follow: ["At most k distinct characters? → count map, shrink while len(count) > k.", "At most 2 repeats of each char? → count map, shrink while count[ch] > 2.", "Return the substring? → track best_left with best length."]
    },
    {
      q: "Minimum Window Substring: smallest window of s containing all characters of t (with multiplicity).", l: "coding", src: "Classic · LeetCode 76 Minimum Window Substring",
      a: `<h4>Clarify</h4><p>Multiplicity matters: t = "aa" needs two a's. Case-sensitive. Return "" if impossible. If several shortest windows exist, any is fine.</p>
<h4>Brute force</h4><p>Every substring, check coverage with a <code>Counter</code>: O(n² · alphabet) or worse.</p>
<h4>Key insight → optimal</h4><p>Shortest-valid sliding window (lesson 4). Keep <code>need = Counter(t)</code> and <code>missing = len(t)</code>, the number of characters of t still uncovered. Moving right: if <code>need[ch] &gt; 0</code> the character was useful, so <code>missing −= 1</code>; always <code>need[ch] −= 1</code> (negative means surplus). <b>While missing == 0</b> the window is valid: record it, give back <code>s[left]</code>, and move left. One integer replaces comparing two maps at every step. Real run on s = <code>"ADOBECODEBANC"</code>, t = <code>"ABC"</code>: every window the code recorded as valid, in order:</p>
<div class="worked"><code>ADOBEC, DOBECODEBA, OBECODEBA, BECODEBA, ECODEBA, CODEBA, ODEBANC, DEBANC, EBANC, BANC</code><br>shortest: <b><code>BANC</code></b></div>
<h4>Complexity</h4><p>O(|s| + |t|) time, O(alphabet) memory.</p>
<p><b>Measured</b> on random inputs: n = 100: brute force 27.6 ms, optimal 0.045 ms; n = 300: brute force 364.4 ms, optimal 0.139 ms.</p>
<h4>Edge cases and tests</h4><p>t longer than s; t with repeats ("aa"); s == t; single characters; empty s. Random strings over a 3-letter alphabet: the length must match the brute force and the result must cover t.</p>
<div class="worked"><b>Real run of the code below:</b> <code>6 example asserts passed; 500 random cases match the brute force length</code></div>
<h4>Common mistakes</h4><ul><li>Treating t as a set (ignoring multiplicity).</li><li>Decrementing <code>missing</code> for surplus characters.</li><li>Slicing the answer inside the loop (O(n) each time); store start and length instead.</li></ul>`,
      code: [{ t: "Need-map + missing counter window, with brute force and stress test", lang: "Python", src: String.raw`from collections import Counter


def min_window(s: str, t: str) -> str:
    if not t or not s:
        return ""
    need = Counter(t)
    missing = len(t)            # how many characters of t (with multiplicity) are still uncovered
    left = 0
    best_start, best_len = 0, float("inf")
    for right, ch in enumerate(s):
        if need[ch] > 0:        # this char was still needed
            missing -= 1
        need[ch] -= 1           # may go negative: surplus copies inside the window
        while missing == 0:     # window is valid: try to shrink from the left
            if right - left + 1 < best_len:
                best_start, best_len = left, right - left + 1
            need[s[left]] += 1
            if need[s[left]] > 0:   # we just removed a required char
                missing += 1
            left += 1
    return "" if best_len == float("inf") else s[best_start:best_start + best_len]


def brute(s, t):
    need = Counter(t)
    best = ""
    for i in range(len(s)):
        for j in range(i, len(s)):
            w = s[i:j + 1]
            if not Counter(need - Counter(w)) and (not best or len(w) < len(best)):
                best = w
    return best


if __name__ == "__main__":
    assert min_window("ADOBECODEBANC", "ABC") == "BANC"
    assert min_window("a", "a") == "a"
    assert min_window("a", "aa") == ""          # needs two a's
    assert min_window("aa", "aa") == "aa"
    assert min_window("ab", "b") == "b"
    assert min_window("", "a") == ""
    import random
    rng = random.Random(10)
    for _ in range(500):
        s = "".join(rng.choice("abc") for _ in range(rng.randint(0, 10)))
        t = "".join(rng.choice("abc") for _ in range(rng.randint(1, 3)))
        got, exp = min_window(s, t), brute(s, t)
        assert len(got) == len(exp)
        if got:                                  # any valid answer must cover t
            assert got in s and not (Counter(t) - Counter(got))
    print("6 example asserts passed; 500 random cases match the brute force length")` }],
      follow: ["s is huge but t is small and sparse in s? → filter s to positions of characters in t first, then run the window on that list.", "Find all anagrams / permutation of t in s? → fixed-size window of len(t).", "Smallest window containing all distinct characters of s itself? → t = set(s), same template."]
    },
    {
      q: "Subarray Sum Equals K: count contiguous subarrays whose sum is k (values may be negative).", l: "coding", src: "Classic · LeetCode 560 Subarray Sum Equals K",
      a: `<h4>Clarify</h4><p>Count subarrays (contiguous, non-empty). Values can be negative or zero, which rules out the sliding window (lesson 4 showed a real failure).</p>
<h4>Brute force</h4><p>Every (i, j) with a running sum: O(n²).</p>
<h4>Key insight → optimal</h4><p>Prefix sums plus a counting map (lesson 5). The sum of a span is P[j] − P[i]; it equals k exactly when an earlier prefix equals P[j] − k. Keep counts of prefix values seen so far, seeded with <code>{0: 1}</code> for the empty prefix, and look up <i>before</i> inserting. Real trace on <code>[1, 2, 3, -3, 3]</code>, k = 3:</p>
<div class="tbl"><table><thead><tr><th>i</th><th>x</th><th>prefix P</th><th>look up P − k</th><th>earlier prefixes found</th><th>total</th></tr></thead><tbody><tr><td>0</td><td>1</td><td>1</td><td>-2</td><td>0</td><td><b>0</b></td></tr><tr><td>1</td><td>2</td><td>3</td><td>0</td><td>1</td><td><b>1</b></td></tr><tr><td>2</td><td>3</td><td>6</td><td>3</td><td>1</td><td><b>2</b></td></tr><tr><td>3</td><td>-3</td><td>3</td><td>0</td><td>1</td><td><b>3</b></td></tr><tr><td>4</td><td>3</td><td>6</td><td>3</td><td>2</td><td><b>5</b></td></tr></tbody></table></div>
<p>Total <b>5</b>; the brute force lists them: <code>[1, 2], [1, 2, 3, -3], [3], [3, -3, 3], [3]</code>. Note the −3: a sliding window would have mishandled it.</p>
<h4>Complexity</h4><p>O(n) time, O(n) memory.</p>
<p><b>Measured</b> on random inputs: n = 300: brute force 41.8 ms, optimal 0.056 ms; n = 1,000: brute force 1.73 s, optimal 0.160 ms.</p>
<h4>Edge cases and tests</h4><p><code>[0, 0, 0]</code> with k = 0 → 6; negatives; empty; a single element equal to k. Random arrays with values −3..3 are compared with the brute force.</p>
<div class="worked"><b>Real run of the code below:</b> <code>6 example asserts passed; 1,000 random cases match the brute force</code></div>
<h4>Common mistakes</h4><ul><li>Forgetting the <code>{0: 1}</code> seed (misses spans that start at index 0).</li><li>Inserting before looking up (with k = 0 counts empty spans).</li><li>Using a sliding window: wrong with negatives.</li></ul>`,
      code: [{ t: "Prefix sum + count map, with brute force and stress test", lang: "Python", src: String.raw`from collections import defaultdict
from typing import List


def subarray_sum(nums: List[int], k: int) -> int:
    """Count contiguous subarrays summing to k. Works with negatives. O(n)."""
    count_of_prefix = defaultdict(int)
    count_of_prefix[0] = 1        # the empty prefix: lets a subarray start at index 0
    prefix = 0
    total = 0
    for x in nums:
        prefix += x
        # sum(i+1..j) = prefix_j - prefix_i == k  <=>  prefix_i == prefix_j - k
        total += count_of_prefix[prefix - k]
        count_of_prefix[prefix] += 1   # insert AFTER querying, or k == 0 counts empty subarrays
    return total


def brute(nums, k):
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i, n) if sum(nums[i:j + 1]) == k)


if __name__ == "__main__":
    assert subarray_sum([1, 1, 1], 2) == 2
    assert subarray_sum([1, 2, 3], 3) == 2
    assert subarray_sum([1, -1, 0], 0) == 3       # negatives and zero
    assert subarray_sum([0, 0, 0], 0) == 6
    assert subarray_sum([], 0) == 0
    assert subarray_sum([3], 3) == 1
    import random
    rng = random.Random(11)
    for _ in range(1000):
        a = [rng.randint(-3, 3) for _ in range(rng.randint(0, 12))]
        k = rng.randint(-4, 4)
        assert subarray_sum(a, k) == brute(a, k)
    print("6 example asserts passed; 1,000 random cases match the brute force")` }],
      follow: ["Longest subarray with sum k? → store the first index of each prefix instead of counts.", "Sum divisible by k? → count prefixes mod k (Python % is non-negative, careful in Go).", "Only non-negative numbers? → a sliding window also works, O(1) space."]
    },
    {
      q: "Search in Rotated Sorted Array: find target in O(log n).", l: "coding", src: "Classic · LeetCode 33 Search in Rotated Sorted Array",
      a: `<h4>Clarify</h4><p>Distinct values, sorted ascending, then rotated at an unknown point. Return the index or −1, in O(log n).</p>
<h4>Brute force</h4><p>Linear scan, O(n). Or find the rotation point with one binary search and then search the right half with another.</p>
<h4>Key insight → optimal</h4><p>At any mid, <b>at least one half is sorted</b> (lesson 6). If <code>nums[lo] &lt;= nums[mid]</code>, the left half is sorted, and a single range check says whether the target is in it; otherwise the right half is sorted. Keep the half that can contain the target. This version uses the closed range <code>while lo &lt;= hi</code> because it returns as soon as it finds an exact match. Real trace on <code>[4, 5, 6, 7, 0, 1, 2]</code>, target 0:</p>
<div class="tbl"><table><thead><tr><th>lo</th><th>hi</th><th>mid (value)</th><th>reasoning</th></tr></thead><tbody><tr><td>0</td><td>6</td><td>3 (7)</td><td>left half [4, 5, 6, 7] sorted; 0 is not in [4, 7): go right</td></tr><tr><td>4</td><td>6</td><td>5 (1)</td><td>left half [0, 1] sorted; 0 is in [0, 1): go left</td></tr><tr><td>4</td><td>4</td><td>4 (0)</td><td>found</td></tr></tbody></table></div>
<p>Found at index <b>4</b>.</p>
<h4>Complexity</h4><p>O(log n) time, O(1) memory.</p>
<p><b>Measured</b> on random inputs: n = 10,000: 1,000 lookups with list.index 68.9 ms, 1,000 lookups with this search 2.91 ms; n = 100,000: 1,000 lookups with list.index 686.2 ms, 1,000 lookups with this search 4.29 ms; n = 1,000,000: 1,000 lookups with list.index 8.25 s, 1,000 lookups with this search 6.53 ms.</p>
<h4>Edge cases and tests</h4><p>One element; not rotated; two elements <code>[3, 1]</code> (needs <code>&lt;=</code> because lo == mid); target absent; empty. Random sorted arrays are rotated at a random point and compared with <code>list.index</code>.</p>
<div class="worked"><b>Real run of the code below:</b> <code>6 example asserts passed; 2,000 random rotated arrays match list.index</code></div>
<h4>Common mistakes</h4><ul><li><code>&lt;</code> instead of <code>&lt;=</code> when comparing nums[lo] and nums[mid] (fails on <code>[3, 1]</code>).</li><li>Wrong inclusive or exclusive ends in the range check.</li><li>Claiming O(log n) when duplicates are allowed: the worst case becomes O(n).</li></ul>`,
      code: [{ t: "One-pass rotated binary search, with randomised check against list.index", lang: "Python", src: String.raw`from typing import List


def search(nums: List[int], target: int) -> int:
    """Distinct values, sorted then rotated. O(log n)."""
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:                  # left half [lo..mid] is sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:                                      # right half [mid..hi] is sorted
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1


if __name__ == "__main__":
    assert search([4, 5, 6, 7, 0, 1, 2], 0) == 4
    assert search([4, 5, 6, 7, 0, 1, 2], 3) == -1
    assert search([1], 0) == -1
    assert search([1], 1) == 0
    assert search([3, 1], 1) == 1                  # the "<=" in nums[lo] <= nums[mid] matters here
    assert search([], 5) == -1
    import random
    rng = random.Random(12)
    for _ in range(2000):
        base = sorted(rng.sample(range(-50, 50), rng.randint(1, 15)))
        r = rng.randrange(len(base))
        a = base[r:] + base[:r]
        t = rng.randint(-55, 55)
        got = search(a, t)
        assert got == (a.index(t) if t in a else -1)
    print("6 example asserts passed; 2,000 random rotated arrays match list.index")` }],
      follow: ["Find the minimum (pivot)? → first-true search with ok(i) = nums[i] ≤ nums[−1].", "Duplicates allowed? → when nums[lo] == nums[mid] == nums[hi], shrink both ends by one; worst case O(n).", "How many times was it rotated? → index of the minimum."]
    },
    {
      q: "Koko Eating Bananas: minimum eating speed to finish all piles within h hours.", l: "coding", src: "Classic · LeetCode 875 Koko Eating Bananas",
      a: `<h4>Clarify</h4><p>Each hour Koko eats up to k bananas from one pile; a pile of p takes ⌈p / k⌉ hours. h is at least the number of piles, so an answer exists. Piles up to 10⁹.</p>
<h4>Brute force</h4><p>Try k = 1, 2, 3, … until it fits: O(n · max(pile)), up to 10⁴ × 10⁹ steps.</p>
<h4>Key insight → optimal</h4><p><b>Binary search on the answer</b> (lesson 6). If speed k finishes in time, any faster speed does too: feasibility is monotonic. The answer is in [1, max(piles)]: at the maximum speed each pile takes one hour. Real hours needed for piles <code>[3, 6, 7, 11]</code>: k=1 → 27 h, k=2 → 15 h, k=3 → 10 h, k=4 → 8 h, k=5 → 8 h. With h = 8, the real search:</p>
<div class="tbl"><table><thead><tr><th>range [lo, hi]</th><th>try mid</th><th>hours</th><th>≤ h?</th></tr></thead><tbody><tr><td>[1, 11]</td><td>6</td><td>6</td><td>yes: hi = 6</td></tr><tr><td>[1, 6]</td><td>3</td><td>10</td><td>no: lo = 4</td></tr><tr><td>[4, 6]</td><td>5</td><td>8</td><td>yes: hi = 5</td></tr><tr><td>[4, 5]</td><td>4</td><td>8</td><td>yes: hi = 4</td></tr></tbody></table></div>
<p>Answer <b>4</b>.</p>
<h4>Complexity</h4><p>O(n log M) time where M = max(pile), about 30 iterations for 10⁹. O(1) memory.</p>
<p><b>Measured</b> on random inputs: n = 100: try every speed 204.7 ms, binary search 0.144 ms; n = 1,000: try every speed 2.00 s, binary search 1.54 ms.</p>
<h4>Edge cases and tests</h4><p>h equal to the number of piles → max(piles); one pile; a pile of 10⁹ with h = 2 → 5 × 10⁸. Random cases are compared with the linear search.</p>
<div class="worked"><b>Real run of the code below:</b> <code>5 example asserts passed; 500 random cases match the brute force</code></div>
<h4>Common mistakes</h4><ul><li>Starting lo at 0 (division by zero).</li><li>Ceiling as <code>p // k + 1</code> (wrong when k divides p); use <code>(p + k − 1) // k</code>.</li><li><code>while lo &lt;= hi</code> with <code>hi = mid</code>: an infinite loop (lesson 6 shows a real one).</li><li>In Go or Java, summing hours in 32-bit integers can overflow; use int64.</li></ul>`,
      code: [{ t: "Binary search on the answer, with brute force and stress test", lang: "Python", src: String.raw`from typing import List


def hours_needed(piles: List[int], k: int) -> int:
    return sum((p + k - 1) // k for p in piles)   # integer ceil(p / k)


def min_eating_speed(piles: List[int], h: int) -> int:
    """Smallest k in [1, max(piles)] with hours_needed(k) <= h. Requires h >= len(piles)."""
    lo, hi = 1, max(piles)            # hi is always feasible: one pile per hour
    while lo < hi:                    # invariant: answer is in [lo, hi]
        mid = (lo + hi) // 2
        if hours_needed(piles, mid) <= h:
            hi = mid                  # mid works; maybe something smaller does too
        else:
            lo = mid + 1              # mid too slow; answer is strictly bigger
    return lo


def brute(piles, h):
    k = 1
    while hours_needed(piles, k) > h:
        k += 1
    return k


if __name__ == "__main__":
    assert min_eating_speed([3, 6, 7, 11], 8) == 4
    assert min_eating_speed([30, 11, 23, 4, 20], 5) == 30
    assert min_eating_speed([30, 11, 23, 4, 20], 6) == 23
    assert min_eating_speed([1], 1) == 1
    assert min_eating_speed([10 ** 9], 2) == 5 * 10 ** 8     # big values: still ~30 iterations
    import random
    rng = random.Random(13)
    for _ in range(500):
        piles = [rng.randint(1, 30) for _ in range(rng.randint(1, 6))]
        h = rng.randint(len(piles), 40)
        assert min_eating_speed(piles, h) == brute(piles, h)
    print("5 example asserts passed; 500 random cases match the brute force")` }, { t: "Go version with overflow-safe mid (ran: all tests passed)", lang: "Go", src: String.raw`package main

import (
	"fmt"
	"slices"
)

func minEatingSpeed(piles []int, h int) int {
	lo, hi := 1, slices.Max(piles)
	for lo < hi {
		mid := lo + (hi-lo)/2 // overflow-safe form; matters in Go/Java/C++, not Python
		hours := 0
		for _, p := range piles {
			hours += (p + mid - 1) / mid
		}
		if hours <= h {
			hi = mid
		} else {
			lo = mid + 1
		}
	}
	return lo
}

func main() {
	if k := minEatingSpeed([]int{3, 6, 7, 11}, 8); k != 4 {
		panic(k)
	}
	if k := minEatingSpeed([]int{30, 11, 23, 4, 20}, 6); k != 23 {
		panic(k)
	}
	fmt.Println("all tests passed")
}` }],
      follow: ["Capacity to Ship Packages in D Days? → same template; lo = max(weights), hi = sum(weights), greedy day count.", "Split Array Largest Sum? → identical to shipping capacity.", "Tighter lower bound? → lo = ceil(sum / h) cuts iterations slightly."]
    },
    {
      q: "Valid Parentheses: is the bracket string correctly matched and nested?", l: "coding", src: "Classic · LeetCode 20 Valid Parentheses",
      a: `<h4>Clarify</h4><p>Only the six bracket characters? Is the empty string valid? Assume yes and yes.</p>
<h4>Brute force</h4><p>Repeatedly delete adjacent pairs <code>()</code>, <code>[]</code>, <code>{}</code> until nothing changes; valid if the string becomes empty. O(n²) in the worst case.</p>
<h4>Key insight → optimal</h4><p>A stack (lesson 7). Push every opener. On a closer, the top of the stack must be its matching opener; pop it. At the end the stack must be empty. The stack holds exactly "what is still open, innermost last". Real traces:</p>
<p><code>{[()]}</code> → <b>valid</b></p><div class="tbl"><table><thead><tr><th>char</th><th>stack after</th><th>note</th></tr></thead><tbody><tr><td><code>{</code></td><td><code>{</code></td><td>push</td></tr><tr><td><code>[</code></td><td><code>{[</code></td><td>push</td></tr><tr><td><code>(</code></td><td><code>{[(</code></td><td>push</td></tr><tr><td><code>)</code></td><td><code>{[</code></td><td>matches, pop</td></tr><tr><td><code>]</code></td><td><code>{</code></td><td>matches, pop</td></tr><tr><td><code>}</code></td><td>empty</td><td>matches, pop</td></tr></tbody></table></div><p><code>([)]</code> → <b>invalid</b></p><div class="tbl"><table><thead><tr><th>char</th><th>stack after</th><th>note</th></tr></thead><tbody><tr><td><code>(</code></td><td><code>(</code></td><td>push</td></tr><tr><td><code>[</code></td><td><code>([</code></td><td>push</td></tr><tr><td><code>)</code></td><td><code>([</code></td><td>top is [, expected (: invalid</td></tr></tbody></table></div>
<p><code>([)]</code> has matching counts but the wrong nesting order; only a stack (not counters) catches it.</p>
<h4>Complexity</h4><p>O(n) time, O(n) memory in the worst case (all openers).</p>
<p><b>Measured</b> on random inputs: n = 1,000: pair-deleting brute force 0.732 ms, stack 0.072 ms; n = 10,000: pair-deleting brute force 64.8 ms, stack 0.709 ms.</p>
<p>The brute force stays fairly fast because <code>str.replace</code> runs in C, but it is still quadratic: on the nested benchmark input of 9,996 characters it rescanned the whole string 3,334 times.</p>
<h4>Edge cases and tests</h4><p>Empty string; only openers <code>"((("</code>; a closer on an empty stack <code>"))"</code>; interleaved <code>"([)]"</code>. Random bracket strings are compared with the pair-deleting brute force.</p>
<div class="worked"><b>Real run of the code below:</b> <code>9 example asserts passed; 2,000 random cases match the brute force</code></div>
<h4>Common mistakes</h4><ul><li>Counting each bracket type instead of using a stack (passes "([)]").</li><li>Reading <code>stack[-1]</code> without checking the stack is empty.</li><li>Forgetting the final "stack is empty" check.</li></ul>`,
      code: [{ t: "Stack with a closer → opener map, with brute force and stress test", lang: "Python", src: String.raw`def is_valid(s: str) -> bool:
    match = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in match:
            if not stack or stack[-1] != match[ch]:   # closer with no opener, or wrong type
                return False
            stack.pop()
        else:
            stack.append(ch)
    return not stack                                  # leftover openers mean invalid


def brute(s: str) -> bool:
    """Keep deleting adjacent pairs "()", "[]", "{}" until nothing changes: O(n^2)."""
    prev = None
    while prev != s:
        prev = s
        s = s.replace("()", "").replace("[]", "").replace("{}", "")
    return s == ""


if __name__ == "__main__":
    assert is_valid("()")
    assert is_valid("()[]{}")
    assert is_valid("{[()()]}")
    assert is_valid("")
    assert not is_valid("(]")
    assert not is_valid("([)]")       # interleaved: counts match but order is wrong
    assert not is_valid("(((")        # leftover openers
    assert not is_valid("))")         # closer on empty stack
    assert not is_valid("]")
    import random
    rng = random.Random(14)
    for _ in range(2000):
        s = "".join(rng.choice("()[]{}") for _ in range(rng.randint(0, 10)))
        assert is_valid(s) == brute(s), s
    print("9 example asserts passed; 2,000 random cases match the brute force")` }, { t: "Go version (ran: all tests passed)", lang: "Go", src: String.raw`package main

import "fmt"

func isValid(s string) bool {
	match := map[rune]rune{')': '(', ']': '[', '}': '{'}
	stack := []rune{}
	for _, ch := range s {
		if open, isCloser := match[ch]; isCloser {
			if len(stack) == 0 || stack[len(stack)-1] != open {
				return false
			}
			stack = stack[:len(stack)-1]
		} else {
			stack = append(stack, ch)
		}
	}
	return len(stack) == 0
}

func main() {
	for s, want := range map[string]bool{"()[]{}": true, "{[()]}": true, "": true, "([)]": false, "((": false, "]": false} {
		if isValid(s) != want {
			panic(s)
		}
	}
	fmt.Println("all tests passed")
}` }],
      follow: ["Only one bracket type? → a counter that must never go negative and ends at 0, O(1) space.", "Minimum insertions/removals to make it valid? → counter-based greedy (LeetCode 921, 1249).", "Longest valid parentheses substring? → stack of indices with a base index, or DP."]
    },
    {
      q: "Daily Temperatures: for each day, how many days until a warmer temperature?", l: "coding", src: "Classic · LeetCode 739 Daily Temperatures",
      a: `<h4>Clarify</h4><p>"Warmer" means strictly greater. If no warmer day follows, the answer is 0.</p>
<h4>Brute force</h4><p>For each day, scan forward until a warmer day: O(n²) when temperatures keep falling.</p>
<h4>Key insight → optimal</h4><p>Next greater element with a monotonic stack (lesson 7). The stack holds indices of days still waiting for a warmer day; their temperatures decrease from bottom to top. Each new day pops every cooler day on top, and the popped day's answer is the distance. Real trace on <code>[73, 74, 75, 71, 69, 72, 76, 73]</code>:</p>
<div class="tbl"><table><thead><tr><th>i</th><th>temp</th><th>resolved (day, temp → days waited)</th><th>waiting stack (temps)</th></tr></thead><tbody><tr><td>0</td><td>73</td><td>none</td><td>[73]</td></tr><tr><td>1</td><td>74</td><td>day 0 (73) → 1</td><td>[74]</td></tr><tr><td>2</td><td>75</td><td>day 1 (74) → 1</td><td>[75]</td></tr><tr><td>3</td><td>71</td><td>none</td><td>[75, 71]</td></tr><tr><td>4</td><td>69</td><td>none</td><td>[75, 71, 69]</td></tr><tr><td>5</td><td>72</td><td>day 4 (69) → 1, day 3 (71) → 2</td><td>[75, 72]</td></tr><tr><td>6</td><td>76</td><td>day 5 (72) → 1, day 2 (75) → 4</td><td>[76]</td></tr><tr><td>7</td><td>73</td><td>none</td><td>[76, 73]</td></tr></tbody></table></div>
<p>Days left on the stack never see a warmer day and keep 0. Answer: <b>[1, 1, 4, 2, 1, 1, 0, 0]</b>.</p>
<h4>Complexity</h4><p>O(n) time (each index pushed and popped at most once), O(n) memory.</p>
<p><b>Measured</b> on random inputs: n = 1,000: brute force (falling temperatures) 23.6 ms, stack 0.099 ms; n = 10,000: brute force (falling temperatures) 2.40 s, stack 1.06 ms.</p>
<h4>Edge cases and tests</h4><p>Strictly increasing; all equal (equal is not warmer → all 0); single day; empty. Random arrays with many repeats are compared with the brute force.</p>
<div class="worked"><b>Real run of the code below:</b> <code>5 example asserts passed; 1,000 random cases match the brute force</code></div>
<h4>Common mistakes</h4><ul><li>Popping on <code>&lt;=</code> instead of <code>&lt;</code>, so equal temperatures count as warmer.</li><li>Pushing temperatures instead of indices (you need the index to compute the distance).</li><li>Thinking the nested while makes it O(n²).</li></ul>`,
      code: [{ t: "Monotonic stack, with brute force and stress test", lang: "Python", src: String.raw`from typing import List


def daily_temperatures(temps: List[int]) -> List[int]:
    n = len(temps)
    answer = [0] * n
    stack = []                      # indices of days still waiting for a warmer day; temps decreasing
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:   # today resolves every cooler day on top
            j = stack.pop()
            answer[j] = i - j
        stack.append(i)
    return answer                   # days left on the stack keep 0: no warmer day


def brute(temps):
    n = len(temps)
    out = [0] * n
    for i in range(n):
        for j in range(i + 1, n):
            if temps[j] > temps[i]:
                out[i] = j - i
                break
    return out


if __name__ == "__main__":
    assert daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73]) == [1, 1, 4, 2, 1, 1, 0, 0]
    assert daily_temperatures([30, 40, 50, 60]) == [1, 1, 1, 0]
    assert daily_temperatures([30, 60, 90]) == [1, 1, 0]
    assert daily_temperatures([50, 50, 50]) == [0, 0, 0]       # equal is not warmer
    assert daily_temperatures([]) == []
    import random
    rng = random.Random(15)
    for _ in range(1000):
        a = [rng.randint(30, 40) for _ in range(rng.randint(0, 15))]
        assert daily_temperatures(a) == brute(a)
    print("5 example asserts passed; 1,000 random cases match the brute force")` }],
      follow: ["O(1) extra space? → iterate right to left and jump using already-computed answers (i + answer[i]).", "Online stock span? → previous greater-or-equal with a stack of (price, span).", "Circular array (Next Greater Element II)? → loop 2n times using i % n."]
    },
    {
      q: "Largest Rectangle in Histogram.", l: "coding", src: "Classic · LeetCode 84 Largest Rectangle in Histogram",
      a: `<h4>Clarify</h4><p>Bars of width 1 and non-negative height; the rectangle must lie inside the bars.</p>
<h4>Brute force</h4><p>For each start, extend right while tracking the minimum height: O(n²).</p>
<h4>Key insight → optimal</h4><p>The best rectangle that uses bar j at its full height stretches left to just after the previous <i>smaller</i> bar and right to just before the next <i>smaller</i> bar. An <b>increasing</b> monotonic stack (lesson 7) finds both: when a lower bar i arrives, the popped bar j has its right edge at i − 1, and the new top of the stack is its left neighbour. A sentinel bar of height 0 at the end flushes the stack. Real trace on <code>[2, 1, 5, 6, 2, 3]</code>, one row per pop:</p>
<div class="tbl"><table><thead><tr><th>at i</th><th>popped bar (height)</th><th>spans columns</th><th>area</th><th>best</th></tr></thead><tbody><tr><td>1</td><td>0 (2)</td><td>0..0</td><td>2 × 1 = 2</td><td>2</td></tr><tr><td>4</td><td>3 (6)</td><td>3..3</td><td>6 × 1 = 6</td><td>6</td></tr><tr><td>4</td><td>2 (5)</td><td>2..3</td><td>5 × 2 = 10</td><td>10</td></tr><tr><td>6</td><td>5 (3)</td><td>5..5</td><td>3 × 1 = 3</td><td>10</td></tr><tr><td>6</td><td>4 (2)</td><td>2..5</td><td>2 × 4 = 8</td><td>10</td></tr><tr><td>6</td><td>1 (1)</td><td>0..5</td><td>1 × 6 = 6</td><td>10</td></tr></tbody></table></div>
<p>Best: <b>10</b>, the bars of height 5 and 6 at columns 2..3.</p>
<h4>Complexity</h4><p>O(n) time, O(n) memory.</p>
<p><b>Measured</b> on random inputs: n = 1,000: brute force 199.9 ms, optimal 0.471 ms; n = 10,000: brute force 21.56 s, optimal 4.63 ms.</p>
<h4>Edge cases and tests</h4><p>Empty; all equal <code>[3, 3, 3]</code> → 9; increasing <code>[1, 2, 3, 4, 5]</code> → 9; zeros. Random arrays are compared with the brute force.</p>
<div class="worked"><b>Real run of the code below:</b> <code>6 example asserts passed; 1,000 random cases match the brute force</code></div>
<h4>Common mistakes</h4><ul><li>Forgetting the sentinel, so bars left on the stack are never measured (the last three rows of the trace come from it).</li><li>Width off by one: the span is (new top + 1) to (i − 1).</li><li>Pushing heights instead of indices.</li></ul>`,
      code: [{ t: "Increasing stack with sentinel, with brute force and stress test", lang: "Python", src: String.raw`from typing import List


def largest_rectangle_area(heights: List[int]) -> int:
    stack = []          # indices with increasing heights
    best = 0
    for i, h in enumerate(heights + [0]):        # sentinel 0 flushes the stack at the end
        while stack and heights[stack[-1]] >= h:
            top = stack.pop()
            height = heights[top]
            # bar 'top' extends right up to i-1 and left up to (new stack top)+1
            left = stack[-1] + 1 if stack else 0
            best = max(best, height * (i - left))
        stack.append(i)
    return best


def brute(heights):
    best = 0
    for i in range(len(heights)):
        low = heights[i]
        for j in range(i, len(heights)):
            low = min(low, heights[j])
            best = max(best, low * (j - i + 1))
    return best


if __name__ == "__main__":
    assert largest_rectangle_area([2, 1, 5, 6, 2, 3]) == 10
    assert largest_rectangle_area([2, 4]) == 4
    assert largest_rectangle_area([]) == 0
    assert largest_rectangle_area([3, 3, 3]) == 9
    assert largest_rectangle_area([1, 2, 3, 4, 5]) == 9
    assert largest_rectangle_area([0, 0]) == 0
    import random
    rng = random.Random(16)
    for _ in range(1000):
        a = [rng.randint(0, 8) for _ in range(rng.randint(0, 12))]
        assert largest_rectangle_area(a) == brute(a)
    print("6 example asserts passed; 1,000 random cases match the brute force")` }],
      follow: ["Maximal Rectangle in a binary matrix? → build a histogram per row (heights of consecutive 1s) and run this per row: O(R × C).", "Why non-strict >= when popping? → equal bars get merged; either choice works if consistent, and >= keeps the stack strictly increasing.", "Divide and conquer alternative? → split at the minimum, O(n log n) average, O(n²) worst."]
    },
    {
      q: "Merge Intervals: merge all overlapping intervals.", l: "coding", src: "Classic · LeetCode 56 Merge Intervals",
      a: `<h4>Clarify</h4><p>Do touching intervals like [1, 4] and [4, 5] merge? Usually yes. Is the input sorted? Assume not.</p>
<h4>Brute force</h4><p>Repeatedly merge any overlapping pair until none is left: O(n²) or worse. The check in the code instead marks every covered half-step on a number line and reads the runs back, which is simple and obviously correct for small integer inputs.</p>
<h4>Key insight → optimal</h4><p>Sort by start (lesson 8). Then each interval either overlaps the last merged block (extend it, using <code>max</code> of the ends) or starts a new block. Real trace on <code>[[1, 3], [2, 6], [8, 10], [15, 18]]</code>:</p>
<div class="tbl"><table><thead><tr><th>next interval</th><th>action</th><th>merged so far</th></tr></thead><tbody><tr><td>[1, 3]</td><td>gap: new block</td><td>[[1, 3]]</td></tr><tr><td>[2, 6]</td><td>overlaps: extend</td><td>[[1, 6]]</td></tr><tr><td>[8, 10]</td><td>gap: new block</td><td>[[1, 6], [8, 10]]</td></tr><tr><td>[15, 18]</td><td>gap: new block</td><td>[[1, 6], [8, 10], [15, 18]]</td></tr></tbody></table></div>
<h4>Complexity</h4><p>O(n log n) time for the sort, O(n) memory for the output.</p>
<p><b>Measured</b> on random inputs: n = 1,000: number-line check 1.07 ms, sort and scan 0.461 ms; n = 10,000: number-line check 16.5 ms, sort and scan 6.78 ms.</p>
<p>The number-line check is fast here only because the intervals are short; its cost grows with the total covered length, not with n.</p>
<h4>Edge cases and tests</h4><p>Touching <code>[[1, 4], [4, 5]]</code> → <code>[[1, 5]]</code>; nested <code>[[1, 10], [2, 3], [4, 5]]</code> (needs max); unsorted input; empty. Random interval sets are compared with the number-line check.</p>
<div class="worked"><b>Real run of the code below:</b> <code>5 example asserts passed; 1,000 random cases match the brute force</code></div>
<h4>Common mistakes</h4><ul><li>Setting the end to the new interval's end without <code>max</code> (breaks nested intervals).</li><li>Not sorting first, or sorting by end.</li><li>Using <code>&lt;</code> where touching intervals should merge.</li></ul>`,
      code: [{ t: "Sort and single scan, with number-line check and stress test", lang: "Python", src: String.raw`from typing import List


def merge(intervals: List[List[int]]) -> List[List[int]]:
    out = []
    for start, end in sorted(intervals, key=lambda iv: iv[0]):
        if out and start <= out[-1][1]:          # overlaps (or touches) the last merged interval
            out[-1][1] = max(out[-1][1], end)    # max: the new one may be nested inside
        else:
            out.append([start, end])
    return out


def brute(intervals):
    # mark every covered half-step on a number line, then read the runs back
    pts = set()
    for s, e in intervals:
        for x in range(2 * s, 2 * e + 1):
            pts.add(x)
    out, run = [], None
    for x in sorted(pts):
        if run and x == run[1] + 1:
            run[1] = x
        else:
            if run:
                out.append(run)
            run = [x, x]
    if run:
        out.append(run)
    return [[a // 2, b // 2] for a, b in out]


if __name__ == "__main__":
    assert merge([[1, 3], [2, 6], [8, 10], [15, 18]]) == [[1, 6], [8, 10], [15, 18]]
    assert merge([[1, 4], [4, 5]]) == [[1, 5]]              # touching intervals merge
    assert merge([[1, 10], [2, 3], [4, 5]]) == [[1, 10]]    # nested: need max()
    assert merge([[5, 6], [1, 2]]) == [[1, 2], [5, 6]]      # unsorted input
    assert merge([]) == []
    import random
    rng = random.Random(17)
    for _ in range(1000):
        ivs = []
        for _ in range(rng.randint(0, 6)):
            s = rng.randint(0, 15)
            ivs.append([s, s + rng.randint(0, 5)])
        assert merge(ivs) == brute(ivs)
    print("5 example asserts passed; 1,000 random cases match the brute force")` }],
      follow: ["Insert Interval into a sorted, non-overlapping list? → O(n): copy those ending before, merge the overlapping ones, copy the rest.", "Intervals arrive as a stream? → keep a sorted structure (sortedcontainers / balanced BST) and merge neighbours on insert.", "Total covered length? → merge, then sum lengths."]
    },
    {
      q: "Meeting Rooms II: minimum number of rooms needed for all meetings.", l: "coding", src: "Classic · LeetCode 253 Meeting Rooms II",
      a: `<h4>Clarify</h4><p>Are meetings half-open, so one ending at 5 and one starting at 5 can share a room? Confirm; it decides the tie-break.</p>
<h4>Brute force</h4><p>For every start time, count meetings in progress: O(n²). The answer is the maximum.</p>
<h4>Key insight → optimal</h4><p>Two equivalent O(n log n) methods. <b>Sweep line</b> (lesson 8): +1 at each start, −1 at each end, ends before starts at equal times, peak running count. <b>Min-heap of end times</b>: sort by start; the heap holds the end time of each room in use; if the earliest-ending room is free (<code>heap[0] &lt;= start</code>) reuse it, else open a new room. A <b>heap</b> is a structure that always gives the smallest item in O(1) and adds or removes items in O(log n); Python's is <code>heapq</code> (heaps are taught fully in Core 2, lesson 5). Real trace of the heap method on <code>[[0, 30], [5, 10], [15, 20]]</code>:</p>
<div class="tbl"><table><thead><tr><th>meeting</th><th>decision</th><th>end times of rooms in use</th></tr></thead><tbody><tr><td>[0, 30]</td><td>new room</td><td>[30]</td></tr><tr><td>[5, 10]</td><td>new room</td><td>[10, 30]</td></tr><tr><td>[15, 20]</td><td>reuse room freed at 10</td><td>[20, 30]</td></tr></tbody></table></div>
<p>Rooms needed: <b>2</b>.</p>
<h4>Complexity</h4><p>O(n log n) time, O(n) memory, for both methods.</p>
<p><b>Measured</b> on random inputs: n = 1,000: brute force 98.3 ms, heap 0.579 ms; n = 10,000: brute force 9.53 s, heap 9.22 ms.</p>
<h4>Edge cases and tests</h4><p>Back-to-back <code>[1, 5], [5, 10]</code> → 1; three identical meetings → 3; empty → 0. Random meeting sets: heap, sweep line and brute force must all agree.</p>
<div class="worked"><b>Real run of the code below:</b> <code>5 example asserts passed; 1,000 random cases match the brute force</code></div>
<h4>Common mistakes</h4><ul><li><code>&lt;</code> instead of <code>&lt;=</code> in the reuse check, so back-to-back meetings get separate rooms.</li><li>Sorting by end for the heap method.</li><li>In the sweep line, processing starts before ends at the same time.</li></ul>`,
      code: [{ t: "Heap and sweep-line versions, with brute force and stress test", lang: "Python", src: String.raw`import heapq
from typing import List


def min_meeting_rooms(intervals: List[List[int]]) -> int:
    """Min-heap of end times of meetings currently holding a room. O(n log n)."""
    ends = []
    for start, end in sorted(intervals):
        if ends and ends[0] <= start:      # earliest-ending room is free by now: reuse it
            heapq.heapreplace(ends, end)
        else:
            heapq.heappush(ends, end)      # every room busy: open a new one
    return len(ends)


def min_meeting_rooms_sweep(intervals: List[List[int]]) -> int:
    """Sweep line: +1 at each start, -1 at each end; ends sort before starts at the same time."""
    events = []
    for s, e in intervals:
        events.append((s, 1))
        events.append((e, -1))
    events.sort()                          # (t, -1) < (t, 1): a room freed at t can be reused at t
    rooms = best = 0
    for _, delta in events:
        rooms += delta
        best = max(best, rooms)
    return best


def brute(intervals):
    times = {t for s, e in intervals for t in (s, e)}
    return max((sum(1 for s, e in intervals if s <= t < e) for t in times), default=0)


if __name__ == "__main__":
    assert min_meeting_rooms([[0, 30], [5, 10], [15, 20]]) == 2
    assert min_meeting_rooms([[7, 10], [2, 4]]) == 1
    assert min_meeting_rooms([[1, 5], [5, 10]]) == 1        # back-to-back shares a room
    assert min_meeting_rooms([[1, 5], [1, 5], [1, 5]]) == 3
    assert min_meeting_rooms([]) == 0
    import random
    rng = random.Random(18)
    for _ in range(1000):
        ivs = []
        for _ in range(rng.randint(0, 8)):
            s = rng.randint(0, 20)
            ivs.append([s, s + rng.randint(1, 6)])
        assert min_meeting_rooms(ivs) == min_meeting_rooms_sweep(ivs) == brute(ivs)
    print("5 example asserts passed; 1,000 random cases match the brute force")` }],
      follow: ["Return which room each meeting gets? → heap of (end, room_id) plus a heap of free room ids (LeetCode 2402 variant).", "Meeting Rooms I (can one person attend all)? → sort and check adjacent overlap.", "Times are minutes in a single day? → difference array over 1,440 slots, O(n + 1440)."]
    },
    {
      q: "Sliding Window Maximum: the maximum of every window of size k, in O(n).", l: "coding", src: "Classic · LeetCode 239 Sliding Window Maximum",
      a: `<h4>Clarify</h4><p>1 ≤ k ≤ n; values may be negative; return n − k + 1 maxima.</p>
<h4>Brute force</h4><p><code>max</code> of every window: O(n · k), which is O(n²) when k is about n/2.</p>
<h4>Key insight → optimal</h4><p>A monotonic deque of indices (lesson 7) whose values decrease from front to back. For each new element: drop the front if it has left the window; pop from the back every value ≤ the new one (it can never be a maximum again); push the new index. The front is the window maximum. Real trace on <code>[1, 3, -1, -3, 5, 3, 6, 7]</code>, k = 3:</p>
<div class="tbl"><table><thead><tr><th>i</th><th>x</th><th>expired at front</th><th>popped from back</th><th>deque values</th><th>window max</th></tr></thead><tbody><tr><td>0</td><td>1</td><td></td><td></td><td>[1]</td><td>window not full</td></tr><tr><td>1</td><td>3</td><td></td><td>1</td><td>[3]</td><td>window not full</td></tr><tr><td>2</td><td>-1</td><td></td><td></td><td>[3, -1]</td><td><b>3</b></td></tr><tr><td>3</td><td>-3</td><td></td><td></td><td>[3, -1, -3]</td><td><b>3</b></td></tr><tr><td>4</td><td>5</td><td>3</td><td>-3, -1</td><td>[5]</td><td><b>5</b></td></tr><tr><td>5</td><td>3</td><td></td><td></td><td>[5, 3]</td><td><b>5</b></td></tr><tr><td>6</td><td>6</td><td></td><td>3, 5</td><td>[6]</td><td><b>6</b></td></tr><tr><td>7</td><td>7</td><td></td><td>6</td><td>[7]</td><td><b>7</b></td></tr></tbody></table></div>
<p>Answer: <b>[3, 3, 5, 5, 6, 7]</b>.</p>
<h4>Complexity</h4><p>O(n) time (each index enters and leaves the deque once), O(k) memory.</p>
<p><b>Measured</b> on random inputs: n = 1,000: max of each window (k = n/2) 5.86 ms, deque 0.333 ms; n = 10,000: max of each window (k = n/2) 587.0 ms, deque 3.34 ms.</p>
<h4>Edge cases and tests</h4><p>k = 1 (output equals input); k = n; decreasing input (front expiry matters); all equal. Random arrays and k are compared with the brute force.</p>
<div class="worked"><b>Real run of the code below:</b> <code>5 example asserts passed; 1,000 random cases match the brute force</code></div>
<h4>Common mistakes</h4><ul><li>Storing values instead of indices (cannot tell when the front expires).</li><li>Using a list with <code>pop(0)</code>: O(n) per pop.</li><li>Popping only strictly smaller values; either works if consistent, but ≤ keeps the deque shorter.</li></ul>`,
      code: [{ t: "Monotonic deque, with brute force and stress test", lang: "Python", src: String.raw`from collections import deque
from typing import List


def max_sliding_window(nums: List[int], k: int) -> List[int]:
    dq = deque()        # indices; nums at these indices are strictly decreasing front -> back
    out = []
    for i, x in enumerate(nums):
        if dq and dq[0] <= i - k:          # front index slid out of the window
            dq.popleft()
        while dq and nums[dq[-1]] <= x:    # smaller-or-equal elements can never be a max again
            dq.pop()
        dq.append(i)
        if i >= k - 1:                     # first full window ends at index k-1
            out.append(nums[dq[0]])
    return out


def brute(nums, k):
    return [max(nums[i:i + k]) for i in range(len(nums) - k + 1)]


if __name__ == "__main__":
    assert max_sliding_window([1, 3, -1, -3, 5, 3, 6, 7], 3) == [3, 3, 5, 5, 6, 7]
    assert max_sliding_window([1], 1) == [1]
    assert max_sliding_window([9, 8, 7, 6], 2) == [9, 8, 7]   # decreasing: front expiry matters
    assert max_sliding_window([4, 4, 4], 2) == [4, 4]
    assert max_sliding_window([1, -1], 1) == [1, -1]
    import random
    rng = random.Random(19)
    for _ in range(1000):
        a = [rng.randint(-5, 5) for _ in range(rng.randint(1, 15))]
        k = rng.randint(1, len(a))
        assert max_sliding_window(a, k) == brute(a, k)
    print("5 example asserts passed; 1,000 random cases match the brute force")` }],
      follow: ["Window minimum? → flip the comparison.", "Shortest subarray with sum ≥ k with negatives (LeetCode 862)? → monotonic deque over prefix sums.", "Streaming max over the last 60 seconds of latency? → same deque keyed by timestamp instead of index."]
    },
    {
      q: "Encode and Decode Strings: serialise a list of strings into one string and back.", l: "coding", src: "Classic · LeetCode 271 Encode and Decode Strings",
      a: `<h4>Clarify</h4><p>Strings may contain <i>any</i> character, including whatever delimiter you would like to use, and may be empty. The decoded list must equal the original exactly, and <code>[]</code> must differ from <code>[""]</code>.</p>
<h4>Brute force</h4><p>Join with a delimiter. Real run: joining <code>["a#b", "", "12#34", "नमस्ते"]</code> with <code>"#"</code> gives <code>a#b##12#34#नमस्ते</code>, and splitting it back gives <code>["a", "b", "", "12", "34", "नमस्ते"]</code>: 6 strings instead of 4. Escaping the delimiter (as CSV does with quotes) works but is fiddly.</p>
<h4>Key insight → optimal</h4><p><b>Length-prefix framing.</b> Write each string as its length, a <code>#</code>, then the string. To decode from position i: find the first <code>#</code> (it ends the length header, which holds only digits), read the length, take exactly that many characters, and jump past them. The payload is read by length and never scanned, so a <code>#</code> inside it is harmless. Real output for the same list: <code>3#a#b0#5#12#346#नमस्ते</code>, which decodes back exactly. <code>encode([])</code> is <code>""</code> and <code>encode([""])</code> is <code>"0#"</code>, so they differ.</p>
<h4>Complexity</h4><p>O(total length) for encode and decode; build the output with <code>join</code>, not <code>+=</code> (lesson 9).</p>
<h4>Edge cases and tests</h4><p>Empty list; one empty string; several empty strings; payloads containing <code>#</code> and digits (<code>"12#34"</code>); non-ASCII (Python lengths count code points, and slicing uses the same unit); a 1,000-character string; random lists over the alphabet <code>"ab#1 "</code>.</p>
<div class="worked"><b>Real run of the code below:</b> <code>7 example lists round-trip; 1,000 random lists round-trip exactly</code></div>
<h4>Common mistakes</h4><ul><li>A bare delimiter (breaks on strings containing it, as shown).</li><li>A fixed-width length field without thinking about the maximum length.</li><li>Across languages, mixing byte length and character length: encoder and decoder must use the same unit (bytes are usual on the wire; <code>"नमस्ते"</code> is 6 code points but 18 UTF-8 bytes).</li></ul>`,
      code: [{ t: "Length-prefixed encoding, with round-trip tests", lang: "Python", src: String.raw`from typing import List


def encode(strs: List[str]) -> str:
    # length-prefix framing: "<len>#<payload>" for each string
    return "".join(str(len(s)) + "#" + s for s in strs)


def decode(data: str) -> List[str]:
    out = []
    i = 0
    while i < len(data):
        j = data.index("#", i)          # the first '#' after i ends the length header
        length = int(data[i:j])
        out.append(data[j + 1:j + 1 + length])
        i = j + 1 + length              # jump over the payload; '#' inside it is never scanned
    return out


if __name__ == "__main__":
    cases = [
        ["neet", "code", "love", "you"],
        [""],
        [],
        ["", ""],
        ["a#b", "#", "12#34", "##"],     # payloads containing the delimiter
        ["héllo", "नमस्ते", "😀"],         # non-ASCII: len counts code points, slicing is consistent
        ["x" * 1000],
    ]
    for c in cases:
        assert decode(encode(c)) == c, c
    assert encode([]) != encode([""])    # empty list and list with one empty string differ
    import random
    rng = random.Random(20)
    for _ in range(1000):
        c = ["".join(rng.choice("ab#1 ") for _ in range(rng.randint(0, 6))) for _ in range(rng.randint(0, 5))]
        assert decode(encode(c)) == c
    print("7 example lists round-trip; 1,000 random lists round-trip exactly")` }],
      follow: ["How do real protocols do it? → length-delimited frames: protobuf varint lengths, HTTP/2 frame headers, Redis RESP bulk strings ($len\\r\\n...).", "Binary-safe and compact? → fixed 4-byte big-endian length prefix (struct.pack('>I', n)).", "Stream decoding with partial reads? → buffer until header + payload are complete."]
    },
    {
      q: "Non-overlapping Intervals: the fewest intervals to remove so that the rest do not overlap (touching is allowed).", l: "coding", src: "NeetCode 150 · LeetCode 435 Non-overlapping Intervals",
      a: `<h4>Clarify</h4><p>Do intervals that only touch, like [1, 2] and [2, 3], overlap? Here no. Can the input be empty? Yes, answer 0. The question is the same as "keep as many non-overlapping intervals as possible": removals = n − kept.</p>
<h4>Brute force</h4><p>Try every subset from largest to smallest and return the first one with no overlap: O(2ⁿ · n). Useful only as a test oracle for n ≤ 15 or so.</p>
<h4>Key insight → optimal</h4><p>Interval scheduling (lesson 8): sort by <b>end</b>, keep an interval if it starts at or after the last kept end, otherwise remove it. Ending earliest leaves the most room for everything after it; the exchange argument in lesson 8 proves it. Real trace on <code>[[1, 2], [2, 3], [3, 4], [1, 3]]</code>:</p>
<div class="tbl"><table><thead><tr><th>interval (sorted by end)</th><th>check</th><th>decision</th></tr></thead><tbody><tr><td>[1, 2]</td><td>nothing kept yet</td><td>keep</td></tr><tr><td>[2, 3]</td><td>2 &gt;= 2</td><td>keep</td></tr><tr><td>[1, 3]</td><td>1 &lt; 3</td><td>remove</td></tr><tr><td>[3, 4]</td><td>3 &gt;= 3</td><td>keep</td></tr></tbody></table></div>
<p>Kept 3, removed <b>1</b>.</p>
<h4>Complexity</h4><p>O(n log n) for the sort, O(n) scan, O(1) extra besides the sort. Measured in lesson 8: 25.5 ms for 100,000 intervals and 418.2 ms for 1,000,000.</p>
<h4>Edge cases and tests</h4><p>Three identical intervals → remove 2; back-to-back → remove 0; empty → 0; one interval containing all others → remove just it. Random sets of up to 12 intervals checked against the brute force.</p>
<div class="worked"><b>Real run of the code below:</b> <code>6 example asserts passed; 2,000 random sets match the brute force</code></div>
<h4>Common mistakes</h4><ul><li>Sorting by start and always keeping the earlier interval: (1, 10), (2, 3), (4, 5) keeps 1 instead of 2. (Sorting by start does work if, on every overlap, you drop the one with the <i>larger</i> end; that is the same greedy in disguise.)</li><li>Using <code>&gt;</code> instead of <code>&gt;=</code>, so touching intervals count as overlapping.</li><li>Shortest-first: wrong on (1, 5), (4, 7), (6, 10), and in 46 of 2,000 random tests.</li></ul>`,
      code: [{ t: "Earliest end first, Minimum Arrows variant, brute force and stress test", lang: "Python", src: String.raw`import random
from itertools import combinations
from typing import List


def erase_overlap_intervals(intervals: List[List[int]]) -> int:
    """Fewest removals so the rest do not overlap (touching is fine). Keep the earliest-ending fit."""
    kept, last_end = 0, float("-inf")
    for s, e in sorted(intervals, key=lambda iv: iv[1]):
        if s >= last_end:
            kept += 1
            last_end = e
    return len(intervals) - kept


def find_min_arrow_shots(points: List[List[int]]) -> int:
    """LeetCode 452: closed intervals, so touching balloons share an arrow: new arrow only if s > last."""
    arrows, last = 0, float("-inf")
    for s, e in sorted(points, key=lambda p: p[1]):
        if s > last:
            arrows += 1
            last = e
    return arrows


def brute(intervals):
    iv = sorted(map(tuple, intervals))
    for k in range(len(iv), -1, -1):
        for c in combinations(iv, k):
            if all(c[i][1] <= c[i + 1][0] for i in range(k - 1)):
                return len(iv) - k


if __name__ == "__main__":
    assert erase_overlap_intervals([[1, 2], [2, 3], [3, 4], [1, 3]]) == 1
    assert erase_overlap_intervals([[1, 2], [1, 2], [1, 2]]) == 2
    assert erase_overlap_intervals([[1, 2], [2, 3]]) == 0
    assert erase_overlap_intervals([]) == 0
    assert find_min_arrow_shots([[10, 16], [2, 8], [1, 6], [7, 12]]) == 2
    assert find_min_arrow_shots([[1, 2], [2, 3], [3, 4], [4, 5]]) == 2
    rng = random.Random(435)
    for _ in range(2000):
        iv = [[s, s + rng.randint(1, 8)] for s in (rng.randint(0, 30) for _ in range(rng.randint(0, 12)))]
        assert erase_overlap_intervals(iv) == brute(iv)
    print("6 example asserts passed; 2,000 random sets match the brute force")` }],
      follow: ["Minimum Number of Arrows to Burst Balloons (LeetCode 452)? → same greedy on closed intervals: a new arrow only when start > last end.", "Each interval has a profit, maximise total profit (LeetCode 1235)? → greedy fails; sort by end and use DP with binary search for the last compatible interval.", "Maximum Number of Events That Can Be Attended (LeetCode 1353), one day per event? → sweep days with a min-heap of end days."]
    },
    {
      q: "Sort Colors: sort an array of 0s, 1s and 2s in place, in one pass, with O(1) extra memory.", l: "coding", src: "Grind 75 · LeetCode 75 Sort Colors",
      a: `<h4>Clarify</h4><p>Only the values 0, 1 and 2? In place, so no new list? One pass required, or is two passes fine? (Two passes, count then overwrite, is the easy valid answer; one pass is the usual follow-up.)</p>
<h4>Brute force</h4><p><code>nums.sort()</code>: O(n log n), and the interviewer will ask for better. Counting: count the 0s, 1s and 2s, then overwrite: O(n), two passes.</p>
<h4>Key insight → optimal</h4><p>The Dutch national flag partition from lesson 11 with pivot 1: pointers <code>lt</code>, <code>i</code>, <code>gt</code>; a 0 is swapped to <code>lt</code> (both advance), a 2 is swapped to <code>gt</code> (only gt moves back, because the swapped-in item is unseen), a 1 just advances i. The full real trace of <code>[2, 0, 2, 1, 1, 0]</code> is in lesson 11: six steps to <code>[0, 0, 1, 1, 2, 2]</code>.</p>
<h4>Complexity</h4><p>O(n) time, one pass, O(1) extra memory.</p>
<p><b>Measured</b> on 1,000,000 values: one pass (a Python loop) 55 ms, count and overwrite 28 ms, <code>list.sort()</code> 34 ms. In Python the C-backed versions win on raw speed; the one-pass answer is about meeting the constraints (one pass, O(1) memory) and it is the fastest in a compiled language.</p>
<h4>Edge cases and tests</h4><p>Empty, one element, all the same colour, no 1s at all (<code>[2, 2, 0, 0]</code>). Random arrays compared with <code>sorted()</code> and with the counting version.</p>
<div class="worked"><b>Real run of the code below:</b> <code>5 example asserts passed; 2,000 random arrays match sorted()</code></div>
<h4>Common mistakes</h4><ul><li>Advancing <code>i</code> after swapping with <code>gt</code>: a 0 that arrives from the back is then left in the middle.</li><li>Loop condition <code>i &lt; gt</code> instead of <code>i &lt;= gt</code>: the last unseen item is never examined.</li><li>Building a new list and returning it, when the problem says in place.</li></ul>`,
      code: [{ t: "One-pass Dutch flag, two-pass counting, stress test and timing", lang: "Python", src: String.raw`import random
import time
from typing import List


def sort_colors(nums: List[int]) -> None:
    """Dutch national flag: one pass, O(1) extra memory. 0s to the front, 2s to the back."""
    lt, i, gt = 0, 0, len(nums) - 1
    while i <= gt:
        if nums[i] == 0:
            nums[lt], nums[i] = nums[i], nums[lt]; lt += 1; i += 1
        elif nums[i] == 2:
            nums[i], nums[gt] = nums[gt], nums[i]; gt -= 1     # new nums[i] is unseen: do not move i
        else:
            i += 1


def sort_colors_counting(nums: List[int]) -> None:
    """Two passes: count, then overwrite."""
    c = [nums.count(0), nums.count(1), nums.count(2)]
    nums[:] = [0] * c[0] + [1] * c[1] + [2] * c[2]


if __name__ == "__main__":
    for a, want in (([2, 0, 2, 1, 1, 0], [0, 0, 1, 1, 2, 2]), ([2, 0, 1], [0, 1, 2]), ([], []), ([1], [1]), ([2, 2, 0, 0], [0, 0, 2, 2])):
        sort_colors(a); assert a == want
    rng = random.Random(75)
    for _ in range(2000):
        a = [rng.randint(0, 2) for _ in range(rng.randint(0, 30))]
        b, c = a[:], a[:]
        sort_colors(b); sort_colors_counting(c)
        assert b == c == sorted(a)
    print("5 example asserts passed; 2,000 random arrays match sorted()")
    a = [rng.randint(0, 2) for _ in range(10**6)]
    for name, f in (("one pass (Python loop)", sort_colors), ("count + overwrite", sort_colors_counting), ("list.sort()", list.sort)):
        b = a[:]; t = time.perf_counter(); f(b); dt = time.perf_counter() - t
        print(f"n = 1,000,000: {name}: {dt*1e3:.0f} ms")` }],
      follow: ["Count inversions or Reverse Pairs (LeetCode 493)? → merge sort, counting during the merge (lesson 11).", "Sort an Array (LeetCode 912) without built-ins? → merge sort, or quicksort with a random pivot and 3-way partition; explain why not a fixed pivot.", "k colours instead of 3? → counting sort in O(n + k), or recursive partitioning in O(n log k)."]
    },
    {
      q: "First Missing Positive: return the smallest positive integer not in an unsorted array, in O(n) time and O(1) extra memory.", l: "coding", src: "LeetCode 41 First Missing Positive · Grokking pattern: Cyclic Sort",
      a: `<h4>Clarify</h4><p>Negatives, zeros and duplicates allowed? Yes. May I modify the array? Usually yes; say you will. Empty array → 1. Values can be huge (up to 2³¹ − 1).</p>
<h4>Brute force</h4><p>Put everything in a set and count up from 1: O(n) time but O(n) memory, which the problem forbids. Sorting first: O(n log n). Both are good test oracles.</p>
<h4>Key insight → optimal</h4><p>The answer is at most n + 1, because n numbers can cover at most 1..n. So only the values 1..n matter, and the array has exactly n slots: let index v − 1 be the home of value v (lesson 2, "the array is its own hash table"). Cyclic sort: for each i, while <code>nums[i]</code> is in 1..n and its home does not already hold it, swap it home. Then the first index i with <code>nums[i] != i + 1</code> gives i + 1; if none, n + 1. Real trace on <code>[3, 4, -1, 1]</code>:</p>
<div class="tbl"><table><thead><tr><th>i</th><th>swap</th><th>array after</th></tr></thead><tbody><tr><td>0</td><td>3 to index 2</td><td>[-1, 4, 3, 1]</td></tr><tr><td>1</td><td>4 to index 3</td><td>[-1, 1, 3, 4]</td></tr><tr><td>1</td><td>1 to index 0</td><td>[1, -1, 3, 4]</td></tr></tbody></table></div>
<p>Index 1 holds −1, not 2: answer <b>2</b>.</p>
<h4>Complexity</h4><p>O(n) time: each swap homes one value permanently, so at most n swaps overall. O(1) extra memory. Measured in lesson 2 at n = 1,000,000: 261.3 ms and 212 bytes of extra memory, against 56.5 ms and 50.3 MB for the set version.</p>
<h4>Edge cases and tests</h4><p><code>[]</code> → 1; <code>[1]</code> → 2; <code>[7, 8, 9, 11, 12]</code> → 1 (all out of range); <code>[1, 1]</code> → 2 (duplicates); <code>[2, 1]</code> → 3 (complete). Random arrays with negatives, zeros, duplicates and out-of-range values checked against the set version.</p>
<div class="worked"><b>Real run of the code below:</b> <code>7 example asserts passed; 3000 random arrays match the set version</code></div>
<h4>Common mistakes</h4><ul><li>Checking <code>nums[i] != i + 1</code> in the while condition instead of <code>nums[nums[i] − 1] != nums[i]</code>: with duplicates like <code>[1, 1]</code> the loop swaps the same two values forever.</li><li>Using <code>if</code> instead of <code>while</code>: the value swapped into position i also needs to go home.</li><li>Forgetting the n + 1 case when 1..n are all present.</li></ul>`,
      code: [{ t: "Cyclic sort with a set-based check on 3,000 random arrays", lang: "Python", src: String.raw`import random
from typing import List


def first_missing_positive(nums: List[int]) -> int:
    """Cyclic sort: value v in 1..n belongs at index v-1. Swap until every in-range value
    is home; the first index i holding something other than i+1 gives the answer.
    O(n) time (each swap homes one value for good), O(1) extra memory. Modifies nums."""
    n = len(nums)
    for i in range(n):
        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:
            j = nums[i] - 1
            nums[i], nums[j] = nums[j], nums[i]
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1


def brute(nums: List[int]) -> int:
    """O(n) memory: put everything in a set and count up from 1."""
    seen, k = set(nums), 1
    while k in seen:
        k += 1
    return k


if __name__ == "__main__":
    assert first_missing_positive([3, 4, -1, 1]) == 2
    assert first_missing_positive([1, 2, 0]) == 3
    assert first_missing_positive([7, 8, 9, 11, 12]) == 1
    assert first_missing_positive([]) == 1
    assert first_missing_positive([1]) == 2
    assert first_missing_positive([1, 1]) == 2          # duplicates: the != check stops the loop
    assert first_missing_positive([2, 1]) == 3
    rng = random.Random(23)
    trials = 3000
    for _ in range(trials):
        n = rng.randint(0, 15)
        a = [rng.randint(-5, n + 3) for _ in range(n)]
        assert first_missing_positive(a[:]) == brute(a), a
    print("7 example asserts passed;", trials, "random arrays match the set version")` }],
      follow: ["Find All Duplicates in an Array (LeetCode 442)? → sign marking: negate nums[|x| − 1]; already negative means |x| is a duplicate.", "Missing Number (LeetCode 268), values 0..n? → cyclic sort, sum formula, or XOR (Core 3, lesson 8).", "Not allowed to modify the input? → then O(1) memory is not possible this way; say so and use the set (O(n) memory) or sort a copy."]
    },
    {
      q: "Min Stack: design a stack with push, pop, top and getMin, all in O(1).", l: "coding", src: "Grind 75 · NeetCode 150 · LeetCode 155 Min Stack",
      a: `<h4>Clarify</h4><p>Are pop, top and getMin only called on a non-empty stack? (LeetCode: yes.) Integers only? Duplicates allowed? Yes, and duplicates are where most bugs are.</p>
<h4>Brute force</h4><p>A plain list with <code>min(stack)</code> for getMin: O(n) per call. One variable for the current minimum fails as soon as the minimum is popped, because you no longer know the previous one.</p>
<h4>Key insight → optimal</h4><p>Store extra state per element: push (value, minimum of the stack up to and including this value). getMin reads the top pair; pop just removes it, and the new top already knows its own minimum (lesson 7). Real run: pushes 5, 3, 7, 3, 1 give minimums 5, 3, 3, 3, 1; popping 1 makes getMin 3 again, read straight from the new top.</p>
<p>A common variant keeps a second stack of minimums only. Push x onto it when x ≤ its top, and pop it when the popped value equals its top. It saves memory when the minimum changes rarely.</p>
<h4>Complexity</h4><p>Every operation O(1) worst case (not just amortised). Memory O(n): the pair version stores two numbers per element; the two-list version stores at most one extra number per element.</p>
<h4>Edge cases and tests</h4><p>Duplicate minimums (push 1, push 1, pop: getMin must still be 1); negatives; minimum at the bottom; alternating push and pop. Both versions checked against <code>min(list)</code> after every operation of 3,000 random sequences.</p>
<div class="worked"><b>Real run of the code below:</b> <code>2 classes x 2 example scenarios passed; 3000 random operation sequences match min(list)</code></div>
<h4>Common mistakes</h4><ul><li>In the two-list version, pushing onto the minimum stack only when x &lt; top (strictly): after push 1, push 1, pop, the minimum stack is empty and getMin crashes.</li><li>Recomputing the minimum with <code>min()</code> after a pop: O(n).</li><li>Returning the value from pop when the interface says pop returns nothing; harmless in Python, a compile error in Go or Java.</li></ul>`,
      code: [{ t: "Pair version and two-list version, checked against min(list) on 3,000 random sequences", lang: "Python", src: String.raw`import random
from typing import List, Tuple


class MinStack:
    """Pairs: each entry remembers the minimum of the stack up to and including itself."""

    def __init__(self):
        self.s: List[Tuple[int, int]] = []

    def push(self, x: int) -> None:
        self.s.append((x, x if not self.s else min(x, self.s[-1][1])))

    def pop(self) -> None:
        self.s.pop()

    def top(self) -> int:
        return self.s[-1][0]

    def getMin(self) -> int:
        return self.s[-1][1]


class MinStackTwoLists:
    """Variant: a second stack holds only the minimums. Push x there when x <= current min
    (<=, not <, so duplicates of the minimum survive one pop); pop it when the popped value equals it."""

    def __init__(self):
        self.s: List[int] = []
        self.mins: List[int] = []

    def push(self, x: int) -> None:
        self.s.append(x)
        if not self.mins or x <= self.mins[-1]:
            self.mins.append(x)

    def pop(self) -> None:
        if self.s.pop() == self.mins[-1]:
            self.mins.pop()

    def top(self) -> int:
        return self.s[-1]

    def getMin(self) -> int:
        return self.mins[-1]


if __name__ == "__main__":
    for cls in (MinStack, MinStackTwoLists):
        m = cls()
        m.push(-2); m.push(0); m.push(-3)
        assert m.getMin() == -3
        m.pop()
        assert m.top() == 0 and m.getMin() == -2
        m = cls()
        m.push(1); m.push(1); m.pop()
        assert m.getMin() == 1                      # the duplicate-minimum trap
    rng = random.Random(24)
    trials = 3000
    for _ in range(trials):
        a, b, ref = MinStack(), MinStackTwoLists(), []
        for _ in range(rng.randint(1, 50)):
            if rng.random() < 0.6 or not ref:
                x = rng.randint(-4, 4)
                a.push(x); b.push(x); ref.append(x)
            else:
                a.pop(); b.pop(); ref.pop()
            if ref:
                assert a.getMin() == b.getMin() == min(ref)
                assert a.top() == b.top() == ref[-1]
    print("2 classes x 2 example scenarios passed;", trials, "random operation sequences match min(list)")` }],
      follow: ["Max Stack with popMax (LeetCode 716)? → a sorted structure or heap with lazy deletion beside the stack; popMax is O(log n).", "Implement Queue using Stacks (LeetCode 232)? → inbox and outbox stacks, amortised O(1) (lesson 7).", "Min of a sliding window instead of a stack? → monotonic deque (lesson 7)."]
    },
    {
      q: "Basic Calculator: evaluate a string with non-negative integers, + - * /, parentheses and spaces. Division truncates toward zero; eval() is not allowed.", l: "coding", src: "Grind 75 · LeetCode 224 Basic Calculator, 227 Basic Calculator II, 772 Basic Calculator III",
      a: `<h4>Clarify</h4><p>Which operators: only + and − with brackets (LeetCode 224), + − * / without brackets (227), or all of them (772)? Unary minus like <code>-(2+3)</code>? Is the input always valid? Truncate toward zero or floor? Ask, then solve the general case; it covers the others.</p>
<h4>Brute force</h4><p><code>eval()</code> is banned and unsafe. A two-pass approach (first evaluate all * and /, then + and −, repeatedly rewriting the string) works but is O(n²) and fiddly. The cleaner reference is a real parser; the test uses Python's <code>ast</code> module as the oracle.</p>
<h4>Key insight → optimal</h4><p>One pass with a stack of signed terms (lesson 7). Keep the operator that came <i>before</i> the current number; when the number ends, + pushes it, − pushes its negative, * and / combine it with the top at once. The answer is the sum of the stack. Real trace for <code>3+2*2-8/3</code>: stack [3] → [3, 2] → [3, 4] → [3, 4, −8] → [3, 4, −2], sum <b>5</b>. For brackets, <code>(</code> starts a recursive call that evaluates up to the matching <code>)</code> and returns one number, which is then treated like any other number.</p>
<h4>Complexity</h4><p>O(n) time, every character read once. O(n) memory for the stacks and the recursion (depth = bracket nesting).</p>
<h4>Edge cases and tests</h4><p>Multi-digit numbers (<code>42</code>); spaces anywhere; <code>0-7/2</code> → −3 (truncation, while <code>-7 // 2</code> in Python is −4); a single number; nested brackets <code>2*(5+5*2)/3+(6/2+8)</code> → 21. 3,000 random expressions, half with brackets, with and without spaces, all equal to the <code>ast</code> oracle.</p>
<div class="worked"><b>Real run of the code below:</b> <code>13 example asserts passed; 3000 random expressions (half with parentheses) match Python's parser</code></div>
<h4>Common mistakes</h4><ul><li>Using <code>//</code> for division: wrong for negative terms.</li><li>Applying the <i>current</i> operator instead of the previous one, which makes <code>2*3+4</code> come out as 14.</li><li>Forgetting to flush the last number at the end of the string.</li><li>Popping operands in the wrong order in the RPN variant: the second pop is the left operand.</li></ul>`,
      code: [{ t: "One-pass stack calculator with recursion for brackets, checked against Python's ast parser on 3,000 random expressions", lang: "Python", src: String.raw`import ast
import random
import re
from typing import List


def trunc_div(a: int, b: int) -> int:
    """Truncate toward zero, as the problem demands; Python's // rounds down (-7 // 2 == -4)."""
    q = abs(a) // abs(b)
    return q if (a >= 0) == (b >= 0) else -q


def calculate_ii(s: str) -> int:
    """Basic Calculator II: + - * / and spaces, no parentheses. O(n) time, O(n) stack.
    Keep the operator BEFORE the current number; when the number ends, apply it:
    + and - push a signed term, * and / combine with the top term at once."""
    st: List[int] = []
    num, op = 0, "+"
    for i, ch in enumerate(s):
        if ch.isdigit():
            num = num * 10 + int(ch)
        if ch in "+-*/" or i == len(s) - 1:
            if op == "+": st.append(num)
            elif op == "-": st.append(-num)
            elif op == "*": st.append(st.pop() * num)
            else: st.append(trunc_div(st.pop(), num))
            num, op = 0, ch
    return sum(st)


def calculate(s: str) -> int:
    """Adds parentheses (Basic Calculator I and III): '(' starts a recursive call that returns
    the value of the bracket and leaves i just after ')'."""
    i = 0

    def level() -> int:
        nonlocal i
        st: List[int] = []
        num, op = 0, "+"
        while i < len(s):
            ch = s[i]; i += 1
            if ch.isdigit():
                num = num * 10 + int(ch)
            elif ch == "(":
                num = level()
            if ch in "+-*/)" or i == len(s):
                if op == "+": st.append(num)
                elif op == "-": st.append(-num)
                elif op == "*": st.append(st.pop() * num)
                else: st.append(trunc_div(st.pop(), num))
                num, op = 0, ch
                if ch == ")":
                    break
        return sum(st)
    return level()


def oracle(expr: str) -> int:
    """Python's parser builds the tree; we evaluate it with truncating division."""
    def ev(n):
        if isinstance(n, ast.Expression): return ev(n.body)
        if isinstance(n, ast.Constant): return n.value
        a, b = ev(n.left), ev(n.right)
        if isinstance(n.op, ast.Add): return a + b
        if isinstance(n.op, ast.Sub): return a - b
        if isinstance(n.op, ast.Mult): return a * b
        return trunc_div(a, b)
    return ev(ast.parse(expr, mode="eval"))


def rand_expr(rng, depth, parens):
    if depth > 2 or rng.random() < 0.35:
        return str(rng.randint(0, 30))
    e = rand_expr(rng, depth + 1, parens) + rng.choice("+-*/") + rand_expr(rng, depth + 1, parens)
    return "(" + e + ")" if parens and rng.random() < 0.4 else e


if __name__ == "__main__":
    for f in (calculate_ii, calculate):
        assert f("3+2*2") == 7
        assert f(" 3/2 ") == 1
        assert f(" 3+5 / 2 ") == 5
        assert f("14-3/2") == 13
        assert f("0-7/2") == -3                   # truncation, not floor
        assert f("42") == 42
    assert calculate("2*(5+5*2)/3+(6/2+8)") == 21
    rng = random.Random(25)
    trials = 0
    while trials < 3000:
        parens = trials % 2 == 1
        e = rand_expr(rng, 0, parens)
        try:
            want = oracle(e)
        except ZeroDivisionError:
            continue
        spaced = re.sub(r"([()+\-*/])", r" \1 ", e)
        assert calculate(e) == calculate(spaced) == want, e
        if not parens:
            assert calculate_ii(e) == calculate_ii(spaced) == want, e
        trials += 1
    print("13 example asserts passed;", trials, "random expressions (half with parentheses) match Python's parser")` }],
      follow: ["Evaluate Reverse Polish Notation (LeetCode 150)? → push numbers, an operator pops two (left operand second), applies, pushes (lesson 7).", "Unary minus, as in -(2+3)? → treat a '-' at the start or after '(' as 0 − …; the 'pending operator' design already does this when num starts at 0.", "Variables and functions, as in a spreadsheet? → tokenise, then a recursive-descent parser or the shunting-yard algorithm; in production, a parser library."]
    },
    {
      q: "Median of Two Sorted Arrays: return the median of two sorted lists in O(log(m + n)).", l: "coding", src: "NeetCode 150 · LeetCode 4 Median of Two Sorted Arrays",
      a: `<h4>Clarify</h4><p>Can one list be empty (yes; both empty is invalid)? Duplicates (yes)? For an even total, the median is the mean of the two middle values, so the answer may be a float.</p>
<h4>Brute force</h4><p>Merge the two lists (two pointers, lesson 3) and take the middle: O(m + n) time and memory. Merging only up to the middle halves the work but is still linear. Say it first; it is also the test oracle.</p>
<h4>Key insight → optimal</h4><p>The median splits the combined data into a left half and a right half with every left value ≤ every right value. Choose how many items, i, the left half takes from the <b>shorter</b> list A; then it takes j = half − i from B, where half = (m + n + 1) // 2. The split is valid when A[i−1] ≤ B[j] and B[j−1] ≤ A[i] (a missing neighbour counts as −∞ or +∞). If A[i−1] &gt; B[j], i is too big; if B[j−1] &gt; A[i], i is too small. That is a binary search on i over 0..m (lesson 6). Real trace for A = [1, 3, 8, 9, 15], B = [7, 11, 18, 19, 21, 25]: i = 2 fails because B's left max 19 &gt; A's right min 8; i = 4 gives left [1, 3, 8, 9] + [7, 11] and right [15] + [18, 19, 21, 25]. The total, 11, is odd, so the median is the largest left value: <b>11</b>.</p>
<h4>Complexity</h4><p>O(log(min(m, n))) time, O(1) memory. Searching the shorter list also guarantees j stays in range. On two lists of a million items: 21 µs against 47 ms for merge-and-sort.</p>
<h4>Edge cases and tests</h4><p>One empty list (<code>[], [5]</code> → 5); all values equal; an even total (<code>[1, 2], [3, 4]</code> → 2.5); every A value below every B value, so i = m; the reverse, i = 0. 20,000 random pairs with empty lists and duplicates matched merge-and-sort.</p>
<div class="worked"><b>Real run of the code below:</b> <code>4 example asserts passed; 20000 random pairs (empty lists, duplicates) match merge-and-sort</code></div>
<h4>Common mistakes</h4><ul><li>Binary searching the longer list: j can go negative.</li><li>Forgetting the ±∞ sentinels at i = 0, i = m, j = 0, j = n.</li><li>Using half = (m + n) // 2 with "largest left value" for odd totals: with that choice the median is the smallest right value instead. Pick one convention and keep it.</li><li>Integer division for the even case in languages where 5 / 2 is 2.</li></ul>`,
      code: [{ t: "Partition binary search, checked against merge-and-sort on 20,000 random pairs (real output at the end)", lang: "Python", src: String.raw`import random
import time


def median_sorted(A, B):
    """Median of two sorted lists in O(log(min(m, n))) by binary searching a partition.
    Take i items from A and j = half - i from B for the left half. The split is right when
    every left item <= every right item: A[i-1] <= B[j] and B[j-1] <= A[i]."""
    if len(A) > len(B):
        A, B = B, A                          # search the shorter list
    m, n = len(A), len(B)
    if m + n == 0:
        raise ValueError("both lists are empty")
    half = (m + n + 1) // 2                  # left half gets the extra item when the total is odd
    lo, hi = 0, m
    NEG, POS = float("-inf"), float("inf")
    while True:
        i = (lo + hi) // 2
        j = half - i
        a_left = A[i - 1] if i > 0 else NEG
        a_right = A[i] if i < m else POS
        b_left = B[j - 1] if j > 0 else NEG
        b_right = B[j] if j < n else POS
        if a_left > b_right:                 # took too many from A
            hi = i - 1
        elif b_left > a_right:               # took too few from A
            lo = i + 1
        else:
            if (m + n) % 2:
                return max(a_left, b_left)
            return (max(a_left, b_left) + min(a_right, b_right)) / 2


def median_merge(A, B):                      # the O(m + n) reference
    c = sorted(A + B)
    k = len(c)
    return c[k // 2] if k % 2 else (c[k // 2 - 1] + c[k // 2]) / 2


def trace(A, B):
    if len(A) > len(B): A, B = B, A
    m, n = len(A), len(B); half = (m + n + 1) // 2; lo, hi = 0, m
    while True:
        i = (lo + hi) // 2; j = half - i
        al = A[i - 1] if i else "-inf"; ar = A[i] if i < m else "inf"
        bl = B[j - 1] if j else "-inf"; br = B[j] if j < n else "inf"
        if i and j < n and A[i - 1] > B[j]:
            print(f"  i={i} j={j}: A left max {al} > B right min {br} -> fewer from A"); hi = i - 1
        elif j and i < m and B[j - 1] > A[i]:
            print(f"  i={i} j={j}: B left max {bl} > A right min {ar} -> more from A"); lo = i + 1
        else:
            print(f"  i={i} j={j}: left {A[:i]}+{B[:j]} | right {A[i:]}+{B[j:]} -> valid split"); return


if __name__ == "__main__":
    A, B = [1, 3, 8, 9, 15], [7, 11, 18, 19, 21, 25]
    print("A =", A, " B =", B)
    trace(A, B)
    print("median:", median_sorted(A, B), "| merged and sorted:", median_merge(A, B))
    assert median_sorted([1, 3], [2]) == 2
    assert median_sorted([1, 2], [3, 4]) == 2.5
    assert median_sorted([], [5]) == 5
    assert median_sorted([2, 2, 2], [2, 2]) == 2
    rng = random.Random(4)
    for _ in range(20_000):
        A = sorted(rng.randint(-20, 20) for _ in range(rng.randint(0, 12)))
        B = sorted(rng.randint(-20, 20) for _ in range(rng.randint(0 if A else 1, 12)))
        assert median_sorted(A, B) == median_merge(A, B), (A, B)
    print("4 example asserts passed; 20000 random pairs (empty lists, duplicates) match merge-and-sort")
    A = list(range(0, 2_000_000, 2)); B = list(range(1, 2_000_001, 2))
    t0 = time.perf_counter(); x = median_merge(A, B); t1 = time.perf_counter()
    y = median_sorted(A, B); t2 = time.perf_counter()
    assert x == y
    print(f"two lists of 1,000,000: merge and sort {1000*(t1-t0):.0f} ms | partition search {1e6*(t2-t1):.0f} µs")` }],
      follow: ["K-th smallest of two sorted arrays? → same idea: binary search how many of the k come from A; or discard k/2 items per step.", "Median of k sorted arrays? → binary search on the value and count with bisect in each array, O(k log n log V); or a heap.", "Median of a stream? → two heaps (Core 2, question 11).", "Why not binary search on the value? → it also works for integers (count items ≤ x with bisect), O(log V · log n), but the split version is the expected answer."]
    }
  ],
  resources: [
    { t: "NeetCode Roadmap", n: "A pattern-ordered list of about 150 problems with video explanations; its first sections follow the same order as this module. Use it for extra practice per pattern.", u: "https://neetcode.io/roadmap" },
    { t: "LeetCode Patterns (Sean Prashad)", n: "Problem list you can filter by pattern; good for practising recognition rather than memorising answers.", u: "https://seanprashad.com/leetcode-patterns/" },
    { t: "Tech Interview Handbook: coding interview", n: "Free guide to the coding round itself: what interviewers look for, how to communicate, and a study plan.", u: "https://www.techinterviewhandbook.org/" },
    { t: "Python docs: collections", n: "Counter, defaultdict and deque, used in half of these problems; read the method lists once.", u: "https://docs.python.org/3/library/collections.html" },
    { t: "Python docs: heapq", n: "The min-heap API (heappush, heappop, heapreplace, nlargest) used in Q3 and Q18; it is min-only, so negate keys for a max-heap.", u: "https://docs.python.org/3/library/heapq.html" },
    { t: "Python docs: bisect", n: "bisect_left and bisect_right are the lower and upper bound from lesson 6; key= is supported since Python 3.10.", u: "https://docs.python.org/3/library/bisect.html" },
    { t: "Python Wiki: TimeComplexity", n: "The Big-O of list, deque, set and dict operations in CPython; this is where hidden O(n) operations such as list.pop(0) and x in list are listed.", u: "https://wiki.python.org/moin/TimeComplexity" },
    { t: "CPython listsort.txt", n: "The design notes of Python's sort by its authors: run detection, galloping, and the Powersort merge policy that replaced Timsort's original merge-ordering rules (Python 3.11+). Read with lesson 11.", u: "https://github.com/python/cpython/blob/main/Objects/listsort.txt" },
    { t: "Tech Interview Handbook: sorting and searching", n: "Which sorting algorithms to know for interviews (quicksort, merge sort, heapsort, counting and radix sort), their complexities, and practice problems such as Sort Colors.", u: "https://www.techinterviewhandbook.org/algorithms/sorting-searching/" },
    { t: "CP-Algorithms: Fenwick tree", n: "Derivation of the lowest-set-bit blocks used in lesson 5, with range-update variants and a 2-D version. Read after the lesson 5 trace.", u: "https://cp-algorithms.com/data_structures/fenwick.html" },
    { t: "Go: sort package", n: "sort.Search (the first-true template from lesson 6) and sort.Slice, for when you solve in Go.", u: "https://pkg.go.dev/sort" }
  ]
});
