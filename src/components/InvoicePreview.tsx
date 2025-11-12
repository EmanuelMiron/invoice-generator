import React, { useState } from 'react';
import { useInvoice } from '../context/InvoiceContext';
import PDFGenerator from './PDFGenerator';
// Template components
import Template1 from './templates/Template1';
import Template2 from './templates/Template2';
import Template3 from './templates/Template3';
import Template4 from './templates/Template4';
import Template5 from './templates/Template5';
import Template6 from './templates/Template6';
import Template7 from './templates/Template7';
import Template8 from './templates/Template8';
import Template9 from './templates/Template9';

const InvoicePreview: React.FC = () => {
  const { state } = useInvoice();
  const [selectedTemplate, setSelectedTemplate] = useState('template1');

  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 'template1':
        return <Template1 invoiceData={state} />;
      case 'template2':
        return <Template2 invoiceData={state} />;
      case 'template3':
        return <Template3 invoiceData={state} />;
      case 'template4':
        return <Template4 invoiceData={state} />;
      case 'template5':
        return <Template5 invoiceData={state} />;
      case 'template6':
        return <Template6 invoiceData={state} />;
      case 'template7':
        return <Template7 invoiceData={state} />;
      case 'template8':
        return <Template8 invoiceData={state} />;
      case 'template9':
        return <Template9 invoiceData={state} />;
      default:
        return <Template1 invoiceData={state} />;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Invoice Preview</h2>
        <div className="flex flex-wrap gap-3">
          <PDFGenerator selectedTemplate={selectedTemplate} />
          <div className="flex items-center">
            <span className="text-gray-600 mr-2">Template:</span>
            <select
              value={selectedTemplate}
              onChange={(e) => setSelectedTemplate(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="template1">Classic</option>
              <option value="template2">Modern</option>
              <option value="template3">Minimal</option>
              <option value="template4">Corporate</option>
              <option value="template5">Creative</option>
              <option value="template6">Elegant</option>
              <option value="template7">Startup</option>
              <option value="template8">Professional</option>
              <option value="template9">Bold</option>
            </select>
          </div>
        </div>
      </div>
      
      <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 min-h-[500px]">
        {renderTemplate()}
      </div>
    </div>
  );
};

export default InvoicePreview;