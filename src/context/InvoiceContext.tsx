import React, { createContext, useContext, useReducer, ReactNode } from 'react';

// Define types
export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  price: number;
}

export interface CompanyInfo {
  name: string;
  address: string;
  email: string;
  phone: string;
}

export interface ClientInfo {
  name: string;
  address: string;
  email: string;
  phone: string;
}

export interface InvoiceData {
  companyInfo: CompanyInfo;
  clientInfo: ClientInfo;
  items: InvoiceItem[];
  taxRate: number;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  notes: string;
}

export interface InvoiceContextType {
  state: InvoiceData;
  dispatch: React.Dispatch<Action>;
}

// Define action types
export type Action =
  | { type: 'SET_COMPANY_INFO'; payload: Partial<CompanyInfo> }
  | { type: 'SET_CLIENT_INFO'; payload: Partial<ClientInfo> }
  | { type: 'ADD_ITEM' }
  | { type: 'UPDATE_ITEM'; payload: { id: string; field: keyof InvoiceItem; value: string | number } }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'SET_TAX_RATE'; payload: number }
  | { type: 'SET_INVOICE_NUMBER'; payload: string }
  | { type: 'SET_INVOICE_DATE'; payload: string }
  | { type: 'SET_DUE_DATE'; payload: string }
  | { type: 'SET_NOTES'; payload: string };

// Initial state
const initialInvoiceData: InvoiceData = {
  companyInfo: {
    name: 'Your Company Name',
    address: '123 Business Street, City, Country',
    email: 'info@yourcompany.com',
    phone: '+1 (123) 456-7890'
  },
  clientInfo: {
    name: 'Client Name',
    address: '456 Client Street, City, Country',
    email: 'client@example.com',
    phone: '+1 (987) 654-3210'
  },
  items: [
    { id: '1', description: 'Service/Product 1', quantity: 1, price: 100 }
  ],
  taxRate: 10,
  invoiceNumber: 'INV-001',
  invoiceDate: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  notes: 'Thank you for your business!'
};

// Reducer function
const invoiceReducer = (state: InvoiceData, action: Action): InvoiceData => {
  switch (action.type) {
    case 'SET_COMPANY_INFO':
      return {
        ...state,
        companyInfo: { ...state.companyInfo, ...action.payload }
      };
    
    case 'SET_CLIENT_INFO':
      return {
        ...state,
        clientInfo: { ...state.clientInfo, ...action.payload }
      };
    
    case 'ADD_ITEM':
      const newItem: InvoiceItem = {
        id: Date.now().toString(),
        description: '',
        quantity: 1,
        price: 0
      };
      return {
        ...state,
        items: [...state.items, newItem]
      };
    
    case 'UPDATE_ITEM':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, [action.payload.field]: action.payload.value }
            : item
        )
      };
    
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };
    
    case 'SET_TAX_RATE':
      return {
        ...state,
        taxRate: action.payload
      };
    
    case 'SET_INVOICE_NUMBER':
      return {
        ...state,
        invoiceNumber: action.payload
      };
    
    case 'SET_INVOICE_DATE':
      return {
        ...state,
        invoiceDate: action.payload
      };
    
    case 'SET_DUE_DATE':
      return {
        ...state,
        dueDate: action.payload
      };
    
    case 'SET_NOTES':
      return {
        ...state,
        notes: action.payload
      };
    
    default:
      return state;
  }
};

// Create context
const InvoiceContext = createContext<InvoiceContextType | undefined>(undefined);

// Provider component
export const InvoiceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(invoiceReducer, initialInvoiceData);
  
  return (
    <InvoiceContext.Provider value={{ state, dispatch }}>
      {children}
    </InvoiceContext.Provider>
  );
};

// Custom hook to use the context
export const useInvoice = () => {
  const context = useContext(InvoiceContext);
  if (!context) {
    throw new Error('useInvoice must be used within an InvoiceProvider');
  }
  return context;
};