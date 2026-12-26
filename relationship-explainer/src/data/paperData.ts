// Verified meta-analytic data from:
// Le, B., Dove, N. L., Agnew, C. R., Korn, M. S., & Mutso, A. A. (2010).
// Predicting nonmarital romantic relationship dissolution: A meta-analytic synthesis.
// Personal Relationships, 17, 377-390.

export const STUDY_OVERVIEW = {
  studies: 137,
  participants: 37761,
  yearsSpan: 33,
  yearRange: "1973–2006",
  breakupRatePercent: 34,
  avgDurationWeeks: 88,
  avgFollowUpWeeks: 145,
  citation: "Le, Dove, Agnew, Korn, & Mutso (2010) · Personal Relationships",
} as const;

export type PredictorDatum = {
  label: string;
  shortLabel?: string;
  d: number; // Fixed-effects weighted mean d (negative = protects, positive = risk)
  k: number; // Number of studies
  category: "relationship" | "individual" | "external";
  tier: "large" | "moderate" | "small" | "negligible";
  note?: string;
};

export const INDIVIDUAL_PREDICTORS: PredictorDatum[] = [
  {
    label: "Avoidant Attachment",
    d: 0.214,
    k: 15,
    category: "individual",
    tier: "small",
  },
  {
    label: "Anxious Attachment",
    d: 0.142,
    k: 16,
    category: "individual",
    tier: "small",
  },
  {
    label: "Destiny Beliefs",
    shortLabel: "Destiny Beliefs ('Soulmates')",
    d: 0.14,
    k: 7,
    category: "individual",
    tier: "small",
  },
  {
    label: "Openness",
    d: 0.086,
    k: 4,
    category: "individual",
    tier: "negligible",
  },
  {
    label: "Self-Esteem",
    d: 0.029,
    k: 7,
    category: "individual",
    tier: "negligible",
  },
  {
    label: "Neuroticism",
    d: 0.014,
    k: 4,
    category: "individual",
    tier: "negligible",
  },
  {
    label: "Extraversion",
    d: -0.008,
    k: 4,
    category: "individual",
    tier: "negligible",
  },
];

export const PROTECTIVE_FACTORS: PredictorDatum[] = [
  {
    label: "Positive Illusions",
    d: -0.991,
    k: 5,
    category: "relationship",
    tier: "large",
    note: "Rose-colored glasses",
  },
  {
    label: "Commitment",
    d: -0.798,
    k: 58,
    category: "relationship",
    tier: "large",
  },
  {
    label: "Love",
    d: -0.766,
    k: 9,
    category: "relationship",
    tier: "large",
  },
  {
    label: "Self-Overlap (IOS)",
    d: -0.696,
    k: 19,
    category: "relationship",
    tier: "moderate",
    note: "Inclusion of Other in Self",
  },
  {
    label: "Dependence",
    d: -0.676,
    k: 4,
    category: "relationship",
    tier: "moderate",
  },
  {
    label: "Trust",
    d: -0.644,
    k: 6,
    category: "relationship",
    tier: "moderate",
  },
  {
    label: "Investments",
    d: -0.557,
    k: 28,
    category: "relationship",
    tier: "moderate",
  },
  {
    label: "Satisfaction",
    d: -0.523,
    k: 55,
    category: "relationship",
    tier: "moderate",
    note: "Surprisingly weaker",
  },
];

export const RISK_AND_EXTERNAL: PredictorDatum[] = [
  {
    label: "Ambivalence",
    d: 0.674,
    k: 7,
    category: "relationship",
    tier: "moderate",
    note: "Feeling torn / uncertain",
  },
  {
    label: "Perceived Alternatives",
    d: 0.573,
    k: 30,
    category: "relationship",
    tier: "moderate",
    note: "Grass looks greener",
  },
  {
    label: "Conflict",
    d: 0.161,
    k: 14,
    category: "relationship",
    tier: "negligible",
    note: "Smaller than expected",
  },
  {
    label: "Social Network Support",
    d: -0.501,
    k: 11,
    category: "external",
    tier: "moderate",
    note: "Friends & family approval",
  },
];

export const GENDER_MODERATION = {
  femaleStronger: [
    { label: "Self-Disclosure", beta: -0.814, k: 6 },
    { label: "Closeness", beta: -0.788, k: 8 },
    { label: "Relationship Quality", beta: -0.67, k: 6 },
    { label: "Network Support", beta: -0.486, k: 11 },
    { label: "Conflict", beta: -0.42, k: 14 },
  ],
  maleStronger: [
    { label: "Dyadic Adjustment", beta: 0.716, k: 6 },
    { label: "Ambivalence", beta: 0.473, k: 7 },
    { label: "Satisfaction", beta: 0.354, k: 55 },
  ],
} as const;

// Selected points from Table 4 (Expected breakup % by initial duration & tracking lag)
export const BREAKUP_CURVE_SAMPLES = [
  { durationLabel: "6 wks", weeks: 6, lag1Yr: 41.0, lag2Yr: 45.1 },
  { durationLabel: "6 mos", weeks: 26, lag1Yr: 39.0, lag2Yr: 43.1 },
  { durationLabel: "1 yr", weeks: 52, lag1Yr: 36.4, lag2Yr: 40.5 },
  { durationLabel: "2 yrs", weeks: 104, lag1Yr: 31.1, lag2Yr: 35.2 },
  { durationLabel: "3 yrs", weeks: 156, lag1Yr: 25.9, lag2Yr: 30.0 },
] as const;
