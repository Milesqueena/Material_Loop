import { useState, useEffect } from "react";
import { Plus, FolderKanban, Calendar, CheckCircle2, Clock, AlertCircle, Package } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { toast } from "sonner";

interface Project {
  id: string;
  name: string;
  location: string;
  startDate: string;
  status: "planning" | "in-progress" | "completed";
  materials: MaterialRequirement[];
  progress: number;
}

interface MaterialRequirement {
  id: string;
  name: string;
  category: string;
  quantity: string;
  neededBy: string;
  status: "needed" | "sourced" | "ordered" | "delivered";
  matchedMaterialId?: string;
  price?: number;
}

const mockProjects: Project[] = [
  {
    id: "PRJ-001",
    name: "Hamburg Residential Complex",
    location: "Hamburg, Germany",
    startDate: "2026-06-01",
    status: "planning",
    progress: 35,
    materials: [
      {
        id: "MAT-001",
        name: "Structural Steel I-Beams",
        category: "Structural",
        quantity: "50 units (8m)",
        neededBy: "2026-09-15",
        status: "sourced",
        matchedMaterialId: "1",
        price: 285,
      },
      {
        id: "MAT-002",
        name: "Double-Glazed Windows",
        category: "Windows & Doors",
        quantity: "80 units",
        neededBy: "2026-10-20",
        status: "needed",
      },
      {
        id: "MAT-003",
        name: "Ceramic Floor Tiles",
        category: "Flooring",
        quantity: "600 m²",
        neededBy: "2026-11-01",
        status: "ordered",
        matchedMaterialId: "3",
        price: 35,
      },
    ],
  },
  {
    id: "PRJ-002",
    name: "Munich Office Renovation",
    location: "Munich, Germany",
    startDate: "2026-08-15",
    status: "planning",
    progress: 20,
    materials: [
      {
        id: "MAT-004",
        name: "LED Office Lighting",
        category: "Electrical",
        quantity: "150 units",
        neededBy: "2026-09-30",
        status: "needed",
      },
      {
        id: "MAT-005",
        name: "Oak Hardwood Flooring",
        category: "Flooring",
        quantity: "300 m²",
        neededBy: "2026-10-15",
        status: "sourced",
        matchedMaterialId: "6",
        price: 68,
      },
    ],
  },
  {
    id: "PRJ-003",
    name: "Frankfurt Mixed-Use Development",
    location: "Frankfurt, Germany",
    startDate: "2026-05-01",
    status: "in-progress",
    progress: 68,
    materials: [
      {
        id: "MAT-006",
        name: "Concrete Prefab Panels",
        category: "Structural",
        quantity: "120 panels",
        neededBy: "2026-07-01",
        status: "delivered",
        matchedMaterialId: "4",
        price: 420,
      },
    ],
  },
];

