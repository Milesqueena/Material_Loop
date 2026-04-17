import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { ArrowLeft, Calendar, Package, MapPin, Truck, CheckCircle2, CreditCard } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { toast } from "sonner";

export default function ReserveMaterial() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const materialId = searchParams.get("id");

  const [deliveryDate, setDeliveryDate] = useState("2026-09-15");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("invoice");

  const material = {
    id: "1",
    name: "Structural Steel I-Beams",
    category: "Structural",
    quantity: "50 units (8m length)",
    price: 285,
    location: "Berlin Construction Site, DE",
    distance: 45,
    availableDate: "September 2026",
    dismantlingDate: "2026-09-15",
    imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800",
  };

  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();

    if (!deliveryAddress || !contactName || !contactEmail) {
      toast.error("Please fill in all required fields");
      return;
    }

    toast.success("Material reserved successfully! Confirmation email sent.", {
      description: `Your reservation for ${material.name} is confirmed for ${deliveryDate}`,
    });

    setTimeout(() => {
      navigate("/projects");
    }, 2000);
  };

  const totalCost = material.price * 50 + Math.round(material.distance * 2.5);

  return (
    <div className="min-h-full bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" className="mb-6" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Reserve Material for September 2026</CardTitle>
                <CardDescription>
                  Complete the form below to reserve your materials for future delivery
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleReservation} className="space-y-6">
                  {/* Material Summary */}
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                    <div className="flex items-start gap-4">
                      <img
                        src={material.imageUrl}
                        alt={material.name}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{material.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{material.quantity}</p>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-emerald-600">{material.category}</Badge>
                          <span className="text-sm text-gray-500">
                            Available: {material.availableDate}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Delivery Information */}
                  <div className="space-y-4">
                    <h3 className="font-semibold flex items-center gap-2">
                      <Truck className="w-5 h-5" />
                      Delivery Information
                    </h3>

                    <div className="space-y-2">
                      <Label htmlFor="deliveryDate">Preferred Delivery Date</Label>
                      <Input
                        id="deliveryDate"
                        type="date"
                        value={deliveryDate}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        min="2026-09-15"
                        required
                      />
                      <p className="text-xs text-gray-500">
                        Earliest available: {new Date(material.dismantlingDate).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="deliveryAddress">Delivery Address *</Label>
                      <Input
                        id="deliveryAddress"
                        placeholder="Enter full construction site address"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="space-y-4">
                    <h3 className="font-semibold">Contact Information</h3>

                    <div className="space-y-2">
                      <Label htmlFor="contactName">Contact Name *</Label>
                      <Input
                        id="contactName"
                        placeholder="Full name"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="contactEmail">Email *</Label>
                        <Input
                          id="contactEmail"
                          type="email"
                          placeholder="email@example.com"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contactPhone">Phone Number</Label>
                        <Input
                          id="contactPhone"
                          type="tel"
                          placeholder="+49 123 456 7890"
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="space-y-4">
                    <h3 className="font-semibold flex items-center gap-2">
                      <CreditCard className="w-5 h-5" />
                      Payment Method
                    </h3>

                    <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="invoice">Invoice (Net 30)</SelectItem>
                        <SelectItem value="card">Credit Card</SelectItem>
                        <SelectItem value="wire">Wire Transfer</SelectItem>
                        <SelectItem value="escrow">Escrow Service</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Terms */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-900 mb-2">Reservation Terms</h4>
                    <ul className="space-y-1 text-sm text-blue-800">
                      <li>• 10% deposit required to confirm reservation</li>
                      <li>• Balance due upon delivery</li>
                      <li>• Materials will be inspected before shipment</li>
                      <li>• Free cancellation up to 14 days before delivery</li>
                      <li>• Site-to-site delivery included in price</li>
                    </ul>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700"
                    size="lg"
                  >
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    Confirm Reservation
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Summary */}
          <div className="lg:col-span-1 space-y-6">
            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Unit Price</span>
                    <span className="font-medium">${material.price}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Quantity</span>
                    <span className="font-medium">50 units</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">${(material.price * 50).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Est. Logistics</span>
                    <span className="font-medium">${Math.round(material.distance * 2.5)}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="text-xl font-bold text-emerald-600">
                      ${totalCost.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                  <p className="text-sm text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 inline mr-1" />
                    37% savings vs. new materials
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Location Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Source Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-medium mb-1">{material.location}</p>
                <p className="text-sm text-gray-600">{material.distance} km from your location</p>
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Timeline
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-600 mt-2"></div>
                  <div>
                    <p className="font-medium text-sm">Reservation Confirmed</p>
                    <p className="text-xs text-gray-500">Today</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-gray-300 mt-2"></div>
                  <div>
                    <p className="font-medium text-sm">Material Dismantling</p>
                    <p className="text-xs text-gray-500">
                      {new Date(material.dismantlingDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-gray-300 mt-2"></div>
                  <div>
                    <p className="font-medium text-sm">Delivery</p>
                    <p className="text-xs text-gray-500">
                      {new Date(deliveryDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
