import React, { useMemo } from 'react'
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts'
import { PieChart as PieIcon } from 'lucide-react'
import { useFinance } from '../../context'

const COLORS = ['#8B5CF6', '#38BDF8', '#22C55E', '#F59E0B', '#EC4899', '#A78BFA', '#14B8A6', '#F97316']

export const CategorySpendingChart = () => {
  const { metrics, activePeriod } = useFinance()

  const categoryData = useMemo(() => {
    const entries = Object.entries(metrics.periodCategorySpending || {})
      .filter(([, value]) => value > 0)
      .sort((a, b) => b[1] - a[1])

    return entries.map(([name, value], idx) => ({
      name,
      value,
      color: COLORS[idx % COLORS.length],
    }))
  }, [metrics.periodCategorySpending])

  const total = categoryData.reduce((acc, curr) => acc + curr.value, 0)

  return (
    <div className="rounded-2xl bg-card border border-border p-5 sm:p-6 shadow-card flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border/70">
        <div>
          <h3 className="text-base font-bold text-text-primary tracking-tight">
            Spending by Category
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Total outgo: ₹{total.toLocaleString('en-IN')} ({activePeriod?.label})
          </p>
        </div>
        <div className="w-8 h-8 rounded-xl bg-primary/10 text-secondary flex items-center justify-center">
          <PieIcon className="w-4 h-4" />
        </div>
      </div>

      {categoryData.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-10 text-center text-xs text-text-muted">
          <PieIcon className="w-8 h-8 mb-2 opacity-40" />
          <p>No expenses recorded for {activePeriod?.label}.</p>
        </div>
      ) : (
        <>
          {/* Donut Chart */}
          <div className="h-56 w-full flex items-center justify-center relative my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={82}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`}
                  contentStyle={{
                    backgroundColor: '#111827',
                    borderColor: '#1F2937',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#F8FAFC',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                Total
              </span>
              <span className="text-sm font-extrabold text-text-primary">
                ₹{total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/60 text-xs">
            {categoryData.slice(0, 6).map((cat) => (
              <div key={cat.name} className="flex items-center justify-between gap-1.5 truncate">
                <span className="flex items-center gap-1.5 truncate text-text-secondary">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                  <span className="truncate">{cat.name}</span>
                </span>
                <span className="font-semibold text-text-primary shrink-0">
                  {total > 0 ? Math.round((cat.value / total) * 100) : 0}%
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default CategorySpendingChart
