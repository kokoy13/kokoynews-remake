import { useParams, Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ArticleCard from '../components/ArticleCard'
import { articles, getMostPopular } from '../data/mockData'

export default function Article() {
    const { articleId } = useParams()
    const article = articles.find(a => a.id === parseInt(articleId))

    if (!article) {
        return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <div className="flex-1 container py-16">
            <p>Article not found</p>
            <Link to="/" className="text-accent hover:opacity-75 transition">
                ← Back to Home
            </Link>
            </div>
            <Footer />
        </div>
        )
    }

    const relatedArticles = articles
        .filter(a => a.categorySlug === article.categorySlug && a.id !== article.id)
        .slice(0, 3)
    const popularArticles = getMostPopular(5)

    return (
        <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
            {/* Article Header */}
            <section className="bg-muted py-12">
                <div className="container max-w-3xl">
                    <div className="mb-6">
                        <span className="text-xs uppercase font-semibold text-accent mb-4 inline-block">
                            {article.category}
                        </span>
                    </div>
                    <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight">
                    {article.title}
                    </h1>
                    <div className="flex items-center gap-4 text-sm text-secondary">
                        <span>{article.date}</span>
                        <span>•</span>
                        <span>{article.views} views</span>
                    </div>
                </div>
            </section>

            {/* Article Content */}
            <section className="container max-w-3xl py-16">
                {article.image && (
                    <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-140 object-cover rounded-lg mb-12"
                    />
                )}
                
                <article className="prose">
                    <p className="text-lg indent-5 leading-relaxed mb-6">
                    {article.content}
                    </p>
                    
                    <p className="text-lg indent-5 leading-relaxed">
                    This is a sample article content. In a real application, this would be loaded from your backend or CMS. The article layout is designed to be clean and readable with proper typography and spacing for an optimal reading experience.
                    </p>
                </article>

                {/* Article Meta */}
                <div className="mt-12 pt-8 border-t border-muted"></div>
            </section>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
            <section className="bg-muted py-16">
                <div className="container">
                <h2 className="font-serif text-3xl font-bold mb-8">Related Articles</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {relatedArticles.map(article => (
                    <ArticleCard 
                        key={article.id} 
                        article={article} 
                        layout="grid"
                    />
                    ))}
                </div>
                </div>
            </section>
            )}

            {/* Popular Articles Sidebar */}
            <section className="bg-background py-16">
            <div className="container">
                <h2 className="font-serif text-3xl font-bold mb-8">Most Popular</h2>
                <ul className="space-y-4">
                {popularArticles.map(article => (
                    <li 
                    key={article.id}
                    className="pb-4 border-b border-muted last:border-0"
                    >
                    <Link 
                        to={`/article/${article.id}`}
                        className="hover:text-accent transition"
                    >
                        <span className="text-xs uppercase font-semibold text-accent mb-2 inline-block">
                        {article.category}
                        </span>
                        <p className="font-serif text-lg font-bold leading-tight line-clamp-2">
                        {article.title}
                        </p>
                    </Link>
                    </li>
                ))}
                </ul>
            </div>
            </section>
        </main>

        <Footer />
        </div>
    )
}
