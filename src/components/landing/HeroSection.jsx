import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import DashboardPreview from './DashboardPreview'
import { ArrowRight, Shield } from 'lucide-react'

export const HeroSection = () => {
  const scrollToFeatures = () => {
    const el = document.getElementById('features')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Headline and Call-to-actions */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-secondary/10 border border-secondary/30 text-secondary text-xs font-semibold tracking-wide uppercase">
              <span>Plan. Track. Grow.</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] text-text-primary leading-[1.1] tracking-tight">
              Executive Clarity for Your{' '}
              <span className="text-primary">Personal Wealth.</span>
            </h1>

            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl mx-auto lg:mx-0">
              Manage cash flow, plan disciplined category budgets, track savings milestones, monitor loan EMIs, and gain intelligent financial insights in one unified ledger.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link to="/register" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto text-sm font-semibold"
                  icon={ArrowRight}
                  iconPosition="right"
                >
                  Get Started
                </Button>
              </Link>
              <Button
                variant="secondary"
                size="lg"
                onClick={scrollToFeatures}
                className="w-full sm:w-auto text-sm font-semibold"
              >
                Explore Features
              </Button>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 text-xs text-text-muted border-t border-border">
              <span className="text-text-secondary font-medium">
                Built for long-term financial discipline.
              </span>
              <div className="hidden sm:inline-block text-border">•</div>
              <div className="flex items-center gap-1.5 text-text-muted">
                <Shield className="w-3.5 h-3.5 text-primary" />
                <span>Encrypted &amp; Private Ledger Architecture</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Dashboard Preview */}
          <div className="lg:col-span-6 w-full">
            <DashboardPreview />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
