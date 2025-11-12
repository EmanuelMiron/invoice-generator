import React from 'react';
import { InvoiceData } from '../../context/InvoiceContext';
import { useInvoiceCalculations } from '../../hooks/useInvoiceCalculations';

interface TemplateProps {
  invoiceData: InvoiceData;
}

const Template7: React.FC<TemplateProps> = ({ invoiceData }) => {
  const calculations = useInvoiceCalculations(invoiceData.items, invoiceData.taxRate);

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-xl max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
        <div>
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-5 py-3 rounded-lg inline-block">
            <h1 className="text-2xl font-bold">INVOICE</h1>
          </div>
          <p className="text-gray-600 mt-2">#{invoiceData.invoiceNumber}</p>
        </div>
        <div className="text-right mt-4 md:mt-0">
          <p className="text-xl font-bold text-gray-800">{invoiceData.companyInfo.name}</p>
          <p className="text-gray-600 whitespace-pre-line mt-1">{invoiceData.companyInfo.address}</p>
          <p className="text-gray-600">{invoiceData.companyInfo.email}</p>
          <p className="text-gray-600">{invoiceData.companyInfo.phone}</p>
        </div>
      </div>

      {/* Client Info and Dates */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">BILL TO</h2>
          <p className="text-gray-800 font-medium">{invoiceData.clientInfo.name}</p>
          <p className="text-gray-600 whitespace-pre-line mt-1">{invoiceData.clientInfo.address}</p>
          <p className="text-gray-600 mt-1">{invoiceData.clientInfo.email}</p>
          <p className="text-gray-600">{invoiceData.clientInfo.phone}</p>
        </div>
        
        <div className="bg-gradient-to-br from-teal-500 to-green-500 text-white p-5 rounded-lg shadow">
          <p className="text-sm opacity-90">INVOICE DATE</p>
          <p className="text-2xl font-bold mt-2">{invoiceData.invoiceDate}</p>
        </div>
        
        <div className="bg-gradient-to-br from-amber-500 to-orange-500 text-white p-5 rounded-lg shadow">
          <p className="text-sm opacity-90">DUE DATE</p>
          <p className="text-2xl font-bold mt-2">{invoiceData.dueDate}</p>
        </div>
      </div>

      {/* Items Table */}
      <div className="bg-white rounded-lg shadow mb-8 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-700 to-gray-900 text-white">
            <tr>
              <th className="text-left py-3 px-4 font-semibold">ITEM DESCRIPTION</th>
              <th className="text-right py-3 px-4 font-semibold">QTY</th>
              <th className="text-right py-3 px-4 font-semibold">UNIT PRICE</th>
              <th className="text-right py-3 px-4 font-semibold">AMOUNT</th>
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
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white p-6 rounded-lg shadow ml-auto w-full md:w-1/2">
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="opacity-80">SUBTOTAL</span>
            <span className="font-medium">${calculations.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="opacity-80">TAX ({invoiceData.taxRate}%)</span>
            <span className="font-medium">${calculations.taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between pt-4 border-t border-gray-700">
            <span className="text-lg font-bold">TOTAL AMOUNT</span>
            <span className="text-lg font-bold">${calculations.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoiceData.notes && (
        <div className="bg-white p-6 rounded-lg shadow mt-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">SPECIAL NOTES</h3>
          <p className="text-gray-600 whitespace-pre-line">{invoiceData.notes}</p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-10 text-center">
        <p className="text-gray-600">Thank you for choosing us!</p>
        <div className="flex justify-center mt-4 space-x-2">
          <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
          <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Template7;