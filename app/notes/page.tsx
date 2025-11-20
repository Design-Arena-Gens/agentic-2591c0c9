'use client';

import { useState } from 'react';
import { Brain, Search, BookOpen, ChevronRight, FileText } from 'lucide-react';
import Link from 'next/link';

interface Note {
  id: number;
  title: string;
  subject: string;
  topic: string;
  content: string;
  readTime: string;
  lastUpdated: string;
}

const sampleNotes: Note[] = [
  {
    id: 1,
    title: "Calculus Fundamentals",
    subject: "Mathematics",
    topic: "Calculus",
    readTime: "15 min",
    lastUpdated: "2 days ago",
    content: `
# Calculus Fundamentals

## Introduction to Derivatives

The derivative measures how a function changes as its input changes. It's the instantaneous rate of change.

### Definition
The derivative of f(x) at point x is:
f'(x) = lim(h→0) [f(x+h) - f(x)] / h

### Power Rule
For any function f(x) = xⁿ:
**f'(x) = n·xⁿ⁻¹**

**Examples:**
- d/dx(x²) = 2x
- d/dx(x³) = 3x²
- d/dx(x⁴) = 4x³

## Introduction to Integration

Integration is the reverse process of differentiation. It finds the area under a curve.

### Fundamental Theorem of Calculus
∫f(x)dx = F(x) + C, where F'(x) = f(x)

### Common Integrals
- ∫xⁿdx = xⁿ⁺¹/(n+1) + C (n ≠ -1)
- ∫1/x dx = ln|x| + C
- ∫eˣdx = eˣ + C
- ∫sin(x)dx = -cos(x) + C
- ∫cos(x)dx = sin(x) + C

## Key Concepts

### Chain Rule
If y = f(g(x)), then dy/dx = f'(g(x)) · g'(x)

### Product Rule
If y = u·v, then dy/dx = u'v + uv'

### Quotient Rule
If y = u/v, then dy/dx = (u'v - uv')/v²

## Practice Problems
1. Find the derivative of f(x) = 3x² + 2x - 5
2. Integrate ∫(x² + 3x + 2)dx
3. Use the chain rule to find d/dx[sin(x²)]
    `
  },
  {
    id: 2,
    title: "Newton's Laws of Motion",
    subject: "Physics",
    topic: "Mechanics",
    readTime: "12 min",
    lastUpdated: "1 week ago",
    content: `
# Newton's Laws of Motion

## First Law - Law of Inertia

**Statement:** An object at rest stays at rest, and an object in motion stays in motion with the same speed and direction unless acted upon by an external force.

### Key Points:
- Objects resist changes in their state of motion
- Inertia is the tendency to resist changes in motion
- Mass is a measure of inertia

### Examples:
- A book on a table remains at rest until someone moves it
- A hockey puck continues sliding until friction stops it
- Passengers jerk forward when a car suddenly brakes

## Second Law - F = ma

**Statement:** The acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass.

**Formula:** F = ma

Where:
- F = Force (Newtons, N)
- m = Mass (kilograms, kg)
- a = Acceleration (m/s²)

### Applications:
- Calculating force needed to accelerate objects
- Understanding how mass affects acceleration
- Analyzing motion in various scenarios

## Third Law - Action-Reaction

**Statement:** For every action, there is an equal and opposite reaction.

### Important Notes:
- Action and reaction forces act on different objects
- Forces always occur in pairs
- Equal magnitude, opposite direction

### Examples:
- Rocket propulsion: gases pushed down, rocket moves up
- Walking: foot pushes ground backward, ground pushes foot forward
- Swimming: hands push water backward, body moves forward

## Problem Solving Tips
1. Draw free-body diagrams
2. Identify all forces acting on the object
3. Apply F = ma in appropriate directions
4. Solve for unknown quantities
    `
  },
  {
    id: 3,
    title: "Cell Structure and Function",
    subject: "Biology",
    topic: "Cell Biology",
    readTime: "18 min",
    lastUpdated: "3 days ago",
    content: `
# Cell Structure and Function

## The Cell Theory

**Three Main Principles:**
1. All living things are composed of one or more cells
2. The cell is the basic unit of life
3. All cells arise from pre-existing cells

## Types of Cells

### Prokaryotic Cells
- No nucleus
- No membrane-bound organelles
- DNA in nucleoid region
- Examples: Bacteria, Archaea

### Eukaryotic Cells
- True nucleus
- Membrane-bound organelles
- Complex internal structure
- Examples: Animals, Plants, Fungi, Protists

## Major Cell Organelles

### Nucleus
- Contains genetic material (DNA)
- Controls cell activities
- Site of DNA replication and transcription
- Surrounded by nuclear envelope

### Mitochondria
- "Powerhouse of the cell"
- Produces ATP through cellular respiration
- Has its own DNA
- Double membrane structure

### Endoplasmic Reticulum (ER)

**Rough ER:**
- Studded with ribosomes
- Protein synthesis and modification
- Transports proteins

**Smooth ER:**
- No ribosomes
- Lipid synthesis
- Detoxification
- Calcium storage

### Golgi Apparatus
- Modifies, sorts, and packages proteins
- Produces lysosomes
- Like the "post office" of the cell

### Ribosomes
- Protein synthesis
- Found free in cytoplasm or on ER
- Made of rRNA and proteins

### Lysosomes
- Contains digestive enzymes
- Breaks down waste materials
- "Recycling center" of the cell

### Cell Membrane
- Phospholipid bilayer
- Selectively permeable
- Controls what enters and exits
- Contains proteins and cholesterol

## Plant Cell Unique Structures

### Cell Wall
- Rigid structure outside membrane
- Made of cellulose
- Provides support and protection

### Chloroplasts
- Site of photosynthesis
- Contains chlorophyll
- Converts light energy to chemical energy

### Central Vacuole
- Large storage organelle
- Maintains turgor pressure
- Stores water, nutrients, waste

## Transport Across Membranes

### Passive Transport
- No energy required
- Diffusion, osmosis, facilitated diffusion
- Moves from high to low concentration

### Active Transport
- Requires energy (ATP)
- Moves against concentration gradient
- Uses protein pumps
    `
  },
  {
    id: 4,
    title: "Chemical Bonding",
    subject: "Chemistry",
    topic: "Bonding",
    readTime: "14 min",
    lastUpdated: "5 days ago",
    content: `
# Chemical Bonding

## Types of Chemical Bonds

### Ionic Bonds
**Formation:** Transfer of electrons from metal to nonmetal

**Characteristics:**
- High melting and boiling points
- Conduct electricity when dissolved or molten
- Form crystalline structures
- Generally soluble in water

**Example:** NaCl (sodium chloride)
- Na loses 1 electron → Na⁺
- Cl gains 1 electron → Cl⁻
- Electrostatic attraction forms bond

### Covalent Bonds
**Formation:** Sharing of electrons between nonmetals

**Types:**
- **Single bond:** One pair shared (H-H)
- **Double bond:** Two pairs shared (O=O)
- **Triple bond:** Three pairs shared (N≡N)

**Characteristics:**
- Lower melting/boiling points than ionic
- Poor electrical conductors
- Can be polar or nonpolar

**Polarity:**
- Polar: Unequal sharing (H₂O)
- Nonpolar: Equal sharing (H₂)

### Metallic Bonds
**Formation:** Delocalized electrons among metal atoms

**Characteristics:**
- High conductivity
- Malleable and ductile
- Lustrous appearance
- Variable melting points

## Lewis Structures

### Rules for Drawing:
1. Count total valence electrons
2. Place atoms (least electronegative in center)
3. Connect atoms with single bonds
4. Complete octets with remaining electrons
5. Form multiple bonds if needed

### Octet Rule
- Atoms tend to gain, lose, or share electrons to achieve 8 valence electrons
- Exceptions: H (2), Be (4), B (6), expanded octets

## Molecular Geometry

### VSEPR Theory
Valence Shell Electron Pair Repulsion

**Common Shapes:**
- Linear: 2 bonds, 180° (CO₂)
- Trigonal planar: 3 bonds, 120° (BF₃)
- Tetrahedral: 4 bonds, 109.5° (CH₄)
- Trigonal pyramidal: 3 bonds + 1 lone pair (NH₃)
- Bent: 2 bonds + 2 lone pairs (H₂O)

## Intermolecular Forces

### London Dispersion Forces
- Weakest IMF
- Present in all molecules
- Temporary dipoles

### Dipole-Dipole Forces
- Polar molecules
- Stronger than London forces
- Permanent dipoles

### Hydrogen Bonding
- Strongest IMF
- H bonded to N, O, or F
- Example: Water molecules

## Electronegativity

**Definition:** Ability of an atom to attract electrons in a bond

**Trends:**
- Increases across period (left to right)
- Decreases down group
- F is most electronegative (4.0)

**Bond Type Prediction:**
- ΔEN < 0.5: Nonpolar covalent
- 0.5 < ΔEN < 1.7: Polar covalent
- ΔEN > 1.7: Ionic
    `
  },
  {
    id: 5,
    title: "Algebra: Solving Equations",
    subject: "Mathematics",
    topic: "Algebra",
    readTime: "10 min",
    lastUpdated: "1 week ago",
    content: `
# Solving Equations

## Linear Equations

### Standard Form: ax + b = c

**Steps to Solve:**
1. Simplify both sides
2. Isolate the variable
3. Use inverse operations
4. Check your answer

**Example:**
3x + 7 = 22
3x = 15
x = 5

## Quadratic Equations

### Standard Form: ax² + bx + c = 0

### Methods of Solving:

#### 1. Factoring
**Example:** x² - 5x + 6 = 0
- Factor: (x - 2)(x - 3) = 0
- Solutions: x = 2 or x = 3

#### 2. Quadratic Formula
**x = [-b ± √(b² - 4ac)] / 2a**

**Example:** 2x² + 5x - 3 = 0
- a = 2, b = 5, c = -3
- x = [-5 ± √(25 + 24)] / 4
- x = [-5 ± 7] / 4
- x = 0.5 or x = -3

#### 3. Completing the Square
Useful for deriving quadratic formula and vertex form

### The Discriminant: b² - 4ac
- If > 0: Two real solutions
- If = 0: One real solution
- If < 0: No real solutions (complex)

## Systems of Equations

### Substitution Method
1. Solve one equation for one variable
2. Substitute into other equation
3. Solve for remaining variable
4. Back-substitute to find other variable

### Elimination Method
1. Multiply equations to get matching coefficients
2. Add or subtract equations
3. Solve for one variable
4. Back-substitute

## Absolute Value Equations

**|x| = a** means x = a or x = -a

**Example:** |x - 3| = 5
- x - 3 = 5 → x = 8
- x - 3 = -5 → x = -2

## Tips for Success
- Always check your solutions
- Watch for extraneous solutions
- Keep equations balanced
- Show all work clearly
    `
  },
  {
    id: 6,
    title: "Photosynthesis and Cellular Respiration",
    subject: "Biology",
    topic: "Metabolism",
    readTime: "16 min",
    lastUpdated: "4 days ago",
    content: `
# Photosynthesis and Cellular Respiration

## Photosynthesis

### Overall Equation:
**6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂**

### Location: Chloroplasts

### Two Main Stages:

#### Light-Dependent Reactions (Thylakoid)
**Products:**
- ATP
- NADPH
- O₂ (from water splitting)

**Process:**
1. Light absorbed by chlorophyll
2. Water split (photolysis)
3. Electron transport chain
4. ATP synthesis

#### Light-Independent Reactions (Stroma)
Also called Calvin Cycle

**Products:**
- Glucose (C₆H₁₂O₆)

**Process:**
1. CO₂ fixation (by RuBisCO)
2. Reduction phase (uses ATP and NADPH)
3. Regeneration of RuBP

### Factors Affecting Rate:
- Light intensity
- CO₂ concentration
- Temperature
- Water availability

## Cellular Respiration

### Overall Equation:
**C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP**

### Location: Mitochondria

### Three Main Stages:

#### 1. Glycolysis (Cytoplasm)
- Breaks glucose into 2 pyruvate
- Produces: 2 ATP, 2 NADH
- Anaerobic (doesn't need oxygen)

#### 2. Krebs Cycle (Matrix)
Also called Citric Acid Cycle

- Processes pyruvate
- Produces: 2 ATP, 6 NADH, 2 FADH₂, 4 CO₂
- Aerobic (needs oxygen)

#### 3. Electron Transport Chain (Inner membrane)
- Uses NADH and FADH₂
- Produces: ~32-34 ATP
- Oxygen is final electron acceptor
- Water is byproduct

### Total ATP Yield: ~36-38 ATP per glucose

## Anaerobic Respiration (Fermentation)

### Lactic Acid Fermentation
- Occurs in muscle cells
- Glucose → 2 lactate + 2 ATP
- Causes muscle fatigue

### Alcoholic Fermentation
- Occurs in yeast
- Glucose → 2 ethanol + 2 CO₂ + 2 ATP
- Used in brewing and baking

## Comparison Table

| Aspect | Photosynthesis | Cellular Respiration |
|--------|---------------|---------------------|
| Energy | Stores | Releases |
| Reactants | CO₂ + H₂O | Glucose + O₂ |
| Products | Glucose + O₂ | CO₂ + H₂O |
| Location | Chloroplasts | Mitochondria |
| Organisms | Plants, algae | All eukaryotes |

## The Connection
These processes are complementary:
- Products of one are reactants of the other
- Together, they cycle energy through ecosystems
- Both use electron transport chains
    `
  }
];

