import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import { 
  Users, 
  Shield, 
  Home as HomeIcon, 
  Star, 
  ArrowRight, 
  CheckCircle,
  Heart,
  Sparkles
} from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: Users,
      title: "Multi-Family Living",
      description: "Perfect solution for multiple families sharing one beautiful property"
    },
    {
      icon: Shield,
      title: "Secure & Safe",
      description: "Complete document verification and secure rental management"
    },
    {
      icon: HomeIcon,
      title: "Modern Amenities",
      description: "Well-equipped property with all essential facilities"
    },
    {
      icon: Star,
      title: "Professional Management",
      description: "Dedicated property management with 24/7 support"
    }
  ];

  const benefits = [
    "Transparent rent tracking",
    "Digital document management",
    "Community living experience",
    "Professional property maintenance",
    "Flexible rental terms",
    "Secure environment"
  ];

  return (
    <div className="min-h-screen">
      <SEO 
        title="Inda's Home"
        description="Welcome to Inda's Home. We provide a secure and peaceful rental space where multiple families can live under one roof. Transparent rent tracking, digital document management and professional property maintenance."
        keywords="rental space, multi-family living, secure rental, transparent rent tracking, digital document management, property maintenance, community living"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Inda's Home",
          "description": "Secure and peaceful rental space",
          "url": "https://indashome.com",
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "IN"
          },
          "serviceType": "Rental Property Management",
          "areaServed": "India",
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Rental Services",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Multi-Family Rental Space"
                }
              }
            ]
          }
        }}
      />
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <GlassCard variant="hero" glow className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Sparkles className="w-8 h-8 text-primary mr-3" />
              <h1 className="text-4xl md:text-6xl font-bold text-gradient">
              Welcome to Inda's Home
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            At Inda's Home, we offer a safe and peaceful rental space for multiple families under one roof.
            Whether you're a new tenant or a long-term resident, your comfort matters.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="glow">
                <Link to="/register">
                  <Heart className="w-5 h-5 mr-2" />
                  Join Our Community
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link to="/about">
                  Learn More
                </Link>
              </Button>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
              Why Choose Our Property?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            At Inda’s Home, we understand that a rental property is more than just walls and a roof — it’s where families grow, memories are made, and peace of mind matters.            
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <GlassCard key={index} className="text-center hover:scale-105 transition-transform duration-300">
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 glow">
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-6">
                Everything You Need for Comfortable Living
              </h2>
              {/* <p className="text-lg text-muted-foreground mb-8">
                Our comprehensive rental management system ensures a hassle-free living experience 
                for all our residents.
              </p> */}
              
              <div className="grid gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>

              <Button size="lg" asChild className="mt-8 glow">
                <Link to="/contact">
                  Get in Touch
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>

            <GlassCard className="p-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-secondary rounded-3xl flex items-center justify-center mx-auto mb-6 glow">
                  <HomeIcon className="w-10 h-10 text-secondary-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Ready to Move In?</h3>
                <p className="text-muted-foreground mb-6">
                  Join our community of families and experience the best in shared living.
                </p>
                <div className="space-y-3">
                  <Button asChild className="w-full">
                    <Link to="/register">Register as Family</Link>
                  </Button>
                  <Button variant="outline" asChild className="w-full">
                    <Link to="/login">Existing Member? Login</Link>
                  </Button>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border/20">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center mb-4">
            <HomeIcon className="w-6 h-6 text-primary mr-2" />
            <span className="text-xl font-bold text-gradient">Inda's Home</span>
          </div>
          <p className="text-muted-foreground">
            © 2025 Inda'sHome. Making shared living better for everyone.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;