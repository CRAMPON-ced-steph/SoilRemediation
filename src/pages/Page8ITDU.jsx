// ==================== PAGE 8 - INDIRECT THERMAL DESORPTION ====================

import WorldMap from './WorldMap';

function Page8ITDU({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'ITDU' },
    { label: 'Type of process', value: 'Thermal' },
    { label: 'Type of application', value: 'On Site, Offsite' },
    { label: 'Target pollutants', value: 'Light TPH, Heavy TPH, VOC, PFAs, PCB, Mercury, Pesticides/Herbicides, Explosives/Pyrotechnicals' },
    { label: 'Level of pollution', value: 'High concentrations (10-40% HC in soil)' },
    { label: 'Target media', value: 'Saturated soil' },
  ];

  const costReferences = {
    referenceQuantity: '1000 m³',
    referenceCapex: '11447 €',
    perUnit: '11.4 €/t',
    capexAssumptions: `Econ ITDU machine with 7t/h capacity
6240 hr / year (not running during WE)
10 years operations
400kt in 10 years of treatment capacity
Considering total treatment capacity along 10 years operation
Excluding civil engineering and mob/demob costs`,
    opexMin: '200 €/t',
    opexMax: '300 €/t',
    opexAssumptions: `References: ApolloTech (Taiwan) and Veolia Australia.
1000 ppm of Hydrocarbons`
  };

  const contacts = [
    {
      company: 'Brooklyn Unit, VANZ (Australia)',
      people: [
        { name: 'Aaron Schultz', phone: '', email: 'aaron.schultz@veolia.com' },
        { name: 'Campbell Childs', phone: '+61 419 134 785', email: 'campbell.childs@veolia.com' }
      ]
    },
    {
      company: 'Veolia China',
      people: [
        { name: 'Beini Xu', phone: '+8617601612460', email: 'beini.xu@veolia.com' },
        { name: 'Jing Xie', phone: '+86 10 5953 2700', email: 'jing.xie@veolia.com' }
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
        <h1 className="text-3xl font-bold text-gray-800 underline">Indirect Thermal Desorption</h1>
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
            <p>
              <span className="font-semibold text-gray-800">Type of soil:</span>{' '}
              <span className="text-gray-600">Wet soil (40-50% moisture), sludge or filter cake. The moisture content of the input should be adjusted for dry soils to make the input "pumpable" into the drum.</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Reference BUs:</span>{' '}
              <span className="text-gray-600">Brooklyn Unit (VANZ, Australia), Veolia China, Apollotech (Taiwan)</span>
            </p>
          </div>

          {/* Right - World Map */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-full max-w-lg">
              <WorldMap highlightedCountries={['China', 'Australia']} />
            </div>
            <p className="text-sm text-gray-600 mt-2">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              Indirect thermal desorption uses indirect heating (double shell drum) for desorption of pollutants in wet soil, sludges or filter cake. The process is done in batches or in continuity (with input introduction at every 8 hours approx in for eg. Brooklyn unit). It differs from the direct thermal desorption by the higher moisture and organic concentration in input material, the lower temperatures applied and the possibility to recover and reuse the volatilized contaminants after condensation.
            </p>
          </div>

          {/* ITDU Image */}
          <div className="flex flex-col items-center mb-6">
            <img 
              src="/Images/p8ITDU.jpg" 
              alt="ITDU schematics" 
              className="w-full max-w-2xl rounded-lg shadow-md"
            />
            <p className="text-sm text-gray-600 text-center mt-4">
              <span className="font-semibold">ITDU schematics.</span> Source:{' '}
              <a 
                href="https://frtr.gov/costperformance/pdf/20030630_342.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                USEPA, 2003
              </a>
            </p>
          </div>

          <div className="text-sm text-gray-600 space-y-3">
            <p>
              The output material is generally a mix between silica/quartz, gypsum and other minerals, with some trace contamination of hydrocarbons and heavy metals, which can be used to stabilize the entry sludge or as a material in road base.
            </p>
            <p>
              Treatment ratio is at max 20 kt/year at 24 h/day operation. Brooklyn Econ ITDU runs two 12-hour shifts 4 days a week (52% operation rate) = 7,000 tonnes treated per year with 95-99% removal rate.
            </p>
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
              <li>Can treat high-moisture soils.</li>
              <li>Oil recovery is possible.</li>
              <li>Applicable for high organic concentrations.</li>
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
              <li>The output solid material is extremely fine, dusty and hydrophobic, sometimes requiring treatment to reduce dust.</li>
              <li>Heavy hydrocarbons may block the vacuum pumps and quickly saturate carbon filters, reducing the plant's effectiveness.</li>
              <li>Air emissions and odour due to heavy hydrocarbon vapors may need to be addressed.</li>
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
                  <td className="p-2 align-top whitespace-pre-line text-gray-600 max-w-xs">{costReferences.capexAssumptions}</td>
                  <td className="p-2 align-top">{costReferences.opexMin}</td>
                  <td className="p-2 align-top">{costReferences.opexMax}</td>
                  <td className="p-2 align-top whitespace-pre-line text-gray-600">{costReferences.opexAssumptions}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Case Studies */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Case studies</h2>
          
          <div className="space-y-6">
            <div>
              <span className="text-4xl font-bold text-red-500">340 - 450 AUD/t</span>
              <span className="text-2xl font-bold text-gray-500 ml-2">(208 - 275 €/t)</span>
              <span className="text-sm text-gray-600 ml-2">is the gate fee range at the Brooklyn Econ unit (Australia)</span>
            </div>
            
            <div>
              <span className="text-sm text-gray-600">Per design, the Brooklyn Econ ITDU can treat up to </span>
              <span className="text-5xl font-bold text-red-500">20 000 t/year</span>
              <span className="text-sm text-gray-600 ml-2">of polluted soils if operating 24h/day</span>
            </div>
            
            <div>
              <span className="text-sm text-gray-600">Brooklyn Econ ITDU CapEx: </span>
              <span className="text-4xl font-bold text-gray-700">13 MAUD</span>
              <span className="text-2xl font-bold text-gray-600"> = </span>
              <span className="text-3xl font-bold text-cyan-500">7 MAUD</span>
              <span className="text-sm text-cyan-600"> (equipment)</span>
              <span className="text-2xl font-bold text-gray-600"> + </span>
              <span className="text-3xl font-bold text-orange-500">6 MAUD</span>
              <span className="text-sm text-orange-600"> (civil works)</span>
            </div>
          </div>
        </div>

        {/* Points of Contact */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Points of contact</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contacts.map((contact, idx) => (
              <div key={idx}>
                <p className="font-semibold text-gray-800 mb-2">{contact.company}</p>
                {contact.people.map((person, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-3 mb-2">
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div className="text-sm">
                      <p className="font-medium text-gray-800">{person.name}</p>
                      {person.phone && <p className="text-gray-600">{person.phone}</p>}
                      <p className="text-blue-600 underline">{person.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-400">Dernière mise à jour des données : 15/01/2026 11:32:15 | Règles de confidentialité</p>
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

export default Page8ITDU;