import React, { useState, useMemo } from 'react'
import DashboardHeader from '../components/dashboard/DashboardHeader'
import SummaryCards from '../components/dashboard/SummaryCards'
import IncomeExpenseChart from '../components/dashboard/IncomeExpenseChart'
import CategorySpendingChart from '../components/dashboard/CategorySpendingChart'
import AIInsightWidget from '../components/dashboard/AIInsightWidget'
import BudgetProgressWidget from '../components/dashboard/BudgetProgressWidget'
import SavingsGoalsWidget from '../components/dashboard/SavingsGoalsWidget'
import RecentTransactionsTable from '../components/dashboard/RecentTransactionsTable'
import UpcomingBillsWidget from '../components/dashboard/UpcomingBillsWidget'
import AddTransactionModal from '../components/dashboard/AddTransactionModal'
import LoadingState from '../components/ui/LoadingState'
import { AlertCircle, RefreshCw } from 'lucide-react'
import { useFinance } from '../context'
import { formatInrAmount } from '../utils/formatters'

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
    const expenseChangeType =
      expenseMoM.type === 'neutral'
        ? 'neutral'
        : metrics.periodExpenses <= prevExpenses
          ? 'positive'
          : 'negative'

    const consumptionRatio =
      metrics.periodIncome > 0
        ? Math.round((metrics.periodExpenses / metrics.periodIncome) * 100)
        : 0

    const hasSavingsGoals = metrics.totalSavingsTarget > 0 || metrics.totalAmountSaved > 0
    const totalBalance = Math.max(0, metrics.totalIncome - metrics.totalExpenses)

    return {
      balance: formatInrAmount(totalBalance, { showSign: 'never' }),
      balanceBadge: metrics.netCashFlow >= 0 ? 'Positive' : 'Deficit',
      balanceType: metrics.netCashFlow >= 0 ? 'positive' : 'negative',
      balanceLabel: 'all-time net',
      balanceSubtext: `${metrics.totalTransactions} transactions`,
      income: formatInrAmount(metrics.periodIncome, { showSign: 'never' }),
      incomeChange: incomeMoM.label,
      incomeChangeType: incomeMoM.type,
      incomeSubtext: 'Period inflows',
      expenses: formatInrAmount(metrics.periodExpenses, { showSign: 'never' }),
      expenseChange: expenseMoM.label,
      expenseChangeType,
      expenseSubtext:
        metrics.periodIncome > 0 ? `${consumptionRatio}% of income` : 'Period outflows',
      savings: formatInrAmount(metrics.totalAmountSaved, { showSign: 'never' }),
      savingsRate: `${metrics.overallGoalCompletionPercent}%`,
      savingsType: metrics.totalAmountSaved > 0 ? 'positive' : 'neutral',
      savingsLabel: 'of goal target',
      savingsSubtext: hasSavingsGoals
        ? `Target: ${formatInrAmount(metrics.totalSavingsTarget, { showSign: 'never' })}`
        : 'No savings goals yet',
    }
  }, [metrics, BUDGET_PERIODS, selectedPeriodId, transactions])

  if (financeLoading) {
    return <LoadingState label="Loading your financial overview..." />
  }

  return (
    <div className="space-y-6 pb-10">
      {syncStatus === 'error' && (
        <div className="p-3.5 rounded-lg bg-danger/10 border border-danger/30 flex items-center justify-between gap-3 text-xs text-danger">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{syncError || 'Failed to sync financial records with the server.'}</span>
          </div>
          <button
            type="button"
            onClick={retrySync}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-danger/20 hover:bg-danger/30 font-semibold"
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

      {/* 2. Four Primary Financial Overview Cards */}
      <SummaryCards data={currentSummary} />

      {/* 3. Primary Analytics Row: Income vs Expenses & Category Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8">
          <IncomeExpenseChart />
        </div>
        <div className="lg:col-span-4">
          <CategorySpendingChart />
        </div>
      </div>

      {/* 4. Planning Row: Monthly Budget & Savings Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6">
          <BudgetProgressWidget />
        </div>
        <div className="lg:col-span-6">
          <SavingsGoalsWidget />
        </div>
      </div>

      {/* 5. Activity & Intelligence Row: Recent Transactions, Upcoming Commitments & Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8">
          <RecentTransactionsTable transactions={transactions} />
        </div>
        <div className="lg:col-span-4 space-y-5">
          <UpcomingBillsWidget />
          <AIInsightWidget />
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
