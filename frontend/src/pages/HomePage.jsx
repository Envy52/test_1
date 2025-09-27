// Импортируем все ваши компоненты
import HeroSection from '../components/HeroSection';
import InfoSection from '../components/InfoSection';
import FeaturesSection from '../components/FeaturesSection';
import ReliabilitySection from '../components/ReliabilitySection';
import HowToStartSection from '../components/HowToStartSection';
import SupportSection from '../components/SupportSection'; 
import WaterQualitySection from '../components/WaterQualitySection'; 
import ContactForm from '../components/ContactForm';
import ServiceProducts from '../components/ServiceProducts';
import ArticlesSection from '../components/ArticlesSection';

// 👇 1. Импортируем наш новый компонент
import TeamSection from '../components/TeamSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <InfoSection />
      <FeaturesSection />
      <ReliabilitySection />
      <WaterQualitySection /> 

      {/* 👇 2. Вставляем компонент сюда */}
      <TeamSection />
      
      <HowToStartSection />
      <SupportSection />      
      <ServiceProducts />
      <ArticlesSection />
      <ContactForm />
    </>
  );
}