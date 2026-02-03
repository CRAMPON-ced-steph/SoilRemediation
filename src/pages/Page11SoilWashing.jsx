import WorldMap from './WorldMap';


// ==================== PAGE 11 - SOIL WASHING ====================
function Page11SoilWashing({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'None' },
    { label: 'Type of process', value: 'Physical, Chemical' },
    { label: 'Type of application', value: 'In-Situ, On Site, Offsite' },
    { label: 'Target pollutants', value: 'Metals/Metalloids, Mercury, PCB, Light TPH, Heavy TPH, PAH, VOC, SVOC, HVOC, HSVOC, Dioxins/Furanes, Pesticides/Herbicides, Explosives/Pyrotechnicals' },
    { label: 'Level of pollution', value: 'All levels of pollution' },
    { label: 'Target media', value: 'Saturated and unsaturated soil' },
    { label: 'Type of soil', value: 'More applied to sandy soil (does not work very well for clayey soils)' },
    { label: 'Reference BUs', value: 'GRS Valtech (France), Veolia China (China), Apollotech (Taiwan)' },
  ];

  const costReferences = {
    referenceQuantity: '1000 t',
    referenceCapex: '923 €',
    perUnit: '0.9 €/t',
    capexAssumptions: `Capex 1.2M€ for washing machine
Tonnage: 20 t/hr (with 20% fine materials)
Operational hr: 6500hr/year
10 year depreciation`,
    opexMin: '20 €/t',
    opexMax: '60 €/t',
    opexAssumptions: `Minimum OPEX considers no post-treatment;
Maximum OPEX considers 20% fine material and post-treatment by stabilization at 200 €/t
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
        <h1 className="text-3xl font-bold text-gray-800 underline">Soil Washing</h1>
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
              <WorldMap highlightedCountries={['France', 'China', 'Taiwan']} />
            </div>
            <p className="text-sm text-gray-600 mt-2">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              Soil washing is based on the principle that some contaminants preferentially adsorb onto the fines fraction of soil. In a soil washing system the polluted soil is excavated, screened for coarse materials, mixed with water and inserted into a rotary washer, which will create a soil and water mix and perform the initial washing of the soil.
            </p>
            <p>
              Following this procedure, the soil+water mixture goes through further screening and passes by hydrocyclones for more intense washing and mixing, followed by a sedimentation step that promotes the separation of finer material.
            </p>
            <p>
              A maximum of fine particles of 20% (silt/clay particles of 0-63 μm) in the soil is recommended- due to the effect on the treatment time and sludge treatment/disposal costs.
            </p>
          </div>

          {/* Soil Washing Process Image */}
          <div className="flex flex-col items-center mb-6">
            <img 
              src="/Images/p11soilwashing.jpg" 
              alt="Soil washing process" 
              className="w-full max-w-2xl rounded-lg shadow-md"
            />
            <p className="text-sm text-gray-600 text-center mt-4">
              <span className="font-semibold">Soil washing process.</span> Source:{' '}
              <a 
                href="https://drive.google.com/file/d/18WtnfLwC6_l8TPf7oMmNyBNPwbY20sUM/view"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                Apollotech (An-Shun project), 2003
              </a>
            </p>
          </div>

          <div className="text-sm text-gray-600 space-y-3">
            <p>
              The separated solid fraction can then undergo a secondary treatment by chemical washing, where acids or specific chemical agents are added as washing solution and more washed soil is produced.
            </p>
            <p>
              The remaining liquid fractions containing suspended fine particles are put through filter presses or advanced sedimentation and thus wastewater and sludge cake are produced. The wastewater must undergo wastewater treatment while the sludge can be sent to treatments such as solidification, bioremediation, landfill or thermal desorption for more complex pollutants.
            </p>
            <p>
              The treatment capacity depends on type of soil and varies between 5t/hr for clayey soil to 35t/hr for sandy and more than 100t/hr for coarse gravel. For this technology, the post-treatment step of the washed fine material represents an important fraction of the final OPEX: depending of the final destination solution (landfilling, stabilization, incineration), costs may vary greatly.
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
              <li>Is a well-established and versatile technique that can be combined with other treatment technologies and adapted to specific pollutants if needed, such as mercury.</li>
              <li>Reduces the volume of pollution, producing clean (regulation-compliant) soil.</li>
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
              <li>May be less effective on soil types with too much fine material (silts and clays).</li>
              <li>Soil with high levels of organic matter in the soil may inhibit desorption to washing pollution due to strong polarity-induced adsorption.</li>
              <li>May require advanced treatment systems like Thermal Desorption for the output sludge fractions.</li>
              <li>Water consumption may be substantial and requires water treatment.</li>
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
            <div>
              <span className="text-4xl font-bold text-red-500">134 USD/t</span>
              <span className="text-2xl font-bold text-gray-500 ml-2">(113 €/t)</span>
              <span className="text-sm text-gray-600 ml-2">is the gate fee established by Apollotech at An Shun project's soil washing step (Taiwan)</span>
            </div>
            
            <div>
              <span className="text-5xl font-bold text-cyan-500">4 000 t/month</span>
              <span className="text-sm text-gray-600 ml-2">was the treatment rate at Apollotech's An Shun project (Taiwan) and</span>
            </div>
            
            <div>
              <span className="text-4xl font-bold text-orange-500">20 % of fine material</span>
              <span className="text-sm text-gray-600 ml-2">in the soil is considered as a limit for the techno-economical feasibility of soil washing</span>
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
                      <p className="text-gray-600">{person.phone}</p>
                      <p className="text-blue-600 underline">{person.email}</p>
                    </div>
                  </div>
                ))}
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

export default Page11SoilWashing;