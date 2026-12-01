import React from 'react'
import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  PiggyBank,
  Landmark,
  CreditCard,
  TrendingUp,
  TrendingDown,
  Info,
} from 'lucide-react'

export const SummaryCards = ({ data }) => {
  const cards = [
    {
      id: 'balance',
      title: 'Total Available Balance',
      amount: data?.balance || '₹0',
      change: data?.balanceBadge || 'All-Time',
      changeType: data?.balanceType || 'neutral',
      changeLabel: data?.balanceLabel || 'net cash flow',
      subtext: data?.balanceSubtext || 'Total income minus expenses',
      icon: Wallet,
      iconColor: 'bg-primary/15 text-secondary border-primary/25',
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
      iconColor: 'bg-success/15 text-success border-success/25',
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
      iconColor: 'bg-warning/15 text-warning border-warning/25',
    },
    {
      id: 'savings',
      title: 'Period Net Savings',
      amount: data?.savings || '₹0',
      change: data?.savingsRate || '0%',
      changeType: data?.savingsType || 'neutral',
      changeLabel: 'retention rate',
      subtext: data?.savingsSubtext || 'Income minus period expenses',
      icon: PiggyBank,
      iconColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
    },
    {
      id: 'loans',
      title: 'Outstanding Loans',
      amount: data?.loans || '₹0',
      change: data?.loansCountLabel || '0 Active',
      changeType: 'neutral',
      changeLabel: 'loan facilities',
      subtext: data?.loansSubtext || 'No active loan EMIs',
      icon: Landmark,
      iconColor: 'bg-rose-500/15 text-rose-400 border-rose-500/25',
    },
    {
      id: 'subscriptions',
      title: 'Recurring Expenses',
      amount: data?.subscriptions || '₹0',
      change: data?.subsCountLabel || '0 Active',
      changeType: 'neutral',
      changeLabel: 'monthly equivalent',
      subtext: data?.subsSubtext || 'No active subscriptions',
      icon: CreditCard,
      iconColor: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/25',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5 sm:gap-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <div
            key={card.id}
            className="rounded-2xl bg-card border border-border p-4 sm:p-4.5 flex flex-col justify-between transition-all duration-200 hover:border-slate-700 hover:shadow-card hover:-translate-y-0.5 group"
          >
            <div>
              {/* Header: Title and Icon */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-medium text-text-secondary truncate">
                  {card.title}
                </span>
                <div
                  className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${card.iconColor}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              {/* Amount Display */}
              <div className="text-xl font-extrabold tracking-tight text-text-primary">
                {card.amount}
              </div>
            </div>

            {/* Bottom Change Indicator */}
            <div className="pt-2.5 mt-2.5 border-t border-border/60">
              <div className="flex items-center gap-1.5 text-xs">
                {card.changeType === 'positive' ? (
                  <span className="inline-flex items-center text-success font-semibold text-[11px]">
                    <TrendingUp className="w-3 h-3 mr-0.5" />
                    {card.change}
                  </span>
                ) : card.changeType === 'negative' ? (
                  <span className="inline-flex items-center text-danger font-semibold text-[11px]">
                    <TrendingDown className="w-3 h-3 mr-0.5" />
                    {card.change}
                  </span>
                ) : (
                  <span className="inline-flex items-center text-secondary font-semibold text-[11px]">
                    {card.change}
                  </span>
                )}
                <span className="text-[10px] text-text-muted truncate">
                  {card.changeLabel}
                </span>
              </div>
              <p className="text-[10px] text-text-muted mt-0.5 truncate">{card.subtext}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default SummaryCards
