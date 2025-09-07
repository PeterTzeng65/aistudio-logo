
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import PromptInput from './components/PromptInput';
import ActionPanel from './components/ActionPanel';
import PreviewDisplay from './components/PreviewDisplay';
import { type UploadedImage } from './types';
import { generateProfessionalPortrait } from './services/geminiService';
import { GeneratedData } from './types';

const App: React.FC = () => {
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [prompt, setPrompt] = useState<string>('');
  const [generatedData, setGeneratedData] = useState<GeneratedData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (images: UploadedImage[]) => {
    setUploadedImages(images);
  };
  
  const handleGenerate = useCallback(async () => {
    if (uploadedImages.length === 0 || !prompt.trim()) {
      setError('請上傳至少一張圖片並輸入提示文字。');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedData(null);

    try {
      const result = await generateProfessionalPortrait(uploadedImages, prompt);
      setGeneratedData(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : '生成過程中發生未知錯誤。');
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImages, prompt]);

  const handleRegenerate = () => {
    handleGenerate();
  }

  const isGenerateDisabled = uploadedImages.length === 0 || !prompt.trim() || isLoading;

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-200">
      <Header />
      <main className="flex-grow grid grid-rows-2 grid-cols-1 lg:grid-rows-1 lg:grid-cols-5 gap-6 p-6 overflow-hidden">
        {/* Preview Area */}
        <div className="lg:col-span-5 row-span-1 flex items-center justify-center bg-gray-800/50 rounded-lg border border-gray-700 p-4">
          <PreviewDisplay
            generatedData={generatedData}
            isLoading={isLoading}
            error={error}
          />
        </div>

        {/* Controls Area */}
        <div className="lg:col-span-5 row-span-1 grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 bg-gray-800/50 rounded-lg border border-gray-700 p-4 flex flex-col">
            <h2 className="text-lg font-semibold mb-3 text-cyan-400">1. 上傳照片</h2>
            <ImageUploader onImagesChange={handleImageUpload} />
          </div>
          <div className="lg:col-span-2 bg-gray-800/50 rounded-lg border border-gray-700 p-4 flex flex-col">
            <h2 className="text-lg font-semibold mb-3 text-cyan-400">2. 輸入提示</h2>
            <PromptInput value={prompt} onChange={setPrompt} />
          </div>
          <div className="lg:col-span-1 bg-gray-800/50 rounded-lg border border-gray-700 p-4 flex flex-col">
            <h2 className="text-lg font-semibold mb-3 text-cyan-400">3. 產生與下載</h2>
            <ActionPanel
              onGenerate={handleGenerate}
              onRegenerate={handleRegenerate}
              generatedData={generatedData}
              isGenerateDisabled={isGenerateDisabled}
              isLoading={isLoading}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
