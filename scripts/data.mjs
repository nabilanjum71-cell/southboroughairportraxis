// Site data: business details, towns, destinations and route-building facts.
// Facts about third parties (airports, ports, roads) are kept conservative and
// hedged where they can change. Business policies are only those the site
// already states.

export const BASE = "https://www.southboroughairporttaxis.co.uk";
export const BRAND = "Southborough Airport Taxis";
export const LEGAL = "C Line Cars";
export const PHONE_DISPLAY = "07808 065494";
export const PHONE_TEL = "07808065494";
export const PHONE_INTL = "+447808065494";
export const WA = "447808065494";
export const EMAIL = "clinetaxi@gmail.com";
export const HQ = { lat: 51.159, lng: 0.258, locality: "Southborough", region: "Kent", postcode: "TN4", county: "Kent" };

// M25 junction numbers rise clockwise: J1a Dartford -> J5 Sevenoaks -> J6 Godstone
// -> J7 M23 -> J12 M3 -> J14/15 Heathrow -> J21 M1 -> J27 M11 -> J28 A12 -> J31 Thurrock.
// So from West Kent, Gatwick/Heathrow/Southampton/Luton are CLOCKWISE and
// Dartford/Stansted/Tilbury/Harwich are ANTICLOCKWISE.

export const TOWNS = [
  { slug: "southborough", name: "Southborough", county: "Kent", km: 0, lat: 51.159, lng: 0.258, postcodes: "TN4",
    lm: "London Road, Modest Corner & St John's Road", st: "High Brooms station",
    intro: "Southborough sits between Royal Tunbridge Wells and Tonbridge on the A26, and it is where we are based. Pickups here are the shortest positioning runs we make, so a driver is rarely far away, even for a 4am departure.",
    pickup: "We collect from every TN4 address, including London Road, Modest Corner, Southborough Common, Pennington Road, St John's Road and the streets around High Brooms station. Give us your full postcode and your driver comes to your door rather than a fixed meeting point.",
    m25: "takes the A26 north towards Tonbridge and joins the A21, following it north to Junction 5 of the M25 near Sevenoaks",
    m20: "heads north through Tonbridge and along the A26 and A228 to join the M20 near West Malling",
    gatwickAlt: "the A264 west through Langton Green and East Grinstead to the M23" },
  { slug: "tunbridge-wells", name: "Tunbridge Wells", county: "Kent", km: 3, lat: 51.132, lng: 0.263, postcodes: "TN1, TN2, TN3 and TN4",
    lm: "The Pantiles, Calverley Road & Royal Victoria Place", st: "Tunbridge Wells station",
    intro: "Royal Tunbridge Wells is the main town in this corner of Kent and the most common starting point for the airport runs we make, from town-centre flats near the Pantiles to family homes in Pembury, Rusthall and Langton Green.",
    pickup: "We cover TN1, TN2, TN3 and TN4, including the Pantiles, Mount Pleasant, Calverley Road, St John's, Sherwood, Pembury, Rusthall, Langton Green and the roads around Tunbridge Wells and High Brooms stations. Give us your full address and your driver collects you from the door.",
    m25: "heads north on the A21 past Tonbridge to Junction 5 of the M25 near Sevenoaks",
    m20: "heads north through Tonbridge and along the A26 and A228 to join the M20 near West Malling",
    gatwickAlt: "the A264 west through Langton Green, Groombridge and East Grinstead to the M23 at Junction 10" },
  { slug: "tonbridge", name: "Tonbridge", county: "Kent", km: 6, lat: 51.195, lng: 0.275, postcodes: "TN9, TN10 and TN11",
    lm: "Tonbridge Castle, the High Street & Tonbridge School", st: "Tonbridge station",
    intro: "Tonbridge sits right beside the A21, which gives it a quick, simple run to the M25 and the western airports, and a short hop east to the M20 for the Channel ports.",
    pickup: "We collect from TN9, TN10 and TN11, including the High Street, the castle and Tonbridge School area, Higham Wood, Hildenborough, Hadlow and the roads around Tonbridge station. Give us your full postcode when you book and your driver comes to your door.",
    m25: "joins the A21 just north of the town and follows it to Junction 5 of the M25 near Sevenoaks",
    m20: "takes the A26 east through Hadlow and the A228 to join the M20 near West Malling" },
  { slug: "sevenoaks", name: "Sevenoaks", county: "Kent", km: 14, lat: 51.272, lng: 0.190, postcodes: "TN13, TN14 and TN15",
    lm: "Knole Park, the High Street & Riverhead", st: "Sevenoaks station",
    intro: "Sevenoaks sits right beside Junction 5 of the M25, so it has one of the shortest motorway approaches of any town we serve. That makes a real difference on early departures, when the ring road is at its quietest.",
    pickup: "We collect from TN13, TN14 and TN15, including the High Street, the roads around Sevenoaks and Bat & Ball stations, Riverhead, Dunton Green, Kippington, Sevenoaks Weald and the edge of Knole Park. Give us your full postcode and your driver comes to your door.",
    m25: "joins the M25 at Junction 5 on the edge of town",
    m20: "takes the M26 east from Junction 5 of the M25 and joins the M20" },
  { slug: "paddock-wood", name: "Paddock Wood", county: "Kent", km: 8, lat: 51.181, lng: 0.390, postcodes: "TN12",
    lm: "Commercial Road & Mascalls Court Road", st: "Paddock Wood station",
    intro: "Paddock Wood is a small Weald town surrounded by orchards and old hop country. It is a little further from the motorways than Tonbridge, so a fixed door-to-door fare removes the hassle of getting to a bigger station first.",
    pickup: "We collect from TN12, including Commercial Road, the roads around Paddock Wood station and the surrounding villages of Five Oak Green, Brenchley, Matfield, Horsmonden and East Peckham. Give us your full postcode so your driver can find rural addresses without delay.",
    m25: "heads west on the B2017 into Tonbridge and joins the A21 north to Junction 5 of the M25",
    m20: "heads north on the A228 to join the M20 at Junction 4 near West Malling" },
  { slug: "maidstone", name: "Maidstone", county: "Kent", km: 21, lat: 51.272, lng: 0.529, postcodes: "ME14, ME15, ME16 and ME17",
    lm: "Week Street, Fremlin Walk & the County Hall area", st: "Maidstone East station",
    intro: "Maidstone is Kent's county town, and its position on the M20 makes it quick to reach both the Channel ports to the east and, via the M26 and M25, the London airports to the west.",
    pickup: "We collect from ME14, ME15, ME16 and ME17, including the town centre around Week Street and Fremlin Walk, the streets near Maidstone East and West stations, Allington, Bearsted, Loose and Coxheath. Tell us your postcode and we come to your door.",
    m25: "takes the M20 west and the M26 to Junction 5 of the M25",
    dart: "takes the M20 west to Junction 3 of the M25 at Swanley",
    m20: "joins the M20 at Junction 5, 6 or 7 on the edge of town" },
  { slug: "crowborough", name: "Crowborough", county: "East Sussex", km: 11, lat: 51.060, lng: 0.163, postcodes: "TN6",
    lm: "Crowborough Cross & the High Street", st: "Crowborough station",
    intro: "Crowborough sits high on the edge of Ashdown Forest in East Sussex. It is closer to Gatwick than many people expect, because the cross-country route through East Grinstead avoids the M25 entirely.",
    pickup: "We collect from TN6, including Crowborough Cross, the High Street, Jarvis Brook and the roads around Crowborough station, plus nearby villages such as Rotherfield, Boarshead and Mark Cross. Give us your full postcode when you book and your driver comes to your door.",
    m25: "heads north on the A26 to Tunbridge Wells and takes the A21 north to Junction 5 of the M25",
    m20: "heads north through Tunbridge Wells and Tonbridge on the A26 to join the M20 near West Malling",
    gatwickDirect: "heads west to the A22 and through East Grinstead, then takes the A264 through Copthorne to the M23 at Junction 10 for Gatwick" },
  { slug: "edenbridge", name: "Edenbridge", county: "Kent", km: 16, lat: 51.197, lng: 0.065, postcodes: "TN8",
    lm: "the High Street & Edenbridge Town station", st: "Edenbridge Town station",
    intro: "Edenbridge is a small market town in the Eden valley, close to the Surrey border. Its rail links to the airports involve changes, so a door-to-door taxi is often the simplest way to reach Gatwick or Heathrow.",
    pickup: "We collect from TN8, including the High Street, the roads around Edenbridge and Edenbridge Town stations, Marlpit Hill, Hever, Cowden and Four Elms. Give us your full postcode when you book and your driver comes to your door.",
    m25: "heads north on the B2026 to Westerham and joins the M25 at Junction 6 near Godstone",
    m20: "heads north to the A25 and Junction 5 of the M25, then takes the M26 east onto the M20",
    gatwickDirect: "heads west through Lingfield to the A22 and takes the A264 through Copthorne to the M23 at Junction 10 for Gatwick" },
  { slug: "east-grinstead", name: "East Grinstead", county: "West Sussex", km: 22, lat: 51.126, lng: -0.007, postcodes: "RH19",
    lm: "the High Street & Saint Hill Road", st: "East Grinstead station",
    intro: "East Grinstead is a West Sussex town where Kent, Surrey and Sussex meet. Gatwick is on its doorstep via the A264, while the airports north of the Thames are a long way round, which is where a fixed fare really helps.",
    pickup: "We collect from RH19, including the High Street, the roads around East Grinstead station, Saint Hill Road, Felbridge, Ashurst Wood and Forest Row. Give us your full postcode when you book and your driver comes to your door.",
    m25: "takes the A22 north through Felbridge and Blindley Heath to Junction 6 of the M25 at Godstone",
    m20: "takes the A22 north to Junction 6 of the M25, follows the M25 to Junction 5 and takes the M26 east onto the M20",
    gatwickDirect: "takes the A264 west through Felbridge and Copthorne to the M23 at Junction 10 for Gatwick" },
  { slug: "westerham", name: "Westerham", county: "Kent", km: 19, lat: 51.266, lng: 0.071, postcodes: "TN16",
    lm: "the Green & Quebec Square", st: "Oxted station (nearest)",
    intro: "Westerham is a small historic town on the A25 between Sevenoaks and Oxted, with the M25 just to the north. It has no station of its own, which makes a pre-booked taxi the easiest way to the airports.",
    pickup: "We collect from TN16, including the Green, Quebec Square, the roads towards Chartwell, Brasted, Crockham Hill and Biggin Hill. Give us your full postcode when you book and your driver comes to your door.",
    m25: "takes the A25 west to Junction 6 of the M25 at Godstone",
    m20: "takes the A25 east to Junction 5 of the M25 and the M26 onto the M20" },
  { slug: "hartfield", name: "Hartfield", county: "East Sussex", km: 15, lat: 51.102, lng: 0.110, postcodes: "TN7",
    lm: "the High Street & Ashdown Forest", st: "East Grinstead station (nearest)",
    intro: "Hartfield is a village on the northern edge of Ashdown Forest in East Sussex, with no railway station. A pre-booked taxi is the practical way to an airport or port, especially with luggage or an early start.",
    pickup: "We collect from TN7, including the High Street, Coleman's Hatch, Withyham, Forest Row and the lanes across Ashdown Forest. Give us your full postcode, and any directions for rural addresses, when you book.",
    m25: "heads to Forest Row and takes the A22 north through East Grinstead to Junction 6 of the M25",
    m20: "heads east on the A264 to Tunbridge Wells, then north through Tonbridge on the A26 to join the M20 near West Malling",
    gatwickDirect: "heads to Forest Row and East Grinstead, then takes the A264 through Copthorne to the M23 at Junction 10 for Gatwick" },
  { slug: "hawkhurst", name: "Hawkhurst", county: "Kent", km: 24, lat: 51.047, lng: 0.507, postcodes: "TN18",
    lm: "the Moor & Rye Road", st: "Etchingham station (nearest)",
    intro: "Hawkhurst is a Weald town on the Kent and East Sussex border, at the junction of the A229 and A268. It is the furthest south-east of the towns we serve, so we plan pickup times with a little more margin.",
    pickup: "We collect from TN18, including the Moor, Rye Road, Highgate, Gills Green and nearby villages such as Sandhurst, Cranbrook, Flimwell and Hawkhurst Moor. Give us your full postcode when you book and your driver comes to your door.",
    m25: "takes the A21 north through Flimwell and Lamberhurst, past Tonbridge to Junction 5 of the M25",
    m20: "heads east across the Weald via Cranbrook and the A262 and A28 to Ashford, joining the M20 at Junction 9" },
];

