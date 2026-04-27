import productSoap from "@/assets/product-soap.jpg";
import productBabySoap from "@/assets/product-baby-soap.jpg";
import productCream from "@/assets/product-cream.jpg";
import productLipbalm from "@/assets/product-lipbalm.jpg";
import productShampoo from "@/assets/product-shampoo.jpg";
import productHairoil from "@/assets/product-hairoil.jpg";
import productPowderSoap from "@/assets/product-powder-soap.jpg";
import productNightCream from "@/assets/product-night-cream.jpg";
import productAbcSoap from "@/assets/product-abc-soap.jpg";
import productDtanSoap from "@/assets/product-dtan-soap.jpg";
import productCoffeeSoap from "@/assets/product-coffee-soap.jpg";
import productManjistaSoap from "@/assets/product-manjista-soap.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  benefits: string[];
  bestFor: string[];
  isFeatured?: boolean;
  isBestSeller?: boolean;
}

export interface Course {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  topics: string[];
  description: string;
  duration: string;
  mode: string;
  languages: string[];
}

export const products: Product[] = [
  {
    id: "triple-butter-soap",
    name: "Triple Butter Luxury Cold Process Soap",
    price: 210,
    image: productSoap,
    category: "Soaps",
    description: "Deeply nourishes and restores dry skin with cocoa butter, mango butter, and shea butter.",
    benefits: ["Deeply nourishes dry skin", "Intense moisturization", "Improves skin elasticity", "Gentle cleansing"],
    bestFor: ["Dry skin", "Very dry or rough skin", "Normal skin", "Sensitive skin"],
    isFeatured: true,
    isBestSeller: true,
  },
  {
    id: "goat-milk-baby-soap",
    name: "Goat Milk Baby Soap",
    price: 110,
    image: productBabySoap,
    category: "Soaps",
    description: "Gentle goat milk soap with lavender & shea butter, perfect for delicate baby skin.",
    benefits: ["Gently cleanses baby skin", "Soothes with lavender", "Deeply moisturizes", "Safe for daily use"],
    bestFor: ["Sensitive baby skin", "Normal baby skin", "Dry or delicate skin"],
    isFeatured: true,
    isBestSeller: true,
  },
  {
    id: "light-moisturizer-day-cream",
    name: "Light Moisturizer Day Cream",
    price: 199,
    image: productCream,
    category: "Skincare",
    description: "Lightweight, non-greasy hydration with argan oil, jojoba oil, rose water & almond oil.",
    benefits: ["Non-greasy hydration", "Soothes and softens", "Protects with zinc oxide", "Revitalizes naturally"],
    bestFor: ["Normal skin", "Dry skin", "Combination skin", "Sensitive skin"],
    isFeatured: true,
  },
  {
    id: "3-in-1-lipbalm",
    name: "3 In One Natural Tinted Lip Balm",
    price: 149,
    image: productLipbalm,
    category: "Lip Care",
    description: "A nourishing lip balm that hydrates, protects and adds a natural tint with botanical ingredients.",
    benefits: ["Hydrates dry lips", "Natural beetroot tint", "Chemical-free colour", "Long-lasting softness"],
    bestFor: ["Sensitive lips", "Dry or chapped lips", "Everyday lip care"],
    isBestSeller: true,
  },
  {
    id: "herbal-shampoo",
    name: "Herbal Shampoo",
    price: 349,
    image: productShampoo,
    category: "Hair Care",
    description: "Natural care formula that gently cleanses scalp and hair with herbal ingredients.",
    benefits: ["Reduces hair fall", "Controls dandruff", "Strengthens roots", "Leaves hair shiny"],
    bestFor: ["Oily scalp", "Dry and frizzy hair", "Dandruff-prone scalp", "All hair types"],
    isFeatured: true,
    isBestSeller: true,
  },
  {
    id: "herbal-hair-oil",
    name: "Herbal Hair Oil",
    price: 349,
    image: productHairoil,
    category: "Hair Care",
    description: "Powerful blend of 16+ traditional herbs to support strong, thick, and healthy hair.",
    benefits: ["Reduces hair fall", "Promotes growth", "Nourishes scalp", "Controls dandruff"],
    bestFor: ["Hair fall concerns", "Dry and damaged hair", "Dandruff-prone scalp", "All hair types"],
    isBestSeller: true,
  },
  {
    id: "sunnipindi-powder-soap",
    name: "Sunnipindi Herbal Powder Soap",
    price: 110,
    image: productPowderSoap,
    category: "Soaps",
    description: "Traditional herbal bath powder with goat milk, almonds, green gram, neem & tulsi.",
    benefits: ["Removes excess oil", "Brightens skin tone", "Mild exfoliation", "Nourishes with goat milk"],
    bestFor: ["Oily skin", "Combination skin", "Acne-prone skin", "Normal skin"],
  },
  {
    id: "night-cream",
    name: "Nourishing Night Cream",
    price: 249,
    image: productNightCream,
    category: "Skincare",
    description: "Rich night cream formulation for deep overnight repair and rejuvenation.",
    benefits: ["Deep overnight repair", "Rejuvenates skin", "Reduces fine lines", "Intense nourishment"],
    bestFor: ["All skin types", "Dry skin", "Mature skin"],
    isFeatured: true,
  },
  {
    id: "abc-soap",
    name: "ABC Soap (Apple, Beetroot & Carrot)",
    price: 110,
    image: productAbcSoap,
    category: "Soaps",
    description: "ABC Soap with Apple, Beetroot & Carrot with Goat Milk Base for natural glow.",
    benefits: ["Gently cleanses without drying", "Brightens and improves natural glow", "Rich in vitamins and antioxidants", "Deeply moisturizes and softens"],
    bestFor: ["Normal skin", "Dry skin", "Combination skin", "Dull or uneven skin"],
  },
  {
    id: "dtan-soap",
    name: "3-in-1 Herbal D-Tan Soap",
    price: 110,
    image: productDtanSoap,
    category: "Soaps",
    description: "D-Tan Herbal Soap with Glycerine — Natural Glow, Acne-Free, Tan-Free.",
    benefits: ["Gently removes tan and impurities", "Brightens and evens out skin tone", "Supports clear, healthy-looking skin", "Keeps skin soft and hydrated with glycerine"],
    bestFor: ["Oily skin", "Combination skin", "Tan-damaged skin", "Acne-prone skin", "Normal skin"],
  },
  {
    id: "coffee-soap",
    name: "Coffee Soap With Glycerine",
    price: 99,
    image: productCoffeeSoap,
    category: "Soaps",
    description: "Coffee soap that gently exfoliates and removes dead skin cells with pure coffee powder.",
    benefits: ["Exfoliates and removes dead skin", "Reduces dullness and promotes glow", "Refreshes tired-looking skin", "Keeps skin soft and moisturized"],
    bestFor: ["Normal skin", "Oily skin", "Combination skin", "Dull or rough skin"],
    isBestSeller: true,
  },
  {
    id: "manjista-soap",
    name: "Manjista Cold Process Soap",
    price: 210,
    image: productManjistaSoap,
    category: "Soaps",
    description: "Manjistha Cold Process Soap enriched with natural oils for clear, healthy skin.",
    benefits: ["Gently cleanses while maintaining moisture", "Brightens and evens skin tone", "Nourishes deeply with natural oils", "Leaves skin smooth and refreshed"],
    bestFor: ["Normal skin", "Dry skin", "Combination skin", "Dull or uneven skin"],
    isFeatured: true,
  },
];

