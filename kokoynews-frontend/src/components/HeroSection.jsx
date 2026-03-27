import { Link } from 'react-router-dom'

export default function HeroSection({ article }) {
    if (!article) return null

    return (
        <section className="relative h-96 md:h-125 lg:h-150 overflow-hidden bg-slate-900">
            {/* Background Image */}
            <img 
                src={article.image}
                alt={article.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-50"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-to-r from-slate-900 via-slate-900/50 to-transparent"></div>
            
            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-center">
                <div className="container pb-12 md:pb-16 lg:pb-20">
                    <div className="max-w-3xl">
                        {/* Category Badge */}
                        <div className='bg-red-600 w-max text-sm text-white rounded-sm font-semibold px-3 py-1 mb-4 uppercase'>
                            {article.category}
                        </div>
                        
                        {/* Headline */}
                        <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                            {article.title}
                        </h1>
                        
                        {/* Meta */}
                        <div className="flex items-center gap-4 text-white/80 text-sm mb-6">
                            <span>{article.date}</span>
                            <span>•</span>
                            <span>{article.views} views</span>  
                        </div>
                        
                        {/* Read More Button */}
                        <a 
                        href={`/article/${article.id}`}
                        className="read-more-btn bg-white text-slate-900 border-white hover:bg-transparent hover:text-white"
                        >
                            Baca Selengkapnya
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
