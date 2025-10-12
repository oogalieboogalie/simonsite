
import React, { useState, useRef } from 'react';

interface ImageUploadProps {
  name: string;
  label: string;
  value: string;
  onChange: (name: string, value: string) => void;
  required?: boolean;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ name, label, value, onChange, required = true }) => {
  const [uploadMode, setUploadMode] = useState<'url' | 'file'>('url');
  const [preview, setPreview] = useState<string>(value);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(name, newValue);
    setPreview(newValue);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check if file is an image
      if (!file.type.startsWith('image/')) {
        alert('Proszę wybrać plik obrazu (JPG, PNG, GIF, itp.)');
        return;
      }

      // Check file size (limit to 2MB for performance)
      const maxSize = 2 * 1024 * 1024; // 2MB
      if (file.size > maxSize) {
        alert('Plik jest za duży. Maksymalny rozmiar to 2MB. Proszę wybrać mniejszy plik lub zmniejszyć obraz.');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        onChange(name, base64String);
        setPreview(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    onChange(name, '');
    setPreview('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
      </label>

      {/* Mode selector */}
      <div className="flex space-x-4 mb-2">
        <button
          type="button"
          onClick={() => setUploadMode('url')}
          className={`px-4 py-2 text-sm rounded-md transition-colors ${
            uploadMode === 'url'
              ? 'bg-indigo-600 text-white'
              : 'bg-gray-200 text-gray-700 dark:bg-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'
          }`}
        >
          URL Obrazka
        </button>
        <button
          type="button"
          onClick={() => setUploadMode('file')}
          className={`px-4 py-2 text-sm rounded-md transition-colors ${
            uploadMode === 'file'
              ? 'bg-indigo-600 text-white'
              : 'bg-gray-200 text-gray-700 dark:bg-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'
          }`}
        >
          Prześlij Plik
        </button>
      </div>

      {/* URL input mode */}
      {uploadMode === 'url' && (
        <input
          type="text"
          id={name}
          name={name}
          value={value}
          onChange={handleUrlChange}
          placeholder="https://example.com/image.jpg"
          required={required && !value}
          className="block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      )}

      {/* File upload mode */}
      {uploadMode === 'file' && (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-500 dark:text-gray-400
              file:mr-4 file:py-2 file:px-4
              file:rounded-md file:border-0
              file:text-sm file:font-semibold
              file:bg-indigo-50 file:text-indigo-700
              hover:file:bg-indigo-100
              dark:file:bg-gray-600 dark:file:text-gray-200
              dark:hover:file:bg-gray-500
              cursor-pointer"
          />
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Maksymalny rozmiar pliku: 2MB. Obsługiwane formaty: JPG, PNG, GIF, WebP
          </p>
        </div>
      )}

      {/* Image preview */}
      {preview && (
        <div className="mt-3">
          <div className="relative inline-block">
            <img
              src={preview}
              alt="Podgląd"
              className="max-w-full h-auto max-h-48 rounded-md border border-gray-300 dark:border-gray-600"
              onError={() => setPreview('')}
            />
            <button
              type="button"
              onClick={handleRemoveImage}
              className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-1 hover:bg-red-700 transition-colors"
              title="Usuń obrazek"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
