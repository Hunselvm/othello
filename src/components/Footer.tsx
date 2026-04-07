import Image from "next/image";

export default function Footer() {
  return (
    <footer id="contact" className="w-full py-20 px-6 md:px-12 bg-[#f5f5f7] border-t border-black/5">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          {/* Logo */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <div className="flex items-start gap-2">
              <Image
                src="/assets/logo-icon.png"
                alt="Othello Twist Logo"
                width={20}
                height={20}
                className="h-5 w-5 object-contain opacity-70"
              />
              <span className="text-[13px] font-medium tracking-tight text-[#1d1d1f]">
                Othello
              </span>
            </div>
            <div className="space-y-1.5 text-[#424245] text-[13px] leading-relaxed">
              <p>Nederland | Budel</p>
              <p><a href="tel:+31645904670" className="hover:text-[#1d1d1f] transition-colors">(+31) 06 45 90 46 70</a></p>
              <p><a href="mailto:Othellotwist@gmail.com" className="hover:text-[#1d1d1f] transition-colors">Othellotwist@gmail.com</a></p>
            </div>
          </div>

          {/* Shop */}
          <div className="flex flex-col gap-2.5">
            <h4 className="text-[#1d1d1f] text-[11px] font-semibold uppercase tracking-[0.15em]">Buy</h4>
            <a href="#products" className="text-[#424245] text-[13px] hover:text-[#1d1d1f] transition-colors">Grinders</a>
          </div>

          {/* Support */}
          <div className="flex flex-col gap-2.5">
            <h4 className="text-[#1d1d1f] text-[11px] font-semibold uppercase tracking-[0.15em]">Service &amp; FAQ</h4>
            <a href="#why-othello" className="text-[#424245] text-[13px] hover:text-[#1d1d1f] transition-colors">Contact</a>
            <a href="#contact" className="text-[#424245] text-[13px] hover:text-[#1d1d1f] transition-colors">Shipping</a>
            <a href="#contact" className="text-[#424245] text-[13px] hover:text-[#1d1d1f] transition-colors">Return policy</a>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-2.5">
            <h4 className="text-[#1d1d1f] text-[11px] font-semibold uppercase tracking-[0.15em]">About</h4>
            <a href="#story" className="text-[#424245] text-[13px] hover:text-[#1d1d1f] transition-colors">Our story</a>
            <a href="#why-othello" className="text-[#424245] text-[13px] hover:text-[#1d1d1f] transition-colors">2 Years of Testing</a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-black/10 text-[11px] text-[#86868b] flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <p>Copyright &copy; 2026 Othello. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
                <a href="#" className="hover:underline">Privacy policy</a>
                <a href="#" className="hover:underline">Terms of service</a>
                <a href="#" className="hover:underline">Return policy</a>
                <a href="#" className="hover:underline">Shipping policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
