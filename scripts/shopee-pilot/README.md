# Shopee PH data-source pilot

Run the synthetic comparison with Node.js 22.

```powershell
node scripts/shopee-pilot/compare.mjs
```

To evaluate a source, choose a few dozen listings covering single variants, multiple variants, flash sales and listings with both few and many reviews. Compare what a shopper sees with the source's output at approximately the same time. Use a source that permits your intended collection, storage and display.

Save one record per listing check in a JSON array and pass the file to the script.

```powershell
node scripts/shopee-pilot/compare.mjs observations.json
```

```json
[
  {
    "id": "shop-id/item-id/2026-12-07T08:00:00Z",
    "cohort": "multi-variant",
    "expected": {
      "prices": { "small": 12900, "large": 15900 },
      "seller": { "rating": 4.7, "ratingCount": 100, "joinedAt": "2024-01-01" },
      "reviewIds": ["review-1", "review-2"]
    },
    "observed": {
      "prices": { "small": 12900 },
      "seller": { "rating": 4.7, "ratingCount": 100 },
      "reviewIds": ["review-1"]
    }
  }
]
```

Use the same variant and review identifiers in both snapshots. Price values are PHP centavos for the selected variant before checkout vouchers and shipping. Limit the reference reviews to a documented sample, such as the latest 20 reviews, and use stable identifiers or consistently anonymized equivalents. Use an empty object or array when the source returns no variants or reviews and use null for a failed listing check.

- Price coverage is observed variants divided by expected variants. Price accuracy among returned variants is exact prices divided by observed variants.
- Seller field coverage is observed fields divided by expected fields. Matching fields show how often the returned value agrees with the reference.
- Review coverage is matched reference review IDs divided by expected review IDs. It measures overlap with the reference sample.

The included fixtures are synthetic. The script makes no network requests and requires no credentials. Repeat the comparison over several days with an authorized source to measure recurring failures and temporary price changes.
