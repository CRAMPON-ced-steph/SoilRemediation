import { useState } from 'react';

// ==================== PAGE 1 - COVER ====================
function Page1Cover() {
  const [pollutantGroup, setPollutantGroup] = useState('');
  const [pollutantConcentration, setPollutantConcentration] = useState('');

  const technologies = [
    { id: 1, name: 'Biopile', application: 'On Site, Offsite', process: 'Physical, Biological', expertise: 85 },
    { id: 2, name: 'Direct Thermal Desorption', application: 'On Site, Offsite', process: 'Thermal', expertise: 90 },
    { id: 3, name: 'GeoMelt / Vitrification', application: 'In-Situ, On Site, Offsite', process: 'Thermal', expertise: 95 },
    { id: 4, name: 'In-Situ Bioremediation', application: 'In-Situ', process: 'Biological', expertise: 70 },
    { id: 5, name: 'In-Situ Chemical Oxidation', application: 'In-Situ', process: 'Chemical', expertise: 60 },
    { id: 6, name: 'In-Situ Steam Enhanced Extraction', application: 'In-Situ', process: 'Physical, Thermal', expertise: 80 },
    { id: 7, name: 'In-Situ Thermal Conductive Heating', application: 'In-Situ, On Site, Offsite', process: 'Physical, Thermal', expertise: 75 },
    { id: 8, name: 'Indirect Thermal Desorption', application: 'On Site, Offsite', process: 'Thermal', expertise: 65 },
    { id: 9, name: 'Soil Venting', application: 'In-Situ', process: 'Physical', expertise: 95 },
    { id: 10, name: 'Soil washing', application: 'In-Situ, On Site, Offsite', process: 'Physical, Chemical', expertise: 70 },
    { id: 11, name: 'Stabilisation / Solidification', application: 'In-Situ, On Site, Offsite', process: 'Physical, Chemical', expertise: 85 },
  ];

  const opexData = [
    { name: 'Biopile', value: 36.72, color: 'bg-cyan-400' },
    { name: 'Direct Thermal Desorption', value: 80, color: 'bg-cyan-400' },
    { name: 'GeoMelt / Vitrification', value: 1000, color: 'bg-green-500' },
    { name: 'In-Situ Bioremediation', value: 59.52, color: 'bg-cyan-400' },
    { name: 'In-Situ Chemical Oxidation', value: 47, color: 'bg-cyan-400' },
    { name: 'In-Situ Steam Enhanced Extraction', value: 0, color: 'bg-cyan-400' },
    { name: 'In-Situ Thermal Conductive Heating', value: 604, color: 'bg-green-500' },
    { name: 'Indirect Thermal Desorption', value: 300, color: 'bg-green-500' },
    { name: 'Soil Venting', value: 58.32, color: 'bg-cyan-400' },
    { name: 'Soil washing', value: 60, color: 'bg-cyan-400' },
    { name: 'Stabilisation / Solidification', value: 0, color: 'bg-cyan-400' },
  ];

  const applicationTypes = [
    { id: 1, type: 'In-Situ', count: 4 },
    { id: 2, type: 'In-Situ, On Site, Offsite', count: 4 },
    { id: 3, type: 'On Site, Offsite', count: 3 },
  ];

  const maxOpex = Math.max(...opexData.map(d => d.value));

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs text-gray-500 mb-2">Business Support & Performance department, 2020</p>
            <h1 className="text-4xl font-bold text-emerald-600">Soil Remediation</h1>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xl text-gray-700">Handbook</span>
              <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
            <span className="text-xl font-bold text-gray-800">VEOLIA</span>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Objectives Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <h2 className="font-bold text-gray-800 mb-3">Two main objectives of this handbook are:</h2>
            <ul className="text-sm text-gray-700 space-y-2 mb-4">
              <li>• to skill up the technical and development remediation teams from different Business Units;</li>
              <li>• to guide and support the BUs of Veolia in the choice of remediation technologies for polluted soil and groundwater projects, considering the available Veolia capabilities and expertise.</li>
            </ul>
            <p className="text-sm text-gray-600 mb-4">
              All data expressed in this digital tool is sourced from the internal soil and ground water remediation database built by the soil remediation community. For further information on the use and application, please contact the Hazardous Waste segment @ BSP.
            </p>
            
            <h3 className="font-bold text-gray-800 mb-2">How to use the handbook:</h3>
            <div className="text-sm text-gray-600 space-y-3">
              <p><span className="font-semibold">1 -</span> For your remediation projects and in order to have an overview of Veolia technologies, choose the pollutant group of interest and the range of pollutant concentration. The handbook will propose you a list of applicable technologies: the description of each, advantages and inconveniences of each technology in terms of cost (OPEX), treatment duration and application to different types of soil.</p>
              <p><span className="font-semibold">2 -</span> If you wish to know more about the available technologies to treat process water from remediation projects and groundwater produced by Pump & Treat systems, click on the icon "Groundwater Treatment".</p>
              <p><span className="font-semibold">3 -</span> To know more about technologies to treat soil gas extracted by Soil Venting systems, click on the icon "Soil Gas Treatment".</p>
              <p><span className="font-semibold">4 -</span> To have a look into the current scenario for complex pollutants such as PFAS and Mercury, click on the icon "Technologies in Development".</p>
            </div>
            <p className="text-sm text-gray-600 mt-3">
              For information on Business Units in Veolia who act as references for the application of soil, groundwater and soil gas remediation technologies, access the <span className="text-blue-600 underline cursor-pointer">Soil Remediation Specialists page</span>.
            </p>
          </div>
          
          {/* World Map */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-full max-w-md">
              <svg viewBox="0 0 800 400" className="w-full">
                {/* Simplified world map with highlighted regions */}
                <rect fill="#f3f4f6" width="800" height="400" rx="8"/>
                {/* North America */}
                <path d="M120,80 L200,60 L250,100 L240,180 L180,200 L120,180 Z" fill="#3b82f6" opacity="0.8"/>
                {/* South America */}
                <path d="M180,220 L220,210 L240,280 L220,350 L180,340 L160,280 Z" fill="#3b82f6" opacity="0.8"/>
                {/* Europe */}
                <path d="M380,80 L440,70 L460,120 L440,150 L380,140 Z" fill="#3b82f6" opacity="0.8"/>
                {/* Africa */}
                <path d="M400,160 L460,150 L480,220 L460,300 L400,290 L380,220 Z" fill="#93c5fd" opacity="0.6"/>
                {/* Asia */}
                <path d="M500,60 L620,50 L680,120 L660,180 L580,200 L500,160 Z" fill="#3b82f6" opacity="0.8"/>
                {/* Australia */}
                <path d="M620,260 L700,250 L720,310 L680,340 L620,320 Z" fill="#3b82f6" opacity="0.8"/>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2">Global reference BU distribution</p>
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {/* Card 1 - Pollutant Selection */}
          <div className="bg-red-500 text-white p-4 rounded-lg">
            <h3 className="font-bold mb-1">1.</h3>
            <p className="text-sm font-semibold mb-3">Choose the pollutant group and level of pollution:</p>
            <select 
              value={pollutantGroup}
              onChange={(e) => setPollutantGroup(e.target.value)}
              className="w-full p-2 rounded text-gray-800 text-sm mb-2"
            >
              <option value="">Pollutant group</option>
              <option value="hydrocarbons">Hydrocarbons</option>
              <option value="heavy-metals">Heavy Metals</option>
              <option value="chlorinated">Chlorinated Solvents</option>
              <option value="pesticides">Pesticides</option>
            </select>
            <select 
              value={pollutantConcentration}
              onChange={(e) => setPollutantConcentration(e.target.value)}
              className="w-full p-2 rounded text-gray-800 text-sm mb-3"
            >
              <option value="">Pollutant concentration</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <p className="text-xs">
              Here, you can refine your search for Veolia's soil remediation technologies according to the target pollutant group and pollutant concentration for each group. The search results are displayed on the table below. To undo the filter, <span className="underline">unselect</span> the current option.
            </p>
          </div>

          {/* Card 2 - Groundwater */}
          <div className="bg-white border border-gray-200 p-4 rounded-lg text-center">
            <h3 className="font-bold text-gray-800 mb-2">2.</h3>
            <div className="bg-cyan-500 text-white py-2 px-4 rounded-t-lg">
              <span className="font-semibold">GROUNDWATER</span>
            </div>
            <div className="flex justify-center py-4">
              <svg className="w-16 h-16 text-cyan-500" viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="2"/>
                <path d="M20,40 Q32,20 44,40" fill="none" stroke="currentColor" strokeWidth="2"/>
                <path d="M24,44 Q32,28 40,44" fill="none" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
            <div className="bg-cyan-500 text-white py-2 px-4 rounded-b-lg">
              <span className="font-semibold">TREATMENT</span>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              Click on the icon above to view Veolia's technologies dedicated to ground/process water treatment
            </p>
          </div>

          {/* Card 3 - Soil Gas */}
          <div className="bg-white border border-gray-200 p-4 rounded-lg text-center">
            <h3 className="font-bold text-gray-800 mb-2">3.</h3>
            <div className="bg-teal-600 text-white py-2 px-4 rounded-t-lg">
              <span className="font-semibold">SOIL GAS</span>
            </div>
            <div className="flex justify-center py-4">
              <svg className="w-16 h-16 text-teal-600" viewBox="0 0 64 64">
                <path d="M16,48 Q20,32 24,48 Q28,32 32,48 Q36,32 40,48 Q44,32 48,48" fill="none" stroke="currentColor" strokeWidth="3"/>
                <path d="M20,40 L20,20 M32,40 L32,16 M44,40 L44,24" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
            <div className="bg-teal-600 text-white py-2 px-4 rounded-b-lg">
              <span className="font-semibold">TREATMENT</span>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              Click on the icon above to view Veolia's technologies dedicated to gas/vapor treatment
            </p>
          </div>

          {/* Card 4 - Technologies in Development */}
          <div className="bg-white border border-gray-200 p-4 rounded-lg text-center">
            <h3 className="font-bold text-gray-800 mb-2">4.</h3>
            <div className="flex justify-center py-4">
              <div className="relative">
                <div className="flex items-end gap-1">
                  <div className="w-6 h-10 bg-pink-400 rounded-full opacity-80"></div>
                  <div className="w-8 h-14 bg-orange-400 rounded-full opacity-80 flex items-center justify-center text-white text-xs font-bold">Hg</div>
                  <div className="w-6 h-8 bg-green-400 rounded-full opacity-80"></div>
                </div>
                <span className="absolute -top-2 right-0 text-xs bg-gray-800 text-white px-1 rounded">PFAS</span>
              </div>
            </div>
            <div className="bg-gray-100 py-2 px-4 rounded-lg">
              <span className="font-semibold text-gray-700 text-sm">Technologies in Development</span>
            </div>
            <p className="text-xs text-gray-600 mt-3">
              Click on the icon above to understand the state of the art of Veolia remediation technologies for complex and emerging pollutants
            </p>
          </div>
        </div>

        {/* Technologies Table */}
        <div className="mb-8">
          <p className="text-sm text-gray-600 mb-3">
            11 main Veolia technologies for soil remediation are presented below. Click on each technology to know more about it:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-700 text-white">
                  <th className="p-2 text-left w-8"></th>
                  <th className="p-2 text-left">Remediation technologies ▼</th>
                  <th className="p-2 text-left">Type of application</th>
                  <th className="p-2 text-left">Type of process</th>
                  <th className="p-2 text-left">Level of expertise in Veolia</th>
                </tr>
              </thead>
              <tbody>
                {technologies.map((tech) => (
                  <tr key={tech.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-2 text-gray-500">{tech.id}.</td>
                    <td className="p-2 text-blue-600 underline cursor-pointer">{tech.name}</td>
                    <td className="p-2 text-gray-600">{tech.application}</td>
                    <td className="p-2 text-gray-600">{tech.process}</td>
                    <td className="p-2">
                      <div className="w-full bg-gray-200 rounded-full h-4">
                        <div 
                          className="bg-green-500 h-4 rounded-full" 
                          style={{ width: `${tech.expertise}%` }}
                        ></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-end mt-2 text-sm text-gray-500">
            <span>1 - 11 / 11</span>
            <button className="ml-2 px-2 py-1 border rounded">‹</button>
            <button className="ml-1 px-2 py-1 border rounded">›</button>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* OPEX Bar Chart */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-4 h-4 bg-cyan-400"></div>
              <span className="text-sm text-gray-600">OPEX max</span>
            </div>
            <div className="space-y-2">
              {opexData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-xs text-gray-600 w-48 text-right truncate">{item.name}</span>
                  <div className="flex-1 bg-gray-100 h-5 rounded relative">
                    <div 
                      className={`${item.value > 200 ? 'bg-green-500' : 'bg-cyan-400'} h-5 rounded`}
                      style={{ width: `${(item.value / maxOpex) * 100}%` }}
                    ></div>
                    {item.value > 0 && (
                      <span className="absolute right-full mr-1 text-xs text-gray-600 top-0.5">
                        {item.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              *€/m³ for in situ technologies
            </p>
          </div>

          {/* Application Types */}
          <div>
            <table className="w-full text-sm mb-4">
              <thead>
                <tr className="bg-teal-600 text-white">
                  <th className="p-2 text-left w-8"></th>
                  <th className="p-2 text-left">Type of application</th>
                  <th className="p-2 text-right">Number of technologies ▼</th>
                </tr>
              </thead>
              <tbody>
                {applicationTypes.map((type) => (
                  <tr key={type.id} className="border-b border-gray-200">
                    <td className="p-2 text-gray-500">{type.id}.</td>
                    <td className="p-2 text-gray-600">{type.type}</td>
                    <td className="p-2 text-right text-gray-600">{type.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pie Chart */}
            <div className="flex items-center justify-center gap-4">
              <svg viewBox="0 0 100 100" className="w-40 h-40">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#3b82f6" strokeWidth="20" 
                  strokeDasharray="91.1 160" strokeDashoffset="0"/>
                <circle cx="50" cy="50" r="40" fill="none" stroke="#f97316" strokeWidth="20" 
                  strokeDasharray="91.1 160" strokeDashoffset="-91.1"/>
                <circle cx="50" cy="50" r="40" fill="none" stroke="#ec4899" strokeWidth="20" 
                  strokeDasharray="68.5 182.6" strokeDashoffset="-182.2"/>
                <text x="50" y="45" textAnchor="middle" className="text-xs" fill="#666">27,3%</text>
                <text x="50" y="60" textAnchor="middle" className="text-xs" fill="#666">36,4%</text>
              </svg>
              <div className="text-xs space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span>In-Situ</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span>In-Situ, On Site, Offsite</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
                  <span>On Site, Offsite</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600 text-center mt-2 font-semibold">
              Available technologies by type of application
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== PAGE 2 - BIOPILE ====================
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

          {/* Right - Europe Map */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-sm bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 300 250" className="w-full">
                {/* Simplified Europe map */}
                <rect fill="#f9fafb" width="300" height="250"/>
                {/* UK - highlighted */}
                <path d="M80,60 L100,55 L110,80 L105,110 L85,115 L75,90 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* France - highlighted */}
                <path d="M100,110 L140,100 L160,130 L150,170 L110,175 L95,140 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Other countries - gray */}
                <path d="M140,70 L180,65 L190,90 L170,100 L140,95 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/> {/* Belgium/Netherlands */}
                <path d="M160,90 L220,80 L240,120 L220,150 L170,140 L160,110 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/> {/* Germany */}
                <path d="M110,170 L150,165 L160,200 L130,220 L100,200 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/> {/* Spain */}
                <path d="M160,140 L200,135 L210,180 L180,200 L155,175 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/> {/* Italy */}
                
                {/* Labels */}
                <text x="70" y="50" className="text-xs fill-gray-700" fontSize="10">Veolia UK</text>
                <text x="85" y="145" className="text-xs fill-gray-700" fontSize="9">GRS Valtech</text>
                <text x="85" y="158" className="text-xs fill-gray-700" fontSize="9">REP Landfill</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Biopile Diagram */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <svg viewBox="0 0 400 300" className="w-full">
                {/* Background */}
                <rect fill="#f9fafb" width="400" height="300"/>
                
                {/* Clean air arrow */}
                <text x="20" y="30" fontSize="10" fill="#374151">clean air</text>
                <line x1="50" y1="35" x2="50" y2="80" stroke="#374151" strokeWidth="1" markerEnd="url(#arrow)"/>
                
                {/* Water + nutrients injection */}
                <text x="100" y="20" fontSize="10" fill="#374151">Water + nutrients</text>
                <text x="115" y="32" fontSize="10" fill="#374151">injection</text>
                <line x1="140" y1="35" x2="140" y2="80" stroke="#374151" strokeWidth="1"/>
                
                {/* Water + nutrients tank */}
                <rect x="280" y="10" width="80" height="50" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1"/>
                <text x="290" y="30" fontSize="9" fill="#374151">Water +</text>
                <text x="290" y="42" fontSize="9" fill="#374151">nutrients</text>
                
                {/* Air in arrow */}
                <text x="200" y="90" fontSize="10" fill="#374151">air in</text>
                <line x1="220" y1="95" x2="220" y2="140" stroke="#374151" strokeWidth="1"/>
                
                {/* Biopile mound */}
                <path d="M40,180 Q100,80 200,80 Q300,80 360,180 L360,200 L40,200 Z" fill="#8b5a2b" stroke="#6b4423" strokeWidth="2"/>
                
                {/* Dots pattern in soil */}
                {[...Array(20)].map((_, i) => (
                  <circle key={i} cx={80 + (i % 5) * 60} cy={130 + Math.floor(i / 5) * 20} r="3" fill="#a87c4f"/>
                ))}
                
                {/* Base platform */}
                <rect x="30" y="200" width="340" height="20" fill="#94a3b8" stroke="#64748b" strokeWidth="1"/>
                
                {/* Drainage system */}
                <rect x="30" y="220" width="340" height="30" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1"/>
                <line x1="50" y1="235" x2="350" y2="235" stroke="#64748b" strokeWidth="2" strokeDasharray="10,5"/>
                
                {/* Labels */}
                <text x="30" y="270" fontSize="9" fill="#374151">extraction fan</text>
                <rect x="30" y="275" width="60" height="15" fill="#64748b"/>
                
                <text x="120" y="270" fontSize="9" fill="#374151">waterproof</text>
                <text x="120" y="280" fontSize="9" fill="#374151">membrane</text>
                
                <text x="200" y="270" fontSize="9" fill="#374151">drainage</text>
                <text x="200" y="280" fontSize="9" fill="#374151">piping</text>
                
                <text x="280" y="270" fontSize="9" fill="#374151">recirculating</text>
                <text x="290" y="280" fontSize="9" fill="#374151">pump</text>
                
                {/* Biopile label */}
                <rect x="80" y="185" width="50" height="12" fill="white" stroke="#374151" strokeWidth="0.5"/>
                <text x="85" y="194" fontSize="9" fill="#374151">Biopile</text>
              </svg>
              <p className="text-xs text-gray-500 mt-2">
                <span className="font-semibold">Biopile principle.</span> Source: <span className="text-blue-600 underline">Polluted Soil Treatment - State of the Art, 2013</span>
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

// ==================== PAGE 3 - DIRECT THERMAL DESORPTION ====================
function Page3DirectThermalDesorption({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'TDU' },
    { label: 'Type of process', value: 'Thermal' },
    { label: 'Type of application', value: 'On site, Offsite' },
    { label: 'Target pollutants', value: 'Light TPH, Heavy TPH, VOC, PFAs, PCB, Mercury, Pesticides/Herbicides, Explosives/Pyrotechnicals' },
  ];

  const costReferences = {
    referenceQuantity: '1000 t',
    referenceCapex: '2137 €',
    perUnit: '2.1 €/t',
    capexAssumptions: `TDU machine with 15t/h capacity
6240 hr / year (not running during WE)
10 years operations
1Mt in 10 years of treatment capacity
References based on internal`,
    opexMin: '60 €/t',
    opexMax: '80 €/t',
    opexAssumptions: '1000 ppm of Hydrocarbons'
  };

  const contacts = [
    {
      company: 'GRS Valtech (France)',
      people: [
        { name: 'Matthieu Hirrien', phone: '+33 6 09 71 68 60', email: '' },
        { name: 'Christophe Bourdin', phone: '+33 6 22 13 55 60', email: '' }
      ]
    },
    {
      company: 'Veolia China (China)',
      people: [
        { name: 'Beini Xu', phone: '+86 126 01 61 24 60', email: '' },
        { name: 'Jing Xie', phone: '+86 10 5765 2700', email: '' }
      ]
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">Direct Thermal Desorption</h1>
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
              <span className="text-gray-600">Maximum hydrocarbon concentration up to 3-5% or 30000-50000 ppm due to explosion risk; 25000 ppm for halogenated compounds due to the formation of undesirable subproducts.</span>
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
              <span className="text-gray-600">GRS Valtech (France), Veolia China</span>
            </p>
          </div>

          {/* Right - World Map */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 200" className="w-full">
                <rect fill="#f9fafb" width="400" height="200"/>
                {/* World outline simplified */}
                {/* Europe/France */}
                <path d="M150,60 L170,55 L180,75 L175,95 L155,100 L145,80 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Africa */}
                <path d="M160,100 L190,95 L200,140 L180,170 L150,160 L145,120 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Asia/China */}
                <path d="M280,50 L340,45 L360,80 L350,110 L300,115 L270,90 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* North America */}
                <path d="M40,40 L100,35 L110,80 L80,110 L30,100 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* South America */}
                <path d="M70,120 L100,115 L110,160 L90,190 L60,180 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Australia */}
                <path d="M320,140 L360,135 L370,165 L350,180 L320,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Labels */}
                <text x="120" y="75" fontSize="8" fill="#374151">GRS Valtech</text>
                <text x="300" y="55" fontSize="8" fill="#374151">Veolia China</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              Polluted soil is first excavated then dried, crushed and screened as needed prior to being introduced into a rotary drum. The drum is directly heated by a flame source and water and contaminants in polluted soil are volatilized by heating the soil to moderately/high temperatures (600°C-800°C).
            </p>
            <p>
              Output gas and vapor are destroyed in an oxidizer. Pollutant concentration should not exceed 3-5% because of explosion risks - the concentration threshold depends on the type of explosives being treated. For Mercury remediation, higher concentrations can be treated with a complementary air treatment system.
            </p>
            <p>
              In continuous process, treatment rates can range from 2 to 30t/h. Effective operation rate through the year can reach 70-80%. Pollutant removal rates are between 95-99%.
            </p>
          </div>

          {/* Process Diagram */}
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <svg viewBox="0 0 800 400" className="w-full">
              {/* Gas Treatment Section */}
              <rect x="10" y="10" width="120" height="30" fill="#f97316" rx="4"/>
              <text x="20" y="30" fontSize="12" fill="white" fontWeight="bold">Gas Treatment</text>
              
              {/* Discharge note */}
              <rect x="520" y="5" width="150" height="35" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" rx="4"/>
              <text x="530" y="20" fontSize="8" fill="#92400e">Discharges in accordance with the</text>
              <text x="530" y="32" fontSize="8" fill="#92400e">decree dated 08/04/04 amended</text>
              
              {/* Gas treatment equipment */}
              {/* Cyclones/Oxiders */}
              <rect x="30" y="60" width="100" height="80" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="1" rx="4"/>
              <circle cx="60" cy="100" r="20" fill="#d1d5db" stroke="#9ca3af"/>
              <circle cx="100" cy="100" r="15" fill="#d1d5db" stroke="#9ca3af"/>
              <text x="35" y="155" fontSize="9" fill="#374151" textAnchor="start">Cyclones</text>
              <text x="35" y="165" fontSize="9" fill="#374151" textAnchor="start">Oxiders</text>
              <text x="35" y="175" fontSize="8" fill="#6b7280" textAnchor="start">(afterburner at 850°C</text>
              <text x="35" y="185" fontSize="8" fill="#6b7280" textAnchor="start">during at least 2 sec)</text>
              
              {/* Arrow */}
              <path d="M135 100 L165 100" stroke="#374151" strokeWidth="2" markerEnd="url(#arrowhead)"/>
              <polygon points="165,95 175,100 165,105" fill="#374151"/>
              
              {/* Thermal exchangers */}
              <rect x="180" y="60" width="100" height="80" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="1" rx="4"/>
              <rect x="195" y="75" width="70" height="50" fill="#d1d5db" stroke="#9ca3af"/>
              <line x1="200" y1="85" x2="260" y2="85" stroke="#9ca3af" strokeWidth="1"/>
              <line x1="200" y1="95" x2="260" y2="95" stroke="#9ca3af" strokeWidth="1"/>
              <line x1="200" y1="105" x2="260" y2="105" stroke="#9ca3af" strokeWidth="1"/>
              <line x1="200" y1="115" x2="260" y2="115" stroke="#9ca3af" strokeWidth="1"/>
              <text x="185" y="155" fontSize="9" fill="#374151" textAnchor="start">Thermal</text>
              <text x="185" y="165" fontSize="9" fill="#374151" textAnchor="start">exchangers</text>
              
              {/* Arrow */}
              <path d="M285 100 L315 100" stroke="#374151" strokeWidth="2"/>
              <polygon points="315,95 325,100 315,105" fill="#374151"/>
              
              {/* Baghouse */}
              <rect x="330" y="60" width="100" height="80" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="1" rx="4"/>
              <rect x="350" y="70" width="60" height="60" fill="#d1d5db" stroke="#9ca3af"/>
              <line x1="360" y1="70" x2="360" y2="130" stroke="#9ca3af" strokeWidth="1"/>
              <line x1="380" y1="70" x2="380" y2="130" stroke="#9ca3af" strokeWidth="1"/>
              <line x1="400" y1="70" x2="400" y2="130" stroke="#9ca3af" strokeWidth="1"/>
              <text x="355" y="155" fontSize="9" fill="#374151" textAnchor="start">Baghouse</text>
              
              {/* Arrow */}
              <path d="M435 100 L465 100" stroke="#374151" strokeWidth="2"/>
              <polygon points="465,95 475,100 465,105" fill="#374151"/>
              
              {/* Scrubber */}
              <rect x="480" y="60" width="100" height="80" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="1" rx="4"/>
              <ellipse cx="530" cy="100" rx="30" ry="35" fill="#d1d5db" stroke="#9ca3af"/>
              <text x="505" y="155" fontSize="9" fill="#374151" textAnchor="start">Scrubber</text>
              
              {/* Arrow */}
              <path d="M585 100 L615 100" stroke="#374151" strokeWidth="2"/>
              <polygon points="615,95 625,100 615,105" fill="#374151"/>
              
              {/* Activated carbon filter */}
              <rect x="630" y="60" width="100" height="80" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="1" rx="4"/>
              <rect x="650" y="75" width="60" height="50" fill="#d1d5db" stroke="#9ca3af"/>
              <text x="635" y="155" fontSize="9" fill="#374151" textAnchor="start">Activated</text>
              <text x="635" y="165" fontSize="9" fill="#374151" textAnchor="start">carbon filter</text>
              
              {/* Exhaust arrow */}
              <path d="M730 80 L760 50" stroke="#22c55e" strokeWidth="2"/>
              <polygon points="755,45 765,45 760,55" fill="#22c55e"/>
              
              {/* Dashed line connecting to soil treatment */}
              <line x1="80" y1="145" x2="80" y2="220" stroke="#374151" strokeWidth="2" strokeDasharray="8,4"/>
              
              {/* Soil Treatment Section */}
              <rect x="10" y="220" width="120" height="30" fill="#f97316" rx="4"/>
              <text x="20" y="240" fontSize="12" fill="white" fontWeight="bold">Soil Treatment</text>
              
              {/* Polluted Soil */}
              <ellipse cx="70" cy="320" rx="40" ry="25" fill="#8b5a2b"/>
              <ellipse cx="70" cy="310" rx="35" ry="15" fill="#a87c4f"/>
              <text x="45" y="360" fontSize="9" fill="#dc2626" fontWeight="bold">Polluted</text>
              <text x="55" y="372" fontSize="9" fill="#dc2626" fontWeight="bold">Soil</text>
              
              {/* Arrow */}
              <path d="M115 320 L145 320" stroke="#f97316" strokeWidth="3"/>
              <polygon points="145,315 155,320 145,325" fill="#f97316"/>
              
              {/* Feeder bin entrance / Screener */}
              <rect x="160" y="280" width="100" height="80" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="1" rx="4"/>
              <path d="M180,290 L240,290 L240,340 L180,350 Z" fill="#d1d5db" stroke="#9ca3af"/>
              <text x="165" y="375" fontSize="9" fill="#374151">Feeder bin entrance</text>
              <text x="185" y="387" fontSize="9" fill="#374151">Screener</text>
              
              {/* Arrow */}
              <path d="M265 320 L295 320" stroke="#f97316" strokeWidth="3"/>
              <polygon points="295,315 305,320 295,325" fill="#f97316"/>
              
              {/* Rotative dryer */}
              <rect x="310" y="280" width="140" height="80" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="1" rx="4"/>
              <ellipse cx="380" cy="320" rx="50" ry="25" fill="#6b7280" stroke="#4b5563"/>
              <ellipse cx="340" cy="320" rx="15" ry="20" fill="#4b5563"/>
              <ellipse cx="420" cy="320" rx="15" ry="20" fill="#4b5563"/>
              <text x="345" y="375" fontSize="9" fill="#374151">Rotative dryer</text>
              
              {/* Arrow */}
              <path d="M455 320 L485 320" stroke="#f97316" strokeWidth="3"/>
              <polygon points="485,315 495,320 485,325" fill="#f97316"/>
              
              {/* Conditioner */}
              <rect x="500" y="280" width="100" height="80" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="1" rx="4"/>
              <rect x="520" y="295" width="60" height="50" fill="#6b7280" stroke="#4b5563" rx="4"/>
              <circle cx="540" cy="320" r="8" fill="#4b5563"/>
              <circle cx="560" cy="320" r="8" fill="#4b5563"/>
              <text x="520" y="375" fontSize="9" fill="#374151">Conditioner</text>
              
              {/* Arrow */}
              <path d="M605 320 L635 320" stroke="#f97316" strokeWidth="3"/>
              <polygon points="635,315 645,320 635,325" fill="#f97316"/>
              
              {/* Treatment soil */}
              <ellipse cx="700" cy="320" rx="40" ry="25" fill="#d4a574"/>
              <ellipse cx="700" cy="310" rx="35" ry="15" fill="#e5c9a8"/>
              <text x="665" y="360" fontSize="9" fill="#16a34a" fontWeight="bold">Treatment</text>
              <text x="685" y="372" fontSize="9" fill="#16a34a" fontWeight="bold">soil</text>
            </svg>
            <p className="text-sm text-gray-600 text-center mt-2">
              <span className="font-semibold">Direct thermal desorption principle.</span> Source: <span className="text-blue-600 underline">GRS, 2017</span>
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
              <li>Can be applied On-Site with a mobile unit.</li>
              <li>The soil can be recovered after the process.</li>
              <li>It's a very robust technique and can be applied to almost any type of soil.</li>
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
              <li>The soil needs to be dried before if high in moisture.</li>
              <li>No oil recovery.</li>
              <li>Concentration of pollutant cannot exceed 3-5% due to explosion risk.</li>
              <li>High energy cost.</li>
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
          
          <div className="space-y-4">
            <div>
              <span className="text-5xl font-bold text-cyan-500" style={{fontFamily: 'serif'}}>80 - 100 €/t</span>
              <span className="text-sm text-gray-600 ml-2">is the gate fee for TDU treatment in the French market, vs</span>
            </div>
            
            <div className="pl-12">
              <span className="text-5xl font-bold text-orange-500" style={{fontFamily: 'serif'}}>150 - 200 €/t</span>
              <span className="text-sm text-gray-600 ml-2">in the Australian market</span>
            </div>
            
            <div className="mt-6">
              <span className="text-sm text-gray-600">GRS Valtech's TDU operating in France treats up to </span>
              <span className="text-5xl font-bold text-gray-400">20 t/h</span>
              <span className="text-sm text-gray-600">. In theory, a Tarmac TDU can treat up to </span>
              <span className="text-5xl font-bold text-gray-700">80 t/h</span>
              <span className="text-sm text-gray-600">.</span>
            </div>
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

// ==================== PAGE 4 - GEOMELT / VITRIFICATION ====================
function Page4GeoMelt({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'None' },
    { label: 'Type of process', value: 'Thermal' },
    { label: 'Type of application', value: 'On site, Offsite' },
    { label: 'Target pollutants', value: 'Radionuclides, Metals/Metalloids, PCB, Light TPH, Heavy TPH, PAH, VOC, SVOC, HVOC, HSVOC, Dioxins/Furanes, Pesticides/Herbicides, Explosives/Pyrotechnicals' },
  ];

  const costReferences = {
    referenceQuantity: '1000 t',
    referenceCapex: '2112500 €',
    perUnit: '2112.5 €/t',
    capexAssumptions: `Geomelt unit for low Sodium content wastes (<7%)
Dimension 5m X 5m X 5m
40 melts/y,
10t/melt`,
    opexMin: '1000 €/t',
    opexMax: '1000 €/t',
    opexAssumptions: '1000 ppm of Hydrocarbons'
  };

  const contacts = [
    {
      company: 'VNS',
      people: [
        { name: 'XXXXXX', phone: '', email: 'xxxxxx@vnsfs.com' }
      ]
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">GeoMelt / Vitrification</h1>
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
              <span className="text-gray-600">All levels of pollution, Sodium &lt;7% (higher Sodium levels are under development)</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Target media:</span>{' '}
              <span className="text-gray-600">Unsaturated soil / solid wastes</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Type of soil:</span>{' '}
              <span className="text-gray-600">All types</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Reference BUs:</span>{' '}
              <span className="text-gray-600">VNS (USA)</span>
            </p>
          </div>

          {/* Right - World Map - USA highlighted */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 200" className="w-full">
                <rect fill="#f9fafb" width="400" height="200"/>
                {/* North America / USA - highlighted */}
                <path d="M40,40 L140,30 L160,70 L150,110 L100,120 L40,100 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Canada */}
                <path d="M50,20 L150,10 L160,40 L140,30 L50,35 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Mexico */}
                <path d="M60,110 L100,120 L110,150 L80,160 L50,140 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* South America */}
                <path d="M100,160 L130,155 L140,190 L110,195 L90,185 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Europe */}
                <path d="M200,50 L240,45 L250,80 L230,95 L200,85 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Africa */}
                <path d="M210,100 L250,95 L260,150 L230,170 L200,155 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Asia */}
                <path d="M280,40 L360,35 L380,90 L350,110 L280,100 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Australia */}
                <path d="M330,140 L370,135 L380,165 L360,180 L330,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Label */}
                <text x="130" y="95" fontSize="10" fill="#374151">VNS</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              Contaminated soil or waste is encapsulated and subjected to very strong electric currents reaching melting point temperatures by joule-heating, thus vitrifying the silica content and either destroying, volatilizing or trapping the existing pollutants (in the case of heavy metals and radionuclides).
            </p>
            <p>
              The produced glass is inert and may reused in structural applications or landfilled. Residual emissions are treated by off-gas treatment system.
            </p>
          </div>

          {/* GeoMelt Images Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {/* ISV Image placeholder */}
            <div className="flex flex-col items-center">
              <div className="bg-gradient-to-b from-gray-700 to-gray-900 rounded-lg p-4 w-full h-48 flex items-center justify-center relative overflow-hidden">
                {/* Electrodes */}
                <div className="absolute top-0 left-1/4 w-1 h-20 bg-gray-400"></div>
                <div className="absolute top-0 left-1/2 w-1 h-24 bg-gray-400"></div>
                <div className="absolute top-0 left-3/4 w-1 h-20 bg-gray-400"></div>
                {/* Glow effect */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-32 h-16 bg-orange-500 opacity-60 blur-xl rounded-full"></div>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-8 bg-yellow-400 opacity-80 blur-md rounded-full"></div>
                {/* Ground */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-amber-800"></div>
              </div>
              <p className="text-sm text-cyan-600 font-semibold mt-2 italic">GeoMelt® In Situ Vitrification (ISV)</p>
            </div>
            
            {/* ICV Image placeholder */}
            <div className="flex flex-col items-center">
              <div className="bg-gradient-to-b from-sky-300 to-sky-500 rounded-lg p-4 w-full h-48 flex items-center justify-center relative overflow-hidden">
                {/* Container */}
                <div className="bg-gray-600 w-40 h-32 rounded relative">
                  {/* Electrodes */}
                  <div className="absolute -top-8 left-1/4 w-1 h-12 bg-gray-800"></div>
                  <div className="absolute -top-8 left-1/2 w-1 h-12 bg-gray-800"></div>
                  <div className="absolute -top-8 left-3/4 w-1 h-12 bg-gray-800"></div>
                  {/* Glow inside container */}
                  <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-28 h-12 bg-orange-500 opacity-70 blur-md rounded"></div>
                </div>
              </div>
              <p className="text-sm text-cyan-600 font-semibold mt-2 italic">GeoMelt® In-Container Vitrification (ICV)™</p>
            </div>
            
            {/* Process photo 1 */}
            <div className="bg-gray-800 rounded-lg h-48 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-orange-600 via-orange-500 to-gray-800 opacity-80"></div>
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-orange-400 to-transparent"></div>
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <div className="w-20 h-20 bg-orange-300 rounded-full blur-sm opacity-80"></div>
              </div>
              <span className="text-white text-xs z-10">Vitrification process</span>
            </div>
            
            {/* Process photo 2 - molten glass */}
            <div className="bg-gray-900 rounded-lg h-48 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0">
                <div className="absolute top-1/4 left-1/4 w-32 h-24 bg-orange-600 rounded-full blur-md opacity-90"></div>
                <div className="absolute top-1/3 left-1/3 w-24 h-16 bg-yellow-500 rounded-full blur-sm opacity-80"></div>
                <div className="absolute bottom-1/4 right-1/4 w-20 h-16 bg-red-600 rounded-full blur-md opacity-70"></div>
              </div>
              <span className="text-white text-xs z-10">Molten glass output</span>
            </div>
          </div>
          
          <p className="text-sm text-gray-600 text-center mb-6">
            <span className="font-semibold">GeoMelt vitrification principle.</span> Source: <span className="text-blue-600 underline">VNS, 2020</span>
          </p>

          <div className="text-sm text-gray-600 space-y-3">
            <p>
              The treatment is done in batches and may be performed in situ (subsurface planar vitrification), on site or offsite (in-container treatment or in-cell treatment). Graphite electrodes are used in the process, which are cheaper and expendable and they will remain in vitrified product. GeoMelt is a very fast batch technique (hour scale), with container capacities at 9,5 t and cell capacities at 100 t defining treatment rate.
            </p>
            <p>
              Pollutant removal rates are greater than 99% and &gt;99,99% for organics.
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
              <li>Very fast and robust technique, with extremely high removal/neutralisation rates.</li>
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
              <li>High electrical energy demand.</li>
              <li>Sulphur oxide which are captured and neutralised may again form sulphate salts, which might need to be neutralised before final destination in case of landfilling.</li>
              <li>Soils or waste with moisture &gt;10 % need to be dried prior to vitrification.</li>
              <li>Off-gas treatment should be studied for each project.</li>
              <li>High treatment cost.</li>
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
          
          <div className="space-y-4">
            <div>
              <span className="text-sm text-gray-600">Typical destruction and removal efficiency for organics using GeoMelt is over </span>
              <span className="text-5xl font-bold text-red-500">99,99%</span>
            </div>
            
            <div className="mt-6">
              <span className="text-5xl font-bold text-cyan-500" style={{fontFamily: 'serif'}}>100 t/day</span>
              <span className="text-sm text-gray-600 ml-2">is the treatment rate using the in-cell batch option and </span>
              <span className="text-4xl font-bold text-gray-600">9,5 t</span>
              <span className="text-sm text-gray-600 ml-1">per batch with the container</span>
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
                      {person.email && <p className="text-blue-600 underline">{person.email}</p>}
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

// ==================== PAGE 5 - IN-SITU BIOREMEDIATION ====================
function Page5InSituBioremediation({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'ISBR' },
    { label: 'Type of process', value: 'Biological' },
    { label: 'Type of application', value: 'In-Situ' },
    { label: 'Target pollutants', value: 'HVOC, BTEX, Light TPH' },
  ];

  const costReferences = {
    referenceQuantity: '1000 m³',
    referenceCapex: '10667 €',
    perUnit: '10.7 €/m³',
    capexAssumptions: `Treatment of 1000 m³: 5m depth x 200m² surface. Contains 100m³ of air because it's in in non-saturated zone (porosity 10%)
1 wells considered. Radius of influence of 8m, 283m³ of influence surface per sparging well
network and piping material cost (only one well)
2 people for 3 days
Drilling of one well`,
    opexMin: '57 €/m³',
    opexMax: '60 €/m³',
    opexAssumptions: `3600 kWh/month- 0,10 €/kWh
1 visit per week
15000 € divided by the duration of depreciation of material of 60 months: 250 €/month
30000 € divided by the duration of depreciation of material of 60 months: 500 €/month
100€ of amendment solution per month
Minimum OPEX: Basic system
Maximum OPEX: System with supervision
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
        <h1 className="text-3xl font-bold text-gray-800 underline">In-Situ Bioremediation</h1>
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
              <span className="text-gray-600">High concentrations could be toxic for bacteria, therefore ISBR techniques are more applicable to plume zone treatment (not source zones)</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Target media:</span>{' '}
              <span className="text-gray-600">Saturated soil</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Type of soil:</span>{' '}
              <span className="text-gray-600">Permeable to semi-permeable soils, due to injection limitations in less permeable formations</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Reference BUs:</span>{' '}
              <span className="text-gray-600">GRS Valtech (France), Apollotech (Taiwan)</span>
            </p>
          </div>

          {/* Right - World Map */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 200" className="w-full">
                <rect fill="#f9fafb" width="400" height="200"/>
                {/* Europe/France - highlighted */}
                <path d="M170,50 L195,45 L205,75 L195,95 L170,90 L162,70 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* UK */}
                <path d="M155,45 L170,42 L175,60 L168,70 L155,68 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Spain */}
                <path d="M155,90 L180,85 L185,115 L165,125 L150,115 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Germany/Central Europe */}
                <path d="M195,50 L230,45 L240,75 L225,90 L195,80 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Africa */}
                <path d="M180,120 L220,115 L235,165 L200,185 L165,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Asia */}
                <path d="M260,40 L340,35 L360,85 L340,110 L280,105 L260,75 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Taiwan - highlighted */}
                <ellipse cx="345" cy="95" rx="8" ry="12" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* North America */}
                <path d="M30,30 L100,25 L115,75 L90,100 L30,90 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* South America */}
                <path d="M70,110 L105,105 L115,160 L90,185 L60,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Australia */}
                <path d="M320,140 L365,135 L375,165 L355,180 L320,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Labels */}
                <text x="140" y="65" fontSize="9" fill="#374151">GRS Valtech</text>
                <text x="350" y="85" fontSize="9" fill="#374151">Apollotech</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              In Situ Bioremediation is a non-destructive technique based on the principles of Biostimulation (meaning the addition of limiting nutrients to support microbial growth) and Bioaugmentation (meaning the addition of living cells capable of degradation), with the first one being more widely applied.
            </p>
            <p>
              Once an amendment is injected into the saturated zone affected by a pollutant, the microbial population will grow and the strains that are able to metabolise the target pollutants will be favored.
            </p>
          </div>

          {/* ISBR Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 300" className="w-full">
                {/* Sky */}
                <rect fill="#e0f2fe" width="400" height="60"/>
                
                {/* Surface with buildings */}
                <rect x="20" y="50" width="40" height="30" fill="#64748b"/>
                <rect x="70" y="40" width="30" height="40" fill="#475569"/>
                
                {/* Injection system */}
                <rect x="130" y="30" width="8" height="50" fill="#78716c"/>
                <text x="115" y="25" fontSize="7" fill="#374151">Injection Solution</text>
                
                {/* Ground surface */}
                <rect fill="#a3e635" x="0" y="80" width="400" height="10"/>
                
                {/* Unsaturated zone */}
                <rect fill="#fef3c7" x="0" y="90" width="400" height="60"/>
                <text x="300" y="110" fontSize="8" fill="#92400e">Unsaturated Zone</text>
                
                {/* Water table line */}
                <line x1="0" y1="150" x2="400" y2="150" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="5,3"/>
                <text x="300" y="145" fontSize="7" fill="#0369a1">Water Table Line</text>
                
                {/* Saturated zone */}
                <rect fill="#bae6fd" x="0" y="150" width="400" height="100"/>
                
                {/* Contamination plume */}
                <ellipse cx="200" cy="200" rx="120" ry="50" fill="#fca5a5" opacity="0.6"/>
                <ellipse cx="180" cy="190" rx="80" ry="35" fill="#f87171" opacity="0.7"/>
                <text x="150" y="195" fontSize="8" fill="#991b1b">Contamination Plume</text>
                
                {/* Injection wells */}
                <rect x="132" y="80" width="4" height="140" fill="#78716c"/>
                <rect x="232" y="80" width="4" height="100" fill="#78716c"/>
                
                {/* Permeable zone layers */}
                <rect fill="#d1d5db" x="0" y="250" width="400" height="20"/>
                <text x="300" y="265" fontSize="8" fill="#374151">Permeable Zone</text>
                
                {/* Bedrock */}
                <rect fill="#78716c" x="0" y="270" width="400" height="30"/>
                <text x="320" y="290" fontSize="8" fill="#e5e7eb">Bedrock</text>
                
                {/* Flow arrows */}
                <path d="M140 180 Q160 170 180 180" stroke="#0369a1" strokeWidth="1" fill="none" markerEnd="url(#arrow)"/>
                <path d="M220 180 Q240 170 260 180" stroke="#0369a1" strokeWidth="1" fill="none"/>
              </svg>
              <p className="text-sm text-gray-600 text-center mt-2">
                <span className="font-semibold">ISBR principle.</span> Source: <span className="text-blue-600 underline">RGME, 2012</span>
              </p>
            </div>

            {/* Description Text */}
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                The metabolising conditions to be developed depend on the target pollutants: light hydrocarbons are usually degraded in aerobic conditions, while chlorinated solvents are mostly degraded in anaerobic conditions.
              </p>
              <p>
                These conditions define the electron acceptors to be monitored as key parameters for the bioremediation process.
              </p>
              <p>
                Bioremediation may take from months to several years, depending on contaminant distribution, media conditions and size of contamination. Pollutant removal rates are between 60-95% according to initial concentration and pollutant types.
              </p>
              <p>
                In order to tackle the issues related to amendment delivery, many injection methods have been devised, such as the <span className="text-blue-600 underline">ones tested and employed by Apollotech in Taiwan</span>.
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
              <li>Low cost.</li>
              <li>Effective for large contamination plumes.</li>
              <li>Proven and widely applied technique.</li>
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
              <li>Highly dependent on geotechnical heterogeneity conditions and amendments.</li>
              <li>Constant monitoring is needed to ensure desired conditions are maintained in the aquifer.</li>
              <li>Not applicable to very high concentrations, therefore not effective for source zone treatment.</li>
              <li>Long-term non-aggressive treatment.</li>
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
          <p className="text-xs text-gray-400">Dernière mise à jour des données : 15/01/2026 11:30:26 | Règles de confidentialité</p>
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
30000 € divided by the duration of depreciation`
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
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 200" className="w-full">
                <rect fill="#f9fafb" width="400" height="200"/>
                {/* Europe/France - highlighted */}
                <path d="M170,50 L195,45 L205,75 L195,95 L170,90 L162,70 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Other Europe */}
                <path d="M195,50 L230,45 L240,75 L225,90 L195,80 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Africa */}
                <path d="M180,120 L220,115 L235,165 L200,185 L165,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Asia */}
                <path d="M260,40 L340,35 L360,85 L340,110 L280,105 L260,75 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Taiwan - highlighted */}
                <ellipse cx="345" cy="95" rx="8" ry="12" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* North America */}
                <path d="M30,30 L100,25 L115,75 L90,100 L30,90 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* South America */}
                <path d="M70,110 L105,105 L115,160 L90,185 L60,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Australia */}
                <path d="M320,140 L365,135 L375,165 L355,180 L320,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Labels */}
                <text x="130" y="75" fontSize="9" fill="#374151">GRS Valtech</text>
                <text x="330" y="130" fontSize="9" fill="#374151">Apollotech</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference BUs</p>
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

          {/* ISCO Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-800 rounded-lg p-4 relative overflow-hidden">
              <svg viewBox="0 0 400 320" className="w-full">
                {/* Background - dark soil */}
                <rect fill="#1f2937" width="400" height="320"/>
                
                {/* Surface equipment */}
                {/* Pump */}
                <rect x="80" y="20" width="30" height="25" fill="#6b7280" rx="2"/>
                <text x="85" y="55" fontSize="8" fill="#e5e7eb">Pump</text>
                
                {/* Oxidant Tank */}
                <rect x="20" y="70" width="70" height="50" fill="#0891b2" rx="4"/>
                <text x="25" y="90" fontSize="8" fill="white">Oxidant Tank</text>
                
                {/* Piping */}
                <line x1="90" y1="45" x2="90" y2="70" stroke="#9ca3af" strokeWidth="3"/>
                <line x1="90" y1="70" x2="150" y2="70" stroke="#9ca3af" strokeWidth="3"/>
                <text x="120" y="65" fontSize="8" fill="#e5e7eb">Piping</text>
                
                {/* Groundwater Table */}
                <rect x="280" y="60" width="100" height="40" fill="#0ea5e9" rx="4"/>
                <text x="290" y="80" fontSize="8" fill="white">Groundwater</text>
                <text x="305" y="92" fontSize="8" fill="white">Table</text>
                
                {/* Ground layers */}
                <rect fill="#92400e" x="0" y="110" width="400" height="210"/>
                
                {/* Undissolved Contaminant - dark red blobs */}
                <ellipse cx="60" cy="160" rx="40" ry="20" fill="#7f1d1d"/>
                <ellipse cx="50" cy="180" rx="30" ry="15" fill="#991b1b"/>
                <text x="20" y="210" fontSize="8" fill="#fca5a5">Undissolved</text>
                <text x="20" y="220" fontSize="8" fill="#fca5a5">Contaminant</text>
                
                {/* Dissolved Contaminant - pink plume */}
                <ellipse cx="100" cy="260" rx="80" ry="40" fill="#fb7185" opacity="0.7"/>
                <ellipse cx="80" cy="250" rx="50" ry="25" fill="#f43f5e" opacity="0.8"/>
                <text x="20" y="270" fontSize="8" fill="#fda4af">Dissolved</text>
                <text x="20" y="280" fontSize="8" fill="#fda4af">Contaminant</text>
                <text x="20" y="290" fontSize="8" fill="#fda4af">(pink)</text>
                
                {/* Oxidant spread - blue */}
                <ellipse cx="200" cy="220" rx="60" ry="50" fill="#0ea5e9" opacity="0.5"/>
                <ellipse cx="200" cy="210" rx="40" ry="35" fill="#06b6d4" opacity="0.6"/>
                <text x="175" y="250" fontSize="8" fill="#67e8f9">Oxidant</text>
                <text x="180" y="260" fontSize="8" fill="#67e8f9">(blue)</text>
                
                {/* Injection Well */}
                <rect x="145" y="100" width="8" height="180" fill="#78716c"/>
                <text x="120" y="295" fontSize="8" fill="#e5e7eb">Injection Well</text>
                
                {/* Monitoring Wells */}
                <rect x="280" y="130" width="5" height="120" fill="#78716c"/>
                <rect x="320" y="130" width="5" height="100" fill="#78716c"/>
                <text x="270" y="265" fontSize="8" fill="#e5e7eb">Monitoring</text>
                <text x="280" y="275" fontSize="8" fill="#e5e7eb">Wells</text>
                
                {/* Flow arrows */}
                <path d="M160 200 L180 210" stroke="#67e8f9" strokeWidth="2" fill="none"/>
                <path d="M160 230 L180 225" stroke="#67e8f9" strokeWidth="2" fill="none"/>
                <polygon points="180,207 188,210 180,213" fill="#67e8f9"/>
                <polygon points="180,222 188,225 180,228" fill="#67e8f9"/>
              </svg>
              <p className="text-sm text-gray-300 text-center mt-2">
                <span className="font-semibold">ISCO principle.</span> Source: <span className="text-blue-400 underline">Clu-in, 2012</span>
              </p>
            </div>

            {/* Description Text */}
            <div className="text-sm text-gray-600 space-y-3">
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

// ==================== PAGE 7 - IN-SITU STEAM ENHANCED EXTRACTION ====================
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

          {/* Right - Europe Map with Denmark highlighted */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 200" className="w-full">
                <rect fill="#f9fafb" width="400" height="200"/>
                {/* Europe outline */}
                {/* UK */}
                <path d="M120,60 L140,55 L148,80 L140,95 L120,90 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* France */}
                <path d="M140,90 L170,85 L180,120 L165,140 L135,130 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Spain */}
                <path d="M110,130 L150,125 L160,160 L130,175 L100,160 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Germany */}
                <path d="M170,70 L210,65 L220,100 L200,115 L170,105 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Denmark - highlighted */}
                <path d="M175,50 L195,45 L200,65 L185,75 L170,65 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Scandinavia */}
                <path d="M200,20 L240,15 L260,60 L240,80 L210,70 L200,40 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Poland/Eastern Europe */}
                <path d="M220,70 L270,65 L280,110 L250,120 L220,110 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Italy */}
                <path d="M180,120 L200,115 L210,160 L195,175 L175,155 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Russia/East */}
                <path d="M280,40 L380,30 L390,100 L340,120 L280,100 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Label */}
                <text x="145" y="55" fontSize="9" fill="#374151">Krüger</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference BUs</p>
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

          {/* SEE Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 450 350" className="w-full">
                {/* Background */}
                <rect fill="#f0fdf4" width="450" height="350"/>
                
                {/* Steam Generator */}
                <rect x="20" y="40" width="80" height="50" fill="#ef4444" rx="4"/>
                <text x="30" y="60" fontSize="8" fill="white">Steam Generator</text>
                
                {/* Vapor Treatment to Atmosphere */}
                <rect x="340" y="20" width="80" height="40" fill="#06b6d4" rx="4"/>
                <text x="350" y="35" fontSize="7" fill="white">Vapor Treatment</text>
                <text x="355" y="47" fontSize="7" fill="white">to Atmosphere</text>
                <path d="M380 60 L380 75" stroke="#06b6d4" strokeWidth="2"/>
                <text x="360" y="15" fontSize="7" fill="#374151">Treated</text>
                <text x="355" y="23" fontSize="7" fill="#374151">Vapors to</text>
                
                {/* Knockout Pot */}
                <ellipse cx="200" cy="60" rx="30" ry="20" fill="#9ca3af"/>
                <text x="180" y="63" fontSize="7" fill="white">Knockout Pot</text>
                
                {/* Blower */}
                <rect x="270" y="50" width="40" height="25" fill="#6b7280" rx="4"/>
                <text x="278" y="67" fontSize="7" fill="white">Blower</text>
                
                {/* Heat Exchanger */}
                <rect x="180" y="100" width="60" height="30" fill="#f97316" rx="4"/>
                <text x="185" y="115" fontSize="7" fill="white">Heat Exchanger</text>
                
                {/* Water Treatment */}
                <rect x="350" y="90" width="70" height="35" fill="#0ea5e9" rx="4"/>
                <text x="360" y="107" fontSize="7" fill="white">Water Treatment</text>
                
                {/* Pump */}
                <ellipse cx="280" cy="130" rx="20" ry="15" fill="#6b7280"/>
                <text x="270" y="133" fontSize="7" fill="white">Pump</text>
                
                {/* Discharge */}
                <rect x="350" y="140" width="50" height="25" fill="#22c55e" rx="4"/>
                <text x="358" y="157" fontSize="7" fill="white">Discharge</text>
                
                {/* Dual Phase Extraction Well */}
                <rect x="60" y="100" width="50" height="35" fill="#475569" rx="4"/>
                <text x="65" y="113" fontSize="6" fill="white">Dual Phase</text>
                <text x="65" y="122" fontSize="6" fill="white">Extraction Well</text>
                
                {/* Ground surface */}
                <rect fill="#84cc16" x="0" y="180" width="450" height="8"/>
                
                {/* Subsurface */}
                <rect fill="#a3a3a3" x="0" y="188" width="450" height="162"/>
                
                {/* Treatment Area - circular */}
                <ellipse cx="225" cy="280" rx="120" ry="60" fill="#22c55e" opacity="0.4" stroke="#16a34a" strokeWidth="2"/>
                <text x="180" y="310" fontSize="8" fill="#166534">Treatment Area</text>
                <text x="195" y="322" fontSize="8" fill="#166534">Foot-Print</text>
                
                {/* Wells */}
                {/* Steam Injection Well */}
                <rect x="220" y="188" width="6" height="100" fill="#374151"/>
                <text x="195" y="220" fontSize="6" fill="#e5e7eb">Steam</text>
                <text x="185" y="228" fontSize="6" fill="#e5e7eb">Injection Well</text>
                
                {/* Extraction wells */}
                <rect x="140" y="188" width="4" height="80" fill="#374151"/>
                <rect x="310" y="188" width="4" height="80" fill="#374151"/>
                
                {/* Monitoring wells */}
                <rect x="100" y="188" width="3" height="60" fill="#374151"/>
                <rect x="350" y="188" width="3" height="60" fill="#374151"/>
                
                {/* Vapor Cap */}
                <rect x="20" y="160" width="60" height="20" fill="#94a3b8" rx="2"/>
                <text x="30" y="173" fontSize="6" fill="#1e293b">Vapor Cap</text>
                
                {/* Temperature and Pressure Monitoring Holes */}
                <rect x="20" y="200" width="60" height="25" fill="#475569" rx="2"/>
                <text x="23" y="210" fontSize="5" fill="white">Temperature and Pressure</text>
                <text x="28" y="218" fontSize="5" fill="white">Monitoring Holes</text>
                
                {/* Example Process System label */}
                <rect x="300" y="170" width="80" height="15" fill="#fef3c7" stroke="#f59e0b" rx="2"/>
                <text x="305" y="180" fontSize="6" fill="#92400e">Example Process System</text>
                
                {/* Connection lines */}
                <line x1="100" y1="65" x2="170" y2="60" stroke="#ef4444" strokeWidth="2"/>
                <line x1="230" y1="60" x2="270" y2="55" stroke="#6b7280" strokeWidth="2"/>
                <line x1="310" y1="60" x2="340" y2="40" stroke="#6b7280" strokeWidth="2"/>
                <line x1="200" y1="80" x2="200" y2="100" stroke="#f97316" strokeWidth="2"/>
                <line x1="240" y1="115" x2="260" y2="125" stroke="#6b7280" strokeWidth="2"/>
                <line x1="300" y1="130" x2="350" y2="110" stroke="#0ea5e9" strokeWidth="2"/>
              </svg>
              <p className="text-sm text-gray-600 text-center mt-2">
                <span className="font-semibold">SEE principle.</span> Source: <span className="text-blue-600 underline">TerraTherm, 2015</span>
              </p>
            </div>

            {/* Description Text */}
            <div className="text-sm text-gray-600 space-y-3">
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

// ==================== PAGE 8 - INDIRECT THERMAL DESORPTION ====================
function Page8ITDU({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'ITDU' },
    { label: 'Type of process', value: 'Thermal' },
    { label: 'Type of application', value: 'On Site, Offsite' },
    { label: 'Target pollutants', value: 'Light TPH, Heavy TPH, VOC, PFAs, PCB, Mercury, Pesticides/Herbicides, Explosives/Pyrotechnicals' },
    { label: 'Level of pollution', value: 'High concentrations (10-40% HC in soil)' },
    { label: 'Target media', value: 'Saturated soil' },
  ];

  const costReferences = {
    referenceQuantity: '1000 m³',
    referenceCapex: '11447 €',
    perUnit: '11.4 €/t',
    capexAssumptions: `Econ ITDU machine with 7t/h capacity
6240 hr / year (not running during WE)
10 years operations
400kt in 10 years of treatment capacity
Considering total treatment capacity along 10 years operation
Excluding civil engineering and mob/demob costs`,
    opexMin: '200 €/t',
    opexMax: '300 €/t',
    opexAssumptions: `References: ApolloTech (Taiwan) and Veolia Australia.
1000 ppm of Hydrocarbons`
  };

  const contacts = [
    {
      company: 'Brooklyn Unit, VANZ (Australia)',
      people: [
        { name: 'Aaron Schultz', phone: '', email: 'aaron.schultz@veolia.com' },
        { name: 'Campbell Childs', phone: '+61 419 134 785', email: 'campbell.childs@veolia.com' }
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
        <h1 className="text-3xl font-bold text-gray-800 underline">Indirect Thermal Desorption</h1>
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
              <span className="font-semibold text-gray-800">Type of soil:</span>{' '}
              <span className="text-gray-600">Wet soil (40-50% moisture), sludge or filter cake. The moisture content of the input should be adjusted for dry soils to make the input "pumpable" into the drum.</span>
            </p>
            <p>
              <span className="font-semibold text-gray-800">Reference BUs:</span>{' '}
              <span className="text-gray-600">Brooklyn Unit (VANZ, Australia), Veolia China, Apollotech (Taiwan)</span>
            </p>
          </div>

          {/* Right - World Map - Australia, China, Taiwan highlighted */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 200" className="w-full">
                <rect fill="#f9fafb" width="400" height="200"/>
                {/* Europe */}
                <path d="M150,40 L190,35 L200,70 L185,85 L150,75 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Africa */}
                <path d="M160,90 L200,85 L215,140 L185,160 L150,145 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Asia/China - highlighted */}
                <path d="M250,30 L330,25 L350,75 L330,100 L270,95 L250,65 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Taiwan - highlighted */}
                <ellipse cx="345" cy="85" rx="8" ry="12" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* India */}
                <path d="M260,80 L285,75 L295,120 L275,135 L255,115 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* North America */}
                <path d="M20,25 L90,20 L105,65 L80,90 L20,80 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* South America */}
                <path d="M60,100 L95,95 L105,150 L80,175 L50,160 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Australia - highlighted */}
                <path d="M310,130 L365,125 L380,160 L355,180 L310,170 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                
                {/* Labels */}
                <text x="270" y="55" fontSize="9" fill="#1e3a8a">Veolia China</text>
                <text x="345" y="105" fontSize="8" fill="#1e3a8a">Apollotech</text>
                <text x="320" y="155" fontSize="9" fill="#1e3a8a">VANZ</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              Indirect thermal desorption uses indirect heating (double shell drum) for desorption of pollutants in wet soil, sludges or filter cake. The process is done in batches or in continuity (with input introduction at every 8 hours approx in for eg. Brooklyn unit). It differs from the direct thermal desorption by the higher moisture and organic concentration in input material, the lower temperatures applied and the possibility to recover and reuse the volatilized contaminants after condensation.
            </p>
          </div>

          {/* ITDU Process Flow Diagram */}
          <div className="bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg p-6 mb-6">
            <svg viewBox="0 0 700 380" className="w-full">
              {/* Background elements */}
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#9ca3af"/>
                </marker>
                <marker id="arrowhead-blue" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa"/>
                </marker>
              </defs>
              
              {/* Contaminated Solids input */}
              <path d="M30,280 Q50,250 70,280 L80,320 L20,320 Z" fill="#8b5a2b"/>
              <text x="20" y="345" fontSize="10" fill="#fbbf24">Contaminated</text>
              <text x="35" y="358" fontSize="10" fill="#fbbf24">Solids</text>
              
              {/* Arrow to dryer */}
              <path d="M85 300 L130 280" stroke="#f97316" strokeWidth="3" markerEnd="url(#arrowhead)"/>
              
              {/* Triple-Shell Dryer - main unit */}
              <ellipse cx="280" cy="260" rx="140" ry="70" fill="#475569" stroke="#64748b" strokeWidth="2"/>
              <ellipse cx="280" cy="260" rx="110" ry="55" fill="#374151" stroke="#4b5563" strokeWidth="1"/>
              <text x="200" y="265" fontSize="14" fill="white" fontWeight="bold">Triple-Shell Dryer</text>
              
              {/* Flames underneath */}
              {[200, 240, 280, 320, 360].map((x, i) => (
                <path key={i} d={`M${x},330 Q${x+5},315 ${x+10},330 Q${x+15},310 ${x+20},330`} fill="#f97316"/>
              ))}
              
              {/* Inert Gas input */}
              <rect x="60" y="180" width="70" height="35" fill="#22c55e" rx="4"/>
              <text x="75" y="202" fontSize="10" fill="white">Inert Gas</text>
              <path d="M130 200 L150 230" stroke="#22c55e" strokeWidth="2" markerEnd="url(#arrowhead)"/>
              
              {/* Non-Contact Flue Gas */}
              <ellipse cx="280" cy="150" rx="60" ry="25" fill="#6b7280" stroke="#9ca3af"/>
              <text x="225" y="145" fontSize="9" fill="white">Non-Contact</text>
              <text x="235" y="158" fontSize="9" fill="white">Flue Gas</text>
              
              {/* Vapor output arrow */}
              <path d="M420 220 L470 190" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead-blue)"/>
              <text x="430" y="195" fontSize="10" fill="#93c5fd">Vapor</text>
              
              {/* GAC */}
              <rect x="480" y="160" width="50" height="35" fill="#0ea5e9" rx="4"/>
              <text x="492" y="182" fontSize="10" fill="white">GAC</text>
              
              {/* Arrow to HEPA */}
              <path d="M530 177 L555 177" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead-blue)"/>
              
              {/* HEPA Filter */}
              <rect x="560" y="160" width="50" height="35" fill="#0891b2" rx="4"/>
              <text x="568" y="175" fontSize="9" fill="white">HEPA</text>
              <text x="572" y="187" fontSize="9" fill="white">Filter</text>
              
              {/* Arrow to Clean Process Vent */}
              <path d="M610 177 L635 177" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead-blue)"/>
              
              {/* Clean Process Vent */}
              <rect x="640" y="155" width="55" height="45" fill="#22c55e" rx="4"/>
              <text x="648" y="173" fontSize="8" fill="white">Clean</text>
              <text x="648" y="183" fontSize="8" fill="white">Process</text>
              <text x="655" y="193" fontSize="8" fill="white">Vent</text>
              
              {/* Off-Gas path */}
              <path d="M420 250 L450 250" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#arrowhead)"/>
              <text x="425" y="243" fontSize="9" fill="#c4b5fd">Off-Gas</text>
              
              {/* Off-Gas Condensing Recovery System */}
              <rect x="455" y="230" width="80" height="50" fill="#7c3aed" rx="4"/>
              <text x="462" y="248" fontSize="8" fill="white">Off-Gas</text>
              <text x="462" y="258" fontSize="8" fill="white">Condensing</text>
              <text x="462" y="268" fontSize="8" fill="white">Recovery System</text>
              
              {/* Treated Condensed Water */}
              <rect x="455" y="295" width="80" height="30" fill="#0ea5e9" rx="4"/>
              <text x="465" y="308" fontSize="7" fill="white">Treated Condensed</text>
              <text x="480" y="318" fontSize="7" fill="white">Water</text>
              
              {/* Recovered Organic */}
              <rect x="550" y="240" width="80" height="45" fill="#f97316" rx="4"/>
              <text x="560" y="255" fontSize="8" fill="white">Recovered</text>
              <text x="560" y="267" fontSize="8" fill="white">Organic for</text>
              <text x="562" y="279" fontSize="8" fill="white">Off-site Disposal</text>
              <path d="M535 255 L550 255" stroke="#f97316" strokeWidth="2"/>
              
              {/* Clean Solids output */}
              <path d="M420 290 L480 330" stroke="#9ca3af" strokeWidth="2" markerEnd="url(#arrowhead)"/>
              <rect x="500" y="315" width="80" height="35" fill="#a3e635" rx="4"/>
              <text x="510" y="338" fontSize="11" fill="#1a2e05" fontWeight="bold">Clean Solids</text>
              
              {/* Recycled to Furnace Chamber */}
              <rect x="280" y="350" width="140" height="25" fill="#ef4444" rx="4"/>
              <text x="290" y="367" fontSize="9" fill="white">Recycled to Furnace Chamber</text>
              <path d="M280 335 L320 350" stroke="#ef4444" strokeWidth="2"/>
            </svg>
            <p className="text-sm text-gray-300 text-center mt-3">
              <span className="font-semibold">ITDU schematics.</span> Source: <span className="text-blue-400 underline">USEPA, 2003</span>
            </p>
          </div>

          <div className="text-sm text-gray-600 space-y-3">
            <p>
              The output material is generally a mix between silica/quartz, gypsum and other minerals, with some trace contamination of hydrocarbons and heavy metals, which can be used to stabilize the entry sludge or as a material in road base.
            </p>
            <p>
              Treatment ratio is at max 20 kt/year at 24 h/day operation. Brooklyn Econ ITDU runs two 12-hour shifts 4 days a week (52% operation rate) = 7,000 tonnes treated per year with 95-99% removal rate.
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
              <li>Can treat high-moisture soils.</li>
              <li>Oil recovery is possible.</li>
              <li>Applicable for high organic concentrations.</li>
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
              <li>The output solid material is extremely fine, dusty and hydrophobic, sometimes requiring treatment to reduce dust.</li>
              <li>Heavy hydrocarbons may block the vacuum pumps and quickly saturate carbon filters, reducing the plant's effectiveness.</li>
              <li>Air emissions and odour due to heavy hydrocarbon vapors may need to be addressed.</li>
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
                  <td className="p-2 align-top whitespace-pre-line text-gray-600">{costReferences.opexAssumptions}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Case Studies */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Case studies</h2>
          
          <div className="space-y-6">
            <div>
              <span className="text-4xl font-bold text-red-500">340 - 450 AUD/t</span>
              <span className="text-2xl font-bold text-gray-500 ml-2">(208 - 275 €/t)</span>
              <span className="text-sm text-gray-600 ml-2">is the gate fee range at the Brooklyn Econ unit (Australia)</span>
            </div>
            
            <div>
              <span className="text-sm text-gray-600">Per design, the Brooklyn Econ ITDU can treat up to </span>
              <span className="text-5xl font-bold text-red-500">20 000 t/year</span>
              <span className="text-sm text-gray-600 ml-2">of polluted soils if operating 24h/day</span>
            </div>
            
            <div>
              <span className="text-sm text-gray-600">Brooklyn Econ ITDU CapEx: </span>
              <span className="text-4xl font-bold text-gray-700">13 MAUD</span>
              <span className="text-2xl font-bold text-gray-600"> = </span>
              <span className="text-3xl font-bold text-cyan-500">7 MAUD</span>
              <span className="text-sm text-cyan-600"> (equipment)</span>
              <span className="text-2xl font-bold text-gray-600"> + </span>
              <span className="text-3xl font-bold text-orange-500">6 MAUD</span>
              <span className="text-sm text-orange-600"> (civil works)</span>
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
                      {person.phone && <p className="text-gray-600">{person.phone}</p>}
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
          <p className="text-xs text-gray-400">Dernière mise à jour des données : 15/01/2026 11:32:15 | Règles de confidentialité</p>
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

// ==================== PAGE 9 - IN-SITU THERMAL CONDUCTIVE HEATING ====================
function Page9TCH({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'ISTR, TCH' },
    { label: 'Type of process', value: 'Thermal' },
    { label: 'Type of application', value: 'In-Situ, On Site, Offsite' },
    { label: 'Target pollutants', value: 'Mercury, PCB, Light TPH, Heavy TPH, PAH, VOC, SVOC, HVOC, HSVOC, Dioxins/Furanes, Pesticides/Herbicides, Explosives/Pyrotechnicals' },
    { label: 'Level of pollution', value: 'All levels of pollution' },
    { label: 'Target media', value: 'Saturated and unsaturated soil' },
    { label: 'Type of soil', value: 'All types of soil (even rock)' },
    { label: 'Reference BUs', value: 'Krüger (Denmark), GRS Valtech (France)' },
  ];

  const costReferences = {
    referenceQuantity: '1000 m³',
    referenceCapex: '248333 €',
    perUnit: '248.3 €/m³',
    capexAssumptions: `Treatment of 1000 m³: 5m depth x 200m² surface.
Power supply (transformator/variator/etc)
500€/m of heating points.
20000 of electrical material and 25000 of piping and network
26 heating points and 10 venting borings and in-situ instrumentation with spare parts
Only for heating points`,
    opexMin: '604 €/m³',
    opexMax: '604 €/m³',
    opexAssumptions: `170k€/y
1000MWh for one year
245k€ personnel per year
95000 per year,
Basic system cost per month
95000 per year,

70k€ per year
Activated carbon and Consumables
1000 ppm of Hydrocarbons`
  };

  const contacts = [
    {
      company: 'Krüger (Denmark)',
      people: [
        { name: 'Niels Ploug', phone: '+4520485963', email: '' }
      ]
    },
    {
      company: 'GRS Valtech (France)',
      people: [
        { name: 'Matthieu Hirrien', phone: '+33 6 09 71 68 60', email: '' },
        { name: 'Christophe Bourdin', phone: '+33 6 22 13 55 60', email: '' }
      ]
    }
  ];

  // Boiling points data for the chart
  const boilingPoints = [
    { compound: 'TCA', temp: 74, color: '#22c55e' },
    { compound: 'TCE', temp: 87, color: '#22c55e' },
    { compound: 'PCE, toluene, Xylene', temp: 121, color: '#22c55e' },
    { compound: 'Naphthalene, Phenol', temp: 218, color: '#eab308' },
    { compound: 'Phenantrene', temp: 340, color: '#f97316' },
    { compound: "PCB's, Dioxin, Fluorantene", temp: 400, color: '#ef4444' },
    { compound: 'Benz(a)pyrene', temp: 495, color: '#dc2626' },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">In-Situ Thermal Conductive Heating</h1>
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

          {/* Right - Europe Map with Denmark and France highlighted */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 220" className="w-full">
                <rect fill="#f9fafb" width="400" height="220"/>
                {/* UK */}
                <path d="M120,60 L145,55 L152,85 L143,100 L120,95 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* France - highlighted */}
                <path d="M145,100 L180,95 L190,135 L175,160 L140,150 L135,120 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Spain */}
                <path d="M110,150 L155,145 L165,185 L135,200 L100,185 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Germany */}
                <path d="M180,70 L225,65 L235,105 L215,120 L180,110 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Denmark - highlighted */}
                <path d="M185,50 L210,45 L215,70 L200,80 L180,70 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Scandinavia */}
                <path d="M210,15 L260,10 L280,60 L255,85 L220,75 L210,45 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Italy */}
                <path d="M195,125 L215,120 L225,170 L210,190 L190,165 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Eastern Europe */}
                <path d="M235,65 L300,60 L315,120 L280,135 L235,120 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Labels */}
                <text x="155" y="45" fontSize="9" fill="#374151">Krüger</text>
                <text x="115" y="130" fontSize="9" fill="#374151">GRS Valtech</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              Thermal Conductivity Heating uses the principle of thermal conduction, which is the process of heat flowing from the hot end of a solid object (like an iron rod) to the cold end. Temperatures applied to the heated rods (heater wells) are generally from 500 to 800°C, while target treatment temperatures within the soil are usually between the 100-350°C range when treating volatile to semi-volatile contaminants.
            </p>
          </div>

          {/* TCH Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            {/* Left - Legend */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-700">1)</span>
                  <span className="text-gray-600">Heater well</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-700">2)</span>
                  <span className="text-gray-600">Flue gas extraction</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-700">3)</span>
                  <span className="text-gray-600">Temperature monitoring</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-700">4)</span>
                  <span className="text-gray-600">Impermeable surface cover</span>
                </div>
              </div>
              
              <div className="mt-4 p-3 bg-white rounded border border-gray-200">
                <p className="font-semibold text-gray-700 text-sm mb-2">Flue gas treatment:</p>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• Cooling system</li>
                  <li>• Liquid / gas separation</li>
                  <li>• Activated carbon filter</li>
                </ul>
              </div>
            </div>

            {/* Center - Cross-section diagram */}
            <div className="bg-gradient-to-b from-amber-100 to-amber-700 rounded-lg p-4 relative">
              <svg viewBox="0 0 200 250" className="w-full">
                {/* Surface cover */}
                <rect x="10" y="20" width="180" height="10" fill="#6b7280"/>
                <text x="15" y="17" fontSize="8" fill="#374151">4</text>
                
                {/* Depth markers */}
                <text x="5" y="45" fontSize="7" fill="#374151">0.0</text>
                <text x="5" y="85" fontSize="7" fill="#374151">2.0</text>
                <text x="5" y="180" fontSize="7" fill="#374151">20.0</text>
                <text x="5" y="210" fontSize="7" fill="#374151">21.5</text>
                
                {/* Soil layers */}
                <rect x="20" y="30" width="160" height="180" fill="#d97706" opacity="0.6"/>
                
                {/* Temperature zones */}
                <ellipse cx="60" cy="130" rx="35" ry="60" fill="#ef4444" opacity="0.4"/>
                <ellipse cx="140" cy="130" rx="35" ry="60" fill="#ef4444" opacity="0.4"/>
                <ellipse cx="100" cy="130" rx="25" ry="50" fill="#f97316" opacity="0.3"/>
                
                {/* Wells */}
                {/* Heater well 1 */}
                <rect x="55" y="25" width="6" height="160" fill="#374151"/>
                <circle cx="58" cy="25" r="6" fill="#ef4444"/>
                <text x="52" y="22" fontSize="8" fill="#374151">1</text>
                
                {/* Extraction well 2 */}
                <rect x="95" y="25" width="6" height="140" fill="#0ea5e9"/>
                <circle cx="98" cy="25" r="6" fill="#0ea5e9"/>
                <text x="92" y="22" fontSize="8" fill="#374151">2</text>
                
                {/* Temperature monitoring 3 */}
                <rect x="125" y="25" width="4" height="120" fill="#22c55e"/>
                <circle cx="127" cy="25" r="5" fill="#22c55e"/>
                <text x="132" y="22" fontSize="8" fill="#374151">3</text>
                
                {/* Heater well 2 */}
                <rect x="155" y="25" width="6" height="160" fill="#374151"/>
                <circle cx="158" cy="25" r="6" fill="#ef4444"/>
                
                {/* Temperature labels */}
                <text x="35" y="230" fontSize="7" fill="#374151">500 - 800 °C</text>
                <text x="85" y="230" fontSize="7" fill="#374151">100 °C</text>
                <text x="135" y="230" fontSize="7" fill="#374151">500 - 800 °C</text>
              </svg>
            </div>

            {/* Right - Boiling points chart */}
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="font-semibold text-gray-700 text-sm mb-3">Boiling point (°C)</p>
              <div className="space-y-2">
                {boilingPoints.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-16 text-right text-xs text-gray-500">{item.temp}</div>
                    <div 
                      className="h-4 rounded"
                      style={{ 
                        width: `${(item.temp / 500) * 100}%`, 
                        backgroundColor: item.color,
                        minWidth: '20px'
                      }}
                    ></div>
                    <div className="text-xs text-gray-600 flex-1">{item.compound}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <p className="text-sm text-gray-600 text-center mb-6">
            <span className="font-semibold">TCH principle.</span> Source: <span className="text-blue-600 underline">Krüger, 2020</span>
          </p>

          <div className="text-sm text-gray-600 space-y-3">
            <p>
              In a TCH arrangement, heater wells are installed with a network of soil vapor extraction wells and temperature monitoring probes, and the surface is impermeabilized to avoid vapor leakage and facilitate its capture. The output gas is treated by a cooling system followed by liquid/gas separator and activated carbon filters.
            </p>
            <p>
              This system can also be applied ex situ, with the soil arranged in isolated windrows or biopiles at an on site or offsite area. Heavier pollutants that are not volatilized are liquefied by the high temperatures and thus can be extracted more easily through extraction wells. The Explosivity of the pollutants can be a limitant to the concentration threshold (LEL/UEL). In this case, ATEX processes could be necessary.
            </p>
            <p>
              Treatment can take from a few months to a year with pollutant removal rates &gt;99%.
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
              <li>Most homogeneous heating among the ISTR techniques, overcoming soil heterogeneity, and the only one to reach temperatures above the boiling point of water.</li>
              <li>Effective at any depth (more than 50m).</li>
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
              <li>High energetic demand - there are systems that use gas for the heating instead of electricity when a higher cost-benefit ratio can be achieved (however the disadvantages of gas heating systems is that the heating is not homogeneous in depth and they can't treat very deep areas as efficiently as electrical heating systems).</li>
              <li>Efficiency may be greatly affected in areas containing a permeable layer with high flow velocity, since the flowing water will cause sustained heat loss at these portions. In such cases, Steam-enhanced extraction may be coupled with TCH to address this issue.</li>
              <li>Boiling temperatures beyond 400°C could be a limitation for the technology.</li>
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
            <p className="text-sm text-gray-600">
              In Situ Thermal Conductive Heating can be used to treat pollutants with boiling points up to 
              <span className="text-5xl font-bold text-red-500 ml-2">500°C</span>
            </p>
            
            <div className="mt-4">
              <span className="text-5xl font-bold text-cyan-500">90%</span>
              <span className="text-sm text-gray-600 ml-2">removal is commonly achieved in soils treated by TCH, with average duration of </span>
              <span className="text-3xl font-bold text-red-500">3-4 months</span>
            </div>
          </div>
        </div>

        {/* Points of Contact */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Points of contact</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contacts.map((contact, idx) => (
              <div key={idx}>
                <p className="font-semibold text-gray-800 mb-2">{contact.company}</p>
                <div className="flex flex-wrap gap-4">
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

// ==================== PAGE 10 - SOIL VENTING ====================
function Page10SoilVenting({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'SVE' },
    { label: 'Type of process', value: 'Physical' },
    { label: 'Type of application', value: 'In-Situ' },
    { label: 'Target pollutants', value: 'HVOC, BTEX' },
    { label: 'Level of pollution', value: 'All levels of pollution' },
    { label: 'Target media', value: 'Unsaturated soil and vadose zone' },
    { label: 'Type of soil', value: 'Permeable soils' },
    { label: 'Reference BUs', value: 'GRS Valtech (France), Apollotech (Taiwan)' },
  ];

  const costReferences = {
    referenceQuantity: '1000 m³',
    referenceCapex: '12000 €',
    perUnit: '12 €/m³',
    capexAssumptions: `Treatment of 1000 m³: 5m depth x 200m² surface. Contains 100m³ of air because it's in in non-saturated zone (porosity 10%)
1 wells considered. Radius of influence of 8m, 293m³ of influence surface per sparging well
network and piping material cost (only one well)
2 people for 3 days
Drilling of one well`,
    opexMin: '55 €/m³',
    opexMax: '58 €/m³',
    opexAssumptions: `3600 kWh/month- 0,10 €/kWh
1 visit per week
15000 € divided by the duration of depreciation of material of 60 months: 250 €/month
30000 € divided by the duration of depreciation of material of 60 months: 500 €/month
Minimum OPEX: Basic system
Maximum OPEX: System with supervision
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
        <h1 className="text-3xl font-bold text-gray-800 underline">Soil Venting</h1>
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

          {/* Right - World Map with France and Taiwan highlighted */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 200" className="w-full">
                <rect fill="#f9fafb" width="400" height="200"/>
                {/* Europe/France - highlighted */}
                <path d="M170,50 L195,45 L205,75 L195,95 L170,90 L162,70 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Other Europe */}
                <path d="M195,50 L230,45 L240,75 L225,90 L195,80 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* UK */}
                <path d="M150,45 L170,42 L175,65 L165,78 L150,75 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Africa */}
                <path d="M180,100 L220,95 L235,150 L200,175 L165,160 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Asia */}
                <path d="M260,40 L340,35 L360,85 L340,110 L280,105 L260,75 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Taiwan - highlighted */}
                <ellipse cx="345" cy="95" rx="8" ry="12" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* North America */}
                <path d="M30,30 L100,25 L115,75 L90,100 L30,90 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* South America */}
                <path d="M70,110 L105,105 L115,160 L90,185 L60,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Australia */}
                <path d="M320,140 L365,135 L375,165 L355,180 L320,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Labels */}
                <text x="130" y="70" fontSize="9" fill="#374151">GRS Valtech</text>
                <text x="320" y="120" fontSize="9" fill="#374151">Apollotech</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="text-sm text-gray-600 space-y-3 mb-6">
            <p>
              This technology also is known as in situ soil vacuum extraction, volatilization or enhanced volatilization, Venting or Soil Vapor extraction (SVE) is an in situ unsaturated zone soil remediation technology in which a vacuum is applied through extraction wells to remove volatile and some semi-volatile contaminants from the soil.
            </p>
          </div>

          {/* SVE Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-white border border-gray-300 rounded-lg p-4">
              <svg viewBox="0 0 450 380" className="w-full">
                {/* Background */}
                <rect fill="#ffffff" width="450" height="380"/>
                
                {/* Left side - Underground view */}
                {/* Surface structures */}
                <rect x="20" y="80" width="40" height="30" fill="#6b7280"/>
                <text x="22" y="75" fontSize="7" fill="#374151">Surface Structures</text>
                
                {/* Vacuum Blower */}
                <rect x="30" y="20" width="60" height="25" fill="#374151" rx="2"/>
                <text x="35" y="36" fontSize="7" fill="white">Vacuum Blower</text>
                
                {/* Vapor/Liquid Separator */}
                <ellipse cx="60" y="65" rx="25" ry="12" fill="#9ca3af"/>
                <text x="30" y="60" fontSize="6" fill="#374151">Vapor/Liquid</text>
                <text x="35" y="68" fontSize="6" fill="#374151">Separator</text>
                
                {/* Ground surface line */}
                <line x1="10" y1="120" x2="200" y2="120" stroke="#16a34a" strokeWidth="3"/>
                
                {/* Subsurface */}
                <rect x="10" y="120" width="190" height="200" fill="#fef3c7" opacity="0.5"/>
                
                {/* Extraction Wells */}
                <rect x="50" y="120" width="4" height="150" fill="#374151"/>
                <text x="30" y="145" fontSize="6" fill="#374151">Extraction Wells</text>
                
                {/* Subslab Probes */}
                <rect x="90" y="120" width="3" height="80" fill="#0ea5e9"/>
                <text x="70" y="175" fontSize="6" fill="#374151">Subslab Probes</text>
                
                {/* Passive or Active Air Vent */}
                <rect x="130" y="100" width="4" height="60" fill="#22c55e"/>
                <text x="100" y="95" fontSize="6" fill="#374151">Passive or Active</text>
                <text x="110" y="103" fontSize="6" fill="#374151">Air Vent</text>
                
                {/* Vapor Probes */}
                <rect x="170" y="120" width="3" height="120" fill="#f97316"/>
                <text x="150" y="260" fontSize="6" fill="#374151">Vapor Probes</text>
                
                {/* Water Table */}
                <path d="M10,300 Q50,290 100,300 Q150,310 200,300" stroke="#0ea5e9" strokeWidth="2" fill="none"/>
                <rect x="10" y="300" width="190" height="20" fill="#bae6fd" opacity="0.5"/>
                <text x="15" y="315" fontSize="7" fill="#0369a1">Water Table</text>
                <polygon points="15,325 20,335 10,335" fill="#0ea5e9"/>
                
                {/* Right side - Treatment system */}
                {/* Vapor Treatment box */}
                <rect x="250" y="15" width="100" height="25" fill="#6b7280" rx="2"/>
                <text x="265" y="31" fontSize="8" fill="white">Vapor Treatment</text>
                
                {/* Clean Air output */}
                <rect x="360" y="15" width="60" height="20" fill="#22c55e" rx="2"/>
                <text x="370" y="28" fontSize="7" fill="white">Clean Air</text>
                <line x1="350" y1="27" x2="360" y2="27" stroke="#22c55e" strokeWidth="2"/>
                
                {/* Process Residual */}
                <rect x="360" y="40" width="70" height="18" fill="#f97316" rx="2"/>
                <text x="365" y="52" fontSize="6" fill="white">Process Residual</text>
                
                {/* Liquid Treatment */}
                <rect x="280" y="55" width="70" height="20" fill="#0ea5e9" rx="2"/>
                <text x="285" y="68" fontSize="7" fill="white">Liquid Treatment</text>
                
                {/* Clean Water */}
                <rect x="360" y="65" width="60" height="18" fill="#06b6d4" rx="2"/>
                <text x="368" y="77" fontSize="7" fill="white">Clean Water</text>
                
                {/* Process Residual 2 */}
                <rect x="360" y="88" width="70" height="18" fill="#f97316" rx="2"/>
                <text x="365" y="100" fontSize="6" fill="white">Process Residual</text>
                
                {/* Water Sump */}
                <rect x="280" y="95" width="50" height="18" fill="#0284c7" rx="2"/>
                <text x="285" y="107" fontSize="6" fill="white">Water Sump</text>
                
                {/* Right side underground view */}
                <rect x="250" y="140" width="180" height="180" fill="#d4a574" opacity="0.4"/>
                <line x1="250" y1="140" x2="430" y2="140" stroke="#16a34a" strokeWidth="3"/>
                <text x="320" y="155" fontSize="7" fill="#374151">Ground Surface</text>
                
                {/* Extraction Wells right side */}
                <rect x="280" y="140" width="4" height="120" fill="#374151"/>
                <rect x="350" y="140" width="4" height="100" fill="#374151"/>
                <text x="290" y="175" fontSize="7" fill="#374151">Extraction Wells</text>
                
                {/* Arrows showing vapor flow */}
                <path d="M52 115 L52 50" stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="3,2"/>
                <path d="M60 50 L250 27" stroke="#9ca3af" strokeWidth="1.5"/>
                
                {/* Depth markers */}
                <text x="215" y="165" fontSize="6" fill="#374151">A</text>
                <text x="215" y="205" fontSize="6" fill="#374151">B</text>
                <text x="215" y="245" fontSize="6" fill="#374151">C</text>
              </svg>
              <p className="text-sm text-gray-600 text-center mt-2">
                <span className="font-semibold">SVE principle.</span> Source: <span className="text-blue-600 underline">USEPA, 2018</span>
              </p>
            </div>

            {/* Description Text */}
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                The gas leaving the soil may be treated to recover or destroy the contaminants, depending on local and state air discharge regulations. Application of air injection can be requested for facilitating extraction of contamination.
              </p>
              <p>
                Another addition to this method (proposed by GRS Valtech) are thermal in situ techniques, culminating in Soil Vapor Thermal Extraction (SVTE). In SVTE, the soil is heated up in the impacted area to a minimum temperature at least equal to that required for the volatilization of pollutants. Under the effect of heat, which ranges between 100°C and 650°C, pollutants are vaporized and collected by the extraction wells and directed to treatment.
              </p>
              <p>
                Treatment duration can be up to a few years depending on pollutant concentration, volatility and soil permeability.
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
              Using Soil Vapor Thermal Extraction, GRS Valtech performed the remediation of volatile organics over a 
              <span className="text-5xl font-bold text-cyan-500 ml-2">4 000 m²</span>
            </p>
            <p className="text-sm text-gray-600 mt-4">
              surface, at a depth <span className="text-3xl font-bold text-cyan-500">15-16 m</span>, using 
              <span className="text-3xl font-bold text-red-500 ml-2">140 extraction wells</span>
              <span className="ml-2">in a 3 year-long project in the Paris area.</span>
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
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 200" className="w-full">
                <rect fill="#f9fafb" width="400" height="200"/>
                {/* Europe/France - highlighted */}
                <path d="M170,50 L195,45 L205,75 L195,95 L170,90 L162,70 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Other Europe */}
                <path d="M195,50 L230,45 L240,75 L225,90 L195,80 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Africa */}
                <path d="M180,100 L220,95 L235,150 L200,175 L165,160 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Asia/China - highlighted */}
                <path d="M260,40 L340,35 L360,85 L340,110 L280,105 L260,75 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Taiwan - highlighted */}
                <ellipse cx="345" cy="95" rx="8" ry="12" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* North America */}
                <path d="M30,30 L100,25 L115,75 L90,100 L30,90 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* South America */}
                <path d="M70,110 L105,105 L115,160 L90,185 L60,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Australia */}
                <path d="M320,140 L365,135 L375,165 L355,180 L320,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Labels */}
                <text x="130" y="70" fontSize="9" fill="#374151">GRS Valtech</text>
                <text x="280" y="55" fontSize="9" fill="#1e3a8a">Veolia China</text>
                <text x="330" y="120" fontSize="8" fill="#1e3a8a">Apollotech</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference BUs</p>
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

          {/* Soil Washing Process Diagram */}
          <div className="bg-gradient-to-b from-amber-50 to-amber-100 rounded-lg p-4 mb-6">
            <svg viewBox="0 0 700 350" className="w-full">
              {/* Background */}
              <rect fill="#fef3c7" width="700" height="350" rx="8"/>
              
              {/* Input - Soil pile */}
              <path d="M30,180 Q50,140 80,180 L90,220 L20,220 Z" fill="#8b5a2b"/>
              <text x="40" y="240" fontSize="9" fill="#374151">soil</text>
              
              {/* Rotary Washer */}
              <ellipse cx="140" cy="180" rx="50" ry="30" fill="#6b7280" stroke="#4b5563" strokeWidth="2"/>
              <rect x="100" y="160" width="80" height="40" fill="#6b7280"/>
              <text x="95" y="210" fontSize="11" fill="#ef4444" fontWeight="bold">Rotary Washer</text>
              
              {/* Water input */}
              <path d="M170 140 L170 160" stroke="#0ea5e9" strokeWidth="2"/>
              <text x="175" y="145" fontSize="8" fill="#0369a1">water</text>
              
              {/* Arrow to Sand Classifier */}
              <line x1="195" y1="180" x2="250" y2="180" stroke="#374151" strokeWidth="2" markerEnd="url(#arrow)"/>
              
              {/* Sand Classifier */}
              <rect x="260" y="130" width="100" height="80" fill="#d97706" rx="4"/>
              <rect x="270" y="140" width="80" height="60" fill="#b45309"/>
              <text x="265" y="120" fontSize="11" fill="#fbbf24" fontWeight="bold">Sand Classifier</text>
              
              {/* Screen labels */}
              <text x="270" y="170" fontSize="7" fill="white">Rotary</text>
              <text x="270" y="180" fontSize="7" fill="white">washer</text>
              <text x="310" y="170" fontSize="7" fill="white">Sand</text>
              <text x="310" y="180" fontSize="7" fill="white">classifier</text>
              <text x="340" y="190" fontSize="7" fill="white">screen</text>
              
              {/* +20mm Rock output */}
              <path d="M370 160 L420 140" stroke="#78716c" strokeWidth="2"/>
              <text x="380" y="135" fontSize="8" fill="#374151">+20mm Rock</text>
              
              {/* Arrow to Hydrocyclones */}
              <line x1="360" y1="180" x2="420" y2="180" stroke="#374151" strokeWidth="2"/>
              
              {/* Hydrocyclones (right) */}
              <ellipse cx="480" cy="160" rx="40" ry="25" fill="#0ea5e9" stroke="#0284c7" strokeWidth="2"/>
              <ellipse cx="500" cy="175" rx="35" ry="20" fill="#06b6d4" stroke="#0891b2" strokeWidth="2"/>
              <text x="440" y="130" fontSize="11" fill="#0891b2" fontWeight="bold">Hydrocyclones</text>
              
              {/* Hydrocyclones (bottom left) */}
              <ellipse cx="130" cy="280" rx="40" ry="25" fill="#0ea5e9" stroke="#0284c7" strokeWidth="2"/>
              <ellipse cx="150" cy="295" rx="35" ry="20" fill="#06b6d4" stroke="#0891b2" strokeWidth="2"/>
              <text x="80" y="320" fontSize="11" fill="#0891b2" fontWeight="bold">Hydrocyclones</text>
              
              {/* Silt and clay flow */}
              <text x="380" y="220" fontSize="7" fill="#374151">-0.02mm</text>
              <line x1="360" y1="210" x2="400" y2="250" stroke="#78716c" strokeWidth="1.5"/>
              <text x="330" y="260" fontSize="7" fill="#374151">Silt and clay</text>
              
              {/* Sludge tank */}
              <rect x="420" y="240" width="70" height="40" fill="#9ca3af" rx="4"/>
              <text x="430" y="265" fontSize="8" fill="#374151">Sludge tank</text>
              
              {/* Waste water treatment */}
              <rect x="520" y="240" width="60" height="50" fill="#64748b" rx="4"/>
              <text x="528" y="258" fontSize="7" fill="white">Waste</text>
              <text x="530" y="268" fontSize="7" fill="white">water</text>
              <text x="525" y="278" fontSize="7" fill="white">treatment</text>
              
              {/* +0.02mm output */}
              <text x="380" y="300" fontSize="7" fill="#374151">+0.02mm</text>
              <rect x="420" y="295" width="70" height="25" fill="#d4a574" rx="2"/>
              <text x="430" y="311" fontSize="7" fill="#374151">Silt and sand</text>
              
              {/* Chemical washing */}
              <rect x="520" y="295" width="60" height="30" fill="#a855f7" rx="4"/>
              <text x="528" y="310" fontSize="7" fill="white">Chemical</text>
              <text x="530" y="320" fontSize="7" fill="white">washing</text>
              
              {/* Flow arrows */}
              <path d="M490 250 L520 260" stroke="#374151" strokeWidth="1.5"/>
              <path d="M490 300 L520 305" stroke="#374151" strokeWidth="1.5"/>
              
              {/* Connection from hydrocyclones to bottom */}
              <path d="M200 280 L260 280" stroke="#374151" strokeWidth="1.5" strokeDasharray="4,2"/>
              
              {/* Green circles for process nodes */}
              <circle cx="220" cy="180" r="6" fill="#22c55e"/>
              <circle cx="250" cy="200" r="6" fill="#22c55e"/>
              <circle cx="200" cy="250" r="6" fill="#f97316"/>
              <circle cx="350" cy="250" r="6" fill="#f97316"/>
            </svg>
            <p className="text-sm text-gray-600 text-center mt-2">
              <span className="font-semibold">Soil washing process.</span> Source: <span className="text-blue-600 underline">Apollotech (An-Shun project), 2003</span>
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

          {/* Right - Europe Map with France highlighted */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 220" className="w-full">
                <rect fill="#f9fafb" width="400" height="220"/>
                {/* UK */}
                <path d="M120,60 L145,55 L152,85 L143,100 L120,95 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* France - highlighted */}
                <path d="M145,100 L180,95 L190,135 L175,160 L140,150 L135,120 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Spain */}
                <path d="M110,150 L155,145 L165,185 L135,200 L100,185 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Germany */}
                <path d="M180,70 L225,65 L235,105 L215,120 L180,110 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Scandinavia */}
                <path d="M200,15 L250,10 L270,55 L245,80 L210,70 L200,40 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Italy */}
                <path d="M195,125 L215,120 L225,170 L210,190 L190,165 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Eastern Europe */}
                <path d="M235,65 L310,60 L325,120 L290,140 L235,125 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Label */}
                <text x="120" y="130" fontSize="9" fill="#374151">GRS Valtech</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference BUs</p>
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

            {/* Stabilisation Diagram */}
            <div className="bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 300 280" className="w-full">
                {/* Background */}
                <rect fill="#f9fafb" width="300" height="280"/>
                
                {/* Dry additive container */}
                <rect x="200" y="30" width="80" height="50" fill="#d4a574" rx="4"/>
                <ellipse cx="240" cy="30" rx="40" ry="10" fill="#c9956c"/>
                <text x="205" y="60" fontSize="9" fill="#374151">Dry additive</text>
                
                {/* Polluted soil pile */}
                <path d="M60,140 Q100,80 140,140 L150,170 L50,170 Z" fill="#8b5a2b"/>
                <ellipse cx="100" cy="135" rx="45" ry="20" fill="#a87c4f"/>
                <text x="60" y="120" fontSize="9" fill="#374151">Polluted soil</text>
                
                {/* Mixing tank */}
                <ellipse cx="180" cy="180" rx="50" ry="30" fill="#6b7280" stroke="#4b5563" strokeWidth="2"/>
                <rect x="130" y="180" width="100" height="50" fill="#6b7280"/>
                <ellipse cx="180" cy="230" rx="50" ry="15" fill="#4b5563"/>
                
                {/* Eau (water) label */}
                <text x="155" y="175" fontSize="10" fill="#ef4444" fontWeight="bold">Eau</text>
                
                {/* Agitator */}
                <line x1="180" y1="140" x2="180" y2="200" stroke="#374151" strokeWidth="3"/>
                <line x1="160" y1="195" x2="200" y2="195" stroke="#374151" strokeWidth="2"/>
                <line x1="165" y1="205" x2="195" y2="205" stroke="#374151" strokeWidth="2"/>
                
                {/* Arrows */}
                {/* From dry additive to mixer */}
                <path d="M240 80 L240 120 L200 150" stroke="#374151" strokeWidth="2" fill="none" markerEnd="url(#arrow)"/>
                
                {/* From polluted soil to mixer */}
                <path d="M140 155 L145 170" stroke="#374151" strokeWidth="2" fill="none"/>
                
                {/* Output - Stabilised soil */}
                <path d="M180 245 L180 260 L220 270" stroke="#374151" strokeWidth="2" fill="none"/>
                
                {/* Stabilised soil output */}
                <rect x="180" y="250" width="100" height="25" fill="#a3a3a3" rx="2"/>
                <rect x="185" y="255" width="10" height="15" fill="#78716c"/>
                <rect x="200" y="255" width="10" height="15" fill="#78716c"/>
                <rect x="215" y="255" width="10" height="15" fill="#78716c"/>
                <rect x="230" y="255" width="10" height="15" fill="#78716c"/>
                <rect x="245" y="255" width="10" height="15" fill="#78716c"/>
                <rect x="260" y="255" width="10" height="15" fill="#78716c"/>
                <text x="180" y="245" fontSize="8" fill="#374151">Stabilised/Solidified soil</text>
              </svg>
              <p className="text-sm text-gray-600 text-center mt-2">
                <span className="font-semibold">Stabilisation/Solidification scheme.</span> Source: <span className="text-blue-600 underline">BRGM, 2020</span>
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

// ==================== PAGE 13 - AMENDMENT DELIVERY METHODS (INJECTION) ====================
function Page13InjectionMethods({ onNavigate }) {
  const injectionMethods = [
    'Double Packer Injection (DPI)',
    'Horizontal Double Packer Injection (HDPI)',
    'Horizontal Directional Drilling Injection (HDDI)',
    'Jet Mixing Injection (JMI)',
    'Slice Jet Injection Method (SJIM)'
  ];

  const contacts = [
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
        <h1 className="text-2xl font-bold text-gray-800 underline">Amendment delivery methods (Injection)</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        {/* Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="text-sm text-gray-600 space-y-3">
            <p>
              When considering in situ remediation techniques that rely on the delivery of an amendment/reagent to the subsurface, such as ISCO or ISBR, it is necessary to promote adequate contact between the remedial solution and the pollutants. The following injection methods, further described below, are solutions proposed by Apollotech (Taiwan) as part of their Surgical Remediation strategies:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              {injectionMethods.map((method, idx) => (
                <li key={idx}>{method}</li>
              ))}
            </ul>
          </div>

          {/* Map - Taiwan highlighted */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-sm bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 300 180" className="w-full">
                <rect fill="#f9fafb" width="300" height="180"/>
                {/* Asia simplified */}
                <path d="M100,20 L220,15 L250,60 L230,90 L160,95 L100,70 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Taiwan - highlighted */}
                <ellipse cx="230" cy="75" rx="10" ry="15" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* India */}
                <path d="M80,60 L120,55 L135,100 L110,120 L75,100 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Southeast Asia */}
                <path d="M140,100 L180,95 L200,140 L160,160 L130,140 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                <text x="235" y="60" fontSize="9" fill="#374151">Apollotech</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference BUs</p>
          </div>
        </div>

        {/* Double Packer Injection (DPI) */}
        <div className="mb-8 border-t border-gray-200 pt-4">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Double Packer Injection (DPI)</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                Double packer injection techniques consist in the pressure-assisted injection of a fluid into the soil formation at a determined interval. The use of two packers positioned inside the injection well casing allows for the delivery of the fluid at a precise depth interval.
              </p>
              <p>
                DPI is more suitable for the injection into more permeable lithologies: gravel, sand and silty clay with sand. Variations to the technique have been created to allow for specific improvements adaptations, such as the Pulse Double Packer Injection (PDPI), which makes it possible to inject into less permeable formations by alternating injection flows and frequency and the Grand Double Packer Injection (GDPI), which uses increased pressure and special borehole casing to increase the radius of injection in permeable formations.
              </p>
              <p>
                As advantages, the DPI method allows the injection of amendments in layers of different permeabilities simultaneously, while making it possible to have several injection events at the same depth.
              </p>
              <p>
                Its main limitations are the higher cost and increased technical complexity in relation to standard injection methods.
              </p>
            </div>

            {/* DPI Diagram */}
            <div className="bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 250 280" className="w-full">
                <rect fill="#fef3c7" width="250" height="280"/>
                
                {/* Ground surface */}
                <rect x="0" y="0" width="250" height="30" fill="#22c55e" opacity="0.3"/>
                <text x="180" y="20" fontSize="8" fill="#374151">Inflate line</text>
                
                {/* Injection well */}
                <rect x="110" y="30" width="30" height="230" fill="#e5e7eb" stroke="#9ca3af"/>
                
                {/* Injection probe */}
                <rect x="118" y="40" width="14" height="200" fill="#374151"/>
                
                {/* Upper packer */}
                <ellipse cx="125" cy="100" rx="20" ry="8" fill="#ef4444"/>
                <text x="160" y="105" fontSize="8" fill="#374151">Packer 1</text>
                
                {/* Injection zone */}
                <rect x="95" y="110" width="60" height="80" fill="#0ea5e9" opacity="0.3" stroke="#0ea5e9" strokeDasharray="4,2"/>
                <text x="165" y="150" fontSize="8" fill="#0369a1">Injection</text>
                <text x="175" y="162" fontSize="8" fill="#0369a1">zone</text>
                
                {/* Injection arrows */}
                <path d="M120 130 L100 140" stroke="#0ea5e9" strokeWidth="2"/>
                <path d="M130 140 L150 150" stroke="#0ea5e9" strokeWidth="2"/>
                <path d="M120 160 L95 170" stroke="#0ea5e9" strokeWidth="2"/>
                <path d="M130 170 L155 180" stroke="#0ea5e9" strokeWidth="2"/>
                
                {/* Lower packer */}
                <ellipse cx="125" cy="200" rx="20" ry="8" fill="#ef4444"/>
                <text x="160" y="205" fontSize="8" fill="#374151">Packer 2</text>
                
                {/* Aquiclude */}
                <rect x="0" y="250" width="250" height="30" fill="#78716c" opacity="0.5"/>
                <text x="10" y="268" fontSize="8" fill="#374151">aquiclude</text>
                
                {/* Labels */}
                <text x="60" y="70" fontSize="8" fill="#374151">casing hole</text>
                <text x="55" y="150" fontSize="8" fill="#374151">aquifer</text>
                <text x="35" y="175" fontSize="8" fill="#374151">injection port</text>
              </svg>
              <p className="text-sm text-gray-600 text-center mt-2">
                <span className="font-semibold">DPI principle.</span> Source: <span className="text-blue-600 underline">Geiler, 2010</span>
              </p>
            </div>
          </div>
        </div>

        {/* Horizontal Double Packer Injection (HDPI) */}
        <div className="mb-8 border-t border-gray-200 pt-4">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Horizontal Double Packer Injection (HDPI)</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                Horizontal double packer injection is used to deliver amendments to source or plume pollutions that cannot be accessed directly from the ground surface, such as the ones under active buildings / facilities. It differs from DPI in that it uses a working shaft open outside the polluted area, from which horizontal borings are made.
              </p>
              <p>
                The injections can then be done directly into the remediation zone without the need for greater interference on the aboveground structures.
              </p>
              <p>
                A main advantage of this method, besides reducing or eliminating the need for surface interference, is its suitability to most types of lithology.
              </p>
              <p>
                As limitations, the horizontal drilling limit of 20m and the eventual need for guiding equipment for the drilling may be cited.
              </p>
            </div>

            {/* HDPI Diagram */}
            <div className="bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 350 200" className="w-full">
                <rect fill="#87ceeb" width="350" height="50"/>
                <rect fill="#22c55e" x="0" y="50" width="350" height="10"/>
                <rect fill="#d4a574" x="0" y="60" width="350" height="140"/>
                
                {/* Buildings */}
                <rect x="20" y="20" width="40" height="40" fill="#6b7280"/>
                <rect x="280" y="25" width="50" height="35" fill="#6b7280"/>
                
                {/* Working shafts */}
                <rect x="80" y="60" width="20" height="80" fill="#e5e7eb" stroke="#9ca3af"/>
                <rect x="240" y="60" width="20" height="70" fill="#e5e7eb" stroke="#9ca3af"/>
                <text x="70" y="155" fontSize="7" fill="#374151">Working Shaft</text>
                <text x="230" y="145" fontSize="7" fill="#374151">Working Shaft</text>
                
                {/* Remediation zones */}
                <rect x="100" y="100" width="50" height="50" fill="#0ea5e9" opacity="0.4" stroke="#0ea5e9"/>
                <text x="105" y="130" fontSize="7" fill="#0369a1">Remediation</text>
                <text x="115" y="140" fontSize="7" fill="#0369a1">zone</text>
                
                <rect x="190" y="95" width="50" height="45" fill="#0ea5e9" opacity="0.4" stroke="#0ea5e9"/>
                <text x="195" y="120" fontSize="7" fill="#0369a1">Remediation</text>
                <text x="205" y="130" fontSize="7" fill="#0369a1">zone</text>
                
                {/* Horizontal injection lines */}
                <line x1="100" y1="110" x2="150" y2="110" stroke="#374151" strokeWidth="2"/>
                <line x1="100" y1="125" x2="150" y2="125" stroke="#374151" strokeWidth="2"/>
                <line x1="190" y1="105" x2="240" y2="105" stroke="#374151" strokeWidth="2"/>
                <line x1="190" y1="120" x2="240" y2="120" stroke="#374151" strokeWidth="2"/>
                
                {/* Labels */}
                <text x="85" y="175" fontSize="7" fill="#374151">HDPI injection</text>
                <text x="80" y="185" fontSize="7" fill="#374151">tube installation</text>
                <text x="200" y="175" fontSize="7" fill="#374151">HDPI injection</text>
              </svg>
              <p className="text-sm text-gray-600 text-center mt-2">
                <span className="font-semibold">HDPI principle.</span> Source: <span className="text-blue-600 underline">Apollotech, 2018</span>
              </p>
            </div>
          </div>
        </div>

        {/* Horizontal Directional Drilling Injection (HDDI) */}
        <div className="mb-8 border-t border-gray-200 pt-4">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Horizontal Directional Drilling Injection (HDDI)</h2>
          
          <div className="text-sm text-gray-600 space-y-3 mb-4">
            <p>
              Horizontal directional drilling is another method that allows the remediation zone to be reached without the need for vertical above-ground interference. It differs from the HDPI method in that a microcomputer-assisted guided turning drill is utilised to perform a horizontal boring towards the affected area at greater distances than the HDPI, without the need for working shafts.
            </p>
            <p>
              It is a recently devised method that can be used to install an amendment delivery route in formations containing from more permeable sand to less permeable clay. Its main limitation is the high technical complexity of the machinery used.
            </p>
          </div>

          {/* HDDI Diagram */}
          <div className="bg-gray-50 rounded-lg p-4">
            <svg viewBox="0 0 600 180" className="w-full">
              <rect fill="#87ceeb" width="600" height="40"/>
              <rect fill="#22c55e" x="0" y="40" width="600" height="10"/>
              <rect fill="#d4a574" x="0" y="50" width="600" height="130"/>
              
              {/* Drill rig */}
              <rect x="30" y="10" width="60" height="40" fill="#f97316"/>
              <text x="45" y="35" fontSize="10" fill="white">Drill</text>
              
              {/* Drilling path */}
              <path d="M90 50 Q150 100 300 120 Q450 140 550 120" stroke="#374151" strokeWidth="3" fill="none"/>
              
              {/* Injection equipment */}
              <rect x="520" y="5" width="70" height="45" fill="#6b7280"/>
              <text x="530" y="25" fontSize="8" fill="white">Injection</text>
              <text x="525" y="38" fontSize="8" fill="white">equipment</text>
              
              {/* Packers along the path */}
              <circle cx="200" cy="110" r="5" fill="#ef4444"/>
              <circle cx="300" cy="120" r="5" fill="#ef4444"/>
              <circle cx="400" cy="125" r="5" fill="#ef4444"/>
              <circle cx="500" cy="120" r="5" fill="#ef4444"/>
              <text x="490" y="140" fontSize="8" fill="#374151">Packer 1</text>
              
              {/* Labels */}
              <text x="50" y="170" fontSize="9" fill="#f97316" fontWeight="bold">HDDI drilling and injection tube installation</text>
              <text x="400" y="170" fontSize="9" fill="#f97316" fontWeight="bold">HDDI injection</text>
              
              {/* Arrow */}
              <path d="M280 90 L320 90" stroke="#374151" strokeWidth="2" markerEnd="url(#arrow)"/>
              <polygon points="320,85 330,90 320,95" fill="#374151"/>
            </svg>
            <p className="text-sm text-gray-600 text-center mt-2">
              <span className="font-semibold">HDDI principle.</span> Source: <span className="text-blue-600 underline">Apollotech, 2018</span>
            </p>
          </div>
        </div>

        {/* Jet Mixing Injection (JMI) */}
        <div className="mb-8 border-t border-gray-200 pt-4">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Jet Mixing Injection (JMI)</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                Jet Mixing Injection utilises high-pressure conditions (around 200 atm) to inject amendments into the soil with a rotating motion. This allows this technique to homogenise heterogeneous soils within the radius of injection, thus facilitating long-term delivery in less permeable layers.
              </p>
              <p>
                Jet mixing injection can be applied to depths of until 30 meters, and is more suitable to permeable to semi-permeable formations, from sands to silty clay.
              </p>
              <p>
                As additional advantages, JMI can be used to inject at multiple depths at a time using the same borehole, by vertically advancing the injection probe, and it is considered a fast technique.
              </p>
              <p>
                As limitations, JMI does not allow for injections to be repeated at the same borehole, is not suitable for soil layers containing gravel and may generate waste soil / sludge from the injection procedure.
              </p>
            </div>

            {/* JMI Image placeholder */}
            <div className="bg-gradient-to-b from-amber-100 to-amber-200 rounded-lg p-4 flex items-center justify-center">
              <div className="text-center">
                <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
                  <rect fill="#d4a574" width="200" height="200" rx="8"/>
                  {/* Machinery representation */}
                  <rect x="60" y="20" width="80" height="60" fill="#f97316" rx="4"/>
                  <rect x="90" y="80" width="20" height="100" fill="#374151"/>
                  {/* Injection zone */}
                  <ellipse cx="100" cy="160" rx="40" ry="20" fill="#0ea5e9" opacity="0.5"/>
                  {/* Spray lines */}
                  <line x1="100" y1="150" x2="70" y2="170" stroke="#0ea5e9" strokeWidth="2"/>
                  <line x1="100" y1="150" x2="130" y2="170" stroke="#0ea5e9" strokeWidth="2"/>
                  <line x1="100" y1="150" x2="60" y2="155" stroke="#0ea5e9" strokeWidth="2"/>
                  <line x1="100" y1="150" x2="140" y2="155" stroke="#0ea5e9" strokeWidth="2"/>
                </svg>
                <p className="text-sm text-gray-600 mt-2">
                  <span className="font-semibold">JMI machinery.</span> Source: <span className="text-blue-600 underline">Apollotech, 2018</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Slice Jet Injection Method (SJIM) */}
        <div className="mb-8 border-t border-gray-200 pt-4">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Slice Jet Injection Method (SJIM)</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                Slice jet injection uses high-pressure conditions to cut the soil formation in a circular fashion at several intervals of the same borehole, creating pathways for facilitated amendment injection.
              </p>
              <p>
                This method is suitable for less permeable and allows for high-pressure injection without fracturing the media. Its applicability is more important in cases where long injection intervals are desired, as different injection horizons can be created in a step-by-step manner.
              </p>
              <p>
                A limitation of the method is that it only allows a single reagent to be injected per injection event, and that the high-pressure conditions require a very careful casing and sealing of the borehole being utilised.
              </p>
            </div>

            {/* SJIM Diagram */}
            <div className="bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 200 250" className="w-full max-w-xs mx-auto">
                <rect fill="#d4a574" width="200" height="250" rx="8"/>
                
                {/* Injection probe */}
                <rect x="90" y="20" width="20" height="200" fill="#374151"/>
                
                {/* Slice injection zones */}
                <ellipse cx="100" cy="70" rx="50" ry="8" fill="#0ea5e9" opacity="0.6"/>
                <ellipse cx="100" cy="120" rx="45" ry="8" fill="#0ea5e9" opacity="0.6"/>
                <ellipse cx="100" cy="170" rx="50" ry="8" fill="#0ea5e9" opacity="0.6"/>
                
                {/* Horizontal spray lines */}
                <line x1="90" y1="70" x2="40" y2="70" stroke="#0ea5e9" strokeWidth="2"/>
                <line x1="110" y1="70" x2="160" y2="70" stroke="#0ea5e9" strokeWidth="2"/>
                <line x1="90" y1="120" x2="45" y2="120" stroke="#0ea5e9" strokeWidth="2"/>
                <line x1="110" y1="120" x2="155" y2="120" stroke="#0ea5e9" strokeWidth="2"/>
                <line x1="90" y1="170" x2="40" y2="170" stroke="#0ea5e9" strokeWidth="2"/>
                <line x1="110" y1="170" x2="160" y2="170" stroke="#0ea5e9" strokeWidth="2"/>
              </svg>
              <p className="text-sm text-gray-600 text-center mt-2">
                <span className="font-semibold">SJIM principle.</span> Source: <span className="text-blue-600 underline">Apollotech, 2018</span>
              </p>
            </div>
          </div>
        </div>

        {/* Points of Contact */}
        <div className="mb-8 border-t border-gray-200 pt-4">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Points of contact</h2>
          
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

        {/* Footer with navigation buttons */}
        <div className="flex flex-wrap justify-between items-center pt-4 border-t border-gray-200 gap-2">
          <p className="text-xs text-gray-400">Dernière mise à jour des données : 31/01/2020 17:38:56 | Règles de confidentialité</p>
          <div className="flex gap-2">
            <button 
              onClick={() => onNavigate && onNavigate(6)}
              className="flex items-center gap-2 bg-teal-600 text-white px-3 py-2 rounded hover:bg-teal-700 transition-colors text-sm"
            >
              <span>←</span>
              <span className="font-semibold">BACK TO ISCO</span>
            </button>
            <button 
              onClick={() => onNavigate && onNavigate(5)}
              className="flex items-center gap-2 bg-teal-600 text-white px-3 py-2 rounded hover:bg-teal-700 transition-colors text-sm"
            >
              <span>←</span>
              <span className="font-semibold">BACK TO ISBR</span>
            </button>
            <button 
              onClick={() => onNavigate && onNavigate(1)}
              className="flex items-center gap-2 bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 transition-colors text-sm"
            >
              <span>←</span>
              <span className="font-semibold">BACK TO COVER PAGE</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== PAGE 14 - GROUNDWATER REMEDIATION TECHNOLOGIES ====================
function Page14GroundwaterIndex({ onNavigate }) {
  const technologies = [
    { name: 'Activated Carbon', page: 15 },
    { name: 'Air Sparging', page: 16 },
    { name: 'Air Stripping', page: 17 },
    { name: 'Ion-Exchange Resin', page: 18 },
    { name: 'MPPE - Macro Porous Polymer Extraction', page: 19 },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">Process/ground water remediation technologies</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left - Description and Technologies List */}
          <div className="space-y-6">
            <div className="text-sm text-gray-600 space-y-4">
              <p>
                One of the oldest and most widely applied remediation technologies consist in Pump & Treat (P&T) systems. Groundwater is pumped from wells located in the permeable aquifer layers to an above-ground treatment system that removes the contaminants.
              </p>
              <p>
                Pump and treat systems are also used to prevent contamination plumes from spreading and reaching drinking water, by pumping contaminated water toward the wells.
              </p>
              <p>
                The treatment system may consist of a single or combined cleanup methods depending on type of contaminants and their concentrations.
              </p>
              <p>
                Other than these, technologies that aim for the in-situ treatment of groundwater without the need for extraction are also applied.
              </p>
              <p>
                Veolia technologies usually applied in remediation projects are:
              </p>
            </div>

            {/* Technologies List */}
            <div className="space-y-2">
              {technologies.map((tech, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-800"></div>
                  <button 
                    onClick={() => onNavigate && onNavigate(tech.page)}
                    className="text-blue-600 underline hover:text-blue-800 text-sm font-medium"
                  >
                    {tech.name}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Pump & Treat Diagram */}
          <div className="flex flex-col items-center">
            <div className="bg-gray-50 rounded-lg p-4 w-full">
              <svg viewBox="0 0 450 300" className="w-full">
                {/* Background - 3D block perspective */}
                <defs>
                  <linearGradient id="soilGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#d4a574"/>
                    <stop offset="100%" stopColor="#a87c4f"/>
                  </linearGradient>
                </defs>
                
                {/* Main soil block - 3D effect */}
                <polygon points="50,80 400,80 450,130 450,280 50,280 50,80" fill="url(#soilGradient)"/>
                <polygon points="50,80 400,80 450,130 100,130" fill="#c9956c"/>
                <polygon points="400,80 450,130 450,280 400,230" fill="#b8845a"/>
                
                {/* Surface features */}
                {/* Creek */}
                <path d="M80,85 Q120,75 160,90" stroke="#60a5fa" strokeWidth="8" fill="none"/>
                <text x="100" y="75" fontSize="9" fill="#374151" fontWeight="bold">CREEK</text>
                
                {/* Treatment Building */}
                <rect x="320" y="60" width="70" height="50" fill="#6b7280" rx="2"/>
                <rect x="325" y="65" width="60" height="40" fill="#9ca3af"/>
                <text x="325" y="85" fontSize="7" fill="#374151">TREATMENT</text>
                <text x="330" y="95" fontSize="7" fill="#374151">BUILDING</text>
                
                {/* Discharge Pipe */}
                <line x1="200" y1="95" x2="320" y2="85" stroke="#374151" strokeWidth="4"/>
                <text x="220" y="88" fontSize="8" fill="#374151">DISCHARGE PIPE</text>
                
                {/* Extraction Wells */}
                <text x="200" y="115" fontSize="8" fill="#374151">EXTRACTION WELLS</text>
                
                {/* Wells - vertical lines going down */}
                <rect x="180" y="120" width="6" height="100" fill="#374151"/>
                <rect x="220" y="120" width="6" height="110" fill="#374151"/>
                <rect x="260" y="120" width="6" height="95" fill="#374151"/>
                
                {/* Contamination Plume */}
                <ellipse cx="220" cy="220" rx="100" ry="40" fill="#9ca3af" opacity="0.6"/>
                <text x="195" y="225" fontSize="10" fill="#4b5563" fontWeight="bold">PLUME</text>
                
                {/* Flow arrows showing water movement toward wells */}
                <path d="M130,200 Q150,190 175,200" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)"/>
                <path d="M310,200 Q290,190 270,200" stroke="#374151" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)"/>
                <path d="M140,230 Q160,220 175,225" stroke="#374151" strokeWidth="1.5" fill="none"/>
                <path d="M300,230 Q280,220 265,225" stroke="#374151" strokeWidth="1.5" fill="none"/>
                
                {/* Upward arrows in wells */}
                <path d="M183,180 L183,140" stroke="#60a5fa" strokeWidth="2"/>
                <polygon points="183,140 179,148 187,148" fill="#60a5fa"/>
                <path d="M223,190 L223,140" stroke="#60a5fa" strokeWidth="2"/>
                <polygon points="223,140 219,148 227,148" fill="#60a5fa"/>
                <path d="M263,175 L263,140" stroke="#60a5fa" strokeWidth="2"/>
                <polygon points="263,140 259,148 267,148" fill="#60a5fa"/>
                
                {/* Aquifer layer indication */}
                <rect x="50" y="170" width="350" height="3" fill="#78716c" opacity="0.5"/>
              </svg>
            </div>
            <p className="text-sm text-gray-600 text-center mt-2">
              <span className="font-semibold">Simplified Pump & Treat scheme.</span> Source: <span className="text-blue-600 underline">EPA, 2020</span>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center pt-8 border-t border-gray-200 mt-8">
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

          {/* Right - World Map with France and Taiwan highlighted */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 200" className="w-full">
                <rect fill="#f9fafb" width="400" height="200"/>
                {/* Europe/France - highlighted */}
                <path d="M170,50 L195,45 L205,75 L195,95 L170,90 L162,70 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Other Europe */}
                <path d="M195,50 L230,45 L240,75 L225,90 L195,80 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Africa */}
                <path d="M180,100 L220,95 L235,150 L200,175 L165,160 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Asia */}
                <path d="M260,40 L340,35 L360,85 L340,110 L280,105 L260,75 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Taiwan - highlighted */}
                <ellipse cx="345" cy="95" rx="8" ry="12" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* North America */}
                <path d="M30,30 L100,25 L115,75 L90,100 L30,90 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* South America */}
                <path d="M70,110 L105,105 L115,160 L90,185 L60,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Australia */}
                <path d="M320,140 L365,135 L375,165 L355,180 L320,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Labels */}
                <text x="130" y="70" fontSize="9" fill="#374151">GRS Valtech</text>
                <text x="310" y="120" fontSize="9" fill="#374151">Apollotech</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference BUs</p>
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

            {/* Air Sparging Diagram */}
            <div className="bg-white border border-gray-300 rounded-lg p-4">
              <svg viewBox="0 0 400 320" className="w-full">
                {/* Background */}
                <rect fill="#ffffff" width="400" height="320"/>
                
                {/* Air Compressor */}
                <rect x="20" y="20" width="60" height="40" fill="#6b7280" rx="2"/>
                <text x="30" y="35" fontSize="7" fill="white">AIR</text>
                <text x="25" y="47" fontSize="7" fill="white">COMPRESSOR</text>
                
                {/* Flow controls */}
                <rect x="120" y="25" width="50" height="15" fill="#9ca3af" rx="2"/>
                <text x="125" y="35" fontSize="6" fill="#374151">FLOWMETER</text>
                <rect x="120" y="45" width="60" height="15" fill="#9ca3af" rx="2"/>
                <text x="122" y="55" fontSize="6" fill="#374151">PRESSURE GAGE</text>
                <rect x="190" y="45" width="50" height="15" fill="#9ca3af" rx="2"/>
                <text x="195" y="55" fontSize="6" fill="#374151">REGULATOR</text>
                
                {/* Discharge */}
                <rect x="20" y="80" width="60" height="30" fill="#0ea5e9" rx="2"/>
                <text x="25" y="93" fontSize="6" fill="white">DISCHARGE</text>
                
                {/* Vapour Treatment Unit */}
                <rect x="20" y="120" width="60" height="40" fill="#6b7280" rx="2"/>
                <text x="25" y="135" fontSize="6" fill="white">VAPOUR</text>
                <text x="22" y="145" fontSize="6" fill="white">TREATMENT</text>
                <text x="35" y="155" fontSize="6" fill="white">UNIT</text>
                
                {/* Vacuum Pump */}
                <rect x="100" y="100" width="50" height="30" fill="#9ca3af" rx="2"/>
                <text x="107" y="115" fontSize="6" fill="#374151">VACUUM</text>
                <text x="112" y="125" fontSize="6" fill="#374151">PUMP</text>
                
                {/* Vacuum Gage */}
                <rect x="170" y="80" width="50" height="20" fill="#9ca3af" rx="2"/>
                <text x="173" y="93" fontSize="6" fill="#374151">VACUUM GAGE</text>
                
                {/* Ground surface */}
                <rect x="0" y="170" width="400" height="5" fill="#84cc16"/>
                
                {/* Unsaturated Zone */}
                <rect x="0" y="175" width="400" height="50" fill="#d4a574" opacity="0.6"/>
                <text x="10" y="195" fontSize="7" fill="#374151">UNSATURATED (VADOSE) ZONE</text>
                
                {/* Ground water table line */}
                <line x1="0" y1="225" x2="400" y2="225" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="5,3"/>
                <text x="10" y="250" fontSize="7" fill="#0369a1">GROUND WATER</text>
                <text x="10" y="260" fontSize="7" fill="#0369a1">TABLE</text>
                
                {/* Saturated Zone */}
                <rect x="0" y="225" width="400" height="95" fill="#bae6fd" opacity="0.4"/>
                <text x="10" y="300" fontSize="8" fill="#0369a1" fontWeight="bold">SATURATED ZONE</text>
                
                {/* Air Injection Well */}
                <rect x="150" y="120" width="6" height="160" fill="#374151"/>
                <text x="125" y="145" fontSize="6" fill="#374151">AIR INJECTION</text>
                <text x="135" y="155" fontSize="6" fill="#374151">WELL</text>
                
                {/* Vapour Extraction Well */}
                <rect x="300" y="120" width="6" height="100" fill="#374151"/>
                <text x="280" y="145" fontSize="6" fill="#374151">VAPOUR</text>
                <text x="275" y="155" fontSize="6" fill="#374151">EXTRACTION</text>
                <text x="285" y="165" fontSize="6" fill="#374151">WELL</text>
                
                {/* Ground water monitoring well */}
                <rect x="350" y="170" width="4" height="80" fill="#374151"/>
                <text x="335" y="130" fontSize="5" fill="#374151">GROUND</text>
                <text x="335" y="138" fontSize="5" fill="#374151">WATER</text>
                <text x="330" y="146" fontSize="5" fill="#374151">MONITORING</text>
                <text x="340" y="154" fontSize="5" fill="#374151">WELL</text>
                
                {/* Contaminated flow */}
                <ellipse cx="280" cy="260" rx="40" ry="20" fill="#f97316" opacity="0.4"/>
                <text x="260" y="245" fontSize="6" fill="#374151">CONTAMINATED</text>
                <text x="275" y="255" fontSize="6" fill="#374151">FLOW</text>
                
                {/* Free Liquid VOC */}
                <ellipse cx="200" cy="250" rx="30" ry="12" fill="#ef4444" opacity="0.6"/>
                <text x="175" y="250" fontSize="5" fill="#7f1d1d">FREE LIQUID VOC</text>
                
                {/* Dissolved VOCs Plume */}
                <ellipse cx="250" cy="280" rx="80" ry="25" fill="#fbbf24" opacity="0.4"/>
                <text x="200" y="282" fontSize="7" fill="#92400e">DISSOLVED VOCs PLUME</text>
                
                {/* Vapour flow arrows */}
                <text x="240" y="200" fontSize="6" fill="#374151">VAPOUR</text>
                <text x="245" y="210" fontSize="6" fill="#374151">FLOW</text>
                <path d="M260 215 L290 190" stroke="#374151" strokeWidth="1"/>
                
                {/* Sparged Air bubbles */}
                <circle cx="153" cy="270" r="4" fill="#60a5fa" opacity="0.6"/>
                <circle cx="157" cy="260" r="3" fill="#60a5fa" opacity="0.6"/>
                <circle cx="149" cy="255" r="4" fill="#60a5fa" opacity="0.6"/>
                <circle cx="155" cy="245" r="3" fill="#60a5fa" opacity="0.6"/>
                <text x="165" y="285" fontSize="6" fill="#374151">SPARGED</text>
                <text x="175" y="295" fontSize="6" fill="#374151">AIR</text>
                
                {/* Ground water flow arrow */}
                <text x="150" y="315" fontSize="7" fill="#374151">GROUND WATER FLOW</text>
                <line x1="260" y1="312" x2="300" y2="312" stroke="#374151" strokeWidth="1.5"/>
                <polygon points="300,309 310,312 300,315" fill="#374151"/>
                
                {/* Connection lines */}
                <line x1="80" y1="40" x2="120" y2="35" stroke="#374151" strokeWidth="1"/>
                <line x1="153" y1="60" x2="153" y2="120" stroke="#374151" strokeWidth="1"/>
                <line x1="80" y1="100" x2="100" y2="110" stroke="#374151" strokeWidth="1"/>
                <line x1="150" y1="115" x2="170" y2="90" stroke="#374151" strokeWidth="1"/>
              </svg>
              <p className="text-sm text-gray-600 text-center mt-2">
                <span className="font-semibold">Air Sparging principle.</span> Source: <span className="text-blue-600 underline">Semer, Adams, Reddy, 1998</span>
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

// ==================== PAGE 16 - AIR STRIPPING ====================
function Page16AirStripping({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'None' },
    { label: 'Type of process', value: 'Physical, Chemical' },
    { label: 'Type of application', value: 'On site, Offsite' },
    { label: 'Target pollutants', value: 'VOC' },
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
        <h1 className="text-3xl font-bold text-gray-800 underline">Air Stripping</h1>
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

          {/* Right - World Map with France and Taiwan highlighted */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 200" className="w-full">
                <rect fill="#f9fafb" width="400" height="200"/>
                {/* Europe/France - highlighted */}
                <path d="M170,50 L195,45 L205,75 L195,95 L170,90 L162,70 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Other Europe */}
                <path d="M195,50 L230,45 L240,75 L225,90 L195,80 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Africa */}
                <path d="M180,100 L220,95 L235,150 L200,175 L165,160 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Asia */}
                <path d="M260,40 L340,35 L360,85 L340,110 L280,105 L260,75 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Taiwan - highlighted */}
                <ellipse cx="345" cy="95" rx="8" ry="12" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* North America */}
                <path d="M30,30 L100,25 L115,75 L90,100 L30,90 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* South America */}
                <path d="M70,110 L105,105 L115,160 L90,185 L60,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Australia */}
                <path d="M320,140 L365,135 L375,165 L355,180 L320,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Labels */}
                <text x="130" y="70" fontSize="9" fill="#374151">GRS Valtech</text>
                <text x="310" y="120" fontSize="9" fill="#374151">Apollotech</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Air Stripping Diagram */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <svg viewBox="0 0 300 400" className="w-full">
                {/* Background */}
                <rect fill="#eff6ff" width="300" height="400"/>
                
                {/* Tower structure */}
                <rect x="80" y="60" width="140" height="300" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2"/>
                
                {/* Top section - vapors */}
                <rect x="80" y="60" width="140" height="50" fill="#bfdbfe"/>
                <text x="95" y="40" fontSize="8" fill="#374151">Rising Air and</text>
                <text x="85" y="50" fontSize="8" fill="#374151">Vapors to Treatment</text>
                <path d="M150 60 L150 30 L170 10" stroke="#374151" strokeWidth="1.5" fill="none"/>
                <polygon points="170,10 165,18 172,16" fill="#374151"/>
                
                {/* Contaminated water input */}
                <text x="10" y="90" fontSize="7" fill="#374151">Contaminated</text>
                <text x="10" y="100" fontSize="7" fill="#374151">Water Enters</text>
                <text x="10" y="110" fontSize="7" fill="#374151">Air Stripper</text>
                <path d="M70 100 L80 100" stroke="#0ea5e9" strokeWidth="3"/>
                <polygon points="80,97 90,100 80,103" fill="#0ea5e9"/>
                
                {/* Spray nozzles */}
                <line x1="100" y1="120" x2="200" y2="120" stroke="#0284c7" strokeWidth="2"/>
                <circle cx="120" cy="120" r="3" fill="#0284c7"/>
                <circle cx="150" cy="120" r="3" fill="#0284c7"/>
                <circle cx="180" cy="120" r="3" fill="#0284c7"/>
                
                {/* Water spray label */}
                <text x="210" y="115" fontSize="7" fill="#374151">Water is Sprayed Over</text>
                <text x="215" y="125" fontSize="7" fill="#374151">Packing Material</text>
                
                {/* Packing material zone */}
                <rect x="90" y="140" width="120" height="180" fill="#94a3b8" opacity="0.3"/>
                
                {/* Packing material elements */}
                {Array.from({length: 12}).map((_, row) => (
                  Array.from({length: 6}).map((_, col) => (
                    <ellipse 
                      key={`${row}-${col}`}
                      cx={105 + col * 18 + (row % 2) * 9} 
                      cy={155 + row * 14} 
                      rx="6" 
                      ry="4" 
                      fill="#64748b" 
                      opacity="0.6"
                    />
                  ))
                ))}
                
                {/* Packing Material label */}
                <text x="20" y="220" fontSize="8" fill="#374151">Packing</text>
                <text x="20" y="230" fontSize="8" fill="#374151">Material</text>
                <line x1="55" y1="225" x2="90" y2="225" stroke="#374151" strokeWidth="1"/>
                
                {/* Water trickles label */}
                <text x="215" y="200" fontSize="7" fill="#374151">Water Trickles</text>
                <text x="215" y="210" fontSize="7" fill="#374151">Through the Packing</text>
                <text x="215" y="220" fontSize="7" fill="#374151">Material</text>
                
                {/* Water droplets/trickles */}
                {Array.from({length: 8}).map((_, i) => (
                  <path 
                    key={i}
                    d={`M${110 + i * 12} 140 Q${113 + i * 12} 200 ${108 + i * 12} 320`}
                    stroke="#60a5fa"
                    strokeWidth="1"
                    fill="none"
                    opacity="0.5"
                  />
                ))}
                
                {/* Air blown in */}
                <text x="10" y="340" fontSize="8" fill="#374151">Air</text>
                <text x="10" y="350" fontSize="8" fill="#374151">Blown In</text>
                <path d="M50 345 L80 345" stroke="#374151" strokeWidth="2"/>
                <polygon points="80,342 90,345 80,348" fill="#374151"/>
                
                {/* Rising air arrows */}
                <path d="M120 340 L120 150" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="4,2"/>
                <path d="M150 340 L150 150" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="4,2"/>
                <path d="M180 340 L180 150" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="4,2"/>
                
                {/* Bottom - cleaned water out */}
                <rect x="80" y="330" width="140" height="30" fill="#bfdbfe"/>
                <text x="210" y="365" fontSize="8" fill="#374151">Cleaned</text>
                <text x="210" y="375" fontSize="8" fill="#374151">Water Out</text>
                <path d="M220 355 L220 385 L250 385" stroke="#0ea5e9" strokeWidth="2"/>
                <polygon points="250,382 260,385 250,388" fill="#0ea5e9"/>
              </svg>
              <p className="text-sm text-gray-600 text-center mt-2">
                <span className="font-semibold">Air Stripping principle.</span> Source: <span className="text-blue-600 underline">Clu-in, 2012</span>
              </p>
            </div>

            {/* Description Text */}
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                Air stripping is the process of moving air through contaminated groundwater or surface water in an above-ground treatment system. Air stripping removes volatile organic compounds, which can change from a liquid to a vapor (a gas). The air passing through contaminated water helps evaporate VOCs faster. After treating the water, the air and chemical vapors are collected, and the vapors are either removed or vented outside if VOC levels are low enough. Air stripping is commonly used to treat groundwater as part of the "pump and treat" cleanup method.
              </p>
              <p>
                Air stripping uses either an air stripper or aeration tank to force air through contaminated water and evaporate VOCs. The most common type of air stripper is a packed-column air stripper, which is a tall tank filled with pieces of plastic, steel, or ceramic packing material.
              </p>
              <p>
                Contaminated water is pumped above ground and into the top of the tank and sprayed over the top of the packing material. The water trickles downward through the spaces between the packing material, forming a thin film of water that increases its exposure to air blown in at the bottom of the tank.
              </p>
              <p>
                Rising air and vapors accumulate at the top of the air stripper or aeration tank where they are collected for release or treatment. Treated water flows to the bottom, where it is collected and tested to make sure it meets cleanup requirements. The water may be further treated, if necessary, to achieve required levels.
              </p>
              <p>
                Clean water may be pumped back underground, into local surface waters, or to the municipal wastewater treatment plant. The size and type of air stripper used will depend on the types and amounts of contaminants as well as the quantity of water requiring treatment.
              </p>
              <p>
                Air Stripping is applicable to treat dissolved VOC (concentrations up to solubility).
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
              <li>Safe, reliable and proven technique</li>
              <li>Easy to install and widely available equipment</li>
              <li>Relatively fast technique under optimal condition</li>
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
              <li>Efficiency is directly related to groundwater inflow, which depends on the characteristics of the pump & treat system</li>
              <li>Large equipment (e.g. tall aeration tanks) may be necessary</li>
              <li>Buildup of mineral deposits or algae on the packing material may require frequent removal</li>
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
          
          <div className="text-center py-4">
            <p className="text-sm text-gray-600">
              Treatment by Air Stripping can remove up to 
              <span className="text-6xl font-bold text-cyan-500 mx-2">99%</span>
              of dissolved volatile organics in water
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

// ==================== PAGE 17 - ACTIVATED CARBON ====================
function Page17ActivatedCarbon({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'GAC, PAC' },
    { label: 'Type of process', value: 'Physical, Chemical' },
    { label: 'Type of application', value: 'On site, Offsite' },
    { label: 'Target pollutants', value: 'VOC, BTEX, PAH, Light TPH, Heavy TPH, PCB, Dioxins' },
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

          {/* Right - Europe Map with suppliers */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 250" className="w-full">
                <rect fill="#f9fafb" width="400" height="250"/>
                {/* UK */}
                <path d="M120,70 L145,65 L152,95 L143,110 L120,105 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* France - highlighted */}
                <path d="M145,110 L180,105 L190,145 L175,170 L140,160 L135,130 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Spain */}
                <path d="M110,160 L155,155 L165,195 L135,210 L100,195 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Germany */}
                <path d="M180,80 L225,75 L235,115 L215,130 L180,120 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Belgium/Netherlands - highlighted */}
                <path d="M160,75 L180,72 L185,90 L170,95 L158,88 Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1"/>
                {/* Scandinavia */}
                <path d="M210,25 L260,20 L280,65 L255,90 L220,80 L210,50 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Italy */}
                <path d="M195,135 L215,130 L225,180 L210,200 L190,175 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Eastern Europe */}
                <path d="M235,75 L310,70 L325,130 L290,150 L235,135 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Supplier Labels */}
                <text x="185" y="55" fontSize="9" fill="#0ea5e9">Logisticon</text>
                <text x="175" y="80" fontSize="9" fill="#0ea5e9">Desotec</text>
                <text x="100" y="145" fontSize="8" fill="#0ea5e9">Plug & Sorb (SARP/</text>
                <text x="100" y="157" fontSize="8" fill="#0ea5e9">Veolia)</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference suppliers</p>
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

            {/* Activated Carbon Diagram */}
            <div className="bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 350 280" className="w-full">
                {/* Background */}
                <rect fill="#f9fafb" width="350" height="280"/>
                
                {/* Activated carbon granules pile */}
                <ellipse cx="120" cy="180" rx="80" ry="50" fill="#374151"/>
                <ellipse cx="130" cy="165" rx="70" ry="40" fill="#4b5563"/>
                <ellipse cx="125" cy="155" rx="60" ry="30" fill="#6b7280"/>
                
                {/* Granule texture */}
                {Array.from({length: 15}).map((_, i) => (
                  <circle 
                    key={i} 
                    cx={80 + Math.random() * 90} 
                    cy={140 + Math.random() * 60} 
                    r={3 + Math.random() * 5} 
                    fill="#1f2937" 
                    opacity="0.6"
                  />
                ))}
                
                <text x="60" y="240" fontSize="10" fill="#374151">Activated carbon granules</text>
                
                {/* Single granule detail - zoomed view */}
                <circle cx="270" cy="140" r="50" fill="#4b5563" stroke="#374151" strokeWidth="2"/>
                
                {/* Pores in granule */}
                <circle cx="255" cy="125" r="8" fill="#1f2937"/>
                <circle cx="280" cy="130" r="6" fill="#1f2937"/>
                <circle cx="265" cy="150" r="7" fill="#1f2937"/>
                <circle cx="285" cy="155" r="5" fill="#1f2937"/>
                <circle cx="250" cy="145" r="4" fill="#1f2937"/>
                
                <text x="305" y="125" fontSize="8" fill="#374151">Pores</text>
                <line x1="295" y1="125" x2="285" y2="130" stroke="#374151" strokeWidth="0.5"/>
                
                {/* Contaminants and Vapors coming in */}
                <text x="240" y="40" fontSize="9" fill="#374151">Contaminants and Vapors</text>
                
                {/* Vapor arrows */}
                <path d="M260 50 Q265 70 270 90" stroke="#f59e0b" strokeWidth="2" fill="none"/>
                <path d="M280 55 Q285 75 285 95" stroke="#f59e0b" strokeWidth="2" fill="none"/>
                <path d="M300 50 Q295 70 290 90" stroke="#f59e0b" strokeWidth="2" fill="none"/>
                
                {/* Vapor dots */}
                <circle cx="268" cy="85" r="3" fill="#f59e0b"/>
                <circle cx="283" cy="90" r="3" fill="#f59e0b"/>
                <circle cx="293" cy="85" r="3" fill="#f59e0b"/>
                
                {/* Activated Carbon label */}
                <text x="290" y="165" fontSize="8" fill="#374151">Activated Carbon</text>
                
                {/* Bottom text - sorbed contaminants */}
                <text x="200" y="220" fontSize="9" fill="#f59e0b">Contaminants and vapors</text>
                <text x="200" y="235" fontSize="9" fill="#f59e0b">sorbed to activated carbon</text>
                
                {/* Sorbed particles on surface */}
                <circle cx="240" cy="160" r="3" fill="#f59e0b"/>
                <circle cx="250" cy="170" r="2" fill="#f59e0b"/>
                <circle cx="295" cy="145" r="2" fill="#f59e0b"/>
                <circle cx="275" cy="180" r="3" fill="#f59e0b"/>
              </svg>
              <p className="text-sm text-gray-600 text-center mt-2">
                <span className="font-semibold">Carbon adsorption principle.</span> Source: <span className="text-blue-600 underline">USEPA 2012</span>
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
          
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              PAC-GAC systems may achieve 
              <span className="text-5xl font-bold text-gray-400 mx-2">95-98%</span>
              removal rates for concentrations between 
              <span className="text-4xl font-bold text-orange-400 mx-2">500</span>
              to 
              <span className="text-4xl font-bold text-red-400 mx-2">2000 ppm</span>
            </p>
            
            <p className="text-sm text-gray-600 mt-4">
              According to a USEPA (2006) survey, PAC- GAC system flow rates can range from 
              <span className="text-5xl font-bold text-cyan-400 mx-2">170</span>
              to 
              <span className="text-5xl font-bold text-cyan-500 mx-2">102 000</span>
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

          {/* Right - World Map with France and Taiwan highlighted */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 200" className="w-full">
                <rect fill="#f9fafb" width="400" height="200"/>
                {/* Europe/France - highlighted */}
                <path d="M170,50 L195,45 L205,75 L195,95 L170,90 L162,70 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Other Europe */}
                <path d="M195,50 L230,45 L240,75 L225,90 L195,80 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Africa */}
                <path d="M180,100 L220,95 L235,150 L200,175 L165,160 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Asia */}
                <path d="M260,40 L340,35 L360,85 L340,110 L280,105 L260,75 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Taiwan - highlighted */}
                <ellipse cx="345" cy="95" rx="8" ry="12" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* North America */}
                <path d="M30,30 L100,25 L115,75 L90,100 L30,90 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* South America */}
                <path d="M70,110 L105,105 L115,160 L90,185 L60,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Australia */}
                <path d="M320,140 L365,135 L375,165 L355,180 L320,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Labels */}
                <text x="130" y="70" fontSize="9" fill="#374151">GRS Valtech</text>
                <text x="310" y="120" fontSize="9" fill="#374151">Apollotech</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Ion Exchange Resin Diagram */}
            <div className="bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 350 320" className="w-full">
                {/* Background */}
                <rect fill="#f9fafb" width="350" height="320"/>
                
                {/* Water Out arrow */}
                <text x="160" y="25" fontSize="9" fill="#374151">Water</text>
                <text x="170" y="38" fontSize="9" fill="#374151">Out</text>
                <line x1="175" y1="45" x2="175" y2="70" stroke="#374151" strokeWidth="2"/>
                <polygon points="175,45 170,55 180,55" fill="#374151"/>
                
                {/* Tank - cylindrical shape */}
                <ellipse cx="175" cy="85" rx="80" ry="20" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="2"/>
                <rect x="95" y="85" width="160" height="150" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="2"/>
                <ellipse cx="175" cy="235" rx="80" ry="20" fill="#d1d5db" stroke="#9ca3af" strokeWidth="2"/>
                
                {/* Resin beads inside tank */}
                {Array.from({length: 8}).map((_, row) => (
                  Array.from({length: 7}).map((_, col) => (
                    <circle 
                      key={`${row}-${col}`}
                      cx={115 + col * 18} 
                      cy={110 + row * 15} 
                      r="6" 
                      fill="#fbbf24" 
                      stroke="#f59e0b"
                      strokeWidth="1"
                    />
                  ))
                ))}
                
                {/* Resin In arrow */}
                <text x="280" y="130" fontSize="9" fill="#374151">Resin In</text>
                <line x1="255" y1="130" x2="275" y2="130" stroke="#374151" strokeWidth="2"/>
                <polygon points="255,127 245,130 255,133" fill="#374151"/>
                
                {/* Flow Direction arrow (red) */}
                <text x="165" y="180" fontSize="8" fill="#ef4444">Flow Direction</text>
                <line x1="175" y1="145" x2="175" y2="165" stroke="#ef4444" strokeWidth="2"/>
                <polygon points="175,165 170,155 180,155" fill="#ef4444"/>
                
                {/* RESIN OUT label and description */}
                <text x="10" y="180" fontSize="9" fill="#374151" fontWeight="bold">RESIN OUT</text>
                <text x="10" y="195" fontSize="7" fill="#6b7280">Unscreened sub-surface</text>
                <text x="10" y="205" fontSize="7" fill="#6b7280">lateral to remove bottom</text>
                <text x="10" y="215" fontSize="7" fill="#6b7280">layer of resin during</text>
                <text x="10" y="225" fontSize="7" fill="#6b7280">resin replacement /</text>
                <text x="10" y="235" fontSize="7" fill="#6b7280">addition steps.</text>
                
                {/* Arrows showing resin out */}
                <line x1="120" y1="230" x2="100" y2="245" stroke="#374151" strokeWidth="1.5"/>
                <line x1="140" y1="235" x2="120" y2="255" stroke="#374151" strokeWidth="1.5"/>
                <line x1="160" y1="235" x2="150" y2="260" stroke="#374151" strokeWidth="1.5"/>
                <line x1="180" y1="235" x2="175" y2="260" stroke="#374151" strokeWidth="1.5"/>
                <line x1="200" y1="235" x2="200" y2="260" stroke="#374151" strokeWidth="1.5"/>
                <line x1="220" y1="230" x2="230" y2="250" stroke="#374151" strokeWidth="1.5"/>
                
                {/* Water In arrow */}
                <text x="155" y="290" fontSize="9" fill="#374151">Water In</text>
                <line x1="175" y1="270" x2="175" y2="250" stroke="#374151" strokeWidth="2"/>
                <polygon points="175,250 170,260 180,260" fill="#374151"/>
              </svg>
              <p className="text-sm text-gray-600 text-center mt-2">
                <span className="font-semibold">Ion exchange resin unit.</span> Source: <span className="text-blue-600 underline">Clu-in, 2013</span>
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

// ==================== PAGE 19 - MPPE MACRO POROUS POLYMER EXTRACTION ====================
function Page19MPPE({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'MPPE' },
    { label: 'Type of process', value: 'Physical, Chemical' },
    { label: 'Type of application', value: 'On site, Offsite' },
    { label: 'Target pollutants', value: 'VOC, BTEX, PAH, Mercury, can be adjusted to specific compounds' },
    { label: 'Reference BUs', value: 'Veolia MPPE (Netherlands)' },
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
      company: 'Veolia MPPE (Netherlands)',
      people: [
        { name: 'Jeroen Boom', phone: '+31 6 51070089', email: 'jeroen.boom@veolia.com' }
      ]
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-2xl font-bold text-gray-800 underline">MPPE - Macro Porous Polymer Extraction</h1>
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

          {/* Right - Europe Map with Netherlands highlighted */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 250" className="w-full">
                <rect fill="#f9fafb" width="400" height="250"/>
                {/* UK */}
                <path d="M120,70 L145,65 L152,95 L143,110 L120,105 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* France */}
                <path d="M145,110 L180,105 L190,145 L175,170 L140,160 L135,130 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Spain */}
                <path d="M110,160 L155,155 L165,195 L135,210 L100,195 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Germany */}
                <path d="M180,80 L225,75 L235,115 L215,130 L180,120 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Netherlands - highlighted */}
                <path d="M160,75 L180,72 L185,90 L170,95 L158,88 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Scandinavia */}
                <path d="M210,25 L260,20 L280,65 L255,90 L220,80 L210,50 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Italy */}
                <path d="M195,135 L215,130 L225,180 L210,200 L190,175 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Eastern Europe */}
                <path d="M235,75 L310,70 L325,130 L290,150 L235,135 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Label */}
                <text x="120" y="95" fontSize="9" fill="#374151">Veolia MPPE</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference BUs</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                In the MPPE process, hydrocarbon-contaminated water is passed through a column packed with MPPE particles. The particles are porous polymer beads, which contain a specific extraction liquid immobilized in the pores of the MPPE particle. The immobilized extraction liquid removes the hydrocarbons from the water. Only Hydrocarbons that have affinity for the extraction liquid are removed. The purified water can either be reused or discharged.
              </p>
              <p>
                Periodical in situ regeneration of the extraction liquid is accomplished by stripping the hydrocarbons with low-pressure steam (0,5 bar, with the steam temperature being the extraction factor). The stripped hydrocarbons are condensed and then separated from the water phase by gravity. The almost 100% pure hydrocarbon phase is recovered, removed from the system and ready for use/reuse or disposal. The condensed aqueous phase is recycled within the system. The application of two columns allows continuous operation with simultaneous extraction and regeneration.
              </p>
              <p>
                A typical cycle is one hour of extraction and one hour of regeneration. TSS (solids) and dusts are the enemies of this process, which will fill the pores and create the need for renewing and regeneration of porous media. The operation duration before the need for regeneration is between 2 to 5 years according to cleanness of the water. The lifetime of these particles is very long, 20-30 years, before the need for destruction by incineration.
              </p>
              <p>
                Up to NAPL (pure product) can be treated with MPPE but saturation will be reached faster with higher concentration.
              </p>
            </div>

            {/* MPPE Process Diagram */}
            <div className="bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 320" className="w-full">
                {/* Background */}
                <rect fill="#f9fafb" width="400" height="320"/>
                
                {/* Steam input - top left */}
                <text x="100" y="25" fontSize="9" fill="#374151">Steam</text>
                <line x1="110" y1="30" x2="110" y2="50" stroke="#ef4444" strokeWidth="2"/>
                
                {/* Column 1 - Extraction mode */}
                <rect x="70" y="50" width="80" height="150" fill="#0ea5e9" rx="4"/>
                <text x="78" y="130" fontSize="8" fill="white">Column in</text>
                <text x="78" y="142" fontSize="8" fill="white">extraction</text>
                <text x="90" y="154" fontSize="8" fill="white">mode</text>
                {/* Beads inside */}
                {Array.from({length: 8}).map((_, row) => (
                  Array.from({length: 4}).map((_, col) => (
                    <circle 
                      key={`c1-${row}-${col}`}
                      cx={85 + col * 15} 
                      cy={70 + row * 15} 
                      r="4" 
                      fill="#60a5fa" 
                      stroke="#3b82f6"
                    />
                  ))
                ))}
                
                {/* Steam input - top right */}
                <text x="280" y="25" fontSize="9" fill="#374151">Steam</text>
                <line x1="290" y1="30" x2="290" y2="50" stroke="#ef4444" strokeWidth="2"/>
                
                {/* Column 2 - Regeneration mode */}
                <rect x="250" y="50" width="80" height="150" fill="#0ea5e9" rx="4"/>
                <text x="258" y="130" fontSize="8" fill="white">Column in</text>
                <text x="253" y="142" fontSize="8" fill="white">regeneration</text>
                <text x="270" y="154" fontSize="8" fill="white">mode</text>
                {/* Beads inside */}
                {Array.from({length: 8}).map((_, row) => (
                  Array.from({length: 4}).map((_, col) => (
                    <circle 
                      key={`c2-${row}-${col}`}
                      cx={265 + col * 15} 
                      cy={70 + row * 15} 
                      r="4" 
                      fill="#60a5fa" 
                      stroke="#3b82f6"
                    />
                  ))
                ))}
                
                {/* Condenser */}
                <rect x="350" y="80" width="40" height="80" fill="#6b7280" rx="2"/>
                <text x="352" y="125" fontSize="7" fill="white">Condenser</text>
                {/* Cooling coils */}
                <path d="M355 90 L385 90 M355 100 L385 100 M355 110 L385 110" stroke="#93c5fd" strokeWidth="2"/>
                
                {/* Pipes and connections */}
                {/* From column 2 to condenser */}
                <line x1="330" y1="100" x2="350" y2="100" stroke="#ef4444" strokeWidth="2"/>
                
                {/* From condenser down */}
                <line x1="370" y1="160" x2="370" y2="220" stroke="#0ea5e9" strokeWidth="2"/>
                
                {/* Condensed steam recycle line */}
                <path d="M370 220 L200 220 L200 250" stroke="#0ea5e9" strokeWidth="2" fill="none"/>
                <text x="200" y="240" fontSize="8" fill="#374151">Condensed steam recycle</text>
                
                {/* Organics & Water output - bottom left */}
                <text x="30" y="235" fontSize="8" fill="#374151">Organics & Water</text>
                <line x1="110" y1="200" x2="110" y2="230" stroke="#0ea5e9" strokeWidth="2"/>
                <polygon points="110,230 105,220 115,220" fill="#0ea5e9"/>
                
                {/* Play button for recycle */}
                <circle cx="110" cy="250" r="15" fill="#6b7280"/>
                <polygon points="105,245 120,250 105,255" fill="white"/>
                
                {/* Output products - bottom right */}
                <rect x="280" y="260" width="30" height="40" fill="#78716c"/>
                <text x="275" y="315" fontSize="7" fill="#374151">Heavy</text>
                <text x="272" y="325" fontSize="7" fill="#374151">organics</text>
                <text x="272" y="335" fontSize="7" fill="#374151">for reuse</text>
                
                <rect x="320" y="270" width="25" height="30" fill="#fbbf24"/>
                <text x="318" y="315" fontSize="7" fill="#374151">Light</text>
                <text x="312" y="325" fontSize="7" fill="#374151">organics</text>
                <text x="312" y="335" fontSize="7" fill="#374151">for reuse</text>
                
                <rect x="355" y="275" width="25" height="25" fill="#60a5fa"/>
                <text x="355" y="315" fontSize="7" fill="#374151">Clean</text>
                <text x="355" y="325" fontSize="7" fill="#374151">water</text>
                
                {/* Arrows showing flow */}
                <path d="M330 200 Q340 230 350 260" stroke="#374151" strokeWidth="1" fill="none" strokeDasharray="3,2"/>
                <path d="M330 200 Q345 235 355 270" stroke="#374151" strokeWidth="1" fill="none" strokeDasharray="3,2"/>
                <path d="M330 200 Q355 240 365 275" stroke="#374151" strokeWidth="1" fill="none" strokeDasharray="3,2"/>
              </svg>
              <p className="text-sm text-gray-600 text-center mt-2">
                <span className="font-semibold">MPPE Process.</span> Source: <span className="text-blue-600 underline">Veolia 2020</span>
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
              <li>Very high efficiency rates, with potentially iterative process that can reach &gt;99,99% removal rates.</li>
              <li>The system may be mobile and remotely operated.</li>
              <li>No-emissions system with low maintenance needs.</li>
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
              <li>Known in the market as an expensive technology, cost feasibility must be well proven</li>
              <li>Installation of the treatment plants is complex.</li>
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
          
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              <span className="text-5xl font-bold text-red-500">140</span>
              <span className="text-2xl font-bold text-red-500 ml-1">m³/h</span>
              <span className="ml-2">is the maximum treatment capacity, with versions starting at</span>
              <span className="text-3xl font-bold text-red-400 ml-2">3</span>
              <span className="text-xl font-bold text-red-400">m³/h</span>
            </p>
            
            <p className="text-sm text-gray-600">
              For pollutants of the BTEX and PAH groups, removal efficiency is usually greater than 
              <span className="text-6xl font-bold text-red-500 ml-2">99%</span>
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
                <div className="flex items-start gap-3">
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

// ==================== PAGE 20 - SOIL GAS REMEDIATION TECHNOLOGIES ====================
function Page20SoilGasIndex({ onNavigate }) {
  const technologies = [
    { name: 'Activated Carbon', page: 17 },
    { name: 'Biofilter', page: 21 },
    { name: 'Catalytic Oxidation', page: 22 },
    { name: 'Photolytic and Photocatalytic Oxidation', page: 23 },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">Soil Gas remediation technologies</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left - Description and Technologies List */}
          <div className="space-y-6">
            <div className="text-sm text-gray-600 space-y-4">
              <p>
                In soil remediation projects involving volatile to semi-volatile pollutants, it is often necessary to extract and treat these substances in their gas/vapor phase. This extraction is generally done via a <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(10)}>Soil Venting</span> extraction system.
              </p>
              <p>
                Soil Venting may be used by itself or in conjunction with another remediation technology that causes pollutants to volatilize. The gas phase is extracted and then sent to an on-site treatment system.
              </p>
              <p>
                The choice of treatment system depends on factors like the type of pollutants, their concentrations and off-gas flow rates. The soil gas remediation technologies usually applied by Veolia are:
              </p>
            </div>

            {/* Technologies List */}
            <div className="space-y-2">
              {technologies.map((tech, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-800"></div>
                  <button 
                    onClick={() => onNavigate && onNavigate(tech.page)}
                    className="text-blue-600 underline hover:text-blue-800 text-sm font-medium"
                  >
                    {tech.name}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Soil Venting 3D Diagram */}
          <div className="flex flex-col items-center">
            <div className="bg-gray-50 rounded-lg p-4 w-full">
              <svg viewBox="0 0 450 350" className="w-full">
                {/* Sky background */}
                <rect fill="#e0f2fe" width="450" height="100"/>
                
                {/* 3D Ground block - perspective view */}
                <defs>
                  <linearGradient id="vadoseGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#d4a574"/>
                    <stop offset="100%" stopColor="#a87c4f"/>
                  </linearGradient>
                  <linearGradient id="saturatedGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#60a5fa"/>
                    <stop offset="100%" stopColor="#3b82f6"/>
                  </linearGradient>
                </defs>
                
                {/* Top surface - 3D effect */}
                <polygon points="50,100 400,100 430,130 80,130" fill="#84cc16"/>
                
                {/* Vadose Zone - front face */}
                <polygon points="50,100 80,130 80,250 50,220" fill="#c9956c"/>
                <polygon points="80,130 430,130 430,250 80,250" fill="url(#vadoseGradient)"/>
                
                {/* Water table line */}
                <line x1="80" y1="250" x2="430" y2="250" stroke="#0ea5e9" strokeWidth="2"/>
                
                {/* Saturated Zone - front face */}
                <polygon points="50,220 80,250 80,320 50,290" fill="#2563eb"/>
                <polygon points="80,250 430,250 430,320 80,320" fill="url(#saturatedGradient)"/>
                
                {/* Right side faces */}
                <polygon points="400,100 430,130 430,320 400,290" fill="#b8845a"/>
                
                {/* Aboveground Treatment System */}
                <rect x="100" y="40" width="60" height="50" fill="#6b7280" rx="2"/>
                <rect x="105" y="45" width="50" height="40" fill="#9ca3af"/>
                <text x="105" y="65" fontSize="6" fill="#374151">Aboveground Treatment</text>
                <text x="120" y="75" fontSize="6" fill="#374151">System</text>
                
                {/* Tank/drum */}
                <ellipse cx="220" cy="85" rx="20" ry="10" fill="#3b82f6"/>
                <rect x="200" y="85" width="40" height="25" fill="#3b82f6"/>
                <ellipse cx="220" cy="110" rx="20" ry="8" fill="#2563eb"/>
                
                {/* Moisture Separator */}
                <rect x="340" y="70" width="50" height="40" fill="#f3f4f6" stroke="#9ca3af"/>
                <text x="342" y="95" fontSize="6" fill="#374151">Moisture Separator</text>
                
                {/* Surface Seal */}
                <rect x="350" y="115" width="40" height="15" fill="#78716c"/>
                <text x="360" y="125" fontSize="5" fill="white">Surface Seal</text>
                
                {/* Vapor Extraction Well */}
                <rect x="180" y="130" width="8" height="120" fill="#374151"/>
                <text x="145" y="175" fontSize="7" fill="#374151">Vapor Extraction Well</text>
                
                {/* Air/Vapor Flow arrows */}
                <path d="M188 200 Q200 180 220 175" stroke="#ef4444" strokeWidth="1.5" fill="none"/>
                <path d="M188 210 Q210 195 240 190" stroke="#ef4444" strokeWidth="1.5" fill="none"/>
                <text x="200" y="165" fontSize="6" fill="#ef4444">Air / Vapor Flow</text>
                
                <path d="M188 200 Q170 185 150 180" stroke="#ef4444" strokeWidth="1.5" fill="none"/>
                <path d="M188 210 Q160 200 140 195" stroke="#ef4444" strokeWidth="1.5" fill="none"/>
                <text x="120" y="165" fontSize="6" fill="#ef4444">Air / Vapor Flow</text>
                
                {/* Contaminant Plume */}
                <ellipse cx="200" cy="220" rx="80" ry="25" fill="#ef4444" opacity="0.4"/>
                <text x="160" y="225" fontSize="8" fill="#991b1b">Contaminant Plume</text>
                
                {/* Zone labels */}
                <text x="350" y="175" fontSize="8" fill="#374151">Vadose Zone</text>
                <text x="340" y="260" fontSize="7" fill="#0369a1">Water Table</text>
                <text x="340" y="290" fontSize="8" fill="#1e40af">Saturated Zone</text>
                
                {/* Connection pipes */}
                <line x1="160" y1="70" x2="200" y2="85" stroke="#374151" strokeWidth="2"/>
                <line x1="184" y1="130" x2="184" y2="95" stroke="#374151" strokeWidth="2"/>
                <line x1="240" y1="95" x2="340" y2="90" stroke="#374151" strokeWidth="2"/>
              </svg>
            </div>
            <p className="text-sm text-gray-600 text-center mt-2">
              <span className="font-semibold">Soil Venting scheme.</span> Source: <span className="text-blue-600 underline">Fallmouth, 2020</span>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center pt-8 border-t border-gray-200 mt-8">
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

          {/* Right - Europe Map with suppliers */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 250" className="w-full">
                <rect fill="#f9fafb" width="400" height="250"/>
                {/* UK */}
                <path d="M120,70 L145,65 L152,95 L143,110 L120,105 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* France - highlighted */}
                <path d="M145,110 L180,105 L190,145 L175,170 L140,160 L135,130 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Spain */}
                <path d="M110,160 L155,155 L165,195 L135,210 L100,195 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Germany */}
                <path d="M180,80 L225,75 L235,115 L215,130 L180,120 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Belgium/Netherlands - highlighted */}
                <path d="M160,75 L180,72 L185,90 L170,95 L158,88 Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1"/>
                {/* Scandinavia */}
                <path d="M210,25 L260,20 L280,65 L255,90 L220,80 L210,50 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Italy */}
                <path d="M195,135 L215,130 L225,180 L210,200 L190,175 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Eastern Europe */}
                <path d="M235,75 L310,70 L325,130 L290,150 L235,135 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Supplier Labels */}
                <text x="185" y="55" fontSize="9" fill="#0ea5e9">Logisticon</text>
                <text x="175" y="80" fontSize="9" fill="#0ea5e9">Desotec</text>
                <text x="100" y="135" fontSize="8" fill="#0ea5e9">Plug &</text>
                <text x="100" y="147" fontSize="8" fill="#0ea5e9">Sorb (SARP/</text>
                <text x="100" y="159" fontSize="8" fill="#0ea5e9">Veolia)</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference suppliers</p>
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

            {/* Activated Carbon Diagram */}
            <div className="bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 350 280" className="w-full">
                {/* Background */}
                <rect fill="#f9fafb" width="350" height="280"/>
                
                {/* Activated carbon granules pile */}
                <ellipse cx="120" cy="180" rx="80" ry="50" fill="#374151"/>
                <ellipse cx="130" cy="165" rx="70" ry="40" fill="#4b5563"/>
                <ellipse cx="125" cy="155" rx="60" ry="30" fill="#6b7280"/>
                
                {/* Granule texture */}
                {Array.from({length: 15}).map((_, i) => (
                  <circle 
                    key={i} 
                    cx={80 + (i % 5) * 20} 
                    cy={140 + Math.floor(i / 5) * 20} 
                    r={3 + (i % 3) * 2} 
                    fill="#1f2937" 
                    opacity="0.6"
                  />
                ))}
                
                <text x="60" y="240" fontSize="10" fill="#374151">Activated carbon granules</text>
                
                {/* Single granule detail - zoomed view */}
                <circle cx="270" cy="140" r="50" fill="#4b5563" stroke="#374151" strokeWidth="2"/>
                
                {/* Pores in granule */}
                <circle cx="255" cy="125" r="8" fill="#1f2937"/>
                <circle cx="280" cy="130" r="6" fill="#1f2937"/>
                <circle cx="265" cy="150" r="7" fill="#1f2937"/>
                <circle cx="285" cy="155" r="5" fill="#1f2937"/>
                <circle cx="250" cy="145" r="4" fill="#1f2937"/>
                
                <text x="305" y="125" fontSize="8" fill="#374151">Pores</text>
                <line x1="295" y1="125" x2="285" y2="130" stroke="#374151" strokeWidth="0.5"/>
                
                {/* Contaminants and Vapors coming in */}
                <text x="240" y="40" fontSize="9" fill="#374151">Contaminants and Vapors</text>
                
                {/* Vapor arrows */}
                <path d="M260 50 Q265 70 270 90" stroke="#f59e0b" strokeWidth="2" fill="none"/>
                <path d="M280 55 Q285 75 285 95" stroke="#f59e0b" strokeWidth="2" fill="none"/>
                <path d="M300 50 Q295 70 290 90" stroke="#f59e0b" strokeWidth="2" fill="none"/>
                
                {/* Vapor dots */}
                <circle cx="268" cy="85" r="3" fill="#f59e0b"/>
                <circle cx="283" cy="90" r="3" fill="#f59e0b"/>
                <circle cx="293" cy="85" r="3" fill="#f59e0b"/>
                
                {/* Activated Carbon label */}
                <text x="290" y="165" fontSize="8" fill="#374151">Activated Carbon</text>
                
                {/* Bottom text - sorbed contaminants */}
                <text x="200" y="220" fontSize="9" fill="#f59e0b">Contaminants and vapors</text>
                <text x="200" y="235" fontSize="9" fill="#f59e0b">sorbed to activated carbon</text>
                
                {/* Sorbed particles on surface */}
                <circle cx="240" cy="160" r="3" fill="#f59e0b"/>
                <circle cx="250" cy="170" r="2" fill="#f59e0b"/>
                <circle cx="295" cy="145" r="2" fill="#f59e0b"/>
                <circle cx="275" cy="180" r="3" fill="#f59e0b"/>
              </svg>
              <p className="text-sm text-gray-600 text-center mt-2">
                <span className="font-semibold">Carbon adsorption principle.</span> Source: <span className="text-blue-600 underline">USEPA 2012</span>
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

          {/* Right - Europe Map with France highlighted */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 250" className="w-full">
                <rect fill="#f9fafb" width="400" height="250"/>
                {/* UK */}
                <path d="M120,70 L145,65 L152,95 L143,110 L120,105 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* France - highlighted */}
                <path d="M145,110 L180,105 L190,145 L175,170 L140,160 L135,130 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Spain */}
                <path d="M110,160 L155,155 L165,195 L135,210 L100,195 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Germany */}
                <path d="M180,80 L225,75 L235,115 L215,130 L180,120 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Scandinavia */}
                <path d="M210,25 L260,20 L280,65 L255,90 L220,80 L210,50 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Italy */}
                <path d="M195,135 L215,130 L225,180 L210,200 L190,175 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Eastern Europe */}
                <path d="M235,75 L310,70 L325,130 L290,150 L235,135 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Labels */}
                <text x="115" y="130" fontSize="9" fill="#374151">SEDE (Veolia)</text>
                <text x="115" y="145" fontSize="9" fill="#374151">GRS Valtech</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference suppliers</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <p className="text-sm text-gray-600 mb-4">
            Biofiltration processes biologically degrade VOCs present in remediation off-gas streams using microorganisms located on a fixed media. Biofiltration is often used for odor treatment processes, but can be an efficient, low-cost technology for treating off-gases generated from Soil Venting systems especially when BTEX components are the contaminants of concern.
          </p>

          {/* Biofilter Scheme Diagram */}
          <div className="bg-gray-800 rounded-lg p-6 mb-4">
            <svg viewBox="0 0 500 180" className="w-full">
              {/* Background */}
              <rect fill="#1f2937" width="500" height="180"/>
              
              {/* Ducting */}
              <rect x="80" y="60" width="180" height="20" fill="none" stroke="#9ca3af" strokeWidth="2"/>
              <text x="150" y="55" fontSize="10" fill="#9ca3af">Ducting</text>
              
              {/* Raw Gas input */}
              <text x="20" y="75" fontSize="10" fill="#9ca3af">Raw Gas</text>
              <line x1="60" y1="70" x2="80" y2="70" stroke="#9ca3af" strokeWidth="2"/>
              <polygon points="75,65 85,70 75,75" fill="#9ca3af"/>
              
              {/* Blower */}
              <circle cx="190" cy="110" r="20" fill="none" stroke="#9ca3af" strokeWidth="2"/>
              <line x1="180" y1="100" x2="200" y2="120" stroke="#9ca3af" strokeWidth="2"/>
              <line x1="180" y1="120" x2="200" y2="100" stroke="#9ca3af" strokeWidth="2"/>
              <text x="170" y="145" fontSize="10" fill="#9ca3af">Blower</text>
              
              {/* Connection from ducting to blower */}
              <line x1="190" y1="80" x2="190" y2="90" stroke="#9ca3af" strokeWidth="2"/>
              
              {/* Humidifier */}
              <rect x="220" y="100" width="40" height="40" fill="none" stroke="#9ca3af" strokeWidth="2"/>
              <text x="215" y="160" fontSize="9" fill="#9ca3af">Humidifier</text>
              {/* Water spray lines */}
              <line x1="230" y1="110" x2="230" y2="130" stroke="#60a5fa" strokeWidth="1" strokeDasharray="2,2"/>
              <line x1="240" y1="110" x2="240" y2="130" stroke="#60a5fa" strokeWidth="1" strokeDasharray="2,2"/>
              <line x1="250" y1="110" x2="250" y2="130" stroke="#60a5fa" strokeWidth="1" strokeDasharray="2,2"/>
              
              {/* Connection to biofilter */}
              <line x1="260" y1="120" x2="320" y2="120" stroke="#9ca3af" strokeWidth="2"/>
              <polygon points="315,115 325,120 315,125" fill="#9ca3af"/>
              
              {/* Biofilter unit */}
              <rect x="320" y="40" width="140" height="120" fill="none" stroke="#9ca3af" strokeWidth="2"/>
              
              {/* Filter Media section */}
              <rect x="330" y="50" width="120" height="30" fill="#4b5563"/>
              <text x="355" y="70" fontSize="9" fill="white">Filter Media</text>
              
              {/* Air Distribution System */}
              <rect x="330" y="85" width="120" height="25" fill="#374151" stroke="#9ca3af"/>
              <text x="340" y="102" fontSize="8" fill="#9ca3af">Air Distribution</text>
              <text x="365" y="112" fontSize="8" fill="#9ca3af">System</text>
              
              {/* Biofilter label */}
              <text x="370" y="145" fontSize="10" fill="#9ca3af">Biofilter</text>
              
              {/* Drainage output */}
              <text x="295" y="175" fontSize="9" fill="#9ca3af">Drainage</text>
              <line x1="320" y1="160" x2="320" y2="170" stroke="#60a5fa" strokeWidth="2"/>
              
              {/* Clean air output arrow */}
              <line x1="460" y1="100" x2="485" y2="100" stroke="#9ca3af" strokeWidth="2"/>
              <polygon points="480,95 490,100 480,105" fill="#9ca3af"/>
            </svg>
            <p className="text-sm text-gray-400 text-center mt-2">
              <span className="font-semibold">Biofilter scheme.</span> Source: <span className="text-blue-400 underline">USEPA 2006</span>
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

// ==================== PAGE 23 - CATALYTIC OXIDATION ====================
function Page23CatalyticOxidation({ onNavigate }) {
  const specs = [
    { label: 'Abbreviation', value: 'Cat-Ox' },
    { label: 'Type of process', value: 'Thermal' },
    { label: 'Type of application', value: 'On site, Offsite' },
    { label: 'Target pollutants', value: 'VOC, BTEX, PAH, Light TPH, Heavy TPH' },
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
        <h1 className="text-3xl font-bold text-gray-800 underline">Catalytic Oxidation</h1>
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

          {/* Right - Europe Map with France highlighted */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 250" className="w-full">
                <rect fill="#f9fafb" width="400" height="250"/>
                {/* UK */}
                <path d="M120,70 L145,65 L152,95 L143,110 L120,105 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* France - highlighted */}
                <path d="M145,110 L180,105 L190,145 L175,170 L140,160 L135,130 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Spain */}
                <path d="M110,160 L155,155 L165,195 L135,210 L100,195 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Germany */}
                <path d="M180,80 L225,75 L235,115 L215,130 L180,120 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Scandinavia */}
                <path d="M210,25 L260,20 L280,65 L255,90 L220,80 L210,50 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Italy */}
                <path d="M195,135 L215,130 L225,180 L210,200 L190,175 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Eastern Europe */}
                <path d="M235,75 L310,70 L325,130 L290,150 L235,135 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Label */}
                <text x="115" y="140" fontSize="9" fill="#374151">GRS Valtech</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference suppliers</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                Catalytic oxidation (Cat-Ox) is a form of Thermal Oxidation in which contaminants are destroyed by raising the temperature of the gas stream to a sufficient level to promote oxidation (or combustion) of contaminants to carbon dioxide and water.
              </p>
              <p>
                A Cat-Ox system uses a catalyst (most commonly the noble metals platinum, palladium, and rubidium) together with heat to oxidize Soil Venting off-gas contaminants. The catalyst enables the oxidation reaction to occur at much lower temperatures than required by non-catalytic thermal oxidation systems. Most Cat-Ox systems operate at 260 to 460 °C depending on the compound being oxidized and the catalyst being used. The addition of a catalyst accelerates the rate of oxidation by adsorbing oxygen and the contaminant on the catalyst surface, where they react to form carbon dioxide and water.
              </p>
              <p>
                In a Cat-Ox system, the contaminated SVE off-gas stream is preheated prior to its interaction with the catalyst. The off-gas stream then enters the catalytic chamber and is evenly distributed over the catalytic beds. An exothermic combustion reaction takes place and the treated vapor (combustion products and byproducts) is then discharged.
              </p>
            </div>

            {/* Cat-Ox Reaction Scheme */}
            <div className="bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 350 250" className="w-full">
                {/* Background */}
                <rect fill="#fef3c7" width="350" height="250" rx="8"/>
                
                {/* Title */}
                <text x="120" y="30" fontSize="12" fill="#374151" fontWeight="bold">Catalytic oxidation</text>
                
                {/* Fan */}
                <circle cx="60" cy="100" r="25" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="2"/>
                {/* Fan blades */}
                <line x1="60" y1="80" x2="60" y2="120" stroke="#374151" strokeWidth="2"/>
                <line x1="40" y1="100" x2="80" y2="100" stroke="#374151" strokeWidth="2"/>
                <line x1="46" y1="86" x2="74" y2="114" stroke="#374151" strokeWidth="2"/>
                <line x1="46" y1="114" x2="74" y2="86" stroke="#374151" strokeWidth="2"/>
                <text x="50" y="140" fontSize="10" fill="#374151">Fan</text>
                
                {/* Raw gas input */}
                <text x="130" y="75" fontSize="10" fill="#374151">Raw gas</text>
                <line x1="85" y1="100" x2="140" y2="100" stroke="#374151" strokeWidth="2"/>
                <polygon points="135,95 145,100 135,105" fill="#374151"/>
                
                {/* Combustion chamber */}
                <rect x="140" y="80" width="150" height="100" fill="#f97316" opacity="0.3" stroke="#ea580c" strokeWidth="2" rx="4"/>
                
                {/* Catalyst bed */}
                <rect x="200" y="90" width="60" height="60" fill="#9ca3af"/>
                {/* Catalyst grid pattern */}
                <line x1="210" y1="90" x2="210" y2="150" stroke="#6b7280" strokeWidth="1"/>
                <line x1="220" y1="90" x2="220" y2="150" stroke="#6b7280" strokeWidth="1"/>
                <line x1="230" y1="90" x2="230" y2="150" stroke="#6b7280" strokeWidth="1"/>
                <line x1="240" y1="90" x2="240" y2="150" stroke="#6b7280" strokeWidth="1"/>
                <line x1="250" y1="90" x2="250" y2="150" stroke="#6b7280" strokeWidth="1"/>
                <line x1="200" y1="100" x2="260" y2="100" stroke="#6b7280" strokeWidth="1"/>
                <line x1="200" y1="110" x2="260" y2="110" stroke="#6b7280" strokeWidth="1"/>
                <line x1="200" y1="120" x2="260" y2="120" stroke="#6b7280" strokeWidth="1"/>
                <line x1="200" y1="130" x2="260" y2="130" stroke="#6b7280" strokeWidth="1"/>
                <line x1="200" y1="140" x2="260" y2="140" stroke="#6b7280" strokeWidth="1"/>
                <text x="205" y="75" fontSize="10" fill="#374151">Catalyst</text>
                
                {/* Burner */}
                <rect x="145" y="160" width="40" height="20" fill="#ef4444"/>
                <text x="145" y="195" fontSize="10" fill="#374151">Burner</text>
                {/* Flames */}
                <path d="M155 160 Q158 150 160 160" stroke="#fbbf24" strokeWidth="2" fill="none"/>
                <path d="M165 160 Q168 145 170 160" stroke="#fbbf24" strokeWidth="2" fill="none"/>
                <path d="M175 160 Q178 150 180 160" stroke="#fbbf24" strokeWidth="2" fill="none"/>
                
                {/* Clean air output */}
                <line x1="290" y1="120" x2="330" y2="120" stroke="#374151" strokeWidth="2"/>
                <polygon points="325,115 335,120 325,125" fill="#374151"/>
                <text x="295" y="145" fontSize="10" fill="#374151">Clean air</text>
                
                {/* Combustion chamber label */}
                <text x="170" y="220" fontSize="10" fill="#374151">Combustion chamber</text>
              </svg>
              <p className="text-sm text-gray-600 text-center mt-2">
                <span className="font-semibold">General Cat-Ox reaction scheme.</span> Source: <span className="text-blue-600 underline">EMIS, 2020</span>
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
              <li>Lower energy requirement resulting from lower oxidizing temperatures in relation to other thermal oxidation methods;</li>
              <li>Allows use of a smaller reaction chamber than with non-catalytic systems to process the same flow rate;</li>
              <li>Can treat a wide variety of compounds.</li>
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
              <li>Not cost-effective when used for very low concentrations (lower than 500 ppmv);</li>
              <li>May need adjustments in inflow gas stream (dilution or concentration of combustible gases);</li>
              <li>Not very applicable for chlorinated VOCs because of formation of hydrochloric acid during combustion;</li>
              <li>Incomplete combustion during operation may result in undesirable byproducts such as Carbon Monoxide, Dioxins and Furanes.</li>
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
              Cat-Ox systems usually achieve removal rates from 
              <span className="text-6xl font-bold text-gray-400 mx-2">95%</span>
              to greater than 
              <span className="text-6xl font-bold text-red-400 mx-2">99%</span>.
            </p>
            
            <p className="text-sm text-gray-600 mt-4">
              Flow rates in Cat-Ox systems can range from approximately 
              <span className="text-5xl font-bold text-red-500 mx-2">170</span>
              to 
              <span className="text-5xl font-bold text-orange-500 mx-2">1 500</span>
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

          {/* Right - Europe Map with France highlighted */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 400 250" className="w-full">
                <rect fill="#f9fafb" width="400" height="250"/>
                {/* UK */}
                <path d="M120,70 L145,65 L152,95 L143,110 L120,105 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* France - highlighted */}
                <path d="M145,110 L180,105 L190,145 L175,170 L140,160 L135,130 Z" fill="#3b82f6" stroke="#2563eb" strokeWidth="1"/>
                {/* Spain */}
                <path d="M110,160 L155,155 L165,195 L135,210 L100,195 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Germany */}
                <path d="M180,80 L225,75 L235,115 L215,130 L180,120 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Scandinavia */}
                <path d="M210,25 L260,20 L280,65 L255,90 L220,80 L210,50 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Italy */}
                <path d="M195,135 L215,130 L225,180 L210,200 L190,175 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                {/* Eastern Europe */}
                <path d="M235,75 L310,70 L325,130 L290,150 L235,135 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Label */}
                <text x="115" y="140" fontSize="9" fill="#374151">GRS Valtech</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Location of reference suppliers</p>
          </div>
        </div>

        {/* Technology Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Technology description</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
            {/* Photocatalytic Oxidation Process Diagram */}
            <div className="bg-gray-100 rounded-lg p-4">
              <svg viewBox="0 0 450 200" className="w-full">
                {/* Background */}
                <rect fill="#f3f4f6" width="450" height="200"/>
                
                {/* Step 1 - UV Light */}
                <rect x="10" y="60" width="60" height="80" fill="#7c3aed" rx="4"/>
                <text x="15" y="90" fontSize="7" fill="white">Ultra</text>
                <text x="15" y="100" fontSize="7" fill="white">Violet</text>
                <text x="15" y="110" fontSize="7" fill="white">LIGHT</text>
                {/* UV rays */}
                <line x1="70" y1="80" x2="90" y2="70" stroke="#a855f7" strokeWidth="2"/>
                <line x1="70" y1="100" x2="90" y2="100" stroke="#a855f7" strokeWidth="2"/>
                <line x1="70" y1="120" x2="90" y2="130" stroke="#a855f7" strokeWidth="2"/>
                <text x="20" y="165" fontSize="7" fill="#374151">Ultra</text>
                <text x="20" y="175" fontSize="7" fill="#374151">Violet</text>
                <text x="20" y="185" fontSize="7" fill="#374151">LIGHT</text>
                
                {/* Step 2 - Photo-Catalyst TiO2 */}
                <circle cx="120" cy="100" r="30" fill="#6b7280"/>
                <text x="105" y="95" fontSize="6" fill="white">Photo-</text>
                <text x="100" y="105" fontSize="6" fill="white">Catalyst</text>
                <text x="105" y="115" fontSize="6" fill="white">TiO2</text>
                {/* OH radicals coming out */}
                <text x="155" y="70" fontSize="8" fill="#ef4444">•OH</text>
                <text x="155" y="90" fontSize="8" fill="#ef4444">•OH</text>
                <text x="155" y="110" fontSize="8" fill="#ef4444">•OH</text>
                <text x="155" y="130" fontSize="8" fill="#ef4444">•OH</text>
                <text x="95" y="165" fontSize="7" fill="#374151">Photo-</text>
                <text x="95" y="175" fontSize="7" fill="#374151">Catalyst</text>
                <text x="95" y="185" fontSize="7" fill="#374151">Titanium</text>
                <text x="95" y="195" fontSize="7" fill="#374151">Dioxide</text>
                
                {/* Step 3 - Oxidizing Hydroxyl Radicals */}
                <circle cx="200" cy="100" r="25" fill="#fbbf24"/>
                <text x="185" y="95" fontSize="6" fill="#374151">•OH</text>
                <text x="185" y="105" fontSize="6" fill="#374151">•OH</text>
                <text x="185" y="115" fontSize="6" fill="#374151">•OH</text>
                <text x="175" y="165" fontSize="7" fill="#374151">Oxidizing</text>
                <text x="175" y="175" fontSize="7" fill="#374151">Hydroxyl</text>
                <text x="175" y="185" fontSize="7" fill="#374151">Radicals</text>
                <text x="175" y="195" fontSize="7" fill="#374151">Formed</text>
                
                {/* Step 4 - VOCs Attacking */}
                <circle cx="270" cy="100" r="28" fill="#ef4444"/>
                <text x="255" y="90" fontSize="6" fill="white">VOCs</text>
                <text x="250" y="100" fontSize="5" fill="white">Bacteria</text>
                <text x="252" y="110" fontSize="5" fill="white">Viruses</text>
                {/* Small circles representing pathogens */}
                <circle cx="260" cy="95" r="3" fill="#fecaca"/>
                <circle cx="280" cy="105" r="3" fill="#fecaca"/>
                <circle cx="265" cy="115" r="2" fill="#fecaca"/>
                <text x="245" y="165" fontSize="7" fill="#374151">Attacking</text>
                <text x="245" y="175" fontSize="7" fill="#374151">Harmful</text>
                <text x="245" y="185" fontSize="7" fill="#374151">Pollutants</text>
                
                {/* Step 5 - Destruction */}
                <circle cx="340" cy="100" r="25" fill="#9ca3af"/>
                {/* Explosion effect */}
                <line x1="325" y1="85" x2="315" y2="75" stroke="#374151" strokeWidth="1"/>
                <line x1="355" y1="85" x2="365" y2="75" stroke="#374151" strokeWidth="1"/>
                <line x1="325" y1="115" x2="315" y2="125" stroke="#374151" strokeWidth="1"/>
                <line x1="355" y1="115" x2="365" y2="125" stroke="#374151" strokeWidth="1"/>
                <text x="315" y="165" fontSize="7" fill="#374151">Destruction</text>
                <text x="315" y="175" fontSize="7" fill="#374151">of Cells</text>
                
                {/* Step 6 - By Product H2O and CO2 */}
                <g transform="translate(390, 60)">
                  <circle cx="20" cy="15" r="15" fill="#60a5fa"/>
                  <text x="10" y="18" fontSize="7" fill="white">H₂O</text>
                  <circle cx="20" cy="50" r="12" fill="#86efac"/>
                  <text x="10" y="53" fontSize="6" fill="#374151">CO₂</text>
                  <circle cx="20" cy="80" r="10" fill="#60a5fa"/>
                  <text x="12" y="83" fontSize="5" fill="white">H₂O</text>
                  <circle cx="35" cy="65" r="8" fill="#86efac"/>
                  <text x="28" y="68" fontSize="5" fill="#374151">CO₂</text>
                </g>
                <text x="385" y="165" fontSize="7" fill="#374151">By Product</text>
                <text x="385" y="175" fontSize="7" fill="#374151">Harmless</text>
                <text x="385" y="185" fontSize="7" fill="#374151">H₂O and CO₂</text>
                
                {/* Arrows between steps */}
                <polygon points="150,100 160,95 160,105" fill="#374151"/>
                <polygon points="225,100 235,95 235,105" fill="#374151"/>
                <polygon points="298,100 308,95 308,105" fill="#374151"/>
                <polygon points="365,100 375,95 375,105" fill="#374151"/>
              </svg>
              <p className="text-sm text-gray-600 text-center mt-2">
                <span className="font-semibold">Photocatalytic oxidation process.</span> Source: <span className="text-blue-600 underline">Zander/Hamilton Thorne, 2013</span>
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

// ==================== PAGE 25 - COMPLEX POLLUTANTS INDEX ====================
function Page25ComplexPollutantsIndex({ onNavigate }) {
  const technologies = [
    { name: 'PFAS remediation', page: 26 },
    { name: 'Mercury remediation', page: 27 },
    { name: 'GeoMelt / Vitrification', page: 4 },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 underline">Technologies in Development for Remediation</h1>
          <h1 className="text-2xl font-bold text-gray-800 underline">of Complex Pollutants</h1>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Description and Technologies List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="text-sm text-gray-600 space-y-4">
              <p>
                Among the long list of pollutants that can be currently found in soil or groundwater due to human activities, some stand out due to their high toxicity and human/environmental risks, persistent and complex behavior. For these types of complex pollutants as PFAS and Mercury, the remediation technologies need to be specifically adapted in order to provide safe, efficient and effective treatment. Veolia is continuously improving the existing treatment technologies and processes for PFAS and mercury pollution.
              </p>
              <p>
                Veolia also performs the treatment of other complex pollutants for which technological alternatives are already proven and available. Such is the case for the treatment of radioactive material using the GeoMelt technology offered by VNS.
              </p>
              <p>
                This section offers an overview of these pollutants and the existing and under development technologies and processes for their treatment in soil and ground/process water.
              </p>
            </div>

            {/* Technologies List */}
            <div className="space-y-3 mt-6">
              {technologies.map((tech, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-800"></div>
                  <button 
                    onClick={() => onNavigate && onNavigate(tech.page)}
                    className="text-blue-600 underline hover:text-blue-800 text-sm font-medium"
                  >
                    {tech.name}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Icon illustration */}
          <div className="flex justify-center items-start">
            <svg viewBox="0 0 200 200" className="w-48 h-48">
              {/* Atom symbol */}
              <ellipse cx="100" cy="100" rx="70" ry="25" fill="none" stroke="#1f2937" strokeWidth="4" transform="rotate(-30 100 100)"/>
              <ellipse cx="100" cy="100" rx="70" ry="25" fill="none" stroke="#1f2937" strokeWidth="4" transform="rotate(30 100 100)"/>
              <ellipse cx="100" cy="100" rx="70" ry="25" fill="none" stroke="#1f2937" strokeWidth="4" transform="rotate(90 100 100)"/>
              
              {/* Center nucleus */}
              <circle cx="100" cy="100" r="15" fill="#1f2937"/>
              
              {/* PFAS label - top right */}
              <text x="155" y="45" fontSize="16" fontWeight="bold" fill="#1f2937">PFAS</text>
              
              {/* Hg label - bottom left */}
              <text x="25" y="170" fontSize="20" fontWeight="bold" fill="#1f2937">Hg</text>
              
              {/* Radiation symbols */}
              <g transform="translate(160, 150)">
                <circle cx="0" cy="0" r="8" fill="#1f2937"/>
                <path d="M0,-20 L5,-8 L-5,-8 Z" fill="#1f2937"/>
                <path d="M17,10 L8,2 L12,-5 Z" fill="#1f2937" transform="rotate(120 0 0)"/>
                <path d="M-17,10 L-8,2 L-12,-5 Z" fill="#1f2937" transform="rotate(-120 0 0)"/>
              </g>
            </svg>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center pt-8 border-t border-gray-200 mt-8">
          <button 
            onClick={() => onNavigate && onNavigate(1)}
            className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded hover:from-red-600 hover:to-pink-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK TO COVER PAGE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ==================== PAGE 26 - PFAS REMEDIATION ====================
function Page26PFASRemediation({ onNavigate }) {
  const flotationData = [
    { name: 'PFBA TOFA', rawConc: '1,200', treated: '5.50', median: '99.54%', count: 4 },
    { name: 'PFHxA TOFA', rawConc: '180', treated: '0.50', median: '99.72%', count: 7 },
    { name: 'PFHxA TOFA', rawConc: '790', treated: '3.40', median: '99.57%', count: 6 },
    { name: 'PFOA TOFA', rawConc: '10', treated: '6.50', median: '95.00%', count: 8 },
    { name: 'PFPeA TOFA', rawConc: '2,900', treated: '5.30', median: '99.82%', count: 5 },
    { name: 'Total PFAS (n=30) TOFA', rawConc: '5,085', treated: '14.30', median: '99.72%', count: '-' },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">PFAS remediation</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        {/* Introduction */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Introduction</h2>
          <p className="text-sm text-gray-600 mb-4">
            PFAS (poly- and perfluoroalkyl substances) are a large class of synthetic fluorochemicals that are widely used for their water-and oil-repellent properties. They can be found in consumer products such as non-stick cookware, clothing, leather and carpets; in paints, adhesives, waxes and polishes; in aqueous fire-fighting foams (AFFFs); and industrially as surfactants, emulsifiers, wetting agents, additives and coatings. They are anthropogenic chemicals and do not occur naturally in the environment.
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
            {/* PFAS Sources Diagram */}
            <div className="bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 300 180" className="w-full">
                <rect fill="#f9fafb" width="300" height="180"/>
                
                {/* Center circle - PFAS Sources */}
                <circle cx="80" cy="90" r="45" fill="#0ea5e9"/>
                <text x="55" y="85" fontSize="10" fill="white" fontWeight="bold">PFAS</text>
                <text x="48" y="100" fontSize="10" fill="white" fontWeight="bold">Sources</text>
                
                {/* Source labels around */}
                <text x="20" y="30" fontSize="7" fill="#374151">Chemical</text>
                <text x="20" y="40" fontSize="7" fill="#374151">Manufacturing</text>
                <line x1="50" y1="45" x2="60" y2="55" stroke="#9ca3af" strokeWidth="1"/>
                
                <text x="100" y="25" fontSize="7" fill="#374151">Firefighting</text>
                <text x="100" y="35" fontSize="7" fill="#374151">Foams</text>
                <line x1="95" y1="40" x2="85" y2="50" stroke="#9ca3af" strokeWidth="1"/>
                
                <text x="5" y="90" fontSize="7" fill="#374151">Non-stick</text>
                <text x="5" y="100" fontSize="7" fill="#374151">cookware</text>
                
                <text x="5" y="140" fontSize="7" fill="#374151">Fast Food</text>
                <text x="5" y="150" fontSize="7" fill="#374151">Packaging</text>
                <line x1="40" y1="135" x2="55" y2="125" stroke="#9ca3af" strokeWidth="1"/>
                
                <text x="85" y="155" fontSize="7" fill="#374151">Stain-resistant</text>
                <text x="85" y="165" fontSize="7" fill="#374151">coatings</text>
                <line x1="85" y1="135" x2="85" y2="145" stroke="#9ca3af" strokeWidth="1"/>
              </svg>
            </div>

            {/* PFAS Molecule Structure */}
            <div className="bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 300 180" className="w-full">
                <rect fill="#f9fafb" width="300" height="180"/>
                
                {/* Fluorine label */}
                <text x="180" y="25" fontSize="9" fill="#374151">Fluorine</text>
                
                {/* Carbon chain with fluorine atoms */}
                <g transform="translate(100, 60)">
                  {/* Carbon atoms */}
                  <circle cx="0" cy="40" r="10" fill="#374151"/>
                  <circle cx="40" cy="40" r="10" fill="#374151"/>
                  <circle cx="80" cy="40" r="10" fill="#374151"/>
                  <circle cx="120" cy="40" r="10" fill="#374151"/>
                  
                  {/* C labels */}
                  <text x="-3" y="43" fontSize="8" fill="white">C</text>
                  <text x="37" y="43" fontSize="8" fill="white">C</text>
                  <text x="77" y="43" fontSize="8" fill="white">C</text>
                  <text x="117" y="43" fontSize="8" fill="white">C</text>
                  
                  {/* Bonds between carbons */}
                  <line x1="10" y1="40" x2="30" y2="40" stroke="#374151" strokeWidth="2"/>
                  <line x1="50" y1="40" x2="70" y2="40" stroke="#374151" strokeWidth="2"/>
                  <line x1="90" y1="40" x2="110" y2="40" stroke="#374151" strokeWidth="2"/>
                  
                  {/* Fluorine atoms (orange) */}
                  <circle cx="0" cy="10" r="8" fill="#f97316"/>
                  <text x="-3" y="13" fontSize="7" fill="white">F</text>
                  <circle cx="0" cy="70" r="8" fill="#f97316"/>
                  <text x="-3" y="73" fontSize="7" fill="white">F</text>
                  
                  <circle cx="40" cy="10" r="8" fill="#f97316"/>
                  <text x="37" y="13" fontSize="7" fill="white">F</text>
                  <circle cx="40" cy="70" r="8" fill="#f97316"/>
                  <text x="37" y="73" fontSize="7" fill="white">F</text>
                  
                  <circle cx="80" cy="10" r="8" fill="#f97316"/>
                  <text x="77" y="13" fontSize="7" fill="white">F</text>
                  <circle cx="80" cy="70" r="8" fill="#f97316"/>
                  <text x="77" y="73" fontSize="7" fill="white">F</text>
                  
                  {/* Bonds to fluorine */}
                  <line x1="0" y1="30" x2="0" y2="18" stroke="#374151" strokeWidth="1"/>
                  <line x1="0" y1="50" x2="0" y2="62" stroke="#374151" strokeWidth="1"/>
                  <line x1="40" y1="30" x2="40" y2="18" stroke="#374151" strokeWidth="1"/>
                  <line x1="40" y1="50" x2="40" y2="62" stroke="#374151" strokeWidth="1"/>
                  <line x1="80" y1="30" x2="80" y2="18" stroke="#374151" strokeWidth="1"/>
                  <line x1="80" y1="50" x2="80" y2="62" stroke="#374151" strokeWidth="1"/>
                  
                  {/* Oxygen atom */}
                  <circle cx="120" cy="10" r="8" fill="#ef4444"/>
                  <text x="117" y="13" fontSize="7" fill="white">O</text>
                  <line x1="120" y1="30" x2="120" y2="18" stroke="#374151" strokeWidth="1"/>
                  
                  {/* Hydrogen */}
                  <circle cx="150" cy="40" r="6" fill="#60a5fa"/>
                  <text x="147" y="43" fontSize="6" fill="white">H</text>
                  <line x1="130" y1="40" x2="144" y2="40" stroke="#374151" strokeWidth="1"/>
                </g>
                
                {/* Labels */}
                <text x="80" y="170" fontSize="8" fill="#374151">Hydrogen</text>
                <text x="160" y="170" fontSize="8" fill="#374151">Carbon</text>
                <text x="220" y="90" fontSize="8" fill="#374151">Oxygen</text>
              </svg>
            </div>
          </div>
          <p className="text-xs text-gray-500 text-center mb-4">
            <span className="font-semibold">PFAS sources and general PFAS molecule.</span> Sources: <span className="text-blue-600 underline">Zolra, 2020</span> and <span className="text-blue-600 underline">3M, 2020</span>
          </p>
          
          <div className="text-sm text-gray-600 space-y-3">
            <p>
              The Carbon-Fluorine bonds in PFAS give these compounds a high thermal stability and resistance to degradation. They are as well highly resistant to environmental degradation and persist in the environment. They are present throughout our environment and in the bodies of virtually all people. PFAS have been associated with a wide variety of adverse health effects including cancer and hormone disruption.
            </p>
            <p>
              In recent years, the potential market for PFAS remediation in soil and ground/surface water is growing fast due to public interest, and has developed further in the US and Australia, where authorities have been quick to enforce policies, guidelines and ongoing research on the subject. In 2017, the Australian Department of Defense contacted Veolia (VANZ) in order to assess and understand potential technologies for PFAS treatment in soil and water.
            </p>
            <p>
              A comprehensive overview on PFAS characteristics and properties in presented on the <span className="text-blue-600 underline">PFAS removal - State of art: Water treatment report</span> prepared by Veolia Research & Innovation in May 2020.
            </p>
          </div>
        </div>

        {/* Remediation of PFAS in Soil */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Remediation of PFAS in Soil</h2>
          <p className="text-sm text-gray-600 mb-4">
            The technologies currently available to Veolia for PFAS remediation in soil are the Direct and Indirect Thermal Desorption units. In France, GRS Valtech treated about <span className="font-bold">3000 t</span> of PFAS-polluted soil using <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(3)}>Direct Thermal Desorption</span>, from 2007 to 2009.
          </p>
        </div>

        {/* Krüger - In-Situ Thermal Remediation trials */}
        <div className="mb-6">
          <h3 className="text-md font-bold text-gray-800 text-blue-600 underline mb-3">Krüger - In-Situ Thermal Remediation trials</h3>
          <p className="text-sm text-gray-600 mb-4">
            In order to address the demand for in-situ or lower-scale on-site options, and in direct response to the interest manifested by the Australian DoD, Veolia commissioned a lab trial by Krüger for PFAS remediation using In-Situ Thermal Remediation (ISTR).
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
            {/* ISTD-TCH System Layout */}
            <div className="bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 350 220" className="w-full">
                <rect fill="#f9fafb" width="350" height="220"/>
                
                {/* Title */}
                <text x="10" y="15" fontSize="8" fill="#374151">General ISTD-TCH system layout</text>
                
                {/* Process flow */}
                {/* Vapor extraction */}
                <rect x="140" y="25" width="60" height="25" fill="#e5e7eb" stroke="#9ca3af"/>
                <text x="145" y="42" fontSize="6" fill="#374151">Vapor extraction</text>
                
                {/* Off-gas treatment */}
                <rect x="220" y="25" width="50" height="25" fill="#e5e7eb" stroke="#9ca3af"/>
                <text x="225" y="38" fontSize="5" fill="#374151">Off-gas</text>
                <text x="225" y="46" fontSize="5" fill="#374151">treatment</text>
                
                {/* Blower */}
                <circle cx="290" cy="37" r="12" fill="#e5e7eb" stroke="#9ca3af"/>
                <text x="283" y="40" fontSize="5" fill="#374151">Blower</text>
                
                {/* Discharge */}
                <rect x="310" y="25" width="35" height="25" fill="#e5e7eb" stroke="#9ca3af"/>
                <text x="313" y="40" fontSize="5" fill="#374151">Discharge</text>
                
                {/* Connections */}
                <line x1="200" y1="37" x2="220" y2="37" stroke="#374151" strokeWidth="1"/>
                <line x1="270" y1="37" x2="278" y2="37" stroke="#374151" strokeWidth="1"/>
                <line x1="302" y1="37" x2="310" y2="37" stroke="#374151" strokeWidth="1"/>
                
                {/* Power Distribution System */}
                <rect x="10" y="60" width="60" height="30" fill="#f3f4f6" stroke="#9ca3af"/>
                <text x="15" y="75" fontSize="5" fill="#374151">Power Distribution</text>
                <text x="25" y="83" fontSize="5" fill="#374151">System</text>
                
                {/* Groundwater system */}
                <rect x="10" y="100" width="60" height="35" fill="#bfdbfe" stroke="#9ca3af"/>
                <text x="15" y="115" fontSize="5" fill="#374151">Groundwater</text>
                <text x="15" y="123" fontSize="5" fill="#374151">extraction wells</text>
                <text x="15" y="131" fontSize="5" fill="#374151">(if required)</text>
                
                {/* Ground surface */}
                <line x1="80" y1="145" x2="340" y2="145" stroke="#84cc16" strokeWidth="3"/>
                
                {/* Heater wells */}
                <rect x="100" y="145" width="8" height="50" fill="#ef4444"/>
                <rect x="150" y="145" width="8" height="50" fill="#ef4444"/>
                <rect x="200" y="145" width="8" height="50" fill="#ef4444"/>
                
                {/* Extraction well */}
                <rect x="250" y="145" width="8" height="50" fill="#3b82f6"/>
                
                {/* Heat zones */}
                <ellipse cx="130" cy="175" rx="40" ry="15" fill="#fecaca" opacity="0.5"/>
                <ellipse cx="180" cy="175" rx="40" ry="15" fill="#fecaca" opacity="0.5"/>
                
                {/* Labels */}
                <text x="85" y="210" fontSize="6" fill="#374151">Heater wells</text>
                <text x="240" y="210" fontSize="6" fill="#374151">Extraction</text>
                
                {/* Water treatment */}
                <rect x="280" y="100" width="50" height="30" fill="#bfdbfe" stroke="#9ca3af"/>
                <text x="285" y="118" fontSize="5" fill="#374151">Water treatment</text>
              </svg>
              <p className="text-xs text-gray-500 text-center mt-2">
                <span className="font-semibold">General ISTD-TCH system layout.</span> Source: <span className="text-blue-600 underline">TerraTherm, 2020</span>
              </p>
            </div>

            {/* Pilot test results */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-gray-800">
                Pilot test by <span className="text-blue-600 underline">Krüger (Denmark)</span>
              </p>
              <p className="text-sm text-gray-600">
                Technology: <span className="text-blue-600 underline">In-Situ Thermal Conductive Heating</span>
              </p>
              
              <div className="space-y-2">
                <p className="text-sm text-gray-600">
                  <span className="text-3xl font-bold text-red-500">8 days</span> heating period
                </p>
                <p className="text-sm text-gray-600">
                  <span className="text-3xl font-bold text-red-500">350°C</span> applied temperature
                </p>
                <p className="text-sm text-gray-600">
                  <span className="text-3xl font-bold text-red-500">196 mg/kg</span> starting PFAS concentration
                </p>
                <p className="text-sm text-gray-600">
                  <span className="text-3xl font-bold text-red-500">0,0063 mg/kg</span> final concentration
                </p>
                <p className="text-sm text-gray-600">
                  <span className="text-3xl font-bold text-green-500">99,7%</span> removal rate
                </p>
              </div>
            </div>
          </div>
          
          <p className="text-sm text-gray-600">
            In order to address the demand for in-situ or lower-scale on-site options, and in direct response to the interest manifested by the Australian DoD, Veolia commissioned a lab trial by Krüger for PFAS remediation using In-Situ Thermal Remediation (ISTR).
          </p>
        </div>

        {/* Next steps for PFAS remediation in soil */}
        <div className="mb-6">
          <h3 className="text-md font-bold text-gray-800 mb-3">Next steps for PFAS remediation in soil:</h3>
          <p className="text-sm text-gray-600">
            ☐ The results of this second pilot by Krüger will be published shortly and will be crucial to evaluate the economical feasibility and applicability of the technique, according to the established remedial objectives.
          </p>
        </div>

        {/* Remediation of PFAS in Water */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Remediation of PFAS in Water</h2>
          <div className="text-sm text-gray-600 space-y-3 mb-4">
            <p>
              Ground/process water from remediation projects containing PFAS are currently treated by filtration (Reverse Osmosis or Nanofiltration) or adsorption in granulated activated carbon (GAC) or strong base ion-exchange resin columns (IX).
            </p>
            <p>
              The Brooklyn unit in Australia (VANZ) performs the treatment of PFA-impacted water via the HMAS Cerberus system, which consists in a pre-treatment by flotation (DAF/EDAFLOAT or IAF) followed by adsorption units. The pre-treated water is processed in daily batches of 20 to 24 m³, pumped from a storage tank into the HMAS Cerberus treatment unit at a 2.5 m³/h rate. The unit is composed of sequenced vessels comprising two GAC units and three IX media. The treated water exceeds the local regulatory requisites, with a treatment rate of over 99.5%. The saturated media can then be destroyed by incineration.
            </p>
          </div>
          
          {/* Treatment Layout Diagram */}
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <svg viewBox="0 0 500 120" className="w-full">
              <rect fill="#f9fafb" width="500" height="120"/>
              
              {/* Water Source */}
              <rect x="10" y="40" width="60" height="40" fill="#3b82f6" rx="4"/>
              <text x="15" y="55" fontSize="6" fill="white">Water Source (Ground,</text>
              <text x="15" y="65" fontSize="6" fill="white">Surface, Industrial Water)</text>
              
              {/* Pretreatment */}
              <rect x="85" y="30" width="60" height="50" fill="#fbbf24" rx="4"/>
              <text x="90" y="45" fontSize="5" fill="#374151">Pretreatment (e.g.</text>
              <text x="90" y="53" fontSize="5" fill="#374151">DAF). Required</text>
              <text x="90" y="61" fontSize="5" fill="#374151">for effective</text>
              <text x="90" y="69" fontSize="5" fill="#374151">GAC/Resin</text>
              <text x="90" y="77" fontSize="5" fill="#374151">adsorption</text>
              
              {/* GAC */}
              <rect x="160" y="35" width="50" height="40" fill="#6b7280" rx="4"/>
              <text x="175" y="58" fontSize="8" fill="white">GAC</text>
              
              {/* Resin 1 */}
              <rect x="225" y="35" width="50" height="40" fill="#10b981" rx="4"/>
              <text x="237" y="58" fontSize="8" fill="white">Resin</text>
              
              {/* Resin 2 */}
              <rect x="290" y="35" width="50" height="40" fill="#10b981" rx="4"/>
              <text x="302" y="58" fontSize="8" fill="white">Resin</text>
              
              {/* Additional treatment */}
              <rect x="355" y="25" width="55" height="60" fill="#e5e7eb" rx="4"/>
              <text x="360" y="40" fontSize="5" fill="#374151">Additional</text>
              <text x="360" y="48" fontSize="5" fill="#374151">treatment steps to</text>
              <text x="360" y="56" fontSize="5" fill="#374151">meet client scope</text>
              <text x="360" y="64" fontSize="5" fill="#374151">of work (e.g. pH</text>
              <text x="360" y="72" fontSize="5" fill="#374151">adjustment)</text>
              
              {/* Discharge Point */}
              <rect x="425" y="35" width="65" height="40" fill="#0ea5e9" rx="4"/>
              <text x="430" y="50" fontSize="5" fill="white">Discharge Point (Trace</text>
              <text x="430" y="58" fontSize="5" fill="white">Waste, Environment,</text>
              <text x="430" y="66" fontSize="5" fill="white">reuse)</text>
              
              {/* Arrows */}
              <polygon points="75,60 82,55 82,65" fill="#374151"/>
              <polygon points="150,55 157,50 157,60" fill="#374151"/>
              <polygon points="215,55 222,50 222,60" fill="#374151"/>
              <polygon points="280,55 287,50 287,60" fill="#374151"/>
              <polygon points="345,55 352,50 352,60" fill="#374151"/>
              <polygon points="415,55 422,50 422,60" fill="#374151"/>
            </svg>
            <p className="text-xs text-gray-500 text-center mt-2">
              <span className="font-semibold">Currently available treatment layout for PFAS-polluted waters.</span> Source: <span className="text-blue-600 underline">Veolia, 2018</span>
            </p>
          </div>
        </div>

        {/* Flotation Feasibility */}
        <div className="mb-6">
          <h3 className="text-md font-bold text-gray-800 text-blue-600 underline mb-3">Flotation Feasibility Verification by Veolia Australia</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="text-sm text-gray-600 space-y-2">
              <p>
                The efficiency of the flotation processes used for pre-treatment have been verified in a lab trial conducted by Veolia in 2020. In these processes, air micro-bubbles are injected into the raw water, creating foam that floats on the top. The PFAS adhere to the surface of the bubbles, being adsorbed to the foam. The foam/froth is then separated from the water by skimming and undergoes volume reduction by evaporation, finally being directed as sludge to indirect thermal desorption unit (incineration or landfilling are possible).
              </p>
              <p>
                Removal efficiencies were found to be on average greater than 90% for the total large-chain PFAS (molecules with more than 5 carbons).
              </p>
              <p>
                The test results are available in the <span className="text-blue-600 underline">PFAS Flotation Feasibility Trial report</span>.
              </p>
            </div>
            
            {/* Flotation Results Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="p-1 text-left">PFAS</th>
                    <th className="p-1 text-left">Median Raw Concentration (ug/L)</th>
                    <th className="p-1 text-left">Median Treated/Aerated</th>
                    <th className="p-1 text-left">Median Removal</th>
                    <th className="p-1 text-left"># of Runs</th>
                  </tr>
                </thead>
                <tbody>
                  {flotationData.map((row, idx) => (
                    <tr key={idx} className="border-b border-gray-200">
                      <td className="p-1">{row.name}</td>
                      <td className="p-1">{row.rawConc}</td>
                      <td className="p-1">{row.treated}</td>
                      <td className="p-1 text-green-600 font-semibold">{row.median}</td>
                      <td className="p-1">{row.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-xs text-gray-500 mt-1">
                <span className="font-semibold">Removal rates during PFAS Flotation Feasibility Trial.</span> Source: <span className="text-blue-600 underline">Veolia, 2020</span>
              </p>
            </div>
          </div>
        </div>

        {/* MPPE Section */}
        <div className="mb-6">
          <h3 className="text-md font-bold text-gray-800 text-blue-600 underline mb-3">MPPE - Macro Porous Polymer Extraction</h3>
          <p className="text-sm text-gray-600 mb-4">
            In order to test the feasibility of a single treatment step using macro-porous media and liquid-liquid extraction, MPPE Systems in the Netherlands has run pilot tests for the treatment of water polluted by PFAS. After an inconclusive first test, the second test showed removal performances for the "MPP-040" media material were greater than 99.6% for total PFAS (99.95% for low loadings).
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
            {/* MPPE System Layout */}
            <div className="bg-gray-50 rounded-lg p-4">
              <svg viewBox="0 0 300 200" className="w-full">
                <rect fill="#f9fafb" width="300" height="200"/>
                
                {/* LP Steam input */}
                <text x="10" y="30" fontSize="7" fill="#374151">LP STEAM</text>
                <line x1="45" y1="25" x2="60" y2="40" stroke="#ef4444" strokeWidth="2"/>
                
                {/* Treated water input */}
                <rect x="80" y="10" width="50" height="20" fill="#bfdbfe" stroke="#9ca3af"/>
                <text x="85" y="23" fontSize="6" fill="#374151">TREATED</text>
                <text x="90" y="30" fontSize="6" fill="#374151">WATER</text>
                
                {/* Columns */}
                <rect x="60" y="50" width="30" height="80" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2" rx="2"/>
                <text x="63" y="95" fontSize="7" fill="white">C-01</text>
                
                <rect x="100" y="50" width="30" height="80" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2" rx="2"/>
                <text x="103" y="95" fontSize="7" fill="white">C-02</text>
                
                {/* Feed */}
                <text x="10" y="100" fontSize="7" fill="#374151">FEED</text>
                <line x1="35" y1="95" x2="60" y2="90" stroke="#374151" strokeWidth="1"/>
                
                {/* Condenser */}
                <rect x="160" y="50" width="40" height="30" fill="#6b7280" rx="2"/>
                <text x="163" y="68" fontSize="6" fill="white">Condenser</text>
                
                {/* Cooling Water */}
                <text x="210" y="55" fontSize="6" fill="#374151">Cooling</text>
                <text x="210" y="63" fontSize="6" fill="#374151">Water</text>
                
                {/* Separator */}
                <rect x="160" y="100" width="50" height="30" fill="#fbbf24" rx="2"/>
                <text x="165" y="118" fontSize="6" fill="#374151">Separator</text>
                
                {/* Water phase */}
                <text x="10" y="150" fontSize="6" fill="#374151">Water phase</text>
                <line x1="55" y1="145" x2="160" y2="125" stroke="#60a5fa" strokeWidth="1"/>
                
                {/* Recovered Hydrocarbons */}
                <rect x="230" y="100" width="60" height="25" fill="#84cc16" rx="2"/>
                <text x="235" y="112" fontSize="5" fill="white">RECOVERED</text>
                <text x="232" y="120" fontSize="5" fill="white">HYDROCARBONS</text>
              </svg>
              <p className="text-xs text-gray-500 text-center mt-2">
                <span className="font-semibold">MPPE system layout.</span> Source: <span className="text-blue-600 underline">MPPE 2020</span>
              </p>
            </div>

            {/* MPPE Pilot test results */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-gray-800">
                Pilot test by <span className="text-blue-600 underline">MPPE Systems (Netherlands)</span>
              </p>
              <p className="text-sm text-gray-600">
                Technology: <span className="text-blue-600 underline">Macro-Porous Polymer Extraction</span>
              </p>
              
              <div className="space-y-2">
                <p className="text-sm text-gray-600">
                  <span className="text-2xl font-bold text-red-500">12 647 μg/l</span> highest tested concentration for Sum of PFAS
                </p>
                <p className="text-sm text-gray-600">
                  <span className="text-2xl font-bold text-red-500">0,58 μg/l</span> concentration after 60 min batch treatment
                </p>
                <p className="text-sm text-gray-600">
                  <span className="text-2xl font-bold text-green-500">99,5%</span> removal rate achieved for high concentration sample
                </p>
                <p className="text-sm text-gray-600">
                  <span className="text-2xl font-bold text-cyan-500">788 hours</span> is the estimated time until media saturation
                </p>
              </div>
              
              <p className="text-sm text-gray-600 mt-2">
                The pilot test results are available in the presentation <span className="text-blue-600 underline">MPPE for PFOS/PFAS removal</span>.
              </p>
            </div>
          </div>
          
          <p className="text-sm text-gray-600">
            Despite the high removal efficiency achieved even for higher concentrations, the tests showed that the media could not be regenerated after saturation, which culminates in an estimated lifetime of 1 month based on the test conditions. Given that a MPPE system is normally expected to run for 2 to 5 years, the applicability of this technology for the remediation of PFAS is limited.
          </p>
        </div>

        {/* Next steps for PFAS remediation in water */}
        <div className="mb-6">
          <h3 className="text-md font-bold text-gray-800 mb-3">Next steps for PFAS remediation in water:</h3>
          <p className="text-sm text-gray-600">
            ☐ Other technologies such as Advanced Oxidative and Reductive Processes are being tested for feasibility in full-scale application by the Research & Development team at VERI.
          </p>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center pt-4 border-t border-gray-200">
          <button 
            onClick={() => onNavigate && onNavigate(1)}
            className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded hover:from-red-600 hover:to-pink-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK TO COVER PAGE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ==================== PAGE 27 - MERCURY REMEDIATION ====================
function Page27MercuryRemediation({ onNavigate }) {
  const tchTrialData = [
    { trial: '1', preTreat: '120', postTreat: '0,55 / 0,96*' },
    { trial: '2', preTreat: '140', postTreat: '0,53' },
    { trial: '3', preTreat: '172', postTreat: '0,4' },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">Mercury remediation</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        {/* Introduction */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Introduction</h2>
          <div className="text-sm text-gray-600 space-y-3">
            <p>
              Mercury is known as one of the most hazardous metals for human health and environment, due to its innate properties: high toxicity, volatility and bioaccumulation potential.
            </p>
            <p>
              This element is used in several industrial processes, such as chlor alkali plants and the production of thermometers, barometers and fluorescent light, but can also be released from coal combustion, waste incineration, industrial uses, and mining activities. Mercury is present in the environment in its elemental form or as several possible compounds, such as the more stable sulfide (HgS), oxide (HgO) or different chlorides.
            </p>
          </div>
        </div>

        {/* Remediation of Mercury in Soil */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Remediation of Mercury in Soil</h2>
          <p className="text-sm text-gray-600 mb-4">
            Current mercury soil remediation capabilities in Veolia are mainly represented by <span className="text-blue-600 underline">ApolloTech (Taiwan)</span>, <span className="text-blue-600 underline">GRS Valtech (France)</span> and <span className="text-blue-600 underline">Krüger (Denmark)</span>.
          </p>
        </div>

        {/* ApolloTech */}
        <div className="mb-6">
          <h3 className="text-md font-bold text-blue-600 underline mb-3">ApolloTech</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="text-sm text-gray-600 space-y-3">
              <p>
                In the An Shun project in Taiwan, ApolloTech has applied Soil Washing to treat mercury pollution in soil by adding a secondary treatment by chemical washing, where acids or specific chemical agents are added as washing solution and more washed soil is produced. The remaining liquid fractions containing suspended fine particles are put through filter presses or advanced sedimentation and thus wastewater and sludge cake are produced.
              </p>
              <p>
                The Soil Washing technology greatly reduced the amount of soil sent for final thermal treatment, thus reducing the overall remediation costs and emissions.
              </p>
            </div>

            {/* An Shun Project Data */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="text-sm font-bold text-gray-800 mb-2">An Shun Project data by ApolloTech</h4>
              <p className="text-sm text-gray-600 mb-4">
                Technology: <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(11)}>Soil Washing</span>
              </p>
              
              <div className="space-y-3">
                <p className="text-sm text-gray-600">
                  <span className="text-4xl font-bold text-cyan-500">&gt;160 000 tons</span>
                  <span className="ml-2">of soil treated</span>
                </p>
                <p className="text-sm text-gray-600">
                  <span className="text-4xl font-bold text-orange-500">9550 mg/kg</span>
                  <span className="ml-2">highest Mercury concentration</span>
                </p>
                <p className="text-sm text-gray-600">
                  <span className="text-4xl font-bold text-pink-500">31 t/day</span>
                  <span className="ml-2">of sludge cake generation</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Krüger */}
        <div className="mb-6">
          <h3 className="text-md font-bold text-blue-600 underline mb-3">Krüger</h3>
          
          <div className="text-sm text-gray-600 space-y-3 mb-4">
            <p>
              At the request of the Danish EPA, Krüger has performed a pilot study in 2017 applying in-situ thermal conductive heating technology to treat mercury-polluted soil. The EPA provided Krüger with <span className="font-bold text-red-500">1 M€</span> in funding to work on part of the coastal site "Groyne 42", which consisted in <span className="font-bold text-red-500">27 000 m³</span> of beach sand contaminated by <span className="font-bold text-cyan-500">7 t of mercury</span> and <span className="font-bold text-green-500">100 t of pesticides</span>.
            </p>
            <p>
              The soil was heated for one week and the vaporized contaminants were then captured by a vacuum network and directed to treatment through GAC adsorption.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
            {/* TCH Pilot Test Info */}
            <div>
              <p className="text-sm font-semibold text-gray-800 mb-2">TCH pilot test by Krüger</p>
              <p className="text-sm text-gray-600 mb-4">
                Technology: <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(9)}>Thermal Conductive Heating</span>
              </p>
            </div>

            {/* Trial Results Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-gray-700 text-white">
                    <th className="p-2 text-left">Trial no.</th>
                    <th className="p-2 text-center">1</th>
                    <th className="p-2 text-center">2</th>
                    <th className="p-2 text-center">3</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200 bg-yellow-50">
                    <td className="p-2 font-medium">Total Hg pre (mg/kg DM)</td>
                    <td className="p-2 text-center">120</td>
                    <td className="p-2 text-center">140</td>
                    <td className="p-2 text-center">172</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-green-50">
                    <td className="p-2 font-medium">Total Hg pre (mg/kg DM)</td>
                    <td className="p-2 text-center">0,55 / 0,96*</td>
                    <td className="p-2 text-center">0,53</td>
                    <td className="p-2 text-center">0,4</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-gray-500 text-center mt-1">
                <span className="font-semibold">Hg concentrations in soil before and after TCH treatment.</span> Source: <span className="text-blue-600 underline">Krüger, 2018</span>
              </p>
            </div>
          </div>

          {/* Key Results */}
          <div className="flex flex-wrap gap-6 items-center justify-center bg-gray-50 rounded-lg p-4 mb-4">
            <div className="text-center">
              <span className="text-4xl font-bold text-cyan-500">7 days</span>
              <p className="text-sm text-gray-600">heating period</p>
            </div>
            <div className="text-center">
              <span className="text-4xl font-bold text-red-500">350°C</span>
              <p className="text-sm text-gray-600">temperature maintained</p>
            </div>
            <div className="text-center">
              <span className="text-4xl font-bold text-green-500">99,5%</span>
              <p className="text-sm text-gray-600">mercury removal achieved</p>
            </div>
          </div>

          <div className="text-sm text-gray-600 space-y-3">
            <p>
              A high rate of removal was achieved for Total mercury (99,5%) as well as for Pesticides (&gt;99,99%) during Krüger's pilot. Despite the test having been performed inside a closed container on site, Krüger estimates that the use of TCH can be feasible to treat in-situ mercury pollution.
            </p>
            <p>
              The complete pilot test data is presented on <span className="text-blue-600 underline">the treatability study sheet</span>.
            </p>
          </div>
        </div>

        {/* BATREC */}
        <div className="mb-6">
          <h3 className="text-md font-bold text-gray-800 border-b border-gray-200 pb-2 mb-3">BATREC</h3>
          
          <div className="text-sm text-gray-600 space-y-3">
            <p>
              For the treatment of concentrated waste sludge / filter cake from remediation projects, the material can be sent for stabilisation in the BATREC unit in Switzerland, which specializes in battery recycling.
            </p>
            <p>
              The stabilisation process transforms toxic Hg species into non toxic, stable mercury sulphide (HgS) by mixing with a Sulphur-based stabilisation reagent in mechanized reactors, followed by filter press for concentration. The stabilised filter cake can then be put in containers and the extracted liquid fraction is recirculated into the mixing reactors.
            </p>
            <p>
              BATREC's mercury recovery processes can be seen in their <span className="text-blue-600 underline">commercial presentation</span>.
            </p>
          </div>
        </div>

        {/* Remediation of Mercury in Water */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Remediation of Mercury in Water</h2>
          
          <div className="text-sm text-gray-600 space-y-3">
            <p>
              The treatment of mercury in groundwater can be achieved using commonly available adsorption technology, such as granulated activated carbon (GAC) or specific ion-exchange resins.
            </p>
            <p>
              The <span className="font-bold text-blue-600 cursor-pointer" onClick={() => onNavigate && onNavigate(19)}>MPPE technology</span> also provides a highly efficient treatment for Mercury at any concentration.
            </p>
            <p>
              Aside from adsorption, filtration using membranes in the nanofiltration to reverse osmosis range can also be effective to remove solubilized mercury. In both cases, a pretreatment step can be performed in order to precipitate mercury compounds.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center pt-4 border-t border-gray-200">
          <button 
            onClick={() => onNavigate && onNavigate(1)}
            className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded hover:from-red-600 hover:to-pink-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK TO COVER PAGE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ==================== PAGE 28 - SOIL REMEDIATION SPECIALISTS ====================
function Page28Specialists({ onNavigate }) {
  const specialists = [
    { name: 'GRS Valtech', color: 'text-blue-600' },
    { name: 'Krüger', color: 'text-blue-600' },
    { name: 'MPPE Systems', color: 'text-blue-600' },
    { name: 'VNS (Veolia Nuclear Solutions)', color: 'text-blue-600' },
    { name: 'ApolloTech', color: 'text-blue-600' },
    { name: 'DDBS (under integration)', color: 'text-blue-600' },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">Soil Remediation Specialists</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left - Description and Links */}
          <div className="space-y-6">
            <div className="text-sm text-gray-600 space-y-4">
              <p>
                Soil and groundwater remediation is a niche activity in which Veolia is a major player, with an international presence enforced through expert entities. Each of these business units specialize in the application of one or more of the remediation technologies presented in this Handbook, and their experience composes Veolia's know-how in this field.
              </p>
              <p>
                To know more about the main expert units and their role in this sector, click on the links below:
              </p>
            </div>

            {/* Specialists List */}
            <div className="space-y-2">
              {specialists.map((spec, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-800"></div>
                  <span className={`${spec.color} underline hover:text-blue-800 text-sm font-medium cursor-pointer`}>
                    {spec.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Additional info */}
            <div className="text-sm text-gray-600 mt-6 pt-4 border-t border-gray-200">
              <p>
                Aside from these specialists, other Business Units in Veolia have initiated and continue to develop soil remediation activities. Such is the case of <span className="font-bold text-orange-500">VANZ (Australia)</span>, which operates an <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(8)}>Indirect Thermal Desorption</span> unit and is investing in <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(26)}>PFAS remediation options</span> and <span className="font-bold text-yellow-600">Veolia China</span>, which operates both <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(3)}>Direct</span> and <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(8)}>Indirect</span> Thermal Desorption units, a <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(11)}>Soil Washing</span> unit and is developing <span className="text-blue-600 underline">ISTR</span> capabilities.
              </p>
            </div>
          </div>

          {/* Right - World Map */}
          <div className="flex flex-col items-center">
            <div className="bg-gray-50 rounded-lg p-4 w-full">
              <svg viewBox="0 0 500 300" className="w-full">
                {/* Background */}
                <rect fill="#f9fafb" width="500" height="300"/>
                
                {/* World map simplified shapes */}
                {/* North America */}
                <path d="M50,60 L130,50 L145,100 L120,140 L80,150 L40,120 Z" fill="#0ea5e9" stroke="#0284c7" strokeWidth="1"/>
                
                {/* South America */}
                <path d="M100,160 L140,155 L150,220 L130,260 L95,250 L85,200 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Europe */}
                <path d="M220,55 L280,50 L290,90 L270,110 L240,105 L225,80 Z" fill="#0ea5e9" stroke="#0284c7" strokeWidth="1"/>
                
                {/* Africa */}
                <path d="M230,120 L290,115 L310,180 L280,230 L230,220 L215,170 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5"/>
                
                {/* Asia */}
                <path d="M300,50 L420,45 L450,100 L430,150 L360,160 L310,130 L295,90 Z" fill="#0ea5e9" stroke="#0284c7" strokeWidth="1"/>
                
                {/* Australia */}
                <path d="M380,190 L440,185 L455,230 L430,260 L385,255 L370,220 Z" fill="#0ea5e9" stroke="#0284c7" strokeWidth="1"/>
                
                {/* Location markers and labels */}
                {/* VNS - USA */}
                <circle cx="90" cy="100" r="5" fill="#f97316"/>
                <text x="70" y="120" fontSize="8" fill="#374151">VNS</text>
                
                {/* GRS Valtech - France */}
                <circle cx="245" cy="75" r="5" fill="#f97316"/>
                <text x="200" y="95" fontSize="8" fill="#374151">GRS Valtech</text>
                
                {/* Krüger - Denmark */}
                <circle cx="260" cy="55" r="5" fill="#f97316"/>
                <text x="250" y="45" fontSize="8" fill="#374151">Krüger</text>
                
                {/* Veolia MPPE - Netherlands */}
                <circle cx="250" cy="65" r="5" fill="#f97316"/>
                <text x="270" y="80" fontSize="8" fill="#374151">Veolia</text>
                <text x="270" y="90" fontSize="8" fill="#374151">MPPE</text>
                
                {/* Veolia China */}
                <circle cx="380" cy="90" r="5" fill="#fbbf24"/>
                <text x="340" y="105" fontSize="8" fill="#374151">Veolia China</text>
                
                {/* DDBS - Japan */}
                <circle cx="430" cy="85" r="5" fill="#f97316"/>
                <text x="435" y="80" fontSize="8" fill="#374151">DDBS</text>
                
                {/* ApolloTech - Taiwan */}
                <circle cx="410" cy="120" r="5" fill="#f97316"/>
                <text x="415" y="135" fontSize="8" fill="#374151">ApolloTech</text>
                
                {/* VANZ - Australia */}
                <circle cx="420" cy="220" r="5" fill="#f97316"/>
                <text x="395" y="245" fontSize="8" fill="#374151">VANZ</text>
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">Global reference BU distribution</p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center pt-8 border-t border-gray-200 mt-8">
          <button 
            onClick={() => onNavigate && onNavigate(1)}
            className="flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded hover:from-yellow-600 hover:to-orange-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK TO COVER PAGE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ==================== PAGE 29 - GRS VALTECH ====================
function Page29GRSValtech({ onNavigate }) {
  const capabilities = [
    'Engineering, Design, Manufacturing, Operate',
    'Projects operational management',
    'Patents registered in France and abroad'
  ];

  const globalPoints = [
    'Operate/ Manage projects for customers worldwide',
    'Integrated solution',
    'Sharp expertise'
  ];

  const onSiteExamples = [
    { label: 'Stabilization / solidification', position: 'top-left' },
    { label: 'Physical and chemical treatment of slightly polluted soil', position: 'top-right' },
    { label: 'Thermal desorption', position: 'middle-left' },
    { label: 'Biological treatment in a confined gallery under negative pressure', position: 'middle-right' },
  ];

  const inSituExamples = [
    { label: 'Venting networks', position: 'top-left' },
    { label: 'Soil Venting Thermal Extraction', position: 'top-center' },
    { label: 'Stripping towers', position: 'top-right' },
    { label: 'Physical and chemical groundwater treatment', position: 'bottom-left' },
    { label: 'Treatment modules using ion exchange resins', position: 'bottom-right' },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">GRS Valtech</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        {/* Introduction */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            <span className="text-blue-600 underline">GRS Valtech</span> is based in France, and provides soil and groundwater remediation activities to southern Europe. Operating with a different range of In-Situ, On-Site and Offsite technologies, the business unit treats over 
            <span className="text-4xl font-bold text-yellow-500 mx-2">100 000 t/year</span>
            of polluted soil and generates around 
            <span className="text-3xl font-bold text-yellow-500 mx-2">30-40 M€</span>
            per year in revenue.
          </p>
        </div>

        {/* GRS Valtech remediation solutions banner */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-3 rounded-lg mb-6">
          <h2 className="text-xl font-bold text-center">GRS Valtech remediation solutions</h2>
        </div>

        {/* Solutions Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          {/* Left - Capabilities */}
          <div className="bg-gradient-to-br from-green-700 to-green-900 text-white p-4 rounded-lg">
            <ul className="text-sm space-y-2 mb-4">
              {capabilities.map((cap, idx) => (
                <li key={idx}>•{cap}</li>
              ))}
            </ul>
            
            <div className="mt-4 pt-4 border-t border-green-600">
              <p className="font-semibold mb-2">From Europe area to worldwide :</p>
              <ol className="text-sm space-y-1">
                {globalPoints.map((point, idx) => (
                  <li key={idx}>{idx + 1}. {point}</li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right - Services */}
          <div className="bg-gradient-to-br from-green-600 to-green-800 text-white p-4 rounded-lg">
            <p className="font-bold text-yellow-300 mb-2">SOIL & GROUNDWATER :</p>
            <h3 className="text-xl font-bold mb-3">In Situ / On Site / Off Site</h3>
            <ul className="text-sm space-y-1">
              <li>•Basic pollution (soil and groundwater)</li>
              <li>•Mixed pollution : chemical/ pyrotechnic/radionuclide</li>
            </ul>
            
            {/* Arrow indicator */}
            <div className="flex justify-center mt-4">
              <div className="w-12 h-8 bg-green-400 flex items-center justify-center rounded">
                <span className="text-white text-xl">→</span>
              </div>
            </div>
          </div>
        </div>

        {/* On-site Treatment Examples */}
        <div className="mb-8">
          <div className="bg-orange-500 text-white text-center py-3 rounded-t-lg">
            <h3 className="text-lg font-bold">On-site treatment</h3>
            <p className="text-sm">Examples of work done</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 p-4 bg-gray-100 rounded-b-lg">
            {/* Row 1 */}
            <div className="bg-gray-300 rounded p-2 text-center h-32 flex flex-col justify-between">
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Stabilization / solidification</div>
              <div className="flex-1 bg-gray-400 rounded mt-1 flex items-center justify-center text-gray-600 text-xs">
                [Image: Equipment]
              </div>
            </div>
            <div className="bg-gray-300 rounded p-2 text-center h-32 flex flex-col justify-between">
              <div className="flex-1 bg-gray-400 rounded mb-1 flex items-center justify-center text-gray-600 text-xs">
                [Image: Treatment]
              </div>
            </div>
            <div className="bg-gray-300 rounded p-2 text-center h-32 flex flex-col justify-between">
              <div className="flex-1 bg-gray-400 rounded mb-1 flex items-center justify-center text-gray-600 text-xs">
                [Image: Soil pile]
              </div>
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Physical and chemical treatment of slightly polluted soil</div>
            </div>
            <div className="bg-gray-300 rounded p-2 text-center h-32 flex flex-col justify-between">
              <div className="flex-1 bg-gray-400 rounded mb-1 flex items-center justify-center text-gray-600 text-xs">
                [Image: Equipment]
              </div>
            </div>
            
            {/* Row 2 */}
            <div className="bg-gray-300 rounded p-2 text-center h-32 flex flex-col justify-between">
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Thermal desorption</div>
              <div className="flex-1 bg-gray-400 rounded mt-1 flex items-center justify-center text-gray-600 text-xs">
                [Image: Thermal unit]
              </div>
            </div>
            <div className="col-span-2 bg-gray-300 rounded p-2 text-center h-32 flex items-center justify-center">
              <div className="bg-orange-500 text-white px-4 py-2 rounded text-sm">
                <p className="font-bold">On-site treatment</p>
                <p className="text-xs">Examples of work done</p>
              </div>
            </div>
            <div className="bg-gray-300 rounded p-2 text-center h-32 flex flex-col justify-between">
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Biological treatment in a confined gallery under negative pressure</div>
              <div className="flex-1 bg-gray-400 rounded mt-1 flex items-center justify-center text-gray-600 text-xs">
                [Image: Gallery]
              </div>
            </div>
          </div>
        </div>

        {/* In situ Treatment Examples */}
        <div className="mb-8">
          <div className="bg-orange-500 text-white text-center py-3 rounded-t-lg">
            <h3 className="text-lg font-bold">In situ Treatment</h3>
            <p className="text-sm">Examples of work done</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 p-4 bg-gray-100 rounded-b-lg">
            {/* Row 1 */}
            <div className="bg-gray-300 rounded p-2 text-center h-32 flex flex-col justify-between">
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Venting networks</div>
              <div className="flex-1 bg-gray-400 rounded mt-1 flex items-center justify-center text-gray-600 text-xs">
                [Image: Venting]
              </div>
            </div>
            <div className="bg-gray-300 rounded p-2 text-center h-32 flex flex-col justify-between">
              <div className="flex-1 bg-gray-400 rounded mb-1 flex items-center justify-center text-gray-600 text-xs">
                [Image: SVE system]
              </div>
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Soil Venting Thermal Extraction</div>
            </div>
            <div className="bg-gray-300 rounded p-2 text-center h-32 flex flex-col justify-between">
              <div className="flex-1 bg-gray-400 rounded mb-1 flex items-center justify-center text-gray-600 text-xs">
                [Image: Tower]
              </div>
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Stripping towers</div>
            </div>
            <div className="bg-gray-300 rounded p-2 text-center h-32 flex flex-col justify-between">
              <div className="flex-1 bg-gray-400 rounded mb-1 flex items-center justify-center text-gray-600 text-xs">
                [Image: Equipment]
              </div>
            </div>
            
            {/* Row 2 */}
            <div className="bg-gray-300 rounded p-2 text-center h-32 flex flex-col justify-between">
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Physical and chemical groundwater treatment</div>
              <div className="flex-1 bg-gray-400 rounded mt-1 flex items-center justify-center text-gray-600 text-xs">
                [Image: Treatment]
              </div>
            </div>
            <div className="col-span-2 bg-gray-300 rounded p-2 text-center h-32 flex items-center justify-center">
              <div className="bg-orange-500 text-white px-4 py-2 rounded text-sm">
                <p className="font-bold">In situ Treatment</p>
                <p className="text-xs">Examples of work done</p>
              </div>
            </div>
            <div className="bg-gray-300 rounded p-2 text-center h-32 flex flex-col justify-between">
              <div className="bg-blue-900 text-white text-xs p-1 rounded">Treatment modules using ion exchange resins</div>
              <div className="flex-1 bg-gray-400 rounded mt-1 flex items-center justify-center text-gray-600 text-xs">
                [Image: Modules]
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center pt-4 border-t border-gray-200">
          <button 
            onClick={() => onNavigate && onNavigate(1)}
            className="flex items-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition-colors border border-gray-300"
          >
            <span>←</span>
            <span className="font-semibold">BACK TO COVER PAGE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ==================== PAGE 30 - KRÜGER ====================
function Page30Kruger({ onNavigate }) {
  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">Krüger</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        {/* Introduction */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            <span className="text-blue-600 underline">Krüger</span> is based in Denmark and has its current activity perimeter including mainly Northern Europe and Vietnam, with plans to expand their services to other Business Units. Krüger specializes in In Situ Thermal Remediation technologies (<span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(9)}>Thermal Conductive Heating</span> and <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(7)}>Steam Enhanced Extraction</span>), which can be used to treat <span className="font-bold bg-yellow-200 px-1">any kind of soils, rocks and granites, in saturated and unsaturated media, up to -50m depth, with no need for excavation.</span> Their soil and groundwater remediation operation generates close to 
            <span className="text-4xl font-bold text-green-500 mx-2">7-8 M$</span>
            in revenue per year.
          </p>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Image 1 - Aerial view */}
          <div className="bg-gray-200 rounded-lg overflow-hidden h-48 md:h-64">
            <div className="w-full h-full bg-gradient-to-br from-green-700 to-green-900 flex items-center justify-center">
              <div className="text-center text-white p-4">
                <svg viewBox="0 0 100 80" className="w-24 h-24 mx-auto mb-2">
                  {/* Aerial view representation */}
                  <rect fill="#4ade80" x="0" y="0" width="100" height="80" rx="4"/>
                  {/* Fields */}
                  <rect fill="#166534" x="5" y="5" width="40" height="30"/>
                  <rect fill="#15803d" x="50" y="5" width="45" height="35"/>
                  <rect fill="#22c55e" x="5" y="40" width="90" height="35"/>
                  {/* Site markers */}
                  <circle fill="#f97316" cx="30" cy="55" r="5"/>
                  <circle fill="#f97316" cx="60" cy="55" r="5"/>
                </svg>
                <p className="text-xs">Aerial view of remediation site</p>
              </div>
            </div>
          </div>
          
          {/* Image 2 - Equipment */}
          <div className="bg-gray-200 rounded-lg overflow-hidden h-48 md:h-64">
            <div className="w-full h-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
              <div className="text-center text-white p-4">
                <svg viewBox="0 0 100 80" className="w-24 h-24 mx-auto mb-2">
                  {/* Equipment representation */}
                  <rect fill="#1e40af" x="0" y="0" width="100" height="80" rx="4"/>
                  {/* Containers/Units */}
                  <rect fill="#3b82f6" x="10" y="30" width="20" height="40"/>
                  <rect fill="#60a5fa" x="35" y="25" width="25" height="45"/>
                  <rect fill="#3b82f6" x="65" y="35" width="25" height="35"/>
                  {/* Pipes */}
                  <line x1="30" y1="50" x2="35" y2="50" stroke="#fbbf24" strokeWidth="3"/>
                  <line x1="60" y1="50" x2="65" y2="50" stroke="#fbbf24" strokeWidth="3"/>
                </svg>
                <p className="text-xs">ISTR treatment equipment</p>
              </div>
            </div>
          </div>
          
          {/* Image 3 - Well network */}
          <div className="bg-gray-200 rounded-lg overflow-hidden h-48 md:h-64">
            <div className="w-full h-full bg-gradient-to-br from-amber-100 to-amber-300 flex items-center justify-center">
              <div className="text-center text-gray-700 p-4">
                <svg viewBox="0 0 100 80" className="w-24 h-24 mx-auto mb-2">
                  {/* Well network representation */}
                  <rect fill="#fef3c7" x="0" y="0" width="100" height="80" rx="4"/>
                  {/* Ground */}
                  <rect fill="#d4a574" x="0" y="60" width="100" height="20"/>
                  {/* Wells */}
                  <line x1="15" y1="30" x2="15" y2="70" stroke="#374151" strokeWidth="2"/>
                  <line x1="35" y1="25" x2="35" y2="70" stroke="#374151" strokeWidth="2"/>
                  <line x1="55" y1="30" x2="55" y2="70" stroke="#374151" strokeWidth="2"/>
                  <line x1="75" y1="25" x2="75" y2="70" stroke="#374151" strokeWidth="2"/>
                  <line x1="90" y1="30" x2="90" y2="70" stroke="#374151" strokeWidth="2"/>
                  {/* Well heads */}
                  <rect fill="#6b7280" x="12" y="25" width="6" height="8"/>
                  <rect fill="#6b7280" x="32" y="20" width="6" height="8"/>
                  <rect fill="#6b7280" x="52" y="25" width="6" height="8"/>
                  <rect fill="#6b7280" x="72" y="20" width="6" height="8"/>
                  <rect fill="#6b7280" x="87" y="25" width="6" height="8"/>
                </svg>
                <p className="text-xs">TCH well network installation</p>
              </div>
            </div>
          </div>
        </div>

        {/* Video Link */}
        <div className="mb-8">
          <p className="text-sm text-blue-600 underline cursor-pointer">
            Click here to watch the Krüger ISTR Technology informational video.
          </p>
        </div>

        {/* Key Capabilities Summary */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Key Capabilities</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">✓</span>
              </div>
              <div>
                <p className="font-semibold text-gray-800">In Situ Thermal Remediation</p>
                <p className="text-sm text-gray-600">TCH and Steam Enhanced Extraction</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">✓</span>
              </div>
              <div>
                <p className="font-semibold text-gray-800">All soil types</p>
                <p className="text-sm text-gray-600">Soils, rocks, granites - saturated & unsaturated</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">✓</span>
              </div>
              <div>
                <p className="font-semibold text-gray-800">Deep treatment</p>
                <p className="text-sm text-gray-600">Up to -50m depth without excavation</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">✓</span>
              </div>
              <div>
                <p className="font-semibold text-gray-800">Geographic reach</p>
                <p className="text-sm text-gray-600">Northern Europe, Vietnam, expanding</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center pt-4 border-t border-gray-200">
          <button 
            onClick={() => onNavigate && onNavigate(1)}
            className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded hover:from-yellow-500 hover:to-orange-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK TO COVER PAGE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ==================== PAGE 31 - MPPE SYSTEMS ====================
function Page31MPPESystems({ onNavigate }) {
  const schwarzepumpeSpecs = [
    'Schwarzepumpe since 2004',
    'Flow: 20 m3/hr',
    'BTEX 233,000 μg/l (ppb)',
    'Naphtalene 500 μg/l (ppb)',
    'PAHs 153 μg/l (ppb)',
    '> 99% removal',
    'Performance guaranteed'
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">MPPE Systems</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        {/* Introduction */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(19)}>MPPE technology</span>, based in the Netherlands, is well known and largely used in the Oil & Gas industry. MPPE also provides surface and ground water remediation activities in Europe and Vietnam, and are looking to expand this activity to other Business Units. Their <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(19)}>Macro Porous Polymer Extraction</span> technology, uses liquid-to-liquid extraction to remove pollutants in water with high efficiency. The MPPE system is <span className="font-bold bg-yellow-200 px-1">fully automated, requires minimal operator attention, uses no chemicals and produces no sludges or not off gases.</span> Their groundwater remediation operation generates around 
            <span className="text-4xl font-bold text-green-500 mx-2">1 M$</span>
            in revenue per year.
          </p>
          <p className="text-sm text-gray-600 mt-3">
            To see all MPPE references, plase click <span className="text-blue-600 underline cursor-pointer">here</span>.
          </p>
        </div>

        {/* MPPE solutions banner */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-3 rounded-lg mb-6">
          <h2 className="text-xl font-bold text-center">MPPE solutions for groundwater remediation</h2>
        </div>

        {/* Case Study - LMBV Germany */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            7 <span className="text-orange-500">MPPE</span> Units for LMBV Germany
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left - Main image and specs */}
            <div className="space-y-4">
              {/* Mobile unit info */}
              <div className="bg-gradient-to-br from-red-700 to-red-900 rounded-lg p-4 relative">
                <div className="absolute top-4 left-4 bg-black/50 text-white text-xs p-2 rounded max-w-[200px]">
                  <p className="font-semibold">MPPE Mobile unit can be built locally and installed in different climates</p>
                </div>
                
                {/* SVG representation of MPPE unit */}
                <svg viewBox="0 0 300 200" className="w-full">
                  <rect fill="#7f1d1d" width="300" height="200" rx="8"/>
                  
                  {/* Container structure */}
                  <rect x="20" y="60" width="260" height="120" fill="#991b1b" stroke="#fca5a5" strokeWidth="2" rx="4"/>
                  
                  {/* Columns/vessels */}
                  <rect x="40" y="80" width="30" height="80" fill="#dc2626" stroke="#fca5a5" strokeWidth="1" rx="2"/>
                  <rect x="80" y="75" width="35" height="90" fill="#b91c1c" stroke="#fca5a5" strokeWidth="1" rx="2"/>
                  <rect x="125" y="80" width="30" height="80" fill="#dc2626" stroke="#fca5a5" strokeWidth="1" rx="2"/>
                  <rect x="165" y="70" width="40" height="95" fill="#991b1b" stroke="#fca5a5" strokeWidth="1" rx="2"/>
                  <rect x="215" y="85" width="45" height="75" fill="#b91c1c" stroke="#fca5a5" strokeWidth="1" rx="2"/>
                  
                  {/* Piping */}
                  <line x1="55" y1="120" x2="80" y2="120" stroke="#fca5a5" strokeWidth="2"/>
                  <line x1="115" y1="120" x2="125" y2="120" stroke="#fca5a5" strokeWidth="2"/>
                  <line x1="155" y1="120" x2="165" y2="120" stroke="#fca5a5" strokeWidth="2"/>
                  <line x1="205" y1="120" x2="215" y2="120" stroke="#fca5a5" strokeWidth="2"/>
                  
                  {/* Indicator circles */}
                  <circle cx="55" cy="90" r="8" fill="none" stroke="#ef4444" strokeWidth="3"/>
                  <circle cx="140" cy="95" r="8" fill="none" stroke="#ef4444" strokeWidth="3"/>
                  <circle cx="237" cy="100" r="8" fill="none" stroke="#ef4444" strokeWidth="3"/>
                </svg>
                
                {/* Specifications list */}
                <div className="mt-4 bg-white/90 rounded p-3">
                  <ul className="text-xs text-gray-800 space-y-1">
                    {schwarzepumpeSpecs.map((spec, idx) => (
                      <li key={idx}>• {spec}</li>
                    ))}
                  </ul>
                </div>
                
                {/* Veolia badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-white/90 px-2 py-1 rounded">
                  <div className="w-1 h-4 bg-red-500"></div>
                  <span className="text-xs font-bold text-gray-800">Veolia soil and underground water remediation technologies</span>
                </div>
              </div>
            </div>

            {/* Right - Additional images */}
            <div className="space-y-4">
              {/* Top image - Exterior view */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg h-40 flex items-center justify-center">
                <div className="text-center text-white p-4">
                  <svg viewBox="0 0 120 80" className="w-32 h-20 mx-auto mb-2">
                    <rect fill="#1e40af" width="120" height="80" rx="4"/>
                    {/* Building structure */}
                    <rect x="10" y="30" width="100" height="45" fill="#3b82f6" stroke="#93c5fd" strokeWidth="1"/>
                    {/* Equipment on top */}
                    <rect x="20" y="20" width="20" height="15" fill="#60a5fa"/>
                    <rect x="50" y="15" width="25" height="20" fill="#2563eb"/>
                    <rect x="85" y="22" width="15" height="13" fill="#60a5fa"/>
                    {/* Number indicator */}
                    <circle cx="100" cy="50" r="12" fill="#22c55e"/>
                    <text x="100" y="55" fontSize="12" fill="white" textAnchor="middle" fontWeight="bold">3</text>
                  </svg>
                  <p className="text-xs">MPPE containerized unit</p>
                </div>
              </div>
              
              {/* Bottom image - Interior/equipment detail */}
              <div className="bg-gradient-to-br from-slate-700 to-slate-900 rounded-lg h-40 flex items-center justify-center">
                <div className="text-center text-white p-4">
                  <svg viewBox="0 0 120 80" className="w-32 h-20 mx-auto mb-2">
                    <rect fill="#334155" width="120" height="80" rx="4"/>
                    {/* Piping system */}
                    <circle cx="30" cy="40" r="15" fill="none" stroke="#60a5fa" strokeWidth="3"/>
                    <circle cx="60" cy="40" r="12" fill="none" stroke="#3b82f6" strokeWidth="3"/>
                    <circle cx="90" cy="40" r="18" fill="none" stroke="#2563eb" strokeWidth="3"/>
                    {/* Connecting pipes */}
                    <line x1="45" y1="40" x2="48" y2="40" stroke="#94a3b8" strokeWidth="4"/>
                    <line x1="72" y1="40" x2="72" y2="40" stroke="#94a3b8" strokeWidth="4"/>
                    {/* Valve */}
                    <rect x="55" y="55" width="10" height="15" fill="#0ea5e9"/>
                  </svg>
                  <p className="text-xs">Internal piping and instrumentation</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Features Summary */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">MPPE System Advantages</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-white rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-green-600 text-xl">⚡</span>
              </div>
              <p className="text-sm font-semibold text-gray-800">Fully Automated</p>
            </div>
            <div className="text-center p-3 bg-white rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-blue-600 text-xl">👤</span>
              </div>
              <p className="text-sm font-semibold text-gray-800">Minimal Operator</p>
            </div>
            <div className="text-center p-3 bg-white rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-purple-600 text-xl">🧪</span>
              </div>
              <p className="text-sm font-semibold text-gray-800">No Chemicals</p>
            </div>
            <div className="text-center p-3 bg-white rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-orange-600 text-xl">♻️</span>
              </div>
              <p className="text-sm font-semibold text-gray-800">No Sludge/Off-gas</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center pt-4 border-t border-gray-200">
          <button 
            onClick={() => onNavigate && onNavigate(1)}
            className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded hover:from-yellow-500 hover:to-orange-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK TO COVER PAGE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ==================== PAGE 32 - VNS (VEOLIA NUCLEAR SOLUTIONS) ====================
function Page32VNS({ onNavigate }) {
  const vitrificationFeatures = [
    { text: 'Highly flexible, ', highlight: 'batch-based', suffix: ' technology for treating hazardous and nuclear wastes - unique technology' },
    { text: 'Uses electricity to melt waste materials to either ', highlight: 'destroy or immobilize', suffix: ' contaminants and can be deployed in variety of platforms (in-ground, in-container or hybrid in-cell treatment)' },
    { text: 'Final product is identical to natural obsidian - very durable and resistant to weathering - equivalent to waste form used for high level nuclear waste', highlight: null, suffix: '' },
    { text: 'Robust - Treats contaminated soils, sludges, metals, organics, bulky D&D debris, etc. simultaneously, ', highlight: 'with little or no pretreatment steps', suffix: ' (e.g., size reduction, sorting)' },
    { text: 'GeoMelt treats sodium metal contaminated waste and ', highlight: 'eliminates hydrogen generation and problematic secondary waste', suffix: '' },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-2xl font-bold text-gray-800 underline">VNS (Veolia Nuclear Solutions)</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        {/* Introduction */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            <span className="text-blue-600 underline">Veolia Nuclear Solutions</span> is based in the United States, and is composed of three specialists in radioactive soil/waste management: <span className="font-semibold">Kurion</span>, <span className="font-semibold">Alaron</span> and <span className="font-semibold">Asteralis</span>. One of the major soil treatment solutions provided by VNS is the Geomelt technology which is based on the vitrification of contaminated soil/waste in very high temperature (more than 1500 °C).
          </p>
        </div>

        {/* GeoMelt technology banner */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-3 rounded-lg mb-6">
          <h2 className="text-lg font-bold">GeoMelt® technology: Overview for stabilization of nuclear pollution in soil</h2>
        </div>

        {/* Treatment Types */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* In-Situ Treatment */}
          <div className="bg-gray-100 rounded-lg p-3">
            <h4 className="font-bold text-sm text-gray-800 mb-2">In-Situ Treatment</h4>
            <p className="text-xs text-gray-600 mb-3">On-site in-place treatment for buried wastes in pits, trenches or shafts</p>
            <div className="bg-gradient-to-br from-amber-700 to-amber-900 rounded h-32 flex items-center justify-center">
              <svg viewBox="0 0 100 80" className="w-20 h-16">
                <rect fill="#78350f" width="100" height="80"/>
                {/* Ground layers */}
                <rect fill="#92400e" x="0" y="50" width="100" height="30"/>
                {/* Treatment zone */}
                <rect fill="#f59e0b" x="30" y="30" width="40" height="40" opacity="0.7"/>
                {/* Equipment on surface */}
                <rect fill="#6b7280" x="35" y="15" width="30" height="20"/>
              </svg>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">Subsurface Planar Vitrification (SPV)</p>
          </div>

          {/* In-Container Treatment */}
          <div className="bg-gray-100 rounded-lg p-3">
            <h4 className="font-bold text-sm text-gray-800 mb-2">In-Container Treatment</h4>
            <p className="text-xs text-gray-600 mb-3">On or off-site treatment of packaged or bulk wastes (with or without reusable container)</p>
            <div className="bg-gradient-to-br from-green-600 to-green-800 rounded h-32 flex items-center justify-center">
              <svg viewBox="0 0 100 80" className="w-20 h-16">
                <rect fill="#166534" width="100" height="80"/>
                {/* Container structure */}
                <rect fill="#4ade80" x="20" y="20" width="60" height="50" rx="2"/>
                {/* Internal components */}
                <rect fill="#22c55e" x="30" y="30" width="15" height="30"/>
                <rect fill="#16a34a" x="50" y="25" width="20" height="35"/>
                {/* Lid */}
                <rect fill="#6b7280" x="15" y="15" width="70" height="8"/>
              </svg>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">In-Container Vitrification (ICV™)</p>
          </div>

          {/* In-Cell Treatment */}
          <div className="bg-gray-100 rounded-lg p-3">
            <h4 className="font-bold text-sm text-gray-800 mb-2">In-Cell Treatment</h4>
            <p className="text-xs text-gray-600 mb-3">Large inexpensive and reusable cells</p>
            <div className="bg-gradient-to-br from-slate-600 to-slate-800 rounded h-32 flex items-center justify-center">
              <svg viewBox="0 0 100 80" className="w-20 h-16">
                <rect fill="#475569" width="100" height="80"/>
                {/* Cell structures */}
                <rect fill="#94a3b8" x="10" y="25" width="35" height="45" rx="2"/>
                <rect fill="#64748b" x="55" y="25" width="35" height="45" rx="2"/>
                {/* Cell contents */}
                <rect fill="#cbd5e1" x="15" y="35" width="25" height="30"/>
                <rect fill="#94a3b8" x="60" y="35" width="25" height="30"/>
              </svg>
            </div>
          </div>
        </div>

        {/* GeoMelt History Box */}
        <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 mb-6">
          <h4 className="font-bold text-gray-800 mb-2">GeoMelt® History</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Base Technology Developed by US Department of Energy at the Pacific Northwest National Laboratory</li>
            <li>• Commercialized in 1993</li>
            <li>• 26,000 MT of waste treated (approx. half hazardous waste and half radioactive)</li>
          </ul>
          <p className="text-xs text-gray-500 mt-2">CoE Soil remediation GeoMelt® ISV / March 31st 2017</p>
        </div>

        {/* GeoMelt Vitrification features */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-orange-500 mb-4">GeoMelt Vitrification features:</h3>
          <ul className="space-y-3 text-sm text-gray-700">
            {vitrificationFeatures.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-orange-500 font-bold">•</span>
                <span>
                  {feature.text}
                  {feature.highlight && <span className="bg-yellow-200 px-1 font-semibold">{feature.highlight}</span>}
                  {feature.highlight === 'eliminates hydrogen generation and problematic secondary waste' ? 
                    <span className="text-green-600 font-semibold">{feature.highlight}</span> : null}
                  {feature.suffix}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* GeoMelt ICV Vitrified Product banner */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-3 rounded-lg mb-4">
          <h2 className="text-lg font-bold">GeoMelt® ICV Vitrified Product</h2>
        </div>

        {/* Stabilized product images */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-gray-800 mb-3">Stabilized product after GeoMelt® treatment</p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {[1,2,3,4,5,6].map((num) => (
              <div key={num} className="bg-gradient-to-br from-gray-600 to-gray-800 rounded h-24 flex items-center justify-center">
                <div className="text-center text-white">
                  <svg viewBox="0 0 40 40" className="w-10 h-10 mx-auto">
                    <circle cx="20" cy="20" r="15" fill="#1f2937"/>
                    <circle cx="20" cy="20" r="10" fill="#374151"/>
                    <circle cx="20" cy="20" r="5" fill="#4b5563"/>
                  </svg>
                  <p className="text-xs mt-1">Sample {num}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1 mt-2">
            <div className="w-1 h-4 bg-red-500"></div>
            <span className="text-xs text-gray-600">Veolia soil and underground water remediation technologies</span>
          </div>
        </div>

        {/* In-Situ GeoMelt treatment banner */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white p-3 rounded-lg mb-4">
          <h2 className="text-lg font-bold">In-Situ GeoMelt® treatment</h2>
        </div>

        {/* In-Situ treatment images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg h-48 flex items-center justify-center">
            <div className="text-center text-white p-4">
              <svg viewBox="0 0 120 80" className="w-32 h-20 mx-auto mb-2">
                <rect fill="#92400e" width="120" height="80" rx="4"/>
                {/* Treatment site */}
                <rect fill="#78350f" x="0" y="50" width="120" height="30"/>
                {/* Equipment */}
                <circle cx="40" cy="40" r="15" fill="#fbbf24" opacity="0.6"/>
                <rect fill="#6b7280" x="70" y="25" width="30" height="30"/>
                {/* Crane/equipment */}
                <line x1="85" y1="25" x2="85" y2="10" stroke="#9ca3af" strokeWidth="3"/>
                <line x1="75" y1="10" x2="95" y2="10" stroke="#9ca3af" strokeWidth="2"/>
              </svg>
              <p className="text-xs">In-situ treatment setup</p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-stone-500 to-stone-700 rounded-lg h-48 flex items-center justify-center">
            <div className="text-center text-white p-4">
              <svg viewBox="0 0 120 80" className="w-32 h-20 mx-auto mb-2">
                <rect fill="#78716c" width="120" height="80" rx="4"/>
                {/* Vitrified mass */}
                <ellipse cx="60" cy="50" rx="45" ry="25" fill="#44403c"/>
                <ellipse cx="60" cy="45" rx="35" ry="18" fill="#57534e"/>
                <ellipse cx="60" cy="40" rx="20" ry="10" fill="#78716c"/>
              </svg>
              <p className="text-xs">Vitrified mass result</p>
            </div>
          </div>
        </div>

        {/* Veolia badge */}
        <div className="flex items-center gap-1 mb-8">
          <div className="w-1 h-4 bg-red-500"></div>
          <span className="text-xs text-gray-600">Veolia soil and underground water remediation technologies</span>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center pt-4 border-t border-gray-200">
          <button 
            onClick={() => onNavigate && onNavigate(1)}
            className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded hover:from-yellow-500 hover:to-orange-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK TO COVER PAGE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ==================== PAGE 33 - APOLLOTECH ====================
function Page33ApolloTech({ onNavigate }) {
  const pentagonElements = [
    { label: 'Knowledge about the feature of underground environment', color: 'bg-cyan-400', position: 'top' },
    { label: 'Micro controlling of delivering method', color: 'bg-yellow-400', position: 'right-top' },
    { label: 'Dynamic designed remediation system', color: 'bg-yellow-400', position: 'right-bottom' },
    { label: 'Time and space series analysis', color: 'bg-purple-400', position: 'left-bottom' },
    { label: 'Detailed design of delivering method', color: 'bg-pink-400', position: 'left-top' },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">ApolloTech</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        {/* Introduction */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-3">
            <span className="text-blue-600 underline">ApolloTech</span> is based in Taiwan with a wide range of in-situ / on site / offsite technologies for soil and groundwater remediation, such as <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(5)}>In-Situ Bioremediation</span>, <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(6)}>In-Situ Chemical Oxidation</span>, <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(10)}>Soil Venting</span> and <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(11)}>Soil Washing</span>. ApolloTech also performs the modelling of pollution spreading and engineering design for their clients. They have over 
            <span className="text-3xl font-bold text-yellow-500 mx-2">50</span>
            currently ongoing contracts and their operation generates around 
            <span className="text-4xl font-bold text-yellow-500 mx-2">18-20 M$</span>
            of revenue per year.
          </p>
          <p className="text-sm text-gray-600">
            ApolloTech promotes the concept of <span className="font-bold">Surgical Remediation</span>, which consists in a case-to-case, adaptative remediation design that allows for higher efficiency and efficacy in the treatment.
          </p>
        </div>

        {/* Pentagon of Surgical Remediation */}
        <div className="bg-gradient-to-br from-slate-700 to-slate-900 rounded-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-pink-400 text-center mb-6">Pentagon of Surgical Remediation</h2>
          
          <div className="relative max-w-lg mx-auto h-80">
            {/* Center - Surgical Remediation */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-green-400 to-green-600 rounded-full w-32 h-32 flex items-center justify-center z-10 shadow-lg">
              <div className="text-center">
                <p className="font-bold text-white text-lg">Surgical</p>
                <p className="font-bold text-white text-lg">Remediation</p>
              </div>
            </div>
            
            {/* Top - Knowledge */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-cyan-400 rounded-2xl px-4 py-2 max-w-[140px] text-center shadow-md">
              <p className="text-xs font-semibold text-gray-800">Knowledge about the feature of underground environment</p>
            </div>
            
            {/* Right Top - Micro controlling */}
            <div className="absolute top-16 right-0 bg-yellow-400 rounded-2xl px-4 py-2 max-w-[130px] text-center shadow-md">
              <p className="text-xs font-semibold text-gray-800">Micro controlling of delivering method</p>
            </div>
            
            {/* Right Bottom - Dynamic designed */}
            <div className="absolute bottom-8 right-0 bg-yellow-400 rounded-2xl px-4 py-2 max-w-[130px] text-center shadow-md">
              <p className="text-xs font-semibold text-gray-800">Dynamic designed remediation system</p>
            </div>
            
            {/* Left Bottom - Time and space */}
            <div className="absolute bottom-8 left-0 bg-purple-400 rounded-2xl px-4 py-2 max-w-[130px] text-center shadow-md">
              <p className="text-xs font-semibold text-gray-800">Time and space series analysis</p>
            </div>
            
            {/* Left Top - Detailed design */}
            <div className="absolute top-16 left-0 bg-pink-400 rounded-2xl px-4 py-2 max-w-[130px] text-center shadow-md">
              <p className="text-xs font-semibold text-gray-800">Detailed design of delivering method</p>
            </div>
            
            {/* Connecting lines (SVG overlay) */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 320">
              {/* Lines from center to each element */}
              <line x1="200" y1="160" x2="200" y2="50" stroke="#60a5fa" strokeWidth="2" opacity="0.5"/>
              <line x1="200" y1="160" x2="340" y2="90" stroke="#fbbf24" strokeWidth="2" opacity="0.5"/>
              <line x1="200" y1="160" x2="340" y2="240" stroke="#fbbf24" strokeWidth="2" opacity="0.5"/>
              <line x1="200" y1="160" x2="60" y2="240" stroke="#c084fc" strokeWidth="2" opacity="0.5"/>
              <line x1="200" y1="160" x2="60" y2="90" stroke="#f472b6" strokeWidth="2" opacity="0.5"/>
            </svg>
          </div>
        </div>

        {/* Injection Technologies Section */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-4">
            ApolloTech has extensive experience with in-situ remediation technologies, which are coupled with <span className="text-blue-600 underline cursor-pointer" onClick={() => onNavigate && onNavigate(13)}>innovative injection methods</span>.
          </p>
        </div>

        {/* Overview of Injection Evaluation */}
        <div className="bg-gradient-to-br from-emerald-700 to-emerald-900 rounded-lg p-4 mb-6">
          <h2 className="text-xl font-bold text-white mb-4">
            <span className="text-yellow-400">⚙</span> Overview of Injection Evaluation and Implementation
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left side - Equipment images */}
            <div className="space-y-3">
              <div className="bg-gray-200 rounded p-2 flex items-center gap-3">
                <div className="bg-gray-400 rounded w-16 h-12 flex items-center justify-center">
                  <svg viewBox="0 0 40 30" className="w-10 h-8">
                    <rect fill="#6b7280" width="40" height="30" rx="2"/>
                    <circle cx="10" cy="15" r="5" fill="#374151"/>
                    <rect fill="#4b5563" x="20" y="8" width="15" height="14" rx="1"/>
                  </svg>
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-gray-800">DPI Control valve</p>
                  <p className="text-gray-600">8 channel controller</p>
                </div>
              </div>
              
              <div className="bg-blue-100 rounded p-2">
                <p className="text-xs font-semibold text-blue-800">Multi-DPI well multi-depth injection</p>
              </div>
              
              <div className="bg-yellow-100 rounded p-2">
                <p className="text-xs font-semibold text-yellow-800">Real-time receiving transmission information</p>
              </div>
            </div>
            
            {/* Right side - Process description */}
            <div className="space-y-3">
              <div className="bg-orange-400 rounded p-2 text-center">
                <p className="text-xs font-semibold text-white">Installing double packer and conducting the injection</p>
              </div>
              
              <div className="bg-cyan-100 rounded p-2">
                <p className="text-xs font-semibold text-cyan-800">DPI Injection and CHERT (Cross Hole Electrical Resistivity Tomography) Time-Lapse Survey</p>
              </div>
              
              <div className="bg-green-100 rounded p-2">
                <p className="text-xs text-green-800">
                  <span className="font-semibold">Chose rapid high efficient Remediation Biostimulation Regents which used in high pollutant concentration</span>
                  <br/>(EcoClean / EcoClean-E)
                </p>
              </div>
              
              {/* DPI wells indicators */}
              <div className="flex justify-around">
                <span className="bg-gray-800 text-white text-xs px-2 py-1 rounded">DPI well</span>
                <span className="bg-gray-800 text-white text-xs px-2 py-1 rounded">DPI well</span>
                <span className="bg-gray-800 text-white text-xs px-2 py-1 rounded">DPI well</span>
              </div>
            </div>
          </div>
        </div>

        {/* Key Capabilities */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">ApolloTech Key Capabilities</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-white rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-blue-600 text-xl">🔬</span>
              </div>
              <p className="text-sm font-semibold text-gray-800">In-Situ Bioremediation</p>
            </div>
            <div className="text-center p-3 bg-white rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-orange-600 text-xl">⚗️</span>
              </div>
              <p className="text-sm font-semibold text-gray-800">Chemical Oxidation</p>
            </div>
            <div className="text-center p-3 bg-white rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-green-600 text-xl">💨</span>
              </div>
              <p className="text-sm font-semibold text-gray-800">Soil Venting</p>
            </div>
            <div className="text-center p-3 bg-white rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-cyan-600 text-xl">🚿</span>
              </div>
              <p className="text-sm font-semibold text-gray-800">Soil Washing</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center pt-4 border-t border-gray-200">
          <button 
            onClick={() => onNavigate && onNavigate(1)}
            className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded hover:from-yellow-500 hover:to-orange-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK TO COVER PAGE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ==================== PAGE 34 - DDBS ====================
function Page34DDBS({ onNavigate }) {
  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gray-100 p-4 flex justify-between items-start border-b-4 border-emerald-600">
        <h1 className="text-3xl font-bold text-gray-800 underline">DDBS</h1>
        <div className="flex items-center gap-1">
          <div className="w-2 h-8 bg-red-500 rounded-sm"></div>
          <span className="text-xl font-bold text-gray-800">VEOLIA</span>
        </div>
      </div>

      <div className="p-6">
        {/* Introduction */}
        <div className="mb-8">
          <p className="text-sm text-gray-600 mb-4">
            <span className="text-blue-600 underline">DDBS</span> is based in China and recently acquiered by Veolia. DDBS is a solid player on the remediation market in China.
          </p>
          <p className="text-sm text-gray-600 mb-4">
            Their In-Situ Thermal Remediation technology is similar to Krüger with the main difference that it is gas heating (vs electricity heating for Krüger technology).
          </p>
          <p className="text-sm text-gray-600">
            DDBS is currently under integration by Veolia China.
          </p>
        </div>

        {/* Visual comparison card */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8 max-w-xl">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Technology Comparison</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-blue-500">
              <h4 className="font-bold text-blue-600 mb-2">DDBS</h4>
              <p className="text-sm text-gray-600">In-Situ Thermal Remediation</p>
              <p className="text-sm font-semibold text-gray-800 mt-2">🔥 Gas Heating</p>
              <p className="text-xs text-gray-500 mt-1">Based in China</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-green-500">
              <h4 className="font-bold text-green-600 mb-2">Krüger</h4>
              <p className="text-sm text-gray-600">In-Situ Thermal Remediation</p>
              <p className="text-sm font-semibold text-gray-800 mt-2">⚡ Electricity Heating</p>
              <p className="text-xs text-gray-500 mt-1">Based in Denmark</p>
            </div>
          </div>
        </div>

        {/* Status badge */}
        <div className="inline-flex items-center gap-2 bg-yellow-100 border border-yellow-300 rounded-full px-4 py-2 mb-8">
          <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-yellow-800">Under integration by Veolia China</span>
        </div>

        {/* Key Info Summary */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">DDBS at a Glance</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
                <span className="text-2xl">🇨🇳</span>
              </div>
              <p className="font-semibold text-gray-800">Location</p>
              <p className="text-sm text-gray-600">China</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
                <span className="text-2xl">🔥</span>
              </div>
              <p className="font-semibold text-gray-800">Technology</p>
              <p className="text-sm text-gray-600">Gas-heated ISTR</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
                <span className="text-2xl">🤝</span>
              </div>
              <p className="font-semibold text-gray-800">Status</p>
              <p className="text-sm text-gray-600">Veolia Integration</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center pt-4 border-t border-gray-200">
          <button 
            onClick={() => onNavigate && onNavigate(1)}
            className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-red-500 text-white px-4 py-2 rounded hover:from-pink-600 hover:to-red-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK TO COVER PAGE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ==================== MAIN APP WITH TABS ====================
const pages = [
  { id: 1, label: 'Cover', component: Page1Cover },
  { id: 2, label: 'Biopile', component: Page2Biopile },
  { id: 3, label: 'Direct Thermal Desorption', component: Page3DirectThermalDesorption },
  { id: 4, label: 'GeoMelt / Vitrification', component: Page4GeoMelt },
  { id: 5, label: 'In-Situ Bioremediation', component: Page5InSituBioremediation },
  { id: 6, label: 'In-Situ Chemical Oxidation', component: Page6ISCO },
  { id: 7, label: 'In-Situ Steam Enhanced Extraction', component: Page7SEE },
  { id: 8, label: 'Indirect Thermal Desorption', component: Page8ITDU },
  { id: 9, label: 'In-Situ Thermal Conductive Heating', component: Page9TCH },
  { id: 10, label: 'Soil Venting', component: Page10SoilVenting },
  { id: 11, label: 'Soil Washing', component: Page11SoilWashing },
  { id: 12, label: 'Stabilisation / Solidification', component: Page12Stabilisation },
  { id: 13, label: 'Amendment Delivery (Injection)', component: Page13InjectionMethods },
  { id: 14, label: 'Groundwater Remediation', component: Page14GroundwaterIndex },
  { id: 15, label: 'Air Sparging', component: Page15AirSparging },
  { id: 16, label: 'Air Stripping', component: Page16AirStripping },
  { id: 17, label: 'Activated Carbon', component: Page17ActivatedCarbon },
  { id: 18, label: 'Ion-Exchange Resin', component: Page18IonExchangeResin },
  { id: 19, label: 'MPPE', component: Page19MPPE },
  { id: 20, label: 'Soil Gas Remediation', component: Page20SoilGasIndex },
  { id: 21, label: 'Activated Carbon (Gas)', component: Page21ActivatedCarbonSoilGas },
  { id: 22, label: 'Biofilter', component: Page22Biofilter },
  { id: 23, label: 'Catalytic Oxidation', component: Page23CatalyticOxidation },
  { id: 24, label: 'Photolytic Oxidation', component: Page24PhotolyticOxidation },
  { id: 25, label: 'Complex Pollutants', component: Page25ComplexPollutantsIndex },
  { id: 26, label: 'PFAS Remediation', component: Page26PFASRemediation },
  { id: 27, label: 'Mercury Remediation', component: Page27MercuryRemediation },
  { id: 28, label: 'Specialists', component: Page28Specialists },
  { id: 29, label: 'GRS Valtech', component: Page29GRSValtech },
  { id: 30, label: 'Krüger', component: Page30Kruger },
  { id: 31, label: 'MPPE Systems', component: Page31MPPESystems },
  { id: 32, label: 'VNS', component: Page32VNS },
  { id: 33, label: 'ApolloTech', component: Page33ApolloTech },
  { id: 34, label: 'DDBS', component: Page34DDBS },
];

export default function App() {
  const [activeTab, setActiveTab] = useState(1);
  const ActiveComponent = pages.find(p => p.id === activeTab)?.component || (() => null);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation par onglets */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="border-b border-gray-200 overflow-x-auto">
          <div className="flex min-w-max">
            {pages.map((page) => (
              <button
                key={page.id}
                onClick={() => setActiveTab(page.id)}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2
                  ${activeTab === page.id 
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-600' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800 border-transparent'
                  }`}
              >
                {page.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contenu de la page active */}
      <div className="bg-white min-h-screen">
        <ActiveComponent onNavigate={setActiveTab} />
      </div>

      {/* Navigation footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 flex justify-between items-center shadow-lg">
        <button
          onClick={() => setActiveTab(prev => Math.max(1, prev - 1))}
          disabled={activeTab === 1}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 
                     disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          ← Précédent
        </button>
        
        <span className="text-sm text-gray-500 font-medium">
          Page {activeTab} / 34
        </span>
        
        <button
          onClick={() => setActiveTab(prev => Math.min(34, prev + 1))}
          disabled={activeTab === 34}
          className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 
                     disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Suivant →
        </button>
      </div>
    </div>
  );
}