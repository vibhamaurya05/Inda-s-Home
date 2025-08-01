import { useState } from "react";
import Navigation from "@/components/Navigation";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import SEO from "@/components/SEO";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  User,
  MessageSquare
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "Thank you for contacting us. We'll get back to you within 24 hours.",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone Number",
      details: ["+91 9452996848"],
      subtitle: "Call us anytime"
    },
    {
      icon: Mail,
      title: "Email Address",
      details: ["indakushwaha6august@gmail.com"],
      subtitle: "We'll respond within 24 hours"
    },
    {
      icon: MapPin,
      title: "Home Address",
      details: ["Near India Oil Petrol Pump", "Amra Khaira, Varanasi"],
      subtitle: "Visit us anytime"
    },
    // {
    //   icon: Clock,
    //   title: "Office Hours",
    //   details: ["Mon - Sat: 9:00 AM - 7:00 PM", "Sun: 10:00 AM - 5:00 PM"],
    //   subtitle: "Always available for emergencies"
    // }
  ];

  return (
    <div className="min-h-screen">
      <SEO 
        title="Contact Us - Connect with Inda's Home"
        description="Contact Inda's Home. Our phone number, email and address. Book an appointment to view the property or ask any questions."
        keywords="contact, phone number, email, address, appointment, property viewing, Inda's Home contact"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact Us - Inda's Home",
          "description": "Get in touch with Inda's Home for rental inquiries",
          "url": "https://indashome.com/contact",
          "mainEntity": {
            "@type": "Organization",
            "name": "Inda's Home",
            "contactPoint": [
              {
                "@type": "ContactPoint",
                "telephone": "+91-9452996848",
                "contactType": "customer service",
                "areaServed": "IN",
                "availableLanguage": "English"
              },
              {
                "@type": "ContactPoint",
                "email": "indakushwaha6august@gmail.com",
                "contactType": "customer service"
              }
            ],
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Near India Oil Petrol Pump",
              "addressLocality": "Amra Khaira",
              "addressRegion": "Varanasi",
              "addressCountry": "IN"
            }
          }
        }}
      />
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <GlassCard variant="hero" glow className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <MessageSquare className="w-8 h-8 text-primary mr-3" />
              <h1 className="text-4xl md:text-6xl font-bold text-gradient">
                Get in Touch
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Want to schedule a visit? 
              We're here to help you find your perfect home.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
              Contact Information
            </h2>
            <p className="text-lg text-muted-foreground">
              Multiple ways to reach us for any inquiries or support
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <GlassCard key={index} className="p-6 text-center hover:scale-105 transition-transform duration-300">
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 glow">
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{info.title}</h3>
                  <div className="space-y-1 mb-3">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-foreground font-medium">
                        {detail}
                      </p>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">{info.subtitle}</p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gradient mb-4">
              Send us a Message
            </h2>
            <p className="text-lg text-muted-foreground">
              Fill out the form below and we'll get back to you as soon as possible
            </p>
          </div>

          <GlassCard className="p-8" glow>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    required
                    className="glass border-glass-border"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground flex items-center">
                    <Mail className="w-4 h-4 mr-2" />
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email address"
                    required
                    className="glass border-glass-border"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-foreground flex items-center">
                    <Phone className="w-4 h-4 mr-2" />
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className="glass border-glass-border"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-foreground">
                    Subject *
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="What is this about?"
                    required
                    className="glass border-glass-border"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground flex items-center">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us more about your inquiry..."
                  required
                  rows={6}
                  className="glass border-glass-border resize-none"
                />
              </div>

              <Button 
                type="submit" 
                size="lg" 
                disabled={isSubmitting}
                className="w-full glow"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </GlassCard>
        </div>
      </section>

      {/* Property Manager Info */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <GlassCard className="p-8 text-center">
            <div className="w-20 h-20 bg-secondary rounded-3xl flex items-center justify-center mx-auto mb-6 glow">
              <User className="w-10 h-10 text-secondary-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Mrs Inda Kushwaha</h3>
            <p className="text-primary font-semibold mb-4">Property Owner & Manager</p>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              "I personally ensure that every family gets the best living experience. 
              Feel free to reach out to me directly for any concerns."
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" asChild>
                <a href="tel:+919452996848">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Directly
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href="mailto:indakushwaha6august@gmail.com">
                  <Mail className="w-4 h-4 mr-2" />
                  Email Directly
                </a>
              </Button>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
};

export default Contact;