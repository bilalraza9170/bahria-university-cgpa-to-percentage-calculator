/**
 * Bahria University Piecewise Equivalence Model
 * Pure functions with zero DOM dependencies for easy unit testing.
 */
export const BU_BRACKETS = Object.freeze([
  { minG: 0.00, maxG: 1.00, minP: 0.00,   maxP: 50.00,  label: "Probation Band (0.00 – 1.00)" },
  { minG: 1.00, maxG: 2.00, minP: 50.00,  maxP: 60.00,  label: "Pass / Third Division (1.00 – 2.00)" },
  { minG: 2.00, maxG: 3.00, minP: 60.00,  maxP: 71.89,  label: "Second Division (2.00 – 3.00)" },
  { minG: 3.00, maxG: 3.67, minP: 71.89,  maxP: 86.764, label: "First Division (y = 22.2x + 5.29)" },
  { minG: 3.67, maxG: 4.00, minP: 86.764, maxP: 94.00,  label: "Distinction Band (3.67 – 4.00)" }
]);

export const MAX_EQUIVALENCE_PCT = 94.00;

export function getBracketByCGPA(cgpa) {
  return BU_BRACKETS.find(b => cgpa >= b.minG && cgpa <= b.maxG) || BU_BRACKETS[BU_BRACKETS.length - 1];
}

export function getBracketByPercentage(pct) {
  return BU_BRACKETS.find(b => pct >= b.minP && pct <= b.maxP) || BU_BRACKETS[BU_BRACKETS.length - 1];
}

export function cgpaToPercentage(cgpa) {
  const bracket = getBracketByCGPA(cgpa);
  const slope = (bracket.maxP - bracket.minP) / (bracket.maxG - bracket.minG);
  const intercept = bracket.minP - slope * bracket.minG;
  const percentage = bracket.minP + ((cgpa - bracket.minG) / (bracket.maxG - bracket.minG)) * (bracket.maxP - bracket.minP);

  return {
    percentage,
    slope,
    intercept,
    bracketLabel: bracket.label
  };
}

export function percentageToCGPA(pct) {
  const bracket = getBracketByPercentage(pct);
  const slope = (bracket.maxP - bracket.minP) / (bracket.maxG - bracket.minG);
  const intercept = bracket.minP - slope * bracket.minG;
  const exactCgpa = bracket.minG + ((pct - bracket.minP) / (bracket.maxP - bracket.minP)) * (bracket.maxG - bracket.minG);
  const safeRounded = Math.min(4.0, Math.ceil(exactCgpa * 100) / 100);

  return {
    exactCgpa,
    safeRounded,
    slope,
    intercept,
    bracketLabel: bracket.label
  };
}
