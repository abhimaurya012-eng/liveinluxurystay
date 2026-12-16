const KEYWORD_EMOJIS: { keywords: string[]; emoji: string }[] = [
  { keywords: ["pool", "swim"], emoji: "🏊" },
  { keywords: ["wifi", "wi-fi", "internet"], emoji: "📶" },
  { keywords: ["park", "garage"], emoji: "🚗" },
  { keywords: ["air condition", "ac", "cooling"], emoji: "❄️" },
  { keywords: ["jacuzzi", "bathtub", "hot tub", "tub"], emoji: "🛁" },
  { keywords: ["bathroom", "en-suite", "ensuite", "shower"], emoji: "🚿" },
  { keywords: ["caretaker", "housekeep", "service", "concierge"], emoji: "🛎️" },
  { keywords: ["chef", "cook"], emoji: "👨‍🍳" },
  { keywords: ["mountain", "hill", "scenic", "view", "lake", "sunset"], emoji: "🏞️" },
  { keywords: ["cctv", "security", "camera", "guard"], emoji: "📹" },
  { keywords: ["power", "inverter", "backup", "generator"], emoji: "🔋" },
  { keywords: ["terrace", "balcony", "deck", "patio", "gazebo"], emoji: "🌇" },
  { keywords: ["towel", "body wash", "toiletries", "linen", "soap"], emoji: "🧴" },
  { keywords: ["kitchen", "induction", "oven", "microwave", "cutlery", "fridge", "refrigerator", "utensil"], emoji: "🍳" },
  { keywords: ["bbq", "barbeque", "grill"], emoji: "🍖" },
  { keywords: ["music", "speaker", "sound", "karaoke", "dj"], emoji: "🎵" },
  { keywords: ["tv", "netflix", "projector", "cinema"], emoji: "📺" },
  { keywords: ["lawn", "garden", "outdoor", "tree"], emoji: "🌿" },
  { keywords: ["bonfire", "fire", "campfire"], emoji: "🔥" },
  { keywords: ["game", "snooker", "billiard", "carrom", "chess", "table tennis", "indoor"], emoji: "🎯" },
  { keywords: ["pet", "dog", "cat"], emoji: "🐾" },
  { keywords: ["dining", "meal", "breakfast", "food"], emoji: "🍽️" },
  { keywords: ["bed", "mattress", "pillow", "room"], emoji: "🛏️" },
];

export function getAmenityEmoji(amenity: string): string {
  const trimmed = amenity.trim();
  if (!trimmed) return "✨";

  // If the string already starts with a non-ASCII symbol/emoji, don't duplicate
  if (/^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(trimmed)) {
    return "";
  }

  const lower = trimmed.toLowerCase();
  for (const entry of KEYWORD_EMOJIS) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.emoji;
    }
  }
  return "✨";
}
