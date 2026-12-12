import { PrismaClient, product_status } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Myntra/Ajio standard studio apparel catalog...");

  try {
    if ((prisma as any).ledger_entries) await (prisma as any).ledger_entries.deleteMany({});
  } catch (e) {}

  await prisma.order_items.deleteMany({});
  await prisma.orders.deleteMany({});
  await prisma.product_variants.deleteMany({});
  await prisma.products.deleteMany({});

  const seller = await prisma.sellers.findFirst();
  if (!seller) return;

  const category = await prisma.categories.findFirst() || await prisma.categories.create({
    data: { name: "Fashion", slug: "fashion", path: "/fashion" }
  });

  const catalog = [
    // ====================================================
    // MEN'S FASHION (MYNTRA STUDIO STANDARD - PURE MEN)
    // ====================================================
    {
      title: "Royal Embroidered Silk Wedding Sherwani",
      slug: `men-sherwani-${Date.now()}`,
      description: "Traditional ivory & gold embroidered groom sherwani with mandarin collar and churidar.",
      brand: "Kolkata Craft Guild",
      style_tags: ["male", "men", "sherwani", "wedding", "festive", "winter"],
      imageUrl: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=900&auto=format&fit=crop&q=80",
      fabric: "Raw Silk",
      startingPrice: 5999,
      variants: [{ sku: `MSH-${Date.now()}`, price_minor: BigInt(599900), stock_qty: 30, option_values: { size: "M", color: "Ivory Gold" } }]
    },
    {
      title: "Classic White Oxford Slim-Fit Formal Shirt",
      slug: `men-formal-shirt-${Date.now()}`,
      description: "Full-sleeve structured formal business shirt tailored with 100% fine cotton.",
      brand: "Urban Artisan Studio",
      style_tags: ["male", "men", "shirt", "formal", "office", "spring", "white"],
      imageUrl: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=900&auto=format&fit=crop&q=80",
      fabric: "100% Cotton",
      startingPrice: 1999,
      variants: [{ sku: `MSH-WHT-${Date.now()}`, price_minor: BigInt(199900), stock_qty: 50, option_values: { size: "40", color: "Crisp White" } }]
    },
    {
      title: "Heavyweight 240 GSM Graphic Streetwear T-Shirt",
      slug: `men-oversized-tshirt-${Date.now()}`,
      description: "Drop-shoulder relaxed streetwear t-shirt with heavy ribbed crew neck.",
      brand: "Downtown Threads",
      style_tags: ["male", "men", "tshirt", "casual", "streetwear", "winter", "black"],
      imageUrl: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&auto=format&fit=crop&q=80",
      fabric: "240 GSM Cotton",
      startingPrice: 1299,
      variants: [{ sku: `MTS-BLK-${Date.now()}`, price_minor: BigInt(129900), stock_qty: 60, option_values: { size: "L", color: "Charcoal Black" } }]
    },
    {
      title: "Japanese Selvedge Raw Indigo Jeans",
      slug: `men-selvedge-jeans-${Date.now()}`,
      description: "Authentic 13.5 oz selvedge denim pants with clean tailored straight fit.",
      brand: "Denim Heritage Co.",
      style_tags: ["male", "men", "jeans", "denim", "casual", "autumn", "indigo"],
      imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&auto=format&fit=crop&q=80",
      fabric: "13.5 oz Denim",
      startingPrice: 2899,
      variants: [{ sku: `MJN-IND-${Date.now()}`, price_minor: BigInt(289900), stock_qty: 40, option_values: { size: "32", color: "Dark Indigo" } }]
    },
    {
      title: "Midnight Navy Italian Slim-Fit Suit Blazer",
      slug: `men-navy-blazer-${Date.now()}`,
      description: "Single-breasted wool blend formal blazer jacket with structured notched lapel.",
      brand: "Kolkata Craft Guild",
      style_tags: ["male", "men", "blazer", "formal", "party", "winter", "navy"],
      imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&auto=format&fit=crop&q=80",
      fabric: "Merino Wool Blend",
      startingPrice: 4999,
      variants: [{ sku: `MBL-NVY-${Date.now()}`, price_minor: BigInt(499900), stock_qty: 25, option_values: { size: "40R", color: "Midnight Navy" } }]
    },
    {
      title: "Handcrafted Traditional Festive Cotton Kurta",
      slug: `men-cotton-kurta-${Date.now()}`,
      description: "Elegant straight cut handloom cotton kurta with mandarin neck and side slits.",
      brand: "Bengal Weaves Studio",
      style_tags: ["male", "men", "kurta", "ethnic", "festive", "autumn", "teal"],
      imageUrl: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=900&auto=format&fit=crop&q=80",
      fabric: "Handloom Cotton",
      startingPrice: 2499,
      variants: [{ sku: `MKR-TEA-${Date.now()}`, price_minor: BigInt(249900), stock_qty: 35, option_values: { size: "M", color: "Teal Blue" } }]
    },
    {
      title: "Tactical Olive 6-Pocket Relaxed Cargo Pants",
      slug: `men-olive-cargos-${Date.now()}`,
      description: "Heavy ripstop cotton combat cargo pants with deep flap utility pockets.",
      brand: "Urban Artisan Studio",
      style_tags: ["male", "men", "cargos", "pants", "casual", "autumn", "olive"],
      imageUrl: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=900&auto=format&fit=crop&q=80",
      fabric: "Ripstop Cotton",
      startingPrice: 2199,
      variants: [{ sku: `MCG-OLV-${Date.now()}`, price_minor: BigInt(219900), stock_qty: 45, option_values: { size: "32", color: "Olive Green" } }]
    },

    // ====================================================
    // WOMEN'S FASHION (MYNTRA STUDIO STANDARD - PURE WOMEN)
    // ====================================================
    {
      title: "Royal Blue Katan Silk Handwoven Banarasi Saree",
      slug: `women-banarasi-saree-${Date.now()}`,
      description: "Traditional pure Banarasi katan silk saree embellished with regal gold zari floral weave.",
      brand: "Varanasi Heritage Silks",
      style_tags: ["female", "women", "saree", "traditional", "wedding", "winter", "blue"],
      imageUrl: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=900&auto=format&fit=crop&q=80",
      fabric: "Pure Katan Silk",
      startingPrice: 6899,
      variants: [{ sku: `WSR-BLU-${Date.now()}`, price_minor: BigInt(689900), stock_qty: 25, option_values: { size: "Free Size", color: "Royal Blue" } }]
    },
    {
      title: "Crimson Raw-Silk Embroidered Bridal Lehenga",
      slug: `women-bridal-lehenga-${Date.now()}`,
      description: "Opulent raw silk bridal lehenga paired with heavy zardozi choli and sheer veil dupatta.",
      brand: "Bengal Weaves Studio",
      style_tags: ["female", "women", "lehnga", "bridal", "wedding", "autumn", "crimson"],
      imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&auto=format&fit=crop&q=80",
      fabric: "Raw Silk",
      startingPrice: 9499,
      variants: [{ sku: `WLH-CRM-${Date.now()}`, price_minor: BigInt(949900), stock_qty: 15, option_values: { size: "M", color: "Crimson Red" } }]
    },
    {
      title: "Pistachio Mint Georgette Anarkali Gown",
      slug: `women-anarkali-suit-${Date.now()}`,
      description: "Floor-sweeping pastel pistachio georgette anarkali gown styled with intricate gotta lace.",
      brand: "Sutanuti Weavers Co-op",
      style_tags: ["female", "women", "kurti", "anarkali", "daywear", "spring", "mint"],
      imageUrl: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=900&auto=format&fit=crop&q=80",
      fabric: "Pure Georgette",
      startingPrice: 3499,
      variants: [{ sku: `WAK-PST-${Date.now()}`, price_minor: BigInt(349900), stock_qty: 30, option_values: { size: "M", color: "Pistachio Mint" } }]
    },
    {
      title: "Vintage 90s High-Rise Wide-Leg Denim Jeans",
      slug: `women-wide-denim-${Date.now()}`,
      description: "Retro light-wash comfort stretch denim trousers tailored with high waistline.",
      brand: "Denim Heritage Co.",
      style_tags: ["female", "women", "jeans", "denim", "casual", "spring", "blue"],
      imageUrl: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900&auto=format&fit=crop&q=80",
      fabric: "Stretch Denim",
      startingPrice: 2299,
      variants: [{ sku: `WJN-BLU-${Date.now()}`, price_minor: BigInt(229900), stock_qty: 40, option_values: { size: "28", color: "Vintage Blue" } }]
    },
    {
      title: "Pastel Puff-Sleeve Linen Peplum Crop Top",
      slug: `women-peplum-top-${Date.now()}`,
      description: "Chic floral printed linen crop top with gathered puff sleeves and sweetheart neck.",
      brand: "Urban Artisan Studio",
      style_tags: ["female", "women", "top", "casual", "summer", "spring", "peach"],
      imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&auto=format&fit=crop&q=80",
      fabric: "Pure Linen",
      startingPrice: 1499,
      variants: [{ sku: `WTP-PCH-${Date.now()}`, price_minor: BigInt(149900), stock_qty: 45, option_values: { size: "S", color: "Peach" } }]
    }
  ];

  for (const item of catalog) {
    const { variants, fabric, imageUrl, startingPrice, ...prodData } = item;
    await prisma.products.create({
      data: {
        ...prodData,
        status: product_status.ACTIVE,
        seller_id: seller.id,
        category_id: category.id,
        product_variants: {
          create: variants.map(v => ({
            ...v,
            option_values: {
              ...(v.option_values as object),
              fabric,
              imageUrl,
              startingPrice
            }
          }))
        }
      }
    });
  }

  console.log("Myntra-standard catalog seeded successfully!");
}

main().catch(console.error).finally(() => prisma.$disconnect());
