import type { Metadata } from "next";
import { goMetadata } from "@/lib/goMeta";

// Indirizzo breve e alternativo dei link dei partner: stessa pagina di /go/, ma non vietato ai crawler delle anteprime social.
export const dynamic = "force-dynamic";
export function generateMetadata({ params }: { params: { code: string; site: string } }): Metadata {
  return goMetadata(params, "r");
}
export { default } from "../../../go/[code]/[site]/page";
