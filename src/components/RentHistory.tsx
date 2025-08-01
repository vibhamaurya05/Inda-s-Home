import { useState, useEffect } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { DollarSign, Calendar, Receipt } from "lucide-react";

interface RentPayment {
  id: string;
  amount: number;
  payment_date: string;
  due_date: string;
  status: 'pending' | 'paid' | 'overdue';
  payment_method: string;
  receipt_url: string;
  notes: string;
}

interface RentHistoryProps {
  userId: string;
}

const RentHistory = ({ userId }: RentHistoryProps) => {
  const [payments, setPayments] = useState<RentPayment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRentHistory();
  }, [userId]);

  const fetchRentHistory = async () => {
    try {
      // Mock rent payment data for demo
      const mockPayments: RentPayment[] = [
        {
          id: "1",
          amount: 25000,
          payment_date: "2024-01-01",
          due_date: "2024-01-01",
          status: "paid",
          payment_method: "Bank Transfer",
          receipt_url: "",
          notes: "January 2024 rent payment"
        },
        {
          id: "2",
          amount: 25000,
          payment_date: "",
          due_date: "2024-02-01",
          status: "pending",
          payment_method: "",
          receipt_url: "",
          notes: "February 2024 rent payment"
        }
      ];
      setPayments(mockPayments);
    } catch (error) {
      console.error("Error fetching rent history:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'overdue':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      default:
        return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  if (loading) {
    return (
      <GlassCard className="p-6">
        <div className="flex items-center justify-center py-8">
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="p-6">
      <div className="flex items-center mb-4">
        <DollarSign className="w-5 h-5 mr-2" />
        <h3 className="text-lg font-semibold">Rent Payment History</h3>
      </div>

      <div className="space-y-4">
        {payments.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No payment history available</p>
        ) : (
          payments.map((payment) => (
            <div key={payment.id} className="p-4 border border-border/50 rounded-lg bg-muted/20">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-lg">{formatCurrency(payment.amount)}</span>
                  <Badge className={getStatusColor(payment.status)}>
                    {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                  </Badge>
                </div>
                {payment.receipt_url && (
                  <button
                    onClick={() => window.open(payment.receipt_url, '_blank')}
                    className="text-primary hover:underline flex items-center text-sm"
                  >
                    <Receipt className="w-4 h-4 mr-1" />
                    Receipt
                  </button>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  <div>
                    <p>Due: {new Date(payment.due_date).toLocaleDateString()}</p>
                    {payment.payment_date && (
                      <p>Paid: {new Date(payment.payment_date).toLocaleDateString()}</p>
                    )}
                  </div>
                </div>
                <div>
                  {payment.payment_method && (
                    <p>Method: {payment.payment_method}</p>
                  )}
                  {payment.notes && (
                    <p className="mt-1">Notes: {payment.notes}</p>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Summary */}
      {payments.length > 0 && (
        <div className="mt-6 pt-4 border-t border-border/50">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-muted-foreground">Total Paid</p>
              <p className="text-lg font-semibold text-green-500">
                {formatCurrency(
                  payments
                    .filter(p => p.status === 'paid')
                    .reduce((sum, p) => sum + p.amount, 0)
                )}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="text-lg font-semibold text-yellow-500">
                {formatCurrency(
                  payments
                    .filter(p => p.status === 'pending')
                    .reduce((sum, p) => sum + p.amount, 0)
                )}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Overdue</p>
              <p className="text-lg font-semibold text-red-500">
                {formatCurrency(
                  payments
                    .filter(p => p.status === 'overdue')
                    .reduce((sum, p) => sum + p.amount, 0)
                )}
              </p>
            </div>
          </div>
        </div>
      )}
    </GlassCard>
  );
};

export default RentHistory;