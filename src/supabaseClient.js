import { createClient } from '@supabase/supabase-js'

/**
 * Supabase Client Initialization
 * Demonstrates production best practice: pulling credentials from .env variables
 * NOT hardcoding localhost URLs - fully dynamic for remote IP addresses
 */

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase credentials. Check your .env file.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

/**
 * Fetch all transactions
 */
export const fetchTransactions = async () => {
  try {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching transactions:', error.message)
    return []
  }
}

/**
 * Add new transaction
 */
export const addTransaction = async (transaction) => {
  try {
    const { data, error } = await supabase
      .from('transactions')
      .insert([transaction])
      .select()
    
    if (error) throw error
    return data[0] || null
  } catch (error) {
    console.error('Error adding transaction:', error.message)
    return null
  }
}

/**
 * Update transaction
 */
export const updateTransaction = async (id, updates) => {
  try {
    const { data, error } = await supabase
      .from('transactions')
      .update(updates)
      .eq('id', id)
      .select()
    
    if (error) throw error
    return data[0] || null
  } catch (error) {
    console.error('Error updating transaction:', error.message)
    return null
  }
}

/**
 * Delete transaction
 */
export const deleteTransaction = async (id) => {
  try {
    const { error } = await supabase
      .from('transactions')
      .delete()
      .eq('id', id)
    
    if (error) throw error
    return true
  } catch (error) {
    console.error('Error deleting transaction:', error.message)
    return false
  }
}
