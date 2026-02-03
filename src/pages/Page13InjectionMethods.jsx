import WorldMap from './WorldMap';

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

          {/* World Map - Taiwan highlighted */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-full max-w-lg">
              <WorldMap highlightedCountries={['Taiwan']} />
            </div>
            <p className="text-sm text-gray-600 mt-2">Location of reference BUs</p>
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

            {/* DPI Image */}
            <div className="flex flex-col items-center">
              <img 
                src="/Images/p13DPI.jpg" 
                alt="DPI principle" 
                className="w-full max-w-md rounded-lg shadow-md"
              />
              <p className="text-sm text-gray-600 text-center mt-4">
                <span className="font-semibold">DPI principle.</span> Source:{' '}
                <a 
                  href="https://npf-paker.com/catalog/Equipment_catalog_SPF_Packer_compressed.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  Paker, 2020
                </a>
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

            {/* HDPI Image */}
            <div className="flex flex-col items-center">
              <img 
                src="/Images/p13HDPI.jpg" 
                alt="HDPI principle" 
                className="w-full max-w-md rounded-lg shadow-md"
              />
              <p className="text-sm text-gray-600 text-center mt-4">
                <span className="font-semibold">HDPI principle.</span> Source:{' '}
                <a 
                  href="https://drive.google.com/file/d/19L6yU3MuxbMPfNkzIMVRh2i6i64KvYyh/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  Apollotech, 2018
                </a>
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

          {/* HDDI Image */}
          <div className="flex flex-col items-center">
            <img 
              src="/Images/p13HDDI.jpg" 
              alt="HDDI principle" 
              className="w-full max-w-2xl rounded-lg shadow-md"
            />
            <p className="text-sm text-gray-600 text-center mt-4">
              <span className="font-semibold">HDDI principle.</span> Source:{' '}
              <a 
                href="https://drive.google.com/file/d/19L6yU3MuxbMPfNkzIMVRh2i6i64KvYyh/view"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                Apollotech, 2018
              </a>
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

            {/* JMI Image */}
            <div className="flex flex-col items-center">
              <img 
                src="/Images/p13JMI.jpg" 
                alt="JMI machinery" 
                className="w-full max-w-md rounded-lg shadow-md"
                style={{ transform: 'scale(0.5)' }}
              />
              <p className="text-sm text-gray-600 text-center mt-4">
                <span className="font-semibold">JMI machinery.</span> Source:{' '}
                <a 
                  href="https://drive.google.com/file/d/19L6yU3MuxbMPfNkzIMVRh2i6i64KvYyh/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  Apollotech, 2018
                </a>
              </p>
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

            {/* SJIM Image */}
            <div className="flex flex-col items-center">
              <img 
                src="/Images/p13SJIM.jpg" 
                alt="SJIM principle" 
                className="w-full max-w-md rounded-lg shadow-md"
              />
              <p className="text-sm text-gray-600 text-center mt-4">
                <span className="font-semibold">SJIM principle.</span> Source:{' '}
                <a 
                  href="https://drive.google.com/file/d/19L6yU3MuxbMPfNkzIMVRh2i6i64KvYyh/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  Apollotech, 2018
                </a>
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

export default Page13InjectionMethods;