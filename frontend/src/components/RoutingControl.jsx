import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-routing-machine';

// Note: Ensure this CSS import is also in your main.jsx or App.jsx 
// to ensure the line styles are loaded before the map renders.
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';

export default function RoutingControl({ startCoords, endCoords, onRoutingComplete }) {
  const map = useMap();

  useEffect(() => {
    if (!map || !startCoords || !endCoords) return;

    // Create a custom icon for the routing waypoints to keep it clean
    // This prevents the default giant 'A' and 'B' markers from appearing
    const emptyIcon = L.icon({
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-blank.png',
      iconSize: [1, 1],
      iconAnchor: [0, 0]
    });

    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(startCoords.lat, startCoords.lng),
        L.latLng(endCoords.lat, endCoords.lng)
      ],
      lineOptions: {
        styles: [
          { color: '#1E40AF', opacity: 0.9, weight: 6 }, // Darker blue for better visibility
          { color: '#3B82F6', opacity: 1, weight: 2 }    // Inner highlight line
        ],
        extendToWaypoints: true,
        missingRouteTolerance: 10
      },
      // Hiding the bulky instruction panel to focus on the map interaction
      show: false, 
      addWaypoints: false,
      routeWhileDragging: false,
      fitSelectedRoutes: true,
      createMarker: () => null, // This hides the extra markers created by the routing machine
      router: L.Routing.osrmv1({
        serviceUrl: 'https://router.project-osrm.org/route/v1'
      })
    }).addTo(map);

    // Event listener for when the route is calculated
    routingControl.on('routesfound', function(e) {
      if (onRoutingComplete) onRoutingComplete(e.routes[0]);
    });

    // Cleanup: This is crucial for React to prevent ghost lines
    return () => {
      if (map && routingControl) {
        map.removeControl(routingControl);
      }
    };
  }, [startCoords, endCoords, map, onRoutingComplete]);

  return null;
}