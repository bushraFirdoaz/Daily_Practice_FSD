let products = [
  {
    id: 1,
    name: "Wireless Headphones",
    image: "https://picsum.photos/seed/headphones/300/200",
    price: 2499,
    description: "Over-ear Bluetooth headphones with deep bass and long battery life.",
    rating: 4.5,
    features: ["Bluetooth 5.3", "30-hour battery", "Noise isolation", "Built-in mic"]
  },
  {
    id: 2,
    name: "Smart Watch",
    image: "https://picsum.photos/seed/smartwatch/300/200",
    price: 3999,
    description: "Fitness-focused smart watch with a bright AMOLED display.",
    rating: 4.2,
    features: ["Heart rate monitor", "Sleep tracking", "Water resistant", "7-day battery"]
  },
  {
    id: 3,
    name: "Running Shoes",
    image: "https://picsum.photos/seed/shoes/300/200",
    price: 1899,
    description: "Lightweight breathable shoes made for daily running and gym use.",
    rating: 4.0,
    features: ["Breathable mesh", "Anti-slip sole", "Cushioned insole", "Lightweight"]
  },
  {
    id: 4,
    name: "Laptop Backpack",
    image: "https://picsum.photos/seed/backpack/300/200",
    price: 1299,
    description: "Spacious backpack with a padded laptop compartment for work and travel.",
    rating: 4.4,
    features: ["Fits 15.6 inch laptop", "Water resistant", "USB charging port", "Multiple pockets"]
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    image: "https://picsum.photos/seed/speaker/300/200",
    price: 1799,
    description: "Portable speaker with powerful sound and a rugged, splash-proof body.",
    rating: 4.3,
    features: ["12-hour playtime", "Splash proof", "Stereo pairing", "Type-C charging"]
  },
  {
    id: 6,
    name: "Mechanical Keyboard",
    image: "https://picsum.photos/seed/keyboard/300/200",
    price: 3299,
    description: "Compact mechanical keyboard with tactile switches for typing and gaming.",
    rating: 4.6,
    features: ["Blue switches", "RGB backlight", "Hot-swappable keys", "USB-C wired"]
  },
  {
    id: 7,
    name: "Wireless Mouse",
    image: "https://picsum.photos/seed/mouse/300/200",
    price: 799,
    description: "Slim ergonomic mouse with silent clicks and smooth tracking.",
    rating: 4.1,
    features: ["Silent click", "2.4GHz wireless", "Adjustable DPI", "12-month battery"]
  },
  {
    id: 8,
    name: "Sunglasses",
    image: "https://picsum.photos/seed/sunglasses/300/200",
    price: 999,
    description: "Stylish polarized sunglasses with full UV protection for everyday wear.",
    rating: 4.0,
    features: ["UV400 protection", "Polarized lenses", "Lightweight frame", "Scratch resistant"]
  },
  {
    id: 9,
    name: "Stainless Steel Water Bottle",
    image: "https://picsum.photos/seed/bottle/300/200",
    price: 599,
    description: "Double-wall insulated bottle that keeps drinks hot or cold for hours.",
    rating: 4.5,
    features: ["1 litre capacity", "24-hour cold", "12-hour hot", "Leak proof lid"]
  },
  {
    id: 10,
    name: "Gaming Mouse Pad",
    image: "https://picsum.photos/seed/mousepad/300/200",
    price: 499,
    description: "Extended anti-slip mouse pad with a smooth surface and stitched edges.",
    rating: 4.2,
    features: ["Extra large size", "Anti-slip base", "Stitched edges", "Water resistant"]
  },
  {
    id: 11,
    name: "Power Bank",
    image: "https://picsum.photos/seed/powerbank/300/200",
    price: 1599,
    description: "High-capacity power bank with fast charging for phones and tablets.",
    rating: 4.4,
    features: ["20000 mAh", "22.5W fast charge", "Dual USB output", "LED indicator"]
  },
  {
    id: 12,
    name: "Wrist Fitness Band",
    image: "https://picsum.photos/seed/fitnessband/300/200",
    price: 1499,
    description: "Slim fitness band that tracks steps, sleep and workouts all day.",
    rating: 3.9,
    features: ["Step counter", "Sleep monitor", "IP68 water resistant", "14-day battery"]
  }
];


const mainDiv = document.querySelector(".cards")

products.forEach((prod, index)=> {
    let card = document.createElement("div")
    card.style.border = "2px solid orange"
    card.style.width = "220px"
    card.style.padding = "5px"
    mainDiv.style.display = "grid"
    mainDiv.style.gridTemplateColumns = "repeat(4, 1fr)"

    card.innerHTML = `
        <img src="${prod.image}" width="100%">
        <h3>${prod.name}</h3>
        <p style="color: green; font-weight:bold">${prod.price}</p>
        <p>${prod.rating}</p>
        <p style="color:red">${prod.description}</p>
        <ul>
            ${prod.features.map(feature => `<li>${feature}</li>`).join("")}
        </ul>
        <button>${prod.rating >=4.3 ? "Top Rated, Nice product" : "Good choice" }</button>
    `
    mainDiv.append(card)
})