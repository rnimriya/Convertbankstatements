# Daily blog builder 2026-11-26 — writes entries, runs gates, appends to generated.ts
import re, json, os, sys

DATE = "2026-11-26"
BASE = os.path.expanduser("~/workspace/convertstatement")
GEN = os.path.join(BASE, "web/lib/blog/generated.ts")
SEED = os.path.join(BASE, "web/lib/blog/seed.ts")

def fig(slug, n, alt, cap):
    return f'<figure><img src="/blog/{slug}-inline-{n}.webp" alt="{alt}" width="1200" height="800" loading="lazy" /><figcaption>{cap}</figcaption></figure>'

# ---------------- Article 1: CSV to QBO converter (trending) ----------------
s1 = "csv-to-qbo-converter"
c1 = f"""<p>A <strong>csv to qbo converter</strong> turns a plain spreadsheet of bank transactions into a QBO file that QuickBooks can import as if it came straight from your bank. If your bank only gives you a PDF statement, or your payment processor exports CSV, this is the bridge that gets those transactions into QuickBooks without typing a single row by hand.</p>
<p>QuickBooks speaks two import languages. It accepts CSV files through its upload screen, and it accepts QBO files, which are Web Connect files with bank details built in. The QBO route is the cleaner one for statement data: QuickBooks recognizes the account, matches transactions against what is already in the register, and skips duplicates it has seen before. This guide explains when this kind of converter is the right tool, how the conversion works, and how to check the file before you import it.</p>
<h2>What a QBO file actually is</h2>
<p>QBO is the Web Connect format QuickBooks uses for downloaded bank transactions. Inside, it is structured text: a header that names the financial institution and the account, then one block per transaction with a date, an amount, a payee or description, and a unique transaction ID. That unique ID is the detail that matters most. When QuickBooks imports a QBO file, it compares each ID against the register and ignores transactions it already has, which makes re-importing an overlapping date range safe.</p>
<p>A CSV file has none of that structure. It is just rows and columns, so QuickBooks has to guess which column is the date, which is the amount, and whether money in and money out share one column or sit in two. Guessing works, but it is where import errors come from: flipped signs, dates read as text, and duplicate rows added twice. Converting the CSV to QBO first moves those decisions into the converter, where you can review them once instead of fixing them inside QuickBooks later.</p>
{ fig(s1, 1, "csv to qbo converter — hands typing on a laptop with a blurred spreadsheet on screen", "Convert the file first, import once") }
<h2>When to use a csv to qbo converter</h2>
<p>The classic case is a bank that does not offer a QuickBooks connection. Many smaller banks, credit unions, and foreign banks let you download a PDF or CSV statement but have no direct feed. Convert the statement to CSV, run it through a csv to qbo converter, and QuickBooks treats the result like a normal bank download. The same applies to payment processors and marketplaces that export CSV reports: the file becomes importable bank activity instead of a spreadsheet you have to retype.</p>
<p>It also helps when the bank feed breaks or misses a stretch of history. Feeds usually reach back only a few months, so a new QuickBooks file that needs a full year of history has to be filled from statements. Converting those statement CSVs to QBO, one month at a time, rebuilds the year cleanly. Our <a href="/tools/csv-to-qbo">CSV to QBO tool</a> handles exactly this case, and the <a href="/blog/bank-statement-pdf-to-csv">bank statement PDF to CSV guide</a> covers the first step if you are starting from a PDF.</p>
<h2>Using a csv to qbo converter step by step</h2>
<p><strong>Step 1: get a clean CSV.</strong> Download the statement or export the transactions. If you only have a PDF, convert it to CSV first so every transaction is one row with a date, a description, and an amount. Check that amounts are numbers, not text, and that deposits and withdrawals are either signed in one column or split across debit and credit columns.</p>
<p><strong>Step 2: map the columns.</strong> A converter asks which column holds the date, which holds the description, and how amounts are stored. It also needs the account type and the account number or name that QuickBooks will match against. Take a minute here: a wrong date format or a swapped debit column produces a file that imports perfectly and reconciles terribly.</p>
<p><strong>Step 3: generate and check the QBO file.</strong> The converter writes the Web Connect file with a unique ID for every transaction. Before importing, open the file in a text editor and spot-check a few rows: dates in order, signs correct, no blank descriptions. Two minutes of checking here saves an hour of cleanup later.</p>
<p><strong>Step 4: import into QuickBooks.</strong> In QuickBooks Online, go to the banking or transactions screen and choose the upload option, then select the QBO file and the matching account. Review the imported transactions, categorize them, and reconcile against the statement balance. If you hit a snag, our <a href="/tools/qbo-import-errors">QBO import errors tool</a> explains the common messages in plain language.</p>
{ fig(s1, 2, "csv to qbo converter — printed spreadsheet pages with a calculator and reading glasses", "Check the rows before you import") }
<h2>CSV upload or QBO file: which should you pick?</h2>
<p>Use the QBO route when the data is bank activity you will reconcile: checking, savings, and credit card transactions. The built-in duplicate protection and account matching make monthly imports boring, which is exactly what bookkeeping should be. Use a plain CSV upload when QuickBooks is importing something else, like a customer list or a journal, where bank matching does not apply.</p>
<p>One honest limit: a converter cannot fix bad source data. If the CSV is missing transactions, has wrong amounts, or mixes two accounts in one file, the QBO file will faithfully carry those problems into QuickBooks. Convert one account and one statement period at a time, and compare the file total against the statement before importing. For the wider workflow, the <a href="/guides/import-bank-statement-to-quickbooks">import bank statement to QuickBooks guide</a> puts each format in context.</p>
<h2>Frequently asked questions</h2>
<h3>What does a csv to qbo converter do with duplicate transactions?</h3>
<p>It gives every transaction a unique ID built from its date, amount, and description. When QuickBooks imports the file, it compares those IDs with the register and skips anything already there, so importing the same month twice does not double your transactions.</p>
<h3>Can I convert a bank statement PDF straight to QBO?</h3>
<p>Yes, in two steps: PDF to CSV, then CSV to QBO. The first step extracts the transaction table from the statement; the second wraps it in the Web Connect format. Doing it in two steps lets you inspect the CSV in between, which is where most errors are caught.</p>
<h3>Does the QBO file work with QuickBooks Desktop?</h3>
<p>Yes. QBO is the standard Web Connect format for both QuickBooks Online and QuickBooks Desktop. In Desktop, import it through the bank feeds center; in Online, use the upload option on the banking screen.</p>
<h3>What columns does my CSV need before converting?</h3>
<p>At minimum: a date, a description, and an amount. Amounts can be one signed column or separate debit and credit columns. A running balance column is helpful for checking your work but is not required.</p>
<p>Start with the statement you already have: convert it to CSV, run it through our <a href="/tools/csv-to-qbo">free CSV to QBO converter</a>, and import the file into QuickBooks. If you convert statements every month, see <a href="/pricing">pricing</a> for plans built for that volume, and keep the <a href="/quickbooks">QuickBooks hub</a> bookmarked for the reconciliation guides that follow the import.</p>"""

