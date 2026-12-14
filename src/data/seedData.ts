export interface TourSection {
  title: string;
  subtitle?: string;
  images: string[];
}

export interface Villa {
  slug: string;
  name: string;
  location: string;
  description: string;
  content: string;
  price: number;
  bedrooms: number;
  beds: number;
  size: number;
  maxAdults: number;
  maxChildren: number;
  isFeatured: boolean;
  amenities: string[];
  images: string[];
  pdfFile?: string;
  video?: string;
  tourSections?: TourSection[];
}

export function getVillaTourSections(villa: Villa): TourSection[] {
  if (villa.tourSections && villa.tourSections.length > 0) {
    return villa.tourSections;
  }
  const imgs = villa.images;
  const sections: TourSection[] = [];
  if (imgs.slice(0, 3).length > 0) {
    sections.push({
      title: "Living room",
      subtitle: "Air conditioning · Lounge seating · Sound system · Smart TV",
      images: imgs.slice(0, 3),
    });
  }
  const bedroomCount = Math.min(villa.bedrooms || 3, 4);
  for (let i = 0; i < bedroomCount; i++) {
    const start = 3 + i * 2;
    const slice = imgs.slice(start, start + 2);
    if (slice.length > 0) {
      sections.push({
        title: `Bedroom ${i + 1}`,
        subtitle: "King bed · Bed linen · Air conditioning · Wardrobe · Extra pillows",
        images: slice,
      });
    }
  }
  const restStart = 3 + bedroomCount * 2;
  if (imgs.slice(restStart).length > 0) {
    sections.push({
      title: "Pool & Exterior",
      subtitle: "Private swimming pool · Outdoor seating · Lounge deck",
      images: imgs.slice(restStart),
    });
  }
  return sections;
}

export interface Place {
  slug: string;
  name: string;
  subtitle: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  description: string;
  image: string;
}

export const HERO_SLIDES = [
  {
    id: 1,
    title: "Enjoy A Luxury Experience",
    subtitle: "Handpicked Private Pool Villas in Lonavala, Karjat, Alibaug & Pawna",
    image: "/storage/img-4046.png",
    ctaLabel: "Explore Villas",
    ctaHref: "/rooms",
  },
  {
    id: 2,
    title: "Curated Luxury Villa Stays",
    subtitle: "Aesthetic interiors, serene poolside vibes, and warm hospitality",
    image: "/storage/banners/dsc00577-scaled.webp",
    ctaLabel: "Book Your Stay",
    ctaHref: "/contact-us",
  },
  {
    id: 3,
    title: "Your Private Weekend Retreat",
    subtitle: "Perfect for family getaways, celebrations, and brand shoots",
    image: "/storage/img-4047.png",
    ctaLabel: "View Gallery",
    ctaHref: "/galleries",
  },
];

export const PLACES: Place[] = [
  {
    slug: "lonavala",
    name: "LONAVALA",
    subtitle: "Misty hills & private pool villas",
    image: "/storage/general/gemini-generated-image-hq1wo5hq1wo5hq1w.png",
  },
  {
    slug: "karjat",
    name: "KARJAT",
    subtitle: "Lush greenery & riverside retreats",
    image: "/storage/general/gemini-generated-image-2byq232byq232byq.png",
  },
  {
    slug: "alibaug",
    name: "ALIBAUG",
    subtitle: "Coastal breeze & luxury escapes",
    image: "/storage/general/gemini-generated-image-r4asw5r4asw5r4as.png",
  },
  {
    slug: "pawna",
    name: "PAWNA",
    subtitle: "Lakeside serenity & sunset views",
    image: "/storage/general/gemini-generated-image-ejr41nejr41nejr4.png",
  },
];

