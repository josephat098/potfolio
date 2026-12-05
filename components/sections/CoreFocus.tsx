import { Rocket } from "lucide-react";
import MotionReveal from "@/components/theme/MotionReveal";

export default function CoreFocus() {
  return (
    <MotionReveal delay={0.1} duration={0.3}>
      <div className="rounded-2xl bg-[#F4F6F8] border border-slate-200 p-8 md:p-10 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center gap-6 shadow-sm">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#D9A321]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#D9A321] shrink-0 shadow-sm relative z-10">
          <Rocket size={28} />
        </div>
        
        <div className="relative z-10">
          <h3 className="text-xl font-bold text-[#071B33] mb-2">
            My Core Focus
          </h3>
          <p className="text-base text-[#5A6472] leading-relaxed max-w-4xl">
            A passionate and highly adaptable <strong className="text-[#071B33]">Full-Stack Developer</strong> leveraging <strong className="text-[#071B33]">Artificial Intelligence</strong> to engineer modern web applications. My core interests lie at the intersection of <strong className="text-[#071B33]">Web Development, Networking, and Cybersecurity</strong>, where I continuously strive to build secure, scalable, and intelligent digital solutions.
          </p>
        </div>
      </div>
    </MotionReveal>
  );
}