# ---------------- Article 2: Chart of accounts (trending) ----------------
s2 = "chart-of-accounts-in-quickbooks-online"
c2 = f"""<p>The <strong>chart of accounts in quickbooks online</strong> is the master list of every bucket your money can sit in: bank accounts, income, expenses, assets, and debts. Every transaction you record lands in one of these accounts, and every report QuickBooks produces is just those accounts added up. Set the list up well once, and monthly bookkeeping gets faster and far less confusing.</p>
<p>Most small businesses start with the default list QuickBooks creates, which is fine for a few weeks and messy by month three. Accounts multiply, names drift, and reports stop answering simple questions like what did we spend on software this year. This guide explains how the chart of accounts in quickbooks online is organized, which accounts a typical business actually needs, and how to clean up a list that has grown wild.</p>
<h2>How the chart of accounts in quickbooks online is organized</h2>
<p>QuickBooks groups accounts into five families. Assets are what the business owns, including bank accounts and money customers owe you. Liabilities are what it owes, like credit cards and loans. Equity is the owner's stake. Income is money earned, and expenses are money spent. Each account also has a detail type that tells QuickBooks how to treat it on reports, so picking the right type matters more than picking a clever name.</p>
<p>Reports follow this structure exactly. The balance sheet shows assets, liabilities, and equity at a point in time. The profit and loss statement shows income minus expenses over a period. When a number looks wrong on a report, the cause is almost always a transaction sitting in the wrong account, which is why the chart deserves an hour of attention before the books fill up.</p>
{ fig(s2, 1, "chart of accounts in quickbooks online — desk planner with sticky notes beside a laptop", "Plan the account list before the books fill up") }
<h2>Accounts most small businesses actually need</h2>
<p>Start lean. On the asset side: one account per real bank account, one per credit card on the liability side, plus accounts receivable and undeposited funds, which QuickBooks manages for you. Income usually needs only a few lines: sales of products, services, and maybe shipping or other income. Resist splitting income by every product; use items or classes for that detail instead.</p>
<p>Expenses are where lists explode. A practical starter set covers advertising, bank charges, insurance, office supplies, payroll, rent, software subscriptions, taxes and licenses, travel, utilities, and cost of goods sold if you sell products. Add an account only when you will look at it on a report and make a decision from it. If two accounts always get read together, merge them. Our <a href="/quickbooks">QuickBooks hub</a> collects the setup guides that pair with this one.</p>
<h2>Numbering and naming that stay readable</h2>
<p>QuickBooks can number accounts, and a simple scheme keeps the list sorted the way reports read: 1000s for assets, 2000s for liabilities, 3000s for equity, 4000s for income, and 5000s and up for expenses. Numbers are optional, but they make the list scannable and stop alphabetical sorting from scattering related accounts. Names should be short, plain, and consistent: "Software Subscriptions" beats three variations of the same idea across different years.</p>
<p>Sub-accounts help when one category needs detail without cluttering the main report. Utilities can hold electric, internet, and phone as sub-accounts that roll up into one line. Use them sparingly: two levels is plenty, and every sub-account is one more choice your future self has to make at data entry time. When statement imports arrive from a converter, clean account names also make matching rules easier to build, which is why we suggest reviewing the chart before a big import from our <a href="/bank-statement-to-csv">bank statement to CSV converter</a>.</p>
{ fig(s2, 2, "chart of accounts in quickbooks online — office shelf with neatly arranged document folders", "A short, tidy list beats a long, clever one") }
<h2>Cleaning up the chart of accounts in quickbooks online</h2>
<p>Open the chart of accounts and sort by balance. Accounts with tiny balances that nobody uses can be made inactive, which hides them from dropdowns without deleting history. True duplicates, like two accounts for the same expense, should be merged: QuickBooks merges by renaming one account to match the other exactly, then confirming. Do merges carefully and one at a time, and check the profit and loss statement afterward.</p>
<p>Then set bank rules. Once the account list is stable, rules can send recurring statement lines to the right account automatically, which is where a clean chart pays for itself every month. If your books came in through statement files, the <a href="/blog/how-to-reconcile-in-quickbooks-online">reconciliation routine guide</a> shows how the monthly check keeps the chart honest.</p>
<h2>Frequently asked questions</h2>
<h3>How many accounts should the chart of accounts in quickbooks online have?</h3>
<p>Most small businesses run well with 40 to 80 active accounts. Fewer than 30 usually means expenses are lumped too broadly to manage; more than 100 usually means duplicates and one-off accounts that should be merged or made inactive.</p>
<h3>Can I delete an account I no longer use?</h3>
<p>QuickBooks lets you make an account inactive rather than delete it, which preserves past reports while removing it from daily dropdowns. Accounts with transactions cannot be fully deleted, and that is a feature: your history stays intact.</p>
<h3>What is the difference between account type and detail type?</h3>
<p>The type decides which report the account appears on and how it behaves; the detail type is a finer label that helps QuickBooks classify it correctly. Always pick the detail type that matches what the account really is, even if you customize the name.</p>
<h3>Should I use account numbers?</h3>
<p>Numbers are optional but helpful once the list passes about 30 accounts. They keep the chart in report order and make it easier to talk about accounts with an accountant or bookkeeper.</p>
<p>Give the chart one focused hour: merge duplicates, deactivate dead accounts, and add rules for recurring lines. Start from the <a href="/">ConvertStatement home page</a> to bring statement data in cleanly, and if you work in volume, check <a href="/pricing">pricing</a> for plans that cover monthly statement conversion.</p>"""

