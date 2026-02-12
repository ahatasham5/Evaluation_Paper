
import React from 'react';
import { EvaluationReport } from '../types';

interface EvaluationResultProps {
  report: EvaluationReport;
}

const EvaluationResult: React.FC<EvaluationResultProps> = ({ report }) => {
  const scorePercentage = (report.totalScore / report.maxPossibleScore) * 100;

  return (
    <div className="space-y-8 pb-12">
      {/* Summary Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-indigo-600 p-8 text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Evaluation Summary</h2>
              <p className="text-indigo-100 max-w-xl">{report.summary}</p>
            </div>
            <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl backdrop-blur-sm">
              <div className="text-center">
                <span className="block text-3xl font-bold">{report.totalScore}</span>
                <span className="text-xs uppercase tracking-wider text-indigo-200 font-semibold">Obtained</span>
              </div>
              <div className="h-10 w-px bg-white/20"></div>
              <div className="text-center">
                <span className="block text-3xl font-bold">{report.maxPossibleScore}</span>
                <span className="text-xs uppercase tracking-wider text-indigo-200 font-semibold">Total</span>
              </div>
            </div>
          </div>
          
          <div className="mt-8">
            <div className="flex justify-between text-sm mb-2 font-medium">
              <span>Performance</span>
              <span>{scorePercentage.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-indigo-900/30 h-3 rounded-full overflow-hidden">
              <div 
                className="bg-white h-full transition-all duration-1000" 
                style={{ width: `${scorePercentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Key Improvement Areas</h3>
            <ul className="space-y-3">
              {report.improvementAreas.map((area, idx) => (
                <li key={idx} className="flex gap-3 text-slate-600 text-sm">
                  <span className="flex-shrink-0 w-5 h-5 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center text-[10px] font-bold">!</span>
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Questions Breakdown */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Detailed Question Breakdown</h3>
        <div className="grid gap-4">
          {report.items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 bg-slate-100 rounded-lg font-bold text-slate-600 text-sm">
                    {item.questionNumber}
                  </span>
                  <h4 className="font-semibold text-slate-900">{item.questionText}</h4>
                </div>
                <div className="flex flex-col items-end">
                  <span className={`text-lg font-bold ${item.score === item.maxScore ? 'text-green-600' : 'text-indigo-600'}`}>
                    {item.score} / {item.maxScore}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-50 rounded-lg p-4">
                  <span className="text-xs font-bold text-slate-500 uppercase block mb-2">Model Answer</span>
                  <p className="text-sm text-slate-700 leading-relaxed italic">{item.modelAnswer}</p>
                </div>
                <div className="bg-indigo-50/50 rounded-lg p-4 border border-indigo-100">
                  <span className="text-xs font-bold text-indigo-500 uppercase block mb-2">Student's Response</span>
                  <p className="text-sm text-slate-800 leading-relaxed font-medium">{item.studentAnswer}</p>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2 bg-slate-50 rounded-lg p-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm text-slate-600">
                  <span className="font-semibold text-slate-700">Evaluator Feedback: </span>
                  {item.feedback}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EvaluationResult;
