const STORAGE_KEY = "flowli-loan-selection";

export interface LoanSelection {
  amount: number;
  lenderId: string;
  lenderName: string;
  rate: number;
}

export function saveLoanSelection(selection: LoanSelection): void {
  if (typeof window !== "undefined") {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
  }
}

export function getLoanSelection(): LoanSelection | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as LoanSelection;
  } catch {
    return null;
  }
}

export function clearLoanSelection(): void {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(STORAGE_KEY);
  }
}
