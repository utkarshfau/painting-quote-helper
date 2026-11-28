// The business rules for one admin job: writing a painting quote.
// Every rule here came from the business owner. Every rule has a case in cases/cases.json.
// Money is handled in cents so that totals never drift by a cent.

export const RATE_PER_M2_CENTS = 1250; // 12.50 EUR per square metre, per coat
export const FREE_TRAVEL_KM = 10; // travel is free up to this distance
export const TRAVEL_PER_KM_CENTS = 60; // 0.60 EUR per km beyond the free distance
export const MINIMUM_NET_CENTS = 15000; // no job under 150.00 EUR net
export const BIG_JOB_M2 = 100; // jobs over this area get a discount on the labour
export const BIG_JOB_LABOUR_FACTOR = 0.9; // the labour of a big job costs 90% of the full price
export const VAT_RATE = 0.19;

export function quote({ areaM2, coats, distanceKm }) {
  for (const [name, value] of Object.entries({ areaM2, coats, distanceKm })) {
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
      throw new Error(`"${name}" must be a number of 0 or more, got: ${value}`);
    }
  }
  if (!Number.isInteger(coats) || coats < 1) {
    throw new Error(`"coats" must be a whole number of 1 or more, got: ${coats}`);
  }

  const fullLabourCents = Math.round(areaM2 * RATE_PER_M2_CENTS * coats);
  const isBigJob = areaM2 > BIG_JOB_M2;
  const labourCents = isBigJob ? Math.round(fullLabourCents * BIG_JOB_LABOUR_FACTOR) : fullLabourCents;
  const paidKm = Math.max(0, distanceKm - FREE_TRAVEL_KM);
  const travelCents = Math.round(paidKm * TRAVEL_PER_KM_CENTS);
  const netCents = Math.max(MINIMUM_NET_CENTS, labourCents + travelCents);
  const vatCents = Math.round(netCents * VAT_RATE);
  const grossCents = netCents + vatCents;

  return {
    labour: labourCents / 100,
    travel: travelCents / 100,
    net: netCents / 100,
    vat: vatCents / 100,
    gross: grossCents / 100,
    minimumApplied: labourCents + travelCents < MINIMUM_NET_CENTS,
  };
}
