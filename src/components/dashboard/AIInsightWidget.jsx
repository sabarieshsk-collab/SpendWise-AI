import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { TrendingDown, Lightbulb, ArrowRight, Bot, CheckCircle2, AlertTriangle } from 'lucide-react'
import { useFinance } from '../../context'

export const AIInsightWidget = () => {
  const { metrics, budgets, loans, activePeriod } = useFinance()

  const insights = useMemo(() => {
    const items = []

    // 1. Highest category or budget threshold alert
    const spentMap = metrics.periodCategorySpending || {}
    const topCategoryEntry = Object.entries(spentMap).sort((a, b) => b[1] - a[1])[0]
    if (topCategoryEntry && topCategoryEntry[1] > 0) {
      const [cat, spent] = topCategoryEntry
      const limit = Number(budgets?.[cat]?.limit || 0)
      const pct = limit > 0 ? Math.round((spent / limit) * 100) : null
      items.push({
        title: `Top Spend: ${cat}`,
        badge: pct !== null ? `${pct}% OF BUDGET` : 'HIGHEST OUTFLOW',
        badgeClass:
          pct !== null && pct >= 80
            ? 'bg-warning/15 text-warning'
            : 'bg-primary/15 text-secondary',
        icon: pct !== null && pct >= 80 ? AlertTriangle : TrendingDown,
        iconClass: pct !== null && pct >= 80 ? 'text-warning' : 'text-secondary',
        description:
          limit > 0
            ? `You spent ₹${spent.toLocaleString('en-IN')} in ${cat} out of your ₹${limit.toLocaleString('en-IN')} budget for ${activePeriod?.label}.`
            : `You spent ₹${spent.toLocaleString('en-IN')} in ${cat} during ${activePeriod?.label}.`,
      })
    }

    // 2. Debt / Savings summary
    const activeLoans = loans.filter((l) => Number(l.balance) > 0)
    if (activeLoans.length > 0) {
      items.push({
        title: `${activeLoans.length} Active Loan Obligation${activeLoans.length > 1 ? 's' : ''}`,
        badge: `EMI ₹${metrics.monthlyEMICommitment.toLocaleString('en-IN')}/MO`,
        badgeClass: 'bg-rose-500/15 text-rose-400',
        icon: Lightbulb,
        iconClass: 'text-warning',
        description: `Total outstanding debt is ₹${metrics.totalLoanOutstanding.toLocaleString('en-IN')}. Keep EMI payments on schedule to avoid overdue alerts.`,
      })
    } else if (metrics.periodIncome > 0) {
      const savings = metrics.periodIncome - metrics.periodExpenses
      const rate = Math.round((savings / metrics.periodIncome) * 100)
      items.push({
        title: 'Period Cashflow Retention',
        badge: `${rate}% SAVED`,
        badgeClass: savings >= 0 ? 'bg-success/15 text-success' : 'bg-danger/15 text-danger',
        icon: Lightbulb,
        iconClass: 'text-success',
        description: `Net savings for ${activePeriod?.label} is ₹${savings.toLocaleString('en-IN')} from ₹${metrics.periodIncome.toLocaleString('en-IN')} in income.`,
      })
    }

    return items
  }, [metrics, budgets, loans, activePeriod])

  return (
    <div className="rounded-2xl bg-gradient-to-br from-card via-card to-sidebar border border-primary/30 p-5 sm:p-6 shadow-card space-y-4 relative overflow-hidden h-full flex flex-col justify-between">
      <div className="absolute -top-12 -right-12 w-36 h-36 bg-primary/20 rounded-full blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border/80">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white shadow-sm">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-text-primary tracking-tight">
              AI Financial Co-Pilot
            </h3>
            <span className="text-[10px] text-secondary font-semibold">Live Ledger Summary</span>
          </div>
        </div>

        <Link
          to="/ai-assistant"
          className="text-xs font-semibold text-secondary hover:text-primary transition-colors flex items-center gap-1"
        >
          <span>Ask Co-Pilot</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Insight Items */}
      {insights.length === 0 ? (
        <div className="py-6 text-center text-xs text-text-muted space-y-2">
          <p>Add transactions, budgets, or loans to generate live financial insights.</p>
          <Link to="/ai-spending-analyzer" className="text-secondary hover:underline inline-block font-medium">
            Open AI Spending Analyzer →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {insights.map((item, idx) => {
            const Icon = item.icon
            return (
              <div key={idx} className="p-3.5 rounded-xl bg-background/80 border border-border/80 space-y-1 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-semibold text-text-primary truncate">
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${item.iconClass}`} />
                    <span className="truncate">{item.title}</span>
                  </span>
                  <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold shrink-0 ${item.badgeClass}`}>
                    {item.badge}
                  </span>
                </div>
                <p className="text-text-secondary leading-relaxed">{item.description}</p>
              </div>
            )
          })}
        </div>
      )}

      {/* Bottom Link */}
      <div className="pt-2 border-t border-border/60 flex items-center justify-between text-xs text-text-muted">
        <span className="flex items-center gap-1 text-success">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Budget Utilization: {metrics.overallUtilization}%</span>
        </span>
        <Link to="/ai-spending-analyzer" className="text-[10px] text-secondary hover:underline font-medium">
          Run Deep Analysis →
        </Link>
      </div>
    </div>
  )
}

export default AIInsightWidget
