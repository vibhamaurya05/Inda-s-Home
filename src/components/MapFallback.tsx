import { MapPin, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MapFallback = () => {
  const openGoogleMaps = () => {
    const address = encodeURIComponent("Shiv Dham Nagar Colony, Near Indian Oil Petrol Pump, Amra Khaira, Varanasi");
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
  };

  return (
    <div className="w-full h-full min-h-[400px] rounded-2xl bg-muted flex items-center justify-center">
      <div className="text-center p-8">
        <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-2">Inda's Home Location</h3>
        <p className="text-muted-foreground mb-6 max-w-md">
          Shiv Dham Nagar Colony, Near Indian Oil Petrol Pump, Amra Khaira, Varanasi
        </p>
        <div className="space-y-2 text-sm text-muted-foreground mb-6">
          <p>📍 Shiv Dham Nagar Colony</p>
          <p>📍 Near Indian Oil Petrol Pump</p>
          <p>📍 Amra Khaira, Varanasi</p>
          <p className="text-primary font-semibold">📱 +91 9452996848</p>
        </div>
        <Button onClick={openGoogleMaps} className="gap-2">
          <ExternalLink className="w-4 h-4" />
          Open in Google Maps
        </Button>
      </div>
    </div>
  );
};

export default MapFallback; 