# ---------------- Article 3: Categorize expenses (trending) ----------------
s3 = "how-to-categorize-expenses-in-quickbooks-online"
c3 = f"""<p>Knowing <strong>how to categorize expenses in quickbooks online</strong> is the difference between a profit and loss statement you can trust and one you have to explain away at tax time. Categorization is simply telling QuickBooks which account each expense belongs to: rent, software, fuel, supplies. Done consistently, it turns a pile of bank transactions into reports that answer real questions.</p>
<p>The work feels tedious because it repeats every month, but it follows a small set of rules. Most expenses fall into the same handful of categories, the bank feed remembers your past choices, and a short monthly routine keeps the uncategorized pile near zero. This guide covers the method, the categories that matter for taxes, and the mistakes that quietly distort reports.</p>
<h2>How to categorize expenses in quickbooks online, step by step</h2>
<p>Open the banking or transactions screen and work through the list of transactions waiting for review. For each one, confirm the payee, pick the expense account, and add it. QuickBooks suggests a category based on past entries, so the first month is slow and later months speed up as the suggestions improve. Split a transaction when one payment covers two purposes, like a warehouse store run that mixes office supplies and inventory.</p>
<p>For transactions you enter yourself, the same rule applies at entry time: choose the account when you record the expense, not later. A useful habit is to attach the receipt or bill to the transaction, so anyone reviewing the books can see why it landed where it did. If your transactions arrive from statement files instead of a feed, convert them first with our <a href="/bank-statement-to-csv">bank statement to CSV converter</a>, import, and then categorize in the same review screen.</p>
{ fig(s3, 1, "how to categorize expenses in quickbooks online — hands sorting paper receipts into small piles", "Sort first, then assign each pile an account") }
<h2>Categories that matter at tax time</h2>
<p>Your expense accounts should roughly mirror the lines your tax return cares about: advertising, contract labor, insurance, interest, office expenses, rent, repairs, supplies, taxes and licenses, travel, meals, and utilities. You do not need a separate account for every tax line, but mapping your chart to those lines once makes year-end a report instead of a project. The <a href="/blog/year-end-bookkeeping-checklist">year end bookkeeping checklist</a> shows where this mapping fits in the December routine.</p>
<p>Meals deserve special care because they are only partly deductible for most businesses, so keep meals in their own account and never mix them with travel or entertainment. Owner draws and personal spending are not expenses at all: record them against equity so they stay off the profit and loss statement. Mixing personal and business spending in one account is the single most common reason small business reports look wrong.</p>
<h2>Rules and habits that keep the pile at zero</h2>
<p>Bank rules do the repetitive work. A rule can watch for a payee name and automatically assign the account, so rent, subscriptions, and utilities categorize themselves. Build rules only for transactions that are always the same category; a rule that is right 80 percent of the time creates quiet errors the other 20 percent. Review the rules every few months, because vendors change names and amounts.</p>
<p>The monthly habit matters more than any setting. Set aside one short session each month to clear the review list, reconcile the account, and glance at the profit and loss statement for anything that looks out of place. The <a href="/blog/how-to-reconcile-in-quickbooks-online">reconciliation routine</a> pairs naturally with this session. If duplicates sneak in during imports, run the file through our <a href="/tools/free-qbo-cleanup-checker">free QBO cleanup checker</a> before categorizing, so you never sort the same expense twice.</p>
{ fig(s3, 2, "how to categorize expenses in quickbooks online — calculator and open notebook on a desk", "A short monthly session keeps reports honest") }
<h2>How to categorize expenses in quickbooks online without errors</h2>
<p>The first is the miscellaneous bucket. An account called miscellaneous or other expenses that grows every month hides real spending and tells you nothing. If a transaction does not fit, create the right account or use the closest real one; a growing miscellaneous balance is a sign the chart needs one more honest category. The second mistake is categorizing transfers as expenses: moving money between your own accounts is not spending, and recording it as an expense double-counts it.</p>
<p>The third is inconsistency. The same vendor categorized three different ways across three months makes every trend report meaningless. When you change your mind about a category, fix the old entries too, or at least note the change. Consistency beats perfection: a simple chart used the same way every month produces better decisions than a detailed chart used randomly.</p>
<h2>Frequently asked questions</h2>
<h3>How do I know how to categorize expenses in quickbooks online for a new vendor?</h3>
<p>Ask what the payment bought, not who sold it. A payment to a software company is software subscriptions; a payment to a landlord is rent. If one payment buys two things, split it. When truly unsure, pick the closest account and note it for your accountant rather than leaving it uncategorized.</p>
<h3>What happens if I leave transactions uncategorized?</h3>
<p>They sit outside your reports, so expenses are understated and profit looks higher than it is. At tax time the pile becomes a rushed cleanup. Clearing the review list monthly keeps the problem from ever growing.</p>
<h3>Should owner purchases go in an expense account?</h3>
<p>No. Money the owner takes out is a draw against equity, and personal purchases on a business card should be recorded the same way. Keeping them off the profit and loss statement is what makes the statement trustworthy.</p>
<h3>Can bank rules categorize everything for me?</h3>
<p>Rules handle the predictable majority, like rent and subscriptions. Anything variable, split, or unusual still needs a human glance. Treat rules as a first draft you approve, not as autopilot you ignore.</p>
<p>Clear the review list this week, add two or three rules for your most common vendors, and the routine will mostly run itself. Bring statement data in through our <a href="/">converter home page</a>, and see <a href="/pricing">pricing</a> if you convert statements for several accounts each month.</p>"""

