import React, { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { Menu, Search } from 'lucide-react'
import NotificationIcon from './NotificationDropdown'
import ThemeToggle from '../common/ThemeToggle'
import { useAuth } from '../../context/AuthContext'

const ROUTE_NAMES = {
  '/dashboard': 'Dashboard',
  '/transactions': 'Transactions',
  '/budget': 'Budget Planner',
  '/savings': 'Savings Goals',
  '/loans': 'Loan Manager',
  '/subscriptions': 'Subscription Manager',
  '/ai-assistant': 'AI Financial Assistant',
  '/ai-financial-assistant': 'AI Financial Assistant',
  '/spending-analyzer': 'AI Spending Analyzer',
  '/ai-spending-analyzer': 'AI Spending Analyzer',
  '/reports': 'Financial Reports',
  '/notifications': 'Notifications',
  '/automation': 'Automation Center',
  '/settings': 'Settings',
  '/profile': 'Profile',
}

export const TopNavbar = ({ onOpenMobileMenu }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')

  const pageTitle = ROUTE_NAMES[location.pathname] || 'Financial Overview'
  const firstName = (user?.fullName || 'Investor').split(' ')[0]

  const formattedDate = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date())

  const initials = (user?.fullName || 'SW')
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/transactions?q=${encodeURIComponent(searchQuery.trim())}`)
    } else {
      navigate('/transactions')
    }
  }

  return (
    <header className="h-16 bg-card/95 backdrop-blur-sm border-b border-border px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left: Mobile hamburger & Greeting / Page Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-elevated md:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-lg sm:text-xl text-text-primary tracking-tight truncate">
              {pageTitle}
            </h1>
            <span className="hidden md:inline-block text-border">•</span>
            <span className="hidden md:inline-block text-xs text-text-secondary truncate">
              Welcome back, {firstName}
            </span>
          </div>
          <span className="text-[11px] text-text-muted hidden sm:block">{formattedDate}</span>
        </div>
      </div>

      {/* Right: Search, Theme Switcher, Notifications, Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center relative">
          <Search className="w-3.5 h-3.5 text-text-muted absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search transactions..."
            className="w-56 bg-background border border-border rounded-lg pl-8 pr-3 py-1.5 text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors"
          />
        </form>

        <ThemeToggle compact />

        <NotificationIcon />

        <Link
          to="/profile"
          title={user?.fullName || 'Profile'}
          className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg bg-primary text-white dark:text-[#101915] text-xs font-semibold hover:bg-primary-hover transition-colors"
        >
          {initials}
        </Link>
      </div>
    </header>
  )
}

export default TopNavbar
