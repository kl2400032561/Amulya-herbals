import Image from "next/image";
import { Leaf, ShieldCheck, HeartPulse, Sparkles } from "lucide-react";

export const metadata = {
  title: "About Us | Amulya Herbals",
  description: "Learn about the heritage, promise, and pure Ayurvedic process behind Amulya Herbals.",
};

export default function AboutPage() {
  return (
    <div className="bg-[var(--color-ivory)] min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="font-serif text-5xl md:text-6xl font-bold text-[var(--color-charcoal)] mb-6">
          Our Story
        </h1>
        <div className="w-24 h-1 bg-[var(--color-secondary)] mx-auto mb-8"></div>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Rooted in the ancient wisdom of Ayurveda, Amulya Herbals was born from a desire to bring pure, unadulterated wellness to modern lives. We believe that true beauty and health come from nature's most potent ingredients.
        </p>
      </section>

      {/* Heritage Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/images/products/placeholder.jpg"
              alt="Ayurvedic herbs preparation"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[var(--color-primary)]/10"></div>
          </div>
          <div>
            <h2 className="font-serif text-4xl font-bold text-[var(--color-primary)] mb-6">
              A Heritage of Healing
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg">
              For generations, our ancestors relied on the earth's natural bounty to heal, nourish, and protect. Amulya, meaning 'priceless' in Sanskrit, reflects our belief that the knowledge passed down through centuries is our most valuable asset.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Every formula we create is heavily researched, ethically sourced, and meticulously crafted following traditional Ayurvedic texts, yet optimized for today's lifestyle. We don't just make products; we bottle heritage.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-white py-24 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-[var(--color-charcoal)] mb-4">
              The Amulya Promise
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              We never compromise on quality. What you see on the label is exactly what touches your skin and hair.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              {
                icon: Leaf,
                title: "100% Natural",
                description: "Sourced directly from organic farms. No synthetics, no shortcuts."
              },
              {
                icon: ShieldCheck,
                title: "Toxin Free",
                description: "Absolutely free from parabens, sulfates, and harsh chemicals."
              },
              {
                icon: HeartPulse,
                title: "Cruelty Free",
                description: "Tested on humans, never on animals. Compassion in every drop."
              },
              {
                icon: Sparkles,
                title: "Small Batches",
                description: "Handcrafted in small batches to ensure maximum freshness and potency."
              }
            ].map((value, idx) => (
              <div key={idx} className="text-center group">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--color-ivory)] text-[var(--color-primary)] mb-6 group-hover:scale-110 group-hover:bg-[var(--color-primary)] group-hover:text-white transition-all duration-300 shadow-md">
                  <value.icon className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[var(--color-charcoal)] mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
