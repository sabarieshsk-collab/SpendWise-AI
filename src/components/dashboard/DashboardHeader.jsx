import React from 'react'
import { Calendar, Plus, ChevronDown } from 'lucide-react'
import { Button } from '../ui/Button'

export const DashboardHeader = ({
  selectedMonth,
  onMonthChange,
  availableMonths,
  onAddTransaction,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-5 border-b border-border">
      <div>
        <span className="text-[11px] font-semibold uppercase tracking-widest text-secondary">
          Executive Overview
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl text-text-primary tracking-tight mt-0.5">
          Wealth &amp; Cashflow Summary
        </h2>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative">
          <select
            value={selectedMonth}
            onChange={(e) => onMonthChange(e.target.value)}
            aria-label="Select reporting month"
            className="appearance-none bg-card border border-border rounded-lg pl-9 pr-8 py-2 text-xs font-medium text-text-primary hover:bg-elevated/60 focus:outline-none focus:border-primary transition-colors cursor-pointer"
          >
            {availableMonths.map((m) => (
              <option key={m.id} value={m.id} className="bg-card text-text-primary">
                {m.label} ({m.period})
              </option>
            ))}
          </select>
          <Calendar className="w-3.5 h-3.5 text-text-muted absolute left-3 top-2.5 pointer-events-none" />
          <ChevronDown className="w-3.5 h-3.5 text-text-muted absolute right-2.5 top-2.5 pointer-events-none" />
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={onAddTransaction}
          icon={Plus}
          iconPosition="left"
          className="text-xs font-semibold"
        >
          Add Transaction
        </Button>
      </div>
    </div>
  )
}

export default DashboardHeader
