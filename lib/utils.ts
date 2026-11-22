export function formatDate(dateString: string): string {
  try {
    const [year, month] = dateString.split("-");
    if (!year) return dateString;
    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];
    if (month && parseInt(month) >= 1 && parseInt(month) <= 12) {
      return `${months[parseInt(month) - 1]} ${year}`;
    }
    return year;
  } catch {
    return dateString;
  }
}

export function getStatusBadgeStyle(status: string): string {
  switch (status.toLowerCase()) {
    case "completed":
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
    case "in development":
    case "under development":
      return "bg-[#D9A321]/15 text-[#D9A321] border-[#D9A321]/40";
    case "concept":
    case "proposed":
    default:
      return "bg-blue-500/10 text-blue-400 border-blue-500/30";
  }
}

export function getSkillLevelBadgeStyle(level: string): string {
  if (level.includes("Practical")) {
    return "bg-[#D9A321]/15 text-[#D9A321] border-[#D9A321]/40 font-semibold";
  }
  if (level.includes("Intermediate")) {
    return "bg-sky-500/15 text-sky-300 border-sky-500/30";
  }
  if (level.includes("Learning")) {
    return "bg-amber-500/15 text-amber-300 border-amber-500/30";
  }
  return "bg-slate-700/40 text-slate-300 border-slate-600/40";
}
