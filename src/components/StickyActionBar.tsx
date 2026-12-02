import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";

export default function StickyActionBar({ excluded = false }: { excluded?: boolean }) {
  if (excluded) return null;
  return <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-px border-t border-neutral-200 bg-white/95 p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
    <a href="tel:+251915332081" className="button-polish inline-flex items-center justify-center gap-1 rounded-full py-2 text-xs font-bold text-green-900"><Phone size={15}/> Call</a>
    <a href="https://wa.me/251915332081" className="button-polish inline-flex items-center justify-center gap-1 rounded-full py-2 text-xs font-bold text-green-900"><MessageCircle size={15}/> WhatsApp</a>
    <Link href="/quote" className="button-polish inline-flex items-center justify-center rounded-full bg-green-800 py-2 text-xs font-bold text-white">Request a Quote</Link>
  </div>;
}
