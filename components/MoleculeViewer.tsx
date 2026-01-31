import React, { useState, useEffect } from 'react';
import { InputType } from '../types';
import { RefreshCw, ImageOff, FlaskConical } from 'lucide-react';

interface MoleculeViewerProps {
  input: string;
  type: InputType;
  formula?: string;
  className?: string;
}

const MoleculeViewer: React.FC<MoleculeViewerProps> = ({ input, type, formula, className }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!input) {
      setImageUrl(null);
      return;
    }

    setLoading(true);
    setError(false);

    // Construct PubChem URL
    // Documentation: https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest
    let url = '';
    const encodedInput = encodeURIComponent(input);
    
    if (type === InputType.NAME) {
      url = `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodedInput}/PNG?record_type=2d&image_size=large`;
    } else {
      // For SMILES, usually needs post or careful encoding, but simple ones work via GET
      url = `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/smiles/${encodedInput}/PNG?record_type=2d&image_size=large`;
    }

    // Pre-fetch to check existence
    const img = new Image();
    img.src = url;
    img.onload = () => {
      setImageUrl(url);
      setLoading(false);
    };
    img.onerror = () => {
      setError(true);
      setLoading(false);
    };

  }, [input, type]);

  return (
    <div className={`flex flex-col items-center justify-center bg-white rounded-xl border border-slate-200 p-6 ${className}`}>
      <div className="w-full flex justify-between items-center mb-4">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Molecular Structure</h3>
        <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded">2D View</span>
      </div>
      
      <div className="relative w-full aspect-square max-w-[300px] flex items-center justify-center bg-slate-50 rounded-lg border border-slate-100 overflow-hidden mb-4">
        {loading && (
          <div className="animate-spin text-teal-600">
            <RefreshCw size={32} />
          </div>
        )}

        {!loading && error && (
          <div className="flex flex-col items-center text-slate-400 p-4 text-center">
            <ImageOff size={48} className="mb-2 opacity-50" />
            <p className="text-sm">Structure visualization unavailable for this input.</p>
          </div>
        )}

        {!loading && !error && imageUrl && (
          <img 
            src={imageUrl} 
            alt={`Structure of ${input}`} 
            className="w-full h-full object-contain mix-blend-multiply p-4"
          />
        )}
        
        {!loading && !error && !imageUrl && (
            <div className="text-slate-400 text-sm">Enter a compound to view structure</div>
        )}
      </div>

      {formula && (
        <div className="w-full bg-slate-50 rounded-lg p-3 flex items-center gap-3 border border-slate-100">
            <div className="bg-white p-1.5 rounded-md border border-slate-200 text-slate-500">
                <FlaskConical size={16} />
            </div>
            <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide font-bold">Formula</p>
                <p className="text-sm font-mono font-medium text-slate-700">{formula}</p>
            </div>
        </div>
      )}

      <p className="text-xs text-slate-400 mt-4 text-center w-full">
        Source: PubChem Database via PUG REST
      </p>
    </div>
  );
};

export default MoleculeViewer;