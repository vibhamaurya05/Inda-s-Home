import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlassCard } from "@/components/ui/glass-card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Zap, Save, Calendar } from "lucide-react";

interface MeterReading {
  month: string;
  reading: number;
  rating: number;
  amount: number;
}

interface Meter {
  id: string;
  name: string;
  readings: MeterReading[];
}

interface FloorData {
  floorName: string;
  meters: Meter[];
}

const ElectricityMeterManagement = ({ userId }: { userId: string }) => {
  const [floors, setFloors] = useState<FloorData[]>([
    {
      floorName: "Ground Floor",
      meters: [
        { id: "gf_meter_1", name: "Meter 1", readings: [] },
        { id: "gf_meter_2", name: "Meter 2", readings: [] },
        { id: "gf_meter_3", name: "Meter 3", readings: [] },
      ]
    },
    {
      floorName: "First Floor",
      meters: [
        { id: "ff_meter_1", name: "Meter 1", readings: [] },
        { id: "ff_meter_2", name: "Meter 2", readings: [] },
        { id: "ff_meter_3", name: "Meter 3", readings: [] },
      ]
    }
  ]);
  
  const [selectedFloor, setSelectedFloor] = useState(0);
  const [selectedMeter, setSelectedMeter] = useState(0);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [reading, setReading] = useState("");
  const [rating, setRating] = useState("");
  const [amount, setAmount] = useState("");
  const { toast } = useToast();

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  useEffect(() => {
    loadMeterData();
  }, [userId]);

  const loadMeterData = () => {
    const stored = localStorage.getItem(`electricity_meters_${userId}`);
    if (stored) {
      setFloors(JSON.parse(stored));
    }
  };

  const saveMeterData = (updatedFloors: FloorData[]) => {
    localStorage.setItem(`electricity_meters_${userId}`, JSON.stringify(updatedFloors));
    setFloors(updatedFloors);
  };

  const handleSaveReading = () => {
    if (!selectedMonth || !reading || !rating || !amount) {
      toast({
        title: "Error",
        description: "Please fill all fields",
        variant: "destructive",
      });
      return;
    }

    const updatedFloors = [...floors];
    const currentMeter = updatedFloors[selectedFloor].meters[selectedMeter];
    
    // Check if reading for this month already exists
    const existingReadingIndex = currentMeter.readings.findIndex(r => r.month === selectedMonth);
    
    const newReading: MeterReading = {
      month: selectedMonth,
      reading: parseFloat(reading),
      rating: parseFloat(rating),
      amount: parseFloat(amount)
    };

    if (existingReadingIndex !== -1) {
      currentMeter.readings[existingReadingIndex] = newReading;
    } else {
      currentMeter.readings.push(newReading);
    }

    // Sort readings by month order
    currentMeter.readings.sort((a, b) => months.indexOf(a.month) - months.indexOf(b.month));

    saveMeterData(updatedFloors);
    
    // Clear form
    setReading("");
    setRating("");
    setAmount("");
    setSelectedMonth("");

    toast({
      title: "Success",
      description: "Meter reading saved successfully",
    });
  };

  const getCurrentMeter = () => floors[selectedFloor]?.meters[selectedMeter];

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Zap className="h-6 w-6 text-yellow-500" />
        <h2 className="text-2xl font-bold">Electricity Meter Management</h2>
      </div>

      <Tabs value={selectedFloor.toString()} onValueChange={(value) => setSelectedFloor(parseInt(value))}>
        <TabsList className="grid w-full grid-cols-2">
          {floors.map((floor, index) => (
            <TabsTrigger key={index} value={index.toString()}>
              {floor.floorName}
            </TabsTrigger>
          ))}
        </TabsList>

        {floors.map((floor, floorIndex) => (
          <TabsContent key={floorIndex} value={floorIndex.toString()}>
            <div className="space-y-6">
              {/* Meter Selection */}
              <GlassCard className="p-6">
                <h3 className="text-lg font-semibold mb-4">{floor.floorName} - Select Meter</h3>
                <div className="grid grid-cols-3 gap-4">
                  {floor.meters.map((meter, meterIndex) => (
                    <Button
                      key={meter.id}
                      variant={selectedMeter === meterIndex && selectedFloor === floorIndex ? "default" : "outline"}
                      onClick={() => setSelectedMeter(meterIndex)}
                      className="h-16"
                    >
                      <div className="text-center">
                        <Zap className="h-5 w-5 mx-auto mb-1" />
                        <div>{meter.name}</div>
                      </div>
                    </Button>
                  ))}
                </div>
              </GlassCard>

              {/* Reading Input Form */}
              {selectedFloor === floorIndex && (
                <GlassCard className="p-6">
                  <h3 className="text-lg font-semibold mb-4">
                    Add Reading for {getCurrentMeter()?.name}
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <Label htmlFor="month">Month</Label>
                      <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select month" />
                        </SelectTrigger>
                        <SelectContent>
                          {months.map((month) => (
                            <SelectItem key={month} value={month}>
                              {month}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="reading">Reading (Units)</Label>
                      <Input
                        id="reading"
                        type="number"
                        value={reading}
                        onChange={(e) => setReading(e.target.value)}
                        placeholder="Enter reading"
                      />
                    </div>
                    <div>
                      <Label htmlFor="rating">Rate (₹/Unit)</Label>
                      <Input
                        id="rating"
                        type="number"
                        step="0.01"
                        value={rating}
                        onChange={(e) => setRating(e.target.value)}
                        placeholder="Enter rate"
                      />
                    </div>
                    <div>
                      <Label htmlFor="amount">Amount (₹)</Label>
                      <Input
                        id="amount"
                        type="number"
                        step="0.01"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Enter amount"
                      />
                    </div>
                  </div>
                  <Button onClick={handleSaveReading} className="w-full">
                    <Save className="w-4 h-4 mr-2" />
                    Save Reading
                  </Button>
                </GlassCard>
              )}

              {/* 12 Month History */}
              {selectedFloor === floorIndex && getCurrentMeter() && (
                <GlassCard className="p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    12 Month History - {getCurrentMeter().name}
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-border">
                      <thead>
                        <tr className="bg-muted/50">
                          <th className="border border-border p-2 text-left">Month</th>
                          <th className="border border-border p-2 text-right">Reading</th>
                          <th className="border border-border p-2 text-right">Rate (₹/Unit)</th>
                          <th className="border border-border p-2 text-right">Amount (₹)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {months.map((month) => {
                          const reading = getCurrentMeter().readings.find(r => r.month === month);
                          return (
                            <tr key={month}>
                              <td className="border border-border p-2 font-medium">{month}</td>
                              <td className="border border-border p-2 text-right">
                                {reading ? reading.reading.toFixed(0) : '-'}
                              </td>
                              <td className="border border-border p-2 text-right">
                                {reading ? reading.rating.toFixed(2) : '-'}
                              </td>
                              <td className="border border-border p-2 text-right">
                                {reading ? `₹${reading.amount.toFixed(2)}` : '-'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                      <tfoot>
                        <tr className="bg-muted/30 font-semibold">
                          <td className="border border-border p-2">Total</td>
                          <td className="border border-border p-2 text-right">
                            {getCurrentMeter().readings.reduce((sum, r) => sum + r.reading, 0).toFixed(0)}
                          </td>
                          <td className="border border-border p-2 text-right">-</td>
                          <td className="border border-border p-2 text-right">
                            ₹{getCurrentMeter().readings.reduce((sum, r) => sum + r.amount, 0).toFixed(2)}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </GlassCard>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default ElectricityMeterManagement;