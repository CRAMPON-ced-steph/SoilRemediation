import WorldMap from './WorldMap';

// ==================== PAGE 21 - ACTIVATED CARBON (SOIL GAS) ====================
function Page21ActivatedCarbonSoilGas({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'GAC, PAC' },
    { label: 'Type of process', value: 'Physical, Chemical' },
    { label: 'Type of application', value: 'On site, Offsite' },
    { label: 'Target pollutants', value: 'VOC, BTEX, PAH, Light TPH, Heavy TPH, PCB, Dioxins' },
  ];

  const costReferences = [
    {
      referenceQuantity: '1.',
      referenceCapex: '',
      perUnit: '',
      capexAssumptions: '',
      opexMin: '',
      opexMax: '',
      opexAssumptions: ''
    },
    {
      referenceQuantity: '2. 1000 m³',
      referenceCapex: '0 €',
      perUnit: '0 €/m³',
      capexAssumptions: '',
      opexMin: '0 €/m³',
      opexMax: '0 €/m³',
      opexAssumptions: ''
    }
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
        <h1 className="text-3xl font-bold text-gray-800 underline">Activated Carbon</h1>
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
              <WorldMap highlightedCountries={['France', 'Belgium', 'Netherlands']} />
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
                Activated carbon (GAC in granular form, or PAC in powder form) is the most common adsorbent used to treat process/ground water or Soil Venting off-gas. GAC can treat a wide range of contaminants in dissolved or vapor phase, such as fuel oil, solvents, polychlorinated biphenyls (PCBs), dioxins, and other industrial chemicals, but is not very effective for treating VOCs with high polarity (such as alcohols and organic acids) or high vapor pressures (highly volatile compounds such as vinyl chloride, methyl tert-butyl ether [MTBE], and methylene chloride).
              </p>
              <p>
                In the process of adsorption by activated carbon, contaminated water or vapors are usually pumped through a column from the top down, but upward flow is possible. As the contaminated water or air flows through the carbon, the contaminants sorb to the outer and inner surfaces of the granules or particles, resulting in cleaner water or air exiting the container. Regular testing of exiting water or air is conducted to check contaminant levels, and if testing shows that some contaminants remain, the water or air may need to be treated again to meet the desired treatment levels.
              </p>
              <p>
                The efficiency of activated carbon for water may be up to 10 times less than for vapor, and PAC is generally used for water instead of GAC to increase surface area. The carbon will need to be replaced when it reaches saturation - the available surfaces on the granules are taken up by contaminants and additional contaminants can no longer sorb to them. The saturated media may be replaced with fresh carbon or "regenerated" to remove the sorbed contaminants.
              </p>
            </div>

            {/* Activated Carbon Image */}
            <div className="flex flex-col items-center">
              <img 
                src="/Images/p17GAC.jpg" 
                alt="Carbon adsorption principle" 
                className="w-full max-w-md rounded-lg shadow-md"
              />
              <p className="text-sm text-gray-600 text-center mt-4">
                <span className="font-semibold">Carbon adsorption principle.</span> Source:{' '}
                <a 
                  href="https://clu-in.org/download/Citizens/a_citizens_guide_to_activated_carbon_treatment.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  USEPA 2012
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
              <li>Safe and proven technology;</li>
              <li>Simple and easy to operate and maintain;</li>
              <li>Equally applicable to chlorinated and non-chlorinated VOC;</li>
              <li>Relatively low capital costs.</li>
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
              <li>Not cost-effective when used for very high concentrations (saturation is reached faster);</li>
              <li>Not very effective for high-polarity compounds;</li>
              <li>Efficiency when treating off-gases may be lowered by high humidity;</li>
              <li>Saturated media needs to be directed to be sent to regeneration, landfilling or incineration.</li>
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
              GAC systems may achieve 
              <span className="text-5xl font-bold text-red-500 mx-2">95-98%</span>
              removal rates for concentrations between 
              <span className="text-4xl font-bold text-cyan-500 mx-2">500</span>
              to 
              <span className="text-4xl font-bold text-red-500 mx-2">2000 ppm</span>
            </p>
            
            <p className="text-sm text-gray-600 mt-4">
              According to a USEPA (2006) survey, GAC system flow rates can range from 
              <span className="text-5xl font-bold text-cyan-500 mx-2">170</span>
              to 
              <span className="text-5xl font-bold text-cyan-600 mx-2">102 000</span>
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

export default Page21ActivatedCarbonSoilGas;