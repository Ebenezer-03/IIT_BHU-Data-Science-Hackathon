import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Upload, 
  User, 
  MapPin, 
  Target, 
  IndianRupee,
  Users,
  Sprout,
  ArrowLeft,
  Camera,
  FileText,
  CheckCircle
} from 'lucide-react';
import { mockCropRecommendations } from '@/data/mockData';

interface FarmerOnboardingProps {
  onBack: () => void;
  onNavigate: (section: string) => void;
  language: string;
}

export function FarmerOnboarding({ onBack, onNavigate, language }: FarmerOnboardingProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    experience: '',
    landSize: '',
    location: '',
    goal: '',
    budget: '',
    manpower: '',
    soilData: '',
    mainCrop: ''
  });
  const [uploadedSHC, setUploadedSHC] = useState(false);
  const [showRecommendations, setShowRecommendations] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSHCUpload = () => {
    setUploadedSHC(true);
    // Simulate OCR processing
    setTimeout(() => {
      setFormData(prev => ({
        ...prev,
        soilData: 'pH: 6.8, Nitrogen: Medium, Phosphorus: High, Potassium: Medium, Organic Carbon: 0.65%'
      }));
    }, 2000);
  };

  const generateRecommendations = () => {
    setShowRecommendations(true);
  };

  const nextStep = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      generateRecommendations();
    }
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  if (showRecommendations) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Button variant="ghost" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-2xl font-bold text-primary">
              {language === 'Hindi' ? 'फसल सिफारिशें 🌾' : 'Crop Recommendations 🌾'}
            </h1>
          </div>

          <div className="space-y-6">
            {mockCropRecommendations.map((rec, index) => (
              <Card key={index} className="shadow-medium">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Sprout className="h-5 w-5 text-success" />
                      {language === 'Hindi' ? rec.cropHindi : rec.crop}
                    </CardTitle>
                    <Badge variant="success" className="text-lg px-3 py-1">
                      {rec.suitability}% {language === 'Hindi' ? 'उपयुक्त' : 'Suitable'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2 text-success">
                        {language === 'Hindi' ? '✅ फायदे:' : '✅ Pros:'}
                      </h4>
                      <ul className="text-sm space-y-1">
                        {(language === 'Hindi' ? rec.prosHindi : rec.pros).map((pro, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-success">•</span>
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-2 text-warning">
                        {language === 'Hindi' ? '⚠️ नुकसान:' : '⚠️ Cons:'}
                      </h4>
                      <ul className="text-sm space-y-1">
                        {(language === 'Hindi' ? rec.consHindi : rec.cons).map((con, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-warning">•</span>
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-4 mt-6 p-4 bg-accent rounded-lg">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">
                        {language === 'Hindi' ? 'अपेक्षित उत्पादन' : 'Expected Yield'}
                      </p>
                      <p className="font-semibold">
                        {language === 'Hindi' ? rec.expectedYieldHindi : rec.expectedYield}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">
                        {language === 'Hindi' ? 'बाजार मूल्य' : 'Market Price'}
                      </p>
                      <p className="font-semibold text-success">₹{rec.marketPrice}/quintal</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">
                        {language === 'Hindi' ? 'निवेश' : 'Investment'}
                      </p>
                      <p className="font-semibold">
                        {language === 'Hindi' ? rec.investmentHindi : rec.investment}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-4">
            <Button 
              variant="primary" 
              size="lg" 
              onClick={() => onNavigate('market')}
            >
              <Target className="h-5 w-5 mr-2" />
              {language === 'Hindi' ? 'बाज़ार खोजें' : 'Find Market'}
            </Button>
            <Button 
              variant="harvest" 
              size="lg"
              onClick={() => onNavigate('schemes')}
            >
              <Users className="h-5 w-5 mr-2" />
              {language === 'Hindi' ? 'सरकारी योजनाएं' : 'Government Schemes'}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={step === 1 ? onBack : prevStep}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold text-primary">
            {language === 'Hindi' ? 'किसान पंजीकरण' : 'Farmer Registration'}
          </h1>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span>{language === 'Hindi' ? 'चरण' : 'Step'} {step}/5</span>
            <span>{Math.round((step / 5) * 100)}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="gradient-primary h-2 rounded-full transition-smooth" 
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
        </div>

        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle>
              {step === 1 && (language === 'Hindi' ? 'व्यक्तिगत जानकारी' : 'Personal Information')}
              {step === 2 && (language === 'Hindi' ? 'मिट्टी स्वास्थ्य कार्ड' : 'Soil Health Card')}
              {step === 3 && (language === 'Hindi' ? 'कृषि संदर्भ' : 'Farming Context')}
              {step === 4 && (language === 'Hindi' ? 'लक्ष्य और बजट' : 'Goals & Budget')}
              {step === 5 && (language === 'Hindi' ? 'फसल प्राथमिकताएं' : 'Crop Preferences')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {step === 1 && (
              <>
                <div>
                  <Label htmlFor="name">
                    {language === 'Hindi' ? 'पूरा नाम' : 'Full Name'}
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder={language === 'Hindi' ? 'अपना नाम दर्ज करें' : 'Enter your name'}
                  />
                </div>
                <div>
                  <Label htmlFor="mobile">
                    {language === 'Hindi' ? 'मोबाइल नंबर' : 'Mobile Number'}
                  </Label>
                  <Input
                    id="mobile"
                    value={formData.mobile}
                    onChange={(e) => handleInputChange('mobile', e.target.value)}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <Label htmlFor="experience">
                    {language === 'Hindi' ? 'कृषि अनुभव' : 'Farming Experience'}
                  </Label>
                  <select 
                    className="w-full p-2 border border-border rounded-lg bg-background"
                    value={formData.experience}
                    onChange={(e) => handleInputChange('experience', e.target.value)}
                  >
                    <option value="">
                      {language === 'Hindi' ? 'चुनें' : 'Select'}
                    </option>
                    <option value="new">
                      {language === 'Hindi' ? 'नया (0-2 साल)' : 'New (0-2 years)'}
                    </option>
                    <option value="experienced">
                      {language === 'Hindi' ? 'अनुभवी (2+ साल)' : 'Experienced (2+ years)'}
                    </option>
                  </select>
                </div>
              </>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="text-center p-6 border-2 border-dashed border-border rounded-lg">
                  {!uploadedSHC ? (
                    <div>
                      <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <h3 className="text-lg font-semibold mb-2">
                        {language === 'Hindi' 
                          ? 'मिट्टी स्वास्थ्य कार्ड अपलोड करें' 
                          : 'Upload Soil Health Card'}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {language === 'Hindi' 
                          ? 'अपना SHC अपलोड करें या मैन्युअल रूप से डेटा दर्ज करें' 
                          : 'Upload your SHC or enter data manually'}
                      </p>
                      <div className="space-y-2">
                        <Button variant="primary" onClick={handleSHCUpload}>
                          <Camera className="h-4 w-4 mr-2" />
                          {language === 'Hindi' ? 'फोटो लें' : 'Take Photo'}
                        </Button>
                        <Button variant="outline">
                          <FileText className="h-4 w-4 mr-2" />
                          {language === 'Hindi' ? 'फाइल चुनें' : 'Choose File'}
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <CheckCircle className="h-12 w-12 mx-auto mb-4 text-success" />
                      <h3 className="text-lg font-semibold mb-2 text-success">
                        {language === 'Hindi' ? 'SHC सफलतापूर्वक अपलोड हुआ!' : 'SHC Uploaded Successfully!'}
                      </h3>
                      {formData.soilData && (
                        <div className="mt-4 p-3 bg-success/10 border border-success/20 rounded-lg text-left">
                          <p className="text-sm font-medium mb-2">
                            {language === 'Hindi' ? 'निकाले गए मिट्टी डेटा:' : 'Extracted Soil Data:'}
                          </p>
                          <p className="text-sm">{formData.soilData}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
                
                {!uploadedSHC && (
                  <div>
                    <Label htmlFor="manual-soil">
                      {language === 'Hindi' 
                        ? 'या मैन्युअल रूप से मिट्टी डेटा दर्ज करें' 
                        : 'Or enter soil data manually'}
                    </Label>
                    <Textarea
                      id="manual-soil"
                      value={formData.soilData}
                      onChange={(e) => handleInputChange('soilData', e.target.value)}
                      placeholder={language === 'Hindi' 
                        ? 'pH, नाइट्रोजन, फास्फोरस आदि...' 
                        : 'pH, Nitrogen, Phosphorus, etc...'}
                    />
                  </div>
                )}
              </div>
            )}

            {step === 3 && (
              <>
                <div>
                  <Label htmlFor="landSize">
                    {language === 'Hindi' ? 'भूमि का आकार' : 'Land Size'}
                  </Label>
                  <Input
                    id="landSize"
                    value={formData.landSize}
                    onChange={(e) => handleInputChange('landSize', e.target.value)}
                    placeholder={language === 'Hindi' ? 'एकड़ में' : 'In acres'}
                  />
                </div>
                <div>
                  <Label htmlFor="location">
                    {language === 'Hindi' ? 'स्थान (जिला, गांव)' : 'Location (District, Village)'}
                  </Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    placeholder={language === 'Hindi' ? 'अपना स्थान दर्ज करें' : 'Enter your location'}
                  />
                </div>
                <div>
                  <Label htmlFor="manpower">
                    {language === 'Hindi' ? 'उपलब्ध श्रमिक' : 'Available Manpower'}
                  </Label>
                  <Input
                    id="manpower"
                    value={formData.manpower}
                    onChange={(e) => handleInputChange('manpower', e.target.value)}
                    placeholder={language === 'Hindi' ? 'श्रमिकों की संख्या' : 'Number of workers'}
                  />
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <div>
                  <Label htmlFor="goal">
                    {language === 'Hindi' ? 'कृषि लक्ष्य' : 'Farming Goal'}
                  </Label>
                  <select 
                    className="w-full p-2 border border-border rounded-lg bg-background"
                    value={formData.goal}
                    onChange={(e) => handleInputChange('goal', e.target.value)}
                  >
                    <option value="">
                      {language === 'Hindi' ? 'चुनें' : 'Select'}
                    </option>
                    <option value="profit">
                      {language === 'Hindi' ? 'लाभ कमाना' : 'Profit Maximization'}
                    </option>
                    <option value="sustainability">
                      {language === 'Hindi' ? 'टिकाऊ खेती' : 'Sustainable Farming'}
                    </option>
                    <option value="food-security">
                      {language === 'Hindi' ? 'खाद्य सुरक्षा' : 'Food Security'}
                    </option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="budget">
                    {language === 'Hindi' ? 'निवेश बजट (₹)' : 'Investment Budget (₹)'}
                  </Label>
                  <Input
                    id="budget"
                    value={formData.budget}
                    onChange={(e) => handleInputChange('budget', e.target.value)}
                    placeholder={language === 'Hindi' ? 'कुल बजट दर्ज करें' : 'Enter total budget'}
                  />
                </div>
              </>
            )}

            {step === 5 && (
              <>
                <div>
                  <Label htmlFor="mainCrop">
                    {language === 'Hindi' ? 'मुख्य फसल प्राथमिकता' : 'Main Crop Preference'}
                  </Label>
                  <select 
                    className="w-full p-2 border border-border rounded-lg bg-background"
                    value={formData.mainCrop}
                    onChange={(e) => handleInputChange('mainCrop', e.target.value)}
                  >
                    <option value="">
                      {language === 'Hindi' ? 'चुनें' : 'Select'}
                    </option>
                    <option value="wheat">
                      {language === 'Hindi' ? 'गेहूं' : 'Wheat'}
                    </option>
                    <option value="rice">
                      {language === 'Hindi' ? 'चावल' : 'Rice'}
                    </option>
                    <option value="vegetables">
                      {language === 'Hindi' ? 'सब्जियां' : 'Vegetables'}
                    </option>
                    <option value="mixed">
                      {language === 'Hindi' ? 'मिश्रित खेती' : 'Mixed Farming'}
                    </option>
                  </select>
                </div>
                <div className="p-4 bg-accent rounded-lg">
                  <h4 className="font-semibold mb-2">
                    {language === 'Hindi' ? '📋 आपकी जानकारी सारांश:' : '📋 Your Information Summary:'}
                  </h4>
                  <ul className="text-sm space-y-1">
                    <li><strong>{language === 'Hindi' ? 'नाम:' : 'Name:'}</strong> {formData.name}</li>
                    <li><strong>{language === 'Hindi' ? 'भूमि:' : 'Land:'}</strong> {formData.landSize} acres</li>
                    <li><strong>{language === 'Hindi' ? 'स्थान:' : 'Location:'}</strong> {formData.location}</li>
                    <li><strong>{language === 'Hindi' ? 'लक्ष्य:' : 'Goal:'}</strong> {formData.goal}</li>
                  </ul>
                </div>
              </>
            )}

            <Button 
              variant="primary" 
              className="w-full" 
              onClick={nextStep}
              disabled={
                (step === 1 && (!formData.name || !formData.mobile)) ||
                (step === 2 && !formData.soilData) ||
                (step === 3 && (!formData.landSize || !formData.location)) ||
                (step === 4 && (!formData.goal || !formData.budget)) ||
                (step === 5 && !formData.mainCrop)
              }
            >
              {step === 5 
                ? (language === 'Hindi' ? 'सिफारिशें प्राप्त करें' : 'Get Recommendations')
                : (language === 'Hindi' ? 'अगला' : 'Next')
              }
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}