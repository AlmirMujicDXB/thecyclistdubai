/* =====================================================================
   TheCyclistDubai Weather: SITE CONTENT
   Edit this file to add sponsors, events and group rides.
   Everything on the page and in the Share menu updates automatically.
   Past events and one-off rides hide themselves after they finish.

   Dates: 'YYYY-MM-DD'   Times: 'HH:MM' (24h, Dubai time)
   ===================================================================== */
window.SITE = {

  links: {
    whatsappGroup: 'https://chat.whatsapp.com/HJNHNBjf88KEudF1uojZIo?mode=gi_t',
    instagram: 'https://www.instagram.com/thecyclistdubai/',
    strava: 'https://www.strava.com/athletes/13924498',
    // Homepage footer Follow links use whatsappGroup, instagram and strava.
    bikeRental: 'https://wolfis.ae/pages/rental-bikes',   // Wolfi's bike rental (every "Bike rental" button links here)
    bikeRentalLogo: 'https://wolfis.ae/cdn/shop/files/WOLFIS_HOMEPAGE_TOP_LOGO_24_YEARS.png?v=1787554065&width=420',
  },

  /* ---------- SPONSORS ----------
     Shown in every share message with their discount code. */
  sponsors: [
    {
      name: 'Lameda',
      what: 'premium cycling apparel',
      url: 'https://www.lameda.cc/DXB',
      code: 'DXB25',              // coupon code (add discount: '25% OFF' etc. if you want the % shown)
    },
    {
      name: 'Tukus Wheels',
      what: 'carbon wheelsets',
      url: 'https://www.tukuswheels.com/?ref=DXB',
      code: 'DXB',
      kind: 'referral code',      // shown as "use referral code DXB for 10% OFF"
      discount: '10% OFF',
    },
    {
      name: "L'Étape Dubai by Tour de France",
      short: "L'Étape Dubai",           // short name used in ride shares (WhatsApp limit)
      what: 'race entry',
      url: 'https://haku.ly/e1265eb830',
      code: 'THECYCLISTDUBAI15',
      discount: '15% OFF',
    },
    // { name: 'Brand', what: 'what they sell', url: 'https://…', code: 'CODE', discount: '10% OFF' },  // discount optional; kind: 'referral code' optional
  ],

  /* ---------- NEWS (homepage NEWS card + news.html) ----------
     Our OWN articles, written in our own words from the facts (never copied text).
     Newest first. slug = page id (news.html?a=slug), tag = 'UAE' | 'World' | 'Tech',
     body = paragraphs ('- ' = bullet, '## ' = sub-heading), sources = credited at the bottom.
     image (optional) = { src, alt, caption }: shown under the lead on news.html and as a thumbnail in the list.
     Use our OWN illustrations (img/news/), never copied brand/press photos. */
  news: [
    {
      slug: 'lauf-bc-r-aero-road-bike',
      tag: 'Tech', date: '2026-12-10',
      title: 'Lauf BC-R: an aero bike with 40 mm tyres',
      summary: 'The Icelandic fork specialist built its first aero road bike, and claims it beats the Cervélo S5 in the wind tunnel.',
      image: {
        src: 'img/news/lauf-bc-r.svg',
        alt: 'Illustration of an aero road bike with a wide dual-crown fork, 40 mm tyres and an adjustable cockpit',
        caption: 'Our illustration of the BC-R idea, not an official photo. See the real bike in the sources below.',
      },
      body: [
        'Lauf is the Icelandic brand most riders know for its leaf-spring gravel forks. On 3 December it showed something nobody expected: its first aero road bike, the BC-R. The name stands for Boundary Condition – Road, a nod to aerodynamics, and the bike has been in development for about two years.',
        '## What makes it different',
        '- A wide-stance, dual-crown fork. The legs sit far from the tyre, an idea seen on the Hope-Lotus track bike and, more recently, on Factor\'s One road bike and Canyon\'s Speedmax TT bike.',
        '- Room for 40 mm tyres. That is gravel-bike territory, and much more than most aero race bikes allow.',
        '- A cockpit held on by four bolts straight onto the fork crown. Reach can move from -25 mm to +25 mm, and stack can change across 50 mm with shims.',
        '- Easy-to-reach headset bearings and partly external brake hoses, so home mechanics should have an easier time than on most aero bikes.',
        '## The speed claim',
        'Lauf says the BC-R is 8% faster than a Cervélo S5, one of the fastest race bikes around. Read the small print: the test was done on the bike alone, without a rider, and the biggest gap is just over 9 watts. Head-on, the two bikes are close. The BC-R pulls ahead when the wind comes from the side.',
        'Price, weights and full builds have not been announced yet. Production is planned for 2027.',
        '## For Dubai riders',
        'Two things make this interesting here. First, Al Qudra is open desert and the wind is rarely straight on your nose, so a bike that is strongest in crosswinds suits our conditions on paper. Second, 40 mm tyres would soak up the rough patches, sand and expansion joints on our tracks far better than the 28 mm tyres many aero bikes are limited to.',
        'The open question is handling: a wide fork could feel different in strong gusts on the Al Qudra loop. We will wait for real ride reviews before getting too excited. Would you ride 40 mm tyres on a race bike? Tell us on Instagram.',
      ],
      sources: [
        { name: 'road.cc: Lauf\'s radical new BC-R road bike is 8% faster than the Cervélo S5', url: 'https://road.cc/tech-news/laufs-radical-new-bc-r-road-bike-is-8-faster-than-the-cervelo-s5-with-clearance-for-40mm-tyres' },
        { name: 'Cyclingnews: Lauf enters the aero scene with a surprise race bike', url: 'https://www.cyclingnews.com/bikes/road/lauf-enters-the-aero-scene-with-a-surprise-race-bike-cervelo-s5-beating-wind-tunnel-results-40mm-tyre-clearance-and-external-brake-hose-routing/' },
        { name: 'BikeRadar: New Lauf BC-R is "fastest in the world"', url: 'https://www.bikeradar.com/news/2027-lauf-bcr' },
        { name: 'Escape Collective: What the fork? Lauf unveils its BC-R aero road bike', url: 'https://escapecollective.com/lauf-unveils-bc-r-aero-road-bike/' },
      ],
    },
    {
      slug: 'pogacar-uae-tour-2027',
      tag: 'UAE', date: '2026-12-10',
      title: 'Pogačar to start 2027 on home roads at the UAE Tour',
      summary: 'Fully recovered from his Vuelta crash, the world No. 1 is set to open his season in the Emirates in February.',
      body: [
        'Tadej Pogačar is expected to pin on his first race number of 2027 right here in the Emirates. UAE Team Emirates-XRG team boss Mauro Gianetti has said the Slovenian\'s season should begin at the UAE Tour, the team\'s home race, in February.',
        'It is good news after a tough end to 2026. Pogačar\'s season stopped early after a heavy crash at the Vuelta a España in August. According to Gianetti, he has now recovered completely from those injuries, is back to full training and is keen to race again.',
        '## What comes after the UAE?',
        'The rest of his calendar is still open. The team plans to fix the programme at its December training camp. The big targets are no secret: a record sixth Tour de France title (the 2027 Tour starts in Edinburgh on 2 July), the World Championships in Haute-Savoie, and possibly unfinished business at the Vuelta.',
        'Starting in the UAE would be a change from 2026, when he skipped the race and opened his season in Italy at Strade Bianche. He already has three UAE Tour titles to his name.',
        '## Dates for your calendar',
        '- UAE Tour Women: 3 to 6 February 2027 (5th edition)',
        '- UAE Tour Men: 15 to 21 February 2027 (9th edition)',
        'Both races are organised by the Abu Dhabi Sports Council with AD Ports Group as presenting partner. The 2027 routes have not been announced yet. In recent years the men\'s race has been decided on the climb to Jebel Hafeet near Al Ain, about 11 km of steady climbing that many local riders know well.',
        '## For Dubai riders',
        'When the stages are announced we will post where to watch and which roads close on race days. Until then: if you want to feel what the pros will face, February mornings are the perfect time to try Jebel Hafeet yourself. Start early, take plenty of water and wear lights.',
      ],
      sources: [
        { name: 'Cyclingnews: Pogačar\'s season debut "should be UAE Tour"', url: 'https://www.cyclingnews.com/pro-cycling/teams-riders/tadej-pogacars-season-debut-should-be-uae-tour-confirms-mauro-gianetti/' },
        { name: 'Velo: Pogačar 100% recovered from Vuelta crash', url: 'https://velo.outsideonline.com/road/road-racing/tadej-pogacar-100-percent-recovered-vuelta-crash-2027/' },
        { name: 'Abu Dhabi Media Office: UAE Tour Men and Women 2027 dates', url: 'https://www.mediaoffice.abudhabi/en/sport/organised-by-abu-dhabi-sports-council-and-empowered-by-ad-ports-group-uae-tour-men-and-uae-tour-women-2027-to-take-place-in-february/' },
      ],
    },
    {
      slug: 'al-salam-cycling-championship-2026-27',
      tag: 'UAE', date: '2026-12-10',
      title: 'Al Salam Championship returns: 5 races, AED 3.7M in prizes',
      summary: 'The 11th edition of Dubai\'s huge amateur series runs from 27 December to 14 March. Here are all the races.',
      body: [
        'Dubai\'s biggest amateur racing series is back. The 11th edition of the Al Salam Cycling Championship runs from 27 December 2026 to 14 March 2027, with five races for men and women and close to AED 3.7 million (AED 3.695M) in total prize money.',
        'The championship is held under the patronage of His Highness Sheikh Mohammed bin Rashid Al Maktoum and organised by the Private Office of the Ruler of Dubai. It is promoted as the largest event of its kind in the world for amateur cyclists, and around 1,900 riders are expected this season across categories for amateurs, professionals, clubs and national teams. The organising committee approved this year\'s race routes on 1 December.',
        '## The five races',
        '- 27 December 2026: Emirati Men\'s Amateur Race. The season opener, with more than 250 riders expected and AED 1 million in prizes.',
        '- Ruler of Dubai\'s Court Men\'s Elite Race: the series\' showpiece race for the strongest riders.',
        '- 24 January 2027: Women\'s Race, for amateur and professional riders from around the world. Over 200 riders and AED 460,000 in prizes.',
        '- 31 January 2027: Open Desert Race, in four categories (men\'s and women\'s, amateur and professional), with about 500 riders and AED 535,000 in prizes.',
        '- 14 March 2027: Arqoub Al Sadeera Race, the grand finale, open to amateur and professional men and women.',
        '## Why it matters for local riders',
        'Few amateur events anywhere offer this kind of prize money, and the series keeps growing every year. Last season several races finished at the Al Marmoom Conservation Reserve in Saih Al Salam, right next to the Al Qudra cycle track, so expect busy roads and possible closures in that area on race days.',
        'If you are thinking of racing, follow the official championship channels for registration and category rules, and start building your endurance now: the desert races in particular reward riders who are used to long, windy efforts on Al Qudra.',
      ],
      sources: [
        { name: 'WAM: Al Salam Cycling Championship 11th edition to feature 5 races', url: 'https://www.wam.ae/en/article/c2ott1o-salam-cycling-championship%E2%80%99s-11th-edition-feature' },
        { name: 'Emirates 24|7: AED 3.7 million prize pool and five races', url: 'https://www.emirates247.com/sports/al-salam-cycling-championship-returns-with-aed37-million-prize-pool-and-five-races/6616' },
        { name: 'Hi Dubai: 11th edition with AED 3.695 million in prizes', url: 'https://focus.hidubai.com/al-salam-cycling-championship-launches-11th-edition-with-aed3-695-million-in-prizes/' },
        { name: 'Gulf Today: Race routes approved', url: 'https://gulftoday.ae/sport/2026/12/02/race-routes-for-11th-al-salam-cycling-championship-approved' },
      ],
    },
  ],

  /* ---------- EVENTS ----------
     Shown ABOVE the header, soonest first. The homepage shows ONE at a time (left-to-right slider, 7 s, loops; a single event stays still). theme: 'yellow' (L'Étape) or 'lime' (Spinneys green) for a coloured card (default blue). Leave out time if not announced (shows 'time TBC').
     code + discount: discount code shown on the card and in shares.
     Every upcoming event (link + code) is added to every group ride share automatically. */
  events: [
    {
      ref: 'gran-fondo-abu-dhabi-2026',  // stable id for the homepage "I'm going" count
      name: 'AD Ports Group Gran Fondo Abu Dhabi 2026',
      short: 'Gran Fondo Abu Dhabi',           // short name used in ride shares (WhatsApp limit)
      date: '2026-12-20',
      time: '07:00',
      distance: '150 km',
      route: 'Al Ain → Abu Dhabi',
      note: 'UCI Gran Fondo World Series qualifier',
      url: 'https://abudhabigranfondo.ae/',
      tag: 'Highly recommended',
      weRide: true,              // adds "We're riding it 🚴"
    },
    {
      name: "L'Étape Dubai by Tour de France",
      ref: 'letape-dubai-2027',          // stable id for the homepage "I'm going" count
      short: "L'Étape Dubai",           // short name used in ride shares (WhatsApp limit)
      date: '2027-03-21',          // race day (Family Day is Sat 20 Mar)
      time: '06:30',
      distance: 'Epic 100.5 km · Classic 62 km',
      note: 'Family Day Sat 20 Mar',
      url: 'https://haku.ly/e1265eb830',   // registration link
      tag: 'Highly recommended',
      theme: 'yellow',             // yellow card + yellow share image
      code: 'THECYCLISTDUBAI15',   // discount code (shown on the card and in shares)
      discount: '15% OFF',
      button: 'Register',
    },
    {
      ref: 'spinneys-dubai-92-2027',     // stable id for the homepage "I'm going" count
      name: 'Spinneys Dubai 92 Cycle Challenge',
      short: 'Spinneys Dubai 92',           // short name used in ride shares (WhatsApp limit)
      date: '2027-02-07',          // 17th edition, main event (start time not announced yet)
      distance: '92 km',
      route: 'Expo City Dubai',
      note: '17th edition',
      url: 'https://cyclechallenge.ae/',
      tag: 'Highly recommended',
      theme: 'lime',               // Spinneys green & lime card
    },
    // { name: 'Event name', date: '2027-01-30', time: '06:00', distance: '100 km', route: 'Start → Finish',
    //   note: 'Short highlight', url: 'https://…', tag: 'Upcoming event', weRide: false },
  ],

  /* ---------- RULE FOR EVERY GROUP RIDE ----------
     Shown on every ride card and in every ride share. A ride can override it with  rule: '…'  */
  rideRule: 'Lights & helmet mandatory',

  /* ---------- GROUP RIDES ----------
     Use  weekly: 'Sat'  (Sun Mon Tue Wed Thu Fri Sat) for a repeating ride: as soon as its start
          time passes it moves to the same day and time next week automatically.
     or   date: '2026-12-05'  for a one-off ride (hidden once its start time passes).
     start: meeting point shown on the card and in every share (optional)
     type: e.g. 'MTB / Gravel' (optional) · distance is optional
     until: 'YYYY-MM-DD' last date of a weekly ride (optional) · from: first date (optional)
     track: alqudra | meydan | mushrif | kite | hatta  (used for the ride forecast)
     changes: one-off changes for a single date, e.g. { '2026-11-21': { time: '06:00' } }
              or { '2026-12-25': { cancelled: true } } */
  /* UAE Tour live counter in the header. It shows one race at a time (first in this list first) and slides to the next every 5 s; it counts down, shows "LIVE · Stage X/N" while
     it runs and "Finished" afterwards. Add next year's races here when the dates are announced. */
  uaeTour: {
    url: 'https://www.theuaetour.com/',
    races: [
      { name: 'Men',   start: '2027-02-15', end: '2027-02-21', stages: 7 },   // shown first
      { name: 'Women', start: '2027-02-03', end: '2027-02-06', stages: 4 },
    ],
  },

  // Group rides were REMOVED from the website (owner asked, 8 Dec 2026). Restore from git (before commit 'Remove group rides')
  rides: [],
};
