import React from 'react';
import { InvoiceData } from '../../context/InvoiceContext';
import { useInvoiceCalculations } from '../../hooks/useInvoiceCalculations';

interface TemplateProps {
  invoiceData: InvoiceData;
}

const Template9: React.FC<TemplateProps> = ({ invoiceData }) => {
  const calculations = useInvoiceCalculations(invoiceData.items, invoiceData.taxRate);

  return (
    <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-xl max-w-4xl mx-auto text-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
        <div>
          <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 px-5 py-3 rounded-lg inline-block">
            <h1 className="text-3xl font-bold">INVOICE</h1>
          </div>
          <p className="text-gray-300 mt-2">#{invoiceData.invoiceNumber}</p>
        </div>
        <div className="text-right mt-4 md:mt-0">
          <p className="text-2xl font-bold text-amber-400">{invoiceData.companyInfo.name}</p>
          <p className="text-gray-300 whitespace-pre-line mt-1">{invoiceData.companyInfo.address}</p>
          <p className="text-gray-300">{invoiceData.companyInfo.email}</p>
          <p className="text-gray-300">{invoiceData.companyInfo.phone}</p>
        </div>
      </div>

      {/* Client Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-gray-800 p-5 rounded-lg">
          <h2 className="text-lg font-semibold text-amber-400 mb-3">BILL TO</h2>
          <p className="text-white font-medium">{invoiceData.clientInfo.name}</p>
          <p className="text-gray-300 whitespace-pre-line mt-1">{invoiceData.clientInfo.address}</p>
          <p className="text-gray-300 mt-1">{invoiceData.clientInfo.email}</p>
          <p className="text-gray-300">{invoiceData.clientInfo.phone}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-4 rounded-lg">
            <p className="text-gray-200 text-sm">INVOICE DATE</p>
            <p className="font-medium mt-1">{invoiceData.invoiceDate}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-600 to-pink-700 p-4 rounded-lg">
            <p className="text-gray-200 text-sm">DUE DATE</p>
            <p className="font-medium mt-1">{invoiceData.dueDate}</p>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-10 overflow-hidden rounded-lg">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-700 to-gray-800">
            <tr>
              <th className="text-left py-3 px-4 font-semibold">DESCRIPTION</th>
              <th className="text-right py-3 px-4 font-semibold">QTY</th>
              <th className="text-right py-3 px-4 font-semibold">PRICE</th>
              <th className="text-right py-3 px-4 font-semibold">TOTAL</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map((item, index) => (
              <tr key={item.id} className={index % 2 === 0 ? 'bg-gray-800' : 'bg-gray-700'}>
                <td className="py-3 px-4">{item.description}</td>
                <td className="py-3 px-4 text-right">{item.quantity}</td>
                <td className="py-3 px-4 text-right">${item.price.toFixed(2)}</td>
                <td className="py-3 px-4 text-right font-medium">${(item.quantity * item.price).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="ml-auto w-full md:w-1/2">
        <div className="space-y-4 bg-gradient-to-br from-gray-800 to-gray-900 p-5 rounded-lg">
          <div className="flex justify-between">
            <span className="text-gray-300">SUBTOTAL</span>
            <span className="font-medium">${calculations.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">TAX ({invoiceData.taxRate}%)</span>
            <span className="font-medium">${calculations.taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between pt-4 border-t border-gray-700">
            <span className="text-xl font-bold text-amber-400">TOTAL</span>
            <span className="text-xl font-bold text-amber-400">${calculations.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoiceData.notes && (
        <div className="mt-10 pt-6 border-t border-gray-800">
          <h3 className="text-lg font-semibold text-amber-400 mb-2">ADDITIONAL INFORMATION</h3>
          <p className="text-gray-300 whitespace-pre-line">{invoiceData.notes}</p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-12 pt-6 border-t border-gray-800 text-center">
        <p className="text-gray-400">Thank you for your business!</p>
        <div className="flex justify-center mt-4 space-x-2">
          <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
          <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
          <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Template9;