import { CAMPUS_LABEL } from "@/lib/campus";
import type { StaffMember } from "@/lib/types";

// vCard 3.0, which iPhone and Android both import. One file can hold many cards.
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\r?\n/g, "\\n");

export function vcard(s: StaffMember): string {
  const [first, ...rest] = s.name.trim().split(/\s+/);
  const lines = ["BEGIN:VCARD", "VERSION:3.0", `N:${esc(rest.join(" "))};${esc(first)};;;`, `FN:${esc(s.name)}`, "ORG:Alpha NYC"];
  if (s.title) lines.push(`TITLE:${esc(s.title)}`);
  if (s.phone) lines.push(`TEL;TYPE=CELL,VOICE:${s.phone.startsWith("+") ? s.phone : `+1 ${s.phone}`}`);
  if (s.email) lines.push(`EMAIL;TYPE=WORK,INTERNET:${s.email}`);
  if (s.campus !== "unassigned") lines.push(`NOTE:${esc(`Alpha NYC · ${CAMPUS_LABEL[s.campus]}`)}`);
  lines.push("CATEGORIES:Alpha NYC", "END:VCARD");
  return lines.join("\r\n");
}

export const hasContact = (s: StaffMember) => Boolean(s.phone || s.email);
