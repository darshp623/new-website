import assert from "node:assert/strict";
import { test } from "node:test";
import {
  completedMonths,
  formatDuration,
  formatEmploymentPeriod,
  isActiveEmployment,
} from "../app/lib/employment.ts";
const ongoing = { start: { year: 2026, month: 6, day: 8 }, end: null };
const date = (year, month, day) => ({ year, month, day });
test("Unison completed-month anniversaries", () => {
  for (const [end, duration] of [
    [date(2026, 6, 8), "Less than 1 mo"],
    [date(2026, 7, 7), "Less than 1 mo"],
    [date(2026, 7, 8), "1 mo"],
    [date(2026, 12, 7), "5 mos"],
    [date(2026, 12, 8), "6 mos"],
    [date(2027, 6, 8), "1 yr"],
    [date(2027, 9, 8), "1 yr 3 mos"],
    [date(2028, 6, 8), "2 yrs"],
  ])
    assert.equal(
      formatEmploymentPeriod(ongoing, end),
      `Jun 2026 – Present · ${duration}`,
    );
});
test("month ends, leap years, and year boundaries", () => {
  assert.equal(completedMonths(date(2024, 1, 31), date(2024, 2, 28)), 0);
  assert.equal(completedMonths(date(2024, 1, 31), date(2024, 2, 29)), 1);
  assert.equal(completedMonths(date(2023, 1, 31), date(2023, 2, 28)), 1);
  assert.equal(completedMonths(date(2024, 2, 29), date(2025, 2, 28)), 12);
  assert.equal(completedMonths(date(2026, 12, 8), date(2027, 1, 8)), 1);
  assert.equal(completedMonths(date(2026, 6, 8), date(2026, 5, 8)), 0);
});
test("completed positions stay fixed and historical precision is preserved", () => {
  const historic = {
    start: { year: 2024, month: 9 },
    end: { year: 2024, month: 11 },
    historicalMonths: 3,
  };
  assert.equal(
    formatEmploymentPeriod(historic, date(2026, 12, 12)),
    "Sep 2024 – Nov 2024 · 3 mos",
  );
  assert.equal(
    formatEmploymentPeriod(historic, date(2040, 1, 1)),
    formatEmploymentPeriod(historic, null),
  );
  const exact = { start: date(2024, 10, 8), end: date(2025, 10, 8) };
  assert.equal(
    formatEmploymentPeriod(exact, date(2040, 1, 1)),
    "Oct 2024 – Oct 2025 · 1 yr",
  );
  assert.equal(isActiveEmployment(historic), false);
  assert.equal(isActiveEmployment(ongoing), true);
});
test("server snapshot has no build-time duration", () => {
  assert.equal(formatEmploymentPeriod(ongoing, null), "Jun 2026 – Present");
  assert.equal(formatDuration(25), "2 yrs 1 mo");
});
