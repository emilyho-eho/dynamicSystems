const seasonalData = [
  {
    id: "strawberry",
    name: "Strawberry",
    image: "images/strawberry.png",
    zones: {
      temperate:        { peak: [4,5,6],    soon: [3,7],    winding: [],    },
      subtropical:      { peak: [3,4,5],    soon: [2,6],    winding: [],    },
      mediterranean:    { peak: [4,5,6],    soon: [3,7],    winding: [],    },
      tropical:         null,
      arid:             null,
      southern:         { peak: [10,11,12], soon: [9,1],    winding: [],    },
      continental:      { peak: [5,6,7],    soon: [4,8],    winding: [],    },
    },
    detail: {
      availability: "Strawberries are one of the most fleeting fruits: their true season is a window of 6–8 weeks. What you find outside of peak months has traveled thousands of miles.",
      bestTime: "Late spring through early summer.",
      inSeasonOrigin: "Grown locally or regionally.",
      outOfSeasonOrigin: "Shipped from California, Mexico, or Spain.",
    }
  },
  {
    id: "apple",
    name: "Apple",
    image: "images/apple.png",
    zones: {
      temperate:        { peak: [8,9,10],   soon: [7,11],   winding: [11,12], },
      subtropical:      { peak: [9,10,11],  soon: [8,12],   winding: [],    },
      mediterranean:    { peak: [9,10,11],  soon: [8,12],   winding: [],    },
      tropical:         null,
      arid:             null,
      southern:         { peak: [2,3,4],    soon: [1,5],    winding: [],    },
      continental:      { peak: [8,9,10],   soon: [7,11],   winding: [],    },
    },
    detail: {
      availability: "Apples keep well in controlled atmosphere storage, which means the apple you buy was likely picked months earlier.",
      bestTime: "Late summer through fall. Harvest season runs August through November, peaking in September and October.",
      inSeasonOrigin: "Local orchards and regional farms.",
      outOfSeasonOrigin: "CA storage (controlled atmosphere) from domestic harvest, or imports from New Zealand and Chile in late spring.",
    }
  },
  {
    id: "peach",
    name: "Peach",
    image: "images/peach.png",
    zones: {
      temperate:        { peak: [6,7,8],    soon: [5,9],    winding: [],    },
      subtropical:      { peak: [5,6,7],    soon: [4,8],    winding: [],    },
      mediterranean:    { peak: [6,7,8],    soon: [5,9],    winding: [],    },
      tropical:         null,
      arid:             null,
      southern:         { peak: [11,12,1],  soon: [10,2],   winding: [],    },
      continental:      { peak: [7,8],      soon: [6,9],    winding: [],    },
    },
    detail: {
      availability: "Peaches do not store or ship well. The flavor collapses fast after picking.",
      bestTime: "Mid-June through August. The window is narrow and the quality difference between peak and off-season is more dramatic than almost any other fruit.",
      inSeasonOrigin: "Southeastern US, California, and local orchards.",
      outOfSeasonOrigin: "Chile, Mexico, or Spain.",
    }
  },
  {
    id: "mango",
    name: "Mango",
    image: "images/mango.png",
    zones: {
      temperate:        { peak: [],         soon: [],       winding: [],    },
      subtropical:      { peak: [4,5,6],    soon: [3,7],    winding: [],    },
      mediterranean:    { peak: [],         soon: [],       winding: [],    },
      tropical:         { peak: [3,4,5,6],  soon: [2,7],    winding: [],    },
      arid:             { peak: [4,5,6],    soon: [3,7],    winding: [],    },
      southern:         { peak: [10,11,12], soon: [9,1],    winding: [],    },
      continental:      { peak: [],         soon: [],       winding: [],    },
    },
    detail: {
      availability: "Mango is a tropical staple widely available year-round.",
      bestTime: "Spring through early summer in subtropical regions. In tropical growing zones, this is the main harvest season and prices drop noticeably.",
      inSeasonOrigin: "Florida, Mexico, India, or Southeast Asia.",
      outOfSeasonOrigin: "Peru, Brazil, or Ecuador.",
    }
  },
  {
    id: "bloodOrange",
    name: "Blood Orange",
    image: "images/bloodOrange.png",
    zones: {
      temperate:        { peak: [12,1,2],   soon: [11,3],   winding: [],    },
      subtropical:      { peak: [1,2,3],    soon: [12,4],   winding: [],    },
      mediterranean:    { peak: [12,1,2,3], soon: [11,4],   winding: [],    },
      tropical:         null,
      arid:             { peak: [12,1,2],   soon: [11,3],   winding: [],    },
      southern:         { peak: [6,7,8],    soon: [5,9],    winding: [],    },
      continental:      { peak: [1,2],      soon: [12,3],   winding: [],    },
    },
    detail: {
      availability: "Blood oranges thrive during the winter. They're one of few fruits that peak in this season.",
      bestTime: "December through March.",
      inSeasonOrigin: "Sicily, Spain, California, and Texas.",
      outOfSeasonOrigin: "Not typically available off-season. If you see blood oranges in summer, they're cold-stored and the color will be washed out.",
    }
  },
  {
    id: "cherry",
    name: "Cherry",
    image: "images/cherry.png",
    zones: {
      temperate:        { peak: [5,6,7],    soon: [4,8],    winding: [],    },
      subtropical:      { peak: [4,5,6],    soon: [3,7],    winding: [],    },
      mediterranean:    { peak: [5,6,7],    soon: [4,8],    winding: [],    },
      tropical:         null,
      arid:             null,
      southern:         { peak: [11,12,1],  soon: [10,2],   winding: [],    },
      continental:      { peak: [6,7],      soon: [5,8],    winding: [],    },
    },
    detail: {
      availability: "Cherries are the most time-locked at a 3–6 week season, maximum.",
      bestTime: "Late May through July.",
      inSeasonOrigin: "Pacific Northwest, Michigan, and local orchards in temperate zones.",
      outOfSeasonOrigin: "Chile in winter.",
    }
  },
  {
    id: "watermelon",
    name: "Watermelon",
    image: "images/watermelon.png",
    zones: {
      temperate:        { peak: [6,7,8],    soon: [5,9],    winding: [9],   },
      subtropical:      { peak: [5,6,7,8],  soon: [4,9],    winding: [],    },
      mediterranean:    { peak: [6,7,8],    soon: [5,9],    winding: [],    },
      tropical:         { peak: [0,1,2,3,4,5,6,7,8,9,10,11], soon: [], winding: [], },
      arid:             { peak: [5,6,7,8],  soon: [4,9],    winding: [],    },
      southern:         { peak: [12,1,2],   soon: [11,3],   winding: [],    },
      continental:      { peak: [6,7,8],    soon: [5,9],    winding: [],    },
    },
    detail: {
      availability: "Watermelon has one of the widest peak windows of any summer fruit: 2-3 full months in most zones. It's also one of the least forgiving off-season.",
      bestTime: "June through August in most temperate zones. Flavor peaks mid-July when heat accumulation is highest — that's when sugar content is at its max.",
      inSeasonOrigin: "Southern US states (Georgia, Texas, Florida), Mexico, and regional farms.",
      outOfSeasonOrigin: "Mexico, Guatemala, and Brazil. Watermelon ships and stores poorly: flavor and texture suffer.",
    }
  },
  {
    id: "fig",
    name: "Fig",
    image: "images/fig.png",
    zones: {
      temperate:        { peak: [7,8,9],    soon: [6,10],   winding: [],    },
      subtropical:      { peak: [6,7,8,9],  soon: [5,10],   winding: [],    },
      mediterranean:    { peak: [7,8,9],    soon: [6,10],   winding: [],    },
      tropical:         { peak: [6,7,8,9],  soon: [5,10],   winding: [],    },
      arid:             { peak: [7,8,9],    soon: [6,10],   winding: [],    },
      southern:         { peak: [1,2,3],    soon: [12,4],   winding: [],    },
      continental:      { peak: [7,8,9],    soon: [6,10],   winding: [],    },
    },
    detail: {
      availability: "Figs are strictly seasonal. They ripen fast, bruise easily, and last only a few days at peak. This is why most people only know them as dried.",
      bestTime: "Late summer: July through September for the main crop, with a brief breba crop possible in June depending on the region.",
      inSeasonOrigin: "California (which produces most of the US supply), Turkey, Spain, and local orchards in warm climates.",
      outOfSeasonOrigin: "Fresh figs usually don't travel well enough to be worth importing.",
    }
  }
];

