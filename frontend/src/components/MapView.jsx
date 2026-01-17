import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useState } from 'react';
import { Navigation, X } from 'lucide-react';
import RoutingControl from './RoutingControl';

// Fix for default marker icons in React-Leaflet
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({ iconUrl: markerIcon, shadowUrl: markerShadow, iconSize: [25, 41], iconAnchor: [12, 41] });
L.Marker.prototype.options.icon = DefaultIcon;

function MapEvents({ onMapClick }) {
  useMapEvents({
    click(e) { 
      // Don't trigger on map click anymore - use button instead
      // onMapClick(e.latlng); 
    },
  });
  return null;
}

export default function MapView({ skills, onMapClick, filteredSkills, userLocation }) {
  const skillsToDisplay = filteredSkills || skills;
  const [routeInfo, setRouteInfo] = useState(null);

  // Create a person icon for user location
  const userMarkerIcon = L.icon({
    iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQwIDQwIiBmaWxsPSJub25lIj48cmVjdCB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIGZpbGw9IiMzQjgyRjYiIHJ4PSI4Ii8+PGNpcmNsZSBjeD0iMjAiIGN5PSIxMiIgcj0iNiIgZmlsbD0id2hpdGUiLz48cGF0aCBkPSJNOCAyNmMwLTYuNjI3IDUuMzcyLTEyIDEyLTEyczEyIDUuMzczIDEyIDEydjRIOHYtNHoiIGZpbGw9IndoaXRlIi8+PC9zdmc+',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40]
  });

  const handleGetDirections = (tutorLat, tutorLng) => {
    setRouteInfo({
      start: userLocation,
      end: { lat: tutorLat, lng: tutorLng }
    });
  };

  const clearRoute = () => {
    setRouteInfo(null);
  };

  return (
    <div className="relative h-full w-full">
      <MapContainer center={[30.6942, 76.8606]} zoom={13} className="h-full w-full rounded-lg shadow-inner">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      
      {/* User Location Marker */}
      {userLocation && (
        <Marker position={[userLocation.lat, userLocation.lng]} icon={userMarkerIcon}>
          <Popup>
            <div className="p-3 bg-gradient-to-br from-red-50 to-white rounded-lg">
              <h3 className="font-bold text-red-600">📍 Your Location</h3>
              <p className="text-sm text-slate-600 mt-1">Search for tutors near you</p>
            </div>
          </Popup>
        </Marker>
      )}
      
      {/* Skill Markers */}
      {skillsToDisplay.map((s) => (
        <Marker key={s.id} position={[s.lat, s.lng]}>
          <Popup>
            <div className="p-4 bg-gradient-to-br from-slate-50 to-white rounded-lg w-64">
              <h3 className="font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{s.skill}</h3>
              <p className="text-slate-600 text-sm mt-2">👤 <span className="font-semibold">{s.name}</span></p>
              <div className="mt-3 flex gap-2">
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${s.type === 'offer' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                  {s.type === 'offer' ? '✓ Offering' : '? Seeking'}
                </span>
              </div>
              
              <button
                onClick={() => handleGetDirections(s.lat, s.lng)}
                className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-semibold text-sm hover:shadow-lg transition flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </button>
            </div>
          </Popup>
        </Marker>
      ))}
      
      {/* Routing Control */}
      {routeInfo && routeInfo.start && (
        <RoutingControl startCoords={routeInfo.start} endCoords={routeInfo.end} />
      )}
      
      <MapEvents onMapClick={onMapClick} />
    </MapContainer>
    
    {/* Clear Route Button */}
    {routeInfo && (
      <button
        onClick={clearRoute}
        className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition flex items-center gap-2 shadow-lg z-10"
      >
        <X className="w-4 h-4" />
        Clear Route
      </button>
    )}
    </div>
  );
}