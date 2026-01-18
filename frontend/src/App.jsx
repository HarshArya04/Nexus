import { useState, useEffect } from 'react';
import axios from 'axios';
import MapView from './components/MapView';
import SkillForm from './components/SkillForm';
import { Search, Sparkles, BookOpen, Code, Heart, ArrowLeft, MapPin, X, Phone, Mail } from 'lucide-react';

export default function App() {
  // --- States ---
  const [skills, setSkills] = useState([]);
  const [step, setStep] = useState(0);
  const [userRole, setUserRole] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCoords, setSelectedCoords] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [showMap, setShowMap] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [showTeachForm, setShowTeachForm] = useState(false);
  const [teachFormData, setTeachFormData] = useState({ name: '', skill: '', category: '', isOnline: true, contact: '' });
  const [teachFormStep, setTeachFormStep] = useState('details'); // 'details' or 'location'
  const [teachFormCoords, setTeachFormCoords] = useState(null);
  // --- Categories Configuration ---
  const categories = [
    { id: 'Coding', icon: <Code />, color: 'bg-blue-600' },
    { id: 'Academic', icon: <BookOpen />, color: 'bg-purple-600' },
    { id: 'Hobbies', icon: <Heart />, color: 'bg-pink-600' }
  ];

  // --- Logic Functions ---
  const handleStepChange = (nextStep, role = null) => {
    setIsTransitioning(true);
    setTimeout(() => {
      if (role) setUserRole(role);
      setStep(nextStep);
      setIsTransitioning(false);
    }, 500);
  };

  const fetchSkills = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/skills');
      setSkills(res.data);
    } catch (err) {
      console.error("Error fetching skills:", err);
    }
  };

  const submitTeachForm = async (coords = null) => {
    try {
      const newEntry = {
        name: teachFormData.name,
        skill: teachFormData.skill,
        category: teachFormData.category,
        type: 'offer',
        isOnline: teachFormData.isOnline,
        contact: teachFormData.contact,
        bio: `Expert in ${teachFormData.skill}. Available for teaching and mentorship.`,
        lat: coords ? coords.lat : userLocation?.lat || 30.7333,
        lng: coords ? coords.lng : userLocation?.lng || 76.7794
      };
      
      await axios.post('http://localhost:5000/api/skills', newEntry);
      
      // Reset form and close
      setShowTeachForm(false);
      setTeachFormData({ name: '', skill: '', category: '', isOnline: true, contact: '' });
      setTeachFormStep('details');
      setTeachFormCoords(null);
      
      // Refresh skills
      fetchSkills();
      
      // Show success message
      alert('✓ Your skill has been shared successfully!');
    } catch (err) {
      console.error("Error submitting teach form:", err);
      alert('Error submitting your skill. Please try again.');
    }
  };

  useEffect(() => {
    fetchSkills();
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      });
    }
  }, []);

  const filteredSkills = skills.filter(s =>
    (selectedCategory === "All" || s.category === selectedCategory) &&
    (s.skill.toLowerCase().includes(searchQuery.toLowerCase()) || s.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="h-screen w-full bg-[#020617] overflow-hidden font-sans selection:bg-blue-500/30">

      {/* STEP 0: ACETERNITY-STYLE HERO */}
      {/* STEP 0: ACETERNITY-STYLE HERO */}
      {/* STEP 0: ACETERNITY-STYLE HERO */}
      {/* STEP 0: ACETERNITY-STYLE HERO */}
      {step === 0 && (
        <div className={`h-screen w-full relative flex flex-col items-center justify-center p-6 transition-opacity duration-700 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>

          {/* Background Blobs */}
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-900/20 blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px] animate-pulse delay-700" />

          {/* Main Content Wrapper - space-y-32 creates a massive gap between text and cards */}
          <div className="flex flex-col items-center space-y-24 md:space-y-32 w-full max-w-6xl">

            {/* 1. Header Section */}
            <div className="text-center animate-in fade-in zoom-in duration-1000 relative">
              <h1 className="text-7xl md:text-9xl font-black text-white tracking-tightest leading-none mb-8">
                Nexus <span className="text-blue-500 drop-shadow-[0_0_20px_rgba(59,130,246,0.4)]">Protocol.</span>
              </h1>
              <p className="text-slate-400 text-xl md:text-2xl font-medium tracking-wide max-w-2xl mx-auto">
                Connecting local experts through decentralized knowledge sharing.
              </p>

              {/* Modern Visual Divider */}
              <div className="mt-12 flex justify-center items-center gap-4 opacity-20">
                <div className="h-[1px] w-24 bg-gradient-to-r from-transparent to-white" />
                <div className="w-2 h-2 rounded-full bg-white" />
                <div className="h-[1px] w-24 bg-gradient-to-l from-transparent to-white" />
              </div>
            </div>

            {/* 2. Action Cards */}
            <div className="flex flex-col md:flex-row gap-10 w-full z-10">
              {/* Learn Card */}
              <button
                onClick={() => handleStepChange(1, 'learn')}
                className="flex-1 group relative p-12 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-[56px] shadow-2xl hover:border-blue-500/50 hover:-translate-y-4 transition-all duration-700 ease-in-out overflow-hidden text-left"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="text-7xl mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-700">🎓</div>
                <h3 className="text-4xl font-black text-white mb-3 tracking-tighter italic">I want to Learn</h3>
                <p className="text-slate-400 font-medium group-hover:text-blue-100 transition-colors">Find master tutors in your local area.</p>
                <div className="mt-8 flex items-center justify-center h-12 w-full bg-blue-600 rounded-2xl text-white font-bold uppercase tracking-widest text-xs shadow-[0_0_20px_rgba(37,99,235,0.3)] group-hover:shadow-blue-500/50 transition-all">
                  Get Started →
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </button>

              {/* Teach Card */}
              <button
                onClick={() => setShowTeachForm(true)}
                className="flex-1 group relative p-12 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-[56px] shadow-2xl hover:border-indigo-500/50 hover:-translate-y-4 transition-all duration-700 ease-in-out overflow-hidden text-left"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="text-7xl mb-6 transform group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-700">💡</div>
                <h3 className="text-4xl font-black text-white mb-3 tracking-tighter italic">I want to Teach</h3>
                <p className="text-slate-400 font-medium group-hover:text-indigo-100 transition-colors">Share your skills with your community.</p>
                <div className="mt-8 flex items-center justify-center h-12 w-full bg-indigo-600 rounded-2xl text-white font-bold uppercase tracking-widest text-xs shadow-[0_0_20px_rgba(79,70,229,0.3)] group-hover:shadow-indigo-500/50 transition-all">
                  Share Skill →
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </button>
            </div>
          </div>

          {/* Footer Branding - Fixed to bottom */}
          <div className="absolute bottom-12 flex items-center gap-4 text-slate-500 font-black tracking-[0.5em] text-[10px] uppercase">
            <div className="h-px w-20 bg-slate-800" />
            Nexus Protocol V1.0
            <div className="h-px w-20 bg-slate-800" />
          </div>
        </div>
      )}

      {/* STEP 1: CATEGORY SELECTION */}
      {/* STEP 1: CATEGORY SELECTION */}
      {step === 1 && (
        <div className={`h-screen w-full relative flex flex-col items-center justify-center p-6 bg-[#020617] transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>

          {/* Subtle Background Glow to match Step 0 */}
          <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] rounded-full bg-blue-900/10 blur-[120px] -z-10" />

          {/* Header Section */}
          <div className="text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-1000">
            <button
              onClick={() => handleStepChange(0)}
              className="group mb-8 inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors font-bold uppercase tracking-widest text-xs"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Return to Protocol
            </button>
            <h2 className="text-5xl md:text-6xl font-black text-white tracking-tightest mb-4">
              Select <span className="text-blue-500">Domain</span>
            </h2>
            <p className="text-slate-500 font-medium">What knowledge base are you looking to access?</p>
          </div>

          {/* Category Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl px-4">
            {categories.map((cat, index) => (
              <button
                key={cat.id}
                onClick={() => { setSelectedCategory(cat.id); handleStepChange(2); }}
                style={{ animationDelay: `${index * 100}ms` }}
                className="group relative flex flex-col items-center p-10 bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-[40px] shadow-2xl hover:border-white/20 hover:-translate-y-3 transition-all duration-500 overflow-hidden animate-in fade-in slide-in-from-bottom-8"
              >
                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${cat.color}`} />

                {/* Icon Container */}
                <div className={`p-6 rounded-3xl text-white mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 ${cat.color} shadow-2xl shadow-black/50 relative z-10`}>
                  {cat.icon}
                </div>

                {/* Text */}
                <span className="text-2xl font-bold text-white tracking-tight relative z-10">{cat.id}</span>
                <p className="mt-2 text-slate-500 text-sm font-medium relative z-10 group-hover:text-slate-300 transition-colors">
                  {cat.id === 'Coding' ? 'Development & Tech' : cat.id === 'Academic' ? 'School & Research' : 'Creative & Lifestyle'}
                </p>

                {/* Aceternity "Bottom Shine" matching Category Color */}
                <div className={`absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${cat.color}`} />
              </button>
            ))}
          </div>

          {/* Footer Detail */}
          <div className="mt-20 text-slate-700 font-bold text-[10px] uppercase tracking-[0.6em] animate-pulse">
            Nexus Search Engine V1.0
          </div>
        </div>
      )}

      {/* STEP 2: DISCOVERY HUB */}
      {/* STEP 2: DISCOVERY HUB */}
      {/* STEP 2: DISCOVERY HUB */}
      {/* STEP 2: DISCOVERY HUB */}
      {/* STEP 2: DISCOVERY HUB */}
      {step === 2 && (
        <div className={`h-screen w-full flex flex-col bg-[#020617] transition-all duration-700 relative overflow-hidden ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>

          {/* Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

          {/* PERSISTENT HEADER */}
          <header className="absolute top-0 left-0 w-full p-8 flex justify-between items-center z-[2000] pointer-events-none">
            <div className="flex items-center gap-2 pointer-events-auto cursor-pointer group" onClick={() => handleStepChange(0)}>
              <Sparkles className="text-blue-500 w-6 h-6" />
              <h1 className="text-xl font-black text-white tracking-tighter uppercase">Nexus</h1>
            </div>
            <button onClick={() => handleStepChange(1)} className="pointer-events-auto flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 hover:text-white transition-all bg-slate-900/50 backdrop-blur-md px-6 py-3 rounded-full border border-slate-800">
              <ArrowLeft className="w-3 h-3" /> Change Domain
            </button>
          </header>

          <div className="h-full flex flex-col items-center justify-center relative z-10 px-6 pt-20">

            {/* 1. MASSIVE SEARCH SECTION (STAYS IN CENTER) */}
            <div className={`w-full max-w-5xl text-center transition-all duration-700 ${showMap ? 'mb-8 scale-90' : 'mb-12'}`}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-xs font-black uppercase tracking-[0.4em] mb-8 shadow-[0_0_20px_rgba(59,130,246,0.15)]">
                Search Protocol // {selectedCategory}
              </div>

              <div className="relative group mx-auto w-full max-w-4xl">
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur-xl opacity-20 group-focus-within:opacity-40 transition duration-1000"></div>
                <div className="relative">
                  <Search className="absolute left-10 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 w-8 h-8" />
                  <input
                    type="text"
                    placeholder={`Search ${selectedCategory}...`}
                    className="w-full py-10 pl-24 pr-12 rounded-full border border-slate-800 bg-slate-950/90 backdrop-blur-2xl text-white shadow-2xl focus:border-blue-500/50 outline-none text-2xl md:text-4xl transition-all font-bold tracking-tight"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') e.preventDefault();
                    }}
                  />
                </div>
              </div>
            </div>

            {/* 2. HORIZONTAL TUTOR CARDS (Appears only when not showing map) */}
            {!showMap && filteredSkills.length > 0 && (
              <div className="w-full max-w-6xl flex gap-6 overflow-x-auto pb-8 mb-8 no-scrollbar snap-x animate-in fade-in slide-in-from-bottom-4 duration-1000">
                {filteredSkills.map((person) => (
                  <div key={person.id} className="min-w-[350px] snap-center group relative p-8 bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-[40px] hover:border-blue-500/50 transition-all duration-500">
                    <div className="flex justify-between items-start mb-4">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${person.isOnline ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>
                        {person.isOnline ? 'Virtual' : 'In-Person'}
                      </span>
                      <Sparkles className="w-4 h-4 text-slate-700 group-hover:text-blue-400 transition-colors" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-1 tracking-tight">{person.skill}</h3>
                    <p className="text-slate-400 text-sm mb-4 font-bold">{person.name}</p>
                    <p className="text-slate-500 text-xs leading-relaxed mb-6 line-clamp-2">{person.bio || 'Available for professional skill-swapping and mentorship.'}</p>
                    <button onClick={() => setSelectedContact(person)} className="w-full py-3 bg-white/5 group-hover:bg-blue-600 rounded-2xl text-white text-[10px] font-black uppercase tracking-widest transition-all">
                      Connect Now
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* 3. TOGGLE LOGIC: REVEAL BUTTON OR MAP */}
            {!showMap ? (
              <button
                onClick={() => setShowMap(true)}
                className="group relative px-12 py-6 bg-blue-600 rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 animate-in fade-in slide-in-from-bottom-4 duration-700"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <span className="relative z-10 text-white font-black uppercase tracking-[0.4em] text-sm flex items-center gap-3">
                  <MapPin className="w-5 h-5" /> Initialize Geospatial View
                </span>
              </button>
            ) : (
              /* THE MAP FRAME */
              <div className="w-full max-w-7xl flex-grow rounded-[60px] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.9)] border border-slate-800 relative group animate-in zoom-in-95 duration-500 ring-1 ring-white/5 mb-10">
                <button
                  onClick={() => setShowMap(false)}
                  className="absolute top-6 right-6 z-[1010] p-4 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white backdrop-blur-xl border border-red-500/20 rounded-full transition-all shadow-xl"
                >
                  <X className="w-6 h-6" />
                </button>

                <MapView
                  skills={skills}
                  filteredSkills={filteredSkills}
                  userLocation={userLocation}
                  onMapClick={(latlng) => setSelectedCoords(latlng)}
                />

                <div className="absolute bottom-8 left-8 z-[1001] px-6 py-3 bg-black/80 backdrop-blur-2xl border border-white/10 rounded-2xl">
                  <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest animate-pulse">
                    Map View Active // Signals Located: {filteredSkills.length}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TEACH FORM MODAL */}
      {showTeachForm && teachFormStep === 'details' && (
        <div className="fixed inset-0 z-[5000] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
          <div className="relative w-full max-w-md bg-slate-900/95 backdrop-blur-xl border border-slate-700 rounded-[40px] p-8 shadow-2xl animate-in scale-in-95 duration-300 max-h-[90vh] overflow-y-auto">
            
            {/* Close Button */}
            <button
              onClick={() => {
                setShowTeachForm(false);
                setTeachFormData({ name: '', skill: '', category: '', isOnline: true, contact: '' });
                setTeachFormStep('details');
                setTeachFormCoords(null);
              }}
              className="absolute top-6 right-6 p-2 hover:bg-red-500/20 rounded-full transition-colors text-slate-400 hover:text-red-500"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Header */}
            <h2 className="text-3xl font-black text-white mb-2 tracking-tight">Share Your Skills</h2>
            <p className="text-slate-400 text-sm font-medium mb-8">Tell us about your expertise</p>

            {/* Form */}
            <form onSubmit={(e) => {
              e.preventDefault();
              if (teachFormData.isOnline) {
                // If online, submit directly
                submitTeachForm();
              } else {
                // If offline, go to location selection
                setTeachFormStep('location');
              }
            }} className="space-y-6">

              {/* Name Field */}
              <div>
                <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-widest">Your Name</label>
                <input
                  type="text"
                  required
                  value={teachFormData.name}
                  onChange={(e) => setTeachFormData({ ...teachFormData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-500 focus:border-blue-500 outline-none transition-colors"
                />
              </div>

              {/* Skill Field */}
              <div>
                <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-widest">What Can You Teach?</label>
                <input
                  type="text"
                  required
                  value={teachFormData.skill}
                  onChange={(e) => setTeachFormData({ ...teachFormData, skill: e.target.value })}
                  placeholder="e.g., React, Piano, Mathematics"
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-500 focus:border-blue-500 outline-none transition-colors"
                />
              </div>

              {/* Category Selection */}
              <div>
                <label className="block text-sm font-bold text-slate-300 mb-3 uppercase tracking-widest">Category</label>
                <div className="grid grid-cols-3 gap-3">
                  {['Coding', 'Academic', 'Hobbies'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setTeachFormData({ ...teachFormData, category: cat })}
                      className={`py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all border ${
                        teachFormData.category === cat
                          ? 'bg-blue-600 border-blue-500 text-white'
                          : 'bg-slate-800/50 border-slate-700 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Number Field */}
              <div>
                <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-widest">Contact Number</label>
                <input
                  type="tel"
                  required
                  value={teachFormData.contact}
                  onChange={(e) => setTeachFormData({ ...teachFormData, contact: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-500 focus:border-blue-500 outline-none transition-colors"
                />
              </div>

              {/* Mode Selection */}
              <div>
                <label className="block text-sm font-bold text-slate-300 mb-3 uppercase tracking-widest">Teaching Mode</label>
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setTeachFormData({ ...teachFormData, isOnline: true })}
                    className={`w-full py-3 px-4 rounded-2xl text-sm font-bold uppercase tracking-widest transition-all border flex items-center gap-3 ${
                      teachFormData.isOnline
                        ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                        : 'bg-slate-800/50 border-slate-700 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${teachFormData.isOnline ? 'border-blue-400' : 'border-slate-500'}`}>
                      {teachFormData.isOnline && <div className="w-2 h-2 rounded-full bg-blue-400" />}
                    </div>
                    Virtual / Online Sessions
                  </button>
                  <button
                    type="button"
                    onClick={() => setTeachFormData({ ...teachFormData, isOnline: false })}
                    className={`w-full py-3 px-4 rounded-2xl text-sm font-bold uppercase tracking-widest transition-all border flex items-center gap-3 ${
                      !teachFormData.isOnline
                        ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400'
                        : 'bg-slate-800/50 border-slate-700 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${!teachFormData.isOnline ? 'border-emerald-400' : 'border-slate-500'}`}>
                      {!teachFormData.isOnline && <div className="w-2 h-2 rounded-full bg-emerald-400" />}
                    </div>
                    In-Person / Offline
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-widest text-xs rounded-2xl transition-all shadow-lg"
              >
                {teachFormData.isOnline ? 'Submit & Share' : 'Continue to Location'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TEACH FORM - LOCATION SELECTION */}
      {showTeachForm && teachFormStep === 'location' && (
        <div className="fixed inset-0 z-[5000] flex flex-col bg-[#020617]">
          
          {/* Header */}
          <header className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-[2000] bg-black/40 backdrop-blur-md">
            <h2 className="text-xl font-black text-white tracking-tighter">Select Your Location</h2>
            <button
              onClick={() => {
                setShowTeachForm(false);
                setTeachFormData({ name: '', skill: '', category: '', isOnline: true, contact: '' });
                setTeachFormStep('details');
                setTeachFormCoords(null);
              }}
              className="p-2 hover:bg-red-500/20 rounded-full transition-colors text-slate-400 hover:text-red-500"
            >
              <X className="w-6 h-6" />
            </button>
          </header>

          {/* Map Container */}
          <div className="flex-1 w-full pt-20 p-6">
            <div className="w-full h-full rounded-[40px] overflow-hidden shadow-2xl border border-slate-800 relative">
              <MapView
                skills={skills}
                filteredSkills={[]}
                userLocation={userLocation}
                onMapClick={(latlng) => setTeachFormCoords(latlng)}
              />
            </div>
          </div>

          {/* Footer with Submit Button */}
          <div className="absolute bottom-8 left-8 right-8 z-[1001]">
            <button
              onClick={() => {
                if (teachFormCoords) {
                  submitTeachForm(teachFormCoords);
                } else {
                  alert('Please select a location on the map');
                }
              }}
              disabled={!teachFormCoords}
              className={`w-full py-4 px-6 rounded-2xl font-black uppercase tracking-widest text-sm transition-all shadow-lg ${
                teachFormCoords
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-slate-700 text-slate-400 cursor-not-allowed'
              }`}
            >
              {teachFormCoords ? '✓ Confirm Location & Submit' : 'Click on Map to Select Location'}
            </button>
          </div>
        </div>
      )}

      {/* CONTACT DETAILS MODAL */}
      {selectedContact && (
        <div className="fixed inset-0 z-[5000] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
          <div className="relative w-full max-w-md bg-slate-900/95 backdrop-blur-xl border border-slate-700 rounded-[40px] p-8 shadow-2xl animate-in scale-in-95 duration-300">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedContact(null)}
              className="absolute top-6 right-6 p-2 hover:bg-red-500/20 rounded-full transition-colors text-slate-400 hover:text-red-500"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Header */}
            <div className="mb-8">
              <h2 className="text-3xl font-black text-white mb-2 tracking-tight">{selectedContact.name}</h2>
              <p className="text-blue-400 text-sm font-bold uppercase tracking-widest">{selectedContact.skill}</p>
            </div>

            {/* Details Section */}
            <div className="space-y-6 mb-8">
              
              {/* Skill Category */}
              <div className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Code className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Category</p>
                  <p className="text-white font-bold">{selectedContact.category}</p>
                </div>
              </div>

              {/* Bio */}
              <div className="flex items-start gap-4 p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center mt-1">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">About</p>
                  <p className="text-slate-300 text-sm leading-relaxed">{selectedContact.bio}</p>
                </div>
              </div>

              {/* Contact Number */}
              <div className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Contact</p>
                  <p className="text-white font-bold text-lg">{selectedContact.contact}</p>
                </div>
              </div>

              {/* Availability */}
              <div className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
                <div className="flex-shrink-0">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${selectedContact.isOnline ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border-amber-500/30'}`}>
                    {selectedContact.isOnline ? '● Virtual' : '● In-Person'}
                  </span>
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Mode</p>
                  <p className="text-white font-bold">{selectedContact.isOnline ? 'Online Sessions' : 'Offline/Local'}</p>
                </div>
              </div>

            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <a
                href={`tel:${selectedContact.contact}`}
                className="flex-1 py-3 px-6 bg-green-600 hover:bg-green-700 text-white font-black uppercase tracking-widest text-xs rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Phone className="w-4 h-4" /> Call Now
              </a>
              <button
                onClick={() => setSelectedContact(null)}
                className="flex-1 py-3 px-6 bg-slate-800 hover:bg-slate-700 text-white font-black uppercase tracking-widest text-xs rounded-2xl transition-all border border-slate-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FORM MODAL */}
      {selectedCoords && (
        <SkillForm
          latlng={selectedCoords}
          onSubmit={async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const newEntry = {
              name: formData.get('name'),
              skill: formData.get('skill'),
              category: selectedCategory,
              type: userRole === 'teach' ? 'offer' : 'request',
              lat: selectedCoords.lat,
              lng: selectedCoords.lng,
              isOnline: formData.get('isOnline') === 'true'
            };
            await axios.post('http://localhost:5000/api/skills', newEntry);
            setSelectedCoords(null);
            fetchSkills();
          }}
          onCancel={() => setSelectedCoords(null)}
        />
      )}
    </div>
  );
}