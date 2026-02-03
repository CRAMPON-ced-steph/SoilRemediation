import WorldMap from './WorldMap';

// ==================== PAGE 30 - KRÜGER ====================
function Page30Kruger({ onNavigate }) {
  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">Krüger</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        {/* Introduction */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            <span className="text-blue-600 underline">Krüger</span> is based in Denmark and has its current activity perimeter including mainly Northern Europe and Vietnam, with plans to expand their services to other Business Units. Krüger specializes in In Situ Thermal Remediation technologies (<span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(9)}>Thermal Conductive Heating</span> and <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(7)}>Steam Enhanced Extraction</span>), which can be used to treat <span className="font-bold bg-yellow-200 px-1">any kind of soils, rocks and granites, in saturated and unsaturated media, up to -50m depth, with no need for excavation.</span> Their soil and groundwater remediation operation generates close to 
            <span className="text-4xl font-bold text-green-500 mx-2">7-8 M$</span>
            in revenue per year.
          </p>
        </div>

        {/* Image Gallery - Full width */}
        <div className="mb-6">
          <img 
            src="/Images/P30kruger.jpg" 
            alt="Krüger remediation site and equipment" 
            className="w-full rounded-lg shadow-md"
          />
        </div>

        {/* Video Link */}
        <div className="mb-8">
          <p className="text-sm text-blue-600 underline cursor-pointer">
            Click here to watch the Krüger ISTR Technology informational video.
          </p>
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

export default Page30Kruger;