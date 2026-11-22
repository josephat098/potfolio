import { Network, Server, ShieldCheck, Terminal, Layers, ArrowRight, CheckCircle2, Cpu } from "lucide-react";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { BackLink } from "@/components/ui/BackToTop";
import MotionReveal from "@/components/theme/MotionReveal";

export const metadata = {
  title: "Networking & IT Infrastructure",
  description: "Cisco Networking fundamentals, CCNA 1 coursework, VLSM subnetting, Packet Tracer topologies, and hardware systems.",
};

export default function NetworkingPage() {
  const labCompetencies = [
    {
      title: "Cisco CCNA 1: Introduction to Networks",
      issuer: "Cisco Networking Academy (SummerCamp25)",
      description:
        "Rigorous coursework covering OSI and TCP/IP protocol stacks, IPv4 and IPv6 addressing schemes, Ethernet operations, and basic router/switch configuration.",
      topics: ["OSI 7-Layer Model", "IPv4 / IPv6 Architecture", "Ethernet Protocols", "CLI Configuration"],
    },
    {
      title: "VLSM Subnetting & IP Address Planning",
      issuer: "Hands-on Lab Practice",
      description:
        "Calculating variable-length subnet masks (VLSM) to minimize address waste across multi-tier local area networks, WAN point-to-point links, and server subnets.",
      topics: ["Magic Number Method", "CIDR Notation (/24 to /30)", "Broadcast Domains", "Default Gateways"],
    },
    {
      title: "Network Topologies in Cisco Packet Tracer",
      issuer: "Simulation Engineering",
      description:
        "Building and testing virtual multi-router enterprise topologies with access and distribution switches, configuring static routes, DHCP pools, and SSH access.",
      topics: ["Packet Tracer Design", "VLAN Segmentation", "Router on a Stick", "Switch Port Security"],
    },
    {
      title: "Hardware & Upgrade Support",
      issuer: "Cisco Academy Verified Badge",
      description:
        "Diagnosing computer motherboard components, RAM installations, peripheral interface standards, power supply specifications, and hardware maintenance.",
      topics: ["RAM/CPU Benchmarking", "BIOS/UEFI Setup", "Storage Configuration", "Preventive Maintenance"],
    },
  ];

  const diagnosticTools = [
    { name: "Cisco Packet Tracer", role: "Network Topology Simulation & Packet Flow Inspection" },
    { name: "Wireshark", role: "Packet Header Analysis & Protocol Debugging" },
    { name: "Ping & Traceroute (ICMP)", role: "End-to-End Latency & Hop-by-Hop Reachability" },
    { name: "Nmap", role: "Network Port Discovery & Service Verification" },
    { name: "Bash & Linux CLI", role: "Network Interface Configuration & Diagnostic Scripts" },
  ];

  return (
    <Section alternate>
      <BackLink href="/" label="Return to Home" />

      {/* Header */}
      <div className="mb-14 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D9A321] mb-2 block">
          Infrastructure & Protocols
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#071B33] dark:text-white tracking-tight mb-4">
          Networking & <span className="text-[#D9A321]">IT Infrastructure</span>
        </h1>
        <p className="text-lg text-[#5A6472] dark:text-slate-300 leading-relaxed">
          Detailed breakdown of Cisco Networking Academy coursework, practical IP subnetting methodologies, simulated packet topologies, and enterprise IT hardware fundamentals.
        </p>
        <div className="mt-4 w-16 h-1 bg-[#D9A321] rounded-full" />
      </div>

      {/* Core Competencies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {labCompetencies.map((comp, idx) => (
          <MotionReveal key={comp.title} delay={idx * 0.08} duration={0.3} className="h-full">
            <Card className="p-8 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-[#D9A321] uppercase tracking-wider">
                    {comp.issuer}
                  </span>
                  <Network size={20} className="text-[#D9A321]" />
                </div>

                <h3 className="text-xl font-bold text-[#071B33] dark:text-white mb-3">
                  {comp.title}
                </h3>

                <p className="text-sm text-[#5A6472] dark:text-slate-300 leading-relaxed mb-6">
                  {comp.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-[#1E3A5F]">
                <span className="text-xs font-bold text-[#071B33] dark:text-slate-400 block mb-2">
                  Demonstrated Concepts:
                </span>
                <div className="flex flex-wrap gap-2">
                  {comp.topics.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-md bg-[#F4F6F8] dark:bg-[#102C52] text-[#071B33] dark:text-slate-200 border border-slate-200 dark:border-[#1E3A5F] flex items-center gap-1.5"
                    >
                      <CheckCircle2 size={12} className="text-[#D9A321]" />
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          </MotionReveal>
        ))}
      </div>

      {/* Tooling & Diagnostic Utilities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        
        <div className="lg:col-span-2">
          <Card className="p-8 h-full">
            <h3 className="text-2xl font-bold text-[#071B33] dark:text-white mb-4 flex items-center gap-2">
              <Terminal className="text-[#D9A321]" size={24} /> Network Troubleshooting Toolset
            </h3>
            <p className="text-sm text-[#5A6472] dark:text-slate-300 mb-6">
              Essential utilities utilized across lab testing, connectivity diagnostics, and network device configuration:
            </p>

            <div className="space-y-3">
              {diagnosticTools.map((tool) => (
                <div
                  key={tool.name}
                  className="p-3.5 rounded-xl bg-[#F4F6F8] dark:bg-[#102C52] border border-slate-200 dark:border-[#1E3A5F] flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                >
                  <span className="font-bold text-sm text-[#071B33] dark:text-white">
                    {tool.name}
                  </span>
                  <span className="text-xs text-[#5A6472] dark:text-slate-300">
                    {tool.role}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <Card className="p-8 h-full flex flex-col justify-between bg-gradient-to-br from-[#071B33] to-[#0D2544] text-white border-2 border-[#D9A321]">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#D9A321]/15 border border-[#D9A321]/30 flex items-center justify-center text-[#D9A321] mb-6">
                <ShieldCheck size={26} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Cisco Verification
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Verified coursework completed via Cisco Networking Academy. Certificates are viewable with official verification data.
              </p>
            </div>
            <Button href="/certifications" variant="primary" size="md" className="w-full">
              Inspect Cisco Badges <ArrowRight size={16} />
            </Button>
          </Card>
        </div>

      </div>
    </Section>
  );
}
