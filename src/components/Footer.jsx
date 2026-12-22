import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { SSLogoSeal, HalalSeal } from './BrandSeals';
import { BRAND_INFO } from '../data/brandData';

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export default function Footer({ onOpenCatering, onReplayIntro, onOpenFounder }) {
  return (
    <footer className="bg-obsidian-texture text-neutral-300 border-t-4 border-[#B81422]">
      <div className="w-full max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-14 sm:py-18">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Seals */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <SSLogoSeal className="w-14 h-14 shrink-0" />
              <HalalSeal className="w-12 h-12 shrink-0" />
              <img
                src="./images/ss-mascot.png"
                alt="SS Chef Mascot"
                className="h-16 w-auto object-contain shrink-0 drop-shadow-[0_6px_12px_rgba(0,0,0,0.6)]"
              />
            </div>
            <h3 className="font-display text-white font-bold text-xl">
              {BRAND_INFO.name}®
            </h3>
            <p className="text-xs font-bold tracking-widest uppercase text-[#F5C518] mt-1">
              {BRAND_INFO.tagline}
            </p>
            <p className="text-sm text-neutral-400 leading-relaxed mt-3">
              Chennai’s iconic destination for authentic Hyderabadi Dum Biryani, Bucket Biryani feasts, SS Halal Fried Chicken, and royal wedding catering since 1998.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-slab font-bold text-white text-base mb-4 pb-2 border-b border-white/10">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Our Heritage (About)', href: '#about' },
                { label: 'Our Speciality', href: '#speciality' },
                { label: 'Bucket Biryani Builder', href: '#buckets' },
                { label: 'Full Online Menu', href: '#menu' },
                { label: '30 Outlets & Locations', href: '#outlets' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#F5C518] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="text-[#B81422]">›</span>
                    {link.label}
                  </a>
                </li>
              ))}
              {onOpenFounder && (
                <li>
                  <button
                    onClick={onOpenFounder}
                    className="hover:text-[#F5C518] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span className="text-[#B81422]">›</span>
                    Founder &amp; Awards
                  </button>
                </li>
              )}
              <li>
                <button
                  onClick={onOpenCatering}
                  className="hover:text-[#F5C518] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="text-[#B81422]">›</span>
                  Wedding Catering Quote
                </button>
              </li>
              {onReplayIntro && (
                <li>
                  <button
                    onClick={onReplayIntro}
                    className="hover:text-[#F5C518] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span className="text-[#B81422]">›</span>
                    Replay Intro Video
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Column 3: Opening Hours (Signature #F5C518 gold highlight!) */}
          <div>
            <h4 className="font-slab font-bold text-white text-base mb-4 pb-2 border-b border-white/10">
              Opening Hours
            </h4>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-[#F5C518] font-extrabold text-sm">
                <Clock className="w-4 h-4" />
                MON to SUN
              </div>
              <div className="text-white font-slab font-bold text-xl mt-1">
                11:00 AM – 11:00 PM
              </div>
              <p className="text-xs text-neutral-400 mt-1.5">
                Dine-in, Takeaway &amp; Bucket Delivery across all major Chennai locations.
              </p>
            </div>

            <div className="flex items-center gap-2.5 mt-5">
              <a
                href={BRAND_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#B81422] text-white flex items-center justify-center transition-colors"
              >
                <FacebookIcon />
              </a>
              <a
                href={BRAND_INFO.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#B81422] text-white flex items-center justify-center transition-colors"
              >
                <TwitterIcon />
              </a>
              <a
                href={BRAND_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#B81422] text-white flex items-center justify-center transition-colors"
              >
                <YoutubeIcon />
              </a>
            </div>
          </div>

          {/* Column 4: Corporate Office */}
          <div>
            <h4 className="font-slab font-bold text-white text-base mb-4 pb-2 border-b border-white/10">
              Corporate Office
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F5C518] shrink-0 mt-1" />
                <span>
                  <strong className="text-white block">{BRAND_INFO.legalName}</strong>
                  {BRAND_INFO.address}
                </span>
              </li>
              <li>
                <a
                  href={BRAND_INFO.phoneHref}
                  className="flex items-center gap-2.5 text-[#F5C518] font-extrabold text-base hover:underline"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  {BRAND_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="flex items-center gap-2.5 hover:text-[#F5C518] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#B81422] shrink-0" />
                  {BRAND_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-white/10 bg-black/50">
        <div className="w-full max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-400">
          <span>
            © {new Date().getFullYear()} <strong className="text-white">{BRAND_INFO.legalName}</strong> All Rights Reserved.
          </span>
          <span className="text-[#F5C518]/90 font-semibold">
            {BRAND_INFO.tagline} • Chennai’s Finest Since 1998
          </span>
        </div>
      </div>
    </footer>
  );
}
