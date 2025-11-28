// import React from 'react';
// import { Link } from 'react-router-dom';
// import { HeroSlider } from '../components/HeroSlider';
// import { BookCard } from '../components/BookCard';
// import { MOCK_BOOKS } from '../constants';
// import { ArrowRight, BookOpen, Star, Users, Truck } from 'lucide-react';
// import { Button } from '../components/Button';

// export const Home: React.FC = () => {
//   const newArrivals = MOCK_BOOKS.filter(b => b.isNewArrival).slice(0, 4);

//   return (
//     <div className="bg-white">
//       <HeroSlider />

//       {/* Feature Highlights */}
//       <section className="py-12 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
//               <div className="p-3 bg-blue-50 rounded-lg text-brand-600">
//                 <BookOpen className="h-6 w-6" />
//               </div>
//               <div>
//                 <h3 className="font-bold text-gray-900 text-lg">Premium Curriculum</h3>
//                 <p className="text-gray-500 mt-2 text-sm">Aligned with international standards for Grades K-5.</p>
//               </div>
//             </div>
//             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
//               <div className="p-3 bg-orange-50 rounded-lg text-accent-600">
//                 <Star className="h-6 w-6" />
//               </div>
//               <div>
//                 <h3 className="font-bold text-gray-900 text-lg">Teacher Resources</h3>
//                 <p className="text-gray-500 mt-2 text-sm">Comprehensive guides and workshops for educators.</p>
//               </div>
//             </div>
//             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
//               <div className="p-3 bg-green-50 rounded-lg text-green-600">
//                 <Truck className="h-6 w-6" />
//               </div>
//               <div>
//                 <h3 className="font-bold text-gray-900 text-lg">Nationwide Delivery</h3>
//                 <p className="text-gray-500 mt-2 text-sm">Fast and reliable shipping across the entire country.</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Hot Topics / New Arrivals */}
//       <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-end mb-10">
//           <div>
//             <h2 className="text-3xl font-bold text-gray-900 tracking-tight">New Arrivals</h2>
//             <p className="text-gray-500 mt-2">Check out the latest additions to our curriculum.</p>
//           </div>
//           <Link to="/catalog">
//             <Button variant="ghost" className="hidden sm:inline-flex gap-2">
//               View All Books <ArrowRight className="w-4 h-4" />
//             </Button>
//           </Link>
//         </div>
        
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {newArrivals.map(book => (
//             <BookCard key={book.id} book={book} />
//           ))}
//         </div>
        
//         <div className="mt-8 text-center sm:hidden">
//           <Link to="/catalog">
//             <Button variant="outline" fullWidth>View All Books</Button>
//           </Link>
//         </div>
//       </section>

//       {/* About Teaser */}
//       <section className="py-20 bg-brand-900 text-white overflow-hidden relative">
//         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//             <div>
//               <span className="text-brand-300 font-semibold tracking-wider uppercase text-sm">Our Mission</span>
//               <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-6 leading-tight">Shaping the Future Through Quality Education</h2>
//               <p className="text-gray-300 text-lg mb-8 leading-relaxed">
//                 EduPublish is more than just a publisher; we are partners in education. Founded by educators for educators, we understand the unique challenges of the K-5 landscape.
//               </p>
//               <Link to="/about">
//                 <Button variant="secondary" size="lg" className="gap-2">
//                   Meet Our Founders <Users className="w-5 h-5" />
//                 </Button>
//               </Link>
//             </div>
//             <div className="relative">
//               <div className="absolute -inset-4 bg-white/10 rounded-2xl transform rotate-3"></div>
//               <img 
//                 src="https://picsum.photos/800/600?random=50" 
//                 alt="Classroom learning" 
//                 className="relative rounded-xl shadow-2xl transform -rotate-2 transition hover:rotate-0 duration-500"
//               />
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };



import React from 'react';
import { Link } from 'react-router-dom';
import { HeroSlider } from '../components/HeroSlider';
import { BookCard } from '../components/BookCard';
import { MOCK_BOOKS } from '../constants';
import { ArrowRight, BookOpen, Star, Users, Truck } from 'lucide-react';
import { Button } from '../components/Button';

export const Home: React.FC = () => {
  const newArrivals = MOCK_BOOKS.filter(b => b.isNewArrival).slice(0, 4);

  return (
    <div className="bg-white dark:bg-gray-950 transition-colors duration-200">
      <HeroSlider />

      {/* Feature Highlights */}
      <section className="py-12 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-start gap-4">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-brand-600 dark:text-brand-400">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-lg">Premium Curriculum</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">Aligned with international standards for Grades K-5.</p>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-start gap-4">
              <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg text-accent-600 dark:text-accent-400">
                <Star className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-lg">Teacher Resources</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">Comprehensive guides and workshops for educators.</p>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-start gap-4">
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg text-green-600 dark:text-green-400">
                <Truck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-lg">Nationwide Delivery</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">Fast and reliable shipping across the entire country.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hot Topics / New Arrivals */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">New Arrivals</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Check out the latest additions to our curriculum.</p>
          </div>
          <Link to="/catalog">
            <Button variant="ghost" className="hidden sm:inline-flex gap-2 dark:text-gray-300 dark:hover:text-white">
              View All Books <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
        
        <div className="mt-8 text-center sm:hidden">
          <Link to="/catalog">
            <Button variant="outline" fullWidth>View All Books</Button>
          </Link>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-20 bg-brand-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-brand-300 font-semibold tracking-wider uppercase text-sm">Our Mission</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-6 leading-tight">Shaping the Future Through Quality Education</h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                EduPublish is more than just a publisher; we are partners in education. Founded by educators for educators, we understand the unique challenges of the K-5 landscape.
              </p>
              <Link to="/about">
                <Button variant="secondary" size="lg" className="gap-2">
                  Meet Our Founders <Users className="w-5 h-5" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-white/10 rounded-2xl transform rotate-3"></div>
              <img 
                src="https://picsum.photos/800/600?random=50" 
                alt="Classroom learning" 
                className="relative rounded-xl shadow-2xl transform -rotate-2 transition hover:rotate-0 duration-500"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
