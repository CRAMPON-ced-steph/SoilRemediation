import WorldMap from './WorldMap';

// ==================== PAGE 31 - MPPE SYSTEMS ====================
function Page31MPPESystems({ onNavigate }) {
  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">MPPE Systems</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        {/* Introduction */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(19)}>MPPE technology</span>, based in the Netherlands, is well known and largely used in the Oil & Gas industry. MPPE also provides surface and ground water remediation activities in Europe and Vietnam, and are looking to expand this activity to other Business Units. Their <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(19)}>Macro Porous Polymer Extraction</span> technology, uses liquid-to-liquid extraction to remove pollutants in water with high efficiency. The MPPE system is <span className="font-bold bg-yellow-200 px-1">fully automated, requires minimal operator attention, uses no chemicals and produces no sludges or not off gases.</span> Their groundwater remediation operation generates around 
            <span className="text-4xl font-bold text-green-500 mx-2">1 M$</span>
            in revenue per year.
          </p>
          <p className="text-sm text-gray-600 mt-3">
            To see all MPPE references, plase click <span className="text-blue-600 underline cursor-pointer">here</span>.
          </p>
        </div>

        {/* MPPE solutions banner */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-3 rounded-lg mb-6">
          <h2 className="text-xl font-bold text-center">MPPE solutions for groundwater remediation</h2>
        </div>

        {/* MPPE Image */}
        <div className="mb-8">
          <img 
            src="/Images/P31MPPE.jpg" 
            alt="MPPE Systems groundwater remediation" 
            className="w-full rounded-lg shadow-md"
          />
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

export default Page31MPPESystems;