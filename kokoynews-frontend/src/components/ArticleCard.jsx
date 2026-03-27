export default function ArticleCard({ article, layout = 'grid' }) {
    if (layout === 'list') {
        return (
            <article className="pb-8 border-b border-slate-200 last:border-0">
                <a href={`/article/${article.id}`} className="flex flex-col md:flex-row gap-6 hover:opacity-80 transition group">
                {article.image && (
                    <div className="w-full md:w-40 h-40 overflow-hidden">
                    <img 
                        src={article.image} 
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    </div>
                )}
                <div className="flex-1">
                    <div className="mb-3">
                    <span className="text-xs uppercase font-semibold text-red-600 tracking-widest">
                        {article.category}
                    </span>
                    </div>
                    <h3 className="font-serif text-lg md:text-xl font-bold mb-3 leading-tight text-slate-950 group-hover:text-red-600 transition">
                    {article.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-2">
                    {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">{article.date} • {article.views} views</span>
                    <button className="read-more-btn text-xs md:text-sm">
                        Read More
                    </button>
                    </div>
                </div>
                </a>
            </article>
        )
    }

    // Grid Layout
    return (
        <a href={`/article/${article.id}`}>
        <article className="bg-white border border-slate-200 overflow-hidden hover:shadow-xl transition group h-full flex flex-col">
            {article.image && (
            <div className="overflow-hidden h-56 md:h-64">
                <img 
                src={article.image} 
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
            </div>
            )}
            <div className="p-6 md:p-8 flex flex-col flex-1">
            <div className="mb-4">
                <span className="text-xs uppercase font-semibold text-red-600 tracking-widest">
                {article.category}
                </span>
            </div>
            <h3 className="font-serif text-lg md:text-2xl font-bold mb-3 line-clamp-3 leading-tight text-slate-950 group-hover:text-red-600 transition">
                {article.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-6 line-clamp-3 flex-grow">
                {article.excerpt}
            </p>
            <div className="border-t border-slate-200 pt-4 flex items-center justify-between">
                <span className="text-xs text-slate-500">{article.views} views</span>
                <span className="text-xs text-slate-500">{article.date}</span>
            </div>
            </div>
        </article>
        </a>
    )
}
