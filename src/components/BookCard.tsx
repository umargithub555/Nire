// import React from 'react';
// import { ShoppingCart, Eye, type Check } from 'lucide-react';
// import { type Book } from '../types';
// import { Button } from './Button';

// interface BookCardProps {
//   book: Book;
// }

// export const BookCard: React.FC<BookCardProps> = ({ book }) => {
//   return (
//     <div className="group bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden h-full">
//       <div className="relative aspect-[2/3] overflow-hidden bg-gray-100">
//         <img 
//           src={book.image} 
//           alt={book.title} 
//           className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//         />
        
//         {/* Badges */}
//         <div className="absolute top-2 left-2 flex flex-col gap-1">
//             {book.isNewArrival && (
//             <span className="bg-brand-600 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
//                 New
//             </span>
//             )}
//             {book.discountPrice && (
//                 <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
//                 Sale
//                 </span>
//             )}
//         </div>

//         {/* Quick Action Overlay */}
//         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
//             <Button variant="secondary" size="sm" className="rounded-full !p-3" title="Add to Cart">
//                 <ShoppingCart className="w-5 h-5" />
//             </Button>
//             <Button variant="white" size="sm" className="bg-white text-gray-800 hover:bg-gray-100 rounded-full !p-3" title="Quick View">
//                 <Eye className="w-5 h-5" />
//             </Button>
//         </div>
//       </div>

//       <div className="p-4 flex-1 flex flex-col">
//         <div className="mb-1 flex justify-between items-start">
//             <span className="text-xs font-medium text-brand-600 bg-brand-50 px-2 py-0.5 rounded">
//                 {book.subject}
//             </span>
//             <span className={`text-xs font-medium px-2 py-0.5 rounded flex items-center gap-1 ${book.inStock ? 'text-green-700 bg-green-50' : 'text-red-700 bg-red-50'}`}>
//                 {book.inStock ? 'In Stock' : 'Out of Stock'}
//             </span>
//         </div>

//         <h3 className="font-bold text-gray-900 line-clamp-2 mb-1 group-hover:text-brand-600 transition-colors">
//           {book.title}
//         </h3>
//         <p className="text-sm text-gray-500 mb-2">{book.series}</p>

//         <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
//           <div className="flex items-baseline gap-2">
//             {book.discountPrice ? (
//               <>
//                 <span className="text-lg font-bold text-gray-900">Rs. {book.discountPrice}</span>
//                 <span className="text-sm text-gray-400 line-through">Rs. {book.price}</span>
//               </>
//             ) : (
//               <span className="text-lg font-bold text-gray-900">Rs. {book.price}</span>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };




import React from 'react';
import { ShoppingCart, Eye, Check } from 'lucide-react';
import { type Book } from '../types';
import { Button } from './Button';

interface BookCardProps {
  book: Book;
}

export const BookCard: React.FC<BookCardProps> = ({ book }) => {
  return (
    <div className="group bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg dark:shadow-none transition-all duration-300 flex flex-col overflow-hidden h-full">
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img 
          src={book.image} 
          alt={book.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
            {book.isNewArrival && (
            <span className="bg-brand-600 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                New
            </span>
            )}
            {book.discountPrice && (
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                Sale
                </span>
            )}
        </div>

        {/* Quick Action Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
            <Button variant="secondary" size="sm" className="rounded-full !p-3" title="Add to Cart">
                <ShoppingCart className="w-5 h-5" />
            </Button>
            <Button variant="white" size="sm" className="rounded-full !p-3" title="Quick View">
                <Eye className="w-5 h-5" />
            </Button>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <div className="mb-1 flex justify-between items-start">
            <span className="text-xs font-medium text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/30 px-2 py-0.5 rounded">
                {book.subject}
            </span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded flex items-center gap-1 ${
                book.inStock 
                    ? 'text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/30' 
                    : 'text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30'
            }`}>
                {book.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
        </div>

        <h3 className="font-bold text-gray-900 dark:text-white line-clamp-2 mb-1 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
          {book.title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{book.series}</p>

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
          <div className="flex items-baseline gap-2">
            {book.discountPrice ? (
              <>
                <span className="text-lg font-bold text-gray-900 dark:text-white">Rs. {book.discountPrice}</span>
                <span className="text-sm text-gray-400 line-through">Rs. {book.price}</span>
              </>
            ) : (
              <span className="text-lg font-bold text-gray-900 dark:text-white">Rs. {book.price}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
