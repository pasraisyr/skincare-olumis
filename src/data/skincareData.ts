// Local asset imports for skincare products
import brighteningSerum from '../assets/brightening-face-serum-168.jpeg';
import crystalGlowMask from '../assets/crystal-glow-mask-68.jpeg';
import ghkAntiAgingSerum from '../assets/ghk-anti-aging-serum-168.jpeg';
import intensiveDepigmentation from '../assets/intensive-depigmentation-288.jpeg';
import niacinamideBrightening from '../assets/niacinamide-brihtening-serum-168.jpeg';
import pdrnGlowSerum from '../assets/pdrn-glow-serum-168.jpeg';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  badge?: string;
  description: string;
  size: string;
  ingredients: string;
  skinType: string;
  usage: string;
}

export interface Ingredient {
  name: string;
  benefit: string;
  smallDesc: string;
  fullDesc: string;
  image: string;
  badges: string[];
}

export const productsData: Product[] = [
  {
    id: 1,
    name: "Brightening Face Serum",
    category: "Serums & Elixirs",
    price: 168.00,
    rating: 4.9,
    reviewsCount: 124,
    image: brighteningSerum,
    badge: "Best Seller",
    description: "A luxurious brightening serum infused with Italian white truffle extract and fermented champagne yeast. Formulated to immediately hydrate, lock in moisture, and restore natural luminosity to dull, fatigued skin.",
    size: "30ml",
    ingredients: "Italian White Truffle Extract, Fermented Champagne Yeast, Niacinamide (5%), Hyaluronic Acid, Organic Peony Flower Extract.",
    skinType: "All skin types, especially dehydrated, dry, or dull skin.",
    usage: "Apply 3-4 drops onto clean, damp face and neck morning and night. Press gently into the skin until fully absorbed before applying moisturizer."
  },
  {
    id: 2,
    name: "Crystal Glow Mask",
    category: "Masks & Treatments",
    price: 68.00,
    rating: 4.8,
    reviewsCount: 145,
    image: crystalGlowMask,
    badge: "Must Have",
    description: "A gentle cream-to-foam clay cleanser and mask crafted with French pink clay and organic rosewater. Deeply purifies pores, removes light impurities, and balances moisture, leaving skin incredibly soft, clean, and tinted with a healthy blush glow.",
    size: "120ml",
    ingredients: "French Kaolin Pink Clay, Damask Rose Flower Water, Blush Peony extract, Aloe Barbadensis Leaf Juice, Sweet Almond Oil.",
    skinType: "Oily, combination, normal, and sensitive skin.",
    usage: "Apply an even layer on clean skin. Leave for 10 minutes, then massage with warm water to create a creamy foam and rinse thoroughly. Use 2-3 times a week."
  },
  {
    id: 3,
    name: "GHK Anti-Aging Serum",
    category: "Serums & Elixirs",
    price: 168.00,
    rating: 5.0,
    reviewsCount: 82,
    image: ghkAntiAgingSerum,
    badge: "Premium Lift",
    description: "Formulated with high-strength copper peptides (GHK-Cu) and genuine 24K gold flakes. This ultra-lightweight facial serum absorbs instantly to deliver deep nourishment, improve skin elasticity, and target signs of aging.",
    size: "30ml",
    ingredients: "Copper Peptides (GHK-Cu), Genuine 24K Gold Flakes, Organic Cold-Pressed Rosehip Seed Oil, Jojoba Oil, Vitamin E (Tocopherol).",
    skinType: "Dry, normal, mature, and sensitive skin.",
    usage: "Pat 2-3 drops onto the face as the final step of your nighttime skincare routine, or mix a single drop with your liquid foundation for an all-day luminous glow."
  },
  {
    id: 4,
    name: "Intensive Depigmentation Cream",
    category: "Moisturizers",
    price: 288.00,
    rating: 4.8,
    reviewsCount: 98,
    image: intensiveDepigmentation,
    badge: "Clinically Proven",
    description: "A rich, whipped peptide cream that targets severe hyperpigmentation, loss of elasticity, and uneven skin tone. Plumps skin with instant moisture and leaves a velvety, champagne-tinted natural radiance.",
    size: "50ml",
    ingredients: "Champagne Grape Ferment, Multi-Peptide Complex, Botanical Squalane, Organic Shea Butter, Rosehip Seed Oil.",
    skinType: "Dry, normal, mature, and combination skin.",
    usage: "Warm a pea-sized amount between fingertips. Smooth gently over face, neck, and décolletage in upward sweeping motions. Use morning and evening."
  },
  {
    id: 5,
    name: "Niacinamide Brightening Serum",
    category: "Serums & Elixirs",
    price: 168.00,
    rating: 4.7,
    reviewsCount: 112,
    image: niacinamideBrightening,
    description: "An advanced formulation of 10% Niacinamide and zinc PCA to regulate sebum, minimize enlarged pores, and dramatically brighten dull or uneven skin tones.",
    size: "30ml",
    ingredients: "Niacinamide (10%), Zinc PCA, Damask Rose Flower Water, Aloe Vera Leaf Extract, Glycerin.",
    skinType: "Oily, combination, acne-prone, and sensitive skin.",
    usage: "Apply 2-3 drops onto clean face and neck in the morning and night. Follow with your favorite moisturizer."
  },
  {
    id: 6,
    name: "PDRN Glow Serum",
    category: "Serums & Elixirs",
    price: 168.00,
    rating: 4.9,
    reviewsCount: 156,
    image: pdrnGlowSerum,
    badge: "Trending",
    description: "Infused with salmon DNA (PDRN) to speed up cellular regeneration, heal the skin barrier, and deliver a glassy, lit-from-within glow.",
    size: "30ml",
    ingredients: "PDRN (Salmon DNA), Sodium Hyaluronate, Panthenol, Centella Asiatica Extract, Adenosine.",
    skinType: "Dehydrated, dull, aging, and compromised skin barriers.",
    usage: "Press 3-4 drops into skin after cleansing and toning. Can be used morning and evening."
  }
];

