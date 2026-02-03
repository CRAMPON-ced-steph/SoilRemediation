import { useState } from 'react';
import Page1Cover from './pages/Page1Cover';
import Page2Biopile from './pages/Page2Biopile';
import Page3DirectThermalDesorption from './pages/Page3DirectThermalDesorption';
import Page4GeoMelt from './pages/Page4GeoMelt';
import Page5InSituBioremediation from './pages/Page5InSituBioremediation';
import Page6ISCO from './pages/Page6InSituChemicalOxidation';
import Page7SEE from './pages/Page7SEE';
import Page8ITDU from './pages/Page8ITDU';
import Page9TCH from './pages/Page9TCH';
import Page10SoilVenting from './pages/Page10SoilVenting';
import Page11SoilWashing from './pages/Page11SoilWashing';
import Page12Stabilisation from './pages/Page12Stabilisation';
import Page13InjectionMethods from './pages/Page13InjectionMethods';
import Page14GroundwaterIndex from './pages/Page14GroundwaterIndex';
import Page15AirSparging from './pages/Page15AirSparging';
import Page16AirStripping from './pages/Page16AirStripping';
import Page17ActivatedCarbon from './pages/Page17ActivatedCarbon';
import Page18IonExchangeResin from './pages/Page18IonExchangeResin';
import Page19MPPE from './pages/Page19MPPE';
import Page20SoilGasIndex from './pages/Page20SoilGasIndex';
import Page21ActivatedCarbonSoilGas from './pages/Page21ActivatedCarbonSoilGas';
import Page22Biofilter from './pages/Page22Biofilter';
import Page23CatalyticOxidation from './pages/Page23CatalyticOxidation';
import Page24PhotolyticOxidation from './pages/Page24PhotolyticOxidation';
import Page25ComplexPollutantsIndex from './pages/Page25ComplexPollutantsIndex';
import Page26PFASRemediation from './pages/Page26PFASRemediation';
import Page27MercuryRemediation from './pages/Page27MercuryRemediation';
import Page28Specialists from './pages/Page28Specialists';
import Page29GRSValtech from './pages/Page29GRSValtech';
import Page30Kruger from './pages/Page30Kruger';
import Page31MPPESystems from './pages/Page31MPPESystems';
import Page32VNS from './pages/Page32VNS';
import Page33ApolloTech from './pages/Page33ApolloTech';
import Page34DDBS from './pages/Page34DDBS';








function App() {
  const [currentPage, setCurrentPage] = useState(1);

  const handleNavigate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 1:return <Page1Cover onNavigate={handleNavigate} />;
      case 2:return <Page2Biopile onNavigate={handleNavigate} />;
      case 3:return <Page3DirectThermalDesorption onNavigate={handleNavigate} />;
      case 4:return <Page4GeoMelt onNavigate={handleNavigate} />;
      case 5:return <Page5InSituBioremediation onNavigate={handleNavigate} />;
      case 6:return <Page6ISCO onNavigate={handleNavigate} />;
      case 7:return <Page7SEE onNavigate={handleNavigate} />;
      case 8:return <Page8ITDU onNavigate={handleNavigate} />;
      case 9:return <Page9TCH onNavigate={handleNavigate} />;
      case 10:return <Page10SoilVenting onNavigate={handleNavigate} />;
      case 11: return <Page11SoilWashing onNavigate={handleNavigate} />;
      case 12: return <Page12Stabilisation onNavigate={handleNavigate} />;
      case 13: return <Page13InjectionMethods onNavigate={handleNavigate} />;
      case 14: return <Page14GroundwaterIndex onNavigate={handleNavigate} />;
      case 15: return <Page15AirSparging onNavigate={handleNavigate} />;
      case 16: return <Page16AirStripping onNavigate={handleNavigate} />;
      case 17: return <Page17ActivatedCarbon onNavigate={handleNavigate} />;
      case 18: return <Page18IonExchangeResin onNavigate={handleNavigate} />;
      case 19: return <Page19MPPE onNavigate={handleNavigate} />;
      case 20: return <Page20SoilGasIndex onNavigate={handleNavigate} />;
      case 21: return <Page21ActivatedCarbonSoilGas onNavigate={handleNavigate} />;
      case 22: return <Page22Biofilter onNavigate={handleNavigate} />;
      case 23: return <Page23CatalyticOxidation onNavigate={handleNavigate} />;
      case 24: return <Page24PhotolyticOxidation onNavigate={handleNavigate} />;
      case 25: return <Page25ComplexPollutantsIndex onNavigate={handleNavigate} />;
      case 26: return <Page26PFASRemediation onNavigate={handleNavigate} />;
      case 27: return <Page27MercuryRemediation onNavigate={handleNavigate} />;
      case 28: return <Page28Specialists onNavigate={handleNavigate} />;
      case 29: return <Page29GRSValtech onNavigate={handleNavigate} />;
      case 30: return <Page30Kruger onNavigate={handleNavigate} />;
      case 31: return <Page31MPPESystems onNavigate={handleNavigate} />;
      case 32: return <Page32VNS onNavigate={handleNavigate} />;
      case 33: return <Page33ApolloTech onNavigate={handleNavigate} />;
      case 34: return <Page34DDBS onNavigate={handleNavigate} />;






      default:
        return <Page1Cover onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {renderPage()}
    </div>
  );
}

export default App;
