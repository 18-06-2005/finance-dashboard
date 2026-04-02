# FinDash - Personal Finance Dashboard

FinDash is a clean, interactive, and responsive finance dashboard built using React and Vite. It provides an intuitive interface to help users track their financial activity with beautiful visual insights.

## Features Built

- **Dashboard Navigation:** Use the left sidebar to seamlessly tab through Dashboard, Transactions, Analytics, and Wallets.
- **Financial Summary:** View quick insights on Total Balance, Income, and Expenses at the top of the dashboard.
- **Interactive Charts:** Beautiful Recharts integration for a balance trend line and an expense breakdown pie chart.
- **Transactions Management:** View lists of your recent transactions. You can filter by transaction type or use the search bar. You also have the ability to export them as a CSV.
- **AI Insights:** Automated logic that detects if you are overspending or saving well.
- **Roles UI:** Viewers can observe data. Switching to "Admin" at the top right enables adding and deleting transactions.
- **Dark Mode & Save:** State mapping securely to Local Storage ensures transitions and additions stick after a page refresh.

## Setup Instructions

Follow these clear steps to install and run the project locally.

### Step 1: Install Dependencies
Open your terminal out toward the project root (`finance-dashboard`). Run matching NPM install command:

```bash
npm install
```

### Step 2: Start Development Server
Once all packages configure perfectly, command Vite to host the application:

```bash
npm run dev
```

### Step 3: Open in Browser
Your terminal will spit out a local server link. Hold `Ctrl` (or `Command` on Mac) and click the link:

```
http://localhost:5173/
```

### Step 4: Explore Settings
Head upward on the UI to test Dark Mode matching by toggling the layout icons. Change Role permissions back and forth directly.

## Structure Clean Up

The architecture has been intentionally cleaned up to exclude redundant assets (such as Vite or React sample SVG vectors and boilerplate CSS files) to evaluate modular architecture exclusively.
