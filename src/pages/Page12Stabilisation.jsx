import WorldMap from './WorldMap';

// ==================== PAGE 12 - STABILISATION / SOLIDIFICATION ====================
function Page12Stabilisation({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'None' },
    { label: 'Type of process', value: 'Physical, Chemical' },
    { label: 'Type of application', value: 'In-Situ, On Site, Offsite' },
    { label: 'Target pollutants', value: 'Metals/Metalloids, PCB, Pesticides/Herbicides' },
    { label: 'Level of pollution', value: 'All levels of pollution, less effective for high concentrations of organics' },
    { label: 'Target media', value: 'Saturated and unsaturated soil' },
    { label: 'Type of soil', value: 'All types of soil' },
    { label: 'Reference BUs', value: 'GRS Valtech (France)' },
  ];

  const costReferences = {
    referenceQuantity: '1000 t',
    referenceCapex: '',
    perUnit: '',
    capexAssumptions: '#N/A',
    opexMin: '0 €/t',
    opexMax: '0 €/t',
    opexAssumptions: '1000 ppm of Hydrocarbons'
  };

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
        <h1 className="text-3xl font-bold text-gray-800 underline">Stabilisation / Solidification</h1>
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
            <p className="text-sm text-gray-600 mt-2">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                Stabilisation/solidification (S/S) technologies employ additives/reagents to reduce pollutant mobility, improve waste handling characteristics, and/or detoxify hazardous constituents in contaminated soil. Chemical fixation is a related technology which achieves destruction of contaminants or reorders the molecular structure of chemical bonds to create new, non-hazardous compounds.
              </p>
              <p>
                This technique is also applicable in in-situ interventions with a different technological setup. By performing treatability tests, one can determine reagents required, per cent bulking to be expected, and leachability of the mass after treatment. Reagents generally used include ite cements, clinkers, magnesium hydroxides, plaster, fly ash, lime, silicates, kiln kust, specialty clays and various chemical additives or oxido-reduction agents.
              </p>
              <p>
                A stabilisation/solidification system starts with soil pre-treatment: pre-screening or calibration, magnetic separation, disaggregation unit or compactor, screening, sieving, conveyor belts for conveying materials into the tank with agitator. Other equipments are storage and reagent tanks, injection system and monitoring probes for key parameters (pressure, volumes, flow rates, temperatures, pH, etc.).
              </p>
              <p>
                For in situ applications, the soil is mixed using a vertical tower drilling rig with reagent injection. In case of volatile pollutants, a vapor capture and treatment system must be considered.
              </p>
            </div>

            {/* Stabilisation/Solidification Image */}
            <div className="flex flex-col items-center">
              <img 
                src="/Images/p12stabilisation_solidif.jpg" 
                alt="Stabilisation/Solidification scheme" 
                className="w-full max-w-md rounded-lg shadow-md"
              />
              <p className="text-sm text-gray-600 text-center mt-4">
                <span className="font-semibold">Stabilisation/Solidification scheme.</span> Source:{' '}
                <a 
                  href="http://www.selecdepol.fr/fiche-technique/solidification-stabilisation-sur-site-hors-site"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  BRGM, 2020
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
                  <th className="p-2 text-left">Reference quant... ▼</th>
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
                  <td className="p-2 align-top">{costReferences.referenceCapex || '-'}</td>
                  <td className="p-2 align-top">{costReferences.perUnit || '-'}</td>
                  <td className="p-2 align-top text-gray-600">{costReferences.capexAssumptions}</td>
                  <td className="p-2 align-top">{costReferences.opexMin}</td>
                  <td className="p-2 align-top">{costReferences.opexMax}</td>
                  <td className="p-2 align-top text-gray-600">{costReferences.opexAssumptions}</td>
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

export default Page12Stabilisation;