import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroSection from '../components/HeroSection'
import CategoryGrid from '../components/CategoryGrid'
import TrendingSidebar from '../components/TrendingSidebar'
import { articles } from '../data/mockData'

export default function Home() {
    const topArticle = articles[3]
    const politicsArticles = articles.filter(a => a.category === 'Technology').slice(0, 3)
    const lifestyleArticles = articles.filter(a => a.category === 'Travel').slice(0, 3)
    const techArticles = articles.filter(a => a.category === 'Sports').slice(0, 3)
    const trendingArticles = articles.slice(0, 5)

    return (
        <div className="min-h-screen flex flex-col bg-white">
        <Header />
        
        <main className="flex-1">
            {/* Hero Section */}
            <HeroSection article={topArticle} />

            {/* Main Content Grid */}
            <div className="container py-12 md:py-30">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
                    {/* Left Column - Main Content */}
                    <div className="lg:col-span-2">
                        {/* Tech Section */}
                        <CategoryGrid 
                            category="Technology"
                            articles={politicsArticles}
                            viewAllLink="/category/technology"
                        />

                        {/* Divider */}
                        <div className="divider-line"></div>

                        {/* Travel Section */}
                        <CategoryGrid 
                            category="Travel"
                            articles={lifestyleArticles}
                            viewAllLink="/category/travel"
                        />

                        {/* Divider */}
                        <div className="divider-line"></div>

                        {/* Sports Section */}
                        <CategoryGrid 
                            category="Sports"
                            articles={techArticles}
                            viewAllLink="/category/sports"
                        />

                        {/* Sponsored Banner Ad */}
                        <div className="bg-linear-to-r from-slate-100 to-slate-50 p-8 md:p-12 rounded-lg border border-slate-200">
                            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Advertisement</span>
                            <h3 className="font-serif text-2xl font-bold mt-3 mb-3 text-slate-950">
                            Stay Updated with Premium News
                            </h3>
                            <p className="text-slate-700 mb-6 leading-relaxed">
                            Get exclusive access to breaking news, in-depth analysis, and premium journalism delivered to your inbox daily.
                            </p>
                            <button className="px-6 py-3 bg-red-600 text-white font-semibold uppercase letter-spacing: 0.1em hover:bg-red-700 transition">
                            Subscribe Now
                            </button>
                        </div>
                    </div>

                    {/* Right Column - Sidebar */}
                    <div className="lg:col-span-1">
                        <TrendingSidebar articles={trendingArticles} />
                    </div>
                </div>
            </div>
        </main>

        <Footer />
        </div>
    )
}
