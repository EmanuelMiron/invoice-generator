import React from 'react';
import { InvoiceData } from '../../context/InvoiceContext';
import { useInvoiceCalculations } from '../../hooks/useInvoiceCalculations';

interface TemplateProps {
  invoiceData: InvoiceData;
}

const Template4: React.FC<TemplateProps> = ({ invoiceData }) => {
  const calculations = useInvoiceCalculations(invoiceData.items, invoiceData.taxRate);

  return (
    <div className="bg-gray-50 p-8 rounded-lg max-w-4xl mx-auto">
      {/* Header with colored bar */}
      <div className="bg-blue-700 text-white -mx-8 -mt-8 p-6 rounded-t-lg mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">INVOICE</h1>
            <p className="opacity-80">Invoice #: {invoiceData.invoiceNumber}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold">{invoiceData.companyInfo.name}</p>
          </div>
        </div>
      </div>

      {/* Company and Client Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-3">FROM</h2>
          <p className="text-gray-800 font-medium">{invoiceData.companyInfo.name}</p>
          <p className="text-gray-600 whitespace-pre-line mt-1">{invoiceData.companyInfo.address}</p>
          <p className="text-gray-600 mt-1">{invoiceData.companyInfo.email}</p>
          <p className="text-gray-600">{invoiceData.companyInfo.phone}</p>
        </div>
        
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-3">TO</h2>
          <p className="text-gray-800 font-medium">{invoiceData.clientInfo.name}</p>
          <p className="text-gray-600 whitespace-pre-line mt-1">{invoiceData.clientInfo.address}</p>
          <p className="text-gray-600 mt-1">{invoiceData.clientInfo.email}</p>
          <p className="text-gray-600">{invoiceData.clientInfo.phone}</p>
        </div>
      </div>

      {/* Dates */}
      <div className="bg-white p-4 rounded-lg shadow mb-8">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-gray-600 text-sm">INVOICE DATE</p>
            <p className="font-medium">{invoiceData.invoiceDate}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">DUE DATE</p>
            <p className="font-medium">{invoiceData.dueDate}</p>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="bg-white rounded-lg shadow mb-8 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">ITEM</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">QTY</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">RATE</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">AMOUNT</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map((item, index) => (
              <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="py-3 px-4 text-gray-700">{item.description}</td>
                <td className="py-3 px-4 text-right text-gray-700">{item.quantity}</td>
                <td className="py-3 px-4 text-right text-gray-700">${item.price.toFixed(2)}</td>
                <td className="py-3 px-4 text-right text-gray-700 font-medium">${(item.quantity * item.price).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="bg-white p-6 rounded-lg shadow ml-auto w-full md:w-1/2">
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">SUBTOTAL</span>
            <span className="font-medium">${calculations.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">TAX ({invoiceData.taxRate}%)</span>
            <span className="font-medium">${calculations.taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between pt-4 border-t border-gray-300">
            <span className="text-lg font-bold text-gray-800">TOTAL</span>
            <span className="text-lg font-bold text-blue-700">${calculations.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoiceData.notes && (
        <div className="bg-white p-6 rounded-lg shadow mt-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">NOTES</h3>
          <p className="text-gray-600 whitespace-pre-line">{invoiceData.notes}</p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-10 text-center text-gray-500 text-sm">
        <p>Thank you for your business!</p>
      </div>
    </div>
  );
};

export default Template4;