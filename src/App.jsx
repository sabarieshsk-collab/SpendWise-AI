import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { FinanceProvider } from './context/FinanceContext'
import { ThemeProvider } from './context/ThemeContext'
import ProtectedRoute from './components/auth/ProtectedRoute'
import MainLayout from './components/layout/MainLayout'
import Landing from './pages/Landing'

// Lazy-loaded Authentication Pages
const Login = lazy(() => import('./pages/auth/Login'))
const Register = lazy(() => import('./pages/auth/Register'))
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'))

// Lazy-loaded App Portal Pages
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Transactions = lazy(() => import('./pages/Transactions'))
const BudgetPlanner = lazy(() => import('./pages/BudgetPlanner'))
const SavingsGoals = lazy(() => import('./pages/SavingsGoals'))
const LoanManager = lazy(() => import('./pages/Loans'))
const SubscriptionManager = lazy(() => import('./pages/Subscriptions'))
const AIAssistant = lazy(() => import('./pages/AIAssistant'))
const AIFinancialAssistant = lazy(() => import('./pages/AIFinancialAssistant'))
const SpendingAnalyzer = lazy(() => import('./pages/SpendingAnalyzer'))
const AISpendingAnalyzer = lazy(() => import('./pages/AISpendingAnalyzer'))
const FinancialReports = lazy(() => import('./pages/FinancialReports'))
const Notifications = lazy(() => import('./pages/Notifications'))
const AutomationCenter = lazy(() => import('./pages/AutomationCenter'))
const Settings = lazy(() => import('./pages/Settings'))

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-7 h-7 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
  </div>
)

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <FinanceProvider>
          <BrowserRouter>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Public & Authentication Routes */}
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                {/* Protected App Layout Routes */}
                <Route element={<ProtectedRoute />}>
                  <Route element={<MainLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/transactions" element={<Transactions />} />
                    <Route path="/budget" element={<BudgetPlanner />} />
                    <Route path="/savings" element={<SavingsGoals />} />
                    <Route path="/loans" element={<LoanManager />} />
                    <Route path="/subscriptions" element={<SubscriptionManager />} />
                    <Route path="/ai-assistant" element={<AIAssistant />} />
                    <Route path="/ai-financial-assistant" element={<AIFinancialAssistant />} />
                    <Route path="/spending-analyzer" element={<SpendingAnalyzer />} />
                    <Route path="/ai-spending-analyzer" element={<AISpendingAnalyzer />} />
                    <Route path="/reports" element={<FinancialReports />} />
                    <Route path="/notifications" element={<Notifications />} />
                    <Route path="/automation" element={<AutomationCenter />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/profile" element={<Settings />} />
                  </Route>
                </Route>

                {/* Catch-all Fallback */}
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </FinanceProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
