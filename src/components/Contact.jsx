import FadeIn from "./FadeIn";

const Contact = () => {
  return (
    <section id="contact" className="py-28 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <FadeIn>
          <h3 className="text-4xl font-bold mb-8">Contact Us</h3>
          <p className="text-gray-600 mb-8">
            Ready to boost your energy? Order now via WhatsApp.
          </p>

          <a
            href="https://wa.me/966542869300?text=I%20want%20to%20order%20a%20shot."
            className="bg-primary text-white px-10 py-4 rounded-xl hover:bg-secondary transition shadow-lg"
          >
            WhatsApp Order
          </a>
        </FadeIn>
      </div>
    </section>
  );
};

export default Contact;
