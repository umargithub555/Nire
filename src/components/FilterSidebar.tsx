// import React from 'react';
// import { BookSeries, FilterState, GradeLevel, Subject } from '../types';
// import { Button } from './Button';
// import { Filter, RefreshCw } from 'lucide-react';

// interface FilterSidebarProps {
//   filters: FilterState;
//   setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
//   onReset: () => void;
// }

// export const FilterSidebar: React.FC<FilterSidebarProps> = ({ filters, setFilters, onReset }) => {
  
//   const toggleFilter = <T extends string>(
//     current: T[],
//     value: T,
//     key: keyof Pick<FilterState, 'grades' | 'subjects' | 'series'>
//   ) => {
//     const newArray = current.includes(value)
//       ? current.filter((item) => item !== value)
//       : [...current, value];
//     setFilters((prev) => ({ ...prev, [key]: newArray }));
//   };

//   return (
//     <div className="space-y-8">
//       <div className="flex items-center justify-between mb-4">
//         <h3 className="text-lg font-semibold flex items-center gap-2">
//           <Filter className="w-5 h-5 text-brand-600" />
//           Filters
//         </h3>
//         <button 
//             onClick={onReset}
//             className="text-sm text-gray-500 hover:text-brand-600 flex items-center gap-1"
//         >
//             <RefreshCw className="w-3 h-3" /> Reset
//         </button>
//       </div>

//       {/* Price Range */}
//       <div>
//         <h4 className="font-medium text-gray-900 mb-3">Price Range</h4>
//         <div className="flex gap-2 items-center">
//           <input
//             type="number"
//             min="0"
//             value={filters.minPrice}
//             onChange={(e) => setFilters(prev => ({ ...prev, minPrice: Number(e.target.value) }))}
//             className="w-24 px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-brand-500 focus:border-brand-500"
//             placeholder="Min"
//           />
//           <span className="text-gray-400">-</span>
//           <input
//             type="number"
//             min="0"
//             value={filters.maxPrice}
//             onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
//             className="w-24 px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-brand-500 focus:border-brand-500"
//             placeholder="Max"
//           />
//         </div>
//       </div>

//       {/* Stock Status */}
//       <div>
//          <label className="flex items-center space-x-3 cursor-pointer group">
//             <input 
//                 type="checkbox" 
//                 checked={filters.inStockOnly}
//                 onChange={(e) => setFilters(prev => ({ ...prev, inStockOnly: e.target.checked }))}
//                 className="h-5 w-5 text-brand-600 focus:ring-brand-500 border-gray-300 rounded cursor-pointer"
//             />
//             <span className="text-gray-700 group-hover:text-gray-900">In Stock Only</span>
//          </label>
//       </div>

//       {/* Grade Levels */}
//       <div>
//         <h4 className="font-medium text-gray-900 mb-3">Grade Level</h4>
//         <div className="space-y-2">
//           {Object.values(GradeLevel).map((grade) => (
//             <label key={grade} className="flex items-center space-x-3 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={filters.grades.includes(grade)}
//                 onChange={() => toggleFilter(filters.grades, grade, 'grades')}
//                 className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-gray-300 rounded"
//               />
//               <span className="text-sm text-gray-600">{grade}</span>
//             </label>
//           ))}
//         </div>
//       </div>

//       {/* Subjects */}
//       <div>
//         <h4 className="font-medium text-gray-900 mb-3">Subject</h4>
//         <div className="space-y-2">
//           {Object.values(Subject).map((subject) => (
//             <label key={subject} className="flex items-center space-x-3 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={filters.subjects.includes(subject)}
//                 onChange={() => toggleFilter(filters.subjects, subject, 'subjects')}
//                 className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-gray-300 rounded"
//               />
//               <span className="text-sm text-gray-600">{subject}</span>
//             </label>
//           ))}
//         </div>
//       </div>

//       {/* Book Series */}
//       <div>
//         <h4 className="font-medium text-gray-900 mb-3">Book Series</h4>
//         <div className="space-y-2">
//           {Object.values(BookSeries).map((series) => (
//             <label key={series} className="flex items-center space-x-3 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={filters.series.includes(series)}
//                 onChange={() => toggleFilter(filters.series, series, 'series')}
//                 className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-gray-300 rounded"
//               />
//               <span className="text-sm text-gray-600">{series}</span>
//             </label>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };


