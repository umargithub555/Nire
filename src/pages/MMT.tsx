
// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { ChevronRight } from 'lucide-react';
// import { MMT_MODULES } from '../constants';
// import { ProgramCard } from '../components/ProgramCard';
// import { Modal } from '../components/Modal';
// import { type ProgramModule } from '../types';

// export const MMT: React.FC = () => {
//   const [selectedModule, setSelectedModule] = useState<ProgramModule | null>(null);

//   return (
//     <div className="bg-gray-50 min-h-screen">
//       {/* Breadcrumb Header */}
//       <div className="bg-white border-b border-gray-100">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
//           <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">MMT</h1>
//           <div className="flex items-center justify-center gap-2 text-sm text-gray-500 font-medium">
//             <Link to="/" className="hover:text-brand-600">HOME</Link>
//             <ChevronRight className="w-4 h-4" />
//             <span className="text-brand-600">MMT</span>
//           </div>
//           <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
//             Montessori Methods Training (MMT) equips educators with the philosophy and practical skills required to implement true Montessori education in early childhood settings.
//           </p>
//         </div>
//       </div>

//       {/* Cards Grid */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {MMT_MODULES.map((module) => (
//             <ProgramCard 
//               key={module.id} 
//               module={module} 
//               onSelect={setSelectedModule} 
//             />
//           ))}
//         </div>
//       </div>

//       {/* Detail Modal */}
//       <Modal
//         isOpen={!!selectedModule}
//         onClose={() => setSelectedModule(null)}
//         title={selectedModule?.title || ''}
//       >
//         {selectedModule && (
//           <div className="space-y-6">
//             <div className="prose prose-brand max-w-none">
//               <p className="text-gray-600 text-lg leading-relaxed">
//                 {selectedModule.description}
//               </p>
//             </div>
            
//             <div className="bg-accent-50 p-6 rounded-xl border border-accent-100">
//               <h4 className="font-bold text-gray-900 mb-4">Module Highlights</h4>
//               <ul className="space-y-3">
//                 {selectedModule.points.map((point, idx) => (
//                   <li key={idx} className="flex items-start gap-3">
//                     <span className="flex-shrink-0 w-6 h-6 bg-white rounded-full border border-accent-200 flex items-center justify-center text-xs font-bold text-accent-600 mt-0.5">
//                       {idx + 1}
//                     </span>
//                     <span className="text-gray-700 font-medium">{point}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         )}
//       </Modal>
//     </div>
//   );
// };



import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { MMT_MODULES } from '../constants';
import { ProgramCard } from '../components/ProgramCard';
import { Modal } from '../components/Modal';
import { type ProgramModule } from '../types';

export const MMT: React.FC = () => {
  const [selectedModule, setSelectedModule] = useState<ProgramModule | null>(null);

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen transition-colors duration-200">
      {/* Breadcrumb Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-2">MMT</h1>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400 font-medium">
            <Link to="/" className="hover:text-brand-600 dark:hover:text-brand-400">HOME</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-brand-600 dark:text-brand-400">MMT</span>
          </div>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Montessori Methods Training (MMT) equips educators with the philosophy and practical skills required to implement true Montessori education in early childhood settings.
          </p>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MMT_MODULES.map((module) => (
            <ProgramCard 
              key={module.id} 
              module={module} 
              onSelect={setSelectedModule} 
            />
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <Modal
        isOpen={!!selectedModule}
        onClose={() => setSelectedModule(null)}
        title={selectedModule?.title || ''}
      >
        {selectedModule && (
          <div className="space-y-6">
            <div className="prose prose-brand dark:prose-invert max-w-none">
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                {selectedModule.description}
              </p>
            </div>
            
            <div className="bg-accent-50 dark:bg-accent-900/20 p-6 rounded-xl border border-accent-100 dark:border-accent-900/50">
              <h4 className="font-bold text-gray-900 dark:text-white mb-4">Module Highlights</h4>
              <ul className="space-y-3">
                {selectedModule.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-white dark:bg-gray-800 rounded-full border border-accent-200 dark:border-accent-800 flex items-center justify-center text-xs font-bold text-accent-600 dark:text-accent-400 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-gray-700 dark:text-gray-300 font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
