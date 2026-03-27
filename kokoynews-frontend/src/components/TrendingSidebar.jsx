import { Link } from 'react-router-dom'

export default function TrendingSidebar({ articles }) {
    return (
        <aside className="py-16 md:py-24 space-y-12">
            {/* Trending Now */}
            <div>
                <h3 className="font-serif text-xl font-bold mb-8 text-slate-950">TRENDING NOW</h3>
                <div className="space-y-6">
                {articles.slice(0, 5).map((article, index) => (
                    <Link
                    key={article.id}
                    to={`/article/${article.id}`}
                    className="group flex gap-4 pb-6 border-b border-slate-200 last:border-b-0 last:pb-0 hover:opacity-70"
                    >
                    {/* Number Badge */}
                    <div className="number-badge shrink-0">
                        {index + 1}
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                        <span className="text-xs uppercase font-semibold text-red-600 block mb-2">
                        {article.category}
                        </span>
                        <h4 className="font-serif font-bold leading-tight text-sm md:text-base line-clamp-2 group-hover:text-red-600">
                        {article.title}
                        </h4>
                    </div>
                    </Link>
                ))}
                </div>
            </div>

            {/* Sponsored Section */}
            <div className="bg-slate-50 p-6 rounded-lg">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Sponsored</span>
                <h4 className="font-serif text-lg font-bold mt-3 mb-2 text-slate-950">
                Discover Premium Content
                </h4>
                <p className="text-sm text-slate-600 mb-4">
                Get exclusive access to in-depth analysis and expert commentary.
                </p>
                <button className="w-full px-4 py-2 bg-slate-950 text-white text-sm font-semibold uppercase tracking-wider hover:opacity-80">
                Learn More
                </button>
            </div>
        </aside>
    )
}
