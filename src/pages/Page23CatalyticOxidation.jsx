import WorldMap from './WorldMap';

// ==================== PAGE 23 - CATALYTIC OXIDATION ====================
function Page23CatalyticOxidation({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'Cat-Ox' },
    { label: 'Type of process', value: 'Thermal' },
    { label: 'Type of application', value: 'On site, Offsite' },
    { label: 'Target pollutants', value: 'VOC, BTEX, PAH, Light TPH, Heavy TPH' },
  ];

  const contacts = [
    {
      company: 'GRS Valtech (France)',
      people: [
        { name: 'Matthieu Hirrien', phone: '+33 6 09 71 68 60', email: 'matthieu.hirrien@grsvaltech.fr' },
        { name: 'Christophe Bourdin', phone: '+33 6 22 13 55 60', email: 'christophe.bourdin@grsvaltech.fr' }
      ]
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">Catalytic Oxidation</h1>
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
              <WorldMap highlightedCountries={['France']} />
            </div>
            <p className="text-sm text-gray-600 mt-2">Location of reference suppliers</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                Catalytic oxidation (Cat-Ox) is a form of Thermal Oxidation in which contaminants are destroyed by raising the temperature of the gas stream to a sufficient level to promote oxidation (or combustion) of contaminants to carbon dioxide and water.
              </p>
              <p>
                A Cat-Ox system uses a catalyst (most commonly the noble metals platinum, palladium, and rubidium) together with heat to oxidize Soil Venting off-gas contaminants. The catalyst enables the oxidation reaction to occur at much lower temperatures than required by non-catalytic thermal oxidation systems. Most Cat-Ox systems operate at 260 to 460 °C depending on the compound being oxidized and the catalyst being used. The addition of a catalyst accelerates the rate of oxidation by adsorbing oxygen and the contaminant on the catalyst surface, where they react to form carbon dioxide and water.
              </p>
              <p>
                In a Cat-Ox system, the contaminated SVE off-gas stream is preheated prior to its interaction with the catalyst. The off-gas stream then enters the catalytic chamber and is evenly distributed over the catalytic beds. An exothermic combustion reaction takes place and the treated vapor (combustion products and byproducts) is then discharged.
              </p>
            </div>

            {/* Cat-Ox Reaction Image */}
            <div className="flex flex-col items-center">
              <img 
                src="/Images/p23CatOx.jpg" 
                alt="General Cat-Ox reaction scheme" 
                className="w-full max-w-md rounded-lg shadow-md"
              />
              <p className="text-sm text-gray-600 text-center mt-4">
                <span className="font-semibold">General Cat-Ox reaction scheme.</span> Source:{' '}
                <a 
                  href="https://emis.vito.be/nl/node/19482"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  EMIS, 2020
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
              <li>Lower energy requirement resulting from lower oxidizing temperatures in relation to other thermal oxidation methods;</li>
              <li>Allows use of a smaller reaction chamber than with non-catalytic systems to process the same flow rate;</li>
              <li>Can treat a wide variety of compounds.</li>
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
              <li>Not cost-effective when used for very low concentrations (lower than 500 ppmv);</li>
              <li>May need adjustments in inflow gas stream (dilution or concentration of combustible gases);</li>
              <li>Not very applicable for chlorinated VOCs because of formation of hydrochloric acid during combustion;</li>
              <li>Incomplete combustion during operation may result in undesirable byproducts such as Carbon Monoxide, Dioxins and Furanes.</li>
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
                  <th className="p-2 text-left">Reference quantity</th>
                  <th className="p-2 text-left">Reference CAPEX</th>
                  <th className="p-2 text-left">Per unit</th>
                  <th className="p-2 text-left bg-teal-600">CAPEX assumptio...</th>
                  <th className="p-2 text-left">OPEX - min</th>
                  <th className="p-2 text-left">OPEX - max</th>
                  <th className="p-2 text-left bg-teal-600">OPEX assumptions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="p-2">1.</td>
                  <td className="p-2"></td>
                  <td className="p-2"></td>
                  <td className="p-2"></td>
                  <td className="p-2"></td>
                  <td className="p-2"></td>
                  <td className="p-2"></td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="p-2">2. 1000 m³</td>
                  <td className="p-2">0 €</td>
                  <td className="p-2">0 €/m³</td>
                  <td className="p-2"></td>
                  <td className="p-2">0 €/m³</td>
                  <td className="p-2">0 €/m³</td>
                  <td className="p-2"></td>
                </tr>
              </tbody>
            </table>
            <div className="text-right text-xs text-gray-500 mt-1">1 - 2 / 2  &lt; &gt;</div>
          </div>
        </div>

        {/* Case Studies */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Case studies</h2>
          
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Cat-Ox systems usually achieve removal rates from 
              <span className="text-6xl font-bold text-gray-400 mx-2">95%</span>
              to greater than 
              <span className="text-6xl font-bold text-red-400 mx-2">99%</span>.
            </p>
            
            <p className="text-sm text-gray-600 mt-4">
              Flow rates in Cat-Ox systems can range from approximately 
              <span className="text-5xl font-bold text-red-500 mx-2">170</span>
              to 
              <span className="text-5xl font-bold text-orange-500 mx-2">1 500</span>
              <span className="text-2xl font-bold text-gray-600">m³/h</span>.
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
            onClick={() => onNavigate && onNavigate(20)}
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

export default Page23CatalyticOxidation;