// import React from 'react';
// import { 
//   // Import types using 'type'
//   type FilterState, 
  
//   // Import constant objects (runtime values)
//   BookSeriesOptions, 
//   GradeLevels, 
//   Subjects 
// } from '../types';
// import { Button } from './Button'; // Assuming Button component is correctly imported and used if needed (though not used in the final JSX provided)
// import { Filter, RefreshCw } from 'lucide-react';

// interface FilterSidebarProps {
//   filters: FilterState;
//   setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
//   onReset: () => void;
// }

// export const FilterSidebar: React.FC<FilterSidebarProps> = ({ filters, setFilters, onReset }) => {
  
//   // Updated the generic constraint T to ensure it refers to the type of value expected in the arrays
//   const toggleFilter = <T extends string>(
//     current: T[],
//     value: T,
//     // Using the original enum names for the key to match the FilterState interface property names
//     key: keyof Pick<FilterState, 'grades' | 'subjects' | 'series'>
//   ) => {
//     const newArray = current.includes(value)
//       ? current.filter((item) => item !== value)
//       : [...current, value];
//     setFilters((prev) => ({ ...prev, [key]: newArray }));
//   };

//   return (
//     <div className="space-y-8">
//       <div className="flex items-center justify-between mb-4">
//         <h3 className="text-lg font-semibold flex items-center gap-2">
//           <Filter className="w-5 h-5 text-brand-600" />
//           Filters
//         </h3>
//         <button 
//           onClick={onReset}
//           className="text-sm text-gray-500 hover:text-brand-600 flex items-center gap-1"
//         >
//           <RefreshCw className="w-3 h-3" /> Reset
//         </button>
//       </div>

//       {/* Price Range */}
//       <div>
//         <h4 className="font-medium text-gray-900 mb-3">Price Range</h4>
//         <div className="flex gap-2 items-center">
//           <input
//             type="number"
//             min="0"
//             value={filters.minPrice}
//             onChange={(e) => setFilters(prev => ({ ...prev, minPrice: Number(e.target.value) }))}
//             className="w-24 px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-brand-500 focus:border-brand-500"
//             placeholder="Min"
//           />
//           <span className="text-gray-400">-</span>
//           <input
//             type="number"
//             min="0"
//             value={filters.maxPrice}
//             onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
//             className="w-24 px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-brand-500 focus:border-brand-500"
//             placeholder="Max"
//           />
//         </div>
//       </div>

//       {/* Stock Status */}
//       <div>
//           <label className="flex items-center space-x-3 cursor-pointer group">
//             <input 
//               type="checkbox" 
//               checked={filters.inStockOnly}
//               onChange={(e) => setFilters(prev => ({ ...prev, inStockOnly: e.target.checked }))}
//               className="h-5 w-5 text-brand-600 focus:ring-brand-500 border-gray-300 rounded cursor-pointer"
//             />
//             <span className="text-gray-700 group-hover:text-gray-900">In Stock Only</span>
//           </label>
//       </div>

//       {/* Grade Levels - UPDATED to use GradeLevels constant */}
//       <div>
//         <h4 className="font-medium text-gray-900 mb-3">Grade Level</h4>
//         <div className="space-y-2">
//           {Object.values(GradeLevels).map((grade) => (
//             <label key={grade} className="flex items-center space-x-3 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={filters.grades.includes(grade)}
//                 onChange={() => toggleFilter(filters.grades, grade, 'grades')}
//                 className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-gray-300 rounded"
//               />
//               <span className="text-sm text-gray-600">{grade}</span>
//             </label>
//           ))}
//         </div>
//       </div>

//       {/* Subjects - UPDATED to use Subjects constant */}
//       <div>
//         <h4 className="font-medium text-gray-900 mb-3">Subject</h4>
//         <div className="space-y-2">
//           {Object.values(Subjects).map((subject) => (
//             <label key={subject} className="flex items-center space-x-3 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={filters.subjects.includes(subject)}
//                 onChange={() => toggleFilter(filters.subjects, subject, 'subjects')}
//                 className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-gray-300 rounded"
//               />
//               <span className="text-sm text-gray-600">{subject}</span>
//             </label>
//           ))}
//         </div>
//       </div>

