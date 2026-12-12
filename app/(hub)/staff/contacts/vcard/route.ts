import { requireMember } from "@/lib/access";
import { getStaff } from "@/lib/data";
import { hasContact, vcard } from "@/lib/vcard";

// Contact cards for the staff contact sheet, signed-in staff only.
// /staff/contacts/vcard → everyone; ?id=12 → one person.
export async function GET(request: Request) {
  await requireMember();
  const id = Number(new URL(request.url).searchParams.get("id")) || null;
  const staff = (await getStaff(null)).filter((s) => hasContact(s) && (id === null || s.id === id));
  if (!staff.length) return new Response("Not found", { status: 404 });
  const name = id ? staff[0].name.replace(/[^A-Za-z0-9]+/g, "-") : "Alpha-NYC-staff";
  return new Response(staff.map(vcard).join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${name}.vcf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
