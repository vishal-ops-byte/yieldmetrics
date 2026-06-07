import React, { useState } from 'react'
import { Trash2, Edit2 } from 'lucide-react'
import { formatCurrency } from './currencyConfig'

const TransactionTable = ({ transactions, onDelete, onUpdate }) => {
  const [optimisticDeletes, setOptimisticDeletes] = useState(new Set())
  const [editingId, setEditingId] = useState(null)
  const [editFormData, setEditFormData] = useState(null)

  /**
   * OPTIMISTIC UI UPDATE - Delete without waiting for API
   * This demonstrates frontend-first thinking for snappy UX
   */
  const handleDelete = (id) => {
    // Immediately update UI state before API call
    setOptimisticDeletes(prev => new Set([...prev, id]))

    // Call API in background
    onDelete(id).finally(() => {
      // Remove from optimistic state if delete was successful
      setOptimisticDeletes(prev => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    })
  }

  /**
   * Handle edit button click
   */
  const handleEditClick = (transaction) => {
    setEditingId(transaction.id)
    setEditFormData(transaction)
  }

  /**
   * Handle edit save with optimistic update
   */
  const handleEditSave = (id) => {
    if (editFormData && editFormData.description && editFormData.amount > 0) {
      onUpdate(id, {
        description: editFormData.description,
        amount: parseFloat(editFormData.amount),
        category: editFormData.category,
      }).then(() => {
        setEditingId(null)
        setEditFormData(null)
      })
    }
  }



  /**
   * Format date
   */
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    } catch {
      return dateString
    }
  }

  /**
   * Get type badge styling using conditional logic
   */
  const getTypeBadge = (type) => {
    const styles = {
      expense: 'bg-red-50 text-red-700 border border-red-200',
      investment: 'bg-green-50 text-green-700 border border-green-200',
    }
    return styles[type] || 'bg-slate-50 text-slate-700 border border-slate-200'
  }

  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 border border-slate-100 text-center">
        <p className="text-slate-600 text-lg">No transactions yet. Add one to get started!</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md border border-slate-100 overflow-hidden">
      {/* Table Header */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Description</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Category</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">Amount</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Type</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Date</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {transactions.map((transaction) => {
              // Skip if optimistically deleted
              if (optimisticDeletes.has(transaction.id)) {
                return null
              }

              const isEditing = editingId === transaction.id

              return (
                <tr
                  key={transaction.id}
                  className={`border-b border-slate-100 hover:bg-slate-50 transition-colors duration-150 ${
                    isEditing ? 'bg-blue-50' : ''
                  }`}
                >
                  {/* Description */}
                  <td className="px-6 py-4">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editFormData.description}
                        onChange={(e) =>
                          setEditFormData(prev => ({
                            ...prev,
                            description: e.target.value,
                          }))
                        }
                        className="w-full px-2 py-1 border border-blue-300 rounded text-sm"
                      />
                    ) : (
                      <p className="text-slate-900 font-medium">{transaction.description}</p>
                    )}
                  </td>

                  {/* Category */}
                  <td className="px-6 py-4">
                    {isEditing ? (
                      <select
                        value={editFormData.category}
                        onChange={(e) =>
                          setEditFormData(prev => ({
                            ...prev,
                            category: e.target.value,
                          }))
                        }
                        className="w-full px-2 py-1 border border-blue-300 rounded text-sm"
                      >
                        <option>{transaction.category}</option>
                      </select>
                    ) : (
                      <span className="text-sm text-slate-600">{transaction.category}</span>
                    )}
                  </td>

                  {/* Amount */}
                  <td className="px-6 py-4 text-right">
                    {isEditing ? (
                      <input
                        type="number"
                        value={editFormData.amount}
                        onChange={(e) =>
                          setEditFormData(prev => ({
                            ...prev,
                            amount: e.target.value,
                          }))
                        }
                        className="w-full px-2 py-1 border border-blue-300 rounded text-sm text-right"
                      />
                    ) : (
                      <p className="font-semibold text-slate-900">{formatCurrency(transaction.amount)}</p>
                    )}
                  </td>

                  {/* Type Badge */}
                  <td className="px-6 py-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getTypeBadge(transaction.type)}`}>
                      {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                    </span>
                  </td>

                  {/* Date */}
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {formatDate(transaction.date || transaction.created_at)}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      {isEditing ? (
                        <>
                          <button
                            onClick={() => handleEditSave(transaction.id)}
                            className="px-3 py-1 bg-green-600 text-white rounded text-xs font-medium hover:bg-green-700 transition-colors duration-150"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="px-3 py-1 bg-slate-300 text-slate-700 rounded text-xs font-medium hover:bg-slate-400 transition-colors duration-150"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => handleEditClick(transaction)}
                            className="inline-flex items-center justify-center p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all duration-200 hover:-translate-y-0.5"
                            title="Edit transaction"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(transaction.id)}
                            className="inline-flex items-center justify-center p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 hover:-translate-y-0.5"
                            title="Delete transaction"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Summary Footer */}
      <div className="bg-slate-50 px-6 py-4 border-t border-slate-200">
        <div className="grid grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-slate-600 mb-1">Total Transactions</p>
            <p className="text-lg font-bold text-slate-900">{transactions.length}</p>
          </div>
          <div>
            <p className="text-xs text-slate-600 mb-1">Total Expenses</p>
            <p className="text-lg font-bold text-slate-900">
              {formatCurrency(transactions.filter(tx => tx.type === 'expense').reduce((sum, tx) => sum + (tx.amount || 0), 0))}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-600 mb-1">Total Investments</p>
            <p className="text-lg font-bold text-slate-900">
              {formatCurrency(transactions.filter(tx => tx.type === 'investment').reduce((sum, tx) => sum + (tx.amount || 0), 0))}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-600 mb-1">Average Transaction</p>
            <p className="text-lg font-bold text-slate-900">
              {formatCurrency(
                transactions.length > 0
                  ? transactions.reduce((sum, tx) => sum + (tx.amount || 0), 0) / transactions.length
                  : 0
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TransactionTable