# ---------------- Article 4: Berliner Sparkasse bank post ----------------
s4 = "berliner-sparkasse-password-protected-pdf"
c4 = f"""<p>A <strong>Berliner Sparkasse password protected PDF</strong> statement is easy to open once you know where the password comes from, and just as easy to convert once it is unlocked. Sparkasse banks protect statement PDFs so that a forwarded email or a lost download does not expose your account history. This guide shows how to open the file, how to convert a Berliner Sparkasse bank statement PDF to Excel or CSV for bookkeeping, and what to do when the password does not work.</p>
<p>Berliner Sparkasse delivers statements through online banking and the Sparkasse app, usually as PDFs in the electronic mailbox. Some statements arrive protected with a password tied to your account details. The protection is a good thing, but it blocks converters and spreadsheet tools until the file is opened with the password. The steps below keep the security and remove the friction.</p>
<h2>Where the password for your statement PDF comes from</h2>
<p>For most Sparkasse customers, the statement password is derived from account information you already know, and the bank tells you the pattern when the electronic mailbox is set up. Common patterns use part of your account number or a date of birth in a fixed format. If you never noted the pattern, check the mailbox settings in online banking first; the hint shown there usually names the format without revealing the password itself.</p>
<p>Two practical tips save most people. First, type the password exactly, including leading zeros, and watch for keyboard layout surprises if you use an English keyboard with a German password pattern. Second, if the file came from the app, download it again from online banking on a computer: the fresh copy sometimes opens without the password prompt that the app version shows. Our <a href="/banks/berliner-sparkasse">Berliner Sparkasse page</a> lists the statement formats the converter accepts for this bank.</p>
{ fig(s4, 1, "berliner sparkasse password protected pdf — person unlocking a smartphone beside a laptop at home", "Open the statement once, then convert it") }
<h2>Convert a Berliner Sparkasse bank statement PDF to Excel</h2>
<p>Once the PDF opens, converting it is a short routine. Upload the unlocked statement to a converter, choose Excel or CSV output, and download the spreadsheet. Every transaction becomes a row with its date, description, and amount, and the running balance column lets you check the conversion against the printed statement total. For bookkeeping, CSV is usually the better choice because accounting software imports it directly; Excel is better when you want to filter, sort, or share the data.</p>
<p>Password-protected files need one extra step: most converters ask for the password during upload and use it only to read the file. That is the safe pattern. Never use a random website that asks you to email the file or the password separately. If you convert statements every month, the workflow on our <a href="/">converter home page</a> takes about a minute per statement, and the <a href="/guides/convert-bank-statement-to-csv">convert bank statement to CSV guide</a> explains the column layout accounting tools expect.</p>
<h2>Import the converted file into your accounting software</h2>
<p>With a CSV in hand, importing is routine. In QuickBooks Online, upload the file from the banking screen and match it to the account. In Xero, import it through the bank account's import option. Either way, review the preview before confirming: dates in the right order, amounts with the right sign, and no missing first or last transaction. The <a href="/blog/import-bank-statement-into-xero">Xero import guide</a> walks through the Xero side in detail.</p>
<p>Reconcile as soon as the import lands. Compare the software balance with the statement's closing balance; they should match to the cent. If they do not, the usual culprits are a duplicated import of the same month or one transaction with a flipped sign. Fixing that now, while the statement is open in front of you, takes minutes; fixing it at year end takes an afternoon.</p>
{ fig(s4, 2, "berliner sparkasse password protected pdf — printed statement and coffee mug on a home desk", "Keep the paper copy beside the spreadsheet") }
<h2>When the password does not work</h2>
<p>Start with the simple checks: caps lock off, correct keyboard layout, and the password pattern from your mailbox settings rather than a guess. If the bank changed its pattern after a security update, older statements may still use the old pattern while new ones use the new one, so try the pattern that matches the statement's age. Downloading a fresh copy from online banking also rules out a corrupted file.</p>
<p>If nothing works, ask the bank to reissue the statement or reset the mailbox password through online banking support. Do not pay for password-removal software from unknown sites; the bank can always provide a readable copy of your own statement. And once you are back in, store the pattern in your password manager so next month starts with conversion, not detective work.</p>
<h2>Frequently asked questions</h2>
<h3>Can I convert a Berliner Sparkasse password protected PDF directly?</h3>
<p>Yes. Upload the file and enter the password when the converter asks for it. The password is used to read the statement, and the output is a normal Excel or CSV file you can import anywhere.</p>
<h3>What format should I choose, Excel or CSV?</h3>
<p>Choose CSV for accounting software imports and Excel for analysis, budgeting, or sharing. Both contain the same transactions; CSV is simply the format QuickBooks and Xero read most reliably.</p>
<h3>Why does my converted file show a different balance?</h3>
<p>Usually one row is missing, doubled, or signed the wrong way. Compare the spreadsheet against the PDF line by line, starting with the largest amounts, and check that the first and last transactions of the month are both present.</p>
<h3>Is it safe to enter my statement password into a converter?</h3>
<p>Use a converter that processes the file over an encrypted connection and does not ask you to send the password by email. The password should be used only to open your file during conversion.</p>
<p>Download this month's statement, unlock it once, and convert it to CSV for your books. Start from the <a href="/banks/berliner-sparkasse">Berliner Sparkasse converter page</a>, and see <a href="/pricing">pricing</a> if you convert statements for several accounts every month.</p>"""

