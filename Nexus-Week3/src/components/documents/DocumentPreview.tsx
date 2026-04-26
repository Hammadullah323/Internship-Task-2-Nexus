import React, { useState } from 'react';
import { FileText, Download, Share2, X, CheckCircle, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { SignaturePad } from './SignaturePad';

interface DocumentPreviewProps {
  document: any;
  onClose: () => void;
  onSignComplete: (docId: number) => void;
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({ document, onClose, onSignComplete }) => {
  const [showSignaturePad, setShowSignaturePad] = useState(false);
  const [isSigned, setIsSigned] = useState(document.status === 'Signed');

  const handleSign = () => {
    setIsSigned(true);
    setShowSignaturePad(false);
    onSignComplete(document.id);
  };

  return (
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4 sm:p-6">
      <div className="bg-white w-full max-w-4xl h-full max-h-[90vh] rounded-xl shadow-2xl flex flex-col animate-slide-in overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-100 text-primary-600 rounded-lg">
              <FileText size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">{document.name}</h2>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>{document.size}</span> • <span>Modified {document.lastModified}</span>
                <Badge variant={document.status === 'Signed' ? 'success' : document.status === 'Draft' ? 'gray' : 'primary'} size="sm">
                  {isSigned ? 'Signed' : document.status}
                </Badge>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" aria-label="Download"><Download size={18} /></Button>
            <Button variant="ghost" size="sm" aria-label="Share"><Share2 size={18} /></Button>
            <div className="w-px h-6 bg-gray-300 mx-1"></div>
            <button onClick={onClose} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 bg-gray-100 flex justify-center">
          {/* Mock PDF Document Page */}
          <div className="w-full max-w-2xl bg-white shadow-md p-10 min-h-[800px] flex flex-col relative">
            <div className="text-center mb-10 border-b pb-4">
              <h1 className="text-2xl font-serif font-bold text-gray-900 uppercase">CONFIDENTIAL AGREEMENT</h1>
              <p className="text-gray-500 mt-2">Document ID: NEX-{document.id}84729</p>
            </div>
            
            <div className="space-y-6 text-gray-800 font-serif text-sm leading-relaxed flex-1">
              <p>This Agreement is entered into on {document.lastModified}, between the parties to mutually agree on the terms of investment and collaboration as outlined in the clauses below.</p>
              
              <h3 className="font-bold text-gray-900">1. Term and Scope</h3>
              <p>The scope of this agreement covers the intellectual property and financial obligations of both entities. This document serves as a legally binding contract under the jurisdiction of the specified state laws.</p>
              
              <h3 className="font-bold text-gray-900">2. Financial Commitments</h3>
              <p>The investor agrees to provide the funding amount specified in the Term Sheet prior to the execution of this document. The startup agrees to allocate the funds towards product development, marketing, and operational expenses as detailed in the attached business plan.</p>
              
              <div className="bg-gray-50 p-4 border-l-4 border-primary-500 my-6">
                <p className="italic text-gray-600 text-xs">This is a mock document preview. In a production environment, this would render a real PDF using a library like react-pdf or an iframe.</p>
              </div>
            </div>

            {/* Signature Area */}
            <div className="mt-12 pt-8 border-t-2 border-gray-200 flex justify-between items-end">
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Authorized Signatory</p>
                {isSigned ? (
                  <div className="flex flex-col items-center">
                    <div className="font-serif text-3xl text-primary-700 -rotate-3 mb-1">Signed Electronically</div>
                    <div className="flex items-center text-xs text-success-600 font-mono bg-success-50 px-2 py-1 rounded">
                      <ShieldCheck size={12} className="mr-1" />
                      Verified: {new Date().toISOString().split('T')[0]}
                    </div>
                  </div>
                ) : (
                  showSignaturePad ? (
                    <SignaturePad onSign={handleSign} onCancel={() => setShowSignaturePad(false)} />
                  ) : (
                    <Button 
                      variant="outline" 
                      className="border-dashed border-2 border-primary-300 text-primary-600 hover:bg-primary-50"
                      onClick={() => setShowSignaturePad(true)}
                    >
                      Click here to sign
                    </Button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
