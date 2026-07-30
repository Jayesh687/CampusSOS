import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { getSOSLocations } from "../services/adminService";
import { useMap } from "react-leaflet";

// Fix marker icons
const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const greenIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

function ChangeView({ locations }) {
  const map = useMap();

  useEffect(() => {
    if (locations.length === 0) return;

    const bounds = L.latLngBounds(
      locations.map((sos) => [sos.latitude, sos.longitude])
    );

    map.fitBounds(bounds, {
      padding: [50, 50],
    });
  }, [locations, map]);

  return null;
}

function SOSMap() {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const data = await getSOSLocations();
        console.log("SOS API Response:", data);

         console.log("SOS Locations:", data); 

        setLocations(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchLocations();
  }, []);

  console.log(locations);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
      <h2 className="text-2xl font-bold mb-5">
        📍 Campus Emergency Map
      </h2>
  <h3 className="mb-3 font-bold">
  Total SOS Records: {locations.length}
</h3>
      <MapContainer
        center={[28.4744, 77.504]}
        zoom={15}
        style={{
          height: "500px",
          width: "100%",
          borderRadius: "12px",
        }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ChangeView locations={locations} />

{locations.map((sos) => (
          <Marker
  key={sos._id}
  position={[sos.latitude, sos.longitude]}
  icon={sos.status === "Active" ? redIcon : greenIcon}
>
            <Popup>
              <div>
                <h3 className="font-bold">
                  {sos.user?.name}
                </h3>

                <p>{sos.user?.email}</p>

                <p>
                  Status: <b>{sos.status}</b>
                </p>

                <p>
                  {new Date(sos.createdAt).toLocaleString()}
                </p>
          <a
  href={`https://www.google.com/maps/dir/?api=1&destination=${sos.latitude},${sos.longitude}`}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-3 bg-teal-600 text-white font-semibold text-sm px-4 py-2 rounded-lg hover:bg-teal-700 transition duration-200 shadow-md"
>
  🧭 Navigate
</a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default SOSMap;