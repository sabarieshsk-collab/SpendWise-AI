import React from 'react'
import { User, ShieldCheck, Palette, LogOut, Mail, Calendar } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import ThemeToggle from '../components/common/ThemeToggle'
import { Button } from '../components/ui/Button'

export const Settings = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await logout()
    navigate('/login')
  }

  const memberSince = user?.createdAt
    ? new Intl.DateTimeFormat('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date(user.createdAt))
    : 'Active Member'

  return (
    <div className="space-y-6 pb-10 text-left max-w-4xl">
      <div className="pb-4 border-b border-border">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-secondary">
          Account &amp; Preferences
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl text-text-primary tracking-tight mt-0.5">
          Profile &amp; Settings
        </h2>
        <p className="text-xs sm:text-sm text-text-secondary mt-1">
          Manage your visual theme, view account details, and control your active session.
        </p>
      </div>

      {/* Profile Overview Card */}
      <div className="rounded-xl bg-card border border-border p-5 sm:p-6 shadow-card space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-border/70">
          <div className="w-10 h-10 rounded-lg bg-primary/15 border border-primary/25 text-primary flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-lg text-text-primary">Account Profile</h3>
            <p className="text-xs text-text-secondary">Authenticated SpendWise AI identity</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-lg bg-elevated/50 border border-border/70">
            <span className="text-[10px] uppercase tracking-wider text-text-muted block">Full Name</span>
            <span className="text-sm font-semibold text-text-primary mt-0.5 block">
              {user?.fullName || 'SpendWise Member'}
            </span>
          </div>
          <div className="p-3.5 rounded-lg bg-elevated/50 border border-border/70">
            <span className="text-[10px] uppercase tracking-wider text-text-muted flex items-center gap-1">
              <Mail className="w-3 h-3" /> Email Address
            </span>
            <span className="text-sm font-semibold text-text-primary mt-0.5 block truncate">
              {user?.email || '—'}
            </span>
          </div>
          <div className="p-3.5 rounded-lg bg-elevated/50 border border-border/70">
            <span className="text-[10px] uppercase tracking-wider text-text-muted flex items-center gap-1">
              <Calendar className="w-3 h-3" /> Member Since
            </span>
            <span className="text-sm font-medium text-text-primary mt-0.5 block">
              {memberSince}
            </span>
          </div>
          <div className="p-3.5 rounded-lg bg-elevated/50 border border-border/70">
            <span className="text-[10px] uppercase tracking-wider text-text-muted block">Base Currency</span>
            <span className="text-sm font-medium text-text-primary mt-0.5 block">
              INR (₹) — Indian Rupee
            </span>
          </div>
        </div>
      </div>

      {/* Appearance & Theme Card */}
      <div className="rounded-xl bg-card border border-border p-5 sm:p-6 shadow-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-secondary/15 border border-secondary/30 text-secondary flex items-center justify-center shrink-0">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg text-text-primary">Appearance &amp; Theme</h3>
              <p className="text-xs text-text-secondary mt-0.5">
                Choose between Modern Heritage (Light), Executive Wealth (Dark), or your system preference.
              </p>
            </div>
          </div>

          <ThemeToggle />
        </div>
      </div>

      {/* Security & Session Card */}
      <div className="rounded-xl bg-card border border-border p-5 sm:p-6 shadow-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-elevated border border-border text-primary flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-lg text-text-primary">Session Security</h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Protected by HttpOnly JWT authentication. Sign out to end your current browser session.
            </p>
          </div>
        </div>

        <Button
          variant="danger"
          size="md"
          icon={LogOut}
          iconPosition="left"
          onClick={handleSignOut}
          className="text-xs font-semibold shrink-0"
        >
          Sign Out
        </Button>
      </div>
    </div>
  )
}

export default Settings
