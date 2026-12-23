export const MOD = {
  displayName: "Dark Matter Domain",
  modId: "darkmattermod",
  version: "1.0.0",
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
    summary: "A plain item. The mod registers it and places it on the Ingredients creative tab.",
    facts: [
      ["Kind", "Item"],
      ["Registry ID", "darkmattermod:dark_matter_star"],
      ["Creative tab", "Ingredients"],
      ["Stack size", "64, the default item stack"],
      ["Special use", "None in the current source"],
    ],
    notes: [
      "The star is registered as a normal item with empty properties.",
      "No crafting recipe, loot drop, or use action is defined for it.",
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
    summary: "A solid blue block. It needs the correct tool to drop, and it has no block entity.",
    facts: [
      ["Kind", "Block"],
      ["Registry ID", "darkmattermod:dark_matter_stabilizer"],
      ["Map color", "Blue"],
      ["Hardness", "4.0"],
      ["Drops", "Requires the correct tool"],
      ["Creative tab", "Functional Blocks, if its block item is registered"],
    ],
    notes: [
      "The stabilizer is a plain cube. Right-clicking it does nothing special.",
      "The creative-tab code accepts a stabilizer item, but that item is not declared in the main mod class.",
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
    summary: "A purple machine block with stored energy. Right-clicking it prints that energy in chat.",
    facts: [
      ["Kind", "Block with a block entity"],
      ["Registry ID", "darkmattermod:dark_matter_generator"],
      ["Map color", "Purple"],
      ["Hardness", "3.5"],
      ["Drops", "Requires the correct tool"],
      ["Stored energy", "Starts at 0"],
      ["Energy cap in code", "10000"],
    ],
    notes: [
      "A main-hand right-click on the server sends: Dark Matter Generator - Energie: followed by the stored energy.",
      "Energy is created as 0. The source has no tick, fuel slot, or method that raises it.",
      "The 10000 cap is stored on the block entity and is not shown in the chat line.",
      "If the block entity is missing, the chat line is: Generator block entity nicht gefunden",
    ],
  },
];

export const SOURCE_NOTES = [
  {
    title: "What the mod registers",
    body: "The main class registers the Dark Matter Star, the Dark Matter Stabilizer, and the Dark Matter Generator under the mod id darkmattermod.",
  },
  {
    title: "Generator readout",
    body: "The generator block entity keeps an integer named energy, starts it at 0, and exposes a maximum of 10000. The right-click handler only reads that value.",
  },
  {
    title: "No recipes in the archive",
    body: "The uploaded project has textures, models, and language files. It has no recipe JSON, loot table, or data pack for these blocks and the star.",
  },
  {
    title: "Language files",
    body: "English and German names are both present. The generator chat text itself is written in German inside the Java source, so it does not follow the game language.",
  },
  {
    title: "Config file",
    body: "The common config is the Forge example config: a dirt-block log flag, a magic number of 42, and a list that logs minecraft:iron_ingot. Those values do not change the star, stabilizer, or generator.",
  },
  {
    title: "Identifiers that disagree",
    body: "The Java mod id is darkmattermod. gradle.properties still uses dark_matter_domain. The in-game registry ids follow the Java mod id.",
  },
];