export default function NotesPage() {
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');

  const subjects = ['all', 'Mathematics', 'Physics', 'Chemistry', 'Biology'];

  const filteredNotes = sampleNotes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         note.topic.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'all' || note.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard">
              <div className="flex items-center space-x-2 cursor-pointer">
                <Brain className="w-8 h-8 text-primary-600" />
                <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                  ExamPrep Pro
                </span>
              </div>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!selectedNote ? (
          <>
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Theory Notes</h1>
              <p className="text-gray-600">Comprehensive study materials for all your subjects</p>
            </div>

            {/* Search and Filter */}
            <div className="mb-8 space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search notes by title or topic..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                />
              </div>

              <div className="flex gap-2 flex-wrap">
                {subjects.map(subject => (
                  <button
                    key={subject}
                    onClick={() => setSelectedSubject(subject)}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      selectedSubject === subject
                        ? 'bg-primary-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
                    }`}
                  >
                    {subject.charAt(0).toUpperCase() + subject.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNotes.map(note => (
                <div
                  key={note.id}
                  onClick={() => setSelectedNote(note)}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition cursor-pointer overflow-hidden group"
                >
                  <div className={`h-2 ${
                    note.subject === 'Mathematics' ? 'bg-blue-500' :
                    note.subject === 'Physics' ? 'bg-purple-500' :
                    note.subject === 'Chemistry' ? 'bg-green-500' :
                    'bg-emerald-500'
                  }`}></div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-sm font-semibold text-gray-500">{note.subject}</span>
                      <FileText className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition">
                      {note.title}
                    </h3>

                    <p className="text-sm text-gray-600 mb-4">{note.topic}</p>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>📖 {note.readTime}</span>
                      <span>{note.lastUpdated}</span>
                    </div>

                    <div className="mt-4 flex items-center text-primary-600 font-semibold text-sm">
                      Read Note <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredNotes.length === 0 && (
              <div className="text-center py-16">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No notes found matching your search</p>
              </div>
            )}
          </>
        ) : (
          <>
            {/* Note View */}
            <button
              onClick={() => setSelectedNote(null)}
              className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition mb-6"
            >
              <ChevronRight className="w-5 h-5 rotate-180" />
              <span>Back to all notes</span>
            </button>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* Header */}
              <div className={`p-8 text-white ${
                selectedNote.subject === 'Mathematics' ? 'bg-gradient-to-r from-blue-600 to-blue-700' :
                selectedNote.subject === 'Physics' ? 'bg-gradient-to-r from-purple-600 to-purple-700' :
                selectedNote.subject === 'Chemistry' ? 'bg-gradient-to-r from-green-600 to-green-700' :
                'bg-gradient-to-r from-emerald-600 to-emerald-700'
              }`}>
                <div className="flex items-center space-x-2 mb-4">
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-semibold">
                    {selectedNote.subject}
                  </span>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                    {selectedNote.topic}
                  </span>
                </div>
                <h1 className="text-4xl font-bold mb-4">{selectedNote.title}</h1>
                <div className="flex items-center space-x-6 text-sm text-white/80">
                  <span>📖 {selectedNote.readTime} read</span>
                  <span>Updated {selectedNote.lastUpdated}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 md:p-12">
                <div className="prose prose-lg max-w-none">
                  {selectedNote.content.split('\n').map((line, index) => {
                    if (line.startsWith('# ')) {
                      return <h1 key={index} className="text-3xl font-bold text-gray-900 mt-8 mb-4">{line.substring(2)}</h1>;
                    } else if (line.startsWith('## ')) {
                      return <h2 key={index} className="text-2xl font-bold text-gray-800 mt-6 mb-3">{line.substring(3)}</h2>;
                    } else if (line.startsWith('### ')) {
                      return <h3 key={index} className="text-xl font-bold text-gray-700 mt-5 mb-2">{line.substring(4)}</h3>;
                    } else if (line.startsWith('#### ')) {
                      return <h4 key={index} className="text-lg font-bold text-gray-700 mt-4 mb-2">{line.substring(5)}</h4>;
                    } else if (line.startsWith('**') && line.endsWith('**')) {
                      return <p key={index} className="font-bold text-gray-900 my-2">{line.slice(2, -2)}</p>;
                    } else if (line.startsWith('- ')) {
                      return <li key={index} className="text-gray-700 ml-6 my-1">{line.substring(2)}</li>;
                    } else if (line.trim() === '') {
                      return <div key={index} className="h-4"></div>;
                    } else {
                      return <p key={index} className="text-gray-700 leading-relaxed my-2">{line}</p>;
                    }
                  })}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
