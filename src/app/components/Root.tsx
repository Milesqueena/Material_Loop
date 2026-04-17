import { Outlet, Link, useLocation } from "react-router";
import { Package, Store, Map, FileCheck, FolderKanban, LayoutDashboard } from "lucide-react";
import { Toaster } from "./ui/sonner";

export default function Root() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: LayoutDashboard },
    { path: "/market", label: "Circular Market", icon: Store },
    { path: "/list", label: "Asset Listing", icon: Package },
    { path: "/dashboard", label: "Map Dashboard", icon: Map },
    { path: "/passport", label: "Passport Center", icon: FileCheck },
    { path: "/projects", label: "Project Center", icon: FolderKanban },
  ];

  return (
    <div className="h-screen flex flex-col">
      <Toaster position="top-right" />
      {/* Header */}
      <header className="bg-emerald-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <Package className="w-8 h-8" />
              <div>
                <h1 className="text-2xl font-bold">Material Loop</h1>
                <p className="text-xs text-emerald-100">Circular Construction Marketplace</p>
              </div>
            </Link>
            <nav className="flex gap-1">
              {navItems.slice(1).map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path ||
                  (item.path !== "/" && location.pathname.startsWith(item.path));
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                      isActive
                        ? "bg-white text-emerald-600"
                        : "text-white hover:bg-emerald-500"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden md:inline">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-gray-50">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4">
        <div className="container mx-auto px-4 text-center text-sm">
          <p>© 2026 Material Loop - Shifting from Waste Disposal to Asset Management</p>
        </div>
      </footer>
    </div>
  );
}
