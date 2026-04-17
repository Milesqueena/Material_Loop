import { Link } from "react-router";
import { Recycle, TrendingUp, Timer, Leaf, ArrowRight, Package, Map, FileCheck } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "../components/ui/card";

export default function Home() {
  const stats = [
    { label: "Materials Listed", value: "12,450", icon: Package, color: "text-emerald-600" },
    { label: "CO2 Saved (tons)", value: "8,932", icon: Leaf, color: "text-green-600" },
    { label: "Active Projects", value: "234", icon: TrendingUp, color: "text-blue-600" },
    { label: "Futures Orders", value: "156", icon: Timer, color: "text-orange-600" },
  ];

  const features = [
    {
      title: "Circular Market",
      description: "Buy and sell construction materials through spot sales or futures booking. Crowdfund dismantling projects.",
      icon: Recycle,
      link: "/market",
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Asset Listing",
      description: "AI-assisted posting with BIM import. Generate digital passports and calculate residual asset value instantly.",
      icon: Package,
      link: "/list",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Spatial-Temporal Dashboard",
      description: "Map-based search with logistics route preview and construction schedule alignment.",
      icon: Map,
      link: "/dashboard",
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Passport Center",
      description: "Material traceability, QA/QC reports, and carbon credit certification for every transaction.",
      icon: FileCheck,
      link: "/passport",
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="min-h-full">
      {/* Hero Section */}
      <section className="relative text-white py-20 bg-gray-900">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80"
            alt="Construction site"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/60 to-emerald-800/60"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-5xl font-bold mb-4">
              Transform Construction Waste into Valuable Assets
            </h2>
            <p className="text-xl text-emerald-100 mb-8">
              The first integrated marketplace for circular construction materials with time-space matching and carbon tracking
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/market">
                <Button size="lg" className="bg-white text-emerald-600 hover:bg-emerald-50">
                  Browse Market
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link to="/list">
                <Button size="lg" className="bg-white text-emerald-600 hover:bg-emerald-50">
                  List Your Materials
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.label} className="border-0 shadow-md">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500">{stat.label}</p>
                        <p className="text-3xl font-bold mt-1">{stat.value}</p>
                      </div>
                      <Icon className={`w-10 h-10 ${stat.color}`} />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-3">
              Integrated Product Architecture
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every module works together to create a seamless circular economy for construction materials
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-3`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link to={feature.link}>
                      <Button variant="outline" className="w-full">
                        Explore
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-16 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-center mb-12">
              Why Material Loop?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  1
                </div>
                <h4 className="font-semibold mb-2">Time-Space Matching</h4>
                <p className="text-gray-600">
                  Align construction schedules with material availability. Book futures to reduce costs.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  2
                </div>
                <h4 className="font-semibold mb-2">Digital Passports</h4>
                <p className="text-gray-600">
                  Full traceability with quality certifications and carbon footprint documentation.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  3
                </div>
                <h4 className="font-semibold mb-2">Zero-Warehousing</h4>
                <p className="text-gray-600">
                  Direct site-to-site logistics on dismantling day. Save costs and reduce material loss.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
