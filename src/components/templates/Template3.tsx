import React from 'react';
import { InvoiceData } from '../../context/InvoiceContext';
import { useInvoiceCalculations } from '../../hooks/useInvoiceCalculations';

interface TemplateProps {
  invoiceData: InvoiceData;
}

const Template3: React.FC<TemplateProps> = ({ invoiceData }) => {
  const calculations = useInvoiceCalculations(invoiceData.items, invoiceData.taxRate);

  return (
    <div className="bg-white p-10 rounded-lg max-w-4xl mx-auto font-sans">
      {/* Header */}
      <div className="flex flex-col items-center mb-10">
        <h1 className="text-4xl font-light text-gray-800 tracking-wider">INVOICE</h1>
        <div className="w-24 h-0.5 bg-gray-800 mt-4"></div>
        <p className="text-gray-600 mt-2">#{invoiceData.invoiceNumber}</p>
      </div>

      {/* Company and Client Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
        <div>
          <p className="text-gray-800 font-medium text-lg mb-2">{invoiceData.companyInfo.name}</p>
          <p className="text-gray-600 whitespace-pre-line mb-1">{invoiceData.companyInfo.address}</p>
          <p className="text-gray-600 mb-1">{invoiceData.companyInfo.email}</p>
          <p className="text-gray-600">{invoiceData.companyInfo.phone}</p>
        </div>
        
        <div className="md:text-right">
          <p className="text-gray-800 font-medium text-lg mb-2">{invoiceData.clientInfo.name}</p>
          <p className="text-gray-600 whitespace-pre-line mb-1">{invoiceData.clientInfo.address}</p>
          <p className="text-gray-600 mb-1">{invoiceData.clientInfo.email}</p>
          <p className="text-gray-600">{invoiceData.clientInfo.phone}</p>
        </div>
      </div>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-4 mb-12">
        <div>
          <p className="text-gray-600 text-sm">INVOICE DATE</p>
          <p className="font-medium">{invoiceData.invoiceDate}</p>
        </div>
        <div className="text-right">
          <p className="text-gray-600 text-sm">DUE DATE</p>
          <p className="font-medium">{invoiceData.dueDate}</p>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-12">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="text-left pb-3 font-normal text-gray-600">DESCRIPTION</th>
              <th className="text-right pb-3 font-normal text-gray-600">QTY</th>
              <th className="text-right pb-3 font-normal text-gray-600">PRICE</th>
              <th className="text-right pb-3 font-normal text-gray-600">TOTAL</th>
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
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">SUBTOTAL</span>
            <span className="font-medium">${calculations.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">TAX ({invoiceData.taxRate}%)</span>
            <span className="font-medium">${calculations.taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between pt-3 border-t border-gray-300">
            <span className="text-lg font-medium text-gray-800">TOTAL</span>
            <span className="text-lg font-medium text-gray-800">${calculations.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoiceData.notes && (
        <div className="mt-16 pt-8 border-t border-gray-300">
          <h3 className="text-gray-600 text-sm mb-2">NOTES</h3>
          <p className="text-gray-800 whitespace-pre-line">{invoiceData.notes}</p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-16 text-center">
        <p className="text-gray-500 text-sm">THANK YOU FOR YOUR BUSINESS</p>
      </div>
    </div>
  );
};

export default Template3;