import { Truck, Facebook, Twitter, Linkedin, Instagram, MapPin, Phone, Mail } from "lucide-react"

const footerLinks = {
  services: [
    { name: "Heavy Haul", href: "#" },
    { name: "Freight Shipping", href: "#" },
    { name: "Express Delivery", href: "#" },
    { name: "Secure Transport", href: "#" },
  ],
  company: [
    { name: "About Us", href: "#about" },
    { name: "Our Fleet", href: "#fleet" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ],
  support: [
    { name: "Track Shipment", href: "#" },
    { name: "Get Quote", href: "#" },
    { name: "FAQs", href: "#" },
    { name: "Terms of Service", href: "#" },
  ],
}

const socialLinks = [
  { icon: Facebook, href: "#" },
  { icon: Twitter, href: "#" },
  { icon: Linkedin, href: "#" },
  { icon: Instagram, href: "#" },
]

export function Footer() {
  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand - Updated to SKY HEIGHTS TRANSPORT LLC */}
          <div className="lg:col-span-2 space-y-6">
            <a href="#home" className="flex items-center gap-3">
              <Truck className="h-10 w-10 text-primary" />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-foreground tracking-tight">SKY HEIGHTS TRANSPORT</span>
                <span className="text-[10px] text-primary font-medium tracking-wider">LLC</span>
              </div>
            </a>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              <strong className="text-foreground">SKY HEIGHTS TRANSPORT LLC</strong> - Your trusted partner in heavy
              trucking and logistics. Moving your business forward with reliability and excellence.
            </p>

            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Meydan Free Zone Authority, Dubai, UAE</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <span>+971 50 708 8334</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <span>+971 52 578 6820</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <span>info@skyheightstransport.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom - Updated copyright */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">© 2026 SKY HEIGHTS TRANSPORT LLC. All rights reserved.</p>
          <p className="text-sm text-muted-foreground">
            <a href="https://skyheightstransport.com" className="hover:text-primary transition-colors font-medium">
              skyheightstransport.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
