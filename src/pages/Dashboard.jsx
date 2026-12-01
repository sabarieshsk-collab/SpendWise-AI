import React, { useState, useMemo } from 'react'
import DashboardHeader from '../components/dashboard/DashboardHeader'
import SummaryCards from '../components/dashboard/SummaryCards'
import IncomeExpenseChart from '../components/dashboard/IncomeExpenseChart'
import CategorySpendingChart from '../components/dashboard/CategorySpendingChart'
import AIInsightWidget from '../components/dashboard/AIInsightWidget'
import BudgetProgressWidget from '../components/dashboard/BudgetProgressWidget'
import RecentTransactionsTable from '../components/dashboard/RecentTransactionsTable'
import UpcomingBillsWidget from '../components/dashboard/UpcomingBillsWidget'
import AddTransactionModal from '../components/dashboard/AddTransactionModal'
import { Loader2, AlertCircle, RefreshCw } from 'lucide-react'
import { useFinance } from '../context'

const formatPctChange = (current, previous) => {
  if (!previous || previous <= 0) return { label: '—', type: 'neutral' }
  const pct = Math.round(((current - previous) / previous) * 1000) / 10
  return {
    label: `${pct >= 0 ? '+' : ''}${pct}%`,
    type: pct >= 0 ? 'positive' : 'negative',
  }
}

