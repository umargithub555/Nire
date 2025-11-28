
// import React from 'react';
// import { ChevronRight, CheckCircle2 } from 'lucide-react';
// import { type ProgramModule } from '../types';
// import { Button } from './Button';

// interface ProgramCardProps {
//   module: ProgramModule;
//   onSelect: (module: ProgramModule) => void;
// }

// export const ProgramCard: React.FC<ProgramCardProps> = ({ module, onSelect }) => {
//   return (
//     <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full group">
//       <div className="p-6 flex-1">
//         <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-brand-100 transition-colors">
//            {/* Placeholder for dynamic icon or a standard icon */}
//            <CheckCircle2 className="w-6 h-6 text-brand-600" />
//         </div>
        
//         <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-brand-600 transition-colors">
//           {module.title}
//         </h3>
        
//         <ul className="space-y-3 mb-6">
//           {module.points.slice(0, 3).map((point, idx) => (
//             <li key={idx} className="flex items-start gap-2 text-gray-600 text-sm">
//               <span className="mt-1.5 w-1.5 h-1.5 bg-accent-500 rounded-full flex-shrink-0" />
//               <span className="leading-relaxed">{point}</span>
//             </li>
//           ))}
//         </ul>
//       </div>
      
//       <div className="px-6 pb-6 mt-auto">
//         <Button 
//           variant="primary" 
//           fullWidth 
//           onClick={() => onSelect(module)}
//           className="justify-between group-hover:bg-brand-700"
//         >
//           Learn More
//           <ChevronRight className="w-4 h-4" />
//         </Button>
//       </div>
//     </div>
//   );
// };





import React from 'react';
import { ChevronRight, CheckCircle2 } from 'lucide-react';
import { type ProgramModule } from '../types';
import { Button } from './Button';

interface ProgramCardProps {
  module: ProgramModule;
  onSelect: (module: ProgramModule) => void;
}

export const ProgramCard: React.FC<ProgramCardProps> = ({ module, onSelect }) => {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg dark:hover:shadow-gray-900 transition-all duration-300 flex flex-col h-full group">
      <div className="p-6 flex-1">
        <div className="w-12 h-12 bg-brand-50 dark:bg-brand-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:bg-brand-100 dark:group-hover:bg-brand-900/50 transition-colors">
           <CheckCircle2 className="w-6 h-6 text-brand-600 dark:text-brand-400" />
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
          {module.title}
        </h3>
        
        <ul className="space-y-3 mb-6">
          {module.points.slice(0, 3).map((point, idx) => (
            <li key={idx} className="flex items-start gap-2 text-gray-600 dark:text-gray-300 text-sm">
              <span className="mt-1.5 w-1.5 h-1.5 bg-accent-500 rounded-full flex-shrink-0" />
              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="px-6 pb-6 mt-auto">
        <Button 
          variant="primary" 
          fullWidth 
          onClick={() => onSelect(module)}
          className="justify-between group-hover:bg-brand-700"
        >
          Learn More
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};
