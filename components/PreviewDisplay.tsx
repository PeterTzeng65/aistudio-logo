
import React from 'react';
import { GeneratedData } from '../types';
import { ImageIcon, WarningIcon } from './Icons';

interface PreviewDisplayProps {
  generatedData: GeneratedData | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingIndicator: React.FC = () => {
    const messages = [
        "正在喚醒AI創意引擎...",
        "混合色彩與像素...",
        "分析照片特徵...",
        "正在雕琢您的專業形象...",
        "最後的潤色，請稍候..."
    ];
    const [message, setMessage] = React.useState(messages[0]);

    React.useEffect(() => {
        const intervalId = setInterval(() => {
            setMessage(prevMessage => {
                const currentIndex = messages.indexOf(prevMessage);
                const nextIndex = (currentIndex + 1) % messages.length;
                return messages[nextIndex];
            });
        }, 2500);

        return () => clearInterval(intervalId);
    }, [messages]);

    return (
        <div className="text-center">
            <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-cyan-400 mx-auto mb-4"></div>
            <p className="text-lg font-semibold text-cyan-300">正在處理中</p>
            <p className="text-gray-400 mt-2 transition-opacity duration-500">{message}</p>
        </div>
    );
};


const PreviewDisplay: React.FC<PreviewDisplayProps> = ({ generatedData, isLoading, error }) => {
  if (isLoading) {
    return <LoadingIndicator />;
  }

  if (error) {
    return (
      <div className="text-center text-red-400 flex flex-col items-center">
        <WarningIcon className="w-12 h-12 mb-4" />
        <p className="font-semibold">發生錯誤</p>
        <p className="text-sm mt-1">{error}</p>
      </div>
    );
  }

  if (generatedData?.imageBase64) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center">
        <img 
          src={generatedData.imageBase64} 
          alt="Generated Portrait" 
          className="max-w-full max-h-full object-contain rounded-lg"
        />
        {generatedData.text && (
            <p className="text-sm text-gray-400 mt-2 text-center p-2 bg-black/20 rounded-md">{generatedData.text}</p>
        )}
      </div>
    );
  }

  return (
    <div className="text-center text-gray-500 flex flex-col items-center">
        <ImageIcon className="w-24 h-24 mb-4" />
        <h3 className="text-xl font-semibold text-gray-400">預覽區域</h3>
        <p>生成的專業人像將會顯示在此處。</p>
    </div>
  );
};

export default PreviewDisplay;