const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function getClimateZone(countryCode, state) {
  const southern = ["AU","NZ","ZA","AR","CL","BR","UY","PY","BO","PE","EC"];
  const tropical = ["IN","TH","VN","ID","MY","PH","SG","KH","MM","LA","NG","GH","KE","TZ","ET","UG","CM","CI","SN","BD","LK","PK","CO","VE","MX"];
  const arid = ["SA","AE","QA","KW","BH","OM","YE","JO","IQ","IR","AF","LY","DZ","TN","MA","EG","PK","SY"];
  const mediterranean = ["ES","IT","GR","PT","HR","SI","TR","IL","LB","CY","MT","TN","MA"];
  const continental = ["RU","CA","PL","CZ","SK","HU","RO","UA","BY","LT","LV","EE","FI","SE","NO","IS","MN"];
  const subtropical = ["SG","BN","TW"];
  if (southern.includes(countryCode)) return "southern";
  if (arid.includes(countryCode)) return "arid";
  if (tropical.includes(countryCode)) return "tropical";
  if (mediterranean.includes(countryCode)) return "mediterranean";
  if (continental.includes(countryCode)) return "continental";
  if (countryCode === "US") {
    const subtropicalStates = ["FL","GA","LA","TX","HI","SC","AL","MS"];
    const aridStates = ["AZ","NV","NM","UT"];
    if (subtropicalStates.includes(state)) return "subtropical";
    if (aridStates.includes(state)) return "arid";
    return "temperate";
  }
  if (subtropical.includes(countryCode)) return "subtropical";
  return "temperate";
}

function getStatus(fruit, zone, month) {
  const zoneData = fruit.zones[zone];
  if (!zoneData) return "unavailable";
  if (zoneData.peak.includes(month)) return "peak";
  if (zoneData.soon.includes(month)) return "soon";
  if (zoneData.winding && zoneData.winding.includes(month)) return "winding";
  return "out";
}

function getSeasonArc(fruit, zone) {
  const zoneData = fruit.zones[zone];
  if (!zoneData) return null;
  return {
    peak: zoneData.peak || [],
    soon: zoneData.soon || [],
    winding: zoneData.winding || []
  };
}