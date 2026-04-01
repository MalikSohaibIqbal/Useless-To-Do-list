const SUBJECTS = [
  "In 4.5 billion years, the sun", "The heat death of the universe", "A tardigrade in the vacuum of space",
  "The 93 billion light-year wide observable universe", "The second law of thermodynamics", "A 2,000-year-old Bristlecone pine",
  "The Voyager 1 probe", "Dark matter (85% of all mass)", "The Great Attractor pulling us at 1.4M mph",
  "A single carbon atom from a dying star", "The 8.6k year old Oregon fungus", "Every galaxy in the Laniakea Supercluster",
  "Quantum fluctuations in a total vacuum", "The tectonic plates of Pangea Proxima", "The inevitable decay of every proton",
  "A photon traveling for 13 billion years", "The 10^80 atoms in existence", "The event horizon of Sagittarius A*"
];

const FUTILITIES = [
  "renders \"{{task}}\" mathematically irrelevant", "finds the concept of \"{{task}}\" laughable",
  "will eventually erase all evidence of \"{{task}}\"", "remains profoundly indifferent to \"{{task}}\"",
  "makes \"{{task}}\" look like a sneeze in a hurricane", "ensures \"{{task}}\" is a statistical zero",
  "proves that \"{{task}}\" is just a distraction from the void", "confirms that \"{{task}}\" is a waste of 20 watts of brain power",
  "would easily crush the significance of \"{{task}}\"", "has never once required the completion of \"{{task}}\""
];

const CONCLUSIONS = [
  "Don't bother.", "The void is waiting.", "Sleep is a better use of your entropy.",
  "Everything is fine. Except this.", "Resistance is futile.", "Why start now?",
  "Nietzsche would be disappointed.", "The dinosaurs didn't need this.", "It's all just stardust anyway.",
  "Entropy always wins.", "A banana is currently outperforming you.", "Mathematically, you don't exist."
];

/**
 * Generates one of ~2,160+ unique existential demotivations.
 */
export function getDemotivationalQuote(taskName: string): string {
  // 5% chance to use one of your original iconic "Hardcoded" quotes for flavor
  if (Math.random() < 0.05) {
    const originals = [
      `Sisyphus pushed a boulder forever. At least his task had gravitational significance. "${taskName}" does not.`,
      `You share 60% of your DNA with a banana. The banana has never needed to "${taskName}".`
    ];
    return originals[Math.floor(Math.random() * originals.length)];
  }

  // Otherwise, mix and match for infinite variety
  const sub = SUBJECTS[Math.floor(Math.random() * SUBJECTS.length)];
  const fut = FUTILITIES[Math.floor(Math.random() * FUTILITIES.length)];
  const con = CONCLUSIONS[Math.floor(Math.random() * CONCLUSIONS.length)];

  const template = `${sub} ${fut}. ${con}`;
  return template.replace(/\{\{task\}\}/g, taskName);
}