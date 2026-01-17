export default function SkillForm({ latlng, locationName, onSubmit, onCancel }) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[1000] p-4">
      <form onSubmit={onSubmit} className="bg-gradient-to-br from-white to-slate-50 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-slate-200">
        <div className="mb-6">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">List Your Skill</h2>
          <p className="text-sm text-slate-600 mt-1">Share your expertise with the community</p>
        </div>
        
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Your Name</label>
            <input name="name" placeholder="Enter your name" className="w-full border-2 border-slate-200 p-3 rounded-lg bg-white text-gray-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition" required />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Skill</label>
            <input name="skill" placeholder="What can you teach or do?" className="w-full border-2 border-slate-200 p-3 rounded-lg bg-white text-gray-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition" required />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Type</label>
            <select name="type" className="w-full border-2 border-slate-200 p-3 rounded-lg bg-white text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition cursor-pointer">
              <option value="offer">🎁 I am offering a skill</option>
              <option value="request">🔍 I am looking for a skill</option>
            </select>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border border-blue-200">
            <p className="text-xs text-slate-600 font-medium">📍 Location:</p>
            <p className="text-sm text-slate-800 font-semibold mt-1">
              {locationName || 'Loading location...'}
            </p>
          </div>
        </div>
        
        <div className="flex gap-3 mt-7">
          <button type="submit" className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-bold hover:shadow-lg hover:scale-105 transition transform">Post to Map</button>
          <button type="button" onClick={onCancel} className="flex-1 bg-slate-200 text-slate-700 py-3 rounded-lg font-semibold hover:bg-slate-300 transition">Cancel</button>
        </div>
      </form>
    </div>
  );
}