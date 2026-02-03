import WorldMap from './WorldMap';

// ==================== PAGE 20 - SOIL GAS REMEDIATION TECHNOLOGIES ====================
function Page20SoilGasIndex({ onNavigate }) {
  const technologies = [
    { name: 'Activated Carbon', page: 21 },
    { name: 'Biofilter', page: 22 },
    { name: 'Catalytic Oxidation', page: 23 },
    { name: 'Photolytic and Photocatalytic Oxidation', page: 24 },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">Soil Gas remediation technologies</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left - Description and Technologies List */}
          <div className="space-y-6">
            <div className="text-sm text-gray-600 space-y-4">
              <p>
                In soil remediation projects involving volatile to semi-volatile pollutants, it is often necessary to extract and treat these substances in their gas/vapor phase. This extraction is generally done via a <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(10)}>Soil Venting</span> extraction system.
              </p>
              <p>
                Soil Venting may be used by itself or in conjunction with another remediation technology that causes pollutants to volatilize. The gas phase is extracted and then sent to an on-site treatment system.
              </p>
              <p>
                The choice of treatment system depends on factors like the type of pollutants, their concentrations and off-gas flow rates. The soil gas remediation technologies usually applied by Veolia are:
              </p>
            </div>

            {/* Technologies List */}
            <div className="space-y-2">
              {technologies.map((tech, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-800"></div>
                  <button 
                    onClick={() => onNavigate && onNavigate(tech.page)}
                    className="text-blue-600 underline hover:text-blue-800 text-sm font-medium"
                  >
                    {tech.name}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Soil Venting Image */}
          <div className="flex flex-col items-center">
            <div className="w-full">
              <img 
                src="/Images/p20cover_gas_vapor_treatment.jpg" 
                alt="Soil Venting scheme" 
                className="w-full rounded-lg shadow-md"
                style={{width: '70%', display: 'block', margin: '0 auto'}}
              />
            </div>
            <p className="text-sm text-gray-600 text-center mt-4">
              <span className="font-semibold">Soil Venting scheme.</span> Source:{' '}
              <a 
                href="https://www.falmouthproducts.com/soil_vapor_extraction.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                Fallmouth, 2020
              </a>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center pt-8 border-t border-gray-200 mt-8">
          <button 
            onClick={() => onNavigate && onNavigate(1)}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK TO COVER PAGE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Page20SoilGasIndex;