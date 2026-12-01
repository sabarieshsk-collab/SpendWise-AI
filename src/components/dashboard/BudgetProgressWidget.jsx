import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { PieChart, ArrowRight, PiggyBank } from 'lucide-react'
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
        let statusLabel = 'Within Limit (<50%)'
        if (percent >= 100) statusLabel = '100% Limit Reached / Exceeded'
        else if (percent >= 80) statusLabel = '80% Threshold (Spending Warning)'
        else if (percent >= 50) statusLabel = '50% Progress (On Track)'
        return { category, spent, limit, percent, statusLabel }
      })
      .filter((e) => e.limit > 0)
      .sort((a, b) => b.percent - a.percent)
      .slice(0, 4)
  }, [budgets, metrics.periodCategorySpending])

  return (
    <div className="rounded-2xl bg-card border border-border p-5 sm:p-6 shadow-card space-y-4 flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border/70">
        <div>
          <h3 className="text-base font-bold text-text-primary tracking-tight">
            Budget Envelopes & Limits
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            50% / 80% / 100% tracking for {activePeriod?.label}
          </p>
        </div>
        <Link
          to="/budget"
          className="text-xs font-semibold text-secondary hover:text-primary transition-colors flex items-center gap-1"
        >
          <span>All Budgets</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Envelope Progress Bars */}
      {envelopes.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-8 text-center text-xs text-text-muted">
          <PieChart className="w-7 h-7 mb-2 opacity-40" />
          <p>No active budget envelopes configured.</p>
          <Link to="/budget" className="text-secondary hover:underline mt-1 font-medium">
            Set up budgets →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {envelopes.map((env) => {
            const isDanger = env.percent >= 100
            const isWarning = env.percent >= 80
            const barWidth = Math.min(100, env.percent)

            return (
              <div key={env.category} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-text-primary">{env.category}</span>
                  <span className="text-text-secondary">
                    ₹{env.spent.toLocaleString('en-IN')}{' '}
                    <span className="text-text-muted">/ ₹{env.limit.toLocaleString('en-IN')}</span>
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-border rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isDanger
                        ? 'bg-danger'
                        : isWarning
                        ? 'bg-warning'
                        : env.percent >= 50
                        ? 'bg-primary'
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[10px]">
                  <span
                    className={
                      isDanger
                        ? 'text-danger font-semibold'
                        : isWarning
                        ? 'text-warning font-semibold'
                        : 'text-text-muted'
                    }
                  >
                    {env.statusLabel}
                  </span>
                  <span className="font-mono text-text-muted">{env.percent}%</span>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Savings Milestone Quick Card */}
      <div className="p-3.5 rounded-xl bg-background/80 border border-border/80 flex items-center justify-between">
        <div className="flex items-center gap-2.5 text-xs">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
            <PiggyBank className="w-4 h-4" />
          </div>
          <div>
            <p className="font-semibold text-text-primary">Savings Goals Progress</p>
            <p className="text-[10px] text-text-muted">
              ₹{metrics.totalAmountSaved.toLocaleString('en-IN')} saved of ₹
              {metrics.totalSavingsTarget.toLocaleString('en-IN')} ({metrics.overallGoalCompletionPercent}%)
            </p>
          </div>
        </div>
        <Link to="/savings" className="text-[11px] font-semibold text-secondary hover:underline">
          Goals →
        </Link>
      </div>
    </div>
  )
}

export default BudgetProgressWidget
