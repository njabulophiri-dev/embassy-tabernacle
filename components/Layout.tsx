import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { siFacebook, siInstagram, siTiktok, siYoutube } from "simple-icons";

import { Mail, Menu, Phone, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { logo: "/images/embassy-kids/logo-nav.png", href: "/embassy-kids" },
  { label: "Giving", href: "/giving" },
  { label: "Events", href: "/events" },
  { label: "Sermons", href: "/sermons" },
];

export const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/18fKw2tafN/?mibextid=wwXIfr",
    Icon: siFacebook,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/embassy.tabernacle",
    Icon: siInstagram,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@embassytabernacle",
    Icon: siTiktok,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@EmbassyTabernacles",
    Icon: siYoutube,
  },
];

type LayoutProps = {
  children: React.ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isHome = router.pathname === "/";
  const isTransparentHeader = isHome && !isScrolled;

  const contactEmail = "embassy.tabernacle@gmail.com";
  const contactEmailHref = `mailto:${contactEmail}?subject=Hello%20Embassy%20Tabernacle`;

  const handleEmailClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.location.href = contactEmailHref;
    window.open(contactEmailHref, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <header
        className={`fixed inset-x-0 top-0 z-50 text-white transition-all duration-300 ${
          isTransparentHeader
            ? "border-b border-transparent bg-transparent shadow-none"
            : `border-b border-white/10 bg-royal-950/95 shadow-xl backdrop-blur`
        }`}
      >
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
            isScrolled ? "h-20" : "h-24"
          }`}
          aria-label="Main navigation"
        >
          <Link href="/" className="flex min-w-0 items-center">
            <Image
              src="/images/footer-logo.png"
              alt="Embassy Tabernacle"
              width={528}
              height={168}
              sizes="(min-width: 640px) 192px, 160px"
              className="h-auto w-36 max-w-[55vw] shrink-0 object-contain sm:w-44"
            />
          </Link>

          <div className="hidden items-center gap-8 xl:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center text-sm font-semibold text-white/85 transition hover:text-brightGold"
              >
                {link.logo ? (
                  <Image
                    src={link.logo}
                    alt="Embassy Kids"
                    width={1792}
                    height={353}
                    className="h-5 w-auto max-w-40 object-contain"
                  />
                ) : (
                  link.label
                )}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-4 xl:flex">
            <Link
              href="/contact"
              className="rounded-full bg-embassyGold px-6 py-3 text-sm font-bold text-white shadow-lg shadow-black/20 transition hover:bg-brightGold hover:text-royal-950"
            >
              Plan Your Sunday Visit
            </Link>
          </div>

          <button
            type="button"
            className="flex items-center gap-2 py-3 px-2
            text-white transition hover:text-brightGold xl:hidden"
            aria-label="Toggle navigation menu"
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="text-base font-semibold">Menu</span>
            {isMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </nav>

        <div
          id="mobile-navigation"
          className={`overflow-hidden border-t border-white/10 bg-royal-950 transition-all duration-300 xl:hidden ${
            isMenuOpen ? "max-h-96" : "max-h-0"
          }`}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 sm:px-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center rounded-xl px-3 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/10 hover:text-brightGold"
              >
                {link.logo ? (
                  <Image
                    src={link.logo}
                    alt="Embassy Kids"
                    width={1792}
                    height={353}
                    className="h-5 w-auto max-w-40 object-contain"
                  />
                ) : (
                  link.label
                )}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 rounded-full bg-embassyGold px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-brightGold hover:text-royal-950"
            >
              Plan Your Sunday Visit
            </Link>
          </div>
        </div>
      </header>

      <div className={isHome ? "" : "pt-20"}>{children}</div>

      <footer className="bg-royal-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
          <div>
            <Link href="/" className="inline-flex w-fit">
              <Image
                src="/images/footer-logo.png"
                alt="Embassy Tabernacle"
                width={528}
                height={168}
                sizes="192px"
                className="h-auto w-48 max-w-full object-contain"
              />
            </Link>
            <p className="mt-4 font-semibold text-brightGold">
              Raising Ambassadors rooted in Christ
            </p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
              We are a Bible-anchored, Christ-centered and
              <br />
              Spirit-led Church
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-bold">Quick Links</h2>
            <div className="mt-4 flex flex-col items-start gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center text-sm text-white/70 transition hover:text-brightGold"
                >
                  {link.logo ? (
                    <Image
                      src="/images/embassy-kids/logo-footer-balanced.png"
                      alt="Embassy Kids"
                      width={1713}
                      height={274}
                      sizes="96px"
                      className="h-auto w-24 object-contain"
                    />
                  ) : (
                    link.label
                  )}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-xl font-bold">Connect With Us</h2>
            <div className="mt-5 flex gap-3">
              {socialLinks.map(({ label, href, Icon }) => {
                const commonClasses =
                  "grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:-translate-y-1 hover:bg-embassyGold hover:text-royal-950";
                const content = (
                  <div
                    dangerouslySetInnerHTML={{ __html: Icon.svg }}
                    className="h-5 w-5 [&_path]:fill-white"
                  />
                );

                return href.startsWith("http") ? (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={commonClasses}
                    onClick={(e) => {
                      e.preventDefault();
                      window.open(href, "_blank", "noopener,noreferrer");
                    }}
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    key={label}
                    href={href}
                    aria-label={label}
                    className={commonClasses}
                  >
                    {content}
                  </Link>
                );
              })}
            </div>
            <div className="mt-5 flex flex-col items-start gap-3">
              <a
                href={contactEmailHref}
                onClick={handleEmailClick}
                className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-brightGold"
              >
                <Mail className="h-4 w-4" />
                {contactEmail}
              </a>
            </div>
            <div className="mt-5">
              <h2 className="font-serif text-xl font-bold">
                Prayer / Counseling
              </h2>
              <a
                href="tel:+27606026095"
                onClick={() => {
                  window.location.href = "tel:+27606026095";
                }}
                className="mt-4 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-brightGold"
              >
                <Phone className="h-4 w-4" />
                +27 (60) 602 6095
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-xl font-bold">Legal</h2>
            <div className="mt-4 flex flex-col items-start gap-3">
              <Link
                href="/privacy"
                className="text-sm text-white/70 transition hover:text-brightGold"
              >
                Privacy Notice
              </Link>
              <Link
                href="/giving-help"
                className="text-sm text-white/70 transition hover:text-brightGold"
              >
                Giving Information
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 px-4 py-6 text-center text-sm text-white/60">
          <p>© 2026 Embassy Tabernacle. All Rights Reserved.</p>
          <p className="mt-1">
            Developed by{" "}
            <Link
              href="https://zorya.co.za"
              className="font-semibold text-brightGold transition hover:text-white"
            >
              Zorya Studio
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
