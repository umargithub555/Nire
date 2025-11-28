
// import { Book, BookSeries, GradeLevel, Subject, TeamMember, Announcement, ProgramModule } from './types';

// export const TEAM_MEMBERS: TeamMember[] = [
//   {
//     id: '1',
//     name: 'Dr. Ayesha Khan',
//     role: 'Co-Founder & CEO',
//     bio: 'With over 20 years in early childhood education, Dr. Khan spearheads our curriculum development, ensuring every book adheres to international pedagogical standards.',
//     image: 'https://picsum.photos/400/400?random=10'
//   },
//   {
//     id: '2',
//     name: 'Mr. Robert Thorne',
//     role: 'Co-Founder & Operations Director',
//     bio: 'A logistics expert with a passion for literacy. Robert ensures that our distribution network reaches every corner of the region efficiently and reliably.',
//     image: 'https://picsum.photos/400/400?random=11'
//   },
//   {
//     id: '3',
//     name: 'Ms. Fatima Ali',
//     role: 'Head of Creative Design',
//     bio: 'The visionary behind our engaging visuals. Fatima believes that children learn best when the material is visually stimulating and culturally relevant.',
//     image: 'https://picsum.photos/400/400?random=12'
//   }
// ];

// export const ANNOUNCEMENTS: Announcement[] = [
//   {
//     id: '1',
//     title: 'New Academic Session 2025',
//     subtitle: 'Pre-orders are now open for the updated Jugnoo Series.',
//     image: 'https://picsum.photos/1920/600?random=1',
//     ctaText: 'Shop Now',
//     ctaLink: '/catalog'
//   },
//   {
//     id: '2',
//     title: 'Science Fair Winners',
//     subtitle: 'Celebrating young minds using our Maze Science Kits.',
//     image: 'https://picsum.photos/1920/600?random=2',
//     ctaText: 'Read More',
//     ctaLink: '/about'
//   },
//   {
//     id: '3',
//     title: 'Educator Workshops',
//     subtitle: 'Join our free webinar on modern phonics teaching methods.',
//     image: 'https://picsum.photos/1920/600?random=3',
//     ctaText: 'Register',
//     ctaLink: '/ssp'
//   }
// ];

