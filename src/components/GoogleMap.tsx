import { useEffect, useRef, useState } from 'react';
import MapFallback from './MapFallback';

interface GoogleMapProps {
  className?: string;
}

const GoogleMap = ({ className = '' }: GoogleMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markerRef = useRef<google.maps.Marker | null>(null);
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    // Load Google Maps script
    const loadGoogleMapsScript = () => {
      const script = document.createElement('script');
      const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'YOUR_GOOGLE_MAPS_API_KEY';
      
      // If no API key is provided, show fallback
      if (!apiKey || apiKey === 'YOUR_GOOGLE_MAPS_API_KEY') {
        setShowFallback(true);
        return;
      }
      
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = initMap;
      script.onerror = () => setShowFallback(true);
      document.head.appendChild(script);
    };

    const initMap = () => {
      if (!mapRef.current) return;

      try {
        // Inda's Home coordinates (approximate for Varanasi area)
        const location = { lat: 25.3176, lng: 82.9739 };

        const map = new google.maps.Map(mapRef.current, {
          center: location,
          zoom: 15,
          mapTypeId: google.maps.MapTypeId.ROADMAP,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
          zoomControl: true,
          styles: [
            {
              featureType: 'poi',
              elementType: 'labels',
              stylers: [{ visibility: 'off' }]
            }
          ]
        });

        // Add marker for Inda's Home
        const marker = new google.maps.Marker({
          position: location,
          map: map,
          title: "Inda's Home",
          icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="16" fill="#3b82f6"/>
                <path d="M16 8L24 16L16 24L8 16L16 8Z" fill="white"/>
              </svg>
            `),
            scaledSize: new google.maps.Size(32, 32),
            anchor: new google.maps.Point(16, 16)
          }
        });

        // Add info window
        const infoWindow = new google.maps.InfoWindow({
          content: `
            <div style="padding: 10px; max-width: 200px;">
              <h3 style="margin: 0 0 5px 0; color: #3b82f6; font-weight: bold;">Inda's Home</h3>
              <p style="margin: 0; font-size: 12px; color: #666;">
                Shiv Dham Nagar Colony<br/>
                Near Indian Oil Petrol Pump<br/>
                Amra Khaira, Varanasi
              </p>
              <p style="margin: 5px 0 0 0; font-size: 12px; color: #3b82f6;">
                📱 +91 9452996848
              </p>
            </div>
          `
        });

        marker.addListener('click', () => {
          infoWindow.open(map, marker);
        });

        mapInstanceRef.current = map;
        markerRef.current = marker;
      } catch (error) {
        console.error('Error initializing Google Maps:', error);
        setShowFallback(true);
      }
    };

    // Check if Google Maps is already loaded
    if (window.google && window.google.maps) {
      initMap();
    } else {
      loadGoogleMapsScript();
    }

    return () => {
      if (markerRef.current) {
        markerRef.current.setMap(null);
      }
    };
  }, []);

  if (showFallback) {
    return <MapFallback />;
  }

  return (
    <div 
      ref={mapRef} 
      className={`w-full h-full min-h-[400px] rounded-2xl ${className}`}
      style={{ minHeight: '400px' }}
    />
  );
};

export default GoogleMap; 