export const courses: Course[] = [
  {
    id: "basic-course",
    name: "Basic Course",
    price: 2999,
    topics: ["Lip Balm", "Melt & Pour Soap", "Cold Process Soap", "Hair Oils (Porosity Types)"],
    description: "Learn the fundamentals of cosmetics making - from soaps to lip balms and customized hair oils.",
    duration: "2 Weeks",
    mode: "Online + Live Classes",
    languages: ["Telugu", "English", "Hindi"],
  },
  {
    id: "advanced-course",
    name: "Advanced Course",
    price: 3999,
    topics: ["Shampoo With Conditioner Formulations", "Day Cream", "Night Cream Formulation"],
    description: "Master advanced formulations including shampoos, day creams and night cream recipes.",
    duration: "2 Weeks",
    mode: "Online + Live Classes",
    languages: ["Telugu", "English", "Hindi"],
  },
  {
    id: "complete-masterclass",
    name: "Complete Masterclass",
    price: 4999,
    originalPrice: 6999,
    topics: ["Basic + Advanced Courses", "Vendor Details", "Packaging Tips", "Marketing Guidance", "Live Doubt Clearing"],
    description: "Everything you need to start your own beauty brand - includes all courses plus business guidance.",
    duration: "2 Weeks",
    mode: "Online + Live Classes",
    languages: ["Telugu", "English", "Hindi"],
  },
];

import categorySoaps from "@/assets/category-soaps.png";
import categorySkincare from "@/assets/category-skincare.png";
import categoryHaircare from "@/assets/category-haircare.png";
import categoryLipcare from "@/assets/category-lipcare.png";
import categoryCourses from "@/assets/category-courses.png";

export const categories = [
  { name: "Soaps", image: categorySoaps, count: 7 },
  { name: "Skincare", image: categorySkincare, count: 2 },
  { name: "Hair Care", image: categoryHaircare, count: 2 },
  { name: "Lip Care", image: categoryLipcare, count: 1 },
  { name: "Courses", image: categoryCourses, count: 3 },
];

export const WHATSAPP_NUMBER = "919346896536";
export const PHONE_NUMBER = "+91 9346896536";

export const getWhatsAppLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
