import { useState } from "react";
import { FileCheck, Search, Download, Leaf, Award, TrendingUp, Package, Calendar, MapPin } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/tabs";

interface Passport {
  id: string;
  materialName: string;
  transactionId: string;
  date: string;
  type: "purchase" | "sale";
  brand: string;
  quantity: string;
  origin: string;
  destination: string;
  carbonSaved: number;
  certificationUrl: string;
  qaStatus: "verified" | "pending" | "certified";
}

const mockPassports: Passport[] = [
  {
    id: "PSP-2026-001",
    materialName: "Structural Steel I-Beams",
    transactionId: "TXN-891234",
    date: "2026-03-15",
    type: "purchase",
    brand: "ArcelorMittal",
    quantity: "50 units (8m length)",
    origin: "Berlin Office Complex, DE",
    destination: "Hamburg Residential Project, DE",
    carbonSaved: 2.8,
    certificationUrl: "#",
    qaStatus: "certified",
  },
  {
    id: "PSP-2026-002",
    materialName: "Double-Glazed Windows",
    transactionId: "TXN-891567",
    date: "2026-02-28",
    type: "sale",
    brand: "Velux",
    quantity: "30 units (1.5m x 2m)",
    origin: "Munich Warehouse, DE",
    destination: "Frankfurt Office Building, DE",
    carbonSaved: 1.5,
    certificationUrl: "#",
    qaStatus: "verified",
  },
  {
    id: "PSP-2026-003",
    materialName: "Concrete Prefab Panels",
    transactionId: "TXN-891890",
    date: "2026-01-20",
    type: "purchase",
    brand: "Heidelberg Materials",
    quantity: "100 panels (3m x 6m)",
    origin: "Frankfurt Construction Site, DE",
    destination: "Cologne Mixed-Use Development, DE",
    carbonSaved: 4.2,
    certificationUrl: "#",
    qaStatus: "certified",
  },
];

export default function PassportCenter() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTab, setSelectedTab] = useState("all");

  const filteredPassports = mockPassports.filter((passport) => {
    const matchesSearch =
      passport.materialName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      passport.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      passport.transactionId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab =
      selectedTab === "all" ||
      (selectedTab === "purchases" && passport.type === "purchase") ||
      (selectedTab === "sales" && passport.type === "sale");
    return matchesSearch && matchesTab;
  });

  const totalCarbonSaved = mockPassports.reduce((acc, p) => acc + p.carbonSaved, 0);
  const totalTransactions = mockPassports.length;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Passport Center</h1>
        <p className="text-lg text-gray-600">
          Material traceability, QA/QC reports, and carbon credit certification
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Carbon Saved</p>
                <p className="text-3xl font-bold text-green-700">{totalCarbonSaved.toFixed(1)} tons</p>
                <p className="text-xs text-gray-500 mt-1">CO₂ Equivalent</p>
              </div>
              <Leaf className="w-12 h-12 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">ESG Certificates</p>
                <p className="text-3xl font-bold text-blue-700">{totalTransactions}</p>
                <p className="text-xs text-gray-500 mt-1">Generated</p>
              </div>
              <Award className="w-12 h-12 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Virgin Materials Saved</p>
                <p className="text-3xl font-bold text-purple-700">156 tons</p>
                <p className="text-xs text-gray-500 mt-1">Circular Economy Impact</p>
              </div>
              <TrendingUp className="w-12 h-12 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search by material name, passport ID, or transaction ID..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="all">All Passports</TabsTrigger>
          <TabsTrigger value="purchases">My Purchases</TabsTrigger>
          <TabsTrigger value="sales">My Sales</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedTab}>
          <div className="space-y-4">
            {filteredPassports.map((passport) => (
              <Card key={passport.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-xl">{passport.materialName}</CardTitle>
                        <Badge
                          className={
                            passport.type === "purchase"
                              ? "bg-blue-500"
                              : "bg-emerald-500"
                          }
                        >
                          {passport.type === "purchase" ? "Purchased" : "Sold"}
                        </Badge>
                        <Badge
                          variant="outline"
                          className={
                            passport.qaStatus === "certified"
                              ? "text-green-600 border-green-600"
                              : passport.qaStatus === "verified"
                              ? "text-blue-600 border-blue-600"
                              : "text-yellow-600 border-yellow-600"
                          }
                        >
                          <Award className="w-3 h-3 mr-1" />
                          {passport.qaStatus === "certified"
                            ? "QA Certified"
                            : passport.qaStatus === "verified"
                            ? "Verified"
                            : "Pending"}
                        </Badge>
                      </div>
                      <CardDescription className="flex items-center gap-4 text-sm">
                        <span className="flex items-center gap-1">
                          <FileCheck className="w-4 h-4" />
                          Passport: {passport.id}
                        </span>
                        <span className="text-gray-300">|</span>
                        <span className="flex items-center gap-1">
                          <Package className="w-4 h-4" />
                          Transaction: {passport.transactionId}
                        </span>
                        <span className="text-gray-300">|</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(passport.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </span>
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Material Details */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm text-gray-700 mb-3">
                        Material Details
                      </h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Brand:</span>
                          <span className="font-medium">{passport.brand}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Quantity:</span>
                          <span className="font-medium">{passport.quantity}</span>
                        </div>
                      </div>
                    </div>

                    {/* Traceability */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm text-gray-700 mb-3">
                        Traceability Chain
                      </h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                          <div>
                            <p className="text-gray-500 text-xs">Origin</p>
                            <p className="font-medium">{passport.origin}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-center text-gray-300">
                          <div className="w-full border-t border-dashed" />
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-emerald-600 mt-0.5" />
                          <div>
                            <p className="text-gray-500 text-xs">Destination</p>
                            <p className="font-medium">{passport.destination}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Carbon Impact */}
                  <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-green-600 text-white rounded-full p-2">
                          <Leaf className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-700">
                            Environmental Impact
                          </p>
                          <p className="text-xs text-gray-500">
                            By choosing reclaimed materials
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-700">
                          {passport.carbonSaved} tons
                        </p>
                        <p className="text-xs text-gray-600">CO₂ Saved</p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 mt-6">
                    <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                      <Download className="w-4 h-4 mr-2" />
                      Download ESG Certificate
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <FileCheck className="w-4 h-4 mr-2" />
                      View QA Report
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {filteredPassports.length === 0 && (
        <div className="text-center py-12">
          <FileCheck className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg">No passports found</p>
        </div>
      )}
    </div>
  );
}
