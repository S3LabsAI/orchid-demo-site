import Link from "next/link";
import { OrchidLogo } from "@/components/orchid-logo";
import { demo, nav } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-night pt-14 pb-10 text-haze">
      <div className="wrap flex flex-col gap-9">
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
          <Link href={demo()} aria-label="Orchid Agency Group, home">
            <OrchidLogo />
          </Link>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-[15px] font-medium text-mist">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="transition-colors duration-150 hover:text-paper">
                {item.label}
              </Link>
            ))}
            <a href="#quote" className="transition-colors duration-150 hover:text-paper">
              Contact
            </a>
          </nav>
        </div>
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2.5 border-t border-orchid-200/20 pt-6 text-sm">
          <p>© 2026 Orchid Agency Group Inc. All rights reserved.</p>
          <p className="flex gap-6">
            <a href="https://orchidag.com/privacy" className="transition-colors duration-150 hover:text-paper">
              Privacy
            </a>
            <a href="https://orchidag.com/terms-of-service" className="transition-colors duration-150 hover:text-paper">
              Terms
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
