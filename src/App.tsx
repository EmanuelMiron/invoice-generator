import { InvoiceProvider } from "./context/InvoiceContext";
import InvoiceForm from "./components/InvoiceForm";
import InvoicePreview from "./components/InvoicePreview";

function App() {
  return (
    <InvoiceProvider>
      <div className="min-h-screen bg-gray-100 py-8">
        <div className="container mx-auto px-4">
          <header className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Invoice Generator</h1>
            <p className="text-gray-600">Create professional invoices in minutes</p>
          </header>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <InvoiceForm />
            </div>
            <div>
              <InvoicePreview />
            </div>
          </div>
        </div>
      </div>
    </InvoiceProvider>
  );
}

export default App;