export const ingredientsData: Ingredient[] = [
  {
    name: "24K Gold Flakes",
    benefit: "Radiance & Vitality",
    smallDesc: "Genuine gold particles to stimulate skin microcirculation and deliver an instant glow.",
    fullDesc: "Used since ancient times for its skin-renewing properties, 24K gold helps to stimulate cellular microcirculation, soothe irritation, reduce redness, and shield skin against oxidative stress. Its natural light-reflecting properties instantly illuminate your complexion.",
    image: ghkAntiAgingSerum,
    badges: ["Cellular Vitality", "Instant Luminosity", "Anti-inflammatory"]
  },
  {
    name: "French Blush Peony & Rosewater",
    benefit: "Soothe & Purify",
    smallDesc: "Organic blush peony combined with double-distilled rosewater to calm sensitive skin.",
    fullDesc: "Harvested in the south of France, our organic blush peony extract and damask rose flower water soothe redness and irritation, hydrate deeply, and tighten the look of pores. Packed with antioxidants, they shield your skin from environmental damage.",
    image: niacinamideBrightening,
    badges: ["Redness Soothing", "Pore Refining", "Antioxidant Shield"]
  },
  {
    name: "Champagne Grape Ferment",
    benefit: "Plump & Firm",
    smallDesc: "Proprietary grape extract bio-ferment rich in collagen-boosting amino acids.",
    fullDesc: "Derived from organic grapes from French vineyards, our bio-fermentation process concentrates resveratrol and essential amino acids. This serum-infused ferment penetrates deeply to support natural collagen production, plump fine lines, and refine texture.",
    image: brighteningSerum,
    badges: ["Collagen Support", "Smoothes Fine Lines", "Barrier Restoration"]
  },
  {
    name: "Italian White Truffle Extract",
    benefit: "Brighten & Repair",
    smallDesc: "Highly prized white truffle extract targets dark spots and strengthens the skin barrier.",
    fullDesc: "Known as the 'white diamond' of skincare, Italian white truffle is naturally rich in B-complex vitamins, minerals, and peptides. It targets uneven pigmentation, speeds up natural barrier repair, and provides long-lasting deep hydration.",
    image: intensiveDepigmentation,
    badges: ["Hyperpigmentation Fade", "Barrier Strength", "Deep Hydration"]
  }
];
