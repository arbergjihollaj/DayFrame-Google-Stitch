import { ScheduleItem, WorkoutState, NewsArticle, AppSettings } from './types';

export const initialSchedule: ScheduleItem[] = [
  {
    id: 's1',
    title: 'Morning Yoga & Breathwork',
    time: '08:00 AM - 08:45 AM',
    completed: true,
    category: 'yoga'
  },
  {
    id: 's2',
    title: 'Deep Work: UI Design',
    time: '09:30 AM - 11:30 AM',
    completed: false,
    category: 'work'
  },
  {
    id: 's3',
    title: 'Cardio & Abs Routine',
    time: '05:30 PM - 06:15 PM',
    completed: false,
    category: 'fitness'
  },
  {
    id: 's4',
    title: 'Evening Reflection',
    time: '09:45 PM - 10:00 PM',
    completed: false,
    category: 'mind'
  }
];

export const initialWorkout: WorkoutState = {
  name: 'Morning Push',
  date: 'Thursday, Oct 24',
  duration: '45 min',
  kcal: 350,
  primaryFocus: 'Chest & Triceps',
  secondaryFocus: 'Core Stability',
  exercises: [
    {
      id: 'e1',
      name: 'Barbell Bench Press',
      completed: false,
      sets: [
        { setNumber: 1, weight: 80, reps: 10, completed: true },
        { setNumber: 2, weight: 80, reps: 10, completed: false },
        { setNumber: 3, weight: 80, reps: 8, completed: false }
      ]
    },
    {
      id: 'e2',
      name: 'Incline Dumbbell Flyes',
      completed: false,
      sets: [
        { setNumber: 1, weight: 24, reps: 12, completed: false },
        { setNumber: 2, weight: 24, reps: 10, completed: false },
        { setNumber: 3, weight: 24, reps: 10, completed: false }
      ]
    },
    {
      id: 'e3',
      name: 'Tricep Rope Pushdowns',
      completed: false,
      sets: [
        { setNumber: 1, weight: 32, reps: 15, completed: false },
        { setNumber: 2, weight: 32, reps: 12, completed: false },
        { setNumber: 3, weight: 36, reps: 10, completed: false }
      ]
    }
  ]
};

