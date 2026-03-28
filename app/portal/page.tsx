export default function PrivatePortal() {
  return (
    <main className="min-h-screen bg-brand-onyx text-brand-ivory flex flex-col items-center justify-center px-6">
      <div className="max-w-md w-full border border-brand-sand/30 p-10 bg-white/5 backdrop-blur-md">
        <h2 className="font-serif text-3xl mb-2 text-center">The Private Atelier</h2>
        <p className="font-sans text-sm text-brand-sand text-center mb-8 uppercase tracking-widest">
          Exclusive Access for Private Clients
        </p>
        
        <form className="space-y-6">
          <input 
            type="email" 
            placeholder="Client Identifier" 
            className="w-full bg-transparent border-b border-brand-sand py-2 focus:outline-none focus:border-brand-ivory transition-colors"
          />
          <button className="w-full bg-brand-sand text-brand-onyx py-4 font-sans uppercase text-xs tracking-[0.3em] hover:bg-brand-ivory transition-all">
            Enter Journey
          </button>
        </form>
        
        <p className="mt-8 text-[10px] text-center text-brand-sand/50 uppercase tracking-widest">
          Request Access via Virtual Consultation
        </p>
      </div>
    </main>
  );
}