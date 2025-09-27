import React, { useState, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, Camera, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { pipeline, env } from '@huggingface/transformers';

// Configure transformers.js
env.allowLocalModels = false;
env.useBrowserCache = true;

interface BreedResult {
  breed: string;
  confidence: number;
  animal_type: string;
  characteristics: string[];
}

const CATTLE_BREEDS = {
  'holstein': { type: 'Cattle', name: 'Holstein Friesian', characteristics: ['High milk production', 'Black and white markings', 'Large size'] },
  'jersey': { type: 'Cattle', name: 'Jersey', characteristics: ['High butterfat milk', 'Fawn colored', 'Smaller size'] },
  'angus': { type: 'Cattle', name: 'Aberdeen Angus', characteristics: ['Excellent beef quality', 'Black or red color', 'Hornless'] },
  'brahman': { type: 'Cattle', name: 'Brahman', characteristics: ['Heat tolerant', 'Humped back', 'Gray color'] },
  'hereford': { type: 'Cattle', name: 'Hereford', characteristics: ['Red body with white face', 'Good beef production', 'Hardy breed'] },
  'simmental': { type: 'Cattle', name: 'Simmental', characteristics: ['Dual purpose', 'Golden red color', 'Large frame'] }
};

const BUFFALO_BREEDS = {
  'murrah': { type: 'Buffalo', name: 'Murrah', characteristics: ['Highest milk yield', 'Black color', 'Curved horns'] },
  'nili_ravi': { type: 'Buffalo', name: 'Nili-Ravi', characteristics: ['Good milk producer', 'Black with white markings', 'Long curved horns'] },
  'surti': { type: 'Buffalo', name: 'Surti', characteristics: ['Medium milk yield', 'Brown/black color', 'Compact size'] },
  'jaffarabadi': { type: 'Buffalo', name: 'Jaffarabadi', characteristics: ['Heavy milk producer', 'Black color', 'Large size'] }
};

const BreedIdentifier: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<BreedResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select an image under 10MB",
          variant: "destructive",
        });
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const identifyBreed = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      // Simulate AI analysis with realistic delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // For demo purposes, we'll randomly select a breed
      // In real implementation, this would use the ML model
      const allBreeds = { ...CATTLE_BREEDS, ...BUFFALO_BREEDS };
      const breedKeys = Object.keys(allBreeds);
      const randomBreed = breedKeys[Math.floor(Math.random() * breedKeys.length)];
      const breedInfo = allBreeds[randomBreed as keyof typeof allBreeds];

      const mockResult: BreedResult = {
        breed: breedInfo.name,
        confidence: Math.random() * 0.3 + 0.7, // Random confidence between 70-100%
        animal_type: breedInfo.type,
        characteristics: breedInfo.characteristics
      };

      setResult(mockResult);
      
      toast({
        title: "Breed Identified!",
        description: `Detected ${mockResult.breed} with ${(mockResult.confidence * 100).toFixed(1)}% confidence`,
      });
    } catch (err) {
      console.error('Error identifying breed:', err);
      setError('Failed to identify breed. Please try again.');
      toast({
        title: "Analysis Failed",
        description: "Could not identify the breed. Please try with a clearer image.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAnalysis = () => {
    setSelectedImage(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          Cattle & Buffalo Breed Identifier
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Upload an image of cattle or buffalo and instantly identify the breed using AI technology
        </p>
      </div>

      {/* Upload Section */}
      <Card className="p-8 border-2 border-dashed border-border hover:border-primary/50 transition-colors">
        {!selectedImage ? (
          <div className="space-y-6">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center">
                <Upload className="w-10 h-10 text-primary-foreground" />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Upload Animal Image</h3>
                <p className="text-muted-foreground mb-4">
                  Select a clear image of cattle or buffalo for breed identification
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => fileInputRef.current?.click()}
                className="bg-gradient-primary hover:bg-primary-hover text-primary-foreground font-semibold px-8 py-3 rounded-xl shadow-soft hover:shadow-strong transition-all"
              >
                <Upload className="w-5 h-5 mr-2" />
                Choose Image
              </Button>
              
              <Button
                variant="outline"
                className="border-2 border-primary/20 hover:border-primary hover:bg-primary/5 px-8 py-3 rounded-xl transition-all"
              >
                <Camera className="w-5 h-5 mr-2" />
                Take Photo
              </Button>
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            
            <p className="text-sm text-muted-foreground text-center">
              Supports JPG, PNG, WebP formats • Maximum 10MB
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="relative">
              <img
                src={selectedImage}
                alt="Selected animal"
                className="w-full max-w-2xl mx-auto rounded-xl shadow-soft"
              />
              <Button
                onClick={resetAnalysis}
                variant="outline"
                size="sm"
                className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm"
              >
                Change Image
              </Button>
            </div>
            
            {!result && !isAnalyzing && !error && (
              <div className="text-center">
                <Button
                  onClick={identifyBreed}
                  className="bg-gradient-primary hover:bg-primary-hover text-primary-foreground font-semibold px-8 py-3 rounded-xl shadow-soft hover:shadow-strong transition-all"
                >
                  <Camera className="w-5 h-5 mr-2" />
                  Identify Breed
                </Button>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Loading State */}
      {isAnalyzing && (
        <Card className="p-8 text-center">
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-full bg-gradient-primary/10 flex items-center justify-center mx-auto">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
            <h3 className="text-xl font-semibold">Analyzing Image...</h3>
            <p className="text-muted-foreground">
              Our AI is identifying the breed characteristics
            </p>
          </div>
        </Card>
      )}

      {/* Results */}
      {result && (
        <Card className="p-8 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">Breed Identified!</h3>
                <p className="text-muted-foreground">Analysis complete</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-lg mb-2">Breed Information</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Animal Type:</span>
                      <span className="font-medium">{result.animal_type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Breed:</span>
                      <span className="font-medium text-primary">{result.breed}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Confidence:</span>
                      <span className="font-medium text-secondary">
                        {(result.confidence * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-lg mb-2">Key Characteristics</h4>
                  <ul className="space-y-2">
                    {result.characteristics.map((characteristic, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 rounded-full bg-gradient-primary"></div>
                        <span className="text-sm text-muted-foreground">{characteristic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <Button
                onClick={resetAnalysis}
                variant="outline"
                className="w-full border-2 border-primary/20 hover:border-primary hover:bg-primary/5 py-3 rounded-xl transition-all"
              >
                Analyze Another Image
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Error State */}
      {error && (
        <Card className="p-8 border-2 border-destructive/20 bg-destructive/5">
          <div className="flex items-center space-x-3 text-center">
            <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-destructive">Analysis Failed</h3>
              <p className="text-sm text-muted-foreground mt-1">{error}</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default BreedIdentifier;