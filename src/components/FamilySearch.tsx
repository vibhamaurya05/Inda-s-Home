import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Search, Users, Calendar, DollarSign, X } from "lucide-react";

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

interface RentPayment {
  id: string;
  month: string;
  year: number;
  amount: number;
  is_paid: boolean;
  payment_date?: string;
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

interface FamilySearchProps {
  userId: string;
}

const FamilySearch = ({ userId }: FamilySearchProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Family[]>([]);
  const [selectedFamily, setSelectedFamily] = useState<Family | null>(null);
  const [families, setFamilies] = useState<Family[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    fetchFamilies();
  }, [userId]);

  const fetchFamilies = async () => {
    try {
      const stored = localStorage.getItem(`families_${userId}`);
      if (stored) {
        setFamilies(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Error fetching families:", error);
    }
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const results = families.filter(family =>
      family.family_name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(results);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const getRentSummary = (family: Family) => {
    const totalPaid = family.rent_payments.filter(p => p.is_paid).length;
    const totalPending = family.rent_payments.filter(p => !p.is_paid).length;
    const totalAmount = family.rent_payments.filter(p => p.is_paid).reduce((sum, p) => sum + p.amount, 0);
    const pendingAmount = family.rent_payments.filter(p => !p.is_paid).reduce((sum, p) => sum + p.amount, 0);
    
    return { totalPaid, totalPending, totalAmount, pendingAmount };
  };

  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        <Search className="w-5 h-5 mr-2" />
        Search Renters Detail
      </h3>
      
      <div className="flex space-x-2 mb-4">
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Enter renters name to search..."
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
        />
        <Button onClick={handleSearch}>
          <Search className="w-4 h-4" />
        </Button>
      </div>

      {searchResults.length > 0 && (
        <div className="space-y-4 mb-6">
          <h4 className="font-medium">Search Results:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {searchResults.map((family) => (
              <div
                key={family.id}
                className="p-4 border border-border/50 rounded-lg bg-muted/20 cursor-pointer hover:bg-muted/30 transition-colors"
                onClick={() => setSelectedFamily(family)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h5 className="font-semibold">{family.family_name}</h5>
                  <Badge variant={family.status === 'active' ? 'default' : 'secondary'}>
                    {family.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Members: {family.members.length}
                </p>
                <p className="text-sm text-muted-foreground">
                  Rent: {formatCurrency(family.monthly_rent)}/month
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedFamily && (
        <GlassCard className="p-6 bg-primary/5">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xl font-semibold">{selectedFamily.family_name}</h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedFamily(null)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <div className="p-3 rounded-lg bg-blue-500/10 mb-2">
                <Users className="w-6 h-6 text-blue-500 mx-auto" />
              </div>
              <p className="text-sm text-muted-foreground">Total Members</p>
              <p className="text-lg font-semibold">{selectedFamily.members.length}</p>
            </div>
            
            <div className="text-center">
              <div className="p-3 rounded-lg bg-green-500/10 mb-2">
                <Calendar className="w-6 h-6 text-green-500 mx-auto" />
              </div>
              <p className="text-sm text-muted-foreground">Shift In Date</p>
              <p className="text-lg font-semibold">
                {new Date(selectedFamily.shift_in_date).toLocaleDateString()}
              </p>
            </div>

            <div className="text-center">
              <div className="p-3 rounded-lg bg-purple-500/10 mb-2">
                <DollarSign className="w-6 h-6 text-purple-500 mx-auto" />
              </div>
              <p className="text-sm text-muted-foreground">Monthly Rent</p>
              <p className="text-lg font-semibold">{formatCurrency(selectedFamily.monthly_rent)}</p>
            </div>

            <div className="text-center">
              <div className="p-3 rounded-lg bg-amber-500/10 mb-2">
                <DollarSign className="w-6 h-6 text-amber-500 mx-auto" />
              </div>
              <p className="text-sm text-muted-foreground">Status</p>
              <Badge variant={selectedFamily.status === 'active' ? 'default' : 'secondary'}>
                {selectedFamily.status}
              </Badge>
            </div>
          </div>

          {/* Family Members */}
          <div className="mb-6">
            <h5 className="font-semibold mb-3">Members</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedFamily.members.map((member) => (
                <div key={member.id} className="p-3 border border-border/50 rounded-lg bg-background/50">
                  <div className="flex items-center space-x-3">
                    {member.photo_url && (
                      <img
                        src={member.photo_url}
                        alt={member.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                    )}
                    <div>
                      <p className="font-medium">{member.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {member.relationship} • Age {member.age}
                      </p>
                      <p className="text-sm text-muted-foreground">{member.occupation}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rent Summary */}
          <div>
            <h5 className="font-semibold mb-3">Rent Summary</h5>
            {(() => {
              const summary = getRentSummary(selectedFamily);
              return (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 rounded-lg bg-green-500/10">
                    <p className="text-sm text-muted-foreground">Paid Months</p>
                    <p className="text-lg font-semibold text-green-500">{summary.totalPaid}</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-red-500/10">
                    <p className="text-sm text-muted-foreground">Pending Months</p>
                    <p className="text-lg font-semibold text-red-500">{summary.totalPending}</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-green-500/10">
                    <p className="text-sm text-muted-foreground">Total Paid</p>
                    <p className="text-lg font-semibold text-green-500">
                      {formatCurrency(summary.totalAmount)}
                    </p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-red-500/10">
                    <p className="text-sm text-muted-foreground">Pending Amount</p>
                    <p className="text-lg font-semibold text-red-500">
                      {formatCurrency(summary.pendingAmount)}
                    </p>
                  </div>
                </div>
              );
            })()}
          </div>
        </GlassCard>
      )}
    </GlassCard>
  );
};

export default FamilySearch;