import Link from "next/link";
import { navigation, offices } from "@/lib/data";
import { copy } from "@/lib/copy";
import { Linkedin, Twitter, Github, Mail } from "lucide-react";

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  LinkedIn: Linkedin,
  Twitter: Twitter,
  GitHub: Github,
};

export function Footer() {
  return (
    <footer className="bg-surface-dark text-white" role="contentinfo">
      <div className="section-container py-16 lg:py-20">
        {/* Main Footer Content */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="inline-flex items-center gap-2 text-xl font-bold">
              <div className="relative h-8 w-8">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-data-blue to-teal" />
                <div className="absolute inset-[2px] rounded-[6px] bg-surface-dark flex items-center justify-center">
                  <span className="text-sm font-bold text-white">D</span>
                </div>
              </div>
              <span>DataQuor</span>
            </Link>
            <p className="text-slate-400 max-w-md">
              {copy.footer.tagline}
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {navigation.social.map((item) => {
                const Icon = socialIcons[item.name] || Mail;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                    aria-label={item.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links Columns */}
          <div className="grid gap-8 sm:grid-cols-3">
            {/* Solutions */}
            <div>
              <h3 className="font-semibold mb-4">Solutions</h3>
              <ul className="space-y-3">
                {navigation.footer.solutions.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-white transition-colors text-sm"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Platform */}
            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-3">
                {navigation.footer.platform.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-white transition-colors text-sm"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-3">
                {navigation.footer.company.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-white transition-colors text-sm"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Office Locations */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <h3 className="font-semibold mb-6">Global Offices</h3>
          <div className="grid gap-6 sm:grid-cols-3">
            {offices.map((office) => (
              <div key={office.city} className="text-sm">
                <p className="font-medium text-white">{office.city}</p>
                <p className="text-slate-400">{office.address}</p>
                <p className="text-slate-400">{office.country}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            {copy.footer.copyright}
          </p>
          <div className="flex items-center gap-6">
            {navigation.footer.legal.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-slate-400 hover:text-white transition-colors text-sm"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

