import React from 'react';
import { InvoiceItem as InvoiceItemType } from '../context/InvoiceContext';
import { useInvoice } from '../context/InvoiceContext';

interface InvoiceItemProps {
  item: InvoiceItemType;
  index: number;
  onRemove: (id: string) => void;
}

const InvoiceItem: React.FC<InvoiceItemProps> = ({ item, index, onRemove }) => {
  const { dispatch } = useInvoice();

  const handleInputChange = (
    field: keyof InvoiceItemType,
    value: string | number
  ) => {
    dispatch({
      type: 'UPDATE_ITEM',
      payload: {
        id: item.id,
        field,
        value: typeof value === 'string' && (field === 'quantity' || field === 'price') 
          ? parseFloat(value) || 0 
          : value
      }
    });
  };

  return (
    <div className="grid grid-cols-12 gap-2 mb-2 items-center">
      <div className="col-span-5">
        <input
          type="text"
          value={item.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Item description"
        />
      </div>
      
      <div className="col-span-2">
        <input
          type="number"
          value={item.quantity}
          onChange={(e) => handleInputChange('quantity', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          min="0"
          step="1"
        />
      </div>
      
      <div className="col-span-2">
        <input
          type="number"
          value={item.price}
          onChange={(e) => handleInputChange('price', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          min="0"
          step="0.01"
        />
      </div>
      
      <div className="col-span-2">
        <div className="px-3 py-2 font-medium">
          ${(item.quantity * item.price).toFixed(2)}
        </div>
      </div>
      
      <div className="col-span-1">
        {index > 0 && (
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="text-red-500 hover:text-red-700 focus:outline-none"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default InvoiceItem;