export const initialArticles: NewsArticle[] = [
  {
    id: 'a1',
    title: 'Quantum Computing Breakthrough: The Next Frontier of Digital Encryption',
    summary: 'Researchers demonstrate a massive qubit fault-tolerance milestone that changes the security dynamics of military-grade cryptography worldwide.',
    category: 'Tech',
    readTime: '5 min read',
    source: 'SciTech Daily',
    timeAgo: '2h ago',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBB9C0cTNjN4Q_AingAf4ZzY-VA3HJO0e9YumKcNs2qgqjnwa94dXEiI2Et5SbfNgMGkO3g4L3Au7sN60mZgJtZIKtNutpHD3thLQ6AM_8RGoX3PY6umctA9OQxRSS00hnKFD4q_q0QAMF8rzTMPIhziqzNJs9l9ZLKFhcS5h_Yg7jRVsNMpHqkkwVaKNxmDG2m1OBGlHMKPnClDARgkPLwVFIJAaMUBYrVUqzOzP51C6Lutm0_m0Rwk4qiLBFNBDGuWXkqHvnyW0ls',
    featured: true,
    content: `A research team backed by industrial superpowers has published a landmark achievement in the realm of physical qubits. By deploying an advanced topologically-protected architecture within cryogenic systems, the researchers maintained fault tolerance over a critical sequence of mapping protocols. 

This quantum computing breakthrough signals a profound tectonic shift for public-key encryption standards. Existing RSA frameworks could become vulnerable in timescales far shorter than initially modeled by researchers. Government and secure aerospace groups are already accelerating post-quantum system migrations.

Security leads indicate this milestone cements neural quantum mapping as a viable core process. The discovery could soon streamline materials modeling and molecular simulation, leading to new pharmaceutical properties in rekord time.`
  },
  {
    id: 'a2',
    title: 'Cybersecurity in the Age of AI',
    summary: 'As autonomic generative agents automate zero-day exploits, red-teaming gets a powerful boost from dynamic defense grids.',
    category: 'Tech',
    readTime: '4 min read',
    source: 'Tech Insider',
    timeAgo: '4h ago',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDcIXZmhuf6H7tne193eC_7elxp0yZbL9iVn8UXppkqHDpSu1r0TID8Kr_19govM-81togQiLyjrHFDuIH4j3ga-1mqOx1NaauDTpApRYKogBoE8C3LbUnNavwz8_N2WeZWXWFU3do3uNcmMhP4q9RQx-bJOWSBEddV-tbnHKOHbHe72z4Q7-k_xndjWbYvCnRe4s0Kk1YrTNvLRfwrELd8eI1WHaArfKpnLM9gEFDgmW_Qjq5_k-vML8LE9CWWSaQCQDXCr4cjSyU',
    featured: false,
    content: `Artificial Intelligence is accelerating cyber warfare into a continuous, real-time duel of algorithms. Threat actors are launching polymorphic malware lines that adapt their binaries on the fly to evade static heuristic rules of traditional endpoint defenses.

Defenders are retaliating with generative containment zones and context-anchored audit loops, which predict attack vectors before code manifests. The upcoming security summit expects to ratify standard protocols for non-destructive threat modeling driven by defensive intelligence layers.`
  },
  {
    id: 'a3',
    title: 'New Longevity Studies Show Promise',
    summary: 'Clinical cellular rejuvenation trials reveal a 12% improvement in mitochondrial elasticity and baseline health indices.',
    category: 'Health',
    readTime: '6 min read',
    source: 'Health Journal',
    timeAgo: 'Yesterday',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCz9iHV_ZK5KMFTLWuhrLNyrPcjKsQT2tQXCiGYceNsVDZcDm7ZyWNsjCLBEoY7Cc351HHRTZi5YxxefccWTdn9TdJLiy9vViZ1Nq1h52Ksn7clZASKN4ei5kzWM0KK-16iv6N0do2NniiH-sN8-FHnlyLNybvACorlT-vBDqXze3IctrCzRWKYnQbK2U_VjuYD9hBta5K7CYsKyEXXxScF4XmToU70jaka7Ul4CA5QBz4g_hkWzjFsyGKt_7nJCI24E1JCF5hx1WWf',
    featured: false,
    content: `The quest to expand human healthspan has advanced with newly published trial details. Over a twenty-four month testing loop, subjects undergoing cellular reset sessions showed persistent increases in active cardiovascular adaptation.

Rather than attempting to stop chronological aging directly, clinical methodologies emphasize clearing out senescent cells and restoring biochemical pathway balance. Nutritional optimization and precise sleep rhythm adjustments have been shown to double the clinical efficacy of this approach structure.`
  },
  {
    id: 'a4',
    title: 'Mars Colony: The First 100 Days',
    summary: 'Life support feedback, crop cultivation yields, and habitat expansion achievements from the historical red planet settlement.',
    category: 'Science',
    readTime: '8 min read',
    source: 'NASA News',
    timeAgo: '2 days ago',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwsHCpYkFpUm3Pmj8r_C4I6S0EC4TR3dRJ4d7bGq4cxGUyJROGt01CpK71sErRbPadQXpaHBTdmYg80VaeH3sj5prarhOeg6fmZ8VMbcbXulZeHF3fzveMqoBhZ3PrwiRNhLdAgSFc1bKmQDUmc6kNIEj5KQ8Mf0I0HttddKYDqWxR7BUaMXymR3TWaeBFXCYatDePc62xaFS4pGv7DPfx4guLEa2rtX9rRPn4XqvlltHB2fZxEHxCHlP167sOtq5L3U0NiUVtkpuq',
    featured: false,
    content: `The Martian pioneering crew has officially crossed the three-month mark. Reports indicate high efficiency inside the hydroponic chambers, with modified leafy greens yielding sufficient mineral supply. Space-grade closed-loop waste reclaiming systems operated at 98.4% hydration recovery, exceeding critical mission specs.`
  },
  {
    id: 'a5',
    title: 'Market Volatility Hits Record Highs as Investors Shift to Tech Bonds',
    summary: 'Macroeconomic shifts trigger sudden portfolio rebalancing as yields spike across computational sovereign futures.',
    category: 'Business',
    readTime: '3 min read',
    source: 'Wall St. Journal',
    timeAgo: '45m ago',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAS8YBk1ZBkVaxFMnN-OppwnfFqOrTivVSMzXro2bN9NiWRP1emFV_DK0YUph8hr70VAQPw_gHcj7bKtRZqf-ox4k7HA1dkiDg_ZqRjK_edXgOdYl-K_6CEmhJsLVPOjDpL9SX6e2FSnUaDuqrF79X6zcewNcRkhamuEYkg2xSz5KLjH4gnpAS2unDkmXa0YBQU5NZxW01BnvYSycpfYqML93TvYE5xpBp81b4Iop9KtU3vdHKJClo1r5SqJpe0fxwd-4iN1bUx6z4-',
    featured: false,
    content: `Global trading exchanges logged heavy liquidations in classic index contracts, as funding moved swiftly towards compute-underwritten debt security bonds. Analysts note that cloud infrastructure yields are increasingly viewed as a modern hedge against structural currency depreciation.`
  },
  {
    id: 'a6',
    title: 'How General-Purpose Robotics is Redefining Daily Home Life',
    summary: 'Multi-modal locomotion systems enter domestic markets, solving domestic chore sequences with soft kinematics.',
    category: 'Tech',
    readTime: '4 min read',
    source: 'Future Pulse',
    timeAgo: '1h ago',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUx9jjvv-_8SltXrqWCqEeDkq7aRmc3GPXXAYIhQUhryZN3Zx6e_7mQpm47w4ggv2K0q1bbuPAmUIMpcEwv6KnZSX2ZguQWJ3KALulgDrpzneBbiBZlJ7jINpmVrxKN9YlnHxprOkRYURFCqjcCvimEeBuF6kzkAuyqlDGJOYj7tmZUDKKjVLU1yY8nQnAJu9TwpmHbU_mOnZ0r-ZRbddNqe2OrqG4SBOgXnaWNUCMzv3CYpDtA3NA3qIWQrjtKrKnXsbpsrxA6dxH',
    featured: false,
    content: `The latest household assistant systems rely on end-to-end motor neural loops. Trained inside virtual environments, these robotic assistants perform dynamic cleanup tasks and sensitive physical tasks safely around human family members.`
  },
  {
    id: 'a7',
    title: 'Renewable Energy Targets Reached Early in Northern Hemisphere',
    summary: 'Offshore deepwater wind turbines and high-density perosvkite solar grids supply 62% of seasonal baseline grid capacity.',
    category: 'Science',
    readTime: '5 min read',
    source: 'Green Horizon',
    timeAgo: '3h ago',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASf6pstoYiHgldbX1lC6Opg6g4Cz4_umBSVzyTy_VC-mx5xRMK0_Koepy4jrtKB5wpx-vdvzKWkDZxlt_--hsyKJ6xzJ3Xaxc8asMk1tsFpRy0pZErwYKplgTH0yPGfu8qcJLPdUkpAr7KTYSggmTSkZY1CIJEeAFjMNp8pbJjJfoRZa9fxkiUrYPIvISyGWgrxLkEkzjlTGQydytgSHoVGEpcCsFBSRUWFkJQSB0sxacL64i2aTjwlbATzoKyDsg4VGVpg0WPHLUm',
    featured: false,
    content: `Interconnected power storage networks have successfully mitigated grid frequency drops during low-generation waves, demonstrating that a hundred percent variable renewability is an actual engineering reality rather than an abstract milestone.`
  }
];

export const initialSettings: AppSettings = {
  darkMode: true,
  openaiKey: 'sk-proj-49g8xN90vldkfj83jdf983dfk',
  dailyRhythm: {
    wakeUp: '06:30',
    bedtime: '22:45'
  },
  trainingIntensity: 'Adaptive'
};
