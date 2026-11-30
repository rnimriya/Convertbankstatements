# Daily blog builder 2026-11-30 — gates + append to generated.ts
import re, json, os, sys
from PIL import Image

DATE = "2026-11-30"
BASE = os.path.expanduser("~/workspace/convertstatement")
GEN = os.path.join(BASE, "web/lib/blog/generated.ts")
SEED = os.path.join(BASE, "web/lib/blog/seed.ts")
WORK = os.path.expanduser("~/workspace/goals/convertstatement-online-seo-and-traffic-growth/hidden_files/daily-2026-11-30")
PUB = os.path.join(BASE, "web/public/blog")

def load(n):
    return open(os.path.join(WORK, f"article-0{n}.html")).read().strip()

ARTICLES = [
    dict(id=f"gen-{DATE}-01", slug="month-end-close-checklist", keyword="month end close checklist",
         title="Month-End Close Checklist: Close Your Books on Time",
         excerpt="A month end close checklist that works: reconcile every account, review accruals, lock the period, and convert bank statements to clean files before you close.",
         author="David Chen, CPA", tags=["bookkeeping", "month-end close", "reconciliation", "small business"], content=load(1), kind="trending"),
    dict(id=f"gen-{DATE}-02", slug="self-employment-tax", keyword="self employment tax",
         title="Self-Employment Tax: Rates, Forms, and How to Pay It",
         excerpt="Self employment tax explained in plain terms: the 15.3% rate, Schedule SE, quarterly deadlines, deductions, and how clean bank records make filing far easier.",
         author="Sarah Mitchell", tags=["taxes", "freelancers", "self-employment", "small business"], content=load(2), kind="trending"),
    dict(id=f"gen-{DATE}-03", slug="invoice-vs-receipt", keyword="invoice vs receipt",
         title="Invoice vs Receipt: Key Differences Every Owner Needs",
         excerpt="Invoice vs receipt explained simply: what each document proves, when to send which one, and how to file both so your bookkeeping and tax records stay clean.",
         author="James Park", tags=["invoices", "receipts", "bookkeeping", "small business"], content=load(3), kind="trending"),
    dict(id=f"gen-{DATE}-04", slug="bourso-bank-import-to-xero", keyword="bourso bank import to xero",
         title="Bourso Bank Import to Xero: Convert Statements Easily",
         excerpt="Import Bourso Bank statements into Xero: download the PDF, convert it to CSV, verify the balances, and reconcile in Xero with this simple step-by-step workflow.",
         author="David Chen, CPA", tags=["bourso bank", "xero", "csv", "how-to"], content=load(4), kind="bank"),
    dict(id=f"gen-{DATE}-05", slug="bred-banque-populaire-import-to-xero", keyword="bred banque populaire import to xero",
         title="BRED Banque Populaire Import to Xero: A Simple Guide",
         excerpt="BRED Banque Populaire statements come as PDFs and Xero needs CSV. Download, convert, check the totals, and import into Xero by following this clear workflow.",
         author="Sarah Mitchell", tags=["bred banque populaire", "xero", "csv", "how-to"], content=load(5), kind="bank"),
]

def words(html):
    text = re.sub(r"<[^>]+>", " ", html)
    return len([w for w in text.split() if w.strip()])

BRITISH = ["cheque","favourite","behaviour","organise","organised","realise","colour","centre","fibre","licence","defence","programme","whilst","utilise","minimise","maximise","customise","recognise","apologise","enrol","fulfil","labelled","cancelled","travelled","modelled"]

# Verified live routes (curl 200 on 2026-11-30) + dynamic patterns
STATIC_OK = {"/", "/pricing", "/quickbooks", "/bank-statement-to-excel", "/bank-statement-to-csv",
             "/pdf-to-qbo", "/for-bookkeepers", "/guides/convert-bank-statement-to-csv",
             "/guides/import-bank-statement-to-quickbooks", "/tools/free-qbo-cleanup-checker",
             "/tools/free-stripe-to-quickbooks", "/tools/free-paypal-to-quickbooks",
             "/tools/free-receipt-to-quickbooks", "/tools/1099-checker", "/tools/csv-to-qbo"}