export default function ProjectCenter() {
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [selectedProject, setSelectedProject] = useState<Project | null>(projects[0]);
  const [isNewProjectOpen, setIsNewProjectOpen] = useState(false);
  const [isAddMaterialOpen, setIsAddMaterialOpen] = useState(false);
  const [selectedProjectForMaterial, setSelectedProjectForMaterial] = useState<string>("");
  const [pendingMaterial, setPendingMaterial] = useState<any>(null);

  useEffect(() => {
    const storedMaterial = localStorage.getItem('pendingMaterial');
    if (storedMaterial) {
      const material = JSON.parse(storedMaterial);
      setPendingMaterial(material);
      setIsAddMaterialOpen(true);
      localStorage.removeItem('pendingMaterial');
    }
  }, []);

  const addMaterialToProject = () => {
    if (!selectedProjectForMaterial || !pendingMaterial) {
      toast.error("Please select a project");
      return;
    }

    const newMaterial: MaterialRequirement = {
      id: `MAT-${Date.now()}`,
      name: pendingMaterial.name,
      category: pendingMaterial.category,
      quantity: pendingMaterial.quantity,
      neededBy: pendingMaterial.availableDate || "2026-09-15",
      status: "sourced",
      matchedMaterialId: pendingMaterial.id,
      price: pendingMaterial.price,
    };

    setProjects(projects.map(project => {
      if (project.id === selectedProjectForMaterial) {
        return {
          ...project,
          materials: [...project.materials, newMaterial]
        };
      }
      return project;
    }));

    if (selectedProject?.id === selectedProjectForMaterial) {
      setSelectedProject({
        ...selectedProject,
        materials: [...selectedProject.materials, newMaterial]
      });
    }

    toast.success("Material added to project successfully!");
    setIsAddMaterialOpen(false);
    setPendingMaterial(null);
    setSelectedProjectForMaterial("");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "needed":
        return "bg-red-100 text-red-700 border-red-300";
      case "sourced":
        return "bg-blue-100 text-blue-700 border-blue-300";
      case "ordered":
        return "bg-orange-100 text-orange-700 border-orange-300";
      case "delivered":
        return "bg-green-100 text-green-700 border-green-300";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "needed":
        return <AlertCircle className="w-4 h-4" />;
      case "sourced":
        return <Package className="w-4 h-4" />;
      case "ordered":
        return <Clock className="w-4 h-4" />;
      case "delivered":
        return <CheckCircle2 className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Project Center</h1>
          <p className="text-lg text-gray-600">
            Manage construction projects and align procurement with material availability
          </p>
        </div>
        <Dialog open={isNewProjectOpen} onOpenChange={setIsNewProjectOpen}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="w-4 h-4 mr-2" />
              New Project
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Project</DialogTitle>
              <DialogDescription>
                Set up a new construction project to track material requirements
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="projectName">Project Name</Label>
                <Input id="projectName" placeholder="e.g., Hamburg Residential Complex" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="projectLocation">Location</Label>
                <Input id="projectLocation" placeholder="e.g., Hamburg, Germany" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="projectStart">Start Date</Label>
                <Input id="projectStart" type="date" />
              </div>
              <Button className="w-full bg-emerald-600">Create Project</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Projects List */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="font-semibold text-lg mb-4">My Projects ({projects.length})</h3>
          {projects.map((project) => (
            <Card
              key={project.id}
              className={`cursor-pointer transition-all ${
                selectedProject?.id === project.id
                  ? "ring-2 ring-emerald-600 shadow-lg"
                  : "hover:shadow-md"
              }`}
              onClick={() => setSelectedProject(project)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-base">{project.name}</CardTitle>
                    <CardDescription className="text-sm mt-1">
                      {project.location}
                    </CardDescription>
                  </div>
                  <Badge
                    className={
                      project.status === "completed"
                        ? "bg-green-500"
                        : project.status === "in-progress"
                        ? "bg-blue-500"
                        : "bg-gray-500"
                    }
                  >
                    {project.status === "in-progress" ? "In Progress" : project.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Progress</span>
                    <span className="font-semibold">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                  <div className="flex items-center gap-2 text-xs text-gray-500 mt-3">
                    <Calendar className="w-3 h-3" />
                    <span>Starts {new Date(project.startDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Package className="w-3 h-3" />
                    <span>{project.materials.length} materials tracked</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Project Details */}
        {selectedProject ? (
          <div className="lg:col-span-2 space-y-6">
            {/* Project Header */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl">{selectedProject.name}</CardTitle>
                    <CardDescription className="text-base mt-2">
                      {selectedProject.location}
                    </CardDescription>
                  </div>
                  <FolderKanban className="w-8 h-8 text-emerald-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Status</p>
                    <Badge
                      className={
                        selectedProject.status === "completed"
                          ? "bg-green-500"
                          : selectedProject.status === "in-progress"
                          ? "bg-blue-500"
                          : "bg-gray-500"
                      }
                    >
                      {selectedProject.status === "in-progress"
                        ? "In Progress"
                        : selectedProject.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Start Date</p>
                    <p className="font-semibold">
                      {new Date(selectedProject.startDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Completion</p>
                    <p className="font-semibold">{selectedProject.progress}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Procurement List */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Procurement List</CardTitle>
                    <CardDescription>
                      Material requirements aligned with construction schedule
                    </CardDescription>
                  </div>
                  <Button size="sm" variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Material
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {selectedProject.materials.map((material) => (
                    <Card key={material.id} className="border-l-4 border-l-emerald-600">
                      <CardContent className="pt-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{material.name}</h4>
                            <p className="text-sm text-gray-500">{material.category}</p>
                          </div>
                          <Badge className={getStatusColor(material.status)}>
                            {getStatusIcon(material.status)}
                            <span className="ml-1 capitalize">{material.status}</span>
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-gray-500 text-xs mb-1">Quantity</p>
                            <p className="font-medium">{material.quantity}</p>
                          </div>
                          <div>
                            <p className="text-gray-500 text-xs mb-1">Needed By</p>
                            <p className="font-medium flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(material.neededBy).toLocaleDateString("en-US", {
                                month: "short",
                                year: "numeric",
                              })}
                            </p>
                          </div>
                          {material.price && (
                            <div>
                              <p className="text-gray-500 text-xs mb-1">Unit Price</p>
                              <p className="font-medium text-emerald-600">${material.price}</p>
                            </div>
                          )}
                          {material.price && (
                            <div>
                              <p className="text-gray-500 text-xs mb-1">Est. Total</p>
                              <p className="font-medium">
                                ${(material.price * parseInt(material.quantity)).toLocaleString()}
                              </p>
                            </div>
                          )}
                        </div>

                        {material.status === "needed" ? (
                          <Button
                            size="sm"
                            className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700"
                          >
                            Find Matching Materials
                          </Button>
                        ) : material.status === "sourced" ? (
                          <Button size="sm" variant="outline" className="w-full mt-4">
                            View Matched Material & Reserve
                          </Button>
                        ) : null}
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Summary */}
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500 mb-1">Total Items</p>
                      <p className="text-lg font-semibold">{selectedProject.materials.length}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Needed</p>
                      <p className="text-lg font-semibold text-red-600">
                        {selectedProject.materials.filter((m) => m.status === "needed").length}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Sourced</p>
                      <p className="text-lg font-semibold text-blue-600">
                        {selectedProject.materials.filter((m) => m.status === "sourced").length}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Delivered</p>
                      <p className="text-lg font-semibold text-green-600">
                        {selectedProject.materials.filter((m) => m.status === "delivered").length}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="lg:col-span-2 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <FolderKanban className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p>Select a project to view details</p>
            </div>
          </div>
        )}
      </div>

      {/* Add Material to Project Dialog */}
      <Dialog open={isAddMaterialOpen} onOpenChange={setIsAddMaterialOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Material to Project</DialogTitle>
            <DialogDescription>
              Select which project to add this material to
            </DialogDescription>
          </DialogHeader>

          {pendingMaterial && (
            <div className="space-y-4 py-4">
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                <h4 className="font-semibold text-sm mb-1">{pendingMaterial.name}</h4>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Badge className="bg-emerald-600">{pendingMaterial.category}</Badge>
                  <span>{pendingMaterial.quantity}</span>
                </div>
                {pendingMaterial.price && (
                  <p className="text-sm font-medium text-emerald-600 mt-2">
                    ${pendingMaterial.price} per unit
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="selectProject">Select Project</Label>
                <Select value={selectedProjectForMaterial} onValueChange={setSelectedProjectForMaterial}>
                  <SelectTrigger id="selectProject">
                    <SelectValue placeholder="Choose a project..." />
                  </SelectTrigger>
                  <SelectContent>
                    {projects.map((project) => (
                      <SelectItem key={project.id} value={project.id}>
                        {project.name} - {project.location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                className="w-full bg-emerald-600 hover:bg-emerald-700"
                onClick={addMaterialToProject}
              >
                Add to Project
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
