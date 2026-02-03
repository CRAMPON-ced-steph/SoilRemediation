import WorldMap from './WorldMap';

// ==================== PAGE 18 - ION-EXCHANGE RESIN ====================
function Page18IonExchangeResin({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'IX' },
    { label: 'Type of process', value: 'Physical, Chemical' },
    { label: 'Type of application', value: 'On site, Offsite' },
    { label: 'Target pollutants', value: 'Metals/Metalloids, VOC, SVOC, Light TPH, Heavy TPH, PFAs' },
    { label: 'Reference BUs', value: 'GRS Valtech (France), Apollotech (Taiwan)' },
  ];

  const costReferences = {
    referenceQuantity: '1000 m³',
    referenceCapex: '0 €',
    perUnit: '0 €/m³',
    capexAssumptions: '#N/A',
    opexMin: '0 €/m³',
    opexMax: '0 €/m³',
    opexAssumptions: ''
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
        <h1 className="text-3xl font-bold text-gray-800 underline">Ion-Exchange Resin</h1>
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
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Ion Exchange Resin Image */}
            <div className="flex flex-col items-center">
              <img 
                src="/Images/p18IX_resin.jpg" 
                alt="Ion exchange resin unit" 
                className="w-full max-w-md rounded-lg shadow-md"
              />
              <p className="text-sm text-gray-600 text-center mt-4">
                <span className="font-semibold">Ion exchange resin unit.</span> Source:{' '}
                <a 
                  href="https://clu-in.org/download/contaminantfocus/perchlorate/Perchlorate-ER-200542-FR.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  Clu-in, 2013
                </a>
              </p>
            </div>

            {/* Description Text */}
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                An ion-exchange resin or ion-exchange polymer is a resin or polymer that acts as a medium for ion exchange. It is an insoluble matrix (or support structure) normally in the form of small (0.5–1 mm diameter) microbeads, usually white or yellowish, fabricated from natural or synthetic organic, inorganic, or polymeric material that contain functional ionic groups.
              </p>
              <p>
                A typical ion exchange system consists of small resin beads that form a resin bed, which is usually two to six feet in diameter and one to six feet tall and contains millions of beads. The process generates a secondary waste stream in the form of a concentrated brine and spent exchange resins, both of which require subsequent treatment and disposal. The ion exchange process consists of at least three distinct steps:
              </p>
              <p>
                1. Adsorption or loading – Contaminated water is pumped through the system where exchange takes place. The rate of adsorption is dependent upon a number of factors such as resin selectivity, the concentration of the targeted contaminant ion in the water, the presence and concentration of competing ions, the flow rate, the size of the resin beads, and the diffusion characteristics of the ion within the porous structure of the beads.
              </p>
            </div>
          </div>
          
          {/* Additional steps description */}
          <div className="text-sm text-gray-600 space-y-3 mt-4">
            <p>
              2. Regeneration – A regenerant solution is used to displace the contaminant ions that are adsorbed on the exchange resin. Non-selective exchange resins require frequent regeneration for reuse, while selective resins typically require a more complex solution for regeneration.
            </p>
            <p>
              3. Rinse – To extend the life of the exchange resin and to ensure proper flow characteristics before the next adsorption cycle, the resins are rinsed to remove the last traces of the regenerant solution from the resin.
            </p>
            <p>
              This method is applicable to treat even NAPL (pure product), but higher concentrations speed up bead saturation.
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
              <li>Proven technology</li>
              <li>Fast reaction and simple operation</li>
              <li>Can be operated at high flow rates</li>
              <li>Good cost-benefit ratio</li>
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
              <li>High levels of suspended solids in wastewater may cause clogging of non-selective resins</li>
              <li>Waste brine from regeneration step requires treatment and disposal</li>
              <li>Spent non-selective resins require frequent replacement and disposal</li>
              <li>Competitive uptake by other anions may limit the effectiveness of non-selective exchange resins</li>
              <li>Effectiveness of treatment is strongly influenced by water chemistry of a site (e.g., the presence of competing anions and the pH of the water source)</li>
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
                  <td className="p-2 align-top text-gray-600">{costReferences.capexAssumptions}</td>
                  <td className="p-2 align-top">{costReferences.opexMin}</td>
                  <td className="p-2 align-top">{costReferences.opexMax}</td>
                  <td className="p-2 align-top text-gray-600">{costReferences.opexAssumptions || '-'}</td>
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
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <button 
            onClick={() => onNavigate && onNavigate(14)}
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

export default Page18IonExchangeResin;