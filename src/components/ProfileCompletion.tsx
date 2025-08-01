import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlassCard } from "@/components/ui/glass-card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Upload } from "lucide-react";

interface ProfileData {
  full_name: string;
  age: string;
  gender: string;
  photo_url?: string;
}

interface ProfileCompletionProps {
  userId: string;
  onProfileUpdate: () => void;
}

const ProfileCompletion = ({ userId, onProfileUpdate }: ProfileCompletionProps) => {
  const [owners, setOwners] = useState<ProfileData[]>([]);
  const [profileData, setProfileData] = useState<ProfileData>({
    full_name: "",
    age: "",
    gender: "",
    photo_url: "",
  });
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showAddOwnerForm, setShowAddOwnerForm] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchProfile();
  }, [userId]);

  const fetchProfile = async () => {
    try {
      // Load all owners from localStorage
      const storedOwners = localStorage.getItem(`owners_${userId}`);
      if (storedOwners) {
        const ownersData = JSON.parse(storedOwners);
        setOwners(ownersData);
        if (ownersData.length > 0) {
          setProfileData(ownersData[0]);
        }
      } else {
        // Try to load single profile for migration
        const { data, error } = await supabase
          .from("profiles")
          .select("full_name, phone_number")
          .eq("user_id", userId)
          .single();

        if (error && error.code !== 'PGRST116') {
          throw error;
        }

        const storedProfile = localStorage.getItem(`owner_profile_${userId}`);
        const additionalData = storedProfile ? JSON.parse(storedProfile) : {};

        if (data || additionalData.full_name) {
          const ownerData = {
            full_name: data?.full_name || additionalData.full_name || "",
            age: additionalData.age || "",
            gender: additionalData.gender || "",
            photo_url: additionalData.photo_url || "",
          };
          setOwners([ownerData]);
          setProfileData(ownerData);
        }
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setInitialLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (showAddOwnerForm) {
        // Add new owner
        const newOwners = [...owners, profileData];
        localStorage.setItem(`owners_${userId}`, JSON.stringify(newOwners));
        setOwners(newOwners);
        setShowAddOwnerForm(false);
      } else {
        // Update existing owner
        const updatedOwners = owners.map((owner, index) => 
          index === 0 ? profileData : owner
        );
        localStorage.setItem(`owners_${userId}`, JSON.stringify(updatedOwners));
        setOwners(updatedOwners);
        setShowEditForm(false);
      }

      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: profileData.full_name,
          updated_at: new Date().toISOString(),
        })
        .eq("user_id", userId);

      if (error) throw error;

      toast({
        title: "Success",
        description: showAddOwnerForm ? "Owner added successfully!" : "Profile updated successfully!",
      });
      
      setProfileData({
        full_name: "",
        age: "",
        gender: "",
        photo_url: "",
      });
      
      onProfileUpdate();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddOwner = () => {
    setProfileData({
      full_name: "",
      age: "",
      gender: "",
      photo_url: "",
    });
    setShowAddOwnerForm(true);
  };

  const handlePhotoUpload = async (file: File) => {
    setUploadingPhoto(true);
    try {
      // For now, create a local URL (in production, upload to Supabase storage)
      const photoUrl = URL.createObjectURL(file);
      setProfileData({ ...profileData, photo_url: photoUrl });
      
      toast({
        title: "Success",
        description: "Photo uploaded successfully!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to upload photo",
        variant: "destructive",
      });
    } finally {
      setUploadingPhoto(false);
    }
  };

  if (initialLoading) {
    return (
      <GlassCard className="p-6">
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      </GlassCard>
    );
  }

  const hasCompleteProfile = profileData.full_name && profileData.age && profileData.gender;

  return (
    <div className="space-y-6">
      {owners.length > 0 ? (
        <div className="space-y-4">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-green-600 mb-2">✅ Saved Owners</h3>
          </div>
          {owners.map((owner, index) => (
            <GlassCard key={index} className="p-6 border-green-200 bg-green-50/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-green-800">
                  {index === 0 ? 'Primary Owner' : `Owner ${index + 1}`}
                </h3>
                {index === 0 && (
                  <Button variant="outline" onClick={() => {
                    setProfileData(owner);
                    setShowEditForm(!showEditForm);
                  }}>
                    {showEditForm ? 'Cancel' : 'Edit Profile'}
                  </Button>
                )}
              </div>
              
              {(!showEditForm || index !== 0) ? (
                <div className="flex items-center space-x-6">
                  {owner.photo_url && (
                    <img
                      src={owner.photo_url}
                      alt="Profile"
                      className="w-24 h-24 rounded-lg object-cover"
                    />
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
                    <div>
                      <p className="text-sm text-muted-foreground">Full Name</p>
                      <p className="font-medium text-lg">{owner.full_name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Age</p>
                      <p className="font-medium text-lg">{owner.age} years</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Gender</p>
                      <p className="font-medium text-lg capitalize">{owner.gender}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <ProfileEditForm />
              )}
            </GlassCard>
          ))}
          
          {!showAddOwnerForm ? (
            <Button onClick={handleAddOwner} variant="outline" className="w-full">
              Add Another Owner
            </Button>
          ) : (
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold mb-4">Add New Owner</h3>
              <ProfileEditForm />
            </GlassCard>
          )}
        </div>
      ) : (
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold mb-4">Complete Your Profile</h3>
          <ProfileEditForm />
        </GlassCard>
      )}
    </div>
  );

  function ProfileEditForm() {
    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="full_name">Full Name</Label>
          <Input
            id="full_name"
            value={profileData.full_name}
            onChange={(e) =>
              setProfileData({ ...profileData, full_name: e.target.value })
            }
            placeholder="Enter your full name"
            required
          />
        </div>
        <div>
          <Label htmlFor="age">Age</Label>
          <Input
            id="age"
            type="number"
            value={profileData.age}
            onChange={(e) =>
              setProfileData({ ...profileData, age: e.target.value })
            }
            placeholder="Enter your age"
            required
          />
        </div>
        <div>
          <Label htmlFor="gender">Gender</Label>
          <Select
            value={profileData.gender}
            onValueChange={(value) =>
              setProfileData({ ...profileData, gender: value })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="photo">Photo</Label>
          <div className="flex items-center space-x-4">
            <Input
              id="photo"
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handlePhotoUpload(file);
              }}
              disabled={uploadingPhoto}
            />
            {profileData.photo_url && (
              <img
                src={profileData.photo_url}
                alt="Profile"
                className="w-16 h-16 rounded-lg object-cover"
              />
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button type="submit" disabled={loading} className="flex-1">
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {hasCompleteProfile ? 'Update Profile' : 'Save Profile'}
          </Button>
          {hasCompleteProfile && showEditForm && (
            <Button type="button" variant="outline" onClick={() => setShowEditForm(false)}>
              Cancel
            </Button>
          )}
        </div>
      </form>
    );
  }
};

export default ProfileCompletion;