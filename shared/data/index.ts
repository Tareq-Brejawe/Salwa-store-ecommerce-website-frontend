/* eslint-disable @typescript-eslint/no-explicit-any */
import { CountryData, Filter, Footer, Offer, Tab } from "../types";
import { Beauty, brand1, brand10, brand11, brand12, brand13, brand14, brand15, brand16, brand17, brand18, brand19, brand2, brand20, brand3, brand4, brand5, brand6, brand7, brand8, brand9, Fregrances, Furniture, Kitchen, Laptops, Men, Mobileaccessories, Perfumes, SkinCare, SmartPhone, Smartphones, Watches, Women } from "../assets/images";


export const Tabs :Tab[] = [
    {
        id:1,
        title:"Men",
        itmes:[
        {header:"Clothing",Links:["Traditional wear",
        "T-shirts",
        "Polos",
        "Shirts",
        "Pants",
        "Jeans",
        "Sportswear"]
        },
        {header:"Footwear",Links:["Sports shoes","Sneakers",
        "Loafers",
        "Formal shoes",
        "Arabic sandals",
        "Boots",
        "Flip flops",
        "Slides"]},
        {header:"Bags & accessories",Links:[
        "Backpacks",
        "Wallets",
        "Luggage",
        "Laptop bags & cases",
        "Jewelry",
        "Belts",
        "Watches",
        "Eyewear"]},
        ],
        images:[brand1,brand2,brand3,brand4],
        MainImage:Men
    }
    ,{
        id:2,
        title:"Women",
        itmes:[
        {header:"Clothing",Links:["Traditional wear",
        "T-shirts",
        "Polos",
        "Shirts",
        "Pants",
        "Jeans",
          "Sportswear"]
          },
          {header:"Footwear",Links:["Sports shoes",
          "Sneakers",
          "Sandals",
          "Heels",
          "Flats",
          "Boots",
          "Flip flops",
          "Slides"]},
          {header:"Bags & accessories",Links:[
          "Backpacks",
          "Handbags",
          "Luggage",
          "Wallets",
          "Eyewear"]},
          ],
          images:[brand5,brand6,brand7,brand8],
          MainImage:Women
          }
    ,{
          id:3,
        title:"Beauty",
        itmes:[
        {header:"Makeup",Links:[
        "Mascaras",
        "Foundations",
        "Blushers & bronzers",
        "Eye palettes",
        "Lip glosses",
        "Makeup brushes",
        "Makeup bags"]},
        {header:"Fragrance",Links:[
        "Women's perfumes",
        "Men's perfumes",
        "Arabic perfumes",
        "Gift sets",
        "Luxe fragrances",
        "Body mists",
        "Bestsellers"]},
        {header:"Grooming & styling tools",Links:[
        "Hair dryers",
        "Hair straighteners",
        "Hair curling irons",
        "Hair rollers",
        "IPL & laser",
        "Epilators"]},
        ],
          images:[brand9,brand10,brand11,brand12],
            MainImage:Fregrances
            }
            ,{
        id:4,
        title:"Skin-care",
        itmes:[{header:"Skincare",Links:[
        "Moisturizers",
        "Suncare",
        "Cleansers",
        "Bath & body",
        "Treatments & serums",
        "Toners",
        "Giftsets"]},
        {header:"Haircare",Links:[
        "Shampoos",
        "Conditioners",
        "Hair masks",
        "Hair oils & serums",
        "Hair color",
        "Hair loss products",
        "Professional range"]},
        {header:"Men's care",Links:[
        "Trimmers",
        "Razors",
        "Shaving creams",
        "Body washes",
        "After shaves",
        "Beard care",
        "Hair styling"]},

        ],
                images:[brand13,brand14, brand15,brand16],
                MainImage:SkinCare,
            }
            ,{
        id:5,
        title:"Electronics",
        itmes:[{header:"Mobiles & Accessories",Links:[
        "Galaxy AI",
        "iPhone 17 Series",
        "Premium Androids",
        "Tablets",
        "Headsets & Speakers",
        "Wearables",
        "Power Banks",
        "Chargers"]},
        {header:"iPhone 17 Series",Links:[
        "iPhone 17",
        "iPhone 17 Air",
        "iPhone 17 Pro",
        "iPhone 17 Pro Max"]},
        {header:"Laptops & Accessories",Links:[
        "MacBooks",
        "Powerful Laptops",
        "Gaming Laptops",
        "Budget Laptops",
        "Monitors",
        "Printers",
        "Input Devices"]},
        ],
          images:[brand17,brand18,brand19,brand20],
          MainImage:SmartPhone
            }
        ]
