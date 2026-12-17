import WorldMap from './WorldMap';

import IMAGES from "../imagesBase64";
function Page4GeoMelt({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'None' },
    { label: 'Type of process', value: 'Thermal' },
    { label: 'Type of application', value: 'On site, Offsite' },
    { label: 'Target pollutants', value: 'Radionuclides, Metals/Metalloids, PCB, Light TPH, Heavy TPH, PAH, VOC, SVOC, HVOC, HSVOC, Dioxins/Furanes, Pesticides/Herbicides, Explosives/Pyrotechnicals' },
  ];

  const costReferences = {
    referenceQuantity: '1000 t',
    referenceCapex: '2112500 €',
    perUnit: '2112.5 €/t',
    capexAssumptions: `Geomelt unit for low Sodium content wastes (<7%)
Dimension 5m X 5m X 5m
40 melts/y,
10t/melt
Including GC and engineering studies
`,
    opexMin: '1000 €/t',
    opexMax: '1000 €/t',
    opexAssumptions: '1000 ppm of Hydrocarbons'
  };

  const contacts = [
    {
      company: 'VNS',
      people: [
        { name: 'XXXXXX', phone: '', email: 'xxxxxx@vnsfs.com' }
      ]
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">GeoMelt / Vitrification</h1>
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
              <span className="text-gray-600">All levels of pollution, Sodium &lt;7% (higher Sodium levels are under development)</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Target media:</span>{' '}
              <span className="text-gray-600">Unsaturated soil / solid wastes</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Type of soil:</span>{' '}
              <span className="text-gray-600">All types</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Reference BUs:</span>{' '}
              <span className="text-gray-600">VNS (USA)</span>
            </p>
          </div>

          {/* World Map */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-full max-w-lg">
              <WorldMap highlightedCountries={['USA', 'France', 'Japan']} />
            </div>
            <p className="text-sm text-gray-600 mt-2">Global reference BU distribution</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              Contaminated soil or waste is encapsulated and subjected to very strong electric currents reaching melting point temperatures by joule-heating, thus vitrifying the silica content and either destroying, volatilizing or trapping the existing pollutants (in the case of heavy metals and radionuclides).
            </p>
            <p>
              The produced glass is inert and may reused in structural applications or landfilled. Residual emissions are treated by off-gas treatment system.
            </p>
          </div>

          {/* GeoMelt Image */}
          <div className="flex flex-col items-center mb-4">
            <img 
              src={IMAGES["p3GeoMelt.jpg"]} 
              alt="GeoMelt vitrification principle" 
              className="w-full max-w-2xl rounded-lg shadow-md"
            />
          </div>
          
          <p className="text-sm text-gray-600 text-center mb-6">
            <span className="font-semibold">GeoMelt vitrification principle.</span> Source:{' '}
            <a 
              href="https://www.nuclearsolutions.veolia.com/en/our-expertise/technologies/our-geomelt-vitrification-technologies-to-stabilize-waste"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline hover:text-blue-800"
            >
              VNS, 2020
            </a>
          </p>

          <div className="text-sm text-gray-600 space-y-3">
            <p>
              The treatment is done in batches and may be performed in situ (subsurface planar vitrification), on site or offsite (in-container treatment or in-cell treatment). Graphite electrodes are used in the process, which are cheaper and expendable and they will remain in vitrified product. GeoMelt is a very fast batch technique (hour scale), with container capacities at 9,5 t and cell capacities at 100 t defining treatment rate.
            </p>
            <p>
              Pollutant removal rates are greater than 99% and &gt;99,99% for organics.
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
              <li>Very fast and robust technique, with extremely high removal/neutralisation rates.</li>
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
              <li>High electrical energy demand.</li>
              <li>Sulphur oxide which are captured and neutralised may again form sulphate salts, which might need to be neutralised before final destination in case of landfilling.</li>
              <li>Soils or waste with moisture &gt;10 % need to be dried prior to vitrification.</li>
              <li>Off-gas treatment should be studied for each project.</li>
              <li>High treatment cost.</li>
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
              <span className="text-sm text-gray-600">Typical destruction and removal efficiency for organics using GeoMelt is over </span>
              <span className="text-5xl font-bold text-red-500">99,99%</span>
            </div>
            
            <div className="mt-6">
              <span className="text-5xl font-bold text-cyan-500" style={{fontFamily: 'serif'}}>100 t/day</span>
              <span className="text-sm text-gray-600 ml-2">is the treatment rate using the in-cell batch option and </span>
              <span className="text-4xl font-bold text-gray-600">9,5 t</span>
              <span className="text-sm text-gray-600 ml-1">per batch with the container</span>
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
                      {person.email && <p className="text-blue-600 underline">{person.email}</p>}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <button 
            onClick={() => onNavigate && onNavigate(25)}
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

export default Page4GeoMelt;