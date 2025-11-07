
import React, { useState, useRef, useCallback } from 'react';
import { UploadIcon, SparklesIcon, XCircleIcon } from './icons';
import { analyzeChart } from '../services/geminiService';
import { AnalysisResult } from '../types';
import ChartAnalysis from './ChartAnalysis';

const MarketView: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setAnalysis(null);
      setError(null);
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleClear = () => {
    setImageFile(null);
    setPreviewUrl(null);
    setAnalysis(null);
    setError(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  const handleAnalyze = useCallback(async () => {
    if (!imageFile) return;

    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analyzeChart(imageFile);
      setAnalysis(result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [imageFile]);

  return (
    <div className="flex flex-col items-center space-y-6">
      <h2 className="text-2xl font-semibold text-white">AI Chart Analysis</h2>
      <p className="text-gray-400 text-center max-w-md">
        Upload a photo of any forex chart, and our AI will analyze patterns and predict the next move.
      </p>

      <div className="w-full max-w-lg">
        {!previewUrl ? (
          <div
            className="border-2 border-dashed border-gray-600 rounded-2xl p-8 text-center cursor-pointer hover:border-neon-green hover:bg-card-dark transition-all"
            onClick={handleUploadClick}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/*"
            />
            <UploadIcon className="w-12 h-12 mx-auto text-gray-500 mb-4" />
            <p className="text-white font-semibold">Click to upload chart</p>
            <p className="text-gray-400 text-sm">PNG, JPG, or WEBP</p>
          </div>
        ) : (
          <div className="relative w-full p-4 bg-card-dark rounded-2xl">
            <img src={previewUrl} alt="Chart preview" className="rounded-xl w-full h-auto object-contain max-h-96" />
             <button
              onClick={handleClear}
              className="absolute -top-3 -right-3 bg-red-500 rounded-full p-1 text-white hover:bg-red-600 transition"
            >
              <XCircleIcon className="w-6 h-6"/>
            </button>
          </div>
        )}
      </div>

      {imageFile && (
        <button
          onClick={handleAnalyze}
          disabled={isLoading}
          className="flex items-center justify-center bg-neon-green text-deep-blue font-bold py-3 px-8 rounded-full text-lg shadow-lg hover:shadow-neon-green/30 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-deep-blue" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </>
          ) : (
            <>
              <SparklesIcon className="w-6 h-6 mr-2" />
              Analyze Chart
            </>
          )}
        </button>
      )}

      {error && (
        <div className="bg-red-900/50 border border-red-500 text-red-300 p-4 rounded-xl w-full max-w-lg text-center">
            <p className="font-bold">Analysis Failed</p>
            <p className="text-sm">{error}</p>
        </div>
      )}

      {analysis && <ChartAnalysis result={analysis} />}
    </div>
  );
};

export default MarketView;
