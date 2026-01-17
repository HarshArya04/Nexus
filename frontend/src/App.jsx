import { useState, useEffect } from 'react';
import axios from 'axios';
import MapView from './components/MapView';
import SkillForm from './components/SkillForm';
import { MapPin, Share2, Search } from 'lucide-react';

export default function App() {
  const [skills, setSkills] = useState([]);
  const [selectedCoords, setSelectedCoords] = useState(null);
  const [locationName, setLocationName] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showMap, setShowMap] = useState(false);
  const [filteredSkills, setFilteredSkills] = useState([]);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    const res = await axios.get('http://localhost:5000/api/skills');
    setSkills(res.data);
  };

  // Filter skills by search query
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      const filtered = skills.filter(s =>
        s.skill.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredSkills(filtered);
      setShowMap(true);
    } else {
      setFilteredSkills([]);
      setShowMap(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    handleSearch(searchQuery);
  };

  // Reverse geocode coordinates to get location name
  const getReverseGeocoding = async (lat, lng) => {
    try {
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
      );
      const address = response.data.address;
      const parts = [];
      if (address.neighbourhood) parts.push(address.neighbourhood);
      if (address.suburb) parts.push(address.suburb);
      if (address.sector) parts.push(address.sector);
      if (address.district) parts.push(address.district);
      if (address.city) parts.push(address.city);
      else if (address.town) parts.push(address.town);
      else if (address.village) parts.push(address.village);
      const locationStr = parts.length > 0 ? parts.join(', ') : 'Unknown Location';
      setLocationName(locationStr);
    } catch (error) {
      console.error('Geocoding error:', error);
      setLocationName('');
    }
  };

  const handleMapClick = async (latlng) => {
    setSelectedCoords(latlng);
    await getReverseGeocoding(latlng.lat, latlng.lng);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newEntry = {
      name: formData.get('name'),
      skill: formData.get('skill'),
      type: formData.get('type'),
      lat: selectedCoords.lat,
      lng: selectedCoords.lng
    };
    await axios.post('http://localhost:5000/api/skills', newEntry);
    setSelectedCoords(null);
    setLocationName('');
    setShowMap(false);
    setSearchQuery('');
    fetchSkills();
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-100 via-blue-50 to-purple-100">
      {/* Header - Title Only */}
      <header className="bg-gradient-to-r from-blue-500 via-blue-400 to-purple-500 shadow-2xl border-b-4 border-blue-300">
        <div className="px-8 py-4 flex items-center gap-2">
          <div className="p-2 bg-white/30 rounded-lg backdrop-blur-md">
            <MapPin className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white drop-shadow-lg">NEXUS</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="min-h-full flex flex-col items-center px-4 py-8">
          {/* Search Bar - Always Visible */}
          <form onSubmit={handleSearchSubmit} className="flex gap-4 w-full max-w-2xl sticky top-0 bg-gradient-to-br from-slate-100 via-blue-50 to-purple-100 py-4 z-10">
            <div className="flex-1 relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-7 h-7 text-blue-400" />
              <input
                type="text"
                placeholder="What skills are you looking for to learn..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-16 pr-6 py-5 text-lg rounded-full text-slate-900 font-semibold shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-300 placeholder-slate-400"
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-blue-700 transition transform hover:scale-105"
            >
              Search
            </button>
          </form>

          {/* Map Button - Always Visible */}
          {!showMap && (
            <button
              onClick={() => setShowMap(true)}
              className="mt-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-3 rounded-full font-bold text-lg hover:shadow-lg transition transform hover:scale-105"
            >
              📍 View Map
            </button>
          )}

          {/* Map Section - Below Search (Scrollable) */}
          {showMap && (
            <div className="w-full max-w-4xl mt-8 mb-8">
              <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-blue-300" style={{ height: '500px' }}>
                <MapView skills={filteredSkills} onMapClick={handleMapClick} />
                <button
                  onClick={() => setShowMap(false)}
                  className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full font-bold transition z-20"
                >
                  Close Map
                </button>
              </div>
            </div>
          )}

          {/* Form Modal */}
          {selectedCoords && (
            <SkillForm latlng={selectedCoords} locationName={locationName} onSubmit={handleFormSubmit} onCancel={() => setSelectedCoords(null)} />
          )}
        </div>
      </main>
    </div>
  );
}