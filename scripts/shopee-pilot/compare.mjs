import { readFile } from "node:fs/promises";

const fixture = Array.from({ length: 24 }, (_, index) => {
  const cohort = ["single-variant", "multi-variant", "flash-sale"][index % 3];
  const expectedPrices = cohort === "multi-variant"
    ? { small: 12900 + index * 100, large: 15900 + index * 100 }
    : { standard: 9900 + index * 100 };
  const expectedReviewIds = Array.from(
    { length: index % 2 === 0 ? 2 : 12 },
    (_, review) => String(review + 1),
  );

  return {
    id: `sample-${index + 1}`,
    cohort,
    expected: {
      prices: expectedPrices,
      seller: { rating: 4.7, ratingCount: 100 + index, joinedAt: "2024-01-01" },
      reviewIds: expectedReviewIds,
    },
    observed: index === 23 ? null : {
      prices: index === 1 ? { small: 13000, large: 12900 } : expectedPrices,
      seller: { rating: 4.7, ratingCount: 100 + index, joinedAt: index === 2 ? null : "2024-01-01" },
      reviewIds: index === 3 ? expectedReviewIds.slice(0, 4) : expectedReviewIds,
    },
  };
});

const sellerFields = ["rating", "ratingCount", "joinedAt"];

function summarize(rows) {
  const totals = {
    listings: rows.length,
    returned: 0,
    expectedVariants: 0,
    observedVariants: 0,
    exactPrices: 0,
    expectedSellerFields: 0,
    observedSellerFields: 0,
    matchingSellerFields: 0,
    expectedReviews: 0,
    matchedReviews: 0,
  };

  for (const { expected, observed } of rows) {
    if (observed) totals.returned++;

    for (const [variant, price] of Object.entries(expected.prices)) {
      const actual = observed?.prices?.[variant];
      totals.expectedVariants++;
      if (Number.isSafeInteger(actual)) totals.observedVariants++;
      if (actual === price) totals.exactPrices++;
    }

    for (const field of sellerFields) {
      if (expected.seller?.[field] == null) continue;
      const actual = observed?.seller?.[field];
      totals.expectedSellerFields++;
      if (actual != null) totals.observedSellerFields++;
      if (actual === expected.seller[field]) totals.matchingSellerFields++;
    }

    const expectedReviews = new Set(expected.reviewIds);
    const observedReviews = new Set(observed?.reviewIds);
    totals.expectedReviews += expectedReviews.size;
    for (const review of expectedReviews) {
      if (observedReviews.has(review)) totals.matchedReviews++;
    }
  }

  return totals;
}

function validate(rows) {
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error("Input must be a nonempty array of listing observations.");
  }
  const ids = new Set();
  for (const row of rows) {
    if (!row || typeof row.id !== "string" || !row.id || ids.has(row.id) ||
        typeof row.cohort !== "string" || !row.cohort || !row.expected ||
        !Object.hasOwn(row, "observed")) {
      throw new Error("Each row needs a unique id, cohort, expected data, and observed data or null.");
    }
    ids.add(row.id);
    for (const snapshot of [row.expected, row.observed]) {
      if (snapshot === null) continue;
      if (!snapshot || !snapshot.prices || typeof snapshot.prices !== "object" ||
          Array.isArray(snapshot.prices) ||
          Object.values(snapshot.prices).some((price) => !Number.isSafeInteger(price) || price < 0) ||
          !Array.isArray(snapshot.reviewIds) ||
          snapshot.reviewIds.some((id) => typeof id !== "string")) {
        throw new Error(`Invalid snapshot for ${row.id}. Use integer centavos and an array of string review IDs.`);
      }
    }
  }
}

const inputPath = process.argv[2];
const rows = inputPath ? JSON.parse(await readFile(inputPath, "utf8")) : fixture;
validate(rows);

const cohorts = Map.groupBy(rows, (row) => row.cohort);
console.log(JSON.stringify({
  dataset: inputPath ? "imported observations" : "synthetic fixtures",
  overall: summarize(rows),
  byCohort: Object.fromEntries(
    Array.from(cohorts, ([cohort, entries]) => [cohort, summarize(entries)]),
  ),
}, null, 2));
