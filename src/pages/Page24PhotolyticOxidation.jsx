import WorldMap from './WorldMap';

// ==================== PAGE 24 - PHOTOLYTIC AND PHOTOCATALYTIC OXIDATION ====================
function Page24PhotolyticOxidation({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'PO, PCO' },
    { label: 'Type of process', value: 'Chemical' },
    { label: 'Type of application', value: 'On site' },
    { label: 'Target pollutants', value: 'VOC, BTEX, PAH, Light TPH' },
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
        <h1 className="text-2xl font-bold text-gray-800 underline">Photolytic and Photocatalytic Oxidation</h1>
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
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
            {/* Photocatalytic Oxidation Process Image */}
            <div className="flex flex-col items-center">
              <img 
                src="/Images/p24photocatalytic-oxidation.jpg" 
                alt="Photocatalytic oxidation process" 
                className="w-full max-w-md rounded-lg shadow-md"
              />
              <p className="text-sm text-gray-600 text-center mt-4">
                <span className="font-semibold">Photocatalytic oxidation process.</span> Source:{' '}
                <a 
                  href="https://www.hamiltonthorne.com/index.php/products/air-purification-systems/photocatalytic-oxidation-pco#:~:text=Photocatalytic%20Oxidation%20(PCO)%20is%20a,as%20small%20as%200.3%20microns"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  Zander/Hamilton Thorne, 2013
                </a>
              </p>
            </div>

            {/* Description Text */}
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                Photolytic technologies use UV light to ionize the VOC molecules in the vapor stream. The UV light provides energy to excite and break the molecular bond of the VOCs creating free radicals.
              </p>
              <p>
                Photocatalytic technologies are similar to photolytic technologies; however, UV light is used in the presence of a catalyst (usually titanium dioxide - TiO2). The reaction resulting from the contact between the UV light and the catalyst produces hydroxyl radicals that destroy the VOC. The use of the catalyst allows VOC destruction to occur nearly at room temperature.
              </p>
              <p>
                Both photolytic and photocatalytic destruction technologies use an ionization source of UV light or near-UV light (light having a wavelength of 150 to 350 nanometers) to ionize components of a vapor stream and form reactive free radicals. While not the most energetic, this range of wavelength is sufficient to excite most VOC from soil venting systems.
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-600">
            Photolytic and photocatalytic technologies are not recommended for halogenated VOC due to the possible formation of undesirable sub-products, but effectively treat a broad range of aromatic and aliphatic hydrocarbons, alcohols, ethers, ketones, and aldehydes, and work best on concentrated off-gas streams (1 to 3,000 ppmv of total VOC) at low flow rates.
          </p>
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
              <li>Generally does not produce waste products that require further treatment, when applied to non-halogenated VOCs;</li>
              <li>Require relatively little maintenance or replacement parts;</li>
              <li>Allows for continuous, unattended operation;</li>
              <li>Chemical additives are not required.</li>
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
              <li>Not applicable to very high flow rates;</li>
              <li>Hydrochloric acid or other undesirable subproducts may be formed from the treatment of halogenated VOC;</li>
              <li>Does not effectively destroy long-chain (greater than six carbon atoms) alkanes;</li>
              <li>High influent temperatures (above 65 °C) may reduce the efficiency of the UV lamps.</li>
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
              Photolytic/ Photocatalytic system remove in average 
              <span className="text-6xl font-bold text-orange-400 mx-2">95-99%</span>
              of total VOC in gas/vapor streams
            </p>
            
            <p className="text-sm text-gray-600 mt-4">
              This technology has been proven to efficiently treat VOC inlet concentrations from 
              <span className="text-5xl font-bold text-cyan-500 mx-2">1</span>
              to 
              <span className="text-5xl font-bold text-red-500 mx-2">3 000</span>
              <span className="text-2xl font-bold text-red-500">ppm</span>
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

export default Page24PhotolyticOxidation;