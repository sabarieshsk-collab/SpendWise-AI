import React, { useMemo } from 'react'
import { BarChart3, Download, ArrowDownLeft, ArrowUpRight, PiggyBank, Landmark } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { useFinance } from '../context'
import { formatInrAmount } from '../utils/formatters'

export const FinancialReports = () => {
  const {
    transactions,
    budgets,
    loans,
    subscriptions,
    metrics,
    activePeriod,
    BUDGET_PERIODS,
    selectedPeriodId,
    setSelectedPeriodId,
  } = useFinance()

  const periodTransactions = useMemo(() => {
    return transactions.filter(
      (tx) => tx.date >= activePeriod.startDate && tx.date <= activePeriod.endDate
    )
  }, [transactions, activePeriod])

  const categoryRows = useMemo(() => {
    const spentMap = metrics.periodCategorySpending || {}
    const allCats = new Set([...Object.keys(spentMap), ...Object.keys(budgets || {})])
    return Array.from(allCats)
      .map((cat) => {
        const spent = Number(spentMap[cat] || 0)
        const limit = Number(budgets?.[cat]?.limit || 0)
        const utilization = limit > 0 ? Math.round((spent / limit) * 100) : null
        return { category: cat, spent, limit, utilization }
      })
      .filter((r) => r.spent > 0 || r.limit > 0)
      .sort((a, b) => b.spent - a.spent)
  }, [metrics.periodCategorySpending, budgets])

  const handleExportCsv = () => {
    if (periodTransactions.length === 0) return
    const header = ['Date', 'Description', 'Category', 'Type', 'Amount (INR)', 'Payment Method']
    const escapeCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`
    const rows = periodTransactions.map((tx) =>
      [tx.date, tx.description, tx.category, tx.type, tx.amount, tx.paymentMethod || '']
        .map(escapeCell)
        .join(',')
    )
    const csv = [header.join(','), ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `spendwise-report-${activePeriod.id}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const periodSavings = metrics.periodIncome - metrics.periodExpenses

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-10 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-primary flex items-center gap-2.5">
            <BarChart3 className="w-6 h-6 text-secondary" />
            <span>Financial Reports</span>
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary mt-1">
            Cash-flow statement, budget adherence, and CSV export for {activePeriod.label}.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <select
            value={selectedPeriodId}
            onChange={(e) => setSelectedPeriodId(e.target.value)}
            className="bg-card border border-border rounded-xl px-3 py-2 text-xs font-semibold text-text-primary focus:outline-none focus:border-primary/60"
          >
            {BUDGET_PERIODS.map((p) => (
              <option key={p.id} value={p.id} className="bg-sidebar text-text-primary">
                {p.label}
              </option>
            ))}
          </select>

          <Button
            variant="primary"
            size="md"
            icon={Download}
            iconPosition="left"
            disabled={periodTransactions.length === 0}
            onClick={handleExportCsv}
            className="text-xs font-semibold"
          >
            Export CSV
          </Button>
        </div>
      </div>

      {/* Period Statement Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-card border border-border p-4 space-y-1">
          <div className="flex items-center justify-between text-xs text-text-secondary">
            <span>Period Income</span>
            <ArrowDownLeft className="w-4 h-4 text-success" />
          </div>
          <p className="text-xl font-extrabold text-text-primary">
            ₹{metrics.periodIncome.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-2xl bg-card border border-border p-4 space-y-1">
          <div className="flex items-center justify-between text-xs text-text-secondary">
            <span>Period Expenses</span>
            <ArrowUpRight className="w-4 h-4 text-warning" />
          </div>
          <p className="text-xl font-extrabold text-text-primary">
            ₹{metrics.periodExpenses.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-2xl bg-card border border-border p-4 space-y-1">
          <div className="flex items-center justify-between text-xs text-text-secondary">
            <span>Net Cash Flow</span>
            <PiggyBank className="w-4 h-4 text-emerald-400" />
          </div>
          <p className={`text-xl font-extrabold ${periodSavings >= 0 ? 'text-success' : 'text-danger'}`}>
            {formatInrAmount(periodSavings)}
          </p>
        </div>
        <div className="rounded-2xl bg-card border border-border p-4 space-y-1">
          <div className="flex items-center justify-between text-xs text-text-secondary">
            <span>Active Debt & Recurring</span>
            <Landmark className="w-4 h-4 text-rose-400" />
          </div>
          <p className="text-xl font-extrabold text-text-primary">
            ₹{metrics.totalLoanOutstanding.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-text-muted">
            {loans.filter((l) => Number(l.balance) > 0).length} active loans •{' '}
            {subscriptions.filter((s) => s.status === 'Active').length} active subscriptions
          </p>
        </div>
      </div>

      {/* Category Breakdown Table */}
      <div className="rounded-2xl bg-card border border-border p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-border/70 pb-3">
          <h2 className="text-base font-bold text-text-primary">
            Category Expense & Budget Statement ({activePeriod.label})
          </h2>
          <span className="text-xs text-text-muted">
            {periodTransactions.length} transaction{periodTransactions.length === 1 ? '' : 's'}
          </span>
        </div>

        {categoryRows.length === 0 ? (
          <p className="text-xs text-text-muted py-6 text-center">
            No expenses or budget allocations recorded for {activePeriod.label}.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="text-text-muted border-b border-border/60">
                  <th className="py-2 pr-4 font-semibold">Category</th>
                  <th className="py-2 px-4 font-semibold text-right">Spent</th>
                  <th className="py-2 px-4 font-semibold text-right">Budget Limit</th>
                  <th className="py-2 pl-4 font-semibold text-right">Utilization</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {categoryRows.map((row) => (
                  <tr key={row.category}>
                    <td className="py-2.5 pr-4 font-semibold text-text-primary">{row.category}</td>
                    <td className="py-2.5 px-4 text-right text-text-primary">
                      ₹{row.spent.toLocaleString('en-IN')}
                    </td>
                    <td className="py-2.5 px-4 text-right text-text-secondary">
                      {row.limit > 0 ? `₹${row.limit.toLocaleString('en-IN')}` : '—'}
                    </td>
                    <td className="py-2.5 pl-4 text-right font-mono">
                      {row.utilization !== null ? `${row.utilization}%` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default FinancialReports
