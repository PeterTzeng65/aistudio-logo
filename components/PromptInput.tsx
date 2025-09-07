
import React from 'react';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
}

const PromptInput: React.FC<PromptInputProps> = ({ value, onChange }) => {
  return (
    <div className="flex flex-col flex-grow">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="例如：請將我變成穿著西裝的專業商業人士，背景為現代辦公室..."
        className="w-full flex-grow bg-gray-900 border border-gray-600 rounded-md p-3 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-200 resize-none"
        rows={6}
      />
      <p className="text-xs text-gray-500 mt-2">提示越詳細，結果越好。</p>
    </div>
  );
};

export default PromptInput;
