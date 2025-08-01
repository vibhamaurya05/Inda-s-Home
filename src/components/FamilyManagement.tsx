import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlassCard } from "@/components/ui/glass-card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Loader2, Users, Home, Calendar, DollarSign, Upload, X } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  age: number;
  phone_number: string;
  occupation: string;
  photo_url?: string;
  aadhaar_url?: string;
}

interface Family {
  id: string;
  family_name: string;
  shift_in_date: string;
  shift_out_date?: string;
  status: 'active' | 'inactive';
  monthly_rent: number;
  members: FamilyMember[];
  rent_payments: RentPayment[];
}

interface RentPayment {
  id: string;
  month: string;
  year: number;
  amount: number;
  is_paid: boolean;
  payment_date?: string;
}

interface FamilyManagementProps {
  userId: string;
}

const FamilyManagement = ({ userId }: FamilyManagementProps) => {
  const [families, setFamilies] = useState<Family[]>([]);
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedFamily, setSelectedFamily] = useState<Family | null>(null);
  const [newFamily, setNewFamily] = useState({
    family_name: "",
    shift_in_date: "",
    monthly_rent: "",
  });
  const [newMember, setNewMember] = useState({
    name: "",
    relationship: "",
    age: "",
    phone_number: "",
    occupation: "",
    photo_url: "",
    aadhaar_url: "",
  });
  const [memberDialogOpen, setMemberDialogOpen] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingAadhaar, setUploadingAadhaar] = useState(false);
  const [showSavedData, setShowSavedData] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchFamilies();
  }, [userId]);

  const fetchFamilies = async () => {
    try {
      const stored = localStorage.getItem(`families_${userId}`);
      if (stored) {
        const parsedFamilies = JSON.parse(stored);
        setFamilies(parsedFamilies);
        setShowSavedData(parsedFamilies.length > 0);
      }
    } catch (error) {
      console.error("Error fetching families:", error);
    }
  };

  const generateRentPayments = (shiftInDate: string, monthlyRent: number) => {
    const payments: RentPayment[] = [];
    const startDate = new Date(shiftInDate);
    const currentDate = new Date();
    
    let year = startDate.getFullYear();
    let month = startDate.getMonth();

    while (year < currentDate.getFullYear() || (year === currentDate.getFullYear() && month <= currentDate.getMonth())) {
      const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
      
      payments.push({
        id: `${year}-${month}`,
        month: monthNames[month],
        year,
        amount: monthlyRent,
        is_paid: false,
      });

      month++;
      if (month > 11) {
        month = 0;
        year++;
      }
    }

    return payments;
  };

  const handleAddFamily = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const rentPayments = generateRentPayments(newFamily.shift_in_date, parseInt(newFamily.monthly_rent));
      
      const newFamilyData: Family = {
        id: Date.now().toString(),
        family_name: newFamily.family_name,
        shift_in_date: newFamily.shift_in_date,
        status: 'active',
        monthly_rent: parseInt(newFamily.monthly_rent),
        members: [],
        rent_payments: rentPayments,
      };

      const existing = localStorage.getItem(`families_${userId}`);
      const currentFamilies = existing ? JSON.parse(existing) : [];
      const updatedFamilies = [...currentFamilies, newFamilyData];
      
      localStorage.setItem(`families_${userId}`, JSON.stringify(updatedFamilies));

      toast({
        title: "Success",
        description: "Family added successfully!",
      });

      setNewFamily({
        family_name: "",
        shift_in_date: "",
        monthly_rent: "",
      });
      setDialogOpen(false);
      setShowSavedData(true);
      fetchFamilies();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add family",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFamily) return;

    setLoading(true);

    try {
      const newMemberData: FamilyMember = {
        id: Date.now().toString(),
        name: newMember.name,
        relationship: newMember.relationship,
        age: parseInt(newMember.age),
        phone_number: newMember.phone_number,
        occupation: newMember.occupation,
        photo_url: newMember.photo_url,
        aadhaar_url: newMember.aadhaar_url,
      };

      const updatedFamilies = families.map(family => 
        family.id === selectedFamily.id 
          ? { ...family, members: [...family.members, newMemberData] }
          : family
      );

      localStorage.setItem(`families_${userId}`, JSON.stringify(updatedFamilies));
      setFamilies(updatedFamilies);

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
        photo_url: "",
        aadhaar_url: "",
      });
      setMemberDialogOpen(false);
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

  const handleFileUpload = async (file: File, memberId: string, type: 'photo' | 'aadhaar') => {
    if (!selectedFamily) return;

    const setUploading = type === 'photo' ? setUploadingPhoto : setUploadingAadhaar;
    setUploading(true);

    try {
      const fileUrl = URL.createObjectURL(file);
      
      const updatedFamilies = families.map(family => 
        family.id === selectedFamily.id 
          ? {
              ...family,
              members: family.members.map(member =>
                member.id === memberId
                  ? { ...member, [type === 'photo' ? 'photo_url' : 'aadhaar_url']: fileUrl }
                  : member
              )
            }
          : family
      );

      localStorage.setItem(`families_${userId}`, JSON.stringify(updatedFamilies));
      setFamilies(updatedFamilies);
      setSelectedFamily(updatedFamilies.find(f => f.id === selectedFamily.id) || null);

      toast({
        title: "Success",
        description: `${type === 'photo' ? 'Photo' : 'Aadhaar'} uploaded successfully!`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to upload ${type}`,
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const toggleRentPayment = (familyId: string, paymentId: string) => {
    const updatedFamilies = families.map(family =>
      family.id === familyId
        ? {
            ...family,
            rent_payments: family.rent_payments.map(payment =>
              payment.id === paymentId
                ? {
                    ...payment,
                    is_paid: !payment.is_paid,
                    payment_date: !payment.is_paid ? new Date().toISOString() : undefined
                  }
                : payment
            )
          }
        : family
    );

    localStorage.setItem(`families_${userId}`, JSON.stringify(updatedFamilies));
    setFamilies(updatedFamilies);
    setSelectedFamily(updatedFamilies.find(f => f.id === familyId) || null);
  };

  const handleMarkInactive = (familyId: string) => {
    const updatedFamilies = families.map(family =>
      family.id === familyId
        ? {
            ...family,
            status: 'inactive' as const,
            shift_out_date: new Date().toISOString().split('T')[0]
          }
        : family
    );

    localStorage.setItem(`families_${userId}`, JSON.stringify(updatedFamilies));
    setFamilies(updatedFamilies);
    
    toast({
      title: "Success",
      description: "Family marked as inactive",
    });
  };

  const handleRemoveFamily = (familyId: string) => {
    const updatedFamilies = families.filter(family => family.id !== familyId);
    localStorage.setItem(`families_${userId}`, JSON.stringify(updatedFamilies));
    setFamilies(updatedFamilies);
    setSelectedFamily(null);
    
    toast({
      title: "Success",
      description: "Family removed successfully",
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center">
          <Home className="w-6 h-6 mr-2" />
          Renters Management
        </h2>
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Renter
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Renter</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddFamily} className="space-y-4">
              <div>
                <Label htmlFor="family_name">Renter Name</Label>
                <Input
                  id="family_name"
                  value={newFamily.family_name}
                  onChange={(e) => setNewFamily({ ...newFamily, family_name: e.target.value })}
                  placeholder="Enter renter name"
                  required
                />
              </div>
              <div>
                <Label htmlFor="shift_in_date">Shift In Date</Label>
                <Input
                  id="shift_in_date"
                  type="date"
                  value={newFamily.shift_in_date}
                  onChange={(e) => setNewFamily({ ...newFamily, shift_in_date: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="monthly_rent">Monthly Rent (₹)</Label>
                <Input
                  id="monthly_rent"
                  type="number"
                  value={newFamily.monthly_rent}
                  onChange={(e) => setNewFamily({ ...newFamily, monthly_rent: e.target.value })}
                  placeholder="25000"
                  required
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={loading} className="flex-1">
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Add Renter
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => {
                    setNewFamily({ family_name: "", shift_in_date: "", monthly_rent: "" });
                    setDialogOpen(false);
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {showSavedData && families.length > 0 ? (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 text-green-600">✅ Saved Renters</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {families.map((family) => (
              <div
                key={family.id}
                className="p-4 border border-green-200 rounded-lg bg-green-50/20 cursor-pointer hover:bg-green-50/30 transition-colors"
                onClick={() => setSelectedFamily(family)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-green-800">{family.family_name}</h3>
                  <Badge variant={family.status === 'active' ? 'default' : 'secondary'}>
                    {family.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Shift In: {new Date(family.shift_in_date).toLocaleDateString()}
                </p>
                {family.shift_out_date && (
                  <p className="text-sm text-muted-foreground">
                    Shift Out: {new Date(family.shift_out_date).toLocaleDateString()}
                  </p>
                )}
                <p className="text-sm text-muted-foreground">
                  Rent: {formatCurrency(family.monthly_rent)}
                </p>
                <p className="text-sm text-muted-foreground">
                  Members: {family.members.length}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-muted-foreground">
          <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>No renters added yet</p>
          <p className="text-sm">Add your first renter to get started</p>
        </div>
      )}

      {selectedFamily && (
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold">{selectedFamily.family_name}</h3>
            <div className="flex items-center space-x-2">
              {selectedFamily.status === 'active' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleMarkInactive(selectedFamily.id)}
                >
                  Mark Inactive
                </Button>
              )}
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleRemoveFamily(selectedFamily.id)}
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Remove
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedFamily(null)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <Tabs defaultValue="members" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="members">Members</TabsTrigger>
              <TabsTrigger value="rent">Rent History</TabsTrigger>
            </TabsList>

            <TabsContent value="members" className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-lg font-semibold">Members</h4>
                <Dialog open={memberDialogOpen} onOpenChange={setMemberDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Member
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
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
                             <SelectItem value="head">Head of Renter</SelectItem>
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
                       
                       <div className="grid grid-cols-2 gap-4">
                         <div>
                           <Label htmlFor="photo">Photo</Label>
                           <Input
                             id="photo"
                             type="file"
                             accept="image/*"
                             onChange={(e) => {
                               const file = e.target.files?.[0];
                               if (file) {
                                 const url = URL.createObjectURL(file);
                                 setNewMember({ ...newMember, photo_url: url });
                               }
                             }}
                           />
                         </div>
                         <div>
                           <Label htmlFor="aadhaar">Aadhaar Document</Label>
                           <Input
                             id="aadhaar"
                             type="file"
                             accept=".pdf,.jpg,.jpeg,.png"
                             onChange={(e) => {
                               const file = e.target.files?.[0];
                               if (file) {
                                 const url = URL.createObjectURL(file);
                                 setNewMember({ ...newMember, aadhaar_url: url });
                               }
                             }}
                           />
                         </div>
                       </div>
                       
                       <Button type="submit" disabled={loading} className="w-full">
                         {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                         Add Member
                       </Button>
                     </form>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="space-y-4">
                {selectedFamily.members.length === 0 ? (
                  <p className="text-muted-foreground text-center py-4">No member added yet</p>
                ) : (
                  selectedFamily.members.map((member) => (
                    <div key={member.id} className="p-4 border border-border/50 rounded-lg bg-muted/10">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h5 className="font-medium">{member.name}</h5>
                          <p className="text-sm text-muted-foreground">
                            {member.relationship} • Age {member.age} • {member.occupation}
                          </p>
                          {member.phone_number && (
                            <p className="text-xs text-muted-foreground">{member.phone_number}</p>
                          )}
                        </div>
                        {member.photo_url && (
                          <img
                            src={member.photo_url}
                            alt={member.name}
                            className="w-16 h-16 rounded-lg object-cover ml-4"
                          />
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div>
                          <Label className="text-sm">Photo</Label>
                          <div className="flex items-center space-x-2">
                            <Input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleFileUpload(file, member.id, 'photo');
                              }}
                              className="text-sm"
                            />
                            {member.photo_url && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => window.open(member.photo_url, '_blank')}
                              >
                                View
                              </Button>
                            )}
                          </div>
                        </div>
                        <div>
                          <Label className="text-sm">Aadhaar</Label>
                          <div className="flex items-center space-x-2">
                            <Input
                              type="file"
                              accept=".pdf,.jpg,.jpeg,.png"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleFileUpload(file, member.id, 'aadhaar');
                              }}
                              className="text-sm"
                            />
                            {member.aadhaar_url && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => window.open(member.aadhaar_url, '_blank')}
                              >
                                View
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </TabsContent>

            <TabsContent value="rent" className="space-y-4">
              <div className="flex items-center space-x-4 mb-4">
                <DollarSign className="w-5 h-5" />
                <h4 className="text-lg font-semibold">Rent Payment History</h4>
                <Badge variant="outline">{formatCurrency(selectedFamily.monthly_rent)}/month</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {selectedFamily.rent_payments.map((payment) => (
                  <div
                    key={payment.id}
                    className={`p-4 border rounded-lg ${
                      payment.is_paid ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-medium">{payment.month} {payment.year}</h5>
                      <Checkbox
                        checked={payment.is_paid}
                        onCheckedChange={() => toggleRentPayment(selectedFamily.id, payment.id)}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {formatCurrency(payment.amount)}
                    </p>
                    {payment.is_paid && payment.payment_date && (
                      <p className="text-xs text-green-600 mt-1">
                        Paid on: {new Date(payment.payment_date).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="mt-6 pt-4 border-t border-border/50">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Paid</p>
                    <p className="text-lg font-semibold text-green-500">
                      {formatCurrency(
                        selectedFamily.rent_payments
                          .filter(p => p.is_paid)
                          .reduce((sum, p) => sum + p.amount, 0)
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Pending</p>
                    <p className="text-lg font-semibold text-red-500">
                      {formatCurrency(
                        selectedFamily.rent_payments
                          .filter(p => !p.is_paid)
                          .reduce((sum, p) => sum + p.amount, 0)
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Months</p>
                    <p className="text-lg font-semibold">
                      {selectedFamily.rent_payments.length}
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </GlassCard>
      )}
    </GlassCard>
  );
};

export default FamilyManagement;