// 文件路径：src/pages/HomePage.jsx
import { usePosts } from "../hooks/usePosts";
import BlogCard from "../components/BlogCard";
import CategoryFilter from "../components/CategoryFilter";

function HomePage() {
  const {
    isLoading,
    error,
    activeCategory,
    setActiveCategory,
    keyword,
    setKeyword,
    categories,
    filteredArticles,
  } = usePosts();

  return (
    <div>
      <h2 className="section-title">最新文章</h2>
      {/* 搜索框 */}
      <div className="search-bar">
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="搜索文章标题或摘要..."
          className="search-input"
        />
        {keyword && (
          <span className="clear-btn" onClick={() => setKeyword("")}>
            ✕
          </span>
        )}
      </div>
      {/* 加载中 */}
      {isLoading && <p className="status-msg">加载中，请稍候...</p>}
      {error && (
        <div className="status-msg error">
          <p>加载失败：{error}</p>
          <button onClick={() => window.location.reload()}>重试</button>
        </div>
      )}
      {!isLoading && !error && (
        <>
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
          <p className="result-info">
            共 {filteredArticles.length} 篇{keyword && `，搜索「${keyword}」`}
          </p>
          {filteredArticles.length === 0 ? (
            <p className="empty-tip">没有找到匹配的文章</p>
          ) : (
            <div className="article-grid">
              {filteredArticles.map((article) => (
                <BlogCard key={article.id} {...article} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default HomePage;
