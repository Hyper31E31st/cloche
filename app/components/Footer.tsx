export default function Footer() {
  return (
    <footer className="py-12 px-8 bg-black border-t border-cream/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <span
          className="text-lg tracking-[0.4em] uppercase text-cream/40"
          style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
        >
          Cloche
        </span>
        <p
          className="text-xs text-cream/20 tracking-[0.2em]"
          style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
        >
          © {new Date().getFullYear()} Cloche. New York City.
        </p>
        <p
          className="text-xs text-cream/20 tracking-[0.2em] italic"
          style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
        >
          Reserve Beyond the Usual.
        </p>
      </div>
    </footer>
  );
}
