import MapComponent from "@/components/modules/Map";
import { Button } from "@/components/ui/button";
import { List } from "lucide-react";
import { Link } from "wouter";

export default function MapView() {
  return (
    <div className="h-[calc(100vh-64px)] relative">
      <MapComponent height="100%" />
      
      <div className="absolute top-4 left-4 z-[400]">
        <div className="glass-panel p-4 rounded-xl max-w-sm">
          <h1 className="text-2xl font-heading font-bold text-white mb-1">Map View</h1>
          <p className="text-sm text-gray-400 mb-4">Explore tournaments visually across the city.</p>
          <Link href="/">
            <Button size="sm" variant="outline" className="w-full border-white/10 text-white hover:bg-white/10">
              <List className="w-4 h-4 mr-2" />
              Switch to List View
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
