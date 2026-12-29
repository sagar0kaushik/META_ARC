import EnquirySubmit from '../components/EnquirySubmit';
import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { maxEnquiryFileMB, submitEnquiry } from '../lib/enquiry';

const field = 'w-full rounded-2xl border border-white/15 bg-[#0d0d0d] px-4 py-4 text-base text-white outline-none focus:border-[#295bff]';

export default function ContactPage({ onOpenConsultationModal }: { onOpenConsultationModal?: () => void }) {
  const [pending, setPending] = useState(false);
  const [receipt, setReceipt] = useState('');
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');
  const submittingRef = useRef(false);
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submittingRef.current) return;
    const data = new FormData(e.currentTarget);
    const text = (key: string) => String(data.get(key) || '').trim();
    const file = data.get('file');
    if (text('website')) return;
    submittingRef.current = true;
    setPending(true);
    setError('');
    try {
      const result = await submitEnquiry({
        name: text('name'), phone: text('phone'), city: text('city'),
        message: text('message'), source: 'Contact / drawing enquiry',
      }, file instanceof File && file.size ? file : undefined);
      setReceipt(result.requestId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the enquiry. Please call us.');
    } finally {
      submittingRef.current = false;
      setPending(false);
    }
  }
  return (
    <div className="bg-black text-white min-h-screen px-5 pt-28 pb-24">
      <div className="enquiry max-w-lg mx-auto">
        <h1 className="text-4xl md:text-5xl font-light text-center">Tell us about your project</h1>
        {receipt ? (
          <p role="status" className="mt-10 rounded-3xl border border-white/15 p-8 text-center">
            <span className="block text-xl font-light">Thank you for your enquiry.</span>
            <span className="mt-2 block text-sm text-neutral-400">Our team will get back to you shortly.</span>
            <span className="mt-5 block text-xs text-neutral-500">Reference: {receipt}</span>
          </p>
        ) : (
          <form onSubmit={send} className="mt-8 space-y-3">
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <input className={field} name="name" required autoComplete="name" placeholder="Name" aria-label="Name" />
            <input className={field} name="phone" type="tel" required autoComplete="tel" pattern={String.raw`[0-9+ \(\)\-]{10,18}`} title="Enter a valid phone number" placeholder="Phone" aria-label="Phone" />
            <input className={field} name="city" required autoComplete="address-level2" placeholder="City" aria-label="City" />
            <textarea className={field} name="message" required rows={3} placeholder="What do you need?" aria-label="Message" />
            <label className="block rounded-2xl border border-dashed border-white/20 p-4 text-sm text-neutral-400 cursor-pointer">
              {fileName || `Attach a JPG, PNG, PDF or DWG (optional, up to ${maxEnquiryFileMB} MB)`}
              <input type="file" name="file" accept=".jpg,.jpeg,.png,.pdf,.dwg" className="sr-only" onChange={e => setFileName(e.target.files?.[0]?.name || '')} />
            </label>
            {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
            <EnquirySubmit pending={pending} wrapperClassName="w-full" className="min-h-12 w-full rounded-2xl bg-[#295bff] px-6 py-3 font-medium text-white hover:bg-[#204adc]">
              Send enquiry
            </EnquirySubmit>
            <p className="text-center text-xs text-neutral-500">By sending, you accept our <Link to="/privacy" className="underline">privacy policy</Link>.</p>
          </form>
        )}
        {onOpenConsultationModal && (
          <button type="button" onClick={onOpenConsultationModal} className="mx-auto mt-5 block min-h-11 rounded-full border border-white/20 px-6 text-sm text-white hover:bg-white/10">
            Book a consultation
          </button>
        )}
        <p className="mt-4 text-center text-xs text-neutral-500">ACP cladding is available in Delhi NCR only.</p>
        <div className="mt-8 rounded-3xl border border-white/15 p-6">
          <h2 className="text-xl font-light">Visit our office</h2>
          <address className="mt-2 not-italic text-neutral-400">M2/31, DLF Phase-2, Gurugram, Haryana</address>
          <iframe title="Office location map" loading="lazy" src="https://www.google.com/maps?q=M2%2F31%2C+DLF+Phase+2%2C+Gurugram%2C+Haryana&output=embed" className="mt-4 w-full h-56 rounded-2xl border-0" />
          <a href="https://www.google.com/maps/search/?api=1&query=M2%2F31%2C+DLF+Phase+2%2C+Gurugram%2C+Haryana" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block py-2 text-sm underline">Get directions</a>
          <p className="mt-3 text-sm text-neutral-500">Plants in Sonipat: Nathupur (metal) and Rai Industrial Area (WPC).</p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-x-6 text-sm text-neutral-400">
          <a className="py-2" href="tel:+917062163040">+91 70621 63040</a>
          <a className="py-2" href="tel:+917683031828">+91 76830 31828</a>
          <a className="py-2" href="mailto:metaarc@gmail.com">metaarc@gmail.com</a>
        </div>
      </div>
    </div>
  );
}
