import WorldMap from './WorldMap';

// ==================== PAGE 16 - AIR STRIPPING ====================
function Page16AirStripping({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'None' },
    { label: 'Type of process', value: 'Physical, Chemical' },
    { label: 'Type of application', value: 'On site, Offsite' },
    { label: 'Target pollutants', value: 'VOC' },
    { label: 'Reference BUs', value: 'GRS Valtech (France), Apollotech (Taiwan)' },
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
      company: 'GRS Valtech (France)',
      people: [
        { name: 'Matthieu Hirrien', phone: '+33 6 09 71 68 60', email: 'matthieu.hirrien@grsvaltech.fr' },
        { name: 'Christophe Bourdin', phone: '+33 6 22 13 55 60', email: 'christophe.bourdin@grsvaltech.fr' }
      ]
    },
    {
      company: 'Apollotech (Taiwan)',
      people: [
        { name: 'Chris Ho', phone: '+886-2-7730-6566 ext. 133', email: 'chris.ho@veolia.com' },
        { name: 'Luc Zeller', phone: '+86 10 5953 2066', email: 'luc.zeller@veolia.com' }
      ]
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">Air Stripping</h1>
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
              <WorldMap highlightedCountries={['France', 'Taiwan']} />
            </div>
            <p className="text-sm text-gray-600 mt-2">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Air Stripping Image */}
            <div className="flex flex-col items-center">
              <img 
                src="/Images/p16AirStripping.jpg" 
                alt="Air Stripping principle" 
                className="w-full max-w-md rounded-lg shadow-md"
              />
              <p className="text-sm text-gray-600 text-center mt-4">
                <span className="font-semibold">Air Stripping principle.</span> Source:{' '}
                <a 
                  href="https://clu-in.org/download/Citizens/a_citizens_guide_to_air_stripping.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  Clu-in, 2012
                </a>
              </p>
            </div>

            {/* Description Text */}
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                Air stripping is the process of moving air through contaminated groundwater or surface water in an above-ground treatment system. Air stripping removes volatile organic compounds, which can change from a liquid to a vapor (a gas). The air passing through contaminated water helps evaporate VOCs faster. After treating the water, the air and chemical vapors are collected, and the vapors are either removed or vented outside if VOC levels are low enough. Air stripping is commonly used to treat groundwater as part of the "pump and treat" cleanup method.
              </p>
              <p>
                Air stripping uses either an air stripper or aeration tank to force air through contaminated water and evaporate VOCs. The most common type of air stripper is a packed-column air stripper, which is a tall tank filled with pieces of plastic, steel, or ceramic packing material.
              </p>
              <p>
                Contaminated water is pumped above ground and into the top of the tank and sprayed over the top of the packing material. The water trickles downward through the spaces between the packing material, forming a thin film of water that increases its exposure to air blown in at the bottom of the tank.
              </p>
              <p>
                Rising air and vapors accumulate at the top of the air stripper or aeration tank where they are collected for release or treatment. Treated water flows to the bottom, where it is collected and tested to make sure it meets cleanup requirements. The water may be further treated, if necessary, to achieve required levels.
              </p>
              <p>
                Clean water may be pumped back underground, into local surface waters, or to the municipal wastewater treatment plant. The size and type of air stripper used will depend on the types and amounts of contaminants as well as the quantity of water requiring treatment.
              </p>
              <p>
                Air Stripping is applicable to treat dissolved VOC (concentrations up to solubility).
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
              <li>Safe, reliable and proven technique</li>
              <li>Easy to install and widely available equipment</li>
              <li>Relatively fast technique under optimal condition</li>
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
              <li>Efficiency is directly related to groundwater inflow, which depends on the characteristics of the pump & treat system</li>
              <li>Large equipment (e.g. tall aeration tanks) may be necessary</li>
              <li>Buildup of mineral deposits or algae on the packing material may require frequent removal</li>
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
                  <th className="p-2 text-left">Reference quant... ▼</th>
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
          
          <div className="text-center py-4">
            <p className="text-sm text-gray-600">
              Treatment by Air Stripping can remove up to 
              <span className="text-6xl font-bold text-cyan-500 mx-2">99%</span>
              of dissolved volatile organics in water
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
                <div className="grid grid-cols-2 gap-4">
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

export default Page16AirStripping;