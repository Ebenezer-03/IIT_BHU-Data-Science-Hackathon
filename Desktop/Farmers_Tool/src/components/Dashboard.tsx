import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Cloud, 
  Droplets, 
  Sun, 
  CloudRain, 
  Thermometer,
  CheckCircle,
  Clock,
  AlertTriangle,
  Sprout,
  TrendingUp,
  Users,
  MapPin
} from 'lucide-react';
import { weatherData, todaysTasks } from '@/data/mockData';

interface DashboardProps {
  onNavigate: (section: string) => void;
  language: string;
  farmerName?: string;
  location?: string;
}

export function Dashboard({ onNavigate, language, farmerName, location }: DashboardProps) {
  const [completedTasks, setCompletedTasks] = useState<string[]>(['3']);

  const toggleTask = (taskId: string) => {
    setCompletedTasks(prev => 
      prev.includes(taskId) 
        ? prev.filter(id => id !== taskId)
        : [...prev, taskId]
    );
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny': return <Sun className="h-6 w-6 text-yellow-500" />;
      case 'rainy': return <CloudRain className="h-6 w-6 text-blue-500" />;
      case 'partly cloudy': return <Cloud className="h-6 w-6 text-gray-500" />;
      default: return <Sun className="h-6 w-6 text-yellow-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'warning';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <div className="min-h-screen gradient-earth">
      {/* Header */}
      <div className="gradient-primary p-6 text-primary-foreground">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">
              {`Hello, ${farmerName || (language === 'Hindi' ? 'किसान' : 'Farmer')}!`} <span className="opacity-90">| {language === 'Hindi' ? `नमस्ते, ${farmerName || 'किसान'}!` : `Hello, ${farmerName || 'Farmer'}!`}</span>
            </h1>
            <p className="text-primary-foreground/80">
              {language === 'Hindi' 
                ? 'आज एक शानदार खेती का दिन है | Today is a great day for farming'
                : 'Today is a great day for farming | आज एक शानदार खेती का दिन है'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-primary-foreground/80">
              {language === 'Hindi' ? 'स्थान' : 'Location'}
            </p>
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">{location || 'Delhi, India'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Button 
            variant="primary" 
            size="lg" 
            className="h-20 flex-col"
            onClick={() => onNavigate('onboarding')}
          >
            <Sprout className="h-6 w-6 mb-2" />
            <span className="text-sm">
              {language === 'Hindi' ? 'मिट्टी जाँच' : 'Soil Check'}
            </span>
          </Button>
          
          <Button 
            variant="harvest" 
            size="lg" 
            className="h-20 flex-col"
            onClick={() => onNavigate('market')}
          >
            <TrendingUp className="h-6 w-6 mb-2" />
            <span className="text-sm">
              {language === 'Hindi' ? 'बाज़ार खोजें' : 'Find Market'}
            </span>
          </Button>
          
          <Button 
            variant="success" 
            size="lg" 
            className="h-20 flex-col"
            onClick={() => onNavigate('schemes')}
          >
            <Users className="h-6 w-6 mb-2" />
            <span className="text-sm">
              {language === 'Hindi' ? 'सरकारी योजना' : 'Govt Schemes'}
            </span>
          </Button>
          
          <Button 
            variant="earth" 
            size="lg" 
            className="h-20 flex-col"
            onClick={() => onNavigate('tasks')}
          >
            <CheckCircle className="h-6 w-6 mb-2" />
            <span className="text-sm">
              {language === 'Hindi' ? 'आज के काम' : "Today's Tasks"}
            </span>
          </Button>
        </div>

        {/* Weather Card */}
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {getWeatherIcon(weatherData.today.condition)}
              {language === 'Hindi' ? 'आज का मौसम' : "Today's Weather"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center">
                <Thermometer className="h-5 w-5 mx-auto mb-1 text-orange-500" />
                <p className="text-2xl font-bold">{weatherData.today.temperature}°C</p>
                <p className="text-sm text-muted-foreground">
                  {language === 'Hindi' ? 'तापमान' : 'Temperature'}
                </p>
              </div>
              <div className="text-center">
                <Droplets className="h-5 w-5 mx-auto mb-1 text-blue-500" />
                <p className="text-2xl font-bold">{weatherData.today.humidity}%</p>
                <p className="text-sm text-muted-foreground">
                  {language === 'Hindi' ? 'नमी' : 'Humidity'}
                </p>
              </div>
              <div className="text-center">
                <CloudRain className="h-5 w-5 mx-auto mb-1 text-blue-600" />
                <p className="text-2xl font-bold">{weatherData.today.rainfall}mm</p>
                <p className="text-sm text-muted-foreground">
                  {language === 'Hindi' ? 'बारिश' : 'Rainfall'}
                </p>
              </div>
              <div className="text-center">
                <div className="h-5 w-5 mx-auto mb-1 rounded-full bg-green-500"></div>
                <p className="text-2xl font-bold">{weatherData.today.windSpeed}</p>
                <p className="text-sm text-muted-foreground">
                  {language === 'Hindi' ? 'हवा km/h' : 'Wind km/h'}
                </p>
              </div>
            </div>
            <div className="mt-4 p-3 bg-accent rounded-lg">
              <p className="text-sm">
                <strong>
                  {language === 'Hindi' ? 'आज की सलाह: ' : "Today's Advice: "}
                </strong>
                {language === 'Hindi' 
                  ? 'मिट्टी में नमी की जाँच करें और शाम को पानी दें।'
                  : 'Check soil moisture and water crops in the evening.'}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Today's Tasks */}
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              {language === 'Hindi' ? 'आज के काम' : "Today's Tasks"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todaysTasks.map((task) => (
                <div 
                  key={task.id} 
                  className={`flex items-center gap-3 p-3 rounded-lg border transition-smooth cursor-pointer hover:bg-accent ${
                    completedTasks.includes(task.id) 
                      ? 'bg-success/10 border-success/20' 
                      : 'bg-background'
                  }`}
                  onClick={() => toggleTask(task.id)}
                >
                  <div className={`rounded-full p-1 ${
                    completedTasks.includes(task.id) 
                      ? 'bg-success text-success-foreground' 
                      : 'bg-muted'
                  }`}>
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  
                  <div className="flex-1">
                    <p className={`font-medium ${
                      completedTasks.includes(task.id) ? 'line-through text-muted-foreground' : ''
                    }`}>
                      {language === 'Hindi' ? task.taskHindi : task.task}
                    </p>
                    <p className="text-sm text-muted-foreground">{task.time}</p>
                  </div>
                  
                  <Badge variant={getPriorityColor(task.priority) as any}>
                    {task.priority}
                  </Badge>
                </div>
              ))}
            </div>
            
            <Button 
              variant="outline" 
              className="w-full mt-4"
              onClick={() => onNavigate('tasks')}
            >
              {language === 'Hindi' ? 'सभी काम देखें' : 'View All Tasks'}
            </Button>
          </CardContent>
        </Card>

        {/* Quick Tips */}
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              {language === 'Hindi' ? 'आज की सलाह' : 'Today\'s Tips'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
                <p className="text-sm">
                  <strong>💧 {language === 'Hindi' ? 'सिंचाई: ' : 'Irrigation: '}</strong>
                  {language === 'Hindi' 
                    ? 'कल बारिश का अनुमान है, सिंचाई स्थगित करें।'
                    : 'Rain expected tomorrow, postpone irrigation.'}
                </p>
              </div>
              
              <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
                <p className="text-sm">
                  <strong>🌱 {language === 'Hindi' ? 'फसल: ' : 'Crop: '}</strong>
                  {language === 'Hindi' 
                    ? 'गेहूं की फसल अच्छी दिख रही है, नियमित निगरानी जारी रखें।'
                    : 'Wheat crop looking good, continue regular monitoring.'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}