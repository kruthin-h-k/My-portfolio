import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

const socialLinks = [
  {
    icon: FaGithub,
    href: "https://github.com/kruthin-h-k",
    label: "GitHub",
  },

  {
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/kruthin-h-k-661ab1157/",
    label: "LinkedIn",
  },

  {
    icon: FaEnvelope,
    href: "mailto:kruthin10hk@gmail.com?subject=Portfolio%20Inquiry",
    label: "Gmail",
  },

  {
    icon: FaPhone,
    href: "tel:+916360112730",
    label: "Phone",
  },
];

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Copyright */}
          <div className="flex justify-center gap-5 items-center text-center md:text-left">
            <a href="#" className="text-xl font-bold tracking-tight">
              <img
                src="/projects/logo-k.png"
                alt="Logo"
                className="w-10 h-10"
              />
            </a>
            <p className="text-sm text-muted-foreground mt-2">
              © {currentYear} Kruthin HK. All rights reserved.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
