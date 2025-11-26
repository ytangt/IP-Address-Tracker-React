import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { LocationData } from "../types/types";

interface MapViewProps {
  location: LocationData;
}

let leafletMap: L.Map;
let marker: L.Marker;

const MapView: React.FC<MapViewProps> = ({ location }) => {
  useEffect(() => {
    if (!leafletMap) {
      leafletMap = L.map("map").setView([0, 0], 2);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(leafletMap);

      marker = L.marker([0, 0], {
        icon: L.icon({
          iconUrl: "/images/icon-location.svg",
          iconSize: [40, 50],
        }),
      }).addTo(leafletMap);
    }

    
    marker.setLatLng([location.lat, location.lng]);
    leafletMap.setView([location.lat, location.lng], 13);
  }, [location]);

  return <div id="map" style={{ height: "500px", width: "100%" ,position: "relative", zIndex: -1, marginTop: "-130px"}}></div>;
};

export default MapView;