# ---------------- Article 5: BGFIBank Europe bank post ----------------
s5 = "bgfibank-europe-password-protected-pdf"
c5 = f"""<p>A <strong>BGFIBank Europe password protected PDF</strong> statement protects your account history in transit, and converting it for bookkeeping takes one extra step compared with an open file. BGFIBank Europe serves customers across Europe with statements delivered through online banking, and those PDFs are often password protected. This guide covers how to open the file, how to convert a BGFIBank Europe bank statement PDF to Excel or CSV, and how to import the result into your accounting software.</p>
<p>The reason for the protection is simple: statements contain names, account numbers, and full transaction histories. A password keeps that data safe if the file is forwarded or stored in the wrong place. The trade-off is that spreadsheets and accounting tools cannot read the file until it is unlocked, which is where most people get stuck. The routine below removes that friction without weakening the security.</p>
<h2>Opening your BGFIBank Europe statement PDF</h2>
<p>Download the statement from online banking and open it with the password the bank issued for statement files. Banks typically derive this password from account details you know, and the format is explained when electronic statements are activated. If you no longer have it, check the statement settings in online banking for the pattern hint, or ask the bank to reset it. Type the password carefully: these patterns are exact, and a single wrong digit fails silently.</p>
<p>Once the statement opens, save a working copy in the folder where you keep monthly bookkeeping files, named with the account and month. That small habit makes year-end work dramatically easier, because every statement sits in order with a predictable name. Our <a href="/banks/bgfibank-europe">BGFIBank Europe page</a> shows the statement layouts the converter handles for this bank.</p>
{ fig(s5, 1, "bgfibank europe password protected pdf — hands holding a smartphone next to an open laptop", "Unlock once, convert in a minute") }
<h2>Convert the statement PDF to Excel or CSV</h2>
<p>Upload the unlocked PDF to a converter and pick your output. Excel suits analysis: filtering by payee, totaling categories, or preparing a summary for an accountant. CSV suits accounting software, which reads it as bank activity. A good conversion preserves every transaction as its own row with date, description, and amount, and includes the running balance so you can verify the totals against the printed statement.</p>
<p>If the converter asks for the password during upload, that is expected and safe when the connection is encrypted: the password opens your file for reading and nothing more. Avoid services that want the file sent by email. The conversion itself takes under a minute for a typical monthly statement. The <a href="/guides/convert-bank-statement-to-csv">convert bank statement to CSV guide</a> explains the exact column layout that imports cleanly.</p>
<h2>Import into QuickBooks or Xero and reconcile</h2>
<p>In QuickBooks Online, upload the CSV from the banking screen and assign it to the matching account. In Xero, use the bank account import option and map the date, description, and amount columns. Review the preview carefully: the first and last transactions should match the statement, and deposits should be positive while withdrawals are negative, or split across debit and credit columns if your file uses that layout.</p>
<p>Reconcile immediately after importing. The balance in the software should equal the statement closing balance exactly. If it differs, look for a duplicated month, a missing transaction at the month boundary, or one amount with the wrong sign. Catching that today takes minutes. Our <a href="/blog/how-to-reconcile-in-quickbooks-online">reconciliation routine guide</a> gives a monthly checklist that keeps this boring, in the best way.</p>
{ fig(s5, 2, "bgfibank europe password protected pdf — hand organizing document folders in a filing drawer", "File each month the same way") }
<h2>Troubleshooting password and conversion problems</h2>
<p>If the password fails, confirm the pattern in online banking settings and re-download the statement; a fresh file rules out corruption. Remember that older statements may use an older password pattern if the bank updated its scheme. If the bank cannot help you open an old file, request a reissued statement, which the bank can always provide for your own account.</p>
<p>If the conversion looks wrong, check the basics first: amounts read as text instead of numbers, dates in day-month order read as month-day, or two accounts merged in one file. Convert one account and one month at a time, and compare the spreadsheet total with the statement before importing. Those two habits prevent nearly every import headache.</p>
<h2>Frequently asked questions</h2>
<h3>Can I convert a BGFIBank Europe password protected PDF to Excel?</h3>
<p>Yes. Enter the statement password when the converter asks, choose Excel output, and download the spreadsheet. Each transaction becomes a row you can filter, sort, and total.</p>
<h3>Which is better for accounting software, Excel or CSV?</h3>
<p>CSV. QuickBooks and Xero import CSV bank files directly, while Excel files usually need to be saved as CSV first. Use Excel when you want to analyze the data yourself.</p>
<h3>What if I forgot the statement password?</h3>
<p>Check the password pattern hint in online banking, try the pattern that matches the statement's age, and re-download the file. If it still fails, ask the bank to reset the statement password or reissue the statement.</p>
<h3>Why does the imported balance not match the statement?</h3>
<p>Almost always a missing, duplicated, or wrongly signed transaction. Compare the import against the PDF line by line, starting with the largest amounts and the first and last rows of the month.</p>
<p>Download the latest statement, unlock it, and convert it to CSV for your books today. Start from the <a href="/banks/bgfibank-europe">BGFIBank Europe converter page</a>, and check <a href="/pricing">pricing</a> if you convert statements every month.</p>"""

