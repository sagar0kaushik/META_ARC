import type { ReactNode } from 'react';

interface EnquirySubmitProps {
  pending: boolean;
  className: string;
  children: ReactNode;
  wrapperClassName?: string;
}

export default function EnquirySubmit({ pending, className, children, wrapperClassName = '' }: EnquirySubmitProps) {
  return (
    <span className={`relative inline-grid max-w-full ${wrapperClassName}`}>
      <button type="submit" disabled={pending} className={`${className} ${pending ? 'invisible' : ''}`}>
        {children}
      </button>
      {pending && (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-[#191815] px-3 text-center text-xs text-white">
          <span role="status">Saving enquiry…</span>
          <progress aria-label="Enquiry submission in progress" className="enquiry-submit-progress" />
        </span>
      )}
    </span>
  );
}
