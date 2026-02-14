import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed w-full backdrop-blur-md bg-white/70 shadow-sm z-50"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary">Boostful</h1>

        <nav className="hidden md:flex gap-8 font-medium">
          <a href="#about" className="hover:text-primary transition">
            About
          </a>
          <a href="#products" className="hover:text-primary transition">
            Products
          </a>
          <a href="#contact" className="hover:text-primary transition">
            Contact
          </a>
        </nav>

        <button
          name="menu"
          onClick={() => setOpen(!open)}
          className="group md:hidden flex flex-col gap-1 cursor-pointer"
        >
          <span className="w-6 h-0.5 bg-black transition-all duration-300"></span>
          <span className="w-6 h-0.5 bg-black transition-all duration-300"></span>
          <span className="w-3 h-0.5 bg-black transition-all duration-300 group-hover:w-6"></span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white shadow-md"
          >
            <div className="flex flex-col items-center py-6 gap-6 font-medium">
              <a href="#about" onClick={() => setOpen(false)}>
                About
              </a>
              <a href="#products" onClick={() => setOpen(false)}>
                Products
              </a>
              <a href="#contact" onClick={() => setOpen(false)}>
                Contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
