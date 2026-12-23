export const MOD = {
  displayName: "Dark Matter Domain",
  modId: "darkmattermod",
  version: "1.1.0",
  minecraft: "1.20.1",
  forge: "47.4.9",
  loader: "Java 17",
  description: "Adds dark matter technology to Minecraft",
};

export const ENTRIES = [
  {
    id: "star",
    kind: "item",
    registry: "darkmattermod:dark_matter_star",
    texture: "/textures/dark_matter_star.png",
    names: {
      en: "Dark Matter Star",
      de: "Dunkle-Materie-Stern",
    },
    tab: "Ingredients",
    summary: "Craft it from amethyst shards and an ender pearl, then use it on a generator to add 5000 FE.",
    facts: [
      ["Kind", "Item"],
      ["Registry ID", "darkmattermod:dark_matter_star"],
      ["Creative tab", "Ingredients"],
      ["Stack size", "64"],
      ["Use", "Right-click a generator to charge it"],
      ["Charge", "5000 FE by default"],
    ],
    notes: [
      "Recipe: four amethyst shards around one ender pearl.",
      "Using the star consumes it, unless the player is in creative mode.",
      "A full generator refuses the charge and keeps the star.",
    ],
  },
  {
    id: "stabilizer",
    kind: "block",
    registry: "darkmattermod:dark_matter_stabilizer",
    texture: "/textures/dark_matter_stabilizer.png",
    names: {
      en: "Dark Matter Stabilizer",
      de: "Dunkle-Materie-Stabilisator",
    },
    tab: "Functional Blocks",
    summary: "A glowing blue block. Place it against a generator to raise that generator's output.",
    facts: [
      ["Kind", "Block"],
      ["Registry ID", "darkmattermod:dark_matter_stabilizer"],
      ["Map color", "Blue"],
      ["Hardness", "4.0"],
      ["Light", "7"],
      ["Tool", "Iron pickaxe or better"],
      ["Bonus", "+10 FE/tick for each touching stabilizer"],
    ],
    notes: [
      "Recipe: eight iron ingots around one Dark Matter Star.",
      "Up to six stabilizers can touch one generator, one on each side.",
      "The stabilizer itself stores no energy.",
    ],
  },
  {
    id: "generator",
    kind: "block",
    registry: "darkmattermod:dark_matter_generator",
    texture: "/textures/dark_matter_generator.png",
    names: {
      en: "Dark Matter Generator",
      de: "Dunkle-Materie-Generator",
    },
    tab: "Functional Blocks",
    summary: "Produces Forge Energy every tick and can send it to other machines from any side.",
    facts: [
      ["Kind", "Block with a block entity"],
      ["Registry ID", "darkmattermod:dark_matter_generator"],
      ["Map color", "Purple"],
      ["Hardness", "3.5"],
      ["Light", "4"],
      ["Tool", "Iron pickaxe or better"],
      ["Base output", "20 FE/tick"],
      ["Storage", "100000 FE by default"],
    ],
    notes: [
      "Recipe: iron ingots, redstone, and one Dark Matter Stabilizer.",
      "Right-click with an empty hand to read stored energy and nearby stabilizers.",
      "Right-click with a Dark Matter Star to add charge.",
      "Output, storage, stabilizer bonus, and star charge can be changed in the common config.",
    ],
  },
];

export const SOURCE_NOTES = [
  {
    title: "What the mod registers",
    body: "The mod id is darkmattermod. It registers the Dark Matter Star, the Dark Matter Stabilizer, and the Dark Matter Generator, plus the block items needed to place those blocks.",
  },
  {
    title: "Generator output",
    body: "Each server tick the generator adds 20 FE, plus 10 FE for every stabilizer touching it. Stored energy is saved with the block and can be extracted through Forge Energy.",
  },
  {
    title: "Recipes and drops",
    body: "All three entries have crafting recipes. The generator and stabilizer drop themselves when mined with an iron pickaxe or better.",
  },
  {
    title: "Language files",
    body: "English and German cover the item names, tooltips, and the generator chat messages.",
  },
  {
    title: "Config file",
    body: "The common config sets generatePerTick, stabilizerBonus, maxEnergy, and starCharge.",
  },
  {
    title: "Build the mod",
    body: "The source lives in the mod folder. Run ./gradlew build there. The original upload is still kept as Dark_Matter_Domain.zip.",
  },
];
