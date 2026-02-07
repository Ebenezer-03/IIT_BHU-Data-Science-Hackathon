import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dashboard } from '@/components/Dashboard';
import { FarmerOnboarding } from '@/components/FarmerOnboarding';
import { MarketFinder } from '@/components/MarketFinder';
import { GovernmentSchemes } from '@/components/GovernmentSchemes';
import { stateLanguages } from '@/data/mockData';

const Index = () => {
  const navigate = useNavigate();
  const [currentSection, setCurrentSection] = useState('dashboard');
  const [userLocation, setUserLocation] = useState('Delhi');
  const [language, setLanguage] = useState('English');
  const [farmerName, setFarmerName] = useState('');

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('krishi_isLoggedIn') === 'true';
    if (!isLoggedIn) {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    const name = localStorage.getItem('krishi_name');
    const state = localStorage.getItem('krishi_state');
    const lang = localStorage.getItem('krishi_language');
    if (name) setFarmerName(name);
    if (state) setUserLocation(state);
    if (lang) setLanguage(lang);

    // Simulate geolocation detection if state not set
    if (!state && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          // In a real app, you'd use reverse geocoding to get the state
          // For demo, we'll use Delhi as default
          const detectedState = 'Delhi';
          setUserLocation(detectedState);
          setLanguage(stateLanguages[detectedState] || 'English');
        },
        () => {
          // Fallback to Delhi if geolocation fails
          setUserLocation('Delhi');
        }
      );
    }
  }, []);

  const renderSection = () => {
    switch (currentSection) {
      case 'onboarding':
        return (
          <FarmerOnboarding 
            onBack={() => setCurrentSection('dashboard')}
            onNavigate={setCurrentSection}
            language={language}
          />
        );
      case 'market':
        return (
          <MarketFinder 
            onBack={() => setCurrentSection('dashboard')}
            language={language}
          />
        );
      case 'schemes':
        return (
          <GovernmentSchemes 
            onBack={() => setCurrentSection('dashboard')}
            language={language}
          />
        );
      default:
        return (
          <Dashboard 
            onNavigate={setCurrentSection}
            language={language}
            farmerName={farmerName}
            location={userLocation}
          />
        );
    }
  };

  return (
    <div className="min-h-screen">
      {renderSection()}
    </div>
  );
};

export default Index;
