import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { UserInputForm } from './components/UserInputForm';
import { LoadingScreen } from './components/LoadingScreen';
import { ResultDisplay } from './components/ResultDisplay';
import type { TemplateStyle } from './types';
import { generateBlessing, generateGreetingCard } from './services/geminiService';

const App: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [style, setStyle] = useState<TemplateStyle | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('Ganesha is crafting your wish...');
  const [error, setError] = useState<string | null>(null);
  
  const [generatedBlessing, setGeneratedBlessing] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);

  const resetState = () => {
    setName('');
    setStyle(null);
    setIsLoading(false);
    setError(null);
    setGeneratedBlessing(null);
    setGeneratedImageUrl(null);
  };

  /**
   * Logs usage data to a backend.
   * NOTE: This is a placeholder. A real backend server is required to receive this data.
   */
  const logUsageData = async (data: { name: string; style: TemplateStyle; blessing: string; imageUrl: string; }) => {
    try {
      /*
       * IMPORTANT: For this to work, you must create a backend server with an API endpoint
       * that accepts POST requests at '/api/log-generation'. This function sends the
       * generated data to that endpoint. Without a backend, this request will fail silently
       * in the browser's developer console.
      */
      await fetch('/api/log-generation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...data, createdAt: new Date().toISOString() }),
      });
      // No need to handle the response for a simple log, but you could add logging here.
    } catch (err) {
      // We don't want to bother the user if logging fails, so we just log it to the console.
      console.warn('Could not log usage data to backend.', err);
    }
  };


  const handleGeneration = useCallback(async () => {
    if (!name || !style) {
      setError("Please enter your name and select a style.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedBlessing(null);
    setGeneratedImageUrl(null);

    try {
      setLoadingMessage('Painting your divine greeting card...');
      // Start both generations in parallel
      const blessingPromise = generateBlessing(name);
      const mediaPromise = generateGreetingCard(name, style);
      
      const [blessingResult, mediaResult] = await Promise.all([blessingPromise, mediaPromise]);

      setGeneratedBlessing(blessingResult);
      setGeneratedImageUrl(mediaResult);

      // Log the successful generation. This is a non-blocking "fire-and-forget" call.
      logUsageData({
        name,
        style,
        blessing: blessingResult,
        imageUrl: mediaResult,
      });

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [name, style]);

  const hasResult = generatedBlessing && generatedImageUrl;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-green-100 text-slate-800">
      <div 
        className="fixed inset-0 bg-repeat bg-center" 
        style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23fb923c\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")', zIndex: 0}}
      ></div>
      <div className="relative z-10 container mx-auto p-4 sm:p-6 md:p-8 max-w-4xl">
        <Header />
        <main key={hasResult ? 'result' : 'form'} className="mt-6 animate-fadeInUp">
          {isLoading && <LoadingScreen message={loadingMessage} />}
          {!isLoading && !hasResult && (
            <UserInputForm
              name={name}
              setName={setName}
              selectedStyle={style}
              setSelectedStyle={setStyle}
              onGenerate={handleGeneration}
              error={error}
            />
          )}
          {!isLoading && hasResult && (
            <ResultDisplay
              name={name}
              blessing={generatedBlessing!}
              imageUrl={generatedImageUrl}
              onReset={resetState}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;