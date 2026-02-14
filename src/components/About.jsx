import FadeIn from "./FadeIn";

const About = () => {
  return (
    <section id="about" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <FadeIn>
          <h3 className="text-4xl font-bold mb-8">About Us</h3>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We create premium organic juice shots using only natural
            ingredients. No sugar. No preservatives. Just pure energy.
          </p>
        </FadeIn>
      </div>
    </section>
  );
};

export default About;
