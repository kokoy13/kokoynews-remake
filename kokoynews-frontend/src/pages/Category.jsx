import { useParams, Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ArticleCard from '../components/ArticleCard'
import { articles } from '../data/mockData'

const categoryTitles = {
    technology: 'Technology',
    travel: 'Travel',
    sports: 'Sports',
    worklife: 'Work & Life'
}

export default function Category() {
    const { categoryName } = useParams()
    const categoryArticles = articles.filter(a => a.categorySlug === categoryName)
    const categoryTitle = categoryTitles[categoryName] || 'Category'

    return (
        <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
            {/* Category Header */}
            <section className="bg-muted py-16">
            <div className="container">
                <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
                {categoryTitle}
                </h1>
                <p className="text-secondary text-lg">
                {categoryArticles.length} article{categoryArticles.length !== 1 ? 's' : ''} in this category
                </p>
            </div>
            </section>

            {/* Articles Grid */}
            <section className="container py-16">
            {categoryArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryArticles.map(article => (
                    <ArticleCard 
                    key={article.id} 
                    article={article} 
                    layout="grid"
                    />
                ))}
                </div>
            ) : (
                <div className="text-center py-16">
                <p className="text-secondary text-lg">
                    No articles found in this category.
                </p>
                </div>
            )}
            </section>
        </main>

        <Footer />
        </div>
    )
}
