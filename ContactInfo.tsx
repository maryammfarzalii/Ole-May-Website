import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const YoutubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" />
  </svg>
);

const CONTACT_ITEMS = [
  {
    icon: Mail,
    label: "Email",
    content: (
      <a href="mailto:info@olefk.com" className="text-white hover:text-white/80 transition-colors text-sm">
        info@olefk.com
      </a>
    ),
  },
  {
    icon: Phone,
    label: "Phone — Bahrain",
    content: (
      <a href="tel:+97332226969" className="text-white hover:text-white/80 transition-colors text-sm">
        +973 3222 6969
      </a>
    ),
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    content: (
      <div className="space-y-1.5 text-sm">
        <p className="text-white/80">Bahrain: <a href="https://wa.me/97339997787" className="text-white hover:text-white/80 transition-colors">+973 3999 7787</a></p>
        <p className="text-white/80">Serbia: <a href="https://wa.me/38162850774" className="text-white hover:text-white/80 transition-colors">+381 62 850774</a></p>
        <p className="text-white/80">Ivory Coast: <a href="https://wa.me/22507681220275" className="text-white hover:text-white/80 transition-colors">+225 07 6812 0275</a></p>
      </div>
    ),
  },
  {
    icon: MapPin,
    label: "Location",
    content: (
      <p className="text-white/80 text-sm leading-relaxed">
        Riffa, Kingdom of Bahrain<br />
        <span className="text-white/50 text-xs">Also: Serbia · Côte d&apos;Ivoire</span>
      </p>
    ),
  },
];

export default function ContactInfo() {
  return (
    <div className="bg-ole-red text-white p-10 h-full flex flex-col">
      {/* Header */}
      <div className="mb-8">
        <span className="text-white/60 font-heading font-semibold text-xs uppercase tracking-[0.2em] block mb-2">
          Reach out directly
        </span>
        <h3 className="font-heading font-normal text-2xl uppercase tracking-wide mb-3">
          Get In Touch
        </h3>
        <div className="h-0.5 w-10 bg-white/50" />
      </div>

      {/* Contact items */}
      <div className="space-y-6 flex-1">
        {CONTACT_ITEMS.map(({ icon: Icon, label, content }) => (
          <div key={label} className="flex items-start gap-4">
            <div className="w-10 h-10 bg-white/15 border border-white/20 flex items-center justify-center flex-shrink-0 rounded">
              <Icon size={16} className="text-white" />
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-widest mb-1.5 font-heading font-semibold">
                {label}
              </p>
              {content}
            </div>
          </div>
        ))}
      </div>

      {/* Social + bottom accent */}
      <div className="pt-6 border-t border-white/20 mt-6">
        <p className="text-white/50 text-xs uppercase tracking-widest mb-3 font-heading font-semibold">
          Follow Us
        </p>
        <div className="flex gap-3">
          <a
            href="https://www.instagram.com/olefk.bh"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 bg-white/15 border border-white/20 hover:bg-white/25 flex items-center justify-center transition-colors rounded"
            aria-label="Instagram"
          >
            <InstagramIcon />
          </a>
          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 bg-white/15 border border-white/20 hover:bg-white/25 flex items-center justify-center transition-colors rounded"
            aria-label="YouTube"
          >
            <YoutubeIcon />
          </a>
        </div>
      </div>
    </div>
  );
}
