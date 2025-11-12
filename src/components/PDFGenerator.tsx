import React, { useRef } from 'react';
import { useInvoice } from '../context/InvoiceContext';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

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

interface PDFGeneratorProps {
  selectedTemplate: string;
}

const PDFGenerator: React.FC<PDFGeneratorProps> = ({ selectedTemplate }) => {
  const { state } = useInvoice();
  const pdfRef = useRef<HTMLDivElement>(null);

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

  const generatePDF = async () => {
    if (!pdfRef.current) return;

    try {
      // Create a temporary element for PDF generation
      const tempElement = document.createElement('div');
      tempElement.style.position = 'absolute';
      tempElement.style.left = '-9999px';
      tempElement.style.width = '800px'; // Set a fixed width for consistent rendering
      tempElement.innerHTML = pdfRef.current.innerHTML;
      document.body.appendChild(tempElement);

      // Generate canvas from the element
      const canvas = await html2canvas(tempElement, {
        scale: 2, // Higher scale for better quality
        useCORS: true,
        logging: false
      });

      // Create PDF
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });

      // Add image to PDF
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      
      // Save PDF
      pdf.save(`invoice-${state.invoiceNumber}.pdf`);
      
      // Clean up
      document.body.removeChild(tempElement);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  return (
    <div className="mb-6">
      <button
        onClick={generatePDF}
        className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
        Download PDF
      </button>

      {/* Hidden element for PDF generation */}
      <div ref={pdfRef} className="hidden">
        <div className="p-8 bg-white">
          {renderTemplate()}
        </div>
      </div>
    </div>
  );
};

export default PDFGenerator;