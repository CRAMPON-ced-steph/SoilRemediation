import WorldMap from './WorldMap';

// ==================== PAGE 34 - DDBS ====================
function Page34DDBS({ onNavigate }) {
  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">DDBS</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        {/* Introduction */}
        <div className="mb-8">
          <p className="text-sm text-gray-600 mb-4">
            <span className="text-blue-600 underline">DDBS</span> is based in China and recently acquiered by Veolia. DDBS is a solid player on the remediation market in China.
          </p>
          <p className="text-sm text-gray-600 mb-4">
            Their In-Situ Thermal Remediation technology is similar to Krüger with the main difference that it is gas heating (vs electricity heating for Krüger technology).
          </p>
          <p className="text-sm text-gray-600">
            DDBS is currently under integration by Veolia China.
          </p>
        </div>

        {/* Visual comparison card */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8 max-w-xl">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Technology Comparison</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-blue-500">
              <h4 className="font-bold text-blue-600 mb-2">DDBS</h4>
              <p className="text-sm text-gray-600">In-Situ Thermal Remediation</p>
              <p className="text-sm font-semibold text-gray-800 mt-2">🔥 Gas Heating</p>
              <p className="text-xs text-gray-500 mt-1">Based in China</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-green-500">
              <h4 className="font-bold text-green-600 mb-2">Krüger</h4>
              <p className="text-sm text-gray-600">In-Situ Thermal Remediation</p>
              <p className="text-sm font-semibold text-gray-800 mt-2">⚡ Electricity Heating</p>
              <p className="text-xs text-gray-500 mt-1">Based in Denmark</p>
            </div>
          </div>
        </div>

        {/* Status badge */}
        <div className="inline-flex items-center gap-2 bg-yellow-100 border border-yellow-300 rounded-full px-4 py-2 mb-8">
          <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-yellow-800">Under integration by Veolia China</span>
        </div>

        {/* Key Info Summary */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">DDBS at a Glance</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
                <span className="text-2xl">🇨🇳</span>
              </div>
              <p className="font-semibold text-gray-800">Location</p>
              <p className="text-sm text-gray-600">China</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
                <span className="text-2xl">🔥</span>
              </div>
              <p className="font-semibold text-gray-800">Technology</p>
              <p className="text-sm text-gray-600">Gas-heated ISTR</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
                <span className="text-2xl">🤝</span>
              </div>
              <p className="font-semibold text-gray-800">Status</p>
              <p className="text-sm text-gray-600">Veolia Integration</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center pt-4 border-t border-gray-200">
          <button 
            onClick={() => onNavigate && onNavigate(1)}
            className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-red-500 text-white px-4 py-2 rounded hover:from-pink-600 hover:to-red-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK TO COVER PAGE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Page34DDBS;