def gates(a, existing_slugs, existing_titles, bank_slugs):
    fails = []
    if a["slug"] in existing_slugs: fails.append("slug duplicate")
    if a["title"].lower() in existing_titles: fails.append("title duplicate")
    if not (50 <= len(a["title"]) <= 60): fails.append(f"title len {len(a['title'])} (task 50-60)")
    if not (150 <= len(a["excerpt"]) <= 160): fails.append(f"excerpt len {len(a['excerpt'])} (task 150-160)")
    w = words(a["content"])
    if w < 800: fails.append(f"words {w}")
    h2 = a["content"].count("<h2>")
    if h2 < 4: fails.append(f"h2 {h2}")
    if "Frequently asked questions" not in a["content"]: fails.append("no FAQ section")
    low = a["content"].lower()
    for bad in ["lorem","todo","[insert]","xxx","dummy"]:
        if bad in low: fails.append(f"placeholder {bad}")
    text = re.sub(r"<[^>]+>", " ", a["content"]).lower()
    for b in BRITISH:
        if re.search(r"\b"+b+r"\b", text): fails.append(f"british {b}")
    kw = a["keyword"]
    if kw not in a["title"].lower().replace("-", " "): fails.append("keyword not in title")
    first100 = " ".join(text.split()[:100])
    if kw not in first100: fails.append("keyword not in first 100 words")
    cnt = text.count(kw)
    links = re.findall(r'href="(/[^"]*)"', a["content"])
    if len(links) < 3: fails.append(f"links {len(links)}")
    for lnk in links:
        if lnk in STATIC_OK: continue
        if lnk.startswith("/blog/") and lnk[6:] in existing_slugs: continue
        if lnk.startswith("/banks/") and lnk[7:] in bank_slugs: continue
        fails.append(f"unresolved link {lnk}")
    if a["kind"] == "trending":
        if cnt > 6: fails.append(f"stuffing count {cnt}")
        h2s = re.findall(r"<h2>(.*?)</h2>", a["content"], re.S)
        h2kw = sum(1 for h in h2s if kw in re.sub(r"<[^>]+>","",h).lower())
        if h2kw < 2: fails.append(f"keyword in only {h2kw} h2")
        faqs = re.findall(r"<h3>(.*?)</h3>", a["content"], re.S)
        faqkw = sum(1 for f in faqs if kw in re.sub(r"<[^>]+>","",f).lower())
        if faqkw < 1: fails.append("keyword in no FAQ question")
    else:
        h2kw = faqkw = -1
    imginfo = []
    for suffix, minw in [("", 1200), ("-inline-1", 1000), ("-inline-2", 1000)]:
        p = os.path.join(PUB, f"{a['slug']}{suffix}.webp")
        if not os.path.exists(p):
            fails.append(f"missing image {p}"); continue
        try:
            im = Image.open(p); im.verify()
            im2 = Image.open(p)
            if im2.format != "WEBP": fails.append(f"not webp {p} {im2.format}")
            if im2.width < minw: fails.append(f"image width {im2.width} < {minw} {p}")
            if os.path.getsize(p) > 150*1024: fails.append(f"image too big {os.path.getsize(p)} {p}")
            imginfo.append((os.path.basename(p), im2.width, os.path.getsize(p)))
        except Exception as e:
            fails.append(f"image invalid {p}: {e}")
    if a["content"].count("<figure>") < 2: fails.append("inline figures <2")
    for alt in re.findall(r'alt="([^"]*)"', a["content"]):
        n = len(alt.split())
        if not (10 <= n <= 16): fails.append(f"alt words {n}: {alt}")
        if "—" not in alt: fails.append(f"alt missing em dash: {alt}")
    if "`" in a["content"] or "${" in a["content"]: fails.append("backtick/${ in content (template literal unsafe)")
    info = dict(words=w, h2=h2, kwcount=cnt, links=len(links), titlelen=len(a["title"]), excerptlen=len(a["excerpt"]), images=imginfo)
    return fails, info

def ts_entry(a):
    tags = ", ".join(json.dumps(t) for t in a["tags"])
    return (
        "  {\n"
        f"    id: {json.dumps(a['id'])},\n"
        f"    slug: {json.dumps(a['slug'])},\n"
        f"    title: {json.dumps(a['title'])},\n"
        f"    excerpt: {json.dumps(a['excerpt'])},\n"
        f"    featureImage: {json.dumps('/blog/' + a['slug'] + '.webp')},\n"
        f"    author: {json.dumps(a['author'])},\n"
        f"    tags: [{tags}],\n"
        "    published: true,\n"
        f"    createdAt: {json.dumps(DATE + 'T08:00:00Z')},\n"
        f"    updatedAt: {json.dumps(DATE + 'T08:00:00Z')},\n"
        f"    content: `{a['content']}`,\n"
        "  },\n"
    )

if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "check"
    gen_src = open(GEN).read(); seed_src = open(SEED).read()
    existing_slugs = set(re.findall(r'slug:\s*"([^"]+)"', gen_src)) | set(re.findall(r'slug:\s*"([^"]+)"', seed_src))
    existing_titles = set(t.lower() for t in re.findall(r'title:\s*"([^"]+)"', gen_src+seed_src))
    banks_src = open(os.path.join(BASE, "web/lib/config/banks.ts"), encoding="utf-8-sig").read()
    def slugify(s):
        return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
    bank_slugs = set(slugify(d) for _, d in re.findall(r'\[\s*"([^"]+)",\s*"([^"]+)"\s*\]', banks_src))
    allpass = True
    for a in ARTICLES:
        fails, info = gates(a, existing_slugs, existing_titles, bank_slugs)
        print(a["id"], a["slug"], "FAILS:", fails if fails else "PASS", info)
        if fails: allpass = False
    if mode == "append":
        if not allpass:
            print("ABORT append: gate failures present"); sys.exit(1)
        assert gen_src.rstrip().endswith("];")
        new_src = gen_src.rstrip()[:-2] + "".join(ts_entry(a) for a in ARTICLES) + "];\n"
        open(GEN, "w").write(new_src)
        print("APPENDED", len(ARTICLES), "articles to generated.ts")
