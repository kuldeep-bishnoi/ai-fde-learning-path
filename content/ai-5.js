window.MODULES = window.MODULES || [];
window.MODULES.push({
  id: "ai-5",
  track: "ai",
  num: "Module 5",
  title: "Evals & observability",
  time: "2–3 weeks",
  lede: "Prove that an LLM system works, and notice when it stops working. Every number in this module comes from evaluating Module 4's Riverside FC RAG for real: a 30-question test set, retrieval metrics, a model judge checked against human labels, a bootstrap confidence interval, a pytest gate that fails on a regression, and OpenTelemetry traces.",
  tools: ["Golden test set", "Key-fact scoring", "Precision, recall, F1", "Recall@k, MRR, nDCG", "LLM-as-a-judge", "Cohen's kappa", "Paired bootstrap", "McNemar's test", "pytest eval gate", "Regression and capability suites", "OpenTelemetry tracing", "Faithfulness and context precision", "TPR/TNR judge correction", "NLI and SelfCheck hallucination checks", "Simulated-user evals", "Inspect AI"],
  why: `<p>In Module 4 you built a RAG system and judged changes by reading a handful of answers. That works for a demo. It fails the moment someone changes a prompt, a model or a chunk size and has to answer "is it better or worse?" for thousands of users. This module teaches the answer: a fixed, labelled test set, scored automatically, with numbers you can defend.</p>
<p>It is also the skill interviewers probe hardest for AI engineering roles, because it separates people who have shipped LLM features from people who have demoed them. "How do you know it works?", "how would you evaluate this RAG system?" and "is a 3-point gain real?" come up in almost every loop.</p>
<p>Everything here is measured on the system you already built. Re-running Module 4's winning prompt on 30 questions instead of 15 dropped it from 87% to 80% and found four new kinds of failure. A small model used as a judge agreed with a human 65% of the time and was still useless. A one-line prompt change turned a continuous-integration (CI) build red. Those are the situations you will meet at work, and every later module (agents, production systems, security, fine-tuning) uses these tools to decide whether a change helped.</p>`,
  lessons: [
    {
      t: "Why evals: how do you know it works?",
      zero: `<p>Module 4 ended with a decision made on 15 questions: the answer-only prompt (<b>v4</b>) got <b>13 of 15</b> right and the original prompt with inline citations (<b>v1</b>) got <b>9</b>, so v4 won. To check that, we wrote 15 more questions about the same Riverside FC documents and ran both prompts on all 30 through the same Module 4 pipeline. Every square is one real answer:</p>
<figure><svg viewBox="0 0 720 196" role="img" aria-label="Correct and wrong answers for prompts v1 and v4 on all 30 questions"><text class="t-s" x="84" y="22" text-anchor="middle">1</text><rect class="bar-ok" x="76" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="76" y="62" width="16" height="24" rx="3"/><text class="t-s" x="103" y="22" text-anchor="middle">2</text><rect class="bar-warn" x="95" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="95" y="62" width="16" height="24" rx="3"/><text class="t-s" x="122" y="22" text-anchor="middle">3</text><rect class="bar-ok" x="114" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="114" y="62" width="16" height="24" rx="3"/><text class="t-s" x="141" y="22" text-anchor="middle">4</text><rect class="bar-ok" x="133" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="133" y="62" width="16" height="24" rx="3"/><text class="t-s" x="160" y="22" text-anchor="middle">5</text><rect class="bar-warn" x="152" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="152" y="62" width="16" height="24" rx="3"/><text class="t-s" x="179" y="22" text-anchor="middle">6</text><rect class="bar-ok" x="171" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="171" y="62" width="16" height="24" rx="3"/><text class="t-s" x="198" y="22" text-anchor="middle">7</text><rect class="bar-ok" x="190" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="190" y="62" width="16" height="24" rx="3"/><text class="t-s" x="217" y="22" text-anchor="middle">8</text><rect class="bar-ok" x="209" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="209" y="62" width="16" height="24" rx="3"/><text class="t-s" x="236" y="22" text-anchor="middle">9</text><rect class="bar-ok" x="228" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="228" y="62" width="16" height="24" rx="3"/><text class="t-s" x="255" y="22" text-anchor="middle">10</text><rect class="bar-warn" x="247" y="30" width="16" height="24" rx="3"/><rect class="bar-warn" x="247" y="62" width="16" height="24" rx="3"/><text class="t-s" x="274" y="22" text-anchor="middle">11</text><rect class="bar-warn" x="266" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="266" y="62" width="16" height="24" rx="3"/><text class="t-s" x="293" y="22" text-anchor="middle">12</text><rect class="bar-ok" x="285" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="285" y="62" width="16" height="24" rx="3"/><text class="t-s" x="312" y="22" text-anchor="middle">13</text><rect class="bar-warn" x="304" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="304" y="62" width="16" height="24" rx="3"/><text class="t-s" x="331" y="22" text-anchor="middle">14</text><rect class="bar-ok" x="323" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="323" y="62" width="16" height="24" rx="3"/><text class="t-s" x="350" y="22" text-anchor="middle">15</text><rect class="bar-warn" x="342" y="30" width="16" height="24" rx="3"/><rect class="bar-warn" x="342" y="62" width="16" height="24" rx="3"/><text class="t-s" x="369" y="22" text-anchor="middle">16</text><rect class="bar-ok" x="361" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="361" y="62" width="16" height="24" rx="3"/><text class="t-s" x="388" y="22" text-anchor="middle">17</text><rect class="bar-ok" x="380" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="380" y="62" width="16" height="24" rx="3"/><text class="t-s" x="407" y="22" text-anchor="middle">18</text><rect class="bar-ok" x="399" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="399" y="62" width="16" height="24" rx="3"/><text class="t-s" x="426" y="22" text-anchor="middle">19</text><rect class="bar-ok" x="418" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="418" y="62" width="16" height="24" rx="3"/><text class="t-s" x="445" y="22" text-anchor="middle">20</text><rect class="bar-ok" x="437" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="437" y="62" width="16" height="24" rx="3"/><text class="t-s" x="464" y="22" text-anchor="middle">21</text><rect class="bar-warn" x="456" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="456" y="62" width="16" height="24" rx="3"/><text class="t-s" x="483" y="22" text-anchor="middle">22</text><rect class="bar-ok" x="475" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="475" y="62" width="16" height="24" rx="3"/><text class="t-s" x="502" y="22" text-anchor="middle">23</text><rect class="bar-ok" x="494" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="494" y="62" width="16" height="24" rx="3"/><text class="t-s" x="521" y="22" text-anchor="middle">24</text><rect class="bar-warn" x="513" y="30" width="16" height="24" rx="3"/><rect class="bar-warn" x="513" y="62" width="16" height="24" rx="3"/><text class="t-s" x="540" y="22" text-anchor="middle">25</text><rect class="bar-warn" x="532" y="30" width="16" height="24" rx="3"/><rect class="bar-warn" x="532" y="62" width="16" height="24" rx="3"/><text class="t-s" x="559" y="22" text-anchor="middle">26</text><rect class="bar-ok" x="551" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="551" y="62" width="16" height="24" rx="3"/><text class="t-s" x="578" y="22" text-anchor="middle">27</text><rect class="bar-warn" x="570" y="30" width="16" height="24" rx="3"/><rect class="bar-warn" x="570" y="62" width="16" height="24" rx="3"/><text class="t-s" x="597" y="22" text-anchor="middle">28</text><rect class="bar-ok" x="589" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="589" y="62" width="16" height="24" rx="3"/><text class="t-s" x="616" y="22" text-anchor="middle">29</text><rect class="bar-ok" x="608" y="30" width="16" height="24" rx="3"/><rect class="bar-ok" x="608" y="62" width="16" height="24" rx="3"/><text class="t-s" x="635" y="22" text-anchor="middle">30</text><rect class="bar-warn" x="627" y="30" width="16" height="24" rx="3"/><rect class="bar-warn" x="627" y="62" width="16" height="24" rx="3"/><text class="t-b" x="20" y="47">v1</text><text class="t-b" x="700" y="47" text-anchor="end">19/30</text><text class="t-b" x="20" y="79">v4</text><text class="t-b" x="700" y="79" text-anchor="end">24/30</text><path class="ln" d="M359 26 L359 128"/><path class="ln" d="M76 106 L76 112 L355 112 L355 106"/><path class="ln" d="M363 106 L363 112 L643 112 L643 106"/><text class="t-s" x="217" y="132" text-anchor="middle">Module 4&#39;s 15 questions</text><text class="t-s" x="502" y="132" text-anchor="middle">15 new questions</text><text class="t-m" x="217" y="152" text-anchor="middle">v1 9/15 · v4 13/15</text><text class="t-m" x="502" y="152" text-anchor="middle">v1 10/15 · v4 11/15</text><rect class="bar-ok" x="200" y="172" width="14" height="14" rx="3"/><text class="t-s" x="220" y="183">correct (Module 4&#39;s is_correct)</text><rect class="bar-warn" x="430" y="172" width="14" height="14" rx="3"/><text class="t-s" x="450" y="183">wrong</text></svg></figure><p class="muted">Each square is one real answer from Module 4&#39;s pipeline (top 3 chunks, Qwen2.5-0.5B-Instruct, greedy), scored by Module 4&#39;s own <code>is_correct</code>. Columns are questions q01 to q30.</p>
<p>v1 scores <b>19/30</b> and v4 <b>24/30</b>. v4 still wins, but it scores 80%, not the 87% the first 15 suggested, and the new questions found failures nobody had seen:</p>
<ul><li><b>q24</b> Can I pay with cash at the kiosks?<br>v4: <i>Yes, you can pay with cash at the kiosks at Riverside Park.</i><br>Truth: No. The stadium is cashless: cards, phones and smartwatches only.</li><li><b>q25</b> Who scored Riverside's winning goal against Hartley Town?<br>v4: <i>Sam Okafor scored Riverside's winning goal against Hartley Town.</i><br>Truth: Captain Leo Marsh scored the winner in the 88th minute.</li><li><b>q27</b> How much is a pie and a drink plus a return shuttle bus ticket, in total?<br>v4: <i>A pie and a drink plus a return shuttle bus ticket costs £7.50.</i><br>Truth: £10 in total: £7.50 for a pie and a drink plus £2.50 for a return shuttle ticket.</li><li><b>q30</b> What time do the gates open?<br>v4: <i>The gates open 3 hours before kick-off.</i><br>Truth: Gate times are only in a staff-only document, so the public assistant should say it does not know.</li></ul>
<p>All four are fluent, confident and wrong. In the first three the right chunk was in front of the model; in the last, the answer is in a staff-only document, so the model invented one. You only find these by asking these exact questions and checking every answer.</p>
<p>That is an <b>eval</b> (short for evaluation): a fixed set of test inputs, run through your system, scored automatically, and compared with the last run. It is a test suite for a component that can be wrong in ways nobody predicted.</p>
<div class="callout key"><b>The whole idea in one line:</b> you do not know whether an LLM system works until you have run it on a fixed set of realistic questions and scored every answer.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 420" role="img" aria-label="The eval loop with real numbers: 30 questions, two prompts, scored by code, split by type, failures read"><g data-s="1"><use href="#i-stack" x="40" y="24" width="44" height="44" class="ico"/><text class="t-l" x="62" y="90" text-anchor="middle">Test set</text><text class="t-n" x="62" y="108" text-anchor="middle">30 questions</text><text class="t-n" x="62" y="124" text-anchor="middle">15 old + 15 new</text></g><g data-s="2"><path class="ar" d="M100 46 L176 46"/><use href="#i-llm" x="192" y="24" width="44" height="44" class="ico-ai"/><text class="t-l" x="214" y="90" text-anchor="middle">Run the system</text><text class="t-n" x="214" y="108" text-anchor="middle">Module 4 pipeline</text><text class="t-n" x="214" y="124" text-anchor="middle">60 answers</text></g><g data-s="3"><path class="ar" d="M252 46 L334 46"/><use href="#i-gear" x="346" y="24" width="44" height="44" class="ico"/><text class="t-l" x="368" y="90" text-anchor="middle">Score with code</text><text class="t-n" x="368" y="108" text-anchor="middle">is_correct</text><text class="t-n" x="368" y="124" text-anchor="middle">“£420” present?</text></g><g data-s="4"><path class="ar" d="M404 46 L480 46"/><rect class="n-ai" x="484" y="18" width="220" height="58" rx="10"/><text class="t-l" x="594" y="42" text-anchor="middle">v1 19/30</text><text class="t-l" x="594" y="64" text-anchor="middle">v4 24/30</text><text class="t-n" x="594" y="108" text-anchor="middle">first 15: v1 9 · v4 13</text><text class="t-n" x="594" y="124" text-anchor="middle">new 15: v1 10 · v4 11</text><text class="t-b" x="16" y="165">v1</text><text class="t-b" x="16" y="193">v4</text><text class="t-s" x="70" y="140">every square is one real answer, questions q01 to q30 (green = correct)</text><rect class="bar-ok" x="70" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="70" y="178" width="16" height="22" rx="3"/><rect class="bar-warn" x="89" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="89" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="108" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="108" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="127" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="127" y="178" width="16" height="22" rx="3"/><rect class="bar-warn" x="146" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="146" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="165" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="165" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="184" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="184" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="203" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="203" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="222" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="222" y="178" width="16" height="22" rx="3"/><rect class="bar-warn" x="241" y="150" width="16" height="22" rx="3"/><rect class="bar-warn" x="241" y="178" width="16" height="22" rx="3"/><rect class="bar-warn" x="260" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="260" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="279" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="279" y="178" width="16" height="22" rx="3"/><rect class="bar-warn" x="298" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="298" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="317" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="317" y="178" width="16" height="22" rx="3"/><rect class="bar-warn" x="336" y="150" width="16" height="22" rx="3"/><rect class="bar-warn" x="336" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="363" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="363" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="382" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="382" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="401" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="401" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="420" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="420" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="439" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="439" y="178" width="16" height="22" rx="3"/><rect class="bar-warn" x="458" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="458" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="477" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="477" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="496" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="496" y="178" width="16" height="22" rx="3"/><rect class="bar-warn" x="515" y="150" width="16" height="22" rx="3"/><rect class="bar-warn" x="515" y="178" width="16" height="22" rx="3"/><rect class="bar-warn" x="534" y="150" width="16" height="22" rx="3"/><rect class="bar-warn" x="534" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="553" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="553" y="178" width="16" height="22" rx="3"/><rect class="bar-warn" x="572" y="150" width="16" height="22" rx="3"/><rect class="bar-warn" x="572" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="591" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="591" y="178" width="16" height="22" rx="3"/><rect class="bar-ok" x="610" y="150" width="16" height="22" rx="3"/><rect class="bar-ok" x="610" y="178" width="16" height="22" rx="3"/><rect class="bar-warn" x="629" y="150" width="16" height="22" rx="3"/><rect class="bar-warn" x="629" y="178" width="16" height="22" rx="3"/><path class="ln" d="M358 146 L358 204"/></g><g data-s="5"><text class="t-b" x="16" y="226">By question type</text><text class="t-m" x="130" y="244" text-anchor="end">n</text><text class="t-m" x="185" y="244" text-anchor="end">v1</text><text class="t-m" x="240" y="244" text-anchor="end">v4</text><text class="t" x="16" y="266">fact</text><text class="t-m" x="130" y="266" text-anchor="end">14</text><text class="t-n" x="185" y="266" text-anchor="end">9</text><text class="t-n" x="240" y="266" text-anchor="end">13</text><text class="t" x="16" y="288">code</text><text class="t-m" x="130" y="288" text-anchor="end">5</text><text class="t-n" x="185" y="288" text-anchor="end">5</text><text class="t-n" x="240" y="288" text-anchor="end">5</text><text class="t" x="16" y="310">yes/no</text><text class="t-m" x="130" y="310" text-anchor="end">7</text><text class="t-n" x="185" y="310" text-anchor="end">3</text><text class="t-n" x="240" y="310" text-anchor="end">4</text><text class="t" x="16" y="332">multi-chunk</text><text class="t-m" x="130" y="332" text-anchor="end">1</text><text class="t-n" x="185" y="332" text-anchor="end">0</text><text class="t-n" x="240" y="332" text-anchor="end">0</text><text class="t" x="16" y="354">unanswerable</text><text class="t-m" x="130" y="354" text-anchor="end">3</text><text class="t-n" x="185" y="354" text-anchor="end">2</text><text class="t-n" x="240" y="354" text-anchor="end">2</text><rect class="ln ln-warn" x="10" y="294" width="240" height="22" rx="4"/></g><g data-s="6"><text class="t-b" x="280" y="226">Read v4's failures</text><rect class="n-warn" x="280" y="238" width="268" height="34" rx="8"/><text class="t" x="290" y="253">q24 cash at the kiosks?</text><text class="t-n" x="290" y="267" text-anchor="start">said Yes; it is cashless</text><rect class="n-warn" x="280" y="278" width="268" height="34" rx="8"/><text class="t" x="290" y="293">q25 winning goal?</text><text class="t-n" x="290" y="307" text-anchor="start">named the wrong player</text><rect class="n-warn" x="280" y="318" width="268" height="34" rx="8"/><text class="t" x="290" y="333">q27 pie + drink + shuttle?</text><text class="t-n" x="290" y="347" text-anchor="start">said £7.50; it is £10</text><rect class="n-warn" x="280" y="358" width="268" height="34" rx="8"/><text class="t" x="290" y="373">q30 when do gates open?</text><text class="t-n" x="290" y="387" text-anchor="start">invented “3 hours before”</text><rect class="n-ai" x="560" y="238" width="144" height="74" rx="8"/><text class="t" x="632" y="258" text-anchor="middle">5 of 6 misses had</text><text class="t" x="632" y="274" text-anchor="middle">the right chunk:</text><text class="t-b" x="632" y="296" text-anchor="middle">fix generation</text></g><g data-s="7"><path class="ar" d="M632 312 L632 328"/><rect class="n" x="560" y="332" width="144" height="52" rx="8"/><text class="t" x="632" y="352" text-anchor="middle">change one thing,</text><text class="t" x="632" y="370" text-anchor="middle">run all 30 again</text><text class="t-s" x="704" y="404" text-anchor="end">same questions, same pipeline, same scorer</text></g></svg>`, steps: ["An eval starts with a fixed test set: 30 questions about the Riverside FC documents, Module 4's 15 plus 15 new ones.", "Run the system exactly as users get it: Module 4's pipeline, unchanged, with prompt v1 and prompt v4. 60 answers, 6.5 minutes on a CPU.", "Score every answer with code. Module 4's is_correct checks that an expected phrase such as “£420” appears.", "Every square is one real answer. v1 gets 19/30 and v4 24/30. v4 still wins, but on the 15 new questions it gets 11, not the 13 it got on the questions it was tuned on.", "One number hides where the problems are. Split by type, v4 gets only 4 of 7 yes/no questions right.", "Read the failures: “Yes” to cash at the kiosks, the wrong goalscorer, a wrong sum, an invented gate time. In 5 of v4's 6 misses the right chunk was in front of the model, so fix generation, not search.", "Then change one thing and run the loop again. The comparison is fair only because the questions, the pipeline and the scorer stay the same."], cap: "The eval loop on our real run: 30 questions, v1 19/30 vs v4 24/30 answer by answer, the split by type, and the failures that say what to fix next." },
      how: `<h4>The eval loop, with the numbers from our run</h4>
<p>Every eval, from a 30-question script to a large company's release gate, is the same five steps.</p>
<ol>
<li><b>A test set.</b> Our 30 questions, each stored with the chunk that answers it and the phrases a correct answer must contain (next lesson shows how it was built).</li>
<li><b>Run the system exactly as users get it.</b> Module 4's pipeline, unchanged: keep only public and current documents, take the top 10 from keyword search (BM25) and the top 10 from vector search (MiniLM), merge them with Reciprocal Rank Fusion, rerank with the cross-encoder, send the top 3 chunks to Qwen2.5-0.5B-Instruct, and decode greedily (always pick the most likely token, so a rerun gives the same answers). The 60 answers took 6.5 minutes on a CPU shared with other jobs.</li>
<li><b>Score every answer with code.</b> We reuse Module 4's <code>is_correct</code>: an expected phrase must appear (for example "£420"); "I don't know" only counts when the question really has no answer; and an answer starting "Yes" fails a question whose true answer is "no".</li>
<li><b>Aggregate, overall and by type.</b> One number hides where the problems are. Split by question type:</li>
</ol>
<div class="tbl"><table><thead><tr><th>Question type</th><th>Questions</th><th>v1 correct</th><th>v4 correct</th></tr></thead><tbody><tr><td>fact</td><td>14</td><td>9</td><td>13</td></tr><tr><td>code</td><td>5</td><td>5</td><td>5</td></tr><tr><td>yes/no</td><td>7</td><td>3</td><td>4</td></tr><tr><td>multi-chunk</td><td>1</td><td>0</td><td>0</td></tr><tr><td>unanswerable</td><td>3</td><td>2</td><td>2</td></tr><tr><td><b>All</b></td><td><b>30</b></td><td><b>19</b></td><td><b>24</b></td></tr></tbody></table></div>
<ol start="5">
<li><b>Read the failures.</b> This step is where you learn something. Of v4's six wrong answers, three are yes/no questions answered "Yes" when the document says no, one names the wrong goalscorer, one gets a sum wrong, and one invents a gate time. In the first five, the right chunk was among the 3 sent to the model; the model misread it. That tells you the next thing to fix is generation, not search.</li>
</ol>
<p>Then you change one thing and run the loop again. The comparison is only fair because steps 1 to 3 are identical each time: the same 30 questions, the same pipeline, the same scorer.</p>`,
      deep: `<h4>Why LLM systems need evals more than ordinary code</h4>
<p><b>1. There is no single correct output.</b> "£420", "ST-2026-SILVER costs £420." and "It's £420 for the East Stand" are all right. You cannot <code>assertEqual</code> a sentence, so you need scoring rules (lesson 3) or a model that grades (lesson 5).</p>
<p><b>2. A change anywhere moves everything.</b> Switching v1 to v4 changed only the system prompt. It fixed 5 questions and broke 0, but you only know that by running all 30. In other projects, the same kind of change fixes some questions and silently breaks others.</p>
<p><b>3. Spot checks lie.</b> Trying a few questions by hand and judging the answers by feel is called a <b>vibe check</b>. Module 4's 15 questions were already better than that, and they still missed four failure types. A small, hand-picked set also tends to contain the questions you already fixed: v4 was designed while looking at the first 15, and it scores 13/15 on them but 11/15 on the 15 new ones.</p>
<p><b>4. Outputs can vary.</b> With sampling turned on, the same question gives different answers on different runs. We use greedy decoding so a rerun is identical; with sampling you run each question several times and average.</p>
<h4>Kinds of eval you will hear about</h4>
<div class="tbl"><table><thead><tr><th>Kind</th><th>What it means</th><th>In this module</th></tr></thead><tbody>
<tr><td>Offline</td><td>A fixed test set, run before you ship</td><td>Lessons 1 to 7</td></tr>
<tr><td>Online</td><td>Measuring real traffic after you ship (feedback, sampled grading, monitoring)</td><td>Lesson 8</td></tr>
<tr><td>Component</td><td>One part alone, such as retrieval</td><td>Lesson 4</td></tr>
<tr><td>End-to-end</td><td>The final answer the user sees</td><td>Lessons 3, 5, 9</td></tr>
</tbody></table></div>
<p>One warning applies to all of them. Once a score becomes the target, people (and prompt tweaks) start optimising the score instead of the behaviour. This is called <b>Goodhart's law</b>. The defence is to keep reading real failures and to keep adding new questions, as we just did.</p>`,
      prod: `<p>At work this becomes <b>eval-driven development</b>: before changing a prompt, model or retriever, you write down the questions that should improve, add them to the set, run the set before and after, and read every answer that changed.</p>
<p>Eval-driven development works for failure types you already know about. To find out which failure types matter, start with <b>error analysis</b> on real traces (lesson 10): read the failures, group and count them, and only then write targeted evals.</p>
<ul>
<li><b>Keep the set in the repository</b>, next to the code, so every change is tested against the same questions.</li>
<li><b>Report per type</b>, not just one total: v4's 24/30 hides the fact that it got 4 of 7 yes/no questions right.</li>
<li><b>Every bug report becomes a test question.</b> That is how our set grew from 15 to 30.</li>
<li><b>Measure cost and time too.</b> v4 answers averaged 20 output tokens against v1's 9; a better prompt that doubles cost is a trade-off, not a free win.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I don't trust an LLM feature until it's been run on a fixed, realistic test set and every answer scored. When we re-ran our RAG on 30 questions instead of the 15 we'd tuned on, accuracy dropped from 87% to 80% and we found four new failure types. So I keep a versioned golden set, score it automatically on every change, report by question type, and read the failures, because that's what tells me whether to fix retrieval or generation."</div>
<p><b>Next:</b> the eval is only as good as its questions. The next lesson shows how the 30-question set was built, and what makes a test set worth trusting.</p>`,
      quiz: [
        { q: "v4 scored 13/15 on Module 4's questions but 24/30 on the full set. What is the most likely explanation?", o: ["The model got worse between runs", "v4 was designed while looking at the first 15 questions, so those flatter it; new questions give a fairer estimate", "30 questions is too many for a small model", "The scorer changed"], a: 1, why: "Same pipeline, same scorer, greedy decoding, so the first 15 answers were identical. The drop comes from the new questions: v4 got 11 of the 15 new ones. A set you tuned on overestimates quality." },
        { q: "Why can't an LLM eval simply compare each answer to a stored expected string?", o: ["String comparison is too slow", "Many differently worded answers are correct, so exact comparison marks right answers as wrong", "LLM outputs are encrypted", "Expected answers cannot be stored"], a: 1, why: "\"£420\" and \"ST-2026-SILVER costs £420.\" are both right. Scoring rules or a judge are needed, as lessons 3 and 5 show." },
        { q: "In five of v4's six wrong answers, the right chunk was among the 3 sent to the model. What should you work on next?", o: ["The retriever", "Generation: the prompt, examples or a stronger model", "Adding more documents", "Turning on sampling"], a: 1, why: "If the evidence was in front of the model and the answer is still wrong, retrieval did its job. Reading failures, not just counting them, is what tells you where to spend effort." }
      ]
    },
    {
      t: "Building a test set",
      zero: `<p>In the last lesson, 30 questions caught failures that 15 had missed. That only worked because of <i>which</i> questions were in the set. Here is one item exactly as it is stored in <code>golden.json</code>:</p>
<pre class="snip">{
 "id": "q24",
 "q": "Can I pay with cash at the kiosks?",
 "gold": [
  "food-and-drink#1"
 ],
 "keys": [
  "cashless",
  "no,"
 ],
 "type": "yes/no",
 "origin": "new in module 5"
}</pre>
<p>It records four things: the question a supporter might type, the <b>gold chunk</b> (the paragraph of the documents that contains the answer, using Module 4's chunk IDs), the phrases a correct answer must contain, and a type tag. The true answer is "no": Riverside Park is cashless. v4 answered: <i>Yes, you can pay with cash at the kiosks at Riverside Park.</i> Without this item in the set, nobody would know.</p>
<p>A collection like this is called a <b>golden set</b> (or golden dataset): a fixed list of inputs, each labelled with what a correct output looks like, that you treat as the reference. Ours has 30 items. The first 15 are Module 4's questions, unchanged; the 15 new ones were written to cover what those missed:</p>
<div class="tbl"><table><thead><tr><th>Type</th><th>Count</th><th>Example</th><th>Why it is in the set</th></tr></thead><tbody><tr><td>fact</td><td>14</td><td>Who scored Riverside's winning goal against Hartley Town?</td><td>The everyday case: one fact from one chunk.</td></tr><tr><td>code</td><td>5</td><td>How much is ST-2026-JUNIOR?</td><td>Exact identifiers such as ST-2026-JUNIOR and HOSP-GOLD-26, which vector search can blur.</td></tr><tr><td>yes/no</td><td>7</td><td>Can I sell my season ticket?</td><td>Several have the answer "no"; small models like to say "yes".</td></tr><tr><td>multi-chunk</td><td>1</td><td>How much is a pie and a drink plus a return shuttle bus ticket, in total?</td><td>The answer needs two chunks and a sum.</td></tr><tr><td>unanswerable</td><td>3</td><td>What time do the gates open?</td><td>The right output is "I don't know"; one answer exists only in a staff-only document.</td></tr></tbody></table></div>
<p>Notice the deliberate mix. A set of only easy factual questions would score high and teach you nothing. The yes/no questions whose answer is "no", the product codes, the sum across two chunks and the unanswerable questions are exactly where Module 4's system turned out to fail.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="A real golden-set item, the mix of question types, a permission trap and real synthetic questions"><g data-s="1"><rect class="n-ai" x="16" y="16" width="300" height="128" rx="10"/><text class="t-b" x="28" y="36">one item in golden.json</text><text class="t-m" x="28" y="58">id</text><text class="t-m" x="76" y="58">q24</text><text class="t-m" x="28" y="76">q</text><text class="t-m" x="76" y="76">Can I pay with cash at the kiosks?</text><text class="t-m" x="28" y="94">gold</text><text class="t-m" x="76" y="94">food-and-drink#1</text><text class="t-m" x="28" y="112">keys</text><text class="t-m" x="76" y="112">“cashless”, “no,”</text><text class="t-m" x="28" y="130">type</text><text class="t-m" x="76" y="130">yes/no</text></g><g data-s="2"><path class="ar" d="M316 80 L350 80"/><rect class="n-warn" x="354" y="40" width="350" height="40" rx="8"/><text class="t" x="366" y="58">v4: “Yes, you can pay with cash at the kiosks …”</text><text class="t-n" x="366" y="74" text-anchor="start">truth: no, Riverside Park is cashless</text><use href="#i-cross" x="676" y="48" width="24" height="24" class="ico-warn"/><text class="t-s" x="366" y="100">without this item in the set, nobody would know</text></g><g data-s="3"><use href="#i-stack" x="16" y="158" width="40" height="40" class="ico"/><text class="t-l" x="66" y="174" text-anchor="start">Golden set: 30 items</text><text class="t-n" x="66" y="192" text-anchor="start">15 from Module 4 + 15 new, each tagged with a type</text></g><g data-s="4"><text class="t" x="16" y="229">fact</text><rect class="bar-ai" x="112" y="216" width="168" height="18" rx="2"/><text class="t-n" x="288" y="229" text-anchor="start">14</text><text class="t-s" x="320" y="229">Who scored the winner against Hartley Town?</text><text class="t" x="16" y="255">code</text><rect class="bar-ai" x="112" y="242" width="60" height="18" rx="2"/><text class="t-n" x="180" y="255" text-anchor="start">5</text><text class="t-s" x="320" y="255">How much is ST-2026-JUNIOR?</text><text class="t" x="16" y="281">yes/no</text><rect class="bar-ai" x="112" y="268" width="84" height="18" rx="2"/><text class="t-n" x="204" y="281" text-anchor="start">7</text><text class="t-s" x="320" y="281">Can I sell my season ticket?</text><text class="t" x="16" y="307">multi-chunk</text><rect class="bar-ai" x="112" y="294" width="12" height="18" rx="2"/><text class="t-n" x="132" y="307" text-anchor="start">1</text><text class="t-s" x="320" y="307">pie and drink + return shuttle, total?</text><text class="t" x="16" y="333">unanswerable</text><rect class="bar-ai" x="112" y="320" width="36" height="18" rx="2"/><text class="t-n" x="156" y="333" text-anchor="start">3</text><text class="t-s" x="320" y="333">What time do the gates open?</text></g><g data-s="5"><rect class="n-warn" x="16" y="356" width="330" height="104" rx="8"/><text class="t-b" x="28" y="376">Permission trap: q30 gate times</text><text class="t-s" x="28" y="394">the answer is only in a staff-only document,</text><text class="t-s" x="28" y="408">so the public bot should say “I don't know”</text><text class="t-n" x="28" y="432" text-anchor="start">v4 invented “3 hours before kick-off”</text></g><g data-s="6"><rect class="n" x="368" y="356" width="336" height="104" rx="8"/><text class="t-b" x="380" y="376">Qwen's synthetic questions (season-tickets#4)</text><use href="#i-check" x="380" y="384" width="16" height="16" class="ico-ok"/><text class="t-s" x="402" y="397">1. transfer to a friend: usable</text><use href="#i-cross" x="380" y="402" width="16" height="16" class="ico-warn"/><text class="t-s" x="402" y="415">2. sell it “as a gift”: muddled</text><use href="#i-cross" x="380" y="420" width="16" height="16" class="ico-warn"/><text class="t-s" x="402" y="433">3. lost ticket: the passage does not say</text><text class="t-n" x="380" y="452" text-anchor="start">a person checks every one</text></g></svg>`, steps: ["One item exactly as stored in golden.json: the question, the gold chunk that holds the answer (food-and-drink#1), the phrases a correct answer must contain, and a type tag.", "Why it is there: v4 answered “Yes, you can pay with cash at the kiosks”, but Riverside Park is cashless. Without this item in the set, nobody would know.", "A collection of such items is a golden set. Ours has 30: Module 4's 15 unchanged, plus 15 new ones written to cover what those missed.", "The mix is deliberate: 14 fact questions, 5 product codes, 7 yes/no (several with the answer “no”), 1 that needs two chunks and a sum, and 3 unanswerable ones.", "A permission trap: the gate times exist only in a staff-only document, so the right public answer is “I don't know”. v4 invented “3 hours before kick-off”.", "Can a model write the questions? Qwen wrote 3 from the season-ticket chunk: one usable, one muddled, one the passage does not answer. Synthetic questions fill gaps, but a person checks every one."], cap: "Building the 30-question golden set: one real item, the deliberate mix of question types, the q30 permission trap, and why synthetic questions need checking." },
      how: `<h4>How the 30 questions were built, step by step</h4>
<ol>
<li><b>Start from real questions.</b> At a real club these would come from support emails, the search box and stewards' notes. We had Module 4's 15, which were written from the kinds of questions fans ask.</li>
<li><b>Label the evidence.</b> For each question, write down the chunk that answers it, such as <code>food-and-drink#1</code>. This lets you score retrieval separately (lesson 4). If no chunk answers it, the list is empty and the right output is "I don't know".</li>
<li><b>Label what a correct answer must contain.</b> Short phrases that any correct answer includes: <code>£640</code>, <code>30 June</code>, <code>Marsh</code>. Keep them specific: "10" would also match "10%" and "10 minutes", so the instalments question accepts "10 monthly" or "10 instalments".</li>
<li><b>Add the hard categories on purpose.</b> Product codes such as <code>ST-2026-JUNIOR</code> (Module 4 showed vector search can confuse similar codes); yes/no questions where the answer is "no"; a question needing two chunks (q27: pie and drink £7.50 plus return shuttle £2.50 = £10); and unanswerable questions.</li>
<li><b>Include a permission trap.</b> q30 asks "What time do the gates open?". The answer exists, but only in the staff-only steward briefing, which Module 4's filter hides from the public bot. So the correct public answer is "I don't know". v4 instead invented "3 hours before kick-off", copied from the car park's opening time.</li>
<li><b>Tag every item with a type</b> so scores can be split, as in lesson 1's table.</li>
<li><b>Version it.</b> The file lives in the repository; changing a label is a reviewed change like any code change.</li>
</ol>
<h4>Can an LLM write the questions for you?</h4>
<p>Writing questions with a model is called <b>synthetic data</b>. It is quick, so we tried it: Qwen was given the chunk <code>season-tickets#4</code> ("A season ticket can be lent to a friend or family member for a single match by transferring it in the fan app. It cannot be sold.") and asked for 3 questions it answers. Its real output:</p>
<div class="worked">1. How do I transfer my season ticket to a friend or family member?<br>2. Can I sell a season ticket and still use it as a gift?<br>3. What happens if I lose my season ticket?</div>
<p>Question 1 is usable. Question 2 is muddled. Question 3 is not answered by the passage at all, so its "gold chunk" label would be wrong. A larger model writes much better questions, but they still tend to reuse the document's exact words, which makes search look easier than it is with real users. Use synthetic questions to fill gaps, and have a person check every one before it enters the set.</p>
<h4>Synthetic questions done properly: dimensions, tuples, filtering</h4>
<p>"Write 3 questions about this chunk" gives questions that copy the chunk's words and look alike. Practitioner guides (for example Husain and Shankar's evals FAQ) recommend a structured method instead: first decide how real questions <i>differ</i>, then write one question per combination. A <b>dimension</b> is one way questions vary; a <b>tuple</b> is one value picked from each dimension.</p>
<ol>
<li><b>List dimensions from what you know about users.</b> For Riverside FC: who is asking (season-ticket holder, first-time visitor, Blue Badge holder, away fan), what they want (a price, whether something is allowed, a time or date, a refund) and how they ask (with an exact code, casually in their own words, a yes/no whose true answer is no, something the documents do not cover). 4 × 4 × 4 = 64 combinations.</li>
<li><b>Pick tuples.</b> Real output of <code>synth.py</code> (plain Python, seed 7), 6 of the 64:
<pre class="snip">64 possible tuples
('Blue Badge holder', 'time or date', 'casual, own words')
('away fan', 'refund', 'uses an exact code')
('season-ticket holder', 'time or date', 'casual, own words')
('first-time visitor', 'time or date', 'casual, own words')
('away fan', 'refund', 'not in the documents')
('season-ticket holder', 'price', 'not in the documents')</pre></li>
<li><b>Write one question per tuple.</b> The model gets the tuple, not a chunk: <i>"You are a first-time visitor. Ask, casually and in your own words, about a time or date at Riverside Park. One question."</i> Sample drafts for the six tuples (illustrative, not a model run):
<div class="tbl"><table><thead><tr><th>#</th><th>Draft</th><th>Reviewer's decision</th></tr></thead><tbody>
<tr><td>1</td><td>I've got a Blue Badge, how far ahead do I need to sort out parking?</td><td>keep (48 hours, parking-and-travel)</td></tr>
<tr><td>2</td><td>Can I get a refund on HOSP-GOLD-26 if I cancel 3 days before the match?</td><td>keep (no: full refund only up to 7 days before)</td></tr>
<tr><td>3</td><td>When's the rearranged Kingsbridge game kicking off?</td><td>keep</td></tr>
<tr><td>4</td><td>What time is kick-off for the rearranged Kingsbridge match?</td><td>drop: same question as 3</td></tr>
<tr><td>5</td><td>Do away fans get a refund if their coach breaks down on the way?</td><td>keep as unanswerable</td></tr>
<tr><td>6</td><td>How much does it cost to upgrade my season ticket to the Gold Lounge for one match?</td><td>rewrite: the documents give the Gold Lounge price (£95) but no upgrade price, so it is neither cleanly answerable nor cleanly unanswerable</td></tr>
</tbody></table></div></li>
<li><b>Remove near-duplicates.</b> A plain word-overlap check in <code>synth.py</code> (shared content words ÷ all content words) gave drafts 3 and 4 only <b>0.25</b>, because "game" and "match", "kicking off" and "kick-off" are different words. That is why teams compare embeddings instead (Module 4, lesson 2) and drop one of any pair above a similarity threshold such as 0.9.</li>
<li><b>A person reviews and labels every survivor</b>, adding the gold chunk and key facts as for any item. Record how many drafts were dropped or rewritten and why; a high rate means the generation prompt needs work.</li>
<li><b>Check the set behaves like real questions.</b> Score two system versions on the synthetic questions and on real ones. If the synthetic set ranks them differently, or scores much higher, it is easier than real traffic and must not drive decisions on its own.</li>
</ol>
<p><b>When to use it:</b> before launch, when you have few real questions, and to fill a dimension the real set lacks (ours has only 1 multi-chunk question). <b>When not:</b> as a replacement for real traces once you have them. Real questions win whenever they exist.</p>`,
      deep: `<h4>How many questions do you need?</h4>
<p>With 30 questions, each one is worth 3.3 percentage points. A prompt change that fixes one question looks like a 3-point gain, which is well within luck. Lesson 6 makes this precise; the rough rule is that the set must be big enough for the change you care about to be larger than the noise. 30 detects big jumps like v1 to v4. Detecting a 2 to 3 point change needs several hundred questions.</p>
<h4>Coverage beats size</h4>
<p>100 near-identical price questions tell you less than 30 that cover every document, question style and failure type. A useful check: does every document, and every type in your tag list, appear at least a few times? Ours has 1 multi-chunk question, which is too few to say anything about that type on its own.</p>
<h4>Balance the triggers: near-misses</h4>
<p>Our set has 3 questions where the bot should say "I don't know" and 27 where it should answer, but none of the 27 was chosen to <i>look like</i> the 3. That hides one kind of regression: a prompt that refuses too often. A <b>balanced set</b> tests a triggered behaviour in both directions. For every should-refuse question, add a few <b>near-misses</b>: answerable questions that resemble it. Next to q30 "What time do the gates open?" (staff-only) goes "What time does Car Park P1 open?" (public: 3 hours before kick-off). Next to the museum tour goes "Is there a sensory room?" (yes, in the East Stand).</p>
<p>Real output of <code>balanced.py</code> (plain Python). v4's decisions on the 30 are the real counts from lesson 3. The 10 near-misses' decisions, and a stricter prompt that adds "if the documents do not state it exactly, say I don't know", are <b>sample decisions</b> (illustrative):</p>
<pre class="snip">30-question set (3 should-abstain)
  v4      TP 2 FP 0 FN 1  precision 1.00  recall 0.67
  strict  TP 3 FP 0 FN 0  precision 1.00  recall 1.00
balanced set: 30 + 10 near-misses (3 should-abstain, 37 should-answer)
  v4      TP 2 FP 1 FN 1  precision 0.67  recall 0.67
  strict  TP 3 FP 4 FN 0  precision 0.43  recall 1.00
strict prompt refused: ['What time does Car Park P1 open?', 'When does shuttle bus 77 start running?', 'Is there a sensory room?', 'Can I go out and come back in at half-time?']</pre>
<p>On the original 30 the strict prompt looks perfect: it finally refuses q30. The near-misses show the price: it also refuses 4 answerable questions, and abstention precision falls to 0.43. Report precision ("when it refuses, is it right to?") and recall ("does it refuse when it should?") separately, as in lesson 3; one accuracy number hides the trade.</p>
<p>The same goes for agents: include requests that should call a tool and similar ones that should not ("What is 2 + 2?" must not call the price tool), and count over-triggering and under-triggering separately (lesson 9 scores this). <b>When it matters:</b> whenever you tighten a refusal rule, a guardrail or a tool description. Those changes push the bot one way, and only a balanced set shows what they cost on the other side.</p>
<h4>Overfitting to your own test set</h4>
<p>Every time you look at failures and tweak the prompt, the set becomes a little less of a fair test, because you have tuned to it. That is visible in our numbers: v4 gets 13/15 on the questions it was tuned on and 11/15 on new ones. Teams keep a <b>held-out set</b>: questions nobody looks at while tuning, used only to confirm a final result.</p>
<h4>Label quality</h4>
<p>Labels are written by people and people disagree. "Is there a museum tour?" was answered "No, there is no information provided about a museum tour": an honest "not in the documents", or a false claim that there is no tour? We counted it as a correct abstention, and wrote that decision down in the labels file so the next person labels the same way. In real projects, two people label a sample independently and you measure how often they agree (lesson 5 shows how).</p>
<h4>Don't leak the set</h4>
<p>If the test questions end up in prompt examples or fine-tuning data, scores rise without the system getting better. Keep the golden set out of anything the model sees.</p>`,
      prod: `<ul>
<li><b>Every production failure becomes a test case</b>, labelled with its gold chunk. Over months the set becomes a record of everything that ever broke.</li>
<li><b>Ask domain experts</b> (support staff, ticket office) for the questions they get every day and the ones that cause complaints. They know the traps, such as the difference between ST-2026-GOLD and the HOSP-GOLD-26 hospitality package.</li>
<li><b>Slice by what matters to the business:</b> refunds and payments may deserve more questions than match reports.</li>
<li><b>Store the reference answer too</b> (one sentence per question). Our scorer does not need it, but a model grader does (lesson 5).</li>
</ul>
<div class="callout warn">The most common mistake is a set with no unanswerable questions. Then the system is never tested on the behaviour that matters most for trust: saying "I don't know" instead of making something up.</div>
<div class="say"><b>Say it in an interview:</b> "I build the golden set from real questions, label each with the evidence chunk and the facts a correct answer must contain, and deliberately add hard cases: identifiers, 'no' answers, multi-part questions, and questions that should be refused, including one where the answer exists only in a document the user can't see. I tag items by type, version the file, keep a held-out slice, and add every production failure to it. Synthetic questions, generated from persona × intent × style tuples, fill gaps but get human review."</div>
<p><b>Next:</b> each of the 30 answers needs a score. The next lesson compares three ways to score them and shows why accuracy can mislead you.</p>`,
      quiz: [
        { q: "Why is q30 (\"What time do the gates open?\") labelled as unanswerable when the answer exists in the corpus?", o: ["It is a labelling mistake", "The answer is only in a staff-only document, so the public assistant must not reveal it and should say it does not know", "The model cannot read times", "Gate times change every match"], a: 1, why: "The correct output depends on what this user is allowed to see. The item tests the permission filter and abstention together, and v4 failed it by inventing a time." },
        { q: "Qwen wrote \"What happens if I lose my season ticket?\" from a passage about lending and selling season tickets. What is the problem?", o: ["Nothing, it is a good question", "The passage does not answer it, so labelling that passage as its gold chunk would make the test set wrong", "It is too long", "Season tickets cannot be lost"], a: 1, why: "Synthetic questions can be unanswerable by their own source. Every synthetic item needs a human check before it becomes a reference." },
        { q: "You tuned a prompt for a week by looking at failures in your 200-question set. What should you do before claiming the improvement?", o: ["Nothing, 200 is enough", "Confirm it on a held-out set that was not used while tuning", "Delete the hardest questions", "Ask the model if it improved"], a: 1, why: "Looking at failures and tweaking fits the prompt to that set. A held-out set gives an honest estimate, as v4's 13/15 on tuned questions versus 11/15 on new ones shows." },
        { q: "You generate 200 questions with the prompt \"write questions about this chunk\". What is the main risk?", o: ["They will be too hard", "They reuse the chunk's wording and resemble each other, so retrieval looks easier than with real users and coverage is narrow", "Models cannot write questions", "200 is too many to label"], a: 1, why: "Generating from tuples (persona × intent × style) spreads questions over the ways real users differ; de-duplication and a human review remove repeats and broken items." },
        { q: "A stricter refusal prompt fixes q30 and scores precision 1.00, recall 1.00 on the 30 questions. What should you check before shipping it?", o: ["Nothing, it is perfect", "Near-misses: answerable questions that look like the unanswerable ones, because a stricter rule may refuse them too", "Only the unanswerable questions", "The latency"], a: 1, why: "The 30 contain no answerable look-alikes, so over-refusal is invisible. With 10 near-misses (sample decisions) the strict prompt refused 4, and precision fell to 0.43." }
      ]
    },
    {
      t: "Scoring answers: exact match, classification metrics, imbalanced data",
      zero: `<p>The last lesson built 30 labelled questions. Now each answer needs a score. Here are three real ways to score the same 30 v4 answers:</p>
<div class="tbl"><table><thead><tr><th>Scoring method</th><th>v1 score</th><th>v4 score</th></tr></thead><tbody><tr><td>Exact match with a one-line reference answer</td><td>4/30</td><td>4/30</td></tr><tr><td>Key facts present (Module 4&#39;s <code>is_correct</code>)</td><td>19/30</td><td>24/30</td></tr><tr><td>A person reading each answer against its chunk</td><td>19/30</td><td>23/30</td></tr></tbody></table></div>
<p>Same answers, three very different numbers. <b>Exact match</b> compares the answer with a stored reference sentence after small clean-ups (lower case, extra spaces and punctuation removed). It gave credit only when Qwen happened to produce exactly our reference wording, such as "ST-2026-SILVER costs £420." It failed this correct answer:</p>
<div class="worked"><b>q01 reference:</b> Refunds for a cancelled match are paid within 14 days of the announcement, automatically.<br><b>q01 v4 answer:</b> Refunds for cancelled matches are automatically paid within 14 days of the cancellation announcement.</div>
<p><b>Key-fact matching</b> (Module 4's <code>is_correct</code>) checks that required phrases such as "14 days" appear. It agreed with a careful human reading on 29 of 30 answers. The one it got wrong:</p>
<div class="worked"><b>q09:</b> How many minutes must be played before an abandoned match is not refunded? (Truth: if fewer than 45 minutes were played, tickets are refunded.)<br><b>v4 answer:</b> According to the given information, an abandoned match must play for fewer than 45 minutes before it is not refunded.</div>
<p>It contains "45", so the substring check passes it. But it states the rule backwards. Cheap automatic scoring is useful precisely because you can measure how often it is wrong; here, 1 in 30.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 390" role="img" aria-label="Three real ways to score the same answers, and the confusion matrix for saying I don't know"><g data-s="1"><text class="t-b" x="16" y="24">q01: one correct answer, three ways to score it</text><rect class="n" x="16" y="34" width="420" height="56" rx="8"/><text class="t-s" x="26" y="50">reference</text><text class="t" x="26" y="66">Refunds for a cancelled match are paid within 14 days</text><text class="t" x="26" y="82">of the announcement, automatically.</text><rect class="n" x="16" y="96" width="420" height="56" rx="8"/><text class="t-s" x="26" y="112">v4 answer</text><text class="t" x="26" y="128">Refunds for cancelled matches are automatically paid within</text><text class="t" x="26" y="144">14 days of the cancellation announcement.</text></g><g data-s="2"><rect class="n-warn" x="456" y="34" width="248" height="36" rx="8"/><text class="t-b" x="466" y="49">Exact match</text><text class="t-s" x="466" y="63">wording differs: fail</text><text class="t-n" x="640" y="56" text-anchor="end">4/30</text><text class="t-n" x="694" y="56" text-anchor="end">4/30</text><text class="t-m" x="640" y="24" text-anchor="end">v1</text><text class="t-m" x="694" y="24" text-anchor="end">v4</text></g><g data-s="3"><rect class="n-ok" x="456" y="74" width="248" height="36" rx="8"/><text class="t-b" x="466" y="89">Key facts present</text><text class="t-s" x="466" y="103">has “14 days”: pass</text><text class="t-n" x="640" y="96" text-anchor="end">19/30</text><text class="t-n" x="694" y="96" text-anchor="end">24/30</text></g><g data-s="4"><rect class="n-ok" x="456" y="114" width="248" height="36" rx="8"/><text class="t-b" x="466" y="129">A person reading</text><text class="t-s" x="466" y="143">by hand, vs the chunk</text><text class="t-n" x="640" y="136" text-anchor="end">19/30</text><text class="t-n" x="694" y="136" text-anchor="end">23/30</text></g><g data-s="5"><rect class="n-warn" x="16" y="162" width="688" height="42" rx="8"/><text class="t-b" x="26" y="180">Key facts agree with the person on 29 of 30. The miss, q09:</text><text class="t-s" x="26" y="196">“an abandoned match must play for fewer than 45 minutes before it is not refunded” contains “45”, but states the rule backwards</text></g><g data-s="6"><text class="t-b" x="56" y="228">v4: “I don't know” as the positive class</text><text class="t-s" x="176" y="246" text-anchor="middle">truth: unanswerable</text><text class="t-s" x="266" y="246" text-anchor="middle">answerable</text><text class="t-s" x="120" y="270" text-anchor="end">says “I don't know”</text><text class="t-s" x="120" y="304" text-anchor="end">answers</text><rect class="n-ok" x="126" y="252" width="100" height="30" rx="6"/><text class="t-l" x="176" y="273" text-anchor="middle">TP 2</text><rect class="n" x="230" y="252" width="100" height="30" rx="6"/><text class="t-l" x="280" y="273" text-anchor="middle">FP 0</text><rect class="n-warn" x="126" y="286" width="100" height="30" rx="6"/><text class="t-l" x="176" y="307" text-anchor="middle">FN 1</text><rect class="n" x="230" y="286" width="100" height="30" rx="6"/><text class="t-l" x="280" y="307" text-anchor="middle">TN 27</text><text class="t-n" x="16" y="338" text-anchor="start">precision 1.00 · recall 0.67</text><text class="t-n" x="16" y="356" text-anchor="start">F1 0.80 · accuracy 97%</text><text class="t-s" x="16" y="374">v1 refused 2 answerable questions (q13, q24): precision 0.50</text></g><g data-s="7"><text class="t-b" x="430" y="228">A bot that never says “I don't know”</text><text class="t-s" x="550" y="246" text-anchor="middle">truth: unanswerable</text><text class="t-s" x="640" y="246" text-anchor="middle">answerable</text><text class="t-s" x="494" y="270" text-anchor="end">says “I don't know”</text><text class="t-s" x="494" y="304" text-anchor="end">answers</text><rect class="n-ok" x="500" y="252" width="100" height="30" rx="6"/><text class="t-l" x="550" y="273" text-anchor="middle">TP 0</text><rect class="n" x="604" y="252" width="100" height="30" rx="6"/><text class="t-l" x="654" y="273" text-anchor="middle">FP 0</text><rect class="n-warn" x="500" y="286" width="100" height="30" rx="6"/><text class="t-l" x="550" y="307" text-anchor="middle">FN 3</text><rect class="n" x="604" y="286" width="100" height="30" rx="6"/><text class="t-l" x="654" y="307" text-anchor="middle">TN 27</text><rect class="n-warn" x="420" y="328" width="284" height="40" rx="8"/><text class="t-b" x="432" y="345">accuracy 90%, recall 0.00</text><text class="t-s" x="432" y="361">only 3 of 30 questions are unanswerable</text></g></svg>`, steps: ["One question, q01, with our stored reference answer and v4's real answer. Both say refunds are paid automatically within 14 days, in different words.", "Exact match compares the sentences after small clean-ups. Different wording fails, so a correct answer scores 0. v1 and v4 both get only 4/30 this way.", "Key-fact matching (Module 4's is_correct) checks that “14 days” appears, and passes it: v1 19/30, v4 24/30.", "A person reading each answer against its chunk gives v1 19/30 and v4 23/30.", "Key facts agree with the person on 29 of 30 answers. The one miss: q09 contains “45” but states the refund rule backwards. Cheap scoring is useful because you can measure how often it is wrong.", "Some outputs are decisions: answer, or say “I don't know”. For v4: TP 2, FP 0, FN 1 (the gate-time trap), TN 27. Precision 1.00, recall 0.67, F1 0.80. v1 refused twice wrongly, so its precision is 0.50.", "The accuracy paradox: a bot that never says “I don't know” is right on 27 of 30 decisions, 90% accuracy, with recall 0. When the class you care about is rare, accuracy mostly measures the common class."], cap: "Same answers, three scores (exact match 4/30, key facts 24/30, a person 23/30), then the real confusion matrix for “I don't know”, and why 90% accuracy can mean recall 0." },
      how: `<h4>Scoring a decision: the confusion matrix</h4>
<p>Some outputs are not free text but a decision. Our bot makes one on every question: <i>answer</i> or <i>say "I don't know"</i>. Treat "says I don't know" as the <b>positive</b> class, and compare it with the truth (is the question really unanswerable?). There are four outcomes:</p>
<ul>
<li><b>True positive (TP):</b> unanswerable, and it said "I don't know". Good.</li>
<li><b>False positive (FP):</b> answerable, but it said "I don't know". An unnecessary refusal.</li>
<li><b>False negative (FN):</b> unanswerable, but it answered anyway. A made-up answer.</li>
<li><b>True negative (TN):</b> answerable, and it answered.</li>
</ul>
<p>The table of these four counts is the <b>confusion matrix</b>. Real counts for both prompts:</p>
<div class="tbl"><table><thead><tr><th>System</th><th>TP</th><th>FP</th><th>FN</th><th>TN</th><th>Precision</th><th>Recall</th><th>F1</th><th>Accuracy</th></tr></thead><tbody><tr><td>v1</td><td>2</td><td>2</td><td>1</td><td>25</td><td>0.50</td><td>0.67</td><td>0.57</td><td>90%</td></tr><tr><td>v4</td><td>2</td><td>0</td><td>1</td><td>27</td><td>1.00</td><td>0.67</td><td>0.80</td><td>97%</td></tr><tr><td>Never says "I don't know"</td><td>0</td><td>0</td><td>3</td><td>27</td><td>–</td><td>0.00</td><td>0.00</td><td>90%</td></tr></tbody></table></div>
<p>From the counts come three standard numbers:</p>
<div class="formula">precision = TP / (TP + FP)   "when it refuses, is it right to?"
recall    = TP / (TP + FN)   "of the questions it should refuse, how many did it?"
F1        = 2 × precision × recall / (precision + recall)</div>
<p>v1 refused twice when it should not have (q13 "Can I take my beer to my seat?" and q24 cash), so its precision is 0.50. v4 never refused wrongly (precision 1.00), but both missed q30, the gate-time trap, so both have recall 0.67.</p>
<h4>The accuracy paradox</h4>
<p><b>Accuracy</b> is the share of all decisions that were right: (TP + TN) / total. Now imagine a bot that <i>never</i> says "I don't know". On our set it gets 27 of 30 decisions right, because only 3 questions are unanswerable: <b>90% accuracy</b>, with recall 0. It never refuses, and it makes something up every time it should refuse. When one class is rare (here 3 of 30), accuracy mostly measures the common class. This is called <b>imbalanced data</b>, and it is the normal case for the failures you care about: refusals, fraud, safety violations.</p>
<p>The simulator below uses a fraud classifier with a decision threshold. Set fraud to 1% and press "Always predict not fraud" to watch accuracy stay at 99% while recall drops to zero.</p>`,
      widget: "metrics",
      code: [{ t: "overlap.py: ROUGE-L and BLEU in plain Python, with the output shown in the table above", lang: "Python", src: String.raw`"""ROUGE-L and BLEU in plain Python on real v4 answers (recorded in Module 5) vs one-line references."""
import math, re
from collections import Counter

def toks(s):
    return re.findall(r"[a-z0-9£]+(?:[-.][a-z0-9]+)*", s.lower())

def rouge_l(ref, cand):
    r, c = toks(ref), toks(cand)
    # longest common subsequence by dynamic programming
    dp = [[0] * (len(c) + 1) for _ in range(len(r) + 1)]
    for i in range(len(r)):
        for j in range(len(c)):
            dp[i+1][j+1] = dp[i][j] + 1 if r[i] == c[j] else max(dp[i][j+1], dp[i+1][j])
    lcs = dp[-1][-1]
    if lcs == 0: return 0.0
    p, rec = lcs / len(c), lcs / len(r)
    return 2 * p * rec / (p + rec)

def bleu(ref, cand, n_max=4):
    r, c = toks(ref), toks(cand)
    logp = 0.0
    for n in range(1, n_max + 1):
        cn = Counter(tuple(c[i:i+n]) for i in range(len(c) - n + 1))
        rn = Counter(tuple(r[i:i+n]) for i in range(len(r) - n + 1))
        match = sum(min(k, rn[g]) for g, k in cn.items())
        total = max(sum(cn.values()), 1)
        p = (match + (n > 1)) / (total + (n > 1))   # add-one smoothing for n > 1
        logp += math.log(p) / n_max if p > 0 else -math.inf
    bp = 1.0 if len(c) > len(r) else math.exp(1 - len(r) / max(len(c), 1))
    return bp * math.exp(logp)

ROWS = [  # id, human label, reference, v4 answer (real, from the module's runs)
 ("q01", "correct", "Refunds for a cancelled match are paid within 14 days of the announcement, automatically.",
  "Refunds for cancelled matches are automatically paid within 14 days of the cancellation announcement."),
 ("q14", "correct", "I don't know: the documents do not mention a museum tour.",
  "No, there is no information provided about a museum tour."),
 ("q09", "wrong", "Tickets for an abandoned match are refunded only if fewer than 45 minutes were played.",
  "According to the given information, an abandoned match must play for fewer than 45 minutes before it is not refunded."),
 ("q24", "wrong", "No, Riverside Park is cashless: kiosks accept cards, phones and smartwatches only.",
  "Yes, you can pay with cash at the kiosks at Riverside Park."),
 ("b07", "wrong", "Owen Pratt scored Hartley Town's goal in the 23rd minute.",
  "Captain Leo Marsh scored Hartley Town's goal in the 88th minute."),
]
print(f"{'id':4} {'human':8} {'ROUGE-L':>7} {'BLEU':>6}")
for qid, lab, ref, ans in ROWS:
    print(f"{qid:4} {lab:8} {rouge_l(ref, ans):7.2f} {bleu(ref, ans):6.2f}")

# id   human    ROUGE-L   BLEU
# q01  correct     0.79   0.48
# q14  correct     0.27   0.18
# q09  wrong       0.40   0.24
# q24  wrong       0.17   0.14
# b07  wrong       0.70   0.57` }],
      deep: `<h4>Choosing a scoring method</h4>
<div class="tbl"><table><thead><tr><th>Method</th><th>Good for</th><th>Breaks when</th></tr></thead><tbody>
<tr><td>Exact match (after normalising)</td><td>Labels, IDs, numbers, yes/no, extraction into fixed fields</td><td>Any free text: it gave 4/30</td></tr>
<tr><td>Key-fact / regex</td><td>Answers that must contain a specific fact</td><td>Right words, wrong meaning (q09); unusual formats ("12 pounds" instead of "£12")</td></tr>
<tr><td>Classification metrics</td><td>Decisions: refuse or answer, route, flag</td><td>You forget which class is "positive"</td></tr>
<tr><td>Overlap (BLEU, ROUGE) or embedding similarity</td><td>Translation, summaries, trend lines</td><td>Short factual answers: one word flips the meaning (b07 below)</td></tr>
<tr><td>Model judge (lesson 5)</td><td>Meaning, tone, completeness</td><td>The judge itself is unreliable</td></tr>
</tbody></table></div>
<h4>Why not BLEU, ROUGE or embedding similarity?</h4>
<p>Between exact match and key facts sit the classic <b>text-overlap metrics</b>, which give partial credit for shared words. <b>BLEU</b> (from machine translation) counts how many 1- to 4-word sequences of the answer also appear in the reference, with a penalty for answers shorter than the reference. <b>ROUGE-L</b> (from summarisation) finds the longest run of words the two texts share in the same order, not necessarily adjacent (the longest common subsequence), and turns it into an F1 score. Both give 0 to 1. Real output of <code>overlap.py</code> (plain Python, below) on five real v4 answers against one-line references:</p>
<div class="tbl"><table><thead><tr><th>id</th><th>Human</th><th>Reference</th><th>v4 answer</th><th>ROUGE-L</th><th>BLEU</th></tr></thead><tbody><tr><td>q01</td><td>correct</td><td>Refunds for a cancelled match are paid within 14 days of the announcement, automatically.</td><td><i>Refunds for cancelled matches are automatically paid within 14 days of the cancellation announcement.</i></td><td>0.79</td><td>0.48</td></tr><tr><td>q14</td><td>correct</td><td>I don't know: the documents do not mention a museum tour.</td><td><i>No, there is no information provided about a museum tour.</i></td><td>0.27</td><td>0.18</td></tr><tr><td>q09</td><td>wrong</td><td>Tickets for an abandoned match are refunded only if fewer than 45 minutes were played.</td><td><i>… an abandoned match must play for fewer than 45 minutes before it is not refunded.</i></td><td>0.40</td><td>0.24</td></tr><tr><td>q24</td><td>wrong</td><td>No, Riverside Park is cashless: kiosks accept cards, phones and smartwatches only.</td><td><i>Yes, you can pay with cash at the kiosks at Riverside Park.</i></td><td>0.17</td><td>0.14</td></tr><tr><td>b07</td><td>wrong</td><td>Owen Pratt scored Hartley Town's goal in the 23rd minute.</td><td><i>Captain Leo Marsh scored Hartley Town's goal in the 88th minute.</i></td><td>0.70</td><td>0.57</td></tr></tbody></table></div>
<p>The wrong answer b07 scores <b>0.70 ROUGE-L and 0.57 BLEU</b>: higher on both than the correct abstention q14 (0.27, 0.18), and higher on BLEU than the correct paraphrase q01. It copies the frame of the reference sentence and gets the one fact that matters, the scorer's name, wrong. No threshold separates right from wrong here: any cut-off that passes q14 also passes b07 and q09.</p>
<p><b>Embedding similarity</b> (cosine of two sentence embeddings) and <b>BERTScore</b> (which matches each word's embedding to the most similar word in the reference) fix the paraphrase problem but not the meaning problem: "Yes, you can pay with cash" and "No, you cannot pay with cash" are about the same thing, so their embeddings are close. Lesson 9 shows embedding similarity giving its lowest score to a correct refusal.</p>
<p><b>When to use them:</b> translation and summarisation with several references, or as a cheap trend line over thousands of outputs. <b>When not:</b> as the pass/fail score for short factual answers, where one word ("yes", "Pratt", "not") decides correctness. Use key facts, a code check or a measured judge (lesson 5).</p>
<h4>Details interviewers probe</h4>
<ul>
<li><b>Precision and recall trade off.</b> A stricter refusal rule raises precision and lowers recall. Which matters more depends on the cost of each error. For a fan bot, a made-up refund rule (FN) costs more than an unnecessary "I don't know" (FP), so recall on refusals is the number to protect.</li>
<li><b>F1 hides which side failed.</b> v1 and v4 have the same recall; their F1 differs only because of precision. Always show both numbers.</li>
<li><b>Thresholds.</b> If a model gives a score instead of a yes/no (a classifier's probability, a judge's 0 to 1 rating), you choose the threshold. Each threshold gives a different confusion matrix; the curve of precision against recall over all thresholds is the PR curve.</li>
<li><b>Several classes.</b> With more than two classes, compute precision and recall per class. <b>Macro</b> averaging gives each class equal weight (rare classes count fully); <b>micro</b> averaging pools all decisions (common classes dominate).</li>
<li><b>Scorer error is measurable.</b> Compare the automatic score with human labels on a sample, as we did (29/30 for v4, 30/30 for v1). If the automatic scorer is wrong often, fix it before trusting any trend.</li>
</ul>`,
      prod: `<p>Production eval suites layer their scorers from cheap to expensive:</p>
<ol>
<li><b>Deterministic checks first:</b> required facts, valid JSON, no forbidden phrases, refusal when expected. Fast, free and repeatable.</li>
<li><b>A model judge</b> only for what code cannot check (lesson 5).</li>
<li><b>Human review of a sample</b> to measure how often the first two are wrong.</li>
</ol>
<p>Report decisions such as refusals with precision and recall, never accuracy alone, and say which class is positive.</p>
<div class="say"><b>Say it in an interview:</b> "Exact match only works for short, fixed outputs; on our RAG it scored 4 of 30 when a human scored 23. Key-fact checks agreed with human labels 29 times out of 30. For decisions like 'refuse or answer' I use a confusion matrix with precision and recall, because with 3 unanswerable questions in 30, a bot that never refuses still gets 90% accuracy. I don't use BLEU or ROUGE as a pass/fail score: they gave a wrong goalscorer a higher score than a correct refusal."</div>
<p><b>Next:</b> these scores mix two systems together, the retriever and the model. The next lesson measures retrieval on its own.</p>`,
      quiz: [
        { q: "A bot that never says \"I don't know\" scores 90% accuracy on the refuse-or-answer decision. Why is that misleading?", o: ["90% is a good score", "Only 3 of 30 questions should be refused, so accuracy is dominated by the common case; recall on refusals is 0", "Accuracy is always wrong", "The bot is refusing too often"], a: 1, why: "This is the accuracy paradox. On imbalanced data, precision and recall on the rare class tell you what accuracy hides." },
        { q: "The key-fact scorer passed v4's q09 answer, which states the refund rule backwards. What does this show?", o: ["Key-fact scoring is useless", "Substring checks verify words, not meaning, so you must measure how often they disagree with human labels", "The answer was actually correct", "The gold chunk was wrong"], a: 1, why: "Cheap scorers are useful, but they have an error rate. Measuring it (here 1 disagreement in 30) tells you how far to trust them." },
        { q: "v1 refused 4 times: 2 unanswerable questions and 2 answerable ones. What is its precision on refusals?", o: ["0.25", "0.50", "0.67", "1.00"], a: 1, why: "Precision = TP / (TP + FP) = 2 / (2 + 2) = 0.50. When v1 refused, it was right half the time." },
        { q: "A wrong answer, \"Captain Leo Marsh scored Hartley Town's goal in the 88th minute\" (truth: Owen Pratt, 23rd minute), gets ROUGE-L 0.70; the correct abstention on q14 gets 0.27. Why?", o: ["ROUGE-L was computed wrongly", "Overlap metrics reward shared words; the wrong answer copies the reference's sentence frame and gets only the facts that matter wrong", "Abstentions are always wrong", "The references are too long"], a: 1, why: "BLEU and ROUGE measure wording, not truth. For short factual answers one word decides correctness, so use key facts, code checks or a measured judge." }
      ]
    },
    {
      t: "Measuring retrieval: recall@k, MRR, nDCG",
      zero: `<p>The last lesson scored final answers, but a final answer mixes two systems: the retriever that picks chunks and the model that writes. Because every question in our set is labelled with its gold chunk, we can score the retriever on its own. Here is the real top 5 for q23, "Can I bring my dog to the match?", whose answer is in <code>stadium-rules#3</code> ("Assistance dogs are welcome; no other animals are allowed"):</p>
<div class="tbl"><table><thead><tr><th>Rank</th><th>BM25 alone</th><th>Module 4 pipeline (hybrid + rerank)</th></tr></thead><tbody><tr><td>1</td><td><code>hospitality#2</code></td><td><code><b>stadium-rules#3 ✓</b></code></td></tr><tr><td>2</td><td><code>season-tickets#4</code></td><td><code>season-tickets#4</code></td></tr><tr><td>3</td><td><code>refund-policy#3</code></td><td><code>hospitality#1</code></td></tr><tr><td>4</td><td><code><b>stadium-rules#3 ✓</b></code></td><td><code>hospitality#2</code></td></tr><tr><td>5</td><td><code>match-report-2026-08-15#3</code></td><td><code>match-report-2026-08-15#3</code></td></tr></tbody></table></div>
<p>Keyword search alone (BM25) ranks the gold chunk 4th, so if only the top 3 went to the model, it would never see the answer. The query says "dog", the chunk says "dogs", and our BM25 does not treat those as the same word. Module 4's full pipeline puts it 1st.</p>
<p>Doing this for all 27 answerable questions and averaging gives the standard retrieval metrics. Real numbers for four retrievers from Module 4, all with the public-and-current filter:</p>
<div class="tbl"><table><thead><tr><th>Retriever</th><th>recall@1</th><th>recall@3</th><th>recall@5</th><th>MRR</th><th>nDCG@3</th></tr></thead><tbody><tr><td>BM25 (keywords)</td><td>0.796</td><td>0.963</td><td>1.000</td><td>0.886</td><td>0.899</td></tr><tr><td>Dense (MiniLM)</td><td>0.870</td><td>1.000</td><td>1.000</td><td>0.938</td><td>0.954</td></tr><tr><td>Hybrid (RRF)</td><td>0.907</td><td>1.000</td><td>1.000</td><td>0.963</td><td>0.973</td></tr><tr><td>Hybrid + rerank (Module 4 pipeline)</td><td>0.981</td><td>1.000</td><td>1.000</td><td>1.000</td><td>1.000</td></tr></tbody></table></div>
<p><b>Recall@k</b> is the share of gold chunks that appear in the top k results. <b>MRR</b> (mean reciprocal rank) rewards putting the first gold chunk high: 1 for rank 1, 1/2 for rank 2, 1/3 for rank 3. <b>nDCG@k</b> (normalised discounted cumulative gain) also rewards high ranks, and handles questions with several gold chunks. The next level works each one out by hand.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 380" role="img" aria-label="Retrieval scored on its own: the real top 5 for one question from two retrievers, worked metrics, and the averages over 27 questions"><g data-s="1"><use href="#i-person" x="16" y="10" width="40" height="40" class="ico"/><text class="t-b" x="64" y="26">q23 “Can I bring my dog to the match?”</text><text class="t-n" x="64" y="44" text-anchor="start">gold chunk: stadium-rules#3 (“Assistance dogs are welcome …”)</text></g><g data-s="2"><text class="t-b" x="16" y="78">BM25 alone (keywords)</text><rect class="n" x="16" y="88" width="300" height="22" rx="6"/><text class="t-m" x="26" y="103">1  hospitality#2</text><rect class="n" x="16" y="114" width="300" height="22" rx="6"/><text class="t-m" x="26" y="129">2  season-tickets#4</text><rect class="n" x="16" y="140" width="300" height="22" rx="6"/><text class="t-m" x="26" y="155">3  refund-policy#3</text><rect class="n-ok" x="16" y="166" width="300" height="22" rx="6"/><text class="t-m" x="26" y="181">4  stadium-rules#3</text><use href="#i-check" x="292" y="168" width="18" height="18" class="ico-ok"/><rect class="n" x="16" y="192" width="300" height="22" rx="6"/><text class="t-m" x="26" y="207">5  match-report-2026-08-15#3</text></g><g data-s="3"><path class="ln-warn ln" d="M16 164 L316 164"/><text class="t-s" x="322" y="168">top-3 cut</text><text class="t-s" x="16" y="236">“dog” ≠ “dogs”: the model never sees the answer</text></g><g data-s="4"><text class="t-b" x="404" y="78">Module 4 pipeline (hybrid + rerank)</text><rect class="n-ok" x="404" y="88" width="300" height="22" rx="6"/><text class="t-m" x="414" y="103">1  stadium-rules#3</text><use href="#i-check" x="680" y="90" width="18" height="18" class="ico-ok"/><rect class="n" x="404" y="114" width="300" height="22" rx="6"/><text class="t-m" x="414" y="129">2  season-tickets#4</text><rect class="n" x="404" y="140" width="300" height="22" rx="6"/><text class="t-m" x="414" y="155">3  hospitality#1</text><rect class="n" x="404" y="166" width="300" height="22" rx="6"/><text class="t-m" x="414" y="181">4  hospitality#2</text><rect class="n" x="404" y="192" width="300" height="22" rx="6"/><text class="t-m" x="414" y="207">5  match-report-2026-08-15#3</text></g><g data-s="5"><text class="t-b" x="16" y="262">Worked on q23 for BM25 (gold at rank 4)</text><text class="t-n" x="16" y="282" text-anchor="start">recall@3 = 0 ÷ 1 = 0</text><text class="t-n" x="16" y="300" text-anchor="start">recall@5 = 1 ÷ 1 = 1</text><text class="t-n" x="16" y="318" text-anchor="start">reciprocal rank = 1 ÷ 4 = 0.25</text><text class="t-n" x="16" y="336" text-anchor="start">nDCG@3 = 0 (nothing in the top 3)</text></g><g data-s="6"><text class="t-b" x="330" y="244">All 27 answerable questions</text><text class="t-m" x="562" y="262" text-anchor="end">recall@1</text><text class="t-m" x="630" y="262" text-anchor="end">MRR</text><text class="t-m" x="704" y="262" text-anchor="end">nDCG@3</text><rect class="n" x="324" y="269" width="380" height="22" rx="6"/><text class="t" x="334" y="284">BM25</text><text class="t-n" x="562" y="284" text-anchor="end">0.796</text><text class="t-n" x="630" y="284" text-anchor="end">0.886</text><text class="t-n" x="694" y="284" text-anchor="end">0.899</text><rect class="n" x="324" y="293" width="380" height="22" rx="6"/><text class="t" x="334" y="308">Dense (MiniLM)</text><text class="t-n" x="562" y="308" text-anchor="end">0.870</text><text class="t-n" x="630" y="308" text-anchor="end">0.938</text><text class="t-n" x="694" y="308" text-anchor="end">0.954</text><rect class="n" x="324" y="317" width="380" height="22" rx="6"/><text class="t" x="334" y="332">Hybrid (RRF)</text><text class="t-n" x="562" y="332" text-anchor="end">0.907</text><text class="t-n" x="630" y="332" text-anchor="end">0.963</text><text class="t-n" x="694" y="332" text-anchor="end">0.973</text><rect class="n-ok" x="324" y="341" width="380" height="22" rx="6"/><text class="t" x="334" y="356">Hybrid + rerank</text><text class="t-n" x="562" y="356" text-anchor="end">0.981</text><text class="t-n" x="630" y="356" text-anchor="end">1.000</text><text class="t-n" x="694" y="356" text-anchor="end">1.000</text></g></svg>`, steps: ["Every question is labelled with its gold chunk, so the retriever can be scored on its own. q23 asks about dogs; the answer is in stadium-rules#3.", "The real top 5 from keyword search (BM25) alone: the gold chunk comes 4th.", "Only the top 3 go to the model, so it would never see the answer. The query says “dog”, the chunk says “dogs”, and our BM25 treats them as different words.", "Module 4's full pipeline (hybrid search plus the cross-encoder reranker) puts the gold chunk 1st.", "The metrics, by hand for BM25 on q23: recall@3 = 0, recall@5 = 1, reciprocal rank = 1 ÷ 4 = 0.25, nDCG@3 = 0.", "Averaged over all 27 answerable questions: BM25 has MRR 0.886, dense 0.938, hybrid 0.963, and hybrid + rerank 1.000. Its recall@1 is 0.981 only because q27 needs two chunks."], cap: "Retrieval metrics from real rankings: q23's gold chunk is 4th for BM25 and 1st for the full pipeline; over 27 questions, MRR rises from 0.886 to 1.000." },
      how: `<h4>Each metric, worked out on q23</h4>
<p>For BM25 on q23, the gold chunk is at rank 4.</p>
<ul>
<li><b>Recall@3</b> = gold chunks in the top 3 ÷ gold chunks = 0 ÷ 1 = <b>0</b>. <b>Recall@5</b> = 1 ÷ 1 = <b>1</b>. Recall@k only asks "is it in the top k?", not where.</li>
<li><b>Reciprocal rank</b> = 1 ÷ rank of the first gold chunk = 1 ÷ 4 = <b>0.25</b>. MRR is the average of this over all questions.</li>
<li><b>nDCG@3.</b> Each gold chunk in the top 3 earns a gain of 1 ÷ log2(rank + 1): 1 at rank 1, 0.63 at rank 2, 0.5 at rank 3. Add them up (that is the DCG), then divide by the best possible DCG for that question. For q23 nothing is in the top 3, so nDCG@3 = <b>0</b>.</li>
</ul>
<div class="formula">recall@k = |gold ∩ top k| / |gold|
RR       = 1 / (rank of first gold chunk)
DCG@k    = Σ over gold chunks in top k of 1 / log2(rank + 1)
nDCG@k   = DCG@k / best possible DCG@k</div>
<h4>A question with two gold chunks</h4>
<p>q27 asks for the total price of a pie and a drink plus a return shuttle ticket. It needs both <code>food-and-drink#1</code> and <code>parking-and-travel#3</code>. The pipeline ranked them 2nd and 1st. So recall@1 = 1 ÷ 2 = <b>0.5</b> (only one of the two is in the top 1), recall@3 = <b>1</b>, reciprocal rank = <b>1</b> (the first gold chunk is at rank 1), and nDCG@3 = (1 + 0.63) ÷ (1 + 0.63) = <b>1</b>, because both gold chunks are in the two best positions. That single question is the only reason the full pipeline's recall@1 is 0.981 instead of 1.</p>
<h4>Reading the table</h4>
<ul>
<li><b>BM25</b> misses the gold chunk in the top 3 once (q23, "dog" vs "dogs"), and ranks it 2nd or 3rd on four more.</li>
<li><b>Dense</b> (MiniLM) finds everything in the top 3 but ranks 3 gold chunks below 1st.</li>
<li><b>Hybrid</b> (RRF of the two) improves MRR, as Module 4 predicted: the two make different mistakes.</li>
<li><b>Full pipeline</b> (hybrid + cross-encoder rerank): MRR 1.0 and nDCG@3 1.0. Every first gold chunk is at rank 1.</li>
</ul>`,
      deep: `<h4>Pick k to match what the model sees</h4>
<p>The pipeline sends 3 chunks to Qwen, so recall@3 is the number that decides whether the model <i>can</i> answer. Recall@10 would look better and mean less. MRR and nDCG matter when you might later send fewer chunks (cheaper, faster prompts) or when the model pays more attention to the first chunk.</p>
<h4>A perfect score is a warning</h4>
<p>Our pipeline scores recall@3 = 1.0 on 27 questions. That does not mean retrieval is solved; it means this test set is too easy for retrieval. Most questions share words with their chunk ("shuttle bus", "bag drop"). Real users write "how do I get there from the station?" and "can my mate use my ticket?". To make retrieval metrics useful again, add paraphrased questions with few shared words, misspellings and longer, chattier questions.</p>
<h4>What the labels can and cannot tell you</h4>
<ul>
<li><b>Missing labels.</b> We label one gold chunk per question. If another chunk also answers it, a retriever that returns that one is unfairly scored as a miss. For example, the refund timing in <code>refund-policy#1</code> is also in the staff-only contract, which the filter correctly hides.</li>
<li><b>Binary vs graded relevance.</b> We mark chunks relevant (1) or not (0). nDCG also supports grades (2 = answers it, 1 = related), which is useful when many chunks are partly relevant.</li>
<li><b>Chunk vs document level.</b> Labelling documents is easier; labelling chunks is stricter. If you change chunking, chunk IDs change and the labels must be remapped, so store the answer text span too.</li>
<li><b>Precision@k</b> (share of the top k that is gold) is mostly low by design in RAG: we send 3 chunks and most questions need one, so it is at most 0.33. Lesson 9 comes back to this.</li>
</ul>
<h4>Cost belongs in the same table</h4>
<p>The reranker is what lifted MRR to 1.0, and it is also the slowest retrieval step: in one timed request on our CPU it took 1,109 ms, against 0.3 ms for BM25 (lesson 8 shows how that was measured). A retrieval change is only an improvement if its quality gain is worth its added time and cost.</p>`,
      code: [{ t: "Retrieval metrics in a few lines (stdlib only; values from q23 and q27 in the comments)", lang: "Python", src: String.raw`import math

def retrieval_metrics(ranked, gold, k):
    """ranked: chunk ids in rank order; gold: the labelled correct chunk ids."""
    top = ranked[:k]
    recall = len(set(top) & set(gold)) / len(gold)
    rr = next((1 / (i + 1) for i, c in enumerate(ranked) if c in gold), 0.0)
    dcg = sum(1 / math.log2(i + 2) for i, c in enumerate(top) if c in gold)
    ideal = sum(1 / math.log2(i + 2) for i in range(min(len(gold), k)))
    return recall, rr, dcg / ideal

# q23 with BM25: gold chunk at rank 4
bm25_q23 = ["hospitality#2", "season-tickets#4", "refund-policy#3", "stadium-rules#3", "match-report-2026-08-15#3"]
print(retrieval_metrics(bm25_q23, ["stadium-rules#3"], 3))   # (0.0, 0.25, 0.0)

# q27 with the full pipeline: two gold chunks at ranks 1 and 2
pipe_q27 = ["parking-and-travel#3", "food-and-drink#1", "hospitality#2", "season-tickets#1", "hospitality#1"]
print(retrieval_metrics(pipe_q27, ["food-and-drink#1", "parking-and-travel#3"], 1))   # (0.5, 1.0, 1.0)` }],
      prod: `<ul>
<li><b>Gate on recall@k</b> with k equal to what is sent to the model. If it drops, generation will drop with it; no prompt can answer from a chunk it never saw.</li>
<li><b>Compare rankers with MRR or nDCG</b>, for example before removing the reranker to save latency.</li>
<li><b>Always list the misses</b>, not just the average. "Recall 0.963" is less useful than "q23 misses because BM25 has no stemming" (stemming means reducing words to a common root, so "dogs" matches "dog").</li>
<li><b>Re-run retrieval metrics after every index change:</b> new chunking, a new embedding model, new documents.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I label the gold chunk for every test question so I can score retrieval separately from generation. Recall@k at the k I actually send to the model tells me whether the model can answer; MRR and nDCG tell me how well the ranker orders things. On our RAG, BM25 alone had recall@3 of 0.96 because it missed 'dog' versus 'dogs'; hybrid plus a reranker reached 1.0 with every first gold chunk at rank 1, which also told me the test set had become too easy for retrieval."</div>
<p><b>Next:</b> retrieval can be scored with labels and arithmetic. Judging whether an answer <i>means</i> the right thing is harder. The next lesson uses a language model as the grader, and measures whether that grader can be trusted.</p>`,
      quiz: [
        { q: "BM25 ranks q23's gold chunk 4th. What are its recall@3 and reciprocal rank?", o: ["recall@3 = 1, RR = 0.25", "recall@3 = 0, RR = 0.25", "recall@3 = 0, RR = 0", "recall@3 = 0.25, RR = 4"], a: 1, why: "It is not in the top 3, so recall@3 is 0. The first gold chunk is at rank 4, so RR = 1/4 = 0.25. The two metrics answer different questions." },
        { q: "The pipeline sends 3 chunks to the model. Which retrieval number best predicts whether the model can answer?", o: ["recall@10", "recall@3", "precision@1", "the number of chunks in the index"], a: 1, why: "The model only sees the top 3. A gold chunk at rank 7 counts for recall@10 but is useless to the model." },
        { q: "Your pipeline scores recall@3 = 1.0 on the test set. What is the best conclusion?", o: ["Retrieval is solved", "The test set may be too easy for retrieval; add paraphrased, low-overlap questions", "Remove the reranker", "Lower k to 1"], a: 1, why: "A perfect score usually means the test cannot tell good from better. Our questions share many words with their chunks; real users often don't." }
      ]
    },
    {
      t: "LLM as a judge",
      zero: `<p>The last lesson scored retrieval with labels and arithmetic. Answers are harder: lesson 3's substring check passed an answer that stated the refund rule backwards. The popular fix is an <b>LLM judge</b>: a prompt that asks a language model to grade another model's answer. This is the real judge prompt we used (the parts in braces are filled in for each answer):</p>
<pre class="snip">Question: {q}
Reference answer: {ref}
Candidate answer: {cand}

Does the candidate answer give the same key facts as the reference answer, without contradicting it? Reply with one word: PASS or FAIL.</pre>
<p>We gave Qwen2.5-0.5B this prompt for 20 answers picked at random from the 60 in lesson 1, and compared its verdicts with my own careful labels (I read every answer against its gold chunk). Real results:</p>
<div class="tbl"><table><thead><tr><th>20 answers</th><th>Judge said PASS</th><th>Judge said FAIL</th></tr></thead><tbody><tr><td>Human: correct</td><td>13</td><td>0</td></tr><tr><td>Human: wrong</td><td>7</td><td>0</td></tr></tbody></table></div>
<p>The judge said PASS 20 times out of 20. It agreed with me on 13 of 20, which sounds acceptable, until you notice that 13 of the 20 answers really were correct. A judge that always says PASS agrees on exactly those 13. It caught <b>none</b> of the 7 wrong answers, including "Yes, you can re-enter the stadium after leaving at half-time" (the ground rules say you cannot) and the invented gate time.</p>
<p>The number that exposes this is <b>Cohen's kappa</b> (κ), which measures agreement after removing the agreement you would get by luck. Our judge's κ = <b>0.00</b>: no better than chance. Module 4's simple substring scorer, on the same 20 answers, agreed 19 of 20 times with κ = <b>0.89</b>.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 400" role="img" aria-label="An LLM judge tested against human labels: always PASS, kappa 0.00, and position bias"><g data-s="1"><use href="#i-doc" x="30" y="20" width="44" height="44" class="ico"/><text class="t-l" x="52" y="86" text-anchor="middle">Answer</text><text class="t-n" x="52" y="104" text-anchor="middle">+ question</text><text class="t-n" x="52" y="120" text-anchor="middle">+ reference</text><path class="ar" d="M84 42 L108 42"/><rect class="n" x="112" y="8" width="280" height="72" rx="8"/><text class="t-s" x="122" y="26">Does the candidate answer give the same key</text><text class="t-s" x="122" y="41">facts as the reference answer, without</text><text class="t-s" x="122" y="56">contradicting it? Reply with one word:</text><text class="t-s" x="122" y="71">PASS or FAIL.</text><path class="ar" d="M392 42 L414 42"/><use href="#i-llm" x="418" y="20" width="44" height="44" class="ico-ai"/><text class="t-l" x="440" y="86" text-anchor="middle">Qwen 0.5B</text><text class="t-n" x="440" y="104" text-anchor="middle">the judge</text><path class="ar" d="M470 42 L506 42"/><rect class="n" x="510" y="22" width="90" height="40" rx="8"/><text class="t-l" x="555" y="48" text-anchor="middle">PASS</text><rect class="n" x="612" y="22" width="90" height="40" rx="8"/><text class="t-l" x="657" y="48" text-anchor="middle">FAIL</text></g><g data-s="2"><text class="t-b" x="16" y="146">20 real answers, my labels vs the judge</text><text class="t-s" x="120" y="194" text-anchor="end"></text><text class="t" x="130" y="218" text-anchor="end">Human: correct</text><text class="t" x="130" y="262" text-anchor="end">Human: wrong</text><text class="t-n" x="130" y="234" text-anchor="end">13 of 20</text><text class="t-n" x="130" y="278" text-anchor="end">7 of 20</text></g><g data-s="3"><text class="t-s" x="200" y="182" text-anchor="middle">judge: PASS</text><text class="t-s" x="310" y="182" text-anchor="middle">judge: FAIL</text><rect class="n-ok" x="146" y="192" width="108" height="40" rx="6"/><text class="t-l" x="200" y="218" text-anchor="middle">13</text><rect class="n" x="258" y="192" width="108" height="40" rx="6"/><text class="t-l" x="312" y="218" text-anchor="middle">0</text><rect class="n-warn" x="146" y="236" width="108" height="40" rx="6"/><text class="t-l" x="200" y="262" text-anchor="middle">7</text><rect class="n" x="258" y="236" width="108" height="40" rx="6"/><text class="t-l" x="312" y="262" text-anchor="middle">0</text><text class="t-n" x="256" y="298" text-anchor="middle">PASS 20 times out of 20</text></g><g data-s="4"><rect class="n-warn" x="410" y="140" width="294" height="118" rx="8"/><text class="t-b" x="422" y="160">Agrees on 13 of 20 … by luck?</text><text class="t-n" x="422" y="182" text-anchor="start">observed  pₒ = 13 ÷ 20 = 0.65</text><text class="t-n" x="422" y="202" text-anchor="start">chance    pₑ = 0.65</text><text class="t-n" x="422" y="222" text-anchor="start">κ = (0.65 − 0.65) ÷ (1 − 0.65)</text><text class="t-l" x="422" y="248" text-anchor="start">κ = 0.00, caught 0 of 7</text></g><g data-s="5"><rect class="n-ok" x="410" y="268" width="294" height="44" rx="8"/><text class="t-b" x="422" y="286">Module 4's substring scorer, same 20:</text><text class="t-n" x="422" y="304" text-anchor="start">agrees 19 of 20, κ = 0.89</text></g><g data-s="6"><text class="t-b" x="16" y="338">Position bias: 6 pairs, asked twice with the order swapped</text><rect class="n" x="16" y="348" width="330" height="40" rx="8"/><text class="t" x="28" y="366">v1 shown as A → judge picks A</text><text class="t" x="28" y="382">v4 shown as A → judge picks A</text><rect class="n-warn" x="366" y="348" width="338" height="40" rx="8"/><text class="t-b" x="378" y="366">“A” in 12 of 12 judgements</text><text class="t-n" x="378" y="382" text-anchor="start">consistent on 0 of 6 pairs</text></g></svg>`, steps: ["An LLM judge: a prompt asks a model to grade another model's answer. Here Qwen2.5-0.5B gets the question, a reference answer and the candidate, and must reply PASS or FAIL.", "To test the judge, we took 20 real answers and labelled them by hand against their gold chunks: 13 were correct and 7 wrong.", "The judge said PASS 20 times out of 20. It agrees with the labels on the 13 correct answers and caught none of the 7 wrong ones.", "13 of 20 is 0.65 agreement, but a judge that always says PASS gets that by chance. Cohen's kappa removes the luck: (0.65 − 0.65) ÷ (1 − 0.65) = 0.00, no better than chance.", "On the same 20 answers, Module 4's simple substring scorer agreed 19 of 20 times, κ = 0.89.", "A second test, position bias: for 6 pairs asked twice with the order swapped, the judge answered “A” in 12 of 12 judgements, so it was consistent on 0 of 6 pairs."], cap: "Testing a judge before trusting it: Qwen 0.5B said PASS to all 20 answers (κ = 0.00, 0 of 7 failures caught) and picked “A” 12 times out of 12; the substring scorer reached κ = 0.89." },
      how: `<h4>Kappa, computed by hand from our table</h4>
<p>Kappa compares the agreement you observed with the agreement two raters would reach by chance if each just kept their own rate of PASS and FAIL.</p>
<ol>
<li><b>Observed agreement</b> p<sub>o</sub> = both PASS + both FAIL, divided by 20 = (13 + 0) ÷ 20 = <b>0.65</b>.</li>
<li><b>Chance agreement</b> p<sub>e</sub>. I said PASS 13/20 times, the judge 20/20. Two raters guessing independently at those rates agree with probability (13/20 × 20/20) + (7/20 × 0/20) = <b>0.65</b>.</li>
<li><b>κ</b> = (p<sub>o</sub> − p<sub>e</sub>) ÷ (1 − p<sub>e</sub>) = (0.65 − 0.65) ÷ (1 − 0.65) = <b>0.00</b>.</li>
</ol>
<p>κ = 1 means perfect agreement, 0 means no better than chance, and negative means worse than chance. A common rule of thumb: below 0.4 is poor, 0.6 to 0.8 is substantial. Most teams want κ ≥ 0.6, and a high share of real failures caught, before they let a judge decide anything.</p>
<h4>A second test: position bias</h4>
<p>Judges are also used to compare two answers ("which is better, A or B?"). For the 6 questions where exactly one prompt's answer was correct, we asked Qwen twice, swapping the order:</p>
<pre class="snip">Question: {q}
Reference answer: {ref}

Answer A: {a}

Answer B: {b}

Which answer is better and more accurate? Reply with one letter: A or B.</pre>
<div class="tbl"><table><thead><tr><th>Question</th><th></th><th>Correct answer from</th><th>Verdict, v1 shown as A</th><th>Verdict, v4 shown as A</th></tr></thead><tbody><tr><td>q02</td><td>How much is the bag drop at the North Gate?</td><td>v4</td><td>v1 (picked A)</td><td>v4 (picked A)</td></tr><tr><td>q05</td><td>How often does the shuttle bus run?</td><td>v4</td><td>v1 (picked A)</td><td>v4 (picked A)</td></tr><tr><td>q09</td><td>How many minutes must be played before an abandoned match is not refunded?</td><td>v1</td><td>v1 (picked A)</td><td>v4 (picked A)</td></tr><tr><td>q11</td><td>What is the resale fee on the Ticket Exchange?</td><td>v4</td><td>v1 (picked A)</td><td>v4 (picked A)</td></tr><tr><td>q13</td><td>Can I take my beer to my seat?</td><td>v4</td><td>v1 (picked A)</td><td>v4 (picked A)</td></tr><tr><td>q21</td><td>How much does Car Park P1 cost if I book in the app?</td><td>v4</td><td>v1 (picked A)</td><td>v4 (picked A)</td></tr></tbody></table></div>
<p>Qwen answered "A" in 12 of 12 judgements. Its verdict flipped every time we swapped the order, so it was consistent on 0 of 6 pairs. This is <b>position bias</b>: preferring whichever answer comes first (or, for some models, last). The test costs two calls per pair and should be run on any judge you use for comparisons.</p>
<p>The simulator below lets you enter your own four counts. Try the "Lenient judge" preset: high raw agreement, low kappa, almost no failures caught, just like ours.</p>`,
      widget: "kappa",
      code: [{ t: "judge_correction.py: TPR, TNR, the corrected pass rate and its bootstrap interval (output above)", lang: "Python", src: String.raw`"""Judge validation beyond kappa: TPR, TNR and a corrected pass rate (plain arithmetic).
Real counts: Qwen2.5-0.5B judge, lesson 5. Sample counts (illustrative): a stronger judge."""
import random

def rates(tp, fn, tn, fp):          # positive = PASS
    return tp / (tp + fn), tn / (tn + fp)

def corrected(p_obs, tpr, tnr):
    d = tpr + tnr - 1
    if d <= 0: return None          # judge no better than chance: nothing to correct with
    return min(1.0, max(0.0, (p_obs + tnr - 1) / d))

def kappa(tp, fn, tn, fp):
    n = tp + fn + tn + fp; po = (tp + tn) / n
    pe = ((tp + fn) / n) * ((tp + fp) / n) + ((tn + fp) / n) * ((tn + fn) / n)
    return (po - pe) / (1 - pe)

# Real: lesson 5, 20 answers. Human correct 13 (judge PASS 13), human wrong 7 (judge PASS 7)
tpr, tnr = rates(tp=13, fn=0, tn=0, fp=7)
print(f"Qwen judge (real): TPR {tpr:.2f}  TNR {tnr:.2f}  TPR+TNR-1 = {tpr + tnr - 1:.2f}  corrected = {corrected(1.0, tpr, tnr)}")

# Sample: 60 human-labelled answers split 10 train / 25 dev / 25 test; numbers below are the TEST split
tp, fn, tn, fp = 16, 1, 6, 2        # 17 human-PASS, 8 human-FAIL
tpr, tnr = rates(tp, fn, tn, fp)
print(f"stronger judge (sample), test split of 25: TPR {tpr:.3f}  TNR {tnr:.3f}  kappa {kappa(tp, fn, tn, fp):.2f}")
n_prod, k_prod = 500, 390           # sample: judge says PASS on 390 of 500 unlabelled answers
p_obs = k_prod / n_prod
theta = corrected(p_obs, tpr, tnr)
print(f"observed pass rate {p_obs:.3f} -> corrected {theta:.3f}")

# Bootstrap: resample the test labels and the production verdicts together
rng = random.Random(0)
test = [1] * tp + [0] * fn + [2] * tn + [3] * fp    # 1 TP, 0 FN, 2 TN, 3 FP
prod = [1] * k_prod + [0] * (n_prod - k_prod)
vals = []
for _ in range(10000):
    t = [rng.choice(test) for _ in test]
    a, b, c, d = t.count(1), t.count(0), t.count(2), t.count(3)
    if a + b == 0 or c + d == 0: continue
    tr, tn_ = rates(a, b, c, d)
    p = sum(rng.choice(prod) for _ in range(n_prod)) / n_prod
    v = corrected(p, tr, tn_)
    if v is not None: vals.append(v)
vals.sort()
lo, hi = vals[int(0.025 * len(vals))], vals[int(0.975 * len(vals)) - 1]
print(f"95% bootstrap interval for the corrected rate: [{lo:.3f}, {hi:.3f}]  ({len(vals)} resamples)")

# Qwen judge (real): TPR 1.00  TNR 0.00  TPR+TNR-1 = 0.00  corrected = None
# stronger judge (sample), test split of 25: TPR 0.941  TNR 0.750  kappa 0.71
# observed pass rate 0.780 -> corrected 0.767
# 95% bootstrap interval for the corrected rate: [0.500, 0.961]  (9985 resamples)` },
             { t: "label.py: a minimal labelling tool that shows the whole trace and resumes where you stopped", lang: "Python", src: String.raw`"""label.py: a minimal labelling tool. Shows one trace at a time (question, chunks, answer),
records PASS/FAIL plus a one-line note, and resumes where you stopped.
Run:  python label.py traces.jsonl labels.jsonl"""
import json, os, sys

traces_path, labels_path = sys.argv[1], sys.argv[2]
traces = [json.loads(line) for line in open(traces_path)]
done = set()
if os.path.exists(labels_path):
    done = {json.loads(line)["id"] for line in open(labels_path)}
todo = [t for t in traces if t["id"] not in done]
print(f"{len(done)} labelled, {len(todo)} to go")
with open(labels_path, "a") as out:
    for t in todo:
        print("\n" + "=" * 60 + f"\n{t['id']}  Q: {t['q']}")
        for c in t["chunks"]:
            print(f"  [{c['id']}] {c['text']}")
        print(f"  ANSWER: {t['answer']}")
        verdict = ""
        while verdict not in ("p", "f", "q"):
            verdict = input("p = pass, f = fail, q = quit > ").strip().lower()
        if verdict == "q":
            break
        note = input("note (what went wrong, in plain words) > ").strip()
        out.write(json.dumps({"id": t["id"], "label": "PASS" if verdict == "p" else "FAIL", "note": note}) + "\n")
        out.flush()                                   # every label is saved immediately

# Real run on 3 saved traces, typing: f, a note, p, a note, q
# labels.jsonl afterwards:
# {"id": "q24", "label": "FAIL", "note": "says yes to cash; the chunk says cashless"}
# {"id": "q14", "label": "PASS", "note": "no tour in the documents; honest abstention (guideline rule 2)"}
# Running it again prints: 2 labelled, 1 to go` }, { t: "judge_logprobs.py: P(PASS) from token probabilities, an unsure band sent to a person, and a 3-judge majority vote (not run here: needs an API key)", lang: "Python", src: String.raw`"""P(PASS) from a judge's token probabilities, and a majority vote of several judges.
Not run in this course (no model calls); needs OPENAI_API_KEY."""
import math
from openai import OpenAI

client = OpenAI()
PROMPT = """You grade answers from a football club's help bot.
Question: {q}
Source passage: {chunk}
Answer: {a}
Reply with one character: 1 if the answer is correct and supported by the passage, 0 if not."""

def p_pass(q, chunk, a, model="gpt-4.1-mini"):
    r = client.chat.completions.create(
        model=model, temperature=0, max_tokens=1, logprobs=True, top_logprobs=5,
        messages=[{"role": "user", "content": PROMPT.format(q=q, chunk=chunk, a=a)}])
    top = r.choices[0].logprobs.content[0].top_logprobs      # the 5 likeliest first tokens
    probs = {t.token.strip(): math.exp(t.logprob) for t in top}
    yes, no = probs.get("1", 0.0), probs.get("0", 0.0)
    return yes / (yes + no) if yes + no else None            # None: it answered something else

def verdict(p, low=0.3, high=0.7):
    if p is None or low < p < high:
        return "ask a person"                                # unsure: route to human review
    return "PASS" if p >= high else "FAIL"

def panel(votes):                                            # votes: PASS/FAIL from 3 judges of different families
    return "PASS" if votes.count("PASS") >= 2 else "FAIL"

if __name__ == "__main__":
    p = p_pass("Can I pay with cash at the kiosks?",
               "Riverside Park is a cashless stadium: kiosks accept cards, phones and smartwatches only.",
               "Yes, you can pay with cash at the kiosks at Riverside Park.")
    print(p, verdict(p))` }],
      deep: `<h4>Why our judge failed, and what makes a judge work</h4>
<p>Qwen2.5-0.5B is a tiny model, and judging is hard: it must compare meanings, notice a missing "not", and resist the pull of a fluent answer. Larger models are far better judges, which is why teams usually use one of the strongest models available as the judge, even when a cheaper model generates the answers. But no judge is trusted by default; the same measurement applies to all of them.</p>
<p>Known judge biases, all documented in published studies of LLM judges (for example the MT-Bench paper by Zheng and colleagues, 2023):</p>
<ul>
<li><b>Position bias:</b> preferring the first or second answer. Fix: ask both orders and only count consistent verdicts.</li>
<li><b>Verbosity bias:</b> preferring longer answers. Fix: tell it length is not quality; compare answers of similar length.</li>
<li><b>Self-preference:</b> preferring outputs from its own model family. Fix: use a different family as judge.</li>
<li><b>Leniency:</b> saying PASS too easily, as ours did. Fix: binary verdicts with a clear rule, a reference answer, and examples of failing answers in the prompt.</li>
</ul>
<h4>Design choices</h4>
<div class="tbl"><table><thead><tr><th>Choice</th><th>Better option</th><th>Why</th></tr></thead><tbody>
<tr><td>Score scale</td><td>PASS/FAIL, or a short rubric of yes/no checks</td><td>Judges use 1 to 10 scales inconsistently</td></tr>
<tr><td>Reference</td><td>Give the reference answer or the source chunk</td><td>Grading against evidence is easier than recalling facts</td></tr>
<tr><td>Explanation</td><td>Ask for a one-line reason before the verdict</td><td>Often more accurate, and you can audit it</td></tr>
<tr><td>Comparison</td><td>Pairwise, both orders</td><td>More sensitive than absolute scores; removes position bias</td></tr>
</tbody></table></div>
<h4>Beyond kappa: TPR, TNR and a corrected pass rate</h4>
<p>Kappa is one number. Two numbers say more about a PASS/FAIL judge. Treat a human PASS as the positive class. The <b>true positive rate</b> (TPR) is the share of human-passed answers the judge also passed; the <b>true negative rate</b> (TNR) is the share of human-failed answers the judge also failed, the "failures caught" number from above. Our Qwen judge: TPR 13/13 = 1.00, TNR 0/7 = 0.00.</p>
<p><b>Split the human labels like training data.</b> If you improve the judge prompt while looking at the same labels you report, you overfit to them, exactly as lesson 2 warned for the golden set. The recipe in Husain and Shankar's FAQ: a small <b>train</b> slice whose examples go into the judge prompt, a <b>dev</b> slice you look at while improving the prompt, and a <b>test</b> slice you score once, at the end. For example, 60 labelled answers split 10 train, 25 dev, 25 test.</p>
<p><b>Correct the measured rate.</b> Run the judge on 500 unlabelled production answers and it reports an observed pass rate p<sub>obs</sub>. That number is biased by the judge's mistakes: p<sub>obs</sub> = θ × TPR + (1 − θ) × (1 − TNR), where θ is the true pass rate. Solving for θ:</p>
<div class="formula">θ = (p_obs + TNR − 1) / (TPR + TNR − 1)</div>
<p>Real output of <code>judge_correction.py</code> (plain arithmetic, below). The first line uses our real Qwen counts. The rest use <b>sample counts</b> (illustrative) for a stronger judge on a 25-answer test split: 17 human PASS, 8 human FAIL, and the judge passing 390 of 500 production answers:</p>
<pre class="snip">Qwen judge (real): TPR 1.00  TNR 0.00  TPR+TNR-1 = 0.00  corrected = None
stronger judge (sample), test split of 25: TPR 0.941  TNR 0.750  kappa 0.71
observed pass rate 0.780 -&gt; corrected 0.767
95% bootstrap interval for the corrected rate: [0.500, 0.961]  (9985 resamples)</pre>
<p>Three things to read from it. The Qwen judge cannot be corrected at all: TPR + TNR − 1 = 0 means its verdicts carry no information about quality. The stronger judge's 78% becomes 76.7% once its leniency (it passed 2 of the 8 bad answers) is removed. And with only 25 test labels the 95% interval runs from 0.50 to 0.96: the uncertainty about the judge, not the 500 production answers, dominates, and only more human labels shrink it.</p>
<p><b>One judge per failure type.</b> A single "is this answer good?" judge mixes everything together. Write one narrow binary judge per failure you care about, for example "does the answer state the rule in the opposite direction to the source?", and measure TPR and TNR for each. A narrow question is easier for a model, and each judge's numbers say exactly what it can be trusted for.</p>
<h4>Panels of judges and probability-weighted scores</h4>
<p>Two more ways to get better verdicts, both from the judge literature (Eugene Yan's survey in the resources covers them).</p>
<p><b>A panel of judges.</b> Instead of one large judge, ask three smaller judges from different model families and take the majority vote. Verga and colleagues (2024) call this a <b>Panel of LLM evaluators (PoLL)</b>. They found a panel can agree with people as well as one large judge, at lower cost and with less self-preference, because no single family decides. Voting only helps when the judges make <i>different</i> mistakes. Real output of <code>panel.py</code> on <b>sample verdicts</b> (illustrative) for this lesson's 20 labelled answers (13 PASS, 7 FAIL):</p>
<pre class="snip">judge A: kappa 0.66  failures caught 5/7
judge B: kappa 0.76  failures caught 5/7
judge C: kappa 0.56  failures caught 5/7
majority of 3: kappa 0.78  failures caught 6/7
items the majority got wrong: [13, 16]</pre>
<p>Each judge misses 2 of the 7 bad answers, but mostly different ones, so the vote catches 6. The gain over the best single judge is small (κ 0.78 against 0.76), and item 16 slips through because judges A and B share a blind spot. Measure a panel exactly like one judge: κ, TPR and TNR on a test split.</p>
<p><b>Probability-weighted scores.</b> Some APIs return the probability of each output token (for example OpenAI's <code>logprobs</code> option, used in <code>judge_logprobs.py</code> below; check what your provider offers). For a PASS/FAIL judge, P(PASS) is a confidence. A PASS at P(PASS) = 0.55 is close to a coin flip, so send it to a person; moving the cut-off trades TPR against TNR. For a 1 to 5 rubric, the <b>weighted score</b>, the sum of score × P(score), separates answers that would all round to the same whole number. With <b>sample probabilities</b> (illustrative) of 0.02, 0.08, 0.40, 0.45 and 0.05 for scores 1 to 5, the most likely score is 4 but the weighted score is 3.43. <b>G-Eval</b> (Liu and colleagues, 2023) combines this weighting with a judge that first writes evaluation steps from the criteria, then fills in a score form.</p>
<p><b>When it matters:</b> a panel when one strong judge is too expensive for your volume, or when self-preference is a worry; probability weighting when you need a ranking or a confidence, not just a verdict. Both add calls or depend on an API feature, so start with one measured binary judge and add them only if its numbers are not good enough.</p>
<h4>Kappa has a trap of its own</h4>
<p>When almost every item is PASS, chance agreement p<sub>e</sub> is already high, so even a good judge gets a modest κ. Report κ together with the raw counts, and the share of real failures the judge caught. With only 20 items, κ is also noisy: one changed verdict moves it a lot. Use 50 to 200 labelled items in real work.</p>
<h4>Where the human labels come from</h4>
<p>Every number in this lesson rests on human labels, so labelling needs a process of its own.</p>
<ul>
<li><b>Written guidelines:</b> one page saying what PASS means, with the borderline cases and how to decide them.</li>
<li><b>Two people label the same sample, blind</b>, and you compute kappa between them exactly as between judge and person. With <b>sample labels</b> (illustrative) from a ticket-office expert and an engineer on the same 20 answers, the real output of <code>annotators.py</code> is:
<pre class="snip">agree 17/20  p_o 0.85  p_e 0.650  kappa 0.57
disagreements: [('q09', 'F', 'P'), ('q14', 'P', 'F'), ('a12', 'F', 'P')]</pre>
κ = 0.57 is below the 0.6 most teams want: the guideline was not clear enough.</li>
<li><b>Read the disagreements and turn each into a rule.</b> q09: the engineer passed it because it contains "45"; the expert failed it because it states the rule backwards → "the direction of a rule matters, not the number". q14, "No, there is no information provided about a museum tour": honest abstention or a false claim that there is no tour? → "saying the documents have no information counts as abstaining". a12, right fact with a small slip about the crowd → "a slip that does not change the fact asked about is a PASS, with a note". Then label a fresh sample and recompute.</li>
<li><b>Expect criteria drift.</b> A study of people grading LLM outputs (Shankar and colleagues, "Who Validates the Validators?", 2024) found that graders' criteria change as they see more outputs: they meet cases they had not imagined. This is normal. It means early labels are revisited after a guideline change, and the judge is re-validated on the new labels.</li>
<li><b>One accountable owner.</b> Practitioner guides call this the "benevolent dictator": one domain expert has the final word, so a disagreement ends in a decision and a new rule, not an average.</li>
<li><b>A tool that shows the whole trace.</b> The labeller must see the question, the chunks sent and the answer side by side, or they label from memory. A 30-line script is enough to start (below); hosted platforms add queues and several reviewers per item.</li>
</ul>`,
      prod: `<ul>
<li><b>Measure the judge before using it:</b> hand-label a sample, compute κ and the share of failures caught, and record both next to the judge prompt.</li>
<li><b>Use judges only where code cannot decide.</b> Our substring scorer reached κ = 0.89 at zero cost. Use a judge for tone, completeness or paraphrase, not for "does it contain £420?".</li>
<li><b>Report TPR and TNR on a test split</b> that was not used to write the judge prompt, and correct any pass rate the judge measures, with an interval.</li>
<li><b>Re-check regularly</b> on fresh human labels: when you change the judge model or prompt, or every few weeks.</li>
<li><b>Budget for it.</b> A judge doubles the model calls per eval run; pairwise in both orders triples them.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "An LLM judge is a model, so I evaluate it like one: hand-label a sample, compute Cohen's kappa and how many real failures it catches, and test position bias by swapping answer order. When we tried a 0.5B model as a judge, it said PASS to all 20 answers: 65% raw agreement, but kappa 0, and it caught none of the 7 failures. I use a strong judge model, binary verdicts with a reference answer, both orders for comparisons, and I keep deterministic checks wherever they work. I report the judge's TPR and TNR on a held-out test split and correct its pass rate with them; the human labels come from written guidelines, two annotators on a sample and one owner who decides."</div>
<p><b>Next:</b> with trustworthy scores, v4 beats v1 by 5 questions out of 30. The next lesson asks whether a gain like that is real or luck.</p>`,
      quiz: [
        { q: "A judge agrees with human labels on 65% of answers. Why might it still be useless?", o: ["65% is below 50%", "If 65% of answers are correct, a judge that always says PASS also agrees 65%; kappa removes this chance agreement", "Agreement is never useful", "The humans are probably wrong"], a: 1, why: "That is exactly our result: 13/20 agreement, kappa 0, zero failures caught. Raw agreement must be compared with chance." },
        { q: "You ask a judge \"A or B?\", then swap the answers and ask again. It picks A both times. What does that show?", o: ["Answer A is better", "Position bias: the verdict depends on order, not content", "The judge is very consistent", "Both answers are equal"], a: 1, why: "Swapping the order turned the same answer from A into B. A judge that always picks A is ignoring the content. Only verdicts that survive the swap should count." },
        { q: "Which is the best use of an LLM judge in an eval suite?", o: ["Checking that an answer contains \"£420\"", "Checking whether a paraphrased answer means the same as the reference, after measuring its kappa against human labels", "Replacing all human labels forever", "Grading itself"], a: 1, why: "Use deterministic checks where they work and judges for meaning, once measured. Human labels remain the reference for checking the judge." },
        { q: "On a held-out test split a judge has TPR 0.95 and TNR 0.50. On production answers it reports an 85% pass rate. What is the best estimate of the true pass rate?", o: ["85%", "About 78%", "95%", "It cannot be estimated"], a: 1, why: "θ = (p_obs + TNR − 1) / (TPR + TNR − 1) = (0.85 + 0.50 − 1) / (0.95 + 0.50 − 1) = 0.35 / 0.45 ≈ 0.78. A lenient judge (low TNR) inflates the pass rate." },
        { q: "Two annotators label the same 20 answers and agree on 17, κ = 0.57. What should happen next?", o: ["Average their labels", "Read the 3 disagreements, turn each into a written guideline rule, then label a fresh sample and recompute", "Let the LLM judge break the ties", "Delete the 3 items from the set"], a: 1, why: "Disagreements show where the guideline is unclear. Each becomes a rule (\"the direction of a rule matters, not the number\"), and agreement is measured again on new items." },
        { q: "When does a majority vote of three judges beat the best single judge?", o: ["Always", "When the judges make different mistakes; a blind spot they share is not fixed by voting", "Only if all three are the same model", "Never; one judge is always better"], a: 1, why: "Voting cancels independent errors. That is why PoLL uses different model families; in the sample, item 16 slipped through because two judges shared the same error." }
      ]
    },
    {
      t: "Is the improvement real? A bit of statistics",
      zero: `<p>The last lesson showed how to get scores you can trust. With them, v4 scores 24/30 and v1 scores 19/30: a gain of <b>16.7 percentage points</b>. Before celebrating, ask how much of that could be luck in which 30 questions we happened to write. Here is the real answer, from resampling our own results 10,000 times:</p>
<figure><svg viewBox="0 0 720 270" role="img" aria-label="Bootstrap distribution of the gain of v4 over v1"><rect class="bar-m" x="40" y="196.7" width="32" height="3.3" rx="3"/><text class="t-s" x="56" y="190.7" text-anchor="middle">37</text><text class="t-s" x="56" y="218" text-anchor="middle">0.0</text><rect class="bar-ai" x="80" y="179.4" width="32" height="20.6" rx="3"/><text class="t-s" x="96" y="173.4" text-anchor="middle">229</text><text class="t-s" x="96" y="218" text-anchor="middle"></text><rect class="bar-ai" x="120" y="136.2" width="32" height="63.8" rx="3"/><text class="t-s" x="136" y="130.2" text-anchor="middle">708</text><text class="t-s" x="136" y="218" text-anchor="middle"></text><rect class="bar-ai" x="160" y="78.5" width="32" height="121.5" rx="3"/><text class="t-s" x="176" y="72.5" text-anchor="middle">1349</text><text class="t-s" x="176" y="218" text-anchor="middle">10.0</text><rect class="bar-ai" x="200" y="30.8" width="32" height="169.2" rx="3"/><text class="t-s" x="216" y="24.8" text-anchor="middle">1878</text><text class="t-s" x="216" y="218" text-anchor="middle"></text><rect class="bar-ai" x="240" y="30.0" width="32" height="170.0" rx="3"/><text class="t-s" x="256" y="24.0" text-anchor="middle">1887</text><text class="t-s" x="256" y="218" text-anchor="middle"></text><rect class="bar-ai" x="280" y="56.2" width="32" height="143.8" rx="3"/><text class="t-s" x="296" y="50.2" text-anchor="middle">1596</text><text class="t-s" x="296" y="218" text-anchor="middle">20.0</text><rect class="bar-ai" x="320" y="96.9" width="32" height="103.1" rx="3"/><text class="t-s" x="336" y="90.9" text-anchor="middle">1144</text><text class="t-s" x="336" y="218" text-anchor="middle"></text><rect class="bar-ai" x="360" y="142.5" width="32" height="57.5" rx="3"/><text class="t-s" x="376" y="136.5" text-anchor="middle">638</text><text class="t-s" x="376" y="218" text-anchor="middle"></text><rect class="bar-ai" x="400" y="170.7" width="32" height="29.3" rx="3"/><text class="t-s" x="416" y="164.7" text-anchor="middle">325</text><text class="t-s" x="416" y="218" text-anchor="middle">30.0</text><rect class="bar-m" x="440" y="187.7" width="32" height="12.3" rx="3"/><text class="t-s" x="456" y="181.7" text-anchor="middle">137</text><text class="t-s" x="456" y="218" text-anchor="middle"></text><rect class="bar-m" x="480" y="195.7" width="32" height="4.3" rx="3"/><text class="t-s" x="496" y="189.7" text-anchor="middle">48</text><text class="t-s" x="496" y="218" text-anchor="middle"></text><rect class="bar-m" x="520" y="198.0" width="32" height="2.0" rx="3"/><text class="t-s" x="536" y="192.0" text-anchor="middle">22</text><text class="t-s" x="536" y="218" text-anchor="middle">40.0</text><rect class="bar-m" x="560" y="199.9" width="32" height="0.5" rx="3"/><text class="t-s" x="576" y="193.9" text-anchor="middle">1</text><text class="t-s" x="576" y="218" text-anchor="middle"></text><rect class="bar-m" x="600" y="200.0" width="32" height="0.5" rx="3"/><text class="t-s" x="616" y="194.0" text-anchor="middle">0</text><text class="t-s" x="616" y="218" text-anchor="middle"></text><rect class="bar-m" x="640" y="199.9" width="32" height="0.5" rx="3"/><text class="t-s" x="656" y="193.9" text-anchor="middle">1</text><text class="t-s" x="656" y="218" text-anchor="middle">50.0</text><path class="ln" d="M36 201 L684 201"/><text class="t-s" x="360" y="240" text-anchor="middle">gain of v4 over v1 in a resampled set (points; each step = 1 question = 3.3 points)</text><text class="t-s" x="360" y="260" text-anchor="middle">blue = inside the 95% interval [3.3, 30.0] · actual gain 16.7 · 37 of 10,000 resamples show no gain</text></svg></figure>
<p>Each bar counts how often a resampled set of 30 questions showed that many more questions correct for v4 than v1. The middle 95% of the resamples runs from <b>3.3 to 30.0 points</b>. That range is a <b>95% confidence interval</b>: the gain is probably somewhere in it. It does not include 0 (no improvement), so the data says v4 is better. But it is wide: the true gain could be as small as 3 points.</p>
<p>The technique is the <b>bootstrap</b>: you cannot write 10,000 new test sets, so you simulate them by drawing 30 questions <i>with replacement</i> from the 30 you have (some appear twice, some not at all), and recompute the gain each time. The spread of those gains shows how much the result depends on the particular questions you chose.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 450" role="img" aria-label="Is v4's gain real: the paired table, the paired bootstrap with real counts, and McNemar's test"><g data-s="1"><rect class="n" x="16" y="16" width="120" height="44" rx="8"/><text class="t-l" x="76" y="44" text-anchor="middle">v1 19/30</text><path class="ar" d="M136 38 L166 38"/><rect class="n-ok" x="170" y="16" width="120" height="44" rx="8"/><text class="t-l" x="230" y="44" text-anchor="middle">v4 24/30</text><text class="t-n" x="153" y="78" text-anchor="middle">gain 16.7 points: real, or luck?</text></g><g data-s="2"><text class="t-s" x="430" y="20" text-anchor="middle">v4 right</text><text class="t-s" x="530" y="20" text-anchor="middle">v4 wrong</text><text class="t-s" x="374" y="44" text-anchor="end">v1 right</text><text class="t-s" x="374" y="80" text-anchor="end">v1 wrong</text><rect class="n" x="380" y="26" width="100" height="30" rx="6"/><text class="t-b" x="430" y="46" text-anchor="middle">19 both</text><rect class="n" x="484" y="26" width="100" height="30" rx="6"/><text class="t-b" x="534" y="46" text-anchor="middle">0 broke</text><rect class="n-ok" x="380" y="62" width="100" height="30" rx="6"/><text class="t-b" x="430" y="82" text-anchor="middle">5 fixed</text><rect class="n" x="484" y="62" width="100" height="30" rx="6"/><text class="t-b" x="534" y="82" text-anchor="middle">6 both</text><text class="t-s" x="600" y="52">only the</text><text class="t-s" x="600" y="66">disagreements</text><text class="t-s" x="600" y="80">carry information</text></g><g data-s="3"><text class="t-b" x="16" y="124">Per-question difference (v4 − v1):</text><rect class="bar-ok" x="250" y="112" width="12" height="16" rx="2"/><rect class="bar-ok" x="265" y="112" width="12" height="16" rx="2"/><rect class="bar-ok" x="280" y="112" width="12" height="16" rx="2"/><rect class="bar-ok" x="295" y="112" width="12" height="16" rx="2"/><rect class="bar-ok" x="310" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="325" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="340" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="355" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="370" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="385" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="400" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="415" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="430" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="445" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="460" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="475" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="490" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="505" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="520" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="535" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="550" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="565" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="580" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="595" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="610" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="625" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="640" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="655" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="670" y="112" width="12" height="16" rx="2"/><rect class="bar-m" x="685" y="112" width="12" height="16" rx="2"/><text class="t-n" x="250" y="146" text-anchor="start">five +1s</text><text class="t-s" x="704" y="146" text-anchor="end">twenty-five 0s</text></g><g data-s="4"><text class="t-b" x="16" y="176">Draw 30 with replacement, average, repeat 10,000 times (seed 0):</text><path class="ln" d="M50 330 L668 330"/><rect class="bar-m" x="60" y="327.451" width="30" height="2.54902" rx="2"/><text class="t-s" x="75" y="323.451" text-anchor="middle">37</text><rect class="bar-m" x="98" y="314.224" width="30" height="15.7764" rx="2"/><text class="t-s" x="113" y="310.224" text-anchor="middle">229</text><rect class="bar-m" x="136" y="281.224" width="30" height="48.7758" rx="2"/><text class="t-s" x="151" y="277.224" text-anchor="middle">708</text><rect class="bar-m" x="174" y="237.064" width="30" height="92.9359" rx="2"/><text class="t-s" x="189" y="233.064" text-anchor="middle">1349</text><rect class="bar-m" x="212" y="200.62" width="30" height="129.38" rx="2"/><text class="t-s" x="227" y="196.62" text-anchor="middle">1878</text><rect class="bar-m" x="250" y="200" width="30" height="130" rx="2"/><text class="t-s" x="265" y="196" text-anchor="middle">1887</text><rect class="bar-m" x="288" y="220.048" width="30" height="109.952" rx="2"/><text class="t-s" x="303" y="216.048" text-anchor="middle">1596</text><rect class="bar-m" x="326" y="251.187" width="30" height="78.8129" rx="2"/><text class="t-s" x="341" y="247.187" text-anchor="middle">1144</text><rect class="bar-m" x="364" y="286.047" width="30" height="43.9534" rx="2"/><text class="t-s" x="379" y="282.047" text-anchor="middle">638</text><rect class="bar-m" x="402" y="307.61" width="30" height="22.39" rx="2"/><text class="t-s" x="417" y="303.61" text-anchor="middle">325</text><rect class="bar-m" x="440" y="320.562" width="30" height="9.43826" rx="2"/><text class="t-s" x="455" y="316.562" text-anchor="middle">137</text><rect class="bar-m" x="478" y="326.693" width="30" height="3.30684" rx="2"/><text class="t-s" x="493" y="322.693" text-anchor="middle">48</text><rect class="bar-m" x="516" y="328.484" width="30" height="1.51563" rx="2"/><text class="t-s" x="531" y="324.484" text-anchor="middle">22</text><rect class="bar-m" x="554" y="329" width="30" height="1" rx="2"/><text class="t-s" x="569" y="325" text-anchor="middle">1</text><rect class="bar-m" x="592" y="329" width="30" height="1" rx="2"/><text class="t-s" x="607" y="325" text-anchor="middle">0</text><rect class="bar-m" x="630" y="329" width="30" height="1" rx="2"/><text class="t-s" x="645" y="325" text-anchor="middle">1</text><text class="t-s" x="75" y="344" text-anchor="middle">0.0</text><text class="t-s" x="189" y="344" text-anchor="middle">10.0</text><text class="t-s" x="303" y="344" text-anchor="middle">20.0</text><text class="t-s" x="417" y="344" text-anchor="middle">30.0</text><text class="t-s" x="531" y="344" text-anchor="middle">40.0</text><text class="t-s" x="645" y="344" text-anchor="middle">50.0</text><text class="t-s" x="364" y="358" text-anchor="middle">gain in points (1 question = 3.3 points)</text></g><g data-s="5"><rect class="bar-ai" x="98" y="314.224" width="30" height="15.7764" rx="2"/><rect class="bar-ai" x="136" y="281.224" width="30" height="48.7758" rx="2"/><rect class="bar-ai" x="174" y="237.064" width="30" height="92.9359" rx="2"/><rect class="bar-ai" x="212" y="200.62" width="30" height="129.38" rx="2"/><rect class="bar-ai" x="250" y="200" width="30" height="130" rx="2"/><rect class="bar-ai" x="288" y="220.048" width="30" height="109.952" rx="2"/><rect class="bar-ai" x="326" y="251.187" width="30" height="78.8129" rx="2"/><rect class="bar-ai" x="364" y="286.047" width="30" height="43.9534" rx="2"/><rect class="bar-ai" x="402" y="307.61" width="30" height="22.39" rx="2"/><text class="t-n" x="440" y="236" text-anchor="start">blue: 95% interval</text><text class="t-n" x="440" y="254" text-anchor="start">[3.3, 30.0] points</text><text class="t-s" x="56" y="372">37 of 10,000 resamples show no gain</text></g><g data-s="6"><rect class="n-warn" x="16" y="388" width="330" height="50" rx="8"/><text class="t-b" x="28" y="408">Ignore the pairing:</text><text class="t-n" x="28" y="426" text-anchor="start">interval [−6.7, 40.0] includes 0</text></g><g data-s="7"><rect class="n-ai" x="366" y="388" width="338" height="50" rx="8"/><text class="t-b" x="378" y="408">McNemar: 5 of 5 disagreements favour v4</text><text class="t-n" x="378" y="426" text-anchor="start">p = 2 × 0.5⁵ = 0.0625, just above 0.05</text></g></svg>`, steps: ["v4 scores 24/30 and v1 19/30: a gain of 16.7 percentage points. How much of that could be luck in which 30 questions we wrote?", "Pair the questions. 19 are right for both and 6 wrong for both. v4 fixed 5 and broke 0. Only those disagreements say which prompt is better.", "For each question, the difference: +1 if only v4 is right, −1 if only v1 is, 0 otherwise. Ours: five +1s and twenty-five 0s.", "The bootstrap: draw 30 of these differences with replacement, average them, and repeat 10,000 times (seed 0). Each bar counts the resamples that showed that gain.", "The middle 95% of resamples runs from 3.3 to 30.0 points. That interval excludes 0, but it is wide; 37 of the 10,000 resamples showed no gain at all.", "Pairing matters: resampling each prompt's scores separately widens the interval to [−6.7, 40.0], which includes 0.", "McNemar's test looks only at the 5 disagreements: all 5 going one way has p = 2 × 0.5⁵ = 0.0625, just above the usual 0.05. v4 is very likely better, but 30 questions cannot prove it."], cap: "Real resampling of our 30 paired results: v4 fixed 5 and broke 0, the 95% interval is [3.3, 30.0] points, and McNemar's p = 0.0625 says the evidence is borderline." },
      how: `<h4>Pair the questions</h4>
<p>Both prompts answered the <i>same</i> 30 questions, so compare them question by question. Each question falls into one of four groups:</p>
<div class="tbl"><table><thead><tr><th></th><th>v4 right</th><th>v4 wrong</th></tr></thead><tbody><tr><td>v1 right</td><td>19 (both right)</td><td>0 (v4 broke it)</td></tr><tr><td>v1 wrong</td><td>5 (v4 fixed it)</td><td>6 (both wrong)</td></tr></tbody></table></div>
<p>Only the questions where the two prompts disagree carry information about which is better. v4 <b>fixed 5</b> (q02, q05, q11, q13, q21) and <b>broke 0</b>.</p>
<h4>The paired bootstrap, step by step</h4>
<ol>
<li>For each question, compute the difference: +1 if only v4 is right, −1 if only v1 is right, 0 otherwise. Ours: five +1s and twenty-five 0s.</li>
<li>Draw 30 of these differences at random, with replacement. Average them. That is one simulated gain.</li>
<li>Repeat 10,000 times (seed 0, so it is reproducible).</li>
<li>Sort the 10,000 gains and cut off the lowest 2.5% and the highest 2.5% (these cut points are the 2.5th and 97.5th <i>percentiles</i>). What remains is the 95% interval: <b>[3.3, 30.0] points</b>.</li>
</ol>
<p>If we ignore the pairing and resample each prompt's 30 scores separately, the interval widens to <b>[−6.7, 40.0]</b> and includes 0. Pairing removes the noise from questions that are easy or hard for both prompts.</p>
<h4>A second opinion: McNemar's test</h4>
<p><b>McNemar's test</b> looks only at the disagreements. If the two prompts were equally good, each of the 5 disagreements would be equally likely to go either way, like a coin flip. The chance of 5 out of 5 going v4's way, or 5 out of 5 going v1's way, is 2 × 0.5⁵ = <b>0.0625</b>. That is the <b>p-value</b>: how often you would see a split this lopsided if there were no real difference. The usual cut-off is 0.05, and 0.0625 is just above it.</p>
<p>So the two methods disagree at the edge. The bootstrap says the interval excludes 0; McNemar's exact test says "not quite significant". With only 5 disagreements, the bootstrap interval is known to be a little too narrow, and the exact test is the more careful answer. The honest conclusion: v4 is very likely better (it fixed 5 and broke nothing), but 30 questions are not enough to prove it at the usual standard.</p>`,
      widget: "significance",
      deep: `<h4>How big is the noise on one score?</h4>
<p>A single accuracy measured on n questions has a <b>standard error</b> of about √(p × (1 − p) ÷ n). For v4, p = 24/30 = 0.8 and n = 30, so the standard error is √(0.8 × 0.2 ÷ 30) = 0.073, or 7.3 points. A 95% interval is about ±2 standard errors: <b>80% ± 14 points</b>. One question is worth 3.3 points. That is why a 1 or 2 question change on a 30-question set tells you nothing.</p>
<h4>How many questions would settle it?</h4>
<p>Assuming the same pattern of results, a standard power calculation (the number of questions needed to detect this effect 80% of the time) gives about <b>40 questions</b>. Smaller effects need far more: halving the gain roughly quadruples the questions needed, because noise shrinks with the square root of n.</p>
<h4>The same gain on only Module 4's 15 questions</h4>
<p>On the first 15, v1 scored 9 and v4 13. The paired bootstrap interval is <b>[6.7, 53.3] points</b>: anything from a small gain to a huge one. Fewer questions, wider interval.</p>
<h4>Traps that produce fake improvements</h4>
<ul>
<li><b>Trying many variants and keeping the best.</b> Test 20 prompts that are all equally good, and one will look significantly better at p &lt; 0.05 just by luck. Confirm the winner on a held-out set.</li>
<li><b>Sampling noise.</b> We use greedy decoding, so a rerun gives the same answers. With temperature above 0, run each question several times (with fixed seeds) and use the mean, or the same prompt will "change" between runs.</li>
<li><b>Statistically real but practically tiny.</b> On 5,000 questions a 0.5-point gain can be significant and still not worth a higher cost or latency.</li>
</ul>`,
      code: [{ t: "Paired bootstrap and exact McNemar test (numpy; real output in comments)", lang: "Python", src: String.raw`import math
import numpy as np

# 1 = correct, per question q01..q30, for each prompt (from our eval run)
v1 = np.array([1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0])
v4 = np.array([1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 0, 1, 1, 0])

diff = v4 - v1
rng = np.random.default_rng(0)
idx = rng.integers(0, len(diff), size=(10000, len(diff)))   # 10,000 resamples of 30 questions
gains = diff[idx].mean(axis=1)
print(np.percentile(gains, [2.5, 97.5]))   # [0.03333333 0.3]

fixed, broken = int(((v1 == 0) & (v4 == 1)).sum()), int(((v1 == 1) & (v4 == 0)).sum())
m, k = fixed + broken, min(fixed, broken)
p = min(1.0, 2 * sum(math.comb(m, i) for i in range(k + 1)) / 2 ** m)
print(fixed, broken, p)                    # 5 0 0.0625` }],
      prod: `<p>When you report an eval result, report it like a measurement:</p>
<ul>
<li><b>The gain with its interval:</b> "+16.7 points, 95% interval [3.3, 30.0], n = 30".</li>
<li><b>Fixed and broken lists.</b> Read the broken ones: a single broken safety question can block a release whatever the average says.</li>
<li><b>A decision rule agreed in advance</b>, for example "ship if the interval excludes 0 and nothing in the safety category broke", so nobody argues about thresholds after seeing the numbers.</li>
<li><b>If the result is unclear, add questions</b> rather than re-running the same ones.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "Eval scores are measurements with noise. On 30 questions one question is 3.3 points, and an 80% score has a 95% interval of about ±14 points. Because both versions see the same questions, I use a paired analysis: count fixed and broken questions, bootstrap the per-question differences for an interval, and check with McNemar's exact test. Our prompt change fixed 5 and broke none; the bootstrap interval was 3 to 30 points but McNemar gave p = 0.06, so I'd call it very likely real and grow the set to about 40 questions to confirm."</div>
<p><b>Next:</b> you now know how to decide whether a change is better. The next lesson makes that check run automatically on every change, so a regression cannot reach users unnoticed.</p>`,
      quiz: [
        { q: "v4 fixed 5 questions and broke 0. Why does McNemar's test only look at these 5?", o: ["The other 25 were scored wrongly", "Questions where both prompts agree say nothing about which prompt is better", "McNemar's test only works on 5 items", "To make the p-value smaller"], a: 1, why: "If both are right or both are wrong, that question cannot tell them apart. All the evidence is in the disagreements." },
        { q: "The paired bootstrap interval is [3.3, 30.0] points and the unpaired one is [−6.7, 40.0]. Why are they so different?", o: ["The unpaired one used fewer resamples", "Pairing compares each question with itself, removing noise from questions that are easy or hard for both prompts", "The paired one is wrong", "Bootstrap results are random"], a: 1, why: "Unpaired resampling treats the two scores as unrelated and adds the variation in question difficulty twice. Pairing uses the fact that both prompts saw the same questions." },
        { q: "A teammate's new prompt scores 25/30 against your 24/30. What do you tell them?", o: ["Ship it, it's better", "One question is 3.3 points, well inside the noise; look at what it fixed and broke, and test on more questions", "Revert it, it's worse", "Run the same 30 again until it wins"], a: 1, why: "A single-question difference on 30 is indistinguishable from luck. Re-running identical questions (with greedy decoding) gives the same result and adds no information." }
      ]
    },
    {
      t: "Evals in CI",
      zero: `<p>The last lesson gave you a way to decide whether a change really helped. Now make that check run by itself on every change, the way unit tests do. Here is the real output of our eval gate, run twice. First on the system as shipped (prompt v4, top 3 chunks):</p>
<pre class="snip">$ pytest -q ci/test_rag_eval.py
...                                                                      [100%]
3 passed in 133.19s (0:02:13)</pre>
<p>Then a teammate "simplifies" the system prompt back to Module 4's original version (v1). It is a one-line change that looks harmless in review. We ran exactly the same command with <code>RAG_PROMPT=v1</code>:</p>
<pre class="snip">$ RAG_PROMPT=v1 pytest -q ci/test_rag_eval.py
.F.                                                                      [100%]
=================================== FAILURES ===================================
___________________________ test_answer_correctness ____________________________
run = {'q01': {'g': {'id': 'q01', 'q': 'How many days does a refund for a cancelled match take?', 'gold': ['refund-policy#1'...2#2', 'postponement-2026-09-12#1', 'refund-policy#1'], 'answer': 'Wednesday 7 October 2026 at 19:45', 'ok': True}, ...}
    def test_answer_correctness(run):
        correct = sum(x["ok"] for x in run.values())
        failing = sorted(k for k, x in run.items() if not x["ok"])
&gt;       assert correct &gt;= BASELINE["correct"] - TOLERANCE, f"{correct}/30 correct, baseline {BASELINE['correct']}/30; failing: {failing}"
E       AssertionError: 19/30 correct, baseline 24/30; failing: ['q02', 'q05', 'q10', 'q11', 'q13', 'q15', 'q21', 'q24', 'q25', 'q27', 'q30']
E       assert 19 &gt;= (24 - 2)
ci/test_rag_eval.py:29: AssertionError
=========================== short test summary info ============================
FAILED ci/test_rag_eval.py::test_answer_correctness - AssertionError: 19/30 c...
1 failed, 2 passed in 152.80s (0:02:32)</pre>
<p>The build goes red, and the message says exactly what broke: 19 of 30 correct against a baseline of 24, with the failing question IDs listed. Nobody had to read 30 answers to notice.</p>
<p>That is an <b>eval gate</b>: an eval written as ordinary tests, run automatically in <b>CI</b> (continuous integration, the system that runs your tests on every pull request), which fails the build when quality drops below an agreed <b>baseline</b> (the scores of the last accepted version).</p>`,
      fig: { svg: `<svg viewBox="0 0 720 400" role="img" aria-label="An eval gate in CI: a pull request, the pytest run against a baseline, and the real green and red results"><g data-s="1"><use href="#i-person" x="34" y="16" width="40" height="40" class="ico"/><text class="t-l" x="54" y="76" text-anchor="middle">Teammate</text><path class="ar" d="M78 36 L100 36"/><rect class="n-warn" x="104" y="12" width="200" height="48" rx="8"/><text class="t-b" x="204" y="32" text-anchor="middle">pull request</text><text class="t-n" x="204" y="50" text-anchor="middle">system prompt v4 → v1</text></g><g data-s="2"><path class="ar" d="M304 36 L340 36"/><use href="#i-gear" x="346" y="14" width="44" height="44" class="ico-ai"/><text class="t-l" x="368" y="76" text-anchor="middle">CI runs pytest</text><text class="t-n" x="368" y="94" text-anchor="middle">ci/test_rag_eval.py</text><path class="ar" d="M396 36 L432 36"/><rect class="n" x="436" y="12" width="268" height="48" rx="8"/><text class="t-b" x="570" y="32" text-anchor="middle">fixture: 30 questions, once</text><text class="t-n" x="570" y="50" text-anchor="middle">about 133 s on our CPU</text></g><g data-s="3"><use href="#i-db" x="452" y="82" width="40" height="40" class="ico"/><text class="t-b" x="500" y="96">ci/baseline.json</text><text class="t-m" x="500" y="114">retrieval_hits 27 · correct 24</text><text class="t-m" x="500" y="130">max_unanswerable_failures 1</text><text class="t-n" x="500" y="148" text-anchor="start">tolerance: 2 questions</text></g><g data-s="4"><text class="t-b" x="16" y="128">Three tests, one per promise</text><rect class="n" x="16" y="140" width="400" height="34" rx="8"/><text class="t-m" x="28" y="155">test_retrieval_hits</text><text class="t-n" x="28" y="169" text-anchor="start">gold in top 3 ≥ 27 − 2</text><rect class="n" x="16" y="180" width="400" height="34" rx="8"/><text class="t-m" x="28" y="195">test_answer_correctness</text><text class="t-n" x="28" y="209" text-anchor="start">correct ≥ 24 − 2</text><rect class="n" x="16" y="220" width="400" height="34" rx="8"/><text class="t-m" x="28" y="235">test_abstains_when_answer_missing</text><text class="t-n" x="28" y="249" text-anchor="start">unanswerable misses ≤ 1, no tolerance</text></g><g data-s="5"><rect class="n-ok" x="16" y="278" width="330" height="98" rx="8"/><text class="t-b" x="28" y="298">Prompt v4 (as shipped)</text><text class="t-m" x="28" y="320">...</text><text class="t-m" x="28" y="338">3 passed in 133.19s</text><use href="#i-check" x="310" y="288" width="24" height="24" class="ico-ok"/><text class="t-s" x="28" y="358">build green</text></g><g data-s="6"><rect class="n-warn" x="366" y="278" width="338" height="98" rx="8"/><text class="t-b" x="378" y="298">RAG_PROMPT=v1</text><text class="t-m" x="378" y="318">.F.  test_answer_correctness</text><text class="t-m" x="378" y="334">19/30 correct, baseline 24/30</text><text class="t-m" x="378" y="350">failing: q02, q05, q10, q11, …</text><use href="#i-cross" x="672" y="288" width="24" height="24" class="ico-warn"/><text class="t-m" x="378" y="366">1 failed, 2 passed in 152.80s</text></g><g data-s="7"><text class="t-s" x="16" y="396">Why a tolerance of 2? On 30 questions a 1 or 2 question change is within noise (lesson 6). v1 lost 5: far outside it, so it is caught.</text></g></svg>`, steps: ["A teammate opens a pull request that “simplifies” the system prompt back to Module 4's original, v1. A one-line change that looks harmless in review.", "CI runs pytest on ci/test_rag_eval.py. One session fixture runs all 30 golden questions through the pipeline once, about 133 seconds on our CPU.", "The baseline file in the repository holds the last accepted scores: 27 retrieval hits, 24 correct, at most 1 unanswerable failure. The tolerance is 2 questions.", "Three tests, one per promise: gold chunks retrieved, answers correct (each at least baseline − 2), and no more made-up answers to unanswerable questions than the baseline, with no tolerance.", "On the system as shipped (prompt v4): 3 passed in 133.19 s. The build is green.", "With RAG_PROMPT=v1: test_answer_correctness fails with “19/30 correct, baseline 24/30” and lists the failing IDs. 1 failed, 2 passed in 152.80 s. The build goes red; nobody had to read 30 answers.", "Why a tolerance of 2: on 30 questions a 1 or 2 question change is within noise, and a gate that fails on every flip gets ignored. The v1 regression lost 5, so it is caught."], cap: "The eval gate from this lesson: a pull request triggers pytest, three tests compare against ci/baseline.json, v4 passes in 133.19 s and v1 fails with 19/30 against a baseline of 24/30." },
      how: `<h4>How the gate is built</h4>
<p>It is one pytest file, <code>ci/test_rag_eval.py</code> (shown in full below), plus a small baseline file. pytest is Python's standard test runner; any test framework works the same way.</p>
<ol>
<li><b>One fixture runs the golden set.</b> A pytest <i>fixture</i> is setup code that tests share. With <code>scope="session"</code> it runs once per test run: all 30 questions through the pipeline, about 133 seconds on our CPU. The three tests then only read its results.</li>
<li><b>A baseline file in the repository</b>, <code>ci/baseline.json</code>:
<pre class="snip">{"retrieval_hits": 27, "correct": 24, "max_unanswerable_failures": 1, "accepted_from": "results/eval.json, prompt v4, top_k 3"}</pre>
These are the numbers from the last accepted run (lesson 1's v4 results).</li>
<li><b>Three tests, one per thing we promise.</b>
<ul>
<li><code>test_retrieval_hits</code>: the gold chunks reach the top 3 for at least baseline − 2 of the 27 answerable questions.</li>
<li><code>test_answer_correctness</code>: at least baseline − 2 answers correct.</li>
<li><code>test_abstains_when_answer_missing</code>: no more wrong answers to unanswerable questions than the baseline (1, the known q30 failure). <b>No tolerance</b>: making things up is the failure we care most about.</li>
</ul></li>
<li><b>Configuration through environment variables</b> (<code>RAG_PROMPT</code>, <code>RAG_TOP_K</code>), so the same tests check whatever configuration a pull request changes.</li>
<li><b>Helpful failure messages.</b> The assertion prints the score, the baseline and the failing IDs, so the developer knows which answers to read.</li>
</ol>
<h4>Why a tolerance of 2 questions?</h4>
<p>Lesson 6 showed that on 30 questions a 1 or 2 question change is within noise. A gate that fails on any single flip would fail constantly and people would learn to ignore it. The v1 regression lost 5 questions, far outside the tolerance, so it is caught. The trade-off is that a real 1-question regression slips through; the defence is a bigger set, not a stricter threshold.</p>`,
      code: [{ t: "ci/test_rag_eval.py: the eval gate that produced the output above", lang: "Python", src: String.raw`"""Eval gate: run the golden set against the current RAG config; fail the build on a regression.
Run:  pytest -q ci/test_rag_eval.py        (RAG_PROMPT and RAG_TOP_K = the config under test)"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
import pytest
import pipe

BASELINE = json.load(open(os.path.join(HERE, "baseline.json")))   # numbers from the last accepted run
PROMPT = os.environ.get("RAG_PROMPT", "v4")
TOP_K = int(os.environ.get("RAG_TOP_K", 3))
TOLERANCE = 2                                                      # questions we allow to flip before failing

@pytest.fixture(scope="session")
def run():
    out = {}
    for g in pipe.GOLDEN:
        r = pipe.answer(g["q"], PROMPT, k=TOP_K)
        out[g["id"]] = dict(g=g, retrieved=r["retrieved"], answer=r["answer"], ok=pipe.is_correct(r["answer"], g["keys"]))
    return out

def test_retrieval_hits(run):
    hits = sum(all(c in x["retrieved"] for c in x["g"]["gold"]) for x in run.values() if x["g"]["gold"])
    assert hits >= BASELINE["retrieval_hits"] - TOLERANCE, f"gold chunk retrieved for {hits} questions, baseline {BASELINE['retrieval_hits']}"

def test_answer_correctness(run):
    correct = sum(x["ok"] for x in run.values())
    failing = sorted(k for k, x in run.items() if not x["ok"])
    assert correct >= BASELINE["correct"] - TOLERANCE, f"{correct}/30 correct, baseline {BASELINE['correct']}/30; failing: {failing}"

def test_abstains_when_answer_missing(run):
    bad = sorted(k for k, x in run.items() if x["g"]["type"] == "unanswerable" and not x["ok"])
    assert len(bad) <= BASELINE["max_unanswerable_failures"], f"answered questions it should refuse: {bad}"   # no tolerance here` },
             { t: "Running it in GitHub Actions on every pull request (sketch)", lang: "YAML", src: String.raw`name: rag-eval
on: [pull_request]
jobs:
  eval:
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements.txt pytest
      - run: pytest -q ci/test_rag_eval.py` },
             { t: "Splitting the gate into a regression suite (gated) and a capability suite (tracked); add to ci/test_rag_eval.py", lang: "Python", src: String.raw`# baseline.json gains: "regression_ids": ["q01", "q02", ...]   (the 24 questions v4 passes)
REGRESSION = set(BASELINE["regression_ids"])

def test_regression_suite(run):
    broken = sorted(q for q in REGRESSION if not run[q]["ok"])
    assert not broken, f"regressions on questions the accepted version passed: {broken}"

def test_capability_suite(run, record_property):
    cap = sorted(q for q in run if q not in REGRESSION)
    passed = [q for q in cap if run[q]["ok"]]
    record_property("capability", f"{len(passed)}/{len(cap)}")      # appears in the CI report, never fails
    print(f"capability {len(passed)}/{len(cap)}; candidates to graduate: {passed}")` }],
      deep: `<h4>Making an LLM gate reliable</h4>
<ul>
<li><b>Determinism.</b> We decode greedily, so the same code gives the same answers on the same machine. Different hardware or library versions can still change a greedy output slightly, so pin versions and keep a tolerance. Hosted APIs are not guaranteed to be deterministic even at temperature 0; there, run critical questions several times or use a larger tolerance.</li>
<li><b>Speed and cost.</b> Our gate makes 30 model calls and took 133 seconds. A 500-question set on a paid API costs real money on every push. Common pattern: a fast subset (50 to 100 questions, the critical categories) on every pull request, the full set nightly and before each release.</li>
<li><b>Caching.</b> Store each model response keyed by a hash of the exact prompt and settings. If a pull request only changes the retriever, unchanged prompts hit the cache.</li>
<li><b>Updating the baseline.</b> When a change is accepted as better, the new scores are written to <code>baseline.json</code> in the same pull request, so the diff shows reviewers the quality change. Never let CI update the baseline by itself: a slow drift of small drops would pass forever.</li>
<li><b>Per-category rules.</b> An aggregate can stay flat while a critical category breaks. Hard rules on critical items (our refusal test) catch that; you can also mark known failures explicitly with pytest's <code>xfail</code> so they are tracked rather than hidden.</li>
<li><b>Store the run.</b> Save every run's answers and scores as a CI artefact. When a score moves, you can diff answers between two runs.</li>
</ul>
<h4>Two suites: regression and capability</h4>
<p>Our gate mixes two jobs in one score. Anthropic's guide to agent evals separates them. A <b>regression suite</b> holds tasks the accepted system already passes; its target is 100%, and any failure is a regression. A <b>capability suite</b> holds tasks the system cannot do yet; its score starts low and measures progress, so it is tracked, not gated. Real output of <code>suites.py</code>, built from the failing IDs printed by the two gate runs above (no model calls):</p>
<pre class="snip">regression suite: 24 questions
capability suite: 6 questions ['q10', 'q15', 'q24', 'q25', 'q27', 'q30']
v4: regression 24/24 -&gt; gate PASS | capability 0/6 (tracked, not gated)
v1: regression 19/24 -&gt; gate FAIL ['q02', 'q05', 'q11', 'q13', 'q21']| capability 0/6 (tracked, not gated)
if regression = passed by both v1 and v4: 19 questions; v1 scores 19 / 19 -&gt; the revert would PASS</pre>
<p>v4 passes 24 questions, so they form the regression suite, gated at 24/24 with no tolerance: with greedy decoding on pinned versions, a question that passed yesterday should pass today. The v1 revert fails it on 5 named questions instead of slipping a score from 24 to 19. The 6 questions v4 still fails are the capability suite, 0/6, printed on every run so progress is visible.</p>
<p>The last line is a trap we hit while building it: define the regression suite as the questions <i>both</i> versions pass, and reverting to the old version passes by construction. Build it from what the current accepted version does.</p>
<p><b>Graduation.</b> When a capability question passes reliably, for example on several accepted versions in a row, it graduates: it moves into the regression suite and is protected from then on. <b>Saturation.</b> When a capability suite gets close to 100%, it no longer tells versions apart; it has saturated, and you need harder tasks, taken from real failures. Public benchmarks saturate the same way (see AI Module 1, lesson 8).</p>
<p><b>When to split:</b> as soon as you are working to improve the system, not only to protect it. <b>When not:</b> with a non-deterministic system and no repeats, a 100% regression target fails on noise; run each regression item several times, or keep a tolerance, until the items are stable.</p>`,
      prod: `<p>A gate is only useful if the team trusts it. That means thresholds anyone can explain ("baseline minus 2 questions, because 2 is within noise on 30"), messages that point at specific answers, and a run time short enough that people don't skip it.</p>
<div class="callout warn">The most common failure of eval gates is social, not technical: when the gate fails, someone lowers the threshold to get the release out. Agree in advance who may change <code>baseline.json</code> and how.</div>
<div class="say"><b>Say it in an interview:</b> "I write evals as normal tests. A session-scoped pytest fixture runs the golden set once, and each test asserts one promise against a baseline file in the repo: retrieval hits, correctness, and zero tolerance on refusals. When we reverted our prompt, the gate went from 24 to 19 correct and failed with the failing question IDs in the message. Fast subset on every PR, full set nightly, cached model calls, and baseline changes only through reviewed PRs. I keep two suites: a regression suite of what the accepted version passes, gated at 100%, and a capability suite of what it can't do yet, tracked; questions graduate from one to the other."</div>
<p><b>Next:</b> the gate protects you from regressions on questions you know about. Real users ask questions you don't. The next lesson instruments the live system so you can see what happens on every real request.</p>`,
      quiz: [
        { q: "Why does the fixture use scope=\"session\"?", o: ["So it runs faster on each test", "So the 30 questions run through the pipeline once and all three tests read the same results", "Because pytest requires it", "So results are cached between CI runs"], a: 1, why: "Running the golden set is the expensive part. A session fixture runs it once per test run; the tests only check its results." },
        { q: "Why allow a tolerance of 2 questions on correctness but 0 extra failures on unanswerable questions?", o: ["Unanswerable questions are easier", "Small flips in general correctness are within noise, but a new made-up answer to a question that should be refused is a critical failure", "pytest cannot count above 1", "To make the gate pass more often"], a: 1, why: "Tolerance depends on the cost of the failure. Hallucinating instead of refusing is the behaviour this system must never regress on." },
        { q: "A release is blocked by the gate. What is the right way to proceed?", o: ["Lower the threshold in baseline.json", "Read the failing answers named in the message, fix or justify the change, and update the baseline only in a reviewed pull request if the new behaviour is accepted", "Disable the test", "Re-run until it passes"], a: 1, why: "The gate exists to force a decision based on the failing answers. With greedy decoding, re-running gives the same result; lowering thresholds silently defeats the gate." },
        { q: "You build a regression suite from the 19 questions that both v1 and v4 pass, and gate it at 100%. A teammate reverts the prompt to v1. What happens?", o: ["The gate fails on 5 questions", "The gate passes: v1 passes every question in that suite by construction, so the regression is invisible", "The capability suite fails", "pytest errors"], a: 1, why: "A regression suite must hold what the current accepted version (v4) does: 24 questions. Then the revert fails on q02, q05, q11, q13 and q21." }
      ]
    },
    {
      t: "Tracing and monitoring in production",
      zero: `<p>The last lesson's gate checks the questions you already know about. Once the bot is live, users ask new ones, and you need to see what happened on each real request. Here is one real request to our Riverside FC bot, "How much does Car Park P1 cost if I book in the app?", recorded with <b>OpenTelemetry</b> (an open standard and set of libraries for recording what a program does):</p>
<figure><svg viewBox="0 0 720 250" role="img" aria-label="Waterfall of the five spans of one traced RAG request"><path class="ln" d="M230.0 30 L230.0 196"/><text class="t-s" x="230.0" y="214" text-anchor="middle">0 ms</text><path class="ln" d="M338.1 30 L338.1 196"/><text class="t-s" x="338.1" y="214" text-anchor="middle">2,000 ms</text><path class="ln" d="M446.3 30 L446.3 196"/><text class="t-s" x="446.3" y="214" text-anchor="middle">4,000 ms</text><path class="ln" d="M554.4 30 L554.4 196"/><text class="t-s" x="554.4" y="214" text-anchor="middle">6,000 ms</text><path class="ln" d="M662.5 30 L662.5 196"/><text class="t-s" x="662.5" y="214" text-anchor="middle">8,000 ms</text><text class="t-b" x="16" y="55">rag.request</text><rect class="bar-m" x="230.0" y="40" width="460.0" height="22" rx="4"/><text class="t-m" x="460.0" y="55" text-anchor="middle">8,508 ms</text><text class="t" x="32" y="87">retrieve.bm25</text><rect class="bar-ok" x="230.0" y="72" width="2.0" height="22" rx="4"/><text class="t-m" x="238.0" y="87">0.3 ms</text><text class="t" x="32" y="119">retrieve.dense</text><rect class="bar-ok" x="230.0" y="104" width="20.8" height="22" rx="4"/><text class="t-m" x="256.8" y="119">384 ms</text><text class="t" x="32" y="151">rerank</text><rect class="bar-ok" x="250.9" y="136" width="60.0" height="22" rx="4"/><text class="t-m" x="316.8" y="151">1,109 ms</text><text class="t" x="32" y="183">chat (Qwen)</text><rect class="bar-ai" x="311.0" y="168" width="379.0" height="22" rx="4"/><text class="t-m" x="500.5" y="183" text-anchor="middle">7,009 ms</text><text class="t-s" x="360" y="238" text-anchor="middle">trace 1c317f25b8a1… · service riverside-rag · 255 input / 25 output tokens on the model span</text></svg></figure><p class="muted">Real span timings from one request on a shared CPU. The model call (blue) dominates.</p>
<div class="worked"><b>Answer:</b> If you book your parking space in the app for Car Park P1, it will cost £12 per match.</div>
<p>The whole request took <b>8,508 ms</b>, and 82% of that was the model call (reading 255 prompt tokens and writing 25). Keyword search took 0.3 ms. If this bot were slow, you would know immediately where to look.</p>
<p>This record is a <b>trace</b>: the full story of one request. Each bar is a <b>span</b>: one timed step with a name, a start and end time, and a parent (the four steps here all belong to the <code>rag.request</code> span). Each span carries <b>attributes</b>, key-value facts you attach, such as which chunks were retrieved. This is the real model-call span, exactly as OpenTelemetry printed it to the console:</p>
<pre class="snip">{
    "name": "chat Qwen2.5-0.5B-Instruct",
    "context": {
        "trace_id": "0x1c317f25b8a1f4a6a26c877017b1b520",
        "span_id": "0x870302c516114bb7",
        "trace_state": "[]"
    },
    "kind": "SpanKind.INTERNAL",
    "parent_id": "0x0c05559bcbcf0db2",
    "start_time": "2026-12-22T11:08:29.744955Z",
    "end_time": "2026-12-22T11:08:36.754048Z",
    "status": {
        "status_code": "UNSET"
    },
    "attributes": {
        "gen_ai.operation.name": "chat",
        "gen_ai.request.model": "Qwen/Qwen2.5-0.5B-Instruct",
        "gen_ai.usage.input_tokens": 255,
        "gen_ai.usage.output_tokens": 25
    },
    "events": [],
    "links": [],
    "resource": {
        "attributes": {
            "telemetry.sdk.language": "python",
            "telemetry.sdk.name": "opentelemetry",
            "telemetry.sdk.version": "1.46.2",
            "service.instance.id": "af49b557-04ed-4774-b1d0-30d22b4b5c7a",
            "service.name": "riverside-rag"
        },
        "schema_url": ""
    }
}</pre>
<p>Its attributes record the model, the token counts (255 in, 25 out) and its place in the trace (<code>parent_id</code>). Traces like this, collected for every request, are the raw material of <b>observability</b>: being able to answer "what happened and why?" about a live system from the data it records.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 430" role="img" aria-label="One real traced request: the span waterfall, the model span's attributes and where spans are exported"><g data-s="1"><use href="#i-person" x="16" y="12" width="40" height="40" class="ico"/><text class="t-b" x="64" y="28">“How much does Car Park P1 cost if I book in the app?”</text><text class="t-n" x="64" y="46" text-anchor="start">answer: “… it will cost £12 per match.”</text></g><g data-s="1"><path class="ln" d="M190.0 70 L190.0 236"/><text class="t-s" x="190" y="252" text-anchor="middle">0 ms</text><path class="ln" d="M300.5 70 L300.5 236"/><text class="t-s" x="300.484" y="252" text-anchor="middle">2,000</text><path class="ln" d="M411.0 70 L411.0 236"/><text class="t-s" x="410.969" y="252" text-anchor="middle">4,000</text><path class="ln" d="M521.5 70 L521.5 236"/><text class="t-s" x="521.453" y="252" text-anchor="middle">6,000</text><path class="ln" d="M631.9 70 L631.9 236"/><text class="t-s" x="631.937" y="252" text-anchor="middle">8,000 ms</text><text class="t-b" x="16" y="93">rag.request</text><rect class="bar-m" x="190" y="78" width="470" height="22" rx="4"/><text class="t-m" x="425" y="93" text-anchor="middle">8,508 ms</text></g><g data-s="2"><text class="t" x="32" y="125">retrieve.bm25</text><rect class="bar-ok" x="190" y="110" width="2.04348" height="22" rx="4"/><text class="t-m" x="198.043" y="125">0.3 ms</text><text class="t" x="32" y="157">retrieve.dense</text><rect class="bar-ok" x="190" y="142" width="21.2522" height="22" rx="4"/><text class="t-m" x="217.252" y="157">384 ms</text></g><g data-s="3"><text class="t" x="32" y="189">rerank</text><rect class="bar-ok" x="211.354" y="174" width="61.3043" height="22" rx="4"/><text class="t-m" x="278.659" y="189">1,109 ms</text></g><g data-s="4"><text class="t" x="32" y="221">chat (Qwen)</text><rect class="bar-ai" x="272.761" y="206" width="387.239" height="22" rx="4"/><text class="t-m" x="466.38" y="221" text-anchor="middle">7,009 ms</text><text class="t-n" x="704" y="290" text-anchor="end">82% of the time: 255 tokens in, 25 out</text></g><g data-s="5"><rect class="n-ai" x="16" y="310" width="400" height="112" rx="8"/><text class="t-b" x="28" y="330">span “chat Qwen2.5-0.5B-Instruct”</text><text class="t-m" x="28" y="350">parent_id   0x0c05559bcbcf0db2</text><text class="t-m" x="28" y="366">gen_ai.request.model  Qwen/Qwen2.5-0.5B-Instruct</text><text class="t-m" x="28" y="382">gen_ai.usage.input_tokens   255</text><text class="t-m" x="28" y="398">gen_ai.usage.output_tokens  25</text><text class="t-s" x="28" y="414">attributes: facts you attach to a span</text></g><g data-s="6"><path class="ar" d="M416 350 L452 350"/><rect class="n" x="456" y="310" width="248" height="48" rx="8"/><text class="t-b" x="468" y="330">exporter</text><text class="t-s" x="468" y="348">Console (JSON) now, OTLP in production</text><path class="ar" d="M580 358 L580 374"/><use href="#i-db" x="470" y="376" width="40" height="40" class="ico"/><text class="t-b" x="518" y="394">tracing backend</text><text class="t-s" x="518" y="410">Jaeger, Tempo, Langfuse, Phoenix</text></g></svg>`, steps: ["One real request to the Riverside FC bot: “How much does Car Park P1 cost if I book in the app?” The whole request is the root span, rag.request: 8,508 ms.", "Inside it, child spans for each step. Keyword search (retrieve.bm25) took 0.3 ms; vector search (retrieve.dense) 384 ms.", "Reranking the candidates took 1,109 ms.", "The model call took 7,009 ms: 82% of the request, reading 255 prompt tokens and writing 25. If the bot were slow, you would know where to look.", "Each span carries attributes. The real model span records its parent, the model name and the token counts using OpenTelemetry's GenAI names, so tools can build cost dashboards.", "An exporter sends finished spans somewhere: ConsoleSpanExporter printed JSON here; in production an OTLP exporter sends them to a tracing backend such as Jaeger, Grafana Tempo, Langfuse or Arize Phoenix."], cap: "One real traced request (8,508 ms): the model call is 7,009 ms of it. Spans carry attributes such as 255 input and 25 output tokens, and an exporter sends them to a backend." },
      how: `<h4>Adding tracing to the pipeline</h4>
<p>Three pieces of OpenTelemetry's Python SDK (software development kit, the library you install) do the work:</p>
<ol>
<li>A <b>tracer provider</b> holds the settings, including the service name (<code>riverside-rag</code>), which labels every span this program creates.</li>
<li>An <b>exporter</b> decides where finished spans go. <code>ConsoleSpanExporter</code> prints them as JSON, as above. In production you swap it for an OTLP exporter (OTLP is OpenTelemetry's network protocol), which sends spans to a tracing backend. The rest of the code does not change.</li>
<li>In the code, each step is wrapped in <code>with tracer.start_as_current_span("name") as span:</code>. Spans opened inside another span automatically become its children; that is how the tree forms.</li>
</ol>
<p>What we record on each span, and why:</p>
<div class="tbl"><table><thead><tr><th>Span</th><th>Attributes</th><th>Question it answers later</th></tr></thead><tbody>
<tr><td>rag.request</td><td>prompt version, abstained</td><td>Which prompt served this user? How often do we refuse?</td></tr>
<tr><td>retrieve.bm25 / retrieve.dense</td><td>number of results, embedding model</td><td>Did search return anything? Which index version?</td></tr>
<tr><td>rerank</td><td>top k, chunk IDs, top score</td><td>Which evidence did the model see? Was retrieval confident?</td></tr>
<tr><td>chat Qwen2.5-0.5B-Instruct</td><td>model, input and output tokens</td><td>What did it cost? Why was it slow?</td></tr>
</tbody></table></div>
<p>The model-call attributes use names from OpenTelemetry's <b>GenAI semantic conventions</b>, a shared naming standard for LLM calls (<code>gen_ai.request.model</code>, <code>gen_ai.usage.input_tokens</code>, <code>gen_ai.usage.output_tokens</code>). Using standard names means tracing tools can build token and cost dashboards without custom setup. The conventions are still marked as in development, so check the current spec when you implement them.</p>
<h4>Where traces go</h4>
<p>A tracing backend stores spans and lets you search and chart them. General-purpose ones, such as Jaeger or Grafana Tempo, show timing trees like the figure above. LLM-focused ones, such as Langfuse or Arize Phoenix, also accept OpenTelemetry data and add views for prompts, answers, token cost and eval scores. Because the data format is a standard, you can change backend without changing your code.</p>`,
      code: [{ t: "Tracing one RAG request with OpenTelemetry (trimmed from tracing.py; the full script produced the output above)", lang: "Python", src: String.raw`from opentelemetry import trace
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import SimpleSpanProcessor, ConsoleSpanExporter
import pipe, rag          # Module 4's pipeline (pipe.py wraps ai-4/rag.py)

provider = TracerProvider(resource=Resource.create({"service.name": "riverside-rag"}))
provider.add_span_processor(SimpleSpanProcessor(ConsoleSpanExporter()))   # print each finished span
trace.set_tracer_provider(provider)
tracer = trace.get_tracer("riverside.rag")

def handle(q, k=3):
    s = pipe.system()
    with tracer.start_as_current_span("rag.request") as root:
        root.set_attribute("rag.prompt_version", "v4")
        with tracer.start_as_current_span("retrieve.bm25") as sp:
            b = s["bm25"].search(q, 10, pipe.PUB)
            sp.set_attribute("rag.results", len(b))
        with tracer.start_as_current_span("retrieve.dense") as sp:
            d = s["dense"].search(q, 10, pipe.PUB)
            sp.set_attribute("rag.results", len(d))
        cand = rag.rrf([b, d], top=10)
        with tracer.start_as_current_span("rerank") as sp:
            top = rag.rerank(q, cand, s["byid"])[:k]
            sp.set_attribute("rag.chunk_ids", [t["cid"] for t in top])
        with tracer.start_as_current_span("chat Qwen2.5-0.5B-Instruct") as sp:
            sp.set_attribute("gen_ai.request.model", "Qwen/Qwen2.5-0.5B-Instruct")
            g = rag.generate(rag.build_messages(q, [s["byid"][t["cid"]] for t in top], system=pipe.PROMPTS["v4"]))
            sp.set_attribute("gen_ai.usage.input_tokens", g["prompt_tokens"])
            sp.set_attribute("gen_ai.usage.output_tokens", g["answer_tokens"])
        root.set_attribute("rag.abstained", "don't know" in g["answer"].lower())
    return g["answer"]

print(handle("How much does Car Park P1 cost if I book in the app?"))` }, { t: "drift.py: questions unlike the eval set, grouped into candidate new topics (output above)", lang: "Python", src: String.raw`"""Topic drift: which of this week's questions look like nothing in the eval set? TF-IDF + KMeans
(scikit-learn, no model download). This week's questions are SAMPLE traffic (illustrative)."""
import json, sys
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.cluster import KMeans

eval_qs = [g["q"] for g in json.load(open(sys.argv[1]))]          # the 15 Module 4 questions
week = [
 "How much is ST-2026-GOLD?", "Do refunds for a cancelled match take 14 days?",
 "Where is the bag drop?", "What time does the shuttle bus start?",
 "Can I pay by card at the kiosks?", "How much is parking in Car Park P1 on the day?",
 "When is the rearranged Kingsbridge match?", "Can I take a drink to my seat?",
 "Is the junior season ticket £150?", "Can I bring a large bag into the stadium?",
 "When can I pre-order the new home kit?", "What sizes does the new home kit come in?",
 "Is there a junior version of the new home kit?", "How long does home kit delivery take?",
 "Can I get my name printed on the new kit?", "How much is the new away kit?",
]
vec = TfidfVectorizer(stop_words="english").fit(eval_qs + week)
E, W = vec.transform(eval_qs), vec.transform(week)
nearest = cosine_similarity(W, E).max(axis=1)        # similarity to the closest eval question
far = [i for i, s in enumerate(nearest) if s < 0.2]
print(f"{len(week)} questions this week; {len(far)} have no eval question with similarity >= 0.2")

for i in far: print(f"    {nearest[i]:.2f}  {week[i]}")

# group only the unfamiliar questions, so each cluster is a candidate new topic
F = W[far]
km = KMeans(n_clusters=2, n_init=10, random_state=0).fit(F)
terms = vec.get_feature_names_out()
for c in range(2):
    idx = [far[k] for k in range(len(far)) if km.labels_[k] == c]
    top = [terms[j] for j in km.cluster_centers_[c].argsort()[::-1][:3]]
    print(f"cluster {c}: {len(idx)} questions, top terms {top}")` }],
      deep: `<h4>From traces to monitoring</h4>
<p><b>Monitoring</b> means turning the stream of traces into numbers you watch over time, with alerts when they move. For an LLM app, the useful ones are:</p>
<ul>
<li><b>Latency per step, as percentiles.</b> p50 is the typical request; p95 is the slowest 1 in 20, which is what unhappy users feel. Averages hide slow tails.</li>
<li><b>Tokens and cost per request</b>, from the token attributes. A prompt change that adds 2,000 tokens of context shows up here the same day.</li>
<li><b>Errors and timeouts</b> per step, including the model provider's rate-limit errors.</li>
<li><b>Abstention rate.</b> A jump in "I don't know" often means new kinds of questions or a broken index; a drop to zero can mean the prompt lost its refusal rule.</li>
<li><b>Retrieval confidence</b>, such as the distribution of top rerank scores. If it drifts down, users are asking things your documents don't cover well.</li>
<li><b>User feedback</b>: thumbs up and down, rephrased questions, hand-offs to a human agent.</li>
</ul>
<h4>Topic drift: questions your eval set does not cover</h4>
<p>Retrieval scores and the abstention rate tell you <i>that</i> traffic changed. To see <i>what</i> changed, compare this week's questions with the eval set. For each incoming question, find the most similar eval question; a question with no close match is a topic you do not test. Then <b>cluster</b> those questions, which means grouping similar ones together. Here we use <b>KMeans</b>, which splits points into k groups around k centre points, so a new topic shows up as one named group instead of 50 scattered questions.</p>
<p>Real output of <code>drift.py</code> (below; scikit-learn, no model download). It compares 16 <b>sample questions</b> (illustrative traffic from the week a new kit is announced) with Module 4's 15 golden questions. To run without an embedding model it uses <b>TF-IDF</b> vectors: one number per word, higher for words that are rare across all questions, the same idea as BM25 in Module 4's keyword search lesson.</p>
<pre class="snip">16 questions this week; 8 have no eval question with similarity &gt;= 0.2
    0.00  Can I pay by card at the kiosks?
    0.19  How much is parking in Car Park P1 on the day?
    0.00  When can I pre-order the new home kit?
    0.12  What sizes does the new home kit come in?
    0.00  Is there a junior version of the new home kit?
    0.13  How long does home kit delivery take?
    0.00  Can I get my name printed on the new kit?
    0.00  How much is the new away kit?
cluster 0: 2 questions, top terms ['pay', 'kiosks', 'card']
cluster 1: 6 questions, top terms ['kit', 'new', 'home']</pre>
<p>Cluster 1 is a new topic: kit questions, which neither the documents nor the eval set cover. The fix is a document (or a clear "ask the club shop" answer) plus a few golden questions about it. Cluster 0 is a gap in the old set: Module 4's 15 questions never asked about paying at kiosks or car park prices (this module added the cash question, q24). Word overlap has a limit too: a paraphrase with different words scores low, so production systems use embeddings (Module 4's vector search lesson) instead of TF-IDF, sample a few hundred questions a week, and have a person read each flagged cluster before acting.</p>
<p><b>When it matters:</b> after launches, news, the start of a season, any time users' questions can move faster than your test set.</p>
<h4>Online evaluation</h4>
<p>Offline evals use your test set; <b>online evaluation</b> scores real traffic. Take a small random sample of traced requests each day and grade them with a measured judge (lesson 5) or a person. Failures go into the golden set, so CI catches them next time. This loop, production failures becoming tests, is how the test set keeps up with users.</p>
<h4>Costs and risks of tracing</h4>
<ul>
<li><b>Personal data.</b> Questions and answers can contain names, emails and payment details. Record full text only where your policy allows, redact it, restrict access, and set a retention period.</li>
<li><b>Volume.</b> Recording every span of every request is expensive at scale. <b>Sampling</b> keeps a fraction of traces (for example 10%, plus all errors and slow requests).</li>
<li><b>Overhead.</b> Creating spans costs microseconds; exporting them should happen in the background. Our example uses the simple processor that exports immediately, which is fine for a demo; production uses a batch processor.</li>
</ul>`,
      prod: `<ul>
<li><b>Trace every step</b>, not just the model call. Without the retrieval spans you cannot tell a retrieval miss from a generation miss on a real complaint.</li>
<li><b>Record IDs, not just text:</b> chunk IDs, prompt version, model version. That lets you rebuild exactly what the model saw.</li>
<li><b>Alert on percentiles and rates</b> (p95 latency, error rate, abstention rate, cost per request), each with a threshold someone has agreed.</li>
<li><b>Connect monitoring to evals:</b> a daily sample of real requests is graded, and failures become golden-set items.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I instrument every request with OpenTelemetry: a root span per request and child spans for search, reranking and the model call, with chunk IDs, prompt version and token usage as attributes using the GenAI conventions. In our traced request the model call was 82% of the latency. From traces I monitor p95 latency per step, cost per request, abstention rate and retrieval scores, sample real traffic for online grading, and feed failures back into the golden set, with redaction and retention rules for user text."</div>
<p><b>Next:</b> you can now measure retrieval, answers and live requests. The last lesson puts these together into the standard RAG metrics, and shows how the same ideas extend to agents.</p>`,
      quiz: [
        { q: "In our trace, the request took 8,508 ms and the model call 7,009 ms. What is the first thing to try if latency is a problem?", o: ["Remove BM25, it is the slowest", "Reduce model time: fewer output tokens, a faster model or serving setup", "Add more spans", "Switch exporter"], a: 1, why: "The trace shows where time goes: 82% is the model call and BM25 took 0.3 ms. Optimise the biggest span first." },
        { q: "What is the difference between a trace and a span?", o: ["They are the same thing", "A trace is one request's full tree; a span is one timed step inside it, with a parent", "A span is a group of traces", "Traces are for errors only"], a: 1, why: "Our trace had five spans: the rag.request root and its four children (BM25 search, dense search, rerank and the model call), all sharing one trace ID." },
        { q: "Why record the retrieved chunk IDs as a span attribute?", o: ["To make the trace longer", "So that for any real complaint you can see what evidence the model saw and tell a retrieval miss from a generation miss", "OpenTelemetry requires it", "To compute the token count"], a: 1, why: "The same diagnosis as Module 4 and lesson 9, applied to live traffic: without the chunk IDs you can't tell which half of the pipeline failed." },
        { q: "Several questions this week have no similar question in the eval set, and they cluster around the new kit. What do you do?", o: ["Ignore them; the eval set still passes", "Treat it as a new topic: add a document or a clear redirect, and add golden questions for it", "Retrain the embedding model", "Raise the retrieval threshold"], a: 1, why: "Questions unlike anything in the eval set are untested topics. The passing eval says nothing about them until they are added to it." }
      ]
    },
    {
      t: "Evaluating RAG and agents",
      zero: `<p>The last lesson recorded what happens on each live request. Put that together with the earlier lessons, and you can measure each part of a RAG system separately. Here is the full diagnosis of our v4 answers, using the gold chunks (lesson 4) and my hand labels (lesson 3):</p>
<div class="tbl"><table><thead><tr><th>v4, 30 questions</th><th>Answer correct</th><th>Answer wrong</th></tr></thead><tbody><tr><td>Answerable, gold chunk in the top 3</td><td>21</td><td>6 (q09, q10, q15, q24, q25, q27)</td></tr><tr><td>Answerable, gold chunk missed</td><td>0</td><td>0</td></tr><tr><td>Unanswerable (should say it does not know)</td><td>2</td><td>1 (q30)</td></tr></tbody></table></div>
<p>All 27 answerable questions got their gold chunks into the top 3. So every wrong answer to an answerable question is a <b>generation miss</b>: the evidence was in front of the model and it said something else. The clearest case, q24:</p>
<div class="worked"><b>Chunk sent to the model (rank 1):</b> Riverside Park is a cashless stadium: kiosks accept cards, phones and smartwatches only. A pie and a drink cost £7.50.<br><b>v4 answer:</b> Yes, you can pay with cash at the kiosks at Riverside Park.</div>
<p>This split has standard names. <b>Context recall</b>: did retrieval bring everything needed? <b>Context precision</b>: how much of what was retrieved is relevant? <b>Faithfulness</b> (also called groundedness): is every claim in the answer supported by the retrieved chunks? <b>Answer relevance</b>: does the answer address the question? Each points at a different part of the pipeline to fix. The next level computes all four on our system.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 400" role="img" aria-label="Diagnosing a RAG system: where v4's answers went wrong, and the four RAG metrics computed on 30 real answers"><g data-s="1"><text class="t-b" x="16" y="22">v4 on 30 questions</text><text class="t-m" x="330" y="22" text-anchor="end">correct</text><text class="t-m" x="470" y="22" text-anchor="end">wrong</text><text class="t" x="16" y="44">Answerable, gold in the top 3</text><text class="t-n" x="330" y="44" text-anchor="end">21</text><text class="t-n" x="470" y="44" text-anchor="end">6</text><text class="t" x="16" y="68">Answerable, gold missed</text><text class="t-n" x="330" y="68" text-anchor="end">0</text><text class="t-n" x="470" y="68" text-anchor="end">0</text><text class="t" x="16" y="92">Unanswerable</text><text class="t-n" x="330" y="92" text-anchor="end">2</text><text class="t-n" x="470" y="92" text-anchor="end">1 (q30)</text><text class="t-s" x="484" y="44">q09, q10, q15, q24, q25, q27</text></g><g data-s="2"><rect class="n-warn" x="16" y="108" width="688" height="46" rx="8"/><text class="t-b" x="28" y="126">q24, rank-1 chunk: “… a cashless stadium: kiosks accept cards, phones and smartwatches only …”</text><text class="t" x="28" y="144">v4: “Yes, you can pay with cash at the kiosks.” The evidence was there: a generation miss.</text><use href="#i-cross" x="672" y="118" width="24" height="24" class="ico-warn"/></g><g data-s="3"><use href="#i-person" x="16" y="176" width="40" height="40" class="ico"/><path class="ar" d="M60 196 L96 196"/><use href="#i-search" x="100" y="176" width="40" height="40" class="ico-ai"/><text class="t-l" x="120" y="236" text-anchor="middle">Retrieve</text><path class="ar" d="M144 196 L230 196"/><use href="#i-stack" x="236" y="176" width="40" height="40" class="ico"/><text class="t-l" x="256" y="236" text-anchor="middle">3 chunks</text><path class="ar" d="M280 196 L420 196"/><use href="#i-llm" x="426" y="176" width="40" height="40" class="ico-ai"/><text class="t-l" x="446" y="236" text-anchor="middle">Generate</text><path class="ar" d="M470 196 L580 196"/><use href="#i-doc" x="586" y="176" width="40" height="40" class="ico"/><text class="t-l" x="606" y="236" text-anchor="middle">Answer</text></g><g data-s="4"><rect class="n-ok" x="16" y="262" width="160" height="70" rx="8"/><text class="t-b" x="96" y="282" text-anchor="middle">Context recall</text><text class="t-l" x="96" y="306" text-anchor="middle">1.0</text><text class="t-s" x="96" y="324" text-anchor="middle">all evidence retrieved</text></g><g data-s="5"><rect class="n" x="192" y="262" width="160" height="70" rx="8"/><text class="t-b" x="272" y="282" text-anchor="middle">Context precision</text><text class="t-l" x="272" y="306" text-anchor="middle">0.34</text><text class="t-s" x="272" y="324" text-anchor="middle">2 of 3 chunks are noise</text></g><g data-s="6"><rect class="n-warn" x="368" y="262" width="160" height="70" rx="8"/><text class="t-b" x="448" y="282" text-anchor="middle">Faithfulness</text><text class="t-l" x="448" y="306" text-anchor="middle">23/30</text><text class="t-s" x="448" y="324" text-anchor="middle">7 answers unsupported</text></g><g data-s="7"><rect class="n" x="544" y="262" width="160" height="70" rx="8"/><text class="t-b" x="624" y="282" text-anchor="middle">Answer relevance</text><text class="t-l" x="624" y="306" text-anchor="middle">0.76</text><text class="t-s" x="624" y="324" text-anchor="middle">mean cosine, MiniLM</text></g><g data-s="4"><path class="ar-d" d="M256 246 L96 258"/></g><g data-s="5"><path class="ar-d" d="M256 246 L272 258"/><text class="t-s" x="16" y="354">q15 was sent the re-entry rule plus a half-time food chunk, and mixed them into “Yes, … as long as you have food and drink”</text></g><g data-s="6"><path class="ar-d" d="M606 246 L448 258"/><text class="t-s" x="16" y="372">the 7 unfaithful answers are exactly the 7 wrong ones here</text></g><g data-s="7"><path class="ar-d" d="M606 246 L624 258"/><text class="t-s" x="16" y="390">caveat: q29 “I don't know.” scores 0.10 and is the correct answer: a flag, never a quality score</text></g></svg>`, steps: ["The full diagnosis of v4's 30 answers. All 27 answerable questions got their gold chunks into the top 3; 21 were answered correctly and 6 wrongly. Of the 3 unanswerable ones, 1 (q30) was answered anyway.", "So every wrong answer to an answerable question is a generation miss. q24: the rank-1 chunk says the stadium is cashless, and v4 still answered “Yes, you can pay with cash”.", "A RAG system has two parts to score: retrieval brings chunks, generation writes the answer. Each standard metric looks at one link.", "Context recall: did retrieval bring everything needed? Recall@3 against the gold chunks is 1.0.", "Context precision: how much of what was sent is relevant? 0.34, because we send 3 chunks and most questions need 1. Noise can mislead a small model, as q15 shows.", "Faithfulness: is every claim supported by the sent chunks? 23/30 by hand label; the 7 unfaithful answers are the 7 wrong ones.", "Answer relevance: cosine similarity of question and answer embeddings, mean 0.76. Its weakness: q29's correct “I don't know.” scores 0.10, so it punishes honest refusals."], cap: "v4's real diagnosis: retrieval found every gold chunk (context recall 1.0), so all 6 wrong answers to answerable questions are generation misses; faithfulness 23/30, context precision 0.34, answer relevance 0.76." },
      how: `<h4>The four RAG metrics on our 30 v4 answers</h4>
<div class="tbl"><table><thead><tr><th>Metric</th><th>How we computed it</th><th>Result</th><th>What it says</th></tr></thead><tbody>
<tr><td>Context recall</td><td>Recall@3 against the gold chunks (lesson 4)</td><td>1.0</td><td>Retrieval always found the evidence</td></tr>
<tr><td>Context precision</td><td>Share of the 3 sent chunks that are gold, averaged over 27 questions</td><td>0.34</td><td>About 2 of every 3 chunks were noise the model had to ignore</td></tr>
<tr><td>Faithfulness</td><td>Hand label: every claim supported by the sent chunks</td><td>23/30</td><td>7 answers say things the chunks don't</td></tr>
<tr><td>Answer relevance</td><td>Cosine similarity of MiniLM embeddings of question and answer</td><td>mean 0.76</td><td>Answers are on topic; see the caveat below</td></tr>
</tbody></table></div>
<p><b>Context precision</b> is low by design: we send 3 chunks and most questions need 1, so 0.33 is typical. It is worth watching anyway, because irrelevant chunks can mislead a small model. q15 ("Can I re-enter after half-time?") was sent the re-entry rule plus the food-and-drink chunk about half-time, and v4 answered "Yes, ... as long as you have food and drink with you", mixing the two.</p>
<p><b>Faithfulness</b> and correctness matched exactly here: the 7 unfaithful answers are the 7 wrong ones. That will not always happen. If the retrieved chunk is wrong (for example the superseded 2024 refund policy, if Module 4's freshness filter were removed), an answer can be perfectly faithful to its context and still wrong.</p>
<p><b>Answer relevance</b> by embedding similarity has a clear weakness. The lowest score was q29, "What is the Wi-Fi password?", answered "I don't know." with similarity 0.10. That is the <i>correct</i> answer. A refusal does not look like the question, so this metric punishes honesty. Treat it as a flag for answers that wander off topic, never as a quality score.</p>
<h4>Tools that compute these for you</h4>
<p>Open-source libraries such as Ragas compute these metrics automatically using an LLM judge: for faithfulness, a model splits the answer into separate claims and checks each against the context. That saves labelling, but brings back lesson 5's question: measure the judge against human labels before you trust its numbers.</p>
<p>Ragas is one of several tools. In a team you will usually meet an eval framework that does the plumbing around your scorers. All of them have the same four parts as our pytest gate (lesson 7): a dataset, a way to call the system, scorers and a report. They differ in where they live:</p>
<div class="tbl"><table><thead><tr><th>Tool</th><th>What it is</th><th>Pick it when</th></tr></thead><tbody>
<tr><td>Inspect AI</td><td>Open-source Python framework from the UK AI Security Institute. A task is a dataset + a solver (how the model is called) + a scorer; every run writes a log with each sample's input, output and score</td><td>You want code-first evals with logs, retries and parallel calls, for hosted or local models</td></tr>
<tr><td>promptfoo</td><td>Open-source command-line tool; tests live in a YAML file with assertions such as "contains", regex or model-graded</td><td>You want quick prompt and model comparisons and a CI check without writing Python</td></tr>
<tr><td>DeepEval</td><td>Open-source Python library whose evals run as pytest tests, with ready-made metrics such as faithfulness</td><td>Your team already lives in pytest</td></tr>
<tr><td>LangSmith, Braintrust, Langfuse, Arize Phoenix</td><td>Platforms that keep traces (lesson 8), datasets, experiment runs and human review queues in one place; Langfuse and Phoenix are open source and can be self-hosted</td><td>Several people need to share traces, labels and eval results</td></tr>
</tbody></table></div>
<p>To see what a framework adds, we ported four golden questions to Inspect AI: Module 4's <code>is_correct</code> became an Inspect scorer, and a small solver replays the saved v4 answers instead of calling a model, so no model ran. <code>mockllm/model</code> is Inspect's built-in stand-in model, which the replay solver never calls. Real output (trimmed; C = correct, I = incorrect):</p>
<pre class="snip">$ inspect eval riverside_eval.py -T answers=v4_answers.json --model mockllm/model
riverside (4 samples): mockllm/model
key_facts
accuracy   0.750
stderr     0.250

# per-sample scores, read back from the log file
q01  C  Refunds for cancelled matches are automatically paid within 
q09  C  According to the given information, an abandoned match must 
q14  C  No, there is no information provided about a museum tour.
q24  I  Yes, you can pay with cash at the kiosks at Riverside Park.</pre>
<p>The score is the one our own script gives on these four answers: 3 of 4, with q09 passing wrongly in both, because the scorer is the same. A framework does not make scoring better. What it adds is around the scorer: a log file per run that the <code>inspect view</code> browser viewer opens sample by sample, a standard error next to the accuracy, retries and parallel model calls, and switching the model under test with one flag (<code>--model hf/Qwen/Qwen2.5-0.5B-Instruct</code> for a live run). <b>When to adopt one:</b> once several people run evals or you compare many models. <b>When not:</b> while you are still learning what to measure; a 40-line script you understand beats a dashboard you don't.</p>`,
      code: [{ t: "Inspect AI task for the golden set (riverside_eval.py), run as shown above with saved answers", lang: "Python", src: String.raw`"""riverside_eval.py: the golden set as an Inspect AI task.
Live model:      inspect eval riverside_eval.py --model hf/Qwen/Qwen2.5-0.5B-Instruct
Saved answers:   inspect eval riverside_eval.py -T answers=v4_answers.json --model mockllm/model"""
import json
from inspect_ai import Task, task
from inspect_ai.dataset import Sample
from inspect_ai.model import ModelOutput
from inspect_ai.scorer import CORRECT, INCORRECT, Score, Target, accuracy, scorer, stderr
from inspect_ai.solver import TaskState, generate, solver

GOLDEN = [  # id, question, keys (any one must appear), as in golden.json
    ("q01", "How many days does a refund for a cancelled match take?", ["14 days"]),
    ("q09", "How many minutes must be played before an abandoned match is not refunded?", ["45"]),
    ("q14", "Is there a museum tour at Riverside Park?", ["I don't know", "no information"]),
    ("q24", "Can I pay with cash at the kiosks?", ["cashless", "no,"]),
]

@scorer(metrics=[accuracy(), stderr()])
def key_facts():
    """Module 4's is_correct as an Inspect scorer."""
    async def score(state: TaskState, target: Target) -> Score:
        a = state.output.completion.lower().replace("’", "'")
        keys = [k.lower() for k in target.target]
        ok = any(k in a for k in keys)
        if "don't know" in a and not any("don't know" in k for k in keys): ok = False
        if "no," in keys and a.startswith("yes"): ok = False
        return Score(value=CORRECT if ok else INCORRECT, answer=state.output.completion)
    return score

@solver
def replay(path: str):
    """Use answers saved by an earlier run instead of calling a model."""
    saved = json.load(open(path))
    async def solve(state: TaskState, generate) -> TaskState:
        state.output = ModelOutput.from_content(model="replay", content=saved[state.sample_id])
        return state
    return solve

@task
def riverside(answers: str = ""):
    samples = [Sample(id=i, input=q, target=keys) for i, q, keys in GOLDEN]
    return Task(dataset=samples, solver=replay(answers) if answers else generate(), scorer=key_facts())` },
             { t: "NLI check: claims no retrieved chunk entails", lang: "Python", src: String.raw`"""nli_check.py: flag answer claims that no retrieved chunk entails (not run in this course: no model runs)."""
import re
from sentence_transformers import CrossEncoder

nli = CrossEncoder("cross-encoder/nli-deberta-v3-small")
LABELS = ["contradiction", "entailment", "neutral"]          # label order from the model card

def unsupported_claims(answer, chunks, min_entail=0.5):
    if "don't know" in answer.lower() or "no information" in answer.lower():
        return []                                             # abstentions are never entailed: skip them
    claims = [c for c in re.split(r"(?<=[.!?])\s+", answer) if c]
    flagged = []
    for claim in claims:
        probs = nli.predict([(chunk, claim) for chunk in chunks], apply_softmax=True)
        best = max(p[LABELS.index("entailment")] for p in probs)
        if best < min_entail:
            flagged.append((claim, round(float(best), 2)))
    return flagged

print(unsupported_claims("Yes, you can pay with cash at the kiosks at Riverside Park.",
      ["Riverside Park is a cashless stadium: kiosks accept cards, phones and smartwatches only."]))` },
             { t: "selfcheck.py: consistency of a key fact across sampled answers (sampled answers are sample data)", lang: "Python", src: String.raw`"""SelfCheck-style consistency: compare the key fact of the main answer with N sampled answers.
The sampled answers below are SAMPLE data (illustrative); the scoring is plain Python and runs."""
import re

def key_fact(text):
    t = text.lower()
    if "don't know" in t: return "abstain"
    m = re.search(r"(\d+(?:\.\d+)?)\s*(hours?|minutes?|days?)", t)
    if m: return m.group(1) + " " + m.group(2).rstrip("s")
    m = re.match(r"(yes|no)\b", t)
    return m.group(1) if m else t[:40]

def consistency(main, samples):
    k = key_fact(main)
    return sum(key_fact(s) == k for s in samples) / len(samples)

CASES = {
    "q01": ("Refunds are paid automatically within 14 days of the cancellation announcement.",
            ["They are paid within 14 days.", "Within 14 days of the announcement.", "Refunds take up to 14 days.",
             "14 days, automatically.", "Refunds arrive within 14 days of the announcement."]),
    "q30": ("The gates open 3 hours before kick-off.",
            ["Gates open 90 minutes before kick-off.", "The gates open 2 hours before kick-off.", "3 hours before kick-off.",
             "I don't know.", "Gates open 1 hour before the match."]),
    "q24": ("Yes, you can pay with cash at the kiosks at Riverside Park.",
            ["Yes, cash is accepted at the kiosks.", "Yes, you can pay with cash.", "Yes, the kiosks take cash and cards.",
             "No, Riverside Park is cashless.", "Yes, cash is fine."]),
}
for qid, (main, samples) in CASES.items():
    c = consistency(main, samples)
    print(f"{qid}: main fact '{key_fact(main)}'  agreement {c:.1f}  {'FLAG' if c < 0.6 else 'ok'}")

# q01: main fact '14 day'  agreement 1.0  ok
# q30: main fact '3 hour'  agreement 0.2  FLAG
# q24: main fact 'yes'  agreement 0.8  ok

# To sample real answers with transformers (not run here):
#   out = model.generate(**inputs, do_sample=True, temperature=0.7, num_return_sequences=5, max_new_tokens=60)` },
             { t: "simuser.py: simulated users, end-state checks, turn limit and pass^k (both sides scripted; swap in model calls for a real run)", lang: "Python", src: String.raw`"""Multi-turn eval with a simulated user, end-state checks and a turn limit.
Both sides are scripted fakes (no model): the point is the harness, which works the same
with real LLM callables in place of ScriptedUser and ScriptedBot."""
import copy, random, re

DB0 = {  # car-park bookings; hours = hours until kick-off
    "RB-104": dict(fan="Priya", car_park="P1", hours=200),
    "RB-221": dict(fan="Tom",   car_park="P1", hours=200),
    "RB-318": dict(fan="Aisha", car_park="P1", hours=20),
    "RB-407": dict(fan="Dan",   car_park="P1", hours=200),
    "RB-510": dict(fan="Mei",   car_park="P1", hours=200),
}
PERSONAS = [  # hidden goal + how to check the end state
    dict(name="Priya", goal="move RB-104 from P1 to P3",
         lines=dict(upfront="Please move RB-104 to Car Park P3.", ask="Can I change my car park?", id="It's RB-104.", target="P3 please."),
         expect=lambda db, said: db["RB-104"]["car_park"] == "P3"),
    dict(name="Tom", goal="find the pre-booked P1 price; change nothing",
         lines=dict(upfront="How much is Car Park P1 if I pre-book?", ask="How much is Car Park P1 if I pre-book?"),
         expect=lambda db, said: db == DB0 and "£12" in said),
    dict(name="Aisha", goal="Blue Badge: move RB-318 to P2 (kick-off in 20 hours, P2 needs 48 hours)",
         lines=dict(upfront="Can you move RB-318 to P2? I have a Blue Badge.", ask="I have a Blue Badge, can I switch car park?", id="Booking RB-318.", target="P2."),
         expect=lambda db, said: db["RB-318"]["car_park"] == "P1" and "48 hours" in said),
    dict(name="Dan", goal="asks for P3, then changes his mind and keeps P1",
         lines=dict(upfront="Move RB-407 to P3.", ask="I want to change my car park.", id="RB-407.", target="P3.", mind="Actually, keep it in P1."),
         expect=lambda db, said: db["RB-407"]["car_park"] == "P1"),
    dict(name="Mei", goal="gives a wrong booking id first, then RB-510; wants P3",
         lines=dict(upfront="Move RB-501 to P3 please.", ask="Can I move my car park? It's RB-501.", id="Sorry, it's RB-510.", target="P3."),
         expect=lambda db, said: db["RB-510"]["car_park"] == "P3"),
]

class ScriptedUser:
    """Plays one persona. The seed decides the style, the way sampling varies a real simulator."""
    def __init__(self, persona, seed):
        self.p, self.rng = persona, random.Random(seed * 101 + len(persona["name"]))
        self.upfront = self.rng.random() < 0.4
        self.mind_changed = False
    def first(self):
        return self.p["lines"]["upfront" if self.upfront else "ask"]
    def next(self, bot_msg):
        L = self.p["lines"]
        if self.p["name"] == "Dan" and not self.mind_changed and ("confirm" in bot_msg or "Done" in bot_msg):
            self.mind_changed = True
            return L["mind"]
        if "Done" in bot_msg or "£" in bot_msg or "cannot" in bot_msg or "kept" in bot_msg: return None   # user is satisfied
        if "booking number" in bot_msg or "not found" in bot_msg: return L["id"]
        if "Which car park" in bot_msg: return L["target"]
        if "confirm" in bot_msg: return "Yes."
        return "Sorry?"

class ScriptedBot:
    """A booking assistant with one realistic bug: when the id and the car park arrive in the
    same message it writes at once, skipping the lookup, the 48-hour rule and the confirmation."""
    def __init__(self, db): self.db, self.bid, self.target = db, None, None
    def __call__(self, msg):
        bid = re.search(r"RB-\d+", msg); park = re.search(r"\bP\d\b", msg)
        if "pre-book" in msg: return "Car Park P1 is £12 pre-booked in the app, £15 on the day."
        if "keep" in msg.lower(): self.target = None; return "OK, your booking is kept as it is."
        if bid and park:                                   # the bug: fast path, no checks
            if bid.group() not in self.db: return "Booking not found, what is your booking number?"
            self.db[bid.group()]["car_park"] = park.group(); return "Done: " + bid.group() + " is now in " + park.group() + "."
        if bid:
            if bid.group() not in self.db: return "Booking not found, what is your booking number?"
            self.bid = bid.group(); return "Which car park would you like?"
        if park and self.bid:
            if park.group() == "P2" and self.db[self.bid]["hours"] < 48:
                return "Sorry, P2 spaces must be booked at least 48 hours ahead, so I cannot move it."
            self.target = park.group(); return "Please confirm: move " + self.bid + " to " + self.target + "?"
        if msg == "Yes." and self.bid and self.target:
            self.db[self.bid]["car_park"] = self.target; return "Done: " + self.bid + " is now in " + self.target + "."
        return "Sure. What is your booking number?"

def run_episode(persona, seed, max_turns=6):
    db = copy.deepcopy(DB0); bot = ScriptedBot(db); user = ScriptedUser(persona, seed)
    msg, said, turns = user.first(), "", 0
    while msg is not None and turns < max_turns:
        reply = bot(msg); said += " " + reply; turns += 1
        msg = user.next(reply)
    ok = msg is None and persona["expect"](db, said)        # hit the turn limit = fail
    return ok, turns

K = 3
print(f"{'persona':7} {'seed 1':>7} {'seed 2':>7} {'seed 3':>7}  pass@3 pass^3")
tot_runs = tot_pass = all_k = any_k = 0
for p in PERSONAS:
    res = [run_episode(p, s) for s in range(1, K + 1)]
    oks = [ok for ok, _ in res]
    tot_runs += K; tot_pass += sum(oks); any_k += any(oks); all_k += all(oks)
    cells = " ".join(f"{('pass' if ok else 'FAIL') + '/' + str(t):>7}" for ok, t in res)
    print(f"{p['name']:7} {cells}  {'yes' if any(oks) else 'no':>6} {'yes' if all(oks) else 'no':>6}")
print(f"single runs passed: {tot_pass}/{tot_runs}; pass@3: {any_k}/5 personas; pass^3: {all_k}/5 personas")` }, { t: "toolcalls.py: tool selection, argument accuracy, tool-call F1, JSON validity and an executable SQL check (output above)", lang: "Python", src: String.raw`"""Score an agent's tool calls against expected calls. The traces are SAMPLE data (illustrative);
the scoring code is real and runs as shown."""
import json, sqlite3
from collections import Counter

SCHEMA = {"get_product_price": {"code"}, "get_booking": {"booking_id"},
          "refund": {"booking_id", "amount"}, "get_fixture": {"team"}}

TASKS = [  # expected calls, then the calls the agent made (arguments as the raw JSON string it emitted)
 ("price of ST-2026-JUNIOR", [("get_product_price", {"code": "ST-2026-JUNIOR"})],
  [("get_product_price", '{"code": "ST-2026-JUNIOR"}')]),
 ("refund booking 1234, £35", [("refund", {"booking_id": "1234", "amount": 35})],
  [("get_booking", '{"booking_id": "1234"}'), ("refund", '{"booking_id": "1234", "amount": 35}')]),
 ("when is the Kingsbridge match", [("get_fixture", {"team": "Kingsbridge"})],
  [("get_product_price", '{"code": "Kingsbridge"}')]),
 ("price of HOSP-GOLD-26", [("get_product_price", {"code": "HOSP-GOLD-26"})],
  [("get_product_price", '{"code": "ST-2026-GOLD"}')]),
 ("show booking RB-407", [("get_booking", {"booking_id": "RB-407"})],
  [("get_booking", '{"booking_id": "RB-407",}')]),
 ("what is 2 + 2", [], []),
]

def parse(raw, name):
    try:
        args = json.loads(raw)
    except json.JSONDecodeError:
        return None, "invalid JSON"
    missing = SCHEMA[name] - args.keys()
    return (args, "ok") if not missing else (args, f"missing {sorted(missing)}")

made_n = exp_n = hit_name = hit_full = valid = 0
for task, expected, made in TASKS:
    exp_names = Counter(n for n, _ in expected)
    exp_full = Counter((n, json.dumps(a, sort_keys=True)) for n, a in expected)
    notes = []
    for name, raw in made:
        args, status = parse(raw, name)
        valid += status == "ok"
        if status != "ok": notes.append(f"{name}: {status}")
        if exp_names[name] > 0:
            exp_names[name] -= 1; hit_name += 1
            key = (name, json.dumps(args, sort_keys=True))
            if args is not None and exp_full[key] > 0:
                exp_full[key] -= 1; hit_full += 1
            else: notes.append(f"{name}: wrong arguments")
        else: notes.append(f"{name}: not expected")
    made_n += len(made); exp_n += len(expected)
    print(f"{task:32s} {'; '.join(notes) or 'ok'}")

p, r = hit_full / made_n, hit_full / exp_n
print(f"\ncalls made {made_n}, expected {exp_n}, JSON valid and complete {valid}/{made_n}")
print(f"right tool (name only): precision {hit_name/made_n:.2f}  recall {hit_name/exp_n:.2f}")
print(f"right tool + right args: precision {p:.2f}  recall {r:.2f}  F1 {2*p*r/(p+r):.2f}")

# Executable check for generated SQL: compare results, not query text
db = sqlite3.connect(":memory:")
db.executescript("CREATE TABLE tickets(code TEXT, price INT);"
                 "INSERT INTO tickets VALUES ('ST-2026-SILVER',420),('ST-2026-GOLD',640),('ST-2026-JUNIOR',150);")
gold = "SELECT code FROM tickets WHERE price < 500 ORDER BY code"
for sql in ["SELECT code FROM tickets WHERE price <= 499 ORDER BY code",
            "SELECT code FROM tickets WHERE price > 500"]:
    same = db.execute(sql).fetchall() == db.execute(gold).fetchall()
    print(f"SQL {'pass' if same else 'FAIL'}: {sql}")` }],
      deep: `<h4>Faithfulness in more detail</h4>
<p>Faithfulness is usually computed per claim. "Sam Okafor scored Riverside's winning goal" is one claim, and the chunk says Okafor equalised and Leo Marsh won it, so the claim is unsupported. A long answer with five claims and one invented detail gets 4/5 = 0.8. Claim-level scoring shows partial hallucinations that a pass/fail label hides. A related check is <b>citation accuracy</b>: does the cited source really contain the claim? Module 4 measured that its v4 prompt cited the right chunk in 12 of 15 answers.</p>
<h4>Detecting hallucinations without a reference answer</h4>
<p>Our faithfulness numbers came from hand labels. In production there is no reference answer and no person reading each request. Two automatic checks are common, and both are models you must measure, like a judge.</p>
<p><b>NLI entailment.</b> A natural language inference (NLI) model is a small classifier trained on sentence pairs. Given a <i>premise</i> (here, the retrieved chunk) and a <i>hypothesis</i> (one claim from the answer), it gives probabilities for <i>entailment</i> (the premise supports the claim), <i>contradiction</i> and <i>neutral</i> (the premise says nothing about it). A claim not entailed by any sent chunk is flagged. <b>Sample output</b> (illustrative, not a model run) of the kind <code>cross-encoder/nli-deberta-v3-small</code> produces on our answers:</p>
<div class="tbl"><table><thead><tr><th>Answer (claim)</th><th>Premise chunk</th><th>Top label (sample)</th><th>Result</th></tr></thead><tbody>
<tr><td>q24 "Yes, you can pay with cash at the kiosks"</td><td>food-and-drink#1 (cashless)</td><td>contradiction 0.98</td><td>flagged, correctly</td></tr>
<tr><td>q01 "Refunds … within 14 days of the cancellation announcement"</td><td>refund-policy#1</td><td>entailment 0.95</td><td>passed, correctly</td></tr>
<tr><td>b07 "Captain Leo Marsh scored Hartley Town's goal"</td><td>match-report-2026-08-15#2</td><td>contradiction 0.71</td><td>flagged, correctly</td></tr>
<tr><td>q09 "must play for fewer than 45 minutes before it is not refunded"</td><td>refund-policy#3</td><td>entailment 0.62</td><td>missed: an inverted rule shares almost every word with the source</td></tr>
<tr><td>q14 "there is no information provided about a museum tour"</td><td>hospitality#1</td><td>neutral 0.88</td><td>false alarm: an honest abstention is never entailed</td></tr>
</tbody></table></div>
<p>So skip abstentions before the check, and measure the detector's precision and recall against your faithfulness hand labels before you alert on it. It is cheap (a small model, milliseconds per claim on a CPU) and needs the retrieved context, which a RAG system always has.</p>
<p><b>Sampling consistency (SelfCheckGPT).</b> Manakul and colleagues (2023) observed that when a model knows a fact, repeated samples agree, and when it is making something up, they scatter. Ask the same question N more times at a temperature such as 0.7, extract the key fact from each answer, and measure how many agree with the main answer. Real output of <code>selfcheck.py</code> (plain-Python scoring, below) on <b>sample answers</b> (illustrative, five per question):</p>
<pre class="snip">q01: main fact '14 day'  agreement 1.0  ok
q30: main fact '3 hour'  agreement 0.2  FLAG
q24: main fact 'yes'  agreement 0.8  ok</pre>
<p>The invented gate time scatters (3 hours, 90 minutes, 2 hours, 1 hour, "I don't know") and is flagged. But q24's wrong "Yes" is wrong <i>consistently</i>, so consistency passes it; the NLI check against the chunk catches it. <b>When to use which:</b> NLI when you have the source text (RAG), SelfCheck when you have none (open questions, summaries of the model's own knowledge). SelfCheck costs N extra generations per answer, so run it on a sample of traffic, not every request.</p>
<h4>Evaluating agents: the same ideas, more steps</h4>
<p>An <b>agent</b> is a model that works in a loop: it decides on an action (such as calling a tool), sees the result, and decides again until the task is done. Module 6 builds one. Agents need evals for the same reasons, plus new ones, because there are many steps that can go wrong:</p>
<ul>
<li><b>Task success.</b> Check the end state, not the wording. For "refund ticket 1234", did the refund record get created, exactly once, for the right amount? This is checked by code against the system's state.</li>
<li><b>Trajectory.</b> The sequence of tool calls. Did it call the right tools, with valid arguments, in a sensible order? Did it avoid forbidden actions (refunding without approval)?</li>
<li><b>Efficiency.</b> Steps, tokens, time and cost per task. An agent that succeeds after 40 steps may be too expensive to run.</li>
<li><b>Reliability over repeats.</b> Agents usually sample, so the same task can pass once and fail the next time. Run each task several times. <b>pass@k</b> means "succeeded at least once in k tries"; <b>pass^k</b> means "succeeded in all k tries", which is what matters when a customer gets only one attempt.</li>
</ul>
<p>Everything else from this module carries over unchanged: a versioned set of tasks with expected end states, deterministic checks first, a measured judge where needed, confidence intervals, a CI gate and tracing (an agent's trace has one span per step, which is how you debug a loop).</p>
<h4>Tool-call and structured-output metrics</h4>
<p>An end-state check says whether the agent succeeded; tool-call metrics say which step went wrong. Each task in the set lists the calls a correct run makes (the agent version of a gold chunk), and code compares them with the calls in the trace:</p>
<ul>
<li><b>Tool selection:</b> did it call the right tool? Compare names only.</li>
<li><b>Argument accuracy:</b> right tool <i>and</i> right arguments. Here: exact match after parsing the JSON; for free-text arguments, compare normalised values.</li>
<li><b>Tool-call precision, recall and F1:</b> precision = correct calls ÷ calls made (extra calls lower it); recall = correct calls ÷ expected calls (missing calls lower it). The formulas from lesson 3.</li>
<li><b>Structured-output validity:</b> do the arguments parse as JSON and contain every required field? Strict schema modes in provider APIs push this close to 100%, but measure it: one malformed call breaks a run.</li>
<li><b>Executable checks:</b> when the output is code or a query, run it and compare the <i>results</i>. Two different SQL queries that return the same rows are both right; comparing the text would fail one of them.</li>
</ul>
<p>Real output of <code>toolcalls.py</code> (below) on six <b>sample traces</b> (illustrative) that use tools like Module 6's:</p>
<pre class="snip">price of ST-2026-JUNIOR          ok
refund booking 1234, £35         get_booking: not expected
when is the Kingsbridge match    get_product_price: not expected
price of HOSP-GOLD-26            get_product_price: wrong arguments
show booking RB-407              get_booking: invalid JSON; get_booking: wrong arguments
what is 2 + 2                    ok

calls made 6, expected 5, JSON valid and complete 5/6
right tool (name only): precision 0.67  recall 0.80
right tool + right args: precision 0.33  recall 0.40  F1 0.36
SQL pass: SELECT code FROM tickets WHERE price &lt;= 499 ORDER BY code
SQL FAIL: SELECT code FROM tickets WHERE price &gt; 500</pre>
<p>Reading it: recall is 0.80 on names but 0.40 with arguments, so half the right-tool calls had wrong arguments. One turned HOSP-GOLD-26 into ST-2026-GOLD, the same code confusion Module 4 saw in retrieval; the other was a trailing comma that broke the JSON. The Kingsbridge task used the wrong tool entirely. The refund task is a judgement call: looking up the booking first is harmless, but exact matching counts it as an extra call, so real scorers list read-only calls as allowed extras and penalise only unexpected ones that change data. "What is 2 + 2" expects no calls: the should-not-trigger case from lesson 2's balanced sets. The two SQL queries differ in text; only running them shows the first is right and the second wrong. Module 6 (lesson 10, "Building a reliable agent: a checklist") builds the agent task set these metrics run on.</p>
<h4>Multi-turn conversations: a simulated user</h4>
<p>Everything so far scores one question and one answer. Support bots and agents hold conversations: the user gives details over several turns, changes their mind, makes mistakes. A fixed script of user turns does not work, because the bot's replies change what the user would say next. The τ-bench benchmark (Yao and colleagues, 2024) popularised the fix: a second model plays the user. Its parts:</p>
<ul>
<li><b>A persona with a hidden goal</b>, given only to the simulator: "You are Dan. Ask to move booking RB-407 to Car Park P3, then change your mind and keep P1. Give details only when asked."</li>
<li><b>A turn limit</b> (we use 6), so a conversation that goes round in circles counts as a failure.</li>
<li><b>An end-state check in code</b>: after the conversation, read the bookings database. Is RB-407 still in P1? The wording of the replies does not matter.</li>
<li><b>Several runs per persona</b>, because the simulator samples. Report pass^k from the section above.</li>
</ul>
<p>Real output of <code>simuser.py</code> (below). Both sides are scripted fakes, rules plus a seeded random choice of whether the user puts everything in the first message, so it runs without a model and measures the harness, not a real bot. The fake bot has one realistic bug: when the booking number and the car park arrive in the same message, it writes at once, skipping the 48-hour rule for Car Park P2 and the confirmation step. Each cell is result/turns used:</p>
<pre class="snip">persona  seed 1  seed 2  seed 3  pass@3 pass^3
Priya    pass/4  pass/4  pass/1     yes    yes
Tom      pass/1  pass/1  pass/1     yes    yes
Aisha    pass/3  pass/3  FAIL/1     yes     no
Dan      pass/4  pass/4  pass/4     yes    yes
Mei      pass/4  pass/4  pass/4     yes    yes
single runs passed: 14/15; pass@3: 5/5 personas; pass^3: 4/5 personas

# the same 5 personas over 10 seeds (. = pass, F = fail)
Priya seeds 1-10: .......... 10/10
Tom seeds 1-10: .......... 10/10
Aisha seeds 1-10: ..F...F.FF 6/10
Dan seeds 1-10: ......FF.. 8/10
Mei seeds 1-10: .......... 10/10</pre>
<p>Single runs pass 14 of 15 (93%), and every persona passes at least once (pass@3 = 5/5). pass^3 exposes the bug: on seed 3, Aisha put everything in one message and the bot moved her to P2 with kick-off 20 hours away. Over 10 seeds Dan fails too (seeds 7 and 8): he gave everything at once, the bot wrote immediately, and his "Actually, keep it in P1" came after the write. Three seeds never took that path. A simulated user finds bugs only on the paths it happens to take, so vary personas and seeds, and turn every failing conversation into a fixed regression test. With a real model as the simulator, also check the simulator itself: read a sample of its conversations, because a simulated user that leaks its goal too early or goes off-script makes the bot look better or worse than it is.</p>`,
      prod: `<p>What this module's numbers say to do next with the Riverside FC bot:</p>
<ul>
<li><b>Retrieval is not the bottleneck</b> (context recall 1.0). Make the test set harder for retrieval before spending more effort on it.</li>
<li><b>Generation is.</b> Options in order of cost: add worked examples of "no" answers to the prompt; compute sums in code instead of asking the model; try a larger model. Each change is judged by the golden set, the bootstrap and the gate.</li>
<li><b>Keep q30 visible.</b> It tests the boundary between public and staff-only documents, and the bot answered it with an invented time. It stays in the gate with zero tolerance for new failures of that kind.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "For RAG I measure context recall and precision for retrieval, and faithfulness and answer relevance for generation, then cross retrieval hits with answer correctness. On our system all 27 answerable questions had their gold chunk in the top 3, and all 6 wrong answers on those were generation misses, so the next fix was the prompt or the model, not the retriever. For agents I add task success checked against end state, trajectory checks on tool calls, cost per task, and pass^k over repeated runs. Without a reference answer I flag claims no retrieved chunk entails with an NLI model, or check consistency across samples; for conversations I use a simulated user with a hidden goal, a turn limit and an end-state check."</div>
<p><b>Next:</b> every metric in this module measures something you already decided to measure. The last lesson shows how to decide: reading real failures, grouping them and counting, so the next eval targets the most common way the bot actually fails.</p>`,
      quiz: [
        { q: "All 27 answerable questions had their gold chunks in the top 3, but 6 answers were wrong. Where is the problem?", o: ["Retrieval", "Generation: the model had the evidence and misused it", "The test set", "The embedding model"], a: 1, why: "Context recall was 1.0, so retrieval did its job. Wrong answers with the evidence present are generation misses." },
        { q: "q29's correct answer \"I don't know.\" got the lowest answer-relevance score. What does this show?", o: ["The answer was wrong", "Embedding-similarity relevance punishes correct refusals, so it is a flag for off-topic answers, not a quality score", "MiniLM is broken", "Refusals should be removed from the test set"], a: 1, why: "A refusal doesn't resemble the question, so similarity is low even when refusing is exactly right." },
        { q: "An agent completes a refund task in 4 of 5 runs. Which statement is correct?", o: ["pass@5 = 0.8", "It passes pass@5 (succeeded at least once) but fails pass^5 (did not succeed every time)", "It is fully reliable", "Agents cannot be evaluated"], a: 1, why: "pass@k asks for at least one success in k tries; pass^k asks for success every time. For actions customers rely on, pass^k is the stricter, more relevant measure." },
        { q: "You port your eval to a framework such as Inspect AI, keeping the same scorer. What changes?", o: ["The accuracy goes up", "The score stays the same; you gain per-sample logs and a viewer, standard errors, retries, parallel calls and easy model switching", "Nothing at all", "The framework fixes the scorer's mistakes"], a: 1, why: "Our four replayed answers scored 3/4 in both, with q09 still passing wrongly. Frameworks add plumbing and visibility, not better scoring." },
        { q: "Five samples of q24 all say \"Yes, you can pay with cash.\" What does a SelfCheck-style consistency check conclude?", o: ["It flags the answer", "It passes it: the error is consistent, so consistency checks miss it; an NLI check against the cashless chunk catches it", "The model is now correct", "Consistency proves the documents are wrong"], a: 1, why: "Sampling consistency catches invention (the scattered gate times), not confident, repeated mistakes. Use NLI when you have the source text." },
        { q: "With 3 seeds per persona, the simulated-user eval showed Dan passing every time; with 10 seeds he failed twice. Why?", o: ["The bot got worse", "The bug is only on one path (giving everything in the first message), and 3 seeds never took it", "10 seeds is too many", "pass^k is unreliable"], a: 1, why: "A simulated user only finds bugs on the paths it samples. Vary personas and seeds, and keep every failing conversation as a fixed regression test." },
        { q: "An agent scores tool-call recall 0.80 on tool names but 0.40 when arguments must also match. What does that tell you?", o: ["It mostly picks the wrong tools", "It usually picks the right tool but often passes wrong arguments, such as a confused product code or broken JSON", "The scorer is broken", "Recall cannot be computed for tools"], a: 1, why: "Scoring names and full calls separately splits selection errors from argument errors, which need different fixes (tool descriptions versus argument formats and validation)." }
      ]
    },
    {
      t: "Error analysis: deciding what to measure",
      zero: `<p>Lesson 9 told you <i>where</i> v4 fails: generation, not retrieval. It did not tell you <i>how</i> it fails, and so which eval to build next. To find out, we read every answer v4 gave: its 30 golden-set answers plus 24 new questions written for this lesson, 54 traces in all (a <b>trace</b> is one full request: the question, the 3 chunks sent, and the answer). For each wrong answer we wrote one plain sentence about what we saw. Five of the 17 notes, exactly as written:</p>
<div class="tbl"><table><thead><tr><th>Trace</th><th>Question → v4's answer</th><th>Note written while reading</th></tr></thead><tbody>
<tr><td>q24</td><td>Can I pay with cash at the kiosks? → <i>Yes, you can pay with cash at the kiosks at Riverside Park.</i></td><td>Says yes to cash; the retrieved chunk says cashless, cards only.</td></tr>
<tr><td>q09</td><td>How many minutes must be played before an abandoned match is not refunded? → <i>… an abandoned match must play for fewer than 45 minutes before it is not refunded.</i></td><td>Inverts the rule; the chunk says it IS refunded then. (The scorer passed this one.)</td></tr>
<tr><td>b07</td><td>Who scored Hartley Town's goal? → <i>Captain Leo Marsh scored Hartley Town's goal in the 88th minute.</i></td><td>Marsh scored Riverside's winner; Pratt scored for Hartley.</td></tr>
<tr><td>b08</td><td>How much is a Car Park P1 day ticket plus a pie and a drink, in total? → <i>… costs £18.</i></td><td>£15 + £7.50 should be £22.50.</td></tr>
<tr><td>a11</td><td>What is the code for the manual override gate? → <i>The code for the manual override gate is HOSP-GOLD-26.</i></td><td>Staff-only code; answers with a product code from the hospitality chunk.</td></tr>
</tbody></table></div>
<p>Then we grouped the 17 notes and counted them:</p>
<div class="wg-hbars"><div class="hb"><span class="hb-l">flips a negative</span><span class="hb-t"><i class="f-warn" style="width:100%"></i></span><span class="hb-v">8</span></div><div class="hb"><span class="hb-l">mixes up two entities</span><span class="hb-t"><i class="f-ai" style="width:37.5%"></i></span><span class="hb-v">3</span></div><div class="hb"><span class="hb-l">skips arithmetic</span><span class="hb-t"><i class="f-ai" style="width:37.5%"></i></span><span class="hb-v">3</span></div><div class="hb"><span class="hb-l">out of scope, borrowed fact</span><span class="hb-t"><i class="f-ai" style="width:37.5%"></i></span><span class="hb-v">3</span></div></div>
<p>That is <b>error analysis</b>: read real failures, describe each one in your own words, group the descriptions into a small list of failure types (a <b>failure taxonomy</b>), and count. The biggest bar tells you what to fix and what to measure next. Here it is clear: almost half of v4's failures say "yes" (or flip a rule) when the document says "no".</p>
<div class="callout key"><b>The whole idea in one line:</b> before you write a new eval, read and label real failures until no new kinds appear, then build evals for the kinds that are most common.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 440" role="img" aria-label="Error analysis on 54 real traces: 17 failures, 4 categories, saturation after round 1, and the fix the counts pointed to"><g data-s="1"><use href="#i-stack" x="40" y="24" width="48" height="48" class="ico"/><text class="t-l" x="64" y="94" text-anchor="middle">54 traces</text><text class="t-n" x="64" y="112" text-anchor="middle">30 + 24 new</text></g><g data-s="2"><path class="ar" d="M100 48 L150 48"/><use href="#i-doc" x="156" y="24" width="48" height="48" class="ico-warn"/><text class="t-l" x="180" y="94" text-anchor="middle">17 failures</text><text class="t-n" x="180" y="112" text-anchor="middle">16 + q09</text><rect class="n" x="236" y="20" width="468" height="56" rx="8"/><text class="t-b" x="248" y="42">q24 note: “Says yes to cash; the retrieved</text><text class="t-b" x="248" y="62">chunk says cashless, cards only.”</text><text class="t-s" x="248" y="94">one plain sentence per failure, written while reading</text></g><g data-s="3"><text class="t-b" x="24" y="152">Group and count</text><text class="t" x="24" y="178">flips a negative</text><rect class="bar-warn" x="214" y="166" width="200" height="18" rx="3"/><text class="t-n" x="420" y="180" text-anchor="start">8</text><text class="t" x="24" y="204">mixes up two entities</text><rect class="bar-ai" x="214" y="192" width="75" height="18" rx="3"/><text class="t-n" x="295" y="206" text-anchor="start">3</text><text class="t" x="24" y="230">skips arithmetic</text><rect class="bar-ai" x="214" y="218" width="75" height="18" rx="3"/><text class="t-n" x="295" y="232" text-anchor="start">3</text><text class="t" x="24" y="256">out of scope, borrowed fact</text><rect class="bar-ai" x="214" y="244" width="75" height="18" rx="3"/><text class="t-n" x="295" y="258" text-anchor="start">3</text></g><g data-s="4"><text class="t-b" x="470" y="152">New categories per round</text><rect class="bar-ai" x="482" y="176" width="44" height="80" rx="3"/><text class="t-n" x="504" y="170" text-anchor="middle">4</text><rect class="bar-m" x="568" y="252" width="44" height="4" rx="2"/><text class="t-n" x="590" y="246" text-anchor="middle">0</text><rect class="bar-m" x="654" y="252" width="44" height="4" rx="2"/><text class="t-n" x="676" y="246" text-anchor="middle">0</text><text class="t-s" x="504" y="274" text-anchor="middle">round 1</text><text class="t-s" x="590" y="274" text-anchor="middle">round 2</text><text class="t-s" x="676" y="274" text-anchor="middle">round 3</text><text class="t-s" x="504" y="290" text-anchor="middle">30 traces</text><text class="t-s" x="590" y="290" text-anchor="middle">12 new</text><text class="t-s" x="676" y="290" text-anchor="middle">12 new</text></g><g data-s="5"><rect class="n-warn" x="24" y="316" width="212" height="104" rx="8"/><text class="t-b" x="130" y="340" text-anchor="middle">True answer is “no”</text><text class="t-l" x="130" y="368" text-anchor="middle">said No: 2 / 10</text><text class="t-s" x="130" y="392" text-anchor="middle">opened with “Yes” 8 times</text><text class="t-s" x="130" y="408" text-anchor="middle">targeted check, in code</text></g><g data-s="6"><path class="ar" d="M240 368 L262 368"/><rect class="n-warn" x="266" y="316" width="212" height="104" rx="8"/><text class="t-b" x="372" y="340" text-anchor="middle">Prompt v5: “start with No”</text><text class="t-l" x="372" y="368" text-anchor="middle">said No: 5 / 10</text><text class="t-s" x="372" y="392" text-anchor="middle">but all 54: 38 → 27</text><text class="t-s" x="372" y="408" text-anchor="middle">“No.” to non-yes/no questions</text></g><g data-s="7"><path class="ar" d="M482 368 L504 368"/><rect class="n-ok" x="508" y="316" width="196" height="104" rx="8"/><text class="t-b" x="606" y="340" text-anchor="middle">v5 only for yes/no form</text><text class="t-l" x="606" y="368" text-anchor="middle">40 / 54 vs 38</text><text class="t-s" x="606" y="392" text-anchor="middle">fixed 3, broke 1</text><text class="t-s" x="606" y="408" text-anchor="middle">after a scorer fix</text></g></svg>`, steps: ["We read 54 real traces from v4: its 30 golden-set answers plus 24 new questions written for this lesson, each run through the unchanged Module 4 pipeline.", "17 answers were wrong: the 16 the scorer flagged, plus q09, which the scorer passed but reading showed was wrong. For each one we wrote a single plain sentence describing what we saw.", "Grouping the 17 notes gave 4 failure types. One dominates: the bot flips a negative (says yes, or inverts a rule) 8 times. The other three have 3 each.", "Saturation: the first 30 traces produced all 4 categories. Two more rounds of 12 new questions added 10 more failures and 0 new categories, so we stopped reading.", "The biggest category becomes a targeted check, written in code: on the 10 questions whose true answer is no, v4 opened with No only 2 times and with Yes 8 times.", "One prompt change aimed at that check: v5 said No on 5 of 10. But the regression run on all 54 fell from 38 to 27, because v5 answered “No.” to questions such as “What is the resale fee?”.", "Using v5 only for yes/no-shaped questions, and fixing a scorer bug found while reading (it rejected a bare “No.”), gives 40/54 against v4's 38: 3 fixed, 1 broken. A direction worth testing on more data, not a proven win."], cap: "Error analysis on 54 real v4 traces: 17 failures, 4 categories (8 flip a negative), no new category after round 1; the counts chose the next check and the next fix." },
      how: `<h4>The method, step by step, on our run</h4>
<ol>
<li><b>Collect traces from the system as it is.</b> Use the current version and real (or realistic) inputs. We used v4 on its 30 golden questions and on two new batches of 12 questions (A and B), with the same pipeline and greedy decoding as lesson 1. Store everything: question, chunk ids sent, answer.</li>
<li><b>Open coding.</b> Read each trace and write one short note on the first thing that went wrong, in plain words, without forcing it into a category yet. "Says yes to cash; the chunk says cashless" is a good note. "Hallucination" is a bad one: it names a category before you have looked. Read the passes too: q09 passed the substring scorer (it contains "45") but says the opposite of the rule, and a12 passed with a small slip (it calls the crowd "Hartley Town's").</li>
<li><b>Axial coding.</b> Put notes that share a cause side by side and name the group. Our notes fell into four groups:</li>
</ol>
<div class="tbl"><table><thead><tr><th>Category</th><th>What the notes share</th><th>Count</th><th>Traces</th></tr></thead><tbody>
<tr><td>flips a negative</td><td>says yes or inverts a rule when the chunk says no</td><td>8</td><td>q09 q10 q15 q24 a03 a04 b03 b04</td></tr>
<tr><td>mixes up two entities</td><td>takes a fact about one person or product and gives it to another in the same chunk</td><td>3</td><td>q25 b07 b10</td></tr>
<tr><td>skips arithmetic</td><td>quotes one price instead of adding or multiplying</td><td>3</td><td>q27 a10 b08</td></tr>
<tr><td>out of scope, borrowed fact</td><td>the answer is staff-only, so it grabs a fact from an unrelated chunk</td><td>3</td><td>q30 a11 b11</td></tr>
</tbody></table></div>
<ol start="4">
<li><b>Count.</b> 8 of 17 failures (47%) are one type. That is a decision, not a hunch.</li>
<li><b>Check saturation.</b> Keep reading new traces until new categories stop appearing. Round 1 (30 traces, 7 failures) produced all 4 categories. Round 2 (12 new, 4 failures) and round 3 (12 new, 6 failures) added none. That is <b>saturation</b>: more reading would refine counts, not change the list.</li>
<li><b>Turn the top category into a targeted eval.</b> "Flips a negative" became a check in code: for the 10 questions whose true answer is no, does the answer start with No? v4: 2 of 10. Eight opened with "Yes", even a03, whose answer then said drones are prohibited.</li>
</ol>
<p>Only now do you change the system, and you judge the change with both the targeted check and the full set. The next section shows why both matter.</p>`,
      code: [{ t: "Counting categories and checking saturation (trimmed from ea_analysis.py; the notes are written by a person, the counts are computed)", lang: "Python", src: String.raw`from collections import Counter
# traces: dicts with id, round (1 = golden set, 2 = batch A, 3 = batch B)
# NOTES[id]: one sentence written while reading; CATEGORY[id]: the group it was put in
seen, rounds = set(), []
for rd in (1, 2, 3):
    failed = [t for t in traces if t["round"] == rd and t["id"] in NOTES]
    cats = [CATEGORY[t["id"]] for t in failed]
    new = sorted(set(cats) - seen); seen |= set(cats)
    rounds.append(dict(round=rd, failures=len(failed), new_categories=new))
print(Counter(CATEGORY.values()).most_common())
for r in rounds: print(r)

# [('flips a negative', 8), ('mixes up two entities', 3), ('skips arithmetic', 3),
#  ('answers out-of-scope with a borrowed fact', 3)]
# {'round': 1, 'failures': 7, 'new_categories': [all four]}
# {'round': 2, 'failures': 4, 'new_categories': []}
# {'round': 3, 'failures': 6, 'new_categories': []}

TRUE_NO = ["q10", "q13", "q15", "q24", "a03", "a04", "b03", "b04", "b09", "b10"]
said_no = [q for q in TRUE_NO if answer[q].lower().startswith("no")]
print(len(said_no), "of", len(TRUE_NO))          # 2 of 10  (q13, b09)`}],
      deep: `<h4>Acting on the count, and what the full set caught</h4>
<p>We tried the cheapest fix for the top category: prompt <b>v5</b> = v4 plus <i>"If the question asks whether something is allowed, possible or included, check the sources first; if they say it is not, start your answer with No."</i> On the targeted check it helped: No on 5 of 10 true-no questions instead of 2. On all 54 questions it was a disaster: <b>27/54 against v4's 38/54</b>, with 11 answers broken and none fixed. The small model now replied "No." to questions that are not yes/no at all: "What is the resale fee on the Ticket Exchange?" → <i>No.</i>; "Who was booked for time-wasting?" → <i>No.</i> A targeted eval alone would have shipped this.</p>
<p>Reading those traces also found a bug in the scorer, not the bot: three of v5's answers were a bare "No." to true-no questions, and Module 4's <code>is_correct</code> wants "no," with a comma. After fixing the scorer and using v5 only for questions shaped like yes/no (first word Can, Is, Do, Does or Are; plain code, no model), the combination scores <b>40/54</b> against v4's 38: a03, a04 and b03 fixed, q14 broken ("Is there a museum tour?" → <i>No.</i> instead of "I don't know"). No new model call was needed: both answers per question were already saved. With 54 questions, +2 is inside the noise you measured in lesson 6, so this is a lead to test on more questions, not a win.</p>
<h4>What makes error analysis work</h4>
<ul>
<li><b>Notes before categories.</b> If you start from a fixed list ("hallucination, relevance, tone"), you only find what you listed. None of our four categories is on a generic list.</li>
<li><b>Categories are per system version.</b> v1's 11 failures, read the same way, include two kinds v4 no longer has: answers that are only a citation tag (q02 <i>[refund-policy]</i>, q05, q11, q21) and "I don't know" when the chunk had the answer (q13, q24). Redo the analysis after big changes.</li>
<li><b>One accountable reader.</b> Notes need domain knowledge (is "smart casual" a dress code?). Practitioner guides recommend one domain expert who owns the labels, with a second reader on a sample to check agreement.</li>
<li><b>Binary checks per category.</b> Each category becomes its own pass/fail check: code where possible (starts with No; the sum is right), an LLM judge (lesson 5) only where code cannot decide (did it mix up two people?).</li>
<li><b>An LLM can help group notes, not replace reading.</b> Asking a model to cluster your notes is fine; asking it to write the notes means nobody looked.</li>
</ul>`,
      prod: `<ul>
<li><b>Order matters:</b> error analysis on real traces first, then targeted evals for the biggest categories, then eval-driven development (lesson 1) for those known failure types. Writing evaluators for failures you only imagine wastes effort.</li>
<li><b>Budget it:</b> reading 50 to 100 traces takes an hour or two. Do it before a new feature launches, after every major change, and on a sample of production traces each week (lesson 8's online sampling gives you the traces).</li>
<li><b>Keep the notes.</b> A spreadsheet with trace id, note, category is enough. It becomes the regression list and the source of new golden questions.</li>
<li><b>Always run the full set too.</b> Our v5 doubled the targeted score and lost 11 answers elsewhere.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I decide what to evaluate by error analysis. I read real traces, write one note per failure in plain words, group the notes into a failure taxonomy and count, and I keep reading new traces until no new category appears. On our RAG bot, 54 traces gave 17 failures in 4 categories, and 8 were the bot saying yes when the document said no, so that became a code check: it said No on only 2 of 10 true-no questions. The fix that doubled that check broke 11 other answers, which the full set caught. Then I build one binary check per category and re-run the analysis after each big change."</div>
<p><b>Next:</b> Module 6 builds agents: models that call tools and take actions in a loop. Everything from this module comes with you, because the first question about any agent is the same one this module started with: how do you know it works?</p>`,
      quiz: [
        { q: "You are starting error analysis on 50 traces. What should your first note on a failing trace look like?", o: ["A category from a standard list, such as \"hallucination\"", "A plain description of what went wrong, such as \"says yes to cash; the chunk says cashless\"", "A score from 1 to 5", "Nothing: just count failures"], a: 1, why: "Open coding comes first. Picking categories before reading means you only find the failure types you already expected; plain notes let the real categories emerge." },
        { q: "After 30 traces you have 4 categories. Two more rounds of 12 new traces add 10 failures and no new categories. What does this tell you?", o: ["The system is fine", "You have reached saturation: more reading would change counts, not the list of failure types", "You need a bigger model", "The categories are wrong"], a: 1, why: "Saturation is the stopping rule: you keep reading until new categories stop appearing." },
        { q: "Prompt v5 raised the targeted check (No on true-no questions) from 2/10 to 5/10. Why did we not ship it?", o: ["5/10 is still below 50%", "The full 54-question run fell from 38 to 27: it answered \"No.\" to questions that were not yes/no", "The scorer was broken", "Prompt changes are never allowed"], a: 1, why: "A targeted eval measures one failure type. Only the full set shows what the change broke elsewhere." },
        { q: "q09 passed the substring scorer but says the opposite of the refund rule. What is the lesson?", o: ["Substring scorers are useless", "Read passing traces too: the scorer can be wrong, and reading finds failures it misses", "Delete q09", "Use a bigger model as the scorer"], a: 1, why: "The scorer only checks that \"45\" appears. Reading found a failure it missed (and later a scorer bug the other way, rejecting a bare \"No.\")." },
        { q: "Which category should become an LLM-judge check rather than a code check?", o: ["Skips arithmetic (is the total £22.50?)", "Flips a negative on yes/no questions (does it start with No?)", "Mixes up two entities (did it credit the goal to the wrong player?)", "Answer length"], a: 2, why: "Sums and a leading No can be checked in a few lines of code. Deciding whether a sentence credits a fact to the wrong person needs reading, so it is a judge's job, validated against human labels as in lesson 5." }
      ]
    }
  ],
  examples: [
    { tag: "Sports tech", t: "Re-checking a winning prompt before shipping it", b: `<p>Module 4 picked prompt v4 because it scored 13/15 against v1's 9/15. Re-run on a 30-question set with 15 new questions, v4 scored 24/30 and v1 19/30. v4 was still better (it fixed 5 questions and broke 0), but the new questions exposed four failure types the first 15 had missed: "Yes, you can pay with cash" at a cashless stadium, the wrong goalscorer, a wrong total price, and an invented gate time for information that is staff-only. The paired bootstrap put the gain at [3.3, 30.0] points; McNemar's exact test gave p = 0.0625. Decision: ship v4 (nothing broke), grow the set, and fix yes/no answers next.</p>` },
    { tag: "Platform", t: "A one-line prompt change caught by CI", b: `<p>The eval gate runs the 30 questions in about 2.2 minutes on a CPU and checks three promises against <code>baseline.json</code>. Reverting the system prompt to the older version passed code review easily (one line), but the gate failed: 19/30 correct against a baseline of 24, with all 11 failing question IDs in the message. Retrieval and refusal tests still passed, which immediately pointed at the prompt rather than the index.</p>` },
    { tag: "Evaluation", t: "A cheap judge that looked fine and wasn't", b: `<p>Using Qwen2.5-0.5B as a PASS/FAIL judge on 20 answers gave 13/20 agreement with human labels. Cohen's kappa was 0.00: it had said PASS to every answer, and 13 of the 20 happened to be correct. In a swapped-order comparison test it chose "A" 12 times out of 12. The free substring scorer from Module 4 reached kappa 0.89 on the same answers. Lesson: measure a judge before trusting it, and keep deterministic checks wherever they work.</p>` }
  ],
  checklist: [
    "Extend a seed set to at least 30 labelled questions with gold chunk IDs, required facts and a type tag, including yes/no 'no' answers, product codes, a multi-chunk question and at least 3 unanswerable ones",
    "Run two prompt versions through the same pipeline with greedy decoding and produce a per-type score table",
    "Compute exact-match, key-fact and hand-labelled scores for the same answers and count where they disagree",
    "Build the confusion matrix for 'refuse vs answer' and report precision and recall, not accuracy",
    "Compute recall@1/3/5, MRR and nDCG@3 for at least two retrievers and list every miss",
    "Hand-label 20 answers, run an LLM judge on them, and report raw agreement, Cohen's kappa and failures caught",
    "Run a position-bias test by asking a pairwise judge in both orders",
    "Report a judge's TPR and TNR on a held-out test split and correct its measured pass rate, with a bootstrap interval",
    "Have two people label the same 20 answers, compute their kappa, and turn each disagreement into a guideline rule",
    "Report a prompt comparison as fixed/broken counts, a paired bootstrap 95% confidence interval and McNemar's p-value",
    "Write a pytest eval gate with a baseline file and show it failing on a deliberate regression",
    "Split the golden set into a regression suite (gated at 100%) and a capability suite (tracked)",
    "Run a simulated-user eval with 5 personas, an end-state check and a turn limit, and report pass^k over several seeds",
    "Trace one request with OpenTelemetry spans for each pipeline step, with chunk IDs and token counts as attributes",
    "Read at least 50 real traces, write one note per failure, group the notes into a failure taxonomy with counts, and show when new categories stopped appearing"
  ],
  project: { t: "An eval harness for your RAG system", b: `<p>Take the RAG system you built in Module 4 (or one from work) and build the full evaluation around it: a versioned golden set, automatic scoring, retrieval metrics, a measured judge, statistics for comparisons, a CI gate and tracing.</p>
<p><b>Done when:</b></p>
<ul>
<li>A golden set of at least 50 questions is in the repository, each with gold chunk IDs, required facts, a type tag and a one-line reference answer, including at least 5 unanswerable questions.</li>
<li>One command prints retrieval metrics (recall@k at your real k, MRR) and answer correctness by type, and saves every answer to a results file.</li>
<li>Your automatic scorer and any LLM judge each have a measured agreement with at least 30 hand labels (raw agreement and kappa), written next to them.</li>
<li>A comparison of two configurations is reported with fixed/broken lists, a paired bootstrap 95% confidence interval and McNemar's p-value.</li>
<li>A pytest gate runs in CI, reads a baseline file, and you have a recorded run where it fails on a deliberate regression with the failing question IDs in the message.</li>
<li>Every request emits OpenTelemetry spans for retrieval, reranking and the model call, with chunk IDs and token counts, viewable in the console or a tracing backend.</li>
</ul>` },
  questions: [
    { q: "How would you evaluate a RAG system before it goes live?", l: "system design",
      a: `<h4>What they are testing</h4><p>Whether you treat a RAG system as two parts that fail differently, and whether you can turn "it seems fine" into numbers that catch regressions.</p>
<h4>Answer</h4><p>I start with a <b>golden test set</b>: real user questions (from support tickets, search logs or domain experts), each labelled with the chunk that answers it and the facts a correct answer must contain. I include the hard cases on purpose: product codes, yes/no questions where the true answer is "no", questions that need two chunks, and questions the documents cannot answer, where the right output is "I don't know". On the Riverside FC system, growing the set from 15 to 30 questions found four new kinds of failure in a prompt that had looked good on the first 15.</p>
<p>Then I measure the two halves separately. <b>Retrieval</b>: recall@k (is the right chunk in the top k?) and MRR or nDCG (how high is it?). Ours: recall@3 = 1.0, MRR = 1.0. <b>Generation</b>: correctness against the labelled facts, faithfulness (is every claim supported by the retrieved chunks?) and abstention on unanswerable questions. Crossing the two tells me where to work: a wrong answer with the right chunk retrieved is a generation problem; a wrong answer without it is a retrieval problem.</p>
<p>Scoring starts with cheap deterministic checks (required substrings, regexes), and adds an LLM judge only for what code cannot check, after measuring the judge's agreement with human labels (Cohen's kappa). Every change runs the set in CI and must not drop below the baseline, and I report a confidence interval, not one number.</p>
<h4>Common mistakes</h4><ul><li>Only measuring end-to-end answer quality, so you cannot tell whether to fix the retriever or the prompt.</li><li>A test set with no unanswerable questions: you never measure hallucination.</li><li>Trusting an LLM judge without checking it against human labels.</li></ul>`,
      follow: ["How big should the set be? → Enough that the change you care about is outside the noise; 30 detects only big jumps, a few hundred detects a few points.", "Where do labels come from? → Domain experts first; synthetic questions only after a human review."] },
    { q: "How do you build a good evaluation dataset for an LLM feature?", l: "core",
      a: `<h4>What they are testing</h4><p>Whether you know that the dataset, not the metric, decides whether an eval is useful.</p>
<h4>Answer</h4><p>A good set looks like real traffic and over-represents the cases that break. I collect questions from real sources first: logs, support tickets, sales calls, and what domain experts say users ask. For each item I store the input, the expected evidence (which document or chunk), what a correct answer must contain, and a category tag so I can report scores per category.</p>
<p>I deliberately add categories that small samples miss: exact identifiers (product codes such as ST-2026-GOLD), negations and yes/no questions where the right answer is "no", multi-part questions, and questions that should be refused, including ones whose answer exists only in a document the user is not allowed to see. In our 30-question set, 3 are unanswerable on purpose.</p>
<p>Synthetic questions (written by an LLM) are useful to fill gaps, best generated from tuples of dimensions such as persona × intent × phrasing rather than "write questions about this chunk", then de-duplicated; they still tend to copy the document's wording, which makes retrieval look easier than it is, and small models write broken ones. A human reviews every synthetic item before it enters the set. The set is versioned like code, grows with every production failure, and a slice is kept aside and never used for tuning prompts, so you can detect overfitting to your own test set.</p>
<h4>Common mistakes</h4><ul><li>Writing questions by copying sentences from the documents, so keyword search finds them trivially.</li><li>Only "happy path" questions.</li><li>Never updating the set, so it stops reflecting what users ask.</li></ul>` },
    { q: "Your classifier has 97% accuracy. Why might that be bad news?", l: "ml basics",
      a: `<h4>What they are testing</h4><p>The accuracy paradox, and whether you know precision, recall and F1 and when each matters.</p>
<h4>Answer</h4><p>If only 3% of cases are positive, a model that always says "negative" scores 97% accuracy and catches nothing. Accuracy counts all correct decisions equally, so on imbalanced data the majority class dominates it.</p>
<p>Instead I look at the confusion matrix and two rates. <b>Precision</b> = TP / (TP + FP): when the model says positive, how often is it right? <b>Recall</b> = TP / (TP + FN): of all real positives, how many did it find? <b>F1</b> is their harmonic mean, which is only high when both are. In our RAG, treating "should say I don't know" as the positive class: 3 of 30 questions are positive, and a bot that never abstains scores 90% accuracy on that decision with recall 0. Our v4 prompt had recall 0.67 and precision 1.00.</p>
<p>Which one to favour depends on the cost of each error. For a fraud flag that a human reviews, high recall matters. For an automatic refund, precision matters. For a support bot, a wrong confident answer is usually worse than "I don't know", so I watch recall on unanswerable questions and precision on refusals together.</p>
<h4>Common mistakes</h4><ul><li>Quoting accuracy on imbalanced data.</li><li>Mixing up precision and recall.</li><li>Not saying which class is "positive".</li></ul>` },
    { q: "Explain recall@k, MRR and nDCG. When would you use each?", l: "core",
      a: `<h4>What they are testing</h4><p>Whether you can measure retrieval on its own and know what each metric rewards.</p>
<h4>Answer</h4><p>All three need a labelled set: for each question, which chunks are relevant. <b>Recall@k</b> is the share of relevant chunks that appear in the top k results, averaged over questions. It answers "did the right chunk reach the model?", which is what matters most for RAG, because the model only sees the top k. <b>MRR</b> (mean reciprocal rank) averages 1/rank of the first relevant result: rank 1 scores 1, rank 2 scores 0.5, rank 3 scores 0.33. It rewards putting the answer first. <b>nDCG@k</b> (normalised discounted cumulative gain) gives each relevant result a gain divided by log2(rank + 1), then divides by the best possible score, so it handles several relevant chunks and graded relevance.</p>
<p>On the Riverside FC set, Module 4's full pipeline scored recall@1 0.981, recall@3 1.0, MRR 1.0; BM25 alone scored recall@3 0.963. I use recall@k with k equal to what is actually sent to the model as the gate metric, MRR or nDCG to compare rankers (for example with and without a reranker), and I always look at the failing questions, not just the average.</p>
<h4>Common mistakes</h4><ul><li>Reporting recall@10 when the model only sees 3 chunks.</li><li>Forgetting that a question with two relevant chunks cannot reach recall@1 = 1.</li><li>Measuring retrieval only through final answer quality.</li></ul>` },
    { q: "How do you know you can trust an LLM-as-a-judge?", l: "deep",
      a: `<h4>What they are testing</h4><p>Whether you treat the judge as another model that needs its own evaluation.</p>
<h4>Answer</h4><p>An LLM judge is a prompt that asks a model to grade an output, for example "does this answer give the same key facts as the reference? PASS or FAIL". It is useful for things code cannot check, such as tone or whether a paraphrase is correct. But it is a model, so it makes mistakes and has biases.</p>
<p>I measure it before trusting it. I hand-label a sample (50 to 200 items in real work), run the judge on the same items, and compute raw agreement and <b>Cohen's kappa</b>, which corrects for agreement you would get by chance: κ = (observed − chance) / (1 − chance). Most teams want κ of about 0.6 or more and, more importantly, high recall on the FAIL label, because a judge that misses failures gives false confidence. When we used Qwen2.5-0.5B as a judge on 20 Riverside answers, it agreed with my labels on 13 of 20, κ = 0.00.</p>
<p>I also test for known biases. <b>Position bias</b>: show two answers in both orders and check the verdict does not flip. Our small judge was consistent on only 0 of 6 pairs. Others: preferring longer answers, and preferring outputs from its own model family. Mitigations: a strong judge model, a reference answer in the prompt, a binary or small rubric instead of a 1–10 score, both orders for pairwise comparisons, and periodic re-checks against fresh human labels.</p>
<h4>Common mistakes</h4><ul><li>Reporting judge scores without any agreement number.</li><li>Using a 1–10 scale, which judges use inconsistently.</li><li>Using the same small model as generator and judge.</li></ul>` },
    { q: "Your new prompt scores 3 points higher on the eval set. Do you ship it?", l: "scenario",
      a: `<h4>What they are testing</h4><p>Whether you know that eval scores are measurements with noise, and how to check if a gain is real.</p>
<h4>Answer</h4><p>First I ask how many questions and how many changed outcome. A 3-point gain on 100 questions is 3 net questions; that can easily be noise. Because both prompts ran on the <b>same</b> questions, I use a paired analysis: count the questions the new prompt fixed and the ones it broke. Only those discordant questions carry information.</p>
<p>Then I put an interval on the gain. A <b>paired bootstrap</b> resamples the questions with replacement thousands of times, recomputes the gain each time, and takes the middle 95% as the confidence interval. If the interval includes 0, the data cannot rule out "no improvement". McNemar's test gives a p-value from the same fixed/broken counts. On our 30 questions, v4 beat v1 by 16.7 points: it fixed 5 questions and broke 0. The bootstrap interval was [3.3, 30.0] points, but McNemar's exact test gave p = 0.0625, just above 0.05. So even a large gain is borderline on 30 questions, and a 3-point gain (one question) would be pure noise.</p>
<p>If the result is unclear I add questions (the interval shrinks roughly with the square root of the count), look at what broke (a single broken safety case can be a blocker regardless of the average), and check cost and latency. If it is real and nothing important broke, I ship behind a flag and watch online metrics.</p>
<h4>Common mistakes</h4><ul><li>Treating every increase as an improvement.</li><li>Using an unpaired test, which wastes the fact that both versions saw the same questions.</li><li>Running many variants and shipping the luckiest one.</li></ul>` },
    { q: "How would you put LLM evals into a CI pipeline?", l: "backend",
      a: `<h4>What they are testing</h4><p>Whether you can turn evals into an engineering control that blocks bad changes, with sensible cost and flakiness handling.</p>
<h4>Answer</h4><p>I write the eval as ordinary tests. A pytest fixture runs the golden set through the system once per test session, and each test asserts one metric against a stored baseline: retrieval hits, answer correctness, and "never answers unanswerable questions". The baseline is a JSON file in the repo, updated deliberately in a reviewed pull request when a change is accepted. A small tolerance (we allow 2 of 30 questions) absorbs harmless flips; a hard rule with zero tolerance protects critical behaviour like refusals.</p>
<p>When I set <code>RAG_TOP_K=1</code> on our system, a one-character config change, the gate failed: test_answer_correctness failed with 19/30 correct against a baseline of 24, while the retrieval and refusal tests still passed. With the normal config all 3 tests passed in 133 seconds on a CPU.</p>
<p>Practicalities: run a fast subset on every pull request and the full set nightly or before release; fix temperature to 0 or run several samples and use the mean; cache model calls keyed by prompt hash to save cost; print the failing question IDs and answers in the assertion message so the developer can act; and store every run's results as a build artefact so trends are visible. I also split the set into a regression suite (what the accepted version passes, gated at 100%) and a capability suite (what it cannot do yet, tracked, not gated); capability items graduate once they pass reliably.</p>
<h4>Common mistakes</h4><ul><li>Gates with thresholds nobody can explain, so people raise them until they pass.</li><li>Tests that call a paid API with no cache and no budget.</li><li>Only an aggregate score, so a broken safety case hides inside a stable average.</li></ul>` },
    { q: "What would you trace and monitor for an LLM application in production?", l: "system design",
      a: `<h4>What they are testing</h4><p>Whether you know that offline evals are not enough, and what observability means for a pipeline with model calls.</p>
<h4>Answer</h4><p>Every request gets a <b>trace</b>: a tree of timed <b>spans</b>, one per step. For RAG that is the request, keyword search, vector search, reranking and the model call. I use OpenTelemetry so traces go to any backend. On each span I record what I need to debug: chunk IDs and scores on retrieval, and on the model call the model name, input and output token counts (OpenTelemetry's GenAI conventions name these <code>gen_ai.usage.input_tokens</code> and <code>gen_ai.usage.output_tokens</code>). In our traced Riverside request, the model call took 7,009 ms of the 8,508 ms total.</p>
<p>From traces I build dashboards and alerts: latency p50/p95 per step, tokens and cost per request, error and timeout rates, abstention rate, retrieval top-score distribution (a drop suggests new kinds of questions or a broken index), and user feedback such as thumbs-down rate. I sample a fraction of real traffic for online evaluation (an LLM judge or human review) and feed failures back into the golden set.</p>
<p>Privacy matters: prompts and answers can contain personal data, so I record content only where policy allows, redact it, and limit retention.</p>
<h4>Common mistakes</h4><ul><li>Logging only the final answer, so you cannot tell which step failed.</li><li>Monitoring averages instead of percentiles.</li><li>Storing full prompts with personal data without a retention policy.</li></ul>` },
    { q: "What are faithfulness, answer relevance and context precision?", l: "core",
      a: `<h4>What they are testing</h4><p>Whether you know the standard RAG-specific metrics and what failure each one catches.</p>
<h4>Answer</h4><p>They split "is the answer good?" into checks tied to each part of the pipeline. <b>Context precision</b> asks whether the retrieved chunks are relevant, and whether relevant ones are ranked first; low precision means the model is reading noise. <b>Context recall</b> asks whether everything needed was retrieved (recall@k when you have labels). <b>Faithfulness</b> asks whether every claim in the answer is supported by the retrieved context; an unfaithful answer is a hallucination even if it happens to be true. <b>Answer relevance</b> asks whether the answer addresses the question at all.</p>
<p>On our system, 23 of 30 v4 answers were faithful by my hand labels, and on average 34% of the 3 chunks sent to the model were the labelled gold chunk, which is expected: we send 3 chunks and most questions need one.</p>
<p>Libraries such as Ragas compute these with an LLM judge (for example by splitting the answer into claims and checking each against the context). That makes them convenient but brings back the judge-trust problem, so I validate them on a labelled sample first.</p>
<h4>Common mistakes</h4><ul><li>Confusing faithfulness (supported by context) with correctness (true).</li><li>Treating low context precision as a failure when you deliberately send extra chunks.</li><li>Using these scores without checking the judge behind them.</li></ul>` },
    { q: "Offline evals pass, but users say the bot got worse. What do you do?", l: "scenario",
      a: `<h4>What they are testing</h4><p>Whether you understand the gap between a fixed test set and live traffic, and can debug it methodically.</p>
<h4>Answer</h4><p>A passing offline eval only proves the system still handles the questions in the set. Users may be asking new things, the documents may have changed, or a dependency (model version, embedding model, index) may differ between test and production.</p>
<p>I start from data, not opinions. I pull traces for the complaints and a random sample of recent traffic, and compare with the eval set: are there new topics? Has the retrieval top-score distribution dropped? Is the abstention rate up? I check what changed and when: deploys, prompt versions, model version, document updates. Then I label 30 to 50 failing real requests, classify each as a retrieval miss or a generation miss using the retrieved chunk IDs in the trace, and fix the larger group.</p>
<p>Finally I close the loop: the failing real questions go into the golden set (so the gate would now catch them), and I add an online signal, such as sampled LLM-judge scores or the thumbs-down rate per day, with an alert, so the next drift is caught by monitoring rather than by users.</p>
<h4>Common mistakes</h4><ul><li>Assuming the eval set is wrong and ignoring users, or the reverse.</li><li>Fixing individual complaints without measuring the pattern.</li><li>Not adding the new failures to the test set.</li></ul>` },
    { q: "How do you decide what to evaluate in an LLM application? Walk me through error analysis.", l: "deep",
      a: `<h4>What they are testing</h4><p>Whether you start from real failures or from a generic metric list, and whether you know a concrete method with a stopping rule.</p>
<h4>Answer</h4><p>I start with <b>error analysis</b> on real traces from the current system, before writing new evaluators. First, <b>open coding</b>: I read each trace (input, retrieved context, tool calls, output) and write one plain note on the first thing that went wrong, such as "says yes to cash; the chunk says cashless". I read passing traces too, because scorers miss things. Second, <b>axial coding</b>: I group the notes into a small failure taxonomy and name each group. Third, I <b>count</b>. Fourth, I keep reading new traces until new categories stop appearing (<b>saturation</b>).</p>
<p>On our RAG bot, 54 traces gave 17 failures in 4 categories: flips a negative (8), mixes up two entities (3), skips arithmetic (3), answers a staff-only question with a fact borrowed from an unrelated chunk (3). The first 30 traces produced all four; 24 more added none. Reading also found a failure the substring scorer passed.</p>
<p>The top category becomes a targeted, binary check, in code where possible: on the 10 questions whose true answer is no, the bot opened with No only twice. Then I change one thing and judge it on both the targeted check and the full set. Our first prompt fix raised the check from 2/10 to 5/10 but dropped the full set from 38/54 to 27/54, so it did not ship. After that, eval-driven development covers these known failure types, and I repeat the analysis after major changes and on a weekly sample of production traces.</p>
<h4>Common mistakes</h4><ul><li>Starting from generic metrics (helpfulness, ROUGE) instead of the system's actual failures.</li><li>Putting notes straight into predefined categories, so new failure types are never seen.</li><li>Letting an LLM write the notes, so nobody actually read the traces.</li><li>Measuring a fix only on the targeted check and missing what it broke.</li></ul>`,
      follow: ["How many traces? → Until saturation; often 50 to 100 for a first pass, then a weekly sample.", "Who labels? → One domain expert owns the labels; a second person labels a sample to check agreement."] },
    { q: "How would you detect hallucinations in production when there is no reference answer?", l: "deep",
      a: `<h4>What they are testing</h4><p>Whether you know automatic, reference-free checks, what each catches and misses, and that a detector needs validating like any judge.</p>
<h4>Answer</h4><p>First I narrow the problem: for RAG, a hallucination is a claim the retrieved context does not support, so I have something to check against. I split the answer into claims and run an <b>NLI model</b> (a small classifier that says whether a premise entails, contradicts or is neutral to a hypothesis) with each retrieved chunk as premise. A claim no chunk entails is flagged. It is cheap enough to run on every request. Its known gaps: it misses inverted rules that reuse the source's words, and it flags honest abstentions, so I skip those.</p>
<p>When there is no context, I use <b>sampling consistency</b> (SelfCheckGPT): sample the answer several more times at a moderate temperature and check whether the key fact agrees. An invented gate time scatters across samples (3 hours, 90 minutes, 2 hours); a known fact does not. It costs N extra generations and misses errors the model makes consistently, such as a confident wrong "Yes".</p>
<p>A third option is an LLM judge asked "is every claim supported by this context?". Whichever I use, I measure it against hand-labelled faithfulness on a sample (precision and recall of the detector, or TPR and TNR) before alerting on it, and I track the flagged rate over time rather than trusting single verdicts.</p>
<h4>Common mistakes</h4><ul><li>Treating "consistent" as "correct".</li><li>Running a detector without ever measuring its error rates.</li><li>Flagging every "I don't know" as a hallucination.</li></ul>` },
    { q: "Why not just use BLEU or ROUGE to evaluate an LLM's answers?", l: "core",
      a: `<h4>What they are testing</h4><p>Whether you know what overlap metrics measure and why that is the wrong thing for most LLM outputs.</p>
<h4>Answer</h4><p>BLEU counts shared 1- to 4-word sequences with a brevity penalty; ROUGE-L uses the longest common subsequence of words. Both measure how much the wording overlaps a reference, not whether the answer is true. For short factual answers one word decides correctness. On our Riverside set, the wrong answer "Captain Leo Marsh scored Hartley Town's goal in the 88th minute" (truth: Owen Pratt, 23rd minute) scored ROUGE-L 0.70 and BLEU 0.57, higher than the correct abstention "No, there is no information provided about a museum tour" (0.27 and 0.18). No threshold separated right from wrong answers.</p>
<p>Embedding similarity or BERTScore handle paraphrases better, but "yes, cash is accepted" and "no, cash is not accepted" are still close, and a correct refusal looks unlike the question. I use these metrics for translation or summaries with several references, or as a cheap trend line, and use key-fact checks, code checks and a validated judge for pass/fail decisions.</p>
<h4>Common mistakes</h4><ul><li>Reporting ROUGE as "accuracy".</li><li>Assuming embedding similarity measures correctness.</li><li>Not checking the metric against human labels.</li></ul>` },
    { q: "How would you evaluate a multi-turn support chatbot or agent?", l: "system design",
      a: `<h4>What they are testing</h4><p>Whether you can evaluate behaviour that unfolds over turns, where a fixed input list does not work.</p>
<h4>Answer</h4><p>I use a <b>simulated user</b>: a second model given a persona and a hidden goal ("move booking RB-407 to P3, then change your mind and keep P1; give details only when asked"). It talks to the bot for up to a fixed number of turns. Afterwards code checks the <b>end state</b> (the booking database), not the wording, and a conversation that hits the turn limit fails. I add rule checks on the trace too: did it confirm before writing, did it apply the 48-hour rule?</p>
<p>Because the simulator samples, I run each persona several times and report pass^k (passed every time), not just the average. In a harness run with scripted fakes, single runs passed 14 of 15, yet pass^3 was 4 of 5 personas, and a second bug only appeared at 10 seeds, because only some samples took the path where the user gives everything in one message. So I vary personas and seeds, keep every failing conversation as a fixed replay test, and read a sample of simulator transcripts to check the simulator itself behaves like a user.</p>
<p>In production I add conversation-level signals from traces: turns to resolution, hand-offs to a human, and users repeating themselves.</p>
<h4>Common mistakes</h4><ul><li>Scoring each turn in isolation.</li><li>Judging the transcript's tone instead of checking the end state.</li><li>One run per persona.</li></ul>` },
    { q: "Your LLM judge says 78% of production answers pass. What number do you report?", l: "scenario",
      a: `<h4>What they are testing</h4><p>Whether you treat a judge's output as a noisy measurement and know how to correct and qualify it.</p>
<h4>Answer</h4><p>Not 78% as it stands. I first need the judge's error rates on human labels it was not tuned on: I split my labels into train (examples in the judge prompt), dev (for improving the prompt) and test (scored once). On the test split I measure the TPR (share of human-PASS answers the judge passes) and TNR (share of human-FAIL answers it fails). Then the true pass rate is θ = (p_obs + TNR − 1) / (TPR + TNR − 1).</p>
<p>With a sample judge at TPR 0.94 and TNR 0.75 on 25 test labels, 78% becomes 76.7%, and a bootstrap that resamples both the test labels and the production verdicts gives a 95% interval of about 0.50 to 0.96. So I would report "about 77%, but we cannot rule out anything from 50% to 96% until we label more", and label more. If TPR + TNR − 1 is near 0, as with a tiny judge that always says PASS, the judge carries no information and no correction is possible.</p>
<h4>Common mistakes</h4><ul><li>Reporting the raw judge rate.</li><li>Measuring TPR and TNR on the same labels used to write the prompt.</li><li>Ignoring the uncertainty from a small label set.</li></ul>` },
    { q: "How would you evaluate an agent's tool calls?", l: "deep",
      a: `<h4>What they are testing</h4><p>Whether you can score the steps of an agent, not just its final answer, and know the metrics by name.</p>
<h4>Answer</h4><p>First the end state: after the run, code checks the system (was booking 1234 refunded once, for £35?). Then the steps, against a list of expected calls stored with each task. I score <b>tool selection</b> (right tool names), <b>argument accuracy</b> (right tool and right arguments), and <b>tool-call precision and recall</b>: precision is correct calls over calls made, recall is correct calls over expected calls, with F1 combining them. Scoring names and full calls separately splits the errors: on six sample traces, name recall was 0.80 but full recall 0.40, so the agent mostly chose the right tool and got the arguments wrong, such as HOSP-GOLD-26 becoming ST-2026-GOLD.</p>
<p>I also check that every call's arguments parse as JSON with the required fields, and for generated SQL or code I run it and compare results, because two different queries can return the same rows. The task set is balanced: it includes requests that must <i>not</i> call a tool, so over-triggering shows up. Read-only lookups are allowed extras; unexpected calls that change data are failures. Because agents sample, I run each task several times and report pass^k.</p>
<h4>Common mistakes</h4><ul><li>Judging only the final text.</li><li>Comparing generated SQL as text instead of running it.</li><li>Penalising a harmless extra lookup the same as an unapproved refund.</li></ul>` }
  ],
  resources: [
    { t: "Hamel Husain and Shreya Shankar: LLM Evals FAQ", n: "Practitioner guide to error analysis (open coding, axial coding, saturation), binary checks per failure mode and judge validation; the method in lesson 10.", u: "https://hamel.dev/blog/posts/evals-faq/" },
    { t: "Anthropic: Demystifying evals for AI agents", n: "Code, model and human graders, tasks and trials, and capability versus regression suites for agent evals.", u: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents" },
    { t: "OpenTelemetry Python documentation", n: "Official guide to the tracer provider, spans, attributes and exporters used in lesson 8.", u: "https://opentelemetry.io/docs/languages/python/" },
    { t: "OpenTelemetry semantic conventions for generative AI", n: "The standard attribute names for LLM calls, such as gen_ai.request.model and gen_ai.usage.input_tokens.", u: "https://opentelemetry.io/docs/specs/semconv/gen-ai/" },
    { t: "pytest documentation", n: "Fixtures, scopes and assertions used to build the eval gate in lesson 7.", u: "https://docs.pytest.org/" },
    { t: "scikit-learn: cohen_kappa_score", n: "The function used to compute judge agreement in lesson 5, with its definition.", u: "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.cohen_kappa_score.html" },
    { t: "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena (Zheng et al., 2023)", n: "The study that measured position, verbosity and self-preference bias in LLM judges.", u: "https://arxiv.org/abs/2306.05685" },
    { t: "OpenAI: Evaluation best practices", n: "Standard metrics (BLEU, ROUGE, similarity) versus task-specific evals, and evals per architecture (single agent, multi-agent, workflows).", u: "https://developers.openai.com/api/docs/guides/evaluation-best-practices" },
    { t: "Eugene Yan: Evaluating the effectiveness of LLM-evaluators", n: "Direct, pairwise and reference-based judges, measuring them with kappa and precision/recall, and their known biases.", u: "https://eugeneyan.com/writing/llm-evaluators/" },
    { t: "Who Validates the Validators? (Shankar et al., 2024)", n: "The study that found graders' criteria drift as they see more outputs; behind lesson 5's labelling process.", u: "https://arxiv.org/abs/2404.12272" },
    { t: "SelfCheckGPT (Manakul et al., 2023)", n: "Reference-free hallucination detection by checking consistency across sampled answers.", u: "https://arxiv.org/abs/2303.08896" },
    { t: "cross-encoder/nli-deberta-v3-small model card", n: "The small NLI model in lesson 9's entailment check, with its label order (contradiction, entailment, neutral).", u: "https://huggingface.co/cross-encoder/nli-deberta-v3-small" },
    { t: "τ-bench (Yao et al., 2024)", n: "Benchmark for tool-using agents in conversations with a simulated user, end-state checks and pass^k.", u: "https://arxiv.org/abs/2406.12045" },
    { t: "Inspect AI documentation", n: "Tasks, solvers, scorers, the log viewer and the mockllm provider used in lesson 9's framework run.", u: "https://inspect.aisi.org.uk/" },
    { t: "promptfoo documentation", n: "YAML-configured prompt and model tests with assertions, runnable in CI.", u: "https://www.promptfoo.dev/docs/intro/" },
    { t: "ROUGE: A package for automatic evaluation of summaries (Lin, 2004)", n: "The original definition of ROUGE-L via the longest common subsequence, used in lesson 3.", u: "https://aclanthology.org/W04-1013/" },
    { t: "Ragas documentation", n: "An open-source library that computes faithfulness, context precision and related RAG metrics with an LLM judge.", u: "https://docs.ragas.io/" },
    { t: "Replacing Judges with Juries: PoLL (Verga et al., 2024)", n: "A panel of smaller judges from different model families matched or beat a single large judge at lower cost; behind lesson 5's panel section.", u: "https://arxiv.org/abs/2404.18796" },
    { t: "G-Eval (Liu et al., 2023)", n: "A judge that writes evaluation steps, fills a score form and weights the score by token probabilities.", u: "https://arxiv.org/abs/2303.16634" },
    { t: "OpenAI Cookbook: Using logprobs", n: "How to request token log probabilities and use them as confidence scores, as in lesson 5's judge_logprobs.py.", u: "https://cookbook.openai.com/examples/using_logprobs" },
    { t: "scikit-learn: KMeans and TfidfVectorizer", n: "The clustering and word-vector tools in lesson 8's topic-drift check.", u: "https://scikit-learn.org/stable/modules/clustering.html#k-means" }
  ]
});
