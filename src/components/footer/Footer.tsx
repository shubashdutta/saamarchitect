const STUDIO_WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_STUDIO_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";
const STUDIO_PHONE_NUMBER =
  process.env.NEXT_PUBLIC_STUDIO_PHONE_NUMBER?.replace(/\D/g, "") ||
  STUDIO_WHATSAPP_NUMBER;
const STUDIO_EMAIL = process.env.NEXT_PUBLIC_STUDIO_EMAIL ?? "";
const LOCATION = "Janakpurdham, Nepal";

const FOOTER_LINKS = [
  { number: "01", label: "About", href: "#about" },
  { number: "02", label: "Why Us", href: "#why-choose-us" },
  { number: "03", label: "Inquire", href: "#project-inquiry" },
];

export default function Footer() {
  const whatsAppUrl = STUDIO_WHATSAPP_NUMBER
    ? `https://wa.me/${STUDIO_WHATSAPP_NUMBER}`
    : "";
  const callUrl = STUDIO_PHONE_NUMBER
    ? `tel:+${STUDIO_PHONE_NUMBER}`
    : "";

  return (
    <footer className="bg-[#16181A] text-[#F3F0EA]">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-14 sm:px-10 sm:pt-16 lg:px-16">
        <div className="grid gap-12 border-b border-[#F3F0EA]/15 pb-12 md:grid-cols-[1.3fr_0.8fr_1fr] md:gap-10">
          <div>
            <a
              href="#top"
              className="group inline-flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A65D3B]"
            >
              <span className="grid h-11 w-11 place-items-center border border-[#A65D3B]/60 text-sm font-medium tracking-[0.08em] text-[#B5895A] transition-colors group-hover:border-[#B5895A]">
                SA
              </span>
              <span>
                <span className="block text-sm font-semibold tracking-[0.13em]">
                  SAMIR ARCHITECTURE
                </span>
                <span className="mt-1 block text-[10px] uppercase tracking-[0.14em] text-[#F3F0EA]/50">
                  Architecture · Construction
                </span>
              </span>
            </a>
            <p className="mt-6 max-w-xs text-sm leading-6 text-[#F3F0EA]/65">
              Rooted in Janakpur. Built for the Tarai.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="text-[10px] font-medium uppercase tracking-[0.17em] text-[#B5895A]">
              Navigate
            </p>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.number}>
                  <a
                    href={link.href}
                    className="group inline-flex items-baseline gap-3 text-sm text-[#F3F0EA]/75 transition-colors hover:text-[#F3F0EA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A65D3B]"
                  >
                    <span className="text-[10px] tracking-[0.08em] text-[#A65D3B]">
                      {link.number}
                    </span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.17em] text-[#B5895A]">
              Visit / Contact
            </p>
            <p className="mt-5 text-sm text-[#F3F0EA]/80">{LOCATION}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-[#F3F0EA]/65">
              {whatsAppUrl && (
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[#B5895A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A65D3B]"
                >
                  WhatsApp
                </a>
              )}
              {callUrl && (
                <a
                  href={callUrl}
                  className="transition-colors hover:text-[#B5895A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A65D3B]"
                >
                  Call
                </a>
              )}
              {STUDIO_EMAIL && (
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="transition-colors hover:text-[#B5895A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A65D3B]"
                >
                  Email
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-6 text-xs text-[#F3F0EA]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Samir Architecture. All rights reserved.</p>
          <p className="text-[#F3F0EA]/40">Designed for place and purpose.</p>
          <a
            href="#top"
            className="w-fit text-[#F3F0EA]/75 transition-colors hover:text-[#B5895A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A65D3B]"
          >
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
