
import React, { useState } from 'react';
import Header from './components/Header';
import FileDropzone from './components/FileDropzone';
import EvaluationResult from './components/EvaluationResult';
import { EvaluationReport } from './types';
import { processAndEvaluate } from './services/geminiService';

const App: React.FC = () => {
  const [studentFile, setStudentFile] = useState<File | null>(null);
  const [answerKeyFile, setAnswerKeyFile] = useState<File | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [report, setReport] = useState<EvaluationReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState<string>('');

  const toBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result.split(',')[1]);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleEvaluate = async () => {
    if (!studentFile || !answerKeyFile) {
      setError("Please upload both the student script and the answer key.");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setLoadingStep('Initializing AI evaluators...');
      
      const [studentBase64, keyBase64] = await Promise.all([
        toBase64(studentFile),
        toBase64(answerKeyFile)
      ]);

      setLoadingStep('Extracting text and aligning answers...');
      const evaluation = await processAndEvaluate(
        { base64: studentBase64, mimeType: studentFile.type },
        { base64: keyBase64, mimeType: answerKeyFile.type }
      );

      setReport(evaluation);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred during evaluation.");
    } finally {
      setLoading(false);
      setLoadingStep('');
    }
  };

  const reset = () => {
    setStudentFile(null);
    setAnswerKeyFile(null);
    setReport(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow max-w-5xl mx-auto px-4 py-12 w-full">
        {!report ? (
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
                Automated Exam Evaluation
              </h2>
              <p className="text-slate-600 text-lg">
                Upload a student's script along with the model answer key. Our AI supports images and PDFs to extract, align, and grade the answers for you.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
              <FileDropzone 
                label="Student Script" 
                description="Upload the student's answered paper"
                onFileSelect={setStudentFile}
                selectedFile={studentFile}
                accentColor="indigo"
              />
              <FileDropzone 
                label="Answer Key" 
                description="Upload the official model answer key"
                onFileSelect={setAnswerKeyFile}
                selectedFile={answerKeyFile}
                accentColor="emerald"
              />

              <div className="md:col-span-2 pt-4 border-t border-slate-100">
                {error && (
                  <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-6 flex items-center gap-2 border border-red-100">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {error}
                  </div>
                )}

                <button
                  onClick={handleEvaluate}
                  disabled={loading || !studentFile || !answerKeyFile}
                  className={`
                    w-full py-4 rounded-xl font-bold text-lg transition-all shadow-lg
                    ${loading 
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200 hover:-translate-y-0.5 active:translate-y-0'
                    }
                  `}
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-3">
                      <svg className="animate-spin h-5 w-5 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      {loadingStep}
                    </div>
                  ) : (
                    'Start AI Evaluation'
                  )}
                </button>
              </div>
            </div>
            
            <div className="flex justify-center gap-12 text-slate-400 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400"></span> OCR Optimized
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span> Semantic Alignment
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400"></span> Rubric Based
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-900">Grading Report</h2>
              <button 
                onClick={reset}
                className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 15l-3-3m0 0l3-3m-3 3h8M3 12a9 9 0 1118 0 9 9 0 01-18 0z" />
                </svg>
                Upload New Exam
              </button>
            </div>
            <EvaluationResult report={report} />
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-500 text-sm">
            &copy; 2024 EduGrade AI. Built with Gemini 3 Pro.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
