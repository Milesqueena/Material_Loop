import { useParams, Link, useNavigate } from "react-router";
import { ArrowLeft, MapPin, Package2, Calendar, Truck, Award, Leaf, Clock, CheckCircle2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/tabs";
import { toast } from "sonner";

export default function MaterialDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const material = {
    id: "1",
    name: "Structural Steel I-Beams",
    category: "Structural",
    type: "futures",
    quantity: "50 units (8m length)",
    brand: "ArcelorMittal",
    condition: "Grade A",
    price: 285,
    originalPrice: 450,
    location: "Berlin Construction Site, DE",
    distance: 45,
    availableDate: "September 2026",
    dismantlingDate: "2026-09-15",
    carbonSaved: 2.8,
    imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800",
    description:
      "High-quality structural steel I-beams from a premium office complex undergoing renovation. These beams have been in service for 15 years and maintain excellent structural integrity. Originally manufactured by ArcelorMittal to European standards.",
    specifications: {
      dimensions: "8 meters length, 300mm height, 150mm flange width",
      steelGrade: "S355J2+N",
      compressiveStrength: "355 MPa",
      fireResistance: "R60 rated",
      weight: "68 kg per meter",
      coating: "Hot-dip galvanized",
    },
    certifications: [
      "EN 1090-1:2009+A1:2011",
      "ISO 9001:2015",
      "CE Marking",
      "Original mill certificates available",
    ],
    dismantlingPlan:
      "Professional dismantling team will use mobile crane equipment. Beams will be carefully unbolted from connections, preserving all mounting points. Each beam will be inspected, cleaned, and prepared for direct shipment. Estimated dismantling time: 2 days.",
    seller: {
      name: "Berlin Construction Group",
      rating: 4.8,
      transactions: 127,
      verified: true,
    },
  };

  return (
    <div className="min-h-full bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link to="/market">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Market
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Images */}
            <Card className="overflow-hidden">
              <img
                src={material.imageUrl}
                alt={material.name}
                className="w-full h-96 object-cover"
              />
            </Card>

            {/* Details Tabs */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-3xl mb-3">{material.name}</CardTitle>
                    <div className="flex items-center gap-3 flex-wrap">
                      <Badge className="bg-emerald-600">
                        <Package2 className="w-3 h-3 mr-1" />
                        {material.category}
                      </Badge>
                      <Badge className="bg-orange-500">
                        <Clock className="w-3 h-3 mr-1" />
                        Futures
                      </Badge>
                      <Badge variant="outline" className="text-green-600 border-green-600">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        {material.condition}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="details">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="details">Details</TabsTrigger>
                    <TabsTrigger value="specifications">Specifications</TabsTrigger>
                    <TabsTrigger value="certifications">Certifications</TabsTrigger>
                    <TabsTrigger value="dismantling">Dismantling</TabsTrigger>
                  </TabsList>

                  <TabsContent value="details" className="space-y-4 mt-4">
                    <div>
                      <h4 className="font-semibold mb-2">Description</h4>
                      <p className="text-gray-600">{material.description}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Brand</p>
                        <p className="font-medium">{material.brand}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Quantity</p>
                        <p className="font-medium">{material.quantity}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Condition</p>
                        <p className="font-medium">{material.condition}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Service Life</p>
                        <p className="font-medium">15 years</p>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="specifications" className="space-y-3 mt-4">
                    {Object.entries(material.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b">
                        <span className="text-gray-600 capitalize">
                          {key.replace(/([A-Z])/g, " $1").trim()}:
                        </span>
                        <span className="font-medium">{value}</span>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="certifications" className="space-y-3 mt-4">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <Award className="w-6 h-6 text-green-600 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-green-900 mb-2">
                            Quality Certifications
                          </h4>
                          <ul className="space-y-2">
                            {material.certifications.map((cert, idx) => (
                              <li key={idx} className="flex items-center gap-2 text-sm">
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                                <span>{cert}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="dismantling" className="space-y-4 mt-4">
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-orange-600" />
                        Scheduled Dismantling Plan
                      </h4>
                      <p className="text-sm text-gray-700 mb-3">{material.dismantlingPlan}</p>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Dismantling Date</p>
                          <p className="font-semibold">
                            {new Date(material.dismantlingDate).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600">Expected Condition</p>
                          <p className="font-semibold">Intact & Ready for Reuse</p>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Seller Info */}
            <Card>
              <CardHeader>
                <CardTitle>Seller Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold">{material.seller.name}</h4>
                      {material.seller.verified && (
                        <Badge variant="outline" className="text-blue-600 border-blue-600">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>⭐ {material.seller.rating}/5.0</span>
                      <span>•</span>
                      <span>{material.seller.transactions} transactions</span>
                    </div>
                  </div>
                  <Button variant="outline">Contact Seller</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Pricing Card */}
            <Card>
              <CardHeader>
                <CardTitle>Pricing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-3xl font-bold text-emerald-600">${material.price}</span>
                    <span className="text-gray-500">per unit</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-400 line-through">
                      ${material.originalPrice}
                    </span>
                    <Badge className="bg-emerald-600">
                      {Math.round(
                        ((material.originalPrice - material.price) / material.originalPrice) * 100
                      )}
                      % off
                    </Badge>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Unit Price:</span>
                    <span className="font-medium">${material.price}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Quantity:</span>
                    <span className="font-medium">50 units</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Est. Logistics:</span>
                    <span className="font-medium">${Math.round(material.distance * 2.5)}</span>
                  </div>
                  <div className="flex justify-between font-semibold pt-2 border-t">
                    <span>Total Estimate:</span>
                    <span className="text-emerald-600">
                      ${(material.price * 50 + Math.round(material.distance * 2.5)).toLocaleString()}
                    </span>
                  </div>
                </div>

                <Button
                  className="w-full bg-emerald-600 hover:bg-emerald-700"
                  size="lg"
                  onClick={() => navigate(`/reserve?id=${material.id}`)}
                >
                  Reserve for {material.availableDate}
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    localStorage.setItem('pendingMaterial', JSON.stringify({
                      id: material.id,
                      name: material.name,
                      category: material.category,
                      quantity: material.quantity,
                      price: material.price,
                      availableDate: material.availableDate,
                    }));
                    toast.success("Material added to procurement list!", {
                      description: "Navigate to Project Center to assign to a project",
                    });
                    setTimeout(() => navigate('/projects'), 1500);
                  }}
                >
                  Add to Project Procurement List
                </Button>
              </CardContent>
            </Card>

            {/* Location */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Location
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="font-medium">{material.location}</p>
                  <p className="text-sm text-gray-600 mt-1">{material.distance} km from your location</p>
                </div>
                <div className="bg-gray-100 rounded-lg p-4 text-center">
                  <MapPin className="w-12 h-12 mx-auto text-emerald-600 mb-2" />
                  <p className="text-sm text-gray-600">Map view available in dashboard</p>
                </div>
              </CardContent>
            </Card>

            {/* Carbon Impact */}
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-900">
                  <Leaf className="w-5 h-5" />
                  Environmental Impact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-4">
                  <p className="text-4xl font-bold text-green-700">{material.carbonSaved}</p>
                  <p className="text-sm text-gray-600">tons CO₂ saved</p>
                </div>
                <p className="text-xs text-gray-600">
                  By choosing reclaimed materials over new production, this purchase avoids{" "}
                  {material.carbonSaved} tons of carbon emissions and preserves natural resources.
                </p>
                <div className="mt-4 pt-4 border-t border-green-200">
                  <p className="text-xs text-gray-600 flex items-center gap-1">
                    <Award className="w-4 h-4" />
                    ESG certificate will be generated upon purchase
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Availability */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Availability
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Type:</span>
                  <Badge className="bg-orange-500">Futures</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Available:</span>
                  <span className="font-medium">{material.availableDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Dismantling:</span>
                  <span className="font-medium">
                    {new Date(material.dismantlingDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="bg-orange-50 p-3 rounded-lg mt-3">
                  <p className="text-xs text-orange-800">
                    <Truck className="w-4 h-4 inline mr-1" />
                    Direct site-to-site delivery on dismantling day
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
