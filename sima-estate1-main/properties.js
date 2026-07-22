/**
 * SiamEstates — Central Property Database
 * All property data lives here. property-details.html reads from this
 * using the ?id= query parameter to render the correct property.
 */
const PROPERTIES = [
  {
    id: 1,
    title: 'Luxury Sky Condo in Sukhumvit',
    type: 'buy',
    propertyType: 'Condo',
    badge: 'Featured',
    price: '฿12,500,000',
    location: 'Sukhumvit, Watthana, Bangkok',
    city: 'Bangkok',
    beds: 2,
    baths: 2,
    area: '85 m²',
    images: ['./assets/2.jpg', './assets/4.jpg', './assets/7.jpg'],
    agent: { name: 'Somchai Thongkam', initials: 'ST', listed: '3 days ago' },
    description: [
      'Welcome to this stunning luxury sky condo in the heart of Sukhumvit, one of Bangkok\'s most prestigious neighborhoods. This beautifully appointed 2-bedroom residence offers panoramic city views from floor-to-ceiling windows, allowing natural light to flood every room.',
      'The open-plan living and dining area features premium Italian marble flooring, a state-of-the-art kitchen with Miele appliances, and a spacious balcony perfect for entertaining or simply enjoying the breathtaking Bangkok skyline. Both bedrooms are generously sized with built-in wardrobes and en-suite bathrooms.',
      'Residents enjoy access to world-class amenities including an infinity pool on the 50th floor, a fully equipped fitness center, a sky lounge, 24/7 concierge service, and secure underground parking. Located steps from BTS Phrom Phong, Emporium Mall, and Benjasiri Park.'
    ],
    amenities: ['City View', 'Fully Furnished', 'Air Conditioning', 'Swimming Pool', 'Fitness Center', '24/7 Security', 'Concierge', 'Parking']
  },
  {
    id: 2,
    title: 'Beachfront Pool Villa',
    type: 'buy',
    propertyType: 'Villa',
    badge: 'Featured',
    price: '฿45,000,000',
    location: 'Chaweng Beach, Koh Samui',
    city: 'Koh Samui',
    beds: 4,
    baths: 5,
    area: '420 m²',
    images: ['./assets/3.jpg', './assets/5.jpg', './assets/8.jpg'],
    agent: { name: 'Naree Suwanrat', initials: 'NS', listed: '5 days ago' },
    description: [
      'An extraordinary beachfront pool villa located on the pristine sands of Chaweng Beach, Koh Samui. This magnificent 4-bedroom estate seamlessly blends tropical luxury with modern sophistication, offering direct access to the turquoise waters of the Gulf of Thailand.',
      'The villa features an expansive open-plan living area that flows effortlessly to the outdoor terrace and infinity pool, creating the ultimate indoor-outdoor living experience. The gourmet kitchen is equipped with top-of-the-line Sub-Zero and Wolf appliances, while the master suite boasts a private balcony with unobstructed ocean views.',
      'Set within lush tropical gardens, the property includes a private infinity pool, outdoor dining pavilion, staff quarters, and a two-car garage. This is a rare opportunity to own a piece of paradise on one of Thailand\'s most coveted beaches.'
    ],
    amenities: ['Beachfront', 'Private Pool', 'Ocean View', 'Fully Furnished', 'Air Conditioning', 'Garden', 'Staff Quarters', 'Parking']
  },
  {
    id: 3,
    title: 'Penthouse with Skyline Views',
    type: 'buy',
    propertyType: 'Condo',
    badge: 'Featured',
    price: '฿28,000,000',
    location: 'Silom, Bangkok',
    city: 'Bangkok',
    beds: 3,
    baths: 3,
    area: '220 m²',
    images: ['./assets/4.jpg', './assets/2.jpg', './assets/6.jpg'],
    agent: { name: 'Pravit Chanthorn', initials: 'PC', listed: '1 week ago' },
    description: [
      'Perched atop one of Silom\'s most iconic towers, this exceptional penthouse offers an unrivaled living experience in Bangkok\'s vibrant financial district. With 220 square meters of meticulously designed living space and floor-to-ceiling windows on three sides, the panoramic views of the city are simply spectacular.',
      'The residence features three spacious bedrooms, each with its own en-suite bathroom, a grand living room with 4-meter ceilings, and a chef\'s kitchen with Gaggenau appliances. Premium finishes include Italian marble, custom millwork, and smart home automation throughout.',
      'Exclusive building amenities include a rooftop infinity pool, private screening room, wine cellar, spa, and direct access to BTS Sala Daeng and MRT Silom stations. The surrounding neighborhood offers world-class dining, shopping at Silom Complex, and the famous Lumpini Park just minutes away.'
    ],
    amenities: ['Skyline View', 'Smart Home', 'Air Conditioning', 'Swimming Pool', 'Fitness Center', '24/7 Security', 'Wine Cellar', 'Spa']
  },
  {
    id: 4,
    title: 'Charming Lanna Townhouse',
    type: 'rent',
    propertyType: 'Townhouse',
    badge: '',
    price: '฿35,000 / month',
    location: 'Nimmanhaemin, Chiang Mai',
    city: 'Chiang Mai',
    beds: 3,
    baths: 3,
    area: '180 m²',
    images: ['./assets/8.jpg', './assets/3.jpg', './assets/5.jpg'],
    agent: { name: 'Malai Pattana', initials: 'MP', listed: '2 days ago' },
    description: [
      'Discover the perfect blend of traditional Lanna charm and modern comfort in this beautifully renovated townhouse in the heart of Nimmanhaemin, Chiang Mai\'s trendiest neighborhood. This 3-bedroom residence has been lovingly restored to preserve its original character while incorporating contemporary amenities.',
      'The ground floor features an open-plan living and dining area with exposed brick walls and teak wood accents, flowing into a fully equipped modern kitchen. A private courtyard garden provides a serene escape from the bustling streets. Upstairs, three well-appointed bedrooms offer comfortable retreats, each with its own bathroom.',
      'Located on one of Nimman\'s most sought-after sois, you\'re steps from the best cafés, boutiques, art galleries, and restaurants the city has to offer. Maya Lifestyle Shopping Center and Chiang Mai University are just a short walk away.'
    ],
    amenities: ['Garden', 'Fully Furnished', 'Air Conditioning', 'Wi-Fi', 'Washer/Dryer', 'Pet Friendly', 'Covered Parking', 'Near Transit']
  },
  {
    id: 5,
    title: 'Modern Pool Villa Pattaya',
    type: 'buy',
    propertyType: 'Villa',
    badge: '',
    price: '฿18,500,000',
    location: 'Pratamnak Hill, Pattaya',
    city: 'Pattaya',
    beds: 3,
    baths: 4,
    area: '320 m²',
    images: ['./assets/5.jpg', './assets/3.jpg', './assets/7.jpg'],
    agent: { name: 'Kittisak Boonma', initials: 'KB', listed: '4 days ago' },
    description: [
      'This stunning modern pool villa is situated in the exclusive Pratamnak Hill area, renowned as Pattaya\'s most prestigious residential enclave. Designed by an award-winning architect, the villa combines clean contemporary lines with tropical living at its finest.',
      'Spanning 320 square meters across two levels, the home features three luxurious bedrooms, four bathrooms, and expansive living spaces that open onto a private swimming pool surrounded by manicured tropical landscaping. The master suite occupies the entire upper level with a walk-in closet, spa-like bathroom, and a private terrace.',
      'The property includes a fully equipped Western kitchen, a separate maid\'s room, a double garage, and a state-of-the-art security system. Pratamnak Hill offers easy access to Pattaya\'s best beaches, international restaurants, and is just 90 minutes from Bangkok\'s Suvarnabhumi Airport.'
    ],
    amenities: ['Private Pool', 'Sea View', 'Fully Furnished', 'Air Conditioning', 'Garden', 'Maid\'s Room', 'CCTV Security', 'Double Garage']
  },
  {
    id: 6,
    title: 'Seaview Studio Apartment',
    type: 'rent',
    propertyType: 'Apartment',
    badge: '',
    price: '฿18,000 / month',
    location: 'Khao Takiab, Hua Hin',
    city: 'Hua Hin',
    beds: 1,
    baths: 1,
    area: '45 m²',
    images: ['./assets/2.jpg', './assets/4.jpg', './assets/7.jpg'],
    agent: { name: 'SiamEstates Agent', initials: 'S', listed: '2 days ago' },
    description: [
      'Experience the ultimate coastal living in this stunning seaview studio apartment located in the prestigious Khao Takiab area of Hua Hin. Enjoy breathtaking ocean vistas from your private balcony, perfect for morning coffees and sunset relaxations.',
      'The apartment features a modern open-plan design, fully furnished with high-end appliances and elegant decor. Residents have exclusive access to a large infinity pool, a state-of-the-art fitness center, and direct beach access. With 24/7 security and a tranquil environment, this is an ideal retreat for those seeking luxury and comfort by the sea.'
    ],
    amenities: ['Ocean View', 'Fully Furnished', 'Air Conditioning', 'Swimming Pool', 'Fitness Center', '24/7 Security', 'Direct Beach Access', 'Balcony']
  },
  {
    id: 7,
    title: 'Modern Tropical Estate',
    type: 'buy',
    propertyType: 'Villa',
    badge: 'New',
    price: '฿32,000,000',
    location: 'Mae Rim, Chiang Mai',
    city: 'Chiang Mai',
    beds: 5,
    baths: 6,
    area: '580 m²',
    images: ['./assets/5.jpg', './assets/8.jpg', './assets/3.jpg'],
    agent: { name: 'Anong Rattana', initials: 'AR', listed: '1 day ago' },
    description: [
      'Nestled in the lush foothills of Mae Rim, just 20 minutes from Chiang Mai city center, this magnificent tropical estate offers an unparalleled lifestyle surrounded by nature. The 5-bedroom property sits on over 1 rai of beautifully landscaped grounds with mountain views in every direction.',
      'The main residence features soaring ceilings, walls of glass, and seamless indoor-outdoor flow. A grand entertaining area opens to a sprawling terrace with an infinity-edge pool overlooking the valley. The gourmet kitchen, wine room, and home theater make this property ideal for both intimate family living and lavish entertaining.',
      'Additional features include a separate guest cottage, staff quarters, organic herb garden, koi pond, and a covered outdoor BBQ pavilion. The estate offers complete privacy while remaining conveniently close to Chiang Mai\'s international schools, hospitals, and the Chiang Mai International Airport.'
    ],
    amenities: ['Mountain View', 'Private Pool', 'Garden', 'Home Theater', 'Wine Room', 'Guest Cottage', 'Staff Quarters', 'Organic Garden']
  },
  {
    id: 8,
    title: 'Mountain View Retreat',
    type: 'rent',
    propertyType: 'House',
    badge: '',
    price: '฿45,000 / month',
    location: 'Pai, Mae Hong Son',
    city: 'Mae Hong Son',
    beds: 3,
    baths: 2,
    area: '150 m²',
    images: ['./assets/6.jpg', './assets/8.jpg', './assets/5.jpg'],
    agent: { name: 'Worapat Dee', initials: 'WD', listed: '6 days ago' },
    description: [
      'Escape to this enchanting mountain retreat in Pai, one of Thailand\'s most beloved destinations for its stunning natural beauty and laid-back atmosphere. This charming 3-bedroom house is perched on a hillside with sweeping views of the surrounding mountains and rice paddies.',
      'The home features an open-plan living area with a cozy fireplace for cool-season evenings, a modern kitchen with local teak cabinetry, and a wraparound veranda that serves as the perfect spot for morning yoga or evening sundowners. Each bedroom is designed as a peaceful sanctuary with views of the mountains.',
      'The property includes a private garden with fruit trees, a meditation deck, and covered parking. Located just 10 minutes from Pai\'s famous Walking Street, yet far enough to enjoy complete peace and tranquility. Ideal for remote workers, artists, or anyone seeking a slower pace of life.'
    ],
    amenities: ['Mountain View', 'Garden', 'Fireplace', 'Fully Furnished', 'Wi-Fi', 'Covered Parking', 'Meditation Deck', 'Pet Friendly']
  },
  {
    id: 9,
    title: 'Urban Studio Apartment',
    type: 'rent',
    propertyType: 'Apartment',
    badge: '',
    price: '฿25,000 / month',
    location: 'Thong Lo, Bangkok',
    city: 'Bangkok',
    beds: 1,
    baths: 1,
    area: '40 m²',
    images: ['./assets/7.jpg', './assets/2.jpg', './assets/4.jpg'],
    agent: { name: 'Pim Srisai', initials: 'PS', listed: '3 days ago' },
    description: [
      'A sleek and stylish studio apartment in the vibrant Thong Lo neighborhood, Bangkok\'s most cosmopolitan district. This beautifully designed space maximizes every square meter with clever built-in storage, a fully equipped kitchenette, and a comfortable sleeping area separated by a chic partition.',
      'The building offers fantastic amenities including a rooftop swimming pool with city views, a modern fitness center, co-working lounge, and 24/7 security. Located on Sukhumvit Soi 55, you\'re surrounded by Bangkok\'s best dining, nightlife, and shopping, with BTS Thong Lo station just a 3-minute walk away.'
    ],
    amenities: ['City View', 'Fully Furnished', 'Air Conditioning', 'Rooftop Pool', 'Fitness Center', '24/7 Security', 'Co-working Space', 'Near BTS']
  },
  {
    id: 10,
    title: 'Luxury Beachfront Villa Phuket',
    type: 'buy',
    propertyType: 'Villa',
    badge: 'Featured',
    price: '฿55,000,000',
    location: 'Bang Tao Beach, Phuket',
    city: 'Phuket',
    beds: 4,
    baths: 4,
    area: '450 m²',
    images: ['./assets/4.jpg', './assets/3.jpg', './assets/5.jpg'],
    agent: { name: 'Kanya Somboon', initials: 'KS', listed: '1 day ago' },
    description: [
      'Experience the pinnacle of island living in this magnificent 4-bedroom beachfront villa located on the exclusive shores of Bang Tao Beach, Phuket.',
      'This contemporary masterpiece offers direct beach access, a private 15-meter infinity pool, and expansive living areas with panoramic ocean views. Every detail has been crafted to provide the ultimate luxury experience.'
    ],
    amenities: ['Beachfront', 'Private Pool', 'Ocean View', 'Fully Furnished', 'Air Conditioning', 'Home Theater', '24/7 Security', 'Parking']
  }
];

/**
 * Get a property by its ID.
 * @param {number|string} id
 * @returns {object|undefined}
 */
function getPropertyById(id) {
  return PROPERTIES.find(p => p.id === Number(id));
}
