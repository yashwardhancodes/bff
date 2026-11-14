'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X, Download } from 'lucide-react'
import brandIcon from '@/app/icon.png'

const NAV_LINKS: [string, string][] = [
  ['/', 'Home'],
  ['/#about', 'About'],
  ['/frozen-vegetables', 'Products'],
  ['/#export', 'Export'],
  ['/certifications', 'Certifications'],
  ['/blog', 'Blog'],
  ['/#contact', 'Contact'],
]

export default function SiteNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm border-b border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-3">
            <Image src={brandIcon} alt="Baliraja Farm Fresh Logo" width={48} height={48} className="rounded-full" />
            <span className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight">Baliraja Farm Fresh</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {NAV_LINKS.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className={
                  label === 'Export'
                    ? 'text-amber-600 font-semibold hover:text-amber-700 transition-colors text-sm'
                    : 'text-gray-700 hover:text-amber-600 transition-colors text-sm'
                }
              >
                {label}
              </Link>
            ))}
            <a
              href="/Baliraja.pdf"
              download="Baliraja_Farm_Fresh_Brochure.pdf"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm px-4 py-2 rounded-md transition-colors"
            >
              <Download className="h-4 w-4" /> Download Brochure
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-amber-600"
              type="button"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              {NAV_LINKS.map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  className="block px-3 py-2 text-gray-700 hover:text-amber-600 text-sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                </Link>
              ))}
              <a
                href="/Baliraja.pdf"
                download="Baliraja_Farm_Fresh_Brochure.pdf"
                className="flex items-center justify-center gap-2 w-full mt-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm px-4 py-2.5 rounded-md transition-colors"
              >
                <Download className="h-4 w-4" /> Download Brochure
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
