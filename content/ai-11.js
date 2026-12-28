window.MODULES = window.MODULES || [];
window.MODULES.push({
  id: "ai-11",
  track: "ai",
  num: "Module 11",
  title: "Document AI & multimodal",
  time: "2–3 weeks",
  lede: "Turn PDFs, scans, forms, tables and phone calls into validated records a business system can trust. Every lesson runs on the same small corpus of Riverside FC supplier documents: real extraction runs where plain code can do the work, clearly labelled sample outputs where a model would, and the validation, evaluation and review design that decides whether anything gets paid.",
  tools: ["pdfplumber and pypdf", "OCR engines (Tesseract, PaddleOCR, cloud OCR)", "Layout parsers (Docling, Unstructured)", "Table extraction", "Vision-language models", "Schema-first extraction", "GSTIN and arithmetic validation", "Three-way match", "Confidence thresholds and human review", "Field-level evaluation and ANLS", "Page classification and splitting", "PII redaction", "Speech-to-text and WER"],
  why: `<p>Most enterprise AI work is not chat. It is documents: invoices, purchase orders, delivery notes, contracts, KYC forms, claims, receipts and call recordings that people retype into a system today. A forward-deployed engineer at a procurement, fintech or insurance company spends much of their first months on exactly this: getting messy files into clean records, proving the numbers are right, and deciding which ones a person must check before money moves.</p>
<p>It is also where interviewers can tell who has shipped. "Use GPT-4 to read the invoice" is the junior answer. The senior answer separates digital PDFs (read the text layer, no model needed) from scans (OCR or a vision model), extracts into a strict schema, validates with checksums and arithmetic, matches against the purchase order, routes low-confidence fields to a reviewer, and measures field-level accuracy on a golden set of documents.</p>
<p>This module builds that pipeline step by step on six supplier documents and one call transcript. You will see a text layer merge two columns into nonsense, a table extractor cut words in half, a date parser turn 11 October into 10 November, a vision model invent a purchase-order number, and a ₹37,000 overbilling that only a three-way match catches. Each failure comes with the fix and the code.</p>`,
  examples: [
    { tag: "Procurement", t: "Uber's invoice pipeline: the model reads, code decides", b: `<p>Uber's TextSense (AI Module 10, lesson 2) runs OCR, then an LLM that extracts every field, then plain business rules, then a human reviewer before the ERP pays. Uber reported 90% overall accuracy, 70% lower average handling time and a 25–30% cost saving against the manual process, and dropped a fine-tuned small model for an off-the-shelf large one. The pattern to copy is the split of responsibilities, which is what lessons 7 to 9 build.</p>` },
    { tag: "Quick commerce", t: "Zepto: checking refund photos with vision models", b: `<p>In Zepto's support agents (AI Module 10, lesson 11; a vendor-written post on Databricks' blog, so self-reported), customers send photos of damaged or expired items. Specialist agents use OCR on product photos for expiry dates and a jury of three vision models on refund photos; when they do not agree, the case goes to a person. Lesson 9's confidence and review design is the same idea.</p>` },
    { tag: "Design tools", t: "Figma: searching designs by image", b: `<p>Figma's AI search (AI Module 10, lesson 17) embeds design frames with an off-the-shelf CLIP model and searches them in OpenSearch, so a pasted screenshot finds a similar screen. The post is mostly about the infrastructure around the model: which frames to index, de-duplication and keeping the index fresh. Images become searchable the same way text chunks do in RAG.</p>` },
    { tag: "Voice", t: "Cisco Webex: calls as a data source", b: `<p>Webex's voice agent (AI Module 10, lesson 27; Cisco's own product blog) handles phone calls with a cascaded pipeline of speech-to-text, an LLM and text-to-speech over 8 kHz phone audio. Lesson 13 treats the transcript as a document: measure word error rate, but check the numbers and names that matter, because one misheard digit is a small error rate and a wrong refund.</p>` }
  ],
  checklist: [
    "Extract the text and words with coordinates from a digital PDF, and fix a two-column reading-order mix-up",
    "Pull a ruled and an unruled table from a PDF, and stitch a table that spans two pages",
    "Deskew and binarise a scanned page, and explain why DPI changes OCR accuracy and VLM cost",
    "Write a strict extraction schema with nullable fields and normalise dates, amounts and currency",
    "Validate a GSTIN checksum, reconcile line items with the total, and catch a wrong tax type",
    "Run a three-way match of purchase order, delivery note and invoice, and price the difference",
    "Pick a confidence threshold from data and state the review rate and the residual error it gives",
    "Score extraction on a golden set at field level (exact, normalised, ANLS) and at document level",
    "Split a multi-document PDF into its parts and route each to the right schema",
    "Detect ticked checkboxes and redact PII before a document leaves your network",
    "Measure WER on a call transcript and explain why entity accuracy matters more",
    "Draw the full production pipeline with costs per page, queues, review and an audit trail"
  ],
  project: { t: "An accounts-payable inbox that pays only what it can prove", b: `<p>Build a pipeline that takes the supplier documents of this module (or your own synthetic set of at least 30) from a folder or email inbox to validated records: classify and split, read the text layer of digital PDFs and fall back to OCR or a vision model for scans (sample outputs are fine), extract into a strict schema, validate (checksums, arithmetic, tax rules, vendor master, three-way match), and route anything that fails or falls under your confidence threshold to a simple review screen that shows the page next to the fields.</p><p><b>Done when:</b> a golden set of at least 30 documents is scored at field and document level in CI; the straight-through rate and the residual error rate are reported for your chosen threshold; every posted record links to its source page, the extracted values and who approved it; and a two-page write-up explains the architecture, the cost per page and the failures you have not fixed yet.</p>` },
  lessons: [
{
      t: "Document AI: from a PDF to a database row",
      zero: `<p>In AI Module 10, lesson 2 you saw Uber's invoice pipeline from the outside. Now you build one from zero, on the paperwork of Riverside FC, a fictional football club. Kestrel Catering, a Mumbai caterer, sends this one-page PDF after a home match:</p>
<div class="worked"><b>Kestrel Catering Pvt Ltd · TAX INVOICE</b><br>Invoice No: KCPL/24-25/1043 · Invoice Date: 14/09/2026 · PO Number: RFC-PO-7781<br>GSTIN: 27AAKCK4821Q1ZW · Bill To: Riverside Football Club Pvt Ltd, GSTIN 27AAECR5521H1ZF<br>A ruled table of 5 items · Sub Total 121,500.00 · CGST @ 9% 10,935.00 · SGST @ 9% 10,935.00 · <b>Total Amount (INR) 143,370.00</b></div>
<p>Finance does not want a PDF. It wants database rows the payment system can read. This is exactly what about 50 lines of plain Python (no AI model) pulled out of that PDF, <b>real run</b>:</p>
<div class="tbl"><table><thead><tr><th>line</th><th>description</th><th>HSN</th><th>qty</th><th>rate</th><th>amount</th></tr></thead><tbody>
<tr><td>1</td><td>Veg samosa (box of 50)</td><td>2106</td><td>40</td><td>450.00</td><td>18,000.00</td></tr>
<tr><td>2</td><td>Chicken roll</td><td>1602</td><td>600</td><td>85.00</td><td>51,000.00</td></tr>
<tr><td>3</td><td>Masala chai (litre)</td><td>0902</td><td>120</td><td>160.00</td><td>19,200.00</td></tr>
<tr><td>4</td><td>Bottled water 500 ml</td><td>2201</td><td>1500</td><td>12.00</td><td>18,000.00</td></tr>
<tr><td>5</td><td>Staff meals</td><td>9963</td><td>85</td><td>180.00</td><td>15,300.00</td></tr>
</tbody></table></div>
<p>Plus one header row: invoice <code>KCPL/24-25/1043</code>, total <code>143370.0</code>, status <code>auto-post</code>, because all five checks passed (the tax ID is well-formed, the sums add up, the tax type fits the states).</p>
<p>That journey, from a file a person can read to rows a program can trust, is called <b>document AI</b> (also "intelligent document processing"). This lesson walks the whole journey; lessons 2–14 each open one step.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="The Kestrel invoice flows through the pipeline: PDF, text-layer check, pdfplumber, fields, validation, a pass decision, and two database tables; a scan would branch to OCR and a failed check to a review queue"><g data-s="1"><use href="#i-doc" x="38" y="52" width="48" height="48" class="ico"/><text class="t-l" x="62" y="122" text-anchor="middle">Kestrel PDF</text><text class="t-n" x="62" y="140" text-anchor="middle">KCPL/24-25/1043</text><text class="t-n" x="62" y="156" text-anchor="middle">1 page</text></g><g data-s="2"><path class="ar" d="M96 78 L144 78"/><path class="n-ai" d="M190 48 L232 78 L190 108 L148 78 Z"/><text class="t-b" x="190" y="83" text-anchor="middle">Text?</text><path class="ar" d="M236 78 L294 78"/><text class="t-n" x="265" y="68" text-anchor="middle">727 chars</text><path class="ar-d" d="M190 112 L190 166"/><rect class="n" x="130" y="170" width="120" height="44" rx="8"/><text class="t-b" x="190" y="197" text-anchor="middle">Scan → OCR</text><text class="t-n" x="190" y="232" text-anchor="middle">0 chars · lesson 3</text></g><g data-s="3"><rect class="n" x="300" y="40" width="176" height="76" rx="8"/><use href="#i-gear" x="308" y="48" width="30" height="30" class="ico"/><text class="t-l" x="398" y="74" text-anchor="middle">pdfplumber</text><text class="t-s" x="398" y="96" text-anchor="middle">text layer + table</text><text class="t-n" x="388" y="138" text-anchor="middle">5 item rows × 5 cols</text><path class="ar" d="M480 78 L514 78"/></g><g data-s="4"><rect class="n" x="520" y="40" width="180" height="76" rx="8"/><use href="#i-stack" x="528" y="48" width="30" height="30" class="ico"/><text class="t-l" x="620" y="74" text-anchor="middle">Fields</text><text class="t-s" x="620" y="96" text-anchor="middle">9 header fields</text><text class="t-n" x="606" y="138" text-anchor="middle">PO RFC-PO-7781</text><text class="t-n" x="606" y="154" text-anchor="middle">total 143,370.00</text><path class="ar" d="M690 120 L690 262"/></g><g data-s="5"><rect class="n-ai" x="470" y="268" width="240" height="140" rx="10"/><use href="#i-check" x="478" y="276" width="28" height="28" class="ico-ai"/><text class="t-l" x="600" y="296" text-anchor="middle">Validate</text><text class="t-m" x="484" y="322">18,000+51,000+19,200</text><text class="t-m" x="484" y="340">+18,000+15,300 = 121,500</text><text class="t-m" x="484" y="358">121,500+2×10,935 = 143,370</text><text class="t-m" x="484" y="376">GSTIN check digit: pass</text><text class="t-m" x="484" y="394">state 27 → 27: CGST+SGST</text></g><g data-s="6"><path class="ar" d="M466 330 L418 330"/><path class="n-ai" d="M378 300 L414 330 L378 360 L342 330 Z"/><text class="t-b" x="378" y="335" text-anchor="middle">Pass?</text><path class="ar-w" d="M378 364 L378 408"/><rect class="n-fde" x="300" y="412" width="156" height="44" rx="8"/><use href="#i-person" x="306" y="418" width="30" height="30" class="ico-fde"/><text class="t-b" x="398" y="439" text-anchor="middle">Review queue</text><text class="t-n" x="470" y="432">Ashby A-2291: tax type ✗</text><text class="t-s" x="470" y="450">(lesson 8)</text></g><g data-s="7"><path class="ar" d="M338 330 L150 330"/><text class="t-n" x="244" y="320" text-anchor="middle">5/5 checks pass</text><use href="#i-db" x="86" y="304" width="52" height="52" class="ico-ok"/><text class="t-l" x="112" y="378" text-anchor="middle">Database</text><text class="t-n" x="112" y="396" text-anchor="middle">invoices: 1 row</text><text class="t-n" x="112" y="412" text-anchor="middle">invoice_lines: 5 rows</text><text class="t-n" x="112" y="428" text-anchor="middle">status auto-post</text></g></svg>`,
        steps: [
          "The input: Kestrel Catering's invoice KCPL/24-25/1043, a one-page PDF made by billing software.",
          "First question: does the PDF carry text? This one has a text layer of 727 characters, so it is a digital PDF. A scanned copy of the same page has 0 characters and must go through OCR first (lesson 3). Both paths rejoin at the fields step.",
          "pdfplumber, a free Python library, reads the text layer and the ruled table: one header row plus 5 item rows of 5 columns each.",
          "Patterns pull out 9 header fields: vendor, vendor GSTIN, invoice number, date, PO number, subtotal, CGST, SGST and total. PO is RFC-PO-7781, total 143,370.00.",
          "Validation, in plain code: the 5 line amounts add up to 121,500; adding CGST and SGST of 10,935 each gives exactly 143,370; the GSTIN check digit is right; and both GSTINs start with 27 (Maharashtra), so CGST + SGST is the correct tax type.",
          "A decision: every check must pass. When one fails, the invoice goes to a person instead. In the same real run, Ashby's invoice A-2291 fails the tax-type rule, so it would land in this queue (lesson 8 explains the rule).",
          "All 5 checks pass, so the pipeline writes 1 row to an invoices table and 5 rows to an invoice_lines table, with status auto-post. The PDF has become data."
        ],
        cap: "The whole module on one page: the real Kestrel invoice goes from PDF to text to fields to checks to database rows. Every number here is from a real run." },
      how: `<p>Here is the same journey step by step, with the numbers from the real run. Each step has a name you will meet again.</p>
<ol>
<li><b>Ingest.</b> The file arrives (an email attachment, a supplier portal upload, a folder) and is stored unchanged. Keep the original bytes: every later step can be re-run from them.</li>
<li><b>Find out what kind of PDF it is.</b> A PDF can hold real characters, or only a picture of a page. The quick test is to ask for the text. Kestrel's PDF gives 727 characters. A scan of the same page, a 150 dpi image, gives 0.</li>
<li><b>Read.</b> For a digital PDF, a library reads the <b>text layer</b> (the characters stored inside the file, each with a position). For a scan, <b>OCR</b> (optical character recognition: software that turns a picture of text into characters) has to produce that text first.</li>
<li><b>Structure.</b> Turn loose text into named <b>fields</b> (one value each, like the invoice number) and <b>line items</b> (the table rows). Here simple patterns were enough because every Kestrel invoice uses the same template. Lessons 4 to 7 cover what to do when templates vary: layout models, table tools, vision models and LLMs.</li>
<li><b>Normalise.</b> Turn "18,000.00" into the number 18000.0 and keep the date and currency in a standard form. Small step, many bugs (lesson 7).</li>
<li><b>Validate.</b> Check the record against arithmetic and business rules before anyone trusts it. On Kestrel all of these pass:</li>
</ol>
<div class="formula">18,000 + 51,000 + 19,200 + 18,000 + 15,300 = 121,500 (Sub Total ✓)<br>121,500 + 10,935 + 10,935 = 143,370 (Total ✓)<br>each line: 40 × 450 = 18,000 · 600 × 85 = 51,000 · 120 × 160 = 19,200 · 1500 × 12 = 18,000 · 85 × 180 = 15,300 ✓</div>
<ol start="7">
<li><b>Route.</b> All checks pass, so the record can be posted automatically (<b>straight-through processing</b>: no person touches it). Any failure sends it to a <b>review queue</b>, where a person compares the PDF with the fields.</li>
<li><b>Store.</b> One row in <code>invoices</code>, five in <code>invoice_lines</code>, linked by the invoice number, plus a status. From here the accounts system can match it to the PO and pay.</li>
</ol>
<h4>The two kinds of PDF</h4>
<div class="tbl"><table><thead><tr><th></th><th>Digital PDF</th><th>Scanned PDF (or photo)</th></tr></thead><tbody>
<tr><td>Made by</td><td>billing software, "Save as PDF"</td><td>a scanner or phone camera</td></tr>
<tr><td>Text layer</td><td>yes: Kestrel has 727 characters</td><td>no: the Kestrel scan has 0</td></tr>
<tr><td>How to read it</td><td>a PDF library, in milliseconds</td><td>image clean-up, then OCR or a vision model</td></tr>
<tr><td>Typical errors</td><td>wrong reading order, broken tables</td><td>misread characters (8 read as B), skew, noise</td></tr>
<tr><td>Lessons</td><td>2, 4, 5</td><td>3, 4, 6</td></tr>
</tbody></table></div>
<p>Most real inboxes mix both, sometimes inside one file. Deciding which path each page takes is the first design choice in every document pipeline.</p>`,
      deep: `<h4>Why it is harder than the Kestrel run makes it look</h4>
<p>Kestrel is the easy case: digital, one page, ruled table, one template. The rest of the corpus is built to break that script, and every break below is a real run unless it says sample:</p>
<ul>
<li><b>Two columns.</b> Ashby's invoice puts "From" and "Billed to" side by side. Both pypdf and pdfplumber read straight across and return <code>Ashby Floodlights &amp; Electricals Riverside Football Club Pvt Ltd</code> as one line (lesson 2).</li>
<li><b>No ruling lines.</b> On Ashby's unruled table pdfplumber's line-based strategy finds 0 tables (lesson 5).</li>
<li><b>Tables across pages.</b> Hillford's 32 service rows are split 26 + 6 over two pages with a repeated header; stitched correctly, the amounts sum to exactly the 502,750.00 subtotal (lesson 5).</li>
<li><b>Scans.</b> A sample OCR output (no model was run) reads the GSTIN as <code>27AAKCK4B21Q1ZW</code>: an 8 became a B (lesson 3).</li>
<li><b>Confident inventions.</b> A sample vision-model output (no model was run) returns PO <code>RFC-PO-7718</code> where the page says RFC-PO-7781 (lesson 6).</li>
<li><b>Correct reading, wrong business.</b> Ashby bills a Karnataka-to-Maharashtra supply with CGST + SGST instead of IGST. Extraction is perfect; the invoice is still wrong (lesson 8).</li>
<li><b>Three documents in one PDF.</b> The RFC-PO-7802 packet holds a PO, an invoice and a delivery challan: 24 floodlights ordered and invoiced, 22 delivered. At 18,500 each that is 2 × 18,500 = ₹37,000 billed for lights that never arrived (lessons 8 and 11).</li>
</ul>
<h4>The module map</h4>
<div class="tbl"><table><thead><tr><th>Lesson</th><th>What it adds to the pipeline</th></tr></thead><tbody>
<tr><td>2. Digital PDFs</td><td>text layers, word coordinates, reading order, headers and footers</td></tr>
<tr><td>3. Scans and OCR</td><td>deskew, binarise, detection then recognition, confidences</td></tr>
<tr><td>4. Layout and parsers</td><td>typed blocks (title, table, key-value), Docling-style tools, chunking for RAG</td></tr>
<tr><td>5. Tables</td><td>ruled vs unruled, multi-page stitching, tables for an LLM</td></tr>
<tr><td>6. Vision-language models</td><td>reading the page image directly; token cost per page</td></tr>
<tr><td>7. Schema-first extraction</td><td>LLMs filling a JSON schema; dates, numbers, currency</td></tr>
<tr><td>8. Validation</td><td>GSTIN check digit, arithmetic, IGST rule, three-way match</td></tr>
<tr><td>9. Confidence and review</td><td>thresholds, review screens, straight-through rate</td></tr>
<tr><td>10. Evaluation</td><td>golden documents, field-level scores, CI regression</td></tr>
<tr><td>11. Classify and split</td><td>packets, page classifiers, duplicates</td></tr>
<tr><td>12. Forms and PII</td><td>checkboxes, handwriting, signatures, redaction, DPDP Act</td></tr>
<tr><td>13. Speech and calls</td><td>a phone call as a document: transcripts to records</td></tr>
<tr><td>14. Production</td><td>the whole system: queues, audit trail, cost per page, drift</td></tr>
</tbody></table></div>
<p>A senior interviewer probes the seams: how you decide digital vs scan per page, where the model's job ends and code's begins, and what happens to a document that passes extraction but fails a rule.</p>`,
      code: [{ t: "The whole pipeline on Kestrel in plain Python: read, structure, validate, store (real run, no model)", lang: "Python", src: String.raw`import re, json, sqlite3
import pdfplumber

PDF = "kestrel_inv_1043.pdf"
CH = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"

def gstin_ok(g):                       # GSTIN check digit (lesson 8 explains it)
    if not re.fullmatch(r"\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]", g): return False
    tot = 0
    for i, ch in enumerate(g[:14]):
        v = CH.index(ch) * (1 if i % 2 == 0 else 2); tot += v // 36 + v % 36
    return CH[(36 - tot % 36) % 36] == g[14]

money = lambda s: float(s.replace(",", ""))

with pdfplumber.open(PDF) as pdf:
    page = pdf.pages[0]
    text = page.extract_text()                       # 1. read the text layer
    print("text layer chars:", len(text), "-> digital PDF" if text.strip() else "-> scan, needs OCR")
    rows = page.extract_tables()[0]                  # 2. the ruled table, row by row

grab = lambda pat: re.search(pat, text).group(1)     # 3. header fields by pattern
vendor_gstin, buyer_gstin = re.findall(r"GSTIN: (\S+)", text)
inv = dict(vendor=text.splitlines()[0].replace(" TAX INVOICE", ""), vendor_gstin=vendor_gstin,
           invoice_number=grab(r"Invoice No: (\S+)"),
           invoice_date=grab(r"Invoice Date: (\S+)"), po_number=grab(r"PO Number: (\S+)"),
           subtotal=money(grab(r"Sub Total ([\d,.]+)")), cgst=money(grab(r"CGST @ 9% ([\d,.]+)")),
           sgst=money(grab(r"SGST @ 9% ([\d,.]+)")), total=money(grab(r"Total Amount \(INR\) ([\d,.]+)")))
lines = [dict(description=r[0], hsn=r[1], qty=int(r[2]), unit_price=money(r[3]), amount=money(r[4]))
         for r in rows[1:]]

checks = {                                           # 4. validate before anything is stored
    "gstin_checksum": gstin_ok(inv["vendor_gstin"]),
    "qty_x_price": all(abs(l["qty"] * l["unit_price"] - l["amount"]) < 0.5 for l in lines),
    "lines_sum_to_subtotal": abs(sum(l["amount"] for l in lines) - inv["subtotal"]) < 1,
    "subtotal_plus_tax_is_total": abs(inv["subtotal"] + inv["cgst"] + inv["sgst"] - inv["total"]) < 1,
    # first 2 digits = state; same state (27 = Maharashtra) must be CGST + SGST, not IGST
    "tax_type_matches_states": (vendor_gstin[:2] == buyer_gstin[:2]) == (inv["cgst"] > 0),
}
route = "auto-post" if all(checks.values()) else "human review"
print(json.dumps(inv, indent=1))
print(checks, "->", route)

db = sqlite3.connect(":memory:")                     # 5. the database rows
db.execute("CREATE TABLE invoices (invoice_number TEXT PRIMARY KEY, vendor TEXT, vendor_gstin TEXT,"
           " invoice_date TEXT, po_number TEXT, subtotal REAL, cgst REAL, sgst REAL, total REAL, status TEXT)")
db.execute("CREATE TABLE invoice_lines (invoice_number TEXT, line_no INT, description TEXT, hsn TEXT,"
           " qty REAL, unit_price REAL, amount REAL)")
db.execute("INSERT INTO invoices VALUES (?,?,?,?,?,?,?,?,?,?)", (*[inv[k] for k in (
    "invoice_number", "vendor", "vendor_gstin", "invoice_date", "po_number", "subtotal", "cgst", "sgst", "total")], route))
db.executemany("INSERT INTO invoice_lines VALUES (?,?,?,?,?,?,?)",
               [(inv["invoice_number"], i, *l.values()) for i, l in enumerate(lines, 1)])
for r in db.execute("SELECT line_no, description, qty, unit_price, amount FROM invoice_lines"): print(r)
print(db.execute("SELECT invoice_number, total, status FROM invoices").fetchone())

# Real output of this script:
# text layer chars: 727 -> digital PDF
# {
#  "vendor": "Kestrel Catering Pvt Ltd",
#  "vendor_gstin": "27AAKCK4821Q1ZW",
#  "invoice_number": "KCPL/24-25/1043",
#  "invoice_date": "14/09/2026",
#  "po_number": "RFC-PO-7781",
#  "subtotal": 121500.0,
#  "cgst": 10935.0,
#  "sgst": 10935.0,
#  "total": 143370.0
# }
# {'gstin_checksum': True, 'qty_x_price': True, 'lines_sum_to_subtotal': True, 'subtotal_plus_tax_is_total': True, 'tax_type_matches_states': True} -> auto-post
# (1, 'Veg samosa (box of 50)', 40.0, 450.0, 18000.0)
# (2, 'Chicken roll', 600.0, 85.0, 51000.0)
# (3, 'Masala chai (litre)', 120.0, 160.0, 19200.0)
# (4, 'Bottled water 500 ml', 1500.0, 12.0, 18000.0)
# (5, 'Staff meals', 85.0, 180.0, 15300.0)
# ('KCPL/24-25/1043', 143370.0, 'auto-post')` }],
      prod: `<p><b>Where companies use this.</b> Anywhere paper or PDFs carry data into a system: accounts payable (supplier invoices matched to purchase orders, the daily work of a source-to-pay platform), expense claims (fuel and food receipts like the Parkside receipt in the corpus), supplier and customer onboarding (forms, tax IDs, bank details, KYC documents), logistics (delivery challans, bills of lading), insurance claims, lending (bank statements, salary slips) and contracts. The shape is always the one in the figure.</p>
<p><b>The trade-offs you will be asked about.</b></p>
<ul>
<li><b>Cheap path first.</b> Reading a text layer is plain code: pdfplumber took about 12 ms for the one-page Ashby invoice (real run, one laptop). OCR and model calls cost far more, so send them only pages without text.</li>
<li><b>Templates do not scale.</b> The regexes above work for Kestrel's template and no other. With hundreds of suppliers you need layout-aware or model-based extraction (lessons 4 to 7), and the validators stay the same.</li>
<li><b>The model reads; code decides.</b> Arithmetic, tax rules and PO matching are deterministic checks that an auditor can read. Never let a model decide whether to pay.</li>
<li><b>Measure the right thing.</b> The business metric is how many documents go straight through with zero errors, not average field accuracy (lessons 9 and 10).</li>
</ul>
<p><b>Watch for</b> template changes, worse scans and duplicate invoices; monitor pass rates per vendor.</p>
<div class="say"><b>Say it in an interview:</b> "A document pipeline is ingest, decide digital or scan per page, read the text layer or OCR it, extract fields and line items into a schema, normalise, validate with arithmetic and business rules, then auto-post or send to review. On a clean digital invoice that is all plain code: the Kestrel invoice's five lines sum to 121,500, plus 10,935 CGST and 10,935 SGST gives the 143,370 total, so it posts. Models earn their place only where templates vary or there is no text layer, and the validators stay in code."</div>
<p><b>Next:</b> step 3 looked trivial on Kestrel. Lesson 2 opens up the text layer itself: what a PDF really stores, why Ashby's two columns come out interleaved, and how word coordinates fix it.</p>`,
      quiz: [
        { q: "A PDF returns 0 characters when you ask a PDF library for its text. What does that most likely mean?", o: ["The PDF is corrupted", "It is a scan or photo: the page is only an image, so it needs OCR or a vision model", "The text is encrypted and needs a password", "The library does not support Indian invoices"], a: 1, why: "Digital PDFs carry a text layer (Kestrel: 727 characters). A scanned page is a picture with no characters inside, so it must go through OCR first. Encryption and corruption exist but raise errors rather than returning empty text." },
        { q: "Kestrel's five line amounts sum to 121,500 and 121,500 + 10,935 + 10,935 = 143,370 matches the printed total. Why run these checks if the text was read perfectly?", o: ["They are not needed for digital PDFs", "Checks catch errors from any source (misreads, model inventions, or a supplier's own mistake) before money moves", "They make extraction faster", "Tax law requires the software to recompute totals"], a: 1, why: "Validation is independent of how the text was read. Ashby's invoice is read perfectly and still fails the tax-type rule; a scan can turn 1500 into 1.500. Plain-code checks catch both." },
        { q: "Why does the pipeline store one row in invoices and five rows in invoice_lines, instead of one wide row?", o: ["SQLite cannot store more than ten columns", "An invoice has a variable number of line items, so header fields and line items are separate tables linked by the invoice number", "It is faster to extract tables that way", "The PDF has two pages"], a: 1, why: "Header fields occur once per document; line items repeat a variable number of times (Kestrel 5, Hillford 32). A header table plus a lines table is the standard shape for invoices, POs and delivery notes, and it makes PO matching per line possible." }
      ]
    },
{
      t: "Digital PDFs: text layers, coordinates and reading order",
      zero: `<p>In lesson 1 the Kestrel invoice gave up its text in a clean order. Now try Ashby Floodlights' invoice A-2291. Its top half has two columns, printed side by side:</p>
<div class="worked"><b>From</b> (left): Ashby Floodlights &amp; Electricals · 22 Peenya Industrial Area, · Bengaluru 560058 · GSTIN 29AFAPA7712M1ZF<br><b>Billed to</b> (right): Riverside Football Club Pvt Ltd · Riverside Park, Lower Parel, · Mumbai 400013 · GSTIN 27AAECR5521H1ZF</div>
<p>This is exactly what pypdf, the most common Python PDF library, returned for those lines (<b>real run</b>; pdfplumber returned the same lines word for word):</p>
<pre class="snip">From Billed to
Ashby Floodlights &amp; Electricals Riverside Football Club Pvt Ltd
22 Peenya Industrial Area, Riverside Park, Lower Parel,
Bengaluru 560058 Mumbai 400013
GSTIN 29AFAPA7712M1ZF GSTIN 27AAECR5521H1ZF</pre>
<p>Every word is right, yet the supplier's and the club's names are glued into one line. Ask an LLM "who is the vendor?" and it has to guess where one name ends.</p>
<p>The fix uses what the PDF does store: the position of every word. pdfplumber found 89 words, each with a box. "Ashby" starts at x = 56.7 points from the left edge; "Billed" starts at x = 311.8. Keep words left of x = 300 apart from words to the right, and the two columns come back intact:</p>
<pre class="snip">LEFT:  Ashby Floodlights &amp; Electricals | 22 Peenya Industrial Area, | Bengaluru 560058 | GSTIN 29AFAPA7712M1ZF
RIGHT: Riverside Football Club Pvt Ltd | Riverside Park, Lower Parel, | Mumbai 400013 | GSTIN 27AAECR5521H1ZF</pre>
<p>This lesson explains why that works.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 480" role="img" aria-label="Ashby's two-column header: words with coordinates, the interleaved line that both libraries return, the split at x equals 300 into two clean columns, and Hillford's repeated header and footer lines"><g data-s="1"><text class="t-s" x="700" y="14" text-anchor="end">Ashby invoice A-2291, top of page 1</text><rect class="n" x="20" y="22" width="680" height="124" rx="8"/><text class="t-b" x="38" y="44">From</text><text class="t" x="38" y="66">Ashby Floodlights &amp; Electricals</text><text class="t" x="38" y="88">22 Peenya Industrial Area,</text><text class="t" x="38" y="110">Bengaluru 560058</text><text class="t" x="38" y="132">GSTIN 29AFAPA7712M1ZF</text><text class="t-b" x="319" y="44">Billed to</text><text class="t" x="319" y="66">Riverside Football Club Pvt Ltd</text><text class="t" x="319" y="88">Riverside Park, Lower Parel,</text><text class="t" x="319" y="110">Mumbai 400013</text><text class="t" x="319" y="132">GSTIN 27AAECR5521H1ZF</text></g><g data-s="2"><circle class="n-ai" cx="31" cy="55" r="4"/><circle class="n-ai" cx="312" cy="33" r="4"/><text class="t-n" x="38" y="166">Ashby: x0 56.7, top 106.2</text><text class="t-n" x="319" y="166">Billed: x0 311.8, top 89.2</text><text class="t-n" x="700" y="166" text-anchor="end">89 words</text></g><g data-s="3"><rect class="n-warn" x="20" y="182" width="680" height="70" rx="8"/><use href="#i-cross" x="28" y="194" width="30" height="30" class="ico-warn"/><text class="t-b" x="70" y="204">Line by line: pypdf and pdfplumber return the same mix</text><text class="t-m" x="70" y="226">Ashby Floodlights &amp; Electricals Riverside Football Club Pvt Ltd</text><text class="t-m" x="70" y="242">Bengaluru 560058 Mumbai 400013</text></g><g data-s="4"><path class="ln" d="M306 26 L306 142" stroke-dasharray="5 4"/><text class="t-n" x="306" y="14" text-anchor="middle">x = 300</text><rect class="n-ok" x="20" y="270" width="330" height="110" rx="8"/><use href="#i-check" x="28" y="278" width="24" height="24" class="ico-ok"/><text class="t-b" x="60" y="295">Left column: x0 &lt; 300</text><text class="t-s" x="36" y="318">Ashby Floodlights &amp; Electricals</text><text class="t-s" x="36" y="336">22 Peenya Industrial Area,</text><text class="t-s" x="36" y="354">Bengaluru 560058</text><text class="t-s" x="36" y="372">GSTIN 29AFAPA7712M1ZF</text><rect class="n-ok" x="370" y="270" width="330" height="110" rx="8"/><use href="#i-check" x="378" y="278" width="24" height="24" class="ico-ok"/><text class="t-b" x="410" y="295">Right column: x0 ≥ 300</text><text class="t-s" x="386" y="318">Riverside Football Club Pvt Ltd</text><text class="t-s" x="386" y="336">Riverside Park, Lower Parel,</text><text class="t-s" x="386" y="354">Mumbai 400013</text><text class="t-s" x="386" y="372">GSTIN 27AAECR5521H1ZF</text></g><g data-s="5"><use href="#i-doc" x="36" y="398" width="40" height="40" class="ico"/><text class="t-n" x="56" y="456" text-anchor="middle">p1: 33 lines</text><use href="#i-doc" x="132" y="398" width="40" height="40" class="ico"/><text class="t-n" x="152" y="456" text-anchor="middle">p2: 13 lines</text><path class="ar" d="M200 420 L222 420"/><rect class="n" x="228" y="396" width="472" height="68" rx="8"/><text class="t-b" x="244" y="418">Hillford: same line on both pages (digits masked): 5</text><text class="t-s" x="244" y="438">vendor name · address + GSTIN · footer "Page # of #" · table header</text><text class="t-s" x="244" y="455">+ 1 false hit: "Pitch maintenance, week # …" rows look alike</text></g></svg>`,
        steps: [
          "The page as a person sees it: Ashby's invoice puts the supplier (From) and the customer (Billed to) in two columns, side by side.",
          "What the PDF actually stores: words with positions, in points from the top-left corner. 'Ashby' starts at x0 = 56.7, top = 106.2; 'Billed' at x0 = 311.8, top = 89.2. pdfplumber found 89 words on this page.",
          "Both libraries build lines by grouping words with the same height on the page, then reading left to right. Words from both columns sit at the same height, so they merge into one line.",
          "The fix: split the words at x = 300 before building lines. Each side now reads top to bottom as its own column: 4 clean lines each, the supplier on the left and the club on the right.",
          "A second use of coordinates and repetition: Hillford's 2-page invoice has 33 and 13 lines. Masking digits and keeping lines found on both pages finds 5: the vendor name, address line, footer and repeated table header, plus one false hit from look-alike table rows."
        ],
        cap: "A digital PDF stores words and positions, not lines or columns. Real run on Ashby and Hillford: grouping by height interleaves columns; splitting by x restores them." },
      how: `<h4>What a text layer really is</h4>
<p>A PDF page is a list of drawing instructions: "use font F1 at 10 points, move to this x and y, draw these characters". Each character is a <b>glyph</b> (a shape from a font) placed at a position. There is no "line", "paragraph", "column" or "table" in the file, only glyphs, positions, and ruling lines drawn as graphics. Positions are in <b>points</b>: 1 point = 1/72 inch, so an A4 page is about 595 × 842 points (Kestrel's page is 595.28 × 841.89).</p>
<p>Every PDF library therefore rebuilds the structure by guessing:</p>
<ol>
<li><b>Characters to words.</b> Characters close together on the same baseline join into a word; a gap wider than a threshold starts a new one.</li>
<li><b>Words to lines.</b> Words with the same vertical position form a line, sorted left to right. This is the step that fails on Ashby: "Ashby" and "Riverside" both sit at top = 106.2, so they share a line.</li>
<li><b>Lines to reading order.</b> Lines are sorted top to bottom. Nothing tells the library that a gutter separates two columns.</li>
</ol>
<h4>The coordinate fix, step by step</h4>
<ol>
<li>Ask for words with boxes: <code>page.extract_words()</code> returns each word with <code>x0</code>, <code>x1</code> (left and right edge), <code>top</code> and <code>bottom</code>. pdfplumber measures <code>top</code> from the top of the page, which is friendlier than the PDF's own bottom-left origin.</li>
<li>Pick the header region: words with 90 &lt; top &lt; 160.</li>
<li>Split by x: left if x0 &lt; 300, right otherwise.</li>
<li>Within each side, group by rounded <code>top</code> and sort by <code>x0</code>. Result: four lines per side, as in the opening.</li>
</ol>
<h4>Headers and footers by repetition</h4>
<p>Running headers and page footers repeat on every page and pollute extraction and RAG chunks. Hillford's invoice has 33 lines on page 1 and 13 on page 2. Replace every digit run with # (so "Page 1 of 2" and "Page 2 of 2" both become "Page # of #") and keep lines present on every page. The real run finds 5: the vendor name, the address-and-GSTIN line, the footer, the repeated table header, and <code>Pitch maintenance, week # # # #,#.# #,#.#</code>. That last one is a false hit: masking digits made different table rows look identical.</p>
<h4>pypdf or pdfplumber?</h4>
<div class="tbl"><table><thead><tr><th>Library</th><th>What it gives you</th><th>Use it when</th></tr></thead><tbody>
<tr><td>pypdf</td><td>plain text, page count, metadata, split and merge; pure Python</td><td>you need text fast: 3.09 ms for Ashby's page (real run)</td></tr>
<tr><td>pdfplumber</td><td>characters, words, ruling lines and rectangles with coordinates; table extraction</td><td>you need positions or tables: 11.72 ms for the same page (real run)</td></tr>
<tr><td>PyMuPDF</td><td>fast text, blocks with boxes, page rendering to images</td><td>high volume and rendering; check its AGPL licence</td></tr>
</tbody></table></div>
<p>Both timings come from one laptop on one page; the point is the ratio, not the milliseconds.</p>`,
      deep: `<h4>Reading order without hard-coding x = 300</h4>
<p>The 300 above was read off this one template. General methods:</p>
<ul>
<li><b>Gutter search.</b> Project every word's horizontal extent onto the x-axis; a vertical band that no word crosses over many lines is a column gutter.</li>
<li><b>XY-cut.</b> Recursively split the page at the widest empty horizontal or vertical gap until each block is a single column, then read blocks top to bottom, left to right. Simple, fast, and fooled by text that spans both columns.</li>
<li><b>Library heuristics.</b> pdfminer.six (under pdfplumber) groups text into boxes with tunable layout parameters; <code>extract_text(layout=True)</code> keeps horizontal spacing so columns stay visually apart.</li>
<li><b>Layout models.</b> Detect blocks from the page image and order them (lesson 4). This is what you reach for when templates vary.</li>
</ul>
<h4>Is this page digital at all?</h4>
<p>Decide per page, not per file: packets mix generated pages and scans. Signals: characters per page (Kestrel 727, a scan 0); whether a full-page image covers the page; and the font name. A <b>searchable PDF</b> is a scan with an invisible OCR text layer added; Tesseract writes that layer with a font called GlyphLessFont. It has text, but the text is only as good as that old OCR run.</p>
<h4>Encoding gotchas</h4>
<ul>
<li><b>No Unicode map.</b> Fonts map glyph codes to characters through a ToUnicode table. When it is missing, you get <code>(cid:42)</code> or the wrong letters. Fall back to OCR for that page.</li>
<li><b>Ligatures and look-alikes.</b> "ﬁ" is one glyph; Unicode NFKC normalisation turns it into "fi". Non-breaking spaces and different dash characters break regexes.</li>
<li><b>Hyphenation and wrapping.</b> "galva-" at a line end plus "nised" on the next line.</li>
<li><b>Indic scripts.</b> Devanagari vowel signs are drawn in a different order from how they are stored, and many PDFs map shaped glyphs badly, so extracted Hindi text is often scrambled. OCR the page image instead.</li>
<li><b>Currency.</b> The rupee sign may be missing from a font or written as "Rs." or "INR".</li>
<li><b>Hidden text.</b> White text, text under an image, or text outside the page is in the text layer but invisible to a person. It can carry prompt-injection instructions into an LLM step (AI Module 8). Compare the text layer with what a rendered image shows.</li>
<li><b>Rotation.</b> A page with a /Rotate flag or rotated text reads in a strange order; read the rotation and normalise.</li>
</ul>
<p>A senior interviewer asks: how do you know your extraction is wrong when no error is raised? Answer: validators downstream (lesson 8) and a golden set of documents scored in CI (lesson 10).</p>`,
      code: [
        { t: "Interleaved columns, then words with coordinates and the x-split (real run on Ashby)", lang: "Python", src: String.raw`import pdfplumber
from pypdf import PdfReader

PDF = "ashby_inv_A-2291.pdf"
print("pypdf:", PdfReader(PDF).pages[0].extract_text().splitlines()[2])

with pdfplumber.open(PDF) as pdf:
    page = pdf.pages[0]
    print("pdfplumber:", page.extract_text().splitlines()[2])
    words = page.extract_words()             # every word with its box, in PDF points from top-left
print(len(words), "words; first:", {k: round(words[0][k], 1) if k != "text" else words[0][k]
                                    for k in ("text", "x0", "top")})

def lines_of(ws):                            # same 'top' = same line; sort each line left to right
    rows = {}
    for w in ws: rows.setdefault(round(w["top"]), []).append(w)
    return [" ".join(x["text"] for x in sorted(r, key=lambda w: w["x0"])) for _, r in sorted(rows.items())]

header = [w for w in words if 90 < w["top"] < 160]          # the From / Billed-to block
print("LEFT: ", lines_of([w for w in header if w["x0"] < 300]))
print("RIGHT:", lines_of([w for w in header if w["x0"] >= 300]))

# Real output:
# pypdf: Ashby Floodlights & Electricals Riverside Football Club Pvt Ltd
# pdfplumber: Ashby Floodlights & Electricals Riverside Football Club Pvt Ltd
# 89 words; first: {'text': 'INVOICE', 'x0': 260.6, 'top': 48.1}
# LEFT:  ['Ashby Floodlights & Electricals', '22 Peenya Industrial Area,', 'Bengaluru 560058', 'GSTIN 29AFAPA7712M1ZF']
# RIGHT: ['Riverside Football Club Pvt Ltd', 'Riverside Park, Lower Parel,', 'Mumbai 400013', 'GSTIN 27AAECR5521H1ZF']` },
        { t: "Headers and footers by repetition across pages (real run on Hillford, including the false hit)", lang: "Python", src: String.raw`import re
import pdfplumber

with pdfplumber.open("hillford_inv_HT-0388.pdf") as pdf:
    pages = [pg.extract_text().splitlines() for pg in pdf.pages]
print("lines per page:", [len(p) for p in pages])

mask = lambda s: re.sub(r"\d+", "#", s.strip())      # 'Page 1 of 2' and 'Page 2 of 2' -> 'Page # of #'
repeated = set(map(mask, pages[0])).intersection(*[set(map(mask, p)) for p in pages[1:]])
for line in sorted(repeated): print("on every page:", line)

# Real output:
# lines per page: [33, 13]
# on every page: # Guindy Estate, Chennai # | GSTIN #AAHFH#K#ZK
# on every page: Hillford Turf Services LLP
# on every page: Hillford Turf Services LLP - Invoice HT/# Page # of #
# on every page: Pitch maintenance, week # # # #,#.# #,#.#
# on every page: Service SAC Qty Rate Amount
#
# (Note, not output: the 'Pitch maintenance' line is a false hit from look-alike table rows;
#  'Service SAC ...' is the repeated table header that lesson 5 drops when stitching.)` }
      ],
      prod: `<ul>
<li><b>Cheapest path, biggest share.</b> Most invoices from billing software are digital. Reading them costs milliseconds of CPU, so route every page with a usable text layer here first and keep OCR and models for the rest.</li>
<li><b>Coordinates are the real output.</b> Store words with boxes, not just a text string. Later steps need them: layout (lesson 4), tables (lesson 5), and showing a reviewer where a value came from (lesson 9).</li>
<li><b>Make furniture removal positional.</b> Repetition alone gave a false hit on Hillford. Require repeated lines to also sit in the top or bottom band of the page, and only on documents with 3 or more pages, before deleting them.</li>
<li><b>Detect garbage text.</b> Track per page: characters, share of <code>(cid:</code> tokens, share of characters outside expected scripts. If a page fails, send it to OCR rather than passing nonsense to an LLM.</li>
<li><b>Monitor by vendor.</b> When one supplier changes its template, reading order breaks for that vendor only. Validation pass rate per vendor is the alarm.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "A digital PDF stores glyphs and positions, not lines or columns, so every library guesses the reading order. On a two-column invoice header both pypdf and pdfplumber merged the vendor and buyer names into one line. I extract words with boxes and split on the column gutter, which gave two clean columns. I also strip page furniture by repetition plus position, since repetition alone flagged look-alike table rows."</div>
<p><b>Next:</b> all of this needs a text layer. Lesson 3 takes the scanned Kestrel invoice, where the text layer has 0 characters, and shows how OCR rebuilds it from pixels.</p>`,
      quiz: [
        { q: "pypdf returns 'Ashby Floodlights & Electricals Riverside Football Club Pvt Ltd' as one line. What is the cause?", o: ["A bug in pypdf that pdfplumber fixes", "The PDF stores only words and positions; words from both columns sit at the same height, so they are grouped into one line", "The PDF is a scan with a bad OCR layer", "The font has no Unicode map"], a: 1, why: "There are no columns in a PDF, only positioned glyphs. Both libraries group by height and returned the identical line. Splitting by x position (or a layout model) restores the columns." },
        { q: "Masking digits and keeping lines found on every page of Hillford's invoice also flagged 'Pitch maintenance, week # # # #,#.# #,#.#'. What is the best fix?", o: ["Stop masking digits", "Also require the repeated line to sit in the top or bottom band of the page before treating it as a header or footer", "Delete every repeated line anyway", "Use pypdf instead"], a: 1, why: "Without masking, 'Page 1 of 2' and 'Page 2 of 2' would not match. Adding a position rule keeps true furniture (top and bottom of the page) and protects table rows in the middle." },
        { q: "A PDF has 2,000 characters of text on a page, but the text comes out with many errors like 'Chicken ro11'. What is the most likely explanation?", o: ["It is a digital PDF with a broken font", "It is a searchable PDF: a scan with an invisible OCR text layer, and you are reading that old OCR output", "pdfplumber cannot read numbers", "The page is rotated"], a: 1, why: "OCR-style errors (l read as 1) in a text layer point to an earlier OCR run. Check the fonts (for example GlyphLessFont) and whether a full-page image sits under the text; if so, consider re-OCR with better settings." }
      ]
    },
{
      t: "Scans and OCR: turning pixels back into text",
      zero: `<p>In lesson 2 every trick depended on the text layer. Now print the Kestrel invoice and scan it back in: a 1297 × 1794 pixel image at 150 dpi (dots per inch), tilted 1.8°, speckled with noise. Real run: the original PDF has 727 characters of text; the scan has 0. To a PDF library it is a photograph.</p>
<p><b>OCR</b> (optical character recognition) is software that looks at the pixels and writes the characters back out. Here is what a classic OCR engine typically returns for that page. This is a <b>sample output (no model was run)</b>, written for the course to show the usual behaviour:</p>
<pre class="snip">Kestrel Catering Pvt Ltd TAX INVOICE
GSTIN: 27AAKCK4B21Q1ZW Invoice Date: 14/09/2026
Chicken ro11 1602 600 85.00 51,000.00
Bottled water 500 ml 2201 1.500 12.00 18,000.00
Total Amount (INR) 143,370.00</pre>
<p>Three words are wrong, and the engine itself was unsure about exactly those three. Each word comes with a <b>confidence</b>, the engine's own 0–100 score for how sure it is:</p>
<div class="tbl"><table><thead><tr><th>OCR read</th><th>on paper</th><th>confidence</th><th>what went wrong</th></tr></thead><tbody>
<tr><td><code>27AAKCK4B21Q1ZW</code></td><td><code>27AAKCK4821Q1ZW</code></td><td>61</td><td>8 read as B</td></tr>
<tr><td><code>ro11</code></td><td><code>roll</code></td><td>58</td><td>two l's read as 1's</td></tr>
<tr><td><code>1.500</code></td><td><code>1500</code></td><td>66</td><td>a speck read as a decimal point</td></tr>
</tbody></table></div>
<p>The mean confidence over the page was 91.4, which sounds fine. Yet the errors hit a tax ID and a quantity: 1.500 × 12.00 is 18, not 18,000. This lesson shows how OCR works and how to catch what slips through.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="The Kestrel scan goes through deskew, binarise, text detection and recognition; three low-confidence words come out and two validators catch them"><g data-s="1"><use href="#i-image" x="40" y="44" width="52" height="52" class="ico"/><text class="t-l" x="66" y="118" text-anchor="middle">Scan</text><text class="t-n" x="66" y="136" text-anchor="middle">150 dpi</text><text class="t-n" x="66" y="152" text-anchor="middle">tilted 1.8°</text><text class="t-n" x="66" y="168" text-anchor="middle">0 text chars</text></g><g data-s="2"><path class="ar" d="M120 80 L176 80"/><rect class="n" x="182" y="40" width="200" height="86" rx="8"/><use href="#i-gear" x="190" y="48" width="30" height="30" class="ico"/><text class="t-l" x="300" y="72" text-anchor="middle">Deskew</text><text class="t-s" x="300" y="94" text-anchor="middle">try 41 angles</text><text class="t-s" x="300" y="112" text-anchor="middle">−4° to +4°, step 0.2°</text><text class="t-n" x="282" y="148" text-anchor="middle">variance 332 → 881</text><text class="t-n" x="282" y="164" text-anchor="middle">best angle 1.8°</text></g><g data-s="3"><path class="ar" d="M386 80 L426 80"/><rect class="n" x="432" y="40" width="200" height="86" rx="8"/><use href="#i-gear" x="440" y="48" width="30" height="30" class="ico"/><text class="t-l" x="548" y="72" text-anchor="middle">Binarise</text><text class="t-s" x="548" y="94" text-anchor="middle">pixel &gt; 150 → white</text><text class="t-s" x="548" y="112" text-anchor="middle">else black</text><text class="t-n" x="532" y="148" text-anchor="middle">256 grey levels → 2</text><path class="ar" d="M660 84 L660 212"/><path class="ln" d="M636 84 L660 84"/></g><g data-s="4"><rect class="n-ai" x="460" y="218" width="240" height="90" rx="10"/><text class="t-l" x="580" y="244" text-anchor="middle">1 · Detect</text><rect class="bar-ai" x="490" y="258" width="150" height="9" rx="2"/><rect class="bar-ai" x="490" y="273" width="104" height="9" rx="2"/><rect class="bar-ai" x="490" y="288" width="128" height="9" rx="2"/><text class="t-n" x="580" y="328" text-anchor="middle">boxes around text lines</text></g><g data-s="5"><path class="ar" d="M456 262 L414 262"/><rect class="n-ai" x="226" y="218" width="184" height="90" rx="10"/><use href="#i-chip" x="234" y="226" width="30" height="30" class="ico-ai"/><text class="t-l" x="330" y="248" text-anchor="middle">2 · Read</text><text class="t-s" x="318" y="272" text-anchor="middle">characters in each box</text><text class="t-s" x="318" y="290" text-anchor="middle">+ a confidence</text></g><g data-s="6"><path class="ar" d="M222 262 L174 262"/><rect class="n-warn" x="20" y="206" width="150" height="112" rx="8"/><text class="t-b" x="95" y="228" text-anchor="middle">Confidence &lt; 70</text><text class="t-m" x="30" y="252">27AAKCK4B21Q1ZW</text><text class="t-m" x="160" y="252" text-anchor="end">61</text><text class="t-m" x="30" y="274">ro11</text><text class="t-m" x="160" y="274" text-anchor="end">58</text><text class="t-m" x="30" y="296">1.500</text><text class="t-m" x="160" y="296" text-anchor="end">66</text><text class="t-n" x="95" y="338" text-anchor="middle">sample output</text><text class="t-n" x="95" y="354" text-anchor="middle">page mean 91.4</text></g><g data-s="7"><path class="ar" d="M95 362 L95 384"/><rect class="n" x="20" y="388" width="680" height="66" rx="8"/><use href="#i-cross" x="30" y="396" width="22" height="22" class="ico-warn"/><text class="t-m" x="60" y="411">GSTIN 27AAKCK4B21Q1ZW: GSTIN check FAIL (paper: 27AAKCK4821Q1ZW passes)</text><use href="#i-cross" x="30" y="424" width="22" height="22" class="ico-warn"/><text class="t-m" x="60" y="439">Bottled water: 1.5 × 12.00 = 18.00 ≠ 18,000.00 → review</text></g></svg>`,
        steps: [
          "The input: a scan of the Kestrel invoice, 150 dpi, 1297 × 1794 pixels, tilted 1.8°, with noise. Its text layer has 0 characters.",
          "Deskew (straighten the page): rotate a half-size copy by 41 angles from −4° to +4° and count dark pixels per row. Straight text gives rows that are full of ink or empty, so the variance of those counts peaks: 332 at 0°, 881 at the best angle, 1.8°, exactly the tilt that was applied (real run).",
          "Binarise: every pixel brighter than 150 becomes white, every other pixel black. 256 grey levels become 2, and faint noise drops out (real run).",
          "OCR stage 1, detection: find where the text is and draw a box around each line or word.",
          "OCR stage 2, recognition: a model reads the characters inside each box and gives every word a confidence.",
          "Sample output (no model was run): three words come back below 70 confidence, the GSTIN, 'ro11' and '1.500', while the page mean is 91.4.",
          "Validators catch both costly errors, real code on the sample output: the misread GSTIN fails the GSTIN check (a B where a digit belongs), and 1.5 × 12.00 = 18.00 does not match 18,000.00. The invoice goes to a person."
        ],
        cap: "Scanned page to checked text: clean the image (real run), detect and read the text (sample output, no model run), then let confidence and validators flag the errors." },
      how: `<h4>Step 1: clean the image</h4>
<p>Every OCR engine reads better from a straight, high-contrast, sharp image. Three clean-ups matter most:</p>
<ul>
<li><b>Deskew.</b> Rotate the page so text lines are horizontal. The <b>projection profile</b> method used here: for each candidate angle, rotate the image and count dark pixels in every row. When lines are straight, rows alternate between full of ink and empty, so the <b>variance</b> (how spread out those counts are) is highest. On the Kestrel scan it tested 41 angles in 168.4 ms and picked 1.8°: the variance rose from 332 at 0° to 881 (real run).</li>
<li><b>Binarise.</b> Turn grey into pure black and white. Here a fixed threshold of 150 was enough. <b>Otsu's method</b> picks the threshold automatically from the image's brightness histogram; <b>adaptive</b> methods pick a different threshold per region, which phone photos with shadows need.</li>
<li><b>Resolution.</b> Characters need enough pixels. Ten-point text is 10/72 of an inch tall: at 150 dpi that is 10 / 72 × 150 ≈ 20.8 pixels, at 300 dpi ≈ 41.7. Tesseract's own documentation recommends at least 300 dpi. Upscaling a 150 dpi scan helps a little; rescanning helps more.</li>
</ul>
<p>Other common steps: denoise (a median filter removes specks like the one that became a decimal point), crop borders, remove table lines that touch characters, and correct perspective on phone photos.</p>
<h4>Step 2: detect, then recognise</h4>
<p>Modern OCR is two models in a row:</p>
<ol>
<li><b>Text detection</b> finds every region that contains text and returns boxes (or polygons, for curved and rotated text). Older engines do this with rules about connected ink blobs; newer ones use a neural network that outputs a "text here" heat map.</li>
<li><b>Text recognition</b> reads each box. A classic design is a <b>CRNN</b>: a convolutional network turns the strip of pixels into a sequence of feature columns, a recurrent network reads them left to right, and <b>CTC decoding</b> (connectionist temporal classification: a way to collapse per-column guesses into characters without knowing where each character starts) produces the text. Newer recognisers use transformers. Either way, each character gets a probability, and the word confidence comes from those.</li>
</ol>
<h4>Step 3: why these exact errors</h4>
<p>OCR errors are not random. They follow shape: 8 and B, l and 1, O and 0, rn and m, a speck and a decimal point. That is why the misread GSTIN is still 15 characters long. Here the B lands where the GSTIN format expects a digit, so even a format rule rejects it. A look-alike swap that keeps the format would pass that rule, and only the check digit would catch it: in a real run, changing just the last character (27AAKCK4821Q1ZA) fails the check digit. Lesson 8 builds those validators; here they are just two lines of code in the figure.</p>`,
      deep: `<h4>The engines, and when to use each</h4>
<div class="tbl"><table><thead><tr><th>Engine</th><th>What it is</th><th>Use it when</th></tr></thead><tbody>
<tr><td>Tesseract</td><td>open-source classic; LSTM line recogniser since version 4; trained models for 100+ languages including Hindi, Bengali, Tamil, Telugu and Kannada; runs on CPU</td><td>clean scans, on-premise, no GPU, data must not leave the building</td></tr>
<tr><td>PaddleOCR</td><td>open-source toolkit with neural detection and recognition, plus layout and table modules</td><td>photos, rotated or curved text, many languages, you can run models</td></tr>
<tr><td>docTR</td><td>open-source (Mindee) library; choose a detection model and a recognition model; PyTorch</td><td>you want a clean two-stage pipeline you can fine-tune</td></tr>
<tr><td>EasyOCR</td><td>open-source, simple API, many languages</td><td>quick prototypes</td></tr>
<tr><td>Cloud OCR</td><td>Google Cloud Vision and Document AI, AWS Textract, Azure AI Document Intelligence (Read)</td><td>handwriting, mixed quality, no ML ops; check data residency and per-page pricing</td></tr>
</tbody></table></div>
<p><b>OCRmyPDF</b> wraps Tesseract to add an invisible text layer to a scanned PDF, producing the "searchable PDF" from lesson 2. Vision-language models can also read pages directly; lesson 6 compares that path.</p>
<h4>Confidence is a signal, not a probability of being right</h4>
<p>The sample page has a mean confidence of 91.4 and three costly errors. A mean hides them. Use per-word or per-field confidence, and calibrate it: on a labelled set, check how often words at confidence 60–70 are actually wrong. Some engines are overconfident on clean-looking but wrong characters. Lesson 9 turns this into review thresholds.</p>
<h4>Indic scripts</h4>
<p>Many Indian invoices are English, but receipts, delivery slips and KYC documents often mix in Hindi or regional scripts. Devanagari letters hang from a headline (shirorekha) that joins a whole word, so splitting into characters is harder. Conjuncts merge consonants into one shape. Some vowel signs are drawn before the consonant but stored after it. Digits may be Devanagari numerals (० to ९), which must be mapped to 0–9 before any arithmetic. Practical rules: load both languages (for Tesseract, <code>-l eng+hin</code>), normalise digits and Unicode, and evaluate on your own documents per script.</p>
<h4>What a senior interviewer probes</h4>
<ul>
<li>"Your OCR accuracy is 98% per character. Is that good?" A 15-character GSTIN at 98% per character is all right only 0.98<sup>15</sup> ≈ 74% of the time, so field-level accuracy is what matters.</li>
<li>"How do you choose dpi?" Enough pixels for the smallest text; 300 dpi as a default; measure on your own scans.</li>
<li>"Why preprocess if the model is good?" Cheap clean-up fixes failure cases for every engine you might switch to.</li>
</ul>`,
      code: [
        { t: "Deskew by projection profile, then binarise (real run on the Kestrel scan)", lang: "Python", src: String.raw`import numpy as np
from PIL import Image
from pypdf import PdfReader

scan = Image.open("kestrel_scan.png").convert("L")            # 150 dpi page image, no text layer
print("size:", scan.size, "| text layer of the original PDF:",
      len(PdfReader("kestrel_inv_1043.pdf").pages[0].extract_text()), "chars | of the scan: 0 chars")

def score(arr, angle):
    """Rotate, count dark pixels in each row, return the variance of those counts.
    Straight text lines give rows that are either full of ink or empty: high variance."""
    r = Image.fromarray(arr).rotate(angle, resample=Image.BILINEAR, fillcolor=255)
    ink_per_row = (np.asarray(r) < 128).sum(axis=1).astype(np.float64)
    return np.var(ink_per_row)

small = np.asarray(scan.resize((scan.width // 2, scan.height // 2)))   # half size: 4x fewer pixels
angles = np.arange(-4, 4.01, 0.2)                                     # -4.0, -3.8, ... +4.0
scores = [score(small, a) for a in angles]
best = float(angles[int(np.argmax(scores))])
print(len(angles), "angles tested | variance at 0 deg:", round(scores[20]), "| best:", round(max(scores)), "at", round(best, 1), "deg")

deskewed = scan.rotate(best, resample=Image.BICUBIC, fillcolor=255)
binarised = deskewed.point(lambda v: 255 if v > 150 else 0)          # every pixel becomes black or white
print("grey levels before:", np.unique(np.asarray(deskewed)).size, "after:", np.unique(np.asarray(binarised)).size)

# Real output:
# size: (1297, 1794) | text layer of the original PDF: 727 chars | of the scan: 0 chars
# 41 angles tested | variance at 0 deg: 332 | best: 881 at 1.8 deg
# grey levels before: 256 after: 2` },
        { t: "Flag low-confidence words and validate the fields (sample OCR output, no model was run; the checks are a real run)", lang: "Python", src: String.raw`import re

# How you would call a classic OCR engine (NOT run in this course: no engine installed, no model run):
#   import pytesseract
#   from pytesseract import Output
#   d = pytesseract.image_to_data(binarised, lang="eng", config="--psm 6", output_type=Output.DICT)
#   words = [(t, float(c)) for t, c in zip(d["text"], d["conf"]) if t.strip()]
# SAMPLE OUTPUT (hand-written for the course, no model was run): the three words below 70,
# out of a page whose mean word confidence was 91.4.
low_conf = [("27AAKCK4B21Q1ZW", 61), ("ro11", 58), ("1.500", 66)]
ocr_line = "Bottled water 500 ml 2201 1.500 12.00 18,000.00"

CH = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
def gstin_ok(g):
    if not re.fullmatch(r"\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]", g): return False
    tot = 0
    for i, ch in enumerate(g[:14]):
        v = CH.index(ch) * (1 if i % 2 == 0 else 2); tot += v // 36 + v % 36
    return CH[(36 - tot % 36) % 36] == g[14]

THRESHOLD = 70
for word, conf in low_conf:
    print(f"{word:16s} conf {conf}  {'REVIEW' if conf < THRESHOLD else 'ok'}")

print("GSTIN as read   :", "27AAKCK4B21Q1ZW", gstin_ok("27AAKCK4B21Q1ZW"))
print("GSTIN on paper  :", "27AAKCK4821Q1ZW", gstin_ok("27AAKCK4821Q1ZW"))

desc, hsn, qty, rate, amount = re.match(r"(.+?) (\d{4}) ([\d.,]+) ([\d.,]+) ([\d.,]+)$", ocr_line).groups()
q, r, a = float(qty), float(rate), float(amount.replace(",", ""))
print(f"{desc}: {q} x {r} = {q * r} but amount says {a} ->", "ok" if abs(q * r - a) < 0.5 else "MISMATCH")

# Real output (of the checks, run on the sample OCR words above):
# 27AAKCK4B21Q1ZW  conf 61  REVIEW
# ro11             conf 58  REVIEW
# 1.500            conf 66  REVIEW
# GSTIN as read   : 27AAKCK4B21Q1ZW False
# GSTIN on paper  : 27AAKCK4821Q1ZW True
# Bottled water 500 ml: 1.5 x 12.0 = 18.0 but amount says 18000.0 -> MISMATCH` }
      ],
      prod: `<ul>
<li><b>Route by page, not by file.</b> OCR only the pages with no usable text layer. It is the slow, expensive step; the digital path from lesson 2 costs milliseconds.</li>
<li><b>Keep the image and the boxes.</b> Store each word with its box, confidence and the engine version. The reviewer needs to see the pixels behind "1.500", and re-processing with a better engine later needs the original image.</li>
<li><b>Preprocessing is a versioned step.</b> A changed threshold or dpi changes the output. Version it with the engine and re-run your golden set (lesson 10) on any change.</li>
<li><b>Engine choice is a data and ops decision.</b> Open-source engines keep data in-house and cost CPU; cloud services handle handwriting and odd layouts with no model ops but send documents out and charge per page. Check where the documents may legally go first.</li>
<li><b>Monitor:</b> share of pages needing OCR, mean and low-percentile word confidence per vendor, share of words below threshold, and the validator failure rate on OCR pages vs digital pages. A drop for one vendor usually means a new scanner or a fax-quality source.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "For scans I clean the image first: deskew, binarise, denoise, and make sure the text has enough pixels, 300 dpi as a default. On our test scan a projection-profile search over 41 angles found the 1.8° tilt exactly. OCR is detection then recognition, and every word comes with a confidence, but the page mean hides the errors that matter: a GSTIN with an 8 read as a B. So I flag low-confidence words and let validators, a check digit and qty × price, catch the rest."</div>
<p><b>Next:</b> OCR and PDF libraries give you words with boxes, but not what the words <i>are</i>: a title, a key and its value, a table, a footer. Lesson 4 adds layout analysis and the document parsers built on it.</p>`,
      quiz: [
        { q: "The sample OCR page has a mean word confidence of 91.4. What should you conclude?", o: ["The extraction is safe to post automatically", "Nothing much: the mean hides individual low-confidence words, and here the three wrong words (GSTIN, 'ro11', '1.500') were all below 70", "The engine needs retraining", "The scan was at 300 dpi"], a: 1, why: "Errors concentrate in a few words, and those can be the most important fields. Decide on per-word or per-field confidence plus validators, never on a page average." },
        { q: "Why does the projection-profile deskew pick the angle with the highest variance of dark pixels per row?", o: ["Because high variance means more noise has been removed", "Because when text lines are horizontal, rows are either full of ink or empty, which spreads the counts out the most", "Because Tesseract requires it", "Because variance is fast to compute"], a: 1, why: "A tilted line smears its ink over many rows, flattening the profile. Straight lines concentrate ink into a few rows. On the scan, variance went from 332 at 0° to 881 at 1.8°." },
        { q: "OCR reads a GSTIN as 27AAKCK4B21Q1ZW instead of 27AAKCK4821Q1ZW. Which validation should you rely on for GSTINs in general?", o: ["Checking that it is 15 characters long", "The format rule plus the check digit: the format catches a letter in a digit position (as here), and the check digit catches look-alike swaps that keep the format", "Spell-checking against a dictionary", "Asking the LLM whether it looks right"], a: 1, why: "OCR errors follow shape, so the length is almost always right. Here the B sits where a digit belongs, so the format rule fails. A swap that keeps the format, such as 27AAKCK4821Q1ZA (real run), passes the format and fails only the check digit, so you need both." }
      ]
    },
{
      t: "Layout analysis and document parsers: what each block on the page is",
      zero: `<p>Lessons 2 and 3 gave you words with boxes, from the text layer or from OCR: a flat list. Nothing says which words are a title, which are a label and its value, or where the table starts. A <b>layout parser</b> adds exactly that. This is what one typically returns for the Kestrel page, a <b>sample output (no model was run)</b> in the style of Docling or a cloud layout API:</p>
<pre class="snip">title           "TAX INVOICE"                        bbox [468, 60, 575, 76]
key_value       Invoice No   = KCPL/24-25/1043       bbox [430, 80, 575, 92]
key_value       Invoice Date = 14/09/2026            bbox [430, 94, 575, 106]
key_value       PO Number    = RFC-PO-7781           bbox [430, 108, 575, 120]
section_header  "Bill To:"                           bbox [57, 140, 98, 152]
table           6 rows × 5 columns                   bbox [57, 210, 538, 395]
page_footer     "Page 1 of 1"                        bbox [530, 800, 575, 812]</pre>
<p>Each <b>block</b> has a type and a <b>bounding box</b> (bbox: left, top, right, bottom, in PDF points on the 595 × 842 page). Now the invoice number needs no regex, the footer can be dropped, and the table has a location to hand to a table tool.</p>
<p>Real run, using that sample box on the real PDF: cropping pdfplumber to the table's bbox exactly as given returned the 6 rows with <b>10 empty cells</b>, because the box cut through the table's outer border. Padding the box by 4 points returned all 6 rows with <b>0 empty cells</b>. Layout output is a strong hint, not ground truth.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 460" role="img" aria-label="The Kestrel page at half scale with layout blocks drawn at their sample bounding boxes: title, three key-value pairs, section header, table and footer, and the list of typed blocks and the output chunks on the right"><g data-s="1"><rect class="n" x="20" y="20" width="298" height="421" rx="4"/><rect class="bar-m" x="48" y="48" width="91" height="8" rx="2"/><rect class="bar-m" x="48" y="61" width="88" height="4" rx="1"/><rect class="bar-m" x="48" y="69" width="60" height="4" rx="1"/><rect class="bar-m" x="48" y="100" width="80" height="4" rx="1"/><rect class="bar-m" x="48" y="108" width="100" height="4" rx="1"/><rect class="bar-m" x="48" y="116" width="62" height="4" rx="1"/><rect class="bar-m" x="48" y="408" width="140" height="4" rx="1"/><text class="t-n" x="169" y="456" text-anchor="middle">595 × 842 pt page, drawn at ½</text><text class="t-b" x="345" y="38">Without layout: one flat string</text><text class="t-m" x="345" y="58">Kestrel Catering Pvt Ltd TAX INVOICE</text><text class="t-m" x="345" y="74">…Mumbai 400093 Invoice No: KCPL/24-25/1043</text></g><g data-s="2"><rect class="n-ai" x="254" y="50" width="54" height="8" rx="1"/><rect class="n-ai" x="345" y="96" width="12" height="12" rx="2"/><text class="t-b" x="364" y="107">title</text><text class="t-m" x="410" y="107">TAX INVOICE [468, 60, 575, 76]</text></g><g data-s="3"><rect class="n-fde" x="235" y="60" width="73" height="6" rx="1"/><rect class="n-fde" x="235" y="67" width="73" height="6" rx="1"/><rect class="n-fde" x="235" y="74" width="73" height="6" rx="1"/><rect class="n-fde" x="345" y="124" width="12" height="12" rx="2"/><text class="t-b" x="364" y="135">key_value × 3</text><text class="t-m" x="364" y="153">Invoice No   = KCPL/24-25/1043</text><text class="t-m" x="364" y="169">Invoice Date = 14/09/2026</text><text class="t-m" x="364" y="185">PO Number    = RFC-PO-7781</text></g><g data-s="4"><rect class="n-iq" x="48" y="90" width="21" height="6" rx="1"/><rect class="n-iq" x="345" y="204" width="12" height="12" rx="2"/><text class="t-b" x="364" y="215">section_header</text><text class="t-m" x="490" y="215">"Bill To:"</text></g><g data-s="5"><rect class="n-ok" x="48" y="125" width="241" height="93" rx="2"/><path class="ln" d="M48 140 L289 140 M48 155 L289 155 M48 170 L289 170 M48 185 L289 185 M48 200 L289 200 M143 125 L143 218 M180 125 L180 218 M212 125 L212 218 M250 125 L250 218"/><rect class="n-ok" x="345" y="236" width="12" height="12" rx="2"/><text class="t-b" x="364" y="247">table, 6 rows × 5 columns</text><text class="t-m" x="364" y="265">[57, 210, 538, 395] → crop → 5 item rows</text></g><g data-s="6"><rect class="n-warn" x="285" y="420" width="23" height="6" rx="1"/><rect class="n-warn" x="345" y="284" width="12" height="12" rx="2"/><text class="t-b" x="364" y="295">page_footer → dropped</text><text class="t-m" x="364" y="313">"Page 1 of 1"</text></g><g data-s="7"><path class="ar" d="M522 324 L522 346"/><rect class="n-ok" x="345" y="350" width="355" height="90" rx="8"/><use href="#i-stack" x="355" y="360" width="28" height="28" class="ico-ok"/><text class="t-b" x="392" y="378">Output in reading order</text><text class="t-s" x="360" y="402">fields from key_values · table kept whole</text><text class="t-s" x="360" y="418">as Markdown · footer gone</text><text class="t-n" x="360" y="434">table crop: 10 empty cells → 0 padded 4 pt</text></g></svg>`,
        steps: [
          "The Kestrel page as a parser first sees it: ink in known places, but no meaning. Read without layout, the vendor's address and 'Invoice No' come out glued into one line.",
          "Sample output (no model was run): the parser marks the title 'TAX INVOICE' and its box, [468, 60, 575, 76] in PDF points. The blue rectangle on the page is drawn at that box.",
          "Three key-value blocks: Invoice No = KCPL/24-25/1043, Invoice Date = 14/09/2026, PO Number = RFC-PO-7781. Fields come straight out, no regex.",
          "A section header, 'Bill To:', which starts the buyer block. Headers become the path that labels every chunk below them.",
          "A table of 6 rows × 5 columns at [57, 210, 538, 395]. Cropping the real PDF to that box and running pdfplumber on it returns the 5 item rows.",
          "A page footer, 'Page 1 of 1'. Typed as furniture, it is dropped instead of polluting fields and search chunks.",
          "The output, in reading order: fields from the key-values, the table kept whole as Markdown, the footer gone. Real run on the sample box: the exact crop left 10 empty cells; padding it by 4 points gave 0."
        ],
        cap: "Layout analysis turns a page of words into typed blocks with boxes (sample output, no model run, drawn at the sample boxes); the table crop is a real run." },
      how: `<h4>What a layout parser does</h4>
<ol>
<li><b>Segment.</b> Split the page into regions and give each a type: title, section header, paragraph, list item, table, figure, key-value pair, page header, page footer.</li>
<li><b>Order.</b> Decide the reading order of those regions (lesson 2's two-column problem, solved at block level).</li>
<li><b>Fill.</b> Attach content: text for paragraphs, a cell grid for tables (lesson 5), key and value for form fields.</li>
<li><b>Export.</b> Return JSON with boxes and types, or Markdown/HTML that keeps headings and tables for an LLM.</li>
</ol>
<h4>Three ways to find the blocks</h4>
<ul>
<li><b>Rules on coordinates.</b> Font size for titles, gaps for paragraphs, repetition for footers, ruling lines for tables. Fast and explainable; breaks when templates change.</li>
<li><b>Object detection on the page image.</b> A vision model draws boxes around regions, exactly as a model finds cars in a photo. Public training sets: PubLayNet (scientific papers, 5 classes) and DocLayNet (11 classes: caption, footnote, formula, list item, page footer, page header, picture, section header, table, text, title), which covers reports, manuals and financial documents. This is how Docling's layout step works.</li>
<li><b>Text + position + image models.</b> <b>LayoutLM</b> (Microsoft) was the first widely used one: it feeds each word to a BERT-style text model together with its box, so "14/09/2026" next to "Invoice Date" is understood differently from the same string elsewhere. Later versions add image patches of the page. Fine-tuned, these models label every word (key, value, header, other), which is how they pull key-value pairs from forms and receipts.</li>
</ul>
<p>LayoutLM wants every box on a fixed 0–1000 grid, whatever the page size. For the Invoice No box on Kestrel's 595 × 842 page:</p>
<div class="formula">x0 = 430 / 595 × 1000 = 722.7 → 723 · top = 80 / 842 × 1000 = 95.0 → 95<br>x1 = 575 / 595 × 1000 = 966.4 → 966 · bottom = 92 / 842 × 1000 = 109.3 → 109<br>[430, 80, 575, 92] → [723, 95, 966, 109]</div>
<h4>Layout-aware chunking for RAG</h4>
<p>AI Module 4, lesson 5 cut text along its structure. Layout output makes that structure available for PDFs and scans: start a chunk at each section header, never split a table, prefix each chunk with its heading path (for example "Kestrel Catering Pvt Ltd &gt; TAX INVOICE KCPL/24-25/1043 &gt; line items"), drop headers and footers, and store page number and bbox so an answer can cite and highlight its source. The code below builds exactly that chunk from the sample blocks and the real PDF.</p>`,
      deep: `<h4>The tools, and when to use each</h4>
<div class="tbl"><table><thead><tr><th>Tool</th><th>What it does</th><th>Use it when</th></tr></thead><tbody>
<tr><td>Docling (IBM, open source)</td><td>layout model trained on DocLayNet, a table-structure model, optional OCR; exports Markdown, HTML and a JSON document with boxes</td><td>self-hosted parsing of mixed PDFs for RAG or extraction</td></tr>
<tr><td>Unstructured (open source + hosted)</td><td>splits files into typed elements (Title, NarrativeText, Table, Header, Footer) with coordinates; "fast" uses the text layer, "hi_res" runs a layout model</td><td>many file types into one element format; quick RAG ingestion</td></tr>
<tr><td>Marker (open source)</td><td>PDF to Markdown or JSON with its own OCR and layout models</td><td>books, papers, long reports into clean Markdown; check its GPL licence and model terms</td></tr>
<tr><td>Azure AI Document Intelligence</td><td>layout model plus prebuilt models (invoice, receipt, ID) and custom training</td><td>managed service, ready-made invoice fields</td></tr>
<tr><td>AWS Textract</td><td>text, LAYOUT, TABLES, FORMS (key-value) features; a separate expense API for invoices and receipts</td><td>AWS shops; key-value pairs out of the box</td></tr>
<tr><td>Google Document AI</td><td>Layout Parser, Form Parser and specialised processors such as an invoice parser</td><td>GCP shops; custom processors</td></tr>
</tbody></table></div>
<p><b>Generic layout vs prebuilt invoice models.</b> A layout model tells you "this is a key-value pair". A prebuilt invoice model tells you "this is the invoice total". The second saves work but fixes the schema; anything it does not know (an Indian GSTIN, an HSN code, a PO format) you still extract yourself (lesson 7).</p>
<h4>Edge cases a senior interviewer probes</h4>
<ul>
<li><b>Boxes are approximate.</b> The sample table box was a point too tight and cost 10 cells in the real crop. Pad boxes, or snap them to nearby ruling lines and words.</li>
<li><b>Reading order across blocks.</b> Two-column headers, sidebars and totals boxes beside tables still need an ordering step; check it on your own templates.</li>
<li><b>Tables over pages.</b> Layout works per page; Hillford's table needs stitching (lesson 5).</li>
<li><b>Key-value pairing.</b> "Invoice No" and its value may be on the same line, below, or in another column. Models pair them by position; validate the result.</li>
<li><b>Licences and data.</b> Some LayoutLM checkpoints are for non-commercial use only; cloud parsers send documents out. Check both before a client pilot.</li>
<li><b>When to skip it.</b> For one fixed template, coordinates and rules (lessons 1 and 2) are cheaper and fully explainable.</li>
</ul>`,
      code: [
        { t: "From layout blocks to fields and a layout-aware RAG chunk (sample layout output, no model was run; the PDF crop is a real run)", lang: "Python", src: String.raw`import pdfplumber

# SAMPLE OUTPUT of a layout parser on the Kestrel page (hand-written for the course, no model was run).
# bbox = [x0, top, x1, bottom] in PDF points; the page is 595 x 842 points (A4).
blocks = [
    {"type": "title", "text": "TAX INVOICE", "bbox": [468, 60, 575, 76]},
    {"type": "key_value", "key": "Invoice No", "value": "KCPL/24-25/1043", "bbox": [430, 80, 575, 92]},
    {"type": "key_value", "key": "Invoice Date", "value": "14/09/2026", "bbox": [430, 94, 575, 106]},
    {"type": "key_value", "key": "PO Number", "value": "RFC-PO-7781", "bbox": [430, 108, 575, 120]},
    {"type": "section_header", "text": "Bill To:", "bbox": [57, 140, 98, 152]},
    {"type": "table", "rows": 6, "cols": 5, "bbox": [57, 210, 538, 395]},
    {"type": "page_footer", "text": "Page 1 of 1", "bbox": [530, 800, 575, 812]},
]
W, H = 595, 842

# 1. Fields straight from key-value blocks: no regex needed
fields = {b["key"]: b["value"] for b in blocks if b["type"] == "key_value"}
print(fields)

# 2. Drop furniture (headers/footers), keep tables whole, label every chunk with its type
keep = [b for b in blocks if b["type"] not in ("page_header", "page_footer")]
keep.sort(key=lambda b: (b["bbox"][1], b["bbox"][0]))          # top-to-bottom, then left-to-right
for b in keep:
    body = b.get("text") or (f'{b["key"]}: {b["value"]}' if "key" in b else f'[table {b["rows"]}x{b["cols"]}]')
    print(f'{b["type"]:15s} {body}')
print("dropped:", [b["text"] for b in blocks if b not in keep])

# 3. LayoutLM-style position input: every box scaled to a 0-1000 grid
to1000 = lambda b: [round(b[0] / W * 1000), round(b[1] / H * 1000), round(b[2] / W * 1000), round(b[3] / H * 1000)]

# 4. A layout-aware chunk for RAG: the table block's box is cropped from the REAL PDF and kept whole
x0, top, x1, bottom = blocks[5]["bbox"]
with pdfplumber.open("kestrel_inv_1043.pdf") as pdf:
    tight = pdf.pages[0].crop((x0, top, x1, bottom)).extract_table()
    rows = pdf.pages[0].crop((x0 - 4, top - 4, x1 + 4, bottom + 4)).extract_table()   # pad 4 points
print("empty cells with the box as given:", sum(c is None for r in tight for c in r),
      "| padded by 4 pt:", sum(c is None for r in rows for c in r))
md = ["| " + " | ".join(r) + " |" for r in rows]
md.insert(1, "|" + " --- |" * len(rows[0]))
print("chunk: Kestrel Catering Pvt Ltd > TAX INVOICE KCPL/24-25/1043 > line items")
print("\n".join(md))

print("Invoice No box", blocks[1]["bbox"], "->", to1000(blocks[1]["bbox"]))
print("table box     ", blocks[5]["bbox"], "->", to1000(blocks[5]["bbox"]))

# Real output (of this code, run on the sample blocks and the real PDF):
# {'Invoice No': 'KCPL/24-25/1043', 'Invoice Date': '14/09/2026', 'PO Number': 'RFC-PO-7781'}
# title           TAX INVOICE
# key_value       Invoice No: KCPL/24-25/1043
# key_value       Invoice Date: 14/09/2026
# key_value       PO Number: RFC-PO-7781
# section_header  Bill To:
# table           [table 6x5]
# dropped: ['Page 1 of 1']
# empty cells with the box as given: 10 | padded by 4 pt: 0
# chunk: Kestrel Catering Pvt Ltd > TAX INVOICE KCPL/24-25/1043 > line items
# | Description | HSN | Qty | Rate (INR) | Amount (INR) |
# | --- | --- | --- | --- | --- |
# | Veg samosa (box of 50) | 2106 | 40 | 450.00 | 18,000.00 |
# | Chicken roll | 1602 | 600 | 85.00 | 51,000.00 |
# | Masala chai (litre) | 0902 | 120 | 160.00 | 19,200.00 |
# | Bottled water 500 ml | 2201 | 1500 | 12.00 | 18,000.00 |
# | Staff meals | 9963 | 85 | 180.00 | 15,300.00 |
# Invoice No box [430, 80, 575, 92] -> [723, 95, 966, 109]
# table box      [57, 210, 538, 395] -> [96, 249, 904, 469]` },
        { t: "Calling a document parser (Docling; not run in this course, sample output below)", lang: "Python", src: String.raw`# pip install docling   (not installed here: this course runs no models and downloads nothing)
from docling.document_converter import DocumentConverter

converter = DocumentConverter()                    # layout model + table-structure model (+ OCR if needed)
result = converter.convert("kestrel_inv_1043.pdf")
print(result.document.export_to_markdown())        # headings, paragraphs and tables as Markdown

# The same idea with Unstructured (also not run here):
#   from unstructured.partition.pdf import partition_pdf
#   elements = partition_pdf("kestrel_inv_1043.pdf", strategy="hi_res", infer_table_structure=True)
#   for el in elements: print(el.category, el.text[:40], el.metadata.coordinates)

# SAMPLE OUTPUT (hand-written for the course to show the typical shape; no model was run):
# ## Kestrel Catering Pvt Ltd
#
# Plot 14, MIDC Andheri East, Mumbai 400093
# GSTIN: 27AAKCK4821Q1ZW
#
# ## TAX INVOICE
#
# Invoice No: KCPL/24-25/1043
# Invoice Date: 14/09/2026
# PO Number: RFC-PO-7781
#
# ## Bill To:
#
# Riverside Football Club Pvt Ltd
# Riverside Park, Lower Parel, Mumbai 400013
#
# | Description            | HSN  | Qty  | Rate (INR) | Amount (INR) |
# |------------------------|------|------|------------|--------------|
# | Veg samosa (box of 50) | 2106 | 40   | 450.00     | 18,000.00    |
# | ...                    |      |      |            |              |` }
      ],
      prod: `<ul>
<li><b>Use layout where templates vary.</b> One supplier with one template: rules are cheaper. Hundreds of suppliers: a layout step turns each new template from new code into the same typed blocks.</li>
<li><b>Cost and latency.</b> Text-layer parsing is milliseconds of CPU. Layout models run on page images and are much heavier, often wanting a GPU at volume; cloud parsers charge per page. Run them only on pages that need them, and cache results by file hash so re-processing does not pay twice.</li>
<li><b>Keep boxes all the way through.</b> Every extracted field should carry its page and bbox. The reviewer screen highlights it (lesson 9), RAG answers cite it, and an auditor can see where a number came from.</li>
<li><b>Treat layout output as a hint.</b> Pad boxes, cross-check with the text layer, and validate fields downstream. The sample box was off by a point and cost 10 cells in the real crop.</li>
<li><b>Monitor:</b> block-type counts per vendor (a page that suddenly has no table is a red flag), share of documents where the key fields were not found, and parser version on every record.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "OCR and PDF libraries give me words with boxes; a layout step tells me what each block is: title, key-value pair, table, footer. Detection models trained on sets like DocLayNet find the blocks, and LayoutLM-style models add word positions to the text to pair keys with values. I use tools like Docling or a cloud layout API when templates vary, keep page and bbox on every field for review and citations, and treat boxes as hints: on our test invoice the table box was a point too tight, and padding it by 4 points recovered 10 lost cells."</div>
<p><b>Next:</b> the layout step said "table, 6 × 5" and pdfplumber read Kestrel's ruled grid easily. Lesson 5 takes on the hard tables: Ashby's table with no ruling lines and Hillford's 32 rows split across two pages.</p>`,
      quiz: [
        { q: "What does a layout parser add on top of OCR or a PDF library's word list?", o: ["Higher character accuracy", "A type and a box for each block (title, key-value, table, footer) and a reading order", "Translation into English", "A check that totals add up"], a: 1, why: "OCR and PDF libraries already give words with positions. Layout analysis groups them into typed regions and orders them, which lets you read fields from key-values, find tables and drop furniture." },
        { q: "Cropping the real PDF to the sample table box returned 10 empty cells; padding it by 4 points gave 0. What is the lesson?", o: ["The layout parser is useless", "Layout boxes are approximate; pad or snap them to ruling lines and words, and validate what comes out", "pdfplumber cannot read tables", "Always use a larger page size"], a: 1, why: "The box cut through the table's outer border, so the first and last columns lost their edges. Boxes from any model are hints; robust pipelines pad them and check the result." },
        { q: "Why does LayoutLM scale every box to a 0–1000 grid (for example [430, 80, 575, 92] → [723, 95, 966, 109])?", o: ["To save memory", "So positions mean the same thing on any page size or resolution, and can be looked up as position embeddings", "Because PDFs are 1000 points wide", "To hide the real coordinates"], a: 1, why: "A4 in points, letter size, or a 150 dpi scan in pixels all have different raw numbers. Normalising to 0–1000 gives the model one consistent coordinate system for its position inputs." }
      ]
    },
{
      t: "Tables: getting line items out row by row",
      zero: `<p>In the last lesson a layout parser told you <i>where</i> the table is on the Kestrel invoice: one block, 6 rows by 5 columns. Now you need what is <i>inside</i> it. Here is a real run of pdfplumber (a Python library that reads the characters and lines in a digital PDF) on that page:</p>
<div class="worked"><b>Kestrel, real run, 1 table found:</b><br><code>['Description', 'HSN', 'Qty', 'Rate (INR)', 'Amount (INR)']</code><br><code>['Veg samosa (box of 50)', '2106', '40', '450.00', '18,000.00']</code><br><code>['Chicken roll', '1602', '600', '85.00', '51,000.00']</code><br>… 3 more rows, all correct.</div>
<p>Now the same code on the Ashby invoice, whose table has no ruled lines:</p>
<div class="worked"><b>Ashby, real run:</b> the "lines" method finds <b>0 tables</b>. The "text" method finds 1 table, but it is the address block, cut mid-word: <code>['Ashby Floo', 'dlights &amp; Electricals', '', '', 'Riverside', 'Football Club', 'Pvt Ltd', '']</code>.</div>
<p>Same library, same kind of invoice, one perfect result and one useless one. The only difference is whether the table has lines drawn around its cells.</p>
<p>A <b>table</b> on a PDF page is not an object. It is just characters placed at coordinates, plus (sometimes) thin lines. Every table method is a way of guessing rows and columns from those two things. The line items (the rows of the table) are where the money is: quantities, prices and amounts that feed the three-way match in AI Module 11, lesson 8. This lesson fixes Ashby, stitches a table that runs across two pages, and prepares tables for an LLM.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 520" role="img" aria-label="Three real tables: Kestrel's ruled table read by lines, Ashby's unruled table failing three ways then fixed by column gaps, Hillford's two-page table stitched into 32 items, then a Markdown table for the LLM">
<g data-s="1">
<text class="t-b" x="30" y="30">Kestrel · ruled table</text>
<rect class="n" x="30" y="40" width="430" height="60" rx="4"/>
<path class="ln" d="M30 60 L460 60 M30 80 L460 80 M190 40 L190 100 M240 40 L240 100 M290 40 L290 100 M370 40 L370 100"/>
<text class="t-s" x="36" y="54">Description</text><text class="t-s" x="196" y="54">HSN</text><text class="t-s" x="246" y="54">Qty</text><text class="t-s" x="296" y="54">Rate (INR)</text><text class="t-s" x="376" y="54">Amount (INR)</text>
<text class="t-s" x="36" y="74">Veg samosa (box of 50)</text><text class="t-s" x="196" y="74">2106</text><text class="t-s" x="284" y="74" text-anchor="end">40</text><text class="t-s" x="364" y="74" text-anchor="end">450.00</text><text class="t-s" x="454" y="74" text-anchor="end">18,000.00</text>
<text class="t-s" x="36" y="94">Chicken roll</text><text class="t-s" x="196" y="94">1602</text><text class="t-s" x="284" y="94" text-anchor="end">600</text><text class="t-s" x="364" y="94" text-anchor="end">85.00</text><text class="t-s" x="454" y="94" text-anchor="end">51,000.00</text>
<text class="t-s" x="36" y="116">+ 3 more rows</text>
<path class="ar" d="M466 70 L486 70"/>
<rect class="n-ok" x="490" y="45" width="220" height="50" rx="8"/>
<use href="#i-check" x="498" y="58" width="24" height="24" class="ico-ok"/>
<text class="t-b" x="612" y="66" text-anchor="middle">lines → 1 table</text>
<text class="t-n" x="612" y="85" text-anchor="middle">6 rows × 5 cols</text>
</g>
<g data-s="2">
<text class="t-b" x="30" y="150">Ashby · unruled (no lines)</text>
<text class="t-s" x="31" y="180">Item</text><text class="t-s" x="212" y="180">HSN/SAC</text><text class="t-s" x="273" y="180">Units</text><text class="t-s" x="314" y="180">Unit price</text><text class="t-s" x="392" y="180">Line total</text>
<text class="t-s" x="31" y="200">LED floodlight 1000 W</text><text class="t-s" x="216" y="200">9405</text><text class="t-s" x="304" y="200" text-anchor="end">24</text><text class="t-s" x="381" y="200" text-anchor="end">18,500.00</text><text class="t-s" x="459" y="200" text-anchor="end">444,000.00</text>
<text class="t-s" x="31" y="220">Installation and wiring</text><text class="t-s" x="216" y="220">9987</text><text class="t-s" x="304" y="220" text-anchor="end">1</text><text class="t-s" x="381" y="220" text-anchor="end">42,000.00</text><text class="t-s" x="459" y="220" text-anchor="end">42,000.00</text>
<path class="ar-w" d="M466 190 L486 172"/>
<rect class="n-warn" x="490" y="150" width="220" height="40" rx="8"/>
<text class="t-b" x="600" y="175" text-anchor="middle">lines → 0 tables</text>
</g>
<g data-s="3">
<path class="ar-w" d="M466 196 L486 218"/>
<rect class="n-warn" x="490" y="198" width="220" height="40" rx="8"/>
<text class="t-b" x="600" y="214" text-anchor="middle">text, whole page</text>
<text class="t-n" x="600" y="231" text-anchor="middle">'Ashby Floo' | 'dlights…'</text>
</g>
<g data-s="4">
<rect class="zone" x="24" y="164" width="442" height="64" rx="4"/>
<text class="t-n" x="30" y="244">crop 221.1 → 316.0</text>
<path class="ar-w" d="M466 202 L486 264"/>
<rect class="n-warn" x="490" y="246" width="220" height="40" rx="8"/>
<text class="t-b" x="600" y="262" text-anchor="middle">crop + text</text>
<text class="t-n" x="600" y="279" text-anchor="middle">'Unit pri' | 'ce Line to'</text>
</g>
<g data-s="5">
<path class="zone" d="M177 166 L177 226 M267 166 L267 226 M309 166 L309 226 M386 166 L386 226"/>
<text class="t-n" x="177" y="262" text-anchor="middle">222.9</text><text class="t-n" x="267" y="262" text-anchor="middle">317.9</text><text class="t-n" x="312" y="276" text-anchor="middle">368.5</text><text class="t-n" x="386" y="262" text-anchor="middle">453.5</text>
<path class="ar" d="M466 208 L486 312"/>
<rect class="n-ok" x="490" y="294" width="220" height="40" rx="8"/>
<text class="t-b" x="600" y="310" text-anchor="middle">column gaps</text>
<text class="t-n" x="600" y="327" text-anchor="middle">3 items × 5 cols ✓</text>
</g>
<g data-s="6">
<text class="t-b" x="30" y="364">Hillford · one table, two pages</text>
<rect class="n" x="30" y="374" width="110" height="54" rx="8"/>
<text class="t-b" x="85" y="396" text-anchor="middle">page 1</text>
<text class="t-n" x="85" y="416" text-anchor="middle">27 rows</text>
<rect class="n" x="160" y="374" width="110" height="54" rx="8"/>
<text class="t-b" x="215" y="396" text-anchor="middle">page 2</text>
<text class="t-n" x="215" y="416" text-anchor="middle">7 rows</text>
<path class="ar" d="M274 401 L296 401"/>
<rect class="n-ai" x="300" y="374" width="160" height="54" rx="8"/>
<text class="t-b" x="380" y="396" text-anchor="middle">drop header ×2</text>
<text class="t-n" x="380" y="416" text-anchor="middle">26 + 6 = 32</text>
<path class="ar" d="M464 401 L486 401"/>
<rect class="n-ok" x="490" y="374" width="220" height="54" rx="8"/>
<text class="t-b" x="600" y="396" text-anchor="middle">32 items ✓</text>
<text class="t-n" x="600" y="416" text-anchor="middle">sum 502,750.00 = subtotal</text>
</g>
<g data-s="7">
<rect class="n" x="30" y="450" width="430" height="56" rx="8"/>
<text class="t-m" x="40" y="472">| Description | HSN | Qty | Rate (INR) | Amount (INR) |</text>
<text class="t-m" x="40" y="492">| Veg samosa (box of 50) | 2106 | 40 | 450.00 | 18,000.00 |</text>
<path class="ar" d="M464 478 L486 478"/>
<rect class="n-ai" x="490" y="450" width="220" height="56" rx="8"/>
<use href="#i-llm" x="498" y="462" width="30" height="30" class="ico-ai"/>
<text class="t-b" x="620" y="472" text-anchor="middle">Markdown → LLM</text>
<text class="t-n" x="620" y="492" text-anchor="middle">353 chars (HTML 569)</text>
</g>
</svg>`,
        steps: [
          "Kestrel's table has a ruled line around every cell. pdfplumber's lines strategy turns the lines into cells and returns 1 table of 6 rows by 5 columns, all correct (real run).",
          "Ashby's table has no lines at all: only words lined up in columns. The lines strategy has nothing to work with and finds 0 tables (real run).",
          "The text strategy guesses columns from where words line up. Run on the whole page, it picks the address block above the table and cuts words in half: 'Ashby Floo' | 'dlights & Electricals' (real run).",
          "Cropping the page to the band between the 'Item' header (top 221.1 pt) and the 'Taxable value' box (316.0 pt) gets the data rows right, but the left-aligned headers over right-aligned numbers are still cut: 'Unit pri' | 'ce Line to' (real run).",
          "Column gaps: find the x-ranges where no word sits in any row, and cut there. The gaps fall at 222.9, 317.9, 368.5 and 453.5 pt, giving the header plus 3 clean item rows of 5 columns (real run).",
          "Hillford's table runs over two pages and repeats its header row on page 2. Page 1 has 27 rows, page 2 has 7. Drop both header rows: 26 + 6 = 32 items, and the Amount column adds up to 502,750.00, exactly the printed subtotal (real run).",
          "To hand a table to an LLM, write it as Markdown: one line per row, cells split by '|'. The Kestrel table is 353 characters as Markdown and 569 as plain HTML (real count)."
        ],
        cap: "Three real tables from the corpus: ruled (lines work), unruled (lines fail, the text method fails twice, column gaps work), and two pages (stitch, then check the sum)." },
      how: `<h4>1. Ruled tables: the lines strategy</h4>
<p>A digital PDF stores the thin lines around cells as drawing commands. pdfplumber's <b>lines strategy</b> collects every horizontal and vertical line, finds where they cross, and treats each rectangle between crossings as a <b>cell</b>. Then it puts each character into the cell whose rectangle contains it. On Kestrel this gives 1 table, 6 rows by 5 columns, with no tuning. When a table is ruled, this is the most reliable method there is, because the author of the PDF drew the cell boundaries for you.</p>
<h4>2. Unruled tables: the text strategy and its limits</h4>
<p>Ashby's page has exactly 1 rectangle (the totals box) and 0 lines. With no lines, the <b>text strategy</b> invents them: it looks for x-positions where many words start or end at the same place and draws imaginary column lines there. On the whole page it finds the strongest alignment in the two-column address block, not the item table. Cropping to the table band (from the 'Item' word at 221.1 pt to the 'Taxable' word at 316.0 pt) fixes the rows, but headers and numbers are aligned differently: 'Unit price' is left-aligned, '18,500.00' is right-aligned, so the guessed edge cuts the header text.</p>
<h4>3. Column gaps (whitespace projection)</h4>
<p>A sturdier idea: project every word in the band onto the x-axis and look for empty stripes. A stripe where no word sits, in any row, is a column boundary. On Ashby the stripes centre at 222.9, 317.9, 368.5 and 453.5 pt. Rows are words sharing a baseline (the same <code>top</code> value). The result is the header plus 3 correct items (code below). Camelot's "stream" mode and Tabula's "stream" mode are versions of this idea; their "lattice" modes are the lines strategy.</p>
<h4>4. Tables across pages</h4>
<p>Hillford's 32 service rows do not fit on one page. Page 1 returns 27 rows, page 2 returns 7, and both start with the same header <code>['Service', 'SAC', 'Qty', 'Rate', 'Amount']</code>. Stitching is three rules: keep the first header, drop any later row equal to it, and drop page headers and footers (found by repetition in AI Module 11, lesson 2). Then <b>check</b>: the Amount column sums to 502,750.00, which equals the printed subtotal. That one comparison proves no row was lost or doubled at the page break.</p>
<div class="tbl"><table><thead><tr><th>Method</th><th>Kestrel (ruled)</th><th>Ashby (unruled)</th><th>Use when</th></tr></thead><tbody>
<tr><td>Lines (lattice)</td><td>1 table, correct</td><td>0 tables</td><td>cells have drawn borders</td></tr>
<tr><td>Text, whole page</td><td>not needed</td><td>address block, words cut</td><td>rarely alone</td></tr>
<tr><td>Crop + text</td><td>not needed</td><td>rows right, headers cut</td><td>simple aligned tables</td></tr>
<tr><td>Column gaps</td><td>works too</td><td>3 items × 5 columns, correct</td><td>unruled, clear gutters</td></tr>
</tbody></table></div>
<h4>5. Give the table to an LLM as Markdown or HTML</h4>
<p>When an LLM extracts fields (AI Module 11, lesson 7), send it the table already split into cells, not a flat text dump. Markdown is compact (353 characters for Kestrel). HTML is longer (569) but can say that a cell spans two columns, which Markdown cannot.</p>`,
      deep: `<h4>Merged cells, wrapped cells, nested headers</h4>
<p>A <b>merged cell</b> covers two or more grid positions, for example a "Pitch services" group label spanning five rows. With the lines strategy, pdfplumber returns <code>None</code> for grid positions that have no cell of their own, so you decide: forward-fill a row label downwards, or a column-group label rightwards. A <b>wrapped cell</b> is a description that breaks onto a second line; a baseline-based row grouper turns it into an extra row with empty number columns. The usual fix: if a row has text only in the description column and nothing in Qty, Rate or Amount, glue it onto the row above. A <b>nested header</b> ("Tax" spanning "CGST" and "SGST") needs two header rows combined into names like <code>tax_cgst</code>.</p>
<h4>Tables in scans</h4>
<p>A scan has no lines as drawing commands and no characters, only pixels. You need OCR words (AI Module 11, lesson 3) plus a <b>table structure recognition</b> model, which looks at the image and predicts rows, columns and spanning cells. Microsoft's Table Transformer (trained on the PubTables-1M dataset) and IBM's TableFormer (inside Docling) are open examples; AWS Textract, Azure Document Intelligence and Google Document AI return table cells from their layout APIs. Their output is the same shape as pdfplumber's: a grid of cell texts, with spans.</p>
<h4>When a vision-language model is the better tool</h4>
<p>A VLM (a model that reads images and text, next lesson) handles irregular tables well: handwritten quantities, merged headers, a table photographed at an angle. Its weaknesses are cost per page and confident mistakes with no warning. A sensible order: lines strategy if the page has lines, column gaps if it has clear gutters, a structure model or VLM only when both fail the checks below.</p>
<h4>How you know a table is right</h4>
<p>This is what a senior interviewer probes. Never trust a table because it "looks" right. Use the invariants the invoice already contains:</p>
<ul>
<li>Every row: qty × rate = amount (Ashby: 24 × 18,500.00 = 444,000.00).</li>
<li>Sum of amounts = subtotal (Hillford: 502,750.00 = 502,750.00).</li>
<li>Row count is plausible: a header that appears again in the middle, or a row with every number column empty, is a stitching bug.</li>
<li>Column types: Qty parses as a number, HSN is 4 to 8 digits.</li>
</ul>
<p>A failed invariant tells you <i>which</i> row is wrong, which is exactly what the review screen in AI Module 11, lesson 9 needs.</p>`,
      code: [
        { t: "Unruled table by column gaps (real run on ashby_inv_A-2291.pdf)", lang: "Python", src: String.raw`import pdfplumber

def unruled_table(page, top_word, stop_word, min_gap=8):
    words = page.extract_words()
    top = next(w for w in words if w["text"] == top_word)["top"] - 2
    bottom = next(w for w in words if w["text"] == stop_word)["top"] - 6
    region = [w for w in words if top <= w["top"] < bottom]
    # 1. columns = x-ranges covered by some word, separated by empty gaps
    spans = sorted((w["x0"], w["x1"]) for w in region)
    cols = [list(spans[0])]
    for x0, x1 in spans[1:]:
        if x0 - cols[-1][1] < min_gap: cols[-1][1] = max(cols[-1][1], x1)
        else: cols.append([x0, x1])
    edges = [cols[0][0] - 1] + [(a[1] + b[0]) / 2 for a, b in zip(cols, cols[1:])] + [cols[-1][1] + 1]
    # 2. rows = words sharing a baseline
    rows = {}
    for w in region: rows.setdefault(round(w["top"]), []).append(w)
    table = []
    for _, ws in sorted(rows.items()):
        cells = [""] * len(cols)
        for w in sorted(ws, key=lambda w: w["x0"]):
            i = max(k for k in range(len(cols)) if edges[k] <= w["x0"])
            cells[i] = (cells[i] + " " + w["text"]).strip()
        table.append(cells)
    return [round(e, 1) for e in edges], table

with pdfplumber.open("corpus/ashby_inv_A-2291.pdf") as pdf:
    edges, table = unruled_table(pdf.pages[0], "Item", "Taxable")
print("column edges:", edges)
for r in table: print(r)

# Real output:
# column edges: [61.4, 222.9, 317.9, 368.5, 453.5, 533.9]
# ['Item', 'HSN/SAC', 'Units', 'Unit price', 'Line total']
# ['LED floodlight 1000 W', '9405', '24', '18,500.00', '444,000.00']
# ['Mounting bracket, galvanised', '7308', '24', '1,250.00', '30,000.00']
# ['Installation and wiring', '9987', '1', '42,000.00', '42,000.00']` },
        { t: "Stitch a two-page table, check the sum, write Markdown (real run)", lang: "Python", src: String.raw`import pdfplumber

def page_table(path, page):
    with pdfplumber.open(path) as pdf:
        return pdf.pages[page].extract_tables({"vertical_strategy": "lines", "horizontal_strategy": "lines"})[0]

p1 = page_table("corpus/hillford_inv_HT-0388.pdf", 0)
p2 = page_table("corpus/hillford_inv_HT-0388.pdf", 1)
header = p1[0]
rows = p1[1:] + [r for r in p2 if r != header]       # drop the repeated header row
amount = lambda r: float(r[4].replace(",", ""))
print("page rows:", len(p1), len(p2), "| items:", len(rows))
print("sum of Amount column:", f"{sum(map(amount, rows)):,.2f}")   # compare with the printed subtotal

def to_markdown(t):
    out = ["| " + " | ".join(t[0]) + " |", "|" + "---|" * len(t[0])]
    out += ["| " + " | ".join(r) + " |" for r in t[1:]]
    return "\n".join(out)
print(to_markdown(page_table("corpus/kestrel_inv_1043.pdf", 0)))

# Real output:
# page rows: 27 7 | items: 32
# sum of Amount column: 502,750.00
# | Description | HSN | Qty | Rate (INR) | Amount (INR) |
# |---|---|---|---|---|
# | Veg samosa (box of 50) | 2106 | 40 | 450.00 | 18,000.00 |
# | Chicken roll | 1602 | 600 | 85.00 | 51,000.00 |
# | Masala chai (litre) | 0902 | 120 | 160.00 | 19,200.00 |
# | Bottled water 500 ml | 2201 | 1500 | 12.00 | 18,000.00 |
# | Staff meals | 9963 | 85 | 180.00 | 15,300.00 |` }
      ],
      prod: `<p><b>Pick the cheap method first, and prove it with checks.</b> pdfplumber reads a page in milliseconds (11.72 ms for the Ashby page's text in the real run of AI Module 11, lesson 2) and costs nothing per page. Run lines first; if it finds no table, run column gaps on the band between the header and the totals; only if both fail the row and sum checks, send the page to a table model or a VLM.</p>
<p><b>Remember what worked per vendor.</b> Suppliers reuse their templates. Store, per vendor, which method passed and the header words that start and end the table ("Item" … "Taxable value"). The next Ashby invoice then takes one fast path. This is a cache, not a hard-coded template: if the checks fail, fall back to the full ladder.</p>
<p><b>Failure modes to expect:</b> a row split by a page break; a "Continued" line read as an item; a discount row that breaks qty × rate; a vendor redesign that moves the gaps.</p>
<p><b>Monitor</b> the share of documents where the line sum differs from the subtotal, per vendor and per method. A sudden rise for one vendor almost always means a new template.</p>
<div class="say"><b>Say it in an interview:</b> "A PDF table is just characters and lines, so I choose the method by what the page has: the lines strategy when cells are ruled, whitespace column gaps when they are not, and a table-structure model or a VLM only for scans and messy layouts. I stitch multi-page tables by dropping repeated headers and footers, and I accept a table only if every row has qty times rate equal to amount and the rows sum to the subtotal. On our test supplier that check is exact: 32 rows across two pages summing to 502,750."</div>
<p><b>Next:</b> some pages defeat all of this: a crumpled scan, a handwritten quantity, a table photographed on a phone. AI Module 11, lesson 6 sends the page image straight to a vision-language model and looks at what it gets right, what it invents, and what it costs.</p>`,
      quiz: [
        { q: "pdfplumber's lines strategy finds 0 tables on the Ashby invoice. Why?", o: ["The PDF is a scan with no text layer", "The table has no drawn cell borders, so there are no line crossings to turn into cells", "pdfplumber cannot read Indian invoices", "The table is too small"], a: 1, why: "The lines strategy builds cells from drawn lines. Ashby's page has 0 lines and 1 rectangle (the totals box). The text is there and readable; the method just has nothing to build cells from." },
        { q: "You stitched a 2-page table and got 33 item rows, but the invoice lists 32 services. What is the most likely cause?", o: ["The LLM hallucinated a row", "The repeated header row on page 2 was kept as an item", "pdfplumber skipped a page", "The subtotal is wrong"], a: 1, why: "Hillford repeats its header on page 2. Keep it and you have 26 + 7 = 33 rows, one of them the word 'Service'. The sum check would also fail, because 'Amount' is not a number, which is how you would catch it." },
        { q: "Which check best proves a line-item table was extracted completely?", o: ["The table has 5 columns", "Every row has a description", "Each row's qty × rate equals its amount, and the amounts add up to the printed subtotal", "The table looks right when printed"], a: 2, why: "The invoice contains its own arithmetic. A lost, doubled or misaligned row breaks one of those equalities, and tells you which row to show the reviewer." }
      ]
    },
{
      t: "Vision-language models: sending the page as an image",
      zero: `<p>In the last lesson every table method needed characters with coordinates. A crumpled scan has none. So here is the other route: send the <b>picture</b> of the page to a model and ask for JSON. Below is a <b>sample output (no model was run)</b> for the scanned Kestrel invoice, written to show the typical behaviour, next to the true values:</p>
<div class="tbl"><table><thead><tr><th>Field</th><th>Model said (sample)</th><th>Truth</th><th></th></tr></thead><tbody>
<tr><td>vendor_gstin</td><td><code>27AAKCK4821Q1ZW</code></td><td><code>27AAKCK4821Q1ZW</code></td><td>right</td></tr>
<tr><td>invoice_number</td><td><code>KCPL/24-25/1043</code></td><td><code>KCPL/24-25/1043</code></td><td>right</td></tr>
<tr><td>Bottled water qty</td><td><code>1500</code></td><td><code>1500</code></td><td>right</td></tr>
<tr><td>total</td><td><code>143370.0</code></td><td><code>143370.0</code></td><td>right</td></tr>
<tr><td><b>po_number</b></td><td><code>RFC-PO-7718</code></td><td><code>RFC-PO-7781</code></td><td><b>wrong</b></td></tr>
</tbody></table></div>
<p>Scored against the truth (a real computation on the sample data): 8 of 9 header fields and 5 of 5 line items right. The OCR text from AI Module 11, lesson 3 (also a sample output) tripped on two spots (it read the GSTIN's 8 as a B and the quantity 1500 as 1.500); the model reading pixels got both right. But it swapped the last two digits of the PO number, and nothing in the output says it was unsure. That is the trade in one table.</p>
<p>A <b>vision-language model</b> (VLM) is an LLM that also accepts images. Claude, GPT and Gemini are VLMs; so are open models such as Qwen2.5-VL. This lesson shows how a page becomes tokens, how to prompt for JSON, what it costs per 1,000 pages, and how to catch the swapped PO number before it reaches the ERP.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="The Kestrel page image is cut into 2,835 patches, encoded, read by the VLM with a prompt, returns JSON with a swapped PO number that the PO register catches; tokens per page grow with dpi">
<g data-s="1">
<use href="#i-image" x="44" y="44" width="52" height="52" class="ico"/>
<text class="t-l" x="70" y="122" text-anchor="middle">Page image</text>
<text class="t-n" x="70" y="140" text-anchor="middle">A4 at 150 dpi</text>
<text class="t-n" x="70" y="156" text-anchor="middle">1240 × 1754 px</text>
</g>
<g data-s="2">
<path class="ar" d="M116 70 L150 70"/>
<rect class="n" x="156" y="30" width="72" height="100" rx="2"/>
<path class="ln" d="M168 30 L168 130 M180 30 L180 130 M192 30 L192 130 M204 30 L204 130 M216 30 L216 130 M156 42 L228 42 M156 54 L228 54 M156 66 L228 66 M156 78 L228 78 M156 90 L228 90 M156 102 L228 102 M156 114 L228 114"/>
<text class="t-l" x="192" y="152" text-anchor="middle">28 px patches</text>
<text class="t-n" x="192" y="170" text-anchor="middle">45 × 63 = 2,835</text>
</g>
<g data-s="3">
<path class="ar" d="M236 70 L274 70"/>
<rect class="n-ai" x="280" y="40" width="150" height="64" rx="10"/>
<use href="#i-chip" x="288" y="54" width="34" height="34" class="ico-ai"/>
<text class="t-l" x="378" y="68" text-anchor="middle">Encoder</text>
<text class="t-n" x="378" y="88" text-anchor="middle">2,835 vectors</text>
<rect class="n" x="280" y="138" width="150" height="50" rx="8"/>
<text class="t-b" x="355" y="158" text-anchor="middle">Prompt + keys</text>
<text class="t-n" x="355" y="176" text-anchor="middle">~300 tokens</text>
</g>
<g data-s="4">
<path class="ar" d="M434 72 L474 72"/>
<path class="ar" d="M434 160 L496 108"/>
<rect class="n-ai" x="480" y="40" width="120" height="64" rx="10"/>
<use href="#i-llm" x="488" y="54" width="34" height="34" class="ico-ai"/>
<text class="t-l" x="562" y="78" text-anchor="middle">VLM</text>
<path class="ar" d="M540 108 L448 214"/>
<text class="t-s" x="30" y="212">sample output (no model was run)</text>
<rect class="n" x="30" y="220" width="420" height="112" rx="8"/>
<text class="t-m" x="44" y="244">"vendor_gstin":   "27AAKCK4821Q1ZW"</text>
<text class="t-m" x="44" y="266">"invoice_number": "KCPL/24-25/1043"</text>
<text class="t-m" x="44" y="288">"line_items"[3].qty: 1500</text>
<text class="t-m" x="44" y="316">"po_number":      "RFC-PO-7718"</text>
</g>
<g data-s="5">
<rect class="n-warn" x="36" y="300" width="408" height="24" rx="4"/>
<text class="t-m" x="44" y="316">"po_number":      "RFC-PO-7718"</text>
<path class="ar-w" d="M448 304 L476 262"/>
<rect class="n-warn" x="480" y="220" width="230" height="54" rx="8"/>
<use href="#i-cross" x="488" y="234" width="26" height="26" class="ico-warn"/>
<text class="t-b" x="606" y="242" text-anchor="middle">truth: RFC-PO-7781</text>
<text class="t-n" x="606" y="262" text-anchor="middle">8/9 header · 5/5 lines</text>
</g>
<g data-s="6">
<path class="ar" d="M454 316 L476 316"/>
<rect class="n-ok" x="480" y="290" width="230" height="54" rx="8"/>
<use href="#i-gear" x="488" y="304" width="26" height="26" class="ico-ok"/>
<text class="t-b" x="606" y="312" text-anchor="middle">PO register check</text>
<text class="t-n" x="606" y="332" text-anchor="middle">7718 not found → review</text>
</g>
<g data-s="7">
<text class="t-b" x="30" y="370">Tokens per A4 page (28 px rule)</text>
<text class="t-s" x="100" y="392" text-anchor="end">72 dpi</text><rect class="bar-ai" x="108" y="382" width="54" height="13" rx="2"/><text class="t-n" x="170" y="393">682</text>
<text class="t-s" x="100" y="414" text-anchor="end">100 dpi</text><rect class="bar-ai" x="108" y="404" width="100" height="13" rx="2"/><text class="t-n" x="216" y="415">1,260</text>
<text class="t-s" x="100" y="436" text-anchor="end">150 dpi</text><rect class="bar-ai" x="108" y="426" width="225" height="13" rx="2"/><text class="t-n" x="341" y="437">2,835</text>
<text class="t-s" x="100" y="458" text-anchor="end">200 dpi</text><rect class="bar-warn" x="108" y="448" width="400" height="13" rx="2"/><text class="t-n" x="516" y="459">5,040</text>
</g>
</svg>`,
        steps: [
          "Start from the page as a picture. An A4 page rendered at 150 dots per inch (dpi) is 1240 × 1754 pixels.",
          "The model cuts the picture into square patches. With about one token per 28 × 28-pixel patch (the rule used in AI Module 2, lesson 10), that is 45 columns × 63 rows = 2,835 image tokens (real arithmetic).",
          "A vision encoder turns each patch into a vector (a list of numbers), the same kind of input the LLM gets for a text token. Alongside it goes the text prompt: the keys you want and the rules, about 300 tokens (an assumed size).",
          "The VLM reads image tokens and prompt together and writes the JSON. The values here are a sample output (no model was run): the GSTIN, invoice number and the 1500 quantity are all read correctly.",
          "Against the truth, 8 of 9 header fields and 5 of 5 line items are right (real scoring of the sample). The miss is the PO number: RFC-PO-7718 instead of RFC-PO-7781, two digits swapped, with no sign of doubt.",
          "A plain-code check catches it: RFC-PO-7718 is not in the PO register {7781, 7790, 7795, 7802}, so the invoice goes to a person instead of the ERP (real check on the sample).",
          "Resolution is cost. The same A4 page is 682 tokens at 72 dpi, 1,260 at 100, 2,835 at 150 and 5,040 at 200 (real arithmetic). Doubling the dpi roughly quadruples the tokens."
        ],
        cap: "How a page reaches a VLM: pixels, patches, vectors, JSON. The sample answer is right on every hard-to-read field and wrong on one easy one; a PO-register check catches it." },
      how: `<h4>1. Turn the page into an image</h4>
<p>For a PDF you render each page to PNG, for example with <code>pdftoppm -r 150</code>. A scan or phone photo is already an image. Many APIs also accept a PDF directly, but they render it to images internally, so the same arithmetic applies.</p>
<h4>2. Count the tokens before you pay for them</h4>
<p>The image is cut into patches and each patch becomes roughly one token. With 28-pixel patches the count is <code>ceil(width / 28) × ceil(height / 28)</code>:</p>
<div class="tbl"><table><thead><tr><th>A4 rendered at</th><th>Pixels</th><th>Image tokens (real arithmetic)</th></tr></thead><tbody>
<tr><td>72 dpi</td><td>595 × 842</td><td>22 × 31 = 682</td></tr>
<tr><td>100 dpi</td><td>827 × 1169</td><td>30 × 42 = 1,260</td></tr>
<tr><td>150 dpi</td><td>1240 × 1754</td><td>45 × 63 = 2,835</td></tr>
<tr><td>200 dpi</td><td>1654 × 2338</td><td>60 × 84 = 5,040</td></tr>
</tbody></table></div>
<p>Each provider has its own formula and a maximum image size, and some shrink large images before counting, so check its vision documentation. The shape of the curve is the same everywhere: tokens grow with the <i>area</i>, so doubling the dpi roughly quadruples the cost.</p>
<h4>3. Prompt for JSON, with the null rule</h4>
<p>List the exact keys, say "copy values exactly as printed", and say what to do when a value is missing or unreadable: return <code>null</code>, never a guess. Ask for the date as printed and normalise it in code (AI Module 11, lesson 7 explains why). Lesson 7 also replaces "please return JSON" with schema-enforced structured output.</p>
<h4>4. Cost per 1,000 pages, in the open</h4>
<p>Assumptions, stated so you can swap in real ones: 300 prompt tokens and 400 output tokens per page; US$3 per million input tokens and US$15 per million output tokens (an assumed mid-tier price; check the current price list).</p>
<div class="formula">150 dpi: (2,835 + 300) × 1,000 = 3,135,000 input tokens × $3 / 1M = $9.40<br>output: 400 × 1,000 = 400,000 tokens × $15 / 1M = $6.00<br>total ≈ $15.40 per 1,000 pages ≈ 1.5 cents a page</div>
<p>At 100 dpi the same sum gives $10.68; at 200 dpi, $22.02. For comparison, the digital Kestrel PDF has a 727-character text layer (real run). At a rule-of-thumb 4 characters per token that is about 182 tokens, so a text-only call is about $7.45 per 1,000 pages. Notice the output ($6.00) is a large share every time: asking for fewer keys saves as much as lowering dpi.</p>
<h4>5. Check the answer before trusting it</h4>
<p>Two cheap checks catch most VLM mistakes. <b>Business checks</b>: the PO must exist in the PO register (it catches RFC-PO-7718). <b>Grounding</b>: every value must appear on the page. On the digital Kestrel PDF, the real run below finds the invoice number, GSTIN and date in the text layer with their boxes, and reports that RFC-PO-7718 is not on the page. For a scan you search the OCR words instead; the sample OCR output from lesson 3 reads RFC-PO-7781, so the two readers disagree, and disagreement is a reason to review.</p>`,
      deep: `<h4>Inside a VLM</h4>
<p>Three parts. A <b>vision encoder</b> (usually a Vision Transformer, a transformer that reads patches instead of words) turns each patch into a vector. A small <b>projector</b> maps those vectors into the LLM's input space. The <b>LLM</b> then reads image vectors and text tokens as one sequence and generates text. Qwen2-VL, for example, uses 14-pixel patches and merges each 2 × 2 group into one token, which is where the 28-pixel rule comes from. To handle big pages, many models cut the page into tiles plus a small thumbnail, so detail and overall layout both survive.</p>
<h4>Why it gets hard fields right and easy fields wrong</h4>
<p>OCR reads character by character, so a smudged 8 becomes a B. A VLM predicts the most likely text given the whole page, so it "knows" a GSTIN has digits in positions 8 to 11 and repairs the smudge. The same strength causes the PO error: <code>RFC-PO-77</code> followed by two plausible digits is a likely continuation, and the model has no character-level confidence that would flag it. OCR errors look like noise; VLM errors look like real values. That is why validation (lesson 8) matters more, not less, with a VLM.</p>
<h4>VLM vs OCR + LLM, on the sample data</h4>
<div class="tbl"><table><thead><tr><th></th><th>OCR text + LLM (sample)</th><th>VLM on the image (sample)</th></tr></thead><tbody>
<tr><td>Header fields right</td><td>8 / 9</td><td>8 / 9</td></tr>
<tr><td>Line items right</td><td>4 / 5</td><td>5 / 5</td></tr>
<tr><td>The miss</td><td>GSTIN 4B21 (OCR confidence 61)</td><td>PO 7718, no confidence</td></tr>
<tr><td>Caught by</td><td>GSTIN check; 1.5 × 12 ≠ 18,000</td><td>PO register</td></tr>
<tr><td>Boxes for each word</td><td>yes, from OCR</td><td>only if you ask, and then approximate</td></tr>
</tbody></table></div>
<p>In the course's simulation with assumed error rates (400 invoices, AI Module 11, lesson 9), 78.2% of invoices come out fully correct on the OCR route and 86.0% on the VLM route. Those are consequences of the assumed rates, not measurements.</p>
<h4>Bounding-box grounding</h4>
<p>Grounding means tying each value to a place on the page. You can ask the model for a box per field (Gemini and Qwen2.5-VL are trained to output boxes), or verify after the fact by searching the text layer or OCR words, as in the code below. Boxes let the review screen highlight the exact spot, and a value with no box is a strong hint of invention.</p>
<h4>What interviewers probe</h4>
<p>Why not always use a VLM? Cost per page (in the arithmetic above, 3,135 input tokens against about 482 for the text layer, 6.5 times as many; about twice the total cost once the same output is added), latency, no confidence per character, and plausible inventions. Why not never? Scans, stamps, handwriting and odd tables, where OCR + rules fall apart. The common answer is a hybrid: text path first, VLM as fallback, or send both the image and the OCR text so the model can cross-check.</p>`,
      code: [
        { t: "Ask a VLM for the invoice as JSON (Anthropic SDK; shown, not run)", lang: "Python", src: String.raw`import base64, json
import anthropic

img = base64.standard_b64encode(open("out/kestrel_scan.png", "rb").read()).decode()

PROMPT = """Extract this invoice as JSON with exactly these keys:
vendor, vendor_gstin, invoice_number, invoice_date, po_number, subtotal, cgst, sgst, total,
line_items (a list of objects with description, qty, unit_price, amount).
Copy every value exactly as printed (dates as printed, no reformatting).
If a value is not printed or you cannot read it, use null. Never guess.
Return only the JSON object."""

client = anthropic.Anthropic()            # reads ANTHROPIC_API_KEY from the environment
msg = client.messages.create(
    model="claude-sonnet-5-5",
    max_tokens=1500,
    messages=[{"role": "user", "content": [
        {"type": "image", "source": {"type": "base64", "media_type": "image/png", "data": img}},
        {"type": "text", "text": PROMPT},
    ]}],
)
invoice = json.loads(msg.content[0].text)
print(msg.usage.input_tokens, msg.usage.output_tokens)
print(invoice["po_number"], invoice["line_items"][3])

# SAMPLE output (no model was run), from facts_sample.json "vlm_sample":
# RFC-PO-7718 {'description': 'Bottled water 500 ml', 'qty': 1500, 'unit_price': 12.0, 'amount': 18000.0}
# Truth: RFC-PO-7781. The quantity is right; the PO number has two digits swapped.` },
        { t: "Grounding: is each value actually on the page? (real run on the digital Kestrel PDF)", lang: "Python", src: String.raw`import json, pdfplumber

vlm = json.load(open("facts_sample.json"))["vlm_sample"]      # SAMPLE output, no model was run
with pdfplumber.open("corpus/kestrel_inv_1043.pdf") as pdf:
    words = pdf.pages[0].extract_words()

def locate(value):
    """Find a value in the page's words; return its box (x0, top, x1, bottom) in PDF points, or None."""
    for w in words:
        if w["text"] == value or w["text"].endswith(":" + value):
            return tuple(round(w[k], 1) for k in ("x0", "top", "x1", "bottom"))
    return None

for field in ("invoice_number", "vendor_gstin", "po_number", "invoice_date"):
    v = vlm[field]
    box = locate(v)
    print(f"{field:15} {v:18} {'found at ' + str(box) if box else 'NOT on the page -> review'}")
print("text-layer word for PO:", [w["text"] for w in words if "PO-" in w["text"]])

# Real output:
# invoice_number  KCPL/24-25/1043    found at (467.0, 80.7, 538.6, 89.7)
# vendor_gstin    27AAKCK4821Q1ZW    found at (89.2, 94.9, 175.7, 103.9)
# po_number       RFC-PO-7718        NOT on the page -> review
# invoice_date    14/09/2026         found at (493.5, 94.9, 538.6, 103.9)
# text-layer word for PO: ['RFC-PO-7781']` }
      ],
      prod: `<p><b>Route, do not default.</b> If a PDF has a text layer (727 characters on the digital Kestrel page, 0 on the scan, real run), use the text path: it is cheaper and every word comes with a box. Send a page to the VLM when there is no text layer, when OCR confidence is low, or when the text path fails validation. Record which path produced each field.</p>
<p><b>Control the cost.</b> Pick the lowest dpi at which your golden set (AI Module 11, lesson 10) still passes. Send only the pages you need. Cache results by file hash so a re-sent invoice is free. Use batch mode for backlogs where the provider discounts it.</p>
<p><b>Failure modes:</b> plausible invented values (the PO swap); silently skipped rows in a long table; a value read from the wrong place (the buyer's GSTIN instead of the supplier's); truncated JSON on long pages.</p>
<p><b>Privacy:</b> page images carry bank details and tax IDs; sending them to an external API is a data transfer (AI Module 11, lesson 12).</p>
<p><b>Monitor</b> the share of VLM fields that fail grounding, the disagreement rate between OCR and VLM, tokens per page, and cost per document by vendor.</p>
<div class="say"><b>Say it in an interview:</b> "A VLM reads the page image as patches, roughly one token per 28-pixel square, so an A4 page at 150 dpi is about 2,800 image tokens and cost grows with the square of the resolution. It is better than OCR on messy scans, but its errors are fluent: it swapped two digits of a PO number with no warning. So I use it as a fallback after the text path, ask for nulls instead of guesses, ground every value against OCR or the text layer, and run business checks like the PO register before anything posts."</div>
<p><b>Next:</b> both routes end in "return JSON with these keys". AI Module 11, lesson 7 makes that precise: a typed schema, field descriptions, null versus guess, and the normalisation code that turns '14/09/2026' and '1,50,000' into values a database can trust.</p>`,
      quiz: [
        { q: "An A4 page costs 1,260 image tokens at 100 dpi. Roughly how many at 200 dpi, using the 28-pixel rule?", o: ["About 2,520 (double)", "About 5,040 (four times)", "About 1,260 (the same, the model resizes)", "About 630 (half)"], a: 1, why: "Tokens follow the number of patches, which is width × height. Doubling the dpi doubles both, so about four times: 60 × 84 = 5,040. Some providers cap or shrink large images, which is why you check their docs, but the area rule is the default to reason with." },
        { q: "The sample VLM output reads the GSTIN correctly but returns RFC-PO-7718 instead of RFC-PO-7781. What is the best way to catch this kind of error?", o: ["Ask the model to double-check its answer", "Raise the dpi to 300", "Check the value against data you already own (the PO register) and verify it appears on the page", "Lower the temperature"], a: 2, why: "The error is a plausible value, not noise, and the model shows no doubt. Deterministic checks against the PO register, plus grounding against the text layer or OCR words, catch it without trusting the model's own judgment." },
        { q: "A supplier sends digital PDFs with a full text layer. Why would you still avoid sending them to a VLM by default?", o: ["VLMs cannot read digital PDFs", "The text path costs about half as much per page, gives exact characters with boxes, and needs no image tokens", "VLMs are always less accurate", "Text layers are always more accurate than the printed page"], a: 1, why: "In the course arithmetic a text call is about $7.45 per 1,000 pages vs $15.40 for a 150-dpi image, and the text layer gives exact characters with coordinates for free. Use the VLM where the text path fails." }
      ]
    },
{
      t: "Schema-first extraction: typed fields, nulls and normalisation",
      zero: `<p>In the last lesson both routes, OCR text and page image, ended with "return JSON with these keys". Here is what that loose instruction lets through. This line is from the <b>sample OCR output (no model was run)</b> of the scanned Kestrel invoice:</p>
<pre class="snip">Bottled water 500 ml 2201 1.500 12.00 18,000.00</pre>
<p>And this is the <b>sample LLM output (no model was run)</b> for that row: <code>{"description": "Bottled water 500 ml", "qty": 1.5, "unit_price": 12.0, "amount": 18000.0}</code>. The LLM copied faithfully; the OCR had turned 1500 into "1.500", and the LLM read the dot as a decimal point. 1.5 bottles at ₹12 is not ₹18,000.</p>
<p>The second bug is in <i>our</i> code, not a model. Hillford prints its date as <code>2026-10-11</code> (11 October). Indian dates are day-first, so a sensible-looking line, <code>dateutil.parser.parse(s, dayfirst=True)</code>, is used everywhere. Real run:</p>
<div class="worked"><code>parse("2026-10-11", dayfirst=True)</code> → <b>2026-11-10</b>. A month wrong, silently.</div>
<p><b>Schema-first extraction</b> means you write down the exact shape of the record before you write a prompt: every field, its type, its format, whether it may be empty, and what the code will do to normalise it. Then the schema is enforced twice: by the model API while it writes, and by your code after. This lesson builds that schema for the corpus invoices and fixes both bugs.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 500" role="img" aria-label="An invoice schema, then five extracted values: a misread GSTIN rejected by the pattern, two dates normalised day-first, an ISO date broken by dayfirst and fixed, a 1.5 quantity caught by arithmetic, and the clean record stored">
<g data-s="1">
<rect class="n-ai" x="30" y="24" width="680" height="72" rx="10"/>
<use href="#i-doc" x="40" y="40" width="36" height="36" class="ico-ai"/>
<text class="t-b" x="90" y="46">Invoice schema</text>
<text class="t-m" x="90" y="66">vendor_gstin: 15-char pattern · invoice_date: as printed · po_number: str or null</text>
<text class="t-m" x="90" y="84">line_items: [description, hsn: str, qty: Decimal &gt; 0, unit_price, amount] · currency</text>
</g>
<g data-s="2">
<text class="t-s" x="30" y="124">LLM output (sample)</text>
<text class="t-s" x="290" y="124">check in code (real run)</text>
<text class="t-s" x="510" y="124">stored value</text>
<rect class="n" x="30" y="136" width="220" height="46" rx="8"/><text class="t-s" x="40" y="154">vendor_gstin</text><text class="t-m" x="40" y="172">27AAKCK4B21Q1ZW</text>
<rect class="n" x="30" y="196" width="220" height="46" rx="8"/><text class="t-s" x="40" y="214">invoice_date (Kestrel)</text><text class="t-m" x="40" y="232">14/09/2026</text>
<rect class="n" x="30" y="256" width="220" height="46" rx="8"/><text class="t-s" x="40" y="274">invoice_date (another)</text><text class="t-m" x="40" y="292">03/10/2026</text>
<rect class="n" x="30" y="316" width="220" height="46" rx="8"/><text class="t-s" x="40" y="334">invoice_date (Hillford)</text><text class="t-m" x="40" y="352">2026-10-11</text>
<rect class="n" x="30" y="376" width="220" height="46" rx="8"/><text class="t-s" x="40" y="394">qty (OCR said "1.500")</text><text class="t-m" x="40" y="412">1.5</text>
</g>
<g data-s="3">
<path class="ar-w" d="M254 159 L286 159"/>
<rect class="n-warn" x="290" y="136" width="200" height="46" rx="8"/>
<text class="t-b" x="390" y="155" text-anchor="middle">pattern check</text>
<text class="t-n" x="390" y="173" text-anchor="middle">4B21: B not a digit</text>
<path class="ar-w" d="M494 159 L506 159"/>
<rect class="n-warn" x="510" y="136" width="200" height="46" rx="8"/>
<use href="#i-cross" x="518" y="147" width="24" height="24" class="ico-warn"/>
<text class="t-b" x="620" y="164" text-anchor="middle">reject → review</text>
</g>
<g data-s="4">
<path class="ar" d="M254 219 L286 219"/>
<rect class="n-ai" x="290" y="196" width="200" height="46" rx="8"/>
<text class="t-b" x="390" y="215" text-anchor="middle">day-first parse</text>
<text class="t-n" x="390" y="233" text-anchor="middle">one reading only</text>
<path class="ar" d="M494 219 L506 219"/>
<rect class="n-ok" x="510" y="196" width="200" height="46" rx="8"/>
<text class="t-m" x="610" y="224" text-anchor="middle">2026-09-14</text>
<path class="ar" d="M254 279 L286 279"/>
<rect class="n-fde" x="290" y="256" width="200" height="46" rx="8"/>
<text class="t-b" x="390" y="275" text-anchor="middle">two readings</text>
<text class="t-n" x="390" y="293" text-anchor="middle">3 Oct or 10 Mar</text>
<path class="ar" d="M494 279 L506 279"/>
<rect class="n-fde" x="510" y="256" width="200" height="46" rx="8"/>
<text class="t-m" x="610" y="275" text-anchor="middle">2026-10-03</text>
<text class="t-n" x="610" y="293" text-anchor="middle">ambiguous = True</text>
</g>
<g data-s="5">
<path class="ar-w" d="M254 339 L286 339"/>
<rect class="n-warn" x="290" y="316" width="200" height="46" rx="8"/>
<text class="t-b" x="390" y="335" text-anchor="middle">dayfirst=True</text>
<text class="t-n" x="390" y="353" text-anchor="middle">→ 2026-11-10 ✗</text>
<path class="ar" d="M494 339 L506 339"/>
<rect class="n-ok" x="510" y="316" width="200" height="46" rx="8"/>
<text class="t-b" x="610" y="335" text-anchor="middle">ISO first</text>
<text class="t-m" x="610" y="353" text-anchor="middle">2026-10-11</text>
</g>
<g data-s="6">
<path class="ar-w" d="M254 399 L286 399"/>
<rect class="n-warn" x="290" y="376" width="200" height="46" rx="8"/>
<text class="t-b" x="390" y="395" text-anchor="middle">qty × unit_price</text>
<text class="t-n" x="390" y="413" text-anchor="middle">1.5 × 12 ≠ 18,000</text>
<path class="ar" d="M494 399 L506 399"/>
<rect class="n-fde" x="510" y="376" width="200" height="46" rx="8"/>
<text class="t-b" x="610" y="395" text-anchor="middle">18,000 / 12 = 1,500</text>
<text class="t-n" x="610" y="413" text-anchor="middle">suggest, then review</text>
</g>
<g data-s="7">
<rect class="n-ok" x="290" y="440" width="420" height="48" rx="8"/>
<use href="#i-db" x="300" y="446" width="36" height="36" class="ico-ok"/>
<text class="t-b" x="520" y="460" text-anchor="middle">store: raw + normalised</text>
<text class="t-n" x="520" y="478" text-anchor="middle">Decimal · ISO date · "INR" · flags</text>
<path class="ar" d="M250 464 L286 464"/>
<text class="t-s" x="40" y="468">only rows that pass</text>
</g>
</svg>`,
        steps: [
          "Before any prompt, write the schema: every field the ERP and the checks need, its type and format, and which fields may be null. Text for codes (so HSN 0902 keeps its zero), Decimal for money, the date exactly as printed.",
          "The LLM fills the schema. These five values are sample outputs (no model was run), chosen to show the five kinds of trouble a real pipeline sees.",
          "The GSTIN pattern requires digits in positions 8 to 11. The OCR misread '4B21' has a letter there, so the schema rejects it before any checksum runs (real run of the pattern on the sample value).",
          "Dates are kept as printed and normalised in code, day-first for India. '14/09/2026' has only one valid reading: 2026-09-14. '03/10/2026' has two (3 October or 10 March), so it is stored as 2026-10-03 with ambiguous = True (real dateutil run).",
          "The trap: Hillford's ISO date '2026-10-11' becomes 2026-11-10 under dayfirst=True (real run). The fix is one line: if the string is already YYYY-MM-DD, parse it as ISO and skip the day-first rule.",
          "The schema accepts qty = 1.5, because it is a positive number. Arithmetic does not: 1.5 × 12 is not 18,000. Dividing the printed amount by the unit price suggests 1,500, which goes to a reviewer as a suggested fix, not a silent change.",
          "What reaches the database: Decimal amounts, ISO dates, an ISO currency code, the raw printed strings kept alongside, and flags such as 'ambiguous date' for the review queue."
        ],
        cap: "One schema, five real failure kinds: a pattern catches the OCR misread, day-first parsing handles Indian dates, ISO-first fixes our own bug, and arithmetic catches what types cannot." },
      how: `<h4>1. Start from what the record is for</h4>
<p>List what downstream code needs. For an invoice that is: who sent it (<code>vendor</code>, <code>vendor_gstin</code>), which invoice (<code>invoice_number</code>, <code>invoice_date</code>), which order (<code>po_number</code>), the money (<code>subtotal</code>, <code>cgst</code>, <code>sgst</code>, <code>igst</code>, <code>total</code>, <code>currency</code>) and the <code>line_items</code>. Every field must earn its place: the three-way match in AI Module 11, lesson 8 needs PO number and line quantities; the GST rule needs both GSTINs and the tax split. A field nobody uses is a field that can be wrong for no benefit.</p>
<h4>2. Choose types that cannot lie</h4>
<ul>
<li><b>Codes are text.</b> HSN <code>0902</code> (masala chai) becomes 902 as an integer. Invoice numbers like <code>KCPL/24-25/1043</code> are never numbers.</li>
<li><b>Money is Decimal</b>, never float, so 10,935.00 + 10,935.00 is exactly 21,870.00.</li>
<li><b>Formats are patterns.</b> A GSTIN is 2 digits, 5 letters, 4 digits, a letter, then 3 characters ending in a check character. The pattern alone rejects the misread <code>27AAKCK4B21Q1ZW</code> (real run below).</li>
<li><b>Dates stay as printed</b> in the model's output, and code converts them. The model then never has to guess the locale.</li>
</ul>
<h4>3. Write field descriptions; the model reads them</h4>
<p>With structured output, the schema is sent to the model, including each field's description. "Buyer PO number if printed, else null. Never guess." is an instruction in exactly the place the model looks when it fills that field.</p>
<h4>4. Null, never a guess</h4>
<p>A missing value that comes back as <code>null</code> is visible and cheap: the review screen asks for it. A guessed value looks like data and flows into payment. Make optional fields <code>Optional</code> in the schema, say "null if not printed" in the description, and count nulls per field in monitoring.</p>
<h4>5. Enforce the schema twice</h4>
<p><b>While generating:</b> most model APIs can force output to match a JSON Schema, either through a structured-output mode or by defining a tool whose input schema is your record (AI Module 2, lesson 5). That guarantees valid JSON with the right keys and types. <b>After generating:</b> validate again in your own code, with Pydantic (a Python library that checks data against typed classes). The API guarantees the shape; only your code can enforce your patterns and limits, and you need the same check for any route, including OCR rules or a vendor template.</p>
<h4>6. Line items are a list of objects</h4>
<p>One object per printed row, in printed order, with the same keys every time. For long tables, extract page by page and concatenate, then run the sum check from lesson 5.</p>
<h4>7. Normalise in code, keep the raw value</h4>
<p>Store <code>invoice_date_raw = "03/10/2026"</code> next to <code>invoice_date = 2026-10-03</code> and <code>date_ambiguous = true</code>. When a rule is wrong (like the ISO bug), you can re-normalise every stored record without calling a model again.</p>`,
      deep: `<h4>How schema enforcement works inside the API</h4>
<p>The model writes one token at a time. With <b>constrained decoding</b>, the server turns your JSON Schema into a grammar and, at each step, blocks every token that would break it: no missing comma, no unknown key, no string where a number belongs. That is why the output always parses. It does not make values correct: <code>"qty": 1.5</code> is valid JSON and a valid number. Some providers' strict modes also require every property to be listed as required, with "null" allowed in its type, instead of truly optional fields; read the provider's list of supported schema features.</p>
<h4>What a schema cannot express</h4>
<p>Cross-field rules: qty × unit_price = amount, lines sum to subtotal, subtotal + taxes = total, CGST/SGST only when both GSTINs share a state code. Checksums (the GSTIN check character). Facts outside the document: the PO exists, the vendor is in the master list. These live in validation code (AI Module 11, lesson 8). Design the schema so these checks are easy: separate <code>cgst</code>, <code>sgst</code>, <code>igst</code> fields instead of one "tax" field.</p>
<h4>Normalisation, field by field</h4>
<div class="tbl"><table><thead><tr><th>Printed</th><th>Naive result</th><th>Correct rule</th><th>Result (real run)</th></tr></thead><tbody>
<tr><td>2026-10-11</td><td>2026-11-10 (dayfirst)</td><td>ISO first, then day-first</td><td>2026-10-11</td></tr>
<tr><td>03/10/2026</td><td>2026-03-10 (month-first)</td><td>day-first, flag ambiguity</td><td>2026-10-03, ambiguous</td></tr>
<tr><td>21/10/26</td><td>two-digit year</td><td>day 21 cannot be a month</td><td>2026-10-21</td></tr>
<tr><td>1,50,000</td><td>error if you expect 3-digit groups</td><td>remove all commas</td><td>150000</td></tr>
<tr><td>1.500</td><td>1.5</td><td>check with arithmetic</td><td>1.500 (= 1.5): flag</td></tr>
<tr><td>Rs. / ₹ / INR</td><td>three spellings</td><td>map to ISO 4217</td><td>INR</td></tr>
</tbody></table></div>
<p>The <b>Indian grouping</b> (lakh: 1,50,000 = 150,000) and the <b>European style</b> (1.500,00 = 1,500.00) both appear on real invoices. Never decide the decimal separator from one number; decide it per vendor or per document, then confirm with arithmetic. "1.500" is a genuine ambiguity, and the invoice resolves it: 18,000 ÷ 12 = 1,500.</p>
<h4>What senior interviewers probe</h4>
<ul>
<li><b>Should the LLM normalise dates?</b> It can, but then its guesses about locale are invisible. Keep the raw string, normalise in tested code.</li>
<li><b>Evidence fields.</b> Asking for the source text next to each value (<code>po_number_evidence: "PO Number: RFC-PO-7781"</code>) makes grounding checks simple and review faster, at the cost of more output tokens.</li>
<li><b>Schema versions.</b> Add a <code>schema_version</code> to every record; new fields are optional at first, so old records stay valid and evals compare like with like.</li>
</ul>`,
      code: [
        { t: "A typed invoice schema with Pydantic, checked against the sample LLM output (real validation run on sample data)", lang: "Python", src: String.raw`import json
from decimal import Decimal
from typing import Optional, List
from pydantic import BaseModel, Field, ValidationError

class LineItem(BaseModel):
    description: str = Field(description="Item text exactly as printed")
    hsn: Optional[str] = Field(default=None, description="HSN/SAC code as text; keep leading zeros (0902)")
    qty: Decimal = Field(gt=0, description="Quantity as a plain number, no thousands separators")
    unit_price: Decimal = Field(ge=0, description="Price per unit in the invoice currency")
    amount: Decimal = Field(ge=0, description="Line total as printed")

class Invoice(BaseModel):
    vendor: str = Field(description="Supplier legal name as printed at the top")
    vendor_gstin: str = Field(pattern=r"^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$",
                              description="Supplier's 15-character GSTIN")
    invoice_number: str = Field(description="Invoice number exactly as printed, including slashes")
    invoice_date: str = Field(description="Date exactly as printed; code normalises it")
    po_number: Optional[str] = Field(default=None, description="Buyer PO number if printed, else null. Never guess.")
    currency: str = Field(default="INR", pattern=r"^[A-Z]{3}$")
    subtotal: Decimal
    cgst: Optional[Decimal] = None
    sgst: Optional[Decimal] = None
    igst: Optional[Decimal] = None
    total: Decimal
    line_items: List[LineItem]

schema = Invoice.model_json_schema()        # this is what you hand to the model API
print("JSON Schema properties:", list(schema["properties"]), "| required:", schema["required"])

sample = json.load(open("facts_sample.json"))["llm_from_ocr_sample"]     # SAMPLE LLM output, no model was run
try:
    Invoice.model_validate(sample)
except ValidationError as e:
    for err in e.errors():
        print("schema error:", err["loc"], "-", err["msg"])

inv = Invoice.model_validate({**sample, "vendor_gstin": "27AAKCK4821Q1ZW"})   # after a human fixes the GSTIN
bad = [(li.description, li.qty, li.unit_price, li.amount) for li in inv.line_items if li.qty * li.unit_price != li.amount]
print("passes the schema; arithmetic still fails on:", bad)

# Real output:
# JSON Schema properties: ['vendor', 'vendor_gstin', 'invoice_number', 'invoice_date', 'po_number', 'currency', 'subtotal', 'cgst', 'sgst', 'igst', 'total', 'line_items'] | required: ['vendor', 'vendor_gstin', 'invoice_number', 'invoice_date', 'subtotal', 'total', 'line_items']
# schema error: ('vendor_gstin',) - String should match pattern '^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$'
# passes the schema; arithmetic still fails on: [('Bottled water 500 ml', Decimal('1.5'), Decimal('12.0'), Decimal('18000.0'))]` },
        { t: "Normalising dates, amounts and currency (real run)", lang: "Python", src: String.raw`import re
from datetime import date
from decimal import Decimal
from dateutil import parser as dparser

def norm_date(s):
    """Return (iso, ambiguous). ISO strings first; everything else day-first (India)."""
    s = s.strip()
    if re.fullmatch(r"\d{4}-\d{2}-\d{2}", s):
        return date.fromisoformat(s).isoformat(), False
    day_first = dparser.parse(s, dayfirst=True).date()
    month_first = dparser.parse(s, dayfirst=False).date()
    return day_first.isoformat(), day_first != month_first

for s in ["14/09/2026", "03 Oct 2026", "2026-10-11", "03/10/2026", "21/10/26"]:
    print(f"{s:12} naive dayfirst={dparser.parse(s, dayfirst=True).date()}  fixed={norm_date(s)}")

def norm_amount(s, decimal_sep="."):
    """'18,000.00', '1,50,000', 'Rs. 1,500', '₹ 608,880.00' -> Decimal. Indian and Western grouping both use ','."""
    t = re.sub(r"(?i)(inr|rs\.?|₹)", "", s).strip().replace(" ", "")
    if decimal_sep == ",":                       # European style: 1.500,00
        t = t.replace(".", "").replace(",", ".")
    else:
        t = t.replace(",", "")
    return Decimal(t)

for s in ["18,000.00", "1,50,000", "Rs. 1,500", "₹ 608,880.00", "1.500"]:
    print(f"{s:14} -> {norm_amount(s)}")
print("1.500 read as European ->", norm_amount("1.500", decimal_sep=","))

CURRENCY = {"₹": "INR", "rs": "INR", "rs.": "INR", "inr": "INR", "$": "USD", "usd": "USD", "€": "EUR", "eur": "EUR"}
for s in ["₹", "Rs.", "INR", "$"]:
    print(f"{s:4} -> {CURRENCY[s.lower()]}")

# Real output:
# 14/09/2026   naive dayfirst=2026-09-14  fixed=('2026-09-14', False)
# 03 Oct 2026  naive dayfirst=2026-10-03  fixed=('2026-10-03', False)
# 2026-10-11   naive dayfirst=2026-11-10  fixed=('2026-10-11', False)
# 03/10/2026   naive dayfirst=2026-10-03  fixed=('2026-10-03', True)
# 21/10/26     naive dayfirst=2026-10-21  fixed=('2026-10-21', False)
# 18,000.00      -> 18000.00
# 1,50,000       -> 150000
# Rs. 1,500      -> 1500
# ₹ 608,880.00   -> 608880.00
# 1.500          -> 1.500
# 1.500 read as European -> 1500
# ₹    -> INR
# Rs.  -> INR
# INR  -> INR
# $    -> USD` }
      ],
      prod: `<p><b>The schema is a contract</b> between extraction, validation, review and the ERP. Keep it in one place in code (the Pydantic class), generate the JSON Schema for the model from it, and version it. When you add a field, make it optional first so old records still validate.</p>
<p><b>Normalisation bugs are the quiet ones.</b> The dateutil bug above never raises an error; it moves Hillford's invoice a month and can push it past a payment due date. Cover every normaliser with unit tests built from real printed values in your corpus ("2026-10-11", "1,50,000", "Rs. 1,500"), and re-run normalisation over stored raw values when you fix one.</p>
<p><b>Costs:</b> a schema with descriptions adds input tokens to every call (send it once per call, and use prompt caching where the provider offers it). Evidence fields add output tokens; use them for fields that drive money (PO number, totals, quantities).</p>
<p><b>Monitor</b> per field and per vendor: schema-rejection rate, null rate, ambiguous-date rate, and how often arithmetic overrides a quantity. A jump in nulls for one vendor usually means a new template; a jump in rejections usually means an OCR or rendering change.</p>
<div class="say"><b>Say it in an interview:</b> "I design the record before the prompt: codes as strings so leading zeros survive, money as Decimal, formats as patterns, and dates kept as printed so code does the locale logic. The model API enforces the JSON Schema while it writes, and Pydantic enforces it again in my code. Missing means null, never a guess. Then normalisation is tested code: ISO dates first, day-first for India, lakh grouping, currency codes, and arithmetic to resolve things like '1.500'. In our corpus, a day-first parser silently turned 2026-10-11 into 2026-11-10; that is the kind of bug I write tests for."</div>
<p><b>Next:</b> a record that fits the schema can still be wrong: a GSTIN with a bad check character, an interstate invoice billed as CGST + SGST, 24 floodlights invoiced but 22 delivered. AI Module 11, lesson 8 turns those business rules into code.</p>`,
      quiz: [
        { q: "Why store HSN codes and invoice numbers as strings, not integers?", o: ["Strings are faster to compare", "Integers drop leading zeros (0902 becomes 902) and cannot hold slashes like KCPL/24-25/1043", "The model cannot output integers", "JSON has no integer type"], a: 1, why: "A code is an identifier, not a quantity. Turning it into a number changes its value (0902 → 902) or fails outright on slashes and letters." },
        { q: "The model API guarantees the output matches your JSON Schema. Why validate again with Pydantic?", o: ["The API guarantee is often false", "To convert JSON to Python faster", "The API checks shape and types; your code must still enforce your patterns and limits, and the same check must cover every extraction route", "Pydantic is required by the API"], a: 2, why: "Schema-constrained decoding guarantees parseable JSON with the right keys and types. Feature support for patterns and limits varies by provider, and OCR rules or templates need the same check, so the final gate is your own code." },
        { q: "dateutil parses '2026-10-11' with dayfirst=True as 2026-11-10. What is the right fix?", o: ["Use dayfirst=False everywhere", "Ask the LLM to output dates in ISO format and trust it", "Detect strings already in YYYY-MM-DD form and parse them as ISO; use day-first only for the rest, and flag strings with two valid readings", "Drop the date field"], a: 2, why: "dayfirst=False reads 03/10/2026 as 10 March, which is wrong for an Indian invoice. ISO first, day-first for the rest, and an ambiguity flag covers every form in the corpus (real run)." }
      ]
    },
{
      t: "Validation and business rules: catch what extraction got wrong",
      zero: `<p>In the last lesson you turned an invoice into a clean JSON record that matches a schema. A record can match the schema and still be wrong. Here is the Ashby invoice A-2291 after extraction, and what plain Python rules say about it (<b>real run</b>, no model involved):</p>
<div class="worked"><b>Record:</b> vendor GSTIN <code>29AFAPA7712M1ZF</code>, buyer GSTIN <code>27AAECR5521H1ZF</code>, PO <code>RFC-PO-7802</code>, lines 444,000 + 30,000 + 42,000 = taxable 516,000.00, CGST 9% 46,440.00, SGST 9% 46,440.00, total 608,880.00.<br><b>Rules:</b> GSTIN checksum <b>pass</b> · lines add up to the subtotal <b>pass</b> · subtotal + tax = total <b>pass</b> · qty × price = amount <b>pass</b> · tax type <b>FAIL</b> · three-way match <b>FAIL</b>: 24 floodlights invoiced, 22 delivered, ₹37,000 overbilled.</div>
<p>The arithmetic is perfect. But the supplier is in state 29 (Karnataka) and Riverside FC is in state 27 (Maharashtra), so the tax should be <b>IGST</b> (the GST for sales between two states), not CGST + SGST (the pair used for a sale inside one state). And the delivery challan (the note signed when goods arrive) says only 22 of the 24 floodlights came.</p>
<p>A <b>validation rule</b> is deterministic code (same input, same answer, every time) that checks a record against maths, law or your company's data. Rules catch two kinds of problem: <b>extraction errors</b> (the model or OCR misread the page) and <b>document errors</b> (the page itself is wrong, as here). No model catches the second kind by reading more carefully.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="The Ashby invoice record passes through seven rule checks; tax type and three-way match fail, so the invoice is held for review"><g data-s="1"><rect class="n" x="16" y="30" width="236" height="290" rx="8"/><use href="#i-doc" x="26" y="40" width="40" height="40" class="ico"/><text class="t-l" x="76" y="66">Ashby A-2291</text><text class="t-m" x="28" y="106">from  29AFAPA7712M1ZF</text><text class="t-m" x="28" y="128">to    27AAECR5521H1ZF</text><text class="t-m" x="28" y="150">PO    RFC-PO-7802</text><text class="t-m" x="28" y="172">lights 24 × 18,500</text><text class="t-m" x="28" y="194">lines 444,000 + 30,000 + 42,000</text><text class="t-m" x="28" y="222">taxable  516,000.00</text><text class="t-m" x="28" y="244">CGST 9%   46,440.00</text><text class="t-m" x="28" y="266">SGST 9%   46,440.00</text><text class="t-m" x="28" y="294">total    608,880.00</text></g><g data-s="2"><path class="ar" d="M256 56 L286 56"/><rect class="n-ok" x="290" y="32" width="414" height="46" rx="8"/><use href="#i-check" x="298" y="43" width="24" height="24" class="ico-ok"/><text class="t-b" x="330" y="52">GSTIN format + checksum</text><text class="t-s" x="330" y="69">a typo in the last character fails</text><text class="t-n" x="694" y="52" text-anchor="end">29AFAPA7712M1ZF valid</text></g><g data-s="3"><path class="ln" d="M268 56 L268 108"/><path class="ar" d="M268 108 L286 108"/><rect class="n-ok" x="290" y="85" width="414" height="46" rx="8"/><use href="#i-check" x="298" y="96" width="24" height="24" class="ico-ok"/><text class="t-b" x="330" y="105">Arithmetic</text><text class="t-s" x="330" y="122">516,000 + 92,880 tax = 608,880</text><text class="t-n" x="694" y="105" text-anchor="end">lines sum = 516,000</text></g><g data-s="4"><path class="ln" d="M268 108 L268 161"/><path class="ar" d="M268 161 L286 161"/><rect class="n-warn" x="290" y="138" width="414" height="46" rx="8"/><use href="#i-cross" x="298" y="149" width="24" height="24" class="ico-warn"/><text class="t-b" x="330" y="158">Tax type</text><text class="t-s" x="330" y="175">billed CGST 46,440 + SGST 46,440</text><text class="t-n" x="694" y="158" text-anchor="end">state 29 ≠ 27 → IGST</text></g><g data-s="5"><path class="ln" d="M268 161 L268 214"/><path class="ar" d="M268 214 L286 214"/><rect class="n-ok" x="290" y="191" width="414" height="46" rx="8"/><use href="#i-check" x="298" y="202" width="24" height="24" class="ico-ok"/><text class="t-b" x="330" y="211">Vendor master</text><text class="t-s" x="330" y="228">"and" written for "&amp;" still matches</text><text class="t-n" x="694" y="211" text-anchor="end">fuzzy score 93.5</text></g><g data-s="6"><path class="ln" d="M268 214 L268 267"/><path class="ar" d="M268 267 L286 267"/><rect class="n-ok" x="290" y="244" width="414" height="46" rx="8"/><use href="#i-check" x="298" y="255" width="24" height="24" class="ico-ok"/><text class="t-b" x="330" y="264">PO register</text><text class="t-s" x="330" y="281">the PO exists and is open</text><text class="t-n" x="694" y="264" text-anchor="end">RFC-PO-7802 found</text></g><g data-s="7"><path class="ln" d="M268 267 L268 320"/><path class="ar" d="M268 320 L286 320"/><rect class="n-warn" x="290" y="297" width="414" height="46" rx="8"/><use href="#i-cross" x="298" y="308" width="24" height="24" class="ico-warn"/><text class="t-b" x="330" y="317">Three-way match</text><text class="t-s" x="330" y="334">2 × 18,500 = ₹37,000 overbilled</text><text class="t-n" x="694" y="317" text-anchor="end">PO 24 · inv 24 · DC 22</text></g><g data-s="8"><path class="ln" d="M268 320 L268 373"/><path class="ar" d="M268 373 L286 373"/><rect class="n-ok" x="290" y="350" width="414" height="46" rx="8"/><use href="#i-check" x="298" y="361" width="24" height="24" class="ico-ok"/><text class="t-b" x="330" y="370">Duplicate check</text><text class="t-s" x="330" y="387">same supplier + invoice no. never seen</text><text class="t-n" x="694" y="370" text-anchor="end">(29AFAPA…, A-2291) new</text></g><g data-s="9"><rect class="n-fde" x="16" y="350" width="236" height="96" rx="8"/><use href="#i-person" x="26" y="364" width="40" height="40" class="ico-fde"/><text class="t-l" x="76" y="384">Hold</text><text class="t-n" x="76" y="404" text-anchor="start">2 exceptions</text><text class="t-s" x="26" y="432">to the accounts-payable queue</text><path class="ar" d="M286 420 L256 420"/><text class="t-s" x="497" y="425" text-anchor="middle">tax type + three-way match failed: do not pay</text></g></svg>`,
        steps: [
          "The record extracted from Ashby invoice A-2291: supplier GSTIN starting 29, buyer GSTIN starting 27, PO RFC-PO-7802, three lines, taxable value 516,000.00, CGST and SGST of 46,440.00 each, total 608,880.00.",
          "Format and checksum first, because they are the cheapest. The supplier GSTIN 29AFAPA7712M1ZF passes. Change only its last character and the checksum fails; an OCR misread of B for 8 in Kestrel's GSTIN already fails the format, because that position must be a digit.",
          "Arithmetic: 444,000 + 30,000 + 42,000 = 516,000, and 516,000 + 46,440 + 46,440 = 608,880. Every sum on the page is right.",
          "Tax rule: the first two digits of a GSTIN are the state. 29 (Karnataka) is not 27 (Maharashtra), so this is a sale between states and needs IGST. The invoice charges CGST + SGST instead. Fail.",
          "Vendor master: the supplier name is matched against the list of approved suppliers. Even the variant \"Ashby Floodlights and Electricals\" scores 93.5 against \"Ashby Floodlights & Electricals\" and matches.",
          "PO register: the PO number on the invoice must exist in Riverside FC's list of purchase orders. RFC-PO-7802 does.",
          "Three-way match: PO ordered 24 floodlights, the invoice bills 24, the delivery challan (DC) records 22. Two undelivered lights at 18,500 each is ₹37,000 billed for nothing. Fail.",
          "Duplicate check: the pair (supplier GSTIN, invoice number) has never been seen before, so this is not a second copy of an invoice already paid.",
          "Two hard failures, so the invoice is held and goes to a person in accounts payable with both reasons attached. Nothing is paid until they resolve it."
        ],
        cap: "Real run on the Ashby invoice: four checks pass, the tax-type rule and the three-way match fail, so the invoice is held instead of paid." },
      how: `<p>Rules run cheapest first. Each passes, fails hard (block the record) or raises a soft warning (a reviewer decides). All results are <b>real runs</b> on the corpus.</p>
<h4>1. Format and checksum</h4>
<p>A <b>GSTIN</b> (GST Identification Number) has 15 characters: a 2-digit state code, the 10-character PAN (the tax ID of the business), an entity number, the letter Z, and a <b>check character</b>. The check character is computed from the first 14, so typos break it. All four supplier GSTINs in the corpus pass, including Kestrel's <code>27AAKCK4821Q1ZW</code>. The OCR misread <code>27AAKCK4B21Q1ZW</code> fails at the format step: characters 8 to 11 belong to the PAN's four digits, and B is not a digit. Changing only the last character (<code>27AAKCK4821Q1ZA</code>) keeps a valid format but fails the checksum. PAN, IFSC (bank branch code) and HSN (product code) formats are checked the same way.</p>
<h4>2. Arithmetic reconciliation</h4>
<p><b>Reconciliation</b> checks that a document's numbers agree with each other: each line's qty × unit price = amount (within ₹0.50), the lines add up to the subtotal (within ₹1), and subtotal + taxes = total (within ₹1). Tolerances absorb rounding. All four invoices pass. The rule earns its keep on a bad extraction: the sample OCR output read Kestrel's 1,500 bottles of water as <code>1.500</code>, and 1.5 × 12.00 is not 18,000.00, so the rule flags that line (sample output, no model was run; the check itself is real code).</p>
<h4>3. Tax rules</h4>
<p>Supplier state ≠ buyer state means IGST; same state means CGST + SGST. Real result: Kestrel 1043 and 1057 (27 to 27) pass, Hillford (33 to 27, IGST) passes, Ashby (29 to 27, CGST + SGST) fails. The total is the same either way (46,440 + 46,440 = 92,880 = 18% of 516,000), which is why arithmetic checks miss it.</p>
<h4>4. Master data</h4>
<p>Master data is your company's own reference lists: approved suppliers, open POs, bank accounts. A <b>fuzzy match</b> scores how similar two strings are, 0 to 100. Real scores against the supplier list: "KESTREL CATERING PVT. LTD." 100.0, "Ashby Floodlights and Electricals" 93.5, "Hillford Turf Svcs LLP" 91.7, "Kestrel Caterers" 65.0. With a cut-off of 90 (a design choice, set from your own data), the first three match and the last goes to review. The PO number must also exist in the PO register.</p>
<h4>5. Three-way match and duplicates</h4>
<p>A <b>two-way match</b> compares invoice with PO; a <b>three-way match</b> adds the goods receipt (here the delivery challan). Real run on the packet: ordered 24, invoiced 24, delivered 22, so (24 − 22) × 18,500 = ₹37,000 is held. A <b>duplicate check</b> catches the same invoice arriving twice: same file bytes, or same supplier GSTIN plus invoice number.</p>
<div class="tbl"><table><thead><tr><th>Rule</th><th>Catches</th><th>Real result on the corpus</th></tr></thead><tbody>
<tr><td>GSTIN format + checksum</td><td>OCR misreads, typos</td><td>4/4 valid; B-for-8 misread and last-character typo both fail</td></tr>
<tr><td>Tax type</td><td>wrong tax on the document</td><td>Ashby fails</td></tr>
<tr><td>Three-way match</td><td>billing for undelivered goods</td><td>₹37,000 held</td></tr>
</tbody></table></div>`,
      deep: `<h4>How the GSTIN checksum works</h4>
<p>Map each character to a number (0–9 stay, A = 10 … Z = 35). Multiply the 14 values by alternating weights 1, 2, 1, 2 … Write each product in base 36 and add both digits (for a product under 36 that is the product itself). The check character is whatever brings the total to a multiple of 36. This is the Luhn idea (the scheme behind credit-card check digits) generalised to 36 symbols. Because a change in any single character changes the total by an amount that is not a multiple of 36, it catches <b>every single-character substitution</b>, which is the most common OCR error (B/8, O/0, I/1). It cannot tell you that a valid GSTIN belongs to the wrong supplier; for that you match it against the vendor master or the government's GST lookup.</p>
<h4>Edge cases a senior interviewer will push on</h4>
<ul>
<li><b>Place of supply is not always the buyer's GSTIN state.</b> Goods shipped to a stadium in another state, services tied to a location, and SEZ (special economic zone) supplies change the answer. Our rule uses the two GSTIN states; in production make it a soft warning unless the ship-to address is also extracted.</li>
<li><b>Tolerances.</b> Exact equality fails on legitimate rounding (per-line tax rounded, then summed). Too loose and real errors pass. ₹1 on totals and ₹0.50 per line is a starting point; set it from your own corrected data.</li>
<li><b>Partial deliveries.</b> 22 of 24 delivered can be fine if the invoice bills 22, or if a second challan follows. A three-way match runs per PO line over all receipts so far, not per document.</li>
<li><b>Lines not on the PO.</b> In the packet, the PO page lists only the floodlights, while the invoice also bills brackets and installation. A real matcher flags "invoice line with no PO line" as its own exception type.</li>
<li><b>Look-alike duplicates.</b> Kestrel 1043 and 1057 have the same supplier and the same first three lines: 18,000 + 51,000 + 19,200 = 88,200, which is exactly 1057's subtotal. But the invoice numbers, dates and POs (7781 vs 7790) differ, so they are repeat orders, not duplicates. Fuzzy duplicate rules (same supplier, same amount, close dates) should warn, never block.</li>
<li><b>Fuzzy-match traps.</b> "Kestrel Catering" and a different firm "Kestrel Caterers" can both exist. Match on GSTIN first, then use the name only to confirm.</li>
</ul>
<h4>Why not ask the LLM to validate?</h4>
<p>An LLM asked "is this invoice correct?" gives a different answer on different days and cannot show its working to an auditor. Rules are cheap (microseconds), testable, versioned and explainable: "tax_type_ok failed because 29 ≠ 27". Use the model to read; use code to judge.</p>`,
      code: [
        { t: "GSTIN checksum and arithmetic/tax reconciliation (from run_real.py; real run on corpus/truth.json)", lang: "Python", src: String.raw`import json, re

CH = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"

def gstin_ok(g):
    """2-digit state code + 10-char PAN + entity number + 'Z' + 1 check character."""
    if not re.fullmatch(r"\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]", g):
        return False
    tot = 0
    for i, ch in enumerate(g[:14]):
        v = CH.index(ch) * (1 if i % 2 == 0 else 2)   # weights 1, 2, 1, 2, ...
        tot += v // 36 + v % 36                        # add both base-36 digits of the product
    return CH[(36 - tot % 36) % 36] == g[14]           # the 15th character must equal this

def reconcile(doc):
    li = doc["line_items"]
    sum_li = round(sum(x["amount"] for x in li), 2)
    taxes = round(doc.get("cgst", 0) + doc.get("sgst", 0) + doc.get("igst", 0), 2)
    checks = dict(
        lines_match_subtotal=abs(sum_li - doc["subtotal"]) <= 1,                 # 1 rupee rounding
        subtotal_plus_tax_match_total=abs(doc["subtotal"] + taxes - doc["total"]) <= 1,
        qty_x_price=all(abs(x["qty"] * x["unit_price"] - x["amount"]) <= 0.5 for x in li))
    inter = doc["vendor_gstin"][:2] != "27"      # buyer Riverside FC is in Maharashtra (state 27)
    checks["tax_type_ok"] = ("igst" in doc) if inter else ("cgst" in doc)
    return checks

for g in ["27AAKCK4821Q1ZW", "27AAKCK4B21Q1ZW", "27AAKCK4821Q1ZA"]:
    print(g, gstin_ok(g))
truth = json.load(open("corpus/truth.json"))
for name in ["kestrel_inv_1043.pdf", "ashby_inv_A-2291.pdf", "hillford_inv_HT-0388.pdf"]:
    print(name, reconcile(truth[name]))

# Real output:
# 27AAKCK4821Q1ZW True
# 27AAKCK4B21Q1ZW False
# 27AAKCK4821Q1ZA False
# kestrel_inv_1043.pdf {'lines_match_subtotal': True, 'subtotal_plus_tax_match_total': True, 'qty_x_price': True, 'tax_type_ok': True}
# ashby_inv_A-2291.pdf {'lines_match_subtotal': True, 'subtotal_plus_tax_match_total': True, 'qty_x_price': True, 'tax_type_ok': False}
# hillford_inv_HT-0388.pdf {'lines_match_subtotal': True, 'subtotal_plus_tax_match_total': True, 'qty_x_price': True, 'tax_type_ok': True}` },
        { t: "Vendor master fuzzy match and three-way match on the packet (from run_real.py; real run)", lang: "Python", src: String.raw`import re
import pdfplumber
from rapidfuzz import fuzz, process

# 1. Vendor master: match the name printed on the invoice to a known supplier
master = ["Ashby Floodlights & Electricals", "Hillford Turf Services LLP", "Kestrel Catering Pvt Ltd"]
clean = lambda s: re.sub(r"[^a-z ]", "", s.lower())
for q in ["KESTREL CATERING PVT. LTD.", "Ashby Floodlights and Electricals",
          "Hillford Turf Svcs LLP", "Kestrel Caterers"]:
    match, score, _ = process.extractOne(q, master, scorer=fuzz.token_sort_ratio, processor=clean)
    print(f"{q:36} -> {match:32} {score:.1f}")

# 2. Three-way match: PO (page 1) vs invoice (page 2) vs delivery challan (page 3)
with pdfplumber.open("corpus/packet_RFC-PO-7802.pdf") as pdf:
    tables = [pg.extract_tables()[0] for pg in pdf.pages]
qty = lambda tb, item: next(int(r[2]) for r in tb[1:] if r[0].startswith(item))
ordered, invoiced, delivered = (qty(t, "LED floodlight") for t in tables)
unit_price = 18500.0
print("ordered", ordered, "invoiced", invoiced, "delivered", delivered)
if invoiced > delivered:
    print("HOLD: billed for", invoiced - delivered, "undelivered units =",
          round((invoiced - delivered) * unit_price, 2))

# Real output:
# KESTREL CATERING PVT. LTD.           -> Kestrel Catering Pvt Ltd         100.0
# Ashby Floodlights and Electricals    -> Ashby Floodlights & Electricals  93.5
# Hillford Turf Svcs LLP               -> Hillford Turf Services LLP       91.7
# Kestrel Caterers                     -> Kestrel Catering Pvt Ltd         65.0
# ordered 24 invoiced 24 delivered 22
# HOLD: billed for 2 undelivered units = 37000.0` }
      ],
      prod: `<p><b>Exceptions are the product.</b> In accounts payable (AP, the team that pays suppliers), nobody looks at invoices that pass. The value of the system is the short list of invoices that fail, each with a reason a clerk can act on: "IGST expected: supplier in 29, buyer in 27" or "2 floodlights not delivered, ₹37,000". Every failure message must say what is wrong, with the numbers.</p>
<ul>
<li><b>Hard vs soft.</b> Checksum failure, PO not found and over-billing block payment. A fuzzy vendor score of 85, a total slightly above the PO, or a look-alike of an earlier invoice are warnings for a reviewer.</li>
<li><b>Do not let a model "fix" a failed rule silently.</b> If the GSTIN fails its checksum, re-read that one field (crop the region, re-run OCR or ask the model again) and accept the new value only if it passes. Log both values.</li>
<li><b>Version the rules.</b> Store which rule version judged each invoice, so a later audit can replay the decision. Rules change with tax law and company policy.</li>
<li><b>Monitor exception rates per supplier.</b> A jump from 2% to 30% for one vendor usually means they changed their invoice template, not that they started cheating.</li>
<li><b>Cost.</b> Rules cost microseconds per page: the cheapest accuracy you can buy.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "After extraction I run deterministic rules, cheapest first: format and checksums like the GSTIN mod-36 check, arithmetic reconciliation with small tolerances, tax rules such as IGST for interstate supplies, master-data matches against the vendor list and PO register, then the three-way match against the goods receipt, and duplicate detection on supplier plus invoice number. On our sample packet that caught 24 floodlights billed but 22 delivered, ₹37,000, on an invoice whose arithmetic was perfect. Hard failures block payment, soft ones become reviewer warnings, and every failure carries its reason."</div>
<p><b>Next:</b> rules catch errors that break a rule. Lesson 9 handles the rest: how to decide which records a person must look at, using confidence scores, and how to measure how many go straight through.</p>`,
      quiz: [
        { q: "The Ashby invoice passes every arithmetic check but is still wrong. Why can't a better extraction model catch this?", o: ["The model's context window is too small", "The extraction is correct; the document itself charges the wrong tax type, which only a rule that knows GST law and both state codes can detect", "The arithmetic checks have a bug", "The GSTIN checksum is wrong"], a: 1, why: "Reading the page perfectly gives CGST + SGST, because that is what is printed. The error is in the document. Only a rule comparing state 29 with state 27 knows IGST was required." },
        { q: "A GSTIN is extracted as 27AAKCK4821Q1ZA: the format is valid, but the last character should be W. What catches it, and why so reliably?", o: ["A fuzzy match against the vendor name", "The GSTIN check character: a mod-36 Luhn-style checksum detects every single-character substitution", "The arithmetic reconciliation", "Nothing; a valid format means a valid GSTIN"], a: 1, why: "Changing any one character shifts the weighted total by an amount that is not a multiple of 36, so the computed check character no longer matches the 15th. Format alone is not enough: this string passes the format regex. A fuzzy name match never looks at the GSTIN at all." },
        { q: "Kestrel invoices 1043 and 1057 share the supplier and three identical line items (88,200 in total). How should a duplicate checker treat them?", o: ["Block 1057 as a duplicate", "Not a duplicate: different invoice numbers, dates and POs; at most a soft warning from a fuzzy rule", "Merge them into one invoice", "Delete 1043"], a: 1, why: "Repeat orders look alike. The hard duplicate key is (supplier GSTIN, invoice number) or identical file bytes. Fuzzy similarity should only warn, or you block legitimate bills." }
      ]
    },
{
      t: "Confidence, human review and straight-through processing",
      zero: `<p>In the last lesson, rules caught errors that break a rule. Some errors break none: a misread date that is still a valid date. For those you need a second signal. Here it is on the scanned Kestrel invoice. This is a <b>sample output (no model was run)</b> of a Tesseract-style OCR engine, which gives every word a <b>confidence</b>: its own estimate, from 0 to 100, of how likely the word is right.</p>
<div class="tbl"><table><thead><tr><th>OCR read</th><th>Confidence</th><th>Truth</th></tr></thead><tbody>
<tr><td><code>27AAKCK4B21Q1ZW</code></td><td>61</td><td><code>27AAKCK4821Q1ZW</code></td></tr>
<tr><td><code>ro11</code></td><td>58</td><td><code>roll</code></td></tr>
<tr><td><code>1.500</code></td><td>66</td><td><code>1500</code></td></tr>
<tr><td>all other words</td><td>mean of all words: 91.4</td><td>correct</td></tr>
</tbody></table></div>
<p>The three misreads are exactly the words the engine flagged with low confidence. So the rule is simple: if any field that matters has low confidence, or any validation rule fails, send the document to a person. Everything else is posted to the accounting system with no human touch. That second path is called <b>straight-through processing (STP)</b>, and the share of documents that take it is the <b>STP rate</b>.</p>
<p>How much goes straight through, and how many errors slip past? A <b>simulation with assumed error rates</b> of 400 invoices answers it for one setting: with a 0.85 confidence threshold plus the lesson 8 rules, 305 invoices (76.2%) go straight through, 95 (23.8%) go to review, and 8 of the 305 are still wrong (2.62%).</p>`,
      fig: { svg: `<svg viewBox="0 0 720 470" role="img" aria-label="400 simulated invoices pass extraction, rules and a confidence gate; 305 go straight to the ERP with 8 wrong, 95 go to review; corrections feed back; a chart compares thresholds"><g data-s="1"><use href="#i-stack" x="48" y="34" width="44" height="44" class="ico"/><text class="t-l" x="70" y="100" text-anchor="middle">400 invoices</text><text class="t-s" x="70" y="118" text-anchor="middle">simulated</text></g><g data-s="2"><path class="ar" d="M124 62 L150 62"/><rect class="n-ai" x="154" y="30" width="140" height="64" rx="8"/><use href="#i-chip" x="162" y="38" width="30" height="30" class="ico-ai"/><text class="t-l" x="244" y="58" text-anchor="middle">Extract</text><text class="t-n" x="224" y="82" text-anchor="middle">7 fields + conf</text></g><g data-s="3"><path class="ar" d="M298 62 L322 62"/><rect class="n" x="326" y="30" width="140" height="64" rx="8"/><use href="#i-gear" x="334" y="38" width="30" height="30" class="ico"/><text class="t-l" x="414" y="58" text-anchor="middle">Rules</text><text class="t-n" x="396" y="82" text-anchor="middle">lesson 8</text><text class="t-s" x="396" y="114" text-anchor="middle">checksum · qty × price · PO</text></g><g data-s="4"><path class="ar" d="M470 62 L508 62"/><path class="n-ai" d="M556 24 L602 62 L556 100 L510 62 Z"/><text class="t-b" x="556" y="67" text-anchor="middle">gate</text><text class="t-s" x="556" y="128" text-anchor="middle">any conf &lt; 0.85</text><text class="t-s" x="556" y="143" text-anchor="middle">or a rule fails?</text></g><g data-s="5"><path class="ar" d="M604 62 L642 62"/><text class="t-s" x="622" y="54" text-anchor="middle">no</text><use href="#i-db" x="648" y="36" width="44" height="44" class="ico-ok"/><text class="t-l" x="670" y="100" text-anchor="middle">ERP</text><text class="t-n" x="670" y="118" text-anchor="middle">305 · 76.2%</text><rect class="n-warn" x="608" y="130" width="108" height="42" rx="8"/><use href="#i-cross" x="614" y="140" width="22" height="22" class="ico-warn"/><text class="t-b" x="642" y="148">8 wrong</text><text class="t-s" x="642" y="164">2.62% of 305</text></g><g data-s="6"><path class="ar" d="M556 150 L556 196"/><text class="t-s" x="566" y="176">yes</text><rect class="n-fde" x="470" y="200" width="170" height="64" rx="8"/><use href="#i-person" x="478" y="210" width="34" height="34" class="ico-fde"/><text class="t-l" x="576" y="228" text-anchor="middle">Review</text><text class="t-n" x="576" y="250" text-anchor="middle">95 · 23.8%</text><text class="t-s" x="555" y="282" text-anchor="middle">79 errors fixed · 16 were already right</text></g><g data-s="7"><path class="ar-d" d="M466 232 L300 232"/><rect class="n" x="154" y="200" width="142" height="64" rx="8"/><use href="#i-db" x="162" y="210" width="30" height="30" class="ico"/><text class="t-l" x="244" y="228" text-anchor="middle">Feedback</text><text class="t-n" x="224" y="250" text-anchor="middle">corrections</text><path class="ar-d" d="M190 196 L190 98"/><text class="t-s" x="200" y="160">recalibrate · new rules</text></g><g data-s="8"><text class="t-b" x="16" y="318">Choosing the threshold (simulation, assumed error rates)</text><text class="t-m" x="16" y="340">rules only</text><rect class="bar-ai" x="150" y="327" width="342" height="18" rx="3"/><text class="t-n" x="500" y="341" text-anchor="start">85.5% auto · 29 wrong</text><text class="t-m" x="16" y="366">conf &lt; 0.80</text><rect class="bar-ai" x="150" y="353" width="327" height="18" rx="3"/><text class="t-n" x="485" y="367" text-anchor="start">81.8% auto · 14 wrong</text><text class="t-m" x="16" y="392">conf &lt; 0.85</text><rect class="bar-ok" x="150" y="379" width="305" height="18" rx="3"/><text class="t-n" x="463" y="393" text-anchor="start">76.2% auto · 8 wrong</text><text class="t-m" x="16" y="418">conf &lt; 0.90</text><rect class="bar-ai" x="150" y="405" width="141" height="18" rx="3"/><text class="t-n" x="299" y="419" text-anchor="start">35.2% auto · 1 wrong</text></g><g data-s="9"><text class="t-m" x="16" y="450">0.85, no rules</text><rect class="bar-warn" x="150" y="437" width="321" height="18" rx="3"/><text class="t-n" x="479" y="451" text-anchor="start">80.2% auto · 24 wrong</text></g></svg>`,
        steps: [
          "A simulation with assumed error rates: 400 invoices, 7 fields each. 87 of them have at least one wrong field.",
          "The extractor returns each field with a confidence between 0 and 1 (in the sample OCR output, the misread GSTIN had confidence 61 out of 100).",
          "The lesson 8 rules run next: GSTIN checksum, qty × price = amount, PO exists in the register.",
          "The gate: if any field's confidence is below 0.85, or any rule failed, the invoice needs a person.",
          "305 invoices (76.2%) pass the gate and post straight to the ERP. 8 of them still carry a wrong field: 8 ÷ 305 = 2.62%.",
          "95 invoices (23.8%) go to review. 79 of the 87 wrong invoices are here (87 − 8 = 79); the other 16 reviewed invoices were already right.",
          "Every correction a reviewer makes is saved. It becomes test data, recalibrates the confidence scores and suggests new rules.",
          "Moving the threshold trades review work for errors. Rules only: 85.5% straight through, 29 wrong. At 0.85: 76.2%, 8 wrong. At 0.90: only 35.2% straight through, 1 wrong.",
          "Remove the rules and keep the 0.85 threshold: 80.2% straight through, but 24 wrong instead of 8. Rules and confidence catch different errors."
        ],
        cap: "Simulation with assumed error rates, 400 invoices: at threshold 0.85 plus rules, 76.2% go straight through and 8 of those 305 are wrong; the chart shows the trade-off at other thresholds." },
      how: `<h4>1. Where confidence comes from</h4>
<p>One field can have several confidence signals. Combine the ones you have into one score per field.</p>
<div class="tbl"><table><thead><tr><th>Signal</th><th>What it is</th><th>Strength</th></tr></thead><tbody>
<tr><td>OCR word confidence</td><td>The engine's score per word (61 for the misread GSTIN)</td><td>Good for scans; says nothing about which field a word belongs to</td></tr>
<tr><td>Token log-probabilities</td><td>The probability the language model gave each token it wrote, as a log; take the lowest token in the value</td><td>Useful where the API exposes them; many do not</td></tr>
<tr><td>Agreement</td><td>Two extractors read the same page; disagreement means doubt</td><td>Strong, costs a second run</td></tr>
<tr><td>Validation rules</td><td>Lesson 8 checks, as pass or fail</td><td>Very strong for the fields they cover</td></tr>
<tr><td>Self-reported</td><td>Asking the model "how sure are you, 0 to 1?"</td><td>Weakest; poorly calibrated</td></tr>
</tbody></table></div>
<p>Agreement on the sample outputs (real computation on sample data): the OCR + LLM and VLM samples disagree on exactly three values, the GSTIN, the PO number and line 4's quantity. Each is an error in one of the two. Disagreement tells you <i>where</i> to look, not who is right.</p>
<h4>2. The gate</h4>
<p>A document goes to review if <b>any</b> field is below the threshold or <b>any</b> rule fails. One weak field is enough, because a single wrong GSTIN or quantity makes the posted record wrong.</p>
<h4>3. Picking the threshold</h4>
<p>The simulation (OCR + LLM pipeline, 400 invoices, assumed error rates such as 7% for the GSTIN and 5% for line quantities) gives:</p>
<div class="tbl"><table><thead><tr><th>Gate</th><th>Review</th><th>Straight through</th><th>Wrong among auto-posted</th></tr></thead><tbody>
<tr><td>Rules only</td><td>14.5%</td><td>85.5%</td><td>29 (8.48%)</td></tr>
<tr><td>Rules + conf &lt; 0.80</td><td>18.2%</td><td>81.8%</td><td>14 (4.28%)</td></tr>
<tr><td>Rules + conf &lt; 0.85</td><td>23.8%</td><td>76.2%</td><td>8 (2.62%)</td></tr>
<tr><td>Rules + conf &lt; 0.90</td><td>64.8%</td><td>35.2%</td><td>1 (0.71%)</td></tr>
<tr><td>conf &lt; 0.85, no rules</td><td>19.8%</td><td>80.2%</td><td>24 (7.48%)</td></tr>
</tbody></table></div>
<p>0.85 is the knee: going from 0.80 to 0.85 costs 5.6 points of review and removes 6 errors; going to 0.90 costs 41 more points of review to remove 7. The VLM pipeline in the same simulation, at 0.85: 84.2% straight through, 8 wrong (2.37%).</p>
<h4>4. The metric</h4>
<div class="formula">STP rate = documents posted with zero human touches ÷ all documents</div>
<p>Always report it next to the <b>escape rate</b>: wrong documents among those auto-posted. 76.2% STP with 2.62% escapes is a different system from 85.5% STP with 8.48%.</p>`,
      flow: { title: "What a reviewer sees and does", steps: [
        { t: "Queue", d: "Items are sorted by risk and age, not arrival. Each shows the vendor, the amount and the reason it is here, for example <code>vendor_gstin fails checksum</code>." },
        { t: "Open the item", d: "The page image sits on the left, the extracted fields on the right. Only the flagged fields are highlighted; the rest are collapsed, because re-checking 30 good fields wastes the reviewer's time." },
        { t: "Show the evidence", d: "Clicking a field draws its bounding box on the page (the rectangle the value was read from), so the reviewer compares the pixels with the value without hunting for it." },
        { t: "Fix or confirm", d: "The field is pre-filled with the model's value. The reviewer types the correction or presses Enter to confirm. The fixed value is re-validated at once: a corrected GSTIN must pass the checksum before the item can close." },
        { t: "Save a correction event", d: "Every action is stored: document, field, old value, new value, reviewer, time and reason. This record is the audit trail and the training data for the feedback loop." },
        { t: "Post", d: "Once every flag is resolved, the record posts to the ERP with a note that a person approved it." }
      ] },
      deep: `<h4>Calibration: does 0.9 mean 90%?</h4>
<p>A confidence score is <b>calibrated</b> if, among all fields scored 0.9, about 90% are right. Raw scores rarely are. To check, take your labelled test documents (lesson 10), group fields into confidence bins (0.80–0.85, 0.85–0.90 …) and compare each bin's accuracy with its average score. To fix, fit a small mapping from raw score to observed accuracy: <b>isotonic regression</b> (a step function that only goes up) or <b>temperature scaling</b> (one number that stretches or squeezes the scores). Recalibrate per field and per vendor template; a model can be well calibrated on dates and overconfident on GSTINs.</p>
<h4>Why 0.90 sends 64.8% to review</h4>
<p>In the simulation, a correct field's confidence is drawn around 0.95 with a spread (standard deviation) of 0.04. A correct field falls below 0.90 when it is 1.25 spreads under the mean, which happens about 10.6% of the time. With 7 fields, the chance that at least one correct field dips under 0.90 is 1 − 0.894<sup>7</sup> ≈ 1 − 0.456 = 54%. So more than half of perfectly good invoices get flagged. At 0.85 the same arithmetic gives about 4%, and the simulation shows 16 of 313 correct invoices reviewed (5.1%). Document-level gates compound across fields exactly like document-level accuracy does.</p>
<h4>Why confidence alone is not enough</h4>
<p>Wrong answers in the simulation are drawn around 0.80 with spread 0.12, so many wrong answers score above 0.85. No threshold separates the two groups cleanly. This is why removing the rules at 0.85 triples the escapes from 8 to 24: rules catch confident mistakes, like the sample VLM's invented PO number <code>RFC-PO-7718</code>, which no confidence score flags but the PO register does.</p>
<h4>What interviewers probe</h4>
<ul>
<li><b>Per-field thresholds.</b> A wrong total or GSTIN costs money; a wrong item description rarely does. Strict thresholds on money fields, loose ones on text.</li>
<li><b>Choosing by cost.</b> Pick the threshold that minimises (reviews × cost of a review) + (escapes × cost of an escaped error). The simulation table gives the counts; finance gives the two costs.</li>
<li><b>Measuring escapes.</b> Auto-posted documents get no review, so you only learn their error rate by auditing a random sample of them.</li>
</ul>`,
      code: [
        { t: "The simulation behind the threshold table (from samples_and_sim.py, OCR + LLM pipeline only; simulation with assumed error rates, real output)", lang: "Python", src: String.raw`import random

# SIMULATION with ASSUMED error rates (not measured on any model): 400 invoices, 7 fields each.
random.seed(11)
ERR = dict(vendor=0.01, vendor_gstin=0.07, invoice_number=0.03, invoice_date=0.04,
           po_number=0.03, total=0.02, line_qty=0.05)          # the OCR + LLM pipeline
CATCH = dict(vendor_gstin=0.97, line_qty=0.95, po_number=0.90, total=0.85)  # validator hit rates

def simulate(n=400):
    docs = []
    for _ in range(n):
        fields = {}
        for f, p in ERR.items():
            wrong = random.random() < p
            # right answers: confidence around 0.95; wrong ones around 0.80, overlapping
            conf = min(0.999, max(0.05, random.gauss(0.95, 0.04) if not wrong else random.gauss(0.80, 0.12)))
            caught = wrong and f in CATCH and random.random() < CATCH[f]   # did a lesson-8 rule fire?
            fields[f] = dict(wrong=wrong, conf=round(conf, 3), caught=caught)
        docs.append(fields)
    return docs

def evaluate(docs, thr):
    review = auto = auto_wrong = 0
    for d in docs:
        if any(v["conf"] < thr or v["caught"] for v in d.values()):
            review += 1                                    # a person looks at it
        else:
            auto += 1                                      # straight through to the ERP
            auto_wrong += any(v["wrong"] for v in d.values())
    return dict(review_pct=round(100 * review / len(docs), 1),
                straight_through_pct=round(100 * auto / len(docs), 1),
                wrong_in_auto=auto_wrong, wrong_in_auto_pct=round(100 * auto_wrong / max(auto, 1), 2))

docs = simulate()
print("docs with any wrong field:", sum(any(v["wrong"] for v in d.values()) for d in docs))
for thr in (0.0, 0.80, 0.85, 0.90):
    print(f"conf<{thr}", evaluate(docs, thr))
no_rules = [{k: dict(v, caught=False) for k, v in d.items()} for d in docs]
print("conf<0.85, no validators", evaluate(no_rules, 0.85))

# Real output (of the simulation):
# docs with any wrong field: 87
# conf<0.0 {'review_pct': 14.5, 'straight_through_pct': 85.5, 'wrong_in_auto': 29, 'wrong_in_auto_pct': 8.48}
# conf<0.8 {'review_pct': 18.2, 'straight_through_pct': 81.8, 'wrong_in_auto': 14, 'wrong_in_auto_pct': 4.28}
# conf<0.85 {'review_pct': 23.8, 'straight_through_pct': 76.2, 'wrong_in_auto': 8, 'wrong_in_auto_pct': 2.62}
# conf<0.9 {'review_pct': 64.8, 'straight_through_pct': 35.2, 'wrong_in_auto': 1, 'wrong_in_auto_pct': 0.71}
# conf<0.85, no validators {'review_pct': 19.8, 'straight_through_pct': 80.2, 'wrong_in_auto': 24, 'wrong_in_auto_pct': 7.48}` },
        { t: "Rules and agreement as confidence signals on the two sample extractions (validate() from samples_and_sim.py; sample outputs, no model was run; the checks are real code)", lang: "Python", src: String.raw`import json, re

S = json.load(open("facts_sample.json"))     # SAMPLE outputs, written by hand; no model was run
CH = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
def gstin_ok(g):
    if not re.fullmatch(r"\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]", g): return False
    t = 0
    for i, ch in enumerate(g[:14]):
        v = CH.index(ch) * (1 if i % 2 == 0 else 2); t += v // 36 + v % 36
    return CH[(36 - t % 36) % 36] == g[14]
PO_REGISTER = {"RFC-PO-7781", "RFC-PO-7790", "RFC-PO-7795", "RFC-PO-7802"}

def validate(p):
    errs = []
    if not gstin_ok(p["vendor_gstin"]): errs.append("vendor_gstin fails checksum")
    for x in p["line_items"]:
        if abs(x["qty"] * x["unit_price"] - x["amount"]) > 0.5:
            errs.append(f"line '{x['description']}': {x['qty']} x {x['unit_price']} != {x['amount']}")
    if p["po_number"] not in PO_REGISTER: errs.append(f"po_number {p['po_number']} not in PO register")
    return errs

a, b = S["llm_from_ocr_sample"], S["vlm_sample"]
print("OCR+LLM:", validate(a))
print("VLM:    ", validate(b))
# a second confidence signal: where do the two extractors disagree?
diff = [k for k in a if k != "line_items" and a[k] != b[k]]
diff += [f"line {i+1} qty" for i, (x, y) in enumerate(zip(a["line_items"], b["line_items"])) if x["qty"] != y["qty"]]
print("disagree on:", diff)

# Real output (computed on the sample data):
# OCR+LLM: ['vendor_gstin fails checksum', "line 'Bottled water 500 ml': 1.5 x 12.0 != 18000.0"]
# VLM:     ['po_number RFC-PO-7718 not in PO register']
# disagree on: ['vendor_gstin', 'po_number', 'line 4 qty']` }
      ],
      prod: `<p><b>Earn straight-through processing; do not switch it on.</b> Start with 100% review while the system runs in <b>shadow mode</b> (it extracts and decides, but people still key every invoice, and you compare). When the numbers look like the 0.85 row, open the gate, first for high-volume vendors with clean history. Keep some documents always in review: new vendors, amounts above a limit finance sets, credit notes.</p>
<ul>
<li><b>The feedback loop.</b> Each correction event (field, old value, new value) is labelled data for free. Add model errors to the golden test set (lesson 10), recalibrate confidence monthly, and turn repeated corrections into rules or vendor-specific instructions. Track how often a reviewer simply confirms the model's value: if it is nearly always, the threshold for that field is too strict.</li>
<li><b>Monitor</b> the STP rate, review queue size and age, escape rate from the random audit, and average confidence per vendor. A vendor whose confidence drops overnight changed its template.</li>
<li><b>Failure modes.</b> A confidently wrong model passes the gate; only rules and audits catch it. A reviewer who clicks "confirm" on everything turns review into theatre; seed the queue with known errors and measure catch rate.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "Each field gets a confidence from OCR scores, token probabilities or agreement between two extractors, and the lesson-8 rules act as hard signals. A document goes to review if any field is under threshold or any rule fails. In a simulation with assumed error rates on 400 invoices, 0.85 plus rules gave 76.2% straight-through with 2.62% of auto-posted invoices still wrong; without rules the escapes tripled. I report STP next to the escape rate from a random audit, and every reviewer correction flows back into the test set and calibration."</div>
<p><b>Next:</b> every number in this lesson depends on knowing what "right" is. Lesson 10 builds the golden set and the scoring that produce those numbers.</p>`,
      quiz: [
        { q: "Raising the threshold from 0.85 to 0.90 in the simulation cuts wrong auto-posted invoices from 8 to 1 but sends 64.8% to review. Why does review explode?", o: ["The simulation has a bug", "With 7 fields per invoice, the chance that at least one correct field dips under 0.90 is about 54%, so most good invoices get flagged", "Higher thresholds make the extractor less accurate", "Rules fire more often at higher thresholds"], a: 1, why: "A document-level gate is an OR over fields. A small per-field flag rate (about 10.6% for correct fields under 0.90) compounds: 1 − 0.894^7 ≈ 54%." },
        { q: "The sample VLM confidently returned PO number RFC-PO-7718 (truth RFC-PO-7781). Which signal catches it?", o: ["Its low OCR confidence", "Nothing can catch it", "The PO register rule: RFC-PO-7718 does not exist; also disagreement with the OCR + LLM output", "Raising the threshold to 0.99"], a: 2, why: "A confident invention can score high. Rules against master data and agreement between two extractors catch errors that confidence misses." },
        { q: "A team reports 92% STP and nothing else. What is the most important missing number?", o: ["The model's parameter count", "The escape rate: how many auto-posted documents were wrong, measured by auditing a random sample", "The average page count", "The OCR engine's name"], a: 1, why: "STP can be raised to 100% by sending nothing to review. It only means something next to how many errors went straight into the ERP." }
      ]
    },
{
      t: "Evaluating document extraction: golden sets, field scores and regressions",
      zero: `<p>Every number in the last lesson depended on knowing which fields were right. Here is how you know. On the left, the <b>golden record</b> for the Kestrel invoice: the true values, typed and checked by a person (<code>corpus/truth.json</code>). On the right, two <b>sample outputs (no model was run)</b>: one from OCR + LLM, one from a vision-language model (VLM) reading the page image. The scores are a <b>real computation on the sample data</b>.</p>
<div class="tbl"><table><thead><tr><th>Field</th><th>Golden</th><th>OCR + LLM (sample)</th><th>VLM (sample)</th></tr></thead><tbody>
<tr><td>vendor_gstin</td><td><code>27AAKCK4821Q1ZW</code></td><td><code>27AAKCK4B21Q1ZW</code> ✗</td><td>✓</td></tr>
<tr><td>po_number</td><td><code>RFC-PO-7781</code></td><td>✓</td><td><code>RFC-PO-7718</code> ✗</td></tr>
<tr><td>line 4 qty</td><td>1500</td><td>1.5 ✗</td><td>✓</td></tr>
<tr><td><b>Header fields</b></td><td>9</td><td><b>8/9</b></td><td><b>8/9</b></td></tr>
<tr><td><b>Line items</b></td><td>5</td><td><b>4/5</b></td><td><b>5/5</b></td></tr>
</tbody></table></div>
<p>Both extractors score 8/9 on the header, but they fail on different fields. And neither produced a fully correct invoice, which is what accounts payable actually needs.</p>
<p>A <b>golden set</b> is a fixed collection of real documents with checked true values for every field. Evaluating extraction means running your pipeline over the golden set and scoring each field with the right comparison, then adding the scores up per field, per line, per document and per kind of document. Do this on every change, and you can say whether a new prompt, model or parser made things better or worse.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 392" role="img" aria-label="Scoring the sample OCR plus LLM output against the golden Kestrel record field by field, then document level, slices by layout and a CI gate"><g data-s="1"><text class="t-s" x="16" y="30">field</text><text class="t-s" x="104" y="30">golden truth</text><use href="#i-doc" x="236" y="14" width="22" height="22" class="ico-ok"/><text class="t-b" x="16" y="62">vendor</text><text class="t-m" x="104" y="62">Kestrel Catering Pvt Ltd</text><text class="t-b" x="16" y="86">GSTIN</text><text class="t-m" x="104" y="86">27AAKCK4821Q1ZW</text><text class="t-b" x="16" y="110">invoice no</text><text class="t-m" x="104" y="110">KCPL/24-25/1043</text><text class="t-b" x="16" y="134">date</text><text class="t-m" x="104" y="134">14/09/2026</text><text class="t-b" x="16" y="158">PO</text><text class="t-m" x="104" y="158">RFC-PO-7781</text><text class="t-b" x="16" y="182">total</text><text class="t-m" x="104" y="182">143370.0</text><text class="t-b" x="16" y="206">line 4 qty</text><text class="t-m" x="104" y="206">1500</text></g><g data-s="2"><text class="t-s" x="290" y="30">sample OCR + LLM</text><text class="t-m" x="290" y="62">Kestrel Catering Pvt Ltd</text><rect class="n-warn" x="284" y="72" width="116" height="20" rx="4"/><text class="t-m" x="290" y="86">27AAKCK4B21Q1ZW</text><text class="t-m" x="290" y="110">KCPL/24-25/1043</text><text class="t-m" x="290" y="134">14/09/2026</text><text class="t-m" x="290" y="158">RFC-PO-7781</text><text class="t-m" x="290" y="182">143370.0</text><rect class="n-warn" x="284" y="192" width="40" height="20" rx="4"/><text class="t-m" x="290" y="206">1.5</text></g><g data-s="3"><text class="t-s" x="476" y="30" text-anchor="middle">exact</text><use href="#i-check" x="466" y="49" width="18" height="18" class="ico-ok"/><use href="#i-cross" x="466" y="73" width="18" height="18" class="ico-warn"/><use href="#i-check" x="466" y="97" width="18" height="18" class="ico-ok"/><use href="#i-check" x="466" y="121" width="18" height="18" class="ico-ok"/><use href="#i-check" x="466" y="145" width="18" height="18" class="ico-ok"/><use href="#i-check" x="466" y="169" width="18" height="18" class="ico-ok"/><text class="t-n" x="16" y="234" text-anchor="start">header 8/9</text><text class="t-s" x="104" y="234">(+ subtotal, CGST, SGST all correct)</text></g><g data-s="4"><text class="t-s" x="522" y="62">normalise first:</text><text class="t-s" x="522" y="78">lower-case, trim spaces,</text><text class="t-s" x="522" y="94">numbers as numbers</text><text class="t-s" x="522" y="114">"KESTREL CATERING</text><text class="t-s" x="522" y="130">PVT LTD" = truth</text></g><g data-s="5"><text class="t-s" x="610" y="160" text-anchor="middle">ANLS (fuzzy)</text><text class="t-n" x="610" y="182" text-anchor="middle">GSTIN 0.933</text><text class="t-n" x="610" y="200" text-anchor="middle">VLM PO 0.818</text><text class="t-s" x="610" y="218" text-anchor="middle">credit for a wrong ID!</text></g><g data-s="6"><use href="#i-cross" x="466" y="193" width="18" height="18" class="ico-warn"/><text class="t-n" x="350" y="234" text-anchor="start">lines 4/5</text><text class="t-s" x="430" y="234">matched by position</text></g><g data-s="7"><rect class="n-warn" x="16" y="258" width="220" height="112" rx="8"/><text class="t-b" x="28" y="280">Document level</text><text class="t-n" x="28" y="302" text-anchor="start">Kestrel: not perfect</text><text class="t-s" x="28" y="324">400 docs (simulation, assumed rates):</text><text class="t-s" x="28" y="340">fields 92.8–99.5% right</text><text class="t-s" x="28" y="356">but only 78.2% docs all right</text></g><g data-s="8"><rect class="n" x="250" y="258" width="220" height="112" rx="8"/><text class="t-b" x="262" y="280">Slice by layout (real)</text><text class="t-m" x="262" y="304">ruled Kestrel  1 table</text><text class="t-m" x="262" y="326">unruled Ashby  0 tables</text><text class="t-m" x="262" y="348">2-page Hillford 32/32</text></g><g data-s="9"><rect class="n-ok" x="484" y="258" width="220" height="112" rx="8"/><use href="#i-gear" x="494" y="266" width="28" height="28" class="ico-ok"/><text class="t-b" x="530" y="286">CI gate</text><text class="t-s" x="496" y="314">on every prompt, model or</text><text class="t-s" x="496" y="330">parser change: re-score the</text><text class="t-s" x="496" y="346">golden set, fail the build if</text><text class="t-s" x="496" y="362">a field drops below its bar</text></g></svg>`,
        steps: [
          "The golden record for Kestrel invoice 1043, typed and checked by a person. Seven of its fields are shown; it has nine header fields and five line items.",
          "The sample OCR + LLM output (no model was run) next to it. Two values differ: the GSTIN has B where the truth has 8, and line 4's quantity is 1.5 instead of 1500.",
          "Exact match, field by field: 8 of 9 header fields are right. The GSTIN is the only miss.",
          "Before comparing, normalise: lower-case, collapse spaces, turn amounts into numbers. Then \"KESTREL CATERING PVT LTD\" counts as equal to the truth instead of failing on capitals.",
          "ANLS, a fuzzy score from 0 to 1 based on edit distance, gives the wrong GSTIN 0.933 and the VLM's wrong PO number 0.818. Partial credit is fine for a description and wrong for an ID.",
          "Line items, matched by position: 4 of 5 are right. Line 4's quantity is wrong.",
          "Document level: one wrong field makes the invoice wrong. In the simulation with assumed error rates, fields are 92.8–99.5% right but only 78.2% of 400 invoices are fully right.",
          "Slice the results by layout. Real run of the table extractor: the ruled Kestrel table is found, the unruled Ashby table is missed (0 tables with the lines strategy), the two-page Hillford table gives all 32 rows.",
          "Run all of this in CI: every change to a prompt, model or parser re-scores the golden set and fails the build if any field drops below its bar."
        ],
        cap: "Scoring one extraction against its golden record: exact and fuzzy field scores, line items, the document-level view, slices by layout and a regression gate." },
      how: `<h4>1. Build the golden set</h4>
<p>Pick documents that cover your real mix: every major vendor, every layout (ruled, unruled, multi-page, scanned, receipt), and the hard cases you know about. Two people key every field independently; where they disagree, a third decides. Record empty fields as <code>null</code>, because "the invoice has no PO number" is a fact the extractor must get right too. Our corpus has 7 documents in <code>truth.json</code>; a working golden set has a few hundred. Keep a <b>dev</b> part for tuning prompts and a separate <b>test</b> part you only score, or you will tune to the test.</p>
<h4>2. Compare each field the right way</h4>
<div class="tbl"><table><thead><tr><th>Field type</th><th>Comparison</th><th>Example</th></tr></thead><tbody>
<tr><td>IDs: GSTIN, invoice no., PO</td><td>Exact, after trimming spaces</td><td><code>RFC-PO-7718</code> vs <code>RFC-PO-7781</code> = 0</td></tr>
<tr><td>Amounts</td><td>Parse to a number, compare to the paisa</td><td><code>"143,370.00"</code> = 143370.0</td></tr>
<tr><td>Dates</td><td>Parse to ISO (YYYY-MM-DD) with day-first, then exact</td><td><code>14/09/2026</code> = 2026-09-14</td></tr>
<tr><td>Free text: names, descriptions</td><td>Normalise, then fuzzy (ANLS) with a cut-off</td><td>capitals ignored: 1.0</td></tr>
</tbody></table></div>
<h4>3. Match line items before scoring them</h4>
<p>The course script compares line items <b>by position</b>: line 1 with line 1, and so on. If the extractor drops line 2, every later line shifts and scores wrong. Better: pair each predicted line with the most similar true line (by description, then amount), score each pair's qty, price and amount, and count unpaired lines as <b>missed</b> (in truth, not predicted) or <b>extra</b> (predicted, not in truth). This gives line-level precision and recall.</p>
<h4>4. Add up at four levels</h4>
<p>Report per-field accuracy, line-item accuracy, the share of fully correct documents, and all three per slice. The document level compounds. Multiply the simulated field accuracies: 0.995 × 0.928 × 0.955 × 0.972 × 0.978 × 0.978 × 0.950 ≈ 0.779, close to the 78.2% of documents the simulation found fully right (simulation with assumed error rates).</p>
<h4>5. Score the review gate too</h4>
<p>The lesson 9 gate is a yes/no classifier: "this document is wrong, send it to a person". From the simulation at threshold 0.85: 79 wrong documents sent to review (true positives), 16 correct ones sent anyway (false positives), 8 wrong ones auto-posted (false negatives), 297 correct ones auto-posted (true negatives). Enter those four numbers in the widget below to see precision 83.2% (79 ÷ 95) and recall 90.8% (79 ÷ 87).</p>`,
      widget: "metrics",
      deep: `<h4>ANLS, and when not to use it</h4>
<p><b>ANLS</b> (Average Normalised Levenshtein Similarity) comes from the DocVQA benchmark, where models answer questions about document images. The <b>Levenshtein distance</b> is the number of single-character edits (insert, delete, replace) that turn one string into the other.</p>
<div class="formula">similarity = 1 − edits ÷ length of the longer string;  score = similarity if ≥ 0.5, else 0</div>
<p>Real values on the samples: the GSTIN with one wrong character scores 0.933; <code>RFC-PO-7718</code> against <code>RFC-PO-7781</code> (two swapped digits) scores 0.818; the vendor in capitals scores 1.0 after lower-casing. For a description, 0.933 is "nearly right". For an ID, it is simply wrong: you would pay against the wrong PO. Use ANLS for free text and exact match for anything a system looks up.</p>
<h4>Precision and recall over fields</h4>
<p>Fields can be wrong in three ways: wrong value, missing value (truth has one, prediction is null) and invented value (truth is null, prediction has one). Accuracy blurs these. Count a correct non-null value as a true positive, an invented or wrong value as a false positive, and a missed or wrong value as a false negative; then field-level precision says "when it fills a field, how often is it right" and recall says "how many true values did it find". An extractor that guesses a PO number on every receipt scores well on recall and badly on precision, and the second matters more for payments.</p>
<h4>How sure is 78.2%?</h4>
<p>With n documents and a measured rate p, the standard error is √(p(1 − p) ÷ n). For p = 0.782 and n = 400: √(0.782 × 0.218 ÷ 400) ≈ 0.021, so a 95% interval is about ±4.1 points. A 2-point "improvement" on 400 documents is noise. AI Module 5 covers significance testing in full.</p>
<h4>What a senior interviewer probes</h4>
<ul>
<li><b>Label errors.</b> Golden sets contain mistakes. When a "failure" turns out to be a wrong label, fix the label and log it; measure agreement between the two keyers.</li>
<li><b>Slices hide in averages.</b> 95% overall can be 99% on ruled invoices and 70% on unruled ones. The real table-extraction run shows exactly this split: ruled found, unruled missed.</li>
<li><b>Business weight.</b> Weight fields by what an error costs. A wrong total is worse than a wrong HSN code.</li>
</ul>`,
      code: [
        { t: "Field scores and ANLS (from samples_and_sim.py; scoring is real code, the two predictions are sample outputs, no model was run)", lang: "Python", src: String.raw`import json, re
from rapidfuzz.distance import Levenshtein

K = json.load(open("corpus/truth.json"))["kestrel_inv_1043.pdf"]   # the golden record
S = json.load(open("facts_sample.json"))     # SAMPLE extractor outputs; no model was run
FIELDS = ["vendor", "vendor_gstin", "invoice_number", "invoice_date", "po_number",
          "subtotal", "cgst", "sgst", "total"]

def norm(v):                                  # normalise before comparing
    if isinstance(v, (int, float)): return round(float(v), 2)
    return re.sub(r"\s+", " ", str(v)).strip().lower()

def score(pred):
    fields = {f: norm(pred.get(f)) == norm(K.get(f)) for f in FIELDS}
    li_ok = sum(1 for a, b in zip(pred["line_items"], K["line_items"])     # by position
                if norm(a["qty"]) == norm(b["qty"]) and norm(a["amount"]) == norm(b["amount"]))
    return dict(header=f"{sum(fields.values())}/{len(FIELDS)}",
                wrong=[f for f, ok in fields.items() if not ok],
                lines=f"{li_ok}/{len(K['line_items'])}")

def anls(p, t):        # 1 - normalised edit distance; 0 if the strings are less than half alike
    s = 1 - Levenshtein.normalized_distance(norm(p), norm(t))
    return round(s if s >= 0.5 else 0.0, 3)

print("OCR+LLM", score(S["llm_from_ocr_sample"]))
print("VLM    ", score(S["vlm_sample"]))
print("ANLS po 7718 vs 7781 :", anls("RFC-PO-7718", "RFC-PO-7781"))
print("ANLS gstin B vs 8    :", anls("27AAKCK4B21Q1ZW", "27AAKCK4821Q1ZW"))
print("ANLS vendor in caps  :", anls("KESTREL CATERING PVT LTD", "Kestrel Catering Pvt Ltd"))

# Real output (computed on the sample data):
# OCR+LLM {'header': '8/9', 'wrong': ['vendor_gstin'], 'lines': '4/5'}
# VLM     {'header': '8/9', 'wrong': ['po_number'], 'lines': '5/5'}
# ANLS po 7718 vs 7781 : 0.818
# ANLS gstin B vs 8    : 0.933
# ANLS vendor in caps  : 1.0` },
        { t: "A slice by layout: the same table extractor on three layouts (from run_real.py; real run)", lang: "Python", src: String.raw`import json
import pdfplumber

truth = json.load(open("corpus/truth.json"))
def tables(path, page=0, strategy="lines"):
    with pdfplumber.open(path) as pdf:
        return pdf.pages[page].extract_tables({"vertical_strategy": strategy,
                                               "horizontal_strategy": strategy})

# Slice 1: ruled table (Kestrel)
k = tables("corpus/kestrel_inv_1043.pdf")
print("ruled    kestrel :", len(k), "table,", len(k[0]) - 1, "item rows")
# Slice 2: unruled table under a two-column header (Ashby)
print("unruled  ashby   : lines strategy", len(tables("corpus/ashby_inv_A-2291.pdf")), "tables")
t = tables("corpus/ashby_inv_A-2291.pdf", strategy="text")
print("                   text strategy row 3:", t[0][2][:3])
# Slice 3: one table across two pages (Hillford), repeated header dropped
p1 = tables("corpus/hillford_inv_HT-0388.pdf", 0)[0]
p2 = tables("corpus/hillford_inv_HT-0388.pdf", 1)[0]
items = (p1 + [r for r in p2 if r != p1[0]])[1:]
print("2-page   hillford:", len(items), "of", len(truth["hillford_inv_HT-0388.pdf"]["line_items"]),
      "rows; amounts sum", sum(float(r[4].replace(",", "")) for r in items))

# Real output:
# ruled    kestrel : 1 table, 5 item rows
# unruled  ashby   : lines strategy 0 tables
#                    text strategy row 3: ['Ashby Floo', 'dlights & Electricals', '']
# 2-page   hillford: 32 of 32 rows; amounts sum 502750.0` }
      ],
      prod: `<p><b>Make the golden set a living asset.</b> Every reviewer correction from lesson 9 that was a genuine extraction error is a candidate golden document. Add a few each week, especially from vendors and layouts where errors cluster. Retire nothing silently; if a label changes, record why.</p>
<ul>
<li><b>CI regression gate.</b> Store per-field bars (for example, the current accuracy minus a small margin you can justify from the interval above). On every change to the prompt, model version, OCR engine or parser, re-run the golden set and fail the build if any field or slice drops below its bar. Print a diff: which documents changed from right to wrong.</li>
<li><b>Version everything that touches output</b>: model name and version, prompt hash, schema version, OCR engine version, rule version. A score without its versions cannot be reproduced.</li>
<li><b>Cost.</b> Scoring is free; running the extractor over the golden set is not. Cache extraction results by (document hash, pipeline version) so CI only re-runs what changed.</li>
<li><b>Production is not the golden set.</b> Add online signals: STP rate, review correction rate per field and per vendor, and the random audit of auto-posted documents. A drop there with a stable golden score means your traffic changed (a new vendor template), not your pipeline.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "I keep a golden set of a few hundred documents stratified by vendor and layout, double-keyed with nulls recorded. Each field gets its own comparator: exact for IDs, parsed numbers and ISO dates for amounts and dates, ANLS only for free text, because ANLS gives a wrong PO number 0.818. Line items are matched before scoring so one dropped line does not shift the rest. I report field, line, document and per-slice accuracy, because 92.8–99.5% per field can mean only 78% fully correct invoices, and the whole thing runs in CI on every prompt or model change."</div>
<p><b>Next:</b> so far each PDF held one document of a known type. Lesson 11 handles a real inbox: packets of mixed documents that must be classified, split and routed first.</p>`,
      quiz: [
        { q: "Your extractor returns RFC-PO-7718 for a true PO of RFC-PO-7781 and ANLS gives it 0.818. What should the evaluation report for this field?", o: ["0.818, since it is mostly right", "Wrong (0): a PO number is an ID that gets looked up, so it needs exact match", "1.0 after normalisation", "Skip the field"], a: 1, why: "Partial credit makes sense for free text. A PO number one swap away is a different PO; the business outcome is fully wrong." },
        { q: "Fields are 92.8–99.5% accurate, but only 78.2% of documents are fully right. How?", o: ["The scoring is broken", "Errors compound across fields: a document is right only if all of its fields are, and the product of the field accuracies is about 0.78", "Documents have fewer fields than expected", "Line items are not counted"], a: 1, why: "0.995 × 0.928 × 0.955 × 0.972 × 0.978 × 0.978 × 0.950 ≈ 0.779. Each field's small error rate adds up at the document level." },
        { q: "The extractor drops the second of five line items. Scoring by position reports 1/5 lines correct. What is the better method?", o: ["Score only the first line", "Match predicted lines to true lines by similarity first, then score each pair and count missed and extra lines", "Sort lines alphabetically", "Ignore line items"], a: 1, why: "Position-based scoring punishes every line after a gap. Matching first gives 4 correct pairs and 1 missed line, which is what really happened." }
      ]
    },
{
      t: "Classifying, splitting and routing documents",
      zero: `<p>In the last lesson, every PDF held exactly one invoice. Real inboxes are messier. Ashby emails a single file, <code>packet_RFC-PO-7802.pdf</code>, with three pages: a copy of Riverside FC's purchase order, their invoice, and the delivery challan signed at the stadium. Before any extraction, the pipeline must answer: what is each page, where does each document start and end, and where should it go? <b>Real run</b> of a few lines of keyword rules on the text layer:</p>
<div class="worked"><code>page 1: purchase_order  evidence='PURCHASE ORDER'</code><br><code>page 2: invoice         evidence='INVOICE'</code><br><code>page 3: delivery_note   evidence='DELIVERY CHALLAN'</code><br>3 of 3 pages match the true labels in <code>truth.json</code>.</div>
<p>A few lines of code, and they matter: because the challan was recognised as its own document and sent to the goods-receipt store, the three-way match from lesson 8 could compare 24 ordered, 24 invoiced and 22 delivered, and hold ₹37,000. Had the whole packet gone into invoice extraction, the challan's "22" would have been noise on page 3 of an invoice.</p>
<p>Three jobs happen here. <b>Classification</b> decides the type of each page (invoice, PO, delivery note, unknown). <b>Splitting</b> (also called segmentation) groups consecutive pages into separate documents. <b>Routing</b> sends each document to the pipeline, schema and queue for its type. A fourth job runs first of all: <b>deduplication</b>, so the same file is never processed twice.</p>`,
      fig: { svg: `<svg viewBox="0 0 720 480" role="img" aria-label="A three-page packet passes a duplicate gate, each page is classified by ordered keyword rules, pages are grouped into documents, routed to PO store, extraction and goods receipt, unknowns go to review, and the three-way match holds 37,000 rupees"><g data-s="1"><use href="#i-doc" x="16" y="14" width="40" height="40" class="ico"/><text class="t-b" x="62" y="32">packet_RFC-PO-7802.pdf</text><text class="t-n" x="62" y="50" text-anchor="start">3 pages, 1 email</text></g><g data-s="2"><path class="ar" d="M236 38 L286 38"/><rect class="n" x="290" y="14" width="210" height="50" rx="8"/><use href="#i-gear" x="298" y="24" width="28" height="28" class="ico"/><text class="t-b" x="336" y="34">Duplicate gate</text><text class="t-s" x="336" y="52">file hash not seen: new</text><text class="t-s" x="512" y="43">seen before → skip, log</text></g><g data-s="3"><path class="ar" d="M106 60 L106 92"/><rect class="n" x="16" y="96" width="180" height="60" rx="8"/><text class="t-b" x="26" y="120">PURCHASE ORDER</text><text class="t-m" x="26" y="142">RFC-PO-7802 · 24 lights</text><rect class="n" x="16" y="172" width="180" height="60" rx="8"/><text class="t-b" x="26" y="196">INVOICE</text><text class="t-m" x="26" y="218">A-2291 · 24 lights</text><rect class="n" x="16" y="248" width="180" height="60" rx="8"/><text class="t-b" x="26" y="272">DELIVERY CHALLAN</text><text class="t-m" x="26" y="294">DC-5521 · 22 lights</text></g><g data-s="4"><path class="ar" d="M200 126 L232 126"/><path class="ar" d="M200 202 L232 202"/><path class="ar" d="M200 278 L232 278"/><rect class="n-ai" x="236" y="96" width="180" height="212" rx="10"/><text class="t-l" x="326" y="124" text-anchor="middle">Rules, in order</text><text class="t-m" x="248" y="156">1 PURCHASE ORDER → PO</text><text class="t-m" x="248" y="182">2 DELIVERY CHALLAN → DN</text><text class="t-m" x="248" y="208">3 INVOICE → invoice</text><text class="t-m" x="248" y="234">else → unknown</text><text class="t-s" x="326" y="270" text-anchor="middle">first match wins</text><text class="t-s" x="326" y="286" text-anchor="middle">evidence is logged</text></g><g data-s="5"><path class="ar" d="M420 126 L442 126"/><path class="ar" d="M420 202 L442 202"/><path class="ar" d="M420 278 L442 278"/><rect class="n-ok" x="446" y="111" width="130" height="30" rx="6"/><text class="t-m" x="511" y="130" text-anchor="middle">purchase_order</text><rect class="n-ok" x="446" y="187" width="130" height="30" rx="6"/><text class="t-m" x="511" y="206" text-anchor="middle">invoice</text><rect class="n-ok" x="446" y="263" width="130" height="30" rx="6"/><text class="t-m" x="511" y="282" text-anchor="middle">delivery_note</text><text class="t-n" x="511" y="100" text-anchor="middle">3/3 = truth</text></g><g data-s="6"><rect class="n" x="16" y="330" width="400" height="72" rx="8"/><text class="t-b" x="28" y="352">Split: where does a document end?</text><text class="t-s" x="28" y="372">new doc when the type or document number changes</text><text class="t-s" x="28" y="390">Hillford: "Page 1 of 2", "Page 2 of 2" → one invoice</text></g><g data-s="7"><path class="ar" d="M580 126 L594 126"/><use href="#i-db" x="598" y="110" width="30" height="30" class="ico"/><text class="t-b" x="634" y="131">PO store</text><path class="ar" d="M580 202 L594 202"/><use href="#i-llm" x="598" y="186" width="30" height="30" class="ico-ai"/><text class="t-b" x="634" y="207">Extract</text><path class="ar" d="M580 278 L594 278"/><use href="#i-db" x="598" y="262" width="30" height="30" class="ico"/><text class="t-b" x="634" y="283">GRN</text></g><g data-s="8"><path class="ar" d="M418 300 L511 300 L511 326"/><rect class="n-fde" x="446" y="330" width="130" height="60" rx="8"/><use href="#i-person" x="454" y="340" width="32" height="32" class="ico-fde"/><text class="t-b" x="494" y="356">Review</text><text class="t-s" x="494" y="374">unknown type</text></g><g data-s="9"><path class="ar-d" d="M650 300 L650 416"/><rect class="n-warn" x="236" y="420" width="468" height="48" rx="8"/><use href="#i-cross" x="246" y="432" width="24" height="24" class="ico-warn"/><text class="t-b" x="280" y="440">Three-way match: PO 24 · invoice 24 · challan 22</text><text class="t-s" x="280" y="458">2 × 18,500 = ₹37,000 held (lesson 8)</text></g></svg>`,
        steps: [
          "One email, one file: packet_RFC-PO-7802.pdf with 3 pages from Ashby Floodlights.",
          "Deduplication first. The file's hash (a fingerprint of its exact bytes) has not been seen, so it continues. A second copy of the same email would stop here.",
          "The three pages, with the text layer of each. Their headings say what they are, and the floodlight quantities are 24, 24 and 22.",
          "Keyword rules run in a fixed order and the first match wins. The most specific phrases come first; plain \"INVOICE\" comes last. The rule that fired is saved as evidence.",
          "Real run: purchase_order, invoice, delivery_note. All 3 match the true labels.",
          "Splitting turns page labels into documents. Here each page is its own document because the type changes. In the Hillford invoice the footers \"Page 1 of 2\" and \"Page 2 of 2\" keep two pages together as one invoice.",
          "Routing: the PO goes to the PO store, the invoice to extraction (lessons 1 to 7), the delivery challan to the goods receipt note (GRN) store, the record of what physically arrived.",
          "A page that matches no rule is labelled unknown and goes to a person, never into the invoice pipeline by default.",
          "With all three documents in their stores, the three-way match runs: 24 ordered, 24 invoiced, 22 delivered. ₹37,000 is held."
        ],
        cap: "Real run on the packet: a duplicate gate, ordered keyword rules that label all 3 pages correctly, splitting, routing to three stores, and the three-way match that only works because the pages were separated." },
      how: `<h4>1. Deduplicate before anything else</h4>
<p>Compute a <b>hash</b> of the file bytes (SHA-256 gives a 64-character fingerprint; identical files give identical hashes). If it has been seen, stop. This makes reprocessing safe: the same email delivered twice, or a retry after a crash, does no extra work. Content duplicates (the same invoice scanned twice) have different bytes and are caught later by the business key from lesson 8.</p>
<h4>2. Classify each page</h4>
<p>Classify pages, not files, because a file can hold several documents. The course rules check <code>PURCHASE ORDER</code>, then <code>DELIVERY CHALLAN|DELIVERY NOTE</code>, then <code>INVOICE</code>. Order matters: the most specific phrase goes first, so a page that mentions an invoice in passing is not mislabelled. Real run: 3 of 3 correct.</p>
<h4>3. Split into documents</h4>
<p>Start a new document when the page type changes, when the document number changes, or when a page says "Page 1 of N". Real run on Hillford: the footer lines are <code>Invoice HT/0388 Page 1 of 2</code> and <code>Page 2 of 2</code>, so both pages form one invoice of 32 lines, not two invoices.</p>
<h4>4. Route, and handle unknowns</h4>
<p>Each type maps to a schema, a pipeline and a queue: invoice → extraction and validation; PO → PO store; delivery note → GRN store; anything unknown → a person. Count unknowns; a rising count means a new document type has started arriving.</p>
<h4>The classifier options</h4>
<div class="tbl"><table><thead><tr><th>Technique</th><th>What it does</th><th>Use when</th></tr></thead><tbody>
<tr><td>Keyword rules</td><td>Regex on the page text (the real run above)</td><td>Few types, digital PDFs, clear headings</td></tr>
<tr><td>Template fingerprint</td><td>Matches the positions of fixed words to a known vendor layout or form version</td><td>The same vendors send the same layout every month</td></tr>
<tr><td>Text classifier</td><td>TF-IDF word weights + logistic regression, trained on labelled pages</td><td>Hundreds of labelled pages per type, cheap CPU inference</td></tr>
<tr><td>Embeddings</td><td>Embed the page text (AI Module 4), pick the nearest labelled example</td><td>Many types, few labels, mixed languages</td></tr>
<tr><td>Layout / image model</td><td>Classifies from pixels plus text and positions (lesson 4)</td><td>Scans with no text layer, look-alike types</td></tr>
<tr><td>VLM, zero-shot</td><td>Page image + list of allowed labels, including "unknown"</td><td>New types with no training data; low volume</td></tr>
</tbody></table></div>
<p>A <b>sample output (no model was run)</b> of the VLM option on page 3: <code>{"page": 3, "type": "delivery_note", "evidence": "heading DELIVERY CHALLAN, column Qty delivered"}</code>. Ask for evidence so the label can be checked.</p>`,
      deep: `<h4>Splitting is sequence labelling</h4>
<p>Treat the packet as a sequence of pages and label each one <b>start</b> (first page of a new document) or <b>continue</b>, plus its type. Signals for "continue": the same document number, "Page 2 of N", a table that carries on with the same column header, the same vendor header and footer. The repetition trick from lesson 2 helps, with one trap visible in the real Hillford run: after masking digits, the data row <code>Pitch maintenance, week # …</code> also "repeats" on both pages, so it looks like page furniture although it is content. Use repetition as a hint, never as the only rule.</p>
<p>Evaluate splitting at two levels: page accuracy (was each page labelled right?) and <b>document exactness</b> (was every document cut at exactly the right pages?). One misplaced boundary can leave page accuracy at 2 of 3 while producing two broken documents.</p>
<h4>Look-alike types are the dangerous ones</h4>
<p>A <b>credit note</b> (the supplier reduces what you owe) looks almost exactly like an invoice. Route it as an invoice and you pay the supplier instead of reducing the bill. The same goes for proforma invoices (a quote that looks like a bill), quotations and statements of account. Give each its own label and its own rule, and check for the word before you check for "INVOICE".</p>
<h4>Unknown types are an open-set problem</h4>
<p>A classifier trained on four types will put every page into one of the four, even a cricket-ground lease. <b>Open-set</b> classification means allowing "none of these". With embeddings, reject when the nearest labelled example is further than a distance you tune on held-out pages. With a VLM, include "unknown" in the allowed labels and treat low confidence as unknown. With rules, "no rule fired" already is unknown.</p>
<h4>Duplicates at four levels</h4>
<div class="tbl"><table><thead><tr><th>Level</th><th>Key</th><th>Catches</th></tr></thead><tbody>
<tr><td>Exact file</td><td>SHA-256 of bytes</td><td>Same email twice, retries</td></tr>
<tr><td>Same text</td><td>Hash of normalised extracted text</td><td>Re-saved or re-exported PDF</td></tr>
<tr><td>Same image</td><td>Perceptual hash (a fingerprint that survives noise and resizing)</td><td>The same paper scanned twice</td></tr>
<tr><td>Same business document</td><td>Supplier GSTIN + invoice number</td><td>Re-sent invoice in a new format</td></tr>
</tbody></table></div>
<p>Kestrel 1043 and 1057 share their first three lines yet differ in number, date and PO: none of the four keys fire, correctly.</p>`,
      code: [
        { t: "Page classification by ordered keyword rules (from run_real.py; real run on the packet)", lang: "Python", src: String.raw`import re
import pdfplumber

# Checked in this order; the first rule that matches wins. No match -> "unknown".
RULES = [("purchase_order", r"\bPURCHASE ORDER\b"),
         ("delivery_note",  r"\bDELIVERY CHALLAN\b|\bDELIVERY NOTE\b"),
         ("invoice",        r"\bINVOICE\b")]

def classify(text):
    for name, rx in RULES:
        m = re.search(rx, text)
        if m:
            return name, m.group(0)
    return "unknown", None

with pdfplumber.open("corpus/packet_RFC-PO-7802.pdf") as pdf:
    for i, pg in enumerate(pdf.pages, 1):
        text = pg.extract_text()
        label, evidence = classify(text)
        print(f"page {i}: {label:15} evidence={evidence!r:20} next line={text.splitlines()[1][:40]!r}")

# Real output:
# page 1: purchase_order  evidence='PURCHASE ORDER'     next line='PO RFC-PO-7802 issued by Riverside Footb'
# page 2: invoice         evidence='INVOICE'            next line='Inv. # A-2291 Dated 03 Oct 2026 Your ord'
# page 3: delivery_note   evidence='DELIVERY CHALLAN'   next line='Challan DC-5521 Date 01 Oct 2026 Against'` },
        { t: "Split signals: repeated page furniture and 'Page N of M' footers (from run_real.py; real run on the 2-page Hillford invoice)", lang: "Python", src: String.raw`import re
import pdfplumber

# Lines that repeat on every page (numbers masked) are page furniture: headers, footers,
# repeated table headers. A "Page N of M" footer also tells the splitter where a document ends.
with pdfplumber.open("corpus/hillford_inv_HT-0388.pdf") as pdf:
    pages = [pg.extract_text().splitlines() for pg in pdf.pages]
mask = lambda s: re.sub(r"\d+", "#", s.strip())
common = set(map(mask, pages[0])) & set(map(mask, pages[1]))
print("lines per page:", [len(p) for p in pages])
for line in sorted(common):
    print("  on every page:", line)
footer = [l for p in pages for l in p if re.search(r"Page \d+ of \d+", l)]
print("page footers:", footer)

# Real output:
# lines per page: [33, 13]
#   on every page: # Guindy Estate, Chennai # | GSTIN #AAHFH#K#ZK
#   on every page: Hillford Turf Services LLP
#   on every page: Hillford Turf Services LLP - Invoice HT/# Page # of #
#   on every page: Pitch maintenance, week # # # #,#.# #,#.#
#   on every page: Service SAC Qty Rate Amount
# page footers: ['Hillford Turf Services LLP - Invoice HT/0388 Page 1 of 2', 'Hillford Turf Services LLP - Invoice HT/0388 Page 2 of 2']` }
      ],
      prod: `<p><b>Build a cascade:</b> free classifiers first, expensive ones on what is left. Keyword rules and template fingerprints cost nothing per page. A VLM classifier reads the page as an image: at 100 dpi an A4 page is about 1,260 image tokens (lesson 6's arithmetic), so labelling this 3-page packet that way costs 3 × 1,260 = 3,780 input tokens before any extraction. Send a page to the VLM only when no rule fires or two rules disagree.</p>
<ul>
<li><b>Keep the original.</b> Store the packet once, by hash, and store each document as a page range of it (packet hash, pages 3–3, type, rule version). A fixed split is a re-cut, not a re-upload, and auditors can always see the source page.</li>
<li><b>Misroutes are silent.</b> A challan sent to invoice extraction usually produces a record that fails the schema or the rules (no total, no tax). Feed those failures back as "possible misroute" signals instead of only as extraction errors.</li>
<li><b>Monitor</b> the unknown rate, volume per type per vendor, and reviewer corrections to labels and splits. A vendor whose pages suddenly become unknown has changed its headings.</li>
<li><b>Idempotency.</b> The file hash is the idempotency key for the whole run: the same packet in, the same documents out, never posted twice.</li>
</ul>
<div class="say"><b>Say it in an interview:</b> "Before extraction I deduplicate by file hash, classify every page, split pages into documents and route each one by type. I start with ordered keyword rules, most specific first, because they are free and explainable; on our sample packet they labelled the PO, invoice and delivery challan correctly, which is what let the three-way match catch 22 delivered against 24 billed. Splits use document numbers and 'Page N of M' footers. Unknown pages go to a person, credit notes get their own label so they are never paid as invoices, and a VLM only sees the pages rules cannot place."</div>
<p><b>Next:</b> lesson 12 looks at what the text layer cannot see at all: ticked checkboxes, handwriting and signatures on the supplier onboarding form, and how to handle the personal data on it.</p>`,
      quiz: [
        { q: "Why are the keyword rules checked in a fixed order, with plain INVOICE last?", o: ["Regex is faster that way", "A page can contain more than one keyword; putting the most specific phrases first stops a credit note or challan that mentions an invoice from being labelled as one", "INVOICE pages are rarer", "Order does not matter"], a: 1, why: "First match wins. Generic words appear on many document types, so specific labels must get the first chance, and the rule that fired is logged as evidence." },
        { q: "A credit note is routed into the invoice pipeline. What is the business risk?", o: ["Slightly slower processing", "It is extracted and paid like an invoice, so you pay the supplier instead of reducing what you owe", "Nothing; amounts are the same", "The OCR fails"], a: 1, why: "Look-alike types are the costly misroutes. Give credit notes their own label and check for them before the generic invoice rule." },
        { q: "The same invoice is scanned twice on different days. Which duplicate check catches it?", o: ["SHA-256 of the file bytes", "The business key (supplier GSTIN + invoice number), or a perceptual hash of the page image", "Page count", "File name"], a: 1, why: "Two scans never have identical bytes, so the file hash differs. Content-level keys survive rescanning." }
      ]
    },
{
      t: "Forms, checkboxes, handwriting, signatures and PII",
      zero: `<p>In lesson 11 you split a packet into a purchase order, an invoice and a delivery note. Before Riverside FC can pay Ashby at all, Ashby has to be set up as a supplier, and that starts with this one-page form: <code>onboarding_form_ashby.pdf</code>. It has five typed fields, a row of four category checkboxes with <b>Electrical</b> ticked, an MSME question (MSME means a registered micro, small or medium enterprise) with <b>No</b> ticked, a signature "R. Menon" and a date "21/10/26" written in a handwriting-style font.</p>
<p>Here is what the text layer gives you for the two checkbox rows (real run, pdfplumber):</p>
<pre class="snip">Supplier category: Catering Electrical Ground services Security
MSME registered: Yes No
tick character in text layer? False</pre>
<p>Every option is there, and nothing says which one was chosen. The tick is not text. It is two short drawn lines. Reading the drawing instead (real run):</p>
<pre class="snip">box x0=266 top=252  strokes inside=2  ticked=True  label=Electrical
box x0=266 top=292  strokes inside=2  ticked=True  label=No</pre>
<p>The same form also carries personal and tax data. A regular-expression pass found and masked one GSTIN, one PAN, one email and one IFSC code (real run): <code>GSTIN: 29AFAPA7712M1ZF</code> became <code>GSTIN: [GSTIN]</code>.</p>
<div class="callout key"><b>The whole idea:</b> on a form, the meaning lives in marks (ticks, ink, signatures), not in words. You read the marks with geometry or pixels, you check the result with rules, and you protect the personal data before anything else sees it.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 480" role="img" aria-label="The Ashby onboarding form: text layer misses ticks, vector strokes find them, handwriting and signature, PII redaction, final record"><text class="t-s" x="20" y="22">onboarding_form_ashby.pdf, page 1 (real PDF, real runs)</text><g data-s="1"><text class="t" x="20" y="72">Category</text><rect class="n" x="120" y="60" width="14" height="14" rx="2"/><text class="t" x="142" y="72">Catering</text><rect class="n" x="230" y="60" width="14" height="14" rx="2"/><path class="ln" stroke-width="2.5" d="M233 67 L237 71 L243 61"/><text class="t-b" x="252" y="72">Electrical</text><rect class="n" x="350" y="60" width="14" height="14" rx="2"/><text class="t" x="372" y="72">Ground services</text><rect class="n" x="500" y="60" width="14" height="14" rx="2"/><text class="t" x="522" y="72">Security</text><text class="t" x="20" y="110">MSME</text><rect class="n" x="120" y="98" width="14" height="14" rx="2"/><text class="t" x="142" y="110">Yes</text><rect class="n" x="230" y="98" width="14" height="14" rx="2"/><path class="ln" stroke-width="2.5" d="M233 105 L237 109 L243 99"/><text class="t-b" x="252" y="110">No</text><use href="#i-doc" x="640" y="52" width="44" height="44" class="ico"/><text class="t-s" x="662" y="112" text-anchor="middle">6 boxes</text></g><g data-s="2"><rect class="n-warn" x="20" y="138" width="330" height="72" rx="8"/><text class="t-b" x="185" y="160" text-anchor="middle">Text layer</text><text class="t-m" x="185" y="181" text-anchor="middle">Catering Electrical Ground services Security</text><text class="t-n" x="185" y="200" text-anchor="middle">tick in text? False</text></g><g data-s="3"><rect class="n-ai" x="380" y="138" width="320" height="72" rx="8"/><text class="t-b" x="540" y="160" text-anchor="middle">Vector shapes</text><text class="t-m" x="540" y="181" text-anchor="middle">rects 10–13 pt wide = checkboxes</text><text class="t-n" x="540" y="200" text-anchor="middle">6 boxes · 9 line segments</text></g><g data-s="4"><text class="t-n" x="127" y="54" text-anchor="middle">0</text><text class="t-n" x="237" y="54" text-anchor="middle">2</text><text class="t-n" x="357" y="54" text-anchor="middle">0</text><text class="t-n" x="507" y="54" text-anchor="middle">0</text><text class="t-n" x="127" y="92" text-anchor="middle">0</text><text class="t-n" x="237" y="92" text-anchor="middle">2</text><path class="ar" d="M540 214 L540 226"/><rect class="n-ok" x="20" y="230" width="680" height="34" rx="8"/><text class="t-b" x="360" y="252" text-anchor="middle">2 strokes inside a box = ticked  →  category = Electrical · msme = false</text></g><g data-s="5"><rect class="n" x="20" y="284" width="330" height="64" rx="8"/><text class="t-b" x="185" y="306" text-anchor="middle">Handwritten date</text><text class="t-m" x="185" y="324" text-anchor="middle">"21/10/26" (Times-Italic font)</text><text class="t-n" x="185" y="341" text-anchor="middle">→ 2026-10-21, both orders agree</text></g><g data-s="6"><rect class="n-fde" x="380" y="284" width="320" height="64" rx="8"/><text class="t-b" x="540" y="306" text-anchor="middle">Signature "R. Menon"</text><text class="t-m" x="540" y="324" text-anchor="middle">present: yes · verified: no</text><text class="t-n" x="540" y="341" text-anchor="middle">verification → a person</text></g><g data-s="7"><rect class="n-warn" x="20" y="368" width="330" height="56" rx="8"/><text class="t-m" x="185" y="390" text-anchor="middle">29AFAPA7712M1ZF · AFAPA7712M</text><text class="t-n" x="185" y="410" text-anchor="middle">GSTIN 1 · PAN 1 · EMAIL 1 · IFSC 1</text><path class="ar" d="M354 396 L376 396"/><rect class="n-ok" x="380" y="368" width="320" height="56" rx="8"/><text class="t-m" x="540" y="390" text-anchor="middle">GSTIN: [GSTIN]  PAN: [PAN]</text><text class="t-m" x="540" y="410" text-anchor="middle">email: [EMAIL]  IFSC: [IFSC]</text></g><g data-s="8"><rect class="n-ok" x="20" y="440" width="680" height="32" rx="8"/><use href="#i-db" x="28" y="443" width="26" height="26" class="ico-ok"/><text class="t-m" x="375" y="461" text-anchor="middle">{category: "Electrical", msme: false, signed: true, date: "2026-10-21", pan: vault ref}</text></g></svg>`,
        steps: [
          "The real Ashby onboarding form: four category boxes with Electrical ticked, and an MSME question with No ticked. Six boxes in all.",
          "The text layer lists every option, 'Catering Electrical Ground services Security', and contains no tick character. Text extraction alone cannot answer 'which category?'.",
          "The PDF also stores drawn shapes. pdfplumber finds 6 rectangles 10 to 13 points wide (the checkboxes) and 9 line segments on the page.",
          "Count the line segments that fall inside each box: 0, 2, 0, 0 on the category row and 0, 2 on the MSME row. Two strokes make a tick, so category = Electrical and msme = false.",
          "The handwritten-style date '21/10/26' is a Times-Italic font in this digital PDF, so the text layer reads it. dateutil gives 2026-10-21 whether you read day-first or month-first, so it is not ambiguous.",
          "The signature 'R. Menon' is present. Present is not verified: checking that R. Menon really signed it needs a specimen or a person, not a parser.",
          "The text holds one GSTIN, one PAN, one email and one IFSC code. A regex pass masks each one. Note the PAN sits inside the GSTIN.",
          "The clean record: category, MSME flag, signed, ISO date. The raw PAN and bank details go to an encrypted vault and are referenced, not copied."
        ],
        cap: "One real form: the text layer misses the ticks, vector strokes find them, handwriting and signatures need care, and PII is masked before the record moves on." },
      how: `<h4>Step 1: check for real form fields first</h4>
<p>Some PDFs are <b>fillable forms</b>: the PDF itself stores named fields (the PDF standard calls this AcroForm), and a ticked box is stored as a value, not a drawing. If a supplier filled the form in a PDF viewer, <code>pypdf.PdfReader(path).get_fields()</code> returns every field with its value, for a checkbox typically <code>/Yes</code> or <code>/Off</code>. That is exact and costs nothing, so always try it first. Ashby's form has no such fields: the ticks were drawn, so we fall through to step 2.</p>
<h4>Step 2: read ticks from the vector drawing</h4>
<p>A digital PDF (lesson 2) stores lines and rectangles as well as text. pdfplumber exposes them as <code>page.rects</code> and <code>page.lines</code>, each with coordinates in points (1 point = 1/72 inch). The method, all real numbers from the run:</p>
<ol>
<li>Keep rectangles 10 to 13 points wide and tall: that size is a checkbox. Result: <b>6 boxes</b>.</li>
<li>Count line segments whose start point falls inside each box, with 1 point of slack sideways and 3 points vertically, because a tick often pokes out of the box. Result: 0, 2, 0, 0 and 0, 2.</li>
<li>Two or more strokes means ticked. The page has <b>9 line segments</b>: 5 are the underlines of the typed fields, 4 are the two ticks.</li>
<li>Attach each box to its label: the first word to the right on the same row. Result: Electrical and No.</li>
</ol>
<h4>Step 3: on a scan, count dark pixels instead</h4>
<p>A scan (lesson 3) has no vectors, only pixels. The standard method: locate the box (from a template, a layout parser, or by finding small squares), crop its inside with a margin so the border is excluded, binarise it, and measure the share of dark pixels. An empty box is near zero; a tick, cross or fill is clearly higher. Calibrate the cut-off on a few dozen known empty and ticked boxes from your own scanners rather than picking a number.</p>
<h4>Step 4: handwriting, dates and signatures</h4>
<p>Here the date and signature are a font, so the text layer reads them perfectly. On a real scan they are ink. Reading handwriting is called <b>ICR</b> (intelligent character recognition): OCR trained on handwriting. Classic engines do poorly on it; handwriting-trained models and vision-language models (lesson 6) do much better, but still need confidence checks. Parse the date with your locale rule (lesson 7): <code>21/10/26</code> gives 2026-10-21 either way, because 21 cannot be a month.</p>
<h4>Step 5: find and mask personal data</h4>
<div class="tbl"><table><thead><tr><th>Type</th><th>Pattern (shape)</th><th>Found</th><th>After</th></tr></thead><tbody>
<tr><td>GSTIN</td><td>2 digits, PAN, entity code, Z, check char</td><td>1</td><td><code>[GSTIN]</code></td></tr>
<tr><td>PAN</td><td>5 letters, 4 digits, 1 letter</td><td>1</td><td><code>[PAN]</code></td></tr>
<tr><td>Email</td><td>name@domain</td><td>1</td><td><code>[EMAIL]</code></td></tr>
<tr><td>IFSC</td><td>4 letters, 0, 6 characters</td><td>1</td><td><code>[IFSC]</code></td></tr>
<tr><td>Bank account</td><td>9 to 18 digits</td><td>0</td><td>(none on this form)</td></tr>
</tbody></table></div>
<p>All five rows are a real run on the form text. The record that moves on carries the category, MSME flag, date and a "signed" flag; the raw identifiers go to a protected store.</p>`,
      deep: `<h4>Checkbox edge cases an interviewer will raise</h4>
<ul>
<li><b>Crosses, fills and circles.</b> A cross is also two strokes; a filled box may be one filled rectangle rather than lines; a circled label has no stroke inside the box at all. Stroke counting handles ticks and crosses; pixel density handles fills; circles need a layout or vision model.</li>
<li><b>Label association.</b> "Nearest word to the right" works on this form, but look at the render: "Ground services" runs right up to the Security box. On a tighter layout the label of one box can be the left neighbour of the next. Use the gap between boxes, or a template per form version.</li>
<li><b>Group rules.</b> MSME is Yes or No: exactly one must be ticked. Both or neither is a validation failure that goes to review, the same idea as the business rules in lesson 8.</li>
<li><b>Corrections.</b> People tick, scribble out, and tick another box. Pixel density says both are "ticked". Two ticks in a single-choice group is the signal.</li>
</ul>
<h4>Signature: present, matching, or cryptographically signed</h4>
<div class="tbl"><table><thead><tr><th>Question</th><th>How</th><th>Who decides</th></tr></thead><tbody>
<tr><td>Is there a signature?</td><td>Ink in the signature region (pixels) or text/drawing in it (digital PDF)</td><td>Code</td></tr>
<tr><td>Does it look like the specimen on file?</td><td>Offline signature verification: compare the image with a reference signature</td><td>A person, possibly helped by a model</td></tr>
<tr><td>Was the file signed by a certificate holder?</td><td>A digital signature embedded in the PDF (in India, a Digital Signature Certificate), checked cryptographically</td><td>Code, exactly</td></tr>
</tbody></table></div>
<p>Most accounts-payable pipelines automate only the first row and route the rest to a person. Claiming "signature verified" from a presence check is the classic overstatement.</p>
<h4>KYC documents</h4>
<p>KYC (know your customer, here know your supplier) means collecting identity proof: a PAN card, a GST registration certificate, a cancelled cheque for bank details, sometimes Aadhaar for a sole proprietor. Each is a fixed layout with a known ID format, so extraction plus a format or checksum check (the GSTIN checksum from lesson 8) works well. Aadhaar rules restrict storing the full number; the usual practice is to keep only the last four digits (a "masked Aadhaar").</p>
<h4>PII traps in this exact data</h4>
<ul>
<li><b>Nested identifiers.</b> Ashby's GSTIN <code>29AFAPA7712M1ZF</code> contains its PAN <code>AFAPA7712M</code> as characters 3 to 12. Mask only PANs and the PAN still leaks through every GSTIN. The PAN regex does not fire inside the GSTIN because of the word boundary <code>&#92;b</code>, which is right, so order and boundaries matter.</li>
<li><b>Reading order.</b> The text layer puts "R. Menon" on the line <i>before</i> "Authorised signatory:" (real run), because the bigger italic text sits slightly higher. A rule like "the value after the label" fails; use coordinates (lesson 2).</li>
<li><b>Regex limits.</b> A 9 to 18 digit pattern also hits phone numbers and reference numbers. Production systems combine patterns, checksums and context words, or use a library such as Microsoft Presidio, and accept that masking is about recall: a missed PAN is worse than a masked order number.</li>
</ul>`,
      code: [{ t: "Ticked or not: count the strokes inside each checkbox (real run on the corpus form)", lang: "Python", src: String.raw`import sys
import pdfplumber

with pdfplumber.open(sys.argv[1]) as pdf:          # onboarding_form_ashby.pdf
    pg = pdf.pages[0]
    text = pg.extract_text()
    words = pg.extract_words()
    boxes = [r for r in pg.rects if 10 < r["width"] < 13 and 10 < r["height"] < 13]
    lines = pg.lines

for ln in text.splitlines():
    if ln.startswith(("Supplier category", "MSME")):
        print("text layer:", ln)
print("tick character in text layer?", "✓" in text)
print("boxes found:", len(boxes), "| line segments on page:", len(lines))

for b in boxes:
    inside = [l for l in lines
              if b["x0"] - 1 <= l["x0"] <= b["x1"] + 1 and b["top"] - 3 <= l["top"] <= b["bottom"] + 3]
    label = min((w for w in words if w["x0"] > b["x1"] and abs(w["top"] - b["top"]) < 6),
                key=lambda w: w["x0"])["text"]
    print(f"box x0={b['x0']:.0f} top={b['top']:.0f}  strokes inside={len(inside)}  "
          f"ticked={len(inside) >= 2}  label={label}")

# Real output:
# text layer: Supplier category: Catering Electrical Ground services Security
# text layer: MSME registered: Yes No
# tick character in text layer? False
# boxes found: 6 | line segments on page: 9
# box x0=176 top=252  strokes inside=0  ticked=False  label=Catering
# box x0=266 top=252  strokes inside=2  ticked=True  label=Electrical
# box x0=357 top=252  strokes inside=0  ticked=False  label=Ground
# box x0=448 top=252  strokes inside=0  ticked=False  label=Security
# box x0=176 top=292  strokes inside=0  ticked=False  label=Yes
# box x0=266 top=292  strokes inside=2  ticked=True  label=No` },
        { t: "Mask PII before the text goes anywhere (real run on the same form)", lang: "Python", src: String.raw`import re, sys
import pdfplumber

with pdfplumber.open(sys.argv[1]) as pdf:
    text = pdf.pages[0].extract_text()

# Order matters: the GSTIN contains the PAN, so mask GSTINs first.
PII = [("GSTIN", r"\b\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]\b"),
       ("PAN", r"\b[A-Z]{5}\d{4}[A-Z]\b"),
       ("EMAIL", r"\b[\w.+-]+@[\w-]+\.[\w.]+\b"),
       ("IFSC", r"\b[A-Z]{4}0[A-Z0-9]{6}\b"),
       ("BANK_AC", r"\b\d{9,18}\b")]
red, found = text, {}
for lab, rx in PII:
    found[lab] = len(re.findall(rx, red))
    red = re.sub(rx, "[" + lab + "]", red)
print(found)
for a, b in zip(text.splitlines()[1:6], red.splitlines()[1:6]):
    print(f"{a:45s} -> {b}")

# Real output:
# {'GSTIN': 1, 'PAN': 1, 'EMAIL': 1, 'IFSC': 1, 'BANK_AC': 0}
# Legal name: Ashby Floodlights & Electricals   -> Legal name: Ashby Floodlights & Electricals
# GSTIN: 29AFAPA7712M1ZF                        -> GSTIN: [GSTIN]
# PAN: AFAPA7712M                               -> PAN: [PAN]
# Contact email: accounts@ashbyelectricals.example -> Contact email: [EMAIL]
# Bank IFSC: HDFC0000123                        -> Bank IFSC: [IFSC]` }],
      prod: `<p><b>Use the cheapest exact reader.</b> Fillable-form fields first, then vector strokes, then pixel density, then a vision-language model for circled answers or messy handwriting. Log which method produced each field.</p>
<p><b>Failure modes.</b> A new version of the form moves the boxes, so template coordinates silently read the wrong box: detect the form version (lesson 11) and keep one template per version. Handwritten amounts and dates are the riskiest fields: never auto-approve them on model confidence alone; require a rule or a person.</p>
<p><b>Personal data and the law.</b> India's Digital Personal Data Protection Act, 2023 (DPDP Act) applies to the PAN, email, phone and bank details of individuals, such as a sole-proprietor supplier. Its core duties: process for a stated purpose, keep reasonable security safeguards, report breaches to the Data Protection Board, and erase data once the purpose is served unless another law requires keeping it. Tax law does require keeping it: the CGST Act asks for GST records to be kept for 72 months from the annual-return due date. So the design is <b>separate, not delete</b>: the invoice record keeps a reference, the raw identifiers sit in an encrypted vault with its own access log and retention clock, and text sent to any external model is masked first (AI Module 8, lesson 6).</p>
<p><b>Monitor:</b> single-choice groups with zero or two ticks, review rate per form version, and PII hits in logs (should be zero).</p>
<div class="say"><b>Say it in an interview:</b> "On forms the meaning is in the marks. On Ashby's onboarding PDF the text layer lists all four categories and no tick, so I read the vector drawing: six 10 to 13 point boxes, count the strokes inside each, two strokes is a tick, which gives Electrical and MSME No. On scans I measure dark-pixel share inside the box. I treat signature presence, specimen match and cryptographic signing as three different checks, and I mask the GSTIN before the PAN because the PAN is inside it."</div>
<p><b>Next:</b> not every document is a page. Lesson 13 treats a phone call as a document: audio in, a structured refund record out.</p>`,
      quiz: [
        { q: "pdfplumber's text for Ashby's form says 'Supplier category: Catering Electrical Ground services Security'. Why can't an LLM reading this text tell you the category?", o: ["The LLM needs a bigger context window", "The tick is a drawing, not text, so the text contains every option and no sign of which was chosen", "pdfplumber dropped the word that was ticked", "The category is in a separate PDF layer that needs OCR"], a: 1, why: "The real run shows no tick character in the text layer. The choice lives in two drawn line segments inside one box, which you read from page.lines (or pixels on a scan). An LLM given the text can only guess." },
        { q: "Your redactor masks PANs but not GSTINs. Why do auditors still find Ashby's PAN in your logs?", o: ["The PAN regex is case-sensitive", "A GSTIN contains the PAN as characters 3 to 12, so every unmasked GSTIN reveals it", "pdfplumber duplicates every PAN", "PANs are only valid with a checksum"], a: 1, why: "29AFAPA7712M1ZF contains AFAPA7712M. Mask GSTINs as well, and mask them first; the word boundary keeps the PAN pattern from matching inside the GSTIN." },
        { q: "A pipeline reports 'signature verified' after checking that the signature box contains ink. What is wrong?", o: ["Nothing, ink means signed", "Presence is not verification: matching a specimen needs a person or a dedicated model, and certificate signatures are checked cryptographically", "It should check for the word 'signature'", "Signatures can only be verified on digital PDFs"], a: 1, why: "There are three different checks: present (code), looks like the specimen (person, maybe model-assisted), cryptographically signed (code, exact). Calling the first one 'verified' overstates what was checked." }
      ]
    },
{
      t: "Speech and calls as documents",
      zero: `<p>In lesson 12 you read marks on a form. Now the document has no page at all: a fan rings Riverside FC's ticket line, and the call must become a refund record. Here is the call as text. These transcripts are <b>sample outputs written for the course; no speech model was run</b>:</p>
<pre class="snip">reference: hello my booking number is BK 7781 the match on saturday was postponed
           and i want a refund of eighteen hundred rupees
sample A:  ... booking number is BK 7 7 8 1 ... a refund of eighteen hundred rupees
sample B:  ... BK 7781 ... was post poned and i want to refund of eighty hundred rupees</pre>
<p>The standard score for a transcript is <b>word error rate</b> (WER): the share of words the machine got wrong. Computed with the jiwer library (a real computation on the sample text), both samples score exactly the same, <b>0.182</b>. Now turn each one into a record with the same plain-Python parser (real run):</p>
<pre class="snip">sample A  {'booking_id': 'BK7781', 'intent': 'refund', 'reason': 'match postponed', 'amount_inr': 1800}  entities right 4/4
sample B  {'booking_id': 'BK7781', 'intent': 'refund', 'reason': 'match postponed', 'amount_inr': 8000}  entities right 3/4</pre>
<p>Same WER. One gives the right refund, the other pays ₹8,000 instead of ₹1,800, because "eighteen" was heard as "eighty".</p>
<div class="callout key"><b>The whole idea:</b> a call is a document once you transcribe it, but you judge it like an invoice: by whether the fields that drive money are right, not by how many words matched.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 450" role="img" aria-label="A refund call: audio, voice activity detection, speech recognition, diarisation, two sample transcripts with the same WER, records with different refund amounts, and a validation check"><g data-s="1"><use href="#i-person" x="18" y="48" width="44" height="44" class="ico"/><text class="t-l" x="40" y="112" text-anchor="middle">Fan</text><rect class="bar-ai" x="84" y="72" width="6" height="12"/><rect class="bar-ai" x="94" y="62" width="6" height="32"/><rect class="bar-ai" x="104" y="56" width="6" height="44"/><rect class="bar-ai" x="114" y="66" width="6" height="24"/><rect class="bar-m" x="124" y="76" width="6" height="4"/><rect class="bar-m" x="134" y="76" width="6" height="4"/><rect class="bar-m" x="144" y="76" width="6" height="4"/><rect class="bar-ai" x="154" y="60" width="6" height="36"/><rect class="bar-ai" x="164" y="52" width="6" height="52"/><rect class="bar-ai" x="174" y="64" width="6" height="28"/><rect class="bar-ai" x="184" y="58" width="6" height="40"/><rect class="bar-ai" x="194" y="70" width="6" height="16"/><rect class="bar-m" x="204" y="76" width="6" height="4"/><rect class="bar-m" x="214" y="76" width="6" height="4"/><text class="t-n" x="150" y="122" text-anchor="middle">refund call</text></g><g data-s="2"><path class="ar" d="M228 80 L262 80"/><rect class="n" x="266" y="44" width="120" height="72" rx="8"/><text class="t-l" x="326" y="74" text-anchor="middle">VAD</text><text class="t-n" x="326" y="98" text-anchor="middle">drop silence</text></g><g data-s="3"><path class="ar" d="M390 80 L414 80"/><rect class="n-ai" x="418" y="44" width="130" height="72" rx="10"/><use href="#i-chip" x="426" y="52" width="26" height="26" class="ico-ai"/><text class="t-l" x="496" y="74" text-anchor="middle">ASR</text><text class="t-n" x="483" y="98" text-anchor="middle">audio → words</text></g><g data-s="4"><path class="ar" d="M552 80 L574 80"/><rect class="n" x="578" y="44" width="124" height="72" rx="8"/><text class="t-l" x="640" y="72" text-anchor="middle">Diarise</text><text class="t-n" x="640" y="92" text-anchor="middle">caller / agent</text><text class="t-n" x="640" y="108" text-anchor="middle">+ word times</text></g><g data-s="5"><path class="ar" d="M640 120 L640 144"/><rect class="n" x="20" y="148" width="680" height="104" rx="8"/><text class="t-s" x="34" y="168">Transcripts: sample outputs, no speech model was run</text><text class="t-s" x="612" y="168" text-anchor="middle">WER</text><text class="t-m" x="34" y="192">reference … BK 7781 … a refund of eighteen hundred rupees</text><text class="t-m" x="34" y="214">sample A  … BK 7 7 8 1 … a refund of eighteen hundred rupees</text><text class="t-n" x="612" y="214" text-anchor="middle">0.182</text><text class="t-m" x="34" y="236">sample B  … post poned … to refund of eighty hundred rupees</text><text class="t-n" x="612" y="236" text-anchor="middle">0.182</text></g><g data-s="6"><text class="t-s" x="672" y="168" text-anchor="middle">norm.</text><text class="t-n" x="672" y="214" text-anchor="middle">0.0</text><text class="t-n" x="672" y="236" text-anchor="middle">0.091</text></g><g data-s="7"><path class="ar" d="M180 256 L180 282"/><rect class="n-ok" x="20" y="286" width="320" height="70" rx="8"/><text class="t-m" x="180" y="310" text-anchor="middle">A: BK7781 · refund · postponed</text><text class="t-n" x="180" y="332" text-anchor="middle">amount_inr 1800</text><text class="t-s" x="180" y="349" text-anchor="middle">entities right 4/4</text><path class="ar" d="M540 256 L540 282"/><rect class="n-warn" x="380" y="286" width="320" height="70" rx="8"/><text class="t-m" x="540" y="310" text-anchor="middle">B: BK7781 · refund · postponed</text><text class="t-n" x="540" y="332" text-anchor="middle">amount_inr 8000</text><text class="t-s" x="540" y="349" text-anchor="middle">entities right 3/4</text></g><g data-s="8"><path class="ar" d="M540 360 L540 386"/><rect class="n-fde" x="20" y="390" width="680" height="44" rx="8"/><use href="#i-person" x="30" y="396" width="32" height="32" class="ico-fde"/><text class="t-b" x="375" y="417" text-anchor="middle">Rule: refund must match booking BK7781's ticket value → 8000 fails → a person</text></g></svg>`,
        steps: [
          "A fan calls about a refund. The call is audio with speech and silences: the raw 'document'.",
          "Voice activity detection (VAD) cuts the silences and keeps only the stretches with speech, so the recogniser does not invent words in the quiet parts.",
          "Automatic speech recognition (ASR) turns the speech into words.",
          "Diarisation labels who spoke when (caller or agent), and the recogniser adds a start and end time to each word.",
          "Two sample transcripts (no speech model was run). Sample A splits the booking number into single digits; sample B hears 'post poned', 'to refund' and 'eighty hundred'. jiwer gives both a WER of 0.182.",
          "After normalising (join split digits, fix the 'post poned' spacing), sample A drops to 0.0 and sample B to 0.091. B's remaining errors include the amount.",
          "The same parser turns each transcript into a record (real run). A: refund of 1800, 4 of 4 entities right. B: 8000, 3 of 4 right. A WER of 0.091 and the wrong refund.",
          "A business rule catches it: the refund must match the ticket value stored for booking BK7781. 8000 fails, so a person checks the call before any money moves."
        ],
        cap: "A call becomes a record through VAD, ASR and diarisation; two transcripts with the same WER give different refunds, so score the fields and validate them." },
      how: `<h4>The transcription pipeline</h4>
<ol>
<li><b>Capture.</b> Phone calls usually arrive as 8 kHz audio (narrowband telephony); most recognisers are trained on 16 kHz audio, and upsampling does not restore what was never recorded. Record each speaker on a separate channel if the phone system allows it: it makes step 4 nearly free.</li>
<li><b>Voice activity detection (VAD).</b> A small model marks which stretches contain speech. Cutting silence saves cost (you pay per audio minute) and stops some recognisers, Whisper among them, from producing text that was never said during long pauses.</li>
<li><b>Automatic speech recognition (ASR).</b> An encoder turns short windows of audio into features and a decoder writes words, much like OCR's detection-then-recognition in lesson 3. Run it <i>streaming</i> (words appear while the person talks, needed for a live voice agent) or <i>batch</i> (after the call, more accurate and cheaper, enough for a refund record).</li>
<li><b>Diarisation and timestamps.</b> Diarisation answers "who spoke when". Each word also gets a start and end time. Timestamps are the audio version of the bounding boxes in lesson 6: they let a reviewer jump straight to the second where the amount was said.</li>
<li><b>Inverse text normalisation.</b> Turn spoken forms into written ones: "eighteen hundred rupees" into ₹1,800, "BK 7 7 8 1" into BK7781.</li>
<li><b>Extraction and validation.</b> A schema-first extraction (lesson 7) over the transcript, then business rules (lesson 8).</li>
</ol>
<h4>Word error rate, with the real counts</h4>
<div class="formula">WER = (substitutions + deletions + insertions) / words in the reference</div>
<p>The reference has 22 words. Sample B: "postponed" became "post" (substitution) plus an extra "poned" (insertion), "a" became "to", "eighteen" became "eighty": 3 + 0 + 1 = 4, and 4 / 22 = 0.182. Sample A: "7781" became "7" plus three inserted digits: 1 + 0 + 3 = 4, also 0.182.</p>
<p>Normalise both sides first, the way you normalised dates and amounts in lesson 10. Joining the digits takes sample A to 0 / 22 = <b>0.0</b>: it was a formatting difference, not an error. Fixing "post poned" takes sample B to 2 / 22 = <b>0.091</b>, and the two remaining errors include the money.</p>
<h4>Score the entities</h4>
<div class="tbl"><table><thead><tr><th>Field</th><th>Reference</th><th>Sample A</th><th>Sample B</th></tr></thead><tbody>
<tr><td>booking_id</td><td>BK7781</td><td>BK7781</td><td>BK7781</td></tr>
<tr><td>intent</td><td>refund</td><td>refund</td><td>refund</td></tr>
<tr><td>reason</td><td>match postponed</td><td>match postponed</td><td>match postponed</td></tr>
<tr><td>amount_inr</td><td>1800</td><td>1800</td><td><b>8000</b></td></tr>
</tbody></table></div>
<p>All four columns are a real run of the parser below on the sample transcripts. Entity accuracy is 4/4 for A and 3/4 for B: the number that matters for the business.</p>`,
      deep: `<h4>Why WER is the wrong headline</h4>
<p>WER weighs every word the same: "a" versus "to" costs as much as "eighteen" versus "eighty". It also punishes harmless formatting (split digits) and ignores whether the error lands on a field. Report three numbers: normalised WER for the recogniser, <b>entity accuracy</b> (or entity error rate) for the fields you extract, and the end-to-end rate of wrong records after validation. For languages with long compound words or no spaces, use <b>character error rate</b> (CER), the same formula on characters.</p>
<h4>Numbers are where calls go wrong</h4>
<ul>
<li><b>Near-homophones.</b> Eighteen and eighty, fifteen and fifty differ by one syllable, often swallowed on a phone line.</li>
<li><b>Indian number speech.</b> People say "double seven eight one" for 7781, "one point five lakh" for 150,000 (1 lakh = 100,000; 1 crore = 10,000,000), or "eighteen hundred" for 1,800. A normaliser built for US English gets these wrong.</li>
<li><b>Two readings of one number.</b> A parser sees "eighty hundred" and computes 80 × 100 = 8,000, a perfectly valid number. Nothing in the text looks broken, which is why the check must come from outside: the booking record, a confirm-back ("you said one thousand eight hundred?"), or a person.</li>
</ul>
<h4>Hinglish and code-switching</h4>
<p>Code-switching means mixing languages inside one sentence, as in "mera booking cancel ho gaya, refund chahiye". Three problems follow. A recogniser trained on one language mishears the other. The same word may come back in Devanagari script or in Latin letters, and WER counts a correct word in the "wrong" script as an error, so transliterate to one script before scoring. And your extraction prompt and test set must contain mixed-language calls, or your scores describe callers you do not have. Open Indian-language models (for example from AI4Bharat) and commercial Indian ASR services exist alongside multilingual models like Whisper; pick by measuring on your own calls, sliced by language mix.</p>
<h4>Diarisation and biasing</h4>
<p>If diarisation gives the agent's "I can refund eighteen hundred" to the caller, the record says the fan asked for it. Separate channels remove most of this risk. Many ASR services also accept a custom vocabulary or prompt, so booking prefixes like "BK", player names and stadium names are recognised instead of spelled out phonetically.</p>`,
      code: [{ t: "From transcript to refund record, with WER and entity accuracy (sample transcripts, real run of the scoring and parsing)", lang: "Python", src: String.raw`import re
import jiwer

# Sample transcripts written for the course (no speech model was run).
ref = "hello my booking number is BK 7781 the match on saturday was postponed and i want a refund of eighteen hundred rupees"
hyp = {"digits_split": "hello my booking number is BK 7 7 8 1 the match on saturday was postponed and i want a refund of eighteen hundred rupees",
       "misheard":     "hello my booking number is BK 7781 the match on saturday was post poned and i want to refund of eighty hundred rupees"}

for name, h in hyp.items():
    o = jiwer.process_words(ref, h)
    print(f"{name}: S={o.substitutions} D={o.deletions} I={o.insertions} over {len(ref.split())} words -> WER {o.wer:.3f}")

UNITS = {w: i for i, w in enumerate("zero one two three four five six seven eight nine ten eleven twelve "
                                     "thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split())}
TENS = {w: 10 * i for i, w in enumerate("_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()) if w != "_"}

def words_to_int(ws):
    total = cur = 0
    for w in ws:
        if w in UNITS: cur += UNITS[w]
        elif w in TENS: cur += TENS[w]
        elif w == "hundred": cur *= 100
        elif w == "thousand": total += cur * 1000; cur = 0
        else: return None
    return total + cur

def to_record(t):
    t = re.sub(r"\b(\d)(?: (\d))+\b", lambda m: m.group(0).replace(" ", ""), t)   # "7 7 8 1" -> "7781"
    booking = re.search(r"\bBK ?(\d{4,})\b", t)
    amt = re.search(r"refund of ((?:\w+ )+?)rupees", t)
    return {"booking_id": "BK" + booking.group(1) if booking else None,
            "intent": "refund" if "refund" in t else None,
            "reason": "match postponed" if re.search(r"post ?poned", t) else None,
            "amount_inr": words_to_int(amt.group(1).split()) if amt else None}

truth = to_record(ref)
for name, t in [("reference", ref)] + list(hyp.items()):
    r = to_record(t)
    print(f"{name:13s} {r}  entities right {sum(r[k] == truth[k] for k in truth)}/{len(truth)}")

# Real output:
# digits_split: S=1 D=0 I=3 over 22 words -> WER 0.182
# misheard: S=3 D=0 I=1 over 22 words -> WER 0.182
# reference     {'booking_id': 'BK7781', 'intent': 'refund', 'reason': 'match postponed', 'amount_inr': 1800}  entities right 4/4
# digits_split  {'booking_id': 'BK7781', 'intent': 'refund', 'reason': 'match postponed', 'amount_inr': 1800}  entities right 4/4
# misheard      {'booking_id': 'BK7781', 'intent': 'refund', 'reason': 'match postponed', 'amount_inr': 8000}  entities right 3/4` }],
      prod: `<p><b>Batch, not live, for records.</b> A refund record can wait until the call ends, so use batch transcription: more accurate, cheaper, and easy to retry. Live streaming recognition belongs to voice agents that must answer while the fan is speaking (AI Module 2, lesson 13; AI Module 10, lesson 27 shows Cisco Webex doing it at scale).</p>
<p><b>Store what a reviewer needs.</b> Keep the audio, the transcript with word timestamps and speaker labels, and for every extracted field the time span it came from. The review screen then plays the two seconds where the amount was said, the same idea as highlighting a bounding box on an invoice (lesson 9).</p>
<p><b>Validate like an invoice.</b> Booking ID must exist; refund amount must equal the stored ticket value; refund reason must match a known event (the match really was postponed). An amount that fails goes to a person, never to the payment system.</p>
<p><b>Personal data.</b> Calls contain names, phone numbers and sometimes card numbers. Tell callers they are recorded and why (the DPDP Act from lesson 12 applies); pause recording while card details are read out, because payment-card rules forbid storing card security codes; mask identifiers in transcripts before they reach any external model.</p>
<p><b>Monitor:</b> normalised WER and entity accuracy on a weekly labelled sample of calls, sliced by language mix (English, Hindi, Hinglish) and by line quality; the share of refunds failing the amount rule; review rate.</p>
<div class="say"><b>Say it in an interview:</b> "I treat a call like any other document: VAD, batch ASR, diarisation with word timestamps, then schema extraction and validation. I don't trust WER as the headline. In my sample two transcripts both had a WER of 0.182, but one gave a refund of 1,800 and the other 8,000 because 'eighteen' became 'eighty'. So I score entity accuracy, normalise numbers including lakh and 'double seven', and check the amount against the booking before any money moves."</div>
<p><b>Next:</b> lesson 14 puts all thirteen pieces into one production pipeline and walks through the system-design interview answer.</p>`,
      quiz: [
        { q: "Two transcripts of the same refund call both have a WER of 0.182. What can you conclude about the refund records built from them?", o: ["They are equally correct", "Nothing yet: WER weighs every word equally, so you must check the fields; here one record has 1800 and the other 8000", "Both records must be wrong because WER is above 0.1", "The one with fewer insertions is better"], a: 1, why: "WER counts word edits, not their importance. 'a' vs 'to' and 'eighteen' vs 'eighty' cost the same. Entity accuracy (4/4 vs 3/4) shows the difference that matters." },
        { q: "Sample A wrote 'BK 7 7 8 1' for 'BK 7781' and scored WER 0.182. After joining the digits it scored 0.0. What does that tell you?", o: ["The recogniser is broken", "The difference was formatting, not recognition, so normalise both sides before scoring", "WER should never be normalised", "Digits must always be spelled out"], a: 1, why: "Like dates and amounts in lesson 10, transcripts need normalisation before comparison. Otherwise your metric punishes harmless output and hides real errors." },
        { q: "A parser turns 'eighty hundred rupees' into 8000 without any error. What is the best defence?", o: ["A better regex", "Validate against an outside source: the ticket value stored for the booking, a confirm-back on the call, or human review", "Use a larger language model to re-read the transcript", "Reject any transcript with an insertion"], a: 1, why: "The text looks valid, so no text-only check can see the problem. Only data from outside the transcript (the booking record) or a person can catch it, the same principle as the PO register in lesson 8." }
      ]
    },
{
      t: "A production document pipeline",
      zero: `<p>In lesson 13 a phone call became a record. Each lesson solved one piece. Here is the system's front door, run on everything Riverside FC received this week: 7 PDFs plus the scanned Kestrel page (real run, shortened):</p>
<pre class="snip">ashby_inv_A-2291.pdf      p1 chars=621  -> cheap path (text layer), type=invoice
hillford_inv_HT-0388.pdf  p1 chars=1708 -> cheap path (text layer), type=unknown
kestrel_inv_1043.pdf      p1 chars=727  -> cheap path (text layer), type=invoice
packet_RFC-PO-7802.pdf    p1 chars=182  -> cheap path (text layer), type=purchase_order
packet_RFC-PO-7802.pdf    p2 chars=266  -> cheap path (text layer), type=invoice
   DUPLICATE by business key ('A-2291', 'RFC-PO-7802') already seen in ashby_inv_A-2291.pdf p1
packet_RFC-PO-7802.pdf    p3 chars=170  -> cheap path (text layer), type=delivery_note
kestrel_scan.png          p1 chars=0    -> OCR/VLM path (no text layer)
pages: 11</pre>
<p>Three things happened that no model call would do. Ten of the 11 pages have a text layer, so they never touch OCR or a vision model. Ashby's invoice A-2291 arrived twice, once alone and once inside the packet; the files differ byte for byte, so only the business key (invoice number + PO) caught it. And Hillford's invoice says "Tax Invoice" in mixed case, so the keyword classifier said <code>unknown</code>: a real miss to route, not drop.</p>
<p>Downstream, lesson 8's rules flag Ashby (CGST + SGST on an interstate supply) and the packet (24 floodlights invoiced, 22 delivered: ₹37,000 overbilled).</p>
<div class="callout key"><b>The whole idea:</b> a production pipeline is mostly plain engineering around a few model calls: route cheap first, dedupe by meaning, validate with rules, send doubt to people, post exactly once, and keep every version.</div>`,
      fig: { svg: `<svg viewBox="0 0 720 480" role="img" aria-label="End-to-end document pipeline: ingest, dedupe, classify, triage into text layer, OCR and VLM lanes, extract, validate, review, ERP, with audit and monitoring"><g data-s="1"><rect class="n" x="20" y="40" width="130" height="72" rx="8"/><use href="#i-stack" x="26" y="46" width="26" height="26" class="ico"/><text class="t-l" x="95" y="68" text-anchor="middle">Ingest</text><text class="t-n" x="85" y="88" text-anchor="middle">8 files</text><text class="t-n" x="85" y="104" text-anchor="middle">11 pages</text><path class="ar" d="M85 116 L85 144"/><use href="#i-db" x="63" y="148" width="44" height="44" class="ico"/><text class="t-s" x="85" y="208" text-anchor="middle">raw store</text></g><g data-s="2"><path class="ar" d="M154 76 L176 76"/><rect class="n" x="180" y="40" width="150" height="72" rx="8"/><text class="t-l" x="255" y="66" text-anchor="middle">Dedupe</text><text class="t-n" x="255" y="86" text-anchor="middle">sha256: 8 unique</text><text class="t-n" x="255" y="104" text-anchor="middle">key A-2291 ×2</text></g><g data-s="3"><path class="ar" d="M334 76 L356 76"/><rect class="n" x="360" y="40" width="150" height="72" rx="8"/><text class="t-l" x="435" y="66" text-anchor="middle">Classify</text><text class="t-n" x="435" y="86" text-anchor="middle">PO · INV · DN</text><text class="t-n" x="435" y="104" text-anchor="middle">Hillford: unknown</text></g><g data-s="4"><path class="ar" d="M514 76 L536 76"/><path class="n-ai" d="M610 36 L680 76 L610 116 L540 76 Z"/><text class="t-b" x="610" y="80" text-anchor="middle">text layer?</text><path class="ln" d="M680 76 L705 76 L705 214"/><path class="ar" d="M705 158 L694 158"/><path class="ar" d="M705 214 L694 214"/><rect class="n-ok" x="420" y="136" width="270" height="44" rx="8"/><text class="t-b" x="555" y="154" text-anchor="middle">yes: 10 pages, pdfplumber</text><text class="t-n" x="555" y="172" text-anchor="middle">11.7 ms (Ashby page)</text><rect class="n" x="420" y="192" width="270" height="44" rx="8"/><text class="t-b" x="555" y="210" text-anchor="middle">no: 1 scan → OCR</text><text class="t-n" x="555" y="228" text-anchor="middle">deskew 1.8° in 168 ms</text></g><g data-s="5"><path class="ln" d="M705 214 L705 270"/><path class="ar" d="M705 270 L694 270"/><rect class="n-ai" x="420" y="248" width="270" height="44" rx="8"/><text class="t-b" x="555" y="266" text-anchor="middle">VLM fallback (low conf.)</text><text class="t-n" x="555" y="284" text-anchor="middle">2,835 tokens/page @150 dpi</text></g><g data-s="6"><path class="ar" d="M416 158 L374 198"/><path class="ar" d="M416 214 L374 214"/><path class="ar" d="M416 270 L374 230"/><rect class="n-ai" x="210" y="180" width="160" height="70" rx="10"/><use href="#i-llm" x="218" y="188" width="28" height="28" class="ico-ai"/><text class="t-l" x="300" y="208" text-anchor="middle">Extract</text><text class="t-n" x="290" y="234" text-anchor="middle">schema → JSON</text></g><g data-s="7"><path class="ar" d="M290 254 L290 296"/><rect class="n-warn" x="210" y="300" width="160" height="80" rx="8"/><text class="t-l" x="290" y="324" text-anchor="middle">Validate</text><text class="t-n" x="290" y="346" text-anchor="middle">Ashby: IGST ✗</text><text class="t-n" x="290" y="366" text-anchor="middle">3-way: ₹37,000 ✗</text></g><g data-s="8"><path class="ar" d="M374 340 L406 340"/><rect class="n-fde" x="410" y="300" width="160" height="80" rx="8"/><text class="t-l" x="490" y="324" text-anchor="middle">Review</text><text class="t-n" x="490" y="346" text-anchor="middle">sim: STP 84.2%</text><text class="t-s" x="490" y="366" text-anchor="middle">VLM, conf &lt; 0.85</text><path class="ar" d="M574 340 L610 340"/><use href="#i-db" x="618" y="314" width="44" height="44" class="ico-ok"/><text class="t-l" x="640" y="376" text-anchor="middle">ERP</text><text class="t-n" x="640" y="394" text-anchor="middle">post once</text></g><g data-s="9"><path class="ar-d" d="M107 180 L206 206"/><text class="t-s" x="160" y="214" text-anchor="middle">re-run v2</text><rect class="n-iq" x="20" y="300" width="160" height="80" rx="8"/><text class="t-l" x="100" y="326" text-anchor="middle">Monitor</text><text class="t-n" x="100" y="346" text-anchor="middle">per vendor</text><text class="t-s" x="100" y="366" text-anchor="middle">review · fails · cost</text><path class="ar-d" d="M206 340 L184 340"/><rect class="n" x="20" y="412" width="680" height="56" rx="8"/><text class="t-b" x="360" y="436" text-anchor="middle">Audit trail · versioned re-runs · idempotency key · drift by vendor</text><text class="t-s" x="360" y="456" text-anchor="middle">every field: value, page, box, method, confidence, version, who changed it</text></g></svg>`,
        steps: [
          "Ingest: email, supplier portal and scanner drop files into one place. This week: 8 files, 11 pages. Every original goes into a raw store, untouched, so it can be re-processed later.",
          "Dedupe twice. Byte hashes (sha256) say all 8 files are different. The business key (invoice number + PO) says invoice A-2291 arrived twice: alone and inside the packet.",
          "Classify and split (lesson 11): the packet becomes a purchase order, an invoice and a delivery note. Hillford's 'Tax Invoice' misses the keyword rule and lands as unknown, so it goes to a person, not the bin.",
          "Triage on one question: does the page have a text layer? 10 pages do and take the cheap path (pdfplumber read the Ashby page in 11.7 ms). The 1 scan goes to OCR after deskewing 1.8 degrees, found in 168 ms.",
          "A vision-language model is the fallback, not the default: only for low-confidence OCR, unruled tables or handwriting. Each A4 page at 150 dpi costs about 2,835 input tokens.",
          "Every lane feeds one schema-first extraction (lesson 7): the same JSON shape whatever the source, with normalised dates and amounts.",
          "Validate with rules (lesson 8): the IGST rule flags Ashby, and the three-way match flags ₹37,000 overbilled on the packet. On the scan, the sample OCR misread of the GSTIN fails its checksum.",
          "Anything in doubt goes to review (lesson 9). In the simulation with assumed error rates, the VLM pipeline at a 0.85 confidence threshold sends 84.2% straight through. Approved records post to the ERP exactly once.",
          "Around it all: an audit trail per field, versioned re-runs from the raw store, and monitoring by vendor (review rate, rule failures, cost per page) to catch drift."
        ],
        cap: "Riverside's week of documents through one pipeline: cheap path first, dedupe by business key, one schema, rules and review before the ERP, everything versioned and audited." },
      how: `<h4>Each stage, on the real corpus</h4>
<div class="tbl"><table><thead><tr><th>Stage</th><th>What happened this week</th><th>Kind of number</th><th>Lesson</th></tr></thead><tbody>
<tr><td>Ingest</td><td>8 files, 11 pages</td><td>real run</td><td>1</td></tr>
<tr><td>Dedupe</td><td>8 distinct sha256 hashes; A-2291 duplicate by business key</td><td>real run</td><td>11</td></tr>
<tr><td>Classify / split</td><td>packet: PO, invoice, delivery note correct; Hillford "Tax Invoice" unknown</td><td>real run</td><td>11</td></tr>
<tr><td>Cheap path</td><td>10 pages with a text layer; pdfplumber 11.72 ms on the Ashby page; Hillford's 32 rows stitched across 2 pages, sum ₹502,750 = subtotal</td><td>real run</td><td>2, 5</td></tr>
<tr><td>Scan path</td><td>skew of 1.8° found in 168.4 ms; text layer 0 characters</td><td>real run</td><td>3</td></tr>
<tr><td>OCR + LLM</td><td>GSTIN read as 27AAKCK4<b>B</b>21Q1ZW, quantity 1500 as 1.5</td><td>sample output (no model was run)</td><td>3, 7</td></tr>
<tr><td>VLM fallback</td><td>reads both correctly but invents PO RFC-PO-7718</td><td>sample output (no model was run)</td><td>6</td></tr>
<tr><td>Validate</td><td>checksum catches the GSTIN, qty × price catches 1.5, PO register catches 7718; IGST rule flags Ashby; three-way match ₹37,000</td><td>real run (on sample outputs where noted)</td><td>8</td></tr>
<tr><td>Review</td><td>VLM at conf &lt; 0.85: 84.2% straight through, 2.37% of those wrong; OCR + LLM: 76.2%, 2.62%</td><td>simulation with assumed error rates</td><td>9</td></tr>
</tbody></table></div>
<h4>Why the order matters</h4>
<p><b>Dedupe before extraction</b> so you never pay to read the same invoice twice and never post it twice. <b>Classify before triage</b> because a delivery note needs a different schema from an invoice. <b>Triage before any model</b> because the cheapest correct reader for a digital PDF is its own text layer. <b>Validate before review</b> so reviewers see a reason ("GSTIN fails checksum"), not just a low score: in the simulation, turning validators off at the same 0.85 threshold raised wrong-but-auto-approved documents from 2.37% to 4.64% for the VLM pipeline.</p>
<h4>Cost per page, worked in the open</h4>
<p>Token counts from lesson 6: an A4 page at 150 dpi is 2,835 tokens; at 100 dpi, 1,260. If every one of the 11 pages went to a vision model at 150 dpi: 11 × 2,835 = 31,185 input tokens. With triage, only the scan does: 2,835 tokens, which is 2,835 / 31,185 = 9.1% of the tokens, 90.9% fewer. Multiply by your provider's input price per million tokens for money, and add output tokens for the JSON. The mix of scans to digital PDFs is the biggest cost lever you have; measure it per vendor.</p>`,
      flow: { title: "Your system-design interview answer, in 8 moves", steps: [
        { t: "1. Clarify", d: "Ask what documents (invoices, POs, delivery notes, forms), how many per day and at month-end peak, how many vendors and languages, what share are scans, the latency need (hours, not seconds, for accounts payable) and the cost of a wrong posting versus a slow one." },
        { t: "2. Size it", d: "Pages per day × share of scans × tokens per page (2,835 at 150 dpi) gives model tokens; digital pages cost milliseconds of CPU (11.7 ms for one Ashby page). Say the numbers out loud, labelled as estimates." },
        { t: "3. Draw the spine", d: "Ingest → raw store → dedupe (hash + business key) → classify/split → triage (text layer, OCR, VLM fallback) → extract to one schema → validate → review queue → ERP. One queue between each stage." },
        { t: "4. Extraction choice", d: "Text layer first; OCR + LLM for clean scans; a VLM for messy layouts and handwriting. Explain the sample failure modes: OCR misreads 8 as B, a VLM invents a PO number. Both are caught by rules, not by the model." },
        { t: "5. Validation and people", d: "GSTIN checksum, arithmetic, IGST rule, vendor master fuzzy match, PO register, three-way match. Confidence plus rule failures decide straight-through versus review; quote the simulation (84.2% straight through) as a simulation." },
        { t: "6. Data and exactly-once", d: "Store raw files immutably, each extraction keyed by document hash + pipeline version, and post to the ERP with an idempotency key of vendor GSTIN + invoice number, so retries and duplicates cannot pay twice." },
        { t: "7. Evaluate and monitor", d: "A golden set in CI (lesson 10), field-level accuracy sliced by vendor and layout, review rate and rule failures per vendor to catch template drift, cost per page." },
        { t: "8. Trade-offs and next steps", d: "Build versus buy a cloud document API, VLM-first versus OCR-first, threshold choice (review load versus wrong postings), and how straight-through rates are earned per vendor over time." }
      ] },
      deep: `<h4>Queues, retries and exactly-once</h4>
<p>Each stage reads from a queue and writes to the next, so a slow OCR worker never blocks the cheap path, and month-end bursts wait in the queue instead of timing out. Queues deliver <b>at least once</b>: after a crash the same message comes back. So every stage must be <b>idempotent</b> (running it twice has the same effect as once). Extraction results are keyed by (document hash, pipeline version); ERP posting is keyed by an idempotency key such as vendor GSTIN + invoice number. The code below shows a redelivered message and a scan of the same invoice both being skipped. A document that fails repeatedly goes to a <b>dead-letter queue</b> for a person, instead of retrying forever. Long multi-step document flows are often run on a workflow engine (Uber uses Cadence, AI Module 10, lesson 2; Temporal, started by Cadence's creators, is a common open-source choice) that records each step and resumes after failures.</p>
<h4>Versions and re-processing</h4>
<p>Prompts, models, parsers and rules all change. Store the raw file once, and store every extraction as a new row with the pipeline version, never overwriting. To ship a change: re-run the golden set, compare field by field, then re-process recent documents into a new version and diff. Records already posted to the ERP are not silently changed: a difference becomes a correction task with an audit entry.</p>
<h4>The audit trail</h4>
<p>For every field: the value, where it came from (page and bounding box, or audio time span), which method produced it (text layer, OCR, VLM), its confidence, the rules it passed, the pipeline version, and who changed it in review. Auditors ask "why was ₹143,370 paid to Kestrel for invoice 1043?", and the trail must answer without re-running anything.</p>
<h4>Drift by vendor</h4>
<p>Accuracy rarely falls everywhere at once. A vendor changes its template, a new scanner arrives at one site, a supplier starts sending photos. Track per vendor: review rate, rule-failure rate, reviewer corrections per field, share of pages on each lane. A jump for one vendor is a template change; detect it, add a few labelled examples to the golden set, and fix it before it spreads.</p>
<h4>Build or buy</h4>
<div class="tbl"><table><thead><tr><th>Option</th><th>Good at</th><th>Watch for</th></tr></thead><tbody>
<tr><td>Cloud document API (prebuilt invoice models)</td><td>fast start, layout and tables handled</td><td>per-page cost, Indian GST fields, data residency</td></tr>
<tr><td>Own pipeline (pdfplumber, OCR, LLM, rules)</td><td>control, cheap digital path, custom rules</td><td>you own every failure</td></tr>
<tr><td>VLM for everything</td><td>simplest code</td><td>tokens on pages that had free text, invented values</td></tr>
</tbody></table></div>`,
      code: [{ t: "The front door: hash, route, classify and dedupe by business key (real run on the corpus)", lang: "Python", src: String.raw`import hashlib, re, sys
from pathlib import Path
import pdfplumber

RULES = [("purchase_order", r"\bPURCHASE ORDER\b"),
         ("delivery_note", r"\bDELIVERY CHALLAN\b|\bDELIVERY NOTE\b"),
         ("invoice", r"\bINVOICE\b")]
files = sorted(Path(sys.argv[1]).glob("*.pdf")) + [Path(sys.argv[2])]   # corpus/ and kestrel_scan.png
seen_hash, seen_key, pages_total = {}, {}, 0
for f in files:
    digest = hashlib.sha256(f.read_bytes()).hexdigest()[:12]
    if digest in seen_hash:
        print(f.name, "exact duplicate of", seen_hash[digest]); continue
    seen_hash[digest] = f.name
    if f.suffix == ".png":
        pages_total += 1
        print(f"{f.name:26s} sha256 {digest}  p1 chars=0    -> OCR/VLM path (no text layer)"); continue
    with pdfplumber.open(f) as pdf:
        for i, pg in enumerate(pdf.pages, 1):
            pages_total += 1
            text = pg.extract_text() or ""
            kind = next((k for k, rx in RULES if re.search(rx, text)), "unknown")
            route = "cheap path (text layer)" if len(text) > 50 else "OCR/VLM path"
            print(f"{f.name:26s} sha256 {digest}  p{i} chars={len(text):<4d} -> {route}, type={kind}")
            m = re.search(r"Inv\. # (\S+).*?order ref\. (\S+)", text)
            if m:
                key = (m.group(1), m.group(2))            # business key: invoice number + PO
                if key in seen_key: print("   DUPLICATE by business key", key, "already seen in", seen_key[key])
                else: seen_key[key] = f"{f.name} p{i}"
print("pages:", pages_total)

# Real output:
# ashby_inv_A-2291.pdf       sha256 e6df8e12ff48  p1 chars=621  -> cheap path (text layer), type=invoice
# hillford_inv_HT-0388.pdf   sha256 8eaf3b0d9e1a  p1 chars=1708 -> cheap path (text layer), type=unknown
# hillford_inv_HT-0388.pdf   sha256 8eaf3b0d9e1a  p2 chars=551  -> cheap path (text layer), type=unknown
# kestrel_inv_1043.pdf       sha256 129b67597029  p1 chars=727  -> cheap path (text layer), type=invoice
# kestrel_inv_1057.pdf       sha256 6e86a33241aa  p1 chars=640  -> cheap path (text layer), type=invoice
# onboarding_form_ashby.pdf  sha256 942168a50354  p1 chars=328  -> cheap path (text layer), type=unknown
# packet_RFC-PO-7802.pdf     sha256 8492b01a2beb  p1 chars=182  -> cheap path (text layer), type=purchase_order
# packet_RFC-PO-7802.pdf     sha256 8492b01a2beb  p2 chars=266  -> cheap path (text layer), type=invoice
#    DUPLICATE by business key ('A-2291', 'RFC-PO-7802') already seen in ashby_inv_A-2291.pdf p1
# packet_RFC-PO-7802.pdf     sha256 8492b01a2beb  p3 chars=170  -> cheap path (text layer), type=delivery_note
# parkside_receipt.pdf       sha256 f1a3bf14222c  p1 chars=261  -> cheap path (text layer), type=unknown
# kestrel_scan.png           sha256 eb85d2eccf9f  p1 chars=0    -> OCR/VLM path (no text layer)
# pages: 11` },
        { t: "Versioned extractions and exactly-once ERP posting (real run, SQLite in memory)", lang: "Python", src: String.raw`import json, sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE extraction (doc_sha TEXT, pipeline_version TEXT, record JSON, status TEXT,
                         PRIMARY KEY (doc_sha, pipeline_version));
CREATE TABLE erp_posting (idempotency_key TEXT PRIMARY KEY, doc_sha TEXT, amount REAL);
CREATE TABLE audit (doc_sha TEXT, event TEXT);
""")

def save_extraction(sha, version, record, status):
    # re-processing with a new version adds a row; it never overwrites the old one
    db.execute("INSERT OR IGNORE INTO extraction VALUES (?,?,?,?)", (sha, version, json.dumps(record), status))
    db.execute("INSERT INTO audit VALUES (?,?)", (sha, f"extracted {version}: {status}"))

def post_to_erp(sha, record):
    key = f"{record['vendor_gstin']}|{record['invoice_number']}"     # same invoice => same key, whatever the file
    cur = db.execute("INSERT INTO erp_posting VALUES (?,?,?) ON CONFLICT(idempotency_key) DO NOTHING",
                     (key, sha, record["total"]))
    db.execute("INSERT INTO audit VALUES (?,?)", (sha, "posted" if cur.rowcount else f"skipped, {key} already posted"))

kestrel = {"vendor_gstin": "27AAKCK4821Q1ZW", "invoice_number": "KCPL/24-25/1043", "total": 143370.0}
save_extraction("129b67597029", "v1", kestrel, "auto_approved")
post_to_erp("129b67597029", kestrel)
post_to_erp("129b67597029", kestrel)            # a worker crashed after posting and the queue redelivered
save_extraction("eb85d2eccf9f", "v1", kestrel, "approved_by_reviewer")   # the scan of the same invoice
post_to_erp("eb85d2eccf9f", kestrel)
save_extraction("129b67597029", "v2", kestrel, "auto_approved")          # re-run after a prompt change

print("erp rows:", db.execute("SELECT idempotency_key, amount FROM erp_posting").fetchall())
print("extraction rows:", db.execute("SELECT doc_sha, pipeline_version, status FROM extraction").fetchall())
for row in db.execute("SELECT * FROM audit"): print("audit:", row)

# Real output:
# erp rows: [('27AAKCK4821Q1ZW|KCPL/24-25/1043', 143370.0)]
# extraction rows: [('129b67597029', 'v1', 'auto_approved'), ('eb85d2eccf9f', 'v1', 'approved_by_reviewer'), ('129b67597029', 'v2', 'auto_approved')]
# audit: ('129b67597029', 'extracted v1: auto_approved')
# audit: ('129b67597029', 'posted')
# audit: ('129b67597029', 'skipped, 27AAKCK4821Q1ZW|KCPL/24-25/1043 already posted')
# audit: ('eb85d2eccf9f', 'extracted v1: approved_by_reviewer')
# audit: ('eb85d2eccf9f', 'skipped, 27AAKCK4821Q1ZW|KCPL/24-25/1043 already posted')
# audit: ('129b67597029', 'extracted v2: auto_approved')` }],
      prod: `<p><b>The trade-offs you will be asked to defend.</b> A lower confidence threshold means fewer reviews and more wrong postings; in the simulation with assumed error rates, moving the OCR + LLM pipeline from 0.85 to 0.9 cut wrong-but-auto-approved documents from 8 to 1 out of 400, but review jumped from 23.8% to 64.8%. Pick the threshold from the cost of a reviewer minute against the cost of a wrong payment, per vendor. VLM-first is simpler code but pays tokens on pages whose text was free and can invent values; text-layer-first is cheaper and exact but needs more code paths.</p>
<p><b>Failure modes.</b> A vendor template change (drift), a scanner producing lower-resolution images, an upstream model version change, the duplicate that arrives through a second channel, a queue redelivery after a crash, a reviewer approving under time pressure. Each has a guard above: per-vendor monitoring, triage by resolution, pinned model versions with a golden-set gate, business-key dedupe, idempotency keys, and sampling of approved records for a second check.</p>
<p><b>Monitor weekly:</b> straight-through rate and review rate per vendor, rule-failure rate by rule, field accuracy on sampled approved records, cost per page by lane, queue age at month-end, and dead-letter count.</p>
<div class="say"><b>Say it in an interview:</b> "I route cheap first: on our sample week 10 of 11 pages had a text layer, so only one page needed OCR or a vision model, about 91% fewer tokens than sending everything to a VLM. I dedupe by business key, not bytes, because the same invoice came in twice as different files. Every source feeds one schema, rules catch what models get wrong, like the IGST error and the ₹37,000 three-way mismatch, doubtful documents go to review, and the ERP post uses an idempotency key so nothing is paid twice. Everything is versioned and audited, and I watch review rate per vendor to catch drift."</div>
<p><b>Next:</b> build it. The module project asks you to run this pipeline end to end on the corpus and defend it with the questions that follow.</p>`,
      quiz: [
        { q: "Ashby's invoice A-2291 arrives as a standalone PDF and again inside a packet. sha256 says the files differ. What catches the duplicate?", o: ["A stronger hash such as SHA-512", "A business key built from extracted fields, such as invoice number + PO (or vendor GSTIN + invoice number)", "Comparing file sizes", "Nothing: different files are different invoices"], a: 1, why: "A hash only catches byte-identical files. The same invoice re-sent, re-scanned or bundled is a different file. Deduplicate on what the document means, and enforce it again at ERP posting with an idempotency key." },
        { q: "Why send only pages without a text layer to OCR or a vision model?", o: ["Vision models cannot read digital PDFs", "The text layer is exact and costs milliseconds, while a page image costs about 2,835 tokens at 150 dpi and can be misread", "OCR is more accurate than the text layer", "Text layers are always missing tables"], a: 1, why: "On the corpus, 10 of 11 pages had a text layer. Routing only the scan to a model uses 2,835 instead of 31,185 tokens, and avoids adding recognition errors to text that was already exact." },
        { q: "A queue redelivers an 'approved' message after a worker crash. What prevents a double payment?", o: ["Making the queue deliver exactly once", "An idempotency key on the ERP posting (vendor GSTIN + invoice number) so the second insert is skipped", "Retrying faster", "Asking the reviewer to approve again"], a: 1, why: "Queues deliver at least once, so the consumer must be idempotent. In the run, the second post and the scan of the same invoice were both skipped and logged in the audit table." }
      ]
    }
],
  questions: [
{
  q: "Design the first version of a pipeline that turns supplier invoices (digital PDFs and scans) into records in an ERP for a source-to-pay platform.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you can lay out the whole path from file to trusted record, put models only where they are needed, and keep decisions (validation, payment) in deterministic code with a human fallback.</p>
<h4>Answer</h4><ol>
<li><b>Ingest.</b> Email, portal and upload all land in object storage, keyed by a content hash so the same file is never processed twice. Keep the original bytes for re-processing and audit.</li>
<li><b>Per-page triage.</b> Ask a PDF library for the text layer. On our test invoice the digital PDF has 727 characters and a scan of it has 0. Pages with good text go the cheap path; pages with none, or garbage like <code>(cid:42)</code>, go to OCR.</li>
<li><b>Read.</b> Digital: words with coordinates (pdfplumber). Scans: deskew, binarise, OCR with word confidences. Keep boxes for both.</li>
<li><b>Structure.</b> For a handful of fixed templates, rules on coordinates. For many suppliers, a layout step plus schema-first LLM extraction into header fields and a line-items array.</li>
<li><b>Normalise.</b> Numbers ("18,000.00" → 18000.0), dates in an unambiguous format, currency.</li>
<li><b>Validate in code.</b> qty × price = amount per line; lines sum to subtotal; subtotal + taxes = total; GSTIN format and check digit; tax type matches the states (CGST + SGST within a state, IGST across states); PO exists; duplicate check on vendor + invoice number. On the Kestrel invoice: 18,000 + 51,000 + 19,200 + 18,000 + 15,300 = 121,500, plus 10,935 + 10,935 = 143,370, all pass.</li>
<li><b>Route.</b> All checks pass and confidence high: post automatically. Anything else: a review queue that shows the PDF next to the fields with the failing check highlighted.</li>
<li><b>Store and post.</b> An invoices table plus an invoice_lines table, a status, the extractor and rule versions, then the ERP posting with an idempotency key.</li>
</ol>
<h4>Trade-offs</h4><ul><li>Rules are cheap and explainable but need a template per supplier; models generalise but cost per page and can invent values, so validators are not optional.</li><li>Higher straight-through rate means more risk of a wrong auto-post; choose thresholds on a labelled set, per supplier if needed.</li><li>Cloud OCR and parsers reduce ops work but send documents out; check data residency first.</li></ul>
<h4>Common mistakes</h4><ul><li>Sending every page to a vision model, including digital ones that plain code reads in milliseconds.</li><li>Letting the model decide whether the invoice is valid or should be paid.</li><li>Storing only the extracted JSON and not the boxes, versions and original file, so nothing can be reviewed or re-run.</li></ul>`,
  follow: ["How do you handle a PDF that contains a PO, an invoice and a delivery note? → Classify and split pages first (lesson 11), then run each document through its own schema.", "What metric do you report to finance? → Share of documents posted with zero errors and share sent to review, not average field accuracy.", "How do you onboard a new supplier template? → Add a few labelled samples to the golden set, run the regression, and watch its validator pass rate."]
},
{
  q: "Your invoice extraction reports 97% field accuracy, yet finance says wrong payments still happen. What do you investigate?",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Whether you understand that average field accuracy hides document-level errors, and that the fix is in measurement, validation and routing, not only a better model.</p>
<h4>Answer</h4><ol>
<li><b>Change the unit of measurement.</b> A document with 15 fields is fully correct far less often than any single field. If each field were independently right 97% of the time, all 15 would be right only 0.97<sup>15</sup> ≈ 63% of the time. Report the share of documents with zero errors, and by field.</li>
<li><b>Weight fields by impact.</b> A wrong vendor address is cosmetic; a wrong total, quantity, GSTIN or PO number moves money. Find which fields were wrong in the bad payments.</li>
<li><b>Check the validators.</b> Did the wrong documents pass arithmetic checks? A quantity read as 1.500 instead of 1500 breaks qty × price = amount, so it should never auto-post. If it did, a check is missing or tolerances are too loose.</li>
<li><b>Look for errors validators cannot see.</b> A plausible but wrong PO number (RFC-PO-7718 vs 7781) passes arithmetic; only a PO register lookup catches it. Correct extraction of a wrong invoice (CGST + SGST on an interstate supply) needs a tax rule. Over-billing (24 invoiced, 22 delivered) needs a three-way match with the delivery note.</li>
<li><b>Slice.</b> Break errors down by vendor, digital vs scan, and template. Problems usually cluster: one supplier's new layout, or one scanner.</li>
<li><b>Review the routing threshold.</b> Measure the error rate among auto-posted documents specifically, and move the threshold or add rules until it is acceptable to finance.</li>
</ol>
<h4>Trade-offs</h4><ul><li>Stricter routing lowers wrong payments but raises review volume and cost; agree the target error rate in auto-posted documents with finance.</li><li>Adding a PO and goods-receipt match needs integration with other systems, but it catches errors no extractor can.</li></ul>
<h4>Common mistakes</h4><ul><li>Treating 97% field accuracy as "97% of invoices are right".</li><li>Retraining or swapping the model before checking which validator should have fired.</li><li>Ignoring supplier-side errors, which a perfect extractor faithfully copies.</li></ul>`,
  follow: ["Which three validators give the most value first? → Line and total arithmetic, GSTIN format plus check digit, and PO register lookup.", "How do you know auto-posted documents are right without checking all of them? → Sample a fixed percentage for audit and track the error rate over time."]
},
{
  q: "How do you extract text in the correct reading order from a PDF with a two-column header?",
  l: "core",
  a: `<h4>What they are testing</h4><p>Whether you know what a PDF actually stores and can reason from coordinates instead of trusting <code>extract_text()</code>.</p>
<h4>Answer</h4><p>A PDF stores glyphs at positions. It has no lines or columns, so every library rebuilds lines by grouping words at the same height and reading left to right. On our Ashby invoice, both pypdf and pdfplumber returned <code>Ashby Floodlights &amp; Electricals Riverside Football Club Pvt Ltd</code> as one line, because the vendor and the buyer sit side by side at the same height (top = 106.2).</p>
<ol>
<li>Extract words with boxes (<code>pdfplumber.extract_words()</code> gives <code>x0</code>, <code>x1</code>, <code>top</code>, <code>bottom</code>). Ashby's page has 89 words; "Ashby" starts at x0 = 56.7 and "Billed" at x0 = 311.8.</li>
<li>Find the gutter: project word extents onto the x-axis and look for a vertical band no word crosses across several lines. On Ashby it is around x = 300.</li>
<li>Split words at the gutter, then within each side group by <code>top</code> and sort by <code>x0</code>. The result is two clean columns of four lines each.</li>
<li>Generalise with XY-cut: recursively split the page at the widest empty gap, horizontal or vertical, then read blocks top-to-bottom, left-to-right.</li>
<li>When templates vary a lot, use a layout model that detects blocks on the page image and orders them.</li>
</ol>
<h4>Trade-offs</h4><ul><li>Coordinate rules are fast and explainable but tuned to layouts you have seen.</li><li>Layout models generalise but are heavier and can misplace a box; validate their output.</li><li>Text spanning both columns (a title, a full-width table) breaks naive gutter detection; restrict gutter search to regions.</li></ul>
<h4>Common mistakes</h4><ul><li>Assuming a different library fixes it: here both gave identical output.</li><li>Hard-coding x = 300 for all suppliers.</li><li>Passing interleaved text to an LLM and hoping it untangles which name is the vendor.</li></ul>`,
  follow: ["How would you detect that reading order went wrong in production? → Field validators fail (vendor GSTIN state does not match vendor name), and per-vendor pass rates drop.", "What does pdfplumber's layout=True do? → It keeps horizontal spacing in the text output, so columns stay visually separated."]
},
{
  q: "A client sends PDFs where some pages are digital, some are scans, and some have a text layer full of errors. How do you route each page?",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Whether you decide per page with measurable signals, and whether you know about searchable PDFs and broken font encodings.</p>
<h4>Answer</h4><ol>
<li><b>Decide per page, not per file.</b> Packets mix generated pages with scanned delivery notes.</li>
<li><b>Signal 1: characters.</b> Extract text per page. Our digital Kestrel invoice gives 727 characters; its scan gives 0. Near zero means OCR.</li>
<li><b>Signal 2: garbage.</b> A text layer can exist and still be useless: <code>(cid:NN)</code> tokens when the font has no Unicode map, or a high share of characters outside the expected scripts. Over a threshold, OCR instead.</li>
<li><b>Signal 3: is it an old OCR layer?</b> A searchable PDF is a scan with invisible OCR text on top. Signs: a full-page image under the text, OCR-style errors (l read as 1), and font names such as GlyphLessFont, which Tesseract uses for that hidden layer. Decide whether to trust it or re-OCR with better settings.</li>
<li><b>Signal 4: hidden text.</b> White or off-page text appears in the text layer but not to a reviewer, and can carry prompt injection. Compare the text layer with OCR of the rendered page on a sample, or at least drop text outside the visible page area.</li>
<li><b>Route.</b> Good text layer: cheap digital path. Otherwise: render to an image at about 300 dpi, clean it, OCR, then the same downstream steps. Record which path each page took.</li>
</ol>
<h4>Trade-offs</h4><ul><li>Re-OCRing every searchable PDF is safer but costs more; sample its quality per source instead.</li><li>Thresholds for "garbage" need tuning on real documents; too strict sends good pages to slow OCR.</li></ul>
<h4>Common mistakes</h4><ul><li>Checking only page 1 and routing the whole file.</li><li>Trusting any text layer as ground truth.</li><li>Not logging the path, so a quality drop cannot be traced to scans vs digital pages.</li></ul>`,
  follow: ["What would you monitor? → Share of pages per path, per vendor, and validator failure rate per path.", "How do you handle a rotated page? → Read the page rotation and the text direction, normalise before extraction or OCR."]
},
{
  q: "Explain how OCR works, and how you would improve accuracy on poor scans.",
  l: "core",
  a: `<h4>What they are testing</h4><p>Whether you understand the two-stage pipeline and the preprocessing that matters, rather than treating OCR as a black box.</p>
<h4>Answer</h4><p><b>Two stages.</b> Text detection finds regions containing text and returns boxes; text recognition reads the characters in each box. A classic recogniser is a CRNN: convolutional layers turn the image strip into feature columns, a recurrent layer reads them in order, and CTC decoding collapses per-column guesses into characters. Newer recognisers use transformers. Each character has a probability, which becomes a word confidence.</p>
<p><b>Improving bad scans, cheapest first:</b></p>
<ol>
<li><b>Resolution.</b> Ten-point text at 150 dpi is 10 / 72 × 150 ≈ 20.8 pixels tall; at 300 dpi ≈ 41.7. Tesseract recommends at least 300 dpi. Rescan if you can.</li>
<li><b>Deskew.</b> A projection-profile search (rotate, count dark pixels per row, maximise the variance) found the 1.8° tilt on our test scan exactly: variance 332 at 0°, 881 at 1.8°, over 41 angles.</li>
<li><b>Binarise.</b> Fixed threshold for clean scans, Otsu for automatic, adaptive for shadows on phone photos.</li>
<li><b>Denoise, crop, remove lines.</b> A speck can become a decimal point: 1500 read as 1.500.</li>
<li><b>Right language models.</b> For Hindi plus English, load both (<code>eng+hin</code>) and normalise Devanagari digits.</li>
<li><b>Engine choice.</b> Tesseract for clean scans on CPU; PaddleOCR or docTR for photos and harder layouts; cloud OCR for handwriting if data may leave.</li>
<li><b>Catch what remains.</b> Low-confidence words go to review; validators such as a GSTIN check digit and qty × price catch confident errors.</li>
</ol>
<h4>Trade-offs</h4><ul><li>Heavier models and higher dpi cost time and money per page.</li><li>Aggressive binarisation can erase faint characters; test on your documents.</li></ul>
<h4>Common mistakes</h4><ul><li>Judging by page-level mean confidence: our sample page averaged 91.4 while three key words were wrong.</li><li>Quoting character accuracy: 98% per character gives a 15-character GSTIN right only 0.98<sup>15</sup> ≈ 74% of the time.</li></ul>`,
  follow: ["Why do OCR errors look like 8→B or l→1? → Recognition confuses similar shapes, so errors keep the format and need check digits.", "When would you skip OCR for a vision-language model? → Messy layouts and handwriting, at higher cost per page and with hallucination risk (lesson 6)."]
},
{
  q: "OCR on scanned invoices sometimes misreads a GSTIN or a quantity, and mean confidence still looks high. How do you stop these errors reaching payment?",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Whether you combine confidence with independent checks and design routing around the fields that move money.</p>
<h4>Answer</h4><ol>
<li><b>Use field-level confidence.</b> Map each extracted field back to its OCR words and take the minimum word confidence, not the page mean. In our sample, the page mean was 91.4, but the three wrong words had 61, 58 and 66.</li>
<li><b>Threshold per field, chosen on data.</b> On a labelled set, measure how often fields at each confidence are wrong, then set thresholds per field. Critical fields (GSTIN, PO, totals, quantities) get stricter ones.</li>
<li><b>Validators that do not trust the OCR.</b> GSTIN: format plus check digit. Our misread 27AAKCK4B21Q1ZW fails (the B is in a digit position), and a format-keeping swap such as 27AAKCK4821Q1ZA fails the check digit alone. Quantities: qty × price = amount; 1.5 × 12.00 = 18 ≠ 18,000. Totals: lines sum to subtotal, subtotal + tax = total. PO: must exist in the PO register.</li>
<li><b>Route.</b> Any failed validator or low-confidence critical field sends the invoice to review, with the word's image crop highlighted so the reviewer checks in seconds.</li>
<li><b>Learn from corrections.</b> Store reviewer fixes as labelled data: they show which characters and vendors cause trouble and feed the golden set.</li>
<li><b>Audit auto-posts.</b> Sample a small share of auto-posted invoices for checking, and track their error rate.</li>
</ol>
<h4>Trade-offs</h4><ul><li>Tighter thresholds increase review load; validators let you loosen confidence thresholds safely because they catch confident errors.</li><li>Some errors (a wrong but valid PO) need external data to catch; integration effort pays off.</li></ul>
<h4>Common mistakes</h4><ul><li>Treating engine confidence as a calibrated probability.</li><li>Asking an LLM to "fix" OCR errors, which can produce plausible wrong values that pass the format check.</li></ul>`,
  follow: ["How would you get a calibrated confidence? → Bin predictions by confidence on labelled data and measure the actual error rate per bin.", "What does the reviewer UI need? → The PDF crop next to the field, the failing check, and one-click accept or edit."]
},
{
  q: "Design the parsing and chunking stage of a RAG system over mixed PDFs: manuals, invoices and scanned forms.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you know that parsing quality decides RAG quality, and can use layout to produce chunks that keep structure, tables and citations intact.</p>
<h4>Answer</h4><ol>
<li><b>Triage per page.</b> Digital pages: text layer with word boxes. Scans: clean the image and OCR. Record the path.</li>
<li><b>Layout.</b> Run a layout parser (Docling, Unstructured hi_res, or a cloud layout API) to get typed blocks: title, section header, paragraph, list, table, figure, page header, page footer, each with a page number and bbox.</li>
<li><b>Clean.</b> Drop page headers and footers (by type, or by repetition plus position). Repetition alone flagged look-alike table rows on our Hillford invoice, so require the top or bottom band too.</li>
<li><b>Tables.</b> Keep each table as one unit, rendered as Markdown or HTML. Stitch tables that continue across pages and drop repeated header rows.</li>
<li><b>Chunk along structure.</b> Start chunks at section headers, keep paragraphs whole, and prefix every chunk with its heading path, for example "Kestrel Catering Pvt Ltd &gt; TAX INVOICE KCPL/24-25/1043 &gt; line items".</li>
<li><b>Metadata.</b> Document type, vendor, date, page, bbox, parser version. This enables filters ("invoices from Kestrel in September") and highlighting the source in answers.</li>
<li><b>Different documents, different jobs.</b> Manuals are for question answering; invoices are better extracted into tables and queried with SQL; forms go to extraction too. Route by document type before chunking.</li>
<li><b>Evaluate parsing directly.</b> A small golden set: does the table come out with all cells, are headers dropped, is reading order right. On our sample, a layout box one point too tight lost 10 table cells; padding by 4 points recovered them.</li>
</ol>
<h4>Trade-offs</h4><ul><li>Layout models improve chunks but cost far more per page than text extraction; use them only where structure matters or there is no text layer.</li><li>Large table chunks can exceed embedding limits; split by row groups while repeating the header row.</li></ul>
<h4>Common mistakes</h4><ul><li>Fixed-size chunking that cuts tables in half.</li><li>Leaving page footers in every chunk, which pollutes retrieval.</li><li>Answering numeric invoice questions from text chunks instead of extracted tables.</li></ul>`,
  follow: ["How do you cite the source visually? → Store page and bbox per chunk and highlight the region on the rendered page.", "How do you re-process when the parser improves? → Version every chunk by parser version and re-index from stored originals."]
},
{
  q: "For a client pilot on invoices, would you use a self-hosted parser such as Docling, a cloud layout API, or a cloud prebuilt invoice model? How do you decide?",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Forward-deployed judgement: matching tools to the client's data rules, schema and timeline, and proving the choice with an evaluation instead of opinion.</p>
<h4>Answer</h4><p><b>Start from constraints, then measure.</b></p>
<ol>
<li><b>Data rules.</b> Can documents leave the client's environment or country? If not, self-hosted (Docling, Tesseract or PaddleOCR) or a cloud service deployed in an approved region. India's DPDP Act and the client's own policies decide this before accuracy does.</li>
<li><b>Schema fit.</b> A prebuilt invoice model gives totals, dates and vendor fields immediately, but it may not know Indian fields such as GSTIN, HSN codes or the client's PO format. A generic layout API gives typed blocks and key-value pairs, and you map them to your schema. Self-hosted parsers give the most control.</li>
<li><b>Volume and cost.</b> Cloud services charge per page; self-hosting costs GPU or CPU and engineering time. Estimate monthly pages and compare, showing the arithmetic.</li>
<li><b>Ops capacity.</b> A small client team may prefer managed services; a platform team may prefer owning the stack.</li>
<li><b>Run a bake-off.</b> Take 50 to 100 of the client's real invoices across vendors, digital and scanned. Label the fields once. Run each option and score field-level and document-level accuracy, plus latency and cost per page. Include the validators, since they change which errors matter.</li>
<li><b>Decide per path.</b> Often the answer is mixed: plain text-layer extraction for digital invoices from known suppliers, a parser or cloud API for scans and new templates.</li>
</ol>
<h4>Trade-offs</h4><ul><li>Prebuilt models: fastest to a demo, least control, schema gaps.</li><li>Layout APIs: flexible, still need mapping and validation.</li><li>Self-hosted: data stays in, more ops; check licences (Marker's GPL code, non-commercial LayoutLM checkpoints).</li></ul>
<h4>Common mistakes</h4><ul><li>Choosing on a vendor demo with clean sample invoices.</li><li>Ignoring licences until legal review blocks the pilot.</li><li>Scoring only field accuracy and not the share of invoices that go straight through without error.</li></ul>`,
  follow: ["What goes in the pilot report? → Accuracy by field and vendor, straight-through rate, cost per 1,000 pages with arithmetic, and the failure cases.", "How do you avoid lock-in? → Map every tool's output into your own schema and keep the validators and golden set tool-independent."]
},
{
      q: "One supplier's invoices suddenly come out of your pipeline with empty or misaligned line items. Headers are still fine. How do you diagnose and fix it?",
      l: "scenario",
      a: `<h4>What they are testing</h4>
<p>Whether you understand that a PDF table is only characters and lines, that table extraction is chosen per layout, and whether you debug with evidence (checks and per-vendor metrics) instead of guessing or reaching straight for a bigger model.</p>
<h4>Answer</h4>
<p><b>1. Confirm and scope it.</b> Look at the per-vendor dashboard: the share of invoices where the line items do not sum to the subtotal, and where qty × rate ≠ amount. If it jumped for one supplier on one date and nobody else moved, the supplier changed its template; if every supplier moved, we changed something (a library upgrade, a rendering setting).</p>
<p><b>2. Open three failing documents next to their output.</b> Render the page to PNG and print what the extractor saw: number of drawn lines and rectangles on the page, the words with their x positions, and the table the extractor returned. In our corpus, the ruled Kestrel table gives 1 table of 6 rows with the lines strategy, while the unruled Ashby table, which has 0 lines and 1 rectangle, gives 0 tables. A supplier that dropped its cell borders produces exactly the "empty table" symptom.</p>
<p><b>3. Classify the cause.</b> Typical ones: borders removed (lines strategy finds nothing); a new column (column count changes, amounts shift one column right); the table now runs onto a second page (a repeated header row appears as an item, so the row count is one too many and the sum check fails); a scan instead of a digital PDF (no text layer at all).</p>
<p><b>4. Fix with the method ladder, not a special case.</b> Lines first; if no table, column gaps on the band between the header row and the totals (on Ashby that finds edges at 222.9, 317.9, 368.5 and 453.5 pt and returns 3 correct items); multi-page stitching that drops repeated headers and page footers (Hillford: 27 + 7 rows, minus two headers, 32 items summing to 502,750.00, equal to the printed subtotal); a table-structure model or VLM only if both fail the checks.</p>
<p><b>5. Update the vendor profile and the golden set.</b> Store which method passed and the start and stop words of the table for that vendor, and add two of the new-template invoices with keyed truth to the evaluation set so a future regression is caught in CI.</p>
<p><b>6. Reprocess.</b> Re-run the affected invoices from stored files, compare old and new outputs, and send only those that still fail checks to review.</p>
<h4>Trade-offs</h4>
<p>A per-vendor template is fast and exact but breaks again at the next redesign; a generic ladder with checks is slightly slower but self-healing. Routing failures to a VLM fixes more cases immediately but costs tokens on every page and makes errors harder to spot, so it should be the last rung.</p>
<h4>Common mistakes</h4>
<ul><li>Judging the table by eye instead of by qty × rate and the subtotal sum.</li><li>Hard-coding x-coordinates for one invoice.</li><li>Fixing forward but not reprocessing the invoices already processed wrongly.</li><li>Not alerting per vendor, so one supplier's failure hides inside a healthy global average.</li></ul>`,
      follow: ["How do you detect a template change before accuracy drops? → Track a layout fingerprint per vendor (header words, column count, line count) and alert when it changes.", "What if the new invoice is a scan? → No text layer (0 characters), so route it to OCR plus a table-structure model or a VLM, and apply the same sum checks.", "How would you handle a description that wraps onto two lines? → If a row has text only in the description column and no numbers, append it to the row above."]
    },
    {
      q: "How do you extract line items reliably from PDF invoice tables, including tables without borders and tables that span pages?",
      l: "deep",
      a: `<h4>What they are testing</h4>
<p>Whether you know the concrete techniques (lines vs text strategies, whitespace columns, stitching, merged cells) and, more importantly, how you prove a table is right.</p>
<h4>Answer</h4>
<p>A digital PDF has no table object; it has characters with coordinates and, sometimes, drawn lines. So the method depends on what the page has.</p>
<ul>
<li><b>Ruled tables:</b> the lines strategy (pdfplumber's default, Camelot's "lattice") builds cells from line crossings and drops each character into its cell. On a ruled invoice it returns the exact grid with no tuning.</li>
<li><b>Unruled tables:</b> the text strategy guesses column edges from word alignment, but run on a whole page it often picks the wrong region (on our Ashby invoice it returned the address block, cutting 'Ashby Floo' | 'dlights'). Crop to the band between the header row and the totals, then cut columns at x-ranges where no word sits in any row. That whitespace projection handled Ashby's mix of left-aligned headers and right-aligned numbers.</li>
<li><b>Multi-page:</b> extract per page, keep the first header row, drop repeated headers and page headers or footers (found by text repeated on every page), then concatenate.</li>
<li><b>Merged and wrapped cells:</b> forward-fill spanning labels (pdfplumber returns None for grid positions without their own cell); glue rows that have only description text onto the row above.</li>
<li><b>Scans:</b> OCR words plus a table-structure model (Table Transformer, TableFormer in Docling) or a cloud layout API; a VLM for the hardest cases.</li>
</ul>
<p><b>Proof, not appearance:</b> every row must satisfy qty × rate = amount, the amounts must add up to the printed subtotal, numeric columns must parse, and no header row may appear among the items. On a 32-row, 2-page invoice in our corpus the stitched rows sum to 502,750.00, exactly the subtotal; a kept duplicate header would make the row count 33 and break the sum.</p>
<p>Finally, hand the LLM the table already split into cells, as Markdown (compact) or HTML (when cells span).</p>
<h4>Trade-offs</h4>
<p>Rule-based extraction is milliseconds per page and free, but brittle across layouts; models are general but cost per page and fail silently. A ladder with checks gives you the cheap path most of the time and a clear signal when to escalate.</p>
<h4>Common mistakes</h4>
<ul><li>Running the text strategy on the whole page.</li><li>Parsing amounts as floats with the thousands commas still in.</li><li>Losing a row at a page break and never noticing because no sum check exists.</li></ul>`,
      follow: ["Why give the LLM HTML instead of Markdown sometimes? → HTML can express colspan and rowspan; Markdown cannot represent merged cells.", "How do you handle a discount row inside the table? → Type rows: a row with a negative amount or no qty is an adjustment, excluded from qty × rate but included in the subtotal sum."]
    },
    {
      q: "Design the extraction step for 1 million invoice pages a month. When do you send a page to a vision-language model instead of OCR + LLM, and what does it cost?",
      l: "system design",
      a: `<h4>What they are testing</h4>
<p>Cost reasoning from first principles (tokens per page), routing judgement, and awareness of how VLMs fail.</p>
<h4>Answer</h4>
<p><b>Token arithmetic first.</b> A VLM splits the page image into patches; with roughly one token per 28 × 28 pixels, an A4 page is 682 tokens at 72 dpi, 1,260 at 100, 2,835 at 150 and 5,040 at 200. Tokens grow with area, so doubling dpi roughly quadruples cost. Provider formulas and size caps differ, so you confirm with their docs and a measured sample.</p>
<p><b>Cost with stated assumptions</b> (300 prompt tokens, 400 output tokens per page, US$3 per million input and US$15 per million output): at 150 dpi, (2,835 + 300) × 1,000 × $3/1M = $9.40 plus 400,000 × $15/1M = $6.00, about $15.40 per 1,000 pages. A text-layer call (a 727-character page is about 182 tokens at 4 characters per token) is about $7.45 per 1,000 pages. For 1 million pages: everything through the VLM at 150 dpi is about 1,000 × $15.40 = $15,400 a month; everything as text is about $7,450. If an assumed 20% of pages need the VLM: 200 × $15.40 + 800 × $7.45 = $3,080 + $5,960 = $9,040.</p>
<p><b>Routing.</b></p>
<ol>
<li>Digital PDF with a text layer: pdfplumber words and tables, then an LLM with a strict schema. Exact characters, boxes for free.</li>
<li>Scan or photo (0 text-layer characters): OCR, then the LLM. Use OCR confidences.</li>
<li>Escalate to the VLM when OCR confidence is low, when validation fails (GSTIN check, qty × rate, sum to subtotal), or for known-hard vendors (handwritten quantities, stamps).</li>
<li>Optionally send image and OCR text together, so the VLM can cross-check.</li>
</ol>
<p><b>Error control.</b> VLM mistakes are fluent: in the course's sample output, the model read every smudged character correctly but swapped two digits of the PO number (RFC-PO-7718 vs RFC-PO-7781) with no sign of doubt. So: null-not-guess in the prompt; schema-enforced output; ground every value against OCR words or the text layer; business checks (PO register, vendor master); disagreement between routes goes to review.</p>
<p><b>Operations.</b> Cache by file hash; send only the pages needed; pick the lowest dpi that passes the golden set; batch mode for backlogs; record route, model version and dpi per field for audit and reprocessing.</p>
<h4>Trade-offs</h4>
<p>VLM: best on messy inputs, simpler pipeline, but more cost per page, no per-character confidence, approximate boxes, data leaves your boundary. OCR + LLM: cheaper and inspectable, but OCR errors (B for 8, "1.500" for 1500) propagate unless validators catch them.</p>
<h4>Common mistakes</h4>
<ul><li>Rendering at 300 dpi "for safety" and paying roughly 4 times the tokens of 150 dpi.</li><li>Forgetting output tokens, which were $6.00 of the $15.40.</li><li>Treating VLM output as ground truth because it reads well.</li></ul>`,
      follow: ["How would you choose the dpi? → Run the golden set at 100, 150 and 200 dpi and take the lowest that meets the field-accuracy bar.", "What about privacy? → Invoices carry bank details and tax IDs; check contract, region and retention, redact what the model does not need, or self-host an open VLM.", "How do you reduce output tokens? → Ask for fewer keys, short key names, and no evidence fields except for money-driving fields."]
    },
    {
      q: "Your VLM extraction returned a PO number that does not exist, and nothing in the output suggested doubt. How do you stop errors like this reaching payment?",
      l: "scenario",
      a: `<h4>What they are testing</h4>
<p>Whether you treat model output as untrusted input and know the layered defences: prompt rules, grounding, deterministic validation and human review.</p>
<h4>Answer</h4>
<p><b>Why it happens.</b> A VLM predicts the most likely text for the whole page. That lets it repair a smudged digit, but it also lets it produce a plausible wrong value: in the course's sample output it returned RFC-PO-7718 where the page says RFC-PO-7781. There is no per-character confidence to warn you.</p>
<p><b>Layer 1, prompt and schema.</b> "Copy exactly as printed; if unreadable, return null; never guess", with po_number typed as optional string. This reduces guessing; it does not remove it.</p>
<p><b>Layer 2, grounding.</b> Every value must exist on the page. For a digital PDF, search the text layer: in a real run on the Kestrel invoice, the invoice number, GSTIN and date were found with their boxes, and RFC-PO-7718 was not on the page. For a scan, search the OCR words; if OCR read 7781 and the VLM 7718, the readers disagree and the field goes to review.</p>
<p><b>Layer 3, business validation.</b> The PO must exist in the PO register for this vendor and be open; the invoice quantities must not exceed what was ordered or received (the three-way match). The register check alone catches 7718.</p>
<p><b>Layer 4, review routing.</b> Any failed check sends the invoice to a person, with the field highlighted on the page and a suggested correction (the nearest open PO for that vendor), never an automatic replacement.</p>
<p><b>Layer 5, learn.</b> Log the correction, add the document to the golden set, and track the grounding-failure rate per field and vendor.</p>
<h4>Trade-offs</h4>
<p>More checks mean more review volume; tune by measuring how many wrong values each check catches versus how many correct invoices it stops. A fuzzy "closest PO" auto-fix would raise straight-through rates but could pay against the wrong order, so it should only ever be a suggestion.</p>
<h4>Common mistakes</h4>
<ul><li>Asking the model to "double-check" and trusting the second answer.</li><li>Grounding with exact match only, so formatting differences ("PO Number: RFC-PO-7781") cause false alarms; normalise both sides.</li><li>Only validating format: RFC-PO-7718 is a perfectly well-formed PO number.</li></ul>`,
      follow: ["Could you ask the VLM for bounding boxes instead? → Yes, some models output boxes, but they are approximate; verify the text inside the box with OCR or the text layer.", "What if the PO register is out of date? → Treat 'PO not found' as review, not rejection, and alert if the rate rises for a buyer."]
    },
    {
      q: "Design the extraction schema for supplier invoices in India. Which fields, types and nullability rules would you choose, and why?",
      l: "core",
      a: `<h4>What they are testing</h4>
<p>Whether you design the output contract from downstream needs, choose types that preserve meaning, and know where schemas stop and validation starts.</p>
<h4>Answer</h4>
<p><b>Fields from use.</b> Identity: vendor, vendor_gstin, buyer_gstin. Document: invoice_number, invoice_date. Order: po_number. Money: currency, subtotal, cgst, sgst, igst, total. Lines: description, hsn, qty, unit_price, amount. Each one feeds something: matching needs PO and quantities; the GST rule needs both GSTINs and the split taxes.</p>
<p><b>Types.</b></p>
<ul>
<li>Codes as strings: HSN 0902 would become 902 as an integer; KCPL/24-25/1043 is not a number.</li>
<li>Money as Decimal, so sums are exact.</li>
<li>GSTIN with a pattern: 2 digits, 5 letters, 4 digits, letter, entity character, Z, check character. In a real run the pattern rejects the OCR misread 27AAKCK4B21Q1ZW before any checksum.</li>
<li>Dates as printed, normalised in code; separate cgst, sgst and igst so the intrastate/interstate rule is a simple check.</li>
<li>currency as an ISO 4217 code (INR), mapped from ₹, Rs. or INR.</li>
</ul>
<p><b>Nullability.</b> po_number, buyer_gstin and the tax fields are optional, with descriptions like "if printed, else null; never guess". A null is visible and cheap; a guess flows into payment.</p>
<p><b>Descriptions</b> are instructions the model sees for each field: "exactly as printed", "no thousands separators", "keep leading zeros".</p>
<p><b>Enforcement.</b> Generate JSON Schema from one Pydantic class; the API constrains decoding to it, and Pydantic validates again in code (the course run shows it rejecting the misread GSTIN, while letting qty = 1.5 through because it is a valid positive number: that is arithmetic's job).</p>
<p><b>Metadata.</b> schema_version, raw strings next to normalised values, source route (text, OCR, VLM), and optional evidence snippets for money fields.</p>
<h4>Trade-offs</h4>
<p>More fields cost output tokens and create more places to be wrong; evidence fields help grounding and review but add tokens. Strict provider modes may require every field to be listed as required-but-nullable.</p>
<h4>Common mistakes</h4>
<ul><li>Floats for money.</li><li>Letting the model reformat dates.</li><li>One "tax" field, which hides the IGST rule.</li><li>No schema version, so evals compare different contracts.</li></ul>`,
      follow: ["How do you add a field later? → Add it as optional with a new schema_version; backfill by re-running extraction only where needed.", "Where does qty × rate = amount live? → In validation code; JSON Schema cannot express cross-field arithmetic."]
    },
    {
      q: "Finance reports that some invoices from one vendor were booked a month late. Extraction looked correct. How do you find and fix the cause?",
      l: "scenario",
      a: `<h4>What they are testing</h4>
<p>Debugging data bugs that raise no errors, knowledge of date locale pitfalls, and the habit of keeping raw values so fixes can be replayed.</p>
<h4>Answer</h4>
<p><b>1. Compare raw and stored.</b> Pull the affected records with the printed date string and the stored date. If raw values were not kept, start keeping them now. In our corpus the vendor Hillford prints <code>2026-10-11</code> (ISO, 11 October) and the stored date is 2026-11-10.</p>
<p><b>2. Reproduce in isolation.</b> The normaliser calls <code>dateutil.parser.parse(s, dayfirst=True)</code> because Indian invoices are day-first. Real run: "14/09/2026" → 2026-09-14 (fine), "2026-10-11" → 2026-11-10 (wrong). dayfirst also applies to ISO-looking strings, so the month and day are swapped whenever the day is 12 or less.</p>
<p><b>3. Fix the rule.</b> If the string matches YYYY-MM-DD, parse it as ISO; otherwise parse day-first and also month-first, and if the two differ set ambiguous = true. Real run: "03/10/2026" → 2026-10-03 with ambiguous = True; "21/10/26" → 2026-10-21, not ambiguous because 21 cannot be a month.</p>
<p><b>4. Tests from real strings.</b> Add every date format seen in the corpus as a unit test: "14/09/2026", "03 Oct 2026", "2026-10-11", "03/10/2026", "21/10/26".</p>
<p><b>5. Repair history.</b> Re-normalise all stored raw dates with the fixed function, diff old against new, and send changed records with financial impact (due dates, period close) to finance for correction. Because raw strings were stored, no model call is needed.</p>
<p><b>6. Monitor.</b> Alert on ambiguous-date rate per vendor and on dates far from the receipt date (an invoice dated a month after it arrived is suspicious).</p>
<h4>Trade-offs</h4>
<p>Asking the LLM to output ISO dates moves the locale guess into the model, where it is invisible; keeping parsing in code is testable. A per-vendor date-format setting removes ambiguity but needs maintenance; use it for high-volume vendors whose dates are often ambiguous.</p>
<h4>Common mistakes</h4>
<ul><li>Switching to dayfirst=False, which breaks 03/10/2026 for Indian vendors.</li><li>Fixing the code without reprocessing the records already stored.</li><li>Not storing the raw string, which makes the repair impossible without re-extraction.</li></ul>`,
      follow: ["Which check would have caught it sooner? → Invoice date after the received date, or more than a few days from it.", "How would you treat '1.500' in a quantity column? → Resolve with arithmetic (amount ÷ unit price), flag it, and send the suggestion to review."]
    },
{
      q: "Design the validation layer that sits after LLM extraction in an invoice-processing pipeline for a source-to-pay product.",
      l: "system design",
      a: `<h4>What they are testing</h4>
<p>Whether you keep judgement out of the model, know which rules exist in accounts payable, order them sensibly, and design failures that a clerk can act on.</p>
<h4>Answer</h4>
<p>The extractor gives me a schema-valid record. Schema-valid is not correct, so a deterministic rules layer runs next, cheapest first:</p>
<ol>
<li><b>Format and checksums.</b> GSTIN regex plus its mod-36 check character, PAN and IFSC formats, dates that parse. On our sample corpus, an OCR misread of B for 8 in a GSTIN already fails the format, and a wrong last character fails the checksum.</li>
<li><b>Arithmetic reconciliation.</b> qty × price = amount per line (₹0.50 tolerance), lines sum to subtotal and subtotal + taxes = total (₹1). This turns a misread "1.500" into a flagged line instead of a wrong posting.</li>
<li><b>Tax rules.</b> Supplier state (first two GSTIN digits) different from the buyer's means IGST, else CGST + SGST. The Ashby sample invoice passes every arithmetic check and fails this one: 29 to 27 billed as CGST + SGST.</li>
<li><b>Master data.</b> GSTIN must match an approved supplier; the name is a fuzzy confirmation (93.5 for "and" vs "&amp;" in the real run, 65.0 for a different "Kestrel Caterers"). Bank details must match the vendor master: a changed bank account is a classic fraud signal and always goes to a person.</li>
<li><b>PO and receipts.</b> PO exists, is open, belongs to this supplier, currency matches; then the three-way match per PO line against goods receipts. In the sample packet, 24 invoiced against 22 delivered holds ₹37,000.</li>
<li><b>Duplicates.</b> File hash, then (supplier GSTIN, normalised invoice number) as a hard key; same supplier + amount + close date only as a warning.</li>
</ol>
<p>Every rule returns pass, hard fail (block) or soft warning (reviewer decides), with a message that contains the numbers: "IGST expected: supplier state 29, buyer 27". Results are stored with the rule version, so any decision can be replayed. A failed field may be re-read once (crop and re-OCR, or re-ask the model for that field) and the new value is accepted only if it passes.</p>
<h4>Trade-offs</h4>
<ul>
<li>Tight tolerances catch more errors but flag legitimate rounding; set them from corrected historical data.</li>
<li>Rules are cheap and explainable but need maintenance when tax law or policy changes; keep them as versioned config where possible.</li>
<li>Some rules need context the document may not contain (place of supply differs from the buyer's state for some shipments), so make those warnings, not blocks.</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Asking the LLM "is this invoice valid?" Non-deterministic and unauditable.</li>
<li>Letting the model silently "fix" a value until it passes.</li>
<li>Only checking arithmetic: the most expensive errors (wrong tax type, undelivered goods, duplicates) are arithmetically perfect.</li>
<li>Fuzzy name matching without GSTIN: two real firms can have similar names.</li>
</ul>`,
      follow: ["Where would the three-way match live if goods receipts arrive days after the invoice? → Hold the invoice in a 'waiting for receipt' state and re-run the match on each new GRN event, with an ageing alert.", "How do you test the rules themselves? → Unit tests per rule with real passing and failing documents, including the planted errors, run in CI with the rule version.", "What if a supplier is legitimately exempt from a rule? → Per-vendor overrides stored as data with an owner and expiry date, never as code edits."]
    },
    {
      q: "An invoice was paid. Its arithmetic was perfect and its GSTIN was valid. Finance now says it should never have been paid. What might your pipeline have missed, and how would you find out?",
      l: "scenario",
      a: `<h4>What they are testing</h4>
<p>Whether you know that the costliest invoice errors are internally consistent, and whether you investigate with evidence instead of blaming the model.</p>
<h4>Answer</h4>
<p>First, pull the audit trail for that invoice: extracted record, every rule result with its version, the confidence scores, whether it went straight through or was reviewed, and the source pages. Then check the usual suspects, all of which pass arithmetic and checksums:</p>
<ol>
<li><b>Wrong tax type.</b> An interstate supply billed as CGST + SGST, like the Ashby sample (supplier state 29, buyer 27). The total is the same, 46,440 + 46,440 = 92,880 = 18% of 516,000, so only a tax rule catches it.</li>
<li><b>Goods not delivered.</b> The invoice matched the PO (two-way) but nobody compared it with the goods receipt. In the sample packet: 24 ordered, 24 invoiced, 22 delivered, ₹37,000.</li>
<li><b>Duplicate.</b> The same invoice re-sent as a new scan or a re-exported PDF: different file hash, same supplier and invoice number. Was the business key checked, and was the invoice number normalised (spaces, slashes, leading zeros)?</li>
<li><b>Bank details changed.</b> Valid supplier GSTIN, but a new account number on the invoice. Was it compared with the vendor master?</li>
<li><b>Credit note or proforma misrouted</b> as an invoice by the classifier.</li>
<li><b>Valid but wrong value.</b> A GSTIN that passes its checksum but belongs to another supplier, or a PO number that exists but is not this supplier's.</li>
</ol>
<p>Once the cause is found, I write the missing rule, add this invoice to the golden set and the rule's tests, and replay the rule over past straight-through invoices to find others like it.</p>
<h4>Trade-offs</h4>
<p>Each new hard rule raises the review rate. I check the replay results first: if a rule would flag 1 in 1,000 past invoices and most of those are real problems, it is a hard rule; if it flags many legitimate ones, it starts as a warning.</p>
<h4>Common mistakes</h4>
<ul>
<li>Assuming an extraction error and retraining or re-prompting, when the document itself was wrong.</li>
<li>Fixing the single invoice without replaying the rule over history.</li>
<li>Measuring only straight-through rate, so nobody audits auto-posted invoices.</li>
</ul>`,
      follow: ["How would you have caught it before payment without a new rule? → Random audit of a sample of straight-through invoices, which also measures the escape rate.", "Who owns rule changes? → Finance owns the policy; engineering owns the code, tests and rollout behind a version flag."]
    },
    {
      q: "How do you decide which extracted documents need a human, and how would you increase straight-through processing safely?",
      l: "system design",
      a: `<h4>What they are testing</h4>
<p>Whether you can combine confidence and rules into a gate, choose a threshold with data, and treat STP as something earned with evidence.</p>
<h4>Answer</h4>
<p><b>Signals per field.</b> OCR word confidence for scans, token log-probabilities where the API exposes them, agreement between two extractors (in the course samples, the OCR + LLM and VLM outputs disagree on exactly the three wrong values), and the rules layer as hard signals. Self-reported model confidence is the weakest signal.</p>
<p><b>The gate.</b> A document goes to review if any important field is below its threshold or any hard rule fails; otherwise it posts straight through. Thresholds are per field: strict for totals, GSTINs and PO numbers, loose for descriptions.</p>
<p><b>Choosing the threshold.</b> On a labelled set, sweep thresholds and record review rate and escape rate (wrong documents among those auto-posted). In the course simulation with assumed error rates (400 invoices): rules only gives 85.5% straight-through with 29 wrong; rules + 0.85 gives 76.2% with 8 wrong (2.62%); 0.90 gives only 35.2% straight-through. Removing the rules at 0.85 leaves 24 wrong, three times as many. Pick the point that minimises review cost plus escape cost, using finance's numbers for both.</p>
<p><b>Calibrate.</b> Check that fields scored 0.9 are right about 90% of the time; fix with isotonic regression or temperature scaling per field.</p>
<p><b>Raising STP safely.</b> Start in shadow mode with 100% review. Open the gate per vendor once its history is clean, keep new vendors, high amounts and credit notes always in review, audit a random sample of auto-posted documents to measure escapes, and feed every reviewer correction back into the golden set and calibration.</p>
<h4>Trade-offs</h4>
<ul>
<li>A document-level OR gate compounds: with 7 fields, even a 10.6% per-field flag rate on correct fields flags about 54% of good documents (1 − 0.894<sup>7</sup>).</li>
<li>A second extractor improves detection but doubles cost; use it only on high-value or low-confidence documents.</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>One global threshold for all fields.</li>
<li>Reporting STP without the escape rate.</li>
<li>Trusting confidence alone: confident inventions, like the sample VLM's PO number RFC-PO-7718, only fail a master-data rule.</li>
</ul>`,
      follow: ["What does the review screen need? → Page image with the field's bounding box, only flagged fields highlighted, reason shown, keyboard-first fix or confirm, and every action stored as a correction event.", "How do you know reviewers are not rubber-stamping? → Seed the queue with known errors and measure the catch rate per reviewer."]
    },
    {
      q: "After a model upgrade, your straight-through processing rate went from 70% to 90%. Should you celebrate?",
      l: "scenario",
      a: `<h4>What they are testing</h4>
<p>Whether you know STP is a volume metric that is trivially gamed, and what evidence you would collect before trusting it.</p>
<h4>Answer</h4>
<p>Not yet. STP rises for two very different reasons: the new model makes fewer errors, or the gate lets more errors through. I would check:</p>
<ol>
<li><b>Escape rate.</b> Audit a random sample of the newly straight-through documents against the source. If wrong-among-auto went up, the gain is fake.</li>
<li><b>Calibration shift.</b> A new model may simply report higher confidence for the same accuracy. If thresholds stayed at 0.85 while scores moved up, more documents pass. Re-run calibration on the golden set: are fields scored 0.9 still right about 90% of the time?</li>
<li><b>Golden set scores.</b> Per field, per line item, per document, per vendor and per layout, against the old model. Did document-level accuracy actually rise?</li>
<li><b>Rule failure rates.</b> If checksum and qty × price failures dropped, the model really reads better. If rule failures are unchanged but confidence rose, be suspicious.</li>
<li><b>Mix change.</b> Did traffic change in the same week (a large clean vendor ramping up)? Compare per vendor.</li>
</ol>
<p>The course simulation shows how much the gate matters: with assumed error rates, keeping 0.85 but removing the rules raises straight-through from 76.2% to 80.2% and triples the wrong auto-posted invoices from 8 to 24. A higher STP number alone says nothing about which of these happened.</p>
<p>What I would tell the business: the upgrade is a candidate, not a win. We keep the old model's thresholds frozen for a week, run the audit and the golden-set comparison, and only then report STP together with the escape rate and per-vendor results. If both look good, we re-tune the thresholds for the new model's calibration and roll it out vendor by vendor.</p>
<h4>Trade-offs</h4>
<p>Auditing costs reviewer time, but a small random sample each week is far cheaper than finding escapes in a month-end reconciliation.</p>
<h4>Common mistakes</h4>
<ul>
<li>Upgrading the model without re-running calibration and the golden set in CI.</li>
<li>Reporting STP without escape rate.</li>
<li>Comparing weeks with a different vendor mix.</li>
</ul>`,
      follow: ["How large an audit sample? → Large enough that the escape-rate confidence interval is narrower than the change you care about; compute it with √(p(1 − p) ÷ n).", "What would you put in the rollout plan? → Shadow run, per-field calibration, golden-set gate in CI, then open the gate for a few vendors first."]
    },
    {
      q: "How do you evaluate a document extraction system? Which metrics would you report?",
      l: "core",
      a: `<h4>What they are testing</h4>
<p>Whether you go beyond one accuracy number: golden data, field-appropriate comparators, line-item matching, compounding, slices and regression gates.</p>
<h4>Answer</h4>
<p><b>Golden set.</b> A few hundred real documents stratified by vendor and layout, double-keyed with disagreements adjudicated, nulls recorded, split into dev (for tuning) and test (only scored).</p>
<p><b>Comparators per field type.</b> Exact for IDs (GSTIN, invoice number, PO); parsed numbers for amounts ("143,370.00" equals 143370.0); ISO dates parsed with day-first; normalised fuzzy (ANLS) only for free text. ANLS gives a wrong PO number (RFC-PO-7718 vs RFC-PO-7781) 0.818 on the course samples, which is fine for a description and wrong for an ID.</p>
<p><b>Line items.</b> Match predicted lines to true lines first (by description, then amount; the Hungarian algorithm gives the best one-to-one pairing), then score qty, price and amount per pair and count missed and extra lines. Position-based scoring turns one dropped line into many wrong ones.</p>
<p><b>Four levels.</b> Per-field accuracy (or precision and recall, so invented values are separated from missed ones), line-item precision and recall, document-level exact (every field right), and all of these per slice. Document level compounds: in the course simulation with assumed error rates, fields are 92.8–99.5% right but only 78.2% of documents fully right; the product of the field accuracies is ≈ 0.779.</p>
<p><b>Uncertainty.</b> Report intervals: 78.2% on 400 documents is about ±4.1 points at 95%.</p>
<p><b>The gate.</b> Score the review router as a classifier: in the same simulation at 0.85, precision 83.2% and recall 90.8% for "this document is wrong".</p>
<p><b>Regression.</b> Run the golden set in CI on every prompt, model, OCR or parser change, with per-field and per-slice bars.</p>
<h4>Trade-offs</h4>
<ul>
<li>Bigger golden sets give tighter intervals but cost labelling time; grow them from reviewer corrections.</li>
<li>Weighting fields by business cost is more meaningful than a flat average but needs agreement with finance.</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>One "accuracy" number with no definition.</li>
<li>Tuning prompts on the test documents.</li>
<li>Ignoring nulls, so hallucinated fields go unmeasured.</li>
</ul>`,
      follow: ["How do you find label errors in the golden set? → Review every 'failure' where two strong extractors agree against the label, and measure keyer agreement.", "What online metrics complement the golden set? → Review correction rate per field and vendor, escape rate from audits, STP and rule failure rates."]
    },
    {
      q: "A new prompt improves overall field accuracy by 1.5 points on your 400-document golden set, but after release finance complains that more invoices need fixing. What happened?",
      l: "scenario",
      a: `<h4>What they are testing</h4>
<p>Whether you understand noise, slices, field weighting and the gap between offline evaluation and production traffic.</p>
<h4>Answer</h4>
<ol>
<li><b>Was the 1.5 points real?</b> With 400 documents, a rate near 78% has a standard error of √(0.782 × 0.218 ÷ 400) ≈ 0.021, so a 95% interval is about ±4.1 points. A 1.5-point change is within noise. Use a paired comparison on the same documents (which document flipped from right to wrong) before claiming a gain.</li>
<li><b>Which fields moved?</b> An average can rise while a costly field falls: descriptions improve, totals or GSTINs get worse. Finance feels the second. Report per field, weighted by what an error costs.</li>
<li><b>Which slices moved?</b> Break down by vendor and layout. The course's real table-extraction run shows how different layouts behave: the ruled Kestrel table is found, the unruled Ashby table is missed with the lines strategy, the two-page Hillford table gives all 32 rows. A prompt can help one layout and hurt another.</li>
<li><b>Document level.</b> Field accuracy can rise while fully correct documents fall, if errors spread across more documents instead of clustering.</li>
<li><b>Golden set vs traffic.</b> Is the golden set still representative? A new vendor template in production may not be in it at all.</li>
<li><b>Calibration.</b> If the new prompt changed confidence scores, the review gate may now let more wrong documents through, or send more to review.</li>
</ol>
<p>Fix: roll back or flag the prompt, add the documents finance fixed to the golden set, add per-field and per-slice bars to the CI gate, and require paired significance before release.</p>
<h4>Trade-offs</h4>
<p>Stricter release gates slow iteration; per-slice bars on small slices are noisy. Set bars only where a slice has enough documents, and watch the rest online.</p>
<h4>Common mistakes</h4>
<ul>
<li>Shipping on an average without an interval.</li>
<li>No per-field or per-vendor breakdown.</li>
<li>Treating the golden set as frozen while traffic changes.</li>
</ul>`,
      follow: ["How would you make the comparison paired? → Score both prompts on the same documents and count right-to-wrong and wrong-to-right flips; test the flips, not two averages.", "How do you keep CI cost down? → Cache extraction results by document hash and pipeline version, and re-run only what changed."]
    },
    {
      q: "Design document classification and splitting for an accounts-payable inbox that receives mixed PDFs: invoices, purchase orders, delivery notes, credit notes and things you have never seen.",
      l: "system design",
      a: `<h4>What they are testing</h4>
<p>Whether you separate dedupe, page classification, splitting and routing; build a cost-aware cascade; handle unknown and look-alike types; and keep it auditable.</p>
<h4>Answer</h4>
<ol>
<li><b>Ingest and dedupe.</b> Store each file once by SHA-256 of its bytes; a seen hash stops here. The hash is also the idempotency key for the whole run.</li>
<li><b>Classify pages, not files.</b> A cascade: ordered keyword rules first (most specific phrases first: credit note, delivery challan, purchase order, then plain invoice), then template fingerprints for known vendors, then a trained text or embedding classifier, and a VLM with an "unknown" label only for pages nothing else could place. On the course packet, three regex rules labelled PO, invoice and delivery challan correctly, 3 of 3, at zero cost. A VLM reading the same 3 pages at 100 dpi would read about 3 × 1,260 = 3,780 image tokens just for labels.</li>
<li><b>Split.</b> Label each page start or continue. Start when the type or document number changes or a page says "Page 1 of N"; continue on "Page 2 of N", a repeated table header or the same document number. The real Hillford invoice keeps its two pages together through its "Page 1 of 2 / Page 2 of 2" footers.</li>
<li><b>Route.</b> Each type maps to a schema, pipeline and queue: invoice to extraction and validation, PO to the PO store, delivery note to goods receipts, credit note to its own flow that reduces liability, unknown to a person.</li>
<li><b>Store page ranges.</b> Each document is (packet hash, page range, type, classifier version). A corrected split is a re-cut, not a re-upload.</li>
</ol>
<h4>Trade-offs</h4>
<ul>
<li>Rules are free and explainable but brittle to new headings; models generalise but cost money and need labels.</li>
<li>Open-set rejection thresholds trade unknown-queue volume against misroutes; tune on held-out pages, and err toward unknown for money-moving types.</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Classifying whole files, so a packet becomes one long "invoice".</li>
<li>A closed label set, so a lease agreement becomes an invoice.</li>
<li>No separate credit-note label.</li>
<li>Evaluating only page accuracy; measure document exactness (every boundary right) too.</li>
</ul>`,
      follow: ["How do you detect that a new document type has started arriving? → Watch the unknown rate and cluster unknown pages by embedding; a growing cluster is a new type.", "How would downstream steps signal a misroute? → A 'invoice' that fails the schema or has no total and tax is flagged as a possible misroute, not only as an extraction error."]
    },
    {
      q: "For a month, one supplier's credit notes were paid as if they were invoices. Diagnose it and prevent it from happening again.",
      l: "scenario",
      a: `<h4>What they are testing</h4>
<p>Whether you understand look-alike document types, ordered classification rules, downstream signals that catch misroutes, and remediation.</p>
<h4>Answer</h4>
<p><b>Diagnose.</b> Pull the classifier evidence stored for those documents. With ordered keyword rules, the likely cause is that a generic rule fired first: the page says "CREDIT NOTE against INVOICE No. …" and the plain <code>INVOICE</code> pattern matched because no credit-note rule existed or it came later. With a model classifier, credit notes may have been rare or missing in training data, so the nearest class was invoice. Check whether the supplier changed its template that month (a new heading such as "Credit Memo").</p>
<p><b>Why validation did not catch it.</b> A credit note's arithmetic reconciles perfectly and its GSTIN is valid. The signals that should have fired: a reference to an earlier invoice number, amounts that reduce a balance, and a duplicate-like match with the original invoice (same supplier, same lines). Our pipeline treated those as warnings or did not check them.</p>
<p><b>Fix now.</b> Find every affected document by replaying the corrected classifier over the month, raise recovery with the supplier, and reverse the postings.</p>
<p><b>Prevent.</b></p>
<ul>
<li>A dedicated credit-note label and rule, checked before the invoice rule, with variants (credit memo, CN). Same for debit notes and proforma invoices.</li>
<li>A routing rule: any document referencing a previous invoice number goes to review unless it is classified with strong evidence.</li>
<li>Add the affected documents to the golden set and the classifier tests; add a CI check for look-alike types.</li>
<li>Monitor volume per type per vendor: credit notes dropping to zero for a vendor that used to send them is a signal.</li>
</ul>
<h4>Trade-offs</h4>
<p>Sending all referencing documents to review raises review load; restrict it to vendors or amounts above a limit once the new rule has a clean record.</p>
<h4>Common mistakes</h4>
<ul>
<li>Fixing the classifier without replaying history.</li>
<li>Relying on arithmetic checks, which credit notes pass.</li>
<li>Not logging which rule fired, which makes diagnosis guesswork.</li>
</ul>`,
      follow: ["How would a VLM classifier handle this? → Include credit note and unknown in the label list and ask for evidence text; still check its output against the rule-based reference to an earlier invoice.", "What metric would have caught it within a day? → Per-vendor, per-type volume compared with its history, plus a review sample of each new type pattern."]
    },
{
  q: "Supplier onboarding forms arrive as PDFs and phone-camera scans, with checkboxes, a signature, a handwritten date, PAN, GSTIN and bank details. Design the extraction and the data handling.",
  l: "scenario",
  a: `<h4>What they are testing</h4><p>Whether you know that forms carry meaning in marks rather than words, that "signature" hides three different checks, and that personal data needs a design, not a regex at the end. AI Module 11, lesson 12.</p>
<h4>Answer</h4><ol>
<li><b>Cheapest exact reader first.</b> If the PDF has fillable fields, <code>pypdf</code>'s <code>get_fields()</code> returns each checkbox as <code>/Yes</code> or <code>/Off</code>. If it is a digital PDF with drawn ticks, read the vector shapes: on Riverside's Ashby form, pdfplumber's text lists "Catering Electrical Ground services Security" with no tick, but 6 rectangles of 10 to 13 points plus a count of line segments inside each (0, 2, 0, 0 and 0, 2) give category Electrical and MSME No. On scans, deskew, locate the boxes from a per-version template or a layout model, and measure dark-pixel share inside each box with a cut-off calibrated on labelled empty and ticked boxes.</li>
<li><b>Group rules.</b> Single-choice groups (MSME Yes/No) must have exactly one tick; zero or two goes to review. This also catches "ticked, crossed out, ticked another".</li>
<li><b>Handwriting.</b> Handwritten dates and names go through a handwriting-capable recogniser (ICR) or a vision-language model, with a confidence. Parse dates with the locale rule: "21/10/26" is 2026-10-21 either way, but "03/10/2026" is not, so handwritten ambiguous dates are never auto-approved.</li>
<li><b>Signature.</b> Automate presence only (ink in the region). Matching against a specimen is a person's job, perhaps model-assisted. A certificate-based digital signature in the PDF can be verified exactly with code. Store which of the three was done.</li>
<li><b>Identifiers.</b> Validate formats: GSTIN checksum, PAN shape, IFSC shape, and cross-check that the PAN equals GSTIN characters 3 to 12.</li>
<li><b>Personal data.</b> Mask before anything leaves the extraction service: GSTIN first, because it contains the PAN, then PAN, email, IFSC, account numbers. Raw values go to an encrypted vault with its own access log; the supplier record keeps a reference. Retention: tax records for the period tax law requires, personal data erased when the purpose ends, per the DPDP Act.</li>
</ol>
<h4>Trade-offs</h4><ul><li>Templates per form version are exact but break when the form changes; a layout model generalises but needs confidence checks.</li><li>Sending images to an external vision model is easiest for handwriting, but the image contains unmasked PII, so you need a provider with no retention and the right data region, or an in-house model.</li></ul>
<h4>Common mistakes</h4><ul><li>Extracting text and asking an LLM "which box is ticked?": the text has no tick.</li><li>Claiming "signature verified" from a presence check.</li><li>Masking PANs but leaving GSTINs, which leak the PAN.</li></ul>`,
  follow: ["How do you choose the dark-pixel cut-off? → From a labelled sample of empty and ticked boxes from your own scanners, re-checked when the scanner fleet changes.", "A new form version moves the boxes. How do you notice? → Detect the version (title, layout fingerprint) and alert when single-choice groups start showing zero or two ticks.", "Where does the vault key live? → In a key-management service, with decrypt access limited to the payments service and audited."]
},
{
  q: "Your PII filter masks PAN numbers, yet an auditor finds supplier PANs in your LLM prompt logs. What happened and how do you fix it?",
  l: "security",
  a: `<h4>What they are testing</h4><p>Whether you understand that identifiers nest and that masking is a recall problem, not a one-regex job. AI Module 11, lesson 12; AI Module 8, lesson 6.</p>
<h4>Answer</h4><p>The most likely cause is the GSTIN. An Indian GSTIN is 2 digits of state code, the 10-character PAN, an entity code, the letter Z and a check character: Ashby's <code>29AFAPA7712M1ZF</code> contains its PAN <code>AFAPA7712M</code>. A PAN pattern with word boundaries does not match inside the GSTIN (correctly, or it would corrupt it), so every unmasked GSTIN leaks the PAN.</p>
<p>Other likely leaks: PANs split across lines by the text layer, OCR misreads (a PAN with an O for a 0 no longer matches the pattern), PANs inside file names or email subjects that are added to the prompt, and the logs themselves storing the pre-masking text.</p>
<p>Fix: mask GSTINs first, then PANs; add checksum or context-word detection for misread variants; run masking on every field that goes into a prompt, including metadata; mask before logging; and add a canary test to CI with known identifiers that must never appear in prompts or logs. Then scan existing logs, purge or mask them, and record the incident as a data-protection event.</p>
<h4>Trade-offs</h4><p>Aggressive patterns mask harmless numbers (order references), which can hurt extraction quality if the model needs them. For accounts payable, a masked order number is a small cost; a leaked PAN is a compliance incident. Favour recall and give the model typed placeholders like <code>[PAN]</code> so it still understands the structure.</p>
<h4>Common mistakes</h4><ul><li>Testing the masker only on clean, one-identifier-per-line text.</li><li>Masking the prompt but logging the raw request.</li></ul>`,
  follow: ["Would a library like Microsoft Presidio have caught it? → Only with a custom recogniser for GSTIN; it ships generic entities, and Indian IDs need your own patterns and checksums.", "Should the model ever see the real PAN? → Only if the task needs it; usually the vault reference is enough and the payment system resolves it."]
},
{
  q: "Design a system that turns recorded support calls into structured refund records for a ticketing company.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you treat audio as another document type with its own pipeline, and judge it by field correctness and money risk rather than by word error rate. AI Module 11, lesson 13.</p>
<h4>Answer</h4><ol>
<li><b>Capture.</b> Recordings land in object storage with call metadata (caller number, agent, time). Prefer separate channels for caller and agent. Phone audio is usually 8 kHz, so pick a recogniser that handles narrowband speech.</li>
<li><b>Voice activity detection</b> trims silences, cutting cost and stopping the recogniser from inventing text in pauses.</li>
<li><b>Batch speech recognition</b> after the call: more accurate and cheaper than streaming, and a refund record can wait minutes. Use a custom vocabulary for booking prefixes, team and stadium names.</li>
<li><b>Diarisation and word timestamps</b>, so each word has a speaker and a time.</li>
<li><b>Normalisation</b>: spoken numbers to digits ("eighteen hundred" to 1800, "double seven" to 77, "one point five lakh" to 150000), split digits joined.</li>
<li><b>Schema extraction</b>: booking ID, intent, reason, amount, with each field linked to its time span.</li>
<li><b>Validation</b>: booking exists, amount equals the stored ticket value, the event really was postponed or cancelled. Failures and low confidence go to a reviewer who can play the exact two seconds.</li>
<li><b>Action</b>: approved records create refunds through the payment system with an idempotency key (booking ID + refund reason).</li>
</ol>
<p>Why validation is central: in the course's sample, two transcripts both had a WER of 0.182, but one produced a refund of 1800 and the other 8000, because "eighteen" was heard as "eighty". The text was valid; only the booking record could expose it.</p>
<h4>Trade-offs</h4><ul><li>Streaming gives instant results but lower accuracy; only needed when an agent must respond live.</li><li>A multilingual model is simpler; an Indian-language model may be better on Hinglish. Measure both on your own calls, sliced by language mix.</li></ul>
<h4>Common mistakes</h4><ul><li>Reporting WER as the quality number.</li><li>Letting diarisation errors assign the agent's offer to the caller.</li><li>Recording card details read aloud.</li></ul>`,
  follow: ["How do you score it? → Normalised WER for the recogniser, entity accuracy per field, and the rate of wrong refunds after validation, on a weekly labelled sample.", "How do you handle consent? → Announce recording and purpose at call start; keep audio only as long as needed; mask identifiers in transcripts."]
},
{
  q: "Your speech-recognition vendor reports a 9% word error rate on your calls. Product wants to auto-approve refunds. What do you say?",
  l: "core",
  a: `<h4>What they are testing</h4><p>Whether you can explain why an aggregate text metric does not predict business correctness. AI Module 11, lesson 13.</p>
<h4>Answer</h4><p>WER is (substitutions + deletions + insertions) divided by reference words. It weights every word equally and says nothing about which words were wrong. In the course's sample call (22 words), one transcript scored 0.091 after normalisation, about the vendor's number, and still turned "eighteen hundred" into "eighty hundred": a refund of 8000 instead of 1800. Another transcript scored 0.182 only because it wrote the booking number as separate digits; after joining them it scored 0.0.</p>
<p>So before auto-approving, measure what matters: accuracy of the booking ID and amount fields on a labelled sample of real calls, sliced by language mix and line quality; and the rate of wrong refunds after the business rules run. Then auto-approve only where the amount matches the stored ticket value exactly and confidence is high, and send the rest to review. Earn a higher automation rate as the measured wrong-refund rate stays low.</p>
<h4>Trade-offs</h4><p>More review costs agent time; fewer reviews risks paying wrong amounts. The amount check against the booking makes most auto-approvals safe, because the money field is verified by data outside the transcript.</p>
<h4>Common mistakes</h4><ul><li>Comparing WER without normalising both sides.</li><li>Using the vendor's benchmark audio instead of your own calls.</li></ul>`,
  follow: ["What would you use instead of WER for Hindi or Hinglish? → Transliterate to one script, then report WER or character error rate, plus entity accuracy.", "What if there is no booking record to check against? → Then the amount is never auto-approved; use a confirm-back on the call or a reviewer."]
},
{
  q: "Design the document ingestion and extraction system for a source-to-pay platform: invoices, purchase orders, delivery notes and supplier forms arrive by email, portal and scanner, and validated records must reach the customer's ERP.",
  l: "system design",
  a: `<h4>What they are testing</h4><p>Whether you can design an end-to-end, reliable, cost-aware pipeline where models are a few steps among many, and defend each choice with numbers. AI Module 11, lesson 14; compare Uber's invoice pipeline, AI Module 10, lesson 2.</p>
<h4>Answer</h4>
<p><b>1. Clarify.</b> Document types and volume per day, month-end peak, number of vendors and languages, share of scans, latency need (accounts payable tolerates hours), and the cost of a wrong posting versus a delayed one. State these as the interviewer's numbers or your assumptions.</p>
<p><b>2. Ingest and store.</b> Email, portal and scanner drop files into object storage, untouched, with metadata (sender, channel, customer). Everything downstream works from this raw store, so it can be re-processed.</p>
<p><b>3. Dedupe.</b> A sha256 hash catches byte-identical re-sends. It is not enough: in the course's sample week, Ashby's invoice A-2291 arrived alone and inside a packet as different files, and only a business key (invoice number + PO, or vendor GSTIN + invoice number) caught it.</p>
<p><b>4. Classify and split.</b> Split multi-document PDFs page by page (the packet became PO, invoice, delivery note), and route unknowns to a person. Keyword rules are cheap but brittle: Hillford's "Tax Invoice" in mixed case came out unknown. Add an embedding or small-model classifier with an "unknown" class.</p>
<p><b>5. Triage.</b> Does the page have a text layer? On the sample week 10 of 11 pages did, read by pdfplumber in milliseconds (11.7 ms for one page). Scans go to preprocessing (deskew: 1.8 degrees found in 168 ms) and OCR. A vision-language model is the fallback for low-confidence OCR, unruled tables and handwriting. Cost arithmetic: an A4 page at 150 dpi is about 2,835 image tokens, so sending all 11 pages would be 31,185 tokens versus 2,835 with triage, about 91% fewer.</p>
<p><b>6. Extract.</b> One schema per document type, filled by an LLM from text or by the VLM from the image, with normalised dates (day-first for India), amounts and currency, nulls instead of guesses, and line items as arrays.</p>
<p><b>7. Validate.</b> GSTIN checksum, quantity times price, lines sum to subtotal, subtotal plus tax equals total, IGST for interstate supplies (which flags Ashby's CGST + SGST), vendor master fuzzy match, PO register lookup, three-way match against the delivery note (24 invoiced, 22 delivered: ₹37,000 overbilled). Rules catch the typical model failures: in sample outputs, OCR misread an 8 as a B in the GSTIN and the VLM invented a PO number; both fail a rule.</p>
<p><b>8. Review and post.</b> Confidence plus rule failures decide straight-through or review. In a simulation with assumed error rates, a VLM pipeline at a 0.85 threshold sent 84.2% straight through with 2.37% of those wrong; without validators, 4.64%. The review UI shows the page with the field's box highlighted. Approved records post to the ERP with an idempotency key, so a queue redelivery or a duplicate scan is skipped.</p>
<p><b>9. Run it.</b> A queue between stages (at-least-once delivery, idempotent consumers, a dead-letter queue), or a workflow engine for long flows. Extractions stored per (document hash, pipeline version), never overwritten. An audit trail per field: value, page and box, method, confidence, version, reviewer. A golden set in CI. Monitoring per vendor: review rate, rule failures, corrections, cost per page by lane, queue age at month-end.</p>
<h4>Trade-offs</h4><ul><li><b>VLM-first vs text-first:</b> simpler code versus cheaper, exact digital path; I choose text-first with a VLM fallback.</li><li><b>Threshold:</b> in the simulation, OCR + LLM at 0.9 instead of 0.85 cut wrong auto-approvals from 8 to 1 in 400 but raised review from 23.8% to 64.8%. Set it per vendor from reviewer cost versus error cost.</li><li><b>Build vs buy:</b> cloud document APIs start fast; your own pipeline gives control over GST rules, cost and data residency.</li></ul>
<h4>Common mistakes</h4><ul><li>Sending every page to a model.</li><li>Deduplicating on file hash only.</li><li>Letting the model decide validity instead of rules.</li><li>No idempotency at ERP posting.</li><li>One global accuracy number instead of per-vendor, per-field metrics.</li></ul>`,
  follow: ["Month-end volume is five times normal. What breaks first? → Model API rate limits and review staffing; queues absorb the burst, the cheap path keeps flowing, and you prioritise by due date.", "A vendor changes its template overnight. → Per-vendor review and rule-failure rates jump; add a few labelled examples to the golden set and fix before it spreads.", "How do you ship a new prompt safely? → Golden-set gate in CI, then re-process recent documents into a new version and diff before switching."]
},
{
  q: "You changed the extraction prompt. How do you re-process the last six months of documents without double-posting anything or losing the audit trail?",
  l: "backend",
  a: `<h4>What they are testing</h4><p>Versioning, idempotency and the difference between re-extracting and re-posting. AI Module 11, lesson 14.</p>
<h4>Answer</h4><ol>
<li><b>Gate first.</b> Run the new prompt on the golden set and compare field by field with the current version; ship only if no field gets worse beyond an agreed tolerance.</li>
<li><b>Re-extract into a new version.</b> Read originals from the immutable raw store. Write each result as a new row keyed by (document hash, pipeline version): never overwrite v1. In the course's SQLite demo, a v2 run of Kestrel invoice 1043 added a row beside v1 and left v1 untouched.</li>
<li><b>Diff, do not post.</b> Compare v2 with v1 and with what was actually posted. Most rows match. Differences become correction tasks for a person, because the ERP record may already have been paid.</li>
<li><b>Idempotent posting.</b> The ERP post is keyed by vendor GSTIN + invoice number. If anything accidentally tries to post again, the insert is skipped and logged: in the demo the redelivered post and the scan of the same invoice were both "skipped, already posted".</li>
<li><b>Throttle.</b> Run the batch at low priority so live month-end traffic is not starved, and respect the model provider's rate limits (or use a batch API).</li>
<li><b>Audit.</b> Every step writes an audit event: re-extracted under v2, differences found, corrections approved by whom.</li>
</ol>
<h4>Trade-offs</h4><p>Re-processing everything costs tokens; re-processing only documents whose vendors or fields the change affects is cheaper but needs good metadata. Keeping every version costs storage, which is cheap next to an audit failure.</p>
<h4>Common mistakes</h4><ul><li>Overwriting extractions in place.</li><li>Re-running the whole pipeline including the ERP post.</li><li>Using the file hash as the posting key, so a re-scan posts again.</li></ul>`,
  follow: ["What goes in the pipeline version? → Prompt, model ID and version, parser library versions, rule set version.", "How long do you keep old versions? → At least as long as the posted records must be retained for tax and audit."]
}
],
  resources: [
{"t":"pdfplumber (GitHub README and docs)","n":"Characters, words, lines and rectangles with coordinates, extract_words, table settings (lines vs text strategy) and visual debugging. The library behind the real runs in lessons 1, 2 and 4.","u":"https://github.com/jsvine/pdfplumber"},
{"t":"pypdf documentation","n":"Pure-Python PDF reading, text extraction, splitting and merging; its text-extraction notes explain why PDFs have no real lines or columns (lesson 2).","u":"https://pypdf.readthedocs.io/en/stable/"},
{"t":"PyMuPDF documentation","n":"Fast text extraction with blocks and boxes, and page rendering to images for OCR; check the AGPL licence before use (lesson 2).","u":"https://pymupdf.readthedocs.io/en/latest/"},
{"t":"Tesseract documentation","n":"The open-source OCR engine: installation, language data (including Indic scripts), page segmentation modes (lesson 3).","u":"https://tesseract-ocr.github.io/tessdoc/"},
{"t":"Tesseract: Improving the quality of the output","n":"Official preprocessing guide: resolution (at least 300 dpi), binarisation, noise removal, deskew, borders (lesson 3).","u":"https://tesseract-ocr.github.io/tessdoc/ImproveQuality.html"},
{"t":"OCRmyPDF","n":"Adds a Tesseract OCR text layer to scanned PDFs, producing searchable PDFs; useful to understand where 'digital-looking' scans come from (lessons 2 and 3).","u":"https://github.com/ocrmypdf/OCRmyPDF"},
{"t":"PaddleOCR","n":"Open-source OCR toolkit with neural text detection and recognition, multilingual models, and layout and table modules (lesson 3).","u":"https://github.com/PaddlePaddle/PaddleOCR"},
{"t":"docTR (Mindee)","n":"Two-stage OCR library: pick a detection model and a recognition model, run in PyTorch; good for understanding detection then recognition (lesson 3).","u":"https://github.com/mindee/doctr"},
{"t":"Docling","n":"Open-source document parser: layout analysis, table structure, optional OCR, export to Markdown/JSON with boxes (lesson 4).","u":"https://github.com/docling-project/docling"},
{"t":"Unstructured documentation","n":"Partitioning files into typed elements (Title, NarrativeText, Table, Header, Footer) with fast and hi_res strategies, and chunking by title (lesson 4).","u":"https://docs.unstructured.io/"},
{"t":"Marker","n":"PDF to Markdown/JSON converter with its own OCR and layout models; read the licence terms (lesson 4).","u":"https://github.com/VikParuchuri/marker"},
{"t":"LayoutLM: Pre-training of Text and Layout for Document Image Understanding (Xu et al., 2019)","n":"The paper that added 2-D word positions (on a 0–1000 grid) to a BERT-style model for forms, receipts and document classification (lesson 4).","u":"https://arxiv.org/abs/1912.13318"},
{"t":"DocLayNet: A Large Human-Annotated Dataset for Document-Layout Analysis (Pfitzmann et al., 2022)","n":"The 11-class layout dataset (caption, footnote, formula, list item, page header and footer, picture, section header, table, text, title) behind many layout models (lesson 4).","u":"https://arxiv.org/abs/2206.01062"},
{"t":"Azure AI Document Intelligence documentation","n":"Managed Read (OCR), layout and prebuilt invoice/receipt models; useful to compare a generic layout model with a prebuilt invoice schema (lessons 3 and 4).","u":"https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/"},
{"t":"Amazon Textract documentation","n":"OCR plus LAYOUT, TABLES and FORMS features, and the expense analysis API for invoices and receipts (lessons 3 and 4).","u":"https://docs.aws.amazon.com/textract/"},
{"t":"Google Cloud Document AI documentation","n":"OCR, Layout Parser, Form Parser and specialised processors such as the invoice parser (lessons 3 and 4).","u":"https://cloud.google.com/document-ai/docs"},
{"t":"Camelot documentation","n":"Lesson 5: lattice (ruled) and stream (unruled) table extraction, the same two ideas as pdfplumber's strategies.","u":"https://camelot-py.readthedocs.io/"},
{"t":"Microsoft Table Transformer (TATR)","n":"Lesson 5: an open table detection and structure recognition model for scans, trained on PubTables-1M.","u":"https://github.com/microsoft/table-transformer"},
{"t":"Anthropic docs: Vision","n":"Lesson 6: how images are sent to Claude, size limits and how image tokens are counted.","u":"https://docs.anthropic.com/en/docs/build-with-claude/vision"},
{"t":"Anthropic docs: PDF support","n":"Lesson 6: sending PDFs directly; each page is processed as text and image.","u":"https://docs.anthropic.com/en/docs/build-with-claude/pdf-support"},
{"t":"Qwen2.5-VL (GitHub)","n":"Lesson 6: an open VLM with document parsing and bounding-box grounding; shows how patches become tokens.","u":"https://github.com/QwenLM/Qwen2.5-VL"},
{"t":"OpenAI docs: Structured Outputs","n":"Lesson 7: schema-constrained JSON output, strict mode and the supported JSON Schema subset.","u":"https://platform.openai.com/docs/guides/structured-outputs"},
{"t":"Pydantic documentation","n":"Lesson 7: typed models, Field constraints and patterns, and generating JSON Schema from a model.","u":"https://docs.pydantic.dev/latest/"},
{"t":"dateutil parser documentation","n":"Lesson 7: dayfirst and yearfirst behaviour, the source of the ISO date bug.","u":"https://dateutil.readthedocs.io/en/stable/parser.html"},
{"t":"JSON Schema","n":"Lesson 7: the standard behind structured outputs: types, required, patterns, enums.","u":"https://json-schema.org/"},
{"t":"RapidFuzz (GitHub)","n":"Lesson 8: fast fuzzy string matching (token_sort_ratio, extractOne) used to match supplier names to the vendor master; also Levenshtein distances for ANLS in lesson 10.","u":"https://github.com/rapidfuzz/RapidFuzz"},
{"t":"Luhn mod N algorithm (Wikipedia)","n":"Lesson 8: the check-character scheme behind the GSTIN's 15th character, and why it catches every single-character substitution.","u":"https://en.wikipedia.org/wiki/Luhn_mod_N_algorithm"},
{"t":"GST portal (Government of India)","n":"Lesson 8: the official source for GSTIN lookup, used to confirm that a valid GSTIN belongs to the supplier you think it does.","u":"https://www.gst.gov.in/"},
{"t":"scikit-learn: Probability calibration","n":"Lesson 9: reliability diagrams, isotonic regression and sigmoid calibration for turning raw confidence into scores you can threshold.","u":"https://scikit-learn.org/stable/modules/calibration.html"},
{"t":"Label Studio","n":"Lessons 9 and 10: open-source labelling tool for building a double-keyed golden set and a review screen with bounding boxes.","u":"https://labelstud.io/"},
{"t":"DocVQA: A Dataset for VQA on Document Images (arXiv)","n":"Lesson 10: the benchmark paper that defines ANLS, the edit-distance score with a 0.5 cut-off.","u":"https://arxiv.org/abs/2007.00398"},
{"t":"SciPy: linear_sum_assignment","n":"Lesson 10: the Hungarian algorithm for the best one-to-one pairing of predicted and true line items before scoring them.","u":"https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.linear_sum_assignment.html"},
{"t":"Python hashlib","n":"Lesson 11: SHA-256 file fingerprints for exact-duplicate detection and idempotent reprocessing.","u":"https://docs.python.org/3/library/hashlib.html"},
{"t":"ImageHash (GitHub)","n":"Lesson 11: perceptual hashes that stay similar when the same page is scanned twice, for image-level duplicate detection.","u":"https://github.com/JohannesBuchner/imagehash"},
{"t":"scikit-learn: Text feature extraction","n":"Lesson 11: TF-IDF features for a cheap trained page classifier, the step between keyword rules and model-based classifiers.","u":"https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction"},
{"t":"Microsoft Presidio","n":"Open-source PII detection and anonymisation; add custom recognisers for GSTIN, PAN and IFSC (lesson 12).","u":"https://microsoft.github.io/presidio/"},
{"t":"jiwer","n":"The library used to compute word error rate on the sample transcripts, including substitution, deletion and insertion counts (lesson 13).","u":"https://github.com/jitsi/jiwer"},
{"t":"OpenAI Whisper","n":"Open multilingual speech-recognition model with timestamps; read the README for its window size and known behaviour on silence (lesson 13).","u":"https://github.com/openai/whisper"},
{"t":"pyannote.audio","n":"Open-source speaker diarisation: who spoke when, the step between transcription and a per-speaker record (lesson 13).","u":"https://github.com/pyannote/pyannote-audio"},
{"t":"Silero VAD","n":"Small, fast voice activity detector to cut silence before recognition (lesson 13).","u":"https://github.com/snakers4/silero-vad"},
{"t":"Stripe API: idempotent requests","n":"The clearest public explanation of idempotency keys, the pattern used for exactly-once ERP posting (lesson 14).","u":"https://stripe.com/docs/api/idempotent_requests"},
{"t":"Temporal documentation","n":"Durable workflow engine for long, multi-step document flows that must resume after failures (lesson 14).","u":"https://docs.temporal.io/"}
]
});
