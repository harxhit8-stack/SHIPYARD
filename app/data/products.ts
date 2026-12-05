export type Product = {
    id: string;
    name: string;
    price: number;
    category: string;
    tagline: string;
    description: string;
    inStock: boolean;
};

export const products: Product[] = [
    {
        id: "wave-runner",
        name: "Wave Runner Pack",
        price: 129,
        category: "Bags",
        tagline: "Waterproof 28L roll-top commuter pack.",
        description:
            "Built with seam-sealed ripstop fabric, a padded 16-inch laptop sleeve, and rust-proof aluminum buckles for wet commutes.",
        inStock: true,
    },
    {
        id: "harbor-lantern",
        name: "Harbor Brass Lantern",
        price: 68,
        category: "Lighting",
        tagline: "Rechargeable warm-glow storm lamp.",
        description:
            "Dimmable LED lantern housed in solid brushed brass. Delivers up to 40 hours of warm ambient light on a single USB-C charge.",
        inStock: true,
    },
    {
        id: "compass-chrono",
        name: "Compass Field Watch",
        price: 195,
        category: "Gear",
        tagline: "100m water-resistant sapphire timepiece.",
        description:
            "Minimalist marine-grade stainless steel watch with luminous hands, anti-reflective sapphire crystal, and a quick-dry nylon strap.",
        inStock: true,
    },
    {
        id: "deck-flask",
        name: "Deck Insulated Flask",
        price: 38,
        category: "Drinkware",
        tagline: "Double-wall 750ml steel bottle.",
        description:
            "Keeps drinks ice-cold for 24 hours or piping hot for 12. Finished with a matte powder coat that grips easily in wet weather.",
        inStock: true,
    },
    {
        id: "mariner-beanie",
        name: "Mariner Merino Beanie",
        price: 42,
        category: "Apparel",
        tagline: "100% extra-fine merino wool cuff cap.",
        description:
            "Breathable, itch-free fisherman knit that holds warmth even in coastal mist. One size fits comfortably.",
        inStock: true,
    },
    {
        id: "tide-notebook",
        name: "Tide Waterproof Logbook",
        price: 24,
        category: "Stationery",
        tagline: "All-weather dotted field notebook.",
        description:
            "64 pages of tear-resistant synthetic paper that lets you write cleanly with pencil or ballpoint pen in heavy rain.",
        inStock: false,
    },
    {
        id: "anchor-carabiner",
        name: "Anchor Titanium Keyclip",
        price: 32,
        category: "Gear",
        tagline: "Machined Grade-5 titanium key hook.",
        description:
            "Ultralight everyday carry clip with a spring-loaded gate and built-in bottle opener. Built to last a lifetime without corroding.",
        inStock: true,
    },
];

export function getProduct(id: string): Product | undefined {
    return products.find((product) => product.id === id);
}