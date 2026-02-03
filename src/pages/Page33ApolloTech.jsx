import WorldMap from './WorldMap';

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

        {/* Overview Image */}
        <div className="mb-8">
          <img 
            src="/Images/p33overview.jpg" 
            alt="ApolloTech Overview of Injection Evaluation and Implementation" 
            className="w-full rounded-lg shadow-md"
          />
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <button 
            onClick={() => onNavigate && onNavigate(28)}
            className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
          >
            <span>←</span>
            <span className="font-semibold">BACK</span>
          </button>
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

export default Page33ApolloTech;