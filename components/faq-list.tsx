import { Plus } from "lucide-react";

export function FaqList({ faqs, dark = false }: { faqs: { question: string; answer: string }[]; dark?: boolean }) {
  return (
    <div className={dark ? "border-t border-white/15" : "border-t border-black/15"}>
      {faqs.map((faq) => (
        <details key={faq.question} className={`group border-b ${dark ? "border-white/15" : "border-black/15"}`}>
          <summary className={`flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-base font-black ${dark ? "text-white" : "text-black"}`}>
            {faq.question}<Plus size={18} className="shrink-0 transition group-open:rotate-45" />
          </summary>
          <p className={`max-w-3xl pb-6 text-sm leading-7 ${dark ? "text-white/55" : "text-black/55"}`}>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
