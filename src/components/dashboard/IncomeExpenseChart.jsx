import React, { useState, useMemo } from 'react'
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import { BarChart3 } from 'lucide-react'
import { useFinance, useTheme } from '../../context'
import { formatInrAmount } from '../../utils/formatters'

export const IncomeExpenseChart = () => {
  const { transactions, BUDGET_PERIODS } = useFinance()
  const { resolvedTheme } = useTheme()
  const [chartType, setChartType] = useState('bar')

  const isDark = resolvedTheme === 'dark'
  const incomeColor = isDark ? '#65A982' : '#174B36'
  const expenseColor = isDark ? '#C47B58' : '#A95F3E'
  const gridColor = isDark ? '#294236' : '#DDD6C8'
  const axisColor = isDark ? '#B5C1B8' : '#626B62'

  const chartData = useMemo(() => {
    return [...BUDGET_PERIODS].reverse().map((period) => {
      let Income = 0
      let Expenses = 0
      transactions.forEach((tx) => {
        if (tx.date >= period.startDate && tx.date <= period.endDate) {
          if (tx.type === 'income') Income += tx.amount
          else if (tx.type === 'expense') Expenses += tx.amount
        }
      })
      return {
        month: period.label.split(' ')[0].slice(0, 3),
        fullLabel: period.label,
        Income,
        Expenses,
      }
    })
  }, [transactions, BUDGET_PERIODS])

  const hasData = chartData.some((d) => d.Income > 0 || d.Expenses > 0)

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const income = payload.find((p) => p.dataKey === 'Income')?.value || 0
      const expenses = payload.find((p) => p.dataKey === 'Expenses')?.value || 0
      const netSavings = income - expenses
      const fullLabel = payload[0]?.payload?.fullLabel || ''

      return (
        <div className="rounded-lg bg-card border border-border p-3 shadow-soft space-y-1.5 text-xs">
          <div className="font-semibold text-text-primary border-b border-border/70 pb-1">
            {fullLabel}
          </div>
          <div className="flex items-center justify-between gap-5">
            <span className="text-text-secondary">Income</span>
            <span className="font-semibold text-success tabular-nums">
              ₹{income.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex items-center justify-between gap-5">
            <span className="text-text-secondary">Expenses</span>
            <span className="font-semibold text-copper tabular-nums">
              ₹{expenses.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex items-center justify-between gap-5 pt-1 border-t border-border/60">
            <span className="text-text-secondary">Net</span>
            <span className="font-semibold text-text-primary tabular-nums">
              {formatInrAmount(netSavings)}
            </span>
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <div className="rounded-xl bg-card border border-border p-5 shadow-card flex flex-col justify-between h-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-border/70">
        <div>
          <h3 className="font-serif text-lg text-text-primary tracking-tight">
            Income vs Expenses
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            6-month cashflow comparison in INR
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 text-xs text-text-secondary">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: incomeColor }} />
              Income
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: expenseColor }} />
              Expenses
            </span>
          </div>

          <div className="p-0.5 rounded-lg bg-elevated border border-border flex items-center text-xs">
            {['bar', 'area'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setChartType(type)}
                className={`px-2.5 py-1 rounded-md capitalize font-medium transition-colors ${
                  chartType === type
                    ? 'bg-card text-text-primary shadow-soft-sm'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="h-72 w-full pt-4">
        {!hasData ? (
          <div className="h-full flex flex-col items-center justify-center text-xs text-text-muted">
            <BarChart3 className="w-8 h-8 mb-2 opacity-40" />
            <p>Add income or expense transactions to view your 6-month trend.</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'bar' ? (
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="month" stroke={axisColor} fontSize={11} tickLine={false} axisLine={false} />
                <YAxis
                  stroke={axisColor}
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val) => `₹${Math.round(val / 1000)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="Income" fill={incomeColor} radius={[4, 4, 0, 0]} maxBarSize={32} />
                <Bar dataKey="Expenses" fill={expenseColor} radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
            ) : (
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="month" stroke={axisColor} fontSize={11} tickLine={false} axisLine={false} />
                <YAxis
                  stroke={axisColor}
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val) => `₹${Math.round(val / 1000)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="Income"
                  stroke={incomeColor}
                  strokeWidth={2}
                  fill={incomeColor}
                  fillOpacity={0.14}
                />
                <Area
                  type="monotone"
                  dataKey="Expenses"
                  stroke={expenseColor}
                  strokeWidth={2}
                  fill={expenseColor}
                  fillOpacity={0.14}
                />
              </AreaChart>
            )}
          </ResponsiveContainer>
        )}
      </div>
    </div>
  )
}

export default IncomeExpenseChart
