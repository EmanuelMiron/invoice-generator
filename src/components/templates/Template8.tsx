import React from 'react';
import { InvoiceData } from '../../context/InvoiceContext';
import { useInvoiceCalculations } from '../../hooks/useInvoiceCalculations';

interface TemplateProps {
  invoiceData: InvoiceData;
}

const Template8: React.FC<TemplateProps> = ({ invoiceData }) => {
  const calculations = useInvoiceCalculations(invoiceData.items, invoiceData.taxRate);

  return (
    <div className="bg-white p-10 rounded-lg shadow-xl max-w-4xl mx-auto border border-gray-200">
      {/* Header with company branding */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
        <div>
          <div className="border-l-4 border-blue-600 pl-4">
            <h1 className="text-3xl font-bold text-gray-900">INVOICE</h1>
            <p className="text-gray-600 mt-1">Official Document</p>
          </div>
          <p className="text-gray-700 mt-3">#{invoiceData.invoiceNumber}</p>
        </div>
        <div className="text-right mt-4 md:mt-0">
          <p className="text-2xl font-bold text-blue-700">{invoiceData.companyInfo.name}</p>
          <p className="text-gray-600 whitespace-pre-line mt-1">{invoiceData.companyInfo.address}</p>
          <p className="text-gray-600">{invoiceData.companyInfo.email}</p>
          <p className="text-gray-600">{invoiceData.companyInfo.phone}</p>
        </div>
      </div>

      {/* Client Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-gray-50 p-5 rounded-lg">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">BILL TO</h2>
          <p className="text-gray-800 font-medium">{invoiceData.clientInfo.name}</p>
          <p className="text-gray-600 whitespace-pre-line mt-1">{invoiceData.clientInfo.address}</p>
          <p className="text-gray-600 mt-1">{invoiceData.clientInfo.email}</p>
          <p className="text-gray-600">{invoiceData.clientInfo.phone}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="border border-gray-300 p-4 rounded">
            <p className="text-gray-600 text-sm">INVOICE DATE</p>
            <p className="font-medium mt-1">{invoiceData.invoiceDate}</p>
          </div>
          <div className="border border-gray-300 p-4 rounded">
            <p className="text-gray-600 text-sm">DUE DATE</p>
            <p className="font-medium mt-1">{invoiceData.dueDate}</p>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-10">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="text-left py-3 px-4 font-semibold text-gray-700 border border-gray-300">DESCRIPTION</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700 border border-gray-300">QUANTITY</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700 border border-gray-300">UNIT PRICE</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700 border border-gray-300">TOTAL</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map((item) => (
              <tr key={item.id}>
                <td className="py-3 px-4 text-gray-700 border border-gray-300">{item.description}</td>
                <td className="py-3 px-4 text-right text-gray-700 border border-gray-300">{item.quantity}</td>
                <td className="py-3 px-4 text-right text-gray-700 border border-gray-300">${item.price.toFixed(2)}</td>
                <td className="py-3 px-4 text-right text-gray-700 font-medium border border-gray-300">${(item.quantity * item.price).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="ml-auto w-full md:w-1/3">
        <div className="space-y-3 bg-gray-50 p-5 rounded">
          <div className="flex justify-between">
            <span className="text-gray-600">SUBTOTAL</span>
            <span className="font-medium">${calculations.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">TAX ({invoiceData.taxRate}%)</span>
            <span className="font-medium">${calculations.taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between pt-3 border-t border-gray-300">
            <span className="text-lg font-bold text-gray-800">TOTAL</span>
            <span className="text-lg font-bold text-blue-700">${calculations.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoiceData.notes && (
        <div className="mt-12 pt-6 border-t border-gray-300">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">NOTES / TERMS</h3>
          <p className="text-gray-600 whitespace-pre-line">{invoiceData.notes}</p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-12 pt-6 border-t border-gray-300">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-600 text-sm">This is a computer generated invoice</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Thank you for your business!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Template8;