import { useState, useEffect } from "react";
import IPForm from "./components/IPForm";
import IPInfo from "./components/IPInfo";
import MapView from "./components/MapView";
import type { IPData } from "./types/types";
import './App.css'

const API_KEY = import.meta.env.VITE_GEOIPIFY_KEY;

function App() {
  const [ipData, setIpData] = useState<IPData | null>(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  //fetch IP whenever changes
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const url = `https://geo.ipify.org/api/v2/country,city?apiKey=${API_KEY}${query ? `&ipAddress=${query}` : ""}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch IP data");
        const data: IPData = await res.json();
        setIpData(data);
      } catch (err: any) {
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [query]);

  return (
    <div
      className="header-bg py-5"
      style={{
        backgroundImage: "url('/images/pattern-bg-desktop.png')",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
        width: "100vw",
        position: "relative",
        zIndex: 1,
      }}
    >
      <h1 className="text-center mb-4 text-white">IP Address Tracker</h1>

      <IPForm onSubmit={(val) => setQuery(val)} />

      {error && <div className="alert alert-danger text-center w-50 mx-auto">{error}</div>}
      {loading && <div className="text-center my-5">Loading...</div>}

      {ipData && <IPInfo ipData={ipData} />}
      {ipData && <MapView location={ipData.location} />}
    </div>
  );
}

export default App;