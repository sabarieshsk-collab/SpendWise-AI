import {
  LayoutDashboard,
  Receipt,
  PieChart,
  PiggyBank,
  Landmark,
  CreditCard,
  Bot,
  TrendingUp,
  BarChart3,
  Settings,
  User,
} from 'lucide-react'

export const NAVIGATION_ITEMS = [
  {
    group: 'Overview',
    items: [
      {
        id: 'dashboard',
        name: 'Dashboard',
        path: '/dashboard',
        icon: LayoutDashboard,
      },
    ],
  },
  {
    group: 'Money Management',
    items: [
      {
        id: 'transactions',
        name: 'Transactions',
        path: '/transactions',
        icon: Receipt,
      },
      {
        id: 'budget',
        name: 'Budget Planner',
        path: '/budget',
        icon: PieChart,
      },
    ],
  },
  {
    group: 'Financial Planning',
    items: [
      {
        id: 'savings',
        name: 'Savings Goals',
        path: '/savings',
        icon: PiggyBank,
      },
      {
        id: 'loans',
        name: 'Loan Manager',
        path: '/loans',
        icon: Landmark,
      },
    ],
  },
  {
    group: 'Recurring Payments',
    items: [
      {
        id: 'subscriptions',
        name: 'Subscription Manager',
        path: '/subscriptions',
        icon: CreditCard,
      },
    ],
  },
  {
    group: 'Intelligence',
    items: [
      {
        id: 'ai-assistant',
        name: 'AI Financial Assistant',
        path: '/ai-assistant',
        icon: Bot,
        badge: 'AI',
      },
      {
        id: 'spending-analyzer',
        name: 'AI Spending Analyzer',
        path: '/spending-analyzer',
        icon: TrendingUp,
      },
    ],
  },
  {
    group: 'Reports',
    items: [
      {
        id: 'reports',
        name: 'Financial Reports',
        path: '/reports',
        icon: BarChart3,
      },
    ],
  },
  {
    group: 'Preferences',
    items: [
      {
        id: 'settings',
        name: 'Settings',
        path: '/settings',
        icon: Settings,
      },
      {
        id: 'profile',
        name: 'Profile',
        path: '/profile',
        icon: User,
      },
    ],
  },
]