export const _Offers:Offer[]=[
  {
  title:"Laptops",
  img:Laptops,
  url:"/all-products/laptops"
},
{
  title:"Beauty",
  img:Beauty,
  url:"/all-products/beauty"
},
{
  title:"Perfumes",
  img:Perfumes,
  url:"/all-products/fragrances"
},
{
  title:"Furniture",
  img:Furniture,
  url:"/all-products/furniture"
},
{
  title:"Kitchen Accessories",
  img:Kitchen,
  url:"/all-products/kitchen-accessories"
},
{
  title:"Watches",
  img:Watches,
  url:"/all-products/mens-watches"
},
{
  title:"Smartphones",
  img:Smartphones,
  url:"/all-products/smartphones"
},
{
  title:"Mobile Accessories",
  img:Mobileaccessories,
  url:"/all-products/mobile-accessories"
}
]

export const footerItems:Footer[] = [
    {
      title: "Get support",
      links: [
        { title: "Help Center", link: "help-center" },
        { title: "Live chat", link: "live-chat" },
        { title: "Check order status", link: "check-order" },
        { title: "Refunds", link: "refunds" },
        { title: "Report abuse", link: "report-abuse" },
      ],
    },
    {
      title: "Payments and protections",
      links: [
        { title: "Safe and easy payments", link: "safe-payments" },
        { title: "Money-back policy", link: "money-back" },
        { title: "On-time shipping", link: "shipping" },
        { title: "After-sales protections", link: "sales-protections" },
        { title: "Product monitoring services", link: "monitoring-services" },
      ],
    },
    {
      title: "Source on salwastore",
      links: [
        { title: "Request for Quotation", link: "request-quotation" },
        { title: "Membership program", link: "membership-program" },
        { title: "Salwastore Reads", link: "reads" },
        { title: "Sales tax and VAT", link: "sales-tax" },
      ],
    },
    {
      title: "Sell on salwastore",
      links: [
        { title: "Start selling", link: "start-selling" },
        { title: "Seller central", link: "seller-central" },
        { title: "Become a verified supplier", link: "verified-supplier" },
        { title: "Partnerships", link: "partnerships" },
      ],
    },
  ];

   export const rules = [
    { title: "Policies and rules", link: "policies-rules" },
    { title: "Legal Notice", link: "legal-notice" },
    { title: "Product Listing policy", link: "product-policy" },
    { title: "Privacy Policy", link: "privacy-policy" },
    { title: "Term of Use", link: "term-use" },
  ];

