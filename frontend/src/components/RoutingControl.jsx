import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import 'leaflet-routing-machine';

export default function RoutingControl({ startCoords, endCoords, onRoutingComplete }) {
  const map = useMap();

  useEffect(() => {
    if (!startCoords || !endCoords) return;

    // Create routing control
    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(startCoords.lat, startCoords.lng),
        L.latLng(endCoords.lat, endCoords.lng)
      ],
      routeWhileDragging: false,
      showAlternatives: false,
      lineOptions: {
        styles: [{ color: '#3B82F6', opacity: 0.8, weight: 5 }]
      },
      router: L.Routing.osrmv1({
        serviceUrl: 'https://router.project-osrm.org/route/v1'
      })
    }).addTo(map);

    // Fit map bounds to route
    routingControl.on('routesfound', function(e) {
      const routes = e.routes;
      if (routes.length > 0) {
        const bounds = routes[0].getBounds();
        map.fitBounds(bounds, { padding: [50, 50] });
      }
      if (onRoutingComplete) onRoutingComplete();
    });

    return () => {
      map.removeControl(routingControl);
    };
  }, [startCoords, endCoords, map, onRoutingComplete]);

  return null;
}
