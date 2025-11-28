// import React, { useState, useMemo } from 'react';
// import { type FilterState } from '../types';
// import { MOCK_BOOKS } from '../constants';
// import { BookCard } from '../components/BookCard';
// import { FilterSidebar } from '../components/FilterSidebar';
// import { Search, SlidersHorizontal } from 'lucide-react';
// import { Button } from '../components/Button';

// export const Catalog: React.FC = () => {
//   const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  
//   const [filters, setFilters] = useState<FilterState>({
//     grades: [],
//     subjects: [],
//     series: [],
//     minPrice: 0,
//     maxPrice: 2000,
//     inStockOnly: false,
//     searchQuery: '',
//   });

//   const resetFilters = () => {
//     setFilters({
//       grades: [],
//       subjects: [],
//       series: [],
//       minPrice: 0,
//       maxPrice: 2000,
//       inStockOnly: false,
//       searchQuery: '',
//     });
//   };

//   const filteredBooks = useMemo(() => {
//     return MOCK_BOOKS.filter((book) => {
//       // Search Query
//       if (filters.searchQuery && !book.title.toLowerCase().includes(filters.searchQuery.toLowerCase())) {
//         return false;
//       }
//       // Grades
//       if (filters.grades.length > 0 && !filters.grades.includes(book.gradeLevel)) {
//         return false;
//       }
//       // Subjects
//       if (filters.subjects.length > 0 && !filters.subjects.includes(book.subject)) {
//         return false;
//       }
//       // Series
//       if (filters.series.length > 0 && !filters.series.includes(book.series)) {
//         return false;
//       }
//       // Price
//       const priceToCheck = book.discountPrice || book.price;
//       if (priceToCheck < filters.minPrice || priceToCheck > filters.maxPrice) {
//         return false;
//       }
//       // Stock
//       if (filters.inStockOnly && !book.inStock) {
//         return false;
//       }

//       return true;
//     });
//   }, [filters]);

//   return (
//     <div className="bg-gray-50 min-h-screen">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900">Book Catalog</h1>
//             <p className="text-gray-500 mt-1">Browse our extensive collection of curriculum resources.</p>
//           </div>
          
//           <div className="flex w-full md:w-auto gap-2">
//              <div className="relative flex-grow md:flex-grow-0 md:w-64">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <Search className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   type="text"
//                   className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
//                   placeholder="Search books..."
//                   value={filters.searchQuery}
//                   onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
//                 />
//              </div>
//              <Button 
//                 variant="outline" 
//                 className="md:hidden"
//                 onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
//              >
//                 <SlidersHorizontal className="w-5 h-5" />
//              </Button>
//           </div>
//         </div>

//         <div className="flex flex-col md:flex-row gap-8">
//           {/* Sidebar - Desktop */}
//           <aside className="hidden md:block w-64 flex-shrink-0 bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-fit sticky top-24">
//             <FilterSidebar filters={filters} setFilters={setFilters} onReset={resetFilters} />
//           </aside>

//           {/* Sidebar - Mobile */}
//           {isMobileFiltersOpen && (
//             <div className="md:hidden fixed inset-0 z-40 flex">
//               <div className="fixed inset-0 bg-black/25" onClick={() => setIsMobileFiltersOpen(false)}></div>
//               <div className="relative w-full max-w-xs bg-white h-full overflow-y-auto shadow-xl p-6 animate-slide-in-right">
//                 <div className="flex justify-between items-center mb-6">
//                     <h2 className="text-xl font-bold text-gray-900">Filters</h2>
//                     <button 
//                         onClick={() => setIsMobileFiltersOpen(false)}
//                         className="text-gray-500 hover:text-gray-900"
//                     >
//                         Close
//                     </button>
//                 </div>
//                 <FilterSidebar filters={filters} setFilters={setFilters} onReset={resetFilters} />
//               </div>
//             </div>
//           )}

