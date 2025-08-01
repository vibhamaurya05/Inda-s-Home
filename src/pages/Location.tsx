import Navigation from "@/components/Navigation";
import { GlassCard } from "@/components/ui/glass-card";
import SEO from "@/components/SEO";
import GoogleMap from "@/components/GoogleMap";
import { 
  MapPin, 
  Bus, 
  GraduationCap, 
  ShoppingCart, 
  Hospital, 
  Coffee,
  Train,
  Plane
} from "lucide-react";

const Location = () => {
  const nearbyPlaces = [
    {
      icon: Bus,
      category: "Transportation",
      places: [
        { name: "City Bus Stand", distance: "0.5 km" },
        { name: "Banaras Railway Station", distance: "5 km" },
        { name: "Auto Stand", distance: "0.5 km" }
      ]
    },
    {
      icon: GraduationCap,
      category: "Education",
      places: [
        { name: "Gyan Deep academy", distance: "2 km" },
        { name: "Aryan International School", distance: "1.5 km" },
        { name: "Delhi Public School", distance: "2 km" }
      ]
    },
    {
      icon: ShoppingCart,
      category: "Shopping",
      places: [
        { name: "Market", distance: "1.5 km" },
        { name: "Shopping Mall", distance: "0.5 km" },
        { name: "Grocery Stores", distance: "0.2 km" }
      ]
    },
    {
      icon: Hospital,
      category: "Healthcare",
      places: [
        { name: "Medica Hospital", distance: "0.2 km" },
        { name: "Versova Hospital", distance: "0.3 km" },
        { name: "Metro Hospital", distance: "0.4 km" }
      ]
    },
    {
      icon: Coffee,
      category: "Dining & Entertainment",
      places: [
        { name: "Food Court", distance: "0.6 km" },
        { name: "Restaurants", distance: "0.4 km" },
       
      ]
    },
    {
      icon: Train,
      category: "Major Connections",
      places: [
        { name: "Railway Station", distance: "5 km" },
        
        { name: "Highway Access", distance: "1.0 km" }
      ]
    }
  ];

  const highlights = [
    "Located in peaceful residential area",
    "Well-connected to major city centers",
    "Safe neighborhood with 24/7 security",
    "Easy access to daily necessities",
    "Good public transportation network",
    "Family-friendly environment"
  ];

  return (
    <div className="min-h-screen">
      <SEO 
        title="Location - Find Inda's Home in Varanasi"
        description="Find Inda's Home location in Shiv Dham Nagar Colony, Near Indian Oil Petrol Pump, Amra Khaira, Varanasi. Prime location with excellent connectivity to all major landmarks."
        keywords="Inda's Home location, Varanasi rental, Shiv Dham Nagar Colony, Indian Oil Petrol Pump, Amra Khaira, property location, nearby amenities"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Place",
          "name": "Inda's Home",
          "description": "Secure and peaceful rental space in Varanasi",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Shiv Dham Nagar Colony, Near Indian Oil Petrol Pump",
            "addressLocality": "Amra Khaira",
            "addressRegion": "Varanasi",
            "addressCountry": "IN"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "25.3176",
            "longitude": "82.9739"
          },
          "telephone": "+91-9452996848"
        }}
      />
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <GlassCard variant="hero" glow className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 text-primary mr-3" />
              <h1 className="text-4xl md:text-6xl font-bold text-gradient">
                Prime Location
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Strategically located in the heart of the city with excellent connectivity 
              to all major landmarks and amenities.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
              Find Us Here
            </h2>
            <p className="text-lg text-muted-foreground">
              Shiv Dham Nagar Colony, Near Indian Oil Petrol Pump, Amra Khaira, Varanasi
            </p>
          </div>

          <GlassCard className="p-4 mb-12" glow>
            <div className="w-full h-96 rounded-2xl overflow-hidden">
              <GoogleMap className="w-full h-full" />
            </div>
          </GlassCard>

          {/* Address Card */}
          <GlassCard className="p-8 max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 glow">
              <MapPin className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Complete Address</h3>
            <div className="text-lg space-y-2 text-muted-foreground">
              <p><strong className="text-foreground">Inda's Home</strong></p>
              <p>Shiv Dham Nagar Colony</p>
              <p>Near Indian Oil Petrol Pump</p>
              <p>Amra Khaira, Varanasi</p>
              <p className="text-primary font-semibold mt-4">📱 +91 9452996848</p>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Nearby Places */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
              What's Nearby?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need for daily life is within easy reach from our property.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearbyPlaces.map((category, index) => {
              const Icon = category.icon;
              return (
                <GlassCard key={index} className="p-6 hover:scale-105 transition-transform duration-300">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center glow">
                      <Icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold">{category.category}</h3>
                  </div>

                  <div className="space-y-3">
                    {category.places.map((place, placeIndex) => (
                      <div key={placeIndex} className="flex justify-between items-center">
                        <span className="text-foreground">{place.name}</span>
                        <span className="text-primary font-semibold text-sm">
                          {place.distance}
                        </span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location Highlights */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <GlassCard className="p-8">
              <h2 className="text-3xl font-bold text-gradient mb-6">
                Why This Location?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our property is situated in one of the most sought-after residential areas, 
                offering the perfect balance of urban convenience and peaceful living.
              </p>
              
              <div className="space-y-4">
                {highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-foreground">{highlight}</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            <div className="grid gap-6">
              {/* <GlassCard className="p-6 text-center">
                <Plane className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Airport Access</h3>
                <p className="text-muted-foreground">Direct connectivity to IGI Airport via metro and highway</p>
              </GlassCard> */}

              <GlassCard className="p-6 text-center">
                <Train className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Railway Station</h3>
                <p className="text-muted-foreground">Easy access to Banaras Railway Station and Varanasi Junction</p>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Location;