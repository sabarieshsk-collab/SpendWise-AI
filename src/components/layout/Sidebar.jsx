import React from 'react'
import { NavLink } from 'react-router-dom'
import { Logo } from '../common/Logo'
import UserProfile from './UserProfile'
import { NAVIGATION_ITEMS } from '../../data/navigation'

export const Sidebar = ({ onClose }) => {
  return (
    <aside className="w-64 h-full bg-sidebar border-r border-border flex flex-col justify-between select-none">
      {/* Top Branding Header */}
      <div className="px-5 py-4 border-b border-border flex items-center justify-between">
        <Logo showTagline={true} size="default" />
      </div>

      {/* Navigation Links Area */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAVIGATION_ITEMS.map((section, idx) => (
          <div key={idx} className="space-y-1">
            <h4 className="px-3 text-[10px] font-semibold tracking-widest uppercase text-text-muted">
              {section.group}
            </h4>
            <div className="space-y-0.5 mt-1.5">
              {section.items.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.id}
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3 py-2 rounded-lg text-[13px] font-medium transition-colors duration-150 ${
                        isActive
                          ? 'bg-primary/12 text-primary border border-primary/25 font-semibold'
                          : 'text-text-secondary hover:text-text-primary hover:bg-elevated/70'
                      }`
                    }
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.name}</span>
                    </div>

                    {item.badge && (
                      <span className="px-1.5 py-0.5 text-[9px] font-semibold tracking-wider uppercase rounded bg-secondary/15 text-secondary border border-secondary/30">
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom User Profile Section */}
      <div className="p-3 border-t border-border bg-sidebar">
        <UserProfile />
      </div>
    </aside>
  )
}

export default Sidebar
