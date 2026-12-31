export interface Publication {
  slug: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  status?: 'Published' | 'Preprint' | 'Under Review' | 'In Preparation';
  pdfUrl?: string;
  codeUrl?: string;
  projectUrl?: string;
  bibtex?: string;
  summary?: string;
}

export interface Presentation {
  type: 'Oral Presentation' | 'Poster Presentation';
  title: string;
  authors: string[];
  venue: string;
  location: string;
  date: string;
  award?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details?: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  advisor?: string;
  category: 'research' | 'clinical';
  highlights: string[];
}

export interface HonorItem {
  date: string;
  title: string;
  organization?: string;
}

export interface CourseItem {
  code: string;
  title: string;
  grade: string;
  credits: number;
  note?: string;
}

export interface CourseGroup {
  category: string;
  courses: CourseItem[];
}

export interface NewsItem {
  date: string;
  text: string;
}

export const profile = {
  name: 'Matthew Romaya',
  fullName: 'Matthew Anmar Romaya',
  role: 'DOE SULI Research Intern · B.S. in Biochemistry',
  affiliation: 'Lawrence Berkeley National Laboratory · Oakland University',
  heroSubtitles: [
    'DOE SULI Research Intern · Lawrence Berkeley National Laboratory',
    'Oakland University · B.S. in Biochemistry',
  ],
  location: 'Rochester, MI · Berkeley, CA',
  tagline:
    'Academic website of Matthew Romaya — relativistic computational chemistry, superheavy element chemistry, nuclear medicine, and clinical experience.',

  bio: [
    'I am a Biochemistry graduate from Oakland University (B.S., Summa Cum Laude, December 2026) and an incoming U.S. Department of Energy SULI Research Intern at Lawrence Berkeley National Laboratory’s 88-Inch Cyclotron facility for the Spring 2027 term.',
    'My research sits at the intersection of relativistic quantum chemistry, heavy- and superheavy-element (SHE) chemistry, and radiopharmaceutical design for targeted α-particle therapy (TAT). As an undergraduate in the Rusakov Research Group, I modeled aqueous dissociation pathways of [Au(IPr)X] complexes (F–Ts) and heavy-element adsorption on gold and amorphous silica surfaces. At LBNL, I will transition to experimental gas-phase chemistry of polonium (Po⁺) and lead (Pb⁺) ions under Dr. Jennifer Pore.',
    'Alongside my research, I worked for over two years as a Medical Assistant at Get Well Urgent Care, combining hands-on patient care with a long-term goal of bridging physical chemistry and medicine.',
  ],

  researchInterests: [
    'Relativistic Quantum Chemistry',
    'Superheavy Element (SHE) Chemistry',
    'Gas-Phase Ion Chemistry',
    'Targeted α-Particle Therapy (²¹¹At)',
    'Heavy-Element Surface Adsorption',
  ],

  // Leave any link empty ('') to hide it from the site
  links: {
    email: 'matthewromaya@gmail.com',
    github: 'https://github.com/AlteredXylo',
    scholar: '',
    linkedin: 'https://www.linkedin.com/in/matthew-romaya',
    orcid: 'https://orcid.org/0009-0006-6844-0194',
    cvPdf: '/cv.pdf',
  },

  news: [
    {
      date: '2027-01',
      text: 'Starting DOE SULI Fellowship at LBNL (88-Inch Cyclotron; Dr. Jennifer Pore) studying gas-phase Po⁺ and Pb⁺ ion chemistry.',
    },
    {
      date: '2026-12',
      text: 'Graduated Summa Cum Laude from Oakland University with B.S. in Biochemistry (Biology & Mathematics minors, 3.94 GPA); earned Departmental Honors and Presidential Medallion.',
    },
    {
      date: '2026-12',
      text: 'Defended Honors Thesis on predictive superheavy-element chemistry (Dr. Alexander A. Rusakov); awarded Thesis with Distinction and Honors College Thesis Award.',
    },
    {
      date: '2026-10',
      text: 'Delivered oral presentation at 2026 ACS Midwest Regional Meeting (MWRM), Kansas State University, on predictive superheavy-element chemistry.',
    },
    {
      date: '2026-06',
      text: 'Received ACS Award in Physical Chemistry and Lisa Flynn Endowed Fund Scholarship.',
    },
    {
      date: '2026-05',
      text: 'Won Best Poster Award at MWTCC56 (University of Minnesota) for poster on adsorption models of superheavy-element homologs.',
    },
    {
      date: '2025-11',
      text: 'Presented poster on adsorption models of superheavy-element homologs on amorphous silica (SiO₂) at WMRUGS19 (Van Andel Institute).',
    },
    {
      date: '2025-09',
      text: 'Joined Rusakov Research Group as Computational Chemistry Research Assistant modeling aqueous dissociation of [Au(IPr)X] complexes for ²¹¹At targeted α-particle therapy.',
    },
    {
      date: '2025-02',
      text: 'Began Environmental Chemistry Research Assistantship at Oakland University quantifying wastewater viral RNA via ddPCR.',
    },
    {
      date: '2024-11',
      text: 'Joined Get Well Urgent Care as Medical Assistant.',
    },
    {
      date: '2024-09',
      text: 'Entered Oakland University Young Honors College; began undergraduate thesis research with Dr. Alexander A. Rusakov on heavy-element surface adsorption.',
    },
  ] as NewsItem[],

  publications: [
    {
      slug: 'au-ipr-x-aqueous-dissociation',
      title:
        'Thermodynamically preferred dissociation channels of the N-heterocyclic carbene complexes [Au(IPr)X] in water: a relativistic study across the halogen series, including astatine and tennessine',
      authors: [
        'Vincent T. Casetti',
        'Matthew A. Romaya',
        'Hadie Alabbas',
        'Alexander A. Rusakov',
      ],
      venue: 'Inorganic Chemistry Frontiers',
      year: 2026,
      status: 'In Preparation',
      summary:
        'A two-component relativistic DFT (PBE0-D4/COSMO) and scalar DLPNO-CCSD(T₀)/CBS study of aqueous dissociation thermodynamics across [Au(IPr)X] (X = F–Ts), characterizing how NHC coordination and solvation govern heterolytic vs. homolytic cleavage for ²¹¹At radiopharmaceutical chelator design.',
      bibtex: `@unpublished{casetti2026auiprx,
  title  = {Thermodynamically preferred dissociation channels of the N-heterocyclic carbene complexes [Au(IPr)X] in water: a relativistic study across the halogen series, including astatine and tennessine},
  author = {Casetti, Vincent T. and Romaya, Matthew A. and Alabbas, Hadie and Rusakov, Alexander A.},
  note   = {Manuscript in preparation for submission to Inorganic Chemistry Frontiers},
  year   = {2026}
}`,
    },
  ] as Publication[],

  presentations: [
    {
      type: 'Oral Presentation',
      title:
        'Towards Predictive Chemistry of Superheavy Elements (SHEs) and Their Lighter Homologs',
      authors: ['Matthew Romaya'],
      venue: '2026 ACS Midwest Regional Meeting (MWRM)',
      location: 'Kansas State University, Manhattan, KS',
      date: '2026-10',
    },
    {
      type: 'Poster Presentation',
      title: 'Adsorption Models of the Chemical Homologs of Super-Heavy Elements',
      authors: [
        'Matthew Romaya',
        'Sahas Ravoor',
        'Zirou Xie',
        'Jahanzaib Qamar',
        'Vincent Casetti',
        'Hadie Alabbas',
        'Alexander A. Rusakov',
      ],
      venue:
        '56th Annual Midwest Theoretical & Computational Chemistry Conference (MWTCC56)',
      location: 'University of Minnesota, Minneapolis, MN',
      date: '2026-05',
      award: 'Best Poster Award',
    },
    {
      type: 'Poster Presentation',
      title:
        'Adsorption Models of the Chemical Homologs of Super-Heavy Elements (SHEs) on Amorphous Silica (SiO₂)',
      authors: [
        'Matthew Romaya',
        'Sahas Ravoor',
        'Zirou Xie',
        'Jahanzaib Qamar',
        'Vincent Casetti',
        'Hadie Alabbas',
        'Alexander A. Rusakov',
      ],
      venue:
        '19th Annual West Michigan Regional Undergraduate Science Research Conference (WMRUGS19)',
      location: 'Van Andel Institute, Grand Rapids, MI',
      date: '2025-11',
    },
  ] as Presentation[],

  education: [
    {
      degree: 'B.S. in Biochemistry (Minors in Biology and Mathematics)',
      institution: 'Oakland University',
      location: 'Rochester, MI',
      period: '2024-09 - 2026-12',
      details: [
        'Cumulative GPA: 3.94/4.00 (completed in 2.5 years, 159 earned credits; maintained a 4.00 GPA across the final two 20-credit semesters while completing three graduate-level courses).',
        'Honors: University Honors (Summa Cum Laude), Departmental Honors, Presidential Award (Presidential Medallion), Young Honors College graduate.',
        'Honors Thesis: "Towards Predictive Chemistry of Superheavy Elements (SHEs) and Their Lighter Homologs" (Advisor: Dr. Alexander A. Rusakov) — Thesis with Distinction & Honors College Thesis Award.',
      ],
    },
  ] as EducationItem[],

  experience: [
    {
      role: 'DOE SULI Research Intern',
      organization: 'Lawrence Berkeley National Laboratory (88-Inch Cyclotron)',
      location: 'Berkeley, CA',
      period: '2027-01 - 2027-04',
      advisor: 'Dr. Jennifer Pore',
      category: 'research',
      highlights: [
        'Selected for the 16-week U.S. Department of Energy Science Undergraduate Laboratory Internship (SULI) in the Physical Sciences Area.',
        'Conducting experimental research on "Gas Phase Chemistry of Polonium: Establishing a Benchmark for SHEs."',
        'Investigating gas-phase reactivity of Po⁺ and Pb⁺ ions with reactive gases and analyzing experimental data to characterize relativistic chemical behavior and benchmark superheavy element studies.',
      ],
    },
    {
      role: 'Computational Chemistry Research Assistant',
      organization: 'Rusakov Research Group, Oakland University',
      location: 'Rochester, MI',
      period: '2025-09 - 2026-12',
      advisor: 'Dr. Alexander A. Rusakov',
      category: 'research',
      highlights: [
        'Prepared molecular geometries and executed two-component relativistic DFT (2c-RDFT) and scalar DLPNO-CCSD(T₀)/CBS calculations using ORCA, Gaussian, and Turbomole.',
        'Analyzed dissociation thermochemistry and harmonic frequency calculations for aqueous [Au(IPr)X] complexes (X = F–Ts) relevant to ²¹¹At targeted α-particle therapy.',
        'Co-authored manuscript in preparation for submission to Inorganic Chemistry Frontiers and presented results at regional and Midwest theoretical chemistry conferences.',
      ],
    },
    {
      role: 'Undergraduate Honors Thesis Researcher',
      organization: 'Young Honors College & Department of Chemistry, Oakland University',
      location: 'Rochester, MI',
      period: '2024-09 - 2026-12',
      advisor: 'Dr. Alexander A. Rusakov',
      category: 'research',
      highlights: [
        'Authored and defended thesis "Towards Predictive Chemistry of Superheavy Elements (SHEs) and Their Lighter Homologs," awarded Thesis with Distinction and the Honors College Thesis Award.',
        'Modeled heavy- and superheavy-element adsorption (halogens, Hg/Cn, Tl/Nh, At) on metallic gold and neutral amorphous silica (SiO₂) defect surfaces at the 2c-RDFT PBE0-D4 level.',
      ],
    },
    {
      role: 'Environmental Chemistry Research Assistant',
      organization: 'Oakland University',
      location: 'Rochester, MI',
      period: '2025-02 - 2025-09',
      category: 'research',
      highlights: [
        'Collected wastewater and sewage samples and prepared experimental assays for biological surveillance.',
        'Quantified viral RNA targets in environmental samples using Droplet Digital PCR (ddPCR).',
      ],
    },
    {
      role: 'Medical Assistant',
      organization: 'Get Well Urgent Care',
      location: 'Michigan',
      period: '2024-11 - 2026-12',
      category: 'clinical',
      highlights: [
        'Executed patient triage, medical histories, vitals, and clinical procedures including 12-lead EKGs, venipunctures (blood draws), and ocular/aural lavages.',
        'Maintained electronic health records (EHR) and supported clinical workflows in strict compliance with PHI and HIPAA standards.',
      ],
    },
  ] as ExperienceItem[],

  honors: [
    {
      date: '2027-01',
      title: 'DOE Science Undergraduate Laboratory Internship (SULI) Fellowship',
      organization: 'Lawrence Berkeley National Laboratory',
    },
    {
      date: '2026-12',
      title: 'University Honors (Summa Cum Laude) & Departmental Honors in Biochemistry',
      organization: 'Oakland University',
    },
    {
      date: '2026-12',
      title: 'Presidential Award (Presidential Medallion)',
      organization: 'Oakland University',
    },
    {
      date: '2026-12',
      title: 'Thesis with Distinction & Honors College Thesis Award',
      organization: 'Young Honors College, Oakland University',
    },
    {
      date: '2026-06',
      title: 'American Chemical Society Award in Physical Chemistry',
      organization: 'Oakland University',
    },
    {
      date: '2026-06',
      title: 'The Lisa Flynn Endowed Fund Scholarship',
      organization: 'Oakland University',
    },
    {
      date: '2026-05',
      title: 'Best Poster Award',
      organization:
        '56th Annual Midwest Theoretical & Computational Chemistry Conference (MWTCC56)',
    },
    {
      date: '2025 - 2026',
      title: "President's List (Fall 2026, Spring 2026, Fall 2024), Dean's List & Semester Honors",
      organization: 'Oakland University & Macomb Community College',
    },
  ] as HonorItem[],

  skills: [
    {
      category: 'Computational',
      items: 'ORCA, Gaussian, Turbomole, Linux, Shell/Bash scripting',
    },
    {
      category: 'Programming & Typesetting',
      items: 'Python (NumPy, Matplotlib), MATLAB, R, LaTeX, Typst, Git',
    },
    {
      category: 'Instrumentation',
      items:
        'Droplet Digital PCR (ddPCR), Gas Chromatography (GC), High-Performance Liquid Chromatography (HPLC)',
    },
  ],

  coursework: [
    {
      category: 'Graduate-Level Courses',
      courses: [
        { code: 'PHY 5520', title: 'Theoretical Physics', credits: 4, grade: 'A', note: 'Graduate' },
        { code: 'CHM 5902', title: 'Topics in Biochemistry', credits: 3, grade: 'A', note: 'Graduate' },
        { code: 'CHM 5901', title: 'Topics in Organic Chemistry', credits: 3, grade: 'A', note: 'Graduate' },
      ],
    },
    {
      category: 'Chemistry & Biochemistry',
      courses: [
        { code: 'CHM 3420', title: 'Physical Chemistry I', credits: 4, grade: 'A' },
        { code: 'CHM 3430', title: 'Physical Chemistry II', credits: 4, grade: 'A' },
        { code: 'BCM 4254', title: 'Biochemistry I', credits: 3, grade: 'A' },
        { code: 'BCM 4256', title: 'Biochemistry II', credits: 3, grade: 'A' },
        { code: 'BCM 4257', title: 'Biochemistry Laboratory', credits: 3, grade: 'A' },
        { code: 'CHM 3250', title: 'Analytical Chemistry', credits: 4, grade: 'A' },
        { code: 'CHM 2340', title: 'Organic Chemistry I', credits: 4, grade: 'A' },
        { code: 'CHM 2350', title: 'Organic Chemistry II', credits: 4, grade: 'A' },
        { code: 'CHM 2370', title: 'Organic Chemistry Laboratory', credits: 2, grade: 'A' },
        { code: 'CHM 4995', title: 'Undergraduate Research', credits: 2, grade: 'S' },
      ],
    },
    {
      category: 'Mathematics & Physics',
      courses: [
        { code: 'MTH 3002', title: 'Introduction to Advanced Mathematical Thinking', credits: 4, grade: 'A' },
        { code: 'STA 2226', title: 'Applied Probability and Statistics', credits: 4, grade: 'A' },
        { code: 'PHY 1520', title: 'Introductory Physics II', credits: 4, grade: 'A' },
        { code: 'PHY 1110', title: 'General Physics Lab II', credits: 1, grade: 'A' },
        { code: 'APM 2559', title: 'Intro Differential Equations', credits: 4, grade: 'A', note: 'Macomb CC' },
        { code: 'MTH 2554', title: 'Multivariable Calculus', credits: 4, grade: 'A', note: 'Macomb CC' },
        { code: 'MTH 2775', title: 'Linear Algebra', credits: 3, grade: 'A', note: 'Macomb CC' },
        { code: 'MTH 1554/55', title: 'Calculus I & II', credits: 8, grade: 'TA', note: 'IB Credit' },
        { code: 'PHY 1510/1100', title: 'Introductory Physics I & Lab', credits: 5, grade: 'TA', note: 'AP Credit' },
      ],
    },
    {
      category: 'Biology & Related Fields',
      courses: [
        { code: 'BIO 3520', title: 'Introduction to Human Microbiology', credits: 4, grade: 'A' },
        { code: 'BIO 3501', title: 'General Microbiology Laboratory', credits: 1, grade: 'A' },
        { code: 'BIO 3400', title: 'Genetics', credits: 4, grade: 'A-' },
        { code: 'BIO 3401', title: 'Genetics Laboratory', credits: 1, grade: 'A' },
        { code: 'BIO 2600', title: 'Human Physiology', credits: 4, grade: 'B' },
        { code: 'BIO 3621', title: 'Physiology Laboratory', credits: 1, grade: 'A' },
        { code: 'BIO 1201', title: 'Biology Laboratory', credits: 1, grade: 'A' },
        { code: 'PSY 1000', title: 'Introduction to Psychology', credits: 4, grade: 'A' },
        { code: 'SOC 1000', title: 'Introduction to Sociology', credits: 4, grade: 'A', note: 'Macomb CC' },
        { code: 'HC 1000', title: 'Making Discoveries (Honors)', credits: 4, grade: 'A' },
        { code: 'SPN 1150', title: 'Intro Spanish Language & Culture II', credits: 4, grade: 'A' },
      ],
    },
  ] as CourseGroup[],
};
