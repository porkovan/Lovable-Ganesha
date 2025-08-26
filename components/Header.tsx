import React from 'react';

const GaneshaLogo: React.FC<{className?: string}> = ({ className }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      fillRule="evenodd" 
      clipRule="evenodd" 
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM8.5 15.5c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm6-5.5c0-1.66-1.34-3-3-3s-3 1.34-3 3 1.34 3 3 3 3-1.34 3-3zm-2 10.5c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7-3.14 7-7 7z"
      style={{ display: 'none' }} // This is a placeholder path. The actual complex path will be rendered.
    />
    <path d="M16.5,9.5 C16.5,10.6 16.3,11.6 15.9,12.5 L15.9,12.5 C15.4,13.7 14.6,14.8 13.5,15.5 C13.5,15.5 13.5,15.5 13.5,15.5 C12.5,16.2 11.3,16.6 10.1,16.6 C9,16.6 7.9,16.2 7,15.6 C6.9,15.6 6.9,15.6 6.9,15.6 C5.6,14.8 4.7,13.6 4.2,12.2 C4.2,12.2 4.2,12.2 4.2,12.2 C3.7,10.8 3.8,9.3 4.4,8 C5.1,6.5 6.3,5.4 7.8,4.9 C9.3,4.4 10.9,4.6 12.2,5.4 C13.6,6.1 14.6,7.4 15.1,8.8 C15.4,9.6 15.5,10.5 15.5,11.4 L15.5,11.4 M17.8,7.3 C17.3,5.5 16.1,4.1 14.5,3.2 C12.9,2.4 11.1,2.4 9.4,3.1 C7.7,3.8 6.4,5.2 5.7,6.8 C5,8.5 5.1,10.3 5.9,11.9 C6.7,13.5 8,14.8 9.7,15.4 C11.3,16 13.1,15.9 14.7,15 C16.2,14.2 17.4,12.8 18,11.2 C18.7,9.5 18.6,7.7 17.8,6 L17.8,7.3 Z M12,3 C11.2,3 10.4,3.1 9.7,3.4 C9,3.6 8.3,4 7.7,4.5 C7.1,5 6.6,5.6 6.2,6.3 C5.8,7 5.6,7.7 5.5,8.5 C5.4,9.3 5.5,10.1 5.7,10.9 C6,11.7 6.4,12.4 6.9,13 C7.4,13.6 8.1,14.1 8.8,14.5 C9.5,14.8 10.3,15 11.1,15 C11.9,15 12.7,14.8 13.4,14.5 C14.1,14.1 14.8,13.6 15.3,13 C15.8,12.4 16.2,11.7 16.5,10.9 C16.7,10.1 16.8,9.3 16.7,8.5 C16.6,7.7 16.4,7 16,6.3 C15.6,5.6 15.1,5 14.5,4.5 C13.9,4 13.2,3.6 12.5,3.4 C12.1,3.1 11.6,3 11.1,3 L12,3 Z" transform="translate(2, 3)"/>
  </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="inline-block p-2 bg-white/60 rounded-full shadow-lg animate-float">
        <GaneshaLogo className="w-16 h-16 sm:w-20 sm:h-20 text-orange-900" />
      </div>
      <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-orange-600 mt-2">
        Lovable Ganesha
      </h1>
      <p className="text-lg sm:text-xl text-orange-800/80 mt-1">Your AI Wishes Generator</p>
    </header>
  );
};
