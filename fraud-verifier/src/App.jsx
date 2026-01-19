import { useState } from 'react';
import './App.css';

// Main App Component
function App() {
  const [currentView, setCurrentView] = useState('home');
  const [language, setLanguage] = useState('en'); // 'en' for English, 'hi' for Hindi

  // Translation dictionary
  const translations = {
    en: {
      appName: 'Fraud Verifier',
      subtitle: 'Check before you click, pay, or reply',
      verifyPhone: 'Verify Phone Number',
      verifyMessage: 'Verify Message/SMS/WhatsApp',
      verifyWebsite: 'Verify Website/Link',
      verifyApp: 'Verify App/APK',
      reportScam: 'Report a Scam',
      phoneNumberLabel: 'Enter Phone Number',
      messageInputLabel: 'Paste Message Text or Upload Screenshot',
      websiteInputLabel: 'Paste URL to Check',
      appInputLabel: 'Upload APK File',
      checkNumber: 'Check Number',
      analyzeMessage: 'Analyze Message',
      checkLink: 'Check Link',
      scanApp: 'Scan App',
      reportForOthers: 'Report for Others',
      backToHome: 'Back to Home',
      resultSafe: 'SAFE',
      resultSuspicious: 'SUSPICIOUS',
      resultHighRisk: 'HIGH RISK',
      riskExplanation: 'Risk Explanation',
      whatToDoNow: 'What should you do now?',
      avoidClickingLinks: 'Avoid clicking links',
      dontShareOTP: 'Do not share OTP',
      blockNumber: 'Block the number',
      reportCyberHelpline: 'Report to cyber helpline',
      weDoNotTrack: 'We do not track you',
      yourDataIsSafe: 'Your data is not stored without consent',
      analysisHappensLocally: 'Analysis happens only on what you submit',
      loading: 'Checking for risks...',
      errorTryAgain: 'We could not analyze this. Please try again.',
      phonePlaceholder: '+91 98765 43210',
      urlPlaceholder: 'https://example.com',
      messagePlaceholder: 'Paste the suspicious message here...'
    },
    hi: {
      appName: 'धोखाधड़ी सत्यापक',
      subtitle: 'क्लिक करने, भुगतान करने या उत्तर देने से पहले जांचें',
      verifyPhone: 'फ़ोन नंबर सत्यापित करें',
      verifyMessage: 'संदेश/एसएमएस/व्हाट्सएप सत्यापित करें',
      verifyWebsite: 'वेबसाइट/लिंक सत्यापित करें',
      verifyApp: 'ऐप/एपीके सत्यापित करें',
      reportScam: 'धोखाधड़ी की रिपोर्ट करें',
      phoneNumberLabel: 'फ़ोन नंबर दर्ज करें',
      messageInputLabel: 'संदेश पाठ पेस्ट करें या स्क्रीनशॉट अपलोड करें',
      websiteInputLabel: 'जांच करने के लिए यूआरएल पेस्ट करें',
      appInputLabel: 'एपीके फ़ाइल अपलोड करें',
      checkNumber: 'नंबर जांचें',
      analyzeMessage: 'संदेश का विश्लेषण करें',
      checkLink: 'लिंक जांचें',
      scanApp: 'ऐप स्कैन करें',
      reportForOthers: 'दूसरों के लिए रिपोर्ट करें',
      backToHome: 'घर वापसी',
      resultSafe: 'सुरक्षित',
      resultSuspicious: 'संदिग्ध',
      resultHighRisk: 'उच्च जोखिम',
      riskExplanation: 'जोखिम स्पष्टीकरण',
      whatToDoNow: 'अब आपको क्या करना चाहिए?',
      avoidClickingLinks: 'लिंक पर क्लिक करने से बचें',
      dontShareOTP: 'ओटीपी साझा न करें',
      blockNumber: 'नंबर ब्लॉक करें',
      reportCyberHelpline: 'साइबर हेल्पलाइन में रिपोर्ट करें',
      weDoNotTrack: 'हम आपकी निगरानी नहीं करते',
      yourDataIsSafe: 'आपका डेटा सहमति के बिना संग्रहीत नहीं किया जाता है',
      analysisHappensLocally: 'विश्लेषण केवल आपके द्वारा सबमिट किए गए पर होता है',
      loading: 'जोखिम के लिए जांच की जा रही है...',
      errorTryAgain: 'हम इसका विश्लेषण नहीं कर सके। कृपया पुनः प्रयास करें।',
      phonePlaceholder: '+91 98765 43210',
      urlPlaceholder: 'https://example.com',
      messagePlaceholder: 'यहां संदिग्ध संदेश पेस्ट करें...'
    }
  };

  const t = translations[language];

  // Render the appropriate component based on current view
  const renderCurrentView = () => {
    switch(currentView) {
      case 'phone':
        return <PhoneVerificationView setCurrentView={setCurrentView} t={t} />;
      case 'message':
        return <MessageVerificationView setCurrentView={setCurrentView} t={t} />;
      case 'website':
        return <WebsiteVerificationView setCurrentView={setCurrentView} t={t} />;
      case 'app':
        return <AppVerificationView setCurrentView={setCurrentView} t={t} />;
      case 'report':
        return <ReportScamView setCurrentView={setCurrentView} t={t} />;
      case 'result':
        return <ResultView setCurrentView={setCurrentView} t={t} />;
      default:
        return <HomeView setCurrentView={setCurrentView} t={t} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm py-4 px-6 border-b">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-gray-800">{t.appName}</h1>
            <p className="text-sm text-gray-600">{t.subtitle}</p>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full hover:bg-blue-200 transition-colors"
            >
              {language === 'en' ? 'हिंदी' : 'English'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow py-6 px-4">
        <div className="max-w-4xl mx-auto w-full">
          {renderCurrentView()}
        </div>
      </main>

      {/* Trust Indicators Footer */}
      <footer className="py-3 px-6 bg-white border-t text-center text-xs text-gray-600">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-4">
          <span>{t.weDoNotTrack}</span>
          <span>{t.yourDataIsSafe}</span>
          <span>{t.analysisHappensLocally}</span>
        </div>
      </footer>
    </div>
  );
}

// Home View Component
const HomeView = ({ setCurrentView, t }) => {
  const actionCards = [
    {
      id: 'phone',
      title: t.verifyPhone,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      description: t.phoneNumberLabel
    },
    {
      id: 'message',
      title: t.verifyMessage,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
      description: t.messageInputLabel
    },
    {
      id: 'website',
      title: t.verifyWebsite,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
      description: t.websiteInputLabel
    },
    {
      id: 'app',
      title: t.verifyApp,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      description: t.appInputLabel
    },
    {
      id: 'report',
      title: t.reportScam,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      description: t.reportForOthers
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{t.appName}</h2>
        <p className="text-gray-600 max-w-md mx-auto">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {actionCards.map((card) => (
          <div 
            key={card.id}
            onClick={() => setCurrentView(card.id)}
            className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow cursor-pointer flex flex-col items-center text-center"
          >
            <div className="mb-4">{card.icon}</div>
            <h3 className="font-semibold text-lg text-gray-800 mb-2">{card.title}</h3>
            <p className="text-gray-600 text-sm">{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Phone Verification Component
const PhoneVerificationView = ({ setCurrentView, t }) => {
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate verification process
    setTimeout(() => {
      setCurrentView('result');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <button 
          onClick={() => setCurrentView('home')}
          className="flex items-center text-blue-600 hover:text-blue-800 mr-4"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          {t.backToHome}
        </button>
        <h2 className="text-xl font-bold text-gray-800">{t.verifyPhone}</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-2" htmlFor="phone">
            {t.phoneNumberLabel}
          </label>
          <input
            type="tel"
            id="phone"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder={t.phonePlaceholder}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-xl transition-colors text-lg"
        >
          {t.checkNumber}
        </button>
      </form>
    </div>
  );
};

// Message Verification Component
const MessageVerificationView = ({ setCurrentView, t }) => {
  const [messageText, setMessageText] = useState('');
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate verification process
    setTimeout(() => {
      setCurrentView('result');
    }, 1500);
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <button 
          onClick={() => setCurrentView('home')}
          className="flex items-center text-blue-600 hover:text-blue-800 mr-4"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          {t.backToHome}
        </button>
        <h2 className="text-xl font-bold text-gray-800">{t.verifyMessage}</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-2" htmlFor="message">
            {t.messageInputLabel}
          </label>
          <textarea
            id="message"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder={t.messagePlaceholder}
            rows={5}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
          ></textarea>
        </div>

        <div className="border-t pt-6">
          <label className="block text-gray-700 font-medium mb-2">
            {t.appInputLabel}
          </label>
          <div className="flex items-center space-x-4">
            <label className="flex-1 cursor-pointer">
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-400 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <p className="mt-2 text-gray-600">Click to upload screenshot</p>
                <p className="text-sm text-gray-500">APK, PNG, JPG (Max 10MB)</p>
              </div>
              <input 
                type="file" 
                accept=".apk,.png,.jpg,.jpeg" 
                onChange={handleFileChange}
                className="hidden" 
              />
            </label>
          </div>
          {file && <p className="mt-2 text-sm text-gray-600">Selected: {file.name}</p>}
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-xl transition-colors text-lg"
        >
          {t.analyzeMessage}
        </button>
      </form>
    </div>
  );
};

// Website Verification Component
const WebsiteVerificationView = ({ setCurrentView, t }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate verification process
    setTimeout(() => {
      setCurrentView('result');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <button 
          onClick={() => setCurrentView('home')}
          className="flex items-center text-blue-600 hover:text-blue-800 mr-4"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          {t.backToHome}
        </button>
        <h2 className="text-xl font-bold text-gray-800">{t.verifyWebsite}</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-2" htmlFor="url">
            {t.websiteInputLabel}
          </label>
          <input
            type="url"
            id="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder={t.urlPlaceholder}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-4 rounded-xl transition-colors text-lg"
        >
          {t.checkLink}
        </button>
      </form>
    </div>
  );
};

// App Verification Component
const AppVerificationView = ({ setCurrentView, t }) => {
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return;
    
    // Simulate verification process
    setTimeout(() => {
      setCurrentView('result');
    }, 1500);
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <button 
          onClick={() => setCurrentView('home')}
          className="flex items-center text-blue-600 hover:text-blue-800 mr-4"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          {t.backToHome}
        </button>
        <h2 className="text-xl font-bold text-gray-800">{t.verifyApp}</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            {t.appInputLabel}
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-orange-400 transition-colors cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p className="mt-4 text-lg font-medium text-gray-700">Drag & drop APK file here</p>
            <p className="mt-2 text-gray-600">or click to browse files</p>
            <p className="mt-2 text-sm text-gray-500">APK files only (Max 50MB)</p>
            <input 
              type="file" 
              accept=".apk" 
              onChange={handleFileChange}
              className="hidden" 
              id="apk-upload"
            />
          </div>
          {file && <p className="mt-4 text-center text-gray-600">Selected: {file.name}</p>}
        </div>

        <button
          type="submit"
          disabled={!file}
          className={`w-full ${file ? 'bg-orange-600 hover:bg-orange-700' : 'bg-gray-400'} text-white font-medium py-3 px-4 rounded-xl transition-colors text-lg`}
        >
          {t.scanApp}
        </button>
      </form>
    </div>
  );
};

// Report Scam Component
const ReportScamView = ({ setCurrentView, t }) => {
  const [scamDetails, setScamDetails] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission process
    setTimeout(() => {
      alert('Scam reported successfully. Thank you for helping others stay safe.');
      setCurrentView('home');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <button 
          onClick={() => setCurrentView('home')}
          className="flex items-center text-blue-600 hover:text-blue-800 mr-4"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          {t.backToHome}
        </button>
        <h2 className="text-xl font-bold text-gray-800">{t.reportScam}</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-2" htmlFor="scam-details">
            Describe the scam you encountered
          </label>
          <textarea
            id="scam-details"
            value={scamDetails}
            onChange={(e) => setScamDetails(e.target.value)}
            placeholder="Explain how the scam worked, what methods were used, etc."
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-xl transition-colors text-lg"
        >
          {t.reportForOthers}
        </button>
      </form>
    </div>
  );
};

// Result View Component
const ResultView = ({ setCurrentView, t }) => {
  // Simulated risk assessment - in real app this would come from backend
  const riskLevel = Math.floor(Math.random() * 3); // 0: Safe, 1: Suspicious, 2: High Risk
  const riskLevels = ['safe', 'suspicious', 'high-risk'];
  const currentRisk = riskLevels[riskLevel];
  
  // Sample risk explanations
  const riskExplanations = {
    safe: "This item appears to be legitimate and safe to use. No known risks detected.",
    suspicious: "This item has some characteristics of potentially fraudulent activity. Exercise caution.",
    'high-risk': "This item is highly likely to be fraudulent. Avoid interacting with it."
  };
  
  // Sample action guidance
  const actionGuidance = [
    { id: 1, text: t.avoidClickingLinks, icon: '🔗' },
    { id: 2, text: t.dontShareOTP, icon: '🔒' },
    { id: 3, text: t.blockNumber, icon: '🚫' },
    { id: 4, text: t.reportCyberHelpline, icon: '🚨' }
  ];

  const getRiskColor = (level) => {
    switch(level) {
      case 'safe': return 'bg-green-100 text-green-800 border-green-200';
      case 'suspicious': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'high-risk': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRiskIcon = (level) => {
    switch(level) {
      case 'safe': return '🟢';
      case 'suspicious': return '🟡';
      case 'high-risk': return '🔴';
      default: return '⚪';
    }
  };

  const getRiskText = (level) => {
    switch(level) {
      case 'safe': return t.resultSafe;
      case 'suspicious': return t.resultSuspicious;
      case 'high-risk': return t.resultHighRisk;
      default: return 'Unknown';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <button 
          onClick={() => setCurrentView('home')}
          className="flex items-center text-blue-600 hover:text-blue-800 mr-4"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          {t.backToHome}
        </button>
        <h2 className="text-xl font-bold text-gray-800">{t.riskExplanation}</h2>
      </div>

      <div className={`border-2 rounded-2xl p-6 text-center ${getRiskColor(currentRisk)}`}>
        <div className="text-4xl mb-2">{getRiskIcon(currentRisk)}</div>
        <h3 className="text-2xl font-bold">{getRiskText(currentRisk)}</h3>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <h3 className="font-bold text-lg text-gray-800 mb-4">{t.riskExplanation}</h3>
        <p className="text-gray-700">{riskExplanations[currentRisk]}</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <h3 className="font-bold text-lg text-gray-800 mb-4">{t.whatToDoNow}</h3>
        <ul className="space-y-3">
          {actionGuidance.map(item => (
            <li key={item.id} className="flex items-start">
              <span className="text-xl mr-3">{item.icon}</span>
              <span className="text-gray-700">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-4">
        <button
          onClick={() => setCurrentView('home')}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-xl transition-colors text-lg"
        >
          {t.backToHome}
        </button>
      </div>
    </div>
  );
}

export default App;
