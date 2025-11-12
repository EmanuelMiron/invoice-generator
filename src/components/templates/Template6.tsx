import React from 'react';
import { InvoiceData } from '../../context/InvoiceContext';
import { useInvoiceCalculations } from '../../hooks/useInvoiceCalculations';

interface TemplateProps {
  invoiceData: InvoiceData;
}

const Template6: React.FC<TemplateProps> = ({ invoiceData }) => {
  const calculations = useInvoiceCalculations(invoiceData.items, invoiceData.taxRate);

  return (
    <div className="bg-white p-10 rounded-lg shadow-lg max-w-4xl mx-auto font-serif">
      {/* Header with decorative elements */}
      <div className="text-center mb-12">
        <div className="relative inline-block">
          <h1 className="text-5xl font-light text-gray-800 tracking-widest">INVOICE</h1>
          <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
        </div>
        <p className="text-gray-600 mt-4">#{invoiceData.invoiceNumber}</p>
      </div>

      {/* Company and Client Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div>
          <div className="border-l-2 border-gray-800 pl-4">
            <p className="text-gray-800 font-medium text-xl mb-2">{invoiceData.companyInfo.name}</p>
            <p className="text-gray-600 whitespace-pre-line mb-1">{invoiceData.companyInfo.address}</p>
            <p className="text-gray-600 mb-1">{invoiceData.companyInfo.email}</p>
            <p className="text-gray-600">{invoiceData.companyInfo.phone}</p>
          </div>
        </div>
        
        <div className="md:text-right">
          <div className="border-r-2 border-gray-800 pr-4 inline-block">
            <p className="text-gray-800 font-medium text-xl mb-2">{invoiceData.clientInfo.name}</p>
            <p className="text-gray-600 whitespace-pre-line mb-1">{invoiceData.clientInfo.address}</p>
            <p className="text-gray-600 mb-1">{invoiceData.clientInfo.email}</p>
            <p className="text-gray-600">{invoiceData.clientInfo.phone}</p>
          </div>
        </div>
      </div>

      {/* Dates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="flex items-center">
          <div className="mr-4 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <p className="text-gray-600 text-sm">INVOICE DATE</p>
            <p className="font-medium">{invoiceData.invoiceDate}</p>
          </div>
        </div>
        <div className="flex items-center md:justify-end">
          <div className="mr-4 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <p className="text-gray-600 text-sm">DUE DATE</p>
            <p className="font-medium">{invoiceData.dueDate}</p>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-12">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b-2 border-gray-800">
              <th className="text-left pb-3 font-normal text-gray-700">DESCRIPTION</th>
              <th className="text-right pb-3 font-normal text-gray-700">QTY</th>
              <th className="text-right pb-3 font-normal text-gray-700">PRICE</th>
              <th className="text-right pb-3 font-normal text-gray-700">TOTAL</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map((item) => (
              <tr key={item.id} className="border-b border-gray-200">
                <td className="py-4 text-gray-800">{item.description}</td>
                <td className="py-4 text-right text-gray-800">{item.quantity}</td>
                <td className="py-4 text-right text-gray-800">${item.price.toFixed(2)}</td>
                <td className="py-4 text-right text-gray-800 font-medium">${(item.quantity * item.price).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="ml-auto w-full md:w-1/3">
        <div className="space-y-4">
          <div className="flex justify-between">
            <span className="text-gray-600">SUBTOTAL</span>
            <span className="font-medium">${calculations.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">TAX ({invoiceData.taxRate}%)</span>
            <span className="font-medium">${calculations.taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between pt-4 border-t-2 border-gray-800">
            <span className="text-xl font-medium text-gray-800">TOTAL</span>
            <span className="text-xl font-medium text-gray-800">${calculations.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoiceData.notes && (
        <div className="mt-16 pt-8 border-t border-gray-300">
          <h3 className="text-gray-600 text-sm mb-3">NOTES</h3>
          <p className="text-gray-800 whitespace-pre-line italic">{invoiceData.notes}</p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-16 text-center">
        <div className="inline-block border-t-2 border-gray-800 pt-6">
          <p className="text-gray-600 text-sm">THANK YOU FOR YOUR BUSINESS</p>
        </div>
      </div>
    </div>
  );
};

export default Template6;