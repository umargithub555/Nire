// import React from 'react';
// import { TEAM_MEMBERS } from '../constants';

// export const About: React.FC = () => {
//   return (
//     <div className="bg-white">
//       {/* Header */}
//       <div className="bg-gray-50 py-16 border-b border-gray-100">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h1 className="text-4xl font-bold text-gray-900 tracking-tight">About EduPublish</h1>
//           <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
//             Dedicated to elevating educational standards through innovative curriculum design and accessible learning resources.
//           </p>
//         </div>
//       </div>

//       {/* Story Section */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
//         <div className="prose prose-lg mx-auto text-gray-600">
//           <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
//           <p className="mb-6">
//             Founded in 2010, EduPublish began with a simple observation: the gap between international educational standards and local curriculum resources was too wide. Our journey started in a small office with a team of three passionate educators who wanted to bring color, logic, and joy back into textbooks.
//           </p>
//           <p>
//             Today, we serve over 500 schools across the region, providing text books, workbooks, and digital resources that cater specifically to the developmental needs of children in grades K-5. We believe that early education is the foundation of a prosperous society, and we take our role in building that foundation very seriously.
//           </p>
//         </div>
//       </div>

//       {/* Team Section */}
//       <div className="bg-white py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl font-bold text-gray-900">Meet Our Founders</h2>
//             <p className="mt-4 text-gray-500">The visionaries leading our mission.</p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
//             {TEAM_MEMBERS.map((member) => (
//               <div key={member.id} className="group flex flex-col items-center text-center">
//                 <div className="relative w-48 h-48 mb-6">
//                   <div className="absolute inset-0 bg-brand-100 rounded-full transform translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-300"></div>
//                   <img 
//                     src={member.image} 
//                     alt={member.name}
//                     className="relative w-full h-full object-cover rounded-full border-4 border-white shadow-lg" 
//                   />
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
//                 <span className="text-brand-600 font-medium text-sm mb-4 block">{member.role}</span>
//                 <p className="text-gray-500 leading-relaxed text-sm">
//                   {member.bio}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };




import React from 'react';
import { TEAM_MEMBERS } from '../constants';

export const About: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-950 transition-colors duration-200">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-900 py-16 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white tracking-tight">About EduPublish</h1>
          <p className="mt-4 text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Dedicated to elevating educational standards through innovative curriculum design and accessible learning resources.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg dark:prose-invert mx-auto text-gray-600 dark:text-gray-300">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Our Story</h2>
          <p className="mb-6">
            Founded in 2010, EduPublish began with a simple observation: the gap between international educational standards and local curriculum resources was too wide. Our journey started in a small office with a team of three passionate educators who wanted to bring color, logic, and joy back into textbooks.
          </p>
          <p>
            Today, we serve over 500 schools across the region, providing text books, workbooks, and digital resources that cater specifically to the developmental needs of children in grades K-5. We believe that early education is the foundation of a prosperous society, and we take our role in building that foundation very seriously.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-white dark:bg-gray-950 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Meet Our Founders</h2>
            <p className="mt-4 text-gray-500 dark:text-gray-400">The visionaries leading our mission.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.id} className="group flex flex-col items-center text-center">
                <div className="relative w-48 h-48 mb-6">
                  <div className="absolute inset-0 bg-brand-100 dark:bg-brand-900/30 rounded-full transform translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-300"></div>
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="relative w-full h-full object-cover rounded-full border-4 border-white dark:border-gray-800 shadow-lg" 
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{member.name}</h3>
                <span className="text-brand-600 dark:text-brand-400 font-medium text-sm mb-4 block">{member.role}</span>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
