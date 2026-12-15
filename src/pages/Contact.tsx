import { Link } from "react-router-dom";
const Contact = () => (
  <main className="min-h-screen bg-[#0a0f1e] text-white px-6 py-24">
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-4xl md:text-5xl font-black">Contact Nawaz Builds</h1>
      <p className="text-white/70 text-lg">The fastest way to start is a strategy call. Tell us about your store and we will reply with exact next steps.</p>
      <ul className="space-y-3 text-white/80">
        <li>Email: <a href="mailto:info@nawazbuilds.com" className="text-[#f9a825]">info@nawazbuilds.com</a></li>
        <li>Phone and WhatsApp: <a href="tel:+923484755008" className="text-[#f9a825]">+92 348 4755008</a></li>
      </ul>
      <Link to="/strategy-call" className="inline-block rounded-full bg-[#f9a825] text-black font-bold px-6 py-3">Book a strategy call</Link>
    </div>
  </main>
);
export default Contact;
