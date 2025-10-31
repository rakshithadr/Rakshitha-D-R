
import React from 'react';
import { translations } from '../constants';

interface WelcomeScreenProps {
  onNavigate: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNavigate }) => {
  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center text-white text-center p-4 bg-cover bg-center" style={{ backgroundImage: "url('https://wifiskool.com/wp-content/uploads/2023/03/image-3.png')" }}>
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="font-kannada text-5xl md:text-7xl font-bold mb-4 drop-shadow-lg">
          {translations.welcome.title.kn}
        </h1>
        <p className="font-kannada text-xl md:text-2xl max-w-2xl mb-8 drop-shadow-md">
          {translations.welcome.thought.kn}
        </p>
        <button
          onClick={onNavigate}
          className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 shadow-lg"
        >
          {translations.welcome.button.kn}
        </button>
      </div>
    </div>
  );
};
