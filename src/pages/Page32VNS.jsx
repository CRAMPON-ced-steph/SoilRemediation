import WorldMap from './WorldMap';

// ==================== PAGE 32 - VNS (VEOLIA NUCLEAR SOLUTIONS) ====================
function Page32VNS({ onNavigate }) {
  const vitrificationFeatures = [
    { text: 'Highly flexible, ', highlight: 'batch-based', suffix: ' technology for treating hazardous and nuclear wastes - unique technology' },
    { text: 'Uses electricity to melt waste materials to either ', highlight: 'destroy or immobilize', suffix: ' contaminants and can be deployed in variety of platforms (in-ground, in-container or hybrid in-cell treatment)' },
    { text: 'Final product is identical to natural obsidian - very durable and resistant to weathering - equivalent to waste form used for high level nuclear waste', highlight: null, suffix: '' },
    { text: 'Robust - Treats contaminated soils, sludges, metals, organics, bulky D&D debris, etc. simultaneously, ', highlight: 'with little or no pretreatment steps', suffix: ' (e.g., size reduction, sorting)' },
    { text: 'GeoMelt treats sodium metal contaminated waste and ', highlight: 'eliminates hydrogen generation and problematic secondary waste', suffix: '' },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-2xl font-bold text-gray-800 underline">VNS (Veolia Nuclear Solutions)</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        {/* Introduction */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            <span className="text-blue-600 underline">Veolia Nuclear Solutions</span> is based in the United States, and is composed of three specialists in radioactive soil/waste management: <span className="font-semibold">Kurion</span>, <span className="font-semibold">Alaron</span> and <span className="font-semibold">Asteralis</span>. One of the major soil treatment solutions provided by VNS is the Geomelt technology which is based on the vitrification of contaminated soil/waste in very high temperature (more than 1500 °C).
          </p>
        </div>

        {/* GeoMelt technology banner */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-3 rounded-lg mb-6">
          <h2 className="text-lg font-bold">GeoMelt® technology: Overview for stabilization of nuclear pollution in soil</h2>
        </div>

        {/* Treatment Types */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* In-Situ Treatment */}
          <div className="bg-white rounded-lg p-3 border border-gray-300">
            <h4 className="font-bold text-sm text-gray-800 mb-2">In-Situ Treatment</h4>
            <p className="text-xs text-gray-600 mb-3">On-site in-place treatment for buried wastes in pits, trenches or shafts</p>
            <img 
              src="/Images/P32insituTreatment.jpg" 
              alt="In-Situ Treatment" 
              className="w-full h-32 object-cover rounded"
            />
            <p className="text-xs text-gray-500 mt-2 text-center">Subsurface Planar Vitrification (SPV)</p>
          </div>

          {/* In-Container Treatment */}
          <div className="bg-white rounded-lg p-3 border border-gray-300">
            <h4 className="font-bold text-sm text-gray-800 mb-2">In-Container Treatment</h4>
            <p className="text-xs text-gray-600 mb-3">On or off-site treatment of packaged or bulk wastes (with or without reusable container)</p>
            <img 
              src="/Images/P32incontainerTreatment.jpg" 
              alt="In-Container Treatment" 
              className="w-full h-32 object-cover rounded"
            />
            <p className="text-xs text-gray-500 mt-2 text-center">In-Container Vitrification (ICV™)</p>
          </div>

          {/* In-Cell Treatment */}
          <div className="bg-white rounded-lg p-3 border border-gray-300">
            <h4 className="font-bold text-sm text-gray-800 mb-2">In-Cell Treatment</h4>
            <p className="text-xs text-gray-600 mb-3">Large inexpensive and reusable cells</p>
            <img 
              src="/Images/P32incellTreatment.jpg" 
              alt="In-Cell Treatment" 
              className="w-full h-32 object-cover rounded"
            />
          </div>
        </div>

        {/* GeoMelt History Box */}
        <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 mb-6">
          <h4 className="font-bold text-gray-800 mb-2">GeoMelt® History</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Base Technology Developed by US Department of Energy at the Pacific Northwest National Laboratory</li>
            <li>• Commercialized in 1993</li>
            <li>• 26,000 MT of waste treated (approx. half hazardous waste and half radioactive)</li>
          </ul>
          <p className="text-xs text-gray-500 mt-2">CoE Soil remediation GeoMelt® ISV / March 31st 2017</p>
        </div>

        {/* GeoMelt Vitrification features */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-orange-500 mb-4">GeoMelt Vitrification features:</h3>
          <ul className="space-y-3 text-sm text-gray-700">
            {vitrificationFeatures.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-orange-500 font-bold">•</span>
                <span>
                  {feature.text}
                  {feature.highlight && <span className="bg-yellow-200 px-1 font-semibold">{feature.highlight}</span>}
                  {feature.suffix}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* GeoMelt ICV Vitrified Product banner */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-3 rounded-lg mb-4">
          <h2 className="text-lg font-bold">GeoMelt® ICV Vitrified Product</h2>
        </div>

        {/* Stabilized product images */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-gray-800 mb-3">Stabilized product after GeoMelt® treatment</p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            <div className="bg-white rounded border border-gray-300 h-24 overflow-hidden">
              <img 
                src="/Images/P32S1.jpg" 
                alt="Sample 1" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-white rounded border border-gray-300 h-24 overflow-hidden">
              <img 
                src="/Images/P32S2.jpg" 
                alt="Sample 2" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-white rounded border border-gray-300 h-24 overflow-hidden">
              <img 
                src="/Images/P32S3.jpg" 
                alt="Sample 3" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-white rounded border border-gray-300 h-24 overflow-hidden">
              <img 
                src="/Images/P32S4.jpg" 
                alt="Sample 4" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-white rounded border border-gray-300 h-24 overflow-hidden">
              <img 
                src="/Images/P32S5.jpg" 
                alt="Sample 5" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-white rounded border border-gray-300 h-24 overflow-hidden">
              <img 
                src="/Images/P32S6.jpg" 
                alt="Sample 6" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-2">
            <div className="w-1 h-4 bg-red-500"></div>
            <span className="text-xs text-gray-600">Veolia soil and underground water remediation technologies</span>
          </div>
        </div>

        {/* In-Situ GeoMelt treatment banner */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-3 rounded-lg mb-4">
          <h2 className="text-lg font-bold">In-Situ GeoMelt® treatment</h2>
        </div>

        {/* In-Situ treatment images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-lg border border-gray-300 h-48 overflow-hidden">
            <img 
              src="/Images/P32insituTreatmentsetup.jpg" 
              alt="In-situ treatment setup" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-white rounded-lg border border-gray-300 h-48 overflow-hidden">
            <img 
              src="/Images/P32vitrifiedmassresult.jpg" 
              alt="Vitrified mass result" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Veolia badge */}
        <div className="flex items-center gap-1 mb-8">
          <div className="w-1 h-4 bg-red-500"></div>
          <span className="text-xs text-gray-600">Veolia soil and underground water remediation technologies</span>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <button 
            onClick={() => onNavigate && onNavigate(28)}
            className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK</span>
          </button>
          <button 
            onClick={() => onNavigate && onNavigate(1)}
            className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded hover:from-yellow-500 hover:to-orange-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK TO COVER PAGE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Page32VNS;