/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { DocumentChecklist } from './components/DocumentChecklist';
import { LandmarkVisitGuide } from './components/LandmarkVisitGuide';
import { ReviewsAndCallback } from './components/ReviewsAndCallback';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { type ChecklistCategoryId } from './data/passportData';

export default function App() {
  const [activeChecklistCategory, setActiveChecklistCategory] =
    useState<ChecklistCategoryId>('fresh');
  const [selectedCallbackService, setSelectedCallbackService] = useState<string>(
    'Fresh Passport Application Filing'
  );

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectForChecklist = (categoryId: ChecklistCategoryId) => {
    setActiveChecklistCategory(categoryId);
    scrollToSection('checklist');
  };

  const handleSelectForCallback = (serviceTitle: string) => {
    setSelectedCallbackService(serviceTitle);
    scrollToSection('callback');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0F172A]">
      <Header onRequestCallback={() => scrollToSection('callback')} />
      <main className="flex-1">
        <HeroSection
          onRequestCallback={() => scrollToSection('callback')}
          onOpenChecklist={() => scrollToSection('checklist')}
        />
        <ServicesSection
          onSelectForChecklist={handleSelectForChecklist}
          onSelectForCallback={handleSelectForCallback}
        />
        <DocumentChecklist
          activeCategory={activeChecklistCategory}
          onChangeCategory={setActiveChecklistCategory}
          onRequestAssistanceForCategory={handleSelectForCallback}
        />
        <LandmarkVisitGuide />
        <ReviewsAndCallback preselectedService={selectedCallbackService} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
