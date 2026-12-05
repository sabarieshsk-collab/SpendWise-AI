# SpendWise AI – Smart Financial Assistant

SpendWise AI is a smart financial management platform designed to help users track their income, expenses, budgets, savings goals, loans, and subscriptions.

## Features

- Financial Dashboard
- Income and Expense Tracking
- Budget Planning
- Savings Goal Management
- Loan Management
- Subscription Management
- AI Financial Assistant
- AI Spending Analyzer
- Automated Budget Alert Email Notifications

## Technology Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, PostgreSQL
- **AI Integration:** OpenRouter
- **Workflow Automation:** n8n
- **Deployment:** Vercel, Render

## Budget Alert Automation

SpendWise AI uses n8n to process budget alert notifications:

1. The backend detects budget alerts.
2. Alert information is sent to an n8n webhook.
3. n8n processes the incoming information.
4. An email notification is delivered.

**Current Status:** Budget alert email automation has been successfully tested.

## Local Development

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB Atlas or local MongoDB instance
- Environment variables configured in `backend/.env` (see `backend/.env.example`)

### Frontend

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

### Backend

```bash
cd backend
npm install
npm run dev
```

Run backend test suite:

```bash
cd backend
npm test
```

## Project Goal

To make personal financial management easier through intelligent insights, organized financial tracking, and automated notifications.
