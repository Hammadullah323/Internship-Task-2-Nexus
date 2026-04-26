import React, { useRef, useState } from 'react';
import { Button } from '../ui/Button';
import { PenTool } from 'lucide-react';

interface SignaturePadProps {
  onSign: () => void;
  onCancel: () => void;
}

export const SignaturePad: React.FC<SignaturePadProps> = ({ onSign, onCancel }) => {
  const [signatureText, setSignatureText] = useState('');
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm w-full">
      <div className="flex items-center gap-2 mb-3 text-primary-700">
        <PenTool size={18} />
        <h4 className="font-semibold text-sm">E-Signature</h4>
      </div>
      
      <div className="mb-4">
        <p className="text-xs text-gray-500 mb-2">Type your full name to sign electronically</p>
        <input 
          type="text" 
          value={signatureText}
          onChange={(e) => setSignatureText(e.target.value)}
          placeholder="John Doe"
          className="w-full border-b-2 border-gray-300 focus:border-primary-500 outline-none px-2 py-1 text-2xl font-serif text-gray-800 bg-gray-50"
          style={{ fontFamily: "'Brush Script MT', 'Dancing Script', cursive, serif" }}
        />
      </div>
      
      <p className="text-[10px] text-gray-400 mb-4 leading-tight">
        By signing, I agree that this electronic signature is the legally binding equivalent to my handwritten signature.
      </p>
      
      <div className="flex justify-end gap-2">
        <Button variant="outline" size="sm" onClick={onCancel}>Cancel</Button>
        <Button 
          variant="primary" 
          size="sm" 
          onClick={onSign} 
          disabled={signatureText.trim().length < 3}
        >
          Sign Document
        </Button>
      </div>
    </div>
  );
};
