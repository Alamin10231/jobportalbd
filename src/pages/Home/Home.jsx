import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; 
import jobs from '../../data/jobs.json';

export const Home = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 8;

  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = jobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(jobs.length / jobsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  // Animation Variants
  const cardVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    hover: { 
      scale: 1.07, // কার্ডটি ৫% জুম ইন হবে
      y: -10,      // হালকা উপরে উঠবে
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  const logoVariants = {
    hover: { 
      rotate: 360, // লোগোটি ৩৬০ ডিগ্রি ঘুরবে
      transition: { duration: 0.8, ease: "easeInOut" }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e6f5ea] to-[#ffffff] font-sans">
      {/* Hero Section */}
      <section className="text-center pb-12 pt-28  px-4">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-5xl font-extrabold text-[#1a5d34] mb-4"
        >
          জাতীয় চাকরি পোর্টাল
        </motion.h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          সব ধরনের চাকরির খবর এক জায়গায়, সহজে খুঁজুন আপনার পছন্দের চাকরি
        </p>
      </section>

      {/* Recent Jobs Grid */}
      <section className="mx-auto px-4 md:px-20 pb-20">
        <h2 className="text-3xl font-semibold mb-8 text-[#1a5d34]">সাম্প্রতিক সার্কুলার</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode='wait'>
            {currentJobs.map((job) => (
              <motion.div
                key={job.id}
                variants={cardVariants}
                initial="initial"
                animate="animate"
                whileHover="hover" // পুরো কার্ডের হোভার স্টেট
                className="group relative bg-white rounded-[2.5rem] p-1 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 cursor-pointer overflow-visible"
              >
                <div className="p-6 flex flex-col h-full bg-white rounded-[2.4rem] relative z-10">
                  
                  {/* Top Badges */}
                  <div className="flex justify-between items-start mb-6">
                    <span className="flex items-center gap-1.5 bg-red-600 text-white text-[10px] uppercase tracking-wider px-3 py-1 rounded-full font-bold">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
                      {job.status}
                    </span>
                    <span className="bg-slate-100 text-slate-600 text-[10px] uppercase px-3 py-1 rounded-full font-bold border border-slate-200">
                      {job.type}
                    </span>
                  </div>

                  {/* Logo & Title */}
                  <div className="flex flex-col items-center mb-6">
                    <div className="relative mb-4">
                      {/* Logo rotation triggered by card hover */}
                      <motion.div 
                        variants={logoVariants}
                        className="w-16 h-16 bg-gradient-to-tr from-emerald-600 to-teal-400 rounded-2xl shadow-lg flex items-center justify-center text-3xl text-white relative z-10"
                      >
                        🏛️
                      </motion.div>
                      <div className="absolute -inset-2 bg-emerald-100 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    
                    <h3 className="text-xl font-black text-slate-800 leading-tight text-center group-hover:text-emerald-700 transition-colors line-clamp-2 px-2">
                      {job.title}
                    </h3>
                  </div>

                  {/* Vacancy Section */}
                  <div className="relative bg-[#f0f9f6] rounded-2xl p-4 mb-6 overflow-hidden group-hover:bg-[#e6f4ef] transition-colors border border-[#d1eadd]">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00674b]" />
                    <div className="relative flex justify-between items-center">
                      <div className="flex flex-col">
                        <span className="text-[#00674b]/70 text-[10px] font-bold uppercase">মোট শূন্যপদ</span>
                        <span className="text-[#00674b] text-3xl font-black tracking-tighter">
                          {job.vacancy} <span className="text-sm font-bold text-[#00674b]/50">জন</span>
                        </span>
                      </div>
                      <div className="h-10 w-[1px] bg-[#00674b]/10 mx-2" />
                      <div className="flex flex-col text-right">
                        <span className="text-[#00674b]/70 text-[10px] font-medium uppercase">ধরণ</span>
                        <span className="text-[#00674b] font-bold text-sm">ফুল টাইম</span>
                      </div>
                    </div>
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-2 gap-4 mb-8 px-1 border-y border-slate-50 py-3">
                    <div className="flex flex-col">
                      <span className="text-16px] text-gradient-to-r from-[#0f3d91] to-[#1a73e8] font-bold uppercase">আবেদন শুরু</span>
                      <span className="text-xs font-black text-slate-700">{job.startDate}</span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-16px] text-red-600 font-bold uppercase">শেষ তারিখ</span>
                      <span className="text-xs font-black text-red-600">{job.endDate}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-auto">
                    <button className="flex-1 bg-slate-100 text-slate-700 px-4 py-3 rounded-xl font-bold text-sm hover:bg-slate-200 transition-all border border-slate-200 active:scale-95">
                      {job.linkText}
                    </button>
                    <button className="flex-[1.5] 
                    
                     bg-gradient-to-r from-emerald-600 to-teal-500
                    
                    text-white px-4 py-3 rounded-xl font-bold text-sm shadow-md transition-all active:scale-95 flex items-center justify-center gap-2">
                      আবেদন করুন 
                    </button>
                  </div>
                </div>
                
                {/* Background glow on hover */}
                <div className="absolute inset-0 bg-emerald-500/5 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl -z-10" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-16 items-center gap-3">
          {Array.from({ length: totalPages }, (_, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => paginate(i + 1)}
              className={`w-12 h-12 rounded-xl font-black text-lg transition-all duration-300 flex items-center justify-center shadow-sm
                ${currentPage === i + 1
                  ? 'bg-emerald-500 text-white shadow-lg ring-4 ring-green-100'
                  : 'bg-white text-slate-400 border border-slate-200 hover:border-[#1a5d34] hover:text-[#1a5d34]'
                }`}
            >
              {i + 1}
            </motion.button>
          ))}
        </div>
      </section>
    </div>
  );
};