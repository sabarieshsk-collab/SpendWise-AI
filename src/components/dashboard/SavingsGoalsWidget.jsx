import React from 'react'
import { Link } from 'react-router-dom'
import { PiggyBank, ArrowRight } from 'lucide-react'
import { useFinance } from '../../context'

export const SavingsGoalsWidget = () => {
  const { savingsGoals, metrics } = useFinance()
  const topGoals = savingsGoals.slice(0, 3)

  return (
    <div className="rounded-xl bg-card border border-border p-5 shadow-card space-y-4 flex flex-col justify-between h-full">
      <div className="flex items-center justify-between pb-3 border-b border-border/70">
        <div>
          <h3 className="font-serif text-lg text-text-primary tracking-tight">
            Savings Goals
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            ₹{metrics.totalAmountSaved.toLocaleString('en-IN')} saved ({metrics.overallGoalCompletionPercent}%)
          </p>
        </div>
        <Link
          to="/savings"
          className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {topGoals.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-8 text-center text-xs text-text-muted">
          <PiggyBank className="w-7 h-7 mb-2 opacity-40" />
          <p>No savings goals created yet.</p>
          <Link to="/savings" className="text-primary hover:underline mt-1 font-medium">
            Create a savings goal →
          </Link>
        </div>
      ) : (
        <div className="space-y-3.5">
          {topGoals.map((goal) => {
            const target = Number(goal.targetAmount || 0)
            const saved = Number(goal.savedAmount || 0)
            const pct = target > 0 ? Math.min(100, Math.round((saved / target) * 100)) : 0

            return (
              <div key={goal.id} className="p-3 rounded-lg bg-elevated/40 border border-border/70 space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-text-primary truncate">{goal.name}</span>
                  <span className="font-semibold text-secondary tabular-nums shrink-0">{pct}%</span>
                </div>
                <div className="w-full bg-elevated rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-text-muted tabular-nums">
                  <span>₹{saved.toLocaleString('en-IN')} saved</span>
                  <span>Target ₹{target.toLocaleString('en-IN')}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default SavingsGoalsWidget
