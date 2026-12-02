import React, { useMemo } from 'react'
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts'
import { PieChart as PieIcon } from 'lucide-react'
import { useFinance, useTheme } from '../../context'

const LIGHT_COLORS = ['#174B36', '#A9874E', '#A95F3E', '#426D87', '#588157', '#8D7B68']
const DARK_COLORS = ['#65A982', '#C5A66A', '#C47B58', '#91AFC1', '#88B397', '#B5A894']

export const CategorySpendingChart = () => {
  const { metrics, activePeriod } = useFinance()
  const { resolvedTheme } = useTheme()
  const palette = resolvedTheme === 'dark' ? DARK_COLORS : LIGHT_COLORS

  const categoryData = useMemo(() => {
    const entries = Object.entries(metrics.periodCategorySpending || {})
      .filter(([, value]) => value > 0)
      .sort((a, b) => b[1] - a[1])

    return entries.map(([name, value], idx) => ({
      name,
      value,
      color: palette[idx % palette.length],
    }))
  }, [metrics.periodCategorySpending, palette])

  const total = categoryData.reduce((acc, curr) => acc + curr.value, 0)

  return (
    <div className="rounded-xl bg-card border border-border p-5 shadow-card flex flex-col justify-between h-full">
      <div className="flex items-center justify-between pb-4 border-b border-border/70">
        <div>
          <h3 className="font-serif text-lg text-text-primary tracking-tight">
            Spending by Category
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            {activePeriod?.label} distribution
          </p>
        </div>
        <div className="w-8 h-8 rounded-lg bg-elevated border border-border text-primary flex items-center justify-center">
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
          <div className="h-56 w-full flex items-center justify-center relative my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={82}
                  paddingAngle={3}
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
                    backgroundColor: resolvedTheme === 'dark' ? '#17231D' : '#FFFEFA',
                    borderColor: resolvedTheme === 'dark' ? '#294236' : '#DDD6C8',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: resolvedTheme === 'dark' ? '#F1EDE3' : '#252C27',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                Total Spent
              </span>
              <span className="font-serif text-base text-text-primary tabular-nums">
                ₹{total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-2 pt-3 border-t border-border/70 text-xs">
            {categoryData.slice(0, 6).map((cat) => (
              <div key={cat.name} className="flex items-center justify-between gap-1.5 truncate">
                <span className="flex items-center gap-1.5 truncate text-text-secondary">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                  <span className="truncate">{cat.name}</span>
                </span>
                <span className="font-semibold text-text-primary tabular-nums shrink-0">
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
