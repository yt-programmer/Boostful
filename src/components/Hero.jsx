import { motion } from "framer-motion";
import FadeIn from "./FadeIn";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center pt-24 bg-gradient-to-br from-green-50 via-white to-green-100">
      <div className="max-w-7xl mx-auto px-6 flex justify-between md:flex-row flex-col-reverse items-center gap-12 items-center">
        <FadeIn>
          <div>
            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
              Boost Your Health
              <span className="block text-primary">In Every Shot</span>
            </h2>

            <p className="mt-6 text-gray-600 text-lg">
              Organic juice shots designed to energize your body naturally.
            </p>

            <div className="mt-10 flex gap-5">
              <a
                href="#products"
                className="bg-primary text-white px-4 md:px-8 py-2  rounded-xl shadow-lg hover:scale-105 transition duration-300"
              >
                Shop Now
              </a>

              <a
                href="#about"
                className="border border- px-4 md:px-8 py-2 rounded-xl hover:bg-primary hover:text-white transition duration-300"
              >
                Learn More
              </a>
            </div>
          </div>
        </FadeIn>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <img
            loading="lazy"
            src="/logo.png"
            alt="Hero"
            className="w-64 h-64 object-contain rounded-full drop-shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
