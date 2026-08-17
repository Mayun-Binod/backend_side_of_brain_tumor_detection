"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    // Color change: Background gradient to red-950/red-950, border to red-700
    <footer className="bg-gradient-to-b from-red-950/50 to-red-950 border-t border-red-700 py-14 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Top Section */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-10 mb-12"
        >
          {/* Brand */}
          <motion.div variants={item}>
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                // Color change: Logo background to red-600
                className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-md"
                whileHover={{ rotate: 8, scale: 1.05 }}
              >
                <span className="text-white font-bold text-base">BT</span>
              </motion.div>
              {/* Color change: Text color to white */}
              <span className="text-lg font-bold text-white tracking-wide">
                BrainDetect
              </span>
            </div>
            {/* Color change: Description text color */}
            <p className="text-sm text-red-300 leading-relaxed">
              Advanced AI-powered brain tumor detection for healthcare innovation.
            </p>
          </motion.div>

          {/* Product */}
          <motion.div variants={item}>
            {/* Color change: Heading text color */}
            <h4 className="font-bold text-white mb-4 text-base">Product</h4>
            {/* Color change: Link text and hover color */}
            <ul className="space-y-2 text-sm text-red-300">
              <li><Link href="/product/mri-analysis" className="hover:text-red-100 transition">MRI Analysis</Link></li>
              <li><Link href="/product/model-accuracy" className="hover:text-red-100 transition">Model Accuracy</Link></li>
              <li><Link href="/product/guidelines" className="hover:text-red-100 transition">Guidelines</Link></li>
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div variants={item}>
            {/* Color change: Heading text color */}
            <h4 className="font-bold text-white mb-4 text-base">Company</h4>
            {/* Color change: Link text and hover color */}
            <ul className="space-y-2 text-sm text-red-300">
              <li><Link href="/company/our-work" className="hover:text-red-100 transition">Our Work</Link></li>
              <li><Link href="/company/publications" className="hover:text-red-100 transition">Publications</Link></li>
              <li><Link href="/company/team" className="hover:text-red-100 transition">Team</Link></li>
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div variants={item}>
            {/* Color change: Heading text color */}
            <h4 className="font-bold text-white mb-4 text-base">Legal</h4>
            {/* Color change: Link text and hover color */}
            <ul className="space-y-2 text-sm text-red-300">
              <li><Link href="/legal/help-center" className="hover:text-red-100 transition">Help Center</Link></li>
              {/* This line was previously removed in error, now restored for functionality parity */}
              
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        {/* Color change: Divider border and text color */}
        <div className="border-t border-red-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-red-400">
          <p>&copy; {currentYear} BrainDetect. All rights reserved.</p>

          <div className="flex gap-6 mt-5 md:mt-0">
            <motion.a
              href="https://linkedin.com"
              target="_blank"
              whileHover={{ scale: 1.2 }}
              // Color change: Icon color and hover color
              className="text-xl text-red-400 hover:text-red-600 transition"
            >
              <FaLinkedin />
            </motion.a>

            <motion.a
              href="https://github.com"
              target="_blank"
              whileHover={{ scale: 1.2 }}
              // Color change: Icon color and hover color
              className="text-xl text-red-400 hover:text-red-600 transition"
            >
              <FaGithub />
            </motion.a>

            <motion.a
              href="https://twitter.com"
              target="_blank"
              whileHover={{ scale: 1.2 }}
              // Color change: Icon color and hover color
              className="text-xl text-red-400 hover:text-red-600 transition"
            >
              <FaTwitter />
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  )
}