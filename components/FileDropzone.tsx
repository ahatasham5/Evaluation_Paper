
import React from 'react';

interface FileDropzoneProps {
  label: string;
  description: string;
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  accentColor?: string;
}

const FileDropzone: React.FC<FileDropzoneProps> = ({ 
  label, 
  description, 
  onFileSelect, 
  selectedFile,
  accentColor = "indigo"
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      <div className={`
        relative border-2 border-dashed rounded-xl p-8 transition-all
        flex flex-col items-center justify-center gap-4 text-center
        ${selectedFile ? `border-${accentColor}-400 bg-${accentColor}-50` : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'}
      `}>
        <input 
          type="file" 
          accept="image/*,application/pdf" 
          onChange={handleChange}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
        {selectedFile ? (
          <>
            <div className={`w-12 h-12 rounded-full bg-${accentColor}-100 flex items-center justify-center text-${accentColor}-600`}>
              {selectedFile.type === 'application/pdf' ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900 truncate max-w-[200px]">{selectedFile.name}</p>
              <p className="text-xs text-slate-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB • Ready to process</p>
            </div>
          </>
        ) : (
          <>
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900">{description}</p>
              <p className="text-xs text-slate-500">Upload Image or PDF</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FileDropzone;