// export const MOCK_BOOKS: Book[] = [
//   {
//     id: '1',
//     title: 'Jugnoo Urdu Qaida',
//     author: 'EduPublish Team',
//     price: 450,
//     image: 'https://picsum.photos/300/450?random=20',
//     gradeLevel: GradeLevel.PRE_PRIMARY,
//     subject: Subject.URDU,
//     series: BookSeries.JUGNOO_SERIES,
//     inStock: true,
//     isNewArrival: true,
//     description: 'A colorful and engaging introduction to Urdu alphabets for toddlers.'
//   },
//   {
//     id: '2',
//     title: 'Maze Mathematics 1',
//     author: 'Sarah Jenkins',
//     price: 850,
//     discountPrice: 750,
//     image: 'https://picsum.photos/300/450?random=21',
//     gradeLevel: GradeLevel.PRIMARY,
//     subject: Subject.MATHS,
//     series: BookSeries.MAZE_SERIES,
//     inStock: true,
//     description: 'Fundamental arithmetic concepts presented through puzzle-based learning.'
//   },
//   {
//     id: '3',
//     title: 'Phonics Fun: Workbook A',
//     author: 'Dr. A. Khan',
//     price: 300,
//     image: 'https://picsum.photos/300/450?random=22',
//     gradeLevel: GradeLevel.PRE_PRIMARY,
//     subject: Subject.PHONICS,
//     series: BookSeries.WORKBOOK,
//     inStock: true,
//     description: 'Hands-on tracing and sound recognition exercises.'
//   },
//   {
//     id: '4',
//     title: 'Exploring Science 4',
//     author: 'James Wilson',
//     price: 1200,
//     image: 'https://picsum.photos/300/450?random=23',
//     gradeLevel: GradeLevel.PRIMARY,
//     subject: Subject.SCIENCE,
//     series: BookSeries.TEXTBOOK,
//     inStock: false,
//     description: 'Comprehensive 4th grade science textbook covering biology and physics basics.'
//   },
//   {
//     id: '5',
//     title: 'Social Studies: My World',
//     author: 'Fatima Ali',
//     price: 600,
//     image: 'https://picsum.photos/300/450?random=24',
//     gradeLevel: GradeLevel.PRIMARY,
//     subject: Subject.SOCIAL_STUDIES,
//     series: BookSeries.TEXTBOOK,
//     inStock: true,
//     description: 'Understanding community, culture, and geography for Grade 2.'
//   },
//   {
//     id: '6',
//     title: 'Magic Series: English Reader',
//     author: 'EduPublish Team',
//     price: 550,
//     image: 'https://picsum.photos/300/450?random=25',
//     gradeLevel: GradeLevel.PRE_PRIMARY,
//     subject: Subject.ENGLISH,
//     series: BookSeries.MAGIC_SERIES,
//     inStock: true,
//     isNewArrival: true,
//     description: 'Interactive stories that bring English vocabulary to life.'
//   },
//   {
//     id: '7',
//     title: 'Islamiat Fundamentals 3',
//     author: 'Sheikh Ahmed',
//     price: 400,
//     image: 'https://picsum.photos/300/450?random=26',
//     gradeLevel: GradeLevel.PRIMARY,
//     subject: Subject.ISLAMIAT,
//     series: BookSeries.TEXTBOOK,
//     inStock: true,
//     description: 'Core Islamic values and history appropriate for 3rd graders.'
//   },
//   {
//     id: '8',
//     title: 'IT Skills for Juniors',
//     author: 'TechEd Solutions',
//     price: 950,
//     image: 'https://picsum.photos/300/450?random=27',
//     gradeLevel: GradeLevel.PRIMARY,
//     subject: Subject.IT,
//     series: BookSeries.TEXTBOOK,
//     inStock: true,
//     description: 'Introduction to computers, coding logic, and digital safety.'
//   },
//   {
//     id: '9',
//     title: 'Cursive Writing Copy',
//     author: 'EduPublish',
//     price: 150,
//     image: 'https://picsum.photos/300/450?random=28',
//     gradeLevel: GradeLevel.PRIMARY,
//     subject: Subject.ENGLISH,
//     series: BookSeries.COPY_SERIES,
//     inStock: true,
//     description: 'High-quality paper copy for practicing cursive handwriting.'
//   }
// ];

// export const SSP_MODULES: ProgramModule[] = [
//   {
//     id: 'ssp-1',
//     title: 'Orientation Workshop',
//     points: [
//       'Core areas of Education',
//       'Traditional VS Modern Education',
//       'Modern educational research & techniques'
//     ],
//     description: 'Our Orientation Workshop is a comprehensive session designed to align school leadership and staff with contemporary educational standards. We explore global best practices, analyze the shift from rote learning to conceptual understanding, and provide a roadmap for implementing modern pedagogical strategies in your institution.',
//     iconName: 'Users'
//   },
//   {
//     id: 'ssp-2',
//     title: 'Teachers Trainings',
//     points: [
//       'Modern teaching methods',
//       'Yearly planning',
//       'Lesson planning'
//     ],
//     description: 'Empower your faculty with the skills they need to excel. This module covers active learning strategies, classroom management, and detailed workshops on creating effective yearly and daily lesson plans that cater to diverse learning styles.',
//     iconName: 'GraduationCap'
//   },
//   {
//     id: 'ssp-3',
//     title: 'Teaching Guides',
//     points: [
//       'List of Competencies',
//       'Page by page description',
//       'Yearly, weekly and daily syllabus distribution'
//     ],
//     description: 'We provide exhaustive teaching guides that serve as a daily companion for educators. These guides breakdown every chapter with specific learning outcomes, activity suggestions, and a structured timeline to ensure the syllabus is covered effectively without rushing.',
//     iconName: 'BookOpen'
//   },
//   {
//     id: 'ssp-4',
//     title: 'Assessment System',
//     points: [
//       'Term wise Sample Assessment Papers',
//       'Variety of activities to check student’s performance'
//     ],
//     description: 'Move beyond standard testing with our holistic assessment framework. We provide templates for formative and summative assessments, rubrics for project-based learning, and tools to track student progress over time accurately.',
//     iconName: 'ClipboardCheck'
//   },
//   {
//     id: 'ssp-5',
//     title: 'Support Materials',
//     points: [
//       'School’s own profile',
//       'Downloads',
//       'Flash Cards'
//     ],
//     description: 'Enhance the learning environment with high-quality auxiliary materials. From customized school profiles to downloadable worksheets and engaging flashcards for early learners, we ensure you have all the tangible tools required for success.',
//     iconName: 'Layers'
//   },
//   {
//     id: 'ssp-6',
//     title: 'Consultancy Visits',
//     points: [
//       'School visits to ensure implementation',
//       'Principal’s feedback',
//       'Troubleshooting Teachers’ problems'
//     ],
//     description: 'Our relationship doesn’t end with delivery. Our experts conduct regular site visits to monitor curriculum implementation, offer on-the-spot coaching to teachers, and provide strategic feedback to school administration to resolve operational challenges.',
//     iconName: 'Briefcase'
//   }
// ];

