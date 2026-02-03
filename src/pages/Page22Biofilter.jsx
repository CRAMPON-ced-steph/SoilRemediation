import WorldMap from './WorldMap';

// ==================== PAGE 22 - BIOFILTER ====================
function Page22Biofilter({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: '-' },
    { label: 'Type of process', value: 'Biological' },
    { label: 'Type of application', value: 'On site, Offsite' },
    { label: 'Target pollutants', value: 'VOC, BTEX' },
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
        <h1 className="text-3xl font-bold text-gray-800 underline">Biofilter</h1>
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
          
          <p className="text-sm text-gray-600 mb-4">
            Biofiltration processes biologically degrade VOCs present in remediation off-gas streams using microorganisms located on a fixed media. Biofiltration is often used for odor treatment processes, but can be an efficient, low-cost technology for treating off-gases generated from Soil Venting systems especially when BTEX components are the contaminants of concern.
          </p>

          {/* Biofilter Image */}
          <div className="flex flex-col items-center mb-4">
            <img 
              src="/Images/p22Biofilter.jpg" 
              alt="Biofilter scheme" 
              className="w-full max-w-2xl rounded-lg shadow-md"
            />
            <p className="text-sm text-gray-600 text-center mt-4">
              <span className="font-semibold">Biofilter scheme.</span> Source:{' '}
              <a 
                href="https://clu-in.org/download/Citizens/a_citizens_guide_to_activated_carbon_treatment.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                USEPA 2006
              </a>
            </p>
          </div>

          <div className="text-sm text-gray-600 space-y-3">
            <p>
              Biofiltration occurs within a bed or vessel of biologically active filter material called the treatment cell". This filter material acts as a support matrix for the location and attachment of microorganisms that eventually form an aqueous biofilm. The biofilm resides in the moisture (water) layer, which coats the filter. As the contaminated vapor stream passes through the treatment cell, the filter does retains the organic contaminants so that the diffuse through the biofilm.
            </p>
            <p>
              The microorganisms within the biofilm obtain primary energy and carbon by oxidizing (consuming) the organic contaminants. The resultant end products are usually carbon dioxide and water, plus mineral salts if the off-gas stream contains molecules such as sulfur, nitrogen, and chloride. The efficiency of the system may fluctuate due to its sensitivity to parameter variation, and therefore it is recommended to add an activated carbon unit (PAC-GAC) after the biofilter to ensure effluent quality.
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
              <li>Biofiltration destroys the contaminant instead of transferring it to another media;</li>
              <li>Highly efficient for BTEX remediation;</li>
              <li>Relatively low capital and operations costs.</li>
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
              <li>Sensitive to variations in operating parameters such as moisture content, temperature, pH, and nutrient levels;</li>
              <li>Initial efficiency tends to be low, during microorganism adaptation period and biofilm formation;</li>
              <li>Less efficient for less soluble contaminants such as most chlorinated hydrocarbons.</li>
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
              Biofilters may achieve over 
              <span className="text-6xl font-bold text-red-500 mx-2">90%</span>
              removal for total concentrations up to 
              <span className="text-4xl font-bold text-green-500 ml-2">hundreds of ppm</span>
            </p>
            
            <p className="text-sm text-gray-600 mt-4">
              According to a USEPA (2006) survey, GAC system flow rates can range from 
              <span className="text-5xl font-bold text-cyan-500 mx-2">34</span>
              to 
              <span className="text-5xl font-bold text-green-500 mx-2">850</span>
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

export default Page22Biofilter;