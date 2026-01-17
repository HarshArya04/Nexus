import { X, Globe, MapPin, Check } from 'lucide-react';

export default function SkillForm({ latlng, onSubmit, onCancel }) {
  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[5000] p-4 animate-in fade-in duration-300">
      <form 
        onSubmit={onSubmit} 
        className="bg-white p-8 rounded-[40px] shadow-2xl w-full max-w-lg border border-white/20 relative overflow-hidden"
      >
        {/* Design Element */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-500" />
        
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-black text-slate-800">Share your skill</h2>
          <button type="button" onClick={onCancel} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-6 h-6 text-slate-400" />
          </button>
        </div>

        <div className="space-y-6">
          {/* User Name */}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Your Name</label>
            <input 
              name="name" 
              placeholder="e.g. Harsh Kumar" 
              className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all text-lg" 
              required 
            />
          </div>

          {/* Specific Skill */}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Specific Skill</label>
            <input 
              name="skill" 
              placeholder="e.g. Advanced React or Vedic Math" 
              className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none transition-all text-lg" 
              required 
            />
          </div>

          {/* Privacy/Mode Toggle */}
          <div className="grid grid-cols-2 gap-4">
            <label className="relative cursor-pointer group">
              <input type="radio" name="isOnline" value="false" defaultChecked className="peer sr-only" />
              <div className="p-4 rounded-2xl border-2 border-slate-100 bg-slate-50 peer-checked:border-blue-500 peer-checked:bg-blue-50 transition-all flex flex-col items-center gap-2">
                <MapPin className="text-slate-400 peer-checked:text-blue-600" />
                <span className="font-bold text-sm text-slate-600">In-Person</span>
              </div>
            </label>

            <label className="relative cursor-pointer group">
              <input type="radio" name="isOnline" value="true" className="peer sr-only" />
              <div className="p-4 rounded-2xl border-2 border-slate-100 bg-slate-50 peer-checked:border-purple-500 peer-checked:bg-purple-50 transition-all flex flex-col items-center gap-2">
                <Globe className="text-slate-400 peer-checked:text-purple-600" />
                <span className="font-bold text-sm text-slate-600">Online Only</span>
              </div>
            </label>
          </div>

          <p className="text-[11px] text-slate-400 text-center italic">
            *Online selection hides your specific location from the public map.
          </p>
        </div>

        <div className="flex gap-4 mt-8">
          <button 
            type="submit" 
            className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-600 shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <Check className="w-5 h-5" /> Confirm Listing
          </button>
        </div>
      </form>
    </div>
  );
}