export const Dashboard = () => {
  const {
    transactions,
    loans,
    subscriptions,
    metrics,
    BUDGET_PERIODS,
    selectedPeriodId,
    setSelectedPeriodId,
    addTransaction,
    financeLoading,
    syncStatus,
    syncError,
    retrySync,
  } = useFinance()

  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  const availableMonths = useMemo(
    () =>
      BUDGET_PERIODS.map((p) => ({
        id: p.id,
        label: p.label,
        period: p.isCurrent ? 'Current' : 'Past',
      })),
    [BUDGET_PERIODS]
  )

  const currentSummary = useMemo(() => {
    const periodSavings = metrics.periodIncome - metrics.periodExpenses
    const savingsRateNum =
      metrics.periodIncome > 0
        ? Math.round((periodSavings / metrics.periodIncome) * 100)
        : 0

    // Calculate previous period income/expenses for real MoM deltas
    const currentIndex = BUDGET_PERIODS.findIndex((p) => p.id === selectedPeriodId)
    const prevPeriod = currentIndex >= 0 ? BUDGET_PERIODS[currentIndex + 1] : null
    let prevIncome = 0
    let prevExpenses = 0

    if (prevPeriod) {
      transactions.forEach((tx) => {
        if (tx.date >= prevPeriod.startDate && tx.date <= prevPeriod.endDate) {
          if (tx.type === 'income') prevIncome += tx.amount
          else if (tx.type === 'expense') prevExpenses += tx.amount
        }
      })
    }

    const incomeMoM = formatPctChange(metrics.periodIncome, prevIncome)
    const expenseMoM = formatPctChange(metrics.periodExpenses, prevExpenses)
    // Lower expenses vs prior month is positive
    const expenseChangeType =
      expenseMoM.type === 'neutral'
        ? 'neutral'
        : metrics.periodExpenses <= prevExpenses
        ? 'positive'
        : 'negative'

    const activeLoans = loans.filter((l) => Number(l.balance) > 0)
    const nextLoan = [...activeLoans]
      .filter((l) => l.nextDueDate)
      .sort((a, b) => a.nextDueDate.localeCompare(b.nextDueDate))[0]

    const activeSubs = subscriptions.filter((s) => s.status === 'Active')
    const nextSub = [...activeSubs]
      .filter((s) => s.nextRenewalDate)
      .sort((a, b) => a.nextRenewalDate.localeCompare(b.nextRenewalDate))[0]

    const consumptionRatio =
      metrics.periodIncome > 0
        ? Math.round((metrics.periodExpenses / metrics.periodIncome) * 100)
        : 0

    return {
      balance: `₹${metrics.netCashFlow.toLocaleString('en-IN')}`,
      balanceBadge: metrics.netCashFlow >= 0 ? 'Positive' : 'Deficit',
      balanceType: metrics.netCashFlow >= 0 ? 'positive' : 'negative',
      balanceLabel: 'net cash flow',
      balanceSubtext: `${metrics.totalTransactions} recorded transactions`,
      income: `₹${metrics.periodIncome.toLocaleString('en-IN')}`,
      incomeChange: incomeMoM.label,
      incomeChangeType: incomeMoM.type,
      incomeSubtext: 'Recorded period inflows',
      expenses: `₹${metrics.periodExpenses.toLocaleString('en-IN')}`,
      expenseChange: expenseMoM.label,
      expenseChangeType,
      expenseSubtext:
        metrics.periodIncome > 0
          ? `${consumptionRatio}% of period income`
          : 'Recorded period outflows',
      savings: `₹${periodSavings.toLocaleString('en-IN')}`,
      savingsRate: `${savingsRateNum}%`,
      savingsType: periodSavings >= 0 ? 'positive' : 'negative',
      savingsSubtext: `₹${metrics.totalAmountSaved.toLocaleString('en-IN')} in goal pots`,
      loans: `₹${metrics.totalLoanOutstanding.toLocaleString('en-IN')}`,
      loansCountLabel: `${activeLoans.length} Active`,
      loansSubtext: nextLoan
        ? `Next EMI: ₹${Number(nextLoan.emi).toLocaleString('en-IN')} (${nextLoan.nextDueDate})`
        : 'No active loan EMIs',
      subscriptions: `₹${metrics.monthlyRecurringCost.toLocaleString('en-IN')}`,
      subsCountLabel: `${activeSubs.length} Active`,
      subsSubtext: nextSub
        ? `Next: ${nextSub.name} (${nextSub.nextRenewalDate})`
        : 'No active subscriptions',
    }
  }, [metrics, BUDGET_PERIODS, selectedPeriodId, transactions, loans, subscriptions])

  if (financeLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-text-secondary">
        <Loader2 className="w-7 h-7 text-primary animate-spin" />
        <span className="text-xs font-medium">Loading your financial overview...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-10">
      {syncStatus === 'error' && (
        <div className="p-3.5 rounded-xl bg-danger/10 border border-danger/30 flex items-center justify-between gap-3 text-xs text-danger">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{syncError || 'Failed to sync financial records with the server.'}</span>
          </div>
          <button
            type="button"
            onClick={retrySync}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-danger/20 hover:bg-danger/30 font-semibold"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {/* 1. Header with Month Selector and Quick Add Action */}
      <DashboardHeader
        selectedMonth={selectedPeriodId}
        onMonthChange={setSelectedPeriodId}
        availableMonths={availableMonths}
        onAddTransaction={() => setIsAddModalOpen(true)}
      />

      {/* 2. Six Core Financial Summary Cards */}
      <SummaryCards data={currentSummary} />

      {/* 3. Primary Charts Row: Income vs Expenses & Category Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <IncomeExpenseChart />
        </div>
        <div className="lg:col-span-4">
          <CategorySpendingChart />
        </div>
      </div>

      {/* 4. Secondary Row: AI Co-Pilot Intelligence & Budget Envelopes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6">
          <AIInsightWidget />
        </div>
        <div className="lg:col-span-6">
          <BudgetProgressWidget />
        </div>
      </div>

      {/* 5. Tertiary Row: Recent Transactions Table & Upcoming Commitments */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <RecentTransactionsTable transactions={transactions} />
        </div>
        <div className="lg:col-span-4">
          <UpcomingBillsWidget />
        </div>
      </div>

      {/* Interactive Quick Add Transaction Modal */}
      <AddTransactionModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={addTransaction}
      />
    </div>
  )
}

export default Dashboard
