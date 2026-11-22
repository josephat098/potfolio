import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] bg-white dark:bg-[#071B33] flex flex-col items-center justify-center px-4 text-center transition-colors">
      <div className="w-16 h-16 rounded-2xl bg-[#D9A321]/15 border border-[#D9A321]/30 flex items-center justify-center text-[#D9A321] mb-6">
        <Compass size={32} />
      </div>
      <h1 className="text-7xl font-extrabold text-[#071B33] dark:text-white mb-2 tracking-tight">
        4<span className="text-[#D9A321]">0</span>4
      </h1>
      <h2 className="text-2xl font-bold text-[#071B33] dark:text-white mb-3">
        Page Not Found
      </h2>
      <p className="text-sm md:text-base text-[#5A6472] dark:text-slate-300 max-w-md mb-8 leading-relaxed">
        The portfolio page or resource you are seeking does not exist or may have been relocated.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm bg-[#D9A321] text-[#071B33] hover:bg-[#C28E18] transition-all shadow-sm"
      >
        <ArrowLeft size={16} /> Return to Home
      </Link>
    </div>
  );
}
