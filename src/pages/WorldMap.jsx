import React from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  Graticule
} from 'react-simple-maps';

// URL du TopoJSON mondial
const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// Mapping des noms de pays vers leurs codes ISO
const countryNameToCode = {
  'USA': 'United States of America',
  'France': 'France',
  'Denmark': 'Denmark',
  'China': 'China',
  'Australia': 'Australia',
  'Germany': 'Germany',
  'UK': 'United Kingdom',
  'Japan': 'Japan',
  'Brazil': 'Brazil',
  'India': 'India',
  'Canada': 'Canada',
  'Mexico': 'Mexico',
  'Spain': 'Spain',
  'Italy': 'Italy',
  'Netherlands': 'Netherlands',
  'Belgium': 'Belgium',
  'Sweden': 'Sweden',
  'Norway': 'Norway',
  'Finland': 'Finland',
  'Poland': 'Poland',
  'South Korea': 'South Korea',
  'Singapore': 'Singapore',
  'UAE': 'United Arab Emirates',
  'Saudi Arabia': 'Saudi Arabia',
  'South Africa': 'South Africa',
  'Egypt': 'Egypt',
  'Morocco': 'Morocco',
  'Argentina': 'Argentina',
  'Chile': 'Chile',
  'Colombia': 'Colombia',
  'Peru': 'Peru',
  'New Zealand': 'New Zealand',
  'Indonesia': 'Indonesia',
  'Malaysia': 'Malaysia',
  'Thailand': 'Thailand',
  'Vietnam': 'Vietnam',
  'Philippines': 'Philippines',
  'Taiwan': 'Taiwan',
  'Hong Kong': 'Hong Kong',
  'Russia': 'Russia',
  'Ukraine': 'Ukraine',
  'Turkey': 'Turkey',
  'Greece': 'Greece',
  'Portugal': 'Portugal',
  'Ireland': 'Ireland',
  'Austria': 'Austria',
  'Switzerland': 'Switzerland',
  'Czech Republic': 'Czechia',
  'Hungary': 'Hungary',
  'Romania': 'Romania',
};

function WorldMap({ 
  highlightedCountries = ['USA', 'France', 'Denmark', 'China', 'Australia'],
  highlightColor = '#3b82f6',
  defaultColor = '#e5e7eb',
  strokeColor = '#9ca3af',
  backgroundColor = '#f8fafc',
  showGraticule = false,
  width = 800,
  height = 400
}) {
  
  // Convertir les noms courts en noms complets pour la comparaison
  const highlightedNames = highlightedCountries.map(
    country => countryNameToCode[country] || country
  );

  const isHighlighted = (geoName) => {
    return highlightedNames.includes(geoName);
  };

  return (
    <div className="w-full">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 120,
          center: [0, 30]
        }}
        width={width}
        height={height}
        style={{
          width: '100%',
          height: 'auto',
          backgroundColor: backgroundColor,
          borderRadius: '8px'
        }}
      >
        {showGraticule && (
          <Graticule stroke="#e5e7eb" strokeWidth={0.5} />
        )}
        
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const countryName = geo.properties.name;
              const isActive = isHighlighted(countryName);
              
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={isActive ? highlightColor : defaultColor}
                  stroke={strokeColor}
                  strokeWidth={0.5}
                  style={{
                    default: {
                      outline: 'none',
                    },
                    hover: {
                      fill: isActive ? '#2563eb' : '#d1d5db',
                      outline: 'none',
                      cursor: 'pointer'
                    },
                    pressed: {
                      outline: 'none',
                    },
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>
      
      {/* Légende */}
      <div className="flex items-center justify-center gap-6 mt-2">
        <div className="flex items-center gap-2">
          <div 
            className="w-4 h-4 rounded" 
            style={{ backgroundColor: highlightColor }}
          ></div>
          <span className="text-xs text-gray-600">Veolia Reference BU</span>
        </div>
        <div className="flex items-center gap-2">
          <div 
            className="w-4 h-4 rounded" 
            style={{ backgroundColor: defaultColor }}
          ></div>
          <span className="text-xs text-gray-600">Other countries</span>
        </div>
      </div>
    </div>
  );
}

export default WorldMap;