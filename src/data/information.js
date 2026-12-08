// The same campus embed used on HKUST's official contact page.
export const campusMap = {
  embedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2194.3535706667176!2d114.26189251748933!3d22.336702957316167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3404046bc19c7e15:0x2bedd58f9cf841be!2sHong+Kong+University+of+Science+and+Technology+(HKUST)!5e0!3m2!1sen!2sus!4v1734949533453!5m2!1sen!2sus",
};

export const campusDocuments = [
  {
    title: "Directions to HKUST",
    href: "./documents/Directions%20to%20HKUST.pdf",
  },
  {
    title: "Arrival Information",
    href: "./documents/Arrival_Information.pdf",
  },
  {
    title: "Campus Map",
    href: "./documents/campus_map.pdf",
  },
];
export const practicalDetails = [
  {
    icon: "pin",
    label: "Venue",
    value:
      "Cheung On Tak Lecture Theater (LT-E), 1/F Academic Building, HKUST",
  },
  { icon: "sun", label: "Weather", value: "Mild December weather (15–22°C)" },
  { icon: "coins", label: "Currency", value: "Hong Kong Dollar (HKD)" },
  { icon: "plug", label: "Power", value: "UK-style plug (Type G, 220V, 50Hz)" },
  {
    icon: "document",
    label: "Visa",
    value: "Visitors should check entry requirements in advance.",
  },
];
export const destinations = [
  {
    title: "Victoria Harbour",
    description:
      "Iconic skyline and waterfront views, especially beautiful at night.",
    query: "Victoria Harbour Hong Kong",
  },
  {
    title: "The Peak",
    description:
      "Panoramic views over Hong Kong and its islands from Victoria Peak.",
    query: "Victoria Peak Hong Kong",
  },
  {
    title: "Star Ferry",
    description: "A classic and picturesque ride across Victoria Harbour.",
    query: "Star Ferry Hong Kong",
  },
  {
    title: "M+ Museum / West Kowloon",
    description:
      "World-class museum of visual culture, located in the West Kowloon Cultural District.",
    query: "M+ Museum Hong Kong",
  },
  {
    title: "Temple Street / Central",
    description:
      "Experience local culture, markets, and the vibrant city atmosphere.",
    query: "Temple Street Hong Kong",
  },
  {
    title: "Sai Kung",
    description: "Stroll along the waterfront and enjoy the harbour views.",
    query: "Sai Kung Waterfront Park, Hong Kong",
  },
];

// Intrinsic dimensions of the three-column, two-row illustration sheet.
export const destinationArtwork = {
  src: "./images/hong-kong.webp",
  width: 1536,
  height: 1024,
  columns: 3,
  rows: 2,
};