ARTICLES = [
    dict(id=f"gen-{DATE}-01", slug=s1, keyword="csv to qbo converter",
         title="CSV to QBO Converter: Turn CSV Into QuickBooks Files",
         excerpt="A csv to qbo converter turns spreadsheet bank data into a QuickBooks-ready QBO file. Learn when to use it, how conversion works, and how to import cleanly.",
         author="Sarah Mitchell", tags=["quickbooks", "csv", "qbo", "how-to"], content=c1),
    dict(id=f"gen-{DATE}-02", slug=s2, keyword="chart of accounts in quickbooks online",
         title="Chart of Accounts in QuickBooks Online: A Setup Guide",
         excerpt="The chart of accounts in quickbooks online drives every report you read. Learn how it is organized, which accounts you need, and how to clean up a messy list.",
         author="James Park", tags=["quickbooks", "accounting", "setup", "small business"], content=c2),
    dict(id=f"gen-{DATE}-03", slug=s3, keyword="how to categorize expenses in quickbooks online",
         title="How to Categorize Expenses in QuickBooks Online Fast",
         excerpt="Learn how to categorize expenses in quickbooks online with bank rules and a short monthly routine, so your profit and loss statement stays accurate all year.",
         author="David Chen, CPA", tags=["quickbooks", "expenses", "bookkeeping", "how-to"], content=c3),
    dict(id=f"gen-{DATE}-04", slug=s4, keyword="berliner sparkasse password protected pdf",
         title="Berliner Sparkasse Password Protected PDF: Open It",
         excerpt="Open a Berliner Sparkasse password protected PDF statement and convert it to Excel or CSV for QuickBooks or Xero, with fixes for when the password fails.",
         author="Sarah Mitchell", tags=["berliner sparkasse", "pdf", "excel", "germany"], content=c4),
    dict(id=f"gen-{DATE}-05", slug=s5, keyword="bgfibank europe password protected pdf",
         title="BGFIBank Europe Password Protected PDF: Full Guide",
         excerpt="Open a BGFIBank Europe password protected PDF statement and convert it to Excel or CSV for your accounting software, plus fixes for common password problems.",
         author="James Park", tags=["bgfibank europe", "pdf", "csv", "europe"], content=c5),
]

