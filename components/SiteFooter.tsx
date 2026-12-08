import Image from 'next/image'
import Link from 'next/link'
import { FaWhatsapp, FaLinkedin, FaInstagram, FaFacebook } from 'react-icons/fa'
import brandIcon from '@/app/icon.png'

// Same design as the footer on the homepage and product pages.
export default function SiteFooter() {
  return (
    <footer className="bg-black text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <Link href="/" className="flex items-center gap-3">
            <Image src={brandIcon} alt="Baliraja Farm Fresh Logo" width={40} height={40} className="rounded-full" />
            <span className="text-lg font-bold text-white">Baliraja Farm Fresh</span>
          </Link>
          <div className="flex space-x-4">
            <a href="https://wa.me/917559258750" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="WhatsApp">
              <FaWhatsapp size={22} />
            </a>
            <a href="https://www.linkedin.com/company/baliraja-farm-fresh" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="LinkedIn">
              <FaLinkedin size={22} />
            </a>
            <a href="https://www.instagram.com/balirajafarmfresh/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
              <FaInstagram size={22} />
            </a>
            <a href="https://www.facebook.com/profile.php?id=61597138179367" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook">
              <FaFacebook size={22} />
            </a>
          </div>
          <p className="text-gray-400 text-sm">© 2026 BFF Frozen Corns — Baliraja Farm Fresh. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
