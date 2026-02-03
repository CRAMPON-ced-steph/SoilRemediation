import WorldMap from './WorldMap';

// ==================== PAGE 14 - GROUNDWATER REMEDIATION TECHNOLOGIES ====================
function Page14GroundwaterIndex({ onNavigate }) {
  const technologies = [
    { name: 'Air Sparging', page: 15 },
    { name: 'Air Stripping', page: 16 },
    { name: 'Activated Carbon', page: 17 },
    { name: 'Ion-Exchange Resin', page: 18 },
    { name: 'MPPE - Macro Porous Polymer Extraction', page: 19 },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">Process/ground water remediation technologies</h1>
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
                One of the oldest and most widely applied remediation technologies consist in Pump & Treat (P&T) systems. Groundwater is pumped from wells located in the permeable aquifer layers to an above-ground treatment system that removes the contaminants.
              </p>
              <p>
                Pump and treat systems are also used to prevent contamination plumes from spreading and reaching drinking water, by pumping contaminated water toward the wells.
              </p>
              <p>
                The treatment system may consist of a single or combined cleanup methods depending on type of contaminants and their concentrations.
              </p>
              <p>
                Other than these, technologies that aim for the in-situ treatment of groundwater without the need for extraction are also applied.
              </p>
              <p>
                Veolia technologies usually applied in remediation projects are:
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

          {/* Right - Pump & Treat Image */}
          <div className="flex flex-col items-center">
            <div className="w-full">
              <img 
                src="/Images/P14cover.jpg" 
                alt="Simplified Pump & Treat scheme" 
                className="w-full rounded-lg shadow-md"
                style={{width: '50%', display: 'block', margin: '0 auto'}}
              />
            </div>
            <p className="text-sm text-gray-600 text-center mt-4">
              <span className="font-semibold">Simplified Pump & Treat scheme.</span> Source:{' '}
              <a 
                href="https://www.epa.gov/sites/production/files/2015-04/documents/gw_pump_treat_542r01021b_0.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                EPA, 2020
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

export default Page14GroundwaterIndex;