// group: which way the route leaves West Kent.
//   cw   = M25 clockwise (Gatwick, Heathrow, Southampton, Luton)
//   acw  = M25 anticlockwise via the Dartford Crossing (Stansted, Tilbury, Harwich)
//   city = M25 anticlockwise then the A2 into London (London City)
//   m20  = M20 east (Folkestone, Dover)
export const DESTS = [
  { slug: "gatwick", type: "ap", name: "Gatwick Airport", short: "Gatwick", code: "LGW", icon: "✈️", lat: 51.153, lng: -0.182, price: 72, group: "cw", factor: 1.3,
    desc: "North and South terminals. The closest major airport to Southborough and Tunbridge Wells, and our most-booked route.",
    approach: "then follows the M25 clockwise to Junction 7 and takes the M23 south to Gatwick at Junction 9",
    terminals: "Gatwick has two terminals, North and South, linked by a free shuttle train. Your airline booking shows which one you need, and your driver goes straight to the right forecourt.",
    dropoff: "Gatwick charges for using its terminal drop-off zones (£10 for up to 10 minutes at the time of writing). The fee is set by the airport, not by us, and can change, so ask us at booking how it is handled on your fare.",
    arrivals: "For arrivals, your driver tracks your flight and meets you inside the terminal, so a late landing does not change your fare.",
    checkin: "Most airlines recommend arriving two hours before a short-haul flight and three hours before long-haul." },
  { slug: "heathrow", type: "ap", name: "Heathrow Airport", short: "Heathrow", code: "LHR", icon: "✈️", lat: 51.470, lng: -0.454, price: 95, group: "cw", factor: 1.3,
    desc: "Terminals 2, 3, 4 and 5. The UK's busiest airport, with meet & greet in every terminal and live flight tracking.",
    approach: "then follows the M25 clockwise past the M23 and M3 junctions to Junction 14 for Terminals 4 and 5, or Junction 15 and the M4 spur for Terminals 2 and 3",
    terminals: "Heathrow has four passenger terminals: 2, 3, 4 and 5 (Terminal 1 closed in 2015). Terminals 2 and 3 share the central area, while 4 and 5 have their own approach roads, so tell us your terminal when you book.",
    dropoff: "Heathrow charges a terminal drop-off fee (£7 at the time of writing, with a 10-minute limit). The fee is set by the airport, not by us, and can change, so ask us at booking how it is handled on your fare.",
    arrivals: "For arrivals, your driver tracks your flight and meets you inside the terminal, so a late landing or long immigration queue does not change your fare.",
    checkin: "Most airlines recommend arriving two hours before a short-haul flight and three hours before long-haul." },
  { slug: "city", type: "ap", name: "London City Airport", short: "London City", code: "LCY", icon: "✈️", lat: 51.505, lng: 0.055, price: 90, group: "city", factor: 1.35,
    desc: "Compact Docklands airport popular with business travellers. Short check-in times and an executive car option.",
    approach: "then follows the M25 anticlockwise to Junction 2, takes the A2 towards London and crosses under the Thames by the Blackwall or Silvertown tunnel to the Royal Docks",
    terminals: "London City has a single, compact terminal in the Royal Docks, so there is nothing to choose and the walk from the drop-off to check-in is short.",
    dropoff: "London City manages its own forecourt and drop-off rules, which can change. The Blackwall and Silvertown tunnels on the usual route carry a user charge, so ask us at booking how tolls and airport fees are handled on your fare.",
    arrivals: "For arrivals, your driver tracks your flight and meets you in the arrivals area, so a late landing does not change your fare.",
    checkin: "London City is known for short processing times, but most airlines still ask you to be at the airport at least an hour before departure, longer if you have hold luggage." },
  { slug: "stansted", type: "ap", name: "Stansted Airport", short: "Stansted", code: "STN", icon: "✈️", lat: 51.886, lng: 0.239, price: 130, group: "acw", factor: 1.35,
    desc: "Single terminal used heavily by Ryanair, easyJet and Jet2. Fixed price including the long Dartford Crossing route.",
    approach: "then follows the M25 anticlockwise over the Dartford Crossing, continues north to Junction 27 and takes the M11 to Junction 8 for the airport",
    terminals: "Stansted has a single passenger terminal, so there is no terminal to choose. Your driver drops you at the terminal forecourt and helps with your luggage.",
    dropoff: "Stansted charges for its terminal drop-off zone (£10 for a short stop at the time of writing). The route also uses the Dartford Crossing, which has a road-user charge. Ask us at booking how both are handled on your fare.",
    arrivals: "For arrivals, your driver tracks your flight and meets you inside the terminal, so a late landing does not change your fare.",
    checkin: "Most airlines recommend arriving two hours before a short-haul flight; Stansted security can be busy at peak times, so allow extra time in school holidays." },
  { slug: "luton", type: "ap", name: "Luton Airport", short: "Luton", code: "LTN", icon: "✈️", lat: 51.875, lng: -0.368, price: 148, group: "cw", factor: 1.3,
    desc: "easyJet and Wizz Air hub north of London. Fixed-price taxi with real-time flight tracking.",
    approach: "then follows the M25 clockwise round the west of London to Junction 21 and takes the M1 north to Junction 10 for the airport",
    terminals: "Luton has a single passenger terminal. Your driver uses the terminal drop-off area and helps with your luggage.",
    dropoff: "Luton charges for using its terminal drop-off zone. The fee is set by the airport and can change, so ask us at booking how it is handled on your fare.",
    arrivals: "For arrivals, your driver tracks your flight and meets you inside the terminal, so a late landing does not change your fare.",
    checkin: "Most airlines recommend arriving two hours before a short-haul flight." },
  { slug: "folkestone", type: "sp", name: "Folkestone & Eurotunnel", short: "Folkestone", code: "", icon: "🚄", lat: 51.095, lng: 1.135, price: 65, group: "m20", factor: 1.3,
    desc: "Folkestone town, harbour and the Eurotunnel Le Shuttle terminal at Cheriton. Fixed-price, door to door.",
    approach: "then follows the M20 east past Ashford to Junction 11a for the Eurotunnel terminal at Cheriton, or on to Junctions 12 and 13 for Folkestone town and harbour",
    terminals: "Folkestone has the Eurotunnel Le Shuttle terminal at Cheriton, Folkestone Central and West stations, and the regenerated Harbour Arm. Le Shuttle carries vehicles rather than foot passengers, so tell us exactly where in Folkestone you are going.",
    dropoff: "There is no airport-style drop-off fee in Folkestone. Your driver takes you to the exact address, station or terminal building you give us.",
    arrivals: "For return journeys, we can collect you from any Folkestone address, station or the Eurotunnel terminal at an agreed time.",
    checkin: "If you are meeting a Le Shuttle crossing, check the operator's own check-in window before you choose a pickup time." },
  { slug: "dover", type: "sp", name: "Port of Dover", short: "Dover", code: "", icon: "⛴️", lat: 51.127, lng: 1.330, price: 78, group: "m20", factor: 1.3,
    desc: "Cross-Channel ferry port and cruise terminals. Fixed-price, door to terminal with luggage help.",
    approach: "then follows the M20 east to its end beyond Folkestone and takes the A20 along the cliffs into Dover and the Eastern Docks",
    terminals: "The Port of Dover handles cross-Channel ferries at the Eastern Docks and cruise ships at its cruise terminals on the Western Docks. Ferry operators set their own rules on foot passengers, so check with your operator, and tell us which terminal you need.",
    dropoff: "Your driver takes you to the correct terminal building for your sailing. Port access arrangements can change, so tell us your operator and sailing time when you book.",
    arrivals: "For returning cruise and ferry passengers, we agree a collection time and your driver waits for you at the terminal.",
    checkin: "Cruise lines issue boarding windows, and ferry operators publish check-in times; use those to set your pickup time, and we will add a traffic buffer." },
  { slug: "tilbury", type: "sp", name: "London Tilbury Cruise Terminal", short: "Tilbury", code: "", icon: "⚓", lat: 51.456, lng: 0.354, price: 100, group: "acw", factor: 1.35,
    desc: "The London International Cruise Terminal on the Thames at Tilbury. Door to terminal, fixed price.",
    approach: "then follows the M25 anticlockwise over the Dartford Crossing, leaves at Junction 30 for the A13 east and follows the A1089 down to Tilbury and the cruise terminal",
    terminals: "Tilbury's London International Cruise Terminal sits on the Thames riverside and is used by several cruise lines, including Ambassador Cruise Line. Check your cruise documents for your boarding window.",
    dropoff: "Your driver takes you to the cruise terminal drop-off and helps with luggage. The route uses the Dartford Crossing, which has a road-user charge, so ask us how it is handled on your fare.",
    arrivals: "For disembarkation, tell us your ship and expected arrival, and your driver collects you from the terminal.",
    checkin: "Cruise lines allocate boarding times; arrive within your window rather than early, and we will plan the pickup around it." },
  { slug: "southampton", type: "sp", name: "Southampton Cruise Terminals", short: "Southampton", code: "", icon: "🚢", lat: 50.897, lng: -1.404, price: 120, group: "cw", factor: 1.3,
    desc: "The UK's main cruise port — P&O, Cunard, Royal Caribbean, Princess, MSC and Celebrity. Luggage help included.",
    approach: "then follows the M25 clockwise to Junction 12 and takes the M3 south-west to Junction 14, where the A33 runs down into the city and the docks",
    terminals: "Southampton has several cruise terminals across the Eastern and Western Docks, including Ocean, Mayflower, City, QEII and Horizon. Your cruise documents name your terminal, and your driver goes straight to it.",
    dropoff: "Your driver takes you to the terminal's passenger drop-off, where porters take your cases. Port arrangements can change, so give us your ship and terminal when you book.",
    arrivals: "For disembarkation, tell us your ship and terminal, and your driver collects you after you clear the terminal.",
    checkin: "Cruise lines issue boarding windows; use yours to set the pickup time, and we add a buffer for the M25 and M3." },
  { slug: "harwich", type: "sp", name: "Harwich International Port", short: "Harwich", code: "", icon: "⛴️", lat: 51.947, lng: 1.255, price: 175, group: "acw", factor: 1.35,
    desc: "Stena Line ferries to Hook of Holland and visiting cruise ships at Parkeston Quay. Fixed price from West Kent.",
    approach: "then follows the M25 anticlockwise over the Dartford Crossing to Junction 28, takes the A12 north-east to Colchester and the A120 east to Harwich International at Parkeston Quay",
    terminals: "Harwich International at Parkeston Quay handles Stena Line ferries to Hook of Holland and visiting cruise ships. Tell us whether you are sailing by ferry or cruise so your driver uses the right terminal.",
    dropoff: "Your driver takes you to the passenger terminal. The route uses the Dartford Crossing, which has a road-user charge, so ask us at booking how it is handled on your fare.",
    arrivals: "For return journeys, tell us your sailing, and your driver collects you from the terminal.",
    checkin: "Use your ferry or cruise operator's check-in time to set the pickup time; we add a buffer for the Dartford Crossing." },
];

