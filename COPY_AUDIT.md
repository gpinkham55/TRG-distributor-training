# Copy audit: TRG Distributor Training

Step 2 of the copy job. No copy has been edited. Strike or change any row, then approve, and I will make the edits in Step 4.

## Voice used

CLAUDE.md is the style guide and it overrides the default voice in the brief. That means:

- Professional textbook tone in plain English, written to a branch or shop employee. Imperative sentences.
- No em dashes. No "because", "matters", "while" as a contrast, "exists/existing", "naming/named", times of day, or days of the week.
- Never describe a thing by what it is not ("X, not Y", "X instead of Y", "X rather than Y").
- No real rates, costs, margins, or employee names. Placeholders only.
- The CLAUDE.md "Correct" examples are the model for tone. The Module 1 takeaway at line 260 is one of them word for word, and it is not flagged.

Where the brief and CLAUDE.md disagree (contractions, a conversational trainer voice), the rewrites follow CLAUDE.md.

## Summary

- Files read: every page, layout, and component, and all 16 modules in full.
- Rows flagged: **86**. Of those, **69** have a proposed change and **17** are flagged with a recommendation to keep.
- Em dashes in visitor copy: **0**. Stock AI vocabulary (elevate, unlock, leverage, seamless, and the rest of the list): **0**. "Whether you're... or..." openers: **0**. Generic calls to action: **0**.
- The copy is already close to the CLAUDE.md voice. Most rows are single words or one sentence.

### Count per pattern

| Pattern | Count |
|---|---|
| Figurative language, idiom, or shorthand | 24 |
| Copy that talks about itself | 17 |
| Flagged word (stays, lands, every time) | 10 |
| Redundant or wordy | 9 |
| Alt text describes the planned picture | 8 |
| Antithesis or parallel pair | 5 |
| Awkward grammar or typo (found in passing) | 4 |
| List of three for rhythm | 3 |
| Closing line restates | 2 |
| Meta title has no keywords | 1 |
| Rhetorical question and answer | 1 |
| Claim with no specifics | 1 |
| CLAUDE.md rule: "X, not Y" | 1 |
| Em dashes | 0 |
| Stock AI vocabulary | 0 |
| "Whether you're... or..." openers | 0 |
| Generic calls to action | 0 |
| "Not just X, it's Y" constructions | 0 |
| "matters", "quietly", "held up", "carry the load", "the work", "sticks" | 0 |

### Decisions I need from you

1. **Module intro sentences (16 rows).** Each module opens with "This module covers..." or "This module teaches...". That is copy talking about itself, and the Learning objectives list right under it says the same thing. It is also normal textbook practice. I recommend keeping them. Say "cut the intros" and I will remove the sentence from all 16.
2. **Key takeaway boxes and case study closers.** These restate the section on purpose. I flagged only the ones with figurative or formula wording.
3. **Module 15 (RMAs and Returns), lines 140 and 142.** These read as hand-written. I proposed a light trim only. Strike the rows to leave them alone.
4. **Alt text (8 rows).** Eight pictures carry the description of the picture that was planned. The README in public/img/modules/ has the description of the picture that was taken. I propose copying the README text into the module so the two match.

### Facts that look wrong (flagged, not changed)

| Where | What I found |
|---|---|
| src/content/modules/customer-records.md:3 and src/data/syllabus.ts:13 | Module 3 is titled "Customer Records in P21" on its own page and "Customer Records" on the course outline and progress table. |
| src/content/modules/hydraulic.md:3 and src/data/syllabus.ts:17 | Module 7 is "Hydraulic Hose, Fittings, and Threads" on its own page and "Hydraulic Hose and Fittings" on the outline. |
| src/content/modules/expansion-joints-belting-sealing.md:3 and src/data/syllabus.ts:26 | Module 16 is "Expansion Joints, Belting, and Fluid Sealing, plus Capstone" on its own page and "Expansion Joints, Belting, and Fluid Sealing" on the outline. |
| src/content/modules/hydraulic.md:11 and hose-assemblies-kits.md:11 | Module 7 says hydraulic hoses are "the most common hose assemblies a branch builds". Module 9 says a hose assembly is "the product a branch builds most often". Both can be true; check that is what you mean. |
| src/content/modules/fluid-conveyance-fundamentals.md:331 | "by end of day" may fall under the CLAUDE.md rule on times of day. |
| src/content/modules/rmas-returns.md:223 and expansion-joints-belting-sealing.md:297 | The module quiz paragraph in Modules 15 and 16 is worded differently from the other 14 modules. Same facts. |
| supabase/schema.sql:188 | The database message says "No attempts left". The site says "tries" everywhere else. This lives in SQL, so it is out of scope. |
| src/content/modules/customer-records.md:254 | A stray period after "receiving site." in a table cell; the other cells have none. |

