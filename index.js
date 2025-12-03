import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const findProduct = products.find((product) => product.id === id);
  res.json(findProduct);
});

app.post("/products", (req, res) => {
  const newProduct = {
    id: products.length + 1,
    name: req.body.name,
    category: req.body.category,
    price: req.body.price,
    inStock: req.body.inStock,
    rating: req.body.rating,
    description: req.body.description,
  };

  products.push(newProduct);
  res.json(newProduct);
});

app.patch("/products/:id", (req, res) => {
  const id = req.params.id;
  const existingProduct = products.find((product) => product.id === id);

  const editProduct = {
    id: id,
    name: req.body.name || existingProduct.name,
    category: req.body.category || existingProduct.category,
    price: req.body.price || existingProduct.price,
    inStock: req.body.inStock || existingProduct.inStock,
    rating: req.body.rating || existingProduct.rating,
    description: req.body.description || existingProduct.description,
  };

  const findIndex = products.findIndex((product) => product.id === id);
  products[findIndex] = editProduct;
  res.json(editProduct);
});

app.delete("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const findIndex = products.findIndex((product) => product.id === id);

  if (findIndex > -1) {
    products.splice(findIndex, 1);
    res.sendStatus(200);
  } else {
    res.status(404).json({ error: "No data was deleted" });
  }
});

app.listen(port, () => {
  console.log(`API running on port ${port}`);
});

