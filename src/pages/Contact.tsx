
// import React from 'react';
// import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
// import { Button } from '../components/Button';

// export const Contact: React.FC = () => {
//   return (
//     <div className="bg-gray-50 min-h-screen">
//       {/* Header */}
//       <div className="bg-brand-900 text-white py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h1 className="text-4xl font-bold tracking-tight">Get in Touch</h1>
//           <p className="mt-4 text-xl text-brand-100 max-w-2xl mx-auto">
//             Have questions about our curriculum or training programs? We'd love to hear from you.
//           </p>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-10">
//         <div className="bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          
//           {/* Contact Form */}
//           <div className="p-8 md:p-12">
//             <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
//             <form className="space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
//                   <input type="text" id="firstName" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all" />
//                 </div>
//                 <div>
//                   <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
//                   <input type="text" id="lastName" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all" />
//                 </div>
//               </div>
              
//               <div>
//                 <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
//                 <input type="email" id="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all" />
//               </div>

//               <div>
//                 <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
//                 <select id="subject" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-white">
//                   <option>General Inquiry</option>
//                   <option>Sales & Orders</option>
//                   <option>School Support Program (SSP)</option>
//                   <option>Montessori Training (MMT)</option>
//                   <option>Partnership Opportunity</option>
//                 </select>
//               </div>

//               <div>
//                 <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
//                 <textarea id="message" rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"></textarea>
//               </div>

//               <Button type="submit" fullWidth icon={<Send className="w-4 h-4 mr-2" />}>
//                 Send Message
//               </Button>
//             </form>
//           </div>

//           {/* Contact Info & Map */}
//           <div className="bg-gray-50 p-8 md:p-12 border-t lg:border-t-0 lg:border-l border-gray-100 flex flex-col justify-between">
//             <div>
//               <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
//               <div className="space-y-6">
//                 <div className="flex items-start gap-4">
//                   <div className="p-3 bg-white rounded-lg shadow-sm text-brand-600">
//                     <MapPin className="w-6 h-6" />
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-gray-900">Our Location</h3>
//                     <p className="text-gray-600 mt-1">123 Education Lane, Knowledge City<br/>Lahore, 54000, Pakistan</p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-4">
//                   <div className="p-3 bg-white rounded-lg shadow-sm text-brand-600">
//                     <Phone className="w-6 h-6" />
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-gray-900">Phone Number</h3>
//                     <p className="text-gray-600 mt-1">+92 (42) 3123-4567<br/>+92 (300) 123-4567</p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-4">
//                   <div className="p-3 bg-white rounded-lg shadow-sm text-brand-600">
//                     <Mail className="w-6 h-6" />
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-gray-900">Email Address</h3>
//                     <p className="text-gray-600 mt-1">contact@edupublish.com<br/>support@edupublish.com</p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-4">
//                   <div className="p-3 bg-white rounded-lg shadow-sm text-brand-600">
//                     <Clock className="w-6 h-6" />
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-gray-900">Working Hours</h3>
//                     <p className="text-gray-600 mt-1">Mon - Fri: 9:00 AM - 6:00 PM<br/>Sat: 9:00 AM - 2:00 PM</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="mt-10 rounded-xl overflow-hidden shadow-md h-64 bg-gray-200 relative">
//               {/* Placeholder for Google Maps Iframe */}
//               <div className="absolute inset-0 flex items-center justify-center text-gray-500">
//                 <MapPin className="w-8 h-8 mr-2" />
//                 <span className="font-medium">Map Preview</span>
//               </div>
//               <iframe 
//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3399.048057399999!2d74.3587!3d31.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDMxJzEzLjQiTiA3NMKwMjEnMzEuMyJF!5e0!3m2!1sen!2s!4v1631234567890!5m2!1sen!2s" 
//                 width="100%" 
//                 height="100%" 
//                 style={{ border: 0 }} 
//                 allowFullScreen 
//                 loading="lazy"
//                 className="opacity-60 grayscale hover:grayscale-0 transition-all duration-500"
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };





import React from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { Button } from '../components/Button';

export const Contact: React.FC = () => {
  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen transition-colors duration-200">
      {/* Header */}
      <div className="bg-brand-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight">Get in Touch</h1>
          <p className="mt-4 text-xl text-brand-100 max-w-2xl mx-auto">
            Have questions about our curriculum or training programs? We'd love to hear from you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-10">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          
          {/* Contact Form */}
          <div className="p-8 md:p-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">First Name</label>
                  <input type="text" id="firstName" className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none transition-all" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Last Name</label>
                  <input type="text" id="lastName" className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none transition-all" />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                <input type="email" id="email" className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none transition-all" />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Subject</label>
                <select id="subject" className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option>General Inquiry</option>
                  <option>Sales & Orders</option>
                  <option>School Support Program (SSP)</option>
                  <option>Montessori Training (MMT)</option>
                  <option>Partnership Opportunity</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
                <textarea id="message" rows={4} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none transition-all"></textarea>
              </div>

              <Button type="submit" fullWidth icon={<Send className="w-4 h-4 mr-2" />}>
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Info & Map */}
          <div className="bg-gray-50 dark:bg-gray-800 p-8 md:p-12 border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-gray-700 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white dark:bg-gray-700 rounded-lg shadow-sm text-brand-600 dark:text-brand-400">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Our Location</h3>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">123 Education Lane, Knowledge City<br/>Lahore, 54000, Pakistan</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white dark:bg-gray-700 rounded-lg shadow-sm text-brand-600 dark:text-brand-400">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Phone Number</h3>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">+92 (42) 3123-4567<br/>+92 (300) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white dark:bg-gray-700 rounded-lg shadow-sm text-brand-600 dark:text-brand-400">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Email Address</h3>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">contact@edupublish.com<br/>support@edupublish.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white dark:bg-gray-700 rounded-lg shadow-sm text-brand-600 dark:text-brand-400">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Working Hours</h3>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">Mon - Fri: 9:00 AM - 6:00 PM<br/>Sat: 9:00 AM - 2:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-xl overflow-hidden shadow-md h-64 bg-gray-200 dark:bg-gray-700 relative">
              {/* Placeholder for Google Maps Iframe */}
              <div className="absolute inset-0 flex items-center justify-center text-gray-500 dark:text-gray-400">
                <MapPin className="w-8 h-8 mr-2" />
                <span className="font-medium">Map Preview</span>
              </div>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3399.048057399999!2d74.3587!3d31.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDMxJzEzLjQiTiA3NMKwMjEnMzEuMyJF!5e0!3m2!1sen!2s!4v1631234567890!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                className="opacity-60 grayscale hover:grayscale-0 transition-all duration-500 mix-blend-multiply dark:mix-blend-normal dark:opacity-40"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