// Hand-checked journey times that override the estimate.
export const TIME_OVERRIDE = {
  "southborough-to-gatwick": [40, 55],
  "tunbridge-wells-to-gatwick": [40, 55],
  "tunbridge-wells-to-heathrow": [60, 80],
  "maidstone-to-gatwick": [50, 65],
  "paddock-wood-to-gatwick": [50, 65],
  "sevenoaks-to-heathrow": [45, 60],
  "east-grinstead-to-stansted": [90, 110],
  "east-grinstead-to-gatwick": [20, 30],
};

export const TESTIMONIALS = [
  { t: "Brilliant service. On time, car spotless, price exactly as quoted. Used for Heathrow twice now.", n: "Sarah M.", r: "Southborough → Heathrow" },
  { t: "Used them for our Southampton cruise. Driver helped with luggage — incredibly professional.", n: "David & Pat T.", r: "Tunbridge Wells → Southampton" },
  { t: "Booked via WhatsApp at 11pm for a 4am pickup. Driver was early, car immaculate.", n: "James H.", r: "Tonbridge → Gatwick" },
  { t: "Always on time, always professional. Wouldn't use anyone else.", n: "Rachel K.", r: "Southborough → Stansted" },
  { t: "Driver tracked my delayed flight and adjusted without me calling. Exceptional level of service.", n: "Mohammed A.", r: "Sevenoaks → Heathrow" },
  { t: "Minibus for 7 to Dover for our ferry. Comfortable, punctual, great value.", n: "Johnson Family", r: "Paddock Wood → Dover" },
];