### Not covered

- Quiz questions, answer choices, and explanations. They live in the Supabase database, not in this repo.
- README.md, CLAUDE.md, and public/img/modules/README.md. Visitors do not see them.
- The admin page (Trainee Activity). Read in full; nothing flagged.

### Flagged words left alone

- "stay" and "stays" where the meaning is literal: "stay clear" (Module 9), solvents that "stay in the hose" (Module 4), materials that "must stay untouched once hot" (Module 11), parts that "stay an edge margin away" (Module 12), a PO line that "stays linked" (Module 13).
- "every time" where it is a plain instruction: "Read the title bar every time you sign in", "Use a new gasket every time", "Confirm the class every time".
- "Same red rubber every time" (Module 10) and "while I wait" (Module 1) are inside customer quotes.

## Site pages

### src/layouts/Base.astro

Nav labels, footer, logo alt text, and the default meta description. Nothing flagged.

### src/pages/index.astro

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 5 | title="Home" | Meta title has no keywords | title="Industrial Distribution Training" | Browser tab and search result read "Industrial Distribution Training \| TRG Distributor Training". |
| 7 | Shared core curriculum | Figurative language, idiom, or shorthand | Core training for every branch |  |
| 14 | Every module, every trainee | Antithesis or parallel pair | Everyone takes every module |  |

### src/pages/course.astro

Nothing flagged.

### src/pages/signin.astro

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 8 | New here? Pick Register. | Rhetorical question and answer | If you are new, select Register. |  |

### src/pages/progress.astro

Nothing flagged.

### src/pages/404.astro

Nothing flagged.

### src/pages/admin.astro

Nothing flagged.

### src/pages/modules/[slug].astro

The module page frame ("Finish this module", quiz buttons). Nothing flagged.

### src/components/QuizRunner.astro

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 42 | Talk to your Manager about next steps. | Figurative language, idiom, or shorthand | Ask your Manager what to do next. |  |
| 103 | Talk to your Manager about next steps. | Figurative language, idiom, or shorthand | Ask your Manager what to do next. |  |

## Modules

### Module 1: The Distributor Business

`src/content/modules/distributor-business.md`

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 11 | This module covers how the business works, who buys from us, the standards and materials we work ... | Copy that talks about itself | (no change) | Recommend keep. See decision 1. |
| 66 | Here is what each person does. | Copy that talks about itself | (cut) | Proposed cut. The numbered steps follow directly. |
| 77 | Customers reorder from the branch that does all three every time. | Flagged word (stays, lands, every time) | Customers reorder from the branch that does all three on every order. |  |
| 140 | The same products show up in all four industries. What changes is the media, the pressure, the temperature, and the urgency. Ask about media, pressure, temperature, and urgency on every request. | Redundant or wordy | All four industries use the same products. The media, pressure, temperature, and urgency differ. Ask about all four on every request. |  |
| 197 | STAMPED tells you what the customer needs. Standards tell you how to build it. Materials tell you what it can survive. You need all three before you quote. | List of three for rhythm | Before you quote, know three things: what the customer needs (STAMPED), how to build it (the standard), and what the part must handle (the material). | Also removes a double space after "KEY TAKEAWAY:". |
| 201 | Every request passes through several hands before it becomes an invoice. | Figurative language, idiom, or shorthand | Several people handle every request before it becomes an invoice. |  |
| 264 | This section is a map of the windows; | Figurative language, idiom, or shorthand | This section lists the windows in order; |  |

### Module 2: P21 Navigation and Inquiry