export const countryCities: CountryData[] = [
  { name: "Afghanistan", code: "AF", cities: ["Kabul", "Kandahar", "Herat", "Mazar-i-Sharif", "Jalalabad", "Kunduz", "Ghazni"] },
  { name: "Albania", code: "AL", cities: ["Tirana", "Durrës", "Vlorë", "Elbasan", "Shkodër", "Fier", "Korçë"] },
  { name: "Algeria", code: "DZ", cities: ["Algiers", "Oran", "Constantine", "Annaba", "Blida", "Batna", "Djelfa", "Sétif"] },
  { name: "Argentina", code: "AR", cities: ["Buenos Aires", "Córdoba", "Rosario", "Mendoza", "Tucumán", "La Plata", "Mar del Plata", "Salta"] },
  { name: "Australia", code: "AU", cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Canberra", "Gold Coast", "Darwin"] },
  { name: "Austria", code: "AT", cities: ["Vienna", "Graz", "Linz", "Salzburg", "Innsbruck", "Klagenfurt"] },
  { name: "Bahrain", code: "BH", cities: ["Manama", "Riffa", "Muharraq", "Hamad Town", "Isa Town", "Sitra"] },
  { name: "Bangladesh", code: "BD", cities: ["Dhaka", "Chittagong", "Sylhet", "Rajshahi", "Khulna", "Mymensingh"] },
  { name: "Belgium", code: "BE", cities: ["Brussels", "Antwerp", "Ghent", "Bruges", "Liège", "Namur"] },
  { name: "Brazil", code: "BR", cities: ["São Paulo", "Rio de Janeiro", "Salvador", "Brasília", "Fortaleza", "Belo Horizonte", "Manaus", "Curitiba"] },
  { name: "Canada", code: "CA", cities: ["Toronto", "Montreal", "Vancouver", "Calgary", "Edmonton", "Ottawa", "Winnipeg", "Quebec City"] },
  { name: "Chile", code: "CL", cities: ["Santiago", "Valparaíso", "Concepción", "La Serena", "Antofagasta", "Temuco"] },
  { name: "China", code: "CN", cities: ["Beijing", "Shanghai", "Guangzhou", "Shenzhen", "Chengdu", "Wuhan", "Xi'an", "Hangzhou", "Chongqing", "Nanjing"] },
  { name: "Colombia", code: "CO", cities: ["Bogotá", "Medellín", "Cali", "Barranquilla", "Cartagena", "Cúcuta"] },
  { name: "Czech Republic", code: "CZ", cities: ["Prague", "Brno", "Ostrava", "Plzeň", "Liberec", "Olomouc"] },
  { name: "Denmark", code: "DK", cities: ["Copenhagen", "Aarhus", "Odense", "Aalborg", "Esbjerg", "Randers"] },
  { name: "Egypt", code: "EG", cities: ["Cairo", "Alexandria", "Giza", "Port Said", "Suez", "Luxor", "Mansoura", "Tanta", "Asyut", "Aswan"] },
  { name: "Finland", code: "FI", cities: ["Helsinki", "Espoo", "Tampere", "Vantaa", "Oulu", "Turku"] },
  { name: "France", code: "FR", cities: ["Paris", "Marseille", "Lyon", "Toulouse", "Nice", "Nantes", "Strasbourg", "Bordeaux", "Lille"] },
  { name: "Germany", code: "DE", cities: ["Berlin", "Hamburg", "Munich", "Cologne", "Frankfurt", "Stuttgart", "Düsseldorf", "Leipzig", "Dresden"] },
  { name: "Ghana", code: "GH", cities: ["Accra", "Kumasi", "Tamale", "Sekondi-Takoradi", "Cape Coast", "Tema"] },
  { name: "Greece", code: "GR", cities: ["Athens", "Thessaloniki", "Patras", "Heraklion", "Larissa", "Volos"] },
  { name: "India", code: "IN", cities: ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Ahmedabad", "Chennai", "Kolkata", "Surat", "Pune", "Jaipur", "Lucknow", "Kanpur", "Nagpur"] },
  { name: "Indonesia", code: "ID", cities: ["Jakarta", "Surabaya", "Bandung", "Bekasi", "Medan", "Semarang", "Makassar", "Batam", "Bogor"] },
  { name: "Iran", code: "IR", cities: ["Tehran", "Mashhad", "Isfahan", "Karaj", "Tabriz", "Shiraz", "Ahvaz", "Qom", "Kermanshah", "Rasht"] },
  { name: "Iraq", code: "IQ", cities: ["Baghdad", "Basra", "Mosul", "Erbil", "Sulaymaniyah", "Kirkuk", "Najaf", "Karbala", "Nasiriyah"] },
  { name: "Ireland", code: "IE", cities: ["Dublin", "Cork", "Limerick", "Galway", "Waterford", "Drogheda"] },
  { name: "Israel", code: "IL", cities: ["Jerusalem", "Tel Aviv", "Haifa", "Rishon LeZion", "Petah Tikva", "Ashdod", "Netanya"] },
  { name: "Italy", code: "IT", cities: ["Rome", "Milan", "Naples", "Turin", "Palermo", "Genoa", "Bologna", "Florence", "Venice"] },
  { name: "Japan", code: "JP", cities: ["Tokyo", "Osaka", "Nagoya", "Sapporo", "Fukuoka", "Kobe", "Kyoto", "Saitama", "Hiroshima", "Sendai"] },
  { name: "Jordan", code: "JO", cities: ["Amman", "Zarqa", "Irbid", "Aqaba", "Madaba", "Jerash", "Karak"] },
  { name: "Kazakhstan", code: "KZ", cities: ["Almaty", "Nur-Sultan (Astana)", "Shymkent", "Karaganda", "Aktobe", "Taraz"] },
  { name: "Kenya", code: "KE", cities: ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Thika"] },
  { name: "Kuwait", code: "KW", cities: ["Kuwait City", "Salmiya", "Hawalli", "Jahra", "Farwaniya", "Ahmadi"] },
  { name: "Lebanon", code: "LB", cities: ["Beirut", "Tripoli", "Sidon", "Tyre", "Nabatieh", "Zahle", "Jounieh", "Baalbek"] },
  { name: "Libya", code: "LY", cities: ["Tripoli", "Benghazi", "Misrata", "Tarhuna", "Zawiya", "Sabha", "Tobruk"] },
  { name: "Malaysia", code: "MY", cities: ["Kuala Lumpur", "Johor Bahru", "Ipoh", "Shah Alam", "Petaling Jaya", "Kuching", "George Town"] },
  { name: "Mexico", code: "MX", cities: ["Mexico City", "Guadalajara", "Monterrey", "Puebla", "Tijuana", "León", "Mérida", "Cancún"] },
  { name: "Morocco", code: "MA", cities: ["Casablanca", "Rabat", "Fez", "Marrakech", "Agadir", "Tangier", "Meknès", "Oujda"] },
  { name: "Netherlands", code: "NL", cities: ["Amsterdam", "Rotterdam", "The Hague", "Utrecht", "Eindhoven", "Tilburg", "Groningen"] },
  { name: "New Zealand", code: "NZ", cities: ["Auckland", "Wellington", "Christchurch", "Hamilton", "Tauranga", "Dunedin"] },
  { name: "Nigeria", code: "NG", cities: ["Lagos", "Kano", "Ibadan", "Abuja", "Port Harcourt", "Benin City", "Maiduguri", "Enugu"] },
  { name: "Norway", code: "NO", cities: ["Oslo", "Bergen", "Trondheim", "Stavanger", "Drammen", "Tromsø"] },
  { name: "Oman", code: "OM", cities: ["Muscat", "Seeb", "Salalah", "Bawshar", "Sohar", "Nizwa", "Sur"] },
  { name: "Pakistan", code: "PK", cities: ["Karachi", "Lahore", "Faisalabad", "Rawalpindi", "Islamabad", "Gujranwala", "Peshawar", "Multan", "Quetta"] },
  { name: "Palestine", code: "PS", cities: ["Gaza", "Ramallah", "Nablus", "Hebron", "Jenin", "Jericho", "Bethlehem", "Tulkarm"] },
  { name: "Philippines", code: "PH", cities: ["Manila", "Quezon City", "Davao", "Cebu City", "Zamboanga", "Cagayan de Oro", "Makati"] },
  { name: "Poland", code: "PL", cities: ["Warsaw", "Kraków", "Łódź", "Wrocław", "Poznań", "Gdańsk", "Kraków", "Szczecin"] },
  { name: "Portugal", code: "PT", cities: ["Lisbon", "Porto", "Braga", "Setúbal", "Coimbra", "Funchal"] },
  { name: "Qatar", code: "QA", cities: ["Doha", "Al Rayyan", "Al Wakrah", "Al Khor", "Umm Salal", "Mesaieed"] },
  { name: "Romania", code: "RO", cities: ["Bucharest", "Cluj-Napoca", "Timișoara", "Iași", "Constanța", "Craiova", "Brașov"] },
  { name: "Russia", code: "RU", cities: ["Moscow", "Saint Petersburg", "Novosibirsk", "Yekaterinburg", "Kazan", "Nizhny Novgorod", "Rostov-on-Don", "Vladivostok"] },
  { name: "Saudi Arabia", code: "SA", cities: ["Riyadh", "Jeddah", "Mecca", "Medina", "Dammam", "Taif", "Khobar", "Tabuk", "Abha", "Yanbu"] },
  { name: "Singapore", code: "SG", cities: ["Singapore", "Woodlands", "Jurong East", "Tampines", "Punggol", "Sengkang", "Bedok"] },
  { name: "South Africa", code: "ZA", cities: ["Johannesburg", "Cape Town", "Durban", "Pretoria", "Port Elizabeth", "Bloemfontein"] },
  { name: "South Korea", code: "KR", cities: ["Seoul", "Busan", "Incheon", "Daegu", "Daejeon", "Gwangju", "Suwon", "Ulsan"] },
  { name: "Spain", code: "ES", cities: ["Madrid", "Barcelona", "Valencia", "Seville", "Zaragoza", "Málaga", "Bilbao", "Alicante"] },
  { name: "Sudan", code: "SD", cities: ["Khartoum", "Omdurman", "Khartoum North", "Port Sudan", "Kassala", "El Obeid"] },
  { name: "Sweden", code: "SE", cities: ["Stockholm", "Gothenburg", "Malmö", "Uppsala", "Västerås", "Örebro"] },
  { name: "Switzerland", code: "CH", cities: ["Zurich", "Geneva", "Basel", "Lausanne", "Bern", "Lucerne"] },
  { name: "Syria", code: "SY", cities: ["Damascus", "Aleppo", "Homs", "Latakia", "Hama", "Deir ez-Zor", "Al-Hasakah", "Raqqa", "Qamishli", "Tartus", "As-Suwayda", "Daraa", "Idlib", "Afrin", "Palmyra"] },
  { name: "Taiwan", code: "TW", cities: ["Taipei", "Kaohsiung", "Taichung", "Tainan", "Hsinchu", "Keelung"] },
  { name: "Thailand", code: "TH", cities: ["Bangkok", "Nonthaburi", "Chiang Mai", "Udon Thani", "Khon Kaen", "Phuket", "Pattaya"] },
  { name: "Tunisia", code: "TN", cities: ["Tunis", "Sfax", "Sousse", "Kairouan", "Bizerte", "Gabes", "Monastir"] },
  { name: "Turkey", code: "TR", cities: ["Istanbul", "Ankara", "Izmir", "Bursa", "Adana", "Gaziantep", "Konya", "Antalya", "Kayseri", "Diyarbakır"] },
  { name: "Ukraine", code: "UA", cities: ["Kyiv", "Kharkiv", "Odessa", "Dnipro", "Lviv", "Zaporizhzhia", "Mykolaiv", "Vinnytsia"] },
  { name: "United Arab Emirates", code: "AE", cities: ["Dubai", "Abu Dhabi", "Sharjah", "Al Ain", "Ajman", "Ras Al Khaimah", "Fujairah"] },
  { name: "United Kingdom", code: "GB", cities: ["London", "Birmingham", "Leeds", "Glasgow", "Sheffield", "Manchester", "Edinburgh", "Liverpool", "Bristol", "Cardiff"] },
  { name: "United States", code: "US", cities: ["New York City", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia", "San Antonio", "San Diego", "Dallas", "Austin", "Seattle", "Denver", "Nashville", "Las Vegas", "Washington D.C.", "Boston", "Atlanta", "Miami", "Minneapolis", "Portland"] },
  { name: "Yemen", code: "YE", cities: ["Sanaa", "Aden", "Taiz", "Al Hudaydah", "Ibb", "Dhamar", "Al Mukalla"] },
];

export const filterItems:Filter[] = [
  {
    title:"Categories",
    items:["beauty",
  "fragrances",
  "furniture",
  "groceries",
  "kitchen-accessories",
  "laptops",
  "mens-watches",
  "mobile-accessories",
  "skin-care",
  "smartphones",
  "sports-accessories",
  "tablets",
 ]
  },
  {
    title:"Brand",
    items:["Essence",
  "Calvin Klein",
  "Annibale Colombo",
  "Knoll",
  "Bath Trends",
  "Furniture Co.",
  "Apple",
  "Nike",
  "Rolex"
 ]
  },
  {
    title:"Rating",
  },
  {
    title:"Price",
    items:[0,3000]
  },
]
