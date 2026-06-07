import Link from "next/link";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  return (
    <footer className="w-full pt-16 pb-8 mt-auto bg-surface-container-low dark:bg-background border-t border-outline-variant/30">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1 flex flex-col gap-4">
            <Logo width={32} height={32} />
            <p className="text-body-md text-on-surface-variant max-w-sm mt-2">
              Connecting Alumni. Creating Opportunities. The premier global network for lifelong learning and career advancement.
            </p>
          </div>
          
          {/* Links 1 */}
          <div className="flex flex-col gap-3">
            <h4 className="text-label-lg font-bold text-on-surface uppercase tracking-wider mb-2">Platform</h4>
            <Link href="/login" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">Directory</Link>
            <Link href="/login" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">Job Board</Link>
            <Link href="/login" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">Mentorship</Link>
            <Link href="/login" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">Events</Link>
          </div>

          {/* Links 2 */}
          <div className="flex flex-col gap-3">
            <h4 className="text-label-lg font-bold text-on-surface uppercase tracking-wider mb-2">Company</h4>
            <Link href="/about" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">About Us</Link>
            <Link href="/contact" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">Contact</Link>
            <Link href="/help" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">Help Center</Link>
            <Link href="/press" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">Press</Link>
          </div>

          {/* Links 3 */}
          <div className="flex flex-col gap-3">
            <h4 className="text-label-lg font-bold text-on-surface uppercase tracking-wider mb-2">Legal</h4>
            <Link href="/privacy" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>

        <div className="pt-8 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-body-sm text-on-surface-variant text-center md:text-left">
            © {new Date().getFullYear()} Alumni Connect. All rights reserved.
          </p>
          <div className="flex gap-4">
            {/* Social Icons Placeholder */}
            <div className="w-8 h-8 rounded-full bg-surface-variant hover:bg-primary hover:text-white transition-colors flex items-center justify-center cursor-pointer">in</div>
            <div className="w-8 h-8 rounded-full bg-surface-variant hover:bg-primary hover:text-white transition-colors flex items-center justify-center cursor-pointer">tw</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
