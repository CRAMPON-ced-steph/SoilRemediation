import WorldMap from './WorldMap';

// ==================== PAGE 10 - SOIL VENTING ====================
function Page10SoilVenting({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'SVE' },
    { label: 'Type of process', value: 'Physical' },
    { label: 'Type of application', value: 'In-Situ' },
    { label: 'Target pollutants', value: 'HVOC, BTEX' },
    { label: 'Level of pollution', value: 'All levels of pollution' },
    { label: 'Target media', value: 'Unsaturated soil and vadose zone' },
    { label: 'Type of soil', value: 'Permeable soils' },
    { label: 'Reference BUs', value: 'GRS Valtech (France), Apollotech (Taiwan)' },
  ];

  const costReferences = {
    referenceQuantity: '1000 m³',
    referenceCapex: '12000 €',
    perUnit: '12 €/m³',
    capexAssumptions: `Treatment of 1000 m³: 5m depth x 200m² surface. Contains 100m³ of air because it's in in non-saturated zone (porosity 10%)
1 wells considered. Radius of influence of 8m, 293m³ of influence surface per sparging well
network and piping material cost (only one well)
2 people for 3 days
Drilling of one well`,
    opexMin: '55 €/m³',
    opexMax: '58 €/m³',
    opexAssumptions: `3600 kWh/month- 0,10 €/kWh
1 visit per week
15000 € divided by the duration of depreciation of material of 60 months: 250 €/month
30000 € divided by the duration of depreciation of material of 60 months: 500 €/month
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
        <h1 className="text-3xl font-bold text-gray-800 underline">Soil Venting</h1>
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
          
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              This technology also is known as in situ soil vacuum extraction, volatilization or enhanced volatilization, Venting or Soil Vapor extraction (SVE) is an in situ unsaturated zone soil remediation technology in which a vacuum is applied through extraction wells to remove volatile and some semi-volatile contaminants from the soil.
            </p>
          </div>

          {/* SVE Image */}
          <div className="flex flex-col items-center mb-6">
            <img 
              src="/Images/p10soilventing.jpg" 
              alt="SVE principle" 
              className="w-full max-w-2xl rounded-lg shadow-md"
            />
            <p className="text-sm text-gray-600 text-center mt-4">
              <span className="font-semibold">SVE principle.</span> Source:{' '}
              <a 
                href="https://cfpub.epa.gov/si/si_public_file_download.cfm?p_download_id=538425&Lab=NRMRL"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                USEPA, 2018
              </a>
            </p>
          </div>

          <div className="text-sm text-gray-600 space-y-3">
            <p>
              The gas leaving the soil may be treated to recover or destroy the contaminants, depending on local and state air discharge regulations. Application of air injection can be requested for facilitating extraction of contamination.
            </p>
            <p>
              Another addition to this method (proposed by GRS Valtech) are thermal in situ techniques, culminating in Soil Vapor Thermal Extraction (SVTE). In SVTE, the soil is heated up in the impacted area to a minimum temperature at least equal to that required for the volatilization of pollutants. Under the effect of heat, which ranges between 100°C and 650°C, pollutants are vaporized and collected by the extraction wells and directed to treatment.
            </p>
            <p>
              Treatment duration can be up to a few years depending on pollutant concentration, volatility and soil permeability.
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
              <li>Relatively simple to apply and mostly cheap for polluted soils.</li>
              <li>Equipments are currently used in civil works and therefore widely available.</li>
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
              <li>Does not destroy contaminants, immobilizing them instead.</li>
              <li>The stabilized soil still need to be controlled as a hazardous waste (leaching tests) or discharged into a landfill.</li>
              <li>For In-Situ application, depth of contaminants may limit these processes.</li>
              <li>Not applied to organic pollutants.</li>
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
          
          <div className="space-y-2">
            <p className="text-sm text-gray-600">
              Using Soil Vapor Thermal Extraction, GRS Valtech performed the remediation of volatile organics over a 
              <span className="text-5xl font-bold text-cyan-500 ml-2">4 000 m²</span>
            </p>
            <p className="text-sm text-gray-600 mt-4">
              surface, at a depth <span className="text-3xl font-bold text-cyan-500">15-16 m</span>, using 
              <span className="text-3xl font-bold text-red-500 ml-2">140 extraction wells</span>
              <span className="ml-2">in a 3 year-long project in the Paris area.</span>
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
        <div className="flex justify-end items-center pt-4 border-t border-gray-200">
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

export default Page10SoilVenting;