// export const MMT_MODULES: ProgramModule[] = [
//   {
//     id: 'mmt-1',
//     title: 'Module 1 – Theory & Background',
//     points: [
//       'Biography of Dr. Maria Montessori',
//       'Characteristics of Normalized Child',
//       'Biography of Jean Piaget'
//     ],
//     description: 'Dive into the history and philosophy of the Montessori method. This module covers the life and work of Dr. Maria Montessori, the psychological foundations of the method, and the developmental theories of Jean Piaget that complement Montessori education.',
//     iconName: 'Book'
//   },
//   {
//     id: 'mmt-2',
//     title: 'Module 2 – Exercises of Practical Life',
//     points: [
//       'Elementary Exercises',
//       'Care of Person',
//       'Care of Environment'
//     ],
//     description: 'Practical Life exercises are the foundation of the Montessori method. Learn how to teach children independence through activities like pouring, buttoning, sweeping, and plant care, fostering coordination, concentration, and order.',
//     iconName: 'Hand'
//   },
//   {
//     id: 'mmt-3',
//     title: 'Module 3 – English Handwriting',
//     points: [
//       'Importance of Handwriting',
//       'Points to Remember',
//       'Letters (Grass, Sky, Roof)'
//     ],
//     description: 'Master the techniques of teaching handwriting. We focus on fine motor skill development, proper grip, and the "Grass, Sky, Root" concept for letter placement to ensure neat and legible writing from an early age.',
//     iconName: 'PenTool'
//   },
//   {
//     id: 'mmt-4',
//     title: 'Module 4 – English Phonics',
//     points: [
//       'Comparison of old and new methods',
//       'Three dimensions of letter',
//       'Concepts of sound'
//     ],
//     description: 'A comprehensive guide to synthetic phonics. Understand the shift from traditional rote memorization to sound-based reading. We cover phonemic awareness, blending, segmenting, and multi-sensory letter formation.',
//     iconName: 'Mic'
//   },
//   {
//     id: 'mmt-5',
//     title: 'Module 5 – Modern Classroom Setup',
//     points: [
//       'Importance of M.C. Setup',
//       'Sample of borders with: 1. Paint'
//     ],
//     description: 'Learn how to design a classroom that acts as the "third teacher." We discuss zoning, accessibility of materials, aesthetic considerations, and how to create low-cost, high-impact learning displays.',
//     iconName: 'Layout'
//   },
//   {
//     id: 'mmt-6',
//     title: 'Module 6 – All Skills Development',
//     points: [
//       'Child-centered Education',
//       'Skills & Materials',
//       'Components of Child Centered..'
//     ],
//     description: 'Integrating all developmental domains. This final module brings everything together, focusing on social-emotional learning, cognitive development, and physical skills through a truly child-centered approach.',
//     iconName: 'Star'
//   }
// ];


