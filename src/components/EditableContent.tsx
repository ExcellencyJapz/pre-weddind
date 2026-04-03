import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Edit2, Save, X } from 'lucide-react';

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  title: string;
  initialData: any;
  fields: { key: string; label: string; type: 'text' | 'textarea' | 'url' | 'array' }[];
}

export function EditModal({ isOpen, onClose, onSave, title, initialData, fields }: EditModalProps) {
  const [formData, setFormData] = useState(initialData);

  useEffect(() => {
    if (isOpen) {
      setFormData(initialData);
    }
  }, [isOpen, initialData]);

  const handleChange = (key: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [key]: value }));
  };

  const handleArrayChange = (key: string, index: number, value: string) => {
    const newArray = [...formData[key]];
    newArray[index] = value;
    setFormData((prev: any) => ({ ...prev, [key]: newArray }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="p-6 border-b flex justify-between items-center">
              <h3 className="text-xl font-serif text-[#5c4033]">{title}</h3>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {fields.map((field) => (
                <div key={field.key}>
                  <label className="block text-sm font-medium text-[#5c4033] mb-2">{field.label}</label>
                  {field.type === 'textarea' ? (
                    <textarea
                      value={formData[field.key]}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#d4a373] outline-none min-h-[100px]"
                    />
                  ) : field.type === 'array' ? (
                    <div className="space-y-2">
                      {formData[field.key].map((item: string, idx: number) => (
                        <input
                          key={idx}
                          type="text"
                          value={item}
                          onChange={(e) => handleArrayChange(field.key, idx, e.target.value)}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#d4a373] outline-none"
                        />
                      ))}
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={formData[field.key]}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#d4a373] outline-none"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="p-6 border-t bg-gray-50 flex justify-end gap-3">
              <button
                onClick={onClose}
                className="px-6 py-2 rounded-xl text-gray-600 hover:bg-gray-200 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => onSave(formData)}
                className="px-6 py-2 rounded-xl bg-[#d4a373] text-white hover:bg-[#c39262] transition-all flex items-center gap-2"
              >
                <Save size={18} /> Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface EditableWrapperProps {
  isAdmin: boolean;
  onEdit: () => void;
  children: React.ReactNode;
}

export function EditableWrapper({ isAdmin, onEdit, children }: EditableWrapperProps) {
  return (
    <div className="relative group">
      {children}
      {isAdmin && (
        <button
          onClick={onEdit}
          className="absolute top-4 right-4 z-20 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all text-[#d4a373] hover:scale-110"
          title="Edit Section"
        >
          <Edit2 size={18} />
        </button>
      )}
    </div>
  );
}
