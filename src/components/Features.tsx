import React from 'react';
import { Card } from '@/components/ui/card';
import { Zap, Shield, Globe, Smartphone } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Instant Identification',
    description: 'Get breed results in seconds using advanced AI technology'
  },
  {
    icon: Shield,
    title: 'High Accuracy',
    description: 'Trained on thousands of cattle and buffalo images for precise results'
  },
  {
    icon: Globe,
    title: 'Global Breeds',
    description: 'Recognizes breeds from around the world including Indian, European, and American varieties'
  },
  {
    icon: Smartphone,
    title: 'Mobile Friendly',
    description: 'Works perfectly on all devices - desktop, tablet, and mobile'
  }
];

const Features: React.FC = () => {
  return (
    <div className="py-16 bg-gradient-to-br from-muted/30 to-accent/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose Our Breed Identifier?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Advanced AI technology meets agricultural expertise for the most accurate breed identification
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="p-6 text-center hover:shadow-strong transition-shadow border-2 border-transparent hover:border-primary/10">
                <div className="w-16 h-16 rounded-full bg-gradient-primary mx-auto mb-4 flex items-center justify-center">
                  <IconComponent className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Features;