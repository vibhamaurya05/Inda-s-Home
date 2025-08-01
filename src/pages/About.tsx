import Navigation from "@/components/Navigation";
import { GlassCard } from "@/components/ui/glass-card";
import SEO from "@/components/SEO";
import { 
  Home as HomeIcon, 
  Users, 
  Shield, 
  Award,
  Clock,
  CheckCircle,
  Star,
  Heart
} from "lucide-react";

const About = () => {
  const propertyFeatures = [
    {
      icon: Users,
      title: "4 Family Units",
      description: "Spacious accommodations for up to 4 families"
    },
    {
      icon: Shield,
      title: "24/7 Security",
      description: "Round-the-clock security and safety measures"
    },
    {
      icon: Award,
      title: "Premium Amenities",
      description: "Modern facilities and well-maintained spaces"
    },
    {
      icon: Clock,
      title: "Professional Management",
      description: "Dedicated property management team"
    }
  ];

  const rules = [
    "Maintain cleanliness in common areas",
    "Respect quiet hours (10 PM - 7 AM)",
    "No smoking inside the property",
    "Prior approval required for guests",
    // "Rent payment by 5th of every month",
    "Please pay the rent on time",
    "Report maintenance issues promptly"
  ];

  const benefits = [
    "Fully furnished accommodations",
    "High-speed internet connectivity",
    "Power backup facilities",
    "Regular housekeeping services",
    "Maintenance and repairs included",
    "Community events and activities"
  ];

  return (
    <div className="min-h-screen">
      <SEO 
        title="About Us - Inda's Home Property and Services"
        description="Learn about Inda's Home. Our vision, property features, rules and benefits. 4 family units, 24/7 security, premium amenities and professional management."
        keywords="Inda's Home, property features, multi-family units, 24/7 security, premium amenities, professional management, community living, rental rules"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Inda's Home",
          "description": "Secure and peaceful rental space provider",
          "url": "https://indashome.com/about",
          "foundingDate": "2024",
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "IN"
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "customer service"
          },
          "sameAs": [
            "https://indashome.com"
          ]
        }}
      />
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <GlassCard variant="hero" glow className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <HomeIcon className="w-8 h-8 text-primary mr-3" />
              <h1 className="text-4xl md:text-6xl font-bold text-gradient">
                About Our Property
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A thoughtfully designed shared living space that brings families together 
              while maintaining privacy and comfort for everyone.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* Property Overview */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <GlassCard className="p-8">
              <h2 className="text-3xl font-bold text-gradient mb-6">Our Vision</h2>
              <p className="text-lg text-muted-foreground mb-6">
                We believe in creating a harmonious living environment where multiple families 
                can share a beautiful property while enjoying their privacy and building a 
                sense of community.
              </p>
              <p className="text-muted-foreground mb-6">
                Our system ensures transparency in all dealings, from rent 
                collection to maintenance requests, making the entire experience hassle-free 
                for our residents.
              </p>
              <div className="flex items-center space-x-4 text-primary">
                <Heart className="w-6 h-6" />
                <span className="font-semibold">Building Communities, Creating Homes</span>
              </div>
            </GlassCard>

            <div className="grid gap-6">
              {propertyFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <GlassCard key={index} className="p-6 hover:scale-105 transition-transform duration-300">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center glow">
                        <Icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                        <p className="text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Management Team */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-6">
            Professional Management
          </h2>
          {/* <p className="text-lg text-muted-foreground mb-12 max-w-3xl mx-auto">
            Our dedicated team ensures that every aspect of your living experience 
            is taken care of with professionalism and attention to detail.
          </p> */}

          <GlassCard className="p-8 max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mx-auto mb-6 glow">
              <Star className="w-8 h-8 text-secondary-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Mrs. Inda Kushwaha</h3>
            <p className="text-primary font-semibold mb-2">Property Owner & Manager</p>
            {/* <p className="text-muted-foreground mb-4">
              With over 10 years of experience in property management, Mr. Sharma 
              ensures that all residents enjoy a comfortable and secure living environment.
            </p> */}
            <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
              
              <span>📱 +91 9452996848</span>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Rules and Benefits */}
      <section className="py-20 px-4 " >
        <div className="max-w-6xl mx-auto ">
          <div className="grid lg:grid-cols-2 gap-12 ">
            {/* Rules */}
            <GlassCard className="p-8">
              <h3 className="text-2xl font-bold text-gradient mb-6">House Rules</h3>
              <p className="text-muted-foreground mb-6">
                Simple guidelines to ensure a peaceful and respectful living environment for everyone.
              </p>
              <div className="space-y-4">
                {rules.map((rule, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{rule}</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Benefits */}
            <GlassCard className="p-8">
              <h3 className="text-2xl font-bold text-gradient mb-6">What's Included</h3>
              <p className="text-muted-foreground mb-6">
                Everything you need for a comfortable living experience is provided.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Star className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;