import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { CalendarClock, CreditCard, Landmark, ArrowRight, Clock } from 'lucide-react'
import { useFinance } from '../../context'

const getDaysDiffFromToday = (dateStr) => {
  if (!dateStr) return null
  const [y, m, d] = dateStr.split('-').map(Number)
  const target = y && m && d ? new Date(y, m - 1, d) : new Date(dateStr)
  if (isNaN(target.getTime())) return null
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.ceil((target - today) / (1000 * 60 * 60 * 24))
}

const formatDueText = (dateStr, prefix) => {
  const diff = getDaysDiffFromToday(dateStr)
  if (diff === null) return dateStr
  if (diff < 0) return `Overdue by ${Math.abs(diff)}d (${dateStr})`
  if (diff === 0) return `Due today (${dateStr})`
  if (diff === 1) return `${prefix} tomorrow (${dateStr})`
  return `${prefix} in ${diff} days (${dateStr})`
}

export const UpcomingBillsWidget = () => {
  const { loans, subscriptions } = useFinance()

  const upcomingBills = useMemo(() => {
    const items = []

    loans.forEach((loan) => {
      if (Number(loan.balance) > 0 && loan.nextDueDate) {
        items.push({
          id: `loan-${loan.id}`,
          title: loan.name,
          amount: Number(loan.emi || 0),
          dueDate: loan.nextDueDate,
          dueText: formatDueText(loan.nextDueDate, 'Due'),
          type: 'loan',
          icon: Landmark,
          badgeColor: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
        })
      }
    })

    subscriptions.forEach((sub) => {
      if (sub.status === 'Active' && sub.nextRenewalDate) {
        items.push({
          id: `sub-${sub.id}`,
          title: sub.name,
          amount: Number(sub.amount || 0),
          dueDate: sub.nextRenewalDate,
          dueText: formatDueText(sub.nextRenewalDate, 'Renews'),
          type: 'subscription',
          icon: CreditCard,
          badgeColor: 'bg-purple-500/15 text-secondary border-purple-500/30',
        })
      }
    })

    return items
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      .slice(0, 5)
  }, [loans, subscriptions])

  const totalUpcoming = upcomingBills.reduce((sum, item) => sum + item.amount, 0)

  return (
    <div className="rounded-2xl bg-card border border-border p-5 sm:p-6 shadow-card space-y-4 flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border/70">
        <div>
          <h3 className="text-base font-bold text-text-primary tracking-tight">
            Upcoming Commitments
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Next {upcomingBills.length} scheduled: ₹{totalUpcoming.toLocaleString('en-IN')}
          </p>
        </div>

        <Link
          to="/loans"
          className="text-xs font-semibold text-secondary hover:text-primary transition-colors flex items-center gap-1"
        >
          <span>Manage</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Bill Items */}
      {upcomingBills.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-8 text-center text-xs text-text-muted">
          <CalendarClock className="w-7 h-7 mb-2 opacity-40" />
          <p>No upcoming loan EMIs or active subscriptions.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {upcomingBills.map((bill) => {
            const Icon = bill.icon
            return (
              <div
                key={bill.id}
                className="p-3 rounded-xl bg-background/80 border border-border/80 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center text-text-secondary shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <p className="font-semibold text-text-primary truncate">{bill.title}</p>
                    <p className="text-[10px] text-text-muted flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 text-secondary" />
                      <span>{bill.dueText}</span>
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-bold text-text-primary block">
                    ₹{bill.amount.toLocaleString('en-IN')}
                  </span>
                  <span
                    className={`inline-block px-1.5 py-0.2 rounded text-[9px] font-semibold uppercase border ${bill.badgeColor}`}
                  >
                    {bill.type}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Footer link to subscriptions */}
      <div className="pt-2 border-t border-border/60 flex items-center justify-between text-xs text-text-muted">
        <span>Auto EMI Reminders: <strong>Enabled</strong></span>
        <Link to="/subscriptions" className="text-secondary hover:underline text-[11px] font-medium">
          Subscriptions Calendar →
        </Link>
      </div>
    </div>
  )
}

export default UpcomingBillsWidget
