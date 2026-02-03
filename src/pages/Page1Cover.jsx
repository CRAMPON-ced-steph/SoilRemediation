import { useState } from 'react';
import WorldMap from './WorldMap';

function Page1Cover({ onNavigate }) {
  const [pollutantGroup, setPollutantGroup] = useState('');
  const [pollutantConcentration, setPollutantConcentration] = useState('');

  // Mapping des concentrations par groupe de polluant
  const concentrationsByGroup = {
    'btex': [
      'Up to 1000 ppm (0,1% in soil)',
      'Up to 10000 ppm (1% in soil)',
      'Up to 100000 ppm (10% in soil)',
      'Up to 400000 ppm (40% in soil)',
      'Up to pure product'
    ],
    'dioxins-furanes': [
      'Up to 20 ppm',
      'Up to 400000 ppm (40% in soil)',
      'Up to pure product'
    ],
    'explosives-pyrotechnicals': [
      'Up to 1000 ppm (0,1% in soil)',
      'Up to 10000 ppm (1% in soil)',
      'Up to 100000 ppm (10% in soil)',
      'Up to 400000 ppm (40% in soil)',
      'Up to pure product'
    ],
    'heavy-tph': [
      'Up to 1000 ppm (0,1% in soil)',
      'Up to 10000 ppm (1% in soil)',
      'Up to 100000 ppm (10% in soil)',
      'Up to 20000 ppm (2% in soil)',
      'Up to 25000 ppm (2,5% in soil)',
      'Up to 400000 ppm (40% in soil)',
      'Up to 50000 ppm (5% in soil)',
      'Up to pure product'
    ],
    'hsvoc': [
      'Up to 1000 ppm (0,1% in soil)',
      'Up to 10000 ppm (1% in soil)',
      'Up to 100000 ppm (10% in soil)',
      'Up to 400000 ppm (40% in soil)',
      'Up to pure product'
    ],
    'hvoc': [
      'Up to 1000 ppm (0,1% in soil)',
      'Up to 10000 ppm (1% in soil)',
      'Up to 100000 ppm (10% in soil)',
      'Up to 400000 ppm (40% in soil)',
      'Up to pure product'
    ],
    'light-tph': [
      'Up to 1000 ppm (0,1% in soil)',
      'Up to 10000 ppm (1% in soil)',
      'Up to 100000 ppm (10% in soil)',
      'Up to 400000 ppm (40% in soil)',
      'Up to pure product'
    ],
    'mercury': [
      'Up to 20 ppm',
      'Up to 400000 ppm (40% in soil)',
      'Up to pure product'
    ],
    'metals-metalloids': [
      'Up to 20000 ppm (2% in soil)',
      'Up to 25000 ppm (2,5% in soil)',
      'Up to 400000 ppm (40% in soil)',
      'Up to 50000 ppm (5% in soil)',
      'Up to pure product'
    ],
    'pah': [
      'Up to 1000 ppm (0,1% in soil)',
      'Up to 10000 ppm (1% in soil)',
      'Up to 100000 ppm (10% in soil)',
      'Up to 400000 ppm (40% in soil)',
      'Up to pure product'
    ],
    'pcb': [
      'Up to 1000 ppm (0,1% in soil)',
      'Up to 10000 ppm (1% in soil)',
      'Up to 100000 ppm (10% in soil)',
      'Up to 400000 ppm (40% in soil)',
      'Up to pure product'
    ],
    'pfas': [
      'Up to 1000 ppm (0,1% in soil)',
      'Up to 10000 ppm (1% in soil)',
      'Up to 100000 ppm (10% in soil)',
      'Up to 400000 ppm (40% in soil)',
      'Up to pure product'
    ],
    'pesticides-herbicides': [
      'Up to 1000 ppm (0,1% in soil)',
      'Up to 10000 ppm (1% in soil)',
      'Up to 100000 ppm (10% in soil)',
      'Up to 400000 ppm (40% in soil)',
      'Up to pure product'
    ],
    'radionuclides': [
      'Up to 400000 ppm (40% in soil)',
      'Up to pure product'
    ],
    'svoc': [
      'Up to 1000 ppm (0,1% in soil)',
      'Up to 10000 ppm (1% in soil)',
      'Up to 25000 ppm (2,5% in soil)',
      'Up to 50000 ppm (5% in soil)',
      'Up to pure product'
    ],
    'voc': [
      'Up to 1000 ppm (0,1% in soil)',
      'Up to 10000 ppm (1% in soil)',
      'Up to 100000 ppm (10% in soil)',
      'Up to 400000 ppm (40% in soil)',
      'Up to pure product'
    ]
  };

  // Mapping polluant + concentration -> technologies applicables
  const pollutantConcentrationTechnologies = {
    'btex-1000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'btex-10000': [
      'Biopile', 'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'btex-100000': [
      'Direct Thermal Desorption', 'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption'
    ],
    'btex-400000': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption', 'Soil washing'
    ],
    'btex-pure': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Soil washing', 'Stabilisation / Solidification'
    ],
    'dioxins-furanes-20ppm': [
      'Direct Thermal Desorption', 'In-Situ Thermal Conductive Heating', 
      'Indirect Thermal Desorption', 'Soil washing'
    ],
    'dioxins-furanes-400000': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating',
      'Indirect Thermal Desorption', 'Soil washing'
    ],
    'dioxins-furanes-pure': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating',
      'Soil Venting', 'Soil washing'
    ],
    'explosives-pyrotechnicals-1000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'explosives-pyrotechnicals-10000': [
      'Biopile', 'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'explosives-pyrotechnicals-100000': [
      'Direct Thermal Desorption', 'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption'
    ],
    'explosives-pyrotechnicals-400000': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption', 'Soil washing'
    ],
    'explosives-pyrotechnicals-pure': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Soil washing', 'Stabilisation / Solidification'
    ],
    'heavy-tph-1000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'heavy-tph-10000': [
      'Biopile', 'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'heavy-tph-100000': [
      'Direct Thermal Desorption', 'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption'
    ],
    'heavy-tph-20000': [
      'Biopile', 'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating', 
      'Indirect Thermal Desorption', 'Soil washing'
    ],
    'heavy-tph-25000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation',
      'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption', 'Soil washing',
      'Stabilisation / Solidification'
    ],
    'heavy-tph-400000': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption', 'Soil washing'
    ],
    'heavy-tph-50000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation',
      'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption', 'Soil washing'
    ],
    'heavy-tph-pure': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Soil washing', 'Stabilisation / Solidification'
    ],
    'hsvoc-1000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'hsvoc-10000': [
      'Biopile', 'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'hsvoc-100000': [
      'Direct Thermal Desorption', 'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption'
    ],
    'hsvoc-400000': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption', 'Soil washing'
    ],
    'hsvoc-pure': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Soil washing', 'Stabilisation / Solidification'
    ],
    'hvoc-1000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'hvoc-10000': [
      'Biopile', 'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'hvoc-100000': [
      'Direct Thermal Desorption', 'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption'
    ],
    'hvoc-400000': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption', 'Soil washing'
    ],
    'hvoc-pure': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Soil washing', 'Stabilisation / Solidification'
    ],
    'light-tph-1000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'light-tph-10000': [
      'Biopile', 'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'light-tph-100000': [
      'Direct Thermal Desorption', 'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption'
    ],
    'light-tph-400000': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption', 'Soil washing'
    ],
    'light-tph-pure': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Soil washing', 'Stabilisation / Solidification'
    ],
    'mercury-20ppm': [
      'Direct Thermal Desorption', 'In-Situ Thermal Conductive Heating', 
      'Indirect Thermal Desorption', 'Soil washing'
    ],
    'mercury-400000': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating',
      'Indirect Thermal Desorption', 'Soil washing'
    ],
    'mercury-pure': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating',
      'Soil Venting', 'Soil washing'
    ],
    'metals-metalloids-20000': [
      'Biopile', 'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating', 
      'Indirect Thermal Desorption', 'Soil washing'
    ],
    'metals-metalloids-25000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 'In-Situ Thermal Conductive Heating',
      'Soil Venting', 'Soil washing'
    ],
    'metals-metalloids-400000': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating',
      'Indirect Thermal Desorption', 'Soil washing'
    ],
    'metals-metalloids-50000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation',
      'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption', 'Soil Venting',
      'Soil washing'
    ],
    'metals-metalloids-pure': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating',
      'Soil Venting', 'Soil washing'
    ],
    'pah-1000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'pah-10000': [
      'Biopile', 'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'pah-100000': [
      'Direct Thermal Desorption', 'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption'
    ],
    'pah-400000': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption', 'Soil washing'
    ],
    'pah-pure': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Soil washing', 'Stabilisation / Solidification'
    ],
    'pcb-1000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'pcb-10000': [
      'Biopile', 'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'pcb-100000': [
      'Direct Thermal Desorption', 'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption'
    ],
    'pcb-400000': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption', 'Soil washing'
    ],
    'pcb-pure': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Soil washing', 'Stabilisation / Solidification'
    ],
    'pfas-1000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'pfas-10000': [
      'Biopile', 'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'pfas-100000': [
      'Direct Thermal Desorption', 'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption'
    ],
    'pfas-400000': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption', 'Soil washing'
    ],
    'pfas-pure': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Soil washing', 'Stabilisation / Solidification'
    ],
    'pesticides-herbicides-1000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'pesticides-herbicides-10000': [
      'Biopile', 'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'pesticides-herbicides-100000': [
      'Direct Thermal Desorption', 'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption'
    ],
    'pesticides-herbicides-400000': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption', 'Soil washing'
    ],
    'pesticides-herbicides-pure': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Soil washing', 'Stabilisation / Solidification'
    ],
    'radionuclides-400000': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating',
      'Indirect Thermal Desorption', 'Soil washing'
    ],
    'radionuclides-pure': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating',
      'Soil Venting', 'Soil washing'
    ],
    'svoc-1000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'svoc-10000': [
      'Biopile', 'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'svoc-25000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 'In-Situ Thermal Conductive Heating',
      'Soil Venting', 'Soil washing'
    ],
    'svoc-50000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation',
      'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption', 'Soil Venting',
      'Soil washing'
    ],
    'svoc-pure': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption', 'Soil Venting',
      'Soil washing'
    ],
    'voc-1000': [
      'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'voc-10000': [
      'Biopile', 'Direct Thermal Desorption', 'GeoMelt / Vitrification', 
      'In-Situ Bioremediation', 'In-Situ Chemical Oxidation', 'In-Situ Thermal Conductive Heating', 
      'Soil Venting', 'Soil washing'
    ],
    'voc-100000': [
      'Direct Thermal Desorption', 'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption'
    ],
    'voc-400000': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Indirect Thermal Desorption', 'Soil washing'
    ],
    'voc-pure': [
      'GeoMelt / Vitrification', 'In-Situ Chemical Oxidation', 'In-Situ Steam Enhanced Extraction',
      'In-Situ Thermal Conductive Heating', 'Soil washing', 'Stabilisation / Solidification'
    ]
  };

  // Générer la clé de recherche pour pollutant + concentration
  const generateFilterKey = () => {
    if (!pollutantGroup || !pollutantConcentration) return null;
    
    // Extraire la valeur numérique ou de spécialité de la concentration
    let concentrationKey = '';
    if (pollutantConcentration.includes('1000 ppm') && !pollutantConcentration.includes('10000')) {
      concentrationKey = '1000';
    } else if (pollutantConcentration.includes('10000 ppm')) {
      concentrationKey = '10000';
    } else if (pollutantConcentration.includes('100000 ppm')) {
      concentrationKey = '100000';
    } else if (pollutantConcentration.includes('20 ppm')) {
      concentrationKey = '20ppm';
    } else if (pollutantConcentration.includes('20000 ppm')) {
      concentrationKey = '20000';
    } else if (pollutantConcentration.includes('25000 ppm')) {
      concentrationKey = '25000';
    } else if (pollutantConcentration.includes('400000 ppm')) {
      concentrationKey = '400000';
    } else if (pollutantConcentration.includes('50000 ppm')) {
      concentrationKey = '50000';
    } else if (pollutantConcentration.includes('pure product')) {
      concentrationKey = 'pure';
    }
    
    return `${pollutantGroup}-${concentrationKey}`;
  };

  const technologies = [
    { id: 1, name: 'Biopile', application: 'On Site, Offsite', process: 'Physical, Biological', expertise: 85, page: 2 },
    { id: 2, name: 'Direct Thermal Desorption', application: 'On Site, Offsite', process: 'Thermal', expertise: 90, page: 3 },
    { id: 3, name: 'GeoMelt / Vitrification', application: 'In-Situ, On Site, Offsite', process: 'Thermal', expertise: 95, page: 4 },
    { id: 4, name: 'In-Situ Bioremediation', application: 'In-Situ', process: 'Biological', expertise: 70, page:  5},
    { id: 5, name: 'In-Situ Chemical Oxidation', application: 'In-Situ', process: 'Chemical', expertise: 60, page: 6 },
    { id: 6, name: 'In-Situ Steam Enhanced Extraction', application: 'In-Situ', process: 'Physical, Thermal', expertise: 80, page: 7 },
    { id: 7, name: 'In-Situ Thermal Conductive Heating', application: 'In-Situ, On Site, Offsite', process: 'Physical, Thermal', expertise: 75, page: 9 },
    { id: 8, name: 'Indirect Thermal Desorption', application: 'On Site, Offsite', process: 'Thermal', expertise: 65, page: 8 },
    { id: 9, name: 'Soil Venting', application: 'In-Situ', process: 'Physical', expertise: 95, page: 10 },
    { id: 10, name: 'Soil washing', application: 'In-Situ, On Site, Offsite', process: 'Physical, Chemical', expertise: 70, page: 11 },
    { id: 11, name: 'Stabilisation / Solidification', application: 'In-Situ, On Site, Offsite', process: 'Physical, Chemical', expertise: 85, page: 12 },
  ];

  // Filtrer les technologies en fonction du polluant ET concentration sélectionnés
  const filterKey = generateFilterKey();
  const filteredTechnologies = filterKey && pollutantConcentrationTechnologies[filterKey]
    ? technologies.filter(tech => pollutantConcentrationTechnologies[filterKey]?.includes(tech.name))
    : pollutantGroup 
    ? [] // Si polluant sélectionné mais pas de concentration, afficher vide
    : technologies;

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

  // Filtrer les données OPEX en fonction des technologies filtrées
  const filteredOpexData = filteredTechnologies.length > 0
    ? opexData.filter(item => filteredTechnologies.some(tech => tech.name === item.name))
    : opexData;

  const applicationTypes = [
    { id: 1, type: 'In-Situ', count: 4 },
    { id: 2, type: 'In-Situ, On Site, Offsite', count: 4 },
    { id: 3, type: 'On Site, Offsite', count: 3 },
  ];

  const maxOpex = Math.max(...filteredOpexData.map(d => d.value), 1);

  const handleTechnologyClick = (tech) => {
    if (tech.page && onNavigate) {
      onNavigate(tech.page);
    }
  };

  // Récupérer les concentrations disponibles pour le groupe sélectionné
  const currentConcentrations = pollutantGroup ? (concentrationsByGroup[pollutantGroup] || []) : [];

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
              <select 
                onChange={(e) => {
                  if (e.target.value && onNavigate) {
                    onNavigate(parseInt(e.target.value));
                    e.target.value = '';
                  }
                }}
                className="ml-4 px-3 py-1 border border-gray-300 rounded text-sm bg-white hover:bg-gray-50"
                defaultValue=""
              >
                <option value="">Go to page...</option>
                <option value="1">1 - Cover Page</option>
                <option value="2">2 - Biopile</option>
                <option value="3">3 - Direct Thermal Desorption</option>
                <option value="4">4 - GeoMelt / Vitrification</option>
                <option value="5">5 - In-Situ Bioremediation</option>
                <option value="6">6 - In-Situ Chemical Oxidation</option>
                <option value="7">7 - In-Situ Steam Enhanced Extraction</option>
                <option value="8">8 - Indirect Thermal Desorption</option>
                <option value="9">9 - In-Situ Thermal Conductive Heating</option>
                <option value="10">10 - Soil Venting</option>
                <option value="11">11 - Soil Washing</option>
                <option value="12">12 - Stabilisation / Solidification</option>
                <option value="13">13 - Soil Remediation Index</option>
                <option value="14">14 - Groundwater Treatment Index</option>
                <option value="15">15 - Air Sparging</option>
                <option value="16">16 - Air Stripping</option>
                <option value="17">17 - Activated Carbon</option>
                <option value="18">18 - Ion-Exchange Resin</option>
                <option value="19">19 - MPPE</option>
                <option value="20">20 - Soil Gas Remediation Index</option>
                <option value="21">21 - Activated Carbon (Soil Gas)</option>
                <option value="22">22 - Biofilter</option>
                <option value="23">23 - Catalytic Oxidation</option>
                <option value="24">24 - Photolytic & Photocatalytic Oxidation</option>
                <option value="25">25 - Complex Pollutants Index</option>
                <option value="26">26 - PFAS Remediation</option>
                <option value="27">27 - Mercury Remediation</option>
                <option value="28">28 - Soil Remediation Specialists</option>
                <option value="29">29 - GRS Valtech</option>
                <option value="30">30 - Krüger</option>
                <option value="31">31 - MPPE Systems</option>
                <option value="32">32 - VNS</option>
                <option value="33">33 - ApolloTech</option>
                <option value="34">34 - DDBS</option>
              </select>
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
              For information on Business Units in Veolia who act as references for the application of soil, groundwater and soil gas remediation technologies, access the <span className="text-blue-600 underline cursor-pointer hover:text-blue-800" onClick={() => onNavigate && onNavigate(28)}>Soil Remediation Specialists page</span>.
            </p>
          </div>
          
          {/* World Map */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-full max-w-lg">
              <WorldMap highlightedCountries={['USA', 'France', 'Denmark', 'China', 'Australia', 'Japan']} />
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
              onChange={(e) => {
                setPollutantGroup(e.target.value);
                setPollutantConcentration(''); // Reset concentration when pollutant changes
              }}
              className="w-full p-2 rounded text-gray-800 text-sm mb-2"
            >
              <option value="">Pollutant group</option>
              <option value="btex">BTEX</option>
              <option value="dioxins-furanes">Dioxins/ Furanes</option>
              <option value="explosives-pyrotechnicals">Explosives/ Pyrotechnicals</option>
              <option value="heavy-tph">Heavy TPH</option>
              <option value="hsvoc">HSVOC</option>
              <option value="hvoc">HVOC</option>
              <option value="light-tph">Light TPH</option>
              <option value="mercury">Mercury</option>
              <option value="metals-metalloids">Metals/Metalloids</option>
              <option value="pah">PAH</option>
              <option value="pcb">PCB</option>
              <option value="pfas">PFAs</option>
              <option value="pesticides-herbicides">Pesticides/ Herbicides</option>
              <option value="radionuclides">Radionuclides</option>
              <option value="svoc">SVOC</option>
              <option value="voc">VOC</option>
            </select>
            <select 
              value={pollutantConcentration}
              onChange={(e) => setPollutantConcentration(e.target.value)}
              className="w-full p-2 rounded text-gray-800 text-sm mb-3"
              disabled={!pollutantGroup}
            >
              <option value="">Pollutant concentration</option>
              {currentConcentrations.map((concentration, idx) => (
                <option key={idx} value={concentration}>
                  {concentration}
                </option>
              ))}
            </select>
            <p className="text-xs">
              Here, you can refine your search for Veolia's soil remediation technologies according to the target pollutant group and pollutant concentration for each group. The search results are displayed on the table below. To undo the filter, <span className="underline">unselect</span> the current option.
            </p>
          </div>

          {/* Card 2 - Groundwater */}
          <div 
            className="bg-white border border-gray-200 p-4 rounded-lg text-center cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onNavigate && onNavigate(14)}
          >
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
          <div 
            className="bg-white border border-gray-200 p-4 rounded-lg text-center cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onNavigate && onNavigate(20)}
          >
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
          <div 
            className="bg-white border border-gray-200 p-4 rounded-lg text-center cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onNavigate && onNavigate(25)}
          >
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
            {filterKey 
              ? `${filteredTechnologies.length} applicable technologies for the selected pollutant and concentration. Click on each technology to know more about it:`
              : pollutantGroup
              ? 'Please select a concentration level:'
              : '11 main Veolia technologies for soil remediation are presented below. Click on each technology to know more about it:'
            }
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
                {filteredTechnologies.map((tech) => (
                  <tr key={tech.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-2 text-gray-500">{tech.id}.</td>
                    <td 
                      className={`p-2 ${tech.page ? 'text-blue-600 underline cursor-pointer hover:text-blue-800' : 'text-gray-400'}`}
                      onClick={() => handleTechnologyClick(tech)}
                    >
                      {tech.name}
                      {!tech.page && <span className="text-xs ml-2">(coming soon)</span>}
                    </td>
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
          {filteredTechnologies.length > 0 && (
            <div className="flex justify-end mt-2 text-sm text-gray-500">
              <span>1 - {filteredTechnologies.length} / {filteredTechnologies.length}</span>
              <button className="ml-2 px-2 py-1 border rounded">‹</button>
              <button className="ml-1 px-2 py-1 border rounded">›</button>
            </div>
          )}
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
              {filteredOpexData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-xs text-gray-600 w-40 text-right truncate">{item.name}</span>
                  <div className="flex-1 bg-gray-100 h-5 rounded">
                    <div 
                      className={`${item.value > 200 ? 'bg-green-500' : 'bg-cyan-400'} h-5 rounded`}
                      style={{ width: `${(item.value / maxOpex) * 100}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-600 font-semibold text-right w-16">
                    {item.value > 0 ? item.value : '-'}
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

export default Page1Cover;