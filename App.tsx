import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { UserInputForm } from './components/UserInputForm';
import { LoadingScreen } from './components/LoadingScreen';
import { ResultDisplay } from './components/ResultDisplay';
import { AdminView } from './components/AdminView';
import { PasswordPrompt } from './components/PasswordPrompt';
import { ChartBarIcon } from './components/icons';
import type { TemplateStyle } from './types';
import { generateBlessing, generateGreetingCard } from './services/geminiService';

type View = 'app' | 'admin';

const App: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [mobileNumber, setMobileNumber] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [style, setStyle] = useState<TemplateStyle | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('Ganesha is crafting your wish...');
  const [error, setError] = useState<string | null>(null);
  
  const [generatedBlessing, setGeneratedBlessing] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);

  const [view, setView] = useState<View>('app');
  const [isPasswordPromptVisible, setIsPasswordPromptVisible] = useState<boolean>(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);


  const resetState = () => {
    setName('');
    setMobileNumber('');
    setCity('');
    setStyle(null);
    setIsLoading(false);
    setError(null);
    setGeneratedBlessing(null);
    setGeneratedImageUrl(null);
    setView('app');
  };

  /**
   * Logs usage data to the browser's localStorage.
   */
  const logUsageData = (data: { name: string; mobileNumber: string; city: string; style: TemplateStyle; blessing: string; imageUrl: string; }) => {
    try {
      const logs = JSON.parse(localStorage.getItem('ganeshaAppLogs') || '[]');
      logs.push({ ...data, createdAt: new Date().toISOString() });
      localStorage.setItem('ganeshaAppLogs', JSON.stringify(logs));
    } catch (err) {
      console.warn('Could not log usage data to localStorage.', err);
    }
  };

  const handleAdminClick = () => {
    if (view === 'admin') {
      setView('app');
    } else {
      setIsPasswordPromptVisible(true);
    }
  };

  const handlePasswordSubmit = (password: string) => {
    // In a real app, use an environment variable for the password.
    if (password === '9449') {
      setView('admin');
      setIsPasswordPromptVisible(false);
      setPasswordError(null);
    } else {
      setPasswordError('Incorrect password. Please try again.');
    }
  };


  const handleGeneration = useCallback(async () => {
    const mobileRegex = /^\d{10}$/;
    if (!name || !style || !mobileNumber || !city) {
      setError("Please fill in all the details.");
      return;
    }
    if (!mobileRegex.test(mobileNumber)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedBlessing(null);
    setGeneratedImageUrl(null);

    try {
      setLoadingMessage('Painting your divine greeting card...');
      const blessingPromise = generateBlessing(name);
      const mediaPromise = generateGreetingCard(name, style);
      
      const [blessingResult, mediaResult] = await Promise.all([blessingPromise, mediaPromise]);

      setGeneratedBlessing(blessingResult);
      setGeneratedImageUrl(mediaResult);

      logUsageData({
        name,
        mobileNumber,
        city,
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
  }, [name, style, mobileNumber, city]);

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
          {view === 'app' ? (
            <>
              {isLoading && <LoadingScreen message={loadingMessage} />}
              {!isLoading && !hasResult && (
                <UserInputForm
                  name={name}
                  setName={setName}
                  mobileNumber={mobileNumber}
                  setMobileNumber={setMobileNumber}
                  city={city}
                  setCity={setCity}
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
            </>
          ) : (
            <AdminView onBack={() => setView('app')} />
          )}
        </main>
        <footer className="text-center py-4 mt-8">
          <button onClick={handleAdminClick} className="text-sm text-slate-500 hover:text-orange-600 transition-colors flex items-center gap-2 mx-auto px-4 py-2 rounded-full hover:bg-orange-100">
             <ChartBarIcon className="w-4 h-4" />
             {view === 'app' ? 'Admin Analytics' : 'Back to App'}
          </button>
        </footer>
      </div>
      {isPasswordPromptVisible && (
        <PasswordPrompt
          onSubmit={handlePasswordSubmit}
          onClose={() => {
            setIsPasswordPromptVisible(false);
            setPasswordError(null);
          }}
          error={passwordError}
        />
      )}
    </div>
  );
};

export default App;