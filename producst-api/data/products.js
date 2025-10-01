const products = 
   [{
  "id": "01K6ER1292QNEKFJ9DB8A62SM3",
  "name": "Travel Laundry Bag",
  "price": 9.99,
  "category": "Travel",
  "stock": 98
}, {
  "id": "01K6ER12APSKBX0VKB18NXBVJV",
  "name": "Pet Hair Vacuum Attachment",
  "price": 14.99,
  "category": "Pets",
  "stock": 24
}, {
  "id": "01K6ER12AQKPY27BVN9AB15BHM",
  "name": "Emergency Preparedness Kit",
  "price": 99.99,
  "category": "Safety",
  "stock": 86
}, {
  "id": "01K6ER12ARBYM92GYQPBEBCKDY",
  "name": "Personal Blender with Cups",
  "price": 34.99,
  "category": "Kitchen",
  "stock": 28
}, {
  "id": "01K6ER12AR0587X6K35KEHZHA8",
  "name": "Sliced Ham",
  "price": 5.49,
  "category": "Food - Meat",
  "stock": 10
}, {
  "id": "01K6ER12AS8F4YXBXQP2CEXXBR",
  "name": "Electric Food Slicer",
  "price": 99.99,
  "category": "Kitchen",
  "stock": 42
}, {
  "id": "01K6ER12ASQ0ZP82XYT8WYRPTD",
  "name": "Tomato Basil Soup",
  "price": 3.49,
  "category": "Food - Canned Goods",
  "stock": 51
}, {
  "id": "01K6ER12AT28F3F63BED56N1CM",
  "name": "Automatic Pet Feeder",
  "price": 69.99,
  "category": "Pets",
  "stock": 26
}, {
  "id": "01K6ER12AT3AXNEJVV0AXCZZC6",
  "name": "Cinnamon Sugar Tortilla Chips",
  "price": 3.29,
  "category": "Food - Snacks",
  "stock": 77
}, {
  "id": "01K6ER12AVM76XNAVA4SP3FHVF",
  "name": "Handheld Garment Steamer",
  "price": 34.99,
  "category": "Home",
  "stock": 50
}, {
  "id": "01K6ER12AVC9PGWDZ3P4XM7KYJ",
  "name": "Ceramic Planter Set",
  "price": 39.99,
  "category": "Home",
  "stock": 72
}, {
  "id": "01K6ER12AW0NVFDCNZEVP6HK1A",
  "name": "Chocolate Hazelnut Granola",
  "price": 4.49,
  "category": "Food - Cereal",
  "stock": 70
}, {
  "id": "01K6ER12AWJTQ0W59YTNB75AVK",
  "name": "Dog Frisbee Toy",
  "price": 10.99,
  "category": "Pets",
  "stock": 9
}, {
  "id": "01K6ER12AX9X07RJ2RNYNS0J11",
  "name": "Instant Pot",
  "price": 89.99,
  "category": "Kitchen",
  "stock": 29
}, {
  "id": "01K6ER12AYEBN1TNY75QW0ZK0H",
  "name": "Whole Roasted Chicken",
  "price": 9.99,
  "category": "Food - Meats",
  "stock": 33
}, {
  "id": "01K6ER12AYN6CGC0VNB5F66P4E",
  "name": "Pineapple Coconut Rice Mix",
  "price": 3.99,
  "category": "Food - Grains",
  "stock": 66
}, {
  "id": "01K6ER12AZP8DBFQPVKVX2P7F5",
  "name": "Party Mini Dress",
  "price": 69.99,
  "category": "Clothing - Dresses",
  "stock": 63
}, {
  "id": "01K6ER12AZBSHM4M44ZRYX0WTE",
  "name": "High-Quality Yoga Block",
  "price": 12.99,
  "category": "Fitness",
  "stock": 30
}, {
  "id": "01K6ER12B0DK43GSGJ6K7SMCVK",
  "name": "Rainbow Veggie Chips",
  "price": 3.29,
  "category": "Food - Snacks",
  "stock": 93
}, {
  "id": "01K6ER12B0B8C7CH188MXCMVHG",
  "name": "Safety Goggles",
  "price": 14.99,
  "category": "Safety",
  "stock": 78
}, {
  "id": "01K6ER12B1D9XREMQYZR7YJ1ZE",
  "name": "Digital Wireless Camera",
  "price": 199.99,
  "category": "Home Security",
  "stock": 80
}, {
  "id": "01K6ER12B1CGQS5VXC2PWADRN2",
  "name": "Classic Pesto Sauce",
  "price": 4.29,
  "category": "Food - Sauces",
  "stock": 2
}, {
  "id": "01K6ER12B218SSDQFNR5QWYASS",
  "name": "Compact Hair Dryer",
  "price": 29.99,
  "category": "Beauty",
  "stock": 80
}, {
  "id": "01K6ER12B25A30PWJ0CNYATCD0",
  "name": "Picnic Blanket",
  "price": 29.99,
  "category": "Outdoor",
  "stock": 42
}, {
  "id": "01K6ER12B3PXMJ1JYT43QGN0JT",
  "name": "Smart Wi-Fi Light Bulbs",
  "price": 19.99,
  "category": "Smart Home",
  "stock": 83
}, {
  "id": "01K6ER12B3XKNAWGDZW78KP8RF",
  "name": "Sriracha Chili Sauce",
  "price": 2.79,
  "category": "Food - Condiments",
  "stock": 80
}, {
  "id": "01K6ER12B4M9S3H7DB36Z9T7TQ",
  "name": "Classic Caesar Salad Kit",
  "price": 4.99,
  "category": "Food - Salads",
  "stock": 88
}, {
  "id": "01K6ER12B436ERRDJV4J71G5A9",
  "name": "Silicone Stretch Lids",
  "price": 14.99,
  "category": "Kitchen",
  "stock": 9
}, {
  "id": "01K6ER12B5V51QYV052Z828X4P",
  "name": "Air Purifier",
  "price": 129.99,
  "category": "Home",
  "stock": 55
}, {
  "id": "01K6ER12B5FVSQWCE68WPGDSR3",
  "name": "Magnetic Screen Door",
  "price": 24.99,
  "category": "Outdoor",
  "stock": 66
}, {
  "id": "01K6ER12B6NZXVGZMA86KWM3P6",
  "name": "Peanut Butter Chocolate Chip Bars",
  "price": 4.59,
  "category": "Food - Snacks",
  "stock": 97
}, {
  "id": "01K6ER12B7GTZK9EEH9K9CFG6T",
  "name": "Toasted Coconut Granola",
  "price": 4.99,
  "category": "Food - Breakfast",
  "stock": 49
}, {
  "id": "01K6ER12B7E9HNM5S10D8QEQZT",
  "name": "Compact Refrigerator",
  "price": 199.99,
  "category": "Home Appliances",
  "stock": 77
}, {
  "id": "01K6ER12B8T1QTNQ4Y2FA67CAB",
  "name": "Lockable Bicycle Chain",
  "price": 19.99,
  "category": "Outdoor",
  "stock": 15
}, {
  "id": "01K6ER12B8EC95YRKDVVR2MQCB",
  "name": "Dark Chocolate Tart",
  "price": 6.29,
  "category": "Food - Desserts",
  "stock": 21
}, {
  "id": "01K6ER12B9Q38ZQQ2XZWBW782H",
  "name": "Sliced Strawberries",
  "price": 4.99,
  "category": "Food - Fruits",
  "stock": 48
}, {
  "id": "01K6ER12B9CBJHRDV1TPAD8MZ1",
  "name": "Balsamic Salad Dressing",
  "price": 2.99,
  "category": "Food - Deli",
  "stock": 23
}, {
  "id": "01K6ER12BAWFP3P2JFPD0HFF4V",
  "name": "Almond Butter Crunch Bar",
  "price": 1.99,
  "category": "Food - Snacks",
  "stock": 47
}, {
  "id": "01K6ER12BAJMMVVFYSK2DZAP67",
  "name": "Honey Butter Popcorn",
  "price": 2.99,
  "category": "Food - Snacks",
  "stock": 24
}, {
  "id": "01K6ER12BB0QKBXPBXYYHV2HY3",
  "name": "Sun-Dried Tomato Pesto",
  "price": 4.49,
  "category": "Food - Condiments",
  "stock": 84
}, {
  "id": "01K6ER12BBWSC51MZ8Z1RW1A9G",
  "name": "Canvas Tote Bag",
  "price": 19.99,
  "category": "Clothing - Accessories",
  "stock": 78
}, {
  "id": "01K6ER12BCZZHAXJRPXKHQJ026",
  "name": "Over-the-Door Hooks",
  "price": 12.99,
  "category": "Home",
  "stock": 93
}, {
  "id": "01K6ER12BC7QZPQ821MNRC9VGT",
  "name": "Memory Card",
  "price": 15.99,
  "category": "Storage",
  "stock": 90
}, {
  "id": "01K6ER12BDN44H0C17ZEYD830F",
  "name": "Kale Caesar Salad Kit",
  "price": 5.99,
  "category": "Food - Salads",
  "stock": 39
}, {
  "id": "01K6ER12BD2S4XK3FRRHBNKC6X",
  "name": "Eco-Friendly Disposable Plates",
  "price": 22.99,
  "category": "Kitchen",
  "stock": 44
}, {
  "id": "01K6ER12BEW64NT3Q5TAHFCRSB",
  "name": "Foot Spa Bath Massager",
  "price": 59.99,
  "category": "Health",
  "stock": 23
}, {
  "id": "01K6ER12BE9DB26DADPQ03E5FA",
  "name": "Vegetable Samosas",
  "price": 4.99,
  "category": "Food - Frozen",
  "stock": 76
}, {
  "id": "01K6ER12BF7GJ438B2GWR32HB5",
  "name": "DIY Candle Kit",
  "price": 34.99,
  "category": "Crafts",
  "stock": 37
}, {
  "id": "01K6ER12BFKTKDF3BM6N8B7M73",
  "name": "Maple Syrup",
  "price": 6.99,
  "category": "Food - Condiments",
  "stock": 80
}, {
  "id": "01K6ER12BGPHG8W7RZXK7RBDE0",
  "name": "Strawberry Rhubarb Jam",
  "price": 4.29,
  "category": "Food - Condiments",
  "stock": 67
}, {
  "id": "01K6ER12BHYRDYADG043NGB69Z",
  "name": "Vegetable Curry",
  "price": 5.99,
  "category": "Food - Frozen Foods",
  "stock": 64
}, {
  "id": "01K6ER12BHHQ322BNRYC4R9MWZ",
  "name": "Almond Butter Cups",
  "price": 3.29,
  "category": "Food - Snacks",
  "stock": 51
}, {
  "id": "01K6ER12BJ5CHG0X7PDNEP6BYE",
  "name": "Buffalo Chicken Wraps",
  "price": 5.99,
  "category": "Food - Prepared Meals",
  "stock": 14
}, {
  "id": "01K6ER12BJP93KVRK7J1WWWV35",
  "name": "Nordic Berry Smoothie",
  "price": 3.99,
  "category": "Food - Frozen Foods",
  "stock": 43
}, {
  "id": "01K6ER12BKKJ6KBJM22Y0V1FT0",
  "name": "Wall-Mounted Spice Rack",
  "price": 39.99,
  "category": "Kitchen",
  "stock": 78
}, {
  "id": "01K6ER12BKBDEDBM0NT1FWVQR3",
  "name": "Cinnamon Rolls",
  "price": 4.49,
  "category": "Food - Bakery",
  "stock": 58
}, {
  "id": "01K6ER12BMBF04RFK92HNDFP8M",
  "name": "Sweet Chili Thai Sauce",
  "price": 3.49,
  "category": "Food - Condiments",
  "stock": 84
}, {
  "id": "01K6ER12BM5HKADWT7NWSE9PS9",
  "name": "Quinoa and Kale Salad Kit",
  "price": 5.29,
  "category": "Food - Salads",
  "stock": 96
}, {
  "id": "01K6ER12BNEHTJ4BDJZTXEEEKB",
  "name": "Vegetable Pizza Rolls",
  "price": 6.49,
  "category": "Food - Frozen Foods",
  "stock": 70
}, {
  "id": "01K6ER12BNF9E0BR0WTFJPNKEV",
  "name": "Electric Rice Cooker",
  "price": 39.99,
  "category": "Kitchen",
  "stock": 26
}, {
  "id": "01K6ER12BP9XXHR2YEFZSCRPQA",
  "name": "Pumpkin Spice Pancake Mix",
  "price": 3.49,
  "category": "Food - Breakfast",
  "stock": 95
}, {
  "id": "01K6ER12BP2F8P68V6J946GNEJ",
  "name": "Beef Sirloin Steak",
  "price": 15.99,
  "category": "Food - Meat",
  "stock": 17
}, {
  "id": "01K6ER12BQV8Z89GZRK6119BDC",
  "name": "Sweet Potato and Chickpea Bowl",
  "price": 6.49,
  "category": "Food - Frozen Food",
  "stock": 45
}];


module.exports =  products