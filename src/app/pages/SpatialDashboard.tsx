import { useState } from "react";
import { MapPin, Navigation, Truck, Clock, Calendar, Filter, Package2, Ruler } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Slider } from "../components/ui/slider";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix Leaflet default icon paths broken by bundlers
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const spotIcon = new L.DivIcon({
  className: "",
  html: `<div style="width:32px;height:32px;background:#10b981;border-radius:50%;border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/></svg>
  </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -20],
});

const futuresIcon = new L.DivIcon({
  className: "",
  html: `<div style="width:32px;height:32px;background:#f97316;border-radius:50%;border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/></svg>
  </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -20],
});

const userIcon = new L.DivIcon({
  className: "",
  html: `<div style="width:20px;height:20px;background:#2563eb;border-radius:50%;border:4px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.4);"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

// Center map on Germany by default
const USER_CENTER: [number, number] = [51.1657, 10.4515];

function RecenterMap({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

interface MapMaterial {
  id: string;
  name: string;
  type: "spot" | "futures";
  location: string;
  lat: number;
  lng: number;
  distance: number;
  quantity: string;
  price: number;
  availableDate: string;
  dismantlingDate?: string;
}

const mockMapMaterials: MapMaterial[] = [
  {
    id: "1",
    name: "Structural Steel I-Beams",
    type: "futures",
    location: "Berlin Construction Site",
    lat: 52.52,
    lng: 13.405,
    distance: 45,
    quantity: "50 units",
    price: 285,
    availableDate: "Sept 2026",
    dismantlingDate: "2026-09-15",
  },
  {
    id: "2",
    name: "Double-Glazed Windows",
    type: "spot",
    location: "Munich Warehouse",
    lat: 48.1351,
    lng: 11.582,
    distance: 12,
    quantity: "30 units",
    price: 180,
    availableDate: "Available Now",
  },
  {
    id: "3",
    name: "Concrete Prefab Panels",
    type: "futures",
    location: "Frankfurt Office Complex",
    lat: 50.1109,
    lng: 8.6821,
    distance: 65,
    quantity: "100 panels",
    price: 420,
    availableDate: "Oct 2026",
    dismantlingDate: "2026-10-20",
  },
];

export default function SpatialDashboard() {
  const [searchRadius, setSearchRadius] = useState([50]);
  const [selectedMonth, setSelectedMonth] = useState("2026-09");
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null);

  const filteredMaterials = mockMapMaterials.filter((m) => m.distance <= searchRadius[0]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Spatial-Temporal Dashboard</h1>
        <p className="text-lg text-gray-600">
          Map-based search with logistics preview and construction schedule alignment
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Filters Panel */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Search Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location">Your Project Location</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input id="location" className="pl-10" placeholder="Enter address or coordinates" />
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Navigation className="w-4 h-4 mr-2" />
                Use Current Location
              </Button>
            </div>

            {/* Radius */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Search Radius</Label>
                <Badge variant="outline">{searchRadius[0]} km</Badge>
              </div>
              <Slider
                value={searchRadius}
                onValueChange={setSearchRadius}
                min={10}
                max={200}
                step={10}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>10 km</span>
                <span>200 km</span>
              </div>
            </div>

            {/* Time Filter */}
            <div className="space-y-2">
              <Label htmlFor="timeline">Construction Timeline</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  id="timeline"
                  type="month"
                  className="pl-10"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                />
              </div>
              <p className="text-xs text-gray-500">
                System will prioritize "Futures" materials scheduled for dismantling during this period
              </p>
            </div>

            {/* Material Type */}
            <div className="space-y-2">
              <Label htmlFor="materialType">Material Category</Label>
              <Select>
                <SelectTrigger id="materialType">
                  <SelectValue placeholder="All categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="structural">Structural</SelectItem>
                  <SelectItem value="windows">Windows & Doors</SelectItem>
                  <SelectItem value="flooring">Flooring</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Stats */}
            <div className="pt-4 border-t space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Materials Found:</span>
                <span className="font-semibold">{filteredMaterials.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Avg. Distance:</span>
                <span className="font-semibold">
                  {Math.round(
                    filteredMaterials.reduce((acc, m) => acc + m.distance, 0) /
                      filteredMaterials.length
                  )}{" "}
                  km
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Map and Materials */}
        <div className="lg:col-span-2 space-y-6">
          {/* Map View */}
          <Card className="overflow-hidden">
            <div className="relative h-[480px]">
              <MapContainer
                center={USER_CENTER}
                zoom={6}
                style={{ height: "100%", width: "100%" }}
                scrollWheelZoom={true}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* User location marker */}
                <Marker position={USER_CENTER} icon={userIcon}>
                  <Popup>
                    <div className="font-semibold text-blue-600">Your Project Location</div>
                    <div className="text-xs text-gray-500">Germany</div>
                  </Popup>
                </Marker>

                {/* Search radius circle */}
                <Circle
                  center={USER_CENTER}
                  radius={searchRadius[0] * 1000}
                  pathOptions={{ color: "#10b981", fillColor: "#10b981", fillOpacity: 0.05, weight: 2, dashArray: "6 4" }}
                />

                {/* Material markers */}
                {filteredMaterials.map((material) => (
                  <Marker
                    key={material.id}
                    position={[material.lat, material.lng]}
                    icon={material.type === "futures" ? futuresIcon : spotIcon}
                    eventHandlers={{ click: () => setSelectedMaterial(material.id) }}
                  >
                    <Popup>
                      <div className="min-w-[180px]">
                        <div className="font-semibold mb-1">{material.name}</div>
                        <div className="text-xs text-gray-500 mb-2">{material.location}</div>
                        <div className="flex gap-2 text-xs">
                          <span className={`px-2 py-0.5 rounded-full text-white ${material.type === "futures" ? "bg-orange-500" : "bg-emerald-500"}`}>
                            {material.type === "futures" ? "Futures" : "Spot"}
                          </span>
                          <span className="text-gray-600">{material.distance} km away</span>
                        </div>
                        <div className="mt-2 text-xs">
                          <span className="font-semibold text-emerald-600">${material.price}/unit</span>
                          <span className="text-gray-500 ml-2">{material.quantity}</span>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>

              {/* Legend overlay */}
              <div className="absolute bottom-4 left-4 z-[1000] bg-white rounded-lg shadow-md p-3 space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                  <span>Spot Stock</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 bg-orange-500 rounded-full" />
                  <span>Futures</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 bg-blue-600 rounded-full" />
                  <span>Your Location</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Materials List */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Available Materials in Range</h3>
            {filteredMaterials.map((material) => (
              <Card
                key={material.id}
                className={`cursor-pointer transition-all ${
                  selectedMaterial === material.id
                    ? "ring-2 ring-emerald-600 shadow-lg"
                    : "hover:shadow-md"
                }`}
                onClick={() => setSelectedMaterial(material.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold">{material.name}</h4>
                        <Badge
                          className={
                            material.type === "futures"
                              ? "bg-orange-500"
                              : "bg-emerald-500"
                          }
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

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500 text-xs mb-1">Location</p>
                          <p className="flex items-center gap-1 font-medium">
                            <MapPin className="w-3 h-3" />
                            {material.location}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs mb-1">Distance</p>
                          <p className="flex items-center gap-1 font-medium">
                            <Ruler className="w-3 h-3" />
                            {material.distance} km
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs mb-1">Quantity</p>
                          <p className="font-medium">{material.quantity}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs mb-1">Available</p>
                          <p className="font-medium">{material.availableDate}</p>
                        </div>
                      </div>

                      {/* Logistics Preview */}
                      {selectedMaterial === material.id && (
                        <div className="mt-4 pt-4 border-t">
                          <div className="bg-blue-50 rounded-lg p-4">
                            <div className="flex items-start gap-3">
                              <Truck className="w-5 h-5 text-blue-600 mt-0.5" />
                              <div className="flex-1">
                                <h5 className="font-semibold text-sm mb-2">
                                  Logistics Route Preview
                                </h5>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Estimated Transport Cost:</span>
                                    <span className="font-semibold">${Math.round(material.distance * 2.5)}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Delivery Time:</span>
                                    <span className="font-semibold">
                                      {Math.ceil(material.distance / 60)} hours
                                    </span>
                                  </div>
                                  {material.type === "futures" && material.dismantlingDate && (
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Direct Shipment Date:</span>
                                      <span className="font-semibold text-orange-600">
                                        {new Date(material.dismantlingDate).toLocaleDateString()}
                                      </span>
                                    </div>
                                  )}
                                </div>
                                <Button size="sm" className="w-full mt-3 bg-emerald-600">
                                  Reserve with Logistics
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="text-right">
                      <p className="text-2xl font-bold text-emerald-600">${material.price}</p>
                      <p className="text-xs text-gray-500">per unit</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
