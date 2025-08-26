
import React from 'react';
import { DownloadIcon, ShareIcon, RefreshIcon } from './icons';

interface ResultDisplayProps {
  name: string;
  blessing: string;
  imageUrl: string | null;
  onReset: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({
  name,
  blessing,
  imageUrl,
  onReset,
}) => {
  
  const handleDownload = async () => {
    const url = imageUrl;
    if (!url) return;

    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = blobUrl;
      const fileExtension = 'jpg';
      link.download = `ganesha-wish-${name.replace(/\s+/g, '-')}.${fileExtension}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed:", error);
      alert("Could not download the file. Please try saving it directly.");
    }
  };

  const handleShare = async () => {
    const url = imageUrl;
    if (!navigator.share || !url) {
      alert("Web Share API is not available on your browser. Please download and share manually.");
      return;
    }

    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const fileExtension = 'jpg';
      const mimeType = 'image/jpeg';
      const file = new File([blob], `ganesha-wish-${name}.${fileExtension}`, { type: mimeType });

      await navigator.share({
        title: `Ganesh Chaturthi Wishes for ${name}`,
        text: blessing,
        files: [file],
      });
    } catch (error) {
      console.error('Sharing failed:', error);
    }
  };


  return (
    <div className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-xl border border-white/30 space-y-6">
      <div className="text-center">
        <h2 className="font-display text-3xl font-bold text-orange-600">Your Divine Wish is Ready!</h2>
      </div>
      
      <div className="aspect-square w-full max-w-lg mx-auto rounded-xl overflow-hidden shadow-lg border-2 border-orange-200">
        {imageUrl && (
          <img src={imageUrl} alt={`Ganesh Chaturthi wish for ${name}`} className="w-full h-full object-cover" />
        )}
      </div>

      <div className="text-center bg-gradient-to-r from-orange-100 to-green-100 p-4 rounded-lg">
        <p className="text-lg font-medium text-orange-900">
          " {blessing} "
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button onClick={handleDownload} className="flex items-center justify-center w-full px-6 py-3 text-lg font-bold text-white bg-green-500 rounded-full shadow-lg hover:bg-green-600 transform hover:scale-105 hover:shadow-xl transition-all duration-300">
          <DownloadIcon className="w-6 h-6 mr-2" />
          Download
        </button>
        <button onClick={handleShare} className="flex items-center justify-center w-full px-6 py-3 text-lg font-bold text-white bg-sky-500 rounded-full shadow-lg hover:bg-sky-600 transform hover:scale-105 hover:shadow-xl transition-all duration-300">
          <ShareIcon className="w-6 h-6 mr-2" />
          Share
        </button>
      </div>
      
       <div className="text-center pt-4 border-t border-orange-200">
          <button onClick={onReset} className="flex items-center justify-center mx-auto px-6 py-2 font-semibold text-orange-700 bg-transparent border-2 border-orange-300 rounded-full hover:bg-orange-100 hover:shadow-md transform hover:scale-105 transition-all duration-300">
            <RefreshIcon className="w-5 h-5 mr-2"/>
            Create Another
          </button>
       </div>
    </div>
  );
};