//           {/* Product Grid */}
//           <main className="flex-1">
//             {filteredBooks.length > 0 ? (
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {filteredBooks.map((book) => (
//                   <BookCard key={book.id} book={book} />
//                 ))}
//               </div>
//             ) : (
//               <div className="bg-white rounded-xl p-12 text-center border border-gray-200 border-dashed">
//                 <div className="mx-auto h-12 w-12 text-gray-400">
//                    <Search className="h-12 w-12" />
//                 </div>
//                 <h3 className="mt-2 text-sm font-medium text-gray-900">No books found</h3>
//                 <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filters.</p>
//                 <div className="mt-6">
//                   <Button variant="primary" onClick={resetFilters}>
//                     Clear all filters
//                   </Button>
//                 </div>
//               </div>
//             )}
//           </main>
//         </div>
//       </div>
//     </div>
//   );
// };





import React, { useState, useMemo } from 'react';
import { type FilterState } from '../types';
import { MOCK_BOOKS } from '../constants';
import { BookCard } from '../components/BookCard';
import { FilterSidebar } from '../components/FilterSidebar';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '../components/Button';

export const Catalog: React.FC = () => {
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  
  const [filters, setFilters] = useState<FilterState>({
    grades: [],
    subjects: [],
    series: [],
    minPrice: 0,
    maxPrice: 2000,
    inStockOnly: false,
    searchQuery: '',
  });

  const resetFilters = () => {
    setFilters({
      grades: [],
      subjects: [],
      series: [],
      minPrice: 0,
      maxPrice: 2000,
      inStockOnly: false,
      searchQuery: '',
    });
  };

  const filteredBooks = useMemo(() => {
    return MOCK_BOOKS.filter((book) => {
      // Search Query
      if (filters.searchQuery && !book.title.toLowerCase().includes(filters.searchQuery.toLowerCase())) {
        return false;
      }
      // Grades
      if (filters.grades.length > 0 && !filters.grades.includes(book.gradeLevel)) {
        return false;
      }
      // Subjects
      if (filters.subjects.length > 0 && !filters.subjects.includes(book.subject)) {
        return false;
      }
      // Series
      if (filters.series.length > 0 && !filters.series.includes(book.series)) {
        return false;
      }
      // Price
      const priceToCheck = book.discountPrice || book.price;
      if (priceToCheck < filters.minPrice || priceToCheck > filters.maxPrice) {
        return false;
      }
      // Stock
      if (filters.inStockOnly && !book.inStock) {
        return false;
      }

      return true;
    });
  }, [filters]);

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Book Catalog</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Browse our extensive collection of curriculum resources.</p>
          </div>
          
          <div className="flex w-full md:w-auto gap-2">
             <div className="relative flex-grow md:flex-grow-0 md:w-64">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
                  placeholder="Search books..."
                  value={filters.searchQuery}
                  onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
                />
             </div>
             <Button 
                variant="outline" 
                className="md:hidden"
                onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
             >
                <SlidersHorizontal className="w-5 h-5" />
             </Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar - Desktop */}
          <aside className="hidden md:block w-64 flex-shrink-0 bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 h-fit sticky top-24">
            <FilterSidebar filters={filters} setFilters={setFilters} onReset={resetFilters} />
          </aside>

          {/* Sidebar - Mobile */}
          {isMobileFiltersOpen && (
            <div className="md:hidden fixed inset-0 z-40 flex">
              <div className="fixed inset-0 bg-black/25" onClick={() => setIsMobileFiltersOpen(false)}></div>
              <div className="relative w-full max-w-xs bg-white dark:bg-gray-900 h-full overflow-y-auto shadow-xl p-6 animate-slide-in-right">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Filters</h2>
                    <button 
                        onClick={() => setIsMobileFiltersOpen(false)}
                        className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                    >
                        Close
                    </button>
                </div>
                <FilterSidebar filters={filters} setFilters={setFilters} onReset={resetFilters} />
              </div>
            </div>
          )}

          {/* Product Grid */}
          <main className="flex-1">
            {filteredBooks.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBooks.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-900 rounded-xl p-12 text-center border border-gray-200 dark:border-gray-800 border-dashed">
                <div className="mx-auto h-12 w-12 text-gray-400">
                   <Search className="h-12 w-12" />
                </div>
                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No books found</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Try adjusting your search or filters.</p>
                <div className="mt-6">
                  <Button variant="primary" onClick={resetFilters}>
                    Clear all filters
                  </Button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
