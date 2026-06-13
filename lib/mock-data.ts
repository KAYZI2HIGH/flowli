import {
  calculateCreditFloor,
  calculateLoanCeiling,
  calculateAverageMonthly,
  calculateVolatility,
  MAX_REPAYMENT_RATE,
} from "./credit-engine";

export const MOCK_WORKER = {
  name: "Emeka Okafor",
  bvn: "22187654321",
  nin: "98765432100",
  platforms: ["OPay", "Moniepoint", "Bolt"] as const,
  primaryAccount: "OPay ***4521",
};

export const MOCK_EARNINGS = [
  42000, 38000, 51000, 29000, 44000, 47000, 33000, 55000, 41000, 36000, 48000,
  52000,
];

export const MOCK_LOAN = {
  principal: 75000,
  amountRepaid: 28400,
  remaining: 46600,
  lender: "Specta by Sterling",
  interestRate: 4.5,
  status: "Active" as const,
  startedMonthsAgo: 3,
  monthsRemaining: 4,
  repaymentRate: MAX_REPAYMENT_RATE,
};

export const MOCK_REPAYMENT_LOG = [
  {
    id: "1",
    platform: "OPay" as const,
    inflow: 4200,
    routed: 1050,
    date: new Date("2025-06-10T14:32:00"),
    status: "Settled" as const,
  },
  {
    id: "2",
    platform: "Moniepoint" as const,
    inflow: 12000,
    routed: 3000,
    date: new Date("2025-06-08T09:15:00"),
    status: "Settled" as const,
  },
  {
    id: "3",
    platform: "OPay" as const,
    inflow: 6800,
    routed: 1700,
    date: new Date("2025-06-05T16:45:00"),
    status: "Settled" as const,
  },
  {
    id: "4",
    platform: "Bolt" as const,
    inflow: 9500,
    routed: 2375,
    date: new Date("2025-06-03T11:20:00"),
    status: "Settled" as const,
  },
  {
    id: "5",
    platform: "OPay" as const,
    inflow: 5100,
    routed: 1275,
    date: new Date("2025-06-01T08:00:00"),
    status: "Settled" as const,
  },
];

export const MOCK_LENDERS = [
  {
    id: "specta",
    name: "Specta by Sterling",
    rate: 4.5,
    maxAmount: 500000,
    minFloor: 25000,
  },
  {
    id: "fairmoney",
    name: "FairMoney Business",
    rate: 5.2,
    maxAmount: 300000,
    minFloor: 20000,
  },
  {
    id: "carbon",
    name: "Carbon Zero",
    rate: 3.8,
    maxAmount: 250000,
    minFloor: 30000,
  },
];

const computedFloor = calculateCreditFloor(MOCK_EARNINGS);
const computedAverage = calculateAverageMonthly(MOCK_EARNINGS);
const computedVolatility = calculateVolatility(MOCK_EARNINGS);

export const DERIVED = {
  creditFloor: 31500,
  averageMonthly: 43000,
  volatilityIndex: 0.18,
  loanCeiling: 94500,
  repaymentRate: MAX_REPAYMENT_RATE,
  computed: {
    creditFloor: computedFloor,
    averageMonthly: computedAverage,
    volatilityIndex: computedVolatility,
    loanCeiling: calculateLoanCeiling(computedFloor),
  },
};

export const LOAN_DEFAULTS = {
  minAmount: 10000,
  defaultAmount: 75000,
  maxAmount: DERIVED.loanCeiling,
};

export const GRACE_PERIOD = {
  totalDays: 90,
  currentDay: 12,
};
