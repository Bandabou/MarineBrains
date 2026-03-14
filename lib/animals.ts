export interface AnimalStat {
  label: string;
  value: string;
}

export interface Animal {
  slug: string;
  name: string;
  emoji: string;
  image: string;
  pageImage: string;
  tagline: string;
  description: string;
  accentColor: string;
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
  overview: string;
  brainAnatomy: string;
  behaviorAndIntelligence: string;
  funFact: string;
  stats: AnimalStat[];
}

export const animals: Animal[] = [
  {
    slug: "dolphin",
    name: "Dolphin",
    emoji: "🐬",
    image: "/pictures/dolphin.jpg",
    pageImage: "/pictures/dolphin_page.jpg",
    tagline: "Masters of echolocation and social intelligence",
    description:
      "Dolphins are among the most intelligent animals on Earth, with complex social structures, signature whistles that act as names, and a brain built for advanced communication.",
    accentColor: "#22d3ee",
    gradientFrom: "#0e7490",
    gradientVia: "#0a2a3d",
    gradientTo: "#020c1b",
    overview:
      "Dolphins belong to the order Cetacea and are highly social, intelligent marine mammals. They live in groups called pods and communicate using a sophisticated system of clicks, whistles, and body language. Dolphins have a large brain-to-body ratio and a highly convoluted neocortex — the region associated with advanced cognitive abilities, consciousness, and social behaviour. Their brains evolved in parallel with humans, developing similar complexity through a completely different evolutionary path.",
    brainAnatomy:
      "The dolphin brain is remarkably complex. It has a highly folded neocortex similar to humans, which is associated with higher-order thinking, social behaviour, and communication. Dolphins also possess an enlarged limbic system, which plays a central role in emotional processing and empathy. Crucially, their brains are adapted for echolocation — a biological sonar system where the melon (a fatty organ in the forehead) focuses sound waves. The returning echoes are processed by large dedicated brain regions that build 3D acoustic images of their surroundings.",
    behaviorAndIntelligence:
      "Dolphins demonstrate self-awareness — they can recognise themselves in mirrors, a test only a handful of species pass. They use tools (sponges to protect their snouts while foraging on the seafloor), solve puzzles, understand sign language syntax, and learn behaviours from each other — a rare form of cultural transmission. Each dolphin has a unique 'signature whistle' that functions like a personal name, and other dolphins call them by copying it. They have been observed grieving their dead and displaying altruistic behaviour toward injured pod members and even other species.",
    funFact:
      "Dolphins sleep with one eye open — literally. They practise 'unihemispheric slow-wave sleep', where one hemisphere of the brain sleeps while the other stays alert to watch for predators and control breathing. They alternate which side rests, so they are never fully unconscious.",
    stats: [
      { label: "Brain Weight", value: "~1.5 kg" },
      { label: "Neurons", value: "~37 billion" },
      { label: "Brain-to-Body Ratio", value: "~0.9%" },
      { label: "Lifespan", value: "30–50 yrs" },
    ],
  },
  {
    slug: "octopus",
    name: "Octopus",
    emoji: "🐙",
    image: "/pictures/octopus.jpg",
    pageImage: "/pictures/octopus_page.jpg",
    tagline: "Eight arms, nine brains, infinite curiosity",
    description:
      "Octopuses are masters of disguise and problem-solving, with a unique distributed nervous system that gives each arm a mind of its own.",
    accentColor: "#a855f7",
    gradientFrom: "#6b21a8",
    gradientVia: "#1a0a2e",
    gradientTo: "#020c1b",
    overview:
      "Octopuses are cephalopod mollusks with eight flexible arms lined with suckers capable of tasting and smelling what they touch. They are solitary, short-lived creatures with remarkable problem-solving abilities. Despite a lifespan of only 1–2 years, they demonstrate complex behaviours that rival those of much longer-lived vertebrates. They are the most cognitively advanced invertebrates on Earth, having evolved intelligence completely independently from vertebrates — a stunning case of convergent evolution.",
    brainAnatomy:
      "Two-thirds of an octopus's 500 million neurons are distributed throughout its eight arms — each arm contains its own neural cluster (ganglion) that processes sensory information and executes movements semi-independently, without constant input from the central brain. This gives them what scientists call a 'distributed intelligence.' The central brain forms a donut shape around the oesophagus, meaning food literally passes through the brain. They have highly developed optic lobes for processing complex visual information and can distinguish brightness, shape, and polarised light despite being colour-blind.",
    behaviorAndIntelligence:
      "Octopuses can open child-proof jars, navigate mazes, use tools (coconut shells for portable shelters), recognise individual human faces, and escape from supposedly secure aquarium tanks — often returning before anyone notices. They have been observed playing, expressing curiosity, and showing distinct individual personalities. Their chromatophores — thousands of specialised skin cells — allow them to change colour, pattern, and texture in under a second for camouflage or communication. Mimic octopuses can impersonate other species like lionfish, flatfish, and sea snakes.",
    funFact:
      "Octopuses have three hearts and blue blood (copper-based haemocyanin instead of iron-based haemoglobin). When an octopus loses an arm, the severed arm can continue reacting to stimuli for up to an hour — the arm's local nervous system keeps it moving independently of the central brain.",
    stats: [
      { label: "Brain Weight", value: "~0.6 g" },
      { label: "Neurons", value: "~500 million" },
      { label: "Arms", value: "8 semi-independent" },
      { label: "Lifespan", value: "1–2 yrs" },
    ],
  },
  {
    slug: "whale",
    name: "Whale",
    emoji: "🐋",
    image: "/pictures/whale.jpg",
    pageImage: "/pictures/whale_page.jpg",
    tagline: "Giants with ancient songs and profound emotions",
    description:
      "Whales possess some of the largest and most emotionally complex brains in the animal kingdom, capable of deep social bonds, culture, and songs that travel thousands of miles.",
    accentColor: "#60a5fa",
    gradientFrom: "#1e40af",
    gradientVia: "#0a1a3d",
    gradientTo: "#020c1b",
    overview:
      "Whales are the largest animals on Earth and members of the order Cetacea. They are highly social, forming complex family groups and cultural communities that persist across generations. Species like humpback, sperm, and orca whales are known for their extraordinary intelligence and emotional depth. Their evolutionary history stretches back 50 million years, and their land-dwelling ancestors returned to the sea — a transition that shaped one of the most specialised brains in the natural world.",
    brainAnatomy:
      "Whales have large brains with advanced limbic systems — potentially linked to complex emotions, deep empathy, and social bonding. The sperm whale holds the record for the largest brain of any animal ever known, weighing up to 9 kg. Humpback whales possess specialised neurons called von Economo neurons (spindle cells) — previously thought to be unique to great apes and humans — which are associated with social cognition, self-awareness, and rapid intuitive decision-making. Cetacean brains also show high gyrification (cortical folding), dramatically increasing the surface area available for neural processing.",
    behaviorAndIntelligence:
      "Humpback whale songs evolve culturally — new melodies emerge and spread westward across populations like viral hit songs, with individuals learning and adopting the latest 'trends.' Orcas have distinct dialects passed down through maternal family lines across generations. Sperm whales live in matriarchal family units and pass complex foraging strategies to their young through cultural transmission. Evidence suggests some whale species grieve their dead — mothers have been observed carrying deceased calves for days. Orcas have been documented teaching their young to strand on beaches to catch sea lions — a learned hunting technique unique to specific populations.",
    funFact:
      "The blue whale's brain weighs around 7 kg despite the animal weighing 150 tonnes — a tiny proportion by body mass. Yet sperm whales hold the record at 9 kg. Blue whale vocalisations — the loudest sounds made by any animal — can reach 188 decibels and travel over 1,600 km through deep ocean channels.",
    stats: [
      { label: "Brain Weight", value: "Up to 9 kg" },
      { label: "Neurons (est.)", value: "~200 billion" },
      { label: "Max Vocalisation", value: "188 dB" },
      { label: "Lifespan", value: "200 yrs" },
    ],
  },
  {
    slug: "shark",
    name: "Shark",
    emoji: "🦈",
    image: "/pictures/shark.jpg",
    pageImage: "/pictures/shark_page.jpg",
    tagline: "Ancient predators with surprising neural sophistication",
    description:
      "Sharks have patrolled the oceans for 450 million years. Their brains are far more sophisticated than the mindless killing machines of popular myth.",
    accentColor: "#34d399",
    gradientFrom: "#065f46",
    gradientVia: "#062920",
    gradientTo: "#020c1b",
    overview:
      "Sharks are cartilaginous fish belonging to the class Chondrichthyes — they have no bones, only cartilage. Over 500 species exist, from the massive filter-feeding whale shark to the stealthy great white. Often portrayed as mindless predators, sharks possess surprisingly sophisticated sensory and neural systems honed across hundreds of millions of years of evolution. They survived five mass extinction events, including the one that wiped out the dinosaurs, outlasting 96% of all marine species.",
    brainAnatomy:
      "A shark's brain is divided into regions dedicated to different senses, with a disproportionately large olfactory lobe (smell) accounting for up to two-thirds of brain weight in some species. They also possess a unique electroreceptive system called the ampullae of Lorenzini — thousands of gel-filled pores in the snout that detect minute electrical fields generated by the muscle contractions of prey animals, even when completely hidden under sand. This 'sixth sense' is one of the most sensitive bioelectric detectors in the natural world. Shark brains grow continuously throughout their lives, unlike most vertebrates.",
    behaviorAndIntelligence:
      "Sharks can learn, remember, and be conditioned. Port Jackson sharks navigated complex mazes and remembered the solutions months later. Great white sharks exhibit 'spy-hopping' — raising their heads above the surface to visually survey their environment, a behaviour typically associated with highly curious, intelligent animals. Lemon sharks form social hierarchies, avoid previously dangerous situations, and learn cooperative foraging strategies from each other. Some shark species exhibit play behaviour — a cognitive ability once thought exclusive to mammals and birds.",
    funFact:
      "Sharks can detect one part of blood per million parts of water — equivalent to a single drop in an Olympic swimming pool. Their ampullae of Lorenzini are so sensitive that great whites can detect the bioelectric field generated by a hidden prey animal's heartbeat from over a metre away, through solid sand.",
    stats: [
      { label: "Brain Weight", value: "~34 g" },
      { label: "Neurons (est.)", value: "~100 million" },
      { label: "Electroreceptors", value: "1,500+ pores" },
      { label: "Evolutionary Age", value: "450M years" },
    ],
  },
  {
    slug: "manta-ray",
    name: "Manta Ray",
    emoji: "🐟",
    image: "/pictures/manta.jpg",
    pageImage: "/pictures/manta_page.jpg",
    tagline: "The ocean's gentle giants with surprisingly big brains",
    description:
      "Manta rays have the largest brain-to-body ratio of any fish and are the only fish known to pass the mirror self-recognition test — a benchmark of self-awareness.",
    accentColor: "#f59e0b",
    gradientFrom: "#92400e",
    gradientVia: "#1a100a",
    gradientTo: "#020c1b",
    overview:
      "Manta rays are the largest rays in the ocean, with wingspans reaching up to 7 metres. Despite their size and their classification as fish, they demonstrate cognitive abilities that rival many mammals. They belong to the family Mobulidae and are closely related to sharks. Manta rays are filter feeders, consuming vast quantities of zooplankton, and undertake long ocean migrations following food sources across ocean basins.",
    brainAnatomy:
      "Manta rays possess the largest brain-to-body ratio of any fish and a significantly developed cerebellum — the brain region associated with fine motor control, coordination, and complex spatial awareness. Unlike most fish, their brains are warm — maintained at above-ambient temperatures through a specialised heat exchange system (rete mirabile) in the cranium. This thermal regulation may be critical to sustaining the metabolic demands of a larger, more complex brain in cold deep waters.",
    behaviorAndIntelligence:
      "In 2016, researchers documented manta rays exhibiting contingent behaviour in front of mirrors — circling, examining unusual body parts, and blowing bubbles near their reflections — behaviours interpreted as mirror self-recognition. This places them alongside elephants, great apes, and dolphins as animals showing possible self-awareness. Manta rays also demonstrate long-term memory, returning to specific cleaning stations year after year, and exhibit curiosity toward divers, sometimes initiating play-like interactions.",
    funFact:
      "Manta rays visit dedicated 'cleaning stations' — coral reef sites where small fish like cleaner wrasses pick parasites from their bodies. They queue, wait their turn, and return to the same stations regularly. This learned social behaviour requires recognising specific locations across vast ocean migrations.",
    stats: [
      { label: "Wingspan", value: "Up to 7 m" },
      { label: "Brain-to-Body", value: "Largest (fish)" },
      { label: "Brain Temp", value: "Above ambient" },
      { label: "Lifespan", value: "40+ yrs" },
    ],
  },
  {
    slug: "cuttlefish",
    name: "Cuttlefish",
    emoji: "🦑",
    image: "/pictures/cuttle.jpg",
    pageImage: "/pictures/cuttle_page.jpg",
    tagline: "The chameleons of the sea — masters of deception",
    description:
      "Cuttlefish can pass marshmallow-test-style delayed gratification experiments, produce hypnotic light displays, and have the highest neuron-to-body ratio of any invertebrate.",
    accentColor: "#f472b6",
    gradientFrom: "#9d174d",
    gradientVia: "#1a0814",
    gradientTo: "#020c1b",
    overview:
      "Cuttlefish are cephalopod mollusks closely related to octopuses and squid. Despite their name, they are not fish — they are mollusks with a unique internal shell called the cuttlebone that controls buoyancy. They are found in shallow coastal waters and coral reefs across the world's oceans. Like octopuses, cuttlefish evolved intelligence independently of vertebrates, making them one of nature's most fascinating experiments in alternative cognition.",
    brainAnatomy:
      "Cuttlefish have the highest neuron-to-body ratio of any invertebrate. Their brain is large and complex relative to body size, with well-developed optic lobes that process visual information from W-shaped pupils giving them near-360-degree vision. Like octopuses, they have a distributed nervous system with neural tissue throughout their arms. They have specialised lobes dedicated to controlling their chromatophores — up to 10 million pigment-containing cells — that create their extraordinary visual displays.",
    behaviorAndIntelligence:
      "Cuttlefish passed a version of the classic 'marshmallow test' — they resisted eating an immediately available shrimp when they knew a preferred food (live crab) would be available later. This delayed gratification ability, previously thought rare outside primates, indicates forward planning and self-control. Male cuttlefish can simultaneously display female colouration on one side of their body (to deceive a rival male) while displaying male courtship patterns on the other side (to attract a female) — two different messages displayed simultaneously.",
    funFact:
      "Cuttlefish are completely colour-blind, yet they produce some of the most spectacular colour displays in the animal kingdom. Scientists believe they use polarised light — invisible to humans — to communicate through patterns imperceptible to predators. They essentially have a secret visual communication channel.",
    stats: [
      { label: "Chromatophores", value: "10 million" },
      { label: "Vision", value: "~360° pupils" },
      { label: "Ink Type", value: "Sepia (namesake)" },
      { label: "Lifespan", value: "1–2 yrs" },
    ],
  },
];

export function getAnimal(slug: string): Animal | undefined {
  return animals.find((a) => a.slug === slug);
}