import { 
  type Book, 
  type TeamMember, 
  type Announcement, 
  type ProgramModule, 
  // Keep constant objects (runtime values) as regular imports
  GradeLevels, 
  Subjects, 
  BookSeriesOptions 
} from './types';


export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Dr. Ayesha Khan',
    role: 'Co-Founder & CEO',
    bio: 'With over 20 years in early childhood education, Dr. Khan spearheads our curriculum development, ensuring every book adheres to international pedagogical standards.',
    image: 'https://picsum.photos/400/400?random=10'
  },
  {
    id: '2',
    name: 'Mr. Robert Thorne',
    role: 'Co-Founder & Operations Director',
    bio: 'A logistics expert with a passion for literacy. Robert ensures that our distribution network reaches every corner of the region efficiently and reliably.',
    image: 'https://picsum.photos/400/400?random=11'
  },
  {
    id: '3',
    name: 'Ms. Fatima Ali',
    role: 'Head of Creative Design',
    bio: 'The visionary behind our engaging visuals. Fatima believes that children learn best when the material is visually stimulating and culturally relevant.',
    image: 'https://picsum.photos/400/400?random=12'
  }
];

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: '1',
    title: 'New Academic Session 2025',
    subtitle: 'Pre-orders are now open for the updated Jugnoo Series.',
    image: 'https://picsum.photos/1920/600?random=1',
    ctaText: 'Shop Now',
    ctaLink: '/catalog'
  },
  {
    id: '2',
    title: 'Science Fair Winners',
    subtitle: 'Celebrating young minds using our Maze Science Kits.',
    image: 'https://picsum.photos/1920/600?random=2',
    ctaText: 'Read More',
    ctaLink: '/about'
  },
  {
    id: '3',
    title: 'Educator Workshops',
    subtitle: 'Join our free webinar on modern phonics teaching methods.',
    image: 'https://picsum.photos/1920/600?random=3',
    ctaText: 'Register',
    ctaLink: '/ssp'
  }
];