export const VILLAS: Villa[] = [
  {
    "slug": "5bhk-casa-coco-villa",
    "name": "5BHK Casa Coco Villa",
    "location": "Lonavala",
    "description": "Our spacious room offers a cozy ambiance, modern amenities, and stunning city views.",
    "content": "5BHK Luxury Villa with a Big Private Swimming Pool & Outdoor Movie Theatre Welcome to Casa Coco, a beautifully designed 5BHK luxury villa crafted for unforgettable getaways with family and friends. With spacious interiors, thoughtfully designed bedrooms, a large private swimming pool and a dedicated outdoor movie theatre, Casa Coco brings together comfort, entertainment and modern luxury. Spend your days relaxing by the pool, enjoying quality time in the spacious living areas, or end the evening under the stars with a private movie screening. Perfect for family vacations, celebrations, weekend getaways and group stays, Casa Coco offers a private luxury escape where every moment feels special.",
    "price": 25000,
    "bedrooms": 5,
    "beds": 5,
    "size": 3500,
    "maxAdults": 18,
    "maxChildren": 6,
    "isFeatured": true,
    "amenities": [
      "Induction",
      "High speed WiFi",
      "Parking",
      "5 En-suite Bathroom",
      "Air Conditioning in All Bedrooms",
      "Private Jacuzzi",
      "Cutlery",
      "Dedicated Caretaker",
      "Bathtub",
      "Scenic Mountain Views",
      "Oven",
      "24×7 CCTV Security",
      "Power Backup (Inverter)",
      "Spacious Terrace Area",
      "Fresh Towels & Body Wash"
    ],
    "images": [
      "/storage/7a2751a0-50e5-494e-b3fb-cc196a377681.avif",
      "/storage/14957216-9430-4782-915b-326ae6d572f4.avif",
      "/storage/82c7ebc2-1fb8-422b-9f7e-fbf79f0097ab.jpeg",
      "/storage/ff3df8e0-82bf-48b8-b557-ebdf6a441d9b.avif",
      "/storage/0799957d-3d2e-4d43-9b12-e224720d71a2.jpeg",
      "/storage/106a90f4-8290-47c9-a7dc-76c27557b3c9.avif",
      "/storage/22d7af5c-aaf3-4dc9-be30-81352b257896.avif",
      "/storage/e6a19ddb-8fa8-4267-8f78-bc4744769a03.avif",
      "/storage/29a4bb55-e12f-46ce-b00c-41046c936e15.jpeg",
      "/storage/b5291da5-6ed2-4cbb-b5e3-e89bf7ed78dc.avif",
      "/storage/cf2e5edb-737f-4604-ab62-a1c58ed40819.avif",
      "/storage/cbd22029-528a-49ad-ab33-687233ecb584.avif"
    ],
    "pdfFile": "/storage/casa-coco.pdf"
  },
  {
    "slug": "5bhk-marshmallow-villa",
    "name": "5BHK Marshmallow Villa",
    "location": "Lonavala",
    "description": "Indulge in comfort with plush furnishings, a private balcony, and personalized service.",
    "content": "More than a villa. A stay you’ll never forget. Welcome to Marshmallow Villa, Maharashtra’s first-ever themed luxury staycation in the heart of Lonavala. Every room has its own personality, every corner is designed to be photographed, and every moment is made to be remembered. Wake up to peaceful mornings by the pool, spend your afternoons soaking in the private Jacuzzi, challenge your friends over a game of pool or poker, and end the day under the stars with the people who matter most. 🛌 Room Themes – Stay Somewhere That Tells a Story : 1. 🌙 Moon-Themed Room – Sleep under the stars in a cozy, celestial space with glowing moons, stars, and peaceful vibes. Perfect for dreamers and romantics. 2. 🍭 Candy-Themed Room – A playful, colorful escape filled with candy-inspired decor. Whimsical and fun for all ages! 3. 💕 Pretty in Pink Room – An all-pink paradise with pastel tones and plush interiors. Ideal for bachelorettes or a girls’ getaway. 4. 🛁 Glass House + Jacuzzi – A transparent suite with stunning views and a private jacuzzi. Soak in style surrounded by nature. 5. 👑 Royal Master Room – Elegant, regal, and luxurious. A king-sized suite made for those who love comfort with a royal touch. Every corner is thoughtfully curated for stunning photos, memorable moments, and total relaxation.",
    "price": 25000,
    "bedrooms": 5,
    "beds": 5,
    "size": 3500,
    "maxAdults": 18,
    "maxChildren": 6,
    "isFeatured": true,
    "amenities": [
      "Induction",
      "High speed WiFi",
      "Parking",
      "5 En-suite Bathroom",
      "Air Conditioning in All Bedrooms",
      "Private Jacuzzi",
      "Cutlery",
      "Dedicated Caretaker",
      "Bathtub",
      "Scenic Mountain Views",
      "Oven",
      "24×7 CCTV Security",
      "Power Backup (Inverter)",
      "Spacious Terrace Area",
      "Fresh Towels & Body Wash"
    ],
    "images": [
      "/storage/dsc09591.jpg",
      "/storage/dsc09702.jpg",
      "/storage/dsc09682.jpg",
      "/storage/dsc09628.jpg",
      "/storage/dsc09610.jpg",
      "/storage/dsc09587.jpg",
      "/storage/dsc09557.jpg",
      "/storage/dsc00462.jpg",
      "/storage/dsc00460.jpg",
      "/storage/dsc09702.jpg",
      "/storage/dsc00167.jpg",
      "/storage/dsc00118.jpg"
    ],
    "pdfFile": "https://liveinluxurystay.in/storage/marshmallow-villa.pdf",
    "video": "/storage/img-8679.mp4"
  },
  {
    "slug": "casa-paradise-villa-a-grand-5bhk-luxury-escape",
    "name": "Casa Paradise Villa – A Grand 5BHK Luxury Escape",
    "location": "Lonavala",
    "description": "Whether you’re planning a family vacation, a friends’ reunion, a celebration, or a weekend escape, Casa Paradise Villa offers everything you need for a luxurious and memorable stay.",
    "content": "Casa Paradise Villa – Where Every Corner Feels Like a Dream Welcome to Casa Paradise Villa, a beautifully curated 5BHK retreat where luxury meets nature. Designed with open spaces, elegant interiors, and a peaceful atmosphere, it’s the perfect escape for creating unforgettable memories with your favourite people. Wake up to lush green views, spend your day by the expansive private swimming pool, and enjoy the beautifully landscaped garden that brings a sense of calm to every moment. Whether you’re sipping your morning coffee outdoors or enjoying a sunset gathering, every corner is made to slow down and soak in the experience. Step into the grand living room, thoughtfully designed for laughter-filled conversations, game nights, celebrations, and quality time together. Each of the five spacious master bedrooms features a private ensuite bathroom and air conditioning, offering every guest their own peaceful sanctuary. As the sun sets, head up to the open terrace, where golden skies, cool breezes, and starry nights create the perfect backdrop for long conversations and unforgettable evenings. Whether it’s a family getaway, a celebration with friends, or a weekend escape from the city, Casa Paradise Villa is more than just a stay—it’s a space to reconnect, unwind, and make memories you’ll want to relive again and again.",
    "price": 25000,
    "bedrooms": 5,
    "beds": 5,
    "size": 3500,
    "maxAdults": 25,
    "maxChildren": 8,
    "isFeatured": true,
    "amenities": [
      "Induction",
      "High speed WiFi",
      "Private Jacuzzi",
      "Cutlery",
      "Dedicated Caretaker",
      "Bathtub",
      "Scenic Mountain Views",
      "24×7 CCTV Security",
      "Power Backup (Inverter)",
      "Fresh Towels & Body Wash"
    ],
    "images": [
      "/storage/whatsapp-image-2026-08-03-at-53557-pm-1-1.jpeg",
      "/storage/whatsapp-image-2026-08-03-at-53556-pm.jpeg",
      "/storage/whatsapp-image-2026-08-03-at-53557-pm-2.jpeg",
      "/storage/whatsapp-image-2026-08-03-at-53559-pm.jpeg",
      "/storage/whatsapp-image-2026-08-03-at-53557-pm.jpeg",
      "/storage/whatsapp-image-2026-08-03-at-53558-pm-1.jpeg",
      "/storage/whatsapp-image-2026-08-03-at-53601-pm-1.jpeg",
      "/storage/whatsapp-image-2026-08-03-at-53602-pm-2.jpeg",
      "/storage/whatsapp-image-2026-08-03-at-53602-pm-1.jpeg",
      "/storage/whatsapp-image-2026-08-03-at-53602-pm.jpeg",
      "/storage/whatsapp-image-2026-08-03-at-53558-pm-2.jpeg",
      "/storage/whatsapp-image-2026-08-03-at-53558-pm.jpeg"
    ],
    "pdfFile": "https://liveinluxurystay.in/storage/casa-paradise.pdf",
    "video": "https://liveinluxurystay.in/storage/img-9382.mov"
  },
  {
    "slug": "casa-twin-villa-5bhk-luxury-villa-in-khandala",
    "name": "Casa Twin Villa – 5BHK Luxury Villa in Khandala",
    "location": "Lonavala",
    "description": "Whether it’s a family vacation, a celebration with friends, or a weekend escape, Casa Twin Villa is your perfect destination to create unforgettable memories in the beautiful hills of Khandala.",
    "content": "Casa Twin Villa – 5BHK Luxury Villa in Khandala Welcome to Casa Twin Villa, an exclusive luxury retreat where refined comfort meets unforgettable hill-station living. Located just 500 meters from Della Resort, this elegant 5BHK villa offers a private and indulgent escape, thoughtfully designed for memorable holidays, celebrations, and leisurely getaways. Wake up to breathtaking 360° panoramic hill views, take a refreshing dip in your private swimming pool, or unwind amidst the serenity of the lush garden. The villa’s two spacious terraces, complete with a cozy swing, provide the perfect setting for relaxed mornings, intimate conversations, and tranquil evenings. With the convenience of a private lift, every level is easily accessible, ensuring a seamless and comfortable stay for all guests. The villa also features a spacious lawn area, making it an ideal venue for outdoor events, family get-togethers, corporate outings, and group gatherings. Whether you are hosting a celebration, planning team activities, or simply enjoying quality time with loved ones, the lawn offers a versatile and inviting space for memorable experiences. Entertainment is at the heart of Casa Twin Villa. Challenge your companions to a game of pool table, air hockey, carrom, or Jenga, or enjoy outdoor recreation with cricket and badminton. Stay effortlessly connected with high-speed WiFi and Smart TVs thoughtfully provided in every bedroom, the living room, and the dedicated gaming zone. Whether you are planning a luxurious family holiday, a stylish celebration with friends, a corporate outing, or a peaceful weekend escape, Casa Twin Villa offers an exceptional blend of privacy, comfort, entertainment, and scenic beauty in the hills of Khandala.",
    "price": 25000,
    "bedrooms": 5,
    "beds": 5,
    "size": 3500,
    "maxAdults": 20,
    "maxChildren": 6,
    "isFeatured": true,
    "amenities": [
      "Induction",
      "High speed WiFi",
      "Air Conditioning in All Bedrooms",
      "Private Jacuzzi",
      "Cutlery",
      "Dedicated Caretaker",
      "Bathtub",
      "Scenic Mountain Views",
      "Oven",
      "24×7 CCTV Security"
    ],
    "images": [
      "/storage/21e04e47-50b8-42ef-a025-184a6179dca8-2-1.avif",
      "/storage/b15f877b-c46d-4156-9e78-1de789a7cd4d-1-1.avif",
      "/storage/a2d42590-fd26-4937-b1d8-ec9cab4182ab-1-1.avif",
      "/storage/5190d897-3321-4d20-99a2-8f7a827688b3-1-1.avif",
      "/storage/640aa053-6e6d-4c05-affa-0b76e6d34137-2-1.avif",
      "/storage/361f0c81-7d95-4ca7-ab4a-9a6a6ac5a348-1.avif",
      "/storage/2c1ae447-6d59-4eeb-9bcb-654f485e7cdd-2-1.avif",
      "/storage/1aa5b85d-b597-4193-aff4-68e3740f50b2-1-1.avif",
      "/storage/0ee34afd-5d6b-43ff-981c-5ed1b390cecb-1.avif",
      "/storage/0bc4b53c-26ca-42d4-9069-2b0e1f398eb2-1.avif",
      "/storage/d680ddca-be42-44d0-bc20-9fae365c9a41-1-1.avif",
      "/storage/cf851af6-0277-4a99-a504-87026898a689-1-1.avif"
    ],
    "pdfFile": "https://liveinluxurystay.in/storage/5bhk-casa-twin-by-liveinluxury.pdf",
    "video": "/storage/img-9379.mp4"
  },
  {
    "slug": "saanjh-villa-6bhk",
    "name": "Saanjh Villa 6BHK",
    "location": "Lonavala",
    "description": "Experience a luxury stay at Saanjh Villa 6BHK in Lonavala.",
    "content": "Welcome to Saanjh Villa, an exclusive 6-bedroom private retreat where contemporary luxury meets the tranquillity of nature. Surrounded by breathtaking mountain views and lush greenery, the villa has been thoughtfully designed for those who appreciate space, privacy and effortless indulgence. With six beautifully appointed bedrooms and two expansive private swimming pools, Saanjh Villa offers an elevated stay experience for families, friends and discerning groups seeking an unforgettable escape. Generous living spaces, elegant interiors and serene outdoor surroundings come together to create a setting that feels both sophisticated and effortlessly comfortable. Whether you are gathering for an intimate family holiday, a special celebration, a reunion or a private corporate retreat, every moment at Saanjh Villa is designed to be enjoyed at your own pace. Spend sun-drenched afternoons by the pool, share long conversations in beautifully curated living spaces, or simply unwind amidst the calm of the surrounding landscape. More than just a stay, Saanjh Villa is a destination in itself — a private sanctuary created for meaningful moments, effortless celebrations and memories that linger long after your stay.",
    "price": 30000,
    "bedrooms": 6,
    "beds": 6,
    "size": 3500,
    "maxAdults": 30,
    "maxChildren": 10,
    "isFeatured": true,
    "amenities": [
      "Induction",
      "High speed WiFi",
      "Parking",
      "5 En-suite Bathroom",
      "Air Conditioning in All Bedrooms",
      "Private Jacuzzi",
      "Cutlery",
      "Dedicated Caretaker",
      "Bathtub",
      "Scenic Mountain Views",
      "Oven",
      "24×7 CCTV Security",
      "Power Backup (Inverter)",
      "Spacious Terrace Area",
      "Fresh Towels & Body Wash"
    ],
    "images": [
      "/storage/fa5cfa27-2067-4d64-a877-fee5672b647b.avif",
      "/storage/whatsapp-image-2026-08-31-at-90507-pm-1.jpeg",
      "/storage/whatsapp-image-2026-08-31-at-90515-pm-1.jpeg",
      "/storage/whatsapp-image-2026-08-31-at-90503-pm-1-3.jpeg",
      "/storage/whatsapp-image-2026-08-31-at-90514-pm-1.jpeg",
      "/storage/whatsapp-image-2026-08-31-at-90515-pm-2.jpeg",
      "/storage/whatsapp-image-2026-08-31-at-90515-pm.jpeg",
      "/storage/whatsapp-image-2026-08-31-at-90505-pm-1.jpeg",
      "/storage/whatsapp-image-2026-08-31-at-90516-pm-2-3.jpeg",
      "/storage/whatsapp-image-2026-08-31-at-90516-pm-1-2-1.jpeg",
      "/storage/whatsapp-image-2026-08-31-at-90516-pm-2-2.jpeg",
      "/storage/whatsapp-image-2026-08-31-at-90515-pm-3-2.jpeg"
    ],
    "pdfFile": "https://liveinluxurystay.in/storage/6bhk-saanjh-villa.pdf",
    "video": "https://liveinluxurystay.in/storage/img-8902.mov"
  },
  {
    "slug": "6bhk-casa-playo-villa",
    "name": "6BHK CASA PLAYO Villa",
    "location": "Lonavala",
    "description": "Experience a luxury stay at 6BHK CASA PLAYO Villa in Lonavala.",
    "content": "Casa Playo – 6BHK Luxury Sports Villa ✨ Where Luxury Meets Entertainment Welcome to Casa Playo, a stunning 6BHK luxury sports-themed villa designed for groups who love comfort, fun, and unforgettable experiences. What makes Casa Playo truly unique is that every room is individually designed around a sports theme, creating a fun and immersive experience throughout the villa. From the interiors to the entertainment spaces, the entire property celebrates the spirit of sports. Enjoy two large private swimming pools, a dedicated sports turf, spacious living areas, and beautifully themed bedrooms — everything you need for an unforgettable group getaway under one roof. Whether it’s a family vacation, friends’ reunion, birthday celebration, bachelor/bachelorette party, or corporate retreat, Casa At Casa Playo, every room tells a sports story, every space is made for entertainment, and every stay is designed to create memories. Luxury. Sports. Entertainment. Memories. Repeat. ✨",
    "price": 30000,
    "bedrooms": 6,
    "beds": 6,
    "size": 3500,
    "maxAdults": 30,
    "maxChildren": 10,
    "isFeatured": true,
    "amenities": [
      "Induction",
      "High speed WiFi",
      "5 En-suite Bathroom",
      "Private Jacuzzi",
      "Cutlery",
      "Dedicated Caretaker",
      "Bathtub",
      "Scenic Mountain Views",
      "24×7 CCTV Security",
      "Spacious Terrace Area",
      "Fresh Towels & Body Wash"
    ],
    "images": [
      "/storage/2f5decad-55cd-42bc-923c-6cd3828d6783.avif",
      "/storage/5054e061-f805-4c0a-be4a-bf559f581a85.avif",
      "/storage/fd2a7a3a-1586-4e6b-9a41-7be958c9eea2.avif",
      "/storage/f9ac969d-7c9a-4f9e-ac5c-cd81a8c70e5d.avif",
      "/storage/ee1096bb-78cd-4e1d-8253-e3758d701979.avif",
      "/storage/ea75d88f-d366-431d-96ad-c03c9247948c.avif",
      "/storage/fd2a7a3a-1586-4e6b-9a41-7be958c9eea2.avif",
      "/storage/402af7e3-f231-4e6c-9fdf-065fc83865cb.avif",
      "/storage/84fa6845-b635-4180-a4d8-a2e90ea2e042.avif",
      "/storage/84dd24bc-08ce-447b-ab2a-5f563360d6f7.avif",
      "/storage/9c6f1709-69d7-4dd4-9df2-f17681d4892f.avif",
      "/storage/8fb645eb-0620-4e59-b930-3178c402148c.avif"
    ],
    "pdfFile": "https://liveinluxurystay.in/storage/casa-playopdf.pdf",
    "video": "https://liveinluxurystay.in/storage/img-7239.mov"
  },
  {
    "slug": "casa-capri-villa-5bhk",
    "name": "Casa Capri Villa 5BHK",
    "location": "Lonavala",
    "description": "Experience a luxury stay at Casa Capri Villa 5BHK in Lonavala.",
    "content": "Casa Capri – 5BHK Luxury Villa Welcome to Casa Capri, a Pinterest-inspired luxury villa where modern elegance meets effortless comfort. Thoughtfully designed with premium interiors, contemporary furniture, and spacious living areas, every corner is crafted to offer a stylish and memorable stay. Featuring five beautifully designed master bedrooms with attached bathrooms and air conditioning, the villa is perfect for families, celebrations, and group getaways. Two elegant living rooms provide ample space to relax and connect, while the private swimming pool, luxurious Jacuzzi, dance area, pool table, poker table, and kids’ play area ensure there’s something for everyone to enjoy. Whether you’re celebrating a special occasion or simply escaping for a peaceful weekend, Casa Capri offers the perfect blend of luxury, comfort, and unforgettable experiences. A picture-perfect retreat where every stay feels effortlessly luxurious.",
    "price": 25000,
    "bedrooms": 5,
    "beds": 5,
    "size": 3500,
    "maxAdults": 18,
    "maxChildren": 5,
    "isFeatured": true,
    "amenities": [
      "Parking",
      "Private Jacuzzi",
      "Cutlery",
      "Dedicated Caretaker",
      "Bathtub",
      "Scenic Mountain Views",
      "24×7 CCTV Security",
      "Power Backup (Inverter)",
      "Spacious Terrace Area",
      "Fresh Towels & Body Wash"
    ],
    "images": [
      "/storage/7b3140e4-480c-46c2-a5a8-5e244ddf95e2.jpg",
      "/storage/f1ea2a94-01f9-4a6a-ae7b-18768e26d099.avif",
      "/storage/e1a7b7f3-4f87-4094-a867-7f24010f9f4d.avif",
      "/storage/3744f605-5fe1-4a57-bf32-06128ff292cc.avif",
      "/storage/1a5f5f03-0054-455b-a3f5-8b3f1d9ba9d3.avif",
      "/storage/fefd9377-79ed-4a43-962f-15e153815c6d.avif",
      "/storage/5cf9404c-ec7c-41f0-bb34-e347da190db8.avif",
      "/storage/00ec752f-4556-486e-b088-9f72872bb3cc.webp",
      "/storage/f65e9052-1451-4383-8594-35b88ddefca8.avif",
      "/storage/ed9799d5-0745-49e4-bde3-c668bb4ce47e.avif",
      "/storage/c3df478c-1a3c-459e-856a-0090a7000102.avif",
      "/storage/b774af3e-4275-4f16-a1c8-0851a65901ac.avif"
    ],
    "pdfFile": "https://liveinluxurystay.in/storage/5bhk-casa-capripdf.pdf",
    "video": "https://liveinluxurystay.in/storage/img-9189.mp4"
  },
  {
    "slug": "casa-deluxe-5bhk",
    "name": "Casa Deluxe 5BHK",
    "location": "Lonavala",
    "description": "Experience a luxury stay at Casa Deluxe 5BHK in Lonavala.",
    "content": "5Bhk Casa Deluxe Villa — A Luxurious Green Escape in Lonavala Step into Casa Deluxe, a stunning 5BHK luxury villa surrounded by lush greenery and serene natural beauty. Designed to bring the tropical charm of Bali to Lonavala, this private retreat offers the perfect blend of luxury, comfort, and tranquillity. Wake up to beautiful green surroundings, unwind in your private Jacuzzi, take a refreshing dip in the spacious swimming pool, or simply slow down and enjoy the peaceful atmosphere around you. With its elegant interiors, expansive spaces, lush landscape, and thoughtfully designed outdoor areas, Casa Deluxe is created for those who appreciate beautiful stays and unforgettable experiences. Whether it’s a luxurious family getaway, a celebration with friends, or a relaxing weekend surrounded by nature, Casa Deluxe offers your own private slice of tropical paradise in Lonavala. Luxury. Nature. Privacy. An escape designed to be experienced.",
    "price": 20000,
    "bedrooms": 5,
    "beds": 5,
    "size": 3500,
    "maxAdults": 18,
    "maxChildren": 5,
    "isFeatured": true,
    "amenities": [
      "Parking",
      "5 En-suite Bathroom",
      "Private Jacuzzi",
      "Cutlery",
      "Bathtub",
      "Scenic Mountain Views",
      "Oven",
      "24×7 CCTV Security",
      "Power Backup (Inverter)",
      "Spacious Terrace Area"
    ],
    "images": [
      "/storage/ba7c78b2-35e5-47f9-bfa3-9b06ffe8619a.avif",
      "/storage/cde6dd07-d129-4535-beef-1df4a2147bdf.avif",
      "/storage/9e1b7234-bd82-4455-96f1-1bc5384ae367.avif",
      "/storage/d5e67189-c2fd-45c8-962d-299ab69b11ab.avif",
      "/storage/ae6f48e2-9850-4ea7-8049-7595434a32e5.avif",
      "/storage/062023ad-9e58-4e4f-a86e-01ee5802f815.avif",
      "/storage/5467ca22-a893-4394-9ac8-29b1743189d3.avif",
      "/storage/17e8afa3-7b2d-422b-821d-51bd56dea1e3.avif",
      "/storage/2f0cc779-1b4c-41ae-8ed0-8b769313bcc6.avif",
      "/storage/e5bce361-96fa-4282-936c-3b55646ef70c.avif",
      "/storage/d3987096-2d40-4ebc-b0b0-862747d4bca9.avif",
      "/storage/b9d42985-fad4-4173-ae40-ff3cd741044f.avif"
    ],
    "pdfFile": "https://liveinluxurystay.in/storage/case-de-luxe.pdf",
    "video": "/storage/img-8682.mov"
  },
  {
    "slug": "casa-luxuria-villa-5bhk",
    "name": "Casa Luxuria Villa 5BHK",
    "location": "Lonavala",
    "description": "Experience a luxury stay at Casa Luxuria Villa 5BHK in Lonavala.",
    "content": "Welcome to Casa Luxuria, a grand 5BHK fully furnished luxury villa in the heart of Lonavala, designed for families and groups who love spacious living, premium comfort and unforgettable experiences. Step into expansive interiors where every space is designed to make your getaway feel grand and comfortable. The villa is fully air-conditioned, including the spacious living room, making it perfect for relaxing and spending quality time together in complete comfort. The highlight of Casa Luxuria is its massive 15 × 35 ft private swimming pool, offering plenty of space to swim, relax and enjoy long hours by the water. With a separate kids’ pool and exciting rain dance area, there is something for every age group to enjoy. For those who love activities, the villa offers a mix of indoor and outdoor games, including a pool table, carrom, chess, card games, cricket and badminton. The mini turf on the terrace adds another fun-filled space where your group can play, unwind and enjoy the open surroundings. Adding to the luxury experience are the premium gazebos by the swimming pool and on the terrace—perfect spots to sit back, enjoy conversations, celebrate special moments or simply relax with your favourite people. Whether you’re planning a family getaway, a celebration with friends or a luxurious weekend escape, Casa Luxuria offers the perfect combination of spaciousness, entertainment and premium comfort in Lonavala. 🏡✨",
    "price": 20000,
    "bedrooms": 5,
    "beds": 5,
    "size": 3500,
    "maxAdults": 18,
    "maxChildren": 5,
    "isFeatured": true,
    "amenities": [
      "Induction",
      "High speed WiFi",
      "5 En-suite Bathroom",
      "Air Conditioning in All Bedrooms",
      "Private Jacuzzi",
      "Cutlery",
      "Dedicated Caretaker",
      "Bathtub",
      "Scenic Mountain Views",
      "Oven",
      "Power Backup (Inverter)",
      "Spacious Terrace Area",
      "Fresh Towels & Body Wash"
    ],
    "images": [
      "/storage/whatsapp-image-2026-08-07-at-11942-pm-2.jpeg",
      "/storage/whatsapp-image-2026-08-07-at-11947-pm.jpeg",
      "/storage/whatsapp-image-2026-08-07-at-11956-pm.jpeg",
      "/storage/whatsapp-image-2026-08-07-at-11943-pm.jpeg",
      "/storage/whatsapp-image-2026-08-07-at-11946-pm-1.jpeg",
      "/storage/whatsapp-image-2026-08-07-at-11941-pm-1.jpeg",
      "/storage/whatsapp-image-2026-08-07-at-11940-pm.jpeg",
      "/storage/whatsapp-image-2026-08-07-at-12001-pm.jpeg",
      "/storage/whatsapp-image-2026-08-07-at-11959-pm-1.jpeg",
      "/storage/whatsapp-image-2026-08-07-at-11959-pm.jpeg",
      "/storage/whatsapp-image-2026-08-07-at-11942-pm.jpeg",
      "/storage/whatsapp-image-2026-08-07-at-11940-pm-2.jpeg"
    ],
    "pdfFile": "/storage/casa-luxuria.pdf",
    "video": "https://liveinluxurystay.in/storage/img-9387.mov"
  },
  {
    "slug": "tropical-villa-w-big-swimming-pool-4bhk",
    "name": "Tropical Villa w Big Swimming Pool 4BHK",
    "location": "Lonavala",
    "description": "Experience a luxury stay at Tropical Villa w Big Swimming Pool 4BHK in Lonavala.",
    "content": "4BHK Tropical Villa with a Big Private Swimming Pool Welcome to a charming 4BHK Tropical Villa, surrounded by greenery and designed for a peaceful, comfortable getaway. Enjoy a large private swimming pool, four beautifully designed bedrooms and a spacious living area perfect for relaxing with loved ones. The expansive terrace overlooks the mountains and features an open-air bar and swing, creating a lovely setting for peaceful mornings and memorable evenings. For entertainment, the villa offers a pool table and table tennis, along with a fully equipped kitchen, spacious washrooms and all the essential comforts for a relaxed stay.",
    "price": 12000,
    "bedrooms": 4,
    "beds": 4,
    "size": 3500,
    "maxAdults": 18,
    "maxChildren": 6,
    "isFeatured": true,
    "amenities": [
      "Induction",
      "High speed WiFi",
      "Parking",
      "5 En-suite Bathroom",
      "Private Jacuzzi",
      "Cutlery",
      "Dedicated Caretaker",
      "Bathtub",
      "Scenic Mountain Views",
      "24×7 CCTV Security",
      "Power Backup (Inverter)",
      "Spacious Terrace Area",
      "Fresh Towels & Body Wash"
    ],
    "images": [
      "/storage/d2e29654-d24b-43e9-bed3-79f76f260573.avif",
      "/storage/ae4dcfe9-2f55-4919-aa9f-4a277038b452.avif",
      "/storage/e40ec34f-db92-41b7-b17e-a416a61ccb45.avif",
      "/storage/934f473b-1c7d-4f37-b8ed-c89cebcf1ad9.avif",
      "/storage/88f04fa7-848e-49c5-ad50-221eab2e2cd9.avif",
      "/storage/571e30fd-a540-4232-b532-cfda1cf62b01.webp",
      "/storage/17d5c9db-ef31-4c1d-a872-2bfc459034e3.webp",
      "/storage/3dc53098-106c-4d5d-8717-46d1a36e66e0.webp",
      "/storage/26234302-6bae-40c1-a9d4-966b94472715.webp",
      "/storage/203437dc-83c6-4b73-b270-52775f6c8e4e.avif",
      "/storage/7b7b67bb-9419-42db-aa8b-1611cb8ade17.avif",
      "/storage/5e02e6b1-d096-4207-8642-10778411604b.avif"
    ],
    "pdfFile": "https://liveinluxurystay.in/storage/4bhk-tropical-villapdf.pdf",
    "video": "/storage/img-8680.mov"
  },
  {
    "slug": "casa-amigo-villa-4bhk",
    "name": "Casa Amigo Villa 4BHK",
    "location": "Lonavala",
    "description": "Experience a luxury stay at Casa Amigo Villa 4BHK in Lonavala.",
    "content": "About Casa Amigo Villa 🏡✨ Welcome to Casa Amigo – a premium 4BHK Pure Veg Villa, designed for families and groups looking for a peaceful, comfortable and luxurious getaway surrounded by the beauty of Lonavala. 🌿🏔️ The villa features 4 spacious air-conditioned bedrooms, each with an attached bathroom, offering privacy and comfort for every guest. The living area is also air-conditioned, creating the perfect space for everyone to come together, relax and make beautiful memories. Step outside and enjoy your very own private swimming pool, or spend peaceful evenings on the large open terrace while taking in the beautiful nature and mountain views. 🌅🏊 The villa also features a fully equipped Pure Veg private kitchen with essential appliances and utensils, making it convenient for families who prefer preparing their own meals. A gas stove can also be arranged for full-fledged cooking at an additional charge. Non-vegetarian food is strictly prohibited inside the villa. For entertainment, guests can enjoy indoor games such as carrom and chess, a 65-inch Smart TV with Netflix access, a music system and complimentary Wi-Fi. Located in a prime location opposite Treasure Island Resort, Casa Amigo offers the perfect combination of convenience, privacy and comfort. Grocery stores and several popular Pure Veg restaurants are just a short drive away. With private parking, a gated complex, housekeeping services and all the comforts needed for a memorable stay, Casa Amigo is a perfect Pure Veg getaway for families and friends looking to enjoy Lonavala in comfort and style. 💛🏡✨",
    "price": 16000,
    "bedrooms": 4,
    "beds": 4,
    "size": 3500,
    "maxAdults": 15,
    "maxChildren": 6,
    "isFeatured": true,
    "amenities": [
      "High speed WiFi",
      "Parking",
      "5 En-suite Bathroom",
      "Air Conditioning in All Bedrooms",
      "Private Jacuzzi",
      "Cutlery",
      "Dedicated Caretaker",
      "Bathtub",
      "Scenic Mountain Views",
      "Oven",
      "24×7 CCTV Security"
    ],
    "images": [
      "/storage/whatsapp-image-2026-09-22-at-14502-pm-3.jpeg",
      "/storage/whatsapp-image-2026-09-22-at-14505-pm-3.jpeg",
      "/storage/whatsapp-image-2026-09-22-at-14506-pm.jpeg",
      "/storage/whatsapp-image-2026-09-22-at-14507-pm.jpeg",
      "/storage/whatsapp-image-2026-09-22-at-14506-pm-3.jpeg",
      "/storage/whatsapp-image-2026-09-22-at-14506-pm-1.jpeg",
      "/storage/whatsapp-image-2026-09-22-at-14506-pm-2.jpeg",
      "/storage/whatsapp-image-2026-09-22-at-14505-pm.jpeg",
      "/storage/whatsapp-image-2026-09-22-at-14505-pm-2.jpeg",
      "/storage/whatsapp-image-2026-09-22-at-14504-pm.jpeg",
      "/storage/whatsapp-image-2026-09-22-at-14505-pm-1.jpeg",
      "/storage/whatsapp-image-2026-09-22-at-14504-pm-3.jpeg"
    ],
    "pdfFile": "https://liveinluxurystay.in/storage/4bhk-pure-vegpdf-2.pdf"
  },
  {
    "slug": "keystone-villa-3bhk",
    "name": "Keystone Villa 3Bhk",
    "location": "Lonavala",
    "description": "Experience a luxury stay at Keystone Villa 3Bhk in Lonavala.",
    "content": "Welcome to your little cosy escape in the heart of Lonavala! 💛 This charming 3BHK villa with a private swimming pool is the perfect place to slow down, relax and create beautiful memories with your favourite people. Located conveniently in the centre of Lonavala, you are close to everything while still enjoying your own private getaway. The villa features 3 cosy, air-conditioned master bedrooms, designed for a comfortable and relaxing stay. One bedroom comes with a lovely private balcony, while one of the bathrooms features a Jacuzzi for those extra moments of relaxation. 🛁✨ Spend your day splashing around in the private outdoor swimming pool, enjoying quality time with friends and family, or head up to the beautiful rooftop sitting area to relax and enjoy the stunning Lonavala sunset. 🌅 For those who love a little fun and friendly competition, the villa also features a clubhouse with indoor games, including a pool table, air hockey and carrom — making sure there is something exciting for everyone to enjoy. 🎱🏒🎲 Cute, cosy and filled with fun spaces, this villa is perfect for families and friends looking for a comfortable getaway with the right mix of relaxation, entertainment and beautiful memories.",
    "price": 10000,
    "bedrooms": 3,
    "beds": 3,
    "size": 3500,
    "maxAdults": 12,
    "maxChildren": 4,
    "isFeatured": true,
    "amenities": [
      "Induction",
      "High speed WiFi",
      "Parking",
      "5 En-suite Bathroom",
      "Air Conditioning in All Bedrooms",
      "Private Jacuzzi",
      "Cutlery",
      "Dedicated Caretaker",
      "Bathtub",
      "Scenic Mountain Views",
      "Oven",
      "24×7 CCTV Security",
      "Power Backup (Inverter)",
      "Spacious Terrace Area",
      "Fresh Towels & Body Wash"
    ],
    "images": [
      "/storage/daff236f-4a33-4817-b738-cd0c1c910ee7.avif",
      "/storage/373bcc96-b820-416a-98ce-4450039b319c.avif",
      "/storage/8c6940cd-d5b8-4456-b7ca-12ee7d486f0c.avif",
      "/storage/3ad6bc06-7212-4533-9d05-7752b122445b.avif",
      "/storage/307a5045-b4f7-4579-ade4-bdf746e10741.avif",
      "/storage/75f3902b-8687-46b4-bc4c-c4e262a49595.avif",
      "/storage/8aa2ecd1-0df4-488d-af7d-65ac1704c877.avif",
      "/storage/6a6063d0-2980-4734-b1f8-ecf4d368c3bb.avif",
      "/storage/2c1d56ca-ef37-4c1f-a8d8-1b91e7721197.avif",
      "/storage/546cc27a-ab05-44b4-bb1e-0c43a0373d5b.avif",
      "/storage/0ace7db9-6b62-40f7-b7ce-a0da37c9471c.avif",
      "/storage/a19c9c41-afa0-4034-abae-0da8fe377bb0.avif"
    ],
    "video": "/storage/img-8683.mp4"
  },
  {
    "slug": "casa-kia-villa-3bhk",
    "name": "Casa Kia Villa 3Bhk",
    "location": "Lonavala",
    "description": "Experience a luxury stay at Casa Kia Villa 3Bhk in Lonavala.",
    "content": "Welcome to your little cosy escape in the heart of Lonavala! 💛 This charming 3BHK villa with a private swimming pool is the perfect place to slow down, relax and create beautiful memories with your favourite people. Located conveniently in the centre of Lonavala, you are close to everything while still enjoying your own private getaway. The villa features 3 cosy, air-conditioned master bedrooms, designed for a comfortable and relaxing stay. One bedroom comes with a lovely private balcony, while one of the bathrooms features a Jacuzzi for those extra moments of relaxation. 🛁✨ Spend your day splashing around in the private outdoor swimming pool, enjoying quality time with friends and family, or head up to the beautiful rooftop sitting area to relax and enjoy the stunning Lonavala sunset. 🌅 For those who love a little fun and friendly competition, the villa also features a clubhouse with indoor games, including a pool table, air hockey and carrom — making sure there is something exciting for everyone to enjoy. 🎱🏒🎲 Cute, cosy and filled with fun spaces, this villa is perfect for families and friends looking for a comfortable getaway with the right mix of relaxation, entertainment and beautiful memories.",
    "price": 10000,
    "bedrooms": 3,
    "beds": 3,
    "size": 3500,
    "maxAdults": 12,
    "maxChildren": 4,
    "isFeatured": true,
    "amenities": [
      "Induction",
      "Parking",
      "5 En-suite Bathroom",
      "Air Conditioning in All Bedrooms",
      "Private Jacuzzi",
      "Cutlery",
      "Dedicated Caretaker",
      "Bathtub",
      "Scenic Mountain Views",
      "Oven",
      "24×7 CCTV Security",
      "Power Backup (Inverter)",
      "Spacious Terrace Area",
      "Fresh Towels & Body Wash"
    ],
    "images": [
      "/storage/f192841c-ad7f-4687-9803-97dc8710a933.avif",
      "/storage/fbff61e3-d2c5-4826-8e4b-70292b5fc518.avif",
      "/storage/fabbc63d-bcbc-48de-b3e5-ae165de1acc0.avif",
      "/storage/d72af161-e0a3-4a53-b4a2-9551dd582361.avif",
      "/storage/d42b3814-52b7-4d19-81bf-48af3b84d311.avif",
      "/storage/c9c2aea4-dfc8-478e-b211-0ce523d1f3aa.avif",
      "/storage/c8aba3d6-c9b8-45df-b5e3-26592754b848.avif",
      "/storage/3436a8c4-d6c2-4e69-af7a-d2a06edf5498.avif",
      "/storage/89de41c2-8126-4c8a-b727-7944c50b4516.avif",
      "/storage/76d33677-4bc0-41eb-9926-c10e63d3c264.avif",
      "/storage/70ea7445-cb07-4dbd-ad21-35b4453af31a.avif",
      "/storage/52c7200a-cf5e-4edc-b2a2-08c2f3446e2a.avif"
    ],
    "pdfFile": "https://liveinluxurystay.in/storage/3bhk-v7-casa-kia.pdf"
  },
  {
    "slug": "flamingo-villa-3bhk",
    "name": "Flamingo Villa 3Bhk",
    "location": "Lonavala",
    "description": "Experience a luxury stay at Flamingo Villa 3Bhk in Lonavala.",
    "content": "Welcome to your little cosy escape in the heart of Lonavala! 💛 This charming 3BHK villa with a private swimming pool is the perfect place to slow down, relax and create beautiful memories with your favourite people. Located conveniently in the centre of Lonavala, you are close to everything while still enjoying your own private getaway. The villa features 3 cosy, air-conditioned master bedrooms, designed for a comfortable and relaxing stay. One bedroom comes with a lovely private balcony, while one of the bathrooms features a Jacuzzi for those extra moments of relaxation. 🛁✨ Spend your day splashing around in the private outdoor swimming pool, enjoying quality time with friends and family, or head up to the beautiful rooftop sitting area to relax and enjoy the stunning Lonavala sunset. 🌅 For those who love a little fun and friendly competition, the villa also features a clubhouse with indoor games, including a pool table, air hockey and carrom — making sure there is something exciting for everyone to enjoy. 🎱🏒🎲 Cute, cosy and filled with fun spaces, this villa is perfect for families and friends looking for a comfortable getaway with the right mix of relaxation, entertainment and beautiful memories.",
    "price": 10000,
    "bedrooms": 3,
    "beds": 3,
    "size": 3500,
    "maxAdults": 12,
    "maxChildren": 4,
    "isFeatured": true,
    "amenities": [
      "Induction",
      "Parking",
      "5 En-suite Bathroom",
      "Air Conditioning in All Bedrooms",
      "Private Jacuzzi",
      "Cutlery",
      "Dedicated Caretaker",
      "Bathtub",
      "Scenic Mountain Views",
      "Oven",
      "24×7 CCTV Security",
      "Power Backup (Inverter)",
      "Spacious Terrace Area",
      "Fresh Towels & Body Wash"
    ],
    "images": [
      "/storage/88801915-b002-4b48-a80a-d92f38a0c38f.avif",
      "/storage/3f04bc0a-388d-4b7d-ba26-f7207780a272.avif",
      "/storage/e27f0270-2f90-4377-82a9-c891cd413253.avif",
      "/storage/d433b769-ade5-4932-8e89-b675646663c3.avif",
      "/storage/7c7e5b7b-7bb5-49fb-8174-7e0c2cf9de5a.avif",
      "/storage/f11d5928-d51c-48bc-95a3-7c4397c2c099.avif",
      "/storage/e6dbe981-584f-4103-85b3-7cdad80cb315.avif",
      "/storage/946b0342-4d53-4047-8746-101d864979f2.avif",
      "/storage/4b423511-7c05-4806-a388-d3acaa2aff05.avif",
      "/storage/d22811ea-9366-41f9-a0b3-08681325d77c.avif",
      "/storage/30274819-014b-4843-b63f-7b5f188aa11b.avif",
      "/storage/da428491-3b77-4f93-9658-8dd7922be85f.avif"
    ],
    "pdfFile": "https://liveinluxurystay.in/storage/v15-3bhk-flamingo-villa.pdf",
    "video": "/storage/img-8681.mp4"
  },
  {
    "slug": "casa-bella-villa-3bhk",
    "name": "Casa Bella Villa 3Bhk",
    "location": "Lonavala",
    "description": "Experience a luxury stay at Casa Bella Villa 3Bhk in Lonavala.",
    "content": "Welcome to your little cosy escape in the heart of Lonavala! 💛 This charming 3BHK villa with a private swimming pool is the perfect place to slow down, relax and create beautiful memories with your favourite people. Located conveniently in the centre of Lonavala, you are close to everything while still enjoying your own private getaway. The villa features 3 cosy, air-conditioned master bedrooms, designed for a comfortable and relaxing stay. One bedroom comes with a lovely private balcony, while one of the bathrooms features a Jacuzzi for those extra moments of relaxation. 🛁✨ Spend your day splashing around in the private outdoor swimming pool, enjoying quality time with friends and family, or head up to the beautiful rooftop sitting area to relax and enjoy the stunning Lonavala sunset. 🌅 For those who love a little fun and friendly competition, the villa also features a clubhouse with indoor games, including a pool table, air hockey and carrom — making sure there is something exciting for everyone to enjoy. 🎱🏒🎲 Cute, cosy and filled with fun spaces, this villa is perfect for families and friends looking for a comfortable getaway with the right mix of relaxation, entertainment and beautiful memories.",
    "price": 10000,
    "bedrooms": 3,
    "beds": 3,
    "size": 3500,
    "maxAdults": 12,
    "maxChildren": 4,
    "isFeatured": true,
    "amenities": [
      "Induction",
      "High speed WiFi",
      "Parking",
      "5 En-suite Bathroom",
      "Air Conditioning in All Bedrooms",
      "Private Jacuzzi",
      "Cutlery",
      "Dedicated Caretaker",
      "Bathtub",
      "Scenic Mountain Views",
      "Oven",
      "24×7 CCTV Security",
      "Power Backup (Inverter)",
      "Spacious Terrace Area",
      "Fresh Towels & Body Wash"
    ],
    "images": [
      "/storage/bc19ebe5-a998-4e4e-b1e3-dc72fe12600c.avif",
      "/storage/72c2700e-b174-4d59-936d-2e0ab7c6ea5b.avif",
      "/storage/66b3de98-14ab-4311-871d-6093850c5649.avif",
      "/storage/0aa66647-7f90-49cb-804b-f41016c2d80d.avif",
      "/storage/39970c84-bf9c-48c7-86e9-2b5290f13e43.avif",
      "/storage/30e80169-98e2-4331-9837-35593235786f.avif",
      "/storage/11e03113-16de-4789-a22b-cb5a72408c3c.avif",
      "/storage/2b836343-e86e-482c-a067-483d6e6b41e6.avif",
      "/storage/3219e792-4941-441b-8424-8fe16122fe25.avif",
      "/storage/830aa340-36aa-42d1-8eed-95cda28ca096.avif",
      "/storage/186bc026-8c78-47df-8211-3c9d1bc746a2.avif",
      "/storage/28b88b16-3922-4edf-b41a-ebb6bb5566b3.avif"
    ],
    "pdfFile": "https://liveinluxurystay.in/storage/3bhk-v17-casa-bella.pdf"
  }
];

