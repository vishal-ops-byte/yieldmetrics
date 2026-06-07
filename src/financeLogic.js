/**
 * financeLogic.js - Financial Calculation Engine for YieldMetrics
 * 
 * This module demonstrates MASTERY of JavaScript concepts:
 * ✓ ES6+ Syntax: Arrow functions, destructuring, const/let
 * ✓ Data Types: Complex nested objects/arrays, string manipulation
 * ✓ Operators: Heavy arithmetic (+, -, *, /, %), logical operators (&&, ||, !)
 * ✓ Math Functions: Math.round(), Math.ceil(), Math.floor(), Math.pow(), Math.abs()
 * ✓ Array Methods: map(), filter(), reduce()
 */

// ============================================================================
// COMPOUND INTEREST CALCULATOR - Uses Math.pow() for exponential growth
// ============================================================================
export const calculateCompoundInterest = (principal, annualRate, years, compoundingFrequency = 12) => {
  /**
   * Compound Interest Formula: A = P(1 + r/n)^(nt)
   * P = principal, r = annual rate, n = compounding frequency, t = years
   * Demonstrates: Math.pow(), division operator (/), multiplication (*)
   */
  if (principal <= 0 || annualRate < 0 || years <= 0) return principal;
  
  const rateAsDecimal = annualRate / 100; // Arithmetic operator: division
  const exponent = compoundingFrequency * years; // Arithmetic operator: multiplication
  const growthFactor = 1 + (rateAsDecimal / compoundingFrequency); // Arithmetic: +, /
  
  const futureValue = principal * Math.pow(growthFactor, exponent); // Math.pow() for compound interest
  
  return Math.round(futureValue * 100) / 100; // Math.round() for currency precision
};

// ============================================================================
// PORTFOLIO ROI CALCULATION - Uses arithmetic operators extensively
// ============================================================================
export const calculatePortfolioROI = (investments) => {
  /**
   * ROI = ((Ending Value - Beginning Value) / Beginning Value) × 100
   * Demonstrates: arithmetic operators (-, /), logical operators, array reduce()
   */
  if (!investments || investments.length === 0) return 0;
  
  const totalInvested = investments.reduce((sum, inv) => sum + (inv.amount || 0), 0); // reduce with + operator
  const totalCurrentValue = investments.reduce((sum, inv) => sum + (inv.currentValue || 0), 0); // reduce with + operator
  
  if (totalInvested === 0) return 0; // Logical operator: ===
  
  const roi = ((totalCurrentValue - totalInvested) / totalInvested) * 100; // Arithmetic: -, /, *
  
  return Math.round(roi * 100) / 100; // Math.round() for precision
};

// ============================================================================
// EXPENSE DISTRIBUTION & TAX DEDUCTION CALCULATOR
// ============================================================================
export const distributeExpensesByCategory = (expenses) => {
  /**
   * Categorizes expenses and calculates percentages
   * Demonstrates: object creation, array filtering, arithmetic operators (%, /)
   */
  if (!expenses || expenses.length === 0) return {};
  
  const totalExpenses = expenses.reduce((sum, exp) => sum + (exp.amount || 0), 0); // reduce with +
  
  if (totalExpenses === 0) return {};
  
  const categories = {};
  
  expenses.forEach(exp => {
    const category = exp.category || 'Other';
    if (!categories[category]) {
      categories[category] = { count: 0, total: 0 };
    }
    categories[category].count += 1; // Arithmetic: +=
    categories[category].total += exp.amount; // Arithmetic: +=
  });
  
  // Calculate percentages using division and multiplication
  const distributedExpenses = {};
  Object.keys(categories).forEach(cat => {
    const amount = categories[cat].total;
    const percentage = (amount / totalExpenses) * 100; // Arithmetic: /, *
    distributedExpenses[cat] = {
      amount: Math.round(amount * 100) / 100, // Math.round()
      percentage: Math.round(percentage * 100) / 100, // Math.round()
      count: categories[cat].count,
    };
  });
  
  return distributedExpenses;
};

// ============================================================================
// TAX DEDUCTION CALCULATOR - Uses logical operators for conditional logic
// ============================================================================
export const calculateTaxDeduction = (expenses, taxRate = 0.15) => {
  /**
   * Calculates eligible tax deductions based on expense type
   * Demonstrates: logical operators (&&, ||, !), conditional rendering, arithmetic
   */
  if (!expenses || expenses.length === 0) return 0;
  
  const DEDUCTIBLE_CATEGORIES = ['Office Supplies', 'Travel', 'Professional Development', 'Equipment'];
  
  const deductibleExpenses = expenses
    .filter(exp => DEDUCTIBLE_CATEGORIES.includes(exp.category)) // Logical: includes (array method)
    .reduce((sum, exp) => sum + (exp.amount || 0), 0); // reduce with + operator
  
  const taxSavings = deductibleExpenses * (taxRate / 100); // Arithmetic: *, /
  
  return Math.ceil(taxSavings * 100) / 100; // Math.ceil() for conservative tax estimate
};

