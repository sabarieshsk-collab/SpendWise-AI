import React, { useState, useRef, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { LogOut, ChevronUp, Settings } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export const UserProfile = ({ compact = false }) => {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)
  const navigate = useNavigate()

  const displayName = user?.fullName || 'User Profile'
  const displayEmail = user?.email || 'user@spendwise.ai'

  const initials =
    displayName
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase() || 'SW'

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = async () => {
    setMenuOpen(false)
    await logout()
    navigate('/login')
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors hover:bg-elevated cursor-pointer ${
          compact ? 'justify-center' : ''
        }`}
      >
        <div className="relative shrink-0">
          <div className="w-9 h-9 rounded-lg bg-primary text-white dark:text-[#101915] flex items-center justify-center font-semibold text-xs">
            {initials}
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-success ring-2 ring-sidebar" />
        </div>

        {!compact && (
          <div className="flex flex-col text-left overflow-hidden min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1">
              <span className="text-sm font-semibold text-text-primary truncate">
                {displayName}
              </span>
              <ChevronUp
                className={`w-3.5 h-3.5 text-text-muted transition-transform ${
                  menuOpen ? 'rotate-180' : ''
                }`}
              />
            </div>
            <span className="text-[11px] text-text-secondary truncate">{displayEmail}</span>
          </div>
        )}
      </button>

      {menuOpen && (
        <div className="absolute bottom-full left-0 right-0 mb-2 p-1.5 bg-card border border-border rounded-xl shadow-soft z-50">
          <div className="px-3 py-2 border-b border-border/70">
            <p className="text-xs font-semibold text-text-primary truncate">{displayName}</p>
            <p className="text-[11px] text-text-muted truncate">{displayEmail}</p>
          </div>
          <Link
            to="/settings"
            onClick={() => setMenuOpen(false)}
            className="w-full mt-1 flex items-center gap-2 px-3 py-2 text-xs font-medium text-text-secondary hover:text-text-primary hover:bg-elevated rounded-lg transition-colors"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Preferences & Theme</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full mt-0.5 flex items-center gap-2 px-3 py-2 text-xs font-medium text-danger hover:bg-danger/10 rounded-lg transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      )}
    </div>
  )
}

export default UserProfile