def words(html):
    text = re.sub(r"<[^>]+>", " ", html)
    return len([w for w in text.split() if w.strip()])

BRITISH = ["cheque","favourite","behaviour","organise","organised","realise","colour","centre","fibre","licence","defence","programme","whilst","utilise","minimise","maximise","customise","recognise","apologise","enrol","fulfil","labelled","cancelled","travelled","modelled"]

def gates(a, existing_slugs, existing_titles):
    fails = []
    if a["slug"] in existing_slugs: fails.append("slug duplicate")
    if not (40 <= len(a["title"]) <= 70): fails.append(f"title len {len(a['title'])}")
    if not (120 <= len(a["excerpt"]) <= 170): fails.append(f"excerpt len {len(a['excerpt'])}")
    w = words(a["content"])
    if w < 800: fails.append(f"words {w}")
    h2 = a["content"].count("<h2>")
    if h2 < 4: fails.append(f"h2 {h2}")
    low = a["content"].lower()
    for bad in ["lorem","todo","[insert]","xxx","dummy"]:
        if bad in low: fails.append(f"placeholder {bad}")
    text = re.sub(r"<[^>]+>", " ", a["content"]).lower()
    for b in BRITISH:
        if re.search(r"\b"+b+r"\b", text): fails.append(f"british {b}")
    # keyword in title + first 100 words
    kw = a["keyword"]
    if kw not in a["title"].lower() and kw.split()[0] not in a["title"].lower():
        fails.append("keyword not in title")
    first100 = " ".join(text.split()[:100])
    if kw not in first100: fails.append("keyword not in first 100 words")
    # keyword phrase count (no-stuffing for trending 01-03)
    cnt = text.count(kw)
    if a["id"].endswith(("-01","-02","-03")) and cnt > 6: fails.append(f"stuffing count {cnt}")
    # internal links >=3
    links = re.findall(r'href="(/[^"]*)"', a["content"])
    if len(links) < 3: fails.append(f"links {len(links)}")
    # keyword in >=2 h2 and one FAQ question (trending rule; check all)
    h2s = re.findall(r"<h2>(.*?)</h2>", a["content"], re.S)
    h2kw = sum(1 for h in h2s if kw in re.sub(r"<[^>]+>","",h).lower())
    faqs = re.findall(r"<h3>(.*?)</h3>", a["content"], re.S)
    faqkw = sum(1 for f in faqs if kw in re.sub(r"<[^>]+>","",f).lower())
    info = dict(words=w, h2=h2, kwcount=cnt, h2kw=h2kw, faqkw=faqkw, links=links, titlelen=len(a["title"]), excerptlen=len(a["excerpt"]))
    return fails, info

if __name__ == "__main__":
    gen_src = open(GEN).read(); seed_src = open(SEED).read()
    existing_slugs = set(re.findall(r'slug:\s*"([^"]+)"', gen_src)) | set(re.findall(r'slug:\s*"([^"]+)"', seed_src))
    existing_titles = set(t.lower() for t in re.findall(r'title:\s*"([^"]+)"', gen_src+seed_src))
    for a in ARTICLES:
        fails, info = gates(a, existing_slugs, existing_titles)
        print(a["id"], a["slug"], "FAILS:", fails if fails else "PASS", info)
        if a["title"].lower() in existing_titles: print("  TITLE DUPLICATE!")
