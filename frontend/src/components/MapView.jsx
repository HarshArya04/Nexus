import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useState, useEffect } from 'react';
import { Navigation, X, Globe } from 'lucide-react';
import RoutingControl from './RoutingControl';

export default function MapView({ skills, filteredSkills, userLocation }) {
  const [routeInfo, setRouteInfo] = useState(null);
  const skillsToDisplay = filteredSkills || skills;

  // Filter out Online Tutors from the Map Visualization
  const mapSkills = skillsToDisplay.filter(s => !s.isOnline);
  const onlineTutors = skillsToDisplay.filter(s => s.isOnline);

  const userMarkerIcon = L.icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
    iconSize: [25, 41], iconAnchor: [12, 41],
  });

  return (
    <div className="h-full w-full relative">
      <MapContainer center={[30.6942, 76.8606]} zoom={13} className="h-full w-full">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        
        {userLocation && (
          <Marker position={[userLocation.lat, userLocation.lng]} icon={userMarkerIcon}>
            <Popup>You are here</Popup>
          </Marker>
        )}

        {mapSkills.map((s) => (
          <Marker key={s.id} position={[s.lat, s.lng]}>
            <Popup>
              <div className="p-2">
                <h3 className="font-bold">{s.skill}</h3>
                <p className="text-sm">By {s.name}</p>
                <button 
                  onClick={() => setRouteInfo({ start: userLocation, end: {lat: s.lat, lng: s.lng} })}
                  className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg text-xs"
                >Get Directions</button>
              </div>
            </Popup>
          </Marker>
        ))}

        {routeInfo && <RoutingControl startCoords={routeInfo.start} endCoords={routeInfo.end} />}
      </MapContainer>

      {/* Online Tutors Panel (Privacy feature) */}
      <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2 pointer-events-none">
        {onlineTutors.slice(0, 3).map(ot => (
          <div key={ot.id} className="bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-lg border border-blue-100 pointer-events-auto flex items-center gap-3">
             <div className="bg-blue-100 p-2 rounded-full text-blue-600"><Globe className="w-4 h-4" /></div>
             <div>
               <p className="text-xs font-bold text-slate-800">{ot.skill}</p>
               <p className="text-[10px] text-blue-500 uppercase font-black">Online Session</p>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}