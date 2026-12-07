# Daily blog builder 2026-12-04 — gates + append to generated.ts
import re, json, os, sys
from PIL import Image

DATE = "2026-12-04"
BASE = os.path.expanduser("~/workspace/convertstatement")
GEN = os.path.join(BASE, "web/lib/blog/generated.ts")
SEED = os.path.join(BASE, "web/lib/blog/seed.ts")
WORK = os.path.expanduser("~/workspace/goals/convertstatement-online-seo-and-traffic-growth/hidden_files/daily-2026-12-04")
PUB = os.path.join(BASE, "web/public/blog")

def load(n):
    return open(os.path.join(WORK, f"article-0{n}.html")).read().strip()

ARTICLES = [
    dict(id=f"gen-{DATE}-01", slug="estimated-taxes-due-dates-2026", keyword="estimated taxes due dates 2026",
         title="Estimated Taxes Due Dates 2026: Every Deadline to Know",
         excerpt="Estimated taxes due dates 2026 explained: all four quarterly deadlines, who must pay, safe harbor amounts, and how bank statement totals make each payment easy.",
         author="David Chen, CPA", tags=["taxes", "estimated taxes", "freelancers", "small business"], content=load(1), kind="trending"),
    dict(id=f"gen-{DATE}-02", slug="bank-statement-loans", keyword="bank statement loans",
         title="Bank Statement Loans: How Lenders Verify Your Income",
         excerpt="Bank statement loans explained: how lenders average 12 to 24 months of deposits, what underwriters check, and how to prepare statements so income qualifies.",
         author="Sarah Mitchell", tags=["loans", "mortgage", "self-employed", "bank statements"], content=load(2), kind="trending"),
    dict(id=f"gen-{DATE}-03", slug="profit-and-loss-statement", keyword="profit and loss statement",
         title="Profit and Loss Statement: How to Build One That Works",
         excerpt="A profit and loss statement shows whether you truly made money. Learn what belongs in it, how to build one from bank data, and which lines drive decisions.",
         author="James Park", tags=["bookkeeping", "financial statements", "small business", "accounting"], content=load(3), kind="trending"),
    dict(id=f"gen-{DATE}-04", slug="caisse-d-epargne-et-de-pr-voyance-de-midi-pyr-n-es-convert-to-csv-quickbooks", keyword="statement to csv for quickbooks",
         title="Midi-Pyrénées Statement to CSV for QuickBooks Guide",
         excerpt="Convert a Caisse d'Epargne Midi-Pyrénées statement to CSV for QuickBooks: handle dates and comma decimals, verify balances, and import without duplicates.",
         author="David Chen, CPA", tags=["caisse d'epargne", "quickbooks", "csv", "how-to"], content=load(4), kind="bank"),
    dict(id=f"gen-{DATE}-05", slug="caixabank-convert-to-csv-quickbooks", keyword="caixabank statement to csv for quickbooks",
         title="CaixaBank Statement to CSV for QuickBooks: Easy Guide",
         excerpt="Convert a CaixaBank statement to CSV for QuickBooks: handle Spanish dates and number formats, verify the balances, and import cleanly without duplicate entries.",
         author="Sarah Mitchell", tags=["caixabank", "quickbooks", "csv", "how-to"], content=load(5), kind="bank"),
]

def words(html):
    text = re.sub(r"<[^>]+>", " ", html)
    return len([w for w in text.split() if w.strip()])

BRITISH = ["cheque","favourite","behaviour","organise","organised","realise","colour","centre","fibre","licence","defence","programme","whilst","utilise","minimise","maximise","customise","recognise","apologise","enrol","fulfil","labelled","cancelled","travelled","modelled"]

# Verified live routes (curl 200 on 2026-12-04) + dynamic patterns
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
