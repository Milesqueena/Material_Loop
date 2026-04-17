import { useState } from "react";
import { Link } from "react-router";
import { Search, Filter, Clock, MapPin, Package2, TrendingDown, Leaf, Calendar } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

interface Material {
  id: string;
  name: string;
  category: string;
  type: "spot" | "futures";
  quantity: string;
  brand: string;
  condition: string;
  price: number;
  originalPrice?: number;
  location: string;
  distance: number;
  availableDate: string;
  carbonSaved: number;
  imageUrl: string;
  dismantlingDate?: string;
}

const mockMaterials: Material[] = [
  {
    id: "1",
    name: "Structural Steel I-Beams",
    category: "Structural",
    type: "futures",
    quantity: "50 units (8m length)",
    brand: "ArcelorMittal",
    condition: "Grade A",
    price: 285,
    originalPrice: 450,
    location: "Berlin, DE",
    distance: 45,
    availableDate: "Sept 2026",
    dismantlingDate: "2026-09-15",
    carbonSaved: 2.8,
    imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400",
  },
  {
    id: "2",
    name: "Double-Glazed Windows",
    category: "Windows & Doors",
    type: "spot",
    quantity: "30 units (1.5m x 2m)",
    brand: "Velux",
    condition: "Excellent",
    price: 180,
    originalPrice: 320,
    location: "Munich, DE",
    distance: 12,
    availableDate: "Available Now",
    carbonSaved: 1.5,
    imageUrl: "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=400",
  },
  {
    id: "3",
    name: "Ceramic Floor Tiles",
    category: "Flooring",
    type: "spot",
    quantity: "500 m²",
    brand: "Porcelanosa",
    condition: "Surplus/New",
    price: 35,
    originalPrice: 65,
    location: "Hamburg, DE",
    distance: 8,
    availableDate: "Available Now",
    carbonSaved: 0.8,
    imageUrl: "https://images.unsplash.com/photo-1615873968403-89e068629265?w=400",
  },
  {
    id: "4",
    name: "Concrete Prefab Panels",
    category: "Structural",
    type: "futures",
    quantity: "100 panels (3m x 6m)",
    brand: "Heidelberg Materials",
    condition: "Grade A",
    price: 420,
    originalPrice: 680,
    location: "Frankfurt, DE",
    distance: 65,
    availableDate: "Oct 2026",
    dismantlingDate: "2026-10-20",
    carbonSaved: 4.2,
    imageUrl: "https://images.unsplash.com/photo-1590859808308-3d2d9c515b1a?w=400",
  },
  {
    id: "5",
    name: "LED Office Lighting Fixtures",
    category: "Electrical",
    type: "spot",
    quantity: "200 units",
    brand: "Philips",
    condition: "Good",
    price: 45,
    originalPrice: 95,
    location: "Cologne, DE",
    distance: 28,
    availableDate: "Available Now",
    carbonSaved: 0.3,
    imageUrl: "https://images.unsplash.com/photo-1695221804122-8785f907f033?w=400",
  },
  {
    id: "6",
    name: "Oak Hardwood Flooring",
    category: "Flooring",
    type: "futures",
    quantity: "350 m²",
    brand: "Kährs",
    condition: "Excellent",
    price: 68,
    originalPrice: 125,
    location: "Stuttgart, DE",
    distance: 52,
    availableDate: "Aug 2026",
    dismantlingDate: "2026-08-10",
    carbonSaved: 1.9,
    imageUrl: "https://images.unsplash.com/photo-1534237886190-ced735ca4b73?w=400",
  },
];

