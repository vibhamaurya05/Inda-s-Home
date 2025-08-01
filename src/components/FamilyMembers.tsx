import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlassCard } from "@/components/ui/glass-card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Loader2, Users } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  age: number;
  phone_number: string;
  occupation: string;
}

interface FamilyMembersProps {
  userId: string;
}

const FamilyMembers = ({ userId }: FamilyMembersProps) => {
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newMember, setNewMember] = useState({
    name: "",
    relationship: "",
    age: "",
    phone_number: "",
    occupation: "",
  });
  const { toast } = useToast();

  useEffect(() => {
    fetchFamilyMembers();
  }, [userId]);

  const fetchFamilyMembers = async () => {
    try {
      // For now, use localStorage to simulate database
      const stored = localStorage.getItem(`family_members_${userId}`);
      if (stored) {
        setMembers(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Error fetching family members:", error);
    }
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const newMemberData: FamilyMember = {
        id: Date.now().toString(),
        name: newMember.name,
        relationship: newMember.relationship,
        age: parseInt(newMember.age),
        phone_number: newMember.phone_number,
        occupation: newMember.occupation,
      };

      const existing = localStorage.getItem(`family_members_${userId}`);
      const currentMembers = existing ? JSON.parse(existing) : [];
      const updatedMembers = [...currentMembers, newMemberData];
      
      localStorage.setItem(`family_members_${userId}`, JSON.stringify(updatedMembers));

      toast({
        title: "Success",
        description: "Family member added successfully!",
      });

      setNewMember({
        name: "",
        relationship: "",
        age: "",
        phone_number: "",
        occupation: "",
      });
      setDialogOpen(false);
      fetchFamilyMembers();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add family member",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMember = async (memberId: string) => {
    try {
      const existing = localStorage.getItem(`family_members_${userId}`);
      if (existing) {
        const currentMembers = JSON.parse(existing);
        const filteredMembers = currentMembers.filter((m: FamilyMember) => m.id !== memberId);
        localStorage.setItem(`family_members_${userId}`, JSON.stringify(filteredMembers));
      }

      toast({
        title: "Success",
        description: "Family member removed successfully!",
      });
      fetchFamilyMembers();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to remove family member",
        variant: "destructive",
      });
    }
  };

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center">
          <Users className="w-5 h-5 mr-2" />
          Members
        </h3>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Member
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Member</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddMember} className="space-y-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={newMember.name}
                  onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                  placeholder="Enter name"
                  required
                />
              </div>
              <div>
                <Label htmlFor="relationship">Relationship</Label>
                <Select
                  value={newMember.relationship}
                  onValueChange={(value) => setNewMember({ ...newMember, relationship: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select relationship" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="spouse">Spouse</SelectItem>
                    <SelectItem value="child">Child</SelectItem>
                    <SelectItem value="parent">Parent</SelectItem>
                    <SelectItem value="sibling">Sibling</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  value={newMember.age}
                  onChange={(e) => setNewMember({ ...newMember, age: e.target.value })}
                  placeholder="Enter age"
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={newMember.phone_number}
                  onChange={(e) => setNewMember({ ...newMember, phone_number: e.target.value })}
                  placeholder="+91 XXXXXXXXXX"
                />
              </div>
              <div>
                <Label htmlFor="occupation">Occupation</Label>
                <Input
                  id="occupation"
                  value={newMember.occupation}
                  onChange={(e) => setNewMember({ ...newMember, occupation: e.target.value })}
                  placeholder="Enter occupation"
                />
              </div>
              <Button type="submit" disabled={loading} className="w-full">
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Add Member
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-3">
        {members.length === 0 ? (
          <p className="text-muted-foreground text-center py-4">No member added yet</p>
        ) : (
          members.map((member) => (
            <div key={member.id} className="flex items-center justify-between p-3 border border-border/50 rounded-lg bg-muted/20">
              <div>
                <p className="font-medium">{member.name}</p>
                <p className="text-sm text-muted-foreground">
                  {member.relationship} • Age {member.age} • {member.occupation}
                </p>
                {member.phone_number && (
                  <p className="text-xs text-muted-foreground">{member.phone_number}</p>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDeleteMember(member.id)}
                className="text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))
        )}
      </div>
    </GlassCard>
  );
};

export default FamilyMembers;