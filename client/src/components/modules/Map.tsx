import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { TOURNAMENTS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

// Fix for default marker icons in Leaflet with React
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

export default function MapComponent({ height = "100%" }: { height?: string }) {
  // Center roughly on a generic city (e.g., San Francisco for demo)
  const position: [number, number] = [37.7749, -122.4194];

  // Offset markers slightly for demo purposes so they don't overlap perfectly
  const getOffsetPosition = (idx: number): [number, number] => {
    return [
      position[0] + (Math.random() - 0.5) * 0.05,
      position[1] + (Math.random() - 0.5) * 0.05
    ];
  };

  return (
    <div className="w-full rounded-xl overflow-hidden shadow-2xl border border-white/10" style={{ height }}>
      <MapContainer 
        center={position} 
        zoom={13} 
        style={{ height: "100%", width: "100%", zIndex: 0 }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        {TOURNAMENTS.map((t, idx) => (
          <Marker key={t.id} position={getOffsetPosition(idx)}>
            <Popup className="glass-popup">
              <div className="p-2 min-w-[200px]">
                <h3 className="font-bold text-lg mb-1">{t.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{t.sport} • {t.price}</p>
                <Button size="sm" className="w-full text-xs h-7">View</Button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
