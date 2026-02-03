import WorldMap from './WorldMap';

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
            <div className="flex flex-col items-center">
              <table className="w-full border-collapse mb-2">
                <thead>
                  <tr>
                    <th className="bg-cyan-400 border border-cyan-400 px-4 py-2 text-sm font-bold text-gray-800">Trial no.</th>
                    <th className="bg-cyan-400 border border-cyan-400 px-4 py-2 text-sm font-bold text-gray-800">1</th>
                    <th className="bg-cyan-400 border border-cyan-400 px-4 py-2 text-sm font-bold text-gray-800">2</th>
                    <th className="bg-cyan-400 border border-cyan-400 px-4 py-2 text-sm font-bold text-gray-800">3</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="bg-cyan-200 border border-cyan-300 px-4 py-2 text-sm font-semibold text-gray-800">Total Hg pre (mg/kg DM)</td>
                    <td className="bg-blue-100 border border-cyan-300 px-4 py-2 text-sm text-gray-800">120</td>
                    <td className="bg-blue-100 border border-cyan-300 px-4 py-2 text-sm text-gray-800">140</td>
                    <td className="bg-blue-100 border border-cyan-300 px-4 py-2 text-sm text-gray-800">172</td>
                  </tr>
                  <tr>
                    <td className="bg-cyan-200 border border-cyan-300 px-4 py-2 text-sm font-semibold text-gray-800">Total Hg post (mg/kg DM)</td>
                    <td className="bg-blue-100 border border-cyan-300 px-4 py-2 text-sm text-gray-800">0,55 / 0,96*</td>
                    <td className="bg-blue-100 border border-cyan-300 px-4 py-2 text-sm text-gray-800">0,53</td>
                    <td className="bg-blue-100 border border-cyan-300 px-4 py-2 text-sm text-gray-800">0,4</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-gray-500 text-center">
                <span className="font-semibold">Hg concentrations in soil before and after TCH treatment.</span> Source:{' '}
                <a 
                  href="https://drive.google.com/file/d/1-4PksM2JYo7cgOY53ZAcnuLfKzvpKr6S/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  Krüger, 2018
                </a>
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
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <button 
            onClick={() => onNavigate && onNavigate(25)}
            className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK</span>
          </button>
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

export default Page27MercuryRemediation;