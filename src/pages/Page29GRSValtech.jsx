import WorldMap from './WorldMap';

// ==================== PAGE 29 - GRS VALTECH ====================
function Page29GRSValtech({ onNavigate }) {
  const capabilities = [
    'Engineering, Design, Manufacturing, Operate',
    'Projects operational management',
    'Patents registered in France and abroad'
  ];

  const globalPoints = [
    'Operate/ Manage projects for customers worldwide',
    'Integrated solution',
    'Sharp expertise'
  ];

  const onSiteExamples = [
    { label: 'Stabilization / solidification', position: 'top-left' },
    { label: 'Physical and chemical treatment of slightly polluted soil', position: 'top-right' },
    { label: 'Thermal desorption', position: 'middle-left' },
    { label: 'Biological treatment in a confined gallery under negative pressure', position: 'middle-right' },
  ];

  const inSituExamples = [
    { label: 'Venting networks', position: 'top-left' },
    { label: 'Soil Venting Thermal Extraction', position: 'top-center' },
    { label: 'Stripping towers', position: 'top-right' },
    { label: 'Physical and chemical groundwater treatment', position: 'bottom-left' },
    { label: 'Treatment modules using ion exchange resins', position: 'bottom-right' },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">GRS Valtech</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        {/* Introduction */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            <span className="text-blue-600 underline">GRS Valtech</span> is based in France, and provides soil and groundwater remediation activities to southern Europe. Operating with a different range of In-Situ, On-Site and Offsite technologies, the business unit treats over 
            <span className="text-4xl font-bold text-yellow-500 mx-2">100 000 t/year</span>
            of polluted soil and generates around 
            <span className="text-3xl font-bold text-yellow-500 mx-2">30-40 M€</span>
            per year in revenue.
          </p>
        </div>

        {/* GRS Valtech remediation solutions banner */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-3 rounded-lg mb-6">
          <h2 className="text-xl font-bold text-center">GRS Valtech remediation solutions</h2>
        </div>

        {/* Solutions Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          {/* Left - Capabilities */}
          <div className="bg-gradient-to-br from-green-700 to-green-900 text-white p-4 rounded-lg">
            <ul className="text-sm space-y-2 mb-4">
              {capabilities.map((cap, idx) => (
                <li key={idx}>•{cap}</li>
              ))}
            </ul>
            
            <div className="mt-4 pt-4 border-t border-green-600">
              <p className="font-semibold mb-2">From Europe area to worldwide :</p>
              <ol className="text-sm space-y-1">
                {globalPoints.map((point, idx) => (
                  <li key={idx}>{idx + 1}. {point}</li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right - Services */}
          <div className="bg-gradient-to-br from-green-600 to-green-800 text-white p-4 rounded-lg">
            <p className="font-bold text-yellow-300 mb-2">SOIL & GROUNDWATER :</p>
            <h3 className="text-xl font-bold mb-3">In Situ / On Site / Off Site</h3>
            <ul className="text-sm space-y-1">
              <li>•Basic pollution (soil and groundwater)</li>
              <li>•Mixed pollution : chemical/ pyrotechnic/radionuclide</li>
            </ul>
            
            {/* Arrow indicator */}
            <div className="flex justify-center mt-4">
              <div className="w-12 h-8 bg-green-400 flex items-center justify-center rounded">
                <span className="text-white text-xl">→</span>
              </div>
            </div>
          </div>
        </div>

        {/* On-site Treatment Examples */}
        <div className="mb-8">
          <div className="bg-orange-500 text-white text-center py-3 rounded-t-lg">
            <h3 className="text-lg font-bold">On-site treatment</h3>
            <p className="text-sm">Examples of work done</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 p-4 bg-gray-100 rounded-b-lg">
            {/* Stabilization / solidification */}
            <div className="bg-white rounded p-2 text-center h-40 flex flex-col justify-between border border-gray-300">
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Stabilization / solidification</div>
              <img 
                src="/Images/P29Stabilisation.jpg" 
                alt="Stabilization / solidification" 
                className="flex-1 rounded my-1 object-cover w-full"
              />
            </div>

            {/* Physical and chemical treatment */}
            <div className="bg-white rounded p-2 text-center h-40 flex flex-col justify-between border border-gray-300">
              <img 
                src="/Images/p29PCT.jpg" 
                alt="Physical and chemical treatment" 
                className="flex-1 rounded mb-1 object-cover w-full"
              />
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Physical and chemical treatment of slightly polluted soil</div>
            </div>

            {/* Thermal desorption */}
            <div className="bg-white rounded p-2 text-center h-40 flex flex-col justify-between border border-gray-300">
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Thermal desorption</div>
              <img 
                src="/Images/p29TDU.jpg" 
                alt="Thermal desorption" 
                className="flex-1 rounded my-1 object-cover w-full"
              />
            </div>

            {/* Center banner */}
            <div className="bg-white rounded p-2 text-center h-40 flex items-center justify-center border border-gray-300">
              <div className="bg-orange-500 text-white px-4 py-2 rounded text-sm">
                <p className="font-bold">On-site treatment</p>
                <p className="text-xs">Examples of work done</p>
              </div>
            </div>

            {/* Biological treatment */}
            <div className="bg-white rounded p-2 text-center h-40 flex flex-col justify-between border border-gray-300">
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Biological treatment in a confined gallery under negative pressure</div>
              <img 
                src="/Images/P29BIO.jpg" 
                alt="Biological treatment" 
                className="flex-1 rounded my-1 object-cover w-full"
              />
            </div>

            {/* Empty cells to maintain layout */}
            <div className="col-span-3"></div>
          </div>
        </div>

        {/* In situ Treatment Examples */}
        <div className="mb-8">
          <div className="bg-orange-500 text-white text-center py-3 rounded-t-lg">
            <h3 className="text-lg font-bold">In situ Treatment</h3>
            <p className="text-sm">Examples of work done</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 p-4 bg-gray-100 rounded-b-lg">
            {/* Venting networks */}
            <div className="bg-white rounded p-2 text-center h-40 flex flex-col justify-between border border-gray-300">
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Venting networks</div>
              <img 
                src="/Images/P29VENTINGNETWORK.jpg" 
                alt="Venting networks" 
                className="flex-1 rounded my-1 object-cover w-full"
              />
            </div>

            {/* Stripping towers */}
            <div className="bg-white rounded p-2 text-center h-40 flex flex-col justify-between border border-gray-300">
              <img 
                src="/Images/P29STRIPPING.jpg" 
                alt="Stripping towers" 
                className="flex-1 rounded mb-1 object-cover w-full"
              />
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Stripping towers</div>
            </div>

            {/* Soil Venting Thermal Extraction */}
            <div className="bg-white rounded p-2 text-center h-40 flex flex-col justify-between border border-gray-300">
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Soil Venting Thermal Extraction</div>
              <img 
                src="/Images/p29SVE.jpg" 
                alt="Soil Venting Thermal Extraction" 
                className="flex-1 rounded my-1 object-cover w-full"
              />
            </div>

            {/* Center banner */}
            <div className="bg-white rounded p-2 text-center h-40 flex items-center justify-center border border-gray-300">
              <div className="bg-orange-500 text-white px-4 py-2 rounded text-sm">
                <p className="font-bold">In situ Treatment</p>
                <p className="text-xs">Examples of work done</p>
              </div>
            </div>

            {/* Physical and chemical groundwater treatment */}
            <div className="bg-white rounded p-2 text-center h-40 flex flex-col justify-between border border-gray-300">
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Physical and chemical groundwater treatment</div>
              <img 
                src="/Images/P29PCTWATER.jpg" 
                alt="Physical and chemical groundwater treatment" 
                className="flex-1 rounded my-1 object-cover w-full"
              />
            </div>

            {/* Treatment modules using ion exchange resins */}
            <div className="bg-white rounded p-2 text-center h-40 flex flex-col justify-between border border-gray-300">
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Treatment modules using ion exchange resins</div>
              <img 
                src="/Images/P29RESIN.jpg" 
                alt="Treatment modules using ion exchange resins" 
                className="flex-1 rounded my-1 object-cover w-full"
              />
            </div>

            {/* Empty cells to maintain layout */}
            <div className="col-span-2"></div>
          </div>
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

export default Page29GRSValtech;