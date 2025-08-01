import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { LogOut, User, FileText, DollarSign, Calendar, Users, Zap } from "lucide-react";
import ProfileCompletion from "@/components/ProfileCompletion";
import FamilyManagement from "@/components/FamilyManagement";
import FamilySearch from "@/components/FamilySearch";
import RentManagement from "@/components/RentManagement";
import ElectricityMeterManagement from "@/components/ElectricityMeterManagement";

const FamilyDashboard = () => {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeDialog, setActiveDialog] = useState<string | null>(null);
  const [profileStats, setProfileStats] = useState({
    hasProfile: false,
    familyMembersCount: 0,
    documentsCount: 0,
    completionPercentage: 0
  });
  const [ownerProfile, setOwnerProfile] = useState<any>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (user) {
      fetchProfileStats();
    }
  }, [user]);

  const checkAuth = async () => {
    try {
      const { data: { user }, error } = await supabase.auth.getUser();
      
      if (error || !user) {
        navigate("/login");
        return;
      }

      setUser(user);
    } catch (error) {
      console.error("Auth check error:", error);
      navigate("/login");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchProfileStats = async () => {
    try {
      // Get profile data from Supabase
      const { data: profile } = await supabase
        .from("profiles")
        .select("id, full_name, phone_number")
        .eq("user_id", user.id)
        .single();

      // Get additional profile data from localStorage
      const storedProfile = localStorage.getItem(`owner_profile_${user.id}`);
      const additionalData = storedProfile ? JSON.parse(storedProfile) : {};

      if (profile) {
        setOwnerProfile({
          ...profile,
          ...additionalData
        });
      }

      // Get families count
      const stored = localStorage.getItem(`families_${user.id}`);
      const families = stored ? JSON.parse(stored) : [];
      const familyMembersCount = families.reduce((total: number, family: any) => total + family.members.length, 0);
      
      // Calculate completion percentage
      let completionPercentage = 0;
      if (profile?.full_name) completionPercentage += 25;
      if (additionalData.age) completionPercentage += 25;
      if (additionalData.gender) completionPercentage += 25;
      if (additionalData.photo_url) completionPercentage += 25;

      setProfileStats({
        hasProfile: !!(profile?.full_name && additionalData.age && additionalData.gender),
        familyMembersCount,
        documentsCount: 0,
        completionPercentage
      });
    } catch (error) {
      console.error("Error fetching profile stats:", error);
    }
  };

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        toast({
          title: "Error",
          description: "Failed to sign out",
          variant: "destructive",
        });
        return;
      }
      navigate("/");
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      {/* Header */}
      <div className="border-b border-border/50 bg-background/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gradient">Renters Dashboard</h1>
              <p className="text-sm text-muted-foreground">
                Welcome, {user?.user_metadata?.full_name || user?.email}
              </p>
            </div>
            <Button onClick={handleLogout} variant="outline" className="flex items-center space-x-2">
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <GlassCard 
            className="p-6 cursor-pointer hover:bg-muted/30 transition-colors"
            onClick={() => setActiveDialog('profile')}
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-lg bg-blue-500/10">
                <User className="h-8 w-8 text-blue-500" />
              </div>
              <div>
                <p className="text-lg font-semibold">Owner Profile</p>
                <p className="text-sm text-muted-foreground">Manage your details</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard 
            className="p-6 cursor-pointer hover:bg-muted/30 transition-colors"
            onClick={() => setActiveDialog('family')}
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-lg bg-green-500/10">
                <Users className="h-8 w-8 text-green-500" />
              </div>
              <div>
                <p className="text-lg font-semibold">Renters Management</p>
                <p className="text-sm text-muted-foreground">Add & manage renters</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard 
            className="p-6 cursor-pointer hover:bg-muted/30 transition-colors"
            onClick={() => setActiveDialog('rent')}
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-lg bg-purple-500/10">
                <DollarSign className="h-8 w-8 text-purple-500" />
              </div>
              <div>
                <p className="text-lg font-semibold">Rent Management</p>
                <p className="text-sm text-muted-foreground">Track payments</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard 
            className="p-6 cursor-pointer hover:bg-muted/30 transition-colors"
            onClick={() => setActiveDialog('electricity')}
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-lg bg-yellow-500/10">
                <Zap className="h-8 w-8 text-yellow-500" />
              </div>
              <div>
                <p className="text-lg font-semibold">Electricity Meters</p>
                <p className="text-sm text-muted-foreground">Manage meter readings</p>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Owner Profile Display */}
        {ownerProfile && (
          <GlassCard className="p-6 mb-8">
            <h3 className="text-lg font-semibold mb-4">Owner Details</h3>
            <div className="flex items-center space-x-6">
              {ownerProfile.photo_url && (
                <img
                  src={ownerProfile.photo_url}
                  alt="Owner"
                  className="w-20 h-20 rounded-lg object-cover"
                />
              )}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="font-medium">{ownerProfile.full_name || 'Not set'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Age</p>
                  <p className="font-medium">{ownerProfile.age || 'Not set'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Gender</p>
                  <p className="font-medium">{ownerProfile.gender || 'Not set'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Completion</p>
                  <p className="font-medium">{profileStats.completionPercentage}%</p>
                </div>
              </div>
            </div>
          </GlassCard>
        )}

        {/* Family Search */}
        <div className="mb-8">
          <FamilySearch userId={user?.id} />
        </div>

        {/* Dialog Content */}
        <Dialog open={activeDialog === 'profile'} onOpenChange={() => setActiveDialog(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Owner Profile</DialogTitle>
            </DialogHeader>
            <ProfileCompletion userId={user?.id} onProfileUpdate={fetchProfileStats} />
          </DialogContent>
        </Dialog>

        <Dialog open={activeDialog === 'family'} onOpenChange={() => setActiveDialog(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Renters Management</DialogTitle>
            </DialogHeader>
            <FamilyManagement userId={user?.id} />
          </DialogContent>
        </Dialog>

        <Dialog open={activeDialog === 'rent'} onOpenChange={() => setActiveDialog(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Rent Management</DialogTitle>
            </DialogHeader>
            <RentManagement userId={user?.id} />
          </DialogContent>
        </Dialog>

        <Dialog open={activeDialog === 'electricity'} onOpenChange={() => setActiveDialog(null)}>
          <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Electricity Meter Management</DialogTitle>
            </DialogHeader>
            <ElectricityMeterManagement userId={user?.id} />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default FamilyDashboard;