const products = [
  {
    id: 1,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 19.99,
    inStock: true,
    rating: 4.4,
    description: "Ergonomic 2.4GHz wireless mouse with USB receiver.",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 59.99,
    inStock: true,
    rating: 4.7,
    description: "RGB backlit mechanical keyboard with blue switches.",
  },
  {
    id: 3,
    name: "Bluetooth Headphones",
    category: "Audio",
    price: 39.99,
    inStock: false,
    rating: 4.3,
    description: "Noise-isolating over-ear headphones with 20h battery life.",
  },
  {
    id: 4,
    name: "USB-C Charger 30W",
    category: "Electronics",
    price: 14.99,
    inStock: true,
    rating: 4.6,
    description:
      "Fast-charging USB-C wall adapter compatible with most phones.",
  },
  {
    id: 5,
    name: "Smartwatch Lite",
    category: "Wearables",
    price: 69.99,
    inStock: true,
    rating: 4.2,
    description: "Fitness tracking smartwatch with heart rate monitor.",
  },
  {
    id: 6,
    name: "Laptop Stand",
    category: "Accessories",
    price: 24.99,
    inStock: true,
    rating: 4.5,
    description: "Adjustable aluminum stand for laptops up to 17 inches.",
  },
  {
    id: 7,
    name: "1080p Webcam",
    category: "Electronics",
    price: 29.99,
    inStock: false,
    rating: 4.1,
    description: "HD webcam with built-in microphone and autofocus.",
  },
  {
    id: 8,
    name: "Portable SSD 1TB",
    category: "Storage",
    price: 89.99,
    inStock: true,
    rating: 4.8,
    description: "High-speed USB-C solid state drive.",
  },
  {
    id: 9,
    name: "Gaming Chair",
    category: "Furniture",
    price: 129.99,
    inStock: true,
    rating: 4.0,
    description: "Ergonomic gaming chair with lumbar support.",
  },
  {
    id: 10,
    name: "LED Desk Lamp",
    category: "Home",
    price: 22.99,
    inStock: true,
    rating: 4.4,
    description: "Dimmable LED lamp with touch control.",
  },

  {
    id: 11,
    name: "Electric Kettle 1.7L",
    category: "Kitchen",
    price: 25.99,
    inStock: true,
    rating: 4.6,
    description: "Stainless steel electric kettle with auto-shutoff.",
  },
  {
    id: 12,
    name: "Non-stick Frying Pan",
    category: "Kitchen",
    price: 18.99,
    inStock: true,
    rating: 4.3,
    description: "Durable non-stick pan for everyday cooking.",
  },
  {
    id: 13,
    name: "Chef Knife",
    category: "Kitchen",
    price: 29.99,
    inStock: false,
    rating: 4.7,
    description: "8-inch stainless steel professional kitchen knife.",
  },
  {
    id: 14,
    name: "Air Fryer 4L",
    category: "Kitchen",
    price: 79.99,
    inStock: true,
    rating: 4.5,
    description: "Oil-free air fryer with digital display.",
  },
  {
    id: 15,
    name: "Coffee Maker",
    category: "Kitchen",
    price: 49.99,
    inStock: true,
    rating: 4.2,
    description: "Programmable drip coffee machine.",
  },

  {
    id: 16,
    name: "Running Shoes",
    category: "Sportswear",
    price: 54.99,
    inStock: true,
    rating: 4.3,
    description: "Lightweight running shoes with breathable mesh.",
  },
  {
    id: 17,
    name: "Yoga Mat",
    category: "Fitness",
    price: 19.99,
    inStock: true,
    rating: 4.5,
    description: "Non-slip yoga mat with carrying strap.",
  },
  {
    id: 18,
    name: "Dumbbell Set 20kg",
    category: "Fitness",
    price: 69.99,
    inStock: false,
    rating: 4.4,
    description: "Adjustable dumbbell set for strength training.",
  },
  {
    id: 19,
    name: "Jump Rope",
    category: "Fitness",
    price: 7.99,
    inStock: true,
    rating: 4.1,
    description: "Adjustable PVC jump rope for cardio workouts.",
  },
  {
    id: 20,
    name: "Sports Water Bottle",
    category: "Fitness",
    price: 12.99,
    inStock: true,
    rating: 4.6,
    description: "Insulated stainless steel water bottle.",
  },

  {
    id: 21,
    name: "Office Chair",
    category: "Furniture",
    price: 139.99,
    inStock: true,
    rating: 4.2,
    description: "Mesh office chair with adjustable height.",
  },
  {
    id: 22,
    name: "Standing Desk",
    category: "Furniture",
    price: 199.99,
    inStock: false,
    rating: 4.7,
    description: "Electric height-adjustable standing desk.",
  },
  {
    id: 23,
    name: "Bookshelf 5-Tier",
    category: "Furniture",
    price: 89.99,
    inStock: true,
    rating: 4.4,
    description: "Modern wooden bookshelf with 5 shelves.",
  },
  {
    id: 24,
    name: "Desk Organizer",
    category: "Office",
    price: 14.99,
    inStock: true,
    rating: 4.3,
    description: "Multi-compartment desk organizer for supplies.",
  },
  {
    id: 25,
    name: "Whiteboard 36x24",
    category: "Office",
    price: 29.99,
    inStock: true,
    rating: 4.5,
    description: "Magnetic dry erase whiteboard.",
  },

  {
    id: 26,
    name: "Cotton T-Shirt",
    category: "Clothing",
    price: 9.99,
    inStock: true,
    rating: 4.2,
    description: "Soft cotton t-shirt available in multiple colors.",
  },
  {
    id: 27,
    name: "Jeans Classic Fit",
    category: "Clothing",
    price: 34.99,
    inStock: true,
    rating: 4.3,
    description: "Blue denim jeans with classic fit.",
  },
  {
    id: 28,
    name: "Hoodie Unisex",
    category: "Clothing",
    price: 29.99,
    inStock: true,
    rating: 4.6,
    description: "Warm fleece hoodie with front pockets.",
  },
  {
    id: 29,
    name: "Baseball Cap",
    category: "Clothing",
    price: 11.99,
    inStock: false,
    rating: 4.1,
    description: "Adjustable cotton cap.",
  },
  {
    id: 30,
    name: "Sunglasses UV400",
    category: "Accessories",
    price: 16.99,
    inStock: true,
    rating: 4.4,
    description: "Polarized sunglasses with UV protection.",
  },

  {
    id: 31,
    name: "Smart LED Bulb",
    category: "Home",
    price: 12.49,
    inStock: true,
    rating: 4.5,
    description: "Wi-Fi smart bulb with voice control.",
  },
  {
    id: 32,
    name: "Air Purifier",
    category: "Home",
    price: 99.99,
    inStock: true,
    rating: 4.6,
    description: "HEPA air purifier for cleaner indoor air.",
  },
  {
    id: 33,
    name: "Vacuum Cleaner",
    category: "Home",
    price: 149.99,
    inStock: false,
    rating: 4.3,
    description: "Bagless vacuum cleaner with powerful suction.",
  },
  {
    id: 34,
    name: "Throw Blanket",
    category: "Home",
    price: 24.99,
    inStock: true,
    rating: 4.7,
    description: "Soft flannel blanket for couch or bed.",
  },
  {
    id: 35,
    name: "Scented Candles",
    category: "Home",
    price: 15.99,
    inStock: true,
    rating: 4.4,
    description: "Set of 3 lavender soy candles.",
  },

  {
    id: 36,
    name: "Action Camera",
    category: "Electronics",
    price: 79.99,
    inStock: true,
    rating: 4.2,
    description: "Waterproof 4K action camera with wide-angle lens.",
  },
  {
    id: 37,
    name: "Drone Mini",
    category: "Electronics",
    price: 129.99,
    inStock: true,
    rating: 4.3,
    description: "Compact drone with HD camera and altitude hold.",
  },
  {
    id: 38,
    name: "Smartphone Tripod",
    category: "Accessories",
    price: 17.99,
    inStock: true,
    rating: 4.5,
    description: "Flexible tripod for smartphones.",
  },
  {
    id: 39,
    name: "Noise-Canceling Earbuds",
    category: "Audio",
    price: 49.99,
    inStock: false,
    rating: 4.6,
    description: "Wireless earbuds with noise cancellation.",
  },
  {
    id: 40,
    name: "Portable Bluetooth Speaker",
    category: "Audio",
    price: 32.99,
    inStock: true,
    rating: 4.4,
    description: "Loud and clear portable speaker with deep bass.",
  },

  {
    id: 41,
    name: "Notebook Set",
    category: "Office",
    price: 9.99,
    inStock: true,
    rating: 4.3,
    description: "Set of 3 ruled notebooks.",
  },
  {
    id: 42,
    name: "Gel Pen Pack",
    category: "Office",
    price: 6.99,
    inStock: true,
    rating: 4.5,
    description: "Pack of 12 smooth-writing gel pens.",
  },
  {
    id: 43,
    name: "Backpack 25L",
    category: "Bags",
    price: 39.99,
    inStock: true,
    rating: 4.5,
    description: "Durable 25-liter backpack with laptop sleeve.",
  },
  {
    id: 44,
    name: "Travel Mug",
    category: "Accessories",
    price: 14.99,
    inStock: true,
    rating: 4.4,
    description: "Insulated stainless steel travel mug.",
  },
  {
    id: 45,
    name: "Analog Wristwatch",
    category: "Accessories",
    price: 49.99,
    inStock: false,
    rating: 4.2,
    description: "Classic leather-strap wristwatch.",
  },

  {
    id: 46,
    name: "Baby Stroller",
    category: "Baby",
    price: 159.99,
    inStock: true,
    rating: 4.6,
    description: "Lightweight stroller with safety harness.",
  },
  {
    id: 47,
    name: "Baby Bottle Set",
    category: "Baby",
    price: 19.99,
    inStock: true,
    rating: 4.4,
    description: "Set of 3 BPA-free feeding bottles.",
  },
  {
    id: 48,
    name: "Diaper Bag",
    category: "Baby",
    price: 29.99,
    inStock: true,
    rating: 4.5,
    description: "Large multi-pocket diaper backpack.",
  },
  {
    id: 49,
    name: "Baby Monitor",
    category: "Baby",
    price: 89.99,
    inStock: false,
    rating: 4.3,
    description: "Video baby monitor with night vision.",
  },
  {
    id: 50,
    name: "Baby Wipes 600ct",
    category: "Baby",
    price: 12.99,
    inStock: true,
    rating: 4.7,
    description: "Hypoallergenic baby wipes pack of 600.",
  },
];
