import React from 'react';
import { InvoiceData } from '../../context/InvoiceContext';
import { useInvoiceCalculations } from '../../hooks/useInvoiceCalculations';

interface TemplateProps {
  invoiceData: InvoiceData;
}

const Template2: React.FC<TemplateProps> = ({ invoiceData }) => {
  const calculations = useInvoiceCalculations(invoiceData.items, invoiceData.taxRate);

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-lg shadow-xl max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div className="mb-4 md:mb-0">
          <div className="bg-blue-600 text-white px-4 py-2 rounded-lg inline-block">
            <h1 className="text-2xl font-bold">INVOICE</h1>
          </div>
          <p className="text-gray-600 mt-2">Invoice #: {invoiceData.invoiceNumber}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-600">{invoiceData.companyInfo.name}</p>
          <p className="text-gray-600 whitespace-pre-line mt-1">{invoiceData.companyInfo.address}</p>
          <p className="text-gray-600">{invoiceData.companyInfo.email}</p>
          <p className="text-gray-600">{invoiceData.companyInfo.phone}</p>
        </div>
      </div>

      {/* Client Info */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-3">Bill To:</h2>
            <p className="text-gray-800 font-medium">{invoiceData.clientInfo.name}</p>
            <p className="text-gray-600 whitespace-pre-line">{invoiceData.clientInfo.address}</p>
            <p className="text-gray-600">{invoiceData.clientInfo.email}</p>
            <p className="text-gray-600">{invoiceData.clientInfo.phone}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-3 rounded">
              <p className="text-gray-600 text-sm">Invoice Date</p>
              <p className="font-medium">{invoiceData.invoiceDate}</p>
            </div>
            <div className="bg-blue-50 p-3 rounded">
              <p className="text-gray-600 text-sm">Due Date</p>
              <p className="font-medium">{invoiceData.dueDate}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="bg-white rounded-lg shadow mb-8 overflow-hidden">
        <table className="w-full">
          <thead className="bg-blue-500 text-white">
            <tr>
              <th className="text-left py-3 px-4 font-semibold">Description</th>
              <th className="text-right py-3 px-4 font-semibold">Quantity</th>
              <th className="text-right py-3 px-4 font-semibold">Price</th>
              <th className="text-right py-3 px-4 font-semibold">Total</th>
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
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal:</span>
            <span className="font-medium">${calculations.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Tax ({invoiceData.taxRate}%):</span>
            <span className="font-medium">${calculations.taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between pt-3 border-t border-gray-300">
            <span className="text-lg font-bold text-gray-800">Total:</span>
            <span className="text-lg font-bold text-blue-600">${calculations.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoiceData.notes && (
        <div className="bg-white p-6 rounded-lg shadow mt-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Notes:</h3>
          <p className="text-gray-600 whitespace-pre-line">{invoiceData.notes}</p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-8 text-center text-gray-500 text-sm">
        <p>Thank you for your business!</p>
      </div>
    </div>
  );
};

export default Template2;