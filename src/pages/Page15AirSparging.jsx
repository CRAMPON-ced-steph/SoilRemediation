import WorldMap from './WorldMap';

// ==================== PAGE 15 - AIR SPARGING ====================
function Page15AirSparging({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'AS' },
    { label: 'Type of process', value: 'Physical, Biological, Chemical' },
    { label: 'Type of application', value: 'In-Situ' },
    { label: 'Target pollutants', value: 'Light TPH, HVOC, BTEX' },
    { label: 'Level of pollution', value: 'All levels of pollution' },
    { label: 'Target media', value: 'Saturated soil (in order to avoid air loss in preferential paths)' },
    { label: 'Type of soil', value: 'Preferably permeable soils (k > 10⁻³ cm/s)' },
    { label: 'Reference BUs', value: 'GRS Valtech (France), ApolloTech (Taiwan)' },
  ];

  const costReferences = {
    referenceQuantity: '1000 m³',
    referenceCapex: '21000 €',
    perUnit: '21 €/m³',
    capexAssumptions: `Traitment de 1000 m³: 5m profondeur x 200m². Contient 100m³ d'eau (porosité 10%).
Radius of influence of 5m, 70m² of influence surface per sparging well.
2000 Eur per well drilling + 2 people per week (= 10000 Eur)
+ 5000 Eur network and piping material cost`,
    opexMin: '75 €/m³',
    opexMax: '78 €/m³',
    opexAssumptions: `Basic system configuration, with supervision. Divided by the duration of depreciation of material of 60 months, considering personnel visits and data analysis + lab analysis.
Assumed duration: 12 months.`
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
        <h1 className="text-3xl font-bold text-gray-800 underline">Air Sparging</h1>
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
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                Injection of air directly into the saturated zone, which aerates the medium and volatilizes VOC compounds present in the soil.
              </p>
              <p>
                The oxygenation also has a secondary effect: it promotes the growth of aerobic bacteria which can degrade light organic pollutants like BTEX, or chlorinated solvents if methane is injected as an amendment.
              </p>
              <p>
                This technique is usually associated with a vapor extraction network.
              </p>
              <p>
                AS usually takes 6 to 18 months to be completed and pollutant removal is up to 95% (observed for BTEX).
              </p>
            </div>

            {/* Air Sparging Image */}
            <div className="flex flex-col items-center">
              <img 
                src="/Images/p15AirSparging.jpg" 
                alt="Air Sparging principle" 
                className="w-full max-w-md rounded-lg shadow-md"
              />
              <p className="text-sm text-gray-600 text-center mt-4">
                <span className="font-semibold">Air Sparging principle.</span> Source:{' '}
                <a 
                  href="https://link.springer.com/chapter/10.1007/978-1-4614-2239-6_8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  Semer, Adams, Reddy, 1998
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
              <li>Simple technique with low cost.</li>
              <li>May achieve target pollution levels quickly, if there is high volatility and low concentration of contaminants.</li>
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
              <li>Not applicable in confined aquifer (under pressure aquifer because of the presence of clayey soil).</li>
              <li>Ineffective on stratified/heterogeneous soils.</li>
              <li>Treatment of air is often necessary.</li>
              <li>Difficult to operate below 10m and to extract multicomponent phases.</li>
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
              <span className="text-5xl font-bold text-cyan-500">200</span>
              <span className="text-2xl font-bold text-gray-700 ml-2">AIR SPARGING WELLS</span>
              <span className="ml-2">were used by GRS Valtech at the Ivry-sur-Seine project (France) at a</span>
              <span className="text-3xl font-bold text-cyan-500 ml-2">10 m</span>
              <span className="ml-2">depth.</span>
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

export default Page15AirSparging;