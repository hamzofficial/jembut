export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 py-6 text-center">
      <div className="mx-auto max-w-[480px] space-y-3 px-4">
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-gray-500">
          <a href="#" className="hover:text-gray-300 transition-colors">Tentang</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Ketentuan</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Kebijakan Privasi</a>
        </div>
        <p className="text-xs text-gray-600">
          © 2026 Video Info Viral — Konten hanya untuk 18+
        </p>
      </div>
    </footer>
  );
}
