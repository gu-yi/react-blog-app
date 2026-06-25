import { useDarkMode } from '../hooks/useDarkMode'
import { useFavorites } from '../context/FavoriteContext'
import "../App.css";

function NavBar() {
    const { isDark, toggleDark } = useDarkMode();
     const { favoriteCount } = useFavorites()
    return (
      <header className="navbar">
        <h1 className="logo">测试博客</h1>
        <nav>
          <a href="/">首页</a>
          <a href="#">关于</a>
           {favoriteCount > 0 && (
          <a className="fav-badge">收藏 {favoriteCount}</a>
        )}
        </nav>
        <button className="theme-btn" onClick={toggleDark}>
          {isDark ? '白天模式' : '夜晚模式'}
        </button>
      </header>
    );
  }


export default NavBar;
