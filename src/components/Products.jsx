import { motion } from "framer-motion";
import FadeIn from "./FadeIn";

import img1 from "../assets/1.jpeg";
import img2 from "../assets/2.jpeg";
import img3 from "../assets/3.jpeg";
import img4 from "../assets/4.jpeg";

const products = [
  { id: 1, name: "Apple Ginger lemon", img: img3 },
  { id: 2, name: "mixed fruit ginger matcha", img: img1 },
  { id: 3, name: "mango citrus turmeric chili", img: img4 },
  { id: 4, name: "mixed fruit ginger aronia", img: img2 },
];

const Products = () => {
  return (
    <section id="products" className="py-28 bg-green-50">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <h3 className="text-4xl font-bold text-center mb-16">Our Products</h3>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-12">
          {products.map((p, i) => (
            <FadeIn key={p.id} delay={i * 0.2}>
              <motion.div
                whileHover={{ y: -15 }}
                className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition"
              >
                <img
                  loading="lazy"
                  src={p.img}
                  alt={p.name}
                  className="w-32 mx-auto mb-6"
                />
                <h4 className="text-xl font-semibold mb-4 uppercase">
                  {p.name}
                </h4>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