export const HOME_FAQS = [
  ["How much is a taxi from Southborough to Gatwick Airport?", "A fixed-price taxi from Southborough to Gatwick Airport costs from £72 for a saloon (1–4 passengers). The journey takes about 40–55 minutes. The price includes door-to-door pickup, flight tracking and meet & greet for arrivals, and it does not change if your flight is delayed."],
  ["How much is a taxi from Tunbridge Wells to Gatwick Airport?", "A fixed-price taxi from Tunbridge Wells to Gatwick costs from £78 for a saloon (1–4 passengers), and the journey takes about 40–55 minutes. MPVs, minibuses and executive cars are also available. Call 07808 065494 for your exact fare."],
  ["How much is a taxi from Southborough to Heathrow Airport?", "A fixed-price taxi from Southborough to Heathrow costs from £95 for a saloon (1–4 passengers). The journey normally takes around 65–85 minutes via the A21 and the M25. All four terminals (2, 3, 4 and 5) are covered."],
  ["Do you charge extra if my flight is delayed?", "No. We track your flight in real time and adjust your pickup automatically. The price you booked is the price you pay, whatever time you land."],
  ["Which airport is closest to Southborough and Tunbridge Wells?", "Gatwick is the closest airport to Southborough and Tunbridge Wells, about 25 miles by road and 40–55 minutes by taxi. London City and Heathrow come next, then Stansted and Luton north of the Thames."],
  ["What vehicles do you have?", "Saloon cars for 1–4 passengers, estates and MPVs for 5–6, minibuses for 7–8, and executive saloons for 1–4 passengers who want extra comfort."],
  ["Do you provide meet and greet at the airport?", "Yes. For airport arrivals your driver meets you inside the terminal with a name board, and there is no waiting charge for the first 60 minutes after landing."],
  ["Which towns do you cover?", "We collect from Southborough, Tunbridge Wells, Tonbridge, Sevenoaks, Paddock Wood, Maidstone, Crowborough, Edenbridge, East Grinstead, Westerham, Hartfield, Hawkhurst and the villages around them."],
  ["How far in advance should I book?", "We recommend at least 24 hours for airport transfers and 48 hours for pickups before 6am. Last-minute bookings are sometimes possible, so call 07808 065494 to check."],
  ["Are your drivers licensed and DBS checked?", "Yes. All our drivers are licensed by Tunbridge Wells Borough Council, DBS-checked and professionally trained, and we are a licensed private hire operator in Kent."],
  ["Do you accept card payments?", "Yes, cash and card are accepted. Please mention card payment when booking. Bank transfer is accepted for advance bookings."],
  ["Can I get a child seat?", "Yes, child seats are available on request at no extra charge. Tell us your child's age and weight when booking so we fit the right seat."],
];

