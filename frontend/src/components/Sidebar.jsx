import { Search, MapPin, Filter, Plus } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Sidebar({ 
  skills, 
  onFilterChange,
  onAddNewSkill
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [maxDistance, setMaxDistance] = useState(50);
  const [userLat, setUserLat] = useState('');
  const [userLng, setUserLng] = useState('');

  // Get unique skills/topics
  const uniqueSkills = [...new Set(skills.map(s => s.skill))].filter(Boolean);

  const handleFilterChange = () => {
    onFilterChange({
      searchQuery,
      selectedTopic,
      maxDistance,
      userLocation: userLat && userLng ? { lat: parseFloat(userLat), lng: parseFloat(userLng) } : null
    });
  };

  useEffect(() => {
    handleFilterChange();
  }, [searchQuery, selectedTopic, maxDistance, userLat, userLng]);

  const handleGetUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setUserLat(position.coords.latitude.toFixed(6));
        setUserLng(position.coords.longitude.toFixed(6));
      });
    }
  };

  return (
    <div className="w-80 bg-white border-r border-slate-200 overflow-y-auto shadow-lg">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Find Tutors</h2>
        <p className="text-sm text-white/90">Search and discover skills near you</p>
      </div>

      {/* Search */}
      <div className="p-6 border-b border-slate-200">
        <label className="block text-sm font-semibold text-slate-700 mb-3">Search Skills</label>
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="e.g., React, Music, French..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
          />
        </div>
      </div>

      {/* Location */}
      <div className="p-6 border-b border-slate-200">
        <label className="block text-sm font-semibold text-slate-700 mb-3">Your Location</label>
        <button
          onClick={handleGetUserLocation}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2 rounded-lg font-semibold mb-3 hover:shadow-lg transition flex items-center justify-center gap-2"
        >
          <MapPin className="w-4 h-4" />
          Use Current Location
        </button>
        
        <div className="space-y-2">
          <input
            type="number"
            placeholder="Latitude"
            value={userLat}
            onChange={(e) => setUserLat(e.target.value)}
            className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
            step="0.0001"
          />
          <input
            type="number"
            placeholder="Longitude"
            value={userLng}
            onChange={(e) => setUserLng(e.target.value)}
            className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
            step="0.0001"
          />
        </div>
      </div>

      {/* Distance Filter */}
      <div className="p-6 border-b border-slate-200">
        <label className="block text-sm font-semibold text-slate-700 mb-3">
          Max Distance: <span className="text-blue-600">{maxDistance} km</span>
        </label>
        <input
          type="range"
          min="1"
          max="100"
          value={maxDistance}
          onChange={(e) => setMaxDistance(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
      </div>

      {/* Topic Filter */}
      <div className="p-6 border-b border-slate-200">
        <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
          <Filter className="w-4 h-4" />
          Filter by Topic
        </label>
        <select
          value={selectedTopic}
          onChange={(e) => setSelectedTopic(e.target.value)}
          className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 cursor-pointer"
        >
          <option value="">All Topics</option>
          {uniqueSkills.map((skill) => (
            <option key={skill} value={skill}>
              {skill}
            </option>
          ))}
        </select>
      </div>

      {/* Info */}
      <div className="p-6 bg-blue-50 border-t border-blue-200">
        <button
          onClick={onAddNewSkill}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-lg font-bold hover:shadow-lg transition flex items-center justify-center gap-2 mb-3"
        >
          <Plus className="w-5 h-5" />
          Add New Skill
        </button>
        <p className="text-xs text-slate-600">
          💡 <strong>Tip:</strong> Click on map markers to see tutor details and get directions!
        </p>
      </div>
    </div>
  );
}
