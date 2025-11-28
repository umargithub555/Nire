
// export const enum GradeLevel {
//   PRE_PRIMARY = 'Pre-Primary',
//   PRIMARY = 'Primary (1-5)'
// }

// export const enum Subject {
//   ENGLISH = 'English',
//   MATHS = 'Maths',
//   PHONICS = 'Phonics',
//   URDU = 'Urdu',
//   SCIENCE = 'Science',
//   SOCIAL_STUDIES = 'Social Studies',
//   ISLAMIAT = 'Islamiat',
//   IT = 'Information Technology'
// }

// export const enum BookSeries {
//   TEXTBOOK = 'Text Book',
//   WORKBOOK = 'Workbook',
//   COPY_SERIES = 'Copy Series',
//   MAGIC_SERIES = 'Magic Series',
//   MAZE_SERIES = 'Maze Series',
//   JUGNOO_SERIES = 'Jugnoo Series',
//   GENERAL = 'General'
// }

// export interface Book {
//   id: string;
//   title: string;
//   author: string;
//   price: number;
//   discountPrice?: number;
//   image: string;
//   gradeLevel: GradeLevel;
//   subject: Subject;
//   series: BookSeries;
//   inStock: boolean;
//   isNewArrival?: boolean;
//   description: string;
// }

// export interface TeamMember {
//   id: string;
//   name: string;
//   role: string;
//   bio: string;
//   image: string;
// }

// export interface Announcement {
//   id: string;
//   title: string;
//   subtitle: string;
//   image: string;
//   ctaText: string;
//   ctaLink: string;
// }

// export interface FilterState {
//   grades: GradeLevel[];
//   subjects: Subject[];
//   series: BookSeries[];
//   minPrice: number;
//   maxPrice: number;
//   inStockOnly: boolean;
//   searchQuery: string;
// }

// export interface ProgramModule {
//   id: string;
//   title: string;
//   points: string[];
//   description: string; // Detailed content for the modal
//   iconName?: string; // For visual enhancement
// }










// // Define the GradeLevel options as a constant object for runtime access
// export const GradeLevels = {
//   PRE_PRIMARY: 'Pre-Primary',
//   PRIMARY: 'Primary (1-5)',
// } as const;
// // Define the type by extracting the values from the constant object
// export type GradeLevel = typeof GradeLevels[keyof typeof GradeLevels];

// // Define the Subject options as a constant object
// export const Subjects = {
//   ENGLISH: 'English',
//   MATHS: 'Maths',
//   PHONICS: 'Phonics',
//   URDU: 'Urdu',
//   SCIENCE: 'Science',
//   SOCIAL_STUDIES: 'Social Studies',
//   ISLAMIAT: 'Islamiat',
//   IT: 'Information Technology',
// } as const;
// // Define the type by extracting the values from the constant object
// export type Subject = typeof Subjects[keyof typeof Subjects];

// // Define the BookSeries options as a constant object
// export const BookSeriesOptions = {
//   TEXTBOOK: 'Text Book',
//   WORKBOOK: 'Workbook',
//   COPY_SERIES: 'Copy Series',
//   MAGIC_SERIES: 'Magic Series',
//   MAZE_SERIES: 'Maze Series',
//   JUGNOO_SERIES: 'Jugnoo Series',
//   GENERAL: 'General',
// } as const;
// // Define the type by extracting the values from the constant object
// export type BookSeries = typeof BookSeriesOptions[keyof typeof BookSeriesOptions];

// // --- Existing Interfaces (No change needed here as they use the new types) ---

// export interface Book {
//   id: string;
//   title: string;
//   author: string;
//   price: number;
//   discountPrice?: number;
//   image: string;
//   gradeLevel: GradeLevel; // Uses the new type
//   subject: Subject;       // Uses the new type
//   series: BookSeries;     // Uses the new type
//   inStock: boolean;
//   isNewArrival?: boolean;
//   description: string;
// }

// export interface TeamMember {
//   id: string;
//   name: string;
//   role: string;
//   bio: string;
//   image: string;
// }

// export interface Announcement {
//   id: string;
//   title: string;
//   subtitle: string;
//   image: string;
//   ctaText: string;
//   ctaLink: string;
// }

// export interface FilterState {
//   grades: GradeLevel[];
//   subjects: Subject[];
//   series: BookSeries[];
//   minPrice: number;
//   maxPrice: number;
//   inStockOnly: boolean;
//   searchQuery: string;
// }

// export interface ProgramModule {
//   id: string;
//   title: string;
//   points: string[];
//   description: string; // Detailed content for the modal
//   iconName?: string; // For visual enhancement
// }




// Define the GradeLevel options as a constant object for runtime access
export const GradeLevels = {
  PRE_PRIMARY: 'Pre-Primary',
  PRIMARY: 'Primary (1-5)',
} as const;
// Define the type by extracting the values from the constant object
export type GradeLevel = typeof GradeLevels[keyof typeof GradeLevels];

// Define the Subject options as a constant object
export const Subjects = {
  ENGLISH: 'English',
  MATHS: 'Maths',
  PHONICS: 'Phonics',
  URDU: 'Urdu',
  SCIENCE: 'Science',
  SOCIAL_STUDIES: 'Social Studies',
  ISLAMIAT: 'Islamiat',
  IT: 'Information Technology',
} as const;
// Define the type by extracting the values from the constant object
export type Subject = typeof Subjects[keyof typeof Subjects];

// Define the BookSeries options as a constant object
// Renamed from BookSeriesOptions to BookSeriesValues for clarity in components
export const BookSeriesOptions = {
  TEXTBOOK: 'Text Book',
  WORKBOOK: 'Workbook',
  COPY_SERIES: 'Copy Series',
  MAGIC_SERIES: 'Magic Series',
  MAZE_SERIES: 'Maze Series',
  JUGNOO_SERIES: 'Jugnoo Series',
  GENERAL: 'General',
} as const;
// Define the type by extracting the values from the constant object
export type BookSeries = typeof BookSeriesOptions[keyof typeof BookSeriesOptions];

// --- Existing Interfaces (No change needed here as they use the new types) ---

export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  discountPrice?: number;
  image: string;
  gradeLevel: GradeLevel; // Uses the new type
  subject: Subject;       // Uses the new type
  series: BookSeries;     // Uses the new type
  inStock: boolean;
  isNewArrival?: boolean;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Announcement {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
  ctaLink: string;
}

export interface FilterState {
  grades: GradeLevel[];
  subjects: Subject[];
  series: BookSeries[];
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  searchQuery: string;
}

export interface ProgramModule {
  id: string;
  title: string;
  points: string[];
  description: string; // Detailed content for the modal
  iconName?: string; // For visual enhancement
}