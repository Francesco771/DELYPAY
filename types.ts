
export interface FinancialData {
  totalGross: number;
  deliveryGross: number;
  dailyDelivery: number[];
  commissionRate: number;
}

export interface FinancialMetrics {
  totalGross: number;
  deliveryGross: number;
  deliveryIncidence: number;
  deliveryCommissionAmount: number;
  commissionRate: number;
}

export interface YearlyMetrics {
  totalTurnover: number;
  totalDelivery: number;
  totalCommission: number;
  averageIncidence: number;
}
