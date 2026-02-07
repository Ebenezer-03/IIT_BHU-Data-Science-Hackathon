import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Select, 
  SelectTrigger, 
  SelectValue, 
  SelectContent, 
  SelectItem 
} from '@/components/ui/select';
import { stateLanguages } from '@/data/mockData';
import { MapPin } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [state, setState] = useState('');
  const [language, setLanguage] = useState('');
  
  const states = useMemo(() => Object.keys(stateLanguages), []);
  const languages = useMemo(() => Array.from(new Set(Object.values(stateLanguages))), []);

  useEffect(() => {
    document.title = 'Farmers Assistant ';
  }, []);

  useEffect(() => {
    if (state && stateLanguages[state]) {
      setLanguage(stateLanguages[state]);
    }
  }, [state]);

  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          // Demo: set to Delhi since reverse geocoding isn't implemented
          setState('Delhi');
          setLanguage(stateLanguages['Delhi']);
        },
        () => {
          setState('Delhi');
          setLanguage(stateLanguages['Delhi']);
        }
      );
    } else {
      setState('Delhi');
      setLanguage(stateLanguages['Delhi']);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const chosenState = state || 'Delhi';
    const chosenLang = language || stateLanguages[chosenState] || 'English';

    localStorage.setItem('krishi_isLoggedIn', 'true');
    localStorage.setItem('krishi_name', name.trim());
    localStorage.setItem('krishi_state', chosenState);
    localStorage.setItem('krishi_language', chosenLang);

    navigate('/');
  };

  return (
    <div className="min-h-screen gradient-earth p-4 flex items-center justify-center">
      <Card className="w-full max-w-md shadow-medium">
        <CardHeader>
          <CardTitle className="text-center">
            Login | लॉगिन
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name | पूरा नाम</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Ramesh Kumar" />
            </div>
            <div>
              <Label htmlFor="mobile">Mobile Number (optional) | मोबाइल नंबर (वैकल्पिक)</Label>
              <Input id="mobile" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="+91 98765 43210" />
            </div>
            <div className="grid grid-cols-1 gap-3">
              <div>
                <Label>State | राज्य</Label>
                <Select value={state} onValueChange={(v) => setState(v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select state | राज्य चुनें" />
                  </SelectTrigger>
                  <SelectContent>
                    {states.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button type="button" variant="outline" className="mt-2 w-full" onClick={detectLocation}>
                  <MapPin className="h-4 w-4 mr-2" /> Use my location | मेरा स्थान उपयोग करें
                </Button>
              </div>
              <div>
                <Label>Preferred Local Language | स्थानीय भाषा</Label>
                <Select value={language} onValueChange={(v) => setLanguage(v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select language | भाषा चुनें" />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((l) => (
                      <SelectItem key={l} value={l}>{l}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground mt-1">
                  App will show both English and your local language side-by-side.
                </p>
              </div>
            </div>

            <Button type="submit" variant="primary" className="w-full mt-2">
              Continue | जारी रखें
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
