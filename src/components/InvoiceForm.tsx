import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useInvoice } from '../context/InvoiceContext';
import InvoiceItem from './InvoiceItem';

interface FormInputs {
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  companyName: string;
  companyAddress: string;
  companyEmail: string;
  companyPhone: string;
  clientName: string;
  clientAddress: string;
  clientEmail: string;
  clientPhone: string;
  taxRate: number;
  notes: string;
}

const InvoiceForm: React.FC = () => {
  const { state, dispatch } = useInvoice();
  
  const { control, handleSubmit, formState: { errors } } = useForm<FormInputs>({
    defaultValues: {
      invoiceNumber: state.invoiceNumber,
      invoiceDate: state.invoiceDate,
      dueDate: state.dueDate,
      companyName: state.companyInfo.name,
      companyAddress: state.companyInfo.address,
      companyEmail: state.companyInfo.email,
      companyPhone: state.companyInfo.phone,
      clientName: state.clientInfo.name,
      clientAddress: state.clientInfo.address,
      clientEmail: state.clientInfo.email,
      clientPhone: state.clientInfo.phone,
      taxRate: state.taxRate,
      notes: state.notes
    }
  });

  const onSubmit = (data: FormInputs) => {
    console.log('Form submitted:', data);
    // In a real app, you might want to do something with the validated data
  };

  const handleCompanyInfoChange = (field: string, value: string) => {
    dispatch({
      type: 'SET_COMPANY_INFO',
      payload: { [field]: value }
    });
  };

  const handleClientInfoChange = (field: string, value: string) => {
    dispatch({
      type: 'SET_CLIENT_INFO',
      payload: { [field]: value }
    });
  };

  const handleAddItem = () => {
    dispatch({ type: 'ADD_ITEM' });
  };

  const handleRemoveItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const handleTaxRateChange = (value: number) => {
    dispatch({ type: 'SET_TAX_RATE', payload: value });
  };

  const handleInvoiceNumberChange = (value: string) => {
    dispatch({ type: 'SET_INVOICE_NUMBER', payload: value });
  };

  const handleInvoiceDateChange = (value: string) => {
    dispatch({ type: 'SET_INVOICE_DATE', payload: value });
  };

  const handleDueDateChange = (value: string) => {
    dispatch({ type: 'SET_DUE_DATE', payload: value });
  };

  const handleNotesChange = (value: string) => {
    dispatch({ type: 'SET_NOTES', payload: value });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Invoice Generator</h2>
      
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Invoice Header */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Invoice Number</label>
            <Controller
              name="invoiceNumber"
              control={control}
              rules={{ required: "Invoice number is required" }}
              render={({ field }) => (
                <input
                  {...field}
                  value={state.invoiceNumber}
                  onChange={(e) => {
                    field.onChange(e);
                    handleInvoiceNumberChange(e.target.value);
                  }}
                  className={`w-full px-3 py-2 border ${errors.invoiceNumber ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              )}
            />
            {errors.invoiceNumber && <p className="text-red-500 text-xs mt-1">{errors.invoiceNumber.message}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Invoice Date</label>
            <Controller
              name="invoiceDate"
              control={control}
              rules={{ required: "Invoice date is required" }}
              render={({ field }) => (
                <input
                  {...field}
                  type="date"
                  value={state.invoiceDate}
                  onChange={(e) => {
                    field.onChange(e);
                    handleInvoiceDateChange(e.target.value);
                  }}
                  className={`w-full px-3 py-2 border ${errors.invoiceDate ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              )}
            />
            {errors.invoiceDate && <p className="text-red-500 text-xs mt-1">{errors.invoiceDate.message}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
            <Controller
              name="dueDate"
              control={control}
              rules={{ required: "Due date is required" }}
              render={({ field }) => (
                <input
                  {...field}
                  type="date"
                  value={state.dueDate}
                  onChange={(e) => {
                    field.onChange(e);
                    handleDueDateChange(e.target.value);
                  }}
                  className={`w-full px-3 py-2 border ${errors.dueDate ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              )}
            />
            {errors.dueDate && <p className="text-red-500 text-xs mt-1">{errors.dueDate.message}</p>}
          </div>
        </div>
        
        {/* Company and Client Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-700">From (Your Company)</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                <Controller
                  name="companyName"
                  control={control}
                  rules={{ required: "Company name is required" }}
                  render={({ field }) => (
                    <input
                      {...field}
                      value={state.companyInfo.name}
                      onChange={(e) => {
                        field.onChange(e);
                        handleCompanyInfoChange('name', e.target.value);
                      }}
                      className={`w-full px-3 py-2 border ${errors.companyName ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                  )}
                />
                {errors.companyName && <p className="text-red-500 text-xs mt-1">{errors.companyName.message}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <Controller
                  name="companyAddress"
                  control={control}
                  rules={{ required: "Company address is required" }}
                  render={({ field }) => (
                    <textarea
                      {...field}
                      value={state.companyInfo.address}
                      onChange={(e) => {
                        field.onChange(e);
                        handleCompanyInfoChange('address', e.target.value);
                      }}
                      className={`w-full px-3 py-2 border ${errors.companyAddress ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                      rows={2}
                    />
                  )}
                />
                {errors.companyAddress && <p className="text-red-500 text-xs mt-1">{errors.companyAddress.message}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <Controller
                  name="companyEmail"
                  control={control}
                  rules={{ 
                    required: "Company email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address"
                    }
                  }}
                  render={({ field }) => (
                    <input
                      {...field}
                      type="email"
                      value={state.companyInfo.email}
                      onChange={(e) => {
                        field.onChange(e);
                        handleCompanyInfoChange('email', e.target.value);
                      }}
                      className={`w-full px-3 py-2 border ${errors.companyEmail ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                  )}
                />
                {errors.companyEmail && <p className="text-red-500 text-xs mt-1">{errors.companyEmail.message}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <Controller
                  name="companyPhone"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      type="tel"
                      value={state.companyInfo.phone}
                      onChange={(e) => {
                        field.onChange(e);
                        handleCompanyInfoChange('phone', e.target.value);
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  )}
                />
              </div>
            </div>
          </div>
          
          {/* Client Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-700">Bill To (Client)</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Client Name</label>
                <Controller
                  name="clientName"
                  control={control}
                  rules={{ required: "Client name is required" }}
                  render={({ field }) => (
                    <input
                      {...field}
                      value={state.clientInfo.name}
                      onChange={(e) => {
                        field.onChange(e);
                        handleClientInfoChange('name', e.target.value);
                      }}
                      className={`w-full px-3 py-2 border ${errors.clientName ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                  )}
                />
                {errors.clientName && <p className="text-red-500 text-xs mt-1">{errors.clientName.message}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <Controller
                  name="clientAddress"
                  control={control}
                  rules={{ required: "Client address is required" }}
                  render={({ field }) => (
                    <textarea
                      {...field}
                      value={state.clientInfo.address}
                      onChange={(e) => {
                        field.onChange(e);
                        handleClientInfoChange('address', e.target.value);
                      }}
                      className={`w-full px-3 py-2 border ${errors.clientAddress ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                      rows={2}
                    />
                  )}
                />
                {errors.clientAddress && <p className="text-red-500 text-xs mt-1">{errors.clientAddress.message}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <Controller
                  name="clientEmail"
                  control={control}
                  rules={{ 
                    required: "Client email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address"
                    }
                  }}
                  render={({ field }) => (
                    <input
                      {...field}
                      type="email"
                      value={state.clientInfo.email}
                      onChange={(e) => {
                        field.onChange(e);
                        handleClientInfoChange('email', e.target.value);
                      }}
                      className={`w-full px-3 py-2 border ${errors.clientEmail ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                  )}
                />
                {errors.clientEmail && <p className="text-red-500 text-xs mt-1">{errors.clientEmail.message}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <Controller
                  name="clientPhone"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      type="tel"
                      value={state.clientInfo.phone}
                      onChange={(e) => {
                        field.onChange(e);
                        handleClientInfoChange('phone', e.target.value);
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  )}
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Invoice Items */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-700">Items</h3>
            <button
              type="button"
              onClick={handleAddItem}
              className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Add Item
            </button>
          </div>
          
          <div className="grid grid-cols-12 gap-2 mb-2 font-medium text-gray-700">
            <div className="col-span-5">Description</div>
            <div className="col-span-2">Quantity</div>
            <div className="col-span-2">Price</div>
            <div className="col-span-2">Total</div>
            <div className="col-span-1"></div>
          </div>
          
          {state.items.map((item, index) => (
            <InvoiceItem
              key={item.id}
              item={item}
              index={index}
              onRemove={handleRemoveItem}
            />
          ))}
        </div>
        
        {/* Tax and Notes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-700">Notes</h3>
            <Controller
              name="notes"
              control={control}
              render={({ field }) => (
                <textarea
                  {...field}
                  value={state.notes}
                  onChange={(e) => {
                    field.onChange(e);
                    handleNotesChange(e.target.value);
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={4}
                  placeholder="Additional notes or terms"
                />
              )}
            />
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-700">Tax</h3>
            <div className="flex items-center">
              <label className="block text-sm font-medium text-gray-700 mr-2">Tax Rate:</label>
              <Controller
                name="taxRate"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="number"
                    value={state.taxRate}
                    onChange={(e) => {
                      field.onChange(e);
                      handleTaxRateChange(parseFloat(e.target.value) || 0);
                    }}
                    className="w-20 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="0"
                    step="0.1"
                  />
                )}
              />
              <span className="ml-1">%</span>
            </div>
          </div>
        </div>
        
        <div className="mt-8">
          <button
            type="submit"
            className="px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            Validate Form
          </button>
        </div>
      </form>
    </div>
  );
};

export default InvoiceForm;