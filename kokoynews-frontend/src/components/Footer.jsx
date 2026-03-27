import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-white mt-20 py-16">
        {/* Main Footer */}
        <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 md:mb-16">
            {/* Brand */}
            <div>
                <Link to="/" className="font-serif text-2xl font-bold mb-4 block hover:text-red-600 transition">
                KOKOYNEWS
                </Link>
                <p className="text-slate-400 text-sm leading-relaxed">
                Premium editorial news portal delivering breaking news, in-depth analysis, and exclusive stories from around the world.
                </p>
            </div>

            {/* Categories */}
            <div>
                <h4 className="font-serif font-bold text-sm uppercase letter-spacing: 0.1em mb-6 text-white">Categories</h4>
                <ul className="space-y-3 text-sm">
                <li><Link to="/category/technology" className="text-slate-400 hover:text-red-600 transition">Technology</Link></li>
                <li><Link to="/category/travel" className="text-slate-400 hover:text-red-600 transition">Travel</Link></li>
                <li><Link to="/category/sports" className="text-slate-400 hover:text-red-600 transition">Sports</Link></li>
                </ul>
            </div>

            {/* Follow */}
            <div>
                <h4 className="font-serif font-bold text-sm uppercase letter-spacing: 0.1em mb-6 text-white">Follow Us</h4>
                <ul className="space-y-3 text-sm">
                <li><a href="#" className="text-slate-400 hover:text-red-600 transition">Twitter</a></li>
                <li><a href="#" className="text-slate-400 hover:text-red-600 transition">Instagram</a></li>
                <li><a href="#" className="text-slate-400 hover:text-red-600 transition">LinkedIn</a></li>
                <li><a href="#" className="text-slate-400 hover:text-red-600 transition">Facebook</a></li>
                </ul>
            </div>

            {/* Legal */}
            <div>
                <h4 className="font-serif font-bold text-sm uppercase letter-spacing: 0.1em mb-6 text-white">Legal</h4>
                <ul className="space-y-3 text-sm">
                <li><a href="#" className="text-slate-400 hover:text-red-600 transition">Privacy Policy</a></li>
                <li><a href="#" className="text-slate-400 hover:text-red-600 transition">Terms of Service</a></li>
                <li><a href="#" className="text-slate-400 hover:text-red-600 transition">Contact</a></li>
                </ul>
            </div>
            </div>

            {/* Divider */}
            <div className="border-t border-slate-800 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between text-sm text-slate-400">
                <p>&copy; 2025 KokoyNews. All rights reserved.</p>
                <p>Designed for premium editorial excellence</p>
            </div>
            </div>
        </div>
        </footer>
    )
}
