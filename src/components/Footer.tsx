import Image from "next/image";

export default function Footer() {
  return (
    <footer id="contact" className="w-full py-20 px-6 md:px-12 bg-[#f5f5f7] border-t border-black/5">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          {/* Logo */}
          <div className="col-span-2 md:col-span-1 space-y-6">
            <div className="flex items-center gap-2">
              <Image
                src="/assets/logo-icon.png"
                alt="Othello Twist Logo"
                width={24}
                height={24}
                className="h-6 w-6 object-contain opacity-80"
              />
              <span className="text-sm font-semibold tracking-tight text-[#1d1d1f]">
                Othello Twist
              </span>
            </div>
          </div>

          {/* Shop */}
          <div className="flex flex-col gap-3">
            <h4 className="text-[#1d1d1f] text-[12px] font-semibold uppercase tracking-wider mb-2">Shop</h4>
            <a href="#" className="text-[#424245] text-[12px] hover:underline">Grinders</a>
            <a href="#" className="text-[#424245] text-[12px] hover:underline">Accessories</a>
            <a href="#" className="text-[#424245] text-[12px] hover:underline">Bundles</a>
          </div>

          {/* Support */}
          <div className="flex flex-col gap-3">
            <h4 className="text-[#1d1d1f] text-[12px] font-semibold uppercase tracking-wider mb-2">Support</h4>
            <a href="#" className="text-[#424245] text-[12px] hover:underline">Contact Us</a>
            <a href="#" className="text-[#424245] text-[12px] hover:underline">Shipping</a>
            <a href="#" className="text-[#424245] text-[12px] hover:underline">Warranty</a>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-3">
            <h4 className="text-[#1d1d1f] text-[12px] font-semibold uppercase tracking-wider mb-2">Company</h4>
            <a href="#" className="text-[#424245] text-[12px] hover:underline">About Othello</a>
            <a href="#" className="text-[#424245] text-[12px] hover:underline">Our Story</a>
            <a href="#" className="text-[#424245] text-[12px] hover:underline">Sustainability</a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-black/10 text-[11px] text-[#86868b] space-y-2">
          <p>Copyright &copy; 2026 Othello Twist. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline border-l border-black/20 pl-4">Terms of Use</a>
            <a href="#" className="hover:underline border-l border-black/20 pl-4">Sales Policy</a>
            <a href="#" className="hover:underline border-l border-black/20 pl-4">Legal</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