export const REEL_VIDEOS = [
  {
    id: 1,
    title: "Casa Coco Walkthrough",
    src: "/videos/WhatsApp Video 2026-01-22 at 12.59.05 PM (1).mp4",
  },
  {
    id: 2,
    title: "Poolside Sunset Vibes",
    src: "/videos/WhatsApp Video 2026-01-22 at 12.59.18 PM.mp4",
  },
  {
    id: 3,
    title: "Marshmallow Villa Tour",
    src: "/videos/WhatsApp Video 2026-01-22 at 12.59.27 PM.mp4",
  },
  {
    id: 4,
    title: "Celebration Setups",
    src: "/videos/WhatsApp Video 2026-01-22 at 12.59.33 PM.mp4",
  },
  {
    id: 5,
    title: "Weekend Escape",
    src: "/videos/WhatsApp Video 2026-01-22 at 12.59.44 PM.mp4",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Shruti",
    role: "Pre-Wedding Shoot Guest",
    quote:
      "Did our pre-wedding shoot at Marshmallow Villa and it was so beautiful! Every corner is photo worthy with such aesthetic interiors and natural light. The hosts were really accommodating!",
    image: "/storage/testimonials/01.png",
  },
  {
    id: 2,
    name: "Jinesh",
    role: "Celebration Guest",
    quote:
      "We celebrated our party here and OMG what a blast! The villa is perfect for pictures and celebration setups. The pool, music space, and decor were just perfect.",
    image: "/storage/testimonials/02.png",
  },
  {
    id: 3,
    name: "Vedant",
    role: "Weekend Group Stay",
    quote:
      "Stayed here with a bunch of friends and we had the best weekend ever! The villa is spacious, super aesthetic, and perfect for group fun. Great hospitality!",
    image: "/storage/testimonials/03.png",
  },
  {
    id: 4,
    name: "Unnati",
    role: "Family Getaway",
    quote:
      "We had a wonderful family getaway at Marshmallow Villa! The kids absolutely loved the big swimming pool—it became our favorite spot to chill and have fun.",
    image: "/storage/testimonials/04.png",
  },
  {
    id: 5,
    name: "Jay",
    role: "Family Retreat",
    quote:
      "This villa is perfect for a peaceful family break. The interiors are stunning, yet so comfortable. The hospitality truly made us feel at home.",
    image: "/storage/testimonials/05.png",
  },
  {
    id: 6,
    name: "Shreya",
    role: "Casa Coco Guest",
    quote:
      "Had an amazing time at Casa Coco Villa with our group! The vibe is chill, the decor is on point, and the pool area is perfect for evening hangouts.",
    image: "/storage/testimonials/01.png",
  },
];

