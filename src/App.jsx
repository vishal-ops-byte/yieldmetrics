import React, { useState, useEffect } from 'react'
import Dashboard from './Dashboard'
import TransactionForm from './TransactionForm'
import TransactionTable from './TransactionTable'
import { Plus } from 'lucide-react'
import { fetchTransactions, addTransaction, deleteTransaction, updateTransaction } from './supabaseClient'

function App() {
  const [transactions, setTransactions] = useState([])
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [assets] = useState([
    { id: 1, name: 'Savings Account', value: 250000 },
    { id: 2, name: 'Investment Portfolio', value: 450000 },
    { id: 3, name: 'Real Estate', value: 3000000 },
  ])

  /**
   * Load transactions from Supabase on component mount
   */
  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        const data = await fetchTransactions()
        setTransactions(data)
      } catch (error) {
        console.error('Failed to load transactions:', error)
        // Use fallback data for demo
        setTransactions([
          {
            id: 1,
            description: 'Apple Stock Purchase',
            amount: 125000,
            type: 'investment',
            category: 'Stocks',
            date: '2024-01-15',
            created_at: '2024-01-15T00:00:00',
          },
          {
            id: 2,
            description: 'Grocery Shopping',
            amount: 850,
            type: 'expense',
            category: 'Food',
            date: '2024-02-01',
            created_at: '2024-02-01T00:00:00',
          },
          {
            id: 3,
            description: 'Tesla Stock Purchase',
            amount: 250000,
            type: 'investment',
            category: 'Stocks',
            date: '2024-02-10',
            created_at: '2024-02-10T00:00:00',
          },
          {
            id: 4,
            description: 'Monthly Rent',
            amount: 50000,
            type: 'expense',
            category: 'Utilities',
            date: '2024-02-15',
            created_at: '2024-02-15T00:00:00',
          },
        ])
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  /**
   * Handle adding new transaction with optimistic update
   */
  const handleAddTransaction = async (newTransaction) => {
    // Optimistic UI update - add to state immediately
    setTransactions(prev => [newTransaction, ...prev])

    // Call API in background
    try {
      const result = await addTransaction(newTransaction)
      if (result) {
        // Update with server response if needed
        setTransactions(prev =>
          prev.map(tx => (tx.id === newTransaction.id ? { ...result, id: newTransaction.id } : tx))
        )
      }
    } catch (error) {
      console.error('Error adding transaction:', error)
      // Revert optimistic update on failure
      setTransactions(prev => prev.filter(tx => tx.id !== newTransaction.id))
    }
  }

  /**
   * Handle deleting transaction with optimistic update
   */
  const handleDeleteTransaction = async (id) => {
    // Store original state for rollback
    const original = transactions

    // Optimistic UI update - remove from state immediately
    setTransactions(prev => prev.filter(tx => tx.id !== id))

    // Call API in background
    try {
      await deleteTransaction(id)
      // Success - state is already updated
    } catch (error) {
      console.error('Error deleting transaction:', error)
      // Rollback on failure
      setTransactions(original)
    }
  }

  /**
   * Handle updating transaction with optimistic update
   */
  const handleUpdateTransaction = async (id, updates) => {
    // Store original state for rollback
    const original = transactions
    const transaction = transactions.find(tx => tx.id === id)

    // Optimistic UI update - update in state immediately
    setTransactions(prev =>
      prev.map(tx => (tx.id === id ? { ...tx, ...updates } : tx))
    )

    // Call API in background
    try {
      await updateTransaction(id, updates)
      // Success - state is already updated
    } catch (error) {
      console.error('Error updating transaction:', error)
      // Rollback on failure
      setTransactions(original)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading YieldMetrics...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">₽ YieldMetrics</h1>
            </div>
            <button
              onClick={() => setIsFormOpen(true)}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 shadow-md"
            >
              <Plus className="w-5 h-5" />
              Add Transaction
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Grid */}
        <div className="mb-12 fade-in">
          <Dashboard transactions={transactions} assets={assets} />
        </div>

        {/* Transactions Section */}
        <div className="fade-in">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Transactions</h2>
            <p className="text-slate-600 text-sm mt-1">Manage all your investments and expenses</p>
          </div>
          <TransactionTable
            transactions={transactions}
            onDelete={handleDeleteTransaction}
            onUpdate={handleUpdateTransaction}
          />
        </div>
      </main>

      {/* Transaction Form Modal */}
      <TransactionForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onAdd={handleAddTransaction}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-slate-600 text-sm">
            <p>
              YieldMetrics © 2024. Built with React, Supabase, and Tailwind CSS.
            </p>
            <p className="mt-2">Demonstrating mastery of JavaScript fundamentals for production-grade finance applications.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
