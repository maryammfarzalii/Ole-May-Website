import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/data/navigation";
import { Mail, Phone } from "lucide-react";

const InstagramIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const YoutubeIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon
      points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
      fill="currentColor"
      stroke="none"
    />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Image
              src="https://olefk.com/wp-content/uploads/2017/08/ole-logo-color-mobile.png"
              alt="Ole Football Academy"
              width={160}
              height={100}
              className="h-16 w-auto object-contain mb-5"
            />
            <p className="text-ole-gray text-sm leading-relaxed mb-6">
              Ole Football Academy — One Big Family. Bringing the European
              football experience to Bahrain.
            </p>
            <p className="text-ole-gray/60 text-xs font-heading font-semibold tracking-widest uppercase">
              People • Passion • Pride
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-ole-red font-heading font-bold uppercase tracking-widest text-sm mb-5">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-ole-gray hover:text-ole-red text-sm transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-ole-red font-heading font-bold uppercase tracking-widest text-sm mb-5">
              Contact Us
            </h3>
            <div className="flex flex-col gap-3 text-sm text-ole-gray">
              <a
                href="mailto:info@olefk.com"
                className="flex items-center gap-2 hover:text-ole-red transition-colors"
              >
                <Mail size={16} className="text-ole-red flex-shrink-0" />
                info@olefk.com
              </a>
              <a
                href="tel:+97332226969"
                className="flex items-center gap-2 hover:text-ole-red transition-colors"
              >
                <Phone size={16} className="text-ole-red flex-shrink-0" />
                +973 3222 6969 (Bahrain)
              </a>
              <div className="flex items-center gap-3 mt-2">
                <a
                  href="https://www.instagram.com/olefk.bh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ole-gray hover:text-ole-red transition-colors"
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ole-gray hover:text-ole-red transition-colors"
                  aria-label="YouTube"
                >
                  <YoutubeIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-ole-gray/60 text-xs">
            © {new Date().getFullYear()} Ole Sports. All rights reserved.
          </p>
          <p className="text-ole-gray/60 text-xs">
            Serbia · Bahrain · Côte d&apos;Ivoire
          </p>
        </div>
      </div>
    </footer>
  );
}