export const MOCK_BOOKS: Book[] = [
  {
    id: '1',
    title: 'Jugnoo Urdu Qaida',
    author: 'EduPublish Team',
    price: 450,
    image: 'https://picsum.photos/300/450?random=20',
    // --- UPDATED USAGE ---
    gradeLevel: GradeLevels.PRE_PRIMARY, 
    subject: Subjects.URDU,
    series: BookSeriesOptions.JUGNOO_SERIES,
    // ---------------------
    inStock: true,
    isNewArrival: true,
    description: 'A colorful and engaging introduction to Urdu alphabets for toddlers.'
  },
  {
    id: '2',
    title: 'Maze Mathematics 1',
    author: 'Sarah Jenkins',
    price: 850,
    discountPrice: 750,
    image: 'https://picsum.photos/300/450?random=21',
    // --- UPDATED USAGE ---
    gradeLevel: GradeLevels.PRIMARY,
    subject: Subjects.MATHS,
    series: BookSeriesOptions.MAZE_SERIES,
    // ---------------------
    inStock: true,
    description: 'Fundamental arithmetic concepts presented through puzzle-based learning.'
  },
  {
    id: '3',
    title: 'Phonics Fun: Workbook A',
    author: 'Dr. A. Khan',
    price: 300,
    image: 'https://picsum.photos/300/450?random=22',
    // --- UPDATED USAGE ---
    gradeLevel: GradeLevels.PRE_PRIMARY,
    subject: Subjects.PHONICS,
    series: BookSeriesOptions.WORKBOOK,
    // ---------------------
    inStock: true,
    description: 'Hands-on tracing and sound recognition exercises.'
  },
  {
    id: '4',
    title: 'Exploring Science 4',
    author: 'James Wilson',
    price: 1200,
    image: 'https://picsum.photos/300/450?random=23',
    // --- UPDATED USAGE ---
    gradeLevel: GradeLevels.PRIMARY,
    subject: Subjects.SCIENCE,
    series: BookSeriesOptions.TEXTBOOK,
    // ---------------------
    inStock: false,
    description: 'Comprehensive 4th grade science textbook covering biology and physics basics.'
  },
  {
    id: '5',
    title: 'Social Studies: My World',
    author: 'Fatima Ali',
    price: 600,
    image: 'https://picsum.photos/300/450?random=24',
    // --- UPDATED USAGE ---
    gradeLevel: GradeLevels.PRIMARY,
    subject: Subjects.SOCIAL_STUDIES,
    series: BookSeriesOptions.TEXTBOOK,
    // ---------------------
    inStock: true,
    description: 'Understanding community, culture, and geography for Grade 2.'
  },
  {
    id: '6',
    title: 'Magic Series: English Reader',
    author: 'EduPublish Team',
    price: 550,
    image: 'https://picsum.photos/300/450?random=25',
    // --- UPDATED USAGE ---
    gradeLevel: GradeLevels.PRE_PRIMARY,
    subject: Subjects.ENGLISH,
    series: BookSeriesOptions.MAGIC_SERIES,
    // ---------------------
    inStock: true,
    isNewArrival: true,
    description: 'Interactive stories that bring English vocabulary to life.'
  },
  {
    id: '7',
    title: 'Islamiat Fundamentals 3',
    author: 'Sheikh Ahmed',
    price: 400,
    image: 'https://picsum.photos/300/450?random=26',
    // --- UPDATED USAGE ---
    gradeLevel: GradeLevels.PRIMARY,
    subject: Subjects.ISLAMIAT,
    series: BookSeriesOptions.TEXTBOOK,
    // ---------------------
    inStock: true,
    description: 'Core Islamic values and history appropriate for 3rd graders.'
  },
  {
    id: '8',
    title: 'IT Skills for Juniors',
    author: 'TechEd Solutions',
    price: 950,
    image: 'https://picsum.photos/300/450?random=27',
    // --- UPDATED USAGE ---
    gradeLevel: GradeLevels.PRIMARY,
    subject: Subjects.IT,
    series: BookSeriesOptions.TEXTBOOK,
    // ---------------------
    inStock: true,
    description: 'Introduction to computers, coding logic, and digital safety.'
  },
  {
    id: '9',
    title: 'Cursive Writing Copy',
    author: 'EduPublish',
    price: 150,
    image: 'https://picsum.photos/300/450?random=28',
    // --- UPDATED USAGE ---
    gradeLevel: GradeLevels.PRIMARY,
    subject: Subjects.ENGLISH,
    series: BookSeriesOptions.COPY_SERIES,
    // ---------------------
    inStock: true,
    description: 'High-quality paper copy for practicing cursive handwriting.'
  }
];

