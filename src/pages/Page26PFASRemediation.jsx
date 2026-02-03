import WorldMap from './WorldMap';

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
            <div className="bg-gray-50 rounded-lg p-4 flex justify-center items-center">
              <img 
                src="/Images/p26PFAS_sources.jpg" 
                alt="PFAS sources diagram" 
                className="w-1/2 rounded-lg"
              />
            </div>

            {/* PFAS Molecule Structure */}
            <div className="bg-gray-50 rounded-lg p-4 flex justify-center items-center">
              <img 
                src="/Images/p26PFAS_molecule.jpg" 
                alt="PFAS molecule structure" 
                className="w-1/2 rounded-lg"
              />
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

export default Page26PFASRemediation;