export default function CircularMarket() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTab, setSelectedTab] = useState("all");

  const filteredMaterials = mockMaterials.filter((material) => {
    const matchesSearch = material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      material.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || material.category === selectedCategory;
    const matchesTab = selectedTab === "all" || material.type === selectedTab;
    return matchesSearch && matchesCategory && matchesTab;
  });

  const categories = ["all", ...Array.from(new Set(mockMaterials.map((m) => m.category)))];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Circular Market</h1>
        <p className="text-lg text-gray-600">
          Buy construction materials through spot sales or futures booking
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search materials, categories..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-[200px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.slice(1).map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="mb-8">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="all">All Materials</TabsTrigger>
          <TabsTrigger value="spot">Spot Stock</TabsTrigger>
          <TabsTrigger value="futures">Futures</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <MaterialGrid materials={filteredMaterials} />
        </TabsContent>
        <TabsContent value="spot" className="mt-6">
          <MaterialGrid materials={filteredMaterials} />
        </TabsContent>
        <TabsContent value="futures" className="mt-6">
          <MaterialGrid materials={filteredMaterials} />
        </TabsContent>
      </Tabs>

      {filteredMaterials.length === 0 && (
        <div className="text-center py-12">
          <Package2 className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg">No materials found matching your criteria</p>
        </div>
      )}
    </div>
  );
}

function MaterialGrid({ materials }: { materials: Material[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {materials.map((material) => (
        <Card key={material.id} className="hover:shadow-lg transition-shadow overflow-hidden">
          <div className="relative h-48 overflow-hidden">
            <img
              src={material.imageUrl}
              alt={material.name}
              className="w-full h-full object-cover"
            />
            <Badge
              className={`absolute top-3 right-3 ${
                material.type === "futures"
                  ? "bg-orange-500 hover:bg-orange-600"
                  : "bg-emerald-500 hover:bg-emerald-600"
              }`}
            >
              {material.type === "futures" ? (
                <>
                  <Clock className="w-3 h-3 mr-1" />
                  Futures
                </>
              ) : (
                <>
                  <Package2 className="w-3 h-3 mr-1" />
                  Spot
                </>
              )}
            </Badge>
          </div>

          <CardHeader>
            <CardTitle className="text-lg">{material.name}</CardTitle>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <MapPin className="w-4 h-4" />
              <span>{material.location}</span>
              <span className="text-gray-300">•</span>
              <span>{material.distance}km away</span>
            </div>
          </CardHeader>

          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Brand:</span>
                <span className="font-medium">{material.brand}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Quantity:</span>
                <span className="font-medium">{material.quantity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Condition:</span>
                <span className="font-medium">{material.condition}</span>
              </div>
              {material.type === "futures" && material.dismantlingDate && (
                <div className="flex justify-between items-center bg-orange-50 -mx-4 -mb-2 px-4 py-2 mt-3">
                  <span className="text-gray-500 flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Available:
                  </span>
                  <span className="font-medium text-orange-700">{material.availableDate}</span>
                </div>
              )}
              {material.type === "spot" && (
                <div className="flex justify-between items-center bg-emerald-50 -mx-4 -mb-2 px-4 py-2 mt-3">
                  <span className="text-gray-500 flex items-center gap-1">
                    <Package2 className="w-4 h-4" />
                    Status:
                  </span>
                  <span className="font-medium text-emerald-700">{material.availableDate}</span>
                </div>
              )}
            </div>
          </CardContent>

          <CardFooter className="flex-col items-stretch gap-3 border-t pt-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-emerald-600">
                    ${material.price}
                  </span>
                  {material.originalPrice && (
                    <>
                      <span className="text-sm text-gray-400 line-through">
                        ${material.originalPrice}
                      </span>
                      <Badge variant="outline" className="text-emerald-600 border-emerald-600">
                        <TrendingDown className="w-3 h-3 mr-1" />
                        {Math.round(((material.originalPrice - material.price) / material.originalPrice) * 100)}% off
                      </Badge>
                    </>
                  )}
                </div>
                <p className="text-xs text-gray-500">per unit</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600 bg-green-50 px-3 py-2 rounded">
              <Leaf className="w-4 h-4 text-green-600" />
              <span>
                Saves <span className="font-semibold text-green-700">{material.carbonSaved} tons CO₂</span>
              </span>
            </div>

            <Link to={`/market/${material.id}`}>
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                View Details
              </Button>
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