`src/content/modules/p21-navigation-inquiry.md`

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 11 | This module teaches you to move around P21 and look things up fast. | Copy that talks about itself | (no change) | Recommend keep. See decision 1. |
| 50 | Your most-used windows, one click away | Figurative language, idiom, or shorthand | Your most-used windows, opened with one click |  |
| 57 | Your user ID is your signature in P21. | Figurative language, idiom, or shorthand | P21 puts your user ID on every change. |  |
| 182 | Customer Master Inquiry main screen with the customer ID and contacts highlighted, and the Physical Address, Credit Status, Ship To / Salesrep, Customer Notes, Customer Sales History, Open Orders, and Open Quotes tabs highlighted | Alt text describes the planned picture | Customer Master Inquiry main screen with the customer ID highlighted, and the tab overflow menu open with the Customer Notes, Customer Sales History, and Ship To / Salesrep tabs highlighted | Proposed text is the description already in public/img/modules/README.md. |
| 228 | Item Master Inquiry main screen with the item ID, description, location, net quantity available, and unit of measure highlighted, and the Inventory, Open PO, Open Order, and Substitute tabs highlighted | Alt text describes the planned picture | Item Master Inquiry main screen with the item ID, description, location, and unit of measure highlighted, and the Inventory, Open PO, Open Order, and Substitute tabs highlighted. The branch name is covered | Proposed text is the description already in public/img/modules/README.md. |
| 325 | Order Inquiry main screen with the order number, customer, PO number, status, and line items highlighted, and the Shipments and Invoices tabs highlighted | Alt text describes the planned picture | Order Drill Down By Order (the order inquiry window) with the order number, customer, PO number, status, and line items highlighted, and the Shipments tab highlighted. Invoices show as a column on the Shipments tab | Proposed text is the description already in public/img/modules/README.md. |
| 368 | Prices change; last year's price is history | Figurative language, idiom, or shorthand | Prices change; last year's price may be out of date |  |
| 376 | Real orders, real shipments, real invoices | List of three for rhythm | Orders that ship and bill a real customer |  |

### Module 3: Customer Records in P21

`src/content/modules/customer-records.md`

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 11 | This module teaches you to add and maintain the two records you will change most: **contacts** and ... | Copy that talks about itself | (no change) | Recommend keep. See decision 1. |
| 87 | Contact Maintenance main screen with the name, title, phone, and email highlighted, and the tabs that hold the customer link and document settings highlighted | Alt text describes the planned picture | Contact Maintenance main screen with the name, title, and email highlighted, and the Phone / Email and Document tabs highlighted. The customer link is the grid on the main screen | Proposed text is the description already in public/img/modules/README.md. |
| 97 | Phone and extension typed together are allowed. Get the number entered | Awkward grammar or typo (found in passing) | Typing the phone and extension together is fine. Get the number on file |  |
| 107 | That one question keeps the account clean. | Closing line restates | The answer tells you which contact to retire. |  |
| 129 | Ship To Maintenance main screen with the ship-to name and address highlighted, and the tabs that hold the carrier, delivery instructions, and tax settings highlighted | Alt text describes the planned picture | Ship To Maintenance main screen with the ship-to name and address highlighted, and the Delivery tab (carrier and delivery instructions) and the Tax tab highlighted | Proposed text is the description already in public/img/modules/README.md. |

### Module 4: Fluid Conveyance Fundamentals

`src/content/modules/fluid-conveyance-fundamentals.md`

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 11 | This module teaches how a hose is built, the STAMPED questions that pick the right one, and the ... | Copy that talks about itself | (no change) | Recommend keep. See decision 1. |

### Module 5: Industrial Hose and Fittings

`src/content/modules/industrial-hose-fittings.md`

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 11 | This module covers the main hose families, the couplings that go on them, and how couplings are ... | Copy that talks about itself | (no change) | Recommend keep. See decision 1. |
| 57 | step up to rubber | Figurative language, idiom, or shorthand | use rubber |  |
| 185 | The same 2 in cam and groove fitting shows up on a farm, a job site, and a chemical plant. What changes is the fitting material, the gasket, and the hose behind it. | List of three for rhythm | A farm, a job site, and a chemical plant all use the same 2 in cam and groove fitting. The fitting material, the gasket, and the hose differ. | Same "The same X shows up... What changes is..." frame as Module 1 line 140. |
| 226 | The pump starved for water: layflat was on the suction side. The right hose on each side keeps the pump fed and the water moving. | Closing line restates | The pump got no water. The layflat on the suction side collapsed. Hardwall suction hose fixes it. |  |