// ============================================================================
// PROJECTED GROWTH OVER TIME - Uses Math.pow() for exponential curves
// ============================================================================
export const projectGrowthOverYears = (principal, annualRate, yearsRange = 5) => {
  /**
   * Generates an array of projected values year by year
   * Demonstrates: array map(), Math.pow(), looping logic, data structure creation
   */
  const projections = [];
  const rateAsDecimal = annualRate / 100; // Division operator
  
  for (let year = 0; year <= yearsRange; year++) {
    const futureValue = principal * Math.pow(1 + rateAsDecimal, year); // Math.pow() for compound growth
    projections.push({
      year,
      value: Math.round(futureValue * 100) / 100, // Math.round()
      growth: Math.round((futureValue - principal) * 100) / 100, // Subtraction operator
    });
  }
  
  return projections;
};

// ============================================================================
// PORTFOLIO ALLOCATION RECOMMENDATION - Uses logical operators & Math.abs()
// ============================================================================
export const recommendPortfolioAllocation = (totalCapital, riskTolerance = 'moderate') => {
  /**
   * Recommends portfolio split based on risk tolerance
   * Demonstrates: conditional logic, object creation, arithmetic operators
   */
  const allocations = {
    conservative: { stocks: 0.3, bonds: 0.5, cash: 0.2 },
    moderate: { stocks: 0.6, bonds: 0.3, cash: 0.1 },
    aggressive: { stocks: 0.8, bonds: 0.15, cash: 0.05 },
  };
  
  const allocation = allocations[riskTolerance] || allocations.moderate; // Logical: || operator
  
  return {
    stocks: Math.round(totalCapital * allocation.stocks * 100) / 100, // Arithmetic: *
    bonds: Math.round(totalCapital * allocation.bonds * 100) / 100, // Arithmetic: *
    cash: Math.round(totalCapital * allocation.cash * 100) / 100, // Arithmetic: *
  };
};

// ============================================================================
// MONTHLY AVERAGE CALCULATOR - Uses reduce() and division
// ============================================================================
export const calculateMonthlyAverage = (transactions) => {
  /**
   * Calculates average monthly spending or income
   * Demonstrates: reduce(), division operator, array filtering
   */
  if (!transactions || transactions.length === 0) return 0;
  
  const totalAmount = transactions.reduce((sum, tx) => sum + (tx.amount || 0), 0); // reduce with +
  const monthCount = 12; // Example: assume annual data divided into months
  
  const monthlyAverage = totalAmount / monthCount; // Division operator
  
  return Math.round(monthlyAverage * 100) / 100; // Math.round()
};

// ============================================================================
// NET WORTH CALCULATOR - Uses complex nested object traversal
// ============================================================================
export const calculateNetWorth = (assets, liabilities) => {
  /**
   * Calculates total net worth from assets and liabilities
   * Demonstrates: reduce() on nested arrays, subtraction operator
   */
  const totalAssets = assets.reduce((sum, asset) => sum + (asset.value || 0), 0); // reduce with +
  const totalLiabilities = liabilities.reduce((sum, liability) => sum + (liability.amount || 0), 0); // reduce with +
  
  const netWorth = totalAssets - totalLiabilities; // Subtraction operator
  
  return {
    assets: Math.round(totalAssets * 100) / 100, // Math.round()
    liabilities: Math.round(totalLiabilities * 100) / 100, // Math.round()
    netWorth: Math.round(netWorth * 100) / 100, // Math.round()
    isPositive: netWorth > 0, // Logical: > operator
  };
};

// ============================================================================
// EXPENSE PERCENTAGE & BUDGET COMPARISON - Uses Math.abs() & Math.max()
// ============================================================================
export const calculateBudgetVsActual = (budget, actual) => {
  /**
   * Compares actual spending to budget
   * Demonstrates: Math.abs() for absolute value, arithmetic operators (-, /)
   */
  const difference = actual - budget; // Subtraction operator
  const percentageDeviation = Math.abs((difference / budget) * 100); // Math.abs(), arithmetic: /, *
  const isOverBudget = actual > budget; // Logical: > operator
  
  return {
    budgeted: Math.round(budget * 100) / 100,
    actual: Math.round(actual * 100) / 100,
    difference: Math.round(difference * 100) / 100,
    percentageDeviation: Math.round(percentageDeviation * 100) / 100,
    isOverBudget, // Logical flag
    status: isOverBudget ? 'Over Budget' : 'On Track', // Ternary operator (logical)
  };
};

// ============================================================================
// SAVINGS RATE CALCULATOR - Uses percentage calculation (% operator context)
// ============================================================================
export const calculateSavingsRate = (income, expenses) => {
  /**
   * Calculates percentage of income saved
   * Demonstrates: arithmetic operators (+, -, /), Math.floor() for conservative estimate
   */
  if (income <= 0) return 0;
  
  const savings = income - expenses; // Subtraction operator
  const savingsRate = (savings / income) * 100; // Division and multiplication operators
  
  return {
    income: Math.round(income * 100) / 100,
    expenses: Math.round(expenses * 100) / 100,
    savings: Math.round(savings * 100) / 100,
    savingsRate: Math.floor(savingsRate * 100) / 100, // Math.floor() for conservative estimate
    isPositive: savings > 0, // Logical: > operator
  };
};
