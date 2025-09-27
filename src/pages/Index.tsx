import React from 'react';
import Header from '@/components/Header';
import BreedIdentifier from '@/components/BreedIdentifier';
import Features from '@/components/Features';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-8 pb-16">
        <BreedIdentifier />
        <Features />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
