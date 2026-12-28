import { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import EnquirySubmit from '../components/EnquirySubmit';
import { submitEnquiry } from '../lib/enquiry';
import { Link } from 'react-router-dom';

const areas = ['Delhi', 'Gurugram', 'Noida', 'Faridabad', 'Ghaziabad'];
const details = [
  ['What we do', 'Custom ACP elevation fabrication and cassette execution, and exterior HPL compact rain-screens.'],
  ['Grades', 'Class A2 and B-s1 fire-retardant ACP. EN-438 certified exterior HPL.'],
  ['How to start', 'Send your drawing or a site photo with your location. We review it and contact you.'],
];

export default function AcpPage() {
  const [demandCity, setDemandCity] = useState('Delhi');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sqft, setSqft] = useState('');
  const [finishRequirement, setFinishRequirement] = useState('');
  const [loading, setLoading] = useState(false);
  const submittingRef = useRef(false);
  const [error,setError]=useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;
    submittingRef.current = true;
    setError('');
    setLoading(true);
    try {await submitEnquiry({name,phone,city:demandCity,sqft,message:finishRequirement,source:'ACP quotation',materialInterest:'ACP / HPL'});setSubmitted(true);}
    catch(error){setError(error instanceof Error ? error.message : 'Unable to save enquiry.');}
    finally { submittingRef.current = false; setLoading(false); }
  };

  return (
    <div className="bg-black text-white min-h-screen px-5 pt-32 pb-20">
      <div className="max-w-3xl mx-auto text-center">
        <p className="inline-block rounded-full border border-[#295bff] px-4 py-2 text-xs uppercase tracking-widest">Delhi NCR region only</p>
        <h1 className="mt-6 text-4xl md:text-6xl font-light">ACP &amp; HPL elevation</h1>
        <p className="mt-4 text-neutral-400">ACP support is available only in the NCR region. We do not take up ACP work outside it.</p>
        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {areas.map(a => <li key={a} className="rounded-full border border-white/15 px-4 py-2 text-sm">{a}</li>)}
        </ul>
        <dl className="mt-10 text-left">
          {details.map(([term, text]) => (
            <div key={term} className="grid md:grid-cols-[1fr_2fr] gap-2 border-t border-white/10 py-5">
              <dt className="text-white">{term}</dt>
              <dd className="text-neutral-400">{text}</dd>
            </div>
          ))}
        </dl>
        <section className="mt-8 text-left rounded-3xl border border-white/15 p-5 sm:p-8" aria-label="ACP quotation">
          <h2 className="mb-5 text-2xl font-light">Enquire for NCR</h2>
              {!submitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
{error && <p role="alert" className="text-sm text-red-300">{error}</p>}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Architect / Builder Name"
                        className="w-full bg-[#161410] border border-[#2B2319] focus:border-amber-400 rounded-lg px-4 py-3 text-xs text-white placeholder-[#5A5248] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1.5">
                        Phone Number (NCR)
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 Phone Number"
                        className="w-full bg-[#161410] border border-[#2B2319] focus:border-amber-400 rounded-lg px-4 py-3 text-xs text-white placeholder-[#5A5248] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1.5">
                        NCR Project Location
                      </label>
                      <select
                        value={demandCity}
                        onChange={(e) => setDemandCity(e.target.value)}
                        className="w-full bg-[#161410] border border-[#2B2319] focus:border-amber-400 rounded-lg px-4 py-3 text-xs text-white focus:outline-none"
                      >
                        <option value="Delhi">Delhi (South, Central, West, North)</option>
                        <option value="Gurugram">Gurugram (Golf Course Rd, Cyber City)</option>
                        <option value="Noida">Noida &amp; Greater Noida Expressway</option>
                        <option value="Faridabad">Faridabad</option>
                        <option value="Ghaziabad">Ghaziabad</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1.5">
                        Approximate Façade Area
                      </label>
                      <input
                        type="text"
                        value={sqft}
                        onChange={(e) => setSqft(e.target.value)}
                        placeholder="e.g. 2,500 sq.ft. / 10,000 sq.ft."
                        className="w-full bg-[#161410] border border-[#2B2319] focus:border-amber-400 rounded-lg px-4 py-3 text-xs text-white placeholder-[#5A5248] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1.5">
                      Required Material &amp; Finish Demand
                    </label>
                    <textarea
                      rows={3}
                      value={finishRequirement}
                      onChange={(e) => setFinishRequirement(e.target.value)}
                      placeholder="Specify required ACP sheet thickness (3mm/4mm), fire rating (Class A2 / FR), tone (Metallic, Matte, Woodgrain), or HPL rainscreen specifications..."
                      className="w-full bg-[#161410] border border-[#2B2319] focus:border-amber-400 rounded-lg px-4 py-3 text-xs text-white placeholder-[#5A5248] focus:outline-none resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <EnquirySubmit pending={loading} wrapperClassName="w-full sm:w-auto" className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 text-black font-medium text-xs uppercase tracking-wider transition-all shadow-md inline-flex items-center justify-center gap-2">
                      <span>Transmit NCR Demand</span>
                      <ArrowRight size={14} />
                    </EnquirySubmit>

                    <Link
                      to="/send-a-drawing"
                      className="text-xs font-mono text-amber-300 hover:underline inline-flex items-center gap-1"
                    >
                      <span>Have a drawing? Upload elevation brief ↗</span>
                    </Link>
                  </div>
                </form>
              ) : (
                <div className="py-10 text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-3">
                    <CheckCircle2 size={24} />
                  </div>
                  <h3 className="text-xl font-light text-white mb-2">Demand Received</h3>
                  <p className="text-xs text-[#A3A3A3] max-w-sm mx-auto leading-relaxed font-light mb-4">
                    Thank you, <span className="text-white">{name}</span>. Your specification demand for{' '}
                    <span className="text-amber-300">{demandCity}</span> has been routed to our regional elevation desk in DLF Phase 2.
                  </p>
                  <p className="text-[11px] font-mono text-[#737373]">
                    Our engineers will contact you at {phone} within 24 hours.
                  </p>
                </div>
              )}
        </section>
      </div>
    </div>
  );
}
