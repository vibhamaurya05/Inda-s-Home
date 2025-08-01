import Navigation from "@/components/Navigation";
import { GlassCard } from "@/components/ui/glass-card";
import { Star, Quote, Users, Heart } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "The Gupta Family",
      duration: "Living here for 2 years",
      rating: 5,
      text: "This has been the perfect home for our family. The management is excellent, and the community feeling is wonderful. Our children love playing with other kids in the common areas.",
      avatar: "🏠"
    },
    {
      name: "Sharma Family",
      duration: "Former resident (1.5 years)",
      rating: 5,
      text: "We lived here before moving to our own house. The transparency in rent management and the professional approach of the owner made our stay stress-free. Highly recommended!",
      avatar: "👨‍👩‍👧‍👦"
    },
    {
      name: "The Patels",
      duration: "Living here for 1 year",
      rating: 5,
      text: "Amazing amenities and great neighbors. The digital rent tracking system is so convenient, and maintenance issues are resolved quickly. Feels like home!",
      avatar: "🏡"
    },
    {
      name: "Kumar Family",
      duration: "Living here for 3 years",
      rating: 5,
      text: "The longest we've stayed in any rental property! The owner treats everyone fairly, and the security is top-notch. Our kids feel safe playing around.",
      avatar: "👪"
    },
    {
      name: "The Singhs",
      duration: "Former resident (2 years)",
      rating: 5,
      text: "Even after moving out, we miss this place. The community events and the way everyone looked out for each other was special. Great value for money!",
      avatar: "🏘️"
    },
    {
      name: "Joshi Family",
      duration: "Living here for 8 months",
      rating: 5,
      text: "New to the city and this place made settling in so much easier. The furnished rooms and helpful neighbors made us feel welcome from day one.",
      avatar: "🌟"
    }
  ];

  const stats = [
    { number: "25+", label: "Happy Families", icon: Users },
    { number: "4.9", label: "Average Rating", icon: Star },
    { number: "98%", label: "Satisfaction Rate", icon: Heart },
    { number: "2.5", label: "Average Stay (Years)", icon: Quote }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <GlassCard variant="hero" glow className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Quote className="w-8 h-8 text-primary mr-3" />
              <h1 className="text-4xl md:text-6xl font-bold text-gradient">
                What Families Say
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Real experiences from families who have made our property their home. 
              Their stories speak for themselves.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <GlassCard key={index} className="text-center p-6 hover:scale-105 transition-transform duration-300">
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 glow">
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div className="text-3xl font-bold text-gradient mb-2">{stat.number}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
              Stories from Our Community
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These testimonials reflect the genuine experiences of families who have chosen 
              to make our property their home.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <GlassCard key={index} className="p-6 hover:scale-105 transition-transform duration-300 relative">
                <div className="absolute -top-3 -left-3 w-12 h-12 bg-secondary rounded-full flex items-center justify-center glow">
                  <Quote className="w-6 h-6 text-secondary-foreground" />
                </div>
                
                <div className="mb-4">
                  <div className="flex items-center space-x-2 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                </div>

                <p className="text-muted-foreground mb-6 italic leading-relaxed">
                  "{testimonial.text}"
                </p>

                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{testimonial.avatar}</div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.duration}</div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <GlassCard className="p-8" glow>
            <Heart className="w-16 h-16 text-primary mx-auto mb-6 glow" />
            <h2 className="text-3xl font-bold text-gradient mb-4">
              Ready to Join Our Community?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Experience the same warmth and comfort that these families have enjoyed. 
              Become part of our growing community today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors glow">
                Start Your Journey
              </button>
              <button className="border border-border px-8 py-3 rounded-full font-semibold hover:bg-muted/20 transition-colors">
                Contact Us
              </button>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;