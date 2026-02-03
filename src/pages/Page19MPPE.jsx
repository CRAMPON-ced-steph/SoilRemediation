import WorldMap from './WorldMap';

// ==================== PAGE 19 - MPPE MACRO POROUS POLYMER EXTRACTION ====================
function Page19MPPE({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'MPPE' },
    { label: 'Type of process', value: 'Physical, Chemical' },
    { label: 'Type of application', value: 'On site, Offsite' },
    { label: 'Target pollutants', value: 'VOC, BTEX, PAH, Mercury, can be adjusted to specific compounds' },
    { label: 'Reference BUs', value: 'Veolia MPPE (Netherlands)' },
  ];

  const costReferences = {
    referenceQuantity: '1000 m³',
    referenceCapex: '0 €',
    perUnit: '0 €/m³',
    capexAssumptions: '#N/A',
    opexMin: '0 €/m³',
    opexMax: '0 €/m³',
    opexAssumptions: ''
  };

  const contacts = [
    {
      company: 'Veolia MPPE (Netherlands)',
      people: [
        { name: 'Jeroen Boom', phone: '+31 6 51070089', email: 'jeroen.boom@veolia.com' }
      ]
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-2xl font-bold text-gray-800 underline">MPPE - Macro Porous Polymer Extraction</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        {/* Top Section - Specs & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Left - Specifications */}
          <div className="space-y-2 text-sm">
            {specs.map((spec, idx) => (
              <p key={idx}>
                <span className="font-semibold text-gray-800">{spec.label}:</span>{' '}
                <span className="text-gray-600">{spec.value}</span>
              </p>
            ))}
          </div>

          {/* Right - World Map */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-full max-w-lg">
              <WorldMap highlightedCountries={['Netherlands']} />
            </div>
            <p className="text-sm text-gray-600 mt-2">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                In the MPPE process, hydrocarbon-contaminated water is passed through a column packed with MPPE particles. The particles are porous polymer beads, which contain a specific extraction liquid immobilized in the pores of the MPPE particle. The immobilized extraction liquid removes the hydrocarbons from the water. Only Hydrocarbons that have affinity for the extraction liquid are removed. The purified water can either be reused or discharged.
              </p>
              <p>
                Periodical in situ regeneration of the extraction liquid is accomplished by stripping the hydrocarbons with low-pressure steam (0,5 bar, with the steam temperature being the extraction factor). The stripped hydrocarbons are condensed and then separated from the water phase by gravity. The almost 100% pure hydrocarbon phase is recovered, removed from the system and ready for use/reuse or disposal. The condensed aqueous phase is recycled within the system. The application of two columns allows continuous operation with simultaneous extraction and regeneration.
              </p>
              <p>
                A typical cycle is one hour of extraction and one hour of regeneration. TSS (solids) and dusts are the enemies of this process, which will fill the pores and create the need for renewing and regeneration of porous media. The operation duration before the need for regeneration is between 2 to 5 years according to cleanness of the water. The lifetime of these particles is very long, 20-30 years, before the need for destruction by incineration.
              </p>
              <p>
                Up to NAPL (pure product) can be treated with MPPE but saturation will be reached faster with higher concentration.
              </p>
            </div>

            {/* MPPE Process Image */}
            <div className="flex flex-col items-center">
              <img 
                src="/Images/p19MPPE.jpg" 
                alt="MPPE Process" 
                className="w-full max-w-md rounded-lg shadow-md"
              />
              <p className="text-sm text-gray-600 text-center mt-4">
                <span className="font-semibold">MPPE Process.</span> Source:{' '}
                <a 
                  href="http://technomaps.veoliawatertechnologies.com/processes/lib/pdfs/mppe/3716-Veolia-MPPE-Technology-General-broc.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  Veolia 2020
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Advantages & Limitations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-bold">+</span>
              </div>
              <h3 className="font-bold text-gray-800">Advantages</h3>
            </div>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>Very high efficiency rates, with potentially iterative process that can reach &gt;99,99% removal rates.</li>
              <li>The system may be mobile and remotely operated.</li>
              <li>No-emissions system with low maintenance needs.</li>
            </ul>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600 font-bold">−</span>
              </div>
              <h3 className="font-bold text-gray-800">Limitations</h3>
            </div>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>Known in the market as an expensive technology, cost feasibility must be well proven</li>
              <li>Installation of the treatment plants is complex.</li>
            </ul>
          </div>
        </div>

        {/* Internal Cost References */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Internal cost references</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gray-700 text-white">
                  <th className="p-2 text-left">Reference quantity ▼</th>
                  <th className="p-2 text-left">Reference CAPEX</th>
                  <th className="p-2 text-left">Per unit</th>
                  <th className="p-2 text-left bg-teal-600">CAPEX assumptions</th>
                  <th className="p-2 text-left">OPEX - min</th>
                  <th className="p-2 text-left">OPEX - max</th>
                  <th className="p-2 text-left bg-teal-600">OPEX assumptions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="p-2 align-top">{costReferences.referenceQuantity}</td>
                  <td className="p-2 align-top">{costReferences.referenceCapex}</td>
                  <td className="p-2 align-top">{costReferences.perUnit}</td>
                  <td className="p-2 align-top text-gray-600">{costReferences.capexAssumptions}</td>
                  <td className="p-2 align-top">{costReferences.opexMin}</td>
                  <td className="p-2 align-top">{costReferences.opexMax}</td>
                  <td className="p-2 align-top text-gray-600">{costReferences.opexAssumptions || '-'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Case Studies */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Case studies</h2>
          
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              <span className="text-5xl font-bold text-red-500">140</span>
              <span className="text-2xl font-bold text-red-500 ml-1">m³/h</span>
              <span className="ml-2">is the maximum treatment capacity, with versions starting at</span>
              <span className="text-3xl font-bold text-red-400 ml-2">3</span>
              <span className="text-xl font-bold text-red-400">m³/h</span>
            </p>
            
            <p className="text-sm text-gray-600">
              For pollutants of the BTEX and PAH groups, removal efficiency is usually greater than 
              <span className="text-6xl font-bold text-red-500 ml-2">99%</span>
            </p>
          </div>
        </div>

        {/* Points of Contact */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Points of contact</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contacts.map((contact, idx) => (
              <div key={idx}>
                <p className="font-semibold text-gray-800 mb-2">{contact.company}</p>
                <div className="flex items-start gap-3">
                  {contact.people.map((person, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                        </svg>
                      </div>
                      <div className="text-sm">
                        <p className="font-medium text-gray-800">{person.name}</p>
                        <p className="text-gray-600">{person.phone}</p>
                        <p className="text-blue-600 underline">{person.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <button 
            onClick={() => onNavigate && onNavigate(14)}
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


export default Page19MPPE;