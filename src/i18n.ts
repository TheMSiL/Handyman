import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './i18n/locales/en.json';
import fr from './i18n/locales/fr.json';

const queryLanguage = new URLSearchParams(window.location.search).get('lang');
const storedLanguage = localStorage.getItem('language');
const savedLanguage =
	queryLanguage === 'fr' || queryLanguage === 'en'
		? queryLanguage
		: storedLanguage === 'fr' || storedLanguage === 'en'
			? storedLanguage
			: 'en';

i18n.use(initReactI18next).init({
	resources: {
		fr: { translation: fr },
		en: { translation: en },
	},
	lng: savedLanguage,
	fallbackLng: 'en',
	interpolation: {
		escapeValue: false,
	},
});

i18n.on('languageChanged', lng => {
	localStorage.setItem('language', lng);
});

export default i18n;
