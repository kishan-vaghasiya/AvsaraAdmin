

export const stats = {
  totalUsers: 4218,
  activeUsers: 3902,
  tradeListings: 612,
  marketListings: 1074,
  schemes: 8,
  pendingApprovals: 23,
};

export const userGrowth = [
  { month: "Mar", users: 2210 },
  { month: "Apr", users: 2540 },
  { month: "May", users: 2890 },
  { month: "Jun", users: 3210 },
  { month: "Jul", users: 3580 },
  { month: "Aug", users: 3940 },
  { month: "Sep", users: 4218 },
];

export const listingSplit = [
  { name: "Trade", value: 612, color: "#F9A825" },
  { name: "Market", value: 1074, color: "#2E7D32" },
  { name: "Schemes", value: 8, color: "#81C784" },
];

export const tradeCategories = [
  { id: "t1", name: "શાકભાજી", nameEn: "Vegetables", icon: "🥬", listings: 214, active: true },
  { id: "t2", name: "અનાજ", nameEn: "Grains", icon: "🌾", listings: 168, active: true },
  { id: "t3", name: "તેલીબિયાં", nameEn: "Oilseeds", icon: "🥜", listings: 96, active: true },
  { id: "t4", name: "ફળ", nameEn: "Fruits", icon: "🍇", listings: 74, active: true },
  { id: "t5", name: "કઠોળ", nameEn: "Pulses", icon: "🫘", listings: 41, active: false },
  { id: "t6", name: "મસાલા", nameEn: "Spices", icon: "🌶️", listings: 19, active: true },
];

export const marketCategories = [
  { id: "m1", name: "ગાય", nameEn: "Cow", icon: "🐄", group: "Livestock", listings: 132, active: true },
  { id: "m2", name: "ભેંસ", nameEn: "Buffalo", icon: "🐃", group: "Livestock", listings: 98, active: true },
  { id: "m3", name: "બળદ", nameEn: "Ox", icon: "🐂", group: "Livestock", listings: 41, active: true },
  { id: "m4", name: "ઘેટાં-બકરાં", nameEn: "Sheep & Goat", icon: "🐐", group: "Livestock", listings: 77, active: true },
  { id: "m5", name: "મરઘાં", nameEn: "Poultry", icon: "🐓", group: "Livestock", listings: 63, active: true },
  { id: "m6", name: "ટ્રેક્ટર", nameEn: "Tractor", icon: "🚜", group: "Machinery", listings: 156, active: true },
  { id: "m7", name: "ટ્રોલી", nameEn: "Trolley", icon: "🚛", group: "Machinery", listings: 54, active: true },
  { id: "m8", name: "રોટાવેટર", nameEn: "Rotavator", icon: "⚙️", group: "Machinery", listings: 38, active: false },
  { id: "m9", name: "થ્રેસર", nameEn: "Thresher", icon: "🌾", group: "Machinery", listings: 29, active: true },
  { id: "m10", name: "ઓજાર", nameEn: "Tools", icon: "🔧", group: "Machinery", listings: 87, active: true },
  { id: "m11", name: "ડ્રિપ", nameEn: "Drip Irrigation", icon: "💧", group: "Irrigation", listings: 46, active: true },
  { id: "m12", name: "ફોર વ્હીલ", nameEn: "Four Wheeler", icon: "🚗", group: "Vehicles", listings: 22, active: true },
];

// Individual product posts shown in the app's Trade (Marketplace) tab.
// Anything added here from the admin panel appears in the app exactly like a
// farmer-submitted post — same card, same detail screen.
export const tradeListings = [
  {
    id: "tl1",
    name: "તાજા મગફળી",
    nameEn: "Fresh Groundnuts Premium Quality",
    categoryId: "t3",
    price: 50,
    quantity: 100,
    unit: "Kg",
    sellerName: "રમેશભાઈ પટેલ",
    location: "અમદાવાદ, ગુજરાત",
    phone: "+91 98765 43210",
    rating: 4.5,
    verified: true,
    status: "active",
    postedBy: "admin",
    image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=600&q=80",
    postedAt: "2024-09-10",
  },
  {
    id: "tl2",
    name: "ઓર્ગેનિક ઘઉં",
    nameEn: "Organic Wheat",
    categoryId: "t2",
    price: 32,
    quantity: 500,
    unit: "Kg",
    sellerName: "જયેશભાઈ ઠાકોર",
    location: "મહેસાણા, ગુજરાત",
    phone: "+91 98250 11223",
    rating: 4.2,
    verified: true,
    status: "active",
    postedBy: "farmer",
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=600&q=80",
    postedAt: "2024-09-08",
  },
  {
    id: "tl3",
    name: "તાજા શાકભાજી મિક્સ",
    nameEn: "Fresh Mixed Vegetables",
    categoryId: "t1",
    price: 18,
    quantity: 80,
    unit: "Kg",
    sellerName: "કિશનભાઈ પટેલ",
    location: "સુરત, ગુજરાત",
    phone: "+91 90987 65432",
    rating: 4.0,
    verified: false,
    status: "pending",
    postedBy: "farmer",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80",
    postedAt: "2024-09-11",
  },
  {
    id: "tl4",
    name: "કપાસ પ્રીમિયમ ગ્રેડ",
    nameEn: "Cotton Premium Grade",
    categoryId: "t2",
    price: 6200,
    quantity: 12,
    unit: "Quintal",
    sellerName: "SmartKhedut Team",
    location: "રાજકોટ, ગુજરાત",
    phone: "+91 79999 00011",
    rating: 4.8,
    verified: true,
    status: "active",
    postedBy: "admin",
    image: "https://images.unsplash.com/photo-1594915514139-8a3f8f9d3358?w=600&q=80",
    postedAt: "2024-09-05",
  },
];

