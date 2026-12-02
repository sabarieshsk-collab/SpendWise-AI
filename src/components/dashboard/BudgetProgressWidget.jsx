import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { PieChart, ArrowRight } from 'lucide-react'
import { useFinance } from '../../context'

export const BudgetProgressWidget = () => {
  const { budgets, metrics, activePeriod } = useFinance()

  const envelopes = useMemo(() => {
    const spentMap = metrics.periodCategorySpending || {}
    return Object.entries(budgets || {})
      .map(([category, item]) => {
        const limit = Number(item?.limit || 0)
        const spent = Number(spentMap[category] || 0)
        const percent = limit > 0 ? Math.round((spent / limit) * 100) : 0
        return { category, spent, limit, percent }
      })
      .filter((e) => e.limit > 0)
      .sort((a, b) => b.percent - a.percent)
      .slice(0, 4)
  }, [budgets, metrics.periodCategorySpending])

  const remaining = metrics.totalAllocatedBudget - metrics.periodExpenses

  return (
    <div className="rounded-xl bg-card border border-border p-5 shadow-card space-y-4 flex flex-col justify-between h-full">
      <div className="flex items-center justify-between pb-3 border-b border-border/70">
        <div>
          <h3 className="font-serif text-lg text-text-primary tracking-tight">
            Monthly Budget
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            {activePeriod?.label} • {metrics.overallUtilization}% utilized
          </p>
        </div>
        <Link
          to="/budget"
          className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
        >
          <span>Manage</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-2 p-3 rounded-lg bg-elevated/60 border border-border/80 text-xs">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-text-muted block">Budget</span>
          <span className="font-semibold text-text-primary tabular-nums">
            ₹{metrics.totalAllocatedBudget.toLocaleString('en-IN')}
          </span>
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-wider text-text-muted block">Spent</span>
          <span className="font-semibold text-text-primary tabular-nums">
            ₹{metrics.periodExpenses.toLocaleString('en-IN')}
          </span>
        </div>
        <div className="text-right">
          <span className="text-[10px] uppercase tracking-wider text-text-muted block">Remaining</span>
          <span className={`font-semibold tabular-nums ${remaining >= 0 ? 'text-success' : 'text-danger'}`}>
            ₹{remaining.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      {envelopes.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-6 text-center text-xs text-text-muted">
          <PieChart className="w-7 h-7 mb-2 opacity-40" />
          <p>No active budget envelopes configured.</p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {envelopes.map((env) => {
            const isDanger = env.percent >= 100
            const isWarning = env.percent >= 80
            const barWidth = Math.min(100, env.percent)

            return (
              <div key={env.category} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-text-primary">{env.category}</span>
                  <span className="text-text-secondary tabular-nums">
                    ₹{env.spent.toLocaleString('en-IN')}{' '}
                    <span className="text-text-muted">/ ₹{env.limit.toLocaleString('en-IN')}</span>
                    <span className="ml-2 font-semibold text-text-primary">{env.percent}%</span>
                  </span>
                </div>

                <div className="w-full bg-elevated rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isDanger ? 'bg-danger' : isWarning ? 'bg-warning' : 'bg-primary'
                    }`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default BudgetProgressWidget
