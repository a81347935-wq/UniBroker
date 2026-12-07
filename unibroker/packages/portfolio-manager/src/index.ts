import {
  UnifiedHolding,
  UnifiedPosition,
  UnifiedFunds,
  BrokerSession
} from "@unibroker/normalized-models";
import { BrokerAdapter } from "@unibroker/broker-interface";

export interface ConsolidatedPortfolio {
  totalInvestmentValue: number;
  currentPortfolioValue: number;
  totalPnl: number;
  dayPnl: number;
  holdings: UnifiedHolding[];
  positions: UnifiedPosition[];
  accountBreakdown: Array<{
    broker: string;
    accountId: string;
    holdingCount: number;
    positionCount: number;
    availableCash: number;
  }>;
}

export class PortfolioManager {
  async aggregateUserPortfolio(
    accountSessions: Array<{ adapter: BrokerAdapter; session: BrokerSession }>
  ): Promise<ConsolidatedPortfolio> {
    const allHoldings: UnifiedHolding[] = [];
    const allPositions: UnifiedPosition[] = [];
    const accountBreakdown: ConsolidatedPortfolio["accountBreakdown"] = [];

    let totalInvestment = 0;
    let currentTotalValue = 0;
    let totalPnlSum = 0;
    let dayPnlSum = 0;

    for (const { adapter, session } of accountSessions) {
      const [holdings, positions, funds] = await Promise.all([
        adapter.getHoldings(session).catch(() => []),
        adapter.getPositions(session).catch(() => []),
        adapter.getFunds(session).catch(() => ({ availableCash: 0 } as UnifiedFunds)),
      ]);

      allHoldings.push(...holdings);
      allPositions.push(...positions);

      for (const h of holdings) {
        const invested = h.quantity * h.averagePrice;
        const current = h.quantity * h.lastPrice;
        totalInvestment += invested;
        currentTotalValue += current;
        totalPnlSum += h.pnl;
        dayPnlSum += h.dayChange * h.quantity;
      }

      accountBreakdown.push({
        broker: session.brokerId,
        accountId: session.accountId,
        holdingCount: holdings.length,
        positionCount: positions.length,
        availableCash: funds.availableCash || 0,
      });
    }

    return {
      totalInvestmentValue: totalInvestment,
      currentPortfolioValue: currentTotalValue,
      totalPnl: totalPnlSum,
      dayPnl: dayPnlSum,
      holdings: allHoldings,
      positions: allPositions,
      accountBreakdown,
    };
  }
}
