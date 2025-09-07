
import React from 'react';
import { DownloadIcon, GenerateIcon, RefreshIcon } from './Icons';
import { GeneratedData } from '../types';

interface ActionPanelProps {
  onGenerate: () => void;
  onRegenerate: () => void;
  generatedData: GeneratedData | null;
  isGenerateDisabled: boolean;
  isLoading: boolean;
}

const ActionPanel: React.FC<ActionPanelProps> = ({
  onGenerate,
  onRegenerate,
  generatedData,
  isGenerateDisabled,
  isLoading,
}) => {
  const handleDownload = () => {
    if (!generatedData || !generatedData.imageBase64) return;
    const link = document.createElement('a');
    link.href = generatedData.imageBase64;
    link.download = `ai-portrait-${new Date().toISOString()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const commonButtonClasses = "w-full flex items-center justify-center p-3 rounded-md font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800";
  const primaryButtonClasses = `bg-cyan-600 text-white hover:bg-cyan-500 ${isGenerateDisabled ? 'opacity-50 cursor-not-allowed' : ''} focus:ring-cyan-500`;
  const secondaryButtonClasses = "bg-gray-600 text-white hover:bg-gray-500 focus:ring-gray-400";

  return (
    <div className="flex flex-col justify-between h-full space-y-4">
      <div className="space-y-4">
        {!generatedData && (
          <button
            onClick={onGenerate}
            disabled={isGenerateDisabled}
            className={`${commonButtonClasses} ${primaryButtonClasses}`}
          >
            <GenerateIcon className="w-5 h-5 mr-2" />
            {isLoading ? '生成中...' : '生成人像'}
          </button>
        )}
        {generatedData && (
          <button
            onClick={onRegenerate}
            disabled={isLoading}
            className={`${commonButtonClasses} ${primaryButtonClasses}`}
          >
            <RefreshIcon className={`w-5 h-5 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
             {isLoading ? '生成中...' : '重新生成'}
          </button>
        )}
      </div>

      <button
        onClick={handleDownload}
        disabled={!generatedData || !generatedData.imageBase64}
        className={`${commonButtonClasses} ${secondaryButtonClasses} ${!generatedData || !generatedData.imageBase64 ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <DownloadIcon className="w-5 h-5 mr-2" />
        下載圖片
      </button>
    </div>
  );
};

export default ActionPanel;
