// ==================== PAGE 6 - IN-SITU CHEMICAL OXIDATION ====================
import WorldMap from './WorldMap';

// ==================== PAGE 6 - IN-SITU CHEMICAL OXIDATION ====================
function Page6ISCO({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'ISCO, ChemOx' },
    { label: 'Type of process', value: 'Chemical' },
    { label: 'Type of application', value: 'In-Situ' },
    { label: 'Target pollutants', value: 'Light TPH, Heavy TPH, BTEX, VOC, PCB' },
    { label: 'Level of pollution', value: 'All levels of pollution' },
    { label: 'Target media', value: 'Saturated or unsaturated soil' },
    { label: 'Type of soil', value: 'More or less permeable soil, less applicable to tight soils' },
    { label: 'Reference BUs', value: 'GRS Valtech (France), Apollotech (Taiwan)' },
  ];

  const costReferences = {
    referenceQuantity: '1000 m³',
    referenceCapex: '16000 €',
    perUnit: '16 €/m³',
    capexAssumptions: `Treatment of 1000 m³: 5m depth x 200m² surface.
2 people for 3 days
200€/m for the direct injection
Injection events instead of injection wells, 10 events per year.`,
    opexMin: '44 €/m³',
    opexMax: '47 €/m³',
    opexAssumptions: `1 visit per month in one year
15000 € divided by the duration of depreciation of material of 60 months: 250 €/month
30000 € divided by the duration of depreciation
of material of 60 months: 500 €/month
5K€ per ton of chemical reagent
1000 ppm of Hydrocarbons
`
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
        <h1 className="text-3xl font-bold text-gray-800 underline">In-Situ Chemical Oxidation</h1>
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
              In Situ Chemical Oxidation (ISCO) relies on the injection of a chemical reagent in solution into the subsurface through permanent or temporary injection wells. The reagent solution destroys the target pollutant upon contact, usually through rapid (high kinetic velocity) reactions.
            </p>
          </div>

          {/* ISCO Image */}
          <div className="flex flex-col items-center mb-6">
            <img 
              src="/Images/p6ISCO.jpg" 
              alt="ISCO principle" 
              className="w-full max-w-2xl rounded-lg shadow-md"
            />
            <p className="text-sm text-gray-600 text-center mt-4">
              <span className="font-semibold">ISCO principle.</span> Source:{' '}
              <a 
                href="https://clu-in.org/download/Citizens/a_citizens_guide_to_in_situ_chemical_oxidation.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                Clu-in, 2012
              </a>
            </p>
          </div>

          {/* Description Text */}
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              ISCO remediation design usually depends on the pollutant's characteristics and degradability via certain oxidative (by ozone injection) or reductive (iron sulfide) reactions.
            </p>
            <p>
              With an ISCO system, the reagent solution must be available on site (or generated on site, in the case of ozone) at the moment of injection and the dosages are pre-determined by injection pilot tests. In most cases, a soil vapor extraction network, followed by vapor and water treatment lines, must be associated to the ISCO system, as well as a comprehensive groundwater monitoring network.
            </p>
            <p>
              Since ISCO is an aggressive technique if optimal delivery can be ensured, it is adequate for source zone treatment as well as plume zones. Treatment duration ranges from a few months to a year with repeated injection events. Pollutant removal rates are &gt;99% with successful reagent delivery.
            </p>
            <p>
              In order to tackle the issues related to amendment delivery, many injection methods have been devised, such as the <span className="text-blue-600 underline">ones tested and employed by Apollotech in Taiwan</span>.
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
              <li>Fast and aggressive technique, may achieve removal rates similar to thermal treatment at a fraction of the cost.</li>
              <li>Can be applied to unsaturated/source zones.</li>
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
              <li>Reactions or reagents themselves may offer health & safety risks (e.g. oxygen peroxide injection is very rapid and exothermic).</li>
              <li>Treatment success is highly dependant on adequate reagent delivery to the pollutant zone.</li>
              <li>Treatment sites may present "rebound" concentrations when heterogeneous formations are present due to reverse diffusion from clayey/tight matrixes.</li>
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
              <span className="text-4xl font-bold text-cyan-500" style={{fontFamily: 'serif'}}>XX %</span>
              <span className="ml-2">removal achieved by XXX at the XXX project (XXXX), by injecting </span>
              <span className="text-3xl font-bold text-gray-700">X m³</span>
              <span className="ml-1">of reagent along </span>
              <span className="text-3xl font-bold text-red-500">X months</span>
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
          <p className="text-xs text-gray-400">Dernière mise à jour des données : 15/01/2026 11:31:04 | Règles de confidentialité</p>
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

export default Page6ISCO;