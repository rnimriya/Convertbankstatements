# Daily blog builder 2026-11-28 — gates + append to generated.ts
import re, json, os, sys
from PIL import Image

DATE = "2026-11-28"
BASE = os.path.expanduser("~/workspace/convertstatement")
GEN = os.path.join(BASE, "web/lib/blog/generated.ts")
SEED = os.path.join(BASE, "web/lib/blog/seed.ts")
WORK = os.path.expanduser("~/workspace/goals/convertstatement-online-seo-and-traffic-growth/hidden_files/daily-2026-11-28")
PUB = os.path.join(BASE, "web/public/blog")

def load(n):
    return open(os.path.join(WORK, f"article-0{n}.html")).read().strip()

ARTICLES = [
    dict(id=f"gen-{DATE}-01", slug="1099-nec-vs-1099-misc", keyword="1099 nec vs 1099 misc",
         title="1099-NEC vs 1099-MISC: Which Form Should You File?",
         excerpt="1099 nec vs 1099 misc explained: which form fits contractor pay, rent, and other payments, plus the 2026 threshold and how to total payments from statements.",
         author="David Chen, CPA", tags=["1099", "taxes", "contractors", "small business"], content=load(1), kind="trending"),
    dict(id=f"gen-{DATE}-02", slug="bookkeeping-software-other-than-quickbooks", keyword="bookkeeping software other than quickbooks",
         title="Bookkeeping Software Other Than QuickBooks: Top Picks",
         excerpt="Bookkeeping software other than QuickBooks can cost less and fit better. Compare Xero, Wave, and spreadsheets, and how bank statement conversion fits each one.",
         author="Sarah Mitchell", tags=["bookkeeping", "quickbooks", "xero", "small business"], content=load(2), kind="trending"),
    dict(id=f"gen-{DATE}-03", slug="stripe-payout-schedule", keyword="stripe payout schedule",
         title="Stripe Payout Schedule: When Your Money Actually Arrives",
         excerpt="Your stripe payout schedule decides when card sales hit your bank. Learn payout timing, fees, delays, and how to reconcile every payout to your bank statement.",
         author="James Park", tags=["stripe", "payouts", "reconciliation", "quickbooks"], content=load(3), kind="trending"),
    dict(id=f"gen-{DATE}-04", slug="bicholim-urban-co-operative-bank-convert-to-excel", keyword="bicholim urban co-operative bank convert to excel",
         title="Bicholim Urban Co-operative Bank Convert to Excel: Guide",
         excerpt="Convert Bicholim Urban Co-operative Bank statements to Excel: download the PDF, convert it, verify the balance, and use the spreadsheet for tax or loan work.",
         author="David Chen, CPA", tags=["bicholim urban co-operative bank", "excel", "india", "how-to"], content=load(4), kind="bank"),
    dict(id=f"gen-{DATE}-05", slug="bilt-rewards-convert-to-excel", keyword="bilt rewards convert to excel",
         title="Bilt Rewards Convert to Excel: A Step-by-Step Guide",
         excerpt="Convert Bilt Rewards statements to Excel: download your statement PDF, turn it into clean spreadsheet rows, verify totals, and track rent and rewards spending.",
         author="Sarah Mitchell", tags=["bilt rewards", "excel", "rent", "how-to"], content=load(5), kind="bank"),
]

def words(html):
    text = re.sub(r"<[^>]+>", " ", html)
    return len([w for w in text.split() if w.strip()])

BRITISH = ["cheque","favourite","behaviour","organise","organised","realise","colour","centre","fibre","licence","defence","programme","whilst","utilise","minimise","maximise","customise","recognise","apologise","enrol","fulfil","labelled","cancelled","travelled","modelled"]

def gates(a, existing_slugs, existing_titles):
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
    if kw not in a["title"].lower() and kw.split()[0] not in a["title"].lower():
        fails.append("keyword not in title")
    first100 = " ".join(text.split()[:100])
    if kw not in first100: fails.append("keyword not in first 100 words")
    cnt = text.count(kw)
    if a["kind"] == "trending" and cnt > 6: fails.append(f"stuffing count {cnt}")
    links = re.findall(r'href="(/[^"]*)"', a["content"])
    if len(links) < 3: fails.append(f"links {len(links)}")
    h2s = re.findall(r"<h2>(.*?)</h2>", a["content"], re.S)
    h2kw = sum(1 for h in h2s if kw in re.sub(r"<[^>]+>","",h).lower())
    if h2kw < 2: fails.append(f"keyword in only {h2kw} h2")
    faqs = re.findall(r"<h3>(.*?)</h3>", a["content"], re.S)
    faqkw = sum(1 for f in faqs if kw in re.sub(r"<[^>]+>","",f).lower())
    if faqkw < 1: fails.append("keyword in no FAQ question")
    # images gate 8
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
            imginfo.append((os.path.basename(p), im2.width, os.path.getsize(p)))
        except Exception as e:
            fails.append(f"image invalid {p}: {e}")
    if a["content"].count("<figure>") < 2: fails.append("inline figures <2")
    if "`" in a["content"] or "${" in a["content"]: fails.append("backtick/${ in content (template literal unsafe)")
    info = dict(words=w, h2=h2, kwcount=cnt, h2kw=h2kw, faqkw=faqkw, links=links, titlelen=len(a["title"]), excerptlen=len(a["excerpt"]), images=imginfo)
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
    allpass = True
    for a in ARTICLES:
        fails, info = gates(a, existing_slugs, existing_titles)
        print(a["id"], a["slug"], "FAILS:", fails if fails else "PASS", info)
        if fails: allpass = False
    if mode == "append":
        if not allpass:
            print("ABORT append: gate failures present"); sys.exit(1)
        assert gen_src.rstrip().endswith("];")
        new_src = gen_src.rstrip()[:-2] + "".join(ts_entry(a) for a in ARTICLES) + "];\n"
        open(GEN, "w").write(new_src)
        print("APPENDED", len(ARTICLES), "articles to generated.ts")
