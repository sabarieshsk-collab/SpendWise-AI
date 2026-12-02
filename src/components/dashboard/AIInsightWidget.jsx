import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { TrendingDown, Lightbulb, ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react'
import { useFinance } from '../../context'

export const AIInsightWidget = () => {
  const { metrics, budgets, loans, activePeriod } = useFinance()

  const insights = useMemo(() => {
    const items = []
    const spentMap = metrics.periodCategorySpending || {}
    const topCategoryEntry = Object.entries(spentMap).sort((a, b) => b[1] - a[1])[0]

    if (topCategoryEntry && topCategoryEntry[1] > 0) {
      const [cat, spent] = topCategoryEntry
      const limit = Number(budgets?.[cat]?.limit || 0)
      const pct = limit > 0 ? Math.round((spent / limit) * 100) : null
      items.push({
        title: `Primary Outflow: ${cat}`,
        badge: pct !== null ? `${pct}% of budget` : 'Top category',
        isAlert: pct !== null && pct >= 80,
        icon: pct !== null && pct >= 80 ? AlertTriangle : TrendingDown,
        description:
          limit > 0
            ? `₹${spent.toLocaleString('en-IN')} spent of ₹${limit.toLocaleString('en-IN')} allocated in ${activePeriod?.label}.`
            : `₹${spent.toLocaleString('en-IN')} spent in ${cat} during ${activePeriod?.label}.`,
      })
    }

    const activeLoans = loans.filter((l) => Number(l.balance) > 0)
    if (activeLoans.length > 0) {
      items.push({
        title: `${activeLoans.length} Active Loan${activeLoans.length > 1 ? 's' : ''}`,
        badge: `EMI ₹${metrics.monthlyEMICommitment.toLocaleString('en-IN')}/mo`,
        isAlert: false,
        icon: Lightbulb,
        description: `Outstanding principal is ₹${metrics.totalLoanOutstanding.toLocaleString('en-IN')}. Automated EMI reminders are active.`,
      })
    } else if (metrics.periodIncome > 0) {
      const savings = metrics.periodIncome - metrics.periodExpenses
      const rate = Math.round((savings / metrics.periodIncome) * 100)
      items.push({
        title: 'Cashflow Retention',
        badge: `${rate}% saved`,
        isAlert: savings < 0,
        icon: Lightbulb,
        description: `Net savings for ${activePeriod?.label} is ₹${savings.toLocaleString('en-IN')} from ₹${metrics.periodIncome.toLocaleString('en-IN')} in income.`,
      })
    }

    return items
  }, [metrics, budgets, loans, activePeriod])

  return (
    <div className="rounded-xl bg-card border border-border p-5 shadow-card space-y-4 flex flex-col justify-between h-full">
      <div className="flex items-center justify-between pb-3 border-b border-border/70">
        <div>
          <h3 className="font-serif text-lg text-text-primary tracking-tight">
            Financial Insights
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Key observations from your ledger
          </p>
        </div>

        <Link
          to="/ai-assistant"
          className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
        >
          <span>Ask Advisor</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {insights.length === 0 ? (
        <div className="py-6 text-center text-xs text-text-muted space-y-2">
          <p>Add transactions, budgets, or loans to view automated financial observations.</p>
          <Link to="/ai-spending-analyzer" className="text-primary hover:underline inline-block font-medium">
            Open AI Spending Analyzer →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {insights.map((item, idx) => {
            const Icon = item.icon
            return (
              <div key={idx} className="p-3.5 rounded-lg bg-elevated/40 border border-border/70 space-y-1 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-semibold text-text-primary truncate">
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${item.isAlert ? 'text-warning' : 'text-primary'}`} />
                    <span className="truncate">{item.title}</span>
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold shrink-0 border ${
                      item.isAlert
                        ? 'bg-warning/10 text-warning border-warning/30'
                        : 'bg-secondary/10 text-secondary border-secondary/30'
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>
                <p className="text-text-secondary leading-relaxed">{item.description}</p>
              </div>
            )
          })}
        </div>
      )}

      <div className="pt-2 border-t border-border/70 flex items-center justify-between text-xs text-text-muted">
        <span className="flex items-center gap-1.5 text-success">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Overall Budget Utilization: {metrics.overallUtilization}%</span>
        </span>
        <Link to="/ai-spending-analyzer" className="text-[11px] text-primary hover:underline font-medium">
          Run Deep Analysis →
        </Link>
      </div>
    </div>
  )
}

export default AIInsightWidget
