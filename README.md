# Product catalog checks for n8n and Apify

Compare supplier price lists, catch a missing size before replacing inventory, or recover product paths during a store migration. Check which attributes should be present for each category. These free workflow templates use paid Apify Actors published by us as **bringing-calm**. You can inspect each sample locally before making a paid call.

**Free checks in your browser** · [Compare two price lists](https://sku-check-merge.bountifulcreek64.chatgpt.site/) · [Find a missing size](https://sku-check-merge.bountifulcreek64.chatgpt.site/missing-variants/) · [Check changed URLs](https://sku-check-merge.bountifulcreek64.chatgpt.site/sku-redirects/) · [Find blank titles](https://sku-check-merge.bountifulcreek64.chatgpt.site/product-data-quality/)

Try up to 100 lines per list. These small checks stay in your browser. Each paid workflow below runs a more detailed check on Apify. [View our Apify profile](https://apify.com/bringing-calm)

| Workflow to import | Expected result with sample data | Sample Actor cost |
| --- | --- | --- |
| [Compare supplier prices by SKU](workflows/supplier-prices.json) | Two clean SKUs. BAG-02 has prices of 18 and 19, so the result is REVIEW_CONFLICTS. | $0.00030 |
| [Catch a missing size variant](workflows/missing-variants.json) | S, M, L became S, L, XL. The count is unchanged but M is gone. HOLD_FEED. | $0.00150 |
| [Build a redirect map](workflows/redirect-map.json) | Two old URLs, one reserved target. One proposed move in the CSV. REVIEW_DRAFT. | $0.00040 |
| [Check category attributes](workflows/product-audit.json) | A flask is missing its capacity, and a box has zero price. REVIEW_ROWS. | $0.00150 |

[Anleitung auf Deutsch](DE.md) · [Report a reproducible problem](https://github.com/dleismann24-boop/catalog-automation-examples/issues/new)

## Choose the right check and batch size

At the listed rates, the $0.01 limit per execution covers these maximum row counts before rounding. Confirm current prices before replacing the samples. The templates read the OUTPUT summary only. Follow the run link to inspect the detailed evidence.

| Question | Rows covered by $0.01 | Where to look |
| --- | ---: | --- |
| Did a size disappear despite an unchanged row count? | 20 previous rows | MISSING and CATEGORIES |
| Do two suppliers disagree on price? | 166 rows across both lists | CONFLICTS and the clean dataset |
| Which old product URLs can move? | 50 old rows | DRAFT and the per-row audit |
| Which required values are missing in one file? | 20 input rows | Status and findings in the default dataset |

For a strict replacement check, keep maxMissingPercent at **0**. The Actor default allows exactly 20% missing keys. Losing a tracked category or receiving an empty replacement always triggers review. Keep complete snapshots together. Splitting a catalog to fit the sample budget can hide missing products or URL collisions.

## Run one example

1. Open a workflow file above, download the raw JSON, then use **Import from File** in a new n8n workflow. Review the nodes before executing. All examples are inactive and use manual triggers.
2. In n8n Credentials create **Header Auth**. Use Authorization as the header name. The value is the word Bearer, a space and your own Apify API token. Select this credential in both HTTP Request nodes. Never paste it into workflow JSON, screenshots or issues.
3. Review current pricing below. Each execution starts one billable Actor run with a $0.01 maximum total charge. Prices are USD at launch, before rounding. n8n hosting costs are separate.
4. Execute once. Open **Review decision** for the route, report and run link. No workflow changes your shop, installs redirects or sends messages. An unsuccessful or still-running job stops before reading output. After a timeout, inspect the original run in Apify Console. Starting over can create another charge.
5. Replace the synthetic rows in **Sample catalog** with a small authorized test. Avoid sensitive fields. Execution data can be retained by n8n and Apify. For larger imports, review the budget and use asynchronous status polling. A successful check only covers the stated rules.

## Use an Actor without n8n

Paste one [sample object](samples) into the JSON input of the corresponding Actor. Each run uses Apify billing.

- [Merge Datasets & Flag Conflicting Product Records](https://apify.com/bringing-calm/autonomous-software-factory) costs $0.06 per 1,000 combined input rows. It compares every field. Project out changing timestamps first. Review CONFLICTS before a full replacement. [Open the price example](https://apify.com/bringing-calm/autonomous-software-factory/examples/compare-supplier-prices-by-sku-and-flag-conflicts).
- [Catalog Import Guard](https://apify.com/bringing-calm/catalog-import-guard) costs $0.50 per 1,000 previous rows. Use an approved snapshot and set maxMissingPercent to zero for strict checks. [Try a missing category](https://apify.com/bringing-calm/catalog-import-guard/examples/detect-missing-categories-in-a-supplier-product-feed).
- [SEO Redirect Recovery](https://apify.com/bringing-calm/seo-redirect-recovery) costs $0.20 per 1,000 old rows. Use exact SKU strings and relative paths. This example demonstrates semicolon CSV and two different header conventions. Review DRAFT and check live routes before deployment.
- [Product Data Quality Auditor](https://apify.com/bringing-calm/product-data-quality-auditor) costs $0.50 per 1,000 input rows. Supply different rules per category. Review missing attributes separately from duplicate prices. [Open the five-row example](https://apify.com/bringing-calm/product-data-quality-auditor/examples/find-duplicate-skus-and-missing-product-attributes).

## Can I redirect a product URL that another item now uses?

Look up the old path in the new catalog before building a redirect. In our [three-product migration example](samples/occupied-product-url.json), SKU 001 moved to a new path, but SKU 004 now uses the original URL. A match on SKU alone would send visitors away from the new item.

| Old SKU | Result | What to do |
| --- | --- | --- |
| 001 | SOURCE_REUSED | Keep /products/bag available for 004. Check links to the old item separately. |
| 002 | CANDIDATE | Check that /products/linen is free and /products/linen-shirt is live. |
| 003 | MISSING_SKU | Confirm whether the mug was discontinued or renumbered. |

Replace the full JSON input in [SEO Redirect Recovery](https://apify.com/bringing-calm/seo-redirect-recovery) with the sample above. The three old rows cost $0.00060 before rounding. Only SKU 002 enters the DRAFT file. Check the live routes separately. A product export cannot show all pages and redirects.

## Check locally

Run `node --test` with Node 22 or newer for offline checks of the workflow graph, fixtures and decision logic. Tests use synthetic responses and make no API calls. For help, open a repository issue with a minimal invented example. Never attach private catalog data.
