import React from 'react'
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, DollarSign, BarChart3 } from 'lucide-react'
import { projectGrowthOverYears, calculatePortfolioROI, distributeExpensesByCategory } from './financeLogic'
import { formatCurrency } from './currencyConfig'

const Dashboard = ({ transactions, assets }) => {
  // Calculate total net worth using all transactions
  const totalAssets = assets.reduce((sum, asset) => sum + (asset.value || 0), 0)
  
  // Calculate total monthly expenses (filtering transactions by type)
  const monthlyExpenses = transactions
    .filter(tx => tx.type === 'expense')
    .reduce((sum, tx) => sum + (tx.amount || 0), 0)
  
  // Calculate portfolio ROI
  const investmentTransactions = transactions.filter(tx => tx.type === 'investment')
  const portfolioROI = calculatePortfolioROI(investmentTransactions)
  
  // Generate 5-year projection using financeLogic
  const projectionData = projectGrowthOverYears(totalAssets, 8, 5)
  
  // Distribute expenses by category
  const expenseDistribution = distributeExpensesByCategory(
    transactions.filter(tx => tx.type === 'expense')
  )
  
  // Prepare pie chart data
  const pieChartData = Object.entries(expenseDistribution).map(([name, data]) => ({
    name,
    value: Math.round(data.amount),
  }))
  
  // Premium color palette
  const COLORS = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

  return (
    <div className="w-full">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">YieldMetrics</h1>
        <p className="text-slate-600">Smart Personal Finance & Investment Dashboard</p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Net Worth Card */}
        <div className="card-hover bg-white rounded-lg shadow-md p-6 border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-600 uppercase tracking-wide">Total Net Worth</h3>
            <DollarSign className="w-5 h-5 text-indigo-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-2">
            {formatCurrency(totalAssets)}
          </div>
          <p className="text-xs text-slate-500">Updated real-time</p>
        </div>

        {/* Monthly Expenses Card */}
        <div className="card-hover bg-white rounded-lg shadow-md p-6 border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-600 uppercase tracking-wide">Monthly Expenses</h3>
            <BarChart3 className="w-5 h-5 text-cyan-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-2">
            {formatCurrency(monthlyExpenses)}
          </div>
          <p className="text-xs text-slate-500">{transactions.filter(tx => tx.type === 'expense').length} expenses tracked</p>
        </div>

        {/* Portfolio ROI Card */}
        <div className="card-hover bg-white rounded-lg shadow-md p-6 border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-600 uppercase tracking-wide">Portfolio ROI</h3>
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-2">
            {portfolioROI.toFixed(2)}%
          </div>
          <p className="text-xs text-slate-500">Based on {investmentTransactions.length} investments</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 5-Year Growth Projection */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-slate-100">
          <h2 className="text-lg font-semibold text-slate-900 mb-6">5-Year Growth Projection</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={projectionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="year" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                }}
                formatter={(value) => formatCurrency(value)}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#4f46e5"
                strokeWidth={3}
                dot={{ fill: '#4f46e5', r: 5 }}
                activeDot={{ r: 7 }}
                isAnimationActive={true}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Expense Distribution */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-slate-100">
          <h2 className="text-lg font-semibold text-slate-900 mb-6">Expense Distribution</h2>
          {pieChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[300px] text-slate-400">
              <p>No expense data available. Add transactions to see distribution.</p>
            </div>
          )}
        </div>
      </div>

      {/* Summary Statistics */}
      <div className="mt-8 bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg p-6 border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Financial Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-slate-600 mb-1">Total Transactions</p>
            <p className="text-2xl font-bold text-slate-900">{transactions.length}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600 mb-1">Investment Count</p>
            <p className="text-2xl font-bold text-slate-900">{investmentTransactions.length}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600 mb-1">Expense Categories</p>
            <p className="text-2xl font-bold text-slate-900">{Object.keys(expenseDistribution).length}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600 mb-1">Avg. Transaction</p>
            <p className="text-2xl font-bold text-slate-900">
              {formatCurrency(transactions.length > 0 ? transactions.reduce((sum, tx) => sum + tx.amount, 0) / transactions.length : 0)}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
