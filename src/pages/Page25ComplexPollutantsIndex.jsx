import WorldMap from './WorldMap';

// ==================== PAGE 25 - COMPLEX POLLUTANTS INDEX ====================
function Page25ComplexPollutantsIndex({ onNavigate }) {
  const technologies = [
    { name: 'PFAS remediation', page: 26 },
    { name: 'Mercury remediation', page: 27 },
    { name: 'GeoMelt / Vitrification', page: 4 },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 underline">Technologies in Development for Remediation</h1>
          <h1 className="text-2xl font-bold text-gray-800 underline">of Complex Pollutants</h1>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Description and Technologies List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="text-sm text-gray-600 space-y-4">
              <p>
                Among the long list of pollutants that can be currently found in soil or groundwater due to human activities, some stand out due to their high toxicity and human/environmental risks, persistent and complex behavior. For these types of complex pollutants as PFAS and Mercury, the remediation technologies need to be specifically adapted in order to provide safe, efficient and effective treatment. Veolia is continuously improving the existing treatment technologies and processes for PFAS and mercury pollution.
              </p>
              <p>
                Veolia also performs the treatment of other complex pollutants for which technological alternatives are already proven and available. Such is the case for the treatment of radioactive material using the GeoMelt technology offered by VNS.
              </p>
              <p>
                This section offers an overview of these pollutants and the existing and under development technologies and processes for their treatment in soil and ground/process water.
              </p>
            </div>

            {/* Technologies List */}
            <div className="space-y-3 mt-6">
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

          {/* Right - Icon illustration */}
          <div className="flex justify-center items-start">
            <img 
              src="/Images/p25cover.jpg" 
              alt="Complex Pollutants - PFAS, Mercury, Radiation" 
              className="w-48 h-auto rounded-lg shadow-md"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center pt-8 border-t border-gray-200 mt-8">
          <button 
            onClick={() => onNavigate && onNavigate(1)}
            className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded hover:from-red-600 hover:to-pink-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK TO COVER PAGE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Page25ComplexPollutantsIndex;