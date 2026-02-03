import WorldMap from './WorldMap';

// ==================== PAGE 9 - IN-SITU THERMAL CONDUCTIVE HEATING ====================
function Page9TCH({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'ISTR, TCH' },
    { label: 'Type of process', value: 'Thermal' },
    { label: 'Type of application', value: 'In-Situ, On Site, Offsite' },
    { label: 'Target pollutants', value: 'Mercury, PCB, Light TPH, Heavy TPH, PAH, VOC, SVOC, HVOC, HSVOC, Dioxins/Furanes, Pesticides/Herbicides, Explosives/Pyrotechnicals' },
    { label: 'Level of pollution', value: 'All levels of pollution' },
    { label: 'Target media', value: 'Saturated and unsaturated soil' },
    { label: 'Type of soil', value: 'All types of soil (even rock)' },
    { label: 'Reference BUs', value: 'Krüger (Denmark), GRS Valtech (France)' },
  ];

  const costReferences = {
    referenceQuantity: '1000 m³',
    referenceCapex: '248333 €',
    perUnit: '248.3 €/m³',
    capexAssumptions: `Treatment of 1000 m³: 5m depth x 200m² surface.
Power supply (transformator/variator/etc)
500€/m of heating points.
20000 of electrical material and 25000 of piping and network
26 heating points and 10 venting borings and in-situ instrumentation with spare parts
Only for heating points`,
    opexMin: '604 €/m³',
    opexMax: '604 €/m³',
    opexAssumptions: `170k€/y
1000MWh for one year
245k€ personnel per year
95000 per year,
Basic system cost per month
95000 per year,

70k€ per year
Activated carbon and Consumables
1000 ppm of Hydrocarbons`
  };

  const contacts = [
    {
      company: 'Krüger (Denmark)',
      people: [
        { name: 'Niels Ploug', phone: '+4520485963', email: '' }
      ]
    },
    {
      company: 'GRS Valtech (France)',
      people: [
        { name: 'Matthieu Hirrien', phone: '+33 6 09 71 68 60', email: '' },
        { name: 'Christophe Bourdin', phone: '+33 6 22 13 55 60', email: '' }
      ]
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">In-Situ Thermal Conductive Heating</h1>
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
              <WorldMap highlightedCountries={['France', 'Denmark']} />
            </div>
            <p className="text-sm text-gray-600 mt-2">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              Thermal Conductivity Heating uses the principle of thermal conduction, which is the process of heat flowing from the hot end of a solid object (like an iron rod) to the cold end. Temperatures applied to the heated rods (heater wells) are generally from 500 to 800°C, while target treatment temperatures within the soil are usually between the 100-350°C range when treating volatile to semi-volatile contaminants.
            </p>
          </div>

          {/* TCH Image */}
          <div className="flex flex-col items-center mb-6">
            <img 
              src="/Images/p9TCH.jpg" 
              alt="TCH principle" 
              className="w-full max-w-2xl rounded-lg shadow-md"
            />
            <p className="text-sm text-gray-600 text-center mt-4">
              <span className="font-semibold">TCH principle.</span> Source:{' '}
              <a 
                href="https://www.veoliawatertechnologies.com/sites/g/files/dvc2476/files/document/2020/07/Soil%20remediation%202018%20v4.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                Krüger, 2020
              </a>
            </p>
          </div>

          <div className="text-sm text-gray-600 space-y-3">
            <p>
              In a TCH arrangement, heater wells are installed with a network of soil vapor extraction wells and temperature monitoring probes, and the surface is impermeabilized to avoid vapor leakage and facilitate its capture. The output gas is treated by a cooling system followed by liquid/gas separator and activated carbon filters.
            </p>
            <p>
              This system can also be applied ex situ, with the soil arranged in isolated windrows or biopiles at an on site or offsite area. Heavier pollutants that are not volatilized are liquefied by the high temperatures and thus can be extracted more easily through extraction wells. The Explosivity of the pollutants can be a limitant to the concentration threshold (LEL/UEL). In this case, ATEX processes could be necessary.
            </p>
            <p>
              Treatment can take from a few months to a year with pollutant removal rates &gt;99%.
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
              <li>Most homogeneous heating among the ISTR techniques, overcoming soil heterogeneity, and the only one to reach temperatures above the boiling point of water.</li>
              <li>Effective at any depth (more than 50m).</li>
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
              <li>High energetic demand - there are systems that use gas for the heating instead of electricity when a higher cost-benefit ratio can be achieved (however the disadvantages of gas heating systems is that the heating is not homogeneous in depth and they can't treat very deep areas as efficiently as electrical heating systems).</li>
              <li>Efficiency may be greatly affected in areas containing a permeable layer with high flow velocity, since the flowing water will cause sustained heat loss at these portions. In such cases, Steam-enhanced extraction may be coupled with TCH to address this issue.</li>
              <li>Boiling temperatures beyond 400°C could be a limitation for the technology.</li>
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
          
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              In Situ Thermal Conductive Heating can be used to treat pollutants with boiling points up to 
              <span className="text-5xl font-bold text-red-500 ml-2">500°C</span>
            </p>
            
            <div className="mt-4">
              <span className="text-5xl font-bold text-cyan-500">90%</span>
              <span className="text-sm text-gray-600 ml-2">removal is commonly achieved in soils treated by TCH, with average duration of </span>
              <span className="text-3xl font-bold text-red-500">3-4 months</span>
            </div>
          </div>
        </div>

        {/* Points of Contact */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Points of contact</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contacts.map((contact, idx) => (
              <div key={idx}>
                <p className="font-semibold text-gray-800 mb-2">{contact.company}</p>
                <div className="flex flex-wrap gap-4">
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

export default Page9TCH;