### Module 6: Order Entry and Quoting

`src/content/modules/order-entry-quoting.md`

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 11 | This module walks through order entry | Figurative language, idiom, or shorthand | This module covers order entry |  |
| 11 | This module walks through order entry and quoting in P21, then pick tickets, shipping, invoicing, ... | Copy that talks about itself | (no change) | Recommend keep. See decision 1. |
| 45 | Order Entry main screen with the customer, ship-to, contact, PO number, and required date highlighted, and the tabs that hold the carrier and line items highlighted | Alt text describes the planned picture | Order Entry main screen with the customer, ship-to, contact, PO number, and required date highlighted, and the Ship Info tab (carrier) and the Items tab highlighted | Proposed text is the description already in public/img/modules/README.md. |
| 60 | A promise you can't keep costs more than an honest later date. | Antithesis or parallel pair | If you can't keep a date, give a later one you can. |  |
| 113 | the vendor stays out of sight | Flagged word (stays, lands, every time) | you keep the vendor hidden |  |
| 135 | A surprise backorder costs more trust than the delay. | Antithesis or parallel pair | An unannounced backorder loses the customer's trust. |  |
| 155 | A big jump or drop gets a second look before you quote it. | Figurative language, idiom, or shorthand | Check a big jump or drop before you quote it. |  |
| 214 | Order Entry main screen for a quote with the quote flag, expiration date, and lead time highlighted, and the tabs or buttons that hold the line items and convert-to-order option highlighted | Alt text describes the planned picture | Order Entry main screen for a quote with the quote flag and expiration date highlighted, the Items tab highlighted, and the right-click menu open with Convert to Order highlighted | Proposed text is the description already in public/img/modules/README.md. |
| 244 | You'll often be wrong and lose the customer's trust by guessing and calling it a fact. | Redundant or wordy | A guess given as fact is often wrong, and it loses the customer's trust. |  |
| 283 | Vendor costs move | Figurative language, idiom, or shorthand | Vendor costs change |  |

### Module 7: Hydraulic Hose, Fittings, and Threads

`src/content/modules/hydraulic.md`

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 11 | This module covers hydraulic hose types, fluids and ratings, the thread and connection families, ... | Copy that talks about itself | (no change) | Recommend keep. See decision 1. |
| 28 | and the injury can look minor at first, but has life threatening potential. | Awkward grammar or typo (found in passing) | The injury can look minor at first and still be life threatening. | Splits the sentence after "through skin." |
| 128 | never use thread sealant to try and make a mismatched pair seal | Redundant or wordy | never use thread sealant to make a mismatched pair seal |  |
| 242 | Installation errors cause a large share of field failures. | Claim with no specifics | The installation is often the cause. | No figure behind "a large share". If you have a number, give it to me. |
| 320 | it's best to measure before you assume. | Redundant or wordy | measure it. |  |
| 391 | the answer is "now". | Awkward grammar or typo (found in passing) | the answer is "now." |  |

### Module 8: Pneumatic Hose, Tubing, and Fittings

`src/content/modules/pneumatic.md`

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 11 | This module covers the plant air system, air hose and tubing, tube fittings, quick couplers, air ... | Copy that talks about itself | (no change) | Recommend keep. See decision 1. |

### Module 9: Hose Assemblies as Kits

`src/content/modules/hose-assemblies-kits.md`

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 11 | This module covers the spec, the build, the crimp chart, testing and tagging, assemblies as kits in ... | Copy that talks about itself | (no change) | Recommend keep. See decision 1. |
| 108 | Always refer to the crimp chart to ensure fittings are crimped within manufacturer established tolerances. | Redundant or wordy | Check the crimp chart on every build. Crimp every fitting inside the maker's tolerance. |  |

