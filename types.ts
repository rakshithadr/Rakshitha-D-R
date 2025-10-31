export enum Screen {
  Welcome,
  Details,
  Chatbot,
}

export type Language = 'kn' | 'en' | 'hi';

export interface Millet {
  id: string;
  image: string;
  name: {
    kn: string;
    en: string;
    hi: string;
  };
  locations: {
    kn: string;
    en: string;
    hi: string;
  };
  nutrition: {
    kn: string;
    en: string;
    hi: string;
  };
  cultivation: {
    kn: string;
    en: string;
    hi: string;
  };
  uses: {
    kn: string;
    en: string;
    hi: string;
  };
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}
