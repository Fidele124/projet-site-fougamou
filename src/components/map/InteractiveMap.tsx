import React from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  ZoomControl } from
'react-leaflet';
import L from 'leaflet';
import {
  MapPin,
  Building2,
  GraduationCap,
  HeartPulse,
  TreePine } from
'lucide-react';
// Fix for default marker icon issues in React-Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png'
});
// Custom icons using HTML to render Lucide icons (simplified for this demo)
const createCustomIcon = (color: string) => {
  return L.divIcon({
    className: 'custom-leaflet-icon',
    html: `<div style="background-color: ${color}; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3); display: flex; justify-content: center; align-items: center;"></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  });
};
const icons = {
  mairie: createCustomIcon('#0F4C5C'),
  tourism: createCustomIcon('#D4A017'),
  health: createCustomIcon('#ef4444'),
  education: createCustomIcon('#3b82f6') // Blue
};
const locations = [
{
  id: 1,
  pos: [-1.2167, 10.5833] as [number, number],
  title: 'Hôtel de Ville de Fougamou',
  type: 'mairie',
  desc: 'Centre administratif principal'
},
{
  id: 2,
  pos: [-1.22, 10.58] as [number, number],
  title: "Chutes de l'Impératrice",
  type: 'tourism',
  desc: 'Site touristique majeur sur la Ngounié'
},
{
  id: 3,
  pos: [-1.215, 10.585] as [number, number],
  title: 'Centre Médical',
  type: 'health',
  desc: 'Services de santé publics'
},
{
  id: 4,
  pos: [-1.218, 10.588] as [number, number],
  title: 'Lycée de Fougamou',
  type: 'education',
  desc: "Établissement d'enseignement secondaire"
}];

export function InteractiveMap() {
  const center: [number, number] = [-1.2167, 10.5833]; // Fougamou approx coords
  return (
    <div className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-lg border border-slate-200">
      <MapContainer
        center={center}
        zoom={14}
        scrollWheelZoom={false}
        className="w-full h-full z-0"
        zoomControl={false}>
        
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
        
        <ZoomControl position="bottomright" />

        {locations.map((loc) =>
        <Marker
          key={loc.id}
          position={loc.pos}
          icon={icons[loc.type as keyof typeof icons]}>
          
            <Popup className="custom-popup">
              <div className="p-1">
                <h4 className="font-display font-bold text-primary mb-1">
                  {loc.title}
                </h4>
                <p className="text-sm text-slate-600">{loc.desc}</p>
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>

      {/* Legend Overlay */}
      <div className="absolute top-4 left-4 z-[1000] bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-md border border-slate-100">
        <h4 className="font-display font-bold text-sm mb-3">Légende</h4>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-primary border-2 border-white shadow-sm"></div>
            <span>Administration</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-accent border-2 border-white shadow-sm"></div>
            <span>Tourisme</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white shadow-sm"></div>
            <span>Éducation</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white shadow-sm"></div>
            <span>Santé</span>
          </div>
        </div>
      </div>
    </div>);

}