// Individual ads shown in the app's Market (Khedut Bazar) tab — livestock,
// machinery, vehicles etc. Same idea: admin-added rows show up in-app too.
export const marketListings = [
  {
    id: "ml1",
    title: "તંદુરસ્ત ઘેટાં-બકરાં જોડી",
    categoryId: "m4",
    price: 21000,
    year: "2024",
    location: "જુનાગઢ, ગુજરાત",
    phone: "+91 98765 43210",
    description: "તંદુરસ્ત અને રસીકરણ કરેલ ઘેટાં-બકરાંની જોડી વેચાણ માટે ઉપલબ્ધ છે.",
    condition: "Used",
    verified: true,
    status: "active",
    postedBy: "farmer",
    images: [
      "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=600&q=80",
    ],
    postedAt: "2024-09-09",
  },
  {
    id: "ml2",
    title: "મહિન્દ્રા ટ્રેક્ટર 575 DI",
    categoryId: "m6",
    price: 485000,
    year: "2021",
    location: "રાજકોટ, ગુજરાત",
    phone: "+91 98250 11223",
    description: "સારી હાલતમાં, નિયમિત સર્વિસ કરેલ ટ્રેક્ટર. તમામ દસ્તાવેજો પૂર્ણ છે.",
    condition: "Used",
    verified: true,
    status: "active",
    postedBy: "admin",
    images: [
      "https://images.unsplash.com/photo-1605338198926-d0088e02e086?w=600&q=80",
    ],
    postedAt: "2024-09-07",
  },
  {
    id: "ml3",
    title: "ગીર ગાય - વધુ દૂધ ઉત્પાદન",
    categoryId: "m1",
    price: 65000,
    year: "2022",
    location: "અમરેલી, ગુજરાત",
    phone: "+91 90987 65432",
    description: "ગીર ઓલાદની ગાય, દરરોજ 12-14 લિટર દૂધ આપે છે.",
    condition: "Used",
    verified: false,
    status: "pending",
    postedBy: "farmer",
    images: [
      "https://images.unsplash.com/photo-1546445317-29f4545e9d53?w=600&q=80",
    ],
    postedAt: "2024-09-11",
  },
  {
    id: "ml4",
    title: "નવી ડ્રિપ ઇરિગેશન કીટ",
    categoryId: "m11",
    price: 14500,
    year: "2024",
    location: "ભરૂચ, ગુજરાત",
    phone: "+91 79999 00011",
    description: "1 એકર માટે સંપૂર્ણ ડ્રિપ ઇરિગેશન સેટ, હજુ સીલબંધ.",
    condition: "New",
    verified: true,
    status: "active",
    postedBy: "admin",
    images: [
      "https://images.unsplash.com/photo-1595855709989-11a5e5c74a1d?w=600&q=80",
    ],
    postedAt: "2024-09-04",
  },
];

export const users = [
  { id: "u1", name: "Kishan Patel", phone: "+91 98765 43210", location: "Ahmedabad, Gujarat", crops: "Groundnut, Wheat, Cotton", joined: "2024-02-11", status: "active", verified: true },
  { id: "u2", name: "Test User", phone: "+91 98250 11223", location: "Ahmedabad, Gujarat", crops: "Groundnut", joined: "2024-03-02", status: "active", verified: true },
  { id: "u3", name: "Test User 2", phone: "+91 97123 44556", location: "Bharuch, Gujarat", crops: "Cotton, Bajra", joined: "2024-04-19", status: "active", verified: false },
  { id: "u4", name: "Test User 3", phone: "+91 90987 65432", location: "Surat, Gujarat", crops: "Sugarcane", joined: "2024-05-06", status: "deactivated", verified: true },
  { id: "u5", name: "Test User 4", phone: "+91 99887 66554", location: "Vadodara, Gujarat", crops: "Wheat, Maize", joined: "2024-05-30", status: "active", verified: true },
  { id: "u6", name: "Test User 5", phone: "+91 91234 56780", location: "Mehsana, Gujarat", crops: "Castor, Cumin", joined: "2024-06-14", status: "active", verified: false },
  { id: "u7", name: "Test User 6", phone: "+91 88990 11223", location: "Rajkot, Gujarat", crops: "Groundnut, Cotton", joined: "2024-07-02", status: "deactivated", verified: true },
];

export const schemes = [
  { id: "s1", name: "પ્રધાનમંત્રી કિસાન સન્માન નિધિ", nameEn: "PM Kisan Samman Nidhi", tag: "PM Scheme", benefit: "₹6,000/year", active: true },
  { id: "s2", name: "કિસાન ક્રેડિટ કાર્ડ", nameEn: "Kisan Credit Card", tag: "Loan", benefit: "₹3 Lakh Loan", active: true },
  { id: "s3", name: "પ્રધાનમંત્રી ફસલ વીમા યોજના", nameEn: "PM Fasal Bima Yojana", tag: "Insurance", benefit: "90% Subsidy", active: true },
  { id: "s4", name: "PM કૃષિ સિંચાઈ યોજના", nameEn: "PM Krishi Sinchai Yojana", tag: "Subsidy", benefit: "Up to 55% Subsidy", active: false },
];
