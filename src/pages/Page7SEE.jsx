// ==================== PAGE 7 - IN-SITU STEAM ENHANCED EXTRACTION ====================
import WorldMap from './WorldMap';

function Page7SEE({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'ISTR, SEE' },
    { label: 'Type of process', value: 'Physical, Thermal' },
    { label: 'Type of application', value: 'In-Situ' },
    { label: 'Target pollutants', value: 'VOC, SVOC' },
    { label: 'Level of pollution', value: 'All levels of pollution' },
    { label: 'Target media', value: 'Saturated soil' },
    { label: 'Type of soil', value: 'Permeable soils (hydraulic conductivity >10⁻³ cm/s)' },
    { label: 'Reference BUs', value: 'Krüger (Denmark)' },
  ];

  const costReferences = {
    referenceQuantity: '1000 m³',
    referenceCapex: '0 €',
    perUnit: '0 €/m³',
    capexAssumptions: '#N/A',
    opexMin: '0 €',
    opexMax: '0 €/m³',
    opexAssumptions: '1000 ppm of Hydrocarbons'
  };

  const contacts = [
    {
      company: 'Krüger (Denmark)',
      people: [
        { name: 'Niels Ploug', phone: '+4520485963', email: 'nip@kruger.dk' }
      ]
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">In-Situ Steam Enhanced Extraction</h1>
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
              <WorldMap highlightedCountries={['Denmark']} />
            </div>
            <p className="text-sm text-gray-600 mt-2">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              Steam-enhanced Extraction is a thermal technology that relies on the pressurized injection of steam into the saturated subsoil zone to promote the displacement, vaporization, dissolution, destruction, and removal with the extracted water of the pollutants.
            </p>
            <p>
              SEE is highly suitable for coupling with TCH treatment sites where high flow velocities exist within a permeable formation (as a rule-of-thumb, SEE should be applied to formations where groundwater flow is greater than 0,3 m/day). Steam can deliver a greater quantity of heat compared to other ISTR techniques, and can be applied at multiple depth intervals per point (maximum 4 have been tested in the field so far).
            </p>
          </div>

          {/* SEE Image */}
          <div className="flex flex-col items-center mb-6">
            <img 
              src="/Images/p7SEE.jpg" 
              alt="SEE principle" 
              className="w-full max-w-2xl rounded-lg shadow-md"
            />
            <p className="text-sm text-gray-600 text-center mt-4">
              <span className="font-semibold">SEE principle.</span> Source:{' '}
              <a 
                href="http://www.terratherm.com/thermal/ser/index.htm"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                TerraTherm, 2015
              </a>
            </p>
          </div>

          {/* Description Text */}
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              With SEE, the deeper the injection interval, the more pressure available for the steam and thus the bigger the ROI (radius of influence) of each injection point, with a general pressure limit of 1 psi per foot to preserve the equipment and avoid fracturing/fissuring the soil.
            </p>
            <p>
              The injected steam volume represents approximately between 30-50% the volume of formation in the injection zone, meaning that the displacement power is substantial and thus hydraulic control must be ensured, with at least 2-2,5 times as much water was injected must be extracted.
            </p>
            <p>
              The SEE system is generally composed of a boiler/steam generator, impermeabilized surface, steam injection wells, temperature and monitoring probes, multiphase extraction wells and a vapor treatment sequence (condensator, liquid/gas separator, activated carbon filters) parallel to a water treatment line.
            </p>
            <p>
              Treatment duration is usually a few months to a year and pollutant removal rates are greater than 99%.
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
              <li>Excellent energy conversion and delivery.</li>
              <li>Various remediation pathways and actions.</li>
              <li>Can be used at great depths.</li>
              <li>Very powerful if used in combination with TCH.</li>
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
              <li>Injected water must be strictly treated to avoid equipment damage.</li>
              <li>Very good hydraulic control must be achieved over the permeable formation, demanding extensive characterization and testing.</li>
              <li>Not good for use in the vadose zone: steam may push the pollutant away from hydraulic control zone and to previously uncontaminated areas.</li>
              <li>The highest heating temperature can only reach boiling point of water, 100 degree C, which is not high enough to evaporate many organic compounds.</li>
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
          
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              SEE can deliver <span className="text-5xl font-bold text-red-500">50 to 100 times</span>
              <span className="ml-2">more thermal energy than other in situ techniques</span>
            </p>
            
            <p className="text-sm text-gray-600 mt-4">
              <span className="text-5xl font-bold text-red-500">300 - 500 kg/m³</span>
              <span className="ml-2">of steam are injected into the formation, heating and mobilizing pollutants</span>
            </p>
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
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-400">Dernière mise à jour des données : 15/01/2026 11:31:51 | Règles de confidentialité</p>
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

export default Page7SEE;