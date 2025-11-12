import { useMemo } from 'react';
import { InvoiceItem } from '../context/InvoiceContext';

interface CalculationResult {
  subtotal: number;
  taxAmount: number;
  total: number;
  itemTotals: number[];
}

export const useInvoiceCalculations = (
  items: InvoiceItem[],
  taxRate: number
): CalculationResult => {
  return useMemo(() => {
    // Calculate item totals
    const itemTotals = items.map(item => 
      parseFloat((item.quantity * item.price).toFixed(2))
    );
    
    // Calculate subtotal
    const subtotal = parseFloat(
      itemTotals.reduce((sum, total) => sum + total, 0).toFixed(2)
    );
    
    // Calculate tax amount
    const taxAmount = parseFloat((subtotal * (taxRate / 100)).toFixed(2));
    
    // Calculate total
    const total = parseFloat((subtotal + taxAmount).toFixed(2));
    
    return {
      subtotal,
      taxAmount,
      total,
      itemTotals
    };
  }, [items, taxRate]);
};