export default function BreakingNewsTiker() {
    const breakingNews = [
        "Breaking: New technology startup raises $500M in funding",
        "Live Coverage: International summit begins in Geneva",
        "Sports Update: Historic victory in championship game",
        "Market Update: Tech stocks reach new highs"
    ]

    return (
        <div className="ticker">
            <div className="ticker-text text-nowrap">
                {breakingNews[0]} — {breakingNews[1]} — {breakingNews[2]} — {breakingNews[3]}
            </div>
        </div>
    )
}
