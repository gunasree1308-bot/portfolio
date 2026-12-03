const UNITS = [
  {
    id: 1,
    title: "Some Basic Concepts of Chemistry",
    summary: "Matter, measurement, the mole, and chemical calculations.",
    topics: [
      {
        title: "Nature of Matter",
        points: [
          "Matter has mass and occupies space, and it can exist as a solid, liquid, or gas.",
          "Solids have a fixed shape and volume. Liquids have a fixed volume but take the shape of the container. Gases fill the container.",
          "These states can change into one another when temperature or pressure changes."
        ]
      },
      {
        title: "Laws of Chemical Combination",
        points: [
          "The law of conservation of mass states that mass is neither created nor destroyed in a chemical reaction.",
          "The law of definite proportions states that a compound always contains the same elements in a fixed ratio by mass.",
          "Dalton’s atomic theory used these laws to describe matter as made of atoms."
        ]
      },
      {
        title: "Mole Concept",
        points: [
          "One mole contains 6.022 × 10²³ particles. This number is Avogadro’s constant.",
          "Molar mass is the mass of one mole of a substance, expressed in grams per mole.",
          "Number of moles = given mass / molar mass. The same relation connects moles and volume of a gas at STP."
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Structure of Atom",
    summary: "Subatomic particles, atomic models, and electron arrangement.",
    topics: [
      {
        title: "Discovery of Subatomic Particles",
        points: [
          "Thomson’s cathode-ray experiment showed that atoms contain negatively charged electrons.",
          "Rutherford’s gold-foil experiment showed that the positive charge and most of the mass sit in a small nucleus.",
          "Chadwick identified the neutron, a neutral particle in the nucleus."
        ]
      },
      {
        title: "Bohr’s Model",
        points: [
          "Electrons move in fixed energy levels around the nucleus.",
          "Energy is absorbed or released only when an electron jumps from one level to another.",
          "This model explains the line spectrum of hydrogen."
        ]
      },
      {
        title: "Quantum Numbers",
        points: [
          "The principal quantum number n gives the main energy level.",
          "The azimuthal quantum number l gives the shape of the orbital: s, p, d, or f.",
          "The magnetic and spin quantum numbers describe orbital orientation and electron spin."
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Classification of Elements",
    summary: "The modern periodic table and periodic trends.",
    topics: [
      {
        title: "Modern Periodic Law",
        points: [
          "The properties of elements are a periodic function of their atomic numbers.",
          "The modern table is arranged by increasing atomic number, not atomic mass.",
          "Periods are horizontal rows. Groups are vertical columns."
        ]
      },
      {
        title: "Periodic Trends",
        points: [
          "Atomic radius generally decreases across a period and increases down a group.",
          "Ionisation enthalpy generally increases across a period.",
          "Electronegativity also increases across a period and decreases down a group."
        ]
      },
      {
        title: "Blocks of the Table",
        points: [
          "s-block elements are Groups 1 and 2. p-block elements are Groups 13 to 18.",
          "d-block elements are the transition metals. f-block elements are the inner transition metals.",
          "The block of an element comes from the orbital that receives the last electron."
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Chemical Bonding",
    summary: "Ionic, covalent, and hydrogen bonds, and molecular shape.",
    topics: [
      {
        title: "Ionic and Covalent Bonds",
        points: [
          "An ionic bond forms when electrons are transferred from a metal to a non-metal.",
          "A covalent bond forms when atoms share electron pairs.",
          "Lewis structures show shared pairs and lone pairs around each atom."
        ]
      },
      {
        title: "VSEPR and Shape",
        points: [
          "Electron pairs around a central atom stay as far apart as possible.",
          "Lone pairs take more space than bond pairs, so they change the bond angle.",
          "Methane is tetrahedral, ammonia is pyramidal, and water is bent."
        ]
      },
      {
        title: "Hybridisation",
        points: [
          "Atomic orbitals mix to form equivalent hybrid orbitals.",
          "sp³ hybridisation gives four tetrahedral orbitals, as in methane.",
          "sp² gives a trigonal planar arrangement, and sp gives a linear arrangement."
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Thermodynamics",
    summary: "Heat, work, enthalpy, and the direction of change.",
    topics: [
      {
        title: "System and Surroundings",
        points: [
          "The system is the part under study. Everything else is the surroundings.",
          "An open system exchanges both matter and energy. A closed system exchanges energy only.",
          "An isolated system exchanges neither matter nor energy."
        ]
      },
      {
        title: "First Law",
        points: [
          "Energy can change form, but it cannot be created or destroyed.",
          "The change in internal energy is heat added to the system plus work done on the system.",
          "Enthalpy is useful for changes that take place at constant pressure."
        ]
      },
      {
        title: "Entropy and Spontaneity",
        points: [
          "Entropy is a measure of the number of ways energy can be arranged.",
          "A process tends to be spontaneous when the total entropy of the universe increases.",
          "Gibbs energy combines enthalpy and entropy to predict spontaneity at constant temperature and pressure."
        ]
      }
    ]
  },
  {
    id: 6,
    title: "Equilibrium",
    summary: "Reversible reactions, the equilibrium constant, and acids.",
    topics: [
      {
        title: "Chemical Equilibrium",
        points: [
          "At equilibrium, the forward and reverse reactions continue at the same rate.",
          "Concentrations of reactants and products stay constant at equilibrium.",
          "The equilibrium constant K expresses the ratio of product and reactant concentrations."
        ]
      },
      {
        title: "Le Chatelier’s Principle",
        points: [
          "If a system at equilibrium is disturbed, it shifts to reduce the disturbance.",
          "Adding a reactant shifts the equilibrium toward products.",
          "A temperature change shifts the equilibrium in the direction that absorbs or releases heat."
        ]
      },
      {
        title: "Ionic Equilibrium",
        points: [
          "Acids donate protons and bases accept protons.",
          "pH is the negative logarithm of the hydrogen-ion concentration.",
          "A buffer resists a change in pH when a small amount of acid or base is added."
        ]
      }
    ]
  },
  {
    id: 7,
    title: "Redox Reactions",
    summary: "Oxidation, reduction, and oxidation numbers.",
    topics: [
      {
        title: "Oxidation and Reduction",
        points: [
          "Oxidation is the loss of electrons. Reduction is the gain of electrons.",
          "The two processes always occur together, so the reaction is a redox reaction.",
          "The species that gains electrons is the oxidising agent."
        ]
      },
      {
        title: "Oxidation Number",
        points: [
          "The oxidation number is the charge an atom would have if the bonding electrons were assigned by a set of rules.",
          "An increase in oxidation number means oxidation. A decrease means reduction.",
          "The sum of oxidation numbers in a neutral compound is zero."
        ]
      },
      {
        title: "Balancing Redox Equations",
        points: [
          "The half-reaction method splits the change into oxidation and reduction halves.",
          "Each half is balanced for atoms and for charge.",
          "The halves are then added so that electrons lost equal electrons gained."
        ]
      }
    ]
  },
  {
    id: 8,
    title: "Organic Chemistry Basics",
    summary: "Carbon compounds, functional groups, and IUPAC names.",
    topics: [
      {
        title: "Why Carbon Forms So Many Compounds",
        points: [
          "Carbon forms four covalent bonds and can bond with other carbon atoms in long chains.",
          "This catenation, together with isomerism, gives a very large number of organic compounds.",
          "Organic compounds are classified by the functional group they contain."
        ]
      },
      {
        title: "IUPAC Naming",
        points: [
          "The parent chain is the longest continuous carbon chain that includes the functional group.",
          "The name has a prefix for substituents, a root for chain length, and a suffix for the functional group.",
          "Numbering starts at the end that gives the functional group the lowest possible number."
        ]
      },
      {
        title: "Isomerism",
        points: [
          "Structural isomers have the same molecular formula but different connectivity.",
          "Chain, position, and functional-group isomerism are common types.",
          "Stereoisomers have the same connectivity but a different spatial arrangement."
        ]
      }
    ]
  },
  {
    id: 9,
    title: "Hydrocarbons",
    summary: "Alkanes, alkenes, alkynes, and aromatic compounds.",
    topics: [
      {
        title: "Alkanes",
        points: [
          "Alkanes are saturated hydrocarbons with only single bonds. Their general formula is CₙH₂ₙ₊₂.",
          "They are relatively unreactive and burn in air to give carbon dioxide and water.",
          "Substitution by chlorine or bromine can occur in the presence of light."
        ]
      },
      {
        title: "Alkenes and Alkynes",
        points: [
          "Alkenes contain a carbon–carbon double bond. Alkynes contain a triple bond.",
          "The double bond is a site of addition reactions, such as addition of hydrogen or bromine.",
          "Markovnikov’s rule predicts which carbon receives the hydrogen in many addition reactions."
        ]
      },
      {
        title: "Aromatic Hydrocarbons",
        points: [
          "Benzene is a ring of six carbon atoms with a delocalised electron cloud.",
          "Aromatic compounds prefer substitution over addition, which preserves the ring.",
          "Benzene and related compounds are the parent structures of many dyes, drugs, and polymers."
        ]
      }
    ]
  }
];
