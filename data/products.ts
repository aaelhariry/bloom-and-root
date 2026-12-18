export const categories = [
  "Indoor Plants",
  "Outdoor Plants",
  "Flowers",
  "Bouquets",
  "Planters",
  "Home Decor",
];
export const slug = (s: string) =>
  s.toLowerCase().replace(/ & /g, "-").replaceAll(" ", "-");
const rows = `Monstera Deliciosa|1299|Deeply split leaves spread into a broad canopy. Give this climber a moss pole and room beside a window.
Snake Plant|549|Upright, gold-edged blades suit a narrow console or a quiet bedroom corner.
Peace Lily|699|Glossy foliage frames white spathes that brighten a shaded reading nook.
Golden Pothos|399|Heart-shaped leaves streaked with gold trail beautifully from a high shelf.
ZZ Plant|749|Arching stems hold pairs of waxy leaflets. A forgiving choice for busy weeks.
Fiddle Leaf Fig|1599|Violin-shaped leaves bring height to a bright living room. Choose a spot away from draughts.
Rubber Plant|899|Broad, burgundy-green leaves unfurl from red sheaths. Wipe gently with a damp cloth.
Areca Palm|1199|Soft arching fronds filter light in an airy corner. Leave space for new canes.
Spider Plant|449|Striped ribbons spill over a hanging basket and send out tiny plantlets.
Boston Fern|649|Feathery fronds fill a pedestal pot in a humid, bright bathroom.
Chinese Evergreen|599|Mottled foliage adds patterned layers beneath taller plants.
Calathea Orbifolia|999|Silver bands trace rounded leaves. A humid room keeps the delicate margins looking fresh.
Aloe Vera|349|A rosette of thick, serrated leaves for a sunny terrace. Introduce strong sun gradually.
Jade Plant|499|Plump oval leaves and branching stems form a miniature tree over time.
Hibiscus|599|Large scarlet blooms open against glossy leaves on this tropical shrub.
Lavender|549|Slender violet spikes scent a sunny balcony with good air circulation.
Jasmine|499|Train the fragrant white flowers of Arabian jasmine along a small trellis.
Bougainvillea|849|Vivid pink bracts tumble over sunny walls. Guide the thorny stems along a support.
Rosemary|399|Needle-like aromatic foliage forms a compact evergreen mound.
Marigold|249|Ruffled orange heads bring warm colour to borders. Remove spent flowers regularly.
Red Roses|799|Velvety crimson spirals on long stems, ready for a tall glass vase.
Pink Tulips|999|Soft pink cups bend towards the light and continue to grow in water.
White Orchids|1199|Graceful white sprays with delicate centres for a spare, sculptural arrangement.
Sunflowers|649|Bold golden rays and dark centres make a cheerful kitchen posy.
White Lilies|899|Fragrant trumpets open in succession. Keep away from cats.
Pink Peonies|1499|Layers of blush petals unfurl into generous, cloud-like blooms.
Hydrangeas|1099|Clusters of powder blue florets fill a wide vessel with just a few stems.
Chrysanthemums|499|Dense yellow petals bring texture and volume to a mixed vase.
Carnations|449|Frilled pink petals sit on slender stems, ideal for bud vases.
Gerbera Daisies|549|Clean orange discs add a graphic accent to a casual table.
Eternal Love Bouquet|1899|Crimson roses gathered tightly in a hand-tied spiral with leafy accents.
Blush Romance Bouquet|1699|Garden roses and soft filler flowers in shades of shell pink.
Wildflower Dreams|1299|A loose meadow mix of seasonal flowers with playful, uneven stems.
Lavender Serenity|1399|Fragrant purple sprigs wrapped in soft paper for a quiet thank you.
Golden Sunshine|1599|Golden sunflower faces surrounded by fresh seasonal foliage.
White Elegance|2199|An ivory bridal arrangement with a delicate fringe of greenery.
Minimal Ceramic Planter|699|A matte stoneware cylinder with a drainage hole and matching saucer.
Terracotta Classic Pot|299|Porous fired earth with a rolled rim and an open drainage hole.
Hanging Macrame Planter|849|Hand-knotted cotton cradles a removable inner pot.
Rustic Clay Planter|599|An uneven fired finish lends each rounded pot a distinct patina.
Wooden Plant Stand|1299|Raised timber legs lift a favourite plant towards the window.
Modern Watering Can|899|A narrow spout reaches beneath dense leaves for precise watering.
Sculptural Ceramic Vase|1599|A flowing ceramic silhouette frames a single branch.
Botanical Wall Art|1199|A framed leaf study printed on softly textured paper.
Decorative Glass Vase|799|Clear glass reveals the architecture of cut stems.
Dried Flower Arrangement|1399|Preserved grasses and seed heads in warm wheat tones.
Natural Woven Basket|999|Braided natural fibres soften a nursery pot. Use a waterproof liner.
Botanical Table Centerpiece|1799|A low arrangement of greenery designed for conversation across the table.`;
export const products = rows.split("\n").map((row, id) => {
  const [name, cost, description] = row.split("|"),
    price = Number(cost),
    original = price + 200;
  const group = [12, 20, 30, 36, 42, 48].filter((n) => id >= n).length,
    category = categories[group],
    plant = id < 20;
  const dry = [1, 4, 12, 13, 15, 18].includes(id),
    moist = [2, 7, 9, 11, 14, 16, 19].includes(id);
  const sunlight = !plant
    ? ""
    : [1, 3, 4, 10].includes(id)
      ? "Low to bright indirect"
      : id >= 12
        ? "Full sun"
        : "Bright indirect";
  const care = !plant
    ? ""
    : [5, 7, 9, 11, 14, 15, 16].includes(id)
      ? "Moderate"
      : "Easy";
  const water = dry
    ? "Let soil dry between drinks"
    : moist
      ? "Keep lightly moist, never soggy"
      : "Water when the top few centimetres dry";
  const color =
    "Red Pink White Yellow White Pink Blue Yellow Pink Orange Red Pink Mixed Purple Yellow White".split(
      " ",
    )[id - 20] || "";
  const pet = [7, 8, 9, 11].includes(id);
  const sizes = plant
    ? id % 2
      ? ["Small", "Medium"]
      : ["Medium", "Large"]
    : group === 2
      ? ["5 stems", "10 stems"]
      : group === 3
        ? ["Classic", "Grand"]
        : ["Standard"];
  return {
    id,
    name,
    slug: slug(name),
    category,
    group,
    subcategory: plant
      ? dry
        ? "Drought tolerant"
        : moist
          ? "Moisture loving"
          : "Foliage"
      : group === 2
        ? "Cut stems"
        : group === 3
          ? "Hand tied"
          : name.split(" ").pop(),
    images: ["", "b"].map((x) => "/images/" + id + x + ".webp"),
    price,
    original,
    discount: Math.round(20000 / original),
    rating: 4.5 + ((id * 7) % 6) / 10,
    reviews: 42 + ((id * 23) % 184),
    description,
    stock: [10, 27, 39].includes(id) ? 0 : 5 + (id % 14),
    sizes,
    color,
    care,
    sunlight,
    water,
    pet,
    dry,
    plant,
    temperature: [15, 18].includes(id)
      ? "12–25°C"
      : id >= 12
        ? "18–30°C"
        : "18–26°C",
    soil: dry ? "Gritty, fast-draining mix" : "Loose, well-drained potting mix",
    instructions: plant
      ? water
      : id < 36
        ? "Trim stems, change vase water daily and avoid direct heat."
        : "Dust gently with a soft dry cloth.",
    featured: id % 3 === 0,
    bestseller: id % 4 === 0 || id === 1,
    tags: [
      category,
      name,
      description,
      color,
      care,
      sunlight,
      pet ? "pet friendly" : "",
    ]
      .join(" ")
      .toLowerCase(),
  };
});
export type Product = (typeof products)[number];
export const money = (n: number) =>
  "₹" +
  n.toLocaleString("en-IN", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  });
export const unit = (p: Product, size = p.sizes[0]) =>
  p.price * (size === p.sizes[1] ? (p.group === 2 ? 2 : 1.5) : 1);
export const collections = [
  "The Green Living Collection",
  "Petals & Poetry",
  "Earth & Clay",
  "Botanical Essentials",
];
export const sets = [
  [0, 1],
  [2, 3],
  [4, 5],
  [0, 4],
];
