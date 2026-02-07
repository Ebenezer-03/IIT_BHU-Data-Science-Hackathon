import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Search, 
  MapPin, 
  Phone, 
  TrendingUp, 
  Star,
  Filter,
  Building2,
  Truck,
  Globe
} from 'lucide-react';
import { mockMarkets } from '@/data/mockData';

interface MarketFinderProps {
  onBack: () => void;
  language: string;
}

export function MarketFinder({ onBack, language }: MarketFinderProps) {
  const [searchData, setSearchData] = useState({
    crop: '',
    quantity: '',
    location: ''
  });
  const [showResults, setShowResults] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');

  const handleSearch = () => {
    if (searchData.crop && searchData.quantity) {
      setShowResults(true);
    }
  };

  const filteredMarkets = mockMarkets.filter(market => {
    if (selectedFilter === 'all') return true;
    return market.type === selectedFilter;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'wholesaler': return <Building2 className="h-4 w-4" />;
      case 'retailer': return <Truck className="h-4 w-4" />;
      case 'exporter': return <Globe className="h-4 w-4" />;
      default: return <Building2 className="h-4 w-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    const labels = {
      wholesaler: language === 'Hindi' ? 'थोक व्यापारी' : 'Wholesaler',
      retailer: language === 'Hindi' ? 'खुदरा व्यापारी' : 'Retailer',
      exporter: language === 'Hindi' ? 'निर्यातक' : 'Exporter'
    };
    return labels[type as keyof typeof labels] || type;
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold text-primary">
            {language === 'Hindi' ? 'बाज़ार खोजें 🏪' : 'Market Finder 🏪'}
          </h1>
        </div>

        {!showResults ? (
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                {language === 'Hindi' ? 'अपनी फसल की जानकारी दें' : 'Enter Your Crop Information'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="crop">
                  {language === 'Hindi' ? 'फसल का नाम' : 'Crop Name'}
                </Label>
                <Input
                  id="crop"
                  value={searchData.crop}
                  onChange={(e) => setSearchData(prev => ({ ...prev, crop: e.target.value }))}
                  placeholder={language === 'Hindi' ? 'गेहूं, चावल, टमाटर...' : 'Wheat, Rice, Tomato...'}
                />
              </div>
              
              <div>
                <Label htmlFor="quantity">
                  {language === 'Hindi' ? 'मात्रा (क्विंटल में)' : 'Quantity (in Quintals)'}
                </Label>
                <Input
                  id="quantity"
                  value={searchData.quantity}
                  onChange={(e) => setSearchData(prev => ({ ...prev, quantity: e.target.value }))}
                  placeholder={language === 'Hindi' ? 'जैसे: 100' : 'e.g., 100'}
                />
              </div>
              
              <div>
                <Label htmlFor="location">
                  {language === 'Hindi' ? 'आपका स्थान' : 'Your Location'}
                </Label>
                <Input
                  id="location"
                  value={searchData.location}
                  onChange={(e) => setSearchData(prev => ({ ...prev, location: e.target.value }))}
                  placeholder={language === 'Hindi' ? 'दिल्ली, भारत' : 'Delhi, India'}
                />
              </div>

              <div className="p-4 bg-accent rounded-lg">
                <h4 className="font-semibold mb-2">
                  {language === 'Hindi' ? '💡 सुझाव:' : '💡 Tips:'}
                </h4>
                <ul className="text-sm space-y-1">
                  <li>• {language === 'Hindi' ? 'सटीक फसल का नाम दें' : 'Enter accurate crop name'}</li>
                  <li>• {language === 'Hindi' ? 'वर्तमान मात्रा बताएं' : 'Mention current quantity available'}</li>
                  <li>• {language === 'Hindi' ? 'नजदीकी बाजार देखने के लिए स्थान दें' : 'Provide location for nearby markets'}</li>
                </ul>
              </div>

              <Button 
                variant="primary" 
                className="w-full" 
                onClick={handleSearch}
                disabled={!searchData.crop || !searchData.quantity}
              >
                <Search className="h-4 w-4 mr-2" />
                {language === 'Hindi' ? 'बाज़ार खोजें' : 'Find Markets'}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Search Summary */}
            <Card className="shadow-soft">
              <CardContent className="p-4">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-sm">
                      <strong>{searchData.crop}</strong>
                    </Badge>
                    <Badge variant="outline" className="text-sm">
                      {searchData.quantity} {language === 'Hindi' ? 'क्विंटल' : 'quintals'}
                    </Badge>
                    <Badge variant="outline" className="text-sm">
                      <MapPin className="h-3 w-3 mr-1" />
                      {searchData.location || 'Delhi'}
                    </Badge>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setShowResults(false)}
                  >
                    {language === 'Hindi' ? 'संपादित करें' : 'Edit Search'}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              <Button 
                variant={selectedFilter === 'all' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedFilter('all')}
              >
                <Filter className="h-4 w-4 mr-1" />
                {language === 'Hindi' ? 'सभी' : 'All'}
              </Button>
              <Button 
                variant={selectedFilter === 'wholesaler' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedFilter('wholesaler')}
              >
                <Building2 className="h-4 w-4 mr-1" />
                {language === 'Hindi' ? 'थोक व्यापारी' : 'Wholesaler'}
              </Button>
              <Button 
                variant={selectedFilter === 'retailer' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedFilter('retailer')}
              >
                <Truck className="h-4 w-4 mr-1" />
                {language === 'Hindi' ? 'खुदरा व्यापारी' : 'Retailer'}
              </Button>
              <Button 
                variant={selectedFilter === 'exporter' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedFilter('exporter')}
              >
                <Globe className="h-4 w-4 mr-1" />
                {language === 'Hindi' ? 'निर्यातक' : 'Exporter'}
              </Button>
            </div>

            {/* Market Price Trend */}
            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-success" />
                  {language === 'Hindi' ? 'बाज़ार मूल्य ट्रेंड' : 'Market Price Trend'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-success/10 rounded-lg">
                    <p className="text-2xl font-bold text-success">₹{Math.max(...filteredMarkets.map(m => m.pricePerKg))}</p>
                    <p className="text-sm text-muted-foreground">
                      {language === 'Hindi' ? 'उच्चतम मूल्य' : 'Highest Price'}
                    </p>
                  </div>
                  <div className="text-center p-3 bg-warning/10 rounded-lg">
                    <p className="text-2xl font-bold text-warning">₹{Math.min(...filteredMarkets.map(m => m.pricePerKg))}</p>
                    <p className="text-sm text-muted-foreground">
                      {language === 'Hindi' ? 'न्यूनतम मूल्य' : 'Lowest Price'}
                    </p>
                  </div>
                  <div className="text-center p-3 bg-accent rounded-lg">
                    <p className="text-2xl font-bold">₹{Math.round(filteredMarkets.reduce((acc, m) => acc + m.pricePerKg, 0) / filteredMarkets.length)}</p>
                    <p className="text-sm text-muted-foreground">
                      {language === 'Hindi' ? 'औसत मूल्य' : 'Average Price'}
                    </p>
                  </div>
                  <div className="text-center p-3 bg-primary/10 rounded-lg">
                    <p className="text-2xl font-bold text-primary">+5%</p>
                    <p className="text-sm text-muted-foreground">
                      {language === 'Hindi' ? 'सप्ताह की वृद्धि' : 'Weekly Growth'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Market Results */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">
                {language === 'Hindi' 
                  ? `${filteredMarkets.length} बाज़ार मिले` 
                  : `${filteredMarkets.length} Markets Found`}
              </h3>
              
              {filteredMarkets.map((market) => (
                <Card key={market.id} className="shadow-medium hover:shadow-strong transition-smooth">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-semibold">{market.name}</h3>
                          <Badge variant="outline" className="text-xs">
                            {getTypeIcon(market.type)}
                            <span className="ml-1">{getTypeLabel(market.type)}</span>
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>{market.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span>{market.distance} km</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                            <span>{market.rating}</span>
                          </div>
                        </div>
                        
                        <p className="text-sm text-muted-foreground">
                          {language === 'Hindi' ? 'स्वीकृत फसलें: ' : 'Accepted crops: '}
                          {market.acceptedCrops.join(', ')}
                        </p>
                      </div>
                      
                      <div className="text-center md:text-right">
                        <div className="text-2xl font-bold text-success mb-1">
                          ₹{market.pricePerKg}
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          {language === 'Hindi' ? 'प्रति किलो' : 'per kg'}
                        </p>
                        
                        <div className="space-y-2">
                          <Button variant="primary" size="sm" className="w-full md:w-auto">
                            <Phone className="h-4 w-4 mr-1" />
                            {language === 'Hindi' ? 'कॉल करें' : 'Call Buyer'}
                          </Button>
                          <Button variant="outline" size="sm" className="w-full md:w-auto">
                            {language === 'Hindi' ? 'संपर्क भेजें' : 'Send Inquiry'}
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    {/* Estimated Earnings */}
                    <div className="mt-4 p-3 bg-success/10 border border-success/20 rounded-lg">
                      <p className="text-sm">
                        <strong>
                          {language === 'Hindi' ? '💰 अनुमानित कमाई: ' : '💰 Estimated Earnings: '}
                        </strong>
                        ₹{(parseFloat(searchData.quantity) * market.pricePerKg * 100).toLocaleString()}
                        <span className="text-muted-foreground ml-2">
                          ({searchData.quantity} {language === 'Hindi' ? 'क्विंटल × ₹' : 'quintals × ₹'}{market.pricePerKg}/kg)
                        </span>
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}