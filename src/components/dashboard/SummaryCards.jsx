import React from 'react'
import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  PiggyBank,
  TrendingUp,
  TrendingDown,
} from 'lucide-react'

export const SummaryCards = ({ data }) => {
  const cards = [
    {
      id: 'balance',
      title: 'Total Balance',
      amount: data?.balance || '₹0',
      change: data?.balanceBadge || 'Net Cashflow',
      changeType: data?.balanceType || 'neutral',
      changeLabel: data?.balanceLabel || 'all-time net',
      subtext: data?.balanceSubtext || 'Total income minus expenses',
      icon: Wallet,
      featured: true,
    },
    {
      id: 'income',
      title: 'Monthly Income',
      amount: data?.income || '₹0',
      change: data?.incomeChange || '—',
      changeType: data?.incomeChangeType || 'neutral',
      changeLabel: 'vs last month',
      subtext: data?.incomeSubtext || 'Recorded period inflows',
      icon: ArrowDownLeft,
    },
    {
      id: 'expenses',
      title: 'Monthly Expenses',
      amount: data?.expenses || '₹0',
      change: data?.expenseChange || '—',
      changeType: data?.expenseChangeType || 'neutral',
      changeLabel: 'vs last month',
      subtext: data?.expenseSubtext || 'Recorded period outflows',
      icon: ArrowUpRight,
    },
    {
      id: 'savings',
      title: 'Savings',
      amount: data?.savings || '₹0',
      change: data?.savingsRate || '0%',
      changeType: data?.savingsType || 'neutral',
      changeLabel: data?.savingsLabel || 'of goal target',
      subtext: data?.savingsSubtext || 'Total saved across goals',
      icon: PiggyBank,
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
      {cards.map((card) => {
        const Icon = card.icon
        const colSpan = card.featured ? 'lg:col-span-4' : 'lg:col-span-3'
        const isFirst = card.featured
        return (
          <div
            key={card.id}
            className={`${colSpan} rounded-xl border p-5 flex flex-col justify-between transition-colors duration-150 shadow-card ${
              isFirst
                ? 'bg-card border-secondary/40'
                : 'bg-card border-border hover:bg-elevated/30'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                  {card.title}
                </span>
                <div
                  className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${
                    isFirst
                      ? 'bg-secondary/15 text-secondary border-secondary/30'
                      : 'bg-elevated text-primary border-border'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div
                className={`font-serif tracking-tight tabular-nums ${
                  card.id === 'income' ? 'text-success' : 'text-text-primary'
                } ${isFirst ? 'text-3xl' : 'text-2xl'}`}
              >
                {card.amount}
              </div>
            </div>

            <div className="pt-3 mt-4 border-t border-border/70 flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5 min-w-0">
                {card.changeType === 'positive' ? (
                  <span className="inline-flex items-center text-success font-semibold text-[11px] shrink-0">
                    <TrendingUp className="w-3 h-3 mr-0.5" />
                    {card.change}
                  </span>
                ) : card.changeType === 'negative' ? (
                  <span className="inline-flex items-center text-danger font-semibold text-[11px] shrink-0">
                    <TrendingDown className="w-3 h-3 mr-0.5" />
                    {card.change}
                  </span>
                ) : (
                  <span className="inline-flex items-center text-secondary font-semibold text-[11px] shrink-0">
                    {card.change}
                  </span>
                )}
                <span className="text-[11px] text-text-muted truncate">{card.changeLabel}</span>
              </div>
              <span className="text-[11px] text-text-muted truncate hidden xl:inline">
                {card.subtext}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default SummaryCards