### Module 10: Sheet Rubber and Gasket Materials

`src/content/modules/sheet-rubber-gasket-materials.md`

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 11 | This module covers elastomer sheet rubber, compressed fiber sheet, PTFE, ePTFE, and flexible ... | Copy that talks about itself | (no change) | Recommend keep. See decision 1. |
| 68 | step up to compressed fiber, PTFE, or graphite | Figurative language, idiom, or shorthand | use compressed fiber, PTFE, or graphite |  |
| 237 | A wrong material in steam or chemical service could be a catastrophic failure. | Awkward grammar or typo (found in passing) | A wrong material in steam or chemical service can fail catastrophically. |  |

### Module 11: Flanges, Gaskets, and Installation

`src/content/modules/flanges-gaskets-installation.md`

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 11 | This module covers flange faces and classes, gasket dimensions, spiral wound gaskets, installation ... | Copy that talks about itself | (no change) | Recommend keep. See decision 1. |
| 22 | Walk a customer through the common causes of a leaking flange. | Figurative language, idiom, or shorthand | Explain the common causes of a leaking flange to a customer. |  |
| 128 | sheet gaskets give way to spiral wound gaskets (ASME B16.20). | Figurative language, idiom, or shorthand | spiral wound gaskets (ASME B16.20) replace sheet gaskets. |  |

### Module 12: Custom Gasket Fabrication and Estimating

`src/content/modules/custom-gasket-estimating.md`

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 11 | This module covers how custom gaskets are made, how to take in a job, how to figure the material ... | Copy that talks about itself | (no change) | Recommend keep. See decision 1. |
| 40 | Die cutting stays in use for high-volume repeat parts | Flagged word (stays, lands, every time) | Die cutting is still used for high-volume repeat parts |  |
| 79 | offset like eggs in a carton | Figurative language, idiom, or shorthand | (no change) | Recommend keep. The comparison is specific and shows the layout. |
| 147 | Waterjet wins small and urgent jobs with no tooling. A die wins large repeat runs. | Figurative language, idiom, or shorthand | Waterjet suits small, urgent jobs with no tooling. A die suits large repeat runs. |  |
| 182 | A cheap quote on the wrong material costs the customer more and costs you a customer. | Antithesis or parallel pair | A low price on the wrong material fails in service and loses the customer. |  |
| 247 | A die wins large repeat runs | Figurative language, idiom, or shorthand | A die suits large repeat runs |  |
| 250 | Rates and margins stay inside the branch | Flagged word (stays, lands, every time) | Rates and margins are for branch staff only |  |

### Module 13: Purchasing and Receiving

`src/content/modules/purchasing-receiving.md`

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 11 | gets special orders moving | Figurative language, idiom, or shorthand | starts special orders |  |
| 11 | This module covers purchase orders in P21, lead times and promise dates, special orders and direct ... | Copy that talks about itself | (no change) | Recommend keep. See decision 1. |
| 50 | Purchase Order Entry main screen with the vendor, ship-to, and promise date highlighted, and the tab that holds the item lines highlighted; blur any cost | Alt text describes the planned picture | Purchase Order Entry main screen with the vendor, required date, and expected date highlighted, and the Ship To and Items tabs highlighted. Every cost is covered | Proposed text is the description already in public/img/modules/README.md. |
| 90 | the vendor should stay out of sight | Flagged word (stays, lands, every time) | you keep the vendor hidden |  |
| 112 | A part in the wrong bin creates inventory errors several different ways and can result in a customer not getting what they ordered. | Redundant or wordy | A part in the wrong bin causes short counts and extra buys, and a customer can miss their order. | "Short counts and extra buys" is the wording Module 14 uses for the same fault. |
| 116 | A box left unreceived can result in a late order to the customer and/or a missing order to you. | Redundant or wordy | A box left unreceived makes the customer's order late and your own order look lost. | Meaning check: I read "a missing order to you" as the PO looking lost. Correct me if it means something else. |

### Module 14: Inventory Counts and Replenishment

