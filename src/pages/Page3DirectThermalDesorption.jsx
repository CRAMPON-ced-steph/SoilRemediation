import WorldMap from './WorldMap';

import IMAGES from "../imagesBase64";
function Page3DirectThermalDesorption({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'TDU' },
    { label: 'Type of process', value: 'Thermal' },
    { label: 'Type of application', value: 'On site, Offsite' },
    { label: 'Target pollutants', value: 'Light TPH, Heavy TPH, VOC, PFAs, PCB, Mercury, Pesticides/Herbicides, Explosives/Pyrotechnicals' },
  ];

  const costReferences = {
    referenceQuantity: '1000 t',
    referenceCapex: '2137 €',
    perUnit: '2.1 €/t',
    capexAssumptions: `TDU machine with 15t/h capacity
6240 hr / year (not running during WE)
10 years operations
1Mt in 10 years of treatment capacity
References based on internal`,
    opexMin: '60 €/t',
    opexMax: '80 €/t',
    opexAssumptions: '1000 ppm of Hydrocarbons'
  };

  const contacts = [
    {
      company: 'GRS Valtech (France)',
      people: [
        { name: 'Matthieu Hirrien', phone: '+33 6 09 71 68 60', email: '' },
        { name: 'Christophe Bourdin', phone: '+33 6 22 13 55 60', email: '' }
      ]
    },
    {
      company: 'Veolia China (China)',
      people: [
        { name: 'Beini Xu', phone: '+86 126 01 61 24 60', email: '' },
        { name: 'Jing Xie', phone: '+86 10 5765 2700', email: '' }
      ]
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">Direct Thermal Desorption</h1>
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
              <span className="text-gray-600">Maximum hydrocarbon concentration up to 3-5% or 30000-50000 ppm due to explosion risk; 25000 ppm for halogenated compounds due to the formation of undesirable subproducts.</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Target media:</span>{' '}
              <span className="text-gray-600">Unsaturated soil (between 50-60% water content for the mixture)</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Type of soil:</span>{' '}
              <span className="text-gray-600">Most types of soils, but low permeability soils such as clay need to be mixed to support material/green waste to increase porosity</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Reference BUs:</span>{' '}
              <span className="text-gray-600">GRS Valtech (France), Veolia China</span>
            </p>
          </div>

          {/* Right - World Map */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-full max-w-lg">
              <WorldMap highlightedCountries={['China', 'France']} />
            </div>
            <p className="text-sm text-gray-600 mt-2">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              Polluted soil is first excavated then dried, crushed and screened as needed prior to being introduced into a rotary drum. The drum is directly heated by a flame source and water and contaminants in polluted soil are volatilized by heating the soil to moderately/high temperatures (600°C-800°C).
            </p>
            <p>
              Output gas and vapor are destroyed in an oxidizer. Pollutant concentration should not exceed 3-5% because of explosion risks - the concentration threshold depends on the type of explosives being treated. For Mercury remediation, higher concentrations can be treated with a complementary air treatment system.
            </p>
            <p>
              In continuous process, treatment rates can range from 2 to 30t/h. Effective operation rate through the year can reach 70-80%. Pollutant removal rates are between 95-99%.
            </p>
          </div>

          {/* Process Diagram */}
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <img 
              src={IMAGES["p2TDU.jpg"]} 
              alt="Direct thermal desorption principle diagram" 
              className="w-full h-auto"
            />
            <p className="text-sm text-gray-600 text-center mt-2">
              <span className="font-semibold">Direct thermal desorption principle.</span> Source: <a href="http://www.grsvaltech.fr/pdf/desorption-thermique_GB.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline hover:text-blue-800">GRS, 2017</a>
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
              <li>Can be applied On-Site with a mobile unit.</li>
              <li>The soil can be recovered after the process.</li>
              <li>It's a very robust technique and can be applied to almost any type of soil.</li>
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
              <li>The soil needs to be dried before if high in moisture.</li>
              <li>No oil recovery.</li>
              <li>Concentration of pollutant cannot exceed 3-5% due to explosion risk.</li>
              <li>High energy cost.</li>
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
                  <th className="p-2 text-left">Reference quan... ▼</th>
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
                  <td className="p-2 align-top whitespace-pre-line text-gray-600">{costReferences.capexAssumptions}</td>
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
          
          <div className="space-y-4">
            <div>
              <span className="text-5xl font-bold text-cyan-500" style={{fontFamily: 'serif'}}>80 - 100 €/t</span>
              <span className="text-sm text-gray-600 ml-2">is the gate fee for TDU treatment in the French market, vs</span>
            </div>
            
            <div className="pl-12">
              <span className="text-5xl font-bold text-orange-500" style={{fontFamily: 'serif'}}>150 - 200 €/t</span>
              <span className="text-sm text-gray-600 ml-2">in the Australian market</span>
            </div>
            
            <div className="mt-6">
              <span className="text-sm text-gray-600">GRS Valtech's TDU operating in France treats up to </span>
              <span className="text-5xl font-bold text-gray-400">20 t/h</span>
              <span className="text-sm text-gray-600">. In theory, a Tarmac TDU can treat up to </span>
              <span className="text-5xl font-bold text-gray-700">80 t/h</span>
              <span className="text-sm text-gray-600">.</span>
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

export default Page3DirectThermalDesorption;