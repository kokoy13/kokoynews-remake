export default function CategoryGrid({ category, articles, viewAllLink }) {
    return (
        <section className="py-16 md:py-24">
            {/* Section Header */}
            <div className="flex items-center justify-between mb-12">
                <div>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-slate-950">
                        {category}
                    </h2>
                    <div className="w-16 h-1 bg-red-600"></div>
                </div>
                <a 
                href={viewAllLink}
                className="hidden md:inline-block text-sm font-semibold uppercase letter-spacing: 0.1em text-slate-600 hover:text-red-600 transition"
                >
                    View All →
                </a>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {articles.map(article => (
                <a
                    key={article.id}
                    href={`/article/${article.id}`}
                    className="group"
                >
                    {/* Image */}
                    <div className="overflow-hidden bg-slate-100 rounded-sm mb-6 h-64 md:h-72">
                    <img 
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    </div>

                    {/* Content */}
                    <div>
                    <span className="text-xs font-semibold uppercase letter-spacing: 0.1em text-red-600 mb-3 block">
                        {article.category}
                    </span>
                    <h3 className="font-serif text-xl font-bold mb-3 leading-tight group-hover:text-red-600 transition line-clamp-3 text-slate-950">
                        {article.title}
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-2 mb-4">
                        {article.excerpt}
                    </p>
                    <span className="text-xs text-slate-500">
                        {article.date}
                    </span>
                    </div>
                </a>
                ))}
            </div>
        </section>
    )
}
