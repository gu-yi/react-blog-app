// 文件路径：src/pages/PostPage.jsx
import { useParams, Link } from "react-router-dom";
import { usePosts } from "../hooks/usePosts";
import { useFavorites } from "../context/FavoriteContext";

function PostPage() {
  const { id } = useParams();
  const { isLoading, error, getArticleById } = usePosts(); // 使用自定义的 usePosts 钩子获取文章数据
  const { isFavorite, toggleFavorite } = useFavorites();
  // 根据 ID 查找文章
  const article = getArticleById(id); // 如果文章不存在，返回一个空对象;

  if (isLoading) {
    return <div>加载中...</div>;
  }

  if (error) {
    return <div>加载失败: {error.message}</div>;
  }

  // 文章不存在
  if (!article) {
    return (
      <div className="not-found">
        <h2>文章不存在</h2>
        <p>找不到 ID 为 {id} 的文章</p>
        <Link to="/">返回首页</Link>
      </div>
    );
  }

  // 文章存在
  return (
    <article className="post-view">
      <span className="category-tag">{article.category}</span>
      <div className="post-header">
        <h1>{article.title}</h1>
        <button className="fav-btn" onClick={() => toggleFavorite(article.id)}>
          {isFavorite(article.id) ? "已收藏" : "♡ 收藏"}
        </button>
      </div>
      <time>{article.date}</time>
      <img src={article.cover} className="card-cover" />
      {/* dangerouslySetInnerHTML 等价于 Vue 的 v-html，注意 XSS 风险 */}
      <div
        className="content"
        dangerouslySetInnerHTML={{ __html: article.summary }}
      />
      <Link to="/" className="back-link">
        ← 返回首页
      </Link>
    </article>
  );
}

export default PostPage;