export const SSP_MODULES: ProgramModule[] = [
  {
    id: 'ssp-1',
    title: 'Orientation Workshop',
    points: [
      'Core areas of Education',
      'Traditional VS Modern Education',
      'Modern educational research & techniques'
    ],
    description: 'Our Orientation Workshop is a comprehensive session designed to align school leadership and staff with contemporary educational standards. We explore global best practices, analyze the shift from rote learning to conceptual understanding, and provide a roadmap for implementing modern pedagogical strategies in your institution.',
    iconName: 'Users'
  },
  {
    id: 'ssp-2',
    title: 'Teachers Trainings',
    points: [
      'Modern teaching methods',
      'Yearly planning',
      'Lesson planning'
    ],
    description: 'Empower your faculty with the skills they need to excel. This module covers active learning strategies, classroom management, and detailed workshops on creating effective yearly and daily lesson plans that cater to diverse learning styles.',
    iconName: 'GraduationCap'
  },
  {
    id: 'ssp-3',
    title: 'Teaching Guides',
    points: [
      'List of Competencies',
      'Page by page description',
      'Yearly, weekly and daily syllabus distribution'
    ],
    description: 'We provide exhaustive teaching guides that serve as a daily companion for educators. These guides breakdown every chapter with specific learning outcomes, activity suggestions, and a structured timeline to ensure the syllabus is covered effectively without rushing.',
    iconName: 'BookOpen'
  },
  {
    id: 'ssp-4',
    title: 'Assessment System',
    points: [
      'Term wise Sample Assessment Papers',
      'Variety of activities to check student’s performance'
    ],
    description: 'Move beyond standard testing with our holistic assessment framework. We provide templates for formative and summative assessments, rubrics for project-based learning, and tools to track student progress over time accurately.',
    iconName: 'ClipboardCheck'
  },
  {
    id: 'ssp-5',
    title: 'Support Materials',
    points: [
      'School’s own profile',
      'Downloads',
      'Flash Cards'
    ],
    description: 'Enhance the learning environment with high-quality auxiliary materials. From customized school profiles to downloadable worksheets and engaging flashcards for early learners, we ensure you have all the tangible tools required for success.',
    iconName: 'Layers'
  },
  {
    id: 'ssp-6',
    title: 'Consultancy Visits',
    points: [
      'School visits to ensure implementation',
      'Principal’s feedback',
      'Troubleshooting Teachers’ problems'
    ],
    description: 'Our relationship doesn’t end with delivery. Our experts conduct regular site visits to monitor curriculum implementation, offer on-the-spot coaching to teachers, and provide strategic feedback to school administration to resolve operational challenges.',
    iconName: 'Briefcase'
  }
];

export const MMT_MODULES: ProgramModule[] = [
  {
    id: 'mmt-1',
    title: 'Module 1 – Theory & Background',
    points: [
      'Biography of Dr. Maria Montessori',
      'Characteristics of Normalized Child',
      'Biography of Jean Piaget'
    ],
    description: 'Dive into the history and philosophy of the Montessori method. This module covers the life and work of Dr. Maria Montessori, the psychological foundations of the method, and the developmental theories of Jean Piaget that complement Montessori education.',
    iconName: 'Book'
  },
  {
    id: 'mmt-2',
    title: 'Module 2 – Exercises of Practical Life',
    points: [
      'Elementary Exercises',
      'Care of Person',
      'Care of Environment'
    ],
    description: 'Practical Life exercises are the foundation of the Montessori method. Learn how to teach children independence through activities like pouring, buttoning, sweeping, and plant care, fostering coordination, concentration, and order.',
    iconName: 'Hand'
  },
  {
    id: 'mmt-3',
    title: 'Module 3 – English Handwriting',
    points: [
      'Importance of Handwriting',
      'Points to Remember',
      'Letters (Grass, Sky, Roof)'
    ],
    description: 'Master the techniques of teaching handwriting. We focus on fine motor skill development, proper grip, and the "Grass, Sky, Root" concept for letter placement to ensure neat and legible writing from an early age.',
    iconName: 'PenTool'
  },
  {
    id: 'mmt-4',
    title: 'Module 4 – English Phonics',
    points: [
      'Comparison of old and new methods',
      'Three dimensions of letter',
      'Concepts of sound'
    ],
    description: 'A comprehensive guide to synthetic phonics. Understand the shift from traditional rote memorization to sound-based reading. We cover phonemic awareness, blending, segmenting, and multi-sensory letter formation.',
    iconName: 'Mic'
  },
  {
    id: 'mmt-5',
    title: 'Module 5 – Modern Classroom Setup',
    points: [
      'Importance of M.C. Setup',
      'Sample of borders with: 1. Paint'
    ],
    description: 'Learn how to design a classroom that acts as the "third teacher." We discuss zoning, accessibility of materials, aesthetic considerations, and how to create low-cost, high-impact learning displays.',
    iconName: 'Layout'
  },
  {
    id: 'mmt-6',
    title: 'Module 6 – All Skills Development',
    points: [
      'Child-centered Education',
      'Skills & Materials',
      'Components of Child Centered..'
    ],
    description: 'Integrating all developmental domains. This final module brings everything together, focusing on social-emotional learning, cognitive development, and physical skills through a truly child-centered approach.',
    iconName: 'Star'
  }
];