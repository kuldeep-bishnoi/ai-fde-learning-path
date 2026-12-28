window.MODULES = window.MODULES || [];
window.MODULES.push({
  id: "core-2",
  track: "core",
  num: "Core · 2",
  title: "Coding patterns II: linked lists, trees, heaps, graphs, tries",
  time: "3–4 weeks",
  lede: `Eleven data structures that coding rounds use once arrays are not enough. Every lesson starts from one concrete problem and the <b>real trace</b> of the solution running: the actual pointers, call stacks, heap arrays, queues and parent arrays it printed. Then the pattern in plain words, how to recognise it, and a template that was run against a brute force on thousands of random inputs.`,
  tools: ["dummy nodes", "fast/slow pointers", "recursion and the call stack", "DFS and BFS on trees", "rebuilding a tree from traversals", "BST ordering", "heapq / container/heap", "hash map + doubly linked list", "adjacency lists", "bipartite check (two-colouring)", "Kahn's algorithm", "union-find", "Kruskal and Prim (minimum spanning tree)", "Dijkstra and Bellman-Ford", "tries"],
  why: `<p>Core · 1 worked on arrays and strings, where the next element is always at index i + 1. This module is about data you reach by <b>following a link</b>: a node's next pointer, a tree node's children, a graph node's neighbours. The code is usually short. The difficulty is keeping a picture of the structure in your head while you change it. That is why every lesson here shows the picture: the real state of the structure after each step, printed by running the code.</p>
<p>The ideas also come up at work. A cache that evicts the least recently used entry is lesson 6. A pipeline of jobs with dependencies is lesson 8. Merging duplicate player or customer records is lesson 9. Search-box autocomplete is lesson 11. Each lesson ends with where you meet it in production, so you have a real story to tell in an interview, not just a solved puzzle.</p>
<p>How to use the module: read a lesson, close it, and write its template from memory. Then run the template against the brute force (every lesson's code shows how). When you can write all eleven templates without looking, the 19 questions at the end become a matter of choosing the right one and adapting it.</p>`,
  lessons: [
    {
      t: "Linked lists: reversal, dummy nodes, fast and slow pointers",
      zero: `<p>Core · 1 ended with matrices, where every value sits at a known index. A <b>linked list</b> has no index. Each element is a small object, called a <b>node</b>, holding a value and a pointer to the next node (<code>next</code>). The last node's <code>next</code> is <code>None</code>. To reach the fourth value you start at the first node, the <b>head</b>, and follow three pointers.</p>
<p>The classic first question is: reverse the list <code>1 → 2 → 3 → 4</code> in place. This is the real state after each step of the standard solution, printed by running it:</p>
<div class="tbl"><table><thead><tr><th>When</th><th>prev</th><th>curr</th><th>next pointer of each node</th></tr></thead><tbody><tr><td>start</td><td><code>None</code></td><td><code>1</code></td><td><code>1→2 2→3 3→4 4→None</code></td></tr><tr><td>after step 1</td><td><code>1</code></td><td><code>2</code></td><td><code>1→None 2→3 3→4 4→None</code></td></tr><tr><td>after step 2</td><td><code>2</code></td><td><code>3</code></td><td><code>1→None 2→1 3→4 4→None</code></td></tr><tr><td>after step 3</td><td><code>3</code></td><td><code>4</code></td><td><code>1→None 2→1 3→2 4→None</code></td></tr><tr><td>after step 4</td><td><code>4</code></td><td><code>None</code></td><td><code>1→None 2→1 3→2 4→3</code></td></tr></tbody></table></div>
<p>Read it row by row. Each step does one thing: it points the current node (<code>curr</code>) back at the node before it (<code>prev</code>), then moves both one place forward. No values move. No node is created. Only one pointer changes per step, and after four steps <code>prev</code> is the new head, node 4.</p>
<p>The only danger is in that one pointer change. Before you overwrite <code>curr.next</code>, it is the only route to the rest of the list. That is why the code first saves it in <code>nxt</code>. Forget that line and nodes 3 and 4 are lost.</p>
<div class="callout key"><b>The idea in one line:</b> linked-list problems are about changing pointers in the right order, with a spare variable holding anything you are about to overwrite.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 450" role="img" aria-label="Pointers of the list 1, 2, 3, 4 after each step of the iterative reversal"><g data-s="1"><text class="t-b" x="20" y="48">start</text><text class="t-m" x="110" y="48" text-anchor="middle">None</text><text class="t-m" x="540" y="48" text-anchor="middle">None</text><rect class="n-ai" x="162.0" y="26" width="56" height="34" rx="6"/><text class="t-l" x="190.0" y="49.0" text-anchor="middle">1</text><rect class="n" x="252.0" y="26" width="56" height="34" rx="6"/><text class="t-l" x="280.0" y="49.0" text-anchor="middle">2</text><rect class="n" x="342.0" y="26" width="56" height="34" rx="6"/><text class="t-l" x="370.0" y="49.0" text-anchor="middle">3</text><rect class="n" x="432.0" y="26" width="56" height="34" rx="6"/><text class="t-l" x="460.0" y="49.0" text-anchor="middle">4</text><path class="ar" d="M220.0 43 L248.0 43"/><path class="ar" d="M310.0 43 L338.0 43"/><path class="ar" d="M400.0 43 L428.0 43"/><path class="ar" d="M490.0 43 L520 43"/><text class="t-n" x="110" y="78" text-anchor="middle">prev</text><text class="t-n" x="190" y="78" text-anchor="middle">curr</text><text class="t" x="590" y="48">1→2→3→4</text></g><g data-s="2"><text class="t-b" x="20" y="120">step 1</text><text class="t-m" x="110" y="120" text-anchor="middle">None</text><text class="t-m" x="540" y="120" text-anchor="middle">None</text><rect class="n-ok" x="162.0" y="98" width="56" height="34" rx="6"/><text class="t-l" x="190.0" y="121.0" text-anchor="middle">1</text><rect class="n-ai" x="252.0" y="98" width="56" height="34" rx="6"/><text class="t-l" x="280.0" y="121.0" text-anchor="middle">2</text><rect class="n" x="342.0" y="98" width="56" height="34" rx="6"/><text class="t-l" x="370.0" y="121.0" text-anchor="middle">3</text><rect class="n" x="432.0" y="98" width="56" height="34" rx="6"/><text class="t-l" x="460.0" y="121.0" text-anchor="middle">4</text><path class="ar" d="M160.0 115 L128 115"/><path class="ar" d="M310.0 115 L338.0 115"/><path class="ar" d="M400.0 115 L428.0 115"/><path class="ar" d="M490.0 115 L520 115"/><text class="t-n" x="190" y="150" text-anchor="middle">prev</text><text class="t-n" x="280" y="150" text-anchor="middle">curr</text><text class="t" x="590" y="120">flip 1: 1→None</text></g><g data-s="3"><text class="t-b" x="20" y="192">step 2</text><text class="t-m" x="110" y="192" text-anchor="middle">None</text><text class="t-m" x="540" y="192" text-anchor="middle">None</text><rect class="n-ok" x="162.0" y="170" width="56" height="34" rx="6"/><text class="t-l" x="190.0" y="193.0" text-anchor="middle">1</text><rect class="n-ok" x="252.0" y="170" width="56" height="34" rx="6"/><text class="t-l" x="280.0" y="193.0" text-anchor="middle">2</text><rect class="n-ai" x="342.0" y="170" width="56" height="34" rx="6"/><text class="t-l" x="370.0" y="193.0" text-anchor="middle">3</text><rect class="n" x="432.0" y="170" width="56" height="34" rx="6"/><text class="t-l" x="460.0" y="193.0" text-anchor="middle">4</text><path class="ar" d="M160.0 187 L128 187"/><path class="ar" d="M250.0 187 L222.0 187"/><path class="ar" d="M400.0 187 L428.0 187"/><path class="ar" d="M490.0 187 L520 187"/><text class="t-n" x="280" y="222" text-anchor="middle">prev</text><text class="t-n" x="370" y="222" text-anchor="middle">curr</text><text class="t" x="590" y="192">flip 2: 2→1</text></g><g data-s="4"><text class="t-b" x="20" y="264">step 3</text><text class="t-m" x="110" y="264" text-anchor="middle">None</text><text class="t-m" x="540" y="264" text-anchor="middle">None</text><rect class="n-ok" x="162.0" y="242" width="56" height="34" rx="6"/><text class="t-l" x="190.0" y="265.0" text-anchor="middle">1</text><rect class="n-ok" x="252.0" y="242" width="56" height="34" rx="6"/><text class="t-l" x="280.0" y="265.0" text-anchor="middle">2</text><rect class="n-ok" x="342.0" y="242" width="56" height="34" rx="6"/><text class="t-l" x="370.0" y="265.0" text-anchor="middle">3</text><rect class="n-ai" x="432.0" y="242" width="56" height="34" rx="6"/><text class="t-l" x="460.0" y="265.0" text-anchor="middle">4</text><path class="ar" d="M160.0 259 L128 259"/><path class="ar" d="M250.0 259 L222.0 259"/><path class="ar" d="M340.0 259 L312.0 259"/><path class="ar" d="M490.0 259 L520 259"/><text class="t-n" x="370" y="294" text-anchor="middle">prev</text><text class="t-n" x="460" y="294" text-anchor="middle">curr</text><text class="t" x="590" y="264">flip 3: 3→2</text></g><g data-s="5"><text class="t-b" x="20" y="336">step 4</text><text class="t-m" x="110" y="336" text-anchor="middle">None</text><text class="t-m" x="540" y="336" text-anchor="middle">None</text><rect class="n-ok" x="162.0" y="314" width="56" height="34" rx="6"/><text class="t-l" x="190.0" y="337.0" text-anchor="middle">1</text><rect class="n-ok" x="252.0" y="314" width="56" height="34" rx="6"/><text class="t-l" x="280.0" y="337.0" text-anchor="middle">2</text><rect class="n-ok" x="342.0" y="314" width="56" height="34" rx="6"/><text class="t-l" x="370.0" y="337.0" text-anchor="middle">3</text><rect class="n-ok" x="432.0" y="314" width="56" height="34" rx="6"/><text class="t-l" x="460.0" y="337.0" text-anchor="middle">4</text><path class="ar" d="M160.0 331 L128 331"/><path class="ar" d="M250.0 331 L222.0 331"/><path class="ar" d="M340.0 331 L312.0 331"/><path class="ar" d="M430.0 331 L402.0 331"/><text class="t-n" x="460" y="366" text-anchor="middle">prev</text><text class="t-n" x="540" y="366" text-anchor="middle">curr</text><text class="t" x="590" y="336">flip 4: 4→3</text></g><g data-s="6"><rect class="n-ok" x="130" y="394" width="420" height="40" rx="10"/><text class="t-b" x="340" y="419" text-anchor="middle">new head = prev = node 4:  4 → 3 → 2 → 1 → None</text></g></svg>`, steps: ["The list 1 → 2 → 3 → 4: each node's next pointer leads to the following node, and node 4's next is None. prev starts at None, curr at the head, node 1 (blue).", "Step 1: save nxt = node 2, point node 1 back at prev (None), then move prev to 1 and curr to 2. Green nodes are reversed.", "Step 2: node 2's next now points back at node 1. prev = 2, curr = 3.", "Step 3: node 3 points back at node 2. prev = 3, curr = 4.", "Step 4: node 4 points back at node 3. curr is None, so the loop stops. Only one pointer changed per step; no value moved.", "prev is the new head: 4 → 3 → 2 → 1 → None. Without saving nxt before each flip, nodes 3 and 4 would have been lost."], cap: "The real pointers after each step of reversing 1 → 2 → 3 → 4: green nodes are already reversed, blue is curr, arrows are next pointers." },
      how: `<h4>The reversal, line by line</h4>
<p>Four lines inside one loop: <code>nxt = curr.next</code> (save the rest), <code>curr.next = prev</code> (flip), <code>prev = curr</code>, <code>curr = nxt</code> (step forward). The loop stops when <code>curr</code> is <code>None</code>, and <code>prev</code> is the new head. Time O(n), extra space O(1): three variables whatever the length.</p>
<h4>Trick 2: a dummy node</h4>
<p>Many list problems build a new list, and the first node is a special case: there is no "previous" node to attach it to. A <b>dummy node</b> (also called a sentinel) is a throwaway node placed before the real head, so every real node, including the first, is attached the same way. At the end you return <code>dummy.next</code>. Merging <code>[1, 4, 6]</code> and <code>[2, 3, 7]</code> with a <code>tail</code> pointer that starts at the dummy:</p>
<div class="tbl"><table><thead><tr><th>tail takes</th><th>a now at</th><th>b now at</th></tr></thead><tbody><tr><td><code>1</code></td><td><code>4</code></td><td><code>2</code></td></tr><tr><td><code>2</code></td><td><code>4</code></td><td><code>3</code></td></tr><tr><td><code>3</code></td><td><code>4</code></td><td><code>7</code></td></tr><tr><td><code>4</code></td><td><code>6</code></td><td><code>7</code></td></tr><tr><td><code>6</code></td><td><code>None</code></td><td><code>7</code></td></tr><tr><td><code>rest [7]</code></td><td><code>None</code></td><td><code>None</code></td></tr></tbody></table></div>
<p>When one list runs out, the rest of the other is attached in one step, because it is already sorted. Result: <code>[1, 2, 3, 4, 6, 7]</code>.</p>
<h4>Trick 3: fast and slow pointers</h4>
<p>Two pointers start at the head; <code>slow</code> moves one node per step, <code>fast</code> moves two. When <code>fast</code> reaches the end, <code>slow</code> is halfway. Real runs:</p>
<div class="tbl"><table><thead><tr><th>List</th><th>(slow, fast) after each step</th><th>slow stops at</th></tr></thead><tbody><tr><td><code>[1, 2, 3, 4, 5]</code></td><td>(1, 1) → (2, 3) → (3, 5)</td><td><b>3</b></td></tr><tr><td><code>[1, 2, 3, 4, 5, 6]</code></td><td>(1, 1) → (2, 3) → (3, 5) → (4, None)</td><td><b>4</b></td></tr></tbody></table></div>
<p>For an even length this returns the second of the two middle nodes. The same two pointers also detect a cycle (a list whose last node points back into the list): in a cycle <code>fast</code> never reaches <code>None</code>, gains one node per step on <code>slow</code>, and must land on it. On <code>1 → 2 → 3 → 4 → 5 → 6 → back to 3</code>:</p>
<p>Phase 1, (slow, fast): (1, 1) → (2, 3) → (3, 5) → (4, 3) → (5, 5). They meet at node 5.</p><p>Phase 2, (pointer from head, pointer from the meeting point): (1, 5) → (2, 6) → (3, 3). They meet at node <b>3</b>, where the cycle starts.</p>
<p>Why the second phase works is shown in question 2.</p>
<h4>How to recognise a linked-list pattern</h4>
<ul><li>"Reverse", "reorder", "every k nodes": pointer surgery with <code>prev</code>/<code>curr</code>/<code>nxt</code>.</li>
<li>"Merge", "remove", "partition", or the head itself might change: start with a dummy node.</li>
<li>"Middle", "n-th from the end", "cycle", in O(1) space: two pointers at different speeds or with a gap.</li></ul>`,
      deep: `<h4>What interviewers probe</h4>
<p><b>Edge cases first.</b> Run every list function in your head on an empty list, one node and two nodes before anything longer. Most bugs live there: <code>head.next</code> on <code>None</code> crashes, and removing the only node must return <code>None</code>. The template's fixed tests cover exactly these.</p>
<p><b>Remove the n-th node from the end in one pass.</b> Move <code>fast</code> n nodes ahead, then move both until <code>fast</code> is on the last node; <code>slow</code> is now just before the node to delete. Starting both at a dummy node makes "delete the head" (n equal to the length) work with no special case. The template removes node 1 from <code>[1, 2, 3]</code> this way.</p>
<p><b>Identity, not value.</b> In cycle detection compare nodes with <code>is</code>, not their values: two different nodes can hold the same value. The question-2 tests include a list of four 7s with no cycle for this reason.</p>
<p><b>Recursion costs memory.</b> A recursive reversal uses one stack frame per node, so it is O(n) space, and in Python it crashes at about 1,000 nodes. The next lesson shows the real crash and why.</p>
<p><b>Arrays versus linked lists.</b> A Python list or Go slice is one block of memory: index i is instant, and scanning is fast because neighbours sit next to each other in memory. A linked list makes inserting or removing a node O(1) once you hold a pointer to it, but finding a node is O(n). That is the whole trade-off. It is why linked lists appear inside other structures (lesson 6 uses one to keep an order that changes constantly) more than on their own.</p>
<p><b>Go.</b> The same code with <code>*ListNode</code> and <code>nil</code>. <code>prev, curr = curr, curr.Next</code> style multiple assignment also works in Go, but the save-before-overwrite order still matters if you split it into separate statements.</p>
<h4>Five follow-ups that reuse the three tricks</h4>
<p>Most other linked-list questions on the NeetCode and Grind lists are the three tricks above, combined. Recognising which ones is most of the work. Each row is a real run of the code in this lesson:</p>
<div class="tbl"><table><thead><tr><th>problem</th><th>tricks it reuses</th><th>real run</th></tr></thead><tbody>
<tr><td>Merge Two Sorted Lists (21)</td><td>dummy node + a tail pointer; attach the rest at the end</td><td>[1, 4, 6] + [2, 3, 7] → [1, 2, 3, 4, 6, 7]</td></tr>
<tr><td>Add Two Numbers (2)</td><td>dummy node; a carry; digits are stored lowest first, so walk both lists together</td><td>342 + 465 stored as 2→4→3 and 5→6→4 → 7→0→8 (807)</td></tr>
<tr><td>Reorder List (143)</td><td>fast/slow to find the middle, reverse the second half, then weave the halves</td><td>[1, 2, 3, 4, 5, 6] → [1, 6, 2, 5, 3, 4]</td></tr>
<tr><td>Reverse Nodes in k-Group (25)</td><td>the reversal on each block of k; a dummy node; count k nodes ahead before reversing</td><td>k = 3, [1..8] → [3, 2, 1, 6, 5, 4, 7, 8] (the last 2 stay)</td></tr>
<tr><td>Copy List with Random Pointer (138)</td><td>a hash map from old node to new node, as in Clone Graph (question 13); two passes</td><td>every copied node is new, and each random pointer lands inside the copy</td></tr>
</tbody></table></div>
<p>All five matched a reference built with plain Python lists on 2,000 random inputs. The details interviewers check: in Add Two Numbers the loop must keep going while a carry is left (999 + 1 has one more digit than either input); in Reorder List cut the first half off (<code>slow.next = None</code>) before weaving, or the list becomes a cycle; in k-Group a block shorter than k is left as it is. Copy List also has an O(1)-memory version that interleaves each copy right after its original (A → A′ → B → B′), sets <code>A′.random = A.random.next</code>, then unzips the two lists; mention it, and write the hash-map version unless asked.</p>`,
      code: [{ t: "Linked-list templates with tests against plain Python lists (real output at the end)", lang: "Python", src: String.raw`import random


class ListNode:
    def __init__(self, val=0, next=None):
        self.val, self.next = val, next


def build(vals):                      # Python list -> linked list
    dummy = tail = ListNode()
    for v in vals:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next


def to_list(head):                    # linked list -> Python list
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out


def reverse(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next               # 1. remember the rest
        curr.next = prev              # 2. flip one pointer
        prev, curr = curr, nxt        # 3. step both forward
    return prev                       # prev is the new head


def middle(head):                     # second middle for even lengths
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow


def merge_two(a, b):                  # dummy node: no special case for the first node
    dummy = tail = ListNode()
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next


def remove_nth_from_end(head, n):     # fast goes n ahead; dummy handles removing the head
    dummy = ListNode(0, head)
    fast = slow = dummy
    for _ in range(n):
        fast = fast.next
    while fast.next:
        fast, slow = fast.next, slow.next
    slow.next = slow.next.next
    return dummy.next


def cycle_start(head):                # Floyd: meet inside the loop, then walk from head
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            p = head
            while p is not slow:
                p, slow = p.next, slow.next
            return p
    return None


# fixed tests, including the edge cases: empty, one node, two nodes
assert to_list(reverse(build([1, 2, 3, 4]))) == [4, 3, 2, 1]
assert to_list(reverse(build([]))) == [] and to_list(reverse(build([7]))) == [7]
assert middle(build([1, 2, 3, 4, 5])).val == 3 and middle(build([1, 2, 3, 4, 5, 6])).val == 4
assert to_list(merge_two(build([1, 4, 6]), build([2, 3, 7]))) == [1, 2, 3, 4, 6, 7]
assert to_list(merge_two(build([]), build([1]))) == [1]
assert to_list(remove_nth_from_end(build([1, 2, 3]), 3)) == [2, 3]     # removes the head
assert to_list(remove_nth_from_end(build([1]), 1)) == []

# randomised check against plain Python lists (the brute force)
rng = random.Random(1)
for _ in range(2000):
    vals = [rng.randint(0, 9) for _ in range(rng.randint(0, 12))]
    assert to_list(reverse(build(vals))) == vals[::-1]
    if vals:
        assert middle(build(vals)).val == vals[len(vals) // 2]
        n = rng.randint(1, len(vals))
        assert to_list(remove_nth_from_end(build(vals), n)) == vals[:len(vals) - n] + vals[len(vals) - n + 1:]
    other = sorted(rng.randint(0, 9) for _ in range(rng.randint(0, 8)))
    assert to_list(merge_two(build(sorted(vals)), build(other))) == sorted(vals + other)
    # cycle: link the tail back to a random node (or not at all), compare with a seen-set walk
    nodes, head = [], build(vals)
    p = head
    while p:
        nodes.append(p)
        p = p.next
    target = rng.choice(nodes + [None]) if nodes else None
    if nodes:
        nodes[-1].next = target
    seen, p = set(), head
    while p and id(p) not in seen:
        seen.add(id(p))
        p = p.next
    assert cycle_start(head) is p
print("fixed tests passed; 2000 random lists match the list-based brute force")

# Output when run:
# fixed tests passed; 2000 random lists match the list-based brute force` },
        { t: "Merge, add, reorder, reverse in k-groups and copy with random pointers, each checked against a Python-list reference on 2,000 random inputs (real output at the end)", lang: "Python", src: String.raw`import random


class Node:
    def __init__(self, val, next=None, random=None):
        self.val, self.next, self.random = val, next, random


def build(vals):
    head = None
    for v in reversed(vals):
        head = Node(v, head)
    return head


def to_list(h):
    out = []
    while h:
        out.append(h.val); h = h.next
    return out


def merge_two(a, b):                     # LeetCode 21: dummy node + tail pointer
    dummy = tail = Node(0)
    while a and b:
        if a.val <= b.val: tail.next, a = a, a.next
        else:              tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next


def add_two(a, b):                       # LeetCode 2: digits stored lowest first, carry
    dummy = tail = Node(0)
    carry = 0
    while a or b or carry:
        s = carry + (a.val if a else 0) + (b.val if b else 0)
        carry, digit = divmod(s, 10)
        tail.next = Node(digit); tail = tail.next
        a = a.next if a else None
        b = b.next if b else None
    return dummy.next


def reverse(h):
    prev = None
    while h:
        h.next, prev, h = prev, h, h.next
    return prev


def reorder(head):                       # LeetCode 143: middle (fast/slow) + reverse + weave
    if not head or not head.next:
        return head
    slow = fast = head
    while fast.next and fast.next.next:
        slow, fast = slow.next, fast.next.next
    second = reverse(slow.next); slow.next = None
    first = head
    while second:
        n1, n2 = first.next, second.next
        first.next, second.next = second, n1
        first, second = n1, n2
    return head


def reverse_k_group(head, k):            # LeetCode 25: reverse each full block of k, keep the tail
    dummy = Node(0, head)
    before = dummy
    while True:
        end = before
        for _ in range(k):
            end = end.next
            if end is None:
                return dummy.next        # fewer than k left: leave as is
        start, after = before.next, end.next
        prev, curr = after, start        # reverse start..end, pointing start at 'after'
        while curr is not after:
            curr.next, prev, curr = prev, curr, curr.next
        before.next = end
        before = start


def copy_random(head):                   # LeetCode 138: old node -> new node map, two passes
    new = {None: None}
    n = head
    while n:
        new[n] = Node(n.val); n = n.next
    n = head
    while n:
        new[n].next, new[n].random = new[n.next], new[n.random]; n = n.next
    return new[head]


if __name__ == "__main__":
    print("merge [1,4,6] + [2,3,7]:", to_list(merge_two(build([1, 4, 6]), build([2, 3, 7]))))
    print("add 342 + 465 (stored 2->4->3, 5->6->4):", to_list(add_two(build([2, 4, 3]), build([5, 6, 4]))))
    print("reorder [1..6]:", to_list(reorder(build([1, 2, 3, 4, 5, 6]))))
    print("reverse in groups of 3, [1..8]:", to_list(reverse_k_group(build(list(range(1, 9))), 3)))
    rng = random.Random(8)
    for _ in range(2000):
        a = sorted(rng.randint(0, 20) for _ in range(rng.randint(0, 8)))
        b = sorted(rng.randint(0, 20) for _ in range(rng.randint(0, 8)))
        assert to_list(merge_two(build(a), build(b))) == sorted(a + b)
        x, y = rng.randint(0, 10**8), rng.randint(0, 10**8)
        digits = lambda v: [int(c) for c in reversed(str(v))]
        assert to_list(add_two(build(digits(x)), build(digits(y)))) == digits(x + y)
        v = list(range(rng.randint(0, 12)))
        want = []
        lo, hi = 0, len(v) - 1
        while lo <= hi:
            want.append(v[lo])
            if lo != hi: want.append(v[hi])
            lo += 1; hi -= 1
        assert to_list(reorder(build(v))) == want
        k = rng.randint(1, 5)
        want = []
        for s in range(0, len(v), k):
            blk = v[s:s + k]
            want += blk[::-1] if len(blk) == k else blk
        assert to_list(reverse_k_group(build(v), k)) == want
        nodes = [Node(i) for i in range(len(v))]
        for i, nd in enumerate(nodes):
            nd.next = nodes[i + 1] if i + 1 < len(nodes) else None
            nd.random = rng.choice(nodes + [None])
        c = copy_random(nodes[0] if nodes else None)
        orig_ids = {id(nd) for nd in nodes}
        i = 0
        while c:
            assert id(c) not in orig_ids and c.val == i
            r = nodes[i].random
            assert (c.random is None) if r is None else (c.random.val == r.val and id(c.random) not in orig_ids)
            c = c.next; i += 1
        assert i == len(v)
    print("2000 random cases: all five match a Python-list reference (copy checked for new nodes only)")` }],
      prod: `<p>You rarely write a linked list at work, but you use them constantly. Python's <code>collections.OrderedDict</code> and Go's <code>container/list</code> are doubly linked lists, and lesson 6 builds a cache on one. Linux's kernel and many allocators keep free memory blocks in linked lists, because removing a block you already hold is O(1).</p>
<ul><li><b>Pitfall:</b> rewriting pointers on a list someone else still holds. A reversal changes the caller's list too; return the new head and document it.</li>
<li><b>Pitfall:</b> printing a list with a cycle loops forever. Debug helpers should stop after, say, 1,000 nodes.</li>
<li><b>Habit:</b> draw boxes and arrows for a 3-node list before typing. Interviewers expect it and it catches order bugs.</li></ul>
<div class="say"><b>Say it in an interview:</b> "I'll keep three pointers: prev, curr and nxt. Each step saves curr.next, flips curr to point at prev, and moves both forward, so it's O(n) time and O(1) space. I'll check it on an empty list, one node and two nodes. If the head can change I'll use a dummy node, and for middle or cycle questions I'll use slow and fast pointers."</div>
<p><b>Next:</b> the recursive reversal is three lines, but it crashed at about 1,000 nodes. To see why, the next lesson looks at the call stack itself.</p>`,
      quiz: [
        { q: "In the reversal loop, what goes wrong if you write curr.next = prev before saving curr.next?", o: ["Nothing; Python keeps a copy", "The rest of the list is lost, because curr.next was the only pointer to it", "The list gets reversed twice", "It only fails on an empty list"], a: 1, why: "Before the flip, curr.next is the only reference to nodes 3 and 4 in the trace. Overwriting it first leaves nothing pointing to them." },
        { q: "Why does merging two sorted lists start with a dummy node?", o: ["It makes the code faster", "It removes the special case for the first node: every node is attached with tail.next = node, and you return dummy.next", "Python requires it", "It stores the length"], a: 1, why: "Without it you must decide the head before the loop. With it, the first node is handled like all the others." },
        { q: "slow moves 1 and fast moves 2 on the list 1..6. Where is slow when the loop ends?", o: ["3", "4", "6", "It never ends"], a: 1, why: "The real trace was (1,1) → (2,3) → (3,5) → (4,None): for even lengths slow stops at the second middle node, 4." },
        { q: "Reorder List turns 1→2→3→4→5→6 into 1→6→2→5→3→4. Which tricks does it combine?", o: ["Dummy node only", "Fast/slow to find the middle, reverse the second half, then weave", "A hash map of positions", "Sorting the values"], a: 1, why: "Find the middle with fast/slow, cut and reverse the second half (6→5→4), then take one node from each half in turn. O(n) time, O(1) memory." }
      ]
    },
    {
      t: "Recursion and the call stack",
      zero: `<p>The last lesson reversed a list with a loop. Here is the same job done by a function that calls itself, which is what <b>recursion</b> means:</p>
<pre class="snip">def rev(head):
    if head.next is None:          # base case: one node is already reversed
        return head
    new_head = rev(head.next)      # reverse everything after me
    head.next.next = head          # the node after me points back at me
    head.next = None
    return new_head</pre>
<p>Each time a function is called, Python creates a <b>frame</b>: a small record holding that call's local variables (here, its own <code>head</code>). Frames are kept on the <b>call stack</b>; the newest frame is on top and is the only one running. This is the real stack while reversing <code>1 → 2 → 3</code>:</p>
<div class="tbl"><table><thead><tr><th>#</th><th>Event</th><th>Call stack (bottom | … | top)</th><th>Pointers</th></tr></thead><tbody><tr><td>1</td><td>call rev(1)</td><td><code>rev(1)</code></td><td><code>1→2 2→3 3→None</code></td></tr><tr><td>2</td><td>call rev(2)</td><td><code>rev(1) | rev(2)</code></td><td><code>1→2 2→3 3→None</code></td></tr><tr><td>3</td><td>call rev(3)</td><td><code>rev(1) | rev(2) | rev(3)</code></td><td><code>1→2 2→3 3→None</code></td></tr><tr><td>4</td><td>base case: return 3</td><td><code>rev(1) | rev(2) | rev(3)</code></td><td><code>1→2 2→3 3→None</code></td></tr><tr><td>5</td><td>back in rev(2): 3.next = 2, 2.next = None, return 3</td><td><code>rev(1) | rev(2)</code></td><td><code>1→2 2→None 3→2</code></td></tr><tr><td>6</td><td>back in rev(1): 2.next = 1, 1.next = None, return 3</td><td><code>rev(1)</code></td><td><code>1→None 2→1 3→2</code></td></tr></tbody></table></div>
<p>Three calls go down without changing anything. The third call has nothing left to reverse, so it simply returns node 3. Only then, on the way back up, does each frame do its work: <code>rev(2)</code> makes 3 point at 2, then <code>rev(1)</code> makes 2 point at 1. Every frame passes the same answer, node 3, up to its caller.</p>
<div class="callout key"><b>The idea in one line:</b> a recursive function solves a smaller copy of the problem, trusts that call to be right, and combines the result; the call stack remembers where each unfinished call was waiting.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 416" role="img" aria-label="Real call stack after each event of the recursive reversal of 1, 2, 3, with the pointers underneath"><g data-s="1"><text class="t-s" x="64" y="40" text-anchor="middle">event 1</text><path class="ln" d="M14 190 L114 190"/><rect class="n-ai" x="18" y="156" width="92" height="30" rx="6"/><text class="t-b" x="64" y="176" text-anchor="middle">rev(1)</text><text class="t-b" x="64" y="214" text-anchor="middle">call rev(1)</text><text class="t-m" x="64" y="300" text-anchor="middle">1→2</text><text class="t-m" x="64" y="317" text-anchor="middle">2→3</text><text class="t-m" x="64" y="334" text-anchor="middle">3→None</text><text class="t-s" x="8" y="62">call stack, top frame runs</text><text class="t-s" x="8" y="282">pointers</text></g><g data-s="2"><text class="t-s" x="182" y="40" text-anchor="middle">event 2</text><path class="ln" d="M132 190 L232 190"/><rect class="n" x="136" y="156" width="92" height="30" rx="6"/><text class="t-b" x="182" y="176" text-anchor="middle">rev(1)</text><rect class="n-ai" x="136" y="120" width="92" height="30" rx="6"/><text class="t-b" x="182" y="140" text-anchor="middle">rev(2)</text><text class="t-b" x="182" y="214" text-anchor="middle">call rev(2)</text><text class="t-m" x="182" y="300" text-anchor="middle">1→2</text><text class="t-m" x="182" y="317" text-anchor="middle">2→3</text><text class="t-m" x="182" y="334" text-anchor="middle">3→None</text></g><g data-s="3"><text class="t-s" x="300" y="40" text-anchor="middle">event 3</text><path class="ln" d="M250 190 L350 190"/><rect class="n" x="254" y="156" width="92" height="30" rx="6"/><text class="t-b" x="300" y="176" text-anchor="middle">rev(1)</text><rect class="n" x="254" y="120" width="92" height="30" rx="6"/><text class="t-b" x="300" y="140" text-anchor="middle">rev(2)</text><rect class="n-ai" x="254" y="84" width="92" height="30" rx="6"/><text class="t-b" x="300" y="104" text-anchor="middle">rev(3)</text><text class="t-b" x="300" y="214" text-anchor="middle">call rev(3)</text><text class="t-m" x="300" y="300" text-anchor="middle">1→2</text><text class="t-m" x="300" y="317" text-anchor="middle">2→3</text><text class="t-m" x="300" y="334" text-anchor="middle">3→None</text></g><g data-s="4"><text class="t-s" x="418" y="40" text-anchor="middle">event 4</text><path class="ln" d="M368 190 L468 190"/><rect class="n" x="372" y="156" width="92" height="30" rx="6"/><text class="t-b" x="418" y="176" text-anchor="middle">rev(1)</text><rect class="n" x="372" y="120" width="92" height="30" rx="6"/><text class="t-b" x="418" y="140" text-anchor="middle">rev(2)</text><rect class="n-ai" x="372" y="84" width="92" height="30" rx="6"/><text class="t-b" x="418" y="104" text-anchor="middle">rev(3)</text><text class="t-b" x="418" y="214" text-anchor="middle">base case:</text><text class="t-s" x="418" y="229" text-anchor="middle">return 3</text><text class="t-m" x="418" y="300" text-anchor="middle">1→2</text><text class="t-m" x="418" y="317" text-anchor="middle">2→3</text><text class="t-m" x="418" y="334" text-anchor="middle">3→None</text></g><g data-s="5"><text class="t-s" x="536" y="40" text-anchor="middle">event 5</text><path class="ln" d="M486 190 L586 190"/><rect class="n" x="490" y="156" width="92" height="30" rx="6"/><text class="t-b" x="536" y="176" text-anchor="middle">rev(1)</text><rect class="n-ok" x="490" y="120" width="92" height="30" rx="6"/><text class="t-b" x="536" y="140" text-anchor="middle">rev(2)</text><text class="t-b" x="536" y="214" text-anchor="middle">back in rev(2):</text><text class="t-s" x="536" y="229" text-anchor="middle">3.next = 2,</text><text class="t-s" x="536" y="244" text-anchor="middle">2.next = None,</text><text class="t-s" x="536" y="259" text-anchor="middle">return 3</text><text class="t-m" x="536" y="300" text-anchor="middle">1→2</text><text class="t-n" x="536" y="317" text-anchor="middle">2→None</text><text class="t-n" x="536" y="334" text-anchor="middle">3→2</text></g><g data-s="6"><text class="t-s" x="654" y="40" text-anchor="middle">event 6</text><path class="ln" d="M604 190 L704 190"/><rect class="n-ok" x="608" y="156" width="92" height="30" rx="6"/><text class="t-b" x="654" y="176" text-anchor="middle">rev(1)</text><text class="t-b" x="654" y="214" text-anchor="middle">back in rev(1):</text><text class="t-s" x="654" y="229" text-anchor="middle">2.next = 1,</text><text class="t-s" x="654" y="244" text-anchor="middle">1.next = None,</text><text class="t-s" x="654" y="259" text-anchor="middle">return 3</text><text class="t-n" x="654" y="300" text-anchor="middle">1→None</text><text class="t-n" x="654" y="317" text-anchor="middle">2→1</text><text class="t-m" x="654" y="334" text-anchor="middle">3→2</text></g><g data-s="7"><rect class="n-ok" x="60" y="366" width="600" height="36" rx="10"/><text class="t-b" x="360" y="389" text-anchor="middle">every frame passes node 3 up: the list is now 3 → 2 → 1</text></g></svg>`, steps: ["Event 1: call rev(1). Python creates a frame for it, a record of its own head, on the call stack. Nothing changes in the list yet.", "Event 2: rev(1) calls rev(2) to reverse everything after node 1. The new frame goes on top and is now the only one running.", "Event 3: rev(2) calls rev(3). Three frames are waiting, and the pointers are still 1→2, 2→3, 3→None.", "Event 4: node 3 has no next node, so this is the base case: rev(3) simply returns node 3 to rev(2).", "Event 5: back in rev(2), the combine step runs: 3.next = 2 and 2.next = None. rev(2) returns node 3.", "Event 6: back in rev(1): 2.next = 1 and 1.next = None. rev(1) returns node 3, the new head.", "The calls went down without changing anything; all the work happened on the way back up. Every frame passed the same answer, node 3, up to its caller."], cap: "The real call stack after each event while rev(1) reverses 1 → 2 → 3, with the pointers at that moment underneath. Blue: the running frame on the way down; green: the frame doing its work on the way back." },
      how: `<h4>Three parts of every recursive function</h4>
<ol><li><b>Base case:</b> an input small enough to answer directly (one node, an empty list, n ≤ 1). Without it the calls never stop.</li>
<li><b>Smaller call:</b> call yourself on a strictly smaller input (the rest of the list, a child node, n − 1). "Strictly smaller" guarantees you reach the base case.</li>
<li><b>Combine:</b> use the returned value to build your own answer. In <code>rev</code>, "combine" is the two pointer changes.</li></ol>
<p>The key mental move is to <b>trust the smaller call</b>. When writing <code>rev(head)</code> do not trace the whole stack. Assume <code>rev(head.next)</code> correctly reversed everything after <code>head</code> and returned its new head; then only ask what <code>head</code> must do. The trace above is for checking, not for designing.</p>
<h4>Cost 1: memory and the recursion limit</h4>
<p>Every frame stays on the stack until its call returns, so a recursion that goes n levels deep holds n frames: O(n) memory even if each frame is small. Python caps the depth (<code>sys.getrecursionlimit()</code> returned <b>1000</b> on Python 3.12.3). Real runs of the recursive reversal:</p>
<code>500 nodes: ok</code><br><code>990 nodes: ok</code><br><code>1,000 nodes: RecursionError: maximum recursion depth exceeded</code><br><code>10,000 nodes: RecursionError: maximum recursion depth exceeded</code><br>
<p>The longest list it could reverse was <b>999</b> nodes: the limit counts every frame, including the script's own. The loop version from lesson 1 has no such limit.</p>
<h4>Cost 2: repeated work</h4>
<p>Some recursions call themselves more than once per level. The Fibonacci numbers, <code>fib(n) = fib(n − 1) + fib(n − 2)</code>, are the standard example. The same small arguments get recomputed again and again. <b>Memoisation</b> means storing each result the first time and reusing it (Python: <code>@functools.lru_cache</code>). Real call counts:</p>
<div class="tbl"><table><thead><tr><th>n</th><th>fib(n)</th><th>calls, plain recursion</th><th>time</th><th>calls, memoised</th><th>time</th></tr></thead><tbody><tr><td>10</td><td>55</td><td>177</td><td>0.01 ms</td><td>11</td><td>0.00 ms</td></tr><tr><td>20</td><td>6,765</td><td>21,891</td><td>0.94 ms</td><td>21</td><td>0.00 ms</td></tr><tr><td>30</td><td>832,040</td><td>2,692,537</td><td>120 ms</td><td>31</td><td>0.01 ms</td></tr></tbody></table></div>
<p>Plain recursion makes about 1.6 times more calls for every +1 in n, so the work grows exponentially; memoised, each n is computed once, n + 1 calls in total. This "remember answers to smaller calls" idea is the start of dynamic programming (Core · 3).</p>`,
      deep: `<h4>What interviewers probe</h4>
<p><b>"What is the space complexity?"</b> For recursion, the answer includes the stack: O(depth). Recursive DFS on a balanced tree is O(log n) space; on a tree shaped like a list it is O(n). Saying "O(1) space" for a recursive solution is a common, marked-down mistake.</p>
<p><b>"Can you do it without recursion?"</b> Any recursion can become a loop with your own <b>explicit stack</b>: a Python list where <code>append</code> plays "call" and <code>pop</code> plays "return". The template does this for a nested-list sum; on a list nested 100,000 levels deep the loop version answered 100000 and the recursive one hit <code>RecursionError</code> (see the output below the code). Interviewers ask this for tree traversals (lesson 3) and graph search (lesson 7).</p>
<p><b>Raising the limit.</b> <code>sys.setrecursionlimit(10**6)</code> lets Python go deeper, but each frame also uses C stack memory, and very deep recursion can crash the interpreter outright instead of raising a clean error. In an interview, mention the limit and offer the iterative version for inputs that can be deep.</p>
<p><b>Go is different.</b> Goroutine stacks start small and grow as needed, up to a large maximum (1 GB on 64-bit systems by default), so depth 100,000 is fine in Go. The O(depth) memory is still real.</p>
<p><b>Tail recursion.</b> A call is "in tail position" if nothing happens after it returns. Some languages reuse the frame for such calls. Python and Go do not, so do not rely on it.</p>
<p><b>Recognising a recursive problem:</b> the input contains smaller inputs of the same kind (a list is a node plus a shorter list; a tree is a node plus two smaller trees; a nested list contains lists). If you can say "the answer for the whole is a simple combination of the answers for the parts", write the recursion first, then decide whether you need memoisation or an explicit stack.</p>`,
      code: [{ t: "Recursion template: base case, smaller call, combine; explicit-stack version; memoisation (real output at the end)", lang: "Python", src: String.raw`import random
from functools import lru_cache


# 1. The three-part shape: base case, trust the smaller call, combine.
def nested_sum(x):
    """Sum every number in a nested list such as [1, [2, [3, 4]], 5]."""
    if isinstance(x, int):                    # base case: nothing left to split
        return x
    return sum(nested_sum(item) for item in x)   # trust each smaller call, combine with sum


# 2. Same function without recursion: an explicit stack replaces the call stack.
def nested_sum_iter(x):
    total, stack = 0, [x]
    while stack:
        item = stack.pop()
        if isinstance(item, int):
            total += item
        else:
            stack.extend(item)                # "push the smaller calls"
    return total


# 3. Overlapping calls: cache results so each distinct argument is computed once.
@lru_cache(maxsize=None)
def ways(n):
    """Ways to climb n stairs taking 1 or 2 steps at a time."""
    if n <= 1:
        return 1
    return ways(n - 1) + ways(n - 2)


def ways_brute(n):                            # enumerate every sequence of 1s and 2s
    if n < 0:
        return 0
    if n == 0:
        return 1
    return ways_brute(n - 1) + ways_brute(n - 2)


def random_nested(rng, depth):
    if depth == 0 or rng.random() < 0.3:
        return rng.randint(-5, 9)
    return [random_nested(rng, depth - 1) for _ in range(rng.randint(0, 3))]


def flatten(x):                               # brute force: flatten, then sum
    return [x] if isinstance(x, int) else [v for item in x for v in flatten(item)]


assert nested_sum([1, [2, [3, 4]], 5]) == 15 and nested_sum([]) == 0 and nested_sum(7) == 7
assert ways(1) == 1 and ways(2) == 2 and ways(5) == 8
rng = random.Random(2)
for _ in range(3000):
    x = random_nested(rng, 6)
    assert nested_sum(x) == nested_sum_iter(x) == sum(flatten(x))
for n in range(20):
    assert ways(n) == ways_brute(n)

deep = 0
for _ in range(100_000):                      # 100,000 levels, each adding a 1
    deep = [deep, 1]
print("iterative version on 100,000 levels:", nested_sum_iter(deep))
try:
    nested_sum(deep)
except RecursionError as e:
    print("recursive version on 100,000 levels: RecursionError:", e)
print("ways(90) =", ways(90))
print("all tests passed: 3000 random nested lists, ways(0..19) match brute force")

# Output when run:
# iterative version on 100,000 levels: 100000
# recursive version on 100,000 levels: RecursionError: maximum recursion depth exceeded
# ways(90) = 4660046610375530309
# all tests passed: 3000 random nested lists, ways(0..19) match brute force` }],
      prod: `<p>At work, recursion appears whenever data nests: JSON documents, file-system trees, organisation charts, comment threads, abstract syntax trees in a linter. Two rules keep it safe.</p>
<ul><li><b>Never recurse on untrusted depth.</b> A JSON payload nested 100,000 levels deep is cheap to send. If your parser or walker recurses, it crashes. Use an explicit stack or enforce a maximum depth. We checked: Python's own <code>json.loads</code> on 100,000 nested brackets raised <code>RecursionError: maximum recursion depth exceeded while decoding a JSON array</code>.</li>
<li><b>Memoise pure functions only.</b> <code>lru_cache</code> is safe when the result depends only on the arguments. Caching something that reads a database or a clock returns stale answers.</li></ul>
<div class="say"><b>Say it in an interview:</b> "My recursion has a base case, a call on a strictly smaller input, and a combine step. Its space is O(depth) because each pending call keeps a frame; Python stops at about 1,000 frames, so for inputs that could be deep, like a degenerate tree, I'd switch to an explicit stack. If the same subproblem repeats, I'd memoise: fib(30) drops from 2,692,537 calls to 31."</div>
<p><b>Next:</b> trees are where recursion is most natural: every node is the root of a smaller tree. The next lesson uses exactly this pattern.</p>`,
      quiz: [
        { q: "rev(1) on 1 → 2 → 3: when does the first pointer actually change?", o: ["Inside rev(1), before any other call", "After rev(3) returns, inside rev(2)", "Inside rev(3)", "Only after rev(1) returns"], a: 1, why: "In the trace, nothing changes on the way down. rev(3) is the base case and returns node 3; rev(2) is the first frame to run its combine step." },
        { q: "What is the space complexity of a recursive DFS on a tree of height h?", o: ["O(1), because no data structure is allocated", "O(h), because each unfinished call keeps a frame on the call stack", "O(n²)", "O(log n) always"], a: 1, why: "The call stack is memory. A balanced tree has h ≈ log n; a tree shaped like a list has h = n." },
        { q: "Plain recursive fib(30) made 2,692,537 calls and the memoised one made 31. Why?", o: ["Memoisation uses a faster CPU instruction", "Without a cache the same small arguments are recomputed many times; with it each n is computed once", "lru_cache skips the base case", "Python optimises the second run"], a: 1, why: "fib(28) is needed by both fib(30) and fib(29), and so on down. Caching turns an exponential call tree into n + 1 calls." }
      ]
    },
    {
      t: "Binary trees: DFS orders, return values up, BFS by level",
      zero: `<p>The last lesson ended with: every tree node is the root of a smaller tree. A <b>binary tree</b> is a set of nodes where each node has a value and up to two children, <code>left</code> and <code>right</code>. The top node is the <b>root</b>; nodes with no children are <b>leaves</b>. Our example tree has 7 nodes (drawn in the figure below): 1 at the root, 2 and 3 under it, 4 and 5 under 2, 6 under 3, and 7 under 5.</p>
<p>Question: how tall is it? The <b>height</b> of a tree is the number of nodes on its longest root-to-leaf path. The recursive answer is one line, <code>height(n) = 1 + max(height(n.left), height(n.right))</code>, with an empty tree having height 0. This is the real order of calls and returns when it runs:</p>
<div class="tbl"><table><thead><tr><th>Call (indented by depth)</th><th>Value returned to the parent</th></tr></thead><tbody><tr><td>enter <code>1</code></td><td></td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;enter <code>2</code></td><td></td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;enter <code>4</code></td><td></td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;return from <code>4</code></td><td>1 + max(0, 0) = <b>1</b></td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;enter <code>5</code></td><td></td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;enter <code>7</code></td><td></td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;return from <code>7</code></td><td>1 + max(0, 0) = <b>1</b></td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;return from <code>5</code></td><td>1 + max(0, 1) = <b>2</b></td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;return from <code>2</code></td><td>1 + max(1, 2) = <b>3</b></td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;enter <code>3</code></td><td></td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;enter <code>6</code></td><td></td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;return from <code>6</code></td><td>1 + max(0, 0) = <b>1</b></td></tr><tr><td>&nbsp;&nbsp;&nbsp;&nbsp;return from <code>3</code></td><td>1 + max(0, 1) = <b>2</b></td></tr><tr><td>return from <code>1</code></td><td>1 + max(3, 2) = <b>4</b></td></tr></tbody></table></div>
<p>Look at the order of the returns: 4, 7, 5, 2, 6, 3, 1. A node can only answer after both its children have answered, so answers flow <b>upward</b>, from the leaves to the root. Node 2 receives 1 from node 4 and 2 from node 5 and returns 3. The root receives 3 and 2 and returns <b>4</b>.</p>
<div class="callout key"><b>The idea in one line:</b> most tree questions are "what should each node return to its parent?" Decide that, handle the empty tree, and the recursion writes itself.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 320" role="img" aria-label="The 7-node tree with each node's returned height, the order of returns, and the BFS queue per level"><g data-s="1"><path class="ln" d="M482.2 56.8 L297.8 123.2"/><path class="ln" d="M514.6 64.7 L561.4 115.3"/><path class="ln" d="M265.4 144.7 L218.6 195.3"/><path class="ln" d="M292.6 144.7 L339.4 195.3"/><path class="ln" d="M588.6 144.7 L635.4 195.3"/><path class="ln" d="M366.6 224.7 L413.4 275.3"/><circle class="n" cx="501" cy="50" r="20"/><text class="t-b" x="501" y="55" text-anchor="middle">1</text><circle class="n" cx="279" cy="130" r="20"/><text class="t-b" x="279" y="135" text-anchor="middle">2</text><circle class="n" cx="575" cy="130" r="20"/><text class="t-b" x="575" y="135" text-anchor="middle">3</text><circle class="n" cx="205" cy="210" r="20"/><text class="t-b" x="205" y="215" text-anchor="middle">4</text><circle class="n" cx="353" cy="210" r="20"/><text class="t-b" x="353" y="215" text-anchor="middle">5</text><circle class="n" cx="649" cy="210" r="20"/><text class="t-b" x="649" y="215" text-anchor="middle">6</text><circle class="n" cx="427" cy="290" r="20"/><text class="t-b" x="427" y="295" text-anchor="middle">7</text></g><g data-s="2"><circle class="n-ok" cx="205" cy="210" r="20"/><text class="t-b" x="205" y="215" text-anchor="middle">4</text><text class="t-n" x="177" y="207" text-anchor="end">h=1</text><text class="t-s" x="177" y="223" text-anchor="end">ret #1</text><circle class="n-ok" cx="427" cy="290" r="20"/><text class="t-b" x="427" y="295" text-anchor="middle">7</text><text class="t-n" x="455" y="287">h=1</text><text class="t-s" x="455" y="303">ret #2</text></g><g data-s="3"><circle class="n-ok" cx="353" cy="210" r="20"/><text class="t-b" x="353" y="215" text-anchor="middle">5</text><text class="t-n" x="381" y="207">h=2</text><text class="t-s" x="381" y="223">ret #3</text></g><g data-s="4"><circle class="n-ok" cx="279" cy="130" r="20"/><text class="t-b" x="279" y="135" text-anchor="middle">2</text><text class="t-n" x="251" y="127" text-anchor="end">h=3</text><text class="t-s" x="251" y="143" text-anchor="end">ret #4</text></g><g data-s="5"><circle class="n-ok" cx="649" cy="210" r="20"/><text class="t-b" x="649" y="215" text-anchor="middle">6</text><text class="t-n" x="677" y="207">h=1</text><text class="t-s" x="677" y="223">ret #5</text><circle class="n-ok" cx="575" cy="130" r="20"/><text class="t-b" x="575" y="135" text-anchor="middle">3</text><text class="t-n" x="603" y="127">h=2</text><text class="t-s" x="603" y="143">ret #6</text></g><g data-s="6"><circle class="n-ok" cx="501" cy="50" r="20"/><text class="t-b" x="501" y="55" text-anchor="middle">1</text><text class="t-n" x="529" y="47">h=4</text><text class="t-s" x="529" y="63">ret #7</text></g><g data-s="7"><text class="t-b" x="12" y="50">level 0</text><text class="t-n" x="12" y="66">queue [1]</text><text class="t-b" x="12" y="130">level 1</text><text class="t-n" x="12" y="146">queue [2, 3]</text><text class="t-b" x="12" y="210">level 2</text><text class="t-n" x="12" y="226">queue [4, 5, 6]</text><text class="t-b" x="12" y="290">level 3</text><text class="t-n" x="12" y="306">queue [7]</text></g></svg>`, steps: ["The example tree: 7 nodes, root 1; 2 and 3 under it; 4 and 5 under 2; 6 under 3; 7 under 5. We want its height, the number of nodes on the longest root-to-leaf path.", "The calls go down first. The first to answer are leaves: node 4 returns 1 + max(0, 0) = 1 (return #1), then node 7 returns 1 (return #2). Green means 'has returned'.", "Node 5 now has both answers (0 from its empty left side, 1 from node 7) and returns 1 + max(0, 1) = 2.", "Node 2 receives 1 from node 4 and 2 from node 5 and returns 1 + max(1, 2) = 3.", "On the right: node 6 returns 1, then node 3 returns 1 + max(0, 1) = 2.", "Last, the root receives 3 and 2 and returns 1 + max(3, 2) = 4. The returns came in the order 4, 7, 5, 2, 6, 3, 1: post-order, answers flowing up from the leaves.", "BFS instead visits one level at a time with a queue. The queue at the start of each level: [1], then [2, 3], then [4, 5, 6], then [7]."], cap: "The example tree. Next to each node: the height it returned (h) and the order in which the calls returned. On the left: the BFS queue at the start of each level." },
      how: `<h4>Depth-first search (DFS): three orders</h4>
<p><b>DFS</b> goes as deep as possible down one branch before backing up, which is exactly what the recursion does. The only choice is <i>when</i> you record a node's value relative to visiting its children. Real output for our tree:</p>
<div class="tbl"><table><thead><tr><th>Order</th><th>Record the node…</th><th>Result</th><th>Typical use</th></tr></thead><tbody>
<tr><td>Pre-order</td><td>before its children</td><td><code>[1, 2, 4, 5, 7, 3, 6]</code></td><td>copying or serialising a tree (question 9)</td></tr>
<tr><td>In-order</td><td>between left and right</td><td><code>[4, 2, 5, 7, 1, 3, 6]</code></td><td>sorted order in a binary search tree (next lesson)</td></tr>
<tr><td>Post-order</td><td>after both children</td><td><code>[4, 7, 5, 2, 6, 3, 1]</code></td><td>anything that needs the children's answers first: height, size, diameter</td></tr>
</tbody></table></div>
<p>The height calculation is a post-order traversal: the post-order list above is exactly the order of the returns in the trace.</p>
<h4>Breadth-first search (BFS): one level at a time</h4>
<p><b>BFS</b> visits the root, then every node one step down, then two steps down. It uses a <b>queue</b> (first in, first out): take a node from the front, add its children at the back. To group values by level, read the queue's length at the start of each level and pop exactly that many nodes. Real queue contents:</p>
<div class="tbl"><table><thead><tr><th>Level</th><th>Queue at the start of the level</th><th>Values recorded</th></tr></thead><tbody><tr><td>0</td><td><code>[1]</code></td><td><code>[1]</code></td></tr><tr><td>1</td><td><code>[2, 3]</code></td><td><code>[2, 3]</code></td></tr><tr><td>2</td><td><code>[4, 5, 6]</code></td><td><code>[4, 5, 6]</code></td></tr><tr><td>3</td><td><code>[7]</code></td><td><code>[7]</code></td></tr></tbody></table></div>
<p>Use BFS when the question is about levels or "the nearest": level averages, the right-side view, the minimum depth. Use DFS for everything that combines answers from children.</p>
<h4>The return-values-up template</h4>
<p>For each problem, fill in three blanks: what to return for <code>None</code>, what to return for a node given its children's answers, and (sometimes) what to <i>record</i> in an outer variable that is not the return value. Height returns <code>1 + max(l, r)</code>. Checking whether the tree is balanced (every node's two subtrees differ in height by at most 1) returns the height, or −1 to mean "already unbalanced", so one pass does both. The diameter (question 5) returns the height but records <code>l + r</code>, the longest path that bends at this node.</p>`,
      deep: `<h4>What interviewers probe</h4>
<p><b>Iterative traversals.</b> Interviewers often ask for in-order without recursion. Push nodes while going left; when you cannot go left, pop, record, then go right. The template's <code>inorder_iter</code> does this and was checked against the recursive version on 3,000 random trees. Pre-order is simpler (pop, record, push right then left); post-order can be done as "pre-order with right before left, then reverse".</p>
<p><b>Complexity.</b> Every traversal visits each node once: O(n) time. DFS memory is O(h), the height, for the call stack; BFS memory is O(w), the widest level. A balanced tree has h ≈ log₂ n, but its last level holds about n/2 nodes, so BFS can need far more memory than DFS on bushy trees, and the opposite on long thin ones.</p>
<p><b>The O(n²) trap.</b> A natural first attempt at "is it balanced?" calls <code>height()</code> at every node. Each call is O(size of subtree), so a tree shaped like a list costs 1 + 2 + … + n = O(n²). Returning the height and the verdict together (the −1 trick) makes it O(n). The template keeps the slow version as its brute-force check.</p>
<p><b>Freeze the level size.</b> In level-by-level BFS, <code>for _ in range(len(q))</code> reads the length once, before children are added. Using <code>while q</code> inside the level mixes levels together.</p>
<p><b>Global versus returned state.</b> If the answer is "the best X anywhere in the tree" (longest path, maximum path sum), the value you return to the parent is usually <i>not</i> the answer: the parent can only extend one branch. Keep the best seen in an outer variable (<code>nonlocal best</code> in Python) and return what the parent can use.</p>
<h4>Rebuilding a tree from two traversals</h4>
<p>A single traversal does not pin down a tree, but <b>preorder plus inorder</b> does, as long as the values are distinct. Preorder lists the root first, then the whole left subtree, then the whole right subtree. Inorder lists the left subtree, then the root, then the right subtree. So <code>preorder[0]</code> is the root, and its position in inorder splits inorder into the left and right subtrees; recurse on each. This is LeetCode 105 (Grind 75, NeetCode 150).</p>
<p>Real run for preorder <code>[3, 9, 20, 15, 7]</code>, inorder <code>[9, 3, 15, 20, 7]</code>, one line per recursive call:</p>
<div class="worked"><code>root 3: inorder left [9], right [15, 20, 7]</code><br><code>  root 9: inorder left [], right []</code><br><code>  root 20: inorder left [15], right [7]</code><br><code>    root 15: inorder left [], right []</code><br><code>    root 7: inorder left [], right []</code></div>
<p>The tree is 3 with children 9 and 20, and 20 has children 15 and 7. 2,000 random trees were turned into their two traversals and rebuilt exactly.</p>
<p><b>The O(n²) trap.</b> The first version everyone writes slices the lists and calls <code>inorder.index(root)</code>. Both are O(n) per call. On a balanced tree that costs O(n log n) in total, but on a tree shaped like a list it is O(n²). The fix: a dict from value to inorder index, built once, and index bounds instead of slices; a single pointer walks through preorder, because preorder visits roots in exactly the order the recursion creates them. Measured:</p>
<div class="tbl"><table><thead><tr><th>tree</th><th>slicing + index()</th><th>index map</th><th>ratio</th></tr></thead><tbody><tr><td>1,000 nodes, random shape</td><td>0.5 ms</td><td>0.3 ms</td><td>×1.4</td></tr><tr><td>10,000 nodes, random shape</td><td>5.7 ms</td><td>3.7 ms</td><td>×1.5</td></tr><tr><td>1,000 nodes, skewed (a list)</td><td>8.5 ms</td><td>0.6 ms</td><td>×13.8</td></tr><tr><td>10,000 nodes, skewed (a list)</td><td>1,104.2 ms</td><td>6.2 ms</td><td>×177.9</td></tr></tbody></table></div>
<p>On random shapes the two are close; on the skewed tree the slicing version is 178× slower at 10,000 nodes. Interview test suites include skewed trees for exactly this reason.</p>
<p><b>What else works and what does not.</b> Inorder plus postorder also works: read postorder from the end, building the right subtree before the left (question 20 does both). Preorder plus postorder is not enough in general: a root with a single child gives the same two lists whether the child is on the left or the right. Duplicates break every pair: the trees "1 with left child 1" and "1 with right child 1" both give <code>[1, 1]</code> and <code>[1, 1]</code> (real output). That is why the serializer in question 9 writes null markers instead: one traversal with explicit gaps needs no second list.</p>`,
      code: [{ t: "Tree templates: three DFS orders, iterative in-order, BFS by level, height, balanced check (real output at the end)", lang: "Python", src: String.raw`import random
from collections import deque


class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right


# DFS, recursive: the only difference between the three orders is where you "visit".
def preorder(n):  return [] if n is None else [n.val] + preorder(n.left) + preorder(n.right)
def inorder(n):   return [] if n is None else inorder(n.left) + [n.val] + inorder(n.right)
def postorder(n): return [] if n is None else postorder(n.left) + postorder(n.right) + [n.val]


def inorder_iter(root):              # explicit stack: go left as far as possible, visit, go right
    out, stack, n = [], [], root
    while stack or n:
        while n:
            stack.append(n)
            n = n.left
        n = stack.pop()
        out.append(n.val)
        n = n.right
    return out


def level_order(root):               # BFS: the queue holds exactly one level at the top of the loop
    if root is None:
        return []
    out, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):      # freeze the level size before adding children
            n = q.popleft()
            level.append(n.val)
            if n.left:
                q.append(n.left)
            if n.right:
                q.append(n.right)
        out.append(level)
    return out


def height(n):                       # return-values-up: children report, parent combines
    return 0 if n is None else 1 + max(height(n.left), height(n.right))


def is_balanced(root):               # one pass: return the height, or -1 meaning "already unbalanced"
    def h(n):
        if n is None:
            return 0
        l, r = h(n.left), h(n.right)
        if l < 0 or r < 0 or abs(l - r) > 1:
            return -1
        return 1 + max(l, r)
    return h(root) >= 0


def is_balanced_brute(n):            # O(n^2): recompute heights at every node
    if n is None:
        return True
    return abs(height(n.left) - height(n.right)) <= 1 and is_balanced_brute(n.left) and is_balanced_brute(n.right)


def random_tree(rng, size):
    if size == 0:
        return None
    left = rng.randint(0, size - 1)
    return Node(rng.randint(0, 99), random_tree(rng, left), random_tree(rng, size - 1 - left))


root = Node(1, Node(2, Node(4), Node(5, None, Node(7))), Node(3, None, Node(6)))
assert preorder(root) == [1, 2, 4, 5, 7, 3, 6]
assert inorder(root) == inorder_iter(root) == [4, 2, 5, 7, 1, 3, 6]
assert postorder(root) == [4, 7, 5, 2, 6, 3, 1]
assert level_order(root) == [[1], [2, 3], [4, 5, 6], [7]] and level_order(None) == []
assert height(root) == 4 and height(None) == 0
assert is_balanced(root) and is_balanced(None)          # every node's subtrees differ by at most 1
assert not is_balanced(Node(1, Node(2, Node(3))))        # a chain of 3: heights 2 vs 0 at the root
rng = random.Random(3)
for _ in range(3000):
    t = random_tree(rng, rng.randint(0, 15))
    assert inorder(t) == inorder_iter(t)
    assert sorted(sum(level_order(t), [])) == sorted(preorder(t))     # BFS visits every node once
    assert len(level_order(t)) == height(t)
    assert is_balanced(t) == is_balanced_brute(t)
print("fixed tests passed; 3000 random trees: iterative in-order, levels and is_balanced match the brute force")

# Output when run:
# fixed tests passed; 3000 random trees: iterative in-order, levels and is_balanced match the brute force` },
        { t: "Rebuild from preorder + inorder: slicing version and index-map version, 2,000 random trees, timings on random and skewed trees (real output in the lesson)", lang: "Python", src: String.raw`import random
import sys
import time
from typing import List, Optional

sys.setrecursionlimit(20_000)


class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right


def preorder(r):
    return [] if r is None else [r.val] + preorder(r.left) + preorder(r.right)


def inorder(r):
    return [] if r is None else inorder(r.left) + [r.val] + inorder(r.right)


def same(a, b) -> bool:
    if a is None or b is None:
        return a is b
    return a.val == b.val and same(a.left, b.left) and same(a.right, b.right)


def build_slicing(pre: List[int], ino: List[int], trace: bool = False, depth: int = 0) -> Optional[Node]:
    """The first idea: pre[0] is the root; find it in inorder (O(n) scan), everything left of it
    is the left subtree. Slicing copies lists and index() scans, so O(n^2) on a skewed tree."""
    if not pre:
        return None
    root = pre[0]
    k = ino.index(root)                       # size of the left subtree
    if trace:
        print("  " * depth + f"root {root}: inorder left {ino[:k]}, right {ino[k+1:]}")
    return Node(root,
                build_slicing(pre[1:k + 1], ino[:k], trace, depth + 1),
                build_slicing(pre[k + 1:], ino[k + 1:], trace, depth + 1))


def build(pre: List[int], ino: List[int]) -> Optional[Node]:
    """O(n): a dict value -> inorder index replaces index(); pass index bounds, not slices.
    A single pointer walks through preorder, because preorder lists root, then the whole
    left subtree, then the whole right subtree. Values must be distinct."""
    where = {v: i for i, v in enumerate(ino)}
    nxt = 0

    def go(lo: int, hi: int) -> Optional[Node]:   # builds the subtree whose inorder is ino[lo:hi]
        nonlocal nxt
        if lo == hi:
            return None
        root = pre[nxt]; nxt += 1
        k = where[root]
        left = go(lo, k)                            # left must be built first: preorder order
        right = go(k + 1, hi)
        return Node(root, left, right)

    return go(0, len(ino))


def random_tree(rng: random.Random, n: int) -> Optional[Node]:
    vals = rng.sample(range(10 * n + 10), n)

    def make(vs):
        if not vs:
            return None
        k = rng.randrange(len(vs))
        return Node(vs[k], make(vs[:k]), make(vs[k + 1:]))
    return make(vals)


def skewed(n: int) -> Optional[Node]:
    root = None
    for v in range(n):                         # every node is the left child of the next: a "list"
        root = Node(v, root, None)
    return root


if __name__ == "__main__":
    pre, ino = [3, 9, 20, 15, 7], [9, 3, 15, 20, 7]
    print("trace (slicing version) for preorder", pre, "inorder", ino)
    t = build_slicing(pre, ino, trace=True)
    assert preorder(t) == pre and inorder(t) == ino
    assert same(build(pre, ino), t)
    assert build([], []) is None and build([1], [1]).val == 1

    rng = random.Random(8)
    trials = 2000
    for _ in range(trials):
        r = random_tree(rng, rng.randint(0, 15))
        p, i = preorder(r), inorder(r)
        assert same(build(p, i), r) and same(build_slicing(p, i), r)
    print("3 example asserts passed;", trials, "random trees rebuilt exactly from (preorder, inorder)")

    # Why distinct values matter: two different trees, same traversals
    a = Node(1, Node(1))           # 1 with left child 1
    b = Node(1, None, Node(1))     # 1 with right child 1
    print("duplicates: left-chain", preorder(a), inorder(a), "| right-chain", preorder(b), inorder(b))

    for label, tree_fn in (("random shape", lambda n: random_tree(rng, n)), ("skewed (a list)", skewed)):
        for n in (1_000, 10_000):
            r = tree_fn(n)
            # iterative traversals (the recursive helpers above copy lists: slow on big trees)
            p, i = [], []
            st = [r]
            while st:
                x = st.pop()
                if x: p.append(x.val); st.append(x.right); st.append(x.left)
            st, cur = [], r
            while st or cur:
                while cur: st.append(cur); cur = cur.left
                cur = st.pop(); i.append(cur.val); cur = cur.right
            t0 = time.perf_counter(); b1 = build_slicing(p, i); t1 = time.perf_counter() - t0
            t0 = time.perf_counter(); b2 = build(p, i); t2 = time.perf_counter() - t0
            print(f"n = {n:,}, {label}: slicing + index() {t1*1e3:.1f} ms, index map {t2*1e3:.1f} ms, x{t1/t2:.1f}")` }],
      prod: `<p>Trees are everywhere in backend code: the DOM of a web page, a JSON document, a directory tree, a comment thread, an organisation chart, a parsed query. The traversal choice maps directly: computing folder sizes is post-order (children first), printing a table of contents is pre-order, and "show me everything two levels below this manager" is BFS.</p>
<ul><li><b>Pitfall:</b> recursive walkers on user-supplied trees (deeply nested JSON, long reply chains) hit the recursion limit from lesson 2. Use the iterative form for anything you do not control.</li>
<li><b>Pitfall:</b> trees from real data are often not binary. The same templates work with <code>for child in node.children</code>.</li></ul>
<div class="say"><b>Say it in an interview:</b> "I'll decide what each node returns to its parent. For the empty tree that's 0; for a node it's 1 plus the larger of its children's heights. That's a post-order DFS, O(n) time and O(h) stack. If the question is about levels I'll switch to BFS with a queue and freeze the level size at the start of each level."</div>
<p><b>Next:</b> add one rule to a binary tree, smaller values on the left and larger on the right, and searching becomes like binary search. That is a binary search tree.</p>`,
      quiz: [
        { q: "In the height trace, why does node 2 return only after nodes 4, 7 and 5?", o: ["Because 2 has the largest value", "Because a node needs both children's answers before it can compute its own, so returns happen in post-order", "Because BFS visits 2 last", "Because of the recursion limit"], a: 1, why: "height(2) = 1 + max(height(4), height(5)), and height(5) needs height(7). The real return order was 4, 7, 5, 2, 6, 3, 1." },
        { q: "You need the average value of each level. Which traversal fits best?", o: ["In-order DFS", "BFS, reading the queue length at the start of each level", "Post-order DFS", "Pre-order DFS"], a: 1, why: "BFS processes one whole level between two reads of len(q). DFS can do it with a depth parameter, but BFS is the direct fit." },
        { q: "Checking 'balanced' by calling height() at every node is correct but slow on which tree shape?", o: ["A perfectly balanced tree", "A tree shaped like a linked list, where it costs O(n²)", "An empty tree", "A tree with two nodes"], a: 1, why: "Each height() call walks its whole subtree. On a chain the subtree sizes are n, n−1, …, 1, which sum to O(n²). Returning height and verdict together is O(n)." },
        { q: "Rebuilding a tree from preorder and inorder, why is the slicing version with <code>inorder.index(root)</code> slow on a skewed tree?", o: ["Recursion is slow in Python", "Each call does O(n) work (index scan and list copies), and a skewed tree has n levels of calls, so the total is O(n²); a value→index dict and index bounds make it O(n)", "Because skewed trees have duplicate values", "It is not slow; both versions are O(n)"], a: 1, why: "Measured: 1,104 ms against 6.2 ms at 10,000 nodes on a skewed tree, but only ×1.5 on random shapes, where the recursion depth is about log n." }
      ]
    },
    {
      t: "Binary search trees: the ordering rule and what it buys",
      zero: `<p>The last lesson's trees had values in no particular order, so finding a value meant visiting every node. A <b>binary search tree</b> (BST) adds one rule: for every node, all values in its left subtree are smaller and all values in its right subtree are larger. We inserted <code>50 30 70 20 40 60 80 65</code>, in that order, into an empty BST. Each new key walks down from the root, going left if it is smaller and right if it is larger, until it finds an empty spot:</p>
<div class="tbl"><table><thead><tr><th>Insert</th><th>Keys compared on the way down</th></tr></thead><tbody><tr><td><code>50</code></td><td>empty tree: becomes the root</td></tr><tr><td><code>30</code></td><td>50</td></tr><tr><td><code>70</code></td><td>50</td></tr><tr><td><code>20</code></td><td>50 → 30</td></tr><tr><td><code>40</code></td><td>50 → 30</td></tr><tr><td><code>60</code></td><td>50 → 70</td></tr><tr><td><code>80</code></td><td>50 → 70</td></tr><tr><td><code>65</code></td><td>50 → 70 → 60</td></tr></tbody></table></div>
<p>Now search for 65: compare with 50 (go right), 70 (go left), 60 (go right), found. Four comparisons, and the other half of the tree was never touched at each step, just like binary search on a sorted array (Core · 1, lesson 6). Search for 45: 50 (left), 30 (right), 40 (right), and the right child of 40 is empty, so 45 is not in the tree. The figure shows both paths.</p>
<p>The rule has a second gift: an <b>in-order</b> traversal (left, node, right, from lesson 3) visits the keys in sorted order. Real output: <code>[20, 30, 40, 50, 60, 65, 70, 80]</code>.</p>
<div class="callout key"><b>The idea in one line:</b> a BST is a sorted collection shaped as a tree; every operation walks one root-to-leaf path, so its cost is the tree's height.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 410" role="img" aria-label="BST built from 50 30 70 20 40 60 80 65 with the search paths for 65 and 45, its sorted in-order output, and how insertion order changes its height"><g data-s="1"><circle class="n" cx="330" cy="36" r="20"/><text class="t-b" x="330" y="41" text-anchor="middle">50</text><path class="ln" d="M311.6 43.8 L188.4 96.2"/><path class="ln" d="M348.4 43.8 L471.6 96.2"/><circle class="n" cx="170" cy="104" r="20"/><text class="t-b" x="170" y="109" text-anchor="middle">30</text><circle class="n" cx="490" cy="104" r="20"/><text class="t-b" x="490" y="109" text-anchor="middle">70</text><text class="t-s" x="20" y="30">insert order</text><text class="t-m" x="20" y="48">50 30 70 20 40 60 80 65</text></g><g data-s="2"><path class="ln" d="M154.8 117.0 L105.2 159.0"/><path class="ln" d="M185.2 117.0 L234.8 159.0"/><circle class="n" cx="90" cy="172" r="20"/><text class="t-b" x="90" y="177" text-anchor="middle">20</text><circle class="n" cx="250" cy="172" r="20"/><text class="t-b" x="250" y="177" text-anchor="middle">40</text></g><g data-s="3"><path class="ln" d="M474.8 117.0 L425.2 159.0"/><path class="ln" d="M505.2 117.0 L554.8 159.0"/><circle class="n" cx="410" cy="172" r="20"/><text class="t-b" x="410" y="177" text-anchor="middle">60</text><circle class="n" cx="570" cy="172" r="20"/><text class="t-b" x="570" y="177" text-anchor="middle">80</text></g><g data-s="4"><path class="ln" d="M423.2 187.0 L456.8 225.0"/><circle class="n" cx="470" cy="240" r="20"/><text class="t-b" x="470" y="245" text-anchor="middle">65</text></g><g data-s="5"><path class="ln-ok" d="M348.4 43.8 L471.6 96.2"/><path class="ln-ok" d="M474.8 117.0 L425.2 159.0"/><path class="ln-ok" d="M423.2 187.0 L456.8 225.0"/><circle class="n-ok" cx="330" cy="36" r="20"/><text class="t-b" x="330" y="41" text-anchor="middle">50</text><circle class="n-ok" cx="490" cy="104" r="20"/><text class="t-b" x="490" y="109" text-anchor="middle">70</text><circle class="n-ok" cx="410" cy="172" r="20"/><text class="t-b" x="410" y="177" text-anchor="middle">60</text><circle class="n-ok" cx="470" cy="240" r="20"/><text class="t-b" x="470" y="245" text-anchor="middle">65</text><text class="t-b" x="700" y="30" text-anchor="end">search 65: 50 → 70 → 60 → 65</text><text class="t-n" x="700" y="48" text-anchor="end">4 comparisons, found</text></g><g data-s="6"><path class="curve-d" d="M311.6 43.8 L188.4 96.2"/><path class="curve-d" d="M185.2 117.0 L234.8 159.0"/><path class="curve-d" d="M261.8 188.1 L288.2 223.9"/><circle class="n-fde" cx="170" cy="104" r="20"/><text class="t-b" x="170" y="109" text-anchor="middle">30</text><circle class="n-fde" cx="250" cy="172" r="20"/><text class="t-b" x="250" y="177" text-anchor="middle">40</text><text class="t-m" x="300" y="244" text-anchor="middle">None</text><text class="t-s" x="300" y="262" text-anchor="middle">45 not found</text><text class="t-b" x="20" y="250">search 45:</text><text class="t-n" x="20" y="268">50 → 30 → 40 → None</text></g><g data-s="7"><text class="t-b" x="20" y="306">in-order</text><rect class="n-ok" x="110" y="288" width="44" height="30" rx="6"/><text class="t-b" x="132.0" y="309.0" text-anchor="middle">20</text><rect class="n-ok" x="160" y="288" width="44" height="30" rx="6"/><text class="t-b" x="182.0" y="309.0" text-anchor="middle">30</text><rect class="n-ok" x="210" y="288" width="44" height="30" rx="6"/><text class="t-b" x="232.0" y="309.0" text-anchor="middle">40</text><rect class="n-ok" x="260" y="288" width="44" height="30" rx="6"/><text class="t-b" x="282.0" y="309.0" text-anchor="middle">50</text><rect class="n-ok" x="310" y="288" width="44" height="30" rx="6"/><text class="t-b" x="332.0" y="309.0" text-anchor="middle">60</text><rect class="n-ok" x="360" y="288" width="44" height="30" rx="6"/><text class="t-b" x="382.0" y="309.0" text-anchor="middle">65</text><rect class="n-ok" x="410" y="288" width="44" height="30" rx="6"/><text class="t-b" x="432.0" y="309.0" text-anchor="middle">70</text><rect class="n-ok" x="460" y="288" width="44" height="30" rx="6"/><text class="t-b" x="482.0" y="309.0" text-anchor="middle">80</text><text class="t-s" x="520" y="308">sorted, for free</text></g><g data-s="8"><text class="t-b" x="20" y="358">10,000 keys</text><rect class="n-ok" x="110" y="338" width="280" height="56" rx="10"/><text class="t-l" x="250" y="360" text-anchor="middle">random order</text><text class="t-n" x="250" y="382" text-anchor="middle">height 33 · 16.7 compares</text><rect class="n-warn" x="410" y="338" width="290" height="56" rx="10"/><text class="t-l" x="555" y="360" text-anchor="middle">sorted order</text><text class="t-n" x="555" y="382" text-anchor="middle">height 10,000 · 4942.2 compares</text></g></svg>`, steps: ["Insert 50 into the empty tree: it becomes the root. 30 is smaller than 50, so it goes left; 70 is larger, so it goes right.", "20 and 40 each compare with 50, then 30: 20 goes left of 30 and 40 goes right of 30.", "60 and 80 compare with 50, then 70: 60 goes left, 80 goes right.", "65 compares with 50, 70 and 60, and lands as 60's right child. Every node now has smaller keys on its left and larger keys on its right.", "Search for 65: 50 (go right), 70 (go left), 60 (go right), found. 4 comparisons; at each step half of the remaining tree is never touched.", "Search for 45: 50 (left), 30 (right), 40 (right), and 40's right child is empty, so 45 is not in the tree.", "The second gift of the rule: an in-order traversal (left, node, right) visits the keys sorted: [20, 30, 40, 50, 60, 65, 70, 80].", "Every operation walks one root-to-leaf path, so it costs the tree's height. 10,000 keys in random order gave height 33 and 16.7 comparisons per search; the same keys inserted sorted gave height 10,000 and 4942.2 comparisons: a linked list."], cap: "The real BST after inserting 50 30 70 20 40 60 80 65. Green: the search for 65. Amber: the search for 45, which falls off at 40's empty right child." },
      how: `<h4>Search, insert, floor</h4>
<p><b>Search</b>: start at the root; if the key is smaller go left, if larger go right, stop when found or at <code>None</code>. <b>Insert</b>: the same walk, then attach the new node where the walk fell off. <b>Floor</b> (largest key ≤ x) is a small twist: every time the current key is ≤ x, remember it as the best so far and go right to look for a bigger one; otherwise go left. In the template, <code>floor(64)</code> returns 60.</p>
<h4>Delete: three cases</h4>
<ol><li><b>No children:</b> just remove it.</li>
<li><b>One child:</b> replace the node with its child.</li>
<li><b>Two children:</b> copy in the <b>in-order successor</b>, the smallest key in the right subtree (go right once, then left as far as possible), then delete that successor from the right subtree. The successor has no left child, so its own deletion is case 1 or 2.</li></ol>
<p>Real run: deleting 50 (two children) copies its successor 60 into the root. In-order afterwards: <code>[20, 30, 40, 60, 65, 70, 80]</code>, still sorted.</p>
<h4>The catch: the height depends on insertion order</h4>
<p>Every operation costs O(h), where h is the height. Inserting keys in random order gives a bushy tree; inserting them already sorted gives a chain where every node only has a right child. Real measurements, with 1,000 random searches each:</p>
<div class="tbl"><table><thead><tr><th>Keys</th><th>Insert order</th><th>Height</th><th>Comparisons per search (avg of 1,000)</th><th>Time to insert all</th></tr></thead><tbody><tr><td>1,000</td><td>random</td><td>21</td><td>11.3</td><td>1.0 ms</td></tr><tr><td>1,000</td><td>sorted</td><td>1,000</td><td>513.9</td><td>13.0 ms</td></tr><tr><td>10,000</td><td>random</td><td>33</td><td>16.7</td><td>8.0 ms</td></tr><tr><td>10,000</td><td>sorted</td><td>10,000</td><td>4942.2</td><td>1.3 s</td></tr><tr><td>100,000</td><td>random</td><td>38</td><td>20.6</td><td>109 ms</td></tr></tbody></table></div>
<p>With 10,000 random keys the tree is 33 levels tall and a search makes about 16.7 comparisons. With the same keys inserted in sorted order it is 10,000 levels tall and a search makes about 4,942: it has become a linked list. Building it took 1.3 s instead of 8.0 ms. (We skipped sorted order at 100,000 keys: the cost grows with n², so it would take about 100 times longer.)</p>`,
      deep: `<h4>What interviewers probe</h4>
<p><b>"Validate a BST."</b> The tempting check compares each node only with its two children. It is wrong. In the template's trap tree, 3 is the left child of 6, which is fine locally, but 6 is in the right subtree of 5, so everything under 6 must be greater than 5. The local check said valid; the correct check, which passes down the allowed range (lo, hi) from the ancestors, said invalid. Question 6 covers this in full.</p>
<p><b>Balanced BSTs.</b> To guarantee O(log n) whatever the insertion order, a <b>self-balancing</b> BST rotates nodes after inserts and deletes to keep the height small. Red-black trees and AVL trees are the two classic designs. You will not be asked to code one in an interview; you are expected to know they exist and that they give O(log n) insert, delete, search, floor and ceiling.</p>
<p><b>Where are they in Python and Go?</b> Neither standard library has a balanced BST. Python programmers use a sorted list with <code>bisect</code> (O(log n) search but O(n) insert; the shift is one fast memory move, fine for tens of thousands of items, and question 11 measures where it stops being fine) or the third-party <code>sortedcontainers</code> package. Java has <code>TreeMap</code> and C++ has <code>std::map</code>, both red-black trees.</p>
<p><b>k-th smallest.</b> In-order traversal stopped after k nodes: O(h + k). If you need it often, store each node's subtree size; then you can go left or right by comparing k with the left size, in O(h).</p>
<p><b>Range queries.</b> "All keys between 30 and 65" is an in-order walk that skips a whole left subtree when the node is below 30 and a whole right subtree when it is above 65. This is how database indexes answer <code>BETWEEN</code> (their B-trees are wide BSTs designed for disk pages).</p>`,
      code: [{ t: "BST template: insert, contains, floor, delete, in-order, and the range validator; tested against a sorted list (real output at the end)", lang: "Python", src: String.raw`import bisect
import random


class Node:
    def __init__(self, key, left=None, right=None):
        self.key, self.left, self.right = key, left, right


class BST:
    """Unbalanced binary search tree of distinct keys. Every operation walks one root-to-leaf path: O(height)."""

    def __init__(self):
        self.root = None

    def insert(self, key):
        if self.root is None:
            self.root = Node(key)
            return
        n = self.root
        while True:
            if key == n.key:
                return                                   # already present
            side = "left" if key < n.key else "right"
            child = getattr(n, side)
            if child is None:
                setattr(n, side, Node(key))
                return
            n = child

    def contains(self, key):
        n = self.root
        while n and n.key != key:
            n = n.left if key < n.key else n.right       # discard half the tree each step
        return n is not None

    def floor(self, key):                                # largest key <= key, or None
        best, n = None, self.root
        while n:
            if n.key <= key:
                best, n = n.key, n.right                 # candidate; a bigger one may be to the right
            else:
                n = n.left
        return best

    def delete(self, key):
        def rec(n, key):
            if n is None:
                return None
            if key < n.key:
                n.left = rec(n.left, key)
            elif key > n.key:
                n.right = rec(n.right, key)
            else:
                if n.left is None:
                    return n.right                       # 0 or 1 child: splice the node out
                if n.right is None:
                    return n.left
                s = n.right                              # 2 children: copy the in-order successor
                while s.left:
                    s = s.left
                n.key = s.key
                n.right = rec(n.right, s.key)
            return n
        self.root = rec(self.root, key)

    def inorder(self):                                   # sorted order, iteratively
        out, stack, n = [], [], self.root
        while stack or n:
            while n:
                stack.append(n)
                n = n.left
            n = stack.pop()
            out.append(n.key)
            n = n.right
        return out


def is_bst(n, lo=float("-inf"), hi=float("inf")):       # every key must sit inside the range its ancestors allow
    if n is None:
        return True
    return lo < n.key < hi and is_bst(n.left, lo, n.key) and is_bst(n.right, n.key, hi)


def is_bst_local_only(n):                               # WRONG: only compares each node with its children
    if n is None:
        return True
    if n.left and n.left.key >= n.key or n.right and n.right.key <= n.key:
        return False
    return is_bst_local_only(n.left) and is_bst_local_only(n.right)


t = BST()
for k in [50, 30, 70, 20, 40, 60, 80, 65]:
    t.insert(k)
assert t.inorder() == [20, 30, 40, 50, 60, 65, 70, 80]
assert t.contains(65) and not t.contains(45)
assert t.floor(64) == 60 and t.floor(19) is None and t.floor(100) == 80
t.delete(50)
assert t.inorder() == [20, 30, 40, 60, 65, 70, 80] and t.root.key == 60 and is_bst(t.root)
trap = Node(5, Node(4), Node(6, Node(3), Node(7)))      # 3 sits in 5's right subtree
assert is_bst_local_only(trap) and not is_bst(trap)

rng = random.Random(5)                                  # random operations vs a sorted Python list
for _ in range(300):
    t, ref = BST(), []
    for _ in range(80):
        k, op = rng.randint(0, 40), rng.random()
        if op < 0.5:
            t.insert(k)
            if k not in ref:
                bisect.insort(ref, k)
        elif op < 0.75:
            t.delete(k)
            if k in ref:
                ref.remove(k)
        else:
            i = bisect.bisect_right(ref, k)
            assert t.floor(k) == (ref[i - 1] if i else None)
        assert t.contains(k) == (k in ref)
    assert t.inorder() == ref and is_bst(t.root)
print("fixed tests passed; local-only check fooled by the trap tree, range check is not")
print("300 random runs of 80 insert/delete/floor operations match a sorted list")

# Output when run:
# fixed tests passed; local-only check fooled by the trap tree, range check is not
# 300 random runs of 80 insert/delete/floor operations match a sorted list` }],
      prod: `<p>You almost never write a BST at work, but you rely on its properties daily. A database index is a B-tree: the same "go left or right by comparing keys" idea with hundreds of keys per node, so a billion rows need only a handful of levels. A leaderboard that must answer "who is just above this score?" needs ordered data, which a hash map cannot give.</p>
<ul><li><b>Pitfall:</b> a hand-written, unbalanced BST fed sorted data (timestamps, auto-increment IDs) silently becomes a linked list, as the measurements above show.</li>
<li><b>Choice:</b> need lookups only? Use a hash map. Need order, floor/ceiling or ranges? Use a sorted structure.</li></ul>
<div class="say"><b>Say it in an interview:</b> "A BST keeps smaller keys left and larger keys right, so search, insert and delete each walk one path: O(h). With random inserts h stays small, about 33 for 10,000 keys in my test; with sorted inserts it degrades to n, so in production I'd use a balanced tree or a sorted container. To validate one, I pass the allowed range down from the ancestors rather than comparing only parent and child."</div>
<p><b>Next:</b> sometimes you do not need full order, only the smallest (or largest) item, fast, again and again. A heap does that with a plain array.</p>`,
      quiz: [
        { q: "Why does searching for 65 in the example BST never look at node 20?", o: ["Because 20 is a leaf", "Because at the root, 65 > 50 sends the search right, and every key under 30, including 20, is known to be smaller than 50", "Because search uses BFS", "Because 20 was inserted early"], a: 1, why: "The ordering rule lets each comparison discard a whole subtree, exactly like binary search discards half an array." },
        { q: "Keys 0..9,999 are inserted in increasing order into a plain BST. What happens?", o: ["Height about 14, like a balanced tree", "Every node gets only a right child, so the height is 10,000 and each search is O(n)", "Insert fails after 1,000 keys", "The tree rebalances itself"], a: 1, why: "In our run the sorted tree had height 10,000 and an average of 4942.2 comparisons per search, versus height 33 and 16.7 comparisons for random order." },
        { q: "Each node is larger than its left child and smaller than its right child. Is the tree a BST?", o: ["Yes, always", "Not necessarily: a node deep in the right subtree must also be larger than every ancestor it sits to the right of", "Only if it is balanced", "Only if the values are distinct"], a: 1, why: "The trap tree 5 → (4, 6 → (3, 7)) passes the local check but 3 < 5 sits in 5's right subtree. Pass (lo, hi) bounds down instead." }
      ]
    },
    {
      t: "Heaps and priority queues: top-k, merging, scheduling",
      zero: `<p>The last lesson kept everything in order. Often you only need the extreme item: the highest score so far, the job due next, the closest unvisited node. A <b>heap</b> answers "what is the smallest?" in O(1) and adds or removes an item in O(log n), using nothing but an array.</p>
<p>Concrete problem: scores arrive one at a time, <code>[42, 17, 88, 63, 5, 91, 30, 77]</code>, and you must keep the top 3. The trick is a <b>min-heap of size 3</b>: it holds the three best so far, and its smallest one, <code>heap[0]</code>, is the bar a new score must beat. This is the real array inside Python's <code>heapq</code> after each score:</p>
<div class="tbl"><table><thead><tr><th>Score arrives</th><th>What the code does</th><th>heap array afterwards</th></tr></thead><tbody><tr><td><code>42</code></td><td>push 42</td><td><code>[42]</code></td></tr><tr><td><code>17</code></td><td>push 17</td><td><code>[17, 42]</code></td></tr><tr><td><code>88</code></td><td>push 88</td><td><code>[17, 42, 88]</code></td></tr><tr><td><code>63</code></td><td>63 beats the smallest kept (17): push 63, pop 17</td><td><code>[42, 63, 88]</code></td></tr><tr><td><code>5</code></td><td>5 is not bigger than heap[0] = 42: skip</td><td><code>[42, 63, 88]</code></td></tr><tr><td><code>91</code></td><td>91 beats the smallest kept (42): push 91, pop 42</td><td><code>[63, 91, 88]</code></td></tr><tr><td><code>30</code></td><td>30 is not bigger than heap[0] = 63: skip</td><td><code>[63, 91, 88]</code></td></tr><tr><td><code>77</code></td><td>77 beats the smallest kept (63): push 77, pop 63</td><td><code>[77, 91, 88]</code></td></tr></tbody></table></div>
<p>Two things to notice. Most scores are rejected with one comparison against <code>heap[0]</code>. And the array is <b>not sorted</b> (<code>[63, 91, 88]</code>): a heap only guarantees that the smallest item is at index 0. Sorting the final three gives the answer, <code>[91, 88, 77]</code>.</p>
<p>A <b>priority queue</b> is the general idea, "always give me the most urgent item next"; a heap is the usual way to build one.</p>
<div class="callout key"><b>The idea in one line:</b> when a problem keeps asking for the smallest or largest of a changing set, use a heap; for "top k largest", keep a min-heap of size k.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 490" role="img" aria-label="Top 3 scores with a min-heap of size 3, then the heapq array and the tree it represents before and after one pop"><g data-s="1"><text class="t-b" x="20" y="44">scores</text><rect class="n" x="100" y="24" width="40" height="30" rx="6"/><text class="t-b" x="120.0" y="45.0" text-anchor="middle">42</text><rect class="n" x="146" y="24" width="40" height="30" rx="6"/><text class="t-b" x="166.0" y="45.0" text-anchor="middle">17</text><rect class="n" x="192" y="24" width="40" height="30" rx="6"/><text class="t-b" x="212.0" y="45.0" text-anchor="middle">88</text><rect class="n" x="238" y="24" width="40" height="30" rx="6"/><text class="t-b" x="258.0" y="45.0" text-anchor="middle">63</text><rect class="n" x="284" y="24" width="40" height="30" rx="6"/><text class="t-b" x="304.0" y="45.0" text-anchor="middle">5</text><rect class="n" x="330" y="24" width="40" height="30" rx="6"/><text class="t-b" x="350.0" y="45.0" text-anchor="middle">91</text><rect class="n" x="376" y="24" width="40" height="30" rx="6"/><text class="t-b" x="396.0" y="45.0" text-anchor="middle">30</text><rect class="n" x="422" y="24" width="40" height="30" rx="6"/><text class="t-b" x="442.0" y="45.0" text-anchor="middle">77</text><text class="t-l" x="480" y="44">keep the top 3</text></g><g data-s="2"><text class="t-b" x="20" y="93">42, 17, 88</text><rect class="n-ok" x="120" y="74" width="36" height="26" rx="6"/><text class="t-b" x="138.0" y="93.0" text-anchor="middle">17</text><rect class="n" x="160" y="74" width="36" height="26" rx="6"/><text class="t-b" x="178.0" y="93.0" text-anchor="middle">42</text><rect class="n" x="200" y="74" width="36" height="26" rx="6"/><text class="t-b" x="218.0" y="93.0" text-anchor="middle">88</text><text class="t" x="250" y="92">push each</text><text class="t-s" x="120" y="68">heap[0] = the bar to beat</text></g><g data-s="3"><text class="t-b" x="20" y="129">63, then 5</text><rect class="n-ok" x="120" y="110" width="36" height="26" rx="6"/><text class="t-b" x="138.0" y="129.0" text-anchor="middle">42</text><rect class="n" x="160" y="110" width="36" height="26" rx="6"/><text class="t-b" x="178.0" y="129.0" text-anchor="middle">63</text><rect class="n" x="200" y="110" width="36" height="26" rx="6"/><text class="t-b" x="218.0" y="129.0" text-anchor="middle">88</text><text class="t" x="250" y="128">63 beats 17: push 63, pop 17 · 5 ≤ 42: skip</text></g><g data-s="4"><text class="t-b" x="20" y="165">91, then 30</text><rect class="n-ok" x="120" y="146" width="36" height="26" rx="6"/><text class="t-b" x="138.0" y="165.0" text-anchor="middle">63</text><rect class="n" x="160" y="146" width="36" height="26" rx="6"/><text class="t-b" x="178.0" y="165.0" text-anchor="middle">91</text><rect class="n" x="200" y="146" width="36" height="26" rx="6"/><text class="t-b" x="218.0" y="165.0" text-anchor="middle">88</text><text class="t" x="250" y="164">91 beats 42: push 91, pop 42 · 30 ≤ 63: skip</text></g><g data-s="5"><text class="t-b" x="20" y="201">77</text><rect class="n-ok" x="120" y="182" width="36" height="26" rx="6"/><text class="t-b" x="138.0" y="201.0" text-anchor="middle">77</text><rect class="n" x="160" y="182" width="36" height="26" rx="6"/><text class="t-b" x="178.0" y="201.0" text-anchor="middle">91</text><rect class="n" x="200" y="182" width="36" height="26" rx="6"/><text class="t-b" x="218.0" y="201.0" text-anchor="middle">88</text><text class="t" x="250" y="200">77 beats 63: push 77, pop 63</text><text class="t-n" x="250" y="218">top 3 sorted: [91, 88, 77]</text></g><g data-s="6"><text class="t-b" x="20" y="250">all 8 pushed into one heap</text><path class="ln" d="M166.6 282.7 L113.4 309.3"/><path class="ln" d="M193.4 282.7 L246.6 309.3"/><path class="ln" d="M89.4 326.6 L70.6 345.4"/><path class="ln" d="M110.6 326.6 L129.4 345.4"/><path class="ln" d="M249.4 326.6 L230.6 345.4"/><path class="ln" d="M270.6 326.6 L289.4 345.4"/><path class="ln" d="M53.3 369.4 L46.7 382.6"/><circle class="n-ok" cx="180" cy="276" r="15"/><text class="t-b" x="180" y="281" text-anchor="middle">5</text><circle class="n" cx="100" cy="316" r="15"/><text class="t-b" x="100" y="321" text-anchor="middle">17</text><circle class="n" cx="260" cy="316" r="15"/><text class="t-b" x="260" y="321" text-anchor="middle">30</text><circle class="n" cx="60" cy="356" r="15"/><text class="t-b" x="60" y="361" text-anchor="middle">63</text><circle class="n" cx="140" cy="356" r="15"/><text class="t-b" x="140" y="361" text-anchor="middle">42</text><circle class="n" cx="220" cy="356" r="15"/><text class="t-b" x="220" y="361" text-anchor="middle">91</text><circle class="n" cx="300" cy="356" r="15"/><text class="t-b" x="300" y="361" text-anchor="middle">88</text><circle class="n" cx="40" cy="396" r="15"/><text class="t-b" x="40" y="401" text-anchor="middle">77</text><rect class="n-ok" x="20" y="416" width="36" height="26" rx="6"/><text class="t-b" x="38.0" y="435.0" text-anchor="middle">5</text><text class="t-s" x="38" y="456" text-anchor="middle">[0]</text><rect class="n" x="60" y="416" width="36" height="26" rx="6"/><text class="t-b" x="78.0" y="435.0" text-anchor="middle">17</text><text class="t-s" x="78" y="456" text-anchor="middle">[1]</text><rect class="n" x="100" y="416" width="36" height="26" rx="6"/><text class="t-b" x="118.0" y="435.0" text-anchor="middle">30</text><text class="t-s" x="118" y="456" text-anchor="middle">[2]</text><rect class="n" x="140" y="416" width="36" height="26" rx="6"/><text class="t-b" x="158.0" y="435.0" text-anchor="middle">63</text><text class="t-s" x="158" y="456" text-anchor="middle">[3]</text><rect class="n" x="180" y="416" width="36" height="26" rx="6"/><text class="t-b" x="198.0" y="435.0" text-anchor="middle">42</text><text class="t-s" x="198" y="456" text-anchor="middle">[4]</text><rect class="n" x="220" y="416" width="36" height="26" rx="6"/><text class="t-b" x="238.0" y="435.0" text-anchor="middle">91</text><text class="t-s" x="238" y="456" text-anchor="middle">[5]</text><rect class="n" x="260" y="416" width="36" height="26" rx="6"/><text class="t-b" x="278.0" y="435.0" text-anchor="middle">88</text><text class="t-s" x="278" y="456" text-anchor="middle">[6]</text><rect class="n" x="300" y="416" width="36" height="26" rx="6"/><text class="t-b" x="318.0" y="435.0" text-anchor="middle">77</text><text class="t-s" x="318" y="456" text-anchor="middle">[7]</text><text class="t-s" x="20" y="478">children of [i] are [2i+1], [2i+2]</text></g><g data-s="7"><path class="grid" d="M360 246 L360 462"/><text class="t-b" x="380" y="250">after heappop() returned 5</text><path class="ln" d="M526.6 282.7 L473.4 309.3"/><path class="ln" d="M553.4 282.7 L606.6 309.3"/><path class="ln" d="M449.4 326.6 L430.6 345.4"/><path class="ln" d="M470.6 326.6 L489.4 345.4"/><path class="ln" d="M609.4 326.6 L590.6 345.4"/><path class="ln" d="M630.6 326.6 L649.4 345.4"/><circle class="n-ok" cx="540" cy="276" r="15"/><text class="t-b" x="540" y="281" text-anchor="middle">17</text><circle class="n-ok" cx="460" cy="316" r="15"/><text class="t-b" x="460" y="321" text-anchor="middle">42</text><circle class="n" cx="620" cy="316" r="15"/><text class="t-b" x="620" y="321" text-anchor="middle">30</text><circle class="n" cx="420" cy="356" r="15"/><text class="t-b" x="420" y="361" text-anchor="middle">63</text><circle class="n-ok" cx="500" cy="356" r="15"/><text class="t-b" x="500" y="361" text-anchor="middle">77</text><circle class="n" cx="580" cy="356" r="15"/><text class="t-b" x="580" y="361" text-anchor="middle">91</text><circle class="n" cx="660" cy="356" r="15"/><text class="t-b" x="660" y="361" text-anchor="middle">88</text><rect class="n-ok" x="380" y="416" width="36" height="26" rx="6"/><text class="t-b" x="398.0" y="435.0" text-anchor="middle">17</text><text class="t-s" x="398" y="456" text-anchor="middle">[0]</text><rect class="n-ok" x="420" y="416" width="36" height="26" rx="6"/><text class="t-b" x="438.0" y="435.0" text-anchor="middle">42</text><text class="t-s" x="438" y="456" text-anchor="middle">[1]</text><rect class="n" x="460" y="416" width="36" height="26" rx="6"/><text class="t-b" x="478.0" y="435.0" text-anchor="middle">30</text><text class="t-s" x="478" y="456" text-anchor="middle">[2]</text><rect class="n" x="500" y="416" width="36" height="26" rx="6"/><text class="t-b" x="518.0" y="435.0" text-anchor="middle">63</text><text class="t-s" x="518" y="456" text-anchor="middle">[3]</text><rect class="n-ok" x="540" y="416" width="36" height="26" rx="6"/><text class="t-b" x="558.0" y="435.0" text-anchor="middle">77</text><text class="t-s" x="558" y="456" text-anchor="middle">[4]</text><rect class="n" x="580" y="416" width="36" height="26" rx="6"/><text class="t-b" x="598.0" y="435.0" text-anchor="middle">91</text><text class="t-s" x="598" y="456" text-anchor="middle">[5]</text><rect class="n" x="620" y="416" width="36" height="26" rx="6"/><text class="t-b" x="638.0" y="435.0" text-anchor="middle">88</text><text class="t-s" x="638" y="456" text-anchor="middle">[6]</text><text class="t-s" x="380" y="478">77 moved to the root and sank two levels</text></g></svg>`, steps: ["Scores arrive one at a time and we must keep the 3 best. The trick: a min-heap of size 3, whose smallest item heap[0] is the bar a new score must beat.", "The first three scores are simply pushed. Python's heapq array is [17, 42, 88]; heap[0] = 17 (green) is the smallest kept.", "63 beats 17, so push 63 and pop 17: [42, 63, 88]. Then 5 is not bigger than heap[0] = 42, so it is skipped with one comparison.", "91 beats 42: push 91, pop 42, giving [63, 91, 88]. The array is not sorted; only index 0 is guaranteed smallest. 30 is not bigger than 63: skip.", "77 beats 63: push 77, pop 63, giving [77, 91, 88]. Sorting these three gives the answer [91, 88, 77].", "How the array is a tree: after pushing all 8 scores into one heap the array is [5, 17, 30, 63, 42, 91, 88, 77]. The children of index i are at 2i+1 and 2i+2, and every parent is ≤ its children, so the minimum 5 sits at index 0.", "heappop() returns 5, moves the last item 77 to the root, and swaps it down with its smaller child twice. The green slots [0], [1] and [4] were rewritten: [17, 42, 30, 63, 77, 91, 88]."], cap: "The real top-3 run with a min-heap of size 3, then the heapq array after eight pushes, the tree it represents, and the same array after one heappop()." },
      how: `<h4>The array is a tree</h4>
<p>A heap stores a <b>complete binary tree</b> (every level full except possibly the last, which fills from the left) in a list with no pointers: the children of index i are at <b>2i + 1</b> and <b>2i + 2</b>, and the parent of i is at <b>(i − 1) // 2</b>. The one rule, the <b>heap property</b>, is that every parent is ≤ its children. So the root, index 0, is the minimum. Nothing is said about left versus right, which is why the array is not sorted.</p>
<h4>Push: add at the end, swap upwards</h4>
<p>Append the new item, then while it is smaller than its parent, swap them ("sift up"). Pushing all eight scores into one heap, real arrays:</p>
<div class="tbl"><table><thead><tr><th>Operation</th><th>heap array afterwards</th></tr></thead><tbody><tr><td><code>push 42</code></td><td><code>[42]</code></td></tr><tr><td><code>push 17</code></td><td><code>[17, 42]</code></td></tr><tr><td><code>push 88</code></td><td><code>[17, 42, 88]</code></td></tr><tr><td><code>push 63</code></td><td><code>[17, 42, 88, 63]</code></td></tr><tr><td><code>push 5</code></td><td><code>[5, 17, 88, 63, 42]</code></td></tr><tr><td><code>push 91</code></td><td><code>[5, 17, 88, 63, 42, 91]</code></td></tr><tr><td><code>push 30</code></td><td><code>[5, 17, 30, 63, 42, 91, 88]</code></td></tr><tr><td><code>push 77</code></td><td><code>[5, 17, 30, 63, 42, 91, 88, 77]</code></td></tr><tr><td><code>pop → 5</code></td><td><code>[17, 42, 30, 63, 77, 91, 88]</code></td></tr><tr><td><code>pop → 17</code></td><td><code>[30, 42, 88, 63, 77, 91]</code></td></tr></tbody></table></div>
<p>Pushing 5 shows the sift. Before it, the array was <code>[17, 42, 88, 63]</code>. 5 is appended at index 4, whose parent is index 1 (42): 5 is smaller, so they swap. Now at index 1, its parent is index 0 (17): smaller again, swap. 5 is the new root. Each swap climbs one level, so a push costs at most the height of the tree, O(log n).</p>
<h4>Pop: move the last item to the root, swap downwards</h4>
<p>The minimum is at index 0. Take it, move the last item into its place, then repeatedly swap it with its <i>smaller</i> child while it is bigger ("sift down"). The figure shows 77 moving from the end to the root and sinking two levels after popping 5. Also O(log n).</p>
<h4>The Python toolkit</h4>
<ul><li><code>heapq.heappush(h, x)</code>, <code>heapq.heappop(h)</code>, and <code>h[0]</code> to peek.</li>
<li><code>heapq.heapify(list)</code> turns a whole list into a heap in O(n), faster than n pushes.</li>
<li><code>heapq.heapreplace(h, x)</code> pops then pushes in one sift: the top-k step.</li>
<li>Only min-heaps exist. For a max-heap, push <code>-x</code>.</li>
<li>For records, push tuples <code>(priority, counter, item)</code>. The counter breaks ties, so Python never has to compare two items (which fails for dicts and objects) and equal priorities come out first-in, first-out.</li></ul>
<h4>Is it worth it? Real timings</h4>
<p>n random pushes, then n pops in order. The brute force keeps a plain list and finds the minimum with <code>min()</code> and <code>remove()</code> each time, O(n) per pop:</p>
<div class="tbl"><table><thead><tr><th>n pushes then n pops</th><th>list + min() + remove()</th><th>heapq</th><th>heap is faster by</th></tr></thead><tbody><tr><td>1,000</td><td>4.9 ms</td><td>0.14 ms</td><td>36×</td></tr><tr><td>10,000</td><td>455 ms</td><td>1.9 ms</td><td>246×</td></tr><tr><td>100,000</td><td>46.5 s</td><td>27.7 ms</td><td>1678×</td></tr></tbody></table></div>
<p>At 100,000 items the list took 46.5 s and the heap 27.7 ms. Going from 10,000 to 100,000 items made the list 102× slower, as expected for O(n²) work, and the heap 15× slower, as expected for O(n log n).</p>`,
      deep: `<h4>The three heap patterns interviewers use</h4>
<p><b>1. Top k.</b> Keep a min-heap of size k (for the k largest): O(n log k) time, O(k) memory, and it works on a stream you can only read once. Question 10 compares it with sorting and with quickselect, on real timings.</p>
<p><b>2. k-way merge.</b> To merge k sorted lists, put the first item of each into a heap; pop the smallest, then push the next item from the same list. The heap never holds more than k items, so N items cost O(N log k). Question 3 is this pattern, and it is how databases merge sorted runs from disk.</p>
<p><b>3. Two heaps.</b> To track a running median, keep the smaller half in a max-heap and the larger half in a min-heap, with sizes balanced. The median is at one or both tops. Question 11.</p>
<h4>Details that get probed</h4>
<p><b>Why is heapify O(n)?</b> It sifts down from the last parent backwards. Half the nodes are leaves and need no work; a quarter sift at most one level; an eighth at most two. The sum n/4·1 + n/8·2 + … is below n.</p>
<p><b>Updating a priority.</b> <code>heapq</code> cannot find an item in the middle of the heap. The standard workaround is <b>lazy deletion</b>: push a new entry with the new priority and, when an outdated entry is popped later, skip it. Dijkstra's algorithm (lesson 10) does exactly this. Go's <code>container/heap</code> has <code>heap.Fix</code> if you track each item's index.</p>
<p><b>Go.</b> <code>container/heap</code> asks you to implement five methods (<code>Len</code>, <code>Less</code>, <code>Swap</code>, <code>Push</code>, <code>Pop</code>) on your slice type, then you call the package functions <code>heap.Push(h, x)</code> and <code>heap.Pop(h)</code>. Calling your own <code>h.Push</code> directly appends without sifting and silently breaks the heap. The Go version of top-k below was checked against sort-and-slice on 2,000 random inputs.</p>`,
      code: [
        { t: "Heap templates: hand-written MinHeap checked element by element against heapq, top-k, tie-breaking priority queue (real output at the end)", lang: "Python", src: String.raw`import heapq
import itertools
import random


class MinHeap:
    """The array behind heapq: children of index i live at 2i+1 and 2i+2; a[0] is the minimum."""

    def __init__(self):
        self.a = []

    def push(self, x):                       # append at the end, then swap upwards while smaller than the parent
        a = self.a
        a.append(x)
        i = len(a) - 1
        while i > 0 and a[i] < a[(i - 1) // 2]:
            a[i], a[(i - 1) // 2] = a[(i - 1) // 2], a[i]
            i = (i - 1) // 2

    def pop(self):                           # move the last item to the root, then swap downwards with the smaller child
        a = self.a
        top, last = a[0], a.pop()
        if a:
            a[0], i = last, 0
            while True:
                small = i
                for c in (2 * i + 1, 2 * i + 2):
                    if c < len(a) and a[c] < a[small]:
                        small = c
                if small == i:
                    break
                a[i], a[small] = a[small], a[i]
                i = small
        return top


def top_k(nums, k):                          # k largest: keep a min-heap of size k, O(n log k)
    h = []
    for x in nums:
        if len(h) < k:
            heapq.heappush(h, x)
        elif x > h[0]:
            heapq.heapreplace(h, x)          # pop the smallest kept, push x, one sift
    return sorted(h, reverse=True)


class TaskQueue:
    """Priority queue of (priority, task). The counter breaks ties so tasks are never compared."""

    def __init__(self):
        self.h, self.count = [], itertools.count()

    def push(self, priority, task):
        heapq.heappush(self.h, (priority, next(self.count), task))

    def pop(self):
        return heapq.heappop(self.h)[2]


assert top_k([42, 17, 88, 63, 5, 91, 30, 77], 3) == [91, 88, 77]
assert top_k([], 3) == [] and top_k([4, 4, 4], 2) == [4, 4]
q = TaskQueue()
q.push(2, {"job": "email"}); q.push(1, {"job": "refund"}); q.push(1, {"job": "alert"})
assert [q.pop()["job"] for _ in range(3)] == ["refund", "alert", "email"]   # equal priority: first in, first out
max_heap = []
for x in [3, 9, 4]:
    heapq.heappush(max_heap, -x)             # Python has only a min-heap: negate for a max-heap
assert -max_heap[0] == 9

rng = random.Random(7)
for _ in range(2000):
    nums = [rng.randint(-50, 50) for _ in range(rng.randint(0, 40))]
    k = rng.randint(1, 10)
    assert top_k(nums, k) == sorted(nums, reverse=True)[:k]          # brute force: sort everything
    mine, ref = MinHeap(), []
    for x in nums:
        mine.push(x)
        heapq.heappush(ref, x)
        assert mine.a == ref                                         # same array as heapq, element for element
    assert [mine.pop() for _ in nums] == sorted(nums)
print("fixed tests passed; 2000 random cases: top_k matches sorting, MinHeap's array matches heapq's exactly")

# Output when run:
# fixed tests passed; 2000 random cases: top_k matches sorting, MinHeap's array matches heapq's exactly` },
        { t: "Top-k with Go's container/heap, checked against sorting (real output at the end)", lang: "Go", src: String.raw`package main

import (
	"container/heap"
	"fmt"
	"math/rand"
	"slices"
)

// IntMinHeap implements heap.Interface. container/heap calls these five methods;
// you call heap.Push and heap.Pop, never h.Push directly (that would skip the sift).
type IntMinHeap []int

func (h IntMinHeap) Len() int           { return len(h) }
func (h IntMinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntMinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntMinHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *IntMinHeap) Pop() any {
	old := *h
	x := old[len(old)-1]
	*h = old[:len(old)-1]
	return x
}

// topK returns the k largest values, largest first, in O(n log k).
func topK(nums []int, k int) []int {
	h := &IntMinHeap{}
	for _, x := range nums {
		if h.Len() < k {
			heap.Push(h, x)
		} else if x > (*h)[0] {
			(*h)[0] = x
			heap.Fix(h, 0) // replace the root and sift it down
		}
	}
	out := make([]int, h.Len())
	for i := len(out) - 1; i >= 0; i-- {
		out[i] = heap.Pop(h).(int)
	}
	return out
}

func main() {
	fmt.Println(topK([]int{42, 17, 88, 63, 5, 91, 30, 77}, 3))
	rng := rand.New(rand.NewSource(8))
	for t := 0; t < 2000; t++ {
		nums := make([]int, rng.Intn(40))
		for i := range nums {
			nums[i] = rng.Intn(101) - 50
		}
		k := 1 + rng.Intn(10)
		want := slices.Clone(nums)
		slices.Sort(want)
		slices.Reverse(want)
		if len(want) > k {
			want = want[:k]
		}
		if got := topK(nums, k); !slices.Equal(got, want) {
			panic(fmt.Sprint(nums, k, got, want))
		}
	}
	fmt.Println("2000 random cases match sort-and-slice")
}

// Output when run:
// [91 88 77]
// 2000 random cases match sort-and-slice` }
      ],
      prod: `<p>Heaps sit inside many systems you already use: job schedulers and timers (run whatever is due soonest; Go's runtime keeps its timers in a heap), and search or recommendation services that keep the top-k scored results without sorting millions of candidates. In retrieval for AI apps, "take the 50 best-scoring chunks out of 200,000" is a top-k problem (see AI Module 4, lesson 7: vector search).</p>
<ul><li><b>Pitfall:</b> pushing tuples whose second element is a dict or object. When two priorities tie, Python compares the next element and raises <code>TypeError</code>. Always put a counter in between.</li>
<li><b>Pitfall:</b> assuming the heap array is sorted and reading <code>h[1]</code> as "second smallest". It is only guaranteed that <code>h[0]</code> is the smallest.</li></ul>
<div class="say"><b>Say it in an interview:</b> "A heap is a complete binary tree stored in an array, children at 2i+1 and 2i+2, with every parent ≤ its children. Peek is O(1), push and pop are O(log n), heapify is O(n). For the top k of a stream I keep a min-heap of size k, so it's O(n log k) time and O(k) memory. In Python I use heapq with (priority, counter, item) tuples."</div>
<p><b>Next:</b> a heap gives you the extreme item. A cache needs something else: the item used <i>least recently</i>, and lookups by key, both in O(1). That takes a hash map and a linked list working together.</p>`,
      quiz: [
        { q: "The heap array is [63, 91, 88]. What can you say for certain?", o: ["The array is sorted", "63 is the smallest; nothing is guaranteed about the order of 91 and 88", "88 is the largest", "91 is the second smallest"], a: 1, why: "The heap property only orders parents relative to their children. The smallest is always at index 0; siblings can be in either order." },
        { q: "To keep the 10 LARGEST scores from a stream of a million, which heap do you use?", o: ["A max-heap holding every score", "A min-heap of size 10: its top is the smallest of the best 10, the bar a new score must beat", "A max-heap of size 10", "Two heaps"], a: 1, why: "A min-heap of size k lets you reject most scores with one comparison against h[0] and costs O(n log k), with O(k) memory." },
        { q: "heapq.heappush(h, (2, {'job': 'email'})) works, but a second push with priority 2 raises TypeError. Why?", o: ["heapq does not allow duplicate priorities", "On a tie Python compares the second elements, and dicts cannot be compared with <", "Tuples are immutable", "The heap is full"], a: 1, why: "Tuples compare element by element. Insert a counter: (priority, next(counter), item). It also makes equal priorities first-in, first-out." }
      ]
    },
    {
      t: "Hash map + linked list designs: the LRU cache",
      zero: `<p>A heap finds the smallest item quickly, but it cannot find an item by key. A hash map (Python <code>dict</code>, Go <code>map</code>) finds by key in O(1), but has no idea which entry was used longest ago. A <b>cache</b> needs both: look up by key, and when it is full, throw out the <b>least recently used</b> entry (LRU). The standard design glues a hash map to a doubly linked list.</p>
<p>A cache with capacity 3, running eight operations. The list column is the real order kept by the code, most recently used first:</p>
<div class="tbl"><table><thead><tr><th>Operation</th><th>Result</th><th>List, most → least recent</th><th>Evicted</th></tr></thead><tbody><tr><td><code>put(A, 1)</code></td><td>stored</td><td><code>A</code></td><td></td></tr><tr><td><code>put(B, 2)</code></td><td>stored</td><td><code>B ⇄ A</code></td><td></td></tr><tr><td><code>put(C, 3)</code></td><td>stored</td><td><code>C ⇄ B ⇄ A</code></td><td></td></tr><tr><td><code>get(A)</code></td><td>hit → 1</td><td><code>A ⇄ C ⇄ B</code></td><td></td></tr><tr><td><code>put(D, 4)</code></td><td>stored</td><td><code>D ⇄ A ⇄ C</code></td><td><b>B</b></td></tr><tr><td><code>get(B)</code></td><td>miss</td><td><code>D ⇄ A ⇄ C</code></td><td></td></tr><tr><td><code>get(C)</code></td><td>hit → 3</td><td><code>C ⇄ D ⇄ A</code></td><td></td></tr><tr><td><code>put(E, 5)</code></td><td>stored</td><td><code>E ⇄ C ⇄ D</code></td><td><b>A</b></td></tr></tbody></table></div>
<p>Follow B. It was added second, then A was read, so B dropped to the back. When D arrived the cache was full, and B, at the back, was evicted. Reading B afterwards is a miss. Every read or write moves the key to the front; eviction always takes the back.</p>
<div class="callout key"><b>The idea in one line:</b> a hash map gives O(1) "where is this key?", a doubly linked list gives O(1) "move this node to the front" and "remove the last node"; each map entry points straight at its list node.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="LRU cache of capacity 3 running eight operations, then the hash map and doubly linked list after put(D, 4)"><g data-s="1"><text class="t-s" x="20" y="22">operation</text><text class="t-s" x="150" y="22">result</text><text class="t-s" x="250" y="22">list: most → least recent</text><text class="t-s" x="560" y="22">evicted</text><text class="t-n" x="640" y="22">capacity 3</text><text class="t-m" x="20" y="51">put(A, 1)</text><text class="t" x="150" y="51">stored</text><rect class="n-ai" x="250" y="34" width="52" height="24" rx="6"/><text class="t-b" x="276" y="51" text-anchor="middle">A</text><text class="t-m" x="20" y="83">put(B, 2)</text><text class="t" x="150" y="83">stored</text><rect class="n-ai" x="250" y="66" width="52" height="24" rx="6"/><text class="t-b" x="276" y="83" text-anchor="middle">B</text><rect class="n" x="330" y="66" width="52" height="24" rx="6"/><text class="t-b" x="356" y="83" text-anchor="middle">A</text><text class="t-s" x="316" y="83" text-anchor="middle">⇄</text><text class="t-m" x="20" y="115">put(C, 3)</text><text class="t" x="150" y="115">stored</text><rect class="n-ai" x="250" y="98" width="52" height="24" rx="6"/><text class="t-b" x="276" y="115" text-anchor="middle">C</text><rect class="n" x="330" y="98" width="52" height="24" rx="6"/><text class="t-b" x="356" y="115" text-anchor="middle">B</text><text class="t-s" x="316" y="115" text-anchor="middle">⇄</text><rect class="n" x="410" y="98" width="52" height="24" rx="6"/><text class="t-b" x="436" y="115" text-anchor="middle">A</text><text class="t-s" x="396" y="115" text-anchor="middle">⇄</text></g><g data-s="2"><text class="t-m" x="20" y="147">get(A)</text><text class="t-n" x="150" y="147">hit → 1</text><rect class="n-ai" x="250" y="130" width="52" height="24" rx="6"/><text class="t-b" x="276" y="147" text-anchor="middle">A</text><rect class="n" x="330" y="130" width="52" height="24" rx="6"/><text class="t-b" x="356" y="147" text-anchor="middle">C</text><text class="t-s" x="316" y="147" text-anchor="middle">⇄</text><rect class="n" x="410" y="130" width="52" height="24" rx="6"/><text class="t-b" x="436" y="147" text-anchor="middle">B</text><text class="t-s" x="396" y="147" text-anchor="middle">⇄</text></g><g data-s="3"><text class="t-m" x="20" y="179">put(D, 4)</text><text class="t" x="150" y="179">stored</text><rect class="n-ai" x="250" y="162" width="52" height="24" rx="6"/><text class="t-b" x="276" y="179" text-anchor="middle">D</text><rect class="n" x="330" y="162" width="52" height="24" rx="6"/><text class="t-b" x="356" y="179" text-anchor="middle">A</text><text class="t-s" x="316" y="179" text-anchor="middle">⇄</text><rect class="n" x="410" y="162" width="52" height="24" rx="6"/><text class="t-b" x="436" y="179" text-anchor="middle">C</text><text class="t-s" x="396" y="179" text-anchor="middle">⇄</text><rect class="n-warn" x="560" y="162" width="52" height="24" rx="6"/><text class="t-b" x="586" y="179" text-anchor="middle">B</text></g><g data-s="4"><text class="t-m" x="20" y="211">get(B)</text><text class="t-b" x="150" y="211">miss</text><rect class="n" x="250" y="194" width="52" height="24" rx="6"/><text class="t-b" x="276" y="211" text-anchor="middle">D</text><rect class="n" x="330" y="194" width="52" height="24" rx="6"/><text class="t-b" x="356" y="211" text-anchor="middle">A</text><text class="t-s" x="316" y="211" text-anchor="middle">⇄</text><rect class="n" x="410" y="194" width="52" height="24" rx="6"/><text class="t-b" x="436" y="211" text-anchor="middle">C</text><text class="t-s" x="396" y="211" text-anchor="middle">⇄</text></g><g data-s="5"><text class="t-m" x="20" y="243">get(C)</text><text class="t-n" x="150" y="243">hit → 3</text><rect class="n-ai" x="250" y="226" width="52" height="24" rx="6"/><text class="t-b" x="276" y="243" text-anchor="middle">C</text><rect class="n" x="330" y="226" width="52" height="24" rx="6"/><text class="t-b" x="356" y="243" text-anchor="middle">D</text><text class="t-s" x="316" y="243" text-anchor="middle">⇄</text><rect class="n" x="410" y="226" width="52" height="24" rx="6"/><text class="t-b" x="436" y="243" text-anchor="middle">A</text><text class="t-s" x="396" y="243" text-anchor="middle">⇄</text></g><g data-s="6"><text class="t-m" x="20" y="275">put(E, 5)</text><text class="t" x="150" y="275">stored</text><rect class="n-ai" x="250" y="258" width="52" height="24" rx="6"/><text class="t-b" x="276" y="275" text-anchor="middle">E</text><rect class="n" x="330" y="258" width="52" height="24" rx="6"/><text class="t-b" x="356" y="275" text-anchor="middle">C</text><text class="t-s" x="316" y="275" text-anchor="middle">⇄</text><rect class="n" x="410" y="258" width="52" height="24" rx="6"/><text class="t-b" x="436" y="275" text-anchor="middle">D</text><text class="t-s" x="396" y="275" text-anchor="middle">⇄</text><rect class="n-warn" x="560" y="258" width="52" height="24" rx="6"/><text class="t-b" x="586" y="275" text-anchor="middle">A</text></g><g data-s="7"><text class="t-b" x="20" y="316">inside the cache after put(D, 4), most recent first</text><rect class="n-off" x="20" y="330" width="80" height="36" rx="8"/><text class="t-b" x="60.0" y="353" text-anchor="middle">head</text><text class="t-s" x="60.0" y="382" text-anchor="middle">sentinel</text><path class="ar" d="M102 342 L146 342"/><path class="ar" d="M148 356 L104 356"/><rect class="n-ai" x="150" y="330" width="80" height="36" rx="8"/><text class="t-b" x="190.0" y="353" text-anchor="middle">D : 4</text><path class="ar" d="M232 342 L256 342"/><path class="ar" d="M258 356 L234 356"/><rect class="n" x="260" y="330" width="80" height="36" rx="8"/><text class="t-b" x="300.0" y="353" text-anchor="middle">A : 1</text><path class="ar" d="M342 342 L366 342"/><path class="ar" d="M368 356 L344 356"/><rect class="n" x="370" y="330" width="80" height="36" rx="8"/><text class="t-b" x="410.0" y="353" text-anchor="middle">C : 3</text><path class="ar" d="M452 342 L476 342"/><path class="ar" d="M478 356 L454 356"/><rect class="n-off" x="480" y="330" width="80" height="36" rx="8"/><text class="t-b" x="520.0" y="353" text-anchor="middle">tail</text><text class="t-s" x="520.0" y="382" text-anchor="middle">sentinel</text><text class="t-s" x="20" y="414">map: key → node</text><rect class="n" x="172" y="428" width="36" height="26" rx="6"/><text class="t-b" x="190" y="446" text-anchor="middle">D</text><path class="ar-d" d="M190 426 L190 372"/><rect class="n" x="282" y="428" width="36" height="26" rx="6"/><text class="t-b" x="300" y="446" text-anchor="middle">A</text><path class="ar-d" d="M300 426 L300 372"/><rect class="n" x="392" y="428" width="36" height="26" rx="6"/><text class="t-b" x="410" y="446" text-anchor="middle">C</text><path class="ar-d" d="M410 426 L410 372"/><rect class="n-warn" x="590" y="330" width="110" height="36" rx="8"/><text class="t-b" x="645" y="353" text-anchor="middle">B : 2 evicted</text><text class="t-s" x="645" y="382" text-anchor="middle">was tail.prev</text><text class="t-s" x="480" y="446">next → on top, ← prev underneath</text></g></svg>`, steps: ["A cache with capacity 3. put(A, 1), put(B, 2), put(C, 3) each store a key and put it at the front of the recency list: C ⇄ B ⇄ A, most recent first.", "get(A) is a hit and returns 1. Reading A makes it the most recent, so it moves to the front: A ⇄ C ⇄ B. B is now at the back.", "put(D, 4) finds the cache full, so it evicts the back of the list, B (red), and puts D at the front: D ⇄ A ⇄ C.", "get(B) is now a miss: B was evicted. The list does not change.", "get(C) is a hit and returns 3; C moves to the front: C ⇄ D ⇄ A.", "put(E, 5) evicts the least recent key, A, and puts E in front: E ⇄ C ⇄ D. Every read or write moves the key to the front; eviction always takes the back.", "Inside, after put(D, 4): a doubly linked list between two sentinel nodes keeps the order, and the map points each key straight at its node. Moving a node or removing tail.prev (B : 2) is O(1)."], cap: "The real run of an LRU cache with capacity 3, then the state after put(D, 4): the map points each key at its node; the list runs from most to least recent between two sentinel nodes; B has just been evicted from the back." },
      how: `<h4>Why each half is needed</h4>
<p>With only a dict, finding the least recently used key means scanning everything. With only a list, finding key A means walking the list. Together: the dict maps each key to its <b>node</b> in the list, so you jump straight to it; the list keeps the recency order.</p>
<p>The list must be <b>doubly linked</b>: each node has <code>prev</code> and <code>next</code>. To unlink a node from the middle you must update its predecessor, and only a <code>prev</code> pointer gets you there in O(1).</p>
<h4>The operations</h4>
<ul><li><code>_unlink(n)</code>: <code>n.prev.next = n.next</code> and <code>n.next.prev = n.prev</code>.</li>
<li><code>_push_front(n)</code>: insert right after the head sentinel.</li>
<li><code>get(key)</code>: look up the node; if missing, return a miss; otherwise unlink it, push it to the front, return its value.</li>
<li><code>put(key, value)</code>: if the key exists, update the value and move to front. If not and the cache is full, the victim is <code>tail.prev</code>: unlink it and delete its key from the map. Then create the node, add it to the map, push it to the front.</li></ul>
<p>Two details make the code short and safe. <b>Sentinels</b> (dummy head and tail nodes, the same trick as lesson 1's dummy node) mean the list is never empty, so there are no <code>None</code> checks. And each node <b>stores its key</b>: when you evict <code>tail.prev</code> you need its key to delete it from the map.</p>
<h4>Does O(1) matter? Real timings</h4>
<p>20,000 mixed reads and writes on a full cache, keys drawn from twice the capacity. The brute force keeps keys in a Python list in recency order and uses <code>list.remove</code>, which scans:</p>
<div class="tbl"><table><thead><tr><th>Capacity</th><th>list + remove() (brute)</th><th>map + doubly linked list</th><th>OrderedDict</th><th>brute is slower by</th></tr></thead><tbody><tr><td>1,000</td><td>29.8 ms</td><td>5.1 ms</td><td>3.6 ms</td><td>5.9×</td></tr><tr><td>10,000</td><td>261 ms</td><td>5.4 ms</td><td>3.9 ms</td><td>49×</td></tr><tr><td>100,000</td><td>2.6 s</td><td>6.2 ms</td><td>4.0 ms</td><td>420×</td></tr></tbody></table></div>
<p>The brute force grows with the capacity (O(capacity) per operation); the two O(1) designs stay flat at a few milliseconds whatever the size. Python's <code>OrderedDict</code> is a dict plus a doubly linked list written in C, which is why it is the fastest here.</p>`,
      widget: "lru",
      deep: `<h4>What interviewers probe</h4>
<p><b>"Can you use OrderedDict?"</b> Often yes, after you have explained the design. <code>move_to_end(key)</code> marks a key as most recent and <code>popitem(last=False)</code> removes the oldest. Some interviewers want the hand-written version to see the pointer work; have both ready. Go's equivalent is <code>container/list</code> plus a map, shown below with generics and a mutex.</p>
<p><b>Thread safety.</b> <code>get</code> changes the list too, so even reads need the lock. One mutex around both methods is correct. For high throughput, split the cache into N independent shards by <code>hash(key) % N</code>, each with its own lock; LRU order becomes per shard, which is almost always acceptable.</p>
<p><b>LRU's weak spot: scans.</b> One pass over many keys that will never be read again (a nightly export, a crawler) pushes every useful key out of the cache. Try the "scan" pattern in the widget above. Real systems use variants that protect frequently used keys: segmented LRU (a probation area and a protected area), LFU (least <i>frequently</i> used), or admission filters that only cache a key after it has been seen twice.</p>
<p><b>LFU in O(1).</b> A map from key to node, a map from frequency to a doubly linked list of keys with that frequency, and a variable holding the minimum frequency. Evict from the back of the minimum-frequency list. Same building blocks, one more map.</p>
<p><b>Time to live (TTL).</b> Store an expiry time on each node; on <code>get</code>, treat an expired node as a miss and remove it. Optionally sweep from the back in the background.</p>
<p><b>The general pattern.</b> "Hash map + linked list" solves any problem that needs lookup by key <i>and</i> an order that changes: LRU and LFU caches, or an "all O(1)" structure that tracks the most and least frequent keys. When a design question says "O(1) for every operation", think of which order you must maintain and which index finds an element in it.</p>`,
      code: [
        { t: "LRU three ways: hand-written map + doubly linked list, OrderedDict, and the list-based brute force, checked against each other (real output at the end)", lang: "Python", src: String.raw`import random
from collections import OrderedDict


class Node:
    __slots__ = ("key", "val", "prev", "next")

    def __init__(self, key=None, val=None):
        self.key, self.val, self.prev, self.next = key, val, None, None


class LRUCache:
    """Hash map key -> node, plus a doubly linked list in recency order.
    head.next is the most recently used, tail.prev the least. get and put are O(1)."""

    def __init__(self, capacity):
        self.cap, self.map = capacity, {}
        self.head, self.tail = Node(), Node()            # sentinels: the list is never empty
        self.head.next, self.tail.prev = self.tail, self.head

    def _unlink(self, n):
        n.prev.next, n.next.prev = n.next, n.prev

    def _push_front(self, n):
        n.prev, n.next = self.head, self.head.next
        self.head.next.prev = n
        self.head.next = n

    def get(self, key):
        n = self.map.get(key)
        if n is None:
            return None
        self._unlink(n)                                  # touched: move to the front
        self._push_front(n)
        return n.val

    def put(self, key, val):
        n = self.map.get(key)
        if n:
            n.val = val
            self._unlink(n)
            self._push_front(n)
            return
        if len(self.map) == self.cap:
            lru = self.tail.prev                         # least recently used
            self._unlink(lru)
            del self.map[lru.key]                        # this is why each node stores its key
        n = Node(key, val)
        self.map[key] = n
        self._push_front(n)

    def order(self):                                     # keys from most to least recent (for tests and traces)
        out, n = [], self.head.next
        while n is not self.tail:
            out.append(n.key)
            n = n.next
        return out


class LRUOrdered:
    """The same cache in 12 lines with OrderedDict (itself a dict plus a doubly linked list)."""

    def __init__(self, capacity):
        self.cap, self.d = capacity, OrderedDict()

    def get(self, key):
        if key not in self.d:
            return None
        self.d.move_to_end(key)                          # end = most recent
        return self.d[key]

    def put(self, key, val):
        self.d[key] = val
        self.d.move_to_end(key)
        if len(self.d) > self.cap:
            self.d.popitem(last=False)                   # front = least recent


class LRUBrute:
    """Brute force: a Python list in recency order. Correct, but remove() scans the list: O(capacity) per call."""

    def __init__(self, capacity):
        self.cap, self.vals, self.order = capacity, {}, []

    def get(self, key):
        if key not in self.vals:
            return None
        self.order.remove(key)
        self.order.insert(0, key)
        return self.vals[key]

    def put(self, key, val):
        if key in self.vals:
            self.order.remove(key)
        elif len(self.vals) == self.cap:
            del self.vals[self.order.pop()]
        self.vals[key] = val
        self.order.insert(0, key)


c = LRUCache(3)
for k, v in [("A", 1), ("B", 2), ("C", 3)]:
    c.put(k, v)
assert c.get("A") == 1 and c.order() == ["A", "C", "B"]
c.put("D", 4)                                            # full: evicts B, the least recently used
assert c.get("B") is None and c.order() == ["D", "A", "C"]
one = LRUCache(1)
one.put("x", 1); one.put("x", 2)                         # update in place, no eviction
assert one.get("x") == 2

rng = random.Random(9)
for _ in range(500):
    cap = rng.randint(1, 6)
    caches = [LRUCache(cap), LRUOrdered(cap), LRUBrute(cap)]
    for _ in range(200):
        k = rng.randint(0, 9)
        if rng.random() < 0.5:
            v = rng.randint(0, 99)
            for x in caches:
                x.put(k, v)
        else:
            got = [x.get(k) for x in caches]
            assert got[0] == got[1] == got[2], got
    assert caches[0].order() == caches[2].order == list(reversed(caches[1].d))
print("fixed tests passed; 500 random runs of 200 operations: all three caches agree")

# Output when run:
# fixed tests passed; 500 random runs of 200 operations: all three caches agree` },
        { t: "Generic, mutex-protected LRU in Go with container/list, checked against a slice-based brute force (real output at the end)", lang: "Go", src: String.raw`package main

import (
	"container/list"
	"fmt"
	"math/rand"
	"slices"
	"sync"
)

type entry[K comparable, V any] struct {
	key K
	val V
}

// LRU is a map for O(1) lookup plus container/list (a doubly linked list) for O(1) reordering.
// The mutex makes it safe to share between goroutines.
type LRU[K comparable, V any] struct {
	mu    sync.Mutex
	cap   int
	ll    *list.List // front = most recently used
	items map[K]*list.Element
}

func NewLRU[K comparable, V any](capacity int) *LRU[K, V] {
	return &LRU[K, V]{cap: capacity, ll: list.New(), items: make(map[K]*list.Element)}
}

func (c *LRU[K, V]) Get(key K) (V, bool) {
	c.mu.Lock()
	defer c.mu.Unlock()
	if el, ok := c.items[key]; ok {
		c.ll.MoveToFront(el)
		return el.Value.(*entry[K, V]).val, true
	}
	var zero V
	return zero, false
}

func (c *LRU[K, V]) Put(key K, val V) {
	c.mu.Lock()
	defer c.mu.Unlock()
	if el, ok := c.items[key]; ok {
		el.Value.(*entry[K, V]).val = val
		c.ll.MoveToFront(el)
		return
	}
	if c.ll.Len() == c.cap {
		oldest := c.ll.Back()
		c.ll.Remove(oldest)
		delete(c.items, oldest.Value.(*entry[K, V]).key)
	}
	c.items[key] = c.ll.PushFront(&entry[K, V]{key, val})
}

func main() {
	c := NewLRU[string, int](3)
	c.Put("A", 1)
	c.Put("B", 2)
	c.Put("C", 3)
	c.Get("A")
	c.Put("D", 4) // evicts B
	_, okB := c.Get("B")
	fmt.Println("B still cached after put(D)?", okB)

	// randomised check against a slice kept in recency order (the brute force)
	rng := rand.New(rand.NewSource(11))
	for t := 0; t < 500; t++ {
		capacity := 1 + rng.Intn(6)
		fast := NewLRU[int, int](capacity)
		order, vals := []int{}, map[int]int{} // order[0] = most recent
		for i := 0; i < 200; i++ {
			k := rng.Intn(10)
			if rng.Intn(2) == 0 {
				fast.Put(k, i)
				if j := slices.Index(order, k); j >= 0 {
					order = slices.Delete(order, j, j+1)
				} else if len(order) == capacity {
					delete(vals, order[len(order)-1])
					order = order[:len(order)-1]
				}
				order = slices.Insert(order, 0, k)
				vals[k] = i
			} else {
				got, ok := fast.Get(k)
				want, wok := vals[k]
				if ok != wok || got != want {
					panic(fmt.Sprint("mismatch at op ", i))
				}
				if j := slices.Index(order, k); j >= 0 {
					order = slices.Insert(slices.Delete(order, j, j+1), 0, k)
				}
			}
		}
	}
	fmt.Println("500 random runs of 200 operations match the slice-based brute force")
}

// Output when run:
// B still cached after put(D)? false
// 500 random runs of 200 operations match the slice-based brute force` }
      ],
      prod: `<p>LRU caches are everywhere: in front of databases, inside HTTP clients and CDNs, in Python's <code>functools.lru_cache</code>, and as the eviction policy of Redis when configured with <code>allkeys-lru</code> (Redis approximates it by sampling a few keys rather than keeping an exact list, to save memory). For AI apps, the same structure holds embedding caches and exact-match response caches (see AI Module 7, lesson 4: caching).</p>
<ul><li><b>Measure hit rate.</b> A cache is only useful if you know its hit rate and the latency of a miss. Log both.</li>
<li><b>Size by memory, not count.</b> Ten thousand entries of 1 KB and of 1 MB are very different caches. Track total bytes and evict until under the limit.</li>
<li><b>Pitfall:</b> caching mutable objects and handing the same object to every caller; one caller's change corrupts everyone's result. Return copies or store immutable values.</li></ul>
<div class="say"><b>Say it in an interview:</b> "I'll use a hash map from key to node and a doubly linked list in recency order, with sentinel head and tail. get moves the node to the front; put inserts at the front and, if full, evicts tail.prev, using the key stored in the node to delete it from the map. Both are O(1). For concurrency I'd add a mutex, or shard the cache by key hash if one lock becomes a bottleneck."</div>
<p><b>Next:</b> lists and trees are special cases of a more general structure where any node can link to any other. That is a graph, and searching it uses the BFS and DFS you have already seen on trees.</p>`,
      quiz: [
        { q: "Why must the LRU list be doubly linked?", o: ["To save memory", "To unlink a node from the middle in O(1), you need its predecessor, which only a prev pointer gives you directly", "Because Python lists are doubly linked", "To allow sorting"], a: 1, why: "With only next pointers you would walk from the head to find the predecessor, making get O(n)." },
        { q: "Why does each list node store its key, not just its value?", o: ["For debugging", "When you evict tail.prev, you need its key to delete the matching entry from the hash map", "To sort the list", "Keys are needed for hashing the value"], a: 1, why: "The map goes key → node; eviction starts from the node, so the node must know its key." },
        { q: "Capacity 3, after put A, put B, put C, get A, put D: which key was evicted?", o: ["A", "B", "C", "None, the cache grows"], a: 1, why: "After get(A) the order was A, C, B (most to least recent). put(D) evicts the back: B, exactly as in the real trace." }
      ]
    },
    {
      t: "Graphs: adjacency lists, BFS and DFS",
      zero: `<p>In a list each node links to one next node; in a tree, to its children. In a <b>graph</b>, any node can link to any other. The nodes are called <b>vertices</b> (or just nodes) and the links <b>edges</b>. Our example has 7 nodes and 8 edges, with no direction (an edge A–B can be walked both ways): <code>A–B A–C B–D C–D C–E D–F E–F F–G</code>.</p>
<p>The usual way to store it is an <b>adjacency list</b>: a dict from each node to the list of its neighbours. Question: how many edges is each node from A? This is the real run of <b>BFS</b> (breadth-first search, the level-by-level search from lesson 3) starting at A:</p>
<div class="tbl"><table><thead><tr><th>Pop</th><th>Its distance</th><th>Newly discovered (marked + enqueued)</th><th>Queue afterwards</th></tr></thead><tbody><tr><td><code>A</code></td><td>0</td><td><code>[B, C]</code></td><td><code>[B, C]</code></td></tr><tr><td><code>B</code></td><td>1</td><td><code>[D]</code></td><td><code>[C, D]</code></td></tr><tr><td><code>C</code></td><td>1</td><td><code>[E]</code></td><td><code>[D, E]</code></td></tr><tr><td><code>D</code></td><td>2</td><td><code>[F]</code></td><td><code>[E, F]</code></td></tr><tr><td><code>E</code></td><td>2</td><td>none new</td><td><code>[F]</code></td></tr><tr><td><code>F</code></td><td>3</td><td><code>[G]</code></td><td><code>[G]</code></td></tr><tr><td><code>G</code></td><td>4</td><td>none new</td><td><code>[]</code></td></tr></tbody></table></div>
<p>The queue always holds nodes in order of distance: first everything 1 edge away (B, C), then everything 2 away (D, E), then F, then G. So the first time BFS reaches a node is along a path with the <b>fewest edges</b>. Final distances: <code>A=0, B=1, C=1, D=2, E=2, F=3, G=4</code>.</p>
<p>One difference from trees: a graph can have <b>cycles</b> (A→B→D→C→A loops back). Without a record of which nodes you have already seen, the search would go round forever. That record, the <code>visited</code> set (here the <code>dist</code> dict), is the one thing every graph search adds to the tree versions.</p>
<div class="callout key"><b>The idea in one line:</b> graph search is tree search plus a visited set; BFS with a queue gives fewest-edge distances, DFS with a stack explores one path deeply.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 424" role="img" aria-label="The 7-node graph explored by BFS from A, with each node's distance and DFS visit number"><g data-s="1"><path class="ln" d="M99.9 160.7 L210.1 109.3"/><path class="ln" d="M99.9 179.3 L210.1 230.7"/><path class="ln" d="M252.0 100.0 L368.0 100.0"/><path class="ln" d="M246.6 225.5 L373.4 114.5"/><path class="ln" d="M252.0 240.0 L368.0 240.0"/><path class="ln" d="M409.9 109.3 L520.1 160.7"/><path class="ln" d="M409.9 230.7 L520.1 179.3"/><path class="ln" d="M562.0 170.0 L638.0 170.0"/><circle class="n" cx="80" cy="170" r="22"/><text class="t-b" x="80" y="175" text-anchor="middle">A</text><circle class="n" cx="230" cy="100" r="22"/><text class="t-b" x="230" y="105" text-anchor="middle">B</text><circle class="n" cx="230" cy="240" r="22"/><text class="t-b" x="230" y="245" text-anchor="middle">C</text><circle class="n" cx="390" cy="100" r="22"/><text class="t-b" x="390" y="105" text-anchor="middle">D</text><circle class="n" cx="390" cy="240" r="22"/><text class="t-b" x="390" y="245" text-anchor="middle">E</text><circle class="n" cx="540" cy="170" r="22"/><text class="t-b" x="540" y="175" text-anchor="middle">F</text><circle class="n" cx="660" cy="170" r="22"/><text class="t-b" x="660" y="175" text-anchor="middle">G</text></g><g data-s="2"><circle class="n-ai" cx="80" cy="170" r="22"/><text class="t-b" x="80" y="175" text-anchor="middle">A</text><text class="t-n" x="80" y="206" text-anchor="middle">d=0</text><text class="t-m" x="20" y="318">pop A (d=0) → discover B, C · queue [B, C]</text></g><g data-s="3"><circle class="n-ai" cx="230" cy="100" r="22"/><text class="t-b" x="230" y="105" text-anchor="middle">B</text><text class="t-n" x="230" y="70" text-anchor="middle">d=1</text><circle class="n-ai" cx="230" cy="240" r="22"/><text class="t-b" x="230" y="245" text-anchor="middle">C</text><text class="t-n" x="230" y="276" text-anchor="middle">d=1</text><text class="t-m" x="20" y="338">pop B → D · queue [C, D]</text><text class="t-m" x="370" y="338">pop C → E · queue [D, E]</text></g><g data-s="4"><circle class="n-ai" cx="390" cy="100" r="22"/><text class="t-b" x="390" y="105" text-anchor="middle">D</text><text class="t-n" x="390" y="70" text-anchor="middle">d=2</text><circle class="n-ai" cx="390" cy="240" r="22"/><text class="t-b" x="390" y="245" text-anchor="middle">E</text><text class="t-n" x="390" y="276" text-anchor="middle">d=2</text><text class="t-m" x="20" y="358">pop D → F · queue [E, F]</text><text class="t-m" x="370" y="358">pop E → nothing new · queue [F]</text></g><g data-s="5"><circle class="n-ai" cx="540" cy="170" r="22"/><text class="t-b" x="540" y="175" text-anchor="middle">F</text><text class="t-n" x="540" y="206" text-anchor="middle">d=3</text><circle class="n-ai" cx="660" cy="170" r="22"/><text class="t-b" x="660" y="175" text-anchor="middle">G</text><text class="t-n" x="660" y="206" text-anchor="middle">d=4</text><text class="t-m" x="20" y="378">pop F → G · queue [G]</text><text class="t-m" x="370" y="378">pop G → nothing new · queue []</text></g><g data-s="6"><text class="t-b" x="80" y="24" text-anchor="middle">distance 0</text><text class="t-b" x="230" y="24" text-anchor="middle">distance 1</text><text class="t-b" x="390" y="24" text-anchor="middle">distance 2</text><text class="t-b" x="540" y="24" text-anchor="middle">distance 3</text><text class="t-b" x="660" y="24" text-anchor="middle">distance 4</text></g><g data-s="7"><text class="t-s" x="80" y="222" text-anchor="middle">DFS #1</text><text class="t-s" x="230" y="54" text-anchor="middle">DFS #2</text><text class="t-s" x="230" y="292" text-anchor="middle">DFS #4</text><text class="t-s" x="390" y="54" text-anchor="middle">DFS #3</text><text class="t-s" x="390" y="292" text-anchor="middle">DFS #5</text><text class="t-s" x="540" y="222" text-anchor="middle">DFS #6</text><text class="t-s" x="660" y="222" text-anchor="middle">DFS #7</text><text class="t-s" x="20" y="410">DFS with a stack: A → B → D → C → E → F → G, reaching G after 6 edges; BFS proved G is 4 away</text></g></svg>`, steps: ["The example graph: 7 nodes and 8 edges, no direction: A–B, A–C, B–D, C–D, C–E, D–F, E–F, F–G. Stored as an adjacency list: each node maps to its neighbours. BFS starts at A.", "Pop A (distance 0). Its neighbours B and C are new: mark them visited and enqueue them. Queue [B, C]. Blue nodes have been discovered.", "Pop B: D is new, queue [C, D]. Pop C: D is already marked, only E is new, queue [D, E]. B and C are at distance 1.", "Pop D: F is new, queue [E, F]. Pop E: its neighbours C and F are already marked, nothing new. D and E are at distance 2.", "Pop F: G is new, queue [G]. Pop G: nothing new, the queue is empty. F is at distance 3, G at 4.", "The queue held nodes in order of distance, so the first time BFS reached each node was along a fewest-edges path: A=0, B=1, C=1, D=2, E=2, F=3, G=4.", "DFS uses a stack instead and dives deep: it visits A → B → D → C → E → F → G (#1 to #7) and reaches G along a 6-edge path, so it does not give shortest distances."], cap: "The example graph laid out by BFS distance from A. Next to each node: its BFS distance and the position at which DFS visited it." },
      how: `<h4>DFS: the same loop with a stack</h4>
<p>Replace the queue with a stack (a Python list: <code>append</code> and <code>pop</code> from the end) and the search dives deep instead of spreading out. This iterative <b>DFS</b> (depth-first search) pushes unvisited neighbours and skips nodes it has already seen when they are popped. Real stack contents from A:</p>
<div class="tbl"><table><thead><tr><th>Pop</th><th>Action</th><th>Stack afterwards (top at the right)</th></tr></thead><tbody><tr><td><code>A</code></td><td>push <code>[C, B]</code></td><td><code>[C, B]</code></td></tr><tr><td><code>B</code></td><td>push <code>[D]</code></td><td><code>[C, D]</code></td></tr><tr><td><code>D</code></td><td>push <code>[F, C]</code></td><td><code>[C, F, C]</code></td></tr><tr><td><code>C</code></td><td>push <code>[E]</code></td><td><code>[C, F, E]</code></td></tr><tr><td><code>E</code></td><td>push <code>[F]</code></td><td><code>[C, F, F]</code></td></tr><tr><td><code>F</code></td><td>push <code>[G]</code></td><td><code>[C, F, G]</code></td></tr><tr><td><code>G</code></td><td>nothing new</td><td><code>[C, F]</code></td></tr><tr><td><code>F</code></td><td>already seen: skip</td><td><code>[C]</code></td></tr><tr><td><code>C</code></td><td>already seen: skip</td><td><code>[]</code></td></tr></tbody></table></div>
<p>Visit order: <code>A → B → D → C → E → F → G</code>. Notice C and F were pushed twice (from different neighbours) and skipped the second time. DFS does not give shortest distances: it reached G after 6 visits along A-B-D-C-E-F-G, a path of 6 edges, while BFS proved G is 4 edges away.</p>
<h4>When to use which</h4>
<ul><li><b>BFS:</b> shortest path when every edge counts the same (fewest moves, fewest hops), anything "level by level", spreading from several starting points at once (question 15).</li>
<li><b>DFS:</b> "is there any path", counting connected pieces, cycle detection, topological order (next lesson), backtracking. It is also shorter to write recursively.</li>
<li>Either: visiting everything reachable, e.g. counting islands (question 12).</li></ul>
<h4>The visited rule that matters</h4>
<p>In BFS, mark a node as visited <b>when you add it to the queue</b>, not when you take it out. Otherwise a node with many neighbours already in the queue gets added many times. Our BFS marks <code>dist[v]</code> at enqueue time, which is why every node appears in the queue exactly once.</p>
<h4>A grid is a graph</h4>
<p>Core · 1's matrix lesson already did this: each cell is a node and its four neighbours (up, down, left, right) are its edges. You do not build an adjacency list; you generate neighbours on the fly with a list of four direction offsets and a bounds check. The template's <code>grid_shortest</code> is BFS on a grid.</p>`,
      widget: "graphsearch",
      deep: `<h4>What interviewers probe</h4>
<p><b>Complexity: O(V + E).</b> V is the number of nodes, E the number of edges. Each node enters the queue once and each adjacency list is scanned once. Say both letters; "O(n)" is ambiguous for graphs, where E can be up to V².</p>
<p><b>Adjacency list versus matrix.</b> A matrix (a V × V table of 0/1) answers "is there an edge u–v?" in O(1) but needs V² memory: 10,000 nodes means 100 million cells, even if each node has 4 edges. An adjacency list needs O(V + E). Use lists unless the graph is small and dense.</p>
<p><b>The Python queue trap.</b> <code>list.pop(0)</code> shifts every remaining element, so it is O(n) per pop. <code>collections.deque.popleft()</code> is O(1). Real BFS timings on random graphs with about 3 edges per node:</p>
<div class="tbl"><table><thead><tr><th>Nodes (about 3 edges each)</th><th>queue = list, pop(0)</th><th>queue = deque, popleft()</th><th>list is slower by</th></tr></thead><tbody><tr><td>1,000</td><td>0.29 ms</td><td>0.27 ms</td><td>1.1×</td></tr><tr><td>10,000</td><td>3.9 ms</td><td>2.9 ms</td><td>1.4×</td></tr><tr><td>100,000</td><td>350 ms</td><td>58.2 ms</td><td>6.0×</td></tr><tr><td>1,000,000</td><td>44.0 s</td><td>1.2 s</td><td>36×</td></tr></tbody></table></div>
<p>At small sizes the difference is noise. At a million nodes the list version took 44.0 s against 1.2 s. Interviewers notice <code>pop(0)</code>.</p>
<p><b>Directed graphs.</b> If edges have a direction (A follows B; task A must run before B), store each edge only in the source's list. "Can A reach B" is then not the same as "can B reach A".</p>
<p><b>Connected components.</b> Loop over every node; each time you find one not yet visited, start a new search from it and count one component. The template counts components this way and was checked against a brute-force set-merging method on 1,000 random graphs.</p>
<p><b>Recursive DFS depth.</b> On a long path of 100,000 nodes, recursive DFS hits Python's recursion limit (lesson 2). Use the iterative version for large inputs.</p>
<h4>Bipartite check: two-colouring with BFS</h4>
<p>A graph is <b>bipartite</b> if its nodes can be split into two groups so that every edge joins the two groups and none stays inside one. Typical wording: "split the squad into two training groups so that no two rivals are in the same group" (Possible Bipartition, LeetCode 886) or "Is Graph Bipartite?" (LeetCode 785).</p>
<p>BFS answers it: give the start node colour 0, every neighbour the opposite colour, and so on. If you ever find an edge whose two ends already have the <b>same</b> colour, the split is impossible. Real run on six Riverside FC players and their rivalries (Ade–Bo, Bo–Cruz, Cruz–Dan, Dan–Ade, Eli–Finn, Ade–Finn):</p>
<div class="worked"><code>  0 (colour 0) -> 1 gets colour 1</code><br><code>  0 (colour 0) -> 3 gets colour 1</code><br><code>  0 (colour 0) -> 5 gets colour 1</code><br><code>  1 (colour 1) -> 2 gets colour 0</code><br><code>  5 (colour 1) -> 4 gets colour 0</code><br><code>bipartite: True | group A: ['Ade', 'Cruz', 'Eli'] | group B: ['Bo', 'Dan', 'Finn']</code></div>
<p>Now add one more rivalry, Cruz–Eli. Cruz and Eli both got colour 0, so the same BFS stops at that edge:</p>
<div class="worked"><code>  edge 2-4: both colour 0 -> not bipartite</code><br><code>bipartite: False | odd cycle: Cruz - Bo - Ade - Finn - Eli (5 people)</code></div>
<p><b>Why it fails exactly then.</b> A graph is bipartite if and only if it has no cycle of odd length. Going around a cycle, the colour flips at every edge, so you only get back to the starting colour after an even number of steps. When BFS finds a same-colour edge, walking both ends up the BFS tree to their common ancestor gives an odd cycle, which is a proof you can show the interviewer: here Cruz, Bo, Ade, Finn, Eli and back to Cruz, 5 edges. The code checked BFS colouring against trying all 2ⁿ colourings on 2,000 random graphs (1,379 bipartite, 621 not) and verified every printed odd cycle edge by edge.</p>
<p><b>Things to say.</b> Loop over all nodes and start a new BFS from every uncoloured one: a disconnected graph is bipartite only if every component is. DFS works equally well (question 21 uses it). Cost O(V + E). With three or more groups the problem becomes graph colouring, which is NP-hard (no known fast algorithm), so the two-group case is special. At work the same check appears as "can these jobs be split across two shifts with no conflicting pair together", and as matching problems (riders to drivers, reviewers to papers) that start from a bipartite graph.</p>
<h4>Bidirectional BFS: search from both ends</h4>
<p>BFS from the start explores everything closer than the goal. With about b neighbours per node and the goal d steps away, that is roughly b<sup>d</sup> nodes. <b>Bidirectional BFS</b> runs one BFS from the start and one from the goal and stops when they meet in the middle: about 2 · b<sup>d/2</sup> nodes. Two rules keep it correct: expand one <b>whole level</b> at a time, always on the side with the <b>smaller frontier</b>; when a newly reached node is already in the other side's visited set, record the length, finish the level, and return the smallest length found. Real trace on Word Ladder's small example (question 19), hit → cog with the words hot, dot, dog, lot, log, cog:</p>
<div class="worked"><code>expand start side ['hit'] -&gt; ['hot']</code><br><code>expand start side ['hot'] -&gt; ['dot', 'lot']</code><br><code>expand goal  side ['cog'] -&gt; ['dog', 'log']</code><br><code>expand start side ['dot', 'lot'] -&gt; ['dog', 'log']    meets the goal side: ladder of 5 words</code></div>
<p>5 words expanded against 7 for one-way BFS; small here, large on a big dictionary. Measured on 9,000 random 5-letter words over an 8-letter alphabet, 300 random pairs:</p>
<div class="tbl"><table><thead><tr><th></th><th>one-way BFS</th><th>bidirectional BFS</th></tr></thead><tbody><tr><td>words expanded, median</td><td>4,640</td><td>92</td></tr><tr><td>ratio one-way ÷ bidirectional</td><td colspan="2">median 45×, smallest 6×, largest 116×</td></tr></tbody></table></div>
<p>Ladder lengths agreed on all 300 pairs, and on 2,000 pairs from a sparser 2,500-word dictionary where 372 pairs had no ladder at all.</p>
<p><b>Use it when</b> the start and the goal are both known nodes, edges can be walked backwards (undirected, or you have the reversed edges), and steps are unweighted: Word Ladder, "fewest introductions between two users". <b>Not when</b> the goal is a condition rather than a node ("reach any exit"), there are many targets (use multi-source BFS), or only forward edges are available. With weights the same idea is bidirectional Dijkstra (lesson 10).</p>`,
      code: [{ t: "Graph templates: adjacency list, BFS distances, iterative DFS, components, grid BFS; checked against brute force on 1,000 random graphs (real output at the end)", lang: "Python", src: String.raw`import random
from collections import defaultdict, deque


def build_adj(edges, directed=False):        # edge list -> adjacency list: node -> neighbours
    adj = defaultdict(list)
    for u, v in edges:
        adj[u].append(v)
        if not directed:
            adj[v].append(u)
    return adj


def bfs_dist(adj, src):                      # fewest edges from src to every reachable node
    dist, q = {src: 0}, deque([src])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if v not in dist:                # mark when you ENQUEUE, not when you pop
                dist[v] = dist[u] + 1
                q.append(v)
    return dist


def dfs_order(adj, src):                     # iterative DFS: a stack instead of the call stack
    seen, order, stack = set(), [], [src]
    while stack:
        u = stack.pop()
        if u in seen:
            continue
        seen.add(u)
        order.append(u)
        stack.extend(v for v in reversed(adj[u]) if v not in seen)
    return order


def count_components(n, edges):              # start a search from every node not yet seen
    adj, seen, count = build_adj(edges), set(), 0
    for s in range(n):
        if s not in seen:
            count += 1
            seen.update(dfs_order(adj, s))
    return count


def grid_shortest(grid, start, goal):        # a grid is a graph: cells are nodes, 4 neighbours are edges
    rows, cols = len(grid), len(grid[0])
    dist, q = {start: 0}, deque([start])
    while q:
        r, c = q.popleft()
        if (r, c) == goal:
            return dist[(r, c)]
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == "." and (nr, nc) not in dist:
                dist[(nr, nc)] = dist[(r, c)] + 1
                q.append((nr, nc))
    return -1


def dist_brute(n, edges, src):               # brute force: relax every edge n times (Bellman-Ford, weight 1)
    d = [float("inf")] * n
    d[src] = 0
    for _ in range(n):
        for u, v in edges:
            d[v] = min(d[v], d[u] + 1)
            d[u] = min(d[u], d[v] + 1)
    return {i: x for i, x in enumerate(d) if x < float("inf")}


def components_brute(n, edges):              # brute force: merge sets until nothing changes
    groups = [{i} for i in range(n)]
    changed = True
    while changed:
        changed = False
        for u, v in edges:
            gu = next(g for g in groups if u in g)
            gv = next(g for g in groups if v in g)
            if gu is not gv:
                gu |= gv
                groups.remove(gv)
                changed = True
    return len(groups)


edges = [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D"), ("C", "E"), ("D", "F"), ("E", "F"), ("F", "G")]
adj = build_adj(edges)
assert bfs_dist(adj, "A") == {"A": 0, "B": 1, "C": 1, "D": 2, "E": 2, "F": 3, "G": 4}
assert dfs_order(adj, "A") == ["A", "B", "D", "C", "E", "F", "G"]
assert count_components(5, [(0, 1), (2, 3)]) == 3 and count_components(3, []) == 3
assert grid_shortest(["..#", "#..", "..."], (0, 0), (2, 0)) == 4
assert grid_shortest([".#", "#."], (0, 0), (1, 1)) == -1
rng = random.Random(13)
for _ in range(1000):
    n = rng.randint(1, 12)
    es = [(rng.randrange(n), rng.randrange(n)) for _ in range(rng.randint(0, 15))]
    a = build_adj(es)
    assert bfs_dist(a, 0) == dist_brute(n, es, 0)
    assert sorted(dfs_order(a, 0)) == sorted(bfs_dist(a, 0))      # both reach the same nodes
    assert count_components(n, es) == components_brute(n, es)
print("fixed tests passed; 1000 random graphs: BFS distances and component counts match the brute force")

# Output when run:
# fixed tests passed; 1000 random graphs: BFS distances and component counts match the brute force` },
        { t: "BFS two-colouring with odd-cycle extraction, checked against all 2^n colourings on 2,000 random graphs (real output in the lesson)", lang: "Python", src: String.raw`import random
from collections import deque
from itertools import product
from typing import Dict, List, Optional, Tuple


def two_colour(n: int, edges: List[Tuple[int, int]], trace: bool = False):
    """BFS 2-colouring. Returns (True, colours) or (False, odd_cycle).
    Each component starts with colour 0; a neighbour gets the opposite colour.
    An edge between two nodes of the SAME colour proves an odd cycle: walk both
    nodes up the BFS tree to their common ancestor and join the two paths."""
    adj: List[List[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v); adj[v].append(u)
    colour = [-1] * n
    parent = [-1] * n
    for s in range(n):
        if colour[s] != -1:
            continue
        colour[s] = 0
        q = deque([s])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if colour[v] == -1:
                    colour[v] = 1 - colour[u]
                    parent[v] = u
                    q.append(v)
                    if trace:
                        print(f"  {u} (colour {colour[u]}) -> {v} gets colour {colour[v]}")
                elif colour[v] == colour[u]:
                    if trace:
                        print(f"  edge {u}-{v}: both colour {colour[u]} -> not bipartite")
                    return False, odd_cycle(u, v, parent)
    return True, colour


def odd_cycle(u: int, v: int, parent: List[int]) -> List[int]:
    pu, pv = [u], [v]
    seen = {u: 0}
    while parent[pu[-1]] != -1:
        pu.append(parent[pu[-1]]); seen[pu[-1]] = len(pu) - 1
    while pv[-1] not in seen:
        pv.append(parent[pv[-1]])
    lca = pv[-1]
    return pu[:seen[lca] + 1] + pv[-2::-1]       # u .. lca .. v, then the edge v-u closes it


def brute(n: int, edges) -> bool:
    return any(all(c[u] != c[v] for u, v in edges) for c in product((0, 1), repeat=n))


if __name__ == "__main__":
    names = ["Ade", "Bo", "Cruz", "Dan", "Eli", "Finn"]
    rivals = [(0, 1), (1, 2), (2, 3), (3, 0), (4, 5), (0, 5)]
    print("rivalries:", [(names[a], names[b]) for a, b in rivals])
    ok, col = two_colour(6, rivals, trace=True)
    print("bipartite:", ok, "| group A:", [names[i] for i in range(6) if col[i] == 0],
          "| group B:", [names[i] for i in range(6) if col[i] == 1])
    rivals2 = rivals + [(2, 4)]
    print("add rivalry Cruz-Eli:")
    ok, cyc = two_colour(6, rivals2, trace=True)
    print("bipartite:", ok, "| odd cycle:", " - ".join(names[i] for i in cyc), f"({len(cyc)} people)")

    rng = random.Random(12)
    trials, yes = 2000, 0
    for _ in range(trials):
        n = rng.randint(1, 12)
        pairs = [(u, v) for u in range(n) for v in range(u + 1, n)]
        edges = rng.sample(pairs, rng.randint(0, min(len(pairs), n + 2)))
        ok, res = two_colour(n, edges)
        assert ok == brute(n, edges)
        es = {frozenset(e) for e in edges}
        if ok:
            yes += 1
            assert all(res[u] != res[v] for u, v in edges)
        else:
            assert len(res) % 2 == 1 and len(set(res)) == len(res)
            assert all(frozenset((res[k], res[(k + 1) % len(res)])) in es for k in range(len(res)))
    print(trials, "random graphs (n <= 12):", yes, "bipartite, all agree with trying all 2^n colourings;",
          trials - yes, "odd cycles printed were checked edge by edge")` },
        { t: "One-way and bidirectional BFS on word ladders: trace, words expanded on a 9,000-word dictionary, and agreement checks (real output at the end)", lang: "Python", src: String.raw`import itertools
import random
import statistics
import string
from collections import deque


def neighbours(word, words):
    for i in range(len(word)):
        for c in string.ascii_lowercase:
            if c != word[i]:
                w = word[:i] + c + word[i + 1:]
                if w in words:
                    yield w


def bfs(start, goal, words):
    """One-way BFS. Returns (number of words on the shortest ladder or 0, words expanded)."""
    dist, q, expanded = {start: 1}, deque([start]), 0
    while q:
        w = q.popleft(); expanded += 1
        if w == goal:
            return dist[w], expanded
        for v in neighbours(w, words):
            if v not in dist:
                dist[v] = dist[w] + 1; q.append(v)
    return 0, expanded


def bidir(start, goal, words, log=False):
    """Grow one frontier from each end, always the smaller one, one full level at a time.
    Stop when a newly reached word is already in the other side's visited set."""
    if start == goal:
        return 1, 0
    seen = [{start: 1}, {goal: 1}]       # word -> ladder length from that side
    front = [{start}, {goal}]
    expanded = 0
    while front[0] and front[1]:
        s = 0 if len(front[0]) <= len(front[1]) else 1
        nxt, best = set(), None
        for w in front[s]:
            expanded += 1
            for v in neighbours(w, words):
                if v in seen[1 - s]:                       # the two searches touch
                    L = seen[s][w] + seen[1 - s][v]
                    best = L if best is None else min(best, L)
                if v not in seen[s]:
                    seen[s][v] = seen[s][w] + 1; nxt.add(v)
        if log:
            print(f"  expand {'start' if s == 0 else 'goal '} side {sorted(front[s])} -> {sorted(nxt)}")
        if best is not None:                               # finish the level, then stop
            return best, expanded
        front[s] = nxt
    return 0, expanded


if __name__ == "__main__":
    words = {"hot", "dot", "dog", "lot", "log", "cog"}
    print("hit -> cog, one-way:", bfs("hit", "cog", words | {"hit"}))
    print("bidirectional:")
    print("  result:", bidir("hit", "cog", words | {"hit"}, log=True))

    rng = random.Random(9)
    letters = "abcdefgh"
    allw = ["".join(p) for p in itertools.product(letters, repeat=5)]
    words = set(rng.sample(allw, 9000))
    wl = sorted(words)
    one, two, ratio = [], [], []
    found = 0
    for _ in range(300):
        a, b = rng.sample(wl, 2)
        L1, e1 = bfs(a, b, words)
        L2, e2 = bidir(a, b, words)
        assert L1 == L2, (a, b, L1, L2)
        if L1:
            found += 1; one.append(e1); two.append(e2); ratio.append(e1 / e2)
    print(f"9000 random 5-letter words over 8 letters, 300 random pairs ({found} connected): ladder lengths agree")
    print(f"words expanded, median: one-way {statistics.median(one):.0f} | bidirectional {statistics.median(two):.0f} | median ratio {statistics.median(ratio):.0f}x")
    print(f"smallest ratio {min(ratio):.1f}x, largest {max(ratio):.0f}x")
    sparse = set(rng.sample(allw, 2500)); sl = sorted(sparse); conn = 0
    for _ in range(2000):
        a, b = rng.sample(sl, 2)
        L1, _ = bfs(a, b, sparse); L2, _ = bidir(a, b, sparse)
        assert L1 == L2; conn += L1 > 0
    print(f"sparse check, 2500 words, 2000 pairs ({conn} connected, {2000 - conn} not): ladder lengths agree")` }],
      prod: `<p>Graphs are the model behind service dependency maps, social and follower graphs, network routes, knowledge graphs, permission inheritance and the call graph an agent makes between tools. Many production questions are plain BFS: "which services are within two hops of the one that is failing?" is the blast radius of an incident; "who is a friend of a friend?" is distance 2.</p>
<ul><li><b>Pitfall:</b> forgetting that real graphs are often huge and partly unknown. A web crawler is a BFS whose adjacency list is "download the page and read its links", so the visited set must live outside memory (a database, or a compact probabilistic set such as a Bloom filter, which may wrongly say "seen" but never wrongly says "not seen"), and you cap the depth.</li>
<li><b>Pitfall:</b> self-loops and duplicate edges in real data. The visited set handles them; a hand-written edge counter may not.</li></ul>
<div class="say"><b>Say it in an interview:</b> "I'll store the graph as an adjacency list. For fewest steps I'll use BFS with a deque, marking nodes visited when I enqueue them, which is O(V + E). If I only need reachability or components, DFS is fine, iterative if the graph can be deep. A grid is the same thing with four neighbour offsets."</div>
<p><b>Next:</b> when edges mean "must happen before", the question becomes "in what order can everything run?", and whether any order exists at all.</p>`,
      quiz: [
        { q: "Why does BFS find the fewest-edge path to every node, while DFS may not?", o: ["BFS checks every path", "BFS's queue processes all nodes at distance d before any at d + 1, so the first arrival is along a shortest path; DFS follows one branch as deep as it can", "DFS skips nodes", "BFS uses a visited set and DFS does not"], a: 1, why: "In our run DFS reached G along a 6-edge path; BFS proved G is 4 edges from A." },
        { q: "In BFS you mark nodes visited when you pop them instead of when you push them. What happens?", o: ["Nothing changes", "The same node can be pushed many times by different neighbours before it is popped, wasting time and memory", "BFS becomes DFS", "Distances become negative"], a: 1, why: "Marking at enqueue time guarantees each node enters the queue once, which keeps BFS at O(V + E)." },
        { q: "BFS with list.pop(0) passes all tests but times out on a million nodes. Why?", o: ["Recursion depth", "pop(0) shifts every remaining element, O(n) per pop; deque.popleft() is O(1)", "Lists cannot hold a million items", "The visited set is too large"], a: 1, why: "In our run at one million nodes: 44.0 s with a list versus 1.2 s with a deque." },
        { q: "BFS two-colouring finds an edge whose two ends have the same colour. What does that prove?", o: ["Nothing; restart BFS from another node", "The graph has an odd cycle, so no split into two groups exists; the two BFS-tree paths to the common ancestor plus that edge form the cycle", "The graph is disconnected", "The graph has a cycle of even length"], a: 1, why: "Colours alternate along every edge, so a cycle can only return to its start colour after an even number of edges. Bipartite ⇔ no odd cycle; in the run, Cruz–Eli closed the 5-cycle Cruz, Bo, Ade, Finn, Eli." },
        { q: "In bidirectional BFS, why expand the smaller frontier each round?", o: ["It is required for correctness", "The work of a level is proportional to the frontier size, so growing the smaller side keeps both searches small", "To visit nodes in alphabetical order", "Because the goal side is always smaller"], a: 1, why: "Either choice gives the right length if you expand whole levels; choosing the smaller frontier is what keeps the total near 2 · b^(d/2). On the 9,000-word dictionary the median was 92 words expanded against 4,640 for one-way BFS." }
      ]
    },
    {
      t: "Topological sort and cycle detection",
      zero: `<p>The last lesson's edges had no direction. Now an edge <code>u → v</code> means "u must finish before v starts". Seven tasks of a small match-data pipeline, with their dependencies:</p>
<p><code>fetch_matches → clean</code>, <code>fetch_odds → clean</code>, <code>clean → features</code>, <code>fetch_injuries → features</code>, <code>features → train</code>, <code>train → report</code>, <code>clean → report</code></p>
<p>In what order can they run? A <b>topological order</b> is any order in which every task comes after all of its prerequisites. <b>Kahn's algorithm</b> finds one by counting, for each task, how many prerequisites it is still waiting for: its <b>in-degree</b>. Tasks with in-degree 0 can run now. Running one lowers the count of everything that depends on it. Real run:</p>
<div class="tbl"><table><thead><tr><th>Pop and output</th><th>Reached in-degree 0</th><th>Queue afterwards</th><th>Remaining non-zero in-degrees</th></tr></thead><tbody><tr><td>start</td><td></td><td><code>[fetch_matches, fetch_odds, fetch_injuries]</code></td><td><code>clean:2, features:2, train:1, report:2</code></td></tr><tr><td><code>fetch_matches</code></td><td></td><td><code>[fetch_odds, fetch_injuries]</code></td><td><code>clean:1, features:2, train:1, report:2</code></td></tr><tr><td><code>fetch_odds</code></td><td><code>[clean]</code></td><td><code>[fetch_injuries, clean]</code></td><td><code>features:2, train:1, report:2</code></td></tr><tr><td><code>fetch_injuries</code></td><td></td><td><code>[clean]</code></td><td><code>features:1, train:1, report:2</code></td></tr><tr><td><code>clean</code></td><td><code>[features]</code></td><td><code>[features]</code></td><td><code>train:1, report:1</code></td></tr><tr><td><code>features</code></td><td><code>[train]</code></td><td><code>[train]</code></td><td><code>report:1</code></td></tr><tr><td><code>train</code></td><td><code>[report]</code></td><td><code>[report]</code></td><td><code></code></td></tr><tr><td><code>report</code></td><td></td><td><code>[]</code></td><td><code></code></td></tr></tbody></table></div>
<p>Output: <code>fetch_matches → fetch_odds → fetch_injuries → clean → features → train → report</code>. Each task entered the queue at the exact moment its last prerequisite finished: <code>clean</code> waited for both fetches, <code>report</code> for <code>train</code> and <code>clean</code>.</p>
<p>Now add one bad edge, <code>report → clean</code>. <code>clean</code> waits for <code>report</code>, which waits (through <code>features</code> and <code>train</code>) for <code>clean</code>. That loop is a <b>cycle</b>, and no valid order exists. Kahn's algorithm notices on its own:</p>
<div class="tbl"><table><thead><tr><th>Pop and output</th><th>Reached in-degree 0</th><th>Queue afterwards</th><th>Remaining non-zero in-degrees</th></tr></thead><tbody><tr><td>start</td><td></td><td><code>[fetch_matches, fetch_odds, fetch_injuries]</code></td><td><code>clean:3, features:2, train:1, report:2</code></td></tr><tr><td><code>fetch_matches</code></td><td></td><td><code>[fetch_odds, fetch_injuries]</code></td><td><code>clean:2, features:2, train:1, report:2</code></td></tr><tr><td><code>fetch_odds</code></td><td></td><td><code>[fetch_injuries]</code></td><td><code>clean:1, features:2, train:1, report:2</code></td></tr><tr><td><code>fetch_injuries</code></td><td></td><td><code>[]</code></td><td><code>clean:1, features:1, train:1, report:2</code></td></tr></tbody></table></div>
<p>Only 3 of 7 tasks came out; the other four never reached in-degree 0. "Output shorter than the number of nodes" is the cycle test.</p>
<div class="callout key"><b>The idea in one line:</b> repeatedly take a task with nothing left to wait for; if you get stuck before taking them all, the dependencies contain a cycle.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 396" role="img" aria-label="Seven pipeline tasks as a DAG with in-degrees and Kahn output order, plus the edge that creates a cycle"><g data-s="1"><path class="ar" d="M 139 77 L 167.2 86.7"/><path class="ar" d="M 141 130.6 L 165.1 125.3"/><path class="ar" d="M 262.3 132 L 359.6 210.5"/><path class="ar" d="M 141 235 L 320 235"/><path class="ar" d="M 413.7 213 L 503.4 129.7"/><path class="ar" d="M 555.3 127 L 616.7 180.4"/><path class="ar" d="M 301 125.3 L 569 187.5"/><rect class="n" x="9" y="33" width="132" height="44" rx="8"/><text class="t-b" x="75.0" y="52" text-anchor="middle">fetch_matches</text><text class="t-s" x="17" y="69">in-degree 0</text><rect class="n" x="9" y="123" width="132" height="44" rx="8"/><text class="t-b" x="75.0" y="142" text-anchor="middle">fetch_odds</text><text class="t-s" x="17" y="159">in-degree 0</text><rect class="n" x="9" y="213" width="132" height="44" rx="8"/><text class="t-b" x="75.0" y="232" text-anchor="middle">fetch_injuries</text><text class="t-s" x="17" y="249">in-degree 0</text><rect class="n" x="169" y="88" width="132" height="44" rx="8"/><text class="t-b" x="235.0" y="107" text-anchor="middle">clean</text><text class="t-s" x="177" y="124">in-degree 2</text><rect class="n" x="324" y="213" width="132" height="44" rx="8"/><text class="t-b" x="390.0" y="232" text-anchor="middle">features</text><text class="t-s" x="332" y="249">in-degree 2</text><rect class="n" x="464" y="83" width="132" height="44" rx="8"/><text class="t-b" x="530.0" y="102" text-anchor="middle">train</text><text class="t-s" x="472" y="119">in-degree 1</text><rect class="n" x="573" y="183" width="134" height="44" rx="8"/><text class="t-b" x="640.0" y="202" text-anchor="middle">report</text><text class="t-s" x="581" y="219">in-degree 2</text></g><g data-s="2"><rect class="n-ai" x="9" y="33" width="132" height="44" rx="8"/><text class="t-b" x="75.0" y="52" text-anchor="middle">fetch_matches</text><text class="t-s" x="17" y="69">in-degree 0</text><rect class="n-ai" x="9" y="123" width="132" height="44" rx="8"/><text class="t-b" x="75.0" y="142" text-anchor="middle">fetch_odds</text><text class="t-s" x="17" y="159">in-degree 0</text><rect class="n-ai" x="9" y="213" width="132" height="44" rx="8"/><text class="t-b" x="75.0" y="232" text-anchor="middle">fetch_injuries</text><text class="t-s" x="17" y="249">in-degree 0</text><text class="t-s" x="20" y="316">queue at start</text><text class="t-m" x="110" y="316">[fetch_matches, fetch_odds, fetch_injuries]</text></g><g data-s="3"><rect class="n-ok" x="9" y="33" width="132" height="44" rx="8"/><text class="t-b" x="75.0" y="52" text-anchor="middle">fetch_matches</text><text class="t-s" x="17" y="69">in-degree 0</text><text class="t-n" x="133" y="69" text-anchor="end">out #1</text><rect class="n-ok" x="9" y="123" width="132" height="44" rx="8"/><text class="t-b" x="75.0" y="142" text-anchor="middle">fetch_odds</text><text class="t-s" x="17" y="159">in-degree 0</text><text class="t-n" x="133" y="159" text-anchor="end">out #2</text><rect class="n-ai" x="169" y="88" width="132" height="44" rx="8"/><text class="t-b" x="235.0" y="107" text-anchor="middle">clean</text><text class="t-s" x="177" y="124">in-degree 2</text></g><g data-s="4"><rect class="n-ok" x="9" y="213" width="132" height="44" rx="8"/><text class="t-b" x="75.0" y="232" text-anchor="middle">fetch_injuries</text><text class="t-s" x="17" y="249">in-degree 0</text><text class="t-n" x="133" y="249" text-anchor="end">out #3</text><rect class="n-ok" x="169" y="88" width="132" height="44" rx="8"/><text class="t-b" x="235.0" y="107" text-anchor="middle">clean</text><text class="t-s" x="177" y="124">in-degree 2</text><text class="t-n" x="293" y="124" text-anchor="end">out #4</text><rect class="n-ai" x="324" y="213" width="132" height="44" rx="8"/><text class="t-b" x="390.0" y="232" text-anchor="middle">features</text><text class="t-s" x="332" y="249">in-degree 2</text></g><g data-s="5"><rect class="n-ok" x="324" y="213" width="132" height="44" rx="8"/><text class="t-b" x="390.0" y="232" text-anchor="middle">features</text><text class="t-s" x="332" y="249">in-degree 2</text><text class="t-n" x="448" y="249" text-anchor="end">out #5</text><rect class="n-ok" x="464" y="83" width="132" height="44" rx="8"/><text class="t-b" x="530.0" y="102" text-anchor="middle">train</text><text class="t-s" x="472" y="119">in-degree 1</text><text class="t-n" x="588" y="119" text-anchor="end">out #6</text><rect class="n-ok" x="573" y="183" width="134" height="44" rx="8"/><text class="t-b" x="640.0" y="202" text-anchor="middle">report</text><text class="t-s" x="581" y="219">in-degree 2</text><text class="t-n" x="699" y="219" text-anchor="end">out #7</text></g><g data-s="6"><rect class="n-ok" x="9" y="330" width="696" height="30" rx="8"/><text class="t-m" x="357" y="350" text-anchor="middle">fetch_matches → fetch_odds → fetch_injuries → clean → features → train → report</text></g><g data-s="7"><path class="ar-w" d="M 645 227 L 645 292 L 235 292 L 235 136"/><text class="t-b" x="440" y="286" text-anchor="middle">add report → clean: a cycle</text><text class="t-s" x="357" y="384" text-anchor="middle">with the bad edge Kahn outputs only 3 of 7 tasks, then the queue is empty: that is the cycle test</text></g></svg>`, steps: ["Seven pipeline tasks; an arrow u → v means u must finish before v starts. Each box shows its in-degree: how many prerequisites it is still waiting for. clean, features and report wait for 2, train for 1.", "Kahn's algorithm starts with every task of in-degree 0 in a queue (blue): the three fetches.", "Pop fetch_matches (out #1): clean drops to 1. Pop fetch_odds (out #2): clean drops to 0 and joins the queue.", "Pop fetch_injuries (out #3): features drops to 1. Pop clean (out #4): features reaches 0 and joins the queue; report drops to 1.", "Pop features (#5), which frees train; train (#6) frees report; report (#7) is last. Green tasks are done.", "The output is a valid topological order: every task comes after all of its prerequisites. Each task entered the queue the moment its last prerequisite finished.", "Add one bad edge, report → clean (red). Now clean, features, train and report wait on each other. Kahn outputs only 3 of 7 tasks before the queue runs dry: output shorter than the number of nodes means a cycle."], cap: "The real dependency graph: a DAG (directed acyclic graph). Each box shows its starting in-degree and its position in Kahn's output. The red edge report → clean is the one that creates a cycle." },
      how: `<h4>Kahn's algorithm step by step</h4>
<ol><li>Build an adjacency list (task → tasks that depend on it) and the in-degree of every task.</li>
<li>Put every task with in-degree 0 in a queue.</li>
<li>Pop a task, append it to the output, and subtract 1 from the in-degree of each task that depends on it. Any task that reaches 0 joins the queue.</li>
<li>When the queue is empty: if the output has every task, it is a valid order; otherwise there is a cycle, and the tasks left with in-degree above 0 are on it or behind it.</li></ol>
<p>Each task is queued once and each edge is looked at once: O(V + E). A graph with directions and no cycles is called a <b>DAG</b> (directed acyclic graph); only DAGs have a topological order.</p>
<h4>The DFS version</h4>
<p>DFS gives a second method. Colour every node <b>white</b> (not started), <b>grey</b> (on the current DFS path) or <b>black</b> (finished, with everything after it). When a node finishes, append it to a list; reversed, that list is a topological order, because a node finishes only after everything that depends on it. If DFS ever reaches a <b>grey</b> node, it has come back to its own path: a cycle. Real run on the graph with the bad edge:</p>
<div class="tbl"><table><thead><tr><th>DFS event (with report → clean added)</th><th>Grey nodes: the current path</th></tr></thead><tbody><tr><td>enter fetch_matches</td><td><code>fetch_matches</code></td></tr><tr><td>enter clean</td><td><code>fetch_matches → clean</code></td></tr><tr><td>enter features</td><td><code>fetch_matches → clean → features</code></td></tr><tr><td>enter train</td><td><code>fetch_matches → clean → features → train</code></td></tr><tr><td>enter report</td><td><code>fetch_matches → clean → features → train → report</code></td></tr><tr><td>edge report → clean hits a grey node: cycle</td><td><code>fetch_matches → clean → features → train → report</code></td></tr></tbody></table></div>
<p>The grey path at that moment gives the cycle itself: <code>clean → features → train → report → clean</code>. That is the error message a user needs ("these four tasks depend on each other"), which Kahn's algorithm does not give you directly.</p>
<h4>How to recognise it</h4>
<p>"Prerequisites", "dependencies", "build order", "must happen before", "is the schedule possible", or ordering letters from a sorted alien dictionary. If the question asks for <i>an</i> order or whether one exists, it is a topological sort.</p>`,
      deep: `<h4>What interviewers probe</h4>
<p><b>Why not just a visited set?</b> Plain DFS with "visited means cycle" is wrong. In a <b>diamond</b>, a → b, a → c, b → d, c → d, node d is reached twice but there is no cycle. Only reaching a node that is still <i>on the current path</i> (grey) proves a cycle; reaching a finished (black) node is fine. The template includes this diamond as a test.</p>
<p><b>Edge direction.</b> In Course Schedule, the pair <code>[a, b]</code> means "take b before a", i.e. the edge is b → a. Getting it backwards gives the reverse order, which still passes a cycle check, so the bug hides until you return the order. Say the direction out loud before coding.</p>
<p><b>Is the order unique?</b> Only if the queue never holds more than one task at a time. In our run the queue held up to three tasks (the fetches), so other valid orders exist. To get the alphabetically smallest order, use a heap instead of a queue: O((V + E) log V).</p>
<p><b>Parallel scheduling.</b> Process Kahn's queue one whole level at a time: every task in a level can run in parallel, and the number of levels is the minimum number of rounds. The case study at the end of this module schedules an agent's tool plan this way.</p>
<p><b>Checking correctness.</b> A topological order is easy to verify: every edge u → v must have u earlier. The template checks every output this way and compares "exists / does not exist" with a brute force that tries all orderings, on 1,500 random graphs.</p>
<p><b>Recursion.</b> The DFS version is recursive; on a chain longer than about 1,000 tasks it hits Python's recursion limit (lesson 2). Kahn's algorithm is iterative by nature, so prefer it for large inputs.</p>
<h4>Peeling leaves: Minimum Height Trees</h4>
<p>Kahn's algorithm removes nodes with in-degree 0, layer by layer. The same idea on an undirected <b>tree</b> removes <b>leaves</b> (nodes with one neighbour) layer by layer. Minimum Height Trees (LeetCode 310) asks which nodes, used as the root, give the shortest tree. The answer is the <b>centre</b>: the middle 1 or 2 nodes of the longest path, which are exactly the nodes left after peeling. Real run, n = 6, edges 3–0, 3–1, 3–2, 3–4, 5–4:</p>
<div class="worked"><code>peel leaves [0, 1, 2, 5]</code><br><code>2 nodes left: roots [3, 4]   (BFS from every node agrees)</code></div>
<p>Peeling matched "BFS from every node and keep the smallest height" on 2,000 random trees. On a long, thin tree of 10,000 nodes it took 3.0 ms; BFS from every node, O(n²), took 10.6 s. There are never more than 2 answers, because a path has one middle node or two. It only works on trees: with a cycle, the cycle's nodes never become leaves.</p>
<h4>Euler paths: use every edge exactly once (Hierholzer)</h4>
<p>An <b>Eulerian path</b> uses every edge exactly once. Do not confuse it with a topological order (every node once, respecting edges) or a Hamiltonian path (every node once, which is NP-hard: no fast algorithm is known). In a directed graph whose edges are connected, it exists when every node has in-degree = out-degree, except that the start may have one extra outgoing edge and the end one extra incoming. In an undirected graph: zero or two nodes of odd degree.</p>
<p><b>Reconstruct Itinerary</b> (LeetCode 332) asks for the order of a pile of tickets, starting at JFK, using each once, smallest in alphabetical order. Always taking the smallest destination fails: from JFK it flies to KUL, a dead end, and strands the ticket to NRT. <b>Hierholzer's algorithm</b> fixes this in O(E log E): walk along unused edges (smallest first) with a stack; when stuck, the stuck airport must be the <b>end</b> of whatever remains, so move it to the route and back up. Reverse the route at the end. Real run on the trap case:</p>
<div class="worked"><code>tickets [['JFK','KUL'], ['JFK','NRT'], ['NRT','JFK']]</code><br><code>fly   stack ['JFK', 'KUL']</code><br><code>stuck at KUL -&gt; record it; route so far (reversed) ['KUL']</code><br><code>fly   stack ['JFK', 'NRT']</code><br><code>fly   stack ['JFK', 'NRT', 'JFK']</code><br><code>stuck at JFK, then NRT, then JFK -&gt; route (reversed) ['KUL', 'JFK', 'NRT', 'JFK']</code><br><code>itinerary: ['JFK', 'NRT', 'JFK', 'KUL']</code></div>
<p>It matched an exhaustive backtracking search on 2,000 random ticket sets and used every ticket once; 200,000 tickets took 170 ms. Euler paths are rare in interviews outside this problem; the same algorithm assembles DNA fragments (de Bruijn graphs) and plans routes that must cover every street.</p>
<h4>Bridges, cut vertices and strongly connected components</h4>
<p>A <b>bridge</b> is an edge whose removal disconnects the graph; a <b>cut vertex</b> (articulation point) is a node whose removal does. They are the single points of failure in a network. Removing each edge and re-running BFS costs O(E · (V + E)). <b>Tarjan's low-link method</b> finds all of them in one DFS. <code>disc[u]</code> is the time u was first visited; <code>low[u]</code> is the smallest <code>disc</code> reachable from u's subtree using tree edges down and at most one back edge (an edge to an already-visited node, other than the one you came in on). A tree edge u–v is a bridge when <code>low[v] &gt; disc[u]</code>: nothing under v can get back above it. A non-root u is a cut vertex when some child has <code>low[v] ≥ disc[u]</code>; the root is one when it has two or more DFS children. Real run on a stadium's corridors: Gate, Concourse and Shop form a loop, then Concourse–Tunnel and Tunnel–Pitch:</p>
<div class="tbl"><table><thead><tr><th>node</th><th>Gate</th><th>Concourse</th><th>Shop</th><th>Tunnel</th><th>Pitch</th></tr></thead><tbody><tr><td>disc</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><td>low</td><td>0</td><td>0</td><td>0</td><td>3</td><td>4</td></tr></tbody></table></div>
<p>Bridges: Concourse–Tunnel (low[Tunnel] 3 &gt; disc[Concourse] 1) and Tunnel–Pitch. Cut vertices: Concourse and Tunnel. The loop's nodes all reach back to Gate (low 0), so no edge in the loop is a bridge. Question 23 (Critical Connections) is the interview form, with an iterative version for 100,000 nodes.</p>
<p>In a directed graph the matching idea is a <b>strongly connected component</b> (SCC): a largest group of nodes in which every node can reach every other. <b>Kosaraju's algorithm</b> runs a DFS to record finishing order, then DFS on the reversed graph in reverse finishing order; each tree of the second pass is one SCC. Real run on 0→1→2→0, 2→3, 3⇄4, 4→5: <code>[[0, 1, 2], [3, 4], [5]]</code>. Collapsing every SCC to one node leaves a DAG you can topologically sort; that is how a build tool or package manager reports "these modules depend on each other in a cycle". Bridges and cut vertices matched remove-and-count, and SCCs matched a mutual-reachability table, on 2,000 random graphs. In AI-engineer loops, naming SCCs is usually enough; Critical Connections is the one that gets asked.</p>`,
      code: [{ t: "Kahn's algorithm and three-colour DFS, checked against trying every permutation (real output at the end)", lang: "Python", src: String.raw`import itertools
import random
from collections import defaultdict, deque


def kahn(nodes, edges):
    """edges are (before, after). Returns an order, or None if there is a cycle."""
    adj, indeg = defaultdict(list), {u: 0 for u in nodes}
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1
    q = deque(u for u in nodes if indeg[u] == 0)     # everything with no unmet prerequisite
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1                            # u is done: one fewer prerequisite for v
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == len(nodes) else None


WHITE, GREY, BLACK = 0, 1, 2                         # not started / on the current path / finished


def dfs_topo(nodes, edges):
    """Reverse post-order. Meeting a GREY node means we came back to our own path: a cycle."""
    adj = defaultdict(list)
    for u, v in edges:
        adj[u].append(v)
    colour, post = {u: WHITE for u in nodes}, []

    def visit(u):
        colour[u] = GREY
        for v in adj[u]:
            if colour[v] == GREY:
                return False
            if colour[v] == WHITE and not visit(v):
                return False
        colour[u] = BLACK
        post.append(u)                               # all of u's dependants are already in post
        return True

    for u in nodes:
        if colour[u] == WHITE and not visit(u):
            return None
    return post[::-1]


def valid(order, nodes, edges):
    pos = {u: i for i, u in enumerate(order)}
    return sorted(order) == sorted(nodes) and all(pos[u] < pos[v] for u, v in edges)


def has_order_brute(nodes, edges):                   # brute force: try every permutation
    return any(valid(p, nodes, edges) for p in itertools.permutations(nodes))


tasks = ["fetch_matches", "fetch_odds", "fetch_injuries", "clean", "features", "train", "report"]
deps = [("fetch_matches", "clean"), ("fetch_odds", "clean"), ("clean", "features"),
        ("fetch_injuries", "features"), ("features", "train"), ("train", "report"), ("clean", "report")]
order = kahn(tasks, deps)
assert valid(order, tasks, deps) and valid(dfs_topo(tasks, deps), tasks, deps)
assert kahn(tasks, deps + [("report", "clean")]) is None          # report -> clean closes a loop
assert dfs_topo(tasks, deps + [("report", "clean")]) is None
diamond = [("a", "b"), ("a", "c"), ("b", "d"), ("c", "d")]        # d is reached twice, but no cycle
assert kahn("abcd", diamond) and dfs_topo("abcd", diamond)
rng = random.Random(14)
for _ in range(1500):
    n = rng.randint(1, 6)
    nodes = list(range(n))
    es = list({(rng.randrange(n), rng.randrange(n)) for _ in range(rng.randint(0, 9))})
    expect = has_order_brute(nodes, es)
    for f in (kahn, dfs_topo):
        got = f(nodes, es)
        assert (got is not None) == expect and (got is None or valid(got, nodes, es))
print("order:", order)
print("fixed tests passed; 1500 random graphs: both methods agree with trying every permutation")

# Output when run:
# order: ['fetch_matches', 'fetch_odds', 'fetch_injuries', 'clean', 'features', 'train', 'report']
# fixed tests passed; 1500 random graphs: both methods agree with trying every permutation` },
        { t: "Minimum Height Trees by peeling leaves, checked against BFS from every node on 2,000 random trees, with timings (real output at the end)", lang: "Python", src: String.raw`import random
import time
from collections import deque


def min_height_roots(n, edges, log=False):
    """LeetCode 310. Peel leaves (degree 1) layer by layer, like Kahn's algorithm with
    degree instead of in-degree. The 1 or 2 nodes left last are the centres. O(n)."""
    if n <= 2:
        return list(range(n))
    adj = [set() for _ in range(n)]
    for a, b in edges:
        adj[a].add(b); adj[b].add(a)
    leaves = [u for u in range(n) if len(adj[u]) == 1]
    remaining = n
    while remaining > 2:
        if log:
            print("  peel leaves", leaves)
        remaining -= len(leaves)
        nxt = []
        for u in leaves:
            v = adj[u].pop()
            adj[v].discard(u)
            if len(adj[v]) == 1:
                nxt.append(v)
        leaves = nxt
    return sorted(leaves)


def brute(n, edges):                          # BFS from every node: O(n^2)
    adj = [[] for _ in range(n)]
    for a, b in edges:
        adj[a].append(b); adj[b].append(a)
    def height(s):
        d = [-1] * n; d[s] = 0; q = deque([s])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if d[v] < 0:
                    d[v] = d[u] + 1; q.append(v)
        return max(d)
    h = [height(s) for s in range(n)]
    return [u for u in range(n) if h[u] == min(h)]


if __name__ == "__main__":
    edges = [(3, 0), (3, 1), (3, 2), (3, 4), (5, 4)]
    print("n=6, edges", edges)
    print("  roots:", min_height_roots(6, edges, log=True), "| brute force:", brute(6, edges))
    rng = random.Random(13)
    for _ in range(2000):
        n = rng.randint(1, 30)
        es = [(i, rng.randrange(i)) for i in range(1, n)]
        assert min_height_roots(n, es) == brute(n, es), es
    print("2000 random trees: leaf peeling matches BFS from every node")
    for n in (2_000, 10_000):
        es = [(i, rng.randrange(max(0, i - 3), i)) for i in range(1, n)]   # long, thin trees
        t0 = time.perf_counter(); a = min_height_roots(n, es); t1 = time.perf_counter()
        b = brute(n, es); t2 = time.perf_counter()
        assert a == b
        print(f"n={n:,}: leaf peeling {1000*(t1-t0):.1f} ms | BFS from every node {1000*(t2-t1):,.0f} ms")` },
        { t: "Reconstruct Itinerary with Hierholzer's algorithm, checked against backtracking on 2,000 random ticket sets (real output at the end)", lang: "Python", src: String.raw`import random
import time
from collections import defaultdict


def itinerary(tickets, start="JFK"):
    """LeetCode 332, Hierholzer's algorithm. Use every ticket exactly once, smallest order first.
    Walk greedily; when stuck, the stuck airport is the END of what remains: record it and back up."""
    out = defaultdict(list)
    for a, b in sorted(tickets, reverse=True):
        out[a].append(b)                 # reverse-sorted, so pop() gives the smallest
    route, stack = [], [start]
    while stack:
        if out[stack[-1]]:
            stack.append(out[stack[-1]].pop())
        else:
            route.append(stack.pop())    # dead end: finished in post-order
    return route[::-1]


def itinerary_backtrack(tickets, start="JFK"):
    """Reference: try destinations in sorted order, undo on failure. Exponential in the worst case."""
    out = defaultdict(list)
    for a, b in sorted(tickets):
        out[a].append(b)
    used = {a: [False] * len(v) for a, v in out.items()}
    path = [start]

    def go():
        if len(path) == len(tickets) + 1:
            return True
        a = path[-1]
        for i, b in enumerate(out.get(a, [])):
            if not used[a][i]:
                used[a][i] = True; path.append(b)
                if go():
                    return True
                used[a][i] = False; path.pop()
        return False

    return path if go() else None


if __name__ == "__main__":
    t1 = [["JFK", "SFO"], ["JFK", "ATL"], ["SFO", "ATL"], ["ATL", "JFK"], ["ATL", "SFO"]]
    print("example", t1, "->", itinerary(t1))
    t2 = [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]]
    print("trap case", t2)
    out = defaultdict(list)
    for a, b in sorted(t2, reverse=True): out[a].append(b)
    route, stack = [], ["JFK"]
    while stack:
        if out[stack[-1]]:
            stack.append(out[stack[-1]].pop()); print("  fly   stack", stack)
        else:
            route.append(stack.pop()); print("  stuck at", route[-1], "-> record it; route so far (reversed)", route)
    print("itinerary:", route[::-1])

    rng = random.Random(10)
    airports = ["JFK", "ATL", "SFO", "LHR", "MUC", "NRT"]
    for _ in range(2000):
        k = rng.randint(1, 9)
        walk = ["JFK"]
        for _ in range(k):
            walk.append(rng.choice(airports))
        tickets = [[walk[i], walk[i + 1]] for i in range(k)]
        rng.shuffle(tickets)
        got = itinerary(tickets)
        assert got == itinerary_backtrack(tickets), tickets
        used = sorted([got[i], got[i + 1]] for i in range(len(got) - 1))
        assert used == sorted(tickets)               # every ticket exactly once
    print("2000 random ticket sets (1-9 tickets): Hierholzer = backtracking, every ticket used once")
    k = 200_000
    walk = ["JFK"] + [rng.choice(airports + [f"A{i}" for i in range(50)]) for _ in range(k)]
    tickets = [[walk[i], walk[i + 1]] for i in range(k)]
    t0 = time.perf_counter(); r = itinerary(tickets); t1 = time.perf_counter()
    assert len(r) == k + 1
    print(f"200,000 tickets: Hierholzer {1000*(t1-t0):.0f} ms")` },
        { t: "Bridges and cut vertices (Tarjan low-link) and SCCs (Kosaraju), checked against brute force on 2,000 random graphs (real output at the end)", lang: "Python", src: String.raw`import random
import sys
from collections import defaultdict

sys.setrecursionlimit(10_000)


def bridges_and_cut_vertices(n, edges):
    """Tarjan's low-link on an undirected graph, O(V + E).
    disc[u] = time u was first visited; low[u] = smallest disc reachable from u's subtree
    using tree edges down and at most one back edge up."""
    g = defaultdict(list)
    for i, (a, b) in enumerate(edges):
        g[a].append((b, i)); g[b].append((a, i))
    disc, low = [-1] * n, [0] * n
    bridges, cut = [], set()
    timer = 0

    def dfs(u, parent_edge):
        nonlocal timer
        disc[u] = low[u] = timer; timer += 1
        children = 0
        for v, ei in g[u]:
            if ei == parent_edge:
                continue                       # skip the edge we came in on (by id: parallel edges are fine)
            if disc[v] == -1:
                children += 1
                dfs(v, ei)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]:
                    bridges.append(tuple(sorted((u, v))))   # v's subtree cannot get above u-v
                if parent_edge is not None and low[v] >= disc[u]:
                    cut.add(u)                 # v's subtree cannot get above u
            else:
                low[u] = min(low[u], disc[v])  # back edge
        if parent_edge is None and children >= 2:
            cut.add(u)                         # the root is a cut vertex iff it has 2+ DFS children

    for s in range(n):
        if disc[s] == -1:
            dfs(s, None)
    return sorted(bridges), sorted(cut), disc, low


def components(n, edges, skip_edge=None, skip_node=None):
    p = list(range(n))
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]; x = p[x]
        return x
    for i, (a, b) in enumerate(edges):
        if i != skip_edge and skip_node not in (a, b):
            p[find(a)] = find(b)
    return len({find(x) for x in range(n) if x != skip_node})


def scc_kosaraju(n, directed):
    """Strongly connected components: pass 1 records finish order, pass 2 runs DFS on the
    reversed graph in reverse finish order; each DFS tree is one SCC. Iterative, O(V + E)."""
    g, rg = defaultdict(list), defaultdict(list)
    for a, b in directed:
        g[a].append(b); rg[b].append(a)
    seen, order = [False] * n, []
    for s in range(n):
        if seen[s]: continue
        seen[s] = True; stack = [(s, iter(g[s]))]
        while stack:
            u, it = stack[-1]
            v = next(it, None)
            if v is None:
                order.append(u); stack.pop()
            elif not seen[v]:
                seen[v] = True; stack.append((v, iter(g[v])))
    comp = [-1] * n; c = 0
    for s in reversed(order):
        if comp[s] != -1: continue
        comp[s] = c; stack = [s]
        while stack:
            u = stack.pop()
            for v in rg[u]:
                if comp[v] == -1:
                    comp[v] = c; stack.append(v)
        c += 1
    return comp


def scc_brute(n, directed):
    reach = [[i == j for j in range(n)] for i in range(n)]
    for a, b in directed: reach[a][b] = True
    for k in range(n):
        for i in range(n):
            if reach[i][k]:
                for j in range(n):
                    if reach[k][j]: reach[i][j] = True
    return [[reach[i][j] and reach[j][i] for j in range(n)] for i in range(n)]


if __name__ == "__main__":
    names = ["Gate", "Concourse", "Shop", "Tunnel", "Pitch"]
    edges = [(0, 1), (1, 2), (2, 0), (1, 3), (3, 4)]
    br, cut, disc, low = bridges_and_cut_vertices(5, edges)
    for u in range(5):
        print(f"  {names[u]:9} disc={disc[u]} low={low[u]}")
    print("bridges:", [(names[a], names[b]) for a, b in br], "| cut vertices:", [names[u] for u in cut])

    d = [(0, 1), (1, 2), (2, 0), (2, 3), (3, 4), (4, 3), (4, 5)]
    comp = scc_kosaraju(6, d)
    groups = defaultdict(list)
    for v, c in enumerate(comp): groups[c].append(v)
    print("SCCs of", d, "->", sorted(groups.values()))

    rng = random.Random(11)
    nb = nc = 0
    for _ in range(2000):
        n = rng.randint(1, 10)
        m = rng.randint(0, 14)
        es = [(rng.randrange(n), rng.randrange(n)) for _ in range(m)]
        es = [(a, b) for a, b in es if a != b]
        br, cut, _, _ = bridges_and_cut_vertices(n, es)
        base = components(n, es)
        want_br = sorted(tuple(sorted(es[i])) for i in range(len(es)) if components(n, es, skip_edge=i) > base)
        want_cut = [u for u in range(n) if components(n, es, skip_node=u) > base - (1 if all(u not in e for e in es) else 0)]
        assert br == want_br and cut == want_cut, (n, es)
        nb += len(br); nc += len(cut)
        dd = [(rng.randrange(n), rng.randrange(n)) for _ in range(rng.randint(0, 16))]
        comp = scc_kosaraju(n, dd); same = scc_brute(n, dd)
        assert all((comp[i] == comp[j]) == same[i][j] for i in range(n) for j in range(n))
    print(f"2000 random graphs: bridges ({nb}) and cut vertices ({nc}) match remove-and-count; SCCs match mutual reachability")` }],
      prod: `<p>Topological sorting runs inside tools you use every day: build systems (Make, Bazel) order compilation; package managers (pip, npm, Go modules) resolve install order; workflow engines (Airflow DAGs, CI pipelines) schedule jobs; spreadsheets recalculate cells; database migration tools order migrations. In AI engineering, an agent that writes a multi-step plan produces a dependency graph, and executing it safely means ordering it and rejecting plans with cycles (see AI Module 6, lesson 4: planning).</p>
<ul><li><b>Report the cycle, not just "error".</b> Return the grey path from the DFS version so the user can see which dependencies loop.</li>
<li><b>Validate before running.</b> Check for cycles and unknown task names when the graph is submitted, not halfway through a run.</li></ul>
<div class="say"><b>Say it in an interview:</b> "This is a topological sort. I'll compute in-degrees, start a queue with every node at zero, and each time I output a node I decrement its dependants, enqueueing any that hit zero. That's O(V + E). If the output is shorter than V there's a cycle. If they want the cycle itself I'd use DFS with white, grey and black colours: reaching a grey node means a back edge."</div>
<p><b>Next:</b> sometimes you do not care about order or paths at all, only "are these two in the same group?", asked many times while groups keep merging. Union-find answers that in almost O(1).</p>`,
      quiz: [
        { q: "Kahn's algorithm outputs 3 of 7 tasks and the queue is empty. What does that mean?", o: ["The algorithm has a bug", "There is a cycle: the remaining tasks never reached in-degree 0 because they wait on each other", "Three tasks were enough", "The graph is disconnected"], a: 1, why: "In our run, adding report → clean left clean, features, train and report stuck with non-zero in-degrees." },
        { q: "Why is 'DFS reached an already-visited node' not proof of a cycle in a directed graph?", o: ["It is always proof", "In a diamond a→b, a→c, b→d, c→d, node d is reached twice with no cycle; only reaching a node still on the current path (grey) proves one", "Because DFS is not used for directed graphs", "Because of recursion limits"], a: 1, why: "Black (finished) nodes can be reached by several paths. Grey means you have looped back to your own ancestor." },
        { q: "Course Schedule gives [a, b] meaning 'take b before a'. Which edge do you add?", o: ["a → b", "b → a", "both directions", "neither: count only in-degrees"], a: 1, why: "The edge points from the prerequisite to the course that needs it, so b → a, and a's in-degree goes up." },
        { q: "In Tarjan's method, tree edge u–v is a bridge exactly when…", o: ["low[v] < disc[u]", "low[v] > disc[u]", "disc[v] > disc[u]", "u has two children"], a: 1, why: "low[v] > disc[u] means nothing in v's subtree has a back edge to u or above, so removing u–v cuts the subtree off. In the stadium run, low[Tunnel] = 3 > disc[Concourse] = 1." },
        { q: "Why does greedy 'always fly to the alphabetically smallest destination' fail on tickets JFK→KUL, JFK→NRT, NRT→JFK?", o: ["It is too slow", "It flies to KUL first, a dead end, leaving two tickets unused", "Alphabetical order is not required", "It visits JFK twice"], a: 1, why: "Hierholzer's algorithm handles it: the dead end KUL must be the end of the itinerary, so it is recorded last-first and the walk continues with NRT. Result JFK, NRT, JFK, KUL." },
        { q: "Minimum Height Trees: how many roots can give the minimum height?", o: ["Always 1", "1 or 2", "Up to n/2", "Any number"], a: 1, why: "The best roots are the middle of the longest path, which has one middle node (odd number of nodes) or two (even). Peeling leaves stops when 2 or fewer remain." }
      ]
    },
    {
      t: "Union-find: merging groups in almost O(1)",
      zero: `<p>The last two lessons searched a graph. Sometimes you never need paths, only one question asked over and over while links keep arriving: <i>are these two in the same group?</i> Example: eight player records, numbered 0 to 7, come from different data feeds. Matching rules keep telling us "record a and record b are the same player". After each such link, which records belong together?</p>
<p><b>Union-find</b> (also called a disjoint-set union, DSU) answers this with one array. <code>parent[i]</code> points to another record in the same group, and following parents ends at the group's <b>root</b>, which names the group. <code>union(a, b)</code> joins two groups by pointing one root at the other. This is the real <code>parent</code> array after each step:</p>
<div class="tbl"><table><thead><tr><th>Operation</th><th>parent[0..7]</th><th>size[0..7] (read at roots)</th><th>Groups</th><th>Changed</th></tr></thead><tbody><tr><td><code>start</code></td><td><code>0 1 2 3 4 5 6 7</code></td><td><code>1 1 1 1 1 1 1 1</code></td><td>8</td><td></td></tr><tr><td><code>union(0,1)</code></td><td><code>0 0 2 3 4 5 6 7</code></td><td><code>2 1 1 1 1 1 1 1</code></td><td>7</td><td>1</td></tr><tr><td><code>union(2,3)</code></td><td><code>0 0 2 2 4 5 6 7</code></td><td><code>2 1 2 1 1 1 1 1</code></td><td>6</td><td>3</td></tr><tr><td><code>union(1,3)</code></td><td><code>0 0 0 2 4 5 6 7</code></td><td><code>4 1 2 1 1 1 1 1</code></td><td>5</td><td>2</td></tr><tr><td><code>union(4,5)</code></td><td><code>0 0 0 2 4 4 6 7</code></td><td><code>4 1 2 1 2 1 1 1</code></td><td>4</td><td>5</td></tr><tr><td><code>union(6,7)</code></td><td><code>0 0 0 2 4 4 6 6</code></td><td><code>4 1 2 1 2 1 2 1</code></td><td>3</td><td>7</td></tr><tr><td><code>union(5,7)</code></td><td><code>0 0 0 2 4 4 4 6</code></td><td><code>4 1 2 1 4 1 2 1</code></td><td>2</td><td>6</td></tr><tr><td><code>union(3,7)</code></td><td><code>0 0 0 0 0 4 4 4</code></td><td><code>8 1 2 1 4 1 2 1</code></td><td>1</td><td>3, 4, 7</td></tr><tr><td><code>find(5) → 0</code></td><td><code>0 0 0 0 0 0 4 4</code></td><td><code>8 1 2 1 4 1 2 1</code></td><td>1</td><td>5</td></tr></tbody></table></div>
<p>Read the <code>union(1, 3)</code> row: it found 1's root (0) and 3's root (2) and set <code>parent[2] = 0</code>. One write merged two groups of two. The <code>union(3, 7)</code> row merged the last two groups of four, and the <code>find</code> calls along the way also rewrote 3 and 7 to point straight at their roots. The final row shows <code>find(5)</code> doing the same for 5. After 7 unions there is 1 group of 8 records.</p>
<div class="callout key"><b>The idea in one line:</b> each group is a tree stored in a parent array; two records are in the same group exactly when they have the same root, and two tricks keep those trees almost flat.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 380" role="img" aria-label="Union-find parent array after each operation, and the trees before and after union(3, 7)"><g data-s="1"><text class="t-s" x="100" y="30">parent[0..7]</text><text class="t-s" x="113" y="44" text-anchor="middle">0</text><text class="t-s" x="141" y="44" text-anchor="middle">1</text><text class="t-s" x="169" y="44" text-anchor="middle">2</text><text class="t-s" x="197" y="44" text-anchor="middle">3</text><text class="t-s" x="225" y="44" text-anchor="middle">4</text><text class="t-s" x="253" y="44" text-anchor="middle">5</text><text class="t-s" x="281" y="44" text-anchor="middle">6</text><text class="t-s" x="309" y="44" text-anchor="middle">7</text><text class="t-m" x="20" y="67">start</text><rect class="n" x="100" y="52" width="26" height="22" rx="6"/><text class="t-b" x="113.0" y="69.0" text-anchor="middle">0</text><rect class="n" x="128" y="52" width="26" height="22" rx="6"/><text class="t-b" x="141.0" y="69.0" text-anchor="middle">1</text><rect class="n" x="156" y="52" width="26" height="22" rx="6"/><text class="t-b" x="169.0" y="69.0" text-anchor="middle">2</text><rect class="n" x="184" y="52" width="26" height="22" rx="6"/><text class="t-b" x="197.0" y="69.0" text-anchor="middle">3</text><rect class="n" x="212" y="52" width="26" height="22" rx="6"/><text class="t-b" x="225.0" y="69.0" text-anchor="middle">4</text><rect class="n" x="240" y="52" width="26" height="22" rx="6"/><text class="t-b" x="253.0" y="69.0" text-anchor="middle">5</text><rect class="n" x="268" y="52" width="26" height="22" rx="6"/><text class="t-b" x="281.0" y="69.0" text-anchor="middle">6</text><rect class="n" x="296" y="52" width="26" height="22" rx="6"/><text class="t-b" x="309.0" y="69.0" text-anchor="middle">7</text><text class="t-s" x="334" y="67">8 groups</text></g><g data-s="2"><text class="t-m" x="20" y="97">union(0,1)</text><rect class="n" x="100" y="82" width="26" height="22" rx="6"/><text class="t-b" x="113.0" y="99.0" text-anchor="middle">0</text><rect class="n-ok" x="128" y="82" width="26" height="22" rx="6"/><text class="t-b" x="141.0" y="99.0" text-anchor="middle">0</text><rect class="n" x="156" y="82" width="26" height="22" rx="6"/><text class="t-b" x="169.0" y="99.0" text-anchor="middle">2</text><rect class="n" x="184" y="82" width="26" height="22" rx="6"/><text class="t-b" x="197.0" y="99.0" text-anchor="middle">3</text><rect class="n" x="212" y="82" width="26" height="22" rx="6"/><text class="t-b" x="225.0" y="99.0" text-anchor="middle">4</text><rect class="n" x="240" y="82" width="26" height="22" rx="6"/><text class="t-b" x="253.0" y="99.0" text-anchor="middle">5</text><rect class="n" x="268" y="82" width="26" height="22" rx="6"/><text class="t-b" x="281.0" y="99.0" text-anchor="middle">6</text><rect class="n" x="296" y="82" width="26" height="22" rx="6"/><text class="t-b" x="309.0" y="99.0" text-anchor="middle">7</text><text class="t-s" x="334" y="97">7 groups</text><text class="t-m" x="20" y="127">union(2,3)</text><rect class="n" x="100" y="112" width="26" height="22" rx="6"/><text class="t-b" x="113.0" y="129.0" text-anchor="middle">0</text><rect class="n" x="128" y="112" width="26" height="22" rx="6"/><text class="t-b" x="141.0" y="129.0" text-anchor="middle">0</text><rect class="n" x="156" y="112" width="26" height="22" rx="6"/><text class="t-b" x="169.0" y="129.0" text-anchor="middle">2</text><rect class="n-ok" x="184" y="112" width="26" height="22" rx="6"/><text class="t-b" x="197.0" y="129.0" text-anchor="middle">2</text><rect class="n" x="212" y="112" width="26" height="22" rx="6"/><text class="t-b" x="225.0" y="129.0" text-anchor="middle">4</text><rect class="n" x="240" y="112" width="26" height="22" rx="6"/><text class="t-b" x="253.0" y="129.0" text-anchor="middle">5</text><rect class="n" x="268" y="112" width="26" height="22" rx="6"/><text class="t-b" x="281.0" y="129.0" text-anchor="middle">6</text><rect class="n" x="296" y="112" width="26" height="22" rx="6"/><text class="t-b" x="309.0" y="129.0" text-anchor="middle">7</text><text class="t-s" x="334" y="127">6 groups</text></g><g data-s="3"><text class="t-m" x="20" y="157">union(1,3)</text><rect class="n" x="100" y="142" width="26" height="22" rx="6"/><text class="t-b" x="113.0" y="159.0" text-anchor="middle">0</text><rect class="n" x="128" y="142" width="26" height="22" rx="6"/><text class="t-b" x="141.0" y="159.0" text-anchor="middle">0</text><rect class="n-ok" x="156" y="142" width="26" height="22" rx="6"/><text class="t-b" x="169.0" y="159.0" text-anchor="middle">0</text><rect class="n" x="184" y="142" width="26" height="22" rx="6"/><text class="t-b" x="197.0" y="159.0" text-anchor="middle">2</text><rect class="n" x="212" y="142" width="26" height="22" rx="6"/><text class="t-b" x="225.0" y="159.0" text-anchor="middle">4</text><rect class="n" x="240" y="142" width="26" height="22" rx="6"/><text class="t-b" x="253.0" y="159.0" text-anchor="middle">5</text><rect class="n" x="268" y="142" width="26" height="22" rx="6"/><text class="t-b" x="281.0" y="159.0" text-anchor="middle">6</text><rect class="n" x="296" y="142" width="26" height="22" rx="6"/><text class="t-b" x="309.0" y="159.0" text-anchor="middle">7</text><text class="t-s" x="334" y="157">5 groups</text></g><g data-s="4"><text class="t-m" x="20" y="187">union(4,5)</text><rect class="n" x="100" y="172" width="26" height="22" rx="6"/><text class="t-b" x="113.0" y="189.0" text-anchor="middle">0</text><rect class="n" x="128" y="172" width="26" height="22" rx="6"/><text class="t-b" x="141.0" y="189.0" text-anchor="middle">0</text><rect class="n" x="156" y="172" width="26" height="22" rx="6"/><text class="t-b" x="169.0" y="189.0" text-anchor="middle">0</text><rect class="n" x="184" y="172" width="26" height="22" rx="6"/><text class="t-b" x="197.0" y="189.0" text-anchor="middle">2</text><rect class="n" x="212" y="172" width="26" height="22" rx="6"/><text class="t-b" x="225.0" y="189.0" text-anchor="middle">4</text><rect class="n-ok" x="240" y="172" width="26" height="22" rx="6"/><text class="t-b" x="253.0" y="189.0" text-anchor="middle">4</text><rect class="n" x="268" y="172" width="26" height="22" rx="6"/><text class="t-b" x="281.0" y="189.0" text-anchor="middle">6</text><rect class="n" x="296" y="172" width="26" height="22" rx="6"/><text class="t-b" x="309.0" y="189.0" text-anchor="middle">7</text><text class="t-s" x="334" y="187">4 groups</text><text class="t-m" x="20" y="217">union(6,7)</text><rect class="n" x="100" y="202" width="26" height="22" rx="6"/><text class="t-b" x="113.0" y="219.0" text-anchor="middle">0</text><rect class="n" x="128" y="202" width="26" height="22" rx="6"/><text class="t-b" x="141.0" y="219.0" text-anchor="middle">0</text><rect class="n" x="156" y="202" width="26" height="22" rx="6"/><text class="t-b" x="169.0" y="219.0" text-anchor="middle">0</text><rect class="n" x="184" y="202" width="26" height="22" rx="6"/><text class="t-b" x="197.0" y="219.0" text-anchor="middle">2</text><rect class="n" x="212" y="202" width="26" height="22" rx="6"/><text class="t-b" x="225.0" y="219.0" text-anchor="middle">4</text><rect class="n" x="240" y="202" width="26" height="22" rx="6"/><text class="t-b" x="253.0" y="219.0" text-anchor="middle">4</text><rect class="n" x="268" y="202" width="26" height="22" rx="6"/><text class="t-b" x="281.0" y="219.0" text-anchor="middle">6</text><rect class="n-ok" x="296" y="202" width="26" height="22" rx="6"/><text class="t-b" x="309.0" y="219.0" text-anchor="middle">6</text><text class="t-s" x="334" y="217">3 groups</text></g><g data-s="5"><text class="t-m" x="20" y="247">union(5,7)</text><rect class="n" x="100" y="232" width="26" height="22" rx="6"/><text class="t-b" x="113.0" y="249.0" text-anchor="middle">0</text><rect class="n" x="128" y="232" width="26" height="22" rx="6"/><text class="t-b" x="141.0" y="249.0" text-anchor="middle">0</text><rect class="n" x="156" y="232" width="26" height="22" rx="6"/><text class="t-b" x="169.0" y="249.0" text-anchor="middle">0</text><rect class="n" x="184" y="232" width="26" height="22" rx="6"/><text class="t-b" x="197.0" y="249.0" text-anchor="middle">2</text><rect class="n" x="212" y="232" width="26" height="22" rx="6"/><text class="t-b" x="225.0" y="249.0" text-anchor="middle">4</text><rect class="n" x="240" y="232" width="26" height="22" rx="6"/><text class="t-b" x="253.0" y="249.0" text-anchor="middle">4</text><rect class="n-ok" x="268" y="232" width="26" height="22" rx="6"/><text class="t-b" x="281.0" y="249.0" text-anchor="middle">4</text><rect class="n" x="296" y="232" width="26" height="22" rx="6"/><text class="t-b" x="309.0" y="249.0" text-anchor="middle">6</text><text class="t-s" x="334" y="247">2 groups</text></g><g data-s="6"><text class="t-b" x="410" y="22">trees after union(5, 7)</text><path class="ar" d="M427.3 82.5 L449.2 53.5"/><path class="ar" d="M491.7 82.5 L469.8 53.5"/><path class="ar" d="M502.0 135.0 L502.0 113.0"/><path class="ar" d="M597.3 82.5 L619.2 53.5"/><path class="ar" d="M661.7 82.5 L639.8 53.5"/><path class="ar" d="M672.0 135.0 L672.0 113.0"/><rect class="n-ai" x="442.5" y="26" width="34" height="28" rx="8"/><text class="t-b" x="459.5" y="45" text-anchor="middle">0</text><rect class="n" x="400.0" y="82" width="34" height="28" rx="8"/><text class="t-b" x="417.0" y="101" text-anchor="middle">1</text><rect class="n" x="485.0" y="82" width="34" height="28" rx="8"/><text class="t-b" x="502.0" y="101" text-anchor="middle">2</text><rect class="n" x="485.0" y="138" width="34" height="28" rx="8"/><text class="t-b" x="502.0" y="157" text-anchor="middle">3</text><rect class="n-ai" x="612.5" y="26" width="34" height="28" rx="8"/><text class="t-b" x="629.5" y="45" text-anchor="middle">4</text><rect class="n" x="570.0" y="82" width="34" height="28" rx="8"/><text class="t-b" x="587.0" y="101" text-anchor="middle">5</text><rect class="n" x="655.0" y="82" width="34" height="28" rx="8"/><text class="t-b" x="672.0" y="101" text-anchor="middle">6</text><rect class="n" x="655.0" y="138" width="34" height="28" rx="8"/><text class="t-b" x="672.0" y="157" text-anchor="middle">7</text><text class="t-s" x="560" y="182" text-anchor="middle">two groups: roots 0 and 4, size 4 each</text></g><g data-s="7"><text class="t-m" x="20" y="277">union(3,7)</text><rect class="n" x="100" y="262" width="26" height="22" rx="6"/><text class="t-b" x="113.0" y="279.0" text-anchor="middle">0</text><rect class="n" x="128" y="262" width="26" height="22" rx="6"/><text class="t-b" x="141.0" y="279.0" text-anchor="middle">0</text><rect class="n" x="156" y="262" width="26" height="22" rx="6"/><text class="t-b" x="169.0" y="279.0" text-anchor="middle">0</text><rect class="n-ok" x="184" y="262" width="26" height="22" rx="6"/><text class="t-b" x="197.0" y="279.0" text-anchor="middle">0</text><rect class="n-ok" x="212" y="262" width="26" height="22" rx="6"/><text class="t-b" x="225.0" y="279.0" text-anchor="middle">0</text><rect class="n" x="240" y="262" width="26" height="22" rx="6"/><text class="t-b" x="253.0" y="279.0" text-anchor="middle">4</text><rect class="n" x="268" y="262" width="26" height="22" rx="6"/><text class="t-b" x="281.0" y="279.0" text-anchor="middle">4</text><rect class="n-ok" x="296" y="262" width="26" height="22" rx="6"/><text class="t-b" x="309.0" y="279.0" text-anchor="middle">4</text><text class="t-s" x="334" y="277">1 group</text><text class="t-b" x="580" y="222">after union(3, 7)</text><path class="ar" d="M427.1 267.6 L496.7 228.4"/><path class="ar" d="M479.3 262.5 L501.2 233.5"/><path class="ar" d="M521.5 259.5 L515.7 236.5"/><path class="ar" d="M623.4 269.2 L527.1 226.8"/><path class="ar" d="M594.4 320.1 L626.9 287.9"/><path class="ar" d="M639.0 315.0 L639.0 293.0"/><path class="ar" d="M683.6 320.1 L651.1 287.9"/><rect class="n-ai" x="494.5" y="206" width="34" height="28" rx="8"/><text class="t-b" x="511.5" y="225" text-anchor="middle">0</text><rect class="n" x="395.3" y="262" width="34" height="28" rx="8"/><text class="t-b" x="412.3" y="281" text-anchor="middle">1</text><rect class="n" x="452" y="262" width="34" height="28" rx="8"/><text class="t-b" x="469" y="281" text-anchor="middle">2</text><rect class="n-ok" x="508.70000000000005" y="262" width="34" height="28" rx="8"/><text class="t-b" x="525.7" y="281" text-anchor="middle">3</text><rect class="n-ok" x="622" y="262" width="34" height="28" rx="8"/><text class="t-b" x="639" y="281" text-anchor="middle">4</text><rect class="n" x="565.3" y="318" width="34" height="28" rx="8"/><text class="t-b" x="582.3" y="337" text-anchor="middle">5</text><rect class="n" x="622" y="318" width="34" height="28" rx="8"/><text class="t-b" x="639" y="337" text-anchor="middle">6</text><rect class="n-ok" x="678.7" y="318" width="34" height="28" rx="8"/><text class="t-b" x="695.7" y="337" text-anchor="middle">7</text><text class="t-s" x="560" y="368" text-anchor="middle">green: 4 hung under 0; 3 and 7 compressed by find()</text></g><g data-s="8"><text class="t-m" x="20" y="307">find(5)</text><rect class="n" x="100" y="292" width="26" height="22" rx="6"/><text class="t-b" x="113.0" y="309.0" text-anchor="middle">0</text><rect class="n" x="128" y="292" width="26" height="22" rx="6"/><text class="t-b" x="141.0" y="309.0" text-anchor="middle">0</text><rect class="n" x="156" y="292" width="26" height="22" rx="6"/><text class="t-b" x="169.0" y="309.0" text-anchor="middle">0</text><rect class="n" x="184" y="292" width="26" height="22" rx="6"/><text class="t-b" x="197.0" y="309.0" text-anchor="middle">0</text><rect class="n" x="212" y="292" width="26" height="22" rx="6"/><text class="t-b" x="225.0" y="309.0" text-anchor="middle">0</text><rect class="n-ok" x="240" y="292" width="26" height="22" rx="6"/><text class="t-b" x="253.0" y="309.0" text-anchor="middle">0</text><rect class="n" x="268" y="292" width="26" height="22" rx="6"/><text class="t-b" x="281.0" y="309.0" text-anchor="middle">4</text><rect class="n" x="296" y="292" width="26" height="22" rx="6"/><text class="t-b" x="309.0" y="309.0" text-anchor="middle">4</text><text class="t-s" x="334" y="307">1 group</text><rect class="n-ok" x="20" y="336" width="330" height="30" rx="8"/><text class="t-b" x="185" y="356" text-anchor="middle">after 7 unions: 1 group of 8 records</text></g></svg>`, steps: ["Eight player records, 0 to 7. parent[i] points to another record in the same group; at the start every record is its own parent, so there are 8 groups.", "union(0,1) sets parent[1] = 0 and union(2,3) sets parent[3] = 2. Green cells are the ones the operation changed. 6 groups left.", "union(1,3) finds 1's root (0) and 3's root (2) and sets parent[2] = 0. One write merged two groups of two.", "union(4,5) sets parent[5] = 4 and union(6,7) sets parent[7] = 6.", "union(5,7) joins the two groups of size 2 under root 4: parent[6] = 4. 2 groups left.", "The same array drawn as trees: arrows point from a record to its parent. Two groups, roots 0 and 4 (blue), size 4 each. 7 points at 6, 3 points at 2.", "union(3,7) hangs root 4 under root 0 (equal sizes). The find calls on the way also rewrote 3 and 7 to point straight at their roots: 3 → 0 and 7 → 4. Changed: 3, 4, 7.", "find(5) walks 5 → 4 → 0 and points 5 straight at 0 (path compression). After 7 unions there is 1 group of 8 records."], cap: "The real parent array after each union, and the trees it encodes before and after union(3, 7). Arrows point from a record to its parent; blue boxes are roots, green cells were just rewritten." },
      how: `<h4>The two operations</h4>
<p><b>find(x)</b>: follow <code>parent</code> until you reach a node that is its own parent; that is the root. <b>union(a, b)</b>: find both roots; if they are the same, a and b are already together (return False); otherwise make one root the parent of the other (return True).</p>
<h4>Trick 1: union by size</h4>
<p>Keep <code>size[root]</code>, the number of records in each group, and always hang the <b>smaller</b> tree under the larger one. In the trace, <code>union(5, 7)</code> joined two groups of size 2 and then <code>union(3, 7)</code> two groups of size 4. A record's depth can only grow when its tree is the smaller one, which at least doubles its group's size, so no tree gets deeper than log₂ n.</p>
<h4>Trick 2: path compression</h4>
<p>While <code>find(x)</code> walks to the root, point every node it passes directly at the root. The next <code>find</code> on any of them takes one step. In the figure, record 7 pointed at 6 before <code>union(3, 7)</code> and at 4 afterwards; record 3 pointed at 2 and now points at 0.</p>
<h4>How much do the tricks matter? Real timings</h4>
<p>The worst case for the naive version (no size rule, no compression) is a sequence of unions that builds one long chain, followed by a find on every element:</p>
<div class="tbl"><table><thead><tr><th>n elements (n − 1 unions, then n finds)</th><th>naive (no compression, no size rule)</th><th>compression + union by size</th><th>naive is slower by</th></tr></thead><tbody><tr><td>1,000</td><td>29.9 ms</td><td>0.46 ms</td><td>64×</td></tr><tr><td>10,000</td><td>2.8 s</td><td>3.9 ms</td><td>735×</td></tr><tr><td>100,000</td><td>337.3 s</td><td>34.7 ms</td><td>9731×</td></tr></tbody></table></div>
<p>At 100,000 elements the naive version took 337.3 s; with both tricks, 34.7 ms. Both versions give identical answers (the template checks this on 2,000 random sequences); only the tree shapes differ.</p>
<h4>How to recognise it</h4>
<p>Groups that only ever <b>merge</b>: "number of connected components", "are x and y connected", "accounts that share an email belong to one person", "which edge closes a cycle" (question 17), "islands appearing one cell at a time". If links are only added, never removed, and you mostly ask "same group?", reach for union-find.</p>`,
      deep: `<h4>What interviewers probe</h4>
<p><b>Complexity.</b> With both tricks, any sequence of m operations on n elements costs O(m · α(n)), where α is the inverse Ackermann function. α(n) grows so slowly that it is at most 4 for any n you could store, so in practice "almost O(1) per operation". With only one of the two tricks it is O(log n) per operation; with neither, O(n) as measured above.</p>
<p><b>Union-find versus BFS/DFS for components.</b> For a fixed graph, one BFS or DFS pass finds all components in O(V + E), same as union-find. Union-find wins when edges arrive over time and you must answer after each one: rerunning BFS each time would be O(E · (V + E)). It also needs no adjacency list, just the edge pairs.</p>
<p><b>What it cannot do.</b> It cannot split a group (no "un-union"), list a group's members cheaply (you scan all elements for the same root), or give the path between two elements. If you need deletions, rebuild or use a different structure.</p>
<p><b>Arbitrary keys.</b> For strings such as emails, keep a dict from key to index, or use dicts for <code>parent</code> and <code>size</code> directly.</p>
<p><b>Kruskal's minimum spanning tree</b> is the classic use of union-find; it has its own section below.</p>
<p><b>Iterative find.</b> The template's <code>find</code> uses two loops (find the root, then repoint the path) rather than recursion, so even the naive worst-case chain of 100,000 cannot hit the recursion limit.</p>
<h4>Kruskal's minimum spanning tree, run for real</h4>
<p>A <b>spanning tree</b> of a connected graph is a set of edges that connects every node with no cycle; it always has V − 1 edges. A <b>minimum spanning tree</b> (MST) is the spanning tree with the smallest total weight: the cheapest cabling that connects every stadium building, or the cheapest way to link every point. <b>Kruskal's algorithm:</b> sort the edges by weight; take each edge whose two ends are in different groups, and union the groups; skip an edge whose ends are already in one group, because it would close a cycle.</p>
<p><b>The problem.</b> Min Cost to Connect All Points (LeetCode 1584, NeetCode Advanced Graphs): points <code>(0, 0), (2, 2), (3, 10), (5, 2), (7, 0)</code>, where joining two points costs their Manhattan distance |x₁ − x₂| + |y₁ − y₂|. Every pair can be joined, so there are 10 edges. Real run:</p>
<div class="worked"><code>  edge 1-3 w=3: take, total 3</code><br><code>  edge 0-1 w=4: take, total 7</code><br><code>  edge 3-4 w=4: take, total 11</code><br><code>  edge 0-3 w=7: same group, skip (it would close a cycle)</code><br><code>  edge 0-4 w=7: same group, skip (it would close a cycle)</code><br><code>  edge 1-4 w=7: same group, skip (it would close a cycle)</code><br><code>  edge 1-2 w=9: take, total 20</code></div>
<p>Four edges for five points, total <b>20</b>; the loop stops as soon as V − 1 edges are taken.</p>
<p><b>Why greedy is right.</b> The <b>cut property</b>: split the nodes into any two sides; the cheapest edge crossing between the sides belongs to some MST (if a tree used a more expensive crossing edge instead, swapping it for the cheaper one would give a cheaper or equal tree). When Kruskal takes an edge, every cheaper edge has already been looked at, so it is the cheapest edge leaving its group: the cut property applies. The code checked Kruskal against trying every set of V − 1 edges on 1,000 random graphs with up to 7 nodes, including disconnected ones (it returns −1 when fewer than V − 1 edges can be taken).</p>
<p><b>Cost.</b> Sorting dominates: O(E log E). The union-find work is almost O(1) per edge. Measured on sparse graphs with about 4 edges per node: 15 ms for 10,000 nodes (39,999 edges) and 275 ms for 100,000 nodes (399,999 edges). Lesson 10 adds Prim's algorithm, the other standard MST method, and compares them on dense graphs; the file below already contains both.</p>
<p><b>MST is not shortest paths.</b> The MST minimises the total weight of the whole network; it does not give the shortest route between two points. In this example the direct edge from point 0 to point 4 costs 7, but the MST connects them through points 1 and 3: 4 + 3 + 4 = 11.</p>`,
      code: [{ t: "Union-find with path compression and union by size, checked against a naive DSU and brute-force labelling (real output at the end)", lang: "Python", src: String.raw`import random


class DSU:
    """Union-find with path compression and union by size. Near-O(1) amortised per operation."""

    def __init__(self, n):
        self.parent = list(range(n))           # every element starts as its own root
        self.size = [1] * n
        self.count = n                         # number of groups

    def find(self, x):
        root = x
        while self.parent[root] != root:
            root = self.parent[root]
        while self.parent[x] != root:          # path compression: point everything on the path at the root
            self.parent[x], x = root, self.parent[x]
        return root

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False                       # already together: this edge would close a cycle
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra                   # union by size: hang the smaller tree under the bigger
        self.size[ra] += self.size[rb]
        self.count -= 1
        return True


class NaiveDSU:
    """No compression, no size rule. Correct, but trees can become long chains."""

    def __init__(self, n):
        self.parent = list(range(n))

    def find(self, x):
        while self.parent[x] != x:
            x = self.parent[x]
        return x

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        self.parent[ra] = rb
        return True


def groups_brute(n, pairs):                    # brute force: label propagation until stable
    label = list(range(n))
    changed = True
    while changed:
        changed = False
        for a, b in pairs:
            m = min(label[a], label[b])
            if label[a] != m or label[b] != m:
                label[a] = label[b] = m
                changed = True
    return label


d = DSU(8)
for a, b in [(0, 1), (2, 3), (1, 3), (4, 5), (6, 7), (5, 7), (3, 7)]:
    assert d.union(a, b)
assert d.count == 1 and d.size[d.find(0)] == 8
assert not d.union(0, 7)                       # same group already
rng = random.Random(15)
for _ in range(2000):
    n = rng.randint(1, 15)
    pairs = [(rng.randrange(n), rng.randrange(n)) for _ in range(rng.randint(0, 20))]
    d, nv = DSU(n), NaiveDSU(n)
    for a, b in pairs:
        assert d.union(a, b) == nv.union(a, b)
    label = groups_brute(n, pairs)
    for a in range(n):
        for b in range(n):
            assert (d.find(a) == d.find(b)) == (label[a] == label[b]) == (nv.find(a) == nv.find(b))
    assert d.count == len(set(label))
print("fixed tests passed; 2000 random union sequences: same groups as the brute-force labelling")

# Output when run:
# fixed tests passed; 2000 random union sequences: same groups as the brute-force labelling` },
        { t: "Kruskal and Prim, checked against every spanning tree on 1,000 random small graphs, timed on sparse and dense graphs (real output in lessons 9 and 10)", lang: "Python", src: String.raw`import heapq
import random
import time
from itertools import combinations
from typing import List, Tuple

Edge = Tuple[int, int, int]          # (weight, u, v)


def kruskal(n: int, edges: List[Edge], trace: bool = False) -> int:
    """Sort edges by weight; add an edge if its ends are in different groups (union-find).
    O(E log E). Returns the total weight, or -1 if the graph is not connected."""
    parent, size = list(range(n)), [1] * n

    def find(x):
        root = x
        while parent[root] != root:
            root = parent[root]
        while parent[x] != root:
            parent[x], x = root, parent[x]
        return root

    total, used = 0, 0
    for w, u, v in sorted(edges):
        ru, rv = find(u), find(v)
        if ru == rv:
            if trace:
                print(f"  edge {u}-{v} w={w}: same group, skip (it would close a cycle)")
            continue
        if size[ru] < size[rv]:
            ru, rv = rv, ru
        parent[rv] = ru; size[ru] += size[rv]
        total += w; used += 1
        if trace:
            print(f"  edge {u}-{v} w={w}: take, total {total}")
        if used == n - 1:
            break
    return total if used == n - 1 else -1


def prim(n: int, edges: List[Edge], trace: bool = False) -> int:
    """Grow one tree from node 0; a min-heap holds the edges leaving the tree.
    Pop the cheapest; skip it if its far end is already in the tree (lazy deletion,
    as in Dijkstra). O(E log E)."""
    adj = [[] for _ in range(n)]
    for w, u, v in edges:
        adj[u].append((w, v)); adj[v].append((w, u))
    in_tree = [False] * n
    heap = [(0, 0, -1)]                       # (edge weight, node, from)
    total, count = 0, 0
    while heap and count < n:
        w, u, frm = heapq.heappop(heap)
        if in_tree[u]:
            continue
        in_tree[u] = True; total += w; count += 1
        if trace:
            print(f"  add node {u}" + (f" via edge {frm}-{u} w={w}" if frm >= 0 else " (start)") + f", total {total}")
        for wv, v in adj[u]:
            if not in_tree[v]:
                heapq.heappush(heap, (wv, v, u))
    return total if count == n else -1


def prim_dense(points: List[Tuple[int, int]]) -> int:
    """Prim without a heap for a COMPLETE graph given as points (Manhattan distance):
    keep best[v] = cheapest edge from the tree to v; each round scan all nodes. O(V^2), no edge list."""
    n = len(points)
    best = [float("inf")] * n
    best[0] = 0
    done = [False] * n
    total = 0
    for _ in range(n):
        u = min((i for i in range(n) if not done[i]), key=best.__getitem__)
        done[u] = True; total += best[u]
        ux, uy = points[u]
        for v in range(n):
            if not done[v]:
                d = abs(ux - points[v][0]) + abs(uy - points[v][1])
                if d < best[v]:
                    best[v] = d
    return total


def brute(n: int, edges: List[Edge]) -> int:
    """Try every set of n-1 edges; keep the cheapest one that connects everything."""
    best = -1
    for combo in combinations(edges, n - 1):
        p = list(range(n))
        def f(x):
            while p[x] != x:
                x = p[x]
            return x
        ok = True
        for _, u, v in combo:
            a, b = f(u), f(v)
            if a == b:
                ok = False; break
            p[a] = b
        if ok:
            s = sum(w for w, _, _ in combo)
            best = s if best < 0 else min(best, s)
    return best


def manhattan_edges(pts):
    return [(abs(a[0] - b[0]) + abs(a[1] - b[1]), i, j)
            for (i, a), (j, b) in combinations(enumerate(pts), 2)]


if __name__ == "__main__":
    pts = [(0, 0), (2, 2), (3, 10), (5, 2), (7, 0)]     # LeetCode 1584 example: answer 20
    E = manhattan_edges(pts)
    print("points:", pts, "->", len(E), "edges")
    print("Kruskal:")
    k = kruskal(len(pts), E, trace=True)
    print("Prim:")
    p = prim(len(pts), E, trace=True)
    assert k == p == prim_dense(pts) == 20
    assert kruskal(3, [(1, 0, 1)]) == -1 and prim(3, [(1, 0, 1)]) == -1
    rng = random.Random(6)
    trials = 1000
    for _ in range(trials):
        n = rng.randint(1, 7)
        pairs = list(combinations(range(n), 2))
        es = [(rng.randint(1, 9), u, v) for u, v in rng.sample(pairs, rng.randint(0, len(pairs)))]
        want = 0 if n == 1 else brute(n, es)
        assert kruskal(n, es) == prim(n, es) == want, (n, es)
    print(trials, "random graphs (n <= 7, some disconnected): Kruskal == Prim == brute force over all spanning trees")
    for _ in range(300):
        q = [(rng.randint(0, 50), rng.randint(0, 50)) for _ in range(rng.randint(1, 40))]
        assert kruskal(len(q), manhattan_edges(q)) == prim(len(q), manhattan_edges(q)) == prim_dense(q)
    print("300 random point sets: Kruskal == Prim (heap) == Prim (O(V^2) array)")

    print("timings:")
    # sparse: n nodes, a random spanning path plus extra random edges, about 4 edges per node
    for n in (10_000, 100_000):
        order = list(range(n)); rng.shuffle(order)
        es = [(rng.randint(1, 10**6), order[i], order[i + 1]) for i in range(n - 1)]
        es += [(rng.randint(1, 10**6), rng.randrange(n), rng.randrange(n)) for _ in range(3 * n)]
        t0 = time.perf_counter(); a = kruskal(n, es); t1 = time.perf_counter() - t0
        t0 = time.perf_counter(); b = prim(n, es); t2 = time.perf_counter() - t0
        assert a == b
        print(f"  sparse, V = {n:,}, E = {len(es):,}: Kruskal {t1*1e3:.0f} ms, Prim (heap) {t2*1e3:.0f} ms")
    # dense: complete graphs from points (Min Cost to Connect All Points)
    for n in (500, 1_000, 2_000):
        q = [(rng.randint(0, 10**6), rng.randint(0, 10**6)) for _ in range(n)]
        t0 = time.perf_counter(); es = manhattan_edges(q); tb = time.perf_counter() - t0
        t0 = time.perf_counter(); a = kruskal(n, es); t1 = time.perf_counter() - t0
        t0 = time.perf_counter(); b = prim(n, es); t2 = time.perf_counter() - t0
        t0 = time.perf_counter(); c = prim_dense(q); t3 = time.perf_counter() - t0
        assert a == b == c
        print(f"  dense, V = {n:,}, E = {len(es):,}: building the edge list {tb*1e3:.0f} ms, then Kruskal {t1*1e3:.0f} ms, "
              f"Prim (heap) {t2*1e3:.0f} ms; Prim O(V^2) array, no edge list: {t3*1e3:.0f} ms")` }],
      prod: `<p>The best-known production use is <b>entity resolution</b>: deciding which records from different sources describe the same real-world thing (a player, a customer, a company). Each matching rule produces pairs; union-find turns pairs into groups. The case study at the end of this module runs it on 13,506 synthetic records and shows a real failure: a few shared names merged unrelated players into one group of 156 records.</p>
<ul><li><b>Monitor group sizes.</b> Union-find is transitive: if a ~ b and b ~ c then a ~ c. One bad rule can chain thousands of records together. Alert when the largest group exceeds what is plausible.</li>
<li><b>Keep the evidence.</b> Store which rule produced each link, so a bad merge can be explained and undone by rebuilding without that rule.</li></ul>
<div class="say"><b>Say it in an interview:</b> "I'll keep a parent array and a size array. find follows parents to the root and compresses the path; union links the smaller root under the larger. That makes each operation nearly constant, inverse Ackermann. On a 100,000-element worst case my naive version took minutes and this one took milliseconds. I'd use it whenever groups only merge and I keep asking whether two items are connected."</div>
<p><b>Next:</b> BFS gave the fewest <i>edges</i>. When edges have different costs, such as walking minutes or network delays, the fewest edges is not the cheapest route. That needs Dijkstra's algorithm.</p>`,
      quiz: [
        { q: "union(1, 3) changed only parent[2]. Why not parent[1] or parent[3]?", o: ["It was a bug", "union links ROOTS: 1's root was 0 and 3's root was 2, so pointing 2 at 0 merges both whole groups with one write", "Because 2 is between 1 and 3", "Because of path compression"], a: 1, why: "Changing a root's parent moves its entire tree. That is why union is cheap." },
        { q: "Which two tricks make union-find nearly O(1) per operation?", o: ["Sorting and binary search", "Union by size (or rank) and path compression", "A heap and a hash map", "Recursion and memoisation"], a: 1, why: "Size keeps trees shallow; compression flattens paths you walk. In our worst case they turned minutes into milliseconds at n = 100,000." },
        { q: "Edges of a graph arrive one at a time and after each you must report the number of components. Best tool?", o: ["Run BFS after every edge", "Union-find: start with n components and subtract 1 for every union that returns True", "Topological sort", "Dijkstra"], a: 1, why: "Each union is nearly O(1); rerunning BFS after every edge costs O(V + E) each time." },
        { q: "Kruskal is processing edges in order of weight and reaches an edge whose two ends are already in the same union-find group. What does it do, and why?", o: ["Takes it, because it is the cheapest remaining edge", "Skips it: the two ends are already connected by cheaper edges, so this edge would only close a cycle", "Stops, because the tree is finished", "Unions the groups again"], a: 1, why: "In the run, edges 0-3, 0-4 and 1-4 (weight 7) were skipped for this reason. A spanning tree has no cycles, and the cut property guarantees that taking each cheapest edge that joins two different groups gives a minimum tree." }
      ]
    },
    {
      t: "Shortest paths: Dijkstra, 0-1 BFS, Bellman-Ford",
      zero: `<p>Lesson 7's BFS found the path with the fewest edges. Now each edge has a cost, its <b>weight</b>: minutes of walking, milliseconds of network delay. Our example is a directed graph of six points with these weighted edges: <code>S→A 4, S→B 1, B→A 2, A→C 1, B→C 5, C→T 3, B→D 8, D→T 1</code>. What is the cheapest route from S to T?</p>
<p>BFS says <code>S→A→C→T</code>: three edges, but cost 8. <b>Dijkstra's algorithm</b> works like BFS with the queue replaced by a min-heap (lesson 5) ordered by distance so far. It always expands the closest unfinished point next. Real run, with the heap after each pop:</p>
<div class="tbl"><table><thead><tr><th>Pop (dist, node)</th><th>Relaxed edges: neighbour old → new</th><th>Heap afterwards (sorted for reading)</th></tr></thead><tbody><tr><td><code>(0, S)</code></td><td>A: ∞ → 4; B: ∞ → 1</td><td><code>(1,B) (4,A)</code></td></tr><tr><td><code>(1, B)</code></td><td>A: 4 → 3; C: ∞ → 6; D: ∞ → 9</td><td><code>(3,A) (4,A) (6,C) (9,D)</code></td></tr><tr><td><code>(3, A)</code></td><td>C: 6 → 4</td><td><code>(4,A) (4,C) (6,C) (9,D)</code></td></tr><tr><td><code>(4, A)</code></td><td>stale (dist[A] is already 3): skip</td><td><code>(4,C) (6,C) (9,D)</code></td></tr><tr><td><code>(4, C)</code></td><td>T: ∞ → 7</td><td><code>(6,C) (7,T) (9,D)</code></td></tr><tr><td><code>(6, C)</code></td><td>stale (dist[C] is already 4): skip</td><td><code>(7,T) (9,D)</code></td></tr><tr><td><code>(7, T)</code></td><td>no improvement</td><td><code>(9,D)</code></td></tr><tr><td><code>(9, D)</code></td><td>no improvement</td><td><code>empty</code></td></tr></tbody></table></div>
<p>Three moments to notice. Popping B (distance 1) found a cheaper way to A: 1 + 2 = 3, better than the direct 4. The old entry <code>(4, A)</code> stayed in the heap and was skipped later as <b>stale</b>. The same happened to C. And T came out at distance 7 along <code>S→B→A→C→T</code>: four edges, but cheaper than BFS's three.</p>
<div class="callout key"><b>The idea in one line:</b> with non-negative weights, the closest point not yet finished cannot be improved later, so a min-heap that always pops the smallest distance settles every point in order of distance.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 446" role="img" aria-label="Weighted directed graph with Dijkstra's real run, the final distances and the shortest path from S to T"><g data-s="1"><path class="ar" d="M 88 145.2 L 198.5 86.7"/><path class="ar" d="M 88 176.5 L 198.6 241.5"/><path class="ar" d="M 230 242 L 230 92"/><path class="ar" d="M 258 77.4 L 388.1 111.6"/><path class="ar" d="M 254.4 242 L 392.4 140.4"/><path class="ar" d="M 448 128.9 L 608.2 179.9"/><path class="ar" d="M 258 262.9 L 388 276.6"/><path class="ar" d="M 448 268.5 L 608.3 203"/><rect class="n" x="133" y="104" width="24" height="20" rx="6"/><text class="t-m" x="145" y="119" text-anchor="middle">4</text><rect class="n" x="133" y="199" width="24" height="20" rx="6"/><text class="t-m" x="145" y="214" text-anchor="middle">1</text><rect class="n" x="218" y="154" width="24" height="20" rx="6"/><text class="t-m" x="230" y="169" text-anchor="middle">2</text><rect class="n" x="313" y="84" width="24" height="20" rx="6"/><text class="t-m" x="325" y="99" text-anchor="middle">1</text><rect class="n" x="313" y="179" width="24" height="20" rx="6"/><text class="t-m" x="325" y="194" text-anchor="middle">5</text><rect class="n" x="518" y="144" width="24" height="20" rx="6"/><text class="t-m" x="530" y="159" text-anchor="middle">3</text><rect class="n" x="313" y="259" width="24" height="20" rx="6"/><text class="t-m" x="325" y="274" text-anchor="middle">8</text><rect class="n" x="518" y="224" width="24" height="20" rx="6"/><text class="t-m" x="530" y="239" text-anchor="middle">1</text><rect class="n" x="32" y="142" width="56" height="36" rx="8"/><text class="t-b" x="60" y="165" text-anchor="middle">S</text><rect class="n" x="202" y="52" width="56" height="36" rx="8"/><text class="t-b" x="230" y="75" text-anchor="middle">A</text><rect class="n" x="202" y="242" width="56" height="36" rx="8"/><text class="t-b" x="230" y="265" text-anchor="middle">B</text><rect class="n" x="392" y="102" width="56" height="36" rx="8"/><text class="t-b" x="420" y="125" text-anchor="middle">C</text><rect class="n" x="392" y="262" width="56" height="36" rx="8"/><text class="t-b" x="420" y="285" text-anchor="middle">D</text><rect class="n" x="612" y="172" width="56" height="36" rx="8"/><text class="t-b" x="640" y="195" text-anchor="middle">T</text></g><g data-s="2"><path class="ar-w" d="M 88 145.2 L 198.5 86.7"/><path class="ar-w" d="M 258 77.4 L 388.1 111.6"/><path class="ar-w" d="M 448 128.9 L 608.2 179.9"/><rect class="n" x="133" y="104" width="24" height="20" rx="6"/><text class="t-m" x="145" y="119" text-anchor="middle">4</text><rect class="n" x="313" y="84" width="24" height="20" rx="6"/><text class="t-m" x="325" y="99" text-anchor="middle">1</text><rect class="n" x="518" y="144" width="24" height="20" rx="6"/><text class="t-m" x="530" y="159" text-anchor="middle">3</text><text class="t-s" x="700" y="24" text-anchor="end">BFS, fewest edges: S→A→C→T, cost 8</text></g><g data-s="3"><rect class="n-ai" x="32" y="142" width="56" height="36" rx="8"/><text class="t-b" x="60" y="165" text-anchor="middle">S</text><text class="t-n" x="60" y="198" text-anchor="middle">dist 0</text><text class="t-n" x="214" y="40" text-anchor="middle">dist 4</text><text class="t-n" x="230" y="298" text-anchor="middle">dist 1</text><text class="t-m" x="20" y="350">pop (0, S)</text><text class="t" x="170" y="350">A: ∞ → 4, B: ∞ → 1</text><text class="t-m" x="500" y="350">heap (1,B) (4,A)</text></g><g data-s="4"><rect class="n-ai" x="202" y="242" width="56" height="36" rx="8"/><text class="t-b" x="230" y="265" text-anchor="middle">B</text><text class="t-n" x="262" y="40" text-anchor="middle">→ 3</text><text class="t-n" x="474" y="100" text-anchor="middle">dist 6</text><text class="t-n" x="420" y="318" text-anchor="middle">dist 9</text><text class="t-m" x="20" y="370">pop (1, B)</text><text class="t" x="170" y="370">A: 4 → 3, C: ∞ → 6, D: ∞ → 9</text><text class="t-m" x="500" y="370">heap (3,A) (4,A) (6,C) (9,D)</text></g><g data-s="5"><rect class="n-ai" x="202" y="52" width="56" height="36" rx="8"/><text class="t-b" x="230" y="75" text-anchor="middle">A</text><text class="t-n" x="522" y="100" text-anchor="middle">→ 4</text><text class="t-m" x="20" y="390">pop (3, A)</text><text class="t" x="170" y="390">C: 6 → 4  ·  then (4, A) is stale: skip</text><text class="t-m" x="500" y="390">heap (4,C) (6,C) (9,D)</text></g><g data-s="6"><rect class="n-ai" x="392" y="102" width="56" height="36" rx="8"/><text class="t-b" x="420" y="125" text-anchor="middle">C</text><text class="t-n" x="640" y="228" text-anchor="middle">dist 7</text><text class="t-m" x="20" y="410">pop (4, C)</text><text class="t" x="170" y="410">T: ∞ → 7  ·  then (6, C) is stale: skip</text><text class="t-m" x="500" y="410">heap (7,T) (9,D)</text></g><g data-s="7"><text class="t-m" x="20" y="430">pop (7, T), (9, D)</text><text class="t" x="170" y="430">no improvement</text><text class="t-m" x="500" y="430">heap empty</text><path class="ar ln-ok" d="M 88 176.5 L 198.6 241.5"/><path class="ar ln-ok" d="M 230 242 L 230 92"/><path class="ar ln-ok" d="M 258 77.4 L 388.1 111.6"/><path class="ar ln-ok" d="M 448 128.9 L 608.2 179.9"/><rect class="n" x="133" y="199" width="24" height="20" rx="6"/><text class="t-m" x="145" y="214" text-anchor="middle">1</text><rect class="n" x="218" y="154" width="24" height="20" rx="6"/><text class="t-m" x="230" y="169" text-anchor="middle">2</text><rect class="n" x="313" y="84" width="24" height="20" rx="6"/><text class="t-m" x="325" y="99" text-anchor="middle">1</text><rect class="n" x="518" y="144" width="24" height="20" rx="6"/><text class="t-m" x="530" y="159" text-anchor="middle">3</text><rect class="n-ok" x="32" y="142" width="56" height="36" rx="8"/><text class="t-b" x="60" y="165" text-anchor="middle">S</text><rect class="n-ok" x="202" y="242" width="56" height="36" rx="8"/><text class="t-b" x="230" y="265" text-anchor="middle">B</text><rect class="n-ok" x="202" y="52" width="56" height="36" rx="8"/><text class="t-b" x="230" y="75" text-anchor="middle">A</text><rect class="n-ok" x="392" y="102" width="56" height="36" rx="8"/><text class="t-b" x="420" y="125" text-anchor="middle">C</text><rect class="n-ok" x="612" y="172" width="56" height="36" rx="8"/><text class="t-b" x="640" y="195" text-anchor="middle">T</text><rect class="n-ai" x="392" y="262" width="56" height="36" rx="8"/><text class="t-b" x="420" y="285" text-anchor="middle">D</text><text class="t-b" x="700" y="40" text-anchor="end">Dijkstra: S→B→A→C→T, cost 7</text></g></svg>`, steps: ["A directed graph of six points; each edge has a weight, its cost: S→A 4, S→B 1, B→A 2, A→C 1, B→C 5, C→T 3, B→D 8, D→T 1. What is the cheapest route from S to T?", "BFS from lesson 7 counts edges, so it picks S→A→C→T (red): three edges, but cost 4 + 1 + 3 = 8.", "Dijkstra keeps a min-heap ordered by distance so far. Pop (0, S) and relax its edges: A becomes 4, B becomes 1.", "Pop the closest, (1, B). Through B, A costs 1 + 2 = 3, better than the direct 4. C becomes 6 and D 9.", "Pop (3, A): C improves from 6 to 3 + 1 = 4. The old entry (4, A) is still in the heap; when it surfaces it is stale (dist[A] is already 3) and skipped.", "Pop (4, C): T becomes 4 + 3 = 7. The stale (6, C) is skipped.", "(7, T) and (9, D) improve nothing, and the heap is empty. The shortest path is S→B→A→C→T (green): four edges, cost 7, cheaper than BFS's 8."], cap: "The real weighted graph and Dijkstra's run: every point is settled in order of distance. Green: the shortest path S→B→A→C→T, cost 7. Red: BFS's choice S→A→C→T, cost 8." },
      how: `<h4>Dijkstra step by step</h4>
<ol><li><code>dist[S] = 0</code>; push <code>(0, S)</code>.</li>
<li>Pop the smallest <code>(d, u)</code>. If <code>d &gt; dist[u]</code>, this entry is stale: skip it.</li>
<li>For each edge u → v with weight w: if <code>d + w &lt; dist[v]</code>, set <code>dist[v] = d + w</code>, record <code>parent[v] = u</code>, and push <code>(d + w, v)</code>. This update is called <b>relaxing</b> the edge.</li>
<li>Repeat until the heap is empty. To rebuild a path, follow <code>parent</code> back from the target.</li></ol>
<p>Instead of finding and lowering an existing heap entry (Python's <code>heapq</code> cannot), we push a new one and ignore the old one when it surfaces. This is <b>lazy deletion</b>. The heap can hold up to E entries, so the cost is O((V + E) log V).</p>
<h4>Why negative weights break it</h4>
<p>The algorithm assumes that once a point is popped at distance d, nothing can reach it more cheaply later. A negative edge breaks this. Real run on S→A 2, S→B 5, B→A −4, A→C 1, using the textbook version that finalises each point once:</p>
<div class="tbl"><table><thead><tr><th>Method</th><th>A</th><th>B</th><th>C</th></tr></thead><tbody>
<tr><td>Dijkstra (finalise once)</td><td>2</td><td>5</td><td><b>3</b></td></tr>
<tr><td>Bellman-Ford</td><td>1</td><td>5</td><td><b>2</b></td></tr>
</tbody></table></div>
<p>Dijkstra finalised A at 2 before it ever looked at B, so it never learned that S→B→A costs 1, and C came out wrong.</p>
<h4>Bellman-Ford: slower, but handles negative weights</h4>
<p>Relax <i>every</i> edge, V − 1 times. A shortest path has at most V − 1 edges, and each round fixes at least one more edge of it. If a further round still improves something, there is a <b>negative cycle</b> (a loop whose total weight is below zero, so "cheapest" is undefined), and the template raises an error. Cost: O(V · E).</p>
<h4>0-1 BFS: when weights are only 0 or 1</h4>
<p>Use a deque instead of a heap: push the neighbour to the <i>front</i> if the edge costs 0 and to the back if it costs 1. The deque stays sorted by distance, giving O(V + E). Example: a grid where moving along an arrow is free and changing direction costs 1.</p>
<h4>Choosing</h4>
<p>All weights equal: BFS. Weights 0 or 1: 0-1 BFS. Non-negative weights: Dijkstra. Negative weights: Bellman-Ford. All pairs on a small graph (a few hundred points): Floyd-Warshall, three nested loops, O(V³); the template uses it as the brute-force check.</p>`,
      deep: `<h4>What interviewers probe</h4>
<p><b>Why the heap matters: real timings.</b> The original Dijkstra scans an array for the closest unfinished point, O(V²). On sparse random graphs with about 4 edges per point:</p>
<div class="tbl"><table><thead><tr><th>Nodes</th><th>Edges</th><th>Dijkstra, scan an array for the minimum: O(V²)</th><th>Dijkstra with heapq: O(E log V)</th><th>array is slower by</th></tr></thead><tbody><tr><td>1,000</td><td>3,999</td><td>96.0 ms</td><td>2.1 ms</td><td>46×</td></tr><tr><td>10,000</td><td>39,999</td><td>8.1 s</td><td>41.1 ms</td><td>198×</td></tr><tr><td>100,000</td><td>399,999</td><td>not run</td><td>596 ms</td><td>–</td></tr></tbody></table></div>
<p>At 10,000 points the array scan took 8.1 s and the heap 41.1 ms. We did not run the array version at 100,000 points: at O(V²) it would take about 100 times longer. On a very dense graph (E close to V²) the array version can win, since it avoids heap overhead.</p>
<p><b>Stopping early.</b> If you only need the distance to one target, return when the target is popped (not when it is first pushed: a cheaper path may still be in the heap).</p>
<p><b>Variants that are still Dijkstra.</b> "Path with maximum probability" multiplies probabilities and uses a max-heap. "Minimise the largest edge on the path" replaces <code>d + w</code> with <code>max(d, w)</code>. "Cheapest flight within k stops" adds the number of stops to the state, so a point becomes a (city, stops) pair.</p>
<p><b>A*.</b> On maps, adding an estimate of the remaining distance (such as straight-line distance) to the heap priority steers the search toward the target and explores far fewer points. The estimate must never overestimate, or the result can be wrong. The last section of this lesson measures both claims.</p>
<p><b>Minimum spanning tree versus shortest path.</b> A shortest-path tree minimises each point's distance from one source; a minimum spanning tree (lesson 9, Kruskal) minimises the total weight of edges connecting everything. Different questions, different answers on the same graph.</p>
<h4>Prim's algorithm: Dijkstra's loop with a different priority</h4>
<p><b>Prim's algorithm</b> builds a minimum spanning tree (lesson 9) by growing one tree from any start node. A min-heap holds the edges leaving the tree; pop the cheapest, and if its far end is not yet in the tree, add that node and push its edges. It is Dijkstra's loop with one change: the heap priority is the <b>edge weight w</b>, not the distance from the source d + w. The same lazy deletion applies (skip a popped node that is already in the tree). Real run on the five points from lesson 9:</p>
<div class="worked"><code>  add node 0 (start), total 0</code><br><code>  add node 1 via edge 0-1 w=4, total 4</code><br><code>  add node 3 via edge 1-3 w=3, total 7</code><br><code>  add node 4 via edge 3-4 w=4, total 11</code><br><code>  add node 2 via edge 1-2 w=9, total 20</code></div>
<p>Same total, 20, and the same four edges that Kruskal took, found in a different order. Each step is the cut property with the cut "tree versus the rest". Kruskal, heap Prim and an array-based Prim agreed on 1,000 random small graphs (checked against every spanning tree) and 300 random point sets.</p>
<p><b>Which one to use: measured</b> (both are in the lesson 9 file):</p>
<div class="tbl"><table><thead><tr><th>graph</th><th>Kruskal</th><th>Prim, heap</th><th>Prim, O(V²) array</th></tr></thead><tbody><tr><td>sparse, 10,000 nodes, 39,999 edges</td><td>15 ms</td><td>35 ms</td><td>not run</td></tr><tr><td>sparse, 100,000 nodes, 399,999 edges</td><td>275 ms</td><td>1,062 ms</td><td>not run</td></tr><tr><td>complete, 500 points, 124,750 edges</td><td>27 ms + 31 ms to build the edges</td><td>44 ms + 31 ms</td><td>20 ms</td></tr><tr><td>complete, 1,000 points, 499,500 edges</td><td>158 ms + 61 ms</td><td>257 ms + 61 ms</td><td>84 ms</td></tr><tr><td>complete, 2,000 points, 1,999,000 edges</td><td>866 ms + 259 ms</td><td>1,104 ms + 259 ms</td><td>365 ms</td></tr></tbody></table></div>
<p>On sparse graphs given as an edge list, Kruskal was the fastest here (Python's sort is C code). On complete graphs such as "connect all points", the array version of Prim wins: it keeps <code>best[v]</code>, the cheapest link from the tree to each outside node, and scans all nodes each round. That is O(V²) time and O(V) memory, with no edge list at all, while the edge list alone has V(V − 1)/2 entries. For 1,000 points, the problem's maximum, question 22's version took 80 ms against 255 ms for Kruskal.</p>
<p><b>The short version to say:</b> "Kruskal sorts edges and uses union-find: O(E log E), natural when I'm given an edge list. Prim grows one tree with a heap: O(E log V), or O(V²) with a plain array, which is best for complete graphs because E is about V²/2."</p>
<h4>A*: Dijkstra with a sense of direction</h4>
<p><b>A*</b> pops the node with the smallest <b>g + h</b>, where g is the distance so far (Dijkstra's priority) and h is an estimate of the distance still to go. With h = 0 it is Dijkstra. If h never overestimates (it is <b>admissible</b>), the first time the goal is popped its distance is the shortest. On a grid with four directions and steps of cost 1, the Manhattan distance |Δrow| + |Δcol| is admissible; on a road map, straight-line distance divided by the top speed is. Real run on a 9 × 20 grid with walls (<code>#</code>), from S to G; <code>o</code> marks every cell the search took off the heap:</p>
<div class="worked"><code>Dijkstra: path length 19, cells expanded 125</code><br><code>#ooooooooooo#oo....#</code><br><code>oo#o#o#oooooooo#..##</code><br><code>oo#oooo#o#o#o#o#o...</code><br><code>ooo#oooo##oo#ooooo..</code><br><code>oSoooo#ooooooo###oG.</code><br><code>ooooooooooooooooooo.</code><br><code>ooooo#oo#oooooooo#.#</code><br><code>o#oooooooo#ooooo#...</code><br><code>#oooooo#oo#oo#oo....</code><br><br><code>A*: path length 19, cells expanded 30</code><br><code>#...........#......#</code><br><code>..#.#.#........#..##</code><br><code>..#....#.#.#.#.#....</code><br><code>...#.ooo##..#.......</code><br><code>.Soooo#ooooooo###oG.</code><br><code>.....ooooooooooooo..</code><br><code>.....#..#........#.#</code><br><code>.#........#.....#...</code><br><code>#......#..#..#......</code></div>
<p>Dijkstra spreads out in every direction; A* runs along the corridor towards G. On 300 random 80 × 80 grids with 25% walls, both found the same path length every time, and the median number of cells expanded was <b>2,490 for Dijkstra and 183 for A*</b> (median ratio 10.9×). With an estimate that overestimates, 3 × Manhattan, A* returned a longer-than-shortest path on 133 of 300 grids: faster, but wrong.</p>
<p><b>One detail that matters on grids:</b> many cells tie on g + h. Breaking ties towards the larger g (the cell further along) avoids expanding a whole plateau of equal cells; the code stores −g as the second item of each heap entry. <b>Use A* when</b> there is one known target and a cheap, admissible estimate: maps, game grids, the ride-matching ETA case in Core 5. <b>Use Dijkstra when</b> you need distances to every node, or no good estimate exists.</p>`,
      code: [{ t: "Dijkstra with path rebuild, Bellman-Ford with negative-cycle check, 0-1 BFS; all checked against Floyd-Warshall on 1,000 random graphs (real output at the end)", lang: "Python", src: String.raw`import heapq
import random
from collections import deque


def dijkstra(adj, src):
    """adj[u] = [(v, w), ...] with w >= 0. Returns (dist, parent). O((V + E) log V)."""
    dist, parent = {src: 0}, {src: None}
    heap = [(0, src)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue                                 # stale entry: u was already reached more cheaply
        for v, w in adj.get(u, []):
            nd = d + w
            if nd < dist.get(v, float("inf")):
                dist[v], parent[v] = nd, u
                heapq.heappush(heap, (nd, v))        # push a new entry instead of updating the old one
    return dist, parent


def path_to(parent, t):                              # walk parents back from the target
    if t not in parent:
        return None
    out = []
    while t is not None:
        out.append(t)
        t = parent[t]
    return out[::-1]


def bellman_ford(nodes, edges, src):
    """Works with negative weights. V-1 rounds of relaxing every edge; one more round that still improves = negative cycle."""
    dist = {u: float("inf") for u in nodes}
    dist[src] = 0
    for _ in range(len(nodes) - 1):
        for u, v, w in edges:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    if any(dist[u] + w < dist[v] for u, v, w in edges):
        raise ValueError("negative cycle reachable from source")
    return {u: d for u, d in dist.items() if d < float("inf")}


def zero_one_bfs(adj, src):
    """Weights are only 0 or 1: a deque replaces the heap. 0-edges go to the front, 1-edges to the back. O(V + E)."""
    dist, dq = {src: 0}, deque([src])
    while dq:
        u = dq.popleft()
        for v, w in adj.get(u, []):
            nd = dist[u] + w
            if nd < dist.get(v, float("inf")):
                dist[v] = nd
                dq.appendleft(v) if w == 0 else dq.append(v)
    return dist


def floyd_brute(nodes, edges):                       # brute force: all pairs, O(V^3)
    INF = float("inf")
    d = {u: {v: (0 if u == v else INF) for v in nodes} for u in nodes}
    for u, v, w in edges:
        d[u][v] = min(d[u][v], w)
    for k in nodes:
        for i in nodes:
            for j in nodes:
                if d[i][k] + d[k][j] < d[i][j]:
                    d[i][j] = d[i][k] + d[k][j]
    return d


def to_adj(edges):
    adj = {}
    for u, v, w in edges:
        adj.setdefault(u, []).append((v, w))
    return adj


E = [("S", "A", 4), ("S", "B", 1), ("B", "A", 2), ("A", "C", 1), ("B", "C", 5), ("C", "T", 3), ("B", "D", 8), ("D", "T", 1)]
dist, parent = dijkstra(to_adj(E), "S")
assert dist == {"S": 0, "A": 3, "B": 1, "C": 4, "T": 7, "D": 9} and path_to(parent, "T") == ["S", "B", "A", "C", "T"]
neg = [("S", "A", 2), ("S", "B", 5), ("B", "A", -4), ("A", "C", 1)]
assert bellman_ford("SABC", neg, "S") == {"S": 0, "A": 1, "B": 5, "C": 2}
try:
    bellman_ford("XY", [("X", "Y", 1), ("Y", "X", -2)], "X")
    raise AssertionError("missed the negative cycle")
except ValueError:
    pass
rng = random.Random(16)
for _ in range(1000):
    n = rng.randint(1, 8)
    nodes = list(range(n))
    es = [(rng.randrange(n), rng.randrange(n), rng.randint(0, 9)) for _ in range(rng.randint(0, 20))]
    fw = floyd_brute(nodes, es)
    want = {v: fw[0][v] for v in nodes if fw[0][v] < float("inf")}
    assert dijkstra(to_adj(es), 0)[0] == want == bellman_ford(nodes, es, 0)
    es01 = [(u, v, w % 2) for u, v, w in es]
    fw01 = floyd_brute(nodes, es01)
    assert zero_one_bfs(to_adj(es01), 0) == {v: fw01[0][v] for v in nodes if fw01[0][v] < float("inf")}
print("fixed tests passed; 1000 random graphs: Dijkstra, Bellman-Ford and 0-1 BFS match Floyd-Warshall")

# Output when run:
# fixed tests passed; 1000 random graphs: Dijkstra, Bellman-Ford and 0-1 BFS match Floyd-Warshall` },
        { t: "A* versus Dijkstra on grids: cells expanded, equal path lengths on 300 random grids, and what an overestimating heuristic does (real output at the end)", lang: "Python", src: String.raw`import heapq
import random
import statistics


def search(grid, start, goal, use_heuristic):
    """Grid shortest path, 4 directions, every step costs 1.
    use_heuristic=False: Dijkstra (priority = distance so far g).
    use_heuristic=True:  A* (priority = g + h, h = Manhattan distance to the goal)."""
    R, C = len(grid), len(grid[0])
    h = (lambda r, c: abs(r - goal[0]) + abs(c - goal[1])) if use_heuristic else (lambda r, c: 0)
    g = {start: 0}
    heap = [(h(*start), 0, start)]        # (priority, -g, cell): on equal priority, prefer the deeper cell
    done = set()
    while heap:
        f, negd, (r, c) = heapq.heappop(heap)
        d = -negd
        if (r, c) in done:
            continue                      # stale entry (lazy deletion, as in Dijkstra)
        done.add((r, c))
        if (r, c) == goal:
            return d, done
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] != "#":
                nd = d + 1
                if nd < g.get((nr, nc), 1 << 60):
                    g[(nr, nc)] = nd
                    heapq.heappush(heap, (nd + h(nr, nc), -nd, (nr, nc)))
    return -1, done


def make_grid(rng, R, C, p):
    return [["#" if rng.random() < p else "." for _ in range(C)] for _ in range(R)]


if __name__ == "__main__":
    rng = random.Random(14)
    grid = make_grid(rng, 9, 20, 0.2)
    s, t = (4, 1), (4, 18)
    grid[4][1] = grid[4][18] = "."
    for use_h, name in ((False, "Dijkstra"), (True, "A*")):
        d, done = search(grid, s, t, use_h)
        print(f"{name}: path length {d}, cells expanded {len(done)}")
        for r in range(9):
            print("   " + "".join("S" if (r, c) == s else "G" if (r, c) == t else grid[r][c] if grid[r][c] == "#" or (r, c) not in done else "o" for c in range(20)))
    ok, rd, ra = 0, [], []
    for _ in range(300):
        grid = make_grid(rng, 80, 80, 0.25)
        s = (rng.randrange(80), rng.randrange(80)); t = (rng.randrange(80), rng.randrange(80))
        grid[s[0]][s[1]] = grid[t[0]][t[1]] = "."
        d1, e1 = search(grid, s, t, False)
        d2, e2 = search(grid, s, t, True)
        assert d1 == d2
        if d1 > 0:
            ok += 1; rd.append(len(e1)); ra.append(len(e2))
    print(f"300 random 80x80 grids, 25% walls ({ok} with a path): same path length every time")
    print(f"cells expanded, median: Dijkstra {statistics.median(rd):.0f} | A* {statistics.median(ra):.0f} | median ratio {statistics.median([a / b for a, b in zip(rd, ra)]):.1f}x")
    # an overestimating heuristic (3 x Manhattan) is faster but can return a longer path
    wrong = 0
    for _ in range(300):
        grid = make_grid(rng, 40, 40, 0.3)
        s, t = (0, 0), (39, 39); grid[0][0] = grid[39][39] = "."
        d1, _ = search(grid, s, t, False)
        R, C = 40, 40
        g = {s: 0}; heap = [(0, 0, s)]; done = set(); d3 = -1
        while heap:
            f, d, (r, c) = heapq.heappop(heap)
            if (r, c) in done: continue
            done.add((r, c))
            if (r, c) == t: d3 = d; break
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] != "#" and d + 1 < g.get((nr, nc), 1 << 60):
                    g[(nr, nc)] = d + 1
                    heapq.heappush(heap, (d + 1 + 3 * (abs(nr - 39) + abs(nc - 39)), d + 1, (nr, nc)))
        wrong += d1 > 0 and d3 > d1
    print(f"heuristic = 3 x Manhattan (overestimates) on 300 grids: returned a longer-than-shortest path {wrong} times")` }],
      prod: `<p>Shortest paths run maps and ride-hailing ETAs, network routing (OSPF, a protocol routers use to share link costs, runs Dijkstra on each router), game pathfinding (A*), and dependency-aware cost estimates. The case study at the end of this module routes fans through a stadium and reroutes a wheelchair user when the stairs are excluded.</p>
<ul><li><b>Pitfall:</b> using BFS on weighted data because "it is a shortest path question". BFS counts edges, not cost.</li>
<li><b>Pitfall:</b> negative weights sneaking in, for example "cost minus a discount". Validate weights before calling Dijkstra, or switch to Bellman-Ford.</li>
<li><b>At scale:</b> road networks with millions of points precompute shortcuts (contraction hierarchies) so each query explores only a few thousand points.</li></ul>
<div class="say"><b>Say it in an interview:</b> "Weights are non-negative, so I'll use Dijkstra: a min-heap of (distance, node), skip stale entries, relax each edge and push improvements. That's O((V + E) log V). If weights were all equal I'd use BFS; 0 or 1, a deque; negative, Bellman-Ford, which also detects negative cycles. To return the route I keep a parent map."</div>
<p><b>Next:</b> the last structure in this module is built for strings: a tree where each edge is one character, so every word sharing a prefix shares a path.</p>`,
      quiz: [
        { q: "Dijkstra pops (4, A) but dist[A] is already 3. What should happen?", o: ["Update dist[A] to 4", "Skip it: it is a stale entry left behind when a cheaper path to A was found", "Raise an error", "Push it back"], a: 1, why: "With lazy deletion old entries stay in the heap. In the real run (4, A) and (6, C) were both skipped this way." },
        { q: "Why can Dijkstra give a wrong answer with a negative edge?", o: ["Heaps cannot store negative numbers", "It finalises a point when it is popped, assuming nothing cheaper can arrive later; a negative edge discovered afterwards breaks that assumption", "It runs forever", "It only works on undirected graphs"], a: 1, why: "In our run Dijkstra fixed A at 2 and C at 3; Bellman-Ford found A = 1 and C = 2 via the −4 edge." },
        { q: "Edges cost either 0 or 1. What is the simplest efficient method?", o: ["Bellman-Ford", "0-1 BFS with a deque: 0-cost neighbours to the front, 1-cost to the back, O(V + E)", "Plain BFS ignoring weights", "Floyd-Warshall"], a: 1, why: "The deque stays ordered by distance without a heap's log factor. Plain BFS would treat 0-cost edges as 1." },
        { q: "Prim's algorithm looks almost exactly like Dijkstra's. What is the one essential difference?", o: ["Prim uses a max-heap", "Prim's heap priority is the weight of the edge into the tree (w); Dijkstra's is the total distance from the source (d + w)", "Prim cannot handle more than 1,000 nodes", "Prim needs negative weights"], a: 1, why: "Prim minimises the total weight of the network, so only the connecting edge matters; Dijkstra minimises each node's distance from one source, so the path so far counts. Same loop, same lazy deletion, different answers." },
        { q: "For Min Cost to Connect All Points with 1,000 points, why did array-based Prim (80 ms) beat Kruskal (255 ms)?", o: ["Kruskal is wrong on complete graphs", "The graph is complete: Kruskal must build and sort all 499,500 edges, while array Prim is O(V²) with O(V) memory and never builds the edge list", "Prim uses less recursion", "Because Manhattan distance is cheaper to compute in Prim"], a: 1, why: "With E ≈ V²/2, O(E log E) sorting loses to a plain O(V²) scan. On sparse edge lists the ranking flips: Kruskal took 275 ms against 1,062 ms for heap Prim at 100,000 nodes." },
        { q: "What must be true of A*'s heuristic h for the first path it finds to the goal to be shortest?", o: ["h must be exact", "h must never overestimate the remaining distance (admissible)", "h must be larger than the true distance", "h must be 0"], a: 1, why: "An admissible h keeps the goal from being popped before a cheaper route is explored. In the run, 3 × Manhattan overestimates and returned a longer path on 133 of 300 grids; plain Manhattan never did." }
      ]
    },
    {
      t: "Tries: prefix trees for autocomplete and word search",
      zero: `<p>The last lesson's graphs had arbitrary links. A <b>trie</b> (say "try", from re<i>trie</i>val), also called a prefix tree, is a tree built from words where each edge is one character. Every word that starts with the same letters shares the same path from the root. Inserting seven football words, real node counts:</p>
<div class="tbl"><table><thead><tr><th>Insert</th><th>New nodes created</th><th>Total nodes (incl. root)</th></tr></thead><tbody><tr><td><code>go</code></td><td>2</td><td>3</td></tr><tr><td><code>goal</code></td><td>2</td><td>5</td></tr><tr><td><code>goals</code></td><td>1</td><td>6</td></tr><tr><td><code>goalie</code></td><td>2</td><td>8</td></tr><tr><td><code>gold</code></td><td>2</td><td>10</td></tr><tr><td><code>golf</code></td><td>1</td><td>11</td></tr><tr><td><code>game</code></td><td>3</td><td>14</td></tr></tbody></table></div>
<p><code>go</code> created 2 nodes (g, o). <code>goal</code> reused g and o and added only a and l. <code>goals</code> added a single node for s. The 29 characters of the seven words needed only 13 nodes plus the root, because prefixes are stored once. A flag on each node, <code>is_word</code>, marks where a word ends: <code>go</code> is a word, but <code>goa</code> is only a prefix.</p>
<p>Autocomplete for the prefix <code>goa</code> walks three edges, g → o → a, then collects every word below that node. Real walk:</p>
<code>g</code>: children ['a', 'o'], is_word = False<br><code>go</code>: children ['a', 'l'], is_word = True<br><code>goa</code>: children ['l'], is_word = False<br>
<p>Completions: <code>['goal', 'goalie', 'goals']</code>. The cost of finding the prefix depends only on its length, 3 steps, not on how many words are stored.</p>
<div class="callout key"><b>The idea in one line:</b> a trie turns "which words start with this prefix?" into walking one character at a time, and lets a search stop the moment a prefix leads nowhere.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 392" role="img" aria-label="Trie of go goal goals goalie gold golf game built word by word, with the walk for the prefix goa"><g data-s="1"><rect class="n" x="248.25" y="16" width="36" height="28" rx="8"/><text class="t-s" x="266.25" y="35" text-anchor="middle">root</text><path class="ln" d="M266.2 44 L266.2 72"/><path class="ln" d="M266.2 100 L422.5 128"/><rect class="n" x="248.25" y="72" width="36" height="28" rx="8"/><text class="t-b" x="266.25" y="91" text-anchor="middle">g</text><rect class="n" x="404.5" y="128" width="36" height="28" rx="8"/><text class="t-b" x="422.5" y="147" text-anchor="middle">o</text><text class="t-m" x="444.5" y="146">✓ go</text><text class="t-m" x="16" y="24">go +2 → 3 nodes</text></g><g data-s="2"><path class="ln" d="M422.5 156 L297.5 184"/><path class="ln" d="M297.5 212 L297.5 240"/><rect class="n" x="279.5" y="184" width="36" height="28" rx="8"/><text class="t-b" x="297.5" y="203" text-anchor="middle">a</text><rect class="n" x="279.5" y="240" width="36" height="28" rx="8"/><text class="t-b" x="297.5" y="259" text-anchor="middle">l</text><text class="t-m" x="319.5" y="258">✓ goal</text><text class="t-m" x="16" y="39">goal +2 → 5</text></g><g data-s="3"><path class="ln" d="M297.5 268 L360.0 296"/><path class="ln" d="M297.5 268 L235.0 296"/><path class="ln" d="M235.0 324 L235.0 352"/><rect class="n" x="342" y="296" width="36" height="28" rx="8"/><text class="t-b" x="360" y="315" text-anchor="middle">s</text><text class="t-m" x="382" y="314">✓ goals</text><rect class="n" x="217" y="296" width="36" height="28" rx="8"/><text class="t-b" x="235" y="315" text-anchor="middle">i</text><rect class="n" x="217" y="352" width="36" height="28" rx="8"/><text class="t-b" x="235" y="371" text-anchor="middle">e</text><text class="t-m" x="257" y="370">✓ goalie</text><text class="t-m" x="16" y="54">goals +1 → 6</text><text class="t-m" x="16" y="69">goalie +2 → 8</text></g><g data-s="4"><path class="ln" d="M422.5 156 L547.5 184"/><path class="ln" d="M547.5 212 L485.0 240"/><path class="ln" d="M547.5 212 L610.0 240"/><rect class="n" x="529.5" y="184" width="36" height="28" rx="8"/><text class="t-b" x="547.5" y="203" text-anchor="middle">l</text><rect class="n" x="467" y="240" width="36" height="28" rx="8"/><text class="t-b" x="485" y="259" text-anchor="middle">d</text><text class="t-m" x="507" y="258">✓ gold</text><rect class="n" x="592" y="240" width="36" height="28" rx="8"/><text class="t-b" x="610" y="259" text-anchor="middle">f</text><text class="t-m" x="632" y="258">✓ golf</text><text class="t-m" x="16" y="84">gold +2 → 10</text><text class="t-m" x="16" y="99">golf +1 → 11</text></g><g data-s="5"><path class="ln" d="M266.2 100 L110.0 128"/><path class="ln" d="M110.0 156 L110.0 184"/><path class="ln" d="M110.0 212 L110.0 240"/><rect class="n" x="92" y="128" width="36" height="28" rx="8"/><text class="t-b" x="110" y="147" text-anchor="middle">a</text><rect class="n" x="92" y="184" width="36" height="28" rx="8"/><text class="t-b" x="110" y="203" text-anchor="middle">m</text><rect class="n" x="92" y="240" width="36" height="28" rx="8"/><text class="t-b" x="110" y="259" text-anchor="middle">e</text><text class="t-m" x="132" y="258">✓ game</text><text class="t-m" x="16" y="114">game +3 → 14</text><text class="t-s" x="704" y="30" text-anchor="end">29 characters stored</text><text class="t-s" x="704" y="46" text-anchor="end">in 13 nodes + the root</text></g><g data-s="6"><path class="ar" d="M266.2 44 L266.2 72"/><path class="ar" d="M266.2 100 L422.5 128"/><path class="ar" d="M422.5 156 L297.5 184"/><rect class="n-ai" x="248.25" y="16" width="36" height="28" rx="8"/><text class="t-s" x="266.25" y="35" text-anchor="middle">root</text><rect class="n-ai" x="248.25" y="72" width="36" height="28" rx="8"/><text class="t-b" x="266.25" y="91" text-anchor="middle">g</text><rect class="n-ai" x="404.5" y="128" width="36" height="28" rx="8"/><text class="t-b" x="422.5" y="147" text-anchor="middle">o</text><text class="t-m" x="444.5" y="146">✓ go</text><rect class="n-ai" x="279.5" y="184" width="36" height="28" rx="8"/><text class="t-b" x="297.5" y="203" text-anchor="middle">a</text><text class="t-b" x="704" y="72" text-anchor="end">prefix "goa": g → o → a</text><text class="t-n" x="704" y="90" text-anchor="end">3 steps, whatever the word count</text></g><g data-s="7"><path class="ar" d="M297.5 212 L297.5 240"/><path class="ar" d="M297.5 268 L360.0 296"/><path class="ar" d="M297.5 268 L235.0 296"/><path class="ar" d="M235.0 324 L235.0 352"/><rect class="n-ok" x="279.5" y="240" width="36" height="28" rx="8"/><text class="t-b" x="297.5" y="259" text-anchor="middle">l</text><text class="t-m" x="319.5" y="258">✓ goal</text><rect class="n-ok" x="342" y="296" width="36" height="28" rx="8"/><text class="t-b" x="360" y="315" text-anchor="middle">s</text><text class="t-m" x="382" y="314">✓ goals</text><rect class="n-ok" x="217" y="296" width="36" height="28" rx="8"/><text class="t-b" x="235" y="315" text-anchor="middle">i</text><rect class="n-ok" x="217" y="352" width="36" height="28" rx="8"/><text class="t-b" x="235" y="371" text-anchor="middle">e</text><text class="t-m" x="257" y="370">✓ goalie</text><rect class="n-ok" x="400" y="330" width="304" height="40" rx="8"/><text class="t-b" x="552" y="355" text-anchor="middle">completions: goal, goalie, goals</text></g></svg>`, steps: ["Insert \"go\": from the root, create a node for g and one for o, and mark o as the end of a word (✓). 2 new nodes, 3 including the root.", "Insert \"goal\": g and o already exist, so only a and l are added. 5 nodes.", "\"goals\" adds a single node, s. \"goalie\" adds i and e. 8 nodes.", "\"gold\" reuses g, o and adds l, d; \"golf\" reuses g, o, l and adds f. 11 nodes.", "\"game\" shares only g and adds a, m, e: 14 nodes. The 29 characters of the seven words fit in 13 nodes plus the root, because prefixes are stored once.", "Autocomplete for \"goa\" walks three edges, g → o → a (blue). o is a word (go), a is only a prefix. The cost depends on the prefix length, 3 steps, not on how many words are stored.", "Then a DFS below a collects every word that ends there: goal, goalie, goals (green)."], cap: "The real trie for go, goal, goals, goalie, gold, golf, game, built word by word. Blue: the walk for the prefix goa. Green: the words found below it. ✓ marks nodes where a word ends." },
      how: `<h4>The node and three operations</h4>
<p>Each node holds <code>children</code>, a dict from character to child node, and <code>is_word</code>. All operations walk from the root one character at a time, so each costs O(L) for a word of length L.</p>
<ul><li><b>insert(word)</b>: for each character, follow the child or create it; set <code>is_word</code> on the last node.</li>
<li><b>search(word)</b>: walk; if a character is missing return False; at the end return <code>is_word</code> (the walk for <code>goa</code> succeeds, but it is not a word).</li>
<li><b>starts_with(prefix)</b>: the same walk, returning True if it does not fall off.</li></ul>
<p><b>Autocomplete</b> walks to the prefix node, then does a DFS below it (lesson 3), collecting words. Visiting children in sorted order returns completions alphabetically; stop after <code>limit</code> results.</p>
<h4>Is a trie actually faster? Real measurements</h4>
<p>Random words of 4 to 10 letters, 1,000 random three-letter prefixes, top 10 completions each. Three methods: scan every word, walk the trie, or binary-search a sorted list for the first word ≥ prefix and read forward (<code>bisect</code>):</p>
<div class="tbl"><table><thead><tr><th>Words</th><th>Scan every word</th><th>Trie walk</th><th>Sorted list + bisect</th><th>Build trie</th><th>Sort list</th></tr></thead><tbody><tr><td>1,000</td><td>81.5 µs</td><td>3.9 µs</td><td>1.0 µs</td><td>3.6 ms</td><td>0.21 ms</td></tr><tr><td>9,998</td><td>850.9 µs</td><td>7.6 µs</td><td>1.6 µs</td><td>59.7 ms</td><td>2.7 ms</td></tr><tr><td>99,753</td><td>8949.4 µs</td><td>15.9 µs</td><td>2.4 µs</td><td>1.2 s</td><td>29.7 ms</td></tr></tbody></table></div>
<p>The scan grows with the number of words (about 9 ms per query at 100,000 words). The trie stays at microseconds. But the honest result is that in Python a <b>sorted list with bisect was faster still</b> (2.4 µs), because it runs in C and the matching words sit next to each other. The trie was also slow to build (1.2 s versus 29.7 ms to sort) and large: 408,201 node objects using about 84 MB, where the sorted list added 0.8 MB of pointers to strings both versions keep.</p>
<h4>So when does a trie win?</h4>
<p>When you walk <b>character by character and want to stop early</b>. In Word Search II (question 18) you trace paths on a letter board; the trie tells you after each letter whether any word could still match, and prunes the rest of that path. A sorted list cannot do that step cheaply. Tries also win when each node carries data: counts, the top suggestions for that prefix, or a value for each key.</p>`,
      deep: `<h4>What interviewers probe</h4>
<p><b>Complexity.</b> Insert and search are O(L). Memory is O(total characters) in the worst case (no shared prefixes), times the per-node overhead. In Python that overhead is large: each node is an object plus a dict, which is why 100,000 short words took tens of megabytes above.</p>
<p><b>Children: dict or array?</b> A 26-slot array per node (common in Go, Java and C++) makes each step an index lookup but wastes space on sparse nodes. A dict or map stores only existing children. In an interview, say which you chose and why.</p>
<p><b>Deletion.</b> Unset <code>is_word</code>, then on the way back up remove nodes that have no children and are not the end of another word. Never delete a node that is still a prefix of something (deleting <code>go</code> must keep the path to <code>goal</code>).</p>
<p><b>Wildcards.</b> For a pattern like <code>g.al</code>, where <code>.</code> matches any letter, the walk branches: at a <code>.</code>, try every child (DFS). That is LeetCode 211.</p>
<p><b>Compressed tries.</b> A <b>radix tree</b> merges chains of single-child nodes into one edge labelled with a string (g → "o" → "al" …). Fewer nodes, same idea. Go's httprouter package uses a radix tree to match URL paths, and IP routing tables use compressed tries to find the longest matching address prefix.</p>
<p><b>Ranking completions.</b> Real autocomplete returns the most popular completions, not the alphabetical ones. Store a frequency on each word node, and for speed keep the top few completions at every prefix node, updated on insert.</p>`,
      code: [{ t: "Trie with insert, search, starts_with and complete, plus the sorted-list alternative; checked against a full scan (real output at the end)", lang: "Python", src: String.raw`import bisect
import random


class TrieNode:
    __slots__ = ("children", "is_word")

    def __init__(self):
        self.children = {}                     # character -> TrieNode
        self.is_word = False                   # does a word end exactly here?


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):                    # O(len(word))
        n = self.root
        for ch in word:
            n = n.children.setdefault(ch, TrieNode())
        n.is_word = True

    def _walk(self, s):                        # follow s character by character; None if it falls off
        n = self.root
        for ch in s:
            n = n.children.get(ch)
            if n is None:
                return None
        return n

    def search(self, word):
        n = self._walk(word)
        return n is not None and n.is_word

    def starts_with(self, prefix):
        return self._walk(prefix) is not None

    def complete(self, prefix, limit=10):      # words under the prefix node, in alphabetical order
        n, out = self._walk(prefix), []
        if n is None:
            return out
        stack = [(n, prefix)]
        while stack and len(out) < limit:
            node, s = stack.pop()
            if node.is_word:
                out.append(s)
            for ch in sorted(node.children, reverse=True):   # reverse so the smallest pops first
                stack.append((node.children[ch], s + ch))
        return out


def complete_sorted(words_sorted, prefix, limit=10):   # alternative: binary search in a sorted list
    i = bisect.bisect_left(words_sorted, prefix)
    out = []
    while i < len(words_sorted) and words_sorted[i].startswith(prefix) and len(out) < limit:
        out.append(words_sorted[i])
        i += 1
    return out


t = Trie()
for w in ["go", "goal", "goals", "goalie", "gold", "golf", "game"]:
    t.insert(w)
assert t.search("goal") and not t.search("goa") and t.starts_with("goa")
assert t.complete("goa") == ["goal", "goalie", "goals"] and t.complete("x") == []
assert t.complete("") == ["game", "go", "goal", "goalie", "goals", "gold", "golf"]
rng = random.Random(18)
for _ in range(500):
    words = {"".join(rng.choice("abc") for _ in range(rng.randint(1, 5))) for _ in range(rng.randint(0, 30))}
    t = Trie()
    for w in words:
        t.insert(w)
    srt = sorted(words)
    for _ in range(20):
        p = "".join(rng.choice("abc") for _ in range(rng.randint(1, 4)))
        brute = sorted(w for w in words if w.startswith(p))[:10]        # brute force: scan every word
        assert t.complete(p) == brute == complete_sorted(srt, p)
        assert t.search(p) == (p in words) and t.starts_with(p) == any(w.startswith(p) for w in words)
print("fixed tests passed; 500 random dictionaries x 20 prefixes: trie, sorted list and full scan agree")

# Output when run:
# fixed tests passed; 500 random dictionaries x 20 prefixes: trie, sorted list and full scan agree` }],
      prod: `<p>Typeahead search for player or team names, IP routing (longest matching address prefix), spell checkers, URL routers and keyword filters all rely on prefix structures. In AI systems, a common way to do constrained decoding uses a trie: to force a model to output one of a fixed list of labels, the allowed token sequences are kept in a trie and, at each step, only tokens that continue some valid label are allowed.</p>
<ul><li><b>Measure before choosing.</b> As the timings show, a sorted list with binary search, or a database index on the column, often beats a hand-built trie for plain prefix lookup. Reach for a trie when you need early stopping or per-prefix data.</li>
<li><b>Normalise input.</b> Lower-case and strip accents before inserting and querying, or "Müller" and "muller" never meet.</li></ul>
<div class="say"><b>Say it in an interview:</b> "A trie stores words character by character, so shared prefixes share nodes and every operation is O(length of the word). I'd use it when the search walks letters and needs to stop as soon as no word can match, as in Word Search II, or when each prefix carries data like top suggestions. For plain prefix lookup in Python I measured a sorted list with bisect to be faster and much smaller, so I'd mention that trade-off."</div>
<p><b>Next:</b> this completes the structures. Core · 3 starts with backtracking, the "try a choice, explore, undo it" search you just saw inside Word Search II, and then moves on to dynamic programming.</p>`,
      quiz: [
        { q: "Why did inserting 'goals' after 'goal' create only one new node?", o: ["Because tries store only the last letter", "Because g-o-a-l already existed as a path; only the final s needed a new node", "Because 'goals' is a plural", "Because the trie compresses nodes automatically"], a: 1, why: "Shared prefixes share nodes. In the real run goals added 1 node, goalie 2 (i, e)." },
        { q: "search('goa') returns False but starts_with('goa') returns True. Why?", o: ["A bug", "The walk g→o→a succeeds, but that node's is_word flag is False: goa is a prefix, not a stored word", "search is case-sensitive", "starts_with ignores the last letter"], a: 1, why: "Both walk the same path; search additionally checks is_word on the last node." },
        { q: "In our Python measurement, which was fastest for 'top 10 words with this prefix' over ~100,000 words?", o: ["Scanning every word", "The trie", "A sorted list with bisect, reading forward from the first match", "All were the same"], a: 2, why: "bisect runs in C and the matches are adjacent in a sorted list. The trie wins when you walk letter by letter and prune, as in Word Search II, or need data per prefix." }
      ]
    }
  ],
  questions: [
    {
      q: "Reverse a singly linked list", l: "coding", src: "Classic · LeetCode 206 Reverse Linked List",
      a: `<h4>What they are testing</h4>
<p>Whether you can change pointers in the right order without losing the rest of the list, and whether you know the space cost of recursion. Taught in lesson 1 (loop) and lesson 2 (recursion).</p>
<h4>Brute force</h4>
<p>Copy the values into an array, then walk the list again writing them back in reverse. O(n) time but O(n) extra memory, and it moves values rather than reversing the links, which some interviewers will not accept.</p>
<h4>Key insight and optimal solution</h4>
<p>Keep three pointers. At each node: save <code>nxt = curr.next</code>, flip <code>curr.next = prev</code>, then advance <code>prev = curr</code> and <code>curr = nxt</code>. When <code>curr</code> is <code>None</code>, <code>prev</code> is the new head. Lesson 1 shows the real pointers after each of the four steps on <code>1 → 2 → 3 → 4</code>.</p>
<p>The recursive version reverses the rest, then makes the next node point back at the current one: <code>head.next.next = head; head.next = None</code>.</p>
<h4>Complexity</h4>
<p>Iterative: O(n) time, O(1) extra space. Recursive: O(n) time, O(n) call-stack space. The test run below shows the recursive version failing on 5,000 nodes with <code>RecursionError</code> while the loop is fine.</p>
<h4>Edge cases</h4>
<p>Empty list (return <code>None</code>), one node, two nodes. The tests also check that the returned head is the original last node object: only pointers changed.</p>
<h4>Common mistakes</h4>
<ul><li>Flipping <code>curr.next</code> before saving it, which loses the rest of the list.</li>
<li>Returning <code>curr</code> (which is <code>None</code> at the end) instead of <code>prev</code>.</li>
<li>In the recursive version, forgetting <code>head.next = None</code>, which leaves a two-node cycle at the old head.</li></ul>`,
      code: [{ t: "Iterative, recursive and brute-force reversal; 3,000 random lists (real output at the end)", lang: "Python", src: String.raw`import random


class ListNode:
    def __init__(self, val=0, next=None):
        self.val, self.next = val, next


def build(vals):
    dummy = tail = ListNode()
    for v in vals:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next


def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out


def reverse_brute(head):
    """Copy values into an array, then write them back reversed. O(n) time, O(n) extra space."""
    vals = to_list(head)
    p = head
    while p:
        p.val = vals.pop()
        p = p.next
    return head


def reverse_list(head):
    """Iterative: O(n) time, O(1) extra space."""
    prev, curr = None, head
    while curr:
        nxt = curr.next      # 1. save the rest of the list
        curr.next = prev     # 2. flip this pointer
        prev = curr          # 3. advance prev
        curr = nxt           # 4. advance curr
    return prev              # prev is the new head


def reverse_list_rec(head):
    """Recursive: O(n) time, O(n) call-stack space."""
    if head is None or head.next is None:
        return head
    new_head = reverse_list_rec(head.next)
    head.next.next = head    # the node after me now points back to me
    head.next = None         # I become the tail of the reversed part
    return new_head


for fn in (reverse_list, reverse_list_rec, reverse_brute):
    assert to_list(fn(build([1, 2, 3, 4, 5]))) == [5, 4, 3, 2, 1]
    assert to_list(fn(build([1, 2]))) == [2, 1]
    assert to_list(fn(build([7]))) == [7]
    assert to_list(fn(build([]))) == []
rng = random.Random(101)
for _ in range(3000):
    vals = [rng.randint(0, 9) for _ in range(rng.randint(0, 30))]
    head = build(vals)
    nodes = []
    p = head
    while p:
        nodes.append(p)
        p = p.next
    new_head = reverse_list(head)
    assert to_list(new_head) == to_list(reverse_brute(build(vals))) == vals[::-1]
    if nodes:
        assert new_head is nodes[-1]                           # same node objects, only pointers changed
    assert to_list(reverse_list_rec(build(vals))) == vals[::-1]
try:
    reverse_list_rec(build(range(5000)))
except RecursionError:
    print("recursive version on 5,000 nodes: RecursionError (Python's default limit is 1,000 frames)")
print("iterative version on 5,000 nodes: first values", to_list(reverse_list(build(range(5000))))[:3])
print("all tests passed: 4 fixed cases x 3 versions, 3000 random lists match the brute force")

# Output when run:
# recursive version on 5,000 nodes: RecursionError (Python's default limit is 1,000 frames)
# iterative version on 5,000 nodes: first values [4999, 4998, 4997]
# all tests passed: 4 fixed cases x 3 versions, 3000 random lists match the brute force` }],
      follow: ["Reverse only positions left..right (LeetCode 92) → walk to the node before left, reverse right-left+1 nodes, reconnect both ends; use a dummy node in case left = 1.", "Reverse in groups of k (LeetCode 25) → count k nodes ahead; if fewer than k remain, stop; otherwise reverse that block and link the previous block's tail to it.", "Is the list a palindrome in O(1) space? → fast/slow to the middle, reverse the second half, compare, then reverse it back to restore the input."]
    },
    {
      q: "Detect a cycle in a linked list, and return the node where the cycle begins", l: "coding", src: "Classic · LeetCode 141 / 142 Linked List Cycle I and II",
      a: `<h4>What they are testing</h4>
<p>Floyd's fast/slow pointers in O(1) space, and above all whether you can explain why the second phase finds the start of the cycle. Taught in lesson 1.</p>
<h4>Brute force</h4>
<p>Walk the list and store each node (by identity) in a set. The first node seen twice is the cycle start; reaching <code>None</code> means no cycle. O(n) time and O(n) space. It is a correct first answer and it is the test oracle below.</p>
<h4>Key insight and optimal solution</h4>
<p><b>Phase 1:</b> slow moves 1 step, fast moves 2. With no cycle, fast reaches <code>None</code>. With a cycle, fast enters it first and closes the gap on slow by one node per step, so they meet inside the cycle.</p>
<p><b>Phase 2:</b> let μ be the number of steps from the head to the cycle start, λ the cycle length, and a the distance from the cycle start to the meeting point. At the meeting, slow walked μ + a and fast walked twice that. The extra distance fast covered, μ + a, is a whole number of laps: μ + a = kλ. So μ = kλ − a, meaning that walking μ steps from the meeting point lands exactly on the cycle start. Put one pointer back at the head, move both one step at a time, and they meet there.</p>
<p>Lesson 1's real run on <code>1 → … → 6 → back to 3</code>: phase 1 met at node 5, phase 2 met at node 3.</p>
<h4>Complexity</h4>
<p>O(n) time, O(1) extra space.</p>
<h4>Edge cases</h4>
<p>Empty list; one node without a cycle; one node pointing to itself; the cycle starting at the head; equal values on different nodes (the tests use four nodes all holding 7).</p>
<h4>Common mistakes</h4>
<ul><li>Looping on <code>while fast.next</code> without checking <code>fast</code> first: crashes on even lengths.</li>
<li>Comparing values (<code>==</code>) instead of identity (<code>is</code>).</li>
<li>Starting fast at <code>head.next</code> and then using phase 2 unchanged: the arithmetic is off by one and returns the wrong node.</li></ul>`,
      code: [{ t: "Floyd's algorithm checked against the seen-set brute force on 5,000 random lists (real output at the end)", lang: "Python", src: String.raw`import random


class ListNode:
    def __init__(self, val=0, next=None):
        self.val, self.next = val, next


def cycle_start_brute(head):
    """Remember every node (by identity). O(n) time, O(n) space."""
    seen = set()
    while head:
        if id(head) in seen:
            return head
        seen.add(id(head))
        head = head.next
    return None


def has_cycle(head):
    slow = fast = head
    while fast and fast.next:            # check fast AND fast.next before jumping two
        slow, fast = slow.next, fast.next.next
        if slow is fast:                 # identity, not value
            return True
    return False


def cycle_start(head):
    """Floyd. Phase 1: meet inside the cycle. Phase 2: one pointer from head, one from the
    meeting point, both one step at a time; they meet at the cycle start. O(n) time, O(1) space."""
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            p = head
            while p is not slow:
                p, slow = p.next, slow.next
            return p
    return None


def make(n, pos):                        # n nodes; tail links to index pos (-1 = no cycle)
    nodes = [ListNode(i) for i in range(n)]
    for a, b in zip(nodes, nodes[1:]):
        a.next = b
    if nodes and pos >= 0:
        nodes[-1].next = nodes[pos]
    return (nodes[0] if nodes else None), nodes


head, nodes = make(6, 2)                 # 0 1 2 3 4 5 -> back to 2
assert has_cycle(head) and cycle_start(head) is nodes[2]
head, nodes = make(1, 0)                 # one node pointing to itself
assert cycle_start(head) is nodes[0]
head, nodes = make(5, -1)
assert not has_cycle(head) and cycle_start(head) is None
assert cycle_start(None) is None
dup = [ListNode(7) for _ in range(4)]     # equal values must not fool the check
for a, b in zip(dup, dup[1:]):
    a.next = b
assert cycle_start(dup[0]) is None
rng = random.Random(102)
for _ in range(5000):
    n = rng.randint(0, 40)
    pos = rng.randint(-1, n - 1) if n else -1
    head, nodes = make(n, pos)
    assert cycle_start(head) is cycle_start_brute(head)
    assert has_cycle(head) == (pos >= 0)
print("all tests passed: fixed cases incl. self-loop and equal values, 5000 random lists match the seen-set brute force")

# Output when run:
# all tests passed: fixed cases incl. self-loop and equal values, 5000 random lists match the seen-set brute force` }],
      follow: ["Find the cycle length → after meeting, keep one pointer still and step the other until it returns: λ steps.", "Find the Duplicate Number (LeetCode 287) in O(1) space → treat i → nums[i] as a linked list; the duplicate is the cycle start, found with the same two phases.", "Why not a hash set in production? → you usually would; Floyd matters when memory is tight or the 'list' is a function you can only iterate (e.g. pseudo-random generators)."]
    },
    {
      q: "Merge k sorted linked lists into one sorted list", l: "coding", src: "Classic · LeetCode 23 Merge k Sorted Lists",
      a: `<h4>What they are testing</h4>
<p>The k-way merge pattern with a heap (lesson 5), heap tie-breaking in Python, and the dummy-node trick from lesson 1.</p>
<h4>Brute force</h4>
<p>Two options. Collect every value, sort, and build a new list: O(N log N) for N values in total. Or repeatedly scan the k current heads for the smallest: O(N · k).</p>
<h4>Key insight and optimal solution</h4>
<p>At every step the next output is the smallest of the k current heads, and only one head changes after each output. A min-heap of the k heads gives the smallest in O(log k): pop it, attach it to the result, and push that list's next node. Python tuples compare element by element, so push <code>(value, list_index, node)</code>: if two values tie, the index decides and nodes are never compared (which would raise <code>TypeError</code>).</p>
<h4>Complexity</h4>
<p>O(N log k) time, O(k) extra space for the heap; the output reuses the existing nodes.</p>
<h4>Real timings: 100,000 values split over k lists</h4>
<pre class="snip">all tests passed: fixed cases incl. empty lists, 2000 random inputs match collect-and-sort
k =   10: merge_k_scan 0.061 s, merge_k 0.015 s, merge_k_brute 0.028 s
k =  100: merge_k_scan 0.377 s, merge_k 0.021 s, merge_k_brute 0.028 s
k = 1000: merge_k_scan 4.194 s, merge_k 0.029 s, merge_k_brute 0.030 s</pre>
<p>The scan version grows with k, as O(N · k) predicts. The heap stays nearly flat. Collect-and-sort is about as fast as the heap here, because Python's sort runs in C; say so if asked, and point out that the heap version also works on streams that do not fit in memory, which sorting does not.</p>
<h4>Edge cases</h4>
<p>No lists, all lists empty, a mix of empty and non-empty lists, duplicate values across lists.</p>
<h4>Common mistakes</h4>
<ul><li>Pushing <code>(value, node)</code>: the first tie compares two nodes and crashes.</li>
<li>Pushing every node up front, which is O(N) heap memory instead of O(k).</li>
<li>Merging lists one after another into a growing result: O(N · k).</li></ul>`,
      code: [{ t: "Heap merge, head-scanning and collect-and-sort, checked against each other on 2,000 random inputs, then timed (real output at the end)", lang: "Python", src: String.raw`import heapq
import random
import time


class ListNode:
    def __init__(self, val=0, next=None):
        self.val, self.next = val, next


def build(vals):
    dummy = tail = ListNode()
    for v in vals:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next


def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out


def merge_k_brute(lists):
    """Collect every value, sort, rebuild. O(N log N) time, O(N) extra space."""
    return build(sorted(v for head in lists for v in to_list(head)))


def merge_k_scan(lists):
    """Compare all k heads at every step. O(N * k)."""
    heads = [h for h in lists if h]
    dummy = tail = ListNode()
    while heads:
        i = min(range(len(heads)), key=lambda j: heads[j].val)
        tail.next = tail = heads[i]
        if heads[i].next:
            heads[i] = heads[i].next
        else:
            heads.pop(i)
    return dummy.next


def merge_k(lists):
    """Min-heap of the k current heads. O(N log k) time, O(k) extra space."""
    heap = [(h.val, i, h) for i, h in enumerate(lists) if h]   # i breaks ties: nodes are not comparable
    heapq.heapify(heap)
    dummy = tail = ListNode()
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = tail = node
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next


assert to_list(merge_k([build([1, 4, 5]), build([1, 3, 4]), build([2, 6])])) == [1, 1, 2, 3, 4, 4, 5, 6]
assert to_list(merge_k([])) == [] and to_list(merge_k([None, None])) == []
assert to_list(merge_k([None, build([1])])) == [1]
rng = random.Random(103)
for _ in range(2000):
    raw = [sorted(rng.randint(-20, 20) for _ in range(rng.randint(0, 8))) for _ in range(rng.randint(0, 8))]
    want = to_list(merge_k_brute([build(r) for r in raw]))
    assert to_list(merge_k([build(r) for r in raw])) == want == to_list(merge_k_scan([build(r) for r in raw]))
print("all tests passed: fixed cases incl. empty lists, 2000 random inputs match collect-and-sort")
for k in (10, 100, 1000):                          # N = 100,000 values in total, split over k lists
    raw = [sorted(rng.random() for _ in range(100_000 // k)) for _ in range(k)]
    row = []
    for f in (merge_k_scan, merge_k, merge_k_brute):
        lists = [build(r) for r in raw]
        t = time.perf_counter()
        f(lists)
        row.append("%s %.3f s" % (f.__name__, time.perf_counter() - t))
    print("k = %4d:" % k, ", ".join(row))

# Output when run:
# all tests passed: fixed cases incl. empty lists, 2000 random inputs match collect-and-sort
# k =   10: merge_k_scan 0.061 s, merge_k 0.015 s, merge_k_brute 0.028 s
# k =  100: merge_k_scan 0.377 s, merge_k 0.021 s, merge_k_brute 0.028 s
# k = 1000: merge_k_scan 4.194 s, merge_k 0.029 s, merge_k_brute 0.030 s` }],
      follow: ["The lists are huge files on disk → external merge: stream each file with a small buffer, same heap of size k; this is how sort-merge joins and LSM-tree compaction work.", "Python one-liner? → heapq.merge(*iterables) is a lazy k-way merge; fine in production, but interviewers want the mechanism.", "Smallest range covering at least one element from each of k lists (LeetCode 632) → same heap of heads, track the current max; the range is [heap min, max]."]
    },
    {
      q: "Design and implement an LRU cache with O(1) get and put", l: "coding", src: "Classic · LeetCode 146 LRU Cache",
      a: `<h4>What they are testing</h4>
<p>Whether you can combine two structures so that every operation is O(1), and write the pointer code cleanly. Taught in full in lesson 6, with a real trace.</p>
<h4>Brute force</h4>
<p>Keep the keys in a Python list in recency order and the values in a dict. <code>get</code> and <code>put</code> remove the key from the list and insert it at the front: O(capacity) per call. Lesson 6 measured it at 2.6 s for 20,000 operations at capacity 100,000, against 6.2 ms for the O(1) design.</p>
<h4>Key insight and optimal solution</h4>
<p>A dict maps each key to a node in a <b>doubly linked list</b> ordered from most to least recently used. Sentinel head and tail nodes remove the empty-list special cases.</p>
<ul><li><code>get(key)</code>: missing → −1. Otherwise unlink the node, insert it after the head, return its value.</li>
<li><code>put(key, value)</code>: existing → update the value and move to the front. New and full → evict <code>tail.prev</code>, deleting its key from the dict (the node stores its key for exactly this). Then insert the new node at the front.</li></ul>
<h4>Complexity</h4>
<p>O(1) for both operations; O(capacity) memory.</p>
<h4>Edge cases</h4>
<p>Capacity 1; <code>put</code> on an existing key (update, no eviction, and it becomes most recent); <code>get</code> of a missing key; a <code>get</code> that changes which key will be evicted next. The tests cover all of these and 1,000 random runs against the brute force.</p>
<h4>Common mistakes</h4>
<ul><li>Forgetting that <code>get</code> also updates recency.</li>
<li>Not storing the key in the node, so eviction cannot clean up the dict.</li>
<li>Updating an existing key without moving it to the front.</li>
<li>Singly linked list: unlinking from the middle becomes O(n).</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 300" role="img" aria-label="LRU cache of capacity 3 after put(D, 4): the hash map and the doubly linked list"><rect class="n" x="30" y="190" width="100" height="44" rx="8"/><text class="t-b" x="80" y="209" text-anchor="middle">head</text><text class="t-s" x="80" y="226" text-anchor="middle">sentinel</text><path class="ar" d="M 130 204 L 161 204"/><path class="ar" d="M 165 222 L 134 222"/><rect class="n-ok" x="165" y="190" width="100" height="44" rx="8"/><text class="t-b" x="215" y="209" text-anchor="middle">D : 4</text><text class="t-s" x="215" y="226" text-anchor="middle">most recent</text><path class="ar" d="M 265 204 L 296 204"/><path class="ar" d="M 300 222 L 269 222"/><rect class="n-ai" x="300" y="190" width="100" height="44" rx="8"/><text class="t-b" x="350" y="209" text-anchor="middle">A : 1</text><text class="t-s" x="350" y="226" text-anchor="middle"></text><path class="ar" d="M 400 204 L 431 204"/><path class="ar" d="M 435 222 L 404 222"/><rect class="n-fde" x="435" y="190" width="100" height="44" rx="8"/><text class="t-b" x="485" y="209" text-anchor="middle">C : 3</text><text class="t-s" x="485" y="226" text-anchor="middle">least recent</text><path class="ar" d="M 535 204 L 566 204"/><path class="ar" d="M 570 222 L 539 222"/><rect class="n" x="570" y="190" width="100" height="44" rx="8"/><text class="t-b" x="620" y="209" text-anchor="middle">tail</text><text class="t-s" x="620" y="226" text-anchor="middle">sentinel</text><text class="t-s" x="360" y="264" text-anchor="middle">next → on top, ← prev underneath. Evict from tail.prev; insert at head.next.</text><rect class="zone" x="30" y="30" width="660" height="70" rx="8"/><text class="t-s" x="44" y="50" text-anchor="start">map: key → node</text><rect class="n" x="185" y="58" width="60" height="30" rx="8"/><text class="t-m" x="215" y="78" text-anchor="middle">D</text><path class="ar-d" d="M 215 88 L 215 186"/><rect class="n" x="320" y="58" width="60" height="30" rx="8"/><text class="t-m" x="350" y="78" text-anchor="middle">A</text><path class="ar-d" d="M 350 88 L 350 186"/><rect class="n" x="455" y="58" width="60" height="30" rx="8"/><text class="t-m" x="485" y="78" text-anchor="middle">C</text><path class="ar-d" d="M 485 88 L 485 186"/><rect class="n-warn" x="560" y="120" width="120" height="40" rx="8"/><text class="t-b" x="620" y="138" text-anchor="middle">B : 2 evicted</text><text class="t-s" x="620" y="153" text-anchor="middle">on put(D, 4)</text></svg>`, cap: "The real state of a capacity-3 cache after put(D, 4), from lesson 6: map entries point at list nodes; B was evicted from the back." },
      code: [{ t: "LRU cache with a hand-written doubly linked list, checked against a list-based brute force (real output at the end)", lang: "Python", src: String.raw`import random


class Node:
    __slots__ = ("key", "val", "prev", "next")

    def __init__(self, key=0, val=0):
        self.key, self.val = key, val
        self.prev = self.next = None


class LRUCache:
    """Hash map (key -> node) + doubly linked list ordered by recency.
    head.next is the most recent, tail.prev the least recent. get and put are O(1)."""

    def __init__(self, capacity: int):
        self.cap = capacity
        self.map = {}
        self.head, self.tail = Node(), Node()      # sentinels: no None checks
        self.head.next, self.tail.prev = self.tail, self.head

    def _unlink(self, node):
        node.prev.next, node.next.prev = node.next, node.prev

    def _push_front(self, node):
        node.prev, node.next = self.head, self.head.next
        self.head.next.prev = node
        self.head.next = node

    def get(self, key: int) -> int:
        node = self.map.get(key)
        if node is None:
            return -1
        self._unlink(node)
        self._push_front(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        node = self.map.get(key)
        if node:
            node.val = value
            self._unlink(node)
            self._push_front(node)
            return
        if len(self.map) == self.cap:
            lru = self.tail.prev
            self._unlink(lru)
            del self.map[lru.key]                  # why the node stores its key
        node = Node(key, value)
        self.map[key] = node
        self._push_front(node)


class LRUBrute:
    """A list in recency order (index 0 = most recent). O(capacity) per call."""

    def __init__(self, capacity):
        self.cap, self.items = capacity, []        # [(key, value)]

    def _find(self, key):
        return next((i for i, (k, _) in enumerate(self.items) if k == key), -1)

    def get(self, key):
        i = self._find(key)
        if i < 0:
            return -1
        self.items.insert(0, self.items.pop(i))
        return self.items[0][1]

    def put(self, key, value):
        i = self._find(key)
        if i >= 0:
            self.items.pop(i)
        elif len(self.items) == self.cap:
            self.items.pop()
        self.items.insert(0, (key, value))


c = LRUCache(2)
c.put(1, 1); c.put(2, 2)
assert c.get(1) == 1          # order now: 1, 2
c.put(3, 3)                   # evicts 2
assert c.get(2) == -1
c.put(4, 4)                   # evicts 1
assert c.get(1) == -1
assert c.get(3) == 3 and c.get(4) == 4
c2 = LRUCache(1)
c2.put(1, 1); c2.put(1, 10)   # update, no eviction
assert c2.get(1) == 10
c2.put(2, 2)
assert c2.get(1) == -1 and c2.get(2) == 2
c3 = LRUCache(2)
c3.put(1, 1); c3.put(2, 2); c3.put(1, 5)   # update refreshes recency
c3.put(3, 3)                               # evicts 2, not 1
assert c3.get(2) == -1 and c3.get(1) == 5
rng = random.Random(104)
for _ in range(1000):
    cap = rng.randint(1, 5)
    a, b = LRUCache(cap), LRUBrute(cap)
    for _ in range(300):
        k = rng.randint(0, 8)
        if rng.random() < 0.5:
            v = rng.randint(0, 99)
            a.put(k, v); b.put(k, v)
        else:
            assert a.get(k) == b.get(k)
    assert len(a.map) == len(b.items) <= cap
print("all tests passed: 3 fixed scenarios, 1000 random runs of 300 operations match the list-based brute force")

# Output when run:
# all tests passed: 3 fixed scenarios, 1000 random runs of 300 operations match the list-based brute force` }],
      follow: ["Make it thread-safe → one mutex around get/put is correct; for throughput, shard into N independent LRUs by hash(key) % N.", "Add TTL expiry → store an expiry time on each node; check it on get (lazy) and optionally sweep from the tail periodically.", "LFU instead (LeetCode 460) → map key → node, map freq → doubly linked list, and a min_freq variable; evict from the min_freq list's tail; all O(1)."]
    },
    {
      q: "Maximum depth of a binary tree, and the diameter of a binary tree", l: "coding", src: "Classic · LeetCode 104 Maximum Depth / 543 Diameter of Binary Tree",
      a: `<h4>What they are testing</h4>
<p>The return-values-up template from lesson 3, and the difference between what a node <i>returns</i> to its parent and what it <i>records</i> as the global answer.</p>
<h4>Brute force</h4>
<p>Depth is already simple. For the diameter (the number of edges on the longest path between any two nodes), the brute force treats the tree as an undirected graph and runs BFS from every node, keeping the largest distance: O(n²). That is the test oracle below.</p>
<h4>Key insight and optimal solution</h4>
<p><b>Depth:</b> <code>1 + max(depth(left), depth(right))</code>, with 0 for an empty tree. Or BFS counting levels, which avoids the recursion limit on very deep trees.</p>
<p><b>Diameter:</b> every path has one highest node where it bends. At that node its length is <code>height(left) + height(right)</code>. So one post-order pass computes each node's height, <i>records</i> <code>l + r</code> in an outer variable, and <i>returns</i> <code>1 + max(l, r)</code>, because the parent can only extend one branch.</p>
<h4>Complexity</h4>
<p>O(n) time; O(h) stack, where h is the height.</p>
<h4>Edge cases</h4>
<p>Empty tree (depth 0, diameter 0); a single node (diameter 0, because it counts edges); a longest path that does not pass through the root. The tests include a tree where the diameter is 6 and goes through node 2, not the root.</p>
<h4>Common mistakes</h4>
<ul><li>Returning <code>l + r</code> to the parent instead of recording it: the parent then adds both branches of a child, which is not a path.</li>
<li>Assuming the diameter passes through the root.</li>
<li>Mixing node counts and edge counts: depth counts nodes; diameter here counts edges.</li></ul>`,
      code: [{ t: "Depth (recursive and BFS) and diameter, checked against all-pairs BFS on 2,000 random trees (real output at the end)", lang: "Python", src: String.raw`import random
from collections import deque


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right


def max_depth(root):
    """Nodes on the longest root-to-leaf path. O(n) time, O(h) stack."""
    if root is None:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))


def max_depth_bfs(root):
    """Count levels with a queue: no recursion limit on deep trees."""
    depth, q = 0, deque([root] if root else [])
    while q:
        depth += 1
        for _ in range(len(q)):
            n = q.popleft()
            q.extend(c for c in (n.left, n.right) if c)
    return depth


def diameter(root):
    """Edges on the longest path between any two nodes. Each call RETURNS its height
    and RECORDS left + right (the best path bending at this node). O(n)."""
    best = 0

    def height(n):
        nonlocal best
        if n is None:
            return 0
        l, r = height(n.left), height(n.right)
        best = max(best, l + r)
        return 1 + max(l, r)

    height(root)
    return best


def diameter_brute(root):
    """BFS from every node over the undirected tree; the largest distance seen. O(n^2)."""
    adj, stack = {}, [root] if root else []
    while stack:
        n = stack.pop()
        adj.setdefault(n, [])
        for c in (n.left, n.right):
            if c:
                adj[n].append(c)
                adj.setdefault(c, []).append(n)
                stack.append(c)
    best = 0
    for s in adj:
        dist, q = {s: 0}, deque([s])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if v not in dist:
                    dist[v] = dist[u] + 1
                    q.append(v)
        best = max(best, max(dist.values()))
    return best


def random_tree(rng, size):
    if size == 0:
        return None
    left = rng.randint(0, size - 1)
    return TreeNode(size, random_tree(rng, left), random_tree(rng, size - 1 - left))


#      1
#     / \
#    2   3        longest path 4-2-1-3 or 5-2-1-3: 3 edges
#   / \
#  4   5
t = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))
assert max_depth(t) == max_depth_bfs(t) == 3 and diameter(t) == 3
assert max_depth(None) == 0 and diameter(None) == 0 and diameter(TreeNode(1)) == 0
# the longest path need not pass through the root:
deep = TreeNode(1, TreeNode(2, TreeNode(3, TreeNode(4, TreeNode(5))), TreeNode(6, None, TreeNode(7, None, TreeNode(8)))))
assert diameter(deep) == 6 and diameter_brute(deep) == 6
rng = random.Random(105)
for _ in range(2000):
    r = random_tree(rng, rng.randint(0, 25))
    assert max_depth(r) == max_depth_bfs(r)
    assert diameter(r) == diameter_brute(r)
print("all tests passed: fixed trees incl. a diameter that skips the root, 2000 random trees match all-pairs BFS")

# Output when run:
# all tests passed: fixed trees incl. a diameter that skips the root, 2000 random trees match all-pairs BFS` }],
      follow: ["Binary Tree Maximum Path Sum (124) → same shape: return max(0, best single branch) + node.val, record left + right + node.val.", "Minimum depth (111) → BFS and stop at the first leaf; recursive min needs care because a node with one child is not a leaf.", "Diameter of an N-ary tree or a general tree (graph) → keep the two largest child heights; for a general tree, BFS from any node to the farthest, then BFS again from there."]
    },
    {
      q: "Validate whether a binary tree is a binary search tree", l: "coding", src: "Classic · LeetCode 98 Validate Binary Search Tree",
      a: `<h4>What they are testing</h4>
<p>Whether you know that the BST rule applies to whole subtrees, not just parent and child. Taught in lesson 4.</p>
<h4>Brute force</h4>
<p>Apply the definition literally: for every node, check that every value in its left subtree is smaller and every value in its right subtree is larger. O(n²) on a chain. It is the oracle in the tests.</p>
<h4>Key insight and optimal solution</h4>
<p>Each node must sit inside an open interval set by its ancestors. The root may be anything: (−∞, +∞). Going left from a node with value v tightens the upper bound to v; going right tightens the lower bound to v. Check <code>lo &lt; node.val &lt; hi</code> at every node.</p>
<p>Alternative: an in-order traversal of a valid BST is strictly increasing (lesson 3), so walk in-order and compare each value with the previous one, stopping at the first inversion.</p>
<h4>The trap</h4>
<p>Tree <code>5 → (4, 6 → (3, 7))</code>. Every parent-child pair looks right: 4 &lt; 5 &lt; 6 and 3 &lt; 6 &lt; 7. But 3 is in 5's right subtree, so it must be greater than 5. The range check catches it at 3, whose interval is (5, 6). Lesson 4's template shows a local-only check accepting this tree.</p>
<h4>Complexity</h4>
<p>O(n) time, O(h) stack for both methods.</p>
<h4>Edge cases</h4>
<p>Empty tree (valid); duplicates (invalid in the LeetCode version, so use strict comparisons); values equal to the smallest 32-bit integer, which is why the bounds are infinities, not <code>-2**31</code>.</p>
<h4>Common mistakes</h4>
<ul><li>Comparing each node only with its children.</li>
<li>Using sentinel integer bounds that collide with real values.</li>
<li>Using ≤ where the problem forbids duplicates.</li></ul>`,
      code: [{ t: "Range check and in-order check, compared with the O(n²) definition on 4,000 random trees (real output at the end)", lang: "Python", src: String.raw`import random


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right


def is_valid_bst(root):
    """Pass down the open interval (lo, hi) that each node must fall in. O(n) time, O(h) stack."""
    def ok(n, lo, hi):
        if n is None:
            return True
        if not (lo < n.val < hi):
            return False
        return ok(n.left, lo, n.val) and ok(n.right, n.val, hi)
    return ok(root, float("-inf"), float("inf"))


def is_valid_bst_inorder(root):
    """In-order of a BST is strictly increasing. Iterative, stops at the first inversion."""
    stack, prev, n = [], None, root
    while stack or n:
        while n:
            stack.append(n)
            n = n.left
        n = stack.pop()
        if prev is not None and n.val <= prev:
            return False
        prev = n.val
        n = n.right
    return True


def is_valid_bst_brute(root):
    """Definition, literally: every value in the left subtree is smaller, every value in the right is bigger. O(n^2)."""
    def values(n):
        return [] if n is None else values(n.left) + [n.val] + values(n.right)
    def ok(n):
        if n is None:
            return True
        return all(v < n.val for v in values(n.left)) and all(v > n.val for v in values(n.right)) and ok(n.left) and ok(n.right)
    return ok(root)


def random_tree(rng, size, lo, hi, valid):
    if size == 0:
        return None
    left = rng.randint(0, size - 1)
    if valid and hi - lo > 1:
        v = rng.randint(lo + 1, hi - 1)
        return TreeNode(v, random_tree(rng, left, lo, v, True), random_tree(rng, size - 1 - left, v, hi, True))
    return TreeNode(rng.randint(0, 20), random_tree(rng, left, lo, hi, valid), random_tree(rng, size - 1 - left, lo, hi, valid))


assert is_valid_bst(TreeNode(2, TreeNode(1), TreeNode(3)))
assert not is_valid_bst(TreeNode(5, TreeNode(1), TreeNode(4, TreeNode(3), TreeNode(6))))
trap = TreeNode(5, TreeNode(4), TreeNode(6, TreeNode(3), TreeNode(7)))   # each parent-child pair looks fine
assert not is_valid_bst(trap) and not is_valid_bst_inorder(trap)
assert not is_valid_bst(TreeNode(2, TreeNode(2)))                         # duplicates are invalid here
assert is_valid_bst(None) and is_valid_bst(TreeNode(-2**31))              # int-min value with -inf bound
rng = random.Random(106)
valid_count = 0
for i in range(4000):
    r = random_tree(rng, rng.randint(0, 12), -1, 1000, valid=(i % 2 == 0))
    want = is_valid_bst_brute(r)
    valid_count += want
    assert is_valid_bst(r) == is_valid_bst_inorder(r) == want
print("all tests passed: fixed cases incl. the grandparent trap, 4000 random trees (%d valid BSTs) match the O(n^2) definition check" % valid_count)

# Output when run:
# all tests passed: fixed cases incl. the grandparent trap, 4000 random trees (2178 valid BSTs) match the O(n^2) definition check` }],
      follow: ["Recover a BST where exactly two nodes were swapped (99) → in-order traversal finds one or two inversions; swap the first node of the first inversion with the second node of the last.", "Largest BST subtree (333) → post-order returning (is_bst, size, min, max) per subtree.", "Do it in O(1) space → Morris in-order traversal with the same prev comparison."]
    },
    {
      q: "Find the lowest common ancestor of two nodes in a binary tree (and in a BST)", l: "coding", src: "Classic · LeetCode 236 / 235 Lowest Common Ancestor",
      a: `<h4>What they are testing</h4>
<p>Return-values-up reasoning (lesson 3) for the general tree, and using the ordering rule (lesson 4) for the BST version.</p>
<h4>Brute force</h4>
<p>Find the root-to-node path for p and for q, then walk both paths together; the last node they share is the lowest common ancestor (LCA). O(n) time, O(h) extra memory for the paths, and two passes. It is the oracle below.</p>
<h4>Key insight and optimal solution (binary tree)</h4>
<p>Let each call return what it found in its subtree: <code>p</code>, <code>q</code>, their LCA, or <code>None</code>. If the current node is p or q, return it. Otherwise ask both children. If <b>both</b> sides return something, p and q are on different sides, so this node is the LCA. If only one side returns something, pass it up. One pass, O(n).</p>
<p>This also handles a node being its own ancestor: if p is above q, the call returns p as soon as it reaches it, and nothing else is found on the other side.</p>
<h4>Key insight (BST)</h4>
<p>If both values are smaller than the current node, the LCA is on the left; if both are larger, on the right; otherwise the paths split here and this node is the LCA. O(h) time and O(1) space, no recursion needed.</p>
<h4>Complexity</h4>
<p>Binary tree: O(n) time, O(h) stack. BST: O(h) time, O(1) space.</p>
<h4>Edge cases</h4>
<p>p equals q; p is an ancestor of q; duplicate values in a general tree (the tests deliberately use repeated values, so the code compares nodes with <code>is</code>).</p>
<h4>Follow-up: many queries on a fixed tree (binary lifting)</h4>
<p>Each query above costs O(n), or O(depth) if nodes store parent pointers. For many queries, precompute <code>up[k][v]</code>, the 2<sup>k</sup>-th ancestor of v: <code>up[0]</code> is the parent and <code>up[k][v] = up[k−1][up[k−1][v]]</code> (two jumps of 2<sup>k−1</sup>). A query lifts the deeper node by the depth difference, one set bit at a time, then jumps both nodes from the largest k down, but only while their ancestors differ; the answer is then the parent. Real run on a tree with parents <code>[0, 0, 0, 1, 1, 2, 3, 5]</code> (node 0 is the root):</p>
<div class="worked"><code>up[0] (parent):      [0, 0, 0, 1, 1, 2, 3, 5]</code><br><code>up[1] (grandparent): [0, 0, 0, 0, 0, 0, 1, 2]</code><br><code>lca(6, 4) = 1 | lca(6, 7) = 0 | lca(7, 5) = 5</code></div>
<p>Measured, 100,000 nodes and 100,000 queries: on a random tree (maximum depth 26) binary lifting took 65 ms to build plus 116 ms for the queries, and the plain parent walk about 0.1 s, so it was not worth it. On a long, thin tree (maximum depth 66,676) it took 58 ms plus 172 ms, against an estimated 41.6 s for the walk (timed on 2,000 queries). Memory is O(n log n): 17 lists of 100,000 here. Say that it pays off only when the tree is deep and the queries are many.</p>
<h4>Common mistakes</h4>
<ul><li>Comparing values instead of node identity in a tree with duplicates.</li>
<li>Using the BST shortcut on a tree that is not a BST.</li>
<li>Assuming both nodes exist when the problem says they might not; then you must confirm both were actually found.</li></ul>`,
      code: [{ t: "LCA for a binary tree and for a BST, checked against path comparison on 3,000 random trees of each kind (real output at the end)", lang: "Python", src: String.raw`import random


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right


def lca(root, p, q):
    """Binary tree. Each call returns p, q, their LCA, or None from its subtree.
    The first node that gets a non-None answer from BOTH sides is the LCA. O(n)."""
    if root is None or root is p or root is q:
        return root
    left, right = lca(root.left, p, q), lca(root.right, p, q)
    if left and right:
        return root
    return left or right


def lca_bst(root, p, q):
    """BST: walk down; split point is where p and q go different ways. O(h), O(1) space."""
    n = root
    while n:
        if p.val < n.val and q.val < n.val:
            n = n.left
        elif p.val > n.val and q.val > n.val:
            n = n.right
        else:
            return n


def lca_brute(root, p, q):
    """Root-to-node paths for p and q; the last node they share."""
    def path(n, target):
        if n is None:
            return None
        if n is target:
            return [n]
        for c in (n.left, n.right):
            sub = path(c, target)
            if sub:
                return [n] + sub
        return None
    a, b = path(root, p), path(root, q)
    last = None
    for x, y in zip(a, b):
        if x is not y:
            break
        last = x
    return last


def nodes_of(n):
    return [] if n is None else [n] + nodes_of(n.left) + nodes_of(n.right)


def random_tree(rng, size):
    if size == 0:
        return None
    left = rng.randint(0, size - 1)
    return TreeNode(rng.randint(0, 9), random_tree(rng, left), random_tree(rng, size - 1 - left))


def bst_insert(root, v):
    if root is None:
        return TreeNode(v)
    if v < root.val:
        root.left = bst_insert(root.left, v)
    else:
        root.right = bst_insert(root.right, v)
    return root


#        3
#      /   \
#     5     1
#    / \   / \
#   6   2 0   8
#      / \
#     7   4
n7, n4 = TreeNode(7), TreeNode(4)
n2 = TreeNode(2, n7, n4)
n5 = TreeNode(5, TreeNode(6), n2)
n1 = TreeNode(1, TreeNode(0), TreeNode(8))
root = TreeNode(3, n5, n1)
assert lca(root, n5, n1) is root
assert lca(root, n5, n4) is n5          # a node is its own ancestor
assert lca(root, n7, n4) is n2
rng = random.Random(107)
for _ in range(3000):
    r = random_tree(rng, rng.randint(1, 20))                    # duplicate values on purpose: compare nodes, not values
    ns = nodes_of(r)
    p, q = rng.choice(ns), rng.choice(ns)
    assert lca(r, p, q) is lca_brute(r, p, q)
    b = None
    for v in rng.sample(range(100), rng.randint(1, 20)):
        b = bst_insert(b, v)
    bs = nodes_of(b)
    p, q = rng.choice(bs), rng.choice(bs)
    assert lca_bst(b, p, q) is lca_brute(b, p, q) is lca(b, p, q)
print("all tests passed: fixed cases, 3000 random binary trees and 3000 random BSTs match the path-comparison brute force")

# Output when run:
# all tests passed: fixed cases, 3000 random binary trees and 3000 random BSTs match the path-comparison brute force` }, { t: "Binary lifting for many LCA queries, checked against the parent walk on 2,000 random trees, timed on shallow and deep trees (real output at the end)", lang: "Python", src: String.raw`import random
import time


class LCA:
    """Binary lifting. up[k][v] = the 2^k-th ancestor of v (root's ancestor is itself).
    Build O(n log n); each query O(log n). parent[root] == root."""
    def __init__(self, parent, root=0):
        n = len(parent)
        self.LOG = max(1, n.bit_length())
        self.depth = [0] * n
        order = self._bfs_order(parent, root)
        for v in order[1:]:
            self.depth[v] = self.depth[parent[v]] + 1
        self.up = [parent[:]]
        for k in range(1, self.LOG):
            prev = self.up[-1]
            self.up.append([prev[prev[v]] for v in range(n)])   # 2^k = 2^(k-1) twice

    @staticmethod
    def _bfs_order(parent, root):
        kids = [[] for _ in parent]
        for v, p in enumerate(parent):
            if v != root: kids[p].append(v)
        order = [root]
        for v in order: order.extend(kids[v])
        return order

    def query(self, a, b):
        if self.depth[a] < self.depth[b]:
            a, b = b, a
        diff = self.depth[a] - self.depth[b]
        k = 0
        while diff:                         # lift a by diff, one set bit at a time
            if diff & 1: a = self.up[k][a]
            diff >>= 1; k += 1
        if a == b:
            return a
        for k in range(self.LOG - 1, -1, -1):
            if self.up[k][a] != self.up[k][b]:   # jump only while still below the LCA
                a, b = self.up[k][a], self.up[k][b]
        return self.up[0][a]


def naive(parent, depth, a, b):             # walk up one step at a time: O(depth)
    while depth[a] > depth[b]: a = parent[a]
    while depth[b] > depth[a]: b = parent[b]
    while a != b: a, b = parent[a], parent[b]
    return a


if __name__ == "__main__":
    #        0
    #      1   2
    #     3 4    5
    #    6     7
    parent = [0, 0, 0, 1, 1, 2, 3, 5]
    L = LCA(parent)
    print("up[0] (parent):     ", L.up[0])
    print("up[1] (grandparent):", L.up[1])
    print("up[2] (4 up):       ", L.up[2])
    print("lca(6, 4) =", L.query(6, 4), "| lca(6, 7) =", L.query(6, 7), "| lca(7, 5) =", L.query(7, 5))
    rng = random.Random(15)
    for _ in range(2000):
        n = rng.randint(1, 40)
        par = [0] + [rng.randrange(i) for i in range(1, n)]
        L = LCA(par)
        for _ in range(20):
            a, b = rng.randrange(n), rng.randrange(n)
            assert L.query(a, b) == naive(par, L.depth, a, b)
    print("2000 random trees x 20 queries: binary lifting = naive walk")
    n, q = 100_000, 100_000
    for shape, par in (("random tree (shallow)", [0] + [rng.randrange(i) for i in range(1, n)]),
                       ("long thin tree (deep)", [0] + [rng.randrange(max(0, i - 2), i) for i in range(1, n)])):
        qs = [(rng.randrange(n), rng.randrange(n)) for _ in range(q)]
        t0 = time.perf_counter(); L = LCA(par); t1 = time.perf_counter()
        r1 = [L.query(a, b) for a, b in qs]; t2 = time.perf_counter()
        sub = qs[:2000]
        r2 = [naive(par, L.depth, a, b) for a, b in sub]; t3 = time.perf_counter()
        assert r1[:2000] == r2
        print(f"{shape}: max depth {max(L.depth):,} | build {1000*(t1-t0):.0f} ms + {q:,} queries {1000*(t2-t1):.0f} ms | naive walk {(t3-t2)/2000*q:.1f} s for {q:,} queries (timed on 2,000)")` }],
      follow: ["Nodes have parent pointers (1650) → it becomes 'intersection of two linked lists': walk up from both, switching to the other start at the top; they meet at the LCA.", "Many LCA queries on a large static tree → binary lifting: precompute 2^k ancestors, O(log n) per query after O(n log n) preprocessing.", "LCA of a set of nodes (1676) → same recursion, return the node if it is in the set."]
    },
    {
      q: "Return the level-order traversal of a binary tree (values grouped by level)", l: "coding", src: "Classic · LeetCode 102 Binary Tree Level Order Traversal",
      a: `<h4>What they are testing</h4>
<p>BFS with a queue and the "freeze the level size" step. Taught in lesson 3, with the real queue contents for each level of a 7-node tree.</p>
<h4>Brute force / alternative</h4>
<p>A DFS that carries the depth: when you visit a node at depth d, append its value to <code>out[d]</code>, creating that list the first time. Visiting left before right keeps each level in order. Also O(n), and a good fallback; the tests use it as the oracle.</p>
<h4>Key insight and optimal solution</h4>
<p>Use a <code>deque</code>. At the top of the loop the queue holds exactly one whole level, so read <code>len(q)</code> once and pop that many nodes, collecting their values and pushing their children. The children form the next level.</p>
<h4>Complexity</h4>
<p>O(n) time. O(w) memory, where w is the widest level (up to about n/2 for a complete tree).</p>
<h4>Edge cases</h4>
<p>Empty tree (return <code>[]</code>, not <code>[[]]</code>); one node; a lopsided tree with one node per level.</p>
<h4>Common mistakes</h4>
<ul><li>Looping with <code>while q</code> inside a level, which mixes the next level into the current one.</li>
<li><code>list.pop(0)</code> instead of <code>deque.popleft()</code>: O(n) per pop (lesson 7 measured the difference).</li>
<li>Pushing <code>None</code> children and then crashing on <code>None.val</code>.</li></ul>`,
      code: [{ t: "BFS by level, checked against a depth-tagged DFS on 3,000 random trees (real output at the end)", lang: "Python", src: String.raw`import random
from collections import deque


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right


def level_order(root):
    """BFS; len(q) at the top of the loop is exactly the size of the current level. O(n)."""
    if root is None:
        return []
    out, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            n = q.popleft()
            level.append(n.val)
            if n.left:
                q.append(n.left)
            if n.right:
                q.append(n.right)
        out.append(level)
    return out


def level_order_dfs(root):
    """Alternative (and our brute-force check): pre-order DFS carrying the depth; left before right keeps the order."""
    out = []

    def go(n, d):
        if n is None:
            return
        if d == len(out):
            out.append([])
        out[d].append(n.val)
        go(n.left, d + 1)
        go(n.right, d + 1)

    go(root, 0)
    return out


def random_tree(rng, size):
    if size == 0:
        return None
    left = rng.randint(0, size - 1)
    return TreeNode(rng.randint(0, 99), random_tree(rng, left), random_tree(rng, size - 1 - left))


t = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
assert level_order(t) == [[3], [9, 20], [15, 7]]
assert level_order(None) == [] and level_order(TreeNode(1)) == [[1]]
lopsided = TreeNode(1, None, TreeNode(2, TreeNode(3)))
assert level_order(lopsided) == [[1], [2], [3]]
rng = random.Random(108)
for _ in range(3000):
    r = random_tree(rng, rng.randint(0, 30))
    assert level_order(r) == level_order_dfs(r)
print("all tests passed: fixed trees, 3000 random trees match the depth-tagged DFS")

# Output when run:
# all tests passed: fixed trees, 3000 random trees match the depth-tagged DFS` }],
      follow: ["Zigzag order (103) → same BFS, reverse every other level (or append to a deque from alternating ends).", "Right side view (199) → last value of each level; or DFS visiting right first and recording the first node seen at each depth.", "Bottom-up order (107) → same BFS, reverse the final list."]
    },
    {
      q: "Serialize and deserialize a binary tree", l: "coding", src: "Classic · LeetCode 297 Serialize and Deserialize Binary Tree",
      a: `<h4>What they are testing</h4>
<p>Whether you understand that a traversal order alone does not identify a tree, and how null markers fix that. Uses the pre-order traversal from lesson 3.</p>
<h4>Why a plain traversal is not enough</h4>
<p>The trees "1 with left child 2" and "1 with right child 2" both have pre-order <code>1, 2</code>. Without more information the parser cannot tell them apart. (Two traversals together, such as pre-order plus in-order, do identify a tree with distinct values, but that breaks with duplicates.)</p>
<h4>Key insight and optimal solution</h4>
<p>Write the pre-order traversal and output a marker, <code>#</code>, for every missing child. The real output for the tree 1 → (2, 3 → (4, 5)) is <code>1,2,#,#,3,4,#,#,5,#,#</code>. To read it back, consume tokens in the same pre-order: a value creates a node, then recursively read its left subtree and its right subtree; a <code>#</code> returns <code>None</code>. The markers tell the parser exactly where each subtree ends.</p>
<h4>Complexity</h4>
<p>O(n) time and O(n) output size: a tree of n nodes has n + 1 empty children, so 2n + 1 tokens (the tests check this count on 3,000 random trees). Recursion depth is O(h).</p>
<h4>Edge cases</h4>
<p>Empty tree (<code>"#"</code>); negative and multi-digit values (hence the comma separator, not single characters); mirror-image shapes with the same values.</p>
<h4>Common mistakes</h4>
<ul><li>Leaving out null markers.</li>
<li>Splitting on characters, which breaks <code>-12</code>.</li>
<li>Using a shared index variable incorrectly between recursive calls; an iterator (<code>next(tokens)</code>) avoids that.</li>
<li>Deep, untrusted input: recursion can hit the limit (lesson 2), so cap the depth or parse iteratively.</li></ul>`,
      code: [{ t: "Pre-order codec with null markers; 3,000 random trees round-trip exactly (real output at the end)", lang: "Python", src: String.raw`import random


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right


def serialize(root):
    """Pre-order with '#' for every missing child. n nodes -> 2n + 1 tokens. O(n)."""
    out = []

    def go(n):
        if n is None:
            out.append("#")
            return
        out.append(str(n.val))
        go(n.left)
        go(n.right)

    go(root)
    return ",".join(out)


def deserialize(data):
    """Read tokens in the same pre-order; '#' ends a branch. O(n)."""
    tokens = iter(data.split(","))

    def go():
        t = next(tokens)
        if t == "#":
            return None
        n = TreeNode(int(t))
        n.left = go()
        n.right = go()
        return n

    return go()


def same(a, b):                                   # structural equality: the brute-force check
    if a is None or b is None:
        return a is b
    return a.val == b.val and same(a.left, b.left) and same(a.right, b.right)


def random_tree(rng, size):
    if size == 0:
        return None
    left = rng.randint(0, size - 1)
    return TreeNode(rng.randint(-1000, 1000), random_tree(rng, left), random_tree(rng, size - 1 - left))


t = TreeNode(1, TreeNode(2), TreeNode(3, TreeNode(4), TreeNode(5)))
print("serialize:", serialize(t))
assert serialize(t) == "1,2,#,#,3,4,#,#,5,#,#"
assert same(deserialize(serialize(t)), t)
assert serialize(None) == "#" and deserialize("#") is None
a = TreeNode(1, TreeNode(2))                       # same values, different shapes
b = TreeNode(1, None, TreeNode(2))
assert serialize(a) != serialize(b)
rng = random.Random(109)
for _ in range(3000):
    size = rng.randint(0, 30)
    r = random_tree(rng, size)
    s = serialize(r)
    assert same(deserialize(s), r) and serialize(deserialize(s)) == s
    assert len(s.split(",")) == 2 * size + 1                  # n values + (n + 1) null markers
print("all tests passed: fixed cases incl. negative values and mirror shapes, 3000 random trees round-trip exactly")

# Output when run:
# serialize: 1,2,#,#,3,4,#,#,5,#,#
# all tests passed: fixed cases incl. negative values and mirror shapes, 3000 random trees round-trip exactly` }],
      follow: ["Serialize a BST more compactly (449) → pre-order without null markers is enough, because bounds tell the parser where each subtree ends.", "N-ary tree → write each node's value followed by its child count, or use a closing marker after each node's children.", "Production equivalent → JSON or protobuf with nested messages; mention depth limits when deserializing untrusted input."]
    },
    {
      q: "Find the k-th largest element in an unsorted array (heap and quickselect)", l: "coding", src: "Classic · LeetCode 215 Kth Largest Element in an Array",
      a: `<h4>What they are testing</h4>
<p>The top-k heap pattern (lesson 5), knowledge of quickselect, and honest reasoning about which is faster in practice.</p>
<h4>Brute force</h4>
<p>Sort in descending order and take index k − 1. O(n log n). Correct, and the oracle below.</p>
<h4>Optimal option 1: min-heap of size k</h4>
<p>Keep the k largest values seen so far in a min-heap. Its top is the smallest of them, which is exactly the k-th largest. A new value larger than the top replaces it (<code>heapreplace</code>). O(n log k) time, O(k) memory, and it works on a stream.</p>
<h4>Optimal option 2: quickselect</h4>
<p>Pick a random pivot and split the values into larger, equal and smaller. If the larger group has at least k values, the answer is in it; if larger plus equal reaches k, the pivot is the answer; otherwise continue in the smaller group with k reduced. Each step discards a random fraction of the data, so the expected time is O(n). The worst case is O(n²), with very unlucky pivots; random pivots make that extremely unlikely. The three-way split keeps it fast when there are many duplicates.</p>
<h4>Real timings (k = n/100 + 1)</h4>
<pre class="snip">all tests passed: fixed cases incl. duplicates, 3000 random arrays match sorting
n =     1,000, k =    11: sort 0.06 ms, heap 0.02 ms, quickselect 0.05 ms
n =    10,000, k =   101: sort 0.80 ms, heap 0.14 ms, quickselect 0.18 ms
n =   100,000, k =  1001: sort 10.55 ms, heap 1.85 ms, quickselect 6.84 ms
n = 1,000,000, k = 10001: sort 146.77 ms, heap 25.08 ms, quickselect 50.19 ms</pre>
<p>The heap won at every size here, because k is small and <code>heapq</code> is written in C, while this quickselect builds Python lists. Sorting was slowest but within a small factor. In an interview, give the complexities, then say that constant factors decide in practice and you would measure.</p>
<h4>Edge cases</h4>
<p>k = 1 and k = n; duplicates (they count separately: the 4th largest of <code>[3,2,3,1,2,4,5,5,6]</code> is 4); a one-element array.</p>
<h4>Common mistakes</h4>
<ul><li>Using a max-heap of all n values: O(n + k log n) and O(n) memory, which loses the streaming advantage.</li>
<li>Quickselect with the first element as pivot: O(n²) on sorted input.</li>
<li>Removing duplicates, which changes the answer.</li></ul>`,
      code: [{ t: "Sort, size-k heap and three-way quickselect, compared on 3,000 random arrays and timed (real output at the end)", lang: "Python", src: String.raw`import heapq
import random
import time


def kth_largest_sort(nums, k):
    """Brute force: sort descending. O(n log n)."""
    return sorted(nums, reverse=True)[k - 1]


def kth_largest_heap(nums, k):
    """Min-heap of the k largest seen so far; its top is the answer. O(n log k) time, O(k) space."""
    h = nums[:k]
    heapq.heapify(h)
    for x in nums[k:]:
        if x > h[0]:
            heapq.heapreplace(h, x)
    return h[0]


def kth_largest_quickselect(nums, k):
    """Partition around a random pivot, keep only the side that holds the answer.
    Expected O(n), worst case O(n^2). Three-way split handles many duplicates."""
    a = nums
    while True:
        pivot = random.choice(a)
        bigger = [x for x in a if x > pivot]
        equal = [x for x in a if x == pivot]
        if k <= len(bigger):
            a = bigger
        elif k <= len(bigger) + len(equal):
            return pivot
        else:
            k -= len(bigger) + len(equal)
            a = [x for x in a if x < pivot]


for f in (kth_largest_sort, kth_largest_heap, kth_largest_quickselect):
    assert f([3, 2, 1, 5, 6, 4], 2) == 5
    assert f([3, 2, 3, 1, 2, 4, 5, 5, 6], 4) == 4      # duplicates count separately
    assert f([7], 1) == 7 and f([2, 2, 2], 3) == 2
rng = random.Random(110)
random.seed(110)
for _ in range(3000):
    nums = [rng.randint(-20, 20) for _ in range(rng.randint(1, 40))]
    k = rng.randint(1, len(nums))
    want = kth_largest_sort(nums, k)
    assert kth_largest_heap(nums, k) == want == kth_largest_quickselect(nums, k)
print("all tests passed: fixed cases incl. duplicates, 3000 random arrays match sorting")
for n in (1_000, 10_000, 100_000, 1_000_000):
    nums = [rng.random() for _ in range(n)]
    k = n // 100 + 1
    row = []
    for f in (kth_largest_sort, kth_largest_heap, kth_largest_quickselect):
        t = time.perf_counter()
        f(nums, k)
        row.append("%s %.2f ms" % (f.__name__.replace("kth_largest_", ""), 1000 * (time.perf_counter() - t)))
    print("n = %9s, k = %5d:" % (format(n, ","), k), ", ".join(row))

# Output when run:
# all tests passed: fixed cases incl. duplicates, 3000 random arrays match sorting
# n =     1,000, k =    11: sort 0.06 ms, heap 0.02 ms, quickselect 0.05 ms
# n =    10,000, k =   101: sort 0.80 ms, heap 0.14 ms, quickselect 0.18 ms
# n =   100,000, k =  1001: sort 10.55 ms, heap 1.85 ms, quickselect 6.84 ms
# n = 1,000,000, k = 10001: sort 146.77 ms, heap 25.08 ms, quickselect 50.19 ms` }],
      follow: ["Top k frequent elements (347) → count with Counter, then heap of size k on counts, or bucket sort by frequency for O(n).", "Kth largest in a stream (703) → keep the size-k min-heap as a class; each add is O(log k).", "Data spread over 100 machines → each returns its local top k; merge 100·k candidates with a heap of size k."]
    },
    {
      q: "Find the median from a data stream", l: "coding", src: "Classic · LeetCode 295 Find Median from Data Stream",
      a: `<h4>What they are testing</h4>
<p>The two-heaps pattern (lesson 5): keeping a split point between two halves of a changing collection.</p>
<h4>Brute force</h4>
<p>Keep a sorted list and insert each number with <code>bisect.insort</code>; the median is the middle element (or the average of the two middle ones). Median is O(1), but each insert shifts elements: O(n).</p>
<h4>Key insight and optimal solution</h4>
<p>The median only needs the largest value of the smaller half and the smallest value of the larger half. Keep the smaller half in a <b>max-heap</b> (<code>low</code>; Python stores negated values) and the larger half in a <b>min-heap</b> (<code>high</code>). Keep <code>len(low)</code> equal to <code>len(high)</code> or one more.</p>
<p>To add x: push it into <code>low</code>; move <code>low</code>'s largest into <code>high</code> (this keeps every value in <code>low</code> ≤ every value in <code>high</code>); if <code>high</code> is now bigger, move its smallest back. The median is <code>low</code>'s top for an odd count, or the average of both tops.</p>
<h4>Complexity</h4>
<p>Add O(log n), median O(1), memory O(n).</p>
<h4>Real timings: n adds, reading the median after each</h4>
<pre class="snip">all tests passed: fixed streams, 1000 random streams match a sorted list after every add
n =    10,000: MedianBrute 0.006 s, MedianFinder 0.005 s
n =   100,000: MedianBrute 0.360 s, MedianFinder 0.060 s
n = 1,000,000: MedianBrute 45.375 s, MedianFinder 0.699 s</pre>
<p>At 10,000 numbers the sorted list is as fast, because its shift is a single fast memory move. By a million it is far slower: the O(n) shift dominates. This is where "fine for tens of thousands" (lesson 4) stops being fine.</p>
<h4>Edge cases</h4>
<p>One number; two numbers (average of two); duplicates; negative values; an even count giving a non-integer median such as 1.5.</p>
<h4>Common mistakes</h4>
<ul><li>Balancing sizes but not order: pushing x straight into whichever heap is smaller can leave a value in <code>low</code> larger than one in <code>high</code>. The tests check both invariants after every add.</li>
<li>Forgetting to negate when pushing to or reading from the max-heap.</li>
<li>Integer division for the even case.</li></ul>`,
      code: [{ t: "Two-heaps median checked against a sorted list after every add on 1,000 random streams, then timed (real output at the end)", lang: "Python", src: String.raw`import bisect
import heapq
import random
import time


class MedianFinder:
    """Two heaps. low is a max-heap (stored negated) holding the smaller half; high is a min-heap
    holding the larger half. Invariant: len(low) == len(high) or len(low) == len(high) + 1.
    add: O(log n). median: O(1)."""

    def __init__(self):
        self.low, self.high = [], []

    def add(self, x):
        heapq.heappush(self.low, -x)                            # 1. into the low half
        heapq.heappush(self.high, -heapq.heappop(self.low))     # 2. its largest moves up: halves stay ordered
        if len(self.high) > len(self.low):                      # 3. rebalance sizes
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def median(self):
        if len(self.low) > len(self.high):
            return float(-self.low[0])
        return (-self.low[0] + self.high[0]) / 2


class MedianBrute:
    """Keep a sorted list. insort is O(n) per add (it shifts elements), median O(1)."""

    def __init__(self):
        self.a = []

    def add(self, x):
        bisect.insort(self.a, x)

    def median(self):
        n = len(self.a)
        return float(self.a[n // 2]) if n % 2 else (self.a[n // 2 - 1] + self.a[n // 2]) / 2


m = MedianFinder()
m.add(1); m.add(2)
assert m.median() == 1.5
m.add(3)
assert m.median() == 2.0
m = MedianFinder()
for x in [5, 15, 1, 3]:
    m.add(x)
assert m.median() == 4.0                                        # sorted: 1 3 5 15
rng = random.Random(111)
for _ in range(1000):
    a, b = MedianFinder(), MedianBrute()
    for _ in range(rng.randint(1, 60)):
        x = rng.randint(-50, 50)
        a.add(x); b.add(x)
        assert a.median() == b.median()
        assert len(a.low) - len(a.high) in (0, 1) and (not a.high or -a.low[0] <= a.high[0])
print("all tests passed: fixed streams, 1000 random streams match a sorted list after every add")
for n in (10_000, 100_000, 1_000_000):
    xs = [rng.random() for _ in range(n)]
    row = []
    for cls in (MedianBrute, MedianFinder):
        s = cls()
        t = time.perf_counter()
        for x in xs:
            s.add(x)
            s.median()
        row.append("%s %.3f s" % (cls.__name__, time.perf_counter() - t))
    print("n = %9s:" % format(n, ","), ", ".join(row))

# Output when run:
# all tests passed: fixed streams, 1000 random streams match a sorted list after every add
# n =    10,000: MedianBrute 0.006 s, MedianFinder 0.005 s
# n =   100,000: MedianBrute 0.360 s, MedianFinder 0.060 s
# n = 1,000,000: MedianBrute 45.375 s, MedianFinder 0.699 s` }],
      follow: ["All numbers are in [0, 100] → counting array of 101 buckets, median by walking counts: O(1) insert, O(100) query.", "Sliding window median (480) → two heaps plus lazy deletion with a 'to delete' counter, or a sorted list with bisect for moderate k.", "p99 latency on a live service → exact two heaps grow without bound; use t-digest, HDR histograms or DDSketch for approximate quantiles in bounded memory."]
    },
    {
      q: "Count the number of islands in a grid of '1' (land) and '0' (water)", l: "coding", src: "Classic · LeetCode 200 Number of Islands",
      a: `<h4>What they are testing</h4>
<p>Seeing a grid as a graph (lesson 7) and counting connected components with a flood fill.</p>
<h4>Approach</h4>
<p>Scan every cell. Each time you meet land that has not been visited, that is a new island: add one, then visit every land cell connected to it (up, down, left, right) and mark them, so they are not counted again. The real labelling for the classic example:</p>
<div class="tbl"><table><thead><tr><th>Grid row</th><th>Island number each land cell got</th></tr></thead><tbody><tr><td><code>1 1 0 0 0</code></td><td><code>1 1 · · ·</code></td></tr><tr><td><code>1 1 0 0 0</code></td><td><code>1 1 · · ·</code></td></tr><tr><td><code>0 0 1 0 0</code></td><td><code>· · 2 · ·</code></td></tr><tr><td><code>0 0 0 1 1</code></td><td><code>· · · 3 3</code></td></tr></tbody></table></div>
<p>Three flood fills, three islands. Diagonal neighbours do not connect: the test grid <code>101 / 010 / 101</code> has 5 islands.</p>
<h4>Brute force / cross-check</h4>
<p>There is no slower "obvious" method worth coding; instead the tests compare with an independent method, union-find over land cells (lesson 9), on 2,000 random grids.</p>
<h4>Implementation choices</h4>
<p>Use an explicit stack, not recursion: a 1,000 × 1,000 all-land grid is one island of a million cells, which would need a million nested calls. The test runs exactly that grid. Mark cells when you push them, so no cell is pushed twice. Work on a copy if the caller's grid must not change.</p>
<h4>Complexity</h4>
<p>O(rows × cols) time: each cell is pushed at most once. O(rows × cols) memory in the worst case for the stack and copy.</p>
<h4>Edge cases</h4>
<p>Empty grid, all water, all land, single cell, one row or one column.</p>
<h4>Common mistakes</h4>
<ul><li>Recursive DFS on large grids: <code>RecursionError</code>.</li>
<li>Including diagonals.</li>
<li>Bounds checks in the wrong order, reading <code>grid[r][-1]</code>, which in Python silently wraps to the last column.</li>
<li>Comparing with the integer 1 when the grid holds the string <code>"1"</code>.</li></ul>`,
      code: [{ t: "Iterative flood fill checked against union-find on 2,000 random grids, plus a million-cell island (real output at the end)", lang: "Python", src: String.raw`import random


def num_islands(grid):
    """Scan every cell; each unvisited '1' starts a flood fill that sinks its whole island.
    Iterative DFS (a list as a stack) so big islands cannot hit the recursion limit. O(rows * cols)."""
    if not grid:
        return 0
    g = [list(row) for row in grid]                 # copy: do not destroy the caller's grid
    rows, cols, count = len(g), len(g[0]), 0
    for r in range(rows):
        for c in range(cols):
            if g[r][c] != "1":
                continue
            count += 1
            g[r][c] = "0"                           # mark when pushing, so no cell is pushed twice
            stack = [(r, c)]
            while stack:
                y, x = stack.pop()
                for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                    if 0 <= ny < rows and 0 <= nx < cols and g[ny][nx] == "1":
                        g[ny][nx] = "0"
                        stack.append((ny, nx))
    return count


def num_islands_dsu(grid):
    """Independent check: union-find over land cells, joining each cell to its right and lower neighbour."""
    rows, cols = len(grid), len(grid[0]) if grid else 0
    parent = {(r, c): (r, c) for r in range(rows) for c in range(cols) if grid[r][c] == "1"}

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    count = len(parent)
    for (r, c) in list(parent):
        for nb in ((r + 1, c), (r, c + 1)):
            if nb in parent:
                a, b = find((r, c)), find(nb)
                if a != b:
                    parent[a] = b
                    count -= 1
    return count


grid = ["11000",
        "11000",
        "00100",
        "00011"]
assert num_islands(grid) == 3
assert num_islands(["111", "010", "111"]) == 1
assert num_islands(["101", "010", "101"]) == 5     # diagonals do not connect
assert num_islands([]) == 0 and num_islands(["0"]) == 0 and num_islands(["1"]) == 1
assert grid[0] == "11000"                           # input untouched
rng = random.Random(112)
for _ in range(2000):
    rows, cols = rng.randint(1, 9), rng.randint(1, 9)
    p = rng.random()
    g = ["".join("1" if rng.random() < p else "0" for _ in range(cols)) for _ in range(rows)]
    assert num_islands(g) == num_islands_dsu(g)
big = ["1" * 1000] * 1000                           # one island of 1,000,000 cells
print("1000 x 1000 all-land grid:", num_islands(big), "island (no RecursionError: iterative)")
print("all tests passed: fixed grids incl. diagonals, 2000 random grids match union-find")

# Output when run:
# 1000 x 1000 all-land grid: 1 island (no RecursionError: iterative)
# all tests passed: fixed grids incl. diagonals, 2000 random grids match union-find` }],
      follow: ["Max area of island (695) → return the size of each flood fill and keep the maximum.", "Number of distinct island shapes (694) → record each island's cells relative to its first cell (or the DFS direction string) and put the tuple in a set.", "Land arrives one cell at a time (305) → union-find, decrementing the count on each successful union."]
    },
    {
      q: "Clone an undirected graph (deep copy every node and edge)", l: "coding", src: "Classic · LeetCode 133 Clone Graph",
      a: `<h4>What they are testing</h4>
<p>Graph traversal with cycles (lesson 7) and the idea that the visited set can be a map from original to copy.</p>
<h4>Key insight and optimal solution</h4>
<p>BFS (or DFS) from the given node with a dict <code>copies</code> from each original node to its clone. When you first see a node, create its clone immediately and enqueue the original. Then, for every edge u → v, append <code>copies[v]</code> to <code>copies[u].neighbors</code>. The dict does two jobs: it is the visited set, so cycles do not loop forever, and it finds the clone of a neighbour that was already created.</p>
<h4>Why "create on first sight"</h4>
<p>If you only create a clone when you pop a node, a neighbour seen twice before being popped gets two different clones, and the copy is no longer the same graph.</p>
<h4>How the tests check a deep copy</h4>
<p>There is no simpler reference implementation, so the tests check the defining properties: no node object is shared between the original and the copy, both have the same number of nodes, and every node has the same value and the same neighbour values. 2,000 random graphs, including self-loops and isolated nodes.</p>
<h4>Complexity</h4>
<p>O(V + E) time and O(V) extra memory.</p>
<h4>Edge cases</h4>
<p>Input <code>None</code>; a single node with no neighbours; a self-loop; a cycle back to the start node.</p>
<h4>Common mistakes</h4>
<ul><li>Keeping a separate visited set and clone map that get out of step.</li>
<li>Returning a clone that still points at original neighbours (a shallow copy).</li>
<li>Recursive DFS on a long chain: recursion limit.</li></ul>`,
      code: [{ t: "BFS clone with an old-to-new map; 2,000 random graphs verified as deep copies (real output at the end)", lang: "Python", src: String.raw`import random
from collections import deque


class Node:
    def __init__(self, val=0, neighbors=None):
        self.val = val
        self.neighbors = neighbors if neighbors is not None else []


def clone_graph(node):
    """BFS with a map old -> new. The map is both the 'visited' set and the way to find
    the copy of a neighbour that was already created. O(V + E)."""
    if node is None:
        return None
    copies = {node: Node(node.val)}
    q = deque([node])
    while q:
        u = q.popleft()
        for v in u.neighbors:
            if v not in copies:
                copies[v] = Node(v.val)             # create on first sight, BEFORE it is processed
                q.append(v)
            copies[u].neighbors.append(copies[v])
    return copies[node]


def all_nodes(start):
    seen, stack = {start}, [start]
    while stack:
        for v in stack.pop().neighbors:
            if v not in seen:
                seen.add(v)
                stack.append(v)
    return seen


def make_graph(n, edges):                            # undirected, values 1..n
    nodes = [Node(i + 1) for i in range(n)]
    for a, b in edges:
        nodes[a].neighbors.append(nodes[b])
        if a != b:
            nodes[b].neighbors.append(nodes[a])
    return nodes


def check(original):
    copy = clone_graph(original)
    old, new = all_nodes(original), all_nodes(copy)
    assert not (old & new)                          # no node shared: it is a deep copy
    assert len(old) == len(new)
    shape = lambda ns: sorted((n.val, sorted(v.val for v in n.neighbors)) for n in ns)
    assert shape(old) == shape(new)                 # same values, same adjacency


# the LeetCode example: 1-2, 2-3, 3-4, 4-1
nodes = make_graph(4, [(0, 1), (1, 2), (2, 3), (3, 0)])
check(nodes[0])
assert clone_graph(None) is None
solo = Node(1)
assert clone_graph(solo) is not solo and clone_graph(solo).neighbors == []
self_loop = make_graph(1, [(0, 0)])
check(self_loop[0])
rng = random.Random(113)
for _ in range(2000):
    n = rng.randint(1, 12)
    edges = {(rng.randrange(n), rng.randrange(n)) for _ in range(rng.randint(0, 20))}
    check(make_graph(n, list(edges))[0])
print("all tests passed: 4-cycle, single node, self-loop, 2000 random graphs cloned with no shared nodes and identical adjacency")

# Output when run:
# all tests passed: 4-cycle, single node, self-loop, 2000 random graphs cloned with no shared nodes and identical adjacency` }],
      follow: ["Copy list with random pointer (138) → same map from old to new; or the O(1)-space interleave trick (insert each copy after its original, set randoms, then split).", "Clone a directed graph with weights → same approach, copy (neighbour, weight) pairs.", "Deep copy in Python → copy.deepcopy uses exactly this memo dictionary internally to handle cycles."]
    },
    {
      q: "Course Schedule I and II: can all courses be finished, and in what order?", l: "coding", src: "Classic · LeetCode 207 / 210 Course Schedule I and II",
      a: `<h4>What they are testing</h4>
<p>Recognising a topological sort, getting the edge direction right, and detecting a cycle. Lesson 8 shows Kahn's algorithm step by step and what happens when a cycle is added.</p>
<h4>Brute force</h4>
<p>Try every ordering of the courses and check whether one respects all prerequisites. O(n! · E): only usable for tiny n, which is exactly how the tests use it (n ≤ 6, 3,000 random cases).</p>
<h4>Key insight and optimal solution</h4>
<p>A pair <code>[a, b]</code> means "take b before a", so add the edge <b>b → a</b> and increase a's in-degree. Start a queue with every course whose in-degree is 0. Pop one, add it to the order, and decrement the in-degree of every course that needs it, enqueueing those that reach 0. If the order contains all courses, return it (Course Schedule II) or True (Course Schedule I). If it is shorter, some courses wait on each other in a cycle: return <code>[]</code> or False.</p>
<h4>Complexity</h4>
<p>O(V + E) time and memory.</p>
<h4>Edge cases</h4>
<p>No prerequisites (any order); a course that requires itself (a cycle of length one); duplicate pairs (they add the same edge twice and the same in-degree twice, which still works); disconnected groups of courses.</p>
<h4>Common mistakes</h4>
<ul><li>Edge direction reversed: you get a reversed order that still passes the cycle check.</li>
<li>DFS with only a visited set, reporting a cycle on a diamond (lesson 8).</li>
<li>Recursive DFS on 2,000 chained courses: recursion limit. Kahn's is iterative.</li></ul>`,
      fig: { svg: `<svg viewBox="0 0 720 310" role="img" aria-label="Seven pipeline tasks as a DAG with in-degrees and Kahn output order, plus the edge that creates a cycle"><path class="ar" d="M 139 77 L 167.2 86.7"/><path class="ar" d="M 141 130.6 L 165.1 125.3"/><path class="ar" d="M 262.3 132 L 359.6 210.5"/><path class="ar" d="M 141 235 L 320 235"/><path class="ar" d="M 413.7 213 L 503.4 129.7"/><path class="ar" d="M 555.3 127 L 616.7 180.4"/><path class="ar" d="M 301 125.3 L 581.1 190.2"/><path class="ar-w" d="M 645 227 L 645 292 L 235 292 L 235 136"/><text class="t-s" x="440" y="286" text-anchor="middle">add report → clean: a cycle (Kahn gets stuck)</text><rect class="n-ai" x="9" y="33" width="132" height="44" rx="8"/><text class="t-m" x="75" y="52" text-anchor="middle">fetch_matches</text><text class="t-s" x="75" y="69" text-anchor="middle">in-degree 0 · out #1</text><rect class="n-ai" x="9" y="123" width="132" height="44" rx="8"/><text class="t-m" x="75" y="142" text-anchor="middle">fetch_odds</text><text class="t-s" x="75" y="159" text-anchor="middle">in-degree 0 · out #2</text><rect class="n-ai" x="9" y="213" width="132" height="44" rx="8"/><text class="t-m" x="75" y="232" text-anchor="middle">fetch_injuries</text><text class="t-s" x="75" y="249" text-anchor="middle">in-degree 0 · out #3</text><rect class="n" x="169" y="88" width="132" height="44" rx="8"/><text class="t-m" x="235" y="107" text-anchor="middle">clean</text><text class="t-s" x="235" y="124" text-anchor="middle">in-degree 2 · out #4</text><rect class="n" x="324" y="213" width="132" height="44" rx="8"/><text class="t-m" x="390" y="232" text-anchor="middle">features</text><text class="t-s" x="390" y="249" text-anchor="middle">in-degree 2 · out #5</text><rect class="n" x="464" y="83" width="132" height="44" rx="8"/><text class="t-m" x="530" y="102" text-anchor="middle">train</text><text class="t-s" x="530" y="119" text-anchor="middle">in-degree 1 · out #6</text><rect class="n" x="585" y="183" width="120" height="44" rx="8"/><text class="t-m" x="645" y="202" text-anchor="middle">report</text><text class="t-s" x="645" y="219" text-anchor="middle">in-degree 2 · out #7</text></svg>`, cap: "Lesson 8's real Kahn run on a 7-task DAG: starting in-degrees and output positions. The red edge creates a cycle that stops Kahn's algorithm after 3 tasks." },
      code: [{ t: "Kahn's algorithm for Course Schedule I and II, checked against trying every permutation (real output at the end)", lang: "Python", src: String.raw`import itertools
import random
from collections import deque


def find_order(num_courses, prerequisites):
    """Course Schedule II. [a, b] means 'take b before a', i.e. an edge b -> a.
    Kahn's algorithm: repeatedly take a course with no unmet prerequisite. O(V + E).
    Returns [] if a cycle makes it impossible."""
    adj = [[] for _ in range(num_courses)]
    indeg = [0] * num_courses
    for a, b in prerequisites:
        adj[b].append(a)
        indeg[a] += 1
    q = deque(i for i in range(num_courses) if indeg[i] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == num_courses else []


def can_finish(num_courses, prerequisites):          # Course Schedule I
    return len(find_order(num_courses, prerequisites)) == num_courses


def valid(order, n, prereqs):
    pos = {c: i for i, c in enumerate(order)}
    return sorted(order) == list(range(n)) and all(pos[b] < pos[a] for a, b in prereqs)


def can_finish_brute(n, prereqs):                    # try every ordering: O(n!), fine for n <= 6
    return any(valid(p, n, prereqs) for p in itertools.permutations(range(n)))


assert can_finish(2, [[1, 0]]) and not can_finish(2, [[1, 0], [0, 1]])
order = find_order(4, [[1, 0], [2, 0], [3, 1], [3, 2]])
assert valid(order, 4, [[1, 0], [2, 0], [3, 1], [3, 2]]) and order[0] == 0 and order[-1] == 3
assert find_order(1, []) == [0] and find_order(3, []) == [0, 1, 2]
assert not can_finish(1, [[0, 0]])                   # self-prerequisite is a cycle of length 1
assert can_finish(3, [[1, 0], [1, 0]])               # duplicate edges are fine
rng = random.Random(114)
for _ in range(3000):
    n = rng.randint(1, 6)
    pre = [[rng.randrange(n), rng.randrange(n)] for _ in range(rng.randint(0, 8))]
    order = find_order(n, pre)
    expect = can_finish_brute(n, pre)
    assert can_finish(n, pre) == expect
    assert (order == []) == (not expect) and (not order or valid(order, n, pre))
print("example order:", find_order(4, [[1, 0], [2, 0], [3, 1], [3, 2]]))
print("all tests passed: fixed cases incl. self-loop and duplicate edges, 3000 random graphs match trying every permutation")

# Output when run:
# example order: [0, 1, 2, 3]
# all tests passed: fixed cases incl. self-loop and duplicate edges, 3000 random graphs match trying every permutation` }],
      follow: ["Minimum number of semesters (1136) → Kahn by levels; the level count is the answer if no cycle.", "Return the actual cycle for a helpful error → DFS keeping the grey path on a stack; when you hit a grey node, slice the stack from it.", "Alien Dictionary (269) → derive edges from the first differing character of each adjacent word pair, then topological sort; reject a word that is followed by its own prefix."]
    },
    {
      q: "Rotting Oranges: minutes until every fresh orange rots (multi-source BFS)", l: "coding", src: "Classic · LeetCode 994 Rotting Oranges",
      a: `<h4>What they are testing</h4>
<p>Multi-source BFS: starting BFS from many cells at once, with each BFS layer meaning one unit of time. Builds on lesson 7.</p>
<h4>Brute force</h4>
<p>Simulate minute by minute: scan the whole grid, find fresh oranges next to a rotten one, rot them all at once, repeat until nothing changes. O((rows × cols)²) in the worst case. It is the oracle in the tests.</p>
<h4>Key insight and optimal solution</h4>
<p>Put <b>every</b> rotten orange in the queue at minute 0. Process the queue one layer at a time; each layer is one minute, and every fresh neighbour reached in that layer rots and joins the next layer. Count the fresh oranges at the start and subtract as they rot. At the end, if any are left, some orange is unreachable: return −1. Real minute at which each cell rots in the classic example:</p>
<div class="tbl"><table><thead><tr><th>Grid row (2 rotten, 1 fresh, 0 empty)</th><th>Minute each cell rots</th></tr></thead><tbody><tr><td><code>2 1 1</code></td><td><code>0 1 2</code></td></tr><tr><td><code>1 1 0</code></td><td><code>1 2 ·</code></td></tr><tr><td><code>0 1 1</code></td><td><code>· 3 4</code></td></tr></tbody></table></div>
<p>The last orange rots at minute 4, so the answer is 4.</p>
<h4>Complexity</h4>
<p>O(rows × cols) time and memory: each cell enters the queue at most once.</p>
<h4>Edge cases</h4>
<p>No fresh oranges at all (answer 0, even with no rotten ones); fresh oranges but no rotten ones (−1); a fresh orange walled off by empty cells (−1); two sources spreading towards each other (the tests include <code>[2,1,1,1,2]</code>, answer 2).</p>
<h4>Common mistakes</h4>
<ul><li>Running a separate BFS from each rotten orange and taking the maximum: wrong, because the nearest source should win, and slower.</li>
<li>Counting one extra minute after the last layer, when the loop runs once more with nothing left to rot. The loop above stops when no fresh oranges remain.</li>
<li>Rotting cells in place while scanning the same minute (brute force), so rot spreads several cells in one minute.</li></ul>`,
      code: [{ t: "Multi-source BFS checked against a minute-by-minute simulation on 3,000 random grids (real output at the end)", lang: "Python", src: String.raw`import random
from collections import deque


def oranges_rotting(grid):
    """Multi-source BFS: every rotten orange starts in the queue at minute 0.
    Each BFS layer is one minute. O(rows * cols)."""
    g = [row[:] for row in grid]
    rows, cols = len(g), len(g[0])
    q = deque((r, c) for r in range(rows) for c in range(cols) if g[r][c] == 2)
    fresh = sum(row.count(1) for row in g)
    minutes = 0
    while q and fresh:
        for _ in range(len(q)):                      # one layer = one minute
            r, c = q.popleft()
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < rows and 0 <= nc < cols and g[nr][nc] == 1:
                    g[nr][nc] = 2
                    fresh -= 1
                    q.append((nr, nc))
        minutes += 1
    return -1 if fresh else minutes


def oranges_rotting_brute(grid):
    """Simulate minute by minute: rescan the whole grid each minute. O((rows * cols)^2)."""
    g = [row[:] for row in grid]
    rows, cols = len(g), len(g[0])
    minutes = 0
    while True:
        new = [(r, c) for r in range(rows) for c in range(cols) if g[r][c] == 1 and any(
            0 <= r + dr < rows and 0 <= c + dc < cols and g[r + dr][c + dc] == 2
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)))]
        if not new:
            break
        for r, c in new:
            g[r][c] = 2
        minutes += 1
    return -1 if any(1 in row for row in g) else minutes


assert oranges_rotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]) == 4
assert oranges_rotting([[2, 1, 1], [0, 1, 1], [1, 0, 1]]) == -1   # bottom-left orange is cut off
assert oranges_rotting([[0, 2]]) == 0                               # nothing fresh: zero minutes
assert oranges_rotting([[0]]) == 0 and oranges_rotting([[1]]) == -1
assert oranges_rotting([[2, 1, 1, 1, 2]]) == 2                      # two sources meet in the middle
rng = random.Random(115)
for _ in range(3000):
    rows, cols = rng.randint(1, 7), rng.randint(1, 7)
    g = [[rng.choice((0, 1, 1, 1, 2)) for _ in range(cols)] for _ in range(rows)]
    assert oranges_rotting(g) == oranges_rotting_brute(g)
print("all tests passed: fixed grids incl. unreachable and two-source cases, 3000 random grids match the minute-by-minute simulation")

# Output when run:
# all tests passed: fixed grids incl. unreachable and two-source cases, 3000 random grids match the minute-by-minute simulation` }],
      follow: ["Distance of every cell to the nearest 0 (542) → multi-source BFS from all zeros, writing distances instead of minutes.", "Different spread speeds per cell → weights appear, so switch to Dijkstra from a super source.", "Real-world analogue → incident blast radius: BFS from all failing services over the dependency graph; layer k = services affected after k hops."]
    },
    {
      q: "Network Delay Time: how long until a signal from node k reaches every node?", l: "coding", src: "Classic · LeetCode 743 Network Delay Time",
      a: `<h4>What they are testing</h4>
<p>Recognising single-source shortest paths with non-negative weights, i.e. Dijkstra (lesson 10), and reading the question's real ask: the time for the <b>last</b> node to hear the signal.</p>
<h4>Brute force</h4>
<p>Bellman-Ford: relax every edge n − 1 times. O(V · E). Correct for these inputs and the oracle in the tests.</p>
<h4>Key insight and optimal solution</h4>
<p>The signal reaches each node along its fastest path, so compute shortest distances from k with Dijkstra: a min-heap of <code>(time, node)</code>, skip stale entries, relax each outgoing edge. The answer is the <b>largest</b> of the shortest distances, because the network is done when the slowest node hears it. If any node is unreachable, return −1.</p>
<p>Example from the tests: edges 1→2 costing 10, 1→3 costing 1 and 3→2 costing 1. Node 2 hears at time 2 via node 3, not 10 directly. Lesson 10 shows the same effect on a real heap trace.</p>
<h4>Complexity</h4>
<p>O((V + E) log V) time, O(V + E) memory.</p>
<h4>Edge cases</h4>
<p>One node (answer 0); edges are one-way, so a node may reach others but not be reached; zero-weight edges; parallel edges with different weights.</p>
<h4>Common mistakes</h4>
<ul><li>BFS by edge count: ignores the weights.</li>
<li>Returning the sum of distances, or the distance to node n, instead of the maximum.</li>
<li>Off-by-one with 1-based node numbers: size the arrays n + 1 and ignore index 0 in the maximum.</li>
<li>Not skipping stale heap entries, which is still correct but can do far more work.</li></ul>`,
      code: [{ t: "Dijkstra for network delay, checked against Bellman-Ford on 3,000 random graphs (real output at the end)", lang: "Python", src: String.raw`import heapq
import random


def network_delay_time(times, n, k):
    """times[i] = (u, v, w): a signal takes w ms from u to v. Nodes are 1..n.
    Dijkstra from k; the answer is the largest shortest-path distance, or -1 if some node is unreachable.
    O((V + E) log V)."""
    adj = [[] for _ in range(n + 1)]
    for u, v, w in times:
        adj[u].append((v, w))
    dist = [float("inf")] * (n + 1)
    dist[k] = 0
    heap = [(0, k)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue                                  # stale heap entry
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
    worst = max(dist[1:])
    return -1 if worst == float("inf") else worst


def network_delay_brute(times, n, k):
    """Bellman-Ford: relax every edge n - 1 times. O(V * E)."""
    dist = [float("inf")] * (n + 1)
    dist[k] = 0
    for _ in range(n - 1):
        for u, v, w in times:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    worst = max(dist[1:])
    return -1 if worst == float("inf") else worst


assert network_delay_time([(2, 1, 1), (2, 3, 1), (3, 4, 1)], 4, 2) == 2
assert network_delay_time([(1, 2, 1)], 2, 1) == 1
assert network_delay_time([(1, 2, 1)], 2, 2) == -1                     # edges are one-way
assert network_delay_time([(1, 2, 10), (1, 3, 1), (3, 2, 1)], 3, 1) == 2   # two hops beat one slow hop
assert network_delay_time([], 1, 1) == 0
rng = random.Random(116)
for _ in range(3000):
    n = rng.randint(1, 8)
    times = [(rng.randint(1, n), rng.randint(1, n), rng.randint(0, 20)) for _ in range(rng.randint(0, 25))]
    k = rng.randint(1, n)
    assert network_delay_time(times, n, k) == network_delay_brute(times, n, k)
print("all tests passed: fixed cases incl. one-way edges and zero edges, 3000 random graphs match Bellman-Ford")

# Output when run:
# all tests passed: fixed cases incl. one-way edges and zero edges, 3000 random graphs match Bellman-Ford` }],
      follow: ["Cheapest flights within K stops (787) → Bellman-Ford for K + 1 rounds using a copy of dist per round, or Dijkstra on (node, stops) states.", "Path with maximum probability (1514) → Dijkstra with a max-heap on probability and multiplication instead of addition.", "Many queries on a static road graph → precompute (contraction hierarchies) or bidirectional Dijkstra / A* to cut explored nodes."]
    },
    {
      q: "Redundant Connection: which edge can be removed to turn the graph back into a tree?", l: "coding", src: "Classic · LeetCode 684 Redundant Connection",
      a: `<h4>What they are testing</h4>
<p>Union-find (lesson 9): an edge whose two endpoints are already in the same group closes a cycle.</p>
<h4>Brute force</h4>
<p>Try removing each edge, starting from the last, and check with a DFS whether the remaining n − 1 edges form a tree (connected, no cycle). The first that works is the answer. O(n²). It is the oracle below.</p>
<h4>Key insight and optimal solution</h4>
<p>Add the edges one by one to a union-find. A tree on n nodes has n − 1 edges; this graph has n, so exactly one edge closes the single cycle. When <code>find(a) == find(b)</code> before a union, a and b are already connected, so the edge a–b closes the cycle. Return it.</p>
<p>The problem asks for the answer that appears <b>last</b> in the input among the cycle's edges. Union-find naturally returns that one: all earlier cycle edges were added without closing anything, and the cycle only closes when its last edge in input order arrives.</p>
<h4>Complexity</h4>
<p>O(n · α(n)), effectively O(n), and O(n) memory.</p>
<h4>Edge cases</h4>
<p>A two-node graph with a duplicated edge (answer: the second copy); the cycle using the first edge of the input; edges listed in either direction (<code>[2, 1]</code> versus <code>[1, 2]</code>). The tests build a random tree, add one random extra edge, shuffle, and flip directions at random.</p>
<h4>Common mistakes</h4>
<ul><li>Returning the first edge found on the cycle by DFS instead of the last in input order.</li>
<li>Confusing this with the directed version (LeetCode 685), where a node can also end up with two parents.</li>
<li>Indexing <code>parent</code> from 0 when nodes are numbered from 1.</li></ul>`,
      code: [{ t: "Union-find solution checked against remove-and-check on 3,000 random trees plus one edge (real output at the end)", lang: "Python", src: String.raw`import random


def find_redundant_connection(edges):
    """n nodes (1..n), n edges: a tree plus one extra edge. Union the endpoints of each edge in order;
    the first edge whose endpoints already share a root closes the cycle. It is also the LAST edge
    of the cycle in input order, which is the answer the problem asks for. O(n * alpha(n))."""
    parent = list(range(len(edges) + 1))
    size = [1] * (len(edges) + 1)

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]          # path halving
            x = parent[x]
        return x

    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra == rb:
            return [a, b]
        if size[ra] < size[rb]:
            ra, rb = rb, ra
        parent[rb] = ra
        size[ra] += size[rb]
    return []


def is_tree(n, edges):                              # connected with n - 1 edges
    adj = {i: [] for i in range(1, n + 1)}
    for a, b in edges:
        adj[a].append(b)
        adj[b].append(a)
    seen, stack = {1}, [1]
    while stack:
        for v in adj[stack.pop()]:
            if v not in seen:
                seen.add(v)
                stack.append(v)
    return len(edges) == n - 1 and len(seen) == n


def redundant_brute(edges):
    """Try removing each edge, last first; the first removal that leaves a tree is the answer. O(n^2)."""
    n = len(edges)
    for i in range(n - 1, -1, -1):
        if is_tree(n, edges[:i] + edges[i + 1:]):
            return edges[i]
    return []


assert find_redundant_connection([[1, 2], [1, 3], [2, 3]]) == [2, 3]
assert find_redundant_connection([[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]) == [1, 4]
assert find_redundant_connection([[1, 2], [2, 1]]) == [2, 1]        # two nodes, parallel edge
rng = random.Random(117)
for _ in range(3000):
    n = rng.randint(2, 12)
    tree = [[rng.randint(1, v - 1), v] for v in range(2, n + 1)]  # random tree on 1..n
    a, b = rng.randint(1, n), rng.randint(1, n)
    while a == b:
        a, b = rng.randint(1, n), rng.randint(1, n)
    edges = tree + [[a, b]]
    rng.shuffle(edges)
    edges = [e if rng.random() < 0.5 else e[::-1] for e in edges]
    assert find_redundant_connection(edges) == redundant_brute(edges)
print("all tests passed: fixed cases, 3000 random trees-plus-one-edge match remove-and-check")

# Output when run:
# all tests passed: fixed cases, 3000 random trees-plus-one-edge match remove-and-check` }],
      follow: ["Directed version (685) → a node may have two parents; check the two candidate edges for the node with in-degree 2, then use union-find for the cycle.", "Number of provinces (547) → union every connected pair; answer = number of successful-union decrements from n.", "Accounts merge (721) → union all emails within each account, then group emails by root."]
    },
    {
      q: "Implement a Trie, then find every dictionary word on a letter board (Word Search II)", l: "coding", src: "Classic · LeetCode 208 Implement Trie / 212 Word Search II",
      a: `<h4>What they are testing</h4>
<p>Building a trie (lesson 11), then using it to prune a backtracking search over a board.</p>
<h4>Part 1: the trie</h4>
<p>Each node is a dict of children; a special key, <code>"$"</code>, marks the end of a word and stores the word itself. <code>insert</code>, <code>search</code> and <code>startsWith</code> each walk one character at a time: O(L) for a word of length L. <code>search</code> also checks the end marker, so after inserting only "apple", <code>search("app")</code> is False and <code>startsWith("app")</code> is True.</p>
<h4>Part 2 brute force</h4>
<p>Run an ordinary word search (DFS from every cell, no cell reused within a path) for each word separately. For W words that is W full board searches. It is the oracle in the tests.</p>
<h4>Key insight and optimal solution</h4>
<p>Put all the words in the trie, then run one DFS from every cell that walks the board and the trie <b>together</b>. Moving to a neighbouring cell is only allowed if its letter is a child of the current trie node, so any path that is not a prefix of some word stops immediately. When a node has the end marker, record the word and remove the marker so it is reported once. Mark a cell as used (<code>#</code>) while it is on the current path and restore it on the way back: this "choose, explore, undo" is backtracking, the first topic of Core · 3. Finally, delete trie branches that have become empty, so later searches skip them.</p>
<h4>Complexity</h4>
<p>Building the trie: O(total letters). Search: in the worst case O(rows × cols × 4 × 3^(L−1)) for the longest word length L (four first moves, then at most three, since you cannot step back), but the trie pruning makes real boards much faster than that bound.</p>
<h4>Edge cases</h4>
<p>A word that needs the same cell twice (not allowed: the tests check <code>"aba"</code> on a two-cell board); duplicate words in the input; a word that is a prefix of another; a 1 × 1 board.</p>
<h4>Common mistakes</h4>
<ul><li>Restarting the trie walk from the root for every board cell inside the DFS.</li>
<li>Forgetting to restore the cell after exploring it.</li>
<li>Reporting a word twice because it can be traced in two ways.</li></ul>`,
      code: [{ t: "Trie plus Word Search II with pruning, checked against one search per word on 1,500 random boards (real output at the end)", lang: "Python", src: String.raw`import random


class Trie:
    """LeetCode 208. Each node is a dict of children; the key '$' marks the end of a word."""

    def __init__(self):
        self.root = {}

    def insert(self, word):
        n = self.root
        for ch in word:
            n = n.setdefault(ch, {})
        n["$"] = word                              # store the word itself: handy for Word Search II

    def _walk(self, s):
        n = self.root
        for ch in s:
            if ch not in n:
                return None
            n = n[ch]
        return n

    def search(self, word):
        n = self._walk(word)
        return n is not None and "$" in n

    def startsWith(self, prefix):
        return self._walk(prefix) is not None


def find_words(board, words):
    """Word Search II. One DFS from every cell, walking the board and the trie together.
    The trie prunes any path that is not a prefix of some word. Found words are removed
    so they are reported once, and empty trie branches are cut off as we return."""
    trie = Trie()
    for w in words:
        trie.insert(w)
    rows, cols, found = len(board), len(board[0]), []

    def dfs(r, c, parent):
        ch = board[r][c]
        node = parent[ch]
        if "$" in node:
            found.append(node.pop("$"))            # report once
        board[r][c] = "#"                          # mark as used on this path
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] in node:
                dfs(nr, nc, node)
        board[r][c] = ch                           # un-mark: other paths may use this cell
        if not node:
            parent.pop(ch)                         # prune a branch with nothing left to find

    for r in range(rows):
        for c in range(cols):
            if board[r][c] in trie.root:
                dfs(r, c, trie.root)
    return found


def exists(board, word):                           # brute force: one ordinary word search per word
    rows, cols = len(board), len(board[0])

    def dfs(r, c, i, used):
        if board[r][c] != word[i] or (r, c) in used:
            return False
        if i == len(word) - 1:
            return True
        used.add((r, c))
        ok = any(0 <= nr < rows and 0 <= nc < cols and dfs(nr, nc, i + 1, used)
                 for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)))
        used.discard((r, c))
        return ok

    return any(dfs(r, c, 0, set()) for r in range(rows) for c in range(cols))


t = Trie()
t.insert("apple")
assert t.search("apple") and not t.search("app") and t.startsWith("app")
t.insert("app")
assert t.search("app")
board = [list("oaan"), list("etae"), list("ihkr"), list("iflv")]
assert sorted(find_words([row[:] for row in board], ["oath", "pea", "eat", "rain"])) == ["eat", "oath"]
assert find_words([list("ab")], ["aba"]) == []     # a cell cannot be reused
assert find_words([list("a")], ["a", "a"]) == ["a"]
rng = random.Random(118)
for _ in range(1500):
    rows, cols = rng.randint(1, 4), rng.randint(1, 4)
    b = [[rng.choice("abc") for _ in range(cols)] for _ in range(rows)]
    ws = list({"".join(rng.choice("abc") for _ in range(rng.randint(1, 6))) for _ in range(rng.randint(1, 15))})
    want = sorted(w for w in ws if exists(b, w))
    assert sorted(find_words([row[:] for row in b], ws)) == want
print("all tests passed: trie basics, the LeetCode board, no cell reuse, 1500 random boards match one search per word")

# Output when run:
# all tests passed: trie basics, the LeetCode board, no cell reuse, 1500 random boards match one search per word` }],
      follow: ["Add and search with '.' wildcard (211) → at a '.', DFS into every child of the current trie node.", "Memory is tight → use a 26-slot array per node in Go/C++, or a compressed radix trie; in Python, __slots__ classes cut per-node overhead versus dicts.", "Autocomplete with popularity → cache the top-k completions at each node, updated on insert."]
    },
    {
      q: "Word Ladder: fewest one-letter changes to turn beginWord into endWord", l: "coding", src: "Classic · LeetCode 127 Word Ladder",
      a: `<h4>What they are testing</h4>
<p>Spotting a hidden graph (words are nodes, one-letter changes are edges) and running BFS on it efficiently (lesson 7).</p>
<h4>Brute force</h4>
<p>BFS where, for every word taken from the queue, you compare it with every word in the dictionary to find those one letter apart: O(N² · L) for N words of length L. It is the oracle in the tests.</p>
<h4>Key insight and optimal solution</h4>
<p>Two words are neighbours if they match a common <b>wildcard pattern</b>: "hot" and "dot" both match <code>*ot</code>. Build a dict from each pattern to the words matching it (each word of length L has L patterns). Then BFS from the begin word: for each pattern of the current word, every word in that bucket is a neighbour. After a bucket has been used once, empty it, because all of its words are already queued. The real buckets for "hot": <code>{'*ot': ['hot', 'dot', 'lot'], 'h*t': ['hot', 'hit'], 'ho*': ['hot']}</code>. Real BFS layers for the classic example:</p>
<div class="tbl"><table><thead><tr><th>Ladder length</th><th>Words first reached at that length</th></tr></thead><tbody><tr><td>1</td><td><code>[hit]</code></td></tr><tr><td>2</td><td><code>[hot]</code></td></tr><tr><td>3</td><td><code>[dot, lot]</code></td></tr><tr><td>4</td><td><code>[dog, log]</code></td></tr><tr><td>5</td><td><code>[cog]</code></td></tr></tbody></table></div>
<p>"cog" is first reached at length 5: hit → hot → dot → dog → cog. BFS guarantees no shorter ladder exists.</p>
<h4>Complexity</h4>
<p>O(N · L²): N words, L patterns each, and building each pattern string costs L.</p>
<h4>Edge cases</h4>
<p>The end word missing from the list (answer 0); begin and end two letters apart with nothing in between (0); the begin word not in the list (allowed); duplicates in the list.</p>
<h4>Common mistakes</h4>
<ul><li>Returning the number of changes (4) when the problem asks for the number of words (5).</li>
<li>DFS: finds a ladder, not the shortest.</li>
<li>Trying all 26 letters at every position against a list (not a set): O(N) per lookup.</li>
<li>Marking words visited when popped instead of when queued.</li></ul>`,
      code: [{ t: "Wildcard-bucket BFS checked against compare-every-pair BFS on 3,000 random dictionaries (real output at the end)", lang: "Python", src: String.raw`import random
from collections import defaultdict, deque


def ladder_length(begin, end, word_list):
    """BFS over words; neighbours share a wildcard pattern such as 'h*t'.
    Returns the number of WORDS in the shortest ladder (begin and end included), 0 if none.
    O(N * L^2): N words, L letters, building each pattern costs L."""
    words = set(word_list)
    if end not in words:
        return 0
    buckets = defaultdict(list)
    for w in words | {begin}:
        for i in range(len(w)):
            buckets[w[:i] + "*" + w[i + 1:]].append(w)
    dist, q = {begin: 1}, deque([begin])
    while q:
        w = q.popleft()
        if w == end:
            return dist[w]
        for i in range(len(w)):
            pattern = w[:i] + "*" + w[i + 1:]
            for v in buckets[pattern]:
                if v not in dist:
                    dist[v] = dist[w] + 1
                    q.append(v)
            buckets[pattern] = []                    # every word in this bucket is now queued: never scan it again
    return 0


def ladder_brute(begin, end, word_list):
    """BFS where neighbours are found by comparing against every word: O(N^2 * L)."""
    words = list(set(word_list))
    if end not in words:
        return 0
    one_apart = lambda a, b: sum(x != y for x, y in zip(a, b)) == 1
    dist, q = {begin: 1}, deque([begin])
    while q:
        w = q.popleft()
        if w == end:
            return dist[w]
        for v in words:
            if v not in dist and one_apart(w, v):
                dist[v] = dist[w] + 1
                q.append(v)
    return 0


assert ladder_length("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]) == 5   # hit hot dot dog cog
assert ladder_length("hit", "cog", ["hot", "dot", "dog", "lot", "log"]) == 0          # end not in the list
assert ladder_length("a", "c", ["a", "b", "c"]) == 2
assert ladder_length("hot", "dog", ["hot", "dog"]) == 0                               # two letters apart
rng = random.Random(119)
for _ in range(3000):
    L = rng.randint(1, 3)
    wl = ["".join(rng.choice("abc") for _ in range(L)) for _ in range(rng.randint(1, 15))]
    b = "".join(rng.choice("abc") for _ in range(L))
    e = rng.choice(wl)
    assert ladder_length(b, e, wl) == ladder_brute(b, e, wl)
print("all tests passed: fixed cases, 3000 random dictionaries match the compare-every-pair BFS")

# Output when run:
# all tests passed: fixed cases, 3000 random dictionaries match the compare-every-pair BFS` }],
      follow: ["Return all shortest ladders (126) → BFS recording parents per layer (only from the previous layer), then DFS back from endWord to enumerate paths.", "Huge dictionary, many queries → precompute buckets once and serve with bidirectional BFS.", "Minimum genetic mutation (433) → identical structure with a 4-letter alphabet."]
    },
    {
      q: "Construct Binary Tree from Preorder and Inorder Traversal (values are distinct).", l: "coding", src: "Grind 75 · NeetCode 150 · LeetCode 105",
      a: `<h4>Clarify</h4><p>Are the values distinct? (Yes; without that the tree is not determined.) Up to 3,000 nodes on LeetCode. Can the lists be empty? Return None.</p>
<h4>Brute force</h4><p>The direct recursion: root = <code>preorder[0]</code>, find it in inorder with <code>index()</code>, slice both lists into left and right parts, recurse. Correct, but O(n²) on a skewed tree because every call scans and copies.</p>
<h4>Key insight → optimal</h4><p>Preorder is root, left subtree, right subtree; inorder is left subtree, root, right subtree (lesson 3). Build a dict value → inorder index once. Recurse on an inorder range <code>[lo, hi)</code>; take the next value from preorder with a single moving pointer as the root, split the range at its inorder index, build the left subtree first (preorder lists it first), then the right. Real trace on preorder <code>[3, 9, 20, 15, 7]</code>, inorder <code>[9, 3, 15, 20, 7]</code>: root 3 splits inorder into [9] and [15, 20, 7]; then root 9 (leaf); then root 20 splits [15, 20, 7] into [15] and [7].</p>
<h4>Complexity</h4><p>O(n) time, O(n) memory for the dict, plus O(h) recursion depth. Measured in lesson 3 on a 10,000-node skewed tree: 6.2 ms against 1,104 ms for the slicing version.</p>
<h4>Edge cases and tests</h4><p>Empty lists; one node; negative values; a tree that is a left chain or a right chain (deep recursion: for very deep trees in Python raise the recursion limit or convert to an explicit stack). Random trees turned into traversals and rebuilt, compared node by node; the inorder + postorder version is checked the same way.</p>
<div class="worked"><b>Real run of the code below:</b> <code>4 example asserts passed; 3000 random trees rebuilt exactly from preorder+inorder and from inorder+postorder</code></div>
<h4>Common mistakes</h4><ul><li>Building the right subtree before the left: the preorder pointer then hands left-subtree values to the right side.</li><li>Off-by-one in slice sizes when using slices: the left part of preorder is <code>preorder[1 : k + 1]</code> where k is the number of nodes in the left subtree.</li><li>Searching the whole inorder list instead of the current range, or using <code>index()</code> inside the recursion (O(n²)).</li></ul>`,
      code: [{ t: "Index-map rebuild from preorder+inorder and from inorder+postorder, 3,000 random trees", lang: "Python", src: String.raw`import random
from typing import List, Optional


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right


def build_tree(preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:
    """LeetCode 105. preorder = root, left subtree, right subtree; inorder = left, root, right.
    A dict gives the root's inorder position in O(1); index bounds replace slices. O(n)."""
    where = {v: i for i, v in enumerate(inorder)}
    nxt = 0

    def go(lo: int, hi: int) -> Optional[TreeNode]:
        nonlocal nxt
        if lo == hi:
            return None
        root = TreeNode(preorder[nxt]); nxt += 1
        k = where[root.val]
        root.left = go(lo, k)
        root.right = go(k + 1, hi)
        return root
    return go(0, len(inorder))


def build_tree_post(inorder: List[int], postorder: List[int]) -> Optional[TreeNode]:
    """LeetCode 106. Read postorder from the END: root, then the RIGHT subtree, then the left."""
    where = {v: i for i, v in enumerate(inorder)}
    nxt = len(postorder) - 1

    def go(lo: int, hi: int) -> Optional[TreeNode]:
        nonlocal nxt
        if lo == hi:
            return None
        root = TreeNode(postorder[nxt]); nxt -= 1
        k = where[root.val]
        root.right = go(k + 1, hi)                  # right first: we are reading backwards
        root.left = go(lo, k)
        return root
    return go(0, len(inorder))


def pre(r): return [] if r is None else [r.val] + pre(r.left) + pre(r.right)
def ino(r): return [] if r is None else ino(r.left) + [r.val] + ino(r.right)
def post(r): return [] if r is None else post(r.left) + post(r.right) + [r.val]


def same(a, b):
    if a is None or b is None:
        return a is b
    return a.val == b.val and same(a.left, b.left) and same(a.right, b.right)


def random_tree(rng, n):
    vals = rng.sample(range(-100, 100), n)
    def make(vs):
        if not vs:
            return None
        k = rng.randrange(len(vs))
        return TreeNode(vs[k], make(vs[:k]), make(vs[k + 1:]))
    return make(vals)


if __name__ == "__main__":
    t = build_tree([3, 9, 20, 15, 7], [9, 3, 15, 20, 7])
    assert pre(t) == [3, 9, 20, 15, 7] and ino(t) == [9, 3, 15, 20, 7]
    assert same(build_tree_post([9, 3, 15, 20, 7], [9, 15, 7, 20, 3]), t)
    assert build_tree([], []) is None and build_tree([-1], [-1]).val == -1
    rng = random.Random(20)
    trials = 3000
    for _ in range(trials):
        r = random_tree(rng, rng.randint(0, 20))
        assert same(build_tree(pre(r), ino(r)), r)
        assert same(build_tree_post(ino(r), post(r)), r)
    print("4 example asserts passed;", trials, "random trees rebuilt exactly from preorder+inorder and from inorder+postorder")` }],
      follow: ["Inorder + postorder (LeetCode 106)? → read postorder from the end: root, then build the RIGHT subtree before the left.", "Preorder + postorder (LeetCode 889)? → only determined for full binary trees (every node has 0 or 2 children); otherwise any valid tree is accepted.", "Rebuild a BST from its preorder alone (LeetCode 1008)? → the BST ordering replaces inorder: recurse with (low, high) value bounds, O(n)."]
    },
    {
      q: "Possible Bipartition: n people and a list of dislike pairs. Can everyone be split into two groups so that no pair who dislike each other are in the same group?", l: "coding", src: "LeetCode 886 Possible Bipartition · LeetCode 785 Is Graph Bipartite?",
      a: `<h4>Clarify</h4><p>People numbered 1..n? Can a person have no dislikes (an isolated node)? Can the dislike graph be disconnected? Yes to all. Groups may have any size, including empty.</p>
<h4>Brute force</h4><p>Try all 2ⁿ ways to split the people and check every pair: O(2ⁿ · E). Fine as the test oracle for n ≤ 12.</p>
<h4>Key insight → optimal</h4><p>Make a graph with one node per person and one edge per dislike pair. The question is "is this graph bipartite?" (lesson 7). Colour each uncoloured person 1 and run DFS or BFS, giving every neighbour the opposite colour; an edge with equal colours at both ends means no split exists. Real run in lesson 7: six players were split into {Ade, Cruz, Eli} and {Bo, Dan, Finn}; adding the rivalry Cruz–Eli created the odd cycle Cruz, Bo, Ade, Finn, Eli, and the answer became False.</p>
<h4>Complexity</h4><p>O(V + E) time and memory: every person is coloured once and every dislike pair is looked at twice.</p>
<h4>Edge cases and tests</h4><p>No dislikes → True; a triangle → False; an odd ring of 5 → False; an even ring → True; several separate components, one of them odd → False. 3,000 random dislike lists checked against the 2ⁿ brute force, for both the DFS version and a union-find version.</p>
<div class="worked"><b>Real run of the code below:</b> <code>2 versions x 4 example asserts passed; 3000 random dislike lists match trying all 2^n splits</code></div>
<h4>Common mistakes</h4><ul><li>Starting the search only from person 1, so other components are never checked.</li><li>Storing each dislike in one direction only: the graph is undirected.</li><li>Recursive DFS on 2,000+ people in a long chain: fine on LeetCode's limits, but say you would use an explicit stack for big inputs (the code does).</li></ul>`,
      code: [{ t: "DFS colouring and a union-find version, checked against all 2^n splits on 3,000 random inputs", lang: "Python", src: String.raw`import random
from itertools import product
from typing import List


def possible_bipartition(n: int, dislikes: List[List[int]]) -> bool:
    """LeetCode 886: people 1..n; can they be split into two groups with no dislike pair
    inside a group? Same as: is the dislike graph bipartite? Iterative DFS colouring, O(V + E)."""
    adj = [[] for _ in range(n + 1)]
    for a, b in dislikes:
        adj[a].append(b); adj[b].append(a)
    colour = [0] * (n + 1)                 # 0 = uncoloured, 1 and -1 are the two groups
    for s in range(1, n + 1):
        if colour[s]:
            continue
        colour[s] = 1
        stack = [s]
        while stack:
            u = stack.pop()
            for v in adj[u]:
                if colour[v] == colour[u]:
                    return False               # a dislike pair in the same group: odd cycle
                if not colour[v]:
                    colour[v] = -colour[u]
                    stack.append(v)
    return True


def possible_bipartition_uf(n: int, dislikes: List[List[int]]) -> bool:
    """Union-find alternative: everyone a person dislikes must end up in ONE group
    (the other side), so union all of u's neighbours; fail if u joins its own neighbour's group."""
    parent = list(range(n + 1))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]; x = parent[x]
        return x
    adj = [[] for _ in range(n + 1)]
    for a, b in dislikes:
        adj[a].append(b); adj[b].append(a)
    for u in range(1, n + 1):
        for v in adj[u]:
            if find(u) == find(v):
                return False
            parent[find(v)] = find(adj[u][0])
    return True


def brute(n, dislikes):
    return any(all(c[a - 1] != c[b - 1] for a, b in dislikes) for c in product((0, 1), repeat=n))


if __name__ == "__main__":
    for f in (possible_bipartition, possible_bipartition_uf):
        assert f(4, [[1, 2], [1, 3], [2, 4]]) is True
        assert f(3, [[1, 2], [1, 3], [2, 3]]) is False
        assert f(5, [[1, 2], [2, 3], [3, 4], [4, 5], [1, 5]]) is False
        assert f(1, []) is True
    rng = random.Random(21)
    trials = 3000
    for _ in range(trials):
        n = rng.randint(1, 12)
        pairs = [[a, b] for a in range(1, n + 1) for b in range(a + 1, n + 1)]
        d = rng.sample(pairs, rng.randint(0, min(len(pairs), n + 2)))
        want = brute(n, d)
        assert possible_bipartition(n, d) == want and possible_bipartition_uf(n, d) == want, (n, d)
    print("2 versions x 4 example asserts passed;", trials, "random dislike lists match trying all 2^n splits")` }],
      follow: ["Is Graph Bipartite (LeetCode 785), adjacency list given, 0-indexed? → the same colouring loop over every node.", "Return the two groups, or the odd cycle as proof? → read groups from the colours; for the cycle, walk both ends of the bad edge up the BFS tree (lesson 7).", "Split into k ≥ 3 groups? → graph k-colouring, NP-hard: backtracking for small n; that is why two groups are special."]
    },
    {
      q: "Min Cost to Connect All Points: given up to 1,000 points, the cost of joining two points is their Manhattan distance. Return the minimum total cost to connect all points.", l: "coding", src: "NeetCode 150 (Advanced Graphs) · LeetCode 1584",
      a: `<h4>Clarify</h4><p>Any two points may be joined directly? Yes, so the graph is complete. Are points distinct? Yes. One point → 0. Coordinates up to 10⁶ in absolute value, so sums fit easily.</p>
<h4>Brute force</h4><p>Try every set of n − 1 edges and keep the cheapest that connects everything: exponential. Useful only as an oracle for n ≤ 6.</p>
<h4>Key insight → optimal</h4><p>"Connect everything as cheaply as possible" is a minimum spanning tree (lessons 9 and 10). Kruskal works but must build and sort all n(n − 1)/2 = 499,500 edges. Because the graph is complete, array-based Prim is better: keep <code>best[v]</code>, the cheapest link from the tree to each outside point; each round add the outside point with the smallest <code>best</code> and update the others with their distance to it. Real Prim run on the example <code>(0,0), (2,2), (3,10), (5,2), (7,0)</code>: add 0, then 1 (cost 4), 3 (3), 4 (4), 2 (9): total <b>20</b>.</p>
<h4>Complexity</h4><p>Array Prim: O(n²) time, O(n) memory, no edge list. Kruskal: O(n² log n) time and O(n²) memory. Measured at 1,000 points: Prim 80 ms, Kruskal 255 ms.</p>
<h4>Edge cases and tests</h4><p>One point → 0; points on a line; duplicate distances (ties do not change the total). 1,000 random point sets compared across Prim, Kruskal and the brute force.</p>
<div class="worked"><b>Real run of the code below:</b> <code>3 example asserts passed; 1000 random point sets: Prim == Kruskal == brute force</code><br><code>1,000 points (the problem's maximum): Prim O(V^2) 80 ms, Kruskal with 499,500 edges 255 ms</code></div>
<h4>Common mistakes</h4><ul><li>Running Dijkstra and summing distances from point 0: that is a shortest-path tree, not a minimum spanning tree, and costs more in general.</li><li>Heap Prim that pushes all n² edges up front: correct but slow and memory-hungry.</li><li>Adding a point's <code>best</code> before marking it as in the tree, or updating points already in the tree.</li></ul>`,
      code: [{ t: "Array-based Prim checked against Kruskal and a brute force on 1,000 random point sets, timed at 1,000 points", lang: "Python", src: String.raw`import heapq
import random
import time
from itertools import combinations
from typing import List


def min_cost_connect_points(points: List[List[int]]) -> int:
    """LeetCode 1584. The graph is complete (every pair can be joined, cost = Manhattan distance),
    so E = V(V-1)/2. Prim with an array: best[v] = cheapest link from the tree to v.
    V rounds, each scans V nodes: O(V^2) time, O(V) memory, no edge list at all."""
    n = len(points)
    best = [float("inf")] * n
    best[0] = 0
    in_tree = [False] * n
    total = 0
    for _ in range(n):
        u = -1
        for v in range(n):
            if not in_tree[v] and (u == -1 or best[v] < best[u]):
                u = v
        in_tree[u] = True
        total += best[u]
        x, y = points[u]
        for v in range(n):
            if not in_tree[v]:
                d = abs(x - points[v][0]) + abs(y - points[v][1])
                if d < best[v]:
                    best[v] = d
    return total


def kruskal(points: List[List[int]]) -> int:
    """Check: Kruskal over all V(V-1)/2 edges, O(E log E) with an edge list in memory."""
    n = len(points)
    edges = sorted((abs(a[0] - b[0]) + abs(a[1] - b[1]), i, j)
                   for (i, a), (j, b) in combinations(enumerate(points), 2))
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]; x = parent[x]
        return x
    total, used = 0, 0
    for w, i, j in edges:
        ri, rj = find(i), find(j)
        if ri != rj:
            parent[ri] = rj; total += w; used += 1
            if used == n - 1:
                break
    return total


def brute(points):
    """Every set of n-1 edges that connects all points; keep the cheapest. n <= 6."""
    n = len(points)
    if n == 1:
        return 0
    edges = [(abs(a[0] - b[0]) + abs(a[1] - b[1]), i, j) for (i, a), (j, b) in combinations(enumerate(points), 2)]
    best = None
    for combo in combinations(edges, n - 1):
        p = list(range(n))
        def f(x):
            while p[x] != x:
                x = p[x]
            return x
        ok = True
        for _, i, j in combo:
            if f(i) == f(j):
                ok = False; break
            p[f(i)] = f(j)
        if ok:
            s = sum(w for w, _, _ in combo)
            best = s if best is None else min(best, s)
    return best


if __name__ == "__main__":
    assert min_cost_connect_points([[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]) == 20
    assert min_cost_connect_points([[3, 12], [-2, 5], [-4, 1]]) == 18
    assert min_cost_connect_points([[0, 0]]) == 0
    rng = random.Random(22)
    trials = 1000
    for _ in range(trials):
        pts = [[rng.randint(-10, 10), rng.randint(-10, 10)] for _ in range(rng.randint(1, 6))]
        assert min_cost_connect_points(pts) == kruskal(pts) == brute(pts), pts
    print("3 example asserts passed;", trials, "random point sets: Prim == Kruskal == brute force")
    pts = [[rng.randint(-10**6, 10**6), rng.randint(-10**6, 10**6)] for _ in range(1000)]
    t0 = time.perf_counter(); a = min_cost_connect_points(pts); t1 = time.perf_counter() - t0
    t0 = time.perf_counter(); b = kruskal(pts); t2 = time.perf_counter() - t0
    assert a == b
    print(f"1,000 points (the problem's maximum): Prim O(V^2) {t1*1e3:.0f} ms, Kruskal with 499,500 edges {t2*1e3:.0f} ms")` }],
      follow: ["Optimize Water Distribution in a Village (LeetCode 1168): wells have costs too? → add a virtual node 0 joined to each house by its well cost, then run an MST.", "Critical and pseudo-critical edges of the MST (LeetCode 1489)? → for each edge, rerun Kruskal without it (critical if the cost rises) and forced in first (pseudo-critical if the cost is unchanged).", "Millions of points? → only nearby points can be MST neighbours; build a sparse candidate graph (grid buckets or a Delaunay triangulation for Euclidean distance) and run Kruskal on it."]
    },
    {
      q: "Critical Connections in a Network: n servers and a list of undirected connections. Return every connection whose removal would leave some server unable to reach another.", l: "coding", src: "LeetCode 1192 Critical Connections in a Network",
      a: `<h4>What they are testing</h4><p>Whether you know that "critical connection" means <b>bridge</b>, and can find all bridges in one DFS (lesson 8) rather than by trial removal. Also whether you notice that n up to 100,000 breaks recursive DFS in Python.</p>
<h4>Brute force</h4><p>Remove each edge in turn, run BFS, and check whether the number of components went up: O(E · (V + E)). It is the oracle below. On 2,000 servers with 2,499 connections it took 1,073 ms.</p>
<h4>Key insight and optimal solution</h4><p>Tarjan's low-link method. DFS once, stamping each node with its discovery time <code>disc</code>. <code>low[u]</code> is the smallest discovery time that u's subtree can reach with one back edge. After finishing child v of u, set <code>low[u] = min(low[u], low[v])</code>; if <code>low[v] &gt; disc[u]</code>, edge u–v is critical. For a back edge to an already-visited v, <code>low[u] = min(low[u], disc[v])</code>. Skip the edge you arrived on <b>by its id</b>, not by the parent node, so two parallel connections between the same servers are correctly not critical. Real run: 4 servers, connections 0–1, 1–2, 2–0, 1–3 → <b>[[1, 3]]</b>; the triangle protects its three edges.</p>
<h4>Complexity</h4><p>O(V + E) time and memory. 100,000 servers and 124,999 connections: 180 ms, 39,445 bridges found.</p>
<h4>Implementation: iterative DFS</h4><p>A path of 100,000 servers makes recursive DFS 100,000 frames deep, far over Python's default limit of 1,000. The code keeps an explicit stack of (node, incoming edge id, next neighbour index) and updates the parent's <code>low</code> when a node is popped. It handles the 100,000-node path (99,999 bridges) without error.</p>
<h4>Edge cases</h4><p>A single connection (it is critical); two parallel connections (neither is); no connections; a disconnected input (start a DFS from every unvisited node). 3,000 random graphs with parallel edges and isolated nodes matched the brute force.</p>
<div class="worked"><b>Real run of the code below:</b> <code>4 example asserts passed; 3000 random graphs match remove-each-edge brute force</code></div>
<h4>Common mistakes</h4><ul><li>Skipping the parent <i>node</i> instead of the parent <i>edge</i>: wrong with parallel edges.</li><li>Using <code>low[v]</code> instead of <code>disc[v]</code> for a back edge; it happens to still find the right bridges, but it breaks the cut-vertex test, so learn the standard form.</li><li><code>&gt;=</code> instead of <code>&gt;</code>: that is the cut-vertex test, not the bridge test.</li><li>Recursive DFS on 10⁵ nodes in Python without raising the limit or going iterative.</li></ul>`,
      code: [{ t: "Iterative Tarjan bridges, checked against remove-each-edge BFS on 3,000 random graphs, timed at 100,000 servers (real output at the end)", lang: "Python", src: String.raw`import random
import time
from collections import deque


def critical_connections(n, connections):
    """LeetCode 1192: every edge whose removal disconnects the graph (a bridge).
    Iterative Tarjan low-link, so 100,000 servers do not hit Python's recursion limit."""
    g = [[] for _ in range(n)]
    for i, (a, b) in enumerate(connections):
        g[a].append((b, i)); g[b].append((a, i))
    disc, low = [-1] * n, [0] * n
    out, timer = [], 0
    for s in range(n):
        if disc[s] != -1:
            continue
        disc[s] = low[s] = timer; timer += 1
        stack = [(s, -1, 0)]                   # (node, id of edge we came in on, next neighbour index)
        while stack:
            u, pe, k = stack[-1]
            if k < len(g[u]):
                stack[-1] = (u, pe, k + 1)
                v, ei = g[u][k]
                if ei == pe:
                    continue
                if disc[v] == -1:
                    disc[v] = low[v] = timer; timer += 1
                    stack.append((v, ei, 0))
                else:
                    low[u] = min(low[u], disc[v])          # back edge
            else:
                stack.pop()                                # u is finished: report to its parent
                if stack:
                    p = stack[-1][0]
                    low[p] = min(low[p], low[u])
                    if low[u] > disc[p]:
                        out.append([p, u])
    return out


def brute(n, connections):                     # remove each edge, BFS, count components: O(E (V + E))
    def count(skip):
        g = [[] for _ in range(n)]
        for i, (a, b) in enumerate(connections):
            if i != skip:
                g[a].append(b); g[b].append(a)
        seen, c = [False] * n, 0
        for s in range(n):
            if seen[s]: continue
            c += 1; seen[s] = True; q = deque([s])
            while q:
                u = q.popleft()
                for v in g[u]:
                    if not seen[v]:
                        seen[v] = True; q.append(v)
        return c
    base = count(-1)
    return [list(e) for i, e in enumerate(connections) if count(i) > base]


norm = lambda es: sorted(tuple(sorted(e)) for e in es)

if __name__ == "__main__":
    assert norm(critical_connections(4, [[0, 1], [1, 2], [2, 0], [1, 3]])) == [(1, 3)]
    assert critical_connections(2, [[0, 1]]) == [[0, 1]]
    assert critical_connections(2, [[0, 1], [0, 1]]) == []          # parallel edges: neither is critical
    assert critical_connections(3, []) == []
    rng = random.Random(12)
    for _ in range(3000):
        n = rng.randint(1, 12)
        es = [[a, b] for a, b in ((rng.randrange(n), rng.randrange(n)) for _ in range(rng.randint(0, 16))) if a != b]
        assert norm(critical_connections(n, es)) == norm(brute(n, es)), (n, es)
    print("4 example asserts passed; 3000 random graphs match remove-each-edge brute force")
    for n in (2_000, 100_000):
        es = [[i, rng.randrange(i)] for i in range(1, n)]                       # a random tree...
        es += [[rng.randrange(n), rng.randrange(n)] for _ in range(n // 4)]     # ...plus some cycles
        es = [e for e in es if e[0] != e[1]]
        t0 = time.perf_counter(); r = critical_connections(n, es); t1 = time.perf_counter()
        line = f"n={n:,}, {len(es):,} edges: Tarjan {1000*(t1-t0):.0f} ms, {len(r):,} bridges"
        if n <= 2000:
            b = brute(n, es); t2 = time.perf_counter(); assert norm(b) == norm(r)
            line += f" | brute force {1000*(t2-t1):,.0f} ms"
        print(line)
    path = [[i, i + 1] for i in range(99_999)]
    print("path of 100,000 nodes (depth 100,000, no recursion error):", len(critical_connections(100_000, path)), "bridges")` }],
      follow: ["Critical servers instead of connections? → cut vertices: non-root u with a child where low[v] >= disc[u]; the root if it has 2+ DFS children (lesson 8).", "Directed network: which groups of services all depend on each other? → strongly connected components (Kosaraju or Tarjan, lesson 8).", "How many connections must be added so no single failure disconnects anything? → collapse 2-edge-connected parts into a tree of bridges; the answer is ceil(leaves / 2).", "Edges arrive and are removed over time? → offline tricks or dynamic connectivity; far beyond an interview, say so."]
    }
  ],
  examples: [
    { tag: "Sports data", t: "Merging player records from three feeds with union-find (a real run on synthetic data)", b: `<p>Three feeds (ball-by-ball, a federation registry, a fantasy partner) describe the same players with different IDs. We generated synthetic data for 5,000 players: each feed covers about 90% of them, some records carry a federation ID, and most carry a normalised name key. To make it realistic, 2% of records carry one of ten <b>shared</b> name keys, the way common names collide in real data. Every pair of records with the same federation ID or name key is a link; union-find (lesson 9) turns links into groups.</p>
<div class="tbl"><table><thead><tr><th>Measure</th><th>Real result</th></tr></thead><tbody>
<tr><td>Records / links</td><td>13,506 / 10,105</td></tr>
<tr><td>Time to union all links</td><td>2.4 ms</td></tr>
<tr><td>Groups found (true players present: 4,996)</td><td>6,073</td></tr>
<tr><td>Players split across several groups (missing links)</td><td>1,227</td></tr>
<tr><td>Groups that merged different players</td><td>7</td></tr>
<tr><td>Largest group / groups over 20 records</td><td>156 / 7</td></tr>
</tbody></table></div>
<p>Two lessons from a real run. First, the algorithm is never the bottleneck: milliseconds for over ten thousand records. Second, transitivity cuts both ways. Records with no shared key stay split (too few links), and the 2% of shared names chained unrelated players into a few huge groups. An alert on "any group larger than 20 records" flagged exactly the 7 bad groups, because a real player has at most a handful of records. The fix is in the rules (never link on a name alone), not in the union-find.</p>` },
    { tag: "AI agents", t: "Running an agent's tool plan as a DAG: parallel rounds and a rejected cyclic plan (a real run)", b: `<p>An agent writing a match preview produces a plan of 9 tool calls with dependencies, for example <code>team_news</code> needs <code>pick_match</code> and <code>get_injuries</code>. Kahn's algorithm (lesson 8), processed one level at a time, gives the steps that can run in parallel:</p>
<div class="tbl"><table><thead><tr><th>Round</th><th>Tool calls that can run together</th></tr></thead><tbody>
<tr><td>1</td><td><code>get_fixtures, get_injuries, get_odds</code></td></tr><tr><td>2</td><td><code>pick_match</code></td></tr><tr><td>3</td><td><code>team_news, price_check</code></td></tr><tr><td>4</td><td><code>draft_preview</code></td></tr><tr><td>5</td><td><code>human_review</code></td></tr><tr><td>6</td><td><code>publish</code></td></tr>
</tbody></table></div>
<p>Nine calls finish in 6 rounds instead of 9 sequential steps. Then we changed one dependency the way a model might get it wrong: <code>pick_match</code> now also waits for <code>draft_preview</code>, which itself depends on <code>pick_match</code>. Kahn's algorithm ran only <code>get_fixtures, get_injuries, get_odds</code> and stopped with 6 calls stuck. Rejecting the plan before running anything, with that list in the error, is much better than an agent hanging halfway (see AI Module 6, lesson 4 on planning and lesson 7 on approvals).</p>` },
    { tag: "Venue ops", t: "Step-free stadium routing with Dijkstra (a real run on a small venue graph)", b: `<p>A stadium app routes fans along walkways weighted in minutes: gates, concourses, stairs, a lift and a ramp. The graph is illustrative (nine walkways), the computation is real. Dijkstra (lesson 10) from Gate A to the Upper Tier:</p>
<div class="tbl"><table><thead><tr><th>Request</th><th>Route</th><th>Minutes</th></tr></thead><tbody>
<tr><td>Fastest</td><td><code>Gate A → North Concourse → Stairs N → Upper Tier</code></td><td>4</td></tr>
<tr><td>Step-free (stairs removed)</td><td><code>Gate A → Ramp East → Upper Tier</code></td><td>7</td></tr>
</tbody></table></div>
<p>Accessibility is not a separate algorithm: it is the same Dijkstra on a graph with some edges removed (or weighted by a user's profile). The same idea serves closures during an evacuation drill: remove the closed walkways and rerun. The search box that lets a fan type "Upp…" and pick "Upper Tier" is a prefix lookup (lesson 11), where, as that lesson measured, a sorted list with binary search is a strong choice in Python.</p>` }
  ],
  checklist: [
    "Write list reversal, find-middle and remove-n-th-from-end from memory, and trace each by hand on lists of length 0, 1 and 2.",
    "Explain out loud, without notes, why phase 2 of Floyd's algorithm finds the cycle start (μ + a = kλ).",
    "Convert one recursive function to an explicit stack and show both on an input deep enough to make the recursive one fail.",
    "Write the three DFS orders and BFS by level for a 7-node tree; check the iterative in-order against the recursive one on random trees.",
    "Solve height, balanced and diameter with one return-values-up template, and say for each what is returned and what is recorded.",
    "Build the BST trap tree that fools a parent-child-only validity check, and show the range check rejecting it.",
    "Implement a min-heap by hand and check its array against heapq after every push on random inputs; write top-k with container/heap in Go.",
    "Implement an LRU cache with a hand-written doubly linked list and with OrderedDict; run the lru widget and explain why a scan hurts LRU.",
    "Write Kahn's algorithm and three-colour DFS; produce the diamond graph where 'visited means cycle' is wrong.",
    "Implement union-find with path compression and union by size; time it against the naive version on a 10,000-element chain.",
    "Write Dijkstra with lazy deletion and Bellman-Ford; show Dijkstra giving a wrong answer on a graph with one negative edge.",
    "Implement a trie with insert, search, starts_with and complete; measure it against a sorted list with bisect on your own word list."
  ],
  project: { t: "dsakit: a tested mini-library of the module's structures in Python and Go", b: `<p>Build a small library, <code>dsakit</code>, with the same five components in both languages: an LRU cache, a min-heap, union-find, a trie with top-k completion, and Dijkstra with path reconstruction (plus Bellman-Ford). Python: standard library only, tests with <code>pytest</code>. Go: generics where they help (<code>LRU[K comparable, V any]</code>), tests with <code>go test</code>.</p>
<p><b>Testing bar, the same one this module used:</b> unit tests for edge cases (empty, capacity 1, duplicates, unreachable nodes, a word that is a prefix of another) and a <b>randomised differential test</b> for each component against a simple, obviously correct reference: a sorted list for the heap, a list in recency order for the LRU, label propagation for union-find, a full scan for the trie, Floyd-Warshall for Dijkstra. Use a fixed seed and at least 1,000 random cases.</p>
<p><b>Measure, don't assume:</b> add a benchmark for each component next to its brute force at three sizes (Python <code>time.perf_counter</code>, Go <code>testing.B</code>) and put the real table in the README. Include at least one result where the "clever" structure loses, like the trie versus <code>bisect</code> in lesson 11, and explain why.</p>
<p><b>Done when:</b> <code>pytest</code> and <code>go test -race ./...</code> pass; the Go LRU is safe for concurrent use; the README states each structure's invariant and complexity in your own words, with your benchmark tables; and you can open any file in a screen share and explain every line.</p>` },
  resources: [
    { t: "Python heapq documentation", n: "Exact behaviour of heappush, heapreplace, heapify, nlargest and merge, plus the priority-queue recipe with a tie-breaking counter used in lesson 5.", u: "https://docs.python.org/3/library/heapq.html" },
    { t: "Python collections: deque and OrderedDict", n: "deque.popleft for BFS queues (lesson 7) and OrderedDict.move_to_end / popitem for LRU caches (lesson 6).", u: "https://docs.python.org/3/library/collections.html" },
    { t: "Python bisect documentation", n: "Binary search on sorted lists: the alternative to a BST or trie that lessons 4 and 11 measured.", u: "https://docs.python.org/3/library/bisect.html" },
    { t: "Go container/heap", n: "The heap.Interface contract and why you call heap.Push, not your own Push method (lesson 5).", u: "https://pkg.go.dev/container/heap" },
    { t: "Go container/list", n: "The doubly linked list behind the Go LRU cache in lesson 6.", u: "https://pkg.go.dev/container/list" },
    { t: "CP-Algorithms: Disjoint Set Union", n: "Derivation of path compression and union by size/rank and the inverse-Ackermann bound from lesson 9.", u: "https://cp-algorithms.com/data_structures/disjoint_set_union.html" },
    { t: "CP-Algorithms: Dijkstra on sparse graphs", n: "Proof sketch and the heap-based implementation with lazy deletion used in lesson 10.", u: "https://cp-algorithms.com/graph/dijkstra_sparse.html" },
    { t: "Red Blob Games: Introduction to A*", n: "Interactive grids that show breadth-first search, Dijkstra and A* expanding cells, with heuristics and tie-breaking; the visual companion to the A* section of lesson 10.", u: "https://www.redblobgames.com/pathfinding/a-star/introduction.html" },
    { t: "CP-Algorithms: finding bridges", n: "The low-link method from lesson 8 and question 23, with the proof; related pages cover articulation points, strongly connected components and Euler paths.", u: "https://cp-algorithms.com/graph/bridge-searching.html" },
    { t: "VisuAlgo", n: "Animations of linked lists, BSTs, heaps, union-find, graph traversals and shortest paths; step through them alongside the traces in this module.", u: "https://visualgo.net/en" }
  ]
});
