import { useState } from "react";
import { Upload, Camera, FileText, Calendar, MapPin, Package, Sparkles, TrendingUp, Leaf } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import { toast } from "sonner";

export default function AssetListing() {
  const [listingType, setListingType] = useState<"spot" | "futures">("spot");
  const [step, setStep] = useState(1);

  const handleAIScan = () => {
    toast.success("AI scan completed! Material identified as Structural Steel I-Beams");
    setStep(2);
  };

  const handleBIMImport = () => {
    toast.success("BIM model imported! 234 materials automatically cataloged");
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Asset listed successfully! Your digital passport has been generated.");
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Asset Listing</h1>
        <p className="text-lg text-gray-600">
          Transform waste into assets with AI-powered listing and BIM integration
        </p>
      </div>

      {/* Quick Import Options */}
      {step === 1 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={handleAIScan}>
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Camera className="w-8 h-8 text-emerald-600" />
              </div>
              <CardTitle>AI Photo Scan</CardTitle>
              <CardDescription>
                Take a photo and let AI identify materials and generate specifications
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline">
                <Sparkles className="w-4 h-4 mr-2" />
                Start Scanning
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={handleBIMImport}>
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle>BIM Import</CardTitle>
              <CardDescription>
                Upload architectural BIM models to auto-generate detailed inventory
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline">
                <Upload className="w-4 h-4 mr-2" />
                Import BIM
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setStep(2)}>
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Package className="w-8 h-8 text-purple-600" />
              </div>
              <CardTitle>Manual Entry</CardTitle>
              <CardDescription>
                Enter material details manually with guided form assistance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline">
                Start Form
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {step === 2 && (
        <>
          {/* Supply Type Selection */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Define Supply Type</CardTitle>
              <CardDescription>
                Choose whether materials are ready now or pending dismantling
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={listingType} onValueChange={(v) => setListingType(v as "spot" | "futures")}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="spot">
                    <Package className="w-4 h-4 mr-2" />
                    Spot Stock
                  </TabsTrigger>
                  <TabsTrigger value="futures">
                    <Calendar className="w-4 h-4 mr-2" />
                    Futures
                  </TabsTrigger>
                </TabsList>

                <div className="mt-4">
                  {listingType === "spot" ? (
                    <div className="bg-emerald-50 p-4 rounded-lg">
                      <p className="text-sm text-emerald-800">
                        <strong>Spot Stock:</strong> Materials already dismantled, in storage, or surplus inventory available for immediate purchase
                      </p>
                    </div>
                  ) : (
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <p className="text-sm text-orange-800">
                        <strong>Futures:</strong> Materials currently in-use but scheduled for dismantling. Buyers can reserve now for future delivery at reduced prices
                      </p>
                    </div>
                  )}
                </div>
              </Tabs>
            </CardContent>
          </Card>

          {/* Listing Form */}
          <form onSubmit={handleSubmit}>
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Material Details</CardTitle>
                <CardDescription>
                  Provide accurate information to generate a trusted digital passport
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Material Name *</Label>
                    <Input id="name" placeholder="e.g., Structural Steel I-Beams" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select>
                      <SelectTrigger id="category">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="structural">Structural</SelectItem>
                        <SelectItem value="windows">Windows & Doors</SelectItem>
                        <SelectItem value="flooring">Flooring</SelectItem>
                        <SelectItem value="electrical">Electrical</SelectItem>
                        <SelectItem value="plumbing">Plumbing</SelectItem>
                        <SelectItem value="hvac">HVAC</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="brand">Original Brand *</Label>
                    <Input id="brand" placeholder="e.g., ArcelorMittal" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="quantity">Quantity *</Label>
                    <Input id="quantity" placeholder="e.g., 50 units (8m length)" required />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="serviceLife">Service Life (years) *</Label>
                    <Input id="serviceLife" type="number" placeholder="e.g., 15" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="condition">Condition *</Label>
                    <Select>
                      <SelectTrigger id="condition">
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="grade-a">Grade A - Excellent</SelectItem>
                        <SelectItem value="grade-b">Grade B - Good</SelectItem>
                        <SelectItem value="grade-c">Grade C - Fair</SelectItem>
                        <SelectItem value="surplus">Surplus/New</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="specifications">Technical Specifications</Label>
                  <Textarea
                    id="specifications"
                    placeholder="Enter technical details (e.g., compressive strength, fire resistance ratings, dimensions...)"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="certifications">Quality Certifications *</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-emerald-500 transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-600 mb-1">Upload original quality certification documents</p>
                    <p className="text-xs text-gray-400">PDF, JPG, PNG up to 10MB</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Location & Timing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="location">Location *</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input id="location" className="pl-10" placeholder="e.g., Berlin, Germany" required />
                    </div>
                  </div>
                  {listingType === "futures" && (
                    <div className="space-y-2">
                      <Label htmlFor="dismantlingDate">Scheduled Dismantling Date *</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input id="dismantlingDate" type="date" className="pl-10" required />
                      </div>
                    </div>
                  )}
                </div>

                {listingType === "futures" && (
                  <div className="space-y-2">
                    <Label htmlFor="dismantlingPlan">Dismantling Plan</Label>
                    <Textarea
                      id="dismantlingPlan"
                      placeholder="Describe the suggested dismantling method to ensure intact materials..."
                      rows={3}
                    />
                    <p className="text-xs text-gray-500">Providing dismantling details increases buyer confidence</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Pricing</CardTitle>
                <CardDescription>
                  Set competitive prices based on market conditions and type
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price per Unit ($) *</Label>
                    <Input id="price" type="number" placeholder="e.g., 285" required />
                    {listingType === "futures" && (
                      <p className="text-xs text-orange-600">
                        Futures pricing typically 30-40% lower than spot to attract forward-planning buyers
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="originalPrice">Original Market Price ($)</Label>
                    <Input id="originalPrice" type="number" placeholder="e.g., 450" />
                  </div>
                </div>

                {/* Asset Value Calculator */}
                <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-4 rounded-lg border border-emerald-200">
                  <div className="flex items-start gap-3">
                    <div className="bg-emerald-600 text-white rounded-full p-2">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-emerald-900 mb-2">Estimated Asset Value</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Potential Revenue</p>
                          <p className="text-2xl font-bold text-emerald-700">$14,250</p>
                        </div>
                        <div>
                          <p className="text-gray-600 flex items-center gap-1">
                            <Leaf className="w-4 h-4" />
                            Carbon Reduction
                          </p>
                          <p className="text-2xl font-bold text-green-700">2.8 tons CO₂</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1">
                Back
              </Button>
              <Button type="submit" className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                Generate Digital Passport & List Asset
              </Button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
