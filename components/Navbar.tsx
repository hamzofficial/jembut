export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-black border-b border-gray-800">
      <div className="mx-auto flex h-14 max-w-[480px] items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="Logo"
            className="h-8 w-8 shrink-0 rounded-lg object-cover"
          />
          <span className="text-white font-bold text-sm">Video Viral</span>
        </div>

        <div className="flex items-center gap-1">
          <span className="inline-flex items-center gap-1 bg-[#2AABEE] text-white text-xs font-bold px-2 py-1 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
            </svg>
            Telegram
          </span>
        </div>
      </div>
    </header>
  );
}