//       {/* Book Series - UPDATED to use BookSeriesOptions constant */}
//       <div>
//         <h4 className="font-medium text-gray-900 mb-3">Book Series</h4>
//         <div className="space-y-2">
//           {Object.values(BookSeriesOptions).map((series) => (
//             <label key={series} className="flex items-center space-x-3 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={filters.series.includes(series)}
//                 onChange={() => toggleFilter(filters.series, series, 'series')}
//                 className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-gray-300 rounded"
//               />
//               <span className="text-sm text-gray-600">{series}</span>
//             </label>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };


import React from 'react';
// Changed import: Swapped 'type Subject' for runtime object 'Subjects'
// Swapped 'type BookSeries' for runtime object 'BookSeriesValues'
// Kept 'GradeLevels' and other types as needed
import { 
    type BookSeries, 
    type FilterState, 
    GradeLevels, 
    Subjects, 
    BookSeriesOptions as BookSeriesValues,
    type GradeLevel,
    type Subject
} from '../types';
// Assuming './Button' is the correct path for Button.
// import { Button } from './Button'; 
import { Filter, RefreshCw } from 'lucide-react';

interface FilterSidebarProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  onReset: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({ filters, setFilters, onReset }) => {
  
  // Explicitly typing T as a union of the possible string values
  const toggleFilter = <T extends GradeLevel | Subject | BookSeries>(
    current: T[],
    value: T,
    key: keyof Pick<FilterState, 'grades' | 'subjects' | 'series'>
  ) => {
    const newArray = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    setFilters((prev) => ({ ...prev, [key]: newArray as any })); // Type assertion for simplicity with dynamic key
  };

  return (
    <div className="space-y-8 text-gray-900 dark:text-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2 text-gray-900 dark:text-white">
          <Filter className="w-5 h-5 text-brand-600 dark:text-brand-400" />
          Filters
        </h3>
        <button 
            onClick={onReset}
            className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 flex items-center gap-1"
        >
            <RefreshCw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">Price Range</h4>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            min="0"
            value={filters.minPrice}
            onChange={(e) => setFilters(prev => ({ ...prev, minPrice: Number(e.target.value) }))}
            className="w-24 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm focus:ring-brand-500 focus:border-brand-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            placeholder="Min"
          />
          <span className="text-gray-400">-</span>
          <input
            type="number"
            min="0"
            value={filters.maxPrice}
            onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
            className="w-24 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm focus:ring-brand-500 focus:border-brand-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            placeholder="Max"
          />
        </div>
      </div>

      {/* Stock Status */}
      <div>
         <label className="flex items-center space-x-3 cursor-pointer group">
            <input 
                type="checkbox" 
                checked={filters.inStockOnly}
                onChange={(e) => setFilters(prev => ({ ...prev, inStockOnly: e.target.checked }))}
                className="h-5 w-5 text-brand-600 focus:ring-brand-500 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded cursor-pointer"
            />
            <span className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">In Stock Only</span>
         </label>
      </div>

      {/* Grade Levels */}
      <div>
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">Grade Level</h4>
        <div className="space-y-2">
          {/* FIXED: Use the runtime object GradeLevels */}
          {Object.values(GradeLevels).map((grade) => (
            <label key={grade} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.grades.includes(grade)}
                onChange={() => toggleFilter(filters.grades, grade, 'grades')}
                className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded"
              />
              <span className="text-sm text-gray-600 dark:text-gray-300">{grade}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Subjects */}
      <div>
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">Subject</h4>
        <div className="space-y-2">
          {/* FIXED: Use the runtime object Subjects */}
          {Object.values(Subjects).map((subject) => (
            <label key={subject} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.subjects.includes(subject)}
                onChange={() => toggleFilter(filters.subjects, subject, 'subjects')}
                className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded"
              />
              <span className="text-sm text-gray-600 dark:text-gray-300">{subject}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Book Series */}
      <div>
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">Book Series</h4>
        <div className="space-y-2">
          {/* FIXED: Use the runtime object BookSeriesValues */}
          {Object.values(BookSeriesValues).map((series) => (
            <label key={series} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.series.includes(series)}
                onChange={() => toggleFilter(filters.series, series, 'series')}
                className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded"
              />
              <span className="text-sm text-gray-600 dark:text-gray-300">{series}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};