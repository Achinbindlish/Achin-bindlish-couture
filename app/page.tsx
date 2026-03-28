import Image from "next/image";

export default function Home() {
  return (
    <main className="relative h-screen w-full overflow-hidden">
      {/* Editorial Hero Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1594932224011-04504ce5adea?q=80&w=2080" // Placeholder 8K image
          alt="Achin Bindlish Couture Editorial"
          fill
          priority
          className="object-cover brightness-[0.9]"
          quality={100}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6">
        <h1 className="font-serif text-5xl md:text-8xl text-brand-ivory mb-4 tracking-tight">
          Modern Modesty, <br />
          <span className="italic">Reimagined.</span>
        </h1>
        <p className="font-sans text-brand-ivory text-lg md:text-xl max-w-2xl uppercase tracking-[0.2em]">
          Dubai — Doha — Qatar
        </p>
        
        <button className="mt-12 px-10 py-4 border border-brand-ivory text-brand-ivory hover:bg-brand-ivory hover:text-brand-onyx transition-all duration-500 uppercase text-sm tracking-widest">
          Explore the Collection
        </button>
      </div>
    </main>
  );
}