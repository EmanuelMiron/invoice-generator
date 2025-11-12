import React from 'react';
import { InvoiceData } from '../../context/InvoiceContext';
import { useInvoiceCalculations } from '../../hooks/useInvoiceCalculations';

interface TemplateProps {
  invoiceData: InvoiceData;
}

const Template1: React.FC<TemplateProps> = ({ invoiceData }) => {
  const calculations = useInvoiceCalculations(invoiceData.items, invoiceData.taxRate);

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">INVOICE</h1>
          <p className="text-gray-600 mt-1">#{invoiceData.invoiceNumber}</p>
        </div>
        <div className="text-right">
          <p className="text-gray-800 font-semibold">{invoiceData.companyInfo.name}</p>
          <p className="text-gray-600 whitespace-pre-line">{invoiceData.companyInfo.address}</p>
          <p className="text-gray-600">{invoiceData.companyInfo.email}</p>
          <p className="text-gray-600">{invoiceData.companyInfo.phone}</p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-300 my-6"></div>

      {/* Client Info */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Bill To:</h2>
          <p className="text-gray-800 font-medium">{invoiceData.clientInfo.name}</p>
          <p className="text-gray-600 whitespace-pre-line">{invoiceData.clientInfo.address}</p>
          <p className="text-gray-600">{invoiceData.clientInfo.email}</p>
          <p className="text-gray-600">{invoiceData.clientInfo.phone}</p>
        </div>
        <div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600">Invoice Date:</p>
              <p className="font-medium">{invoiceData.invoiceDate}</p>
            </div>
            <div>
              <p className="text-gray-600">Due Date:</p>
              <p className="font-medium">{invoiceData.dueDate}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-8">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Description</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">Quantity</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">Price</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">Total</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map((item, index) => (
              <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="py-3 px-4 text-gray-700">{item.description}</td>
                <td className="py-3 px-4 text-right text-gray-700">{item.quantity}</td>
                <td className="py-3 px-4 text-right text-gray-700">${item.price.toFixed(2)}</td>
                <td className="py-3 px-4 text-right text-gray-700">${(item.quantity * item.price).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="ml-auto w-full md:w-1/2">
        <div className="flex justify-between py-2">
          <span className="text-gray-600">Subtotal:</span>
          <span className="font-medium">${calculations.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between py-2">
          <span className="text-gray-600">Tax ({invoiceData.taxRate}%):</span>
          <span className="font-medium">${calculations.taxAmount.toFixed(2)}</span>
        </div>
        <div className="flex justify-between py-2 border-t border-gray-300 mt-2">
          <span className="text-lg font-bold text-gray-800">Total:</span>
          <span className="text-lg font-bold text-gray-800">${calculations.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Notes */}
      {invoiceData.notes && (
        <div className="mt-8 pt-6 border-t border-gray-300">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Notes:</h3>
          <p className="text-gray-600 whitespace-pre-line">{invoiceData.notes}</p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-12 pt-6 border-t border-gray-300 text-center">
        <p className="text-gray-600 text-sm">Thank you for your business!</p>
      </div>
    </div>
  );
};

export default Template1;