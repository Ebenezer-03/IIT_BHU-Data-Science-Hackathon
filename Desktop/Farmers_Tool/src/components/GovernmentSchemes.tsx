import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  ExternalLink, 
  CheckCircle, 
  AlertTriangle,
  FileText,
  Users,
  IndianRupee,
  MapPin,
  Phone
} from 'lucide-react';
import { mockSchemes } from '@/data/mockData';

interface GovernmentSchemesProps {
  onBack: () => void;
  language: string;
}

export function GovernmentSchemes({ onBack, language }: GovernmentSchemesProps) {
  const [selectedState, setSelectedState] = useState('Delhi');
  const [showCropFailure, setShowCropFailure] = useState(false);

  const states = [
    'Delhi', 'Punjab', 'Haryana', 'Uttar Pradesh', 
    'Tamil Nadu', 'Karnataka', 'Maharashtra', 'Gujarat'
  ];

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold text-primary">
            {language === 'Hindi' ? 'सरकारी योजनाएं 🏛️' : 'Government Schemes 🏛️'}
          </h1>
        </div>

        {/* State Selection */}
        <Card className="shadow-medium mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              {language === 'Hindi' ? 'अपना राज्य चुनें' : 'Select Your State'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {states.map((state) => (
                <Button
                  key={state}
                  variant={selectedState === state ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedState(state)}
                >
                  {state}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Crop Failure Support */}
        <Card className="shadow-medium mb-6 border-warning/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-warning">
              <AlertTriangle className="h-5 w-5" />
              {language === 'Hindi' ? 'फसल खराब हुई है?' : 'Crop Failed?'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              {language === 'Hindi' 
                ? 'यदि आपकी फसल खराब हुई है, तो तुरंत सहायता प्राप्त करने के लिए नीचे क्लिक करें।'
                : 'If your crop has failed, click below to get immediate assistance.'}
            </p>
            <Button 
              variant="warning" 
              onClick={() => setShowCropFailure(!showCropFailure)}
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              {language === 'Hindi' ? 'फसल नुकसान सहायता' : 'Crop Loss Support'}
            </Button>
            
            {showCropFailure && (
              <div className="mt-4 p-4 bg-warning/10 border border-warning/20 rounded-lg">
                <h4 className="font-semibold mb-2">
                  {language === 'Hindi' ? 'तत्काल करने योग्य कार्य:' : 'Immediate Actions:'}
                </h4>
                <ul className="text-sm space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                    <span>
                      {language === 'Hindi' 
                        ? 'नुकसान की तस्वीरें खींचें और दस्तावेज़ तैयार करें'
                        : 'Take photos of damage and prepare documentation'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                    <span>
                      {language === 'Hindi' 
                        ? 'तहसीलदार कार्यालय में तुरंत रिपोर्ट दर्ज करें'
                        : 'Report immediately to Tehsildar office'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                    <span>
                      {language === 'Hindi' 
                        ? 'फसल बीमा कंपनी को सूचित करें (यदि बीमा है)'
                        : 'Inform crop insurance company (if insured)'}
                    </span>
                  </li>
                </ul>
                
                <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Phone className="h-4 w-4 text-destructive" />
                    <strong className="text-destructive">
                      {language === 'Hindi' ? 'आपातकालीन हेल्पलाइन:' : 'Emergency Helpline:'}
                    </strong>
                  </div>
                  <p className="text-sm">
                    <strong>Kisan Call Center:</strong> 1800-180-1551<br />
                    <strong>PM-Kisan Helpline:</strong> 155261
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Available Schemes */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold">
            {language === 'Hindi' 
              ? `${selectedState} में उपलब्ध योजनाएं` 
              : `Available Schemes in ${selectedState}`}
          </h3>
          
          {mockSchemes.map((scheme) => (
            <Card key={scheme.id} className="shadow-medium">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">
                      {language === 'Hindi' ? scheme.nameHindi : scheme.name}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {language === 'Hindi' ? scheme.descriptionHindi : scheme.description}
                    </p>
                  </div>
                  <Badge variant="success" className="text-sm px-3 py-1">
                    {language === 'Hindi' ? 'सक्रिय योजना' : 'Active Scheme'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Benefits */}
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2 text-success">
                      <IndianRupee className="h-4 w-4" />
                      {language === 'Hindi' ? 'लाभ:' : 'Benefits:'}
                    </h4>
                    <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
                      <p className="text-sm">
                        {language === 'Hindi' ? scheme.benefitHindi : scheme.benefit}
                      </p>
                    </div>
                  </div>
                  
                  {/* Eligibility */}
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      {language === 'Hindi' ? 'पात्रता:' : 'Eligibility:'}
                    </h4>
                    <ul className="text-sm space-y-1">
                      {(language === 'Hindi' ? scheme.eligibilityHindi : scheme.eligibility).map((criteria, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                          {criteria}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {/* Application Button */}
                <div className="mt-6 p-4 bg-accent rounded-lg">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">
                        {language === 'Hindi' ? 'आवेदन करने के लिए तैयार हैं?' : 'Ready to Apply?'}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {language === 'Hindi' 
                          ? 'सरकारी पोर्टल पर जाकर ऑनलाइन आवेदन करें।'
                          : 'Apply online through the government portal.'}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Button variant="primary" className="w-full md:w-auto">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        {language === 'Hindi' ? 'ऑनलाइन आवेदन करें' : 'Apply Online'}
                      </Button>
                      <Button variant="outline" size="sm" className="w-full md:w-auto">
                        <FileText className="h-4 w-4 mr-2" />
                        {language === 'Hindi' ? 'दस्तावेज़ सूची' : 'Document List'}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Support */}
        <Card className="shadow-medium mt-8">
          <CardHeader>
            <CardTitle>
              {language === 'Hindi' ? 'अतिरिक्त सहायता चाहिए?' : 'Need Additional Support?'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 border border-border rounded-lg">
                <h4 className="font-semibold mb-2">
                  {language === 'Hindi' ? '📞 हेल्पलाइन नंबर' : '📞 Helpline Numbers'}
                </h4>
                <ul className="text-sm space-y-1">
                  <li><strong>Kisan Call Center:</strong> 1800-180-1551</li>
                  <li><strong>PM-Kisan:</strong> 155261</li>
                  <li><strong>Soil Health Card:</strong> 1800-180-1551</li>
                </ul>
              </div>
              
              <div className="p-4 border border-border rounded-lg">
                <h4 className="font-semibold mb-2">
                  {language === 'Hindi' ? '🏢 स्थानीय कार्यालय' : '🏢 Local Offices'}
                </h4>
                <ul className="text-sm space-y-1">
                  <li>• {language === 'Hindi' ? 'जिला कलेक्टर कार्यालय' : 'District Collector Office'}</li>
                  <li>• {language === 'Hindi' ? 'कृषि विभाग' : 'Agriculture Department'}</li>
                  <li>• {language === 'Hindi' ? 'तहसील कार्यालय' : 'Tehsil Office'}</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}