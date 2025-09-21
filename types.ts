
export enum SignalAction {
  BUY = 'BUY',
  SELL = 'SELL',
  HOLD = 'HOLD'
}

export interface Signal {
  signalId: string;
  userId: string | null;
  symbol: string;
  action: SignalAction;
  price: number | null;
  recommendedQty: number | null;
  positionSizePct: number;
  stopLoss: number | null;
  takeProfit: number | null;
  confidence: number;
  modelVersion: string;
  features: Record<string, any>;
  explanation: string; // This is a placeholder; we will generate it with AI
  createdAt: string;
}

export interface PortfolioSummaryData {
  totalValue: number;
  totalPnL: number;
  dailyPnL: number;
  holdings: { name: string; value: number }[];
}

export interface MarketData {
    date: string;
    price: number;
}