`src/content/modules/inventory-counts-replenishment.md`

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 8 | Why P21 and the shelf drift apart | Figurative language, idiom, or shorthand | Why P21 and the shelf stop matching | Meta description. Low priority; "drift" is a mild figure. |
| 11 | This module covers cycle, annual, and spot counts, variances and adjustments, min and max, and replenishment. | Copy that talks about itself | (no change) | Recommend keep. See decision 1. |
| 25 | Why P21 and the Shelf Drift Apart | Figurative language, idiom, or shorthand | Why P21 and the Shelf Stop Matching | Heading; changes the on-page anchor link. |
| 27 | P21 and the shelf drift apart. | Figurative language, idiom, or shorthand | P21 and the shelf stop matching. |  |
| 38 | Most variances start with a step done wrong upstream: receiving, picking, building, or putaway. Do it right the first time, and the counts stay right. | Flagged word (stays, lands, every time) | Most variances start with an earlier step done wrong: receiving, picking, building, or putaway. Do each step right the first time and the counts match. |  |
| 121 | The max should land on a full pack or reel | Flagged word (stays, lands, every time) | Set the max to a full pack or reel |  |
| 122 | Lower the min and max so cash stays free | Flagged word (stays, lands, every time) | Lower the min and max to buy less of it |  |
| 133 | Slow movers stay below the old max | Flagged word (stays, lands, every time) | Buy slow movers below the old max |  |
| 135 | items that stopped moving | Figurative language, idiom, or shorthand | items that stopped selling |  |
| 166 | Counts copied from P21, and the shelf stays wrong | Flagged word (stays, lands, every time) | Counts copied from P21, and the error is never found |  |

### Module 15: RMAs and Returns

`src/content/modules/rmas-returns.md`

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 10 | A return handled by the steps keeps the customer and gets the branch its money back from the vendor or the carrier. A return handled loosely puts damaged parts back on the shelf and gives away credit. | Antithesis or parallel pair | Follow the steps and the branch keeps the customer and recovers its money from the vendor or the carrier. Skip them and damaged parts go back on the shelf and credit is given away. |  |
| 10 | This module covers return reasons and policy, entering an RMA in P21, credit or replacement, ... | Copy that talks about itself | (no change) | Recommend keep. See decision 1. |
| 47 | Almost every valid return should be able to be traced back to the breakdown in the sales/spec/build process. | Redundant or wordy | Almost every valid return traces back to a missed step in the sale, the spec, or the build. |  |
| 111 | Make sure the customer understands that the RMA is authorization to return material, not a credit memo. | CLAUDE.md rule: "X, not Y" | Tell the customer the RMA authorizes the return. The credit comes after inspection. |  |
| 140 | They may issue a distributor credit without returning the item, and the distributor then issues the customer's credit. Or, they may want the item sent back for evaluation, and credit issued only after the item is confirmed to be defective. During this time, the customer's RMA remains open, waiting on the vendor to decide whether credit will be issued or not. If the vendor refuses to issue credit, usually due to product misuse, then the customer does not receive credit. | Redundant or wordy | The vendor may credit the distributor without taking the item back, and the distributor then credits the customer. Or the vendor may want the item back and give credit only after confirming the defect. The customer's RMA remains open until the vendor decides. If the vendor refuses credit, usually for misuse, the customer gets no credit. | Reads as hand-written. Light trim only; strike this row to leave it as is. |
| 142 | Returns are a drain on a distributor's profitability, as they take time and effort to process. When a credit is issued to a customer and the distributor doesn't receive credit from the vendor, the loss can have an enormous effect on the distributor's profitability and take days, and sometimes weeks, to recover from. | Figurative language, idiom, or shorthand | Every return takes time and effort to process. A customer credit the vendor does not cover is a direct loss, and it can take days or weeks to recover. | Reads as hand-written. Light trim only; strike this row to leave it as is. |

### Module 16: Expansion Joints, Belting, and Fluid Sealing, plus Capstone

`src/content/modules/expansion-joints-belting-sealing.md`

| Line | Original | Pattern | Proposed rewrite | Note |
|---|---|---|---|---|
| 10 | This last module covers three more product lines most branches sell: rubber expansion joints, ... | Copy that talks about itself | (no change) | Recommend keep. See decision 1. |

