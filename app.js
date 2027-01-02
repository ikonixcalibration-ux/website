/* =====================================================================
   IKONIX Calibration Qatar — High-Performance SPA Engine (Zero-Lag v9)
   - NO 2,149 products inlined in HTML/JS (tiny bundle, instant load!)
   - Async fetch('data/products.json') + IndexedDB caching (no localStorage freeze)
   - Precomputed Map/Set index + lowercase search haystack
   - Strict pagination: 20/40/80 per page (Products), 25 rows/page (Admin)
   - 280ms debounced search across all search inputs
   - loading="lazy" decoding="async" + content-visibility: auto
   ===================================================================== */
(() => {
  'use strict';

  const CATALOG_DATA_VERSION = '2149-33b-56c-qatar-v14';
  const META_STORAGE_KEY     = 'ikonix_qatar_meta_v14';
  const CAT_SEO_STORAGE_KEY  = 'ikonix_qatar_cat_seo_v1';
  const ADMIN_SESSION_KEY    = 'ikonix_uae_admin_auth';
  const IDB_NAME             = 'ikonix_uae_db_v2';
  const IDB_VERSION          = 1;
  const IDB_CATALOG_STORE    = 'catalog';
  const IDB_MEDIA_STORE      = 'media';
  const IDB_PRODUCTS_KEY     = 'products_qatar_v14';
  const IDB_CAT_SEO_KEY      = 'categories_seo_v1';
  const DEFAULT_START_ROUTE  = 'home';
  const SITE_BASE_URL        = 'https://ikonixcalibration.com';
  const IS_FILE_PROTOCOL     = window.location.protocol === 'file:';
  const CURRENCY_CODE        = 'QAR';
  const ADMIN_DEFAULT_USER   = 'admin';
  const ADMIN_DEFAULT_PASS   = 'ikonix2026';
  const SEARCH_DEBOUNCE_MS   = 280;

  const PROMO_BANNERS = [
    { image: 'images/banners/all-brands-banner.jpg', alt: 'IKONIX Test & Measurement — All Leading Brands', brand: '' },
    { image: 'images/banners/testo-310-ii.webp', alt: 'Testo 310 II Flue Gas Analyzer — Measure. Print. Done', brand: 'Testo' },
    { image: 'images/banners/additel-pumps.webp', alt: 'Additel ADT997 Hydraulic & ADT992/993 Pneumatic Hand Pumps', brand: 'Additel' },
    { image: 'images/banners/flir-ex-pro.webp', alt: 'FLIR Ex-Pro Series Thermal Cameras', brand: 'Flir' },
    { image: 'images/banners/hikmicro-falcon.webp', alt: 'HIKMICRO Thermal Imaging Solutions', brand: 'Hikmicro' },
    { image: 'images/banners/mitutoyo-metrology.webp', alt: 'Mitutoyo Precision Dimensional Metrology', brand: 'Mitutoyo' },
    { image: 'images/banners/arora-ndt.jpg', alt: 'Arora Technologies Non-Destructive Testing', brand: 'Arora Technologies' },
    { image: 'images/banners/tekneka-temp.webp', alt: 'Tekneka Temperature Data Loggers & Instruments', brand: 'Tekneka' }
  ];

  // Lightweight metadata ONLY (products: [] — 2,149 items load asynchronously via fetch + IndexedDB!)
  const DEFAULT_META = /*__IKONIX_DEFAULT_META__*/{"settings":{"businessName":"IKONIX Calibration Qatar","tagline":"Precision Testing, Perfect Results","domain":"ikonixcalibration.com","email":"info@ikonixcalibration.com","phone":"+974 3040 5104","whatsapp":"97430405104","address":"2nd Floor, Building, Al Wakra Office, S6-1, 73 Street 720, Al Wakrah, Qatar","hours":"Sun - Thu: 9:00 AM - 6:00 PM AST","instagram":"@ikonixcalibration","mapsLink":"https://maps.google.com/?q=Al+Wakrah,+Qatar","mapsEmbed":"https://maps.google.com/maps?q=Al%20Wakrah,%20Qatar\u0026t=\u0026z=13\u0026ie=UTF8\u0026iwloc=\u0026output=embed","heroBadge":"Al Wakrah, Qatar • Calibration \u0026 Test Instruments","heroTitleLine1":"PRECISION TESTING","heroTitleLine2":"PERFECT RESULTS","heroSubtitle":"IKONIX Calibration Qatar provides reliable test and measurement instruments for electrical, electronic, industrial and professional applications across Qatar. Quotes available in QAR.","heroImage":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1789222467/Untitled_design_11_u70gbw.png"},"categories":[{"name":"Multimeters","group":"electrical","featured":true,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794457516/ikonix/categories/tpdeedgimsivnujc57dh.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade multimeters for Qatar field \u0026 laboratory applications."},{"name":"Clamp Meters","group":"electrical","featured":true,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794457192/ikonix/categories/gktgdp9vucl2waubdmxd.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade clamp meters for Qatar field \u0026 laboratory applications."},{"name":"Power Supplies","group":"electrical","featured":true,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794457066/ikonix/categories/z5wuxxstpr4dk2lzc16z.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade power supplies for Qatar field \u0026 laboratory applications."},{"name":"Temperature Measuring Instruments","group":"environmental","featured":true,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794459497/ikonix/categories/sl1qarxzy5n5vrzxnlis.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade temperature measuring instruments for Qatar field \u0026 laboratory applications."},{"name":"Thermal Imaging Cameras","group":"electrical","featured":true,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1795092694/ikonix/categories/mstlo4s6x6jyuyyksr1g.png","brand":"Tekneka","section":"Main Categories","description":"Industrial-grade thermal imaging cameras for Qatar field \u0026 laboratory applications."},{"name":"Oscilloscopes","group":"electrical","featured":true,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794457041/ikonix/categories/c1ancpbh7mt1otyfsh7d.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade oscilloscopes for Qatar field \u0026 laboratory applications."},{"name":"Calibration Tools","group":"calibration","featured":true,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794457088/ikonix/categories/qnzeq6mh2lbomvy7uouz.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade calibration tools for Qatar field \u0026 laboratory applications."},{"name":"Pressure Meters \u0026 Manometers","group":"calibration","featured":true,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794458719/ikonix/categories/ntyrzcmcl9sv4fxu1fmp.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade pressure meters \u0026 manometers for Qatar field \u0026 laboratory applications."},{"name":"Accessories","group":"environmental","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794559861/ikonix/categories/tjmzn2rvqzq4lzjkc3vq.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade accessories for Qatar field \u0026 laboratory applications."},{"name":"Air Flow Meters","group":"environmental","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1796036468/ikonix/categories/vetxzhsdzx59x4tluf0m.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade air flow meters for Qatar field \u0026 laboratory applications."},{"name":"Air Quality Meters","group":"environmental","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794458490/ikonix/categories/ntqqxhqzmc6bz0mh6qrm.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade air quality meters for Qatar field \u0026 laboratory applications."},{"name":"Air Sampling","group":"environmental","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1796912624/ikonix/categories/iqmcjow8xixkcifio0pl.jpg","brand":"Casella solutions","section":"Main Categories","description":"Industrial-grade air sampling for Qatar field \u0026 laboratory applications."},{"name":"Analytical","group":"analytical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1796912310/ikonix/categories/ctmriako2mmwdeqpby9e.webp","brand":"Hygiena","section":"Main Categories","description":"Industrial-grade analytical for Qatar field \u0026 laboratory applications."},{"name":"Battery Testers","group":"electrical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794457154/ikonix/categories/zrk43uhqvtzufejvyn2s.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade battery testers for Qatar field \u0026 laboratory applications."},{"name":"Cable Tracers","group":"electrical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794459549/ikonix/categories/kmvmp3iatgxuocardkrt.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade cable tracers for Qatar field \u0026 laboratory applications."},{"name":"Colorimeter","group":"analytical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1796014159/ikonix/categories/eauulcosvkdcrssaa5jo.webp","brand":"PCE","section":"Main Categories","description":"Industrial-grade colorimeter for Qatar field \u0026 laboratory applications."},{"name":"Continuity Testers","group":"electrical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794457404/ikonix/categories/vfssbsasuqxy2wvwqbc5.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade continuity testers for Qatar field \u0026 laboratory applications."},{"name":"Decade Boxes","group":"calibration","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794456834/ikonix/categories/fvyl3ljd74aobl96vq6f.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade decade boxes for Qatar field \u0026 laboratory applications."},{"name":"Dimensional Metrology","group":"calibration","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794460248/ikonix/categories/zikyadmc6mqueojj0fkz.webp","brand":"Tekneka","section":"Main Categories","description":"Industrial-grade dimensional metrology for Qatar field \u0026 laboratory applications."},{"name":"Distance Meters","group":"environmental","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794457926/ikonix/categories/th7qkudjtetjvh0qlw1d.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade distance meters for Qatar field \u0026 laboratory applications."},{"name":"Electromagnetic Field Meters","group":"analytical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794457951/ikonix/categories/b1vciybsz4ghikwovopn.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade electromagnetic field meters for Qatar field \u0026 laboratory applications."},{"name":"Environmental Meters","group":"environmental","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794458621/ikonix/categories/cwzyroy4qwkclh17imuf.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade environmental meters for Qatar field \u0026 laboratory applications."},{"name":"Food Safety","group":"analytical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794559333/ikonix/categories/alfzilzbcculombzwkjf.webp","brand":"Testo","section":"Main Categories","description":"Industrial-grade food safety for Qatar field \u0026 laboratory applications."},{"name":"Force Gauges","group":"calibration","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794458990/ikonix/categories/zvlupsldos5tw6cgjlgy.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade force gauges for Qatar field \u0026 laboratory applications."},{"name":"Gas Detectors \u0026 Analyzers","group":"analytical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794458657/ikonix/categories/equwon1nwesxy88th4nc.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade gas detectors \u0026 analyzers for Qatar field \u0026 laboratory applications."},{"name":"Heat Index Meters","group":"environmental","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794458691/ikonix/categories/oa6up4y1rad20rl8mirc.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade heat index meters for Qatar field \u0026 laboratory applications."},{"name":"Humidity Meters","group":"environmental","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794459319/ikonix/categories/ufplzhxadvwxz4iws7tx.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade humidity meters for Qatar field \u0026 laboratory applications."},{"name":"Insulation Testers","group":"electrical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794566778/ikonix/categories/n3bngmisp31ycs3c5wes.webp","brand":"Chauvin Arnoux","section":"Main Categories","description":"Industrial-grade insulation testers for Qatar field \u0026 laboratory applications."},{"name":"LCR Meters","group":"electrical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1795866208/ikonix/categories/ct36mvxvhi1bjkq79jeg.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade LCR meters for Qatar field \u0026 laboratory applications."},{"name":"Light Meters","group":"environmental","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794457471/ikonix/categories/nakmlwmrbxtuzswynsfl.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade light meters for Qatar field \u0026 laboratory applications."},{"name":"Magnetic Field Meters","group":"analytical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794458390/ikonix/categories/i4snzrkkgvpzw61vbjbk.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade magnetic field meters for Qatar field \u0026 laboratory applications."},{"name":"Magnetic Particle Testing","group":"analytical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1796913003/ikonix/categories/mulyuy83baozkyj39stw.jpg","brand":"Arora Technologies","section":"Main Categories","description":"Industrial-grade magnetic particle testing for Qatar field \u0026 laboratory applications."},{"name":"Moisture Meters","group":"environmental","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794458007/ikonix/categories/x9kqipxtxq96rkvhoknc.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade moisture meters for Qatar field \u0026 laboratory applications."},{"name":"Noise Monitoring","group":"environmental","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1796912352/ikonix/categories/dmroi41drkybopbnnhpr.jpg","brand":"Casella solutions","section":"Main Categories","description":"Industrial-grade noise monitoring for Qatar field \u0026 laboratory applications."},{"name":"Phase \u0026 Motor rotation","group":"electrical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794457568/ikonix/categories/s8bqketw2mr2axg3qxwn.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade phase \u0026 motor rotation for Qatar field \u0026 laboratory applications."},{"name":"PID Controllers","group":"calibration","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794459392/ikonix/categories/l5gozpbjtu1nqvkcpc5k.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade PID controllers for Qatar field \u0026 laboratory applications."},{"name":"Power Analyzers","group":"electrical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794457851/ikonix/categories/aznyzoczjgetfyaneuho.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade power analyzers for Qatar field \u0026 laboratory applications."},{"name":"Radiation Meters","group":"analytical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1795839961/ikonix/categories/uv3xuhd1jkofvv6wssuu.webp","brand":"PCE","section":"Main Categories","description":"Industrial-grade radiation meters for Qatar field \u0026 laboratory applications."},{"name":"Receptacle Testers \u0026 Circuit Analyzers","group":"electrical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794457777/ikonix/categories/mnaypubjaxoi7uwysfhz.jpg","brand":"Extech","section":"Main Categories","description":"Industrial-grade receptacle testers \u0026 circuit analyzers for Qatar field \u0026 laboratory applications."},{"name":"Refractometers","group":"analytical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794458055/ikonix/categories/wtuu8u14i6b9kdkif1ev.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade refractometers for Qatar field \u0026 laboratory applications."},{"name":"Refrigeration","group":"environmental","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794560184/ikonix/categories/tjinsilosiwttyostkak.webp","brand":"Testo","section":"Main Categories","description":"Industrial-grade refrigeration for Qatar field \u0026 laboratory applications."},{"name":"Resistances Testers","group":"electrical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794457815/ikonix/categories/mqgd3lumaa3fyqhg13om.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade resistances testers for Qatar field \u0026 laboratory applications."},{"name":"Sound Level Meters","group":"environmental","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794458280/ikonix/categories/jze8gqu5faqrgptizaph.webp","brand":"Extech","section":"Main Categories","description":"Industrial-grade sound level meters for Qatar field \u0026 laboratory applications."},{"name":"Stopwatches, Timers \u0026 Clocks","group":"calibration","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794458301/ikonix/categories/lwc6zbefgrk5eubled9n.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade stopwatches, timers \u0026 clocks for Qatar field \u0026 laboratory applications."},{"name":"Surface Profile Gauges","group":"calibration","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1796816019/ikonix/categories/hs5zmvytjqttyl08rm6c.png","brand":"Defelsko","section":"Main Categories","description":"Industrial-grade surface profile gauges for Qatar field \u0026 laboratory applications."},{"name":"Tachometers","group":"environmental","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794459237/ikonix/categories/cdpianysqfcnnlpzvrgy.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade tachometers for Qatar field \u0026 laboratory applications."},{"name":"Temperature Data Loggers","group":"environmental","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1795942969/ikonix/categories/vzjgpgtjnewbzp4guls5.png","brand":"Tekneka","section":"Main Categories","description":"Industrial-grade temperature data loggers for Qatar field \u0026 laboratory applications."},{"name":"Test Bench","group":"calibration","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1795839710/ikonix/categories/lu1gx9ku1o9qtvsj843g.webp","brand":"Rigol","section":"Main Categories","description":"Industrial-grade test bench for Qatar field \u0026 laboratory applications."},{"name":"Test Kits","group":"calibration","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794561132/ikonix/categories/fsndujkvi3catjaqcjch.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade test kits for Qatar field \u0026 laboratory applications."},{"name":"Test Papers","group":"analytical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1795862992/ikonix/categories/ezfui7g1twzw4vsqwwlr.png","brand":"Hydrion","section":"Main Categories","description":"Industrial-grade test papers for Qatar field \u0026 laboratory applications."},{"name":"Thickness Gauges","group":"calibration","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1795943593/ikonix/categories/tglcucql221j6lujktxp.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade thickness gauges for Qatar field \u0026 laboratory applications."},{"name":"Vibration Meters","group":"environmental","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1795943674/ikonix/categories/irvqqj7jxowghcklmebw.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade vibration meters for Qatar field \u0026 laboratory applications."},{"name":"Videoscopes","group":"analytical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794458845/ikonix/categories/jrb9tmohx2tww6fetnl0.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade videoscopes for Qatar field \u0026 laboratory applications."},{"name":"Voltage \u0026 Current Testers","group":"electrical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794457891/ikonix/categories/pth16jnbnaau4bhymbi2.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade voltage \u0026 current testers for Qatar field \u0026 laboratory applications."},{"name":"Water Quality","group":"analytical","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1794459709/ikonix/categories/alofiepyji4qyyxat6sy.png","brand":"Extech","section":"Main Categories","description":"Industrial-grade water quality for Qatar field \u0026 laboratory applications."},{"name":"Weighing Scale","group":"calibration","featured":false,"image":"https://res.cloudinary.com/dkxluyjyz/image/upload/v1796014022/ikonix/categories/eznh0uddqrjummf3fzfn.webp","brand":"PCE","section":"Main Categories","description":"Industrial-grade weighing scale for Qatar field \u0026 laboratory applications."}],"brands":[{"name":"Additel","origin":"USA","accent":"#ea580c","logo":"images/brands/additel.png","tagline":"Precision pressure \u0026 process calibration instruments","specialty":"Pressure, Process, Temperature"},{"name":"Apera","origin":"USA","accent":"#0284c7","logo":"images/brands/apera.png","tagline":"Electrochemical \u0026 water quality testing meters","specialty":"pH, ORP, Conductivity"},{"name":"Arora Technologies","origin":"INDIA","accent":"#2563eb","logo":"images/brands/arora-technologies.png","tagline":"Non-destructive testing (NDT) equipment \u0026 solutions","specialty":"NDT, Ultrasonic, Eddy Current"},{"name":"BW Technologies","origin":"CANADA","accent":"#dc2626","logo":"images/brands/bw-technologies.png","tagline":"Portable gas detection \u0026 worker safety instruments","specialty":"Gas Detectors, Safety"},{"name":"Casella Solutions","origin":"UK","accent":"#0f766e","logo":"images/brands/casella-solutions.png","tagline":"Environmental monitoring, noise \u0026 air sampling","specialty":"Noise, Dust, Air Sampling"},{"name":"CEM Instruments","origin":"GLOBAL","accent":"#ea580c","logo":"images/brands/cem-instruments.png","tagline":"Reliable electrical \u0026 environmental test meters","specialty":"Multimeters, Environmental"},{"name":"Chauvin Arnoux","origin":"FRANCE","accent":"#d97706","logo":"images/brands/chauvin-arnoux.png","tagline":"Electrical test, power quality \u0026 insulation analyzers","specialty":"Power Analyzers, Insulation"},{"name":"Defelsko","origin":"USA","accent":"#1d4ed8","logo":"images/brands/defelsko.jpg","tagline":"Coating thickness \u0026 surface inspection gauges","specialty":"Thickness, Surface Profile"},{"name":"DeltaTrak","origin":"USA","accent":"#059669","logo":"images/brands/deltatrak.jpg","tagline":"Cold chain temperature loggers \u0026 food safety monitors","specialty":"Data Loggers, Food Safety"},{"name":"Druck","origin":"UK","accent":"#0369a1","logo":"images/brands/druck.png","tagline":"High-accuracy pressure sensors \u0026 calibrators","specialty":"Pressure, Calibrators"},{"name":"Elitech","origin":"GLOBAL","accent":"#0891b2","logo":"images/brands/elitech.png","tagline":"HVAC/R tools \u0026 temperature data logging systems","specialty":"Refrigeration, Loggers"},{"name":"Emerson","origin":"USA","accent":"#1e3a8a","logo":"images/brands/emerson.png","tagline":"Industrial automation \u0026 precision measurement tech","specialty":"Process, Analytical"},{"name":"Extech","origin":"USA","accent":"#ea580c","logo":"images/brands/extech.png","tagline":"Handheld test, measurement \u0026 environmental meters","specialty":"Multimeters, Clamp Meters, Airflow"},{"name":"Flir","origin":"USA","accent":"#dc2626","logo":"images/brands/flir.png","tagline":"Infrared thermal imaging \u0026 diagnostic cameras","specialty":"Thermal Cameras, IR Thermometers"},{"name":"Fluke","origin":"USA","accent":"#f59e0b","logo":"images/brands/fluke.png","tagline":"World-standard electrical test \u0026 calibration tools","specialty":"Multimeters, Calibrators, Clamp"},{"name":"Hikmicro","origin":"GLOBAL","accent":"#b91c1c","logo":"images/brands/hikmicro.png","tagline":"Advanced thermal imaging cameras \u0026 diagnostics","specialty":"Thermal Imaging, Acoustic"},{"name":"Hioki","origin":"JAPAN","accent":"#1d4ed8","logo":"images/brands/hioki.png","tagline":"Precision electrical \u0026 power measuring instruments","specialty":"Clamp Meters, Power, LCR"},{"name":"Hydrion","origin":"USA","accent":"#7c3aed","logo":"images/brands/hydrion.webp","tagline":"pH \u0026 sanitizer indicator test papers and strips","specialty":"Test Papers, Water Quality"},{"name":"Hygiena","origin":"USA","accent":"#059669","logo":"images/brands/hygiena.png","tagline":"Rapid hygiene monitoring \u0026 ATP food safety testing","specialty":"Food Safety, Analytical"},{"name":"IET Lab","origin":"USA","accent":"#334155","logo":"images/brands/iet-lab.png","tagline":"Metrology decade boxes \u0026 resistance standards","specialty":"Decade Boxes, Standards"},{"name":"Kestrel","origin":"USA","accent":"#16a34a","logo":"images/brands/kestrel.jpg","tagline":"Rugged portable weather \u0026 heat stress meters","specialty":"Air Flow, Heat Index"},{"name":"Kroeplin","origin":"GERMANY","accent":"#27272a","logo":"images/brands/kroeplin.png","tagline":"Precision dial \u0026 digital thickness gauges","specialty":"Dimensional, Thickness"},{"name":"Meriam","origin":"USA","accent":"#0f766e","logo":"images/brands/meriam.png","tagline":"Pressure manometers \u0026 process calibration gear","specialty":"Pressure, Manometers"},{"name":"Mitutoyo","origin":"JAPAN","accent":"#ea580c","logo":"images/brands/mitutoyo.png","tagline":"Precision dimensional metrology \u0026 inspection tools","specialty":"Calipers, Micrometers"},{"name":"Myron L Company","origin":"USA","accent":"#0284c7","logo":"images/brands/myron-l-company.png","tagline":"Precision water quality \u0026 conductivity instruments","specialty":"Water Quality, Analytical"},{"name":"PCE Instruments","origin":"GERMANY","accent":"#2563eb","logo":"images/brands/pce-instruments.webp","tagline":"Industrial test, environmental \u0026 inspection devices","specialty":"Force, Vibration, Sound"},{"name":"Phase II","origin":"USA","accent":"#4f46e5","logo":"images/brands/phase-ii.png","tagline":"Hardness testers, thickness gauges \u0026 NDT tools","specialty":"NDT, Thickness, Probes"},{"name":"Rigol","origin":"GLOBAL","accent":"#eab308","logo":"images/brands/rigol.jpg","tagline":"Digital oscilloscopes, analyzers \u0026 bench gear","specialty":"Oscilloscopes, Power Supplies"},{"name":"Scarlet","origin":"GLOBAL","accent":"#dc2626","logo":"images/brands/scarlet.jpg","tagline":"Environmental, noise \u0026 vibration monitoring","specialty":"Sound, Vibration, Weather"},{"name":"Siglent","origin":"GLOBAL","accent":"#0284c7","logo":"images/brands/siglent.png","tagline":"Benchtop oscilloscopes, generators \u0026 supplies","specialty":"Oscilloscopes, Bench"},{"name":"Tekneka","origin":"GLOBAL","accent":"#ea580c","logo":"images/brands/tekneka.png","tagline":"Temperature data loggers \u0026 HVAC/R instruments","specialty":"Loggers, Environmental"},{"name":"Testo","origin":"GERMANY","accent":"#f97316","logo":"images/brands/testo.webp","tagline":"Flue gas, thermal, HVAC \u0026 food safety technology","specialty":"Flue Gas, Temp, HVAC"},{"name":"Tunkia","origin":"GLOBAL","accent":"#0d9488","logo":"images/brands/tunkia.jpg","tagline":"Electrical calibration \u0026 reference standards","specialty":"Calibration, Standards"}]}/*__END_IKONIX_DEFAULT_META__*/;

  const DEFAULT_SETTINGS = DEFAULT_META.settings;

  const state = {
    catalog: {
      settings:   { ...DEFAULT_SETTINGS },
      categories: cloneSimple(DEFAULT_META.categories || []),
      brands:     cloneSimple(DEFAULT_META.brands || []),
      products:   []
    },
    productsLoaded: false,
    productsLoading: false,
    loadError: '',
    // Precomputed O(1) lookup index — rebuilt ONLY on load/mutation
    index: {
      brandCounts: new Map(),
      catCounts: new Map(),
      inStockCount: 0,
      outStockCount: 0,
      pdfCount: 0,
      searchHaystack: [],
      idMap: new Map(),
      slugMap: new Map(),
      idToSlug: new Map(),
      catSlugMap: new Map(),
      brandSlugMap: new Map(),
      featured: []
    },
    pendingDeepLink: null,
    previousRoutePath: '/products',
    route: 'home',
    adminTab: 'products',
    categorySeo: [],
    categorySeoDefaults: [],
    categorySeoMap: new Map(),
    categorySeoSlugMap: new Map(),
    selectedSeoCategory: '',
    isAdmin: sessionStorage.getItem(ADMIN_SESSION_KEY) === '1',
    filters: {
      categories: new Set(),
      brands: new Set(),
      prices: new Set(),
      availability: 'all',
      search: '',
      sort: 'name-asc'
    },
    catGroupFilter: 'all',
    brandsSearch: '',
    adminSearch: '',
    productsPage: 1,
    productsPerPage: 20,
    productsExtraLoaded: 0,
    adminProductsPage: 1,
    adminProductsPerPage: 25,
    promoIndex: 0,
    promoTimer: null,
    autoScrollActive: false,
    autoScrollPausedByHover: false,
    autoScrollRaf: null,
    autoScrollLastTs: 0,
    autoScrollSubPx: 0,
    lastFilteredProducts: [],
    lastStartIdx: 0,
    lastEndIdx: 0,
    isAppendingBatch: false,
    scrollObserver: null,
    activeModalProductId: null,
    pendingPhotoFile: null,
    pendingPdfFile: null,
    pendingBrandLogoData: undefined,
    pendingCatImageData: undefined,
    pendingBulkImport: null,
    mediaUrlCache: new Map(),
    saveTimer: null
  };

  /* ---------------- Utilities ---------------- */
  function cloneSimple(v) {
    try { return JSON.parse(JSON.stringify(v)); } catch { return v; }
  }

  function sanitizeJsonControlChars(text) {
    let input = String(text ?? '');
    if (input.charCodeAt(0) === 0xFEFF) input = input.slice(1);
    let out = '';
    let inString = false;
    let escaped = false;
    for (let i = 0; i < input.length; i++) {
      const ch = input[i];
      const code = input.charCodeAt(i);
      if (inString) {
        if (escaped) { out += ch; escaped = false; continue; }
        if (ch === '\\') { out += ch; escaped = true; continue; }
        if (ch === '"') { out += ch; inString = false; continue; }
        if (code < 0x20) {
          if (code === 8) out += '\\b';
          else if (code === 9) out += '\\t';
          else if (code === 10) out += '\\n';
          else if (code === 12) out += '\\f';
          else if (code === 13) out += '\\r';
          else out += '\\u' + code.toString(16).padStart(4, '0');
          continue;
        }
        out += ch;
      } else {
        if (ch === '"') inString = true;
        out += ch;
      }
    }
    return out;
  }

  function safeJsonParse(text) {
    const clean = String(text ?? '').replace(/^\uFEFF/, '');
    try {
      return JSON.parse(clean);
    } catch {
      return JSON.parse(sanitizeJsonControlChars(clean));
    }
  }

  function slugify(str) {
    return String(str ?? '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'item';
  }

  function updateSeoMeta({ title, description, canonicalUrl, image, robots, ogTitle, ogDescription } = {}) {
    const defaultTitle = 'IKONIX Calibration Qatar | Calibration & Test Instruments';
    const defaultDesc  = 'IKONIX Calibration Qatar provides reliable calibration, test and measurement instruments from 33 global brands across Al Wakrah, Doha and Qatar. Quotes in QAR.';
    const defaultUrl   = `${SITE_BASE_URL}/`;
    const isAdminPage  = DEFAULT_START_ROUTE === 'admin' || state.route === 'admin';
    const t = title || defaultTitle;
    const d = description || defaultDesc;
    const u = canonicalUrl || defaultUrl;
    const r = robots || (isAdminPage ? 'noindex, nofollow' : 'index, follow');
    document.title = t;
    const setMeta = (sel, attr, val) => {
      const el = document.querySelector(sel);
      if (el && val) el.setAttribute(attr, val);
    };
    setMeta('meta[name="description"]', 'content', d);
    setMeta('meta[name="robots"]', 'content', r);
    setMeta('meta[property="og:title"]', 'content', ogTitle || t);
    setMeta('meta[property="og:description"]', 'content', ogDescription || d);
    setMeta('meta[property="og:url"]', 'content', u);
    setMeta('meta[name="twitter:title"]', 'content', ogTitle || t);
    setMeta('meta[name="twitter:description"]', 'content', ogDescription || d);
    setMeta('link[rel="canonical"]', 'href', u);
    if (image) {
      setMeta('meta[property="og:image"]', 'content', image);
      setMeta('meta[name="twitter:image"]', 'content', image);
    }
  }

  function updateBreadcrumbJsonLd(items) {
    let el = document.getElementById('dynamic-breadcrumb-schema');
    if (!Array.isArray(items) || !items.length) {
      el?.remove();
      return;
    }
    if (!el) {
      el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = 'dynamic-breadcrumb-schema';
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((it, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: it.name,
        item: it.url
      }))
    });
  }

  function clearBreadcrumbJsonLd() {
    document.getElementById('dynamic-breadcrumb-schema')?.remove();
  }

  const CAT_SEO_REQUIRED_FIELDS = [
    'seoTitle', 'metaDescription', 'urlSlug', 'focusKeyword',
    'secondaryKeywords', 'canonicalUrl', 'metaRobots', 'ogTitle',
    'ogDescription', 'ogImage', 'seoDescription', 'breadcrumbLabel'
  ];

  function rebuildCategorySeoIndex() {
    state.categorySeoMap = new Map();
    state.categorySeoSlugMap = new Map();
    (state.categorySeo || []).forEach((rec) => {
      if (!rec) return;
      const key = String(rec.categoryName || '').trim();
      if (key) state.categorySeoMap.set(key.toLowerCase(), rec);
      if (rec.urlSlug) state.categorySeoSlugMap.set(String(rec.urlSlug).toLowerCase(), rec);
    });
  }

  function getCategorySeoRecord(nameOrSlug) {
    if (!nameOrSlug) return null;
    const key = String(nameOrSlug).trim().toLowerCase();
    return state.categorySeoMap.get(key) || state.categorySeoSlugMap.get(key) || null;
  }

  function buildFallbackCategorySeo(catName) {
    const c = state.catalog.categories.find((x) => x.name === catName) || {};
    const slug = slugify(catName);
    const label = catName === 'Phase & Motor rotation' ? 'Phase & Motor Rotation' : catName;
    return {
      categoryName: catName,
      seoTitle: `${label} Qatar | Measuring Instruments - IKONIX`.slice(0, 60),
      metaDescription: `Explore ${label} in Qatar for industrial testing & measurement. Fast QAR quotations from IKONIX Calibration Qatar in Al Wakrah & Doha.`.slice(0, 160),
      urlSlug: slug,
      focusKeyword: `${label} Qatar`,
      secondaryKeywords: `${label} Doha, ${label} Al Wakrah, Measuring Instruments Qatar`,
      canonicalUrl: `${SITE_BASE_URL}/category/${slug}`,
      metaRobots: 'index, follow',
      ogTitle: `${label} Qatar | Measuring Instruments - IKONIX`.slice(0, 60),
      ogDescription: `Explore ${label} in Qatar for industrial testing & measurement. Fast QAR quotations from IKONIX Calibration Qatar in Al Wakrah & Doha.`.slice(0, 160),
      ogImage: c.image || 'https://res.cloudinary.com/dkxluyjyz/image/upload/v1789222467/Untitled_design_11_u70gbw.png',
      seoDescription: `Browse ${label} supplied by IKONIX Calibration Qatar across Al Wakrah, Doha, and Qatar with technical support and prompt QAR quotations.`,
      breadcrumbLabel: label
    };
  }

  function loadCategorySeoSync() {
    let baseList = [];
    const embEl = document.getElementById('ikonix-embedded-categories-seo');
    if (embEl && embEl.textContent) {
      try {
        const parsed = safeJsonParse(embEl.textContent);
        if (parsed && Array.isArray(parsed.categories)) baseList = parsed.categories;
        else if (Array.isArray(parsed)) baseList = parsed;
      } catch (e) {
        console.warn('Embedded categories SEO parse warning:', e);
      }
    }
    state.categorySeoDefaults = cloneSimple(baseList);

    // Apply saved localStorage overrides synchronously if present
    let working = cloneSimple(baseList);
    try {
      const savedRaw = localStorage.getItem(CAT_SEO_STORAGE_KEY);
      if (savedRaw) {
        const savedObj = safeJsonParse(savedRaw);
        const savedList = Array.isArray(savedObj?.categories) ? savedObj.categories : (Array.isArray(savedObj) ? savedObj : []);
        if (savedList.length) {
          const map = new Map(working.map((r) => [String(r.categoryName).toLowerCase(), r]));
          savedList.forEach((r) => {
            if (r && r.categoryName) map.set(String(r.categoryName).toLowerCase(), r);
          });
          working = Array.from(map.values());
        }
      }
    } catch {}
    state.categorySeo = working;
    rebuildCategorySeoIndex();
  }

  async function refreshCategorySeoAsync() {
    // 1) If online and no local override exists, sync from ./data/categories-seo.json
    const hasLocalOverride = (() => { try { return !!localStorage.getItem(CAT_SEO_STORAGE_KEY); } catch { return false; } })();
    if (!IS_FILE_PROTOCOL && !hasLocalOverride) {
      try {
        const resp = await fetch('./data/categories-seo.json', { cache: 'default' });
        if (resp.ok) {
          const json = safeJsonParse(await resp.text());
          const list = Array.isArray(json?.categories) ? json.categories : (Array.isArray(json) ? json : []);
          if (list.length) {
            state.categorySeoDefaults = cloneSimple(list);
            state.categorySeo = cloneSimple(list);
            rebuildCategorySeoIndex();
          }
        }
      } catch {}
    }
    // 2) Merge IndexedDB saved overrides (if newer/saved by Admin)
    try {
      const idbData = await idbGet(IDB_CATALOG_STORE, IDB_CAT_SEO_KEY);
      const idbList = Array.isArray(idbData?.categories) ? idbData.categories : [];
      if (idbList.length) {
        const map = new Map(state.categorySeo.map((r) => [String(r.categoryName).toLowerCase(), r]));
        idbList.forEach((r) => {
          if (r && r.categoryName) map.set(String(r.categoryName).toLowerCase(), r);
        });
        state.categorySeo = Array.from(map.values());
        rebuildCategorySeoIndex();
      }
    } catch {}
    if (state.route === 'products' && state.filters.categories.size === 1) {
      renderProductsView();
    } else if (state.route === 'admin' && state.adminTab === 'category-seo') {
      renderAdminCategorySeoTab();
    }
  }

  function cleanSeoText(text) {
    return String(text || '')
      .replace(/^product overview:\s*/i, '')
      .replace(/[●•▪︎■]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function truncateAtWord(text, maxLen) {
    const clean = String(text || '').trim();
    if (clean.length <= maxLen) return clean;
    const sliced = clean.slice(0, maxLen);
    const lastSpace = sliced.lastIndexOf(' ');
    return (lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;.\-–—]+$/, '').trim();
  }

  function buildProductSeoDescription(p) {
    const modelPart = p.model ? ` (${p.model})` : '';
    const catPart = p.category ? ` — ${p.category}` : '';
    const prefix = `Buy ${p.name}${modelPart} by ${p.brand}${catPart} in Al Wakrah, Doha & Qatar.`;
    const suffix = p.pdf ? ' PDF datasheet & fast QAR quote from IKONIX Calibration Qatar.' : ' Fast QAR quote from IKONIX Calibration Qatar.';
    const rawDesc = cleanSeoText(p.description || '');
    const isRedundant = !rawDesc || rawDesc.toLowerCase() === String(p.name || '').toLowerCase() || /^listed under /i.test(rawDesc);
    const avail = Math.max(0, 160 - prefix.length - suffix.length - 1);
    if (!isRedundant && avail >= 28) {
      const snippet = truncateAtWord(rawDesc, avail).replace(/\.+$/, '');
      return `${prefix} ${snippet}.${suffix}`;
    }
    const full = `${prefix}${suffix}`;
    return full.length <= 165 ? full : truncateAtWord(full, 160) + '.';
  }

  function buildProductSchemaDescription(p) {
    const rawDesc = cleanSeoText(p.description || '');
    const specList = Object.entries(p.specs || {})
      .slice(0, 4)
      .map(([k, v]) => `${k}: ${v}`)
      .join('; ');
    const base = rawDesc && !/^listed under /i.test(rawDesc)
      ? rawDesc.replace(/\.+$/, '')
      : `${p.brand} ${p.name}${p.model ? ` (${p.model})` : ''} ${p.category ? `- ${p.category}` : ''}`;
    const qatarNote = `Available in Al Wakrah, Doha and across Qatar from IKONIX Calibration Qatar${p.pdf ? ' with PDF datasheet download' : ''} and fast ${CURRENCY_CODE} quotations.`;
    const combined = `${base}.${specList ? ` Key specifications: ${specList}.` : ''} ${qatarNote}`;
    return truncateAtWord(combined, 500);
  }

  function updateProductJsonLd(p, prodUrl) {
    let el = document.getElementById('dynamic-product-schema');
    if (!el) {
      el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = 'dynamic-product-schema';
      document.head.appendChild(el);
    }
    const imgList = Array.isArray(p.images) && p.images.length
      ? p.images.filter((u) => /^https?:\/\//i.test(u))
      : (p.image && /^https?:\/\//i.test(p.image) ? [p.image] : []);
    const offerObj = {
      '@type': 'Offer',
      url: prodUrl,
      priceCurrency: CURRENCY_CODE,
      availability: p.status === 'Out of Stock' ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', name: 'IKONIX Calibration Qatar' }
    };
    if (hasValidPrice(p.price)) offerObj.price = Number(p.price);

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.name,
      sku: p.model || p.id,
      mpn: p.model || p.id,
      category: p.category,
      description: buildProductSchemaDescription(p),
      brand: { '@type': 'Brand', name: p.brand },
      offers: offerObj
    };
    if (imgList.length) schema.image = imgList;
    el.textContent = JSON.stringify(schema);
  }

  function clearProductJsonLd() {
    document.getElementById('dynamic-product-schema')?.remove();
  }

  function updateProductsHeading() {
    const h1 = document.getElementById('products-page-h1');
    const bc = document.getElementById('products-breadcrumb');
    const banner = document.getElementById('category-seo-banner');
    const banTitle = document.getElementById('category-seo-title');
    const banCount = document.getElementById('category-seo-count');
    const banDesc = document.getElementById('category-seo-description');

    if (state.filters.categories.size === 1) {
      const cat = Array.from(state.filters.categories)[0];
      const seo = getCategorySeoRecord(cat) || buildFallbackCategorySeo(cat);
      const label = seo.breadcrumbLabel || cat;
      const slug = seo.urlSlug || slugify(cat);
      const canonical = seo.canonicalUrl || `${SITE_BASE_URL}/category/${slug}`;
      if (h1) h1.textContent = `${label} in Qatar`;
      if (bc) {
        bc.innerHTML = `
          <a href="/" data-route="home" class="hover:text-brand-600">Home</a>
          <span class="text-zinc-400">&rsaquo;</span>
          <a href="/products" data-route="products" class="hover:text-brand-600">Products</a>
          <span class="text-zinc-400">&rsaquo;</span>
          <span class="text-charcoal-900 font-semibold">${escapeHtml(label)}</span>
        `;
      }
      if (banner) {
        const cnt = state.index.catCounts.get(cat) || 0;
        if (banTitle) banTitle.textContent = `${label} — Qatar Supply`;
        if (banCount) banCount.textContent = `${cnt} Model${cnt === 1 ? '' : 's'}`;
        if (banDesc) banDesc.textContent = seo.seoDescription || '';
        banner.classList.toggle('hidden', !seo.seoDescription);
      }
      if (state.route === 'products' && !state.activeModalProductId) {
        updateSeoMeta({
          title: seo.seoTitle,
          description: seo.metaDescription,
          canonicalUrl: canonical,
          image: seo.ogImage,
          robots: seo.metaRobots || 'index, follow',
          ogTitle: seo.ogTitle || seo.seoTitle,
          ogDescription: seo.ogDescription || seo.metaDescription
        });
        updateBreadcrumbJsonLd([
          { name: 'Home', url: `${SITE_BASE_URL}/` },
          { name: 'Products', url: `${SITE_BASE_URL}/products` },
          { name: label, url: canonical }
        ]);
      }
      return;
    }

    if (banner) banner.classList.add('hidden');
    if (bc) {
      bc.innerHTML = `
        <a href="/" data-route="home" class="hover:text-brand-600">Home</a>
        <span class="text-zinc-400">&rsaquo;</span>
        <span class="text-charcoal-900 font-semibold">Products</span>
      `;
    }
    if (state.filters.brands.size === 1) {
      const br = Array.from(state.filters.brands)[0];
      if (h1) h1.textContent = `${br} Instruments in Qatar`;
    } else if (state.filters.search.trim()) {
      if (h1) h1.textContent = `Search Results for "${state.filters.search.trim()}" in Qatar`;
    } else {
      if (h1) h1.textContent = 'Calibration & Test Instruments in Qatar';
    }
    if (state.route === 'products' && !state.activeModalProductId) {
      clearBreadcrumbJsonLd();
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function debounce(fn, wait = SEARCH_DEBOUNCE_MS) {
    let t = null;
    const wrapped = (...args) => {
      clearTimeout(t);
      t = setTimeout(() => { t = null; fn(...args); }, wait);
    };
    wrapped.cancel = () => { clearTimeout(t); t = null; };
    return wrapped;
  }

  function resolveAssetMap(ref) {
    if (!ref) return '';
    if (window.__IKONIX_ASSETS__ && window.__IKONIX_ASSETS__[ref]) {
      return window.__IKONIX_ASSETS__[ref];
    }
    return ref;
  }

  function hasValidPrice(price) {
    const n = Number(price);
    return Number.isFinite(n) && n > 0;
  }

  function formatPriceAED(price) {
    if (!hasValidPrice(price)) return 'Price on Request';
    const n = Number(price);
    return `${CURRENCY_CODE} ${n.toLocaleString('en-QA', { maximumFractionDigits: n % 1 === 0 ? 0 : 2 })}`;
  }

  function getSiteSettings() {
    return { ...DEFAULT_SETTINGS, ...(state.catalog.settings || {}) };
  }

  function getWhatsAppDigits() {
    const s = getSiteSettings();
    return String(s.whatsapp || s.phone || '97430405104').replace(/[^\dX]/g, '') || '97430405104';
  }

  function makeWhatsAppUrl(text) {
    return `https://wa.me/${getWhatsAppDigits()}?text=${encodeURIComponent(text)}`;
  }

  function refreshIcons(root) {
    if (!window.lucide || typeof window.lucide.createIcons !== 'function') return;
    try {
      if (root) window.lucide.createIcons({ attrs: {}, nameAttr: 'data-lucide', root });
      else window.lucide.createIcons();
    } catch {
      try { window.lucide.createIcons(); } catch {}
    }
  }

  function showToast(msg, type = 'success') {
    const box = document.getElementById('toast-container');
    if (!box) return;
    const el = document.createElement('div');
    const bg = type === 'error' ? 'bg-red-600 text-white' : type === 'info' ? 'bg-charcoal-900 text-white' : 'bg-emerald-600 text-white';
    el.className = `toast-msg ${bg}`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2800);
  }

  function getFallbackImage() {
    return resolveAssetMap('images/multimeter.jpg') || 'images/multimeter.jpg';
  }

  function statusBadgeClasses(status) {
    if (status === 'Out of Stock') return 'bg-red-50 text-red-700 border-red-200';
    if (status === 'Limited Stock') return 'bg-amber-50 text-amber-700 border-amber-200';
    if (status === 'On Order') return 'bg-blue-50 text-blue-700 border-blue-200';
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  }

  function statusDotColor(status) {
    if (status === 'Out of Stock') return 'bg-red-500';
    if (status === 'Limited Stock') return 'bg-amber-500';
    if (status === 'On Order') return 'bg-blue-500';
    return 'bg-emerald-500';
  }

  /* ---------------- IndexedDB Engine (Async, Non-Blocking) ---------------- */
  let _idbPromise = null;
  function openDB() {
    if (_idbPromise) return _idbPromise;
    _idbPromise = new Promise((resolve, reject) => {
      if (!window.indexedDB) { reject(new Error('IndexedDB unavailable')); return; }
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) { settled = true; _idbPromise = null; reject(new Error('IndexedDB timeout')); }
      }, 1500);
      try {
        const req = indexedDB.open(IDB_NAME, IDB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_CATALOG_STORE)) db.createObjectStore(IDB_CATALOG_STORE);
          if (!db.objectStoreNames.contains(IDB_MEDIA_STORE)) db.createObjectStore(IDB_MEDIA_STORE);
        };
        req.onsuccess = () => {
          if (settled) { try { req.result.close(); } catch {} return; }
          settled = true; clearTimeout(timer); resolve(req.result);
        };
        req.onerror = () => {
          if (settled) return;
          settled = true; clearTimeout(timer); _idbPromise = null; reject(req.error || new Error('IndexedDB open failed'));
        };
        req.onblocked = () => {
          if (settled) return;
          settled = true; clearTimeout(timer); _idbPromise = null; reject(new Error('IndexedDB blocked'));
        };
      } catch (e) {
        if (!settled) { settled = true; clearTimeout(timer); _idbPromise = null; reject(e); }
      }
    });
    return _idbPromise;
  }

  function withTimeout(promise, ms) {
    return new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error('Operation timeout')), ms);
      promise.then(
        (v) => { clearTimeout(t); resolve(v); },
        (e) => { clearTimeout(t); reject(e); }
      );
    });
  }

  async function idbGet(storeName, key) {
    const db = await openDB();
    return withTimeout(new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    }), 1500);
  }

  async function idbPut(storeName, key, val) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const req = tx.objectStore(storeName).put(val, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async function idbDelete(storeName, key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const req = tx.objectStore(storeName).delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  /* ---------------- Meta Storage (tiny ~15KB only!) + Async Product Saves ---------------- */
  function saveMeta() {
    try {
      const payload = {
        version: CATALOG_DATA_VERSION,
        settings: state.catalog.settings,
        categories: state.catalog.categories,
        brands: state.catalog.brands
      };
      localStorage.setItem(META_STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.warn('Meta save warning:', e);
    }
  }

  function loadMeta() {
    try {
      const raw = localStorage.getItem(META_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (parsed.settings) state.catalog.settings = { ...DEFAULT_SETTINGS, ...parsed.settings };
        if (Array.isArray(parsed.categories) && parsed.categories.length) state.catalog.categories = parsed.categories;
        if (Array.isArray(parsed.brands) && parsed.brands.length) state.catalog.brands = parsed.brands;
      }
    } catch (e) {
      console.warn('Meta load warning:', e);
    }
  }

  function saveProductsAsync(immediate = false) {
    const doWrite = () => {
      idbPut(IDB_CATALOG_STORE, IDB_PRODUCTS_KEY, {
        version: CATALOG_DATA_VERSION,
        savedAt: Date.now(),
        products: state.catalog.products
      }).catch((err) => console.warn('IndexedDB save failed:', err));
    };
    if (immediate) {
      clearTimeout(state.saveTimer);
      doWrite();
      return;
    }
    clearTimeout(state.saveTimer);
    state.saveTimer = setTimeout(doWrite, 120);
  }

  /* ---------------- O(N) Precomputed Index (called ONLY on load/mutation) ---------------- */
  function rebuildIndex() {
    const prods = state.catalog.products;
    const brandCounts = new Map();
    const catCounts = new Map();
    const idMap = new Map();
    const slugMap = new Map();
    const idToSlug = new Map();
    const catSlugMap = new Map();
    const brandSlugMap = new Map();
    const haystack = new Array(prods.length);
    const featured = [];
    let inStockCount = 0;
    let outStockCount = 0;
    let pdfCount = 0;

    for (let c = 0; c < state.catalog.categories.length; c++) {
      const catObj = state.catalog.categories[c];
      if (catObj && catObj.name) catSlugMap.set(slugify(catObj.name), catObj.name);
    }
    for (let b = 0; b < state.catalog.brands.length; b++) {
      const brObj = state.catalog.brands[b];
      if (brObj && brObj.name) brandSlugMap.set(slugify(brObj.name), brObj.name);
    }

    for (let i = 0; i < prods.length; i++) {
      const p = prods[i];
      idMap.set(p.id, p);
      const baseSlug = slugify(p.name);
      let slug = baseSlug;
      if (slugMap.has(slug)) {
        const mSlug = slugify(p.model);
        slug = (mSlug && mSlug !== 'item') ? `${baseSlug}-${mSlug}` : `${baseSlug}-${String(p.id || i).slice(-6)}`;
        let n = 2;
        while (slugMap.has(slug)) { slug = `${baseSlug}-${n}`; n++; }
      }
      slugMap.set(slug, p);
      idToSlug.set(p.id, slug);
      if (p.brand) brandCounts.set(p.brand, (brandCounts.get(p.brand) || 0) + 1);
      if (p.category) catCounts.set(p.category, (catCounts.get(p.category) || 0) + 1);
      if (p.status === 'Out of Stock') outStockCount++;
      else inStockCount++;
      if (p.pdf) pdfCount++;
      if (p.featured && featured.length < 12) featured.push(p);
      haystack[i] = `${p.name || ''} ${p.brand || ''} ${p.model || ''} ${p.category || ''}`.toLowerCase();
    }

    state.index = { brandCounts, catCounts, inStockCount, outStockCount, pdfCount, searchHaystack: haystack, idMap, slugMap, idToSlug, catSlugMap, brandSlugMap, featured };
    if (state.pendingDeepLink) {
      const link = state.pendingDeepLink;
      state.pendingDeepLink = null;
      setTimeout(() => applyDeepLink(link), 0);
    }
  }

  /* ---------------- Async Catalog Loader (IndexedDB -> fetch data/products.json) ---------------- */
  async function loadProductsCatalog(forceFetch = false) {
    if (state.productsLoading) return;
    state.productsLoading = true;
    state.loadError = '';
    renderLoadingStates();

    try {
      // 1) Try IndexedDB cache first (timeout-guarded so mobile WebViews never hang!)
      if (!forceFetch) {
        const cached = await idbGet(IDB_CATALOG_STORE, IDB_PRODUCTS_KEY).catch(() => null);
        if (cached && cached.version === CATALOG_DATA_VERSION && Array.isArray(cached.products) && cached.products.length > 0) {
          state.catalog.products = cached.products;
          state.productsLoaded = true;
          state.productsLoading = false;
          rebuildIndex();
          refreshActiveViews();
          return;
        }
      }

      // 2) Instant embedded JSON block (zero 404s on GitHub Pages / single-file upload / file://!)
      const embeddedEl = document.getElementById('ikonix-embedded-catalog');
      if (embeddedEl && embeddedEl.textContent && embeddedEl.textContent.trim().length > 2) {
        const data = safeJsonParse(embeddedEl.textContent);
        const rawProducts = Array.isArray(data) ? data : (Array.isArray(data.products) ? data.products : []);
        if (rawProducts.length > 0) {
          state.catalog.products = rawProducts.map((item, idx) => (item && (item.productName || item.brandName || item._id) && !item.name) ? normalizeImportedProduct(item, idx) : item);
          if (!localStorage.getItem(META_STORAGE_KEY)) {
            if (data.settings) state.catalog.settings = { ...DEFAULT_SETTINGS, ...data.settings };
            if (Array.isArray(data.categories) && data.categories.length) state.catalog.categories = data.categories;
            if (Array.isArray(data.brands) && data.brands.length) state.catalog.brands = data.brands;
            saveMeta();
            applySiteSettings();
          }
          state.productsLoaded = true;
          state.productsLoading = false;
          rebuildIndex();
          saveProductsAsync(true);
          refreshActiveViews();
          return;
        }
      }

      // 3) Fallback: Fetch asynchronously from ./data/products.json with 15s timeout
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const fetchTimer = controller ? setTimeout(() => controller.abort(), 15000) : null;
      let resp;
      try {
        resp = await fetch('./data/products.json', { cache: 'default', signal: controller ? controller.signal : undefined });
      } finally {
        if (fetchTimer) clearTimeout(fetchTimer);
      }
      if (!resp.ok) throw new Error(`HTTP ${resp.status} while loading data/products.json`);
      const rawText = await resp.text();
      const data = safeJsonParse(rawText);
      const rawProducts = Array.isArray(data) ? data : (Array.isArray(data.products) ? data.products : []);
      const loadedProducts = rawProducts.map((item, idx) => (item && (item.productName || item.brandName || item._id) && !item.name) ? normalizeImportedProduct(item, idx) : item);
      state.catalog.products = loadedProducts;

      // Only seed categories/brands/settings if user hasn't customized meta yet
      if (!localStorage.getItem(META_STORAGE_KEY)) {
        if (data.settings) state.catalog.settings = { ...DEFAULT_SETTINGS, ...data.settings };
        if (Array.isArray(data.categories) && data.categories.length) state.catalog.categories = data.categories;
        if (Array.isArray(data.brands) && data.brands.length) state.catalog.brands = data.brands;
        saveMeta();
        applySiteSettings();
      }

      state.productsLoaded = true;
      state.productsLoading = false;
      rebuildIndex();
      saveProductsAsync(true);
      refreshActiveViews();
    } catch (err) {
      console.warn('Async catalog fetch note:', err);
      state.loadError = (window.location.protocol === 'file:')
        ? 'file-cors'
        : (err && err.message ? err.message : 'fetch-error');
      state.productsLoaded = false;
      state.productsLoading = false; // CRITICAL: clear BEFORE refreshActiveViews so spinner stops!
      refreshActiveViews();
    } finally {
      state.productsLoading = false;
    }
  }

  function renderLoadingStates() {
    const prodGrid = document.getElementById('products-grid');
    const pagBar = document.getElementById('products-pagination');
    const emptyBox = document.getElementById('products-empty');
    const sentinel = document.getElementById('products-scroll-sentinel');
    if (prodGrid && state.route === 'products' && !state.productsLoaded) {
      if (emptyBox) emptyBox.classList.add('hidden');
      if (pagBar) pagBar.classList.add('hidden');
      if (sentinel) sentinel.classList.add('hidden');
      prodGrid.innerHTML = `
        <div class="col-span-full flex flex-col items-center justify-center py-20 gap-3 text-center">
          <div class="ikonix-spinner"></div>
          <div class="font-heading text-base font-bold text-charcoal-900">Loading catalog...</div>
          <div class="text-xs text-zinc-500">Fetching 2,149 instruments &amp; caching locally</div>
        </div>
      `;
    }
    const adminBody = document.getElementById('admin-products-tbody');
    if (adminBody && state.route === 'admin' && !state.productsLoaded) {
      adminBody.innerHTML = `<tr><td colspan="5" class="py-12 text-center"><div class="flex flex-col items-center gap-2"><div class="ikonix-spinner"></div><span class="text-xs font-semibold text-zinc-500">Loading catalog...</span></div></td></tr>`;
    }
  }

  function renderFileCorsPrompt(containerEl) {
    const isFile = window.location.protocol === 'file:';
    const title = isFile
      ? 'Select <code class="text-brand-600">data/products.json</code> Once'
      : 'Could Not Load Product Catalog';
    const desc = isFile
      ? 'You opened this file directly via <code>file://</code>, where browsers block automatic JSON fetching for security. Select <strong>data/products.json</strong> once and all products will be cached locally!'
      : `Could not fetch <strong>data/products.json</strong> (${escapeHtml(state.loadError || 'network error')}). Make sure the <code>data/products.json</code> file is uploaded alongside <code>index.html</code>, or select it manually below.`;
    containerEl.innerHTML = `
      <div class="col-span-full max-w-lg mx-auto my-8 p-7 rounded-3xl bg-brand-50 border-2 border-dashed border-brand-300 text-center space-y-3">
        <div class="w-12 h-12 mx-auto rounded-2xl bg-white text-brand-600 flex items-center justify-center shadow-xs">
          <i data-lucide="folder-open" class="w-6 h-6"></i>
        </div>
        <h3 class="font-heading text-lg font-extrabold text-charcoal-900">${title}</h3>
        <p class="text-xs text-zinc-600 leading-relaxed">${desc}</p>
        <div class="flex flex-wrap items-center justify-center gap-2 pt-2">
          <label class="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold px-5 py-2.5 rounded-full cursor-pointer transition">
            <i data-lucide="upload" class="w-4 h-4"></i> Choose products.json
            <input id="inline-load-json-input" type="file" accept=".json,application/json" class="hidden" />
          </label>
          <button id="inline-retry-fetch-btn" type="button" class="px-4 py-2.5 rounded-full border border-zinc-300 bg-white text-xs font-bold text-charcoal-900 hover:border-brand-600 cursor-pointer">Retry Fetch</button>
        </div>
        <p class="text-[11px] text-zinc-500">When hosted on Netlify / Vercel / Live Server, it loads automatically with zero clicks.</p>
      </div>
    `;
    document.getElementById('inline-load-json-input')?.addEventListener('change', async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      try {
        const text = await f.text();
        const parsed = safeJsonParse(text);
        const rawItems = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.products) ? parsed.products : []);
        if (!rawItems.length) throw new Error('No products array found in JSON');
        const items = rawItems.map((item, idx) => (item && (item.productName || item.brandName || item._id) && !item.name) ? normalizeImportedProduct(item, idx) : item);
        state.catalog.products = items;
        state.productsLoaded = true;
        state.loadError = '';
        rebuildIndex();
        saveProductsAsync(true);
        showToast(`Loaded & cached ${items.length.toLocaleString()} products in IndexedDB!`);
        refreshActiveViews();
      } catch (err) {
        showToast(`Failed to load JSON: ${err.message}`, 'error');
      }
    });
    document.getElementById('inline-retry-fetch-btn')?.addEventListener('click', () => loadProductsCatalog(true));
    refreshIcons(containerEl);
  }

  /* ---------------- Media Resolver (Supports Embedded Assets + IndexedDB + External URLs) ---------------- */
  async function resolveMediaUrl(ref) {
    if (!ref) return getFallbackImage();
    const mapped = resolveAssetMap(ref);
    if (mapped && !ref.startsWith('idb:')) return mapped;
    if (!ref.startsWith('idb:')) return ref;
    if (state.mediaUrlCache.has(ref)) return state.mediaUrlCache.get(ref);
    try {
      const blob = await idbGet(IDB_MEDIA_STORE, ref.slice(4));
      if (blob) {
        const url = URL.createObjectURL(blob);
        state.mediaUrlCache.set(ref, url);
        return url;
      }
    } catch {}
    return getFallbackImage();
  }

  function getFastImgSrc(ref) {
    if (!ref) return getFallbackImage();
    if (ref.startsWith('idb:')) return state.mediaUrlCache.get(ref) || getFallbackImage();
    return resolveAssetMap(ref) || ref;
  }

  async function hydrateIdbImages(container) {
    const imgs = container.querySelectorAll('img[data-media-ref]');
    for (const img of imgs) {
      const ref = img.getAttribute('data-media-ref');
      if (ref && ref.startsWith('idb:')) {
        const url = await resolveMediaUrl(ref);
        if (url) img.src = url;
      }
    }
  }

  /* ---------------- Site Settings Application ---------------- */
  function applySiteSettings() {
    const s = getSiteSettings();
    document.querySelectorAll('[data-site-text]').forEach((el) => {
      const key = el.getAttribute('data-site-text');
      if (key && s[key] !== undefined) el.textContent = s[key];
    });
    document.querySelectorAll('[data-site-mailto]').forEach((el) => { el.href = `mailto:${s.email}`; });
    document.querySelectorAll('[data-site-tel]').forEach((el) => { el.href = `tel:${String(s.phone).replace(/\s+/g, '')}`; });
    document.querySelectorAll('[data-site-wa]').forEach((el) => { el.href = makeWhatsAppUrl(`Hello ${s.businessName}, I would like to enquire about your instruments.`); });
    document.querySelectorAll('[data-site-wa-fab]').forEach((el) => {
      el.href = makeWhatsAppUrl(`Hello ${s.businessName}, I would like to enquire about your instruments.`);
      el.title = `Chat on WhatsApp (${s.phone})`;
    });
    document.querySelectorAll('[data-site-instagram]').forEach((el) => {
      const handle = String(s.instagram || 'ikonixcalibration').replace(/^@/, '');
      el.href = `https://www.instagram.com/${handle}/`;
    });
    document.querySelectorAll('[data-site-maps-link]').forEach((el) => { if (s.mapsLink) el.href = s.mapsLink; });
    document.querySelectorAll('[data-site-maps-iframe]').forEach((el) => { if (s.mapsEmbed) el.src = s.mapsEmbed; });
    document.querySelectorAll('[data-site-hero-img]').forEach((el) => {
      const src = s.heroImage || 'images/hero-banner.jpg';
      el.src = getFastImgSrc(src);
      if (src.startsWith('idb:')) { el.setAttribute('data-media-ref', src); hydrateIdbImages(document); }
    });
    const yr = document.getElementById('current-year');
    if (yr) yr.textContent = String(new Date().getFullYear());
  }

  function toCleanPath(route) {
    const raw = String(route || '').replace(/^#\/?/, '').replace(/^\/+/, '').replace(/\/+$/, '');
    if (!raw || raw === 'home') return '/';
    return '/' + raw;
  }

  function setBrowserUrl(cleanPath, replace = false) {
    const normalized = toCleanPath(cleanPath);
    if (IS_FILE_PROTOCOL) {
      const hashTarget = normalized === '/' ? '#/home' : '#' + normalized;
      if (window.location.hash !== hashTarget) {
        if (replace) history.replaceState({ path: normalized }, '', hashTarget);
        else history.pushState({ path: normalized }, '', hashTarget);
      }
      return;
    }
    const current = (window.location.pathname || '/') + (window.location.search || '');
    if (current !== normalized) {
      try {
        if (replace) history.replaceState({ path: normalized }, '', normalized);
        else history.pushState({ path: normalized }, '', normalized);
      } catch {
        const hashTarget = normalized === '/' ? '#/home' : '#' + normalized;
        window.location.hash = hashTarget;
      }
    }
  }

  function getCurrentRouteParsed() {
    // 1) GitHub Pages 404.html fallback (?__p=/product-view/...)
    const qParams = new URLSearchParams(window.location.search || '');
    const __p = qParams.get('__p');
    if (__p) {
      const decoded = decodeURIComponent(__p);
      setBrowserUrl(decoded, true);
      return parseHashRoute(decoded);
    }
    // 2) Legacy query links (?slug=, ?product=, ?name=, ?id=, ?p=, ?q=)
    const qProd = qParams.get('slug') || qParams.get('product') || qParams.get('name') || qParams.get('id') || qParams.get('p') || '';
    if (qProd) return { type: 'product', slug: String(qProd).toLowerCase() };
    const qSearch = qParams.get('q') || qParams.get('search') || '';
    if (qSearch) return { type: 'search', query: qSearch };

    // 3) Legacy hash links (#/product-view/..., #products) -> auto-upgrade to Clean URL on http(s)!
    const rawHash = window.location.hash || '';
    if (rawHash && rawHash.length > 1) {
      const parsedHash = parseHashRoute(rawHash);
      if (!IS_FILE_PROTOCOL) {
        const cleanFromHash = toCleanPath(rawHash);
        setBrowserUrl(cleanFromHash, true);
      }
      return parsedHash;
    }

    // 4) True Clean Pathname (/products, /product-view/slug, /category/slug, /brand/slug, /)
    if (!IS_FILE_PROTOCOL) {
      const pName = (window.location.pathname || '/').replace(/\/+$/, '');
      if (pName && pName !== '/' && !/^\/(index|admin)\.html$/i.test(pName)) {
        return parseHashRoute(pName);
      }
      if (/^\/admin\.html$/i.test(pName)) {
        return { type: 'page', page: 'admin' };
      }
    }
    return { type: 'page', page: DEFAULT_START_ROUTE };
  }

  /* ---------------- Routing (History API Clean URLs + Legacy Hash/Query Compatibility) ---------------- */
  function loadEmbeddedCatalogSync() {
    const embeddedEl = document.getElementById('ikonix-embedded-catalog');
    if (!embeddedEl || !embeddedEl.textContent || embeddedEl.textContent.trim().length <= 2) return false;
    try {
      const data = safeJsonParse(embeddedEl.textContent);
      const rawProducts = Array.isArray(data) ? data : (Array.isArray(data.products) ? data.products : []);
      if (!rawProducts.length) return false;
      state.catalog.products = rawProducts.map((item, idx) => (item && (item.productName || item.brandName || item._id) && !item.name) ? normalizeImportedProduct(item, idx) : item);
      if (!localStorage.getItem(META_STORAGE_KEY)) {
        if (data.settings) state.catalog.settings = { ...DEFAULT_SETTINGS, ...data.settings };
        if (Array.isArray(data.categories) && data.categories.length) state.catalog.categories = data.categories;
        if (Array.isArray(data.brands) && data.brands.length) state.catalog.brands = data.brands;
      }
      state.productsLoaded = true;
      state.productsLoading = false;
      state.loadError = '';
      rebuildIndex();
      return true;
    } catch (e) {
      console.warn('Embedded catalog sync parse warning:', e);
      return false;
    }
  }

  function parseHashRoute(rawHash) {
    const cleaned = String(rawHash || '').replace(/^#\/?/, '').replace(/^\/+/, '').replace(/\/+$/, '');
    const lower = cleaned.toLowerCase();
    if (!cleaned || lower === 'home' || lower === 'index.html' || lower === 'index.php') {
      return { type: 'page', page: 'home' };
    }
    const qIdx = cleaned.indexOf('?');
    const pathOnly = qIdx >= 0 ? cleaned.slice(0, qIdx) : cleaned;
    const qs = qIdx >= 0 ? cleaned.slice(qIdx + 1) : '';
    const pathLower = pathOnly.toLowerCase();
    if (pathLower === 'products' && qs) {
      const sp = new URLSearchParams(qs);
      const qVal = sp.get('q') || sp.get('search') || '';
      if (qVal) return { type: 'search', query: qVal };
    }
    if (pathLower === 'product-view' || pathLower === 'product-view/index.php' || pathLower === 'product-view/index.html' || pathLower === 'products.php' || pathLower === 'products.html') {
      return { type: 'page', page: 'products' };
    }
    if (pathLower.startsWith('product-view/') || pathLower.startsWith('product/') || pathLower.startsWith('item/')) {
      const rest = pathOnly.replace(/^[^/]+\//, '');
      const slug = decodeURIComponent(rest).replace(/\/index\.(php|html)$/i, '').toLowerCase();
      if (!slug || slug === 'index.php' || slug === 'index.html') return { type: 'page', page: 'products' };
      return { type: 'product', slug };
    }
    if (pathLower.startsWith('category/')) {
      return { type: 'category', slug: decodeURIComponent(pathOnly.slice('category/'.length)).toLowerCase() };
    }
    if (pathLower.startsWith('brand/')) {
      return { type: 'brand', slug: decodeURIComponent(pathOnly.slice('brand/'.length)).toLowerCase() };
    }
    return { type: 'page', page: pathOnly };
  }

  function applyDeepLink(parsed) {
    if (!parsed) return;
    if (parsed.type === 'search') {
      clearAllFilters();
      state.filters.search = parsed.query;
      state.filters.sort = 'relevance';
      const sortSel = document.getElementById('sort-select'); if (sortSel) sortSel.value = 'relevance';
      ['catalog-search-input', 'global-search-input', 'mobile-search-input'].forEach((id) => {
        const el = document.getElementById(id); if (el) el.value = parsed.query;
      });
      navigate('products', { preserveFilters: true, skipHistory: true });
      return;
    }
    if (parsed.type === 'product') {
      const pExact = state.index.slugMap.get(parsed.slug) || state.index.idMap.get(parsed.slug);
      navigate('products', { preserveFilters: true, scroll: false, skipSeo: true, keepModal: true, replace: true });
      if (pExact) {
        openProductModal(pExact.id, { updateHash: false });
      } else if (!state.productsLoaded) {
        state.pendingDeepLink = parsed;
      } else {
        // Smart fuzzy matcher for legacy Google-indexed URLs (e.g. /product-view/testo-270-cooking-oil-tester)
        const slugTokens = parsed.slug.split('-').filter((t) => t.length >= 2);
        let bestProd = null;
        let bestScore = 0;
        const prods = state.catalog.products;
        for (let i = 0; i < prods.length; i++) {
          const cand = prods[i];
          const text = `${cand.brand || ''} ${cand.model || ''} ${cand.name || ''} ${cand.description || ''}`.toLowerCase();
          let matched = 0;
          let score = 0;
          for (let t = 0; t < slugTokens.length; t++) {
            const tok = slugTokens[t];
            if (text.includes(tok)) {
              matched++;
              score += /\d/.test(tok) ? 120 : 40;
              if ((cand.model || '').toLowerCase().includes(tok)) score += 100;
              if ((cand.name || '').toLowerCase().includes(tok)) score += 60;
            }
          }
          if (matched >= 2 && score > bestScore) {
            bestScore = score;
            bestProd = cand;
          }
        }
        if (bestProd && bestScore >= 200) {
          openProductModal(bestProd.id, { updateHash: true });
        } else {
          const kw = slugTokens.slice(0, 3).join(' ');
          clearAllFilters();
          state.filters.search = kw;
          state.filters.sort = 'relevance';
          const cs = document.getElementById('catalog-search-input'); if (cs) cs.value = kw;
          renderFilterSidebars();
          renderProductsView();
        }
      }
      return;
    }
    if (parsed.type === 'category') {
      const seoRec = getCategorySeoRecord(parsed.slug);
      const catName = seoRec?.categoryName ||
        state.index.catSlugMap.get(parsed.slug) ||
        (state.catalog.categories.find((c) => slugify(c.name) === parsed.slug)?.name);
      clearAllFilters();
      if (catName) state.filters.categories.add(catName);
      navigate('products', { preserveFilters: true, skipSeo: true });
      const activeSeo = (catName && (getCategorySeoRecord(catName) || buildFallbackCategorySeo(catName))) || seoRec;
      if (activeSeo) {
        updateSeoMeta({
          title: activeSeo.seoTitle,
          description: activeSeo.metaDescription,
          canonicalUrl: activeSeo.canonicalUrl || `${SITE_BASE_URL}/category/${parsed.slug}`,
          image: activeSeo.ogImage,
          robots: activeSeo.metaRobots || 'index, follow',
          ogTitle: activeSeo.ogTitle || activeSeo.seoTitle,
          ogDescription: activeSeo.ogDescription || activeSeo.metaDescription
        });
        updateBreadcrumbJsonLd([
          { name: 'Home', url: `${SITE_BASE_URL}/` },
          { name: 'Products', url: `${SITE_BASE_URL}/products` },
          { name: activeSeo.breadcrumbLabel || catName || 'Category', url: activeSeo.canonicalUrl || `${SITE_BASE_URL}/category/${parsed.slug}` }
        ]);
        setBrowserUrl(`/category/${activeSeo.urlSlug || parsed.slug}`, true);
      } else {
        setBrowserUrl(`/category/${parsed.slug}`, true);
      }
      return;
    }
    if (parsed.type === 'brand') {
      const brandName = state.index.brandSlugMap.get(parsed.slug) ||
        (state.catalog.brands.find((b) => slugify(b.name) === parsed.slug)?.name);
      clearAllFilters();
      if (brandName) state.filters.brands.add(brandName);
      navigate('products', { preserveFilters: true, skipSeo: true, skipHistory: true });
      updateSeoMeta({
        title: `${brandName || 'Brands'} Instruments in Qatar | Authorized Supply - IKONIX Calibration`,
        description: `Genuine ${brandName || 'industrial test'} test, measurement & calibration instruments supplied in Doha, Al Wakrah and across Qatar in QAR.`,
        canonicalUrl: `${SITE_BASE_URL}/brand/${parsed.slug}`
      });
      setBrowserUrl(`/brand/${parsed.slug}`, true);
    }
  }

  function navigate(route, opts = {}) {
    const valid = ['home', 'products', 'categories', 'brands', 'blog', 'about', 'contact', 'admin'];
    const raw = String(route || '').replace(/^#\/?/, '').split('?')[0];
    if (raw.startsWith('product-view/') || raw.startsWith('category/') || raw.startsWith('brand/')) {
      applyDeepLink(parseHashRoute(raw));
      return;
    }
    let target = valid.includes(raw) ? raw : 'home';
    if (target === 'admin' && !state.isAdmin) {
      openLoginModal();
      return;
    }
    state.route = target;
    const newPath = target === 'home' ? '/' : `/${target}`;
    if (!opts.keepHash && !opts.skipHistory) {
      setBrowserUrl(newPath, !!opts.replace);
    }
    if (target !== 'admin') state.previousRoutePath = newPath;

    // Always close any open product/video modal when navigating to a full page (e.g. Back / Home!)
    if (!opts.keepModal) {
      const pm = document.getElementById('product-modal');
      if (pm && !pm.classList.contains('hidden')) {
        pm.classList.remove('open');
        pm.classList.add('hidden');
        document.body.style.overflow = '';
        state.activeModalProductId = null;
        clearProductJsonLd();
      }
      const vm = document.getElementById('video-modal');
      if (vm && !vm.classList.contains('hidden')) {
        const ifr = document.getElementById('video-modal-iframe'); if (ifr) ifr.src = '';
        vm.classList.remove('open'); vm.classList.add('hidden'); document.body.style.overflow = '';
      }
    }

    document.querySelectorAll('.spa-view').forEach((v) => v.classList.remove('active'));
    const activeView = document.getElementById(`view-${target}`);
    if (activeView) activeView.classList.add('active');

    document.querySelectorAll('.nav-link').forEach((a) => {
      a.classList.toggle('active', a.getAttribute('data-route') === target);
    });

    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) mobileMenu.classList.add('hidden');

    if (!opts.preserveFilters && target === 'products' && opts.resetPage !== false) {
      state.productsPage = 1;
      state.productsExtraLoaded = 0;
    }
    if (target !== 'products' && state.autoScrollActive) {
      setAutoScroll(false);
    }

    if (!opts.skipSeo) {
      const seoTitles = {
        home: 'IKONIX Calibration Qatar | Calibration & Test Instruments',
        products: 'All Products (2,149+ Instruments) | IKONIX Calibration Qatar',
        categories: '56 Instrument Categories | IKONIX Calibration Qatar',
        brands: '33 Partner Brands | IKONIX Calibration Qatar',
        blog: 'Technical Guides & Insights | IKONIX Calibration Qatar',
        about: 'About Us | IKONIX Calibration Qatar',
        contact: 'Contact Us — Al Wakrah, Qatar | IKONIX Calibration Qatar',
        admin: 'Admin CMS - IKONIX Calibration Qatar'
      };
      updateSeoMeta({
        title: seoTitles[target],
        canonicalUrl: target === 'home' ? `${SITE_BASE_URL}/` : `${SITE_BASE_URL}/${target}`,
        robots: target === 'admin' ? 'noindex, nofollow' : 'index, follow'
      });
      if (target !== 'products') clearBreadcrumbJsonLd();
    }

    refreshActiveViews();
    if (typeof updateCopilotFabVisibility === 'function') updateCopilotFabVisibility();
    if (opts.scroll !== false) window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function refreshActiveViews() {
    renderFooterCategories();
    if (state.route === 'home') renderHomeView();
    else if (state.route === 'products') {
      renderFilterSidebars();
      renderProductsView();
    } else if (state.route === 'categories') renderCategoriesView();
    else if (state.route === 'brands') renderBrandsView();
    else if (state.route === 'admin' && state.isAdmin) renderAdminView();
    updateAdminNavButton();
  }

  /* ---------------- Promo Carousel (8 Official Banners) ---------------- */
  function initPromoCarousel() {
    const track = document.getElementById('promo-slides-track');
    const dots = document.getElementById('promo-dots');
    const wrap = document.getElementById('home-promo-carousel');
    const counter = document.getElementById('promo-counter');
    const progBar = document.getElementById('promo-progress-bar');
    if (!track || !dots || !wrap) return;

    const total = PROMO_BANNERS.length;
    const INTERVAL_MS = 3500;
    let isHovered = false;
    let pointerStartX = null;
    let pointerDeltaX = 0;
    let didDrag = false;

    track.innerHTML = PROMO_BANNERS.map((b, i) => `
      <button type="button" data-promo-brand="${escapeHtml(b.brand)}" class="promo-slide-item cursor-pointer text-left shrink-0" aria-label="${escapeHtml(b.alt)}">
        <img src="${escapeHtml(resolveAssetMap(b.image))}" alt="${escapeHtml(b.alt)}" loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async" draggable="false" class="w-full h-auto object-contain block" />
      </button>
    `).join('');

    dots.innerHTML = PROMO_BANNERS.map((_, i) => `
      <button type="button" data-promo-dot="${i}" class="h-2 rounded-full transition-all duration-300 cursor-pointer ${i === 0 ? 'w-6 bg-brand-600' : 'w-2 bg-white/60 hover:bg-white'}" aria-label="Go to banner ${i + 1}"></button>
    `).join('');

    const restartProgress = () => {
      if (!progBar) return;
      progBar.classList.remove('running');
      progBar.style.animationPlayState = isHovered ? 'paused' : 'running';
      // Force reflow so bar restarts cleanly at 0% on every slide change
      void progBar.offsetWidth;
      if (!isHovered) progBar.classList.add('running');
    };

    const setSlide = (idx, animate = true) => {
      state.promoIndex = (idx + total) % total;
      track.classList.toggle('dragging', !animate);
      track.style.transform = `translate3d(-${state.promoIndex * 100}%, 0, 0)`;
      if (counter) counter.textContent = `${state.promoIndex + 1} / ${total}`;
      dots.querySelectorAll('[data-promo-dot]').forEach((d, i) => {
        d.className = `h-2 rounded-full transition-all duration-300 cursor-pointer ${i === state.promoIndex ? 'w-6 bg-brand-600' : 'w-2 bg-white/60 hover:bg-white'}`;
      });
      restartProgress();
    };

    const startAuto = () => {
      clearInterval(state.promoTimer);
      restartProgress();
      state.promoTimer = setInterval(() => {
        if (state.route === 'home' && !document.hidden && !isHovered && pointerStartX === null) {
          setSlide(state.promoIndex + 1);
        }
      }, INTERVAL_MS);
    };

    const stopAuto = () => {
      clearInterval(state.promoTimer);
      if (progBar) progBar.style.animationPlayState = 'paused';
    };

    document.getElementById('promo-prev-btn')?.addEventListener('click', () => { setSlide(state.promoIndex - 1); startAuto(); });
    document.getElementById('promo-next-btn')?.addEventListener('click', () => { setSlide(state.promoIndex + 1); startAuto(); });

    dots.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-promo-dot]');
      if (!btn) return;
      setSlide(Number(btn.getAttribute('data-promo-dot')));
      startAuto();
    });

    // Pointer drag / touch swipe support (mobile + desktop)
    track.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      pointerStartX = e.clientX;
      pointerDeltaX = 0;
      didDrag = false;
      track.classList.add('dragging');
      stopAuto();
    });

    window.addEventListener('pointermove', (e) => {
      if (pointerStartX === null) return;
      pointerDeltaX = e.clientX - pointerStartX;
      if (Math.abs(pointerDeltaX) > 10) didDrag = true;
      const pct = (pointerDeltaX / (wrap.clientWidth || 1)) * 100;
      track.style.transform = `translate3d(calc(-${state.promoIndex * 100}% + ${pct}%), 0, 0)`;
    });

    const endDrag = () => {
      if (pointerStartX === null) return;
      const threshold = Math.min(80, (wrap.clientWidth || 300) * 0.16);
      const move = pointerDeltaX;
      pointerStartX = null;
      pointerDeltaX = 0;
      track.classList.remove('dragging');
      if (move < -threshold) setSlide(state.promoIndex + 1);
      else if (move > threshold) setSlide(state.promoIndex - 1);
      else setSlide(state.promoIndex);
      startAuto();
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    track.addEventListener('click', (e) => {
      if (didDrag) { e.preventDefault(); e.stopPropagation(); didDrag = false; return; }
      const slide = e.target.closest('[data-promo-brand]');
      if (!slide) return;
      const brand = slide.getAttribute('data-promo-brand');
      clearAllFilters();
      if (brand) state.filters.brands.add(brand);
      navigate('products', { preserveFilters: true });
    });

    wrap.addEventListener('mouseenter', () => { isHovered = true; stopAuto(); });
    wrap.addEventListener('mouseleave', () => { isHovered = false; startAuto(); });

    setSlide(0, false);
    startAuto();
  }

  /* ---------------- Brand Logo Markup ---------------- */
  function brandLogoHtml(b, heightClass = 'h-12') {
    const logoSrc = b.logo ? getFastImgSrc(b.logo) : '';
    const refAttr = b.logo && b.logo.startsWith('idb:') ? `data-media-ref="${escapeHtml(b.logo)}"` : '';
    if (logoSrc) {
      return `<img src="${escapeHtml(logoSrc)}" ${refAttr} alt="${escapeHtml(b.name)} calibration and test instruments logo in Qatar" loading="lazy" decoding="async" class="${heightClass} max-w-[140px] w-auto object-contain mx-auto" />`;
    }
    return `<span class="font-heading font-extrabold text-sm text-charcoal-900 tracking-tight">${escapeHtml(b.name)}</span>`;
  }

  /* ---------------- Home View ---------------- */
  function renderHomeView() {
    const catGrid = document.getElementById('home-categories-grid');
    if (catGrid) {
      const featuredCats = state.catalog.categories.filter((c) => c.featured).slice(0, 4);
      const list = featuredCats.length ? featuredCats : state.catalog.categories.slice(0, 4);
      catGrid.innerHTML = list.map((c) => {
        const count = state.index.catCounts.get(c.name) || 0;
        const imgSrc = getFastImgSrc(c.image);
        return `
          <button type="button" data-home-cat="${escapeHtml(c.name)}" class="cat-card group text-left bg-white border-2 border-brand-600/80 hover:border-brand-600 rounded-xl sm:rounded-2xl p-3 sm:p-5 flex flex-col items-center text-center cursor-pointer min-w-0">
            <div class="w-full h-24 sm:h-36 bg-zinc-50 rounded-lg sm:rounded-xl flex items-center justify-center p-2 sm:p-3 overflow-hidden mb-2.5 sm:mb-4">
              <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(c.name)} in Qatar - IKONIX Calibration" loading="lazy" decoding="async" class="max-h-20 sm:max-h-28 w-auto object-contain group-hover:scale-105 transition-transform duration-200" />
            </div>
            <h3 class="font-heading text-xs sm:text-base font-extrabold text-charcoal-900 line-clamp-2 leading-snug">${escapeHtml(c.name)}</h3>
            <p class="text-[10px] sm:text-xs text-zinc-500 mt-0.5 sm:mt-1">${state.productsLoaded ? `${count} Model${count === 1 ? '' : 's'}` : 'Explore range'}</p>
            <span class="mt-2 sm:mt-3 inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-brand-600 group-hover:underline">Shop Now &rarr;</span>
          </button>
        `;
      }).join('');
      hydrateIdbImages(catGrid);
    }

    const brandsGrid = document.getElementById('home-brands-grid');
    if (brandsGrid) {
      const totalLabel = document.getElementById('home-brands-total-label');
      if (totalLabel) totalLabel.textContent = String(state.catalog.brands.length);
      brandsGrid.innerHTML = state.catalog.brands.length === 0 ? '<div class="col-span-full py-10 text-center text-sm text-zinc-400 border border-dashed border-zinc-200 rounded-2xl">No brands added yet. Add brands from the Admin Dashboard.</div>' : state.catalog.brands.map((b) => `
        <button type="button" data-home-brand="${escapeHtml(b.name)}" class="brand-card bg-white border border-zinc-200 rounded-2xl p-4 h-24 flex items-center justify-center cursor-pointer" title="${escapeHtml(b.name)}">
          ${brandLogoHtml(b, 'h-12')}
        </button>
      `).join('');
      hydrateIdbImages(brandsGrid);
    }
  }

  /* ---------------- Footer Categories ---------------- */
  function renderFooterCategories() {
    const ul = document.getElementById('footer-categories-list');
    if (!ul) return;
    const topCats = state.catalog.categories.slice(0, 8);
    ul.innerHTML = topCats.map((c) => `
      <li><a href="/products" data-footer-cat="${escapeHtml(c.name)}" class="hover:text-brand-600 transition">${escapeHtml(c.name)}</a></li>
    `).join('');
  }

  /* ---------------- Products Filter Sidebar (Reads O(1) from precomputed index!) ---------------- */
  function renderFilterSidebars() {
    const catBox = document.getElementById('filter-categories-list');
    if (catBox) {
      const sortedCats = [...state.catalog.categories].sort((a, b) => a.name.localeCompare(b.name));
      catBox.innerHTML = sortedCats.map((c) => {
        const cnt = state.index.catCounts.get(c.name) || 0;
        const checked = state.filters.categories.has(c.name) ? 'checked' : '';
        return `
          <label class="filter-item-row flex items-center justify-between gap-2 text-[13px] text-charcoal-900 cursor-pointer select-none">
            <span class="flex items-center gap-2.5 min-w-0">
              <input type="checkbox" value="${escapeHtml(c.name)}" class="filter-checkbox filter-cat-cb" ${checked} />
              <span class="truncate" title="${escapeHtml(c.name)}">${escapeHtml(c.name)}</span>
            </span>
            <span class="text-xs text-slate-400 font-medium shrink-0">(${cnt})</span>
          </label>
        `;
      }).join('');
    }

    const brandBox = document.getElementById('filter-brands-list');
    if (brandBox) {
      const sortedBrands = [...state.catalog.brands].sort((a, b) => a.name.localeCompare(b.name));
      brandBox.innerHTML = sortedBrands.map((b) => {
        const cnt = state.index.brandCounts.get(b.name) || 0;
        const checked = state.filters.brands.has(b.name) ? 'checked' : '';
        return `
          <label class="filter-item-row flex items-center justify-between gap-2 text-[13px] text-charcoal-900 cursor-pointer select-none">
            <span class="flex items-center gap-2.5 min-w-0">
              <input type="checkbox" value="${escapeHtml(b.name)}" class="filter-checkbox filter-brand-cb" ${checked} />
              <span class="truncate" title="${escapeHtml(b.name)}">${escapeHtml(b.name)}</span>
            </span>
            <span class="text-xs text-slate-400 font-medium shrink-0">(${cnt})</span>
          </label>
        `;
      }).join('');
    }

    const inEl = document.getElementById('avail-in-stock-count');
    const outEl = document.getElementById('avail-out-of-stock-count');
    if (inEl) inEl.textContent = `(${state.index.inStockCount})`;
    if (outEl) outEl.textContent = `(${state.index.outStockCount})`;

    document.querySelectorAll('.filter-avail-cb').forEach((cb) => {
      cb.checked = cb.value === state.filters.availability;
    });
    document.querySelectorAll('.filter-price-cb').forEach((cb) => {
      cb.checked = state.filters.prices.has(cb.value);
    });
  }

  function matchesPriceRange(price, rangesSet) {
    if (!rangesSet.size) return true;
    const n = Number(price) || 0;
    if (n <= 0) return false;
    for (const r of rangesSet) {
      if (r === '0-500' && n < 500) return true;
      if (r === '500-1000' && n >= 500 && n <= 1000) return true;
      if (r === '1000-2000' && n > 1000 && n <= 2000) return true;
      if (r === '2000-5000' && n > 2000 && n <= 5000) return true;
      if (r === '5000+' && n > 5000) return true;
    }
    return false;
  }

  function scoreProductSearch(p, q, tokens) {
    const model = (p.model || '').toLowerCase();
    const name  = (p.name || '').toLowerCase();
    const cat   = (p.category || '').toLowerCase();
    const brand = (p.brand || '').toLowerCase();
    let score = 0;

    // 1) Exact / prefix matches jump straight to #1!
    if (model && model === q) score += 1200;
    else if (model && model.startsWith(q)) score += 850;
    if (name === q) score += 800;
    else if (name.startsWith(q)) score += 650;
    if (cat === q) score += 600;
    if (brand === q) score += 550;

    // 2) Full-phrase containment bonuses (earlier in text ranks higher)
    const mIdx = model.indexOf(q);
    if (mIdx >= 0) score += 450 - Math.min(80, mIdx * 4);
    const nIdx = name.indexOf(q);
    if (nIdx >= 0) score += 380 - Math.min(100, nIdx * 2);
    const cIdx = cat.indexOf(q);
    if (cIdx >= 0) score += 300 - Math.min(60, cIdx * 2);
    if (brand.startsWith(q)) score += 260;
    else if (brand.includes(q)) score += 200;

    // 3) Multi-word token matching ("fluke clamp", "testo 310", etc.)
    if (tokens.length > 1) {
      let matchedAll = true;
      for (let t = 0; t < tokens.length; t++) {
        const tok = tokens[t];
        const inM = model.includes(tok);
        const inN = name.includes(tok);
        const inC = cat.includes(tok);
        const inB = brand.includes(tok);
        if (!inM && !inN && !inC && !inB) { matchedAll = false; break; }
        if (inM) score += 90;
        if (inN) score += 70;
        if (inC) score += 55;
        if (inB) score += 45;
      }
      if (matchedAll) score += 220;
    }

    // 4) Slightly penalize generic accessories when user searches a specific instrument type
    if (score > 0 && cat === 'accessories' && !q.includes('accessor') && !q.includes('hose') && !q.includes('cable') && !q.includes('probe') && !q.includes('adapter') && model !== q) {
      score -= 120;
    }
    return score;
  }

  function getFilteredProducts() {
    const prods = state.catalog.products;
    const hay = state.index.searchHaystack;
    const cats = state.filters.categories;
    const brands = state.filters.brands;
    const prices = state.filters.prices;
    const avail = state.filters.availability;
    const q = state.filters.search.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    const out = [];
    const scores = q ? new Map() : null;

    for (let i = 0; i < prods.length; i++) {
      const p = prods[i];
      if (cats.size && !cats.has(p.category)) continue;
      if (brands.size && !brands.has(p.brand)) continue;
      if (avail === 'in-stock' && p.status === 'Out of Stock') continue;
      if (avail === 'out-of-stock' && p.status !== 'Out of Stock') continue;
      if (prices.size && !matchesPriceRange(p.price, prices)) continue;
      if (q) {
        const h = hay[i] || '';
        let ok = h.includes(q);
        if (!ok && tokens.length > 1) {
          ok = true;
          for (let t = 0; t < tokens.length; t++) {
            if (!h.includes(tokens[t])) { ok = false; break; }
          }
        }
        if (!ok) continue;
        scores.set(p, scoreProductSearch(p, q, tokens));
      }
      out.push(p);
    }

    const sort = state.filters.sort;
    if (q && (sort === 'relevance' || sort === 'name-asc')) {
      out.sort((a, b) => {
        const diff = (scores.get(b) || 0) - (scores.get(a) || 0);
        if (diff !== 0) return diff;
        return (a.name || '').localeCompare(b.name || '');
      });
    } else if (sort === 'name-asc' || sort === 'relevance') {
      out.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    } else if (sort === 'newest') {
      out.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    } else if (sort === 'price-asc') {
      out.sort((a, b) => (Number(a.price) || 999999999) - (Number(b.price) || 999999999));
    } else if (sort === 'price-desc') {
      out.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
    }

    return out;
  }

  function buildPaginationPages(current, total) {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const pages = [1];
    if (current > 3) pages.push('...');
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (current < total - 2) pages.push('...');
    pages.push(total);
    return pages;
  }

  function renderProductCardHtml(p) {
    const imgSrc = getFastImgSrc(p.image);
    const refAttr = p.image && p.image.startsWith('idb:') ? `data-media-ref="${escapeHtml(p.image)}"` : '';
    const priceLabel = formatPriceAED(p.price);
    const priceCls = hasValidPrice(p.price) ? 'text-brand-600 font-extrabold text-sm' : 'text-zinc-600 font-semibold text-xs';
    const status = p.status || 'In Stock';
    return `
      <article data-view-product="${escapeHtml(p.id)}" role="button" tabindex="0" aria-label="View details for ${escapeHtml(p.name)}" class="product-card bg-white border border-zinc-200 rounded-xl sm:rounded-2xl p-2.5 sm:p-3.5 flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500 min-w-0">
        <div class="relative w-full h-28 sm:h-40 bg-zinc-50 rounded-lg sm:rounded-xl flex items-center justify-center p-2 sm:p-2.5 overflow-hidden mb-2 sm:mb-3">
          <img src="${escapeHtml(imgSrc)}" ${refAttr} alt="${escapeHtml(p.brand)} ${escapeHtml(p.name)} in Qatar" loading="lazy" decoding="async" width="180" height="160" class="max-h-24 sm:max-h-32 w-auto object-contain" />
          ${p.pdf ? `<span class="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[8px] sm:text-[9px] font-bold">PDF</span>` : ''}
        </div>
        <div class="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-brand-600 truncate">${escapeHtml(p.brand)}</div>
        <h3 class="font-heading text-[11px] sm:text-[13px] font-bold text-charcoal-900 mt-0.5 sm:mt-1 line-clamp-2 min-h-[2rem] sm:min-h-[2.4rem] leading-snug">${escapeHtml(p.name)}</h3>
        <div class="text-[10px] sm:text-[11px] font-mono text-zinc-500 mt-0.5 sm:mt-1 truncate">${escapeHtml(p.model || '-')}</div>
        <div class="mt-1.5 sm:mt-2 flex flex-wrap items-center justify-between gap-1 sm:gap-2">
          <span class="${priceCls} truncate">${escapeHtml(priceLabel)}</span>
          <span class="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-bold text-zinc-600 shrink-0">
            <span class="w-1.5 h-1.5 rounded-full ${statusDotColor(status)}"></span>${escapeHtml(status)}
          </span>
        </div>
        <button type="button" data-view-product="${escapeHtml(p.id)}" class="mt-2 sm:mt-3 w-full py-1.5 sm:py-2 rounded-full border-2 border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white text-[11px] sm:text-xs font-bold transition cursor-pointer">
          View Details
        </button>
      </article>
    `;
  }

  function updateProductsPaginationBar(total, startIdx, endIdx, perPage, totalPages) {
    const pagBar = document.getElementById('products-pagination');
    const sentinel = document.getElementById('products-scroll-sentinel');
    const showEl = document.getElementById('products-showing-count');
    if (showEl) showEl.textContent = total === 0 ? '0' : `${startIdx + 1}–${endIdx}`;

    const remaining = Math.max(0, total - endIdx);
    if (sentinel) {
      sentinel.classList.toggle('hidden', remaining <= 0 || state.route !== 'products');
      const statusTxt = document.getElementById('products-scroll-status');
      if (statusTxt && remaining > 0) statusTxt.textContent = `Auto-loading next ${Math.min(perPage, remaining)} of ${remaining.toLocaleString()} products...`;
    }

    if (!pagBar) return;
    if (total <= perPage && endIdx >= total) {
      pagBar.classList.add('hidden');
      return;
    }
    pagBar.classList.remove('hidden');
    const pageNums = buildPaginationPages(state.productsPage, totalPages);
    pagBar.innerHTML = `
      ${remaining > 0 ? `
        <button id="products-load-more-btn" type="button" class="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-sm transition cursor-pointer">
          Load More (+${Math.min(perPage, remaining)} of ${remaining.toLocaleString()} left)
        </button>
      ` : `<div class="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-1.5 rounded-full">All ${total.toLocaleString()} matching products loaded</div>`}
      <div class="flex flex-wrap items-center justify-center gap-1.5">
        <button type="button" data-prod-page="${state.productsPage - 1}" ${state.productsPage <= 1 ? 'disabled' : ''} class="w-9 h-9 rounded-lg border border-zinc-200 bg-white text-sm font-bold text-zinc-600 hover:border-brand-600 hover:text-brand-600 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer">‹</button>
        ${pageNums.map((n) => n === '...' ? `<span class="px-2 text-zinc-400">…</span>` : `
          <button type="button" data-prod-page="${n}" class="h-9 min-w-9 px-2.5 rounded-lg text-xs font-bold transition cursor-pointer ${n === state.productsPage ? 'bg-brand-600 text-white shadow-xs' : 'border border-zinc-200 bg-white text-charcoal-900 hover:border-brand-600'}">${n}</button>
        `).join('')}
        <button type="button" data-prod-page="${state.productsPage + 1}" ${state.productsPage >= totalPages ? 'disabled' : ''} class="w-9 h-9 rounded-lg border border-zinc-200 bg-white text-sm font-bold text-zinc-600 hover:border-brand-600 hover:text-brand-600 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer">›</button>
      </div>
    `;
  }

  function appendNextProductsBatch() {
    if (state.isAppendingBatch || state.route !== 'products' || !state.productsLoaded) return false;
    const grid = document.getElementById('products-grid');
    if (!grid) return false;
    const filtered = state.lastFilteredProducts;
    const total = filtered.length;
    if (state.lastEndIdx >= total) return false;

    state.isAppendingBatch = true;
    const perPage = state.productsPerPage;
    const nextEnd = Math.min(total, state.lastEndIdx + perPage);
    const nextSlice = filtered.slice(state.lastEndIdx, nextEnd);
    grid.insertAdjacentHTML('beforeend', nextSlice.map(renderProductCardHtml).join(''));
    hydrateIdbImages(grid);
    state.productsExtraLoaded += nextSlice.length;
    state.lastEndIdx = nextEnd;
    const totalPages = Math.max(1, Math.ceil(total / perPage));
    updateProductsPaginationBar(total, state.lastStartIdx, state.lastEndIdx, perPage, totalPages);
    state.isAppendingBatch = false;
    return true;
  }

  function setAutoScroll(active) {
    state.autoScrollActive = !!active;
    state.autoScrollPausedByHover = false;
    state.autoScrollLastTs = 0;
    state.autoScrollSubPx = 0;
    if (state.autoScrollRaf) {
      cancelAnimationFrame(state.autoScrollRaf);
      state.autoScrollRaf = null;
    }
    const btn = document.getElementById('products-auto-scroll-btn');
    const lbl = document.getElementById('products-auto-scroll-label');
    if (btn) {
      btn.classList.toggle('bg-brand-600', state.autoScrollActive);
      btn.classList.toggle('text-white', state.autoScrollActive);
      btn.classList.toggle('text-brand-600', !state.autoScrollActive);
      const icon = btn.querySelector('i, svg');
      if (icon) icon.setAttribute('data-lucide', state.autoScrollActive ? 'pause' : 'play');
      refreshIcons(btn);
    }
    if (lbl) lbl.textContent = state.autoScrollActive ? 'Pause Scroll' : 'Auto Scroll';

    if (!state.autoScrollActive) return;

    const SPEED_PX_PER_SEC = 58;
    const step = (ts) => {
      if (!state.autoScrollActive) return;
      if (state.route !== 'products') { setAutoScroll(false); return; }
      if (!state.autoScrollLastTs) state.autoScrollLastTs = ts;
      const dt = Math.min(80, ts - state.autoScrollLastTs);
      state.autoScrollLastTs = ts;

      const modalOpen = !document.getElementById('product-modal')?.classList.contains('hidden');
      if (!document.hidden && !state.autoScrollPausedByHover && !modalOpen) {
        state.autoScrollSubPx += (SPEED_PX_PER_SEC * dt) / 1000;
        const move = Math.floor(state.autoScrollSubPx);
        if (move >= 1) {
          state.autoScrollSubPx -= move;
          window.scrollBy(0, move);
        }
        const distToBottom = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
        if (distToBottom < 500) {
          const appended = appendNextProductsBatch();
          if (!appended && distToBottom <= 8) {
            setAutoScroll(false);
            showToast('Reached the end of the product list');
            return;
          }
        }
      }
      state.autoScrollRaf = requestAnimationFrame(step);
    };
    state.autoScrollRaf = requestAnimationFrame(step);
  }

  function initProductsInfiniteScroll() {
    const sentinel = document.getElementById('products-scroll-sentinel');
    const grid = document.getElementById('products-grid');
    if (sentinel && 'IntersectionObserver' in window) {
      if (state.scrollObserver) state.scrollObserver.disconnect();
      state.scrollObserver = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          appendNextProductsBatch();
        }
      }, { root: null, rootMargin: '420px 0px', threshold: 0.01 });
      state.scrollObserver.observe(sentinel);
    }
    if (grid) {
      grid.addEventListener('mouseenter', () => { if (state.autoScrollActive) state.autoScrollPausedByHover = true; });
      grid.addEventListener('mouseleave', () => { state.autoScrollPausedByHover = false; state.autoScrollLastTs = 0; });
    }
    document.getElementById('products-auto-scroll-btn')?.addEventListener('click', () => {
      setAutoScroll(!state.autoScrollActive);
    });
  }

  function renderProductsView() {
    const grid = document.getElementById('products-grid');
    const empty = document.getElementById('products-empty');
    const pagBar = document.getElementById('products-pagination');
    const sentinel = document.getElementById('products-scroll-sentinel');
    const showEl = document.getElementById('products-showing-count');
    const totalEl = document.getElementById('products-total-count');
    if (!grid) return;

    if (state.productsLoading || (!state.productsLoaded && !state.loadError)) { renderLoadingStates(); return; }
    if (!state.productsLoaded && state.loadError) {
      if (empty) empty.classList.add('hidden');
      if (pagBar) pagBar.classList.add('hidden');
      if (sentinel) sentinel.classList.add('hidden');
      renderFileCorsPrompt(grid);
      return;
    }

    const filtered = getFilteredProducts();
    const total = filtered.length;
    if (totalEl) totalEl.textContent = total.toLocaleString();
    state.lastFilteredProducts = filtered;

    updateProductsHeading();
    renderActiveFilterChips();

    if (total === 0) {
      grid.innerHTML = '';
      state.lastStartIdx = 0;
      state.lastEndIdx = 0;
      if (showEl) showEl.textContent = '0';
      if (empty) empty.classList.remove('hidden');
      if (pagBar) pagBar.classList.add('hidden');
      if (sentinel) sentinel.classList.add('hidden');
      return;
    }
    if (empty) empty.classList.add('hidden');

    const perPage = state.productsPerPage;
    const totalPages = Math.max(1, Math.ceil(total / perPage));
    if (state.productsPage > totalPages) state.productsPage = totalPages;

    const startIdx = (state.productsPage - 1) * perPage;
    const endIdx = Math.min(total, startIdx + perPage + state.productsExtraLoaded);
    const slice = filtered.slice(startIdx, endIdx);
    state.lastStartIdx = startIdx;
    state.lastEndIdx = endIdx;

    grid.innerHTML = slice.map(renderProductCardHtml).join('');
    hydrateIdbImages(grid);
    updateProductsPaginationBar(total, startIdx, endIdx, perPage, totalPages);
  }

  function renderActiveFilterChips() {
    const box = document.getElementById('active-filter-chips');
    if (!box) return;
    const chips = [];
    state.filters.categories.forEach((c) => chips.push(`<button type="button" data-rm-cat="${escapeHtml(c)}" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-[11px] font-bold cursor-pointer hover:bg-brand-100">${escapeHtml(c)} ×</button>`));
    state.filters.brands.forEach((b) => chips.push(`<button type="button" data-rm-brand="${escapeHtml(b)}" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-100 text-charcoal-900 border border-zinc-300 text-[11px] font-bold cursor-pointer hover:bg-zinc-200">${escapeHtml(b)} ×</button>`));
    if (state.filters.availability !== 'all') chips.push(`<button type="button" data-rm-avail="1" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold cursor-pointer">${escapeHtml(state.filters.availability)} ×</button>`);
    if (state.filters.search) chips.push(`<button type="button" data-rm-search="1" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-bold cursor-pointer">"${escapeHtml(state.filters.search)}" ×</button>`);
    box.innerHTML = chips.join('');
  }

  function clearAllFilters() {
    state.filters.categories.clear();
    state.filters.brands.clear();
    state.filters.prices.clear();
    state.filters.availability = 'all';
    state.filters.search = '';
    state.productsPage = 1;
    state.productsExtraLoaded = 0;
    const cs = document.getElementById('catalog-search-input');
    if (cs) cs.value = '';
    const gs = document.getElementById('global-search-input');
    if (gs) gs.value = '';
    const ms = document.getElementById('mobile-search-input');
    if (ms) ms.value = '';
    document.getElementById('global-search-clear')?.classList.add('hidden');
    document.getElementById('mobile-search-clear')?.classList.add('hidden');
  }

  /* ---------------- Categories View ---------------- */
  function renderCategoriesView() {
    const strip = document.getElementById('categories-brand-strip');
    if (strip) {
      strip.innerHTML = state.catalog.brands.map((b) => `
        <button type="button" data-strip-brand="${escapeHtml(b.name)}" class="shrink-0 px-4 py-2 rounded-xl bg-white border border-zinc-200 hover:border-brand-600 h-14 flex items-center justify-center cursor-pointer transition" title="${escapeHtml(b.name)}">
          ${brandLogoHtml(b, 'h-8')}
        </button>
      `).join('');
      hydrateIdbImages(strip);
    }

    const grid = document.getElementById('categories-page-grid');
    if (!grid) return;
    const grp = state.catGroupFilter;
    const cats = state.catalog.categories.filter((c) => {
      if (grp === 'all') return true;
      if (grp === 'featured') return !!c.featured;
      return (c.group || 'calibration') === grp;
    });

    grid.innerHTML = cats.length === 0 ? '<div class="col-span-full py-14 text-center text-sm text-zinc-400 border border-dashed border-zinc-200 rounded-2xl">No categories added yet. Add categories from the Admin Dashboard.</div>' : cats.map((c) => {
      const cnt = state.index.catCounts.get(c.name) || 0;
      const imgSrc = getFastImgSrc(c.image);
      const refAttr = c.image && c.image.startsWith('idb:') ? `data-media-ref="${escapeHtml(c.image)}"` : '';
      return `
        <article data-open-cat="${escapeHtml(c.name)}" role="button" tabindex="0" aria-label="Browse ${escapeHtml(c.name)} products" class="cat-card group bg-white border border-zinc-200 rounded-xl sm:rounded-2xl p-2.5 sm:p-4 flex flex-col items-center text-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500 min-w-0">
          <div class="w-full h-24 sm:h-28 bg-zinc-50 rounded-lg sm:rounded-xl flex items-center justify-center p-2 mb-2 sm:mb-3 overflow-hidden">
            <img src="${escapeHtml(imgSrc)}" ${refAttr} alt="${escapeHtml(c.name)} in Qatar - IKONIX Calibration" loading="lazy" decoding="async" class="max-h-20 sm:max-h-24 w-auto object-contain group-hover:scale-105 transition-transform duration-200" />
          </div>
          <h3 class="font-heading text-[11px] sm:text-sm font-bold text-charcoal-900 line-clamp-2 min-h-[2rem] sm:min-h-[2.3rem] leading-snug group-hover:text-brand-600 transition-colors">${escapeHtml(c.name)}</h3>
          <div class="text-[10px] sm:text-[11px] text-zinc-500 mt-0.5 sm:mt-1">${state.productsLoaded ? `${cnt} Model${cnt === 1 ? '' : 's'}` : 'Browse'}</div>
          <button type="button" data-open-cat="${escapeHtml(c.name)}" class="mt-2 sm:mt-3 w-full py-1.5 sm:py-2 rounded-full border-2 border-brand-600 text-brand-600 group-hover:bg-brand-600 group-hover:text-white text-[11px] sm:text-xs font-bold transition cursor-pointer">Explore</button>
        </article>
      `;
    }).join('');
    hydrateIdbImages(grid);
  }

  /* ---------------- Brands View ---------------- */
  function renderBrandsView() {
    const grid = document.getElementById('brands-page-grid');
    const empty = document.getElementById('brands-empty');
    const countEl = document.getElementById('brands-page-count');
    if (countEl) countEl.textContent = String(state.catalog.brands.length);
    if (!grid) return;

    const q = state.brandsSearch.trim().toLowerCase();
    const list = state.catalog.brands.filter((b) => !q || `${b.name} ${b.origin || ''} ${b.specialty || ''}`.toLowerCase().includes(q));
    if (!list.length) {
      grid.innerHTML = '';
      if (empty) empty.classList.remove('hidden');
      return;
    }
    if (empty) empty.classList.add('hidden');

    grid.innerHTML = list.map((b) => {
      const cnt = state.index.brandCounts.get(b.name) || 0;
      return `
        <button type="button" data-open-brand="${escapeHtml(b.name)}" class="brand-card bg-white border border-zinc-200 rounded-2xl p-5 flex flex-col items-center text-center cursor-pointer">
          <div class="w-full h-20 flex items-center justify-center mb-3">
            ${brandLogoHtml(b, 'h-14')}
          </div>
          <div class="font-heading text-sm font-extrabold text-charcoal-900">${escapeHtml(b.name)}</div>
          <div class="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mt-0.5">${escapeHtml(b.origin || 'GLOBAL')}</div>
          <div class="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 text-[10px] font-extrabold">
            ${cnt} MODEL${cnt === 1 ? '' : 'S'}
          </div>
        </button>
      `;
    }).join('');
    hydrateIdbImages(grid);
  }

  /* ---------------- Global Live Search Dropdown (280ms debounced, top 8 hits) ---------------- */
  function renderLiveSearchDropdown(inputEl, dropdownEl, clearBtn) {
    const q = (inputEl.value || '').trim().toLowerCase();
    if (clearBtn) clearBtn.classList.toggle('hidden', !q);
    if (!q || q.length < 2) {
      dropdownEl.classList.add('hidden');
      dropdownEl.innerHTML = '';
      return;
    }
    if (!state.productsLoaded) {
      dropdownEl.innerHTML = `<div class="p-4 text-xs text-zinc-500 text-center">Loading catalog...</div>`;
      dropdownEl.classList.remove('hidden');
      return;
    }

    const prods = state.catalog.products;
    const hay = state.index.searchHaystack;
    const tokens = q.split(/\s+/).filter(Boolean);
    const scored = [];
    for (let i = 0; i < prods.length; i++) {
      const h = hay[i] || '';
      let ok = h.includes(q);
      if (!ok && tokens.length > 1) {
        ok = true;
        for (let t = 0; t < tokens.length; t++) {
          if (!h.includes(tokens[t])) { ok = false; break; }
        }
      }
      if (!ok) continue;
      scored.push({ p: prods[i], s: scoreProductSearch(prods[i], q, tokens) });
    }
    scored.sort((a, b) => (b.s - a.s) || (a.p.name || '').localeCompare(b.p.name || ''));
    const hits = scored.slice(0, 8).map((x) => x.p);

    if (!hits.length) {
      dropdownEl.innerHTML = `<div class="p-4 text-xs text-zinc-500 text-center">No instruments found for "<strong>${escapeHtml(q)}</strong>"</div>`;
    } else {
      dropdownEl.innerHTML = `
        <div class="divide-y divide-zinc-100">
          ${hits.map((p) => `
            <button type="button" data-search-pick="${escapeHtml(p.id)}" class="w-full px-4 py-2.5 hover:bg-brand-50 flex items-center gap-3 text-left cursor-pointer transition">
              <img src="${escapeHtml(getFastImgSrc(p.image))}" alt="${escapeHtml(p.brand)} ${escapeHtml(p.name)} in Qatar" loading="lazy" decoding="async" class="w-10 h-10 object-contain rounded bg-zinc-50 border border-zinc-200 p-0.5 shrink-0" />
              <div class="min-w-0 flex-1">
                <div class="text-xs font-bold text-charcoal-900 truncate">${escapeHtml(p.name)}</div>
                <div class="text-[11px] text-zinc-500 truncate">${escapeHtml(p.brand)} &bull; ${escapeHtml(p.model || p.category)}</div>
              </div>
              <span class="text-[11px] font-bold text-brand-600 shrink-0">${escapeHtml(formatPriceAED(p.price))}</span>
            </button>
          `).join('')}
        </div>
        <button type="button" data-search-view-all="${escapeHtml(q)}" class="w-full py-2.5 bg-zinc-50 hover:bg-brand-50 text-xs font-bold text-brand-600 border-t border-zinc-200 cursor-pointer">
          View all matching results &rarr;
        </button>
      `;
    }
    dropdownEl.classList.remove('hidden');
  }

  /* ---------------- Product Detail Modal + Multi-Image Gallery + Direct PDF ---------------- */
  function openProductModal(productId, opts = {}) {
    const p = state.index.idMap.get(productId) || state.index.slugMap.get(productId) || state.catalog.products.find((x) => x.id === productId);
    if (!p) return;

    state.activeModalProductId = p.id;
    const prodSlug = state.index.idToSlug.get(p.id) || slugify(p.name || p.model || p.id);
    const prodPath = `/product-view/${prodSlug}`;
    const prodUrl = `${SITE_BASE_URL}${prodPath}`;
    if (opts.updateHash !== false) {
      const curPath = IS_FILE_PROTOCOL ? (window.location.hash || '#/products') : (window.location.pathname || '/products');
      if (!curPath.includes('/product-view/')) state.previousRoutePath = curPath.replace(/^#\/?/, '/') || '/products';
      setBrowserUrl(prodPath, false);
    }
    const catSeo = getCategorySeoRecord(p.category) || buildFallbackCategorySeo(p.category || 'Products');
    const prodCatLabel = catSeo.breadcrumbLabel || p.category || 'Products';
    const prodCatUrl = catSeo.canonicalUrl || `${SITE_BASE_URL}/category/${slugify(p.category || 'products')}`;
    const seoDesc = buildProductSeoDescription(p);
    updateSeoMeta({
      title: `${p.name} | ${p.brand} | Buy in Qatar - IKONIX Calibration`,
      description: seoDesc,
      canonicalUrl: prodUrl,
      robots: 'index, follow',
      image: p.image && /^https?:\/\//i.test(p.image) ? p.image : undefined
    });
    updateProductJsonLd(p, prodUrl);
    updateBreadcrumbJsonLd([
      { name: 'Home', url: `${SITE_BASE_URL}/` },
      { name: prodCatLabel, url: prodCatUrl },
      { name: p.name, url: prodUrl }
    ]);

    const modal = document.getElementById('product-modal');
    const panel = document.getElementById('product-modal-panel');
    const body = document.getElementById('product-modal-body');
    const imgUrl = getFastImgSrc(p.image);
    const mainRefAttr = p.image && p.image.startsWith('idb:') ? `data-media-ref="${escapeHtml(p.image)}"` : '';
    const specsEntries = Object.entries(p.specs || {});
    const status = p.status || 'In Stock';
    const priceLabel = formatPriceAED(p.price);
    const priceLine = hasValidPrice(p.price) ? `\n• Price: ${priceLabel}` : '';
    const waText = `Hello ${getSiteSettings().businessName},\nI would like to enquire about:\n\n• Product: ${p.name}\n• Brand: ${p.brand}\n• Model: ${p.model}${priceLine}\n• Link: ${prodUrl}\n\nPlease share availability, final quotation (${CURRENCY_CODE}), and calibration options.`;

    body.innerHTML = `
      <nav aria-label="Breadcrumb" class="mb-4 text-[11px] sm:text-xs text-zinc-500 flex items-center gap-1.5 flex-wrap">
        <a href="/" data-route="home" class="hover:text-brand-600">Home</a>
        <span class="text-zinc-400">&rsaquo;</span>
        <button type="button" data-open-cat="${escapeHtml(p.category)}" class="hover:text-brand-600 cursor-pointer">${escapeHtml(prodCatLabel)}</button>
        <span class="text-zinc-400">&rsaquo;</span>
        <span class="text-charcoal-900 font-semibold truncate max-w-[260px] sm:max-w-md">${escapeHtml(p.name)}</span>
      </nav>
      <div class="grid md:grid-cols-12 gap-8 items-start">
        <div class="md:col-span-5">
          <div class="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 flex items-center justify-center min-h-[260px]">
            <img id="modal-main-image" src="${escapeHtml(imgUrl)}" ${mainRefAttr} alt="${escapeHtml(p.brand)} ${escapeHtml(p.name)} in Qatar" decoding="async" class="max-h-72 w-auto object-contain" />
          </div>
          ${Array.isArray(p.images) && p.images.length > 1 ? `
            <div class="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
              ${p.images.map((im, idx) => `
                <button type="button" data-modal-thumb="${escapeHtml(im)}" class="shrink-0 w-14 h-14 rounded-lg border ${idx === 0 ? 'border-brand-600 ring-2 ring-brand-100' : 'border-zinc-200 hover:border-brand-400'} bg-white p-1 flex items-center justify-center cursor-pointer transition">
                  <img src="${escapeHtml(im)}" alt="${escapeHtml(p.name)} image ${idx + 1}" loading="lazy" decoding="async" class="max-w-full max-h-full object-contain" />
                </button>
              `).join('')}
            </div>
          ` : ''}
          <div class="mt-4 grid grid-cols-2 gap-3 text-center">
            <div class="p-3 rounded-xl bg-zinc-50 border border-zinc-200">
              <div class="text-[10px] font-bold uppercase text-zinc-400">Brand</div>
              <div class="text-xs font-extrabold text-charcoal-900 mt-0.5">${escapeHtml(p.brand)}</div>
            </div>
            <div class="p-3 rounded-xl bg-zinc-50 border border-zinc-200">
              <div class="text-[10px] font-bold uppercase text-zinc-400">Model No.</div>
              <div class="text-xs font-mono font-bold text-charcoal-900 mt-0.5 truncate">${escapeHtml(p.model || '-')}</div>
            </div>
          </div>
        </div>
        <div class="md:col-span-7">
          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200">${escapeHtml(p.category)}</span>
            <span class="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border ${statusBadgeClasses(status)}">
              <span class="w-1.5 h-1.5 rounded-full ${statusDotColor(status)}"></span>${escapeHtml(status)}
            </span>
          </div>
          <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-charcoal-900 leading-tight">${escapeHtml(p.name)}</h2>
          <div class="mt-3 flex flex-wrap items-center gap-3">
            <span class="${hasValidPrice(p.price) ? 'font-heading text-2xl font-extrabold text-brand-600' : 'inline-flex items-center text-sm font-bold text-brand-700 bg-brand-50 border border-brand-200 px-3.5 py-1.5 rounded-full'}">${escapeHtml(priceLabel)}</span>
            ${hasValidPrice(p.price) ? `<span class="text-xs text-zinc-400">Unit price &bull; excl. VAT</span>` : ''}
          </div>
          <p class="text-sm text-zinc-600 mt-4 leading-relaxed whitespace-pre-line">${escapeHtml(p.description || p.name)}</p>
          <div class="mt-6 flex flex-wrap gap-3">
            <button type="button" id="modal-download-pdf" class="inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold px-5 py-3 rounded-full shadow-md shadow-brand-600/20 transition cursor-pointer">
              <i data-lucide="file-down" class="w-4 h-4"></i>
              <span>${p.pdf ? 'Download PDF Datasheet' : 'Generate Datasheet Summary'}</span>
            </button>
            <a href="${makeWhatsAppUrl(waText)}" target="_blank" rel="noopener" class="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold px-5 py-3 rounded-full transition">
              <i data-lucide="message-circle" class="w-4 h-4"></i>
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
          <div class="mt-8">
            <h3 class="font-heading text-sm font-bold uppercase tracking-wider text-charcoal-900 pb-2.5 border-b border-zinc-200">Technical Specifications</h3>
            ${specsEntries.length ? `
              <div class="mt-3 overflow-hidden rounded-xl border border-zinc-200">
                <table class="specs-table w-full text-xs sm:text-sm">
                  <tbody class="divide-y divide-zinc-200">
                    ${specsEntries.map(([k, v]) => `<tr><td class="px-4 py-2.5 font-semibold text-charcoal-900 w-2/5">${escapeHtml(k)}</td><td class="px-4 py-2.5 text-zinc-600">${escapeHtml(v)}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
            ` : `<p class="text-xs text-zinc-500 mt-3 italic">Contact our Qatar technical desk for full specifications.</p>`}
          </div>
          <div class="mt-6 p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-600 leading-relaxed">
            <div class="font-heading font-bold text-charcoal-900 text-xs uppercase tracking-wider mb-1">Supply &amp; Calibration Support in Qatar</div>
            <p>
              <strong>${escapeHtml(p.name)}</strong>${p.model ? ` (Model: <span class="font-mono font-semibold text-charcoal-900">${escapeHtml(p.model)}</span>)` : ''} by <strong>${escapeHtml(p.brand)}</strong> is supplied under <strong>${escapeHtml(p.category)}</strong> by <strong>IKONIX Calibration Qatar</strong>.
              Available for enquiry and delivery across Al Wakrah, Doha, and industrial locations throughout Qatar with ${CURRENCY_CODE} quotations${p.pdf ? ', technical PDF datasheet access,' : ''} and ISO/IEC 17025 traceable calibration coordination.
            </p>
          </div>
        </div>
      </div>
    `;

    document.getElementById('modal-download-pdf')?.addEventListener('click', () => handlePdfDownload(p));
    body.querySelectorAll('[data-modal-thumb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mainImg = document.getElementById('modal-main-image');
        if (mainImg) mainImg.src = btn.getAttribute('data-modal-thumb');
        body.querySelectorAll('[data-modal-thumb]').forEach((b) => {
          b.classList.remove('border-brand-600', 'ring-2', 'ring-brand-100');
          b.classList.add('border-zinc-200');
        });
        btn.classList.remove('border-zinc-200');
        btn.classList.add('border-brand-600', 'ring-2', 'ring-brand-100');
      });
    });

    modal.classList.remove('hidden');
    if (panel) panel.scrollTop = 0;
    hydrateIdbImages(body);
    requestAnimationFrame(() => modal.classList.add('open'));
    document.body.style.overflow = 'hidden';
    refreshIcons(modal);
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.remove('open');
    m.classList.add('hidden');
    document.body.style.overflow = '';
    if (id === 'product-modal') {
      state.activeModalProductId = null;
      clearProductJsonLd();
      const curClean = IS_FILE_PROTOCOL ? window.location.hash : window.location.pathname;
      if (curClean && curClean.includes('/product-view/')) {
        const restore = state.previousRoutePath && !state.previousRoutePath.includes('/product-view/') ? state.previousRoutePath : '/products';
        setBrowserUrl(restore, true);
      }
      updateSeoMeta({
        title: state.route === 'products' ? 'All Products (2,149+ Instruments) | IKONIX Calibration Qatar' : 'IKONIX Calibration Qatar | Calibration & Test Instruments',
        canonicalUrl: state.route === 'home' ? `${SITE_BASE_URL}/` : `${SITE_BASE_URL}/${state.route}`
      });
    }
  }

  function triggerDownload(url, filename) {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.target = '_blank';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function escapePdfStr(s) {
    return String(s || '').replace(/[^\x20-\x7E]/g, ' ').replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  }

  function generateDatasheetPdfBlob(product) {
    const s = getSiteSettings();
    const lines = [
      `${s.businessName} — Product Datasheet Summary`,
      `------------------------------------------------------------`,
      `Product: ${product.name}`,
      `Brand: ${product.brand}`,
      `Model: ${product.model || '-'}`,
      `Category: ${product.category}`,
      `Price: ${formatPriceAED(product.price)}`,
      `Availability: ${product.status || 'In Stock'}`,
      ``,
      `Description:`,
      ...(String(product.description || '').match(/.{1,78}(\s|$)/g) || []).slice(0, 18),
      ``,
      `Enquiries: ${s.email} | ${s.phone} | ${s.address}`
    ];
    const streamLines = ['BT', '/F1 11 Tf', '50 760 Td', '16 TL'];
    lines.forEach((ln) => streamLines.push(`(${escapePdfStr(ln.trim())}) Tj T*`));
    streamLines.push('ET');
    const stream = streamLines.join('\n');
    const pdf = `%PDF-1.4\n1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj\n2 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj\n3 0 obj<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>endobj\n4 0 obj<< /Length ${stream.length} >>stream\n${stream}\nendstream endobj\n5 0 obj<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>endobj\nxref\n0 6\n0000000000 65535 f \ntrailer<< /Size 6 /Root 1 0 R >>\nstartxref\n0\n%%EOF`;
    return new Blob([pdf], { type: 'application/pdf' });
  }

  async function handlePdfDownload(product) {
    const fileName = product.pdfName || `${product.model || product.id}-datasheet.pdf`;
    try {
      if (product.pdf && product.pdf.startsWith('idb:')) {
        const blob = await idbGet(IDB_MEDIA_STORE, product.pdf.slice(4));
        if (!blob) { showToast('Uploaded PDF not found in storage.', 'error'); return; }
        const url = URL.createObjectURL(blob);
        triggerDownload(url, fileName);
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        showToast(`Downloading ${fileName}`);
        return;
      }
      if (product.pdf && /^https?:\/\//i.test(product.pdf)) {
        triggerDownload(product.pdf, fileName);
        showToast(`Opening PDF datasheet: ${fileName}`);
        return;
      }
      const generated = generateDatasheetPdfBlob(product);
      const url = URL.createObjectURL(generated);
      triggerDownload(url, fileName);
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      showToast(`Generated ${fileName}`);
    } catch {
      showToast('Unable to download PDF.', 'error');
    }
  }

  /* ---------------- Admin Auth ---------------- */
  function openLoginModal() {
    const m = document.getElementById('admin-login-modal');
    if (!m) return;
    document.getElementById('login-error')?.classList.add('hidden');
    m.classList.remove('hidden');
    requestAnimationFrame(() => m.classList.add('open'));
    document.body.style.overflow = 'hidden';
    setTimeout(() => document.getElementById('login-username')?.focus(), 80);
  }

  function updateAdminNavButton() {
    const lbl = document.getElementById('admin-nav-btn-label');
    if (lbl) lbl.textContent = state.isAdmin ? 'Admin Dashboard' : 'Login';
  }

  /* ---------------- Admin Panel (Strictly 25 rows/page, Async IndexedDB) ---------------- */
  function renderAdminView() {
    // O(1) stats from precomputed index
    const elP = document.getElementById('admin-stat-products');
    const elC = document.getElementById('admin-stat-categories');
    const elB = document.getElementById('admin-stat-brands');
    const elD = document.getElementById('admin-stat-pdfs');
    if (elP) elP.textContent = state.catalog.products.length.toLocaleString();
    if (elC) elC.textContent = String(state.catalog.categories.length);
    if (elB) elB.textContent = String(state.catalog.brands.length);
    if (elD) elD.textContent = state.index.pdfCount.toLocaleString();

    populateAdminSelects();
    if (state.adminTab === 'products') renderAdminProductsTable();
    else if (state.adminTab === 'brands') renderAdminBrandsTable();
    else if (state.adminTab === 'categories') renderAdminCategoriesTable();
    else if (state.adminTab === 'category-seo') renderAdminCategorySeoTab();
    else if (state.adminTab === 'settings') populateSettingsForm();
  }

  /* ---------------- Admin Category SEO Manager (All 56 Categories + Live Preview) ---------------- */
  function countCompletedSeoFields(rec) {
    if (!rec) return 0;
    return CAT_SEO_REQUIRED_FIELDS.reduce((acc, k) => acc + (String(rec[k] ?? '').trim() ? 1 : 0), 0);
  }

  function getCategorySeoFormObject(categoryName) {
    return {
      categoryName,
      seoTitle: (document.getElementById('seo-field-title')?.value || '').trim(),
      metaDescription: (document.getElementById('seo-field-meta-desc')?.value || '').trim(),
      urlSlug: slugify((document.getElementById('seo-field-slug')?.value || '').trim() || categoryName),
      focusKeyword: (document.getElementById('seo-field-focus-kw')?.value || '').trim(),
      secondaryKeywords: (document.getElementById('seo-field-sec-kw')?.value || '').trim(),
      canonicalUrl: (document.getElementById('seo-field-canonical')?.value || '').trim(),
      metaRobots: (document.getElementById('seo-field-robots')?.value || 'index, follow').trim(),
      ogTitle: (document.getElementById('seo-field-og-title')?.value || '').trim(),
      ogDescription: (document.getElementById('seo-field-og-desc')?.value || '').trim(),
      ogImage: (document.getElementById('seo-field-og-image')?.value || '').trim(),
      seoDescription: (document.getElementById('seo-field-intro')?.value || '').trim(),
      breadcrumbLabel: (document.getElementById('seo-field-breadcrumb')?.value || '').trim()
    };
  }

  function updateCategorySeoLivePreview() {
    const titleVal = (document.getElementById('seo-field-title')?.value || '').trim();
    const descVal = (document.getElementById('seo-field-meta-desc')?.value || '').trim();
    const slugVal = slugify((document.getElementById('seo-field-slug')?.value || '').trim() || state.selectedSeoCategory || 'category');
    const canonicalVal = (document.getElementById('seo-field-canonical')?.value || '').trim() || `${SITE_BASE_URL}/category/${slugVal}`;
    const ogImgVal = (document.getElementById('seo-field-og-image')?.value || '').trim();

    const pTitle = document.getElementById('seo-preview-title');
    const pUrl = document.getElementById('seo-preview-url');
    const pDesc = document.getElementById('seo-preview-desc');
    if (pTitle) pTitle.textContent = titleVal || 'Category Title | IKONIX Calibration Qatar';
    if (pUrl) pUrl.textContent = canonicalVal;
    if (pDesc) pDesc.textContent = descVal || 'Meta description preview will appear here as you type.';

    const tCounter = document.getElementById('seo-count-title');
    if (tCounter) {
      const len = titleVal.length;
      tCounter.textContent = `${len} / 60 chars`;
      tCounter.className = 'text-[11px] font-bold ' + (len >= 50 && len <= 60 ? 'text-emerald-700' : (len > 60 ? 'text-red-600' : 'text-amber-600'));
    }
    const dCounter = document.getElementById('seo-count-desc');
    if (dCounter) {
      const len = descVal.length;
      dCounter.textContent = `${len} / 160 chars`;
      dCounter.className = 'text-[11px] font-bold ' + (len >= 140 && len <= 160 ? 'text-emerald-700' : (len > 160 ? 'text-red-600' : 'text-amber-600'));
    }

    const thumb = document.getElementById('seo-og-img-thumb');
    if (thumb && ogImgVal) thumb.src = ogImgVal;

    const draft = getCategorySeoFormObject(state.selectedSeoCategory || '');
    const done = countCompletedSeoFields(draft);
    const bar = document.getElementById('seo-completion-bar');
    const badge = document.getElementById('seo-completion-badge');
    if (bar) {
      bar.style.width = `${Math.round((done / CAT_SEO_REQUIRED_FIELDS.length) * 100)}%`;
      bar.className = 'h-full transition-all duration-200 ' + (done === 12 ? 'bg-emerald-500' : 'bg-amber-500');
    }
    if (badge) {
      badge.textContent = `${done} / 12`;
      badge.className = 'text-xs font-extrabold whitespace-nowrap ' + (done === 12 ? 'text-emerald-700' : 'text-amber-700');
    }
  }

  function populateCategorySeoForm(catName) {
    if (!catName) return;
    state.selectedSeoCategory = catName;
    const rec = getCategorySeoRecord(catName) || buildFallbackCategorySeo(catName);
    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
    setVal('seo-field-title', rec.seoTitle);
    setVal('seo-field-meta-desc', rec.metaDescription);
    setVal('seo-field-slug', rec.urlSlug);
    setVal('seo-field-focus-kw', rec.focusKeyword);
    setVal('seo-field-sec-kw', rec.secondaryKeywords);
    setVal('seo-field-canonical', rec.canonicalUrl);
    setVal('seo-field-robots', rec.metaRobots || 'index, follow');
    setVal('seo-field-og-title', rec.ogTitle);
    setVal('seo-field-og-desc', rec.ogDescription);
    setVal('seo-field-og-image', rec.ogImage);
    setVal('seo-field-intro', rec.seoDescription);
    setVal('seo-field-breadcrumb', rec.breadcrumbLabel || catName);
    updateCategorySeoLivePreview();
  }

  function renderAdminCategorySeoTab() {
    const sel = document.getElementById('seo-cat-select');
    const overall = document.getElementById('seo-overall-status');
    if (!sel) return;

    const allCatNames = state.catalog.categories.map((c) => c.name);
    if (!allCatNames.length) return;
    const prev = state.selectedSeoCategory && allCatNames.includes(state.selectedSeoCategory) ? state.selectedSeoCategory : allCatNames[0];
    sel.innerHTML = allCatNames.map((n) => {
      const r = getCategorySeoRecord(n) || buildFallbackCategorySeo(n);
      const done = countCompletedSeoFields(r);
      return `<option value="${escapeHtml(n)}">${escapeHtml(n)} (${done}/12)</option>`;
    }).join('');
    sel.value = prev;

    const completeCats = allCatNames.filter((n) => countCompletedSeoFields(getCategorySeoRecord(n) || buildFallbackCategorySeo(n)) === 12).length;
    if (overall) {
      overall.textContent = `${completeCats} / ${allCatNames.length} Ready`;
      overall.className = 'text-xs font-bold px-3 py-1.5 rounded-full border ' + (completeCats === allCatNames.length ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200');
    }
    populateCategorySeoForm(prev);
  }

  async function saveCategorySeoSettings() {
    const catName = state.selectedSeoCategory || document.getElementById('seo-cat-select')?.value;
    if (!catName) return;
    const updated = getCategorySeoFormObject(catName);
    const idx = state.categorySeo.findIndex((r) => String(r.categoryName).toLowerCase() === catName.toLowerCase());
    if (idx >= 0) state.categorySeo[idx] = updated;
    else state.categorySeo.push(updated);
    rebuildCategorySeoIndex();

    const payload = {
      version: '1.0.0',
      updatedAt: new Date().toISOString().slice(0, 10),
      siteUrl: SITE_BASE_URL,
      categories: state.categorySeo
    };
    try { localStorage.setItem(CAT_SEO_STORAGE_KEY, JSON.stringify(payload)); } catch {}
    try { await idbPut(IDB_CATALOG_STORE, IDB_CAT_SEO_KEY, payload); } catch {}
    renderAdminCategorySeoTab();
    showToast(`SEO saved for "${catName}"!`);
  }

  async function resetSelectedCategorySeo() {
    const catName = state.selectedSeoCategory || document.getElementById('seo-cat-select')?.value;
    if (!catName) return;
    const def = state.categorySeoDefaults.find((r) => String(r.categoryName).toLowerCase() === catName.toLowerCase()) || buildFallbackCategorySeo(catName);
    const idx = state.categorySeo.findIndex((r) => String(r.categoryName).toLowerCase() === catName.toLowerCase());
    if (idx >= 0) state.categorySeo[idx] = cloneSimple(def);
    else state.categorySeo.push(cloneSimple(def));
    rebuildCategorySeoIndex();
    const payload = {
      version: '1.0.0',
      updatedAt: new Date().toISOString().slice(0, 10),
      siteUrl: SITE_BASE_URL,
      categories: state.categorySeo
    };
    try { localStorage.setItem(CAT_SEO_STORAGE_KEY, JSON.stringify(payload)); } catch {}
    try { await idbPut(IDB_CATALOG_STORE, IDB_CAT_SEO_KEY, payload); } catch {}
    renderAdminCategorySeoTab();
    showToast(`Reset SEO for "${catName}"`);
  }

  function exportCategoriesSeoJson() {
    // Ensure all 56 categories are included in export
    const exportList = state.catalog.categories.map((c) => getCategorySeoRecord(c.name) || buildFallbackCategorySeo(c.name));
    const payload = {
      version: '1.0.0',
      updatedAt: new Date().toISOString().slice(0, 10),
      siteUrl: SITE_BASE_URL,
      categories: exportList
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'categories-seo.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 100);
    showToast(`Exported categories-seo.json (${exportList.length} categories)`);
  }

  function populateAdminSelects() {
    const catSel = document.getElementById('admin-category');
    if (catSel) {
      const prev = catSel.value;
      catSel.innerHTML = [...state.catalog.categories].sort((a, b) => a.name.localeCompare(b.name))
        .map((c) => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`).join('');
      if (prev) catSel.value = prev;
    }
    const dl = document.getElementById('brand-suggestions');
    if (dl) {
      dl.innerHTML = [...state.catalog.brands].sort((a, b) => a.name.localeCompare(b.name))
        .map((b) => `<option value="${escapeHtml(b.name)}"></option>`).join('');
    }
  }

  function renderAdminProductsTable() {
    const tbody = document.getElementById('admin-products-tbody');
    const pagBar = document.getElementById('admin-products-pagination');
    if (!tbody) return;

    if (state.productsLoading || (!state.productsLoaded && !state.loadError)) { renderLoadingStates(); return; }
    if (!state.productsLoaded && state.loadError) {
      tbody.innerHTML = `<tr><td colspan="5" class="p-4"><div id="admin-cors-box"></div></td></tr>`;
      renderFileCorsPrompt(document.getElementById('admin-cors-box'));
      if (pagBar) pagBar.classList.add('hidden');
      return;
    }

    const q = state.adminSearch.trim().toLowerCase();
    const prods = state.catalog.products;
    const hay = state.index.searchHaystack;
    const list = [];
    for (let i = 0; i < prods.length; i++) {
      if (!q || (hay[i] && hay[i].includes(q))) list.push(prods[i]);
    }

    const total = list.length;
    const perPage = state.adminProductsPerPage; // strictly 25 rows/page
    const totalPages = Math.max(1, Math.ceil(total / perPage));
    if (state.adminProductsPage > totalPages) state.adminProductsPage = totalPages;
    const start = (state.adminProductsPage - 1) * perPage;
    const pageRows = list.slice(start, start + perPage);

    if (!pageRows.length) {
      tbody.innerHTML = `<tr><td colspan="5" class="px-4 py-10 text-center text-zinc-500">No products match your search.</td></tr>`;
      if (pagBar) pagBar.classList.add('hidden');
      return;
    }

    tbody.innerHTML = pageRows.map((p) => {
      const imgSrc = getFastImgSrc(p.image);
      const refAttr = p.image && p.image.startsWith('idb:') ? `data-media-ref="${escapeHtml(p.image)}"` : '';
      return `
        <tr class="admin-prod-row hover:bg-brand-50/40 transition">
          <td class="px-4 py-2.5">
            <div class="flex items-center gap-2.5 min-w-0">
              <img src="${escapeHtml(imgSrc)}" ${refAttr} alt="${escapeHtml(p.name)}" loading="lazy" decoding="async" width="40" height="40" class="w-10 h-10 object-contain rounded-lg bg-zinc-50 border border-zinc-200 p-0.5 shrink-0" />
              <div class="min-w-0">
                <div class="font-bold text-charcoal-900 truncate max-w-[200px]">${escapeHtml(p.name)}</div>
                <div class="text-[11px] font-mono text-zinc-400 truncate">${escapeHtml(p.model || p.id)}</div>
              </div>
            </div>
          </td>
          <td class="px-4 py-2.5">
            <div class="font-bold text-brand-600">${escapeHtml(p.brand)}</div>
            <div class="text-[11px] text-zinc-500 truncate max-w-[140px]">${escapeHtml(p.category)}</div>
          </td>
          <td class="px-4 py-2.5 font-semibold text-charcoal-900 whitespace-nowrap">${escapeHtml(formatPriceAED(p.price))}</td>
          <td class="px-4 py-2.5">${p.pdf ? `<span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[10px]">PDF</span>` : `<span class="text-zinc-300">—</span>`}</td>
          <td class="px-4 py-2.5 text-right whitespace-nowrap">
            <button type="button" data-edit-prod="${escapeHtml(p.id)}" class="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white font-bold text-[11px] cursor-pointer mr-1">Edit</button>
            <button type="button" data-del-prod="${escapeHtml(p.id)}" class="px-2.5 py-1 rounded-lg bg-red-50 text-red-700 hover:bg-red-600 hover:text-white font-bold text-[11px] cursor-pointer">Delete</button>
          </td>
        </tr>
      `;
    }).join('');
    hydrateIdbImages(tbody);

    if (pagBar) {
      pagBar.classList.remove('hidden');
      const pages = buildPaginationPages(state.adminProductsPage, totalPages);
      pagBar.innerHTML = `
        <span class="text-zinc-500">Showing <strong>${start + 1}–${Math.min(total, start + perPage)}</strong> of <strong>${total.toLocaleString()}</strong></span>
        <div class="flex items-center gap-1">
          <button type="button" data-admin-page="${state.adminProductsPage - 1}" ${state.adminProductsPage <= 1 ? 'disabled' : ''} class="px-2.5 h-8 rounded-lg border border-zinc-200 bg-white font-bold disabled:opacity-40 cursor-pointer">‹</button>
          ${pages.map((n) => n === '...' ? `<span class="px-1.5 text-zinc-400">…</span>` : `
            <button type="button" data-admin-page="${n}" class="min-w-8 h-8 px-2 rounded-lg font-bold cursor-pointer ${n === state.adminProductsPage ? 'bg-brand-600 text-white' : 'border border-zinc-200 bg-white hover:border-brand-600'}">${n}</button>
          `).join('')}
          <button type="button" data-admin-page="${state.adminProductsPage + 1}" ${state.adminProductsPage >= totalPages ? 'disabled' : ''} class="px-2.5 h-8 rounded-lg border border-zinc-200 bg-white font-bold disabled:opacity-40 cursor-pointer">›</button>
        </div>
      `;
    }
  }

  function addSpecRow(k = '', v = '') {
    const box = document.getElementById('admin-specs-container');
    if (!box) return;
    const row = document.createElement('div');
    row.className = 'flex items-center gap-2 spec-row';
    row.innerHTML = `
      <input type="text" placeholder="Key (e.g. Accuracy)" value="${escapeHtml(k)}" class="spec-k flex-1 px-3 py-1.5 text-xs border border-zinc-300 rounded-lg focus:outline-none focus:border-brand-600" />
      <input type="text" placeholder="Value" value="${escapeHtml(v)}" class="spec-v flex-1 px-3 py-1.5 text-xs border border-zinc-300 rounded-lg focus:outline-none focus:border-brand-600" />
      <button type="button" class="spec-rm px-2 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50 rounded-lg cursor-pointer">×</button>
    `;
    row.querySelector('.spec-rm').addEventListener('click', () => row.remove());
    box.appendChild(row);
  }

  function resetProductForm() {
    document.getElementById('admin-product-form')?.reset();
    document.getElementById('admin-edit-id').value = '';
    document.getElementById('admin-form-title').querySelector('span').textContent = 'Add New Product';
    document.getElementById('admin-submit-label').textContent = 'Add Product';
    document.getElementById('admin-cancel-edit').classList.add('hidden');
    document.getElementById('admin-specs-container').innerHTML = '';
    document.getElementById('admin-photo-label').textContent = 'Click to choose image';
    document.getElementById('admin-pdf-label').textContent = 'Click to attach PDF datasheet';
    document.getElementById('admin-photo-preview-wrap').innerHTML = `<i data-lucide="image-plus" class="w-6 h-6 text-zinc-400"></i>`;
    state.pendingPhotoFile = null;
    state.pendingPdfFile = null;
    refreshIcons(document.getElementById('admin-product-form'));
  }

  async function editProduct(id) {
    const p = state.index.idMap.get(id);
    if (!p) return;
    document.getElementById('admin-edit-id').value = p.id;
    document.getElementById('admin-name').value = p.name || '';
    document.getElementById('admin-brand').value = p.brand || '';
    document.getElementById('admin-model').value = p.model || '';
    document.getElementById('admin-price').value = hasValidPrice(p.price) ? p.price : '';
    document.getElementById('admin-status').value = p.status || 'In Stock';
    document.getElementById('admin-category').value = p.category || '';
    document.getElementById('admin-description').value = p.description || '';
    document.getElementById('admin-featured').checked = !!p.featured;
    document.getElementById('admin-specs-container').innerHTML = '';
    Object.entries(p.specs || {}).forEach(([k, v]) => addSpecRow(k, v));
    document.getElementById('admin-form-title').querySelector('span').textContent = 'Edit Product';
    document.getElementById('admin-submit-label').textContent = 'Save Changes';
    document.getElementById('admin-cancel-edit').classList.remove('hidden');
    const url = await resolveMediaUrl(p.image);
    document.getElementById('admin-photo-preview-wrap').innerHTML = `<img src="${escapeHtml(url)}" class="w-full h-full object-contain" />`;
    document.getElementById('admin-pdf-label').textContent = p.pdfName || (p.pdf ? 'PDF attached' : 'Click to attach PDF datasheet');
    document.getElementById('admin-product-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderAdminBrandsTable() {
    const tbody = document.getElementById('admin-brands-tbody');
    const badge = document.getElementById('admin-brands-count-badge');
    if (badge) badge.textContent = String(state.catalog.brands.length);
    if (!tbody) return;
    tbody.innerHTML = state.catalog.brands.map((b, i) => {
      const cnt = state.index.brandCounts.get(b.name) || 0;
      return `
        <tr class="hover:bg-brand-50/30">
          <td class="px-4 py-3">
            <div class="flex items-center gap-3">
              <div class="w-12 h-9 rounded-lg border border-zinc-200 bg-zinc-50 flex items-center justify-center p-1 shrink-0">${brandLogoHtml(b, 'h-7')}</div>
              <div>
                <div class="font-bold text-charcoal-900">${escapeHtml(b.name)}</div>
                <div class="text-[11px] text-zinc-500">${escapeHtml(b.origin || 'GLOBAL')} &bull; ${cnt} MODEL${cnt === 1 ? '' : 'S'}</div>
              </div>
            </div>
          </td>
          <td class="px-4 py-3 text-right whitespace-nowrap">
            <button type="button" data-edit-brand="${i}" class="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white font-bold text-[11px] cursor-pointer mr-1">Edit</button>
            <button type="button" data-del-brand="${i}" class="px-2.5 py-1 rounded-lg bg-red-50 text-red-700 hover:bg-red-600 hover:text-white font-bold text-[11px] cursor-pointer">Delete</button>
          </td>
        </tr>
      `;
    }).join('');
    hydrateIdbImages(tbody);
  }

  function renderAdminCategoriesTable() {
    const tbody = document.getElementById('admin-categories-tbody');
    const badge = document.getElementById('admin-cats-count-badge');
    if (badge) badge.textContent = String(state.catalog.categories.length);
    if (!tbody) return;
    tbody.innerHTML = state.catalog.categories.map((c, i) => {
      const cnt = state.index.catCounts.get(c.name) || 0;
      return `
        <tr class="hover:bg-brand-50/30">
          <td class="px-4 py-2.5">
            <div class="font-bold text-charcoal-900">${escapeHtml(c.name)}</div>
            <div class="text-[11px] text-zinc-500">${cnt} model${cnt === 1 ? '' : 's'}</div>
          </td>
          <td class="px-4 py-2.5 text-right whitespace-nowrap">
            <button type="button" data-edit-cat="${i}" class="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white font-bold text-[11px] cursor-pointer mr-1">Edit</button>
            <button type="button" data-del-cat="${i}" class="px-2.5 py-1 rounded-lg bg-red-50 text-red-700 hover:bg-red-600 hover:text-white font-bold text-[11px] cursor-pointer">Delete</button>
          </td>
        </tr>
      `;
    }).join('');
  }

  function populateSettingsForm() {
    const s = getSiteSettings();
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
    set('set-business-name', s.businessName);
    set('set-tagline', s.tagline);
    set('set-phone', s.phone);
    set('set-email', s.email);
    set('set-instagram', s.instagram);
    set('set-hours', s.hours);
    set('set-address', s.address);
    set('set-domain', s.domain);
    set('set-maps-link', s.mapsLink);
    set('set-maps-embed', s.mapsEmbed);
    set('set-hero-badge', s.heroBadge);
    set('set-hero-line1', s.heroTitleLine1);
    set('set-hero-line2', s.heroTitleLine2);
    set('set-hero-subtitle', s.heroSubtitle);
  }

  /* ---------------- Bulk JSON / CSV Import ---------------- */
  function parseCsvText(text) {
    const rows = [];
    let row = [];
    let cell = '';
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const nx = text[i + 1];
      if (inQuotes) {
        if (ch === '"' && nx === '"') { cell += '"'; i++; }
        else if (ch === '"') inQuotes = false;
        else cell += ch;
      } else {
        if (ch === '"') inQuotes = true;
        else if (ch === ',') { row.push(cell); cell = ''; }
        else if (ch === '\r' && nx === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; i++; }
        else if (ch === '\n' || ch === '\r') { row.push(cell); rows.push(row); row = []; cell = ''; }
        else cell += ch;
      }
    }
    if (cell.length || row.length) { row.push(cell); rows.push(row); }
    if (rows.length < 2) return [];
    const headers = rows[0].map((h) => h.trim());
    const out = [];
    for (let r = 1; r < rows.length; r++) {
      const cols = rows[r];
      if (cols.every((c) => !c.trim())) continue;
      const obj = {};
      headers.forEach((h, idx) => { obj[h] = (cols[idx] || '').trim(); });
      out.push(obj);
    }
    return out;
  }

  function normalizeImportedProduct(raw, i) {
    const pick = (...keys) => {
      for (const k of keys) {
        if (raw[k] !== undefined && raw[k] !== null && String(raw[k]).trim() !== '') return raw[k];
      }
      return '';
    };
    const imgRaw = pick('image', 'Image', 'imageUrl', 'photo');
    let imgList = [];
    if (Array.isArray(imgRaw)) imgList = imgRaw.map((u) => String(u).trim()).filter(Boolean);
    else if (typeof imgRaw === 'string' && imgRaw) imgList = [imgRaw.trim()];
    let brand = String(pick('brand', 'brandName', 'manufacturer') || 'IKONIX').trim();
    if (/^Myron\s+L/i.test(brand)) brand = 'Myron L Company';
    else if (brand === 'PCE') brand = 'PCE Instruments';
    let cat = String(pick('category', 'categoryName', 'type') || 'Accessories').trim();
    if (cat === 'Battery Tester') cat = 'Battery Testers';
    else if (cat === 'Noice Monitoring') cat = 'Noise Monitoring';
    const model = String(pick('model', 'modelNumber', 'sku') || '').trim();
    const name = String(pick('name', 'productName', 'title') || `${brand} ${model}`).trim();
    const pdf = String(pick('pdf', 'pdfFile', 'datasheet', 'pdfUrl') || '').trim();
    const stockVal = raw.stock;
    const statusRaw = String(pick('status', 'availability') || '').trim();
    const status = (stockVal !== undefined && Number(stockVal) <= 0) || /out of stock/i.test(statusRaw) ? 'Out of Stock' : 'In Stock';
    const obj = {
      id: String(pick('id', '_id') || `imp-${Date.now()}-${i}`),
      name, brand, category: cat, model,
      price: Number(pick('price', 'priceAED') || 0) || 0,
      status,
      featured: !!raw.featured,
      createdAt: String(pick('createdAt') || new Date().toISOString()),
      image: imgList[0] || '',
      pdf,
      pdfName: pdf ? `${(model || 'product').replace(/[^a-zA-Z0-9._-]+/g, '-')}-datasheet.pdf` : '',
      description: String(pick('description', 'productDescription', 'shortDescription') || name).trim(),
      specs: raw.specs && typeof raw.specs === 'object' ? raw.specs : { Brand: brand, Model: model }
    };
    if (imgList.length > 1) obj.images = imgList;
    return obj;
  }

  function openBulkImportModal() {
    state.pendingBulkImport = null;
    document.getElementById('bulk-import-preview')?.classList.add('hidden');
    document.getElementById('bulk-import-error')?.classList.add('hidden');
    document.getElementById('bulk-import-confirm').disabled = true;
    document.getElementById('bulk-import-file-label').innerHTML = 'Click to select or drop a <span class="text-brand-600">.json</span> or <span class="text-brand-600">.csv</span> file';
    const m = document.getElementById('admin-import-modal');
    m.classList.remove('hidden');
    requestAnimationFrame(() => m.classList.add('open'));
    document.body.style.overflow = 'hidden';
  }

  async function handleBulkImportFile(file) {
    const errEl = document.getElementById('bulk-import-error');
    const prevEl = document.getElementById('bulk-import-preview');
    errEl.classList.add('hidden');
    try {
      const text = await file.text();
      let items = [];
      if (/\.csv$/i.test(file.name)) items = parseCsvText(text);
      else {
        const parsed = safeJsonParse(text);
        items = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.products) ? parsed.products : []);
      }
      if (!items.length) throw new Error('No product records detected in this file.');
      const normalized = items.map((x, i) => normalizeImportedProduct(x, i));
      state.pendingBulkImport = normalized;
      document.getElementById('bulk-import-file-label').textContent = `Ready: ${file.name}`;
      document.getElementById('bi-stat-total').textContent = normalized.length.toLocaleString();
      document.getElementById('bi-stat-images').textContent = normalized.filter((x) => x.image).length.toLocaleString();
      document.getElementById('bi-stat-pdfs').textContent = normalized.filter((x) => x.pdf).length.toLocaleString();
      document.getElementById('bi-stat-prices').textContent = normalized.filter((x) => hasValidPrice(x.price)).length.toLocaleString();
      document.getElementById('bi-sample-rows').innerHTML = normalized.slice(0, 5).map((x) => `
        <div class="px-3.5 py-2 flex items-center justify-between gap-3">
          <span class="font-semibold truncate">${escapeHtml(x.name)}</span>
          <span class="text-zinc-400 shrink-0">${escapeHtml(x.brand)} &bull; ${escapeHtml(x.model)}</span>
        </div>
      `).join('');
      prevEl.classList.remove('hidden');
      document.getElementById('bulk-import-confirm').disabled = false;
      document.getElementById('bulk-import-confirm-label').textContent = `Import ${normalized.length.toLocaleString()} Products`;
    } catch (e) {
      errEl.textContent = `Import error: ${e.message}`;
      errEl.classList.remove('hidden');
    }
  }

  function executeBulkImport() {
    if (!state.pendingBulkImport || !state.pendingBulkImport.length) return;
    const mode = document.querySelector('input[name="bi-mode"]:checked')?.value || 'merge';
    const syncMeta = document.getElementById('bi-sync-meta')?.checked;
    if (mode === 'replace') {
      state.catalog.products = state.pendingBulkImport;
    } else {
      const map = new Map(state.catalog.products.map((p) => [p.id, p]));
      for (const p of state.pendingBulkImport) map.set(p.id, p);
      state.catalog.products = Array.from(map.values());
    }
    if (syncMeta) {
      const catNames = new Set(state.catalog.categories.map((c) => c.name));
      const brandNames = new Set(state.catalog.brands.map((b) => b.name));
      for (const p of state.pendingBulkImport) {
        if (p.category && !catNames.has(p.category)) {
          catNames.add(p.category);
          state.catalog.categories.push({ name: p.category, group: 'calibration', featured: false, image: 'images/multimeter.jpg', description: p.category });
        }
        if (p.brand && !brandNames.has(p.brand)) {
          brandNames.add(p.brand);
          state.catalog.brands.push({ name: p.brand, origin: 'GLOBAL', accent: '#ea580c', logo: '', tagline: p.brand, specialty: p.category });
        }
      }
      saveMeta();
    }
    state.productsLoaded = true;
    state.loadError = '';
    rebuildIndex();
    saveProductsAsync(true);
    closeModal('admin-import-modal');
    showToast(`Imported ${state.pendingBulkImport.length.toLocaleString()} products into IndexedDB!`);
    state.pendingBulkImport = null;
    refreshActiveViews();
  }

  /* ---------------- Single-Shot Event Binding (ZERO duplicate listeners!) ---------------- */
  function bindEvents() {
    // Global click delegation for navigation, cards, pagination & admin tables
    document.addEventListener('click', (e) => {
      const routeEl = e.target.closest('[data-route]');
      if (routeEl) {
        e.preventDefault();
        navigate(routeEl.getAttribute('data-route'));
        return;
      }
      const viewProd = e.target.closest('[data-view-product]');
      if (viewProd) { openProductModal(viewProd.getAttribute('data-view-product')); return; }

      const searchPick = e.target.closest('[data-search-pick]');
      if (searchPick) {
        document.getElementById('global-search-results')?.classList.add('hidden');
        document.getElementById('mobile-search-results')?.classList.add('hidden');
        openProductModal(searchPick.getAttribute('data-search-pick'));
        return;
      }
      const viewAll = e.target.closest('[data-search-view-all]');
      if (viewAll) {
        const qVal = viewAll.getAttribute('data-search-view-all') || '';
        clearAllFilters();
        state.filters.search = qVal;
        state.filters.sort = 'relevance';
        const sortSel = document.getElementById('sort-select');
        if (sortSel) sortSel.value = 'relevance';
        const cs = document.getElementById('catalog-search-input'); if (cs) cs.value = qVal;
        const gs = document.getElementById('global-search-input'); if (gs) gs.value = qVal;
        const ms = document.getElementById('mobile-search-input'); if (ms) ms.value = qVal;
        document.getElementById('global-search-results')?.classList.add('hidden');
        document.getElementById('mobile-search-results')?.classList.add('hidden');
        navigate('products', { preserveFilters: true });
        return;
      }
      if (e.target.closest('[data-open-login]')) {
        document.getElementById('mobile-menu')?.classList.add('hidden');
        if (state.isAdmin) navigate('admin'); else openLoginModal();
        return;
      }

      const homeCat = e.target.closest('[data-home-cat],[data-open-cat],[data-footer-cat]');
      if (homeCat) {
        e.preventDefault();
        const cName = homeCat.getAttribute('data-home-cat') || homeCat.getAttribute('data-open-cat') || homeCat.getAttribute('data-footer-cat');
        const seo = getCategorySeoRecord(cName);
        const slug = seo?.urlSlug || slugify(cName);
        const pm = document.getElementById('product-modal');
        if (pm && !pm.classList.contains('hidden')) closeModal('product-modal');
        clearAllFilters();
        state.filters.categories.add(cName);
        navigate('products', { preserveFilters: true, skipSeo: true, skipHistory: true });
        setBrowserUrl(`/category/${slug}`, false);
        return;
      }
      const homeBrand = e.target.closest('[data-home-brand],[data-open-brand],[data-strip-brand]');
      if (homeBrand) {
        clearAllFilters();
        state.filters.brands.add(homeBrand.getAttribute('data-home-brand') || homeBrand.getAttribute('data-open-brand') || homeBrand.getAttribute('data-strip-brand'));
        navigate('products', { preserveFilters: true });
        return;
      }

      const prodPageBtn = e.target.closest('[data-prod-page]');
      if (prodPageBtn && !prodPageBtn.disabled) {
        state.productsPage = Number(prodPageBtn.getAttribute('data-prod-page'));
        state.productsExtraLoaded = 0;
        renderProductsView();
        document.getElementById('products-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (e.target.closest('#products-load-more-btn')) {
        appendNextProductsBatch();
        return;
      }
      const adminPageBtn = e.target.closest('[data-admin-page]');
      if (adminPageBtn && !adminPageBtn.disabled) {
        state.adminProductsPage = Number(adminPageBtn.getAttribute('data-admin-page'));
        renderAdminProductsTable();
        return;
      }

      // Filter chip removals
      const rmCat = e.target.closest('[data-rm-cat]');
      if (rmCat) { state.filters.categories.delete(rmCat.getAttribute('data-rm-cat')); state.productsPage = 1; state.productsExtraLoaded = 0; renderFilterSidebars(); renderProductsView(); return; }
      const rmBrand = e.target.closest('[data-rm-brand]');
      if (rmBrand) { state.filters.brands.delete(rmBrand.getAttribute('data-rm-brand')); state.productsPage = 1; state.productsExtraLoaded = 0; renderFilterSidebars(); renderProductsView(); return; }
      if (e.target.closest('[data-rm-avail]')) { state.filters.availability = 'all'; state.productsPage = 1; renderFilterSidebars(); renderProductsView(); return; }
      if (e.target.closest('[data-rm-search]')) {
        state.filters.search = '';
        ['catalog-search-input', 'global-search-input', 'mobile-search-input'].forEach((id) => {
          const el = document.getElementById(id); if (el) el.value = '';
        });
        state.productsPage = 1; state.productsExtraLoaded = 0;
        renderProductsView(); return;
      }

      // Category pill tabs
      const pill = e.target.closest('[data-cat-group]');
      if (pill) {
        state.catGroupFilter = pill.getAttribute('data-cat-group');
        document.querySelectorAll('[data-cat-group]').forEach((b) => b.classList.toggle('active', b === pill));
        renderCategoriesView();
        return;
      }

      // Admin tabs
      const adminTab = e.target.closest('[data-admin-tab]');
      if (adminTab) {
        state.adminTab = adminTab.getAttribute('data-admin-tab');
        document.querySelectorAll('[data-admin-tab]').forEach((b) => b.classList.toggle('active', b === adminTab));
        document.querySelectorAll('.admin-tab-panel').forEach((p) => p.classList.toggle('active', p.id === `admin-tab-${state.adminTab}`));
        renderAdminView();
        return;
      }

      // Admin product actions
      const editProd = e.target.closest('[data-edit-prod]');
      if (editProd) { editProduct(editProd.getAttribute('data-edit-prod')); return; }
      const delProd = e.target.closest('[data-del-prod]');
      if (delProd) {
        const id = delProd.getAttribute('data-del-prod');
        if (confirm('Delete this product?')) {
          state.catalog.products = state.catalog.products.filter((p) => p.id !== id);
          rebuildIndex();
          saveProductsAsync(true);
          renderAdminView();
          showToast('Product deleted');
        }
        return;
      }

      // Admin brand actions
      const editBrand = e.target.closest('[data-edit-brand]');
      if (editBrand) {
        const idx = Number(editBrand.getAttribute('data-edit-brand'));
        const b = state.catalog.brands[idx];
        if (!b) return;
        document.getElementById('brand-edit-index').value = String(idx);
        document.getElementById('brand-name-input').value = b.name || '';
        document.getElementById('brand-origin-input').value = b.origin || '';
        document.getElementById('brand-accent-input').value = b.accent || '#ea580c';
        document.getElementById('brand-accent-picker').value = b.accent || '#ea580c';
        document.getElementById('brand-tagline-input').value = b.tagline || '';
        document.getElementById('brand-specialty-input').value = b.specialty || '';
        document.getElementById('brand-logo-url-input').value = b.logo || '';
        document.getElementById('brand-submit-label').textContent = 'Save Brand';
        document.getElementById('brand-cancel-edit').classList.remove('hidden');
        document.getElementById('brand-clear-logo').classList.toggle('hidden', !b.logo);
        return;
      }
      const delBrand = e.target.closest('[data-del-brand]');
      if (delBrand) {
        const idx = Number(delBrand.getAttribute('data-del-brand'));
        if (confirm('Delete this brand?')) {
          state.catalog.brands.splice(idx, 1);
          saveMeta();
          renderAdminBrandsTable();
          showToast('Brand deleted');
        }
        return;
      }

      // Admin category actions
      const editCat = e.target.closest('[data-edit-cat]');
      if (editCat) {
        const idx = Number(editCat.getAttribute('data-edit-cat'));
        const c = state.catalog.categories[idx];
        if (!c) return;
        document.getElementById('cat-edit-index').value = String(idx);
        document.getElementById('cat-name-input').value = c.name || '';
        document.getElementById('cat-desc-input').value = c.description || '';
        document.getElementById('cat-submit-label').textContent = 'Save Category';
        document.getElementById('cat-cancel-edit').classList.remove('hidden');
        return;
      }
      const delCat = e.target.closest('[data-del-cat]');
      if (delCat) {
        const idx = Number(delCat.getAttribute('data-del-cat'));
        if (confirm('Delete this category?')) {
          state.catalog.categories.splice(idx, 1);
          saveMeta();
          renderAdminCategoriesTable();
          showToast('Category deleted');
        }
        return;
      }

      // Close search dropdowns on outside click
      if (!e.target.closest('.search-pill') && !e.target.closest('.search-results-dropdown')) {
        document.getElementById('global-search-results')?.classList.add('hidden');
        document.getElementById('mobile-search-results')?.classList.add('hidden');
      }
    });

    // Header / Mobile buttons
    document.getElementById('mobile-menu-toggle')?.addEventListener('click', () => {
      document.getElementById('mobile-menu')?.classList.toggle('hidden');
    });
    document.getElementById('admin-nav-btn')?.addEventListener('click', () => {
      if (state.isAdmin) navigate('admin'); else openLoginModal();
    });

    // Global & Mobile live search (280ms debounced + cancels pending dropdown timer on submit/clear!)
    const gsIn = document.getElementById('global-search-input');
    const gsRes = document.getElementById('global-search-results');
    const gsClr = document.getElementById('global-search-clear');
    const msIn = document.getElementById('mobile-search-input');
    const msRes = document.getElementById('mobile-search-results');
    const msClr = document.getElementById('mobile-search-clear');
    const debouncedGs = gsIn && gsRes ? debounce(() => renderLiveSearchDropdown(gsIn, gsRes, gsClr)) : null;
    const debouncedMs = msIn && msRes ? debounce(() => renderLiveSearchDropdown(msIn, msRes, msClr)) : null;

    const runHeaderSearch = (rawQuery) => {
      const qVal = String(rawQuery || '').trim();
      debouncedGs?.cancel();
      debouncedMs?.cancel();
      clearAllFilters();
      state.filters.search = qVal;
      state.filters.sort = qVal ? 'relevance' : 'name-asc';
      const sortSel = document.getElementById('sort-select');
      if (sortSel) sortSel.value = state.filters.sort;
      ['catalog-search-input', 'global-search-input', 'mobile-search-input'].forEach((id) => {
        const el = document.getElementById(id); if (el) el.value = qVal;
      });
      if (gsClr) gsClr.classList.toggle('hidden', !qVal);
      if (msClr) msClr.classList.toggle('hidden', !qVal);
      if (gsRes) gsRes.classList.add('hidden');
      if (msRes) msRes.classList.add('hidden');
      navigate('products', { preserveFilters: true });
    };

    if (gsIn && gsRes && debouncedGs) {
      gsIn.addEventListener('input', debouncedGs);
      gsIn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); runHeaderSearch(gsIn.value); }
      });
      gsClr?.addEventListener('click', () => { debouncedGs.cancel(); gsIn.value = ''; renderLiveSearchDropdown(gsIn, gsRes, gsClr); });
      document.getElementById('global-search-submit')?.addEventListener('click', () => runHeaderSearch(gsIn.value));
    }
    if (msIn && msRes && debouncedMs) {
      msIn.addEventListener('input', debouncedMs);
      msIn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); runHeaderSearch(msIn.value); }
      });
      msClr?.addEventListener('click', () => { debouncedMs.cancel(); msIn.value = ''; renderLiveSearchDropdown(msIn, msRes, msClr); });
      document.getElementById('mobile-search-submit')?.addEventListener('click', () => runHeaderSearch(msIn.value));
    }

    // Products Sidebar Filters (Event Delegation — instant O(1) count reuse!)
    document.getElementById('filter-categories-list')?.addEventListener('change', (e) => {
      const cb = e.target.closest('.filter-cat-cb');
      if (!cb) return;
      if (cb.checked) state.filters.categories.add(cb.value); else state.filters.categories.delete(cb.value);
      state.productsPage = 1; state.productsExtraLoaded = 0;
      renderProductsView();
    });
    document.getElementById('filter-brands-list')?.addEventListener('change', (e) => {
      const cb = e.target.closest('.filter-brand-cb');
      if (!cb) return;
      if (cb.checked) state.filters.brands.add(cb.value); else state.filters.brands.delete(cb.value);
      state.productsPage = 1; state.productsExtraLoaded = 0;
      renderProductsView();
    });
    document.getElementById('filter-price-list')?.addEventListener('change', (e) => {
      const cb = e.target.closest('.filter-price-cb');
      if (!cb) return;
      if (cb.checked) state.filters.prices.add(cb.value); else state.filters.prices.delete(cb.value);
      state.productsPage = 1; state.productsExtraLoaded = 0;
      renderProductsView();
    });
    document.getElementById('filter-availability-list')?.addEventListener('change', (e) => {
      const cb = e.target.closest('.filter-avail-cb');
      if (!cb) return;
      state.filters.availability = cb.value;
      document.querySelectorAll('.filter-avail-cb').forEach((other) => { other.checked = other.value === cb.value; });
      state.productsPage = 1; state.productsExtraLoaded = 0;
      renderProductsView();
    });

    document.getElementById('sort-select')?.addEventListener('change', (e) => {
      state.filters.sort = e.target.value;
      state.productsPage = 1; state.productsExtraLoaded = 0;
      renderProductsView();
    });
    document.getElementById('products-per-page')?.addEventListener('change', (e) => {
      state.productsPerPage = Number(e.target.value) || 20;
      state.productsPage = 1; state.productsExtraLoaded = 0;
      renderProductsView();
    });
    document.getElementById('catalog-search-input')?.addEventListener('input', debounce((e) => {
      state.filters.search = e.target.value;
      const sortSel = document.getElementById('sort-select');
      if (state.filters.search.trim() && (state.filters.sort === 'name-asc' || state.filters.sort === 'relevance')) {
        state.filters.sort = 'relevance';
        if (sortSel) sortSel.value = 'relevance';
      } else if (!state.filters.search.trim() && state.filters.sort === 'relevance') {
        state.filters.sort = 'name-asc';
        if (sortSel) sortSel.value = 'name-asc';
      }
      state.productsPage = 1; state.productsExtraLoaded = 0;
      renderProductsView();
    }));
    document.getElementById('clear-filters-btn')?.addEventListener('click', () => { clearAllFilters(); renderFilterSidebars(); renderProductsView(); });
    document.getElementById('empty-reset-btn')?.addEventListener('click', () => { clearAllFilters(); renderFilterSidebars(); renderProductsView(); });

    // Mobile filter drawer
    const fSide = document.getElementById('filter-sidebar');
    const fBack = document.getElementById('mobile-filter-backdrop');
    document.getElementById('mobile-filter-open')?.addEventListener('click', () => { fSide?.classList.add('open'); fBack?.classList.remove('hidden'); });
    document.getElementById('mobile-filter-close')?.addEventListener('click', () => { fSide?.classList.remove('open'); fBack?.classList.add('hidden'); });
    fBack?.addEventListener('click', () => { fSide?.classList.remove('open'); fBack?.classList.add('hidden'); });

    // Brands search (280ms debounced)
    document.getElementById('brands-search-input')?.addEventListener('input', debounce((e) => {
      state.brandsSearch = e.target.value;
      renderBrandsView();
    }));

    // Admin search (280ms debounced)
    document.getElementById('admin-table-search')?.addEventListener('input', debounce((e) => {
      state.adminSearch = e.target.value;
      state.adminProductsPage = 1;
      renderAdminProductsTable();
    }));

    // Modals close / back / home buttons & backdrop clicks
    document.getElementById('product-modal-close')?.addEventListener('click', () => closeModal('product-modal'));
    document.getElementById('product-modal-back')?.addEventListener('click', () => {
      if (state.previousRoutePath && !state.previousRoutePath.includes('/product-view/')) {
        closeModal('product-modal');
      } else {
        navigate('home');
      }
    });
    document.getElementById('product-modal-home')?.addEventListener('click', () => navigate('home'));
    document.getElementById('product-modal')?.addEventListener('click', (e) => { if (e.target.id === 'product-modal') closeModal('product-modal'); });
    document.getElementById('admin-login-close')?.addEventListener('click', () => closeModal('admin-login-modal'));
    document.getElementById('admin-login-modal')?.addEventListener('click', (e) => { if (e.target.id === 'admin-login-modal') closeModal('admin-login-modal'); });

    // Video modal
    document.getElementById('home-video-play-btn')?.addEventListener('click', () => {
      const m = document.getElementById('video-modal');
      const ifr = document.getElementById('video-modal-iframe');
      if (ifr) ifr.src = ifr.getAttribute('data-video-src');
      m.classList.remove('hidden');
      requestAnimationFrame(() => m.classList.add('open'));
      document.body.style.overflow = 'hidden';
    });
    const closeVideo = () => {
      const ifr = document.getElementById('video-modal-iframe');
      if (ifr) ifr.src = '';
      closeModal('video-modal');
    };
    document.getElementById('video-modal-close')?.addEventListener('click', closeVideo);
    document.getElementById('video-modal')?.addEventListener('click', (e) => { if (e.target.id === 'video-modal') closeVideo(); });

    // Escape key closes any open modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('product-modal');
        closeModal('admin-login-modal');
        closeModal('admin-import-modal');
        closeVideo();
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target?.matches?.('article[data-view-product]')) {
        e.preventDefault();
        openProductModal(e.target.getAttribute('data-view-product'));
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target?.matches?.('article[data-open-cat]')) {
        e.preventDefault();
        clearAllFilters();
        state.filters.categories.add(e.target.getAttribute('data-open-cat'));
        navigate('products', { preserveFilters: true });
      }
    });

    // Admin Login Form
    document.getElementById('admin-login-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const u = (document.getElementById('login-username')?.value || '').trim();
      const p = (document.getElementById('login-password')?.value || '').trim();
      const err = document.getElementById('login-error');
      if (u === ADMIN_DEFAULT_USER && p === ADMIN_DEFAULT_PASS) {
        state.isAdmin = true;
        sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
        err?.classList.add('hidden');
        closeModal('admin-login-modal');
        updateAdminNavButton();
        navigate('admin');
        showToast('Signed in to Admin Dashboard');
      } else {
        if (err) { err.textContent = 'Invalid username or password.'; err.classList.remove('hidden'); }
      }
    });

    document.getElementById('admin-logout-btn')?.addEventListener('click', () => {
      state.isAdmin = false;
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
      updateAdminNavButton();
      navigate('home');
      showToast('Logged out');
    });

    // Admin Product Form
    document.getElementById('admin-add-spec-row')?.addEventListener('click', () => addSpecRow());
    document.getElementById('admin-cancel-edit')?.addEventListener('click', resetProductForm);
    document.getElementById('admin-photo-input')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      state.pendingPhotoFile = f;
      document.getElementById('admin-photo-label').textContent = f.name;
      const url = URL.createObjectURL(f);
      document.getElementById('admin-photo-preview-wrap').innerHTML = `<img src="${url}" class="w-full h-full object-contain" />`;
    });
    document.getElementById('admin-pdf-input')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      state.pendingPdfFile = f;
      document.getElementById('admin-pdf-label').textContent = f.name;
    });
    document.getElementById('admin-product-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const editId = document.getElementById('admin-edit-id').value;
      const existing = editId ? state.index.idMap.get(editId) : null;
      const id = editId || `prod-${Date.now()}`;
      let imageRef = existing ? existing.image : '';
      let pdfRef = existing ? existing.pdf : '';
      let pdfName = existing ? existing.pdfName : '';
      if (state.pendingPhotoFile) {
        const key = `img-${id}`;
        await idbPut(IDB_MEDIA_STORE, key, state.pendingPhotoFile);
        imageRef = `idb:${key}`;
        state.mediaUrlCache.delete(imageRef);
      }
      if (state.pendingPdfFile) {
        const key = `pdf-${id}`;
        await idbPut(IDB_MEDIA_STORE, key, state.pendingPdfFile);
        pdfRef = `idb:${key}`;
        pdfName = state.pendingPdfFile.name;
      }
      const specs = {};
      document.querySelectorAll('#admin-specs-container .spec-row').forEach((row) => {
        const k = row.querySelector('.spec-k')?.value.trim();
        const v = row.querySelector('.spec-v')?.value.trim();
        if (k) specs[k] = v;
      });
      const rec = {
        id,
        name: document.getElementById('admin-name').value.trim(),
        brand: document.getElementById('admin-brand').value.trim(),
        model: document.getElementById('admin-model').value.trim(),
        price: Number(document.getElementById('admin-price').value) || 0,
        status: document.getElementById('admin-status').value,
        category: document.getElementById('admin-category').value,
        description: document.getElementById('admin-description').value.trim(),
        featured: document.getElementById('admin-featured').checked,
        createdAt: existing ? existing.createdAt : new Date().toISOString(),
        image: imageRef,
        pdf: pdfRef,
        pdfName,
        specs
      };
      if (existing) {
        const idx = state.catalog.products.findIndex((x) => x.id === editId);
        if (idx >= 0) state.catalog.products[idx] = { ...existing, ...rec };
      } else {
        state.catalog.products.unshift(rec);
      }
      rebuildIndex();
      saveProductsAsync(true);
      resetProductForm();
      renderAdminView();
      showToast(existing ? 'Product updated!' : 'Product added!');
    });

    // Admin Brand Form
    document.getElementById('brand-accent-picker')?.addEventListener('input', (e) => { document.getElementById('brand-accent-input').value = e.target.value; });
    document.getElementById('brand-logo-input')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.pendingBrandLogoData = reader.result;
        document.getElementById('brand-logo-label').textContent = f.name;
        document.getElementById('brand-logo-preview-wrap').innerHTML = `<img src="${reader.result}" class="w-full h-full object-contain" />`;
        document.getElementById('brand-clear-logo').classList.remove('hidden');
      };
      reader.readAsDataURL(f);
    });
    document.getElementById('brand-clear-logo')?.addEventListener('click', () => {
      state.pendingBrandLogoData = '';
      document.getElementById('brand-logo-url-input').value = '';
      document.getElementById('brand-logo-preview-wrap').innerHTML = `<i data-lucide="image-plus" class="w-5 h-5 text-zinc-400"></i>`;
      document.getElementById('brand-clear-logo').classList.add('hidden');
      refreshIcons();
    });
    document.getElementById('admin-brand-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const idxRaw = document.getElementById('brand-edit-index').value;
      const logoVal = state.pendingBrandLogoData !== undefined ? state.pendingBrandLogoData : document.getElementById('brand-logo-url-input').value.trim();
      const obj = {
        name: document.getElementById('brand-name-input').value.trim(),
        origin: document.getElementById('brand-origin-input').value.trim(),
        accent: document.getElementById('brand-accent-input').value.trim() || '#ea580c',
        tagline: document.getElementById('brand-tagline-input').value.trim(),
        specialty: document.getElementById('brand-specialty-input').value.trim(),
        logo: logoVal
      };
      if (idxRaw !== '') state.catalog.brands[Number(idxRaw)] = obj;
      else state.catalog.brands.push(obj);
      state.pendingBrandLogoData = undefined;
      saveMeta();
      document.getElementById('admin-brand-form').reset();
      document.getElementById('brand-edit-index').value = '';
      document.getElementById('brand-submit-label').textContent = 'Add Brand';
      document.getElementById('brand-cancel-edit').classList.add('hidden');
      renderAdminView();
      showToast('Brand saved!');
    });
    document.getElementById('brand-cancel-edit')?.addEventListener('click', () => {
      document.getElementById('admin-brand-form').reset();
      document.getElementById('brand-edit-index').value = '';
      document.getElementById('brand-submit-label').textContent = 'Add Brand';
      document.getElementById('brand-cancel-edit').classList.add('hidden');
      state.pendingBrandLogoData = undefined;
    });

    // Admin Category Form
    document.getElementById('admin-category-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const idxRaw = document.getElementById('cat-edit-index').value;
      const obj = {
        name: document.getElementById('cat-name-input').value.trim(),
        description: document.getElementById('cat-desc-input').value.trim(),
        group: idxRaw !== '' ? (state.catalog.categories[Number(idxRaw)].group || 'calibration') : 'calibration',
        featured: idxRaw !== '' ? !!state.catalog.categories[Number(idxRaw)].featured : false,
        image: state.pendingCatImageData || (idxRaw !== '' ? state.catalog.categories[Number(idxRaw)].image : 'images/multimeter.jpg')
      };
      if (idxRaw !== '') state.catalog.categories[Number(idxRaw)] = obj;
      else state.catalog.categories.push(obj);
      state.pendingCatImageData = undefined;
      saveMeta();
      document.getElementById('admin-category-form').reset();
      document.getElementById('cat-edit-index').value = '';
      document.getElementById('cat-submit-label').textContent = 'Add Category';
      document.getElementById('cat-cancel-edit').classList.add('hidden');
      renderAdminView();
      showToast('Category saved!');
    });
    document.getElementById('cat-image-input')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.pendingCatImageData = reader.result;
        document.getElementById('cat-image-label').textContent = f.name;
      };
      reader.readAsDataURL(f);
    });

    // Admin Settings Form
    document.getElementById('admin-settings-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const g = (id) => document.getElementById(id)?.value.trim() || '';
      const phone = g('set-phone');
      state.catalog.settings = {
        ...state.catalog.settings,
        businessName: g('set-business-name'),
        tagline: g('set-tagline'),
        phone,
        whatsapp: phone.replace(/[^\dX]/g, '') || '97430405104',
        email: g('set-email'),
        instagram: g('set-instagram'),
        hours: g('set-hours'),
        address: g('set-address'),
        domain: g('set-domain'),
        mapsLink: g('set-maps-link'),
        mapsEmbed: g('set-maps-embed'),
        heroBadge: g('set-hero-badge'),
        heroTitleLine1: g('set-hero-line1'),
        heroTitleLine2: g('set-hero-line2'),
        heroSubtitle: g('set-hero-subtitle')
      };
      saveMeta();
      applySiteSettings();
      showToast('Qatar Site Settings saved!');
    });

    // Export JSON / Reset Cache / Bulk Import
    document.getElementById('admin-export-json')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify({ version: CATALOG_DATA_VERSION, ...state.catalog })], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      triggerDownload(url, 'ikonix-qatar-catalog.json');
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      showToast('Exported catalog JSON');
    });
    document.getElementById('admin-reset-catalog')?.addEventListener('click', async () => {
      if (!confirm('Reset and reload catalog from data/products.json?')) return;
      localStorage.removeItem(META_STORAGE_KEY);
      await idbDelete(IDB_CATALOG_STORE, IDB_PRODUCTS_KEY).catch(() => {});
      await loadProductsCatalog(true);
      showToast('Catalog reset & reloaded!');
    });
    document.getElementById('admin-bulk-import-btn')?.addEventListener('click', openBulkImportModal);
    document.getElementById('admin-bulk-import-inline-btn')?.addEventListener('click', openBulkImportModal);
    document.getElementById('bulk-import-close')?.addEventListener('click', () => closeModal('admin-import-modal'));
    document.getElementById('bulk-import-cancel')?.addEventListener('click', () => closeModal('admin-import-modal'));
    document.getElementById('bulk-import-file-input')?.addEventListener('change', (e) => {
      if (e.target.files?.[0]) handleBulkImportFile(e.target.files[0]);
    });
    document.getElementById('bulk-import-confirm')?.addEventListener('click', executeBulkImport);
    document.getElementById('bulk-import-sample-csv')?.addEventListener('click', () => {
      const csv = 'name,brand,category,model,price,status,image,pdf,description\n"Fluke 87V Industrial Multimeter","Fluke","Multimeters","87V",0,"In Stock","","","True-RMS industrial multimeter"';
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
      triggerDownload(url, 'ikonix-sample-import.csv');
      setTimeout(() => URL.revokeObjectURL(url), 3000);
    });

    // Contact Form
    document.getElementById('contact-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Thank you! Your enquiry has been recorded. For fastest reply, click Send via WhatsApp.');
      e.target.reset();
    });
    document.getElementById('contact-whatsapp-btn')?.addEventListener('click', () => {
      const f = document.getElementById('contact-form');
      const fd = new FormData(f);
      const text = `Hello ${getSiteSettings().businessName},\nName: ${fd.get('name') || '-'}\nMessage: ${fd.get('message') || 'General product enquiry'}`;
      window.open(makeWhatsAppUrl(text), '_blank', 'noopener');
    });

    // Global broken-image fallback (zero ugly broken image icons!)
    document.addEventListener('error', (e) => {
      const img = e.target;
      if (img && img.tagName === 'IMG' && !img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = '1';
        img.src = getFallbackImage();
      }
    }, true);

    const handleRouteFromBrowser = () => {
      const parsed = getCurrentRouteParsed();
      if (parsed.type === 'page') navigate(parsed.page, { preserveFilters: true, scroll: false, skipHistory: true });
      else applyDeepLink(parsed);
    };
    window.addEventListener('hashchange', handleRouteFromBrowser);
    window.addEventListener('popstate', handleRouteFromBrowser);

    // Admin Category SEO Editor events
    document.getElementById('seo-cat-select')?.addEventListener('change', (e) => populateCategorySeoForm(e.target.value));
    ['seo-field-title','seo-field-meta-desc','seo-field-slug','seo-field-focus-kw','seo-field-sec-kw','seo-field-canonical','seo-field-robots','seo-field-og-title','seo-field-og-desc','seo-field-og-image','seo-field-intro','seo-field-breadcrumb'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateCategorySeoLivePreview);
      document.getElementById(id)?.addEventListener('change', updateCategorySeoLivePreview);
    });
    document.getElementById('seo-save-btn')?.addEventListener('click', saveCategorySeoSettings);
    document.getElementById('seo-reset-btn')?.addEventListener('click', resetSelectedCategorySeo);
    document.getElementById('seo-export-btn')?.addEventListener('click', exportCategoriesSeoJson);
  }

  /* ---------------- IKONIX Copilot / AI Product Advisor (100% Client-Side, Zero API Keys) ---------------- */
  const COPILOT_STOPWORDS = new Set([
    'a','an','the','for','to','of','in','on','at','with','and','or','is','are','be','need','needs',
    'want','looking','find','show','me','my','our','we','i','you','your','best','good','right','job',
    'use','used','can','do','how','what','which','any','some','that','this','from','about','please',
    'unit','units','device','tool','tools','equipment','instrument','instruments','meter','tester','check',
    'measure','measuring','test','testing','application','applications','qatar','doha','wakrah','al','buy',
    'price','quote','get','have','does','difference','between','versus','vs','like','kind','type'
  ]);

  const COPILOT_INTENTS = [
    { keys: ['cooking oil','frying oil','fryer','kitchen oil','restaurant oil','oil tester','tpm'], terms: ['frying oil','cooking oil','testo 270','270'], categories: ['Food Safety'] },
    { keys: ['cold room','freezer','fridge','chiller','cold chain','vaccine','storage temp','pharma','warehouse temp'], terms: ['data logger','temperature logger','humidity logger','usb logger','wifi logger'], categories: ['Temperature Data Loggers','Humidity Meters'] },
    { keys: ['thermal camera','thermal imaging','infrared camera','hotspot','electrical inspection','panel inspection','ir camera'], terms: ['thermal camera','thermal imaging','infrared camera','flir','hikmicro'], categories: ['Thermal Imaging Cameras'] },
    { keys: ['digital multimeter','multimeter','dmm','voltage tester','continuity'], terms: ['multimeter','true rms','dmm'], categories: ['Multimeters'] },
    { keys: ['clamp meter','clamp','ac/dc current','ac current','dc current','amp clamp','leakage clamp'], terms: ['clamp meter','true rms clamp','current clamp'], categories: ['Clamp Meters'] },
    { keys: ['pressure calibrator','pressure pump','hand pump','deadweight','hydraulic pump','pneumatic pump'], terms: ['pressure calibrator','hand pump','digital pressure','additel','druck','adt'], categories: ['Calibration Tools','Pressure Meters & Manometers'] },
    { keys: ['loop calibrator','process calibrator','4-20ma','hart calibrator','multifunction calibrator'], terms: ['loop calibrator','process calibrator','multifunction','mA'], categories: ['Calibration Tools'] },
    { keys: ['flue gas','boiler','exhaust','combustion','furnace','emissions'], terms: ['flue gas','combustion','testo 310','testo 300','analyzer'], categories: ['Gas Detectors & Analyzers'] },
    { keys: ['airflow','air flow','duct','anemometer','ventilation','hvac','cfm','wind speed','air velocity'], terms: ['anemometer','air flow','vane','hot wire','balometer'], categories: ['Air Flow Meters'] },
    { keys: ['air quality','co2','iaq','indoor air','dust','particulate','pm2.5'], terms: ['air quality','co2','iaq','particulate'], categories: ['Air Quality Meters','Air Sampling'] },
    { keys: ['noise','sound level','decibel','acoustic','db meter','dosimeter'], terms: ['sound level','noise','decibel','acoustic','dosimeter'], categories: ['Sound Level Meters','Noise Monitoring'] },
    { keys: ['water quality','ph meter','tds','conductivity','orp','dissolved oxygen','salinity','water test'], terms: ['ph','conductivity','tds','dissolved oxygen','water'], categories: ['Water Quality'] },
    { keys: ['coating thickness','paint thickness','dft','ultrasonic thickness','metal thickness','wall thickness'], terms: ['thickness gauge','coating thickness','ultrasonic thickness','positector'], categories: ['Thickness Gauges','Surface Profile Gauges'] },
    { keys: ['vibration','bearing','rotating machinery','alignment','acceleration'], terms: ['vibration meter','vibrometer','acceleration'], categories: ['Vibration Meters'] },
    { keys: ['earth tester','ground tester','earth resistance','insulation','megohm','switchgear'], terms: ['insulation','earth','ground resistance','megohm'], categories: ['Insulation Testers','Resistances Testers'] },
    { keys: ['oscilloscope','waveform','signal','benchtop','logic analyzer'], terms: ['oscilloscope','waveform','spectrum analyzer','rigol','siglent'], categories: ['Oscilloscopes','Test Bench'] },
    { keys: ['power supply','dc supply','bench power','programmable supply'], terms: ['power supply','dc power','programmable'], categories: ['Power Supplies'] },
    { keys: ['power analyzer','power quality','harmonics','energy logger'], terms: ['power analyzer','power quality','energy'], categories: ['Power Analyzers'] },
    { keys: ['moisture','damp','wood moisture','concrete moisture','leak wall'], terms: ['moisture meter','pinless','damp'], categories: ['Moisture Meters'] },
    { keys: ['tachometer','rpm','motor speed','shaft speed'], terms: ['tachometer','rpm','stroboscope'], categories: ['Tachometers'] },
    { keys: ['light meter','lux','illuminance','led light','lighting'], terms: ['light meter','lux','illuminance'], categories: ['Light Meters'] },
    { keys: ['videoscope','borescope','endoscope','pipe inspection','camera probe'], terms: ['videoscope','borescope','inspection camera'], categories: ['Videoscopes'] },
    { keys: ['force gauge','push pull','tension','compression'], terms: ['force gauge','push pull','dynamometer'], categories: ['Force Gauges'] },
    { keys: ['battery tester','battery health','internal resistance','ups battery'], terms: ['battery tester','battery analyzer'], categories: ['Battery Testers'] },
    { keys: ['gas detector','h2s','ch4','toxic gas','combustible','gas leak'], terms: ['gas detector','gas leak','combustible','bw'], categories: ['Gas Detectors & Analyzers'] },
    { keys: ['heat stress','wbgt','heat index','outdoor worker'], terms: ['heat index','heat stress','wbgt','kestrel'], categories: ['Heat Index Meters'] },
    { keys: ['ndt','magnetic particle','crack','yoke','flaw detector'], terms: ['magnetic particle','yoke','ndt','arora'], categories: ['Magnetic Particle Testing'] },
    { keys: ['caliper','micrometer','dimensional','mitutoyo','dial gauge'], terms: ['caliper','micrometer','mitutoyo','kroeplin'], categories: ['Dimensional Metrology'] },
    { keys: ['food safety','haccp','hygiene','atp','thermometer food'], terms: ['food','hygiena','atp','cooking','frying'], categories: ['Food Safety','Analytical'] },
    { keys: ['refrigeration','manifold','ac gas','vacuum pump','hvac/r'], terms: ['manifold','refrigeration','vacuum','testo 550','testo 565'], categories: ['Refrigeration'] },
    { keys: ['infrared thermometer','ir thermometer','surface temp','thermometer','temperature probe'], terms: ['infrared thermometer','thermometer','temp probe','temperature'], categories: ['Temperature Measuring Instruments'] },
    { keys: ['humidity','hygrometer','dew point','rh'], terms: ['humidity','hygrometer','dew point'], categories: ['Humidity Meters'] }
  ];

  const copilotState = {
    open: false,
    initialized: false,
    lastQuery: '',
    lastMatches: [],
    lastBrandExcluded: new Set(),
    qty: '',
    leadContext: 'Product Enquiry'
  };

  function updateCopilotFabVisibility() {
    const fab = document.getElementById('copilot-fab');
    if (!fab) return;
    const hide = state.route === 'admin' || copilotState.open;
    fab.classList.toggle('hidden', hide);
  }

  function scrollCopilotToBottom() {
    const box = document.getElementById('copilot-messages');
    if (box) requestAnimationFrame(() => { box.scrollTop = box.scrollHeight; });
  }

  function appendCopilotMsg(html, role = 'bot') {
    const box = document.getElementById('copilot-messages');
    if (!box) return null;
    const wrap = document.createElement('div');
    if (role === 'user') {
      wrap.className = 'copilot-msg-user';
      wrap.textContent = html;
    } else {
      wrap.className = 'space-y-2.5';
      wrap.innerHTML = html;
    }
    box.appendChild(wrap);
    refreshIcons(wrap);
    hydrateIdbImages(wrap);
    scrollCopilotToBottom();
    return wrap;
  }

  function findCopilotMatches(rawQuery, opts = {}) {
    const q = String(rawQuery || '').toLowerCase().trim();
    const excludeBrands = opts.excludeBrands || new Set();
    const onlyBrand = opts.onlyBrand ? String(opts.onlyBrand).toLowerCase() : '';
    const limit = opts.limit || 4;
    if (!q || !state.catalog.products.length) return { matches: [], intentCategories: [], altBrands: [] };

    const matchedIntents = COPILOT_INTENTS.filter((it) => it.keys.some((k) => q.includes(k)));
    const intentCategories = new Set();
    const boostTerms = [];
    matchedIntents.forEach((it) => {
      it.categories.forEach((c) => intentCategories.add(c.toLowerCase()));
      it.terms.forEach((t) => boostTerms.push(t.toLowerCase()));
    });

    const rawTokens = q.replace(/[^a-z0-9./+\-\s]/g, ' ').split(/\s+/).filter((t) => t.length >= 2);
    const meaningful = rawTokens.filter((t) => !COPILOT_STOPWORDS.has(t));
    const tokens = meaningful.length ? meaningful : rawTokens;

    const prods = state.catalog.products;
    const hay = state.index.searchHaystack;
    const scored = [];

    for (let i = 0; i < prods.length; i++) {
      const p = prods[i];
      const brLow = String(p.brand || '').toLowerCase();
      if (onlyBrand && brLow !== onlyBrand) continue;
      if (excludeBrands.has(brLow)) continue;

      const nameLow = String(p.name || '').toLowerCase();
      const modelLow = String(p.model || '').toLowerCase();
      const catLow = String(p.category || '').toLowerCase();
      const h = hay[i] || `${nameLow} ${modelLow} ${brLow} ${catLow}`;

      let s = 0;
      if (intentCategories.has(catLow)) s += 55;
      for (let bt = 0; bt < boostTerms.length; bt++) {
        const term = boostTerms[bt];
        if (nameLow.includes(term)) s += 42;
        else if (h.includes(term)) s += 16;
      }
      if (modelLow && modelLow === q) s += 260;
      if (nameLow.includes(q) && q.length >= 3) s += 140;

      let tokenHits = 0;
      for (let t = 0; t < tokens.length; t++) {
        const tk = tokens[t];
        if (modelLow && modelLow.includes(tk)) { s += 70; tokenHits++; }
        else if (nameLow.includes(tk)) { s += 45; tokenHits++; }
        else if (brLow.includes(tk)) { s += 40; tokenHits++; }
        else if (catLow.includes(tk)) { s += 30; tokenHits++; }
        else if (h.includes(tk)) { s += 12; tokenHits++; }
      }
      if (s <= 0) continue;
      if (tokens.length > 1 && tokenHits === tokens.length) s += 35;
      if (p.image && /^https?:\/\//i.test(p.image)) s += 6;
      if (p.pdf) s += 4;
      if (p.status === 'In Stock') s += 3;
      scored.push({ p, s });
    }

    scored.sort((a, b) => (b.s - a.s) || (a.p.name || '').localeCompare(b.p.name || ''));

    // Diversify top picks across brands when showing general results
    const matches = [];
    const seenBrandCounts = new Map();
    for (let i = 0; i < scored.length && matches.length < limit; i++) {
      const item = scored[i].p;
      const bKey = String(item.brand || '').toLowerCase();
      const bCnt = seenBrandCounts.get(bKey) || 0;
      if (!onlyBrand && matches.length < 3 && bCnt >= 2 && scored.length > limit * 2) continue;
      matches.push(item);
      seenBrandCounts.set(bKey, bCnt + 1);
    }
    if (matches.length < limit) {
      for (let i = 0; i < scored.length && matches.length < limit; i++) {
        if (!matches.includes(scored[i].p)) matches.push(scored[i].p);
      }
    }

    // Gather up to 5 alternative brand names matching the query
    const shownBrands = new Set(matches.map((m) => String(m.brand || '').toLowerCase()));
    const altBrands = [];
    const seenAlt = new Set();
    for (let i = 0; i < scored.length && altBrands.length < 5; i++) {
      const bn = String(scored[i].p.brand || '').trim();
      const bl = bn.toLowerCase();
      if (bn && !shownBrands.has(bl) && !seenAlt.has(bl)) {
        seenAlt.add(bl);
        altBrands.push(bn);
      }
    }

    return { matches, intentCategories: Array.from(intentCategories), altBrands };
  }

  function renderCopilotProductCard(p) {
    const imgUrl = getFastImgSrc(p.image);
    const refAttr = p.image && p.image.startsWith('idb:') ? `data-media-ref="${escapeHtml(p.image)}"` : '';
    const hasPrice = hasValidPrice(p.price);
    const priceText = hasPrice ? formatPriceAED(p.price) : 'Request Quote';
    const qtyNote = copilotState.qty ? `\n• Quantity: ${copilotState.qty}` : '';
    const prodSlug = state.index.idToSlug.get(p.id) || slugify(p.name || p.model || p.id);
    const waMsg = `Hello IKONIX Calibration Qatar,\nI used the IKONIX Product Advisor and would like a quote for:\n\n• Product: ${p.name}\n• Brand: ${p.brand}\n• Model: ${p.model || '-'}${qtyNote}\n• Link: ${SITE_BASE_URL}/product-view/${prodSlug}`;
    return `
      <div class="copilot-product-card">
        <div class="flex items-start gap-2.5">
          <div class="w-16 h-16 rounded-lg bg-zinc-50 border border-zinc-200 flex items-center justify-center p-1 shrink-0 overflow-hidden">
            <img src="${escapeHtml(imgUrl)}" ${refAttr} alt="${escapeHtml(p.brand)} ${escapeHtml(p.name)} in Qatar" loading="lazy" decoding="async" class="max-w-full max-h-full object-contain" />
          </div>
          <div class="min-w-0 flex-1">
            <div class="text-[10px] font-extrabold uppercase tracking-wide text-brand-600 truncate">${escapeHtml(p.brand)}</div>
            <div class="text-xs font-bold text-charcoal-900 leading-snug line-clamp-2">${escapeHtml(p.name)}</div>
            <div class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              ${p.model ? `<span class="text-[10px] font-mono text-zinc-500 truncate">${escapeHtml(p.model)}</span>` : ''}
              <span class="text-[11px] font-extrabold ${hasPrice ? 'text-brand-600' : 'text-zinc-600'}">${escapeHtml(priceText)}</span>
            </div>
          </div>
        </div>
        <div class="mt-2.5 flex flex-wrap items-center gap-1.5">
          <button type="button" data-copilot-view="${escapeHtml(p.id)}" class="flex-1 min-w-[88px] px-2.5 py-1.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white text-[10px] font-bold transition cursor-pointer">View Product</button>
          <a href="${makeWhatsAppUrl(waMsg)}" target="_blank" rel="noopener" class="flex-1 min-w-[110px] inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold transition">Request Quote (WhatsApp)</a>
          <button type="button" data-copilot-compare="${escapeHtml(p.brand)}" class="w-full px-2.5 py-1 rounded-full border border-zinc-200 hover:border-brand-600 text-zinc-600 hover:text-brand-600 text-[10px] font-bold transition cursor-pointer">Compare / Alternative Brands</button>
        </div>
      </div>
    `;
  }

  function appendCopilotLeadForm(reason = 'Product Enquiry') {
    copilotState.leadContext = reason;
    const summaryBits = [];
    if (copilotState.lastQuery) summaryBits.push(`Need: ${copilotState.lastQuery}`);
    if (copilotState.qty) summaryBits.push(`Qty: ${copilotState.qty}`);
    const contextText = summaryBits.length ? summaryBits.join(' • ') : reason;
    appendCopilotMsg(`
      <div class="copilot-msg-bot border-brand-200 bg-brand-50/40">
        <div class="font-heading font-extrabold text-xs text-charcoal-900 mb-1">${escapeHtml(reason)} — Quick Details</div>
        <p class="text-[11px] text-zinc-600 mb-2.5">Share your details and our Al Wakrah, Qatar team will reply with QAR pricing &amp; availability. (${escapeHtml(contextText)})</p>
        <form class="copilot-lead-form space-y-2">
          <input name="name" type="text" required placeholder="Your Name *" class="w-full px-3 py-2 text-xs rounded-lg border border-zinc-300 bg-white focus:outline-none focus:border-brand-600" />
          <input name="email" type="email" required placeholder="Email Address *" class="w-full px-3 py-2 text-xs rounded-lg border border-zinc-300 bg-white focus:outline-none focus:border-brand-600" />
          <input name="whatsapp" type="tel" required placeholder="WhatsApp Number (+974...) *" class="w-full px-3 py-2 text-xs rounded-lg border border-zinc-300 bg-white focus:outline-none focus:border-brand-600" />
          <button type="submit" class="w-full py-2 rounded-full bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition cursor-pointer">Submit Enquiry</button>
        </form>
      </div>
    `, 'bot');
  }

  function renderCopilotWelcome() {
    const box = document.getElementById('copilot-messages');
    if (box) box.innerHTML = '';
    copilotState.lastQuery = '';
    copilotState.lastMatches = [];
    copilotState.lastBrandExcluded = new Set();
    copilotState.qty = '';
    copilotState.initialized = true;
    appendCopilotMsg(`
      <div class="copilot-msg-bot">
        <div class="font-heading font-extrabold text-sm text-charcoal-900 mb-1">Hi! I'm the IKONIX Product Advisor 👋</div>
        <p class="text-xs text-zinc-600 leading-relaxed">
          Based in <strong>Al Wakrah, Qatar</strong> — tell me what you need to measure or inspect in plain English, and I'll match real instruments from our <strong>${state.catalog.products.length.toLocaleString()}+</strong> product catalog across <strong>${state.catalog.brands.length}</strong> brands.
        </p>
        <div class="mt-3 flex flex-wrap gap-1.5">
          <button type="button" data-copilot-quick="Cooking oil tester for kitchen" class="copilot-chip">Cooking oil tester</button>
          <button type="button" data-copilot-quick="Data logger for cold room" class="copilot-chip">Cold room logger</button>
          <button type="button" data-copilot-quick="Thermal camera for electrical inspection" class="copilot-chip">Thermal camera</button>
          <button type="button" data-copilot-quick="Digital multimeter" class="copilot-chip">Digital multimeter</button>
          <button type="button" data-copilot-quick="Pressure calibrator" class="copilot-chip">Pressure calibrator</button>
        </div>
      </div>
    `, 'bot');
  }

  function handleCopilotQuery(rawText, opts = {}) {
    const q = String(rawText || '').trim();
    if (!q) return;
    if (!opts.silentUser) appendCopilotMsg(q, 'user');

    const qLow = q.toLowerCase();
    // Calibration / contact intent
    if (/(calibrat(e|ion)|certificate|iso|traceable|service center|location|address|phone|email)/.test(qLow) &&
        !/(pressure calibrator|loop calibrator|process calibrator|calibration tool)/.test(qLow)) {
      appendCopilotMsg(`
        <div class="copilot-msg-bot">
          <div class="font-heading font-bold text-xs text-charcoal-900 mb-1">IKONIX Calibration Qatar — Support &amp; Calibration</div>
          <p class="text-xs text-zinc-600 leading-relaxed">
            We support customers across <strong>Al Wakrah, Doha, and Qatar</strong> with measurement equipment, ISO/IEC 17025 traceable calibration coordination, and prompt QAR quotations.
            <br /><br />
            📍 2nd Floor, Al Wakra Office, S6-1, 73 Street 720, Al Wakrah, Qatar<br />
            📞 +974 3040 5104 &bull; ✉️ info@ikonixcalibration.com
          </p>
          <div class="mt-2.5 flex flex-wrap gap-1.5">
            <button type="button" data-copilot-open-lead="Calibration Request" class="copilot-chip">Request Calibration Form</button>
            <a href="${makeWhatsAppUrl('Hello IKONIX Calibration Qatar, I would like to enquire about calibration support: ' + q)}" target="_blank" rel="noopener" class="copilot-chip !border-emerald-300 !text-emerald-700 hover:!bg-emerald-600 hover:!text-white">WhatsApp Now</a>
          </div>
        </div>
      `, 'bot');
      return;
    }

    if (!opts.isCompare) {
      copilotState.lastQuery = q;
      copilotState.lastBrandExcluded = new Set();
    }

    const { matches, altBrands } = findCopilotMatches(copilotState.lastQuery || q, {
      excludeBrands: opts.excludeBrands,
      onlyBrand: opts.onlyBrand,
      limit: 4
    });
    copilotState.lastMatches = matches;

    if (!matches.length) {
      appendCopilotMsg(`
        <div class="copilot-msg-bot">
          <div class="font-heading font-bold text-xs text-charcoal-900 mb-1">No exact match found for "${escapeHtml(q)}"</div>
          <p class="text-xs text-zinc-600">Try shorter keywords like <em>multimeter</em>, <em>thermal camera</em>, <em>data logger</em>, <em>cooking oil</em>, or share your requirement so our Qatar team can source it for you.</p>
          <div class="mt-2.5 flex flex-wrap gap-1.5">
            <button type="button" data-copilot-open-lead="Custom Instrument Sourcing" class="copilot-chip">Request Custom Quote</button>
            <button type="button" data-copilot-quick="Clamp meter" class="copilot-chip">Clamp meter</button>
            <button type="button" data-copilot-quick="Water quality meter" class="copilot-chip">Water quality</button>
          </div>
        </div>
      `, 'bot');
      return;
    }

    const headingText = opts.onlyBrand
      ? `Here are matching <strong>${escapeHtml(opts.onlyBrand)}</strong> options from our Qatar catalog:`
      : (opts.isCompare
        ? `Here are <strong>alternative brand</strong> options matching "<em>${escapeHtml(copilotState.lastQuery)}</em>":`
        : `I found <strong>${matches.length}</strong> strong match${matches.length === 1 ? '' : 'es'} for "<em>${escapeHtml(q)}</em>":`);

    const altBrandChips = altBrands.length
      ? `<div class="mt-2 pt-2 border-t border-zinc-100">
           <div class="text-[11px] font-semibold text-zinc-500 mb-1.5">Need a different brand?</div>
           <div class="flex flex-wrap gap-1.5">
             ${altBrands.map((bn) => `<button type="button" data-copilot-brand="${escapeHtml(bn)}" class="copilot-chip">${escapeHtml(bn)}</button>`).join('')}
           </div>
         </div>`
      : '';

    const qtyChips = !opts.isCompare
      ? `<div class="mt-2 pt-2 border-t border-zinc-100">
           <div class="text-[11px] font-semibold text-zinc-500 mb-1.5">How many units do you need?</div>
           <div class="flex flex-wrap gap-1.5">
             ${['1', '2–5', '6–10', 'More than 20'].map((qVal) => `<button type="button" data-copilot-qty="${escapeHtml(qVal)}" class="copilot-chip ${copilotState.qty === qVal ? 'selected' : ''}">${escapeHtml(qVal)}</button>`).join('')}
           </div>
         </div>`
      : '';

    appendCopilotMsg(`
      <div class="copilot-msg-bot">${headingText}</div>
      <div class="space-y-2">
        ${matches.map(renderCopilotProductCard).join('')}
      </div>
      <div class="copilot-msg-bot">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-[11px] font-bold text-charcoal-900">Want a formal QAR quotation?</span>
          <button type="button" data-copilot-open-lead="Formal QAR Quotation" class="copilot-chip">Open Lead Form</button>
        </div>
        ${qtyChips}
        ${altBrandChips}
      </div>
    `, 'bot');
  }

  function openCopilotDrawer(initialQuery = '') {
    const drawer = document.getElementById('copilot-drawer');
    const backdrop = document.getElementById('copilot-backdrop');
    if (!drawer || !backdrop) return;
    if (!copilotState.initialized) renderCopilotWelcome();
    copilotState.open = true;
    backdrop.classList.remove('hidden');
    requestAnimationFrame(() => drawer.classList.add('open'));
    document.body.style.overflow = 'hidden';
    updateCopilotFabVisibility();
    if (initialQuery) handleCopilotQuery(initialQuery);
    else setTimeout(() => document.getElementById('copilot-chat-input')?.focus(), 180);
  }

  function closeCopilotDrawer() {
    const drawer = document.getElementById('copilot-drawer');
    const backdrop = document.getElementById('copilot-backdrop');
    if (!drawer || !backdrop) return;
    copilotState.open = false;
    drawer.classList.remove('open');
    backdrop.classList.add('hidden');
    document.body.style.overflow = '';
    updateCopilotFabVisibility();
  }

  function bindCopilotEvents() {
    // Homepage Advisor bar submit
    document.getElementById('home-copilot-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('home-copilot-input');
      const val = (inp?.value || '').trim();
      openCopilotDrawer(val);
    });

    // Homepage quick-suggestion chips
    document.querySelectorAll('[data-copilot-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = btn.getAttribute('data-copilot-chip') || '';
        const inp = document.getElementById('home-copilot-input');
        if (inp) inp.value = q;
        openCopilotDrawer(q);
      });
    });

    // Floating launcher, close, backdrop, reset, calibration
    document.getElementById('copilot-fab')?.addEventListener('click', () => openCopilotDrawer());
    document.getElementById('copilot-close-btn')?.addEventListener('click', closeCopilotDrawer);
    document.getElementById('copilot-backdrop')?.addEventListener('click', closeCopilotDrawer);
    document.getElementById('copilot-reset-btn')?.addEventListener('click', renderCopilotWelcome);
    document.getElementById('copilot-calibration-btn')?.addEventListener('click', () => {
      appendCopilotLeadForm('Calibration Support Request');
    });

    // Chat input submit
    document.getElementById('copilot-chat-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('copilot-chat-input');
      const val = (inp?.value || '').trim();
      if (!val) return;
      inp.value = '';
      handleCopilotQuery(val);
    });

    // Delegated actions inside chat messages
    document.getElementById('copilot-messages')?.addEventListener('click', (e) => {
      const viewBtn = e.target.closest('[data-copilot-view]');
      if (viewBtn) {
        const id = viewBtn.getAttribute('data-copilot-view');
        closeCopilotDrawer();
        openProductModal(id);
        return;
      }
      const cmpBtn = e.target.closest('[data-copilot-compare]');
      if (cmpBtn) {
        const b = String(cmpBtn.getAttribute('data-copilot-compare') || '').toLowerCase();
        if (b) copilotState.lastBrandExcluded.add(b);
        copilotState.lastMatches.forEach((m) => {
          if (m.brand) copilotState.lastBrandExcluded.add(String(m.brand).toLowerCase());
        });
        appendCopilotMsg(`Show alternative brands to ${cmpBtn.getAttribute('data-copilot-compare')}`, 'user');
        handleCopilotQuery(copilotState.lastQuery, { isCompare: true, silentUser: true, excludeBrands: copilotState.lastBrandExcluded });
        return;
      }
      const brBtn = e.target.closest('[data-copilot-brand]');
      if (brBtn) {
        const bn = brBtn.getAttribute('data-copilot-brand');
        appendCopilotMsg(`Show ${bn} options`, 'user');
        handleCopilotQuery(copilotState.lastQuery, { isCompare: true, silentUser: true, onlyBrand: bn });
        return;
      }
      const qtyBtn = e.target.closest('[data-copilot-qty]');
      if (qtyBtn) {
        const qVal = qtyBtn.getAttribute('data-copilot-qty');
        copilotState.qty = qVal;
        qtyBtn.parentElement?.querySelectorAll('[data-copilot-qty]').forEach((b) => b.classList.toggle('selected', b === qtyBtn));
        appendCopilotMsg(`Quantity needed: ${qVal}`, 'user');
        appendCopilotMsg(`
          <div class="copilot-msg-bot">
            Got it — noted <strong>${escapeHtml(qVal)}</strong> unit${qVal === '1' ? '' : 's'}. Your WhatsApp quote buttons now include this quantity. Would you like our Al Wakrah team to send a formal QAR quotation?
            <div class="mt-2.5 flex flex-wrap gap-1.5">
              <button type="button" data-copilot-open-lead="Formal Quote (${escapeHtml(qVal)} units)" class="copilot-chip">Share Contact Details</button>
              <a href="${makeWhatsAppUrl(`Hello IKONIX Calibration Qatar, I need ${qVal} unit(s) for: ${copilotState.lastQuery || 'Test & Measurement Instruments'}. Please share a QAR quotation.`)}" target="_blank" rel="noopener" class="copilot-chip !border-emerald-300 !text-emerald-700 hover:!bg-emerald-600 hover:!text-white">WhatsApp Us</a>
            </div>
          </div>
        `, 'bot');
        return;
      }
      const quickBtn = e.target.closest('[data-copilot-quick]');
      if (quickBtn) {
        handleCopilotQuery(quickBtn.getAttribute('data-copilot-quick'));
        return;
      }
      const leadBtn = e.target.closest('[data-copilot-open-lead]');
      if (leadBtn) {
        appendCopilotLeadForm(leadBtn.getAttribute('data-copilot-open-lead') || 'Product Enquiry');
      }
    });

    // Quick lead form submission inside chat (100% client-side — WhatsApp / Email handoff)
    document.getElementById('copilot-messages')?.addEventListener('submit', (e) => {
      const form = e.target.closest('.copilot-lead-form');
      if (!form) return;
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const wa = String(fd.get('whatsapp') || '').trim();
      if (!name || !email || !wa) return;
      const msgBody = `Hello IKONIX Calibration Qatar,\nEnquiry Type: ${copilotState.leadContext}\nName: ${name}\nEmail: ${email}\nWhatsApp: ${wa}\nRequirement: ${copilotState.lastQuery || '-'}\nQuantity: ${copilotState.qty || 'To be confirmed'}\n\nPlease share availability and a formal QAR quotation.`;
      const mailHref = `mailto:info@ikonixcalibration.com?subject=${encodeURIComponent(`${copilotState.leadContext} — ${name}`)}&body=${encodeURIComponent(msgBody)}`;
      form.querySelector('button[type="submit"]')?.setAttribute('disabled', 'true');
      appendCopilotMsg(`
        <div class="copilot-msg-bot border-emerald-200 bg-emerald-50/70">
          <div class="font-heading font-bold text-xs text-emerald-800 mb-1">Thanks, ${escapeHtml(name)}! Your request is ready to send.</div>
          <p class="text-[11px] text-zinc-700 leading-relaxed mb-2.5">Click below to send your pre-filled enquiry directly to our Al Wakrah, Qatar desk for the fastest response:</p>
          <div class="flex flex-wrap gap-1.5">
            <a href="${makeWhatsAppUrl(msgBody)}" target="_blank" rel="noopener" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold">Send on WhatsApp (+974 3040 5104)</a>
            <a href="${mailHref}" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white hover:bg-brand-50 text-brand-700 border border-brand-200 text-[11px] font-bold">Send via Email</a>
          </div>
        </div>
      `, 'bot');
    });

    // Escape closes Copilot drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && copilotState.open) closeCopilotDrawer();
    });
  }

  /* ---------------- Boot ---------------- */
  function init() {
    try { ['ikonix_uae_meta_v9','ikonix_uae_meta_v10','ikonix_uae_catalog_v8','ikonix_uae_catalog_v9','ikonix_uae_catalog_v10','ikonix_uae_meta_v11','ikonix_uae_meta_v12','ikonix_uae_meta_v13'].forEach((k) => localStorage.removeItem(k)); } catch {}
    loadMeta();
    loadCategorySeoSync();
    // INSTANT 0ms boot: load embedded 2,149 products synchronously BEFORE first render!
    const loadedSync = loadEmbeddedCatalogSync();
    applySiteSettings();
    initPromoCarousel();
    initProductsInfiniteScroll();
    bindEvents();
    bindCopilotEvents();

    const initialParsed = getCurrentRouteParsed();

    if (initialParsed.type === 'page') {
      navigate(initialParsed.page, { scroll: false, replace: true });
    } else if (loadedSync) {
      applyDeepLink(initialParsed);
    } else {
      state.pendingDeepLink = initialParsed;
      navigate('products', { preserveFilters: true, scroll: false, replace: true });
    }
    refreshIcons();
    updateCopilotFabVisibility();
    refreshCategorySeoAsync();
    if (!loadedSync) {
      // Only fetch externally if no embedded catalog is present (e.g. dev mode)
      loadProductsCatalog(false);
    } else {
      // Silently check IndexedDB in background ONLY to restore custom Admin edits
      setTimeout(() => {
        idbGet(IDB_CATALOG_STORE, IDB_PRODUCTS_KEY).then((cached) => {
          if (cached && cached.version === CATALOG_DATA_VERSION && Array.isArray(cached.products) && cached.products.length > 0 && cached.savedAt) {
            // Apply saved admin changes if count or first item differs
            if (cached.products.length !== state.catalog.products.length || (cached.products[0]?.id !== state.catalog.products[0]?.id)) {
              state.catalog.products = cached.products;
              rebuildIndex();
              refreshActiveViews();
            }
          }
        }).catch(() => {});
        ['products_v9', 'products_v10', 'products_v11', 'products_v12', 'products_v13'].forEach((k) => {
          idbDelete(IDB_CATALOG_STORE, k).catch(() => {});
        });
      }, 1500);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
