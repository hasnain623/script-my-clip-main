import React from 'react';
import { Camera, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-muted/30 border-t border-border py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                <Camera className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">BreedID</h3>
                <p className="text-sm text-muted-foreground">AI Livestock Identifier</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-4 max-w-md">
              Advanced AI technology for instant cattle and buffalo breed identification. 
              Helping farmers, veterinarians, and livestock enthusiasts worldwide.
            </p>
            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>for the farming community</span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Instant ID</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">High Accuracy</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Global Breeds</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Mobile Ready</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 BreedID. All rights reserved. Empowering agriculture through AI.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;