
import React, { useState, useCallback } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { DetailsScreen } from './components/DetailsScreen';
import { ChatbotScreen } from './components/ChatbotScreen';
import { Screen } from './types';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.Welcome);

  const navigateToDetails = useCallback(() => setCurrentScreen(Screen.Details), []);
  const navigateToWelcome = useCallback(() => setCurrentScreen(Screen.Welcome), []);
  const navigateToChatbot = useCallback(() => setCurrentScreen(Screen.Chatbot), []);

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.Welcome:
        return <WelcomeScreen onNavigate={navigateToDetails} />;
      case Screen.Details:
        return <DetailsScreen onNavigateBack={navigateToWelcome} onOpenChat={navigateToChatbot} />;
      case Screen.Chatbot:
        return <ChatbotScreen onNavigateBack={navigateToDetails} />;
      default:
        return <WelcomeScreen onNavigate={navigateToDetails} />;
    }
  };

  return (
    <div className="bg-gray-900">
      {renderScreen()}
    </div>
  );
}

export default App;
