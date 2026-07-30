import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import { useEffect, useState } from "react";

function ChangeMapView({ center }) {
  const map = useMap();

  map.setView(center, 18);

  return null;
}

function OfflineMap() {

  const [position, setPosition] = useState([28.309753, 77.557396]);

useEffect(() => {
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      setPosition([
        pos.coords.latitude,
        pos.coords.longitude,
      ]);
    },
    (err) => {
      console.log(err);
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    }
  );
}, []);

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Offline Campus Map
      </h1>

      <div className="flex flex-wrap gap-4 mb-6">

  <button
    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold"
  >
    📥 Download Campus Map (2 km)
  </button>

  <button
  onClick={() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition([
          pos.coords.latitude,
          pos.coords.longitude,
        ]);
      },
      (err) => console.log(err),
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  }}
  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold"
>
  📍 My Current Location
</button>

</div>

      <MapContainer
        center={position}
        zoom={16}
        style={{
          height: "600px",
          width: "100%",
          borderRadius: "20px",
        }}
      >

        <ChangeMapView center={position} />

        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={position}>
          <Popup>
            CampusSOS Location
          </Popup>
        </Marker>

      </MapContainer>

    </div>
  );
}

export default OfflineMap;