export const GALLERIES: GalleryItem[] = [
  {
    id: 1,
    title: "For Brandshoots",
    description:
      "Meticulously designed aesthetic corners with natural light for fashion, lifestyle, and commercial shoots.",
    image: "/storage/galleries/whatsapp-image-2025-11-30-at-123403-f4a239f2-550x660.webp",
  },
  {
    id: 2,
    title: "For Pre Wedding Shoots",
    description:
      "Romantic poolside decks, lush gardens, and timeless architecture for unforgettable pre-wedding memories.",
    image: "/storage/galleries/whatsapp-image-2025-11-30-at-141804-08ab2579-550x660.webp",
  },
  {
    id: 3,
    title: "Poolside Celebrations",
    description:
      "Spacious outdoor decks and ambient lighting tailored for birthdays, bachelorettes, and private gatherings.",
    image: "/storage/galleries/whatsapp-image-2025-11-30-at-125043-fceedad9-550x660.webp",
  },
  {
    id: 4,
    title: "Luxury Interiors",
    description:
      "Curated furnishings, cozy lounges, and sunlit bedrooms crafted for effortless relaxation.",
    image: "/storage/galleries/1.png",
  },
  {
    id: 5,
    title: "Family Getaways",
    description:
      "Safe, serene, and spacious private villas where every generation feels right at home.",
    image: "/storage/general/dsc09587.jpg",
  },
];

export const CLIENT_DIARIES = [
  {
    id: 1,
    name: "Adarsh",
    tag: "Lonavala Stay",
    image: "/storage/galleries/whatsapp-image-2025-11-30-at-141804-08ab2579-550x660.webp",
  },
  {
    id: 2,
    name: "Aman",
    tag: "Karjat Weekend",
    image: "/storage/galleries/whatsapp-image-2025-11-30-at-125043-fceedad9-550x660.webp",
  },
  {
    id: 3,
    name: "Riya & Friends",
    tag: "Poolside Party",
    image: "/storage/general/img-3986jpg.jpeg",
  },
  {
    id: 4,
    name: "Team Retreat",
    tag: "Casa Coco",
    image: "/storage/general/dsc00460.jpg",
  },
];

export const CONTACT_INFO = {
  brand: "Live In Luxury",
  phonePrimary: "+91 77009 00819",
  phoneSecondary: "+91 93725 32566",
  whatsappUrl: "https://wa.me/917700900819",
  email: "info.liveinluxury@gmail.com",
  address: "Office No 27, Shreeji Arcade, Opera House, Charni Road, Mumbai 400004",
  hours: "Monday to Friday 09:00 to 18:30 | Saturday 15:30",
};
