import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';

interface AddQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddQuestionModal: React.FC<AddQuestionModalProps> = ({ isOpen, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    text: '',
    optionA: '',
    optionB: '',
    optionC: '',
    optionD: '',
    correctOption: '0',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const questionData = {
      text: formData.text,
      options: [formData.optionA, formData.optionB, formData.optionC, formData.optionD] as [string, string, string, string],
      correctOptionIndex: parseInt(formData.correctOption),
    };

    const success = await api.submitQuestion(questionData);
    setLoading(false);
    
    if (success) {
      onClose();
    } else {
      alert("Failed to submit question. Check console.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ y: 20, scale: 0.95 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-vta-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-vta-black/50 hover:text-vta-black transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
            
            <h2 className="text-2xl font-bold mb-6 tracking-tightest">Add Question</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input required placeholder="Question Text" className="w-full border-b border-vta-black/20 py-2 focus:outline-none focus:border-vta-black transition-colors bg-transparent" value={formData.text} onChange={e => setFormData({...formData, text: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="Option A" className="w-full border-b border-vta-black/20 py-2 focus:outline-none focus:border-vta-black transition-colors bg-transparent" value={formData.optionA} onChange={e => setFormData({...formData, optionA: e.target.value})} />
                <input required placeholder="Option B" className="w-full border-b border-vta-black/20 py-2 focus:outline-none focus:border-vta-black transition-colors bg-transparent" value={formData.optionB} onChange={e => setFormData({...formData, optionB: e.target.value})} />
                <input required placeholder="Option C" className="w-full border-b border-vta-black/20 py-2 focus:outline-none focus:border-vta-black transition-colors bg-transparent" value={formData.optionC} onChange={e => setFormData({...formData, optionC: e.target.value})} />
                <input required placeholder="Option D" className="w-full border-b border-vta-black/20 py-2 focus:outline-none focus:border-vta-black transition-colors bg-transparent" value={formData.optionD} onChange={e => setFormData({...formData, optionD: e.target.value})} />
              </div>
              
              <div className="pt-4">
                <label className="block text-sm text-vta-black/60 mb-2 font-medium">Correct Option</label>
                <select 
                  className="w-full border-b border-vta-black/20 py-2 focus:outline-none focus:border-vta-black transition-colors bg-transparent"
                  value={formData.correctOption}
                  onChange={e => setFormData({...formData, correctOption: e.target.value})}
                >
                  <option value="0">Option A</option>
                  <option value="1">Option B</option>
                  <option value="2">Option C</option>
                  <option value="3">Option D</option>
                </select>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full mt-6 bg-vta-black text-vta-white py-4 rounded-xl font-medium tracking-wide hover:bg-vta-black/90 transition-colors flex justify-center items-center"
              >
                {loading ? 'Submitting...' : 'Commit to Database'}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddQuestionModal;
