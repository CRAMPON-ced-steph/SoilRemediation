import WorldMap from './WorldMap';

import IMAGES from "../imagesBase64";
function Page2Biopile({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'None' },
    { label: 'Type of process', value: 'Physical, Biological' },
    { label: 'Type of application', value: 'On site, Offsite' },
    { label: 'Target pollutants', value: 'BTEX, Light TPH' },
  ];

  const costReferences = {
    referenceQuantity: '1000 t',
    referenceCapex: '50 €',
    perUnit: '0.1 €/t',
    capexAssumptions: `Isolated platform with base liner (geomembrane)
Soil density: 1.6 t/m3, Volume: 625m3, H: 2.5m, Surface: 250m2 on the platform
10-20% of compost and nutrients
Mechanical engine, 2 operators per Biopile system implemented
If treatment duration is 6 months per batch
References based on internal projects developed in France.`,
    opexMin: '34 €/t',
    opexMax: '37 €/t',
    opexAssumptions: `3600 kWh/month: 0.10 €/kWh
Minimum OPEX: Basic system
15000 € divided by the duration of depreciation of material of 60 months: 250 €/month
Maximum OPEX: Basic system with supervision
30000 € divided by the duration of depreciation of material of 60 months: 500 €/month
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
      company: 'Veolia UK (United Kingdom)',
      people: [
        { name: 'Agnes Starnawska', phone: '+447917587575', email: 'agnes.starnawska@veolia.com' }
      ]
    },
    {
      company: 'REP Landfill (France)',
      people: [
        { name: 'XX', phone: '+33xxxxxxxxx', email: 'xxxxxxxxxxx@veolia.com' }
      ]
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-emerald-700 underline">Biopile</h1>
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
              <span className="text-gray-600">maximum 10000 ppm recommended for BTEX and 20000 ppm for Light TPH (for higher concentrations, blending with clean soil is necessary)</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Target media:</span>{' '}
              <span className="text-gray-600">Unsaturated soil (between 50-60% water content for the mixture)</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Type of soil:</span>{' '}
              <span className="text-gray-600">Most types of soils, but low permeability soils such as clay need to be mixed to support material/green waste to increase porosity</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Reference BUs:</span>{' '}
              <span className="text-gray-600">GRS Valtech, REP Landfill (France), Veolia UK (United Kingdom)</span>
            </p>
          </div>

          {/* Right - World Map */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-full max-w-lg">
              <WorldMap highlightedCountries={['UK', 'France']} />
            </div>
            <p className="text-sm text-gray-600 mt-2">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Biopile Diagram */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <img 
                src={IMAGES["p1Biopile.jpg"]} 
                alt="Biopile principle diagram" 
                className="w-full h-auto"
              />
              <p className="text-xs text-gray-500 mt-2">
                <span className="font-semibold">Biopile principle.</span> Source: <a href="https://drive.google.com/file/d/1QqJKXQ7WJU5zsgvXSbJMbwnoTGzTJuyF/view" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline hover:text-blue-800">Polluted Soil Treatment - State of the Art, 2013</a>
              </p>
            </div>

            {/* Description Text */}
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                Excavated soils are treated in piles of maximum 3m height and 6-10m width (to ensure a homogeneous aeration and temperature distribution in the mixture) on an isolated platform. They may be mixed with amendments such as compost and green waste to increase porosity and adjust the Carbon:Nitrogen ratio to 15.
              </p>
              <p>
                Aeration and humidification are necessary for bacterial growth distribution system by blowers or vacuum pumps (or using a truck to return the windrows). Moisture (50-60%), temperature (55-65°C), nutrients, oxygen (21%), and pH must be controlled to enhance the optimal biodegradation.
              </p>
              <p>
                The outgoing vapors may need to be captured and treated depending on the degree of VOC presence (by AC filters).
              </p>
              <p>
                Treatment lasts a few months according to pollutant concentration and soil type. To treat heavier TPH, the duration can be of up to 1 year. Pollutant removal rates are usually under 95%.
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
              <li>Relatively simple and cheap.</li>
              <li>Biopile design may be adapted to available space.</li>
              <li>The treatment duration can be adapted to pollutants concentration and type.</li>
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
              <li>Can't be used for very high concentrations or very complex pollutants.</li>
              <li>Large surface is needed for the soil piles.</li>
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
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-5xl font-bold text-cyan-500">25 000 m³</p>
              <p className="text-sm text-gray-600">
                is the estimated volume of polluted soil treated in 1 year at the Ivry-sur-Seine project (France)
              </p>
            </div>
            
            <div>
              <p className="text-4xl font-bold text-red-400" style={{fontFamily: 'serif'}}>100 000 t/year</p>
              <p className="text-sm text-gray-600 mb-2">
                is the estimated final treatment capacity at the Bouqueval project (France) with a
              </p>
              <p className="text-3xl font-bold text-cyan-500">20 000 m²</p>
              <p className="text-sm text-gray-600">final footprint over ten years of operation</p>
            </div>
          </div>
          
          <div className="mt-6">
            <p className="text-3xl font-bold text-emerald-500 inline">35 - 45 €/t </p>
            <span className="text-sm text-gray-600">is the gate fee at the BP Bouqueval project (France) vs </span>
            <span className="text-3xl font-bold text-emerald-500">48 €/t </span>
            <span className="text-sm text-gray-600">at Rainham Landfill (UK)</span>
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
          <p className="text-xs text-gray-400">Dernière mise à jour des données : 15/01/2026 11:23:41 | Règles de confidentialité</p>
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

export default Page2Biopile;