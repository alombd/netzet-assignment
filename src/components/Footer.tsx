export default function Footer() {
  return (
    <footer className="w-full py-6 px-8 bg-black text-white flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
      <div>
        FameTonic © 2025. All Rights Reserved.
      </div>
      <div className="flex gap-4">
        <a href="/about" className="hover:text-pink-400 transition">About</a>
        <a href="/contact" className="hover:text-pink-400 transition">Contact</a>
      </div>
    </footer>
  );
}
