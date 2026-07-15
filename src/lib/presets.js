// Design tokens for flowers, ribbons, wraps, backgrounds

export const FLOWER_TYPES = [
  { id: "rose", label: "Rose", defaultColor: "#F48FA0" },
  { id: "tulip", label: "Tulip", defaultColor: "#F8B4C4" },
  { id: "sunflower", label: "Sunflower", defaultColor: "#F5C445" },
  { id: "cherry-blossom", label: "Cherry Blossom", defaultColor: "#FFC8DD" },
  { id: "hibiscus", label: "Hibiscus", defaultColor: "#FF8FA3" },
];

export const FLOWER_COLORS = {
  rose: ["#F48FA0", "#E36A82", "#FFB6C1", "#F5CBA7", "#F4E3B0"],
  tulip: ["#F8B4C4", "#E8748A", "#F5C445", "#D5A8E0", "#FF9F80"],
  sunflower: ["#F5C445", "#F5A623", "#FFDD67"],
  "cherry-blossom": ["#FFC8DD", "#FFD9E4", "#FBB1CC"],
  hibiscus: ["#FF8FA3", "#E85A70", "#F5A5AF", "#F4C978"],
};

export const RIBBONS = [
  { id: "blush", label: "Blush", color: "#F48FA0" },
  { id: "sage", label: "Sage", color: "#A9BF8E" },
  { id: "butter", label: "Butter", color: "#F0D97C" },
  { id: "lavender", label: "Lavender", color: "#C7B8EA" },
  { id: "peach", label: "Peach", color: "#F4B58E" },
];

export const WRAPS = [
  { id: "cream", label: "Cream", color: "#FFF6EC", edge: "#F4E4D0" },
  { id: "kraft", label: "Kraft", color: "#E9D8BE", edge: "#C9B591" },
  { id: "pink", label: "Petal", color: "#FCE4EC", edge: "#F5C1CE" },
  { id: "mint", label: "Mint", color: "#DFF2E4", edge: "#B7D8BF" },
  { id: "lilac", label: "Lilac", color: "#EDE4F5", edge: "#C9B7E1" },
];

export const BACKGROUNDS = [
  { id: "sunset", label: "Sunset" },
  { id: "meadow", label: "Meadow" },
  { id: "dusk", label: "Dusk" },
  { id: "cloud", label: "Cloud" },
  { id: "garden", label: "Garden" },
];