// Route pages that are built and indexed. Every other town-to-destination pair
// still has a fixed fare on its town hub (/airport-taxi/<town>/), and its old
// URL redirects (301) to that hub. Chosen from Search Console (Aug–Dec 2026):
// the main airports from the towns with real search demand, plus every route
// page that already earned a click or ranked in the top 10 with 10+ impressions.
// To bring a route back, add its key here and rebuild.
export const KEEP_ROUTES = [
  // Core demand: Gatwick, Heathrow and Stansted from the six main towns
  "southborough-to-gatwick", "southborough-to-heathrow", "southborough-to-stansted",
  "tunbridge-wells-to-gatwick", "tunbridge-wells-to-heathrow", "tunbridge-wells-to-stansted",
  "tonbridge-to-gatwick", "tonbridge-to-heathrow", "tonbridge-to-stansted",
  "sevenoaks-to-gatwick", "sevenoaks-to-heathrow", "sevenoaks-to-stansted",
  "maidstone-to-gatwick", "maidstone-to-heathrow", "maidstone-to-stansted",
  "crowborough-to-gatwick", "crowborough-to-heathrow", "crowborough-to-stansted",
  // Already earned clicks
  "tunbridge-wells-to-folkestone", "maidstone-to-southampton", "paddock-wood-to-heathrow", "hartfield-to-dover",
  // Already in the top 10 with 10+ impressions
  "crowborough-to-folkestone", "maidstone-to-folkestone", "edenbridge-to-folkestone", "hawkhurst-to-heathrow",
  "maidstone-to-tilbury", "east-grinstead-to-folkestone", "maidstone-to-harwich",
];

// The pages the site most wants to rank, linked from the homepage and footer.
export const POPULAR = [
  ["/airport-taxi/tunbridge-wells/", "Tunbridge Wells airport taxis"],
  ["/taxi/tunbridge-wells-to-gatwick/", "Tunbridge Wells to Gatwick taxi"],
  ["/taxi/tunbridge-wells-to-heathrow/", "Tunbridge Wells to Heathrow taxi"],
  ["/taxi/tonbridge-to-gatwick/", "Tonbridge to Gatwick taxi"],
  ["/taxi/sevenoaks-to-gatwick/", "Sevenoaks to Gatwick taxi"],
];
