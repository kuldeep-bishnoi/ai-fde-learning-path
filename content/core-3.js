window.MODULES = window.MODULES || [];
window.MODULES.push({
  id: "core-3",
  track: "core",
  num: "Core · 3",
  title: "Coding patterns III: backtracking, dynamic programming, greedy, bits & interview execution",
  time: "3–4 weeks",
  lede: `The hardest third of the coding round: <b>search every option without drowning</b> (backtracking), <b>stop solving the same subproblem twice</b> (dynamic programming), <b>know when a local choice is safe</b> (greedy), the bit and maths tools interviewers expect, the routine that gets you through a problem you have never seen, the <b>practical round</b>, where one small system grows through several stages of requirements with tests, and <b>concurrency coding</b>: races, locks, queues and deadlock. Every trace, table and timing on these pages was printed by code that was actually run.`,
  tools: ["choose / explore / unchoose", "pruning", "functools.cache", "tabulation", "rolling variables", "1-D and 2-D DP", "0/1 and unbounded knapsack", "patience sorting + bisect", "interval DP", "exchange argument", "stress testing", "XOR and bitmasks", "gcd, mod 10⁹+7, fast power", "spaced re-solving", "practical round: staged requirements", "pytest", "model-based random testing", "state-machine DP", "tree DP", "threading.Lock", "queue.Queue", "asyncio.Semaphore", "go run -race"],
  why: `<p>Core 1 and Core 2 gave you patterns where one clever pass, or one data structure, solves the problem. This module covers problems where the answer depends on <b>many combinations of choices</b>: which coins, which players, which letters to change. Done naively, the number of combinations explodes. In lesson 2 a plain recursive solution makes 48,471,089 calls for n = 30; the same code with a cache makes 31.</p>
<p>These topics carry a large share of the "hard" questions in coding rounds, because they test whether you can define a subproblem precisely, which is the same skill as designing a clean function or a database key. They also show up in AI engineering work: edit distance for fuzzy matching of names across data feeds, knapsack-style choices when packing documents into a token budget, and bitmasks for feature flags and permission sets.</p>
<p>The last lessons are about execution: a method for problems you have never seen, how to run a live session (talking, testing, stress-testing against brute force), an 8-week plan that covers all 58 problems from Core 1 to Core 3, the practical round, where you build one small system (here a key-value store) through four stages of requirements with tests at each stage, and concurrency coding, where the same code must stay correct with many threads.</p>`,
  lessons: [
    {
      t: "Backtracking: choose, explore, unchoose (and prune early)",
      zero: `<p>Core 2 ended with recursion, trees and tries. This module starts with a problem where recursion builds the tree for you. <b>Combination Sum:</b> using the numbers 2, 3, 6 and 7 as often as you like, list every combination that adds up to 7.</p>
<p>The program below sorts the numbers, then tries them one at a time: put a number in the basket, see what is left to reach 7, and keep going. When a number is bigger than what is left, it stops trying (every later number is bigger still, because the list is sorted). The diagram shows <b>every call the program actually made</b>: 10 calls in total, two of them complete answers (green). The program returned <code>[[2, 2, 3], [7]]</code>.</p>
<p>The same program without the "stop when too big" check made 28 calls for the same answer, because it only noticed it had overshot after stepping into each branch.</p>
<p>This is <b>backtracking</b>: build a candidate answer one decision at a time, and as soon as a decision cannot lead to a valid answer, undo it and try the next option. Refusing to enter a branch you can prove is useless is called <b>pruning</b>.</p>
<div class="callout key"><b>The idea in one line:</b> one shared list, one decision at a time: append, recurse, pop. Pruning decides how much of the tree you never visit.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 480" role="img" aria-label="Step-by-step recursion tree for Combination Sum with numbers 2, 3, 6, 7 and target 7"><text class="t-s" x="14" y="24">numbers 2, 3, 6, 7 (sorted), each reusable · target 7</text><g data-s="1"><rect class="n-ai" x="378" y="40" width="104" height="64" rx="8"/><text class="t-l" x="430" y="63" text-anchor="middle">[ ]</text><text class="t-n" x="430" y="81" text-anchor="middle">left 7</text></g><g data-s="2"><path class="ar" d="M430 104 L210 146"/><text class="t-n" x="196" y="144" text-anchor="end">+2</text><rect class="n" x="158" y="150" width="104" height="64" rx="8"/><text class="t-l" x="210" y="173" text-anchor="middle">[2]</text><text class="t-n" x="210" y="191" text-anchor="middle">left 5</text><path class="ar" d="M210 214 L120 244"/><text class="t-n" x="154.2" y="224.6" text-anchor="middle">+2</text><rect class="n" x="68" y="248" width="104" height="64" rx="8"/><text class="t-l" x="120" y="271" text-anchor="middle">[2, 2]</text><text class="t-n" x="120" y="289" text-anchor="middle">left 3</text></g><g data-s="3"><path class="ar" d="M120 312 L62 342"/><text class="t-n" x="74.04" y="330.6" text-anchor="end">+2</text><rect class="n" x="10" y="346" width="104" height="64" rx="8"/><text class="t-l" x="62" y="369" text-anchor="middle">[2, 2, 2]</text><text class="t-n" x="62" y="387" text-anchor="middle">left 1</text><text class="t-s" x="62" y="403" text-anchor="middle">cut: 2 &gt; 1</text></g><g data-s="4"><path class="ar" d="M120 312 L180 342"/><text class="t-n" x="167.2" y="330.6">+3</text><rect class="n-ok" x="128" y="346" width="104" height="64" rx="8"/><text class="t-l" x="180" y="369" text-anchor="middle">[2, 2, 3]</text><text class="t-n" x="180" y="387" text-anchor="middle">left 0</text><text class="t-s" x="180" y="403" text-anchor="middle">answer</text><text class="t-s" x="120" y="305" text-anchor="middle">cut: 6 &gt; 3</text></g><g data-s="5"><path class="ar" d="M210 214 L300 244"/><text class="t-n" x="265.8" y="224.6" text-anchor="middle">+3</text><rect class="n" x="248" y="248" width="104" height="64" rx="8"/><text class="t-l" x="300" y="271" text-anchor="middle">[2, 3]</text><text class="t-n" x="300" y="289" text-anchor="middle">left 2</text><text class="t-s" x="300" y="305" text-anchor="middle">cut: 3 &gt; 2</text><text class="t-s" x="210" y="207" text-anchor="middle">cut: 6 &gt; 5</text></g><g data-s="6"><path class="ar" d="M430 104 L420 146"/><text class="t-n" x="406" y="144" text-anchor="end">+3</text><rect class="n" x="368" y="150" width="104" height="64" rx="8"/><text class="t-l" x="420" y="173" text-anchor="middle">[3]</text><text class="t-n" x="420" y="191" text-anchor="middle">left 4</text><path class="ar" d="M420 214 L420 244"/><text class="t-n" x="430" y="232.6">+3</text><rect class="n" x="368" y="248" width="104" height="64" rx="8"/><text class="t-l" x="420" y="271" text-anchor="middle">[3, 3]</text><text class="t-n" x="420" y="289" text-anchor="middle">left 1</text><text class="t-s" x="420" y="305" text-anchor="middle">cut: 3 &gt; 1</text><text class="t-s" x="420" y="207" text-anchor="middle">cut: 6 &gt; 4</text></g><g data-s="7"><path class="ar" d="M430 104 L548 146"/><text class="t-n" x="562" y="144">+6</text><rect class="n" x="496" y="150" width="104" height="64" rx="8"/><text class="t-l" x="548" y="173" text-anchor="middle">[6]</text><text class="t-n" x="548" y="191" text-anchor="middle">left 1</text><text class="t-s" x="548" y="207" text-anchor="middle">cut: 6 &gt; 1</text></g><g data-s="8"><path class="ar" d="M430 104 L660 146"/><text class="t-n" x="674" y="144">+7</text><rect class="n-ok" x="608" y="150" width="104" height="64" rx="8"/><text class="t-l" x="660" y="173" text-anchor="middle">[7]</text><text class="t-n" x="660" y="191" text-anchor="middle">left 0</text><text class="t-s" x="660" y="207" text-anchor="middle">answer</text></g><g data-s="9"><rect class="n-ai" x="300" y="350" width="404" height="124" rx="8"/><text class="t-l" x="502" y="374" text-anchor="middle">10 calls, 2 answers</text><text class="t-n" x="502" y="396" text-anchor="middle">[[2, 2, 3], [7]]</text><text class="t" x="502" y="422" text-anchor="middle">without the “cut” check:</text><text class="t-l" x="502" y="448" text-anchor="middle">28 calls</text><text class="t-s" x="502" y="466" text-anchor="middle">same answer, it overshot first, then backed out</text></g></svg>`, steps: ["The empty basket needs 7. Each call of the program is one box: what is in the basket and how much is still left to reach 7.", "Choose 2: the basket is [2] with 5 left. Choose 2 again: [2, 2] with 3 left. Each step down the tree is one append.", "Choose 2 a third time: [2, 2, 2] with 1 left. The next number to try is 2 again, bigger than 1, so the loop stops (cut). Pop the 2 and go back up.", "Back at [2, 2], try 3: [2, 2, 3] with 0 left, the first answer (green). The next number, 6, is bigger than 3, so [2, 2] stops trying.", "Back up to [2], try 3: [2, 3] has 2 left, and 3 > 2 cuts it. Then 6 > 5, so [2] is finished too.", "Back at the root, try 3: [3] has 4 left, [3, 3] has 1 left and is cut. 6 > 4 ends [3].", "Try 6: [6] has 1 left, and every number from 6 on is bigger, so it is cut at once.", "Try 7: [7] with 0 left, the second answer. That is every call the program made.", "10 calls in total and the program returned [[2, 2, 3], [7]]. Without the “stop when too big” check it made 28 calls for the same answer."], cap: "The real call tree for Combination Sum (numbers 2, 3, 6, 7, target 7), drawn in the order the program visits it: append, recurse, pop, with sorted cuts." },
      how: `<h4>The five parts of every backtracking solution</h4>
<ol>
<li><b>State:</b> the partial answer, usually a list called <code>path</code>, plus what says which choices remain (a start index, a <code>used</code> array, or sets of attacked columns).</li>
<li><b>Goal test:</b> is the partial answer complete? Then record a <b>copy</b>, <code>path[:]</code>, because <code>path</code> keeps changing afterwards.</li>
<li><b>Choose:</b> apply one option, for example <code>path.append(x)</code>.</li>
<li><b>Explore:</b> recurse with the new state.</li>
<li><b>Unchoose:</b> undo exactly what step 3 did, <code>path.pop()</code>, so the state is identical to before and the next option starts clean.</li>
</ol>
<h4>A real trace: all subsets of [1, 2, 3]</h4>
<p>Here every call records its path (every node is an answer, not only the leaves). This is the program's real output, 22 lines from 8 calls:</p>
<pre class="snip">dfs(start=0) path=[]  -&gt; record []
  choose 1   -&gt; path [1]
    dfs(start=1) path=[1]  -&gt; record [1]
      choose 2   -&gt; path [1, 2]
        dfs(start=2) path=[1, 2]  -&gt; record [1, 2]
          choose 3   -&gt; path [1, 2, 3]
            dfs(start=3) path=[1, 2, 3]  -&gt; record [1, 2, 3]
          unchoose 3 -&gt; path [1, 2]
      unchoose 2 -&gt; path [1]
      choose 3   -&gt; path [1, 3]
        dfs(start=3) path=[1, 3]  -&gt; record [1, 3]
      unchoose 3 -&gt; path [1]
  unchoose 1 -&gt; path []
  choose 2   -&gt; path [2]
    dfs(start=2) path=[2]  -&gt; record [2]
      choose 3   -&gt; path [2, 3]
        dfs(start=3) path=[2, 3]  -&gt; record [2, 3]
      unchoose 3 -&gt; path [2]
  unchoose 2 -&gt; path []
  choose 3   -&gt; path [3]
    dfs(start=3) path=[3]  -&gt; record [3]
  unchoose 3 -&gt; path []</pre>
<p>Read it as a walk through a tree. "choose 2" goes one level down, "unchoose 2" comes back up with <code>path</code> exactly as before. The loop starts at <code>start</code>, not 0, so [2, 1] is never produced after [1, 2]: each subset appears once. Result: <code>[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]</code>.</p>
<h4>Pruning, measured</h4>
<p>On Combination Sum the sorted <code>break</code> saves calls, but the tree still grows quickly with the target, because the number of answers itself grows:</p>
<div class="tbl"><table><thead><tr><th>Target</th><th>Answers</th><th>Calls, no pruning</th><th>Calls, sorted + break</th></tr></thead><tbody><tr><td>20</td><td>16</td><td>223</td><td>118</td></tr><tr><td>30</td><td>41</td><td>646</td><td>391</td></tr><tr><td>40</td><td>77</td><td>1,484</td><td>973</td></tr></tbody></table></div>
<p>Pruning matters most when constraints are tight. In <b>N-Queens</b> (place n queens on an n × n board so none attack each other) the brute force tries every column for every row, n<sup>n</sup> boards, and checks each at the end. The pruned version keeps three sets (used columns, and the two diagonal directions) and skips an attacked square before recursing. Real runs:</p>
<div class="tbl"><table><thead><tr><th>n</th><th>Solutions</th><th>Boards checked by brute force</th><th>Brute time</th><th>Calls with pruning</th><th>Pruned time</th></tr></thead><tbody><tr><td>4</td><td>2</td><td>256</td><td>67 µs</td><td>17</td><td>12 µs</td></tr><tr><td>5</td><td>10</td><td>3,125</td><td>760 µs</td><td>54</td><td>26 µs</td></tr><tr><td>6</td><td>4</td><td>46,656</td><td>11.8 ms</td><td>153</td><td>76 µs</td></tr><tr><td>7</td><td>40</td><td>823,543</td><td>225.7 ms</td><td>552</td><td>288 µs</td></tr><tr><td>8</td><td>92</td><td>16,777,216</td><td>4.88 s</td><td>2,057</td><td>1.2 ms</td></tr><tr><td>9</td><td>352</td><td>387,420,489 (not run)</td><td>not run</td><td>8,394</td><td>4.9 ms</td></tr><tr><td>10</td><td>724</td><td>10,000,000,000 (not run)</td><td>not run</td><td>35,539</td><td>21.6 ms</td></tr></tbody></table></div>
<p>At n = 8 the brute force checked 16.7 million boards; pruning made about two thousand calls. Larger n were not run with brute force because the time grows by roughly n× per step.</p>
<h4>Four more problems on the same template</h4>
<p>Four more NeetCode backtracking problems are lesson 1's template with a different "choice" and a different prune. All four were checked against an <code>itertools</code> brute force that tries every possibility (2,000 random strings, 300 digit strings, n = 0 to 8, and 400 random grids: all agree). Calls were counted with and without the prune:</p>
<ul>
<li><b>Generate Parentheses</b> (all balanced strings of n pairs). The choice at each position is "(" or ")". Prune: add "(" only while fewer than n are open, and ")" only if it closes something. That rule never builds an unbalanced prefix, so every leaf is an answer.</li>
<li><b>Palindrome Partitioning</b> (all ways to cut a string into palindromes, such as <code>"aab"</code> → <code>[a, a, b]</code> and <code>[aa, b]</code>). The choice is where the next piece ends. Prune: only recurse if the piece is a palindrome.</li>
<li><b>Letter Combinations of a Phone Number</b> (<code>"23"</code> → ad, ae, af, bd, …, 9 strings). The choice is one letter per digit. There is nothing to prune: every path is an answer, so the cost is the output size, up to 4<sup>n</sup>.</li>
<li><b>Word Search</b> (is a word in a letter grid, moving up, down, left or right, each cell used once?). The choice is the next neighbouring cell; mark it visited, recurse, unmark. Prune: stop the moment a letter does not match.</li>
</ul>
<div class="tbl"><table><thead><tr><th>Problem and input</th><th>Answers</th><th>Calls, no prune</th><th>Calls, pruned</th></tr></thead><tbody>
<tr><td>Generate Parentheses, n = 8</td><td>1,430</td><td>131,071</td><td>6,917</td></tr>
<tr><td>Palindrome Partitioning, <code>"aabbaabbaa"</code></td><td>59</td><td>1,024</td><td>150</td></tr>
<tr><td>Palindrome Partitioning, <code>"abcdefghij"</code></td><td>1</td><td>1,024</td><td>11</td></tr>
<tr><td>Palindrome Partitioning, <code>"aaaaaaaaaaaa"</code></td><td>2,048</td><td>4,096</td><td>4,096</td></tr>
<tr><td>Letter Combinations, <code>"79797"</code></td><td>1,024</td><td colspan="2">1,365 (nothing to prune)</td></tr>
<tr><td>Word Search, <code>"ABCB"</code> in the 3 × 4 LeetCode grid (not found)</td><td>0</td><td>252</td><td>20</td></tr>
</tbody></table></div>
<p>The <code>"aaaaaaaaaaaa"</code> row is the lesson's first deep point again: every piece of an all-<code>a</code> string is a palindrome, so all 2,048 partitions are answers and the prune removes nothing. Pruning only helps when many partial paths are dead ends. The Generate Parentheses answers are the Catalan numbers (1, 2, 5, 14, 42, …), which grow far more slowly than the 4<sup>n</sup> strings of length 2n: that gap is what the prune saves.</p>`,
      deep: `<h4>What a senior interviewer probes</h4>
<p><b>Complexity is set by the size of the output.</b> Subsets of n items: 2<sup>n</sup> answers, each up to n long to copy, so O(n · 2<sup>n</sup>). Permutations: O(n · n!). No pruning can beat the number of answers you must print. Say this before the interviewer asks; it shows you know the bound is the output, not your loop.</p>
<p><b>Copy at the goal, not at every step.</b> Appending <code>path</code> instead of <code>path[:]</code> stores the same list object many times; at the end every stored answer is the empty list. Copying at every step instead (passing <code>path + [x]</code>) is correct but adds an O(n) copy per call.</p>
<p><b><code>i</code> or <code>i + 1</code>.</b> In Combination Sum the recursion passes <code>i</code> (the same number may be used again). In Subsets it passes <code>i + 1</code> (each number at most once). In Permutations there is no start index at all; a <code>used</code> array says which numbers are taken. Getting this one character wrong is the most common backtracking bug.</p>
<p><b>Duplicates in the input.</b> With [1, 2, 2] the plain template returns [1, 2] twice. Fix: sort, then skip a value equal to its left neighbour <i>at the same depth</i>: <code>if i &gt; start and nums[i] == nums[i - 1]: continue</code>. The second 2 can still be used below the first one, so [2, 2] survives.</p>
<p><b>Three kinds of prune.</b> A <i>bound</i> prune stops when the remaining budget cannot be met (sorted <code>break</code>). A <i>constraint</i> prune skips a choice that breaks a rule (attacked square). A <i>feasibility</i> prune stops when too few items remain to finish (choosing k items with fewer than k left). Each needs a one-sentence proof that nothing valid is lost.</p>
<p><b>When backtracking is the wrong tool.</b> If you only need a <i>count</i> or a <i>best value</i>, and different paths reach the same remaining state, dynamic programming (next lesson) solves each state once. Combination Sum's count is a five-line DP (Q13). Backtracking is for when you must list the answers, or when the state is too rich to cache.</p>
<p><b>Recursion depth.</b> Depth equals the length of the path, usually small (n ≤ 20 or so for exponential problems). Python's default limit is 1,000 frames, so depth is rarely the problem here; the size of the tree is.</p>`,
      code: [{ t: "Backtracking template on Combination Sum, with a call counter and a randomised check against brute force", lang: "Python", src: String.raw`"""Backtracking template: Combination Sum (each candidate reusable), with pruning and a call counter."""
import random
from itertools import combinations_with_replacement


def combination_sum(candidates, target):
    nums = sorted(candidates)          # sorting makes the "break" prune valid
    out, path = [], []
    calls = 0

    def dfs(start, remaining):
        nonlocal calls
        calls += 1
        if remaining == 0:             # goal test: record a COPY of the path
            out.append(path[:])
            return
        for i in range(start, len(nums)):
            if nums[i] > remaining:    # prune: every later number is bigger too
                break
            path.append(nums[i])       # choose
            dfs(i, remaining - nums[i])   # explore (i, not i + 1: reuse allowed)
            path.pop()                 # unchoose
    dfs(0, target)
    return out, calls


def brute(candidates, target):
    """Every multiset of up to target // min(candidates) numbers, filtered by sum."""
    res = set()
    for k in range(1, target // min(candidates) + 1):
        for combo in combinations_with_replacement(sorted(candidates), k):
            if sum(combo) == target:
                res.add(combo)
    return sorted(res)


if __name__ == "__main__":
    got, calls = combination_sum([2, 3, 6, 7], 7)
    assert got == [[2, 2, 3], [7]] and calls == 10, (got, calls)
    assert combination_sum([2], 1)[0] == []
    assert combination_sum([1], 2)[0] == [[1, 1]]
    rng = random.Random(0)
    for _ in range(500):
        cands = rng.sample(range(1, 12), rng.randint(1, 4))
        target = rng.randint(1, 20)
        assert sorted(map(tuple, combination_sum(cands, target)[0])) == brute(cands, target)
    print("combination_sum: all tests passed, 500 random cases match brute force")

# Output of a real run:
# combination_sum: all tests passed, 500 random cases match brute force` }, { t: "Generate Parentheses, Palindrome Partitioning and Letter Combinations, checked against itertools brute force", lang: "Python", src: String.raw`"""Three NeetCode backtracking problems on the lesson-1 template (choose, explore, unchoose, prune),
each checked against an itertools brute force."""
import itertools
import random


def generate_parentheses(n):
    out, path = [], []

    def dfs(opened, closed):
        if len(path) == 2 * n:
            out.append("".join(path)); return
        if opened < n:                      # prune: never more than n "("
            path.append("("); dfs(opened + 1, closed); path.pop()
        if closed < opened:                 # prune: a ")" must close something
            path.append(")"); dfs(opened, closed + 1); path.pop()
    dfs(0, 0)
    return out


def palindrome_partitions(s):
    out, path = [], []

    def dfs(start):
        if start == len(s):
            out.append(path[:]); return
        for end in range(start + 1, len(s) + 1):
            piece = s[start:end]
            if piece == piece[::-1]:        # prune: only extend with a palindrome
                path.append(piece); dfs(end); path.pop()
    dfs(0)
    return out


PHONE = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl", "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}


def letter_combinations(digits):
    out, path = [], []

    def dfs(i):
        if i == len(digits):
            out.append("".join(path)); return
        for ch in PHONE[digits[i]]:         # no prune possible: every leaf is an answer
            path.append(ch); dfs(i + 1); path.pop()
    if digits:
        dfs(0)
    return out


def balanced(t):
    bal = 0
    for ch in t:
        bal += 1 if ch == "(" else -1
        if bal < 0:
            return False
    return bal == 0


if __name__ == "__main__":
    random.seed(7)
    for n in range(9):
        brute = ["".join(t) for t in itertools.product("()", repeat=2 * n) if balanced(t)]
        assert sorted(generate_parentheses(n)) == sorted(brute)
    for _ in range(2000):
        s = "".join(random.choice("ab") for _ in range(random.randint(1, 10)))
        brute = []
        for cuts in itertools.product([0, 1], repeat=len(s) - 1):
            idx = [0] + [i + 1 for i, c in enumerate(cuts) if c] + [len(s)]
            parts = [s[a:b] for a, b in zip(idx, idx[1:])]
            if all(p == p[::-1] for p in parts):
                brute.append(parts)
        assert sorted(palindrome_partitions(s)) == sorted(brute)
    for _ in range(300):
        d = "".join(random.choice("23456789") for _ in range(random.randint(0, 5)))
        assert letter_combinations(d) == (["".join(t) for t in itertools.product(*(PHONE[c] for c in d))] if d else [])
    print("all brute-force checks passed")
    print("generate_parentheses(3) =", generate_parentheses(3))
    print("palindrome_partitions('aab') =", palindrome_partitions("aab"))
    print("letter_combinations('23') =", letter_combinations("23"))

# Output of a real run:
# all brute-force checks passed
# generate_parentheses(3) = ['((()))', '(()())', '(())()', '()(())', '()()()']
# palindrome_partitions('aab') = [['a', 'a', 'b'], ['aa', 'b']]
# letter_combinations('23') = ['ad', 'ae', 'af', 'bd', 'be', 'bf', 'cd', 'ce', 'cf']` }],
      prod: `<p>At work, hand-written backtracking appears in small search problems: generating all valid configurations for a test matrix, finding a fixture schedule that respects a few rules, or expanding a template with every combination of options. For large real instances (hundreds of teams, thousands of constraints), teams use a constraint solver library such as Google OR-Tools, which does the same search with far stronger pruning; knowing backtracking tells you what that library is doing.</p>
<ul>
<li><b>In the interview, draw the tree first.</b> Two levels for a tiny input: what is a node, what are its children, when is it an answer. The code follows from the drawing.</li>
<li><b>Name the prune and its proof</b> ("the list is sorted, so once a number is too big, all later ones are too").</li>
<li><b>Test the edge cases:</b> empty input, target smaller than every number, duplicates.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "This asks for all combinations, so the output can be exponential and I'll backtrack: append a choice, recurse, pop it. I pass i rather than i + 1 because numbers can be reused, and I sort so I can break as soon as a number exceeds what's left. On [2, 3, 6, 7] with target 7 that cut the calls from 28 to 10. The cost is bounded by the number of answers times their length."</div>
<p><b>Next:</b> backtracking explores every path, even when two paths arrive at the same remaining problem. Dynamic programming notices that and solves each remaining problem once.</p>`,
      quiz: [
        { q: "Your subsets function returns eight empty lists for [1, 2, 3]. What is the most likely bug?", o: ["The loop should start at 0", "It appends path instead of path[:], so all eight entries are the same list, which is empty after the last pop", "The recursion should pass i instead of i + 1", "Python lists cannot be shared"], a: 1, why: "path is one shared list. Storing it stores a reference; after the search finishes every pop has run, so every stored reference shows []. Record a copy at the goal." },
        { q: "In Combination Sum the recursive call is dfs(i, remaining - nums[i]), not dfs(i + 1, ...). Why?", o: ["To avoid duplicates", "Because each candidate may be used any number of times, so the same index must stay available", "It makes the code faster", "Because the list is sorted"], a: 1, why: "Passing i allows reuse; passing i + 1 would allow each number at most once (that is Combination Sum II). Passing i still never goes back to smaller indices, which is what prevents [3, 2, 2] after [2, 2, 3]." },
        { q: "N-Queens with pruning made 2,057 calls at n = 8; brute force checked 16,777,216 boards. Where does the saving come from?", o: ["Caching earlier results", "Skipping an attacked square before recursing, so whole subtrees below it are never visited", "Sorting the columns", "Using sets instead of lists for the board"], a: 1, why: "A constraint prune removes a branch and everything under it. Sets only make each check O(1); the saving in calls comes from never entering an attacked square." },
        { q: "In Generate Parentheses, when may the next character be \")\"?", o: ["Always; check balance at the end", "Only when the number of \")\" so far is less than the number of \"(\" so far", "Only when fewer than n \"(\" have been placed", "Only at even positions"], a: 1, why: "A \")\" must close an open \"(\"; with that rule and \"( only while fewer than n are open\", no unbalanced prefix is ever built. For n = 8 that cut 131,071 calls to 6,917." },
        { q: "Palindrome Partitioning on \"aaaaaaaaaaaa\" made 4,096 calls with the palindrome prune and 4,096 without. Why did the prune not help?", o: ["The prune is implemented wrongly", "Every piece of an all-a string is a palindrome, so all 2,048 partitions are answers and no branch is a dead end", "Python caches the recursion", "Strings of one letter cannot be partitioned"], a: 1, why: "Pruning removes dead branches. When every path leads to an answer, the cost is set by the output size, and no prune can go below that." },
      ]
    },
    {
      t: "Dynamic programming from zero: memoisation, tabulation, space optimisation",
      zero: `<p>In the last lesson the search tree for Combination Sum visited states like "3 left to reach" from different paths. Here is a problem where that repetition becomes the whole story. <b>In how many different orders can a batter score exactly n runs, if each scoring shot is worth 1, 2, 4 or 6?</b> For n = 5 the program lists 10 orders: 1+1+1+1+1, 1+1+1+2, 1+1+2+1, 1+2+1+1, 1+2+2, 1+4, 2+1+1+1, 2+1+2, 2+2+1, 4+1.</p>
<p>The natural recursion: the last shot was 1, 2, 4 or 6, so <code>ways(n) = ways(n-1) + ways(n-2) + ways(n-4) + ways(n-6)</code>, with <code>ways(0) = 1</code>. Correct, and very slow. Real measurements:</p>
<div class="tbl"><table><thead><tr><th>n runs</th><th>Ways</th><th>Naive calls</th><th>Naive time</th><th>Memo calls</th><th>Memo time</th></tr></thead><tbody><tr><td>10</td><td>191</td><td>432</td><td>164 µs</td><td>11</td><td>8 µs</td></tr><tr><td>20</td><td>63,802</td><td>144,710</td><td>38.1 ms</td><td>21</td><td>18 µs</td></tr><tr><td>25</td><td>1,167,652</td><td>2,648,435</td><td>724.8 ms</td><td>26</td><td>38 µs</td></tr><tr><td>30</td><td>21,370,166</td><td>48,471,089</td><td>13.56 s</td><td>31</td><td>40 µs</td></tr></tbody></table></div>
<p>For n = 30 the plain recursion made 48,471,089 calls and took 13.56 s. Adding one line, a cache that remembers each <code>ways(k)</code> once it is computed, cut that to 31 calls. The chart shows why: while solving n = 20, the plain version computed <code>ways(2)</code> 19,946 times and <code>ways(0)</code> 63,802 times.</p>
<p><b>Dynamic programming</b> (DP) is this idea made systematic: when a problem breaks into smaller versions of itself, and the same smaller versions come up again and again (<b>overlapping subproblems</b>), compute each one once and reuse it. Remembering results inside the recursion is called <b>memoisation</b>. Filling a table from the smallest case upwards, with no recursion, is called <b>tabulation</b>.</p>
<div class="callout key"><b>The idea in one line:</b> name the subproblem, write how it depends on smaller ones, and make sure each one is computed once.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 480" role="img" aria-label="Step-by-step: naive recursion repeats ways(k), memoisation computes each once, and the table dp[0..12] fills left to right"><g data-s="1"><rect class="n-ai" x="20" y="14" width="680" height="64" rx="8"/><text class="t-l" x="360" y="40" text-anchor="middle">ways(n) = ways(n−1) + ways(n−2) + ways(n−4) + ways(n−6)</text><text class="t-n" x="360" y="64" text-anchor="middle">ways(0) = 1   ·   n = 5 → 10 orders</text></g><g data-s="2"><text class="t-b" x="200" y="122">Naive ways(20): times each ways(k) was computed</text><rect class="bar-warn" x="28" y="132" width="24" height="130"/><text class="t-s" x="40" y="127" text-anchor="middle">63,802</text><text class="t-m" x="40" y="277" text-anchor="middle">0</text><rect class="bar-warn" x="60" y="189.3" width="24" height="72.7"/><text class="t-s" x="72" y="184.3" text-anchor="middle">35,670</text><text class="t-m" x="72" y="277" text-anchor="middle">1</text><rect class="bar-warn" x="92" y="221.4" width="24" height="40.6"/><text class="t-s" x="104" y="216.4" text-anchor="middle">19,946</text><text class="t-m" x="104" y="277" text-anchor="middle">2</text><rect class="bar-warn" x="124" y="239.3" width="24" height="22.7"/><text class="t-s" x="136" y="234.3" text-anchor="middle">11,150</text><text class="t-m" x="136" y="277" text-anchor="middle">3</text><rect class="bar-warn" x="156" y="249.3" width="24" height="12.7"/><text class="t-s" x="168" y="220.3" text-anchor="middle">6,236</text><text class="t-m" x="168" y="277" text-anchor="middle">4</text><rect class="bar-warn" x="188" y="254.9" width="24" height="7.1"/><text class="t-s" x="200" y="249.9" text-anchor="middle">3,485</text><text class="t-m" x="200" y="277" text-anchor="middle">5</text><rect class="bar-warn" x="220" y="258" width="24" height="4"/><text class="t-s" x="232" y="235.9" text-anchor="middle">1,950</text><text class="t-m" x="232" y="277" text-anchor="middle">6</text><rect class="bar-warn" x="252" y="259.8" width="24" height="2.2"/><text class="t-s" x="264" y="254.8" text-anchor="middle">1,089</text><text class="t-m" x="264" y="277" text-anchor="middle">7</text><rect class="bar-warn" x="284" y="260.8" width="24" height="1.2"/><text class="t-s" x="296" y="255.8" text-anchor="middle">610</text><text class="t-m" x="296" y="277" text-anchor="middle">8</text><rect class="bar-warn" x="316" y="261" width="24" height="1"/><text class="t-s" x="328" y="256" text-anchor="middle">340</text><text class="t-m" x="328" y="277" text-anchor="middle">9</text><rect class="bar-warn" x="348" y="261" width="24" height="1"/><text class="t-s" x="360" y="256" text-anchor="middle">191</text><text class="t-m" x="360" y="277" text-anchor="middle">10</text><rect class="bar-warn" x="380" y="261" width="24" height="1"/><text class="t-s" x="392" y="256" text-anchor="middle">106</text><text class="t-m" x="392" y="277" text-anchor="middle">11</text><rect class="bar-warn" x="412" y="261" width="24" height="1"/><text class="t-s" x="424" y="256" text-anchor="middle">60</text><text class="t-m" x="424" y="277" text-anchor="middle">12</text><rect class="bar-warn" x="444" y="261" width="24" height="1"/><text class="t-s" x="456" y="256" text-anchor="middle">33</text><text class="t-m" x="456" y="277" text-anchor="middle">13</text><rect class="bar-warn" x="476" y="261" width="24" height="1"/><text class="t-s" x="488" y="256" text-anchor="middle">19</text><text class="t-m" x="488" y="277" text-anchor="middle">14</text><rect class="bar-warn" x="508" y="261" width="24" height="1"/><text class="t-s" x="520" y="256" text-anchor="middle">10</text><text class="t-m" x="520" y="277" text-anchor="middle">15</text><rect class="bar-warn" x="540" y="261" width="24" height="1"/><text class="t-s" x="552" y="256" text-anchor="middle">6</text><text class="t-m" x="552" y="277" text-anchor="middle">16</text><rect class="bar-warn" x="572" y="261" width="24" height="1"/><text class="t-s" x="584" y="256" text-anchor="middle">3</text><text class="t-m" x="584" y="277" text-anchor="middle">17</text><rect class="bar-warn" x="604" y="261" width="24" height="1"/><text class="t-s" x="616" y="256" text-anchor="middle">2</text><text class="t-m" x="616" y="277" text-anchor="middle">18</text><rect class="bar-ok" x="636" y="261" width="24" height="1"/><text class="t-s" x="648" y="256" text-anchor="middle">1</text><text class="t-m" x="648" y="277" text-anchor="middle">19</text><rect class="bar-ok" x="668" y="261" width="24" height="1"/><text class="t-s" x="680" y="256" text-anchor="middle">1</text><text class="t-m" x="680" y="277" text-anchor="middle">20</text><text class="t-s" x="20" y="294">k = runs still needed</text></g><g data-s="3"><rect class="n-ok" x="330" y="136" width="374" height="92" rx="8"/><text class="t-l" x="517" y="160" text-anchor="middle">Memo: each ways(k) once</text><text class="t-n" x="517" y="182" text-anchor="middle">ways(20): 21 calls</text><text class="t-n" x="517" y="200" text-anchor="middle">ways(30): 48,471,089 calls, 13.56 s</text><text class="t-n" x="517" y="218" text-anchor="middle">with memo: 31 calls, 40 µs</text></g><g data-s="4"><rect class="n-ai" x="22" y="342" width="46" height="40" rx="6"/><text class="t-l" x="45" y="368" text-anchor="middle">1</text><text class="t-m" x="45" y="335" text-anchor="middle">dp[0]</text></g><g data-s="5"><rect class="n" x="74" y="342" width="46" height="40" rx="6"/><text class="t-l" x="97" y="368" text-anchor="middle">1</text><text class="t-m" x="97" y="335" text-anchor="middle">dp[1]</text><rect class="n" x="126" y="342" width="46" height="40" rx="6"/><text class="t-l" x="149" y="368" text-anchor="middle">2</text><text class="t-m" x="149" y="335" text-anchor="middle">dp[2]</text><rect class="n" x="178" y="342" width="46" height="40" rx="6"/><text class="t-l" x="201" y="368" text-anchor="middle">3</text><text class="t-m" x="201" y="335" text-anchor="middle">dp[3]</text></g><g data-s="6"><rect class="n" x="230" y="342" width="46" height="40" rx="6"/><text class="t-l" x="253" y="368" text-anchor="middle">6</text><text class="t-m" x="253" y="335" text-anchor="middle">dp[4]</text><rect class="n" x="282" y="342" width="46" height="40" rx="6"/><text class="t-l" x="305" y="368" text-anchor="middle">10</text><text class="t-m" x="305" y="335" text-anchor="middle">dp[5]</text></g><g data-s="7"><path class="ar" d="M45 384 C45 476 342 476 342 388"/><path class="ar" d="M149 384 C149 450 350 450 350 388"/><path class="ar" d="M253 384 C253 424 359 424 359 388"/><path class="ar" d="M305 384 C305 411 369 411 369 388"/><rect class="n-ai" x="334" y="342" width="46" height="40" rx="6"/><text class="t-l" x="357" y="368" text-anchor="middle">19</text><text class="t-m" x="357" y="335" text-anchor="middle">dp[6]</text><text class="t-n" x="417" y="470" text-anchor="middle">dp[6] = dp[5] + dp[4] + dp[2] + dp[0] = 10 + 6 + 2 + 1 = 19</text></g><g data-s="8"><rect class="n" x="386" y="342" width="46" height="40" rx="6"/><text class="t-l" x="409" y="368" text-anchor="middle">33</text><text class="t-m" x="409" y="335" text-anchor="middle">dp[7]</text><rect class="n" x="438" y="342" width="46" height="40" rx="6"/><text class="t-l" x="461" y="368" text-anchor="middle">60</text><text class="t-m" x="461" y="335" text-anchor="middle">dp[8]</text><rect class="n" x="490" y="342" width="46" height="40" rx="6"/><text class="t-l" x="513" y="368" text-anchor="middle">106</text><text class="t-m" x="513" y="335" text-anchor="middle">dp[9]</text><rect class="n" x="542" y="342" width="46" height="40" rx="6"/><text class="t-l" x="565" y="368" text-anchor="middle">191</text><text class="t-m" x="565" y="335" text-anchor="middle">dp[10]</text><rect class="n" x="594" y="342" width="46" height="40" rx="6"/><text class="t-l" x="617" y="368" text-anchor="middle">340</text><text class="t-m" x="617" y="335" text-anchor="middle">dp[11]</text><rect class="n-ok" x="646" y="342" width="46" height="40" rx="6"/><text class="t-l" x="669" y="368" text-anchor="middle">610</text><text class="t-m" x="669" y="335" text-anchor="middle">dp[12]</text><text class="t-s" x="669" y="400" text-anchor="middle">answer</text></g><g data-s="9"><path class="ln" d="M386 322 L386 316 L692 316 L692 322"/><text class="t-n" x="539" y="310" text-anchor="middle">rolling: keep only the last 6 numbers</text></g></svg>`, steps: ["The question: how many orders of 1, 2, 4 and 6 run shots add up to n? The last shot was one of those four, so ways(n) adds up four smaller answers. For n = 5 there are 10 orders.", "Plain recursion recomputes the same smaller answers again and again. Solving ways(20), it computed ways(2) 19,946 times and ways(0) 63,802 times (red).", "Memoisation: remember each ways(k) the first time. ways(20) needs only 21 calls, and ways(30) drops from 48,471,089 calls (13.56 s) to 31 calls (40 µs).", "Tabulation does the same with no recursion: a table filled from the smallest case. dp[0] = 1, the base case: one way to score nothing, play no shots.", "dp[1] = 1, dp[2] = 1 + 1 = 2, dp[3] = 2 + 1 = 3. Only shots that fit are added.", "dp[4] = 3 + 2 + 1 = 6 (the 4 now fits). dp[5] = 6 + 3 + 1 = 10, the 10 orders listed for n = 5.", "Every cell reads cells already filled: dp[6] = dp[5] + dp[4] + dp[2] + dp[0] = 10 + 6 + 2 + 1 = 19.", "The rest of the row, left to right: 33, 60, 106, 191, 340 and dp[12] = 610, the answer for 12 runs.", "Each cell reads at most 6 cells back, so a rolling window of 6 numbers replaces the whole table: O(1) memory."], cap: "One recurrence three ways: naive recursion repeats work (real counts for ways(20)), memoisation computes each value once, and the table fills dp[0..12] left to right." },
      how: `<h4>Step 1: define the state in words</h4>
<p><code>ways(k)</code> = the number of ordered sequences of shots that add up to exactly k runs. If you cannot say the state in one sentence, the recurrence will be wrong.</p>
<h4>Step 2: the recurrence (how a state depends on smaller ones)</h4>
<p>Look at the <i>last</i> shot. It was 1, 2, 4 or 6, and before it the batter had k − 1, k − 2, k − 4 or k − 6 runs. These cases do not overlap (the last shot differs), so add them up.</p>
<h4>Step 3: base case</h4>
<p><code>ways(0) = 1</code>: there is exactly one way to score nothing, play no shots. Negative k is impossible, so the code only adds shots that fit.</p>
<h4>Step 4: an order to compute in</h4>
<p>Each state needs only smaller ones, so filling k = 0, 1, 2, … works. This is the real table, cell by cell:</p>
<pre class="snip">dp[0] = 1   (one way to score 0: play no shots)
dp[1] = dp[0] = 1 = 1
dp[2] = dp[1] + dp[0] = 1 + 1 = 2
dp[3] = dp[2] + dp[1] = 2 + 1 = 3
dp[4] = dp[3] + dp[2] + dp[0] = 3 + 2 + 1 = 6
dp[5] = dp[4] + dp[3] + dp[1] = 6 + 3 + 1 = 10
dp[6] = dp[5] + dp[4] + dp[2] + dp[0] = 10 + 6 + 2 + 1 = 19
dp[7] = dp[6] + dp[5] + dp[3] + dp[1] = 19 + 10 + 3 + 1 = 33
dp[8] = dp[7] + dp[6] + dp[4] + dp[2] = 33 + 19 + 6 + 2 = 60
dp[9] = dp[8] + dp[7] + dp[5] + dp[3] = 60 + 33 + 10 + 3 = 106
dp[10] = dp[9] + dp[8] + dp[6] + dp[4] = 106 + 60 + 19 + 6 = 191
dp[11] = dp[10] + dp[9] + dp[7] + dp[5] = 191 + 106 + 33 + 10 = 340
dp[12] = dp[11] + dp[10] + dp[8] + dp[6] = 340 + 191 + 60 + 19 = 610</pre>
<h4>Step 5: where the answer is</h4>
<p><code>dp[n]</code>. Here <code>dp[12]</code> = 610.</p>
<h4>Four versions of the same recurrence</h4>
<ol>
<li><b>Naive recursion:</b> exponential, as measured above.</li>
<li><b>Memoised recursion:</b> add <code>@functools.cache</code>. n + 1 distinct calls. But each call nests inside the previous one: in default Python, <code>ways_memo(5000)</code> stopped with <code>RecursionError: maximum recursion depth exceeded</code>, because the default limit is 1000 nested calls.</li>
<li><b>Table:</b> a list filled from 0 to n. No recursion, so no depth limit.</li>
<li><b>Rolling window:</b> the recurrence only reads the last 6 values, so keep 6 numbers instead of n + 1. O(1) memory.</li>
</ol>
<p>The counts get huge, so interview problems ask for the answer modulo 10<sup>9</sup> + 7 (lesson 9 explains why that number). Real timings:</p>
<div class="tbl"><table><thead><tr><th>n runs</th><th>Digits in the exact answer</th><th>Table (exact big integers)</th><th>Answer mod 10⁹+7</th><th>Rolling, mod 10⁹+7</th></tr></thead><tbody><tr><td>1,000</td><td>about 253</td><td>356 µs</td><td>815159262</td><td>164 µs</td></tr><tr><td>10,000</td><td>about 2,526</td><td>7.7 ms</td><td>978598379</td><td>1.5 ms</td></tr><tr><td>100,000</td><td>about 25,250</td><td>448.7 ms</td><td>38761288</td><td>15.7 ms</td></tr></tbody></table></div>
<p>The exact answer for n = 100,000 has about 25,000 digits. Python can compute it, but even printing it failed: <code>ValueError: Exceeds the limit (4300 digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit</code>. Taking the remainder after every addition keeps every number small and made the rolling version about 28 times faster.</p>`,
      deep: `<h4>When is a problem DP?</h4>
<p>Two properties. <b>Optimal substructure:</b> the answer for a state is built from answers for smaller states (the best route to k uses the best routes to smaller amounts). <b>Overlapping subproblems:</b> the same smaller states come up many times. If the subproblems never repeat (merge sort's halves, for example), caching gains nothing; that is divide and conquer, not DP.</p>
<h4>Top-down or bottom-up?</h4>
<div class="tbl"><table><thead><tr><th></th><th>Memoisation (top-down)</th><th>Tabulation (bottom-up)</th></tr></thead><tbody>
<tr><td>How you write it</td><td>Recursion plus a cache: closest to the recurrence</td><td>Loops over states in a chosen order</td></tr>
<tr><td>States computed</td><td>Only those reachable from the question</td><td>All states in the table</td></tr>
<tr><td>Python risk</td><td>Recursion depth (failed at 5,000 above); function-call overhead</td><td>You must get the fill order right</td></tr>
<tr><td>Space optimisation</td><td>Hard</td><td>Natural: keep only the rows or values the recurrence reads</td></tr>
</tbody></table></div>
<p>A good interview flow is: say the recurrence, write the memoised version (fast to get right), then convert to a table if the interviewer asks about depth or memory.</p>
<h4>Complexity of any DP</h4>
<div class="formula">time = number of states × work per state;  space = states kept at once</div>
<p>Here: n + 1 states × 4 shots = O(n) time; O(n) space for the table, O(1) for the rolling window.</p>
<h4>Traps</h4>
<ul>
<li><b>Counting orders vs counting sets.</b> This lesson counts 1 + 4 and 4 + 1 separately. Counting combinations (order ignored) needs a different loop order; lesson 5 shows both, with real numbers.</li>
<li><b>Mutable arguments in <code>@cache</code>.</b> Arguments must be hashable. Pass indices, not lists.</li>
<li><b>Caches that outlive the test.</b> A module-level cached function keeps its cache between test cases with different inputs. Define the cached function inside the solver, as the template does.</li>
</ul>`,
      code: [{ t: "One recurrence, four implementations, checked against each other on random n", lang: "Python", src: String.raw`"""Ways to score exactly n runs, order matters, shots worth 1, 2, 4 or 6: the same recurrence four ways."""
import random
import sys
from functools import cache

SHOTS = (1, 2, 4, 6)
MOD = 10**9 + 7


def ways_naive(n):                      # 1. plain recursion: exponential
    if n == 0:
        return 1
    return sum(ways_naive(n - s) for s in SHOTS if s <= n)


@cache
def ways_memo(n):                       # 2. same code + a cache: O(n) calls
    if n == 0:
        return 1
    return sum(ways_memo(n - s) for s in SHOTS if s <= n)


def ways_table(n):                      # 3. bottom-up table: no recursion at all
    dp = [0] * (n + 1)
    dp[0] = 1
    for i in range(1, n + 1):
        dp[i] = sum(dp[i - s] for s in SHOTS if s <= i)
    return dp[n]


def ways_rolling(n, mod=MOD):           # 4. keep only the last 6 values: O(1) memory
    last = [1, 0, 0, 0, 0, 0]           # last[k] holds dp[i - 1 - k]
    for _ in range(n):
        cur = (last[0] + last[1] + last[3] + last[5]) % mod
        last = [cur] + last[:5]
    return last[0]


if __name__ == "__main__":
    assert [ways_table(i) for i in range(8)] == [1, 1, 2, 3, 6, 10, 19, 33]
    assert ways_table(5) == 10          # 1+1+1+1+1, 1+1+1+2, ..., 4+1: listed in the lesson
    rng = random.Random(1)
    for _ in range(200):
        n = rng.randint(0, 22)
        assert ways_naive(n) == ways_memo(n) == ways_table(n) == ways_rolling(n, mod=10**30)
    assert ways_rolling(10**5) == ways_table(10**5) % MOD
    print("recursion limit:", sys.getrecursionlimit())
    print("four versions agree on 200 random n; rolling matches the exact table at n = 100,000")

# Output of a real run:
# recursion limit: 1000
# four versions agree on 200 random n; rolling matches the exact table at n = 100,000` }],
      prod: `<p>Outside interviews, memoisation is everywhere: <code>functools.cache</code> on a pure function, a request-scoped cache in a web handler, or caching an expensive computation keyed by its inputs. The interview version trains the habit of asking "is this function pure, and are the same inputs coming back?"</p>
<ul>
<li><b>Pitfall: caching impure functions.</b> If the result depends on time, a database or a global, a cache returns stale answers.</li>
<li><b>Pitfall: unbounded caches.</b> <code>@cache</code> never evicts. In a long-running service use <code>lru_cache(maxsize=...)</code> or an external cache with expiry.</li>
<li><b>In the interview:</b> always write the five steps (state, recurrence, base case, order, answer) as a comment before coding. It makes your thinking visible and catches wrong states early.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "Let ways(k) be the number of ordered shot sequences summing to k. The last shot is 1, 2, 4 or 6, so ways(k) is the sum of those four smaller states, with ways(0) = 1. Plain recursion recomputes states: I measured 48 million calls for n = 30. With memoisation it's n + 1 states and O(n) time; I'd write it bottom-up to avoid Python's recursion limit, and since only the last six values are read, the memory drops to O(1)."</div>
<p><b>Next:</b> the same five steps on problems with one index, where the hard part is choosing what dp[i] means.</p>`,
      quiz: [
        { q: "Memoised ways(5000) raised RecursionError but the table version worked. Why?", o: ["The table uses less memory per value", "The memoised version still nests one call inside another for each k, and Python stops at 1,000 nested calls by default; the table uses a loop", "functools.cache has a size limit", "Big integers cannot be cached"], a: 1, why: "Memoisation removes repeated work but not recursion depth. The first call to ways(5000) must reach ways(0) through a chain of nested calls. A loop has no depth." },
        { q: "Which pair of properties tells you a problem is a good fit for DP?", o: ["Sorted input and a target value", "The answer is built from answers to smaller subproblems, and the same subproblems repeat", "The input fits in memory and n ≤ 1000", "The problem asks for all solutions"], a: 1, why: "Optimal substructure lets you write a recurrence; overlapping subproblems make caching pay off. 'All solutions' is backtracking, because you cannot skip listing them." },
        { q: "A DP has 10⁴ states and each state loops over 100 options. Roughly how much work?", o: ["10⁴", "10⁶", "10⁸", "100"], a: 1, why: "Time = states × work per state = 10⁴ × 100 = 10⁶ basic steps: fast even in Python." }
      ]
    },
    {
      t: "1-D DP: one index, a clear meaning for dp[i], and a rolling variable",
      zero: `<p>In the last lesson the state was obvious: runs still needed. In most 1-D problems the hard part is choosing <b>what dp[i] means</b>. Here is one. A team's goal difference over 12 matches was <code>[1, -2, 3, 1, -1, 2, -6, 2, 1, -3, 1, -1]</code>. What is the best run of <b>consecutive</b> matches, by total goal difference? (This is the classic <b>maximum subarray</b> problem.)</p>
<p>Let <code>dp[i]</code> be the best total of a run that <b>ends at match i</b>. A run ending at match i either extends the best run ending at match i − 1, or starts fresh at match i, whichever is bigger. The program's real decisions:</p>
<div class="tbl"><table><thead><tr><th>Match</th><th>Goal diff</th><th>Choice for dp[i] = best run ending here</th><th>dp[i]</th><th>Best so far</th></tr></thead><tbody><tr><td>1</td><td>+1</td><td>first match: the run is just this match</td><td><b>1</b></td><td>1</td></tr><tr><td>2</td><td>-2</td><td>extend: 1 + (-2) = -1</td><td><b>-1</b></td><td>1</td></tr><tr><td>3</td><td>+3</td><td>restart: 3 beats -1 + (3) = 2</td><td><b>3</b></td><td>3</td></tr><tr><td>4</td><td>+1</td><td>extend: 3 + (1) = 4</td><td><b>4</b></td><td>4</td></tr><tr><td>5</td><td>-1</td><td>extend: 4 + (-1) = 3</td><td><b>3</b></td><td>4</td></tr><tr><td>6</td><td>+2</td><td>extend: 3 + (2) = 5</td><td><b>5</b></td><td>5</td></tr><tr><td>7</td><td>-6</td><td>extend: 5 + (-6) = -1</td><td><b>-1</b></td><td>5</td></tr><tr><td>8</td><td>+2</td><td>restart: 2 beats -1 + (2) = 1</td><td><b>2</b></td><td>5</td></tr><tr><td>9</td><td>+1</td><td>extend: 2 + (1) = 3</td><td><b>3</b></td><td>5</td></tr><tr><td>10</td><td>-3</td><td>extend: 3 + (-3) = 0</td><td><b>0</b></td><td>5</td></tr><tr><td>11</td><td>+1</td><td>extend: 0 + (1) = 1</td><td><b>1</b></td><td>5</td></tr><tr><td>12</td><td>-1</td><td>extend: 1 + (-1) = 0</td><td><b>0</b></td><td>5</td></tr></tbody></table></div>
<p>The best value in the dp column is <b>5</b>, for matches 3 to 6: [3, 1, -1, 2]. Two things to notice. At matches 3 and 8 the program restarted, because the run before had a negative total and could only drag the new one down. And the answer is the <b>maximum over all dp[i]</b>, not <code>dp[12]</code>, which is 0.</p>
<p>This algorithm is known as <b>Kadane's algorithm</b>: one pass, O(n) time, and only the previous dp value is ever read, so it needs two variables, not an array. On 2,000 random arrays it matched a brute force that tries every start and end.</p>
<div class="callout key"><b>The idea in one line:</b> make dp[i] mean "the best answer that ends exactly here"; then the choice at i only looks back one step.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 412" role="img" aria-label="Step-by-step Kadane trace over 12 matches: dp[i] = best run ending at match i, with restarts at matches 3 and 8"><g data-s="1"><text class="t-s" x="12" y="30">match</text><text class="t-m" x="93" y="30" text-anchor="middle">1</text><text class="t-m" x="147" y="30" text-anchor="middle">2</text><text class="t-m" x="201" y="30" text-anchor="middle">3</text><text class="t-m" x="255" y="30" text-anchor="middle">4</text><text class="t-m" x="309" y="30" text-anchor="middle">5</text><text class="t-m" x="363" y="30" text-anchor="middle">6</text><text class="t-m" x="417" y="30" text-anchor="middle">7</text><text class="t-m" x="471" y="30" text-anchor="middle">8</text><text class="t-m" x="525" y="30" text-anchor="middle">9</text><text class="t-m" x="579" y="30" text-anchor="middle">10</text><text class="t-m" x="633" y="30" text-anchor="middle">11</text><text class="t-m" x="687" y="30" text-anchor="middle">12</text><text class="t-s" x="12" y="77">goal diff</text><rect class="n" x="69" y="52" width="48" height="40" rx="6"/><text class="t-l" x="93" y="78" text-anchor="middle">+1</text><rect class="n" x="123" y="52" width="48" height="40" rx="6"/><text class="t-l" x="147" y="78" text-anchor="middle">-2</text><rect class="n" x="177" y="52" width="48" height="40" rx="6"/><text class="t-l" x="201" y="78" text-anchor="middle">+3</text><rect class="n" x="231" y="52" width="48" height="40" rx="6"/><text class="t-l" x="255" y="78" text-anchor="middle">+1</text><rect class="n" x="285" y="52" width="48" height="40" rx="6"/><text class="t-l" x="309" y="78" text-anchor="middle">-1</text><rect class="n" x="339" y="52" width="48" height="40" rx="6"/><text class="t-l" x="363" y="78" text-anchor="middle">+2</text><rect class="n" x="393" y="52" width="48" height="40" rx="6"/><text class="t-l" x="417" y="78" text-anchor="middle">-6</text><rect class="n" x="447" y="52" width="48" height="40" rx="6"/><text class="t-l" x="471" y="78" text-anchor="middle">+2</text><rect class="n" x="501" y="52" width="48" height="40" rx="6"/><text class="t-l" x="525" y="78" text-anchor="middle">+1</text><rect class="n" x="555" y="52" width="48" height="40" rx="6"/><text class="t-l" x="579" y="78" text-anchor="middle">-3</text><rect class="n" x="609" y="52" width="48" height="40" rx="6"/><text class="t-l" x="633" y="78" text-anchor="middle">+1</text><rect class="n" x="663" y="52" width="48" height="40" rx="6"/><text class="t-l" x="687" y="78" text-anchor="middle">-1</text></g><g data-s="2"><text class="t-s" x="12" y="162">dp[i]</text><text class="t-s" x="12" y="176">ends here</text><text class="t-s" x="12" y="247">best</text><rect class="n" x="69" y="144" width="48" height="40" rx="6"/><text class="t-l" x="93" y="170" text-anchor="middle">1</text><text class="t-s" x="93" y="200" text-anchor="middle">first</text><rect class="n" x="73" y="228" width="40" height="30" rx="6"/><text class="t-n" x="93" y="248" text-anchor="middle">1</text><rect class="n" x="123" y="144" width="48" height="40" rx="6"/><text class="t-l" x="147" y="170" text-anchor="middle">-1</text><text class="t-s" x="147" y="200" text-anchor="middle">extend</text><rect class="n" x="127" y="228" width="40" height="30" rx="6"/><text class="t-n" x="147" y="248" text-anchor="middle">1</text><rect class="n" x="150" y="290" width="420" height="40" rx="8"/><text class="t-l" x="360" y="316" text-anchor="middle">dp[i] = max(gd[i], dp[i−1] + gd[i])</text></g><g data-s="3"><rect class="n-ai" x="177" y="144" width="48" height="40" rx="6"/><text class="t-l" x="201" y="170" text-anchor="middle">3</text><text class="t-s" x="201" y="200" text-anchor="middle">restart</text><rect class="n" x="181" y="228" width="40" height="30" rx="6"/><text class="t-n" x="201" y="248" text-anchor="middle">3</text><text class="t-n" x="201" y="134" text-anchor="middle">3 beats −1 + 3 = 2</text></g><g data-s="4"><rect class="n" x="231" y="144" width="48" height="40" rx="6"/><text class="t-l" x="255" y="170" text-anchor="middle">4</text><text class="t-s" x="255" y="200" text-anchor="middle">extend</text><rect class="n" x="235" y="228" width="40" height="30" rx="6"/><text class="t-n" x="255" y="248" text-anchor="middle">4</text><rect class="n" x="285" y="144" width="48" height="40" rx="6"/><text class="t-l" x="309" y="170" text-anchor="middle">3</text><text class="t-s" x="309" y="200" text-anchor="middle">extend</text><rect class="n" x="289" y="228" width="40" height="30" rx="6"/><text class="t-n" x="309" y="248" text-anchor="middle">4</text><rect class="n" x="339" y="144" width="48" height="40" rx="6"/><text class="t-l" x="363" y="170" text-anchor="middle">5</text><text class="t-s" x="363" y="200" text-anchor="middle">extend</text><rect class="n" x="343" y="228" width="40" height="30" rx="6"/><text class="t-n" x="363" y="248" text-anchor="middle">5</text></g><g data-s="5"><rect class="n" x="393" y="144" width="48" height="40" rx="6"/><text class="t-l" x="417" y="170" text-anchor="middle">-1</text><text class="t-s" x="417" y="200" text-anchor="middle">extend</text><rect class="n" x="397" y="228" width="40" height="30" rx="6"/><text class="t-n" x="417" y="248" text-anchor="middle">5</text></g><g data-s="6"><rect class="n-ai" x="447" y="144" width="48" height="40" rx="6"/><text class="t-l" x="471" y="170" text-anchor="middle">2</text><text class="t-s" x="471" y="200" text-anchor="middle">restart</text><rect class="n" x="451" y="228" width="40" height="30" rx="6"/><text class="t-n" x="471" y="248" text-anchor="middle">5</text><rect class="n" x="501" y="144" width="48" height="40" rx="6"/><text class="t-l" x="525" y="170" text-anchor="middle">3</text><text class="t-s" x="525" y="200" text-anchor="middle">extend</text><rect class="n" x="505" y="228" width="40" height="30" rx="6"/><text class="t-n" x="525" y="248" text-anchor="middle">5</text><rect class="n" x="555" y="144" width="48" height="40" rx="6"/><text class="t-l" x="579" y="170" text-anchor="middle">0</text><text class="t-s" x="579" y="200" text-anchor="middle">extend</text><rect class="n" x="559" y="228" width="40" height="30" rx="6"/><text class="t-n" x="579" y="248" text-anchor="middle">5</text><rect class="n" x="609" y="144" width="48" height="40" rx="6"/><text class="t-l" x="633" y="170" text-anchor="middle">1</text><text class="t-s" x="633" y="200" text-anchor="middle">extend</text><rect class="n" x="613" y="228" width="40" height="30" rx="6"/><text class="t-n" x="633" y="248" text-anchor="middle">5</text><rect class="n" x="663" y="144" width="48" height="40" rx="6"/><text class="t-l" x="687" y="170" text-anchor="middle">0</text><text class="t-s" x="687" y="200" text-anchor="middle">extend</text><rect class="n" x="667" y="228" width="40" height="30" rx="6"/><text class="t-n" x="687" y="248" text-anchor="middle">5</text><text class="t-n" x="471" y="134" text-anchor="middle">2 beats −1 + 2 = 1</text></g><g data-s="7"><rect class="n-ok" x="173" y="46" width="218" height="52" rx="8"/><rect class="n-ok" x="177" y="52" width="48" height="40" rx="6"/><text class="t-l" x="201" y="78" text-anchor="middle">+3</text><rect class="n-ok" x="231" y="52" width="48" height="40" rx="6"/><text class="t-l" x="255" y="78" text-anchor="middle">+1</text><rect class="n-ok" x="285" y="52" width="48" height="40" rx="6"/><text class="t-l" x="309" y="78" text-anchor="middle">-1</text><rect class="n-ok" x="339" y="52" width="48" height="40" rx="6"/><text class="t-l" x="363" y="78" text-anchor="middle">+2</text><rect class="n-ok" x="339" y="144" width="48" height="40" rx="6"/><text class="t-l" x="363" y="170" text-anchor="middle">5</text><rect class="n-ok" x="150" y="342" width="420" height="58" rx="8"/><text class="t-l" x="360" y="366" text-anchor="middle">matches 3 to 6: [3, 1, −1, 2] = 5</text><text class="t-n" x="360" y="388" text-anchor="middle">answer = max of all dp[i] = 5, not dp[12] = 0</text></g></svg>`, steps: ["The goal difference of each of the 12 matches. We want the run of consecutive matches with the biggest total.", "dp[i] means the best total of a run that ends exactly at match i. Match 1: just itself, 1. Match 2 extends it: 1 + (−2) = −1. The best row keeps the largest dp so far.", "Match 3: starting fresh with 3 beats extending, −1 + 3 = 2. A run with a negative total can only drag the next one down, so the program restarts (blue).", "Matches 4 to 6 extend: 4, 3, then 5. The best so far rises to 5.", "Match 7 lost by 6: extending gives 5 + (−6) = −1. dp drops, but the best stays 5.", "Match 8 restarts again (2 beats −1 + 2 = 1); matches 9 to 12 extend to 3, 0, 1 and 0.", "The answer is the largest dp, 5, for matches 3 to 6: [3, 1, −1, 2]. dp[12] is 0, so the answer is the maximum over all cells, not the last one."], cap: "Kadane's algorithm on the real 12-match goal differences: each dp cell either extends the previous run or restarts; the best run is matches 3 to 6, total 5." },
      how: `<h4>The 1-D recipe, applied</h4>
<ol>
<li><b>State:</b> <code>dp[i]</code> = best sum of a run that ends at index i. "Ends at" is the key phrase; it makes the run's last element fixed, so there are only two cases.</li>
<li><b>Recurrence:</b> <code>dp[i] = max(gd[i], dp[i-1] + gd[i])</code>.</li>
<li><b>Base:</b> <code>dp[0] = gd[0]</code>. Do not start from 0: if every match was lost, the best run is the least bad single match, which is negative.</li>
<li><b>Order:</b> left to right.</li>
<li><b>Answer:</b> <code>max(dp)</code>, because the best run can end anywhere.</li>
</ol>
<h4>Why "best overall" would not work as the state</h4>
<p>Suppose <code>dp[i]</code> meant "best run anywhere in the first i matches". To extend to match i + 1 you need to know whether that best run touches match i; the state does not say. Choosing "ends at i" removes that problem. This is the most reusable idea in 1-D DP: when the answer can end anywhere, define the state as "ending here" and take the maximum at the end.</p>
<h4>Measured: brute force vs one pass</h4>
<p>The brute force fixes each start and extends the end, keeping a running sum: O(n²). Real timings:</p>
<div class="tbl"><table><thead><tr><th>n matches</th><th>Brute force O(n²): every start, every end</th><th>Kadane O(n)</th></tr></thead><tbody><tr><td>1,000</td><td>17.0 ms</td><td>158 µs</td></tr><tr><td>10,000</td><td>1.63 s</td><td>1.5 ms</td></tr><tr><td>100,000</td><td>not run (estimate ≈ 162.83 s: 100× the 10⁴ time, since O(n²))</td><td>15.2 ms</td></tr></tbody></table></div>
<p>Ten times more data made the brute force about 100 times slower, as O(n²) predicts; Kadane grew about 10 times. The 10⁵ brute force was not run; the estimate follows from that measured growth.</p>
<h4>Other 1-D shapes you will meet</h4>
<ul>
<li><b>Take or skip</b> (House Robber, Q2): <code>dp[i] = max(dp[i-1], dp[i-2] + x[i])</code>. Reads two steps back.</li>
<li><b>Count the ways</b> (Climbing Stairs Q1, Decode Ways Q10): add the cases instead of taking the max.</li>
<li><b>Look back over a set</b> (Word Break Q8, Coin Change Q3): <code>dp[i]</code> reads several earlier cells, chosen by the input.</li>
<li><b>Track two values</b> (Maximum Product Subarray, Q18): a negative number turns the smallest product into the largest, so keep both.</li>
<li><b>Several states per index</b> (the stock problems, next section): one value per situation you can be in.</li>
</ul>
<h4>Several states per day: the stock problems (state-machine DP)</h4>
<p>Sometimes one number per index is not enough, because what you may do next depends on the situation you are in. <b>Best Time to Buy and Sell Stock with Cooldown</b> (LeetCode 309, Q21): you know a share's price on each day; buy and sell as often as you like, holding at most one share, but after a sale you must wait one day before buying again.</p>
<p>At the end of any day you are in exactly one of three <b>states</b>: <b>hold</b> (you own a share), <b>sold</b> (you sold today, so tomorrow is a cooldown day) or <b>rest</b> (no share, free to buy). The allowed moves between states form a small <b>state machine</b>, a diagram of states and the moves between them. Keep the best cash you can have in each state; today's three values come only from yesterday's:</p>
<pre class="snip">hold = max(hold, rest − price)   # keep holding, or buy today (only allowed from rest)
sold = hold + price              # sell the share held yesterday
rest = max(rest, sold)           # stay out, or yesterday was the sale (cooldown is over)</pre>
<p>Real trace for prices [1, 2, 3, 0, 2], all three updated together from yesterday's values:</p>
<pre class="snip">day 0 price 1: hold   -1  sold -inf  rest    0
day 1 price 2: hold   -1  sold    1  rest    0
day 2 price 3: hold   -1  sold    2  rest    1
day 3 price 0: hold    1  sold   -1  rest    2
day 4 price 2: hold    1  sold    3  rest    2
answer 3</pre>
<p>The answer is max(sold, rest) on the last day: <b>3</b> (buy at 1, sell at 2, cool down on day 2, buy at 0, sell at 2). Selling at 3 on day 2 gives more on that day (sold = 2) but forces day 3 to be a cooldown, so the cheap price 0 is lost.</p>
<p>The same method handles the family. <b>With a fee</b> per sale (LeetCode 714): two states, hold and free, and the fee is subtracted when selling. <b>At most k transactions</b> (LeetCode 188): <code>buy[j]</code> and <code>sell[j]</code> for j = 1 … k, O(n·k) time. Checked against a brute force that tries every action (buy, sell or do nothing) on every day:</p>
<pre class="snip">3000 random price lists (n &lt;= 12): cooldown, fee and k-transaction DPs all match brute force
n=16: recursion over every path 1.7 ms, three-state DP 0.004 ms
n=20: recursion over every path 14.9 ms, three-state DP 0.004 ms
n=24: recursion over every path 141.6 ms, three-state DP 0.008 ms
n=1,000,000: three-state DP 0.18 s</pre>
<p>Every four extra days made the path-by-path recursion about 10 times slower; the DP stays O(n) with three variables. <b>The classic bug:</b> updating the three variables one after another instead of together. Then <code>sold</code> reads today's new <code>hold</code> (buy and sell on the same day) and <code>rest</code> absorbs today's sale (no cooldown). Measured: that version returns <b>4</b> for [1, 2, 3, 0, 2] and is wrong on 641 of 2,000 random lists. Use tuple assignment, or save yesterday's values first.</p>
<p><b>When to reach for it:</b> the rules say what you may do depending on what you did before (holding or not, cooldown, a count of transactions, "last move was up or down"). Name the states in words first, draw the arrows, then write one line per state.</p>`,
      deep: `<h4>Space optimisation: read the recurrence, keep only what it reads</h4>
<p>Kadane reads <code>dp[i-1]</code> only: one variable. House Robber reads <code>dp[i-1]</code> and <code>dp[i-2]</code>: two variables. The cricket-runs recurrence read six back: six values. Coin Change reads up to the largest coin back, which depends on the input, so the array stays. Say the rule aloud in interviews: "the recurrence reads k cells back, so I keep k variables."</p>
<h4>Recovering the answer, not just its value</h4>
<p>Interviewers often follow up with "which matches?". Keep the start index of the current run and update it when you restart; when the best improves, record (start, i). The template does this and checks that the sum of the returned slice equals the reported best on every random test. Recording one integer per decision is the general method: store the choice that won, then walk the choices back.</p>
<h4>Edge cases a senior interviewer checks</h4>
<ul>
<li><b>All negative:</b> <code>[-3, -1, -2]</code> must return −1. Initialising <code>best = 0</code> returns 0, which is an empty run and usually not allowed.</li>
<li><b>Ties between extending and restarting:</b> with <code>&gt;=</code> the run extends through zero-sum stretches, giving the longest best run; with <code>&gt;</code> it restarts, giving the shortest. Decide which the problem wants.</li>
<li><b>Empty input:</b> undefined; ask, or raise.</li>
</ul>
<h4>Kadane is DP, not greedy</h4>
<p>It looks greedy ("drop the run when it goes negative"), but the correctness argument is the recurrence: dp[i] is the best run ending at i, proven by the two cases. Greedy algorithms (lesson 7) need a different kind of proof. Being able to say which one you are using, and why it is correct, is a senior signal.</p>
<h4>DP on a tree: return a pair from each subtree</h4>
<p>Take or skip also works on a tree. <b>House Robber III</b> (LeetCode 337, Q24): the houses form a binary tree, and you may not rob a house and its direct parent on the same night. Each node returns two numbers about its subtree: <b>take</b>, the best total if this house is robbed, and <b>skip</b>, the best if it is not. Robbing a node forbids its children; skipping it leaves each child free:</p>
<pre class="snip">take = node.val + skip(left) + skip(right)
skip = max(take(left), skip(left)) + max(take(right), skip(right))</pre>
<p>Children must be finished before their parent, so this is a <b>post-order</b> traversal (Core 2, lesson 3). Real trace on the tree 3 → (4 → 1, 3) and (5 → right child 1):</p>
<pre class="snip">node 1: take  1, skip  0
node 3: take  3, skip  0
node 4: take  4, skip  4
node 1: take  1, skip  0
node 5: take  5, skip  1
node 3: take  8, skip  9
answer 9</pre>
<p>The root's skip wins: rob 4 and 5 for 9, not 3 + 1 + 3 + 1 = 8. Checked against a brute force over every set of houses with no parent–child pair: <b>2,000 random trees</b> with up to 16 nodes all match; at n = 16 the brute force took 28 ms and the pair DP 0.006 ms. O(n) time, O(height) stack.</p>
<p><b>Deep trees:</b> on a path-shaped tree of 100,000 nodes the recursive version stopped with <code>RecursionError</code> (Python's default limit is 1,000 frames). The same pairs computed with an explicit stack, children before parents, took 0.05 s. Mention it when the input can be a long chain.</p>
<p>The same "return what the parent needs" shape solves tree diameter (each subtree returns its height; the answer through a node is left height + right height) and Binary Tree Maximum Path Sum (each subtree returns its best downward path; a path that bends at a node updates a global best), both in Core 2, lesson 3. Interviewers who ask House Robber III are checking whether you see that one number per node is not enough.</p>
<h4>Prefix sums view</h4>
<p>The sum of a run from i to j is <code>prefix[j+1] - prefix[i]</code> (Core 1, lesson 5). The best run ending at j is <code>prefix[j+1]</code> minus the smallest earlier prefix. Tracking the minimum prefix gives the same O(n) algorithm from a different angle; mention it if the interviewer likes prefix sums.</p>`,
      code: [{ t: "Kadane with the run's start and end, tested against brute force on 3,000 random arrays", lang: "Python", src: String.raw`"""1-D DP: best run of consecutive matches by goal difference (maximum subarray), with the run itself."""
import random


def best_run(gd):
    """Return (best_sum, start, end) with 0-based inclusive indices. dp = best run ENDING at i."""
    cur, cur_start = gd[0], 0
    best, best_start, best_end = gd[0], 0, 0
    for i in range(1, len(gd)):
        if cur + gd[i] >= gd[i]:       # extending beats restarting
            cur += gd[i]
        else:                          # the run so far is a burden: start again here
            cur, cur_start = gd[i], i
        if cur > best:
            best, best_start, best_end = cur, cur_start, i
    return best, best_start, best_end


def brute(gd):
    return max(sum(gd[i:j + 1]) for i in range(len(gd)) for j in range(i, len(gd)))


if __name__ == "__main__":
    gd = [1, -2, 3, 1, -1, 2, -6, 2, 1, -3, 1, -1]
    assert best_run(gd) == (5, 2, 5)            # matches 3 to 6: [3, 1, -1, 2]
    assert best_run([-3, -1, -2]) == (-1, 1, 1)  # all negative: best single match
    assert best_run([4]) == (4, 0, 0)
    rng = random.Random(7)
    for _ in range(3000):
        a = [rng.randint(-10, 10) for _ in range(rng.randint(1, 15))]
        s, i, j = best_run(a)
        assert s == brute(a) == sum(a[i:j + 1])
    print("best_run: all tests passed, 3000 random arrays match brute force")

# Output of a real run:
# best_run: all tests passed, 3000 random arrays match brute force` }],
      prod: `<p>The same "best ending here" pattern shows up in analytics code: the best streak in a time series, the worst drawdown of a balance, the longest run of healthy health checks. With millions of rows, an O(n) single pass can run inside a streaming job; an O(n²) query will not finish.</p>
<ul>
<li><b>Pitfall:</b> returning <code>dp[-1]</code>. In our run that gave 0 instead of 5.</li>
<li><b>Pitfall:</b> starting <code>best</code> at 0 when an empty answer is not allowed.</li>
<li><b>In the interview:</b> state the meaning of dp[i] in words before writing the recurrence, then test on an all-negative array.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "Let dp[i] be the best sum of a subarray ending at i. Either it extends the best one ending at i − 1 or it starts at i, so dp[i] = max(x, dp[i−1] + x), and the answer is the max over all i. It only reads one step back, so two variables, O(n) time and O(1) space. I'd check an all-negative input, where the answer is the largest single element, not zero."</div>
<p><b>Next:</b> two indices. Grids and pairs of strings fill a 2-D table, and the same five steps still apply.</p>`,
      quiz: [
        { q: "For maximum subarray, why define dp[i] as 'the best run ending at i' rather than 'the best run within the first i elements'?", o: ["It uses less memory", "Because then a run at i has only two options (extend or restart), which needs only dp[i−1]; the other meaning does not say whether the best run touches i", "Because the answer is always dp[n−1]", "It avoids negative numbers"], a: 1, why: "Fixing where the run ends makes the recurrence local. The answer is then the maximum over all ending positions." },
        { q: "In the 12-match run, dp[12] was 0 but the answer was 5. What does that tell you?", o: ["The code has a bug", "The best run can end anywhere, so the answer is max(dp), not the last cell", "dp should start at 0", "Negative goal differences should be ignored"], a: 1, why: "dp[12] is the best run ending at match 12. The best run overall ended at match 6, so you take the maximum over the whole column." },
        { q: "In Stock with Cooldown, why must hold, sold and rest be updated together (tuple assignment) rather than one after another?", o: ["Tuples are faster in Python", "Otherwise sold reads today's new hold (buy and sell on the same day) and rest absorbs today's sale, breaking the cooldown", "It saves memory", "It only matters for negative prices"], a: 1, why: "Each state must come from yesterday's values. The in-place version returned 4 instead of 3 for [1, 2, 3, 0, 2] and was wrong on 641 of 2,000 random lists." },
        { q: "In House Robber III, why does each subtree return two numbers instead of one?", o: ["To use less stack", "The parent's choice depends on whether the child was robbed: take needs the children's skip values, skip may use either", "Binary trees always need two values", "To make it iterative"], a: 1, why: "With only the best value, the parent cannot tell if taking itself is allowed. The (take, skip) pair matched the brute force on 2,000 random trees." },
        { q: "The brute force took 1.63 s at n = 10⁴. Roughly how long at 10⁵, and why?", o: ["16 s, because time grows with n", "About 160 s, because O(n²) grows 100× when n grows 10×", "1.63 s, because Python caches", "It cannot be estimated"], a: 1, why: "Quadratic work: (10×)² = 100×. That is why it was not run; Kadane at 10⁵ took about 16 ms." }
      ]
    },
    {
      t: "2-D DP: grids and two strings (path sums, edit distance)",
      zero: `<p>In the last lesson one index was enough. Now the state needs two. A steward must cross a stadium concourse from the top-left block to the bottom-right block, moving only right or down; each block takes a number of minutes to cross. What is the quickest route?</p>
<p>Let <code>dp[i][j]</code> be the fewest minutes to reach block (i, j). You can only arrive from above or from the left, so <code>dp[i][j] = min(dp[i-1][j], dp[i][j-1]) + cost[i][j]</code>. The diagram below shows the program's real table, with the cheapest path traced back in green.</p>
<p>The answer is <b>16 minutes</b>: 3 + 1 + 4 + 1 + 2 + 1 + 1 + 3. A brute force that walks all 35 right/down paths agreed. On a 4 × 5 grid that is still small, but the number of paths grows like a binomial coefficient: on a 20 × 20 grid there are over 35 billion paths and only 400 cells to fill.</p>
<p>A 2-D DP fills a table where each cell depends on a few neighbours that were filled earlier. The same shape solves problems on <b>two strings</b>, where cell (i, j) means "the first i letters of one string and the first j letters of the other". That is the subject of the widget below and most of this lesson.</p>
<div class="callout key"><b>The idea in one line:</b> each cell answers the problem for a prefix pair (or a sub-grid), using cells above, to the left, or diagonally above-left.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 430" role="img" aria-label="Step-by-step minimum path sum: the dp table fills row by row and the cheapest path is traced back"><g data-s="1"><rect class="n" x="69" y="46" width="110" height="62" rx="8"/><text class="t-s" x="124" y="63" text-anchor="middle">cost 3</text><rect class="n" x="187" y="46" width="110" height="62" rx="8"/><text class="t-s" x="242" y="63" text-anchor="middle">cost 1</text><rect class="n" x="305" y="46" width="110" height="62" rx="8"/><text class="t-s" x="360" y="63" text-anchor="middle">cost 4</text><rect class="n" x="423" y="46" width="110" height="62" rx="8"/><text class="t-s" x="478" y="63" text-anchor="middle">cost 2</text><rect class="n" x="541" y="46" width="110" height="62" rx="8"/><text class="t-s" x="596" y="63" text-anchor="middle">cost 5</text><rect class="n" x="69" y="118" width="110" height="62" rx="8"/><text class="t-s" x="124" y="135" text-anchor="middle">cost 2</text><rect class="n" x="187" y="118" width="110" height="62" rx="8"/><text class="t-s" x="242" y="135" text-anchor="middle">cost 8</text><rect class="n" x="305" y="118" width="110" height="62" rx="8"/><text class="t-s" x="360" y="135" text-anchor="middle">cost 1</text><rect class="n" x="423" y="118" width="110" height="62" rx="8"/><text class="t-s" x="478" y="135" text-anchor="middle">cost 3</text><rect class="n" x="541" y="118" width="110" height="62" rx="8"/><text class="t-s" x="596" y="135" text-anchor="middle">cost 1</text><rect class="n" x="69" y="190" width="110" height="62" rx="8"/><text class="t-s" x="124" y="207" text-anchor="middle">cost 6</text><rect class="n" x="187" y="190" width="110" height="62" rx="8"/><text class="t-s" x="242" y="207" text-anchor="middle">cost 1</text><rect class="n" x="305" y="190" width="110" height="62" rx="8"/><text class="t-s" x="360" y="207" text-anchor="middle">cost 2</text><rect class="n" x="423" y="190" width="110" height="62" rx="8"/><text class="t-s" x="478" y="207" text-anchor="middle">cost 9</text><rect class="n" x="541" y="190" width="110" height="62" rx="8"/><text class="t-s" x="596" y="207" text-anchor="middle">cost 2</text><rect class="n" x="69" y="262" width="110" height="62" rx="8"/><text class="t-s" x="124" y="279" text-anchor="middle">cost 4</text><rect class="n" x="187" y="262" width="110" height="62" rx="8"/><text class="t-s" x="242" y="279" text-anchor="middle">cost 3</text><rect class="n" x="305" y="262" width="110" height="62" rx="8"/><text class="t-s" x="360" y="279" text-anchor="middle">cost 1</text><rect class="n" x="423" y="262" width="110" height="62" rx="8"/><text class="t-s" x="478" y="279" text-anchor="middle">cost 1</text><rect class="n" x="541" y="262" width="110" height="62" rx="8"/><text class="t-s" x="596" y="279" text-anchor="middle">cost 3</text><text class="t-s" x="124" y="38" text-anchor="middle">start: top-left</text><text class="t-s" x="596" y="340" text-anchor="middle">end: bottom-right</text></g><g data-s="2"><text class="t-l" x="124" y="93" text-anchor="middle">3</text><text class="t-l" x="242" y="93" text-anchor="middle">4</text><text class="t-l" x="360" y="93" text-anchor="middle">8</text><text class="t-l" x="478" y="93" text-anchor="middle">10</text><text class="t-l" x="596" y="93" text-anchor="middle">15</text></g><g data-s="3"><text class="t-l" x="124" y="165" text-anchor="middle">5</text><text class="t-l" x="124" y="237" text-anchor="middle">11</text><text class="t-l" x="124" y="309" text-anchor="middle">15</text></g><g data-s="4"><rect class="n-ai" x="187" y="46" width="110" height="62" rx="8"/><text class="t-s" x="242" y="63" text-anchor="middle">cost 1</text><text class="t-l" x="242" y="93" text-anchor="middle">4</text><rect class="n-ai" x="69" y="118" width="110" height="62" rx="8"/><text class="t-s" x="124" y="135" text-anchor="middle">cost 2</text><text class="t-l" x="124" y="165" text-anchor="middle">5</text><rect class="n-ai" x="187" y="118" width="110" height="62" rx="8"/><text class="t-s" x="242" y="135" text-anchor="middle">cost 8</text><text class="t-l" x="242" y="165" text-anchor="middle">12</text><text class="t-n" x="360" y="370" text-anchor="middle">dp[1][1] = min(up 4, left 5) + 8 = 12</text></g><g data-s="5"><text class="t-l" x="360" y="165" text-anchor="middle">9</text><text class="t-l" x="478" y="165" text-anchor="middle">12</text><text class="t-l" x="596" y="165" text-anchor="middle">13</text></g><g data-s="6"><text class="t-l" x="242" y="237" text-anchor="middle">12</text><text class="t-l" x="360" y="237" text-anchor="middle">11</text><text class="t-l" x="478" y="237" text-anchor="middle">20</text><text class="t-l" x="596" y="237" text-anchor="middle">15</text><text class="t-l" x="242" y="309" text-anchor="middle">15</text><text class="t-l" x="360" y="309" text-anchor="middle">12</text><text class="t-l" x="478" y="309" text-anchor="middle">13</text><text class="t-l" x="596" y="309" text-anchor="middle">16</text></g><g data-s="7"><rect class="n-ok" x="69" y="46" width="110" height="62" rx="8"/><text class="t-s" x="124" y="63" text-anchor="middle">cost 3</text><text class="t-l" x="124" y="93" text-anchor="middle">3</text><rect class="n-ok" x="187" y="46" width="110" height="62" rx="8"/><text class="t-s" x="242" y="63" text-anchor="middle">cost 1</text><text class="t-l" x="242" y="93" text-anchor="middle">4</text><rect class="n-ok" x="305" y="46" width="110" height="62" rx="8"/><text class="t-s" x="360" y="63" text-anchor="middle">cost 4</text><text class="t-l" x="360" y="93" text-anchor="middle">8</text><rect class="n-ok" x="305" y="118" width="110" height="62" rx="8"/><text class="t-s" x="360" y="135" text-anchor="middle">cost 1</text><text class="t-l" x="360" y="165" text-anchor="middle">9</text><rect class="n-ok" x="305" y="190" width="110" height="62" rx="8"/><text class="t-s" x="360" y="207" text-anchor="middle">cost 2</text><text class="t-l" x="360" y="237" text-anchor="middle">11</text><rect class="n-ok" x="305" y="262" width="110" height="62" rx="8"/><text class="t-s" x="360" y="279" text-anchor="middle">cost 1</text><text class="t-l" x="360" y="309" text-anchor="middle">12</text><rect class="n-ok" x="423" y="262" width="110" height="62" rx="8"/><text class="t-s" x="478" y="279" text-anchor="middle">cost 1</text><text class="t-l" x="478" y="309" text-anchor="middle">13</text><rect class="n-ok" x="541" y="262" width="110" height="62" rx="8"/><text class="t-s" x="596" y="279" text-anchor="middle">cost 3</text><text class="t-l" x="596" y="309" text-anchor="middle">16</text><text class="t-l" x="360" y="396" text-anchor="middle">3 + 1 + 4 + 1 + 2 + 1 + 1 + 3 = 16 minutes</text></g><g data-s="8"><text class="t-s" x="360" y="420" text-anchor="middle">A brute force over all 35 right/down paths agreed. On a 20 × 20 grid: over 35 billion paths, only 400 cells.</text></g></svg>`, steps: ["The concourse as a grid: each block shows the minutes to cross it. The steward starts top-left, ends bottom-right, and moves only right or down.", "dp[i][j] = the fewest minutes to reach block (i, j). The top row can only be reached from the left, so it is a running total: 3, 4, 8, 10, 15.", "The left column can only be reached from above: 5, 11, 15.", "Every other block takes the cheaper of its two neighbours, above or left: dp[1][1] = min(up 4, left 5) + 8 = 12.", "The rest of row 1, left to right: min(8, 12) + 1 = 9, min(10, 9) + 3 = 12, min(15, 12) + 1 = 13.", "Rows 2 and 3 fill the same way. The bottom-right cell is 16: the quickest crossing takes 16 minutes.", "To find the route, start at the bottom-right and keep stepping to the smaller neighbour (up or left). The green path: 3 + 1 + 4 + 1 + 2 + 1 + 1 + 3 = 16.", "A brute force that walked all 35 paths agreed. The table needs one cell per block: 400 cells on a 20 × 20 grid, where there are over 35 billion paths."], cap: "The real minimum-path-sum table, filled row by row: each block's crossing cost and dp (cheapest total to reach it); green is the path walked back from the corner." },
      how: `<h4>The grid, cell by cell</h4>
<p>Row 0 can only be reached from the left, column 0 only from above; every other cell takes the cheaper of its two neighbours. This is the real fill order and every value:</p>
<pre class="snip">dp[0][0] = grid = 3
dp[0][1] = left 3 + 1 = 4
dp[0][2] = left 4 + 4 = 8
dp[0][3] = left 8 + 2 = 10
dp[0][4] = left 10 + 5 = 15
dp[1][0] = up 3 + 2 = 5
dp[1][1] = min(up 4, left 5) + 8 = 12
dp[1][2] = min(up 8, left 12) + 1 = 9
dp[1][3] = min(up 10, left 9) + 3 = 12
dp[1][4] = min(up 15, left 12) + 1 = 13
dp[2][0] = up 5 + 6 = 11
dp[2][1] = min(up 12, left 11) + 1 = 12
dp[2][2] = min(up 9, left 12) + 2 = 11
dp[2][3] = min(up 12, left 11) + 9 = 20
dp[2][4] = min(up 13, left 20) + 2 = 15
dp[3][0] = up 11 + 4 = 15
dp[3][1] = min(up 12, left 15) + 3 = 15
dp[3][2] = min(up 11, left 15) + 1 = 12
dp[3][3] = min(up 20, left 12) + 1 = 13
dp[3][4] = min(up 15, left 13) + 3 = 16</pre>
<p>To recover the path, start at the bottom-right cell and repeatedly step to whichever neighbour (up or left) has the smaller dp value.</p>
<h4>Two strings: edit distance</h4>
<p>Two data feeds spell the same player differently: <code>rashford</code> and <code>rashfrod</code>. The <b>edit distance</b> (also called Levenshtein distance) is the fewest single-letter inserts, deletes and replacements that turn one into the other. Let <code>D[i][j]</code> be the distance between the first i letters of A and the first j letters of B.</p>
<ul>
<li><b>Row 0 and column 0:</b> turning an empty string into j letters takes j inserts; turning i letters into nothing takes i deletes.</li>
<li><b>Letters match:</b> <code>D[i][j] = D[i-1][j-1]</code>, free.</li>
<li><b>Letters differ:</b> 1 + the minimum of delete (<code>D[i-1][j]</code>), insert (<code>D[i][j-1]</code>) and replace (<code>D[i-1][j-1]</code>).</li>
</ul>
<p>The program's real table (rows: letters of <code>rashford</code>; columns: letters of <code>rashfrod</code>):</p>
<div class="tbl"><table><thead><tr><th></th><th>∅</th><th>r</th><th>a</th><th>s</th><th>h</th><th>f</th><th>r</th><th>o</th><th>d</th></tr></thead><tbody><tr><td><b>∅</b></td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr><tr><td><b>r</b></td><td>1</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td></tr><tr><td><b>a</b></td><td>2</td><td>1</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr><tr><td><b>s</b></td><td>3</td><td>2</td><td>1</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><td><b>h</b></td><td>4</td><td>3</td><td>2</td><td>1</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><td><b>f</b></td><td>5</td><td>4</td><td>3</td><td>2</td><td>1</td><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><td><b>o</b></td><td>6</td><td>5</td><td>4</td><td>3</td><td>2</td><td>1</td><td>1</td><td>1</td><td>2</td></tr><tr><td><b>r</b></td><td>7</td><td>6</td><td>5</td><td>4</td><td>3</td><td>2</td><td>1</td><td>2</td><td>2</td></tr><tr><td><b>d</b></td><td>8</td><td>7</td><td>6</td><td>5</td><td>4</td><td>3</td><td>2</td><td>2</td><td>2</td></tr></tbody></table></div>
<p>The bottom-right cell is <b>2</b>. Walking back gives the operations: replace o with r, replace r with o. Note that swapping two neighbouring letters costs 2 here; a variant called Damerau-Levenshtein distance counts a swap as 1.</p>
<h4>Measured: why the table matters</h4>
<p>The same recurrence as plain recursion branches three ways at every mismatch. Real call counts on random strings over four letters:</p>
<div class="tbl"><table><thead><tr><th>Length of both strings</th><th>Naive calls</th><th>Naive time</th><th>Memo calls</th><th>Memo time</th></tr></thead><tbody><tr><td>6</td><td>1,201</td><td>105 µs</td><td>38</td><td>19 µs</td></tr><tr><td>8</td><td>25,209</td><td>2.1 ms</td><td>70</td><td>31 µs</td></tr><tr><td>10</td><td>203,446</td><td>16.5 ms</td><td>90</td><td>31 µs</td></tr><tr><td>12</td><td>4,518,223</td><td>384.0 ms</td><td>130</td><td>190 µs</td></tr></tbody></table></div>
<p>The memoised version makes at most (m + 1)(n + 1) calls. The table version needs no recursion and, keeping two rows, O(n) memory:</p>
<div class="tbl"><table><thead><tr><th>Length of both strings</th><th>Cells</th><th>Two-row table time</th></tr></thead><tbody><tr><td>100</td><td>10,201</td><td>1.2 ms</td></tr><tr><td>1,000</td><td>1,002,001</td><td>152.4 ms</td></tr><tr><td>3,000</td><td>9,006,001</td><td>1.43 s</td></tr></tbody></table></div>
<p>Try it in the widget: press Play, then click any cell to see which rule filled it.</p>`,
      widget: "dptable",
      deep: `<h4>Fill order is a dependency question</h4>
<p>A cell may only be computed after the cells it reads. Edit distance reads up, left and up-left, so row by row, left to right, works. Some problems read down or right instead (a DP over suffixes, like Q5's memo version <code>f(i, j)</code> on <code>a[i:]</code>), so you loop i downwards. Draw three cells and arrows before choosing loops; this one habit prevents most 2-D DP bugs.</p>
<h4>Space: two rows, or one</h4>
<p>Each row reads only the row above, so keep two rows: O(n) memory instead of O(m·n). Minimum path sum can use <b>one</b> row: before you overwrite <code>row[j]</code> it still holds the value from the row above ("up"), and <code>row[j-1]</code> already holds the new value ("left"). Edit distance's diagonal read makes one row trickier: you must save the old <code>row[j-1]</code> in a variable before overwriting it. Also loop over the shorter string in the inner loop to get O(min(m, n)).</p>
<p><b>The cost of saving space:</b> with only two rows you cannot walk back to recover the operations or the path. If the interviewer wants both the value and the path in O(n) memory, the answer is Hirschberg's algorithm (divide and conquer); naming it is usually enough.</p>
<h4>The three classic two-string tables</h4>
<div class="tbl"><table><thead><tr><th>Problem</th><th>Letters match</th><th>Letters differ</th><th>Edges</th></tr></thead><tbody>
<tr><td>Edit distance (Q6)</td><td>D[i−1][j−1]</td><td>1 + min(up, left, diagonal)</td><td>row 0 = j, column 0 = i</td></tr>
<tr><td>Longest common subsequence (Q5)</td><td>diagonal + 1</td><td>max(up, left)</td><td>0</td></tr>
<tr><td>Unique paths (Q9)</td><td colspan="2">up + left (no letters; obstacles give 0)</td><td>first row and column = 1</td></tr>
<tr><td>Distinct subsequences (LeetCode 115): ways to form t from s</td><td>up + diagonal (use this letter or not)</td><td>up (cannot use it)</td><td>empty t: 1 way</td></tr>
<tr><td>Interleaving string (LeetCode 97): can a and b weave into c?</td><td colspan="2">(up and a's letter equals c's next) or (left and b's letter equals c's next)</td><td>dp[0][0] = true</td></tr>
<tr><td>Wildcard matching (LeetCode 44): <code>?</code> = one letter, <code>*</code> = any run</td><td>letter or <code>?</code>: diagonal</td><td><code>*</code>: left (matches nothing) or up (eats one more letter)</td><td>row 0: only leading stars match empty</td></tr>
<tr><td>Regular-expression matching (LeetCode 10, Q23): <code>.</code> and <code>x*</code></td><td>letter or <code>.</code>: diagonal</td><td><code>x*</code>: two columns left (zero copies) or, if x matches this letter, up (one more copy)</td><td>row 0: <code>a*b*</code>-style prefixes match empty</td></tr>
</tbody></table></div>
<p>All four were checked against an independent answer: regex matching against Python's <code>re.fullmatch</code> on 5,000 random pairs over {a, b, ., *}; wildcard matching against <code>fnmatch.fnmatchcase</code> on 5,000 pairs over {a, b, ?, *}; interleaving and distinct subsequences against brute force on 2,000 cases each. All agreed. "rabbbit" contains "rabbit" in 3 ways (pick which of the three b's to drop).</p>
<h4>The hard one: regular-expression matching</h4>
<p><code>dp[i][j]</code> = does the first i letters of s match the first j characters of p. The star is the stumbling point, because <code>x*</code> is one unit that spans two pattern characters. Standing on a star at column j, either use <code>x*</code> <b>zero times</b> (look two columns left, <code>dp[i][j−2]</code>) or, if x matches s's letter (or x is <code>.</code>), let it <b>eat one more letter</b> and stay available (look up, <code>dp[i−1][j]</code>). Real table for s = "aab", p = "c*a*b" (T means the prefixes match):</p>
<pre class="snip">      ε  c  *  a  *  b
   ε  T  .  T  .  T  .
   a  .  .  .  T  T  .
   a  .  .  .  .  T  .
   b  .  .  .  .  .  T
match: True</pre>
<p>Row ε shows <code>c*</code> and <code>c*a*</code> matching the empty string (zero copies each). The column under the second star stays T down to "aa": <code>a*</code> eating letters. The bottom-right cell is the answer.</p>
<p><b>Why the table matters</b>, measured on a pattern that can never match, <code>"a*" × k + "b"</code> against <code>"a" × 2k</code>:</p>
<pre class="snip">s = 'a'*12, p = 'a*'*6 + 'b': recursion     4.7 ms, re.fullmatch    0.1 ms, table 0.02 ms
s = 'a'*16, p = 'a*'*8 + 'b': recursion   206.2 ms, re.fullmatch    3.1 ms, table 0.04 ms
s = 'a'*20, p = 'a*'*10 + 'b': recursion  7626.7 ms, re.fullmatch  128.0 ms, table 0.05 ms</pre>
<p>The plain recursion tries every way of sharing the a's among the stars: about 40 times slower for each extra <code>a*</code>. The table is O(m·n). Python's own <code>re</code> is a backtracking engine and slows down the same way, only from a lower base. This is the mechanism behind <b>ReDoS</b> (regular-expression denial of service), where a crafted input makes a server's regex run for seconds; engines that guarantee linear time, such as Google's RE2, avoid it.</p>
<h4>Edge cases</h4>
<p>Empty strings (distance is the other length), identical strings (0), a 1 × n grid (only one path), and an obstacle on the start cell (0 paths). Each of these is in the tests of the questions below.</p>`,
      code: [{ t: "Minimum path sum (one row) and edit distance (two rows), checked against brute force on 1,000 random cases", lang: "Python", src: String.raw`"""2-D DP: minimum path sum (grid) and edit distance (two strings), each in O(columns) memory."""
import random
from functools import cache


def min_path_sum(grid):
    m, n = len(grid), len(grid[0])
    row = [0] * n
    for i in range(m):
        for j in range(n):
            if i == 0 and j == 0:
                row[j] = grid[0][0]
            elif i == 0:
                row[j] = row[j - 1] + grid[i][j]           # only from the left
            elif j == 0:
                row[j] = row[j] + grid[i][j]               # only from above (old row[j])
            else:
                row[j] = min(row[j], row[j - 1]) + grid[i][j]   # row[j] is still "up"
    return row[-1]


def edit_distance(a, b):
    prev = list(range(len(b) + 1))                         # row 0: insert j letters
    for i in range(1, len(a) + 1):
        cur = [i] + [0] * len(b)                           # column 0: delete i letters
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                cur[j] = prev[j - 1]                       # letters match: free
            else:
                cur[j] = 1 + min(prev[j],                  # delete a[i-1]
                                 cur[j - 1],               # insert b[j-1]
                                 prev[j - 1])              # replace
        prev = cur
    return prev[-1]


def brute_path(grid, i=0, j=0):
    m, n = len(grid), len(grid[0])
    if i == m - 1 and j == n - 1:
        return grid[i][j]
    best = float("inf")
    if i + 1 < m: best = min(best, brute_path(grid, i + 1, j))
    if j + 1 < n: best = min(best, brute_path(grid, i, j + 1))
    return grid[i][j] + best


def brute_edit(a, b):
    @cache
    def f(i, j):
        if i == 0 or j == 0:
            return i + j
        return min(f(i - 1, j) + 1, f(i, j - 1) + 1, f(i - 1, j - 1) + (a[i - 1] != b[j - 1]))
    return f(len(a), len(b))


if __name__ == "__main__":
    G = [[3, 1, 4, 2, 5], [2, 8, 1, 3, 1], [6, 1, 2, 9, 2], [4, 3, 1, 1, 3]]
    assert min_path_sum(G) == 16
    assert edit_distance("rashford", "rashfrod") == 2
    assert edit_distance("kitten", "sitting") == 3
    assert edit_distance("", "abc") == 3 and edit_distance("abc", "") == 3
    rng = random.Random(4)
    for _ in range(1000):
        g = [[rng.randint(0, 9) for _ in range(rng.randint(1, 5))]]
        g += [[rng.randint(0, 9) for _ in range(len(g[0]))] for _ in range(rng.randint(0, 4))]
        assert min_path_sum(g) == brute_path(g)
        a = "".join(rng.choice("ab") for _ in range(rng.randint(0, 7)))
        b = "".join(rng.choice("ab") for _ in range(rng.randint(0, 7)))
        assert edit_distance(a, b) == brute_edit(a, b)
    print("2-D DP: all tests passed, 1000 random grids and string pairs match")

# Output of a real run:
# 2-D DP: all tests passed, 1000 random grids and string pairs match` }],
      prod: `<p>Edit distance is a real tool in data work. Matching player names across two sports-data providers, de-duplicating customer records, or ranking "did you mean" suggestions all start with a string distance. At scale you never compare every pair: you block first (only compare names with the same team and birth year, for example), then run the O(m·n) distance on the few candidates left. Python libraries such as RapidFuzz implement these distances in C and are much faster than a hand-written loop.</p>
<ul>
<li><b>Pitfall:</b> normalise first (lower case, strip accents and spaces), or "Rashford" and "rashford" differ by one.</li>
<li><b>Pitfall:</b> long strings. Two 3,000-letter strings took 1.43 s here; documents need other methods (shingles, embeddings: AI Module 3, lesson 1).</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "D[i][j] is the edit distance between the first i letters of A and the first j of B. If the letters match it's the diagonal; otherwise 1 plus the min of delete, insert and replace. Edges are i and j. That's O(m·n) time, and since each row reads only the previous row, O(min(m, n)) space, at the cost of not being able to reconstruct the edits."</div>
<p><b>Next:</b> a 2-D table where one axis is not a position but a budget: the knapsack family.</p>`,
      quiz: [
        { q: "In edit distance, D[i][j−1] + 1 corresponds to which operation?", o: ["Delete A's i-th letter", "Insert B's j-th letter", "Replace", "Keep"], a: 1, why: "D[i][j−1] has already matched A's first i letters to B's first j − 1; inserting B's j-th letter completes the match. Up (D[i−1][j]) is delete; diagonal is replace or keep." },
        { q: "Why can minimum path sum use a single row, overwriting row[j] in place?", o: ["Because grids are small", "Before row[j] is overwritten it still holds the value from the row above, and row[j−1] already holds this row's new value: exactly the two cells the recurrence needs", "Because the path only goes right", "It cannot; it needs two rows"], a: 1, why: "The recurrence reads up and left. In a left-to-right pass those are the old row[j] and the new row[j−1]." },
        { q: "Regex matching: you are at dp[i][j] and p[j−1] is '*'. Which cells can make it true?", o: ["Only the diagonal dp[i−1][j−1]", "dp[i][j−2] (use x* zero times), or dp[i−1][j] if x matches s[i−1] (x* eats one more letter)", "dp[i][j−1] only", "Any cell in row i"], a: 1, why: "x* spans two pattern characters, so 'zero copies' skips both columns; 'one more copy' stays on the same column and moves up a letter. The table matched re.fullmatch on 5,000 random pairs." },
        { q: "You reduced edit distance to two rows. The interviewer asks for the list of edits. What is the honest answer?", o: ["Walk back through the two rows", "Two rows lose the information needed to walk back; keep the full table (O(m·n) memory) or use Hirschberg's divide-and-conquer method", "Re-run the algorithm backwards", "Edits cannot be recovered from DP"], a: 1, why: "Reconstruction needs to know which neighbour produced each cell, which requires the whole table or a smarter divide-and-conquer approach." }
      ]
    },
    {
      t: "The knapsack family: 0/1, unbounded, subset sum and counting",
      zero: `<p>In the last lesson the two table axes were positions in a grid or in two strings. In the <b>knapsack</b> family one axis is a <b>budget</b>. A fantasy-league manager has a budget of 10 credits and four players to choose from, each at most once:</p>
<div class="tbl"><table><thead><tr><th>Player</th><th>Cost</th><th>Expected points</th><th>Points per credit</th></tr></thead><tbody><tr><td>Aarav</td><td>6</td><td>30</td><td>5.0</td></tr><tr><td>Bilal</td><td>5</td><td>24</td><td>4.8</td></tr><tr><td>Chris</td><td>5</td><td>24</td><td>4.8</td></tr><tr><td>Dev</td><td>3</td><td>10</td><td>3.3</td></tr></tbody></table></div>
<p>The tempting rule, "best points per credit first", picks Aarav, Dev for <b>40</b> points. The DP below found <b>48</b>: Bilal, Chris. Row i says "using only the first i players", column c says "with budget c", and each cell is the best total. This is the program's real table:</p>
<div class="tbl"><table><thead><tr><th>Players considered</th><th>budget 0</th><th>budget 1</th><th>budget 2</th><th>budget 3</th><th>budget 4</th><th>budget 5</th><th>budget 6</th><th>budget 7</th><th>budget 8</th><th>budget 9</th><th>budget 10</th></tr></thead><tbody><tr><td>none</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>+ Aarav (cost 6, 30 pts)</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>30</td><td>30</td><td>30</td><td>30</td><td>30</td></tr><tr><td>+ Bilal (cost 5, 24 pts)</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>24</td><td>30</td><td>30</td><td>30</td><td>30</td><td>30</td></tr><tr><td>+ Chris (cost 5, 24 pts)</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>24</td><td>30</td><td>30</td><td>30</td><td>30</td><td>48</td></tr><tr><td>+ Dev (cost 3, 10 pts)</td><td>0</td><td>0</td><td>0</td><td>10</td><td>10</td><td>24</td><td>30</td><td>30</td><td>34</td><td>40</td><td>48</td></tr></tbody></table></div>
<p>Each cell makes one decision about one player: skip them (copy the cell above) or take them (the cell above, c − cost columns to the left, plus their points). The cell that found the answer: <code>T[3][10] = max(skip Chris: T[2][10] = 30, take Chris: T[2][5] + 24 = 48) = 48</code>.</p>
<p>This is the <b>0/1 knapsack</b>: each item is taken 0 or 1 times, under a capacity. On 2000 random instances the points-per-credit rule was wrong 246 times; the DP matched a brute force that tries every subset every time.</p>
<div class="callout key"><b>The idea in one line:</b> state = (items considered so far, budget left); each item is a take-or-skip decision.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 462" role="img" aria-label="Step-by-step 0/1 knapsack table for a 10-credit budget and four players"><g data-s="1"><rect class="n" x="24" y="12" width="158" height="58" rx="8"/><text class="t-l" x="103" y="36" text-anchor="middle">Aarav</text><text class="t-n" x="103" y="56" text-anchor="middle">cost 6 · 30 pts</text><rect class="n" x="194" y="12" width="158" height="58" rx="8"/><text class="t-l" x="273" y="36" text-anchor="middle">Bilal</text><text class="t-n" x="273" y="56" text-anchor="middle">cost 5 · 24 pts</text><rect class="n" x="364" y="12" width="158" height="58" rx="8"/><text class="t-l" x="443" y="36" text-anchor="middle">Chris</text><text class="t-n" x="443" y="56" text-anchor="middle">cost 5 · 24 pts</text><rect class="n" x="534" y="12" width="158" height="58" rx="8"/><text class="t-l" x="613" y="36" text-anchor="middle">Dev</text><text class="t-n" x="613" y="56" text-anchor="middle">cost 3 · 10 pts</text><text class="t-s" x="103" y="86" text-anchor="middle">5.0 pts per credit</text><text class="t-s" x="273" y="86" text-anchor="middle">4.8 pts per credit</text><text class="t-s" x="443" y="86" text-anchor="middle">4.8 pts per credit</text><text class="t-s" x="613" y="86" text-anchor="middle">3.3 pts per credit</text></g><g data-s="2"><rect class="n-warn" x="24" y="12" width="158" height="58" rx="8"/><text class="t-l" x="103" y="36" text-anchor="middle">Aarav</text><text class="t-n" x="103" y="56" text-anchor="middle">cost 6 · 30 pts</text><rect class="n-warn" x="534" y="12" width="158" height="58" rx="8"/><text class="t-l" x="613" y="36" text-anchor="middle">Dev</text><text class="t-n" x="613" y="56" text-anchor="middle">cost 3 · 10 pts</text><rect class="n-warn" x="210" y="100" width="300" height="34" rx="8"/><text class="t-l" x="360" y="123" text-anchor="middle">best ratio first: 40 points</text></g><g data-s="3"><text class="t-s" x="16" y="176">budget</text><text class="t-m" x="173" y="176" text-anchor="middle">0</text><text class="t-m" x="223" y="176" text-anchor="middle">1</text><text class="t-m" x="273" y="176" text-anchor="middle">2</text><text class="t-m" x="323" y="176" text-anchor="middle">3</text><text class="t-m" x="373" y="176" text-anchor="middle">4</text><text class="t-m" x="423" y="176" text-anchor="middle">5</text><text class="t-m" x="473" y="176" text-anchor="middle">6</text><text class="t-m" x="523" y="176" text-anchor="middle">7</text><text class="t-m" x="573" y="176" text-anchor="middle">8</text><text class="t-m" x="623" y="176" text-anchor="middle">9</text><text class="t-m" x="673" y="176" text-anchor="middle">10</text><text class="t-s" x="16" y="207">none</text><rect class="n" x="150" y="186" width="46" height="32" rx="6"/><text class="t-l" x="173" y="208" text-anchor="middle">0</text><rect class="n" x="200" y="186" width="46" height="32" rx="6"/><text class="t-l" x="223" y="208" text-anchor="middle">0</text><rect class="n" x="250" y="186" width="46" height="32" rx="6"/><text class="t-l" x="273" y="208" text-anchor="middle">0</text><rect class="n" x="300" y="186" width="46" height="32" rx="6"/><text class="t-l" x="323" y="208" text-anchor="middle">0</text><rect class="n" x="350" y="186" width="46" height="32" rx="6"/><text class="t-l" x="373" y="208" text-anchor="middle">0</text><rect class="n" x="400" y="186" width="46" height="32" rx="6"/><text class="t-l" x="423" y="208" text-anchor="middle">0</text><rect class="n" x="450" y="186" width="46" height="32" rx="6"/><text class="t-l" x="473" y="208" text-anchor="middle">0</text><rect class="n" x="500" y="186" width="46" height="32" rx="6"/><text class="t-l" x="523" y="208" text-anchor="middle">0</text><rect class="n" x="550" y="186" width="46" height="32" rx="6"/><text class="t-l" x="573" y="208" text-anchor="middle">0</text><rect class="n" x="600" y="186" width="46" height="32" rx="6"/><text class="t-l" x="623" y="208" text-anchor="middle">0</text><rect class="n" x="650" y="186" width="46" height="32" rx="6"/><text class="t-l" x="673" y="208" text-anchor="middle">0</text></g><g data-s="4"><text class="t-s" x="16" y="247">+ Aarav</text><rect class="n" x="150" y="226" width="46" height="32" rx="6"/><text class="t-l" x="173" y="248" text-anchor="middle">0</text><rect class="n" x="200" y="226" width="46" height="32" rx="6"/><text class="t-l" x="223" y="248" text-anchor="middle">0</text><rect class="n" x="250" y="226" width="46" height="32" rx="6"/><text class="t-l" x="273" y="248" text-anchor="middle">0</text><rect class="n" x="300" y="226" width="46" height="32" rx="6"/><text class="t-l" x="323" y="248" text-anchor="middle">0</text><rect class="n" x="350" y="226" width="46" height="32" rx="6"/><text class="t-l" x="373" y="248" text-anchor="middle">0</text><rect class="n" x="400" y="226" width="46" height="32" rx="6"/><text class="t-l" x="423" y="248" text-anchor="middle">0</text><rect class="n" x="450" y="226" width="46" height="32" rx="6"/><text class="t-l" x="473" y="248" text-anchor="middle">30</text><rect class="n" x="500" y="226" width="46" height="32" rx="6"/><text class="t-l" x="523" y="248" text-anchor="middle">30</text><rect class="n" x="550" y="226" width="46" height="32" rx="6"/><text class="t-l" x="573" y="248" text-anchor="middle">30</text><rect class="n" x="600" y="226" width="46" height="32" rx="6"/><text class="t-l" x="623" y="248" text-anchor="middle">30</text><rect class="n" x="650" y="226" width="46" height="32" rx="6"/><text class="t-l" x="673" y="248" text-anchor="middle">30</text></g><g data-s="5"><text class="t-s" x="16" y="287">+ Bilal</text><rect class="n" x="150" y="266" width="46" height="32" rx="6"/><text class="t-l" x="173" y="288" text-anchor="middle">0</text><rect class="n" x="200" y="266" width="46" height="32" rx="6"/><text class="t-l" x="223" y="288" text-anchor="middle">0</text><rect class="n" x="250" y="266" width="46" height="32" rx="6"/><text class="t-l" x="273" y="288" text-anchor="middle">0</text><rect class="n" x="300" y="266" width="46" height="32" rx="6"/><text class="t-l" x="323" y="288" text-anchor="middle">0</text><rect class="n" x="350" y="266" width="46" height="32" rx="6"/><text class="t-l" x="373" y="288" text-anchor="middle">0</text><rect class="n" x="400" y="266" width="46" height="32" rx="6"/><text class="t-l" x="423" y="288" text-anchor="middle">24</text><rect class="n" x="450" y="266" width="46" height="32" rx="6"/><text class="t-l" x="473" y="288" text-anchor="middle">30</text><rect class="n" x="500" y="266" width="46" height="32" rx="6"/><text class="t-l" x="523" y="288" text-anchor="middle">30</text><rect class="n" x="550" y="266" width="46" height="32" rx="6"/><text class="t-l" x="573" y="288" text-anchor="middle">30</text><rect class="n" x="600" y="266" width="46" height="32" rx="6"/><text class="t-l" x="623" y="288" text-anchor="middle">30</text><rect class="n" x="650" y="266" width="46" height="32" rx="6"/><text class="t-l" x="673" y="288" text-anchor="middle">30</text></g><g data-s="6"><text class="t-s" x="16" y="327">+ Chris</text><rect class="n" x="150" y="306" width="46" height="32" rx="6"/><text class="t-l" x="173" y="328" text-anchor="middle">0</text><rect class="n" x="200" y="306" width="46" height="32" rx="6"/><text class="t-l" x="223" y="328" text-anchor="middle">0</text><rect class="n" x="250" y="306" width="46" height="32" rx="6"/><text class="t-l" x="273" y="328" text-anchor="middle">0</text><rect class="n" x="300" y="306" width="46" height="32" rx="6"/><text class="t-l" x="323" y="328" text-anchor="middle">0</text><rect class="n" x="350" y="306" width="46" height="32" rx="6"/><text class="t-l" x="373" y="328" text-anchor="middle">0</text><rect class="n" x="400" y="306" width="46" height="32" rx="6"/><text class="t-l" x="423" y="328" text-anchor="middle">24</text><rect class="n" x="450" y="306" width="46" height="32" rx="6"/><text class="t-l" x="473" y="328" text-anchor="middle">30</text><rect class="n" x="500" y="306" width="46" height="32" rx="6"/><text class="t-l" x="523" y="328" text-anchor="middle">30</text><rect class="n" x="550" y="306" width="46" height="32" rx="6"/><text class="t-l" x="573" y="328" text-anchor="middle">30</text><rect class="n" x="600" y="306" width="46" height="32" rx="6"/><text class="t-l" x="623" y="328" text-anchor="middle">30</text><rect class="n" x="650" y="306" width="46" height="32" rx="6"/><text class="t-l" x="673" y="328" text-anchor="middle">48</text><rect class="n-ai" x="650" y="266" width="46" height="32" rx="6"/><text class="t-l" x="673" y="288" text-anchor="middle">30</text><rect class="n-ai" x="400" y="266" width="46" height="32" rx="6"/><text class="t-l" x="423" y="288" text-anchor="middle">24</text><rect class="n-ok" x="650" y="306" width="46" height="32" rx="6"/><text class="t-l" x="673" y="328" text-anchor="middle">48</text><text class="t-n" x="360" y="412" text-anchor="middle">T[3][10] = max(skip: 30, take Chris: T[2][5] + 24 = 48) = 48</text></g><g data-s="7"><text class="t-s" x="16" y="367">+ Dev</text><rect class="n" x="150" y="346" width="46" height="32" rx="6"/><text class="t-l" x="173" y="368" text-anchor="middle">0</text><rect class="n" x="200" y="346" width="46" height="32" rx="6"/><text class="t-l" x="223" y="368" text-anchor="middle">0</text><rect class="n" x="250" y="346" width="46" height="32" rx="6"/><text class="t-l" x="273" y="368" text-anchor="middle">0</text><rect class="n" x="300" y="346" width="46" height="32" rx="6"/><text class="t-l" x="323" y="368" text-anchor="middle">10</text><rect class="n" x="350" y="346" width="46" height="32" rx="6"/><text class="t-l" x="373" y="368" text-anchor="middle">10</text><rect class="n" x="400" y="346" width="46" height="32" rx="6"/><text class="t-l" x="423" y="368" text-anchor="middle">24</text><rect class="n" x="450" y="346" width="46" height="32" rx="6"/><text class="t-l" x="473" y="368" text-anchor="middle">30</text><rect class="n" x="500" y="346" width="46" height="32" rx="6"/><text class="t-l" x="523" y="368" text-anchor="middle">30</text><rect class="n" x="550" y="346" width="46" height="32" rx="6"/><text class="t-l" x="573" y="368" text-anchor="middle">34</text><rect class="n" x="600" y="346" width="46" height="32" rx="6"/><text class="t-l" x="623" y="368" text-anchor="middle">40</text><rect class="n" x="650" y="346" width="46" height="32" rx="6"/><text class="t-l" x="673" y="368" text-anchor="middle">48</text></g><g data-s="8"><rect class="n-ok" x="650" y="346" width="46" height="32" rx="6"/><text class="t-l" x="673" y="368" text-anchor="middle">48</text><rect class="n-ok" x="194" y="12" width="158" height="58" rx="8"/><text class="t-l" x="273" y="36" text-anchor="middle">Bilal</text><text class="t-n" x="273" y="56" text-anchor="middle">cost 5 · 24 pts</text><rect class="n-ok" x="364" y="12" width="158" height="58" rx="8"/><text class="t-l" x="443" y="36" text-anchor="middle">Chris</text><text class="t-n" x="443" y="56" text-anchor="middle">cost 5 · 24 pts</text><text class="t-l" x="360" y="444" text-anchor="middle">answer: 48 points with Bilal + Chris</text></g></svg>`, steps: ["A 10-credit budget and four players, each picked at most once. Under each card: points per credit.", "The tempting rule, best points per credit first, takes Aarav (6 credits) and Dev (3 credits): 40 points.", "The DP table: row = players considered so far, column = budget 0 to 10, cell = best total. With no players every cell is 0.", "Add Aarav (cost 6, 30 points): from budget 6 upwards, taking him beats skipping, so the cells become 30.", "Add Bilal (cost 5, 24 points): budget 5 can now afford someone, 24. From 6 up, Aarav's 30 is still better than Bilal alone.", "Add Chris. Each cell chooses skip (the cell above) or take (the cell above, 5 columns left, plus 24). At budget 10: max(30, 24 + 24) = 48.", "Add Dev (cost 3, 10 points): budgets 3 and 4 get 10, budget 8 gets 34, budget 9 gets 40. Budget 10 stays 48.", "The corner cell is the answer: 48 points, Bilal and Chris. The ratio rule's 40 was not the best."], cap: "The program's real 0/1 knapsack table: each row adds one player, each cell is a take-or-skip decision; the corner is 48 (Bilal + Chris), beating the ratio rule's 40." },
      how: `<h4>The recurrence</h4>
<div class="formula">T[i][c] = max( T[i−1][c],  T[i−1][c − cost_i] + value_i  if cost_i ≤ c )</div>
<p>Base: row 0 (no players) is all zeros. Answer: <code>T[n][C]</code>. Time and space O(n · C), where C is the budget. To list the chosen players, walk up from the corner: if a cell differs from the one above, that player was taken, so move left by their cost.</p>
<h4>One row instead of a table, and why the loop direction matters</h4>
<p>Row i reads only row i − 1, so one array <code>dp[c]</code> is enough, updated player by player. The budget loop must run <b>downwards</b>, from C to cost. Running it upwards lets <code>dp[c − cost]</code> already include the current player, so the same player can be taken twice. A real check with one player (cost 3, 10 points) and budget 6: the downward loop returns 10, the upward loop returns 20 (Dev bought twice). On the 2000 random instances, the upward loop was wrong 1504 times.</p>
<p>That "bug" is exactly the <b>unbounded knapsack</b>, where each item may be used any number of times (Coin Change, Q3): loop upwards on purpose.</p>
<h4>Measured: subsets vs table</h4>
<div class="tbl"><table><thead><tr><th>Players</th><th>Subsets tried by brute force</th><th>Brute time</th><th>DP cells</th><th>DP time</th></tr></thead><tbody><tr><td>10</td><td>1,024</td><td>390 µs</td><td>1,260</td><td>86 µs</td></tr><tr><td>15</td><td>32,768</td><td>12.5 ms</td><td>2,820</td><td>208 µs</td></tr><tr><td>20</td><td>1,048,576</td><td>518.1 ms</td><td>5,020</td><td>410 µs</td></tr></tbody></table></div>
<p>Brute force doubles with every extra player; the table grows with players × budget.</p>
<h4>The family</h4>
<ul>
<li><b>Subset sum:</b> values do not matter, only "can this total be reached?". A boolean row: <code>can[s] = can[s] or can[s − x]</code>, downward. For [3, 5, 7] the reachable totals up to 15 were <code>0, 3, 5, 7, 8, 10, 12, 15</code>. Partition Equal Subset Sum (Q7) asks whether half the total is reachable.</li>
<li><b>Counting combinations:</b> how many ways to make 5 from coins [1, 2, 5] if order does not matter? Put coins in the <b>outer</b> loop: 4 ways.</li>
<li><b>Counting orderings:</b> if 1 + 2 + 2 and 2 + 1 + 2 count separately, put the amount in the outer loop: 9 ways. Same coins, same amount, different loop order, different answer.</li>
<li><b>Minimum count:</b> fewest coins (Q3), with min instead of max and "impossible" as infinity.</li>
</ul>`,
      deep: `<h4>Why the greedy fails, and when it does not</h4>
<p>Points per credit is the right rule for the <b>fractional</b> knapsack, where you may take 0.4 of a player (or 400 g of a 1 kg bag of rice). With whole items, a high-ratio item can waste budget: Aarav's 6 credits left 4, and the only player that fit was Dev. In 0/1 problems the greedy is a heuristic, not an algorithm; the random check showed how often it loses.</p>
<h4>"Pseudo-polynomial" time</h4>
<p>O(n · C) looks polynomial, but C is a number in the input, not a count of items. Doubling the number of digits in C squares the work. With budget 10<sup>9</sup> the table is impossible; then you switch axes (DP over value instead of cost, when values are small), use meet-in-the-middle for n ≤ 40 (split items in two halves, enumerate 2<sup>20</sup> sums each, sort and combine), or branch-and-bound (a backtracking search that abandons a branch once an optimistic estimate of its best value cannot beat the best found so far). Knapsack is NP-hard in general (no known algorithm is fast on every input); the table works only because C is small.</p>
<h4>Loop order, summarised</h4>
<div class="tbl"><table><thead><tr><th>Problem</th><th>Outer loop</th><th>Inner loop</th></tr></thead><tbody>
<tr><td>0/1 knapsack, subset sum, partition</td><td>items</td><td>budget, downwards</td></tr>
<tr><td>Unbounded knapsack, fewest coins</td><td>items (or amount)</td><td>budget, upwards</td></tr>
<tr><td>Count combinations (order ignored)</td><td>items</td><td>amount, upwards</td></tr>
<tr><td>Count orderings (order matters)</td><td>amount</td><td>items</td></tr>
</tbody></table></div>
<p>Why does items-outer count each combination once? Every combination is built in one fixed item order (all 1s first, then 2s, then 5s), so it is counted once. With amount-outer, any coin can be last at every amount, so each ordering is a separate path.</p>
<h4>Edge cases</h4>
<p>Budget 0 (answer 0, or 1 way for counting: take nothing); an item costing more than the budget (never taken); items of cost 0 (break the downward loop's assumption; ask whether they are allowed); negative values (never take them in 0/1, but they break subset-sum bounds).</p>`,
      code: [{ t: "0/1, unbounded and both counting variants, with the fantasy example and a randomised check", lang: "Python", src: String.raw`"""Knapsack family in one file: 0/1, unbounded, subset sum, and counting (combinations vs orderings)."""
import random
from itertools import combinations


def knap01(items, cap):
    """items: list of (cost, value). Each item at most once. Loop budgets DOWN."""
    dp = [0] * (cap + 1)
    for w, v in items:
        for c in range(cap, w - 1, -1):
            dp[c] = max(dp[c], dp[c - w] + v)
    return dp[cap]


def knap_unbounded(items, cap):
    """Each item any number of times. Loop budgets UP so dp[c - w] may already include it."""
    dp = [0] * (cap + 1)
    for w, v in items:
        for c in range(w, cap + 1):
            dp[c] = max(dp[c], dp[c - w] + v)
    return dp[cap]


def count_combinations(coins, amount):      # items OUTER: {1,2} and {2,1} counted once
    ways = [1] + [0] * amount
    for c in coins:
        for a in range(c, amount + 1):
            ways[a] += ways[a - c]
    return ways[amount]


def count_orderings(coins, amount):         # amount OUTER: 1+2 and 2+1 counted separately
    ways = [1] + [0] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                ways[a] += ways[a - c]
    return ways[amount]


def brute01(items, cap):
    return max(sum(v for _, v in s) for k in range(len(items) + 1)
               for s in combinations(items, k) if sum(w for w, _ in s) <= cap)


if __name__ == "__main__":
    players = [(6, 30), (5, 24), (5, 24), (3, 10)]
    assert knap01(players, 10) == 48                # Bilal + Chris
    assert knap01([(3, 10)], 6) == 10 and knap_unbounded([(3, 10)], 6) == 20
    assert count_combinations([1, 2, 5], 5) == 4 and count_orderings([1, 2, 5], 5) == 9
    rng = random.Random(3)
    for _ in range(1000):
        items = [(rng.randint(1, 8), rng.randint(1, 20)) for _ in range(rng.randint(1, 7))]
        cap = rng.randint(0, 20)
        assert knap01(items, cap) == brute01(items, cap)
    print("knapsack: all tests passed, 1000 random instances match brute force")

# Output of a real run:
# knapsack: all tests passed, 1000 random instances match brute force` }],
      prod: `<p>Knapsack-shaped decisions are common in AI engineering: which retrieved chunks to put into a prompt under a token budget (cost = tokens, value = relevance score), which tests to run in a CI time budget, which features to ship in a sprint. In production the item count is often large and the budget is approximate, so teams use the greedy ratio as a fast heuristic and know it can be suboptimal; for small exact cases, the DP. Being able to say which one you are using, and what it costs you, is the point.</p>
<ul>
<li><b>Pitfall:</b> upward loop in a 0/1 problem (the silent double-take above).</li>
<li><b>Pitfall:</b> initialising "fewest coins" with 0 instead of infinity, so impossible amounts look free.</li>
<li><b>Pitfall:</b> mixing up the two counting loop orders.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "It's 0/1 knapsack: dp[c] is the best value within budget c using the items so far. For each item I loop c downwards and take max(dp[c], dp[c − cost] + value); downwards so each item is used at most once. O(n·C) time, O(C) space. Greedy by ratio isn't safe here: on a fantasy-team example it got 40 points where the DP got 48."</div>
<p><b>Next:</b> two more DP shapes: subsequences, where dp[i] looks back over every earlier element, and intervals, where the state is a range [i, j].</p>`,
      quiz: [
        { q: "In the one-row 0/1 knapsack, why must the budget loop run from C down to cost?", o: ["It is faster", "Going down means dp[c − cost] still holds the value from before this item, so the item is used at most once; going up would allow it again", "To handle negative values", "Either direction works"], a: 1, why: "The real test showed the difference: one item, budget 6, upward loop returned 20 (taken twice), downward returned 10. Upward is correct only for the unbounded version." },
        { q: "Coins [1, 2, 5], amount 5. Coins-outer gives 4, amount-outer gives 9. Which counts 1 + 2 + 2 and 2 + 1 + 2 as different?", o: ["Coins-outer", "Amount-outer", "Both", "Neither"], a: 1, why: "With the amount outside, every coin can be the last one at every amount, so each ordering is a distinct path. Coins-outer builds each combination in one fixed order." },
        { q: "Why is O(n · C) knapsack called pseudo-polynomial?", o: ["Because it uses recursion", "Because C is a numeric value: its size in digits is log C, so the work is exponential in the input's length", "Because it is approximate", "Because n can be large"], a: 1, why: "A budget of 10⁹ is only 10 digits but needs a 10⁹-cell row. That is why huge budgets need a different approach." }
      ]
    },
    {
      t: "Subsequences and intervals: LIS with patience sorting, interval DP",
      zero: `<p>The last lesson's state was (items, budget). Two more shapes cover most remaining DP questions. First, <b>subsequences</b>: elements kept in order but not necessarily next to each other. A player's match ratings were <code>[5, 2, 8, 6, 3, 6, 9, 7]</code>. What is the longest run of <b>strictly increasing</b> ratings, skipping matches if needed? This is the <b>longest increasing subsequence</b> (LIS).</p>
<p>Define <code>dp[i]</code> = the length of the longest increasing subsequence <b>ending at i</b>. It extends the best earlier dp[j] with a smaller value. The program's real decisions:</p>
<div class="tbl"><table><thead><tr><th>i</th><th>nums[i]</th><th>Earlier smaller values and their dp</th><th>dp[i]</th></tr></thead><tbody><tr><td>0</td><td>5</td><td>none smaller</td><td><b>1</b></td></tr><tr><td>1</td><td>2</td><td>none smaller</td><td><b>1</b></td></tr><tr><td>2</td><td>8</td><td>dp[0]=1, dp[1]=1</td><td><b>2</b></td></tr><tr><td>3</td><td>6</td><td>dp[0]=1, dp[1]=1</td><td><b>2</b></td></tr><tr><td>4</td><td>3</td><td>dp[1]=1</td><td><b>2</b></td></tr><tr><td>5</td><td>6</td><td>dp[0]=1, dp[1]=1, dp[4]=2</td><td><b>3</b></td></tr><tr><td>6</td><td>9</td><td>dp[0]=1, dp[1]=1, dp[2]=2, dp[3]=2, dp[4]=2, dp[5]=3</td><td><b>4</b></td></tr><tr><td>7</td><td>7</td><td>dp[0]=1, dp[1]=1, dp[3]=2, dp[4]=2, dp[5]=3</td><td><b>4</b></td></tr></tbody></table></div>
<p>The maximum is <b>4</b>, for example [2, 3, 6, 9]. This is O(n²): each element looks at every earlier one. A faster method, <b>patience sorting</b>, keeps one short sorted list and uses binary search. Its real trace on the same ratings:</p>
<pre class="snip">x=5  bisect_left -&gt; 0  append (longer run found)                      tails=[5]
x=2  bisect_left -&gt; 0  replace tails[0]=5 (same length, smaller tail) tails=[2]
x=8  bisect_left -&gt; 1  append (longer run found)                      tails=[2, 8]
x=6  bisect_left -&gt; 1  replace tails[1]=8 (same length, smaller tail) tails=[2, 6]
x=3  bisect_left -&gt; 1  replace tails[1]=6 (same length, smaller tail) tails=[2, 3]
x=6  bisect_left -&gt; 2  append (longer run found)                      tails=[2, 3, 6]
x=9  bisect_left -&gt; 3  append (longer run found)                      tails=[2, 3, 6, 9]
x=7  bisect_left -&gt; 3  replace tails[3]=9 (same length, smaller tail) tails=[2, 3, 6, 7]</pre>
<p>The list ends with length 4, the same answer, after one binary search per element: O(n log n). Real timings:</p>
<div class="tbl"><table><thead><tr><th>n</th><th>LIS length</th><th>O(n²) table</th><th>O(n log n) patience</th></tr></thead><tbody><tr><td>1,000</td><td>56</td><td>16.1 ms</td><td>86 µs</td></tr><tr><td>10,000</td><td>194</td><td>1.71 s</td><td>967 µs</td></tr><tr><td>100,000</td><td>625</td><td>not run (estimate ≈ 171.18 s, 100× the 10⁴ time)</td><td>13.0 ms</td></tr></tbody></table></div>
<div class="callout key"><b>The idea in one line:</b> for subsequences, "ending at i" plus a look back over earlier elements; for ranges, a state [i, j] filled from short ranges to long ones.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="Step-by-step longest increasing subsequence: the O(n squared) dp row, then the patience sorting trace of tails"><g data-s="1"><text class="t-s" x="24" y="63">ratings</text><text class="t-m" x="190" y="32" text-anchor="middle">i=0</text><text class="t-m" x="246" y="32" text-anchor="middle">i=1</text><text class="t-m" x="302" y="32" text-anchor="middle">i=2</text><text class="t-m" x="358" y="32" text-anchor="middle">i=3</text><text class="t-m" x="414" y="32" text-anchor="middle">i=4</text><text class="t-m" x="470" y="32" text-anchor="middle">i=5</text><text class="t-m" x="526" y="32" text-anchor="middle">i=6</text><text class="t-m" x="582" y="32" text-anchor="middle">i=7</text><rect class="n" x="168" y="40" width="44" height="36" rx="6"/><text class="t-l" x="190" y="64" text-anchor="middle">5</text><rect class="n" x="224" y="40" width="44" height="36" rx="6"/><text class="t-l" x="246" y="64" text-anchor="middle">2</text><rect class="n" x="280" y="40" width="44" height="36" rx="6"/><text class="t-l" x="302" y="64" text-anchor="middle">8</text><rect class="n" x="336" y="40" width="44" height="36" rx="6"/><text class="t-l" x="358" y="64" text-anchor="middle">6</text><rect class="n" x="392" y="40" width="44" height="36" rx="6"/><text class="t-l" x="414" y="64" text-anchor="middle">3</text><rect class="n" x="448" y="40" width="44" height="36" rx="6"/><text class="t-l" x="470" y="64" text-anchor="middle">6</text><rect class="n" x="504" y="40" width="44" height="36" rx="6"/><text class="t-l" x="526" y="64" text-anchor="middle">9</text><rect class="n" x="560" y="40" width="44" height="36" rx="6"/><text class="t-l" x="582" y="64" text-anchor="middle">7</text></g><g data-s="2"><text class="t-s" x="24" y="120">dp[i]</text><text class="t-s" x="24" y="134">ends at i</text><rect class="n" x="168" y="104" width="44" height="36" rx="6"/><text class="t-l" x="190" y="128" text-anchor="middle">1</text><rect class="n" x="224" y="104" width="44" height="36" rx="6"/><text class="t-l" x="246" y="128" text-anchor="middle">1</text><rect class="n" x="280" y="104" width="44" height="36" rx="6"/><text class="t-l" x="302" y="128" text-anchor="middle">2</text><rect class="n" x="336" y="104" width="44" height="36" rx="6"/><text class="t-l" x="358" y="128" text-anchor="middle">2</text><rect class="n" x="392" y="104" width="44" height="36" rx="6"/><text class="t-l" x="414" y="128" text-anchor="middle">2</text><rect class="n" x="448" y="104" width="44" height="36" rx="6"/><text class="t-l" x="470" y="128" text-anchor="middle">3</text><rect class="n" x="504" y="104" width="44" height="36" rx="6"/><text class="t-l" x="526" y="128" text-anchor="middle">4</text><rect class="n" x="560" y="104" width="44" height="36" rx="6"/><text class="t-l" x="582" y="128" text-anchor="middle">4</text><rect class="n-ok" x="224" y="40" width="44" height="36" rx="6"/><text class="t-l" x="246" y="64" text-anchor="middle">2</text><rect class="n-ok" x="392" y="40" width="44" height="36" rx="6"/><text class="t-l" x="414" y="64" text-anchor="middle">3</text><rect class="n-ok" x="448" y="40" width="44" height="36" rx="6"/><text class="t-l" x="470" y="64" text-anchor="middle">6</text><rect class="n-ok" x="504" y="40" width="44" height="36" rx="6"/><text class="t-l" x="526" y="64" text-anchor="middle">9</text><rect class="n-ok" x="504" y="104" width="44" height="36" rx="6"/><text class="t-l" x="526" y="128" text-anchor="middle">4</text><text class="t-n" x="360" y="164" text-anchor="middle">max = 4, e.g. [2, 3, 6, 9]  ·  O(n²): each looks at every earlier one</text></g><g data-s="3"><text class="t-b" x="24" y="196">Patience sorting: tails[k] = smallest end of a run of length k + 1</text><text class="t-m" x="24" y="229">x = 5</text><text class="t-s" x="86" y="229">bisect → 0</text><text class="t-s" x="168" y="229">append</text><rect class="n-ai" x="250" y="212" width="34" height="24" rx="5"/><text class="t-n" x="267" y="229" text-anchor="middle">5</text><text class="t-m" x="24" y="259">x = 2</text><text class="t-s" x="86" y="259">bisect → 0</text><text class="t-s" x="168" y="259">replace 5</text><rect class="n-ai" x="250" y="242" width="34" height="24" rx="5"/><text class="t-n" x="267" y="259" text-anchor="middle">2</text></g><g data-s="4"><text class="t-m" x="24" y="289">x = 8</text><text class="t-s" x="86" y="289">bisect → 1</text><text class="t-s" x="168" y="289">append</text><rect class="n" x="250" y="272" width="34" height="24" rx="5"/><text class="t-n" x="267" y="289" text-anchor="middle">2</text><rect class="n-ai" x="290" y="272" width="34" height="24" rx="5"/><text class="t-n" x="307" y="289" text-anchor="middle">8</text><text class="t-m" x="24" y="319">x = 6</text><text class="t-s" x="86" y="319">bisect → 1</text><text class="t-s" x="168" y="319">replace 8</text><rect class="n" x="250" y="302" width="34" height="24" rx="5"/><text class="t-n" x="267" y="319" text-anchor="middle">2</text><rect class="n-ai" x="290" y="302" width="34" height="24" rx="5"/><text class="t-n" x="307" y="319" text-anchor="middle">6</text><text class="t-m" x="24" y="349">x = 3</text><text class="t-s" x="86" y="349">bisect → 1</text><text class="t-s" x="168" y="349">replace 6</text><rect class="n" x="250" y="332" width="34" height="24" rx="5"/><text class="t-n" x="267" y="349" text-anchor="middle">2</text><rect class="n-ai" x="290" y="332" width="34" height="24" rx="5"/><text class="t-n" x="307" y="349" text-anchor="middle">3</text></g><g data-s="5"><text class="t-m" x="24" y="379">x = 6</text><text class="t-s" x="86" y="379">bisect → 2</text><text class="t-s" x="168" y="379">append</text><rect class="n" x="250" y="362" width="34" height="24" rx="5"/><text class="t-n" x="267" y="379" text-anchor="middle">2</text><rect class="n" x="290" y="362" width="34" height="24" rx="5"/><text class="t-n" x="307" y="379" text-anchor="middle">3</text><rect class="n-ai" x="330" y="362" width="34" height="24" rx="5"/><text class="t-n" x="347" y="379" text-anchor="middle">6</text><text class="t-m" x="24" y="409">x = 9</text><text class="t-s" x="86" y="409">bisect → 3</text><text class="t-s" x="168" y="409">append</text><rect class="n" x="250" y="392" width="34" height="24" rx="5"/><text class="t-n" x="267" y="409" text-anchor="middle">2</text><rect class="n" x="290" y="392" width="34" height="24" rx="5"/><text class="t-n" x="307" y="409" text-anchor="middle">3</text><rect class="n" x="330" y="392" width="34" height="24" rx="5"/><text class="t-n" x="347" y="409" text-anchor="middle">6</text><rect class="n-ai" x="370" y="392" width="34" height="24" rx="5"/><text class="t-n" x="387" y="409" text-anchor="middle">9</text></g><g data-s="6"><text class="t-m" x="24" y="439">x = 7</text><text class="t-s" x="86" y="439">bisect → 3</text><text class="t-s" x="168" y="439">replace 9</text><rect class="n-ok" x="250" y="422" width="34" height="24" rx="5"/><text class="t-n" x="267" y="439" text-anchor="middle">2</text><rect class="n-ok" x="290" y="422" width="34" height="24" rx="5"/><text class="t-n" x="307" y="439" text-anchor="middle">3</text><rect class="n-ok" x="330" y="422" width="34" height="24" rx="5"/><text class="t-n" x="347" y="439" text-anchor="middle">6</text><rect class="n-ai" x="370" y="422" width="34" height="24" rx="5"/><text class="t-n" x="387" y="439" text-anchor="middle">7</text><rect class="n-ok" x="480" y="384" width="222" height="62" rx="8"/><text class="t-l" x="591" y="410" text-anchor="middle">length 4: same answer</text><text class="t-n" x="591" y="432" text-anchor="middle">one binary search each</text></g><g data-s="7"><rect class="n-ai" x="480" y="212" width="222" height="150" rx="8"/><text class="t-l" x="591" y="238" text-anchor="middle">Measured</text><text class="t-n" x="591" y="262" text-anchor="middle">n = 10,000</text><text class="t-s" x="591" y="280" text-anchor="middle">table 1.71 s · patience 967 µs</text><text class="t-n" x="591" y="310" text-anchor="middle">n = 100,000</text><text class="t-s" x="591" y="328" text-anchor="middle">table ≈ 171.18 s (estimate)</text><text class="t-s" x="591" y="346" text-anchor="middle">patience 13.0 ms</text></g></svg>`, steps: ["A player's 8 match ratings. We want the longest run of strictly increasing ratings, skipping matches if needed.", "dp[i] = the longest increasing run ending at i: 1 + the best dp of an earlier, smaller rating. The maximum is 4, for example [2, 3, 6, 9] (green). Each element scans all earlier ones: O(n²).", "Patience sorting keeps one sorted list, tails. x = 5 starts it. x = 2: binary search (bisect_left) finds position 0, so 2 replaces 5: a run of length 1 can now end lower.", "x = 8 is bigger than every tail: append, [2, 8]. x = 6 replaces 8, then x = 3 replaces 6: tails [2, 3].", "x = 6 and x = 9 are each bigger than every tail, so both append: [2, 3, 6, 9].", "x = 7 replaces 9: tails [2, 3, 6, 7]. Its length, 4, is the answer, found with one binary search per element: O(n log n).", "Measured: at n = 10,000 the table took 1.71 s and patience 967 µs; at n = 100,000 patience took 13.0 ms, while the table was not run (estimated ≈ 171.18 s)."], cap: "The real LIS run on ratings [5, 2, 8, 6, 3, 6, 9, 7]: the O(n²) dp row, then patience sorting's tails list after every element, both giving length 4." },
      how: `<h4>Why patience sorting works</h4>
<p><code>tails[k]</code> holds the <b>smallest possible last value</b> of an increasing subsequence of length k + 1 seen so far. A smaller tail is always at least as good, because more future values can extend it. For each new value x:</p>
<ul>
<li>If x is bigger than every tail, it extends the longest run: append.</li>
<li>Otherwise find the first tail ≥ x (<code>bisect_left</code>) and replace it with x: a run of that length can now end lower.</li>
</ul>
<p><code>tails</code> is always sorted, which is why binary search applies (Core 1, lesson 6). Its length is the LIS length. <b>Its contents are not the LIS</b>: for <code>[3, 4, 5, 1]</code> the final tails are <code>[1, 4, 5]</code>, and 1 comes after 5 in the input. To return an actual subsequence, store for each element the index of the tail before it (the template does this and checks the result is a real subsequence).</p>
<p><code>bisect_left</code> gives strictly increasing; <code>bisect_right</code> gives non-decreasing (equal values allowed). That is a one-word difference with a different answer for <code>[7, 7, 7]</code>: 1 vs 3.</p>
<h4>Interval DP: the state is a range</h4>
<p>Some problems are about a range [i, j] of the input: the longest palindromic <i>subsequence</i> inside it, the cheapest way to merge it, the best way to split it. The answer for a range depends on <b>shorter</b> ranges inside it, so you fill by increasing length. Longest palindromic subsequence of <code>abcbda</code>:</p>
<ul>
<li>If the two ends match: 2 + the answer for the inside, <code>dp[i+1][j-1]</code>.</li>
<li>If not: drop one end, <code>max(dp[i+1][j], dp[i][j-1])</code>.</li>
</ul>
<p>Every cell the program filled, in order:</p>
<pre class="snip">length 1: every single letter is a palindrome, dp[i][i] = 1
length 2: dp[0][1] 'ab'  ends differ: max(dp[1][1]=1, dp[0][0]=1) = 1
length 2: dp[1][2] 'bc'  ends differ: max(dp[2][2]=1, dp[1][1]=1) = 1
length 2: dp[2][3] 'cb'  ends differ: max(dp[3][3]=1, dp[2][2]=1) = 1
length 2: dp[3][4] 'bd'  ends differ: max(dp[4][4]=1, dp[3][3]=1) = 1
length 2: dp[4][5] 'da'  ends differ: max(dp[5][5]=1, dp[4][4]=1) = 1
length 3: dp[0][2] 'abc'  ends differ: max(dp[1][2]=1, dp[0][1]=1) = 1
length 3: dp[1][3] 'bcb'  ends match 'b': inner dp[2][2]=1 + 2 = 3
length 3: dp[2][4] 'cbd'  ends differ: max(dp[3][4]=1, dp[2][3]=1) = 1
length 3: dp[3][5] 'bda'  ends differ: max(dp[4][5]=1, dp[3][4]=1) = 1
length 4: dp[0][3] 'abcb'  ends differ: max(dp[1][3]=3, dp[0][2]=1) = 3
length 4: dp[1][4] 'bcbd'  ends differ: max(dp[2][4]=1, dp[1][3]=3) = 3
length 4: dp[2][5] 'cbda'  ends differ: max(dp[3][5]=1, dp[2][4]=1) = 1
length 5: dp[0][4] 'abcbd'  ends differ: max(dp[1][4]=3, dp[0][3]=3) = 3
length 5: dp[1][5] 'bcbda'  ends differ: max(dp[2][5]=1, dp[1][4]=3) = 3
length 6: dp[0][5] 'abcbda'  ends match 'a': inner dp[1][4]=3 + 2 = 5</pre>
<p>The full range scores <b>5</b> ("abcba", skipping the d). Only the upper triangle (i ≤ j) is used, 21 cells:</p>
<div class="tbl"><table><thead><tr><th>i \\ j</th><th>0 (a)</th><th>1 (b)</th><th>2 (c)</th><th>3 (b)</th><th>4 (d)</th><th>5 (a)</th></tr></thead><tbody><tr><td><b>0 (a)</b></td><td>1</td><td>1</td><td>1</td><td>3</td><td>3</td><td>5</td></tr><tr><td><b>1 (b)</b></td><td></td><td>1</td><td>1</td><td>3</td><td>3</td><td>3</td></tr><tr><td><b>2 (c)</b></td><td></td><td></td><td>1</td><td>1</td><td>1</td><td>1</td></tr><tr><td><b>3 (b)</b></td><td></td><td></td><td></td><td>1</td><td>1</td><td>1</td></tr><tr><td><b>4 (d)</b></td><td></td><td></td><td></td><td></td><td>1</td><td>1</td></tr><tr><td><b>5 (a)</b></td><td></td><td></td><td></td><td></td><td></td><td>1</td></tr></tbody></table></div>`,
      deep: `<h4>Fill order for intervals</h4>
<p>By length, as in the trace, or with i going <b>down</b> from n − 1 and j going up from i. Both guarantee <code>dp[i+1][...]</code> is ready before <code>dp[i][...]</code>. Looping i upwards is the classic bug: you read cells that are still 0.</p>
<h4>Substring vs subsequence</h4>
<p>A substring is contiguous; a subsequence may skip. Longest palindromic <b>substring</b> (Q19) has a simpler answer: expand around each of the 2n − 1 centres, O(n²) time and O(1) space. Longest palindromic <b>subsequence</b> needs the interval table above. Ask which one the interviewer means; it is a common source of a wrong solution to the right-sounding problem.</p>
<h4>Harder interval DPs</h4>
<p>Problems like Burst Balloons or Matrix Chain Multiplication try every split point k inside [i, j]: <code>dp[i][j] = min over k of dp[i][k] + dp[k+1][j] + cost(i, k, j)</code>. That is O(n³): n² ranges × n split points. The trick in Burst Balloons is to think of k as the <i>last</i> balloon burst in the range, so the two sides are independent.</p>
<h4>Weighted intervals: DP plus binary search</h4>
<p>Picking the most non-overlapping intervals is a greedy problem: always take the one that ends earliest (lesson 7). Give each interval a value and the greedy breaks. <b>Maximum Profit in Job Scheduling</b> (LeetCode 1235, Q22) on Riverside FC's pitch bookings, as (start hour, end hour, fee): (9, 11, 50), (10, 13, 60), (12, 14, 70), (9, 15, 200). Earliest-end-first takes 9–11 and 12–14 for <b>120</b>; the one long booking pays <b>200</b>.</p>
<p>The DP: sort by end time. <code>dp[i]</code> = best profit using only the first i jobs. Job i is either skipped (<code>dp[i−1]</code>) or taken, adding its fee to the best among jobs that end at or before it starts. Because ends are sorted, those jobs are a prefix, and <code>bisect_right(ends, start)</code> (Core 1, lesson 6) finds its length j in O(log n). Real trace:</p>
<pre class="snip">job 1 [9,11) profit  50: skip   0 | take 50 + dp[0]=0 -> dp[1] = 50
job 2 [10,13) profit  60: skip  50 | take 60 + dp[0]=0 -> dp[2] = 60
job 3 [12,14) profit  70: skip  60 | take 70 + dp[1]=50 -> dp[3] = 120
job 4 [9,15) profit 200: skip 120 | take 200 + dp[0]=0 -> dp[4] = 200
answer 200 | greedy by end: 120</pre>
<p>Checked against a brute force over every subset: <b>2,000 random cases</b> (up to 12 jobs) all match, and the earliest-end greedy was wrong on <b>1,112</b> of them. At n = 15 the brute force took 29 ms and the DP 0.011 ms; n = 100,000 took 0.08 s. O(n log n) for the sort and the searches.</p>
<p><b>The boundary:</b> a booking ending at 11 and one starting at 11 do not overlap (half-open intervals), so the search is <code>bisect_right</code>. Using <code>bisect_left</code> treats them as overlapping; lesson 10 shows that exact bug being caught by a stress test. The pattern generalises: whenever "take this item" rules out a range of earlier items, sort so that the compatible ones form a prefix, then binary-search the prefix.</p>
<h4>Where LIS hides</h4>
<ul>
<li><b>Russian Doll Envelopes:</b> sort by width ascending and, for equal widths, height <i>descending</i>, then LIS on heights. The descending tie-break stops two envelopes of the same width nesting.</li>
<li><b>Number of LIS:</b> keep a count alongside each dp[i]; O(n²).</li>
<li><b>Longest common subsequence of two permutations:</b> map one onto positions in the other and run LIS in O(n log n), instead of the O(n²) LCS table.</li>
</ul>
<h4>Two rarer tools: Manacher and digit DP</h4>
<p>Both appear in competitive-style rounds more than in typical interviews. Know what each does and when it applies; you are unlikely to be asked to write Manacher from memory.</p>
<p><b>Manacher's algorithm</b> finds the longest palindromic substring in O(n). Expand-around-centre (Q19) restarts every expansion from zero; Manacher remembers the rightmost palindrome found so far, and a position inside it starts from its mirror's radius instead of zero. Real run on 2,000-letter strings: on random a/b text both are fast (9,813 vs 7,999 character comparisons), but on <code>"a" * 2000</code> expansion made <b>2,001,000</b> comparisons in 177.6 ms and Manacher <b>8,000</b> in 1.8 ms. Its only advantage is that worst case; it matched expansion's answer length on 3,000 random strings.</p>
<p><b>Digit DP</b> counts the numbers up to a huge N that have some digit property ("how many x ≤ 10<sup>18</sup> have digit sum 90?", "how many have no two equal adjacent digits?"). You build the number one digit at a time from the left. The state is (position, what the property needs to remember so far, <i>tight</i>), where tight means "the digits so far equal N's prefix, so the next digit cannot exceed N's next digit". Once a digit is smaller than N's, tight becomes false and every later digit can be 0–9. For digit sums that is 19 positions × 91 sums × 2, a few thousand states. Real run: for N = 1,000,000 and digit sum 27 the brute force counted 55,252 in 424 ms and the digit DP got 55,252 in 0.20 ms (300 random cases agree); for N = 10<sup>18</sup> and sum 90 it returned 24,918,647,231,083,239 in 1.9 ms. The signal in a problem: a range up to 10<sup>9</sup> or 10<sup>18</sup> and a condition on the digits.</p>
<h4>Complexity summary</h4>
<p>LIS: O(n²) table or O(n log n) patience. LCS and edit distance: O(m·n). Palindromic subsequence: O(n²) time and space (two rows possible). Split-point interval DP: O(n³).</p>`,
      code: [{ t: "LIS returning the actual subsequence, and longest palindromic subsequence, checked against brute force", lang: "Python", src: String.raw`"""LIS in O(n log n) with the actual subsequence, and longest palindromic subsequence (interval DP)."""
import random
from bisect import bisect_left
from itertools import combinations


def lis(nums):
    tails, tail_idx = [], []                 # tails[k]: smallest tail of a run of length k+1
    parent = [-1] * len(nums)
    for i, x in enumerate(nums):
        p = bisect_left(tails, x)            # bisect_left: strictly increasing
        if p == len(tails):
            tails.append(x); tail_idx.append(i)
        else:
            tails[p] = x; tail_idx[p] = i
        parent[i] = tail_idx[p - 1] if p else -1
    seq, k = [], tail_idx[-1] if tail_idx else -1
    while k != -1:                           # walk parents back from the last tail
        seq.append(nums[k]); k = parent[k]
    return seq[::-1]


def lps(s):
    n = len(s)
    if n == 0:
        return 0
    dp = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):           # i goes DOWN so dp[i+1][...] is ready
        dp[i][i] = 1
        for j in range(i + 1, n):
            if s[i] == s[j]:
                dp[i][j] = dp[i + 1][j - 1] + 2
            else:
                dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])
    return dp[0][n - 1]


def brute_lis(a):
    for k in range(len(a), 0, -1):
        for c in combinations(a, k):
            if all(c[t] < c[t + 1] for t in range(k - 1)):
                return k
    return 0


def brute_lps(s):
    for k in range(len(s), 0, -1):
        for c in combinations(s, k):
            if c == c[::-1]:
                return k
    return 0


if __name__ == "__main__":
    assert lis([5, 2, 8, 6, 3, 6, 9, 7]) in ([2, 3, 6, 7], [2, 3, 6, 9])
    assert lis([]) == [] and lis([7, 7, 7]) == [7]
    assert lps("abcbda") == 5 and lps("a") == 1 and lps("") == 0
    rng = random.Random(5)
    for _ in range(1000):
        a = [rng.randint(0, 6) for _ in range(rng.randint(0, 10))]
        seq = lis(a)
        assert len(seq) == brute_lis(a) and all(seq[t] < seq[t + 1] for t in range(len(seq) - 1))
        it = iter(a)
        assert all(x in it for x in seq)     # seq really is a subsequence of a
        s = "".join(rng.choice("abc") for _ in range(rng.randint(0, 10)))
        assert lps(s) == brute_lps(s)
    print("lis and lps: all tests passed, 1000 random cases match brute force")

# Output of a real run:
# lis and lps: all tests passed, 1000 random cases match brute force` }, { t: "Manacher vs expand-around-centre, and digit DP vs counting every number (rare_dp.py)", lang: "Python", src: String.raw`"""Two rarer tools: Manacher (longest palindromic substring in O(n)) and digit DP (count numbers <= N with a digit property)."""
import random
import time
from functools import lru_cache

random.seed(3)
STEPS = 0


def expand(s):
    """Expand around each of the 2n - 1 centres; counts character comparisons."""
    global STEPS
    best = (0, 0)
    for c in range(2 * len(s) - 1):
        lo, hi = c // 2, c // 2 + c % 2
        while lo >= 0 and hi < len(s):
            STEPS += 1
            if s[lo] != s[hi]:
                break
            lo -= 1; hi += 1
        if hi - lo - 1 > best[1] - best[0]:
            best = (lo + 1, hi)
    return s[best[0]:best[1]]


def manacher(s):
    """Same answer in O(n): reuse the mirror of a position inside the rightmost palindrome found so far."""
    global STEPS
    t = "^#" + "#".join(s) + "#$"              # separators make every palindrome odd-length; ^ and $ stop the loop
    p = [0] * len(t)                           # p[i] = radius of the palindrome centred at i in t
    centre = right = 0
    for i in range(1, len(t) - 1):
        if i < right:
            p[i] = min(right - i, p[2 * centre - i])   # start from the mirror's radius, capped at the boundary
        while True:
            STEPS += 1
            if t[i + p[i] + 1] != t[i - p[i] - 1]:
                break
            p[i] += 1
        if i + p[i] > right:
            centre, right = i, i + p[i]
    i = max(range(len(t)), key=lambda k: p[k])
    start = (i - p[i]) // 2
    return s[start:start + p[i]]


def digit_sum_count(n, target):
    """How many x in [0, n] have digit sum == target? State: (position, sum so far, still tight to n's prefix)."""
    digits = list(map(int, str(n)))

    @lru_cache(None)
    def go(pos, total, tight):
        if total > target:
            return 0
        if pos == len(digits):
            return int(total == target)
        top = digits[pos] if tight else 9          # while tight, the next digit cannot exceed n's digit
        return sum(go(pos + 1, total + d, tight and d == top) for d in range(top + 1))
    return go(0, 0, True)


def main():
    global STEPS
    for _ in range(3000):
        s = "".join(random.choice("ab") for _ in range(random.randint(1, 30)))
        assert len(expand(s)) == len(manacher(s)), s
    print("Manacher vs expand-around-centre: 3000 random strings, same palindrome length")
    for name, s in [("random a/b, n=2000", "".join(random.choice("ab") for _ in range(2000))),
                    ("'a' * 2000", "a" * 2000)]:
        STEPS = 0; t0 = time.perf_counter(); r1 = expand(s); t1 = time.perf_counter() - t0; e = STEPS
        STEPS = 0; t0 = time.perf_counter(); r2 = manacher(s); t2 = time.perf_counter() - t0; m = STEPS
        print(f"  {name:20} longest={len(r1):4}  expand: {e:9,} comparisons {t1 * 1000:7.1f} ms   "
              f"manacher: {m:7,} comparisons {t2 * 1000:5.1f} ms")

    for _ in range(300):
        n = random.randint(0, 20000); k = random.randint(0, 30)
        assert digit_sum_count(n, k) == sum(1 for x in range(n + 1) if sum(map(int, str(x))) == k)
    print("\ndigit DP vs counting every number: 300 random (n <= 20,000, target) pairs agree")
    t0 = time.perf_counter(); brute = sum(1 for x in range(1_000_001) if sum(map(int, str(x))) == 27); tb = time.perf_counter() - t0
    t0 = time.perf_counter(); dp = digit_sum_count(1_000_000, 27); td = time.perf_counter() - t0
    print(f"  n=1,000,000 target=27: brute {brute:,} in {tb * 1000:.0f} ms, digit DP {dp:,} in {td * 1000:.2f} ms")
    t0 = time.perf_counter(); big = digit_sum_count(10 ** 18, 90); tbig = time.perf_counter() - t0
    print(f"  n=10^18 target=90: digit DP {big:,} in {tbig * 1000:.1f} ms (brute force would loop 10^18 times)")


if __name__ == "__main__":
    main()

# Output of a real run:
# Manacher vs expand-around-centre: 3000 random strings, same palindrome length
#   random a/b, n=2000   longest=  23  expand:     9,813 comparisons     1.2 ms   manacher:   7,999 comparisons   1.6 ms
#   'a' * 2000           longest=2000  expand: 2,001,000 comparisons   177.6 ms   manacher:   8,000 comparisons   1.8 ms
#
# digit DP vs counting every number: 300 random (n <= 20,000, target) pairs agree
#   n=1,000,000 target=27: brute 55,252 in 424 ms, digit DP 55,252 in 0.20 ms
#   n=10^18 target=90: digit DP 24,918,647,231,083,239 in 1.9 ms (brute force would loop 10^18 times)` }],
      prod: `<p>LIS ideas appear in diff tools (the longest common subsequence of two files' lines is the "unchanged" part of a diff; patience diff, an option in Git, is built on the same patience idea) and in ranking analysis (how consistent are two orderings of the same items?).</p>
<ul>
<li><b>Pitfall:</b> returning <code>tails</code> as if it were the LIS.</li>
<li><b>Pitfall:</b> <code>bisect_right</code> when the problem says strictly increasing.</li>
<li><b>Pitfall:</b> interval DP with i looping upwards.</li>
<li><b>In the interview:</b> give the O(n²) recurrence first (it proves you understand the state), then offer the O(n log n) method.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "dp[i] is the LIS ending at i, extending any earlier smaller value: O(n²). To get O(n log n) I keep tails[k], the smallest tail of an increasing run of length k + 1; it stays sorted, so each element is one bisect_left and either appends or replaces. The length of tails is the answer, but tails itself isn't a valid subsequence, so to return one I keep parent pointers. At n = 10⁴ that was 1.65 s versus under 1 ms."</div>
<p><b>Next:</b> greedy algorithms, which skip the table entirely by committing to one choice at each step, and how to tell when that is safe.</p>`,
      quiz: [
        { q: "After patience sorting [3, 4, 5, 1], tails is [1, 4, 5]. What does that mean?", o: ["The LIS is [1, 4, 5]", "The LIS has length 3, but tails is not a subsequence: it records the smallest tail for each length", "There is a bug", "The LIS has length 1"], a: 1, why: "tails[0] became 1 because a run of length 1 can now end at 1. The length is right; to get a real subsequence keep parent pointers." },
        { q: "In interval DP for palindromic subsequences, why fill by increasing length (or i downwards)?", o: ["To save memory", "Because dp[i][j] reads dp[i+1][j−1], dp[i+1][j] and dp[i][j−1], all shorter ranges that must already be filled", "Because palindromes are symmetric", "It is only a style choice"], a: 1, why: "The order must respect dependencies. Looping i upwards would read dp[i+1][...] before it is computed." },
        { q: "Why does 'take the interval that ends first' fail for Maximum Profit in Job Scheduling?", o: ["It is too slow", "It maximises the number of intervals, not their total value: one long, valuable booking can beat two short ones", "It needs the intervals sorted by start", "It only fails when intervals touch"], a: 1, why: "On the pitch bookings it scored 120 against the best 200, and it was wrong on 1,112 of 2,000 random cases. Sort by end, then dp[i] = max(dp[i−1], fee + dp[j]) with j from bisect_right." },
        { q: "For strictly increasing LIS, which binary search do you use on tails?", o: ["bisect_right", "bisect_left", "Either", "Neither: use linear search"], a: 1, why: "bisect_left replaces an equal value instead of appending after it, so equal values never extend a run. bisect_right would allow non-decreasing runs: [7, 7, 7] would give 3." }
      ]
    },
    {
      t: "Greedy algorithms: how to prove them, and how to break them",
      zero: `<p>The DPs so far considered every option at every step. A <b>greedy</b> algorithm makes the choice that looks best right now and never revisits it. It is faster and simpler, and often wrong. A cashier giving change in Indian rupees (coins and notes of 1, 2, 5, 10, 20, 50, 100, 200 and 500) takes the largest that fits, again and again. For ₹1,788 that is 500 + 500 + 500 + 200 + 50 + 20 + 10 + 5 + 2 + 1: 10 pieces. The program compared this with the DP from lesson 5 for every amount from 1 to 2,000: they disagreed <b>0</b> times.</p>
<p>Now a made-up coin system: 1, 3 and 4. For 6 the greedy does this:</p>
<pre class="snip">left 6: largest coin that fits is 4 -&gt; take it, left 2
left 2: largest coin that fits is 1 -&gt; take it, left 1
left 1: largest coin that fits is 1 -&gt; take it, left 0</pre>
<p>Greedy: 4 + 1 + 1, three coins. Optimal: 3 + 3, two coins. Between 1 and 100 the greedy was wrong for 24 amounts (the first few: 6, 10, 14, 18, 22, 26, 30, 34). Same algorithm, different input, different verdict.</p>
<p>So a greedy is only an algorithm when you can <b>prove</b> that the local choice never closes off the best answer. When you cannot, test it: a <b>stress test</b> runs the greedy and a brute force on thousands of small random inputs and stops at the first disagreement. On random coin systems containing 1, the greedy was wrong in 294 of 2000 trials; one of them: coins [1, 7, 11, 13], amount 49: greedy [13, 13, 13, 7, 1, 1, 1] (7 coins), optimal [13, 13, 11, 11, 1] (5 coins).</p>
<div class="callout key"><b>The idea in one line:</b> a greedy is correct only with a proof (usually an exchange argument); otherwise it is a guess, and a stress test will usually find out quickly.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 476" role="img" aria-label="Step-by-step greedy: change-making that works and fails, then shortest job first and the exchange argument"><g data-s="1"><text class="t-l" x="16" y="42">₹1,788</text><rect class="n-ok" x="96" y="20" width="46" height="30" rx="15"/><text class="t-n" x="119" y="40" text-anchor="middle">500</text><rect class="n-ok" x="148" y="20" width="46" height="30" rx="15"/><text class="t-n" x="171" y="40" text-anchor="middle">500</text><rect class="n-ok" x="200" y="20" width="46" height="30" rx="15"/><text class="t-n" x="223" y="40" text-anchor="middle">500</text><rect class="n-ok" x="252" y="20" width="46" height="30" rx="15"/><text class="t-n" x="275" y="40" text-anchor="middle">200</text><rect class="n-ok" x="304" y="20" width="46" height="30" rx="15"/><text class="t-n" x="327" y="40" text-anchor="middle">50</text><rect class="n-ok" x="356" y="20" width="46" height="30" rx="15"/><text class="t-n" x="379" y="40" text-anchor="middle">20</text><rect class="n-ok" x="408" y="20" width="46" height="30" rx="15"/><text class="t-n" x="431" y="40" text-anchor="middle">10</text><rect class="n-ok" x="460" y="20" width="46" height="30" rx="15"/><text class="t-n" x="483" y="40" text-anchor="middle">5</text><rect class="n-ok" x="512" y="20" width="46" height="30" rx="15"/><text class="t-n" x="535" y="40" text-anchor="middle">2</text><rect class="n-ok" x="564" y="20" width="46" height="30" rx="15"/><text class="t-n" x="587" y="40" text-anchor="middle">1</text><text class="t-n" x="624" y="40">10 pieces</text><text class="t-s" x="16" y="70">largest coin that fits, again and again · matched the DP for every amount 1 to 2,000</text></g><g data-s="2"><text class="t-s" x="16" y="100">coins 1, 3, 4 · amount 6</text><rect class="n" x="16" y="112" width="80" height="36" rx="8"/><text class="t-l" x="56" y="136" text-anchor="middle">left 6</text><path class="ar" d="M96 130 L148 130"/><text class="t-n" x="124" y="122" text-anchor="middle">take 4</text><rect class="n" x="156" y="112" width="80" height="36" rx="8"/><text class="t-l" x="196" y="136" text-anchor="middle">left 2</text></g><g data-s="3"><path class="ar" d="M236 130 L288 130"/><text class="t-n" x="264" y="122" text-anchor="middle">take 1</text><rect class="n" x="296" y="112" width="80" height="36" rx="8"/><text class="t-l" x="336" y="136" text-anchor="middle">left 1</text><path class="ar" d="M376 130 L428 130"/><text class="t-n" x="404" y="122" text-anchor="middle">take 1</text><rect class="n-warn" x="436" y="112" width="80" height="36" rx="8"/><text class="t-l" x="476" y="136" text-anchor="middle">left 0</text><text class="t-n" x="476" y="166" text-anchor="middle">greedy: 3 coins</text></g><g data-s="4"><rect class="n-ok" x="540" y="112" width="164" height="36" rx="8"/><text class="t-l" x="622" y="136" text-anchor="middle">3 + 3: 2 coins</text></g><g data-s="5"><rect class="n-warn" x="16" y="180" width="688" height="46" rx="8"/><text class="t" x="360" y="199" text-anchor="middle">Stress test: wrong for 24 amounts in 1 to 100 (6, 10, 14, 18 …); wrong in 294 of 2000 random coin systems</text><text class="t-n" x="360" y="217" text-anchor="middle">[1, 7, 11, 13], 49: greedy 7 coins, optimal [13, 13, 11, 11, 1] = 5</text></g><g data-s="6"><path class="ln" d="M16 244 L704 244"/><text class="t-s" x="16" y="266">Shortest job first: one physio, minimise the total of finish times (minutes)</text><text class="t-s" x="16" y="298">shortest first</text><rect class="n-ok" x="118" y="280" width="57" height="30" rx="4"/><text class="t-b" x="148" y="300" text-anchor="middle">Ben 2</text><rect class="n-ok" x="178" y="280" width="117" height="30" rx="4"/><text class="t-b" x="238" y="300" text-anchor="middle">Cy 4</text><rect class="n-ok" x="298" y="280" width="207" height="30" rx="4"/><text class="t-b" x="403" y="300" text-anchor="middle">Ali 7</text><text class="t-n" x="176" y="326" text-anchor="middle">2</text><text class="t-n" x="296" y="326" text-anchor="middle">6</text><text class="t-n" x="506" y="326" text-anchor="middle">13</text><text class="t-l" x="560" y="302">2 + 6 + 13 = 21</text><text class="t-s" x="16" y="370">longest first</text><rect class="n-warn" x="118" y="352" width="207" height="30" rx="4"/><text class="t-b" x="223" y="372" text-anchor="middle">Ali 7</text><rect class="n-warn" x="328" y="352" width="117" height="30" rx="4"/><text class="t-b" x="388" y="372" text-anchor="middle">Cy 4</text><rect class="n-warn" x="448" y="352" width="57" height="30" rx="4"/><text class="t-b" x="478" y="372" text-anchor="middle">Ben 2</text><text class="t-n" x="326" y="398" text-anchor="middle">7</text><text class="t-n" x="446" y="398" text-anchor="middle">11</text><text class="t-n" x="506" y="398" text-anchor="middle">13</text><text class="t-l" x="560" y="374">7 + 11 + 13 = 31</text></g><g data-s="7"><rect class="n-ai" x="16" y="414" width="688" height="52" rx="8"/><text class="t" x="360" y="434" text-anchor="middle">Exchange argument: swap a longer job A just before a shorter job B, and the total drops by A − B</text><text class="t-n" x="360" y="454" text-anchor="middle">2000 random job lists: shortest first was best 2000 times, longest first only 322</text></g></svg>`, steps: ["A cashier's greedy: take the largest rupee coin or note that fits, again and again. ₹1,788 takes 10 pieces, and this matched the optimal DP for every amount from 1 to 2,000.", "Same greedy, made-up coins 1, 3 and 4, amount 6. The largest coin that fits is 4, leaving 2.", "Then 1, then 1 again: three coins.", "But 3 + 3 makes 6 with two coins. The local choice (take the 4) closed off the best answer.", "A stress test finds this fast: the greedy was wrong for 24 amounts between 1 and 100, and in 294 of 2000 random coin systems, for example 7 coins instead of 5 for 49 with [1, 7, 11, 13].", "A greedy that is provably right: one physio, three players needing 2, 4 and 7 minutes. Shortest first finishes them at 2, 6 and 13: total 21, the best of all six orders. Longest first totals 31.", "Why: if a longer job A comes just before a shorter job B, swapping them lowers the total by A − B, so only the sorted order cannot be improved. The stress test agreed 2000 times out of 2000."], cap: "Greedy in two halves: largest-coin change is right for rupees but wrong for coins 1, 3, 4; shortest job first is right, and the exchange argument proves it." },
      how: `<h4>A greedy that is provably right: shortest job first</h4>
<p>Three injured players wait for one physio. Ali needs 7 minutes, Ben 2, Cy 4. Each player's "finish time" is when their treatment ends; we want the <b>total</b> of finish times as small as possible (so players are, on average, back soonest). All six orders, computed:</p>
<div class="tbl"><table><thead><tr><th>Order (duration in minutes)</th><th>Each player finishes at</th><th>Total of finish times</th></tr></thead><tbody><tr><td>Ben (2) → Cy (4) → Ali (7)</td><td>2, 6, 13</td><td><b>21</b></td></tr><tr><td>Cy (4) → Ben (2) → Ali (7)</td><td>4, 6, 13</td><td><b>23</b></td></tr><tr><td>Ben (2) → Ali (7) → Cy (4)</td><td>2, 9, 13</td><td><b>24</b></td></tr><tr><td>Cy (4) → Ali (7) → Ben (2)</td><td>4, 11, 13</td><td><b>28</b></td></tr><tr><td>Ali (7) → Ben (2) → Cy (4)</td><td>7, 9, 13</td><td><b>29</b></td></tr><tr><td>Ali (7) → Cy (4) → Ben (2)</td><td>7, 11, 13</td><td><b>31</b></td></tr></tbody></table></div>
<p>The best order, Ben → Cy → Ali, is simply shortest first. Is that a coincidence?</p>
<h4>The exchange argument</h4>
<p>Take any order where a longer job A comes immediately before a shorter job B. Swap them. Jobs before and after the pair finish at the same times. Inside the pair, the first finishing time changes from <i>t + A</i> to <i>t + B</i>, and the second stays <i>t + A + B</i>. So the total drops by A − B &gt; 0. Any order that is not sorted can be improved by such a swap, so the sorted order is optimal. That is an <b>exchange argument</b>: show that swapping any out-of-order pair in a solution toward the greedy's choice never makes it worse.</p>
<p>The stress test agrees: on 2000 random job lists, shortest-first matched the best of all permutations 2000 times. The opposite rule, longest-first, matched only 322 times (essentially the cases where it does not matter, such as one job or all equal).</p>
<h4>Recognising greedy problems</h4>
<ul>
<li>The problem asks for one optimum (not all solutions, not a count).</li>
<li>A natural order exists: by deadline, by end time, by size, by ratio.</li>
<li>After one choice, the rest is the same problem on a smaller input, and you can argue the choice is never worse than the alternative.</li>
</ul>
<p>Two greedies in this module's questions: <b>Jump Game</b> (Q15, track the furthest index reachable) and <b>Task Scheduler</b> (Q16, the most frequent task decides the length). Interval scheduling ("keep the meeting that ends first") is the other famous one; Core 1, lesson 8 teaches it with a real trace, this same exchange argument, and counterexamples showing why "earliest start" and "shortest first" fail.</p>`,
      deep: `<h4>Two ways to prove a greedy</h4>
<p><b>Exchange argument</b> (above): take an optimal solution that differs from the greedy, swap one element to agree with the greedy, show the result is no worse. Repeat until it is the greedy's solution.</p>
<p><b>Greedy stays ahead:</b> show by induction that after each step the greedy's partial solution is at least as good as any other's. Jump Game II is the example: after k jumps, the greedy's furthest reachable index is at least as far as any other strategy's, so it never needs more jumps.</p>
<h4>Why the rupee greedy works and the 1-3-4 greedy does not</h4>
<p>A coin system where largest-first is always optimal is called <b>canonical</b>. Most real currencies are designed that way; 1, 3, 4 is not. You can check a given coin system by comparing greedy and DP for all amounts up to the sum of the two largest coins (a known bound for where the first counterexample must appear). Our stress test did the brute-force version of that check.</p>
<h4>Greedy vs DP: how to decide in an interview</h4>
<div class="tbl"><table><thead><tr><th>Signal</th><th>Leans greedy</th><th>Leans DP</th></tr></thead><tbody>
<tr><td>Choices</td><td>Sorting gives an obvious order</td><td>Each choice changes what is possible later in complicated ways</td></tr>
<tr><td>Counterexample</td><td>You tried and could not build one</td><td>You found one in 2 minutes (1-3-4 coins)</td></tr>
<tr><td>Constraint size</td><td>n up to 10⁵–10⁶ (needs O(n log n))</td><td>A small numeric budget (amount ≤ 10⁴)</td></tr>
</tbody></table></div>
<p>If you propose a greedy, the interviewer will often ask "is that always right?". The strong answer is either the proof in two sentences or "let me try to break it" followed by a small counterexample.</p>
<h4>Fractional vs whole items</h4>
<p>Ratio greedy is provably optimal for fractional knapsack (exchange argument on fractions) and wrong for 0/1 knapsack (lesson 5: 40 vs 48). Small changes to a problem statement can move it from greedy to DP.</p>
<h4>Four more greedy problems, each with its one-line proof</h4>
<p>NeetCode's greedy section adds four problems. Each greedy below has a two-sentence reason it is right, and each was stress-tested against a brute force that tries everything (thousands of random inputs, all agree):</p>
<div class="tbl"><table><thead><tr><th>Problem</th><th>Greedy</th><th>Why it is right</th><th>Stress test</th></tr></thead><tbody>
<tr><td><b>Gas Station</b>: n stations in a circle, gas[i] to collect, cost[i] to reach the next; which start lets you go round once?</td><td>If total gas &lt; total cost, answer −1. Otherwise drive from 0; whenever the tank goes negative at i, restart at i + 1 with an empty tank.</td><td>Starting at any station between the old start and i arrives at i with no more fuel than you had (you reached each of them with tank ≥ 0), so all of them fail too. If the total is enough, the last restart point works.</td><td>5,000 cases agree; a tempting wrong greedy, "start at the largest gas[i] − cost[i]", ran dry in 202 of 2,713 solvable cases</td></tr>
<tr><td><b>Partition Labels</b>: cut a string into as many parts as possible so each letter appears in only one part.</td><td>Record each letter's last index. Walk left to right, stretching the current part's end to the last index of every letter seen; cut when i reaches that end.</td><td>A part must reach the last copy of every letter in it, so no earlier cut is possible; cutting as soon as it is allowed leaves the most room for later parts ("stays ahead").</td><td>3,000 strings agree with trying every set of cuts; <code>"ababcbacadefegdehijhklij"</code> → [9, 7, 8]</td></tr>
<tr><td><b>Hand of Straights</b>: can the cards be split into groups of w consecutive values?</td><td>Count the cards. Take the smallest value left; it must start a group, so remove one of x, x+1, …, x+w−1 for each copy of x. Fail if any is missing.</td><td>Nothing smaller than the smallest card exists, so it cannot sit in the middle or end of a group: it must start one. The choice is forced, which is the easiest kind of greedy proof.</td><td>3,000 hands agree with a search that tries a group starting at every value</td></tr>
<tr><td><b>Valid Parenthesis String</b>: "(", ")" and "*", where "*" can be "(", ")" or nothing; can it be balanced?</td><td>Track the range [lo, hi] of possible open counts. "(" adds 1 to both, ")" subtracts 1, "*" does lo − 1 and hi + 1. Fail if hi &lt; 0; clamp lo at 0; at the end, valid if lo = 0.</td><td>Every count in the range is reachable by some choice of stars, so tracking the range loses nothing. hi &lt; 0 means even all-"(" stars closed too many.</td><td>5,000 strings agree with trying all 3<sup>stars</sup> replacements</td></tr>
</tbody></table></div>
<p>Notice the shapes: Gas Station and Partition Labels are one pass with a running quantity, Hand of Straights is "the smallest item's choice is forced", and Valid Parenthesis String replaces a branching search with a range. When the brute force branches three ways per character, look for a range or a count that summarises every branch at once.</p>`,
      code: [{ t: "A reusable stress-test harness: greedy vs brute force on random inputs", lang: "Python", src: String.raw`"""Stress-test a greedy against brute force: the fastest way to find out a greedy is wrong."""
import random
from itertools import permutations


def stress(candidate, brute, gen, trials=2000, seed=0):
    """Run candidate and brute on random small inputs; return the first input where they differ."""
    rng = random.Random(seed)
    for t in range(trials):
        x = gen(rng)
        if candidate(*x) != brute(*x):
            return t, x, candidate(*x), brute(*x)
    return None


def greedy_coins(coins, amount):                     # largest coin first
    n = 0
    for c in sorted(coins, reverse=True):
        n += amount // c
        amount %= c
    return n if amount == 0 else -1


def dp_coins(coins, amount):                         # the safe answer (Lesson 5)
    INF = amount + 1
    best = [0] + [INF] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                best[a] = min(best[a], best[a - c] + 1)
    return best[amount] if best[amount] != INF else -1


def total_finish(durations):                         # sum of every job's finish time
    t = s = 0
    for d in durations:
        t += d
        s += t
    return s


def spt(durations):                                  # greedy: shortest job first
    return total_finish(sorted(durations))


def brute_order(durations):
    return min(total_finish(p) for p in permutations(durations))


if __name__ == "__main__":
    coin_gen = lambda r: (sorted(set([1] + [r.randint(2, 15) for _ in range(r.randint(1, 3))])), r.randint(1, 60))
    fail = stress(greedy_coins, dp_coins, coin_gen)
    assert fail is not None
    print("coin greedy breaks at trial %d: coins=%s amount=%d greedy=%d optimal=%d" % (fail[0], fail[1][0], fail[1][1], fail[2], fail[3]))
    inr_gen = lambda r: ([1, 2, 5, 10, 20, 50, 100, 200, 500], r.randint(1, 3000))
    assert stress(greedy_coins, dp_coins, inr_gen) is None
    job_gen = lambda r: ([r.randint(1, 20) for _ in range(r.randint(1, 7))],)
    assert stress(spt, brute_order, job_gen) is None
    print("INR coins and shortest-job-first survive 2000 random trials each")

# Output of a real run:
# coin greedy breaks at trial 5: coins=[1, 6, 10, 14] amount=46 greedy=7 optimal=5
# INR coins and shortest-job-first survive 2000 random trials each` }, { t: "Gas Station, Partition Labels, Hand of Straights, Valid Parenthesis String, each vs brute force (greedy_more.py)", lang: "Python", src: String.raw`"""Four NeetCode greedy problems, each stress-tested against a brute force that tries everything."""
import itertools
import random
from collections import Counter
from functools import lru_cache

random.seed(11)


# ---------- Gas Station ----------
def can_complete(gas, cost):
    if sum(gas) < sum(cost):
        return -1                     # not enough fuel in total: no start works
    start, tank = 0, 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0:                  # failed between start and i, so no station in start..i can be the start
            start, tank = i + 1, 0
    return start


def can_complete_wrong(gas, cost):
    """A tempting but wrong greedy: start where the surplus gas[i] - cost[i] is largest."""
    if sum(gas) < sum(cost):
        return -1
    return max(range(len(gas)), key=lambda i: gas[i] - cost[i])


def can_complete_brute(gas, cost):
    n = len(gas)
    for s in range(n):
        tank = 0
        for k in range(n):
            i = (s + k) % n
            tank += gas[i] - cost[i]
            if tank < 0:
                break
        else:
            return s
    return -1


# ---------- Partition Labels ----------
def partition_labels(s):
    last = {ch: i for i, ch in enumerate(s)}
    sizes, start, end = [], 0, 0
    for i, ch in enumerate(s):
        end = max(end, last[ch])      # the current part must reach the last copy of every letter in it
        if i == end:
            sizes.append(end - start + 1)
            start = i + 1
    return sizes


def partition_labels_brute(s):
    best = None
    for cuts in itertools.product([0, 1], repeat=len(s) - 1):
        parts, cur = [], s[0]
        for c, ch in zip(cuts, s[1:]):
            if c:
                parts.append(cur); cur = ch
            else:
                cur += ch
        parts.append(cur)
        sets = [set(p) for p in parts]
        if all(not (sets[i] & sets[j]) for i in range(len(sets)) for j in range(i + 1, len(sets))):
            if best is None or len(parts) > len(best):
                best = parts
    return [len(p) for p in best]


# ---------- Hand of Straights ----------
def is_n_straight(hand, w):
    if len(hand) % w:
        return False
    count = Counter(hand)
    for x in sorted(count):           # the smallest card left must START a group: nothing smaller can hold it
        k = count[x]
        if k:
            for y in range(x, x + w):
                if count[y] < k:
                    return False
                count[y] -= k
    return True


def is_n_straight_brute(hand, w):
    @lru_cache(None)
    def go(state):
        if not state:
            return True
        c = Counter(state)
        for x in c:                    # try a group starting at ANY value, not just the smallest
            if all(c[y] for y in range(x, x + w)):
                d = c.copy()
                for y in range(x, x + w):
                    d[y] -= 1
                if go(tuple(sorted(d.elements()))):
                    return True
        return False
    return len(hand) % w == 0 and go(tuple(sorted(hand)))


# ---------- Valid Parenthesis String ('*' = '(' or ')' or empty) ----------
def check_valid(s):
    lo = hi = 0                        # range of possible open counts
    for ch in s:
        if ch == "(":
            lo += 1; hi += 1
        elif ch == ")":
            lo -= 1; hi -= 1
        else:
            lo -= 1; hi += 1
        if hi < 0:
            return False               # even treating every * as "(" we closed too many
        lo = max(lo, 0)                # we never need a negative count: pick * as empty instead
    return lo == 0


def check_valid_brute(s):
    stars = [i for i, ch in enumerate(s) if ch == "*"]
    for choice in itertools.product(["(", ")", ""], repeat=len(stars)):
        t = list(s)
        for i, c in zip(stars, choice):
            t[i] = c
        bal = 0
        for ch in "".join(t):
            bal += 1 if ch == "(" else -1
            if bal < 0:
                break
        else:
            if bal == 0:
                return True
    return False


def main():
    n_gas = n_lab = n_hand = n_vps = 0
    found_gas = wrong_gas = 0
    for _ in range(5000):
        n = random.randint(1, 8)
        gas = [random.randint(0, 6) for _ in range(n)]
        cost = [random.randint(0, 6) for _ in range(n)]
        a, b = can_complete(gas, cost), can_complete_brute(gas, cost)
        # several starts may work; the problem guarantees a unique one only when an answer exists, so compare validity
        assert (a == -1) == (b == -1), (gas, cost)
        if a != -1:
            assert can_complete_brute(gas[a:] + gas[:a], cost[a:] + cost[:a]) == 0
            found_gas += 1
        n_gas += 1
        if a != -1:
            w = can_complete_wrong(gas, cost)
            wrong_gas += can_complete_brute(gas[w:] + gas[:w], cost[w:] + cost[:w]) != 0
    for _ in range(3000):
        s = "".join(random.choice("abcd") for _ in range(random.randint(1, 11)))
        assert partition_labels(s) == partition_labels_brute(s), s
        n_lab += 1
    true_hands = 0
    for _ in range(3000):
        w = random.randint(1, 4)
        hand = [random.randint(1, 6) for _ in range(random.randint(1, 10))]
        a = is_n_straight(hand, w)
        assert a == is_n_straight_brute(hand, w), (hand, w)
        n_hand += 1; true_hands += a
    true_vps = 0
    for _ in range(5000):
        s = "".join(random.choice("()*") for _ in range(random.randint(0, 10)))
        a = check_valid(s)
        assert a == check_valid_brute(s), s
        n_vps += 1; true_vps += a
    print(f"gas station: {n_gas} random cases agree with brute force ({found_gas} had a valid start)")
    print(f"  wrong greedy 'start at the largest surplus' picked a start that runs dry in {wrong_gas} of those {found_gas}")
    print(f"partition labels: {n_lab} random strings agree with brute force over every cut set")
    print(f"hand of straights: {n_hand} random hands agree ({true_hands} splittable)")
    print(f"valid parenthesis string: {n_vps} random strings agree with 3^stars brute force ({true_vps} valid)")
    print()
    print("can_complete([1,2,3,4,5],[3,4,5,1,2]) =", can_complete([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]))
    print("partition_labels('ababcbacadefegdehijhklij') =", partition_labels("ababcbacadefegdehijhklij"))
    print("is_n_straight([1,2,3,6,2,3,4,7,8], 3) =", is_n_straight([1, 2, 3, 6, 2, 3, 4, 7, 8], 3))
    print("check_valid('(*))') =", check_valid("(*))"), " check_valid('(*)(') =", check_valid("(*)("))


if __name__ == "__main__":
    main()

# Output of a real run:
# gas station: 5000 random cases agree with brute force (2713 had a valid start)
#   wrong greedy 'start at the largest surplus' picked a start that runs dry in 202 of those 2713
# partition labels: 3000 random strings agree with brute force over every cut set
# hand of straights: 3000 random hands agree (784 splittable)
# valid parenthesis string: 5000 random strings agree with 3^stars brute force (1929 valid)
#
# can_complete([1,2,3,4,5],[3,4,5,1,2]) = 3
# partition_labels('ababcbacadefegdehijhklij') = [9, 7, 8]
# is_n_straight([1,2,3,6,2,3,4,7,8], 3) = True
# check_valid('(*))') = True  check_valid('(*)(') = False` }],
      prod: `<p>Production systems are full of greedy heuristics: a load balancer sends each request to the least-loaded server, a scheduler packs containers onto the first node with room (Kubernetes scoring is a weighted greedy), a cache evicts the least recently used item. They are chosen because they are fast and good enough, not optimal. Knowing the difference lets you say "this is a heuristic; here is a case where it does badly; here is why we accept it".</p>
<ul>
<li><b>Pitfall:</b> trusting a greedy because it passed the sample tests. The 1-3-4 greedy is right for 1 to 5.</li>
<li><b>Pitfall:</b> sorting by the wrong key (longest-first instead of shortest-first).</li>
<li><b>Habit:</b> keep the stress-test harness in your practice repo; it catches greedy and off-by-one bugs in seconds.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "Greedy is tempting here; let me check it. Shortest job first minimises total completion time by an exchange argument: swapping a longer job ahead of a shorter one raises the total by their difference. For coin change I wouldn't trust largest-first: with coins 1, 3, 4 and amount 6 it gives three coins, but 3 + 3 is two, so I'd use the DP."</div>
<p><b>Next:</b> bit manipulation, where a single integer becomes a set and a few operators do work that would otherwise need loops.</p>`,
      quiz: [
        { q: "Largest-coin-first agreed with the DP for every amount 1–2,000 with Indian coins, but not with coins 1, 3, 4. What is the right conclusion?", o: ["Greedy is correct for coin change", "Greedy correctness depends on the input structure; 1, 2, 5, 10… is a canonical system and 1, 3, 4 is not", "The DP has a bug", "Greedy works for amounts under 6"], a: 1, why: "The algorithm is the same; the coin system decides. Without a proof for the given coins, use the DP." },
        { q: "What does an exchange argument show?", o: ["That greedy is faster than DP", "That any optimal solution can be changed step by step into the greedy's solution without getting worse, so the greedy is optimal too", "That two algorithms give the same output on random inputs", "That a sorted array has no inversions"], a: 1, why: "It is a proof technique. The shortest-job-first swap lowers the total by A − B each time, so the sorted order is at least as good as any other." },
        { q: "Your greedy passes the three sample tests. What is the fastest way to gain confidence before submitting?", o: ["Submit and see", "Write a brute force for tiny inputs and compare on thousands of random cases", "Add more print statements", "Rewrite it as DP"], a: 1, why: "A stress test finds counterexamples automatically; the coin greedy failed in 294 of 2,000 random trials and the harness printed the first one." },
        { q: "Gas Station: driving from start s, the tank first goes negative after station i. Why may the next candidate start be i + 1 rather than s + 1?", o: ["It is a heuristic that usually works", "Any start between s and i reaches i with no more fuel than the run from s had there, so it also runs dry by i", "Stations are sorted by gas", "Because the total gas is at least the total cost"], a: 1, why: "The run from s arrived at every station up to i with a tank of at least 0; starting later throws that fuel away. So none of s..i can work, and skipping them keeps the algorithm O(n)." },
      ]
    },
    {
      t: "Bit manipulation: XOR, masks and the tricks interviewers expect",
      zero: `<p>The last lesson's stress test compared answers on thousands of inputs. This lesson makes one integer hold a whole set of yes/no facts. Shirts numbered 1 to 8 were handed out; seven came back: <code>[3, 7, 1, 8, 2, 6, 4]</code>. Which one is missing? XOR (written <code>^</code>; for each bit, 1 if exactly one of the two bits is 1) every number from 1 to 8 and every returned number into one variable. The program's real trace, with each value in binary:</p>
<pre class="snip">acc ^= 1  (0001)  -&gt; acc =  1  (0001)
acc ^= 2  (0010)  -&gt; acc =  3  (0011)
acc ^= 3  (0011)  -&gt; acc =  0  (0000)
acc ^= 4  (0100)  -&gt; acc =  4  (0100)
acc ^= 5  (0101)  -&gt; acc =  1  (0001)
acc ^= 6  (0110)  -&gt; acc =  7  (0111)
acc ^= 7  (0111)  -&gt; acc =  0  (0000)
acc ^= 8  (1000)  -&gt; acc =  8  (1000)
-- now the returned shirts --
acc ^= 3  (0011)  -&gt; acc = 11  (1011)
acc ^= 7  (0111)  -&gt; acc = 12  (1100)
acc ^= 1  (0001)  -&gt; acc = 13  (1101)
acc ^= 8  (1000)  -&gt; acc =  5  (0101)
acc ^= 2  (0010)  -&gt; acc =  7  (0111)
acc ^= 6  (0110)  -&gt; acc =  1  (0001)
acc ^= 4  (0100)  -&gt; acc =  5  (0101)</pre>
<p>The result is <b>5</b>. Every returned shirt appears twice in total (once in 1..8, once in the pile), and <code>x ^ x = 0</code>, so they cancel; only the missing number is left. No set, no sorting, one integer of extra memory.</p>
<p>The same idea, one bit per item, turns an integer into a <b>set</b>. With three players, the numbers 0 to 7 are exactly the 8 possible squads (bit i set means player i is in):</p>
<div class="tbl"><table><thead><tr><th>mask</th><th>binary (bit 2 1 0)</th><th>players in the subset (bit i set means names[i] is in)</th></tr></thead><tbody><tr><td>0</td><td><code>000</code></td><td>(nobody)</td></tr><tr><td>1</td><td><code>001</code></td><td>Asha</td></tr><tr><td>2</td><td><code>010</code></td><td>Bo</td></tr><tr><td>3</td><td><code>011</code></td><td>Asha, Bo</td></tr><tr><td>4</td><td><code>100</code></td><td>Cai</td></tr><tr><td>5</td><td><code>101</code></td><td>Asha, Cai</td></tr><tr><td>6</td><td><code>110</code></td><td>Bo, Cai</td></tr><tr><td>7</td><td><code>111</code></td><td>Asha, Bo, Cai</td></tr></tbody></table></div>
<p>An integer used this way is called a <b>bitmask</b>. Looping over all masks from 0 to 2<sup>n</sup> − 1 enumerates all subsets without recursion, and a mask can be the state of a DP (the deep dive shows when that is feasible).</p>
<div class="callout key"><b>The idea in one line:</b> an integer is a row of yes/no switches; AND, OR, XOR and shifts flip, test and combine them in one step.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 466" role="img" aria-label="Step-by-step XOR trace finding the missing shirt, then an integer used as a bitmask set"><g data-s="1"><text class="t-s" x="16" y="43">shirts 1 to 8</text><rect class="n" x="110" y="22" width="40" height="32" rx="6"/><text class="t-l" x="130" y="44" text-anchor="middle">1</text><rect class="n" x="160" y="22" width="40" height="32" rx="6"/><text class="t-l" x="180" y="44" text-anchor="middle">2</text><rect class="n" x="210" y="22" width="40" height="32" rx="6"/><text class="t-l" x="230" y="44" text-anchor="middle">3</text><rect class="n" x="260" y="22" width="40" height="32" rx="6"/><text class="t-l" x="280" y="44" text-anchor="middle">4</text><rect class="n" x="310" y="22" width="40" height="32" rx="6"/><text class="t-l" x="330" y="44" text-anchor="middle">5</text><rect class="n" x="360" y="22" width="40" height="32" rx="6"/><text class="t-l" x="380" y="44" text-anchor="middle">6</text><rect class="n" x="410" y="22" width="40" height="32" rx="6"/><text class="t-l" x="430" y="44" text-anchor="middle">7</text><rect class="n" x="460" y="22" width="40" height="32" rx="6"/><text class="t-l" x="480" y="44" text-anchor="middle">8</text><text class="t-s" x="16" y="87">7 came back</text><rect class="n" x="110" y="66" width="40" height="32" rx="6"/><text class="t-l" x="130" y="88" text-anchor="middle">3</text><rect class="n" x="160" y="66" width="40" height="32" rx="6"/><text class="t-l" x="180" y="88" text-anchor="middle">7</text><rect class="n" x="210" y="66" width="40" height="32" rx="6"/><text class="t-l" x="230" y="88" text-anchor="middle">1</text><rect class="n" x="260" y="66" width="40" height="32" rx="6"/><text class="t-l" x="280" y="88" text-anchor="middle">8</text><rect class="n" x="310" y="66" width="40" height="32" rx="6"/><text class="t-l" x="330" y="88" text-anchor="middle">2</text><rect class="n" x="360" y="66" width="40" height="32" rx="6"/><text class="t-l" x="380" y="88" text-anchor="middle">6</text><rect class="n" x="410" y="66" width="40" height="32" rx="6"/><text class="t-l" x="430" y="88" text-anchor="middle">4</text><text class="t-l" x="480" y="88" text-anchor="middle">?</text></g><g data-s="2"><text class="t-s" x="16" y="126">acc after each XOR (decimal, then binary)</text><text class="t-m" x="41" y="144" text-anchor="middle">^1</text><rect class="n" x="20" y="152" width="42" height="48" rx="6"/><text class="t-l" x="41" y="174" text-anchor="middle">1</text><text class="t-n" x="41" y="192" text-anchor="middle">0001</text><text class="t-m" x="87" y="144" text-anchor="middle">^2</text><rect class="n" x="66" y="152" width="42" height="48" rx="6"/><text class="t-l" x="87" y="174" text-anchor="middle">3</text><text class="t-n" x="87" y="192" text-anchor="middle">0011</text><text class="t-m" x="133" y="144" text-anchor="middle">^3</text><rect class="n" x="112" y="152" width="42" height="48" rx="6"/><text class="t-l" x="133" y="174" text-anchor="middle">0</text><text class="t-n" x="133" y="192" text-anchor="middle">0000</text><text class="t-m" x="179" y="144" text-anchor="middle">^4</text><rect class="n" x="158" y="152" width="42" height="48" rx="6"/><text class="t-l" x="179" y="174" text-anchor="middle">4</text><text class="t-n" x="179" y="192" text-anchor="middle">0100</text></g><g data-s="3"><text class="t-m" x="225" y="144" text-anchor="middle">^5</text><rect class="n" x="204" y="152" width="42" height="48" rx="6"/><text class="t-l" x="225" y="174" text-anchor="middle">1</text><text class="t-n" x="225" y="192" text-anchor="middle">0001</text><text class="t-m" x="271" y="144" text-anchor="middle">^6</text><rect class="n" x="250" y="152" width="42" height="48" rx="6"/><text class="t-l" x="271" y="174" text-anchor="middle">7</text><text class="t-n" x="271" y="192" text-anchor="middle">0111</text><text class="t-m" x="317" y="144" text-anchor="middle">^7</text><rect class="n" x="296" y="152" width="42" height="48" rx="6"/><text class="t-l" x="317" y="174" text-anchor="middle">0</text><text class="t-n" x="317" y="192" text-anchor="middle">0000</text><text class="t-m" x="363" y="144" text-anchor="middle">^8</text><rect class="n" x="342" y="152" width="42" height="48" rx="6"/><text class="t-l" x="363" y="174" text-anchor="middle">8</text><text class="t-n" x="363" y="192" text-anchor="middle">1000</text></g><g data-s="4"><path class="ln" d="M384 148 L384 204"/><text class="t-m" x="409" y="144" text-anchor="middle">^3</text><rect class="n" x="388" y="152" width="42" height="48" rx="6"/><text class="t-l" x="409" y="174" text-anchor="middle">11</text><text class="t-n" x="409" y="192" text-anchor="middle">1011</text><text class="t-m" x="455" y="144" text-anchor="middle">^7</text><rect class="n" x="434" y="152" width="42" height="48" rx="6"/><text class="t-l" x="455" y="174" text-anchor="middle">12</text><text class="t-n" x="455" y="192" text-anchor="middle">1100</text><text class="t-m" x="501" y="144" text-anchor="middle">^1</text><rect class="n" x="480" y="152" width="42" height="48" rx="6"/><text class="t-l" x="501" y="174" text-anchor="middle">13</text><text class="t-n" x="501" y="192" text-anchor="middle">1101</text><text class="t-m" x="547" y="144" text-anchor="middle">^8</text><rect class="n" x="526" y="152" width="42" height="48" rx="6"/><text class="t-l" x="547" y="174" text-anchor="middle">5</text><text class="t-n" x="547" y="192" text-anchor="middle">0101</text><text class="t-m" x="593" y="144" text-anchor="middle">^2</text><rect class="n" x="572" y="152" width="42" height="48" rx="6"/><text class="t-l" x="593" y="174" text-anchor="middle">7</text><text class="t-n" x="593" y="192" text-anchor="middle">0111</text><text class="t-m" x="639" y="144" text-anchor="middle">^6</text><rect class="n" x="618" y="152" width="42" height="48" rx="6"/><text class="t-l" x="639" y="174" text-anchor="middle">1</text><text class="t-n" x="639" y="192" text-anchor="middle">0001</text><text class="t-m" x="685" y="144" text-anchor="middle">^4</text><rect class="n-ok" x="664" y="152" width="42" height="48" rx="6"/><text class="t-l" x="685" y="174" text-anchor="middle">5</text><text class="t-n" x="685" y="192" text-anchor="middle">0101</text></g><g data-s="5"><rect class="n-ok" x="310" y="22" width="40" height="32" rx="6"/><text class="t-l" x="330" y="44" text-anchor="middle">5</text><rect class="n-ai" x="16" y="214" width="688" height="36" rx="8"/><text class="t" x="360" y="237" text-anchor="middle">Each returned shirt is XORed twice and x ^ x = 0, so pairs cancel: only 5 is left</text></g><g data-s="6"><text class="t-s" x="16" y="282">one integer as a set: bit i set means player i is in</text><rect class="n-ok" x="200" y="294" width="58" height="44" rx="6"/><text class="t-l" x="229" y="322" text-anchor="middle">1</text><text class="t-s" x="229" y="354" text-anchor="middle">bit 2 · Cai</text><rect class="n" x="270" y="294" width="58" height="44" rx="6"/><text class="t-l" x="299" y="322" text-anchor="middle">0</text><text class="t-s" x="299" y="354" text-anchor="middle">bit 1 · Bo</text><rect class="n-ok" x="340" y="294" width="58" height="44" rx="6"/><text class="t-l" x="369" y="322" text-anchor="middle">1</text><text class="t-s" x="369" y="354" text-anchor="middle">bit 0 · Asha</text><text class="t-l" x="420" y="322">mask 5 = Asha, Cai</text></g><g data-s="7"><text class="t-s" x="16" y="384">masks 0 to 7 = all 8 squads of three players</text><rect class="n" x="14" y="396" width="80" height="58" rx="6"/><text class="t-l" x="54" y="418" text-anchor="middle">0</text><text class="t-n" x="54" y="434" text-anchor="middle">000</text><text class="t-s" x="54" y="448" text-anchor="middle">(nobody)</text><rect class="n" x="101" y="396" width="80" height="58" rx="6"/><text class="t-l" x="141" y="418" text-anchor="middle">1</text><text class="t-n" x="141" y="434" text-anchor="middle">001</text><text class="t-s" x="141" y="448" text-anchor="middle">Asha</text><rect class="n" x="188" y="396" width="80" height="58" rx="6"/><text class="t-l" x="228" y="418" text-anchor="middle">2</text><text class="t-n" x="228" y="434" text-anchor="middle">010</text><text class="t-s" x="228" y="448" text-anchor="middle">Bo</text><rect class="n" x="275" y="396" width="80" height="58" rx="6"/><text class="t-l" x="315" y="418" text-anchor="middle">3</text><text class="t-n" x="315" y="434" text-anchor="middle">011</text><text class="t-s" x="315" y="448" text-anchor="middle">Asha, Bo</text><rect class="n" x="362" y="396" width="80" height="58" rx="6"/><text class="t-l" x="402" y="418" text-anchor="middle">4</text><text class="t-n" x="402" y="434" text-anchor="middle">100</text><text class="t-s" x="402" y="448" text-anchor="middle">Cai</text><rect class="n-ok" x="449" y="396" width="80" height="58" rx="6"/><text class="t-l" x="489" y="418" text-anchor="middle">5</text><text class="t-n" x="489" y="434" text-anchor="middle">101</text><text class="t-s" x="489" y="448" text-anchor="middle">Asha, Cai</text><rect class="n" x="536" y="396" width="80" height="58" rx="6"/><text class="t-l" x="576" y="418" text-anchor="middle">6</text><text class="t-n" x="576" y="434" text-anchor="middle">110</text><text class="t-s" x="576" y="448" text-anchor="middle">Bo, Cai</text><rect class="n" x="623" y="396" width="80" height="58" rx="6"/><text class="t-l" x="663" y="418" text-anchor="middle">7</text><text class="t-n" x="663" y="434" text-anchor="middle">111</text><text class="t-s" x="663" y="448" text-anchor="middle">Asha, Bo, Cai</text></g></svg>`, steps: ["Shirts 1 to 8 were handed out and seven came back. Which one is missing?", "XOR (^) gives 1 in each bit where the two numbers differ. Start with acc = 0 and XOR in 1, 2, 3, 4: acc goes 1, 3, 0, 4.", "Keep going with 5 to 8: acc goes 1, 7, 0, 8.", "Now XOR in the seven returned shirts, 3, 7, 1, 8, 2, 6, 4: acc goes 11, 12, 13, 5, 7, 1 and ends at 5 (0101).", "Every returned shirt went in twice, once from 1..8 and once from the pile, and x ^ x = 0, so they cancel. Only the missing shirt, 5, is left: no set, no sorting, one integer of memory.", "The same bits can hold a set. With three players, bit i set means player i is in: 5 is 101, so Asha (bit 0) and Cai (bit 2) are in.", "The numbers 0 to 7 are exactly the 8 possible squads. Looping over masks 0 to 2ⁿ − 1 lists every subset without recursion."], cap: "The program's real XOR trace for the missing shirt (acc in decimal and binary after every step), then the same idea used as a bitmask: integer 5 = {Asha, Cai}." },
      how: `<h4>The operators</h4>
<div class="tbl"><table><thead><tr><th>Expression</th><th>Meaning</th><th>Use</th></tr></thead><tbody>
<tr><td><code>a &amp; b</code></td><td>AND: 1 where both are 1</td><td>test a bit, intersect two sets</td></tr>
<tr><td><code>a | b</code></td><td>OR: 1 where either is 1</td><td>set a bit, union</td></tr>
<tr><td><code>a ^ b</code></td><td>XOR: 1 where they differ</td><td>toggle a bit, cancel pairs</td></tr>
<tr><td><code>1 &lt;&lt; i</code></td><td>a 1 in position i</td><td>build a mask for item i</td></tr>
<tr><td><code>x &gt;&gt; i &amp; 1</code></td><td>bit i of x</td><td>is item i in the set?</td></tr>
<tr><td><code>x &amp; (x - 1)</code></td><td>x with its lowest set bit cleared</td><td>count bits, power-of-two test</td></tr>
<tr><td><code>x &amp; -x</code></td><td>only the lowest set bit</td><td>iterate over the set bits one at a time</td></tr>
</tbody></table></div>
<h4>Why x &amp; (x − 1) clears the lowest set bit</h4>
<p>Subtracting 1 turns the lowest 1 into 0 and every 0 below it into 1. AND with the original keeps the higher bits and zeroes the rest. Repeating it counts the set bits in as many steps as there are 1s (Brian Kernighan's method). Real trace for 44:</p>
<pre class="snip">44 = 101100   n &amp; (n-1) = 40 = 101000
40 = 101000   n &amp; (n-1) = 32 = 100000
32 = 100000   n &amp; (n-1) =  0 = 000000
loop ran 3 times -&gt; 44 has 3 set bits</pre>
<p>Related checks, run: <code>12 &amp; -12 = 4   (12 = 1100, lowest set bit is 100)</code>. The powers of two below 70, found with <code>x &amp; (x - 1) == 0</code>: <code>[1, 2, 4, 8, 16, 32, 64]</code>.</p>
<h4>Counting bits for every number (Q17)</h4>
<p><code>i &gt;&gt; 1</code> is i without its last bit, and it is smaller than i, so its count is already known: <code>bits[i] = bits[i &gt;&gt; 1] + (i &amp; 1)</code>. That is a 1-D DP. First values: <code>[0, 1, 1, 2, 1, 2, 2, 3, 1, 2, 2, 3, 2, 3, 3, 4, 1]</code>. Timings for every i up to one million:</p>
<div class="tbl"><table><thead><tr><th>Method, for every i in 0..10⁶</th><th>Time</th></tr></thead><tbody><tr><td>DP: <code>out[i] = out[i &gt;&gt; 1] + (i &amp; 1)</code></td><td>38.7 ms</td></tr><tr><td>Kernighan loop per number (<code>i &amp;= i - 1</code>)</td><td>345.8 ms</td></tr><tr><td><code>int.bit_count()</code> (Python 3.10+)</td><td>21.5 ms</td></tr><tr><td><code>bin(i).count('1')</code></td><td>111.7 ms</td></tr></tbody></table></div>
<p>The built-in <code>int.bit_count()</code> (C code) is fastest; the DP is close behind and is what the interviewer wants to see you derive.</p>`,
      deep: `<h4>Python integers are not 32-bit</h4>
<p>Python integers grow without limit, and negative numbers behave as if they had infinitely many leading 1s. This surprises people coming from Go or Java. Real results:</p>
<div class="tbl"><table><thead><tr><th>Python expression</th><th>Real result</th></tr></thead><tbody><tr><td><code>bin(5)</code></td><td><code>'0b101'</code></td></tr><tr><td><code>bin(-5)</code></td><td><code>'-0b101'</code></td></tr><tr><td><code>~5</code></td><td><code>-6</code></td></tr><tr><td><code>-5 &gt;&gt; 1</code></td><td><code>-3</code></td></tr><tr><td><code>-5 &amp; 0xFFFFFFFF</code></td><td><code>4294967291</code></td></tr><tr><td><code>(-5 &amp; 0xFFFFFFFF).bit_count()</code></td><td><code>31</code></td></tr><tr><td><code>(-5).bit_count()</code></td><td><code>2</code></td></tr><tr><td><code>1 &lt;&lt; 100</code></td><td><code>1267650600228229401496703205376</code></td></tr></tbody></table></div>
<p>Consequences: <code>bin()</code> of a negative number shows a minus sign, not two's complement (the fixed-width bit pattern Go and Java use for negative numbers); right-shifting a negative number never reaches 0 (−5 &gt;&gt; 1 is −3, rounding down), so a loop like <code>while x: x &gt;&gt;= 1</code> never ends for negative x; and counting bits of a negative number needs a mask such as <code>&amp; 0xFFFFFFFF</code> to say "as a 32-bit value". When a problem says "32-bit signed integer" (Reverse Bits, Sum of Two Integers), apply the mask after every operation and convert back at the end: if the result is ≥ 2<sup>31</sup>, subtract 2<sup>32</sup>.</p>
<p>Go has fixed-size types: <code>uint32</code> wraps around, <code>&gt;&gt;</code> on signed integers keeps the sign, and the <code>math/bits</code> package has <code>bits.OnesCount</code>, <code>bits.TrailingZeros</code> and <code>bits.Len</code>.</p>
<h4>Submask enumeration</h4>
<p>To visit every subset of a given set <code>mask</code>: <code>s = (s - 1) &amp; mask</code> from <code>s = mask</code> down to 0. Over all masks this visits 3<sup>n</sup> pairs in total, the cost of "DP over subsets of subsets".</p>
<h4>DP over subsets</h4>
<p>When n ≤ 20, a state can be "which items are used so far", a mask from 0 to 2<sup>20</sup> ≈ 10<sup>6</sup>. The travelling-salesman DP (shortest route visiting every city once: <code>dp[mask][last]</code>) and "assign n tasks to n people" are the classic examples: O(2<sup>n</sup> · n²) and O(2<sup>n</sup> · n), feasible only because n is tiny. If you see n ≤ 20 in the constraints, think bitmask.</p>
<h4>XOR facts worth knowing</h4>
<ul>
<li><code>x ^ x = 0</code>, <code>x ^ 0 = x</code>, and order does not matter, so XOR of a list cancels every pair.</li>
<li>Two numbers appear once and the rest twice: XOR everything to get <code>a ^ b</code>; its lowest set bit is a position where a and b differ; split the list by that bit and XOR each half.</li>
<li>XOR of 1..n follows a cycle of 4: n, 1, n + 1, 0 for n mod 4 = 0, 1, 2, 3.</li>
</ul>`,
      code: [{ t: "Bit helpers with tests: missing number, subsets by mask, submasks, popcount, power of two", lang: "Python", src: String.raw`"""Bit tricks with tests: XOR cancel, subsets as masks, submasks, lowest bit, popcount."""
import random


def missing_number(n, returned):
    acc = 0
    for k in range(1, n + 1):
        acc ^= k
    for x in returned:
        acc ^= x                         # every present number cancels itself
    return acc


def subsets_by_mask(items):
    out = []
    for mask in range(1 << len(items)):  # 0 .. 2^n - 1
        out.append([items[i] for i in range(len(items)) if mask >> i & 1])
    return out


def submasks(mask):
    """All submasks of mask, largest first, ending with 0."""
    out, s = [], mask
    while True:
        out.append(s)
        if s == 0:
            return out
        s = (s - 1) & mask               # next smaller submask


def popcount(x):
    c = 0
    while x:
        x &= x - 1                       # clear the lowest set bit
        c += 1
    return c


def lowest_bit(x):
    return x & -x


def is_power_of_two(x):
    return x > 0 and x & (x - 1) == 0


if __name__ == "__main__":
    assert missing_number(8, [3, 7, 1, 8, 2, 6, 4]) == 5
    assert subsets_by_mask(["Asha", "Bo"]) == [[], ["Asha"], ["Bo"], ["Asha", "Bo"]]
    assert submasks(0b101) == [0b101, 0b100, 0b001, 0]
    assert lowest_bit(12) == 4 and is_power_of_two(64) and not is_power_of_two(0)
    rng = random.Random(8)
    for _ in range(5000):
        x = rng.randint(0, 10**9)
        assert popcount(x) == x.bit_count() == bin(x).count("1")
        n = rng.randint(1, 50)
        miss = rng.randint(1, n)
        rest = [k for k in range(1, n + 1) if k != miss]
        rng.shuffle(rest)
        assert missing_number(n, rest) == miss
        m = rng.randint(0, 255)
        assert sorted(submasks(m)) == [s for s in range(m + 1) if s & m == s]
    print("bits: all tests passed, 5000 random checks")

# Output of a real run:
# bits: all tests passed, 5000 random checks` }],
      prod: `<p>Bits are everyday tools in backend work: Unix file permissions (<code>0o755</code>), feature flags packed into one column, Bloom filters (a bit array that answers "definitely not present" quickly), bitmap indexes in analytical databases, and network masks (<code>192.168.1.0/24</code> means the top 24 bits are fixed). Permission checks like <code>user_perms &amp; REQUIRED == REQUIRED</code> are one instruction.</p>
<ul>
<li><b>Pitfall:</b> operator precedence differs between languages. With x = 2, <code>x &amp; 1 == 0</code> printed <code>True</code> in Python (it means <code>(x &amp; 1) == 0</code>) but <code>0</code> in JavaScript, where it means <code>x &amp; (1 == 0)</code>, as in C and Java. Go behaves like Python. Write the brackets every time.</li>
<li><b>Pitfall:</b> negative numbers in Python (above).</li>
<li><b>Readability:</b> in production code, name your masks (<code>CAN_EDIT = 1 &lt;&lt; 2</code>); a bare <code>&amp; 4</code> is a bug waiting to happen.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "XOR cancels pairs, so XOR of the whole array leaves the single number: O(n) time, O(1) space. For counting bits, i &gt;&gt; 1 drops the last bit and is already computed, so bits[i] = bits[i &gt;&gt; 1] + (i &amp; 1). In Python I'm careful with negatives, since integers are unbounded; for 32-bit semantics I mask with 0xFFFFFFFF."</div>
<p><b>Next:</b> the rest of the maths toolkit: gcd, modular arithmetic, fast power and primes.</p>`,
      quiz: [
        { q: "Why does XOR of 1..8 and the seven returned shirts leave exactly the missing number?", o: ["XOR adds numbers without carrying", "Each present number appears twice and x ^ x = 0, and XOR is order-independent, so only the missing number survives", "XOR sorts the numbers", "Because 8 is a power of two"], a: 1, why: "XOR is associative and commutative, every pair cancels, and x ^ 0 = x. The real trace ended at 5." },
        { q: "In Python, what does -5 >> 1 return, and why does it matter?", o: ["2, like unsigned shift", "-3, because Python shifts negative numbers rounding down and they never reach 0 by shifting", "Error", "-2"], a: 1, why: "Real result: -3. A loop 'while x: x >>= 1' never ends for negative x. Mask with 0xFFFFFFFF for 32-bit behaviour." },
        { q: "Constraints say n ≤ 20. What should that make you consider?", o: ["Sorting", "A bitmask over the n items: 2²⁰ ≈ 10⁶ states is feasible", "A trie", "Binary search"], a: 1, why: "Tiny n with exponential-looking structure is a strong hint for DP over subsets or enumerating masks." }
      ]
    },
    {
      t: "Maths toolkit: gcd, modular arithmetic, fast power, primes",
      zero: `<p>In the last lesson integers were sets of bits. Here they are just numbers, but very large ones. Lesson 2 already hit the problem: the exact count for n = 100,000 had about 25,000 digits. Go, like most languages, does not grow integers at all. This program multiplies 1 × 2 × … × 21 in Go's 64-bit <code>int64</code>:</p>
<pre class="snip">19! = 121645100408832000
20! = 2432902008176640000
21! = -4249290049419214848
21! mod 1e9+7 = 72847302</pre>
<p>20! fits; 21! does not, and Go silently wraps around to a <b>negative</b> number, with no error. This is why counting problems say "return the answer modulo 10<sup>9</sup> + 7": take the remainder after every multiplication, and every intermediate value stays below (10<sup>9</sup> + 7)<sup>2</sup> ≈ 10<sup>18</sup>, which fits in 64 bits. The last line is the same product computed that way.</p>
<p>A second everyday tool. Two stadium screens loop adverts of 84 and 36 seconds, both starting at kick-off. When do they restart together? That is the <b>least common multiple</b> (lcm), computed from the <b>greatest common divisor</b> (gcd) with Euclid's algorithm. Real trace:</p>
<pre class="snip">gcd(84, 36): 84 = 2 × 36 + 12  -&gt; gcd(36, 12)
gcd(36, 12): 36 = 3 × 12 + 0  -&gt; gcd(12, 0)
gcd(12, 0) = 12</pre>
<p>gcd = 12, so lcm = 84 × 36 / 12 = <b>252 seconds</b>. Euclid's algorithm needs about as many steps as the number has digits, not as many as its value.</p>
<div class="callout key"><b>The idea in one line:</b> a handful of number tools (gcd, mod arithmetic, fast power, sieve) turn "too big" or "too slow" arithmetic into a few logarithmic steps.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 484" role="img" aria-label="Step-by-step maths toolkit: int64 overflow and mod 1e9+7, Euclid's gcd trace, and fast power by square and multiply"><g data-s="1"><text class="t-s" x="16" y="22">Go int64: multiply 1 × 2 × … × n</text><rect class="n-ok" x="16" y="34" width="214" height="54" rx="8"/><text class="t-l" x="123" y="56" text-anchor="middle">19!</text><text class="t-n" x="123" y="78" text-anchor="middle">121645100408832000</text><rect class="n-ok" x="250" y="34" width="214" height="54" rx="8"/><text class="t-l" x="357" y="56" text-anchor="middle">20!</text><text class="t-n" x="357" y="78" text-anchor="middle">2432902008176640000</text></g><g data-s="2"><rect class="n-warn" x="484" y="34" width="214" height="54" rx="8"/><text class="t-l" x="591" y="56" text-anchor="middle">21!</text><text class="t-n" x="591" y="78" text-anchor="middle">-4249290049419214848</text><text class="t-s" x="591" y="104" text-anchor="middle">wrapped around, no error</text></g><g data-s="3"><rect class="n-ok" x="250" y="112" width="448" height="34" rx="8"/><text class="t-l" x="474" y="135" text-anchor="middle">21! mod 1e9+7 = 72847302 (mod after every ×)</text></g><g data-s="4"><path class="ln" d="M16 162 L704 162"/><text class="t-s" x="16" y="182">Two screens loop adverts of 84 s and 36 s: when do they restart together?</text><rect class="n" x="16" y="192" width="150" height="40" rx="8"/><text class="t-l" x="91" y="218" text-anchor="middle">gcd(84, 36)</text><path class="ar" d="M166 212 L202 212"/><rect class="n" x="206" y="192" width="150" height="40" rx="8"/><text class="t-l" x="281" y="218" text-anchor="middle">gcd(36, 12)</text><text class="t-n" x="91" y="252" text-anchor="middle">84 = 2 × 36 + 12</text></g><g data-s="5"><path class="ar" d="M356 212 L392 212"/><rect class="n-ok" x="396" y="192" width="150" height="40" rx="8"/><text class="t-l" x="471" y="218" text-anchor="middle">gcd(12, 0)</text><text class="t-n" x="281" y="252" text-anchor="middle">36 = 3 × 12 + 0</text><text class="t-n" x="471" y="252" text-anchor="middle">gcd = 12</text></g><g data-s="6"><rect class="n-ok" x="574" y="192" width="130" height="40" rx="8"/><text class="t-l" x="639" y="218" text-anchor="middle">252 s</text><text class="t-n" x="639" y="252" text-anchor="middle">84 × 36 / 12</text><text class="t-s" x="639" y="270" text-anchor="middle">lcm: restart together</text></g><g data-s="7"><path class="ln" d="M16 290 L704 290"/><text class="t-s" x="16" y="312">Fast power 3¹³: 13 in binary is 1101; square the base each step, multiply when the bit is 1</text><rect class="n-ai" x="16" y="330" width="166" height="94" rx="8"/><text class="t-l" x="99" y="354" text-anchor="middle">e = 13</text><text class="t-n" x="99" y="374" text-anchor="middle">1101</text><text class="t-s" x="99" y="396" text-anchor="middle">bit 1: result = 3</text><text class="t-s" x="99" y="414" text-anchor="middle">base² → 9</text><rect class="n" x="190" y="330" width="166" height="94" rx="8"/><text class="t-l" x="273" y="354" text-anchor="middle">e = 6</text><text class="t-n" x="273" y="374" text-anchor="middle">0110</text><text class="t-s" x="273" y="396" text-anchor="middle">bit 0: skip</text><text class="t-s" x="273" y="414" text-anchor="middle">base² → 81</text><rect class="n-ai" x="364" y="330" width="166" height="94" rx="8"/><text class="t-l" x="447" y="354" text-anchor="middle">e = 3</text><text class="t-n" x="447" y="374" text-anchor="middle">0011</text><text class="t-s" x="447" y="396" text-anchor="middle">bit 1: result = 243</text><text class="t-s" x="447" y="414" text-anchor="middle">base² → 6561</text><rect class="n-ai" x="538" y="330" width="166" height="94" rx="8"/><text class="t-l" x="621" y="354" text-anchor="middle">e = 1</text><text class="t-n" x="621" y="374" text-anchor="middle">0001</text><text class="t-s" x="621" y="396" text-anchor="middle">bit 1: result = 1594323</text><text class="t-s" x="621" y="414" text-anchor="middle">base² → 43046721</text></g><g data-s="8"><text class="t-l" x="360" y="452" text-anchor="middle">3¹³ = 1594323 in 4 steps instead of 12 multiplications</text><text class="t-n" x="360" y="470" text-anchor="middle">exponent 10,000,000: multiply e times 546.9 ms · pow(3, e, MOD) 8 µs</text></g></svg>`, steps: ["Go's 64-bit integers: 19! and 20! still fit.", "21! does not fit, and Go silently wraps around to a negative number, with no error.", "Taking the remainder mod 10⁹ + 7 after every multiplication keeps every value small: 21! mod 1e9+7 = 72847302. That is why counting problems ask for the answer modulo 10⁹ + 7.", "Euclid's algorithm for two advert loops of 84 s and 36 s: 84 = 2 × 36 + 12, so gcd(84, 36) = gcd(36, 12).", "36 = 3 × 12 + 0, so gcd(36, 12) = gcd(12, 0) = 12. The number of steps grows with the digits, not the value.", "The screens restart together after lcm = 84 × 36 / 12 = 252 seconds.", "Fast power, 3¹³: 13 is 1101 in binary. Each step looks at the lowest bit: if it is 1, multiply the base into the result; then square the base. Results 3, 243, 1594323.", "Four steps instead of twelve multiplications. For an exponent of 10,000,000, multiplying e times took 546.9 ms; pow(3, e, MOD) took 8 µs."], cap: "Three real runs: Go's int64 overflowing at 21! and the mod 1e9+7 fix, Euclid's gcd(84, 36) = 12 giving lcm 252 s, and 3¹³ by square and multiply." },
      how: `<h4>Modular arithmetic rules</h4>
<p>"a mod m" is the remainder after dividing by m. Addition, subtraction and multiplication can be reduced at every step:</p>
<div class="formula">(a + b) mod m = ((a mod m) + (b mod m)) mod m      (a × b) mod m = ((a mod m) × (b mod m)) mod m</div>
<p>Subtraction: in Python <code>(a - b) % m</code> is never negative; in Go and Java it can be, so write <code>((a - b) % m + m) % m</code>. <b>Division does not work this way</b>: you multiply by the <b>modular inverse</b> instead (below).</p>
<p><b>Why 10<sup>9</sup> + 7?</b> It is prime (so inverses exist for every non-zero number), it fits in 32 bits, and the product of two such values fits in 64 bits.</p>
<h4>Fast power: square and multiply</h4>
<p>3<sup>13</sup>: write 13 in binary (1101). 3<sup>13</sup> = 3<sup>8</sup> × 3<sup>4</sup> × 3<sup>1</sup>. Square the base at each step and multiply it into the result when the current bit is 1. Real trace:</p>
<pre class="snip">13 in binary is 1101
e=13 (1101): lowest bit 1 -&gt; result *= base -&gt; result = 3
        base squared -&gt; 9, e -&gt; 6
e= 6 (0110): lowest bit 0 -&gt; skip
        base squared -&gt; 81, e -&gt; 3
e= 3 (0011): lowest bit 1 -&gt; result *= base -&gt; result = 243
        base squared -&gt; 6561, e -&gt; 1
e= 1 (0001): lowest bit 1 -&gt; result *= base -&gt; result = 1594323
        base squared -&gt; 43046721, e -&gt; 0</pre>
<p>Four steps instead of twelve multiplications. Measured against multiplying e times (Python's built-in three-argument <code>pow</code> does square-and-multiply):</p>
<div class="tbl"><table><thead><tr><th>Exponent</th><th>Multiply e times</th><th>Squarings needed (bits of e)</th><th>pow(3, e, MOD)</th></tr></thead><tbody><tr><td>100,000</td><td>8.7 ms</td><td>17</td><td>5 µs</td></tr><tr><td>1,000,000</td><td>68.9 ms</td><td>20</td><td>8 µs</td></tr><tr><td>10,000,000</td><td>546.9 ms</td><td>24</td><td>8 µs</td></tr></tbody></table></div>
<h4>Modular inverse and nCr mod p</h4>
<p>For a prime p, Fermat's little theorem says a<sup>p−1</sup> ≡ 1 (mod p), so a<sup>p−2</sup> is the inverse of a. Check: the inverse of 3 is 333333336, and 3 × 333333336 mod p = 1. With factorials and inverse factorials precomputed, <code>C(n, r) = n! × inv(r!) × inv((n−r)!) mod p</code> is three multiplications. Measured, checked against Python's exact <code>math.comb</code>:</p>
<div class="tbl"><table><thead><tr><th>Step</th><th>Time</th></tr></thead><tbody><tr><td>Precompute factorials and inverse factorials up to 10⁵ (mod p)</td><td>28.4 ms</td></tr><tr><td>101 queries C(10⁵, r) with the tables</td><td>54 µs</td></tr><tr><td>Same 101 values with exact <code>math.comb</code>, then % p</td><td>4.31 s</td></tr></tbody></table></div>
<p>The exact C(10<sup>5</sup>, 5 × 10<sup>4</sup>) has about 30101 digits; the table answer mod p is 149033233.</p>
<h4>Primes: the sieve of Eratosthenes</h4>
<p>To find all primes up to n, cross out multiples of each prime, starting from its square (smaller multiples were crossed out by smaller primes). O(n log log n), close to linear. Measured against testing each number by trial division up to its square root:</p>
<div class="tbl"><table><thead><tr><th>Primes up to</th><th>Count</th><th>Trial division up to √x</th><th>Sieve of Eratosthenes</th></tr></thead><tbody><tr><td>10,000</td><td>1,229</td><td>4.9 ms</td><td>401 µs</td></tr><tr><td>100,000</td><td>9,592</td><td>116.0 ms</td><td>3.3 ms</td></tr><tr><td>1,000,000</td><td>78,498</td><td>not run</td><td>33.1 ms</td></tr></tbody></table></div>`,
      deep: `<h4>Why Euclid is fast</h4>
<p>gcd(a, b) = gcd(b, a mod b), because any divisor of a and b also divides a − kb. Every two steps the larger number at least halves, so the number of steps is O(log min(a, b)). The worst case is consecutive Fibonacci numbers. lcm(a, b) = a / gcd(a, b) × b: divide first, so in fixed-size languages the intermediate value does not overflow.</p>
<h4>Fast power beyond numbers</h4>
<p>Square-and-multiply works for anything you can multiply associatively. Raising a 2 × 2 matrix to the n-th power gives the n-th Fibonacci number in O(log n) multiplications; the same trick computes any linear recurrence (like lesson 2's cricket count) for n = 10<sup>18</sup>, where even an O(n) loop is impossible.</p>
<h4>Inverses when the modulus is not prime</h4>
<p>Fermat needs a prime. For a general modulus m, an inverse of a exists only if gcd(a, m) = 1, and the <b>extended Euclidean algorithm</b> finds it (it returns x, y with ax + my = gcd). Python 3.8+ does it for you: <code>pow(a, -1, m)</code>.</p>
<h4>Checks interviewers like</h4>
<ul>
<li><b>Is n prime?</b> Trial division up to √n is O(√n), fine for one n ≤ 10<sup>12</sup>. Many queries up to 10<sup>6</sup>: sieve once.</li>
<li><b>Smallest prime factor sieve:</b> store, for each number, its smallest prime factor; then any number up to n factorises in O(log n) steps.</li>
<li><b>Integer square root:</b> <code>math.isqrt(n)</code>, exact. <code>int(n ** 0.5)</code> can be off by one for large n because of floating-point rounding.</li>
<li><b>Floating point:</b> never compare floats with <code>==</code>; compare with a tolerance, or keep values as integers (cents, not rupees with decimals).</li>
</ul>
<h4>Geometry basics: orientation and point in polygon</h4>
<p>Geometry questions are rare in interviews but do appear (NeetCode's Math &amp; Geometry section, geo features at work). Almost all of them rest on one formula.</p>
<p>The <b>cross product</b> of three points o, a, b is <code>(a.x − o.x)(b.y − o.y) − (a.y − o.y)(b.x − o.x)</code>. Its sign is the <b>orientation</b>: positive means o → a → b turns left (counter-clockwise), negative means it turns right, zero means the three points lie on one line. Real values: <code>cross((0,0), (4,0), (4,4)) = 16</code>, a left turn; <code>cross((0,0), (4,0), (8,0)) = 0</code>, collinear. With integer coordinates it uses only multiplication and subtraction: no division, no angles, no slopes (a slope breaks on vertical lines).</p>
<p><b>Keep it in integers.</b> Python integers are exact at any size; floats carry about 16 significant digits. In a real run, 100,000 almost-collinear triples with coordinates up to about 10<sup>9</sup> (millimetres across 1,000 km), whose exact cross product is −1, 0 or +1, the same formula in floats gave the <b>wrong sign 31,278 times</b>: the products are around 10<sup>17</sup> and the rounding error is larger than the answer. In Go or Java the same values overflow a 32-bit int, so use 64-bit (or 128-bit when coordinates reach 10<sup>9</sup> and you multiply two differences).</p>
<p><b>Point in polygon</b> by <b>ray casting</b>: send a ray from the point to the right and count how many edges it crosses; odd means inside. For each edge that straddles the point's horizontal line, the cross product's sign says whether the crossing is to the right, so this too needs no division. It agreed with the winding-number method (adding up the angles the polygon sweeps around the point) on 30,000 points in 300 random polygons. Points exactly on an edge need an explicit rule (check <code>cross == 0</code> and the bounding box first), which is the edge case interviewers ask about.</p>
<p>The same formula gives the convex hull (keep only left turns while scanning sorted points), segment intersection (each segment's endpoints lie on opposite sides of the other) and polygon area (the shoelace formula sums cross products). NeetCode's <b>Detect Squares</b> needs none of this: store point counts in a hash map, and for a query point try each stored point as the opposite corner of an axis-aligned square (same distance in x and y), multiplying the counts of the two remaining corners.</p>
<h4>Where these appear in questions</h4>
<p>Unique Paths (Q9) is a binomial coefficient, C(m + n − 2, m − 1). Counting problems with "mod 10<sup>9</sup> + 7" (Decode Ways variants, Climbing Stairs for large n). Water-jug problems ("can you measure exactly k litres with jugs of a and b?" iff k is a multiple of gcd(a, b) and k ≤ a + b). Rotating an array by k: gcd(n, k) cycles.</p>`,
      code: [{ t: "gcd, lcm, fast power, nCr mod p and a sieve, tested against Python's standard library", lang: "Python", src: String.raw`"""Maths toolkit for coding rounds: gcd/lcm, fast power, nCr mod p, sieve. Tested against the stdlib."""
import math
import random

MOD = 10**9 + 7


def gcd(a, b):
    while b:
        a, b = b, a % b                  # Euclid: gcd(a, b) = gcd(b, a mod b)
    return abs(a)


def lcm(a, b):
    return a // gcd(a, b) * b            # divide first to keep numbers small


def power(base, e, mod):
    result, base = 1, base % mod
    while e:
        if e & 1:                        # this bit of the exponent is set
            result = result * base % mod
        base = base * base % mod         # base^(2^k)
        e >>= 1
    return result


class Comb:
    """C(n, r) mod a prime p in O(1) per query after O(N) precomputation."""
    def __init__(self, N, p=MOD):
        self.p = p
        self.f = [1] * (N + 1)
        for i in range(1, N + 1):
            self.f[i] = self.f[i - 1] * i % p
        self.inv = [1] * (N + 1)
        self.inv[N] = power(self.f[N], p - 2, p)      # Fermat: a^(p-2) is 1/a mod p
        for i in range(N, 0, -1):
            self.inv[i - 1] = self.inv[i] * i % p

    def C(self, n, r):
        if r < 0 or r > n:
            return 0
        return self.f[n] * self.inv[r] % self.p * self.inv[n - r] % self.p


def sieve(n):
    is_p = bytearray([1]) * (n + 1)
    is_p[0:2] = b"\x00\x00"
    for i in range(2, math.isqrt(n) + 1):
        if is_p[i]:
            is_p[i * i::i] = bytearray(len(range(i * i, n + 1, i)))   # start at i*i
    return [i for i in range(n + 1) if is_p[i]]


if __name__ == "__main__":
    assert gcd(84, 36) == 12 and lcm(84, 36) == 252
    assert power(3, 13, MOD) == 1594323
    assert 3 * power(3, MOD - 2, MOD) % MOD == 1
    assert len(sieve(10**6)) == 78498 and sieve(1) == [] and sieve(2) == [2]
    cb = Comb(2000)
    rng = random.Random(9)
    for _ in range(3000):
        a, b = rng.randint(0, 10**12), rng.randint(0, 10**12)
        assert gcd(a, b) == math.gcd(a, b)
        assert power(a, b, MOD) == pow(a, b, MOD)
        n = rng.randint(0, 2000); r = rng.randint(-2, n + 2)
        assert cb.C(n, r) == (math.comb(n, r) % MOD if 0 <= r <= n else 0)
    print("maths: all tests passed, 3000 random checks against math.gcd, pow and math.comb")

# Output of a real run:
# maths: all tests passed, 3000 random checks against math.gcd, pow and math.comb` }, { t: "Cross product orientation (integers vs floats) and point in polygon (ray casting vs winding number) (geometry.py)", lang: "Python", src: String.raw`"""Geometry basics: orientation by integer cross product (and why floats get it wrong), point in polygon."""
import math
import random

random.seed(5)


def cross(o, a, b):
    """> 0: o -> a -> b turns left (counter-clockwise); < 0: right; 0: the three points are on one line."""
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])


def cross_float(o, a, b):
    o, a, b = [(float(x), float(y)) for x, y in (o, a, b)]
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])


def sign(x):
    return (x > 0) - (x < 0)


def on_segment(p, a, b):
    return cross(a, b, p) == 0 and min(a[0], b[0]) <= p[0] <= max(a[0], b[0]) and min(a[1], b[1]) <= p[1] <= max(a[1], b[1])


def inside_ray(p, poly):
    """Ray casting: count edges crossed by a ray going right from p. Odd = inside. Integer-only, no division."""
    x, y = p
    inside = False
    for i in range(len(poly)):
        a, b = poly[i], poly[(i + 1) % len(poly)]
        if (a[1] > y) != (b[1] > y):                     # edge straddles the horizontal line through p
            # crossing is to the right of p  <=>  sign test on cross product, oriented by edge direction
            c = cross(a, b, p)
            if (c > 0) == (b[1] > a[1]):
                inside = not inside
    return inside


def inside_winding(p, poly):
    """Reference: sum the signed angles seen from p; about 2*pi inside, about 0 outside."""
    total = 0.0
    for i in range(len(poly)):
        a, b = poly[i], poly[(i + 1) % len(poly)]
        total += math.atan2(cross(p, a, b), (a[0] - p[0]) * (b[0] - p[0]) + (a[1] - p[1]) * (b[1] - p[1]))
    return abs(total) > math.pi


def star_polygon(k, r):
    """A random simple polygon: k points at random radii, sorted by angle around the origin."""
    angs = sorted(random.uniform(0, 2 * math.pi) for _ in range(k))
    pts = []
    for t in angs:
        rad = random.uniform(r * 0.3, r)
        pts.append((round(rad * math.cos(t)), round(rad * math.sin(t))))
    return pts


def main():
    # 1. Orientation: triples where the exact cross product is -1, 0 or +1 (almost collinear),
    #    coordinates up to about 10^9 (say, millimetres across 1,000 km)
    def ext_gcd(x, y):
        if y == 0:
            return x, 1, 0
        g, u, v = ext_gcd(y, x % y)
        return g, v, u - (x // y) * v

    wrong = zero_missed = 0
    N = 100_000
    done = 0
    while done < N:
        dx, dy = random.randint(10 ** 7, 10 ** 8), random.randint(10 ** 7, 10 ** 8)
        g, u, v = ext_gcd(dx, dy)            # dx*u + dy*v = 1
        if g != 1:
            continue
        done += 1
        s = random.choice([-1, 0, 1])
        e = (-v * s, u * s)                  # cross(d, e) = dx*u*s + dy*v*s = s
        m = random.randint(2, 9)
        o = (random.randint(0, 10 ** 8), random.randint(0, 10 ** 8))
        a = (o[0] + dx, o[1] + dy)
        b = (o[0] + m * dx + e[0], o[1] + m * dy + e[1])
        exact, approx = sign(cross(o, a, b)), sign(cross_float(o, a, b))
        assert exact == s
        wrong += exact != approx
        zero_missed += exact == 0 and approx != 0
    print(f"orientation of {N:,} almost-collinear triples (exact cross product -1, 0 or +1), coordinates up to about 10^9:")
    print(f"  float cross product gave the wrong sign {wrong:,} times ({zero_missed:,} of them collinear points called a turn)")
    print(f"  Python int cross product: exact, 0 wrong")

    # 2. Point in polygon: ray casting vs winding number
    agree = inside_n = boundary = 0
    for _ in range(300):
        poly = star_polygon(random.randint(3, 12), 1000)
        for _ in range(100):
            p = (random.randint(-1000, 1000), random.randint(-1000, 1000))
            if any(on_segment(p, poly[i], poly[(i + 1) % len(poly)]) for i in range(len(poly))):
                boundary += 1
                continue                                 # boundary points need an explicit rule; skip them here
            a, b = inside_ray(p, poly), inside_winding(p, poly)
            assert a == b, (p, poly)
            agree += 1; inside_n += a
    print(f"\npoint in polygon: ray casting agrees with winding number on {agree:,} points"
          f" ({inside_n:,} inside) over 300 random polygons; {boundary} points on an edge handled separately")
    sq = [(0, 0), (4, 0), (4, 4), (0, 4)]
    print("  inside_ray((2, 2), square) =", inside_ray((2, 2), sq), " inside_ray((5, 2), square) =", inside_ray((5, 2), sq))
    print("  cross((0,0),(4,0),(4,4)) =", cross((0, 0), (4, 0), (4, 4)), "(left turn)",
          " cross((0,0),(4,0),(8,0)) =", cross((0, 0), (4, 0), (8, 0)), "(collinear)")


if __name__ == "__main__":
    main()

# Output of a real run:
# orientation of 100,000 almost-collinear triples (exact cross product -1, 0 or +1), coordinates up to about 10^9:
#   float cross product gave the wrong sign 31,278 times (0 of them collinear points called a turn)
#   Python int cross product: exact, 0 wrong
#
# point in polygon: ray casting agrees with winding number on 30,000 points (5,447 inside) over 300 random polygons; 0 points on an edge handled separately
#   inside_ray((2, 2), square) = True  inside_ray((5, 2), square) = False
#   cross((0,0),(4,0),(4,4)) = 16 (left turn)  cross((0,0),(4,0),(8,0)) = 0 (collinear)` }],
      prod: `<p>These tools show up quietly in backend systems: modular arithmetic in hashing and sharding (<code>hash(key) % N</code>, and why consistent hashing replaced it: Core 4, lesson 8), gcd in scheduling repeating jobs, fast modular exponentiation inside public-key cryptography such as RSA (you will never write that yourself; use a vetted library), and overflow bugs in any language with fixed-size integers. Money is the classic overflow-and-rounding trap: store amounts as integers in the smallest unit (paise, cents).</p>
<ul>
<li><b>Pitfall:</b> reducing only at the end. In Go, the product overflows long before you reach the final <code>% MOD</code>.</li>
<li><b>Pitfall:</b> dividing under a modulus. Multiply by the inverse instead.</li>
<li><b>Pitfall:</b> <code>int(n ** 0.5)</code> for large n; use <code>math.isqrt</code>.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I'll take everything mod 10⁹ + 7 after each multiplication so values stay below 10¹⁸ and fit in 64 bits. Since it's prime, division becomes multiplication by the inverse, a to the power p − 2, which fast power computes in about 30 squarings. With factorial tables precomputed once in O(n), each nCr is O(1)."</div>
<p><b>Next:</b> you have the patterns. The next lesson is about using them on a problem you have never seen, live, with someone watching.</p>`,
      quiz: [
        { q: "In Go, 21! computed in int64 printed a negative number. What happened?", o: ["Go raised an error that was ignored", "The product exceeded 2⁶³ − 1 and wrapped around silently; reducing mod p after each multiply avoids it", "Factorials of odd numbers are negative", "Go uses 32-bit integers"], a: 1, why: "Fixed-size signed integers wrap on overflow in Go, with no panic. 20! fits, 21! does not." },
        { q: "How many squarings does fast power need for e = 10,000,000?", o: ["10,000,000", "About 24, the number of bits of e", "About 3,162 (√e)", "1"], a: 1, why: "One squaring per bit of the exponent. The measured table shows 24 bits, and pow(3, e, MOD) took microseconds versus 547 ms for the loop." },
        { q: "You need (a / b) mod p for a prime p. What do you compute?", o: ["(a mod p) / (b mod p)", "a × b^(p−2) mod p, multiplying by b's modular inverse", "(a / b) rounded, then mod p", "It is impossible"], a: 1, why: "Division does not distribute over mod. Fermat's little theorem gives the inverse b^(p−2) when p is prime and b is not a multiple of p." },
        { q: "cross(o, a, b) = (a.x − o.x)(b.y − o.y) − (a.y − o.y)(b.x − o.x) is 0. What does that tell you?", o: ["o, a and b are on one line", "a and b are the same point", "The turn o → a → b is a right angle", "The points form a clockwise triangle"], a: 0, why: "The sign of the cross product is the orientation: positive is a left turn, negative a right turn, zero collinear. Computing it with integers avoids both division (vertical lines) and float rounding, which flipped the sign 31,278 times in 100,000 near-collinear cases with coordinates near 10^9." },
      ]
    },
    {
      t: "Facing an unseen problem and executing it live",
      zero: `<p>The last nine lessons gave you patterns. In the interview you get a problem you have not seen, 45 minutes, and someone watching. Here is a real run of the method on one: <b>"Given n, return the fewest perfect squares (1, 4, 9, 16, …) that add up to n."</b></p>
<p><b>1. Understand.</b> Examples by hand: 12 = 4 + 4 + 4, so 3; 13 = 4 + 9, so 2. Ask about limits (n up to 10<sup>4</sup>).</p>
<p><b>2. Brute force first.</b> Try every square as the first term and recurse on the rest. It is exponential, but obviously correct, and it becomes your test oracle.</p>
<p><b>3. A faster idea, then test it.</b> The tempting idea is "always take the largest square that fits". Instead of trusting it, compare it with the brute force on n = 1, 2, 3, …. The real output, last lines:</p>
<pre class="snip">n=9  brute=1  greedy=1  ok
n=10  brute=2  greedy=2  ok
n=11  brute=3  greedy=3  ok
n=12  brute=3  greedy=4  &lt;-- MISMATCH</pre>
<p>The greedy says 12 = 9 + 1 + 1 + 1 (4 squares); the brute force found 4 + 4 + 4 (3). It took seconds to find, and it is the same shape of failure as coin change with 1, 3, 4 in lesson 7.</p>
<p><b>4. Find the repeated work.</b> The brute force for 12 asks about 11, 8 and 3, and those ask about smaller numbers again: overlapping subproblems, so DP, exactly like coin change with the squares as coins. The table, cell by cell:</p>
<pre class="snip">dp[0] = 0
dp[ 1] = min(1+dp[0]=1) = 1
dp[ 2] = min(1+dp[1]=2) = 2
dp[ 3] = min(1+dp[2]=3) = 3
dp[ 4] = min(1+dp[3]=4, 1+dp[0]=1) = 1
dp[ 5] = min(1+dp[4]=2, 1+dp[1]=2) = 2
dp[ 6] = min(1+dp[5]=3, 1+dp[2]=3) = 3
dp[ 7] = min(1+dp[6]=4, 1+dp[3]=4) = 4
dp[ 8] = min(1+dp[7]=5, 1+dp[4]=2) = 2
dp[ 9] = min(1+dp[8]=3, 1+dp[5]=3, 1+dp[0]=1) = 1
dp[10] = min(1+dp[9]=2, 1+dp[6]=4, 1+dp[1]=2) = 2
dp[11] = min(1+dp[10]=3, 1+dp[7]=5, 1+dp[2]=3) = 3
dp[12] = min(1+dp[11]=4, 1+dp[8]=3, 1+dp[3]=4) = 3</pre>
<p><b>5. Measure and finish.</b></p>
<div class="tbl"><table><thead><tr><th>n</th><th>Answer</th><th>Brute-force calls</th><th>Brute time</th><th>Table time</th></tr></thead><tbody><tr><td>20</td><td>2</td><td>1,701</td><td>525 µs</td><td>12 µs</td></tr><tr><td>30</td><td>3</td><td>55,778</td><td>17.3 ms</td><td>16 µs</td></tr><tr><td>40</td><td>2</td><td>1,829,911</td><td>571.7 ms</td><td>25 µs</td></tr><tr><td>45</td><td>2</td><td>10,481,335</td><td>4.01 s</td><td>32 µs</td></tr></tbody></table></div>
<p>The table matched the brute force on 300 random n. Total: one wrong idea caught, one correct solution, complexity stated, all in a few minutes of code.</p>
<div class="callout key"><b>The idea in one line:</b> understand, brute force, look for repeated work or an order to exploit, optimise, and test every faster idea against the brute force before you trust it.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="Step-by-step routine on an unseen problem: fewest perfect squares summing to n"><g data-s="1"><rect class="n-ai" x="10" y="16" width="118" height="44" rx="8"/><text class="t-l" x="69" y="44" text-anchor="middle">Understand</text><text class="t-n" x="75" y="80" text-anchor="middle">12 = 4 + 4 + 4 → 3</text><text class="t-n" x="75" y="98" text-anchor="middle">13 = 4 + 9 → 2</text><text class="t-s" x="69" y="116" text-anchor="middle">ask: n up to 10⁴</text></g><g data-s="2"><path class="ar" d="M132 38 L150 38"/><rect class="n" x="154" y="16" width="118" height="44" rx="8"/><text class="t-l" x="213" y="44" text-anchor="middle">Brute force</text><text class="t-s" x="213" y="80" text-anchor="middle">every square as first</text><text class="t-s" x="213" y="96" text-anchor="middle">term, recurse on rest</text><text class="t-s" x="213" y="114" text-anchor="middle">slow, but correct</text></g><g data-s="3"><path class="ar" d="M276 38 L294 38"/><rect class="n" x="298" y="16" width="118" height="44" rx="8"/><text class="t-l" x="357" y="44" text-anchor="middle">Faster idea</text><text class="t-s" x="357" y="80" text-anchor="middle">largest square first?</text><text class="t-s" x="357" y="96" text-anchor="middle">do not trust it:</text><text class="t-s" x="357" y="114" text-anchor="middle">test vs brute force</text></g><g data-s="4"><rect class="n" x="16" y="140" width="330" height="24" rx="5"/><text class="t-m" x="28" y="156">n=9 brute=1 greedy=1 ok</text><rect class="n" x="16" y="170" width="330" height="24" rx="5"/><text class="t-m" x="28" y="186">n=10 brute=2 greedy=2 ok</text><rect class="n" x="16" y="200" width="330" height="24" rx="5"/><text class="t-m" x="28" y="216">n=11 brute=3 greedy=3 ok</text><rect class="n-warn" x="16" y="230" width="330" height="24" rx="5"/><text class="t-m" x="28" y="246">n=12 brute=3 greedy=4 MISMATCH</text><rect class="n-warn" x="370" y="140" width="334" height="114" rx="8"/><text class="t-l" x="537" y="170" text-anchor="middle">greedy: 9 + 1 + 1 + 1 = 4</text><text class="t-l" x="537" y="198" text-anchor="middle">brute: 4 + 4 + 4 = 3</text><text class="t-s" x="537" y="226" text-anchor="middle">same failure as coins 1, 3, 4 in lesson 7</text></g><g data-s="5"><path class="ar" d="M420 38 L438 38"/><rect class="n" x="442" y="16" width="118" height="44" rx="8"/><text class="t-l" x="501" y="44" text-anchor="middle">Find repeats</text><text class="t-s" x="501" y="80" text-anchor="middle">12 asks 11, 8, 3 …</text><text class="t-s" x="501" y="96" text-anchor="middle">overlapping: DP</text><text class="t-s" x="501" y="114" text-anchor="middle">squares are the coins</text><text class="t-m" x="45" y="292" text-anchor="middle">dp[0]</text><rect class="n" x="22" y="300" width="46" height="40" rx="6"/><text class="t-l" x="45" y="326" text-anchor="middle">0</text><text class="t-m" x="97" y="292" text-anchor="middle">dp[1]</text><rect class="n" x="74" y="300" width="46" height="40" rx="6"/><text class="t-l" x="97" y="326" text-anchor="middle">1</text><text class="t-m" x="149" y="292" text-anchor="middle">dp[2]</text><rect class="n" x="126" y="300" width="46" height="40" rx="6"/><text class="t-l" x="149" y="326" text-anchor="middle">2</text><text class="t-m" x="201" y="292" text-anchor="middle">dp[3]</text><rect class="n" x="178" y="300" width="46" height="40" rx="6"/><text class="t-l" x="201" y="326" text-anchor="middle">3</text><text class="t-m" x="253" y="292" text-anchor="middle">dp[4]</text><rect class="n" x="230" y="300" width="46" height="40" rx="6"/><text class="t-l" x="253" y="326" text-anchor="middle">1</text><text class="t-m" x="305" y="292" text-anchor="middle">dp[5]</text><rect class="n" x="282" y="300" width="46" height="40" rx="6"/><text class="t-l" x="305" y="326" text-anchor="middle">2</text><text class="t-m" x="357" y="292" text-anchor="middle">dp[6]</text><rect class="n" x="334" y="300" width="46" height="40" rx="6"/><text class="t-l" x="357" y="326" text-anchor="middle">3</text><text class="t-m" x="409" y="292" text-anchor="middle">dp[7]</text><rect class="n" x="386" y="300" width="46" height="40" rx="6"/><text class="t-l" x="409" y="326" text-anchor="middle">4</text><text class="t-m" x="461" y="292" text-anchor="middle">dp[8]</text><rect class="n" x="438" y="300" width="46" height="40" rx="6"/><text class="t-l" x="461" y="326" text-anchor="middle">2</text><text class="t-m" x="513" y="292" text-anchor="middle">dp[9]</text><rect class="n" x="490" y="300" width="46" height="40" rx="6"/><text class="t-l" x="513" y="326" text-anchor="middle">1</text><text class="t-m" x="565" y="292" text-anchor="middle">dp[10]</text><rect class="n" x="542" y="300" width="46" height="40" rx="6"/><text class="t-l" x="565" y="326" text-anchor="middle">2</text><text class="t-m" x="617" y="292" text-anchor="middle">dp[11]</text><rect class="n" x="594" y="300" width="46" height="40" rx="6"/><text class="t-l" x="617" y="326" text-anchor="middle">3</text></g><g data-s="6"><path class="ar" d="M617 342 C617 358 657 358 657 346"/><path class="ar" d="M461 342 C461 370 669 370 669 346"/><path class="ar" d="M201 342 C201 390 681 390 681 346"/><text class="t-m" x="669" y="292" text-anchor="middle">dp[12]</text><rect class="n-ok" x="646" y="300" width="46" height="40" rx="6"/><text class="t-l" x="669" y="326" text-anchor="middle">3</text><text class="t-n" x="420" y="412" text-anchor="middle">dp[12] = min(1+dp[11]=4, 1+dp[8]=3, 1+dp[3]=4) = 3</text></g><g data-s="7"><path class="ar" d="M564 38 L582 38"/><rect class="n-ok" x="586" y="16" width="118" height="44" rx="8"/><text class="t-l" x="645" y="44" text-anchor="middle">Measure</text><text class="t-s" x="645" y="80" text-anchor="middle">n = 45</text><text class="t-s" x="645" y="96" text-anchor="middle">brute 4.01 s</text><text class="t-s" x="645" y="114" text-anchor="middle">table 32 µs</text><rect class="n-ok" x="16" y="424" width="688" height="38" rx="8"/><text class="t" x="360" y="448" text-anchor="middle">n = 45: brute force 10,481,335 calls in 4.01 s, table 32 µs; the table matched the brute force on 300 random n</text></g></svg>`, steps: ["Unseen problem: the fewest perfect squares that add up to n. Step 1, understand it with examples by hand: 12 = 4 + 4 + 4 needs 3, 13 = 4 + 9 needs 2. Ask about limits.", "Step 2, brute force first: try every square as the first term and recurse on the rest. Slow, but obviously correct, so it becomes the test oracle.", "Step 3, a faster idea: always take the largest square that fits. Instead of trusting it, compare it with the brute force for n = 1, 2, 3, ….", "The real comparison: fine up to n = 11, then at n = 12 the greedy says 4 (9 + 1 + 1 + 1) and the brute force says 3 (4 + 4 + 4). Caught in seconds.", "Step 4, find repeated work: 12 asks about 11, 8 and 3, and those ask about smaller numbers again. That is DP, coin change with squares as coins: dp[0] = 0 up to dp[11] = 3.", "The last cell tries each square: dp[12] = min(1 + dp[11], 1 + dp[8], 1 + dp[3]) = min(4, 3, 4) = 3.", "Step 5, measure: at n = 45 the brute force made 10,481,335 calls in 4.01 s, the table took 32 µs, and it matched the brute force on 300 random n."], cap: "The lesson's real run of the routine: examples, brute force, a greedy idea caught by testing at n = 12, the DP table dp[0..12], and the measured speed-up." },
      how: `<h4>The routine, step by step</h4>
<ol>
<li><b>Restate and clarify (2–3 minutes).</b> Say the problem back in one sentence. Ask about input size, empty or negative inputs, duplicates, and what to return if there is no answer. The size tells you the target complexity: n ≤ 20 allows 2<sup>n</sup>; n ≤ 10<sup>3</sup> allows n²; n ≤ 10<sup>5</sup> needs about n log n; n ≤ 10<sup>4</sup> with a sum or amount suggests a DP over the amount.</li>
<li><b>Examples by hand (2 minutes).</b> One normal case and one edge case. Solving 12 by hand is what makes "4 + 4 + 4 beats 9 + 1 + 1 + 1" visible.</li>
<li><b>Brute force (3–5 minutes, out loud or in code).</b> State it and its cost. If you are stuck later, you still have a working answer.</li>
<li><b>Find the pattern.</b> Ask these in order: Is there a sorted order to exploit (two pointers, binary search, greedy)? Is a hash map enough? Does the brute force repeat subproblems (DP)? Is it a graph (BFS/DFS)? Must I list all answers (backtracking)? Is n tiny (bitmask)?</li>
<li><b>Agree the plan before coding.</b> "I'll use a table over 0..n, O(n√n). OK to code?" This avoids 15 minutes on the wrong idea.</li>
<li><b>Code in small, named pieces</b>, narrating decisions, not keystrokes: "dp[0] is 0; everything else starts at n, since n ones always works".</li>
<li><b>Test by hand, then edge cases.</b> Trace n = 12 through your code, as in the table above. Then 0, 1, a perfect square, the largest n.</li>
<li><b>State complexity and alternatives.</b> "O(n√n) time, O(n) space. BFS from n finds the answer level by level and can stop early."</li>
</ol>
<h4>When you are stuck</h4>
<ul>
<li><b>Solve a smaller version:</b> n = 1, 2, 3; one row of the grid; two strings of length 1.</li>
<li><b>Change one constraint:</b> what if the array were sorted? what if values were small? Often that relaxed version is the real solution with one extra step.</li>
<li><b>Work backwards from the answer:</b> "the last square used was k², so the rest is n − k²" is exactly the recurrence.</li>
<li><b>Say what you are trying.</b> Interviewers can only give hints to someone whose thinking they can see.</li>
</ul>
<p>The faster table version still ran in measurable time at scale:</p>
<div class="tbl"><table><thead><tr><th>n</th><th>Answer</th><th>Table time</th><th>≈ n·√n inner steps</th></tr></thead><tbody><tr><td>1,000</td><td>2</td><td>2.2 ms</td><td>31,622</td></tr><tr><td>10,000</td><td>1</td><td>75.1 ms</td><td>1,000,000</td></tr><tr><td>100,000</td><td>2</td><td>2.04 s</td><td>31,622,776</td></tr></tbody></table></div>`,
      deep: `<h4>What interviewers actually score</h4>
<p>Coding rounds are usually scored on a few signals (Core 1, lesson 1 covers this in full): <b>problem solving</b> (did you find a correct approach, and how much help did you need), <b>code</b> (correct, readable, idiomatic), <b>testing</b> (did you find your own bugs), and <b>communication</b> (could they follow you). A correct optimal solution with silence scores lower than a brute force plus clear reasoning that reaches the optimum with one hint.</p>
<h4>Python details that bite live</h4>
<ul>
<li><b>Recursion depth:</b> memoised recursion on n = 10<sup>4</sup> here stopped with <code>RecursionError: maximum recursion depth exceeded</code>. Say "in production I'd write this bottom-up", or write the table directly. <code>sys.setrecursionlimit</code> raises the limit but deep recursion can still crash the interpreter on its C stack.</li>
<li><b>Mutable default arguments:</b> <code>def f(x, seen=[])</code> shares one list across calls.</li>
<li><b>Copying 2-D lists:</b> <code>[[0] * n] * m</code> makes m references to the same row; use a comprehension.</li>
<li><b>Large output:</b> building a string with <code>+=</code> in a loop; use <code>"".join</code>.</li>
</ul>
<h4>Go details, if you code in Go</h4>
<p>No built-in big integers for <code>int</code> (lesson 9's wraparound); <code>min</code> and <code>max</code> are built in since Go 1.21; slices share their backing array, so appending to a sub-slice can overwrite the parent; maps have random iteration order, so sort keys before printing if the output must be stable. Go's verbosity costs time; Python is usually faster to write in a 45-minute round, and most interviewers accept either.</p>
<h4>Recovering from a wrong turn</h4>
<p>If a test fails late, do not patch blindly. Say "this fails for 12; let me see why", trace the failing case through your code, find the wrong assumption, and fix that. Interviewers watch how you debug as closely as how you code; a calm, systematic fix is a positive signal, not a failure.</p>
<h4>Using the remaining time</h4>
<p>Finished early? Offer the follow-ups yourself: "the space can drop to O(1) here", "if this were a stream", "if the input did not fit in memory". That turns spare minutes into senior signal.</p>
<h4>AI-assisted rounds: use the assistant, verify everything</h4>
<p>Some companies now allow an AI coding assistant in the interview. Meta, for example, piloted "AI-enabled" coding interviews in 2025, as reported by 404 Media and described from candidates' side by interviewing.io (secondary sources; the company's own rules are not public). The format varies, so ask the recruiter: which tool, whether it sees your whole file, whether you may run code, and how its use is scored.</p>
<p>What changes: problems tend to be bigger (several functions or files, closer to the practical round in lesson 12), and the score shifts towards <b>specifying</b> what you want, <b>splitting</b> the work, <b>checking</b> code you did not type and <b>explaining</b> it. What does not change: you are responsible for every line. A routine that works:</p>
<ol>
<li>Clarify the problem and write the plan yourself, out loud, before asking for anything.</li>
<li>Ask for small pieces with a precise specification: function signature, constraints, the boundary rules (is 11 to 11 an overlap?).</li>
<li>Read the suggestion aloud before running it, as you would a colleague's pull request.</li>
<li>Run the given examples, then a <b>stress test against a brute force you wrote yourself</b> (lesson 7), then one test at the size limit in the constraints.</li>
</ol>
<p>A worked example. The two suggestions below are <b>samples written for the course</b> (no model was run), typical of what assistants produce for Maximum Profit in Job Scheduling (lesson 6). The checks are real runs:</p>
<pre class="snip">suggestion 1 (bisect_left), problem's example 1: 70 (expected 120)
stress test vs brute force: 805 of 2000 random cases differ
smallest failing case: start=[5, 8] end=[8, 9] profit=[29, 43] -> suggested 43, brute force 72
after changing bisect_left to bisect_right: 0 of 2000 differ
suggestion 2 (top-down memo) on the three examples: [120, 150, 6] (expected [120, 150, 6])
suggestion 2 stress test: 0 of 2000 differ
suggestion 2 at n = 50,000: RecursionError: maximum recursion depth exceeded (limit 1000)
bottom-up version at n = 50,000: 246,590,827</pre>
<p>Each check caught a different kind of error. The examples caught the boundary bug, and the stress test reduced it to a two-job case you can explain in one sentence (a job ending at 8 and one starting at 8 do not overlap). The second suggestion was correct on every small input and still failed: it recursed 50,000 levels deep, which only the size-limit test showed.</p>
<p><b>Pitfalls:</b> asking the same assistant for the brute force (it may share the misunderstanding; a brute force is short, so write it yourself); pasting the whole problem and accepting the first answer; staying silent while the assistant types. Interviewers in these rounds watch how precisely you ask, how fast you catch wrong code, and whether you can explain the result line by line.</p>`,
      code: [{ t: "The live flow in code: brute force, a greedy caught by a stress test, the table and a BFS cross-check", lang: "Python", src: String.raw`"""The live-coding flow on an unseen problem: fewest perfect squares summing to n (LeetCode 279).
Write brute force first, stress-test every faster idea against it, keep the one that survives."""
import math
import random
from collections import deque


def brute(n):                            # step 1: obviously correct, exponential
    if n == 0:
        return 0
    return min(1 + brute(n - k * k) for k in range(1, math.isqrt(n) + 1))


def greedy(n):                           # step 2: tempting idea, largest square first
    c = 0
    while n:
        n -= math.isqrt(n) ** 2
        c += 1
    return c


def num_squares(n):                      # step 3: table, O(n * sqrt(n)) time, O(n) space
    dp = [0] + [n] * n
    squares = [k * k for k in range(1, math.isqrt(n) + 1)]
    for x in range(1, n + 1):
        for s in squares:
            if s > x:
                break
            if dp[x - s] + 1 < dp[x]:
                dp[x] = dp[x - s] + 1
    return dp[n]


def num_squares_bfs(n):                  # alternative: BFS, stops at the first level reaching 0
    seen, q = {n}, deque([(n, 0)])
    while q:
        x, d = q.popleft()
        if x == 0:
            return d
        for k in range(1, math.isqrt(x) + 1):
            y = x - k * k
            if y not in seen:
                seen.add(y)
                q.append((y, d + 1))


def first_mismatch(f, g, ns):
    for n in ns:
        if f(n) != g(n):
            return n, f(n), g(n)
    return None


if __name__ == "__main__":
    assert first_mismatch(greedy, brute, range(0, 40)) == (12, 4, 3)    # 9+1+1+1 vs 4+4+4
    assert first_mismatch(num_squares, brute, range(0, 40)) is None
    rng = random.Random(10)
    for _ in range(500):
        n = rng.randint(0, 2000)
        assert num_squares(n) == num_squares_bfs(n)
    assert num_squares(12) == 3 and num_squares(13) == 2 and num_squares(1) == 1 and num_squares(0) == 0
    print("greedy fails first at n = 12; table matches brute force for n < 40 and BFS on 500 random n")

# Output of a real run:
# greedy fails first at n = 12; table matches brute force for n < 40 and BFS on 500 random n` }],
      prod: `<p>The same routine is how you handle an unfamiliar bug or design at work: restate the problem, get a slow but certain answer (a reproduction, a reference implementation), then optimise and keep comparing against the reference. Stress testing against a simple implementation is also how teams verify performance rewrites before shipping them.</p>
<div class="tbl"><table><thead><tr><th>Minute</th><th>What you are doing</th><th>What you say</th></tr></thead><tbody>
<tr><td>0–5</td><td>Restate, clarify, examples</td><td>"So given n, the fewest squares summing to n. n up to 10⁴? 12 gives 3."</td></tr>
<tr><td>5–10</td><td>Brute force, then the idea</td><td>"Brute force tries every first square. It repeats subproblems, so a table over 0..n."</td></tr>
<tr><td>10–30</td><td>Code</td><td>Decisions only: base case, loop bounds, why.</td></tr>
<tr><td>30–40</td><td>Test and fix</td><td>"Tracing 12… dp[12] is 3. Edge cases: 0, 1, a perfect square."</td></tr>
<tr><td>40–45</td><td>Complexity, follow-ups, questions</td><td>"O(n√n) time, O(n) space; BFS could stop early."</td></tr>
</tbody></table></div>
<p>These minute ranges are a common shape for a 45-minute round, not a rule; some rounds have two smaller problems.</p>
<div class="say"><b>Say it in an interview:</b> "Before optimising I want a correct baseline: try every square as the first term and recurse. My first faster idea is largest-square-first, but 12 breaks it: greedy gives 9 + 1 + 1 + 1, the answer is 4 + 4 + 4. Since the recursion repeats subproblems, I'll fill a table over 0..n: O(n√n) time, O(n) space."</div>
<p><b>Next:</b> turning all of this into a plan you can follow for eight weeks.</p>`,
      quiz: [
        { q: "Why write the brute force before the optimised solution?", o: ["Interviewers require it", "It gives a correct answer to fall back on and a test oracle: a faster idea can be checked against it, as the greedy was at n = 12", "It is always fast enough", "It uses less memory"], a: 1, why: "A brute force turns 'I think this greedy works' into a test you can run. Here it exposed the greedy at the twelfth input." },
        { q: "Constraints say n ≤ 10⁵. Which complexity are you aiming for?", o: ["O(2ⁿ)", "O(n²)", "About O(n log n) or O(n)", "O(n³)"], a: 2, why: "10⁵ squared is 10¹⁰ operations, far too slow; n log n is about 1.7 × 10⁶." },
        { q: "In an AI-assisted round, the assistant's solution passes all three given examples. What should you do next?", o: ["Submit: the examples pass", "Ask the assistant whether it is correct", "Stress-test it against a brute force you wrote yourself, then run one input at the size limit", "Rewrite it from scratch without the assistant"], a: 2, why: "In the module's run, a memoised suggestion passed all examples and 2,000 random tests, then failed at n = 50,000 with RecursionError. An independent brute force and a size-limit test catch what examples cannot." },
        { q: "A late test fails. What is the strongest response?", o: ["Change things until the test passes", "Say what fails, trace that input through the code, find the wrong assumption, fix it", "Rewrite the solution from scratch", "Explain that the test case is unusual"], a: 1, why: "Systematic debugging out loud is itself a scored signal. Random patching hides the real bug." }
      ]
    },
    {
      t: "An 8-week practice plan: spaced re-solving, mocks, and a log",
      zero: `<p>The last lesson was about one problem in one round. This one is about getting ready for many. Core 1 to Core 3 contain 58 problems. A small script (in the code below, simplified) turned them into a calendar: two new problems each weekday, and each problem <b>re-solved from a blank file</b> 3, 10 and 24 days after the first solve. The first two weeks it produced for a sample start date, Monday 4 January (run the script with your own date):</p>
<pre class="snip">Mon 04 Jan | new: LC 1 Two Sum; LC 49 Group Anagrams | re-solve: -
Tue 05 Jan | new: LC 347 Top K Frequent Elements; LC 238 Product of Array Except Self | re-solve: -
Wed 06 Jan | new: LC 128 Longest Consecutive Sequence; LC 15 3Sum | re-solve: -
Thu 07 Jan | new: LC 11 Container With Most Water; LC 42 Trapping Rain Water | re-solve: LC 1 Two Sum; LC 49 Group Anagrams
Fri 08 Jan | new: LC 3 Longest Substring Without Repeating Characters; LC 76 Minimum Window Substring | re-solve: LC 347 Top K Frequent Elements; LC 238 Product of Array Except Self
Sat 09 Jan | new: - | re-solve: LC 128 Longest Consecutive Sequence; LC 15 3Sum
Sun 10 Jan | new: - | re-solve: LC 11 Container With Most Water; LC 42 Trapping Rain Water
Mon 11 Jan | new: LC 560 Subarray Sum Equals K; LC 33 Search in Rotated Sorted Array | re-solve: LC 3 Longest Substring Without Repeating Characters; LC 76 Minimum Window Substring
Tue 12 Jan | new: LC 875 Koko Eating Bananas; LC 20 Valid Parentheses | re-solve: -
Wed 13 Jan | new: LC 739 Daily Temperatures; LC 84 Largest Rectangle in Histogram | re-solve: -
Thu 14 Jan | new: LC 56 Merge Intervals; LC 253 Meeting Rooms II | re-solve: LC 1 Two Sum; LC 49 Group Anagrams; LC 560 Subarray Sum Equals K; LC 33 Search in Rotated Sorted Array
Fri 15 Jan | new: LC 239 Sliding Window Maximum; LC 271 Encode and Decode Strings | re-solve: LC 347 Top K Frequent Elements; LC 238 Product of Array Except Self; LC 875 Koko Eating Bananas; LC 20 Valid Parentheses
Sat 16 Jan | new: - | re-solve: LC 128 Longest Consecutive Sequence; LC 15 3Sum; LC 739 Daily Temperatures; LC 84 Largest Rectangle in Histogram
Sun 17 Jan | new: - | re-solve: LC 11 Container With Most Water; LC 42 Trapping Rain Water; LC 56 Merge Intervals; LC 253 Meeting Rooms II</pre>
<p>All eight weeks, with how many re-solves fall in each:</p>
<div class="tbl"><table><thead><tr><th>Week</th><th>Module</th><th>New problems</th><th>Re-solves due</th><th>New problems this week</th></tr></thead><tbody><tr><td>Week 1 (from 04 Jan)</td><td>Core 1</td><td>10</td><td>8</td><td>LC 1 Two Sum; LC 49 Group Anagrams; LC 347 Top K Frequent Elements; LC 238 Product of Array Except Self; LC 128 Longest Consecutive Sequence; LC 15 3Sum; LC 11 Container With Most Water; LC 42 Trapping Rain Water; LC 3 Longest Substring Without Repeating Characters; LC 76 Minimum Window Substring</td></tr><tr><td>Week 2 (from 11 Jan)</td><td>Core 1</td><td>10</td><td>18</td><td>LC 560 Subarray Sum Equals K; LC 33 Search in Rotated Sorted Array; LC 875 Koko Eating Bananas; LC 20 Valid Parentheses; LC 739 Daily Temperatures; LC 84 Largest Rectangle in Histogram; LC 56 Merge Intervals; LC 253 Meeting Rooms II; LC 239 Sliding Window Maximum; LC 271 Encode and Decode Strings</td></tr><tr><td>Week 3 (from 18 Jan)</td><td>Core 2</td><td>10</td><td>20</td><td>LC 206 Reverse Linked List; LC 141 / 142 Linked List Cycle I and II; LC 23 Merge k Sorted Lists; LC 146 LRU Cache; LC 104 Maximum Depth / 543 Diameter of Binary Tree; LC 98 Validate Binary Search Tree; LC 236 / 235 Lowest Common Ancestor; LC 102 Binary Tree Level Order Traversal; LC 297 Serialize and Deserialize Binary Tree; LC 215 Kth Largest Element in an Array</td></tr><tr><td>Week 4 (from 25 Jan)</td><td>Core 2, Core 3</td><td>10</td><td>28</td><td>LC 295 Find Median from Data Stream; LC 200 Number of Islands; LC 133 Clone Graph; LC 207 / 210 Course Schedule I and II; LC 994 Rotting Oranges; LC 743 Network Delay Time; LC 684 Redundant Connection; LC 208 Implement Trie / 212 Word Search II; LC 127 Word Ladder; LC 70 Climbing Stairs</td></tr><tr><td>Week 5 (from 01 Feb)</td><td>Core 3</td><td>10</td><td>30</td><td>LC 198 House Robber &amp; 213 House Robber II; LC 322 Coin Change; LC 300 Longest Increasing Subsequence; LC 1143 Longest Common Subsequence; LC 72 Edit Distance; LC 416 Partition Equal Subset Sum; LC 139 Word Break; LC 62 Unique Paths &amp; 63 Unique Paths II; LC 91 Decode Ways; LC 78 Subsets</td></tr><tr><td>Week 6 (from 08 Feb)</td><td>Core 3</td><td>8</td><td>30</td><td>LC 46 Permutations &amp; 47 Permutations II; LC 39 Combination Sum; LC 51 N-Queens; LC 55 Jump Game &amp; 45 Jump Game II; LC 621 Task Scheduler; LC 136 Single Number &amp; 338 Counting Bits; LC 152 Maximum Product Subarray; LC 5 Longest Palindromic Substring</td></tr><tr><td>Week 7 (from 15 Feb)</td><td>none</td><td>0</td><td>20</td><td>Mixed timed sets and mocks (see text)</td></tr><tr><td>Week 8 (from 22 Feb)</td><td>none</td><td>0</td><td>10</td><td>Mixed timed sets and mocks (see text)</td></tr></tbody></table></div>
<p>New problems end on Thu 11 Feb; weeks 7 and 8 are for timed mixed sets and mock interviews. The busiest day (Thu 28 Jan) has 8 items: 2 new problems and the rest re-solves. In total that is 58 first solves and 164 re-solves.</p>
<p><b>Spaced re-solving</b> means coming back to a problem after growing gaps, from memory and without looking at your old code. The aim is to remember the <i>idea</i> ("ends-here DP", "sort then break") well enough to rebuild the code in a new situation. Reading a solution feels like learning; rebuilding it is what you need in the interview.</p>
<div class="callout key"><b>The idea in one line:</b> a fixed calendar, every problem solved once and re-solved from scratch three times, a log of what went wrong, and mock interviews at the end.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="Step-by-step practice plan: spaced re-solves of one problem, then new problems and re-solves per week"><g data-s="1"><use href="#i-stack" x="20" y="14" width="40" height="40" class="ico"/><text class="t-l" x="70" y="32">58 problems</text><text class="t-s" x="70" y="50">Core 1 to Core 3</text><path class="ar" d="M206 34 L246 34"/><use href="#i-gear" x="252" y="14" width="40" height="40" class="ico-ai"/><text class="t-l" x="300" y="32">script</text><text class="t-s" x="300" y="50">a calendar</text><path class="ar" d="M372 34 L412 34"/><rect class="n-ai" x="416" y="10" width="288" height="48" rx="8"/><text class="t-l" x="560" y="32" text-anchor="middle">2 new per weekday</text><text class="t-n" x="560" y="50" text-anchor="middle">re-solve after 3, 10, 24 days</text></g><g data-s="2"><text class="t-b" x="16" y="104">Follow one problem: LC 1 Two Sum</text><circle class="n-ai" cx="100" cy="150" r="9"/><text class="t-n" x="100" y="132" text-anchor="middle">day 0</text><text class="t-l" x="100" y="180" text-anchor="middle">Mon 04 Jan</text><text class="t-s" x="100" y="198" text-anchor="middle">first solve</text></g><g data-s="3"><path class="ar" d="M112 150 L256 150"/><circle class="n-ok" cx="270" cy="150" r="9"/><text class="t-n" x="270" y="132" text-anchor="middle">+3 days</text><text class="t-l" x="270" y="180" text-anchor="middle">Thu 07 Jan</text><text class="t-s" x="270" y="198" text-anchor="middle">re-solve 1, blank file</text></g><g data-s="4"><path class="ar" d="M282 150 L436 150"/><path class="ar" d="M462 150 L616 150"/><circle class="n-ok" cx="450" cy="150" r="9"/><text class="t-n" x="450" y="132" text-anchor="middle">+10 days</text><text class="t-l" x="450" y="180" text-anchor="middle">Thu 14 Jan</text><text class="t-s" x="450" y="198" text-anchor="middle">re-solve 2</text><circle class="n-ok" cx="630" cy="150" r="9"/><text class="t-n" x="630" y="132" text-anchor="middle">+24 days</text><text class="t-l" x="630" y="180" text-anchor="middle">Thu 28 Jan</text><text class="t-s" x="630" y="198" text-anchor="middle">re-solve 3</text></g><g data-s="5"><path class="ln" d="M16 222 L704 222"/><text class="t-s" x="16" y="244">all 8 weeks:</text><rect class="bar-ai" x="110" y="234" width="14" height="12" rx="2"/><text class="t-s" x="130" y="244">new problems</text><rect class="bar-ok" x="222" y="234" width="14" height="12" rx="2"/><text class="t-s" x="242" y="244">re-solves due</text><rect class="bar-ai" x="42" y="356" width="26" height="36"/><text class="t-s" x="55" y="351" text-anchor="middle">10</text><rect class="bar-ok" x="72" y="363.2" width="26" height="28.8"/><text class="t-s" x="85" y="358.2" text-anchor="middle">8</text><text class="t-m" x="70" y="408" text-anchor="middle">week 1</text><rect class="bar-ai" x="122" y="356" width="26" height="36"/><text class="t-s" x="135" y="351" text-anchor="middle">10</text><rect class="bar-ok" x="152" y="327.2" width="26" height="64.8"/><text class="t-s" x="165" y="322.2" text-anchor="middle">18</text><text class="t-m" x="150" y="408" text-anchor="middle">week 2</text><rect class="bar-ai" x="202" y="356" width="26" height="36"/><text class="t-s" x="215" y="351" text-anchor="middle">10</text><rect class="bar-ok" x="232" y="320" width="26" height="72"/><text class="t-s" x="245" y="315" text-anchor="middle">20</text><text class="t-m" x="230" y="408" text-anchor="middle">week 3</text><rect class="bar-ai" x="282" y="356" width="26" height="36"/><text class="t-s" x="295" y="351" text-anchor="middle">10</text><rect class="bar-ok" x="312" y="291.2" width="26" height="100.8"/><text class="t-s" x="325" y="286.2" text-anchor="middle">28</text><text class="t-m" x="310" y="408" text-anchor="middle">week 4</text><rect class="bar-ai" x="362" y="356" width="26" height="36"/><text class="t-s" x="375" y="351" text-anchor="middle">10</text><rect class="bar-ok" x="392" y="284" width="26" height="108"/><text class="t-s" x="405" y="279" text-anchor="middle">30</text><text class="t-m" x="390" y="408" text-anchor="middle">week 5</text><rect class="bar-ai" x="442" y="363.2" width="26" height="28.8"/><text class="t-s" x="455" y="358.2" text-anchor="middle">8</text><rect class="bar-ok" x="472" y="284" width="26" height="108"/><text class="t-s" x="485" y="279" text-anchor="middle">30</text><text class="t-m" x="470" y="408" text-anchor="middle">week 6</text><rect class="bar-ai" x="522" y="391" width="26" height="1"/><text class="t-s" x="535" y="386" text-anchor="middle">0</text><rect class="bar-ok" x="552" y="320" width="26" height="72"/><text class="t-s" x="565" y="315" text-anchor="middle">20</text><text class="t-m" x="550" y="408" text-anchor="middle">week 7</text><rect class="bar-ai" x="602" y="391" width="26" height="1"/><text class="t-s" x="615" y="386" text-anchor="middle">0</text><rect class="bar-ok" x="632" y="356" width="26" height="36"/><text class="t-s" x="645" y="351" text-anchor="middle">10</text><text class="t-m" x="630" y="408" text-anchor="middle">week 8</text></g><g data-s="6"><path class="ln" d="M514 290 L514 282 L666 282 L666 290"/><text class="t-n" x="590" y="274" text-anchor="middle">timed mixed sets + mocks</text></g><g data-s="7"><rect class="n-ok" x="16" y="418" width="688" height="44" rx="8"/><text class="t-l" x="360" y="438" text-anchor="middle">58 first solves + 164 re-solves</text><text class="t-s" x="360" y="454" text-anchor="middle">plus a log: one line per attempt, with the one thing that went wrong</text></g></svg>`, steps: ["Core 1 to Core 3 have 58 problems. A small script turns them into a calendar: two new problems each weekday, and each one re-solved later.", "Follow one problem. LC 1 Two Sum is first solved on Mon 04 Jan.", "3 days later, Thu 07 Jan, it comes back as a re-solve: rebuilt from a blank file, without looking at the old code.", "Then again after 10 days (Thu 14 Jan) and 24 days (Thu 28 Jan). The gaps grow, so each review comes just before you would forget.", "Across all 8 weeks: 10 new problems a week (8 in week 6) while re-solves pile up, 30 a week by weeks 5 and 6.", "New problems end in week 6. Weeks 7 and 8 have no new topics: timed mixed sets and mock interviews, while re-solves continue.", "In total: 58 first solves and 164 re-solves, plus a log of what went wrong in each attempt."], cap: "The script's real calendar: one problem's re-solves at +3, +10 and +24 days, then new problems and re-solves due in each of the 8 weeks." },
      how: `<h4>A practice session, step by step</h4>
<ol>
<li><b>Set a timer:</b> 25 minutes for a medium problem, 40 for a hard one. Use the routine from lesson 10 out loud, even alone.</li>
<li><b>If stuck at the timer,</b> read only the approach (one paragraph of the answer in this course), close it, and write the code yourself.</li>
<li><b>Test like an interview:</b> the examples, two edge cases, and, for DP or greedy problems, a 10-line brute force with a random comparison (every question in this module shows one).</li>
<li><b>Write one log line</b> (below), then schedule the re-solves.</li>
</ol>
<h4>The log</h4>
<p>One row per attempt. Columns: date, problem, pattern, minutes, solved alone (yes / with approach / no), and <b>the one thing that went wrong</b>. The last column is the point. After a few weeks it shows your personal weak spots: "off-by-one in table size", "forgot the copy in backtracking", "greedy without proof". Re-read it before every mock.</p>
<h4>What each week is for</h4>
<ul>
<li><b>Weeks 1–2 (Core 1):</b> arrays, hashing, two pointers, windows, prefix sums, binary search, stacks, intervals, strings. These appear most often in first rounds and online assessments.</li>
<li><b>Weeks 3–4 (Core 2):</b> linked lists, trees, heaps, graphs, topological sort, union-find, shortest paths, tries.</li>
<li><b>Weeks 4–6 (Core 3):</b> backtracking, DP, greedy, bits. DP needs the most re-solving: expect the second attempt to still be hard.</li>
<li><b>Week 7:</b> mixed timed sets of two problems in 45 minutes, chosen from the log's "no" and "with approach" rows. No new topics.</li>
<li><b>Week 8:</b> at least three mock interviews with another person (a colleague, a friend preparing too, or a paid mock service), each followed by an hour of fixing what it exposed. Keep re-solving.</li>
</ul>
<h4>How much time it takes</h4>
<p>Our estimate, not a measurement: a new medium problem with testing and logging takes 30–45 minutes, a re-solve 15–25. Two new problems plus the day's re-solves is roughly 1.5–2.5 hours on a weekday. If that does not fit, set <code>new_per_weekday=1</code> in the script; the plan stretches to about 12 weeks with the same structure.</p>`,
      deep: `<h4>Why re-solve instead of solving more new problems</h4>
<p>Interviews rarely give you a problem you have seen. They give you one that uses a pattern you have seen, in a new disguise. Re-solving from a blank file trains recall of the pattern under time pressure; a fourth new problem on the same pattern often teaches less than re-solving the first one a week later. The gaps (3, 10, 24 days) are a reasonable choice, not a magic formula: the principle, from spacing research in learning science, is that reviews just before you would forget are the most effective. Adjust them if a problem keeps failing (shorten) or is trivial (drop the last review).</p>
<h4>Choosing extra problems</h4>
<p>The 58 problems here cover the main patterns. If you want more, pick by pattern, not by count: two or three more per pattern you logged as weak. Curated public lists such as NeetCode 150 are ordered by pattern, which makes this easy. Questions 21 to 25 of this module (state-machine DP, weighted intervals, regex matching, tree DP, a thread-safe queue) are good first extras for week 7. Avoid grinding hundreds of random problems; without the log and re-solves, most of them are forgotten.</p>
<h4>Mock interviews</h4>
<p>A mock is the only practice for the parts of a round that solo practice cannot cover: thinking aloud while someone watches, taking hints, and managing the clock. Ask your mock interviewer to score you on the four signals from lesson 10 (problem solving, code, testing, communication) and to tell you the one thing that would most change the outcome. Record the session if both agree, and watch the first five minutes back: most people discover they skip clarifying questions.</p>
<h4>Online assessments</h4>
<p>Many companies start with a timed online test (FDE track, stage 4, lesson 2 covers them). The same skills apply, with two differences: hidden test cases punish missed edge cases, and there is nobody to give hints. Practise at least two timed sets in week 7 under those rules: no notes, fixed time, submit once.</p>
<h4>When to stop and reset</h4>
<p>If your log shows the same failure three times (for example "wrong DP state"), stop adding new problems for two days and redo the lesson for that pattern, then re-solve its questions. Plans fail by marching on while the same gap stays open.</p>`,
      code: [{ t: "The scheduling logic used for the calendar above, as a small tested function", lang: "Python", src: String.raw`"""Spaced re-solving: each problem is solved once, then re-solved from a blank file after fixed gaps."""
import datetime as dt
from collections import defaultdict


def schedule(problems, start, new_per_weekday=2, gaps=(3, 10, 24), weeks=8):
    end = start + dt.timedelta(days=7 * weeks - 1)
    plan = defaultdict(lambda: {"new": [], "re-solve": []})
    day, queue = start, list(problems)
    while queue and day <= end:
        if day.weekday() < 5:                          # Monday to Friday
            for _ in range(new_per_weekday):
                if queue:
                    p = queue.pop(0)
                    plan[day]["new"].append(p)
                    for g in gaps:
                        if day + dt.timedelta(days=g) <= end:
                            plan[day + dt.timedelta(days=g)]["re-solve"].append(p)
        day += dt.timedelta(days=1)
    return dict(plan)


if __name__ == "__main__":
    start = dt.date(2027, 1, 4)                        # a Monday
    plan = schedule(["LC 70", "LC 198", "LC 322", "LC 300"], start)
    assert plan[start]["new"] == ["LC 70", "LC 198"]
    assert plan[start + dt.timedelta(days=3)]["re-solve"] == ["LC 70", "LC 198"]
    assert plan[start + dt.timedelta(days=10)]["re-solve"] == ["LC 70", "LC 198"]
    assert plan[start + dt.timedelta(days=1)]["new"] == ["LC 322", "LC 300"]
    for d in sorted(plan):
        print(d.strftime("%a %d %b"), plan[d])

# Output of a real run:
# Mon 04 Jan {'new': ['LC 70', 'LC 198'], 're-solve': []}
# Tue 05 Jan {'new': ['LC 322', 'LC 300'], 're-solve': []}
# Thu 07 Jan {'new': [], 're-solve': ['LC 70', 'LC 198']}
# Fri 08 Jan {'new': [], 're-solve': ['LC 322', 'LC 300']}
# Thu 14 Jan {'new': [], 're-solve': ['LC 70', 'LC 198']}
# Fri 15 Jan {'new': [], 're-solve': ['LC 322', 'LC 300']}
# Thu 28 Jan {'new': [], 're-solve': ['LC 70', 'LC 198']}
# Fri 29 Jan {'new': [], 're-solve': ['LC 322', 'LC 300']}` }],
      prod: `<p>Treat preparation like a small project at work: a plan, a tracker, a weekly review, and a definition of done. Done here means: every one of the 58 problems solved at least once alone within its time limit, every DP and greedy problem re-solved twice, three mock interviews completed with written feedback, and a log you can summarise as "my three most common mistakes and what I now do about them".</p>
<ul>
<li><b>Pitfall:</b> reading solutions instead of writing them. It feels productive and transfers poorly.</li>
<li><b>Pitfall:</b> skipping weeks 7–8 to cover more topics. Timed practice and mocks are where solo skill becomes interview skill.</li>
<li><b>Pitfall:</b> no rest days. The calendar already uses weekends only for re-solves; keep at least one day a week free.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> (when asked how you prepared) "I worked by pattern, about 60 core problems, and re-solved each from scratch at growing intervals. I kept a log of what went wrong, which showed me that most of my mistakes were in defining DP states and in edge cases, so I added a habit: write the state in words and test an empty and a one-element input before saying I'm done."</div>
<p><b>Next:</b> a different kind of round. Instead of one algorithm problem, you build one small system and the interviewer keeps adding requirements: the practical round.</p>`,
      quiz: [
        { q: "What does 're-solve from a blank file' practise that re-reading a solution does not?", o: ["Typing speed", "Recalling and rebuilding the idea under time pressure, which is what the interview asks for", "Memorising the exact code", "Nothing; they are equivalent"], a: 1, why: "Recognising a solution is much easier than producing it. Rebuilding it from the pattern is the skill that transfers to a new problem." },
        { q: "Your log shows 'wrong DP state' three times in a week. What does the plan say to do?", o: ["Do more new DP problems", "Pause new problems briefly, redo the lesson for that pattern, and re-solve its questions", "Skip DP", "Move straight to mock interviews"], a: 1, why: "A repeated failure means a gap in the pattern, not a lack of problems. Close the gap, then continue." },
        { q: "Why are weeks 7 and 8 kept free of new topics?", o: ["To rest", "For timed mixed sets and mock interviews: practising the round itself (clock, talking, hints) with the patterns already learned", "Because there are no more problems", "To read solutions"], a: 1, why: "Solo practice builds pattern knowledge; timed sets and mocks build execution. Both are needed." }
      ]
    },
    {
      t: "The practical round: one problem grown through four stages, with tests",
      zero: `<p>The last two lessons were about one algorithm problem per round and a plan for many. Some companies, including AI labs and startups hiring AI and forward deployed engineers, also run a different coding round: a <b>practical</b> or <b>multi-level</b> round. You get one small, realistic system to build, and requirements arrive in stages, often three or four, each with its own tests. It checks whether you can write clean code that keeps working as it grows, under time pressure, rather than whether you know a trick. The exact format varies by company, so ask the recruiter: how many stages, how long, which language, are tests provided, can you look things up.</p>
<p>Here is a real run of this lesson's problem, an in-memory <b>key-value store</b> (a dictionary behind an API, like a tiny Redis), built in four stages. The last line of <code>pytest -q</code> after each stage (labels on the left added):</p>
<pre class="snip">stage 1  set / get / delete              4 passed in 0.01s
stage 2  + time-to-live                  8 passed in 0.02s
stage 3  + transactions, first draft     1 failed, 13 passed in 0.04s
stage 3  + transactions, fixed           14 passed in 0.03s
stage 4  + versioned reads               19 passed in 0.03s</pre>
<p>Every stage re-runs the tests of the earlier stages, so 19 passing tests at the end mean the new features broke nothing old. The one failing line is a real bug in the first draft of stage 3, caught by a test written before the code was trusted. This lesson builds the store stage by stage, shows the real outputs, and shows what to say while you do it.</p>
<div class="callout key"><b>The idea in one line:</b> clarify each stage, choose a data model the next stage can grow, keep every earlier test passing, and narrate your decisions; a clean, tested stage 3 beats a broken stage 4.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 480" role="img" aria-label="An in-memory key-value store grown through four stages, with the data model and real pytest result at each stage"><text class="t-s" x="90" y="22" text-anchor="middle">requirement</text><text class="t-s" x="360" y="22" text-anchor="middle">data model</text><text class="t-s" x="630" y="22" text-anchor="middle">pytest</text><g data-s="1"><rect class="n-ai" x="10" y="34" width="160" height="52" rx="8"/><text class="t-b" x="90" y="56" text-anchor="middle">Stage 1</text><text class="t-s" x="90" y="74" text-anchor="middle">set · get · delete</text><path class="ar" d="M174 60 L196 60"/><rect class="n" x="200" y="34" width="320" height="52" rx="8"/><text class="t-m" x="360" y="65" text-anchor="middle">dict: key → value</text><path class="ar" d="M524 60 L546 60"/><rect class="n-ok" x="550" y="34" width="160" height="52" rx="8"/><use href="#i-check" x="558" y="48" width="24" height="24" class="ico-ok"/><text class="t-b" x="644" y="65" text-anchor="middle">4 passed</text></g><g data-s="2"><rect class="n-ai" x="10" y="100" width="160" height="52" rx="8"/><text class="t-b" x="90" y="122" text-anchor="middle">Stage 2</text><text class="t-s" x="90" y="140" text-anchor="middle">+ TTL (now, ttl)</text><path class="ar" d="M174 126 L196 126"/><rect class="n" x="200" y="100" width="320" height="52" rx="8"/><text class="t-m" x="360" y="131" text-anchor="middle">key → (value, expires_at)</text><path class="ar" d="M524 126 L546 126"/><rect class="n-ok" x="550" y="100" width="160" height="52" rx="8"/><use href="#i-check" x="558" y="114" width="24" height="24" class="ico-ok"/><text class="t-b" x="644" y="131" text-anchor="middle">8 passed</text></g><g data-s="3"><rect class="n-ai" x="10" y="166" width="160" height="52" rx="8"/><text class="t-b" x="90" y="188" text-anchor="middle">Stage 3</text><text class="t-s" x="90" y="206" text-anchor="middle">+ begin · commit · rollback</text><path class="ar" d="M174 192 L196 192"/><rect class="n" x="200" y="166" width="320" height="52" rx="8"/><text class="t-m" x="360" y="197" text-anchor="middle">layers of pending writes on top</text><path class="ar" d="M524 192 L546 192"/><rect class="n-warn" x="550" y="166" width="160" height="52" rx="8"/><use href="#i-cross" x="558" y="180" width="24" height="24" class="ico-warn"/><text class="t-b" x="644" y="197" text-anchor="middle">1 failed, 13 passed</text></g><g data-s="4"><rect class="n" x="10" y="232" width="160" height="52" rx="8"/><text class="t-b" x="90" y="254" text-anchor="middle">Stage 3 fix</text><text class="t-s" x="90" y="272" text-anchor="middle">delete = TOMBSTONE</text><path class="ar" d="M174 258 L196 258"/><rect class="n" x="200" y="232" width="320" height="52" rx="8"/><text class="t-m" x="360" y="263" text-anchor="middle">the tombstone hides the old value</text><path class="ar" d="M524 258 L546 258"/><rect class="n-ok" x="550" y="232" width="160" height="52" rx="8"/><use href="#i-check" x="558" y="246" width="24" height="24" class="ico-ok"/><text class="t-b" x="644" y="263" text-anchor="middle">14 passed</text></g><g data-s="5"><rect class="n-ai" x="10" y="298" width="160" height="52" rx="8"/><text class="t-b" x="90" y="320" text-anchor="middle">Stage 4</text><text class="t-s" x="90" y="338" text-anchor="middle">+ get_at(key, t)</text><path class="ar" d="M174 324 L196 324"/><rect class="n" x="200" y="298" width="320" height="52" rx="8"/><text class="t-m" x="360" y="329" text-anchor="middle">key → [times] + [entries], bisect</text><path class="ar" d="M524 324 L546 324"/><rect class="n-ok" x="550" y="298" width="160" height="52" rx="8"/><use href="#i-check" x="558" y="312" width="24" height="24" class="ico-ok"/><text class="t-b" x="644" y="329" text-anchor="middle">19 passed</text></g><g data-s="6"><rect class="n-ok" x="10" y="364" width="700" height="46" rx="8"/><text class="t" x="360" y="383" text-anchor="middle">Random test vs a brute-force reference log: 2,000 sequences of 60 operations, 0 mismatches</text><text class="t-n" x="360" y="401" text-anchor="middle">the same test on the stage-3 draft: 269 of 2,000 sequences disagree</text></g><g data-s="7"><rect class="n" x="10" y="424" width="700" height="46" rx="8"/><text class="t" x="360" y="443" text-anchor="middle">get_at on one key with 100,000 versions, 200 calls</text><text class="t-n" x="360" y="461" text-anchor="middle">bisect 0.05 ms · scanning the log 262.8 ms</text></g></svg>`, steps: ["Stage 1: set, get and delete. The data model is a plain dict from key to value. 4 tests pass.", "Stage 2 adds a time-to-live. Each key now stores its value and the time it expires. The 4 old tests and 4 new ones pass: 8.", "Stage 3 adds nested transactions as layers of pending writes on top of the data. The first draft fails one test: a key deleted inside a transaction still shows its old value.", "The fix: a delete writes a tombstone into the layer, a marker that hides the committed value below it. 14 tests pass.", "Stage 4 adds get_at(key, t). Each key keeps its history: sorted write times plus the entries, searched with bisect. All 19 tests pass.", "A random test compares the store with a slow, obviously correct reference on 2,000 random sequences of 60 operations: 0 mismatches. The same test finds the stage-3 draft's bug in 269 of 2,000 sequences.", "Why stage 4 uses binary search: with 100,000 versions of one key, 200 get_at calls take 0.05 ms with bisect and 262.8 ms when scanning the log."], cap: "The key-value store grown in four stages: the data model at each stage, the real pytest result, the random test against a reference, and the measured cost of versioned reads." },
      how: `<h4>Stage 1: set, get, delete</h4>
<p>The requirement (written for the course, in the style of these rounds): <i>"Implement <code>set(key, value)</code>, <code>get(key)</code> returning the value or None if missing, and <code>delete(key)</code> returning whether the key existed."</i></p>
<p>Clarify out loud before typing: can a value be None (then get's None would be ambiguous; agree it cannot)? Are keys strings? Single-threaded? Then a dict is the whole design, O(1) per operation. Write four tests (set then get, missing key, overwrite, delete twice), run them, move on. Do not build for stage 4 yet; you do not know what it is.</p>
<pre class="snip">....                                                                     [100%]
4 passed in 0.01s</pre>
<h4>Stage 2: time-to-live</h4>
<p><i>"set takes an optional ttl; the key disappears ttl time units after it was set."</i> Two decisions to say aloud. <b>Time is a parameter</b>, <code>now</code>, not a call to <code>time.time()</code>, so tests are deterministic; these rounds often pass a timestamp into every call for this reason. <b>The boundary</b>: a key set at 100 with ttl 30 is alive at 129 and gone at 130, half-open like the bookings in Core 1, lesson 8. Ask, then pin it in a test.</p>
<p>The data model grows from <code>key → value</code> to <code>key → (value, expires_at)</code>. The new arguments get defaults (<code>now=0</code>, <code>ttl=None</code>), so the stage-1 tests run unchanged: 8 passed. Expired keys are removed <b>lazily</b>, when a read notices them.</p>
<h4>Stage 3: transactions</h4>
<p><i>"Add begin, commit and rollback. Transactions can nest; rollback undoes only the innermost one."</i> Design: each open transaction is a <b>layer</b>, a dict of pending writes on top of the committed data. Reads look from the innermost layer down to the data; begin pushes a layer; rollback pops it; commit pops it and writes its contents into the layer below, or into the data if it was the outermost.</p>
<p>The first draft handled a delete inside a transaction by removing the key from the top layer. The new test caught it at once. Real output (excerpt):</p>
<pre class="snip">&gt;       assert s.get("k") is None
E       AssertionError: assert 1 is None
FAILED test_stage3.py::test_delete_inside_transaction_hides_committed_value
1 failed, 13 passed in 0.04s</pre>
<p>The committed value 1 was still visible: forgetting a pending write is not the same as deleting. The fix is a <b>tombstone</b>, a special marker written into the layer meaning "deleted here", which hides whatever is below it. Because every write already went through one helper, <code>_write</code>, the fix was one line (<code>self._write(key, TOMBSTONE)</code>): 14 passed.</p>
<h4>Stage 4: versioned reads</h4>
<p><i>"Add get_at(key, t): the committed value of key as it was at time t."</i> One value per key is no longer enough. The data model becomes a <b>history</b> per key: a sorted list of write times and a parallel list of entries (value and expiry, or a tombstone). get_at is a binary search, <code>bisect_right</code> from Core 1, lesson 6, for the last write at or before t: O(log v) for v versions. get(key) reads the newest entry. A committed transaction appends its writes with their original times; a rolled-back one never reaches the history. Writes must arrive in time order, so the store rejects a write that goes back in time: ask the interviewer, then add a test. The 14 old tests pass unchanged, with 5 new ones: 19 passed.</p>
<div class="worked"><b>Real runs of the code below:</b><br><code>19 passed in 0.03s</code><br><code>2000 random sequences of 60 operations (set with TTL, get, delete, nested begin/commit/rollback, get_at): store == reference</code></div>`,
      deep: `<h4>Prove it with a random test against a simple reference</h4>
<p>Example tests check the cases you thought of. A <b>model-based random test</b> checks the ones you did not: generate random sequences of operations, apply each to the store and to a <b>reference</b> implementation that is too slow for real use but obviously correct, and compare every answer. Here the reference keeps one flat list of committed writes, plus one list per open transaction, and answers every read by scanning backwards. Real results:</p>
<ul>
<li>Final store: 2,000 random sequences of 60 operations (set with TTL, get, delete, nested begin/commit/rollback, get_at): <b>0 mismatches</b>.</li>
<li>The stage-3 first draft against the same reference (no get_at): <b>269 of 2,000</b> sequences disagree. The random test finds the tombstone bug even if you never thought of that example.</li>
</ul>
<p>In a timed round you rarely have time for the full harness, but saying "with more time I'd compare it with a replay-the-log reference on random operation sequences" is a strong signal. In a take-home, do it.</p>
<h4>Measured: why stage 4 needs binary search</h4>
<div class="tbl"><table><thead><tr><th>versions of one key</th><th>200 get_at calls, bisect</th><th>200 calls, scanning the log</th></tr></thead><tbody><tr><td><b>1,000</b></td><td>0.04 ms</td><td>2.4 ms</td></tr><tr><td><b>10,000</b></td><td>0.04 ms</td><td>23.3 ms</td></tr><tr><td><b>100,000</b></td><td>0.05 ms</td><td>262.8 ms</td></tr></tbody></table></div>
<p>The scan grows tenfold with every tenfold of versions; the binary search barely moves.</p>
<h4>The design choices interviewers probe</h4>
<ul>
<li><b>Cost per operation.</b> set and delete O(1) amortised; get O(number of open transactions); get_at O(log v); commit O(writes in the layer), because an inner commit copies its writes into the parent.</li>
<li><b>Memory.</b> The history grows forever. Keep only versions inside a retention window (compaction), or cap versions per key.</li>
<li><b>Expiry at scale.</b> Lazy expiry never frees keys that nobody reads again. Redis, for example, expires keys both passively (when a client touches an expired key) and actively (it periodically tests a random sample of keys that have a TTL and deletes the expired ones). A min-heap of expiry times is the exact alternative, at O(log n) per set.</li>
<li><b>Nested commit semantics.</b> Does committing an inner transaction make its writes permanent, or only fold them into the outer one? This store folds them; real databases call inner transactions savepoints. Say which you chose.</li>
<li><b>Concurrency.</b> Two threads calling set at once: one lock around each public method is the simple correct answer. Giving each client its own transaction layers (isolation) is the database answer and a much bigger design.</li>
</ul>
<h4>Why the stages stayed cheap</h4>
<p>Two small habits did most of the work. The public API never changed shape, because new arguments had defaults. And every read went through one helper (<code>_lookup</code>, later <code>_latest</code>) and every write through another (<code>_write</code>), so the tombstone fix and the stage-4 change of data model were edits in two places, not twenty.</p>`,
      prod: `<p>The same habits apply to the other problems seen in this format: a bank ledger (deposits, transfers, scheduled payments, merging accounts), a file store with sizes and quotas, a rate limiter, a spreadsheet with formulas.</p>
<div class="worked"><b>What you might say at the start of stage 3:</b><br>"Before coding: can transactions nest, and does committing an inner one make its writes permanent or only fold them into the outer one? I'll assume nested, with commit folding into the parent; tell me if that's wrong. Plan: a stack of layers of pending writes; reads check the layers top-down, then the data. Delete needs care: forgetting a pending write isn't the same as deleting a committed key, so I'll write a tombstone. I'll add a test for that case first."</div>
<ul>
<li><b>Budget time per stage</b> and say when you move on. A tested stage 3 scores better than a half-working stage 4.</li>
<li><b>Run the whole suite after every stage.</b> Old tests are your safety net while you change the data model.</li>
<li><b>Pitfall:</b> calling <code>time.time()</code> inside the store. Tests become flaky and the TTL boundary cannot be tested; take time as a parameter.</li>
<li><b>Pitfall:</b> designing stage 4 during stage 1. You do not know the next requirement; keep the code simple and the seams clean.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I'll keep the API stable and grow the data model: a dict, then value plus expiry, then layers of pending writes with tombstones for transactions, then a sorted version history per key so get_at is a binary search. After each stage I run every earlier test, and with more time I'd add a random test against a slow replay-the-log reference."</div>
<p><b>Next:</b> lesson 12's last design question, "what if two threads call set at once?", answered in code: races, locks, queues and deadlock.</p>`,
      code: [
        { t: "The final store after stage 4 (kv.py, the exact file that was run)", lang: "Python", src: String.raw`"""Stage 4: versioned reads. get_at(key, at) answers "what was the value at time at?".
Committed data becomes a history per key: parallel lists of write times and entries.
An entry is (value, expires_at) or TOMBSTONE. Writes must come in non-decreasing time order."""
from bisect import bisect_right
from typing import Any, Optional

TOMBSTONE = object()


class KVStore:
    def __init__(self) -> None:
        self._times: dict[str, list[int]] = {}       # key -> write times, sorted
        self._entries: dict[str, list[Any]] = {}     # key -> entry written at that time
        self._layers: list[dict[str, list]] = []     # per transaction: key -> [(time, entry), ...]
        self._clock = float("-inf")                  # latest write time seen

    def _write(self, key: str, now: int, entry) -> None:
        if now < self._clock:
            raise ValueError(f"time went backwards: {now} < {self._clock}")
        self._clock = now
        if self._layers:
            self._layers[-1].setdefault(key, []).append((now, entry))
        else:
            self._times.setdefault(key, []).append(now)
            self._entries.setdefault(key, []).append(entry)

    def _latest(self, key: str):
        for layer in reversed(self._layers):
            if key in layer:
                return layer[key][-1][1]
        entries = self._entries.get(key)
        return entries[-1] if entries else TOMBSTONE

    @staticmethod
    def _visible(entry, now: int):
        if entry is TOMBSTONE or (entry[1] is not None and now >= entry[1]):
            return None
        return entry

    # --- stages 1-3 API, unchanged ---
    def set(self, key: str, value: Any, now: int = 0, ttl: Optional[int] = None) -> None:
        self._write(key, now, (value, None if ttl is None else now + ttl))

    def get(self, key: str, now: int = 0) -> Optional[Any]:
        e = self._visible(self._latest(key), now)
        return None if e is None else e[0]

    def delete(self, key: str, now: int = 0) -> bool:
        if self._visible(self._latest(key), now) is None:
            return False
        self._write(key, now, TOMBSTONE)
        return True

    def begin(self) -> None:
        self._layers.append({})

    def commit(self) -> None:
        if not self._layers:
            raise RuntimeError("no transaction")
        top = self._layers.pop()
        for key, writes in top.items():
            for t, entry in writes:                 # keep every version, in time order
                if self._layers:
                    self._layers[-1].setdefault(key, []).append((t, entry))
                else:
                    self._times.setdefault(key, []).append(t)
                    self._entries.setdefault(key, []).append(entry)

    def rollback(self) -> None:
        if not self._layers:
            raise RuntimeError("no transaction")
        self._layers.pop()

    # --- stage 4 ---
    def get_at(self, key: str, at: int) -> Optional[Any]:
        """Committed value of key as of time at (TTL judged at that time). O(log v) for v versions."""
        times = self._times.get(key)
        if not times:
            return None
        i = bisect_right(times, at) - 1             # last write at or before at
        if i < 0:
            return None
        e = self._visible(self._entries[key][i], at)
        return None if e is None else e[0]` },
        { t: "All 19 tests, four files (run pytest -q in the folder with kv.py)", lang: "Python", src: String.raw`# ---- test_stage1.py ----
from kv import KVStore


def test_set_get():
    s = KVStore()
    s.set("score:ind", 287)
    assert s.get("score:ind") == 287


def test_missing_is_none():
    assert KVStore().get("nope") is None


def test_overwrite():
    s = KVStore()
    s.set("k", 1); s.set("k", 2)
    assert s.get("k") == 2


def test_delete():
    s = KVStore()
    s.set("k", 1)
    assert s.delete("k") is True
    assert s.get("k") is None
    assert s.delete("k") is False


# ---- test_stage2.py ----
from kv import KVStore


def test_ttl_boundary():
    s = KVStore()
    s.set("session", "abc", now=100, ttl=30)
    assert s.get("session", now=129) == "abc"
    assert s.get("session", now=130) is None      # half-open: expired exactly at 130


def test_no_ttl_lives_forever():
    s = KVStore()
    s.set("k", 1, now=0)
    assert s.get("k", now=10**12) == 1


def test_set_again_resets_ttl():
    s = KVStore()
    s.set("k", 1, now=0, ttl=10)
    s.set("k", 2, now=5)                           # no ttl: now permanent
    assert s.get("k", now=50) == 2


def test_delete_expired_is_false():
    s = KVStore()
    s.set("k", 1, now=0, ttl=10)
    assert s.delete("k", now=10) is False


# ---- test_stage3.py ----
import pytest
from kv import KVStore


def test_rollback_discards():
    s = KVStore()
    s.set("k", 1)
    s.begin(); s.set("k", 2)
    assert s.get("k") == 2                      # visible inside the transaction
    s.rollback()
    assert s.get("k") == 1


def test_commit_keeps():
    s = KVStore()
    s.begin(); s.set("k", 2); s.commit()
    assert s.get("k") == 2


def test_nested():
    s = KVStore()
    s.set("k", 1)
    s.begin(); s.set("k", 2)
    s.begin(); s.set("k", 3)
    s.rollback()                                # undo only the inner one
    assert s.get("k") == 2
    s.commit()
    assert s.get("k") == 2


def test_delete_inside_transaction_hides_committed_value():
    s = KVStore()
    s.set("k", 1)
    s.begin()
    assert s.delete("k") is True
    assert s.get("k") is None
    s.commit()
    assert s.get("k") is None


def test_delete_then_rollback_restores():
    s = KVStore()
    s.set("k", 1)
    s.begin(); s.delete("k"); s.rollback()
    assert s.get("k") == 1


def test_commit_without_begin_raises():
    with pytest.raises(RuntimeError):
        KVStore().commit()


# ---- test_stage4.py ----
import pytest
from kv import KVStore


def test_versions():
    s = KVStore()
    s.set("price", 100, now=10)
    s.set("price", 120, now=20)
    s.delete("price", now=30)
    assert [s.get_at("price", t) for t in (5, 10, 19, 20, 29, 30)] == [None, 100, 100, 120, 120, None]


def test_ttl_in_the_past():
    s = KVStore()
    s.set("otp", "4821", now=0, ttl=60)
    assert s.get_at("otp", 59) == "4821"
    assert s.get_at("otp", 60) is None


def test_rolled_back_writes_never_appear_in_history():
    s = KVStore()
    s.set("k", 1, now=1)
    s.begin(); s.set("k", 2, now=2); s.rollback()
    assert s.get_at("k", 5) == 1


def test_committed_writes_keep_their_times():
    s = KVStore()
    s.begin(); s.set("k", "a", now=3); s.set("k", "b", now=4); s.commit()
    assert s.get_at("k", 3) == "a" and s.get_at("k", 4) == "b"


def test_time_cannot_go_backwards():
    s = KVStore()
    s.set("k", 1, now=10)
    with pytest.raises(ValueError):
        s.set("k", 2, now=9)` },
        { t: "Model-based random test against a replay-the-log reference, and the get_at timing", lang: "Python", src: String.raw`"""Model-based random test: the store vs a brute-force reference that keeps one flat log
of committed writes and answers every read by scanning it. Then time get_at: bisect vs scan."""
import random
import time
from kv import KVStore

GONE = "<deleted>"


class Reference:
    """Obviously correct, slow: a list of (time, key, value, expires_at) per open transaction."""
    def __init__(self):
        self.log, self.pending = [], []

    def _rows(self):                           # committed rows, then pending rows oldest first
        return self.log + [r for p in self.pending for r in p]

    def _value(self, rows, key, now):
        for t, k, v, exp in reversed(rows):
            if k == key:
                return None if v is GONE or (exp is not None and now >= exp) else v
        return None

    def set(self, key, value, now, ttl=None):
        (self.pending[-1] if self.pending else self.log).append((now, key, value, None if ttl is None else now + ttl))

    def get(self, key, now):
        return self._value(self._rows(), key, now)

    def delete(self, key, now):
        if self.get(key, now) is None:
            return False
        (self.pending[-1] if self.pending else self.log).append((now, key, GONE, None))
        return True

    def begin(self): self.pending.append([])
    def commit(self):
        top = self.pending.pop(); (self.pending[-1] if self.pending else self.log).extend(top)
    def rollback(self): self.pending.pop()
    def get_at(self, key, at): return self._value([r for r in self.log if r[0] <= at], key, at)


def run(seed, steps=60):
    rng = random.Random(seed)
    s, ref, now = KVStore(), Reference(), 0
    for _ in range(steps):
        now += rng.randint(0, 3)
        key = rng.choice("abc")
        op = rng.choice(["set", "set", "get", "delete", "begin", "commit", "rollback", "get_at"])
        if op == "set":
            ttl = rng.choice([None, 1, 3, 5])
            s.set(key, now, now, ttl); ref.set(key, now, now, ttl)
        elif op == "get":
            assert s.get(key, now) == ref.get(key, now), (seed, op, key, now)
        elif op == "delete":
            assert s.delete(key, now) == ref.delete(key, now), (seed, op, key, now)
        elif op == "begin":
            s.begin(); ref.begin()
        elif op in ("commit", "rollback") and ref.pending:
            getattr(s, op)(); getattr(ref, op)()
        elif op == "get_at":
            at = rng.randint(0, now)
            assert s.get_at(key, at) == ref.get_at(key, at), (seed, op, key, at)


if __name__ == "__main__":
    for seed in range(2000):
        run(seed)
    print("2000 random sequences of 60 operations (set with TTL, get, delete, nested begin/commit/rollback, get_at): store == reference")

    for versions in (10**3, 10**4, 10**5):
        s, ref = KVStore(), Reference()
        for t in range(versions):
            s.set("price", t, now=t); ref.set("price", t, now=t)
        qs = [random.Random(1).randrange(versions) for _ in range(200)]
        t0 = time.perf_counter(); a = [s.get_at("price", q) for q in qs]; t1 = time.perf_counter()
        b = [ref.get_at("price", q) for q in qs]; t2 = time.perf_counter()
        assert a == b
        print(f"{versions:>7,} versions, 200 get_at calls: bisect {(t1-t0)*1e3:.2f} ms, reference scan {(t2-t1)*1e3:.1f} ms")` }
      ],
      quiz: [
        { q: "Why does the store take the current time as a parameter (now) instead of calling time.time()?", o: ["It is faster", "Tests become deterministic, so the TTL boundary (alive at 129, gone at 130) can be tested exactly", "Python has no clock in interviews", "It saves memory"], a: 1, why: "A real clock makes tests slow and flaky. Passing time in is also how these rounds usually define the API." },
        { q: "Inside a transaction, delete(k) is called on a key that has a committed value. What should go into the top layer?", o: ["Nothing: remove k from the layer", "A tombstone that hides the committed value", "Delete k from the committed data at once", "A copy of the whole store"], a: 1, why: "Removing k from the layer let the committed value show through: that was the real stage-3 draft bug (1 failed, 13 passed; 269 of 2,000 random sequences wrong). Deleting committed data at once would break rollback." },
        { q: "A key has 100,000 versions. How should get_at(key, t) find the right one?", o: ["Scan the history from the start", "Binary search (bisect_right) on the sorted write times", "Store a full copy of the store at every time", "Keep only the latest version"], a: 1, why: "Measured: 200 calls took 0.05 ms with bisect and 262.8 ms with a scan. Full copies cost O(n) memory per write; keeping only the latest cannot answer the question." },
        { q: "Fifteen minutes remain. Stage 3 has one failing test and stage 4 has not started. What is the best move?", o: ["Start stage 4 to show progress", "Fix stage 3 and get all tests green, then describe how you would build stage 4", "Delete the failing test", "Rewrite everything more cleanly"], a: 1, why: "Working, tested code is the main signal. A clear plan for stage 4 (history per key, binary search) still earns credit without code." },
        { q: "What does a model-based random test compare the store against?", o: ["The interviewer's hidden tests", "A slow but obviously correct reference implementation, on random sequences of operations", "The output of the previous run", "Type hints"], a: 1, why: "The reference here replays a flat log of writes. Comparing every answer on random sequences finds cases nobody thought to write as examples." }
      ]
    },
    {
      t: "Concurrency coding: races, locks, producer–consumer, deadlock and asyncio",
      zero: `<p>Lesson 12's store assumed one caller at a time, and its last design question was "what if two threads call set at once?". This lesson answers that question in code. Here is a real run: four threads each sell 20,000 match tickets, and every sale adds 1 to a shared total, so the right answer is 80,000.</p>
<pre class="snip">sell_unsafe     run 1: sold 20,005 of 80,000  lost 59,995   1045 ms
sell_unsafe     run 2: sold 20,000 of 80,000  lost 60,000   1045 ms
sell_locked     run 1: sold 80,000 of 80,000  lost      0   4179 ms
sell_short_lock run 1: sold 80,000 of 80,000  lost      0   1057 ms</pre>
<p>A <b>thread</b> is a separate line of execution inside one program; threads share the program's memory. The unsafe version reads the total, makes a call that waits (a log write, standing in for any network or disk call), then writes the total plus one. While one thread waits, the others read the same old value, and their writes overwrite each other: three quarters of the sales vanished. This is a <b>race condition</b>: the result depends on the timing of threads. Adding a <b>lock</b>, which only one thread can hold at a time, made the total exact; locking only the update, not the slow call, kept it fast.</p>
<p>Interviewers ask concurrency questions in three shapes: make this code thread-safe, build a producer–consumer pipeline or a bounded blocking queue (Q25), and write a concurrent fetcher or crawler with a limit. This lesson covers each with real runs in Python, plus Go's race detector.</p>
<div class="callout key"><b>The idea in one line:</b> any read-then-write on shared data needs one owner at a time (a lock, a queue, or a single thread); keep that region small, take locks in one global order, bound every queue, and pick threads, processes or asyncio by what the work waits on.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 490" role="img" aria-label="Concurrency step by step: a lost update between two threads, the lock that fixes it, a bounded producer-consumer queue, and a deadlock fixed by lock ordering, with measured numbers">
<text class="t-s" x="20" y="20">1 · two threads, one counter</text>
<text class="t-s" x="20" y="200">2 · producer and consumers</text>
<text class="t-s" x="20" y="330">3 · two locks</text>
<g data-s="1">
<rect class="n" x="20" y="34" width="120" height="44" rx="8"/><use href="#i-gear" x="28" y="44" width="24" height="24" class="ico"/><text class="t-l" x="92" y="62" text-anchor="middle">Thread 1</text>
<rect class="n" x="20" y="112" width="120" height="44" rx="8"/><use href="#i-gear" x="28" y="122" width="24" height="24" class="ico"/><text class="t-l" x="92" y="140" text-anchor="middle">Thread 2</text>
<rect class="n-ai" x="240" y="70" width="130" height="50" rx="8"/><use href="#i-db" x="248" y="80" width="28" height="28" class="ico-ai"/><text class="t-l" x="330" y="94" text-anchor="middle">sold</text><text class="t-n" x="330" y="112" text-anchor="middle">= 41</text>
</g>
<g data-s="2">
<path class="ar" d="M144 56 L236 84"/><text class="t-n" x="190" y="58" text-anchor="middle">read 41</text>
<path class="ar" d="M144 134 L236 108"/><text class="t-n" x="190" y="142" text-anchor="middle">read 41</text>
</g>
<g data-s="3">
<rect class="n-warn" x="410" y="34" width="290" height="50" rx="8"/><use href="#i-cross" x="418" y="46" width="26" height="26" class="ico-warn"/><text class="t-b" x="570" y="55" text-anchor="middle">both write 42: one sale lost</text><text class="t-n" x="570" y="74" text-anchor="middle">real run: 59,996 of 80,000 lost</text>
<path class="ar-w" d="M374 90 L406 66"/>
</g>
<g data-s="4">
<rect class="n-ok" x="410" y="106" width="290" height="58" rx="8"/><use href="#i-check" x="418" y="120" width="26" height="26" class="ico-ok"/><text class="t-b" x="570" y="126" text-anchor="middle">with a lock: 80,000 of 80,000</text><text class="t-n" x="570" y="144" text-anchor="middle">lock held across the wait 4.2 s</text><text class="t-n" x="570" y="158" text-anchor="middle">lock only the update 1.05 s</text>
<path class="ar" d="M374 104 L406 128"/>
</g>
<g data-s="5">
<rect class="n" x="20" y="214" width="120" height="50" rx="8"/><use href="#i-person" x="26" y="222" width="30" height="30" class="ico"/><text class="t-l" x="96" y="244" text-anchor="middle">Producer</text>
<path class="ar" d="M144 239 L196 239"/>
<rect class="n-ai" x="200" y="222" width="26" height="34" rx="3"/><rect class="n-ai" x="232" y="222" width="26" height="34" rx="3"/><rect class="n-ai" x="264" y="222" width="26" height="34" rx="3"/><rect class="n" x="296" y="222" width="26" height="34" rx="3"/><rect class="n" x="328" y="222" width="26" height="34" rx="3"/>
<text class="t-b" x="277" y="214" text-anchor="middle">bounded queue</text>
<path class="ar" d="M358 239 L420 239"/>
<rect class="n" x="424" y="208" width="130" height="28" rx="6"/><text class="t" x="489" y="227" text-anchor="middle">consumer 1</text>
<rect class="n" x="424" y="242" width="130" height="28" rx="6"/><text class="t" x="489" y="261" text-anchor="middle">consumer … 16</text>
<text class="t-n" x="636" y="232" text-anchor="middle">1 → 192 events/s</text><text class="t-n" x="636" y="252" text-anchor="middle">16 → 3,108 events/s</text>
</g>
<g data-s="6">
<text class="t-n" x="277" y="282" text-anchor="middle">fast producer: unbounded peak 400 items</text>
<text class="t-n" x="277" y="300" text-anchor="middle">maxsize 20: peak 20, producer waits 0.98 s</text>
</g>
<g data-s="7">
<rect class="n" x="20" y="344" width="110" height="40" rx="8"/><text class="t-l" x="75" y="369" text-anchor="middle">Thread 1</text>
<rect class="n" x="290" y="344" width="110" height="40" rx="8"/><text class="t-l" x="345" y="369" text-anchor="middle">Thread 2</text>
<rect class="n-warn" x="155" y="344" width="110" height="40" rx="8"/><text class="t-l" x="210" y="369" text-anchor="middle">lock A</text>
<rect class="n-warn" x="155" y="408" width="110" height="40" rx="8"/><text class="t-l" x="210" y="433" text-anchor="middle">lock B</text>
<path class="ar" d="M130 358 L151 358"/><text class="t-s" x="140" y="340" text-anchor="middle">holds</text>
<path class="ar-w" d="M75 384 L75 428 L151 428"/><text class="t-s" x="100" y="446" text-anchor="middle">wants</text>
<path class="ar" d="M330 384 L330 428 L269 428"/><text class="t-s" x="352" y="414" text-anchor="middle">holds</text>
<path class="ar-w" d="M345 344 L345 330 L210 330 L210 340"/><text class="t-s" x="360" y="336">wants</text>
<text class="t-n" x="210" y="476" text-anchor="middle">real run: both still waiting after 2 s</text>
</g>
<g data-s="8">
<rect class="n-ok" x="440" y="352" width="260" height="72" rx="8"/><use href="#i-check" x="450" y="364" width="26" height="26" class="ico-ok"/><text class="t-b" x="580" y="374" text-anchor="middle">always lock A before B</text><text class="t-n" x="580" y="394" text-anchor="middle">400 transfers: 0 stuck, 0.43 s</text><text class="t-n" x="580" y="412" text-anchor="middle">(opposite order: 378 timed out)</text>
</g>
</svg>`, steps: ["Two threads share one counter, sold, currently 41. Each sale must add 1.", "Both threads read the counter before either writes it back. Each now holds 41 in a local variable.", "Both write 41 + 1 = 42: two sales, one increment. In the real run, 4 threads selling 20,000 tickets each lost 59,996 of 80,000 updates.", "A lock lets only one thread at a time run read-add-write: 80,000 of 80,000. Holding it across the slow call took 4.2 s; locking only the update took 1.05 s.", "Producer–consumer: one thread puts work into a queue, several consumers take it out. With 5 ms of waiting per item, 1 consumer did 192 events/s and 16 did 3,108.", "The bound matters. With a fast producer, an unbounded queue grew to all 400 items; with maxsize 20 it never passed 20, because put() made the producer wait (backpressure).", "Deadlock: thread 1 holds lock A and wants B; thread 2 holds B and wants A. Neither can move. In the real run both threads were still waiting after 2 seconds.", "The fix: every thread takes locks in the same global order (by account id). 400 transfers finished with 0 stuck in 0.43 s; with opposite orders, 378 of 400 timed out."], cap: "Concurrency on one canvas: the lost update and its lock, a bounded producer–consumer queue with measured throughput and backpressure, and a deadlock fixed by lock ordering." },
      how: `<h4>The race, step by step</h4>
<p><code>sold += 1</code> looks like one action, but it is three: read the value, add one, write it back. If thread 1 reads 41, then thread 2 reads 41 before thread 1 writes, both write 42. Two sales, one increment. Any code shaped "read, decide, write" on shared data has this problem: a balance check before a withdrawal, "if the key is missing, create it", a seat check before booking (Core 5, Question 7 shows the database version).</p>
<h4>Why the plain version lost nothing, this time</h4>
<p>The same run included a version with nothing between read and write: <code>self.sold += 1</code> with no slow call. It lost <b>0</b> updates in all three runs. That is luck, not safety. Standard CPython has a <b>global interpreter lock</b> (GIL): only one thread runs Python code at a time, and Python 3.12 switches threads only at certain points, so a short read-add-write is rarely split. But the language does not promise this, the free-threaded builds of CPython (no GIL, available since 3.13; see the Python docs below) run threads truly in parallel, and any call that waits releases the GIL, as the unsafe version shows.</p>
<p>Go runs goroutines (Go's lightweight threads) truly in parallel. The same counter with <code>sold++</code> in four goroutines, run 18 times: <b>7 runs</b> printed the right 80,000 and <b>11 lost updates</b>, the worst ending at 20,680. A bug that appears in 11 of 18 runs is easy to ship. Go's <b>race detector</b> finds it on the first run, whatever the result: <code>go run -race .</code> printed (paths shortened):</p>
<pre class="snip">WARNING: DATA RACE
Read at 0x00c000018188 by goroutine 8:
  main.unsafe.func1()
      main.go:20 +0x99
Previous write at 0x00c000018188 by goroutine 7:
  main.unsafe.func1()
      main.go:20 +0xab
...
Found 2 data race(s)
exit status 66</pre>
<p>Line 20 is <code>sold++</code>. Run your Go tests with <code>-race</code> in CI. The fixes, both measured correct in every run: a <code>sync.Mutex</code> around the increment, or <code>atomic.Int64</code>, whose <code>Add</code> is one indivisible hardware operation.</p>
<h4>The lock, and how long to hold it</h4>
<p>In Python, <code>with self.lock:</code> acquires a <code>threading.Lock</code> and releases it at the end of the block, even on an exception. Everything inside runs one thread at a time. The locked version that also held the lock across the slow call took <b>4.2 s</b>: the four threads queued for the lock and did their waiting one after another. Locking only the read-add-write and making the slow call outside took <b>1.05 s</b>, as fast as the broken version and correct. Rule: hold a lock for the shortest region that protects the invariant, and never across network or disk calls if you can avoid it.</p>
<h4>Producer–consumer with a bounded queue</h4>
<p>Often the cleanest way to share work is not to share data at all: one thread <b>produces</b> items into a queue, several threads <b>consume</b> them. Python's <code>queue.Queue</code> does its own locking, so neither side needs one. Real run: 400 match events, each needing 5 ms of waiting to push to fans (sequentially 2.0 s):</p>
<div class="tbl"><table><thead><tr><th>consumers</th><th>time</th><th>events per second</th></tr></thead><tbody><tr><td>1</td><td>2.09 s</td><td>192</td></tr><tr><td>2</td><td>1.03 s</td><td>389</td></tr><tr><td>4</td><td>0.51 s</td><td>777</td></tr><tr><td>8</td><td>0.26 s</td><td>1,562</td></tr><tr><td>16</td><td>0.13 s</td><td>3,108</td></tr></tbody></table></div>
<p>Throughput doubled with each doubling of consumers, because the work was waiting, not computing. Two details make it correct. <b>Bound the queue</b>: with a fast producer and 2 slow consumers, an unbounded queue grew to all 400 items; <code>Queue(maxsize=20)</code> never held more than 20, because <code>put()</code> blocked the producer for 0.98 s in total until there was room. That blocking is <b>backpressure</b>: a slow stage slows the stage before it instead of filling memory. <b>Shut down explicitly</b>: the producer puts one sentinel object per consumer at the end, and each consumer exits when it takes one.</p>`,
      deep: `<h4>Deadlock, and how to prevent it</h4>
<p>A transfer between two accounts locks both. Thread 1 transfers A → B (locks A, then B); thread 2 transfers B → A (locks B, then A). If each takes its first lock before the other takes its second, both wait forever: a <b>deadlock</b>. The real run with blocking locks: <code>threads still waiting after 2 s: [True, True]</code>. With a 50 ms timeout on the second lock, 400 transfers in opposite orders saw <b>378 time out</b> and took 10.25 s.</p>
<p>A deadlock needs four things at once: exclusive locks, holding one lock while waiting for another, no forced release, and a cycle of waiting. Break any one. The usual fix breaks the cycle: <b>take locks in one global order</b>, here by account id, so both transfers lock A first. Measured: 400 transfers, <b>0 stuck</b>, 0.43 s, and the total money stayed 20,000. Other options: one coarser lock (simpler, less parallel), <code>acquire(timeout=…)</code> with back-off and retry (detects, does not prevent), or a single owner thread that applies all transfers from a queue.</p>
<h4>Threads, processes or asyncio</h4>
<p>Pick by what the work waits on. Real run, 4 jobs each:</p>
<pre class="snip">python 3.12.3 GIL enabled: True
CPU work x4 : sequential 0.51 s, 4 threads 0.51 s, 4 processes 0.14 s
waiting x4  : sequential 2.00 s, 4 threads 0.50 s</pre>
<p>Pure-Python computation gained nothing from threads, because of the GIL; four <b>processes</b> (separate interpreters, <code>ProcessPoolExecutor</code>) ran it 3.6 times faster, at the cost of copying data between them. Waiting (network, disk, sleep) releases the GIL, so threads gave the full 4×. Libraries that do heavy work in C (NumPy, hashing, compression) also release the GIL.</p>
<p><b>asyncio</b> runs many waiting tasks on <b>one</b> thread: each <code>await</code> on I/O hands control back to an event loop, which resumes whichever task is ready. No two tasks run Python at the same moment, so a read-modify-write with no <code>await</code> in the middle needs no lock. To be polite to a server or an API rate limit, cap how many requests are in flight with <code>asyncio.Semaphore</code>. Real run, 100 simulated requests of 50 ms each:</p>
<pre class="snip">limit None: 100 pages, peak in flight 100, 0.05 s
limit   10: 100 pages, peak in flight  10, 0.50 s
limit    1: 100 pages, peak in flight   1, 5.03 s</pre>
<p>The limit sets the trade-off exactly: 10 in flight took 10 times longer than unlimited and put a tenth of the load on the server. For a per-second rate rather than a concurrency cap, add a token bucket (Core 4, lesson 11).</p>
<h4>What interviewers ask, and the shape of each answer</h4>
<ul>
<li><b>Make this class thread-safe</b> (a counter, an LRU cache, the lesson 12 store): one lock around each public method, then say what you would shard or make lock-free if it became a bottleneck.</li>
<li><b>Bounded blocking queue</b> (Q25): one lock with two condition variables, "not full" and "not empty", and <code>while</code> (not <code>if</code>) around each wait.</li>
<li><b>Concurrent web crawler</b>: a queue of URLs, N workers or an asyncio semaphore, a visited set guarded by a lock (or owned by one coordinator), and a clean stop when the queue is empty and no worker is busy.</li>
<li><b>Print in order from several threads</b> (FooBar, Zero-Even-Odd on LeetCode): events or condition variables that hand a turn from one thread to the next.</li>
</ul>`,
      prod: `<p>In AI engineering work this is daily: calling an LLM API for 10,000 documents with asyncio and a semaphore sized to the provider's rate limit; a bounded queue between a document loader and embedding workers so a slow stage applies backpressure instead of exhausting memory; a thread pool for blocking SDK calls. The same three tools cover almost all of it: a lock for shared state, a bounded queue between stages, a semaphore for a concurrency limit.</p>
<ul>
<li><b>Pitfall:</b> a blocking call inside a coroutine (<code>time.sleep</code>, <code>requests.get</code>) freezes every task on the event loop. Use <code>await asyncio.sleep</code>, an async client, or <code>asyncio.to_thread</code>.</li>
<li><b>Pitfall:</b> unbounded queues and unbounded <code>gather</code> over a million items. Bound both.</li>
<li><b>Pitfall:</b> holding a lock across I/O (4.2 s vs 1.05 s above), or taking two locks in different orders in different places.</li>
<li><b>Pitfall:</b> trusting one green test run. The Go counter printed the right answer in 7 of 18 runs. Use the race detector, run concurrent tests many times, and test invariants (total money, every item exactly once) rather than timings.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "This is a read-modify-write on shared state, so it races: two threads can read 41 and both write 42. I'll protect it with a lock and keep the locked region to the update itself, not the network call. If I need two locks I'll always take them in id order so there's no cycle. For the pipeline I'd use a bounded queue so the slow stage applies backpressure, and since the work is I/O-bound, threads or asyncio with a semaphore, not processes."</div>
<p><b>Next:</b> the module's 25 interview questions below, each tested against a brute force or reference. Questions 1 to 20 are the problem list for weeks 4 to 6; 21 to 25 are extras for week 7.</p>`,
      code: [
        { t: "The lost update and its fixes (race.py, the exact file that was run)", lang: "Python", src: String.raw`"""Lost updates on a shared counter, and the fix with a lock (CPython 3.12, standard GIL build).
Four threads each sell 20,000 tickets; every sale adds 1 to a shared total. Right answer: 80,000."""
import sys
import threading
import time

N_THREADS, N_SALES = 4, 20_000


def log_sale():
    time.sleep(0)          # stands in for any call that waits: a log write, a cache or database read


class Counter:
    def __init__(self):
        self.sold = 0
        self.lock = threading.Lock()

    def sell_plain(self):              # read-add-write with nothing in between
        self.sold += 1

    def sell_unsafe(self):             # read, do something that waits, then write: the usual real shape
        v = self.sold                  # read
        log_sale()                     # another thread runs here and also reads the old value
        self.sold = v + 1              # write: overwrites the other thread's update

    def sell_locked(self):
        with self.lock:                # only one thread at a time between read and write
            v = self.sold
            log_sale()
            self.sold = v + 1

    def sell_short_lock(self):         # lock only the read-add-write; do the waiting outside it
        with self.lock:
            self.sold += 1
        log_sale()


def run(method_name):
    c = Counter()
    method = getattr(c, method_name)

    def work():
        for _ in range(N_SALES):
            method()

    threads = [threading.Thread(target=work) for _ in range(N_THREADS)]
    t0 = time.perf_counter()
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    return c.sold, time.perf_counter() - t0


if __name__ == "__main__":
    print("python", sys.version.split()[0])
    for name in ("sell_plain", "sell_unsafe", "sell_locked", "sell_short_lock"):
        for trial in range(1, 4):
            total, secs = run(name)
            print(f"{name:<15} run {trial}: sold {total:>6,} of {N_THREADS * N_SALES:,}"
                  f"  lost {N_THREADS * N_SALES - total:>6,}  {secs * 1e3:5.0f} ms")

# Output of a real run:
# python 3.12.3
# sell_plain      run 1: sold 80,000 of 80,000  lost      0      5 ms
# sell_plain      run 2: sold 80,000 of 80,000  lost      0      5 ms
# sell_plain      run 3: sold 80,000 of 80,000  lost      0      5 ms
# sell_unsafe     run 1: sold 20,005 of 80,000  lost 59,995   1045 ms
# sell_unsafe     run 2: sold 20,000 of 80,000  lost 60,000   1045 ms
# sell_unsafe     run 3: sold 20,000 of 80,000  lost 60,000   1051 ms
# sell_locked     run 1: sold 80,000 of 80,000  lost      0   4179 ms
# sell_locked     run 2: sold 80,000 of 80,000  lost      0   4214 ms
# sell_locked     run 3: sold 80,000 of 80,000  lost      0   4216 ms
# sell_short_lock run 1: sold 80,000 of 80,000  lost      0   1057 ms
# sell_short_lock run 2: sold 80,000 of 80,000  lost      0   1055 ms
# sell_short_lock run 3: sold 80,000 of 80,000  lost      0   1052 ms` },
        { t: "Producer–consumer with a bounded queue.Queue and sentinels (prodcons.py)", lang: "Python", src: String.raw`"""Producer-consumer with a bounded queue.Queue: throughput by number of consumers,
and how the bound caps memory (backpressure). Shutdown with one sentinel per consumer."""
import queue
import threading
import time

N_EVENTS = 400          # match events to push to fans
WORK_S = 0.005          # each push waits 5 ms on the network (simulated with sleep)
STOP = object()         # sentinel: "no more work"


def run(n_consumers, maxsize, produce_gap=0.0):
    q = queue.Queue(maxsize=maxsize)     # maxsize=0 means unbounded
    done = []
    peak = [0]
    blocked = [0.0]

    def producer():
        for i in range(N_EVENTS):
            t = time.perf_counter()
            q.put(i)                     # blocks while the queue is full: backpressure
            blocked[0] += time.perf_counter() - t
            peak[0] = max(peak[0], q.qsize())
            if produce_gap:
                time.sleep(produce_gap)
        for _ in range(n_consumers):
            q.put(STOP)

    def consumer():
        while True:
            item = q.get()
            if item is STOP:
                return
            time.sleep(WORK_S)           # the slow part: a network call
            done.append(item)            # list.append is atomic in CPython

    t0 = time.perf_counter()
    threads = [threading.Thread(target=producer)] + [threading.Thread(target=consumer) for _ in range(n_consumers)]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    secs = time.perf_counter() - t0
    assert sorted(done) == list(range(N_EVENTS))
    return secs, peak[0], blocked[0]


if __name__ == "__main__":
    print(f"{N_EVENTS} events, {WORK_S*1e3:.0f} ms of waiting each; sequential would take {N_EVENTS*WORK_S:.1f} s")
    for c in (1, 2, 4, 8, 16):
        secs, peak, _ = run(c, maxsize=50)
        print(f"consumers {c:>2}, maxsize 50: {secs:5.2f} s  -> {N_EVENTS/secs:6.0f} events/s, peak queue {peak}")
    print("fast producer, 2 slow consumers:")
    for m in (0, 20):
        secs, peak, blocked = run(2, maxsize=m)
        label = "unbounded" if m == 0 else f"maxsize {m}"
        print(f"  {label:<10}: peak queue {peak:>3}, producer blocked {blocked:4.2f} s, total {secs:4.2f} s")

# Output of a real run:
# 400 events, 5 ms of waiting each; sequential would take 2.0 s
# consumers  1, maxsize 50:  2.09 s  ->    192 events/s, peak queue 50
# consumers  2, maxsize 50:  1.03 s  ->    389 events/s, peak queue 50
# consumers  4, maxsize 50:  0.51 s  ->    777 events/s, peak queue 50
# consumers  8, maxsize 50:  0.26 s  ->   1562 events/s, peak queue 50
# consumers 16, maxsize 50:  0.13 s  ->   3108 events/s, peak queue 50
# fast producer, 2 slow consumers:
#   unbounded : peak queue 400, producer blocked 0.00 s, total 1.04 s
#   maxsize 20: peak queue  20, producer blocked 0.98 s, total 1.04 s` },
        { t: "A concurrency-limited fetcher with asyncio.Semaphore (fetcher.py)", lang: "Python", src: String.raw`"""A concurrency-limited fetcher with asyncio: 100 fake requests of 50 ms each.
No limit, then asyncio.Semaphore(10). The 'server' is simulated with asyncio.sleep, so it runs offline;
in real code fetch() would call an HTTP client such as httpx.AsyncClient().get(url)."""
import asyncio
import time

N, LATENCY = 100, 0.05


async def crawl(limit):
    in_flight = 0
    peak = 0
    sem = asyncio.Semaphore(limit) if limit else None

    async def fetch(i):
        nonlocal in_flight, peak
        in_flight += 1                     # safe without a lock: one event loop thread, no await between
        peak = max(peak, in_flight)
        await asyncio.sleep(LATENCY)       # the network wait; other tasks run meanwhile
        in_flight -= 1
        return f"page {i}"

    async def limited(i):
        if sem is None:
            return await fetch(i)
        async with sem:                    # at most limit tasks inside at once
            return await fetch(i)

    t0 = time.perf_counter()
    pages = await asyncio.gather(*(limited(i) for i in range(N)))
    return len(pages), peak, time.perf_counter() - t0


async def main():
    print(f"{N} requests, {LATENCY*1e3:.0f} ms each; one at a time would take {N*LATENCY:.1f} s")
    for limit in (None, 10, 1):
        n, peak, secs = await crawl(limit)
        print(f"limit {str(limit):>4}: {n} pages, peak in flight {peak:>3}, {secs:.2f} s")


if __name__ == "__main__":
    asyncio.run(main())

# Output of a real run:
# 100 requests, 50 ms each; one at a time would take 5.0 s
# limit None: 100 pages, peak in flight 100, 0.05 s
# limit   10: 100 pages, peak in flight  10, 0.50 s
# limit    1: 100 pages, peak in flight   1, 5.03 s` }
      ],
      quiz: [
        { q: "Four threads each run sold += 1 20,000 times in CPython 3.12 and the total comes out right in three runs. What can you conclude?", o: ["+= is atomic in Python, so the code is safe", "Nothing about safety: the GIL happened not to switch mid-update; a waiting call in between, or a free-threaded build, loses updates", "Threads never race in Python", "The code needs processes instead"], a: 1, why: "The same read-add-write with a waiting call between read and write lost 59,996 of 80,000. The language makes no promise; protect read-modify-write with a lock." },
        { q: "The locked version took 4.2 s and the 'lock only the update' version 1.05 s, both correct. Why?", o: ["The second lock is a faster type", "The first held the lock across the slow call, so threads did their waiting one at a time", "The second skipped some sales", "Python caches the lock"], a: 1, why: "Hold a lock for the smallest region that protects the invariant. Waiting inside it serialises everything." },
        { q: "A fast producer feeds two slow consumers through queue.Queue(maxsize=20). What happens when the queue is full?", o: ["Items are dropped", "put() blocks the producer until a consumer frees a slot (backpressure); the queue never held more than 20", "The queue grows anyway", "An exception is raised"], a: 1, why: "Unbounded, the same queue grew to all 400 items. Blocking put is what keeps memory bounded in a pipeline." },
        { q: "Two transfers lock accounts in opposite orders and sometimes hang. What is the standard fix?", o: ["Add sleep calls", "Always acquire the locks in one global order, for example by account id", "Use more threads", "Release the first lock before taking the second"], a: 1, why: "Ordering breaks the cycle of waiting. Measured: 400 transfers, 0 stuck, money conserved. Releasing the first lock early breaks atomicity of the transfer." },
        { q: "You must call an API for 10,000 documents, at most 10 requests at a time. What fits best in Python?", o: ["10,000 threads", "A ProcessPoolExecutor with 10,000 processes", "asyncio with an async HTTP client and asyncio.Semaphore(10)", "A for loop"], a: 2, why: "The work is waiting, so one event loop handles it; the semaphore caps concurrency. In the run, a limit of 10 kept at most 10 in flight and took 0.50 s for 100 requests of 50 ms." }
      ]
    }
  ],
  questions: [
    {
      q: `Climbing Stairs: you can climb 1 or 2 steps at a time. How many distinct ways reach step n?`, l: "coding", src: `Classic · LeetCode 70 Climbing Stairs`,
      a: `<h4>What they are testing</h4>
<p>Whether you can turn "count the ways" into a recurrence, see the repeated subproblems, and reduce memory once the table works. It is the warm-up DP; the interviewer wants all four steps quickly and the space optimisation without prompting. (Taught in lesson 2.)</p>
<h4>Brute force → memo → table → optimised</h4>
<ol>
<li><b>Brute force:</b> the last move was a 1-step or a 2-step, so <code>ways(n) = ways(n−1) + ways(n−2)</code>, with <code>ways(0) = ways(1) = 1</code>. Plain recursion is exponential (about 1.6<sup>n</sup> calls). Measured: <code>n=30 brute 141.7 ms, two variables 9.7 us</code>.</li>
<li><b>Memo:</b> the same function with <code>@cache</code>: n + 1 distinct states, O(n) time, but recursion depth n.</li>
<li><b>Table:</b> <code>dp[i] = dp[i−1] + dp[i−2]</code> from i = 2 upwards. O(n) time and space, no recursion.</li>
<li><b>Optimised:</b> only the last two values are read, so two variables: O(n) time, O(1) space. It is the Fibonacci sequence shifted by one.</li>
</ol>
<h4>Complexity</h4>
<p>O(n) time, O(1) space. With fast matrix power (lesson 9) it can be O(log n), worth mentioning only for n around 10<sup>18</sup> with a modulus.</p>
<h4>Edge cases</h4>
<p>n = 1 → 1; n = 2 → 2; n = 45 → 1,836,311,903 (LeetCode's limit, still fits in 32 bits); for larger n the count overflows fixed-size integers, so ask whether to return it mod 10<sup>9</sup> + 7.</p>
<h4>Common mistakes</h4>
<ul><li>Base case <code>ways(0) = 0</code>, which makes every answer 0 or shifts it by one.</li>
<li>Stopping at the memoised version and not mentioning recursion depth.</li>
<li>Counting combinations instead of orderings when the step set grows (1 + 2 and 2 + 1 are different climbs).</li></ul>`,
      code: [{ t: "Four versions, a randomised check and real timings", lang: "Python", src: String.raw`"""LeetCode 70 Climbing Stairs: brute -> memo -> table -> two variables, tested and timed."""
import random
import time
from functools import cache


def climb_brute(n):
    """Every path: the last move was a 1-step or a 2-step. Exponential."""
    if n <= 1:
        return 1
    return climb_brute(n - 1) + climb_brute(n - 2)


def climb_memo(n):
    @cache
    def f(i):
        return 1 if i <= 1 else f(i - 1) + f(i - 2)
    return f(n)


def climb_table(n):
    dp = [1] * (n + 1)                   # dp[0] = dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]


def climb(n):
    """Optimised: only the last two values are ever read. O(n) time, O(1) space."""
    a, b = 1, 1                          # ways(i - 2), ways(i - 1)
    for _ in range(n - 1):
        a, b = b, a + b
    return b


if __name__ == "__main__":
    assert [climb(n) for n in range(1, 8)] == [1, 2, 3, 5, 8, 13, 21]
    assert climb(45) == 1836311903       # LeetCode's upper limit; fits in a 32-bit int
    rng = random.Random(0)
    for _ in range(300):
        n = rng.randint(1, 22)
        assert climb_brute(n) == climb_memo(n) == climb_table(n) == climb(n)
    for n in (20, 25, 30):
        t = time.perf_counter(); climb_brute(n); tb = time.perf_counter() - t
        t = time.perf_counter(); climb(n); tf = time.perf_counter() - t
        print("n=%d brute %.1f ms, two variables %.1f us" % (n, tb * 1e3, tf * 1e6))
    print("climb: all tests passed, 300 random n agree across four versions")

# Output of a real run:
# n=20 brute 1.1 ms, two variables 1.8 us
# n=25 brute 12.8 ms, two variables 4.2 us
# n=30 brute 141.7 ms, two variables 9.7 us
# climb: all tests passed, 300 random n agree across four versions` }],
      follow: ["Steps can be any of a set S? → ways(n) = sum of ways(n − s) for s in S; this is lesson 2's 1, 2, 4, 6 example.", "Each step has a cost, minimise total cost (LeetCode 746)? → min instead of sum: dp[i] = cost[i] + min(dp[i−1], dp[i−2]).", "n up to 10¹⁸, answer mod p? → 2 × 2 matrix fast power, O(log n).", "Some steps are broken? → set those dp cells to 0."]
    },
    {
      q: `House Robber I and II: maximise loot without robbing two adjacent houses; in II the houses form a circle.`, l: "coding", src: `Classic · LeetCode 198 House Robber & 213 House Robber II`,
      a: `<h4>What they are testing</h4>
<p>The take-or-skip 1-D DP, and whether you can handle a circular constraint by reducing it to two straight problems instead of inventing a new recurrence. (Lesson 3.)</p>
<h4>Brute force → memo → table → optimised</h4>
<ol>
<li><b>Brute force:</b> try every subset of houses with no two adjacent and keep the best sum: O(2<sup>n</sup> · n).</li>
<li><b>Memo:</b> <code>f(i)</code> = best loot from houses i to the end = <code>max(f(i+1), nums[i] + f(i+2))</code>: skip house i, or rob it and skip its neighbour.</li>
<li><b>Table:</b> fill <code>dp[i]</code> from the end, with <code>dp[n] = dp[n+1] = 0</code>.</li>
<li><b>Optimised:</b> two variables, <code>take</code> (best if the last house was robbed) and <code>skip</code> (best if not): <code>take, skip = skip + x, max(take, skip)</code>. O(n) time, O(1) space.</li>
</ol>
<h4>House Robber II (circle)</h4>
<p>House 0 and house n − 1 are neighbours, so at most one of them is robbed. Solve the straight problem twice, on <code>nums[1:]</code> and <code>nums[:-1]</code>, and take the max. Special case: a single house is robbed alone (both slices would be empty).</p>
<h4>Complexity</h4>
<p>O(n) time, O(1) space for both versions.</p>
<h4>Edge cases</h4>
<p>Empty street → 0; one house → its value; two houses → the larger; all zeros. The randomised check compares both versions with exhaustive search on 1,000 streets.</p>
<h4>Common mistakes</h4>
<ul><li>The greedy "rob every other house": [2, 1, 1, 2] gives 3 by alternation, but 2 + 2 = 4.</li>
<li>For the circle, forgetting the one-house case, which makes both slices empty and returns 0.</li>
<li>Updating <code>take</code> and <code>skip</code> in two separate lines, so the second line reads the already-updated value.</li></ul>`,
      code: [{ t: "House Robber I and II: four versions, checked against exhaustive search", lang: "Python", src: String.raw`"""LeetCode 198 / 213 House Robber I and II: brute -> memo -> table -> two variables."""
import random
from functools import cache
from itertools import product


def rob_brute(nums):
    """Try every subset with no two adjacent houses."""
    best = 0
    for pick in product((0, 1), repeat=len(nums)):
        if all(not (pick[i] and pick[i + 1]) for i in range(len(nums) - 1)):
            best = max(best, sum(x for x, p in zip(nums, pick) if p))
    return best


def rob_memo(nums):
    @cache
    def f(i):                            # best loot from houses i..end
        if i >= len(nums):
            return 0
        return max(f(i + 1), nums[i] + f(i + 2))   # skip i, or rob i and skip i+1
    return f(0)


def rob_table(nums):
    n = len(nums)
    dp = [0] * (n + 2)                   # dp[i] = best from i onwards; dp[n] = dp[n+1] = 0
    for i in range(n - 1, -1, -1):
        dp[i] = max(dp[i + 1], nums[i] + dp[i + 2])
    return dp[0]


def rob(nums):
    """Optimised: two variables. O(n) time, O(1) space."""
    take, skip = 0, 0                    # best so far if we robbed / did not rob the last house
    for x in nums:
        take, skip = skip + x, max(take, skip)
    return max(take, skip)


def rob_circle(nums):
    """House Robber II: first and last are neighbours, so solve two straight lines."""
    if len(nums) == 1:
        return nums[0]
    return max(rob(nums[1:]), rob(nums[:-1]))


def rob_circle_brute(nums):
    n = len(nums)
    if n == 1:
        return nums[0]
    best = 0
    for pick in product((0, 1), repeat=n):
        if all(not (pick[i] and pick[(i + 1) % n]) for i in range(n)):
            best = max(best, sum(x for x, p in zip(nums, pick) if p))
    return best


if __name__ == "__main__":
    assert rob([1, 2, 3, 1]) == 4 and rob([2, 7, 9, 3, 1]) == 12 and rob([]) == 0
    assert rob_circle([2, 3, 2]) == 3 and rob_circle([1, 2, 3, 1]) == 4 and rob_circle([5]) == 5
    rng = random.Random(2)
    for _ in range(1000):
        a = [rng.randint(0, 20) for _ in range(rng.randint(1, 12))]
        assert rob_brute(a) == rob_memo(a) == rob_table(a) == rob(a)
        assert rob_circle(a) == rob_circle_brute(a)
    print("robber: all tests passed, 1000 random streets and circles match brute force")

# Output of a real run:
# robber: all tests passed, 1000 random streets and circles match brute force` }],
      follow: ["Houses form a binary tree (LeetCode 337)? → each node returns (best if robbed, best if not); a tree DP in one post-order pass.", "Return which houses? → keep the choice per index in the table version and walk forward.", "Robbing a house forbids the next k houses? → dp[i] = max(dp[i+1], nums[i] + dp[i+k+1])."]
    },
    {
      q: `Coin Change: fewest coins to make an amount (return −1 if impossible).`, l: "coding", src: `Classic · LeetCode 322 Coin Change`,
      a: `<h4>What they are testing</h4>
<p>The unbounded-knapsack DP, correct handling of "impossible", and whether you reject the greedy with a counterexample before the interviewer offers one. (Lessons 5 and 7.)</p>
<h4>Brute force → memo → table → optimised</h4>
<ol>
<li><b>Greedy (wrong):</b> largest coin first. Coins [1, 3, 4], amount 6: greedy 4 + 1 + 1 (3 coins), optimal 3 + 3 (2). The test file asserts this.</li>
<li><b>Brute force:</b> <code>fewest(a) = 1 + min over coins c ≤ a of fewest(a − c)</code>, fewest(0) = 0. Exponential: <code>amount=25 coins=[1,2,5] brute 75.2 ms, table 0.013 ms</code>.</li>
<li><b>Memo:</b> states are amounts 0..A, each tries k coins: O(A · k). Recursion depth up to A, which exceeds Python's 1,000-frame default for A = 10<sup>4</sup> with a 1-coin.</li>
<li><b>Table:</b> <code>dp = [0] + [INF] * A</code>; for each a, for each coin, <code>dp[a] = min(dp[a], dp[a − c] + 1)</code>. Use INF = A + 1 (no answer needs more than A coins), so the array stays integers. Measured: <code>amount=10000 table 2.2 ms</code>.</li>
<li><b>Alternative:</b> BFS from 0, where each edge adds one coin; the first time you reach A is the answer. Same worst case, but stops early when the answer is small.</li>
</ol>
<p>The 1-D array is already the optimised form; there is no rolling trick because dp[a] reads up to the largest coin back.</p>
<h4>Complexity</h4>
<p>O(A · k) time, O(A) space. With A = 10<sup>4</sup> and k = 12 (LeetCode's limits), about 1.2 × 10<sup>5</sup> steps.</p>
<h4>Edge cases</h4>
<p>Amount 0 → 0; impossible ([2], 3) → −1; coins larger than the amount; an awkward set ([186, 419, 83, 408], 6249 → 20).</p>
<h4>Common mistakes</h4>
<ul><li>Initialising dp with 0 instead of INF, so impossible amounts look free.</li>
<li>Returning INF instead of −1.</li>
<li>Confusing it with Coin Change II (count combinations), which needs coins in the outer loop (lesson 5).</li></ul>`,
      code: [{ t: "Brute force, memo, table and BFS, cross-checked on 500 random cases, with timings", lang: "Python", src: String.raw`"""LeetCode 322 Coin Change: brute -> memo -> table (-> BFS), with the greedy trap tested."""
import random
import time
from collections import deque
from functools import cache


def coins_brute(coins, amount):
    """Plain recursion over the first coin used. Exponential."""
    if amount == 0:
        return 0
    best = -1
    for c in coins:
        if c <= amount:
            sub = coins_brute(coins, amount - c)
            if sub != -1 and (best == -1 or sub + 1 < best):
                best = sub + 1
    return best


def coins_memo(coins, amount):
    INF = float("inf")

    @cache
    def f(a):
        if a == 0:
            return 0
        return min((1 + f(a - c) for c in coins if c <= a), default=INF)
    r = f(amount)
    return -1 if r == INF else r


def coin_change(coins, amount):
    """Table: dp[a] = fewest coins for a. O(amount * len(coins)) time, O(amount) space."""
    INF = amount + 1                     # no real answer needs more than amount coins
    dp = [0] + [INF] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and dp[a - c] + 1 < dp[a]:
                dp[a] = dp[a - c] + 1
    return dp[amount] if dp[amount] != INF else -1


def coin_change_bfs(coins, amount):
    """Same states, explored level by level: stops as soon as amount is reached."""
    if amount == 0:
        return 0
    seen, q = {0}, deque([0])
    steps = 0
    while q:
        steps += 1
        for _ in range(len(q)):
            x = q.popleft()
            for c in coins:
                y = x + c
                if y == amount:
                    return steps
                if y < amount and y not in seen:
                    seen.add(y)
                    q.append(y)
    return -1


def greedy(coins, amount):
    n = 0
    for c in sorted(coins, reverse=True):
        n += amount // c
        amount %= c
    return n if amount == 0 else -1


if __name__ == "__main__":
    cases = [([1, 2, 5], 11, 3), ([2], 3, -1), ([1], 0, 0), ([1, 3, 4], 6, 2),
             ([186, 419, 83, 408], 6249, 20), ([3, 7], 11, -1)]
    for coins, amount, want in cases:
        assert coin_change(coins, amount) == want == coin_change_bfs(coins, amount), (coins, amount)
    assert greedy([1, 3, 4], 6) == 3     # 4 + 1 + 1: the trap
    rng = random.Random(3)
    for _ in range(500):
        coins = rng.sample(range(1, 12), rng.randint(1, 3))
        amount = rng.randint(0, 16)
        b = coins_brute(coins, amount)
        assert b == coins_memo(coins, amount) == coin_change(coins, amount) == coin_change_bfs(coins, amount)
    for amount in (15, 20, 25):
        t = time.perf_counter(); coins_brute([1, 2, 5], amount); tb = time.perf_counter() - t
        t = time.perf_counter(); coin_change([1, 2, 5], amount); tt = time.perf_counter() - t
        print("amount=%d coins=[1,2,5] brute %.1f ms, table %.3f ms" % (amount, tb * 1e3, tt * 1e3))
    t = time.perf_counter(); coin_change([186, 419, 83, 408], 10**4); tt = time.perf_counter() - t
    print("amount=10000 table %.1f ms" % (tt * 1e3))
    print("coins: all tests passed, 500 random cases agree across brute, memo, table and BFS")

# Output of a real run:
# amount=15 coins=[1,2,5] brute 0.3 ms, table 0.003 ms
# amount=20 coins=[1,2,5] brute 5.1 ms, table 0.005 ms
# amount=25 coins=[1,2,5] brute 75.2 ms, table 0.013 ms
# amount=10000 table 2.2 ms
# coins: all tests passed, 500 random cases agree across brute, memo, table and BFS` }, { t: "Go version of the table", lang: "Go", src: String.raw`package main

import "fmt"

// coinChange returns the fewest coins summing to amount, or -1.
func coinChange(coins []int, amount int) int {
	inf := amount + 1
	dp := make([]int, amount+1)
	for a := 1; a <= amount; a++ {
		dp[a] = inf
		for _, c := range coins {
			if c <= a && dp[a-c]+1 < dp[a] {
				dp[a] = dp[a-c] + 1
			}
		}
	}
	if dp[amount] == inf {
		return -1
	}
	return dp[amount]
}

func main() {
	cases := []struct {
		coins  []int
		amount int
		want   int
	}{
		{[]int{1, 2, 5}, 11, 3},
		{[]int{2}, 3, -1},
		{[]int{1}, 0, 0},
		{[]int{1, 3, 4}, 6, 2},
		{[]int{186, 419, 83, 408}, 6249, 20},
	}
	for _, tc := range cases {
		if got := coinChange(tc.coins, tc.amount); got != tc.want {
			panic(fmt.Sprintf("coinChange(%v, %d) = %d, want %d", tc.coins, tc.amount, got, tc.want))
		}
	}
	fmt.Println("go coins: all tests passed")
}

// Output of a real run:
// go coins: all tests passed` }],
      follow: ["Number of combinations (LeetCode 518)? → ways[a] += ways[a − c] with coins in the OUTER loop.", "Number of ordered sequences? → amount in the outer loop (Combination Sum IV).", "Return the coins used? → store the coin that improved each dp[a] and walk back from A.", "Amount 10⁹ with few coins? → the table is impossible; check whether the coin system is canonical (greedy is then safe), or search over residues modulo the smallest coin."]
    },
    {
      q: `Longest Increasing Subsequence: length of the longest strictly increasing subsequence.`, l: "coding", src: `Classic · LeetCode 300 Longest Increasing Subsequence`,
      a: `<h4>What they are testing</h4>
<p>The "ending at i" DP, then whether you know the O(n log n) patience method and can explain why it is correct, including the trap that the tails array is not the subsequence. (Lesson 6.)</p>
<h4>Brute force → memo → table → optimised</h4>
<ol>
<li><b>Brute force:</b> for k from n down, check every k-element subsequence: O(2<sup>n</sup> · n).</li>
<li><b>Memo:</b> <code>f(i, prev)</code> = best from index i given the last taken index: take nums[i] if it is bigger than nums[prev], or skip it. O(n²) states.</li>
<li><b>Table:</b> <code>dp[i]</code> = LIS ending at i = 1 + max dp[j] over j &lt; i with nums[j] &lt; nums[i]. Answer: max(dp). O(n²).</li>
<li><b>Optimised:</b> keep <code>tails[k]</code>, the smallest tail of an increasing run of length k + 1. For each x, <code>bisect_left(tails, x)</code>: append if at the end, otherwise replace. Length of tails = answer. O(n log n).</li>
</ol>
<p>Measured on random arrays: <code>n=1000  O(n^2) 15.3 ms  O(n log n) 0.08 ms</code> and <code>n=10000  O(n^2) 1614.6 ms  O(n log n) 0.95 ms</code>.</p>
<h4>Complexity</h4>
<p>O(n log n) time, O(n) space. LeetCode allows n = 2,500, where O(n²) also passes; say both and give the faster one.</p>
<h4>Edge cases</h4>
<p>Empty → 0; all equal [7, 7, 7] → 1 (strict); already sorted → n; strictly decreasing → 1.</p>
<h4>Common mistakes</h4>
<ul><li><code>bisect_right</code> for a strictly increasing problem (gives 3 for [7, 7, 7]).</li>
<li>Returning <code>tails</code> as the subsequence: for [3, 4, 5, 1] it is [1, 4, 5], which is not a subsequence.</li>
<li>Returning dp[n − 1] instead of max(dp).</li></ul>`,
      code: [{ t: "Brute force, memo, O(n²) table and patience sorting, cross-checked and timed", lang: "Python", src: String.raw`"""LeetCode 300 Longest Increasing Subsequence: brute -> memo -> O(n^2) table -> O(n log n)."""
import random
import time
from bisect import bisect_left
from functools import cache
from itertools import combinations


def lis_brute(nums):
    """Largest k such that some k-element subsequence is strictly increasing. O(2^n)."""
    for k in range(len(nums), 0, -1):
        for c in combinations(nums, k):
            if all(c[i] < c[i + 1] for i in range(k - 1)):
                return k
    return 0


def lis_memo(nums):
    @cache
    def f(i, prev):                      # best from index i, last taken index prev (-1 = none)
        if i == len(nums):
            return 0
        best = f(i + 1, prev)            # skip nums[i]
        if prev == -1 or nums[prev] < nums[i]:
            best = max(best, 1 + f(i + 1, i))   # take nums[i]
        return best
    return f(0, -1)


def lis_table(nums):
    """dp[i] = longest increasing subsequence ENDING at i. O(n^2)."""
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i] and dp[j] + 1 > dp[i]:
                dp[i] = dp[j] + 1
    return max(dp, default=0)


def lis(nums):
    """Patience sorting: tails[k] = smallest tail of any increasing run of length k+1. O(n log n)."""
    tails = []
    for x in nums:
        p = bisect_left(tails, x)        # bisect_left keeps it STRICTLY increasing
        if p == len(tails):
            tails.append(x)
        else:
            tails[p] = x
    return len(tails)


if __name__ == "__main__":
    assert lis([10, 9, 2, 5, 3, 7, 101, 18]) == 4
    assert lis([0, 1, 0, 3, 2, 3]) == 4 and lis([7, 7, 7, 7]) == 1 and lis([]) == 0
    rng = random.Random(4)
    for _ in range(1000):
        a = [rng.randint(0, 8) for _ in range(rng.randint(0, 11))]
        assert lis_brute(a) == lis_memo(a) == lis_table(a) == lis(a)
    for n in (10**3, 10**4):
        a = [rng.randint(0, 10**6) for _ in range(n)]
        t = time.perf_counter(); x = lis_table(a); tt = time.perf_counter() - t
        t = time.perf_counter(); y = lis(a); tf = time.perf_counter() - t
        assert x == y
        print("n=%d  O(n^2) %.1f ms  O(n log n) %.2f ms" % (n, tt * 1e3, tf * 1e3))
    print("lis: all tests passed, 1000 random arrays agree across four versions")

# Output of a real run:
# n=1000  O(n^2) 15.3 ms  O(n log n) 0.08 ms
# n=10000  O(n^2) 1614.6 ms  O(n log n) 0.95 ms
# lis: all tests passed, 1000 random arrays agree across four versions` }],
      follow: ["Return one actual LIS? → store, for each element, the index of the tail before it; walk back (lesson 6's code).", "Count the number of LIS (LeetCode 673)? → O(n²) with a count array next to dp.", "Russian Doll Envelopes (LeetCode 354)? → sort by width ascending, height descending for ties, then LIS on heights.", "Non-decreasing instead of strictly increasing? → bisect_right."]
    },
    {
      q: `Longest Common Subsequence of two strings.`, l: "coding", src: `Classic · LeetCode 1143 Longest Common Subsequence`,
      a: `<h4>What they are testing</h4>
<p>The canonical two-string table, the walk back to rebuild the string, and the two-row space optimisation. (Lesson 4.)</p>
<h4>Brute force → memo → table → optimised</h4>
<ol>
<li><b>Brute force:</b> try every subsequence of A, longest first, and check whether it is a subsequence of B: O(2<sup>m</sup> · n).</li>
<li><b>Memo:</b> <code>f(i, j)</code> = LCS of <code>a[i:]</code> and <code>b[j:]</code>: if the first letters match, 1 + f(i+1, j+1); otherwise max(f(i+1, j), f(i, j+1)). O(m · n) states.</li>
<li><b>Table:</b> <code>dp[i][j]</code> = LCS of the first i and j letters: diagonal + 1 on a match, otherwise max(up, left). Walking back from the corner rebuilds one LCS string.</li>
<li><b>Optimised:</b> each row reads only the row above: two rows over the shorter string, O(min(m, n)) space (length only).</li>
</ol>
<h4>Why "skip one side" covers everything</h4>
<p>If the last letters differ, at least one of them is not in the LCS, so dropping one of them (up or left) loses nothing. If they match, using them is never worse (an exchange argument).</p>
<h4>Complexity</h4>
<p>O(m · n) time; O(m · n) space with reconstruction, O(min(m, n)) without.</p>
<h4>Edge cases</h4>
<p>An empty string → 0; no common letters → 0; identical strings → their length. The test also checks that the rebuilt string really is a subsequence of both inputs.</p>
<h4>Common mistakes</h4>
<ul><li>Confusing subsequence with substring (longest common substring resets to 0 on a mismatch).</li>
<li>Off-by-one between dp indices and string indices: dp[i][j] compares <code>a[i−1]</code> with <code>b[j−1]</code>.</li>
<li>Claiming the two-row version can also return the string.</li></ul>`,
      code: [{ t: "Brute force, memo, table with reconstruction and two rows, verified on 1,000 random pairs", lang: "Python", src: String.raw`"""LeetCode 1143 Longest Common Subsequence: brute -> memo -> table -> two rows, plus the string."""
import random
from functools import cache
from itertools import combinations


def lcs_brute(a, b):
    """Longest subsequence of a that is also a subsequence of b. O(2^len(a) * len(b))."""
    def is_sub(s, t):
        it = iter(t)
        return all(ch in it for ch in s)
    for k in range(len(a), 0, -1):
        for c in combinations(a, k):
            if is_sub(c, b):
                return k
    return 0


def lcs_memo(a, b):
    @cache
    def f(i, j):                         # LCS of a[i:] and b[j:]
        if i == len(a) or j == len(b):
            return 0
        if a[i] == b[j]:
            return 1 + f(i + 1, j + 1)
        return max(f(i + 1, j), f(i, j + 1))
    return f(0, 0)


def lcs_table(a, b):
    """dp[i][j] = LCS of a[:i] and b[:j]. Returns (length, one actual LCS string)."""
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            dp[i][j] = dp[i - 1][j - 1] + 1 if a[i - 1] == b[j - 1] else max(dp[i - 1][j], dp[i][j - 1])
    out, i, j = [], m, n                 # walk back from the corner
    while i and j:
        if a[i - 1] == b[j - 1]:
            out.append(a[i - 1]); i -= 1; j -= 1
        elif dp[i - 1][j] >= dp[i][j - 1]:
            i -= 1
        else:
            j -= 1
    return dp[m][n], "".join(reversed(out))


def lcs(a, b):
    """Optimised: two rows, length only. O(m*n) time, O(min(m, n)) space."""
    if len(b) > len(a):
        a, b = b, a                      # keep the row over the shorter string
    prev = [0] * (len(b) + 1)
    for ch in a:
        cur = [0] * (len(b) + 1)
        for j in range(1, len(b) + 1):
            cur[j] = prev[j - 1] + 1 if ch == b[j - 1] else max(prev[j], cur[j - 1])
        prev = cur
    return prev[-1]


if __name__ == "__main__":
    assert lcs("abcde", "ace") == 3 and lcs("abc", "def") == 0 and lcs("", "a") == 0
    assert lcs_table("abcde", "ace") == (3, "ace")
    rng = random.Random(5)
    for _ in range(1000):
        a = "".join(rng.choice("abc") for _ in range(rng.randint(0, 9)))
        b = "".join(rng.choice("abc") for _ in range(rng.randint(0, 9)))
        n, s = lcs_table(a, b)
        assert lcs_brute(a, b) == lcs_memo(a, b) == n == lcs(a, b) == len(s)
        assert lcs_brute(s, a) == len(s) == lcs_brute(s, b)   # s really is common to both
    print("lcs: all tests passed, 1000 random pairs agree, and the rebuilt string is valid")

# Output of a real run:
# lcs: all tests passed, 1000 random pairs agree, and the rebuilt string is valid` }],
      follow: ["Longest common substring? → dp[i][j] = dp[i−1][j−1] + 1 on a match, else 0; answer is the max cell.", "Shortest common supersequence? → m + n − LCS, rebuilt from the same table.", "Both strings are permutations of 1..n? → map to positions and run LIS: O(n log n).", "Minimum deletions to make two strings equal? → m + n − 2·LCS."]
    },
    {
      q: `Edit Distance: minimum inserts, deletes and replacements to convert word1 into word2.`, l: "coding", src: `Classic · LeetCode 72 Edit Distance`,
      a: `<h4>What they are testing</h4>
<p>Whether you can define the three operations as moves in a table, get the borders right, and recover the actual edits. (Lesson 4 traces the full table for <code>rashford</code> → <code>rashfrod</code>.)</p>
<h4>Brute force → memo → table → optimised</h4>
<ol>
<li><b>Brute force:</b> recurse on the last letters: equal → drop both; otherwise 1 + min of delete, insert, replace. Up to three branches per step; lesson 4 measured 4.5 million calls for two 12-letter strings.</li>
<li><b>Memo:</b> <code>f(i, j)</code> on prefixes: at most (m + 1)(n + 1) calls (130 for the same pair).</li>
<li><b>Table:</b> <code>D[i][0] = i</code>, <code>D[0][j] = j</code>; match → diagonal; otherwise 1 + min(up = delete, left = insert, diagonal = replace). Walking back gives the edits: <code>horse -&gt; ros: ['replace h-&gt;r', 'delete r', 'delete e']</code>.</li>
<li><b>Optimised:</b> two rows, O(n) space, distance only.</li>
</ol>
<h4>Complexity</h4>
<p>O(m · n) time; O(n) space for the distance, O(m · n) to recover the edits.</p>
<h4>Edge cases</h4>
<p>Both empty → 0; one empty → the other's length; identical → 0; "horse" → "ros" = 3; "intention" → "execution" = 5.</p>
<h4>Common mistakes</h4>
<ul><li>Forgetting the borders (row 0 and column 0 are not 0).</li>
<li>Adding 1 on a match.</li>
<li>Mixing up which neighbour is insert and which is delete when listing edits (the distance is still right, the edits are wrong).</li></ul>`,
      code: [{ t: "Brute force, memo, table with the edit list, and two rows, cross-checked", lang: "Python", src: String.raw`"""LeetCode 72 Edit Distance: brute -> memo -> table -> two rows, plus the list of operations."""
import random
from functools import cache


def edit_brute(a, b):
    """Plain recursion on the last letters. Up to 3 branches per step: exponential."""
    if not a or not b:
        return len(a) + len(b)
    if a[-1] == b[-1]:
        return edit_brute(a[:-1], b[:-1])
    return 1 + min(edit_brute(a[:-1], b),        # delete a's last letter
                   edit_brute(a, b[:-1]),        # insert b's last letter
                   edit_brute(a[:-1], b[:-1]))   # replace


def edit_memo(a, b):
    @cache
    def f(i, j):                         # distance between a[:i] and b[:j]
        if i == 0 or j == 0:
            return i + j
        if a[i - 1] == b[j - 1]:
            return f(i - 1, j - 1)
        return 1 + min(f(i - 1, j), f(i, j - 1), f(i - 1, j - 1))
    return f(len(a), len(b))


def edit_table(a, b):
    """Full table so the operations can be read back. Returns (distance, ops)."""
    m, n = len(a), len(b)
    D = [[i + j if i == 0 or j == 0 else 0 for j in range(n + 1)] for i in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            D[i][j] = D[i - 1][j - 1] if a[i - 1] == b[j - 1] else 1 + min(D[i - 1][j], D[i][j - 1], D[i - 1][j - 1])
    ops, i, j = [], m, n
    while i or j:
        if i and j and a[i - 1] == b[j - 1]:
            i, j = i - 1, j - 1
        elif i and j and D[i][j] == D[i - 1][j - 1] + 1:
            ops.append("replace %s->%s" % (a[i - 1], b[j - 1])); i, j = i - 1, j - 1
        elif i and D[i][j] == D[i - 1][j] + 1:
            ops.append("delete %s" % a[i - 1]); i -= 1
        else:
            ops.append("insert %s" % b[j - 1]); j -= 1
    return D[m][n], ops[::-1]


def edit_distance(a, b):
    """Optimised: two rows. O(m*n) time, O(n) space."""
    prev = list(range(len(b) + 1))
    for i in range(1, len(a) + 1):
        cur = [i] + [0] * len(b)
        for j in range(1, len(b) + 1):
            cur[j] = prev[j - 1] if a[i - 1] == b[j - 1] else 1 + min(prev[j], cur[j - 1], prev[j - 1])
        prev = cur
    return prev[-1]


if __name__ == "__main__":
    assert edit_distance("horse", "ros") == 3 and edit_distance("intention", "execution") == 5
    assert edit_distance("", "") == 0 and edit_distance("abc", "") == 3
    d, ops = edit_table("horse", "ros")
    assert d == 3 and len(ops) == 3
    print("horse -> ros:", ops)
    rng = random.Random(6)
    for _ in range(1000):
        a = "".join(rng.choice("ab") for _ in range(rng.randint(0, 7)))
        b = "".join(rng.choice("ab") for _ in range(rng.randint(0, 7)))
        d, ops = edit_table(a, b)
        assert edit_brute(a, b) == edit_memo(a, b) == d == edit_distance(a, b) == len(ops)
    print("edit: all tests passed, 1000 random pairs agree across four versions")

# Output of a real run:
# horse -> ros: ['replace h->r', 'delete r', 'delete e']
# edit: all tests passed, 1000 random pairs agree across four versions` }],
      follow: ["Different costs per operation? → weight the three terms; the table is unchanged.", "Swapping two neighbouring letters costs 1 (Damerau)? → add a fourth case reading D[i−2][j−2].", "Only answer 'is the distance ≤ k?' → fill only a band of width 2k + 1 around the diagonal: O(k · n)."]
    },
    {
      q: `Partition Equal Subset Sum: can the array be split into two subsets with equal sums?`, l: "coding", src: `Classic · LeetCode 416 Partition Equal Subset Sum`,
      a: `<h4>What they are testing</h4>
<p>Spotting that "two equal halves" means "can a subset reach total / 2", then the 0/1 subset-sum table with the downward loop. (Lesson 5.)</p>
<h4>Brute force → memo → table → optimised</h4>
<ol>
<li><b>Reduce:</b> if the total is odd, the answer is False. Otherwise ask whether some subset sums to T = total / 2 (the rest is the other half).</li>
<li><b>Brute force:</b> every subset: O(2<sup>n</sup>).</li>
<li><b>Memo:</b> <code>f(i, need)</code>: take nums[i] or skip it. O(n · T) states.</li>
<li><b>Table:</b> <code>dp[i][s]</code> = the first i numbers can make s.</li>
<li><b>Optimised:</b> one boolean row, sums looped <b>downwards</b> so each number is used once, with an early exit when T becomes reachable. A neat alternative in Python: a big integer as a bitset, <code>reach |= reach &lt;&lt; x</code>, where bit s means "s is reachable"; shifts on big integers run in C.</li>
</ol>
<h4>Complexity</h4>
<p>O(n · T) time, O(T) space. LeetCode's limits (n ≤ 200, values ≤ 100) give T ≤ 10,000, so at most 2 × 10<sup>6</sup> steps.</p>
<h4>Edge cases</h4>
<p>One element → False; odd total → False; [2, 2] → True; a single element larger than T → False straight away.</p>
<h4>Common mistakes</h4>
<ul><li>Looping sums upwards, which reuses a number and returns True for [1, 2, 5] (1 + 1 + 2 = 4 is not allowed).</li>
<li>Forgetting the odd-total check.</li>
<li>Trying a greedy (put the next number in the smaller half): it fails on simple inputs such as [3, 3, 2, 2, 2].</li></ul>`,
      code: [{ t: "Brute force, memo, 2-D table, one row and a bitset version, cross-checked on 1,000 arrays", lang: "Python", src: String.raw`"""LeetCode 416 Partition Equal Subset Sum: brute -> memo -> table -> 1-D boolean / bitset."""
import random
from functools import cache
from itertools import combinations


def can_partition_brute(nums):
    total = sum(nums)
    if total % 2:
        return False
    return any(sum(c) == total // 2 for k in range(len(nums) + 1) for c in combinations(nums, k))


def can_partition_memo(nums):
    total = sum(nums)
    if total % 2:
        return False

    @cache
    def f(i, need):                      # can nums[i:] make exactly need?
        if need == 0:
            return True
        if i == len(nums) or need < 0:
            return False
        return f(i + 1, need - nums[i]) or f(i + 1, need)
    return f(0, total // 2)


def can_partition_table(nums):
    total = sum(nums)
    if total % 2:
        return False
    T = total // 2
    dp = [[False] * (T + 1) for _ in range(len(nums) + 1)]   # dp[i][s]: first i numbers can make s
    dp[0][0] = True
    for i in range(1, len(nums) + 1):
        for s in range(T + 1):
            dp[i][s] = dp[i - 1][s] or (s >= nums[i - 1] and dp[i - 1][s - nums[i - 1]])
    return dp[-1][T]


def can_partition(nums):
    """Optimised: one row, sums looped DOWN so each number is used once. O(n*T) time, O(T) space."""
    total = sum(nums)
    if total % 2:
        return False
    T = total // 2
    can = [True] + [False] * T
    for x in nums:
        for s in range(T, x - 1, -1):
            if can[s - x]:
                can[s] = True
        if can[T]:
            return True                  # early exit
    return can[T]


def can_partition_bits(nums):
    """Same idea with a Python int as a bitset: bit s is set if sum s is reachable."""
    total = sum(nums)
    if total % 2:
        return False
    reach = 1
    for x in nums:
        reach |= reach << x
    return bool(reach >> (total // 2) & 1)


if __name__ == "__main__":
    assert can_partition([1, 5, 11, 5]) and not can_partition([1, 2, 3, 5])
    assert not can_partition([1]) and can_partition([2, 2])
    rng = random.Random(7)
    for _ in range(1000):
        a = [rng.randint(1, 12) for _ in range(rng.randint(1, 10))]
        b = can_partition_brute(a)
        assert b == can_partition_memo(a) == can_partition_table(a) == can_partition(a) == can_partition_bits(a)
    print("partition: all tests passed, 1000 random arrays agree across five versions")

# Output of a real run:
# partition: all tests passed, 1000 random arrays agree across five versions` }],
      follow: ["Minimise the difference between the halves (LeetCode 1049)? → find the largest reachable s ≤ total / 2; answer total − 2s.", "Split into k equal subsets (LeetCode 698)? → backtracking with buckets and pruning, or bitmask DP for n ≤ 16.", "Count the subsets reaching T? → integer counts instead of booleans, same downward loop."]
    },
    {
      q: `Word Break: can the string be segmented into dictionary words?`, l: "coding", src: `Classic · LeetCode 139 Word Break`,
      a: `<h4>What they are testing</h4>
<p>A 1-D DP where each cell looks back over a set of positions chosen by the input, and whether you notice the brute force blows up on inputs like "aaaa…ab". (Lesson 3.)</p>
<h4>Brute force → memo → table → optimised</h4>
<ol>
<li><b>Brute force:</b> try every dictionary word as a prefix and recurse on the rest. On "a" × 200 + "b" with words a, aa, aaa it would never finish: every way of splitting the a's is tried before discovering the b.</li>
<li><b>Memo:</b> <code>f(i)</code> = can <code>s[i:]</code> be split? At most n + 1 states.</li>
<li><b>Table:</b> <code>ok[i]</code> = <code>s[:i]</code> can be split; <code>ok[0] = True</code>; <code>ok[i]</code> is True if some j &lt; i has <code>ok[j]</code> and <code>s[j:i]</code> in the word set.</li>
<li><b>Optimised:</b> only look back as far as the longest word (L), and break on the first success. A trie of the words (Core 2, lesson 11) avoids building substrings that cannot match.</li>
</ol>
<h4>Complexity</h4>
<p>O(n · L) set lookups, each hashing a substring of length up to L: O(n · L²) time, O(n) space plus the set.</p>
<h4>Edge cases</h4>
<p>Empty string → True; empty dictionary → False for a non-empty string; words longer than the string; repeated use of the same word ("applepenapple").</p>
<h4>Common mistakes</h4>
<ul><li>Using a list for the dictionary (O(words) per lookup).</li>
<li>Greedy longest-prefix matching: with words "cats", "cat", "sand", "dog", the string "catsanddog" works only if you try "cat" after "cats" fails to continue.</li>
<li>Memoising on the remaining string instead of an index (works, but copies strings).</li></ul>`,
      code: [{ t: "Brute force, memo and table with the longest-word bound, cross-checked on 1,000 random cases", lang: "Python", src: String.raw`"""LeetCode 139 Word Break: brute -> memo -> table (with a max-word-length bound)."""
import random
from functools import cache


def word_break_brute(s, words):
    """Try every first word, recurse on the rest. Exponential on inputs like 'aaaa...b'."""
    if s == "":
        return True
    return any(s.startswith(w) and word_break_brute(s[len(w):], words) for w in words)


def word_break_memo(s, words):
    ws = set(words)

    @cache
    def f(i):                            # can s[i:] be segmented?
        if i == len(s):
            return True
        return any(s[i:j] in ws and f(j) for j in range(i + 1, len(s) + 1))
    return f(0)


def word_break(s, words):
    """Table: ok[i] = s[:i] can be segmented. Only look back as far as the longest word."""
    ws = set(words)
    L = max(map(len, ws), default=0)
    ok = [True] + [False] * len(s)
    for i in range(1, len(s) + 1):
        for j in range(max(0, i - L), i):
            if ok[j] and s[j:i] in ws:
                ok[i] = True
                break
    return ok[len(s)]


if __name__ == "__main__":
    assert word_break("leetcode", ["leet", "code"])
    assert word_break("applepenapple", ["apple", "pen"])
    assert not word_break("catsandog", ["cats", "dog", "sand", "and", "cat"])
    assert word_break("", ["a"]) and not word_break("a", [])
    assert not word_break("a" * 200 + "b", ["a", "aa", "aaa"])   # brute force would never finish
    rng = random.Random(8)
    for _ in range(1000):
        words = list({"".join(rng.choice("ab") for _ in range(rng.randint(1, 3))) for _ in range(rng.randint(1, 4))})
        s = "".join(rng.choice("ab") for _ in range(rng.randint(0, 12)))
        assert word_break_brute(s, words) == word_break_memo(s, words) == word_break(s, words)
    print("wordbreak: all tests passed, 1000 random cases agree across three versions")

# Output of a real run:
# wordbreak: all tests passed, 1000 random cases agree across three versions` }],
      follow: ["Return every sentence (LeetCode 140)? → backtracking with memo of index → list of sentences; the output can be exponential.", "Fewest words? → dp[i] = min over valid j of dp[j] + 1.", "Very large dictionary? → trie walk from each reachable index instead of slicing substrings."]
    },
    {
      q: `Unique Paths (and Unique Paths II with obstacles): count right/down paths from top-left to bottom-right.`, l: "coding", src: `Classic · LeetCode 62 Unique Paths & 63 Unique Paths II`,
      a: `<h4>What they are testing</h4>
<p>The simplest 2-D grid DP, the one-row optimisation, how obstacles change the borders, and (as a bonus) the closed-form answer. (Lessons 4 and 9.)</p>
<h4>Brute force → memo → table → optimised</h4>
<ol>
<li><b>Brute force:</b> from each cell go right or down: O(2<sup>m+n</sup>).</li>
<li><b>Memo:</b> <code>f(i, j)</code> = paths from (i, j) to the corner = f(i+1, j) + f(i, j+1); 0 off the grid or on an obstacle.</li>
<li><b>Table:</b> <code>dp[i][j] = dp[i−1][j] + dp[i][j−1]</code>, obstacles 0, start 1.</li>
<li><b>Optimised:</b> one row; <code>row[j]</code> holds "from above" until you add <code>row[j−1]</code>, "from the left". O(n) space.</li>
<li><b>Maths (no obstacles):</b> every path is m − 1 downs and n − 1 rights in some order: C(m + n − 2, m − 1). <code>unique_paths(3, 7)</code> = 28.</li>
</ol>
<h4>Complexity</h4>
<p>O(m · n) time, O(n) space; O(min(m, n)) arithmetic steps for the binomial.</p>
<h4>Edge cases</h4>
<p>A 1 × 1 grid → 1; an obstacle on the start or the end → 0; a single row with one obstacle → 0; a wall that cuts the grid → 0.</p>
<h4>Common mistakes</h4>
<ul><li>Initialising the whole first row to 1 when it contains an obstacle: cells after the obstacle are unreachable.</li>
<li>Forgetting the start cell itself can be an obstacle.</li>
<li>Using floats for the binomial (math.comb is exact).</li></ul>`,
      code: [{ t: "Brute force, memo, table, one row and the binomial, cross-checked on 1,000 random grids", lang: "Python", src: String.raw`"""LeetCode 62 / 63 Unique Paths (and with obstacles): brute -> memo -> table -> one row -> maths."""
import math
import random
from functools import cache


def paths_brute(grid):
    m, n = len(grid), len(grid[0])

    def go(i, j):
        if i >= m or j >= n or grid[i][j] == 1:
            return 0
        if (i, j) == (m - 1, n - 1):
            return 1
        return go(i + 1, j) + go(i, j + 1)
    return go(0, 0)


def paths_memo(grid):
    m, n = len(grid), len(grid[0])

    @cache
    def f(i, j):                         # paths from (i, j) to the corner
        if i >= m or j >= n or grid[i][j] == 1:
            return 0
        if (i, j) == (m - 1, n - 1):
            return 1
        return f(i + 1, j) + f(i, j + 1)
    return f(0, 0)


def paths_table(grid):
    m, n = len(grid), len(grid[0])
    dp = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            if grid[i][j] == 1:
                continue                 # an obstacle: 0 ways to stand here
            if i == 0 and j == 0:
                dp[i][j] = 1
            else:
                dp[i][j] = (dp[i - 1][j] if i else 0) + (dp[i][j - 1] if j else 0)
    return dp[-1][-1]


def unique_paths_with_obstacles(grid):
    """Optimised: one row. row[j] holds 'from above' until we add 'from the left'. O(n) space."""
    n = len(grid[0])
    row = [0] * n
    row[0] = 1
    for r in grid:
        for j in range(n):
            if r[j] == 1:
                row[j] = 0
            elif j:
                row[j] += row[j - 1]
    return row[-1]


def unique_paths(m, n):
    """No obstacles: choose which m-1 of the m+n-2 moves go down."""
    return math.comb(m + n - 2, m - 1)


if __name__ == "__main__":
    assert unique_paths(3, 7) == 28 and unique_paths(3, 2) == 3 and unique_paths(1, 1) == 1
    assert unique_paths_with_obstacles([[0, 0, 0], [0, 1, 0], [0, 0, 0]]) == 2
    assert unique_paths_with_obstacles([[1]]) == 0 and unique_paths_with_obstacles([[0, 1]]) == 0
    rng = random.Random(9)
    for _ in range(1000):
        m, n = rng.randint(1, 6), rng.randint(1, 6)
        g = [[1 if rng.random() < 0.2 else 0 for _ in range(n)] for _ in range(m)]
        b = paths_brute(g)
        assert b == paths_memo(g) == paths_table(g) == unique_paths_with_obstacles(g)
        assert unique_paths(m, n) == paths_brute([[0] * n for _ in range(m)])
    print("paths: all tests passed, 1000 random grids agree across five versions")

# Output of a real run:
# paths: all tests passed, 1000 random grids agree across five versions` }],
      follow: ["Minimum path sum (LeetCode 64)? → min instead of sum, plus the cell cost (lesson 4's stadium grid).", "Moves in four directions? → paths can now loop, so there is no fill order; counting simple paths becomes backtracking, shortest path becomes BFS.", "Answer mod 10⁹ + 7 for a huge grid? → C(m + n − 2, m − 1) with factorial tables (lesson 9)."]
    },
    {
      q: `Decode Ways: count decodings of a digit string where 'A' = 1 … 'Z' = 26.`, l: "coding", src: `Classic · LeetCode 91 Decode Ways`,
      a: `<h4>What they are testing</h4>
<p>A counting DP with validity rules, mainly the handling of zeros. Most wrong answers come from "0", "10", "100" and "27". (Lesson 3.)</p>
<h4>Brute force → memo → table → optimised</h4>
<ol>
<li><b>Brute force:</b> produce every decoding as letters and count them. For "226": <code>BBF</code>, <code>BZ</code>, <code>VF</code>, so 3. Exponential.</li>
<li><b>Memo:</b> <code>f(i)</code> = ways to decode <code>s[i:]</code>: 0 if <code>s[i]</code> is "0"; otherwise f(i+1), plus f(i+2) if the two digits make 10 to 26.</li>
<li><b>Table:</b> <code>dp[i]</code> = ways to decode <code>s[:i]</code>; add <code>dp[i−1]</code> if the last digit is not 0, add <code>dp[i−2]</code> if the last two digits are 10 to 26.</li>
<li><b>Optimised:</b> two variables, O(1) space.</li>
</ol>
<h4>Complexity</h4>
<p>O(n) time, O(1) space.</p>
<h4>Edge cases</h4>
<p>"0" → 0; "06" → 0 (leading zero is not "6"); "10" → 1; "100" → 0 (the second 0 cannot stand alone or pair as "00"); "27" → 1 (27 is not a letter); "2101" → 1. The random test mixes many zeros on purpose.</p>
<h4>Common mistakes</h4>
<ul><li>Treating "06" as a valid two-digit code (int("06") is 6, so check the first digit, or check 10 ≤ value ≤ 26).</li>
<li>Forgetting that a lone "0" contributes 0 ways, not dp[i−1].</li>
<li>Returning 1 for an empty string when the problem says the input is non-empty: ask.</li></ul>`,
      code: [{ t: "Brute force that lists real decodings, memo, table and two variables, checked on 2,000 strings", lang: "Python", src: String.raw`"""LeetCode 91 Decode Ways: brute -> memo -> table -> two variables."""
import random
from functools import cache


def decode_brute(s):
    """Produce every actual decoding as letters, then count them. Exponential, obviously correct."""
    if s == "":
        return [""]
    out = []
    for k in (1, 2):
        piece = s[:k]
        if len(piece) == k and piece[0] != "0" and 1 <= int(piece) <= 26:
            letter = chr(ord("A") + int(piece) - 1)
            out += [letter + rest for rest in decode_brute(s[k:])]
    return out


def decode_memo(s):
    @cache
    def f(i):                            # ways to decode s[i:]
        if i == len(s):
            return 1
        if s[i] == "0":
            return 0
        n = f(i + 1)
        if i + 1 < len(s) and 10 <= int(s[i:i + 2]) <= 26:
            n += f(i + 2)
        return n
    return f(0)


def decode_table(s):
    n = len(s)
    dp = [0] * (n + 1)                   # dp[i] = ways to decode s[:i]
    dp[0] = 1
    for i in range(1, n + 1):
        if s[i - 1] != "0":
            dp[i] += dp[i - 1]                       # last piece is one digit
        if i >= 2 and 10 <= int(s[i - 2:i]) <= 26:
            dp[i] += dp[i - 2]                       # last piece is two digits
    return dp[n]


def num_decodings(s):
    """Optimised: two variables. O(n) time, O(1) space."""
    prev2, prev1 = 0, 1                  # dp[i-2], dp[i-1]; dp[-1] treated as 0
    for i in range(len(s)):
        cur = prev1 if s[i] != "0" else 0
        if i >= 1 and 10 <= int(s[i - 1:i + 1]) <= 26:
            cur += prev2 if i >= 2 else 1
        prev2, prev1 = prev1, cur
    return prev1


if __name__ == "__main__":
    assert num_decodings("12") == 2 and num_decodings("226") == 3
    assert num_decodings("06") == 0 and num_decodings("10") == 1 and num_decodings("2101") == 1
    assert num_decodings("0") == 0 and num_decodings("27") == 1 and num_decodings("100") == 0
    assert sorted(decode_brute("226")) == ["BBF", "BZ", "VF"]
    rng = random.Random(10)
    for _ in range(2000):
        s = "".join(rng.choice("0123456789" if rng.random() < 0.3 else "0126") for _ in range(rng.randint(1, 10)))
        b = len(set(decode_brute(s)))
        assert b == decode_memo(s) == decode_table(s) == num_decodings(s), s
    print("decode: all tests passed, 2000 random digit strings agree across four versions")

# Output of a real run:
# decode: all tests passed, 2000 random digit strings agree across four versions` }],
      follow: ["'*' can be any digit 1–9 (LeetCode 639)? → same DP with counts of how many digits each wildcard can be, mod 10⁹ + 7.", "Return all decodings? → backtracking; the output can be exponential.", "Stream of digits? → the two-variable version already processes one digit at a time."]
    },
    {
      q: `Subsets: return all subsets (the power set) of distinct integers.`, l: "coding", src: `Classic · LeetCode 78 Subsets`,
      a: `<h4>What they are testing</h4>
<p>The backtracking template where every node is an answer, the copy at the goal, and the duplicate-skipping rule for the follow-up. (Lesson 1.)</p>
<h4>Brute force → backtracking → iterative</h4>
<p>There is nothing to memoise: all 2<sup>n</sup> subsets must be produced, so no method can beat O(n · 2<sup>n</sup>). The question is which clean way you choose.</p>
<ol>
<li><b>Bitmask (brute force):</b> each number from 0 to 2<sup>n</sup> − 1 is a subset; bit i says whether to take nums[i] (lesson 8).</li>
<li><b>Backtracking:</b> record <code>path[:]</code> at every call, then for each i from start: append, recurse with i + 1, pop. Produces subsets in lexicographic order of indices.</li>
<li><b>Iterative:</b> start with [[]]; each new number doubles the list by adding itself to every existing subset.</li>
</ol>
<h4>Subsets II (duplicates)</h4>
<p>Sort, then inside the loop skip <code>nums[i]</code> if <code>i &gt; start</code> and it equals <code>nums[i − 1]</code>. That stops the same value starting two branches at the same depth, but still allows [2, 2] deeper down.</p>
<h4>Complexity</h4>
<p>O(n · 2<sup>n</sup>) time and output size; O(n) extra space for the path and recursion.</p>
<h4>Edge cases</h4>
<p>Empty input → [[]] (one subset, the empty one); one element → [[], [x]]; duplicates (II).</p>
<h4>Common mistakes</h4>
<ul><li>Appending <code>path</code> instead of a copy.</li>
<li>Recording only at leaves, which misses every subset shorter than n (or, with the include/exclude template, records correctly but at a different place: be consistent).</li>
<li>Duplicate skipping with <code>i &gt; 0</code> instead of <code>i &gt; start</code>, which removes valid subsets like [2, 2].</li></ul>`,
      code: [{ t: "Bitmask, backtracking, iterative and Subsets II, checked against brute force", lang: "Python", src: String.raw`"""LeetCode 78 Subsets (and 90 Subsets II): bitmask brute force -> backtracking -> iterative."""
import random
from itertools import combinations


def subsets_mask(nums):
    """Brute force: every number from 0 to 2^n - 1 is one subset (bit i = take nums[i])."""
    n = len(nums)
    return [[nums[i] for i in range(n) if m >> i & 1] for m in range(1 << n)]


def subsets(nums):
    """Backtracking: record the path at EVERY node, not only at leaves."""
    out, path = [], []

    def dfs(start):
        out.append(path[:])              # copy: path keeps changing after this
        for i in range(start, len(nums)):
            path.append(nums[i])
            dfs(i + 1)                   # i + 1: each number used at most once
            path.pop()
    dfs(0)
    return out


def subsets_iterative(nums):
    """Start with [[]]; each new number doubles the list."""
    out = [[]]
    for x in nums:
        out += [s + [x] for s in out]
    return out


def subsets_with_dup(nums):
    """Subsets II: sort, then skip a value equal to its left neighbour AT THE SAME DEPTH."""
    nums = sorted(nums)
    out, path = [], []

    def dfs(start):
        out.append(path[:])
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue
            path.append(nums[i])
            dfs(i + 1)
            path.pop()
    dfs(0)
    return out


def canon(list_of_lists):
    return sorted(tuple(sorted(s)) for s in list_of_lists)


if __name__ == "__main__":
    assert subsets([1, 2, 3]) == [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]
    assert subsets([]) == [[]]
    assert canon(subsets_with_dup([1, 2, 2])) == canon([[], [1], [1, 2], [1, 2, 2], [2], [2, 2]])
    rng = random.Random(11)
    for _ in range(500):
        a = rng.sample(range(-5, 15), rng.randint(0, 8))
        assert canon(subsets(a)) == canon(subsets_mask(a)) == canon(subsets_iterative(a))
        assert len(subsets(a)) == 2 ** len(a)
        d = [rng.randint(0, 3) for _ in range(rng.randint(0, 7))]
        expected = sorted(set(c for k in range(len(d) + 1) for c in combinations(sorted(d), k)))
        assert canon(subsets_with_dup(d)) == expected
    print("subsets: all tests passed, 500 random inputs match the bitmask and itertools brute force")

# Output of a real run:
# subsets: all tests passed, 500 random inputs match the bitmask and itertools brute force` }],
      follow: ["Only subsets of size k (Combinations, LeetCode 77)? → record when len(path) == k; prune when fewer than k − len(path) numbers remain.", "Subsets whose sum is a target? → that is Combination Sum II; sort and break once the sum is exceeded.", "n = 40 and you need the count of subsets with sum ≤ S? → meet in the middle: enumerate each half (2²⁰), sort one, binary search."]
    },
    {
      q: `Permutations: return all orderings of distinct integers (follow-up: with duplicates).`, l: "coding", src: `Classic · LeetCode 46 Permutations & 47 Permutations II`,
      a: `<h4>What they are testing</h4>
<p>Backtracking with a <code>used</code> array instead of a start index, and the subtle duplicate rule for Permutations II. (Lesson 1.)</p>
<h4>Brute force → backtracking</h4>
<ol>
<li><b>Brute force:</b> <code>itertools.permutations</code>, and a set to remove duplicates for II. Fine to mention; the interviewer wants the algorithm.</li>
<li><b>Backtracking:</b> at each depth, try every index not yet used: mark, append, recurse, unmark, pop. A full path is one permutation.</li>
<li><b>Permutations II:</b> sort; skip <code>nums[i]</code> if it equals <code>nums[i−1]</code> and <code>nums[i−1]</code> is <b>not</b> currently used. Meaning: an identical value was already tried in this position, so this branch would repeat it.</li>
</ol>
<p>An alternative is swapping elements in place (swap i with each later position, recurse, swap back), which avoids the used array but produces permutations in a different order.</p>
<h4>Complexity</h4>
<p>n! permutations, each copied in O(n): O(n · n!) time. n = 8 is 40,320 permutations; n = 12 is 479 million, so the constraint is always small.</p>
<h4>Edge cases</h4>
<p>Empty → [[]]; one element; all equal [1, 1, 1] → one permutation.</p>
<h4>Common mistakes</h4>
<ul><li>Using a start index as in subsets, which produces only one ordering.</li>
<li>Writing <code>used[i − 1]</code> instead of <code>not used[i − 1]</code> in II: it still deduplicates but explores far more branches; know which one you wrote and why.</li>
<li>Removing duplicates with a set of tuples at the end: correct but wastes time generating them.</li></ul>`,
      code: [{ t: "Permutations I and II, checked against itertools on 300 random inputs", lang: "Python", src: String.raw`"""LeetCode 46 / 47 Permutations: brute force (itertools) -> backtracking with a used[] array."""
import random
from itertools import permutations


def permute(nums):
    out, path = [], []
    used = [False] * len(nums)

    def dfs():
        if len(path) == len(nums):
            out.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True; path.append(nums[i])      # choose
            dfs()                                     # explore
            path.pop(); used[i] = False               # unchoose
    dfs()
    return out


def permute_unique(nums):
    """Permutations II: sort; skip nums[i] if it equals nums[i-1] and nums[i-1] is NOT in use
    (that means the same value was already tried at this position)."""
    nums = sorted(nums)
    out, path = [], []
    used = [False] * len(nums)

    def dfs():
        if len(path) == len(nums):
            out.append(path[:])
            return
        for i in range(len(nums)):
            if used[i] or (i > 0 and nums[i] == nums[i - 1] and not used[i - 1]):
                continue
            used[i] = True; path.append(nums[i])
            dfs()
            path.pop(); used[i] = False
    dfs()
    return out


if __name__ == "__main__":
    assert permute([1, 2, 3]) == [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]
    assert permute([]) == [[]] and permute([0]) == [[0]]
    assert permute_unique([1, 1, 2]) == [[1, 1, 2], [1, 2, 1], [2, 1, 1]]
    rng = random.Random(12)
    for _ in range(300):
        a = rng.sample(range(10), rng.randint(0, 6))
        assert sorted(permute(a)) == sorted(map(list, permutations(a)))
        d = [rng.randint(0, 2) for _ in range(rng.randint(0, 7))]
        assert sorted(permute_unique(d)) == sorted(map(list, set(permutations(d))))
    print("perms: all tests passed, 300 random inputs match itertools.permutations")

# Output of a real run:
# perms: all tests passed, 300 random inputs match itertools.permutations` }],
      follow: ["Next permutation in place (LeetCode 31)? → find the last i with a[i] < a[i+1], swap with the last larger element, reverse the suffix; O(n).", "k-th permutation (LeetCode 60)? → factorial number system: pick each digit by k // (n−1)!; no enumeration.", "Permutations with a constraint (no two adjacent equal)? → same template, prune on the constraint."]
    },
    {
      q: `Combination Sum: all unique combinations of candidates (reusable) that sum to a target.`, l: "coding", src: `Classic · LeetCode 39 Combination Sum`,
      a: `<h4>What they are testing</h4>
<p>The reuse rule (recurse with i, not i + 1), avoiding duplicate combinations by only moving forward, and the sort-and-break prune. Lesson 1's diagram is this exact problem's real call tree.</p>
<h4>Brute force → backtracking → counting DP</h4>
<ol>
<li><b>Brute force:</b> every multiset of up to target / min(candidates) numbers, filtered by sum (<code>combinations_with_replacement</code>).</li>
<li><b>Backtracking:</b> sort; <code>dfs(start, remaining)</code>; for i from start: if <code>nums[i] &gt; remaining</code> break; append, recurse with <code>(i, remaining − nums[i])</code>, pop. Starting from i (never earlier) means each combination is built in sorted order once. On [2, 3, 6, 7] with target 7: 10 calls with the break, 28 without (lesson 1).</li>
<li><b>If only the count is needed:</b> it is coin-change counting, <code>ways[a] += ways[a − c]</code> with candidates in the outer loop. The test checks the backtracking output size equals that count on 500 random cases.</li>
</ol>
<h4>Complexity</h4>
<p>Output-sensitive. A loose bound is O(k<sup>T/m</sup>) calls for k candidates, target T and smallest candidate m; in practice the number and length of the answers dominate.</p>
<h4>Edge cases</h4>
<p>Target smaller than every candidate → []; a candidate equal to the target; candidate 1 with a large target (many answers).</p>
<h4>Common mistakes</h4>
<ul><li>Recursing with i + 1 (that is Combination Sum II, no reuse).</li>
<li>Looping from 0 at every level, which produces [2, 3, 2] and [3, 2, 2] as separate answers.</li>
<li>Using <code>continue</code> instead of <code>break</code> after sorting: correct but loses the prune.</li></ul>`,
      code: [{ t: "Backtracking with sort and break, checked against brute force and the counting DP", lang: "Python", src: String.raw`"""LeetCode 39 Combination Sum: brute force -> backtracking with sort + break -> counting DP."""
import random
from itertools import combinations_with_replacement


def combo_brute(candidates, target):
    """Every multiset of size 1..target//min, keep those with the right sum."""
    res = set()
    for k in range(1, target // min(candidates) + 1):
        for c in combinations_with_replacement(sorted(candidates), k):
            if sum(c) == target:
                res.add(c)
    return sorted(res)


def combination_sum(candidates, target):
    nums = sorted(candidates)
    out, path = [], []

    def dfs(start, remaining):
        if remaining == 0:
            out.append(path[:])
            return
        for i in range(start, len(nums)):
            if nums[i] > remaining:
                break                    # sorted: no later candidate fits either
            path.append(nums[i])
            dfs(i, remaining - nums[i])  # i, not i + 1: the same number may be reused
            path.pop()
    dfs(0, target)
    return out


def count_combinations(candidates, target):
    """If only the COUNT is needed: unbounded-knapsack counting, candidates in the outer loop."""
    ways = [1] + [0] * target
    for c in candidates:
        for a in range(c, target + 1):
            ways[a] += ways[a - c]
    return ways[target]


if __name__ == "__main__":
    assert combination_sum([2, 3, 6, 7], 7) == [[2, 2, 3], [7]]
    assert combination_sum([2, 3, 5], 8) == [[2, 2, 2, 2], [2, 3, 3], [3, 5]]
    assert combination_sum([2], 1) == []
    rng = random.Random(13)
    for _ in range(500):
        cands = rng.sample(range(2, 12), rng.randint(1, 4))
        target = rng.randint(1, 24)
        got = combination_sum(cands, target)
        assert [tuple(c) for c in got] == combo_brute(cands, target)
        assert len(got) == count_combinations(cands, target)
    print("combsum: all tests passed, 500 random cases match brute force and the counting DP")

# Output of a real run:
# combsum: all tests passed, 500 random cases match brute force and the counting DP` }],
      follow: ["Each candidate at most once, input has duplicates (LeetCode 40)? → recurse with i + 1 and skip equal neighbours at the same depth.", "Exactly k numbers from 1..9 (LeetCode 216)? → add a length check and a feasibility prune.", "Order matters (LeetCode 377)? → it is a count: dp over the amount with candidates in the inner loop."]
    },
    {
      q: `N-Queens: place n queens on an n×n board so that none attack each other; return all boards.`, l: "coding", src: `Classic · LeetCode 51 N-Queens`,
      a: `<h4>What they are testing</h4>
<p>Constraint pruning, O(1) attack checks with column and diagonal sets, and clean board output. (Lesson 1 measures it.)</p>
<h4>Brute force → backtracking → bitmasks</h4>
<ol>
<li><b>Brute force:</b> one queen per row and per column is a permutation of columns; check diagonals at the end: O(n! · n²). Lesson 1's even cruder version (any column for any row, n<sup>n</sup> boards) checked 16.7 million boards for n = 8 in about 5 s.</li>
<li><b>Backtracking:</b> place row by row. Keep three sets: used columns, <code>r − c</code> (constant along one diagonal direction) and <code>r + c</code> (constant along the other). Skip attacked squares before recursing. n = 8: 2,057 calls.</li>
<li><b>Bitmasks (count only):</b> three integers instead of three sets; <code>free = full &amp; ~(cols | d1 | d2)</code>; take the lowest free bit with <code>free &amp; -free</code>; shift the diagonal masks by one as you go down a row. Real timings: <code>n=10 solutions=724  sets 22.3 ms  bitmasks 6.3 ms</code>; <code>n=12 solutions=14200  sets 588.1 ms  bitmasks 161.9 ms</code>.</li>
</ol>
<h4>Complexity</h4>
<p>Exponential (roughly O(n!) with heavy pruning). Solution counts grow fast: 92 for n = 8, 724 for n = 10, 14,200 for n = 12.</p>
<h4>Edge cases</h4>
<p>n = 1 → one board; n = 2 and n = 3 → no solutions.</p>
<h4>Common mistakes</h4>
<ul><li>Checking attacks by scanning the board (O(n) per check instead of O(1)).</li>
<li>Getting the diagonal keys wrong (r − c for one direction, r + c for the other).</li>
<li>Forgetting to remove the queen from all three sets when backtracking.</li></ul>`,
      code: [{ t: "Permutation brute force, backtracking with sets, and the bitmask counter, with real timings", lang: "Python", src: String.raw`"""LeetCode 51 N-Queens: brute force over permutations -> backtracking with sets -> bitmasks."""
import time
from itertools import permutations


def queens_brute(n):
    """One queen per row and per column = a permutation; check diagonals at the end. O(n! * n^2)."""
    sols = []
    for p in permutations(range(n)):
        if all(abs(p[i] - p[j]) != j - i for i in range(n) for j in range(i + 1, n)):
            sols.append(list(p))
    return sols


def solve_n_queens(n):
    cols, d1, d2 = set(), set(), set()   # d1: r - c is constant on a "\" diagonal; d2: r + c on "/"
    place, out = [], []

    def dfs(r):
        if r == n:
            out.append(["." * c + "Q" + "." * (n - c - 1) for c in place])
            return
        for c in range(n):
            if c in cols or r - c in d1 or r + c in d2:
                continue                 # attacked: prune before recursing
            cols.add(c); d1.add(r - c); d2.add(r + c); place.append(c)
            dfs(r + 1)
            cols.remove(c); d1.remove(r - c); d2.remove(r + c); place.pop()
    dfs(0)
    return out


def total_n_queens(n):
    """Count only (LeetCode 52), with ints as bitsets: much less overhead than sets."""
    full = (1 << n) - 1

    def dfs(cols, d1, d2):
        if cols == full:
            return 1
        count = 0
        free = full & ~(cols | d1 | d2)
        while free:
            bit = free & -free           # lowest free column
            free ^= bit
            count += dfs(cols | bit, (d1 | bit) << 1 & full, (d2 | bit) >> 1)
        return count
    return dfs(0, 0, 0)


if __name__ == "__main__":
    assert solve_n_queens(4) == [[".Q..", "...Q", "Q...", "..Q."], ["..Q.", "Q...", "...Q", ".Q.."]]
    assert solve_n_queens(1) == [["Q"]] and solve_n_queens(2) == [] and solve_n_queens(3) == []
    for n in range(1, 9):
        boards = solve_n_queens(n)
        as_cols = [[row.index("Q") for row in b] for b in boards]
        assert sorted(as_cols) == queens_brute(n)
        assert len(boards) == total_n_queens(n)
    for n in (8, 10, 12):
        t = time.perf_counter(); a = len(solve_n_queens(n)); ts = time.perf_counter() - t
        t = time.perf_counter(); b = total_n_queens(n); tb = time.perf_counter() - t
        assert a == b
        print("n=%d solutions=%d  sets %.1f ms  bitmasks %.1f ms" % (n, a, ts * 1e3, tb * 1e3))
    print("nqueens: all tests passed, n = 1..8 match the permutation brute force")

# Output of a real run:
# n=8 solutions=92  sets 1.2 ms  bitmasks 0.3 ms
# n=10 solutions=724  sets 22.3 ms  bitmasks 6.3 ms
# n=12 solutions=14200  sets 588.1 ms  bitmasks 161.9 ms
# nqueens: all tests passed, n = 1..8 match the permutation brute force` }],
      follow: ["Count only (LeetCode 52)? → the bitmask version; also halve the work by symmetry (place the first queen in the left half and double).", "Sudoku solver (LeetCode 37)? → same template with row, column and box sets; choose the cell with the fewest options first.", "One solution for n = 1,000? → backtracking is too slow; there are constructive formulas, or local search (min-conflicts)."]
    },
    {
      q: `Jump Game I and II: can you reach the last index, and what is the minimum number of jumps?`, l: "coding", src: `Classic · LeetCode 55 Jump Game & 45 Jump Game II`,
      a: `<h4>What they are testing</h4>
<p>Whether you can go from an O(n²) DP to an O(n) greedy and justify it ("greedy stays ahead"). (Lesson 7.)</p>
<h4>Brute force → memo → table → greedy</h4>
<ol>
<li><b>Brute force:</b> from index i try every jump length 1..nums[i]: exponential.</li>
<li><b>Memo:</b> <code>f(i)</code> = fewest jumps from i to the end = 1 + min f(i + s). O(n · max jump).</li>
<li><b>Table:</b> <code>dp[i]</code> = fewest jumps to reach i; relax every i + s from each reachable i. O(n²) worst case.</li>
<li><b>Greedy I:</b> track <code>furthest</code> reachable index; if the loop reaches an index beyond it, return False. O(n), O(1).</li>
<li><b>Greedy II:</b> treat it as BFS by levels. [start, end] is the range reachable with the current number of jumps; while scanning it, track the furthest the next jump could reach; when i reaches end, jump: <code>jumps += 1, end = furthest</code>.</li>
</ol>
<h4>Why the greedy is correct</h4>
<p>After k jumps, the set of reachable indices is a prefix [0, end<sub>k</sub>], and end<sub>k</sub> is the largest value any strategy can achieve in k jumps (induction: the next level's furthest point is the max of i + nums[i] over the current level). So no strategy reaches the end in fewer jumps.</p>
<h4>Complexity</h4>
<p>O(n) time, O(1) space for both.</p>
<h4>Edge cases</h4>
<p>Single element → True / 0 jumps; a zero you cannot pass ([3, 2, 1, 0, 4] → False); a zero you can jump over ([2, 0, 1] → True).</p>
<h4>Common mistakes</h4>
<ul><li>Looping to the last index in Jump Game II, which adds an extra jump when you are already there (loop to n − 2).</li>
<li>Jumping greedily to the cell with the largest value instead of the largest i + nums[i].</li></ul>`,
      code: [{ t: "Brute force, memo, table and both greedies, checked on 2,000 random arrays", lang: "Python", src: String.raw`"""LeetCode 55 / 45 Jump Game I and II: brute -> memo -> table -> greedy."""
import random
from functools import cache


def can_jump_brute(nums):
    def go(i):
        if i >= len(nums) - 1:
            return True
        return any(go(i + s) for s in range(1, nums[i] + 1))
    return go(0)


def min_jumps_memo(nums):
    INF = float("inf")

    @cache
    def f(i):                            # fewest jumps from i to the end
        if i >= len(nums) - 1:
            return 0
        return min((1 + f(i + s) for s in range(1, nums[i] + 1)), default=INF)
    return f(0)


def min_jumps_table(nums):
    INF = float("inf")
    n = len(nums)
    dp = [INF] * n                       # dp[i] = fewest jumps to REACH i
    dp[0] = 0
    for i in range(n):
        for s in range(1, nums[i] + 1):
            if i + s < n:
                dp[i + s] = min(dp[i + s], dp[i] + 1)
    return dp[-1]


def can_jump(nums):
    """Greedy I: track the furthest index reachable so far. O(n), O(1)."""
    furthest = 0
    for i, step in enumerate(nums):
        if i > furthest:
            return False                 # a gap we can never cross
        furthest = max(furthest, i + step)
    return True


def jump(nums):
    """Greedy II: BFS by levels. [start, end] is the set reachable with 'jumps' jumps. O(n), O(1)."""
    jumps, end, furthest = 0, 0, 0
    for i in range(len(nums) - 1):
        furthest = max(furthest, i + nums[i])
        if i == end:                     # used up this level: one more jump
            jumps += 1
            end = furthest
    return jumps


if __name__ == "__main__":
    assert can_jump([2, 3, 1, 1, 4]) and not can_jump([3, 2, 1, 0, 4]) and can_jump([0])
    assert jump([2, 3, 1, 1, 4]) == 2 and jump([2, 3, 0, 1, 4]) == 2 and jump([0]) == 0
    rng = random.Random(15)
    for _ in range(2000):
        a = [rng.randint(0, 4) for _ in range(rng.randint(1, 12))]
        assert can_jump(a) == can_jump_brute(a)
        if can_jump(a):                  # Jump Game II guarantees the end is reachable
            assert jump(a) == min_jumps_memo(a) == min_jumps_table(a)
    print("jump: all tests passed, 2000 random arrays match brute force and DP")

# Output of a real run:
# jump: all tests passed, 2000 random arrays match brute force and DP` }, { t: "Go version of both greedies", lang: "Go", src: String.raw`package main

import "fmt"

// jump returns the fewest jumps to reach the last index (Jump Game II).
func jump(nums []int) int {
	jumps, end, furthest := 0, 0, 0
	for i := 0; i < len(nums)-1; i++ {
		furthest = max(furthest, i+nums[i]) // built-in max since Go 1.21
		if i == end {
			jumps++
			end = furthest
		}
	}
	return jumps
}

// canJump reports whether the last index is reachable (Jump Game I).
func canJump(nums []int) bool {
	furthest := 0
	for i, step := range nums {
		if i > furthest {
			return false
		}
		furthest = max(furthest, i+step)
	}
	return true
}

func main() {
	if jump([]int{2, 3, 1, 1, 4}) != 2 || jump([]int{0}) != 0 || jump([]int{1, 2}) != 1 {
		panic("jump failed")
	}
	if !canJump([]int{2, 3, 1, 1, 4}) || canJump([]int{3, 2, 1, 0, 4}) {
		panic("canJump failed")
	}
	fmt.Println("go jump: all tests passed")
}

// Output of a real run:
// go jump: all tests passed` }],
      follow: ["Jump Game III (jump exactly ±nums[i], LeetCode 1306)? → BFS or DFS over indices with a visited set.", "Return the path of jumps? → record, at each level, the index that produced the new furthest point.", "Minimum cost instead of minimum jumps? → DP or Dijkstra; the greedy no longer applies."]
    },
    {
      q: `Task Scheduler: minimum time slots to run tasks when equal tasks need n idle slots between them.`, l: "coding", src: `Classic · LeetCode 621 Task Scheduler`,
      a: `<h4>What they are testing</h4>
<p>Seeing that the most frequent task decides the answer, deriving the counting formula, and being able to back it with a simulation. (Lesson 7.)</p>
<h4>Brute force → simulation → formula</h4>
<ol>
<li><b>Brute force:</b> breadth-first search over states (remaining counts, cooldowns), trying every task or idle at each slot. Exponential; used only as a test oracle on tiny inputs.</li>
<li><b>Greedy simulation:</b> each slot, run the available task with the most copies left (a max-heap), and park it in a queue until its cooldown ends. O(T log k) for T tasks and k distinct types.</li>
<li><b>Formula:</b> let m be the highest count and t the number of task types with that count. The m copies of a most frequent task need m − 1 gaps of n slots, giving (m − 1)(n + 1) slots plus a final row of t tasks. If there are enough other tasks to fill all gaps, no idle is needed and the answer is just the number of tasks: <code>max(len(tasks), (m − 1)(n + 1) + t)</code>.</li>
</ol>
<p>Example: AAABBB, n = 2 → m = 3, t = 2: (3 − 1)(3) + 2 = 8, the schedule A B idle A B idle A B.</p>
<h4>Complexity</h4>
<p>O(T) to count; O(1) for the formula (26 letters).</p>
<h4>Edge cases</h4>
<p>n = 0 → number of tasks; one task type; many types with few copies (the max picks len(tasks)). The random test compares all three versions on 400 inputs.</p>
<h4>Common mistakes</h4>
<ul><li>Forgetting the <code>max(len(tasks), …)</code>: with many distinct tasks the formula alone undercounts.</li>
<li>Forgetting ties for the top count (t).</li>
<li>Simulating with a plain sort each slot (works, but slower and easy to get wrong).</li></ul>`,
      code: [{ t: "Exhaustive search, heap simulation and the formula, checked on 400 random inputs", lang: "Python", src: String.raw`"""LeetCode 621 Task Scheduler: simulation brute force -> heap simulation -> counting formula."""
import heapq
import random
from collections import Counter, deque


def least_interval_brute(tasks, n):
    """Try every choice at every time slot (BFS over states). Tiny inputs only."""
    start = (tuple(sorted(Counter(tasks).items())), ())   # (remaining counts, cooldown per task)
    q, seen = deque([(start, 0)]), {start}
    while q:
        (rem, cool), t = q.popleft()
        if not rem:
            return t
        cd = dict(cool)
        options = [None] + [k for k, c in rem if cd.get(k, 0) == 0]
        for pick in options:
            r = dict(rem)
            ncd = {k: max(0, v - 1) for k, v in cd.items()}
            if pick is not None:
                r[pick] -= 1
                if r[pick] == 0:
                    del r[pick]
                ncd[pick] = n
            state = (tuple(sorted(r.items())), tuple(sorted((k, v) for k, v in ncd.items() if v)))
            if state not in seen:
                seen.add(state)
                q.append((state, t + 1))


def least_interval_heap(tasks, n):
    """Greedy simulation: each slot run the available task with the most copies left."""
    heap = [-c for c in Counter(tasks).values()]
    heapq.heapify(heap)
    waiting = deque()                    # (time it becomes available, -count)
    t = 0
    while heap or waiting:
        t += 1
        if heap:
            c = heapq.heappop(heap) + 1
            if c:
                waiting.append((t + n, c))
        if waiting and waiting[0][0] == t:
            heapq.heappush(heap, waiting.popleft()[1])
    return t


def least_interval(tasks, n):
    """Formula: the most frequent task forces (max_count - 1) blocks of length n + 1, plus a last
    row with every task that ties for the maximum. If there are more tasks, no idle is needed."""
    counts = Counter(tasks).values()
    m = max(counts)
    ties = sum(1 for c in counts if c == m)
    return max(len(tasks), (m - 1) * (n + 1) + ties)


if __name__ == "__main__":
    assert least_interval(list("AAABBB"), 2) == 8           # A B idle A B idle A B
    assert least_interval(list("ACABDB"), 1) == 6
    assert least_interval(list("AAABBB"), 3) == 10
    assert least_interval(list("AAABBB"), 0) == 6
    rng = random.Random(16)
    for _ in range(400):
        tasks = [rng.choice("ABC") for _ in range(rng.randint(1, 7))]
        n = rng.randint(0, 3)
        b = least_interval_brute(tasks, n)
        assert b == least_interval_heap(tasks, n) == least_interval(tasks, n), (tasks, n)
    print("tasks: all tests passed, 400 random inputs match the exhaustive search")

# Output of a real run:
# tasks: all tests passed, 400 random inputs match the exhaustive search` }],
      follow: ["Output the actual schedule? → the heap simulation, recording each slot.", "Tasks must run in the given order (LeetCode 2365)? → track the next allowed time per task type in a dict; O(T).", "Rearrange a string so no two equal letters are adjacent (LeetCode 767)? → same greedy with n = 1; impossible if m > (len + 1) / 2."]
    },
    {
      q: `Single Number and Counting Bits: find the element appearing once (others twice); count 1-bits for every i in 0..n.`, l: "coding", src: `Classic · LeetCode 136 Single Number & 338 Counting Bits`,
      a: `<h4>What they are testing</h4>
<p>The XOR cancellation trick with O(1) space, and a bit DP that reuses smaller answers. (Lesson 8.)</p>
<h4>Single Number: brute → hash → XOR</h4>
<ol>
<li><b>Brute force:</b> for each x, count its occurrences: O(n²).</li>
<li><b>Hash map:</b> count with <code>Counter</code> and return the count-1 key: O(n) time, O(n) space.</li>
<li><b>XOR:</b> XOR everything; pairs cancel (x ^ x = 0) in any order, leaving the single number. O(n) time, O(1) space. In Python it also works for negative numbers, because XOR on unbounded integers keeps the sign consistent.</li>
</ol>
<h4>Counting Bits: per number → DP</h4>
<ol>
<li><b>Per number:</b> <code>bin(i).count("1")</code> or Kernighan's loop: O(n log n) overall.</li>
<li><b>DP:</b> <code>bits[i] = bits[i &gt;&gt; 1] + (i &amp; 1)</code>: dropping the last bit gives a smaller, already-computed number. O(n). Alternative: <code>bits[i] = bits[i &amp; (i − 1)] + 1</code>.</li>
</ol>
<p>Lesson 8 measured these for every i up to one million; the test file checks the DP against <code>bin().count</code> up to 100,000.</p>
<h4>Edge cases</h4>
<p>Single element; negative numbers; zero as the single number; n = 0 for Counting Bits → [0].</p>
<h4>Common mistakes</h4>
<ul><li>Writing <code>bits[i &gt;&gt; 1] + i &amp; 1</code> without brackets in Python: + binds tighter than &amp;, so it computes <code>(bits[i &gt;&gt; 1] + i) &amp; 1</code>. (In Go, &amp; binds tighter than +, so the same text is correct there, as in the Go version below.)</li>
<li>Using XOR when the others appear three times (Single Number II): pairs no longer cancel.</li></ul>`,
      code: [{ t: "Single Number (brute, hash, XOR) and Counting Bits (per number, two DPs), with random checks", lang: "Python", src: String.raw`"""LeetCode 136 Single Number and 338 Counting Bits: brute -> hash -> XOR; per-number -> DP."""
import random
from collections import Counter


def single_brute(nums):
    return next(x for x in nums if nums.count(x) == 1)       # O(n^2)


def single_hash(nums):
    return next(x for x, c in Counter(nums).items() if c == 1)   # O(n) time, O(n) space


def single_number(nums):
    acc = 0
    for x in nums:
        acc ^= x                         # x ^ x = 0 and x ^ 0 = x, in any order
    return acc                           # O(n) time, O(1) space; works for negatives in Python


def count_bits_brute(n):
    return [bin(i).count("1") for i in range(n + 1)]


def count_bits(n):
    """DP on bits: i >> 1 drops the last bit, whose count is already known; add i & 1 back."""
    out = [0] * (n + 1)
    for i in range(1, n + 1):
        out[i] = out[i >> 1] + (i & 1)
    return out


def count_bits_lowbit(n):
    """Alternative recurrence: i & (i - 1) clears the lowest set bit."""
    out = [0] * (n + 1)
    for i in range(1, n + 1):
        out[i] = out[i & (i - 1)] + 1
    return out


if __name__ == "__main__":
    assert single_number([2, 2, 1]) == 1 and single_number([4, 1, 2, 1, 2]) == 4
    assert single_number([-3, 7, 7]) == -3 and single_number([0]) == 0
    assert count_bits(5) == [0, 1, 1, 2, 1, 2] and count_bits(0) == [0]
    rng = random.Random(17)
    for _ in range(2000):
        pairs = rng.sample(range(-50, 50), rng.randint(0, 6))
        lone = rng.choice([x for x in range(-60, 60) if x not in pairs])
        a = pairs + pairs + [lone]
        rng.shuffle(a)
        assert single_brute(a) == single_hash(a) == single_number(a) == lone
    assert count_bits(10**5) == count_bits_brute(10**5) == count_bits_lowbit(10**5)
    print("bits: all tests passed, 2000 random arrays; count_bits matches bin().count up to 100000")

# Output of a real run:
# bits: all tests passed, 2000 random arrays; count_bits matches bin().count up to 100000` }, { t: "Go version using math/bits to check", lang: "Go", src: String.raw`package main

import (
	"fmt"
	"math/bits"
)

func singleNumber(nums []int) int {
	acc := 0
	for _, x := range nums {
		acc ^= x
	}
	return acc
}

func countBits(n int) []int {
	out := make([]int, n+1)
	for i := 1; i <= n; i++ {
		out[i] = out[i>>1] + i&1 // & binds tighter than + in Go
	}
	return out
}

func main() {
	if singleNumber([]int{4, 1, 2, 1, 2}) != 4 || singleNumber([]int{-3, 7, 7}) != -3 {
		panic("singleNumber failed")
	}
	cb := countBits(1000)
	for i, c := range cb {
		if c != bits.OnesCount(uint(i)) {
			panic(fmt.Sprintf("countBits(%d) = %d", i, c))
		}
	}
	fmt.Println("go bits: all tests passed")
}

// Output of a real run:
// go bits: all tests passed` }],
      follow: ["Others appear three times (LeetCode 137)? → count each bit position mod 3, or the two-variable ones/twos state machine.", "Two numbers appear once (LeetCode 260)? → XOR all to get a ^ b, split by its lowest set bit, XOR each group.", "Missing number in 0..n (LeetCode 268)? → XOR of indices and values, as in lesson 8's shirt example."]
    },
    {
      q: `Maximum Product Subarray: largest product of a contiguous subarray.`, l: "coding", src: `Classic · LeetCode 152 Maximum Product Subarray`,
      a: `<h4>What they are testing</h4>
<p>Extending Kadane's "best ending here" (lesson 3) when a negative number can turn the smallest product into the largest. You must keep two states.</p>
<h4>Brute force → memo → optimised</h4>
<ol>
<li><b>Brute force:</b> every start, extend the end with a running product: O(n²).</li>
<li><b>Memo / table:</b> <code>f(i)</code> = (largest, smallest) product of a subarray <b>ending at i</b>. Candidates: nums[i] alone, largest × nums[i], smallest × nums[i]; take the max and the min.</li>
<li><b>Optimised:</b> two variables <code>hi</code> and <code>lo</code>. When x is negative, swap them first (multiplying by a negative flips order), then <code>hi = max(x, hi * x)</code>, <code>lo = min(x, lo * x)</code>. Track the best hi.</li>
</ol>
<h4>Why two states</h4>
<p>[−2, 3, −4]: ending at 3, the smallest is −6; multiplying by −4 makes it 24, the answer. A solution that only keeps the largest (3) would miss it.</p>
<h4>Complexity</h4>
<p>O(n) time, O(1) space.</p>
<h4>Edge cases</h4>
<p>A single negative [−2] → −2; zeros split the array ([−2, 0, −1] → 0); an even number of negatives; all zeros. The random test uses values from −4 to 4 to hit these often.</p>
<h4>Common mistakes</h4>
<ul><li>Keeping only the maximum.</li>
<li>Updating <code>hi</code> and then using the new <code>hi</code> to compute <code>lo</code>: compute both from the old values (or swap first as shown).</li>
<li>Initialising best to 0 or 1, which is wrong for [−2].</li></ul>`,
      code: [{ t: "Brute force, memo of (max, min) and two variables, checked on 3,000 random arrays", lang: "Python", src: String.raw`"""LeetCode 152 Maximum Product Subarray: brute -> memo of (max, min) ending here -> two variables."""
import random
from functools import cache


def max_product_brute(nums):
    best = nums[0]
    for i in range(len(nums)):
        p = 1
        for j in range(i, len(nums)):
            p *= nums[j]
            best = max(best, p)
    return best


def max_product_memo(nums):
    @cache
    def f(i):                            # (largest, smallest) product of a subarray ENDING at i
        if i == 0:
            return nums[0], nums[0]
        hi, lo = f(i - 1)
        x = nums[i]
        cands = (x, hi * x, lo * x)      # restart, or extend either extreme
        return max(cands), min(cands)
    return max(f(i)[0] for i in range(len(nums)))


def max_product(nums):
    """Optimised: keep the max AND the min ending here; a negative number swaps them."""
    hi = lo = best = nums[0]
    for x in nums[1:]:
        if x < 0:
            hi, lo = lo, hi
        hi = max(x, hi * x)
        lo = min(x, lo * x)
        best = max(best, hi)
    return best


if __name__ == "__main__":
    assert max_product([2, 3, -2, 4]) == 6 and max_product([-2, 0, -1]) == 0
    assert max_product([-2, 3, -4]) == 24 and max_product([-2]) == -2 and max_product([0, 2]) == 2
    rng = random.Random(18)
    for _ in range(3000):
        a = [rng.randint(-4, 4) for _ in range(rng.randint(1, 10))]
        assert max_product_brute(a) == max_product_memo(a) == max_product(a), a
    print("maxprod: all tests passed, 3000 random arrays (zeros and negatives) match brute force")

# Output of a real run:
# maxprod: all tests passed, 3000 random arrays (zeros and negatives) match brute force` }],
      follow: ["Products overflow in Go or Java? → constraints usually guarantee a 32-bit answer; otherwise use logarithms for comparison or big integers.", "Return the subarray? → track the start index of the run behind hi and lo.", "Maximum sum circular subarray (LeetCode 918)? → max(Kadane, total − minimum subarray), careful when all are negative."]
    },
    {
      q: `Longest Palindromic Substring.`, l: "coding", src: `Classic · LeetCode 5 Longest Palindromic Substring`,
      a: `<h4>What they are testing</h4>
<p>Substring (contiguous) palindromes: the interval-DP view and the simpler expand-around-centre solution, handling both odd and even lengths. (Lesson 6; note the difference from the palindromic <i>subsequence</i> taught there.)</p>
<h4>Brute force → table → optimised</h4>
<ol>
<li><b>Brute force:</b> every substring, longest first, checked by reversal: O(n³).</li>
<li><b>Interval table:</b> <code>pal[i][j]</code> = <code>s[i] == s[j]</code> and (j − i &lt; 2 or <code>pal[i+1][j−1]</code>). Fill with i going down. O(n²) time and space.</li>
<li><b>Expand around centre:</b> a palindrome mirrors around its centre, and there are 2n − 1 centres (each letter and each gap). Expand while the ends match. O(n²) time worst case, O(1) space, and much faster in practice: <code>n=2000 table 128 ms, expand 1 ms</code> on a random 2,000-letter string.</li>
<li><b>Manacher's algorithm</b> finds it in O(n) by reusing mirror information; name it, but expand-around-centre is the expected interview answer.</li>
</ol>
<h4>Complexity</h4>
<p>O(n²) time, O(1) space for expansion.</p>
<h4>Edge cases</h4>
<p>Empty → ""; one letter; all equal letters ("aaaa", the expansion worst case); even-length answers ("cbbd" → "bb"); several answers of the same length ("babad" → "bab" or "aba").</p>
<h4>Common mistakes</h4>
<ul><li>Only expanding odd centres, which misses "bb".</li>
<li>Off-by-one when converting the expanded bounds back to a slice (the loop stops one step past the palindrome).</li>
<li>Confusing it with the longest palindromic subsequence, which needs the interval DP.</li></ul>`,
      code: [{ t: "Brute force, interval table and expand-around-centre, checked on 2,000 random strings, with timings", lang: "Python", src: String.raw`"""LeetCode 5 Longest Palindromic Substring: brute -> interval table -> expand around centre."""
import random
import time


def lps_brute(s):
    """Every substring, longest first: O(n^3)."""
    for length in range(len(s), 0, -1):
        for i in range(len(s) - length + 1):
            t = s[i:i + length]
            if t == t[::-1]:
                return t
    return ""


def lps_table(s):
    """Interval DP: pal[i][j] = s[i] == s[j] and pal[i+1][j-1]. O(n^2) time and space."""
    n = len(s)
    if n == 0:
        return ""
    pal = [[False] * n for _ in range(n)]
    best = (0, 0)
    for i in range(n - 1, -1, -1):       # i down, j up: pal[i+1][j-1] is ready
        for j in range(i, n):
            if s[i] == s[j] and (j - i < 2 or pal[i + 1][j - 1]):
                pal[i][j] = True
                if j - i > best[1] - best[0]:
                    best = (i, j)
    return s[best[0]:best[1] + 1]


def longest_palindrome(s):
    """Optimised: expand around each of the 2n - 1 centres. O(n^2) time, O(1) space."""
    def expand(lo, hi):
        while lo >= 0 and hi < len(s) and s[lo] == s[hi]:
            lo -= 1
            hi += 1
        return lo + 1, hi                # s[lo+1:hi] is the palindrome
    best = (0, 0)
    for c in range(len(s)):
        for lo, hi in (expand(c, c), expand(c, c + 1)):   # odd and even lengths
            if hi - lo > best[1] - best[0]:
                best = (lo, hi)
    return s[best[0]:best[1]]


if __name__ == "__main__":
    assert longest_palindrome("babad") in ("bab", "aba") and longest_palindrome("cbbd") == "bb"
    assert longest_palindrome("a") == "a" and longest_palindrome("") == ""
    rng = random.Random(19)
    for _ in range(2000):
        s = "".join(rng.choice("ab") for _ in range(rng.randint(0, 12)))
        a, b, c = lps_brute(s), lps_table(s), longest_palindrome(s)
        assert len(a) == len(b) == len(c) and b == b[::-1] and c == c[::-1] and c in s
    s = "".join(rng.choice("ab") for _ in range(2000))
    t = time.perf_counter(); x = lps_table(s); tt = time.perf_counter() - t
    t = time.perf_counter(); y = longest_palindrome(s); te = time.perf_counter() - t
    assert len(x) == len(y)
    print("n=2000 table %.0f ms, expand %.0f ms" % (tt * 1e3, te * 1e3))
    print("palindrome: all tests passed, 2000 random strings match brute force")

# Output of a real run:
# n=2000 table 128 ms, expand 1 ms
# palindrome: all tests passed, 2000 random strings match brute force` }],
      follow: ["Count all palindromic substrings (LeetCode 647)? → the same expansion, adding 1 per successful step.", "Longest palindromic subsequence (LeetCode 516)? → interval DP, lesson 6.", "Fewest cuts to split into palindromes (LeetCode 132)? → precompute pal[i][j], then a 1-D DP over cut positions."]
    },
    {
      q: "Practical round: build an in-memory key-value store with set/get/delete, then add a TTL, then nested transactions (begin, commit, rollback).", l: "coding", src: "Practical / multi-level round format (requirements written for the course)",
      a: `<h4>Clarify</h4><p>Is time passed in or read from a clock? (Ask for it as a parameter.) Is the TTL boundary inclusive: is a key set at 100 with ttl 30 alive at 130? Can transactions nest, and does an inner commit make writes permanent or fold them into the outer transaction? What do commit and rollback do with no open transaction? Single-threaded?</p>
<h4>Plan by stage</h4><p><b>Stage 1:</b> a dict, O(1) operations. <b>Stage 2:</b> store <code>(value, expires_at)</code>; a key is alive while <code>now &lt; expires_at</code>; expire lazily on read; new arguments get defaults so stage-1 calls still work. <b>Stage 3:</b> a stack of layers of pending writes; reads search layers top-down, then the data; begin pushes, rollback pops, commit pops and writes into the layer below.</p>
<h4>Key insight</h4><p>A delete inside a transaction must write a <b>tombstone</b> into the layer, not just remove the key from it; otherwise the committed value shows through. That exact bug was in the first draft in lesson 12: <code>AssertionError: assert 1 is None</code>, and 269 of 2,000 random operation sequences disagreed with a reference. Route all reads and writes through two helpers so this is a one-line change.</p>
<h4>Complexity</h4><p>set and delete O(1); get O(d) for d open transactions; commit O(writes in the layer); rollback O(1).</p>
<h4>Edge cases and tests</h4><p>TTL boundary (alive at 129, gone at 130); set without ttl after a set with ttl makes the key permanent; delete of an expired key returns False; nested rollback undoes only the inner layer; delete then rollback restores the value; commit with nothing open raises.</p>
<div class="worked"><b>Real run of the code below:</b> <code>TTL, nested commit/rollback and delete-inside-transaction checks passed</code></div>
<h4>Common mistakes</h4><ul><li>Calling <code>time.time()</code> inside the store, so the TTL cannot be tested exactly.</li><li>Implementing rollback by deep-copying the whole store at begin: correct, but O(n) per transaction; say so if you choose it for speed of writing.</li><li>Changing the stage-1 method signatures, so earlier tests break.</li></ul>`,
      code: [{ t: "Stage-3 store with the checks from the question, as one runnable file", lang: "Python", src: String.raw`"""Stage 3: add nested transactions: begin, commit, rollback.
Each open transaction is a layer of pending writes on top of the committed data.
A delete inside a transaction writes a TOMBSTONE, so it hides the committed value."""
from typing import Any, Optional

TOMBSTONE = object()            # marker meaning "deleted in this layer"


class KVStore:
    def __init__(self) -> None:
        self._data: dict[str, tuple[Any, Optional[int]]] = {}
        self._layers: list[dict[str, Any]] = []      # one dict per open transaction, innermost last

    # --- one place that knows where reads and writes go ---
    def _lookup(self, key: str):
        for layer in reversed(self._layers):
            if key in layer:
                return layer[key]
        return self._data.get(key, TOMBSTONE)

    def _write(self, key: str, entry) -> None:
        if self._layers:
            self._layers[-1][key] = entry
        elif entry is TOMBSTONE:
            self._data.pop(key, None)
        else:
            self._data[key] = entry

    def _alive(self, key: str, now: int):
        e = self._lookup(key)
        if e is TOMBSTONE or (e[1] is not None and now >= e[1]):
            return None
        return e

    # --- stage 1 and 2 API, unchanged signatures ---
    def set(self, key: str, value: Any, now: int = 0, ttl: Optional[int] = None) -> None:
        self._write(key, (value, None if ttl is None else now + ttl))

    def get(self, key: str, now: int = 0) -> Optional[Any]:
        e = self._alive(key, now)
        return None if e is None else e[0]

    def delete(self, key: str, now: int = 0) -> bool:
        if self._alive(key, now) is None:
            return False
        self._write(key, TOMBSTONE)
        return True

    # --- stage 3 ---
    def begin(self) -> None:
        self._layers.append({})

    def commit(self) -> None:
        """Fold the innermost transaction into its parent (or into the committed data)."""
        if not self._layers:
            raise RuntimeError("no transaction")
        top = self._layers.pop()
        for key, entry in top.items():
            self._write(key, entry)

    def rollback(self) -> None:
        if not self._layers:
            raise RuntimeError("no transaction")
        self._layers.pop()


if __name__ == "__main__":
    s = KVStore()
    s.set("session", "abc", now=100, ttl=30)
    assert s.get("session", now=129) == "abc" and s.get("session", now=130) is None   # TTL, half-open
    s.set("k", 1)
    s.begin(); s.set("k", 2)
    s.begin(); s.set("k", 3); s.rollback()          # undo only the inner transaction
    assert s.get("k") == 2
    s.commit(); assert s.get("k") == 2
    s.begin(); assert s.delete("k"); assert s.get("k") is None   # tombstone hides committed value
    s.rollback()                                    # the delete is undone
    assert s.get("k") == 2
    s.begin(); s.delete("k"); s.commit(); assert s.get("k") is None
    try:
        s.commit(); raise AssertionError("expected RuntimeError")
    except RuntimeError:
        pass
    print("TTL, nested commit/rollback and delete-inside-transaction checks passed")` }],
      follow: ["Versioned reads, get_at(key, t)? → a sorted history of (time, entry) per key and bisect_right (lesson 12, stage 4).", "scan(prefix) returning keys in order? → keep keys in a sorted list and bisect for the prefix range, or sort on demand if scans are rare.", "Make it thread-safe? → one lock around each public method; per-client transaction layers if clients must not see each other's pending writes.", "Persist across restarts? → append every committed write to a log file and replay it on start; snapshot periodically to keep replay short."]
    },
    {
      q: `Best Time to Buy and Sell Stock with Cooldown (and with a fee, and with at most k transactions).`, l: "coding", src: `Classic · LeetCode 309 / 714 / 188`,
      a: `<h4>What they are testing</h4>
<p>Whether you can model a problem as a few <b>states</b> per day and write one recurrence per state (lesson 3, "Several states per day"). Take/skip thinking alone does not capture the cooldown.</p>
<h4>Brute force → table → optimised</h4>
<ol>
<li><b>Brute force:</b> on every day try buy, sell or do nothing: up to 3<sup>n</sup> paths. Measured: 141.6 ms at n = 24, about 10× more for every 4 extra days.</li>
<li><b>States:</b> hold (own a share), sold (sold today), rest (no share, free to buy). <code>hold = max(hold, rest − p)</code>, <code>sold = hold + p</code>, <code>rest = max(rest, sold)</code>, all from yesterday's values. Answer <code>max(sold, rest)</code>.</li>
<li><b>Optimised:</b> it is already three variables, O(n) time and O(1) space: 0.18 s for a million prices.</li>
</ol>
<p>Variants: <b>fee</b>, two states with <code>free = max(free, hold + p − fee)</code>; <b>at most k</b>, arrays <code>buy[1..k]</code> and <code>sell[1..k]</code>, O(n·k). All three matched the brute force on 3,000 random price lists.</p>
<h4>Complexity</h4>
<p>O(n) time, O(1) space (O(n·k) and O(k) for the k-transaction version).</p>
<h4>Edge cases</h4>
<p>Empty or one price → 0; falling prices → 0 (never buy); k = 0 → 0; for k ≥ n/2 the limit no longer binds, so the unlimited version is a fast path.</p>
<h4>Common mistakes</h4>
<ul><li>Updating the states one after another: [1, 2, 3, 0, 2] then returns 4 instead of 3, and 641 of 2,000 random lists were wrong.</li>
<li>Starting hold at 0 instead of −∞ (you cannot own a share before buying one).</li>
<li>Returning hold at the end; a share still held is worth nothing.</li></ul>`,
      code: [{ t: "Cooldown, fee and k-transaction DPs, checked against brute force over every action sequence", lang: "Python", src: String.raw`"""State-machine DP: buy and sell one share, with a cooldown day after each sale (LeetCode 309),
a fee per sale (LeetCode 714), or at most k transactions (LeetCode 188).
Each is checked against a brute force that tries every action sequence, on random price lists of length <= 12."""
import random
import time
from functools import cache


def brute(prices, cooldown=False, fee=0, k=None):
    """Try every action (buy / sell / do nothing) on every day: 3^n paths, obviously correct."""
    n = len(prices)

    @cache
    def go(day, holding, cool, done):
        if day == n:
            return 0
        best = go(day + 1, holding, False, done)                       # do nothing
        if holding:
            best = max(best, prices[day] - fee + go(day + 1, False, cooldown, done + 1))   # sell
        elif not cool and (k is None or done < k):
            best = max(best, -prices[day] + go(day + 1, True, False, done))                # buy
        return best
    return go(0, False, False, 0)


def max_profit_cooldown(prices, trace=False):
    """Three states at the end of each day: hold (own a share), sold (sold today), rest (no share, free to buy)."""
    hold, sold, rest = float("-inf"), float("-inf"), 0
    for day, p in enumerate(prices):
        hold, sold, rest = max(hold, rest - p), hold + p, max(rest, sold)   # right side uses yesterday's values
        if trace:
            print(f"day {day} price {p}: hold {hold:>4}  sold {sold:>4}  rest {rest:>4}")
    return max(sold, rest)


def max_profit_fee(prices, fee):
    hold, free = float("-inf"), 0
    for p in prices:
        hold, free = max(hold, free - p), max(free, hold + p - fee)
    return free


def max_profit_k(prices, k):
    """buy[j] / sell[j]: best cash after the j-th buy / j-th sell. O(n*k) time, O(k) space."""
    buy = [float("-inf")] * (k + 1)
    sell = [0] * (k + 1)
    for p in prices:
        for j in range(1, k + 1):
            buy[j] = max(buy[j], sell[j - 1] - p)
            sell[j] = max(sell[j], buy[j] + p)
    return sell[k]


if __name__ == "__main__":
    print("trace for [1, 2, 3, 0, 2]:")
    print("answer", max_profit_cooldown([1, 2, 3, 0, 2], trace=True))
    rng = random.Random(309)
    for _ in range(3000):
        prices = [rng.randint(0, 9) for _ in range(rng.randint(0, 12))]
        assert max_profit_cooldown(prices) == brute(prices, cooldown=True)
        fee = rng.randint(0, 3)
        assert max_profit_fee(prices, fee) == brute(prices, fee=fee)
        k = rng.randint(0, 4)
        assert max_profit_k(prices, k) == brute(prices, k=k)
    print("3000 random price lists (n <= 12): cooldown, fee and k-transaction DPs all match brute force")
    for n in (16, 20, 24):
        prices = [rng.randint(0, 9) for _ in range(n)]

        def no_memo(day=0, holding=False, cool=False):        # the plain 3-way recursion, no cache
            if day == len(prices):
                return 0
            best = no_memo(day + 1, holding, False)
            if holding:
                best = max(best, prices[day] + no_memo(day + 1, False, True))
            elif not cool:
                best = max(best, -prices[day] + no_memo(day + 1, True, False))
            return best
        t = time.perf_counter(); a = no_memo(); tb = time.perf_counter() - t
        t = time.perf_counter(); b = max_profit_cooldown(prices); td = time.perf_counter() - t
        assert a == b
        print(f"n={n}: recursion over every path {tb*1e3:.1f} ms, three-state DP {td*1e3:.3f} ms")
    def in_place(prices):                                     # the classic bug: no tuple assignment
        hold, sold, rest = float("-inf"), 0, 0
        for p in prices:
            hold = max(hold, rest - p)
            sold = hold + p                                   # uses TODAY's hold: buy and sell the same day
            rest = max(rest, sold)                            # and rest absorbs today's sale: no cooldown
        return max(sold, rest)
    bad = sum(in_place(pr) != brute(pr, cooldown=True) for pr in
              ([rng.randint(0, 9) for _ in range(rng.randint(0, 10))] for _ in range(2000)))
    print(f"in-place updates instead of a tuple: [1, 2, 3, 0, 2] -> {in_place([1, 2, 3, 0, 2])}; wrong on {bad} of 2000 random lists")
    prices = [rng.randint(0, 10_000) for _ in range(10**6)]
    t = time.perf_counter(); max_profit_cooldown(prices); print(f"n=1,000,000: three-state DP {time.perf_counter()-t:.2f} s")

# Output of a real run:
# trace for [1, 2, 3, 0, 2]:
# day 0 price 1: hold   -1  sold -inf  rest    0
# day 1 price 2: hold   -1  sold    1  rest    0
# day 2 price 3: hold   -1  sold    2  rest    1
# day 3 price 0: hold    1  sold   -1  rest    2
# day 4 price 2: hold    1  sold    3  rest    2
# answer 3
# 3000 random price lists (n <= 12): cooldown, fee and k-transaction DPs all match brute force
# n=16: recursion over every path 1.7 ms, three-state DP 0.004 ms
# n=20: recursion over every path 14.9 ms, three-state DP 0.004 ms
# n=24: recursion over every path 141.6 ms, three-state DP 0.008 ms
# in-place updates instead of a tuple: [1, 2, 3, 0, 2] -> 4; wrong on 641 of 2000 random lists
# n=1,000,000: three-state DP 0.18 s` }],
      follow: ["Unlimited transactions, no cooldown (LeetCode 122)? → two states, or simply add every positive day-to-day rise.", "Exactly one transaction (LeetCode 121)? → track the minimum price so far; the k = 1 case.", "Return the actual buy and sell days? → record which branch won for each state and day, then walk back from the end."]
    },
    {
      q: `Maximum Profit in Job Scheduling: jobs have start, end and profit; choose non-overlapping jobs with the largest total profit.`, l: "coding", src: `Classic · LeetCode 1235 (Grind 75)`,
      a: `<h4>What they are testing</h4>
<p>Weighted interval scheduling: DP over jobs sorted by end time, plus binary search to find the last compatible job (lesson 6), and knowing why the unweighted "earliest end first" greedy fails here.</p>
<h4>Brute force → table → optimised</h4>
<ol>
<li><b>Brute force:</b> every subset of jobs, keep those with no overlap: O(2<sup>n</sup>·n). 29 ms at n = 15.</li>
<li><b>Greedy by earliest end:</b> right for the <i>number</i> of jobs, wrong for profit: 120 instead of 200 on the pitch bookings, and wrong on 1,112 of 2,000 random cases.</li>
<li><b>DP:</b> sort by end; <code>dp[i] = max(dp[i−1], profit_i + dp[j])</code>, where j = <code>bisect_right(ends, start_i)</code> counts the jobs that end at or before job i starts. O(n log n): 0.08 s for 100,000 jobs.</li>
</ol>
<h4>Complexity</h4>
<p>O(n log n) time, O(n) space.</p>
<h4>Edge cases</h4>
<p>Touching jobs ([1, 3) and [3, 5) are compatible); identical intervals with different profits; a single job; jobs listed out of order.</p>
<h4>Common mistakes</h4>
<ul><li><code>bisect_left</code> instead of <code>bisect_right</code>: touching jobs become "overlapping" (lesson 10's stress test finds it in 805 of 2,000 cases).</li>
<li>Memoised recursion over 50,000 jobs: correct, but <code>RecursionError</code> at the size limit.</li>
<li>Sorting by start and then searching ends (the prefix of compatible jobs only exists when sorted by end).</li></ul>`,
      code: [{ t: "DP with bisect, brute force and the failing greedy, on Riverside FC's pitch bookings and 2,000 random cases", lang: "Python", src: String.raw`"""Weighted interval scheduling: Maximum Profit in Job Scheduling (LeetCode 1235).
Sort by end; dp[i] = best profit using the first i jobs = max(skip job i, take it + dp[last job ending by its start]).
Checked against brute force over subsets (n <= 15); the unweighted greedy (earliest end first) shown failing."""
import random
import time
from bisect import bisect_right
from itertools import combinations


def job_scheduling(start, end, profit, trace=False):
    jobs = sorted(zip(start, end, profit), key=lambda j: j[1])
    ends = [e for _, e, _ in jobs]
    dp = [0] * (len(jobs) + 1)                      # dp[i]: best using the first i jobs (by end time)
    for i, (s, e, p) in enumerate(jobs, 1):
        j = bisect_right(ends, s, 0, i - 1)         # jobs 0..j-1 end at or before s: compatible
        dp[i] = max(dp[i - 1], dp[j] + p)
        if trace:
            print(f"job {i} [{s},{e}) profit {p:>3}: skip {dp[i-1]:>3} | take {p} + dp[{j}]={dp[j]} -> dp[{i}] = {dp[i]}")
    return dp[-1]


def greedy_by_end(start, end, profit):
    """The unweighted interval-scheduling greedy: earliest end first. Right for counting, wrong for profit."""
    total, free_at = 0, float("-inf")
    for s, e, p in sorted(zip(start, end, profit), key=lambda j: j[1]):
        if s >= free_at:
            total, free_at = total + p, e
    return total


def brute(start, end, profit):
    n, best = len(start), 0
    for r in range(n + 1):
        for c in combinations(range(n), r):
            iv = sorted((start[i], end[i]) for i in c)
            if all(iv[k][1] <= iv[k + 1][0] for k in range(len(iv) - 1)):
                best = max(best, sum(profit[i] for i in c))
    return best


if __name__ == "__main__":
    # Riverside FC hires out its pitch: (start hour, end hour, fee)
    S, E, P = [9, 10, 12, 9], [11, 13, 14, 15], [50, 60, 70, 200]
    print("bookings", list(zip(S, E, P)))
    print("answer", job_scheduling(S, E, P, trace=True), "| greedy by end:", greedy_by_end(S, E, P))
    rng = random.Random(1235)
    wrong = 0
    for _ in range(2000):
        n = rng.randint(0, 12)
        st = [rng.randint(0, 20) for _ in range(n)]
        en = [s + rng.randint(1, 8) for s in st]
        pr = [rng.randint(1, 100) for _ in range(n)]
        b = brute(st, en, pr)
        assert job_scheduling(st, en, pr) == b
        wrong += greedy_by_end(st, en, pr) != b
    print(f"2000 random cases (n <= 12): DP == brute force; greedy by end wrong on {wrong}")
    for n in (15,):
        st = [rng.randint(0, 40) for _ in range(n)]; en = [s + rng.randint(1, 8) for s in st]; pr = [rng.randint(1, 100) for _ in range(n)]
        t = time.perf_counter(); b = brute(st, en, pr); tb = time.perf_counter() - t
        t = time.perf_counter(); d = job_scheduling(st, en, pr); td = time.perf_counter() - t
        assert b == d
        print(f"n={n}: brute force over 2^{n} subsets {tb*1e3:.0f} ms, DP {td*1e3:.3f} ms")
    n = 100_000
    st = [rng.randint(0, 10**9) for _ in range(n)]; en = [s + rng.randint(1, 10**6) for s in st]; pr = [rng.randint(1, 10**4) for _ in range(n)]
    t = time.perf_counter(); job_scheduling(st, en, pr); print(f"n=100,000: DP with bisect {time.perf_counter()-t:.2f} s")

# Output of a real run:
# bookings [(9, 11, 50), (10, 13, 60), (12, 14, 70), (9, 15, 200)]
# job 1 [9,11) profit  50: skip   0 | take 50 + dp[0]=0 -> dp[1] = 50
# job 2 [10,13) profit  60: skip  50 | take 60 + dp[0]=0 -> dp[2] = 60
# job 3 [12,14) profit  70: skip  60 | take 70 + dp[1]=50 -> dp[3] = 120
# job 4 [9,15) profit 200: skip 120 | take 200 + dp[0]=0 -> dp[4] = 200
# answer 200 | greedy by end: 120
# 2000 random cases (n <= 12): DP == brute force; greedy by end wrong on 1112
# n=15: brute force over 2^15 subsets 29 ms, DP 0.011 ms
# n=100,000: DP with bisect 0.08 s` }],
      follow: ["Return which jobs were chosen? → keep the choice per i, walk back from n.", "Maximum number of events you can attend with a value each and at most k of them (LeetCode 1751)? → add k as a second DP dimension.", "Minimum meeting rooms (Core 1)? → a different question: a sweep line, not a DP."]
    },
    {
      q: `Regular Expression Matching: implement matching of a whole string against a pattern with '.' (any letter) and '*' (zero or more of the previous element).`, l: "coding", src: `Classic · LeetCode 10 (also LeetCode 44 Wildcard Matching)`,
      a: `<h4>What they are testing</h4>
<p>A two-string DP where one pattern element spans two characters (lesson 4, "The hard one"). They watch whether you can state the star rule precisely and handle the empty-string row.</p>
<h4>Brute force → table → optimised</h4>
<ol>
<li><b>Recursion:</b> match the first character; on <code>x*</code> either skip it or consume one letter and stay. Correct, but exponential on patterns like <code>a*a*a*…b</code>: 7.6 s for ten stars on 20 letters.</li>
<li><b>Table:</b> <code>dp[i][j]</code> = s[:i] matches p[:j]. Letter or '.': diagonal. Star: <code>dp[i][j−2]</code> or (p[j−2] matches s[i−1] and <code>dp[i−1][j]</code>). Row 0: <code>dp[0][j] = p[j−1] == '*' and dp[0][j−2]</code>. 0.05 ms on the same case.</li>
<li><b>Optimised:</b> keep two rows for O(n) memory; memoised recursion on (i, j) is equally accepted.</li>
</ol>
<p>Checked against <code>re.fullmatch</code> on 5,000 random (string, pattern) pairs over {a, b, ., *}: all agree.</p>
<h4>Complexity</h4>
<p>O(m·n) time and space (O(n) with two rows).</p>
<h4>Edge cases</h4>
<p>Empty string with <code>a*b*</code> (true); empty pattern (true only for an empty string); <code>.*</code> matches everything; a star right after a star does not occur in valid input.</p>
<h4>Common mistakes</h4>
<ul><li>Treating '*' on its own instead of as part of <code>x*</code> (looking one column left instead of two).</li>
<li>Forgetting row 0, so <code>"" vs "a*"</code> returns false.</li>
<li>Confusing it with wildcard matching, where '*' means "any run" and needs no previous element.</li></ul>`,
      code: [{ t: "Regex, wildcard, interleaving and distinct-subsequence tables, checked against re.fullmatch, fnmatch and brute force", lang: "Python", src: String.raw`"""Four more two-string DPs, each checked against an independent answer:
regular-expression matching (LC 10) vs Python's re.fullmatch, wildcard matching (LC 44) vs fnmatch,
interleaving string (LC 97) and distinct subsequences (LC 115) vs brute force."""
import fnmatch
import random
import re
import time
from itertools import combinations


def is_match(s, p, show=False):
    """dp[i][j]: does s[:i] match p[:j]? '.' matches any letter; 'x*' matches zero or more x."""
    m, n = len(s), len(p)
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    dp[0][0] = True
    for j in range(2, n + 1):                         # empty s: only patterns like a*b*c* match
        dp[0][j] = p[j - 1] == "*" and dp[0][j - 2]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if p[j - 1] == "*":
                zero = dp[i][j - 2]                                       # use 'x*' zero times
                more = p[j - 2] in (s[i - 1], ".") and dp[i - 1][j]       # it eats s[i-1], stays available
                dp[i][j] = zero or more
            else:
                dp[i][j] = p[j - 1] in (s[i - 1], ".") and dp[i - 1][j - 1]
    if show:
        print("      " + "  ".join(f"{c:>1}" for c in "ε" + p))
        for i in range(m + 1):
            print(f"  {('ε' + s)[i]:>2}  " + "  ".join("T" if v else "." for v in dp[i]))
    return dp[m][n]


def is_match_recursive(s, p):
    """The same rules as plain recursion, no memo: exponential on patterns like a*a*a*..."""
    if not p:
        return not s
    first = bool(s) and p[0] in (s[0], ".")
    if len(p) >= 2 and p[1] == "*":
        return is_match_recursive(s, p[2:]) or (first and is_match_recursive(s[1:], p))
    return first and is_match_recursive(s[1:], p[1:])


def wildcard(s, p):
    """'?' = any one letter, '*' = any run (including empty). dp over prefixes, one row."""
    prev = [True] + [False] * len(p)
    for j in range(1, len(p) + 1):
        prev[j] = prev[j - 1] and p[j - 1] == "*"
    for i in range(1, len(s) + 1):
        cur = [False] * (len(p) + 1)
        for j in range(1, len(p) + 1):
            if p[j - 1] == "*":
                cur[j] = cur[j - 1] or prev[j]           # star matches empty, or eats s[i-1]
            else:
                cur[j] = prev[j - 1] and p[j - 1] in (s[i - 1], "?")
        prev = cur
    return prev[-1]


def interleave(a, b, c):
    """dp[j] for the current i: can a[:i] and b[:j] interleave into c[:i+j]?"""
    if len(a) + len(b) != len(c):
        return False
    dp = [False] * (len(b) + 1)
    for i in range(len(a) + 1):
        for j in range(len(b) + 1):
            if i == 0 and j == 0:
                dp[j] = True
            else:
                from_a = i > 0 and dp[j] and a[i - 1] == c[i + j - 1]
                from_b = j > 0 and dp[j - 1] and b[j - 1] == c[i + j - 1]
                dp[j] = from_a or from_b
    return dp[-1]


def interleave_brute(a, b, c):
    """Try every choice of which positions of c come from a."""
    if len(a) + len(b) != len(c):
        return False
    for pos in combinations(range(len(c)), len(a)):
        s = set(pos)
        if "".join(c[k] for k in pos) == a and "".join(c[k] for k in range(len(c)) if k not in s) == b:
            return True
    return False


def num_distinct(s, t):
    """dp[j]: ways to form t[:j] from the prefix of s seen so far. Loop j downwards (0/1-knapsack style)."""
    dp = [1] + [0] * len(t)
    for ch in s:
        for j in range(len(t), 0, -1):
            if t[j - 1] == ch:
                dp[j] += dp[j - 1]
    return dp[-1]


def num_distinct_brute(s, t):
    return sum("".join(s[k] for k in pos) == t for pos in combinations(range(len(s)), len(t)))


if __name__ == "__main__":
    print('table for s = "aab", p = "c*a*b" (T = prefix matches):')
    print("match:", is_match("aab", "c*a*b", show=True))
    rng = random.Random(10)
    for _ in range(5000):
        s = "".join(rng.choice("ab") for _ in range(rng.randint(0, 8)))
        p = ""
        for _ in range(rng.randint(0, 6)):
            p += rng.choice("ab.")
            if rng.random() < 0.4:
                p += "*"
        assert is_match(s, p) == bool(re.fullmatch(p, s)) == is_match_recursive(s, p), (s, p)
    print("5000 random (s, p) over {a, b, ., *}: table == re.fullmatch == recursion")
    for _ in range(5000):
        s = "".join(rng.choice("ab") for _ in range(rng.randint(0, 8)))
        p = "".join(rng.choice("ab?*") for _ in range(rng.randint(0, 6)))
        assert wildcard(s, p) == fnmatch.fnmatchcase(s, p), (s, p)
    print("5000 random (s, p) over {a, b, ?, *}: wildcard table == fnmatch.fnmatchcase")
    for _ in range(2000):
        a = "".join(rng.choice("ab") for _ in range(rng.randint(0, 5)))
        b = "".join(rng.choice("ab") for _ in range(rng.randint(0, 5)))
        c = list(a + b); rng.shuffle(c); c = "".join(c)
        assert interleave(a, b, c) == interleave_brute(a, b, c)
        s = "".join(rng.choice("ab") for _ in range(rng.randint(0, 10)))
        t = "".join(rng.choice("ab") for _ in range(rng.randint(0, 4)))
        assert num_distinct(s, t) == num_distinct_brute(s, t)
    print("2000 random cases: interleaving and distinct-subsequence DPs == brute force")
    print('distinct subsequences: "rabbbit" contains "rabbit"', num_distinct("rabbbit", "rabbit"), "ways")
    for k in (6, 8, 10):
        s, p = "a" * (2 * k), "a*" * k + "b"        # never matches; recursion tries every split of the a's
        t = time.perf_counter(); r1 = is_match_recursive(s, p); tr = time.perf_counter() - t
        t = time.perf_counter(); r3 = bool(re.fullmatch(p, s)); tre = time.perf_counter() - t
        t = time.perf_counter(); r2 = is_match(s, p); tt = time.perf_counter() - t
        assert r1 == r2 == r3 == False
        print(f"s = 'a'*{2*k}, p = 'a*'*{k} + 'b': recursion {tr*1e3:7.1f} ms, re.fullmatch {tre*1e3:6.1f} ms, table {tt*1e3:.2f} ms")

# Output of a real run:
# table for s = "aab", p = "c*a*b" (T = prefix matches):
#       ε  c  *  a  *  b
#    ε  T  .  T  .  T  .
#    a  .  .  .  T  T  .
#    a  .  .  .  .  T  .
#    b  .  .  .  .  .  T
# match: True
# 5000 random (s, p) over {a, b, ., *}: table == re.fullmatch == recursion
# 5000 random (s, p) over {a, b, ?, *}: wildcard table == fnmatch.fnmatchcase
# 2000 random cases: interleaving and distinct-subsequence DPs == brute force
# distinct subsequences: "rabbbit" contains "rabbit" 3 ways
# s = 'a'*12, p = 'a*'*6 + 'b': recursion     4.7 ms, re.fullmatch    0.1 ms, table 0.02 ms
# s = 'a'*16, p = 'a*'*8 + 'b': recursion   206.2 ms, re.fullmatch    3.1 ms, table 0.04 ms
# s = 'a'*20, p = 'a*'*10 + 'b': recursion  7626.7 ms, re.fullmatch  128.0 ms, table 0.05 ms` }],
      follow: ["Wildcard matching (LeetCode 44)? → star: left (matches nothing) or up (eats one letter); there is also a greedy two-pointer solution with backtracking to the last star.", "Why can a real regex engine hang on input like this? → backtracking engines (Python's re here took 128 ms on 20 letters and grows exponentially): ReDoS; use linear-time engines such as RE2 for untrusted patterns.", "Add '+' (one or more)? → x+ is x followed by x*."]
    },
    {
      q: `House Robber III: houses form a binary tree; you cannot rob a house and its direct parent. Maximise the loot.`, l: "coding", src: `Classic · LeetCode 337`,
      a: `<h4>What they are testing</h4>
<p>Tree DP: each subtree returns more than one number (lesson 3, "DP on a tree"). It joins Core 2's tree recursion with this module's take/skip DP.</p>
<h4>Brute force → table → optimised</h4>
<ol>
<li><b>Brute force:</b> every set of nodes with no parent–child pair: O(2<sup>n</sup>). 28 ms at n = 16.</li>
<li><b>Memo on node:</b> rob(node) = max(node + grandchildren, children), cached per node: O(n), but it visits grandchildren separately and needs a dictionary.</li>
<li><b>Optimised:</b> post-order, return (take, skip): <code>take = val + skip_L + skip_R</code>, <code>skip = max(L) + max(R)</code>. O(n), no cache. Matched the brute force on 2,000 random trees.</li>
</ol>
<h4>Complexity</h4>
<p>O(n) time, O(h) stack for height h. On a 100,000-node chain the recursion hit <code>RecursionError</code>; the explicit-stack version took 0.05 s.</p>
<h4>Edge cases</h4>
<p>Empty tree → 0; one node; a chain (degenerates to House Robber I); zero-valued nodes.</p>
<h4>Common mistakes</h4>
<ul><li>Greedy by level (rob alternate levels): fails when the best choice mixes levels, as in the example where 4 and 5 sit on the same level but their children differ.</li>
<li>Returning only max(take, skip), which loses the information the parent needs.</li></ul>`,
      code: [{ t: "Pair DP (recursive and with an explicit stack), checked against brute force on 2,000 random trees", lang: "Python", src: String.raw`"""Tree DP: House Robber III (LeetCode 337). Each subtree returns a pair (best if this node is taken,
best if it is skipped). Checked against brute force over every independent set on 2,000 random trees (n <= 16)."""
import random
import sys
import time
from itertools import combinations


class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right


def rob(root, trace=False):
    def go(node):
        if node is None:
            return 0, 0                                   # (take, skip) of an empty tree
        lt, ls = go(node.left)
        rt, rs = go(node.right)
        take = node.val + ls + rs                         # taking this node forbids taking its children
        skip = max(lt, ls) + max(rt, rs)                  # skipping it leaves each child free
        if trace:
            print(f"node {node.val}: take {take:>2}, skip {skip:>2}")
        return take, skip
    return max(go(root))


def rob_iterative(root):
    """Same pairs, post-order with an explicit stack: no recursion limit for deep trees."""
    if root is None:
        return 0
    order, stack = [], [root]
    while stack:
        node = stack.pop()
        order.append(node)
        stack.extend(c for c in (node.left, node.right) if c)
    pair = {None: (0, 0)}
    for node in reversed(order):                          # children before parents
        lt, ls = pair[node.left]
        rt, rs = pair[node.right]
        pair[node] = (node.val + ls + rs, max(lt, ls) + max(rt, rs))
    return max(pair[root])


def random_tree(rng, n):
    nodes = [Node(rng.randint(0, 20)) for _ in range(n)]
    edges = []
    for i in range(1, n):
        while True:
            p = rng.randrange(i)
            side = rng.choice(("left", "right"))
            if getattr(nodes[p], side) is None:
                setattr(nodes[p], side, nodes[i]); edges.append((p, i)); break
    return (nodes[0] if nodes else None), nodes, edges


def brute(nodes, edges):
    """Best total over every set of nodes with no parent-child pair: 2^n subsets."""
    best = 0
    for r in range(len(nodes) + 1):
        for chosen in combinations(range(len(nodes)), r):
            s = set(chosen)
            if all(not (p in s and c in s) for p, c in edges):
                best = max(best, sum(nodes[i].val for i in chosen))
    return best


if __name__ == "__main__":
    #        3
    #       / \
    #      4   5
    #     / \   \
    #    1   3   1
    root = Node(3, Node(4, Node(1), Node(3)), Node(5, None, Node(1)))
    print("answer", rob(root, trace=True))
    rng = random.Random(337)
    for _ in range(2000):
        r, nodes, edges = random_tree(rng, rng.randint(0, 16))
        assert rob(r) == rob_iterative(r) == brute(nodes, edges)
    print("2000 random trees (n <= 16): pair DP == brute force over independent sets")
    r, nodes, edges = random_tree(rng, 16)
    t = time.perf_counter(); brute(nodes, edges); tb = time.perf_counter() - t
    t = time.perf_counter(); rob(r); td = time.perf_counter() - t
    print(f"n=16: brute force {tb*1e3:.0f} ms, pair DP {td*1e3:.3f} ms")
    # a path-shaped tree of 100,000 nodes: recursion depth 100,000
    nodes = [Node(rng.randint(0, 20)) for _ in range(100_000)]
    for a, b in zip(nodes, nodes[1:]):
        a.left = b
    try:
        rob(nodes[0])
    except RecursionError as e:
        print("recursive version on a 100,000-node path:", type(e).__name__, "(limit", sys.getrecursionlimit(), ")")
    t = time.perf_counter(); v = rob_iterative(nodes[0]); print(f"iterative version: {v} in {time.perf_counter()-t:.2f} s")

# Output of a real run:
# node 1: take  1, skip  0
# node 3: take  3, skip  0
# node 4: take  4, skip  4
# node 1: take  1, skip  0
# node 5: take  5, skip  1
# node 3: take  8, skip  9
# answer 9
# 2000 random trees (n <= 16): pair DP == brute force over independent sets
# n=16: brute force 28 ms, pair DP 0.006 ms
# recursive version on a 100,000-node path: RecursionError (limit 1000 )
# iterative version: 594416 in 0.05 s` }],
      follow: ["Binary Tree Maximum Path Sum (LeetCode 124)? → return the best downward path, update a global with left + node + right.", "Tree diameter? → return height, update a global with left + right.", "The same on a general tree with n − 1 edges (maximum independent set)? → the same pairs over adjacency lists, iterating children."]
    },
    {
      q: `Design a bounded blocking queue: put blocks while the queue is full, take blocks while it is empty; it must be safe with several producer and consumer threads.`, l: "coding", src: `Classic · LeetCode 1188 Design Bounded Blocking Queue (concurrency)`,
      a: `<h4>What they are testing</h4>
<p>Whether you can build thread-safe code from primitives (lesson 13): a lock, condition variables, and the reason every wait sits in a <code>while</code> loop. In a real job you would use <code>queue.Queue</code>; here they want to see you build it.</p>
<h4>Approach</h4>
<ol>
<li><b>Wrong first try:</b> a list and a busy loop (<code>while len(q) == cap: pass</code>) wastes a CPU and still races between the check and the append.</li>
<li><b>Correct:</b> one <code>threading.Lock</code> and two <code>threading.Condition</code> objects on it, <code>not_full</code> and <code>not_empty</code>. put: under the lock, <code>while full: not_full.wait()</code>, append, <code>not_empty.notify()</code>. take: <code>while empty: not_empty.wait()</code>, pop from the front, <code>not_full.notify()</code>.</li>
<li><b>Why while, not if:</b> a woken thread must re-check, because another thread may have taken the slot first, and condition variables may wake spuriously.</li>
</ol>
<p>Tested with 4 producers and 4 consumers, capacity 3, 20 trials of 2,000 items: every item delivered exactly once, each producer's items in order, size never above 3.</p>
<h4>Complexity</h4>
<p>O(1) per operation (a deque), plus waiting time.</p>
<h4>Edge cases</h4>
<p>Capacity 1; more consumers than items (they block forever unless you add a timeout or a close() that wakes everyone with <code>notify_all</code>); size() must also take the lock.</p>
<h4>Common mistakes</h4>
<ul><li><code>if</code> instead of <code>while</code> around wait.</li>
<li>One condition for both sides with <code>notify()</code>: a producer can wake another producer, and every thread may end up waiting.</li>
<li>Notifying outside the lock, or forgetting to notify at all (a lost wake-up: the test above would hang and fail its 30 s join).</li></ul>`,
      code: [{ t: "BoundedBlockingQueue with one lock and two conditions, tested with 4 producers and 4 consumers", lang: "Python", src: String.raw`"""Design a bounded blocking queue (LeetCode 1188): put blocks while full, get blocks while empty.
Built on one lock and two condition variables, then tested with 4 producers and 4 consumers."""
import collections
import random
import threading
import time


class BoundedBlockingQueue:
    def __init__(self, capacity):
        self.capacity = capacity
        self.items = collections.deque()
        self.lock = threading.Lock()
        self.not_full = threading.Condition(self.lock)    # both conditions share the one lock
        self.not_empty = threading.Condition(self.lock)
        self.max_seen = 0

    def put(self, item):
        with self.not_full:
            while len(self.items) == self.capacity:       # while, not if: re-check after every wake-up
                self.not_full.wait()
            self.items.append(item)
            self.max_seen = max(self.max_seen, len(self.items))
            self.not_empty.notify()                       # wake one waiting consumer

    def get(self):
        with self.not_empty:
            while not self.items:
                self.not_empty.wait()
            item = self.items.popleft()
            self.not_full.notify()                        # wake one waiting producer
            return item

    def size(self):
        with self.lock:
            return len(self.items)


def trial(seed, capacity=3, producers=4, consumers=4, per_producer=500):
    rng = random.Random(seed)
    q = BoundedBlockingQueue(capacity)
    got = [[] for _ in range(consumers)]
    total = producers * per_producer

    def produce(p):
        for k in range(per_producer):
            q.put((p, k))
            if rng.random() < 0.01:
                time.sleep(0.0005)

    def consume(c):
        for _ in range(total // consumers):
            got[c].append(q.get())

    ts = [threading.Thread(target=produce, args=(p,)) for p in range(producers)]
    ts += [threading.Thread(target=consume, args=(c,)) for c in range(consumers)]
    for t in ts:
        t.start()
    for t in ts:
        t.join(timeout=30)
    assert not any(t.is_alive() for t in ts), "stuck: a lost wake-up or deadlock"
    items = [x for g in got for x in g]
    assert sorted(items) == sorted((p, k) for p in range(producers) for k in range(per_producer))
    for g in got:                                         # per producer, items come out in the order put
        for p in range(producers):
            ks = [k for pp, k in g if pp == p]
            assert ks == sorted(ks)
    return q.max_seen


if __name__ == "__main__":
    t0 = time.perf_counter()
    peaks = [trial(seed) for seed in range(20)]
    print(f"20 trials x 2,000 items, 4 producers, 4 consumers, capacity 3: every item delivered exactly once,"
          f" per-producer order kept, largest size seen {max(peaks)}, {time.perf_counter()-t0:.2f} s")

# Output of a real run:
# 20 trials x 2,000 items, 4 producers, 4 consumers, capacity 3: every item delivered exactly once, per-producer order kept, largest size seen 3, 0.40 s` }],
      follow: ["Go version? → a buffered channel, make(chan T, capacity), is exactly a bounded blocking queue.", "Add a timeout to take? → wait(timeout) in the loop, tracking the remaining time; return None when it runs out.", "Make it async? → asyncio.Queue(maxsize) with await put and await get; no threads, one event loop."]
    },
    {
      q: `Word Search: given a grid of letters and a word, can the word be formed from cells that are next to each other (up, down, left, right), using each cell at most once?`, l: "coding", src: `Classic · LeetCode 79 Word Search (NeetCode 150, Grind 75)`,
      a: `<h4>What they are testing</h4>
<p>Backtracking on a grid (lesson 1): choose a neighbouring cell, explore, and undo the "visited" mark on the way back. The undo is the whole question; most failed answers forget it or do it on only one path. Word Search II (many words at once, with a trie) is in Core 2.</p>
<h4>Approach</h4>
<ol>
<li><b>Brute force:</b> try every sequence of distinct cells of the word's length and check letters and adjacency. Correct, but it grows as (cells)<sup>length</sup>; it is only useful as a test reference.</li>
<li><b>Backtracking:</b> start a DFS from every cell. <code>dfs(r, c, i)</code> fails at once if the cell's letter is not <code>word[i]</code> (the prune), succeeds if i is the last index, otherwise marks the cell (<code>board[r][c] = "#"</code>), tries the four neighbours with i + 1, and restores the letter before returning.</li>
<li><b>Two cheap prunes before searching:</b> if the grid does not contain enough copies of each letter of the word, return false without searching; and if the word's last letter is rarer in the grid than its first, search for the reversed word, so fewer starting cells pass the first check.</li>
</ol>
<p>Real run: 500 random grids (up to 3 × 4, letters A–C, words up to 5 letters) agree with the brute force, and the grid is unchanged after every call. On the LeetCode grid, "ABCB" is not found after 20 calls with the letter prune, against 252 calls when letters are only checked at the end of a path.</p>
<h4>Complexity</h4>
<p>O(R · C · 3<sup>L</sup>) time for a word of length L: each start cell, then at most 3 new directions per step (you never go back to the cell you came from). O(L) extra space for the recursion. Marking in place avoids an O(R · C) visited set.</p>
<h4>Edge cases</h4>
<p>A one-letter word; a word longer than R · C (return false at once); a path that needs to reuse a cell, like "ABA" in a 1 × 2 grid "AB" (must be false: the mark prevents reuse); repeated letters such as "AAAA" in a grid of A's, the slow case.</p>
<h4>Common mistakes</h4>
<ul><li>Restoring the cell only when the search fails, or returning early before restoring: the next start cell then sees a "#" that should be a letter.</li>
<li>A shared visited set that is never cleared between start cells.</li>
<li>Checking the bounds after indexing the board, which wraps around with negative indices in Python instead of failing.</li></ul>`,
      code: [{ t: "Backtracking with in-place marking, two cheap prunes, and a brute-force check on 500 random grids (q_wordsearch.py)", lang: "Python", src: String.raw`"""LeetCode 79 Word Search: is the word in the grid, moving up/down/left/right, using each cell at most once?"""
import itertools
import random
from collections import Counter


def exist(board, word):
    R, C = len(board), len(board[0])
    have = Counter(ch for row in board for ch in row)
    if Counter(word) - have:
        return False                                  # the grid does not even have the letters
    if have[word[0]] > have[word[-1]]:
        word = word[::-1]                             # start from the rarer end: fewer starting cells

    def dfs(r, c, i):
        if board[r][c] != word[i]:
            return False                              # prune on the first wrong letter
        if i == len(word) - 1:
            return True
        saved, board[r][c] = board[r][c], "#"         # choose: mark visited in place
        found = any(0 <= nr < R and 0 <= nc < C and dfs(nr, nc, i + 1)
                    for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)))
        board[r][c] = saved                           # unchoose: always restore
        return found

    return any(dfs(r, c, 0) for r in range(R) for c in range(C))


def exist_brute(board, word):
    cells = [(r, c) for r in range(len(board)) for c in range(len(board[0]))]
    return any(all(board[r][c] == word[k] for k, (r, c) in enumerate(p)) and
               all(abs(a[0] - b[0]) + abs(a[1] - b[1]) == 1 for a, b in zip(p, p[1:]))
               for p in itertools.permutations(cells, len(word)))


if __name__ == "__main__":
    random.seed(1)
    found = 0
    for _ in range(500):
        R, C = random.choice([(2, 3), (3, 3), (3, 4)])
        board = [[random.choice("ABC") for _ in range(C)] for _ in range(R)]
        word = "".join(random.choice("ABC") for _ in range(random.randint(1, 5)))
        before = [row[:] for row in board]
        a = exist(board, word)
        assert board == before, "board not restored"
        assert a == exist_brute(board, word), (board, word)
        found += a
    print(f"500 random grids agree with brute force over every path ({found} found); board always restored")
    b = [list("ABCE"), list("SFCS"), list("ADEE")]
    print("ABCCED", exist(b, "ABCCED"), "| SEE", exist(b, "SEE"), "| ABCB", exist(b, "ABCB"))

# Output of a real run:
# 500 random grids agree with brute force over every path (270 found); board always restored
# ABCCED True | SEE True | ABCB False` }],
      follow: ["Many words at once? → Word Search II: put the words in a trie and walk it during one DFS per cell (Core 2).", "Count all paths that spell the word? → The same DFS without the early return; memoising on (cell, i) is wrong because the visited set is part of the state.", "Can moves be diagonal? → Eight directions instead of four; the complexity base becomes 7."]
    },
    {
      q: `Gas Station: n stations in a circle; at station i you collect gas[i] and need cost[i] to reach station i + 1. Return the start from which you can drive round once, or −1.`, l: "coding", src: `Classic · LeetCode 134 Gas Station (NeetCode 150)`,
      a: `<h4>What they are testing</h4>
<p>Whether you can replace an O(n²) "try every start" with an O(n) greedy and, crucially, say why the greedy is right (lesson 7). The proof is the interview.</p>
<h4>Approach</h4>
<ol>
<li><b>Brute force:</b> simulate from every start: O(n²). Keep it as the test reference.</li>
<li><b>Total check:</b> if the sum of gas is less than the sum of cost, no start works: return −1.</li>
<li><b>One pass:</b> drive from station 0 keeping a tank. When the tank goes negative after station i, set start = i + 1 and empty the tank.</li>
<li><b>Why skipping is safe:</b> the run from the old start arrived at each station up to i with a tank of at least 0. Starting at any of those stations means arriving at i with that fuel removed, so it also runs dry by i. And if the total gas covers the total cost, the surplus after the last restart covers the deficit before it, so the last start works.</li>
</ol>
<p>Real run: 5,000 random circles of up to 8 stations agree with trying every start (2,713 had a valid start), and n = 100,000 took 5.0 ms. In lesson 7's harness the tempting "start where gas[i] − cost[i] is largest" ran dry in 202 of those 2,713 cases.</p>
<h4>Complexity</h4>
<p>O(n) time, O(1) space.</p>
<h4>Edge cases</h4>
<p>One station (works if gas[0] ≥ cost[0]); the tank exactly 0 at a station (allowed: you arrive with nothing and refuel); several valid starts when there is spare fuel (LeetCode guarantees a unique answer; elsewhere, ask which one to return: this greedy returns the last restart point).</p>
<h4>Common mistakes</h4>
<ul><li>Resetting start to s + 1 instead of i + 1, which is correct but O(n²).</li>
<li>Forgetting the total check and returning a start that fails on the wrap-around.</li>
<li>Restarting on <code>tank &lt;= 0</code> instead of <code>&lt; 0</code>, which skips valid starts where the tank touches exactly zero.</li></ul>`,
      code: [{ t: "One-pass greedy checked against trying every start on 5,000 random circles (q_gas.py)", lang: "Python", src: String.raw`"""LeetCode 134 Gas Station: the start index from which you can drive round the circle once, or -1."""
import random


def can_complete_circuit(gas, cost):
    if sum(gas) < sum(cost):
        return -1
    start = tank = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0:                 # every station in start..i would also run dry before i + 1
            start, tank = i + 1, 0
    return start


def works_from(s, gas, cost):
    tank = 0
    for k in range(len(gas)):
        i = (s + k) % len(gas)
        tank += gas[i] - cost[i]
        if tank < 0:
            return False
    return True


if __name__ == "__main__":
    random.seed(11)
    some = 0
    for _ in range(5000):
        n = random.randint(1, 8)
        gas = [random.randint(0, 6) for _ in range(n)]
        cost = [random.randint(0, 6) for _ in range(n)]
        g = can_complete_circuit(gas, cost)
        brute = [s for s in range(n) if works_from(s, gas, cost)]
        assert (g == -1) == (not brute) and (g == -1 or g in brute), (gas, cost)
        some += g != -1
    print(f"5000 random circles agree with trying every start ({some} have a valid start)")
    print(can_complete_circuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]), can_complete_circuit([2, 3, 4], [3, 4, 3]))
    big = [random.randint(0, 10 ** 4) for _ in range(10 ** 5)]
    import time
    cost = big[1:] + big[:1]
    t = time.perf_counter(); r = can_complete_circuit(big, cost); t = time.perf_counter() - t
    print(f"n=100,000: answer {r} in {t * 1000:.1f} ms")

# Output of a real run:
# 5000 random circles agree with trying every start (2713 have a valid start)
# 3 -1
# n=100,000: answer 11594 in 5.0 ms` }],
      follow: ["Return every valid start? → Simulate from each candidate, or use prefix sums: a start works if the minimum running surplus from it never drops below 0 (O(n) with the minimum of a rotated prefix).", "What if you can carry at most C litres? → The greedy breaks; simulate with the cap, or think of it as a sliding-window feasibility check.", "Where else does this proof shape appear? → Kadane (lesson 3): reset when the running sum goes negative, because no later start inside a failed run can do better."]
    }
  ],
  examples: [
    { tag: "Sports tech", t: "Matching player names across two data feeds", b: `<p>Illustrative scenario. A club receives match events from two providers, and one spells a forward <code>rashford</code> while the other has a typo, <code>rashfrod</code>. Exact matching fails. Edit distance (lesson 4) gives 2: two replacements, because a swap of neighbouring letters costs 2 in plain Levenshtein distance.</p>
<p>The production version normalises names first (lower case, accents removed), compares only candidates with the same team and date of birth (so a few comparisons per player instead of every pair), and accepts a match below a threshold tuned on a labelled sample. The O(m·n) table is fine for names; on our machine two 1,000-letter strings took about 150 ms, so it is not a tool for whole documents.</p>` },
    { tag: "Fantasy sports", t: "Picking a squad under a budget: greedy vs exact", b: `<p>Illustrative scenario from lesson 5. With a 10-credit budget, choosing players by points per credit gave 40 points; the 0/1 knapsack table gave 48. On 2000 random squads the ratio rule was wrong 246 times.</p>
<p>A real fantasy product has more constraints (positions, at most three players per club), which add dimensions to the DP or move the problem to an integer-programming solver (a library that searches for the best whole-number choice under linear constraints). The engineering decision is the same as in the lesson: an exact method when the instance is small enough, a greedy heuristic with known failure cases when it is not, and a test that measures how often the heuristic loses.</p>` },
    { tag: "Backend", t: "Counting combinations without overflow", b: `<p>Illustrative scenario. A service computes how many ways a set of events can combine, for example the number of possible accumulator bets across matches. The counts grow factorially. In Go, 21! in an <code>int64</code> silently wrapped to a negative number in our run (lesson 9), with no error raised.</p>
<p>Two fixes, depending on the need: if the exact value matters, use big integers (Python <code>int</code>, Go <code>math/big</code>) and accept the cost; if only a fingerprint or a bounded count is needed, reduce modulo a prime after every multiplication. Either way, add a test with an input just past the overflow point, because the bug is invisible on small inputs.</p>` }
  ],
  checklist: [
    "Write the backtracking template (choose, explore, unchoose) from memory and explain i vs i + 1 and the copy at the goal",
    "Solve Combination Sum and N-Queens with pruning, and count calls with and without the prune",
    "For one DP problem, write all four versions (naive, memo, table, rolling) and measure the call counts",
    "State any DP in five steps before coding: state in words, recurrence, base case, fill order, where the answer is",
    "Fill an edit-distance table by hand for two 5-letter words, then check it in the widget",
    "Explain why 0/1 knapsack loops the budget downwards and unbounded upwards, with the one-item example",
    "Implement LIS with patience sorting and return an actual subsequence, not the tails array",
    "Prove shortest-job-first with an exchange argument, and break largest-coin-first with a counterexample",
    "Keep a stress-test harness (brute force vs candidate on random inputs) in your practice repo and use it on every greedy",
    "Explain three Python bit pitfalls: negative numbers, unbounded integers, and operator precedence",
    "Compute nCr mod 10⁹ + 7 with factorial tables and Fermat inverses",
    "Run the 8-week calendar script with your own start date and keep the practice log",
    "Build the four-stage key-value store (set/get/delete, TTL, nested transactions, get_at) in one timed sitting, with tests at every stage, narrating out loud",
    "Write the three-state recurrence for Stock with Cooldown and the (take, skip) pair for House Robber III from memory, and explain why each needs more than one number",
    "Fill the regex table for s = \"aab\", p = \"c*a*b\" by hand and explain the two ways a star cell becomes true",
    "Reproduce a lost update with threads, fix it with a lock, then build the bounded blocking queue (Q25) and test it with several producers and consumers",
    "In an AI-assisted mock, accept no suggestion until it passes your own brute-force stress test and one input at the size limit"
  ],
  project: { t: "8-week practice log, stress-test kit and three recorded mock interviews", b: `<p>Turn this module into evidence that you can perform, not just a list of solved problems.</p>
<ul>
<li><b>Repo:</b> one folder per pattern, each problem as a file with brute force, optimised solution, asserts and a randomised comparison (the format of this module's algorithm questions), plus a shared <code>stress.py</code> harness.</li>
<li><b>Calendar and log:</b> generate the 8-week calendar with your start date; keep the log (date, problem, pattern, minutes, solved alone?, what went wrong) as a CSV in the repo.</li>
<li><b>Weekly review:</b> a short note each Sunday: problems done, re-solves passed, the most common mistake, and the change you will make.</li>
<li><b>Mocks:</b> three mock interviews in weeks 7–8 with written feedback on problem solving, code, testing and communication.</li>
</ul>
<p><b>Done when:</b> every one of the 58 problems from Core 1–3 has been solved alone within 25 minutes (40 for hard ones) at least once; every DP and greedy problem has passed two re-solves; each solution file passes its random tests; and the third mock's feedback is better than the first's on the weakest signal you identified.</p>` },
  resources: [
    { t: "NeetCode roadmap and NeetCode 150", n: "A public problem list ordered by pattern, with free video explanations; use it to add two or three extra problems for any pattern your log marks as weak.", u: "https://neetcode.io/roadmap" },
    { t: "Tech Interview Handbook", n: "Free guide to coding-round preparation: study plans, what to say during the interview, and common pitfalls.", u: "https://www.techinterviewhandbook.org/" },
    { t: "LeetCode", n: "Where the algorithm questions in this module live; the problem numbers are in each question's source line.", u: "https://leetcode.com/" },
    { t: "CP-Algorithms", n: "Careful write-ups of LIS, binary exponentiation, the sieve, modular inverses and more, when you want the proof behind a lesson.", u: "https://cp-algorithms.com/" },
    { t: "Competitive Programmer's Handbook (Antti Laaksonen)", n: "Free book with clear chapters on complete search, dynamic programming and bit manipulation.", u: "https://cses.fi/book/book.pdf" },
    { t: "CSES Problem Set", n: "Graded practice problems with a strong dynamic-programming section, for after the 58 problems here.", u: "https://cses.fi/problemset/" },
    { t: "MIT 6.006 Introduction to Algorithms (Spring 2020, OCW)", n: "University lectures that build dynamic programming from first principles, if you want the theory in more depth.", u: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/" },
    { t: "Jeff Erickson, Algorithms (free textbook)", n: "Chapters on backtracking, dynamic programming and greedy proofs (exchange arguments) referred to in lessons 1, 2 and 7.", u: "https://jeffe.cs.illinois.edu/teaching/algorithms/" },
    { t: "Python docs: functools.cache and bisect", n: "Exact behaviour of the memoisation decorator and of bisect_left vs bisect_right used throughout this module.", u: "https://docs.python.org/3/library/functools.html" },
    { t: "Go math/bits package", n: "OnesCount, TrailingZeros and Len: the Go side of lesson 8.", u: "https://pkg.go.dev/math/bits" },
    { t: "pytest: Get started", n: "Install, write test_*.py files with plain assert, run pytest -q, and check an exception with pytest.raises: everything the practical round in lesson 12 uses.", u: "https://docs.pytest.org/en/stable/getting-started.html" },
    { t: "Python docs: threading, queue and asyncio synchronisation primitives", n: "Lock, Condition, queue.Queue(maxsize) and asyncio.Semaphore exactly as lesson 13 uses them.", u: "https://docs.python.org/3/library/threading.html" },
    { t: "Python docs: Python support for free threading", n: "The free-threaded CPython build (no global interpreter lock, PEP 703) mentioned in lesson 13: what changes for thread safety.", u: "https://docs.python.org/3/howto/free-threading-python.html" },
    { t: "Go: Data Race Detector", n: "How go run -race and go test -race work, what their report means, and their cost; the tool behind lesson 13's Go output.", u: "https://go.dev/doc/articles/race_detector" },
    { t: "404 Media: Meta is going to let job candidates use AI during coding tests (2025)", n: "News report of the AI-enabled coding interview pilot discussed in lesson 10; the company's own rules are not public.", u: "https://www.404media.co/meta-is-going-to-let-job-candidates-use-ai-during-coding-tests/" },
    { t: "interviewing.io: How to use AI in Meta's AI-assisted coding interview", n: "Candidate-side description of the format with example prompts (secondary source); compare with lesson 10's verify-everything routine.", u: "https://interviewing.io/blog/how-to-use-ai-in-meta-s-ai-assisted-coding-interview-with-real-prompts-and-examples" },
    { t: "Redis docs: EXPIRE (How Redis expires keys)", n: "How a production key-value store handles TTLs: passive expiry when a key is touched plus active expiry by random sampling; the comparison point for lesson 12's lazy expiry.", u: "https://redis.io/docs/latest/commands/expire/" }
  ]
});
