"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative h-screen flex items-center justify-center bg-background overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-action rounded-full blur-[120px]" />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-6 text-center z-10"
      >
        <motion.span 
          variants={itemVariants}
          className="inline-block py-1 px-3 mb-6 text-xs font-semibold tracking-widest text-action uppercase border border-action/30 rounded-full"
        >
          Cape Town's Premium Solar Lead Partner
        </motion.span>

        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight"
        >
          Scale Your Installs with <br />
          <span className="text-action">Pre-Qualified</span> Leads
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10"
        >
          We filter for high-income homeowners spending R3,500+ monthly on power. 
          Stop chasing tire-kickers and start closing high-ticket solar projects.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col md:flex-row gap-4 justify-center">
          <Link 
            href="/audit" 
            className="bg-action text-background font-bold py-4 px-8 rounded-lg hover:bg-yellow-400 transition-all transform hover:scale-105"
          >
            Apply for Lead Capacity
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}