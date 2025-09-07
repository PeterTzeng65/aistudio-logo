
import React, { useState, useCallback, useRef } from 'react';
import { type UploadedImage } from '../types';
import { fileToBase64 } from '../utils/fileUtils';
import { UploadIcon, TrashIcon } from './Icons';

interface ImageUploaderProps {
  onImagesChange: (images: UploadedImage[]) => void;
}

const MAX_IMAGES = 2;

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImagesChange }) => {
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(async (files: FileList | null) => {
    if (!files) return;

    const newImages: UploadedImage[] = [...uploadedImages];
    for (let i = 0; i < files.length; i++) {
      if (newImages.length >= MAX_IMAGES) break;
      const file = files[i];
      if (file.type.startsWith('image/')) {
        try {
          const base64 = await fileToBase64(file);
          newImages.push({
            base64,
            mimeType: file.type,
            name: file.name
          });
        } catch (error) {
          console.error("無法轉換檔案:", error);
        }
      }
    }
    
    setUploadedImages(newImages);
    onImagesChange(newImages);

  }, [uploadedImages, onImagesChange]);

  const removeImage = (index: number) => {
    const newImages = uploadedImages.filter((_, i) => i !== index);
    setUploadedImages(newImages);
    onImagesChange(newImages);
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    handleFileChange(e.dataTransfer.files);
  };

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(true);
  };

  const onDragLeave = () => {
    setDragOver(false);
  };
  
  const onBrowseClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col flex-grow">
      <div 
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onClick={onBrowseClick}
        className={`flex-grow flex flex-col items-center justify-center border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-200 
        ${dragOver ? 'border-cyan-400 bg-gray-700' : 'border-gray-600 hover:border-cyan-500 hover:bg-gray-700/50'}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png, image/jpeg, image/webp"
          multiple
          className="hidden"
          onChange={(e) => handleFileChange(e.target.files)}
          disabled={uploadedImages.length >= MAX_IMAGES}
        />
        <div className="text-center p-4">
          <UploadIcon className="w-10 h-10 mx-auto text-gray-400 mb-2" />
          <p className="text-gray-400">拖放圖片到此處</p>
          <p className="text-sm text-gray-500">或點擊瀏覽</p>
          <p className="text-xs text-gray-500 mt-2">最多 {MAX_IMAGES} 張圖片</p>
        </div>
      </div>
      
      {uploadedImages.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-4">
          {uploadedImages.map((image, index) => (
            <div key={index} className="relative group">
              <img src={image.base64} alt={image.name} className="w-full h-24 object-cover rounded-md" />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => removeImage(index)}
                  className="p-2 bg-red-600 hover:bg-red-700 rounded-full text-white transition-colors"
                  aria-label="移除圖片"
                >
                  <TrashIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
