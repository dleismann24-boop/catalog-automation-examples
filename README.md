# Product catalog checks for n8n and Apify

Compare supplier price lists, catch a missing size before replacing inventory, or recover product paths during a store migration. These free workflow templates use paid Apify Actors published by us as **picked_airbag**. You can inspect each sample locally before making a paid call.

[Try the free price comparison demo](https://sku-check-merge.bountifulcreek64.chatgpt.site) · [View our Apify profile](https://apify.com/picked_airbag)

| Workflow to import | Expected result with sample data | Sample Actor cost |
| --- | --- | --- |
| [Compare supplier prices by SKU](workflows/supplier-prices.json) | Two clean SKUs. BAG-02 has prices of 18 and 19, so the result is REVIEW_CONFLICTS. | $0.00030 |
| [Catch a missing size variant](workflows/missing-variants.json) | S, M, L became S, L, XL. The count is unchanged but M is gone. HOLD_FEED. | $0.00150 |
| [Build a redirect map](workflows/redirect-map.json) | Two old URLs, one reserved target. One proposed move in the CSV. REVIEW_DRAFT. | $0.00040 |

## Run one example

1. Open a workflow file above, download the raw JSON, then use **Import from File** in a new n8n workflow. Review the nodes before executing. All examples are inactive and use manual triggers.
2. In n8n Credentials create **Header Auth**. Use Authorization as the header name. The value is the word Bearer, a space and your own Apify API token. Select this credential in both HTTP Request nodes. Never paste it into workflow JSON, screenshots or issues.
3. Review current pricing below. Each execution starts one billable Actor run with a $0.01 maximum total charge. Prices are USD at launch, before rounding. n8n hosting costs are separate.
4. Execute once. Open **Review decision** for the route, report and run link. No workflow changes your shop, installs redirects or sends messages. An unsuccessful or still-running job stops before reading output. After a timeout, inspect the original run in Apify Console. Starting over can create another charge.
5. Replace the synthetic rows in **Sample catalog** with a small authorized test. Avoid sensitive fields. Execution data can be retained by n8n and Apify. For larger imports, review the budget and use asynchronous status polling. A successful check only covers the stated rules.

## Use an Actor without n8n

Paste one [sample object](samples) into the JSON input of the corresponding Actor. Each run uses Apify billing.

- [Merge Datasets & Flag Conflicting Product Records](https://apify.com/picked_airbag/autonomous-software-factory) costs $0.06 per 1,000 combined input rows. It compares every field. Project out changing timestamps first. Review CONFLICTS before a full replacement. [Open the price example](https://apify.com/picked_airbag/autonomous-software-factory/examples/compare-supplier-prices-by-sku-and-flag-conflicts).
- [Catalog Import Guard](https://apify.com/picked_airbag/catalog-import-guard) costs $0.50 per 1,000 previous rows. Use an approved snapshot and set maxMissingPercent to zero for strict checks. [Try a missing category](https://apify.com/picked_airbag/catalog-import-guard/examples/detect-missing-categories-in-a-supplier-product-feed).
- [SEO Redirect Recovery](https://apify.com/picked_airbag/seo-redirect-recovery) costs $0.20 per 1,000 old rows. Use exact SKU strings and relative paths. This example demonstrates semicolon CSV and two different header conventions. Review DRAFT and check live routes before deployment.

## Check locally

Run `node --test` with Node 22 or newer for offline checks of the workflow graph, fixtures and decision logic. Tests use synthetic responses and make no API calls. For help, open a repository issue with a minimal invented example. Never attach private catalog data.
