"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, ChevronDown } from "lucide-react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/lib/store/auth.store"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const initialized = useAuthStore((s) => s.initialized)
  const [mounted, setMounted] = useState(false)

  const isAdmin = !!user?.is_admin
  // prefer explicit user_type then role for backward compatibility
  // Prefer `role` (we explicitly sync it on login/register) then fallback to user_type.
  const roleOrType = (user?.role ?? (user as any)?.user_type ?? '').toString()


  // Avoid rendering auth-dependent UI during SSR/initial hydration to prevent
  // mismatches between server and client HTML. Only show auth UI after mount.
  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    // Updated: Background to deep red/black, border to red-700
    <nav className="fixed top-0 w-full bg-red-950/95 backdrop-blur-sm border-b border-red-700 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            {/* Updated: Logo background to red-600 */}
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">BT</span>
            </div>
            {/* Updated: Text color to white/slate-50 */}
            <span className="font-bold text-lg text-slate-50 hidden sm:inline">BrainDetect</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {/* Updated: Text and hover color */}
            <Link href="#features" className="text-sm text-red-300 hover:text-red-50 transition">
              Features
            </Link>
            <Link href="#how-it-works" className="text-sm text-red-300 hover:text-red-50 transition">
              How It Works
            </Link>
            {/* Admins see Dashboard (home page). Non-admins: show Upload for regular users and Predictions for experts. */}
            {isAdmin ? (
              <Link
                href="/"
                className="text-sm text-red-300 hover:text-red-50 transition"
              >
                Dashboard
              </Link>
            ) : roleOrType === 'user' ? (
              <Link
                href={mounted && isAuthenticated ? "#upload" : "#"}
                onClick={(e) => !(mounted && isAuthenticated) && e.preventDefault()}
                // Updated: Text and hover color
                className={`text-sm ${(mounted && isAuthenticated) ? 'text-red-300 hover:text-red-50' : 'text-red-800 cursor-not-allowed'} transition`}
              >
                Upload
              </Link>
            ) : roleOrType === 'expert' ? (
              <Link
                href={mounted && isAuthenticated ? "/predictions" : "#"}
                onClick={(e) => !(mounted && isAuthenticated) && e.preventDefault()}
                // Updated: Text and hover color
                className={`text-sm ${(mounted && isAuthenticated) ? 'text-red-300 hover:text-red-50' : 'text-red-800 cursor-not-allowed'} transition`}
              >
                Predictions
              </Link>
            ) : null}

          
            {user?.role === 'user' && (
              <Link href="#about" className="text-sm text-red-300 hover:text-red-50 transition">
              About
            </Link>
            )}
          </div>

          {/* Auth Buttons / Profile */}
          <div className="hidden md:flex items-center gap-4">
            {/* During SSR/mount we render the non-authenticated view to match server HTML.
              After mount, the real `isAuthenticated` will be reflected. */}
            {!mounted || !initialized || !isAuthenticated || !user ? (
              <>
                <Link href="/auth/login" className="text-sm text-red-300 hover:text-red-50 transition">
                  Login
                </Link>
                {/* Updated: Button background color to red-600 */}
                <Link href="/auth/register" className="px-6 py-2 rounded-full bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition">
                  Register
                </Link>
              </>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  {/* Updated: Hover background color */}
                  <button className="flex items-center gap-2 p-1 rounded-md hover:bg-red-900 transition">
                    <Avatar>
                      <AvatarFallback>{user?.name?.[0] ?? 'U'}</AvatarFallback>
                    </Avatar>
                    {/* Updated: Text color */}
                    <span className="hidden sm:inline text-sm text-slate-50">{user?.name ?? 'User'}</span>
                    <ChevronDown size={16} className="text-slate-50"/>
                  </button>
                </DropdownMenuTrigger>
                {/* Updated: Dropdown menu content colors */}
                <DropdownMenuContent align="end" className="bg-red-900 border-red-700 text-slate-50">
                  <Link href="/profile">
                    {/* Updated: Dropdown item hover colors */}
                    <DropdownMenuItem className="hover:!bg-red-800 hover:!text-white">Profile</DropdownMenuItem>
                  </Link>
                  {roleOrType !== 'expert' && (
                    <Link href="/history">
                      <DropdownMenuItem className="hover:!bg-red-800 hover:!text-white">Histories</DropdownMenuItem>
                    </Link>
                  )}
                  {/* Updated: Separator color */}
                  <DropdownMenuSeparator className="bg-red-700"/>
                  <Link href="/profile/delete">
                    {/* Kept destructive color as default, ensuring high contrast hover */}
                    <DropdownMenuItem className="text-red-400 hover:!bg-red-800 hover:!text-red-50" data-variant="destructive">Delete Account</DropdownMenuItem>
                  </Link>
                  <DropdownMenuItem onSelect={() => { logout(); router.push('/'); }} className="hover:!bg-red-800 hover:!text-white">Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          {/* Mobile Menu Button */}
          {/* Updated: Button hover background and icon color */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 hover:bg-red-900 rounded-lg transition text-slate-50">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
            {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            // Added background for mobile menu and updated border
            className="md:hidden pb-4 space-y-2 bg-red-950 border-t border-red-700" 
          >
            {/* Updated: Text and hover color */}
            <Link href="#features" className="block px-4 py-2 text-sm text-red-300 hover:text-red-50 hover:bg-red-900 rounded">
              Features
            </Link>
            <Link href="#how-it-works" className="block px-4 py-2 text-sm text-red-300 hover:text-red-50 hover:bg-red-900 rounded">
              How It Works
            </Link>
            {/* Mobile: admin -> Dashboard, user -> Upload, expert -> Predictions */}
            {isAdmin ? (
              <Link href="/" className="block px-4 py-2 text-sm text-red-300 hover:text-red-50 hover:bg-red-900 rounded">
                Dashboard
              </Link>
            ) : roleOrType === 'user' ? (
              <Link href={isAuthenticated ? "#upload" : "#"} onClick={(e) => !isAuthenticated && e.preventDefault()} className={`block px-4 py-2 text-sm ${isAuthenticated ? 'text-red-300 hover:text-red-50 hover:bg-red-900 rounded' : 'text-red-800 cursor-not-allowed'}`}>
                Upload
              </Link>
            ) : roleOrType === 'expert' ? (
              <Link href={isAuthenticated ? "/predictions" : "#"} onClick={(e) => !isAuthenticated && e.preventDefault()} className={`block px-4 py-2 text-sm ${isAuthenticated ? 'text-red-300 hover:text-red-50 hover:bg-red-900 rounded' : 'text-red-800 cursor-not-allowed'}`}>
                Predictions
              </Link>
            ) : null}
            <Link href="#about" className="block px-4 py-2 text-sm text-red-300 hover:text-red-50 hover:bg-red-900 rounded">
              About
            </Link>
            <div className="pt-2 space-y-2">
              {(!initialized || !isAuthenticated) ? (
                <>
                  <Link href="/auth/login" className="block px-4 py-2 text-sm text-red-300 hover:text-red-50 hover:bg-red-900 rounded">
                    Login
                  </Link>
                  {/* Updated: Register button to use red-600 background */}
                  <Link href="/auth/register" className="block w-full px-6 py-2 rounded-full bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition text-center">
                    Register
                  </Link>
                </>
              ) : (
                  <>
                  {/* Updated: Mobile profile links to use red-900 hover background */}
                  <Link href="/profile" className="block px-4 py-2 text-sm text-red-300 hover:text-red-50 hover:bg-red-900 rounded">Profile</Link>
                  <Link href="/profile/edit" className="block px-4 py-2 text-sm text-red-300 hover:text-red-50 hover:bg-red-900 rounded">Edit Profile</Link>
                  {roleOrType !== 'expert' && (
                    <Link href="/history" className="block px-4 py-2 text-sm text-red-300 hover:text-red-50 hover:bg-red-900 rounded">Histories</Link>
                  )}
                  {/* Updated: Delete account text and hover color */}
                  <Link href="/profile/delete" className="block px-4 py-2 text-sm text-red-400 hover:text-red-50 hover:bg-red-900 rounded">Delete Account</Link>
                  {/* Updated: Logout button to use red-900 hover background */}
                  <button onClick={() => { logout(); router.push('/'); }} className="w-full text-left px-4 py-2 text-sm text-red-300 hover:text-red-50 hover:bg-red-900 rounded">Logout</button>
                  </>
                )}
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  )
}