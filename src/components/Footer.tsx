'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#0f172a] text-white py-16 px-8">
      <div className="container mx-auto">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#1e3a8a] flex items-center justify-center font-bold text-lg">
                PR
              </div>
              <span className="font-bold text-lg">Prateek Rao</span>
            </div>
            <p className="text-gray-400">
              Product Manager specializing in AI-powered solutions and data analytics.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Navigation</h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', href: '#' },
                { label: 'Projects', href: '#projects' },
                { label: 'Experience', href: '#experience' },
                { label: 'Skills', href: '#skills' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#60a5fa] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Social</h4>
            <ul className="space-y-2">
              {[
                { label: 'GitHub', href: 'https://github.com/prateekrao17', icon: Github },
                { label: 'LinkedIn', href: 'https://linkedin.com/in/prateek-rao-9b2a43285', icon: Linkedin },
                { label: 'Email', href: 'mailto:theprateekrao17@gmail.com', icon: Mail },
              ].map((link) => {
                const Icon = link.icon
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-[#60a5fa] transition-colors flex items-center gap-2"
                    >
                      <Icon size={16} />
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Quick Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Resume', href: '/resume.pdf' },
                { label: 'GitHub', href: 'https://github.com/prateekrao17' },
                { label: 'LinkedIn', href: 'https://linkedin.com/in/prateek-rao-9b2a43285' },
                { label: 'Credly', href: '#' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#60a5fa] transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <motion.div
            className="flex flex-col md:flex-row items-center justify-between gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-400 text-center md:text-left">
              © {currentYear} Prateek Rao. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
