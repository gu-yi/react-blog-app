import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoriteContext";
import "../App.css";

function BlogCard({ id, cover, title, category, summary, date }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  function handleFavorite(e) {
    e.preventDefault(); // 阻止 Link 跳转
    toggleFavorite(id);
  }
  return (
    <Link to={`/post/${id}`} className="article-card">
      <img src={cover} alt={title} className="card-cover" />
      <div className="card-content">
        <span className="card-category">{category}</span>
        <h3 className="card-title">{title}</h3>
        <p className="card-summary">{summary}</p>
        <div className="card-footer">
          <span className="card-date">{date}</span>
          <button className="dfav-btn" onClick={handleFavorite}>
            {isFavorite(id) ? "已收藏" : "♡"}
          </button>
        </div>
      </div>
    </Link>
  );
}
export default BlogCard;
