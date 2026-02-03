import WorldMap from './WorldMap';


// ==================== PAGE 5 - IN-SITU BIOREMEDIATION ====================
function Page5InSituBioremediation({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'ISBR' },
    { label: 'Type of process', value: 'Biological' },
    { label: 'Type of application', value: 'In-Situ' },
    { label: 'Target pollutants', value: 'HVOC, BTEX, Light TPH' },
  ];

  const costReferences = {
    referenceQuantity: '1000 m³',
    referenceCapex: '10667 €',
    perUnit: '10.7 €/m³',
    capexAssumptions: `Treatment of 1000 m³: 5m depth x 200m² surface. Contains 100m³ of air because it's in in non-saturated zone (porosity 10%)
1 wells considered. Radius of influence of 8m, 283m³ of influence surface per sparging well
network and piping material cost (only one well)
2 people for 3 days
Drilling of one well`,
    opexMin: '57 €/m³',
    opexMax: '60 €/m³',
    opexAssumptions: `3600 kWh/month- 0,10 €/kWh
1 visit per week
15000 € divided by the duration of depreciation of material of 60 months: 250 €/month
30000 € divided by the duration of depreciation of material of 60 months: 500 €/month
100€ of amendment solution per month
Minimum OPEX: Basic system
Maximum OPEX: System with supervision
1000 ppm of Hydrocarbons`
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
        <h1 className="text-3xl font-bold text-gray-800 underline">In-Situ Bioremediation</h1>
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
              <span className="font-semibold text-gray-800">Level of pollution:</span>{' '}
              <span className="text-gray-600">High concentrations could be toxic for bacteria, therefore ISBR techniques are more applicable to plume zone treatment (not source zones)</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Target media:</span>{' '}
              <span className="text-gray-600">Saturated soil</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Type of soil:</span>{' '}
              <span className="text-gray-600">Permeable to semi-permeable soils, due to injection limitations in less permeable formations</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Reference BUs:</span>{' '}
              <span className="text-gray-600">GRS Valtech (France), Apollotech (Taiwan)</span>
            </p>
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
          
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              In Situ Bioremediation is a non-destructive technique based on the principles of Biostimulation (meaning the addition of limiting nutrients to support microbial growth) and Bioaugmentation (meaning the addition of living cells capable of degradation), with the first one being more widely applied.
            </p>
            <p>
              Once an amendment is injected into the saturated zone affected by a pollutant, the microbial population will grow and the strains that are able to metabolise the target pollutants will be favored.
            </p>
          </div>

          {/* ISBR Image */}
          <div className="flex flex-col items-center mb-6">
            <img 
              src="/Images/p5ISBR.jpg" 
              alt="ISBR principle" 
              className="w-full max-w-2xl rounded-lg shadow-md"
            />
            <p className="text-sm text-gray-600 text-center mt-4">
              <span className="font-semibold">ISBR principle.</span> Source:{' '}
              <a 
                href="https://www.slideshare.net/najamulhassan52/15-groundwater-contamination-prevention-and-remedial-techniques-as-on-27052012-new-design"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                RGME, 2012
              </a>
            </p>
          </div>

          {/* Description Text */}
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              The metabolising conditions to be developed depend on the target pollutants: light hydrocarbons are usually degraded in aerobic conditions, while chlorinated solvents are mostly degraded in anaerobic conditions.
            </p>
            <p>
              These conditions define the electron acceptors to be monitored as key parameters for the bioremediation process.
            </p>
            <p>
              Bioremediation may take from months to several years, depending on contaminant distribution, media conditions and size of contamination. Pollutant removal rates are between 60-95% according to initial concentration and pollutant types.
            </p>
            <p>
              In order to tackle the issues related to amendment delivery, many injection methods have been devised, such as the <span className="text-blue-600 underline">ones tested and employed by Apollotech in Taiwan</span>.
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
              <li>Low cost.</li>
              <li>Effective for large contamination plumes.</li>
              <li>Proven and widely applied technique.</li>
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
              <li>Highly dependent on geotechnical heterogeneity conditions and amendments.</li>
              <li>Constant monitoring is needed to ensure desired conditions are maintained in the aquifer.</li>
              <li>Not applicable to very high concentrations, therefore not effective for source zone treatment.</li>
              <li>Long-term non-aggressive treatment.</li>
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
                  <td className="p-2 align-top whitespace-pre-line text-gray-600 max-w-xs">{costReferences.opexAssumptions}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Case Studies */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Case studies</h2>
          <p className="text-sm text-gray-500 italic">No case studies available.</p>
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
          <p className="text-xs text-gray-400">Dernière mise à jour des données : 15/01/2026 11:30:26 | Règles de confidentialité</p>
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

export default Page5InSituBioremediation;