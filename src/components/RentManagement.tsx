import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Search, DollarSign, Calendar, Plus } from "lucide-react";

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
  members: any[];
  rent_payments: RentPayment[];
}

interface RentManagementProps {
  userId: string;
}

const RentManagement = ({ userId }: RentManagementProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFamily, setSelectedFamily] = useState<Family | null>(null);
  const [families, setFamilies] = useState<Family[]>([]);
  const [searchResults, setSearchResults] = useState<Family[]>([]);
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
      setSelectedFamily(null);
      return;
    }

    const results = families.filter(family =>
      family.family_name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(results);
    
    // If exact match found, auto-select it
    const exactMatch = results.find(family => 
      family.family_name.toLowerCase() === searchQuery.toLowerCase()
    );
    if (exactMatch) {
      setSelectedFamily(exactMatch);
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

    toast({
      title: "Success",
      description: "Rent payment status updated",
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
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        <DollarSign className="w-5 h-5 mr-2" />
        Rent Management
      </h3>
      
      <div className="flex space-x-2 mb-4">
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Enter family name to manage rent..."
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
                  Rent: {formatCurrency(family.monthly_rent)}/month
                </p>
                <p className="text-sm text-muted-foreground">
                  Paid: {family.rent_payments.filter(p => p.is_paid).length} / {family.rent_payments.length} months
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedFamily && (
        <GlassCard className="p-6 bg-primary/5">
          <div className="mb-4">
            <h4 className="text-xl font-semibold mb-2">{selectedFamily.family_name} - Rent History</h4>
            <div className="flex items-center space-x-4">
              <Badge variant="outline">{formatCurrency(selectedFamily.monthly_rent)}/month</Badge>
              <Badge variant={selectedFamily.status === 'active' ? 'default' : 'secondary'}>
                {selectedFamily.status}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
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
          <div className="pt-4 border-t border-border/50">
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
        </GlassCard>
      )}
    </GlassCard>
  );
};

export default RentManagement;