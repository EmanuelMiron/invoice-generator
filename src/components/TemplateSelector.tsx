import React from 'react';

interface Template {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
}

interface TemplateSelectorProps {
  selectedTemplate: string;
  onSelectTemplate: (templateId: string) => void;
}

const templates: Template[] = [
  {
    id: 'template1',
    name: 'Classic',
    description: 'Clean and professional',
    thumbnail: 'bg-gradient-to-r from-blue-500 to-indigo-600'
  },
  {
    id: 'template2',
    name: 'Modern',
    description: 'Bold and contemporary',
    thumbnail: 'bg-gradient-to-r from-teal-500 to-green-600'
  },
  {
    id: 'template3',
    name: 'Minimal',
    description: 'Simple and elegant',
    thumbnail: 'bg-gradient-to-r from-gray-500 to-gray-700'
  },
  {
    id: 'template4',
    name: 'Corporate',
    description: 'Business-oriented',
    thumbnail: 'bg-gradient-to-r from-purple-500 to-pink-600'
  },
  {
    id: 'template5',
    name: 'Creative',
    description: 'Colorful and vibrant',
    thumbnail: 'bg-gradient-to-r from-yellow-500 to-red-600'
  },
  {
    id: 'template6',
    name: 'Elegant',
    description: 'Sophisticated design',
    thumbnail: 'bg-gradient-to-r from-indigo-500 to-purple-600'
  },
  {
    id: 'template7',
    name: 'Startup',
    description: 'Fresh and modern',
    thumbnail: 'bg-gradient-to-r from-green-500 to-teal-600'
  },
  {
    id: 'template8',
    name: 'Professional',
    description: 'Formal and polished',
    thumbnail: 'bg-gradient-to-r from-blue-600 to-cyan-600'
  },
  {
    id: 'template9',
    name: 'Bold',
    description: 'Striking and impactful',
    thumbnail: 'bg-gradient-to-r from-red-500 to-orange-600'
  }
];

const TemplateSelector: React.FC<TemplateSelectorProps> = ({ 
  selectedTemplate, 
  onSelectTemplate 
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Choose Template</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {templates.map((template) => (
          <div
            key={template.id}
            className={`border-2 rounded-lg p-3 cursor-pointer transition-all duration-200 ${
              selectedTemplate === template.id
                ? 'border-blue-500 ring-2 ring-blue-200'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => onSelectTemplate(template.id)}
          >
            <div className={`h-20 rounded-md mb-2 ${template.thumbnail}`}></div>
            <h3 className="font-semibold text-gray-800 text-sm">{template.name}</h3>
            <p className="text-xs text-gray-600 mt-1">{template.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;