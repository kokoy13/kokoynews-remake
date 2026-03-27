import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import BreakingNewsTicker from './BreakingNewsTiker'

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const location = useLocation()

    const closeMobileMenu = () => setMobileMenuOpen(false)

    const isActive = (path) => {
        if (path === '/' && location.pathname === '/') return true
        if (path !== '/' && location.pathname.startsWith(path)) return true
        return false
    }

    const getLinkClass = (path) => {
        const baseClass = "text-sm font-semibold uppercase letter-spacing: 0.1em transition"
        const activeClass = isActive(path) 
        ? "text-red-600 border-b-2 border-red-600" 
        : "text-slate-700 hover:text-red-600"
        return `${baseClass} ${activeClass}`
    }

    return (
        <header className="sticky top-0 z-50 bg-white">
        {/* Breaking News Ticker */}
        <BreakingNewsTicker />
        
        {/* Main Navigation */}
        <nav className="border-b border-slate-200">
            <div className="container">
            <div className="flex items-center justify-between h-20">
                {/* Logo */}
                <a 
                href="/"
                className="font-serif text-2xl md:text-3xl font-bold text-slate-950 hover:opacity-75 transition"
                >
                KOKOYNEWS
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-12">
                <a 
                    href="/"
                    className={getLinkClass('/')}
                >
                    Home
                </a>
                <a 
                    href="/category/technology"
                    className={getLinkClass('/category/technology')}
                >
                    Technology
                </a>
                <a 
                    href="/category/travel"
                    className={getLinkClass('/category/travel')}
                >
                    Travel
                </a>
                <a 
                    href="/category/sports"
                    className={getLinkClass('/category/sports')}
                >
                    Sports
                </a>
                </div>

                {/* Search & Mobile Menu */}
                <div className="flex items-center gap-6">
                <button 
                    className="text-slate-700 hover:text-red-600 transition"
                    title="Search"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </button>

                {/* Mobile Menu Button */}
                <button 
                    className="md:hidden text-slate-950 hover:text-red-600 transition"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    ) : (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    )}
                </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
                <nav className="border-t border-slate-200 py-6 space-y-4">
                <a 
                    href="/"
                    onClick={closeMobileMenu}
                    className="block text-sm font-semibold uppercase letter-spacing: 0.1em text-slate-700 hover:text-red-600 transition"
                >
                    Home
                </a>
                <a 
                    href="/category/technology"
                    onClick={closeMobileMenu}
                    className="block text-sm font-semibold uppercase letter-spacing: 0.1em text-slate-700 hover:text-red-600 transition"
                >
                    Technology
                </a>
                <a 
                    href="/category/travel"
                    onClick={closeMobileMenu}
                    className="block text-sm font-semibold uppercase letter-spacing: 0.1em text-slate-700 hover:text-red-600 transition"
                >
                    Travel
                </a>
                <a 
                    href="/category/sports"
                    onClick={closeMobileMenu}
                    className="block text-sm font-semibold uppercase letter-spacing: 0.1em text-slate-700 hover:text-red-600 transition"
                >
                    Sports
                </a>
                </nav>
            )}
            </div>
        </nav>
        </header>
    )
}
