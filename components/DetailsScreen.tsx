import React, { useState, useEffect } from 'react';
import { translations, MILLET_DATA } from '../constants';
import type { Language, Millet } from '../types';

interface DetailsScreenProps {
  onNavigateBack: () => void;
  onOpenChat: () => void;
}

const LanguageSwitcher: React.FC<{ selectedLang: Language; onSelectLang: (lang: Language) => void; }> = ({ selectedLang, onSelectLang }) => {
  const languages: { code: Language; name: string }[] = [
    { code: 'kn', name: 'ಕನ್ನಡ' },
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी' },
  ];

  return (
    <div className="bg-white/20 backdrop-blur-sm rounded-full p-1 flex space-x-1">
      {languages.map(({ code, name }) => (
        <button
          key={code}
          onClick={() => onSelectLang(code)}
          className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-colors ${
            selectedLang === code ? 'bg-white text-gray-800 shadow' : 'text-white hover:bg-white/30'
          }`}
        >
          {name}
        </button>
      ))}
    </div>
  );
};

const MilletCard: React.FC<{ millet: Millet; lang: Language; onClick: () => void; }> = ({ millet, lang, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="relative rounded-2xl overflow-hidden shadow-lg p-6 text-white min-h-[250px] flex flex-col justify-end bg-cover bg-center transform transition-transform hover:scale-105 duration-300 cursor-pointer"
      style={{ backgroundImage: `url(${millet.image})` }}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${millet.name[lang]}`}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
      <div className="relative z-10">
        <h3 className={`text-3xl font-bold ${lang === 'kn' ? 'font-kannada' : ''}`}>{millet.name[lang]}</h3>
        <p className={`mt-2 ${lang === 'kn' ? 'font-kannada' : ''}`}>{millet.locations[lang]}</p>
      </div>
    </div>
  );
};

const MilletDetailsModal: React.FC<{ millet: Millet; lang: Language; onClose: () => void }> = ({ millet, lang, onClose }) => {
   useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const DetailSection: React.FC<{ title: string; content: string }> = ({ title, content }) => (
    <div className="mt-6">
      <h4 className={`text-xl font-bold text-yellow-400 ${lang === 'kn' ? 'font-kannada' : ''}`}>{title}</h4>
      <p className={`mt-2 text-gray-300 ${lang === 'kn' ? 'font-kannada' : ''}`}>{content}</p>
    </div>
  );

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity duration-300" 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="millet-details-title"
    >
      <div 
        className="bg-gray-800 text-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img src={millet.image} alt={millet.name[lang]} className="w-full h-56 object-cover rounded-t-2xl" />
          <button 
            onClick={onClose} 
            className="absolute top-3 right-3 bg-black/50 rounded-full p-2 text-white hover:bg-black/80 transition-colors"
            aria-label="Close details view"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="p-6 md:p-8">
            <h3 id="millet-details-title" className={`text-4xl font-extrabold text-white ${lang === 'kn' ? 'font-kannada' : ''}`}>{millet.name[lang]}</h3>
            <DetailSection title={translations.details.nutrition[lang]} content={millet.nutrition[lang]} />
            <DetailSection title={translations.details.cultivation[lang]} content={millet.cultivation[lang]} />
            <DetailSection title={translations.details.uses[lang]} content={millet.uses[lang]} />
          </div>
        </div>
      </div>
    </div>
  );
};


export const DetailsScreen: React.FC<DetailsScreenProps> = ({ onNavigateBack, onOpenChat }) => {
  const [language, setLanguage] = useState<Language>('kn');
  const [selectedMillet, setSelectedMillet] = useState<Millet | null>(null);

  return (
    <div className="min-h-screen w-full bg-gray-900 bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('https://www.zettafarms.com/wp-content/uploads/2024/01/blog-7.jpg')" }}>
       <div className="min-h-screen w-full bg-black/60 backdrop-blur-sm">
        <header className="sticky top-0 z-20 p-4 flex justify-between items-center bg-gray-900/50 backdrop-blur-lg">
          <button onClick={onNavigateBack} className="flex items-center space-x-2 text-white hover:text-yellow-400 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className={language === 'kn' ? 'font-kannada' : ''}>{translations.details.back[language]}</span>
          </button>
          <LanguageSwitcher selectedLang={language} onSelectLang={setLanguage} />
        </header>

        <main className="p-4 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {MILLET_DATA.map((millet) => (
                    <MilletCard 
                      key={millet.id} 
                      millet={millet} 
                      lang={language}
                      onClick={() => setSelectedMillet(millet)}
                    />
                ))}
            </div>
        </main>

        <button 
          onClick={onOpenChat} 
          className="fixed bottom-8 right-8 bg-yellow-500 hover:bg-yellow-600 text-gray-900 rounded-full p-4 shadow-2xl transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50"
          aria-label="Open Chatbot"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
            <path d="M2 10.5a1.5 1.5 0 113 0v1.5a1.5 1.5 0 01-3 0v-1.5zM5.5 10.5a1.5 1.5 0 113 0v1.5a1.5 1.5 0 01-3 0v-1.5zM9 10.5a1.5 1.5 0 113 0v1.5a1.5 1.5 0 01-3 0v-1.5zM12.5 10.5a1.5 1.5 0 113 0v1.5a1.5 1.5 0 01-3 0v-1.5z" />
            <path d="M3 4a1 1 0 00-1 1v11a1 1 0 001 1h14a1 1 0 001-1V5a1 1 0 00-1-1H3zm12 2v2h-2V6h2zM7 6v2H5V6h2z" />
          </svg>
        </button>
       </div>
       {selectedMillet && (
         <MilletDetailsModal 
           millet={selectedMillet}
           lang={language}
           onClose={() => setSelectedMillet(null)}
         />
       )}
    </div>
  );
};
