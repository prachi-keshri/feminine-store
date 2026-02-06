import lipstick from "../assets/products/lipstick.jpg.png";
import compact from "../assets/products/compact.jpg.png";
import serum from "../assets/products/serum.jpg.png";
import cream from "../assets/products/cream.jpg.png";
import dress from "../assets/products/dress.jpg.png";
import kurti from "../assets/products/kurti.jpg.png";
import wash from "../assets/products/wash.jpg.png";
import wipes from "../assets/products/wipes.jpg.png";
import pads from "../assets/products/pads,jpg.png";
import cup from "../assets/products/cup.jpg.png";

const products = [
  // MAKEUP
  {
    id: 1,
    name: "Liquid Lipstick",
    price: 599,
    category: "makeup",
    image: lipstick
  },
  {
    id: 2,
    name: "Compact Powder",
    price: 499,
    category: "makeup",
    image: compact
  },

  // SKINCARE
  {
    id: 3,
    name: "Face Serum",
    price: 799,
    category: "skincare",
    image: serum
  },
  {
    id: 4,
    name: "Moisturizing Cream",
    price: 649,
    category: "skincare",
    image: cream
  },

  // CLOTHES
  {
    id: 5,
    name: "Summer Dress",
    price: 1499,
    category: "clothes",
    image: dress
  },
  {
    id: 6,
    name: "Cotton Skirt",
    price: 1299,
    category: "clothes",
    image: kurti
  },

  // HYGIENE
  {
    id: 7,
    name: "Intimate Wash",
    price: 299,
    category: "hygiene",
    image: wash
  },
  {
    id: 8,
    name: "Feminine Wipes",
    price: 199,
    category: "hygiene",
    image: wipes
  },

  // PERIOD CARE
  {
    id: 9,
    name: "Organic Sanitary Pads",
    price: 349,
    category: "period-care",
    image: pads
  },
  {
    id: 10,
    name: "Menstrual Cup",
    price: 499,
    category: "period-care",
    image: cup
  }
];

export default products;
