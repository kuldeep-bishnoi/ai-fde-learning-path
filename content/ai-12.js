window.MODULES = window.MODULES || [];
window.MODULES.push({
  id: "ai-12",
  track: "ai",
  num: "Module 12",
  title: "Classic ML & deep learning for AI engineers",
  time: "3–4 weeks",
  lede: "The machine learning underneath every AI system: from a straight line fitted to match attendance to a convolutional network reading handwritten digits. Every lesson trains real, tiny models on CPU, on synthetic Riverside FC data with a known hidden rule, so you see what the model should find, what it actually finds, and why. It ends with the question interviewers love: when does a small trained model beat an LLM?",
  tools: ["scikit-learn", "PyTorch", "NumPy", "Linear and logistic regression", "Gradient descent", "Decision trees", "Random forests and gradient boosting", "Cross-validation", "Precision, recall, ROC and PR AUC", "Calibration", "k-means and PCA", "Backpropagation", "CNNs and GRUs", "Matrix factorisation", "Drift monitoring (PSI)"],
  why: `<p>Almost every AI engineer loop has a machine-learning fundamentals round: "explain the bias–variance trade-off", "why is accuracy misleading here?", "how would you handle 1% fraud?", "walk me through backprop". Candidates who only know LLM APIs stall there. And at work the same knowledge decides real designs: a fraud score, a churn model, a ticket router or a reranker is often a small trained model that is cheaper, faster and easier to evaluate than an LLM call.</p>
<p>It also explains the LLM world. Transformers are trained with the same gradient descent, the same cross-entropy loss, the same tricks against overfitting and the same evaluation discipline as the small models here. Embeddings are learned representations; fine-tuning is training; calibration and thresholds are what turn any model's score into a decision.</p>
<p>This module trains every model for real, in seconds, on synthetic data whose hidden rule you know. You will see accuracy beat a baseline by 1.4 points while being nearly useless, a leaked column fake an AUC of 0.905, logistic regression beat gradient boosting on one dataset and lose badly on another, a learning rate of 1.05 explode, and a convolutional network survive a one-pixel shift that breaks a plain network.</p>`,
  examples: [
    { tag: "Trust and safety", t: "Airbnb: a fine-tuned small classifier against frontier models", b: `<p>Airbnb benchmarked classifiers for a content policy that gates publication within 200 ms (AI Module 10, lesson 25). Its fine-tuned small model reached a max F1 of 0.902 against 0.884 for the best frontier model on a concise prompt, at a 35 ms median latency, with the frontier APIs costing roughly 77 to 174 times as much (read from the post's charts). High volume, a tight latency budget and labelled data are exactly where lesson 16's decision lands on a trained model.</p>` },
    { tag: "Support", t: "Intercom Fin: training its own reranker", b: `<p>Intercom replaced a commercial reranker inside its Fin support agent with its own model (AI Module 10, lesson 15), trained on pairs labelled by an LLM, and reported reranking cost down 80% with P50 latency unchanged. The pattern is classic ML: define the target, label at scale, train a small model, prove it is better offline before switching.</p>` },
    { tag: "Operations", t: "Meta: ranking likely root causes", b: `<p>Meta's incident tooling (AI Module 10, lesson 20) narrows thousands of recent code changes with heuristics, then ranks the rest so responders see five candidates; the post reports the true cause in the top 5 for 42% of historical web investigations. Ranking, top-k review and measuring the share caught are the same ideas lesson 9 applies to fraud.</p>` },
    { tag: "Counterexample", t: "Uber: when the small model lost", b: `<p>Uber's invoice pipeline (AI Module 10, lesson 2) tried a fine-tuned Flan-T5 and moved to an off-the-shelf large model. Small trained models are not always the answer: when inputs vary widely and the task needs broad reading ability, a large pre-trained model can win. Lesson 16 shows how to decide with numbers rather than taste.</p>` }
  ],
  checklist: [
    "Explain the train / validation / test split and find a leaked feature from its suspicious coefficient",
    "Implement gradient descent for linear regression and show what too large a learning rate does",
    "Choose a classification threshold from the confusion matrix and the cost of each error",
    "Explain ROC AUC vs PR AUC, and why accuracy fails on imbalanced data",
    "Diagnose overfitting from train and validation curves, and fix it with regularisation or more data",
    "Compute a Gini split by hand and explain why a tree with 1,105 leaves overfits",
    "Say when gradient boosting beats logistic regression, and show a dataset where it loses",
    "Build a scikit-learn Pipeline that scales, encodes and imputes without leaking",
    "Cluster customers with k-means, pick k with silhouette, and explain why scaling changed the answer",
    "Write backpropagation for a two-layer network in NumPy and verify it with a gradient check",
    "Train a PyTorch network and explain the effect of optimiser, learning rate, dropout, initialisation and batch norm",
    "Decide between a trained classifier and an LLM for a task, with accuracy, latency and cost numbers"
  ],
  project: { t: "A model that earns its place next to an LLM", b: `<p>Pick one prediction problem from your own work or this module's datasets (no-shows, fraud, ticket routing, upsell). Build a baseline, a linear model and a gradient-boosted model in a scikit-learn Pipeline; evaluate with cross-validation and a held-out test set; choose a threshold from the cost of each error; calibrate the scores; and compare against an LLM approach on the same test set (sample outputs are fine if you cannot call one), including latency and cost per 1,000 predictions.</p><p><b>Done when:</b> the repository trains in one command, reports test metrics with a confidence interval, shows the confusion matrix at your chosen threshold, includes a drift check (PSI on the top features) with an alert threshold, and has a one-page write-up that says which approach you would ship and why, with the numbers.</p>` },
  lessons: [
{
  t: "What machine learning is: learning a rule from examples",
  zero: `<p>In AI Module 10, lesson 25 you saw Airbnb swap frontier-model calls for small trained classifiers. This module teaches those small models from zero. Riverside FC, a fictional club, sells match tickets, and some fans book and never come. Here are the first five rows of its booking table (synthetic data generated for the course, with a known hidden rule):</p>
<div class="tbl"><table><thead><tr><th>days ahead</th><th>price tier</th><th>season ticket</th><th>km</th><th>rain</th><th>past no-shows</th><th>app 7d</th><th>kickoff</th><th>payment</th><th>no_show</th></tr></thead><tbody>
<tr><td>11</td><td>2</td><td>0</td><td>10.2</td><td>1</td><td>1</td><td>1</td><td>15</td><td>upi</td><td>0</td></tr>
<tr><td>16</td><td>1</td><td>0</td><td>3.6</td><td>0</td><td>0</td><td>1</td><td>19</td><td>upi</td><td>0</td></tr>
<tr><td>6</td><td>1</td><td>0</td><td>4.7</td><td>0</td><td>0</td><td>0</td><td>17</td><td>upi</td><td>0</td></tr>
<tr><td>24</td><td>2</td><td>0</td><td>20.5</td><td>0</td><td>0</td><td>1</td><td>17</td><td>upi</td><td><b>1</b></td></tr>
<tr><td>5</td><td>2</td><td>1</td><td>19.2</td><td>0</td><td>0</td><td>0</td><td>19</td><td>upi</td><td><b>1</b></td></tr>
</tbody></table></div>
<p>The last column is what we want to predict: 1 means the seat stayed empty. Of 6,000 bookings, 18.7% are no-shows. Nobody wrote a rule. A few lines of scikit-learn read 4,500 rows and <b>learned</b> one in 4.4 ms (real run). Then it saw a booking it had never met: 8 days ahead, tier 2, 11 km, cash. Its answer: a 12.2% chance of a no-show. The fan came.</p>
<p>On 1,500 unseen bookings it was right 82.7% of the time. Guessing "everyone comes" is right 81.3% of the time. Measuring that gap honestly is half of this module.</p>
<p><b>Machine learning</b> means a program learns its rule from examples instead of a person writing it. The learned rule is the <b>model</b>.</p>`,
  fig: {
    svg: `<svg viewBox="0 0 720 440" role="img" aria-label="The machine learning loop on 6,000 real no-show rows: data, split, train, predict, evaluate, with the learned weights, one test fan, accuracy and AUC"><g data-s="1"><rect class="n" x="16" y="40" width="116" height="64" rx="8"/><use href="#i-db" x="23" y="59" width="26" height="26" class="ico"/><text class="t-l" x="89" y="78" text-anchor="middle">Data</text><text class="t-n" x="74" y="124" text-anchor="middle">6,000 bookings</text><text class="t-n" x="74" y="140" text-anchor="middle">18.7% no-show</text></g><g data-s="2"><path class="ar" d="M135 72 L156 72"/><rect class="n" x="160" y="40" width="116" height="64" rx="8"/><use href="#i-stack" x="167" y="59" width="26" height="26" class="ico"/><text class="t-l" x="233" y="78" text-anchor="middle">Split</text><text class="t-n" x="218" y="124" text-anchor="middle">4,500 train</text><text class="t-n" x="218" y="140" text-anchor="middle">1,500 test</text></g><g data-s="3"><path class="ar" d="M279 72 L300 72"/><rect class="n-ai" x="304" y="40" width="116" height="64" rx="8"/><use href="#i-chip" x="311" y="59" width="26" height="26" class="ico-ai"/><text class="t-l" x="377" y="78" text-anchor="middle">Train</text><text class="t-n" x="362" y="124" text-anchor="middle">11 weights</text><text class="t-n" x="362" y="140" text-anchor="middle">fit 4.4 ms</text><text class="t-b" x="16" y="206">What it learned</text><text class="t-s" x="16" y="222">weight per 1 std of each column</text><text class="t-s" x="20" y="246">season ticket</text><rect class="bar-ok" x="118" y="235" width="100.8" height="14"/><text class="t-m" x="223.8" y="246">−0.504</text><text class="t-s" x="20" y="270">price tier</text><rect class="bar-ok" x="118" y="259" width="63.4" height="14"/><text class="t-m" x="186.4" y="270">−0.317</text><text class="t-s" x="20" y="294">app opened 7d</text><rect class="bar-ok" x="118" y="283" width="57.2" height="14"/><text class="t-m" x="180.2" y="294">−0.286</text><text class="t-s" x="20" y="318">rain</text><rect class="bar-warn" x="118" y="307" width="78.4" height="14"/><text class="t-m" x="201.4" y="318">+0.392</text><text class="t-s" x="20" y="342">past no-shows</text><rect class="bar-warn" x="118" y="331" width="67.8" height="14"/><text class="t-m" x="190.8" y="342">+0.339</text><text class="t-s" x="20" y="366">days ahead</text><rect class="bar-warn" x="118" y="355" width="53.2" height="14"/><text class="t-m" x="176.2" y="366">+0.266</text><text class="t-s" x="16" y="392">green: more likely to come</text><text class="t-s" x="16" y="408">red: more likely to miss</text></g><g data-s="4"><path class="ar" d="M423 72 L444 72"/><rect class="n" x="448" y="40" width="116" height="64" rx="8"/><use href="#i-gear" x="455" y="59" width="26" height="26" class="ico"/><text class="t-l" x="521" y="78" text-anchor="middle">Predict</text><text class="t-n" x="506" y="124" text-anchor="middle">P(no-show)</text><text class="t-n" x="506" y="140" text-anchor="middle">for each fan</text><rect class="n" x="290" y="192" width="180" height="118" rx="8"/><use href="#i-person" x="298" y="200" width="28" height="28" class="ico"/><text class="t-b" x="336" y="220">Test fan #0</text><text class="t-m" x="300" y="246">8 days ahead, tier 2</text><text class="t-m" x="300" y="264">11 km, no rain, cash</text><text class="t-m" x="300" y="282">app opened: yes</text><text class="t-m" x="300" y="300">kickoff 19:00</text><path class="ar" d="M380 314 L380 338"/><rect class="n-ok" x="290" y="342" width="180" height="78" rx="8"/><text class="t-l" x="380" y="368" text-anchor="middle">p = 0.122</text><text class="t-s" x="380" y="388" text-anchor="middle">below 0.5 → shows up</text><text class="t-s" x="380" y="408" text-anchor="middle">truth: showed up ✓</text></g><g data-s="5"><path class="ar" d="M567 72 L588 72"/><rect class="n" x="592" y="40" width="116" height="64" rx="8"/><use href="#i-check" x="599" y="59" width="26" height="26" class="ico"/><text class="t-l" x="665" y="78" text-anchor="middle">Evaluate</text><text class="t-n" x="650" y="124" text-anchor="middle">1,500 fans</text><text class="t-n" x="650" y="140" text-anchor="middle">never seen</text><text class="t-b" x="496" y="206">Accuracy on 1,500</text><text class="t-s" x="500" y="228">always say 'shows up'</text><rect class="n-fde" x="500" y="234" width="154.47" height="16" rx="2"/><text class="t-n" x="659.47" y="247">81.3%</text><text class="t-s" x="500" y="270">the model</text><rect class="bar-ai" x="500" y="276" width="157.13" height="16"/><text class="t-n" x="662.13" y="289">82.7%</text></g><g data-s="6"><text class="t-b" x="496" y="324">AUC (ranking quality)</text><text class="t-s" x="500" y="346">coin flip</text><rect class="n-fde" x="500" y="351" width="95" height="12" rx="2"/><text class="t-n" x="600" y="362">0.50</text><text class="t-s" x="500" y="378">the model</text><rect class="bar-ai" x="500" y="383" width="134.9" height="12"/><text class="t-n" x="639.9" y="394">0.71</text><text class="t-s" x="500" y="410">hidden rule, no noise</text><rect class="bar-ok" x="500" y="415" width="137.18" height="12"/><text class="t-n" x="642.18" y="426">0.722</text></g><g data-s="7"><rect class="n-fde" x="16" y="150" width="116" height="24" rx="6"/><text class="t-s" x="74" y="166" text-anchor="middle">L2, L8, L10</text><rect class="n-fde" x="160" y="150" width="116" height="24" rx="6"/><text class="t-s" x="218" y="166" text-anchor="middle">L2, L11</text><rect class="n-fde" x="304" y="150" width="116" height="24" rx="6"/><text class="t-s" x="362" y="166" text-anchor="middle">L3, L5–7, L12–15</text><rect class="n-fde" x="448" y="150" width="116" height="24" rx="6"/><text class="t-s" x="506" y="166" text-anchor="middle">L4, L9</text><rect class="n-fde" x="592" y="150" width="116" height="24" rx="6"/><text class="t-s" x="650" y="166" text-anchor="middle">L4, L9, L11, L16</text></g></svg>`,
    steps: [
      "The data: 6,000 Riverside FC bookings (synthetic, generated for the course with a known hidden rule). 18.7% of them were no-shows.",
      "Split: 4,500 rows to learn from, 1,500 rows locked away as a test set. Both keep the same 18.7% no-show rate.",
      "Train: logistic regression learns 11 weights in 4.4 ms. Season-ticket holders (-0.504) tend to come; rain (+0.392) and past no-shows (+0.339) push towards an empty seat.",
      "Predict: test fan #0, never seen in training: 8 days ahead, tier 2, 11 km, dry, paying cash, used the app. The model says p = 0.122, below 0.5, so 'shows up'. The fan did show up.",
      "Evaluate on all 1,500 test fans: 82.7% correct. But always answering 'shows up' already scores 81.3%. Accuracy alone flatters this model.",
      "AUC asks a better question: pick one no-show and one fan who came; how often does the model give the no-show the higher score? 0.71. A coin scores 0.50. The hidden rule itself, without its noise, scores only 0.722.",
      "Each step of the loop has its own lessons. Lessons 2 to 16 open them one at a time."
    ],
    cap: "The whole module on one page: real no-show rows go through split, train, predict and evaluate. Every number is from a real run."
  },
  how: `<p>Every supervised machine learning project runs the same five steps. Here they are on the no-show data, with the words you will meet all module.</p>
<ol>
<li><b>Data.</b> Each row is an <b>example</b>. The columns that describe it are <b>features</b> (the inputs). The column to predict is the <b>label</b> (also called the target). A model only does arithmetic, so text becomes numbers: <code>payment</code> becomes three 0/1 columns, <code>pay_upi</code>, <code>pay_card</code>, <code>pay_cash</code> (called one-hot encoding; lesson 8). That gives 11 numbers per booking.</li>
<li><b>Split.</b> Put 4,500 rows in a <b>training set</b> and 1,500 in a <b>test set</b>. The model never sees the test rows while learning, so its score there estimates how it will do on next week's bookings. The split is <b>stratified</b>: both parts keep 18.7% no-shows.</li>
<li><b>Train.</b> First each column is <b>standardised</b>: subtract its mean, divide by its standard deviation (std), so every column is on the same scale. Then <b>logistic regression</b> (lesson 4) learns one weight per column plus an intercept. <b>Training</b> means choosing those 12 numbers so the predictions match the training labels as closely as possible.</li>
<li><b>Predict.</b> For a new booking the model adds up weight × value and squashes the sum into a probability between 0 and 1.</li>
<li><b>Evaluate.</b> Compare predictions with the true labels on the test set, and compare the score with a <b>baseline</b>: the simplest possible guess.</li>
</ol>
<div class="formula">z = intercept + w1·x1 + w2·x2 + … + w11·x11<br>p = 1 / (1 + e^(−z))</div>
<div class="worked"><b>Worked example: test fan #0.</b> Intercept −1.699. Each column adds weight × (how far this fan is from the average fan, in std): paying cash +0.357, no season ticket +0.260, used the app −0.265, dry day −0.228, no past no-shows −0.215, the rest small. Total z = −1.978. Then p = 1 / (1 + e^1.978) = 0.122. That is below the 0.5 <b>threshold</b> (the cut-off for saying yes), so the prediction is "shows up". Correct.</div>
<p><b>Accuracy</b> is the share of correct predictions. At 0.5 the model flags 46 fans: 33 real no-shows and 13 who came. It misses 247 no-shows and correctly clears 1,207 fans.</p>
<div class="formula">model accuracy = (33 + 1,207) / 1,500 = 82.7%<br>baseline "everyone shows up" = 1,220 / 1,500 = 81.3%</div>
<p><b>What should it have found?</b> Because the data is synthetic, we know the hidden rule in <code>data.py</code>. Booking further ahead, rain, distance, past no-shows, a 21:00 kickoff and paying cash raise the risk; a higher price tier, a season ticket and recent app use lower it. Every learned weight has the right sign. Two parts it cannot see: rain hurts far-away fans more (an interaction), and only the 21:00 kickoff matters, while the model treats kickoff hour as a straight line (weight +0.087).</p>`,
  deep: `<h4>Kinds of machine learning</h4>
<p><b>Supervised</b> learning has labels. It is <b>classification</b> when the label is a category (no-show or not) and <b>regression</b> when it is a number (attendance, lesson 3). <b>Unsupervised</b> learning has no labels and finds structure, such as fan segments (lesson 10). <b>Self-supervised</b> learning makes labels from the data itself, for example "predict the next word". That is how LLMs are pre-trained (AI Module 3). <b>Reinforcement learning</b> learns from rewards for actions and is used in LLM post-training.</p>
<h4>Why 0.71 is close to the best possible here</h4>
<p>A model is useful only if it <b>generalises</b>: it works on rows it has not seen. No model can beat the noise in the labels. The hidden rule adds a random term to each fan, then flips a weighted coin. In an extra real run (<code>ml/extra/a/l1_rows.py</code>) we scored the test fans with the hidden rule itself, minus the noise. Its AUC is 0.722 and its accuracy 82.5%. Our 12-number model gets 0.71. The floor of unavoidable error is called the <b>Bayes error</b>. More model power cannot buy much here; better features could.</p>
<h4>The module map</h4>
<div class="tbl"><table><thead><tr><th>Lesson</th><th>One real result you will see</th></tr></thead><tbody>
<tr><td>2. Honest splits</td><td>a leaked column lifts AUC from 0.71 to a fake 0.905</td></tr>
<tr><td>3. Linear regression, gradient descent</td><td>attendance missed by 1,645 fans vs 3,663 for guessing the average</td></tr>
<tr><td>4. Logistic regression, metrics</td><td>threshold 0.2 catches 169 of 280 no-shows; 0.5 catches 33</td></tr>
<tr><td>5. Overfitting, regularisation</td><td>a degree-15 curve: train error 1,173, validation 1,603</td></tr>
<tr><td>6. Decision trees</td><td>Gini impurity 0.469 drops to 0.188 after one split</td></tr>
<tr><td>7. Forests and boosting</td><td>trees win on upsell (AUC 0.885 vs 0.788) and lose on no-show</td></tr>
<tr><td>8. Feature engineering</td><td>a target-encoding leak: train AUC 0.963, test 0.585</td></tr>
<tr><td>9. Imbalanced data</td><td>"never fraud" is 99.1% accurate and catches nothing</td></tr>
<tr><td>10. Clustering and PCA</td><td>scaling lifts segment recovery (ARI) from 0.660 to 0.988</td></tr>
<tr><td>11. Model selection</td><td>logistic beats boosting on 10 of 10 folds</td></tr>
<tr><td>12. Neural networks from scratch</td><td>a 2,410-weight network reads digits at 96.2%</td></tr>
<tr><td>13. Training deep networks</td><td>plain SGD 65.3% vs Adam 96.9% after 30 epochs</td></tr>
<tr><td>14. CNNs and sequences</td><td>images shifted 1 pixel: CNN 61.8%, plain network 43.6%</td></tr>
<tr><td>15. Embeddings</td><td>rank-3 factorisation: error 0.506 vs 1.629 baseline</td></tr>
<tr><td>16. Classic ML vs LLMs</td><td>a 23 KB email classifier at 91% accuracy</td></tr>
</tbody></table></div>
<p>A senior interviewer probes three things here: what your baseline was, exactly when the label becomes known, and whether you can explain what the model learned in business words.</p>`,
  code: [
    { t: "The whole loop on no_show: data, split, train, predict, evaluate (real run)", lang: "Python", src: String.raw`import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, roc_auc_score
import data                                     # the course's dataset generators (ml/data.py)

Xd, y, leak = data.no_show()                    # 6,000 bookings; ignore leak until lesson 2
num_cols = ["days_ahead", "price_tier", "season_ticket", "distance_km", "rain",
            "past_no_shows", "app_opened_7d", "kickoff_hour"]
Xnum = np.column_stack([Xd[c] for c in num_cols]).astype(float)
pay_oh = np.column_stack([(Xd["payment"] == v).astype(float) for v in ["upi", "card", "cash"]])
X = np.column_stack([Xnum, pay_oh])             # 11 numbers per booking

# split: 4,500 to learn from, 1,500 locked away; stratify keeps 18.7% no-shows in both
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)
# train: scale every column to mean 0, std 1, then fit logistic regression
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000)).fit(Xtr, ytr)
# predict: P(no-show) for each test booking
p = model.predict_proba(Xte)[:, 1]

print("rows", len(y), "no-show rate", round(y.mean(), 3), "train", len(ytr), "test", len(yte))
print("first test fan:", dict(zip(num_cols, Xte[0][:8].tolist())), "p =", round(p[0], 3), "truth", yte[0])
print("weights per 1 std:", dict(zip(num_cols, model[-1].coef_[0][:8].round(3).tolist())))
# evaluate
print("baseline accuracy (everyone shows up):", round(1 - yte.mean(), 3))
print("model accuracy at 0.5:", round(accuracy_score(yte, p > 0.5), 3))
print("model ROC AUC:", round(roc_auc_score(yte, p), 3))

# Real output of this script (run from the ml/ folder):
# rows 6000 no-show rate 0.187 train 4500 test 1500
# first test fan: {'days_ahead': 8.0, 'price_tier': 2.0, 'season_ticket': 0.0, 'distance_km': 11.0, 'rain': 0.0, 'past_no_shows': 0.0, 'app_opened_7d': 1.0, 'kickoff_hour': 19.0} p = 0.122 truth 0
# weights per 1 std: {'days_ahead': 0.266, 'price_tier': -0.317, 'season_ticket': -0.504, 'distance_km': 0.162, 'rain': 0.392, 'past_no_shows': 0.339, 'app_opened_7d': -0.286, 'kickoff_hour': 0.087}
# baseline accuracy (everyone shows up): 0.813
# model accuracy at 0.5: 0.827
# model ROC AUC: 0.71` }
  ],
  prod: `<p><b>Where this shows up at work.</b> A trained model fits a decision that repeats thousands of times, has history with known outcomes, and is hard to write as rules. At a sports-tech company: which bookings to send a reminder or resell, how many fans to staff for, which refund requests to review (lesson 9), which fans to offer a new kit (lesson 7). If you can write the rule in ten lines, write the rule. If you have no labelled history, start by collecting it.</p>
<p><b>Pitfalls you will hit first.</b></p>
<ul>
<li><b>No baseline.</b> 82.7% sounds good. 81.3% for doing nothing makes it modest. Always report both.</li>
<li><b>Fuzzy labels.</b> Is a fan who arrives at half-time a no-show? Write the label definition down before training.</li>
<li><b>Features you will not have.</b> Every input must exist at the moment you predict (lesson 2).</li>
<li><b>Probabilities are not decisions.</b> The 0.5 cut-off is a business choice (lesson 4).</li>
</ul>
<p><b>What to monitor.</b> The no-show rate, the spread of predicted scores, and accuracy and AUC once the match is played and the true labels arrive.</p>
<div class="say"><b>Say it in an interview:</b> "Machine learning is learning a rule from labelled examples instead of writing it. The loop is data, split, train, predict, evaluate against a baseline. On a ticket no-show dataset, logistic regression trained in 4.4 ms and scored 82.7% accuracy, but 'everyone shows up' already scored 81.3%, so I report ROC AUC: 0.71. The hidden rule itself only reaches 0.722, so the remaining error is mostly noise, not a weak model."</div>
<p><b>Next:</b> the split step decides whether any of these numbers can be trusted. Lesson 2 adds one innocent-looking column and watches the score jump to a fake 0.905.</p>`,
  quiz: [
    { q: "The no-show model scores 82.7% accuracy on 1,500 test fans. Always answering 'shows up' scores 81.3%. What is the right conclusion?", o: ["The model is excellent: over 80% is a strong result", "Accuracy barely beats a trivial baseline here, so you need a measure that looks at the no-shows, such as AUC", "The test set is too small to say anything", "The model is useless and should be thrown away"], a: 1, why: "With 18.7% no-shows, doing nothing is already right 81.3% of the time. The model's ranking is useful (AUC 0.71 vs 0.50 for a coin), but accuracy hides that. It is neither excellent nor useless." },
    { q: "Why are 1,500 rows kept out of training?", o: ["To make training faster", "So the score measures performance on bookings the model has not seen, which is what happens after deployment", "Because logistic regression cannot handle 6,000 rows", "To balance the classes"], a: 1, why: "A score on training rows rewards memorising. The held-out test set is a stand-in for next week's bookings. Training takes 4.4 ms either way, and stratification keeps the class balance the same, not equal." },
    { q: "Scoring the test fans with the true hidden rule (without its noise) gives AUC 0.722. Our model gets 0.71. What does that suggest?", o: ["A deep neural network would reach about 0.95", "Most remaining error is noise in the labels, so a more complex model can add at most about 0.01 AUC", "The test set is leaking", "AUC is the wrong metric"], a: 1, why: "When even the true rule reaches only 0.722, no model trained on these features can go much higher. This floor is the Bayes error. Lesson 7 shows that boosting actually does worse here (0.666)." }
  ]
},
{
  t: "Data, features and honest splits: leakage, time splits, cross-validation",
  zero: `<p>In lesson 1 the no-show model scored ROC AUC 0.71 on 1,500 test bookings. The club's database has one more column, <code>refund_requested</code>. Add it and rerun the same code (real run):</p>
<div class="tbl"><table><thead><tr><th>Columns used</th><th>Test AUC</th><th>Weight of the last column</th></tr></thead><tbody>
<tr><td>the 11 booking columns</td><td>0.71</td><td>+0.118 (pay_cash)</td></tr>
<tr><td>the 11 + <code>refund_requested</code></td><td><b>0.905</b></td><td><b>+1.689</b>, 2.7 times the next largest (season ticket, −0.632)</td></tr>
</tbody></table></div>
<p>One column, and the score jumps from 0.71 to 0.905. It looks like a breakthrough. It is a bug. Look at what the column holds (synthetic data generated for the course, with a known hidden rule, so we know exactly how it was made):</p>
<div class="worked">Asked for a refund: <b>70.1%</b> of no-shows, <b>1.9%</b> of fans who came.</div>
<p>Fans ask for a refund <em>after</em> they miss the match. When the club needs the prediction, at booking time, this column is always empty. The model learned to copy the answer from the answer sheet. That is <b>data leakage</b>: the model trains on information it will not have when it is used. Its score is fake, and it would fall apart on day one in production.</p>
<p>This lesson is about scores you can believe: which data to hold back, how to split it, and how much a score moves by chance.</p>`,
  fig: {
    svg: `<svg viewBox="0 0 720 456" role="img" aria-label="Seven ways to split the 6,000 no-show rows and the test AUC each gives: random 0.71, with a leaked refund column 0.905, time split 0.709, 5-fold cross-validation 0.720, 300-row training sets 0.622 to 0.728, and a train/validation/test split"><g data-s="1"><text class="t-b" x="16" y="56">All bookings</text><text class="t-s" x="16" y="72">6,000 rows</text><rect class="n-fde" x="168" y="44" width="384" height="22" rx="2"/><text class="t-s" x="168" y="82">week 1</text><text class="t-s" x="552" y="82" text-anchor="end">week 38</text><text class="t-s" x="360" y="82" text-anchor="middle">sorted by match week →</text></g><g data-s="2"><text class="t-b" x="16" y="116">Random split</text><text class="t-s" x="16" y="132">4,500 / 1,500</text><rect class="bar-ai" x="169" y="104" width="22" height="22"/><rect class="bar-ai" x="193" y="104" width="22" height="22"/><rect class="bar-ok" x="217" y="104" width="22" height="22"/><rect class="bar-ai" x="241" y="104" width="22" height="22"/><rect class="bar-ai" x="265" y="104" width="22" height="22"/><rect class="bar-ai" x="289" y="104" width="22" height="22"/><rect class="bar-ok" x="313" y="104" width="22" height="22"/><rect class="bar-ai" x="337" y="104" width="22" height="22"/><rect class="bar-ai" x="361" y="104" width="22" height="22"/><rect class="bar-ai" x="385" y="104" width="22" height="22"/><rect class="bar-ok" x="409" y="104" width="22" height="22"/><rect class="bar-ai" x="433" y="104" width="22" height="22"/><rect class="bar-ai" x="457" y="104" width="22" height="22"/><rect class="bar-ai" x="481" y="104" width="22" height="22"/><rect class="bar-ok" x="505" y="104" width="22" height="22"/><rect class="bar-ai" x="529" y="104" width="22" height="22"/><text class="t-s" x="168" y="142">blue = train, green = test, mixed across all weeks</text><text class="t-n" x="704" y="118" text-anchor="end">AUC 0.71</text></g><g data-s="3"><text class="t-b" x="16" y="176">+ refund column</text><text class="t-s" x="16" y="192">known after match</text><rect class="bar-ai" x="169" y="164" width="22" height="22"/><rect class="bar-ai" x="193" y="164" width="22" height="22"/><rect class="bar-ok" x="217" y="164" width="22" height="22"/><rect class="bar-ai" x="241" y="164" width="22" height="22"/><rect class="bar-ai" x="265" y="164" width="22" height="22"/><rect class="bar-ai" x="289" y="164" width="22" height="22"/><rect class="bar-ok" x="313" y="164" width="22" height="22"/><rect class="bar-ai" x="337" y="164" width="22" height="22"/><rect class="bar-ai" x="361" y="164" width="22" height="22"/><rect class="bar-ai" x="385" y="164" width="22" height="22"/><rect class="bar-ok" x="409" y="164" width="22" height="22"/><rect class="bar-ai" x="433" y="164" width="22" height="22"/><rect class="bar-ai" x="457" y="164" width="22" height="22"/><rect class="bar-ai" x="481" y="164" width="22" height="22"/><rect class="bar-ok" x="505" y="164" width="22" height="22"/><rect class="bar-ai" x="529" y="164" width="22" height="22"/><rect class="bar-warn" x="558" y="164" width="12" height="22"/><text class="t-s" x="168" y="204">red = refund_requested: 70.1% of no-shows, 1.9% of others</text><text class="t-n" x="704" y="178" text-anchor="end">AUC 0.905 ✗</text><text class="t-s" x="704" y="194" text-anchor="end">too good: a leak</text></g><g data-s="4"><text class="t-b" x="16" y="236">Time split</text><text class="t-s" x="16" y="252">past → future</text><rect class="bar-ai" x="168" y="224" width="303" height="22"/><rect class="bar-ok" x="473" y="224" width="79" height="22"/><text class="t-s" x="172" y="262">weeks 1–30: 4,750 train</text><text class="t-s" x="552" y="262" text-anchor="end">31–38: 1,250 test</text><text class="t-n" x="704" y="238" text-anchor="end">AUC 0.709</text></g><g data-s="5"><text class="t-b" x="16" y="296">5-fold CV</text><text class="t-s" x="16" y="312">each fifth tests once</text><rect class="bar-ok" x="169" y="284" width="74.8" height="22"/><text class="t-m" x="206.4" y="322" text-anchor="middle">0.721</text><rect class="bar-ok" x="245.8" y="284" width="74.8" height="22"/><text class="t-m" x="283.2" y="322" text-anchor="middle">0.723</text><rect class="bar-ok" x="322.6" y="284" width="74.8" height="22"/><text class="t-m" x="360" y="322" text-anchor="middle">0.728</text><rect class="bar-ok" x="399.4" y="284" width="74.8" height="22"/><text class="t-m" x="436.8" y="322" text-anchor="middle">0.710</text><rect class="bar-ok" x="476.2" y="284" width="74.8" height="22"/><text class="t-m" x="513.6" y="322" text-anchor="middle">0.715</text><text class="t-n" x="704" y="298" text-anchor="end">0.720 ± 0.006</text></g><g data-s="6"><text class="t-b" x="16" y="356">Only 300 rows</text><text class="t-s" x="16" y="372">20 random splits</text><path class="ln" d="M168 360 L552 360"/><text class="t-s" x="168" y="382" text-anchor="middle">0.60</text><text class="t-s" x="296" y="382" text-anchor="middle">0.65</text><text class="t-s" x="424" y="382" text-anchor="middle">0.70</text><text class="t-s" x="552" y="382" text-anchor="middle">0.75</text><circle class="bar-ai" cx="224.3" cy="360" r="5"/><circle class="bar-ai" cx="313.9" cy="360" r="5"/><circle class="bar-ai" cx="319.0" cy="360" r="5"/><circle class="bar-ai" cx="321.6" cy="360" r="5"/><circle class="bar-ai" cx="339.5" cy="360" r="5"/><circle class="bar-ai" cx="349.8" cy="360" r="5"/><circle class="bar-ai" cx="365.1" cy="360" r="5"/><circle class="bar-ai" cx="372.8" cy="360" r="5"/><circle class="bar-ai" cx="375.4" cy="360" r="5"/><circle class="bar-ai" cx="380.5" cy="360" r="5"/><circle class="bar-ai" cx="385.6" cy="360" r="5"/><circle class="bar-ai" cx="395.8" cy="360" r="5"/><circle class="bar-ai" cx="406.1" cy="360" r="5"/><circle class="bar-ai" cx="408.6" cy="360" r="5"/><circle class="bar-ai" cx="418.9" cy="360" r="5"/><circle class="bar-ai" cx="421.4" cy="360" r="5"/><circle class="bar-ai" cx="454.7" cy="360" r="5"/><circle class="bar-ai" cx="480.3" cy="360" r="5"/><circle class="bar-ai" cx="482.9" cy="360" r="5"/><circle class="bar-ai" cx="495.7" cy="360" r="5"/><text class="t-n" x="704" y="358" text-anchor="end">0.622 to 0.728</text></g><g data-s="7"><text class="t-b" x="16" y="416">Train / val / test</text><text class="t-s" x="16" y="432">60 / 20 / 20</text><rect class="bar-ai" x="168" y="404" width="229.4" height="22"/><rect class="n-fde" x="399.4" y="404" width="74.8" height="22" rx="2"/><rect class="bar-ok" x="476.2" y="404" width="75.8" height="22"/><text class="t-s" x="172" y="442">3,600 fit</text><text class="t-s" x="436.8" y="442" text-anchor="middle">1,200 choose</text><text class="t-s" x="513.6" y="442" text-anchor="middle">1,200 test</text><text class="t-n" x="704" y="418" text-anchor="end">test 0.71</text><text class="t-s" x="704" y="434" text-anchor="end">val: 0.701 vs 0.644</text></g></svg>`,
    steps: [
      "The raw material: 6,000 bookings, sorted by match week from week 1 to week 38.",
      "A random split: 4,500 rows to train (blue) and 1,500 to test (green), mixed across all weeks. Test AUC 0.71.",
      "Add refund_requested (red), filled in after the match: 70.1% of no-shows have it vs 1.9% of others. Test AUC jumps to 0.905. Too good to be true: it is a leak.",
      "A time split: train on weeks 1-30 (4,750 rows), test on weeks 31-38 (1,250 rows), the way the model will really be used. AUC 0.709.",
      "5-fold cross-validation: cut the data into five parts and test on each part once. Five AUCs from 0.710 to 0.728; mean 0.720, std 0.006.",
      "With only 300 training rows the score is luck-sensitive: 20 different random splits give AUCs from 0.622 to 0.728.",
      "Train, validation, test: fit on 3,600, choose between models on 1,200 (logistic 0.701 beats boosting 0.644), then look at the last 1,200 once: 0.71."
    ],
    cap: "Seven ways to split the same 6,000 rows, each with its real test AUC. Only the leak changes the score a lot, and only the leak is wrong."
  },
  how: `<h4>Three sets, three jobs</h4>
<ul>
<li><b>Training set</b>: the model learns its weights from it.</li>
<li><b>Validation set</b>: you use it to choose: which model, which settings, which features.</li>
<li><b>Test set</b>: you look at it once, at the end, to report the score. Each look you act on turns it into a validation set.</li>
</ul>
<p>Extra real run (<code>ml/extra/a/l2_splits.py</code>): 3,600 / 1,200 / 1,200 rows. On validation, logistic regression scored 0.701 and gradient boosting (lesson 7) 0.644, so we chose logistic. Its single test score was 0.71.</p>
<h4>Random, stratified and time-based splits</h4>
<p>A <b>random split</b> shuffles rows and cuts. <b>Stratified</b> means the cut keeps the label rate equal in each part (18.7% no-shows in train and test). That matters most when positives are rare.</p>
<p>A <b>time-based split</b> trains on the past and tests on the future, which is how the model will be used. Weeks 1–30 give 4,750 training rows; weeks 31–38 give 1,250 test rows. AUC 0.709, almost the same as random. That is honest but special: this synthetic world does not change during the season (no-show rate 18.8% early vs 18.4% late). Real data drifts. Prices change, the app gets a new feature, a new competition moves kickoffs. Then a random split looks better than reality (lesson 16 measures drift).</p>
<h4>Cross-validation</h4>
<p><b>k-fold cross-validation</b> (CV) cuts the data into k equal parts called folds. It trains k times. Each time one fold is the test set and the other k − 1 are training. Every row is tested exactly once.</p>
<div class="formula">CV score = (s1 + s2 + … + sk) / k<br>0.721, 0.723, 0.728, 0.710, 0.715 → mean 0.720, std 0.006</div>
<p>The std tells you how much the score moves with the luck of the split. Here it is small because each fold still has 1,200 rows.</p>
<h4>Small data, big wobble</h4>
<p>Train on only 300 rows (about 56 no-shows) and repeat with 20 different random splits. The test AUC ranges from 0.622 to 0.728, with mean 0.685 and std 0.025 (extra real run). The same method looks either bad or great depending on the seed. With 4,500 rows the folds differ by 0.006. Less data means each score is noisier, so you need CV and more than one seed before you believe a difference.</p>
<p>One more sanity check: honest training AUC 0.726 vs test 0.71. A small gap means the model is not memorising (lesson 5).</p>`,
  deep: `<h4>The five kinds of leakage</h4>
<div class="tbl"><table><thead><tr><th>Kind</th><th>What it looks like</th><th>How to catch it</th></tr></thead><tbody>
<tr><td>Target leakage</td><td><code>refund_requested</code>: recorded after the label</td><td>for each column ask "when is this known?"; a too-good score; one weight far above the rest (1.689 vs 0.632)</td></tr>
<tr><td>Train–test contamination</td><td>the same fan, or duplicate bookings, in both sets</td><td>group split: all rows of one fan in one fold (<code>GroupKFold</code>)</td></tr>
<tr><td>Preprocessing leakage</td><td>scaler, imputer or encoder fitted on all rows before splitting</td><td>fit every step inside a <code>Pipeline</code> so it sees training folds only</td></tr>
<tr><td>Temporal leakage</td><td>learning from week 35 to predict week 10; "season no-show rate" computed over the whole season</td><td>time split; compute features "as of" the prediction time</td></tr>
<tr><td>Test-set overuse</td><td>tuning until the test score looks good</td><td>lock the test set; choose on validation or CV (lesson 11)</td></tr>
</tbody></table></div>
<p>How big is preprocessing leakage? Extra real run: a scaler fitted on all 6,000 rows before 5-fold CV gives the same five AUCs, to three decimals, as the leak-free pipeline. Scaling with lots of data barely leaks. Target encoding leaks badly: lesson 8 shows train AUC 0.963 vs test 0.585. Use the pipeline habit everywhere so you never have to guess.</p>
<h4>How sure is a test score?</h4>
<p>For accuracy on n test rows the <b>standard error</b> (the typical chance wobble) is:</p>
<div class="formula">SE = √( acc × (1 − acc) / n ) = √( 0.827 × 0.173 / 1,500 ) = 0.0098</div>
<p>So 82.7% is really "about 81% to 85%" (±2 SE). Lesson 1's 1.4-point lead over the baseline is only about 1.4 SE. A paired test on the same rows is sharper; lesson 11 compares models fold by fold.</p>
<h4>Cross-validation variants</h4>
<ul>
<li><b>Stratified k-fold</b>: the default for classification; k = 5 or 10.</li>
<li><b>Group k-fold</b>: when rows share an entity (fan, match, device).</li>
<li><b>Time-series split</b>: an expanding window. Train on weeks 1–10, test 11–15; train 1–15, test 16–20. Add a gap when labels arrive late.</li>
<li><b>Leave-one-out</b>: k = n. Only for tiny data; n fits.</li>
<li><b>Repeated k-fold</b>: several shuffles, for a steadier mean on small data.</li>
</ul>
<p>Interviewers probe: "Your offline AUC is 0.90 and production is 0.70. What happened?" The answer is a leak or a time split you skipped, found by a timestamp audit of every feature.</p>`,
  code: [
    { t: "Leakage, time split, 5-fold CV and small-data variance (real run)", lang: "Python", src: String.raw`import numpy as np
from sklearn.model_selection import train_test_split, cross_val_score, StratifiedKFold
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score
import data

Xd, y, leak = data.no_show()
cols = ["days_ahead", "price_tier", "season_ticket", "distance_km", "rain", "past_no_shows", "app_opened_7d", "kickoff_hour"]
X = np.column_stack([np.column_stack([Xd[c] for c in cols]).astype(float),
                     np.column_stack([(Xd["payment"] == v).astype(float) for v in ["upi", "card", "cash"]])])
model = lambda: make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000))
auc = lambda m, A, b: round(roc_auc_score(b, m.predict_proba(A)[:, 1]), 3)

# 1. the leak: add refund_requested, a column only filled in AFTER the match
print("refund_requested: no-shows", round(leak[y == 1].mean(), 3), "| fans who came", round(leak[y == 0].mean(), 3))
for name, A in [("honest", X), ("with leak", np.column_stack([X, leak]))]:
    a, b, c, d = train_test_split(A, y, test_size=0.25, random_state=0, stratify=y)
    m = model().fit(a, c)
    print(f"{name:10s} test AUC", auc(m, b, d), "| last weight", round(m[-1].coef_[0][-1], 3))

# 2. time split: learn from weeks 1-30, test on weeks 31-38
tr, te = Xd["week"] <= 30, Xd["week"] > 30
print("time split", tr.sum(), "/", te.sum(), "test AUC", auc(model().fit(X[tr], y[tr]), X[te], y[te]))

# 3. 5-fold cross-validation: every row is in the test fold exactly once
cv = cross_val_score(model(), X, y, cv=StratifiedKFold(5, shuffle=True, random_state=0), scoring="roc_auc")
print("5-fold AUC", cv.round(3).tolist(), "mean", round(cv.mean(), 3), "std", round(cv.std(), 3))

# 4. small data: only 300 training rows, 20 different random splits
s = []
for seed in range(20):
    a, b, c, d = train_test_split(X, y, test_size=0.25, random_state=seed, stratify=y)
    s.append(roc_auc_score(d, model().fit(a[:300], c[:300]).predict_proba(b)[:, 1]))
print("300 rows, 20 splits: AUC", round(min(s), 3), "to", round(max(s), 3), "std", round(np.std(s), 3))

# Real output of this script (run from the ml/ folder):
# refund_requested: no-shows 0.701 | fans who came 0.019
# honest     test AUC 0.71 | last weight 0.118
# with leak  test AUC 0.905 | last weight 1.689
# time split 4750 / 1250 test AUC 0.709
# 5-fold AUC [0.721, 0.723, 0.728, 0.71, 0.715] mean 0.72 std 0.006
# 300 rows, 20 splits: AUC 0.622 to 0.728 std 0.025` },
    { t: "Train / validation / test: choose on validation, report test once (extra real run)", lang: "Python", src: String.raw`import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.metrics import roc_auc_score
import data

Xd, y, _ = data.no_show()
cols = ["days_ahead", "price_tier", "season_ticket", "distance_km", "rain", "past_no_shows", "app_opened_7d", "kickoff_hour"]
X = np.column_stack([np.column_stack([Xd[c] for c in cols]).astype(float),
                     np.column_stack([(Xd["payment"] == v).astype(float) for v in ["upi", "card", "cash"]])])

# 60 / 20 / 20: fit on train, choose on validation, report test once
Xa, Xrest, ya, yrest = train_test_split(X, y, test_size=0.4, random_state=0, stratify=y)
Xv, Xt, yv, yt = train_test_split(Xrest, yrest, test_size=0.5, random_state=0, stratify=yrest)
print("train", len(ya), "validation", len(yv), "test", len(yt))

candidates = {"logistic": make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000)),
              "boosting": HistGradientBoostingClassifier(random_state=0)}
val = {name: roc_auc_score(yv, m.fit(Xa, ya).predict_proba(Xv)[:, 1]) for name, m in candidates.items()}
print("validation AUC", {k: round(v, 3) for k, v in val.items()})
best = max(val, key=val.get)
print("chosen:", best, "| test AUC, looked at once:", round(roc_auc_score(yt, candidates[best].predict_proba(Xt)[:, 1]), 3))

# Real output of this script (run from the ml/ folder):
# train 3600 validation 1200 test 1200
# validation AUC {'logistic': 0.701, 'boosting': 0.644}
# chosen: logistic | test AUC, looked at once: 0.71` }
  ],
  prod: `<p><b>Point-in-time correctness</b> is the production version of this lesson. Each training row must hold only what was known at prediction time. For no-shows that is booking time. In SQL, join features with <code>feature_time &lt;= booking_time</code>, never "the latest value". Feature stores exist largely to do this join correctly.</p>
<ul>
<li><b>Split like you deploy.</b> If the model predicts next month, test on a later month. Leave a gap if the label arrives late: a no-show label is known only after the match.</li>
<li><b>Lock the test set.</b> Keep a log of every time you look at it.</li>
<li><b>Red flags:</b> a sudden big jump in score, one feature dominating, or a model that is great offline and poor online.</li>
<li><b>Small data:</b> report CV mean ± std, not one split. On 300 rows one seed can swing AUC by 0.1.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I split train, validation and test, and I split by time when the model predicts the future. On a no-show model, adding a refund column recorded after the match took AUC from 0.71 to 0.905. That is target leakage, so I check when each feature becomes available. I fit preprocessing inside a pipeline, use group splits when a customer has many rows, and report CV mean and std: 0.720 ± 0.006 with 6,000 rows, but 0.622 to 0.728 across seeds with 300 rows."</div>
<p><b>Next:</b> with honest scores in place, lesson 3 opens the "train" box. It predicts a number, match attendance, and finds the weights twice: once with a formula and once by gradient descent.</p>`,
  quiz: [
    { q: "Adding refund_requested raises test AUC from 0.71 to 0.905. What should you do?", o: ["Keep it: it is the strongest feature", "Drop it: it is only known after the match, so it will be empty when the model has to predict", "Keep it but scale it", "Collect more data so the effect is smaller"], a: 1, why: "A feature must exist at prediction time. Refunds are requested after a no-show, so the model is reading the answer. Scaling or more data does not fix a feature that is not available in production." },
    { q: "The model will predict no-shows for next month's matches. Which test set gives the most honest estimate?", o: ["A random 25% of all bookings", "The most recent weeks, with the model trained only on earlier weeks", "The training set", "A random 25% of bookings with balanced classes"], a: 1, why: "A time split copies how the model is used: learn from the past, predict the future. Here random and time splits agree (0.71 vs 0.709) because the synthetic season does not drift, but real data usually does. Balancing the test set changes the base rate and distorts precision." },
    { q: "A colleague trains on 300 rows and reports that a new feature raised AUC from 0.68 to 0.71 on one split. What do you say?", o: ["Ship it: 0.03 is a big gain", "Across 20 random splits of 300 rows the same model ranges from 0.622 to 0.728, so one split cannot show a 0.03 gain; use repeated CV and compare on the same folds", "AUC cannot be used on 300 rows", "Switch to accuracy"], a: 1, why: "With little data the split's luck (std 0.025) is as large as the claimed gain. Compare both versions on the same repeated folds and look at the paired differences (lesson 11)." }
  ]
},
{
  t: "Linear regression and gradient descent: predicting attendance",
  zero: `<p>Lessons 1 and 2 predicted yes or no. Many questions want a number instead: how many fans will come on Saturday? Riverside FC has 600 past home matches (synthetic data generated for the course, with a known hidden rule; the stadium holds 32,000). A model learned from 450 of them. Here is what it says about five of the 150 matches it never saw (real run):</p>
<div class="tbl"><table><thead><tr><th>opponent rank</th><th>weekend</th><th>holiday</th><th>rain mm</th><th>price ₹</th><th>form</th><th>actual</th><th>predicted</th><th>miss</th></tr></thead><tbody>
<tr><td>19</td><td>0</td><td>1</td><td>0.3</td><td>350</td><td>7</td><td>22,449</td><td>22,016</td><td>433</td></tr>
<tr><td>19</td><td>1</td><td>0</td><td>0.3</td><td>450</td><td>2</td><td>23,276</td><td>19,883</td><td>3,393</td></tr>
<tr><td>18</td><td>1</td><td>0</td><td>0.8</td><td>350</td><td>3</td><td>20,806</td><td>21,503</td><td>−697</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>2.2</td><td>350</td><td>5</td><td>27,579</td><td>25,737</td><td>1,842</td></tr>
<tr><td>18</td><td>1</td><td>0</td><td>5.1</td><td>800</td><td>2</td><td>18,498</td><td>16,876</td><td>1,622</td></tr>
</tbody></table></div>
<p>(None of these five was a derby. Form is points from the last five matches, 0 to 15.) Over all 150 test matches the model misses by 1,645 fans on average. Guessing the average attendance every time misses by 3,663.</p>
<p>Predicting a number is called <b>regression</b>. This model is <b>linear regression</b>: the prediction is a starting value plus a weight times each input, added up. This lesson finds those weights twice. First with one formula, then with <b>gradient descent</b>, the step-by-step method that also trains every neural network in lessons 12 to 14.</p>`,
  fig: {
    svg: `<svg viewBox="0 0 720 476" role="img" aria-label="Linear regression on attendance: one real match, the closed-form line, and gradient descent training curves for learning rates 0.001, 0.01, 0.1 and 1.05"><g data-s="1"><rect class="n" x="16" y="16" width="330" height="118" rx="8"/><text class="t-b" x="28" y="38">Test match #3 (real row)</text><text class="t-m" x="28" y="60">opponent rank 1, weekday, no derby</text><text class="t-m" x="28" y="78">rain 2.2 mm, price ₹350, form 5</text><text class="t-s" x="28" y="100">actual attendance</text><text class="t-n" x="160" y="100">27,579</text><path class="ln" d="M70 164 L70 430 L600 430"/><text class="t-s" x="64" y="434" text-anchor="end">0</text><text class="t-s" x="64" y="384" text-anchor="end">5,000</text><text class="t-s" x="64" y="334" text-anchor="end">10,000</text><text class="t-s" x="64" y="284" text-anchor="end">15,000</text><text class="t-s" x="64" y="234" text-anchor="end">20,000</text><text class="t-s" x="64" y="184" text-anchor="end">25,000</text><text class="t-s" x="70" y="446" text-anchor="middle">0</text><text class="t-s" x="158.333" y="446" text-anchor="middle">50</text><text class="t-s" x="246.667" y="446" text-anchor="middle">100</text><text class="t-s" x="335" y="446" text-anchor="middle">150</text><text class="t-s" x="423.333" y="446" text-anchor="middle">200</text><text class="t-s" x="511.667" y="446" text-anchor="middle">250</text><text class="t-s" x="600" y="446" text-anchor="middle">300</text><text class="t-s" x="335" y="462" text-anchor="middle">gradient descent step</text><text class="t-s" x="18" y="156">training RMSE (fans)</text></g><g data-s="2"><rect class="n-ai" x="370" y="16" width="334" height="118" rx="8"/><text class="t-b" x="382" y="38">Closed form (weights per 1 std)</text><text class="t-m" x="382" y="60">23,769 − 2,390·rank + 2,083·form</text><text class="t-m" x="382" y="78">+ 1,624·weekend − 1,413·price ...</text><text class="t-s" x="382" y="100">predicts</text><text class="t-n" x="440" y="100">25,737  (miss 1,842)</text><text class="t-s" x="382" y="122">test MAE 1,645 · R² 0.787</text><path class="ar-d" d="M70 411.0 L600 411.0"/><text class="t-n" x="608" y="414.97">1,903</text><text class="t-s" x="608" y="430.97">closed form</text></g><g data-s="3"><circle class="bar-warn" cx="70.0" cy="187.5" r="5"/><text class="t-n" x="80" y="179.49">start: all weights 0 → RMSE 24,251</text></g><g data-s="4"><polyline class="ln" fill="none" points="70.0,187.5 87.7,192.3 105.3,197.0 158.3,210.5 246.7,231.4 423.3,267.2 598.2,296.1"/><text class="t-n" x="604" y="300.09">13,391</text><text class="t-s" x="458.667" y="257.16" text-anchor="middle">lr 0.001</text></g><g data-s="5"><polyline class="curve-d" fill="none" points="70.0,187.5 78.8,210.7 87.7,231.7 105.3,267.8 158.3,340.2 246.7,392.9 423.3,410.5 598.2,411.0"/><text class="t-s" x="161.867" y="342.24">lr 0.01: 8,976 at step 50</text></g><g data-s="6"><polyline class="curve" fill="none" points="70.0,187.5 71.8,235.9 73.5,274.4 75.3,305.1 78.8,348.9 87.7,398.0 105.3,410.8 158.3,411.0 246.7,411.0 423.3,411.0 598.2,411.0"/><text class="t-s" x="108.867" y="424">lr 0.1: 3,204 at step 10, 1,903 by step 50</text></g><g data-s="7"><path class="ar-w" d="M70.0 187.5 L71.76666666666667 168.0"/><rect class="n-warn" x="340" y="162" width="236" height="40" rx="6"/><text class="t-m" x="348" y="178">lr 1.05: 26,929 → 30,157 → ...</text><text class="t-m" x="348" y="194">12,027,676 at step 20; stop at 24</text></g></svg>`,
    steps: [
      "One real test match: opponent ranked 1st, a weekday, 2.2 mm of rain, ₹350 tickets, form 5. Actual attendance: 27,579.",
      "The closed-form fit gives an intercept of 23,769 plus a weight per input: −2,390 per std of opponent rank, +2,083 per std of form, and so on. It predicts 25,737, a miss of 1,842. Over 150 test matches: MAE 1,645, R² 0.787. Its training error, RMSE 1,903, is the dashed line.",
      "Gradient descent starts with every weight at 0, so it predicts 0 fans for every match. Training RMSE: 24,251.",
      "Learning rate 0.001: each step is tiny. After 300 steps the error is still 13,391.",
      "Learning rate 0.01: 8,976 at step 50, and 1,904 by step 300, almost at the dashed line.",
      "Learning rate 0.1: 3,204 by step 10 and 1,903 by step 50, exactly the closed-form answer.",
      "Learning rate 1.05: each step overshoots. The error grows: 26,929, 30,157, and 12 million by step 20. The run stops at step 24."
    ],
    cap: "Real attendance run: one formula gives the weights in one shot; gradient descent reaches the same weights only when the learning rate is right."
  },
  how: `<h4>The model</h4>
<div class="formula">predicted attendance = b + w1·x1 + w2·x2 + … + w7·x7</div>
<p>The inputs x are the seven columns: opponent rank, derby, weekend, rain, price, form, holiday. Each column is standardised first (mean 0, std 1). The real fitted values are intercept b = 23,769 and weights, per 1 std: opponent rank −2,390, form +2,083, weekend +1,624, price −1,413, derby +1,363, holiday +745, rain −518. Read one: a match with form 1 std above average draws about 2,083 more fans. The intercept equals the training mean because a perfectly average match has every standardised input at 0.</p>
<h4>How wrong is it? Four error measures</h4>
<p>An <b>error</b> (residual) is actual − predicted. Then:</p>
<div class="formula">MSE = mean of (actual − predicted)²<br>RMSE = √MSE<br>MAE = mean of |actual − predicted|<br>R² = 1 − Σ(actual − predicted)² / Σ(actual − mean)²</div>
<p>On the 150 test matches: MAE 1,645, RMSE 2,052, and</p>
<div class="formula">R² = 1 − 631,417,444 / 2,965,618,173 = 0.787</div>
<p>So the model explains 78.7% of the match-to-match variation. RMSE is above MAE because squaring punishes the big misses; the largest is 5,958 fans. The model is trained by minimising MSE.</p>
<h4>Gradient descent, step by step</h4>
<ol>
<li>Start with all weights and b at 0. Every prediction is 0, so the MSE is 588,112,284 (RMSE 24,251).</li>
<li>Compute the <b>gradient</b>: how much the MSE changes if each weight moves a little. For MSE it is:<div class="formula">∂MSE/∂w = (2/n) · Xᵀ(predicted − actual)<br>∂MSE/∂b = 2 · mean(predicted − actual)</div></li>
<li>Step against the gradient, scaled by the <b>learning rate</b> (lr): w ← w − lr · ∂MSE/∂w. First step for b at lr 0.1: b = 0 − 0.1 × 2 × (0 − 23,769) = 4,753.8.</li>
<li>Repeat. Here: 300 steps.</li>
</ol>
<div class="tbl"><table><thead><tr><th>Learning rate</th><th>RMSE at step 10</th><th>RMSE at the end</th><th>What happened</th></tr></thead><tbody>
<tr><td>0.001</td><td>23,771</td><td>13,391 (300 steps)</td><td>too slow</td></tr>
<tr><td>0.01</td><td>19,828</td><td>1,904 (300 steps)</td><td>nearly there</td></tr>
<tr><td>0.1</td><td>3,204</td><td>1,903 (300 steps)</td><td>converged by step 50</td></tr>
<tr><td>1.05</td><td>221,273</td><td>40,393,757 (stopped at step 24)</td><td>diverged</td></tr>
</tbody></table></div>`,
  deep: `<h4>The closed form</h4>
<p>For MSE there is a direct answer, the <b>normal equation</b> (X includes a column of 1s for b):</p>
<div class="formula">θ = (XᵀX)⁻¹ Xᵀy</div>
<p>In an extra real run (<code>ml/extra/a/l3_linreg.py</code>) solving it gave the same weights as scikit-learn to 6 × 10⁻¹², and gradient descent at lr 0.1 matched to the second decimal. Libraries use QR or SVD (least-squares solvers) rather than an explicit inverse, for numerical stability. Cost: about n·d² + d³ for n rows and d features. With d = 7 it is instant. Gradient descent costs n·d per step, so it wins when d is huge, when data does not fit in memory (mini-batches, lesson 13), or when there is no closed form at all: logistic regression (lesson 4) and neural networks.</p>
<h4>Why 1.05 diverges</h4>
<p>On MSE, plain gradient descent is stable only if lr &lt; 1 / λmax, where λmax is the largest eigenvalue of XᵀX / n. For our standardised data the eigenvalues run from 0.81 to 1.189, so the limit is 1 / 1.189 = 0.841 (extra real run). 1.05 is above it: each step lands further away than it started. Without standardisation, price (350 to 800) and derby (0 or 1) would have wildly different eigenvalues. One learning rate would then be too big for one direction and too small for another, and the path zigzags. That is why we scale before gradient descent.</p>
<h4>Checking the assumptions</h4>
<ul>
<li><b>Linearity.</b> The hidden rule uses a curve in opponent rank (9,000 × e^(−(rank − 1)/6)). Average test errors by rank show it: ranks 1–3 under-predicted by 654 fans, ranks 4–8 over-predicted by 1,342, ranks 9–14 over by 859, ranks 15–20 off by just 86. Fixes: transform the feature, cut it into bands, or use trees (lessons 6–7).</li>
<li><b>The cap.</b> 35 matches sold out at 32,000, but a line has no ceiling: 18 of 600 predictions exceed capacity, the highest 35,231. Clip predictions, or model the cap.</li>
<li><b>Outliers.</b> MSE squares errors, so one strange match pulls the line. MAE, or the Huber loss (squared for small errors, linear for big ones), is more robust.</li>
<li><b>Correlated features</b> make individual weights unstable even when predictions are fine. Ridge regularisation (lesson 5) helps.</li>
</ul>
<p>A surprise worth saying out loud: gradient boosting on the same 450 matches scores MAE 1,699, slightly worse than the straight line's 1,645. With little data, a simple model is hard to beat.</p>
<p>Interviewers probe: derive the gradient of MSE; explain why you scale for gradient descent; and can test R² be negative? Yes, when the model is worse than predicting the mean.</p>`,
  code: [
    { t: "Linear regression on attendance: closed form, metrics, and gradient descent from scratch at four learning rates (real run)", lang: "Python", src: String.raw`import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import data

Ad, att = data.attendance()                      # 600 matches, attendance capped at 32,000
A = np.column_stack([Ad[c] for c in Ad]).astype(float)
Atr, Ate, atr, ate = train_test_split(A, att, test_size=0.25, random_state=0)
sc = StandardScaler().fit(Atr)                   # fit the scaler on training rows only
Ztr, Zte = sc.transform(Atr), sc.transform(Ate)

# closed form (least squares), then the test-set error metrics
ols = LinearRegression().fit(Ztr, atr); pred = ols.predict(Zte)
print("intercept", round(ols.intercept_), "weights per std", dict(zip(Ad, ols.coef_.round().tolist())))
print("test MAE", round(mean_absolute_error(ate, pred)), "RMSE", round(mean_squared_error(ate, pred) ** 0.5),
      "R2", round(r2_score(ate, pred), 3), "| guess-the-mean MAE", round(mean_absolute_error(ate, np.full_like(ate, atr.mean()))))

# gradient descent from scratch on the same training data
def gd(lr, steps=300):
    w, b, hist = np.zeros(Ztr.shape[1]), 0.0, []
    for s in range(steps):
        err = Ztr @ w + b - atr                  # prediction minus truth, one per match
        hist.append(np.mean(err ** 2))           # MSE before this step
        if not np.isfinite(hist[-1]) or hist[-1] > 1e15: break
        w -= lr * 2 * Ztr.T @ err / len(atr)     # dMSE/dw
        b -= lr * 2 * err.mean()                 # dMSE/db
    return w, b, hist

for lr in (0.001, 0.01, 0.1, 1.05):
    w, b, h = gd(lr)
    print(f"lr {lr:<5} RMSE step0 {h[0] ** 0.5:,.0f}  step10 {h[10] ** 0.5:,.0f}  last {h[-1] ** 0.5:,.0f}  steps run {len(h)}")
w, b, _ = gd(0.1)
print("GD (lr 0.1) vs closed form: largest weight difference", round(np.max(np.abs(w - ols.coef_)), 2))

# Real output of this script (run from the ml/ folder):
# intercept 23769 weights per std {'opp_rank': -2390.0, 'derby': 1363.0, 'weekend': 1624.0, 'rain_mm': -518.0, 'price': -1413.0, 'form': 2083.0, 'holiday': 745.0}
# test MAE 1645 RMSE 2052 R2 0.787 | guess-the-mean MAE 3663
# lr 0.001 RMSE step0 24,251  step10 23,771  last 13,391  steps run 300
# lr 0.01  RMSE step0 24,251  step10 19,828  last 1,904  steps run 300
# lr 0.1   RMSE step0 24,251  step10 3,204  last 1,903  steps run 300
# lr 1.05  RMSE step0 24,251  step10 221,273  last 40,393,757  steps run 24
# GD (lr 0.1) vs closed form: largest weight difference 0.0` }
  ],
  prod: `<p><b>Where you use it.</b> Forecasting attendance for stewards, catering and transport; predicting merchandise demand; a baseline for ticket pricing. Linear regression trains in milliseconds and its weights explain themselves ("form is worth about 2,083 fans per std"). Even when a complex model ships, keep the linear model as the baseline it must beat.</p>
<ul>
<li><b>Report in business units.</b> "We miss by about 1,645 fans on average" means more to an operations team than "R² 0.787".</li>
<li><b>Respect physical limits.</b> Clip at capacity (32,000) and at zero.</li>
<li><b>Do not extrapolate.</b> A price never seen in training (₹2,000) gives a confident, meaningless number.</li>
<li><b>Look at errors by segment</b> (opponent rank bands, derbies, weekdays), not just one average.</li>
<li><b>Split by time</b> (lesson 2) and refit each season.</li>
</ul>
<p><b>Monitor</b> MAE after every match, compared with the guess-the-mean baseline, and the share of predictions above capacity.</p>
<div class="say"><b>Say it in an interview:</b> "Linear regression predicts a weighted sum of the features, fitted by minimising mean squared error. There is a closed form, (XᵀX)⁻¹Xᵀy, and gradient descent reaches the same weights. On an attendance dataset, learning rate 0.1 matched the closed form in 50 steps, 0.001 was still at RMSE 13,391 after 300, and 1.05 diverged because it was above the 1 / λmax limit of 0.841. I standardise features first, report MAE in fans (1,645 vs 3,663 for guessing the mean), and check errors by segment for curves the line misses."</div>
<p><b>Next:</b> lesson 4 takes the same weighted sum, squeezes it into a probability, and asks what a "good" classifier even means.</p>`,
  quiz: [
    { q: "With learning rate 1.05 the training RMSE goes 24,251 → 26,929 → 30,157 → … Why?", o: ["The data has outliers", "Each step is too big and overshoots the minimum, so the error grows every step", "There are too few training rows", "The model needs more features"], a: 1, why: "For this data gradient descent is stable only below lr ≈ 0.841 (1 / largest eigenvalue). Above it, each step lands further from the minimum than it started. Lower the learning rate; lr 0.1 reached the closed-form answer in 50 steps." },
    { q: "On the test matches MAE is 1,645 and RMSE is 2,052. Why is RMSE larger?", o: ["RMSE is measured on training data", "RMSE squares each error before averaging, so the few big misses (up to 5,958 fans) count more", "MAE ignores negative errors", "It is a rounding difference"], a: 1, why: "Squaring weighs large errors heavily. RMSE ≥ MAE always, and a big gap means a few large misses. MAE uses absolute values, so negative errors still count." },
    { q: "The fitted intercept is 23,769, exactly the mean attendance of the training matches. Why?", o: ["Coincidence", "The features were standardised to mean 0, so a perfectly average match has every input at 0 and is predicted the intercept, which least squares sets to the mean", "scikit-learn forces the intercept to the mean", "Because R² is 0.787"], a: 1, why: "With centred features, least squares puts the intercept at the mean of y. It also makes the intercept easy to read: the prediction for an average match." }
  ]
},
{
  t: "Logistic regression and classification metrics: thresholds, precision, recall, AUC, calibration",
  widget: "metrics",
  zero: `<p>In lesson 3 a weighted sum predicted a number. In lesson 1 the same kind of sum gave each booking a no-show probability, and we cut at 0.5. Here is what that cut really did on the 1,500 test bookings (real run; synthetic data generated for the course, with a known hidden rule):</p>
<div class="worked">280 of the 1,500 were no-shows. At 0.5 the model flagged <b>46</b> bookings: <b>33</b> real no-shows and 13 fans who came. It missed <b>247</b> empty seats.</div>
<p>It caught 33 of 280. Now keep the same model, retrain nothing, and only move the cut:</p>
<div class="tbl"><table><thead><tr><th>Cut-off</th><th>Flagged</th><th>Real no-shows caught</th><th>Fans who came, flagged</th><th>No-shows missed</th></tr></thead><tbody>
<tr><td>0.7</td><td>2</td><td>2</td><td>0</td><td>278</td></tr>
<tr><td>0.5</td><td>46</td><td>33</td><td>13</td><td>247</td></tr>
<tr><td>0.3</td><td>246</td><td>96</td><td>150</td><td>184</td></tr>
<tr><td>0.2</td><td>547</td><td>169</td><td>378</td><td>111</td></tr>
</tbody></table></div>
<p>At 0.2 it catches 169 empty seats, five times as many, but 378 loyal fans get flagged too. Which row is "best"? That depends on what a missed no-show and a false alarm each cost, so it is a business decision, not a property of the model.</p>
<p>This lesson builds the tools to make that decision: how the probability is made (the sigmoid), how the model is trained (log loss), and the measures that describe a classifier: the confusion matrix, precision, recall, F1, ROC AUC, PR AUC and calibration.</p>`,
  fig: {
    svg: `<svg viewBox="0 0 720 456" role="img" aria-label="The no-show model on 1,500 test fans: score histogram, confusion matrices at thresholds 0.5 and 0.2, ROC curve with AUC 0.71, and a calibration plot"><g data-s="1"><text class="t-b" x="16" y="22">1,500 test fans by model score</text><path class="ln" d="M36 214 L342 214"/><rect class="bar-m" x="37" y="148.48" width="16" height="65.52"/><rect class="bar-warn" x="37" y="144.84" width="16" height="3.64"/><rect class="bar-m" x="55" y="69.44" width="16" height="144.56"/><rect class="bar-warn" x="55" y="55.4" width="16" height="14.04"/><rect class="bar-m" x="73" y="81.4" width="16" height="132.6"/><rect class="bar-warn" x="73" y="64.24" width="16" height="17.16"/><rect class="bar-m" x="91" y="118.84" width="16" height="95.16"/><rect class="bar-warn" x="91" y="95.96" width="16" height="22.88"/><rect class="bar-m" x="109" y="142.24" width="16" height="71.76"/><rect class="bar-warn" x="109" y="125.6" width="16" height="16.64"/><rect class="bar-m" x="127" y="167.2" width="16" height="46.8"/><rect class="bar-warn" x="127" y="145.88" width="16" height="21.32"/><rect class="bar-m" x="145" y="178.64" width="16" height="35.36"/><rect class="bar-warn" x="145" y="165.64" width="16" height="13"/><rect class="bar-m" x="163" y="196.84" width="16" height="17.16"/><rect class="bar-warn" x="163" y="186.44" width="16" height="10.4"/><rect class="bar-m" x="181" y="203.08" width="16" height="10.92"/><rect class="bar-warn" x="181" y="197.88" width="16" height="5.2"/><rect class="bar-m" x="199" y="206.2" width="16" height="7.8"/><rect class="bar-warn" x="199" y="202.04" width="16" height="4.16"/><rect class="bar-m" x="217" y="209.84" width="16" height="4.16"/><rect class="bar-warn" x="217" y="204.12" width="16" height="5.72"/><rect class="bar-m" x="235" y="212.96" width="16" height="1.04"/><rect class="bar-warn" x="235" y="208.8" width="16" height="4.16"/><rect class="bar-m" x="253" y="213.48" width="16" height="0.52"/><rect class="bar-warn" x="253" y="210.36" width="16" height="3.12"/><rect class="bar-m" x="271" y="212.96" width="16" height="1.04"/><rect class="bar-warn" x="271" y="209.84" width="16" height="3.12"/><rect class="bar-m" x="289" y="214" width="16" height="0"/><rect class="bar-warn" x="289" y="213.48" width="16" height="0.52"/><rect class="bar-m" x="307" y="214" width="16" height="0"/><rect class="bar-warn" x="307" y="214" width="16" height="0"/><rect class="bar-m" x="325" y="214" width="16" height="0"/><rect class="bar-warn" x="325" y="213.48" width="16" height="0.52"/><text class="t-s" x="36" y="230" text-anchor="middle">0</text><text class="t-s" x="108" y="230" text-anchor="middle">0.2</text><text class="t-s" x="180" y="230" text-anchor="middle">0.4</text><text class="t-s" x="252" y="230" text-anchor="middle">0.6</text><text class="t-s" x="324" y="230" text-anchor="middle">0.8</text><text class="t-s" x="189" y="246" text-anchor="middle">P(no-show) from the model</text><rect class="bar-m" x="262" y="40" width="12" height="10"/><text class="t-s" x="278" y="49">1,220 came</text><rect class="bar-warn" x="262" y="56" width="12" height="10"/><text class="t-s" x="278" y="65">280 no-shows</text></g><g data-s="2"><rect class="bar-ai" x="215" y="30" width="2" height="184"/><text class="t-n" x="220" y="100">0.5</text><text class="t-b" x="506" y="36" text-anchor="middle">threshold 0.5</text><text class="t-s" x="438" y="80" text-anchor="end">no-show</text><text class="t-s" x="438" y="128" text-anchor="end">came</text><text class="t-s" x="475" y="52" text-anchor="middle">flag</text><text class="t-s" x="537" y="52" text-anchor="middle">no flag</text><rect class="n-ok" x="444" y="58" width="62" height="46" rx="6"/><text class="t-l" x="475" y="82" text-anchor="middle">33</text><text class="t-s" x="475" y="97" text-anchor="middle">TP</text><rect class="n-warn" x="508" y="58" width="62" height="46" rx="6"/><text class="t-l" x="539" y="82" text-anchor="middle">247</text><text class="t-s" x="539" y="97" text-anchor="middle">FN</text><rect class="n-warn" x="444" y="106" width="62" height="46" rx="6"/><text class="t-l" x="475" y="130" text-anchor="middle">13</text><text class="t-s" x="475" y="145" text-anchor="middle">FP</text><rect class="n" x="508" y="106" width="62" height="46" rx="6"/><text class="t-l" x="539" y="130" text-anchor="middle">1207</text><text class="t-s" x="539" y="145" text-anchor="middle">TN</text></g><g data-s="3"><text class="t-m" x="506" y="176" text-anchor="middle">P = 33/46 = 0.72</text><text class="t-m" x="506" y="194" text-anchor="middle">R = 33/280 = 0.12</text></g><g data-s="4"><rect class="bar-ai" x="107" y="30" width="2" height="184"/><text class="t-n" x="112" y="40">0.2</text><text class="t-b" x="642" y="36" text-anchor="middle">threshold 0.2</text><text class="t-s" x="611" y="52" text-anchor="middle">flag</text><text class="t-s" x="673" y="52" text-anchor="middle">no flag</text><rect class="n-ok" x="580" y="58" width="62" height="46" rx="6"/><text class="t-l" x="611" y="82" text-anchor="middle">169</text><text class="t-s" x="611" y="97" text-anchor="middle">TP</text><rect class="n-warn" x="644" y="58" width="62" height="46" rx="6"/><text class="t-l" x="675" y="82" text-anchor="middle">111</text><text class="t-s" x="675" y="97" text-anchor="middle">FN</text><rect class="n-warn" x="580" y="106" width="62" height="46" rx="6"/><text class="t-l" x="611" y="130" text-anchor="middle">378</text><text class="t-s" x="611" y="145" text-anchor="middle">FP</text><rect class="n" x="644" y="106" width="62" height="46" rx="6"/><text class="t-l" x="675" y="130" text-anchor="middle">842</text><text class="t-s" x="675" y="145" text-anchor="middle">TN</text><text class="t-m" x="642" y="176" text-anchor="middle">P = 169/547 = 0.31</text><text class="t-m" x="642" y="194" text-anchor="middle">R = 169/280 = 0.60</text></g><g data-s="5"><text class="t-b" x="16" y="262">ROC curve</text><path class="ln" d="M56 270 L56 430 L216 430"/><path class="ar-d" d="M56 430 L216 270"/><polyline class="curve" points="56.0,430.0 56.3,422.0 57.8,411.1 62.4,400.9 75.7,375.1 87.5,351.8 105.6,333.4 129.6,308.2 163.0,289.4 216.0,270.0"/><text class="t-s" x="136" y="446" text-anchor="middle">false-alarm rate (FPR)</text><text class="t-s" x="50" y="274" text-anchor="end">1</text><text class="t-s" x="50" y="430" text-anchor="end">0</text><text class="t-s" x="46" y="350" text-anchor="end">recall</text><circle class="bar-warn" cx="105.6" cy="333.4" r="4"/><text class="t-s" x="113.6" y="347.36">t=0.2</text><circle class="bar-warn" cx="57.8" cy="411.1" r="4"/><text class="t-s" x="50" y="413.12" text-anchor="end">t=0.5</text><text class="t-n" x="238" y="300">ROC AUC 0.71</text><text class="t-s" x="238" y="318">coin flip: 0.50</text><text class="t-n" x="238" y="352">PR AUC 0.403</text><text class="t-s" x="238" y="370">random: 0.187</text><text class="t-s" x="238" y="388">(the no-show rate)</text></g><g data-s="6"><text class="t-b" x="430" y="262">Calibration: 5 bins of 300 fans</text><path class="ln" d="M470 270 L470 430 L630 430"/><path class="ar-d" d="M470 430 L630 270"/><text class="t-s" x="550" y="446" text-anchor="middle">predicted (0 to 0.4)</text><text class="t-s" x="462" y="350" text-anchor="end">observed</text><polyline class="curve" points="490.8,407.2 511.2,382.0 532.4,367.2 561.2,339.2 624.8,280.8"/><circle class="dot-hot" cx="490.8" cy="407.2" r="4"/><circle class="dot-hot" cx="511.2" cy="382.0" r="4"/><circle class="dot-hot" cx="532.4" cy="367.2" r="4"/><circle class="dot-hot" cx="561.2" cy="339.2" r="4"/><circle class="dot-hot" cx="624.8" cy="280.8" r="4"/><text class="t-s" x="500.8" y="423.2">0.052 → 0.057</text><text class="t-s" x="644" y="300">Brier</text><text class="t-n" x="644" y="318">0.136</text><text class="t-s" x="644" y="344">base rate</text><text class="t-n" x="644" y="362">0.152</text></g></svg>`,
    steps: [
      "Every test fan gets a score from 0 to 1. Grey: the 1,220 who came. Red: the 280 no-shows. The no-shows lean right (average score 0.271 vs 0.165), but the two groups overlap heavily.",
      "A threshold at 0.5 flags everyone to its right. The confusion matrix: 33 true positives, 247 false negatives, 13 false positives, 1,207 true negatives.",
      "Precision (how many flags are right) = 33/46 = 0.72. Recall (how many no-shows we catch) = 33/280 = 0.12.",
      "Move the threshold to 0.2: 169 caught, 378 false alarms. Recall rises to 0.60; precision falls to 0.31. Same model, different trade-off.",
      "The ROC curve plots recall against the false-alarm rate for every threshold. Area under it: 0.71 (a coin gets 0.50). The PR curve's area is 0.403, against 0.187 for random guessing.",
      "Calibration: sort fans into 5 bins of 300 by score and compare the average score with the real no-show rate. 0.052 predicted vs 0.057 observed, up to 0.387 vs 0.373. Brier score 0.136 vs 0.152 for always predicting the base rate."
    ],
    cap: "One no-show model on 1,500 real test fans: the threshold picks the trade-off; ROC AUC and PR AUC judge the ranking; calibration judges the probabilities."
  },
  how: `<h4>1. From a sum to a probability: the sigmoid</h4>
<div class="formula">z = b + w1·x1 + … + w11·x11<br>p = σ(z) = 1 / (1 + e^(−z))<br>z = ln( p / (1 − p) )   (the log-odds)</div>
<p>The <b>sigmoid</b> σ squeezes any number into 0 to 1. Test fan #0 has z = −1.978, so p = 1 / (1 + e^1.978) = 0.122. Because z is the log of the <b>odds</b> (p / (1 − p)), each weight has a direct meaning. Rain's weight of +0.392 per std multiplies the odds of a no-show by e^0.392 = 1.48 for each std of rain.</p>
<h4>2. Training: log loss</h4>
<div class="formula">log loss = −mean[ y·ln(p) + (1 − y)·ln(1 − p) ]</div>
<p>For fan #0 (y = 0, came): −ln(1 − 0.122) = 0.130, a small penalty. A confident wrong answer, say p = 0.99 for a fan who came, costs −ln(0.01) = 4.6. Real test log loss: model 0.434, always predicting the training no-show rate 0.481, always 0.5 gives 0.693. Training picks the weights that minimise log loss with gradient descent (lesson 3). There is no closed form.</p>
<h4>3. The confusion matrix</h4>
<p>Call a no-show "positive". Every prediction lands in one of four cells. <b>TP</b> (true positive): flagged and really a no-show. <b>FP</b> (false positive): flagged but came. <b>FN</b> (false negative): missed a no-show. <b>TN</b> (true negative): correctly cleared.</p>
<div class="formula">precision = TP / (TP + FP)   of the flags, how many are right<br>recall = TP / (TP + FN)   of the no-shows, how many we catch<br>F1 = 2 · precision · recall / (precision + recall)<br>specificity = TN / (TN + FP)   of the fans who came, how many we leave alone</div>
<div class="worked"><b>At threshold 0.3:</b> precision = 96 / 246 = 0.390; recall = 96 / 280 = 0.343; F1 = 2 × 0.390 × 0.343 / 0.733 = 0.365. <b>At 0.5:</b> specificity = 1,207 / 1,220 = 0.989.</div>
<div class="tbl"><table><thead><tr><th>Threshold</th><th>Precision</th><th>Recall</th><th>F1</th></tr></thead><tbody>
<tr><td>0.2</td><td>0.309</td><td>0.604</td><td>0.409</td></tr>
<tr><td>0.3</td><td>0.390</td><td>0.343</td><td>0.365</td></tr>
<tr><td>0.5</td><td>0.717</td><td>0.118</td><td>0.202</td></tr>
<tr><td>0.7</td><td>1.000</td><td>0.007</td><td>0.014</td></tr>
</tbody></table></div>
<p>Lowering the threshold always raises recall and usually lowers precision. Sweeping every threshold (extra real run, <code>ml/extra/a/l4_metrics.py</code>), the best F1 is 0.424 at 0.243. F1 treats a miss and a false alarm as equally bad, which is rarely true. In the widget below, enter 169 / 378 / 111 / 842 and watch accuracy fall while recall climbs.</p>`,
  deep: `<h4>ROC curve and ROC AUC</h4>
<p>The <b>ROC curve</b> plots recall (true-positive rate) against the <b>false-positive rate</b>, FP / (FP + TN), at every threshold. Real points: 0.5 → (0.011, 0.118); 0.3 → (0.123, 0.343); 0.2 → (0.31, 0.604); 0.1 → (0.669, 0.879). The area under it, <b>ROC AUC</b>, has a plain meaning: pick one random no-show and one random fan who came; AUC is the chance the model scores the no-show higher. We checked that directly with 100,000 random pairs: 0.71, the same as the area. 0.5 is a coin; 1.0 is perfect ranking. AUC ignores the threshold and the base rate.</p>
<h4>PR curve and PR AUC</h4>
<p>The <b>precision–recall curve</b> plots precision against recall. Its area, usually computed as <b>average precision</b>, is 0.403 here. A random scorer gets the positive rate, 0.187. When positives are rare, ROC AUC can look comfortable while precision is poor, because the false-positive rate divides by the huge number of negatives. In lesson 9's fraud data (0.9% positive) ROC AUC is 0.855 but PR AUC is only 0.101. For rare events, report PR AUC.</p>
<h4>Calibration and the Brier score</h4>
<p>A model is <b>calibrated</b> if, among fans it gives 0.2, about 20% really are no-shows. Real bins of 300 fans:</p>
<div class="tbl"><table><thead><tr><th>Mean predicted</th><th>0.052</th><th>0.103</th><th>0.156</th><th>0.228</th><th>0.387</th></tr></thead><tbody><tr><td>Observed rate</td><td>0.057</td><td>0.120</td><td>0.157</td><td>0.227</td><td>0.373</td></tr></tbody></table></div>
<div class="formula">Brier score = mean (p − y)²   model 0.136 · base-rate constant 0.152</div>
<p>Logistic regression is usually well calibrated because log loss is a <b>proper scoring rule</b>: it is minimised by the true probabilities. Gradient boosting on the same data scores AUC 0.666 and Brier 0.147, worse on both. To fix a miscalibrated model, fit a mapping from score to probability on held-out data. <b>Platt scaling</b> fits a sigmoid; <b>isotonic regression</b> fits a stepwise increasing curve. In scikit-learn both are <code>CalibratedClassifierCV</code>. Class weights (lesson 9) deliberately break calibration.</p>
<h4>Choosing a threshold by cost</h4>
<p>Assume, just for the arithmetic, that a false alarm costs 1 unit and a missed no-show 4 units. Total cost = FP + 4 × FN: at 0.2, 378 + 444 = 822; at 0.3, 150 + 736 = 886; at 0.5, 13 + 988 = 1,001; at 0.7, 0 + 1,112 = 1,112. Theory agrees. With calibrated probabilities, flag when p &gt; C_FP / (C_FP + C_FN) = 1 / 5 = 0.2.</p>
<p><b>More than two classes:</b> softmax replaces the sigmoid (lesson 12). Per-class precision and recall are then averaged: <b>macro</b> averaging weights every class equally, <b>micro</b> averaging weights every example equally. Lesson 16's email classifier has macro F1 0.907.</p>
<p>Interviewers probe: why log loss rather than MSE for logistic regression (log loss is convex in the weights and a proper scoring rule); what an AUC below 0.5 means (the ranking is inverted); and why you pick the threshold on validation data, not test data.</p>`,
  code: [
    { t: "Thresholds, confusion matrices, ROC AUC, PR AUC, log loss, Brier score and calibration bins (real run)", lang: "Python", src: String.raw`import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.calibration import calibration_curve
from sklearn.metrics import (confusion_matrix, precision_score, recall_score, f1_score, roc_auc_score,
                             average_precision_score, brier_score_loss, log_loss)
import data

Xd, y, _ = data.no_show()
cols = ["days_ahead", "price_tier", "season_ticket", "distance_km", "rain", "past_no_shows", "app_opened_7d", "kickoff_hour"]
X = np.column_stack([np.column_stack([Xd[c] for c in cols]).astype(float),
                     np.column_stack([(Xd["payment"] == v).astype(float) for v in ["upi", "card", "cash"]])])
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000)).fit(Xtr, ytr)
p = model.predict_proba(Xte)[:, 1]
print("test fans", len(yte), "no-shows", yte.sum())

for t in (0.2, 0.3, 0.5, 0.7):                    # one model, four thresholds
    flag = p >= t
    tn, fp, fn, tp = confusion_matrix(yte, flag).ravel()
    print(f"t={t}: TP {tp:3d} FP {fp:3d} FN {fn:3d} TN {tn:4d} | precision {precision_score(yte, flag, zero_division=0):.3f}"
          f" recall {recall_score(yte, flag):.3f} F1 {f1_score(yte, flag):.3f}")

print("ROC AUC", round(roc_auc_score(yte, p), 3), "| PR AUC", round(average_precision_score(yte, p), 3),
      "(random =", round(yte.mean(), 3), ")")
base = np.full_like(p, ytr.mean())               # always predict the training no-show rate
print("log loss", round(log_loss(yte, p), 3), "vs", round(log_loss(yte, base), 3),
      "| Brier", round(brier_score_loss(yte, p), 3), "vs", round(brier_score_loss(yte, base), 3))
obs, pred = calibration_curve(yte, p, n_bins=5, strategy="quantile")   # 5 bins of 300 fans
for a, b in zip(pred, obs): print(f"  predicted {a:.3f} -> observed {b:.3f}")

# Real output of this script (run from the ml/ folder):
# test fans 1500 no-shows 280
# t=0.2: TP 169 FP 378 FN 111 TN  842 | precision 0.309 recall 0.604 F1 0.409
# t=0.3: TP  96 FP 150 FN 184 TN 1070 | precision 0.390 recall 0.343 F1 0.365
# t=0.5: TP  33 FP  13 FN 247 TN 1207 | precision 0.717 recall 0.118 F1 0.202
# t=0.7: TP   2 FP   0 FN 278 TN 1220 | precision 1.000 recall 0.007 F1 0.014
# ROC AUC 0.71 | PR AUC 0.403 (random = 0.187 )
# log loss 0.434 vs 0.481 | Brier 0.136 vs 0.152
#   predicted 0.052 -> observed 0.057
#   predicted 0.103 -> observed 0.120
#   predicted 0.156 -> observed 0.157
#   predicted 0.228 -> observed 0.227
#   predicted 0.387 -> observed 0.373` }
  ],
  prod: `<p><b>Pick the threshold with the business, not the default.</b> Ask what each cell costs. Ask how many actions the team can take: if the box office can phone 250 fans per match, you rank by score and take the top 250 (precision at k). The threshold 0.3 flags 246. Write the chosen threshold and its expected precision and recall into the model card.</p>
<ul>
<li><b>Report the right metric.</b> Accuracy for balanced classes only. PR AUC and recall at a fixed precision for rare events. Brier score or calibration bins when people will read the probability ("expected empty seats this match = sum of p").</li>
<li><b>Choose the threshold on validation data.</b> Choosing it on test inflates the test score.</li>
<li><b>Recalibrate after resampling or class weights</b>, or the probabilities are wrong.</li>
</ul>
<p><b>Monitor</b> the share of bookings flagged, the score distribution, and, once the match is played, precision and recall at the live threshold and calibration by segment. A changing flag rate is the earliest warning, because it needs no labels.</p>
<div class="say"><b>Say it in an interview:</b> "Logistic regression puts a weighted sum through a sigmoid and is trained on log loss. The threshold is a business choice: on a no-show model, 0.5 caught 33 of 280 no-shows at 0.72 precision, while 0.2 caught 169 at 0.31 precision. I judge the ranking with ROC AUC (0.71) and, for rare positives, PR AUC (0.403 against a 0.187 baseline). I check calibration with binned plots and the Brier score (0.136 vs 0.152), and I set the threshold from costs: if a miss costs four false alarms, flag above 0.2."</div>
<p><b>Next:</b> every model so far has been simple. Lesson 5 shows what happens when a model is too flexible: training error keeps falling while validation error rises.</p>`,
  quiz: [
    { q: "Moving the threshold from 0.5 to 0.2 raises recall from 0.118 to 0.604 and drops precision from 0.717 to 0.309. Why does precision fall?", o: ["The model was retrained badly", "The lower cut also flags many fans who would have come (FP rises from 13 to 378), and they dilute the true catches", "Precision and recall always add up to 1", "ROC AUC fell"], a: 1, why: "Same model, same scores, same AUC. Only the cut moved. Lower cuts take in more of the overlapping region, where most fans actually come. Precision and recall do not sum to 1." },
    { q: "The model's ROC AUC is 0.71. What does that mean?", o: ["71% of predictions are correct", "If you pick one random no-show and one random fan who came, the model gives the no-show the higher score 71% of the time", "Precision is 0.71 at the best threshold", "71% of no-shows are caught"], a: 1, why: "AUC measures ranking across all thresholds. Accuracy at 0.5 is 82.7%, precision at 0.5 is 0.717 and recall is 0.118, all different numbers. A direct check on 100,000 random pairs gave 0.71." },
    { q: "Logistic regression: AUC 0.71, Brier 0.136. Gradient boosting: AUC 0.666, Brier 0.147. Operations wants 'expected empty seats per match' by adding up the probabilities. Which model?", o: ["Boosting, because it is more powerful", "Logistic regression: it ranks better and its probabilities are better calibrated (lower Brier), which matters when you add them up", "Either: the probabilities do not matter, only the ranking", "Neither, because the Brier score is above 0.1"], a: 1, why: "Adding up probabilities needs calibrated probabilities. Logistic wins on both ranking and calibration here (its bins track the observed rate: 0.387 predicted vs 0.373 observed). A Brier score has no universal 'good' cut-off; compare it with the base-rate constant, 0.152." }
  ]
},
{
      t: "Overfitting, bias–variance and regularisation",
      zero: `<p>In AI Module 12, lesson 4 you judged a classifier with the right metrics. Now a different question: can a model be too clever? Here are the first five of 40 home matches, opponent rank against attendance (synthetic data generated for the course, with a known hidden rule: attendance = 17,000 + 9,000 × e<sup>−(rank − 1)/6</sup>, plus random noise with a standard deviation of 1,500):</p>
<div class="worked">(rank 1.0, 27,721) · (1.4, 26,562) · (1.9, 21,801) · (1.9, 25,121) · (2.0, 22,934) · … 35 more</div>
<p>We fitted four curves of growing flexibility to those 40 matches and scored each on 200 <em>new</em> matches it never saw. Real run:</p>
<div class="tbl"><table><thead><tr><th>curve</th><th>error on the 40 training matches</th><th>error on 200 new matches</th></tr></thead><tbody>
<tr><td>straight line (degree 1)</td><td>1,574</td><td>1,722</td></tr>
<tr><td>gentle curve (degree 3)</td><td>1,406</td><td><b>1,472</b></td></tr>
<tr><td>wiggly (degree 9)</td><td>1,229</td><td>1,627</td></tr>
<tr><td>very wiggly (degree 15)</td><td><b>1,173</b></td><td>1,603</td></tr>
</tbody></table></div>
<p>The error is the typical miss in fans. The most flexible curve wins on the matches it studied and loses on new ones. It memorised the noise. That is <b>overfitting</b>: doing better on training data while getting worse on new data. Its opposite, <b>underfitting</b>, is the straight line: too simple to follow the real shape. This lesson shows how to see both and how to fix them.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="Forty training matches with degree 1, 3 and 15 polynomial fits, train and validation RMSE bars per degree, and ridge strengths on degree 15"><text class="t-b" x="50" y="40">40 training matches: opponent rank vs attendance</text><path class="grid" fill="none" d="M50 70 L50 400 L360 400"/><text class="t-s" x="44" y="383" text-anchor="end">15k</text><path class="grid" d="M50 379 L360 379" opacity=".35"/><text class="t-s" x="44" y="280" text-anchor="end">20k</text><path class="grid" d="M50 276 L360 276" opacity=".35"/><text class="t-s" x="44" y="177" text-anchor="end">25k</text><path class="grid" d="M50 173 L360 173" opacity=".35"/><text class="t-s" x="44" y="74" text-anchor="end">30k</text><path class="grid" d="M50 70 L360 70" opacity=".35"/><text class="t-s" x="50" y="416" text-anchor="middle">1</text><text class="t-s" x="115" y="416" text-anchor="middle">5</text><text class="t-s" x="197" y="416" text-anchor="middle">10</text><text class="t-s" x="278" y="416" text-anchor="middle">15</text><text class="t-s" x="360" y="416" text-anchor="middle">20</text><text class="t-s" x="205" y="432" text-anchor="middle">opponent rank (1 = top of the table)</text><g data-s="1"><circle class="dot" cx="50.4" cy="117.0" r="3.6"/><circle class="dot" cx="55.7" cy="140.9" r="3.6"/><circle class="dot" cx="64.0" cy="239.1" r="3.6"/><circle class="dot" cx="65.1" cy="170.6" r="3.6"/><circle class="dot" cx="66.7" cy="215.7" r="3.6"/><circle class="dot" cx="68.8" cy="184.0" r="3.6"/><circle class="dot" cx="69.9" cy="185.3" r="3.6"/><circle class="dot" cx="96.2" cy="283.9" r="3.6"/><circle class="dot" cx="113.0" cy="247.8" r="3.6"/><circle class="dot" cx="120.5" cy="255.7" r="3.6"/><circle class="dot" cx="122.7" cy="220.0" r="3.6"/><circle class="dot" cx="134.1" cy="296.1" r="3.6"/><circle class="dot" cx="138.6" cy="240.2" r="3.6"/><circle class="dot" cx="148.1" cy="304.0" r="3.6"/><circle class="dot" cx="150.7" cy="282.0" r="3.6"/><circle class="dot" cx="168.8" cy="309.0" r="3.6"/><circle class="dot" cx="171.6" cy="239.7" r="3.6"/><circle class="dot" cx="176.6" cy="269.6" r="3.6"/><circle class="dot" cx="184.8" cy="216.1" r="3.6"/><circle class="dot" cx="185.4" cy="271.7" r="3.6"/><circle class="dot" cx="202.8" cy="273.0" r="3.6"/><circle class="dot" cx="206.0" cy="274.4" r="3.6"/><circle class="dot" cx="209.8" cy="320.6" r="3.6"/><circle class="dot" cx="222.2" cy="308.3" r="3.6"/><circle class="dot" cx="252.2" cy="272.8" r="3.6"/><circle class="dot" cx="259.8" cy="328.6" r="3.6"/><circle class="dot" cx="260.5" cy="310.7" r="3.6"/><circle class="dot" cx="266.5" cy="318.5" r="3.6"/><circle class="dot" cx="269.3" cy="299.5" r="3.6"/><circle class="dot" cx="299.6" cy="334.9" r="3.6"/><circle class="dot" cx="299.9" cy="328.4" r="3.6"/><circle class="dot" cx="300.5" cy="316.3" r="3.6"/><circle class="dot" cx="311.7" cy="322.1" r="3.6"/><circle class="dot" cx="319.7" cy="353.1" r="3.6"/><circle class="dot" cx="320.4" cy="298.7" r="3.6"/><circle class="dot" cx="322.7" cy="366.8" r="3.6"/><circle class="dot" cx="327.6" cy="364.4" r="3.6"/><circle class="dot" cx="328.3" cy="367.0" r="3.6"/><circle class="dot" cx="352.0" cy="299.7" r="3.6"/><circle class="dot" cx="359.7" cy="341.4" r="3.6"/><text class="t-n" x="360" y="76" text-anchor="end">noise sd 1,500</text></g><g data-s="2"><polyline class="ln ln-warn" points="50.0,197.4 51.0,197.9 52.1,198.5 53.1,199.0 54.1,199.6 55.2,200.1 56.2,200.7 57.3,201.2 58.3,201.8 59.3,202.3 60.4,202.9 61.4,203.4 62.4,204.0 63.5,204.5 64.5,205.1 65.6,205.6 66.6,206.2 67.6,206.7 68.7,207.2 69.7,207.8 70.7,208.3 71.8,208.9 72.8,209.4 73.8,210.0 74.9,210.5 75.9,211.1 77.0,211.6 78.0,212.2 79.0,212.7 80.1,213.3 81.1,213.8 82.1,214.4 83.2,214.9 84.2,215.5 85.3,216.0 86.3,216.6 87.3,217.1 88.4,217.7 89.4,218.2 90.4,218.7 91.5,219.3 92.5,219.8 93.5,220.4 94.6,220.9 95.6,221.5 96.7,222.0 97.7,222.6 98.7,223.1 99.8,223.7 100.8,224.2 101.8,224.8 102.9,225.3 103.9,225.9 104.9,226.4 106.0,227.0 107.0,227.5 108.1,228.1 109.1,228.6 110.1,229.2 111.2,229.7 112.2,230.2 113.2,230.8 114.3,231.3 115.3,231.9 116.4,232.4 117.4,233.0 118.4,233.5 119.5,234.1 120.5,234.6 121.5,235.2 122.6,235.7 123.6,236.3 124.6,236.8 125.7,237.4 126.7,237.9 127.8,238.5 128.8,239.0 129.8,239.6 130.9,240.1 131.9,240.7 132.9,241.2 134.0,241.7 135.0,242.3 136.1,242.8 137.1,243.4 138.1,243.9 139.2,244.5 140.2,245.0 141.2,245.6 142.3,246.1 143.3,246.7 144.3,247.2 145.4,247.8 146.4,248.3 147.5,248.9 148.5,249.4 149.5,250.0 150.6,250.5 151.6,251.1 152.6,251.6 153.7,252.2 154.7,252.7 155.8,253.3 156.8,253.8 157.8,254.3 158.9,254.9 159.9,255.4 160.9,256.0 162.0,256.5 163.0,257.1 164.0,257.6 165.1,258.2 166.1,258.7 167.2,259.3 168.2,259.8 169.2,260.4 170.3,260.9 171.3,261.5 172.3,262.0 173.4,262.6 174.4,263.1 175.5,263.7 176.5,264.2 177.5,264.8 178.6,265.3 179.6,265.8 180.6,266.4 181.7,266.9 182.7,267.5 183.7,268.0 184.8,268.6 185.8,269.1 186.9,269.7 187.9,270.2 188.9,270.8 190.0,271.3 191.0,271.9 192.0,272.4 193.1,273.0 194.1,273.5 195.2,274.1 196.2,274.6 197.2,275.2 198.3,275.7 199.3,276.3 200.3,276.8 201.4,277.3 202.4,277.9 203.4,278.4 204.5,279.0 205.5,279.5 206.6,280.1 207.6,280.6 208.6,281.2 209.7,281.7 210.7,282.3 211.7,282.8 212.8,283.4 213.8,283.9 214.8,284.5 215.9,285.0 216.9,285.6 218.0,286.1 219.0,286.7 220.0,287.2 221.1,287.8 222.1,288.3 223.1,288.8 224.2,289.4 225.2,289.9 226.3,290.5 227.3,291.0 228.3,291.6 229.4,292.1 230.4,292.7 231.4,293.2 232.5,293.8 233.5,294.3 234.5,294.9 235.6,295.4 236.6,296.0 237.7,296.5 238.7,297.1 239.7,297.6 240.8,298.2 241.8,298.7 242.8,299.3 243.9,299.8 244.9,300.3 246.0,300.9 247.0,301.4 248.0,302.0 249.1,302.5 250.1,303.1 251.1,303.6 252.2,304.2 253.2,304.7 254.2,305.3 255.3,305.8 256.3,306.4 257.4,306.9 258.4,307.5 259.4,308.0 260.5,308.6 261.5,309.1 262.5,309.7 263.6,310.2 264.6,310.8 265.7,311.3 266.7,311.8 267.7,312.4 268.8,312.9 269.8,313.5 270.8,314.0 271.9,314.6 272.9,315.1 273.9,315.7 275.0,316.2 276.0,316.8 277.1,317.3 278.1,317.9 279.1,318.4 280.2,319.0 281.2,319.5 282.2,320.1 283.3,320.6 284.3,321.2 285.4,321.7 286.4,322.3 287.4,322.8 288.5,323.3 289.5,323.9 290.5,324.4 291.6,325.0 292.6,325.5 293.6,326.1 294.7,326.6 295.7,327.2 296.8,327.7 297.8,328.3 298.8,328.8 299.9,329.4 300.9,329.9 301.9,330.5 303.0,331.0 304.0,331.6 305.1,332.1 306.1,332.7 307.1,333.2 308.2,333.8 309.2,334.3 310.2,334.8 311.3,335.4 312.3,335.9 313.3,336.5 314.4,337.0 315.4,337.6 316.5,338.1 317.5,338.7 318.5,339.2 319.6,339.8 320.6,340.3 321.6,340.9 322.7,341.4 323.7,342.0 324.7,342.5 325.8,343.1 326.8,343.6 327.9,344.2 328.9,344.7 329.9,345.3 331.0,345.8 332.0,346.3 333.0,346.9 334.1,347.4 335.1,348.0 336.2,348.5 337.2,349.1 338.2,349.6 339.3,350.2 340.3,350.7 341.3,351.3 342.4,351.8 343.4,352.4 344.4,352.9 345.5,353.5 346.5,354.0 347.6,354.6 348.6,355.1 349.6,355.7 350.7,356.2 351.7,356.8 352.7,357.3 353.8,357.8 354.8,358.4 355.9,358.9 356.9,359.5 357.9,360.0 359.0,360.6 360.0,361.1"/><path class="ln ln-warn" d="M86 332 L109 332"/><text class="t-s" x="115" y="336">degree 1: too straight</text></g><g data-s="3"><polyline class="curve" points="50.0,162.4 51.0,164.1 52.1,165.8 53.1,167.5 54.1,169.2 55.2,170.9 56.2,172.5 57.3,174.2 58.3,175.8 59.3,177.4 60.4,179.0 61.4,180.6 62.4,182.1 63.5,183.7 64.5,185.2 65.6,186.7 66.6,188.2 67.6,189.7 68.7,191.2 69.7,192.7 70.7,194.1 71.8,195.5 72.8,196.9 73.8,198.4 74.9,199.7 75.9,201.1 77.0,202.5 78.0,203.8 79.0,205.2 80.1,206.5 81.1,207.8 82.1,209.1 83.2,210.4 84.2,211.6 85.3,212.9 86.3,214.1 87.3,215.4 88.4,216.6 89.4,217.8 90.4,219.0 91.5,220.1 92.5,221.3 93.5,222.5 94.6,223.6 95.6,224.7 96.7,225.8 97.7,227.0 98.7,228.0 99.8,229.1 100.8,230.2 101.8,231.2 102.9,232.3 103.9,233.3 104.9,234.3 106.0,235.4 107.0,236.4 108.1,237.3 109.1,238.3 110.1,239.3 111.2,240.2 112.2,241.2 113.2,242.1 114.3,243.0 115.3,244.0 116.4,244.9 117.4,245.8 118.4,246.6 119.5,247.5 120.5,248.4 121.5,249.2 122.6,250.1 123.6,250.9 124.6,251.7 125.7,252.5 126.7,253.3 127.8,254.1 128.8,254.9 129.8,255.7 130.9,256.4 131.9,257.2 132.9,257.9 134.0,258.7 135.0,259.4 136.1,260.1 137.1,260.8 138.1,261.5 139.2,262.2 140.2,262.9 141.2,263.6 142.3,264.3 143.3,264.9 144.3,265.6 145.4,266.2 146.4,266.8 147.5,267.5 148.5,268.1 149.5,268.7 150.6,269.3 151.6,269.9 152.6,270.5 153.7,271.1 154.7,271.7 155.8,272.2 156.8,272.8 157.8,273.3 158.9,273.9 159.9,274.4 160.9,275.0 162.0,275.5 163.0,276.0 164.0,276.5 165.1,277.0 166.1,277.5 167.2,278.0 168.2,278.5 169.2,279.0 170.3,279.5 171.3,279.9 172.3,280.4 173.4,280.9 174.4,281.3 175.5,281.8 176.5,282.2 177.5,282.6 178.6,283.1 179.6,283.5 180.6,283.9 181.7,284.3 182.7,284.7 183.7,285.1 184.8,285.5 185.8,285.9 186.9,286.3 187.9,286.7 188.9,287.1 190.0,287.5 191.0,287.9 192.0,288.2 193.1,288.6 194.1,289.0 195.2,289.3 196.2,289.7 197.2,290.0 198.3,290.4 199.3,290.7 200.3,291.1 201.4,291.4 202.4,291.7 203.4,292.1 204.5,292.4 205.5,292.7 206.6,293.0 207.6,293.4 208.6,293.7 209.7,294.0 210.7,294.3 211.7,294.6 212.8,294.9 213.8,295.2 214.8,295.5 215.9,295.8 216.9,296.1 218.0,296.4 219.0,296.7 220.0,297.0 221.1,297.3 222.1,297.6 223.1,297.9 224.2,298.1 225.2,298.4 226.3,298.7 227.3,299.0 228.3,299.3 229.4,299.6 230.4,299.8 231.4,300.1 232.5,300.4 233.5,300.7 234.5,300.9 235.6,301.2 236.6,301.5 237.7,301.8 238.7,302.0 239.7,302.3 240.8,302.6 241.8,302.9 242.8,303.1 243.9,303.4 244.9,303.7 246.0,304.0 247.0,304.2 248.0,304.5 249.1,304.8 250.1,305.1 251.1,305.3 252.2,305.6 253.2,305.9 254.2,306.2 255.3,306.5 256.3,306.8 257.4,307.0 258.4,307.3 259.4,307.6 260.5,307.9 261.5,308.2 262.5,308.5 263.6,308.8 264.6,309.1 265.7,309.4 266.7,309.7 267.7,310.0 268.8,310.3 269.8,310.6 270.8,310.9 271.9,311.2 272.9,311.5 273.9,311.9 275.0,312.2 276.0,312.5 277.1,312.8 278.1,313.2 279.1,313.5 280.2,313.8 281.2,314.2 282.2,314.5 283.3,314.9 284.3,315.2 285.4,315.6 286.4,315.9 287.4,316.3 288.5,316.6 289.5,317.0 290.5,317.4 291.6,317.8 292.6,318.1 293.6,318.5 294.7,318.9 295.7,319.3 296.8,319.7 297.8,320.1 298.8,320.5 299.9,320.9 300.9,321.4 301.9,321.8 303.0,322.2 304.0,322.7 305.1,323.1 306.1,323.5 307.1,324.0 308.2,324.5 309.2,324.9 310.2,325.4 311.3,325.9 312.3,326.3 313.3,326.8 314.4,327.3 315.4,327.8 316.5,328.3 317.5,328.8 318.5,329.4 319.6,329.9 320.6,330.4 321.6,330.9 322.7,331.5 323.7,332.0 324.7,332.6 325.8,333.2 326.8,333.7 327.9,334.3 328.9,334.9 329.9,335.5 331.0,336.1 332.0,336.7 333.0,337.3 334.1,338.0 335.1,338.6 336.2,339.2 337.2,339.9 338.2,340.5 339.3,341.2 340.3,341.9 341.3,342.6 342.4,343.2 343.4,343.9 344.4,344.7 345.5,345.4 346.5,346.1 347.6,346.8 348.6,347.6 349.6,348.3 350.7,349.1 351.7,349.9 352.7,350.6 353.8,351.4 354.8,352.2 355.9,353.0 356.9,353.9 357.9,354.7 359.0,355.5 360.0,356.4"/><path class="curve" d="M86 349 L109 349"/><text class="t-s" x="115" y="353">degree 3: just right</text></g><g data-s="4"><polyline class="curve-d" points="50.0,111.4 51.0,119.4 52.1,127.1 53.1,134.3 54.1,141.2 55.2,147.7 56.2,153.8 57.3,159.6 58.3,165.1 59.3,170.3 60.4,175.2 61.4,179.8 62.4,184.1 63.5,188.3 64.5,192.1 65.6,195.8 66.6,199.2 67.6,202.5 68.7,205.6 69.7,208.5 70.7,211.2 71.8,213.8 72.8,216.2 73.8,218.5 74.9,220.6 75.9,222.6 77.0,224.6 78.0,226.4 79.0,228.1 80.1,229.7 81.1,231.3 82.1,232.7 83.2,234.1 84.2,235.4 85.3,236.7 86.3,237.9 87.3,239.0 88.4,240.1 89.4,241.2 90.4,242.2 91.5,243.1 92.5,244.0 93.5,244.9 94.6,245.8 95.6,246.6 96.7,247.4 97.7,248.2 98.7,249.0 99.8,249.7 100.8,250.4 101.8,251.1 102.9,251.8 103.9,252.5 104.9,253.2 106.0,253.8 107.0,254.4 108.1,255.0 109.1,255.7 110.1,256.2 111.2,256.8 112.2,257.4 113.2,258.0 114.3,258.5 115.3,259.0 116.4,259.6 117.4,260.1 118.4,260.6 119.5,261.1 120.5,261.5 121.5,262.0 122.6,262.5 123.6,262.9 124.6,263.3 125.7,263.7 126.7,264.1 127.8,264.5 128.8,264.9 129.8,265.2 130.9,265.6 131.9,265.9 132.9,266.2 134.0,266.5 135.0,266.8 136.1,267.0 137.1,267.3 138.1,267.5 139.2,267.7 140.2,267.9 141.2,268.1 142.3,268.3 143.3,268.4 144.3,268.6 145.4,268.7 146.4,268.8 147.5,268.9 148.5,269.0 149.5,269.1 150.6,269.1 151.6,269.2 152.6,269.2 153.7,269.2 154.7,269.2 155.8,269.3 156.8,269.3 157.8,269.3 158.9,269.2 159.9,269.2 160.9,269.2 162.0,269.2 163.0,269.2 164.0,269.2 165.1,269.1 166.1,269.1 167.2,269.1 168.2,269.1 169.2,269.1 170.3,269.1 171.3,269.1 172.3,269.1 173.4,269.1 174.4,269.2 175.5,269.2 176.5,269.3 177.5,269.4 178.6,269.5 179.6,269.6 180.6,269.7 181.7,269.9 182.7,270.1 183.7,270.2 184.8,270.5 185.8,270.7 186.9,270.9 187.9,271.2 188.9,271.5 190.0,271.9 191.0,272.2 192.0,272.6 193.1,273.0 194.1,273.4 195.2,273.9 196.2,274.4 197.2,274.9 198.3,275.4 199.3,276.0 200.3,276.6 201.4,277.2 202.4,277.8 203.4,278.5 204.5,279.1 205.5,279.8 206.6,280.6 207.6,281.3 208.6,282.1 209.7,282.8 210.7,283.6 211.7,284.5 212.8,285.3 213.8,286.1 214.8,287.0 215.9,287.9 216.9,288.7 218.0,289.6 219.0,290.5 220.0,291.4 221.1,292.3 222.1,293.2 223.1,294.0 224.2,294.9 225.2,295.8 226.3,296.7 227.3,297.5 228.3,298.4 229.4,299.2 230.4,300.0 231.4,300.8 232.5,301.6 233.5,302.4 234.5,303.1 235.6,303.8 236.6,304.5 237.7,305.2 238.7,305.8 239.7,306.4 240.8,307.0 241.8,307.5 242.8,308.0 243.9,308.5 244.9,308.9 246.0,309.3 247.0,309.6 248.0,310.0 249.1,310.2 250.1,310.5 251.1,310.7 252.2,310.8 253.2,311.0 254.2,311.1 255.3,311.1 256.3,311.1 257.4,311.1 258.4,311.1 259.4,311.0 260.5,310.9 261.5,310.8 262.5,310.6 263.6,310.5 264.6,310.3 265.7,310.1 266.7,309.9 267.7,309.6 268.8,309.4 269.8,309.2 270.8,308.9 271.9,308.7 272.9,308.5 273.9,308.3 275.0,308.1 276.0,307.9 277.1,307.7 278.1,307.6 279.1,307.5 280.2,307.5 281.2,307.5 282.2,307.5 283.3,307.6 284.3,307.7 285.4,307.9 286.4,308.1 287.4,308.5 288.5,308.8 289.5,309.3 290.5,309.8 291.6,310.4 292.6,311.1 293.6,311.8 294.7,312.6 295.7,313.5 296.8,314.5 297.8,315.6 298.8,316.7 299.9,317.9 300.9,319.2 301.9,320.5 303.0,321.9 304.0,323.4 305.1,324.9 306.1,326.5 307.1,328.1 308.2,329.8 309.2,331.5 310.2,333.2 311.3,334.9 312.3,336.6 313.3,338.3 314.4,340.0 315.4,341.6 316.5,343.2 317.5,344.7 318.5,346.1 319.6,347.5 320.6,348.7 321.6,349.8 322.7,350.8 323.7,351.6 324.7,352.3 325.8,352.7 326.8,353.0 327.9,353.1 328.9,352.9 329.9,352.5 331.0,351.8 332.0,350.9 333.0,349.7 334.1,348.3 335.1,346.6 336.2,344.6 337.2,342.4 338.2,340.0 339.3,337.3 340.3,334.5 341.3,331.5 342.4,328.3 343.4,325.0 344.4,321.7 345.5,318.5 346.5,315.3 347.6,312.4 348.6,309.7 349.6,307.4 350.7,305.6 351.7,304.4 352.7,304.1 353.8,304.8 354.8,306.7 355.9,310.1 356.9,315.1 357.9,322.0 359.0,331.2 360.0,342.9"/><path class="curve-d" d="M86 366 L109 366"/><text class="t-s" x="115" y="370">degree 15: wiggles</text></g><text class="t-b" x="420" y="40">Error (RMSE) by degree</text><g data-s="2"><text class="t-m" x="420" y="82">deg 1</text><rect class="bar-m" x="470" y="70" width="100" height="11" rx="2"/><text class="t-s" x="574" y="80">train 1,574</text><rect class="bar-ai" x="470" y="84" width="126" height="11" rx="2"/><text class="t-s" x="600" y="94">val 1,722</text></g><g data-s="3"><text class="t-m" x="420" y="122">deg 3</text><rect class="bar-m" x="470" y="110" width="71" height="11" rx="2"/><text class="t-s" x="545" y="120">train 1,406</text><rect class="bar-ok" x="470" y="124" width="83" height="11" rx="2"/><text class="t-s" x="557" y="134">val 1,472</text></g><g data-s="4"><text class="t-m" x="420" y="162">deg 9</text><rect class="bar-m" x="470" y="150" width="40" height="11" rx="2"/><text class="t-s" x="514" y="160">train 1,229</text><rect class="bar-ai" x="470" y="164" width="110" height="11" rx="2"/><text class="t-s" x="584" y="174">val 1,627</text></g><g data-s="4"><text class="t-m" x="420" y="202">deg 15</text><rect class="bar-m" x="470" y="190" width="30" height="11" rx="2"/><text class="t-s" x="504" y="200">train 1,173</text><rect class="bar-ai" x="470" y="204" width="106" height="11" rx="2"/><text class="t-s" x="580" y="214">val 1,603</text></g><text class="t-s" x="420" y="234">bars start at 1,000 · grey train · colour validation</text><g data-s="5"><rect class="n-warn" x="420" y="246" width="270" height="46" rx="8"/><text class="t-b" x="432" y="266">Gap = overfitting</text><text class="t-m" x="432" y="283">deg 15: 1,603 - 1,173 = 430</text></g><g data-s="6"><polyline class="ln ln-ok" points="50.0,159.6 51.0,161.6 52.1,163.5 53.1,165.5 54.1,167.4 55.2,169.3 56.2,171.1 57.3,173.0 58.3,174.8 59.3,176.7 60.4,178.5 61.4,180.2 62.4,182.0 63.5,183.8 64.5,185.5 65.6,187.2 66.6,188.9 67.6,190.6 68.7,192.2 69.7,193.9 70.7,195.5 71.8,197.1 72.8,198.7 73.8,200.3 74.9,201.8 75.9,203.4 77.0,204.9 78.0,206.4 79.0,207.9 80.1,209.4 81.1,210.8 82.1,212.2 83.2,213.7 84.2,215.1 85.3,216.4 86.3,217.8 87.3,219.2 88.4,220.5 89.4,221.8 90.4,223.1 91.5,224.4 92.5,225.6 93.5,226.9 94.6,228.1 95.6,229.3 96.7,230.5 97.7,231.7 98.7,232.8 99.8,234.0 100.8,235.1 101.8,236.2 102.9,237.3 103.9,238.4 104.9,239.4 106.0,240.5 107.0,241.5 108.1,242.5 109.1,243.5 110.1,244.5 111.2,245.4 112.2,246.4 113.2,247.3 114.3,248.2 115.3,249.1 116.4,250.0 117.4,250.9 118.4,251.7 119.5,252.6 120.5,253.4 121.5,254.2 122.6,255.0 123.6,255.7 124.6,256.5 125.7,257.3 126.7,258.0 127.8,258.7 128.8,259.4 129.8,260.1 130.9,260.8 131.9,261.4 132.9,262.1 134.0,262.7 135.0,263.3 136.1,263.9 137.1,264.5 138.1,265.1 139.2,265.7 140.2,266.2 141.2,266.7 142.3,267.3 143.3,267.8 144.3,268.3 145.4,268.8 146.4,269.3 147.5,269.7 148.5,270.2 149.5,270.6 150.6,271.0 151.6,271.5 152.6,271.9 153.7,272.3 154.7,272.7 155.8,273.0 156.8,273.4 157.8,273.8 158.9,274.1 159.9,274.5 160.9,274.8 162.0,275.1 163.0,275.4 164.0,275.7 165.1,276.0 166.1,276.3 167.2,276.6 168.2,276.9 169.2,277.1 170.3,277.4 171.3,277.6 172.3,277.9 173.4,278.1 174.4,278.3 175.5,278.6 176.5,278.8 177.5,279.0 178.6,279.2 179.6,279.4 180.6,279.6 181.7,279.8 182.7,280.0 183.7,280.2 184.8,280.4 185.8,280.5 186.9,280.7 187.9,280.9 188.9,281.1 190.0,281.2 191.0,281.4 192.0,281.6 193.1,281.7 194.1,281.9 195.2,282.1 196.2,282.2 197.2,282.4 198.3,282.5 199.3,282.7 200.3,282.9 201.4,283.0 202.4,283.2 203.4,283.4 204.5,283.5 205.5,283.7 206.6,283.9 207.6,284.1 208.6,284.2 209.7,284.4 210.7,284.6 211.7,284.8 212.8,285.0 213.8,285.2 214.8,285.4 215.9,285.6 216.9,285.8 218.0,286.0 219.0,286.3 220.0,286.5 221.1,286.7 222.1,287.0 223.1,287.2 224.2,287.5 225.2,287.8 226.3,288.0 227.3,288.3 228.3,288.6 229.4,288.9 230.4,289.2 231.4,289.5 232.5,289.9 233.5,290.2 234.5,290.6 235.6,290.9 236.6,291.3 237.7,291.7 238.7,292.0 239.7,292.4 240.8,292.8 241.8,293.3 242.8,293.7 243.9,294.1 244.9,294.6 246.0,295.0 247.0,295.5 248.0,296.0 249.1,296.5 250.1,297.0 251.1,297.5 252.2,298.0 253.2,298.6 254.2,299.1 255.3,299.7 256.3,300.3 257.4,300.9 258.4,301.5 259.4,302.1 260.5,302.7 261.5,303.3 262.5,304.0 263.6,304.6 264.6,305.3 265.7,305.9 266.7,306.6 267.7,307.3 268.8,308.0 269.8,308.7 270.8,309.5 271.9,310.2 272.9,310.9 273.9,311.7 275.0,312.4 276.0,313.2 277.1,313.9 278.1,314.7 279.1,315.5 280.2,316.3 281.2,317.1 282.2,317.8 283.3,318.6 284.3,319.4 285.4,320.2 286.4,321.0 287.4,321.8 288.5,322.6 289.5,323.4 290.5,324.2 291.6,325.0 292.6,325.8 293.6,326.6 294.7,327.4 295.7,328.1 296.8,328.9 297.8,329.7 298.8,330.4 299.9,331.2 300.9,331.9 301.9,332.6 303.0,333.3 304.0,334.0 305.1,334.7 306.1,335.4 307.1,336.0 308.2,336.6 309.2,337.3 310.2,337.8 311.3,338.4 312.3,339.0 313.3,339.5 314.4,340.0 315.4,340.4 316.5,340.9 317.5,341.3 318.5,341.7 319.6,342.0 320.6,342.3 321.6,342.6 322.7,342.9 323.7,343.1 324.7,343.3 325.8,343.4 326.8,343.5 327.9,343.6 328.9,343.6 329.9,343.6 331.0,343.5 332.0,343.4 333.0,343.3 334.1,343.1 335.1,342.8 336.2,342.6 337.2,342.2 338.2,341.9 339.3,341.4 340.3,341.0 341.3,340.5 342.4,339.9 343.4,339.3 344.4,338.7 345.5,338.0 346.5,337.2 347.6,336.5 348.6,335.7 349.6,334.8 350.7,333.9 351.7,333.0 352.7,332.0 353.8,331.0 354.8,330.0 355.9,329.0 356.9,327.9 357.9,326.8 359.0,325.7 360.0,324.6"/><path class="ln ln-ok" d="M86 383 L109 383"/><text class="t-s" x="115" y="387">degree 15 + ridge 0.01</text><text class="t-b" x="420" y="310">Ridge on degree 15 (val RMSE)</text><text class="t-m" x="420" y="332">a=0.0001</text><rect class="bar-ai" x="484" y="323" width="48" height="11" rx="2"/><text class="t-s" x="536" y="332">1,585 · max w 77,310</text><text class="t-m" x="420" y="352">a=0.01</text><rect class="bar-ok" x="484" y="343" width="41" height="11" rx="2"/><text class="t-s" x="529" y="352">1,504 · max w 12,719</text><text class="t-m" x="420" y="372">a=1</text><rect class="bar-ai" x="484" y="363" width="49" height="11" rx="2"/><text class="t-s" x="537" y="372">1,599 · max w 2,933</text></g><g data-s="7"><text class="t-m" x="420" y="392">a=100</text><rect class="bar-warn" x="484" y="383" width="85" height="11" rx="2"/><text class="t-s" x="573" y="392">2,041 · max w 413</text></g></svg>`,
        steps: [
          "The data: 40 real training matches from the synthetic generator. Attendance falls as the opponent gets weaker (higher rank), and each match has random noise of about 1,500 fans.",
          "Degree 1, a straight line. It cannot bend, so it misses the steep drop for top opponents. Training error 1,574, validation error 1,722: both high. That is underfitting (high bias).",
          "Degree 3, a gentle curve. Training error 1,406, validation error 1,472, the best of the four and close to the 1,500 noise floor. Nobody can predict the noise.",
          "Degrees 9 and 15. Training error keeps falling (1,229 and 1,173), but validation error rises to 1,627 and 1,603. The degree-15 curve bends to chase single noisy matches.",
          "The warning sign is the gap between the two errors. At degree 15 it is 1,603 - 1,173 = 430 fans. A growing gap with falling training error is overfitting (high variance).",
          "Ridge regularisation keeps degree 15 but punishes big weights. At strength 0.01 the largest weight shrinks from 77,310 to 12,719, the green curve calms down, and validation error drops to 1,504.",
          "Too much of it underfits again: at strength 100 the largest weight is 413 and both errors are about 2,050. Regularisation strength is a dial you tune on validation data."
        ],
        cap: "Real run on 40 synthetic training matches and 200 validation matches: flexibility lowers training error, but only the middle setting (degree 3, or degree 15 with ridge 0.01) lowers validation error." },
      how: `<p>Every model has some <b>capacity</b>: how many different shapes it can draw. Polynomial degree is the capacity dial here. A degree-<i>d</i> polynomial is a straight-line model fed with the extra columns rank², rank³ … rank<sup>d</sup>, so it can bend <i>d</i> − 1 times.</p>
<h4>Step 1: measure error the same way on both sets</h4>
<div class="formula">RMSE = √( (1/n) × Σ (actual − predicted)² )</div>
<p>RMSE (root mean squared error, from AI Module 12, lesson 3) is in fans, so you can read it directly. Compute it on the training rows and on held-out validation rows.</p>
<h4>Step 2: read the two numbers together</h4>
<div class="tbl"><table><thead><tr><th>pattern</th><th>what it means</th><th>here</th><th>fix</th></tr></thead><tbody>
<tr><td>both high, close together</td><td>underfitting (high bias)</td><td>degree 1: 1,574 / 1,722</td><td>more capacity, better features</td></tr>
<tr><td>both low, close together</td><td>good fit</td><td>degree 3: 1,406 / 1,472</td><td>stop here</td></tr>
<tr><td>train low, validation much higher</td><td>overfitting (high variance)</td><td>degree 15: 1,173 / 1,603</td><td>less capacity, regularise, more data</td></tr>
</tbody></table></div>
<p>Note the floor. The noise has a standard deviation of 1,500, so even the true formula would miss by about 1,500 on new matches. Degree 3 at 1,472 is already at that floor; any training error below it is the model learning noise.</p>
<h4>Step 3: regularise instead of cutting capacity</h4>
<p><b>Regularisation</b> adds a penalty for large weights to the loss the model minimises. Large weights are how a polynomial draws sharp wiggles, so penalising them smooths the curve.</p>
<div class="formula">Ridge (L2):  loss = Σ (y − ŷ)² + α × Σ w²<br>Lasso (L1):  loss = Σ (y − ŷ)² + α × Σ |w|</div>
<p>α (alpha) is the strength. The real run on degree 15:</p>
<div class="tbl"><table><thead><tr><th>ridge α</th><th>train RMSE</th><th>validation RMSE</th><th>largest weight</th></tr></thead><tbody>
<tr><td>0.0001</td><td>1,248</td><td>1,585</td><td>77,310</td></tr>
<tr><td><b>0.01</b></td><td>1,323</td><td><b>1,504</b></td><td>12,719</td></tr>
<tr><td>1</td><td>1,499</td><td>1,599</td><td>2,933</td></tr>
<tr><td>100</td><td>2,060</td><td>2,041</td><td>413</td></tr>
</tbody></table></div>
<p>Training error rises as α grows (the model is allowed less freedom) while validation error first falls, then rises. Pick α on validation data, never on test data.</p>
<h4>Step 4: lasso picks features</h4>
<p>Lasso's absolute-value penalty pushes weights to exactly zero. In an extra real run on the same degree-15 model, α = 1 kept 6 of the 15 polynomial terms (validation 1,522) and α = 10 kept 4 (validation 1,509). On the no-show data, logistic regression with an L1 penalty (α = 30) set <code>pay_upi</code> and <code>pay_card</code> to zero and kept <code>pay_cash</code>, which is exactly what the hidden rule uses. Test AUC stayed 0.710.</p>`,
      deep: `<h4>The bias–variance decomposition, measured</h4>
<p>For squared error, the expected error of a model on a new point splits into three parts:</p>
<div class="formula">expected error = bias² + variance + noise<br>bias = (average prediction over many training sets) − truth<br>variance = how much the prediction moves when the training set changes</div>
<p>Because the data is synthetic we know the truth, so we can measure each part. Extra real run: draw 300 fresh training sets of 40 matches, fit each degree, and compare the 300 predictions on a grid of ranks with the true formula (noise² = 1,500² = 2,250,000).</p>
<div class="tbl"><table><thead><tr><th>degree</th><th>bias²</th><th>variance</th><th>expected RMSE</th></tr></thead><tbody>
<tr><td>1</td><td>617,056</td><td>160,799</td><td>1,740</td></tr>
<tr><td>3</td><td>2,079</td><td>234,265</td><td>1,577</td></tr>
<tr><td>15</td><td>43,306</td><td>11,839,558</td><td>3,759</td></tr>
</tbody></table></div>
<p>The straight line is wrong in the same way every time (big bias, small variance). Degree 15 is right on average but wildly different from one training set to the next (variance 50 times degree 3's). Its 3,759 is much worse than the single run's 1,603 because, over 300 samples, some training sets leave a gap at the edge of the rank range and the curve shoots off there.</p>
<h4>Learning curves: is more data the fix?</h4>
<p>A <b>learning curve</b> trains on growing slices of data and plots train and test scores. On the 4,500 no-show training bookings, real run:</p>
<div class="tbl"><table><thead><tr><th>rows</th><th>full tree: train / test accuracy</th><th>logistic: train / test AUC</th></tr></thead><tbody>
<tr><td>100</td><td>1.000 / 0.755</td><td>0.907 / 0.706</td></tr>
<tr><td>1,000</td><td>1.000 / 0.726</td><td>0.738 / 0.700</td></tr>
<tr><td>4,500</td><td>0.999 / 0.716</td><td>0.726 / 0.710</td></tr>
</tbody></table></div>
<p>Logistic regression's gap closes (0.907 vs 0.706 becomes 0.726 vs 0.710): more data cured its variance, and it now sits at its bias limit. The unlimited tree stays at 100% train and about 72% test, worse than the 81.3% of predicting "everyone shows up". More rows do not help a model that memorises every row; limiting its capacity does (AI Module 12, lesson 6).</p>
<h4>Early stopping</h4>
<p>Models trained in rounds (boosting, neural networks) overfit over time. <b>Early stopping</b> holds out part of the training data and stops when that score stops improving. Extra real run: boosting on no-show with a 1,000-round budget stopped itself after 28 rounds, test AUC 0.674; forced to run all 1,000 rounds it scores 0.628.</p>
<p><b>What interviewers probe:</b> why L1 gives zeros (the penalty's corner at zero), why you must scale features before penalising (the penalty treats all weights alike), and that dropout, data augmentation and early stopping are regularisers too.</p>`,
      code: [{ t: "Degrees, ridge strengths and the train/validation gap (from run.py, real run)", lang: "Python", src: String.raw`import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import LinearRegression, Ridge
from sklearn.metrics import mean_squared_error

truth = lambda x: 17000 + 9000 * np.exp(-(x - 1) / 6)        # the hidden rule
rng = np.random.default_rng(5)
xs = np.sort(rng.uniform(1, 20, 40));  ys = truth(xs) + rng.normal(0, 1500, 40)    # 40 training matches
xv = np.sort(rng.uniform(1, 20, 200)); yv = truth(xv) + rng.normal(0, 1500, 200)   # 200 validation matches
rmse = lambda m, x, y: round(mean_squared_error(y, m.predict(x[:, None])) ** 0.5)

for d in (1, 3, 9, 15):
    m = make_pipeline(PolynomialFeatures(d), StandardScaler(), LinearRegression()).fit(xs[:, None], ys)
    print(f"degree {d:2}: train {rmse(m, xs, ys)}  val {rmse(m, xv, yv)}")
for a in (0.0001, 0.01, 1, 100):
    m = make_pipeline(PolynomialFeatures(15), StandardScaler(), Ridge(alpha=a)).fit(xs[:, None], ys)
    print(f"ridge alpha={a}: train {rmse(m, xs, ys)}  val {rmse(m, xv, yv)}  max|w| {np.abs(m[-1].coef_).max():.0f}")

# Real output:
# degree  1: train 1574  val 1722
# degree  3: train 1406  val 1472
# degree  9: train 1229  val 1627
# degree 15: train 1173  val 1603
# ridge alpha=0.0001: train 1248  val 1585  max|w| 77310
# ridge alpha=0.01: train 1323  val 1504  max|w| 12719
# ridge alpha=1: train 1499  val 1599  max|w| 2933
# ridge alpha=100: train 2060  val 2041  max|w| 413` },
      { t: "Measuring bias² and variance with 300 fresh training sets (extra real run: ml/extra/b/l05_extra.py)", lang: "Python", src: String.raw`grid = np.linspace(1.5, 19.5, 50); r2 = np.random.default_rng(55)
for d in (1, 3, 15):
    P = []
    for _ in range(300):                                   # a new set of 40 matches each time
        x_ = r2.uniform(1, 20, 40); y_ = truth(x_) + r2.normal(0, 1500, 40)
        m = make_pipeline(PolynomialFeatures(d), StandardScaler(), LinearRegression()).fit(x_[:, None], y_)
        P.append(m.predict(grid[:, None]))
    P = np.array(P)
    bias2 = np.mean((P.mean(0) - truth(grid)) ** 2)        # average fit vs the true curve
    var = np.mean(P.var(0))                                # spread of fits around their average
    print(f"degree {d}: bias^2 {bias2:,.0f}  variance {var:,.0f}  expected RMSE {np.sqrt(bias2 + var + 1500**2):,.0f}")

# Real output:
# degree 1: bias^2 617,056  variance 160,799  expected RMSE 1,740
# degree 3: bias^2 2,079  variance 234,265  expected RMSE 1,577
# degree 15: bias^2 43,306  variance 11,839,558  expected RMSE 3,759` }],
      prod: `<p><b>At work you rarely pick polynomial degrees</b>, but the same dial appears everywhere: tree depth, number of boosting rounds, network size, how many features you add. The habit is the same: always report training and validation scores side by side, and read the gap.</p>
<ul>
<li><b>Defaults are already regularised.</b> scikit-learn's <code>LogisticRegression</code> applies an L2 penalty with <code>alpha=1.0</code> unless you change it; <code>Ridge</code> and <code>Lasso</code> take <code>alpha</code>. On the 4,500 no-show rows the strength barely matters (test AUC 0.710 at α = 1, 0.711 at 300, 0.709 at 3,000) because the data is large relative to 11 weights. It matters a lot with few rows or many columns, such as text features.</li>
<li><b>Tune strength with cross-validation</b> (AI Module 12, lesson 11), on a log scale: 0.001, 0.01, 0.1, 1, 10.</li>
<li><b>Prefer more data</b> when the learning curve is still closing; prefer more capacity or better features when train and validation are both poor and close.</li>
<li><b>Overfitting to the validation set</b> is real: try 200 settings and pick the best, and the winner looks better than it is. Keep a final test set you touch once.</li>
</ul>
<p><b>Monitor</b> the train/validation gap on every retrain, and the live score against the validation score. A model that was fine at launch can be overfitted to last season once fans change.</p>
<div class="say"><b>Say it in an interview:</b> "I read training and validation error together. Both high is bias: add capacity or features. Training low and validation high is variance: regularise, simplify or get more data. On a 40-match attendance curve, degree 15 had the lowest training error, 1,173, but validation 1,603; degree 3 got 1,472, right at the 1,500 noise floor. Ridge at α 0.01 rescued degree 15 to 1,504 by shrinking its largest weight from 77,310 to 12,719."</div>
<p><b>Next:</b> the full-depth tree in the learning curve scored 100% on training rows and 72% on new ones. AI Module 12, lesson 6 opens up decision trees: how they choose splits, and how to stop them memorising.</p>`,
      quiz: [
        { q: "Model A: train RMSE 1,574, validation RMSE 1,722. Model B: train 1,173, validation 1,603. The noise floor is about 1,500. What is the best reading?", o: ["B is better in every way because both its errors are lower", "A underfits (both errors high), B overfits (train below the noise floor, big gap); something in between should beat both", "A overfits because its validation error is the highest", "Neither can be judged without a test set"], a: 1, why: "A's errors are both well above the floor and close together: bias. B's training error 1,173 is below the 1,500 noise floor, so it has learned noise, and its gap is 430. Degree 3 (1,406 / 1,472) beats both on validation." },
        { q: "Raising ridge α from 0.01 to 100 on the degree-15 model moved training RMSE from 1,323 to 2,060 and validation RMSE from 1,504 to 2,041. Why?", o: ["Ridge only works on small datasets", "Too strong a penalty forces weights so small (largest 413) that the curve cannot follow the real shape: underfitting", "A large α makes the model memorise the training data", "The validation set changed between runs"], a: 1, why: "Regularisation trades variance for bias. A little (0.01) removes wiggles; too much flattens the curve until both errors rise together, the signature of underfitting." },
        { q: "On the learning curve, a full-depth tree stays at 100% training accuracy and about 72% test accuracy from 100 to 4,500 rows. What should you do?", o: ["Collect much more data; the curve will close eventually", "Limit the tree's capacity (depth, leaf size, pruning) or use an ensemble, because it memorises every row however many there are", "Switch the metric to training accuracy", "Nothing: 100% training accuracy proves the model is right"], a: 1, why: "An unlimited tree can always carve a leaf per row, so more rows only means more leaves. Its test accuracy is even below the 81.3% of predicting 'everyone shows up'. Capacity limits fix it (lesson 6); averaging many trees fixes it better (lesson 7)." }
      ]
    },
{
      t: "Decision trees: splits, Gini and depth",
      zero: `<p>In AI Module 12, lesson 5 an unlimited tree scored 100% on its training rows and 72% on new ones. Here is a sensible tree. We trained one on the 4,500 no-show training bookings (synthetic data generated for the course, with a known hidden rule: rain and past no-shows both raise the chance of a no-show) and allowed it only two questions deep. Real run, the whole model (scikit-learn's printout, with each leaf's booking count and no-show rate from the same run after the arrows):</p>
<pre class="snip">|--- rain &lt;= 0.5
|   |--- past_no_shows &lt;= 1.5   →  3,165 bookings, 14.1% no-show
|   |--- past_no_shows &gt;  1.5   →    201 bookings, 34.8% no-show
|--- rain &gt;  0.5
|   |--- past_no_shows &lt;= 1.5   →  1,066 bookings, 26.7% no-show
|   |--- past_no_shows &gt;  1.5   →     68 bookings, 60.3% no-show</pre>
<p>Read it like a flowchart. Is it raining (rain is 1 or 0, so "≤ 0.5" means dry)? Has this fan missed two or more matches before? A rainy-day booking from a fan with two past no-shows lands in the last box, where 60.3% of training bookings were no-shows, so the tree predicts "no-show" with probability 0.603.</p>
<p>That is a <b>decision tree</b>: a set of yes/no questions learned from data, ending in <b>leaves</b> (the final boxes) that hold a prediction. Anyone can read it, and both questions it chose are in the hidden rule. This lesson shows how a tree picks its questions, why depth matters so much, and how to stop it memorising.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 490" role="img" aria-label="Gini impurity on an 8-row toy table, the real depth-2 no-show tree with leaf sizes and rates, and test AUC by tree depth"><text class="t-b" x="20" y="30">Toy table: 8 bookings (weather, distance, no-show?)</text><g data-s="1"><rect class="n-ai" x="20" y="44" width="76" height="50" rx="8"/><text class="t" x="58" y="64" text-anchor="middle">rain · far</text><text class="t-b" x="58" y="84" text-anchor="middle">no-show</text><rect class="n-ai" x="106" y="44" width="76" height="50" rx="8"/><text class="t" x="144" y="64" text-anchor="middle">rain · near</text><text class="t-b" x="144" y="84" text-anchor="middle">no-show</text><rect class="n-ai" x="192" y="44" width="76" height="50" rx="8"/><text class="t" x="230" y="64" text-anchor="middle">rain · far</text><text class="t-b" x="230" y="84" text-anchor="middle">no-show</text><rect class="n" x="278" y="44" width="76" height="50" rx="8"/><text class="t" x="316" y="64" text-anchor="middle">dry · far</text><text class="t-b" x="316" y="84" text-anchor="middle">came</text><rect class="n" x="364" y="44" width="76" height="50" rx="8"/><text class="t" x="402" y="64" text-anchor="middle">dry · near</text><text class="t-b" x="402" y="84" text-anchor="middle">came</text><rect class="n-ai" x="450" y="44" width="76" height="50" rx="8"/><text class="t" x="488" y="64" text-anchor="middle">dry · far</text><text class="t-b" x="488" y="84" text-anchor="middle">no-show</text><rect class="n" x="536" y="44" width="76" height="50" rx="8"/><text class="t" x="574" y="64" text-anchor="middle">dry · near</text><text class="t-b" x="574" y="84" text-anchor="middle">came</text><rect class="n-ai" x="622" y="44" width="76" height="50" rx="8"/><text class="t" x="660" y="64" text-anchor="middle">rain · near</text><text class="t-b" x="660" y="84" text-anchor="middle">no-show</text><text class="t-n" x="20" y="116">5 no-shows, 3 came: Gini = 1 - (5/8)² - (3/8)² = 0.469</text></g><g data-s="2"><text class="t-b" x="20" y="150">rain</text><rect class="bar-ai" x="20" y="158" width="16" height="16" rx="3"/><rect class="bar-ai" x="40" y="158" width="16" height="16" rx="3"/><rect class="bar-ai" x="60" y="158" width="16" height="16" rx="3"/><rect class="bar-ai" x="80" y="158" width="16" height="16" rx="3"/><text class="t-m" x="20" y="192">Gini 0</text><text class="t-b" x="120" y="150">dry</text><rect class="bar-m" x="120" y="158" width="16" height="16" rx="3"/><rect class="bar-m" x="140" y="158" width="16" height="16" rx="3"/><rect class="bar-ai" x="160" y="158" width="16" height="16" rx="3"/><rect class="bar-m" x="180" y="158" width="16" height="16" rx="3"/><text class="t-m" x="120" y="192">Gini 0.375</text><rect class="n-ok" x="220" y="146" width="130" height="48" rx="8"/><text class="t-b" x="285" y="166" text-anchor="middle">split on weather</text><text class="t-n" x="285" y="184" text-anchor="middle">weighted 0.188</text></g><g data-s="3"><text class="t-b" x="380" y="150">far</text><rect class="bar-ai" x="380" y="158" width="16" height="16" rx="3"/><rect class="bar-ai" x="400" y="158" width="16" height="16" rx="3"/><rect class="bar-m" x="420" y="158" width="16" height="16" rx="3"/><rect class="bar-ai" x="440" y="158" width="16" height="16" rx="3"/><text class="t-m" x="380" y="192">Gini 0.375</text><text class="t-b" x="480" y="150">near</text><rect class="bar-ai" x="480" y="158" width="16" height="16" rx="3"/><rect class="bar-m" x="500" y="158" width="16" height="16" rx="3"/><rect class="bar-m" x="520" y="158" width="16" height="16" rx="3"/><rect class="bar-ai" x="540" y="158" width="16" height="16" rx="3"/><text class="t-m" x="480" y="192">Gini 0.5</text><rect class="n-warn" x="580" y="146" width="130" height="48" rx="8"/><text class="t-b" x="645" y="166" text-anchor="middle">split on distance</text><text class="t-n" x="645" y="184" text-anchor="middle">weighted 0.438</text></g><path class="grid" d="M20 218 L700 218"/><g data-s="4"><text class="t-b" x="20" y="246">Real depth-2 tree, 4,500 training bookings</text><rect class="n-ai" x="150" y="262" width="150" height="40" rx="8"/><text class="t-b" x="225" y="280" text-anchor="middle">rain?</text><text class="t-s" x="225" y="295" text-anchor="middle">4,500 bookings · 18.7%</text></g><g data-s="5"><path class="ar" d="M200 302 L120 336"/><path class="ar" d="M250 302 L330 336"/><text class="t-s" x="128" y="312">dry</text><text class="t-s" x="306" y="312">rain</text><rect class="n" x="55" y="340" width="130" height="34" rx="8"/><text class="t" x="120" y="361" text-anchor="middle">past no-shows?</text><rect class="n" x="265" y="340" width="130" height="34" rx="8"/><text class="t" x="330" y="361" text-anchor="middle">past no-shows?</text><path class="ar" d="M100 374 L65 402"/><rect class="n" x="20" y="406" width="90" height="50" rx="8"/><text class="t-b" x="65" y="425" text-anchor="middle">3,165 rows</text><text class="t-n" x="65" y="443" text-anchor="middle">14.1%</text><path class="ar" d="M140 374 L170 402"/><rect class="n" x="125" y="406" width="90" height="50" rx="8"/><text class="t-b" x="170" y="425" text-anchor="middle">201 rows</text><text class="t-n" x="170" y="443" text-anchor="middle">34.8%</text><path class="ar" d="M310 374 L275 402"/><rect class="n" x="230" y="406" width="90" height="50" rx="8"/><text class="t-b" x="275" y="425" text-anchor="middle">1,066 rows</text><text class="t-n" x="275" y="443" text-anchor="middle">26.7%</text><path class="ar" d="M350 374 L380 402"/><rect class="n-warn" x="335" y="406" width="90" height="50" rx="8"/><text class="t-b" x="380" y="425" text-anchor="middle">68 rows</text><text class="t-n" x="380" y="443" text-anchor="middle">60.3%</text><text class="t-s" x="20" y="476">left branch: 0 or 1 past no-shows · right: 2 or more · % = no-show rate · red leaf predicts no-show</text></g><g data-s="6"><text class="t-b" x="470" y="246">Depth sweep: test AUC (leaves)</text><text class="t-m" x="470" y="273">depth 1</text><rect class="bar-ai" x="546" y="263" width="48" height="12" rx="2"/><text class="t-s" x="598" y="273">0.580 (2)</text><text class="t-m" x="470" y="295">depth 2</text><rect class="bar-ai" x="546" y="285" width="63" height="12" rx="2"/><text class="t-s" x="613" y="295">0.605 (4)</text><text class="t-m" x="470" y="317">depth 3</text><rect class="bar-ai" x="546" y="307" width="76" height="12" rx="2"/><text class="t-s" x="626" y="317">0.626 (8)</text><text class="t-m" x="470" y="339">depth 5</text><rect class="bar-ok" x="546" y="329" width="85" height="12" rx="2"/><text class="t-s" x="635" y="339">0.641 (32)</text><text class="t-m" x="470" y="361">depth 8</text><rect class="bar-ai" x="546" y="351" width="68" height="12" rx="2"/><text class="t-s" x="618" y="361">0.613 (149)</text><text class="t-m" x="470" y="383">no limit</text><rect class="bar-warn" x="546" y="373" width="27" height="12" rx="2"/><text class="t-s" x="577" y="383">0.545 (1,105)</text><text class="t-s" x="470" y="402">full tree: train accuracy 0.999</text></g><g data-s="7"><text class="t-m" x="470" y="428">pruned</text><rect class="bar-ok" x="546" y="418" width="100" height="12" rx="2"/><text class="t-s" x="650" y="428">0.667 (10)</text><text class="t-s" x="470" y="448">cost-complexity pruning, ccp_alpha 0.001</text></g></svg>`,
        steps: [
          "A toy table of 8 bookings. 5 were no-shows (blue), 3 came. Gini impurity measures how mixed a group is: 1 - (5/8)² - (3/8)² = 0.469. A pure group has Gini 0.",
          "Try splitting on weather. The 4 rain bookings are all no-shows (Gini 0). The 4 dry ones have 1 no-show in 4 (Gini 0.375). Weighted by size: 0.5 × 0 + 0.5 × 0.375 = 0.188.",
          "Try splitting on distance. Far: 3 of 4 (Gini 0.375). Near: 2 of 4 (Gini 0.5). Weighted: 0.438. The tree keeps the split with the lowest weighted impurity, so weather wins.",
          "The real tree does exactly this on 4,500 training bookings with 11 columns, trying every column and every cut point. The best first question is rain. The overall no-show rate is 18.7%.",
          "Each side is split again on past no-shows at 1.5. The four leaves hold 3,165, 201, 1,066 and 68 bookings with no-show rates from 14.1% to 60.3%. Only the last one predicts no-show at a 0.5 cut-off.",
          "Depth is the capacity dial. Test AUC rises from 0.580 (depth 1, 2 leaves) to 0.641 (depth 5, 32 leaves), then falls. The unlimited tree grows 1,105 leaves, is 99.9% right on training rows and has test AUC 0.545, close to a coin flip.",
          "Pruning grows the full tree and then cuts back branches that do not earn their size. With ccp_alpha 0.001 it keeps 10 leaves and reaches test AUC 0.667, the best single tree in these runs."
        ],
        cap: "Real runs: Gini by hand on 8 toy rows, then the same rule picking rain and past no-shows on 4,500 synthetic bookings; depth 5 or a pruned tree generalises, the unlimited tree memorises." },
      how: `<p>A tree is grown from the top, one split at a time. At each <b>node</b> (a box holding some training rows) the algorithm, called CART (classification and regression trees), does the same four things.</p>
<h4>1. Measure how mixed the node is</h4>
<div class="formula">Gini = 1 − Σ p<sub>k</sub>²   (p<sub>k</sub> = share of rows in class k)<br>toy root: 1 − (5/8)² − (3/8)² = 1 − 0.391 − 0.141 = 0.469</div>
<p>Gini is the chance that two rows picked at random from the node have different labels. 0 means pure; 0.5 is the worst for two classes.</p>
<h4>2. Try every possible split</h4>
<p>For a yes/no column there is one split. For a number column, sort the values and try a cut between each pair of neighbouring values; that is why the real tree says <code>past_no_shows &lt;= 1.5</code>: 1.5 sits between 1 and 2.</p>
<h4>3. Score each split by weighted child impurity</h4>
<div class="formula">weighted = (n<sub>left</sub>/n) × Gini<sub>left</sub> + (n<sub>right</sub>/n) × Gini<sub>right</sub></div>
<div class="tbl"><table><thead><tr><th>split</th><th>left group</th><th>right group</th><th>weighted Gini</th></tr></thead><tbody>
<tr><td>weather</td><td>rain: 1,1,1,1 → 0</td><td>dry: 0,0,1,0 → 0.375</td><td><b>0.188</b></td></tr>
<tr><td>distance</td><td>far: 1,1,0,1 → 0.375</td><td>near: 1,0,0,1 → 0.5</td><td>0.438</td></tr>
</tbody></table></div>
<p>The drop from the parent (0.469 − 0.188 = 0.281 for weather) is the split's gain. The biggest gain wins.</p>
<h4>4. Recurse until a stopping rule fires</h4>
<p>Repeat on each child. Stop when a node is pure, or when a limit is hit: <code>max_depth</code> (questions in a row), <code>min_samples_leaf</code> (smallest allowed leaf) or <code>ccp_alpha</code> (pruning strength). A leaf predicts the share of each class among its training rows; for regression it predicts the mean, and splits are scored by how much they reduce squared error instead of Gini.</p>
<h4>Depth decides everything</h4>
<p>Real run on no-show, same split as every lesson:</p>
<div class="tbl"><table><thead><tr><th>max depth</th><th>leaves</th><th>train accuracy</th><th>test accuracy</th><th>test AUC</th></tr></thead><tbody>
<tr><td>1</td><td>2</td><td>0.813</td><td>0.813</td><td>0.580</td></tr>
<tr><td>2</td><td>4</td><td>0.816</td><td>0.817</td><td>0.605</td></tr>
<tr><td>3</td><td>8</td><td>0.818</td><td>0.815</td><td>0.626</td></tr>
<tr><td>5</td><td>32</td><td>0.826</td><td>0.811</td><td><b>0.641</b></td></tr>
<tr><td>8</td><td>149</td><td>0.845</td><td>0.807</td><td>0.613</td></tr>
<tr><td>no limit</td><td>1,105</td><td>0.999</td><td>0.716</td><td>0.545</td></tr>
</tbody></table></div>
<p>Accuracy hides the story: depth 1 scores 0.813 only because both leaves predict "came", the same as guessing. AUC (AI Module 12, lesson 4) shows the ranking getting better to depth 5, then collapsing as leaves shrink to single bookings.</p>`,
      deep: `<h4>Gini or entropy?</h4>
<div class="formula">entropy = − Σ p<sub>k</sub> log₂ p<sub>k</sub>     information gain = parent − weighted children</div>
<p>Extra real run on the toy table: root entropy 0.954, weather split 0.406 (gain 0.548), distance split 0.906 (gain 0.048). Same winner as Gini. In practice the two criteria pick the same split almost always; Gini skips the logarithm, so it is the scikit-learn default.</p>
<h4>Why trees overfit, and three ways to stop it</h4>
<p>Each split halves the data, so at depth 10 a leaf may hold a handful of bookings and its "probability" is noise. Extra real runs on no-show:</p>
<div class="tbl"><table><thead><tr><th>control</th><th>leaves</th><th>test AUC</th></tr></thead><tbody>
<tr><td>none (min_samples_leaf 1)</td><td>1,105</td><td>0.545</td></tr>
<tr><td>min_samples_leaf 20</td><td>160</td><td>0.622</td></tr>
<tr><td>min_samples_leaf 100</td><td>34</td><td>0.657</td></tr>
<tr><td>ccp_alpha 0.0005</td><td>42</td><td>0.646</td></tr>
<tr><td>ccp_alpha 0.001</td><td>10</td><td><b>0.667</b></td></tr>
<tr><td>ccp_alpha 0.005</td><td>2</td><td>0.580</td></tr>
</tbody></table></div>
<p><b>Cost-complexity pruning</b> grows the full tree, then removes the branch whose removal costs the least training impurity per leaf saved, again and again. ccp_alpha is the price of one leaf. It usually beats a fixed depth because it can keep a deep branch where the data supports it and cut a shallow one where it does not.</p>
<h4>Properties an interviewer expects you to know</h4>
<ul>
<li><b>No scaling needed.</b> A split only asks "is x below a cut?", so multiplying a column by 1,000 changes nothing.</li>
<li><b>Interactions for free.</b> The rain branch and the dry branch can split differently, which a plain linear model cannot do without a hand-made cross term.</li>
<li><b>Step functions.</b> A tree approximates a smooth trend with stairs. The no-show rule is smooth (each extra km adds a little), so a single tree trails logistic regression here: 0.641 vs 0.710.</li>
<li><b>Few distinct scores.</b> A depth-1 tree gives only two probabilities (0.153 and 0.287 in the real run), so its ranking has huge ties; that is part of its 0.580 AUC.</li>
<li><b>Unstable.</b> Change a few rows and the top split can flip, rebuilding the whole tree. This high variance is exactly what ensembles fix.</li>
<li><b>Greedy.</b> Each split is the best one now, not the best tree overall; finding the optimal tree is NP-hard.</li>
<li><b>Cost.</b> Training is about O(features × n log n) per level; prediction is one path of depth d, microseconds.</li>
</ul>`,
      code: [{ t: "Gini by hand, then the depth sweep on no-show (from run.py, real run)", lang: "Python", src: String.raw`import numpy as np
from sklearn.tree import DecisionTreeClassifier, export_text
from sklearn.metrics import accuracy_score, roc_auc_score
# Xtr, Xte, ytr, yte, feat: the no-show split from lesson 1 (4,500 train / 1,500 test, 11 columns)

toy = [("rain", "far", 1), ("rain", "near", 1), ("rain", "far", 1), ("dry", "far", 0),
       ("dry", "near", 0), ("dry", "far", 1), ("dry", "near", 0), ("rain", "near", 1)]
def gini(ys):
    p = np.mean(ys); return 1 - (p ** 2 + (1 - p) ** 2)
def split_gini(col, value):
    L = [r[2] for r in toy if r[col] == value]; R = [r[2] for r in toy if r[col] != value]
    return (len(L) * gini(L) + len(R) * gini(R)) / len(toy)
print("root", round(gini([r[2] for r in toy]), 3), "weather", round(split_gini(0, "rain"), 3),
      "distance", round(split_gini(1, "far"), 3))

for d in (1, 2, 3, 5, 8, None):
    m = DecisionTreeClassifier(max_depth=d, random_state=0).fit(Xtr, ytr)
    print(d, m.get_n_leaves(), round(accuracy_score(ytr, m.predict(Xtr)), 3), round(accuracy_score(yte, m.predict(Xte)), 3),
          round(roc_auc_score(yte, m.predict_proba(Xte)[:, 1]), 3))
print(export_text(DecisionTreeClassifier(max_depth=2, random_state=0).fit(Xtr, ytr), feature_names=feat, show_weights=True))

# Real output:
# root 0.469 weather 0.188 distance 0.438
# 1 2 0.813 0.813 0.58
# 2 4 0.816 0.817 0.605
# 3 8 0.818 0.815 0.626
# 5 32 0.826 0.811 0.641
# 8 149 0.845 0.807 0.613
# None 1105 0.999 0.716 0.545
# |--- rain <= 0.50
# |   |--- past_no_shows <= 1.50
# |   |   |--- weights: [2719.00, 446.00] class: 0
# |   |--- past_no_shows >  1.50
# |   |   |--- weights: [131.00, 70.00] class: 0
# |--- rain >  0.50
# |   |--- past_no_shows <= 1.50
# |   |   |--- weights: [781.00, 285.00] class: 0
# |   |--- past_no_shows >  1.50
# |   |   |--- weights: [27.00, 41.00] class: 1` },
      { t: "Pruning and minimum leaf size (extra real run: ml/extra/b/l06_extra.py)", lang: "Python", src: String.raw`for a in (0.0, 0.0005, 0.001, 0.002, 0.005):
    m = DecisionTreeClassifier(ccp_alpha=a, random_state=0).fit(Xtr, ytr)
    print(f"ccp_alpha={a}: leaves {m.get_n_leaves()}  test_auc {roc_auc_score(yte, m.predict_proba(Xte)[:, 1]):.3f}")
for k in (1, 20, 100, 300):
    m = DecisionTreeClassifier(min_samples_leaf=k, random_state=0).fit(Xtr, ytr)
    print(f"min_samples_leaf={k}: leaves {m.get_n_leaves()}  depth {m.get_depth()}  test_auc {roc_auc_score(yte, m.predict_proba(Xte)[:, 1]):.3f}")

# Real output:
# ccp_alpha=0.0: leaves 1105  test_auc 0.545
# ccp_alpha=0.0005: leaves 42  test_auc 0.646
# ccp_alpha=0.001: leaves 10  test_auc 0.667
# ccp_alpha=0.002: leaves 6  test_auc 0.625
# ccp_alpha=0.005: leaves 2  test_auc 0.580
# min_samples_leaf=1: leaves 1105  depth 30  test_auc 0.545
# min_samples_leaf=20: leaves 160  depth 17  test_auc 0.622
# min_samples_leaf=100: leaves 34  depth 9  test_auc 0.657
# min_samples_leaf=300: leaves 10  depth 6  test_auc 0.657` }],
      prod: `<p><b>Where a single tree earns its place at work:</b></p>
<ul>
<li><b>Rules people must read.</b> A depth-3 tree is eight lines a stadium operations manager can check and sign off. Regulated decisions (credit, insurance, refunds) often need exactly that.</li>
<li><b>Exploring data.</b> Fit a shallow tree to find which columns and cut points matter before building anything bigger. Here it surfaced rain and past no-shows in milliseconds.</li>
<li><b>Turning a model into code.</b> A small tree can be exported as if/else statements and run anywhere, even in a Go service or a SQL query, with no ML library.</li>
<li><b>Building block.</b> Most of the time you will use many trees together (AI Module 12, lesson 7), and every setting here (depth, leaf size) carries over.</li>
</ul>
<p><b>Pitfalls.</b> Never ship an unlimited tree: its 99.9% training accuracy is memorisation. Do not read a deep tree's structure as the truth; retrain on slightly different data and the top split can change. Leaf probabilities from small leaves are badly calibrated (lesson 4), so calibrate before using them as risks. Trees cannot extrapolate: a regression tree never predicts above the largest value it saw, which matters for capped targets like attendance.</p>
<p><b>Monitor</b> the share of traffic reaching each leaf. If the 60.3% leaf suddenly gets five times its usual share, the inputs have shifted, perhaps a rainy month.</p>
<div class="say"><b>Say it in an interview:</b> "A tree picks the split that most reduces impurity, Gini by default, by trying every column and cut point, then recurses. On eight toy bookings weather gives weighted Gini 0.188 against 0.438 for distance, so weather wins. Depth is the capacity dial: on 4,500 bookings test AUC peaked at depth 5 with 0.641, while the unlimited tree grew 1,105 leaves and fell to 0.545. I control it with depth, minimum leaf size or cost-complexity pruning, which gave 0.667 with 10 leaves."</div>
<p><b>Next:</b> one tree is unstable and blocky. AI Module 12, lesson 7 averages hundreds of them (random forests) or chains them so each fixes the last one's mistakes (gradient boosting), and shows where that wins and where it does not.</p>`,
      quiz: [
        { q: "A node holds 4 no-shows and 0 attended. A second node holds 2 and 2. What are their Gini impurities?", o: ["0 and 0.5", "1 and 0", "0.5 and 0", "0.25 and 0.25"], a: 0, why: "Gini = 1 − Σ p². Pure node: 1 − 1² − 0² = 0. Half and half: 1 − 0.5² − 0.5² = 0.5, the worst possible for two classes. Splits are chosen to move rows from nodes like the second towards nodes like the first." },
        { q: "The depth-1 no-show tree has 81.3% test accuracy, exactly the share of fans who show up. Why?", o: ["It is broken and predicts randomly", "Both leaves have no-show rates below 50% (15.3% and 28.7%), so both predict 'came'; accuracy cannot see that the ranking improved (AUC 0.580)", "Depth 1 always equals the base rate", "The test set has no no-shows"], a: 1, why: "A leaf predicts its majority class at a 0.5 cut-off. Rain raises the rate to 28.7% but not above half, so every prediction is 'came'. The probabilities still rank risky bookings higher, which AUC measures and accuracy ignores." },
        { q: "Why do you not need to standardise features before training a decision tree?", o: ["Trees standardise internally", "A split only compares a value with a cut point, and rescaling a column moves the cut point with it, so the same rows go left and right", "Trees only work with yes/no columns", "Because trees use Gini instead of a loss function"], a: 1, why: "Scaling is monotonic: if distance ≤ 12 km before, it is ≤ 12,000 m after. The order of rows is unchanged, so every possible split, and the tree, is identical. Distance-based or penalised models (k-NN, regularised logistic) do need scaling (lesson 8)." }
      ]
    },
{
      t: "Ensembles: random forests and gradient boosting",
      zero: `<p>In AI Module 12, lesson 6 a single tree was readable but unstable. Now combine hundreds of them. Riverside FC is launching a new away kit and wants to know which fans will buy it in launch week. Here are four of the 5,000 fans (synthetic data generated for the course, with a known hidden rule: regulars with 8+ visits who use the app 12+ times buy; so do under-30s who went to the derby; so do big spenders above ₹15,000 who did not buy a kit last season; then 12% of labels are flipped at random):</p>
<div class="tbl"><table><thead><tr><th>visits</th><th>app sessions</th><th>derby</th><th>age</th><th>season spend ₹</th><th>kit last season</th><th>bought?</th></tr></thead><tbody>
<tr><td>13</td><td>19</td><td>no</td><td>38</td><td>5,743</td><td>no</td><td>yes</td></tr>
<tr><td>16</td><td>3</td><td>yes</td><td>26</td><td>20,548</td><td>yes</td><td>yes</td></tr>
<tr><td>9</td><td>26</td><td>yes</td><td>64</td><td>6,324</td><td>no</td><td>no (a flipped label)</td></tr>
<tr><td>5</td><td>11</td><td>no</td><td>49</td><td>4,175</td><td>no</td><td>no</td></tr>
</tbody></table></div>
<p>Four models, same 3,750 training fans, scored on 1,250 test fans. Real run:</p>
<div class="tbl"><table><thead><tr><th>model</th><th>test AUC</th><th>test accuracy</th></tr></thead><tbody>
<tr><td>logistic regression</td><td>0.788</td><td>0.718</td></tr>
<tr><td>one decision tree (depth 5)</td><td>0.883</td><td>0.876</td></tr>
<tr><td>random forest (300 trees)</td><td><b>0.885</b></td><td><b>0.879</b></td></tr>
<tr><td>gradient boosting</td><td>0.884</td><td>0.870</td></tr>
</tbody></table></div>
<p>With 12% of labels flipped, the best any model can reach is about 88% accuracy. The tree models are at that ceiling; logistic regression is 16 points short, because a straight line cannot draw "8 or more visits <em>and</em> 12 or more sessions". An <b>ensemble</b> is many models whose predictions are combined. This lesson covers the two families that win most tabular problems, and a dataset where they lose.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 512" role="img" aria-label="Upsell and no-show test AUC for logistic regression, a tree, a random forest and boosting; bagging and boosting mechanics with real numbers; boosting rounds overfitting; training and prediction times"><text class="t-b" x="20" y="28">Upsell, 5,000 fans: test AUC</text><g data-s="1"><text class="t" x="20" y="51">logistic</text><rect class="bar-warn" x="140" y="40" width="94" height="13" rx="2"/><text class="t-n" x="240" y="51">0.788</text></g><g data-s="1"><text class="t" x="20" y="73">1 tree, depth 5</text><rect class="bar-ai" x="140" y="62" width="142" height="13" rx="2"/><text class="t-n" x="288" y="73">0.883</text></g><g data-s="3"><text class="t" x="20" y="95">random forest</text><rect class="bar-ok" x="140" y="84" width="142" height="13" rx="2"/><text class="t-n" x="288" y="95">0.885</text></g><g data-s="4"><text class="t" x="20" y="117">boosting</text><rect class="bar-ok" x="140" y="106" width="142" height="13" rx="2"/><text class="t-n" x="288" y="117">0.884</text></g><text class="t-s" x="20" y="140" data-s="1">bars start at 0.6 · rule: thresholds and interactions</text><g data-s="5"><text class="t-b" x="20" y="186">No-show, 6,000 bookings: test AUC</text></g><g data-s="5"><text class="t" x="20" y="209">logistic</text><rect class="bar-ok" x="140" y="198" width="55" height="13" rx="2"/><text class="t-n" x="201" y="209">0.710</text></g><g data-s="5"><text class="t" x="20" y="231">random forest</text><rect class="bar-ai" x="140" y="220" width="39" height="13" rx="2"/><text class="t-n" x="185" y="231">0.678</text></g><g data-s="5"><text class="t" x="20" y="253">boosting</text><rect class="bar-ai" x="140" y="242" width="33" height="13" rx="2"/><text class="t-n" x="179" y="253">0.666</text></g><g data-s="5"><text class="t" x="20" y="275">1 tree, depth 5</text><rect class="bar-warn" x="140" y="264" width="21" height="13" rx="2"/><text class="t-n" x="166" y="275">0.641</text></g><text class="t-s" x="20" y="300" data-s="5">bars start at 0.6 · rule: smooth, nearly linear</text><g data-s="7"><text class="t-b" x="20" y="336">Speed on 4,500 rows (one laptop)</text><text class="t-s" x="230" y="356" text-anchor="end">train</text><text class="t-s" x="330" y="356" text-anchor="end">predict 1,000</text><text class="t" x="20" y="376">logistic</text><text class="t-m" x="230" y="376" text-anchor="end">3.0 ms</text><text class="t-m" x="330" y="376" text-anchor="end">0.19 ms</text><text class="t" x="20" y="398">1 tree, depth 5</text><text class="t-m" x="230" y="398" text-anchor="end">3.1 ms</text><text class="t-m" x="330" y="398" text-anchor="end">0.09 ms</text><text class="t" x="20" y="420">forest, 300 trees</text><text class="t-m" x="230" y="420" text-anchor="end">329.0 ms</text><text class="t-m" x="330" y="420" text-anchor="end">28.3 ms</text><text class="t" x="20" y="442">boosting</text><text class="t-m" x="230" y="442" text-anchor="end">81.7 ms</text><text class="t-m" x="330" y="442" text-anchor="end">1.38 ms</text></g><g data-s="2"><text class="t-b" x="380" y="28">Bagging: one full tree per resample</text><rect class="n" x="380" y="40" width="56" height="40" rx="8"/><text class="t-s" x="408" y="56" text-anchor="middle">tree 1</text><text class="t-n" x="408" y="72" text-anchor="middle">0.773</text><rect class="n" x="444" y="40" width="56" height="40" rx="8"/><text class="t-s" x="472" y="56" text-anchor="middle">tree 2</text><text class="t-n" x="472" y="72" text-anchor="middle">0.760</text><rect class="n" x="508" y="40" width="56" height="40" rx="8"/><text class="t-s" x="536" y="56" text-anchor="middle">tree 3</text><text class="t-n" x="536" y="72" text-anchor="middle">0.772</text><rect class="n" x="572" y="40" width="56" height="40" rx="8"/><text class="t-s" x="600" y="56" text-anchor="middle">tree 4</text><text class="t-n" x="600" y="72" text-anchor="middle">0.786</text><rect class="n" x="636" y="40" width="56" height="40" rx="8"/><text class="t-s" x="664" y="56" text-anchor="middle">tree 5</text><text class="t-n" x="664" y="72" text-anchor="middle">0.775</text></g><g data-s="3"><path class="ar" d="M408 84 L490 124"/><path class="ar" d="M472 84 L510 124"/><path class="ar" d="M536 84 L530 124"/><path class="ar" d="M600 84 L550 124"/><path class="ar" d="M664 84 L570 124"/><rect class="n-ok" x="450" y="130" width="160" height="34" rx="8"/><text class="t-b" x="530" y="151" text-anchor="middle">average 300 trees</text><text class="t-n" x="620" y="151">AUC 0.885</text></g><g data-s="4"><text class="t-b" x="380" y="186">Boosting: each tree fixes the last errors</text><rect class="n" x="380" y="198" width="58" height="40" rx="8"/><text class="t-s" x="409" y="214" text-anchor="middle">mean</text><text class="t-n" x="409" y="230" text-anchor="middle">4,011</text><rect class="n" x="446" y="198" width="58" height="40" rx="8"/><text class="t-s" x="475" y="214" text-anchor="middle">+tree 1</text><text class="t-n" x="475" y="230" text-anchor="middle">3,779</text><path class="ar" d="M438 218 L444 218"/><rect class="n" x="512" y="198" width="58" height="40" rx="8"/><text class="t-s" x="541" y="214" text-anchor="middle">+tree 2</text><text class="t-n" x="541" y="230" text-anchor="middle">3,576</text><path class="ar" d="M504 218 L510 218"/><rect class="n" x="578" y="198" width="58" height="40" rx="8"/><text class="t-s" x="607" y="214" text-anchor="middle">+tree 3</text><text class="t-n" x="607" y="230" text-anchor="middle">3,413</text><path class="ar" d="M570 218 L576 218"/><rect class="n-ok" x="644" y="198" width="58" height="40" rx="8"/><text class="t-s" x="673" y="214" text-anchor="middle">100 trees</text><text class="t-n" x="673" y="230" text-anchor="middle">1,035</text><path class="ar" d="M636 218 L642 218"/><text class="t-s" x="380" y="256">attendance, training error (MAE, fans), learning rate 0.1</text><text class="t-s" x="380" y="272">test MAE 3,663 at the mean, 1,683 after 100 trees</text></g><g data-s="6"><text class="t-b" x="380" y="336">No-show boosting: more rounds</text><path class="grid" fill="none" d="M390 360 L390 490 L690 490"/><text class="t-s" x="386" y="494" text-anchor="end">0.6</text><text class="t-s" x="386" y="429" text-anchor="end">0.8</text><text class="t-s" x="386" y="364" text-anchor="end">1.0</text><polyline class="curve-faint" points="400,433 494,401 535,382 599,363 670,360"/><polyline class="curve" points="400,464 494,465 535,469 599,477 670,481"/><circle class="dot" cx="400" cy="433" r="3"/><circle class="dot-q" cx="400" cy="464" r="3.5"/><text class="t-s" x="400" y="504" text-anchor="middle">10</text><circle class="dot" cx="494" cy="401" r="3"/><circle class="dot-q" cx="494" cy="465" r="3.5"/><text class="t-s" x="494" y="504" text-anchor="middle">50</text><circle class="dot" cx="535" cy="382" r="3"/><circle class="dot-q" cx="535" cy="469" r="3.5"/><text class="t-s" x="535" y="504" text-anchor="middle">100</text><circle class="dot" cx="599" cy="363" r="3"/><circle class="dot-q" cx="599" cy="477" r="3.5"/><text class="t-s" x="599" y="504" text-anchor="middle">300</text><circle class="dot" cx="670" cy="360" r="3"/><circle class="dot-q" cx="670" cy="481" r="3.5"/><text class="t-s" x="670" y="504" text-anchor="middle">1000</text><text class="t-s" x="666" y="352" text-anchor="end">train 0.776 → 1.000</text><text class="t-n" x="535" y="451" text-anchor="middle">test 0.679 → 0.628</text></g></svg>`,
        steps: [
          "Upsell, where the hidden rule is made of thresholds. Logistic regression reaches test AUC 0.788. One depth-5 tree, which can draw thresholds and combinations, reaches 0.883.",
          "Bagging (bootstrap aggregating). Draw a bootstrap sample (as many rows as the data, picked with replacement) and grow a full tree on it. Do it five times: test AUCs from 0.760 to 0.786. Each tree alone is noisy.",
          "Average 300 such trees and the noise cancels: the random forest scores 0.885. A random forest also lets each split look at only a random subset of columns, so the trees make different mistakes.",
          "Boosting builds trees in sequence. Start from the average attendance, fit a small tree to what is still wrong, add a tenth of it, repeat. Training error falls 4,011, 3,779, 3,576, 3,413 … 1,035 fans after 100 trees. On upsell, gradient boosting scores 0.884.",
          "Now the no-show data, whose hidden rule is a smooth, nearly linear formula. The order flips: logistic regression 0.710, random forest 0.678, boosting 0.666, one tree 0.641.",
          "Boosting keeps learning the training data: train AUC goes from 0.776 at 10 rounds to 1.000 at 1,000, while test AUC drops from 0.679 to 0.628. More rounds means more overfitting unless you stop early.",
          "Cost. On 4,500 rows logistic regression trains in 3.0 ms and predicts 1,000 rows in 0.19 ms. The 300-tree forest takes 329 ms and 28.3 ms, about 150 times slower to predict. Boosting sits between."
        ],
        cap: "Real runs on synthetic data: trees and ensembles win clearly when the rule has thresholds (upsell), and lose to a simple linear model when the rule is smooth (no-show)." },
      how: `<h4>Bagging and random forests: average away the variance</h4>
<p>A deep tree has low bias but high variance (AI Module 12, lesson 5): retrain it on slightly different rows and it changes a lot. Averaging many such trees keeps the low bias and shrinks the variance.</p>
<ol>
<li>Draw a <b>bootstrap sample</b>: n rows chosen at random <em>with replacement</em> from the n training rows. About 63% of rows appear at least once; the other 37% are "out of bag".</li>
<li>Grow a deep tree on it. In a <b>random forest</b>, each split may only consider a random subset of columns (by default √11 ≈ 3 of the 11 no-show columns). This makes the trees more different from each other.</li>
<li>Repeat 100 to 500 times, in parallel.</li>
<li>Predict by averaging the trees' probabilities.</li>
</ol>
<p>Extra real run on upsell: 1 tree 0.859, 10 trees 0.880, 50 trees 0.883, 300 trees 0.885. More trees never hurts accuracy; it only costs time. The out-of-bag rows give a free validation score: 0.882 accuracy at 300 trees, close to the 0.879 test accuracy, with no separate validation set.</p>
<h4>Gradient boosting: fix the remaining errors, one small tree at a time</h4>
<p>Boosting starts simple and adds trees in sequence. Each new tree is fitted to the current errors. For squared error the errors are just the residuals:</p>
<div class="formula">F₀(x) = average of y<br>residual = y − F<sub>m−1</sub>(x)<br>F<sub>m</sub>(x) = F<sub>m−1</sub>(x) + η × tree<sub>m</sub>(x)   (η = learning rate, e.g. 0.1)</div>
<div class="worked"><b>Worked example (extra real run, written by hand on the attendance data)</b><br>Round 0 predicts the training mean, 23,769 fans for every match: training MAE 4,011, test MAE 3,663.<br>Round 1 fits a depth-3 tree to the residuals and adds 0.1 × its output: training MAE 3,779.<br>Rounds 2 and 3: 3,576 and 3,413. Round 10: 2,528. Round 100: training 1,035, test 1,683.<br>Round 300: training 726, test 1,699. Training error keeps falling; test error has stopped improving.</div>
<p>The trees are small (depth 3 to 8) and each one only nudges the prediction. The learning rate η trades rounds for safety: smaller η needs more trees but overfits more gently. For classification the same idea works on log loss: the "residual" is y − p, the gap between the label and the predicted probability.</p>
<h4>Bagging vs boosting</h4>
<div class="tbl"><table><thead><tr><th></th><th>bagging / random forest</th><th>gradient boosting</th></tr></thead><tbody>
<tr><td>trees</td><td>deep, independent, in parallel</td><td>shallow, in sequence</td></tr>
<tr><td>mainly reduces</td><td>variance</td><td>bias (and then variance, if you stop in time)</td></tr>
<tr><td>more trees</td><td>never hurts accuracy</td><td>eventually overfits</td></tr>
<tr><td>tuning effort</td><td>low: defaults work</td><td>higher: rounds, learning rate, depth</td></tr>
<tr><td>usual winner</td><td>a strong, safe baseline</td><td>the top score on most tabular data</td></tr>
</tbody></table></div>`,
      deep: `<h4>Why averaging works, in one formula</h4>
<div class="formula">Var(average of B trees) = ρσ² + (1 − ρ) σ² / B</div>
<p>σ² is one tree's variance and ρ the correlation between trees. More trees (B) kill the second term; only lower correlation shrinks the first. That is why random forests subsample columns: plain bagging scored 0.883 on upsell in an extra real run, the forest 0.885.</p>
<h4>When trees lose</h4>
<p>On no-show the rule is a weighted sum (each extra day booked ahead adds 0.035 to the log-odds). Trees approximate that slope with steps and spend their capacity on noise. Real run: logistic 0.710, forest 0.678, boosting 0.666, one tree 0.641; PR AUC 0.403 vs 0.357, 0.328, 0.280. Regression on attendance (600 matches) shows the same: test MAE linear 1,645, boosting 1,699, forest 1,807. AI Module 12, lesson 11 checks this on 10 folds; logistic regression wins all 10. Small, smooth or nearly linear data: start linear.</p>
<h4>Feature importance: two methods that disagree</h4>
<div class="tbl"><table><thead><tr><th>rank</th><th>forest impurity importance</th><th>boosting permutation importance (AUC drop)</th></tr></thead><tbody>
<tr><td>1</td><td>distance_km 0.293</td><td>season_ticket 0.0369</td></tr>
<tr><td>2</td><td>days_ahead 0.236</td><td>rain 0.0302</td></tr>
<tr><td>3</td><td>past_no_shows 0.094</td><td>app_opened_7d 0.0283</td></tr>
<tr><td>4</td><td>kickoff_hour 0.081</td><td>past_no_shows 0.0273</td></tr>
<tr><td>5</td><td>rain 0.071</td><td>distance_km 0.0136</td></tr>
</tbody></table></div>
<p><b>Impurity importance</b> adds up how much each column's splits reduced Gini on training data. It favours columns with many distinct values (distance and days ahead offer hundreds of cut points to overfit on) and says nothing about test data. <b>Permutation importance</b> shuffles one column in the test set and measures how much the score drops. It matches the hidden rule far better: season ticket (−1.1 in the formula), rain, app use and past no-shows lead; kickoff hour, fourth by impurity, scores −0.0032 (shuffling it does not hurt at all). Correlated columns share credit under permutation, so read it per group.</p>
<h4>Other ensembles</h4>
<ul>
<li><b>AdaBoost</b> re-weights misclassified rows instead of fitting residuals. Extra real run, 300 one-split trees on upsell: 0.849, below the forest's 0.885.</li>
<li><b>Stacking</b> trains a model on the out-of-fold predictions of other models. Logistic + forest + boosting stacked: 0.885, no better than the forest alone, at several times the training cost (every base model is refitted on 5 folds).</li>
<li><b>XGBoost, LightGBM, CatBoost</b> are separate libraries implementing gradient boosting with histograms of binned values, regularised leaf weights and native missing-value handling. scikit-learn's <code>HistGradientBoostingClassifier</code>, used here, follows the same histogram design.</li>
</ul>`,
      code: [{ t: "Four models on upsell and on no-show (from run.py, real run)", lang: "Python", src: String.raw`import numpy as np, data
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, HistGradientBoostingClassifier
from sklearn.metrics import roc_auc_score
from sklearn.inspection import permutation_importance

def models():
    return {"logistic": make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000)),
            "tree d5": DecisionTreeClassifier(max_depth=5, random_state=0),
            "forest 300": RandomForestClassifier(300, min_samples_leaf=5, n_jobs=4, random_state=0),
            "boosting": HistGradientBoostingClassifier(random_state=0)}

Ud, uy = data.upsell(); UX = np.column_stack(list(Ud.values())).astype(float)
utr, ute, uytr, uyte = train_test_split(UX, uy, test_size=0.25, random_state=0, stratify=uy)
for name, m in models().items():
    print("upsell ", name, round(roc_auc_score(uyte, m.fit(utr, uytr).predict_proba(ute)[:, 1]), 3))
for name, m in models().items():          # Xtr, Xte, ytr, yte: the no-show split from lesson 1
    print("no-show", name, round(roc_auc_score(yte, m.fit(Xtr, ytr).predict_proba(Xte)[:, 1]), 3))

gb = models()["boosting"].fit(Xtr, ytr)
pi = permutation_importance(gb, Xte, yte, scoring="roc_auc", n_repeats=5, random_state=0)
print([(f, round(float(v), 4)) for f, v in sorted(zip(feat, pi.importances_mean), key=lambda t: -t[1])[:4]])

# Real output:
# upsell  logistic 0.788
# upsell  tree d5 0.883
# upsell  forest 300 0.885
# upsell  boosting 0.884
# no-show logistic 0.71
# no-show tree d5 0.641
# no-show forest 300 0.678
# no-show boosting 0.666
# [('season_ticket', 0.0369), ('rain', 0.0302), ('app_opened_7d', 0.0283), ('past_no_shows', 0.0273)]` },
      { t: "Gradient boosting written by hand on attendance (extra real run: ml/extra/b/l07_extra.py)", lang: "Python", src: String.raw`from sklearn.tree import DecisionTreeRegressor
from sklearn.metrics import mean_absolute_error
# Atr, Ate, atr, ate: the attendance split from lesson 3 (450 train / 150 test matches)
F_tr = np.full(len(atr), atr.mean()); F_te = np.full(len(ate), atr.mean()); lr = 0.1
for k in range(1, 301):
    resid = atr - F_tr                                    # what is still wrong
    t = DecisionTreeRegressor(max_depth=3, random_state=0).fit(Atr, resid)
    F_tr += lr * t.predict(Atr); F_te += lr * t.predict(Ate)   # take a small step towards it
    if k in (1, 2, 3, 10, 50, 100, 300):
        print(f"round {k}: train MAE {mean_absolute_error(atr, F_tr):,.0f}  test MAE {mean_absolute_error(ate, F_te):,.0f}")

# Real output (round 0, the mean 23,769: train MAE 4,011, test MAE 3,663):
# round 1: train MAE 3,779  test MAE 3,465
# round 2: train MAE 3,576  test MAE 3,289
# round 3: train MAE 3,413  test MAE 3,159
# round 10: train MAE 2,528  test MAE 2,527
# round 50: train MAE 1,221  test MAE 1,748
# round 100: train MAE 1,035  test MAE 1,683
# round 300: train MAE 726  test MAE 1,699` }],
      prod: `<p><b>The default playbook for tabular data</b> (rows and columns: bookings, transactions, fans):</p>
<ol>
<li>Fit logistic or linear regression first. It is the baseline and, as no-show shows, sometimes the winner.</li>
<li>Fit gradient boosting with early stopping (<code>HistGradientBoostingClassifier</code>, or XGBoost / LightGBM). On no-show, early stopping chose 28 rounds out of 1,000 and scored 0.674 (extra real run) against 0.628 for all 1,000.</li>
<li>Keep the boosting model only if it beats the baseline on cross-validation (lesson 11) by more than the noise between folds.</li>
<li>Use a random forest when you want a strong model with almost no tuning and a free out-of-bag score.</li>
</ol>
<p><b>Costs to weigh.</b> The 300-tree forest predicts 1,000 rows in 28.3 ms against 0.19 ms for logistic regression; a forest of deep trees can also take tens of megabytes. For a ticketing API answering in a few milliseconds that matters; for a nightly batch it does not. Boosting was 1.38 ms per 1,000 rows here: usually the better production trade.</p>
<p><b>Pitfalls.</b> Reporting impurity importance as "what drives no-shows" (it ranked kickoff hour fourth; permutation showed it useless). Tuning hard on a dataset where a linear model already wins. Forgetting that tree ensembles cannot extrapolate beyond the target values they saw.</p>
<div class="say"><b>Say it in an interview:</b> "Bagging averages deep, decorrelated trees to cut variance; boosting adds shallow trees in sequence, each fitted to the current residuals, to cut bias, so it needs early stopping. On a kit-upsell dataset with threshold rules, forest and boosting hit about 0.885 AUC against 0.788 for logistic regression. On no-show, where the rule is nearly linear, logistic won, 0.710 against 0.666 for boosting. So I always run the linear baseline, and I trust permutation importance over impurity importance."</div>
<p><b>Next:</b> every model so far got tidy numeric columns. AI Module 12, lesson 8 covers the work before the model: scaling, encoding categories, missing values, a target-encoding leak, and wrapping it all in one pipeline.</p>`,
      quiz: [
        { q: "On upsell, a random forest scores 0.885 AUC and logistic regression 0.788. On no-show, logistic scores 0.710 and the forest 0.678. What best explains the flip?", o: ["The forest was badly tuned on no-show", "Upsell's hidden rule is thresholds and AND-combinations, which trees draw naturally; no-show's rule is a smooth weighted sum, which a linear model matches and trees only approximate with steps", "Random forests need more than 6,000 rows", "Logistic regression is always better on imbalanced data"], a: 1, why: "Model choice should match the shape of the signal. Thresholds and interactions favour trees; a smooth, nearly linear signal favours linear models. Tuned boosting still lost on no-show (lesson 11), so it is not a tuning problem." },
        { q: "Why does adding more trees to a random forest not cause overfitting, while adding more boosting rounds does?", o: ["Forest trees are shallower", "Forest trees are independent and averaged, so more of them only reduces variance; each boosting round fits the remaining training errors, so it eventually fits noise (train AUC 1.000, test 0.628 at 1,000 rounds)", "Boosting does not use bootstrap samples", "Random forests use a smaller learning rate"], a: 1, why: "Averaging identically distributed trees converges to a fixed model as B grows. Boosting is a sequential optimisation of training loss, so it keeps improving on training data long after it stops improving on new data; early stopping or a small learning rate controls it." },
        { q: "Impurity importance ranks kickoff_hour fourth on no-show; permutation importance gives it −0.0032. Which should you report, and why?", o: ["Impurity, because it uses all training rows", "Permutation, because it measures the drop in a held-out score when the column is shuffled; impurity importance is computed on training splits and inflates columns with many cut points", "Neither; importance cannot be measured for ensembles", "Average the two"], a: 1, why: "Impurity importance rewards any column the trees split on, even to fit noise, and favours high-cardinality numbers. Permutation importance on test data asks whether the model actually uses the column to predict new rows. Kickoff hour barely matters in the hidden rule (only a 9 pm kickoff adds a little)." }
      ]
    },
{
      t: "Feature engineering and tabular pipelines",
      zero: `<p>In AI Module 12, lesson 7 every model received tidy numeric columns. Real data does not arrive that way. Here is one raw no-show booking (synthetic data generated for the course, with a known hidden rule; for this lesson we also blanked 30% of the distance values, as a real form with an optional field would):</p>
<div class="worked">days_ahead 22 · price_tier 1 · season_ticket 0 · distance_km 15.4 · rain 1 · past_no_shows 1 · app_opened_7d 1 · kickoff_hour 19 · payment <code>"upi"</code></div>
<p>A model cannot read the word <code>"upi"</code> or a blank. And the columns live on very different scales: distance runs from 0.9 to 126.9 km, rain is only 0 or 1. This is the same booking after a scikit-learn <b>pipeline</b> prepared it, real run:</p>
<div class="worked">[1.17, −0.90, −0.52, 0.37, 1.72, 0.95, 0.93, 0.49, −0.63, 0.0, 0.0, 1.0] → p(no-show) = 0.47 (this fan did not show up)</div>
<p>Eight scaled numbers, one "was distance missing?" flag, and three columns for payment. Turning raw fields into columns a model can use is <b>feature engineering</b>. It changes results more than model choice often does. In real runs on this data, scaling lifted a k-nearest-neighbours model from test AUC 0.563 to 0.654, and one careless encoding of a useless seat-block column scored 0.963 on training rows and 0.585 on new ones. This lesson covers each step, what it did on real data, and how to wrap them in one object so training and serving can never drift apart.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 420" role="img" aria-label="One raw booking flows through impute, scale and one-hot steps into 12 columns and a logistic model; scaling and target-encoding results"><rect class="zone" x="190" y="36" width="520" height="196" rx="10" data-s="5"/><text class="t-s" x="200" y="30" data-s="5">fitted on the 4,500 training rows only, then applied unchanged to test and live rows</text><g data-s="1"><rect class="n" x="16" y="44" width="160" height="176" rx="8"/><text class="t-b" x="96" y="64" text-anchor="middle">raw booking</text><text class="t-m" x="26" y="84">days_ahead</text><text class="t-m" x="166" y="84" text-anchor="end">22</text><text class="t-m" x="26" y="99">price_tier</text><text class="t-m" x="166" y="99" text-anchor="end">1</text><text class="t-m" x="26" y="114">season_ticket</text><text class="t-m" x="166" y="114" text-anchor="end">0</text><text class="t-m" x="26" y="129">distance_km</text><text class="t-m" x="166" y="129" text-anchor="end">15.4</text><text class="t-m" x="26" y="144">rain</text><text class="t-m" x="166" y="144" text-anchor="end">1</text><text class="t-m" x="26" y="159">past_no_shows</text><text class="t-m" x="166" y="159" text-anchor="end">1</text><text class="t-m" x="26" y="174">app_opened_7d</text><text class="t-m" x="166" y="174" text-anchor="end">1</text><text class="t-m" x="26" y="189">kickoff_hour</text><text class="t-m" x="166" y="189" text-anchor="end">19</text><text class="t-m" x="26" y="204">payment</text><text class="t-m" x="166" y="204" text-anchor="end">"upi"</text></g><g data-s="2"><path class="ar" d="M176 96 L202 96"/><rect class="n-ai" x="206" y="56" width="140" height="80" rx="8"/><text class="t-b" x="276" y="76" text-anchor="middle">impute</text><text class="t-s" x="276" y="94" text-anchor="middle">30% of distance missing</text><text class="t-n" x="276" y="112" text-anchor="middle">median 10.1 km</text><text class="t-n" x="276" y="128" text-anchor="middle">+ missing flag</text></g><g data-s="3"><path class="ar" d="M346 96 L362 96"/><rect class="n-ai" x="366" y="56" width="150" height="80" rx="8"/><text class="t-b" x="441" y="76" text-anchor="middle">scale</text><text class="t-s" x="441" y="94" text-anchor="middle">z = (x - mean) / std</text><text class="t-n" x="441" y="112" text-anchor="middle">(22 - 12.12)/8.45</text><text class="t-n" x="441" y="128" text-anchor="middle">= 1.17</text></g><g data-s="4"><path class="ar" d="M176 196 L202 196"/><rect class="n-fde" x="206" y="160" width="310" height="62" rx="8"/><text class="t-b" x="361" y="180" text-anchor="middle">one-hot payment</text><text class="t-n" x="361" y="198" text-anchor="middle">"upi" → cash 0, card 0, upi 1</text><text class="t-s" x="361" y="214" text-anchor="middle">unseen "wallet" → 0, 0, 0 (no crash)</text></g><g data-s="5"><path class="ar" d="M516 96 L540 124"/><path class="ar" d="M516 190 L540 162"/><rect class="n" x="544" y="112" width="70" height="62" rx="8"/><text class="t-b" x="579" y="138" text-anchor="middle">12</text><text class="t-s" x="579" y="156" text-anchor="middle">columns</text><path class="ar" d="M614 143 L630 143"/><rect class="n-ok" x="634" y="112" width="70" height="62" rx="8"/><use href="#i-chip" x="655" y="116" width="28" height="28" class="ico-ok"/><text class="t-s" x="669" y="162" text-anchor="middle">logistic</text><text class="t-n" x="669" y="194" text-anchor="middle">p = 0.47</text><text class="t-s" x="669" y="210" text-anchor="middle">test AUC 0.707</text></g><path class="grid" d="M16 252 L704 252"/><g data-s="6"><text class="t-b" x="16" y="282">Scaling: k-NN test AUC</text><text class="t" x="16" y="307">raw columns</text><rect class="bar-warn" x="166" y="296" width="19" height="13" rx="2"/><text class="t-n" x="191" y="307">0.563</text><text class="t" x="16" y="331">scaled</text><rect class="bar-ok" x="166" y="320" width="46" height="13" rx="2"/><text class="t-n" x="218" y="331">0.654</text><text class="t-s" x="16" y="360">distance spans 0.9 to 126.9 km, rain only 0 or 1</text><text class="t-s" x="16" y="376">logistic unscaled: hit the 100-step limit, AUC 0.710 anyway</text><text class="t-s" x="16" y="392">bars start at 0.5</text></g><g data-s="7"><text class="t-b" x="370" y="282">Target-encoding a seat block (400 ids, no signal)</text><text class="t" x="370" y="307">naive: train</text><rect class="bar-warn" x="520" y="296" width="139" height="13" rx="2"/><text class="t-n" x="665" y="307">0.963</text><text class="t" x="370" y="331">naive: test</text><rect class="bar-warn" x="520" y="320" width="25" height="13" rx="2"/><text class="t-n" x="552" y="331">0.585</text><text class="t" x="370" y="355">out-of-fold: test</text><rect class="bar-ok" x="520" y="344" width="50" height="13" rx="2"/><text class="t-n" x="576" y="355">0.667</text><text class="t" x="370" y="379">no block column</text><rect class="bar-m" x="520" y="368" width="50" height="13" rx="2"/><text class="t-n" x="576" y="379">0.666</text><text class="t-s" x="370" y="404">naive = each row sees its own label in its block average</text></g></svg>`,
        steps: [
          "The raw booking: eight numbers on very different scales and one text field, payment = \"upi\". Distance is blank for 30% of bookings in this lesson's copy of the data.",
          "Impute: fill each blank distance with the training median, 10.1 km, and add a 0/1 column saying it was missing, so the model can learn whether missingness itself means something.",
          "Scale: subtract each column's training mean and divide by its standard deviation. Days ahead: (22 - 12.12) / 8.45 = 1.17. Now 1 means one standard deviation for every column.",
          "One-hot encode payment: one 0/1 column per category, so \"upi\" becomes cash 0, card 0, upi 1. A category never seen in training, such as \"wallet\", becomes all zeros instead of crashing the service.",
          "The branches join into 12 columns (8 scaled + 1 missing flag + 3 payment) and feed logistic regression: p = 0.47 for this booking, test AUC 0.707. Every learned number (median, means, standard deviations, categories) comes from the training rows only.",
          "Why scaling matters: k-nearest neighbours measures distance between bookings, so on raw columns distance_km drowns out everything else. Test AUC 0.563 raw, 0.654 scaled. Unscaled logistic regression hit its 100-step limit but still reached 0.710.",
          "A leak to avoid: replacing a seat-block id (400 blocks, no real signal) with the block's average no-show rate, computed on the same rows, lets each row see its own label. Train AUC 0.963, test 0.585. Out-of-fold encoding gives 0.667, the same as leaving the column out (0.666)."
        ],
        cap: "Real run: one synthetic booking through impute, scale and one-hot steps into a 12-column model, plus the measured effect of scaling and of a target-encoding leak." },
      how: `<h4>1. Scaling numeric columns</h4>
<div class="formula">standardise: z = (x − mean) / std     min-max: z = (x − min) / (max − min)     robust: z = (x − median) / IQR</div>
<p>Models that measure distances (k-nearest neighbours, k-means, support vector machines), models trained by gradient descent (logistic regression, neural networks) and penalised models (lesson 5) need scaling. Trees do not (lesson 6). Real runs: k-NN with 25 neighbours scored 0.563 raw, 0.654 standardised, 0.664 min-max, 0.651 robust. The choice of scaler matters far less than scaling at all. Robust scaling (IQR is the spread of the middle half of the values) is the pick when a column has extreme outliers.</p>
<h4>2. Encoding categories</h4>
<p><b>One-hot</b> makes one 0/1 column per value. <b>Ordinal</b> maps values to integers (upi = 0, card = 1, cash = 2), which tells a linear model that card sits halfway between upi and cash. Real runs on payment:</p>
<div class="tbl"><table><thead><tr><th>encoding</th><th>test AUC</th><th>note</th></tr></thead><tbody>
<tr><td>one-hot</td><td>0.710</td><td>a separate weight per method</td></tr>
<tr><td>ordinal upi 0, card 1, cash 2</td><td>0.711</td><td>weight on the code +0.132</td></tr>
<tr><td>ordinal upi 0, cash 1, card 2</td><td>0.715</td><td>weight +0.044: the cash effect is mostly lost</td></tr>
</tbody></table></div>
<p>The hidden rule only raises risk for cash, paid by 10% of fans, so payment carries little signal and these AUC gaps are within noise. The weights show the real problem: the arbitrary order decides what the model can learn. Default to one-hot for categories without a natural order; use ordinal for real orders (price tier 1 &lt; 2 &lt; 3) and for tree models, which can split any code.</p>
<h4>3. Missing values</h4>
<p>30% of distances blanked at random, real runs: mean fill 0.709, median fill 0.708, mean fill plus a missing flag 0.709 (logistic, full data 0.710). Boosting with blanks left in, using its native missing-value handling, scored 0.666, exactly its full-data score. The flag added nothing here because we removed values at random. In real data, missingness often <em>is</em> the signal (no distance because the fan skipped the address field), and then the flag matters.</p>
<h4>4. New features from old ones</h4>
<p>The hidden rule contains rain × distance (rain hurts far-away fans more). Adding that product as a column moved logistic regression from 0.710 to 0.714 (extra real run): a <b>feature cross</b> gives a linear model an interaction it cannot draw itself. Replacing distance with log(1 + distance) left it at 0.710.</p>
<h4>5. Target encoding, done safely</h4>
<p>For a column with hundreds of values (seat block, postcode, merchant), one-hot makes hundreds of sparse columns. <b>Target encoding</b> replaces each value with the average label for that value. Computed on the same rows the model trains on, each row's own label leaks into its feature. The fix is <b>out-of-fold</b> encoding: split the training rows into 5 folds and encode each fold using averages from the other 4. Real run: naive test AUC 0.585, out-of-fold 0.667.</p>`,
      deep: `<h4>Why the naive target encoding scored 0.963 on training rows</h4>
<p>There are 400 blocks and 4,500 training rows, about 11 bookings per block. Each block's average includes the row's own label. By chance some blocks hold 3 no-shows among 11 (average 0.27) and others none (0.0), and those averages are built from the very labels the model must predict. The model learns "high block average means no-show", which is true on training rows <em>because</em> their labels built the average. On new bookings the block averages are just noise, and the model that leaned on them falls to 0.585, worse than ignoring the column (0.666). Out-of-fold encoding breaks the self-reference, so the model learns the column is useless and the score returns to 0.667. scikit-learn's <code>TargetEncoder</code> does the cross-fitting for you and also shrinks rare categories towards the overall mean; on this pure-noise column it scored 0.652 (extra real run): still slightly hurt, because no encoding can make noise useful.</p>
<div class="formula">smoothed encoding = (n × block mean + m × global mean) / (n + m)</div>
<p>n is the block's row count and m a smoothing strength: small blocks are pulled to the global mean.</p>
<h4>Fit on train, apply everywhere</h4>
<p>Every transformer has <code>fit</code> (learn the medians, means, categories) and <code>transform</code> (apply them). Fitting the scaler on all 6,000 rows before splitting lets test statistics leak into training; small for a mean, large for target encoding. A <code>Pipeline</code> makes the right order automatic, including inside cross-validation, where each fold must re-fit its own preprocessing.</p>
<h4>The wider toolbox</h4>
<div class="tbl"><table><thead><tr><th>technique</th><th>one line</th><th>when</th></tr></thead><tbody>
<tr><td>log / power transform</td><td>compress long right tails (spend, amounts)</td><td>linear models on skewed money columns</td></tr>
<tr><td>binning</td><td>turn a number into ranges (age 16–24, 25–34 …)</td><td>a linear model needs a non-linear shape; reporting</td></tr>
<tr><td>polynomial and crosses</td><td>x², x × z</td><td>known interactions (rain × distance: 0.710 → 0.714)</td></tr>
<tr><td>frequency encoding</td><td>replace a category by how often it occurs</td><td>high cardinality, no leak risk</td></tr>
<tr><td>hashing trick</td><td>hash values into a fixed number of columns</td><td>millions of values, streaming data</td></tr>
<tr><td>date parts</td><td>day of week, month, hour; sin/cos for cycles</td><td>kickoff at 21:00 is close to 23:00, far from 15:00</td></tr>
<tr><td>text</td><td>TF-IDF or embeddings</td><td>emails, notes (AI Module 12, lessons 15 and 16)</td></tr>
<tr><td>aggregates</td><td>per-fan counts and averages over past data</td><td>past_no_shows is one; compute only from the past</td></tr>
</tbody></table></div>
<p><b>Interview probes:</b> why one-hot with a linear model has a redundant column (the three payment columns always sum to 1; regularisation or <code>drop="first"</code> handles it), how a pipeline handles an unseen category in production (<code>handle_unknown="ignore"</code>), and why aggregates must be computed "as of" the booking time.</p>`,
      code: [{ t: "Scaling, encoding, imputation and the target-encoding leak (from run.py, real run)", lang: "Python", src: String.raw`import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.neighbors import KNeighborsClassifier
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.model_selection import KFold
from sklearn.metrics import roc_auc_score
# Xtr, Xte, ytr, yte: the no-show split from lesson 1
auc = lambda m, A, B: round(roc_auc_score(yte, m.fit(A, ytr).predict_proba(B)[:, 1]), 3)
print("k-NN raw", auc(KNeighborsClassifier(25), Xtr, Xte),
      "scaled", auc(make_pipeline(StandardScaler(), KNeighborsClassifier(25)), Xtr, Xte))

# target encoding of a seat-block id with no real signal (Xb_*, yb_*, bl_*: same split plus a random block 0..399)
def te(bl_fit, y_fit, bl_apply):
    s = {}
    for k, v in zip(bl_fit, y_fit): s.setdefault(k, []).append(v)
    g = y_fit.mean(); return np.array([np.mean(s[k]) if k in s else g for k in bl_apply])
naive_tr = te(bl_tr, yb_tr, bl_tr)                     # each row's own label is inside its average
oof = np.zeros(len(bl_tr))
for f_tr, f_va in KFold(5, shuffle=True, random_state=0).split(bl_tr):
    oof[f_va] = te(bl_tr[f_tr], yb_tr[f_tr], bl_tr[f_va])   # encode each fold from the other four
enc_te = te(bl_tr, yb_tr, bl_te)
for name, enc in (("naive", naive_tr), ("out-of-fold", oof)):
    m = HistGradientBoostingClassifier(random_state=0).fit(np.column_stack([Xb_tr, enc]), yb_tr)
    print(name, "train", round(roc_auc_score(yb_tr, m.predict_proba(np.column_stack([Xb_tr, enc]))[:, 1]), 3),
          "test", round(roc_auc_score(yb_te, m.predict_proba(np.column_stack([Xb_te, enc_te]))[:, 1]), 3))

# Real output:
# k-NN raw 0.563 scaled 0.654
# naive train 0.963 test 0.585
# out-of-fold train 0.956 test 0.667` },
      { t: "One Pipeline + ColumnTransformer on the raw columns (extra real run: ml/extra/b/l08_extra.py)", lang: "Python", src: String.raw`import numpy as np, data
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.compose import make_column_transformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score

Xd, y, _ = data.no_show()
num = ["days_ahead", "price_tier", "season_ticket", "distance_km", "rain", "past_no_shows", "app_opened_7d", "kickoff_hour"]
raw = np.empty((len(y), 9), dtype=object)               # 8 numbers + the payment text
for j, c in enumerate(num): raw[:, j] = Xd[c].astype(float)
raw[:, 8] = Xd["payment"]
raw[:, 3][np.random.default_rng(8).random(len(raw)) < 0.3] = np.nan     # 30% of distances missing
r_tr, r_te, y_tr, y_te = train_test_split(raw, y, test_size=0.25, random_state=0, stratify=y)

pre = make_column_transformer(
    (make_pipeline(SimpleImputer(strategy="median", add_indicator=True), StandardScaler()), list(range(8))),
    (OneHotEncoder(handle_unknown="ignore"), [8]))
pipe = make_pipeline(pre, LogisticRegression(max_iter=2000)).fit(r_tr, y_tr)   # every statistic from r_tr only

print("test AUC", round(roc_auc_score(y_te, pipe.predict_proba(r_te)[:, 1]), 3), "columns", pipe[0].transform(r_te[:1]).shape[1])
print("one booking", r_tr[1].tolist(), "->", pipe[0].transform(r_tr[1:2]).round(2).tolist(), pipe.predict_proba(r_tr[1:2])[0, 1].round(3))
print("unseen 'wallet':", pipe.predict_proba(np.array([[10, 1, 0, 8.5, 1, 0, 1, 19, "wallet"]], dtype=object))[0, 1].round(3))

# Real output:
# test AUC 0.707 columns 12
# one booking [22.0, 1.0, 0.0, 15.4, 1.0, 1.0, 1.0, 19.0, 'upi'] -> [[1.17, -0.9, -0.52, 0.37, 1.72, 0.95, 0.93, 0.49, -0.63, 0.0, 0.0, 1.0]] 0.47
# unseen 'wallet': 0.273` }],
      prod: `<p><b>Ship the pipeline, not the model.</b> Save the whole <code>Pipeline</code> object (imputer, scaler, encoder and model together) and load that one object in the serving code. The classic bug is training-serving skew: the notebook scaled distance with one mean, the Go service sends metres or uses last month's mean, and the model quietly gets wrong inputs. With one object, the same code transforms training and live rows.</p>
<ul>
<li><b>Unseen categories</b> will arrive (a new payment wallet, a new stadium block). Use <code>handle_unknown="ignore"</code> and count how often it fires.</li>
<li><b>Feature stores</b> exist for aggregates like past_no_shows: they compute a feature once, store its value as of each moment, and serve the same value to training and live traffic. Use one when several models share features or freshness matters.</li>
<li><b>Leakage hides in features.</b> A target encoding fitted on all rows, a "refund requested" column known only after the match (AI Module 12, lesson 2), an average that includes future bookings. If one feature looks too good, check when its value becomes known.</li>
<li><b>Trees need less.</b> Gradient boosting handled 30% blanks natively with no loss (0.666 either way) and needs no scaling, which is one reason it is the default for messy tables.</li>
</ul>
<p><b>Monitor</b> each input: missing rate, share of unknown categories, and the mean and spread of numbers against training values. A jump in distance's missing rate from 30% to 60% will change predictions before any accuracy metric notices.</p>
<div class="say"><b>Say it in an interview:</b> "I put imputation, scaling and encoding in a ColumnTransformer inside a Pipeline, fitted on training rows only, and ship that single object, so training and serving cannot drift apart. Scaling matters for distance-based and gradient-trained models: k-NN went from 0.563 to 0.654 AUC on our bookings. For high-cardinality columns I use out-of-fold target encoding: a naive version on a useless seat-block id scored 0.963 on training rows and 0.585 on test, out-of-fold brought it back to 0.667."</div>
<p><b>Next:</b> every dataset so far had about one positive in five. AI Module 12, lesson 9 tackles refund fraud at under 1%, where accuracy lies and the threshold is a business decision.</p>`,
      quiz: [
        { q: "A k-NN model on raw no-show columns scores test AUC 0.563; after standardising it scores 0.654. Why?", o: ["Standardising removes outliers", "k-NN compares bookings by distance, and on raw columns distance_km (spread in tens of km) dominates columns like rain (0 or 1); scaling gives each column a comparable say", "Scaling adds information to the data", "k-NN needs normally distributed inputs"], a: 1, why: "Euclidean distance adds squared differences, so a column with a spread of about 10 outweighs one with a spread of 0.4 by roughly 600 times in squared terms. Scaling changes no information, only how much each column counts. Trees would not care (lesson 6)." },
        { q: "A target encoding of seat block gives train AUC 0.963 and test AUC 0.585. Leaving the column out gives 0.666. What happened?", o: ["Seat block is a strong feature that the test set lacks", "The block averages were computed from the same rows' labels, so each row's label leaked into its own feature; the model learned the leak, which does not exist for new bookings", "Gradient boosting cannot use encoded columns", "The test set is too small"], a: 1, why: "With about 11 bookings per block, a block's average is heavily shaped by each member's label. Out-of-fold encoding removes the self-reference (test 0.667), and scikit-learn's TargetEncoder does the same cross-fitting automatically." },
        { q: "Why fit the scaler and imputer inside a Pipeline rather than on the full dataset before splitting?", o: ["Pipelines run faster", "So that medians, means and categories are learned from training rows only, in every split and every cross-validation fold, and the identical transformation is shipped to production", "Because StandardScaler cannot be used outside a Pipeline", "To avoid one-hot encoding"], a: 1, why: "Preprocessing statistics are part of the model. Learning them from test rows leaks information into the evaluation, and re-implementing them by hand in serving code invites training-serving skew. One fitted Pipeline object prevents both." }
      ]
    },
{
      t: "Imbalanced data and anomaly detection",
      zero: `<p>In the last lesson you built feature pipelines that feed a model cleanly. Now the features are fine but the thing you want to find is rare. A few of Riverside FC's refund requests are fraud: refunds the person is not owed. Here are three real rows from the test set (synthetic data generated for the course, with a known hidden rule):</p>
<div class="tbl"><table><thead><tr><th>account_age_days</th><th>refunds_30d</th><th>amount_inr</th><th>name_mismatch</th><th>night</th><th>fraud?</th></tr></thead><tbody>
<tr><td>12</td><td>0</td><td>1,132</td><td>0</td><td>1</td><td><b>yes</b></td></tr>
<tr><td>89</td><td>1</td><td>658</td><td>1</td><td>1</td><td><b>yes</b></td></tr>
<tr><td>166</td><td>0</td><td>891</td><td>0</td><td>0</td><td>no</td></tr>
</tbody></table></div>
<p>There are 20,000 requests and only 180 are fraud: <b>0.9%</b>. The test set has 6,000 requests and 54 frauds. Now the surprise, <b>real run</b>:</p>
<div class="worked"><b>"Nobody is a fraud"</b> (a rule, not a model): accuracy <b>99.1%</b>, frauds caught <b>0 of 54</b>.<br><b>Logistic regression</b>, flag if probability ≥ 0.5: flags <b>1</b> request, catches <b>0</b>.<br><b>Same model with class weights</b>: flags 1,159, catches <b>43</b>.<br><b>Gradient boosting, the 200 highest scores</b> sent to a reviewer: catches <b>23</b>, which is 42.6% of all fraud.<br><b>Isolation Forest</b>, which never saw a single label: its top 200 catch <b>15</b>.</div>
<p>Data like this, where one class is far rarer than the other, is called <b>imbalanced</b>. The rare class is usually the one you care about: fraud, a machine about to fail, a match-fixing bet. Here the hidden rule makes fraud likelier for new accounts (under 14 days), many recent refunds, a name mismatch and night requests.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 500" role="img" aria-label="Six ways to handle 6,000 test refund claims with 54 frauds: frauds caught out of 54 for always-legit, plain logistic, balanced logistic, boosting at 0.5, boosting top 200, Isolation Forest top 200, then PR AUC for each model">
<g data-s="1"><text class="t-b" x="20" y="52">Test set</text><text class="t-n" x="20" y="70">6,000 claims</text><rect class="bar-m" x="200" y="38" width="480" height="22"/><rect class="bar-warn" x="675" y="38" width="5" height="22"/><text class="t-n" x="680" y="80" text-anchor="end">54 fraud = 0.9%</text><text class="t-s" x="200" y="80">each row below: frauds caught, out of 54</text></g>
<g data-s="2"><text class="t-b" x="20" y="116">Always "legit"</text><text class="t-s" x="20" y="132">a rule, no model</text><rect class="bar-m" x="200" y="104" width="300" height="18"/><text class="t-n" x="512" y="118">caught 0 · accuracy 99.1%</text></g>
<g data-s="3"><text class="t-b" x="20" y="166">Logistic, t = 0.5</text><text class="t-s" x="20" y="182">plain training</text><rect class="bar-m" x="200" y="154" width="300" height="18"/><text class="t-n" x="512" y="168">caught 0 · flagged 1</text></g>
<g data-s="4"><text class="t-b" x="20" y="216">Logistic, balanced</text><text class="t-s" x="20" y="232">class weights, t = 0.5</text><rect class="bar-m" x="200" y="204" width="300" height="18"/><rect class="bar-ok" x="200" y="204" width="239" height="18"/><text class="t-n" x="512" y="218">caught 43 · flagged 1,159</text><text class="t-s" x="512" y="234">precision 3.7%</text></g>
<g data-s="5"><text class="t-b" x="20" y="266">Boosting, t = 0.5</text><text class="t-s" x="20" y="282">plain training</text><rect class="bar-m" x="200" y="254" width="300" height="18"/><rect class="bar-ok" x="200" y="254" width="33" height="18"/><text class="t-n" x="512" y="268">caught 6 · flagged 11</text><text class="t-s" x="512" y="284">precision 54.5%</text></g>
<g data-s="6"><text class="t-b" x="20" y="316">Boosting, top 200</text><text class="t-s" x="20" y="332">a review queue</text><rect class="bar-m" x="200" y="304" width="300" height="18"/><rect class="bar-ok" x="200" y="304" width="128" height="18"/><text class="t-n" x="512" y="318">caught 23 · flagged 200</text><text class="t-s" x="512" y="334">42.6% of all fraud</text></g>
<g data-s="7"><text class="t-b" x="20" y="366">Isolation Forest</text><text class="t-s" x="20" y="382">top 200, no labels</text><rect class="bar-m" x="200" y="354" width="300" height="18"/><rect class="bar-ai" x="200" y="354" width="83" height="18"/><text class="t-n" x="512" y="368">caught 15 · flagged 200</text><text class="t-s" x="512" y="384">ROC AUC 0.844</text></g>
<g data-s="8"><path class="ln" d="M20 400 L700 400"/><text class="t-b" x="20" y="428">PR AUC</text><text class="t-s" x="20" y="444">area under the</text><text class="t-s" x="20" y="458">precision-recall curve</text>
<text class="t-s" x="194" y="425" text-anchor="end">random</text><rect class="bar-m" x="200" y="414" width="13" height="14"/><text class="t-n" x="220" y="426">0.009</text>
<text class="t-s" x="194" y="445" text-anchor="end">logistic</text><rect class="bar-ai" x="200" y="434" width="151" height="14"/><text class="t-n" x="358" y="446">0.101</text>
<text class="t-s" x="194" y="465" text-anchor="end">balanced</text><rect class="bar-ai" x="200" y="454" width="145" height="14"/><text class="t-n" x="352" y="466">0.097</text>
<text class="t-s" x="194" y="485" text-anchor="end">boosting</text><rect class="bar-ok" x="200" y="474" width="300" height="14"/><text class="t-n" x="508" y="486">0.201</text></g>
</svg>`,
        steps: [
          "The test set: 6,000 refund claims. The red sliver at the end is the 54 frauds, 0.9% of the bar. Every row below shows how many of those 54 a method catches.",
          "The rule \"nobody is a fraud\" is right on 5,946 of 6,000 claims, so its accuracy is 99.1%. It catches 0 frauds. High accuracy, zero value: the accuracy paradox.",
          "Plain logistic regression with the usual 0.5 cut-off flags exactly 1 claim, and it is not a fraud. Its probabilities almost never reach 0.5 when only 0.9% of claims are fraud.",
          "Class weights make each fraud count about 110 times as much as a legit claim during training. Now 1,159 claims pass 0.5 and 43 of the 54 frauds are among them, but only 3.7% of the flags are real.",
          "Gradient boosting at 0.5 is the opposite trade: 11 flags, 6 real (54.5% precision), but it misses 48 of 54 frauds.",
          "Forget the 0.5 cut-off. Rank all 6,000 claims by the boosting score and send the top 200 to a reviewer: 23 frauds, 42.6% of all fraud, found by checking 3.3% of claims.",
          "Isolation Forest never saw a label. It only learns what normal claims look like and scores how unusual each one is. Its top 200 still hold 15 frauds.",
          "PR AUC sums up the whole precision-recall trade-off in one number. Random guessing scores 0.009 (the fraud rate). Logistic gets 0.101, balanced logistic 0.097, boosting 0.201: about 22 times random."
        ],
        cap: "Real run on 6,000 synthetic refund claims with 54 frauds: accuracy says the do-nothing rule is best; frauds caught, review queues and PR AUC tell the truth." },
      how: `<p>Five ideas, each with the real numbers from the figure.</p>
<h4>1. The accuracy paradox</h4>
<p><b>Accuracy</b> is the share of predictions that are right. With 54 frauds in 6,000, predicting "legit" for everyone is right 5,946 times:</p>
<div class="formula">accuracy = 5,946 / 6,000 = 0.991</div>
<p>So on imbalanced data, accuracy measures the size of the majority class, not the model. Always print the base rate (the share of positives, here 0.009) next to any metric.</p>
<h4>2. Why the plain model flags nothing</h4>
<p>Logistic regression outputs a probability. A well-behaved model rarely says "more than 50% fraud" when fraud is 0.9% of the data, even for suspicious claims. That is correct maths, not a bug. The default cut-off of 0.5, the <b>threshold</b>, is the problem.</p>
<h4>3. Class weights</h4>
<p>A <b>class weight</b> multiplies each example's contribution to the loss (lesson 4: the number training tries to make small). scikit-learn's <code>class_weight="balanced"</code> uses:</p>
<div class="formula">weight(class) = n_samples / (n_classes × n_in_class)<br>fraud: 14,000 / (2 × 126) = 55.6 · legit: 14,000 / (2 × 13,874) = 0.505</div>
<p>Each fraud now counts about 110 times as much as a legit claim. Scores move up: 1,159 claims pass 0.5 and 43 frauds are caught. But the ROC AUC is 0.854 against 0.855 before. The <b>ranking</b> barely changed; mostly the scores shifted. Weighting is close to moving the threshold.</p>
<h4>4. Choose the threshold on purpose</h4>
<p>The same boosting model at different thresholds, <b>real run</b>:</p>
<div class="tbl"><table><thead><tr><th>threshold</th><th>flagged</th><th>caught (of 54)</th><th>precision</th><th>recall</th></tr></thead><tbody>
<tr><td>0.5</td><td>11</td><td>6</td><td>0.545</td><td>0.111</td></tr>
<tr><td>0.2</td><td>36</td><td>11</td><td>0.306</td><td>0.204</td></tr>
<tr><td>0.1</td><td>87</td><td>16</td><td>0.184</td><td>0.296</td></tr>
<tr><td>0.05</td><td>173</td><td>20</td><td>0.116</td><td>0.370</td></tr>
<tr><td>0.02</td><td>362</td><td>35</td><td>0.097</td><td>0.648</td></tr>
</tbody></table></div>
<p><b>Precision</b> is the share of flags that are fraud; <b>recall</b> is the share of frauds that are flagged. Lowering the threshold buys recall with precision.</p>
<h4>5. Top-k: size the queue, not the threshold</h4>
<p>Fraud teams have a fixed number of analysts. So rank claims by score and review the top k. <b>Real run</b>, boosting: top 50 catch 11, top 200 catch 23, top 500 catch 36, top 1,000 catch 40. The metric that matches this job is <b>precision at k</b> (frauds in the queue ÷ k): 23 / 200 = 0.115.</p>
<h4>6. The right summary metric: PR AUC</h4>
<p>The <b>precision-recall curve</b> plots precision against recall for every threshold; <b>PR AUC</b> (also called average precision) is the area under it. A random model scores the base rate, 0.009. Boosting scores 0.201 and logistic 0.101. ROC AUC hides that gap: 0.866 vs 0.855.</p>`,
      deep: `<h4>Why ROC AUC looks good on rare classes</h4>
<p>ROC plots recall against the <b>false positive rate</b>, FPR = FP / all negatives. With 5,946 negatives, flagging 150 wrong claims moves FPR by only 0.025, so the curve looks great while a reviewer would wade through mostly legit claims. Precision uses FP / all flags, which is what the reviewer feels. Interviewers expect: "on rare classes, report PR AUC and precision at the operating point, with the base rate."</p>
<div class="formula">ROC AUC = P(score of a random fraud &gt; score of a random legit claim)<br>PR AUC (average precision) = Σ (recall_k − recall_k−1) × precision_k</div>
<h4>Resampling: the alternatives, with real runs</h4>
<div class="tbl"><table><thead><tr><th>method</th><th>what it does</th><th>real result</th></tr></thead><tbody>
<tr><td>class weights</td><td>reweight the loss</td><td>boosting: ROC 0.870, PR 0.192 (plain: 0.866, 0.201)</td></tr>
<tr><td>undersampling</td><td>drop most negatives; here 1 fraud : 10 legit, 1,386 rows</td><td>ROC 0.876, PR 0.151; mean predicted probability 0.041 vs true rate 0.009</td></tr>
<tr><td>oversampling / SMOTE</td><td>copy positives, or make synthetic ones between neighbours</td><td>not run (the imbalanced-learn library is not installed)</td></tr>
<tr><td>threshold / top-k</td><td>keep the model, choose the cut</td><td>top 200: 23 caught</td></tr>
</tbody></table></div>
<p>None of the fixes made the ranking clearly better. They change the scores, and undersampling <b>breaks calibration</b> (lesson 4): the model now thinks fraud is about 4.5 times as common as it is. If you undersample the negatives, keeping a share β of them, correct the odds back:</p>
<div class="formula">odds_true = odds_model × β   (here β = 1,260 / 13,874 = 0.091)</div>
<p>Rule of thumb: train on the real distribution, pick the threshold from costs, and use weights or resampling only if they improve PR AUC on validation data. Deep networks use the same ideas: weighted cross-entropy, or <b>focal loss</b>, which shrinks the loss on examples the model already gets right.</p>
<h4>Anomaly detection without labels</h4>
<p><b>Isolation Forest</b> builds 300 random trees. Each tree splits on a random feature at a random value until each point is alone. Unusual points (a 3-day-old account, at night, with a name mismatch) get isolated in very few splits. The anomaly score is based on the average path length h(x):</p>
<div class="formula">score(x) = 2^(−E[h(x)] / c(n)),  c(n) = average path length in a random tree of n points</div>
<p>Real run: ROC AUC 0.844 without any labels, top 200 catch 15 (boosting with labels: 23). The <code>contamination=0.02</code> setting only sets the cut-off for <code>predict()</code>; the scores used here do not depend on it. Alternatives: <b>Local Outlier Factor</b> (compares a point's density to its neighbours'), <b>one-class SVM</b> (draws a boundary around normal data), an <b>autoencoder</b> (a network that rebuilds normal inputs well and anomalies badly; lesson 12 builds networks), and simple z-score rules. Use them when labels are missing or new fraud patterns appear that no label describes yet.</p>`,
      code: [
        { t: "Imbalance on the fraud data: baseline, weights, boosting, top-k and Isolation Forest (from run.py, L9; real run)", lang: "Python", src: String.raw`import numpy as np
import data                      # the course's synthetic datasets (W/ml/data.py)
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import HistGradientBoostingClassifier, IsolationForest
from sklearn.metrics import accuracy_score, roc_auc_score, average_precision_score

Fd, fy = data.fraud(); cols = list(Fd)
FX = np.column_stack([Fd[c] for c in cols]).astype(float)
ftr, fte, fytr, fyte = train_test_split(FX, fy, test_size=0.3, random_state=0, stratify=fy)
print("fraud rate", fy.mean(), "test frauds", fyte.sum(), "of", len(fyte))
print("always-legit accuracy", accuracy_score(fyte, np.zeros_like(fyte)))

def at05(p):
    f = p >= 0.5
    return dict(flagged=int(f.sum()), caught=int((f & (fyte == 1)).sum()))

plain = make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000)).fit(ftr, fytr)
bal = make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000, class_weight="balanced")).fit(ftr, fytr)
gb = HistGradientBoostingClassifier(random_state=0).fit(ftr, fytr)
for name, m in [("plain", plain), ("balanced", bal), ("gbm", gb)]:
    p = m.predict_proba(fte)[:, 1]
    print(name, at05(p), "ROC", round(roc_auc_score(fyte, p), 3), "PR", round(average_precision_score(fyte, p), 3))

top200 = np.argsort(-gb.predict_proba(fte)[:, 1])[:200]
print("gbm top-200 caught", fyte[top200].sum())
iso = IsolationForest(n_estimators=300, contamination=0.02, random_state=0).fit(ftr)   # no labels used
s = -iso.score_samples(fte)                                                            # higher = more unusual
print("isolation forest top-200 caught", fyte[np.argsort(-s)[:200]].sum(), "ROC", round(roc_auc_score(fyte, s), 3))

# Real output:
# fraud rate 0.009 test frauds 54 of 6000
# always-legit accuracy 0.991
# plain {'flagged': 1, 'caught': 0} ROC 0.855 PR 0.101
# balanced {'flagged': 1159, 'caught': 43} ROC 0.854 PR 0.097
# gbm {'flagged': 11, 'caught': 6} ROC 0.866 PR 0.201
# gbm top-200 caught 23
# isolation forest top-200 caught 15 ROC 0.844`},
        { t: "Threshold sweep and top-k queue for the boosting model (extra real run: W/ml/extra/c/l9_extra.py)", lang: "Python", src: String.raw`# continues from the block above (gb, fte, fyte)
p = gb.predict_proba(fte)[:, 1]
for t in (0.5, 0.2, 0.1, 0.05, 0.02):
    f = p >= t; c = int((f & (fyte == 1)).sum())
    print(f"t={t}: flagged {f.sum()}, caught {c}, precision {c / max(f.sum(), 1):.3f}, recall {c / fyte.sum():.3f}")
order = np.argsort(-p)
for k in (50, 200, 500, 1000):
    c = int(fyte[order[:k]].sum())
    print(f"top {k}: caught {c}, precision@k {c / k:.3f}, score cut {p[order[k - 1]]:.3f}")

# Real output:
# t=0.5: flagged 11, caught 6, precision 0.545, recall 0.111
# t=0.2: flagged 36, caught 11, precision 0.306, recall 0.204
# t=0.1: flagged 87, caught 16, precision 0.184, recall 0.296
# t=0.05: flagged 173, caught 20, precision 0.116, recall 0.370
# t=0.02: flagged 362, caught 35, precision 0.097, recall 0.648
# top 50: caught 11, precision@k 0.220, score cut 0.153
# top 200: caught 23, precision@k 0.115, score cut 0.044
# top 500: caught 36, precision@k 0.072, score cut 0.013
# top 1000: caught 40, precision@k 0.040, score cut 0.005`}
      ],
      prod: `<p><b>Start from the business decision, not the metric.</b> A fraud model feeds a queue that people work through. Ask how many claims the team can review per day, and what a missed fraud and a wasted review cost. In this data the mean fraudulent refund is ₹1,553 (real run). If a review costs ₹50 (an illustrative figure: put in your own), reviewing a claim pays off when its fraud probability is above 50 / 1,553 = 0.032. That only works if the probabilities are calibrated, so check calibration before you use a probability threshold.</p>
<ul>
<li><b>Labels arrive late.</b> A chargeback or a confirmed fraud can come weeks after the claim. Evaluate on a time split (lesson 2) and only on claims old enough to have a final label.</li>
<li><b>Feedback loops.</b> You mostly learn labels for claims you reviewed. Send a small random sample to review too, or the model only ever learns about its own flags.</li>
<li><b>Tiny positive counts.</b> 54 test frauds means each one moves recall by 1.9 points. Report counts, not only rates, and expect noisy numbers between runs.</li>
<li><b>Monitor</b> the fraud base rate, the queue's precision each week, and the score distribution. Fraudsters adapt; an unsupervised detector like Isolation Forest next to the supervised model catches patterns that have no labels yet.</li>
<li>Hard rules (a blocked card, a known bad device) still go first. Models rank what the rules do not decide.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "With 0.9% fraud, a do-nothing model scores 99.1% accuracy and catches nothing, so I never report accuracy alone. I train on the real distribution, measure PR AUC against the base-rate baseline, and choose the operating point from the review capacity: on our data the top 200 of 6,000 claims held 23 of 54 frauds. Class weights moved the scores but not the ranking, so I treat them as threshold tuning, and I keep an Isolation Forest beside the supervised model for new patterns."</div>
<p><b>Next:</b> Isolation Forest worked without labels. Lesson 10 goes fully unsupervised: finding groups of fans nobody labelled, with k-means and PCA.</p>`,
      quiz: [
        { q: "A teammate reports 99.2% accuracy for a new fraud model on data with 0.9% fraud. What should you ask first?", o: ["Which optimiser was used", "How many frauds it caught and what precision it has at the chosen threshold, compared with the 99.1% of the always-legit rule", "Whether accuracy was computed on the training set", "Nothing: 99.2% is excellent"], a: 1, why: "Always-legit already scores 99.1% here. 99.2% could mean a handful of frauds caught. Recall, precision at the operating point and PR AUC against the 0.009 baseline say whether it is useful. Train-set leakage is worth checking too, but the base-rate comparison comes first." },
        { q: "Balanced class weights raised logistic regression's catches at 0.5 from 0 to 43, but ROC AUC went from 0.855 to 0.854. What does that tell you?", o: ["Weights made the model worse", "The weights mostly shifted the scores upward; the ranking of claims barely changed, so a lower threshold on the plain model would do much the same", "ROC AUC is computed wrongly", "The model overfit the frauds"], a: 1, why: "ROC AUC depends only on ranking. Same ranking, higher scores: more claims pass 0.5. Weighting is close to moving the threshold. It can help a model learn rare patterns, but here it did not." },
        { q: "The fraud team can review 200 claims a day. Which metric best matches their job?", o: ["ROC AUC", "Accuracy", "Precision at k = 200 (and recall at 200): frauds found in the queue they actually work", "Log loss"], a: 2, why: "The team's day is the top-200 list. Precision@200 (23 / 200 = 0.115 here) and the share of fraud caught (42.6%) describe exactly that. ROC AUC averages over thresholds they will never use." }
      ]
    },
{
      t: "Unsupervised learning: clustering and PCA",
      zero: `<p>In the last lesson Isolation Forest found strange refund claims without ever seeing a label. Now go fully without labels. Riverside FC has 3,000 fans in its database, described by four numbers each. Nobody has ever tagged them. Here are the first five real rows (synthetic data generated for the course, with a known hidden rule: four hidden fan types):</p>
<div class="tbl"><table><thead><tr><th>season_spend_inr</th><th>visits</th><th>app_sessions_month</th><th>merch_spend_inr</th></tr></thead><tbody>
<tr><td>3,503</td><td>4</td><td>2</td><td>141</td></tr>
<tr><td>3,473</td><td>4</td><td>1</td><td>0</td></tr>
<tr><td>7,674</td><td>23</td><td>29</td><td>3,707</td></tr>
<tr><td>9,701</td><td>3</td><td>7</td><td>3,345</td></tr>
<tr><td>3,308</td><td>0</td><td>6</td><td>384</td></tr>
</tbody></table></div>
<p>We asked <b>k-means</b> for 4 groups. It returned these group centres (the average fan of each group), <b>real run</b>. The names are ours, added after looking at the numbers:</p>
<div class="tbl"><table><thead><tr><th>group</th><th>fans</th><th>spend</th><th>visits</th><th>app / month</th><th>merch</th></tr></thead><tbody>
<tr><td>"casual"</td><td>1,390</td><td>2,535</td><td>3</td><td>4</td><td>303</td></tr>
<tr><td>"family"</td><td>723</td><td>8,993</td><td>9</td><td>10</td><td>2,516</td></tr>
<tr><td>"ultra"</td><td>600</td><td>6,123</td><td>17</td><td>25</td><td>4,030</td></tr>
<tr><td>"corporate"</td><td>287</td><td>30,667</td><td>6</td><td>3</td><td>790</td></tr>
</tbody></table></div>
<p>The hidden truth had 1,384 casual, 715 family, 606 ultra and 295 corporate fans. K-means found almost exactly those groups from the numbers alone: an agreement score of <b>0.988</b> out of 1. But the same algorithm on unscaled numbers scores only <b>0.660</b>. This lesson shows why.</p>
<p>Finding structure with no labels is <b>unsupervised learning</b>. Putting similar rows into groups is <b>clustering</b>. Squashing many columns into a few that keep most of the information is <b>dimensionality reduction</b>, and PCA is the classic way to do it.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 500" role="img" aria-label="180 real fans plotted on the first two principal components, coloured by their k-means cluster, with inertia and silhouette bars for k from 2 to 7, PCA explained variance, and the agreement score with and without scaling">
<g data-s="1"><path class="ln" d="M30 372 L400 372"/><path class="ln" d="M30 372 L30 40"/><text class="t-s" x="215" y="390" text-anchor="middle">PC1: engagement (visits, app, merch) →</text><text class="t-s" x="38" y="36">↑ PC2: season spend</text><circle class="n" cx="301" cy="291" r="3"/><circle class="n" cx="173" cy="274" r="3"/><circle class="n" cx="169" cy="262" r="3"/><circle class="n" cx="315" cy="295" r="3"/><circle class="n" cx="113" cy="309" r="3"/><circle class="n" cx="93" cy="317" r="3"/><circle class="n" cx="176" cy="290" r="3"/><circle class="n" cx="91" cy="320" r="3"/><circle class="n" cx="114" cy="314" r="3"/><circle class="n" cx="114" cy="197" r="3"/><circle class="n" cx="259" cy="310" r="3"/><circle class="n" cx="301" cy="301" r="3"/><circle class="n" cx="267" cy="294" r="3"/><circle class="n" cx="85" cy="319" r="3"/><circle class="n" cx="264" cy="311" r="3"/><circle class="n" cx="118" cy="145" r="3"/><circle class="n" cx="112" cy="123" r="3"/><circle class="n" cx="186" cy="284" r="3"/><circle class="n" cx="90" cy="320" r="3"/><circle class="n" cx="318" cy="285" r="3"/><circle class="n" cx="188" cy="280" r="3"/><circle class="n" cx="183" cy="285" r="3"/><circle class="n" cx="85" cy="304" r="3"/><circle class="n" cx="169" cy="296" r="3"/><circle class="n" cx="91" cy="323" r="3"/><circle class="n" cx="103" cy="310" r="3"/><circle class="n" cx="83" cy="311" r="3"/><circle class="n" cx="103" cy="172" r="3"/><circle class="n" cx="266" cy="311" r="3"/><circle class="n" cx="106" cy="321" r="3"/><circle class="n" cx="126" cy="116" r="3"/><circle class="n" cx="96" cy="320" r="3"/><circle class="n" cx="78" cy="317" r="3"/><circle class="n" cx="315" cy="300" r="3"/><circle class="n" cx="265" cy="285" r="3"/><circle class="n" cx="92" cy="312" r="3"/><circle class="n" cx="99" cy="312" r="3"/><circle class="n" cx="322" cy="305" r="3"/><circle class="n" cx="111" cy="317" r="3"/><circle class="n" cx="100" cy="323" r="3"/><circle class="n" cx="93" cy="314" r="3"/><circle class="n" cx="286" cy="302" r="3"/><circle class="n" cx="112" cy="312" r="3"/><circle class="n" cx="88" cy="318" r="3"/><circle class="n" cx="154" cy="272" r="3"/><circle class="n" cx="113" cy="311" r="3"/><circle class="n" cx="216" cy="257" r="3"/><circle class="n" cx="92" cy="311" r="3"/><circle class="n" cx="190" cy="285" r="3"/><circle class="n" cx="108" cy="313" r="3"/><circle class="n" cx="123" cy="96" r="3"/><circle class="n" cx="108" cy="314" r="3"/><circle class="n" cx="309" cy="298" r="3"/><circle class="n" cx="201" cy="295" r="3"/><circle class="n" cx="120" cy="148" r="3"/><circle class="n" cx="98" cy="317" r="3"/><circle class="n" cx="93" cy="316" r="3"/><circle class="n" cx="103" cy="311" r="3"/><circle class="n" cx="163" cy="271" r="3"/><circle class="n" cx="104" cy="309" r="3"/><circle class="n" cx="100" cy="312" r="3"/><circle class="n" cx="100" cy="310" r="3"/><circle class="n" cx="185" cy="276" r="3"/><circle class="n" cx="275" cy="298" r="3"/><circle class="n" cx="202" cy="266" r="3"/><circle class="n" cx="269" cy="315" r="3"/><circle class="n" cx="102" cy="313" r="3"/><circle class="n" cx="153" cy="255" r="3"/><circle class="n" cx="96" cy="319" r="3"/><circle class="n" cx="177" cy="237" r="3"/><circle class="n" cx="97" cy="318" r="3"/><circle class="n" cx="125" cy="208" r="3"/><circle class="n" cx="92" cy="315" r="3"/><circle class="n" cx="97" cy="315" r="3"/><circle class="n" cx="110" cy="126" r="3"/><circle class="n" cx="79" cy="309" r="3"/><circle class="n" cx="92" cy="313" r="3"/><circle class="n" cx="100" cy="311" r="3"/><circle class="n" cx="109" cy="313" r="3"/><circle class="n" cx="122" cy="166" r="3"/><circle class="n" cx="110" cy="313" r="3"/><circle class="n" cx="252" cy="291" r="3"/><circle class="n" cx="176" cy="263" r="3"/><circle class="n" cx="101" cy="316" r="3"/><circle class="n" cx="248" cy="299" r="3"/><circle class="n" cx="332" cy="303" r="3"/><circle class="n" cx="98" cy="317" r="3"/><circle class="n" cx="200" cy="276" r="3"/><circle class="n" cx="192" cy="294" r="3"/><circle class="n" cx="96" cy="312" r="3"/><circle class="n" cx="153" cy="295" r="3"/><circle class="n" cx="83" cy="310" r="3"/><circle class="n" cx="159" cy="282" r="3"/><circle class="n" cx="174" cy="256" r="3"/><circle class="n" cx="157" cy="287" r="3"/><circle class="n" cx="159" cy="270" r="3"/><circle class="n" cx="125" cy="156" r="3"/><circle class="n" cx="182" cy="258" r="3"/><circle class="n" cx="269" cy="293" r="3"/><circle class="n" cx="97" cy="304" r="3"/><circle class="n" cx="161" cy="262" r="3"/><circle class="n" cx="96" cy="317" r="3"/><circle class="n" cx="305" cy="308" r="3"/><circle class="n" cx="109" cy="315" r="3"/><circle class="n" cx="372" cy="300" r="3"/><circle class="n" cx="315" cy="300" r="3"/><circle class="n" cx="88" cy="316" r="3"/><circle class="n" cx="127" cy="98" r="3"/><circle class="n" cx="331" cy="289" r="3"/><circle class="n" cx="96" cy="312" r="3"/><circle class="n" cx="97" cy="311" r="3"/><circle class="n" cx="90" cy="311" r="3"/><circle class="n" cx="76" cy="316" r="3"/><circle class="n" cx="86" cy="307" r="3"/><circle class="n" cx="100" cy="315" r="3"/><circle class="n" cx="119" cy="118" r="3"/><circle class="n" cx="94" cy="322" r="3"/><circle class="n" cx="164" cy="294" r="3"/><circle class="n" cx="116" cy="123" r="3"/><circle class="n" cx="94" cy="318" r="3"/><circle class="n" cx="131" cy="266" r="3"/><circle class="n" cx="88" cy="320" r="3"/><circle class="n" cx="313" cy="280" r="3"/><circle class="n" cx="106" cy="317" r="3"/><circle class="n" cx="100" cy="309" r="3"/><circle class="n" cx="79" cy="309" r="3"/><circle class="n" cx="153" cy="287" r="3"/><circle class="n" cx="117" cy="111" r="3"/><circle class="n" cx="301" cy="307" r="3"/><circle class="n" cx="107" cy="307" r="3"/><circle class="n" cx="166" cy="277" r="3"/><circle class="n" cx="94" cy="310" r="3"/><circle class="n" cx="98" cy="320" r="3"/><circle class="n" cx="112" cy="126" r="3"/><circle class="n" cx="95" cy="320" r="3"/><circle class="n" cx="284" cy="300" r="3"/><circle class="n" cx="117" cy="122" r="3"/><circle class="n" cx="112" cy="310" r="3"/><circle class="n" cx="104" cy="321" r="3"/><circle class="n" cx="87" cy="314" r="3"/><circle class="n" cx="262" cy="303" r="3"/><circle class="n" cx="110" cy="313" r="3"/><circle class="n" cx="110" cy="307" r="3"/><circle class="n" cx="111" cy="144" r="3"/><circle class="n" cx="195" cy="288" r="3"/><circle class="n" cx="94" cy="308" r="3"/><circle class="n" cx="105" cy="310" r="3"/><circle class="n" cx="81" cy="317" r="3"/><circle class="n" cx="269" cy="313" r="3"/><circle class="n" cx="198" cy="275" r="3"/><circle class="n" cx="94" cy="302" r="3"/><circle class="n" cx="120" cy="305" r="3"/><circle class="n" cx="195" cy="301" r="3"/><circle class="n" cx="163" cy="282" r="3"/><circle class="n" cx="336" cy="297" r="3"/><circle class="n" cx="155" cy="265" r="3"/><circle class="n" cx="321" cy="292" r="3"/><circle class="n" cx="256" cy="300" r="3"/><circle class="n" cx="299" cy="310" r="3"/><circle class="n" cx="103" cy="309" r="3"/><circle class="n" cx="92" cy="308" r="3"/><circle class="n" cx="203" cy="276" r="3"/><circle class="n" cx="84" cy="318" r="3"/><circle class="n" cx="207" cy="262" r="3"/><circle class="n" cx="166" cy="253" r="3"/><circle class="n" cx="80" cy="307" r="3"/><circle class="n" cx="113" cy="315" r="3"/><circle class="n" cx="104" cy="314" r="3"/><circle class="n" cx="108" cy="319" r="3"/><circle class="n" cx="118" cy="311" r="3"/><circle class="n" cx="178" cy="266" r="3"/><circle class="n" cx="110" cy="313" r="3"/><circle class="n" cx="101" cy="317" r="3"/><circle class="n" cx="200" cy="285" r="3"/><circle class="n" cx="93" cy="308" r="3"/><circle class="n" cx="88" cy="318" r="3"/><circle class="n" cx="91" cy="308" r="3"/><circle class="n" cx="136" cy="188" r="3"/><circle class="n" cx="354" cy="305" r="3"/><circle class="n" cx="113" cy="310" r="3"/></g>
<g data-s="2"><circle class="bar-warn" cx="301" cy="291" r="3.2"/><circle class="bar-ok" cx="173" cy="274" r="3.2"/><circle class="bar-ok" cx="169" cy="262" r="3.2"/><circle class="bar-warn" cx="315" cy="295" r="3.2"/><circle class="bar-ai" cx="113" cy="309" r="3.2"/><circle class="bar-ai" cx="93" cy="317" r="3.2"/><circle class="bar-ok" cx="176" cy="290" r="3.2"/><circle class="bar-ai" cx="91" cy="320" r="3.2"/><circle class="bar-ai" cx="114" cy="314" r="3.2"/><circle class="n-iq" cx="114" cy="197" r="3.2"/><circle class="bar-warn" cx="259" cy="310" r="3.2"/><circle class="bar-warn" cx="301" cy="301" r="3.2"/><circle class="bar-warn" cx="267" cy="294" r="3.2"/><circle class="bar-ai" cx="85" cy="319" r="3.2"/><circle class="bar-warn" cx="264" cy="311" r="3.2"/><circle class="n-iq" cx="118" cy="145" r="3.2"/><circle class="n-iq" cx="112" cy="123" r="3.2"/><circle class="bar-ok" cx="186" cy="284" r="3.2"/><circle class="bar-ai" cx="90" cy="320" r="3.2"/><circle class="bar-warn" cx="318" cy="285" r="3.2"/><circle class="bar-ok" cx="188" cy="280" r="3.2"/><circle class="bar-ok" cx="183" cy="285" r="3.2"/><circle class="bar-ai" cx="85" cy="304" r="3.2"/><circle class="bar-ok" cx="169" cy="296" r="3.2"/><circle class="bar-ai" cx="91" cy="323" r="3.2"/><circle class="bar-ai" cx="103" cy="310" r="3.2"/><circle class="bar-ai" cx="83" cy="311" r="3.2"/><circle class="n-iq" cx="103" cy="172" r="3.2"/><circle class="bar-warn" cx="266" cy="311" r="3.2"/><circle class="bar-ai" cx="106" cy="321" r="3.2"/><circle class="n-iq" cx="126" cy="116" r="3.2"/><circle class="bar-ai" cx="96" cy="320" r="3.2"/><circle class="bar-ai" cx="78" cy="317" r="3.2"/><circle class="bar-warn" cx="315" cy="300" r="3.2"/><circle class="bar-warn" cx="265" cy="285" r="3.2"/><circle class="bar-ai" cx="92" cy="312" r="3.2"/><circle class="bar-ai" cx="99" cy="312" r="3.2"/><circle class="bar-warn" cx="322" cy="305" r="3.2"/><circle class="bar-ai" cx="111" cy="317" r="3.2"/><circle class="bar-ai" cx="100" cy="323" r="3.2"/><circle class="bar-ai" cx="93" cy="314" r="3.2"/><circle class="bar-warn" cx="286" cy="302" r="3.2"/><circle class="bar-ai" cx="112" cy="312" r="3.2"/><circle class="bar-ai" cx="88" cy="318" r="3.2"/><circle class="bar-ok" cx="154" cy="272" r="3.2"/><circle class="bar-ai" cx="113" cy="311" r="3.2"/><circle class="bar-ok" cx="216" cy="257" r="3.2"/><circle class="bar-ai" cx="92" cy="311" r="3.2"/><circle class="bar-ok" cx="190" cy="285" r="3.2"/><circle class="bar-ai" cx="108" cy="313" r="3.2"/><circle class="n-iq" cx="123" cy="96" r="3.2"/><circle class="bar-ai" cx="108" cy="314" r="3.2"/><circle class="bar-warn" cx="309" cy="298" r="3.2"/><circle class="bar-ok" cx="201" cy="295" r="3.2"/><circle class="n-iq" cx="120" cy="148" r="3.2"/><circle class="bar-ai" cx="98" cy="317" r="3.2"/><circle class="bar-ai" cx="93" cy="316" r="3.2"/><circle class="bar-ai" cx="103" cy="311" r="3.2"/><circle class="bar-ok" cx="163" cy="271" r="3.2"/><circle class="bar-ai" cx="104" cy="309" r="3.2"/><circle class="bar-ai" cx="100" cy="312" r="3.2"/><circle class="bar-ai" cx="100" cy="310" r="3.2"/><circle class="bar-ok" cx="185" cy="276" r="3.2"/><circle class="bar-warn" cx="275" cy="298" r="3.2"/><circle class="bar-ok" cx="202" cy="266" r="3.2"/><circle class="bar-warn" cx="269" cy="315" r="3.2"/><circle class="bar-ai" cx="102" cy="313" r="3.2"/><circle class="bar-ok" cx="153" cy="255" r="3.2"/><circle class="bar-ai" cx="96" cy="319" r="3.2"/><circle class="bar-ok" cx="177" cy="237" r="3.2"/><circle class="bar-ai" cx="97" cy="318" r="3.2"/><circle class="n-iq" cx="125" cy="208" r="3.2"/><circle class="bar-ai" cx="92" cy="315" r="3.2"/><circle class="bar-ai" cx="97" cy="315" r="3.2"/><circle class="n-iq" cx="110" cy="126" r="3.2"/><circle class="bar-ai" cx="79" cy="309" r="3.2"/><circle class="bar-ai" cx="92" cy="313" r="3.2"/><circle class="bar-ai" cx="100" cy="311" r="3.2"/><circle class="bar-ai" cx="109" cy="313" r="3.2"/><circle class="n-iq" cx="122" cy="166" r="3.2"/><circle class="bar-ai" cx="110" cy="313" r="3.2"/><circle class="bar-warn" cx="252" cy="291" r="3.2"/><circle class="bar-ok" cx="176" cy="263" r="3.2"/><circle class="bar-ai" cx="101" cy="316" r="3.2"/><circle class="bar-warn" cx="248" cy="299" r="3.2"/><circle class="bar-warn" cx="332" cy="303" r="3.2"/><circle class="bar-ai" cx="98" cy="317" r="3.2"/><circle class="bar-ok" cx="200" cy="276" r="3.2"/><circle class="bar-ok" cx="192" cy="294" r="3.2"/><circle class="bar-ai" cx="96" cy="312" r="3.2"/><circle class="bar-ok" cx="153" cy="295" r="3.2"/><circle class="bar-ai" cx="83" cy="310" r="3.2"/><circle class="bar-ok" cx="159" cy="282" r="3.2"/><circle class="bar-ok" cx="174" cy="256" r="3.2"/><circle class="bar-ok" cx="157" cy="287" r="3.2"/><circle class="bar-ok" cx="159" cy="270" r="3.2"/><circle class="n-iq" cx="125" cy="156" r="3.2"/><circle class="bar-ok" cx="182" cy="258" r="3.2"/><circle class="bar-warn" cx="269" cy="293" r="3.2"/><circle class="bar-ai" cx="97" cy="304" r="3.2"/><circle class="bar-ok" cx="161" cy="262" r="3.2"/><circle class="bar-ai" cx="96" cy="317" r="3.2"/><circle class="bar-warn" cx="305" cy="308" r="3.2"/><circle class="bar-ai" cx="109" cy="315" r="3.2"/><circle class="bar-warn" cx="372" cy="300" r="3.2"/><circle class="bar-warn" cx="315" cy="300" r="3.2"/><circle class="bar-ai" cx="88" cy="316" r="3.2"/><circle class="n-iq" cx="127" cy="98" r="3.2"/><circle class="bar-warn" cx="331" cy="289" r="3.2"/><circle class="bar-ai" cx="96" cy="312" r="3.2"/><circle class="bar-ai" cx="97" cy="311" r="3.2"/><circle class="bar-ai" cx="90" cy="311" r="3.2"/><circle class="bar-ai" cx="76" cy="316" r="3.2"/><circle class="bar-ai" cx="86" cy="307" r="3.2"/><circle class="bar-ai" cx="100" cy="315" r="3.2"/><circle class="n-iq" cx="119" cy="118" r="3.2"/><circle class="bar-ai" cx="94" cy="322" r="3.2"/><circle class="bar-ok" cx="164" cy="294" r="3.2"/><circle class="n-iq" cx="116" cy="123" r="3.2"/><circle class="bar-ai" cx="94" cy="318" r="3.2"/><circle class="bar-ok" cx="131" cy="266" r="3.2"/><circle class="bar-ai" cx="88" cy="320" r="3.2"/><circle class="bar-warn" cx="313" cy="280" r="3.2"/><circle class="bar-ai" cx="106" cy="317" r="3.2"/><circle class="bar-ai" cx="100" cy="309" r="3.2"/><circle class="bar-ai" cx="79" cy="309" r="3.2"/><circle class="bar-ok" cx="153" cy="287" r="3.2"/><circle class="n-iq" cx="117" cy="111" r="3.2"/><circle class="bar-warn" cx="301" cy="307" r="3.2"/><circle class="bar-ai" cx="107" cy="307" r="3.2"/><circle class="bar-ok" cx="166" cy="277" r="3.2"/><circle class="bar-ai" cx="94" cy="310" r="3.2"/><circle class="bar-ai" cx="98" cy="320" r="3.2"/><circle class="n-iq" cx="112" cy="126" r="3.2"/><circle class="bar-ai" cx="95" cy="320" r="3.2"/><circle class="bar-warn" cx="284" cy="300" r="3.2"/><circle class="n-iq" cx="117" cy="122" r="3.2"/><circle class="bar-ai" cx="112" cy="310" r="3.2"/><circle class="bar-ai" cx="104" cy="321" r="3.2"/><circle class="bar-ai" cx="87" cy="314" r="3.2"/><circle class="bar-warn" cx="262" cy="303" r="3.2"/><circle class="bar-ai" cx="110" cy="313" r="3.2"/><circle class="bar-ai" cx="110" cy="307" r="3.2"/><circle class="n-iq" cx="111" cy="144" r="3.2"/><circle class="bar-ok" cx="195" cy="288" r="3.2"/><circle class="bar-ai" cx="94" cy="308" r="3.2"/><circle class="bar-ai" cx="105" cy="310" r="3.2"/><circle class="bar-ai" cx="81" cy="317" r="3.2"/><circle class="bar-warn" cx="269" cy="313" r="3.2"/><circle class="bar-ok" cx="198" cy="275" r="3.2"/><circle class="bar-ai" cx="94" cy="302" r="3.2"/><circle class="bar-ai" cx="120" cy="305" r="3.2"/><circle class="bar-ok" cx="195" cy="301" r="3.2"/><circle class="bar-ok" cx="163" cy="282" r="3.2"/><circle class="bar-warn" cx="336" cy="297" r="3.2"/><circle class="bar-ok" cx="155" cy="265" r="3.2"/><circle class="bar-warn" cx="321" cy="292" r="3.2"/><circle class="bar-warn" cx="256" cy="300" r="3.2"/><circle class="bar-warn" cx="299" cy="310" r="3.2"/><circle class="bar-ai" cx="103" cy="309" r="3.2"/><circle class="bar-ai" cx="92" cy="308" r="3.2"/><circle class="bar-ok" cx="203" cy="276" r="3.2"/><circle class="bar-ai" cx="84" cy="318" r="3.2"/><circle class="bar-ok" cx="207" cy="262" r="3.2"/><circle class="bar-ok" cx="166" cy="253" r="3.2"/><circle class="bar-ai" cx="80" cy="307" r="3.2"/><circle class="bar-ai" cx="113" cy="315" r="3.2"/><circle class="bar-ai" cx="104" cy="314" r="3.2"/><circle class="bar-ai" cx="108" cy="319" r="3.2"/><circle class="bar-ai" cx="118" cy="311" r="3.2"/><circle class="bar-ok" cx="178" cy="266" r="3.2"/><circle class="bar-ai" cx="110" cy="313" r="3.2"/><circle class="bar-ai" cx="101" cy="317" r="3.2"/><circle class="bar-ok" cx="200" cy="285" r="3.2"/><circle class="bar-ai" cx="93" cy="308" r="3.2"/><circle class="bar-ai" cx="88" cy="318" r="3.2"/><circle class="bar-ai" cx="91" cy="308" r="3.2"/><circle class="n-iq" cx="136" cy="188" r="3.2"/><circle class="bar-warn" cx="354" cy="305" r="3.2"/><circle class="bar-ai" cx="113" cy="310" r="3.2"/><text class="t-b" x="36" y="288">casual 1,390</text><text class="t-b" x="196" y="236">family 723</text><text class="t-b" x="300" y="262">ultra 600</text><text class="t-b" x="150" y="106">corporate 287</text></g>
<g data-s="3"><text class="t-b" x="440" y="40">Inertia (lower = tighter)</text><rect class="bar-ai" x="452" y="70.0" width="30" height="110.0"/><text class="t-s" x="467" y="65.0" text-anchor="middle">5,753</text><text class="t-s" x="467" y="196" text-anchor="middle">k=2</text><rect class="bar-ai" x="494" y="117.4" width="30" height="62.6"/><text class="t-s" x="509" y="112.4" text-anchor="middle">3,275</text><text class="t-s" x="509" y="196" text-anchor="middle">k=3</text><rect class="bar-ok" x="536" y="151.5" width="30" height="28.5"/><text class="t-s" x="551" y="146.5" text-anchor="middle">1,490</text><text class="t-s" x="551" y="196" text-anchor="middle">k=4</text><rect class="bar-ai" x="578" y="155.4" width="30" height="24.6"/><text class="t-s" x="593" y="150.4" text-anchor="middle">1,287</text><text class="t-s" x="593" y="196" text-anchor="middle">k=5</text><rect class="bar-ai" x="620" y="157.8" width="30" height="22.2"/><text class="t-s" x="635" y="152.8" text-anchor="middle">1,161</text><text class="t-s" x="635" y="196" text-anchor="middle">k=6</text><rect class="bar-ai" x="662" y="159.9" width="30" height="20.1"/><text class="t-s" x="677" y="154.9" text-anchor="middle">1,052</text><text class="t-s" x="677" y="196" text-anchor="middle">k=7</text></g>
<g data-s="4"><text class="t-b" x="440" y="222">Silhouette (higher = cleaner)</text><rect class="bar-ai" x="452" y="261.5" width="30" height="58.5"/><text class="t-s" x="467" y="256.5" text-anchor="middle">0.533</text><text class="t-s" x="467" y="336" text-anchor="middle">k=2</text><rect class="bar-ai" x="494" y="257.7" width="30" height="62.3"/><text class="t-s" x="509" y="252.7" text-anchor="middle">0.568</text><text class="t-s" x="509" y="336" text-anchor="middle">k=3</text><rect class="bar-ok" x="536" y="250.0" width="30" height="70.0"/><text class="t-s" x="551" y="245.0" text-anchor="middle">0.638</text><text class="t-s" x="551" y="336" text-anchor="middle">k=4</text><rect class="bar-ai" x="578" y="254.8" width="30" height="65.2"/><text class="t-s" x="593" y="249.8" text-anchor="middle">0.594</text><text class="t-s" x="593" y="336" text-anchor="middle">k=5</text><rect class="bar-ai" x="620" y="257.1" width="30" height="62.9"/><text class="t-s" x="635" y="252.1" text-anchor="middle">0.573</text><text class="t-s" x="635" y="336" text-anchor="middle">k=6</text><rect class="bar-ai" x="662" y="265.5" width="30" height="54.5"/><text class="t-s" x="677" y="260.5" text-anchor="middle">0.497</text><text class="t-s" x="677" y="336" text-anchor="middle">k=7</text></g>
<g data-s="5"><text class="t-b" x="440" y="420">Agreement with hidden types (ARI)</text><text class="t-s" x="522" y="444" text-anchor="end">scaled</text><rect class="bar-ok" x="530" y="432" width="130" height="16"/><text class="t-n" x="666" y="445">0.988</text><text class="t-s" x="522" y="470" text-anchor="end">raw units</text><rect class="bar-warn" x="530" y="458" width="87" height="16"/><text class="t-n" x="623" y="471">0.660</text><text class="t-s" x="440" y="494">1 = same groups as the truth, 0 = chance</text></g>
<g data-s="6"><text class="t-b" x="30" y="420">PCA: share of variance kept</text><text class="t-s" x="70" y="442" text-anchor="end">PC1</text><rect class="bar-ai" x="76" y="432" width="250" height="12"/><text class="t-n" x="332" y="443">67.1%</text><text class="t-s" x="70" y="458" text-anchor="end">PC2</text><rect class="bar-ai" x="76" y="448" width="95" height="12"/><text class="t-n" x="177" y="459">25.4%</text><text class="t-s" x="70" y="474" text-anchor="end">PC3</text><rect class="bar-m" x="76" y="464" width="17" height="12"/><text class="t-n" x="99" y="475">4.6%</text><text class="t-s" x="70" y="490" text-anchor="end">PC4</text><rect class="bar-m" x="76" y="480" width="11" height="12"/><text class="t-n" x="93" y="491">2.9%</text></g>
</svg>`,
        steps: [
          "Each dot is one real fan, 180 of the 3,000. Each fan has 4 numbers; to draw them on a flat page, PCA squashes them onto 2 axes (step 6 explains how). No labels are used anywhere.",
          "K-means with k = 4 on the standardised numbers colours every fan by its nearest group centre. Sizes: casual 1,390, family 723, ultra 600, corporate 287. The names come from reading the centres.",
          "How many groups? Inertia is the total squared distance from each fan to its centre. It drops from 5,753 at k = 2 to 3,275 at k = 3 and 1,490 at k = 4, then barely moves (1,287, 1,161, 1,052). The bend at 4 is the elbow.",
          "The silhouette score asks: is each fan much closer to its own group than to the next one? It peaks at k = 4 with 0.638 and falls to 0.497 at k = 7. Both measures agree on 4.",
          "We secretly know the true types, so we can grade it. The adjusted Rand index (ARI) is 0.988 on standardised numbers but only 0.660 on raw rupees and counts, where season spend (spread 8,419) drowns out visits (spread 5.6).",
          "PCA found new axes. PC1, a mix of visits, app use and merch, keeps 67.1% of the spread; PC2, almost pure season spend, keeps 25.4%. Together 92.5%, which is why the flat picture still separates the groups."
        ],
        cap: "Real run on 3,000 synthetic fans: k-means finds the 4 hidden types (ARI 0.988) only after scaling; inertia and silhouette both point to k = 4; two PCA axes keep 92.5% of the variance." },
      how: `<h4>K-means, step by step</h4>
<p><b>K-means</b> puts every row into one of k groups so that rows are close to their group's centre. It repeats two moves until nothing changes: (1) <b>assign</b> each row to its nearest centre; (2) <b>update</b> each centre to the mean of its rows. Here it is on six fans' visit counts, <b>real run</b>, starting from centres 2 and 4:</p>
<div class="worked"><b>Visits:</b> 2, 3, 4, 15, 17, 19<br><b>Round 1:</b> 2, 3 go to centre 2; 4, 15, 17, 19 go to centre 4 → new centres 2.5 and 13.75<br><b>Round 2:</b> 2, 3, 4 go to 2.5; 15, 17, 19 go to 13.75 → new centres 3.0 and 17.0<br><b>Round 3:</b> no row moves. Done.</div>
<p>What k-means makes small is the <b>inertia</b>, the total squared distance from rows to their centres:</p>
<div class="formula">inertia = Σ over rows ‖x − μ(cluster of x)‖²</div>
<h4>Choosing k</h4>
<p>Inertia always falls as k grows (with k = 3,000 it is 0), so look for the <b>elbow</b>, where adding a group stops helping much: 5,753 → 3,275 → <b>1,490</b> → 1,287. The <b>silhouette</b> gives a second opinion. For one row, let a = its mean distance to its own group and b = its mean distance to the nearest other group:</p>
<div class="formula">s = (b − a) / max(a, b)   (from −1 to 1; the score is the mean over rows)</div>
<p>Real run: 0.533, 0.568, <b>0.638</b>, 0.594, 0.573, 0.497 for k = 2 to 7. Both say 4.</p>
<h4>Scale first</h4>
<p>K-means measures plain distance. Raw season spend has a spread (standard deviation) of 8,419 rupees; visits have 5.6. A gap of 10 visits counts less than a gap of 100 rupees. So we <b>standardise</b> each column first (lesson 8):</p>
<div class="formula">z = (x − mean) / std</div>
<p>Without it, real run: k-means splits the corporate fans into two groups by spend (154 and 132 fans) and lumps 649 family fans with 478 ultras. Agreement falls from 0.988 to 0.660. The agreement score is the <b>adjusted Rand index</b> (ARI): 1 means the same grouping as the truth, 0 means no better than chance. You can only compute it when you know the truth, as we do with synthetic data.</p>
<h4>PCA, step by step</h4>
<p><b>PCA</b> (principal component analysis) finds new axes, called <b>principal components</b>, that are mixes of the original columns. The first points in the direction where the data spreads most; each next one is at right angles to the previous ones and takes the most remaining spread. Real run on the standardised fans:</p>
<div class="tbl"><table><thead><tr><th></th><th>variance kept</th><th>spend</th><th>visits</th><th>app</th><th>merch</th></tr></thead><tbody>
<tr><td>PC1</td><td>67.1%</td><td>0.024</td><td>0.584</td><td>0.577</td><td>0.571</td></tr>
<tr><td>PC2</td><td>25.4%</td><td>0.990</td><td>0.054</td><td>−0.129</td><td>0.034</td></tr>
</tbody></table></div>
<p>The weights are called <b>loadings</b>. PC1 is an "engagement" axis (visits, app and merch rise together); PC2 is a "money" axis. Two numbers per fan keep 92.5% of the information in four, and k-means on just those two still scores ARI 0.986 (real run).</p>`,
      deep: `<h4>What k-means assumes</h4>
<p>The standard method is <b>Lloyd's algorithm</b>, the assign-update loop above. Each round can only lower inertia, so it always stops, but at a <b>local minimum</b> that depends on the starting centres. scikit-learn starts with <b>k-means++</b> (spread the first centres out, picking far points more often) and runs <code>n_init=10</code> starts, keeping the lowest inertia. Cost is about n × k × d per round (rows × groups × columns), so it scales to millions of rows. It assumes groups are round blobs of similar spread, and it must put every point somewhere, outliers included.</p>
<h4>Alternatives on the same fans (real runs, standardised)</h4>
<div class="tbl"><table><thead><tr><th>method</th><th>how it groups</th><th>ARI</th><th>notes</th></tr></thead><tbody>
<tr><td>k-means</td><td>nearest centre</td><td>0.988</td><td>fast; you choose k</td></tr>
<tr><td>agglomerative (Ward)</td><td>merges the closest groups, bottom up, into a tree</td><td>0.994</td><td>tree (dendrogram) lets you cut at any k; memory grows with n²</td></tr>
<tr><td>Gaussian mixture</td><td>fits 4 bell-shaped blobs, each with its own shape</td><td>0.998</td><td>soft: a probability per group; only 0.3% of fans had a top probability under 0.9</td></tr>
<tr><td>DBSCAN, eps 0.3</td><td>dense regions; sparse points are noise</td><td>0.797</td><td>found 5 groups and 756 noise points; no k needed</td></tr>
<tr><td>DBSCAN, eps 0.5</td><td>same, larger radius</td><td>0.558</td><td>3 groups, 63 noise: very sensitive to eps</td></tr>
</tbody></table></div>
<p>The mixture wins here because the data really was made from bell-shaped blobs with different spreads. On odd-shaped groups (rings, long curves) DBSCAN can win and k-means fails.</p>
<h4>The maths of PCA</h4>
<p>Standardise X (n rows, d columns). Its <b>covariance matrix</b> C = XᵀX / (n − 1) says how columns vary together. The principal components are C's <b>eigenvectors</b> (directions that C only stretches), and each <b>eigenvalue</b> λ is the variance along its direction:</p>
<div class="formula">C w = λ w      explained share of PC i = λ_i / (λ_1 + … + λ_d)      new coordinates = X W_k</div>
<p>In practice it is computed with the <b>singular value decomposition</b> (SVD) of X, which is more stable. Points to raise in an interview: PCA is linear and unsupervised (it keeps spread, not what predicts a label); it must be fitted on training data only; unscaled, the column in the biggest units takes PC1 alone (here, spend); and the sign of a component is arbitrary. For pictures of complex data, t-SNE and UMAP draw nicer 2-D maps but distort distances, so never cluster or measure on them.</p>
<p>Senior probes: "How do you pick k with no ground truth?" (elbow, silhouette, stability across seeds and months, business usefulness). "Why does silhouette use a sample?" (it needs all pairwise distances, n²; the run used 2,000 rows).</p>`,
      code: [
        { t: "K-means sweep, scaling, centres and PCA on the fans (from run.py, L10; real run)", lang: "Python", src: String.raw`import numpy as np
import data                      # the course's synthetic datasets (W/ml/data.py)
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.metrics import silhouette_score, adjusted_rand_score

X, g, cols, names = data.fans()             # g = the hidden true segment, used only to grade
Z = StandardScaler().fit_transform(X)       # each column: mean 0, std 1
for k in range(2, 8):
    km = KMeans(k, n_init=10, random_state=0).fit(Z)
    sil = silhouette_score(Z, km.labels_, sample_size=2000, random_state=0)
    print(k, "inertia", round(km.inertia_), "silhouette", round(sil, 3))

km4 = KMeans(4, n_init=10, random_state=0).fit(Z)
print("ARI scaled", round(adjusted_rand_score(g, km4.labels_), 3))
raw = KMeans(4, n_init=10, random_state=0).fit(X)          # same thing on raw rupees and counts
print("ARI unscaled", round(adjusted_rand_score(g, raw.labels_), 3))
centres = StandardScaler().fit(X).inverse_transform(km4.cluster_centers_)
for c, n in zip(centres.round(0), np.bincount(km4.labels_)):
    print(n, dict(zip(cols, c.tolist())))

pca = PCA().fit(Z)
print("explained", pca.explained_variance_ratio_.round(3))
print("PC1", dict(zip(cols, pca.components_[0].round(3).tolist())))
print("PC2", dict(zip(cols, pca.components_[1].round(3).tolist())))

# Real output:
# 2 inertia 5753 silhouette 0.533
# 3 inertia 3275 silhouette 0.568
# 4 inertia 1490 silhouette 0.638
# 5 inertia 1287 silhouette 0.594
# 6 inertia 1161 silhouette 0.573
# 7 inertia 1052 silhouette 0.497
# ARI scaled 0.988
# ARI unscaled 0.66
# 1390 {'season_spend_inr': 2535.0, 'visits': 3.0, 'app_sessions_month': 4.0, 'merch_spend_inr': 303.0}
# 600 {'season_spend_inr': 6123.0, 'visits': 17.0, 'app_sessions_month': 25.0, 'merch_spend_inr': 4030.0}
# 287 {'season_spend_inr': 30667.0, 'visits': 6.0, 'app_sessions_month': 3.0, 'merch_spend_inr': 790.0}
# 723 {'season_spend_inr': 8993.0, 'visits': 9.0, 'app_sessions_month': 10.0, 'merch_spend_inr': 2516.0}
# explained [0.671 0.254 0.046 0.029]
# PC1 {'season_spend_inr': 0.024, 'visits': 0.584, 'app_sessions_month': 0.577, 'merch_spend_inr': 0.571}
# PC2 {'season_spend_inr': 0.99, 'visits': 0.054, 'app_sessions_month': -0.129, 'merch_spend_inr': 0.034}`},
        { t: "Why raw units fail: true type vs cluster, and other algorithms (extra real run: W/ml/extra/c/l10_extra.py)", lang: "Python", src: String.raw`# continues from the block above (X, Z, g, names, raw, km4)
import numpy as np
from sklearn.cluster import AgglomerativeClustering, DBSCAN
from sklearn.mixture import GaussianMixture

print("raw std", X.std(0).round(1).tolist())
for nm, lab in (("scaled", km4.labels_), ("raw", raw.labels_)):
    print(nm, "rows = true type, columns = cluster")
    for s in range(4):
        print("  ", names[s], np.bincount(lab[g == s], minlength=4).tolist())
print("agglomerative", round(adjusted_rand_score(g, AgglomerativeClustering(4).fit_predict(Z)), 3))
print("gaussian mixture", round(adjusted_rand_score(g, GaussianMixture(4, n_init=3, random_state=0).fit(Z).predict(Z)), 3))
lab = DBSCAN(eps=0.3, min_samples=10).fit_predict(Z)
print("dbscan clusters", len(set(lab)) - 1, "noise", (lab == -1).sum(), "ARI", round(adjusted_rand_score(g, lab), 3))

# Real output:
# raw std [8419.0, 5.6, 8.6, 1634.8]
# scaled rows = true type, columns = cluster
#    casual [1384, 0, 0, 0]
#    family [3, 0, 0, 712]
#    ultra [0, 600, 0, 6]
#    corporate [3, 0, 287, 5]
# raw rows = true type, columns = cluster
#    casual [0, 0, 1384, 0]
#    family [649, 1, 65, 0]
#    ultra [478, 0, 128, 0]
#    corporate [9, 154, 0, 132]
# agglomerative 0.994
# gaussian mixture 0.998
# dbscan clusters 5 noise 756 ARI 0.797`}
      ],
      prod: `<p><b>Segmentation is a product decision.</b> Marketing does not want "cluster 2"; it wants "ultras: 17 visits a season, 25 app sessions a month, ₹4,030 on merch, send them the away-kit launch first". Always report centres in raw units and give each group a name a person can check by looking at ten example fans.</p>
<ul>
<li><b>Stability.</b> Re-run with other seeds, another month of data, or 80% of the fans. If groups reshuffle, they are not real. Compare runs with ARI against each other; no ground truth is needed for that.</li>
<li><b>New fans.</b> Save the scaler and the k-means model together (a pipeline, lesson 8) and call <code>predict</code> for new fans. Refit on a schedule, and map new cluster numbers to old names by nearest centre, because the numbering is arbitrary.</li>
<li><b>Drift.</b> Watch group sizes over time. If "corporate" doubles in a month, check the data pipeline before you celebrate.</li>
<li><b>PCA at work</b>: compress many correlated columns before k-NN or clustering, draw a quick picture of a new dataset, or shrink large embedding vectors before storage (the same maths applies). Fit it on training data only, and keep enough components for about 90 to 95% of the variance.</li>
<li><b>Labels beat clusters</b> when you have a clear target. If the business question is "who will buy the kit?", train a classifier (lesson 7) instead of hoping a cluster lines up with buyers.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I standardise first, because k-means uses plain distance: on our fan data raw rupees drowned out visit counts and agreement with the true segments fell from 0.988 to 0.660. I pick k from the elbow and silhouette, both pointed to 4, then check stability across seeds and time windows and whether the business can act on each group. PCA showed two axes, engagement and spend, keep 92.5% of the variance."</div>
<p><b>Next:</b> you have now met many models and many settings (k, depth, learning rate, number of trees). Lesson 11 is about choosing among them honestly: hyperparameter search, cross-validation and keeping the test set clean.</p>`,
      quiz: [
        { q: "Inertia keeps falling from k = 4 (1,490) to k = 7 (1,052). Why not choose k = 7?", o: ["Because k-means cannot run with more than 4 clusters", "Inertia always falls as k grows, down to 0 when every fan is its own group; the useful signal is the elbow, and silhouette (0.638 at 4, 0.497 at 7) shows 7 splits real groups", "Because lower inertia means worse clusters", "Because the silhouette at 7 is negative"], a: 1, why: "More centres always sit closer to the points. That is why you look for where the drop flattens and confirm with a measure that penalises splitting a real group, like silhouette." },
        { q: "On raw rupees and counts, k-means splits corporate fans into two groups by spend and merges family with ultra fans. What is the cause?", o: ["Too few iterations", "Season spend has a spread of 8,419 while visits have 5.6, so distance is almost only about spend; standardising fixes it (ARI 0.660 → 0.988)", "K-means needs labels", "There are only 4 columns"], a: 1, why: "Euclidean distance adds squared differences, so the column with the biggest units dominates. Standardising gives every column the same spread before distances are computed." },
        { q: "PC1 has loadings of about 0.58 on visits, app sessions and merch, and 0.024 on season spend. What does this mean?", o: ["Season spend is useless for clustering", "PC1 is an engagement direction where visits, app use and merch rise together; spend varies on its own and becomes PC2 (25.4%)", "PC1 predicts which fans will buy", "The data was not standardised"], a: 1, why: "Loadings are the recipe of each component. Spend is nearly independent of the engagement trio, so it gets its own axis. PCA ignores labels, so a component says nothing directly about prediction." }
      ]
    },
{
      t: "Hyperparameters, cross-validation and model selection",
      zero: `<p>In the last lesson you picked k for k-means by looking at two charts. Every model has choices like that. In lesson 7, gradient boosting with its default settings lost to logistic regression on the ticket no-show data (test AUC 0.666 against 0.710; synthetic data generated for the course, with a known hidden rule that is close to a straight line). Maybe boosting just needed better settings? We searched, <b>real run</b>:</p>
<div class="tbl"><table><thead><tr><th>model</th><th>how the settings were chosen</th><th>CV AUC (train)</th><th>test AUC</th></tr></thead><tbody>
<tr><td>boosting</td><td>defaults</td><td>–</td><td>0.666</td></tr>
<tr><td>boosting</td><td>grid search, 18 settings, 90 fits, 6.2 s</td><td>0.708</td><td>0.701</td></tr>
<tr><td>boosting</td><td>random search, 18 settings, 90 fits, 6.4 s</td><td>0.708</td><td>0.692</td></tr>
<tr><td>logistic regression</td><td>defaults</td><td>–</td><td><b>0.710</b></td></tr>
</tbody></table></div>
<p>Tuning lifted boosting from 0.666 to 0.701. It still lost. Then we put both models on the same 10 slices of the data. Logistic regression won on <b>all 10</b>, by 0.0415 AUC on average.</p>
<p>The settings you choose before training (tree depth, learning rate, number of trees, k) are called <b>hyperparameters</b>. The numbers the model learns during training (the weights, the split points) are <b>parameters</b>. <b>Model selection</b> is choosing the model and its hyperparameters using data the final test never sees. That is no surprise here: the hidden rule is nearly linear, so a linear model fits it best. This lesson shows how to search, and how to prove a winner is real.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 490" role="img" aria-label="Grid search and random search over boosting settings, their test scores against logistic regression, then logistic regression and boosting AUC on the same 10 folds: boosting is lower on every fold"><g data-s="1"><rect class="n-ai" x="20" y="24" width="200" height="112" rx="8"/><text class="t-l" x="120" y="48" text-anchor="middle">Grid search</text><text class="t-s" x="120" y="68" text-anchor="middle">depth 3 × rate 3 × trees 2</text><text class="t-n" x="120" y="88" text-anchor="middle">18 configs × 5 folds</text><text class="t-n" x="120" y="106" text-anchor="middle">= 90 fits · 6.2 s</text><text class="t-b" x="120" y="127" text-anchor="middle">best CV AUC 0.708</text></g><g data-s="2"><rect class="n" x="236" y="24" width="200" height="112" rx="8"/><text class="t-l" x="336" y="48" text-anchor="middle">Random search</text><text class="t-s" x="336" y="68" text-anchor="middle">4 settings, random draws</text><text class="t-n" x="336" y="88" text-anchor="middle">18 configs × 5 folds</text><text class="t-n" x="336" y="106" text-anchor="middle">= 90 fits · 6.4 s</text><text class="t-b" x="336" y="127" text-anchor="middle">best CV AUC 0.708</text><text class="t-b" x="456" y="34">Test AUC (axis from 0.60)</text><text class="t-s" x="546" y="58" text-anchor="end">logistic</text><rect class="bar-ok" x="552" y="46" width="105" height="16"/><text class="t-n" x="661" y="59">0.710</text><text class="t-s" x="546" y="82" text-anchor="end">grid best</text><rect class="bar-ai" x="552" y="70" width="97" height="16"/><text class="t-n" x="653" y="83">0.701</text><text class="t-s" x="546" y="106" text-anchor="end">random best</text><rect class="bar-ai" x="552" y="94" width="88" height="16"/><text class="t-n" x="644" y="107">0.692</text><text class="t-s" x="546" y="130" text-anchor="end">boost default</text><rect class="bar-m" x="552" y="118" width="63" height="16"/><text class="t-n" x="619" y="131">0.666</text></g><g data-s="3"><text class="t-b" x="20" y="176">Same 10 folds, AUC per fold</text><path class="ln" d="M61 200 L61 420"/><path class="ln" d="M56 386 L66 386"/><text class="t-s" x="50" y="390" text-anchor="end">0.65</text><path class="ln" d="M56 314 L66 314"/><text class="t-s" x="50" y="318" text-anchor="end">0.70</text><path class="ln" d="M56 243 L66 243"/><text class="t-s" x="50" y="247" text-anchor="end">0.75</text><circle class="bar-ai" cx="90" cy="320" r="5"/><text class="t-s" x="90" y="311" text-anchor="middle">0.696</text><text class="t-s" x="90" y="432" text-anchor="middle">fold 1</text><circle class="bar-ai" cx="150" cy="347" r="5"/><text class="t-s" x="150" y="338" text-anchor="middle">0.677</text><text class="t-s" x="150" y="432" text-anchor="middle">fold 2</text><circle class="bar-ai" cx="210" cy="313" r="5"/><text class="t-s" x="210" y="304" text-anchor="middle">0.701</text><text class="t-s" x="210" y="432" text-anchor="middle">fold 3</text><circle class="bar-ai" cx="270" cy="216" r="5"/><text class="t-s" x="270" y="207" text-anchor="middle">0.769</text><text class="t-s" x="270" y="432" text-anchor="middle">fold 4</text><circle class="bar-ai" cx="330" cy="296" r="5"/><text class="t-s" x="330" y="287" text-anchor="middle">0.713</text><text class="t-s" x="330" y="432" text-anchor="middle">fold 5</text><circle class="bar-ai" cx="390" cy="256" r="5"/><text class="t-s" x="390" y="247" text-anchor="middle">0.741</text><text class="t-s" x="390" y="432" text-anchor="middle">fold 6</text><circle class="bar-ai" cx="450" cy="307" r="5"/><text class="t-s" x="450" y="298" text-anchor="middle">0.705</text><text class="t-s" x="450" y="432" text-anchor="middle">fold 7</text><circle class="bar-ai" cx="510" cy="269" r="5"/><text class="t-s" x="510" y="260" text-anchor="middle">0.732</text><text class="t-s" x="510" y="432" text-anchor="middle">fold 8</text><circle class="bar-ai" cx="570" cy="227" r="5"/><text class="t-s" x="570" y="218" text-anchor="middle">0.761</text><text class="t-s" x="570" y="432" text-anchor="middle">fold 9</text><circle class="bar-ai" cx="630" cy="321" r="5"/><text class="t-s" x="630" y="312" text-anchor="middle">0.695</text><text class="t-s" x="630" y="432" text-anchor="middle">fold 10</text><circle class="bar-ai" cx="560" cy="172" r="5"/><text class="t-s" x="570" y="176">logistic</text></g><g data-s="4"><path class="ln" d="M90 325 L90 361"/><circle class="bar-warn" cx="90" cy="366" r="5"/><text class="t-s" x="90" y="383" text-anchor="middle">0.664</text><path class="ln" d="M150 352 L150 382"/><circle class="bar-warn" cx="150" cy="387" r="5"/><text class="t-s" x="150" y="404" text-anchor="middle">0.649</text><path class="ln" d="M210 318 L210 356"/><circle class="bar-warn" cx="210" cy="361" r="5"/><text class="t-s" x="210" y="378" text-anchor="middle">0.667</text><path class="ln" d="M270 221 L270 266"/><circle class="bar-warn" cx="270" cy="271" r="5"/><text class="t-s" x="270" y="288" text-anchor="middle">0.730</text><path class="ln" d="M330 301 L330 362"/><circle class="bar-warn" cx="330" cy="367" r="5"/><text class="t-s" x="330" y="384" text-anchor="middle">0.663</text><path class="ln" d="M390 261 L390 329"/><circle class="bar-warn" cx="390" cy="334" r="5"/><text class="t-s" x="390" y="351" text-anchor="middle">0.686</text><path class="ln" d="M450 312 L450 378"/><circle class="bar-warn" cx="450" cy="383" r="5"/><text class="t-s" x="450" y="400" text-anchor="middle">0.652</text><path class="ln" d="M510 274 L510 285"/><circle class="bar-warn" cx="510" cy="290" r="5"/><text class="t-s" x="510" y="307" text-anchor="middle">0.717</text><path class="ln" d="M570 232 L570 331"/><circle class="bar-warn" cx="570" cy="336" r="5"/><text class="t-s" x="570" y="353" text-anchor="middle">0.685</text><path class="ln" d="M630 326 L630 362"/><circle class="bar-warn" cx="630" cy="367" r="5"/><text class="t-s" x="630" y="384" text-anchor="middle">0.663</text><circle class="bar-warn" cx="630" cy="172" r="5"/><text class="t-s" x="640" y="176">boosting</text></g><g data-s="5"><text class="t-n" x="90" y="452" text-anchor="middle">−0.032</text><text class="t-n" x="150" y="452" text-anchor="middle">−0.028</text><text class="t-n" x="210" y="452" text-anchor="middle">−0.035</text><text class="t-n" x="270" y="452" text-anchor="middle">−0.040</text><text class="t-n" x="330" y="452" text-anchor="middle">−0.050</text><text class="t-n" x="390" y="452" text-anchor="middle">−0.055</text><text class="t-n" x="450" y="452" text-anchor="middle">−0.053</text><text class="t-n" x="510" y="452" text-anchor="middle">−0.015</text><text class="t-n" x="570" y="452" text-anchor="middle">−0.076</text><text class="t-n" x="630" y="452" text-anchor="middle">−0.031</text><text class="t-b" x="360" y="478" text-anchor="middle">boosting − logistic: mean −0.0415, std 0.0174, better on 0 of 10 folds</text></g></svg>`,
        steps: [
          "Grid search tries every combination: 3 depths × 3 learning rates × 2 tree counts = 18 settings. Each is scored by 5-fold cross-validation on the training set: 90 fits in 6.2 seconds. Best CV AUC: 0.708.",
          "Random search draws 18 settings at random from ranges over 4 hyperparameters: also 90 fits, 6.4 s, also 0.708 at best. On the untouched test set: grid winner 0.701, random winner 0.692, defaults 0.666. Logistic regression with no tuning: 0.710.",
          "Now a fair duel. Split all 6,000 bookings into 10 folds. Logistic regression's AUC on each fold: from 0.677 on fold 2 to 0.769 on fold 4. The folds themselves differ a lot.",
          "Boosting on exactly the same folds, joined to logistic by a line. On every one of the 10 folds the boosting dot is lower.",
          "The fold-by-fold differences are all negative: mean −0.0415, standard deviation only 0.0174. A paired t-test gives t = −7.6. Boosting is not unlucky; it is worse on this data."
        ],
        cap: "Real run on the synthetic no-show data: tuning helps boosting (0.666 → 0.701 test AUC) but logistic regression still wins on 10 of 10 paired folds." },
      how: `<h4>1. Grid search</h4>
<p>List the values to try for each hyperparameter. <b>Grid search</b> tries every combination and scores each with <b>k-fold cross-validation</b> (lesson 2: split the training data into k parts, train on k−1, score on the one left out, rotate, average). The count grows fast:</p>
<div class="formula">fits = (3 depths × 3 rates × 2 tree counts) × 5 folds = 18 × 5 = 90, plus 1 refit of the winner on all training data</div>
<p>Real winner: depth 3, learning rate 0.03, 100 trees, CV AUC 0.708. Add one more hyperparameter with 5 values and it becomes 450 fits.</p>
<h4>2. Random search</h4>
<p><b>Random search</b> draws each setting from a range, for example a learning rate from a log-uniform range 0.01 to 0.5 (every factor of 10 equally likely). With the same 18-setting budget it can try 18 different learning rates instead of 3. That matters when only one or two hyperparameters really count, which is common. Real run: best CV AUC also 0.708 (learning rate 0.011, depth 4, 247 trees, at least 84 rows per leaf). The 18 random settings scored from 0.628 to 0.708, so tuning does matter within a model family.</p>
<h4>3. Three kinds of data, three jobs</h4>
<div class="tbl"><table><thead><tr><th>data</th><th>job</th><th>here</th></tr></thead><tbody>
<tr><td>training folds</td><td>learn parameters</td><td>4 of 5 folds of the 4,500 training rows</td></tr>
<tr><td>validation (the held-out fold)</td><td>choose hyperparameters and models</td><td>the 5th fold, rotated</td></tr>
<tr><td>test</td><td>report one final, honest number</td><td>1,500 rows, used once</td></tr>
</tbody></table></div>
<p>The best CV score is a little optimistic, because you picked the maximum of 18 noisy numbers. Real run: grid winner 0.708 in CV, 0.701 on test; random winner 0.708 in CV, 0.692 on test. That drop is the <b>winner's curse</b>. If you then tune again after looking at the test score, the test set has become a validation set and you no longer have an honest number.</p>
<h4>4. Compare two models on the same folds</h4>
<p>Fold scores vary a lot: logistic regression ranged from 0.677 to 0.769 (standard deviation 0.030). Comparing two averages with that much noise is weak. Instead, score both models on the <b>same</b> folds and look at the difference per fold. Hard folds are hard for both, so most of the noise cancels: the differences have a standard deviation of only 0.0174.</p>
<div class="formula">d_i = AUC_boost(fold i) − AUC_logistic(fold i)<br>t = mean(d) / (std(d) / √k) = −0.0415 / (0.0174 / √10) ≈ −7.6 (real run, unrounded inputs)</div>
<p>With 10 folds a |t| above about 2.26 is significant at the 5% level. Boosting was better on 0 of 10 folds. The verdict is clear: on this data, use logistic regression.</p>`,
      deep: `<h4>Nested cross-validation</h4>
<p>To get an honest estimate of "boosting, tuned by grid search" without spending the test set, wrap the search inside another CV loop. The <b>inner</b> loop picks hyperparameters; the <b>outer</b> loop scores the chosen model on data the search never saw. Extra real run (8 settings, inner 3 folds, outer 5 folds, 125 fits, 6.2 s):</p>
<div class="tbl"><table><thead><tr><th>outer fold</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>mean</th></tr></thead><tbody>
<tr><td>inner best CV AUC</td><td>0.700</td><td>0.705</td><td>0.702</td><td>0.701</td><td>0.692</td><td>0.700</td></tr>
<tr><td>outer score</td><td>0.690</td><td>0.718</td><td>0.723</td><td>0.702</td><td>0.719</td><td>0.710</td></tr>
</tbody></table></div>
<p>An honest surprise: here the outer scores are not lower. The inner models trained on only two-thirds of each outer training split, which costs a little AUC, and the grid was small, so there was little room to overfit the selection. With a large grid and a small dataset the inner number is often clearly too high. Nested CV gives the estimate; to ship, run the search once more on all the training data.</p>
<h4>Is the paired test honest?</h4>
<p>Not quite. The 10 training sets overlap (each pair shares 8/9 of its rows), so fold scores are not independent and the plain t-test is too confident. The <b>Nadeau–Bengio correction</b> widens the variance:</p>
<div class="formula">t_corrected = mean(d) / √((1/k + n_test/n_train) × var(d))</div>
<p>Real run: plain t = −7.56 (p = 3.5e-5), corrected t = −5.21 (p = 5.6e-4). Still decisive. When you compare many models, also remember that the best of 20 will look significant by luck sometimes; correct for multiple comparisons or confirm on fresh data.</p>
<h4>Smarter search</h4>
<ul>
<li><b>Bayesian optimisation</b> (for example Optuna's default sampler) fits a cheap model of "settings → score" and proposes the next setting where improvement looks likely. Better than random when each fit is expensive. Not run here.</li>
<li><b>Successive halving</b> (scikit-learn's <code>HalvingRandomSearchCV</code>) starts many settings on a little data and gives more data only to the best. Not run here.</li>
<li><b>Early stopping</b> tunes the number of boosting rounds or epochs for free by watching a validation score (lesson 7 showed boosting overfit after 10 to 50 rounds).</li>
</ul>
<p>Senior probes: "Why is the best CV score biased?" (max of noisy estimates). "Where does preprocessing go?" (inside the pipeline, so each fold fits its own scaler or encoder; lesson 8). "Time-ordered data?" (use forward-chaining splits like <code>TimeSeriesSplit</code>, never shuffled folds; lesson 2).</p>`,
      code: [
        { t: "Grid search on training data only, then a paired 10-fold comparison (from run.py, L11; real run)", lang: "Python", src: String.raw`import numpy as np
import data                      # the course's synthetic datasets (W/ml/data.py)
from sklearn.model_selection import train_test_split, StratifiedKFold, GridSearchCV
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import roc_auc_score

Xd, y, _ = data.no_show()
cols = ["days_ahead", "price_tier", "season_ticket", "distance_km", "rain", "past_no_shows", "app_opened_7d", "kickoff_hour"]
pay = Xd["payment"]
X = np.column_stack([Xd[c] for c in cols] + [(pay == v) for v in ["upi", "card", "cash"]]).astype(float)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)   # test set: touched once

# 1. grid search: 3 x 3 x 2 = 18 settings, each scored by 5-fold CV on the training set only
grid = {"max_depth": [None, 3, 6], "learning_rate": [0.03, 0.1, 0.3], "max_iter": [100, 300]}
gs = GridSearchCV(HistGradientBoostingClassifier(random_state=0), grid, scoring="roc_auc",
                  cv=StratifiedKFold(5, shuffle=True, random_state=0), n_jobs=4).fit(Xtr, ytr)
print("best", gs.best_params_, "CV AUC", round(gs.best_score_, 3))
print("test AUC of the refit best model", round(roc_auc_score(yte, gs.predict_proba(Xte)[:, 1]), 3))

# 2. paired comparison: both models on exactly the same 10 folds
diffs = []
for a, b in StratifiedKFold(10, shuffle=True, random_state=1).split(X, y):
    lr = make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000)).fit(X[a], y[a])
    gb = HistGradientBoostingClassifier(random_state=0).fit(X[a], y[a])
    diffs.append(roc_auc_score(y[b], gb.predict_proba(X[b])[:, 1]) - roc_auc_score(y[b], lr.predict_proba(X[b])[:, 1]))
d = np.array(diffs)
t = d.mean() / (d.std(ddof=1) / np.sqrt(len(d)))
print("gbm - logreg per fold", d.round(3).tolist())
print("mean", round(d.mean(), 4), "std", round(d.std(ddof=1), 4), "gbm better on", (d > 0).sum(), "of 10", "t =", round(t, 1))

# Real output:
# best {'learning_rate': 0.03, 'max_depth': 3, 'max_iter': 100} CV AUC 0.708
# test AUC of the refit best model 0.701
# gbm - logreg per fold [-0.032, -0.028, -0.035, -0.04, -0.05, -0.055, -0.053, -0.015, -0.076, -0.031]
# mean -0.0415 std 0.0174 gbm better on 0 of 10 t = -7.6`}
      ],
      prod: `<p><b>Decide the budget and the metric first.</b> Tuning is cheap for small tabular models: 90 fits took about 6 seconds here. The expensive part is the people time spent chasing 0.005 AUC that will not survive the test set. Pick one selection metric that matches the business (PR AUC for rare fraud, AUC or log loss for no-shows, MAE for attendance) and stick to it.</p>
<ul>
<li><b>Lock the test set.</b> Store it separately, score it once per project milestone, and write the score down. A test number you tuned against is a validation number.</li>
<li><b>Prefer the simpler model on a tie</b>, and here it is not even a tie. Logistic regression also predicts about 7 times faster (0.19 ms vs 1.38 ms per 1,000 rows, lesson 7), is easier to explain, and is cheaper to monitor.</li>
<li><b>Log every trial</b>: settings, data version, seed, fold scores. An experiment tracker such as MLflow, or a simple table, makes results reproducible and stops re-running the same grid.</li>
<li><b>Match the split to reality.</b> If the model will predict next month, validate on later weeks than you train on. Shuffled folds on time-ordered data give scores you will never see in production.</li>
<li><b>Retune rarely.</b> When data drifts, retrain with the same settings first; retune only if the validation score drops.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I tune with cross-validation on the training data only, random search first because it covers the important hyperparameters better for the same budget, and I score the test set once at the end. To compare two models I use the same folds and test the paired differences: on our no-show data tuned boosting lost to plain logistic regression on all 10 folds, mean −0.04 AUC, corrected t around −5, so we shipped the simpler, faster model."</div>
<p><b>Next:</b> all the models so far were built from straight lines, trees, or distances. Lesson 12 builds the other big family by hand: neural networks, from a single neuron to a network that reads handwritten digits.</p>`,
      quiz: [
        { q: "The grid search winner had CV AUC 0.708 but test AUC 0.701. The random search winner had CV 0.708 and test 0.692. What explains the drop?", o: ["The test set is corrupted", "Picking the best of 18 noisy CV scores selects a setting that was partly lucky on those folds (the winner's curse), so the best CV score is optimistic", "Random search is broken", "The models were not refit after the search"], a: 1, why: "Each CV score has noise. The maximum of many noisy scores is biased upward. An untouched test set, or nested CV, gives the honest estimate." },
        { q: "Why compare logistic regression and boosting on the same 10 folds instead of comparing their mean scores from separate runs?", o: ["It is faster", "Fold difficulty varies a lot (logistic ranged 0.677 to 0.769); pairing cancels that shared noise, leaving differences with a spread of only 0.0174, so a real gap is visible", "Boosting needs exactly 10 folds", "Paired comparisons always favour the simpler model"], a: 1, why: "A hard fold is hard for both models. Looking at the per-fold difference removes that common part, so the test has far more power than comparing two noisy averages." },
        { q: "After seeing the test score, a teammate changes the learning rate and checks the test score again. What is the problem?", o: ["None, as long as it improves", "The test set is now part of model selection, so its score is no longer an unbiased estimate of performance on new data", "Learning rate cannot be tuned", "It will make training slower"], a: 1, why: "Any decision made by looking at the test set leaks it into selection. Tune with CV or a validation set; keep one untouched set for the final report." }
      ]
    },
{
      t: "Neural networks from scratch",
      zero: `<p>In the last lesson you learned to choose between models honestly. Now you build the model family behind every LLM, by hand, in plain numpy. Start with four rows. The label is 1 when exactly one of the two inputs is 1. This is called <b>XOR</b> ("exclusive or"):</p>
<div class="tbl"><table><thead><tr><th>x1</th><th>x2</th><th>label</th><th>logistic regression</th><th>network, 8 hidden units</th></tr></thead><tbody>
<tr><td>0</td><td>0</td><td>0</td><td rowspan="4">accuracy <b>50%</b>: no straight line separates the 1s from the 0s</td><td>0.000</td></tr>
<tr><td>0</td><td>1</td><td>1</td><td>0.999</td></tr>
<tr><td>1</td><td>0</td><td>1</td><td>1.000</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>0.001</td></tr>
</tbody></table></div>
<p><b>Real run.</b> The network's loss (lesson 4: how wrong its probabilities are) fell from 0.741 to 0.0004 in 3,000 steps. Then the same idea, scaled up, on 1,797 real handwritten digits that ship with scikit-learn, each an 8 × 8 grid of grey pixels (not synthetic: real scans). A network with 2,410 learned numbers, written in about 40 lines of numpy, after 30 passes over the training images:</p>
<div class="worked"><b>Test accuracy 96.2%</b> on 450 unseen digits (17 mistakes). For one test image of a "2" it says: 2 with probability 0.893, 3 with 0.055, 0 with 0.052.<br>For honesty: plain logistic regression on the same pixels scores <b>96.9%</b>.</div>
<p>A <b>neuron</b> is a weighted sum of inputs plus a constant, passed through a simple bend (a non-linear function). A <b>layer</b> is many neurons reading the same inputs. A <b>neural network</b> stacks layers, so later layers read features made by earlier ones. That stacking is what solves XOR, and what this lesson builds step by step.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 480" role="img" aria-label="A real test digit 2 flows through the numpy network: 64 inputs, 32 ReLU hidden units, softmax over 10 classes giving 0.893 for 2, cross-entropy loss 0.113, gradients flowing back with a gradient check, and the training loss falling over 30 epochs">
<g data-s="1"><text class="t-b" x="98" y="52" text-anchor="middle">Test image: a "2"</text><rect class="bar-m" x="30" y="64" width="16" height="16"/><rect class="bar-m" x="47" y="64" width="16" height="16"/><rect class="bar-m" x="64" y="64" width="16" height="16"/><rect class="bar-ai" x="64" y="64" width="16" height="16" opacity="0.44"/><rect class="bar-m" x="81" y="64" width="16" height="16"/><rect class="bar-ai" x="81" y="64" width="16" height="16" opacity="1.00"/><rect class="bar-m" x="98" y="64" width="16" height="16"/><rect class="bar-ai" x="98" y="64" width="16" height="16" opacity="0.88"/><rect class="bar-m" x="115" y="64" width="16" height="16"/><rect class="bar-ai" x="115" y="64" width="16" height="16" opacity="0.19"/><rect class="bar-m" x="132" y="64" width="16" height="16"/><rect class="bar-m" x="149" y="64" width="16" height="16"/><rect class="bar-m" x="30" y="81" width="16" height="16"/><rect class="bar-m" x="47" y="81" width="16" height="16"/><rect class="bar-m" x="64" y="81" width="16" height="16"/><rect class="bar-ai" x="64" y="81" width="16" height="16" opacity="0.56"/><rect class="bar-m" x="81" y="81" width="16" height="16"/><rect class="bar-ai" x="81" y="81" width="16" height="16" opacity="0.88"/><rect class="bar-m" x="98" y="81" width="16" height="16"/><rect class="bar-ai" x="98" y="81" width="16" height="16" opacity="0.69"/><rect class="bar-m" x="115" y="81" width="16" height="16"/><rect class="bar-ai" x="115" y="81" width="16" height="16" opacity="0.94"/><rect class="bar-m" x="132" y="81" width="16" height="16"/><rect class="bar-m" x="149" y="81" width="16" height="16"/><rect class="bar-m" x="30" y="98" width="16" height="16"/><rect class="bar-m" x="47" y="98" width="16" height="16"/><rect class="bar-m" x="64" y="98" width="16" height="16"/><rect class="bar-ai" x="64" y="98" width="16" height="16" opacity="0.06"/><rect class="bar-m" x="81" y="98" width="16" height="16"/><rect class="bar-ai" x="81" y="98" width="16" height="16" opacity="0.31"/><rect class="bar-m" x="98" y="98" width="16" height="16"/><rect class="bar-m" x="115" y="98" width="16" height="16"/><rect class="bar-ai" x="115" y="98" width="16" height="16" opacity="0.94"/><rect class="bar-m" x="132" y="98" width="16" height="16"/><rect class="bar-ai" x="132" y="98" width="16" height="16" opacity="0.31"/><rect class="bar-m" x="149" y="98" width="16" height="16"/><rect class="bar-m" x="30" y="115" width="16" height="16"/><rect class="bar-m" x="47" y="115" width="16" height="16"/><rect class="bar-m" x="64" y="115" width="16" height="16"/><rect class="bar-m" x="81" y="115" width="16" height="16"/><rect class="bar-m" x="98" y="115" width="16" height="16"/><rect class="bar-m" x="115" y="115" width="16" height="16"/><rect class="bar-ai" x="115" y="115" width="16" height="16" opacity="1.00"/><rect class="bar-m" x="132" y="115" width="16" height="16"/><rect class="bar-ai" x="132" y="115" width="16" height="16" opacity="0.31"/><rect class="bar-m" x="149" y="115" width="16" height="16"/><rect class="bar-m" x="30" y="132" width="16" height="16"/><rect class="bar-m" x="47" y="132" width="16" height="16"/><rect class="bar-m" x="64" y="132" width="16" height="16"/><rect class="bar-m" x="81" y="132" width="16" height="16"/><rect class="bar-m" x="98" y="132" width="16" height="16"/><rect class="bar-ai" x="98" y="132" width="16" height="16" opacity="0.19"/><rect class="bar-m" x="115" y="132" width="16" height="16"/><rect class="bar-ai" x="115" y="132" width="16" height="16" opacity="1.00"/><rect class="bar-m" x="132" y="132" width="16" height="16"/><rect class="bar-ai" x="132" y="132" width="16" height="16" opacity="0.25"/><rect class="bar-m" x="149" y="132" width="16" height="16"/><rect class="bar-m" x="30" y="149" width="16" height="16"/><rect class="bar-m" x="47" y="149" width="16" height="16"/><rect class="bar-m" x="64" y="149" width="16" height="16"/><rect class="bar-m" x="81" y="149" width="16" height="16"/><rect class="bar-ai" x="81" y="149" width="16" height="16" opacity="0.06"/><rect class="bar-m" x="98" y="149" width="16" height="16"/><rect class="bar-ai" x="98" y="149" width="16" height="16" opacity="0.75"/><rect class="bar-m" x="115" y="149" width="16" height="16"/><rect class="bar-ai" x="115" y="149" width="16" height="16" opacity="0.88"/><rect class="bar-m" x="132" y="149" width="16" height="16"/><rect class="bar-ai" x="132" y="149" width="16" height="16" opacity="0.06"/><rect class="bar-m" x="149" y="149" width="16" height="16"/><rect class="bar-m" x="30" y="166" width="16" height="16"/><rect class="bar-m" x="47" y="166" width="16" height="16"/><rect class="bar-m" x="64" y="166" width="16" height="16"/><rect class="bar-ai" x="64" y="166" width="16" height="16" opacity="0.31"/><rect class="bar-m" x="81" y="166" width="16" height="16"/><rect class="bar-ai" x="81" y="166" width="16" height="16" opacity="0.75"/><rect class="bar-m" x="98" y="166" width="16" height="16"/><rect class="bar-ai" x="98" y="166" width="16" height="16" opacity="1.00"/><rect class="bar-m" x="115" y="166" width="16" height="16"/><rect class="bar-ai" x="115" y="166" width="16" height="16" opacity="1.00"/><rect class="bar-m" x="132" y="166" width="16" height="16"/><rect class="bar-ai" x="132" y="166" width="16" height="16" opacity="0.88"/><rect class="bar-m" x="149" y="166" width="16" height="16"/><rect class="bar-ai" x="149" y="166" width="16" height="16" opacity="0.06"/><rect class="bar-m" x="30" y="183" width="16" height="16"/><rect class="bar-m" x="47" y="183" width="16" height="16"/><rect class="bar-m" x="64" y="183" width="16" height="16"/><rect class="bar-ai" x="64" y="183" width="16" height="16" opacity="0.50"/><rect class="bar-m" x="81" y="183" width="16" height="16"/><rect class="bar-ai" x="81" y="183" width="16" height="16" opacity="1.00"/><rect class="bar-m" x="98" y="183" width="16" height="16"/><rect class="bar-ai" x="98" y="183" width="16" height="16" opacity="0.88"/><rect class="bar-m" x="115" y="183" width="16" height="16"/><rect class="bar-ai" x="115" y="183" width="16" height="16" opacity="0.62"/><rect class="bar-m" x="132" y="183" width="16" height="16"/><rect class="bar-ai" x="132" y="183" width="16" height="16" opacity="0.81"/><rect class="bar-m" x="149" y="183" width="16" height="16"/><rect class="bar-ai" x="149" y="183" width="16" height="16" opacity="0.19"/><text class="t-n" x="98" y="222" text-anchor="middle">8 × 8 pixels ÷ 16</text><text class="t-n" x="98" y="238" text-anchor="middle">→ 64 inputs</text></g>
<g data-s="2"><path class="ar" d="M172 132 L206 132"/><rect class="n-ai" x="212" y="84" width="136" height="96" rx="8"/><text class="t-l" x="280" y="110" text-anchor="middle">Hidden layer</text><text class="t-s" x="280" y="130" text-anchor="middle">32 units, ReLU</text><text class="t-n" x="280" y="152" text-anchor="middle">64×32 + 32</text><text class="t-n" x="280" y="168" text-anchor="middle">= 2,080 weights</text><text class="t-n" x="280" y="200" text-anchor="middle">19 of 32 active</text></g>
<g data-s="3"><path class="ar" d="M352 132 L372 132"/><rect class="n-ai" x="378" y="92" width="132" height="80" rx="8"/><text class="t-l" x="444" y="118" text-anchor="middle">Softmax</text><text class="t-s" x="444" y="136" text-anchor="middle">10 classes</text><text class="t-n" x="444" y="156" text-anchor="middle">32×10 + 10 = 330</text><path class="ar" d="M514 132 L526 132"/><text class="t-b" x="540" y="104" text-anchor="end">2</text><rect class="bar-ok" x="548" y="92" width="110" height="16"/><text class="t-n" x="664" y="105">0.893</text><text class="t-b" x="540" y="136" text-anchor="end">3</text><rect class="bar-ai" x="548" y="124" width="7" height="16"/><text class="t-n" x="564" y="137">0.055</text><text class="t-b" x="540" y="168" text-anchor="end">0</text><rect class="bar-ai" x="548" y="156" width="6" height="16"/><text class="t-n" x="564" y="169">0.052</text></g>
<g data-s="4"><rect class="n-warn" x="386" y="196" width="312" height="44" rx="8"/><text class="t-b" x="542" y="215" text-anchor="middle">Cross-entropy loss = −ln(0.893)</text><text class="t-n" x="542" y="232" text-anchor="middle">= 0.113 (untrained net: 2.651)</text></g>
<g data-s="5"><path class="ar-d" d="M380 262 L60 262"/><text class="t-s" x="220" y="256" text-anchor="middle">backward: start from p − y, chain rule layer by layer</text><rect class="n-ok" x="30" y="274" width="482" height="34" rx="8"/><use href="#i-check" x="38" y="279" width="24" height="24" class="ico-ok"/><text class="t-m" x="70" y="296">grad check W1[10,3]: −0.0557549 vs −0.0557549, diff 1.82e-10</text></g>
<g data-s="6"><text class="t-b" x="30" y="338">Training: mini-batch SGD, 43 steps per epoch</text><path class="ln" d="M60 440 L520 440"/>
<rect class="bar-ai" x="90" y="360" width="60" height="80"/><text class="t-n" x="120" y="354" text-anchor="middle">1.613</text><text class="t-s" x="120" y="455" text-anchor="middle">epoch 1</text><text class="t-n" x="120" y="471" text-anchor="middle">54.7%</text>
<rect class="bar-ai" x="210" y="423" width="60" height="17"/><text class="t-n" x="240" y="417" text-anchor="middle">0.340</text><text class="t-s" x="240" y="455" text-anchor="middle">epoch 5</text><text class="t-n" x="240" y="471" text-anchor="middle">93.6%</text>
<rect class="bar-ai" x="330" y="428" width="60" height="12"/><text class="t-n" x="360" y="422" text-anchor="middle">0.248</text><text class="t-s" x="360" y="455" text-anchor="middle">epoch 10</text><text class="t-n" x="360" y="471" text-anchor="middle">92.2%</text>
<rect class="bar-ok" x="450" y="436" width="60" height="4"/><text class="t-n" x="480" y="430" text-anchor="middle">0.075</text><text class="t-s" x="480" y="455" text-anchor="middle">epoch 30</text><text class="t-n" x="480" y="471" text-anchor="middle">96.2%</text>
<text class="t-s" x="560" y="372">bars: train loss</text><text class="t-s" x="560" y="390">blue numbers below:</text><text class="t-s" x="560" y="406">test accuracy</text><text class="t-b" x="560" y="440">logistic: 96.9%</text></g>
</svg>`,
        steps: [
          "A real test image from scikit-learn's digits: 8 × 8 grey pixels with values 0 to 16. Divided by 16, it becomes 64 numbers between 0 and 1: the network's input.",
          "The hidden layer: 32 neurons, each a weighted sum of all 64 inputs plus a bias, then ReLU (negative becomes 0). That is 64 × 32 + 32 = 2,080 learned numbers. For this image 19 of the 32 neurons are active.",
          "The output layer turns the 32 hidden values into 10 scores (32 × 10 + 10 = 330 weights), and softmax turns scores into probabilities that add up to 1. The trained network says 2 with 0.893, 3 with 0.055, 0 with 0.052.",
          "The loss is cross-entropy: minus the log of the probability given to the right answer. −ln(0.893) = 0.113. Before training the average loss was 2.651, worse than guessing all ten digits equally (ln 10 = 2.303).",
          "Backpropagation sends the error back: the output gradient is simply p − y, and the chain rule carries it through each layer. A gradient check nudges one weight by 0.00001 both ways: the slope it measures matches backprop to 1.82e-10.",
          "Training repeats forward, backward, update on batches of 32 images: 43 updates per pass (epoch). Train loss 1.613 → 0.340 → 0.248 → 0.075; test accuracy 54.7% → 93.6% → 92.2% → 96.2%. Logistic regression gets 96.9% on the same split."
        ],
        cap: "Real run of the 2,410-weight numpy network on scikit-learn's 8 × 8 digits: one test image forward, the loss, the backward pass verified by a gradient check, and 30 epochs of training." },
      how: `<h4>1. One neuron, and the perceptron</h4>
<div class="formula">z = w1·x1 + w2·x2 + … + b      a = f(z)</div>
<p>The w's are <b>weights</b>, b is the <b>bias</b>, f is the <b>activation function</b>. The oldest version, the <b>perceptron</b> (1950s), uses a step: output 1 if z &gt; 0, else 0. Its learning rule: when it is wrong, add (label − prediction) × x to the weights. <b>Real run:</b> on AND (1 only when both inputs are 1) it was perfect after 6 passes, with w = [2, 1], b = −2. On XOR it was still making mistakes after 20 passes and ended with outputs 1, 1, 0, 0: two of four right. One neuron draws one straight line, and XOR needs two.</p>
<h4>2. Why a hidden layer fixes XOR</h4>
<p>Put neurons between input and output: a <b>hidden layer</b>. One hidden unit can learn "x1 OR x2", another "x1 AND x2"; the output learns "OR but not AND", which is XOR. The network learns such features itself. With 8 tanh hidden units (tanh is an S-shaped bend from −1 to 1) it reached outputs 0.000, 0.999, 1.000, 0.001.</p>
<h4>3. The forward pass on digits</h4>
<p>The digits network is 64 → 32 → 10. <b>ReLU</b>, max(0, z), is the hidden activation. The output uses <b>softmax</b> to turn 10 scores into probabilities, and the loss is <b>cross-entropy</b>:</p>
<div class="formula">softmax: p_k = e^(z_k) / Σ_j e^(z_j)      cross-entropy: L = −ln p_(true class)</div>
<p>Count the learned numbers: 64 × 32 + 32 = 2,080 in the hidden layer, 32 × 10 + 10 = 330 in the output, 2,410 in total. For the test "2": p = 0.893, so L = −ln 0.893 = 0.113.</p>
<h4>4. Backpropagation by hand on one neuron</h4>
<p><b>Backpropagation</b> computes how the loss changes with every weight, by the chain rule, from the output backwards. <b>Real run</b> on one sigmoid neuron, input x = 2, w = 0.5, b = −0.5, label 1:</p>
<div class="worked"><b>Forward:</b> z = 0.5 × 2 − 0.5 = 0.5 → a = sigmoid(0.5) = 0.6225 → loss = −ln 0.6225 = 0.4741<br><b>Backward:</b> dL/dz = a − y = 0.6225 − 1 = −0.3775 → dL/dw = dL/dz × x = −0.7551 → dL/db = −0.3775<br><b>Update</b> with learning rate 0.5: w = 0.5 + 0.5 × 0.7551 = 0.8775, b = −0.5 + 0.5 × 0.3775 = −0.311<br><b>Forward again:</b> a = 0.8091, loss = 0.2119. One step cut the loss by more than half.</div>
<p>A network does exactly this, with matrices, for all 2,410 numbers at once.</p>
<h4>5. Training</h4>
<p>Shuffle the 1,347 training images, cut them into <b>mini-batches</b> of 32, and for each batch do forward, backward, then subtract 0.1 × gradient from every weight (gradient descent, lesson 3). One pass over the data is an <b>epoch</b>: 43 updates. Real run: test accuracy 54.7% after 1 epoch, 93.6% after 5, 92.2% after 10 (a wobble: mini-batch updates are noisy), 96.2% after 30.</p>`,
      deep: `<h4>Backprop in matrix form</h4>
<p>For a batch X (n × 64), one-hot labels Y (n × 10, a 1 in the true class's column):</p>
<div class="formula">forward: z1 = X W1 + b1 · a1 = ReLU(z1) · z2 = a1 W2 + b2 · P = softmax(z2)<br>backward: dz2 = (P − Y) / n · dW2 = a1ᵀ dz2 · db2 = Σ rows of dz2<br>da1 = dz2 W2ᵀ · dz1 = da1 ⊙ [z1 &gt; 0] · dW1 = Xᵀ dz1 · db1 = Σ rows of dz1</div>
<p>(⊙ means element by element.) Two facts interviewers ask for. First, softmax followed by cross-entropy has the gradient P − Y: the softmax's own derivative cancels against the log, which is why frameworks fuse them into one stable operation. Second, the backward pass costs about twice the forward pass, and it needs the forward values (z1, a1) kept in memory. That stored activation memory is what limits batch size when training large models.</p>
<h4>Gradient checking</h4>
<div class="formula">numerical slope = (L(w + ε) − L(w − ε)) / (2ε),  ε = 1e-5<br>relative difference = |analytic − numerical| / |numerical|</div>
<p>Real run on weight W1[10, 3]: both −0.0557549, relative difference 1.82e-10. Around 1e-7 or smaller means the backward code is right; 1e-3 or larger means a bug. Use it whenever you write a custom backward function; frameworks with automatic differentiation (lesson 13) make it rarely needed.</p>
<h4>Design details that matter</h4>
<ul>
<li><b>Why non-linear activations?</b> Two linear layers are one linear layer: W2(W1x) = (W2W1)x. Without the bend, depth adds nothing, and XOR stays unsolvable.</li>
<li><b>Initialisation.</b> All-zero weights make every hidden unit identical forever (same gradient, same update). The run uses He initialisation, random with standard deviation √(2 / inputs), which keeps signal sizes steady through ReLU layers.</li>
<li><b>Numerical stability.</b> Subtract the largest score before exp in softmax (the result is the same, but nothing overflows), and add 1e-12 inside the log.</li>
<li><b>Universal approximation.</b> One hidden layer with enough units can approximate any smooth function. It says nothing about how many units, how much data, or whether training finds the weights.</li>
</ul>
<h4>Why didn't the network beat logistic regression?</h4>
<p>8 × 8 digits are almost separable by straight lines in 64-dimensional pixel space, and 1,347 training images is little data. The network's 17 mistakes include a 2 read as a 1 with confidence 0.93. Networks win when the useful features are hard to hand-make (raw images, audio, text) and data is plentiful. A senior interviewer likes this answer more than "neural nets are always better".</p>`,
      code: [
        { t: "XOR: a straight line fails, a hidden layer with hand-written backprop succeeds (from run.py, L12; real run)", lang: "Python", src: String.raw`import numpy as np
from sklearn.linear_model import LogisticRegression

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], float)
y = np.array([0, 1, 1, 0])                                   # XOR: 1 when exactly one input is 1
print("straight line (logistic) accuracy:", LogisticRegression().fit(X, y).score(X, y))

rng = np.random.default_rng(0)
W1 = rng.normal(0, 1, (2, 8)); b1 = np.zeros(8)              # 2 inputs -> 8 hidden units
W2 = rng.normal(0, 1, (8, 1)); b2 = np.zeros(1)              # 8 hidden -> 1 output
sig = lambda z: 1 / (1 + np.exp(-z))
for step in range(3000):
    h = np.tanh(X @ W1 + b1)                                 # forward: hidden layer
    o = sig(h @ W2 + b2).ravel()                             # forward: output probability
    loss = -np.mean(y * np.log(o + 1e-9) + (1 - y) * np.log(1 - o + 1e-9))
    if step in (0, 2999): print("step", step, "loss", round(loss, 4))
    do = (o - y)[:, None] / 4                                # backward: dLoss/dz at the output
    dW2 = h.T @ do; db2 = do.sum(0)
    dh = do @ W2.T * (1 - h ** 2)                            # chain rule through tanh
    dW1 = X.T @ dh; db1 = dh.sum(0)
    for P, G in ((W1, dW1), (b1, db1), (W2, dW2), (b2, db2)):
        P -= 1.0 * G                                         # gradient descent, learning rate 1.0
print("outputs for 00, 01, 10, 11:", sig(np.tanh(X @ W1 + b1) @ W2 + b2).ravel().round(3).tolist())

# Real output:
# straight line (logistic) accuracy: 0.5
# step 0 loss 0.7414
# step 2999 loss 0.0004
# outputs for 00, 01, 10, 11: [0.0, 0.999, 1.0, 0.001]`},
        { t: "Digits MLP in numpy: forward, backprop, gradient check, mini-batch training (from run.py, L12; real run)", lang: "Python", src: String.raw`import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

dg = load_digits()                                           # 1,797 images, 8x8 pixels, values 0..16
Xtr, Xte, ytr, yte = train_test_split(dg.data / 16.0, dg.target, test_size=0.25, random_state=0, stratify=dg.target)
onehot = lambda v: np.eye(10)[v]
rng = np.random.default_rng(1); H = 32
P = dict(W1=rng.normal(0, np.sqrt(2 / 64), (64, H)), b1=np.zeros(H),     # He initialisation for ReLU
         W2=rng.normal(0, np.sqrt(2 / H), (H, 10)), b2=np.zeros(10))
print("parameters:", sum(p.size for p in P.values()))

def forward(P, X):
    z1 = X @ P["W1"] + P["b1"]; a1 = np.maximum(z1, 0)       # hidden layer, ReLU
    z2 = a1 @ P["W2"] + P["b2"]
    e = np.exp(z2 - z2.max(1, keepdims=True))                # softmax, shifted for stability
    return z1, a1, e / e.sum(1, keepdims=True)

def loss_grads(P, X, Y):
    z1, a1, p = forward(P, X); n = len(X)
    loss = -np.mean(np.sum(Y * np.log(p + 1e-12), 1))       # cross-entropy
    dz2 = (p - Y) / n                                        # softmax + cross-entropy gradient
    g = dict(W2=a1.T @ dz2, b2=dz2.sum(0))
    dz1 = dz2 @ P["W2"].T * (z1 > 0)                         # back through ReLU
    g.update(W1=X.T @ dz1, b1=dz1.sum(0))
    return loss, g

# gradient check: nudge one weight both ways and compare with backprop
Yb = onehot(ytr[:32]); _, G = loss_grads(P, Xtr[:32], Yb); eps = 1e-5
P["W1"][10, 3] += eps; Lp, _ = loss_grads(P, Xtr[:32], Yb)
P["W1"][10, 3] -= 2 * eps; Lm, _ = loss_grads(P, Xtr[:32], Yb); P["W1"][10, 3] += eps
num = (Lp - Lm) / (2 * eps)
print(f"analytic {G['W1'][10, 3]:.7f}  numerical {num:.7f}  rel diff {abs(G['W1'][10, 3] - num) / abs(num):.2e}")

for ep in range(30):                                         # mini-batch SGD: batch 32, learning rate 0.1
    idx = rng.permutation(len(Xtr))
    for s in range(0, len(idx), 32):
        b = idx[s:s + 32]; _, G = loss_grads(P, Xtr[b], onehot(ytr[b]))
        for k in P: P[k] -= 0.1 * G[k]
    if ep in (0, 4, 9, 29):
        acc = (forward(P, Xte)[2].argmax(1) == yte).mean()
        print(f"epoch {ep + 1}: train loss {loss_grads(P, Xtr, onehot(ytr))[0]:.3f}, test accuracy {acc:.3f}")

# Real output:
# parameters: 2410
# analytic -0.0557549  numerical -0.0557549  rel diff 1.82e-10
# epoch 1: train loss 1.613, test accuracy 0.547
# epoch 5: train loss 0.340, test accuracy 0.936
# epoch 10: train loss 0.248, test accuracy 0.922
# epoch 30: train loss 0.075, test accuracy 0.962`}
      ],
      prod: `<p><b>At work you will not write backprop by hand.</b> You will use PyTorch or JAX, which compute gradients automatically. The from-scratch version is for understanding and for interviews, where "write the forward and backward pass of a two-layer network in numpy" is a common coding question. Knowing the shapes (dW1 has the same shape as W1, 64 × 32) is half the answer.</p>
<ul>
<li><b>Pick the model family by data type.</b> Tables of features: logistic regression or gradient boosting first (lessons 4 and 7). Images, audio, free text, sequences: neural networks. This lesson's honest result, 96.2% vs 96.9% for logistic, is the norm on small, simple data.</li>
<li><b>Sanity checks before long runs.</b> The first loss should be near ln(number of classes) (2.303 for 10; ours started at 2.651, a little high from random weights). A tiny network should be able to overfit 32 examples to almost zero loss; if it cannot, there is a bug.</li>
<li><b>Size and speed.</b> 2,410 weights is about 10 KB as 32-bit floats and runs in microseconds on a CPU. The same maths at billions of weights is why LLMs need GPUs: the work is mostly these matrix multiplications.</li>
<li><b>What to watch</b>: train and validation loss per epoch, not only accuracy; the wobble from 93.6% to 92.2% shows why one checkpoint can mislead.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "A neural network is layers of weighted sums with a non-linearity between them; without the non-linearity it collapses to one linear model, which is why XOR needs a hidden layer. Training is forward pass, cross-entropy loss, backprop by the chain rule, where softmax plus cross-entropy gives the simple gradient p minus y, then a gradient step. I verify a hand-written backward pass with a finite-difference gradient check: in my numpy digits net they agreed to 1e-10. And I'd still try logistic regression first: on 8 × 8 digits it scored 96.9% to the network's 96.2%."</div>
<p><b>Next:</b> lesson 13 moves to PyTorch and trains deeper networks properly: optimisers like momentum and Adam, learning rates that are too small or too big, dropout, initialisation and batch norm.</p>`,
      quiz: [
        { q: "Why can't logistic regression (or a single perceptron) learn XOR, while a network with one hidden layer can?", o: ["XOR has too few rows", "A single neuron draws one straight boundary, and no straight line separates (0,1),(1,0) from (0,0),(1,1); hidden units build intermediate features like OR and AND that the output can combine", "Logistic regression needs feature scaling", "The perceptron learning rate was too low"], a: 1, why: "XOR's two classes sit on opposite corners. A hidden layer bends the space so a line works on the new features. That is the whole point of depth with non-linear activations." },
        { q: "You remove the ReLU and use the raw weighted sums in the hidden layer. What happens?", o: ["Training gets faster and better", "The network becomes equivalent to a single linear model, because W2(W1x) = (W2W1)x; it loses the ability to learn XOR-like patterns", "Softmax stops working", "Gradients become exactly zero"], a: 1, why: "Composing linear maps gives a linear map. Non-linear activations are what make extra layers add power." },
        { q: "Your gradient check reports a relative difference of 0.4 for one weight. What does that most likely mean?", o: ["The learning rate is too high", "The backward pass has a bug for that layer (for example a missing ReLU mask or a wrong transpose); a correct one agrees to about 1e-7 or better, as the run's 1.82e-10 did", "ε is too small", "The network is overfitting"], a: 1, why: "The numerical slope is the ground truth for the loss you wrote. A large disagreement means the analytic gradient does not match it, which is a code bug, not a training problem." }
      ]
    },
{
      t: "Training deep networks: optimisers, learning rates, initialisation, batch norm and dropout",
      zero: `<p>In the last lesson you wrote backpropagation by hand in NumPy for a small network on handwritten digits. Now PyTorch computes the gradients for you, and a new question takes over: how do you train a deeper network <em>well</em>? Here is the answer in one real run. Same digits (1,347 training images, 450 held back for validation), same network (64 pixels → 128 → 128 → 128 → 10 digits, 42,634 weights), same 30 passes over the data. Only the <b>optimiser</b>, the rule that turns gradients into weight changes, differs:</p>
<div class="tbl"><table><thead><tr><th>optimiser</th><th>validation accuracy after 5 epochs</th><th>after 30 epochs</th><th>final training loss</th></tr></thead><tbody>
<tr><td>plain SGD, learning rate 0.01</td><td>12.7%</td><td>65.3%</td><td>1.690</td></tr>
<tr><td>SGD + momentum 0.9, learning rate 0.01</td><td>80.2%</td><td>97.1%</td><td>0.023</td></tr>
<tr><td>Adam, learning rate 0.001</td><td><b>94.0%</b></td><td>96.9%</td><td>0.009</td></tr>
</tbody></table></div>
<p>Plain SGD spent its first ten epochs near 10%, which is guessing among ten digits. Adam was at 94% after five. An <b>epoch</b> is one pass over all training images; each pass here is 43 <b>mini-batches</b> of 32 images, and each mini-batch gives one weight update. Unlike the synthetic Riverside FC tables, these digits are real handwriting: the 1,797 8×8 images bundled with scikit-learn.</p>
<p>The lesson: once you have a model, most of the work of deep learning is the training recipe. That means the optimiser, the learning rate, the starting weights, normalisation and regularisation. Each one can turn 97% into 10%.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 500" role="img" aria-label="Real PyTorch runs on the digits MLP: validation accuracy per epoch for SGD, momentum and Adam, a learning-rate sweep, vanishing and exploding initialisation, batch norm and dropout"><g data-s="1"><rect class="n" x="10" y="14" width="100" height="38" rx="8"/><text class="t-b" x="60" y="38" text-anchor="middle">64 pixels</text><path class="ar" d="M112 33 L146 33"/><rect class="n-ai" x="150" y="14" width="100" height="38" rx="8"/><text class="t-b" x="200" y="38" text-anchor="middle">128</text><path class="ar" d="M252 33 L286 33"/><rect class="n-ai" x="290" y="14" width="100" height="38" rx="8"/><text class="t-b" x="340" y="38" text-anchor="middle">128</text><path class="ar" d="M392 33 L426 33"/><rect class="n-ai" x="430" y="14" width="100" height="38" rx="8"/><text class="t-b" x="480" y="38" text-anchor="middle">128</text><path class="ar" d="M532 33 L566 33"/><rect class="n" x="570" y="14" width="100" height="38" rx="8"/><text class="t-b" x="620" y="38" text-anchor="middle">10 digits</text><text class="t-s" x="270" y="26" text-anchor="middle">ReLU</text><text class="t-s" x="410" y="26" text-anchor="middle">ReLU</text><text class="t-n" x="360" y="72" text-anchor="middle">42,634 weights · 1,347 train / 450 validation images · batches of 32</text></g><g data-s="2"><text class="t-b" x="54" y="98">validation accuracy per epoch (30 epochs)</text><path class="grid" d="M60 272.0 L380 272.0"/><text class="t-s" x="54" y="276" text-anchor="end">0%</text><path class="grid" d="M60 192.0 L380 192.0"/><text class="t-s" x="54" y="196" text-anchor="end">50%</text><path class="grid" d="M60 112.0 L380 112.0"/><text class="t-s" x="54" y="116" text-anchor="end">100%</text><path class="ar-off" d="M60 256.0 L380 256.0"/><text class="t-s" x="380" y="252" text-anchor="end">chance 10%</text><text class="t-s" x="60" y="286" text-anchor="middle">epoch 1</text><text class="t-s" x="159.31" y="286" text-anchor="middle">10</text><text class="t-s" x="269.655" y="286" text-anchor="middle">20</text><text class="t-s" x="380" y="286" text-anchor="middle">30</text><polyline class="ln ln-warn" points="60.0,255.7 71.0,255.7 82.1,254.9 93.1,250.7 104.1,251.7 115.2,249.9 126.2,244.3 137.2,242.9 148.3,240.3 159.3,234.7 170.3,224.0 181.4,207.4 192.4,203.7 203.4,190.6 214.5,182.7 225.5,178.1 236.6,174.2 247.6,173.4 258.6,171.4 269.7,168.2 280.7,168.5 291.7,169.6 302.8,166.4 313.8,175.4 324.8,170.2 335.9,170.7 346.9,166.4 357.9,168.5 369.0,167.0 380.0,167.5"/><text class="t-s" x="181.379" y="230.4">plain SGD 0.01: 12.7% → 65.3%</text></g><g data-s="3"><polyline class="curve-d" points="60.0,236.8 71.0,208.3 82.1,171.0 93.1,163.8 104.1,143.7 115.2,137.6 126.2,135.5 137.2,125.9 148.3,123.7 159.3,122.2 170.3,121.0 181.4,118.7 192.4,119.5 203.4,120.2 214.5,120.2 225.5,120.5 236.6,118.7 247.6,118.1 258.6,118.7 269.7,118.1 280.7,120.5 291.7,118.4 302.8,118.1 313.8,117.0 324.8,120.2 335.9,117.3 346.9,117.0 357.9,117.8 369.0,118.4 380.0,116.6"/><text class="t-s" x="181.379" y="160">SGD + momentum 0.9: 80.2% → 97.1%</text></g><g data-s="4"><polyline class="curve" points="60.0,161.8 71.0,133.8 82.1,126.2 93.1,122.7 104.1,121.6 115.2,122.7 126.2,121.0 137.2,119.8 148.3,119.0 159.3,121.0 170.3,118.4 181.4,117.3 192.4,118.1 203.4,118.1 214.5,118.1 225.5,118.4 236.6,117.0 247.6,117.8 258.6,118.4 269.7,117.8 280.7,118.4 291.7,118.1 302.8,116.3 313.8,115.8 324.8,118.7 335.9,116.3 346.9,117.3 357.9,116.6 369.0,116.6 380.0,117.0"/><text class="t-s" x="181.379" y="144">Adam 0.001: 94.0% → 96.9%</text></g><g data-s="5"><text class="t-b" x="432" y="98">Adam, 20 epochs: the learning rate</text><text class="t-m" x="490" y="127" text-anchor="end">0.00001</text><rect class="bar-warn" x="498" y="114" width="63.3" height="18" rx="3"/><text class="t-n" x="567.3" y="127">42.2%</text><text class="t-s" x="498" y="145">too small: loss still 2.236</text><text class="t-m" x="490" y="167" text-anchor="end">0.001</text><rect class="bar-ok" x="498" y="154" width="144.6" height="18" rx="3"/><text class="t-n" x="648.6" y="167">96.4%</text><text class="t-s" x="498" y="185">right</text><text class="t-m" x="490" y="207" text-anchor="end">0.1</text><rect class="bar-warn" x="498" y="194" width="82.95" height="18" rx="3"/><text class="t-n" x="586.95" y="207">55.3%</text><text class="t-s" x="498" y="225">too big: jumps around</text><text class="t-m" x="490" y="247" text-anchor="end">1.0</text><rect class="bar-warn" x="498" y="234" width="15" height="18" rx="3"/><text class="t-n" x="519" y="247">10.0%</text><text class="t-s" x="498" y="265">far too big: chance</text></g><g data-s="6"><rect class="n" x="16" y="300" width="318" height="190" rx="8"/><text class="t-b" x="28" y="320">depth 6: layer outputs at the start</text><text class="t-s" x="28" y="336">std after ReLU, layer 1 → layer 6</text><rect class="n-warn" x="24" y="350" width="302" height="34" rx="6"/><text class="t-b" x="32" y="365">N(0, 0.0001)</text><text class="t-m" x="32" y="379">2.4e-4 → 1.9e-7 → … → 7.7e-20</text><text class="t-n" x="318" y="372" text-anchor="end">val 10.0%</text><rect class="n-ok" x="24" y="392" width="302" height="34" rx="6"/><text class="t-b" x="32" y="407">default init</text><text class="t-m" x="32" y="421">0.156 → 0.0673 → … → 0.033</text><text class="t-n" x="318" y="414" text-anchor="end">val 93.8%</text><rect class="n-warn" x="24" y="434" width="302" height="34" rx="6"/><text class="t-b" x="32" y="449">N(0, 3.0)</text><text class="t-m" x="32" y="463">7.09 → 170 → … → 5.6e7</text><text class="t-n" x="318" y="456" text-anchor="end">loss 718,330</text><text class="t-s" x="28" y="484">too small: signal vanishes · too big: explodes</text></g><g data-s="7"><rect class="n" x="346" y="300" width="176" height="190" rx="8"/><text class="t-b" x="356" y="320">batch norm</text><text class="t-s" x="356" y="336">depth 6, plain SGD 0.05, 15 ep</text><text class="t" x="356" y="362">without</text><rect class="bar-warn" x="356" y="370" width="11" height="18" rx="3"/><text class="t-n" x="373" y="384">10.0%</text><text class="t" x="356" y="412">with BN</text><rect class="bar-ok" x="356" y="420" width="97.57" height="18" rx="3"/><text class="t-n" x="459.57" y="434">88.7%</text><text class="t-s" x="356" y="478">BN: 87.8% already at epoch 5</text></g><g data-s="8"><rect class="n" x="534" y="300" width="170" height="190" rx="8"/><text class="t-b" x="544" y="320">dropout 0.5</text><text class="t-s" x="544" y="336">only 200 images, 150 epochs</text><text class="t" x="544" y="362">without</text><rect class="bar-warn" x="544" y="370" width="92.2" height="18" rx="3"/><text class="t-n" x="642.2" y="384">92.2%</text><text class="t" x="544" y="412">with dropout</text><rect class="bar-ok" x="544" y="420" width="94" height="18" rx="3"/><text class="t-n" x="644" y="434">94.0%</text><text class="t-s" x="544" y="462">best val loss at epoch 15</text><text class="t-s" x="544" y="478">vs epoch 63 with dropout</text></g></svg>`,
        steps: [
          "The network: 64 pixel values in, three hidden layers of 128 units with ReLU, 10 scores out (one per digit). 42,634 weights, trained on 1,347 images in batches of 32.",
          "Plain SGD with learning rate 0.01: validation accuracy sits near the 10% chance line for about ten epochs (12.7% at epoch 5), then climbs slowly to 65.3% by epoch 30. The training loss only fell from 2.30 to 1.69.",
          "Add momentum 0.9 at the same learning rate: each step keeps 90% of the previous direction, so consistent gradients add up. 80.2% at epoch 5, 97.1% at epoch 30.",
          "Adam at 0.001 gives every weight its own step size. 94.0% after 5 epochs, 96.9% at 30. It is the fastest start, which is why it is the usual default.",
          "The learning rate matters more than the optimiser. Adam for 20 epochs: 0.00001 is too small (loss still 2.236, 42.2%), 0.001 is right (96.4%), 0.1 jumps around (55.3%), and 1.0 ends at 10.0%, pure chance.",
          "Initial weights in a 6-layer net. With weights drawn from N(0, 0.0001) the signal shrinks about 1,250 times per layer, down to 7.7e-20, so nothing learns (10.0%). With N(0, 3.0) it grows about 24 times per layer to 56 million, and the loss ends at 718,330. PyTorch's default init keeps it in range: 93.8%.",
          "Batch norm re-centres and re-scales every layer's outputs. The same 6-layer net with plain SGD at 0.05 is stuck at 10.0% without it and reaches 88.7% with it (87.8% already at epoch 5).",
          "Dropout on a tiny training set (200 images, 150 epochs): without it the validation loss is best at epoch 15 and then gets worse (overfitting), ending at 92.2%. With dropout 0.5 the best epoch moves to 63 and accuracy ends at 94.0%."
        ],
        cap: "Real PyTorch runs on the digits network: three optimisers epoch by epoch, a learning-rate sweep, vanishing and exploding initial weights, batch norm and dropout. Every number is from a real run on CPU." },
      how: `<p>Every PyTorch training step is the same four lines, and lesson 12's NumPy code did exactly these by hand:</p>
<ol>
<li><code>opt.zero_grad()</code>: clear the gradients from the last step (PyTorch adds to them otherwise).</li>
<li><code>loss = lossf(model(x), y)</code>: forward pass and <b>cross-entropy loss</b> (lesson 12: minus the log of the probability given to the right digit).</li>
<li><code>loss.backward()</code>: backpropagation fills every weight's <code>.grad</code>.</li>
<li><code>opt.step()</code>: the optimiser changes the weights using those gradients.</li>
</ol>
<p>One useful number before anything else: a 10-class model that guesses uniformly has loss ln 10 = <b>2.303</b>. Any run whose loss sits near 2.30 has learned nothing. That is what plain SGD showed for ten epochs, and what the 1.0 learning rate ended at (2.366).</p>
<h4>The three optimisers</h4>
<p>Write g for the gradient of the loss for one weight w on this mini-batch, and η (eta) for the <b>learning rate</b>, the step size.</p>
<div class="formula">SGD:       w ← w − η·g<br>Momentum:  v ← 0.9·v + g ;  w ← w − η·v<br>Adam:      m ← 0.9·m + 0.1·g ;  s ← 0.999·s + 0.001·g² ;  w ← w − η · m̂ / (√ŝ + 10⁻⁸)</div>
<p><b>Momentum</b> keeps a running direction v. If the gradient points the same way step after step, v grows towards g / (1 − 0.9) = 10·g, so the effective step is ten times larger along consistent directions, while zig-zag components cancel. That is why it beat plain SGD at the same η of 0.01: 97.1% against 65.3%.</p>
<p><b>Adam</b> keeps two running averages per weight: m (the direction, like momentum) and s (the average squared gradient). Dividing by √s gives every weight its own step size: weights with small, steady gradients take bigger steps, and noisy ones take smaller steps. The hats mean a small <b>bias correction</b> for the first steps (m̂ = m / (1 − 0.9ᵗ) at step t), because m and s start at zero.</p>
<h4>The learning rate</h4>
<div class="tbl"><table><thead><tr><th>Adam learning rate (20 epochs)</th><th>final training loss</th><th>validation accuracy</th><th>what happened</th></tr></thead><tbody>
<tr><td>0.00001</td><td>2.236</td><td>42.2%</td><td>steps too small: barely left 2.303</td></tr>
<tr><td>0.001</td><td>0.023</td><td>96.4%</td><td>right</td></tr>
<tr><td>0.1</td><td>1.070</td><td>55.3%</td><td>overshoots, best epoch 19 of 20, noisy</td></tr>
<tr><td>1.0</td><td>2.366</td><td>10.0%</td><td>so big the weights land anywhere: chance</td></tr>
</tbody></table></div>
<h4>Batch size</h4>
<p>Adam at 0.001 for 15 epochs (real run). Batches of 8 images: 2,535 updates, 1.74 s, 95.1%. Batches of 64: 330 updates, 0.22 s, 96.2%. Batches of 512: only 45 updates, 0.06 s, 86.7%. A bigger batch gives a less noisy gradient and uses the hardware better (8 times faster per epoch here), but over a fixed number of epochs it makes far fewer updates. A common rule when you raise the batch size: raise the learning rate roughly in proportion, then re-check.</p>`,
      deep: `<h4>Initialisation: why weights must start at the right size</h4>
<p>For a ReLU layer with n inputs and weights of variance σ², the average squared output is about n·σ²/2 times the average squared input (ReLU zeroes half of it). Over many layers that factor compounds.</p>
<div class="formula">growth per layer ≈ √(n·σ² / 2)<br>σ = 0.0001, n = 128: √(128 × 10⁻⁸ / 2) = 0.0008  (shrinks about 1,250× per layer)<br>σ = 3.0,    n = 128: √(128 × 9 / 2)   = 24     (grows 24× per layer)<br>He initialisation: σ² = 2 / n keeps the factor at 1</div>
<p>The real run matches the arithmetic. With σ = 0.0001 the spread of the ReLU outputs goes 2.4e-4, 1.9e-7, … 7.7e-20 by layer 6 (each step about 0.0008×), and the first layer's gradient norm is 6e-17: a <b>vanishing gradient</b>. Loss stays at 2.3025 and accuracy at 10.0%. With σ = 3.0 the spread goes 7.09, 170, 3,880 (about 24× per layer) up to 56 million, the first-layer gradient norm is 5.2 million (an <b>exploding gradient</b>), and the final validation loss is 718,330. PyTorch's default for <code>nn.Linear</code> draws weights uniformly in ±1/√n, a bit smaller than He initialisation: the spread drifts from 0.156 to 0.033, then holds. Close enough: 93.8%.</p>
<p>An extra real run added <b>gradient clipping</b> (shrink the gradient whenever its norm exceeds 1.0) to the exploding net: still 86.0%, loss still above 600,000. Clipping limits each step; it does not fix huge activations. Fix the initialisation, or normalise.</p>
<h4>Batch norm</h4>
<div class="formula">x̂ = (x − mean_batch) / √(var_batch + ε) ;  y = γ·x̂ + β   (γ, β learned per unit)</div>
<p>Each layer's outputs are re-centred and re-scaled over the batch, so the next layer always sees inputs of a sensible size. On the 6-layer net with plain SGD at 0.05: 10.0% without, 88.7% with. At inference the layer uses running averages saved during training, which is why <code>model.eval()</code> matters. Transformers use <b>layer norm</b> instead: the same idea, computed over the features of one example rather than over the batch.</p>
<h4>Dropout, weight decay and schedules</h4>
<p><b>Dropout</b> zeroes each unit with probability p during training and scales the survivors by 1/(1 − p), so no unit can rely on one partner. On 200 images it moved the best validation loss from epoch 15 to epoch 63 and raised accuracy from 92.2% to 94.0%. <b>Weight decay</b> shrinks weights a little each step (L2 regularisation from lesson 5; AdamW applies it correctly with Adam). On the same 200 images (extra real run), weight decay 1.0 cut the final validation loss from 0.428 to 0.294; accuracy 91.8%. A <b>learning-rate schedule</b> changes η during training. A cosine schedule (η falls smoothly to 0) rescued the too-big rate: Adam at 0.1 went from 55.3% to 78.4% in an extra real run. Large models add <b>warm-up</b>: rising η for the first few hundred steps.</p>
<p><b>Interviewers probe:</b> a loss stuck at ln(classes); momentum versus Adam; batch norm in train versus eval mode; vanishing gradients and their fixes (init, ReLU, normalisation, residual connections).</p>`,
      code: [
        { t: "Training loop, three optimisers and a learning-rate sweep (real run, CPU, about 15 s)", lang: "Python", src: String.raw`import numpy as np, torch, torch.nn as nn
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

torch.set_num_threads(4)
dg = load_digits()                                   # 1,797 real 8x8 handwritten digits
Xtr, Xva, ytr, yva = train_test_split(dg.data / 16.0, dg.target, test_size=0.25, random_state=0, stratify=dg.target)
Xt, Yt = torch.tensor(Xtr, dtype=torch.float32), torch.tensor(ytr)
Xv, Yv = torch.tensor(Xva, dtype=torch.float32), torch.tensor(yva)

def mlp(width=128, depth=3):                         # 64 -> 128 -> 128 -> 128 -> 10
    layers, d_in = [], 64
    for _ in range(depth):
        layers += [nn.Linear(d_in, width), nn.ReLU()]; d_in = width
    return nn.Sequential(*layers, nn.Linear(d_in, 10))

def train(model, opt, epochs, bs=32):
    lossf, curve = nn.CrossEntropyLoss(), []
    for ep in range(epochs):
        model.train(); perm = torch.randperm(len(Xt))
        for s in range(0, len(perm), bs):            # one mini-batch = one update
            bi = perm[s:s + bs]
            opt.zero_grad()                          # 1. clear old gradients
            loss = lossf(model(Xt[bi]), Yt[bi])      # 2. forward pass + loss
            loss.backward()                          # 3. backprop: fill .grad
            opt.step()                               # 4. update the weights
        model.eval()
        with torch.no_grad():
            curve.append(((model(Xv).argmax(1) == Yv).float().mean().item(), lossf(model(Xt), Yt).item()))
    return curve

print("weights:", sum(p.numel() for p in mlp().parameters()))
make = {"sgd lr=0.01":      lambda p: torch.optim.SGD(p, lr=0.01),
        "momentum lr=0.01": lambda p: torch.optim.SGD(p, lr=0.01, momentum=0.9),
        "adam lr=0.001":    lambda p: torch.optim.Adam(p, lr=0.001)}
for name, f in make.items():
    torch.manual_seed(0); m = mlp(); torch.manual_seed(0)
    c = train(m, f(m.parameters()), epochs=30)
    print(f"{name:17s} val acc epoch 5 {c[4][0]:.3f}  epoch 30 {c[-1][0]:.3f}  train loss {c[-1][1]:.4f}")
for lr in (1e-5, 1e-3, 1e-1, 1.0):                   # Adam, 20 epochs, four learning rates
    torch.manual_seed(0); m = mlp(); torch.manual_seed(0)
    c = train(m, torch.optim.Adam(m.parameters(), lr=lr), epochs=20)
    print(f"adam lr={lr:<7g} val acc {c[-1][0]:.3f}  train loss {c[-1][1]:.4f}")

# Real output of this script:
# weights: 42634
# sgd lr=0.01       val acc epoch 5 0.127  epoch 30 0.653  train loss 1.6901
# momentum lr=0.01  val acc epoch 5 0.802  epoch 30 0.971  train loss 0.0228
# adam lr=0.001     val acc epoch 5 0.940  epoch 30 0.969  train loss 0.0087
# adam lr=1e-05   val acc 0.422  train loss 2.2359
# adam lr=0.001   val acc 0.964  train loss 0.0228
# adam lr=0.1     val acc 0.553  train loss 1.0697
# adam lr=1       val acc 0.100  train loss 2.3660` },
        { t: "Diagnosing vanishing and exploding signals at initialisation (real run)", lang: "Python", src: String.raw`import torch, torch.nn as nn
from sklearn.datasets import load_digits

X = torch.tensor(load_digits().data[:256] / 16.0, dtype=torch.float32)
y = torch.tensor(load_digits().target[:256])

def deep_mlp(init_std=None, depth=6, width=128, bn=False):
    layers, d_in = [], 64
    for _ in range(depth):
        lin = nn.Linear(d_in, width)
        if init_std is not None:                     # override PyTorch's default init
            nn.init.normal_(lin.weight, 0, init_std); nn.init.zeros_(lin.bias)
        layers += [lin] + ([nn.BatchNorm1d(width)] if bn else []) + [nn.ReLU()]; d_in = width
    return nn.Sequential(*layers, nn.Linear(d_in, 10))

for std in (1e-4, None, 3.0):
    torch.manual_seed(0); m = deep_mlp(std); h, spread = X, []
    for layer in m:                                  # walk the layers, record the spread of each ReLU output
        h = layer(h)
        if isinstance(layer, nn.ReLU): spread.append(f"{h.std().item():.2g}")
    nn.CrossEntropyLoss()(m(X), y).backward()
    print(f"init {str(std):5s} ReLU std by layer: {' '.join(spread)}  first-layer grad norm {m[0].weight.grad.norm().item():.2g}")

# Real output of this script:
# init 0.0001 ReLU std by layer: 0.00023 1.9e-07 1.4e-10 1.2e-13 1.1e-16 7.5e-20  first-layer grad norm 7e-17
# init None  ReLU std by layer: 0.16 0.067 0.042 0.032 0.034 0.033  first-layer grad norm 0.0036
# init 3.0   ReLU std by layer: 7 1.7e+02 3.9e+03 1e+05 2.6e+06 5.5e+07  first-layer grad norm 5.3e+06` }
      ],
      prod: `<p><b>Where this shows up at work.</b> Fine-tuning a model (AI Module 9), training a reranker or a small classifier, or debugging someone else's training job. The settings in this lesson are the first things you check.</p>
<ul>
<li><b>Start from a known recipe.</b> Adam or AdamW at about 1e-3 for small networks, lower (1e-4 to 1e-5) for fine-tuning pretrained models; default initialisation; batch 32 to 256; normalisation layers in deep networks.</li>
<li><b>Debug in this order.</b> First, overfit one small batch: if training loss cannot reach near 0 on 32 examples, there is a bug. Second, check that the first-step loss is about ln(number of classes). Third, sweep the learning rate by factors of 10. Only then change the architecture.</li>
<li><b>Watch both curves.</b> Log training and validation loss every epoch. Keep the checkpoint with the best validation loss (early stopping, lesson 5); the dropout run's best epoch was 15 without dropout, not the last.</li>
<li><b>Classic bugs.</b> Forgetting <code>model.eval()</code> (dropout and batch norm stay in training mode at inference), forgetting <code>zero_grad()</code>, a learning rate copied from a different batch size, and NaN losses from a rate that is too high.</li>
<li><b>Seeds and variance.</b> Set seeds, and compare settings over more than one seed before you believe a gap of one point.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "Training a deep net is mostly the recipe. On a 42,000-weight digits MLP, plain SGD at 0.01 reached 65% in 30 epochs and momentum 97%, while Adam was at 94% after only five. The learning rate mattered even more: 1e-3 gave 96%, 1.0 gave chance. With a bad initialisation, a 6-layer net's signal vanished to 1e-20 or exploded to 1e7. When a loss is stuck at ln(10) = 2.30, I check the learning rate, the initialisation and normalisation, in that order."</div>
<p><b>Next:</b> every network so far has read the 64 pixels as an unordered list. Lesson 14 gives the network the shape of its input: convolutions for images, recurrence for sequences.</p>`,
      quiz: [
        { q: "A 10-class classifier's training loss sits at 2.30 for many epochs. What does that number tell you?", o: ["The model is about 23% accurate", "It equals ln 10: the model gives every class the same probability, so it has learned nothing yet", "The learning rate is exactly right but needs more epochs", "Cross-entropy cannot go below 2.30 for 10 classes"], a: 1, why: "Cross-entropy for a uniform guess over 10 classes is −ln(1/10) = 2.303. Plain SGD sat there for ten epochs and the 1.0 learning rate ended at 2.366. A well-trained model gets close to 0 (Adam: 0.009)." },
        { q: "In the real run, Adam at learning rate 1.0 ended at 10.0% accuracy, while Adam at 0.001 reached 96.4%. What should you change first when training diverges like this?", o: ["Switch to a deeper network", "Lower the learning rate by a factor of 10 and try again", "Remove the validation set", "Add more dropout"], a: 1, why: "A step size far too big makes every update overshoot, so the weights land anywhere. Sweeping the learning rate by factors of 10 is the first fix; architecture changes come later." },
        { q: "Why did weights drawn from N(0, 3.0) make a 6-layer ReLU network explode, and what fixes it?", o: ["ReLU cannot handle negative weights; switch to sigmoid", "Each layer multiplies the signal by about √(128 × 9 / 2) = 24, so six layers grow it to millions; use He-style initialisation (variance 2/n) or normalisation", "Gradient clipping at 1.0 fixes it completely", "The batch size was too small"], a: 1, why: "The spread grew 7.09 → 170 → 3,880 → … 56 million, about 24× per layer. Clipping only limits the step size (the extra run stayed at 86% with a loss above 600,000). Initialisation with variance 2/n, or batch norm, keeps each layer's output at a steady size." }
      ]
    },
{
      t: "CNNs and sequence models: building the shape of the data into the network",
      zero: `<p>In the last lesson every network read a digit as a flat list of 64 numbers. It never knew that pixel 10 sits next to pixel 11. Two models, the same 1,347 training digits, a real run:</p>
<div class="tbl"><table><thead><tr><th>model</th><th>weights</th><th>test accuracy (450 digits)</th><th>same digits moved 1 pixel right</th></tr></thead><tbody>
<tr><td>plain network (MLP) 64 → 64 → 10</td><td>4,810</td><td>96.9%</td><td>43.6%</td></tr>
<tr><td>convolutional network (CNN)</td><td>6,090</td><td><b>98.0%</b></td><td><b>61.8%</b></td></tr>
</tbody></table></div>
<p>Moving a digit one pixel changes 39 of its 64 numbers. To a person it is the same "2". The plain network's accuracy halves. The CNN, which scans 3×3 patches anywhere, holds up better.</p>
<p>Order matters in sequences too. Take a fan's last 20 results, synthetic data generated for the course with a known hidden rule: <b>is there an unbeaten run of 5 or more?</b> These two real sequences have exactly the same counts (6 wins, 4 draws, 10 losses):</p>
<div class="worked"><b>A</b> <code>D L D D D W W L W W L L L L L W L W L L</code> → yes (D D D W W)<br><b>B</b> <code>D L W D L L D L L W D L L W L W L W L W</code> → no (longest run 2)</div>
<p>A model that only sees the counts scores 78.3% (always answering "yes" scores 71.7%). A <b>GRU</b>, a network that reads the results one by one and keeps a memory, scores 100.0%. This lesson explains both ideas, <b>convolutions</b> and <b>recurrence</b>, and how they lead to attention.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 518" role="img" aria-label="A real handwritten digit as numbers, a 3x3 kernel slid over it, max pooling, the CNN layers with weight counts, the 1-pixel shift test, and two real match sequences with the same counts but different answers"><g data-s="1"><text class="t-b" x="20" y="26">a test digit: 2</text><text class="t-s" x="20" y="40">64 pixels, ink from 0 to 16</text><rect class="bar-m" x="20" y="48" width="20" height="20" rx="0"/><text class="t-m" x="30" y="62" text-anchor="middle">0</text><rect class="bar-m" x="40" y="48" width="20" height="20" rx="0"/><text class="t-m" x="50" y="62" text-anchor="middle">0</text><rect class="bar-m" x="60" y="48" width="20" height="20" rx="0"/><rect class="bar-ai" x="60" y="48" width="20" height="20" rx="0" opacity="0.33"/><text class="t-m" x="70" y="62" text-anchor="middle">7</text><rect class="bar-m" x="80" y="48" width="20" height="20" rx="0"/><rect class="bar-ai" x="80" y="48" width="20" height="20" rx="0" opacity="0.75"/><text class="t-m" x="90" y="62" text-anchor="middle">16</text><rect class="bar-m" x="100" y="48" width="20" height="20" rx="0"/><rect class="bar-ai" x="100" y="48" width="20" height="20" rx="0" opacity="0.66"/><text class="t-m" x="110" y="62" text-anchor="middle">14</text><rect class="bar-m" x="120" y="48" width="20" height="20" rx="0"/><rect class="bar-ai" x="120" y="48" width="20" height="20" rx="0" opacity="0.14"/><text class="t-m" x="130" y="62" text-anchor="middle">3</text><rect class="bar-m" x="140" y="48" width="20" height="20" rx="0"/><text class="t-m" x="150" y="62" text-anchor="middle">0</text><rect class="bar-m" x="160" y="48" width="20" height="20" rx="0"/><text class="t-m" x="170" y="62" text-anchor="middle">0</text><rect class="bar-m" x="20" y="68" width="20" height="20" rx="0"/><text class="t-m" x="30" y="82" text-anchor="middle">0</text><rect class="bar-m" x="40" y="68" width="20" height="20" rx="0"/><text class="t-m" x="50" y="82" text-anchor="middle">0</text><rect class="bar-m" x="60" y="68" width="20" height="20" rx="0"/><rect class="bar-ai" x="60" y="68" width="20" height="20" rx="0" opacity="0.42"/><text class="t-m" x="70" y="82" text-anchor="middle">9</text><rect class="bar-m" x="80" y="68" width="20" height="20" rx="0"/><rect class="bar-ai" x="80" y="68" width="20" height="20" rx="0" opacity="0.66"/><text class="t-m" x="90" y="82" text-anchor="middle">14</text><rect class="bar-m" x="100" y="68" width="20" height="20" rx="0"/><rect class="bar-ai" x="100" y="68" width="20" height="20" rx="0" opacity="0.52"/><text class="t-m" x="110" y="82" text-anchor="middle">11</text><rect class="bar-m" x="120" y="68" width="20" height="20" rx="0"/><rect class="bar-ai" x="120" y="68" width="20" height="20" rx="0" opacity="0.70"/><text class="t-m" x="130" y="82" text-anchor="middle">15</text><rect class="bar-m" x="140" y="68" width="20" height="20" rx="0"/><text class="t-m" x="150" y="82" text-anchor="middle">0</text><rect class="bar-m" x="160" y="68" width="20" height="20" rx="0"/><text class="t-m" x="170" y="82" text-anchor="middle">0</text><rect class="bar-m" x="20" y="88" width="20" height="20" rx="0"/><text class="t-m" x="30" y="102" text-anchor="middle">0</text><rect class="bar-m" x="40" y="88" width="20" height="20" rx="0"/><text class="t-m" x="50" y="102" text-anchor="middle">0</text><rect class="bar-m" x="60" y="88" width="20" height="20" rx="0"/><rect class="bar-ai" x="60" y="88" width="20" height="20" rx="0" opacity="0.05"/><text class="t-m" x="70" y="102" text-anchor="middle">1</text><rect class="bar-m" x="80" y="88" width="20" height="20" rx="0"/><rect class="bar-ai" x="80" y="88" width="20" height="20" rx="0" opacity="0.23"/><text class="t-m" x="90" y="102" text-anchor="middle">5</text><rect class="bar-m" x="100" y="88" width="20" height="20" rx="0"/><text class="t-m" x="110" y="102" text-anchor="middle">0</text><rect class="bar-m" x="120" y="88" width="20" height="20" rx="0"/><rect class="bar-ai" x="120" y="88" width="20" height="20" rx="0" opacity="0.70"/><text class="t-m" x="130" y="102" text-anchor="middle">15</text><rect class="bar-m" x="140" y="88" width="20" height="20" rx="0"/><rect class="bar-ai" x="140" y="88" width="20" height="20" rx="0" opacity="0.23"/><text class="t-m" x="150" y="102" text-anchor="middle">5</text><rect class="bar-m" x="160" y="88" width="20" height="20" rx="0"/><text class="t-m" x="170" y="102" text-anchor="middle">0</text><rect class="bar-m" x="20" y="108" width="20" height="20" rx="0"/><text class="t-m" x="30" y="122" text-anchor="middle">0</text><rect class="bar-m" x="40" y="108" width="20" height="20" rx="0"/><text class="t-m" x="50" y="122" text-anchor="middle">0</text><rect class="bar-m" x="60" y="108" width="20" height="20" rx="0"/><text class="t-m" x="70" y="122" text-anchor="middle">0</text><rect class="bar-m" x="80" y="108" width="20" height="20" rx="0"/><text class="t-m" x="90" y="122" text-anchor="middle">0</text><rect class="bar-m" x="100" y="108" width="20" height="20" rx="0"/><text class="t-m" x="110" y="122" text-anchor="middle">0</text><rect class="bar-m" x="120" y="108" width="20" height="20" rx="0"/><rect class="bar-ai" x="120" y="108" width="20" height="20" rx="0" opacity="0.75"/><text class="t-m" x="130" y="122" text-anchor="middle">16</text><rect class="bar-m" x="140" y="108" width="20" height="20" rx="0"/><rect class="bar-ai" x="140" y="108" width="20" height="20" rx="0" opacity="0.23"/><text class="t-m" x="150" y="122" text-anchor="middle">5</text><rect class="bar-m" x="160" y="108" width="20" height="20" rx="0"/><text class="t-m" x="170" y="122" text-anchor="middle">0</text><rect class="bar-m" x="20" y="128" width="20" height="20" rx="0"/><text class="t-m" x="30" y="142" text-anchor="middle">0</text><rect class="bar-m" x="40" y="128" width="20" height="20" rx="0"/><text class="t-m" x="50" y="142" text-anchor="middle">0</text><rect class="bar-m" x="60" y="128" width="20" height="20" rx="0"/><text class="t-m" x="70" y="142" text-anchor="middle">0</text><rect class="bar-m" x="80" y="128" width="20" height="20" rx="0"/><text class="t-m" x="90" y="142" text-anchor="middle">0</text><rect class="bar-m" x="100" y="128" width="20" height="20" rx="0"/><rect class="bar-ai" x="100" y="128" width="20" height="20" rx="0" opacity="0.14"/><text class="t-m" x="110" y="142" text-anchor="middle">3</text><rect class="bar-m" x="120" y="128" width="20" height="20" rx="0"/><rect class="bar-ai" x="120" y="128" width="20" height="20" rx="0" opacity="0.75"/><text class="t-m" x="130" y="142" text-anchor="middle">16</text><rect class="bar-m" x="140" y="128" width="20" height="20" rx="0"/><rect class="bar-ai" x="140" y="128" width="20" height="20" rx="0" opacity="0.19"/><text class="t-m" x="150" y="142" text-anchor="middle">4</text><rect class="bar-m" x="160" y="128" width="20" height="20" rx="0"/><text class="t-m" x="170" y="142" text-anchor="middle">0</text><rect class="bar-m" x="20" y="148" width="20" height="20" rx="0"/><text class="t-m" x="30" y="162" text-anchor="middle">0</text><rect class="bar-m" x="40" y="148" width="20" height="20" rx="0"/><text class="t-m" x="50" y="162" text-anchor="middle">0</text><rect class="bar-m" x="60" y="148" width="20" height="20" rx="0"/><text class="t-m" x="70" y="162" text-anchor="middle">0</text><rect class="bar-m" x="80" y="148" width="20" height="20" rx="0"/><rect class="bar-ai" x="80" y="148" width="20" height="20" rx="0" opacity="0.05"/><text class="t-m" x="90" y="162" text-anchor="middle">1</text><rect class="bar-m" x="100" y="148" width="20" height="20" rx="0"/><rect class="bar-ai" x="100" y="148" width="20" height="20" rx="0" opacity="0.56"/><text class="t-m" x="110" y="162" text-anchor="middle">12</text><rect class="bar-m" x="120" y="148" width="20" height="20" rx="0"/><rect class="bar-ai" x="120" y="148" width="20" height="20" rx="0" opacity="0.66"/><text class="t-m" x="130" y="162" text-anchor="middle">14</text><rect class="bar-m" x="140" y="148" width="20" height="20" rx="0"/><rect class="bar-ai" x="140" y="148" width="20" height="20" rx="0" opacity="0.05"/><text class="t-m" x="150" y="162" text-anchor="middle">1</text><rect class="bar-m" x="160" y="148" width="20" height="20" rx="0"/><text class="t-m" x="170" y="162" text-anchor="middle">0</text><rect class="bar-m" x="20" y="168" width="20" height="20" rx="0"/><text class="t-m" x="30" y="182" text-anchor="middle">0</text><rect class="bar-m" x="40" y="168" width="20" height="20" rx="0"/><text class="t-m" x="50" y="182" text-anchor="middle">0</text><rect class="bar-m" x="60" y="168" width="20" height="20" rx="0"/><rect class="bar-ai" x="60" y="168" width="20" height="20" rx="0" opacity="0.23"/><text class="t-m" x="70" y="182" text-anchor="middle">5</text><rect class="bar-m" x="80" y="168" width="20" height="20" rx="0"/><rect class="bar-ai" x="80" y="168" width="20" height="20" rx="0" opacity="0.56"/><text class="t-m" x="90" y="182" text-anchor="middle">12</text><rect class="bar-m" x="100" y="168" width="20" height="20" rx="0"/><rect class="bar-ai" x="100" y="168" width="20" height="20" rx="0" opacity="0.75"/><text class="t-m" x="110" y="182" text-anchor="middle">16</text><rect class="bar-m" x="120" y="168" width="20" height="20" rx="0"/><rect class="bar-ai" x="120" y="168" width="20" height="20" rx="0" opacity="0.75"/><text class="t-m" x="130" y="182" text-anchor="middle">16</text><rect class="bar-m" x="140" y="168" width="20" height="20" rx="0"/><rect class="bar-ai" x="140" y="168" width="20" height="20" rx="0" opacity="0.66"/><text class="t-m" x="150" y="182" text-anchor="middle">14</text><rect class="bar-m" x="160" y="168" width="20" height="20" rx="0"/><rect class="bar-ai" x="160" y="168" width="20" height="20" rx="0" opacity="0.05"/><text class="t-m" x="170" y="182" text-anchor="middle">1</text><rect class="bar-m" x="20" y="188" width="20" height="20" rx="0"/><text class="t-m" x="30" y="202" text-anchor="middle">0</text><rect class="bar-m" x="40" y="188" width="20" height="20" rx="0"/><text class="t-m" x="50" y="202" text-anchor="middle">0</text><rect class="bar-m" x="60" y="188" width="20" height="20" rx="0"/><rect class="bar-ai" x="60" y="188" width="20" height="20" rx="0" opacity="0.38"/><text class="t-m" x="70" y="202" text-anchor="middle">8</text><rect class="bar-m" x="80" y="188" width="20" height="20" rx="0"/><rect class="bar-ai" x="80" y="188" width="20" height="20" rx="0" opacity="0.75"/><text class="t-m" x="90" y="202" text-anchor="middle">16</text><rect class="bar-m" x="100" y="188" width="20" height="20" rx="0"/><rect class="bar-ai" x="100" y="188" width="20" height="20" rx="0" opacity="0.66"/><text class="t-m" x="110" y="202" text-anchor="middle">14</text><rect class="bar-m" x="120" y="188" width="20" height="20" rx="0"/><rect class="bar-ai" x="120" y="188" width="20" height="20" rx="0" opacity="0.47"/><text class="t-m" x="130" y="202" text-anchor="middle">10</text><rect class="bar-m" x="140" y="188" width="20" height="20" rx="0"/><rect class="bar-ai" x="140" y="188" width="20" height="20" rx="0" opacity="0.61"/><text class="t-m" x="150" y="202" text-anchor="middle">13</text><rect class="bar-m" x="160" y="188" width="20" height="20" rx="0"/><rect class="bar-ai" x="160" y="188" width="20" height="20" rx="0" opacity="0.14"/><text class="t-m" x="170" y="202" text-anchor="middle">3</text></g><g data-s="2"><rect class="ln ln-ok" x="80" y="88" width="60" height="60" rx="2"/><text class="t-b" x="200" y="26">3×3 kernel</text><text class="t-s" x="200" y="40">(hand-made)</text><rect class="bar-m" x="206" y="56" width="20" height="20" rx="0"/><rect class="bar-warn" x="206" y="56" width="20" height="20" rx="0" opacity="0.50"/><text class="t-m" x="216" y="70" text-anchor="middle">-1</text><rect class="bar-m" x="226" y="56" width="20" height="20" rx="0"/><text class="t-m" x="236" y="70" text-anchor="middle">0</text><rect class="bar-m" x="246" y="56" width="20" height="20" rx="0"/><rect class="bar-ok" x="246" y="56" width="20" height="20" rx="0" opacity="0.50"/><text class="t-m" x="256" y="70" text-anchor="middle">1</text><rect class="bar-m" x="206" y="76" width="20" height="20" rx="0"/><rect class="bar-warn" x="206" y="76" width="20" height="20" rx="0" opacity="0.50"/><text class="t-m" x="216" y="90" text-anchor="middle">-1</text><rect class="bar-m" x="226" y="76" width="20" height="20" rx="0"/><text class="t-m" x="236" y="90" text-anchor="middle">0</text><rect class="bar-m" x="246" y="76" width="20" height="20" rx="0"/><rect class="bar-ok" x="246" y="76" width="20" height="20" rx="0" opacity="0.50"/><text class="t-m" x="256" y="90" text-anchor="middle">1</text><rect class="bar-m" x="206" y="96" width="20" height="20" rx="0"/><rect class="bar-warn" x="206" y="96" width="20" height="20" rx="0" opacity="0.50"/><text class="t-m" x="216" y="110" text-anchor="middle">-1</text><rect class="bar-m" x="226" y="96" width="20" height="20" rx="0"/><text class="t-m" x="236" y="110" text-anchor="middle">0</text><rect class="bar-m" x="246" y="96" width="20" height="20" rx="0"/><rect class="bar-ok" x="246" y="96" width="20" height="20" rx="0" opacity="0.50"/><text class="t-m" x="256" y="110" text-anchor="middle">1</text><path class="ar" d="M144 118 L 300 168"/><text class="t-s" x="236" y="178" text-anchor="middle">slide over</text><text class="t-s" x="236" y="190" text-anchor="middle">every position</text><text class="t-b" x="300" y="26">feature map, 8×8</text><text class="t-s" x="300" y="40">right column 47 − left column 5 = 42</text><rect class="bar-m" x="300" y="48" width="22" height="21" rx="0"/><text class="t-m" x="311" y="62.5" text-anchor="middle">0</text><rect class="bar-m" x="322" y="48" width="22" height="21" rx="0"/><rect class="bar-ok" x="322" y="48" width="22" height="21" rx="0" opacity="0.24"/><text class="t-m" x="333" y="62.5" text-anchor="middle">16</text><rect class="bar-m" x="344" y="48" width="22" height="21" rx="0"/><rect class="bar-ok" x="344" y="48" width="22" height="21" rx="0" opacity="0.45"/><text class="t-m" x="355" y="62.5" text-anchor="middle">30</text><rect class="bar-m" x="366" y="48" width="22" height="21" rx="0"/><rect class="bar-ok" x="366" y="48" width="22" height="21" rx="0" opacity="0.13"/><text class="t-m" x="377" y="62.5" text-anchor="middle">9</text><rect class="bar-m" x="388" y="48" width="22" height="21" rx="0"/><rect class="bar-warn" x="388" y="48" width="22" height="21" rx="0" opacity="0.13"/><text class="t-m" x="399" y="62.5" text-anchor="middle">-12</text><rect class="bar-m" x="410" y="48" width="22" height="21" rx="0"/><rect class="bar-warn" x="410" y="48" width="22" height="21" rx="0" opacity="0.27"/><text class="t-m" x="421" y="62.5" text-anchor="middle">-25</text><rect class="bar-m" x="432" y="48" width="22" height="21" rx="0"/><rect class="bar-warn" x="432" y="48" width="22" height="21" rx="0" opacity="0.19"/><text class="t-m" x="443" y="62.5" text-anchor="middle">-18</text><rect class="bar-m" x="454" y="48" width="22" height="21" rx="0"/><text class="t-m" x="465" y="62.5" text-anchor="middle">0</text><rect class="bar-m" x="300" y="69" width="22" height="21" rx="0"/><text class="t-m" x="311" y="83.5" text-anchor="middle">0</text><rect class="bar-m" x="322" y="69" width="22" height="21" rx="0"/><rect class="bar-ok" x="322" y="69" width="22" height="21" rx="0" opacity="0.25"/><text class="t-m" x="333" y="83.5" text-anchor="middle">17</text><rect class="bar-m" x="344" y="69" width="22" height="21" rx="0"/><rect class="bar-ok" x="344" y="69" width="22" height="21" rx="0" opacity="0.52"/><text class="t-m" x="355" y="83.5" text-anchor="middle">35</text><rect class="bar-m" x="366" y="69" width="22" height="21" rx="0"/><rect class="bar-ok" x="366" y="69" width="22" height="21" rx="0" opacity="0.12"/><text class="t-m" x="377" y="83.5" text-anchor="middle">8</text><rect class="bar-m" x="388" y="69" width="22" height="21" rx="0"/><rect class="bar-warn" x="388" y="69" width="22" height="21" rx="0" opacity="0.02"/><text class="t-m" x="399" y="83.5" text-anchor="middle">-2</text><rect class="bar-m" x="410" y="69" width="22" height="21" rx="0"/><rect class="bar-warn" x="410" y="69" width="22" height="21" rx="0" opacity="0.21"/><text class="t-m" x="421" y="83.5" text-anchor="middle">-20</text><rect class="bar-m" x="432" y="69" width="22" height="21" rx="0"/><rect class="bar-warn" x="432" y="69" width="22" height="21" rx="0" opacity="0.35"/><text class="t-m" x="443" y="83.5" text-anchor="middle">-33</text><rect class="bar-m" x="454" y="69" width="22" height="21" rx="0"/><rect class="bar-warn" x="454" y="69" width="22" height="21" rx="0" opacity="0.05"/><text class="t-m" x="465" y="83.5" text-anchor="middle">-5</text><rect class="bar-m" x="300" y="90" width="22" height="21" rx="0"/><text class="t-m" x="311" y="104.5" text-anchor="middle">0</text><rect class="bar-m" x="322" y="90" width="22" height="21" rx="0"/><rect class="bar-ok" x="322" y="90" width="22" height="21" rx="0" opacity="0.15"/><text class="t-m" x="333" y="104.5" text-anchor="middle">10</text><rect class="bar-m" x="344" y="90" width="22" height="21" rx="0"/><rect class="bar-ok" x="344" y="90" width="22" height="21" rx="0" opacity="0.28"/><text class="t-m" x="355" y="104.5" text-anchor="middle">19</text><rect class="bar-m" x="366" y="90" width="22" height="21" rx="0"/><text class="t-m" x="377" y="104.5" text-anchor="middle">1</text><rect class="bar-m" x="388" y="90" width="22" height="21" rx="0"/><rect class="bar-ok" x="388" y="90" width="22" height="21" rx="0" opacity="0.40"/><text class="t-m" x="399" y="104.5" text-anchor="middle">27</text><rect class="bar-m" x="410" y="90" width="22" height="21" rx="0"/><text class="t-m" x="421" y="104.5" text-anchor="middle">-1</text><rect class="bar-m" x="432" y="90" width="22" height="21" rx="0"/><rect class="bar-warn" x="432" y="90" width="22" height="21" rx="0" opacity="0.49"/><text class="t-m" x="443" y="104.5" text-anchor="middle">-46</text><rect class="bar-m" x="454" y="90" width="22" height="21" rx="0"/><rect class="bar-warn" x="454" y="90" width="22" height="21" rx="0" opacity="0.11"/><text class="t-m" x="465" y="104.5" text-anchor="middle">-10</text><rect class="bar-m" x="300" y="111" width="22" height="21" rx="0"/><text class="t-m" x="311" y="125.5" text-anchor="middle">0</text><rect class="bar-m" x="322" y="111" width="22" height="21" rx="0"/><text class="t-m" x="333" y="125.5" text-anchor="middle">1</text><rect class="bar-m" x="344" y="111" width="22" height="21" rx="0"/><rect class="bar-ok" x="344" y="111" width="22" height="21" rx="0" opacity="0.07"/><text class="t-m" x="355" y="125.5" text-anchor="middle">5</text><rect class="bar-m" x="366" y="111" width="22" height="21" rx="0"/><rect class="bar-ok" x="366" y="111" width="22" height="21" rx="0" opacity="0.03"/><text class="t-m" x="377" y="125.5" text-anchor="middle">2</text><rect class="bar-m" x="388" y="111" width="22" height="21" rx="0"/><rect class="bar-ok" x="388" y="111" width="22" height="21" rx="0" opacity="0.63"/><text class="t-m" x="399" y="125.5" text-anchor="middle">42</text><rect class="bar-m" x="410" y="111" width="22" height="21" rx="0"/><rect class="bar-ok" x="410" y="111" width="22" height="21" rx="0" opacity="0.16"/><text class="t-m" x="421" y="125.5" text-anchor="middle">11</text><rect class="bar-m" x="432" y="111" width="22" height="21" rx="0"/><rect class="bar-warn" x="432" y="111" width="22" height="21" rx="0" opacity="0.50"/><text class="t-m" x="443" y="125.5" text-anchor="middle">-47</text><rect class="bar-m" x="454" y="111" width="22" height="21" rx="0"/><rect class="bar-warn" x="454" y="111" width="22" height="21" rx="0" opacity="0.15"/><text class="t-m" x="465" y="125.5" text-anchor="middle">-14</text><rect class="bar-m" x="300" y="132" width="22" height="21" rx="0"/><text class="t-m" x="311" y="146.5" text-anchor="middle">0</text><rect class="bar-m" x="322" y="132" width="22" height="21" rx="0"/><text class="t-m" x="333" y="146.5" text-anchor="middle">0</text><rect class="bar-m" x="344" y="132" width="22" height="21" rx="0"/><text class="t-m" x="355" y="146.5" text-anchor="middle">1</text><rect class="bar-m" x="366" y="132" width="22" height="21" rx="0"/><rect class="bar-ok" x="366" y="132" width="22" height="21" rx="0" opacity="0.22"/><text class="t-m" x="377" y="146.5" text-anchor="middle">15</text><rect class="bar-m" x="388" y="132" width="22" height="21" rx="0"/><rect class="bar-ok" x="388" y="132" width="22" height="21" rx="0" opacity="0.67"/><text class="t-m" x="399" y="146.5" text-anchor="middle">45</text><rect class="bar-m" x="410" y="132" width="22" height="21" rx="0"/><rect class="bar-warn" x="410" y="132" width="22" height="21" rx="0" opacity="0.05"/><text class="t-m" x="421" y="146.5" text-anchor="middle">-5</text><rect class="bar-m" x="432" y="132" width="22" height="21" rx="0"/><rect class="bar-warn" x="432" y="132" width="22" height="21" rx="0" opacity="0.49"/><text class="t-m" x="443" y="146.5" text-anchor="middle">-46</text><rect class="bar-m" x="454" y="132" width="22" height="21" rx="0"/><rect class="bar-warn" x="454" y="132" width="22" height="21" rx="0" opacity="0.11"/><text class="t-m" x="465" y="146.5" text-anchor="middle">-10</text><rect class="bar-m" x="300" y="153" width="22" height="21" rx="0"/><text class="t-m" x="311" y="167.5" text-anchor="middle">0</text><rect class="bar-m" x="322" y="153" width="22" height="21" rx="0"/><rect class="bar-ok" x="322" y="153" width="22" height="21" rx="0" opacity="0.07"/><text class="t-m" x="333" y="167.5" text-anchor="middle">5</text><rect class="bar-m" x="344" y="153" width="22" height="21" rx="0"/><rect class="bar-ok" x="344" y="153" width="22" height="21" rx="0" opacity="0.19"/><text class="t-m" x="355" y="167.5" text-anchor="middle">13</text><rect class="bar-m" x="366" y="153" width="22" height="21" rx="0"/><rect class="bar-ok" x="366" y="153" width="22" height="21" rx="0" opacity="0.39"/><text class="t-m" x="377" y="167.5" text-anchor="middle">26</text><rect class="bar-m" x="388" y="153" width="22" height="21" rx="0"/><rect class="bar-ok" x="388" y="153" width="22" height="21" rx="0" opacity="0.49"/><text class="t-m" x="399" y="167.5" text-anchor="middle">33</text><rect class="bar-m" x="410" y="153" width="22" height="21" rx="0"/><rect class="bar-warn" x="410" y="153" width="22" height="21" rx="0" opacity="0.13"/><text class="t-m" x="421" y="167.5" text-anchor="middle">-12</text><rect class="bar-m" x="432" y="153" width="22" height="21" rx="0"/><rect class="bar-warn" x="432" y="153" width="22" height="21" rx="0" opacity="0.48"/><text class="t-m" x="443" y="167.5" text-anchor="middle">-45</text><rect class="bar-m" x="454" y="153" width="22" height="21" rx="0"/><rect class="bar-warn" x="454" y="153" width="22" height="21" rx="0" opacity="0.20"/><text class="t-m" x="465" y="167.5" text-anchor="middle">-19</text><rect class="bar-m" x="300" y="174" width="22" height="21" rx="0"/><text class="t-m" x="311" y="188.5" text-anchor="middle">0</text><rect class="bar-m" x="322" y="174" width="22" height="21" rx="0"/><rect class="bar-ok" x="322" y="174" width="22" height="21" rx="0" opacity="0.19"/><text class="t-m" x="333" y="188.5" text-anchor="middle">13</text><rect class="bar-m" x="344" y="174" width="22" height="21" rx="0"/><rect class="bar-ok" x="344" y="174" width="22" height="21" rx="0" opacity="0.43"/><text class="t-m" x="355" y="188.5" text-anchor="middle">29</text><rect class="bar-m" x="366" y="174" width="22" height="21" rx="0"/><rect class="bar-ok" x="366" y="174" width="22" height="21" rx="0" opacity="0.43"/><text class="t-m" x="377" y="188.5" text-anchor="middle">29</text><rect class="bar-m" x="388" y="174" width="22" height="21" rx="0"/><rect class="bar-ok" x="388" y="174" width="22" height="21" rx="0" opacity="0.16"/><text class="t-m" x="399" y="188.5" text-anchor="middle">11</text><rect class="bar-m" x="410" y="174" width="22" height="21" rx="0"/><rect class="bar-warn" x="410" y="174" width="22" height="21" rx="0" opacity="0.15"/><text class="t-m" x="421" y="188.5" text-anchor="middle">-14</text><rect class="bar-m" x="432" y="174" width="22" height="21" rx="0"/><rect class="bar-warn" x="432" y="174" width="22" height="21" rx="0" opacity="0.38"/><text class="t-m" x="443" y="188.5" text-anchor="middle">-36</text><rect class="bar-m" x="454" y="174" width="22" height="21" rx="0"/><rect class="bar-warn" x="454" y="174" width="22" height="21" rx="0" opacity="0.30"/><text class="t-m" x="465" y="188.5" text-anchor="middle">-28</text><rect class="bar-m" x="300" y="195" width="22" height="21" rx="0"/><text class="t-m" x="311" y="209.5" text-anchor="middle">0</text><rect class="bar-m" x="322" y="195" width="22" height="21" rx="0"/><rect class="bar-ok" x="322" y="195" width="22" height="21" rx="0" opacity="0.19"/><text class="t-m" x="333" y="209.5" text-anchor="middle">13</text><rect class="bar-m" x="344" y="195" width="22" height="21" rx="0"/><rect class="bar-ok" x="344" y="195" width="22" height="21" rx="0" opacity="0.42"/><text class="t-m" x="355" y="209.5" text-anchor="middle">28</text><rect class="bar-m" x="366" y="195" width="22" height="21" rx="0"/><rect class="bar-ok" x="366" y="195" width="22" height="21" rx="0" opacity="0.25"/><text class="t-m" x="377" y="209.5" text-anchor="middle">17</text><rect class="bar-m" x="388" y="195" width="22" height="21" rx="0"/><rect class="bar-warn" x="388" y="195" width="22" height="21" rx="0" opacity="0.02"/><text class="t-m" x="399" y="209.5" text-anchor="middle">-2</text><rect class="bar-m" x="410" y="195" width="22" height="21" rx="0"/><rect class="bar-warn" x="410" y="195" width="22" height="21" rx="0" opacity="0.03"/><text class="t-m" x="421" y="209.5" text-anchor="middle">-3</text><rect class="bar-m" x="432" y="195" width="22" height="21" rx="0"/><rect class="bar-warn" x="432" y="195" width="22" height="21" rx="0" opacity="0.23"/><text class="t-m" x="443" y="209.5" text-anchor="middle">-22</text><rect class="bar-m" x="454" y="195" width="22" height="21" rx="0"/><rect class="bar-warn" x="454" y="195" width="22" height="21" rx="0" opacity="0.29"/><text class="t-m" x="465" y="209.5" text-anchor="middle">-27</text><rect class="ln ln-ok" x="388" y="111" width="22" height="21" rx="0"/></g><g data-s="3"><path class="ar" d="M482 132 L 522 132"/><text class="t-b" x="530" y="26">ReLU, then 2×2 max pool</text><text class="t-s" x="530" y="40">keep the biggest of each 2×2</text><rect class="bar-m" x="530" y="60" width="30" height="30" rx="0"/><rect class="bar-ok" x="530" y="60" width="30" height="30" rx="0" opacity="0.25"/><text class="t-m" x="545" y="79" text-anchor="middle">17</text><rect class="bar-m" x="560" y="60" width="30" height="30" rx="0"/><rect class="bar-ok" x="560" y="60" width="30" height="30" rx="0" opacity="0.52"/><text class="t-m" x="575" y="79" text-anchor="middle">35</text><rect class="bar-m" x="590" y="60" width="30" height="30" rx="0"/><text class="t-m" x="605" y="79" text-anchor="middle">0</text><rect class="bar-m" x="620" y="60" width="30" height="30" rx="0"/><text class="t-m" x="635" y="79" text-anchor="middle">0</text><rect class="bar-m" x="530" y="90" width="30" height="30" rx="0"/><rect class="bar-ok" x="530" y="90" width="30" height="30" rx="0" opacity="0.15"/><text class="t-m" x="545" y="109" text-anchor="middle">10</text><rect class="bar-m" x="560" y="90" width="30" height="30" rx="0"/><rect class="bar-ok" x="560" y="90" width="30" height="30" rx="0" opacity="0.28"/><text class="t-m" x="575" y="109" text-anchor="middle">19</text><rect class="bar-m" x="590" y="90" width="30" height="30" rx="0"/><rect class="bar-ok" x="590" y="90" width="30" height="30" rx="0" opacity="0.63"/><text class="t-m" x="605" y="109" text-anchor="middle">42</text><rect class="bar-m" x="620" y="90" width="30" height="30" rx="0"/><text class="t-m" x="635" y="109" text-anchor="middle">0</text><rect class="bar-m" x="530" y="120" width="30" height="30" rx="0"/><rect class="bar-ok" x="530" y="120" width="30" height="30" rx="0" opacity="0.07"/><text class="t-m" x="545" y="139" text-anchor="middle">5</text><rect class="bar-m" x="560" y="120" width="30" height="30" rx="0"/><rect class="bar-ok" x="560" y="120" width="30" height="30" rx="0" opacity="0.39"/><text class="t-m" x="575" y="139" text-anchor="middle">26</text><rect class="bar-m" x="590" y="120" width="30" height="30" rx="0"/><rect class="bar-ok" x="590" y="120" width="30" height="30" rx="0" opacity="0.67"/><text class="t-m" x="605" y="139" text-anchor="middle">45</text><rect class="bar-m" x="620" y="120" width="30" height="30" rx="0"/><text class="t-m" x="635" y="139" text-anchor="middle">0</text><rect class="bar-m" x="530" y="150" width="30" height="30" rx="0"/><rect class="bar-ok" x="530" y="150" width="30" height="30" rx="0" opacity="0.19"/><text class="t-m" x="545" y="169" text-anchor="middle">13</text><rect class="bar-m" x="560" y="150" width="30" height="30" rx="0"/><rect class="bar-ok" x="560" y="150" width="30" height="30" rx="0" opacity="0.43"/><text class="t-m" x="575" y="169" text-anchor="middle">29</text><rect class="bar-m" x="590" y="150" width="30" height="30" rx="0"/><rect class="bar-ok" x="590" y="150" width="30" height="30" rx="0" opacity="0.16"/><text class="t-m" x="605" y="169" text-anchor="middle">11</text><rect class="bar-m" x="620" y="150" width="30" height="30" rx="0"/><text class="t-m" x="635" y="169" text-anchor="middle">0</text><text class="t-n" x="590" y="196" text-anchor="middle">8×8 → 4×4: 42 survives</text></g><g data-s="4"><rect class="n" x="13" y="228" width="104" height="42" rx="8"/><text class="t-b" x="65" y="245" text-anchor="middle">8×8 image</text><text class="t-s" x="65" y="261" text-anchor="middle">1 channel</text><path class="ar" d="M119 249 L129 249"/><rect class="n-ai" x="131" y="228" width="104" height="42" rx="8"/><text class="t-b" x="183" y="245" text-anchor="middle">conv 16 @ 3×3</text><text class="t-s" x="183" y="261" text-anchor="middle">160 weights</text><path class="ar" d="M237 249 L247 249"/><rect class="n" x="249" y="228" width="104" height="42" rx="8"/><text class="t-b" x="301" y="245" text-anchor="middle">max pool</text><text class="t-s" x="301" y="261" text-anchor="middle">16 × 4×4</text><path class="ar" d="M355 249 L365 249"/><rect class="n-ai" x="367" y="228" width="104" height="42" rx="8"/><text class="t-b" x="419" y="245" text-anchor="middle">conv 32 @ 3×3</text><text class="t-s" x="419" y="261" text-anchor="middle">4,640 weights</text><path class="ar" d="M473 249 L483 249"/><rect class="n" x="485" y="228" width="104" height="42" rx="8"/><text class="t-b" x="537" y="245" text-anchor="middle">max pool</text><text class="t-s" x="537" y="261" text-anchor="middle">32 × 2×2</text><path class="ar" d="M591 249 L601 249"/><rect class="n" x="603" y="228" width="104" height="42" rx="8"/><text class="t-b" x="655" y="245" text-anchor="middle">linear → 10</text><text class="t-s" x="655" y="261" text-anchor="middle">1,290 weights</text><text class="t-n" x="360" y="290" text-anchor="middle">CNN 6,090 weights: 98.0% on 450 test images · plain MLP 64→64→10, 4,810 weights: 96.9%</text></g><g data-s="5"><text class="t-b" x="20" y="318">Move every test image 1 pixel right (39 of 64 values change):</text><text class="t" x="430" y="318">CNN</text><rect class="bar-ok" x="464" y="306" width="49.44" height="16" rx="3"/><text class="t-n" x="517.44" y="318">61.8%</text><text class="t" x="575" y="318">MLP</text><rect class="bar-warn" x="609" y="306" width="34.88" height="16" rx="3"/><text class="t-n" x="647.88" y="318">43.6%</text></g><g data-s="6"><text class="t-b" x="20" y="350">Synthetic: 20 match results. Is there an unbeaten run (no L) of 5 or more?</text><text class="t-b" x="30" y="379">A</text><rect class="bar-m" x="50" y="362" width="22" height="24" rx="3" opacity="1"/><text class="t-m" x="61" y="378" text-anchor="middle">D</text><rect class="bar-warn" x="74" y="362" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="85" y="378" text-anchor="middle">L</text><rect class="bar-m" x="98" y="362" width="22" height="24" rx="3" opacity="1"/><text class="t-m" x="109" y="378" text-anchor="middle">D</text><rect class="bar-m" x="122" y="362" width="22" height="24" rx="3" opacity="1"/><text class="t-m" x="133" y="378" text-anchor="middle">D</text><rect class="bar-m" x="146" y="362" width="22" height="24" rx="3" opacity="1"/><text class="t-m" x="157" y="378" text-anchor="middle">D</text><rect class="bar-ok" x="170" y="362" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="181" y="378" text-anchor="middle">W</text><rect class="bar-ok" x="194" y="362" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="205" y="378" text-anchor="middle">W</text><rect class="bar-warn" x="218" y="362" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="229" y="378" text-anchor="middle">L</text><rect class="bar-ok" x="242" y="362" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="253" y="378" text-anchor="middle">W</text><rect class="bar-ok" x="266" y="362" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="277" y="378" text-anchor="middle">W</text><rect class="bar-warn" x="290" y="362" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="301" y="378" text-anchor="middle">L</text><rect class="bar-warn" x="314" y="362" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="325" y="378" text-anchor="middle">L</text><rect class="bar-warn" x="338" y="362" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="349" y="378" text-anchor="middle">L</text><rect class="bar-warn" x="362" y="362" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="373" y="378" text-anchor="middle">L</text><rect class="bar-warn" x="386" y="362" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="397" y="378" text-anchor="middle">L</text><rect class="bar-ok" x="410" y="362" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="421" y="378" text-anchor="middle">W</text><rect class="bar-warn" x="434" y="362" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="445" y="378" text-anchor="middle">L</text><rect class="bar-ok" x="458" y="362" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="469" y="378" text-anchor="middle">W</text><rect class="bar-warn" x="482" y="362" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="493" y="378" text-anchor="middle">L</text><rect class="bar-warn" x="506" y="362" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="517" y="378" text-anchor="middle">L</text><text class="t-n" x="540" y="379">run of 5: yes</text><text class="t-b" x="30" y="411">B</text><rect class="bar-m" x="50" y="394" width="22" height="24" rx="3" opacity="1"/><text class="t-m" x="61" y="410" text-anchor="middle">D</text><rect class="bar-warn" x="74" y="394" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="85" y="410" text-anchor="middle">L</text><rect class="bar-ok" x="98" y="394" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="109" y="410" text-anchor="middle">W</text><rect class="bar-m" x="122" y="394" width="22" height="24" rx="3" opacity="1"/><text class="t-m" x="133" y="410" text-anchor="middle">D</text><rect class="bar-warn" x="146" y="394" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="157" y="410" text-anchor="middle">L</text><rect class="bar-warn" x="170" y="394" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="181" y="410" text-anchor="middle">L</text><rect class="bar-m" x="194" y="394" width="22" height="24" rx="3" opacity="1"/><text class="t-m" x="205" y="410" text-anchor="middle">D</text><rect class="bar-warn" x="218" y="394" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="229" y="410" text-anchor="middle">L</text><rect class="bar-warn" x="242" y="394" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="253" y="410" text-anchor="middle">L</text><rect class="bar-ok" x="266" y="394" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="277" y="410" text-anchor="middle">W</text><rect class="bar-m" x="290" y="394" width="22" height="24" rx="3" opacity="1"/><text class="t-m" x="301" y="410" text-anchor="middle">D</text><rect class="bar-warn" x="314" y="394" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="325" y="410" text-anchor="middle">L</text><rect class="bar-warn" x="338" y="394" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="349" y="410" text-anchor="middle">L</text><rect class="bar-ok" x="362" y="394" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="373" y="410" text-anchor="middle">W</text><rect class="bar-warn" x="386" y="394" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="397" y="410" text-anchor="middle">L</text><rect class="bar-ok" x="410" y="394" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="421" y="410" text-anchor="middle">W</text><rect class="bar-warn" x="434" y="394" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="445" y="410" text-anchor="middle">L</text><rect class="bar-ok" x="458" y="394" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="469" y="410" text-anchor="middle">W</text><rect class="bar-warn" x="482" y="394" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="493" y="410" text-anchor="middle">L</text><rect class="bar-ok" x="506" y="394" width="22" height="24" rx="3" opacity="0.75"/><text class="t-m" x="517" y="410" text-anchor="middle">W</text><text class="t-n" x="540" y="411">longest 2: no</text><rect class="ln ln-ok" x="97" y="359" width="120" height="30" rx="4"/><text class="t-s" x="540" y="440">same counts: 6 W · 4 D · 10 L</text></g><g data-s="7"><text class="t" x="20" y="470">bag of counts + logistic</text><rect class="bar-warn" x="200" y="458" width="117.45" height="16" rx="3"/><text class="t-n" x="323.45" y="471">78.3%</text><text class="t-s" x="420" y="464">always 'yes': 71.7%. Of 24 training rows</text><text class="t-s" x="420" y="477">with A's exact counts, 25% are yes</text></g><g data-s="8"><text class="t" x="20" y="502">GRU reads in order</text><rect class="bar-ok" x="200" y="490" width="150" height="16" rx="3"/><text class="t-n" x="356" y="503">100.0%</text><text class="t-s" x="420" y="503">embed W/D/L → 8 numbers, 32-number memory</text></g></svg>`,
        steps: [
          "A real test digit, a handwritten 2, exactly as the network gets it: 64 numbers from 0 (no ink) to 16 (full ink) on an 8×8 grid.",
          "A convolution slides a small grid of weights, a kernel, over the image. This hand-made 3×3 kernel subtracts the left column of each patch from the right column, so it fires where ink starts. On the outlined patch: 15 + 16 + 16 = 47 on the right, 5 + 0 + 0 = 5 on the left, so 47 − 5 = 42. Doing this at all 64 positions gives a feature map.",
          "ReLU zeroes the negatives, then 2×2 max pooling keeps only the biggest value in each 2×2 block. The map shrinks from 8×8 to 4×4 and the strongest responses survive, like the 42.",
          "The real CNN learns its kernels: 16 of them in the first layer (160 weights), 32 in the second (4,640), then a linear layer to 10 digits (1,290). 6,090 weights in total, 98.0% on 450 test digits, against 96.9% for a plain network with 4,810 weights.",
          "The stress test: move every test digit 1 pixel right. The CNN keeps 61.8%, the plain network drops to 43.6%. The same kernel is applied everywhere, so a shifted stroke still triggers it.",
          "Now sequences (synthetic, with a known rule). A and B have the same counts, 6 W, 4 D and 10 L. A has an unbeaten run of 5 (D D D W W), B's longest run is 2.",
          "Throw the order away and keep only the counts: logistic regression reaches 78.3%, barely above always saying yes (71.7%). Of the 24 training sequences with A's exact counts, 25% are yes. Counts cannot decide it.",
          "A GRU reads the 20 results in order. Each result becomes an 8-number vector and updates a 32-number memory. From the memory after step 20 it is right on all 1,000 test sequences: 100.0%."
        ],
        cap: "A real digit through a 3×3 kernel, ReLU and pooling; the real CNN's layers and weight counts; the 1-pixel shift test; and two real match sequences that only an order-aware model can tell apart." },
      how: `<h4>Convolution, step by step</h4>
<p>A <b>kernel</b> (or filter) is a small grid of weights, here 3×3. At each position you multiply the 9 pixels under it by the 9 weights and add them up, plus a bias. That sum is one cell of the <b>feature map</b>. Then you slide one pixel and repeat. On the real digit, with the hand-made edge kernel (−1 0 1 in every row) at row 3, column 4:</p>
<div class="formula">patch rows 2–4, cols 3–5:  [5 0 15] [0 0 16] [0 3 16]<br>sum = −(5 + 0 + 0) + 0·(0 + 0 + 3) + (15 + 16 + 16) = −5 + 47 = 42</div>
<p>The real CNN learns its kernel values by backpropagation, like any weight. With 16 kernels the first layer outputs 16 feature maps, one per pattern (edges at different angles, curves, ends of strokes). <b>Padding</b> (a border of zeros) keeps the map at 8×8:</p>
<div class="formula">output size = (n + 2·padding − kernel) / stride + 1 = (8 + 2 − 3) / 1 + 1 = 8<br>weights in a conv layer = kernel × kernel × channels_in × channels_out + channels_out<br>conv1: 3·3·1·16 + 16 = 160    conv2: 3·3·16·32 + 32 = 4,640    linear: 128·10 + 10 = 1,290</div>
<p><b>Max pooling</b> keeps the largest value in each 2×2 block: 8×8 becomes 4×4, then 2×2 after the second block. Pooling shrinks the work, makes each later unit see a wider area (its <b>receptive field</b>), and gives a little tolerance to small shifts.</p>
<p><b>Parameter sharing</b> is the big win. The first layer applies the same 160 weights at all 64 positions. A plain layer producing the same 16 × 8 × 8 = 1,024 outputs from 64 inputs would need 64 × 1,024 + 1,024 = 66,560 weights, and it would have to learn "a stroke edge" separately at every position.</p>
<h4>Recurrence, step by step</h4>
<p>A <b>recurrent neural network</b> (RNN) reads a sequence one item at a time and carries a <b>hidden state</b> h, a vector that summarises what it has seen. In the real model, each result (W, D or L) is first looked up in an <b>embedding</b> table, giving 8 learned numbers. Then:</p>
<div class="formula">plain RNN:  h_t = tanh(W·x_t + U·h_(t−1) + b)<br>GRU:  z = σ(W_z·x_t + U_z·h_(t−1))   (update gate: how much to change)<br>      r = σ(W_r·x_t + U_r·h_(t−1))   (reset gate: how much past to use)<br>      h̃ = tanh(W·x_t + U·(r ⊙ h_(t−1)))<br>      h_t = (1 − z) ⊙ h_(t−1) + z ⊙ h̃</div>
<p>σ is the sigmoid and ⊙ is element-wise multiplication. For our task the network can learn a counter: "add one on W or D, reset on L, remember whether the count ever reached 5". The gates make that easy, because z near 0 means "copy the memory forward unchanged". After 20 steps a linear layer reads h_20 and says yes or no: 100.0% on the test set.</p>`,
      deep: `<h4>Equivariance is not invariance</h4>
<p>A convolution is <b>translation equivariant</b>: shift the input and the feature map shifts with it. The final answer is only <b>invariant</b> (unchanged) if later layers throw the position away, and two 2×2 poolings on an 8×8 image only partly do. That is why the CNN still fell to 61.8% after a 1-pixel shift. Moving 2 pixels was worse: 31.8% for the CNN and 11.6% for the plain network (extra real run).</p>
<p>The standard fix is <b>data augmentation</b>: show the model shifted copies during training. In an extra real run, training on the originals plus copies moved 1 pixel right gave:</p>
<div class="tbl"><table><thead><tr><th></th><th>test</th><th>shift 1 px (trained on)</th><th>shift 2 px (never seen)</th></tr></thead><tbody>
<tr><td>CNN</td><td>98.9%</td><td>98.4%</td><td><b>74.9%</b></td></tr>
<tr><td>plain network</td><td>96.4%</td><td>95.1%</td><td>51.3%</td></tr>
</tbody></table></div>
<p>Both learn the shift they were shown. Only the CNN carries it over to a shift it never saw. That is what the built-in structure buys you, and it is called an <b>inductive bias</b>: an assumption built into the model ("nearby pixels belong together, patterns can appear anywhere") that saves data.</p>
<h4>From RNNs to attention</h4>
<p>Backpropagation through time multiplies one gradient factor per step. Over long sequences that product vanishes or explodes, just like the deep stacks in lesson 13. The GRU's gates, and the LSTM's (long short-term memory: three gates and a separate cell state), let gradients pass through "copy" paths. That is why plain RNNs are rarely used.</p>
<p>Two limits remain. Everything the GRU knows must squeeze through one 32-number state, and step 20 cannot start until step 19 is done, so training cannot run in parallel over positions. <b>Attention</b> removes both: every position looks directly at every other position and takes a weighted mix of them, all at once. Transformers (AI Module 3) are stacks of attention plus the tricks from lesson 13: residual connections, layer norm, Adam with warm-up. Convolutions also work on sequences (1-D convolutions over time), and vision transformers apply attention to image patches.</p>
<h4>What interviewers probe</h4>
<ul>
<li>Count the weights of a conv layer, and explain why it is independent of image size.</li>
<li>Pooling versus a stride of 2 (both downsample; strided convolutions learn how).</li>
<li>Why vanishing gradients hit RNNs, and how gates help.</li>
<li>Why transformers replaced RNNs: parallel training, direct long-range access. The cost is attention's n² compute in sequence length.</li>
</ul>`,
      code: [
        { t: "CNN vs plain network on digits, and the 1-pixel shift test (real run, CPU, about 10 s)", lang: "Python", src: String.raw`import torch, torch.nn as nn
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

torch.set_num_threads(4)
dg = load_digits()
Xtr, Xte, ytr, yte = train_test_split(dg.data / 16.0, dg.target, test_size=0.25, random_state=0, stratify=dg.target)
Xt, Yt = torch.tensor(Xtr, dtype=torch.float32), torch.tensor(ytr)
Xv, Yv = torch.tensor(Xte, dtype=torch.float32), torch.tensor(yte)

class CNN(nn.Module):
    def __init__(s):
        super().__init__()
        s.f = nn.Sequential(nn.Conv2d(1, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),    # 8x8 -> 16 maps of 4x4
                            nn.Conv2d(16, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2))   # -> 32 maps of 2x2
        s.h = nn.Linear(32 * 2 * 2, 10)
    def forward(s, x): return s.h(s.f(x.view(-1, 1, 8, 8)).flatten(1))

def fit(model, epochs=30):
    torch.manual_seed(0); opt = torch.optim.Adam(model.parameters(), 1e-3); lossf = nn.CrossEntropyLoss()
    for ep in range(epochs):
        perm = torch.randperm(len(Xt))
        for s in range(0, len(perm), 32):
            bi = perm[s:s + 32]; opt.zero_grad(); lossf(model(Xt[bi]), Yt[bi]).backward(); opt.step()
    return model.eval()

def shift(X, dx):                        # move every 8x8 image dx pixels to the right
    imgs = X.view(-1, 8, 8); out = torch.zeros_like(imgs); out[:, :, dx:] = imgs[:, :, :8 - dx]; return out.reshape(-1, 64)

torch.manual_seed(0); cnn = fit(CNN())
torch.manual_seed(0); mlp = fit(nn.Sequential(nn.Linear(64, 64), nn.ReLU(), nn.Linear(64, 10)))
acc = lambda m, X: (m(X).argmax(1) == Yv).float().mean().item()
with torch.no_grad():
    for name, m in (("CNN", cnn), ("MLP", mlp)):
        print(f"{name}: {sum(p.numel() for p in m.parameters()):,} weights  test {acc(m, Xv):.3f}  shifted 1px {acc(m, shift(Xv, 1)):.3f}")

# Real output of this script:
# CNN: 6,090 weights  test 0.980  shifted 1px 0.618
# MLP: 4,810 weights  test 0.969  shifted 1px 0.436` },
        { t: "Order matters: bag of counts vs a GRU on 20-match sequences (real run, CPU, about 10 s)", lang: "Python", src: String.raw`import numpy as np, torch, torch.nn as nn
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

rng = np.random.default_rng(14)
def seqs(n):                              # 20 results each: 0 = W, 1 = D, 2 = L
    S = rng.choice(3, (n, 20), p=[0.4, 0.3, 0.3]); lab = []
    for s in S:
        run = best = 0
        for v in s: run = run + 1 if v != 2 else 0; best = max(best, run)
        lab.append(int(best >= 5))        # hidden rule: an unbeaten run of 5 or more
    return S, np.array(lab)
Str, ytr = seqs(4000); Ste, yte = seqs(1000)

counts = lambda S: np.stack([np.bincount(s, minlength=3) for s in S])    # order thrown away
bag = LogisticRegression(max_iter=2000).fit(counts(Str), ytr)
print("always 'yes':        ", round(max(yte.mean(), 1 - yte.mean()), 3))
print("bag of counts + LR:  ", round(accuracy_score(yte, bag.predict(counts(Ste))), 3))

class GRUC(nn.Module):
    def __init__(s):
        super().__init__(); s.e = nn.Embedding(3, 8); s.g = nn.GRU(8, 32, batch_first=True); s.o = nn.Linear(32, 2)
    def forward(s, x):
        h, _ = s.g(s.e(x))                # h: the 32-number memory after every step
        return s.o(h[:, -1])              # classify from the memory after the 20th result
torch.manual_seed(0); gru = GRUC(); opt = torch.optim.Adam(gru.parameters(), 3e-3); lossf = nn.CrossEntropyLoss()
St, lt = torch.tensor(Str), torch.tensor(ytr)
for ep in range(25):
    perm = torch.randperm(len(St))
    for s in range(0, len(perm), 64):
        bi = perm[s:s + 64]; opt.zero_grad(); lossf(gru(St[bi]), lt[bi]).backward(); opt.step()
with torch.no_grad():
    print("GRU:                 ", round((gru(torch.tensor(Ste)).argmax(1) == torch.tensor(yte)).float().mean().item(), 3))

# Real output of this script:
# always 'yes':         0.717
# bag of counts + LR:   0.783
# GRU:                  1.0` }
      ],
      prod: `<p><b>When you would use these at work.</b> As an AI engineer you will rarely design a CNN or RNN from scratch. You will use pretrained ones and decide when a small one is enough.</p>
<ul>
<li><b>Images:</b> start from a pretrained CNN or vision transformer and fine-tune it on your images (for example a stadium-camera crowd classifier, or a document page-type classifier like AI Module 11's). Train from scratch only for tiny, unusual inputs like these 8×8 digits.</li>
<li><b>Augment for what production will throw at you.</b> The 1-pixel test is the whole story: if real images arrive shifted, rotated, darker or compressed, train on such copies and test on them. Build a "shifted test set" next to your clean one.</li>
<li><b>Sequences:</b> event streams (ticket scans per minute, a fan's clickstream, sensor data) can use a small GRU or 1-D CNN when latency is tight. For text, a pretrained transformer almost always wins.</li>
<li><b>Check the cheap baseline first.</b> Order-free features (counts, TF-IDF) are fast and often good enough. Here they were not (78.3% against 100.0%), and the reason was clear: the label depended on order. Use that as your test. If shuffling the input should not change the answer, a bag of features is fine.</li>
<li><b>Monitor</b> the inputs that break the inductive bias: new camera angles, new image sizes, longer sequences than seen in training.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "A CNN builds in two assumptions: nearby pixels belong together and a pattern can appear anywhere. On 8×8 digits it got 98.0% with 6,090 shared weights against 96.9% for a plain network, and kept 61.8% against 43.6% when every digit moved one pixel. That is equivariance, not full invariance, so I still augment. For sequences, a GRU's gated memory solved an order-dependent task at 100% where counts alone gave 78%. Attention replaced recurrence because it trains in parallel and reaches any position directly."</div>
<p><b>Next:</b> the GRU's first step turned W, D and L into 8 learned numbers each. Lesson 15 is about those learned vectors, called embeddings: how a model learns them from behaviour, and why similar things end up close together.</p>`,
      quiz: [
        { q: "The first conv layer has 16 kernels of 3×3 on a 1-channel image. Why does it need only 160 weights, whatever the image size?", o: ["Because max pooling removes most of the weights", "The same 16 kernels (9 weights + 1 bias each) are reused at every position, so the count depends on kernel size and channels, not on image size", "Because the image is only 8×8; a larger image would need more", "Because ReLU sets half the weights to zero"], a: 1, why: "Weights = 3·3·1·16 + 16 = 160 whether the image is 8×8 or 800×800. A plain layer producing the same 1,024 outputs from 64 pixels needs 66,560 weights, and more for bigger images." },
        { q: "After moving every test digit 1 pixel right, the CNN fell from 98.0% to 61.8%. What does that show?", o: ["CNNs are fully shift invariant, so the drop must be a bug", "Convolutions are shift equivariant, but the whole network is only partly invariant; augmenting with shifted copies fixes most of it", "The CNN overfitted, and dropout would fix it", "The plain network is better at shifts"], a: 1, why: "Feature maps shift with the input, but the final linear layer still reads positions. Training on 1-pixel-shifted copies brought the CNN to 98.4% on shifted digits and 74.9% on 2-pixel shifts it never saw, against 51.3% for the plain network." },
        { q: "Two match sequences have identical W/D/L counts, but only one contains an unbeaten run of 5. Which model can solve this task?", o: ["Logistic regression on the counts, if trained longer", "Any model that reads the order, such as a GRU (100.0% here)", "No model: the task is random", "k-means clustering on the counts"], a: 1, why: "The label depends on order, so any order-free input caps the accuracy. Counts gave 78.3%, and among training sequences with A's counts only 25% were yes. A GRU keeps a running memory, can learn a counter that resets on L, and scored 100.0%." }
      ]
    },
{
      t: "Embeddings and representation learning: vectors learned from behaviour",
      zero: `<p>In the last lesson the GRU turned W, D and L into 8 learned numbers each before reading them. No one designed those numbers; training chose them. That is an <b>embedding</b>. Here is one learned from shopping.</p>
<p>The Riverside FC shop has 400 fans and 60 items (kits, scarves, match packages and so on). Each fan has a score for each item: above 0 means they like it, below 0 means they do not. The data is synthetic, generated for the course with a known hidden rule: every fan has 3 hidden tastes, every item 3 hidden traits, and the score is how well they match, plus noise. The shop sees only 3,703 of the 24,000 scores (15%).</p>
<p>A model called <b>matrix factorisation</b> learned 3 numbers for every fan and 3 for every item from those 3,703 scores alone. Real run:</p>
<div class="worked"><b>fan 0</b> = [−0.34, 1.22, 1.07]   <b>item 0</b> = [−0.41, −1.13, 1.36]<br>predicted score = (−0.34)(−0.41) + (1.22)(−1.13) + (1.07)(1.36) = <b>0.22</b>   (hidden truth 0.1, never shown to the model)<br>error on 1,014 hidden scores: <b>0.506</b>, against 1.629 for "predict each item's average"</div>
<p>Better still, the item vectors rediscovered which items are alike. The model's ranking of all 1,770 item pairs by similarity matches the hidden truth's ranking with a correlation of 0.986 out of 1. Nobody told it what a kit is. "Close vectors mean similar things" is also the idea behind the sentence embeddings your RAG system searches with (AI Module 4).</p>`,
      fig: { svg: `<svg viewBox="0 0 720 512" role="img" aria-label="Matrix factorisation on the synthetic fan by item matrix: the sparse observed corner, the learned 3-number vectors, the filled-in predictions, error by rank, similarity recovery, item 0's neighbours, cold start and word vectors"><g data-s="1"><text class="t-b" x="20" y="24">what the shop sees: fans 0–5 × items 0–7</text><text class="t-s" x="20" y="38">400 × 60 matrix, 15% filled: 3,703 scores</text><rect class="bar-m" x="46" y="48" width="30" height="24" rx="0"/><text class="t-m" x="61" y="64" text-anchor="middle">·</text><rect class="bar-m" x="76" y="48" width="30" height="24" rx="0"/><text class="t-m" x="91" y="64" text-anchor="middle">·</text><rect class="bar-m" x="106" y="48" width="30" height="24" rx="0"/><text class="t-m" x="121" y="64" text-anchor="middle">·</text><rect class="bar-m" x="136" y="48" width="30" height="24" rx="0"/><text class="t-m" x="151" y="64" text-anchor="middle">·</text><rect class="bar-m" x="166" y="48" width="30" height="24" rx="0"/><text class="t-m" x="181" y="64" text-anchor="middle">·</text><rect class="bar-m" x="196" y="48" width="30" height="24" rx="0"/><text class="t-m" x="211" y="64" text-anchor="middle">·</text><rect class="bar-m" x="226" y="48" width="30" height="24" rx="0"/><text class="t-m" x="241" y="64" text-anchor="middle">·</text><rect class="bar-m" x="256" y="48" width="30" height="24" rx="0"/><text class="t-m" x="271" y="64" text-anchor="middle">·</text><rect class="bar-m" x="46" y="72" width="30" height="24" rx="0"/><text class="t-m" x="61" y="88" text-anchor="middle">·</text><rect class="bar-m" x="76" y="72" width="30" height="24" rx="0"/><text class="t-m" x="91" y="88" text-anchor="middle">·</text><rect class="bar-m" x="106" y="72" width="30" height="24" rx="0"/><text class="t-m" x="121" y="88" text-anchor="middle">·</text><rect class="bar-m" x="136" y="72" width="30" height="24" rx="0"/><text class="t-m" x="151" y="88" text-anchor="middle">·</text><rect class="bar-m" x="166" y="72" width="30" height="24" rx="0"/><text class="t-m" x="181" y="88" text-anchor="middle">·</text><rect class="bar-m" x="196" y="72" width="30" height="24" rx="0"/><text class="t-m" x="211" y="88" text-anchor="middle">·</text><rect class="bar-m" x="226" y="72" width="30" height="24" rx="0"/><text class="t-m" x="241" y="88" text-anchor="middle">·</text><rect class="bar-m" x="256" y="72" width="30" height="24" rx="0"/><text class="t-m" x="271" y="88" text-anchor="middle">·</text><rect class="bar-m" x="46" y="96" width="30" height="24" rx="0"/><text class="t-m" x="61" y="112" text-anchor="middle">·</text><rect class="bar-m" x="76" y="96" width="30" height="24" rx="0"/><text class="t-m" x="91" y="112" text-anchor="middle">·</text><rect class="bar-m" x="106" y="96" width="30" height="24" rx="0"/><rect class="bar-ai" x="106" y="96" width="30" height="24" rx="0" opacity="0.35"/><text class="t-m" x="121" y="112" text-anchor="middle">+0.4</text><rect class="bar-m" x="136" y="96" width="30" height="24" rx="0"/><text class="t-m" x="151" y="112" text-anchor="middle">·</text><rect class="bar-m" x="166" y="96" width="30" height="24" rx="0"/><text class="t-m" x="181" y="112" text-anchor="middle">·</text><rect class="bar-m" x="196" y="96" width="30" height="24" rx="0"/><text class="t-m" x="211" y="112" text-anchor="middle">·</text><rect class="bar-m" x="226" y="96" width="30" height="24" rx="0"/><rect class="bar-ai" x="226" y="96" width="30" height="24" rx="0" opacity="0.35"/><text class="t-m" x="241" y="112" text-anchor="middle">-2.1</text><rect class="bar-m" x="256" y="96" width="30" height="24" rx="0"/><text class="t-m" x="271" y="112" text-anchor="middle">·</text><rect class="bar-m" x="46" y="120" width="30" height="24" rx="0"/><text class="t-m" x="61" y="136" text-anchor="middle">·</text><rect class="bar-m" x="76" y="120" width="30" height="24" rx="0"/><rect class="bar-ai" x="76" y="120" width="30" height="24" rx="0" opacity="0.35"/><text class="t-m" x="91" y="136" text-anchor="middle">+1.2</text><rect class="bar-m" x="106" y="120" width="30" height="24" rx="0"/><text class="t-m" x="121" y="136" text-anchor="middle">·</text><rect class="bar-m" x="136" y="120" width="30" height="24" rx="0"/><text class="t-m" x="151" y="136" text-anchor="middle">·</text><rect class="bar-m" x="166" y="120" width="30" height="24" rx="0"/><text class="t-m" x="181" y="136" text-anchor="middle">·</text><rect class="bar-m" x="196" y="120" width="30" height="24" rx="0"/><text class="t-m" x="211" y="136" text-anchor="middle">·</text><rect class="bar-m" x="226" y="120" width="30" height="24" rx="0"/><text class="t-m" x="241" y="136" text-anchor="middle">·</text><rect class="bar-m" x="256" y="120" width="30" height="24" rx="0"/><text class="t-m" x="271" y="136" text-anchor="middle">·</text><rect class="bar-m" x="46" y="144" width="30" height="24" rx="0"/><text class="t-m" x="61" y="160" text-anchor="middle">·</text><rect class="bar-m" x="76" y="144" width="30" height="24" rx="0"/><rect class="bar-ai" x="76" y="144" width="30" height="24" rx="0" opacity="0.35"/><text class="t-m" x="91" y="160" text-anchor="middle">-0.1</text><rect class="bar-m" x="106" y="144" width="30" height="24" rx="0"/><text class="t-m" x="121" y="160" text-anchor="middle">·</text><rect class="bar-m" x="136" y="144" width="30" height="24" rx="0"/><rect class="bar-ai" x="136" y="144" width="30" height="24" rx="0" opacity="0.35"/><text class="t-m" x="151" y="160" text-anchor="middle">0.0</text><rect class="bar-m" x="166" y="144" width="30" height="24" rx="0"/><text class="t-m" x="181" y="160" text-anchor="middle">·</text><rect class="bar-m" x="196" y="144" width="30" height="24" rx="0"/><text class="t-m" x="211" y="160" text-anchor="middle">·</text><rect class="bar-m" x="226" y="144" width="30" height="24" rx="0"/><text class="t-m" x="241" y="160" text-anchor="middle">·</text><rect class="bar-m" x="256" y="144" width="30" height="24" rx="0"/><text class="t-m" x="271" y="160" text-anchor="middle">·</text><rect class="bar-m" x="46" y="168" width="30" height="24" rx="0"/><rect class="bar-ai" x="46" y="168" width="30" height="24" rx="0" opacity="0.35"/><text class="t-m" x="61" y="184" text-anchor="middle">+1.9</text><rect class="bar-m" x="76" y="168" width="30" height="24" rx="0"/><text class="t-m" x="91" y="184" text-anchor="middle">·</text><rect class="bar-m" x="106" y="168" width="30" height="24" rx="0"/><text class="t-m" x="121" y="184" text-anchor="middle">·</text><rect class="bar-m" x="136" y="168" width="30" height="24" rx="0"/><text class="t-m" x="151" y="184" text-anchor="middle">·</text><rect class="bar-m" x="166" y="168" width="30" height="24" rx="0"/><text class="t-m" x="181" y="184" text-anchor="middle">·</text><rect class="bar-m" x="196" y="168" width="30" height="24" rx="0"/><text class="t-m" x="211" y="184" text-anchor="middle">·</text><rect class="bar-m" x="226" y="168" width="30" height="24" rx="0"/><text class="t-m" x="241" y="184" text-anchor="middle">·</text><rect class="bar-m" x="256" y="168" width="30" height="24" rx="0"/><text class="t-m" x="271" y="184" text-anchor="middle">·</text><text class="t-s" x="40" y="64" text-anchor="end">fan 0</text><text class="t-s" x="40" y="88" text-anchor="end">fan 1</text><text class="t-s" x="40" y="112" text-anchor="end">fan 2</text><text class="t-s" x="40" y="136" text-anchor="end">fan 3</text><text class="t-s" x="40" y="160" text-anchor="end">fan 4</text><text class="t-s" x="40" y="184" text-anchor="end">fan 5</text></g><g data-s="2"><path class="ar" d="M296 120 L 432 120"/><text class="t-s" x="364" y="104" text-anchor="middle">learn 3 numbers</text><text class="t-s" x="364" y="136" text-anchor="middle">per fan, per item</text><text class="t-m" x="24" y="216">fan 0 = [-0.34, 1.22, 1.07]   item 0 = [-0.41, -1.13, 1.36]</text><text class="t-m" x="24" y="232">score = dot product = 0.22   (hidden truth 0.1, never seen)</text></g><g data-s="3"><text class="t-b" x="440" y="24">what it predicts for every cell</text><text class="t-s" x="440" y="38">outlined cells were seen in training</text><rect class="bar-m" x="440" y="48" width="32" height="24" rx="0"/><rect class="bar-ok" x="440" y="48" width="32" height="24" rx="0" opacity="0.05"/><text class="t-m" x="456" y="64" text-anchor="middle">0.2</text><rect class="bar-m" x="472" y="48" width="32" height="24" rx="0"/><rect class="bar-ok" x="472" y="48" width="32" height="24" rx="0" opacity="0.05"/><text class="t-m" x="488" y="64" text-anchor="middle">0.2</text><rect class="bar-m" x="504" y="48" width="32" height="24" rx="0"/><rect class="bar-ok" x="504" y="48" width="32" height="24" rx="0" opacity="0.55"/><text class="t-m" x="520" y="64" text-anchor="middle">2.2</text><rect class="bar-m" x="536" y="48" width="32" height="24" rx="0"/><rect class="bar-warn" x="536" y="48" width="32" height="24" rx="0" opacity="0.12"/><text class="t-m" x="552" y="64" text-anchor="middle">-0.7</text><rect class="bar-m" x="568" y="48" width="32" height="24" rx="0"/><rect class="bar-ok" x="568" y="48" width="32" height="24" rx="0" opacity="0.10"/><text class="t-m" x="584" y="64" text-anchor="middle">0.4</text><rect class="bar-m" x="600" y="48" width="32" height="24" rx="0"/><rect class="bar-ok" x="600" y="48" width="32" height="24" rx="0" opacity="0.53"/><text class="t-m" x="616" y="64" text-anchor="middle">2.1</text><rect class="bar-m" x="632" y="48" width="32" height="24" rx="0"/><rect class="bar-warn" x="632" y="48" width="32" height="24" rx="0" opacity="0.23"/><text class="t-m" x="648" y="64" text-anchor="middle">-1.3</text><rect class="bar-m" x="664" y="48" width="32" height="24" rx="0"/><rect class="bar-ok" x="664" y="48" width="32" height="24" rx="0" opacity="0.15"/><text class="t-m" x="680" y="64" text-anchor="middle">0.6</text><rect class="bar-m" x="440" y="72" width="32" height="24" rx="0"/><text class="t-m" x="456" y="88" text-anchor="middle">-0.1</text><rect class="bar-m" x="472" y="72" width="32" height="24" rx="0"/><rect class="bar-warn" x="472" y="72" width="32" height="24" rx="0" opacity="0.03"/><text class="t-m" x="488" y="88" text-anchor="middle">-0.2</text><rect class="bar-m" x="504" y="72" width="32" height="24" rx="0"/><rect class="bar-ok" x="504" y="72" width="32" height="24" rx="0" opacity="0.03"/><text class="t-m" x="520" y="88" text-anchor="middle">0.1</text><rect class="bar-m" x="536" y="72" width="32" height="24" rx="0"/><rect class="bar-ok" x="536" y="72" width="32" height="24" rx="0" opacity="0.05"/><text class="t-m" x="552" y="88" text-anchor="middle">0.2</text><rect class="bar-m" x="568" y="72" width="32" height="24" rx="0"/><text class="t-m" x="584" y="88" text-anchor="middle">0.0</text><rect class="bar-m" x="600" y="72" width="32" height="24" rx="0"/><rect class="bar-ok" x="600" y="72" width="32" height="24" rx="0" opacity="0.05"/><text class="t-m" x="616" y="88" text-anchor="middle">0.2</text><rect class="bar-m" x="632" y="72" width="32" height="24" rx="0"/><text class="t-m" x="648" y="88" text-anchor="middle">0.0</text><rect class="bar-m" x="664" y="72" width="32" height="24" rx="0"/><text class="t-m" x="680" y="88" text-anchor="middle">0.0</text><rect class="bar-m" x="440" y="96" width="32" height="24" rx="0"/><rect class="bar-warn" x="440" y="96" width="32" height="24" rx="0" opacity="0.50"/><text class="t-m" x="456" y="112" text-anchor="middle">-3.4</text><rect class="bar-m" x="472" y="96" width="32" height="24" rx="0"/><rect class="bar-warn" x="472" y="96" width="32" height="24" rx="0" opacity="0.26"/><text class="t-m" x="488" y="112" text-anchor="middle">-1.5</text><rect class="bar-m" x="504" y="96" width="32" height="24" rx="0"/><rect class="bar-ok" x="504" y="96" width="32" height="24" rx="0" opacity="0.15"/><text class="t-m" x="520" y="112" text-anchor="middle">0.6</text><rect class="bar-m" x="536" y="96" width="32" height="24" rx="0"/><rect class="bar-ok" x="536" y="96" width="32" height="24" rx="0" opacity="0.40"/><text class="t-m" x="552" y="112" text-anchor="middle">1.6</text><rect class="bar-m" x="568" y="96" width="32" height="24" rx="0"/><rect class="bar-ok" x="568" y="96" width="32" height="24" rx="0" opacity="0.38"/><text class="t-m" x="584" y="112" text-anchor="middle">1.5</text><rect class="bar-m" x="600" y="96" width="32" height="24" rx="0"/><rect class="bar-ok" x="600" y="96" width="32" height="24" rx="0" opacity="0.70"/><text class="t-m" x="616" y="112" text-anchor="middle">3.4</text><rect class="bar-m" x="632" y="96" width="32" height="24" rx="0"/><rect class="bar-warn" x="632" y="96" width="32" height="24" rx="0" opacity="0.42"/><text class="t-m" x="648" y="112" text-anchor="middle">-2.4</text><rect class="bar-m" x="664" y="96" width="32" height="24" rx="0"/><rect class="bar-warn" x="664" y="96" width="32" height="24" rx="0" opacity="0.50"/><text class="t-m" x="680" y="112" text-anchor="middle">-3.4</text><rect class="bar-m" x="440" y="120" width="32" height="24" rx="0"/><rect class="bar-ok" x="440" y="120" width="32" height="24" rx="0" opacity="0.33"/><text class="t-m" x="456" y="136" text-anchor="middle">1.3</text><rect class="bar-m" x="472" y="120" width="32" height="24" rx="0"/><rect class="bar-ok" x="472" y="120" width="32" height="24" rx="0" opacity="0.33"/><text class="t-m" x="488" y="136" text-anchor="middle">1.3</text><rect class="bar-m" x="504" y="120" width="32" height="24" rx="0"/><rect class="bar-warn" x="504" y="120" width="32" height="24" rx="0" opacity="0.35"/><text class="t-m" x="520" y="136" text-anchor="middle">-2.0</text><rect class="bar-m" x="536" y="120" width="32" height="24" rx="0"/><rect class="bar-warn" x="536" y="120" width="32" height="24" rx="0" opacity="0.12"/><text class="t-m" x="552" y="136" text-anchor="middle">-0.7</text><rect class="bar-m" x="568" y="120" width="32" height="24" rx="0"/><rect class="bar-warn" x="568" y="120" width="32" height="24" rx="0" opacity="0.12"/><text class="t-m" x="584" y="136" text-anchor="middle">-0.7</text><rect class="bar-m" x="600" y="120" width="32" height="24" rx="0"/><rect class="bar-warn" x="600" y="120" width="32" height="24" rx="0" opacity="0.50"/><text class="t-m" x="616" y="136" text-anchor="middle">-3.2</text><rect class="bar-m" x="632" y="120" width="32" height="24" rx="0"/><rect class="bar-ok" x="632" y="120" width="32" height="24" rx="0" opacity="0.38"/><text class="t-m" x="648" y="136" text-anchor="middle">1.5</text><rect class="bar-m" x="664" y="120" width="32" height="24" rx="0"/><rect class="bar-ok" x="664" y="120" width="32" height="24" rx="0" opacity="0.10"/><text class="t-m" x="680" y="136" text-anchor="middle">0.4</text><rect class="bar-m" x="440" y="144" width="32" height="24" rx="0"/><rect class="bar-ok" x="440" y="144" width="32" height="24" rx="0" opacity="0.12"/><text class="t-m" x="456" y="160" text-anchor="middle">0.5</text><rect class="bar-m" x="472" y="144" width="32" height="24" rx="0"/><rect class="bar-warn" x="472" y="144" width="32" height="24" rx="0" opacity="0.03"/><text class="t-m" x="488" y="160" text-anchor="middle">-0.2</text><rect class="bar-m" x="504" y="144" width="32" height="24" rx="0"/><rect class="bar-warn" x="504" y="144" width="32" height="24" rx="0" opacity="0.10"/><text class="t-m" x="520" y="160" text-anchor="middle">-0.6</text><rect class="bar-m" x="536" y="144" width="32" height="24" rx="0"/><rect class="bar-ok" x="536" y="144" width="32" height="24" rx="0" opacity="0.03"/><text class="t-m" x="552" y="160" text-anchor="middle">0.1</text><rect class="bar-m" x="568" y="144" width="32" height="24" rx="0"/><rect class="bar-warn" x="568" y="144" width="32" height="24" rx="0" opacity="0.09"/><text class="t-m" x="584" y="160" text-anchor="middle">-0.5</text><rect class="bar-m" x="600" y="144" width="32" height="24" rx="0"/><rect class="bar-warn" x="600" y="144" width="32" height="24" rx="0" opacity="0.17"/><text class="t-m" x="616" y="160" text-anchor="middle">-1.0</text><rect class="bar-m" x="632" y="144" width="32" height="24" rx="0"/><rect class="bar-ok" x="632" y="144" width="32" height="24" rx="0" opacity="0.23"/><text class="t-m" x="648" y="160" text-anchor="middle">0.9</text><rect class="bar-m" x="664" y="144" width="32" height="24" rx="0"/><rect class="bar-ok" x="664" y="144" width="32" height="24" rx="0" opacity="0.17"/><text class="t-m" x="680" y="160" text-anchor="middle">0.7</text><rect class="bar-m" x="440" y="168" width="32" height="24" rx="0"/><rect class="bar-ok" x="440" y="168" width="32" height="24" rx="0" opacity="0.47"/><text class="t-m" x="456" y="184" text-anchor="middle">1.9</text><rect class="bar-m" x="472" y="168" width="32" height="24" rx="0"/><rect class="bar-warn" x="472" y="168" width="32" height="24" rx="0" opacity="0.21"/><text class="t-m" x="488" y="184" text-anchor="middle">-1.2</text><rect class="bar-m" x="504" y="168" width="32" height="24" rx="0"/><rect class="bar-warn" x="504" y="168" width="32" height="24" rx="0" opacity="0.32"/><text class="t-m" x="520" y="184" text-anchor="middle">-1.8</text><rect class="bar-m" x="536" y="168" width="32" height="24" rx="0"/><rect class="bar-ok" x="536" y="168" width="32" height="24" rx="0" opacity="0.15"/><text class="t-m" x="552" y="184" text-anchor="middle">0.6</text><rect class="bar-m" x="568" y="168" width="32" height="24" rx="0"/><rect class="bar-warn" x="568" y="168" width="32" height="24" rx="0" opacity="0.33"/><text class="t-m" x="584" y="184" text-anchor="middle">-1.9</text><rect class="bar-m" x="600" y="168" width="32" height="24" rx="0"/><rect class="bar-warn" x="600" y="168" width="32" height="24" rx="0" opacity="0.50"/><text class="t-m" x="616" y="184" text-anchor="middle">-3.5</text><rect class="bar-m" x="632" y="168" width="32" height="24" rx="0"/><rect class="bar-ok" x="632" y="168" width="32" height="24" rx="0" opacity="0.70"/><text class="t-m" x="648" y="184" text-anchor="middle">3.5</text><rect class="bar-m" x="664" y="168" width="32" height="24" rx="0"/><rect class="bar-ok" x="664" y="168" width="32" height="24" rx="0" opacity="0.70"/><text class="t-m" x="680" y="184" text-anchor="middle">3.2</text><rect class="ln ln-ok" x="504" y="96" width="32" height="24" rx="0"/><rect class="ln ln-ok" x="632" y="96" width="32" height="24" rx="0"/><rect class="ln ln-ok" x="472" y="120" width="32" height="24" rx="0"/><rect class="ln ln-ok" x="472" y="144" width="32" height="24" rx="0"/><rect class="ln ln-ok" x="536" y="144" width="32" height="24" rx="0"/><rect class="ln ln-ok" x="440" y="168" width="32" height="24" rx="0"/><text class="t-n" x="440" y="210">fan 2 · item 0: -3.4 (truth -3.3)</text></g><g data-s="4"><text class="t-b" x="20" y="268">error on 1,014 hidden cells (RMSE, lower is better)</text><text class="t" x="110" y="293" text-anchor="end">item average</text><rect class="bar-m" x="118" y="280" width="146.61" height="17" rx="3"/><text class="t-n" x="270.61" y="293">1.629</text><text class="t" x="110" y="317" text-anchor="end">rank 1</text><rect class="bar-warn" x="118" y="304" width="127.44" height="17" rx="3"/><text class="t-n" x="251.44" y="317">1.416</text><text class="t-s" x="372" y="317" text-anchor="end">train 1.161</text><text class="t" x="110" y="341" text-anchor="end">rank 3 (true)</text><rect class="bar-ok" x="118" y="328" width="45.54" height="17" rx="3"/><text class="t-n" x="169.54" y="341">0.506</text><text class="t-s" x="372" y="341" text-anchor="end">train 0.327</text><text class="t" x="110" y="365" text-anchor="end">rank 10</text><rect class="bar-warn" x="118" y="352" width="54.27" height="17" rx="3"/><text class="t-n" x="178.27" y="365">0.603</text><text class="t-s" x="372" y="365" text-anchor="end">train 0.294</text></g><g data-s="5"><text class="t-b" x="390" y="268">do item vectors match the true similarity?</text><text class="t-s" x="390" y="282">rank correlation of all 1,770 item pairs (1 = same order)</text><text class="t" x="450" y="305" text-anchor="end">rank 1</text><rect class="bar-warn" x="458" y="292" width="108.2" height="17" rx="3"/><text class="t-n" x="572.2" y="305">0.541</text><text class="t" x="450" y="331" text-anchor="end">rank 3</text><rect class="bar-ok" x="458" y="318" width="197.2" height="17" rx="3"/><text class="t-n" x="661.2" y="331">0.986</text><text class="t" x="450" y="357" text-anchor="end">rank 10</text><rect class="bar-ok" x="458" y="344" width="196.8" height="17" rx="3"/><text class="t-n" x="660.8" y="357">0.984</text></g><g data-s="6"><rect class="n" x="16" y="392" width="216" height="112" rx="8"/><text class="t-b" x="26" y="410">item 0's nearest items</text><text class="t-s" x="26" y="428">learned</text><text class="t-s" x="130" y="428">hidden truth</text><text class="t-m" x="26" y="446">item 7  0.883</text><text class="t-m" x="130" y="446">item 41  0.915</text><text class="t-m" x="26" y="464">item 41  0.882</text><text class="t-m" x="130" y="464">item 7  0.887</text><text class="t-m" x="26" y="482">item 59  0.719</text><text class="t-m" x="130" y="482">item 59  0.771</text><text class="t-s" x="26" y="498">7 and 41: a near tie, swapped</text></g><g data-s="7"><rect class="n" x="244" y="392" width="222" height="112" rx="8"/><text class="t-b" x="254" y="410">cold start: a brand-new fan</text><text class="t-s" x="254" y="426">RMSE after n ratings (item avg 1.82)</text><text class="t-m" x="290" y="445" text-anchor="end">n = 0</text><rect class="bar-warn" x="298" y="434" width="99.605" height="13" rx="2"/><text class="t-n" x="401.605" y="445">1.811</text><text class="t-m" x="290" y="462" text-anchor="end">n = 1</text><rect class="bar-warn" x="298" y="451" width="81.73" height="13" rx="2"/><text class="t-n" x="383.73" y="462">1.486</text><text class="t-m" x="290" y="479" text-anchor="end">n = 3</text><rect class="bar-ok" x="298" y="468" width="45.815" height="13" rx="2"/><text class="t-n" x="347.815" y="479">0.833</text><text class="t-m" x="290" y="496" text-anchor="end">n = 10</text><rect class="bar-ok" x="298" y="485" width="21.89" height="13" rx="2"/><text class="t-n" x="323.89" y="496">0.398</text></g><g data-s="8"><rect class="n" x="478" y="392" width="226" height="112" rx="8"/><text class="t-b" x="488" y="410">same idea on email words</text><text class="t-s" x="488" y="426">8-number vectors from SVD of TF-IDF</text><text class="t-m" x="488" y="446">wapas ~ money back  0.597</text><text class="t-m" x="488" y="464">wapas ~ where is    0.095</text><text class="t-m" x="488" y="482">milega ~ gate       0.399</text><text class="t-s" x="488" y="498">1,200 emails is too little: noisy</text></g></svg>`,
        steps: [
          "What the shop sees: a 400 × 60 matrix of fan-by-item scores, only 15% filled (3,703 scores). This corner, fans 0–5 by items 0–7, has 6 known cells; dots are unknown.",
          "Matrix factorisation learns 3 numbers per fan and 3 per item. A score is predicted as their dot product: fan 0 · item 0 = 0.22, against a hidden truth of 0.1 that the model never saw.",
          "With those vectors every cell gets a prediction. Outlined cells were seen in training; the rest are guesses. Fan 2, item 0 was never seen: predicted −3.4, truth −3.3.",
          "Error on 1,014 hidden cells (RMSE). Item average: 1.629. Rank 1 (one number each): 1.416, too simple. Rank 3, the true size: 0.506. Rank 10: 0.603, worse, because it fits the training cells better (0.294) but has more weights than the data supports.",
          "Do the item vectors capture real similarity? Compare the cosine similarity of all 1,770 item pairs with the hidden truth: rank correlation 0.541 at rank 1, 0.986 at rank 3, 0.984 at rank 10.",
          "Item 0's nearest neighbours. Learned: item 7 (0.883), then item 41 (0.882). Truth: item 41 (0.915), then item 7 (0.887). Items 7 and 41 are almost tied, so the order swapped, but the same three items come out on top.",
          "Cold start: a brand-new fan has no vector. With 0 ratings the prediction error is 1.811 (no better than the item average, 1.82). After 1 rating it is 1.486, after 3 it is 0.833, after 10 it is 0.398.",
          "The same idea on words: an 8-number vector per word from the email TF-IDF matrix. 'wapas' is close to 'money back' (0.597) and far from 'where is' (0.095), but 'milega' sits near 'gate' (0.399). 1,200 short emails are too little data for good word vectors."
        ],
        cap: "Matrix factorisation on the synthetic fan-by-item scores: the sparse corner, the learned vectors and their dot product, predictions, error by rank, recovered item similarity, nearest items, cold start, and word vectors from the emails." },
      how: `<h4>The model</h4>
<p>Give every fan i a vector p_i and every item j a vector q_j, each with k numbers (k is the <b>rank</b>, or embedding size). Predict a score as the dot product, and learn the vectors so that the predictions match the observed scores:</p>
<div class="formula">predicted r_ij = p_i · q_j = Σ_k p_ik · q_jk<br>minimise  Σ over observed (i, j) of (r_ij − p_i · q_j)²  +  λ · (|p_i|² + |q_j|²)</div>
<p>The λ term (here 0.1) is L2 regularisation from lesson 5: it keeps the vectors small so they do not memorise single scores. The name comes from the matrix view: the 400 × 60 score matrix R is approximated by P (400 × k) times Qᵀ (k × 60). We "factorise" it into two thin matrices.</p>
<h4>Training with SGD</h4>
<p>Visit the observed scores in random order. For each one, compute the error e = r_ij − p_i · q_j and nudge both vectors (learning rate η = 0.02, 60 passes):</p>
<div class="formula">p_i ← p_i + η · (e · q_j − λ · p_i)<br>q_j ← q_j + η · (e · p_i − λ · q_j)</div>
<p>If fan 0's predicted score for an item is too low, p_0 moves a little towards that item's vector and the item's vector moves a little towards p_0. Over thousands of updates, fans who like the same items get similar vectors, and so do items liked by the same fans. The unobserved 85% never enters the loss. That is the point: the vectors generalise to those cells.</p>
<h4>Choosing the rank</h4>
<div class="tbl"><table><thead><tr><th>rank k</th><th>weights (400 + 60) × k</th><th>train RMSE</th><th>test RMSE</th><th>item-similarity correlation</th></tr></thead><tbody>
<tr><td>item average</td><td>60</td><td>—</td><td>1.629</td><td>—</td></tr>
<tr><td>1</td><td>460</td><td>1.161</td><td>1.416</td><td>0.541</td></tr>
<tr><td><b>3 (the hidden truth)</b></td><td>1,380</td><td>0.327</td><td><b>0.506</b></td><td><b>0.986</b></td></tr>
<tr><td>10</td><td>4,600</td><td>0.294</td><td>0.603</td><td>0.984</td></tr>
</tbody></table></div>
<p><b>RMSE</b> is root mean squared error: the typical size of a prediction error, in score units. Rank 10 has 4,600 numbers to fit from only 3,703 scores, so it fits the training cells best and the hidden cells worse: lesson 5's overfitting again. The added noise has a standard deviation of 0.3, so even a perfect model would score about 0.3. Rank 3 at 0.506 is not far off.</p>
<h4>Measuring similarity</h4>
<div class="formula">cosine(a, b) = (a · b) / (|a| · |b|)     1 = same direction, 0 = unrelated, −1 = opposite</div>
<p>Cosine ignores length and compares direction only. Items 7 and 41 both point almost the same way as item 0 (0.883 and 0.882), so either one is a fine "fans who liked this also liked" suggestion.</p>
<p><b>Try it:</b> the widget below shows the same cosine ranking on sentence embeddings, the kind a pretrained model produces.</p>`,
      widget: "embed2d",
      deep: `<h4>Why compare similarities, not coordinates</h4>
<p>The learned vectors are not the hidden vectors. Rotate every p_i and q_j by the same rotation and every dot product stays the same, so the data cannot tell those solutions apart. That is why the check uses pairwise cosines (which survive rotation) and a <b>rank correlation</b> (Spearman: do the two lists order the pairs the same way?) rather than comparing numbers one by one. Interviewers like this point: embedding dimensions usually have no fixed meaning.</p>
<h4>Cold start</h4>
<p>A new fan or a new item has no vector, because vectors are learned only from observed scores. One fix is <b>fold-in</b>: keep the item vectors fixed and solve a small ridge regression for the new fan's 3 numbers from whatever they have rated. On 300 brand-new synthetic fans (extra real run) the error fell from 1.811 with 0 ratings, to 1.486 with 1, 0.833 with 3 and 0.398 with 10, while the item-average baseline stayed at 1.82. Other fixes: popularity as a fallback, or a <b>hybrid</b> model that also uses content features (item category, price, fan age), so a brand-new item gets a vector from its description.</p>
<h4>The same idea everywhere</h4>
<ul>
<li><b>Bias terms.</b> Real systems add a global mean, a per-fan bias and a per-item bias before the dot product (some fans rate everything high).</li>
<li><b>ALS</b> (alternating least squares) fixes Q and solves for P exactly, then swaps. It parallelises well on large data.</li>
<li><b>Implicit feedback.</b> Clicks and purchases have no "dislike". Unobserved cells are treated as weak negatives with low weight.</li>
<li><b>Truncated SVD</b> (lesson 10's PCA maths) is matrix factorisation for a fully observed matrix. Applied to a word-by-document TF-IDF matrix it gives word vectors, called LSA. The figure's last step did exactly that on the 1,200 emails (567 words and pairs, 8 dimensions). It found that Hinglish "wapas" goes with "money back" (0.597), but it also put "milega" near "gate" (0.399). Too little text gives noisy vectors.</li>
<li><b>word2vec, sentence embeddings, two-tower models.</b> word2vec learns word vectors by predicting neighbouring words in billions of sentences. Sentence-embedding models (AI Module 4) are transformers trained so that matching pairs get high cosine similarity. Two-tower recommenders compute a fan vector and an item vector with two networks and score with the same dot product, so retrieval becomes nearest-neighbour search in a vector index.</li>
</ul>
<p>An <code>nn.Embedding</code> layer, like the GRU's in lesson 14, is just this lookup table: row i of a learned matrix, the same as multiplying a one-hot vector by it.</p>`,
      code: [
        { t: "Matrix factorisation with SGD: rank sweep and similarity recovery (real run, CPU, about 10 s)", lang: "Python", src: String.raw`import numpy as np
from scipy.stats import spearmanr

rng = np.random.default_rng(15); n_f, n_i, k_true = 400, 60, 3
U = rng.normal(0, 1, (n_f, k_true)); V = rng.normal(0, 1, (n_i, k_true))      # hidden tastes and traits
R = U @ V.T + rng.normal(0, 0.3, (n_f, n_i))                                    # every fan x item score
seen = rng.random((n_f, n_i)) < 0.15                                            # the shop sees 15%
test = (~seen) & (rng.random((n_f, n_i)) < 0.05)                                # hidden cells to score on

def mf(k, lam=0.1, epochs=60, lr=0.02):
    r = np.random.default_rng(0); P = r.normal(0, 0.1, (n_f, k)); Q = r.normal(0, 0.1, (n_i, k))
    ii, jj = np.where(seen)
    for ep in range(epochs):
        for t in r.permutation(len(ii)):                 # SGD over the observed cells only
            i, j = ii[t], jj[t]; e = R[i, j] - P[i] @ Q[j]; p = P[i].copy()
            P[i] += lr * (e * Q[j] - lam * P[i]); Q[j] += lr * (e * p - lam * Q[j])
    return P, Q

rmse = lambda pred, m: np.sqrt(np.mean((pred[m] - R[m]) ** 2))
def pair_cos(M):
    N = M / np.linalg.norm(M, axis=1, keepdims=True); iu = np.triu_indices(len(M), 1); return (N @ N.T)[iu]
item_mean = np.nanmean(np.where(seen, R, np.nan), 0)
print("observed scores:", seen.sum(), " test cells:", test.sum())
print("item-average baseline  test RMSE", round(rmse(np.broadcast_to(item_mean, R.shape), test), 3))
for k in (1, 3, 10):
    P, Q = mf(k); pred = P @ Q.T
    print(f"rank {k:2d}: train RMSE {rmse(pred, seen):.3f}  test RMSE {rmse(pred, test):.3f}  "
          f"item-similarity rank corr vs truth {spearmanr(pair_cos(Q), pair_cos(V))[0]:.3f}")

# Real output of this script:
# observed scores: 3703  test cells: 1014
# item-average baseline  test RMSE 1.629
# rank  1: train RMSE 1.161  test RMSE 1.416  item-similarity rank corr vs truth 0.541
# rank  3: train RMSE 0.327  test RMSE 0.506  item-similarity rank corr vs truth 0.986
# rank 10: train RMSE 0.294  test RMSE 0.603  item-similarity rank corr vs truth 0.984` }
      ],
      prod: `<p><b>Where embeddings show up at work.</b> "Fans who bought this also bought" in the club shop, ranking match highlights for each fan, finding similar players in scouting data, and every vector search in a RAG system. Learned vectors are also strong features for other models: a fan's 3 numbers can feed lesson 7's churn or upsell model.</p>
<ul>
<li><b>Evaluate as a ranking.</b> RMSE is a training signal. The product question is whether the top 10 suggestions contain what the fan buys next, so measure recall@10 on a later time period (lesson 2's time split), not on random hidden cells.</li>
<li><b>Plan for cold start from day one.</b> New items arrive every season. Use popularity for brand-new fans, content features for brand-new items, and fold-in once a few interactions exist.</li>
<li><b>Feedback loops.</b> A recommender only learns from what it showed. Mix in some exploration, or popular items will crowd out everything else.</li>
<li><b>Retrain and version.</b> Vectors from different training runs are not comparable (the rotation point), so never mix an old item index with new fan vectors. Rebuild the nearest-neighbour index with every retrain.</li>
<li><b>Pretrained or your own?</b> For text, use a pretrained sentence-embedding model; 1,200 emails gave noisy word vectors. For behaviour (fans × items), nobody else has your data, so you learn your own.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "An embedding is a learned vector where closeness means similarity. On a synthetic 400-fan by 60-item shop with 15% of scores observed, rank-3 matrix factorisation cut the error on hidden scores from 1.63 for item averages to 0.51. Its item vectors ranked item-pair similarity with a correlation of 0.986 against the hidden truth. Rank 10 overfitted, with more weights than observations. New fans need fold-in or content features: 3 ratings cut their error from 1.81 to 0.83."</div>
<p><b>Next:</b> the last lesson asks the question that ties the module together. When should a small trained model like these handle a task in production instead of an LLM, and how do you run it there?</p>`,
      quiz: [
        { q: "Rank-10 factorisation had a lower training error (0.294) than rank 3 (0.327) but a higher test error (0.603 vs 0.506). Why?", o: ["Rank 10 was trained for fewer epochs", "With (400 + 60) × 10 = 4,600 numbers to fit from only 3,703 scores, rank 10 starts fitting noise: it overfits", "Higher rank always gives worse predictions", "The test cells were chosen badly"], a: 1, why: "More capacity than the data supports fits the training cells better and the hidden ones worse, lesson 5's overfitting. The hidden rule had rank 3, and rank 3 generalised best." },
        { q: "You compare a learned item vector with the hidden true vector number by number, and they look unrelated, yet recommendations are excellent. What is going on?", o: ["The model is broken but lucky", "Factorisation can only be checked by humans", "Any rotation of all the vectors gives the same dot products, so coordinates are arbitrary; compare pairwise similarities instead (rank correlation 0.986 here)", "Cosine similarity is not defined for 3-number vectors"], a: 2, why: "Dot products, and therefore predictions, survive a shared rotation, so the coordinates are not identifiable. Pairwise cosines also survive it, which is why the lesson checks similarity rankings, not raw numbers." },
        { q: "A brand-new away kit is added to the shop today. What will plain matrix factorisation recommend for it, and what is the standard fix?", o: ["It will recommend it to everyone, because new items get high scores", "Nothing useful: the item has no observed scores, so no learned vector. Use content features (category, price) or popularity until interactions arrive, then fold it in", "It works immediately, because the vectors are learned from item names", "Retrain with rank 1"], a: 1, why: "Vectors come only from observed interactions. A hybrid model that also uses content features gives new items a starting vector; fold-in updates it as soon as a few fans interact. In the extra run, 3 ratings brought a new fan's error from 1.811 to 0.833." }
      ]
    },
{
      t: "Classic ML vs LLMs in production: when a small model wins, and how to run it",
      zero: `<p>Over fifteen lessons you have trained small models. Here is one doing a job most teams would now give to an LLM: sorting Riverside FC's support inbox into <code>refund_request</code>, <code>refund_status</code> and <code>other</code>. The 1,200 emails are synthetic, generated for the course with a known hidden rule: mixed English and Hinglish, typos, and 8% of labels deliberately flipped, the way two support agents disagree. Real test rows and what the model said:</p>
<div class="tbl"><table><thead><tr><th>email</th><th>label</th><th>model (confidence)</th></tr></thead><tbody>
<tr><td>return the amount the match was postponed booking BK2821</td><td>request</td><td>request (0.93) ✓</td></tr>
<tr><td>hi where is my refund please check booking season ticket price booking BK1222</td><td>status</td><td>status (0.73) ✓</td></tr>
<tr><td>season ticket price for saturday booking BK2362</td><td>status</td><td>other (0.91) ✗</td></tr>
<tr><td>status of my refund you said 7 working days booking BK2811</td><td>request</td><td>status (0.92) ✗</td></tr>
</tbody></table></div>
<p>Look at the two "mistakes". The labels are wrong and the model is right: those are the flipped 8%. The model is <b>TF-IDF + logistic regression</b>, the counting-and-weighting text classifier from scikit-learn. On 300 held-out emails, real run: <b>91.0% accuracy</b>, macro F1 0.907, <b>0.497 ms</b> per email on one CPU core, a <b>23 KB</b> model file, trained in a fraction of a second.</p>
<p>With 8% of labels flipped, even a perfect model would score only about 92%, so 91% is close to the ceiling. Would an LLM do better here? Probably not. Is it ever the right choice? Yes, and this lesson shows how to decide, then how to run the small model safely.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 500" role="img" aria-label="The real email classifier in production: 1,200 emails, TF-IDF and logistic regression, the confusion matrix, serving latency, a confidence gate to an LLM or agent, kick-off hour drift with PSI 0.613, new email types with low confidence, and the retraining loop"><g data-s="1"><rect class="n" x="16" y="20" width="150" height="92" rx="8"/><use href="#i-stack" x="24" y="28" width="34" height="34" class="ico"/><text class="t-l" x="110" y="50" text-anchor="middle">Inbox</text><text class="t-n" x="91" y="80" text-anchor="middle">1,200 emails</text><text class="t-s" x="91" y="98" text-anchor="middle">labelled, 3 classes</text><path class="ar" d="M168 66 L 200 66"/><text class="t-s" x="184" y="58" text-anchor="middle">split</text><text class="t-n" x="91" y="130" text-anchor="middle">900 train / 300 test</text></g><g data-s="2"><rect class="n-ai" x="204" y="20" width="170" height="92" rx="8"/><use href="#i-gear" x="212" y="28" width="32" height="32" class="ico-ai"/><text class="t-l" x="304" y="50" text-anchor="middle">TF-IDF</text><text class="t-n" x="289" y="80" text-anchor="middle">467 word + word-pair</text><text class="t-n" x="289" y="98" text-anchor="middle">features</text><path class="ar" d="M376 66 L 404 66"/><rect class="n-ai" x="408" y="20" width="170" height="92" rx="8"/><use href="#i-chip" x="416" y="28" width="32" height="32" class="ico-ai"/><text class="t-l" x="508" y="50" text-anchor="middle">Logistic</text><text class="t-n" x="493" y="80" text-anchor="middle">23 KB file</text><text class="t-n" x="493" y="98" text-anchor="middle">trains in under 1 s</text></g><g data-s="3"><text class="t-b" x="20" y="166">test set: true class (rows) vs predicted (columns)</text><text class="t-s" x="148" y="184" text-anchor="middle">request</text><text class="t-s" x="214" y="184" text-anchor="middle">status</text><text class="t-s" x="280" y="184" text-anchor="middle">other</text><text class="t-s" x="110" y="206" text-anchor="end">request</text><rect class="n-ok" x="118" y="190" width="60" height="28" rx="5"/><text class="t-l" x="148" y="209" text-anchor="middle">107</text><rect class="n" x="184" y="190" width="60" height="28" rx="5"/><text class="t" x="214" y="209" text-anchor="middle">4</text><rect class="n" x="250" y="190" width="60" height="28" rx="5"/><text class="t" x="280" y="209" text-anchor="middle">3</text><text class="t-s" x="110" y="238" text-anchor="end">status</text><rect class="n" x="118" y="222" width="60" height="28" rx="5"/><text class="t" x="148" y="241" text-anchor="middle">4</text><rect class="n-ok" x="184" y="222" width="60" height="28" rx="5"/><text class="t-l" x="214" y="241" text-anchor="middle">94</text><rect class="n" x="250" y="222" width="60" height="28" rx="5"/><text class="t" x="280" y="241" text-anchor="middle">6</text><text class="t-s" x="110" y="270" text-anchor="end">other</text><rect class="n" x="118" y="254" width="60" height="28" rx="5"/><text class="t" x="148" y="273" text-anchor="middle">4</text><rect class="n" x="184" y="254" width="60" height="28" rx="5"/><text class="t" x="214" y="273" text-anchor="middle">6</text><rect class="n-ok" x="250" y="254" width="60" height="28" rx="5"/><text class="t-l" x="280" y="273" text-anchor="middle">72</text><text class="t-n" x="20" y="300">accuracy 91.0% · macro F1 0.907 · 8% of labels are noise</text></g><g data-s="4"><path class="ar" d="M580 66 L 606 66"/><rect class="n-ok" x="610" y="20" width="96" height="92" rx="8"/><text class="t-l" x="658" y="42" text-anchor="middle">Serve</text><text class="t-n" x="658" y="62" text-anchor="middle">0.497 ms</text><text class="t-s" x="658" y="75" text-anchor="middle">per email</text><text class="t-n" x="658" y="92" text-anchor="middle">0.014 ms</text><text class="t-s" x="658" y="105" text-anchor="middle">in a batch</text></g><g data-s="5"><path class="ar" d="M658 114 L 658 156"/><path class="n-ai" d="M658 160 L700 196 L658 232 L616 196 Z"/><text class="t-b" x="658" y="194" text-anchor="middle">max p</text><text class="t-b" x="658" y="208" text-anchor="middle">≥ 0.7?</text><path class="ar" d="M614 196 L 470 196"/><text class="t-n" x="540" y="186" text-anchor="middle">yes: 267 of 300</text><text class="t-n" x="540" y="212" text-anchor="middle">92.1% right</text><rect class="n-ok" x="360" y="176" width="106" height="40" rx="8"/><text class="t-b" x="413" y="201" text-anchor="middle">auto-route</text><path class="ar-d" d="M658 234 L 658 268"/><rect class="n-fde" x="588" y="272" width="120" height="40" rx="8"/><text class="t-b" x="648" y="290" text-anchor="middle">LLM or agent</text><text class="t-s" x="648" y="305" text-anchor="middle">33 emails (11.0%)</text></g><g data-s="6"><rect class="n" x="16" y="330" width="330" height="160" rx="8"/><text class="t-b" x="26" y="350">drift: kick-off hours after a new schedule</text><text class="t-s" x="26" y="366">share of bookings: grey = training data, red = this month</text><rect class="bar-m" x="50" y="448.44" width="26" height="21.56" rx="2"/><rect class="bar-warn" x="78" y="464.94" width="26" height="5.06" rx="2"/><text class="t-s" x="77" y="484" text-anchor="middle">15:00</text><text class="t-s" x="63" y="443.44" text-anchor="middle">20%</text><text class="t-s" x="91" y="459.94" text-anchor="middle">5%</text><rect class="bar-m" x="122" y="436.12" width="26" height="33.88" rx="2"/><rect class="bar-warn" x="150" y="453.17" width="26" height="16.83" rx="2"/><text class="t-s" x="149" y="484" text-anchor="middle">17:00</text><text class="t-s" x="135" y="431.12" text-anchor="middle">31%</text><text class="t-s" x="163" y="448.17" text-anchor="middle">15%</text><rect class="bar-m" x="194" y="437.55" width="26" height="32.45" rx="2"/><rect class="bar-warn" x="222" y="438.21" width="26" height="31.79" rx="2"/><text class="t-s" x="221" y="484" text-anchor="middle">19:00</text><text class="t-s" x="207" y="432.55" text-anchor="middle">30%</text><text class="t-s" x="235" y="433.21" text-anchor="middle">29%</text><rect class="bar-m" x="266" y="447.89" width="26" height="22.11" rx="2"/><rect class="bar-warn" x="294" y="413.79" width="26" height="56.21" rx="2"/><text class="t-s" x="293" y="484" text-anchor="middle">21:00</text><text class="t-s" x="279" y="442.89" text-anchor="middle">20%</text><text class="t-s" x="307" y="408.79" text-anchor="middle">51%</text><text class="t-n" x="26" y="390">PSI 0.613 (above 0.25: act)</text><text class="t-s" x="26" y="406">a second sample on the old schedule: PSI 0.003</text></g><g data-s="7"><rect class="n-warn" x="362" y="330" width="342" height="98" rx="8"/><text class="t-b" x="372" y="350">new kinds of email the model never saw</text><text class="t-m" x="372" y="370">refund for my parking pass</text><text class="t-n" x="694" y="370" text-anchor="end">max p 0.434</text><text class="t-m" x="372" y="388">where is my metro combo ticket refund</text><text class="t-n" x="694" y="388" text-anchor="end">0.709</text><text class="t-m" x="372" y="406">kab milega parking refund</text><text class="t-n" x="694" y="406" text-anchor="end">0.791</text><text class="t-s" x="372" y="422">a new product: no words for it, unsure or wrong</text></g><g data-s="8"><rect class="n-ok" x="362" y="440" width="342" height="50" rx="8"/><text class="t-b" x="372" y="460">agents' corrections become new labels</text><text class="t-s" x="372" y="478">retrain, score on the fixed test set, then deploy</text><path class="ar-d" d="M706 466 L 714 466 L 714 66 L 708 66"/></g></svg>`,
        steps: [
          "The data: 1,200 labelled support emails in 3 classes, split into 900 for training and 300 for the test.",
          "TF-IDF turns each email into 467 numbers, one per word or word pair seen in at least 2 training emails. Logistic regression learns a weight for each number and each class. The whole model is a 23 KB file and trains in under a second.",
          "The test set: 107 of 114 refund requests, 94 of 104 status questions and 72 of 82 others are right. Accuracy 91.0%, macro F1 0.907. Many of the 27 errors are the deliberately flipped labels.",
          "Serving: 0.497 ms per email one at a time, 0.014 ms each in a batch, on one CPU core. That is about 2,000 emails per second per core without batching.",
          "A confidence gate: when the top class probability is at least 0.7 (267 of 300 emails), the model routes the email itself, and 92.1% of those are right. The other 33 (11.0%) go to an LLM or a person.",
          "Drift. The no-show model from earlier lessons uses kick-off hour as a feature. A new competition moves 51% of games to 21:00, against 20% in training. PSI, a drift score, is 0.613, well above the usual 0.25 alarm level. A second sample on the old schedule scores 0.003.",
          "New kinds of email: a parking-pass refund and a metro-combo refund are products the model never saw. Its top probability drops to 0.434, 0.709 and 0.791, so the gate sends some of these on, but not all.",
          "The loop: the LLM's or the agents' answers on routed emails become new labels. Retrain, score on the same fixed test set, and deploy only if it is at least as good."
        ],
        cap: "The real email classifier as a production system: data, TF-IDF + logistic regression, the confusion matrix, serving latency, a confidence gate to an LLM or a person, drift (PSI 0.613), unseen email types and the retraining loop." },
      how: `<h4>How the classifier works</h4>
<p><b>TF-IDF</b> (term frequency × inverse document frequency) scores each word or word pair in an email: frequent in this email, rare across emails, means a high score. scikit-learn computes:</p>
<div class="formula">tfidf(t, d) = count(t in d) × idf(t)    idf(t) = ln((1 + n) / (1 + df(t))) + 1<br>then each email's vector is scaled to length 1</div>
<p>n is the number of emails and df(t) the number containing t. Logistic regression (lesson 4), with one weight vector per class and a softmax over the 3 scores, then learns which n-grams point where. The real top weights read like a support agent's rules of thumb: <code>please refund</code> 1.51 and <code>refund</code> 1.25 for requests; <code>please check</code> 1.26 and <code>kab milega</code> ("when will I get it") 1.15 for status; <code>thanks</code> 1.21 and <code>lost my</code> 0.91 for other. You can show these to an auditor.</p>
<h4>Reading the result</h4>
<p>Per class, recall (share of each true class found) is 107/114 = 93.9% for requests, 94/104 = 90.4% for status and 72/82 = 87.8% for other. Macro F1 averages the three classes' F1 equally (0.907), so the smallest class counts as much as the largest. The <b>noise ceiling</b>: if 8% of test labels are wrong, a model that is always right about the truth still "misses" about 8% of the time. Arithmetic: about 100% − 8% = 92% at best, and we have 91.0%. More model capacity cannot buy much here; cleaner labels can.</p>
<h4>Cost and latency arithmetic</h4>
<p>The same job as an LLM call: a prompt that names the three labels is 46 tokens, and the average email is 12.3 tokens (real count with tiktoken's o200k_base tokenizer), so about 58 input tokens plus a few output tokens per email.</p>
<div class="formula">per 1 million emails:<br>small model:  1,000,000 × 0.497 ms = 497 s ≈ 8.3 minutes of one CPU core   (batched: 14 s)<br>LLM:          1,000,000 × ~58 = ~58 million input tokens + ~1–5 million output tokens, billed per token</div>
<p>Multiply by your provider's current price per million tokens; the gap is several orders of magnitude at any realistic price. Latency differs as much. Airbnb measured frontier APIs at about 900 ms median on its classification task (AI Module 10, lesson 25). That is about 1,800 times our 0.497 ms, and you also get network hops, rate limits and outages.</p>
<p><b>Try it:</b> the cost widget below lets you set request volume, tokens per call and the share routed away from the expensive model. Set routing to 89% (the share the confidence gate keeps) and see what that does to an LLM bill.</p>`,
      widget: "cost",
      deep: `<h4>When a small trained model beats an LLM</h4>
<p>Prefer the classic model when most of these hold:</p>
<ol>
<li><b>A fixed label set</b> that changes rarely (3 email classes, fraud or not, will this fan buy).</li>
<li><b>Labelled data exists or is cheap</b> (agents already tag tickets; an LLM can pre-label and people correct).</li>
<li><b>High volume or a tight latency budget.</b> Airbnb's policy check runs thousands of times a minute under 200 ms.</li>
<li><b>Tabular or numeric inputs.</b> Gradient boosting on a no-show table (lesson 7) is what LLMs are worst at.</li>
<li><b>You need a tunable score</b>: a calibrated probability and a threshold you can move (lessons 4 and 9).</li>
<li><b>Privacy, cost control or audit</b>: runs on your own CPU, and its weights can be read.</li>
</ol>
<p>Prefer an LLM when there are no labels yet (zero-shot on day one), the categories change weekly, the output is open-ended text, the task needs reasoning over long documents, or volume is low enough that the bill does not matter. Those are the conditions Airbnb gives for staying with a prompt (AI Module 10, lesson 25).</p>
<h4>The patterns in between</h4>
<ul>
<li><b>Cascade</b>: small model first, LLM only below a confidence threshold. At 0.7, 89% of emails never reach the LLM. Note the honest number, though: accuracy on the kept emails only rose from 91.0% to 92.1%, because most errors here are confident label noise. A gate catches uncertainty, not mislabels.</li>
<li><b>Distillation</b>: an LLM labels thousands of examples, people check a sample, and a small model learns from them. Airbnb's fine-tuned 2-billion-parameter classifier is the large-scale version: max F1 0.902 against 0.884 for the best frontier model on a concise prompt, at a 35 ms median, with frontier APIs costing roughly 77 to 174 times as much at its traffic.</li>
<li><b>LLM as feature extractor</b>: the LLM or an embedding model turns messy text into fields or vectors, and a classic model makes the decision.</li>
</ul>
<h4>Drift, measured</h4>
<p>Three things can change: the inputs (<b>data drift</b>, P(x)), the class mix (<b>label drift</b>, P(y)), or the rule itself (<b>concept drift</b>, P(y | x), such as a new refund policy). The <b>population stability index</b> compares a feature's binned distribution now with training:</p>
<div class="formula">PSI = Σ over bins (actual% − expected%) × ln(actual% / expected%)<br>kick-off 21:00: (0.511 − 0.201) × ln(0.511 / 0.201) = 0.310 × 0.933 = 0.289<br>15:00: 0.217 · 17:00: 0.108 · 19:00: 0.000 → total ≈ 0.615 on rounded shares (0.613 exact)</div>
<p>A common rule of thumb from credit scoring: below 0.1 stable, 0.1 to 0.25 worth a look, above 0.25 act. PSI says the inputs moved, not that accuracy fell. Confirm with fresh labels before retraining in a panic. For text, track the out-of-vocabulary rate and the confidence histogram: the parking-pass emails scored 0.434 to 0.791 because the model had no words for them.</p>`,
      code: [
        { t: "The email classifier: train, score, time, size and a confidence gate (real run; timings vary by machine, run.py recorded 0.497 ms)", lang: "Python", src: String.raw`import sys, time, pickle, numpy as np
sys.path.insert(0, "ml"); import data                 # the course's synthetic email generator
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score, confusion_matrix

texts, y, labels = data.emails()                      # 1,200 emails, 3 classes
Xtr, Xte, ytr, yte = train_test_split(texts, y, test_size=0.25, random_state=0, stratify=y)
t = time.perf_counter()
clf = make_pipeline(TfidfVectorizer(ngram_range=(1, 2), min_df=2), LogisticRegression(max_iter=2000)).fit(Xtr, ytr)
print(f"trained in {time.perf_counter() - t:.2f} s on {len(Xtr)} emails, {len(clf[0].vocabulary_)} features")
pred = clf.predict(Xte)
print("accuracy", round(accuracy_score(yte, pred), 3), " macro F1", round(f1_score(yte, pred, average="macro"), 3))
print(confusion_matrix(yte, pred))
t = time.perf_counter(); [clf.predict([e]) for e in Xte[:100]]
print(f"one at a time: {(time.perf_counter() - t) * 10:.3f} ms per email   model file: {len(pickle.dumps(clf)) / 1024:.0f} KB")
conf = clf.predict_proba(Xte).max(1)
for th in (0.6, 0.7, 0.8):                            # confidence gate: below th goes to a fallback
    keep = conf >= th
    print(f"gate {th}: auto {keep.mean():.1%} of emails, accuracy on those {accuracy_score(np.array(yte)[keep], pred[keep]):.3f}")

# Real output of this script:
# trained in 0.02 s on 900 emails, 467 features
# accuracy 0.91  macro F1 0.907
# [[107   4   3]
#  [  4  94   6]
#  [  4   6  72]]
# one at a time: 0.359 ms per email   model file: 23 KB
# gate 0.6: auto 94.3% of emails, accuracy on those 0.919
# gate 0.7: auto 89.0% of emails, accuracy on those 0.921
# gate 0.8: auto 70.7% of emails, accuracy on those 0.910` },
        { t: "Drift check with the population stability index (real run)", lang: "Python", src: String.raw`import sys, numpy as np
sys.path.insert(0, "ml"); import data

def psi(expected, actual, bins):
    """Population stability index: how far a feature's distribution has moved from the training data."""
    e = np.histogram(expected, bins)[0] / len(expected) + 1e-6
    a = np.histogram(actual, bins)[0] / len(actual) + 1e-6
    return float(np.sum((a - e) * np.log(a / e)))

train = data.no_show()[0]["kickoff_hour"]                            # 6,000 bookings the model was trained on
rng = np.random.default_rng(16); hours, bins = [15, 17, 19, 21], [14, 16, 18, 20, 22]
new = rng.choice(hours, 2000, p=[0.05, 0.15, 0.3, 0.5])             # a new competition: far more 21:00 games
same = rng.choice(hours, 2000, p=[0.2, 0.3, 0.3, 0.2])              # a later month, same schedule
for name, x in (("train", train), ("same", same), ("new", new)):
    print(f"{name:5s} share per kick-off hour:", np.round(np.histogram(x, bins)[0] / len(x), 3))
print("same schedule PSI", round(psi(train, same, bins), 3))
print("new schedule  PSI", round(psi(train, new, bins), 3))

# Real output of this script:
# train share per kick-off hour: [0.196 0.308 0.295 0.201]
# same  share per kick-off hour: [0.195 0.286 0.316 0.202]
# new   share per kick-off hour: [0.046 0.153 0.29  0.511]
# same schedule PSI 0.003
# new schedule  PSI 0.613` }
      ],
      prod: `<p><b>Running it in production</b> is mostly the system around the 23 KB file.</p>
<ul>
<li><b>Ship the whole pipeline as one artifact.</b> Save the fitted <code>Pipeline</code> (vectoriser + model), so serving cannot use different preprocessing from training (<b>training–serving skew</b>). Version it with the training data snapshot, code commit and test scores. Never unpickle a file from an untrusted source: pickle can run code.</li>
<li><b>Serve it simply.</b> An in-process call or a small HTTP service on CPU; batch when you can (0.014 ms against 0.497 ms per email).</li>
<li><b>Monitor four layers.</b> System: p50/p99 latency and errors. Inputs: PSI per feature, email length, unknown-word rate. Outputs: predicted class mix, confidence histogram, share sent to the fallback. Quality: weekly accuracy on a fresh labelled sample, from agents' corrections.</li>
<li><b>Retrain on purpose.</b> On a schedule (monthly) and on alarms (PSI above 0.25, the fallback share rising, quality falling). Compare the new model with the old on the same fixed test set and on a recent labelled set. Run it in shadow mode first, and keep one-click rollback.</li>
<li><b>Fix labels, not just models.</b> At a 92% noise ceiling, an hour spent relabelling confusing emails beats a week of tuning.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "For a fixed label set with labelled data and real volume, I start with a small model. TF-IDF plus logistic regression sorted support emails at 91% accuracy, near the 92% ceiling set by label noise, in half a millisecond on one CPU core, from a 23 KB file. An LLM call costs tokens and about a second. I keep the LLM for what the small model cannot handle: low-confidence or brand-new emails behind a 0.7 gate (11% of traffic), and labelling data for retraining. In production I version the pipeline, watch PSI and confidence, and retrain only when the new model beats the old one on the same test set."</div>
<p><b>Next:</b> the module project puts all of this together: train, evaluate and ship one small model on a Riverside FC dataset, then argue honestly whether an LLM would have done better.</p>`,
      quiz: [
        { q: "The email classifier scores 91.0% on a test set where about 8% of labels are known to be wrong. What is the best next step to improve the measured accuracy?", o: ["Switch to a much larger model", "Clean the labels: with 8% noise even a perfect model scores about 92%, so model changes can add at most about one point", "Raise the confidence threshold to 0.99", "Add more TF-IDF n-grams"], a: 1, why: "The noise ceiling is about 100% − 8% = 92%. Several of the model's \"errors\" are correct predictions against flipped labels. Relabelling helps both training and measurement; a bigger model cannot beat wrong answers in the answer key." },
        { q: "PSI for kick-off hour is 0.613 after a schedule change. What does that tell you, and what do you do?", o: ["The model's accuracy has dropped by 61.3%", "The input distribution has moved a lot (above the 0.25 rule of thumb). Check quality on fresh labelled data, and retrain or recalibrate if it has fallen", "Nothing: PSI only matters for text", "Delete the kick-off hour feature at once"], a: 1, why: "PSI measures how far inputs moved, not how much accuracy changed. It is an alarm that triggers a check with fresh labels, then a decision to retrain, reweight or recalibrate." },
        { q: "Which situation most favours an LLM with a prompt over a small trained classifier?", o: ["2,000 requests per second with a 50 ms budget and 100,000 labelled examples", "A brand-new task with no labels, categories that change every week, and a few hundred requests a day", "Predicting no-shows from a table of numeric booking features", "A fraud score that needs a threshold you can tune"], a: 1, why: "No labels, a moving label set and low volume are where a prompt wins: you start today and the cost is small. High volume, tight latency, tabular inputs and a tunable threshold all favour a trained model." }
      ]
    }
],
  questions: [
{
    q: "Walk me through a machine learning project end to end. How do you know the model is actually useful?",
    l: "ml basics",
    a: `<h4>What they are testing</h4><p>Whether you know the loop (data, split, train, predict, evaluate) and, above all, whether you judge a model against a baseline instead of quoting one impressive number.</p>
<h4>Answer</h4><p>I start from the decision: what will be predicted, for whom, and at what moment. That fixes the <b>label</b> (for ticket no-shows, "the seat stayed empty", known only after the match) and the <b>features</b> I may use (only what exists at booking time).</p>
<p>Then the loop. <b>Data</b>: one row per example. Categories become numbers, for example one-hot payment type. <b>Split</b>: a training set to learn from and a held-out test set, stratified, and by time if the model predicts the future. <b>Train</b>: start with a simple model, such as logistic regression on standardised features. <b>Predict</b>: probabilities, then a threshold. <b>Evaluate</b>: on the test set, against a baseline.</p>
<p>On the course's no-show data (6,000 bookings, 18.7% no-shows) logistic regression trained in 4.4 ms and scored 82.7% accuracy. That sounds good until you see that "everyone shows up" scores 81.3%. So I look at a ranking metric: ROC AUC 0.71 against 0.50 for a coin. Because the data is synthetic I could also score the true hidden rule without its noise: 0.722. The model is near the ceiling, so better features, not a bigger model, are the lever.</p>
<p>"Useful" finally means the business metric moves: more resold seats or fewer wasted reminders. So I set the threshold from costs and plan monitoring for when labels arrive.</p>
<h4>Trade-offs</h4><ul><li>A simple model first gives a baseline and an explanation; complex models must beat it on the same folds.</li><li>Accuracy is fine for balanced classes; for rare positives use AUC, PR AUC and precision and recall at the chosen threshold.</li></ul>
<h4>Common mistakes</h4><ul><li>No trivial baseline.</li><li>Features that are not available at prediction time.</li><li>Tuning on the test set.</li><li>Treating 0.5 as the natural threshold.</li></ul>`,
    follow: ["What baseline would you use for regression? → Predict the training mean (attendance MAE 3,663 vs 1,645 for linear regression).", "Why not just use accuracy? → With 18.7% positives, doing nothing scores 81.3%; accuracy hides whether you catch the positives.", "How would you know when to stop improving? → When you are close to a noise ceiling, or the business metric stops moving."]
  },
  {
    q: "When would you train a small classic ML model instead of writing rules or calling an LLM?",
    l: "scenario",
    a: `<h4>What they are testing</h4><p>Judgement: can you pick the cheapest tool that solves the problem, and justify it with data, latency and cost?</p>
<h4>Answer</h4><p>I place the problem on three axes.</p>
<p><b>Can a person write the rule?</b> If "flag refunds above ₹50,000 from accounts younger than 14 days" captures it, write the rule: it is free, instant and auditable. When the signal is spread over many weak features (lead time, distance, rain, past behaviour, app use), people cannot weigh them by hand. That is where learning from examples wins.</p>
<p><b>Is there labelled history?</b> A trained model needs past examples with known outcomes. A club with seasons of bookings and attendance records has them. Without labels, start by collecting them, or use an LLM zero-shot while you do.</p>
<p><b>What are the volume, latency and input type?</b> For structured rows (numbers and categories) a small model is the natural fit. Logistic regression on the no-show data trained in 4.4 ms and scores thousands of rows in under a millisecond, on a CPU, with explainable weights. For short text in a fixed set of classes, a TF-IDF plus logistic classifier reached 91% accuracy in the course's lesson 16 and is a 23 KB file. LLMs win on open-ended language, many changing classes, little or no labelled data, and reasoning across long documents.</p>
<p>A common production pattern combines them: an LLM labels data or handles the rare hard cases, and a small model serves the high-volume path. Airbnb's move to fine-tuned classifiers (AI Module 10, lesson 25) is the same reasoning.</p>
<h4>Trade-offs</h4><ul><li>A small model needs labels, retraining and drift monitoring.</li><li>An LLM costs per call, adds latency and is harder to calibrate, but needs no training data.</li><li>Rules are brittle but transparent.</li></ul>
<h4>Common mistakes</h4><ul><li>Reaching for an LLM on tabular data.</li><li>Training a model when a three-line rule would do.</li><li>Ignoring the cost of collecting labels.</li></ul>`,
    follow: ["How would you get labels cheaply? → Log outcomes you already observe (attendance, chargebacks), or have an LLM label a sample and check it with humans.", "How do you compare an LLM with a small model fairly? → The same held-out set, the same metric, plus cost and latency per prediction."]
  },
  {
    q: "What is data leakage? Give examples and explain how you detect and prevent it.",
    l: "ml basics",
    a: `<h4>What they are testing</h4><p>Whether you have been burned by a too-good score, and whether you know leakage takes several forms, not just "test data in training".</p>
<h4>Answer</h4><p><b>Leakage</b> is when the model trains on information it will not have at prediction time. The offline score is then inflated and collapses in production.</p>
<p>A real example from the course: a no-show model scored ROC AUC 0.71. Adding <code>refund_requested</code> raised it to 0.905. That column is filled in after the match: 70.1% of no-shows asked for a refund vs 1.9% of fans who came. At booking time it is always empty. Its weight, 1.689, was 2.7 times the next largest.</p>
<p>The forms I check for:</p>
<ul><li><b>Target leakage</b>: features recorded after the label (refunds, "account closed", resolution codes).</li><li><b>Contamination</b>: the same customer or duplicate rows in train and test. Fix with group splits.</li><li><b>Preprocessing leakage</b>: scalers, imputers or encoders fitted on all data. Small for scaling with 6,000 rows (identical CV scores in a real run), large for target encoding (lesson 8: train AUC 0.963, test 0.585).</li><li><b>Temporal leakage</b>: a random split when the model predicts the future, or aggregates computed over the whole period.</li><li><b>Test-set overuse</b>: tuning until the test score looks good.</li></ul>
<p>To detect it: audit when each feature becomes available; be suspicious of big jumps and of one dominant feature; compare a time split with a random split; and compare offline with online performance. To prevent it: build features with point-in-time joins, put all preprocessing inside a pipeline, use group or time splits, and lock the test set.</p>
<h4>Trade-offs</h4><p>Strict point-in-time features cost engineering effort (a feature store or careful SQL), but the alternative is a model that only works offline.</p>
<h4>Common mistakes</h4><ul><li>Celebrating the 0.905.</li><li>Fitting a scaler before cross-validation "because it is harmless".</li><li>Forgetting that labels arrive late, which needs a gap in time splits.</li></ul>`,
    follow: ["How does a pipeline prevent preprocessing leakage? → cross_val_score refits every step on each training fold only.", "What is a point-in-time join? → Join each training row with the latest feature value whose timestamp is at or before the prediction time."]
  },
  {
    q: "Your model has AUC 0.90 offline but 0.70 in production. How do you debug it?",
    l: "scenario",
    a: `<h4>What they are testing</h4><p>A structured debugging approach for the offline/online gap: leakage, split design, training–serving skew and drift.</p>
<h4>Answer</h4><p>I treat the offline number as the suspect first. A drop that large is usually an offline bug, not bad luck.</p>
<ol><li><b>Leakage audit.</b> For every feature, when is it known relative to the prediction? In the course's no-show data one post-match column moved AUC from 0.71 to 0.905. Removing it gives the honest number. I also look at feature importance: one feature far above the rest is a red flag.</li>
<li><b>Re-split like production.</b> Retrain on older data and test on the newest period. If offline AUC drops towards 0.70, the gap was a random split hiding time effects. On synthetic, non-drifting data the two agree (0.71 vs 0.709); real data rarely does.</li>
<li><b>Training–serving skew.</b> Log the exact feature vectors used online and recompute them offline for the same rows. Differences point to a different code path, units, defaults for missing values, or stale lookups.</li>
<li><b>Drift.</b> Compare feature distributions and the score distribution now vs training (PSI, lesson 16). A new competition schedule, prices or app version can move them.</li>
<li><b>Label definition.</b> Check that production labels mean the same thing and are complete. Late labels make recent performance look worse.</li>
<li><b>Noise.</b> Make sure the production estimate has enough positives. The standard error on a few hundred rows is several points.</li></ol>
<h4>Trade-offs</h4><p>Retraining often hides the problem without fixing it. Find the cause first, then decide whether to fix features, change the split, or retrain on a schedule.</p>
<h4>Common mistakes</h4><ul><li>Assuming drift without checking for leakage.</li><li>Comparing production AUC over a different population or label window from the offline one.</li><li>Not logging the online features.</li></ul>`,
    follow: ["What would you log at serving time? → Model version, the feature vector, the score, the threshold decision and a request id to join with the label later.", "How quickly can you measure online AUC for no-shows? → Only after each match; use the flag rate and score distribution as label-free early warnings."]
  },
  {
    q: "Implement linear regression with gradient descent in NumPy. Derive the gradient.",
    l: "coding",
    a: `<h4>What they are testing</h4><p>That you can derive and code the core training loop behind every neural network, handle convergence and divergence, and test it against a known answer.</p>
<h4>Answer</h4><p>Model: ŷ = Xw + b. Loss: MSE = (1/n) Σ (ŷᵢ − yᵢ)². Differentiate. With residual eᵢ = ŷᵢ − yᵢ, ∂MSE/∂w = (2/n) Xᵀe and ∂MSE/∂b = (2/n) Σ eᵢ = 2·mean(e). Each step moves against the gradient: w ← w − lr·∂MSE/∂w.</p>
<p>Practical points: standardise features first so one learning rate suits every direction. Stop when the relative improvement is tiny. Raise an error if the loss increases, which means the learning rate is above the stability limit (1/λmax of XᵀX/n). Cost is O(n·d) per step and O(d) memory beyond the data.</p>
<p>Tests: compare with <code>np.linalg.lstsq</code> on the real attendance data (all 600 matches, so the intercept is the all-match mean, 23,537); recover an exact line; and check that a bad learning rate fails loudly. All three pass in the real run below.</p>
<h4>Trade-offs</h4><p>For 7 features the closed form is faster and exact. Gradient descent matters when d or n is large, when data streams in mini-batches, or when the loss has no closed form (logistic regression, neural networks).</p>
<h4>Common mistakes</h4><ul><li>Forgetting the factor 2 or the 1/n, which silently changes the effective learning rate.</li><li>Not scaling features.</li><li>Treating a rising loss as "converged".</li><li>Updating w before computing b's gradient from the same residuals.</li></ul>`,
    code: [{ t: "Gradient descent for linear regression with three tests (real run)", lang: "Python", src: String.raw`import numpy as np
import data

def fit_gd(X, y, lr=0.1, steps=1000, tol=1e-10):
    """Batch gradient descent for linear regression on MSE. X must be standardised."""
    n, d = X.shape
    w, b = np.zeros(d), 0.0
    prev = np.inf
    for step in range(steps):
        err = X @ w + b - y                      # residuals, shape (n,)
        mse = np.mean(err ** 2)
        if not np.isfinite(mse) or mse > prev:   # the loss went up: the step overshoots
            raise ValueError(f"diverged at step {step} (MSE {prev:,.0f} -> {mse:,.0f}): lower the learning rate")
        if prev - mse < tol * prev: break        # converged: relative improvement is tiny
        prev = mse
        w -= lr * (2 / n) * (X.T @ err)          # dMSE/dw
        b -= lr * 2 * err.mean()                 # dMSE/db
    return w, b, step

# test 1: matches the least-squares solution on the attendance data
Ad, att = data.attendance()
A = np.column_stack([Ad[c] for c in Ad]).astype(float)
Z = (A - A.mean(0)) / A.std(0)
w, b, steps = fit_gd(Z, att)
theta = np.linalg.lstsq(np.column_stack([np.ones(len(Z)), Z]), att, rcond=None)[0]
print("steps", steps, "| max weight diff vs lstsq", float(np.max(np.abs(w - theta[1:]))), "| intercept", round(b), round(theta[0]))
assert np.allclose(w, theta[1:], atol=1.0) and abs(b - theta[0]) < 1.0

# test 2: a tiny exact line y = 3x + 2 is recovered
x = np.array([[-1.0], [0.0], [1.0]]); w2, b2, _ = fit_gd(x, 3 * x[:, 0] + 2)
print("y = 3x + 2 ->", round(w2[0], 4), round(b2, 4)); assert abs(w2[0] - 3) < 1e-3 and abs(b2 - 2) < 1e-3

# test 3: a learning rate above the stability limit raises instead of returning garbage
try: fit_gd(Z, att, lr=1.05); print("no error?!")
except ValueError as e: print("lr 1.05:", e)

# Real output of this script (run from the ml/ folder):
# steps 62 | max weight diff vs lstsq 0.0023762202858961246 | intercept 23536 23537
# y = 3x + 2 -> 3.0 2.0
# lr 1.05: diverged at step 1 (MSE 576,431,966 -> 708,347,584): lower the learning rate` }],
    follow: ["How would you make it stochastic? → Shuffle the rows and update on mini-batches of, say, 32; lower or decay the learning rate.", "How would you add L2 regularisation? → Add λ·w to the gradient of w (ridge), leaving b out.", "Why check for a rising loss before the convergence test? → A rising loss makes the improvement negative, which would pass a 'tiny improvement' stop test and return garbage as if converged."]
  },
  {
    q: "Normal equation or gradient descent: when do you use each, and why does gradient descent sometimes diverge?",
    l: "deep",
    a: `<h4>What they are testing</h4><p>Whether you understand the numerical side: complexity, conditioning, the role of feature scaling and the stability limit on the learning rate.</p>
<h4>Answer</h4><p>The <b>normal equation</b> θ = (XᵀX)⁻¹Xᵀy solves least squares exactly. It costs about n·d² to form XᵀX plus d³ to solve. Libraries use QR or SVD instead of the explicit inverse for numerical stability. On the course's attendance data (7 features) it is instant, and gradient descent at learning rate 0.1 reached the same weights within 50 steps.</p>
<p><b>Gradient descent</b> costs n·d per step. Use it when d is large (d³ hurts), when data does not fit in memory (mini-batch SGD), or when there is no closed form: logistic regression, neural networks.</p>
<p><b>Why it diverges:</b> on MSE the update is a linear map, and plain gradient descent is stable only when lr &lt; 1/λmax, where λmax is the largest eigenvalue of XᵀX/n (it would be 2/λmax for a loss without the factor 2). For the standardised attendance features the eigenvalues ran from 0.81 to 1.189, so the limit was 0.841. In real runs, lr 1.05 grew the RMSE from 24,251 to 26,929 to 30,157 and passed 12 million by step 20. lr 0.001 was stable but still at 13,391 after 300 steps.</p>
<p><b>Condition number</b> (λmax/λmin) sets the speed. Unscaled features (price in hundreds of rupees, derby as 0/1) give a huge spread: a learning rate small enough for the steep direction crawls along the flat one. Standardising brings the eigenvalues close together. Momentum and Adam (lesson 13) also help.</p>
<h4>Trade-offs</h4><p>Exact and parameter-free (normal equation) vs scalable and general (gradient descent). Highly correlated features make XᵀX near-singular, so both get unstable weights; ridge adds λI and fixes the conditioning.</p>
<h4>Common mistakes</h4><ul><li>Inverting XᵀX explicitly.</li><li>Tuning the learning rate without scaling features.</li><li>Calling a diverged run "converged" because the loop finished.</li></ul>`,
    follow: ["What does ridge do to the normal equation? → θ = (XᵀX + λI)⁻¹Xᵀy; λ lifts every eigenvalue and shrinks the weights.", "How do you pick a learning rate in practice? → Try values a factor of 10 apart (0.001, 0.01, 0.1) and keep the largest that decreases the loss smoothly."]
  },
  {
    q: "Explain precision, recall and F1. How do you choose a classification threshold?",
    l: "ml basics",
    a: `<h4>What they are testing</h4><p>Whether you can reason from a confusion matrix to a business decision, instead of defaulting to 0.5 or to accuracy.</p>
<h4>Answer</h4><p>With "positive" meaning the event you act on (here: a ticket no-show), every prediction is TP, FP, FN or TN. <b>Precision</b> = TP/(TP+FP): of the flags, how many are right. <b>Recall</b> = TP/(TP+FN): of the real positives, how many you catch. <b>F1</b> is their harmonic mean, 2PR/(P+R), which is high only when both are.</p>
<p>A real example on 1,500 test bookings (280 no-shows): at threshold 0.5, TP 33, FP 13, FN 247, TN 1,207. Precision 0.72, recall 0.12, accuracy 82.7%. At 0.2: TP 169, FP 378, so precision 0.31 and recall 0.60. Same model; only the cut moved. The best F1 over all thresholds is 0.424 at 0.243.</p>
<p>How I choose: (1) <b>costs</b>. If a missed no-show costs four times a false alarm, total cost = FP + 4·FN is 822 at 0.2, 886 at 0.3 and 1,001 at 0.5. With calibrated probabilities the optimum is p &gt; C_FP/(C_FP + C_FN) = 0.2. (2) <b>Capacity</b>. If the team can act on 250 cases per match, take the top 250 by score. (3) <b>Constraints</b>, such as "precision at least 0.5": pick the lowest threshold that meets it. In every case choose on validation data and report test precision and recall at that threshold.</p>
<h4>Trade-offs</h4><p>F1 assumes misses and false alarms cost the same, which is rarely true. Use F-beta (β &gt; 1 favours recall) or explicit costs instead.</p>
<h4>Common mistakes</h4><ul><li>Reporting accuracy on imbalanced data.</li><li>Leaving the threshold at 0.5.</li><li>Choosing the threshold on the test set.</li><li>Forgetting that class weights shift the scores, so the old threshold no longer means the same thing.</li></ul>`,
    follow: ["What is specificity? → TN/(TN+FP): of the negatives, how many you leave alone; 1,207/1,220 = 0.989 at 0.5.", "Precision at k? → The precision among the top k scores; the right metric when capacity is fixed."]
  },
  {
    q: "ROC AUC vs PR AUC: when do you use each? And what is calibration?",
    l: "deep",
    a: `<h4>What they are testing</h4><p>Whether you know what each metric is blind to, especially with rare positives, and that a good ranking does not mean good probabilities.</p>
<h4>Answer</h4><p><b>ROC AUC</b> is the area under recall vs false-positive rate across all thresholds. It equals the probability that a random positive is scored above a random negative. On the course's no-show model it is 0.71, and a direct check on 100,000 random pairs also gave 0.71. It ignores the threshold and the base rate.</p>
<p>That base-rate blindness is the catch. The false-positive rate divides by all negatives, so with rare positives many false alarms barely move it. <b>PR AUC</b> (average precision) plots precision against recall, so false alarms hit it directly. Its random baseline is the positive rate. No-show model: PR AUC 0.403 vs 0.187 random. Fraud data with 0.9% positives: ROC AUC 0.855 looks fine, but PR AUC is 0.101. Use ROC AUC to compare rankings when classes are not too skewed. Use PR AUC, or precision at a fixed recall, when positives are rare and false alarms cost reviewer time.</p>
<p><b>Calibration</b> asks whether a score of 0.2 means a 20% chance. Check it by binning scores: the no-show model's five bins run from 0.052 predicted vs 0.057 observed to 0.387 vs 0.373. Summarise with the <b>Brier score</b>, mean (p − y)²: 0.136 vs 0.152 for always predicting the base rate. Gradient boosting on the same data had AUC 0.666 and Brier 0.147. Logistic regression tends to be calibrated because log loss is a proper scoring rule. Fix miscalibration with Platt scaling (a sigmoid) or isotonic regression on held-out data (<code>CalibratedClassifierCV</code>).</p>
<h4>Trade-offs</h4><p>Ranking metrics suit top-k workflows; calibration matters when probabilities are added up (expected empty seats), compared with a cost threshold, or shown to users. Isotonic regression is flexible but needs more data than Platt.</p>
<h4>Common mistakes</h4><ul><li>Quoting ROC AUC alone on a 1% problem.</li><li>Reading model scores as probabilities after class weighting or resampling.</li><li>Calibrating on the training data.</li></ul>`,
    follow: ["What does AUC 0.45 mean? → The ranking is slightly inverted; check for a flipped label or sign.", "Can a model have high AUC and bad calibration? → Yes; any monotone distortion of the scores keeps AUC and changes calibration."]
  },
{
  q: "Explain the bias–variance trade-off. Given a trained model, how do you tell which one it suffers from and what do you do about each?",
  l: "ml basics",
  a: `<h4>What they are testing</h4><p>Whether you can turn a textbook phrase into a diagnosis you would run on Monday: which numbers to look at, and which fix each pattern calls for.</p>
<h4>Answer</h4><p><b>Bias</b> is error from a model too simple for the signal: it is wrong in the same way whatever data you give it. <b>Variance</b> is error from a model so flexible that it changes a lot when the training data changes: it fits noise. For squared error the expected error on new data is bias² + variance + irreducible noise.</p>
<p>The diagnosis is to compare training and validation error. In AI Module 12, lesson 5 (real run, 40 synthetic attendance matches, noise standard deviation 1,500):</p>
<div class="tbl"><table><thead><tr><th>model</th><th>train RMSE</th><th>validation RMSE</th><th>reading</th></tr></thead><tbody>
<tr><td>degree 1</td><td>1,574</td><td>1,722</td><td>both high: bias</td></tr>
<tr><td>degree 3</td><td>1,406</td><td>1,472</td><td>good, at the noise floor</td></tr>
<tr><td>degree 15</td><td>1,173</td><td>1,603</td><td>train below the floor, big gap: variance</td></tr>
</tbody></table></div>
<p>Because the data was synthetic we could measure the parts directly over 300 fresh training sets: degree 1 had bias² 617,056 and variance 160,799; degree 15 had bias² 43,306 and variance 11,839,558.</p>
<p><b>Fixes.</b> High bias: more capacity (deeper trees, more rounds, a bigger network), better features (a cross term, a non-linear transform), less regularisation. High variance: more data (check a learning curve first), regularisation (ridge α 0.01 took degree 15 from 1,603 to 1,504), simpler model, early stopping, averaging (random forests).</p>
<h4>Trade-offs</h4><p>Most fixes move you along the curve rather than off it: regularisation buys variance with bias, and too much (ridge α 100: 2,060 / 2,041) underfits. More data is the one fix that lowers variance without raising bias, but it costs time and money, so use a learning curve to check whether it would help: logistic regression's gap closed with more rows, a full-depth tree's never did.</p>
<h4>Common mistakes</h4><ul><li>Looking only at validation error and not the gap.</li><li>Chasing training error below the noise floor.</li><li>Tuning on the test set, which turns test error into another training signal.</li><li>Assuming more data always helps a model that memorises every row.</li></ul>`,
  follow: ["How would you draw and read a learning curve? → Train on growing slices; if train and validation converge at a poor score it is bias, if a gap remains and shrinks with data, more data helps.", "Where does dropout fit in this picture? → It is a regulariser for neural networks: it reduces variance by preventing units from co-adapting (AI Module 12, lesson 13).", "Can a model have high bias and high variance at once? → Yes, e.g. a deep tree on badly chosen features; fix features first, then control capacity."]
},
{
  q: "L1 vs L2 regularisation: what does each do to the weights, why does L1 produce exact zeros, and when would you use each?",
  l: "deep",
  a: `<h4>What they are testing</h4><p>The geometry behind a familiar knob, and whether you know the practical consequences: feature selection, correlated features, scaling.</p>
<h4>Answer</h4><div class="formula">L2 (ridge):  loss + α × Σ w²<br>L1 (lasso):  loss + α × Σ |w|<br>elastic net: loss + α × (r × Σ |w| + (1 − r) / 2 × Σ w²)</div>
<p>L2 shrinks every weight smoothly towards zero but rarely to zero: its gradient, 2αw, gets weaker as w shrinks. L1's gradient is a constant α × sign(w), so it keeps pushing a small weight with the same force until it hits zero and stays there. Geometrically, the L1 constraint region is a diamond whose corners lie on the axes; the loss contours usually touch it at a corner, where some weights are exactly zero. The L2 region is a circle with no corners.</p>
<p>Real runs from AI Module 12, lesson 5: on a degree-15 polynomial, ridge α 0.01 shrank the largest weight from 77,310 to 12,719 and cut validation RMSE from 1,603 to 1,504, with all terms kept. Lasso α 10 kept only 4 of 15 terms (validation 1,509). On the no-show bookings, L1 logistic regression (scikit-learn 1.10: <code>LogisticRegression(alpha=30, l1_ratio=1, solver="saga")</code>) zeroed <code>pay_upi</code> and <code>pay_card</code> and kept <code>pay_cash</code>, exactly the column the synthetic rule uses, with test AUC unchanged at 0.710.</p>
<h4>Trade-offs</h4><ul><li><b>L1</b>: sparse, interpretable models and cheaper serving; but with correlated features it picks one somewhat arbitrarily and can flip between retrains.</li><li><b>L2</b>: stable with correlated features, spreads weight across them; no selection.</li><li><b>Elastic net</b>: sparsity with stability, one more knob.</li><li>Both need standardised features, because the penalty treats a weight on kilometres and a weight on a 0/1 flag the same way.</li></ul>
<h4>Common mistakes</h4><ul><li>Forgetting to scale before penalising.</li><li>Reading lasso's chosen features as causal.</li><li>Confusing the old <code>C</code> (inverse strength, deprecated in scikit-learn 1.10) with <code>alpha</code> (strength).</li><li>Not intercept-aware: the intercept is not penalised.</li></ul>`,
  follow: ["What is the Bayesian view? → L2 is a Gaussian prior on weights, L1 a Laplace prior; the MAP estimate gives the penalised solution.", "How do you choose α? → Cross-validation over a log grid (0.001 … 100), refit on all training data with the best α.", "Is weight decay in neural networks the same as L2? → For plain SGD yes; for Adam, decoupled weight decay (AdamW) differs from adding L2 to the loss."]
},
{
  q: "Write the split-finding step of a decision tree: given one numeric feature and binary labels, return the threshold with the lowest weighted Gini impurity. State the complexity.",
  l: "coding",
  a: `<h4>What they are testing</h4><p>That you understand how CART chooses splits, and can turn an O(n²) idea into an O(n log n) sweep with correct edge cases.</p>
<h4>Answer</h4><p><b>Brute force:</b> for each candidate threshold, scan all rows to count both sides: O(n²). <b>Better:</b> sort once by the feature, then sweep left to right keeping a running count of positives on the left; each candidate is O(1), so the whole search is O(n log n) for the sort plus O(n) for the sweep.</p>
<div class="formula">Gini(node) = 1 − p² − (1 − p)²<br>weighted = (n<sub>L</sub>/n) × Gini<sub>L</sub> + (n<sub>R</sub>/n) × Gini<sub>R</sub></div>
<p>Only cut between two <em>different</em> values (otherwise equal values would land on both sides), and use the midpoint as the threshold, which is what scikit-learn does. Real run: on the 8-row toy table from AI Module 12, lesson 6 it returns threshold 0.5 on weather with weighted Gini 0.1875; on the 4,500 no-show training rows it finds 1.5 for past_no_shows, 22.5 for days_ahead and 10.25 for distance_km, identical to scikit-learn's depth-1 tree on each column.</p>
<h4>Trade-offs</h4><p>A full tree repeats this for every feature at every node: about O(features × n log n) per level. Histogram-based boosting (LightGBM, scikit-learn's HistGradientBoosting) bins each feature into at most 255 buckets once, then sweeps bins instead of rows, which is much faster on large data at a tiny loss of precision.</p>
<h4>Common mistakes</h4><ul><li>Cutting between equal values.</li><li>Not weighting child impurity by size (a pure node of one row would always win).</li><li>Re-sorting inside the loop.</li><li>Forgetting the "no useful split" case (constant column), which should return none.</li></ul>`,
  code: [{ t: "Best Gini split on one feature, O(n log n), with tests (real run: ml/extra/b/q_split.py)", lang: "Python", src: String.raw`import numpy as np

def gini(pos, n):
    if n == 0: return 0.0
    p = pos / n; return 1.0 - p * p - (1 - p) * (1 - p)

def best_split(x, y):
    """Return (threshold, weighted_gini) of the best 'x <= t' split. Sort once, sweep once."""
    order = np.argsort(x, kind="stable"); xs, ys = x[order], y[order]
    n, total_pos = len(y), int(ys.sum())
    best = (None, gini(total_pos, n))            # no split at all
    left_pos = 0
    for i in range(1, n):                        # left = first i rows
        left_pos += ys[i - 1]
        if xs[i] == xs[i - 1]: continue          # can only cut between different values
        w = (i * gini(left_pos, i) + (n - i) * gini(total_pos - left_pos, n - i)) / n
        if w < best[1]: best = ((xs[i - 1] + xs[i]) / 2, w)
    return best

assert best_split(np.array([1., 2., 3., 4.]), np.array([0, 0, 1, 1])) == (2.5, 0.0)   # perfect split
assert best_split(np.array([5., 5., 5.]), np.array([0, 1, 0]))[0] is None            # constant column
weather = np.array([1, 1, 1, 0, 0, 0, 0, 1.]); label = np.array([1, 1, 1, 0, 0, 1, 0, 1])   # toy table, rain = 1
t, w = best_split(weather, label); print(f"toy weather: t={t} gini={w:.4f}")

from sklearn.tree import DecisionTreeClassifier
# Xtr, ytr, feat: the no-show training split (4,500 rows)
for col in ("past_no_shows", "days_ahead", "distance_km"):
    j = feat.index(col); t, w = best_split(Xtr[:, j], ytr)
    sk = DecisionTreeClassifier(max_depth=1).fit(Xtr[:, [j]], ytr).tree_
    print(f"{col}: ours t={t} gini={w:.4f} | sklearn t={sk.threshold[0]}")

# Real output:
# toy weather: t=0.5 gini=0.1875
# past_no_shows: ours t=1.5 gini=0.2977 | sklearn t=1.5
# days_ahead: ours t=22.5 gini=0.3019 | sklearn t=22.5
# distance_km: ours t=10.25 gini=0.3032 | sklearn t=10.25` }],
  follow: ["How would you handle a categorical feature with many values? → For binary targets, sort categories by their positive rate and sweep as if numeric (optimal for Gini); or one-hot / target-encode.", "How does this change for regression trees? → Replace Gini with variance (squared error); keep running sums of y and y² to make each candidate O(1).", "How do you handle missing values? → Try sending them left and right and keep the better side, as XGBoost and HistGradientBoosting do."]
},
{
  q: "Why does a fully grown decision tree overfit, and how do you control it? Which control would you choose in practice?",
  l: "ml basics",
  a: `<h4>What they are testing</h4><p>Whether you know trees as a capacity problem, can name the levers, and back the choice with evidence rather than habit.</p>
<h4>Answer</h4><p>A tree keeps splitting until each leaf is pure. With no limit it can give almost every training row its own leaf, so it memorises noise. Each split also halves the data, so deep leaves hold a handful of rows and their probabilities are unreliable. Real run on 4,500 synthetic no-show bookings (AI Module 12, lesson 6): the unlimited tree grew 1,105 leaves, scored 99.9% training accuracy and test AUC 0.545, while depth 5 (32 leaves) reached 0.641. Its test accuracy, 71.6%, was below the 81.3% you get by predicting that everyone shows up.</p>
<p><b>Controls</b>, with real test AUCs on the same data:</p>
<div class="tbl"><table><thead><tr><th>control</th><th>what it does</th><th>result</th></tr></thead><tbody>
<tr><td>max_depth 5</td><td>at most 5 questions in a row</td><td>32 leaves, 0.641</td></tr>
<tr><td>min_samples_leaf 100</td><td>no leaf smaller than 100 rows</td><td>34 leaves, 0.657</td></tr>
<tr><td>ccp_alpha 0.001</td><td>grow fully, then prune branches that cost more leaves than they save impurity</td><td>10 leaves, 0.667</td></tr>
</tbody></table></div>
<p>In practice I tune min_samples_leaf or ccp_alpha with cross-validation, because they adapt to where the data supports detail, while a fixed depth cuts every branch equally. And if accuracy matters more than reading the tree, I use an ensemble.</p>
<h4>Trade-offs</h4><p>A shallow tree is readable and stable but blocky; a pruned tree balances both; an ensemble (forest, boosting) wins on accuracy but loses the single readable flowchart and costs more to serve (a 300-tree forest predicted 1,000 rows in 28.3 ms against 0.09 ms for one tree).</p>
<h4>Common mistakes</h4><ul><li>Judging a tree by training accuracy.</li><li>Using accuracy at all on imbalanced labels: depth 1 scored 0.813, the same as guessing.</li><li>Treating a deep tree's structure as the truth; small data changes can flip the root split.</li></ul>`,
  follow: ["Why do random forests use fully grown trees then? → Averaging many decorrelated deep trees removes most of the variance while keeping their low bias.", "Can a tree extrapolate? → No: predictions are leaf averages, so it never predicts outside the training target range.", "How would you explain a tree's prediction to a business user? → Read the path: 'raining, and two or more past no-shows: 60.3% of similar bookings were no-shows'."]
},
{
  q: "Random forest vs gradient boosting: how do they work, what do they reduce, and when would you pick each? When would you pick neither?",
  l: "core",
  a: `<h4>What they are testing</h4><p>A precise mental model of bagging and boosting, and the judgement to start from a baseline instead of assuming ensembles always win.</p>
<h4>Answer</h4><p><b>Random forest</b>: grow hundreds of deep trees in parallel, each on a bootstrap sample (n rows drawn with replacement) and each split limited to a random subset of columns; average their probabilities. Deep trees have low bias and high variance; averaging decorrelated trees cuts the variance: Var(average) = ρσ² + (1 − ρ)σ²/B.</p>
<p><b>Gradient boosting</b>: start from a constant, then add shallow trees one at a time, each fitted to the current errors (residuals for squared loss, y − p for log loss), scaled by a learning rate: F<sub>m</sub> = F<sub>m−1</sub> + η × tree<sub>m</sub>. It reduces bias step by step and overfits if run too long.</p>
<p>Real runs from AI Module 12, lesson 7. On a synthetic kit-upsell set whose rule is thresholds and interactions: logistic 0.788 AUC, forest 0.885, boosting 0.884, both at the noise ceiling. On no-show, whose rule is nearly linear: logistic 0.710, forest 0.678, boosting 0.666. Boosting rounds: train AUC 0.776 → 1.000 and test 0.679 → 0.628 from 10 to 1,000 rounds; early stopping chose 28 rounds and scored 0.674.</p>
<h4>Trade-offs</h4><div class="tbl"><table><thead><tr><th></th><th>forest</th><th>boosting</th></tr></thead><tbody>
<tr><td>tuning</td><td>defaults work</td><td>rounds, learning rate, depth; needs early stopping</td></tr>
<tr><td>more trees</td><td>never hurts accuracy</td><td>overfits</td></tr>
<tr><td>serving</td><td>heavy: 28.3 ms per 1,000 rows</td><td>lighter: 1.38 ms per 1,000 rows</td></tr>
<tr><td>bonus</td><td>free out-of-bag validation score</td><td>usually the best score on tabular data</td></tr>
</tbody></table></div>
<p>Pick neither when the signal is smooth and nearly linear, the data is small, or you need a model a regulator can read: logistic regression trained in 3.0 ms and won on no-show.</p>
<h4>Common mistakes</h4><ul><li>Skipping the linear baseline.</li><li>Running boosting without early stopping.</li><li>Quoting impurity importance as "what matters" (it ranked kickoff hour fourth; permutation importance showed it useless).</li></ul>`,
  follow: ["What does the learning rate trade off in boosting? → Smaller η needs more trees but overfits more gently and usually generalises better.", "What is out-of-bag error? → Each tree's predictions on the ~37% of rows not in its bootstrap sample; averaged, it is a free validation estimate (0.882 vs 0.879 test accuracy on upsell).", "How do XGBoost and LightGBM differ from classic boosting? → Histogram binning, second-order gradients, regularised leaf weights, native missing values; same core idea."]
},
{
  q: "You trained gradient boosting for a ticket no-show model and it loses to plain logistic regression (0.666 vs 0.710 AUC). Your manager says: tune it harder, boosting always wins. What do you do?",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Evidence over folklore: whether you can check a surprising result properly, explain it, and make a decision a manager can accept.</p>
<h4>Answer</h4><p><b>1. Rule out a bug or a fluke.</b> Same split, same features, no leak for either model? Then compare on repeated cross-validation with the same folds, not one split. In AI Module 12, lesson 11 a paired 10-fold comparison on this data had logistic regression ahead on 10 of 10 folds, so it is not noise.</p>
<p><b>2. Give boosting a fair chance, with a budget.</b> Early stopping first: on no-show it stopped at 28 rounds with test AUC 0.674, better than the default 0.666 and far better than 1,000 rounds (0.628). Then a modest search over depth, learning rate and leaf size (lesson 11's grid and random search). If it still loses, stop.</p>
<p><b>3. Explain why.</b> The (synthetic) rule behind no-show is a smooth weighted sum: each extra day booked ahead adds a little to the log-odds. Linear models draw that exactly; trees approximate it with steps and spend capacity on noise. On a different dataset with threshold rules (kit upsell), boosting beat logistic 0.884 to 0.788. The model should match the shape of the signal.</p>
<p><b>4. Decide on more than AUC.</b> Logistic regression trained in 3.0 ms, predicts 1,000 rows in 0.19 ms (boosting: 81.7 ms and 1.38 ms), is easy to explain to the ticketing team, and its coefficients can be sanity-checked. Ship it; keep boosting as a challenger in the retraining job.</p>
<p><b>5. Look for upside in features, not model class.</b> Adding the rain × distance cross lifted logistic regression from 0.710 to 0.714 (lesson 8, real run).</p>
<h4>Trade-offs</h4><p>Tuning time has a cost and an overfitting risk: try 200 settings and the best validation score is optimistic. A fixed budget plus a held-out test set touched once protects you.</p>
<h4>Common mistakes</h4><ul><li>Tuning on the test set until boosting "wins".</li><li>Comparing models on different splits.</li><li>Treating a 0.004 AUC difference on 1,500 rows as real.</li><li>Arguing from authority instead of showing the fold-by-fold result.</li></ul>`,
  follow: ["How would you present this to the manager? → One table: per-fold AUC for both models, the tuned boosting result, latency and the decision.", "When would you revisit the choice? → When new features with thresholds or interactions arrive, or data grows a lot; rerun the challenger each retrain.", "Could you combine them? → Stacking is possible, but on upsell stacking matched the forest at several times the cost; only worth it with a measured gain."]
},
{
  q: "A model reported 0.96 AUC on its training data and about 0.96 in an offline notebook check, but only 0.58 in production. You find a target-encoded 'seat block' column. Walk through how you diagnose and fix it.",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Leakage instincts: can you spot a feature that sees the label, prove it, fix it, and stop it happening again.</p>
<h4>Answer</h4><p><b>Hypothesis.</b> Target encoding replaces a category with the average label of its rows. If those averages were computed on the same rows the model trained (and was checked) on, each row's own label is inside its feature. The model learns the leak; production rows have no such leak.</p>
<p><b>Reproduce it.</b> In AI Module 12, lesson 8 we added a seat-block id with 400 values and no real signal to the synthetic no-show data. Naive encoding plus boosting: train AUC 0.963, test 0.585. Without the column at all: 0.666. That is exactly this incident's shape: excellent where the labels built the feature, worse than useless elsewhere.</p>
<p><b>Prove it on the real model.</b> Drop the column and retrain: if offline AUC falls to something close to production's, the column was the leak. Check permutation importance on a clean, time-later holdout: a leaky feature has huge training importance and none on the holdout. Check the code: was the encoder fitted before the split, or on the full table?</p>
<p><b>Fix.</b> Out-of-fold encoding: split training rows into 5 folds and encode each fold with averages from the other 4; encode validation, test and live rows with averages from all training rows. Real run: test AUC back to 0.667. Or use scikit-learn's <code>TargetEncoder</code>, which cross-fits and smooths rare categories (0.652 on this pure-noise column), and put it inside the Pipeline so cross-validation re-fits it per fold.</p>
<p><b>Prevent.</b> All preprocessing inside one Pipeline; a time-based holdout in CI; an alert when offline and online scores differ by more than a few points; a review question for every feature: "when is this value known?"</p>
<h4>Trade-offs</h4><p>Target encoding is still valuable for genuinely predictive high-cardinality columns (merchant, postcode) where one-hot would create thousands of sparse columns. Alternatives: frequency encoding (no label used, no leak), hashing, or a model with native categorical support.</p>
<h4>Common mistakes</h4><ul><li>Blaming "drift" without checking leakage first.</li><li>Fixing the encoder but leaving it outside the Pipeline, so cross-validation still leaks.</li><li>Smoothing alone: shrinkage reduces the leak but does not remove the self-reference.</li></ul>`,
  follow: ["What other leaks look like this? → Post-outcome columns (refund_requested in lesson 2: 0.905 vs 0.71), aggregates that include future rows, duplicates across train and test.", "Why is a time-based split a good leak detector? → Production always predicts the future; a random split can hide leaks that a time split exposes.", "How do you encode a category unseen in training? → Fall back to the global mean (TargetEncoder does this)."]
},
{
  q: "Build a scikit-learn preprocessing and model pipeline for a table with numeric columns, a text category and missing values. Explain why each step lives inside the pipeline.",
  l: "coding",
  a: `<h4>What they are testing</h4><p>Practical scikit-learn fluency and production thinking: correct fit/transform order, unseen categories, and shipping one artifact.</p>
<h4>Answer</h4><p>Use a <code>ColumnTransformer</code> to send each column group through its own steps, and a <code>Pipeline</code> to chain the preprocessing with the model:</p>
<ul><li><b>Numeric</b>: <code>SimpleImputer(strategy="median", add_indicator=True)</code> fills blanks with the training median and adds a "was missing" flag; <code>StandardScaler</code> puts columns on one scale for the linear model.</li>
<li><b>Category</b>: <code>OneHotEncoder(handle_unknown="ignore")</code> gives one 0/1 column per value and encodes an unseen value as all zeros.</li>
<li><b>Model</b>: logistic regression.</li></ul>
<p>Real run on the synthetic no-show bookings with 30% of distances blanked: 12 output columns (8 numeric, 1 missing flag, 3 payment), test AUC 0.707; one booking becomes [1.17, −0.90, …, 0, 0, 1] and p = 0.47; an unseen payment "wallet" still gets a prediction (0.273) instead of an exception.</p>
<p><b>Why inside the pipeline:</b> the median, means, standard deviations and category list are learned parameters. Inside a Pipeline they are learned from training rows only, re-learned in every cross-validation fold, and shipped with the model as one object, so the serving code cannot compute them differently (training-serving skew).</p>
<h4>Trade-offs</h4><p>For tree models drop the scaler and consider <code>OrdinalEncoder</code> or native categorical support; HistGradientBoosting also handles missing values natively (it scored 0.666 with 30% blanks, the same as with none). Pickled pipelines are tied to library versions: pin them and re-test on upgrade.</p>
<h4>Common mistakes</h4><ul><li>Fitting the scaler on all data before splitting.</li><li>One-hot encoding with pandas <code>get_dummies</code> separately on train and test, giving different columns.</li><li>Forgetting <code>handle_unknown</code>, so the first new category crashes production.</li><li>Shipping the model without its preprocessing.</li></ul>`,
  code: [{ t: "Pipeline + ColumnTransformer on raw columns (real run: ml/extra/b/l08_extra.py)", lang: "Python", src: String.raw`import numpy as np, data
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.compose import make_column_transformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score

Xd, y, _ = data.no_show()
num = ["days_ahead", "price_tier", "season_ticket", "distance_km", "rain", "past_no_shows", "app_opened_7d", "kickoff_hour"]
raw = np.empty((len(y), 9), dtype=object)
for j, c in enumerate(num): raw[:, j] = Xd[c].astype(float)
raw[:, 8] = Xd["payment"]
raw[:, 3][np.random.default_rng(8).random(len(raw)) < 0.3] = np.nan     # 30% of distances missing
r_tr, r_te, y_tr, y_te = train_test_split(raw, y, test_size=0.25, random_state=0, stratify=y)

pre = make_column_transformer(
    (make_pipeline(SimpleImputer(strategy="median", add_indicator=True), StandardScaler()), list(range(8))),
    (OneHotEncoder(handle_unknown="ignore"), [8]))
pipe = make_pipeline(pre, LogisticRegression(max_iter=2000)).fit(r_tr, y_tr)

print("test AUC", round(roc_auc_score(y_te, pipe.predict_proba(r_te)[:, 1]), 3), "columns", pipe[0].transform(r_te[:1]).shape[1])
print("unseen 'wallet':", pipe.predict_proba(np.array([[10, 1, 0, 8.5, 1, 0, 1, 19, "wallet"]], dtype=object))[0, 1].round(3))
# edge case tests
assert pipe[0].transform(np.array([[10, 1, 0, np.nan, 1, 0, 1, 19, "upi"]], dtype=object))[0, 8] > 0   # missing flag set
assert pipe.predict_proba(r_te).shape == (len(r_te), 2)

# Real output:
# test AUC 0.707 columns 12
# unseen 'wallet': 0.273` }],
  follow: ["How would you add a text column? → Another ColumnTransformer branch with TfidfVectorizer on that column (AI Module 12, lesson 16).", "How do you tune preprocessing choices? → They are pipeline parameters: GridSearchCV over e.g. 'columntransformer__pipeline__simpleimputer__strategy'.", "How do you serve it from a Go service? → Wrap the pickled pipeline in a small Python service, or export to ONNX; never re-implement the preprocessing by hand."]
},
{
  q: "Your fraud model reports 99.1% accuracy on a dataset where 0.9% of refunds are fraud. Is it a good model? How would you evaluate it instead?",
  l: "ml basics",
  a: `<h4>What they are testing</h4><p>Whether you know the accuracy paradox on imbalanced data and can name the metrics that match the real decision.</p>
<h4>Answer</h4><p>99.1% tells me nothing yet. With 0.9% fraud, the rule "nobody is a fraud" is right 99.1% of the time and catches zero frauds. In the course's real run on 6,000 test refunds with 54 frauds, that do-nothing rule scored exactly 0.991, and plain logistic regression at the default 0.5 threshold flagged 1 claim and caught 0.</p>
<p>I would report, always next to the base rate (0.009):</p>
<ul><li><b>Precision and recall at the operating point</b>: of the flags, how many are fraud; of the frauds, how many are flagged. Boosting at 0.5: 11 flags, 6 frauds (precision 0.545, recall 0.111).</li>
<li><b>PR AUC</b> (average precision), whose random baseline is the base rate: boosting 0.201 vs 0.009 random, logistic 0.101.</li>
<li><b>Precision and recall at k</b>, where k is the team's review capacity: the top 200 boosting scores held 23 of 54 frauds (42.6%).</li>
<li><b>Counts</b>, not only rates: with 54 positives one fraud moves recall by 1.9 points.</li></ul>
<p>ROC AUC alone can mislead: 0.855 vs 0.866 looked close, but PR AUC doubled, because the false positive rate divides by 5,946 negatives and hides how many legit claims a reviewer would see.</p>
<h4>Trade-offs</h4><p>Lower thresholds buy recall with precision (0.02 threshold: recall 0.648, precision 0.097). The right point comes from costs: review cost against the average fraud loss (₹1,553 in this data). Class weights or resampling change scores more than ranking; check whether they improve PR AUC before keeping them.</p>
<h4>Common mistakes</h4><ul><li>Reporting accuracy or ROC AUC without the base rate.</li><li>Keeping the 0.5 threshold by default.</li><li>Undersampling and then using the probabilities as if calibrated (the undersampled model predicted 0.041 on average against a true 0.009).</li><li>Evaluating on a random split when labels arrive weeks later; use a time split.</li></ul>`,
  follow: ["What is the random baseline of PR AUC? → The positive rate, here 0.009; of ROC AUC it is 0.5.", "Would you use SMOTE? → Only if it beats class weights and threshold tuning on validation PR AUC; often it does not, and it complicates calibration.", "How do you pick the threshold? → From review capacity (top-k) or from costs: flag when p × fraud loss exceeds the review cost, using calibrated probabilities."]
},
{
  q: "Design the scoring and review system for refund fraud at a ticketing company: 0.9% of refunds are fraud and the fraud team can review 200 claims a day.",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Whether you can turn an imbalanced classification problem into a working operational system: labels, metric, threshold, queue, feedback loop and monitoring.</p>
<h4>Answer</h4><ol>
<li><b>Labels and splits.</b> A refund is labelled fraud once confirmed (chargeback or investigation), often weeks later. Train only on claims old enough to have a final label and validate on later weeks than you train on.</li>
<li><b>Features</b> known at request time: account age, refunds in the last 30 days, amount, name mismatch with the card, time of day, device. Nothing that is only known after review (that would leak).</li>
<li><b>Model.</b> Start with logistic regression and gradient boosting; compare by PR AUC on the time split. In the course's real run boosting reached PR AUC 0.201 against 0.101 for logistic and 0.009 for random.</li>
<li><b>Operating point from capacity.</b> The team reviews 200 a day, so rank by score and send the top 200. In the run, the top 200 of 6,000 claims held 23 of 54 frauds (42.6% of all fraud from 3.3% of claims). Report precision@200 (0.115) and recall@200 every week.</li>
<li><b>Hard rules first</b>: known bad devices or cards are blocked before the model. The model ranks what rules do not decide.</li>
<li><b>Unsupervised safety net.</b> An Isolation Forest scored without labels caught 15 in its top 200 (ROC AUC 0.844). Run it alongside to surface new patterns that the supervised model has never seen labels for; send a few of its top items to review.</li>
<li><b>Feedback loop.</b> Reviewed claims become labels. Add a small random sample of unflagged claims to the queue each day so the training data is not only the model's own picks.</li>
<li><b>Monitoring</b>: daily fraud base rate, queue precision, score distribution drift, share of fraud found later that was never flagged. Retrain on a schedule; recalibrate if probabilities are used for cost thresholds.</li>
</ol>
<h4>Trade-offs</h4><ul><li>A fixed top-k queue keeps the team's workload steady but ignores a day with unusually many risky claims; a cost threshold adapts but varies the workload. A common compromise is top-k plus an "always review above score X" rule.</li><li>Boosting ranks better here; logistic is simpler to explain to the fraud team. Explanations per flag (top contributing features) help reviewers either way.</li><li>Auto-blocking without review is only safe for very high precision bands.</li></ul>
<h4>Common mistakes</h4><ul><li>Optimising accuracy or ROC AUC instead of the queue's precision and recall.</li><li>Random train/test splits on time-ordered, late-labelled data.</li><li>No exploration sample, so the model only learns about its own flags.</li><li>Treating class-weighted or undersampled probabilities as real probabilities in a cost formula.</li></ul>`,
  follow: ["How do you know if fraudsters adapt? → Falling queue precision, rising fraud found outside the queue, and score drift; the Isolation Forest's novel catches are an early signal.", "How do you size k if capacity changes? → Read precision and recall off the top-k curve: top 500 caught 36 of 54 in the run, top 1,000 caught 40, so the extra 500 reviews would add 4 frauds."]
},
{
  q: "Explain k-means. How do you choose k, and why must you scale the features first?",
  l: "ml basics",
  a: `<h4>What they are testing</h4><p>The algorithm, its objective, its assumptions, and the practical traps: k selection and distance scaling.</p>
<h4>Answer</h4><p>K-means splits rows into k groups so each row is close to its group's centre. It alternates two steps until nothing changes: assign each row to the nearest centre; move each centre to the mean of its rows. It minimises <b>inertia</b>, the sum of squared distances to the centres. Each step can only lower inertia, so it converges, but to a local minimum, so libraries use k-means++ starts and several restarts (<code>n_init=10</code>).</p>
<p><b>Choosing k.</b> Inertia always falls as k grows, so look for the elbow. On the course's 3,000 synthetic fans (real run) inertia went 5,753, 3,275, 1,490, 1,287, 1,161, 1,052 for k = 2 to 7: the bend is at 4. The silhouette score, (b − a) / max(a, b) averaged over rows, peaked at k = 4 with 0.638. Then check stability (different seeds, different months) and whether the business can act on each group.</p>
<p><b>Scaling.</b> K-means uses Euclidean distance, so the column with the largest units dominates. Season spend had a standard deviation of 8,419 rupees, visits 5.6. Unscaled, k-means split the corporate fans in two by spend and merged families with ultras: agreement with the true segments (adjusted Rand index) was 0.660. After standardising each column to mean 0, std 1 it was 0.988.</p>
<h4>Trade-offs</h4><p>K-means is fast (about rows × k × columns per iteration) but assumes round, similarly sized groups and forces every point into a cluster. A Gaussian mixture gives soft memberships and handles different spreads (ARI 0.998 on the same data); DBSCAN finds odd shapes and noise but is very sensitive to its radius (0.797 at eps 0.3, 0.558 at 0.5).</p>
<h4>Common mistakes</h4><ul><li>Choosing the k with the lowest inertia.</li><li>Clustering raw columns with different units.</li><li>Treating cluster numbers as stable across refits (they are arbitrary labels).</li><li>Using clusters when there is a clear target; a classifier answers "who will buy?" better.</li></ul>`,
  follow: ["How do you assign new fans? → Save the scaler and model as one pipeline and call predict; refit periodically and map new clusters to old names by nearest centre.", "Why does silhouette often use a sample? → It needs pairwise distances, O(n²); the run used 2,000 rows."]
},
{
  q: "What does PCA do, how is it computed, and when would you not use it?",
  l: "deep",
  a: `<h4>What they are testing</h4><p>Whether you understand PCA as variance-maximising linear projection, its maths (covariance eigenvectors or SVD), how to read it, and its limits.</p>
<h4>Answer</h4><p>PCA finds new axes, principal components, that are linear mixes of the original columns. The first points where the data spreads most; each next one is at right angles to the previous ones and captures the most remaining spread. Keeping the first few gives a smaller representation that loses little information.</p>
<p><b>Computation.</b> Standardise X. The covariance matrix C = XᵀX / (n − 1). Its eigenvectors are the components; each eigenvalue λ is the variance along that direction, so the explained share of component i is λ_i / Σλ. In practice libraries take the SVD of X, which is more stable. New coordinates are X W_k.</p>
<p><b>Real example</b> (course run on 3,000 synthetic fans, 4 standardised columns): explained variance 67.1%, 25.4%, 4.6%, 2.9%. PC1's loadings were about 0.58 on visits, app sessions and merch and 0.024 on season spend: an engagement axis. PC2 was almost pure spend (loading 0.99). Two components keep 92.5% of the variance, and k-means on just those two still matched the true segments with ARI 0.986.</p>
<h4>Trade-offs</h4><ul><li><b>Unsupervised</b>: it keeps spread, not predictive power. A low-variance direction can be the one that predicts the label.</li><li><b>Linear</b>: curved structure needs other tools. t-SNE and UMAP make nicer 2-D pictures but distort distances, so do not cluster on them.</li><li><b>Interpretability</b>: components mix features; with many columns they are hard to name.</li><li><b>Uses</b>: compress correlated features before k-NN or clustering, visualise a dataset, shrink embedding vectors, denoise.</li></ul>
<h4>Common mistakes</h4><ul><li>Not standardising, so the column in the biggest units becomes PC1 alone.</li><li>Fitting PCA on all data including the test set (leakage); fit inside the pipeline on training data.</li><li>Reading meaning into the sign of a component (it is arbitrary).</li><li>Using PCA as feature selection: every component still uses every original column.</li></ul>`,
  follow: ["How many components do you keep? → Enough for about 90–95% of variance, or by validation score of the downstream model.", "PCA vs an autoencoder? → A linear autoencoder with squared loss learns the same subspace as PCA; non-linear ones can capture curved structure but need more data and tuning."]
},
{
  q: "Why can't you tune hyperparameters on the test set? What is nested cross-validation and when do you need it?",
  l: "ml basics",
  a: `<h4>What they are testing</h4><p>The difference between training, validation and test data, selection bias, and an honest estimate of a tuned model.</p>
<h4>Answer</h4><p>Hyperparameters are settings chosen before training (depth, learning rate, number of trees). Choosing them is part of training. If you choose by looking at the test score, the test set has become validation data and its score is optimistic: you picked the setting that happened to do best on those specific rows.</p>
<p>Even cross-validation scores of the winner are biased upward, because you take the maximum of many noisy estimates. In the course's real run on the synthetic no-show data, grid search over 18 boosting settings (90 fits, 6.2 s) found a best CV AUC of 0.708; the untouched test set gave 0.701. Random search also found 0.708 in CV, but its winner scored 0.692 on test. That gap is the winner's curse.</p>
<p><b>Nested CV</b> estimates "this model family, tuned by this search" without a separate test set. The inner loop runs the search on each outer training split; the outer loop scores the chosen model on data the search never saw. In an extra real run (8 settings, 3 inner folds, 5 outer folds, 125 fits, 6.2 s) the inner bests averaged 0.700 and the outer scores 0.710. Here the inner number was not higher, because inner models train on less data and the grid was small; with big grids and small data the inner number is often clearly too high.</p>
<h4>Trade-offs</h4><p>Nested CV multiplies compute by the number of outer folds and gives an estimate, not a model: to ship, rerun the search on all training data. With plenty of data a single train/validation/test split is simpler and fine. For time-ordered data use forward-chaining splits.</p>
<h4>Common mistakes</h4><ul><li>Reporting the best CV score as the expected production score.</li><li>Fitting scalers or target encoders outside the CV loop, which leaks validation data into training.</li><li>Re-checking the test set after every change.</li></ul>`,
  follow: ["Grid or random search? → Random for the same budget usually, because only a few hyperparameters matter and random tries more distinct values of each.", "What if data is tiny? → Repeated or nested CV, report the spread across folds, and prefer simple models with few hyperparameters."]
},
{
  q: "A teammate tuned gradient boosting and says it beats the current logistic regression by 0.004 AUC on one validation split. Do you ship it?",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Statistical judgement in model comparison, paired testing, and weighing small gains against cost and complexity.</p>
<h4>Answer</h4><p>Not on that evidence. 0.004 AUC on one split is inside the noise. In the course's real run on the no-show data, logistic regression's AUC on 10 folds ranged from 0.677 to 0.769 (standard deviation 0.030): the split you happen to draw moves the score far more than 0.004.</p>
<p>What I would do:</p><ol>
<li><b>Same folds for both models.</b> 10-fold CV, both models trained and scored on identical folds; preprocessing inside the pipeline.</li>
<li><b>Look at per-fold differences.</b> Pairing cancels fold difficulty. In our run, boosting minus logistic was negative on all 10 folds: mean −0.0415, standard deviation 0.0174.</li>
<li><b>Paired t-test</b> on the differences: t = mean / (std / √k). Ours gave −7.56. Because the training sets overlap, apply the Nadeau–Bengio correction (variance × (1/k + n_test/n_train)): t = −5.21, p = 5.6e-4. Still decisive, in favour of logistic.</li>
<li><b>Hidden test set once</b>, after the decision: the tuned boosting scored 0.701 against logistic's 0.710.</li>
<li><b>Count the costs</b>: logistic predicts about 7 times faster (0.19 vs 1.38 ms per 1,000 rows in lesson 7), is easier to explain and monitor. A model that is more complex must win clearly to justify that.</li>
</ol>
<p>On this data the result also makes sense: the hidden rule is close to linear, so logistic regression is the right shape of model. On the upsell data, whose rule is thresholds and interactions, trees win by a lot (AUC about 0.88 vs 0.79), and a paired test would show that too.</p>
<h4>Trade-offs</h4><p>Sometimes a small but consistent gain is worth it (a large-volume ranking system). Then demand consistency across folds and time periods, and an online A/B test if possible.</p>
<h4>Common mistakes</h4><ul><li>Comparing scores from different splits or different preprocessing.</li><li>Tuning one model heavily and the baseline not at all, then calling it a fair fight.</li><li>Ignoring latency, explainability and monitoring cost.</li></ul>`,
  follow: ["What if the gain is consistent but tiny? → Check whether it matters in business terms (extra no-shows caught per match) and run an online test.", "How many folds? → 5–10; repeated CV with different seeds if results are close."]
},
{
  q: "Implement a two-layer neural network (one hidden ReLU layer, softmax output) in numpy: forward pass, cross-entropy loss, backward pass, and a gradient check.",
  l: "coding",
  a: `<h4>What they are testing</h4><p>Whether you can derive and code backprop with correct shapes, use the softmax plus cross-entropy shortcut, keep the maths stable, and verify gradients.</p>
<h4>Answer</h4><p>Shapes: X is n × d, W1 d × h, W2 h × c, Y one-hot n × c. Forward: z1 = XW1 + b1, a1 = ReLU(z1), z2 = a1W2 + b2, P = softmax(z2), L = mean of −log P[true class]. Backward: dz2 = (P − Y)/n; dW2 = a1ᵀdz2; db2 = column sums; dz1 = dz2W2ᵀ ⊙ [z1 &gt; 0]; dW1 = Xᵀdz1; db1 = column sums. Every gradient has the shape of its parameter.</p>
<p>Stability: subtract the row maximum before exp; add a tiny constant inside log. Initialise weights randomly (He: std √(2/d)); zero weights would keep all hidden units identical.</p>
<p>Gradient check: for a few weights, compare the analytic gradient with (L(w+ε) − L(w−ε)) / 2ε, ε = 1e-5. A relative difference near 1e-7 or below means correct. In the course's real run on the 8 × 8 digits (64 → 32 → 10, 2,410 parameters) the check gave −0.0557549 for both, relative difference 1.82e-10, and 30 epochs of mini-batch SGD reached 96.2% test accuracy.</p>
<p>Complexity: forward and backward are each O(n·(d·h + h·c)) per batch; memory holds z1 and a1 for the backward pass.</p>
<h4>Trade-offs</h4><p>Hand-written backprop is for understanding; in production use autograd (PyTorch). Plain SGD is simple; momentum or Adam converge faster on deeper nets.</p>
<h4>Common mistakes</h4><ul><li>Forgetting the ReLU mask or the 1/n in dz2.</li><li>Transposes in the wrong place (check shapes against parameters).</li><li>Unstable softmax overflowing for large scores.</li><li>Gradient-checking with ReLU inputs exactly at 0, or ε too large or too small.</li></ul>`,
  code: [{ t: "Two-layer network with backprop and a gradient check (numpy; tests included)", lang: "Python", src: String.raw`import numpy as np

def init(d, h, c, seed=0):
    r = np.random.default_rng(seed)
    return dict(W1=r.normal(0, np.sqrt(2 / d), (d, h)), b1=np.zeros(h),
                W2=r.normal(0, np.sqrt(2 / h), (h, c)), b2=np.zeros(c))

def forward(P, X):
    z1 = X @ P["W1"] + P["b1"]; a1 = np.maximum(z1, 0)
    z2 = a1 @ P["W2"] + P["b2"]
    e = np.exp(z2 - z2.max(1, keepdims=True))
    return z1, a1, e / e.sum(1, keepdims=True)

def loss_and_grads(P, X, Y):
    z1, a1, p = forward(P, X); n = len(X)
    loss = -np.mean(np.sum(Y * np.log(p + 1e-12), 1))
    dz2 = (p - Y) / n
    g = {"W2": a1.T @ dz2, "b2": dz2.sum(0)}
    dz1 = (dz2 @ P["W2"].T) * (z1 > 0)
    g["W1"] = X.T @ dz1; g["b1"] = dz1.sum(0)
    return loss, g

def grad_check(P, X, Y, name, idx, eps=1e-5):
    _, g = loss_and_grads(P, X, Y)
    P[name][idx] += eps; lp, _ = loss_and_grads(P, X, Y)
    P[name][idx] -= 2 * eps; lm, _ = loss_and_grads(P, X, Y)
    P[name][idx] += eps
    num = (lp - lm) / (2 * eps)
    return abs(g[name][idx] - num) / max(abs(num), 1e-12)

# tests
r = np.random.default_rng(1)
X = r.normal(size=(16, 5)); Y = np.eye(3)[r.integers(0, 3, 16)]
P = init(5, 8, 3)
l0, g = loss_and_grads(P, X, Y)
assert all(g[k].shape == P[k].shape for k in P)                 # gradient shapes match parameters
assert abs(forward(P, X)[2].sum(1) - 1).max() < 1e-9             # softmax rows sum to 1
for name, idx in [("W1", (2, 3)), ("b1", (4,)), ("W2", (1, 2)), ("b2", (0,))]:
    assert grad_check(P, X, Y, name, idx) < 1e-6, name
for _ in range(500):                                             # it can overfit 16 points
    _, g = loss_and_grads(P, X, Y)
    for k in P: P[k] -= 0.5 * g[k]
l1, _ = loss_and_grads(P, X, Y)
assert l1 < 0.1 * l0
print("all tests passed", round(l0, 3), "->", round(l1, 4))`}],
  follow: ["Why is the softmax + cross-entropy gradient P − Y? → The derivative of −log softmax with respect to the scores simplifies to p_k − y_k; frameworks fuse the two for that reason and for stability.", "What changes for a sigmoid output with binary labels? → Same shortcut: dz = p − y.", "How would you add L2 regularisation? → Add λ/2·‖W‖² to the loss and λW to each weight gradient."]
},
{
  q: "Explain backpropagation to a backend engineer. Why do networks need non-linear activations, and what can go wrong with gradients?",
  l: "deep",
  a: `<h4>What they are testing</h4><p>Conceptual understanding of the chain rule as an efficient algorithm, the role of activations, and awareness of training pathologies.</p>
<h4>Answer</h4><p>A network is a chain of functions: input → layer 1 → layer 2 → loss. Training needs the slope of the loss with respect to every weight. Backpropagation gets all of them in one backward sweep by the chain rule: start with the slope at the output, and at each layer multiply by that layer's local slope, passing the result back. Like a reverse trace through a call graph, each node only needs its own local derivative and the gradient arriving from above. The cost is about two forward passes, regardless of how many weights there are, which is why training billion-weight models is possible at all.</p>
<p>Smallest example (course real run): one sigmoid neuron, x = 2, w = 0.5, b = −0.5, label 1. Forward: z = 0.5, a = 0.6225, loss −ln a = 0.4741. Backward: dL/dz = a − y = −0.3775, dL/dw = −0.3775 × 2 = −0.7551. One step with learning rate 0.5 gives w = 0.8775 and the loss drops to 0.2119.</p>
<p><b>Why non-linear activations:</b> stacking linear layers gives a linear layer, W2(W1x) = (W2W1)x. In the run, logistic regression scored 50% on XOR; a network with 8 tanh hidden units output 0.000, 0.999, 1.000, 0.001 for the four cases.</p>
<p><b>What goes wrong:</b> the backward pass multiplies many local slopes. If they are mostly below 1 (saturated sigmoid or tanh), gradients shrink layer by layer and early layers stop learning: <b>vanishing gradients</b>. If above 1 (large initial weights), they blow up: <b>exploding gradients</b>, often seen as a NaN loss. ReLU units stuck at negative inputs get zero gradient forever (dead ReLUs). Fixes: ReLU-family activations, He or Xavier initialisation, normalisation layers, residual connections, gradient clipping, and a sensible learning rate.</p>
<h4>Trade-offs</h4><p>Autograd removes hand-derivation errors but not these numerical problems; monitoring gradient norms per layer is cheap insurance.</p>
<h4>Common mistakes</h4><ul><li>Describing backprop as a separate learning algorithm; it only computes gradients, the optimiser updates weights.</li><li>Initialising all weights to zero.</li><li>Ignoring that the backward pass needs stored activations, which drives memory use.</li></ul>`,
  follow: ["How do residual connections help? → They add an identity path, so the gradient has a route with slope 1 back to early layers.", "How do you detect vanishing gradients? → Log per-layer gradient norms; early layers near zero while later ones are not."]
},
{
      q: "Your network's training loss is stuck at 2.30 on a 10-class problem. How do you debug it?",
      l: "ml basics",
      a: `<h4>What they are testing</h4>
<p>Whether you can read a loss value, and whether you debug training in a sensible order instead of changing the architecture at random.</p>
<h4>Answer</h4>
<p>First, read the number. Cross-entropy for a uniform guess over 10 classes is −ln(1/10) = ln 10 = 2.303. A loss stuck there means the model gives every class the same probability: it has learned nothing. Then go through the causes in order of likelihood:</p>
<ol>
<li><b>Learning rate.</b> Sweep by factors of 10. On a digits MLP (AI Module 12, lesson 13, real run), Adam at 1e-5 left the loss at 2.236 after 20 epochs, 1e-3 reached 0.023 and 96.4%, and 1.0 ended at 2.366, pure chance. Too small and too big both look "stuck".</li>
<li><b>Can it overfit one batch?</b> Train on 32 examples only. If the loss cannot approach 0, there is a bug: labels misaligned with inputs, a missing <code>zero_grad()</code>, a softmax applied twice (<code>CrossEntropyLoss</code> already includes it), or frozen weights.</li>
<li><b>Initialisation and depth.</b> In a 6-layer ReLU net with weights from N(0, 0.0001), the signal shrank to 7.7e-20 by the last layer and the first-layer gradient was 6e-17. The loss stayed at 2.3025. Use the default or He initialisation (variance 2/n).</li>
<li><b>Optimiser and normalisation.</b> Plain SGD at 0.01 sat near 10% accuracy for ten epochs where Adam reached 94% in five. The same 6-layer net with plain SGD at 0.05 stayed at 10.0% without batch norm and reached 88.7% with it.</li>
<li><b>Data.</b> Check inputs are scaled (pixels divided by 16 or 255) and labels are not all one class.</li>
</ol>
<h4>Trade-offs</h4>
<p>Changing one thing at a time is slower but tells you the cause. Batch norm and Adam make training forgiving, but they can hide a bad learning rate or a data bug that returns later.</p>
<h4>Common mistakes</h4>
<ul><li>Making the network bigger first.</li><li>Not knowing what loss chance level gives, so "2.30" means nothing to you.</li><li>Forgetting <code>model.eval()</code> when measuring, so dropout or batch norm make validation look broken.</li></ul>`,
      follow: ["The loss becomes NaN after a few hundred steps. What now? → The learning rate is too high or there is a log of 0 / division by 0. Lower the rate, check the inputs for NaN, and add gradient clipping as a guard.", "How do you pick a learning rate quickly? → A short sweep over 1e-5 to 1e-1 by factors of 10 (or a learning-rate range test), then take a value a bit below the one where the loss falls fastest.", "Why does batch norm behave differently at test time? → It uses running averages saved during training instead of batch statistics, so you must call model.eval()."]
    },
    {
      q: "Explain SGD, momentum and Adam. When would you still choose SGD with momentum?",
      l: "ml basics",
      a: `<h4>What they are testing</h4>
<p>Whether you know the update rules, not just the names, and the practical trade-off between fast convergence and final quality.</p>
<h4>Answer</h4>
<p>All three use the gradient g of the loss on a mini-batch and a learning rate η.</p>
<div class="formula">SGD:       w ← w − η·g<br>Momentum:  v ← β·v + g ;  w ← w − η·v        (β = 0.9)<br>Adam:      m ← β1·m + (1 − β1)·g ;  s ← β2·s + (1 − β2)·g² ;  w ← w − η·m̂ / (√ŝ + ε)</div>
<p><b>Momentum</b> keeps a running direction. In a consistent direction the step grows towards η/(1 − β) = 10η, while zig-zags cancel out. <b>Adam</b> adds a per-weight step size: it divides by the root of the average squared gradient, so rarely-updated or small-gradient weights take bigger steps. m̂ and ŝ are bias-corrected because the averages start at zero.</p>
<p>A real run on a 42,634-weight digits MLP (AI Module 12, lesson 13), 30 epochs, batch 32: plain SGD at 0.01 reached 12.7% validation accuracy at epoch 5 and 65.3% at epoch 30. Momentum at 0.01 reached 80.2% then 97.1%. Adam at 0.001 reached 94.0% then 96.9%. Adam starts fastest; momentum ended a hair higher.</p>
<h4>Trade-offs</h4>
<ul>
<li>Adam (or AdamW, which applies weight decay correctly) is the default for transformers and for fast experiments: less tuning.</li>
<li>SGD with momentum and a learning-rate schedule is still common for training CNNs from scratch on large image sets. It often generalises as well or slightly better, it is cheaper in memory (one buffer per weight instead of two), and its behaviour is well understood.</li>
<li>Adam's state doubles optimiser memory, which matters when fine-tuning large models (one reason for 8-bit optimisers and LoRA, AI Module 9).</li>
</ul>
<h4>Common mistakes</h4>
<ul><li>Using the same learning rate for SGD and Adam (Adam's usual range is about 10× smaller).</li><li>Saying Adam "does not need a learning rate".</li><li>Adding L2 to the loss with Adam and calling it weight decay; use AdamW.</li></ul>`,
      follow: ["What does a cosine schedule add? → It lowers the learning rate smoothly to near 0. In an extra real run it took Adam at a too-high 0.1 from 55.3% to 78.4%.", "What is warm-up for? → A few hundred steps of rising learning rate at the start, so Adam's early, noisy second-moment estimates do not cause huge steps. Standard for transformers.", "How does batch size interact with the learning rate? → Bigger batches give fewer, less noisy updates, so you usually raise the learning rate roughly in proportion and re-check."]
    },
    {
      q: "Why does a CNN need far fewer parameters than a fully connected network on images, and is it translation invariant?",
      l: "ml basics",
      a: `<h4>What they are testing</h4>
<p>Parameter counting, the idea of weight sharing, and the precise difference between equivariance and invariance, which candidates often blur.</p>
<h4>Answer</h4>
<p>A convolutional layer slides a few small kernels over the whole image and reuses the same weights at every position. Its weight count depends only on kernel size and channels:</p>
<div class="formula">weights = k × k × C_in × C_out + C_out<br>first layer, 16 kernels of 3×3 on a 1-channel image: 3·3·1·16 + 16 = 160</div>
<p>A dense layer producing the same 16 × 8 × 8 = 1,024 outputs from an 8×8 image needs 64 × 1,024 + 1,024 = 66,560 weights, and far more for bigger images. The whole CNN in AI Module 12, lesson 14 had 6,090 weights and scored 98.0% on 450 test digits, against 96.9% for a plain 64-64-10 network with 4,810 weights.</p>
<p><b>Invariance:</b> a convolution is <b>equivariant</b>, meaning shift the input and the feature map shifts the same way. The network is <b>invariant</b> only as far as pooling and later layers throw position away. In the real run, moving every test digit 1 pixel right dropped the CNN to 61.8% and the plain network to 43.6%. Better, but far from invariant. Training on 1-pixel-shifted copies (data augmentation) brought the CNN to 98.4% on shifted digits and 74.9% on 2-pixel shifts it had never seen, against 51.3% for the plain network.</p>
<h4>Trade-offs</h4>
<p>The built-in assumption (local patterns, anywhere in the image) saves data and weights: an <b>inductive bias</b>. It costs flexibility; vision transformers learn more from very large data but need more of it. Pooling buys tolerance but loses exact position, which matters for detection and segmentation.</p>
<h4>Common mistakes</h4>
<ul><li>Saying CNNs are "translation invariant" without qualification.</li><li>Forgetting the bias terms, or the input channels, when counting weights.</li><li>Assuming no augmentation is needed because "the CNN handles it".</li></ul>`,
      follow: ["What does a 1×1 convolution do? → It mixes channels at each position without looking at neighbours: a cheap way to change the number of channels.", "Pooling versus stride 2? → Both downsample; a strided convolution learns how to, while max pooling is a fixed rule.", "How does the receptive field grow? → Each 3×3 layer adds 2 pixels and each 2×2 pool doubles the step, so deep layers see the whole image."]
    },
    {
      q: "Why did transformers replace RNNs and LSTMs for most sequence tasks?",
      l: "deep",
      a: `<h4>What they are testing</h4>
<p>Whether you understand recurrence and its two structural limits, and can connect them to what attention changes, including attention's own cost.</p>
<h4>Answer</h4>
<p>An RNN reads a sequence one step at a time and carries a hidden state: h_t = f(x_t, h_(t−1)). It works. In AI Module 12, lesson 14 a GRU with a 32-number state learned "is there an unbeaten run of 5 in these 20 results?" perfectly (100.0%), where a model that only saw the W/D/L counts scored 78.3%. But recurrence has two structural problems:</p>
<ol>
<li><b>Sequential computation.</b> Step t needs step t − 1, so you cannot compute all positions of a training sequence in parallel. GPUs sit idle, and training on long text is slow.</li>
<li><b>Everything passes through one state, and gradients through every step.</b> Backpropagation through time multiplies one factor per step, so gradients vanish or explode over long ranges. Gates (GRU, LSTM) ease this with copy paths, but information from 1,000 tokens back still has to survive 1,000 updates of a fixed-size vector.</li>
</ol>
<p><b>Attention</b> lets every position compute a weighted mix of all other positions directly, with weights from query–key dot products. Any two tokens are one step apart, and all positions are computed at once as matrix multiplications, which is ideal for GPUs. Transformers stack attention with the training tricks from lesson 13: residual connections, layer norm, Adam with warm-up (AI Module 3).</p>
<h4>Trade-offs</h4>
<ul>
<li>Attention costs O(n²) compute and memory in sequence length, where an RNN costs O(n). That is why long-context work uses tricks like FlashAttention, sliding windows and KV caches.</li>
<li>At inference, generation is still one token at a time, with a KV cache instead of a hidden state.</li>
<li>For small, streaming, low-latency signals (sensor or event streams), a small GRU or 1-D CNN can still be the right tool. Recent state-space models revisit recurrence for long sequences.</li>
</ul>
<h4>Common mistakes</h4>
<ul><li>Saying RNNs "cannot remember", when the GRU above solved its task perfectly. The issues are parallelism and very long range.</li><li>Ignoring attention's quadratic cost.</li><li>Saying transformers have no notion of order; they add positional information explicitly.</li></ul>`,
      follow: ["What does an LSTM add over a plain RNN? → A separate cell state with input, forget and output gates, so information and gradients can flow across many steps almost unchanged.", "How do transformers know word order? → Positional encodings or rotary position embeddings added to or applied in the attention computation.", "When would you still use a GRU today? → Small on-device or streaming models with tight latency and memory, where a state update per event is cheaper than attending over history."]
    },
    {
      q: "Design a 'fans who bought this also bought' recommender for a football club's online shop, including cold start.",
      l: "scenario",
      a: `<h4>What they are testing</h4>
<p>Whether you can go from an idea (embeddings) to a working system: data, model, evaluation, cold start, serving and feedback loops, with sensible baselines.</p>
<h4>Answer</h4>
<p><b>Start with data and a baseline.</b> Build a fan × item interaction matrix from purchases, views and add-to-cart events (implicit feedback). Baseline: most popular items this week, plus "bought together" co-occurrence counts. These are surprisingly strong and serve as the cold-start fallback.</p>
<p><b>Model: matrix factorisation.</b> Learn a k-number vector per fan and per item so that their dot product predicts interaction; train with SGD or ALS, with L2 regularisation. In a synthetic run (AI Module 12, lesson 15: 400 fans × 60 items, 15% observed, a hidden rank-3 rule), rank 3 cut the error on hidden scores from 1.629 (item averages) to 0.506. Its item vectors ranked item-pair similarity with a correlation of 0.986 against the truth. Rank 10 overfitted (0.603), because (400 + 60) × 10 = 4,600 weights exceeded the 3,703 observations. Choose k on a validation set.</p>
<p><b>"Also bought" is item-to-item:</b> nearest neighbours of an item's vector by cosine similarity, precomputed nightly into a table, or served from a vector index if the catalogue is large.</p>
<p><b>Cold start.</b> New fan: popularity, then fold-in once they interact (solve a small ridge regression for their vector with item vectors fixed). In the synthetic run, a new fan's error went 1.811 → 1.486 → 0.833 → 0.398 after 0, 1, 3 and 10 ratings. New item (a new away kit, every season): a hybrid model that also uses content features (category, price, team, player), or a two-tower model whose item tower reads those features, so the kit has a vector on day one.</p>
<p><b>Evaluation.</b> Offline: recall@10 and NDCG on the next month's purchases (time split, never random). Online: A/B test click-through and revenue per session.</p>
<h4>Trade-offs</h4>
<ul><li>Matrix factorisation is simple and strong but blind to content; two-tower models handle cold start and features but need more data and infrastructure.</li><li>Precomputed tables are cheap and fast; real-time scoring captures session intent.</li></ul>
<h4>Common mistakes</h4>
<ul><li>Evaluating on random held-out cells instead of the future.</li><li>Ignoring the feedback loop: the model only learns from what it showed, so keep some exploration.</li><li>Mixing item vectors and fan vectors from different training runs; coordinates change with every retrain.</li></ul>`,
      follow: ["How do you handle implicit feedback with no dislikes? → Treat unobserved items as weak negatives with low weight, or sample negatives during training.", "How would you add seasonality (kit launches, derbies)? → Time-decay the interactions, add context features, and retrain more often around launches.", "How do you serve at scale? → Precompute top-N per item; for per-fan ranking, use approximate nearest-neighbour search over item vectors, then re-rank with business rules such as stock and size availability."]
    },
    {
      q: "Implement matrix factorisation with SGD in NumPy and show that it beats a simple baseline.",
      l: "coding",
      a: `<h4>What they are testing</h4>
<p>Translating a loss function into update rules, training only on observed entries, evaluating on held-out entries, and comparing against a baseline.</p>
<h4>Answer</h4>
<p>Approach: predict r_ij = p_i · q_j. Minimise the squared error over <b>observed</b> cells plus λ(|p_i|² + |q_j|²). For each observed cell in random order, take e = r_ij − p_i · q_j, then p_i += η(e·q_j − λ·p_i) and q_j += η(e·p_i − λ·q_j). Copy p_i before updating it, so both updates use the old value. Score with RMSE on hidden cells, against "predict each item's average".</p>
<p>The code below builds a synthetic matrix with a known rank-3 rule (so we know what "good" looks like), trains ranks 1, 3 and 10, and checks the learned item vectors against the true ones through pairwise cosine similarity. Coordinates themselves are only defined up to a rotation.</p>
<p><b>Complexity:</b> O(epochs × observed × k) time, O((fans + items) × k) memory. That is linear in the data, which is why this scales to millions of interactions (with vectorised or ALS versions).</p>
<h4>Trade-offs</h4>
<p>SGD is simple and handles any loss; ALS solves each side exactly and parallelises better. The pure-Python loop here is fine for 3,703 cells but should be vectorised (or use a library) for real data.</p>
<h4>Common mistakes</h4>
<ul><li>Updating q_j with the already-updated p_i.</li><li>Including unobserved cells as zeros in the loss.</li><li>No regularisation, so high ranks overfit.</li><li>Evaluating on training cells only.</li></ul>`,
      code: [{ t: "Matrix factorisation with SGD (real run, about 10 s)", lang: "Python", src: String.raw`import numpy as np
from scipy.stats import spearmanr

rng = np.random.default_rng(15); n_f, n_i, k_true = 400, 60, 3
U = rng.normal(0, 1, (n_f, k_true)); V = rng.normal(0, 1, (n_i, k_true))      # hidden tastes and traits
R = U @ V.T + rng.normal(0, 0.3, (n_f, n_i))                                    # every fan x item score
seen = rng.random((n_f, n_i)) < 0.15                                            # the shop sees 15%
test = (~seen) & (rng.random((n_f, n_i)) < 0.05)                                # hidden cells to score on

def mf(k, lam=0.1, epochs=60, lr=0.02):
    r = np.random.default_rng(0); P = r.normal(0, 0.1, (n_f, k)); Q = r.normal(0, 0.1, (n_i, k))
    ii, jj = np.where(seen)
    for ep in range(epochs):
        for t in r.permutation(len(ii)):                 # SGD over the observed cells only
            i, j = ii[t], jj[t]; e = R[i, j] - P[i] @ Q[j]; p = P[i].copy()
            P[i] += lr * (e * Q[j] - lam * P[i]); Q[j] += lr * (e * p - lam * Q[j])
    return P, Q

rmse = lambda pred, m: np.sqrt(np.mean((pred[m] - R[m]) ** 2))
def pair_cos(M):
    N = M / np.linalg.norm(M, axis=1, keepdims=True); iu = np.triu_indices(len(M), 1); return (N @ N.T)[iu]
item_mean = np.nanmean(np.where(seen, R, np.nan), 0)
print("observed scores:", seen.sum(), " test cells:", test.sum())
print("item-average baseline  test RMSE", round(rmse(np.broadcast_to(item_mean, R.shape), test), 3))
for k in (1, 3, 10):
    P, Q = mf(k); pred = P @ Q.T
    print(f"rank {k:2d}: train RMSE {rmse(pred, seen):.3f}  test RMSE {rmse(pred, test):.3f}  "
          f"item-similarity rank corr vs truth {spearmanr(pair_cos(Q), pair_cos(V))[0]:.3f}")

# Real output of this script:
# observed scores: 3703  test cells: 1014
# item-average baseline  test RMSE 1.629
# rank  1: train RMSE 1.161  test RMSE 1.416  item-similarity rank corr vs truth 0.541
# rank  3: train RMSE 0.327  test RMSE 0.506  item-similarity rank corr vs truth 0.986
# rank 10: train RMSE 0.294  test RMSE 0.603  item-similarity rank corr vs truth 0.984` }],
      follow: ["How would you add bias terms? → Predict μ + b_i + c_j + p_i·q_j and update b_i, c_j with the same error; it helps when some fans rate everything high.", "How do you vectorise it? → Use mini-batches of observed cells with NumPy indexing, or switch to ALS, where each side is a batch of small ridge solves.", "How do you test it? → A tiny matrix with a known exact factorisation should reach near-zero training error; check RMSE falls over epochs; check that unobserved cells never enter the loss."]
    },
    {
      q: "When would you use a classic ML model instead of an LLM? Walk me through a real decision, including cost, latency and how you would run it in production.",
      l: "scenario",
      a: `<h4>What they are testing</h4>
<p>Judgement. AI engineer interviewers want to see that you do not reach for an LLM by reflex, that you can put numbers on the decision, and that you know what it takes to keep any model healthy in production. Strong candidates also say when the LLM <em>is</em> the right answer.</p>
<h4>Answer</h4>
<p><b>Start from the task, not the model.</b> I ask five questions. Is the output a fixed set of labels or a number, or open-ended text? Do labelled examples exist, or can we get them cheaply? What is the volume and the latency budget? Are the inputs text, or tables of numbers? Do we need a tunable score and an audit trail?</p>
<p><b>A real example.</b> Routing a football club's support emails into refund request, refund status or other (AI Module 12, lesson 16; synthetic emails with Hinglish, typos and 8% deliberately flipped labels). A TF-IDF + logistic regression pipeline trained on 900 emails scored <b>91.0%</b> accuracy (macro F1 0.907) on 300 held-out emails. It ran in <b>0.497 ms</b> per email on one CPU core (0.014 ms batched), from a <b>23 KB</b> file that trains in a fraction of a second. Its "errors" included cases where the label was wrong and the model right. With 8% label noise the ceiling is about 92%, so an LLM has almost no room to be more accurate here.</p>
<p><b>Cost arithmetic.</b> As an LLM call, each email is about 58 input tokens (a 46-token prompt plus a 12.3-token average email, counted with a real tokenizer) plus a few output tokens. Per million emails that is about 58 million billed input tokens, against 497 seconds of one CPU core for the small model. Multiply by any current per-token price and the gap is orders of magnitude. Latency: Airbnb measured frontier APIs at about 900 ms median on its classification task (AI Module 10, lesson 25), roughly 1,800 times our 0.5 ms. Airbnb's own decision went the same way at scale: a fine-tuned 2-billion-parameter model reached max F1 0.902 against 0.884 for the best frontier model on a concise prompt, at 35 ms, with the frontier APIs costing roughly 77 to 174 times as much at its traffic.</p>
<p><b>So I choose the small model when</b> the label set is fixed, labels exist, volume or latency matter, the inputs are tabular (an LLM is the wrong tool for a no-show table where gradient boosting or logistic regression shine), or I need a calibrated probability and a threshold I can move.</p>
<p><b>I choose an LLM when</b> there are no labels yet and I need something working today, the categories change weekly, the output is generated text or needs reasoning over long documents, or the volume is low enough that cost does not matter. Often I start with the LLM, log its answers, have people correct a sample, and <b>distil</b> into a small model once there are a few thousand labels.</p>
<p><b>The usual production answer is a cascade.</b> The small model handles what it is confident about; the rest goes to an LLM or a person. With a 0.7 confidence gate, 89% of the emails stayed with the small model (92.1% right) and 11% went on. That cuts an LLM bill by about 89%. The routed emails become new labels.</p>
<p><b>Running it.</b> Ship the whole fitted pipeline as one versioned artifact, so there is no training–serving skew. Monitor system metrics (p99 latency, errors), inputs (PSI per feature: a kick-off schedule change scored 0.613 against 0.003 for an unchanged month; unknown-word rate for text), outputs (class mix, confidence histogram, fallback share) and quality (weekly accuracy on freshly labelled emails). Retrain on a schedule and on alarms. Promote a new model only if it beats the current one on the same fixed test set and a recent one, after a shadow run, with rollback ready.</p>
<h4>Trade-offs</h4>
<ul>
<li>Small model: cheap, fast, auditable, tunable; needs labels and a retraining pipeline, and fails on things it has never seen (a new "parking pass refund" email scored a top probability of only 0.434).</li>
<li>LLM: zero-shot, flexible and handles novelty; costs tokens and about a second per call, varies between versions, is harder to calibrate, and sends data to a third party unless self-hosted.</li>
<li>Cascade: the best of both, but two systems to monitor, and the gate catches uncertainty, not confident mistakes. Accuracy on kept emails rose only from 91.0% to 92.1%, because most errors were confident label noise.</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Comparing a tuned LLM prompt with an untuned baseline, or on different test sets.</li>
<li>Quoting accuracy without the noise ceiling or a per-class breakdown.</li>
<li>Forgetting the ongoing cost of either option: retraining and labelling for the small model, prompt and version drift for the LLM.</li>
<li>Treating "LLM vs classic" as either/or, when the strongest systems combine them.</li>
</ul>`,
      follow: ["The business wants a fourth category next month. What changes? → For the LLM, a prompt edit. For the classifier, collect a few hundred labelled examples (LLM pre-labelling helps), retrain, and re-validate all classes, because adding a class shifts the others.", "How would you compare the two fairly? → Same held-out test set, same metric (macro F1, per class), plus cost per 1,000 items and p95 latency; check the gap against the label-noise ceiling and its confidence interval.", "When is fine-tuning a small LLM the middle ground? → When the task needs language understanding beyond n-grams, labels exist, and volume is high: the Airbnb case (AI Module 9 covers how)."]
    },
    {
      q: "How do you detect and handle drift for a model in production? What is PSI?",
      l: "ml basics",
      a: `<h4>What they are testing</h4>
<p>Whether you know the kinds of drift, a concrete metric, how to compute it, and, importantly, that a drift alarm is a trigger to investigate, not proof the model is broken.</p>
<h4>Answer</h4>
<p>Three things can change after deployment. <b>Data drift</b>: the inputs P(x) move, for example a new competition puts more matches at 21:00. <b>Label drift</b>: the class mix P(y) moves, for example refund requests spike after a washed-out match. <b>Concept drift</b>: the rule P(y | x) changes, for example a new refund policy makes the same email mean something else.</p>
<p>The <b>population stability index</b> compares a feature's binned distribution in production with training:</p>
<div class="formula">PSI = Σ over bins (actual% − expected%) × ln(actual% / expected%)</div>
<p>Real example (AI Module 12, lesson 16): kick-off hour shares in training were 19.6 / 30.8 / 29.5 / 20.1% for 15:00 / 17:00 / 19:00 / 21:00. After a schedule change they were 4.6 / 15.3 / 29.0 / 51.1%. The 21:00 bin alone contributes (0.511 − 0.201) × ln(0.511 / 0.201) = 0.289. The total is 0.613. A second month on the old schedule scored 0.003. A common rule of thumb from credit scoring: below 0.1 stable, 0.1 to 0.25 watch, above 0.25 act.</p>
<p><b>Handling it:</b> (1) alert on PSI per important feature, on the predicted-class mix and on the confidence histogram; (2) check quality on freshly labelled recent data, because PSI does not measure accuracy; (3) if quality fell, retrain on recent data (or reweight), recalibrate the threshold, and compare against the current model on the same test set before promoting; (4) for concept drift, update the labels and definitions first.</p>
<h4>Trade-offs</h4>
<p>PSI is cheap and needs no labels, but it is per-feature and sensitive to binning and sample size. Label-based monitoring is the truth, but labels arrive late. Use both. Retraining on a fixed schedule is simple; trigger-based retraining reacts faster but needs reliable alarms.</p>
<h4>Common mistakes</h4>
<ul><li>Retraining automatically on every PSI alarm without checking quality.</li><li>Empty bins (log of 0): add a small epsilon or merge bins.</li><li>Monitoring only inputs and never the model's outputs and confidence.</li></ul>`,
      code: [{ t: "PSI on kick-off hours (real run)", lang: "Python", src: String.raw`import sys, numpy as np
sys.path.insert(0, "ml"); import data

def psi(expected, actual, bins):
    """Population stability index: how far a feature's distribution has moved from the training data."""
    e = np.histogram(expected, bins)[0] / len(expected) + 1e-6
    a = np.histogram(actual, bins)[0] / len(actual) + 1e-6
    return float(np.sum((a - e) * np.log(a / e)))

train = data.no_show()[0]["kickoff_hour"]                            # 6,000 bookings the model was trained on
rng = np.random.default_rng(16); hours, bins = [15, 17, 19, 21], [14, 16, 18, 20, 22]
new = rng.choice(hours, 2000, p=[0.05, 0.15, 0.3, 0.5])             # a new competition: far more 21:00 games
same = rng.choice(hours, 2000, p=[0.2, 0.3, 0.3, 0.2])              # a later month, same schedule
for name, x in (("train", train), ("same", same), ("new", new)):
    print(f"{name:5s} share per kick-off hour:", np.round(np.histogram(x, bins)[0] / len(x), 3))
print("same schedule PSI", round(psi(train, same, bins), 3))
print("new schedule  PSI", round(psi(train, new, bins), 3))

# Real output of this script:
# train share per kick-off hour: [0.196 0.308 0.295 0.201]
# same  share per kick-off hour: [0.195 0.286 0.316 0.202]
# new   share per kick-off hour: [0.046 0.153 0.29  0.511]
# same schedule PSI 0.003
# new schedule  PSI 0.613` }],
      follow: ["How do you monitor drift for free text? → Track length, out-of-vocabulary rate, embedding-centroid distance and the model's confidence histogram; the unseen parking-pass emails dropped to a top probability of 0.434.", "PSI or a KS test? → KS works on continuous features without bins and gives a p-value, but with large samples tiny shifts become significant; PSI's thresholds are easier to act on.", "How do you get labels to measure quality? → Sample production predictions weekly for human review, and use downstream signals such as agents' corrections or refunds actually issued."]
    }
],
  resources: [
{"t":"scikit-learn user guide: Common pitfalls and recommended practices","n":"Data leakage and inconsistent preprocessing, with pipeline fixes; the reference for lesson 2.","u":"https://scikit-learn.org/stable/common_pitfalls.html"},
{"t":"scikit-learn user guide: Cross-validation","n":"k-fold, stratified, group and time-series splits, and why the test set stays locked (lesson 2).","u":"https://scikit-learn.org/stable/modules/cross_validation.html"},
{"t":"scikit-learn: TimeSeriesSplit","n":"Expanding-window splits for models that predict the future, with the gap option for late labels (lesson 2).","u":"https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html"},
{"t":"scikit-learn user guide: Linear models","n":"Least squares, ridge and logistic regression as implemented in the library used in lessons 1, 3 and 4.","u":"https://scikit-learn.org/stable/modules/linear_model.html"},
{"t":"scikit-learn user guide: Metrics and scoring","n":"Every metric in lesson 4: confusion matrix, precision, recall, F1, ROC AUC, average precision, log loss, Brier score, and regression metrics from lesson 3.","u":"https://scikit-learn.org/stable/modules/model_evaluation.html"},
{"t":"scikit-learn user guide: Probability calibration","n":"Calibration curves, Platt scaling and isotonic regression with CalibratedClassifierCV (lesson 4).","u":"https://scikit-learn.org/stable/modules/calibration.html"},
{"t":"An Introduction to Statistical Learning (free book)","n":"Chapters 2 to 5 cover the ideas of lessons 1 to 4 (the learning problem, linear regression, logistic regression, resampling) in plain language.","u":"https://www.statlearning.com/"},
{"t":"Dive into Deep Learning (free book)","n":"Builds linear regression and gradient descent from scratch in code, the bridge from lesson 3 to the neural networks of lessons 12 to 14.","u":"https://d2l.ai/"},
{"t":"The Elements of Statistical Learning (free book)","n":"The deeper version: the bias–variance decomposition, L1/L2 geometry and gradient boosting derived properly. Read after ISL when an interviewer goes into the maths.","u":"https://hastie.su.domains/ElemStatLearn/"},
{"t":"scikit-learn user guide: Validation and learning curves","n":"How to plot training vs validation scores against a hyperparameter or against training size, the diagnostic used in lesson 5.","u":"https://scikit-learn.org/stable/modules/learning_curve.html"},
{"t":"scikit-learn user guide: Decision trees","n":"CART, Gini and entropy, the stopping parameters and minimal cost-complexity pruning (lesson 6).","u":"https://scikit-learn.org/stable/modules/tree.html"},
{"t":"scikit-learn user guide: Ensembles","n":"Random forests, out-of-bag estimates, histogram gradient boosting with early stopping and missing values, AdaBoost and stacking (lesson 7).","u":"https://scikit-learn.org/stable/modules/ensemble.html"},
{"t":"scikit-learn user guide: Permutation feature importance","n":"Why impurity importance misleads on high-cardinality features and how permutation importance on held-out data fixes it (lesson 7).","u":"https://scikit-learn.org/stable/modules/permutation_importance.html"},
{"t":"XGBoost: Introduction to boosted trees","n":"A short derivation of gradient boosting with second-order gradients and regularised leaves, the basis of XGBoost and LightGBM (lesson 7).","u":"https://xgboost.readthedocs.io/en/stable/tutorials/model.html"},
{"t":"scikit-learn user guide: Preprocessing data","n":"Scalers, one-hot and ordinal encoders, and TargetEncoder with its built-in cross-fitting (lesson 8).","u":"https://scikit-learn.org/stable/modules/preprocessing.html"},
{"t":"scikit-learn user guide: Imputation of missing values","n":"SimpleImputer, missing indicators, KNN and iterative imputation, and which estimators accept NaN natively (lesson 8).","u":"https://scikit-learn.org/stable/modules/impute.html"},
{"t":"scikit-learn user guide: Pipelines and composite estimators","n":"Pipeline and ColumnTransformer: how to keep every preprocessing step fitted on training data only and ship one object (lesson 8).","u":"https://scikit-learn.org/stable/modules/compose.html"},
{"t":"scikit-learn: Novelty and outlier detection","n":"Isolation Forest, Local Outlier Factor and one-class SVM compared, with when to use each (lesson 9).","u":"https://scikit-learn.org/stable/modules/outlier_detection.html"},
{"t":"scikit-learn: Clustering","n":"K-means, agglomerative, Gaussian-mixture-style and density-based clustering side by side, plus silhouette and adjusted Rand index (lesson 10).","u":"https://scikit-learn.org/stable/modules/clustering.html"},
{"t":"scikit-learn: Decomposing signals in components (PCA)","n":"How PCA is computed, explained variance, and related methods (lesson 10).","u":"https://scikit-learn.org/stable/modules/decomposition.html"},
{"t":"scikit-learn: Tuning the hyper-parameters of an estimator","n":"GridSearchCV, RandomizedSearchCV and successive halving, with the rules for keeping test data out of the search (lesson 11).","u":"https://scikit-learn.org/stable/modules/grid_search.html"},
{"t":"CS231n notes: backpropagation, intuitions","n":"Stanford's classic notes on the chain rule as a circuit of local gradients; the best short read after lesson 12.","u":"https://cs231n.github.io/optimization-2/"},
{"t":"PyTorch documentation: torch.optim","n":"The SGD, momentum, Adam and AdamW update rules and learning-rate schedulers used in lesson 13, with every parameter explained.","u":"https://pytorch.org/docs/stable/optim.html"},
{"t":"PyTorch documentation: torch.nn","n":"Reference for the layers in lessons 13–14: Linear, Conv2d, MaxPool2d, BatchNorm1d, Dropout, Embedding and GRU, including how train() and eval() change their behaviour.","u":"https://pytorch.org/docs/stable/nn.html"},
{"t":"CS231n notes: Convolutional Neural Networks","n":"Stanford's classic explanation of convolution, padding, stride, pooling and parameter counting, with diagrams. The best second read after lesson 14.","u":"https://cs231n.github.io/convolutional-networks/"},
{"t":"Andrej Karpathy: A Recipe for Training Neural Networks","n":"A practical debugging order for training: overfit one batch, check the initial loss, then tune. It is the habit lesson 13 teaches.","u":"https://karpathy.github.io/2019/04/25/recipe/"},
{"t":"Deep Learning (Goodfellow, Bengio, Courville)","n":"The standard deep-learning textbook, free online. Chapters 8 (optimisation), 9 (CNNs) and 10 (sequence models) are the maths behind lessons 13–14.","u":"https://www.deeplearningbook.org/"},
{"t":"Google Machine Learning: Recommendation Systems course","n":"A short course on candidate generation, matrix factorisation, cold start and two-tower models: lesson 15 at production scale.","u":"https://developers.google.com/machine-learning/recommendation"},
{"t":"scikit-learn user guide: text feature extraction","n":"How CountVectorizer and TfidfVectorizer build the features of lesson 16's email classifier, including n-grams, min_df and the exact idf formula.","u":"https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction"},
{"t":"scikit-learn user guide: model persistence","n":"How to save and load a fitted pipeline, the version-compatibility rules, and the security warning about loading pickles from untrusted sources (lesson 16).","u":"https://scikit-learn.org/stable/model_persistence.html"},
{"t":"Google: Rules of Machine Learning","n":"Martin Zinkevich's best practices for ML in production: start simple, monitor, avoid training–serving skew. The mindset behind lesson 16.","u":"https://developers.google.com/machine-learning/guides/rules-of-ml"}
]
});
