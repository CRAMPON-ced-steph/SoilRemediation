import WorldMap from './WorldMap';

// ==================== PAGE 28 - SOIL REMEDIATION SPECIALISTS ====================
function Page28Specialists({ onNavigate }) {
  const specialists = [
    { name: 'GRS Valtech', page: 29 },
    { name: 'Krüger', page: 30 },
    { name: 'MPPE Systems', page: 31 },
    { name: 'VNS (Veolia Nuclear Solutions)', page: 32 },
    { name: 'ApolloTech', page: 33 },
    { name: 'DDBS (under integration)', page: 34 },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">Soil Remediation Specialists</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left - Description and Links */}
          <div className="space-y-6">
            <div className="text-sm text-gray-600 space-y-4">
              <p>
                Soil and groundwater remediation is a niche activity in which Veolia is a major player, with an international presence enforced through expert entities. Each of these business units specialize in the application of one or more of the remediation technologies presented in this Handbook, and their experience composes Veolia's know-how in this field.
              </p>
              <p>
                To know more about the main expert units and their role in this sector, click on the links below:
              </p>
            </div>

            {/* Specialists List */}
            <div className="space-y-2">
              {specialists.map((spec, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-800"></div>
                  <button
                    onClick={() => onNavigate && onNavigate(spec.page)}
                    className="text-blue-600 underline hover:text-blue-800 text-sm font-medium"
                  >
                    {spec.name}
                  </button>
                </div>
              ))}
            </div>

            {/* Additional info */}
            <div className="text-sm text-gray-600 mt-6 pt-4 border-t border-gray-200">
              <p>
                Aside from these specialists, other Business Units in Veolia have initiated and continue to develop soil remediation activities. Such is the case of <span className="font-bold text-orange-500">VANZ (Australia)</span>, which operates an <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(8)}>Indirect Thermal Desorption</span> unit and is investing in <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(26)}>PFAS remediation options</span> and <span className="font-bold text-yellow-600">Veolia China</span>, which operates both <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(3)}>Direct</span> and <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(8)}>Indirect</span> Thermal Desorption units, a <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(11)}>Soil Washing</span> unit and is developing <span className="text-blue-600 underline">ISTR</span> capabilities.
              </p>
            </div>
          </div>

          {/* Right - World Map */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-lg">
              <WorldMap highlightedCountries={['France', 'Netherlands', 'Denmark', 'United States', 'China', 'Japan', 'Taiwan', 'Australia']} />
            </div>
            <p className="text-sm text-gray-600 mt-2">Global reference BU distribution</p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center pt-8 border-t border-gray-200 mt-8">
          <button 
            onClick={() => onNavigate && onNavigate(1)}
            className="flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded hover:from-yellow-600 hover:to-orange-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK TO COVER PAGE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Page28Specialists;